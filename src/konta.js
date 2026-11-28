/* TECTUM NOVUM – kontá, práva a hlásenia (len v režime servera) */
(function(){
if(!window.LNS_SRV)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fdt=s=>{if(!s)return '–';const d=new Date(s);return isNaN(d)?s:d.toLocaleString('sk-SK',{day:'numeric',month:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'})};
const RT={problem:['Problém','#E9604E'],napad:['Nápad','#4FB57F'],otazka:['Otázka','#6FA3D8']};
const RS=[['nove','Nové'],['riesi_sa','Rieši sa'],['hotove','Hotové'],['zamietnute','Zamietnuté']];
let U=null,REP=null,show={};
const DEPTS=[['vedenie','Vedenie'],['ekonomika','Administratíva'],['obchod','Obchod'],['projekcia','Projekcia'],['it','IT'],['vyroba','Výroba'],['montaz','Montážny tím']];
const mkUser=n=>{const w=String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z\s-]/g,' ').split(/\s+/).filter(x=>x&&!/^(bc|ing|mgr|phd)$/.test(x));return w.length<2?'':w[0][0]+'.'+w[w.length-1]};
const ini=n=>/^[a-z]{1,6}$/i.test(n||'')?n.toUpperCase():String(n||'?').split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const av=(ph,name,sz)=>ph?`<img class="kav" src="${esc(ph)}" alt="" style="width:${sz}px;height:${sz}px">`:`<span class="kav ki" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.4)}px">${esc(ini(name))}</span>`;
function pickPhoto(cb){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files[0];if(!f)return;const im=new Image();im.onload=()=>{const S=192,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');const m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,S,S);cb(c.toDataURL('image/jpeg',.82));URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(f)};i.click()}
window.PEOPLE={};try{window.PEOPLE=JSON.parse(sessionStorage.getItem('lns_people')||'{}')}catch(e){}
async function people(){if(!window.AUTH||!AUTH.ok)return;try{const j=await SRV.apiJ('/people');const m={};j.people.forEach(p=>m[p.login]=p);const ch=JSON.stringify(m)!==JSON.stringify(window.PEOPLE);window.PEOPLE=m;try{sessionStorage.setItem('lns_people',JSON.stringify(m))}catch(e){}
  if(ch&&window.S&&['uvod','panel'].includes(S.view)&&!document.getElementById('mroot')&&typeof render==='function')render()}catch(e){}}
setTimeout(people,2500);setInterval(people,300000);

// ---------- bočný panel: kontá, hlásenia, nahlásiť, podpis ----------
function side(){const nav=document.getElementById('nav');const aside=document.querySelector('aside');if(!nav||!aside||!AUTH.ok)return;
  if(AUTH.admin&&!document.getElementById('spK')){nav.insertAdjacentHTML('beforeend',`<div id="spNav"><div class="sep"></div><small>TECTUM</small><button id="spK" data-sp="konta">Kontá a práva</button><button id="spT" data-sp="sablony">Šablóny projektov</button></div>`)}
  if(!document.getElementById('meChip')&&AUTH.me){const st=document.getElementById('status');st.insertAdjacentHTML('beforebegin',`<button id="meChip" class="mechip" title="Môj profil">${av(AUTH.me.photo,AUTH.me.login,30)}<span><b>${esc(AUTH.me.name||AUTH.me.login)}</b><small>${esc(AUTH.me.roleName||'')}</small></span></button>`);
    document.getElementById('meChip').onclick=meMenu}
  if(!document.getElementById('sigSide')){aside.insertAdjacentHTML('beforeend',`<div id="sigSide" class="sigs">${typeof lnMark==='function'?lnMark(13,'#8B929B','currentColor'):''}<span><small>Admin</small><b>LNStatik – Ladislav Nagy</b></span></div>`)}
  const zb=nav.querySelector('[data-v=zlepsenia]');if(zb&&!document.getElementById('spHn'))zb.insertAdjacentHTML('beforeend','<em id="spHn" class="spbadge"></em>');
  nav.querySelectorAll('[data-sp]').forEach(b=>b.classList.toggle('on',S.srvPage===b.dataset.sp))}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#nav button');if(!b)return;
  if(b.dataset.sp){e.stopPropagation();if(!S.admin){enterFull();return}if(b.dataset.sp==='sablony'){S.srvPage=null;S.view='projekty';S.proj=null;window.PJ&&PJ.tplOpen();return}S.srvPage=b.dataset.sp;S.view='projekty';S.proj=null;S.pTpl=false;if(b.dataset.sp==='konta')U=null;if(b.dataset.sp==='hlasenia')REP=null;render();scrollTo(0,0)}
  else if(b.dataset.v)S.srvPage=null},true);
const _r=window.render;   // po každom vykreslení doplň bočný panel
let pplOk=false;setInterval(()=>{if(window.AUTH&&AUTH.ok){side();if(!pplOk){pplOk=true;people()}}},700);
async function badge(){if(!AUTH.ok||!AUTH.admin)return;try{const j=await SRV.apiJ('/reports');const n=j.reports.filter(r=>r.status==='nove').length;const e=document.getElementById('spHn');if(e)e.textContent=n?n:''}catch(e){}}
setInterval(badge,60000);setTimeout(badge,3000);

function meMenu(){const L=window.LANG||'sk';
  modal(`<h2>${esc(AUTH.me.name||AUTH.me.login)}</h2><div class="memn"><div class="kph">${av(AUTH.me.photo,AUTH.me.login,64)}<button type="button" class="btn sm" id="mmPh">${AUTH.me.photo?'Zmeniť fotku':'Pridať fotku'}</button></div>
   <div class="fr"><div class="f"><label>Pracovný telefón</label><input id="mmTel" value="${esc(AUTH.me.phone||'')}" placeholder="+421 9xx xxx xxx"></div><div class="f"><label>Pracovný e-mail</label><input id="mmMail" type="email" value="${esc(AUTH.me.email||'')}" placeholder="meno@tectumnovum.sk"></div></div>
   <div class="f"><label>Čo robím vo firme <span class="dim">(s čím ma môžu kolegovia kontaktovať)</span></label><textarea id="mmAbout" rows="3" maxlength="600" placeholder="Napr.: cenové ponuky pre región západ, obhliadky striech, objednávky materiálu">${esc(AUTH.me.about||'')}</textarea></div>
   <div class="f"><label>Jazyk</label><div class="mlang" data-notr><button type="button" class="${L==='sk'?'on':''}" data-l="sk">Slovenčina</button><button type="button" class="${L==='hu'?'on':''}" data-l="hu">Magyar</button></div></div></div>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zavrieť</button><button class="btn p" id="mmSave">Uložiť kontakt</button></div></div>`);
  document.getElementById('mmSave').onclick=async()=>{const phone=document.getElementById('mmTel').value,email=document.getElementById('mmMail').value,about=document.getElementById('mmAbout').value;closeModal();AUTH.me.phone=phone;AUTH.me.email=email;AUTH.me.about=about;try{await SRV.apiJ('/me/contact',{method:'POST',json:{phone,email,about}});people();toast('Kontakt je uložený')}catch(e){toast(e.message)}};
  document.getElementById('mmPh').onclick=()=>pickPhoto(async d=>{try{await SRV.apiJ('/me/photo',{method:'POST',json:{photo:d}});AUTH.me.photo=d;const c=document.getElementById('meChip');if(c)c.remove();closeModal();people();side();toast('Fotka je uložená')}catch(e){toast(e.message)}});
  document.querySelectorAll('.mlang button').forEach(b=>b.onclick=async()=>{const l=b.dataset.l;if(l===L)return;SRV.apiJ('/me/lang',{method:'POST',json:{lang:l},quiet:true}).catch(()=>{});AUTH.me.lang=l;closeModal();setLang(l)})}
// ---------- hlásenie od používateľa ----------
function reportDlg(){const page=S.srvPage||S.view;const pj=S.proj&&S.items[S.proj]?S.items[S.proj].no:'';
  modal(`<h2>Nahlásiť problém alebo nápad</h2><p class="dim">Napíš, čo si chcel urobiť a čo nešlo, alebo čo by ti pomohlo. Správa príde administrátorovi.</p>
   <form id="repF"><div class="rseg">${Object.entries(RT).map(([k,[n,c]],i)=>`<label><input type="radio" name="t" value="${k}" ${i?'':'checked'}><span style="--c:${c}">${n}</span></label>`).join('')}</div>
   <div class="f"><textarea name="x" rows="6" placeholder="Napr.: Chcel som k CP pridať výkres, ale nevedel som, kde sa nahráva." required></textarea></div>
   <p class="dim" style="font-size:12.5px">Pripojí sa aj obrazovka: ${esc(page)}${pj?' · '+esc(pj):''}</p>
   <div class="mfoot"><button type="button" class="btn q" onclick="closeModal();go('zlepsenia')">Všetky hlásenia</button><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Odoslať</button></div></div></form>`);
  const f=document.getElementById('repF');setTimeout(()=>f.x.focus(),40);
  f.onsubmit=async ev=>{ev.preventDefault();try{await SRV.apiJ('/reports',{method:'POST',json:{type:new FormData(f).get('t'),text:f.x.value,page:page+(pj?' · '+pj:'')}});closeModal();ZL=null;if(S.view==='zlepsenia')render();toast('Ďakujem, hlásenie je odoslané')}catch(e){toast(e.message)}}}
async function myReports(){try{const j=await SRV.apiJ('/reports');modal(`<h2>Moje hlásenia</h2><div class="rlist">${j.reports.map(r=>`<div class="rcard"><div class="rh"><i style="--c:${(RT[r.type]||RT.problem)[1]}">${(RT[r.type]||RT.problem)[0]}</i><span>${fdt(r.at)}</span><b class="rst ${r.status}">${(RS.find(x=>x[0]===r.status)||[0,r.status])[1]}</b></div><p>${esc(r.text)}</p>${r.note?`<p class="rnote">${esc(r.note)}</p>`:''}</div>`).join('')||'<p class="dim">Zatiaľ žiadne.</p>'}</div><div class="mfoot"><div></div><button class="btn" onclick="closeModal()">Zavrieť</button></div>`)}catch(e){toast(e.message)}}

// ---------- roly: hromadné nastavenie práv ----------
let RO=null;
async function rolesDlg(){try{RO=await SRV.apiJ('/roles')}catch(e){toast(e.message);return}
  modal(`<h2>Roly a ich práva</h2><p class="dim">Rola je predvoľba práv. Keď zmeníš práva roly, zmenia sa naraz všetkým kontám s touto rolou. Kontá s „Vlastnými právami“ sa nemenia${RO.custom?' ('+RO.custom+')':''}.</p>
   <div class="rolel">${RO.roles.map(r=>`<button class="rolei" onclick="KONTA.roleEdit('${r.key}')"><b>${esc(r.name)}</b><small>${r.perms.length} z ${RO.perms.length} práv · ${r.users} ${r.users===1?'konto':r.users>1&&r.users<5?'kontá':'kont'}</small><em>›</em></button>`).join('')}
    <div class="rolei fixed"><b>Administrátor</b><small>všetky práva · nedá sa meniť</small></div></div>
   <div class="mfoot"><button class="btn" onclick="KONTA.roleEdit()">+ Nová rola</button><button class="btn" onclick="closeModal();U=null;render()">Zavrieť</button></div>`)}
function roleEdit(key){const r=key?RO.roles.find(x=>x.key===key):{key:'',name:'',perms:[],users:0};const isNew=!key;const groups={};RO.perms.forEach(([k,n])=>{const g=n.split(' – ')[0];(groups[g]=groups[g]||[]).push([k,n.split(' – ')[1]||n])});
  modal(`<h2>${isNew?'Nová rola':esc(r.name)}</h2><form id="rof"><div class="f"><label>Názov roly</label><input name="name" value="${esc(r.name)}" placeholder="napr. Technik, Asistentka" required></div>
   <div class="kperm">${Object.entries(groups).map(([g,ps])=>`<div class="kg"><b>${esc(g)}</b>${ps.map(([k,n])=>`<label><input type="checkbox" name="p" value="${k}" ${r.perms.includes(k)?'checked':''}> ${esc(n)}</label>`).join('')}</div>`).join('')}</div>
   ${r.users?`<label class="zlm" style="margin-top:10px"><input type="checkbox" name="apply" checked> zmeniť práva aj všetkým ${r.users} kontám s touto rolou</label>`:''}
   <div class="mfoot"><div>${isNew?'':`<button type="button" class="btn q" onclick="KONTA.roleDel('${r.key}')">Zmazať rolu</button>`}</div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="KONTA.roles()">Späť</button><button class="btn p">Uložiť rolu</button></div></div></form>`);
  const f=document.getElementById('rof');f.onsubmit=async ev=>{ev.preventDefault();const name=f.name.value.trim();const k=key||(name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,24)||'rola')+(key?'':'_'+Math.random().toString(36).slice(2,5));
    try{const j=await SRV.apiJ('/roles/'+k,{method:'PUT',json:{name,perms:[...f.querySelectorAll('[name=p]:checked')].map(x=>x.value),apply:f.apply?f.apply.checked:true}});toast(j.updated?`Rola je uložená – práva zmenené ${j.updated} kontám`:'Rola je uložená');U=null;rolesDlg()}catch(e){toast(e.message)}}}
function roleDel(key){const r=RO.roles.find(x=>x.key===key);
  modal(`<h2>Zmazať rolu ${esc(r.name)}?</h2>${r.users?`<p>Rolu má ${r.users} ${r.users===1?'konto':r.users<5?'kontá':'kont'}. Akú rolu im dať namiesto nej?</p><div class="f"><select id="roTo">${RO.roles.filter(x=>x.key!==key).map(x=>`<option value="${x.key}">${esc(x.name)}</option>`).join('')}</select></div>`:'<p>Rolu nemá žiadne konto.</p>'}
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="KONTA.roleEdit('${key}')">Zrušiť</button><button class="btn p pjred" id="roDel">Zmazať rolu</button></div></div>`);
  document.getElementById('roDel').onclick=async()=>{const to=document.getElementById('roTo');try{await SRV.apiJ('/roles/'+key,{method:'DELETE',json:{to:to?to.value:''}});toast('Rola je zmazaná');U=null;rolesDlg()}catch(e){toast(e.message)}}}
// ---------- Vylepšenia: všetky hlásenia a nápady, vidí ich každý ----------
let ZL=null,migr=false;
async function migrateOld(){if(migr||!AUTH.admin||typeof list!=='function')return;migr=true;const old=list('navrh').filter(n=>!n.mig);if(!old.length)return;
  const M={'nový':'nove','v riešení':'riesi_sa','hotové':'hotove'};
  for(const n of old){try{await SRV.apiJ('/reports',{method:'POST',json:{type:'napad',text:n.t,at:new Date(n.at||Date.now()).toISOString(),status:M[n.st]||'nove',page:'staršie návrhy'}});save(n.id,{...n,mig:true})}catch(e){console.warn(e)}}
  ZL=null;render()}
const zsel=(lab,v,on,opts)=>{const cur=(opts.find(o=>o[0]===v)||opts[0])[1];const op=window._zlDD===lab;
  return `<div class="zlsel${v?' on':''}${op?' op':''}"><button type="button" onclick="event.stopPropagation();window._zlDD=window._zlDD==='${lab}'?null:'${lab}';render()"><span>${lab}</span><b data-notr>${esc(cur)}</b><svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></button>
   ${op?`<div class="zldd" onclick="event.stopPropagation()">${opts.map(([k,n])=>`<button type="button" class="${k===v?'on':''}" onclick="window._zlDD=null;(function(){${on.replace(/this\.value/g,`'${esc(k)}'`)}})()"><span data-notr>${esc(n)}</span>${k===v?'<i>✓</i>':''}</button>`).join('')}</div>`:''}</div>`};
document.addEventListener('click',()=>{if(window._zlDD){window._zlDD=null;render()}});
function zlep(){if(!ZL){ZL='load';migrateOld();SRV.apiJ('/reports').then(j=>{ZL=j.reports;render()}).catch(e=>{ZL=null;toast(e.message)})}
  const F=S.zlF=S.zlF||{st:'open',t:'',mine:false};
  const head=`<div class="pjh zlhd"><div><h1>Vylepšenia</h1><p class="dim zllead">${AUTH.admin?'Nápady, problémy a otázky od celého tímu – kto, čo a kedy napísal a ako sa to vyriešilo.':'Tvoje nápady, problémy a otázky k aplikácii. Vidíš len to, čo si napísal ty – odpoveď od administrátora sa objaví priamo pri hlásení.'}</p></div><span class="pjsp"></span><button class="btn p zlnew" onclick="KONTA.report()"><span class="zlnl">+ Nový nápad alebo problém</span><span class="zlns">+ Nový</span></button></div>`;
  if(!Array.isArray(ZL))return `<div class="pj">${head}<p class="dim">Načítavam…</p></div>`;
  const adm=AUTH.admin;const L=ZL.filter(r=>(F.st==='all'||(F.st==='open'?['nove','riesi_sa'].includes(r.status):r.status===F.st))&&(!F.t||r.type===F.t)&&(!adm||!F.who||r.login===F.who));
  // administrátor: kto koľko napísal (v aktuálnom stave/type)
  const W={};ZL.filter(r=>(F.st==='all'||(F.st==='open'?['nove','riesi_sa'].includes(r.status):r.status===F.st))&&(!F.t||r.type===F.t)).forEach(r=>{W[r.login]=W[r.login]||{n:0,name:r.name||r.login,last:r.at};W[r.login].n++});
  const dayOf=at=>{const d=new Date(at);if(isNaN(d))return '';const t=new Date();const dd=Math.round((new Date(t.toDateString())-new Date(d.toDateString()))/864e5);return dd===0?'Dnes':dd===1?'Včera':dd<7?d.toLocaleDateString('sk-SK',{weekday:'long'}).replace(/^./,c=>c.toUpperCase()):d.toLocaleDateString('sk-SK',{day:'numeric',month:'long',year:d.getFullYear()===t.getFullYear()?undefined:'numeric'})};
  let lastDay='';
  const cnt=k=>ZL.filter(r=>r.status===k).length;
  return `<div class="pj">${head}
   <div class="zltb"><div class="zltabs">${[['open','Otvorené',cnt('nove')+cnt('riesi_sa')],['hotove','Vyriešené',cnt('hotove')],['zamietnute','Zamietnuté',cnt('zamietnute')],['all','Všetky',ZL.length]].map(([k,n,c])=>`<button class="${F.st===k?'on':''}" onclick="S.zlF.st='${k}';render()">${n}<b>${c}</b></button>`).join('')}</div>
    <div class="zlsels">${zsel('Typ',F.t,"S.zlF.t=this.value;render()",[['','Všetky'],['napad','Nápady'],['problem','Problémy'],['otazka','Otázky']])}
    ${adm?zsel('Autor',F.who||'',"S.zlF.who=this.value;render()",[['','Všetci'],...Object.entries(W).sort((a,b)=>b[1].n-a[1].n).map(([l,w])=>[l,w.name+' ('+w.n+')'])]):''}</div></div>
   <div class="zll">${L.map(r=>{const t=RT[r.type]||RT.problem,sn=(RS.find(x=>x[0]===r.status)||[0,r.status])[1];const dy=dayOf(r.at),dh=dy!==lastDay?`<div class="zlday">${esc(dy)}</div>`:'';lastDay=dy;
     return `${dh}<div class="zlc ${r.status}"><div class="zlh">${av(PEOPLE[r.login]&&PEOPLE[r.login].photo,r.login,30)}<div class="zla"><b data-notr>${esc(r.name||r.login)}</b><small>${fdt(r.at)}</small></div><i class="zlt" style="--c:${t[1]}">${t[0]}</i><span class="pjsp"></span>
       ${AUTH.admin?`<select class="zls" onchange="KONTA.zlSet(${r.id},this.value)">${RS.map(([k,n])=>`<option value="${k}" ${r.status===k?'selected':''}>${n}</option>`).join('')}</select>`:`<span class="zlst ${r.status}">${sn}</span>`}</div>
      <p class="zlx" data-notr>${esc(r.text)}</p>
      ${AUTH.admin?`<textarea class="zln" rows="1" placeholder="Odpoveď – ako sa to vyriešilo…" onchange="KONTA.zlSet(${r.id},null,this.value)">${esc(r.note||'')}</textarea>${r.page?`<small class="dim">${esc(r.page)}</small>`:''}`:r.note?`<div class="zlr"><b>Odpoveď</b><span data-notr>${esc(r.note)}</span></div>`:''}</div>`}).join('')||'<div class="pjempty">Nič tu nie je. Pridaj prvý nápad tlačidlom hore.</div>'}</div></div>`}
async function zlSet(id,status,note){const r=ZL.find(x=>x.id===id);if(status)r.status=status;if(note!=null)r.note=note;try{await SRV.apiJ('/reports/'+id,{method:'PUT',json:{status:r.status,note:r.note||''}});badge();if(status)render()}catch(e){toast(e.message)}}
// ---------- stránky pre administrátora ----------
function view(){if(!AUTH.admin||!S.admin){S.srvPage=null;return ''}
  if(S.srvPage==='konta'){if(!U){U='load';SRV.apiJ('/users').then(j=>{U=j;render()}).catch(e=>{U=null;toast(e.message)})}return vUsers()}
  if(S.srvPage==='hlasenia'){if(!REP){REP='load';SRV.apiJ('/reports').then(j=>{REP=j.reports;render()}).catch(e=>{REP=null;toast(e.message)})}return vReports()}
  return ''}
function permSum(u){if(u.role==='admin')return 'všetko';const n=u.perms.length;return n?n+' z '+U.perms.length:'žiadne'}
function vUsers(){if(!U||U==='load')return '<div class="pj"><h1>Kontá a práva</h1><p class="dim">Načítavam…</p></div>';
  return `<div class="pj"><div class="pjh"><h1>Kontá a práva</h1><span class="pjsp"></span><button class="btn" onclick="KONTA.pwDlg()">Zmeniť moje heslo</button><button class="btn" onclick="KONTA.roles()">Roly a ich práva</button><button class="btn p" onclick="KONTA.edit()">+ Nové konto</button></div>
   <p class="dim">Každý sa prihlasuje menom v tvare j.novak a vlastným heslom. Pri prvom prihlásení si heslo vytvorí sám – čo zadá a potvrdí, bude jeho heslo. Ak ho zabudne, daj mu v konte „Resetovať heslo“ a pri ďalšom prihlásení si vytvorí nové.</p>
   <div class="pjt"><div class="kr khd"><span>Meno</span><span>Prihlásenie</span><span>Heslo</span><span>Rola</span><span>Práva</span><span>Naposledy</span></div>
   ${U.users.map(u=>`<button class="kr" onclick="KONTA.edit('${u.login}')"><span class="kn">${av(u.photo,u.login,30)}<b>${esc(u.name||u.login)}</b>${u.listed?'<i class="tag">iba v tíme</i>':!u.active?'<i class="tag bad">vypnuté</i>':u.locked?'<i class="tag warn">zamknuté</i>':''}</span><span class="kmono">${esc(u.username||'–')}</span>
     <span class="kmono" onclick="event.stopPropagation();KONTA.reveal('${u.login}')">${u.nopw?'<small class="knopw">nastaví si pri prihlásení</small>':u.role==='admin'&&!u.pin?'heslo':show[u.login]?esc(u.pin||'–'):'••••'}</span><span>${esc(U.roles[u.role]||u.role)}</span><span>${permSum(u)}</span><span class="dim">${fdt(u.lastLogin)}</span></button>`).join('')}</div></div>`}
function edit(login){const u=login?U.users.find(x=>x.login===login):{login:'',name:'',role:'obchodnik',perms:[...U.presets.obchodnik],active:true};const isNew=!login;
  const groups={};U.perms.forEach(([k,n])=>{const g=n.split(' – ')[0];(groups[g]=groups[g]||[]).push([k,n.split(' – ')[1]||n])});
  let photo=u.photo||null,photoCh=false;
  modal(`<h2>${isNew?'Nové konto':esc(u.name||u.login)}</h2><form id="kf"><div class="kph"><span id="kphv">${av(photo,u.login||u.name||'?',64)}</span><button type="button" class="btn sm" id="kphb">${photo?'Zmeniť fotku':'Pridať fotku'}</button>${photo?'<button type="button" class="btn sm q" id="kphd">Odstrániť</button>':''}</div>
   <div class="fr"><div class="f" style="max-width:130px"><label>Iniciály</label><input name="login" style="text-transform:uppercase" autocapitalize="characters" value="${esc((u.login||'').toUpperCase())}" ${isNew?'':'disabled'} maxlength="6" pattern="[a-zA-Z]{1,6}" placeholder="napr. PK" required></div><div class="f"><label>Meno a priezvisko</label><input name="name" value="${esc(u.name)}" required></div></div>
   <div class="fr"><div class="f"><label>Pracovný telefón</label><input name="phone" value="${esc(u.phone||'')}" placeholder="+421 9xx xxx xxx"></div><div class="f"><label>Pracovný e-mail</label><input name="email" type="email" value="${esc(u.email||'')}"></div></div>
   <div class="f"><label>Čo robí vo firme <span class="dim">(zobrazí sa kolegom v Náš tím)</span></label><textarea name="about" rows="2" maxlength="600">${esc(u.about||'')}</textarea></div>
   <div class="f"><label>Pracovná pozícia <span class="dim">(zobrazí sa v Náš tím, napr. Statik, IT)</span></label><input name="title" value="${esc(u.title||'')}" placeholder="napr. Statik · IT správca"></div>
   <div class="f"><label>Oddelenia v Náš tím <span class="dim">(môže byť vo viacerých; ★ = vedúci oddelenia)</span></label><div class="kdep">${DEPTS.map(([k,n])=>{const ds=String(u.dept||'').split(','),ls=String(u.lead||'')==='1'?ds:String(u.lead||'').split(',');return `<span class="kdc"><label><input type="checkbox" name="dp" value="${k}" ${ds.includes(k)?'checked':''}> ${n}</label><label class="kld" title="vedúci oddelenia"><input type="checkbox" name="ld" value="${k}" ${ls.includes(k)&&ds.includes(k)?'checked':''}><i>★</i></label></span>`}).join('')}</div></div>
   <div class="fr"><div class="f kteam" ${String(u.dept||'').split(',').includes('montaz')?'':'style="display:none"'}><label>Montážny tím</label><input name="team" list="kteams" value="${esc(u.team||'')}" placeholder="napr. Tím 1, Tím Kováč"><datalist id="kteams">${[...new Set(U.users.map(x=>x.team).filter(Boolean))].map(t=>`<option value="${esc(t)}">`).join('')}</datalist></div></div>
   <label class="kact"><input type="checkbox" name="owner" ${u.owner?'checked':''}> <span style="color:#E0A867">♛</span> majiteľ firmy (zobrazí sa navrchu vo Vedení)</label>
   <label class="kact"><input type="checkbox" name="listed" ${u.listed?'checked':''}> iba v zozname Náš tím – bez prístupu do aplikácie (napr. montážnik)</label>
   <div class="f"><label>Prihlasovacie meno <span class="dim">(prvé písmeno mena, bodka, priezvisko bez diakritiky)</span></label><input name="username" value="${esc(u.username||'')}" placeholder="napr. j.novak" autocapitalize="none" spellcheck="false" required></div>
   <div class="fr"><div class="f"><label>Heslo</label>${isNew?'<div class="kpw dim">Vytvorí si ho sám pri prvom prihlásení.</div>':u.nopw?'<div class="kpw dim">Ešte nenastavené – vytvorí si ho pri najbližšom prihlásení.</div>':login===AUTH.me.login?'<div class="kpw dim">Svoje heslo zmeníš tlačidlom „Zmeniť moje heslo“.</div>':`<label class="kact kpw"><input type="checkbox" name="resetPw"> Resetovať heslo – pri ďalšom prihlásení si vytvorí nové</label>`}<input name="pin" type="hidden" value=""></div>
     <div class="f"><label>Predvoľba práv</label><select name="role">${Object.entries(U.roles).filter(([k])=>k!=='vlastne'||u.role==='vlastne').map(([k,n])=>`<option value="${k}" ${u.role===k?'selected':''}>${n}</option>`).join('')}</select></div></div>
   <div class="fr"><div class="f"><label>Vidí projekty a CP</label><select name="market"><option value="sk"${(u.market||'sk')==='sk'?' selected':''}>len Slovensko</option><option value="hu"${u.market==='hu'?' selected':''}>len Maďarsko</option><option value="all"${u.market==='all'?' selected':''}>všetky (Slovensko aj Maďarsko)</option></select></div><div class="f"><label>Jazyk aplikácie</label><select name="lang"><option value="sk"${u.lang!=='hu'?' selected':''}>Slovenčina</option><option value="hu"${u.lang==='hu'?' selected':''}>Magyar</option></select></div></div>
   <div class="kperm" id="kperm">${Object.entries(groups).map(([g,L])=>`<div class="kg"><b>${esc(g)}</b>${L.map(([k,n])=>`<label><input type="checkbox" name="p" value="${k}" ${u.role==='admin'||u.perms.includes(k)?'checked':''} ${u.role==='admin'?'disabled':''}> ${esc(n)}</label>`).join('')}</div>`).join('')}</div>
   ${isNew?'':`<label class="kact"><input type="checkbox" name="active" ${u.active?'checked':''} ${u.login===AUTH.me.login?'disabled':''}> Konto je aktívne (vypnuté sa nedokáže prihlásiť)</label>`}
   <div class="mfoot"><div style="display:flex;gap:8px">${!isNew&&u.login!==AUTH.me.login?`<button type="button" class="btn q" onclick="KONTA.del('${u.login}')">Zmazať konto</button>`:''}${!isNew&&u.locked?`<button type="button" class="btn q" onclick="KONTA.unlock('${u.login}')">Odomknúť</button>`:''}</div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">${isNew?'Vytvoriť konto':'Uložiť'}</button></div></div></form>`);
  const f=document.getElementById('kf');
  document.getElementById('kphb').onclick=()=>pickPhoto(d=>{photo=d;photoCh=true;document.getElementById('kphv').innerHTML=av(d,'',64)});
  const kd=document.getElementById('kphd');if(kd)kd.onclick=()=>{photo=null;photoCh=true;document.getElementById('kphv').innerHTML=av(null,u.login||f.name.value,64)};
  let unEd=!!u.username;f.username.oninput=()=>unEd=true;f.name.addEventListener('input',()=>{if(!unEd)f.username.value=mkUser(f.name.value)});
  if(isNew)f.lang.onchange=()=>{if(f.market.value!=='all')f.market.value=f.lang.value};
  f.querySelectorAll('[name=dp]').forEach(c=>c.onchange=()=>{f.querySelector('.kteam').style.display=f.querySelector('[name=dp][value=montaz]').checked?'':'none';if(!c.checked){const l=f.querySelector(`[name=ld][value=${c.value}]`);if(l)l.checked=false}});
  f.querySelectorAll('[name=ld]').forEach(c=>c.onchange=()=>{if(c.checked){const d=f.querySelector(`[name=dp][value=${c.value}]`);if(d)d.checked=true;f.querySelector('.kteam').style.display=f.querySelector('[name=dp][value=montaz]').checked?'':'none'}});
  f.listed.onchange=()=>{if(f.listed.checked&&f.active)f.active.checked=false};
  f.role.onchange=()=>{const r=f.role.value,ps=U.presets[r];f.querySelectorAll('[name=p]').forEach(c=>{c.disabled=r==='admin';if(ps)c.checked=r==='admin'||ps.includes(c.value)})};
  f.querySelectorAll('[name=p]').forEach(c=>c.onchange=()=>{const sel=[...f.querySelectorAll('[name=p]:checked')].map(x=>x.value).sort().join();const m=Object.entries(U.presets).find(([k,v])=>k!=='admin'&&[...v].sort().join()===sel);f.role.value=m?m[0]:(f.role.querySelector('[value=vlastne]')?'vlastne':f.role.value);if(!m&&!f.role.querySelector('[value=vlastne]')){f.role.insertAdjacentHTML('beforeend','<option value="vlastne">Vlastné práva</option>');f.role.value='vlastne'}});
  f.onsubmit=async ev=>{ev.preventDefault();const lg=(f.login.value||u.login).trim().toLowerCase();if(!/^[a-z]{1,6}$/.test(lg)){toast('Iniciály: 1 až 6 písmen bez diakritiky');return}
    const body={name:f.name.value.trim(),role:f.role.value,perms:[...f.querySelectorAll('[name=p]:checked')].map(x=>x.value),active:isNew?true:(f.active?f.active.checked:true)};if(f.resetPw&&f.resetPw.checked)body.resetPw=true;if(photoCh)body.photo=photo;body.username=f.username.value.trim().toLowerCase();body.lang=f.lang.value;body.phone=f.phone.value;body.email=f.email.value;body.about=f.about.value;const dps=[...f.querySelectorAll('[name=dp]:checked')].map(x=>x.value);body.dept=dps;body.team=dps.includes('montaz')?f.team.value:'';body.lead=[...f.querySelectorAll('[name=ld]:checked')].map(x=>x.value).filter(x=>dps.includes(x));body.title=f.title.value;body.owner=f.owner.checked;body.listed=f.listed.checked;if(body.listed)body.active=false;body.market=f.market.value;
    try{await SRV.apiJ('/users/'+lg,{method:'PUT',json:body});closeModal();U=null;people();if(lg===AUTH.me.login&&photoCh){AUTH.me.photo=photo;const c=document.getElementById('meChip');if(c)c.remove()}render();toast(isNew?`Konto ${lg.toUpperCase()} je vytvorené – prihlási sa menom ${body.username}, heslo si vytvorí pri prvom prihlásení`:body.resetPw?'Heslo je resetované – pri ďalšom prihlásení si vytvorí nové':'Uložené')}catch(e){toast(e.message)}};
}
function del(login){modal(`<h2>Zmazať konto ${esc(login)}?</h2><p>Konto sa nebude dať použiť. Záznamy, ktoré urobil, ostanú aj s jeho menom.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="kdel">Zmazať konto</button></div></div>`);document.getElementById('kdel').onclick=async()=>{try{await SRV.apiJ('/users/'+login,{method:'DELETE'});closeModal();U=null;render()}catch(e){toast(e.message)}}}
async function unlock(login){const u=U.users.find(x=>x.login===login);try{await SRV.apiJ('/users/'+login,{method:'PUT',json:{name:u.name,role:u.role,perms:u.perms,active:u.active,unlock:true}});closeModal();U=null;render();toast('Odomknuté')}catch(e){toast(e.message)}}
function pwDlg(){modal(`<h2>Zmeniť moje heslo</h2><form id="pwf"><div class="f"><label>Nové heslo (aspoň 8 znakov)</label><input name="a" type="password" autocomplete="new-password" required></div><div class="f"><label>Zopakuj heslo</label><input name="b" type="password" autocomplete="new-password" required></div><p class="dim">Na ostatných zariadeniach sa odhlásiš.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Zmeniť</button></div></div></form>`);
  const f=document.getElementById('pwf');f.onsubmit=async ev=>{ev.preventDefault();if(f.a.value!==f.b.value){toast('Heslá sa nezhodujú');return}try{await SRV.apiJ('/auth/password',{method:'POST',json:{password:f.a.value}});closeModal();toast('Heslo je zmenené')}catch(e){toast(e.message)}}}
function vReports(){if(!REP||REP==='load')return '<div class="pj"><h1>Hlásenia</h1><p class="dim">Načítavam…</p></div>';const F=S.repF||'open';
  const L=REP.filter(r=>F==='all'||(F==='open'?['nove','riesi_sa'].includes(r.status):r.status===F));
  return `<div class="pj"><div class="pjh"><h1>Hlásenia</h1><span class="pjsp"></span></div>
   <div class="pjtb"><div class="pjtb1"><div class="seg">${[['open','Otvorené'],['hotove','Hotové'],['zamietnute','Zamietnuté'],['all','Všetky']].map(([k,n])=>`<button class="${F===k?'on':''}" onclick="S.repF='${k}';render()">${n}</button>`).join('')}</div><span class="pjsp"></span><span class="pjcnt">${L.length} z ${REP.length}</span></div></div>
   <div class="rlist">${L.map(r=>`<div class="rcard"><div class="rh"><i style="--c:${(RT[r.type]||RT.problem)[1]}">${(RT[r.type]||RT.problem)[0]}</i><b>${esc(r.name||r.login)}</b><span>${fdt(r.at)}${r.page?' · '+esc(r.page):''}</span><span class="pjsp"></span>
     <select onchange="KONTA.setRep(${r.id},this.value)">${RS.map(([k,n])=>`<option value="${k}" ${r.status===k?'selected':''}>${n}</option>`).join('')}</select></div>
     <p>${esc(r.text)}</p><textarea rows="1" placeholder="Poznámka / odpoveď (uvidí ju autor)" onchange="KONTA.setRep(${r.id},null,this.value)">${esc(r.note||'')}</textarea></div>`).join('')||'<div class="pjempty">Žiadne hlásenia.</div>'}</div></div>`}
async function setRep(id,status,note){const r=REP.find(x=>x.id===id);if(status)r.status=status;if(note!=null)r.note=note;try{await SRV.apiJ('/reports/'+id,{method:'PUT',json:{status:r.status,note:r.note||''}});badge();if(status)render()}catch(e){toast(e.message)}}

window.KONTA={roles:rolesDlg,roleEdit,roleDel,view,edit,del,unlock,pwDlg,setRep,myReports,zlep,zlSet,report:()=>reportDlg(),reveal:l=>{show[l]=!show[l];render()}};
const st=document.createElement('style');st.textContent=`
.tbrand{display:block;padding:2px 4px}.tbrand img{width:150px;height:auto;display:block}.tbrand .dk{display:none}html.dark .tbrand .lt{display:none}html.dark .tbrand .dk{display:block}
.mechip{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;padding:8px 10px;margin-top:8px;border-radius:10px}.mechip:hover{background:var(--hover)}.mechip b{display:block;font-size:13.5px;color:var(--ink)}.mechip small{font-size:11.5px;color:var(--muted)}
.kav{border-radius:50%;object-fit:cover;flex:none;display:inline-flex}.ki{align-items:center;justify-content:center;background:#2F6B48;color:#fff;font-weight:700}
.mlang{display:flex;gap:6px}.mlang button{all:unset;cursor:pointer;padding:8px 14px;border:1px solid var(--line);border-radius:9px;font-size:14px}.mlang button.on{border-color:#5A8F2E;box-shadow:0 0 0 1px #5A8F2E inset;font-weight:600}
.zll{display:flex;flex-direction:column;gap:10px}
.zllead{margin:4px 0 0}.zlns{display:none}
.zltb{display:flex;flex-direction:column;gap:10px;margin:2px 0 14px}
.zltabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-bottom:1px solid var(--line)}
.zltabs button{all:unset;cursor:pointer;text-align:center;padding:9px 4px 10px;font-size:14px;font-weight:550;color:var(--muted);border-bottom:2.5px solid transparent;margin-bottom:-1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zltabs button b{font-size:12px;font-weight:600;margin-left:6px;opacity:.75}.zltabs button:hover{color:var(--ink)}.zltabs button.on{color:var(--ink);border-bottom-color:#4FB57F}
.zlsels{display:flex;gap:8px;flex-wrap:wrap}
.zlsel{position:relative;min-width:0}
.zlsel>button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:6px;height:36px;padding:0 10px 0 12px;border:1px solid var(--line);border-radius:9px;background:var(--surface);font-size:13.5px}
.zlsel>button span{color:var(--muted)}.zlsel>button b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zlsel.on>button,.zlsel.op>button{border-color:#4FB57F}
.zlsel svg{width:15px;height:15px;flex:none;fill:none;stroke:var(--muted);stroke-width:2;margin-left:auto;transition:transform .15s}.zlsel.op svg{transform:rotate(180deg)}
.zldd{position:absolute;top:calc(100% + 4px);left:0;min-width:100%;max-width:min(280px,90vw);max-height:260px;overflow:auto;z-index:60;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 14px 34px -14px rgba(0,0,0,.5);padding:4px}
.zlsels .zlsel:last-child:not(:first-child) .zldd{left:auto;right:0}
.zldd button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:7px;font-size:13px;white-space:nowrap}
.zldd button:hover{background:var(--hover)}.zldd button.on{font-weight:600}.zldd button span{overflow:hidden;text-overflow:ellipsis}.zldd i{font-style:normal;color:#4FB57F;margin-left:auto}
.zlday{font-size:12.5px;font-weight:650;color:var(--muted);margin:8px 2px 0}.zlday:first-child{margin-top:0}.zlsep{width:1px;height:18px;background:var(--line);margin:0 2px;flex:none}
@media(max-width:700px){.zlhd{flex-wrap:nowrap!important;align-items:center!important;gap:10px!important;margin-bottom:6px}.zlhd h1{font-size:24px;margin:0}.zllead{display:none}.zlnl{display:none}.zlns{display:inline}.zlnew{height:36px!important;padding:0 14px!important;flex:0 0 auto!important;width:auto!important}
 .zltb{gap:8px;margin-bottom:12px}.zltabs button:not(.on) b{display:none}.zltabs button{font-size:13px;padding:8px 2px 9px}.zltabs button b{margin-left:4px;font-size:11px}
 .zlsels{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr))}.zlsel>button{height:34px;font-size:13px}
 .zll{gap:8px}.zlc{padding:11px 12px;gap:6px;border-radius:11px}.zlh{gap:8px;flex-wrap:nowrap}.zla{min-width:0}.zla b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zls{max-width:100px;flex:none;padding:0 4px!important}.zla small{white-space:nowrap}.zlt{font-size:10.5px;padding:2px 6px;flex:none}.zln{min-height:38px}.zla b{font-size:13px}.zla small{font-size:11px}.zlx{font-size:13.5px}.zls{height:30px;font-size:12.5px}.zln{font-size:13px}}
.zlc{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:8px}.zlc.hotove,.zlc.zamietnute{opacity:.72}
.zlh{display:flex;align-items:center;gap:10px}.zla b{display:block;font-size:13.5px}.zla small{font-size:12px;color:var(--muted)}
.zlt{font-style:normal;font-size:11.5px;font-weight:650;color:var(--c);background:color-mix(in srgb,var(--c) 15%,transparent);padding:2px 8px;border-radius:5px}
.zls{width:auto;height:32px;border-radius:8px;padding:0 8px;font:inherit;font-size:13px}
.zlst{font-size:12px;font-weight:600;padding:3px 9px;border-radius:999px;background:var(--line2);color:var(--ink2)}.zlst.nove{color:#E0A33A}.zlst.riesi_sa{color:#6FA3D8}.zlst.hotove{color:#4FB57F}.zlst.zamietnute{color:#EE7B6A}
.zlx{margin:0;font-size:14px;line-height:1.5;white-space:pre-wrap}
.zlr{display:flex;flex-direction:column;gap:2px;padding:8px 12px;border-left:3px solid #4FB57F;background:var(--line2);border-radius:0 8px 8px 0;font-size:13.5px}.zlr b{font-size:11.5px;color:#4FB57F}
.zln{width:100%;min-height:34px;border:1px solid var(--line);border-radius:8px;padding:6px 10px;font:inherit;font-size:13.5px;background:var(--surface);color:var(--ink);resize:vertical}
.zlm{display:flex;align-items:center;gap:6px;font-size:13.5px;color:var(--ink2);cursor:pointer}.zlm input{width:15px;height:15px;accent-color:#5A8F2E}
.spbadge{font-style:normal;margin-left:auto;font-size:11px;font-weight:700;background:#C0392B;color:#fff;border-radius:999px;padding:0 6px;line-height:18px}.spbadge:empty{display:none}
.rolel{display:flex;flex-direction:column;gap:6px;margin:10px 0}.rolei{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:1fr auto;padding:10px 14px;border:1px solid var(--line);border-radius:10px}.rolei:hover{background:var(--hover)}.rolei small{grid-column:1;font-size:12.5px;color:var(--muted)}.rolei em{grid-row:1/3;grid-column:2;align-self:center;font-style:normal;color:var(--muted);font-size:18px}.rolei.fixed{cursor:default;opacity:.6}.rolei.fixed:hover{background:none}
.kdep{display:flex;flex-wrap:wrap;gap:6px}.kdc{display:inline-flex;align-items:center;gap:2px;border:1px solid var(--line);border-radius:9px;padding:2px 4px 2px 10px}.kdc label{display:flex;align-items:center;gap:6px;font-size:13.5px;cursor:pointer;white-space:nowrap}.kdc input{accent-color:#5A8F2E}.kld input{display:none}.kld i{font-style:normal;color:var(--line);font-size:15px;padding:0 6px;cursor:pointer}.kld input:checked+i{color:#E0A867}
@media(max-width:700px){.kr{grid-template-columns:minmax(0,1fr) auto!important}.kr>span:nth-child(2),.kr>span:nth-child(3),.kr>span:nth-child(5),.kr>span:nth-child(6){display:none}.pjh .btn{flex:1 1 auto}.kdep{gap:4px}}
.kn{display:flex!important;align-items:center;gap:10px}.kph{display:flex;align-items:center;gap:12px;margin-bottom:10px}
.repb{margin-top:8px}.sigs{display:flex;align-items:center;gap:8px;margin-top:auto;padding:16px 12px 2px;font-size:11.5px;color:var(--ink2);line-height:1.25;white-space:nowrap}.sigs small{display:block;font-size:10px;color:var(--muted)}.sigs b{font-weight:600}
#nav em{font-style:normal;font-size:11px;font-weight:700;background:#C0392B;color:#fff;border-radius:9px;padding:0 6px;margin-left:auto}#nav em:empty{display:none}
.kr{all:unset;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1.6fr) 130px 110px 150px 100px 150px;gap:12px;align-items:center;width:100%;padding:11px 18px;border-top:1px solid var(--line2);cursor:pointer;font-size:14px}.kr:first-child{border-top:0}.kr:not(.khd):hover{background:var(--hover)}.khd{cursor:default;font-size:12px;color:var(--muted);font-weight:600}
.kr .tag{font-style:normal;margin-left:8px}.knopw{font-family:inherit;font-size:12px;color:#E0A33A}.kpw{min-height:38px;display:flex;align-items:center;font-size:13px}.kmono{font-family:ui-monospace,Consolas,monospace;font-size:13.5px}.kmono small{font-family:inherit;color:var(--muted);font-size:11px}
.kperm{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 18px;margin:12px 0;padding:14px;border:1px solid var(--line);border-radius:10px}.kg{display:flex;flex-direction:column;gap:5px}.kg b{font-size:13px;margin-bottom:2px}.kg label,.kact{display:flex;align-items:center;gap:7px;font-size:13.5px;cursor:pointer}.kg input,.kact input{width:16px;height:16px;accent-color:#5A8F2E}
.rseg{display:flex;gap:8px;margin:10px 0}.rseg label{cursor:pointer}.rseg input{display:none}.rseg span{display:inline-block;padding:6px 14px;border:1px solid var(--line);border-radius:999px;font-size:13.5px}.rseg input:checked+span{border-color:var(--c);background:color-mix(in srgb,var(--c) 18%,transparent);font-weight:600}
.rlist{display:flex;flex-direction:column;gap:10px}.rcard{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 16px;display:flex;flex-direction:column;gap:8px}
.rh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:13px}.rh i{font-style:normal;font-size:11.5px;font-weight:700;color:var(--c)}.rh span{color:var(--muted)}.rh select{width:auto;height:30px;border:1px solid var(--line);border-radius:7px;background:var(--surface);color:var(--ink);font:inherit;font-size:13px}
.rcard p{margin:0;white-space:pre-wrap;font-size:14px}.rcard textarea{width:100%;border:1px solid var(--line);border-radius:8px;padding:6px 8px;font:inherit;font-size:13px;background:transparent;color:var(--ink);resize:vertical}.rnote{color:var(--ink2);border-left:3px solid #5A8F2E;padding-left:8px}
.rst{margin-left:auto;font-size:12px}.rst.hotove{color:#4FB57F}.rst.zamietnute{color:var(--muted)}.rst.nove{color:#E0A33A}
@media(max-width:900px){.kr{grid-template-columns:minmax(0,1fr) 90px 90px}.kr>span:nth-child(n+4){display:none}.kperm{grid-template-columns:1fr}}`;
document.head.appendChild(st);
})();
