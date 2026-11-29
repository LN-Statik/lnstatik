/* LNStatik – Tím: spoločný kalendár neprítomností a firemných akcií (kind 'abs').
   Každý zadá svoje (dovolenka čaká na schválenie), správca (abs.mng) schvaľuje a spravuje všetko. */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const p2=n=>String(n).padStart(2,'0');
const isoD=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const dOf=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d,12)};
const addD=(s,n)=>{const d=dOf(s);d.setDate(d.getDate()+n);return isoD(d)};
const todayI=()=>isoD(new Date());
const monday=s=>{const d=dOf(s);d.setDate(d.getDate()-(d.getDay()+6)%7);return isoD(d)};
const fd=s=>{const d=dOf(s);return `${d.getDate()}. ${d.getMonth()+1}.`};
const MN=['január','február','marec','apríl','máj','jún','júl','august','september','október','november','december'];
const DS=['Po','Ut','St','Št','Pi','So','Ne'];
const hol=s=>(window.SKHOL?SKHOL(s):'');
const wd=s=>{const w=dOf(s).getDay();return w!==0&&w!==6&&!hol(s)};

const auth=()=>window.AUTH&&AUTH.srv;
const me=()=>(auth()&&AUTH.me)||{login:'me',name:'Ja'};
const mng=()=>!auth()||AUTH.admin||AUTH.can('abs.mng');
const people=()=>{const P=Object.values(window.PEOPLE||{});const m=me();if(!P.some(p=>p.login===m.login))P.push({login:m.login,name:m.name||m.login,photo:m.photo});return P.sort((a,b)=>String(a.name||a.login).localeCompare(String(b.name||b.login),'sk'))};
const pp=l=>(window.PEOPLE||{})[l]||(l===me().login?me():{login:l,name:l});
const nm=l=>pp(l).name||l;const first=l=>String(nm(l)).split(' ')[0];
const ini=l=>String(nm(l)).split(/\s+/).map(x=>x[0]||'').join('').slice(0,2).toUpperCase();
const av=(l,sz)=>{const p=pp(l);return p.photo?`<img class="tmav" style="width:${sz}px;height:${sz}px" src="${esc(p.photo)}" alt="">`:`<span class="tmav" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.4)}px">${esc(ini(l))}</span>`};

// typy – farby len tlmené, aby kalendár nepôsobil pestro
const TT=[['dov','Dovolenka','#7aa7d9',1],['pn','PN / choroba','#d98a7e'],['ocr','OČR','#d9a978'],['lek','Lekár','#b39ad6'],['ho','Home office','#8e949c'],['cesta','Služobná cesta','#7fbcae'],['skol','Školenie','#a9b97a'],['akcia','Firemná akcia','#d7b779'],['ine','Iné','#8e949c']];
const TI={dov:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',pn:'<path d="M14 14.6V5a2 2 0 0 0-4 0v9.6a4 4 0 1 0 4 0z"/><path d="M12 10v6"/>',ocr:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',lek:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>',ho:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',cesta:'<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5V5.5h6v2M3 12.5h18"/>',skol:'<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.5c3 2 8 2 11 0v-4.5"/>',akcia:'<path d="M8 3h8l-1 7a3 3 0 0 1-6 0z"/><path d="M12 13v7M8.5 20h7"/>',ine:'<circle cx="6.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="17.5" cy="12" r="1.2"/>'};
const tic=k=>`<svg class="tmi" viewBox="0 0 24 24" aria-hidden="true">${TI[k]||''}</svg>`;
const T=k=>TT.find(t=>t[0]===k)||TT[TT.length-1];
const HALF={am:'dopoludnia',pm:'popoludní'};

const all=()=>Object.entries(S.items).filter(([,v])=>v&&v.kind==='abs'&&v.st!=='no').map(([id,v])=>({...v,id}));
const on=(e,d)=>e.from<=d&&(e.to||e.from)>=d;
const days=e=>{let n=0;for(let d=e.from;d<=(e.to||e.from);d=addD(d,1))if(wd(d))n+=e.half?.5:1;return n};
const fmtD=n=>String(n).replace('.',',');
const dayW=n=>n===1?'deň':n>1&&n<5&&n%1===0?'dni':'dní';
const range=e=>e.to&&e.to!==e.from?`${fd(e.from)} – ${fd(e.to)}${e.to.slice(0,4)!==todayI().slice(0,4)?e.to.slice(0,4):''}`:`${fd(e.from)}${e.half?' '+HALF[e.half]:''}`;
const lbl=e=>e.type==='akcia'?(e.text||'Firemná akcia'):first(e.who);
const mine=e=>e.who===me().login||(!e.who&&e.by===me().login);
const canEd=e=>mng()||mine(e);

// ---------- ikony ----------
const IC={l:'<path d="M15 6l-6 6 6 6"/>',r:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',ed:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',del:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',ppl:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .7 3 2.6 3 6"/>',clk:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'};
const ic=k=>`<svg class="tmi" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;

// ---------- zobrazenia ----------
const m0=()=>S.tmM||todayI().slice(0,8)+'01';
const mDays=()=>{const d=dOf(m0());const n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return Array.from({length:n},(_,i)=>m0().slice(0,8)+p2(i+1))};
function chip(e,d){const t=T(e.type),req=e.st==='req';
  return `<button class="tmc${req?' req':''}${e.type==='akcia'?' ak':''}" style="--tc:${t[2]}" onclick="event.stopPropagation();TIM.open('${e.id}')" title="${esc((e.type==='akcia'?'':nm(e.who)+' – ')+t[1]+(e.half?' ('+HALF[e.half]+')':'')+(req?' – čaká na schválenie':''))}">${e.type==='akcia'?'':av(e.who,16)}<span data-notr>${esc(lbl(e))}</span>${e.type!=='akcia'?`<em>${esc(t[1].split(' ')[0])}</em>`:''}</button>`}
function month(){const T0=todayI(),M=m0().slice(0,7),E=all();const ld=mDays().slice(-1)[0];const rows=[];for(let w=monday(m0());w<=ld;w=addD(w,7))rows.push(w);
  let h=`<div class="tmg" style="grid-template-rows:auto repeat(${rows.length},minmax(0,1fr))">${DS.map((d,i)=>`<div class="tmh${i>4?' we':''}">${d}</div>`).join('')}`;
  rows.forEach(w=>{for(let i=0;i<7;i++){const d=addD(w,i),out=d.slice(0,7)!==M,ho=hol(d),L=E.filter(e=>on(e,d)).sort((a,b)=>(a.type==='akcia'?-1:0)-(b.type==='akcia'?-1:0)||String(nm(a.who)).localeCompare(String(nm(b.who)),'sk'));
    h+=`<div class="tmd${i>4?' we':''}${out?' out':''}${d===T0?' td':''}${ho?' ho':''}" onclick="TIM.add('${d}')"><div class="tmn"><span>${+d.slice(8)}.</span>${ho?`<i title="${esc(ho)}">${esc(ho)}</i>`:''}</div><div class="tml">${L.map(e=>chip(e,d)).join('')}</div></div>`}});
  return h+'</div>'}
function ppl(){const D=mDays(),T0=todayI(),E=all(),P=people(),A=E.filter(e=>e.type==='akcia');
  let h=`<div class="tmp" style="grid-template-columns:180px repeat(${D.length},minmax(0,1fr))"><div class="tmph"></div>${D.map(d=>{const w=dOf(d).getDay();return `<div class="tmph${w===0||w===6?' we':''}${d===T0?' td':''}${hol(d)?' ho':''}" title="${esc(hol(d))}"><b>${+d.slice(8)}</b><span>${DS[(w+6)%7]}</span></div>`}).join('')}`;
  const row=(label,list,cls)=>{h+=`<div class="tmpn ${cls||''}">${label}</div>`;D.forEach(d=>{const w=dOf(d).getDay();const e=list.find(x=>on(x,d));const t=e&&T(e.type);
      const st=e&&(e.from===d||d===D[0]||w===1),en=e&&((e.to||e.from)===d||d===D[D.length-1]||w===0);
      h+=`<div class="tmpc${w===0||w===6?' we':''}${d===T0?' td':''}${hol(d)?' ho':''}">${e?`<button class="tmpb${e.st==='req'?' req':''}${st?' s':''}${en?' e':''}${e.half?' hf':''}" style="--tc:${t[2]}" onclick="TIM.open('${e.id}')" title="${esc(t[1]+' · '+range(e)+(e.st==='req'?' · čaká na schválenie':''))}">${st&&e.type==='akcia'?`<span data-notr>${esc(e.text||'')}</span>`:''}</button>`:''}</div>`})};
  if(A.length)row(`<span class="tmpk">${ic('cal')}Firemné akcie</span>`,A,'ak');
  P.forEach(p=>row(`${av(p.login,22)}<span data-notr>${esc(p.name||p.login)}</span>`,E.filter(e=>e.who===p.login)));
  return h+'</div>'}
function side(){const T0=todayI(),E=all();
  const today=E.filter(e=>on(e,T0)&&e.type!=='akcia'),ak=E.filter(e=>e.type==='akcia'&&(e.to||e.from)>=T0).sort((a,b)=>a.from.localeCompare(b.from)).slice(0,3);
  const soon=E.filter(e=>e.type!=='akcia'&&e.from>T0&&e.from<=addD(T0,14)).sort((a,b)=>a.from.localeCompare(b.from)).slice(0,6);
  const req=mng()?E.filter(e=>e.st==='req').sort((a,b)=>a.from.localeCompare(b.from)):[];
  const y=T0.slice(0,4),myDov=E.filter(e=>e.who===me().login&&e.type==='dov'&&e.from.slice(0,4)===y);
  const used=myDov.filter(e=>e.st!=='req').reduce((s,e)=>s+days(e),0),pend=myDov.filter(e=>e.st==='req').reduce((s,e)=>s+days(e),0);
  const li=(e,x)=>`<button class="tmsr" onclick="TIM.open('${e.id}')">${e.type==='akcia'?`<span class="tmsd" style="--tc:${T(e.type)[2]}"></span>`:av(e.who,26)}<span><b data-notr>${esc(e.type==='akcia'?e.text||'Firemná akcia':nm(e.who))}</b><small>${esc(T(e.type)[1])} · ${range(e)}</small></span>${x||''}</button>`;
  return `<aside class="tms">
    ${req.length?`<section class="tmsb tmreq"><h3>Na schválenie <i>${req.length}</i></h3>${req.map(e=>`<div class="tmrq">${li(e)}<div class="tmra"><button class="btn sm p" onclick="TIM.st('${e.id}','ok')">${ic('ok')}Schváliť</button><button class="btn sm" onclick="TIM.st('${e.id}','no')">Zamietnuť</button></div></div>`).join('')}</section>`:''}
    <section class="tmsb"><h3>Dnes ${today.length?`nie ${today.length===1?'je':'sú'} v práci`:''}</h3>${today.length?today.map(e=>li(e)).join(''):'<p class="tmem">Dnes sú všetci v práci.</p>'}</section>
    ${soon.length?`<section class="tmsb"><h3>Najbližšie 2 týždne</h3>${soon.map(e=>li(e)).join('')}</section>`:''}
    ${ak.length?`<section class="tmsb"><h3>Firemné akcie</h3>${ak.map(e=>li(e)).join('')}</section>`:''}
    <section class="tmsb tmme"><h3>Moja dovolenka ${y}</h3><div class="tmmy"><b>${fmtD(used)}</b><span>${dayW(used)} čerpané${pend?` · ${fmtD(pend)} čaká na schválenie`:''}</span></div></section>
  </aside>`}

window.vTim=function(){const d=dOf(m0());const lab=`${MN[d.getMonth()]} ${d.getFullYear()}`;const v=S.tmV||'cal';
  return `<div class="pj tm"><div class="tmhd"><div><h1>Tím</h1><div class="tmsub">${lab.charAt(0).toUpperCase()+lab.slice(1)}</div></div><span class="tmsp"></span>
    <div class="tmseg" role="group"><button class="${v==='cal'?'on':''}" onclick="TIM.v('cal')">Kalendár</button><button class="${v==='ppl'?'on':''}" onclick="TIM.v('ppl')">Ľudia</button></div>
    <div class="tmnav"><button class="btn sm pjic" title="Predchádzajúci mesiac" onclick="TIM.nav(-1)">${ic('l')}</button><button class="btn sm" onclick="TIM.nav(0)">Dnes</button><button class="btn sm pjic" title="Nasledujúci mesiac" onclick="TIM.nav(1)">${ic('r')}</button></div>
    <button class="btn sm p" onclick="TIM.add('')">${ic('plus')}Zadať</button></div>
    <div class="tmbody"><div class="tmw">${v==='ppl'?ppl():month()}</div>${side()}</div>
    <div class="tmlg">${TT.filter(t=>t[0]!=='ine').map(t=>`<span><i style="--tc:${t[2]}"></i>${t[1]}</span>`).join('')}<span><i class="rq"></i>čaká na schválenie</span></div></div>`};

// ---------- výška: celý kalendár vždy na obrazovke ----------
function fit(){const w=document.querySelector('#main .tmw');if(!w)return;const top=w.getBoundingClientRect().top;const lg=document.querySelector('#main .tmlg');
  const h=Math.max(380,innerHeight-top-(lg?lg.offsetHeight+12:0)-18);w.style.height=h+'px';const pj=w.closest('.pj');const ov=pj?Math.ceil(pj.lastElementChild.getBoundingClientRect().bottom+8-innerHeight):0;if(ov>0&&h>380)w.style.height=Math.max(380,h-ov-2)+'px';const s=document.querySelector('#main .tms');if(s&&innerWidth>1100)s.style.maxHeight=h+'px'}
addEventListener('resize',()=>{if(S.view==='tim')fit()});
(function obs(){const m=document.getElementById('main');if(!m)return setTimeout(obs,200);new MutationObserver(()=>{if(S.view==='tim')requestAnimationFrame(fit)}).observe(m,{childList:true});let rw=0;if(window.ResizeObserver)new ResizeObserver(en=>{const w=Math.round(en[0].contentRect.width);if(w===rw)return;rw=w;if(S.view==='tim')requestAnimationFrame(fit)}).observe(m)})();

// ---------- dialógy ----------
function form(id,d0){const e=id?{...S.items[id]}:{kind:'abs',type:'dov',who:me().login,from:d0||todayI(),to:d0||todayI(),half:'',note:'',text:''};
  const M=mng(),who=e.who||me().login,T0=todayI(),mon=monday(T0);
  const we=T0>addD(mon,4);const QK=[['Dnes',T0,T0],['Zajtra',addD(T0,1),addD(T0,1)],...(we?[]:[['Do konca týždňa',T0,addD(mon,4)]]),['Budúci týždeň',addD(mon,7),addD(mon,11)]];
  modal(`<form id="tmf" class="tmform tmf3" autocomplete="off">
    <div class="tmfh">${av(who,40)}<div><h2>${id?'Upraviť záznam':'Zadať do kalendára'}</h2><span data-notr>${esc(nm(who))}</span></div></div>
    <div class="tmtt">${TT.map(t=>`<label style="--tc:${t[2]}"><input type="radio" name="type" value="${t[0]}"${e.type===t[0]?' checked':''}><span><i>${tic(t[0])}</i><b>${t[1]}</b>${t[3]?'<small>so schválením</small>':''}</span></label>`).join('')}</div>
    <div class="f tmtx"${e.type==='akcia'?'':' hidden'}><label>Názov akcie</label><input name="text" value="${esc(e.text)}" placeholder="napr. Vianočný večierok, teambuilding"></div>
    <div class="tmdt"><div class="tmdr"><label><span>Od</span><input type="date" name="from" value="${esc(e.from)}" required></label><i class="tmarr">→</i><label><span>Do</span><input type="date" name="to" value="${esc(e.to||e.from)}" required></label></div>
      <div class="tmqk">${QK.map(q=>`<button type="button" data-f="${q[1]}" data-t="${q[2]}">${q[0]}</button>`).join('')}</div>
      <div class="tmhf"${(e.to||e.from)===e.from?'':' hidden'}><div class="tmseg sm">${[['','Celý deň'],['am','Dopoludnia'],['pm','Popoludní']].map(([k,l])=>`<button type="button" data-h="${k}" class="${(e.half||'')===k?'on':''}">${l}</button>`).join('')}</div></div></div>
    <div class="f"><input name="note" value="${esc(e.note)}" placeholder="Poznámka (nepovinné)"></div>
    <div class="tmsum" id="tmInfo"></div>
    <div class="mfoot">${id&&canEd(e)?`<button type="button" class="btn pjred" id="tmdel">${ic('del')}Odstrániť</button>`:'<div></div>'}<div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="tmok">Uložiť</button></div></div></form>`);
  const f=document.getElementById('tmf');let half=e.half||'';
  const upd=()=>{const ty=(f.querySelector('[name=type]:checked')||{}).value;const ak=ty==='akcia';f.querySelector('.tmtx').hidden=!ak;
    if(f.to.value<f.from.value)f.to.value=f.from.value;const one=f.to.value===f.from.value;f.querySelector('.tmhf').hidden=!one;if(!one)half='';
    f.querySelectorAll('.tmqk button').forEach(b=>b.classList.toggle('on',b.dataset.f===f.from.value&&b.dataset.t===f.to.value));
    const n=f.from.value?days({from:f.from.value,to:f.to.value,half}):0;const ap=T(ty)[3]&&!M;const t=T(ty);
    const rg=f.from.value?range({from:f.from.value,to:f.to.value,half}):'';
    document.getElementById('tmInfo').innerHTML=`<i style="--tc:${t[2]}">${tic(ty)}</i><div><b>${ak?esc(f.text.value||'Firemná akcia'):esc(t[1])} · ${rg}</b><span>${ak?'Akciu uvidí celá firma.':n?`${fmtD(n)} ${dayW(n)} pracovného času`:'Vybraté dni nie sú pracovné.'}${ap?' · odošle sa ako žiadosť vedúcemu':''}</span></div>`;
    document.getElementById('tmok').textContent=ap&&(!id||e.st!=='ok'||['type','from','to'].some(k=>(k==='type'?ty:f[k].value)!==e[k])||half!==(e.half||''))?'Odoslať žiadosť':'Uložiť'};
  f.querySelectorAll('[name=type]').forEach(r=>r.onchange=()=>{upd();if(r.value==='akcia')f.text.focus()});f.text.oninput=upd;
  f.from.onchange=()=>{if(!f.to.value||f.to.value<f.from.value)f.to.value=f.from.value;upd()};f.to.onchange=upd;
  f.querySelectorAll('.tmqk button').forEach(b=>b.onclick=()=>{f.from.value=b.dataset.f;f.to.value=b.dataset.t;upd()});
  f.querySelectorAll('.tmhf button').forEach(b=>b.onclick=()=>{half=b.dataset.h;f.querySelectorAll('.tmhf button').forEach(x=>x.classList.toggle('on',x===b));upd()});upd();
  f.onsubmit=x=>{x.preventDefault();const ty=(f.querySelector('[name=type]:checked')||{}).value||'ine';let a=f.from.value,b=f.to.value||a;if(b<a)[a,b]=[b,a];
    if(ty==='akcia'&&!f.text.value.trim()){toast('Napíš názov akcie');f.text.focus();return}
    const o={...e,kind:'abs',type:ty,who:ty==='akcia'?'':who,from:a,to:b,half:a===b?half:'',note:f.note.value.trim(),text:ty==='akcia'?f.text.value.trim():''};
    if(!id)o.by=me().login;
    const changed=!id||['type','from','to','half','who'].some(k=>JSON.stringify(o[k])!==JSON.stringify(e[k]));
    if(T(ty)[3]){if(M)o.st=id&&e.st==='req'&&!changed?'req':'ok';else o.st=changed?'req':e.st}else delete o.st;
    closeModal();save(id||uid(),o);toast(o.st==='req'?'Žiadosť odoslaná':'Uložené')};
  const dl=document.getElementById('tmdel');if(dl)dl.onclick=()=>{closeModal();del(id);toast('Odstránené')};
}
function open(id){const e=S.items[id];if(!e)return;const t=T(e.type),n=days(e);
  modal(`<div class="tmo"><div class="tmoh" style="--tc:${t[2]}">${e.type==='akcia'?`<span class="tmsd big"></span>`:av(e.who,44)}<div><h2 data-notr>${esc(e.type==='akcia'?e.text||'Firemná akcia':nm(e.who))}</h2><span>${esc(t[1])}${e.st==='req'?' · <b class="tmrb">čaká na schválenie</b>':''}</span></div></div>
    <div class="tmok2"><div><span>Termín</span><b>${range(e)}</b></div>${e.type!=='akcia'?`<div><span>Pracovných dní</span><b>${fmtD(n)}</b></div>`:''}${e.note?`<div class="w"><span>Poznámka</span><b data-notr>${esc(e.note)}</b></div>`:''}<div><span>Zadal</span><b data-notr>${esc(e.byn||nm(e.by)||'')}</b></div>${e.okBy?`<div><span>Schválil</span><b data-notr>${esc(e.okBy)}</b></div>`:''}</div>
    <div class="mfoot"><div style="display:flex;gap:8px">${mng()&&e.st==='req'?`<button class="btn p" onclick="TIM.st('${id}','ok')">${ic('ok')}Schváliť</button><button class="btn" onclick="TIM.st('${id}','no')">Zamietnuť</button>`:''}</div><div style="display:flex;gap:8px">${canEd(e)?`<button class="btn" onclick="TIM.edit('${id}')">${ic('ed')}Upraviť</button>`:''}<button class="btn" onclick="closeModal()">Zavrieť</button></div></div></div>`)}

window.TIM={v(x){S.tmV=x;render()},nav(k){if(k===0)S.tmM=todayI().slice(0,8)+'01';else{const d=dOf(m0());d.setDate(1);d.setMonth(d.getMonth()+k);S.tmM=isoD(d).slice(0,8)+'01'}render()},
  add(d){form(null,d)},edit(id){form(id)},open,
  st(id,s){const e=S.items[id];if(!e||!mng())return;closeModal();save(id,{...e,st:s});toast(s==='ok'?'Schválené':'Zamietnuté')},
  pending:()=>mng()?all().filter(e=>e.st==='req').length:0};

// ---------- štýly ----------
const css=document.createElement('style');css.textContent=`
html body main#main:has(.pj.tm){max-width:none!important;padding-bottom:18px!important}
.tm{gap:12px}.tmi{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:-3px}
.tm .btn .tmi,.tmform .btn .tmi,.tmo .btn .tmi{margin-right:6px}.tm .btn.pjic .tmi{margin:0}
.tmhd{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.tmhd h1{margin:0}.tmsub{font-size:13px;color:var(--muted);margin-top:2px}.tmsp{flex:1}.tmnav{display:flex;gap:6px}
.tmseg{display:inline-flex;padding:3px;border-radius:10px;background:rgba(255,255,255,.04)}.tmseg button{border:0;background:none;color:var(--muted);font:inherit;font-size:13px;padding:6px 14px;border-radius:7px;cursor:pointer}.tmseg button.on{background:rgba(255,255,255,.09);color:var(--ink);font-weight:600}
.tmbody{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:14px;align-items:start}
.tmw{border-radius:16px;background:#131416;overflow:hidden;min-height:380px;display:flex;flex-direction:column}
.tmg{flex:1;display:grid;grid-template-columns:repeat(5,minmax(0,1fr)) repeat(2,minmax(0,.55fr));min-height:0}
.tmh{padding:10px 12px 8px;font-size:12px;color:var(--muted);font-weight:600;border-bottom:1px solid rgba(255,255,255,.06)}.tmh.we{color:#6a7078}
.tmd{position:relative;display:flex;flex-direction:column;gap:4px;min-width:0;min-height:0;padding:6px 6px 6px;border-right:1px solid rgba(255,255,255,.045);border-bottom:1px solid rgba(255,255,255,.045);cursor:cell;transition:background .12s}
.tmd:hover{background:rgba(255,255,255,.018)}.tmd:nth-child(7n){border-right:0}.tmd.we{background:rgba(255,255,255,.012)}.tmd.out{opacity:.35}.tmd.ho{background:repeating-linear-gradient(135deg,transparent 0 7px,rgba(255,255,255,.025) 7px 8px)}
.tmn{display:flex;align-items:center;gap:6px;font-size:12px;color:#8d939b;font-variant-numeric:tabular-nums;flex:none;min-width:0}.tmn span{font-weight:600}.tmn i{font-style:normal;font-size:10.5px;color:#c98a7e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tmd.td .tmn span{color:#1d170c;background:#d7b779;border-radius:6px;padding:0 6px}
.tml{display:flex;flex-direction:column;gap:3px;overflow-y:auto;overflow-x:hidden;min-height:0;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.1) transparent}
.tmc{flex:none;display:flex;align-items:center;gap:6px;width:100%;min-width:0;border:0;border-radius:6px;padding:2px 7px 2px 3px;font:inherit;font-size:12px;line-height:18px;text-align:left;cursor:pointer;color:#e3e5e8;background:color-mix(in srgb,var(--tc) 14%,#16181b);box-shadow:inset 2px 0 0 var(--tc)}
.tmc:hover{background:color-mix(in srgb,var(--tc) 22%,#16181b)}.tmc span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tmc em{font-style:normal;font-size:10.5px;color:color-mix(in srgb,var(--tc) 75%,#fff);flex:none}
.tmc.ak{padding-left:8px;font-weight:600;color:#efe3c8}.tmc.req{background:transparent;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tc) 55%,transparent);color:#b9bdc3}
.tmav{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;object-fit:cover;flex:none;background:#2a2d32;color:#c9ccd1;font-weight:600;letter-spacing:.02em}
.tmp{flex:1;display:grid;grid-auto-rows:minmax(34px,auto);overflow:auto;align-content:start}
.tmph{position:sticky;top:0;z-index:1;background:#131416;display:flex;flex-direction:column;align-items:center;padding:8px 0 6px;font-size:11px;color:var(--muted);border-bottom:1px solid rgba(255,255,255,.06)}.tmph b{font-size:12px;color:#c3c7cd;font-weight:600}.tmph span{font-size:10px}.tmph.we{color:#5f656d}.tmph.we b{color:#7a8088}.tmph.td b{color:#1d170c;background:#d7b779;border-radius:5px;padding:0 4px}.tmph.ho b{color:#c98a7e}
.tmpn{position:sticky;left:0;z-index:1;background:#131416;display:flex;align-items:center;gap:9px;padding:0 12px;font-size:13px;color:var(--ink);border-bottom:1px solid rgba(255,255,255,.04);min-width:0}.tmpn span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tmpk{display:flex;align-items:center;gap:8px;color:#d7b779;font-weight:600}
.tmpc{position:relative;border-bottom:1px solid rgba(255,255,255,.04);border-left:1px solid rgba(255,255,255,.03);display:flex;align-items:center}.tmpc.we{background:rgba(255,255,255,.02)}.tmpc.ho{background:rgba(201,138,126,.05)}.tmpc.td{background:rgba(215,183,121,.06)}
.tmpb{position:relative;width:100%;height:20px;border:0;padding:0;margin:0 -1px;cursor:pointer;background:color-mix(in srgb,var(--tc) 55%,#16181b);overflow:visible;text-align:left}
.tmpb.s{border-radius:6px 0 0 6px;margin-left:3px}.tmpb.e{border-radius:0 6px 6px 0;margin-right:3px}.tmpb.s.e{border-radius:6px}.tmpb.hf{height:10px}
.tmpb.req{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--tc) 40%,#16181b) 0 4px,transparent 4px 8px);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tc) 60%,transparent)}
.tmpb span{position:absolute;left:7px;top:0;line-height:20px;font-size:11.5px;font-weight:600;color:#1d170c;white-space:nowrap;pointer-events:none}
.tms{display:flex;flex-direction:column;gap:12px;overflow-y:auto;scrollbar-width:thin}
.tmsb{border-radius:16px;background:#131416;padding:14px 14px 10px}.tmsb h3{margin:0 0 8px;font-size:13px;font-weight:600;color:var(--ink);display:flex;align-items:center;gap:8px}.tmsb h3 i{font-style:normal;font-size:11px;color:#1d170c;background:#d7b779;border-radius:9px;padding:0 7px;line-height:17px}
.tmsr{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;padding:6px 4px;border-radius:9px;text-align:left;font:inherit;color:inherit;cursor:pointer}.tmsr:hover{background:rgba(255,255,255,.035)}
.tmsr>span:last-child{display:flex;flex-direction:column;min-width:0}.tmsr b{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tmsr small{font-size:11.5px;color:var(--muted)}
.tmsd{width:26px;height:26px;border-radius:8px;flex:none;background:color-mix(in srgb,var(--tc,#d7b779) 30%,#16181b);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tc,#d7b779) 60%,transparent)}.tmsd.big{width:44px;height:44px;border-radius:12px}
.tmrq{padding:2px 0 8px;border-bottom:1px solid rgba(255,255,255,.05);margin-bottom:4px}.tmrq:last-child{border:0;margin:0}.tmra{display:flex;gap:6px;padding-left:40px}
.tmem{margin:0 4px 6px;font-size:12.5px;color:var(--muted)}
.tmmy{display:flex;align-items:baseline;gap:8px;padding:0 4px 6px}.tmmy b{font-size:26px;font-weight:600;color:#efe3c8;font-variant-numeric:tabular-nums}.tmmy span{font-size:12.5px;color:var(--muted)}
.tmlg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:11.5px;color:var(--muted)}.tmlg span{display:inline-flex;align-items:center;gap:6px}.tmlg i{width:9px;height:9px;border-radius:3px;background:var(--tc)}.tmlg i.rq{background:none;box-shadow:inset 0 0 0 1px #8e949c}
.tmform [hidden]{display:none!important}.tmform .f{margin-bottom:14px}.tmform .f>label{display:block;font-size:12.5px;color:var(--muted);font-weight:500;margin-bottom:6px}
.tmf2{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
.tmch{display:flex;flex-wrap:wrap;gap:6px}.tmch label{cursor:pointer}.tmch input{position:absolute;opacity:0;pointer-events:none}
.tmch span{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:8px;border:1px solid rgba(255,255,255,.09);font-size:13px;color:var(--ink2);transition:background .12s,border-color .12s}.tmch span i{width:8px;height:8px;border-radius:50%}
.tmch label:hover span{border-color:rgba(255,255,255,.18)}.tmch input:checked+span{background:rgba(201,169,106,.13);border-color:rgba(201,169,106,.55);color:#efe3c8}.tmch input:focus-visible+span{outline:2px solid #c9a96a;outline-offset:1px}
.tmmeb{display:flex;align-items:center;gap:9px;font-size:14px}
.tmseg.sm button{padding:5px 12px}
.tminfo{font-size:12.5px;color:var(--muted);margin:-2px 0 6px;min-height:16px}
.tmo{min-width:min(460px,80vw)}.tmoh{display:flex;align-items:center;gap:14px;margin-bottom:16px}.tmoh h2{margin:0;font-size:20px}.tmoh>div>span{font-size:13px;color:color-mix(in srgb,var(--tc) 80%,#fff)}.tmrb{font-weight:500;color:#d9a978}
.tmok2{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;margin-bottom:18px}.tmok2>div{display:flex;flex-direction:column;gap:2px}.tmok2 .w{grid-column:1/-1}.tmok2 span{font-size:12px;color:var(--muted)}.tmok2 b{font-size:14px;font-weight:500}

.tmf3{width:min(560px,86vw)}.tmfh{display:flex;align-items:center;gap:12px;margin-bottom:18px}.tmfh h2{margin:0;font-size:19px}.tmfh span{font-size:13px;color:var(--muted)}
.tmtt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:16px}.tmtt label{cursor:pointer;min-width:0}.tmtt input{position:absolute;opacity:0;pointer-events:none}
.tmtt span{display:grid;grid-template-columns:30px minmax(0,1fr);grid-template-rows:auto auto;align-items:center;column-gap:9px;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.015);transition:background .12s,border-color .12s;min-height:46px;box-sizing:border-box}
.tmtt i{grid-row:1/3;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:color-mix(in srgb,var(--tc) 14%,transparent);color:color-mix(in srgb,var(--tc) 85%,#fff)}.tmtt i .tmi{width:17px;height:17px;margin:0}
.tmtt b{font-size:13px;font-weight:500;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tmtt small{font-size:10.5px;color:var(--muted)}.tmtt span:not(:has(small)) b{grid-row:1/3}
.tmtt label:hover span{border-color:rgba(255,255,255,.16)}.tmtt input:checked+span{border-color:color-mix(in srgb,var(--tc) 70%,transparent);background:color-mix(in srgb,var(--tc) 10%,#16181b)}.tmtt input:checked+span b{color:#f2f3f5;font-weight:600}.tmtt input:focus-visible+span{outline:2px solid #c9a96a;outline-offset:1px}
.tmdt{border-radius:12px;background:rgba(255,255,255,.025);padding:12px;margin-bottom:12px;display:flex;flex-direction:column;gap:10px}
.tmdr{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:10px}.tmdr label{display:flex;flex-direction:column;gap:5px}.tmdr label span{font-size:12px;color:var(--muted)}.tmdr input{width:100%;box-sizing:border-box}.tmarr{font-style:normal;color:var(--muted);padding-bottom:10px}
.tmqk{display:flex;flex-wrap:wrap;gap:6px}.tmqk button{border:1px solid rgba(255,255,255,.08);background:none;color:var(--ink2);font:inherit;font-size:12px;padding:4px 10px;border-radius:7px;cursor:pointer}.tmqk button:hover{border-color:rgba(255,255,255,.2)}.tmqk button.on{border-color:rgba(201,169,106,.6);color:#efe3c8;background:rgba(201,169,106,.1)}
.tmsum{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;border:1px dashed rgba(255,255,255,.1);margin:4px 0 4px}.tmsum i{width:34px;height:34px;border-radius:9px;flex:none;display:grid;place-items:center;background:color-mix(in srgb,var(--tc) 16%,transparent);color:color-mix(in srgb,var(--tc) 85%,#fff)}.tmsum i .tmi{width:18px;height:18px;margin:0}
.tmsum div{display:flex;flex-direction:column;gap:2px;min-width:0}.tmsum b{font-size:14px;font-weight:600}.tmsum span{font-size:12.5px;color:var(--muted)}
@media(max-width:600px){.tmtt{grid-template-columns:repeat(2,minmax(0,1fr))}.tmtt small{display:none}}
@media(max-width:1100px){.tmbody{grid-template-columns:1fr}.tms{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}}
@media(max-width:700px){.tmg{grid-template-columns:repeat(5,minmax(0,1fr)) repeat(2,minmax(0,.4fr))}.tmc em{display:none}.tmc{padding-right:4px}.tmc .tmav{display:none}.tmhd .tmsp{display:none}.tmp{grid-template-columns:120px repeat(31,28px)!important}}
`;document.head.appendChild(css);
})();
