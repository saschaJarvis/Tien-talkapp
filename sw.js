// App-Hülle speichern, damit die App auch ohne Internet startet.
const SHELL = "tien-shell-v63";
const FILES = ["./", "index.html", "app.js", "vocab-base.js", "vocab-ex.js", "grammar.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/sascha.jpg", "icons/trongdong.svg", "icons/lotus-line.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("tien-shell-") && k !== SHELL).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.pathname.startsWith("/api/")) return;
  // Sprachpaket: aus dem Paket-Speicher
  if (url.pathname.includes("/packs/")) {
    e.respondWith(caches.open("tien-packs").then((c) => c.match(e.request).then((r) => r || fetch(e.request))));
    return;
  }
  // Schriften von Google: einmal laden, dann speichern
  if (url.host.includes("fonts.googleapis.com") || url.host.includes("fonts.gstatic.com")) {
    e.respondWith(caches.open(SHELL).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((res) => { c.put(e.request, res.clone()); return res; }))));
    return;
  }
  // App: erst Netz (für Updates), sonst gespeicherte Version
  e.respondWith(
    (url.origin === location.origin ? fetch(e.request, { cache: "no-cache" }) : fetch(e.request))
      .then((res) => { if (res.ok && url.origin === location.origin) { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(e.request, copy)).catch(() => {}); } return res; })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});
