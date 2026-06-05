const CACHE = 'expertises-v2';
const ASSETS = ['./index.html', './manifest.json', './icons/icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = e.request.url;
  // Laisser passer toutes les requêtes externes (Google APIs, Apps Script)
  if (!url.startsWith(self.location.origin)) {
    e.respondWith(fetch(e.request));
    return;
  }
  // Cache-first pour les fichiers locaux uniquement
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
