// Offline cache for Tea Ceremony. Bump VERSION together with APP_VERSION in index.html and version.json.
const VERSION = '1.3.0';
const CACHE = 'tea-ceremony-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest?v=1.1.3', 'icons/teapot.svg', 'icons/teapot-192.png', 'icons/teapot-512.png', 'icons/teapot-180.png'];

self.addEventListener('install', e => {
  // cache: 'reload' so the browser's HTTP cache can't hand us an old copy.
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('version.json')) return; // never cache the update check

  // The page itself: network first (always fresh when online), cached copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./', copy)); }
        return res;
      }).catch(() => caches.match('./').then(hit => hit || caches.match('index.html')))
    );
    return;
  }

  // Everything else: cache first.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok && (url.origin === location.origin || url.host.endsWith('gstatic.com') || url.host.endsWith('googleapis.com'))) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
