/* LNStatik – bočný panel s ikonami a prepínač tmavého / svetlého režimu */
(function(){
const P={
 uvod:'<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
 projekty:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 stat:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/><circle cx="16" cy="8" r="2"/>',
 tahaky:'<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8 12h8M8 16h6"/>',
 vypocty:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h2"/><path d="M16 14v5"/>',
 databaza:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
 zlepsenia:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>',
 kons:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 13l3-3 2 2 4-4"/>',
 tim:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .7 3 2.6 3 6"/>',
 panel:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
 vyroba:'<path d="M3 21V10l6 4V10l6 4V6l6 4v11z"/><path d="M7 18h2M12 18h2M17 18h2"/>',
 sklad:'<path d="M3 9l9-5 9 5v12H3z"/><path d="M7 21v-8h10v8M7 17h10"/>',
 krov:'<path d="M2 13 12 5l10 8"/><path d="M5 11v8h14v-8"/><path d="M9 19v-5l3-2.5 3 2.5v5"/>',
 montaz:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
 wiki:'<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h6"/>',
 admin:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 prehlad:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 faktury:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
 cas:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
 odberatelia:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .7 3 2.6 3 6"/>',
 vydavky:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>',
 kapela:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 kalendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 nastavenia:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'};
const svg=d=>`<svg class="ni" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
function icons(){document.querySelectorAll('#nav button[data-v]').forEach(b=>{if(b.querySelector('.ni'))return;const d=P[b.dataset.v];if(d)b.insertAdjacentHTML('afterbegin',svg(d))})}
const dark=()=>document.documentElement.classList.contains('dark');
function setTheme(t){document.documentElement.classList.toggle('dark',t==='dark');try{localStorage.setItem('lns_theme',t)}catch(e){}btn()}
// obnovenie appky na najnovšiu verziu (namiesto Ctrl+Shift+R): zmaže uloženú kópiu a načíta všetko nanovo zo servera
window.LNS_REFRESH=async function(){document.querySelectorAll('#mbRef svg,#rfBtn svg').forEach(s=>s.classList.add('spin'));
  try{if(window.caches){const k=await caches.keys();await Promise.all(k.map(x=>caches.delete(x)))}}catch(e){}
  try{const r=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(r)await r.update()}catch(e){}
  try{sessionStorage.setItem('lns_swr',Date.now())}catch(e){}const u=new URL(location.href);u.searchParams.set('r',Date.now().toString(36));location.replace(u.toString())};
// po obnovení odstráň pomocný parameter z adresy
try{const u=new URL(location.href);if(u.searchParams.has('r')){u.searchParams.delete('r');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash)}}catch(e){}
function btn(){let b=document.getElementById('thBtn');const a=document.querySelector('aside');if(!a)return;
  if(!b){b=document.createElement('button');b.id='thBtn';b.className='lockbtn thbtn';b.onclick=()=>setTheme(dark()?'light':'dark');const tl=document.getElementById('sbTools'),st=document.getElementById('status');if(tl)tl.insertBefore(b,tl.firstChild);else a.insertBefore(b,st?st.nextSibling:null)}
  if(!document.getElementById('rfBtn')){const r=document.createElement('button');r.id='rfBtn';r.className='lockbtn thbtn';r.setAttribute('aria-label','Obnoviť aplikáciu');r.onclick=()=>LNS_REFRESH();r.innerHTML=svg('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>')+'Obnoviť aplikáciu';b.parentNode.insertBefore(r,b.nextSibling)}
  b.innerHTML=dark()?svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>')+'Svetlý režim':svg('<path d="M20 14.5A8 8 0 0 1 9.5 4 7 7 0 1 0 20 14.5z"/>')+'Tmavý režim';b.setAttribute('aria-label',dark()?'Svetlý režim':'Tmavý režim')}
// ---------- mobil a tablet: horná lišta + vysúvacie menu ----------
function mobile(){if(document.getElementById('mbar'))return;
  const bar=document.createElement('div');bar.id='mbar';
  bar.innerHTML=`<button id="mbMenu" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><span style="width:44px;flex:none"></span><div class="mbl" onclick="go('uvod')"><img class="lt" src="vendor/brand/tectum.svg?v=3" alt="TECTUM NOVUM"><img class="dk" src="vendor/brand/tectum-dark.svg?v=3" alt=""></div><button id="mbRef" aria-label="Obnoviť aplikáciu" title="Obnoviť na najnovšiu verziu" onclick="LNS_REFRESH()"><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg></button><button id="mbChat" aria-label="Správy" onclick="window.CHAT&&CHAT.toggle()"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg><em class="chbadge"></em></button>`;
  document.body.appendChild(bar);const bd=document.createElement('div');bd.id='navbd';document.body.appendChild(bd);
  const close=()=>document.body.classList.remove('navopen');
  document.getElementById('mbMenu').onclick=()=>document.body.classList.toggle('navopen');bd.onclick=close;
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('aside button');if(t&&!t.classList.contains('admTg')&&document.body.classList.contains('navopen'))setTimeout(close,60)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
const mcss=document.createElement('style');mcss.textContent=`
@media (pointer:coarse),(max-width:1199px){html .btn{min-height:44px}html .btn.sm{min-height:38px}html aside nav button{min-height:46px}.pvr{min-height:56px}.pvqt button{padding:11px 0!important}}
/* nenápadné poradové čísla v zoznamoch (projekty, CP, sklad, databáza, objednávatelia, vylepšenia) */
*:has(> :is(.pvr,.sk-row,.obr,.zlr)){counter-reset:lnrow}
:is(.pvr,.sk-row,.obr,.zlr):not(.pvhd){position:relative;counter-increment:lnrow}
:is(.pvr,.sk-row,.obr,.zlr):not(.pvhd)::before{content:counter(lnrow);position:absolute;left:0;width:22px;text-align:right;padding-right:4px;box-sizing:border-box;top:50%;transform:translateY(-50%);font-size:10px;line-height:1;font-weight:500;font-variant-numeric:tabular-nums;color:var(--muted);opacity:.45;pointer-events:none}
.pvr,.sk-row,.sk-th,.obr{padding-left:26px!important}.zlr{padding-left:28px!important}
/* aktívna položka menu: farebný prechod do strateny zľava doprava (bez rámika) */
html aside nav button.on,html.dark aside nav button.on{background:linear-gradient(90deg,rgba(79,181,127,.13),rgba(79,181,127,.04) 60%,rgba(79,181,127,0))!important;box-shadow:none!important;color:var(--ink)!important;font-weight:600}
html:not(.dark) aside nav button.on{background:linear-gradient(90deg,rgba(47,138,18,.10),rgba(47,138,18,.03) 60%,rgba(47,138,18,0))!important}
html aside nav button.on::before{background:#4FB57F!important;left:-14px!important}
/* spodné tlačidlá panela: jemnejšie, zarovnané vľavo */
html body aside>#status{order:1!important;margin:6px 0 0!important;padding:0 12px!important}html body aside>#lockBtn{order:4!important}html body aside>#meChip{order:3!important;margin-top:auto!important;padding-top:14px!important}html body aside>.lgout{order:5!important}html body aside>#sigSide{order:6!important;margin-top:4px!important}html aside .lockbtn,html.dark aside .lockbtn{display:flex!important;align-items:center;justify-content:flex-start!important;gap:10px;height:36px!important;min-height:36px!important;box-sizing:border-box!important;padding:0 12px!important;line-height:1!important;margin:3px 0 0!important;border-radius:10px!important;border:1px solid transparent!important;background:rgba(255,255,255,.035)!important;color:var(--ink2)!important;font-size:13.5px!important;font-weight:500;opacity:1!important;transition:background .15s,color .15s}
html aside .lockbtn:hover{background:rgba(255,255,255,.075)!important;color:var(--ink)!important}
html:not(.dark) aside .lockbtn{background:rgba(0,0,0,.035)!important}html:not(.dark) aside .lockbtn:hover{background:rgba(0,0,0,.07)!important}
html aside .lockbtn svg{width:16px!important;height:16px!important;flex:none;opacity:.75}
html aside .lockbtn.lgout{background:none!important;color:var(--muted)!important;margin-top:8px!important}html aside .lockbtn.lgout:hover{color:#EE7B6A!important;background:rgba(238,123,106,.08)!important}
html aside .chbadge{margin-left:auto}

html.dark{color-scheme:dark}html:not(.dark){color-scheme:light}
/* jednotné výšky ovládacích prvkov – všetko v jednom riadku je rovnako vysoké a zarovnané */
html .btn{box-sizing:border-box;height:38px;padding:0 14px;line-height:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;vertical-align:middle;font-size:14px}
html .btn.sm{height:30px;padding:0 11px;font-size:13px;border-radius:8px}
html .btn svg{flex:none}
html .pjs{height:38px;box-sizing:border-box}
html .pjicb{height:38px!important;width:38px!important}
html .pjh,html .head,html .mfoot>div,html .nwff,html .wfb,html .obtb{align-items:center}
html .head>div:last-child{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
html .mfoot{align-items:center}
html .pjtb select.pill,html .pjtb .seg{height:34px;box-sizing:border-box}
html .pjtb .seg button{display:inline-flex;align-items:center;height:28px;line-height:1}
html input[type=checkbox]{vertical-align:middle;margin-top:0}
html .zlm{display:inline-flex;align-items:center;gap:7px;line-height:1.2}html .zlm input,html .kact input,html .pjstal input,html .lgrm input{margin:0;flex:none}
html .pjtb1{align-items:center}
@media (max-width:700px){html .btn{height:40px}html .btn.sm{height:34px}}

#mbar,#navbd{display:none}
#nsOps,#spNav{display:flex;flex-direction:column;gap:2px}#nsOps>button,#spNav>button,#nsAdm>button{width:100%;box-sizing:border-box}
@media (min-width:1200px) and (pointer:fine),(min-width:1401px){aside{position:sticky;top:0;align-self:start;height:100vh;height:100dvh;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}aside::-webkit-scrollbar{display:none}}
@media (max-width:1199px),(pointer:coarse) and (max-width:1400px){
 html body:not(.m-start) .app{display:block!important}
 html aside{position:fixed!important;top:0!important;left:0;bottom:0;height:100%!important;width:min(292px,86vw);z-index:960;display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important;justify-content:flex-start!important;gap:6px!important;padding:16px 12px calc(18px + env(safe-area-inset-bottom))!important;overflow-y:auto;overscroll-behavior:contain;transform:translateX(-104%);transition:transform .22s ease;background:var(--side)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border:0!important;box-shadow:20px 0 50px -20px rgba(0,0,0,.6)}
 html body.navopen aside{transform:none}
 html aside .brand{flex:none!important;order:0!important;margin:0 0 6px!important;padding:2px 4px!important}
 html aside nav{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;overflow:visible!important;margin:0!important;padding:0!important;width:auto!important;order:0!important;gap:2px!important}
 html aside nav button{white-space:normal!important;padding:10px 10px!important;border-radius:8px!important;flex:none!important;align-self:stretch!important;font-size:15px}
 html aside nav button.on{background:var(--side2)!important;color:#fff!important;box-shadow:inset 3px 0 0 #fff!important}
 html aside nav .sep,html aside nav small,html aside .save{display:block!important}
 html aside .lockbtn{order:0!important;margin:6px 0 0!important;padding:9px 12px!important;font-size:14px!important}
 html #nav .admTg{display:flex!important}html body.adm #admNav{display:block!important}html #admIn{display:none!important}html body.admx #admIn{display:block!important}html #admNav small{display:block!important}
 html #mini{order:0!important;width:auto!important}
 #mbar{display:flex;position:fixed;top:0;left:0;right:0;z-index:940;height:calc(56px + env(safe-area-inset-top));padding:env(safe-area-inset-top) 8px 0;align-items:center;gap:6px;background:var(--side);border-bottom:1px solid var(--line)}
 #mbar button{all:unset;cursor:pointer;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:10px;color:var(--sideink,#C9CBD0);position:relative}#mbar button:active{background:var(--side2)}
 #mbar svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 @keyframes lnspin{to{transform:rotate(360deg)}}svg.spin{animation:lnspin .8s linear infinite}
#mbar .mbl{flex:1;display:flex;justify-content:center;cursor:pointer}#mbar .mbl img{height:26px;width:auto;aspect-ratio:698/170}#mbar .dk{display:none}html.dark #mbar .dk{display:block}html.dark #mbar .lt{display:none}
 #mbar .chbadge{position:absolute;top:6px;right:4px}
 html .ov{top:calc(56px + env(safe-area-inset-top))}
 #navbd{display:block;position:fixed;inset:0;z-index:950;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .2s}body.navopen #navbd{opacity:1;pointer-events:auto}
 html main,html #main{padding-top:calc(72px + env(safe-area-inset-top))!important}
 body.m-start #mbar,body.m-start #navbd{display:none}
}

/* spodok bočného panela – finálny: bez rámikov, profil, rad nástrojov, nenápadný podpis */
html body #sbFoot{position:relative;margin-top:auto;padding:14px 0 0;display:flex;flex-direction:column;background:none;border:0;border-radius:0}
html body #sbFoot::before{content:"";position:absolute;top:0;left:6px;right:6px;height:1px;background:linear-gradient(90deg,transparent,var(--line) 20%,var(--line) 80%,transparent)}
html body #sbFoot>#meChip{order:0!important;margin:0!important;padding:6px!important;border:0!important;border-radius:10px!important;gap:11px!important;background:none!important;box-shadow:none!important}
html body #sbFoot>#meChip:hover{background:rgba(255,255,255,.035)!important}
html:not(.dark) body #sbFoot>#meChip:hover{background:rgba(0,0,0,.035)!important}
html body #sbFoot>#meChip::after{display:none!important}
html body #sbFoot>#meChip>img,html body #sbFoot>#meChip>span:first-child{width:34px!important;height:34px!important;min-width:34px;font-size:12px!important;box-shadow:none!important}
html body #sbFoot>#meChip b{font-size:13.5px!important;font-weight:600!important;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body #sbFoot>#meChip small{display:block!important;font-size:11.5px!important;margin-top:2px!important;color:var(--muted)!important}
html body #sbFoot>#sbTools{order:1;display:flex;align-items:center;gap:2px;margin:8px 0 0;padding:0 2px}
html body #sbTools>#status{position:absolute;left:32px;top:46px;margin:0!important;padding:0!important;width:10px;height:10px;border-radius:50%;font-size:0!important;background:#4FB57F;border:2px solid var(--side);box-sizing:border-box;cursor:default;z-index:2}
html body #sbTools>#status[data-s=busy]{background:#c9a86a;animation:ssPulse 1.6s ease-in-out infinite}html body #sbTools>#status[data-s=err]{background:#C46A7A}
@keyframes ssPulse{50%{opacity:.4}}
html body #sbTools .lockbtn,html.dark body #sbTools .lockbtn{position:relative;width:34px!important;height:32px!important;min-height:32px!important;padding:0!important;margin:0!important;justify-content:center!important;font-size:0!important;gap:0!important;background:transparent!important;border:0!important;border-radius:8px!important;color:var(--muted)!important;flex:none;opacity:.85}
html body #sbTools .lockbtn span{display:none}
html body #sbTools .lockbtn svg{width:16px!important;height:16px!important;margin:0!important;flex:none}
html body #sbTools .lockbtn:hover{background:rgba(255,255,255,.06)!important;color:var(--ink)!important;opacity:1}
html:not(.dark) body #sbTools .lockbtn:hover{background:rgba(0,0,0,.05)!important}
html body #sbTools #vaBtn{order:1}html body #sbTools #thBtn{order:2}html body #sbTools #rfBtn{order:3}html body #sbTools #lockBtn{order:4}html body #sbTools #migBtn{order:5}
html body #sbTools .lgout,html.dark body #sbTools .lgout{order:9;margin-left:auto!important}
html body #sbTools .lgout:hover{color:#C46A7A!important;background:rgba(196,106,122,.09)!important}
html body:not(.adm) #sbTools #lockBtn{display:none!important}
html body #sbTools .lockbtn::after{content:attr(aria-label);position:absolute;bottom:calc(100% + 6px);left:50%;transform:translate(-50%,3px);white-space:nowrap;font-size:11px;font-weight:500;padding:4px 8px;border-radius:6px;background:#1d1e21;color:#e6e7e9;border:1px solid rgba(255,255,255,.08);opacity:0;pointer-events:none;transition:opacity .12s,transform .12s;z-index:5}
html body #sbTools #vaBtn::after{left:0;transform:translate(0,3px)}html body #sbTools .lgout::after{left:auto;right:0;transform:translate(0,3px)}
html body #sbTools .lockbtn:hover::after{opacity:1;transform:translate(-50%,0)}html body #sbTools #vaBtn:hover::after,html body #sbTools .lgout:hover::after{transform:translate(0,0)}
html body aside>#sigSide{display:flex!important;align-items:center;justify-content:center!important;gap:9px!important;margin-top:14px!important;padding:0 0 2px!important;opacity:.45!important;transition:opacity .2s}
html body aside>#sigSide:hover{opacity:.8!important}
html body aside>#sigSide::before{display:none!important}
html body aside>#sigSide>svg{width:13px!important;height:13px!important;padding:0!important;border:0!important;opacity:1!important}
html body aside>#sigSide .sgd{display:block!important;width:1px;height:11px;background:var(--muted);opacity:.5}
html body aside>#sigSide span{display:block!important}
html body aside>#sigSide b{font-size:9.5px!important;letter-spacing:.26em!important;font-weight:600!important;color:var(--muted)!important}
html body aside>#sigSide small{display:none!important}
`;document.head.appendChild(mcss);
function init(){icons();btn();mobile()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.LNSUI={setTheme};
})();

// ---------- telefón / tablet: namiesto veľkého systémového zoznamu malé rozbaľovacie menu pri prvku (platí pre všetky výbery v aplikácii) ----------
(function(){const coarse=()=>matchMedia('(pointer:coarse)').matches||innerWidth<=900;let M=null,T0=null;
  const css=document.createElement('style');css.textContent=`.lnsdd{position:fixed;z-index:2000;background:var(--surface,#1d1f23);color:var(--ink,#eee);border:1px solid var(--line,#333);border-radius:12px;box-shadow:0 18px 40px -12px rgba(0,0,0,.55);padding:4px;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.lnsdd button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;min-height:38px;padding:8px 12px;border-radius:8px;font-size:14px;line-height:1.25;cursor:pointer}.lnsdd button:active,.lnsdd button.on{background:var(--hover,#2a2d32)}.lnsdd button.on{font-weight:600}.lnsdd button span{flex:1;min-width:0}.lnsdd button i{font-style:normal;color:#4FB57F}
.lnsdd button[disabled]{opacity:.4}.lnsdd .g{font-size:11.5px;color:var(--muted,#999);font-weight:600;padding:8px 12px 3px}`;document.head.appendChild(css);
  function close(){if(M){M.remove();M=null;removeEventListener('scroll',close,true);removeEventListener('resize',close)}}
  function open(sel){close();const r=sel.getBoundingClientRect(),host=sel.closest('label,.pvs,.f')||sel,hr=host.getBoundingClientRect();const m=document.createElement('div');m.className='lnsdd';m.setAttribute('role','listbox');
    let h='';[...sel.children].forEach(ch=>{const one=o=>`<button type="button" data-v="${encodeURIComponent(o.value)}" class="${o.selected?'on':''}" ${o.disabled?'disabled':''}><span>${o.textContent.replace(/[&<]/g,c=>c==='&'?'&amp;':'&lt;')}</span>${o.selected?'<i>✓</i>':''}</button>`;
      if(ch.tagName==='OPTGROUP')h+=`<div class="g">${ch.label}</div>`+[...ch.children].map(one).join('');else if(ch.tagName==='OPTION')h+=one(ch)});m.innerHTML=h;document.body.appendChild(m);
    const W=Math.min(innerWidth-16,Math.max(hr.width,200,Math.min(300,m.scrollWidth+8)));const below=innerHeight-hr.bottom-12,above=hr.top-12,up=below<220&&above>below;const mh=Math.min(Math.max(up?above:below,160),Math.round(innerHeight*.5),360);
    m.style.width=W+'px';m.style.maxHeight=mh+'px';m.style.left=Math.max(8,Math.min(hr.left,innerWidth-W-8))+'px';if(up)m.style.bottom=(innerHeight-hr.top+4)+'px';else m.style.top=(hr.bottom+4)+'px';
    const on=m.querySelector('.on');if(on)on.scrollIntoView({block:'center'});
    m.onclick=e=>{const b=e.target.closest('button[data-v]');if(!b||b.disabled)return;const v=decodeURIComponent(b.dataset.v);close();if(sel.value!==v){sel.value=v;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}))}};
    M=m;setTimeout(()=>{addEventListener('scroll',e=>{if(M&&!M.contains(e.target))close()},true);addEventListener('resize',close)},0)}
  document.addEventListener('touchstart',e=>{const s=e.target.closest&&e.target.closest('select');T0=s&&!s.multiple&&!(s.size>1)&&!s.disabled?{s,x:e.touches[0].clientX,y:e.touches[0].clientY}:null;if(M&&!M.contains(e.target)&&!s)close()},{capture:true,passive:true});
  document.addEventListener('touchend',e=>{if(!T0||!coarse())return;const t=e.changedTouches[0];if(Math.abs(t.clientX-T0.x)>10||Math.abs(t.clientY-T0.y)>10){T0=null;return}e.preventDefault();const s=T0.s;T0=null;s.blur();open(s)},{capture:true});
  document.addEventListener('mousedown',e=>{const s=e.target.closest&&e.target.closest('select');if(s&&M)e.preventDefault();if(M&&!M.contains(e.target))close()},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();

// ---------- predvolené zobrazenie sekcie (každý používateľ si uloží vlastné) ----------
(function(){const DK={panel:['hTab','hb'],projekty:['pFl','pWs'],vypocty:['cM','cG'],sklad:['skF','skQ'],vyroba:['vyN','vyMode','vyCrew'],tim:['tmV'],stat:['stF']};
  const key=()=>'lns_defv_'+((window.AUTH&&AUTH.me&&AUTH.me.login)||'');
  const all=()=>{try{return JSON.parse(localStorage.getItem(key())||'{}')}catch(e){return {}}};
  const put=o=>{try{localStorage.setItem(key(),JSON.stringify(o))}catch(e){}};
  const snap=v=>{const o={};(DK[v]||[]).forEach(k=>{if(S[k]!==undefined&&S[k]!==null)o[k]=JSON.parse(JSON.stringify(S[k]))});return o};
  window.DEFV={has:v=>!!all()[v],
    toggle(v){const A=all();if(A[v]&&JSON.stringify(A[v])===JSON.stringify(snap(v))){delete A[v];put(A);toast('Predvolené zobrazenie zrušené')}else{A[v]=snap(v);put(A);toast('Uložené ako tvoje predvolené zobrazenie')}mark()},
    apply(v){const d=all()[v];if(!d)return;Object.entries(d).forEach(([k,x])=>{S[k]=JSON.parse(JSON.stringify(x));if(k==='hTab')try{localStorage.setItem('lns_htab',x)}catch(e){}})}};
  const PIN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l-1 6 4 4H6l4-4z"/><path d="M12 14v6"/></svg>';
  function mark(){document.querySelectorAll('#nav .dvpin').forEach(x=>x.remove());const v=S.view;const m=document.getElementById('main');if(!m||!DK[v])return;
    let p=m.querySelector('.dvpin2');const on=DEFV.has(v);if(p&&p.dataset.v!==v){p.remove();p=null}
    if(!p){p=document.createElement('button');p.className='dvpin2';p.dataset.v=v;p.type='button';p.onclick=e=>{e.preventDefault();e.stopPropagation();DEFV.toggle(v)};
      const tabs=m.querySelector('.mpt2');const h=m.querySelector('h1');if(v==='panel'&&tabs)tabs.appendChild(p);else if(h)h.appendChild(p);else return}
    if(p.dataset.on===String(on))return;p.dataset.on=String(on);p.classList.toggle('on',on);p.title=on?'Toto je tvoje predvolené zobrazenie – klikni pre zrušenie':'Nastaviť toto zobrazenie ako predvolené (otvorí sa takto z menu)';p.innerHTML=PIN+'<span>'+(on?'Predvolené':'Nastaviť ako predvolené')+'</span>'}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#nav button[data-v]');if(b&&!e.target.closest('.dvpin')&&S.view!==b.dataset.v)DEFV.apply(b.dataset.v)},true);
  setInterval(()=>{if(!document.hidden&&!document.getElementById('vazov'))mark()},1500);setTimeout(mark,300);(function obs(){const m=document.getElementById('main');if(!m)return setTimeout(obs,200);new MutationObserver(()=>mark()).observe(m,{childList:true})})();
  const st=document.createElement('style');st.textContent=`.dvpin2{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:4px 8px;margin-left:10px;position:relative;top:-.12em;line-height:1.2;border-radius:7px;font-size:11.5px!important;font-weight:400!important;color:var(--muted);opacity:.55;vertical-align:middle;white-space:nowrap;letter-spacing:0;transition:opacity .15s,background .15s}
.dvpin2 svg{width:13px;height:13px}.dvpin2:hover{opacity:1;background:rgba(255,255,255,.05);color:var(--ink)}
.dvpin2.on{opacity:.9;color:#c9a86a}.dvpin2.on svg{fill:rgba(201,168,106,.25)}
.mpt2 .dvpin2{margin-left:auto;align-self:center}
.dvpin2:not(.on) span{max-width:0;overflow:hidden;transition:max-width .2s}.dvpin2:not(.on):hover span{max-width:200px}
@media (max-width:700px){.dvpin2 span{display:none}}`;document.head.appendChild(st)})();

// ---------- kontrola novej verzie: porovná verzie súborov s tými na serveri ----------
window.LNS_HASUPD=()=>{document.body.classList.add('hasupd');document.querySelectorAll('#rfBtn,#mbRef').forEach(b=>{b.title='Je pripravená nová verzia appky – klikni a obnov';b.setAttribute('aria-label',b.title)})};
{const st=document.createElement('style');st.textContent=`body.hasupd #rfBtn,body.hasupd #mbRef{position:relative;color:#ff5a4e!important}body.hasupd #rfBtn svg,body.hasupd #mbRef svg{stroke:#ff5a4e!important;filter:drop-shadow(0 0 4px rgba(255,90,78,.75))}
body.hasupd #rfBtn,body.hasupd #mbRef{border-radius:50%;animation:updP 1.8s ease-out infinite;background:rgba(255,90,78,.1)!important}
@keyframes updP{0%{box-shadow:0 0 0 0 rgba(255,90,78,.5)}100%{box-shadow:0 0 0 9px rgba(255,90,78,0)}}@media(prefers-reduced-motion:reduce){body.hasupd #rfBtn,body.hasupd #mbRef{animation:none}}`;document.head.appendChild(st)}
(function(){const sig=t=>(t.match(/src\/[a-z0-9]+\.js\?v=[0-9a-f]+/g)||[]).sort().join('|');
  const mine=()=>sig([...document.querySelectorAll('script[src]')].map(x=>x.getAttribute('src')).join(' '));
  async function check(){try{if(document.hidden||document.body.classList.contains('hasupd'))return;const t=await (await fetch('index.html?_='+Date.now(),{cache:'no-store'})).text();const a=sig(t),b=mine();
    if(a&&b&&a!==b){if(window.LNS_UPDATING&&LNS_UPDATING())return;LNS_HASUPD()}}catch(e){}}
  setTimeout(check,8000);setInterval(check,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})})();

// ---------- menu: nový štýl označenia aktívnej a prejdenej položky ----------
(function(){const st=document.createElement('style');st.textContent=`
html body aside nav button[data-v],html body aside nav button[data-sp]{position:relative;background:none!important;box-shadow:none!important;border-radius:9px!important;transition:color .15s,background .15s}
html body aside nav button[data-v]:not(.on):hover,html body aside nav button[data-sp]:not(.on):hover,html.dark body aside nav button[data-v]:not(.on):hover,html.dark body aside nav button[data-sp]:not(.on):hover{background:none!important;color:var(--ink)!important}
html body aside nav button.on,html.dark body aside nav button.on{background:linear-gradient(90deg,rgba(201,168,106,.10),rgba(201,168,106,.02) 55%,transparent)!important;color:var(--ink)!important;font-weight:600}
html body aside nav button.on::before{content:""!important;position:absolute!important;left:-14px!important;top:9px!important;bottom:9px!important;width:2px!important;height:auto!important;border-radius:2px!important;background:#c9a86a!important}
html body aside nav button.on svg{color:#c9a86a!important;stroke:#c9a86a}
`;document.head.appendChild(st)})();
