/* LNStatik – náhľad profilov pre administrátora: vidí aplikáciu presne ako daný človek, len na čítanie */
(function(){
if(!window.LNS_SRV)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cur=()=>{try{return sessionStorage.getItem('lns_viewas')||''}catch(e){return ''}};
const viewing=()=>!!(window.AUTH&&AUTH.me&&AUTH.me.view);
const allowed=()=>!!(window.AUTH&&AUTH.ok&&AUTH.me&&(AUTH.me.admin||AUTH.me.view));
const GEAR='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
const WM=()=>{try{return localStorage.getItem('lns_work')||''}catch(e){return ''}};
function applyWM(){const on=WM()==='proj'&&window.AUTH&&AUTH.me&&AUTH.me.admin&&!AUTH.me.view;document.documentElement.classList.toggle('wm-proj',!!on);if(on&&['admin','montaz','databaza'].includes(window.S&&S.view)){S.view='panel';if(typeof render==='function')render()}if(on&&window.S&&S.pWs==='private'){S.pWs=''}if(on&&window.S&&S.srvPage){S.srvPage=null;if(typeof render==='function')render()}}
function setWM(v){try{v?localStorage.setItem('lns_work',v):localStorage.removeItem('lns_work')}catch(e){}if(typeof closeModal==='function')closeModal();applyWM();if(typeof render==='function')render();if(typeof toast==='function')toast(v?'Pracovný režim – vidíš len to, čo potrebuješ ako projektant':'Plný režim administrátora')}
function go(login){try{login?sessionStorage.setItem('lns_viewas',login):sessionStorage.removeItem('lns_viewas')}catch(e){}
  try{localStorage.setItem('lns_htab','projekcia')}catch(e){}if(typeof closeModal==='function')closeModal();location.reload()}
function av(p){return p.photo?`<img class="vaav" src="${esc(p.photo)}" alt="">`:`<span class="vaav">${esc(String(p.name||p.login).split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase())}</span>`}
function open(){const P=Object.values(window.PEOPLE||{}).filter(p=>p.active!==0&&p.role!=='admin');const v=cur();
  const DN=[['vedenie','Vedenie'],['ekonomika','Administratíva'],['obchod','Obchod'],['projekcia','Projekcia'],['it','IT'],['vyroba','Výroba'],['montaz','Montážne tímy'],['','Ostatní']];
  const dsOf=p=>{const d=String(p.dept||'').split(',').filter(Boolean);if(p.owner&&!d.includes('vedenie'))d.unshift('vedenie');return d},isLead=(p,k)=>!!k&&(String(p.lead||'')==='1'||String(p.lead||'').split(',').includes(k));
  const srt=k=>(a,b)=>(k==='vedenie'?(b.owner?1:0)-(a.owner?1:0):0)||(isLead(b,k)?1:0)-(isLead(a,k)?1:0)||String(a.name).localeCompare(String(b.name),'sk');
  const row=p=>`<button class="vai ${v===p.login?'on':''}" onclick="VIEWAS.go('${p.login}')">${av(p)}<span><b data-notr>${esc(p.name||p.login)}</b><small>${esc(p.title||p.roleName||'')}</small></span>${v===p.login?'<i>práve prezeráš</i>':'<em>Náhľad ›</em>'}</button>`;
  const grp=DN.map(([k,n])=>{const L=P.filter(p=>k?dsOf(p).includes(k):!dsOf(p).length).sort(srt(k));if(!L.length)return '';
    if(k==='montaz'){const T={};L.forEach(p=>(T[p.team||'Tím']=T[p.team||'Tím']||[]).push(p));return `<div class="vagh">${n}</div>${Object.entries(T).sort((a,b)=>a[0].localeCompare(b[0],'sk',{numeric:true})).map(([t,M])=>`<div class="vagt" data-notr>${esc(t)}</div>${M.sort(srt(k)).map(row).join('')}`).join('')}`}
    return `<div class="vagh">${n}</div>${L.map(row).join('')}`}).join('');
  modal(`<div class="va"><div class="vahd">${GEAR}<h2>Zobraziť aplikáciu ako…</h2></div>
    <button class="vai vame ${!v&&WM()!=='proj'?'on':''}" onclick="${v?"VIEWAS.go('')":"VIEWAS.wm('')"}"><span class="vaav adm">${GEAR}</span><span><b>Administrátor</b><small>môj plný pohľad so všetkými právami</small></span>${!v&&WM()!=='proj'?'<i>teraz</i>':'<em>Späť ›</em>'}</button>
    ${!v?`<button class="vai vame ${WM()==='proj'?'on':''}" style="margin-top:6px" onclick="VIEWAS.wm('${WM()==='proj'?'':'proj'}')"><span class="vaav adm"><svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></span><span><b>Pracovný režim – projektant</b><small>stále si admin, ale menu je len to, čo treba na prácu</small></span>${WM()==='proj'?'<i>zapnutý · vypnúť ›</i>':'<em>Zapnúť ›</em>'}</button>`:''}
    <div class="val">${grp||'<p class="dim">Zatiaľ tu nie sú ďalšie kontá.</p>'}</div>
    <div class="vaft"><button class="btn" onclick="closeModal()">Zavrieť</button></div></div>`)}
function band(){let b=document.getElementById('vaband');if(!viewing()){if(b)b.remove();document.documentElement.classList.remove('va-on');wmChip();return}
  if(!b){b=document.createElement('div');b.id='vaband';b.setAttribute('data-notr','');document.body.appendChild(b)}document.documentElement.classList.add('va-on');
  const m=AUTH.me;const h=`<span class="vaeye"><svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span><span class="vatx">Náhľad: <b>${esc(m.name||m.login)}</b><small>${esc(m.roleName||'')} · len na prezeranie</small></span><button onclick="VIEWAS.open()">Zmeniť</button><button class="vaend" onclick="VIEWAS.go('')">Ukončiť</button>`;
  if(b.dataset.h!==h){b.innerHTML=h;b.dataset.h=h}}
function buttons(){const ok=allowed()&&!viewing();   // v náhľade iného profilu sa ovláda len cez oranžový pruh dole
  const mb=document.getElementById('mbar');if(mb){let g=document.getElementById('mbGear');
    if(ok&&!g){const c=document.getElementById('mbChat');if(c){c.insertAdjacentHTML('beforebegin',`<button id="mbGear" aria-label="Náhľad profilov" onclick="VIEWAS.open()">${GEAR}</button>`);const m=document.getElementById('mbMenu');if(m)m.insertAdjacentHTML('afterend','<span id="mbSp"></span>')}}
    if(!ok&&g){g.remove();const s=document.getElementById('mbSp');if(s)s.remove()}}
  const a=document.querySelector('aside');if(a){let d=document.getElementById('vaBtn');const anchor=document.getElementById('meChip')||document.getElementById('status');
    const th=document.getElementById('thBtn');
    if(ok&&d&&th&&d.nextElementSibling!==th){th.insertAdjacentElement('beforebegin',d)}
    if(ok&&!d&&(th||anchor)){(th||anchor).insertAdjacentHTML('beforebegin',`<button id="vaBtn" class="lockbtn chbtn" onclick="VIEWAS.open()">${GEAR}<span>Náhľad profilov</span></button>`)}
    if(!ok&&d)d.remove()}
  band()}
function wmChip(){let c=document.getElementById('wmchip');const on=document.documentElement.classList.contains('wm-proj');if(!on){if(c)c.remove();return}
  if(!c){c=document.createElement('button');c.id='wmchip';c.onclick=()=>VIEWAS.open();c.innerHTML='Pracovný režim';document.body.appendChild(c)}}
setInterval(buttons,700);
window.VIEWAS={open,go,wm:setWM};setInterval(applyWM,800);
const css=document.createElement('style');css.textContent=`
#mbSp{width:44px;flex:none}
html.wm-proj #nsAdm,html.wm-proj #spNav,html.wm-proj #admNav,html.wm-proj #lockBtn,html.wm-proj #nav button[data-v=montaz],html.wm-proj .pvws{display:none!important}
#wmchip{all:unset;cursor:pointer;position:fixed;right:16px;top:12px;z-index:900;font-size:11.5px;font-weight:600;padding:5px 10px;border-radius:999px;background:var(--surface);border:1px solid var(--line);color:var(--muted)}#wmchip:before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:#4FB57F;margin-right:6px}
@media(max-width:900px){#wmchip{bottom:auto;top:calc(62px + env(safe-area-inset-top));left:50%;transform:translateX(-50%)}}
#vaBtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6}
#vaband{position:fixed;left:0;right:0;bottom:0;z-index:950;display:flex;align-items:center;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#E0A33A;color:#2a1d05;box-shadow:0 -10px 30px -12px rgba(0,0,0,.5);font-size:14px}
#vaband .vaeye svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;display:block}
#vaband .vatx{flex:1;min-width:0;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}#vaband .vatx small{font-size:12.5px;opacity:.8}
#vaband button{all:unset;cursor:pointer;padding:7px 12px;border-radius:9px;font-weight:600;font-size:13px;border:1.5px solid rgba(42,29,5,.35)}#vaband .vaend{background:#2a1d05;color:#fff;border-color:#2a1d05}
html.va-on .app{padding-bottom:60px}
@media(min-width:901px){#vaband{left:236px}}
.va{width:min(520px,92vw)}.vahd{display:flex;gap:12px;align-items:center;margin-bottom:14px}.vahd>svg{width:24px;height:24px;flex:none;fill:none;stroke:#4FB57F;stroke-width:1.6}
.vahd h2{margin:0 0 4px;font-size:19px}.vahd p{margin:0;font-size:13.5px;color:var(--muted);line-height:1.5}
.val{max-height:52vh;overflow:auto;margin:6px -6px 0;padding:0 6px}.vagh{font-size:12px;color:var(--muted);font-weight:600;margin:14px 8px 4px}
.vai{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:grid;grid-template-columns:38px minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 10px;border-radius:10px}.vai:hover{background:var(--hover)}.vai.on{background:var(--hover);box-shadow:inset 3px 0 0 #E0A33A}
.vai b{display:block;font-size:14px;font-weight:600}.vai small{display:block;font-size:12.5px;color:var(--muted)}.vai em{font-style:normal;font-size:12.5px;color:#4FB57F;font-weight:600}.vai i{font-style:normal;font-size:12px;color:#E0A33A;font-weight:600}
.vame{border:1px solid var(--line)}.vame.on{box-shadow:inset 3px 0 0 #4FB57F}
.vaav{width:38px;height:38px;border-radius:50%;object-fit:cover;display:flex;align-items:center;justify-content:center;background:#2F6B48;color:#fff;font-weight:700;font-size:14px}.vaav.adm{background:var(--hover);color:var(--ink)}.vaav.adm svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6}
.vagt{font-size:11.5px;color:var(--muted);margin:6px 10px 2px;opacity:.85}
.vaft{display:flex;justify-content:flex-end;margin-top:14px}
@media (max-width:900px){.va{width:auto}.val{max-height:none}}
`;document.head.appendChild(css);
})();
