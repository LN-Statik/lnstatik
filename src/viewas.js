/* LNStatik – náhľad profilov pre administrátora: vidí aplikáciu presne ako daný človek, len na čítanie */
(function(){
if(!window.LNS_SRV)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cur=()=>{try{return sessionStorage.getItem('lns_viewas')||''}catch(e){return ''}};
const viewing=()=>!!(window.AUTH&&AUTH.me&&AUTH.me.view);
const allowed=()=>!!(window.AUTH&&AUTH.ok&&AUTH.me&&(AUTH.me.admin||AUTH.me.view));
const GEAR='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
function go(login){try{login?sessionStorage.setItem('lns_viewas',login):sessionStorage.removeItem('lns_viewas')}catch(e){}
  try{localStorage.setItem('lns_htab','projekcia')}catch(e){}if(typeof closeModal==='function')closeModal();location.reload()}
function av(p){return p.photo?`<img class="vaav" src="${esc(p.photo)}" alt="">`:`<span class="vaav">${esc(String(p.name||p.login).split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase())}</span>`}
function open(){const P=Object.values(window.PEOPLE||{}).filter(p=>p.active!==0&&p.role!=='admin');const v=cur();
  const G={};P.forEach(p=>(G[p.roleName||'Bez roly']=G[p.roleName||'Bez roly']||[]).push(p));
  const grp=Object.keys(G).sort((a,b)=>a.localeCompare(b,'sk')).map(g=>`<div class="vagh">${esc(g)}</div>${G[g].sort((a,b)=>String(a.name).localeCompare(String(b.name),'sk')).map(p=>`<button class="vai ${v===p.login?'on':''}" onclick="VIEWAS.go('${p.login}')">${av(p)}<span><b data-notr>${esc(p.name||p.login)}</b><small>${esc(p.title||p.dept||p.roleName||'')}</small></span>${v===p.login?'<i>práve prezeráš</i>':'<em>Náhľad ›</em>'}</button>`).join('')}`).join('');
  modal(`<div class="va"><div class="vahd">${GEAR}<div><h2>Zobraziť aplikáciu ako…</h2><p>Uvidíš presne to, čo daný človek – menu, projekty, Kanceláriu aj práva. Je to <b>len náhľad</b>: nič sa neuloží a jeho súkromné správy ani osobný blog sa nezobrazia.</p></div></div>
    <button class="vai vame ${!v?'on':''}" onclick="VIEWAS.go('')"><span class="vaav adm">${GEAR}</span><span><b>Administrátor</b><small>môj plný pohľad so všetkými právami</small></span>${!v?'<i>teraz</i>':'<em>Späť ›</em>'}</button>
    <div class="val">${grp||'<p class="dim">Zatiaľ tu nie sú ďalšie kontá.</p>'}</div>
    <div class="vaft"><button class="btn" onclick="closeModal()">Zavrieť</button></div></div>`)}
function band(){let b=document.getElementById('vaband');if(!viewing()){if(b)b.remove();document.documentElement.classList.remove('va-on');return}
  if(!b){b=document.createElement('div');b.id='vaband';b.setAttribute('data-notr','');document.body.appendChild(b)}document.documentElement.classList.add('va-on');
  const m=AUTH.me;const h=`<span class="vaeye"><svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span><span class="vatx">Náhľad: <b>${esc(m.name||m.login)}</b><small>${esc(m.roleName||'')} · len na prezeranie</small></span><button onclick="VIEWAS.open()">Zmeniť</button><button class="vaend" onclick="VIEWAS.go('')">Ukončiť</button>`;
  if(b.dataset.h!==h){b.innerHTML=h;b.dataset.h=h}}
function buttons(){const ok=allowed();
  const mb=document.getElementById('mbar');if(mb){let g=document.getElementById('mbGear');
    if(ok&&!g){const c=document.getElementById('mbChat');if(c){c.insertAdjacentHTML('beforebegin',`<button id="mbGear" aria-label="Náhľad profilov" onclick="VIEWAS.open()">${GEAR}</button>`);const m=document.getElementById('mbMenu');if(m)m.insertAdjacentHTML('afterend','<span id="mbSp"></span>')}}
    if(!ok&&g){g.remove();const s=document.getElementById('mbSp');if(s)s.remove()}}
  const a=document.querySelector('aside');if(a){let d=document.getElementById('vaBtn');const anchor=document.getElementById('chBtn');
    if(ok&&!d&&anchor){anchor.insertAdjacentHTML('beforebegin',`<button id="vaBtn" class="lockbtn chbtn" onclick="VIEWAS.open()">${GEAR}<span>Náhľad profilov</span></button>`)}
    if(!ok&&d)d.remove()}
  band()}
setInterval(buttons,700);
window.VIEWAS={open,go};
const css=document.createElement('style');css.textContent=`
#mbSp{width:44px;flex:none}
#vaBtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6}
#vaband{position:fixed;left:0;right:0;bottom:0;z-index:950;display:flex;align-items:center;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#E0A33A;color:#2a1d05;box-shadow:0 -10px 30px -12px rgba(0,0,0,.5);font-size:14px}
#vaband .vaeye svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;display:block}
#vaband .vatx{flex:1;min-width:0;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}#vaband .vatx small{font-size:12.5px;opacity:.8}
#vaband button{all:unset;cursor:pointer;padding:7px 12px;border-radius:9px;font-weight:600;font-size:13px;border:1.5px solid rgba(42,29,5,.35)}#vaband .vaend{background:#2a1d05;color:#fff;border-color:#2a1d05}
html.va-on .app{padding-bottom:60px}
@media(min-width:901px){#vaband{left:236px}}
.va{width:min(520px,92vw)}.vahd{display:flex;gap:14px;align-items:flex-start;margin-bottom:14px}.vahd>svg{width:28px;height:28px;flex:none;fill:none;stroke:#4FB57F;stroke-width:1.6;margin-top:3px}
.vahd h2{margin:0 0 4px;font-size:19px}.vahd p{margin:0;font-size:13.5px;color:var(--muted);line-height:1.5}
.val{max-height:52vh;overflow:auto;margin:6px -6px 0;padding:0 6px}.vagh{font-size:12px;color:var(--muted);font-weight:600;margin:14px 8px 4px}
.vai{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:grid;grid-template-columns:38px minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 10px;border-radius:10px}.vai:hover{background:var(--hover)}.vai.on{background:var(--hover);box-shadow:inset 3px 0 0 #E0A33A}
.vai b{display:block;font-size:14px;font-weight:600}.vai small{display:block;font-size:12.5px;color:var(--muted)}.vai em{font-style:normal;font-size:12.5px;color:#4FB57F;font-weight:600}.vai i{font-style:normal;font-size:12px;color:#E0A33A;font-weight:600}
.vame{border:1px solid var(--line)}.vame.on{box-shadow:inset 3px 0 0 #4FB57F}
.vaav{width:38px;height:38px;border-radius:50%;object-fit:cover;display:flex;align-items:center;justify-content:center;background:#2F6B48;color:#fff;font-weight:700;font-size:14px}.vaav.adm{background:var(--hover);color:var(--ink)}.vaav.adm svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6}
.vaft{display:flex;justify-content:flex-end;margin-top:14px}
`;document.head.appendChild(css);
})();
