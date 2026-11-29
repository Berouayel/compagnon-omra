const base = new URL('./', self.location.href);
const prefix = 'compagnon-omra-' + base.pathname;
const cacheName = prefix + 'v14';
const offlineFiles = ['./', './content.js?v=13', './travel.js?v=10', './visits-access.js?v=11', './bons-plans.js?v=13', './reviews.js?v=14', './circuit.js?v=14', './vendor/leaflet.css', './vendor/leaflet.js', './manifest.webmanifest', './icon-192.png', './icon-512.png']
  .map(path => {
    const url = new URL(path,base);
    return url.pathname + url.search;
  });

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache => cache.addAll(offlineFiles.map(path => new Request(new URL(path,base),{cache:'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && [base.pathname, base.pathname + 'index.html'].includes(url.pathname)) {
    event.respondWith(fetch(request).catch(() => caches.match(base.pathname)));
  } else if (offlineFiles.includes(url.pathname + url.search)) {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  }
});
