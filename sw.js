// LNStatik – offline cache aplikácie (dáta sa necachujú, sú v OneDrive)
// Appka sa otvára okamžite z cache, nová verzia sa stiahne na pozadí a appka ponúkne obnovenie.
const C='lns-xl7';
const SHELL=['./','index.html','config.js','manifest.webmanifest','vendor/msal-browser.min.js','vendor/pbs.js','vendor/fonts/fonts.css','vendor/fonts/geist-latin-wght-normal.woff2','vendor/fonts/geist-latin-ext-wght-normal.woff2','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// sieť s časovým limitom – keď je internet pomalý alebo vypadne, použije sa uložená kópia
const net=(req,ms)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);fetch(req,{cache:'no-store'}).then(r=>{clearTimeout(t);res(r)},e=>{clearTimeout(t);rej(e)})});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/^\/(src)(\/|$)/.test(u.pathname))return;
  const doc=e.request.mode==='navigate'&&(u.pathname==='/'||/\/index\.html$/.test(u.pathname))&&!/^\/vaznik\//.test(u.pathname);
  if(/^\/vaznik\//.test(u.pathname)&&/\.(html|js)$/.test(u.pathname)&&!/\/assets\//.test(u.pathname)){e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match(e.request)));return}
  // stránka, nastavenia, manifest a ikony: VŽDY najprv najnovšia verzia zo servera (pri každom otvorení a obnovení)
  if(doc||(!/^\/vaznik\//.test(u.pathname)&&/\/(index\.html|config\.js|manifest\.webmanifest|icons\/)/.test(u.pathname))||u.pathname==='/'){const key=doc?'index.html':e.request;
    e.respondWith(net(doc?'index.html':e.request,doc?6000:4000).then(async r=>{if(r.ok&&r.type==='basic'){const c=await caches.open(C);await c.put(key,r.clone())}return r})
      .catch(async()=>(await caches.match(key,{ignoreSearch:true}))||(await caches.match('index.html'))||Response.error()));return}
  // knižnice a písma sa nemenia – najprv z pamäte, na pozadí sa obnovia
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:false});const nw=fetch(e.request).then(async r=>{if(r.ok&&r.type==='basic')await c.put(e.request,r.clone());return r});
    if(hit){e.waitUntil(nw.catch(()=>{}));return hit}return nw}))});
