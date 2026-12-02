/* LNStatik / TECTUM NOVUM – prepojenie appky so serverom (Cloudflare).
   Nahrádza prihlásenie cez Microsoft a ukladanie do OneDrive z prehliadača:
   - prihlásenie heslom (admin) alebo iniciálami + PIN,
   - údaje v databáze servera (priestory 'tectum' a 'private'),
   - súbory v OneDrive cez server.
   Poskytuje rovnaké rozhranie ako pôvodné úložisko: window.AUTH a claude.use('db'|'user'|'downloads'|'assets'). */
(function(){
const API=(()=>{try{return localStorage.getItem('lns_api')||''}catch(e){return ''}})()||'https://lnstatik-api.lnstatika.workers.dev/api';
// režim servera je predvolený pre všetkých; starý osobný režim (OneDrive) len zámerne cez ?srv=0, späť ?srv=1
try{const q=new URLSearchParams(location.search);if(q.has('srv')){localStorage.setItem('lns_srv',q.get('srv')==='0'?'0':'1');history.replaceState(null,'',location.pathname+location.hash)}}catch(e){}
const ON=(()=>{try{return localStorage.getItem('lns_srv')!=='0'}catch(e){return true}})();
window.LNS_SRV=ON;
// ---------- jednorazový presun údajov z OneDrive na server (spúšťa sa v pôvodnom režime) ----------
window.LNS_MIGRATE=function(){
  const it=window.S&&S.items||{};const n={proj:0,ost:0};Object.values(it).forEach(v=>{if(v&&v.kind==='proj')n.proj++;else n.ost++});
  modal(`<h2>Presun na server TECTUM NOVUM</h2><p>Všetky údaje appky sa skopírujú na server. Údaje v OneDrive ostanú nedotknuté ako záloha.</p>
   <form id="migF"><div class="f"><label>Projekty a CP (${n.proj}) presunúť do</label><select name="ws"><option value="tectum">Firemné projekty (TECTUM)</option><option value="private">Moje projekty (len ja)</option></select></div>
   <p class="dim">Ostatné (${n.ost}: odberatelia, faktúry, čas, výdavky, kapela, nastavenia…) pôjdu do priestoru, ktorý vidíš len ty. Šablóny projektov budú spoločné pre firmu.</p>
   <div class="f"><label>Tvoje heslo do servera</label><input name="pw" type="password" autocomplete="current-password" required></div>
   <p class="dim" id="migS"></p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Presunúť a prepnúť appku</button></div></div></form>`);
  const f=document.getElementById('migF'),st=t=>{document.getElementById('migS').textContent=t};
  f.onsubmit=async ev=>{ev.preventDefault();const b=f.querySelector('.btn.p');b.disabled=true;
    try{st('Prihlasujem…');let r=await fetch(API+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({login:f.pw.value})});let j=await r.json();if(!r.ok)throw new Error(j.error||'Prihlásenie zlyhalo');
      const tok=j.token,H={'Content-Type':'application/json',Authorization:'Bearer '+tok};const pws=f.ws.value;
      const ent=Object.entries(it);const st0=it.settings||{};
      const T={kind:'tsettings',ptpl:st0.ptpl,pcard:st0.pcard,ptplDef:st0.ptplDef,ptplDefCp:st0.ptplDefCp};Object.keys(T).forEach(k=>T[k]===undefined&&delete T[k]);
      const jobs=ent.map(([id,d])=>{const ws=d.kind==='proj'?pws:'private';const data={...d};delete data.ws;return {id,ws,kind:d.kind||(id==='settings'?'settings':'misc'),data}});
      jobs.push({id:'tsettings',ws:'tectum',kind:'tsettings',data:T});
      let k=0;for(const x of jobs){k++;st(`Kopírujem ${k} / ${jobs.length}…`);r=await fetch(API+'/items/'+encodeURIComponent(x.id),{method:'PUT',headers:H,body:JSON.stringify({ws:x.ws,kind:x.kind,data:x.data})});if(!r.ok){j=await r.json().catch(()=>({}));throw new Error((j.error||'Chyba')+' pri '+x.id)}}
      sessionStorage.setItem('lns_tok',tok);localStorage.setItem('lns_srv','1');st('Hotovo – prepínam appku…');setTimeout(()=>location.reload(),800)}
    catch(e){st('Chyba: '+e.message);b.disabled=false}}};
if(!ON){setInterval(()=>{const A=window.AUTH;if(A&&A.ok&&A.owner!==false&&!document.getElementById('migBtn')){const st=document.getElementById('status');if(st){st.insertAdjacentHTML('beforebegin','<button id="migBtn" class="lockbtn" style="border-color:#5A8F2E;color:#7FC456" onclick="LNS_MIGRATE()">Prejsť na server TECTUM</button>')}}},1500);return}

const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let TOK=null;try{TOK=sessionStorage.getItem('lns_tok');localStorage.removeItem('lns_tok')}catch(e){}
const AUTH={ok:false,ready:false,err:'',user:'',owner:false,admin:false,srv:true,me:null};window.AUTH=AUTH;
let authedRes;const authed=new Promise(r=>authedRes=r);

const VIEW=(()=>{try{return sessionStorage.getItem('lns_viewas')||''}catch(e){return ''}})();
async function api(path,opt={}){const h={...(opt.headers||{})};if(TOK)h.Authorization='Bearer '+TOK;if(VIEW&&TOK&&!path.startsWith('/auth/'))h['X-View-As']=VIEW;if(opt.json!==undefined){h['Content-Type']='application/json';opt.body=JSON.stringify(opt.json)}
  const r=await fetch(API+path,{...opt,headers:h});
  if(r.status===401&&!path.startsWith('/auth/login')){if(TOK||AUTH.ok)logoutLocal();throw new Error('Prihlásenie vypršalo')}
  return r}
async function apiJ(path,opt){const r=await api(path,opt);let j={};try{j=await r.json()}catch(e){}if(!r.ok&&r.status!==409){const e=new Error(j.error||('Server '+r.status));e.status=r.status;e.body=j;throw e}j._status=r.status;return j}
// ---------- ukazovateľ priebehu pre dlhšie operácie (ukladanie, nahrávanie, sťahovanie) ----------
const PROG=(()=>{let seq=0,raf=0;const J={};
  // plynulý ukazovateľ: zobrazená hodnota (d) sa jemne dobieha k skutočnej (p); kým server dokončuje, pomaly sa plíži ďalej
  function box(){let b=document.getElementById('prog');if(!b){b=document.createElement('div');b.id='prog';b.setAttribute('data-notr','');document.body.appendChild(b)}return b}
  function draw(){const b=box();const L=Object.entries(J).filter(([,j])=>j.vis);b.className=L.length?'on':'';
    const have=new Set(L.map(([id])=>'pr'+id));[...b.children].forEach(c=>{if(!have.has(c.id))c.remove()});
    L.forEach(([id,j])=>{let r=document.getElementById('pr'+id);if(!r){r=document.createElement('div');r.className='prr';r.id='pr'+id;r.innerHTML='<div class="prt"><span></span><b></b></div><div class="prb"><i></i></div>';b.appendChild(r)}
      r.querySelector('span').textContent=window.tr?tr(j.label):j.label;r.querySelector('b').textContent=Math.floor(j.d*100)+' %';r.querySelector('i').style.transform=`scaleX(${j.d.toFixed(4)})`;r.classList.toggle('fin',j.fin)})}
  function tick(){let any=false;for(const j of Object.values(J)){if(!j.fin&&j.real&&j.p>=.95)j.p=Math.min(.99,j.p+(.995-j.p)*.004);if(!j.fin&&!j.real)j.p+=(0.92-j.p)*.012;
      const t=j.fin?1:j.p;j.d+=Math.max((t-j.d)*(j.fin?.14:.035),t>j.d?.0007:0);if(j.d>t)j.d=t;any=true}
    draw();raf=any?requestAnimationFrame(tick):0}
  const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  function start(label,real){const id=++seq;const j=J[id]={label,p:0,d:0,real:!!real,vis:false,fin:false};j.show=setTimeout(()=>{j.vis=true;run()},real?0:280);return id}
  function set(id,p){const j=J[id];if(!j)return;j.p=Math.max(j.p,Math.min(1,p));run()}
  function done(id){const j=J[id];if(!j)return;clearTimeout(j.show);if(!j.vis){delete J[id];return}j.fin=true;j.p=1;run();setTimeout(()=>{delete J[id];draw()},650)}
  return {start,set,done}})();
window.PROG=PROG;
const _apiJ=apiJ;
async function apiJp(path,opt){const m=(opt&&opt.method)||'GET';if(m==='GET'||(opt&&opt.quiet))return _apiJ(path,opt);
  const id=PROG.start(m==='DELETE'?'Mažem…':'Ukladám…');try{return await _apiJ(path,opt)}finally{PROG.done(id)}}
window.SRV={api,apiJ:apiJp,API};
function logoutLocal(){TOK=null;try{sessionStorage.removeItem('lns_tok');sessionStorage.removeItem('lns_viewas')}catch(e){}AUTH.ok=false;if(typeof render==='function')render()}

// ---------- prihlasovacia obrazovka ----------
AUTH.loginHTML=function(){let LAST='';try{LAST=localStorage.getItem('lns_last')||''}catch(e){}
  if(AUTH.me&&AUTH.me.mustChange)return `<div class="lgn lgx">${lgBg()}<div class="lgcard">
    <h1>Vitaj, ${esc(AUTH.me.name||AUTH.me.login)}</h1><p>Nastav si vlastné heslo.<br>Odteraz sa budeš prihlasovať menom <b>${esc(AUTH.me.username||AUTH.me.login)}</b> a týmto heslom.</p>
    <ul class="lgr"><li>aspoň 6 znakov</li><li>aspoň jedno malé a jedno veľké písmeno</li><li>aspoň jedno číslo</li></ul>
    <p class="lgw">Nepoužívaj heslo, ktoré už máš inde (e-mail, banka a pod.). Administrátor aplikácie môže heslá vidieť.</p>
    <form onsubmit="event.preventDefault();SRV.setPin(this)"><input name="p" type="password" maxlength="64" autocomplete="new-password" placeholder="nové heslo" required><input name="p2" type="password" maxlength="64" autocomplete="new-password" placeholder="zopakuj heslo" required><button>Uložiť heslo</button></form><p class="lge" id="lge"></p>${lgLogo()}</div></div>`;
  return `<div class="lgn lgx" data-notr>${lgBg()}<div class="lgcard"><div class="lghd"><h2>Sign in</h2>${LGLOCK}</div><p class="lgsub">Welcome back. Please enter your details.</p>
    <form onsubmit="event.preventDefault();SRV.login(this)"><label class="lgf">Username<input name="u" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Username (e.g. j.novak)" aria-label="Username" value="${esc(LAST)}" ${LAST?'':'autofocus'}></label><label class="lgf">Password<div class="lgpw"><input name="l" type="password" autocomplete="current-password" placeholder="Password" aria-label="Password" required ${LAST?'autofocus':''}><button type="button" class="lgeye" aria-label="Show password" title="Show password" onclick="SRV.eye(this)"><svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div></label><label class="lgrm"><input type="checkbox" name="rm" ${LAST?'checked':''}> Remember me</label><button>Sign in</button></form><p class="lgu" id="lgu"></p><p class="lge" id="lge"></p>${lgLogo()}</div><button type="button" class="lggear" title="nastavenia aplikácie (administrátor)" onclick="SRV.admSet()"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.4 7.4 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.4 7.4 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.4 7.4 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.4 7.4 0 0 0 2.6-1.5l2.4 1 2-3.4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></button></div>`};

// ---------- nastavenia aplikácie z prihlasovacej obrazovky (používateľ 30. 11.): len admin, bez <form> a bez ukladania hesla v prehliadači ----------
SRV.admSet=function(){const box=document.querySelector('.lgx .lgcard')||document.querySelector('.lgn');      /* 2. 12.: v tej istej karte ako prihlásenie */if(!box)return;const keep=box.innerHTML;let tok=null;
  const gear=document.querySelector('.lggear');if(gear)gear.hidden=true;      /* 2. 12.: druhé kliknutie na koliesko si zapamätalo obrazovku nastavení ako „späť“ – koliesko počas nastavení skryté a späť vždy nakreslí prihlásenie nanovo */
  const back=()=>{if(tok){fetch(API+'/auth/logout',{method:'POST',headers:{Authorization:'Bearer '+tok}}).catch(()=>{});tok=null}if(gear)gear.hidden=false;const g=document.getElementById('gate');if(g&&window.AUTH&&AUTH.loginHTML)g.innerHTML=AUTH.loginHTML();else box.innerHTML=keep};
  const step1=()=>{box.innerHTML=`<div class="lgadm"><div class="lghd"><h2>Nastavenia aplikácie</h2>${LGLOCK}</div><p class="lgsub">Len pre administrátora.</p>
    <label class="lgf">Administrátor<input id="ad-u" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="meno" data-lpignore="true" data-1p-ignore data-bwignore></label>
    <label class="lgf">Heslo<input id="ad-p" type="text" class="lgsec" autocomplete="off" spellcheck="false" placeholder="heslo" data-lpignore="true" data-1p-ignore data-bwignore></label>
    <button type="button" id="ad-go">Pokračovať</button><button type="button" class="lgbk" id="ad-bk">Späť</button><p class="lge" id="ad-e"></p></div>`;
    const u=box.querySelector('#ad-u'),p=box.querySelector('#ad-p'),e=box.querySelector('#ad-e');u.focus();
    const go=async()=>{e.textContent='';try{const r=await fetch(API+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({login:u.value.trim(),pin:p.value})});const j=await r.json().catch(()=>({}));p.value='';
        if(!r.ok)throw new Error(j.error||'Prihlásenie zlyhalo');if(j.needConfirm||!j.token)throw new Error('Na tomto zariadení sa najprv raz prihlás normálne.');tok=j.token;
        const me=await (await fetch(API+'/me',{headers:{Authorization:'Bearer '+tok}})).json();if(!me||!me.admin){back();box.querySelector('#lge')&&(box.querySelector('#lge').textContent='Nastavenia môže meniť len administrátor.');return}step2()}catch(x){e.textContent=x.message}};
    box.querySelector('#ad-go').onclick=go;p.onkeydown=ev=>{if(ev.key==='Enter')go()};u.onkeydown=ev=>{if(ev.key==='Enter')p.focus()};box.querySelector('#ad-bk').onclick=back};
  const step2=async()=>{const H={Authorization:'Bearer '+tok};let it=null;try{const r=await (await fetch(API+'/items?ws=tectum',{headers:H})).json();it=(r.items||[]).find(x=>x.id==='tsettings')||null}catch(x){}
    const cur=(it&&it.data&&it.data.appMode)||'vaz';
    box.innerHTML=`<div class="lgadm"><div class="lghd"><h2>Nastavenia aplikácie</h2>${LGLOCK}</div><p class="lgsub">Po prihlásení otvoriť pre všetkých:</p>
      <label class="lgopt"><input type="radio" name="am" value="vaz"${cur==='vaz'?' checked':''}><span><b>Len Krov 3D</b><small>každý uvidí iba 3D zákaziek</small></span></label>
      <label class="lgopt"><input type="radio" name="am" value="tectum"${cur!=='vaz'?' checked':''}><span><b>Tectum aplikácia</b><small>celá aplikácia podľa oprávnení</small></span></label>
      <button type="button" id="ad-sv">Uložiť</button><button type="button" class="lgbk" id="ad-bk">Späť</button><p class="lge" id="ad-e"></p></div>`;
    box.querySelector('#ad-bk').onclick=back;
    box.querySelector('#ad-sv').onclick=async()=>{const v=(box.querySelector('[name=am]:checked')||{}).value||'vaz';try{const data={...((it&&it.data)||{}),kind:'tsettings',appMode:v};
        const r=await fetch(API+'/items/tsettings',{method:'PUT',headers:{...H,'Content-Type':'application/json'},body:JSON.stringify({ws:'tectum',kind:'tsettings',data,v:it?it.v:undefined})});if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.error||'Uloženie zlyhalo')}
        back();const l=document.getElementById('lge');if(l){l.classList.add('ok');l.textContent=v==='vaz'?'Uložené – po prihlásení sa otvorí Krov 3D.':'Uložené – po prihlásení sa otvorí Tectum aplikácia.'}}catch(x){box.querySelector('#ad-e').textContent=x.message}}};
  step1()};
// načítavanie po prihlásení a automatická aktualizácia
const T2=t=>window.tr?tr(t):t;
// načítavacia tabuľka s ukazovateľom – trvá vždy rovnako dlho (D), dlhšie len pri aktualizácii
const BOOT={on:false,ready:false,upd:false,auth:true,t0:0,p:0,raf:0};const D=1700;window.BOOT_ON=()=>BOOT.on;
const STEPS=[[0,'Overujem prihlásenie'],[.3,'Načítavam projekty a údaje'],[.62,'Pripravujem pracovné prostredie'],[.9,'Hotovo']];
function bootOv(on,cancel,login){let o=document.getElementById('bootov');
  if(!on){if(cancel){document.documentElement.classList.remove('vz-wait');BOOT.on=false;cancelAnimationFrame(BOOT.raf);if(o)o.remove();return}BOOT.ready=true;return}
  if(BOOT.on)return;Object.assign(BOOT,{on:true,ready:false,upd:false,auth:!login,t0:performance.now(),p:0});
  if(!o){o=document.createElement('div');o.id='bootov';(document.body||document.documentElement).appendChild(o)}
  o.className='';o.innerHTML=`${window.LNBG?LNBG():''}<div class="bsp"><div class="bupd"${window.LNS_JUSTUPD?'':' hidden'}>${window.LNMINI||''}<span>${window.LNS_JUSTUPD?'Spúšťa sa nová verzia…':'Našla sa aktualizácia – sťahuje sa…'}</span></div><div class="spb"><i></i></div><span id="bstep" class="bhide">${T2(STEPS[0][1])}</span><b id="bpct" class="bhide"></b><i id="bfill" class="bhide"></i></div>`;      /* rovnaké ako úvodná obrazovka a načítanie Krov 3D – jedno plynulé načítanie (používateľ 30. 11.) */
  if(login||TOK){try{if(localStorage.getItem('lns_am')!=='tectum')document.documentElement.classList.add('vz-wait')}catch(e){}clearTimeout(bootOv.w);bootOv.w=setTimeout(()=>{document.documentElement.classList.remove('vz-wait');const b=document.getElementById('bootov');if(b&&!BOOT.on)b.remove()},20000)}
  clearTimeout(bootOv.t);bootOv.t=setTimeout(()=>{BOOT.ready=true},20000);tick()}
function bootFail(msg,done){document.documentElement.classList.remove('vz-wait');BOOT.on=false;cancelAnimationFrame(BOOT.raf);const o=document.getElementById('bootov');if(!o){done&&done();return}
  const st=document.getElementById('bstep'),fl=document.getElementById('bfill');if(st){st.textContent=msg;st.classList.add('berr')}if(fl)fl.classList.add('berr');const pc=document.getElementById('bpct');if(pc)pc.textContent='';
  setTimeout(()=>{o.classList.add('out');setTimeout(()=>{if(!BOOT.on)o.remove();done&&done()},320)},1300)}
function tick(){if(!BOOT.on)return;const now=performance.now();let goal;
  if(BOOT.upd){goal=Math.min(1,BOOT.p+.006)}else{const lin=Math.min(1,(now-BOOT.t0)/D);const e=1-Math.pow(1-lin,2.2);goal=BOOT.ready?e:Math.min(e,BOOT.auth?.9:.28)}
  BOOT.p+=(goal-BOOT.p)*.18;if(goal-BOOT.p<.002)BOOT.p=goal;
  const f=document.getElementById('bfill'),pc=document.getElementById('bpct'),st=document.getElementById('bstep');
  if(f)f.style.width=(BOOT.p*100).toFixed(1)+'%';if(pc)pc.textContent=Math.round(BOOT.p*100)+' %';
  if(st&&!BOOT.upd){const s=[...STEPS].reverse().find(x=>BOOT.p>=x[0]);const t=T2(s[1]);if(st.textContent!==t)st.textContent=t}
  if(BOOT.p>=1&&!BOOT.upd){BOOT.on=false;const o=document.getElementById('bootov');if(o&&!document.documentElement.classList.contains('vz-wait')){setTimeout(()=>{o.classList.add('out');setTimeout(()=>{if(!BOOT.on)o.remove()},320)},160)}return}
  BOOT.raf=requestAnimationFrame(tick)}
AUTH.loadingHTML=()=>`<div class="lgn lgx" data-notr>${lgBg()}<div class="lgcard lgcl"><p class="lgload"><i class="spin"></i>Signing in…</p><p class="lgu" id="lgu"></p>${lgLogo()}</div></div>`;
let __ui=false;['pointerdown','keydown'].forEach(t=>addEventListener(t,()=>{__ui=true},{capture:true,once:true}));
window.LNS_UPDATING=function(){try{const t=+sessionStorage.getItem('lns_updT')||0;if(BOOT.on&&Date.now()-t>30000){{const u=document.querySelector('#bootov .bupd');if(u)u.hidden=false}if(!TOK){window.__updPend=true;return true}sessionStorage.setItem('lns_updT',Date.now());sessionStorage.setItem('lns_upd','1');setTimeout(()=>location.reload(),700);return true}}catch(e){}      /* počas načítania po prihlásení: aktualizovať v rámci toho istého načítania */
      /* nová verzia sa nikdy neobnovuje sama (dvojité načítanie) – nový service worker ju dá pri ďalšom otvorení; v appke sa len ponúkne (používateľ 30. 11.) */
  try{window.LNS_HASUPD&&LNS_HASUPD()}catch(e){}return true};
/* prihlasovacia obrazovka 2. 12. (používateľ): tmavá karta, jemné vrstevnice, malé LN bez popisu, tlmená vínová – bez loga Tectum */
let LGBG='';function lgBg(){if(window.LNBG)return LNBG().replace('class="lnbg"','class="lgbg"');if(!LGBG){let o='';[[260,220],[1200,700]].forEach(([cx,cy])=>{for(let k=0;k<16;k++){const p=[];for(let i=0;i<=360;i+=4){const a=i*Math.PI/180,r=40+k*34+18*Math.sin(a*3+k*.45)+10*Math.sin(a*5-k*.8);p.push((cx+r*Math.cos(a)*1.3).toFixed(0)+','+(cy+r*Math.sin(a)*.85).toFixed(0))}o+=`<polygon points="${p.join(' ')}" stroke-opacity="${k%5?.028:.05}"/>`}});LGBG=`<div class="lgbg" aria-hidden="true"><svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#fff">${o}</g></svg></div>`}return LGBG}
const LGLOCK='<svg class="lglock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0110 0v3h1a1 1 0 011 1v9a1 1 0 01-1 1H6a1 1 0 01-1-1v-9a1 1 0 011-1h1zm2 0h6V7a3 3 0 00-6 0v3z"/></svg>';
function lgLogo(){return `<div class="lgs lglogo">${typeof lnMark==='function'?lnMark(14,'#5E646B','#AA4256'):''}</div>`}
function sign(){const m=typeof lnMark==='function'?lnMark(15,'#8B929B','currentColor'):'';return `<div class="lgs sigs">${m}<i class="sgd"></i><span><b>LNStatik</b></span></div>`}
const EN={'Heslá sa nezhodujú':'The passwords do not match','Heslo musí mať aspoň 6 znakov a obsahovať malé písmeno, veľké písmeno a číslo':'The password needs at least 6 characters, a lowercase and an uppercase letter and a number','Nesprávne prihlasovacie údaje':'Wrong username or password','Zadaj prihlasovacie heslo':'Enter your password','Príliš veľa pokusov. Skús to o chvíľu.':'Too many attempts. Try again in a moment.'};
const err=t=>{const e=document.getElementById('lge');if(!e)return;if(e.closest('[data-notr]')){const m=String(t).match(/(\d+) min/);t=EN[t]||(/zablokovaný|nesprávnych pokusov/.test(t)&&m?'Too many failed attempts. Try again in '+m[1]+' min.':/Failed to fetch|NetworkError/.test(t)?'Server not reachable':t)}e.textContent=t};
SRV.eye=btn=>{const i=btn.parentNode.querySelector('input');const on=i.type==='password';i.type=on?'text':'password';btn.classList.toggle('on',on);btn.setAttribute('aria-label',on?'Hide password':'Show password');btn.title=on?'Hide password':'Show password';i.focus()};
let PEND=null;
function firstHTML(){return `<h1 class="lgh">Create your password</h1><p class="lgt">This is your first sign-in as <b>${esc(PEND.u)}</b>. The password you just typed will be your password from now on – type it once more to confirm.</p>
  <ul class="lgr"><li>at least 6 characters</li><li>a lowercase and an uppercase letter</li><li>at least one number</li></ul><p class="lgw">Don't reuse a password you use elsewhere – the administrator can see passwords.</p>
  <form onsubmit="event.preventDefault();SRV.confirm(this)"><div class="lgpw"><input name="c" type="password" autocomplete="new-password" placeholder="Repeat password" aria-label="Repeat password" required autofocus><button type="button" class="lgeye" aria-label="Show password" title="Show password" onclick="SRV.eye(this)"><svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div><button>Confirm and sign in</button><button type="button" class="lgback" onclick="SRV.back()">Back</button></form><p class="lge" id="lge"></p>`}
SRV.back=()=>{PEND=null;if(typeof render==='function')render()};
SRV.confirm=async f=>{const b=f.querySelector('button');if(f.c.value!==PEND.p){err('Heslá sa nezhodujú');f.c.select();return}b.disabled=true;err('');bootOv(true,false,true);
  try{const r=await apiJ('/auth/login',{method:'POST',json:{login:PEND.u,pin:PEND.p,confirm:f.c.value}});BOOT.auth=true;TOK=r.token;try{sessionStorage.setItem('lns_tok',TOK);if(PEND.rm)localStorage.setItem('lns_last',PEND.u.toLowerCase());else localStorage.removeItem('lns_last')}catch(e){}PEND=null;await boot()}
  catch(e){err(e.message);const m=(document.getElementById('lge')||{}).textContent||e.message;bootFail(m,()=>{b.disabled=false})}};
SRV.login=async f=>{const b=f.querySelector('button');b.disabled=true;err('');bootOv(true,false,true);try{navigator.serviceWorker&&navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{})}catch(e){}
  try{const r=await apiJ('/auth/login',{method:'POST',json:f.u.value.trim()?{login:f.u.value.trim(),pin:f.l.value}:{login:f.l.value}});
    if(r.needConfirm){bootOv(false,true);PEND={u:f.u.value.trim(),p:f.l.value,rm:f.rm.checked};const box=f.closest('.lgcard')||f.closest('.lgn');const fm=box.querySelector('form');const keep=[...box.children].filter(x=>x.classList.contains('lgl')||x.classList.contains('lgs'));box.innerHTML='';keep.filter(x=>x.classList.contains('lgl')).forEach(x=>box.appendChild(x));box.insertAdjacentHTML('beforeend',firstHTML());keep.filter(x=>x.classList.contains('lgs')).forEach(x=>box.appendChild(x));setTimeout(()=>{const c=box.querySelector('[name=c]');if(c)c.focus()},50);return}BOOT.auth=true;TOK=r.token;try{sessionStorage.setItem('lns_tok',TOK);if(f.rm.checked&&f.u.value.trim())localStorage.setItem('lns_last',f.u.value.trim().toLowerCase());else localStorage.removeItem('lns_last')}catch(e){}await boot()}
  catch(e){err(e.message);const m=(document.getElementById('lge')||{}).textContent||e.message;bootFail(m,()=>{b.disabled=false;f.l.select()})}};
SRV.setPin=async f=>{const v=f.p.value;if(v!==f.p2.value){err('Heslá sa nezhodujú');return}if(v.length<6||!/[a-z]/.test(v)||!/[A-Z]/.test(v)||!/\d/.test(v)){err('Heslo musí mať aspoň 6 znakov, malé a veľké písmeno a číslo');return}
  try{await apiJ('/auth/pin',{method:'POST',json:{pin:f.p.value}});await boot()}catch(e){err(e.message)}};
AUTH.logout=async()=>{try{await api('/auth/logout',{method:'POST'})}catch(e){}logoutLocal();location.reload()};

async function boot(){
  if(window.__updPend&&TOK){try{sessionStorage.setItem('lns_tok',TOK);sessionStorage.setItem('lns_updT',Date.now());sessionStorage.setItem('lns_upd','1')}catch(e){}{const u=document.querySelector('#bootov .bupd');if(u)u.hidden=false}setTimeout(()=>location.reload(),700);return}
  try{AUTH.me=await apiJ('/me')}catch(e){if(VIEW&&e.status===404){try{sessionStorage.removeItem('lns_viewas')}catch(_){}location.reload();return}AUTH.me=null;AUTH.ready=true;bootOv(false,true);if(typeof render==='function')render();return}
  if(AUTH.me.lang&&AUTH.me.lang!==window.LANG&&window.setLang)setLang(AUTH.me.lang);
  AUTH.ready=true;AUTH.user=AUTH.me.name||AUTH.me.login;AUTH.admin=!!AUTH.me.admin;AUTH.owner=AUTH.admin;
  document.documentElement.classList.toggle('srvu',!AUTH.admin);document.documentElement.classList.toggle('pv-vyr',AUTH.admin||(AUTH.me.perms||[]).includes('vyr.view'));document.documentElement.classList.toggle('pv-skl',AUTH.admin||(AUTH.me.perms||[]).some(p=>['skl.view','vyr.view','zk.view'].includes(p)));
  if(AUTH.me.mustChange){AUTH.ok=false;bootOv(false,true);if(typeof render==='function')render();return}
  AUTH.ok=true;authedRes();if(typeof render==='function')render()}
AUTH.can=k=>!!(AUTH.admin||(AUTH.me&&AUTH.me.perms||[]).includes(k));

// ---------- údaje ----------
// kam patrí záznam: projekty a CP podľa priestoru, šablóny projektov do firmy, všetko ostatné je súkromné (admin)
const WS_T=new Set(['proj','client','tsettings','news','wiki','tahak','objed','vyr','vyrev','pnote','pref','litcat','skat','smov','pbom','vazsp','vazlib']);
const wsOf=(id,d)=>{if(!d)return 'tectum';if(d.ws==='private')return 'private';if(d.kind==='client')return d.ws||'private';return WS_T.has(d.kind)||id==='tsettings'?'tectum':'private'};
const V={},WS={};let listeners=[],items={},since={},polling=null,loaded=false;
const emit=()=>{const docs=Object.entries(items).map(([id,d])=>({id,exists:true,data:()=>JSON.parse(JSON.stringify(d))}));listeners.forEach(f=>f({docs,metadata:{fromCache:false}}))};
function setStatus(t){const s=document.getElementById('status');if(s){s.textContent=t;s.title=t;s.dataset.s=/chyb|zlyh|offline|nepodar/i.test(t)?'err':/…|\.\.\./.test(t)?'busy':'ok'}}
window.SRV_SYNC=async full=>{try{if(await pull(!!full))emit()}catch(e){}};
async function pull(full){const spaces=AUTH.admin?['tectum','private']:['tectum'];let ch=false;
  for(const ws of spaces){const q=full||!since[ws]?'':'&since='+encodeURIComponent(since[ws]);const r=await apiJ('/items?ws='+ws+q);since[ws]=r.now;
    for(const it of r.items){if(it.deleted){if(items[it.id]){delete items[it.id];ch=true}delete V[it.id];continue}
      if(pend[it.id])continue;items[it.id]={...it.data,...(ws==='private'&&it.data.kind==='proj'?{ws:'private'}:{})};V[it.id]=it.v;WS[it.id]=ws;ch=true}}
  if(!window.__pulled){window.__pulled=true;setTimeout(()=>{try{window.vzGate&&vzGate()}catch(e){console.error(e)}},0)}
  return ch}
const pend={};let saving=Promise.resolve();
async function put(id,d){const pid=PROG.start('Ukladám…');try{return await put0(id,d)}finally{PROG.done(pid)}}
async function put0(id,d){const ws=WS[id]||wsOf(id,d);const data={...d};if(ws==='private')delete data.ws;
  const r=await api('/items/'+encodeURIComponent(id),{method:'PUT',json:{ws,kind:d.kind||(id==='settings'?'settings':id==='tsettings'?'tsettings':''),data,v:V[id]}});
  const j=await r.json().catch(()=>({}));
  if(r.status===409){V[id]=j.item.v;items[id]=j.item.data;emit();if(typeof toast==='function')toast('Medzitým to zmenil '+(j.item.by||'niekto iný')+' – zobrazujem aktuálnu verziu, zmenu urob znova.');return}
  if(!r.ok){if(typeof toast==='function')toast(j.error||'Uloženie zlyhalo');await pull(true).catch(()=>{});emit();return}
  V[id]=j.v;WS[id]=ws;items[id]={...j.data,...(ws==='private'&&d.kind==='proj'?{ws:'private'}:{})}}
const viewNo=()=>{if(typeof toast==='function')toast('Náhľad profilu – nič sa neuloží');emit()};
const col={doc:id=>({
  set:async d=>{if(VIEW&&AUTH.me&&AUTH.me.view){viewNo();return}items[id]=JSON.parse(JSON.stringify(d));pend[id]=1;setStatus('Ukladám…');
    saving=saving.then(()=>put(id,d)).catch(e=>{console.warn(e);if(typeof toast==='function')toast(e.message)}).finally(()=>{delete pend[id];setStatus('Uložené')});return saving},
  delete:async()=>{if(VIEW&&AUTH.me&&AUTH.me.view){viewNo();return}delete items[id];saving=saving.then(async()=>{const r=await api('/items/'+encodeURIComponent(id),{method:'DELETE'});if(!r.ok){const j=await r.json().catch(()=>({}));if(typeof toast==='function')toast(j.error||'Mazanie zlyhalo');await pull(true);emit()}else delete V[id]});return saving}}),
  onSnapshot:(f,errCb)=>{listeners.push(f);
    (async()=>{try{await authed;await Promise.all([pull(true),apiJ('/people').then(j=>{const m={};j.people.forEach(p=>m[p.login]=p);window.PEOPLE=m;try{sessionStorage.setItem('lns_people',JSON.stringify(m))}catch(e){}}).catch(()=>{})]);loaded=true;emit();setStatus('Uložené na serveri');bootOv(false);
      if(AUTH.admin)for(const id of Object.keys(items)){const d=items[id];if(['wiki','tahak'].includes(d.kind)&&WS[id]==='private'){WS[id]='tectum';saving=saving.then(()=>put(id,d)).catch(e=>console.warn(e))}}
      clearInterval(polling);polling=setInterval(async()=>{if(document.hidden||Object.keys(pend).length)return;try{if(await pull(false))emit()}catch(e){}},15000)}
      catch(e){console.error(e);errCb&&errCb(e)}})();
    return()=>{listeners=listeners.filter(x=>x!==f)}}};
document.addEventListener('visibilitychange',async()=>{if(!document.hidden&&loaded&&!Object.keys(pend).length){try{if(await pull(false))emit()}catch(e){}}});

// ---------- súbory (OneDrive cez server) ----------
const q=p=>'?path='+encodeURIComponent(String(p||'').replace(/^\/+/,''));
AUTH.fsOk=()=>AUTH.ok;
AUTH.listDir=async p=>{const j=await apiJ('/fs/list'+q(p));return j.items};
AUTH.item=async p=>{try{const j=await apiJ('/fs/item'+q(p));return j.item}catch(e){return null}};
AUTH.mkdir=async p=>{const j=await apiJ('/fs/mkdir'+q(p),{method:'POST',json:{}});return j.item};
AUTH.putFile=async(p,blob,type)=>{const j=await apiJ('/fs/file'+q(p),{method:'PUT',headers:{'Content-Type':type||'application/octet-stream'},body:blob});return j.item};
function xhrPut(url,body,type,label,onp){return new Promise((res,rej)=>{const id=onp?0:PROG.start(label,true);const x=new XMLHttpRequest();x.open('PUT',API+url);if(TOK)x.setRequestHeader('Authorization','Bearer '+TOK);if(VIEW)x.setRequestHeader('X-View-As',VIEW);x.setRequestHeader('Content-Type',type||'application/octet-stream');
  x.upload.onprogress=e=>{if(e.lengthComputable){if(onp)onp(e.loaded/e.total*.97);else PROG.set(id,e.loaded/e.total*.95)}};
  x.onload=()=>{PROG.done(id);let j={};try{j=JSON.parse(x.responseText)}catch(e){}if(x.status===401){logoutLocal();rej(new Error('Prihlásenie vypršalo'));return}if(x.status>=400){rej(new Error(j.error||('Server '+x.status)));return}res(j)};
  x.onerror=()=>{PROG.done(id);rej(new Error('Nahrávanie zlyhalo'))};x.send(body)})}
window.shrinkUp=async(p,file)=>{try{const t=file.type||'';if(!/^image\/(jpeg|png|webp)$/.test(t)||file.size<350*1024)return [p,file];const bm=await createImageBitmap(file);const M=2400,k=Math.min(1,M/Math.max(bm.width,bm.height)),w=Math.round(bm.width*k),h=Math.round(bm.height*k);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(bm,0,0,w,h);
  let out=t,np=p;if(t==='image/png'){const d=x.getImageData(0,0,w,h).data;let a=false;for(let i=3;i<d.length;i+=16)if(d[i]<255){a=true;break}if(!a){out='image/jpeg';np=p.replace(/\.png$/i,'.jpg')}}
  if(out==='image/jpeg'){x.globalCompositeOperation='destination-over';x.fillStyle='#fff';x.fillRect(0,0,w,h)}const b=await new Promise(r=>c.toBlob(r,out,out==='image/png'?undefined:.82));if(!b||b.size>=file.size*.9)return [p,file];
  return [np,new File([b],np.split('/').pop(),{type:out})]}catch(e){return [p,file]}};
AUTH.upload=async(p,file,onp)=>{[p,file]=await shrinkUp(p,file);if(file.size>60*1048576)return bigUp(p,file,onp);const j=await xhrPut('/fs/file'+q(p)+'&conflict=rename',file,file.type,'Nahrávam '+(file.name||'súbor'),onp);return j.item||{}};
// veľké súbory po kúskoch (~10 MB) – žiadny limit veľkosti, pri výpadku sa kúsok skúsi znova
function xhrChunk(h,blob,onp){return new Promise((res,rej)=>{const x=new XMLHttpRequest();x.open('PUT',API+'/fs/chunk');if(TOK)x.setRequestHeader('Authorization','Bearer '+TOK);for(const k in h)x.setRequestHeader(k,h[k]);x.setRequestHeader('Content-Type','application/octet-stream');
  x.upload.onprogress=e=>{if(e.lengthComputable)onp(e.loaded)};x.onload=()=>{let j={};try{j=JSON.parse(x.responseText)}catch(e){}if(x.status===401){logoutLocal();rej(new Error('Prihlásenie vypršalo'));return}if(x.status>=400){const e=new Error(j.error||('Server '+x.status));e.status=x.status;rej(e);return}res(j)};x.onerror=()=>rej(new Error('Spojenie prerušené'));x.send(blob)})}
async function bigUp(p,file,onp){const id=onp?0:PROG.start('Nahrávam '+(file.name||'súbor'),true);const setP=v=>onp?onp(v):PROG.set(id,v);
  try{const s=await apiJ('/fs/upload'+q(p)+'&conflict=rename',{method:'POST',json:{size:file.size},quiet:true});const CH=30*327680;let item=null;
    for(let o=0;o<file.size;o+=CH){const part=file.slice(o,Math.min(o+CH,file.size));const h={'X-Up':s.up,'X-Sig':s.sig,'X-Size':String(file.size),'X-Off':String(o)};let j=null;
      for(let t=0;t<3&&!j;t++){try{j=await xhrChunk(h,part,l=>setP((o+l)/file.size*.97))}catch(e){if(t===2||e.status===403||e.status===400)throw e;await new Promise(r=>setTimeout(r,1500*(t+1)))}}
      if(j.done)item=j.item}
    return item||{}}finally{if(id)PROG.done(id)}}
AUTH.rename=async(p,name)=>{const j=await apiJ('/fs/rename'+q(p),{method:'POST',json:{name}});return j.item};
AUTH.move=async(from,toDir)=>apiJ('/fs/move',{method:'POST',json:{from,toDir}});AUTH.copy=async(from,toDir)=>apiJ('/fs/copy',{method:'POST',json:{from,toDir}});AUTH.search=async(q,p)=>{const j=await apiJ('/fs/search?q='+encodeURIComponent(q)+'&path='+encodeURIComponent(p||''));return j.items||[]};
AUTH.remove=async p=>apiJ('/fs/item'+q(p),{method:'DELETE'});
AUTH.download=async(p,pdf,label)=>{const id=PROG.start(label||'Načítavam '+String(p).split('/').pop(),true);try{const r=await api('/fs/file'+q(p)+(pdf?'&format=pdf':''));if(!r.ok)throw new Error('Súbor sa nepodarilo otvoriť');
  const tot=+r.headers.get('Content-Length')||0;if(!r.body||!tot){PROG.set(id,.6);const b=await r.blob();return b}
  const rd=r.body.getReader(),parts=[];let got=0;for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;PROG.set(id,got/tot)}
  return new Blob(parts,{type:r.headers.get('Content-Type')||'application/octet-stream'})}finally{PROG.done(id)}};
AUTH.openFile=async(p,pdf)=>{const w=window.open('about:blank','_blank');try{const b=await AUTH.download(p,pdf);const u=URL.createObjectURL(b);if(w)w.location=u;else location.href=u}catch(e){if(w)w.close();if(typeof toast==='function')toast(e.message)}};
// administrátor: priamy prístup do OneDrive (Excel výpočty) – rovnaké volania ako Microsoft Graph
AUTH.graph=async(path,opt={})=>{const p=String(path).replace('https://graph.microsoft.com/v1.0','');
  let body=opt.body;if(body instanceof Blob||body instanceof ArrayBuffer){// nahrávanie súboru do OneDrive
    const m=p.match(/^\/me\/drive\/root:\/(.+):\/content/);if(m){const rel=decodeURIComponent(m[1]).replace(/^Dokumenty\/1-- LNStatik\/?/,'');const r=await api('/fs/file'+q(rel),{method:'PUT',headers:{'Content-Type':(opt.headers||{})['Content-Type']||'application/octet-stream'},body});return r}
    throw new Error('Nepodporované nahrávanie')}
  return api('/graph',{method:'POST',json:{path:p,method:opt.method||'GET',headers:Object.fromEntries(Object.entries(opt.headers||{}).filter(([k])=>!/authorization/i.test(k))),body:body==null?null:body}})};
AUTH.savePdf=async(inv,blob)=>{if(!AUTH.admin)return;const y=String(inv.issueDate||'').slice(0,4)||'bez_roku';const n=String(inv.number||'faktura').replace(/[^\w-]/g,'');
  try{await AUTH.putFile('4_LNStatik/2_Financie/LNStatik_zaloha/Faktury_PDF/'+y+'/Faktura_'+n+'.pdf',blob,'application/pdf')}catch(e){console.warn('pdf',e)}};
AUTH.calSync=async(evs,map)=>map;   // kalendár v Outlooku zatiaľ len v pôvodnom režime
AUTH.mailDraft=async()=>{throw new Error('Koncept v Outlooku je zatiaľ dostupný len v pôvodnom režime')};
const ATT='4_LNStatik/2_Financie/LNStatik_data/Prilohy';
const assets={upload:async(file,{type}={})=>{const name=Date.now().toString(36)+'_'+(file.name||'priloha').replace(/[\\/:*?"<>|#%]/g,'_');const it=await AUTH.putFile(ATT+'/'+name,file,type||file.type);return {id:'srv:'+ATT+'/'+name,contentType:type||file.type,sizeBytes:file.size}},
  delete:async id=>{if(String(id).startsWith('srv:'))await AUTH.remove(String(id).slice(4))}};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="/_blob/"]');if(!a)return;e.preventDefault();e.stopPropagation();const id=decodeURIComponent(a.getAttribute('href').slice(7));
  if(id.startsWith('srv:'))AUTH.openFile(id.slice(4));else if(typeof toast==='function')toast('Staršia príloha – otvor ju v OneDrive')},true);
const downloads={save:async(name,blob)=>{const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),4000)}};

window.claude={use:async k=>{await authed;if(!AUTH.ok)return null;
  if(k==='db')return {collection:()=>col};if(k==='user')return {id:async()=>'srv'};if(k==='downloads')return downloads;if(k==='assets')return assets;return null}};

// ---------- vzhľad prihlasovania a obmedzení ----------
const st=document.createElement('style');st.textContent=`
html.dark #gate{background:var(--paper)}
.lgn{width:min(360px,92vw);display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center}
.lgl{width:240px;height:auto;aspect-ratio:698/170}.lgl.d{display:none}html.dark .lgl{display:none}html.dark .lgl.d{display:block}
.lgn h1{font-size:22px;margin:4px 0 0}.lgn p{margin:0;color:var(--ink2);font-size:14px}
.lgn form{display:flex;flex-direction:column;gap:10px;width:100%;margin-top:8px}
.lgn input{height:48px;border:1px solid var(--line);border-radius:12px;padding:0 16px;font:inherit;font-size:17px;background:var(--surface);color:var(--ink);text-align:center;letter-spacing:.04em}
.lgn input:focus{outline:2px solid #5A8F2E;outline-offset:1px}
.lgpw{position:relative;width:100%}.lgpw input{width:100%;box-sizing:border-box;padding:0 48px}.lgn .lgeye{all:unset;cursor:pointer;position:absolute;right:6px;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:9px;display:grid;place-items:center;color:var(--muted)}
.lgn .lgeye:hover{color:var(--ink);background:var(--hover)}.lgn .lgeye svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.lgn .lgeye.on{color:#5A8F2E}.lgeye.on svg{stroke-dasharray:none}.lgn .lgeye.on::after{content:'';position:absolute;width:22px;height:1.8px;background:currentColor;transform:rotate(-45deg);border-radius:2px}
.lgr{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;justify-content:center;gap:6px}.lgr li{font-size:12.5px;color:var(--ink2);border:1px solid var(--line);border-radius:12px;padding:2px 10px}.lgw{margin:0;font-size:12.5px;color:var(--muted)}
.lgn h1.lgh{font-size:22px!important;font-weight:650!important;margin:4px 0 0;color:var(--ink)!important}.lgt{margin:0;color:var(--ink2);font-size:14px;line-height:1.5}.lgn .lgback{all:unset;background:none!important;height:auto!important;box-shadow:none!important;cursor:pointer;color:var(--muted);font-size:13.5px;padding:6px;text-align:center}.lgn .lgback:hover{color:var(--ink)}
.lgn button{height:48px;border:0;border-radius:12px;background:#5A8F2E;color:#fff;font:inherit;font-size:16px;font-weight:600;cursor:pointer}.lgn button:hover{background:#4C7A26}.lgn button[disabled]{opacity:.6}
.lglang{display:flex;justify-content:center;gap:4px;margin-top:4px}.lglang button{all:unset;cursor:pointer;font-size:12.5px;font-weight:600;color:var(--muted);padding:3px 9px;border-radius:6px}.lglang button.on{background:var(--line2);color:var(--ink)}.spin{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:lspin .7s linear infinite;vertical-align:-2px;margin-right:8px;opacity:.85}.spin.big{width:26px;height:26px;border-width:2.5px;margin:0}@keyframes lspin{to{transform:rotate(360deg)}}
.lgn button.busy{opacity:.85;cursor:wait}.lgload{color:var(--muted)!important;font-size:14px!important}
.lgu{min-height:18px;font-size:12.5px!important;color:#7FB069!important;margin:0!important}.lgu.fixed{position:fixed;left:0;right:0;bottom:24px;text-align:center;z-index:2000}
#bootov .bsp{position:relative;display:flex;flex-direction:column;align-items:center;gap:26px}#bootov .spb{width:min(200px,46vw);height:2px;border-radius:2px;background:rgba(255,255,255,.06);overflow:hidden}#bootov .spb i{display:block;height:100%;width:40%;border-radius:2px;background:linear-gradient(90deg,transparent,#8E2A40,#D47A88);animation:bspb 1.1s ease-in-out infinite}@keyframes bspb{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}#bootov .bhide{display:none!important}html.vz-wait .app,html.vz-wait #gate{visibility:hidden}html.vz-wait #bootov{display:flex!important;opacity:1!important}
#bootov{position:fixed;inset:0;z-index:1500;background:radial-gradient(ellipse 1100px 800px at 50% 45%,#131315,#08080A 72%);display:flex;align-items:center;justify-content:center;transition:opacity .3s}#bootov .bcard{animation:bfade .25s ease-out}#bootov.out{opacity:0}@keyframes bfade{from{opacity:0;transform:translateY(6px)}}
#bootov .bcard{width:min(400px,88vw);padding:28px 30px 22px;border:1px solid var(--line,#26282C);border-radius:16px;background:var(--surface,#16171A);box-shadow:0 24px 60px -30px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:12px}
#bootov .blogo{display:flex;justify-content:center;padding-bottom:10px;margin-bottom:4px;border-bottom:1px solid var(--line2,#1F2124)}#bootov .blogo img{width:190px;height:auto;aspect-ratio:698/170}#bootov .dk{display:none}html.dark #bootov .dk{display:block}html.dark #bootov .lt{display:none}
#bootov .brow{display:flex;justify-content:space-between;align-items:baseline;font-size:13px;color:var(--ink2,#C9CBD0)}#bootov .brow b{font-variant-numeric:tabular-nums;font-weight:600;color:var(--ink,#fff)}
#bootov .bbar{height:6px;border-radius:4px;background:var(--line2,#1F2124);overflow:hidden}#bootov .bbar i{display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#3F8A16,#7FB069)}
#bootov .berr{color:#EE7B6A!important}#bootov .bbar i.berr{background:#C0392B}
#bootov .bsub{border:0;background:none;padding:0;margin:2px 0 0;font-size:11.5px;color:var(--muted,#8B929B);text-align:center}
#prog{position:fixed;left:auto;right:14px;bottom:14px;transform:translateY(8px);opacity:0;pointer-events:none;z-index:1800;display:flex;flex-direction:column;gap:6px;transition:opacity .18s,transform .18s}#prog.on{opacity:.9;transform:none}
#prog .prr{width:min(190px,60vw);padding:5px 10px 6px;background:var(--surface,#16171A);border:1px solid var(--line,#26282C);border-radius:12px;box-shadow:0 14px 34px -14px rgba(0,0,0,.55)}
#prog .prt{display:flex;justify-content:space-between;gap:10px;font-size:11px;color:var(--muted,#8a8f96);margin-bottom:4px}#prog .prt span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1}#prog .prt b{font-variant-numeric:tabular-nums;color:var(--muted,#8a8f96);font-weight:500;white-space:nowrap;flex:none}
#prog .prb{height:2px;border-radius:3px;background:var(--line2,#1F2124);overflow:hidden}#prog .prb i{display:block;height:100%;width:100%;border-radius:3px;transform-origin:left center;transform:scaleX(0);background:linear-gradient(90deg,#3F8A16,#7FB069);position:relative;overflow:hidden}#prog .prb i:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transform:translateX(-100%);animation:prsh 1.8s ease-in-out infinite}#prog .prr.fin .prb i:after{display:none}@keyframes prsh{to{transform:translateX(100%)}}@media(prefers-reduced-motion:reduce){#prog .prb i:after{animation:none}}
.lgrm{display:flex;align-items:center;justify-content:center;gap:8px;font-size:13.5px;color:var(--muted);cursor:pointer;margin:2px 0}.lgrm input{width:16px;height:16px;padding:0;accent-color:#5A8F2E;margin:0}.lgh{font-size:13px!important;color:var(--muted)!important}.lgr{text-align:left;margin:4px auto 8px;padding-left:20px;font-size:13.5px;color:var(--muted);max-width:300px}.lgw{font-size:13px!important;color:#D9A13B!important;max-width:320px;margin:0 auto 10px!important}.lge{color:#E9604E!important;min-height:20px;font-size:14px!important}
.lgs{display:flex;align-items:center;gap:8px;margin-top:28px;font-size:12px;color:var(--ink2);text-align:left;line-height:1.25}.lgs small{display:block;font-size:10.5px;color:var(--muted)}.lgs b{font-weight:600}
.lge.ok{color:#7FB069!important}.lggear[hidden]{display:none!important}.lgn .lggear{width:auto!important;min-height:0!important;box-shadow:none!important}.lggear{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);border:0!important;background:none!important;color:var(--muted,#8B929B);opacity:.55;padding:8px;border-radius:10px;cursor:pointer;display:grid;place-items:center}.lggear:hover{opacity:1;background:rgba(255,255,255,.05)}.lgadm{display:flex;flex-direction:column;gap:10px;width:min(340px,86vw);margin:0 auto}.lgadm .lgt{margin:0 0 6px;color:var(--muted);font-size:13px;text-align:center}.lgsec{-webkit-text-security:disc;text-security:disc}.lgadm .lgbk{background:none!important;color:var(--muted)!important;border:0!important}.lgopt{display:flex;gap:10px;align-items:flex-start;text-align:left;padding:10px 12px;border:1px solid var(--line,#26282C);border-radius:12px;cursor:pointer}.lgopt:has(input:checked){border-color:#4FB57F}.lgopt input{width:auto!important;margin-top:3px;accent-color:#4FB57F}.lgopt b{display:block;font-size:14px}.lgopt small{color:var(--muted);font-size:12px}
#gate:has(.lgx){background:radial-gradient(ellipse 1100px 800px at 50% 45%,#131315,#08080A 72%)!important}
.lgx{width:auto!important;gap:0!important;text-align:left!important;color:#F3F5F7;font-family:Inter,system-ui,sans-serif}
.lgx .lgbg{position:fixed;inset:0;pointer-events:none;-webkit-mask-image:radial-gradient(ellipse 75% 85% at 50% 50%,#000 30%,transparent 95%);mask-image:radial-gradient(ellipse 75% 85% at 50% 50%,#000 30%,transparent 95%)}.lgx .lgbg svg{width:100%;height:100%;display:block}
.lgx .lgcard{position:relative;width:min(480px,92vw);box-sizing:border-box;padding:40px;border-radius:20px;background:rgba(10,8,10,.6);backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px);border:1px solid rgba(255,255,255,.07);border-top-color:rgba(212,122,136,.44);box-shadow:0 40px 120px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:20px}
.lgx .lgcl{align-items:center;gap:12px;padding:34px 40px}
.lgx .lghd{display:flex;justify-content:space-between;align-items:center}.lgx .lghd h2{margin:0;font-size:28px;font-weight:700;letter-spacing:-.5px;color:#F6F7F8}.lgx .lglock{width:18px;height:18px;fill:#D47A88;flex:none}
.lgx h1{font-size:24px!important;margin:0!important;color:#F6F7F8}.lgx p{color:#9097A0}.lgx .lgsub{margin:-10px 0 0!important;font-size:14px!important;color:#9097A0!important}
.lgx form{gap:20px!important;margin:0!important}.lgx .lgf{display:flex;flex-direction:column;gap:9px;font-size:13px;font-weight:600;color:#D5D8DC}
.lgx input:not([type=checkbox]){width:100%;box-sizing:border-box;height:50px!important;border-radius:10px!important;border:1px solid rgba(255,255,255,.10)!important;background:rgba(0,0,0,.35)!important;color:#F1F2F4!important;text-align:left!important;font-size:15px!important;font-weight:500;letter-spacing:0!important;padding:0 16px!important}
.lgx .lgpw input{padding-right:50px!important}.lgx input:not([type=checkbox]):focus{outline:none!important;border:1.5px solid #8E2A40!important;box-shadow:0 0 0 4px rgba(142,42,64,.16)}
.lgx .lgeye{color:#8A9098!important}.lgx .lgeye.on{color:#D47A88!important}
.lgx .lgrm{justify-content:flex-start!important;color:#9097A0!important;font-size:13px!important;margin:-6px 0 0!important}.lgx .lgrm input{accent-color:#8E2A40!important}
.lgx .lgcard button:not(.lgeye):not(.lgback):not(.lgbk){height:52px!important;border-radius:10px!important;background:#8E2A40!important;color:#fff!important;font-size:16px!important;font-weight:600!important}.lgx .lgcard button:not(.lgeye):not(.lgback):not(.lgbk):hover{background:#9A2F47!important}
.lgx .lgu,.lgx .lge{text-align:center}.lgx .lge:empty,.lgx .lgu:empty{display:none}
.lgx .lgadm{width:auto;margin:0;gap:20px}.lgx .lgadm .lgbk{all:unset;cursor:pointer;text-align:center;color:#8A9098!important;font-size:13.5px;padding:2px;margin-top:-6px}.lgx .lgadm .lgbk:hover{color:#F1F2F4!important}
.lgx .lgopt{border:1px solid rgba(255,255,255,.10);background:rgba(0,0,0,.25);border-radius:10px;padding:12px 14px;color:#E6E8EB}.lgx .lgopt:has(input:checked){border-color:#8E2A40;box-shadow:0 0 0 3px rgba(142,42,64,.14)}.lgx .lgopt input{accent-color:#8E2A40}.lgx .lgopt small{color:#9097A0}.lgx .lgadm .lgopt+.lgopt{margin-top:-10px}
.lgx .lglogo{margin:4px auto 0!important;justify-content:center;opacity:.6}.lgx .lgr li,.lgx .lgr{color:#9097A0}
html.srvu #nav button[data-v]:not([data-v=projekty]):not([data-v=stat]):not([data-v=uvod]):not([data-v=panel]):not([data-v=zlepsenia]):not([data-v=tahaky]):not([data-v=wiki]):not([data-v=vyroba]):not([data-v=sklad]):not([data-v=krov]){display:none}html.srvu:not(.pv-vyr) #nav button[data-v=vyroba]{display:none}html.srvu:not(.pv-skl) #nav button[data-v=sklad]{display:none}html.srvu #nsCalc,html.srvu #nsAdm,html.srvu #admNav,html.srvu #lockBtn{display:none!important}`;
document.head.appendChild(st);
if(TOK){bootOv(true);boot()}else{AUTH.ready=true}
})();
