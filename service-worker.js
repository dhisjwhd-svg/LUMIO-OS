// Retire the old Ribbon Hero poster cache and remove this worker.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith('lumio-ribbon-poster-'))
      .map(name => caches.delete(name)));
    await self.registration.unregister();
    await self.clients.claim();
  })());
});
