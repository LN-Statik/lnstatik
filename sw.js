// Stará appka mala service worker. Tento ho pri najbližšej návšteve vypne a zmaže (nová appka žiadny nepoužíva).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.map(x => caches.delete(x)))).then(() => self.registration.unregister())));
