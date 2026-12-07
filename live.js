// Live-Status (v111): Solange Tien die App offen hat, meldet ihr Handy alle paar Sekunden NUR,
// in welchem Bereich sie ist und WAS für eine Aktivität es ist: tippt ⌨, spricht 🎤, tippt an 👆, hört zu 🔊 oder nur Bildschirm an 💤.
// Niemals Inhalte (kein Text, kein Ton). Saschas Handy (tien.notme / gekoppelt als Sascha) meldet nichts, sondern fragt ab (stats.js).
// In Tiens App steht dazu klein und dauerhaft "👁 Anh thấy em đang học" (in der Lernstatistik).
(function () {
  if (window.LIVE) return;
  var page3d = location.pathname.indexOf("avatar") >= 0;
  if (page3d && window.top !== window) return;
  function get(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function notMe() { var p = get("tien.pair", null); return get("tien.notme", false) === true || !!(p && p.me === "sascha"); }

  // --- Mikrofon an? (Aufnahme oder Spracherkennung) ---
  var streams = [], recOn = 0;
  try {
    var md = navigator.mediaDevices;
    if (md && md.getUserMedia) {
      var gum = md.getUserMedia.bind(md);
      md.getUserMedia = function (c) { return gum(c).then(function (s) { if (c && c.audio) streams.push(s); return s; }); };
    }
  } catch (e) {}
  [window.SpeechRecognition, window.webkitSpeechRecognition].forEach(function (C) {
    if (!C || !C.prototype || C.prototype._ttLive) return;
    var P = C.prototype, st = P.start; P._ttLive = 1;
    P.start = function () {
      var me = this;
      if (!me._ttOn) { me._ttOn = 1; recOn++; var off = function () { if (me._ttOn) { me._ttOn = 0; recOn = Math.max(0, recOn - 1); } };
        me.addEventListener("end", off); me.addEventListener("error", off); }
      return st.apply(this, arguments);
    };
  });
  function micOn() {
    if (recOn > 0) return true;
    streams = streams.filter(function (s) { return s.getAudioTracks().some(function (t) { return t.readyState === "live"; }); });
    return streams.length > 0;
  }

  // --- was tut sie gerade? ---
  var lastKey = 0, lastTap = 0;
  addEventListener("keydown", function () { lastKey = Date.now(); }, { capture: true, passive: true });
  addEventListener("input", function () { lastKey = Date.now(); }, { capture: true, passive: true });
  ["pointerdown", "touchstart", "scroll"].forEach(function (ev) { addEventListener(ev, function () { lastTap = Date.now(); }, { capture: true, passive: true }); });
  function playing() {
    try { if (window.speechSynthesis && speechSynthesis.speaking) return true; } catch (e) {}
    var a = document.querySelectorAll("audio,video");
    for (var i = 0; i < a.length; i++) if (!a[i].paused && !a[i].muted) return true;
    return false;
  }
  function act() {
    if (document.visibilityState !== "visible") return "off";
    var now = Date.now();
    if (micOn()) return "talk";
    if (now - lastKey < 5000) return "type";
    if (playing()) return "listen";
    if (now - lastTap < 15000) return "tap";
    return "idle";
  }
  function sec() {
    if (page3d) return "3d";
    var v = document.querySelector(".view:not([hidden])");
    return v ? v.id.replace("view-", "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16) : "";
  }

  var sent = "", sentAt = 0, busy = false;
  function send(force) {
    if (notMe()) return;
    var code = get("tien.code", ""), dev = get("tien.dev", "");
    if (!code || !/^[a-z0-9]{6,24}$/.test(dev) || navigator.onLine === false) return;
    var a = act(), s = a === "off" ? "" : sec(), key = s + "|" + a, now = Date.now();
    if (a === "off" && sent.slice(-4) === "|off") return;
    // bei Änderung sofort (höchstens alle 2 Sek.), sonst alle 15 Sek. ein Lebenszeichen
    if (!force && (busy || (key === sent ? now - sentAt < 15000 : now - sentAt < 2000))) return;
    busy = true; sent = key; sentAt = now;
    fetch("/api/study", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ code: code, dev: dev, live: { sec: s, act: a } }) })
      .catch(function () {}).then(function () { busy = false; });
  }
  setInterval(function () { if (document.visibilityState === "visible") send(false); }, 1000);
  document.addEventListener("visibilitychange", function () { send(true); });
  addEventListener("pagehide", function () { if (!notMe() && get("tien.code", "")) { busy = false; sent = ""; var d = get("tien.dev", "");
    try { fetch("/api/study", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true, body: JSON.stringify({ code: get("tien.code", ""), dev: d, live: { sec: "", act: "off" } }) }); } catch (e) {} } });

  // --- Saschas Handy: abfragen ---
  var state = null, at = 0, loading = false;
  function pull() {
    var code = get("tien.code", "");
    if (!code || loading || navigator.onLine === false) return Promise.resolve(state);
    loading = true;
    return fetch("/api/study?live=1", { headers: { "x-app-code": code } }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { loading = false; if (j && j.ok) { state = (j.live || []).filter(function (x) { return x.act !== "off" && x.age < 40; })[0] || null; at = Date.now(); } return state; })
      .catch(function () { loading = false; return state; });
  }
  // nur auf Saschas Handy, nur wenn die Startseite offen und sichtbar ist (sparsam)
  setInterval(function () {
    if (!notMe() || document.visibilityState !== "visible") return;
    var h = document.getElementById("view-home"); if (h && h.hidden) return;
    pull();
  }, 5000);
  function now() { return state && Date.now() - at < 20000 ? state : null; }
  window.LIVE = { send: send, pull: pull, now: now, act: act };
})();
