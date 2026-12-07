// Tiens echte Lernzeit (v89): misst auf dem Handy pro Bereich, wie lange Tien wirklich aktiv ist, auch ganz ohne Internet.
// Gezählt wird nur, wenn die App sichtbar ist UND Tien in den letzten 90 Sekunden etwas getippt hat (oder gerade vorgelesen wird).
// Die Tageszahlen bleiben auf dem Handy (tien.study2) und werden geschickt, sobald Internet da ist (/api/study).
// Nur Zahlen, keine Texte. Saschas eigenes Handy zählt nicht mit (gekoppelt als Sascha oder Schalter in „Tiens Lernzeit“).
(function () {
  if (window.STUDY) return;
  var page3d = location.pathname.indexOf("avatar") >= 0;
  if (page3d && window.top !== window) return;   // 3D-Figur als Bild auf der Startseite: zählt dort als Startseite
  var IDLE = 90000, K = "tien.study2";
  function get(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dk(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return dk(new Date()); }
  function notMe() { var p = get("tien.pair", null); return get("tien.notme", false) === true || !!(p && p.me === "sascha"); }
  var dev = get("tien.dev", "");
  if (!/^[a-z0-9]{6,24}$/.test(dev)) { dev = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g, "").slice(0, 12); set("tien.dev", dev); }

  // alte Messungen (bis v88 nur Lehrer bzw. einige Bereiche) einmal übernehmen, damit Sascha auch die letzten Wochen sieht
  (function importOld() {
    var S = get(K, null); if (S && S._imp) return; S = S || {};
    var td = today(), old = {}, st = get("tien.study", {}), tm = get("tien.time", {});
    Object.keys(st).forEach(function (k) { old[k] = Math.max(old[k] || 0, (st[k] && st[k].sec) || 0); });
    Object.keys(tm).forEach(function (k) { var p = k.split("-"); if (p.length !== 3) return; var kk = p[0] + "-" + pad(+p[1]) + "-" + pad(+p[2]); old[kk] = Math.max(old[kk] || 0, tm[k] || 0); });
    var dirty = get(K + ".dirty", []);
    Object.keys(old).forEach(function (k) { if (k < td && old[k] >= 30 && !S[k]) { S[k] = { s: { old: Math.round(old[k]) }, k: 0, lt: 0 }; if (dirty.indexOf(k) < 0) dirty.push(k); } });
    S._imp = 1; set(K, S); set(K + ".dirty", dirty.slice(-70));
  })();

  var lastAct = Date.now();
  ["pointerdown", "touchstart", "keydown", "scroll", "input"].forEach(function (ev) { addEventListener(ev, function () { lastAct = Date.now(); }, { capture: true, passive: true }); });

  function section() {
    if (page3d) return "3d";
    var v = document.querySelector(".view:not([hidden])"); if (!v) return "";
    var id = v.id.replace("view-", "");
    if (id === "tprog") return "";
    if (id === "learn" && window.TT && TT.lMode && TT.lMode() === "vi") return "";   // Sascha lernt Vietnamesisch
    if (id === "vocab" && get("tien.vlang", "") === "vi") return "";
    return id;
  }
  function active() {
    if (document.visibilityState !== "visible") return false;
    if (Date.now() - lastAct < IDLE) return true;
    try { if (window.speechSynthesis && speechSynthesis.speaking) return true; } catch (e) {}
    return false;
  }

  var buf = {}, bufN = 0, bufH = {}, lastLearn = 0, sess = 0;   // sess = Lern-Sekunden der letzten Sitzung (Pause > 5 Min. = neue Sitzung)
  // Lern-Bereiche (wie LEARN in api/study.js): nur diese zählen in der Stunden-Kurve (x.h, 24 Werte) für die Statistik auf der Startseite
  var LEARNS = { learn: 1, vocab: 1, levels: 1, daily: 1, grammar: 1, write: 1, story: 1, duel: 1, phrases: 1, plan: 1, "3d": 1, home: 1 };
  function day(S, k) { return S[k] = S[k] || { s: {}, k: 0, lt: 0 }; }
  function touch(k) { var d = get(K + ".dirty", []); if (d.indexOf(k) < 0) { d.push(k); set(K + ".dirty", d.slice(-70)); } }
  function flush() {
    if (!bufN) return;
    var S = get(K, {}), k = today(), x = day(S, k), now = Date.now();
    Object.keys(buf).forEach(function (s) { x.s[s] = (x.s[s] || 0) + buf[s]; });
    if (lastLearn && dk(new Date(lastLearn)) === k && lastLearn >= (x.ll || 0)) { x.ll = lastLearn; x.ss = sess; }
    if (Object.keys(bufH).length) { var h = x.h || []; for (var i = 0; i < 24; i++) h[i] = (h[i] || 0) + (bufH[i] || 0); x.h = h; }
    if (!x.f) x.f = now - bufN * 1000; x.l = now; x.u = now;
    var keys = Object.keys(S).filter(function (z) { return z[0] !== "_"; }).sort();
    keys.slice(0, -70).forEach(function (z) { delete S[z]; });
    set(K, S); touch(k); buf = {}; bufN = 0; bufH = {};
  }
  setInterval(function () {
    if (notMe() || !active()) return;
    var s = section(); if (!s) return;
    buf[s] = (buf[s] || 0) + 1; bufN++;
    if (LEARNS[s]) { var hr = new Date().getHours(); bufH[hr] = (bufH[hr] || 0) + 1;
      if (!lastLearn) { var S0 = get(K, {})[today()] || {}; if (S0.ll && Date.now() - S0.ll < 300000) { lastLearn = S0.ll; sess = S0.ss || 0; } }
      if (Date.now() - lastLearn > 300000) sess = 0; sess++; lastLearn = Date.now(); }
    if (bufN >= 15) flush();
  }, 1000);

  // kleine Zähler: Karteikarten, Stufentest (werden von levels.js aufgerufen)
  function act(kind, arg) {
    if (notMe()) return; flush();
    var S = get(K, {}), k = today(), x = day(S, k);
    if (kind === "card") x.k = (x.k || 0) + 1; else if (kind === "test") x.lt = (x.lt || 0) + 1; else if (kind === "heart") x.hz = Math.max(x.hz || 0, +arg || 1);
    x.l = Date.now(); if (!x.f) x.f = x.l; x.u = x.l; set(K, S); touch(k);
  }

  // Tageszahlen für den Server zusammenstellen (Antworten und Schnitt aus tien.scores, Level aus den Belohnungen)
  function rowFor(k, S) {
    var x = S[k] || { s: {} }, sc = get("tien.scores", {}), A = [];
    ["de", "en"].forEach(function (m) { (sc[m] || []).forEach(function (z) { if (z && z.ts && dk(new Date(z.ts)) === k) A.push(z.p); }); });
    var data = { s: x.s || {}, k: x.k || 0, lt: x.lt || 0, a: A.length, f: x.f || 0, l: x.l || 0, tz: new Date().getTimezoneOffset(),
      dv: (/iPhone/.test(navigator.userAgent) ? "iPhone" : /iPad/.test(navigator.userAgent) ? "iPad" : /Android/.test(navigator.userAgent) ? "Android" : "Computer") + ((window.navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches)) ? " App" : " Browser") };
    if (x.hz) data.hz = x.hz;
    if (x.ll) { data.ll = x.ll; data.ss = x.ss || 0; }
    if (x.h) data.h = x.h.map(function (v) { return Math.round(v || 0); });
    if (A.length) data.p = Math.round(A.reduce(function (a, b) { return a + b; }, 0) / A.length);
    if (k === today()) {
      var ch = get("tien.chal", {}); if (ch && ch.d === k) data.ch = Object.keys(ch.done || {}).length;
      try { if (window.TT && TT.tStats) { var t = TT.tStats(); data.xp = t.xp; data.lvl = t.lvl; data.st = t.streak; } } catch (e) {}
      try { if (window.TTL) { data.de = TTL.label("de"); data.en = TTL.label("en"); } } catch (e) {}
    }
    return { d: k, data: data };
  }
  var sending = false;
  function sync() {
    flush();
    var code = get("tien.code", ""), dirty = get(K + ".dirty", []);
    if (!code || !dirty.length || sending || navigator.onLine === false || notMe()) return Promise.resolve(false);
    var S = get(K, {}), t0 = Date.now(), list = dirty.slice(-70);
    if (list.indexOf(today()) < 0 && S[today()]) list.push(today());
    sending = true;
    return fetch("/api/study", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ code: code, dev: dev, rows: list.map(function (k) { return rowFor(k, S); }) }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        sending = false; if (!j || !j.ok) return false;
        var S2 = get(K, {});   // nur Tage abhaken, die sich seitdem nicht mehr geändert haben
        set(K + ".dirty", get(K + ".dirty", []).filter(function (k) { return list.indexOf(k) < 0 || ((S2[k] || {}).u || 0) > t0; }));
        set(K + ".synced", Date.now()); return true;
      })
      .catch(function () { sending = false; return false; });
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") sync(); else lastAct = Date.now(); });
  addEventListener("pagehide", function () { sync(); });
  addEventListener("online", function () { setTimeout(sync, 2000); });
  setInterval(function () { if (get(K + ".dirty", []).length) sync(); }, 120000);
  setTimeout(sync, 6000);

  // noch nicht gespeicherte Lern-Sekunden (für die live mitlaufende Uhr in der Statistik)
  function pending() { var n = 0; Object.keys(buf).forEach(function (s) { if (LEARNS[s]) n += buf[s]; }); return n; }
  window.STUDY = { act: act, sync: sync, flush: flush, notMe: notMe, today: today, pending: pending, LEARNS: LEARNS, lastLearn: function () { return lastLearn; }, session: function () { return sess; } };
})();
