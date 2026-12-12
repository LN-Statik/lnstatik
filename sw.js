// LNStatik – offline cache aplikácie (dáta sa necachujú, sú v OneDrive)
// Appka sa otvára okamžite z cache, nová verzia sa stiahne na pozadí a appka ponúkne obnovenie.
const C='lns-1797064664';
const SHELL=['./','index.html','config.js','manifest.webmanifest','vendor/msal-browser.min.js','vendor/pbs.js','vendor/fonts/fonts.css','vendor/fonts/geist-latin-wght-normal.woff2','vendor/fonts/geist-latin-ext-wght-normal.woff2','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// sieť s časovým limitom – keď je internet pomalý alebo vypadne, použije sa uložená kópia
const net=(req,ms)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);fetch(req,{cache:'no-store'}).then(r=>{clearTimeout(t);res(r)},e=>{clearTimeout(t);rej(e)})});
// index.html: najprv sieť (s ?_=čas, aby ani CDN GitHub Pages nevrátilo starú kópiu) (nová verzia hneď na prvý pokus), cache len keď sieť nejde
// ostatné súbory: presná zhoda vrátane ?v= – nová verzia súboru = nová adresa = stiahne sa zo siete
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/^\/(api)(\/|$)/.test(u.pathname))return;
  if(u.searchParams.has('_'))return; // kontrola novej verzie – vždy priamo zo siete, nikdy z cache
  const SC=new URL(self.registration.scope).pathname;const doc=e.request.mode==='navigate'&&(u.pathname===SC||u.pathname===SC+'index.html');
  if(doc){e.respondWith(caches.open(C).then(async c=>{
    const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),4000);
    try{const r=await fetch('index.html?_='+Date.now(),{cache:'no-store',signal:ctl.signal});clearTimeout(t);if(r.ok){c.put('index.html',r.clone());return r}throw 0}
    catch(x){clearTimeout(t);return (await c.match('index.html'))||fetch(e.request)}}));return}
  const ver=u.searchParams.has('v');
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:!ver});
    if(hit&&ver)return hit;
    const net=fetch(e.request).then(r=>{if(r.ok&&r.type==='basic')c.put(e.request,r.clone());return r}).catch(()=>hit);
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
