const CACHE_NAME = 'lumio-ribbon-poster-v2';
const POSTER_PATH = '/LUMIO-OS/assets/images/ribbon-hero.jpg';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // A temporary image-host outage must not prevent the service worker from installing.
    try { await cache.add(POSTER_PATH); } catch (error) { /* The fetch handler retries on demand. */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith('lumio-ribbon-poster-') && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname !== POSTER_PATH) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(POSTER_PATH, response.clone());
    return response;
  })());
});
