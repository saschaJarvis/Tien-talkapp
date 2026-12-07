// App-Hülle speichern, damit die App auch ohne Internet startet.
// Bei jeder neuen Version auch die Nummer in diag.js (V) und in index.html (Einstellungen, "Version") anpassen.
const SHELL = "tien-shell-v112";
const FILES = ["./", "index.html", "app.js", "explore.js", "explore2.js", "care.js","daily.js","plan.js","levels.js","progress.js","study.js","live.js","stats.js","hearts.js", "love.js", "vocab-base.js", "vocab-ex.js", "vocab-more.js", "grammar.js", "diag.js", "avatar.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/sascha.jpg", "icons/trongdong.svg", "icons/lotus-line.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll([...new Set(FILES)].map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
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
  // 3D-Bibliothek (feste Version): einmal laden, dann vom Handy. So startet die 3D-Seite schneller und auch bei schlechtem Netz.
  if (url.host === "cdn.jsdelivr.net" && url.pathname.includes("@")) {
    e.respondWith(caches.open("tien-cdn").then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((res) => { if (res.ok) c.put(e.request, res.clone()).catch(() => {}); return res; }))));
    return;
  }
  // Schriften von Google: einmal laden, dann speichern
  if (url.host.includes("fonts.googleapis.com") || url.host.includes("fonts.gstatic.com")) {
    e.respondWith(caches.open(SHELL).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((res) => { c.put(e.request, res.clone()); return res; }))));
    return;
  }
  // 3D-Figuren (je 2-4 MB): eigener Speicher, der bei neuen App-Versionen bleibt (sonst lädt jedes Update 8 MB neu).
  // Sofort aus dem Speicher, im Hintergrund still aktualisieren. Klappt das Netz nicht, einmal neu versuchen.
  if (url.origin === location.origin && url.pathname.endsWith(".glb")) {
    const key = new Request(url.origin + url.pathname);
    const net = () => fetch(key, { cache: "no-cache" }).catch(() => new Promise((r) => setTimeout(r, 800)).then(() => fetch(key, { cache: "no-cache" })));
    e.respondWith(caches.open("tien-3d").then((c) => c.match(key).then((hit) => {
      const upd = net().then((res) => { if (res.ok && (!hit || res.headers.get("etag") !== hit.headers.get("etag"))) c.put(key, res.clone()).catch(() => {}); return res; });
      if (hit) { e.waitUntil(upd.catch(() => {})); return hit; }
      return upd;
    })));
    return;
  }
  // App: sofort aus dem Speicher (schneller Start). Jede neue Version hat einen neuen SHELL-Namen,
  // lädt beim Installieren alle Dateien frisch und lädt die Seite dann einmal neu. So passen die Dateien immer zusammen.
  if (url.origin === location.origin) {
    e.respondWith(caches.open(SHELL).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => hit ||
      fetch(e.request, { cache: "no-cache" }).then((res) => {
        if (res.ok) { const copy = res.clone(); c.put(e.request, copy).catch(() => {}); }
        return res;
      }).catch(() => c.match("index.html")))));
    return;
  }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
