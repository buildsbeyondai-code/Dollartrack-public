// Newest version when online, the saved copy when offline
const C = 'dollars-fe80333542', F = ['./', 'app.bin', 'icon-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('dollars-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('/keys/')) return; // codes are never kept, or a switched-off one would work offline
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); }
    return r;
  }).catch(async () => await caches.match(e.request, {ignoreSearch: true}) || (e.request.mode === 'navigate' ? caches.match('./') : Response.error())));
});
