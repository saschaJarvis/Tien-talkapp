// Fehlerschreiber (läuft vor allem anderen): sammelt Fehler und Ereignisse und schickt sie gebündelt an /api/log.
// Keine Texte von Tien, nur technische Angaben. window.diag(art, detail) kann überall aufgerufen werden.
(function () {
  if (window.diag) return;
  var V = "112", Q = [], sent = 0, MAX = 120, t0 = Date.now(), timer = null;
  var sid = Math.random().toString(36).slice(2, 8);
  var page = location.pathname.indexOf("avatar") >= 0 ? "3d" : "app";
  function code() { try { return JSON.parse(localStorage.getItem("tien.code") || '""'); } catch (e) { return ""; } }
  function dev() {
    var s = navigator.userAgent.replace(/^Mozilla\/5\.0 /, "");
    var sa = (window.navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches)) ? " PWA" : " Browser";
    return s.slice(0, 140) + sa;
  }
  function flush() {
    timer = null; if (!Q.length) return;
    var c = code(); if (!c) { Q = []; return; }
    var body = JSON.stringify({ code: c, v: V, dev: dev(), sid: sid, items: Q.splice(0, 40) });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon("/api/log", new Blob([body], { type: "application/json" }))) return;
    } catch (e) {}
    try { fetch("/api/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: body, keepalive: true }).catch(function () {}); } catch (e) {}
  }
  window.diag = function (k, d) {
    if (sent >= MAX) return; sent++;
    var tab = ""; try { var v = document.querySelector(".view:not([hidden])"); tab = v ? v.id.replace("view-", "") : ""; } catch (e) {}
    Q.push({ k: String(k), d: String(d == null ? "" : d).slice(0, 400), page: page + (tab ? "/" + tab : ""), t: Math.round((Date.now() - t0) / 1000) });
    if (!timer) timer = setTimeout(flush, 3000);
  };
  window.addEventListener("error", function (e) {
    if (e && e.target && e.target !== window && (e.target.src || e.target.href)) { window.diag("load-fail", (e.target.tagName || "") + " " + (e.target.src || e.target.href)); return; }
    window.diag("js-error", (e.message || "") + " @" + String(e.filename || "").split("/").pop() + ":" + e.lineno + ":" + e.colno);
  }, true);
  window.addEventListener("unhandledrejection", function (e) {
    var r = e && e.reason; window.diag("promise", r && (r.name || r.message) ? (r.name || "") + ": " + (r.message || "") : String(r && r.code || r));
  });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(); });
  window.addEventListener("pagehide", flush);
  window.diag("start", "standalone=" + !!window.navigator.standalone + " sw=" + !!(navigator.serviceWorker && navigator.serviceWorker.controller) + " tts=" + ("speechSynthesis" in window) + " sr=" + !!(window.SpeechRecognition || window.webkitSpeechRecognition) + " as=" + !!navigator.audioSession);
})();
