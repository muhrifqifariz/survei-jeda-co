const CACHE_NAME = "jeda-survei-v5";
const ASSETS = ["./index.html", "./isi.html", "./manifest.json", "./icon-j-192.png", "./icon-buka-512.png", "./logo-j.png", "./logo-opening.png", "./logo-buka.png", "./icon-biru-192.png", "./qrcode.js"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).catch(() => {})); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Selalu ambil versi terbaru dari jaringan; cache hanya cadangan saat offline.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if(e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    const copy = r.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, copy)).catch(() => {}); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
