
const CACHE = 'livetv-v5';
const FILES = ['./', './index.html', './manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('.m3u8') || e.request.url.includes('.ts')) return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
