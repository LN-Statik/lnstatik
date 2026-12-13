// LNholz (Väzník) – service worker len kvôli inštalácii appky; nič neukladá do pamäte (vždy najnovšia verzia zo siete).
// 12. 12. 2026: starý offline cache pôvodnej appky Tectum sa pri aktivácii zmaže.
const C='lns-1797187714';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',()=>{});
