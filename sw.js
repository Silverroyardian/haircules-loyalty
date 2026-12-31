// Haircules Express Loyalty — Network-first pass-through Service Worker (v4.0)
// Sengaja tidak meng-cache HTML/API secara agresif agar pembaruan langsung aktif.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
