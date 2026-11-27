// Offline-Speicher: erst Netz (damit Updates ankommen), sonst gespeicherte Version.
const CACHE = 'aufdiedaube-fun-pro-2.5';
const DATEIEN = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(x => x.startsWith('aufdiedaube-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET') return;
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
        if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); }
        return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
