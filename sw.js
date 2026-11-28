// LNStatik – offline cache aplikácie (dáta sa necachujú, sú v OneDrive)
// Appka sa otvára okamžite z cache, nová verzia sa stiahne na pozadí a appka ponúkne obnovenie.
const C='lns-xl5';
const SHELL=['./','index.html','config.js','manifest.webmanifest','vendor/msal-browser.min.js','vendor/pbs.js','vendor/fonts/fonts.css','vendor/fonts/geist-latin-wght-normal.woff2','vendor/fonts/geist-latin-ext-wght-normal.woff2','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const notify=()=>self.clients.matchAll({type:'window'}).then(cs=>cs.forEach(c=>c.postMessage({type:'lns-update'})));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/^\/(src)(\/|$)/.test(u.pathname))return;
  // manifest a ikony vždy čerstvé zo siete (názov a ikona aplikácie pri inštalácii)
  if(/\/(manifest\.webmanifest|icons\/)/.test(u.pathname)){e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.match(e.request,{ignoreSearch:true})));return}
  const doc=e.request.mode==='navigate';const key=doc?'index.html':e.request;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key,{ignoreSearch:true});
    const net=(doc?fetch('index.html',{cache:'no-cache'}):fetch(e.request)).then(async r=>{if(r.ok&&r.type==='basic'){
        if(doc&&hit){try{const [a,b]=await Promise.all([hit.clone().text(),r.clone().text()]);if(a!==b)notify()}catch(x){}}
        await c.put(key,r.clone())}return r})
      .catch(()=>hit||c.match('index.html'));
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
