// Minimaler Service Worker: nötig, damit Android die App zum Installieren anbietet. Kein Offline-Speicher (nicht gefordert).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
