/* LNStatik – Výroba: plán výroby (tabuľa z dielne)
   Tri týždne vedľa seba, riadky Po–Pi. Magnetky = položky (kind 'vyr'), pruhy = udalosti (kind 'vyrev').
   Pod tabuľou detail zvolenej položky: údaje projektu a podklady z výroby (priečinok 06_Výroba v OneDrive). */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const jsq=s=>String(s==null?'':s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
const p2=n=>String(n).padStart(2,'0');
const isoD=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const dOf=s=>new Date(s+'T12:00');
const addD=(s,n)=>{const d=dOf(s);d.setDate(d.getDate()+n);return isoD(d)};
const monday=s=>{const d=dOf(s);const w=(d.getDay()+6)%7;d.setDate(d.getDate()-w);return isoD(d)};
const todayI=()=>isoD(new Date());
const weekNo=s=>{const d=dOf(s);d.setDate(d.getDate()+3-(d.getDay()+6)%7);const y=new Date(d.getFullYear(),0,4,12);return 1+Math.round(((d-y)/864e5-3+(y.getDay()+6)%7)/7)};
const DN=['Pondelok','Utorok','Streda','Štvrtok','Piatok'],DA=['pondelok','utorok','stredu','štvrtok','piatok'],DS=['Po','Ut','St','Št','Pi'];
const MN=new Proxy([],{get:(t,k)=>/^\d+$/.test(k)?new Date(2026,+k,15).toLocaleString(window.LANG==='hu'?'hu-HU':'sk-SK',{month:'long'}):t[k]});
const dm=s=>{const d=dOf(s);return `${d.getDate()}. ${d.getMonth()+1}.`};
const auth=()=>window.AUTH&&AUTH.srv;
const canE=()=>!auth()||AUTH.admin||AUTH.can('vyr.edit');
const canF=k=>!auth()||AUTH.can(k);
const myMk=()=>!auth()||AUTH.admin?'all':((AUTH.me||{}).market||'sk');

// ---------- dni pracovného pokoja (SR) ----------
const HC={};
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return `${y}-${p2(mo)}-${p2(da)}`}
function hol(y){if(HC[y])return HC[y];const e=easter(y),m={};
  [['01-01','Deň vzniku SR'],['01-06','Zjavenie Pána'],['05-01','Sviatok práce'],['05-08','Deň víťazstva nad fašizmom'],['07-05','Cyril a Metod'],['08-29','Výročie SNP'],['09-15','Sedembolestná Panna Mária'],['11-01','Všetkých svätých'],['12-24','Štedrý deň'],['12-25','1. sviatok vianočný'],['12-26','2. sviatok vianočný']]
    .forEach(([d,n])=>{if(y===2026&&(d==='05-08'||d==='09-15'))return;m[`${y}-${d}`]=n});
  m[addD(e,-2)]='Veľký piatok';m[addD(e,1)]='Veľkonočný pondelok';return HC[y]=m}
const holOf=s=>hol(+s.slice(0,4))[s]||'';window.SKHOL=holOf;

// ---------- číselníky ----------
const TAGS=[['osb','OSB','#3E9B5E','#fff'],['laty','LATY','#E98A2E','#fff'],['zeriav','ŽERIAV','#E3CF2F','#3a3200'],['dosky','DOSKY','#F2E58C','#4a4000']];
const DEF_CREWS=[['Tectum','#C0392B'],['Tibi','#4F7FD8'],['T&B','#2E9C8F'],['Bugár','#8E5BC9'],['Rigó','#D0732E'],['Gyertyák','#B0466E'],['Hatoň','#5E8F2F'],['EGYV','#5B6B7F'],['BSH','#A8862F'],['Vlastná doprava','#8E9399']].map(([n,c])=>({n,c}));
const crews=()=>{const c=(S.items.tsettings||{}).vyrCrews;return c&&c.length?c:DEF_CREWS};
const DEF_TRANS=['Tectum','Vlastná doprava'];const trans=()=>{const t=(S.items.tsettings||{}).vyrTrans;return t&&t.length?t:DEF_TRANS};
const mcrews=()=>crews().filter(c=>!trans().includes(c.n)||c.n==='Tectum');
const crewC=n=>(crews().find(c=>c.n===n)||{}).c||'#8E9399';
const ET=[['dovolenka','Dovolenka','#6FA3D8'],['servis','Servis stroja','#C0392B'],['montaz','Montáž','#4FB57F'],['sviatok','Voľno / sviatok','#8E9399'],['ine','Iné','#B07CD8']];
const etC=t=>(ET.find(x=>x[0]===t)||ET[4])[2];

// ---------- dáta ----------
const all=k=>Object.entries(S.items).filter(([,v])=>v&&v.kind===k).map(([id,v])=>({...v,id}));
const mkOk=v=>{const m=myMk();return m==='all'||(v.mk==='hu'?'hu':'sk')===m};
const cards=()=>all('vyr').filter(mkOk);
const evs=()=>all('vyrev');
const projs=()=>(typeof pList==='function'?pList():[]);
const U=()=>(window.PJ&&PJ.util)||{};
const pName=p=>{if(!p)return '';const f=U().fname?U().fname(p):(p.title||'');const no=String(p.no||'');return (f.startsWith(no)?f.slice(no.length):f).replace(/^[\s_\-–]+/,'').replace(/_/g,' ')||p.title||''};
const pArea=p=>{if(!p)return '';const r=(p.roof||{}).plocha;if(r)return r;for(const c of p.cards||[])for(const x of c.rows||[])if(/plocha/i.test(x.l)&&x.v)return x.v;return ''};
const num=v=>{const n=parseFloat(String(v||'').replace(',','.'));return isNaN(n)?0:n};
const fmtN=n=>Math.round(n).toLocaleString('sk-SK');

// ---------- ikony ----------
const IC={l:'<path d="M15 6l-6 6 6 6"/>',r:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',ed:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',del:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  dir:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',up:'<path d="M12 16V5M7 10l5-5 5 5M5 19h14"/>',
  ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',prn:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>',srch:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',clk:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',eur:'<path d="M17 6.5A6.5 6.5 0 1 0 17 17.5M4 10.5h9M4 13.5h9"/>',ev:'<path d="M6 3v18M18 3v18"/><path d="M6 8h12M6 16h12"/>',box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'};
const ic=(k,c)=>`<svg class="vyi ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;

// ---------- stav ----------
const autoN=()=>innerWidth>=1240?3:innerWidth>=820?2:1;
const nW=()=>{const a=autoN();return S.vyN?Math.min(S.vyN,a):a};
let LASTN=autoN();
addEventListener('resize',()=>{const n=autoN();if(n!==LASTN){LASTN=n;if(S.view==='vyroba')render()}else vyFit()});
let VYH=Math.max(320,innerHeight-270);
const isM=()=>S.vyMode==='m';const mon0=()=>S.vyM||todayI().slice(0,8)+'01';
const mLab=(ml)=>{if(isM()){const d=dOf(mon0());ml=`${MN[d.getMonth()]} ${d.getFullYear()}`}return ml.charAt(0).toUpperCase()+ml.slice(1)};
function soft(){const w=document.querySelector('#main .vyw'),sub=document.querySelector('#main .vysub');if(!w||!sub||document.querySelector('#main .vymo'))return render();
  w.innerHTML=board();const last=addD(S.vyW,7*nW()-3),m1=dOf(S.vyW),m2=dOf(last);const ml=m1.getMonth()===m2.getMonth()?`${MN[m1.getMonth()]} ${m1.getFullYear()}`:`${MN[m1.getMonth()]} – ${MN[m2.getMonth()]} ${m2.getFullYear()}`;sub.textContent=mLab(ml);vyFit()}
function vyFit(){const w=document.querySelector('#main .vyw');if(!w)return;const pj=w.closest('.pj.vy');
  const top=w.getBoundingClientRect().top;let below=0;let el=w.closest('.vyprint').nextElementSibling;
  while(el){if(!el.classList.contains('vymo'))below+=el.offsetHeight+14;el=el.nextElementSibling}
  const mb=parseFloat(getComputedStyle(document.getElementById('main')).paddingBottom)||0;
  VYH=Math.round(Math.max(innerWidth<700?420:320,innerHeight-top-below-Math.min(mb,24)-6));if(w.style.height!==VYH+'px')w.style.height=VYH+'px';
  // poistka: ak by stránka aj tak pretiekla (zalomený riadok, písmo), tabuľu o rozdiel zmenším
  const lastE=[...pj.children].filter(x=>!x.classList.contains('vymo')).pop();const over=lastE?Math.ceil(lastE.getBoundingClientRect().bottom+8-innerHeight):0;if(over>0&&VYH>(innerWidth<700?420:320)){VYH=Math.max(innerWidth<700?420:320,VYH-over-2);w.style.height=VYH+'px'}
  const d=w.querySelector('.vyd');const rh=d?d.offsetHeight:200;w.classList.toggle('vyd1',rh<150);w.classList.toggle('vyd2',rh<104);w.classList.toggle('vyd3',rh<70)}
(function obs(){const m=document.getElementById('main');if(!m)return setTimeout(obs,200);new MutationObserver(()=>{if(S.view==='vyroba')requestAnimationFrame(vyFit)}).observe(m,{childList:true});let rw=0;if(window.ResizeObserver)new ResizeObserver(en=>{const w=Math.round(en[0].contentRect.width);if(w===rw)return;rw=w;if(S.view==='vyroba')requestAnimationFrame(vyFit)}).observe(m)})();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(S.view==='vyroba')vyFit()});

// ---------- stav projektu: odsúhlasenie a platba (číta sa z fáz a výstupov projektu) ----------
function pStat(p){if(!p||!U().phasesOf)return {appr:null,paid:null};const P=U().phasesOf(p)||[];const ci=Math.max(0,P.findIndex(x=>x.id===p.phase));const D=p.done||{};
  const chk=(reOut,rePh)=>{for(let k=0;k<P.length;k++){const j=(P[k].out||[]).findIndex(o=>reOut.test(o));if(j>=0)return ci>k||!!(D[P[k].id]||{})[j]}
    const k=P.findIndex(x=>rePh.test(x.n||'')||rePh.test(x.id||''));return k<0?null:ci>k};
  const fin=p.status==='odovzdana'||p.status==='fakturovana';
  return {appr:fin?true:chk(/odsúhlasen[éaý]|schválen/i,/odsúhlas|^ods$/i),paid:p.status==='fakturovana'?true:chk(/uhraden|zaplaten/i,/zálo|^zal$|platb/i)}}
const stOf=v=>pStat(v&&v.pid&&S.items[v.pid]);

// ---------- filter, späť, klávesy ----------
const nk=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const match=v=>!!v&&(!S.vyCrew||v.crew===S.vyCrew)&&(!S.vyQ||nk([v.title,v.place,v.no,v.client,v.crew,v.trans,v.note].join(' ')).includes(nk(S.vyQ)));
function utoast(msg,undo){document.querySelectorAll('.vyto').forEach(x=>x.remove());const t=document.createElement('div');t.className='toast vyto';t.innerHTML=`<span>${esc(msg)}</span>${undo?'<button>Späť</button>':''}`;
  if(undo)t.querySelector('button').onclick=()=>{undo();t.remove()};document.body.appendChild(t);setTimeout(()=>t.remove(),5200)}
function moveTo(id,d,how){const v=S.items[id];if(!v||v.kind!=='vyr'||(v.date||'')===d)return;const prev=JSON.parse(JSON.stringify(v));const o={...v,date:d};if(d)o.month=d.slice(0,7);save(id,o);
  utoast(d?`Presunuté na ${DA[(dOf(d).getDay()+6)%7]} ${fd(d)}`:'Presunuté do zásobníka',()=>{save(id,prev);if(prev.date&&(prev.date<S.vyW||prev.date>=addD(S.vyW,7*nW()))){S.vyW=monday(prev.date);render()}})}
addEventListener('keydown',e=>{if(S.view!=='vyroba'||!S.vySel||document.getElementById('mroot'))return;const t=e.target;if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;
  const v=S.items[S.vySel];if(!v)return;
  if(e.key==='Escape'){VY.sel('');e.preventDefault()}
  else if(!canE())return;
  else if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&v.date){VY.shift(S.vySel,(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?5:1));e.preventDefault()}
  else if(e.key==='Enter'){VY.edit(S.vySel);e.preventDefault()}
  else if(e.key==='d'||e.key==='D'){VY.done(S.vySel);e.preventDefault()}});

// ---------- magnetka ----------
function card(v){const sel=S.vySel===v.id,cc=crewC(v.crew);
  const tg=(v.tags||[]).map(t=>{const x=TAGS.find(a=>a[0]===t);return x?`<i class="vyt" style="background:${x[2]};color:${x[3]}">${x[1]}</i>`:''}).join('');
  const meta=[v.area?`<span>${esc(v.area)} m²</span>`:'',v.laths?`<span>Laty ${esc(v.laths)} m</span>`:''].filter(Boolean).join('');
  const ps=stOf(v),late=v.date&&v.date<todayI()&&!v.done,dim=(S.vyQ||S.vyCrew)&&!match(v);
  return `<div class="vyk${v.done?' dn':''}${sel?' on':''}${late?' late':''}${dim?' dim':''}" data-id="${v.id}" style="--cc:${cc}" ondblclick="event.stopPropagation()" ${canE()?`draggable="true" ondragstart="VY.ds(event,'${v.id}')" ondragend="VY.de()"`:''} onclick="VY.sel('${v.id}')" tabindex="0" onkeydown="if(event.key==='Enter')VY.sel('${v.id}')">
    <div class="vyk1"><b data-notr>${esc(v.title||'(bez názvu)')}</b>${late?`<span class="vylate" title="Termín expedície prešiel a nie je označené ako expedované">mešká</span>`:''}${v.done?`<span class="vyok" title="Expedované">${ic('ok')}</span>`:''}</div>
    ${v.place||v.no?`<div class="vyk2" data-notr>${esc([v.place,v.no].filter(Boolean).join(' · '))}</div>`:''}
    ${meta?`<div class="vyk3">${meta}</div>`:''}
    ${ps.appr===false||ps.paid===false||(v.pid&&!S.items[v.pid])?`<div class="vyk5">${ps.appr===false?`<span class="vyst w" title="Projekt ešte nie je odsúhlasený investorom">${ic('clk')}čaká na odsúhlasenie</span>`:''}${ps.paid===false?`<span class="vyst b" title="Záloha zatiaľ nie je uhradená">${ic('eur')}nezaplatené</span>`:''}${v.pid&&!S.items[v.pid]&&auth()&&!AUTH.can('zk.view')?'':v.pid&&!S.items[v.pid]?`<span class="vyst">projekt chýba</span>`:''}</div>`:''}
    ${tg||v.crew||v.trans?`<div class="vyk4">${tg}${v.crew||v.trans?`<em data-notr>${esc([v.crew,v.trans&&v.trans!==v.crew?'doprava '+v.trans:''].filter(Boolean).join(' · '))}</em>`:''}</div>`:''}
  </div>`}

// ---------- tabuľa ----------
function lanes(list){const L=[];list.sort((a,b)=>a.s-b.s||b.e-a.e).forEach(e=>{let i=L.findIndex(end=>end<e.s);if(i<0){i=L.length;L.push(0)}L[i]=e.e;e.ln=i});return Math.max(1,L.length)}
function board(){if(isM())return mboard();const n=nW(),W0=S.vyW,T=todayI(),C=cards(),E=evs();
  const weeks=Array.from({length:n},(_,k)=>addD(W0,7*k));
  const W=weeks.map(w=>{const days=[0,1,2,3,4].map(i=>addD(w,i));
    const ev=E.filter(e=>e.from&&(e.to||e.from)>=days[0]&&e.from<=days[4]).map(e=>{const s=Math.max(0,days.findIndex(d=>d>=e.from));let x=days.length-1;while(x>0&&days[x]>(e.to||e.from))x--;return {e,s:e.from<days[0]?0:s,e2:x,e:x,ev:e}}).map(o=>({ev:o.ev,s:o.s,e:o.e2}));
    const ln=lanes(ev);const area=days.reduce((s,d)=>s+C.filter(c=>c.date===d).reduce((a,c)=>a+num(c.area),0),0);
    return {w,days,ev,ln,area}});
  const cols=['44px',...W.map(x=>`minmax(0,1fr) ${Array(x.ln).fill(x.ev.length?'18px':'6px').join(' ')}`)].join(' ');const cap=num((S.items.tsettings||{}).vyrCap);
  let h=`<div class="vyg" style="grid-template-columns:${cols}">`;
  h+=`<div class="vyhc" style="grid-row:1;grid-column:1"></div>`;
  let col=2;const start=[];
  W.forEach((x,k)=>{start.push(col);const cur=x.days.includes(T)||(T>=x.w&&T<addD(x.w,7));
    h+=`<div class="vywh${cur?' cur':''}" style="grid-row:1;grid-column:${col}/span ${1+x.ln}"><b>${weekNo(x.w)}. týždeň</b><span>${dm(x.days[0])} – ${dm(x.days[4])}</span>${x.area||cap?`<em>${fmtN(x.area)}${cap?` / ${fmtN(cap)}`:''} m²</em>`:''}${cap?`<i class="vycap${x.area>cap?' over':x.area>cap*.85?' hi':''}"><i style="width:${Math.min(100,Math.round(x.area/cap*100))}%"></i></i>`:''}</div>`;col+=1+x.ln});
  [0,1,2,3,4].forEach(i=>{const td=W.some(x=>x.days[i]===T);
    h+=`<div class="vydl${td?' td':''}" style="grid-row:${i+2};grid-column:1" title="${DN[i]}"><b>${DS[i]}</b></div>`;
    W.forEach((x,k)=>{const d=x.days[i],ho=holOf(d),list=C.filter(c=>c.date===d).sort((a,b)=>(a.ord||0)-(b.ord||0)||String(a.title).localeCompare(String(b.title),'sk'));
      h+=`<div class="vyd${d===T?' td':''}${ho?' ho':''}${d<T?' past':''}" style="grid-row:${i+2};grid-column:${start[k]}" data-d="${d}" data-lbl="Pustiť na ${DS[i]} ${dm(d)}" ${canE()?`ondblclick="if(event.target===this)VY.add('${d}')" ondragover="VY.dov(event,this)" ondragleave="this.classList.remove('ov')" ondrop="VY.drop(event,'${d}')"`:''}>
        ${ho?`<i class="vyho">Štátny sviatok</i>`:''}<div class="vydh"><span>${DS[i]} ${dm(d)}</span>${canE()?`<button class="vyadd" title="Pridať položku na ${dm(d)}" onclick="VY.add('${d}')">${ic('plus')}</button>`:''}</div>
        ${ho&&!list.length?`<div class="vyhon">${esc(ho)}</div>`:''}${list.map(card).join('')}${list.length>1?`<div class="vysum">${fmtN(list.reduce((a,c)=>a+num(c.area),0))} m²</div>`:''}</div>`});
  });
  W.forEach((x,k)=>{x.ev.forEach(o=>{const e=o.ev;const c=e.color||etC(e.type);
    h+=`<button class="vyev" style="grid-row:${o.s+2}/${o.e+3};grid-column:${start[k]+1+o.ln};--ec:${c}" title="${esc(e.text)} · ${dm(e.from)}${e.to&&e.to!==e.from?' – '+dm(e.to):''}" onclick="VY.evEdit('${e.id}')"><span data-notr>${esc(e.text)}</span></button>`});
    for(let l=0;l<x.ln;l++)h+=`<div class="vyln" style="grid-row:2/7;grid-column:${start[k]+1+l}"></div>`});
  const empty=!C.some(c=>c.date&&c.date>=W[0].days[0]&&c.date<=W[W.length-1].days[4]);
  return h+'</div>'+(empty?`<div class="vyempty"><div>${ic('truck')}<b>Na tieto týždne zatiaľ nič nie je naplánované</b><span>${canE()?'Pridaj položku tlačidlom vpravo hore, dvojklikom do dňa, alebo ju pretiahni zo zásobníka.':'Výroba ešte nenaplánovala žiadnu expedíciu.'}</span>${canE()?`<button class="btn sm p" onclick="VY.add('')">${ic('plus')}Položka</button>`:''}</div></div>`:'')}


function mboard(){const m0=mon0(),T=todayI(),C=cards(),E=evs(),mm=m0.slice(0,7);
  const ld=(()=>{const d=dOf(m0);d.setMonth(d.getMonth()+1,0);return isoD(d)})();const rows=[];for(let w=monday(m0);w<=ld;w=addD(w,7))if(addD(w,4)>=m0)rows.push(w);
  let h=`<div class="vyg vym" style="grid-template-rows:auto repeat(${rows.length},minmax(0,1fr))"><div class="vyhc" style="grid-row:1;grid-column:1"></div>`;
  DS.forEach((d,i)=>h+=`<div class="vywh vymh" style="grid-row:1;grid-column:${i+2}"><b>${DN[i]}</b></div>`);
  rows.forEach((w,r)=>{const cur=T>=w&&T<addD(w,7);h+=`<div class="vydl vymw${cur?' td':''}" style="grid-row:${r+2};grid-column:1" title="${weekNo(w)}. týždeň"><b>${weekNo(w)}</b></div>`;
    [0,1,2,3,4].forEach(i=>{const d=addD(w,i),ho=holOf(d),out=d.slice(0,7)!==mm,list=C.filter(c=>c.date===d).sort((a,b)=>(a.ord||0)-(b.ord||0)||String(a.title).localeCompare(String(b.title),'sk'));
      const ev=E.filter(e=>e.from&&e.from<=d&&(e.to||e.from)>=d);
      h+=`<div class="vyd vymd${d===T?' td':''}${ho?' ho':''}${d<T?' past':''}${out?' out':''}" style="grid-row:${r+2};grid-column:${i+2}" data-d="${d}" ${canE()?`ondblclick="if(event.target===this||event.target.classList.contains('vymn'))VY.add('${d}')" ondragover="VY.dov(event,this)" ondragleave="this.classList.remove('ov')" ondrop="VY.drop(event,'${d}')"`:''}>
        <div class="vymn"><span>${+d.slice(8)}.${out?` ${+d.slice(5,7)}.`:''}</span>${ho?`<i class="vyho" title="${esc(ho)}">sviatok</i>`:''}${list.length>1?`<em>${fmtN(list.reduce((a,c)=>a+num(c.area),0))} m²</em>`:''}</div>
        ${ev.map(e=>`<button class="vymev" style="--ec:${e.color||etC(e.type)}" onclick="VY.evEdit('${e.id}')" title="${esc(e.text)}"><span data-notr>${esc(e.text)}</span></button>`).join('')}${list.map(card).join('')}</div>`})});
  return h+'</div>'}
function ghosts(){if(!U().stepOf)return [];const has=new Set(all('vyr').map(v=>v.pid).filter(Boolean));return projs().filter(p=>!U().isCP(p)&&p.tpl&&!has.has(p.id)&&U().stageOf(p)!=='done'&&U().stageOf(p)!=='sleep'&&[1,2].includes(U().stepOf(p))&&mkOk(p)).sort((a,b)=>String(b.no).localeCompare(String(a.no)))}
function backlog(){const L=cards().filter(c=>!c.date).sort((a,b)=>String(a.month||'9999').localeCompare(String(b.month||'9999'))||String(a.title).localeCompare(String(b.title),'sk'));
  const g={};L.forEach(c=>{const k=c.month||'';(g[k]=g[k]||[]).push(c)});
  const mlab=k=>{if(!k)return 'Bez termínu';const [y,m]=k.split('-');return `${MN[+m-1]} ${y}`};
  return `<section class="vybl vybar" ${canE()?`ondragover="VY.dov(event,this)" ondragleave="this.classList.remove('ov')" ondrop="VY.drop(event,'')"`:''}>
    <div class="vybt">${ic('box')}<b>Zásobník</b>${L.length?`<small>${L.length}</small>`:''}</div>
    <div class="vybs">${ghosts().map(p=>`<button class="vygh" title="Pripravuje sa – klikni a naplánuj" onclick="VY.addP('${p.id}')"><b data-notr>${esc(pName(p)||p.no)}</b><small>${esc(p.no||'')} · ${U().stepOf(p)===1?'odsúhlasenie':'zákazka'}</small></button>`).join('')}${L.length?Object.keys(g).map(k=>`<span class="vybml">${esc(mlab(k))}</span>${g[k].map(card).join('')}`).join(''):(ghosts().length?'':`<span class="vyem">${canE()?'Sem pretiahni položku, ktorá ešte nemá deň expedície.':'Žiadne položky bez dňa expedície.'}</span>`)}</div>
    ${canE()?`<button class="vytadd" title="Pridať zákazku do zásobníka" onclick="VY.add('')">${ic('plus')}</button>`:''}<span class="vytdec" aria-hidden="true"><i class="mk b"></i><i class="mk r"></i><i class="sp"></i></span>
  </section>`}

// ---------- detail ----------
function detail(){const v0=S.vySel&&S.items[S.vySel];
  if(!v0||v0.kind!=='vyr')return '';
  const v={...v0,id:S.vySel},p=v.pid&&S.items[v.pid]?{...S.items[v.pid],id:v.pid}:null;
  const cell=(l,x)=>`<div class="pdc"><span>${l}</span><b>${x||'<i class="pvdim">—</i>'}</b></div>`;
  const d=v.date?`${DS[(dOf(v.date).getDay()+6)%7]||''} ${fd(v.date)} <small class="vysm">· ${weekNo(v.date)}. týž.</small>`:(v.month?`Zásobník · ${MN[+v.month.slice(5)-1]} ${v.month.slice(0,4)}`:'Zásobník');
  const r=(p&&p.rep)||{};const tg=(v.tags||[]).map(t=>(TAGS.find(a=>a[0]===t)||[])[1]).filter(Boolean).join(', ');
  const st=p&&U().stateOf?U().stateOf(p):null;
  const pc=(p&&p.cards||[]).map(c=>({t:c.title,rows:(c.rows||[]).filter(x=>x.l&&x.v)})).filter(c=>c.rows.length);
  if(canF('files.view')&&p)setTimeout(()=>docs(v.pid,S.vyDir||''),0);
  return `<section class="vydt" id="vyDet">
    <div class="vydh2"><span class="vycb" style="--cc:${crewC(v.crew)}"></span><div class="vydt1"><div class="vydno">${esc(v.no||(p&&p.no)||'')}</div><h2 data-notr>${esc(v.title||'(bez názvu)')}</h2></div><span class="vysp"></span>
      ${canE()?`<button class="btn sm${v.done?' vydone':''}" onclick="VY.done('${v.id}')">${ic('ok')}${v.done?'Expedované':'Označiť ako expedované'}</button><button class="btn sm" onclick="VY.edit('${v.id}')">${ic('ed')}Upraviť</button>`:''}
      ${p?`<button class="btn sm" onclick="VY.openP('${v.pid}')">${ic('ext')}Otvoriť projekt</button>`:''}
      <button class="vyx" title="Zavrieť" onclick="VY.sel('')">×</button></div>
    <div class="pdtb">${cell('Expedícia',d)}${cell('Doprava',v.trans?`<span data-notr>${esc(v.trans)}</span>`:'')}${cell('Montáž',v.crew?`<span class="vycr" style="--cc:${crewC(v.crew)}" data-notr>${esc(v.crew)}</span>`:'')}${cell('Plocha',v.area?esc(v.area)+' m²':'')}${cell('Laty',v.laths?esc(v.laths)+' m':'')}${cell('Materiál',esc(tg))}
      ${cell('Objednávateľ',`<span data-notr>${esc((p&&p.client)||v.client||'')}</span>`)}${cell('Miesto',`<span data-notr>${esc((p&&p.place)||v.place||'')}</span>`)}${cell('Obchodný zástupca',`<span data-notr>${esc(r.name||'')}</span>`)}${cell('Termín projektu',p&&p.deadline?fd(p.deadline):'')}${cell('Fáza projektu',st?esc(st.n):'')}${(()=>{const ps=pStat(p);const b=(x,ok,no)=>x===null?'<i class="pvdim">neevidované</i>':x?`<span class="vyok2">${ic('ok')}${ok}</span>`:`<span class="vyno">${no}</span>`;return cell('Odsúhlasenie',b(ps.appr,'Odsúhlasené','Čaká na odsúhlasenie'))+cell('Platba',b(ps.paid,'Záloha uhradená','Nezaplatené'))})()}</div>
    ${canE()?`<div class="vymv"><span>Posunúť expedíciu</span>${v.date?`<button class="btn sm" onclick="VY.shift('${v.id}',-5)">− týždeň</button><button class="btn sm" onclick="VY.shift('${v.id}',-1)">− deň</button><button class="btn sm" onclick="VY.shift('${v.id}',1)">+ deň</button><button class="btn sm" onclick="VY.shift('${v.id}',5)">+ týždeň</button>`:''}<label class="btn sm vycal">${ic('cal')}Na dátum<input type="date" value="${esc(v.date||'')}" onchange="if(this.value){const o={...S.items['${v.id}'],date:this.value,month:this.value.slice(0,7)};S.vyW=monday(this.value);save('${v.id}',o)}"></label>${v.date?`<button class="btn sm" onclick="VY.drop({preventDefault(){},dataTransfer:{getData:()=>'${v.id}'}},'')">Do zásobníka</button>`:''}</div>`:''}
    ${v.note?`<div class="vynote">${esc(v.note).replace(/\n/g,'<br>')}</div>`:''}
    <div class="vydcols">
      <div class="vydm"><div class="vysh"><h3>${ic('dir')}Podklady z výroby <small id="vyDirLbl"></small></h3></div>
        ${!p?`<p class="vyem">${v.pid?'Projekt nie je dostupný – nemáš k nemu prístup alebo bol zmazaný.':'Položka nie je prepojená s projektom.'}${canE()?` <button class="hlink" onclick="VY.edit('${v.id}')">Prepojiť s projektom</button>`:''}</p>`:canF('files.view')?`<div id="vyFs"><p class="dim">Načítavam…</p></div>`:'<p class="vyem">Na prezeranie súborov nemáš oprávnenie.</p>'}
      </div>
      ${pc.length?`<div class="vyds">${pc.map(c=>`<div class="vykv"><h4 data-notr>${esc(c.t)}</h4>${c.rows.map(x=>`<div><span>${esc(x.l)}</span><b data-notr>${esc(x.v)}</b></div>`).join('')}</div>`).join('')}</div>`:''}
    </div>
  </section>`}

const FC={};
async function docsDir(pid,dir){const box=document.getElementById('vyFs');const p=S.items[pid];if(!box||!p)return;
  if(!(typeof pFs==='function'&&pFs())){box.innerHTML='<p class="vyem">OneDrive nie je pripojený.</p>';return}
  const key=pid+'|'+dir;if(FC[key])box.innerHTML=FC[key];
  const root=pFolder(p);
  try{let vd=S.vyRoot&&S.vyRoot[pid];
    if(vd===undefined){const it=await AUTH.listDir(root);if(!it){box.innerHTML='<p class="vyem">Priečinok projektu ešte neexistuje.</p>';return}
      const f=it.find(x=>x.folder&&/v[ýy]rob/i.test(x.name));vd=f?f.name:'';S.vyRoot=S.vyRoot||{};S.vyRoot[pid]=vd}
    const base=root+(vd?'/'+vd:'')+(dir?'/'+dir:'');const it=await AUTH.listDir(base)||[];
    if(!document.getElementById('vyFs')||S.vySelP!==pid)return;
    const dirs=it.filter(x=>x.folder).sort((a,b)=>a.name.localeCompare(b.name,'sk')),files=it.filter(x=>x.file).sort((a,b)=>a.name.localeCompare(b.name,'sk'));
    const crumbs=['',...(dir?dir.split('/'):[])],up=dir.split('/').slice(0,-1).join('/');
    const sz=b=>b>1048576?(b/1048576).toFixed(1).replace('.',',')+' MB':b>1024?Math.round(b/1024)+' kB':'';
    const html=`<div class="pjbc">${crumbs.map((c,k)=>{const path=crumbs.slice(1,k+1).join('/');return `<button onclick="VY.docs('${pid}','${jsq(esc(path))}')">${k?esc(c):esc(vd||p.no)}</button>`}).join('<i>›</i>')}
      <span class="pjsp"></span>${canF('files.upload')?`<label class="btn sm">${ic('up')}Nahrať<input type="file" multiple hidden onchange="VY.upload('${pid}',this.files);this.value=''"></label>`:''}</div>
      ${!vd&&!dir?`<p class="vyem vywarn">V projekte nie je priečinok výroby (06_Výroba) – zobrazujem celý priečinok projektu.</p>`:''}
      <div class="pjfl">${dir?`<button class="pjfi d" onclick="VY.docs('${pid}','${jsq(esc(up))}')"><svg viewBox="0 0 24 24">${IC.l}</svg><span>..</span></button>`:''}
      ${dirs.map(x=>`<button class="pjfi d" onclick="VY.docs('${pid}','${jsq(esc((dir?dir+'/':'')+x.name))}')"><svg viewBox="0 0 24 24">${IC.dir}</svg><span>${esc(x.name)}</span></button>`).join('')}
      ${files.map(x=>`<a class="pjfi" ${x.webUrl?`href="${esc(x.webUrl)}" target="_blank" rel="noopener"`:`href="#" onclick="event.preventDefault();AUTH.openFile('${jsq(esc(base))}/${jsq(esc(x.name))}')"`}><svg viewBox="0 0 24 24">${IC.file}</svg><span>${esc(x.name)}</span><small>${[sz(x.size||0),x.lastModifiedDateTime?fd(String(x.lastModifiedDateTime).slice(0,10)):''].filter(Boolean).join(' · ')}</small></a>`).join('')}
      ${!dirs.length&&!files.length?'<p class="vyem">Priečinok je zatiaľ prázdny.</p>':''}</div>`;
    FC[key]=html;const b2=document.getElementById('vyFs');if(b2)b2.innerHTML=html;S.vyDir=dir;
    const l=document.getElementById('vyDirLbl');if(l)l.textContent=dir?'/ '+dir:'';
  }catch(e){console.warn(e);const b2=document.getElementById('vyFs');if(b2)b2.innerHTML='<p class="vyem">Súbory sa nepodarilo načítať.</p>'}}
// ---------- podklady z výroby: pevné skupiny = podpriečinky v 06_Výroba ----------
const SL=[
  ['laser','Laser / CNC','Výroba','01_Laser',/laser|cnc|\.(dxf|bvx|btl|nc|bvn)$/i,'<path d="M4 20l7-7M13 11l7-7M14 4h6v6"/><circle cx="12" cy="12" r="1.5"/>'],
  ['vyk','Výrobné výkresy','Výroba','02_Výrobné výkresy',/v[ýy]rob|gy[áa]rt|produkc/i,'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>'],
  ['mon','Montážne výkresy','Montáž','03_Montážne výkresy',/mont[áa][žz]|szerel|tet[őo]rajz|kladac|kladač/i,'<path d="M3 20h18M5 20V10l7-5 7 5v10"/><path d="M9 20v-6h6v6"/>'],
  ['ifc','3D model (IFC)','Výroba · prehliadač','04_3D model',/\.ifc$|\b3d\b/i,'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>'],
  ['sks','Spojovací materiál','Sklad · výdaj','05_Spojovací materiál – sklad',/sklad|rakt[áa]r|^sm[-_ ]/i,'<path d="M3 9l9-5 9 5v11H3z"/><path d="M8 20v-6h8v6"/>'],
  ['skm','Spojovací materiál','Montáž · výpis a výkres','06_Spojovací materiál – montáž',/spojov|k[öo]t[őo]elem|kotv|spoj/i,'<circle cx="12" cy="6" r="2.5"/><path d="M12 8.5V21M9 12h6M9 15.5h6"/>'],
  ['m3d','3D model','Montáž · prehliadač','07_3D pre montáž',/3d.*mont|mont.*3d|viewer/i,'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><circle cx="12" cy="12" r="2.5"/>'],
  ['odv','Väzníky a rezivo','Odvoz · zoznam','08_Odvoz – väzníky a rezivo',/odvoz|v[äa]zn|rez[ií]v|truss|trus|sz[áa]ll|f[űu]r[ée]sz/i,'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>']];
const SLP=['laser','m3d','ifc','sks','skm','odv','mon','vyk'];// poradie pri hádaní
const slOf=k=>SL.find(x=>x[0]===k);
const guess=n=>{for(const k of SLP){if(slOf(k)[4].test(n))return k}return ''};
const fsz=b=>b>1048576?(b/1048576).toFixed(1).replace('.',',')+' MB':b>1024?Math.round(b/1024)+' kB':'';
const VD={};// pid -> {base,map:{slot:folderName},lists:{slot:[...]},loose:[],other:[]}
async function vdRoot(pid){const p=S.items[pid];const root=pFolder(p);let vd=S.vyRoot&&S.vyRoot[pid];
  if(vd===undefined){const it=await AUTH.listDir(root);if(!it)return null;const f=it.find(x=>x.folder&&/v[ýy]rob/i.test(x.name));vd=f?f.name:'';S.vyRoot=S.vyRoot||{};S.vyRoot[pid]=vd}
  return root+(vd?'/'+vd:'')}
async function docs(pid,dir){if(dir)return docsDir(pid,dir);const box=document.getElementById('vyFs');const p=S.items[pid];if(!box||!p)return;S.vyDir='';
  if(!(typeof pFs==='function'&&pFs())){box.innerHTML='<p class="vyem">OneDrive nie je pripojený.</p>';return}
  if(VD[pid])drawDocs(pid);
  try{const base=await vdRoot(pid);if(base===null){box.innerHTML='<p class="vyem">Priečinok projektu ešte neexistuje.</p>';return}
    const it=await AUTH.listDir(base)||[];const map={},other=[];
    it.filter(x=>x.folder).forEach(x=>{const m=/^0?(\d)_/.exec(x.name);let k=m?(SL[+m[1]-1]||[])[0]:'';if(!k||map[k]){const g=SL.find(sl=>!map[sl[0]]&&sl[4].test(x.name));k=g&&!map[g[0]]?g[0]:''}if(k&&!map[k])map[k]=x.name;else other.push(x)});
    const lists={};await Promise.all(Object.entries(map).map(async([k,f])=>{lists[k]=(await AUTH.listDir(base+'/'+f)||[]).sort((a,b)=>a.name.localeCompare(b.name,'sk'))}));
    VD[pid]={base,map,lists,loose:it.filter(x=>x.file).sort((a,b)=>a.name.localeCompare(b.name,'sk')),other};
    if(document.getElementById('vyFs')&&S.vySelP===pid)drawDocs(pid);
  }catch(e){console.warn(e);const b2=document.getElementById('vyFs');if(b2&&!VD[pid])b2.innerHTML='<p class="vyem">Súbory sa nepodarilo načítať.</p>'}}
function fileRow(path,x,drag){return `<a class="vyfr" ${x.webUrl?`href="${esc(x.webUrl)}" target="_blank" rel="noopener"`:`href="#" onclick="event.preventDefault();AUTH.openFile('${jsq(esc(path))}')"`} ${drag?`draggable="true" ondragstart="VY.fds(event,'${jsq(esc(path))}')"`:''} title="${esc(x.name)}"><span>${esc(x.name)}</span><small>${fsz(x.size||0)}</small></a>`}
function drawDocs(pid){const box=document.getElementById('vyFs'),D=VD[pid];if(!box||!D)return;const up=canF('files.upload');
  const tile=sl=>{const [k,n,who,def,,svg]=sl,f=D.map[k],L=(D.lists[k]||[]);const files=L.filter(x=>x.file),dirs=L.filter(x=>x.folder);
    return `<div class="vyst2${files.length||dirs.length?'':' em'}" data-sl="${k}" ${up?`ondragover="VY.fov(event,this)" ondragleave="this.classList.remove('ov')" ondrop="VY.fdrop(event,'${pid}','${k}')"`:''}>
      <div class="vysth"><i><svg viewBox="0 0 24 24">${svg}</svg></i><div><b>${n}</b><span>${who}</span></div>${up?`<label class="vystu" title="Nahrať do: ${esc(n)}">${ic('up')}<input type="file" multiple hidden onchange="VY.upload('${pid}',this.files,'${k}');this.value=''"></label>`:''}</div>
      <div class="vystl">${dirs.map(x=>`<button class="vyfr d" onclick="VY.docs('${pid}','${jsq(esc(f+'/'+x.name))}')"><span>${ic('dir')}${esc(x.name)}</span></button>`).join('')}${files.map(x=>fileRow(D.base+'/'+f+'/'+x.name,x,up)).join('')}${!files.length&&!dirs.length?`<p>${up?'Pretiahni sem súbor':'Zatiaľ prázdne'}</p>`:''}</div></div>`};
  const loose=D.loose,oth=D.other;
  box.innerHTML=`<div class="vystg">${SL.map(tile).join('')}</div>
    ${loose.length||oth.length?`<div class="vyloose"><div class="vylh"><b>Nezaradené</b><span>${up?'Pretiahni do skupiny alebo potvrď návrh':''}</span>${up&&loose.some(x=>guess(x.name))?`<button class="btn sm" onclick="VY.sortAll('${pid}')">Zaradiť podľa návrhov</button>`:''}</div>
      <div class="vylr">${oth.map(x=>`<button class="vyfr d" onclick="VY.docs('${pid}','${jsq(esc(x.name))}')"><span>${ic('dir')}${esc(x.name)}</span></button>`).join('')}${loose.map(x=>{const g=guess(x.name);return `<div class="vylf">${fileRow(D.base+'/'+x.name,x,up)}${up&&g?`<button class="vylg2" title="Presunúť do: ${esc(slOf(g)[1])}" onclick="VY.fmove('${pid}','${jsq(esc(D.base+'/'+x.name))}','${g}')">→ ${esc(slOf(g)[1])}</button>`:''}</div>`}).join('')}</div></div>`:''}`;
  const l=document.getElementById('vyDirLbl');if(l)l.textContent=''}
async function slDir(pid,k){const D=VD[pid];if(D.map[k])return D.base+'/'+D.map[k];const n=slOf(k)[3];await AUTH.mkdir(D.base+'/'+n);D.map[k]=n;D.lists[k]=[];return D.base+'/'+n}
async function upload(pid,files,k){const p=S.items[pid];if(!p||!files||!files.length)return;
  try{let dir;if(k){if(!VD[pid])await docs(pid,'');dir=await slDir(pid,k)}else{const vd=(S.vyRoot||{})[pid]||'';dir=pFolder(p)+(vd?'/'+vd:'')+(S.vyDir?'/'+S.vyDir:'')}
    for(const f of files)await AUTH.upload(dir+'/'+f.name,f);toast('Nahrané');Object.keys(FC).forEach(x=>{if(x.startsWith(pid+'|'))delete FC[x]});S.vyDir&&!k?docsDir(pid,S.vyDir):docs(pid,'')}catch(e){console.warn(e);toast(e.message||'Nahrávanie zlyhalo')}}
async function fmove(pid,from,k){try{const to=await slDir(pid,k);await AUTH.move(from,to);docs(pid,'')}catch(e){console.warn(e);toast(e.message||'Presun zlyhal')}}

// ---------- akcie ----------
let DRAG=null;
const VY=window.VY={
  sel(id){if(S.vySel!==id){S.vyDir='';}S.vySel=id||'';S.vySelP=id&&S.items[id]?S.items[id].pid:'';render()},
  nav(k){if(isM()){if(k===0)S.vyM=todayI().slice(0,8)+'01';else{const d=dOf(mon0());d.setDate(1);d.setMonth(d.getMonth()+k);S.vyM=isoD(d).slice(0,8)+'01'}}else S.vyW=k===0?monday(todayI()):addD(S.vyW,7*k);soft()},
  goto(v){if(v){S.vyW=monday(v);S.vyM=v.slice(0,8)+'01';soft()}},
  mode(m){if(m==='m'){S.vyM=(S.vyW||todayI()).slice(0,8)+'01'}else if(isM()){const t=todayI();S.vyW=monday(t.slice(0,7)===mon0().slice(0,7)?t:mon0())}S.vyMode=m;render()},
  ds(e,id){DRAG=id;const el=e.target&&e.target.closest&&e.target.closest('.vyk');if(el)setTimeout(()=>el.classList.add('drg'),0);e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',id)}catch(_){ }document.body.classList.add('vydrag')},
  de(){DRAG=null;document.body.classList.remove('vydrag');document.querySelectorAll('.vyd.ov,.vybl.ov').forEach(x=>x.classList.remove('ov'));document.querySelectorAll('.vyk.drg').forEach(x=>x.classList.remove('drg'))},
  dov(e,el){if(!DRAG)return;e.preventDefault();e.dataTransfer.dropEffect='move';el.classList.add('ov')},
  drop(e,d){e.preventDefault();const id=DRAG||e.dataTransfer.getData('text/plain');VY.de();const v=S.items[id];if(!v||v.kind!=='vyr')return;if((v.date||'')===d)return;
    moveTo(id,d)},
  shift(id,n){const v=S.items[id];if(!v||!v.date)return;let d=v.date;const st=Math.abs(n)>=5?7*Math.sign(n):Math.sign(n);let k=Math.abs(n)>=5?1:Math.abs(n);while(k>0){d=addD(d,st);const w=dOf(d).getDay();if(w===0||w===6)continue;k--}
    if(d<S.vyW||d>=addD(S.vyW,7*nW()))S.vyW=monday(d);moveTo(id,d)},
  done(id){const v=S.items[id];if(!v)return;const me=(window.AUTH&&AUTH.me)||{};const P=v.pid&&S.items[v.pid];if(!v.done&&P&&P.phase==='vyr'&&window.PJ&&(!auth()||(AUTH.can('zk.done')&&AUTH.can('zk.phase'))))setTimeout(()=>PJ.done(v.pid,'vyr',0,true),300);save(id,{...v,done:!v.done,doneAt:v.done?'':new Date().toISOString(),doneBy:v.done?'':(me.name||me.login||'')})},
  openP(pid){S.view='projekty';S.proj=pid;S.pTpl=false;try{history.pushState&&history.pushState(null,'','#projekty')}catch(_){}render();scrollTo(0,0)},
  setN(n){S.vyN=n;S.vyMode='';render()},crew(c){S.vyCrew=S.vyCrew===c?'':c;render()},q(v){S.vyQ=v;document.querySelectorAll('.vyk').forEach(el=>el.classList.toggle('dim',!!(S.vyQ||S.vyCrew)&&!match({...S.items[el.dataset.id]})))},print(){document.documentElement.classList.add('vypr');setTimeout(()=>{print();document.documentElement.classList.remove('vypr')},50)},
  docs,upload,fmove,
  fds(e,path){e.stopPropagation();e.dataTransfer.setData('text/x-vyfile',path);e.dataTransfer.effectAllowed='move'},
  fov(e,el){const t=[...(e.dataTransfer.types||[])];if(!t.includes('text/x-vyfile')&&!t.includes('Files'))return;e.preventDefault();e.stopPropagation();el.classList.add('ov')},
  fdrop(e,pid,k){e.preventDefault();e.stopPropagation();e.currentTarget.classList.remove('ov');const f=e.dataTransfer.getData('text/x-vyfile');if(f){if(!f.startsWith((VD[pid]||{}).base+'/'+((VD[pid]||{}).map||{})[k]+'/'))fmove(pid,f,k)}else if(e.dataTransfer.files&&e.dataTransfer.files.length)upload(pid,e.dataTransfer.files,k)},
  async sortAll(pid){const D=VD[pid];if(!D)return;const L=D.loose.filter(x=>guess(x.name));try{for(const x of L){const to=await slDir(pid,guess(x.name));await AUTH.move(D.base+'/'+x.name,to)}toast('Zaradené: '+L.length)}catch(e){toast(e.message||'Presun zlyhal')}docs(pid,'')},
  add:d=>edit(null,d),addP:pid=>edit(null,'',pid),edit:id=>edit(id),evAdd:()=>evEdit(null),evEdit:id=>evEdit(id),crews:crewDlg
};

// ---------- dialógy ----------
function edit(id,d0,pid0){const v=id?{...S.items[id]}:{kind:'vyr',title:'',pid:pid0||'',no:'',place:'',date:d0||'',month:d0?d0.slice(0,7):'',area:'',laths:'',tags:[],crew:'',note:''};
  const P=projs().filter(p=>p.typ!=='cp'&&p.no).filter(p=>myMk()==='all'||((p.mk==='hu'?'hu':'sk')===myMk())).sort((a,b)=>String(b.no).localeCompare(String(a.no)));
  const lab=p=>`${p.no} – ${pName(p)}`;const cur=v.pid&&S.items[v.pid]?lab({...S.items[v.pid]}):'';
  const curP=v.pid&&S.items[v.pid]?{...S.items[v.pid],id:v.pid}:null;const bl=!v.date&&!!id;
  modal(`<h2>${id?'Upraviť položku':'Nová položka na tabuľu'}</h2><form id="vyf" class="vyform vyn" autocomplete="off">
    <div class="f vynp"><label>Projekt</label>
      <div class="vynsel"${curP?'':' hidden'} id="vynSel"></div>
      <div class="vynq"${curP?' hidden':''}>${ic('srch')}<input name="proj" value="${esc(cur)}" placeholder="Zákazkové číslo alebo názov"></div>
      <div class="vynl" id="vynL" hidden></div></div>
    <input type="hidden" name="title" value="${esc(v.title)}">
    <div class="f"><label>Expedícia</label><div class="vynrow"><div class="vynseg" role="group"><button type="button" data-m="d" class="${bl?'':'on'}">Na deň</button><button type="button" data-m="b" class="${bl?'on':''}">Do zásobníka</button></div>
      <input type="date" name="date" value="${esc(v.date)}"${bl?' hidden':''}><input type="month" name="month" value="${esc(v.month)}" title="Plánovaný mesiac (nepovinné)"${bl?'':' hidden'}></div></div>
    <div class="vyf2"><div class="f"><label>Plocha</label><div class="vynu"><input name="area" inputmode="decimal" value="${esc(v.area)}"><span>m²</span></div></div><div class="f"><label>Laty</label><div class="vynu"><input name="laths" inputmode="decimal" value="${esc(v.laths)}"><span>m</span></div></div></div>
    <div class="f"><label>Materiál</label><div class="vynch">${TAGS.map(t=>`<label><input type="checkbox" name="tg" value="${t[0]}"${(v.tags||[]).includes(t[0])?' checked':''}><span>${t[1].charAt(0)+t[1].slice(1).toLowerCase()}</span></label>`).join('')}</div></div>
    <div class="f"><label>Doprava</label><div class="vynch">${[...trans(),...(v.trans&&!trans().includes(v.trans)?[v.trans]:[])].map(n=>`<label><input type="radio" name="trans" value="${esc(n)}"${n===v.trans?' checked':''}><span>${esc(n)}</span></label>`).join('')}</div></div>
    <div class="f"><label>Montáž</label><div class="vynch">${[...mcrews(),...(v.crew&&!mcrews().some(c=>c.n===v.crew)?[{n:v.crew,c:'#8E9399'}]:[])].map(c=>`<label><input type="radio" name="crew" value="${esc(c.n)}"${c.n===v.crew?' checked':''}><span><i style="background:${c.c}"></i>${esc(c.n)}</span></label>`).join('')}</div></div>
    <div class="f"><label>Poznámka</label><textarea name="note" rows="2" placeholder="Nepovinné">${esc(v.note)}</textarea></div>
    <input type="hidden" name="place" value="${esc(v.place)}"><input type="hidden" name="no" value="${esc(v.no)}">
    <div class="mfoot">${id?`<button type="button" class="btn pjred" id="vydel">${ic('del')}Odstrániť</button>`:'<div></div>'}<div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">${id?'Uložiť':'Pridať na tabuľu'}</button></div></div></form>`);
  const f=document.getElementById('vyf');let PSEL=curP;const find=()=>PSEL;
  const selBox=document.getElementById('vynSel'),qBox=f.querySelector('.vynq'),list=document.getElementById('vynL');
  const stH=p=>{const x=pStat(p);return [x.appr===false?'<span class="vyst w">čaká na odsúhlasenie</span>':'',x.paid===false?'<span class="vyst b">nezaplatené</span>':''].join('')};
  const showSel=p=>{selBox.innerHTML=`<div><b>${esc(p.no)}</b><span data-notr>${esc(pName(p))}${p.place?' · '+esc(p.place):''}</span>${stH(p)?`<em>${stH(p)}</em>`:''}</div><button type="button" class="hlink">Zmeniť</button>`;selBox.hidden=false;qBox.hidden=true;list.hidden=true;
    selBox.querySelector('button').onclick=()=>{selBox.hidden=true;qBox.hidden=false;f.proj.value='';f.proj.focus();draw('')}};
  if(curP){showSel(curP);if(!id){f.no.value=curP.no||'';f.place.value=curP.place||'';if(!f.area.value&&pArea(curP))f.area.value=pArea(curP)}}
  let hi=0,M=[];const nrm=x=>String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const draw=q=>{const w=nrm(q).split(/\s+/).filter(Boolean);M=P.filter(p=>{const h=nrm(p.no+' '+pName(p)+' '+(p.place||'')+' '+(p.client||''));return w.every(x=>h.includes(x))}).slice(0,8);hi=0;
    list.innerHTML=M.length?M.map((p,k)=>`<button type="button" data-k="${k}" class="${k===hi?'on':''}"><b>${esc(p.no)}</b><span data-notr>${esc(pName(p))}</span>${p.place?`<small data-notr>${esc(p.place)}</small>`:''}</button>`).join(''):'<p>Žiadny projekt so zákazkovým číslom</p>';list.hidden=false};
  const pick=p=>{PSEL=p;f.no.value=p.no||'';f.place.value=p.place||'';if(!f.area.value&&pArea(p))f.area.value=pArea(p);showSel(p)};
  f.proj.addEventListener('input',()=>draw(f.proj.value));f.proj.addEventListener('focus',()=>draw(f.proj.value));
  f.proj.addEventListener('keydown',e=>{if(list.hidden)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){hi=(hi+(e.key==='ArrowDown'?1:-1)+M.length)%Math.max(1,M.length);list.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===hi));e.preventDefault()}else if(e.key==='Enter'){e.preventDefault();if(M[hi])pick(M[hi])}else if(e.key==='Escape'){list.hidden=true;e.stopPropagation()}});
  list.addEventListener('mousedown',e=>{const b=e.target.closest('button[data-k]');if(b){e.preventDefault();pick(M[+b.dataset.k])}});
  f.proj.addEventListener('blur',()=>setTimeout(()=>{list.hidden=true},120));
  f.querySelectorAll('.vynseg button').forEach(b=>b.onclick=()=>{const d=b.dataset.m==='d';f.querySelectorAll('.vynseg button').forEach(x=>x.classList.toggle('on',x===b));f.date.hidden=!d;f.month.hidden=d;if(!d)f.date.value='';(d?f.date:f.month).focus()});
  ['crew','trans'].forEach(nm=>{f.querySelectorAll(`[name=${nm}]`).forEach(r=>r.addEventListener('click',()=>{if(r.dataset.was==='1'){r.checked=false;r.dataset.was=''}else{f.querySelectorAll(`[name=${nm}]`).forEach(x=>x.dataset.was='');r.dataset.was='1'}}));f.querySelectorAll(`[name=${nm}]:checked`).forEach(r=>r.dataset.was='1')});
  f.onsubmit=e=>{e.preventDefault();const p=find();if(!p){toast('Vyber projekt zo zoznamu – na tabuľu ide len projekt so zákazkovým číslom');if(!qBox.hidden)f.proj.focus();return}if(!f.title.value.trim()||!curP||curP.id!==p.id)f.title.value=pName(p);const o={...v,kind:'vyr',title:f.title.value.trim(),place:f.place.value.trim(),no:f.no.value.trim(),date:f.date.value,month:f.date.value?f.date.value.slice(0,7):f.month.value,area:f.area.value.trim(),laths:f.laths.value.trim(),tags:[...f.querySelectorAll('[name=tg]:checked')].map(x=>x.value),crew:(f.querySelector('[name=crew]:checked')||{}).value||'',trans:(f.querySelector('[name=trans]:checked')||{}).value||'',note:f.note.value.trim()};
    if(p){o.pid=p.id;o.no=p.no||'';o.mk=p.mk==='hu'?'hu':'sk';o.client=p.client||''}
    const nid=id||uid();if(!id){o.created=new Date().toISOString();const me=(window.AUTH&&AUTH.me)||{};o.by=me.name||me.login||''}
    closeModal();S.vySel=nid;S.vySelP=o.pid;S.vyDir='';if(o.date&&(o.date<S.vyW||o.date>=addD(S.vyW,7*nW())))S.vyW=monday(o.date);save(nid,o)};
  const dl=document.getElementById('vydel');if(dl)dl.onclick=()=>modal(`<h2>Odstrániť položku z tabule?</h2><p><b data-notr>${esc(v.title)}</b> zmizne z plánu výroby. Projekt a súbory ostanú bez zmeny.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="VY.edit('${id}')">Zrušiť</button><button class="btn p pjred" onclick="closeModal();S.vySel='';del('${id}')">Odstrániť</button></div></div>`);
  setTimeout(()=>{if(!curP)f.proj.focus()},30)}

function evEdit(id){if(!canE())return;const e=id?{...S.items[id]}:{kind:'vyrev',text:'',type:'dovolenka',from:S.vyW,to:addD(S.vyW,4)};
  modal(`<h2>${id?'Upraviť udalosť':'Nová udalosť na tabuli'}</h2><form id="vye" class="vyform">
    <div class="f"><label>Typ</label><div class="vyet">${ET.map(t=>`<label><input type="radio" name="type" value="${t[0]}"${e.type===t[0]?' checked':''}><i style="--ec:${t[2]}"></i>${t[1]}</label>`).join('')}</div></div>
    <div class="f"><label>Text na pruhu</label><input name="text" value="${esc(e.text)}" required placeholder="napr. Dovolenka Tibi, Hundegger servis, Montáž Čeladice"></div>
    <div class="vyf2"><div class="f"><label>Od</label><input type="date" name="from" value="${esc(e.from)}" required></div><div class="f"><label>Do</label><input type="date" name="to" value="${esc(e.to||e.from)}" required></div></div>
    <div class="mfoot">${id?`<button type="button" class="btn pjred" onclick="closeModal();del('${id}')">${ic('del')}Odstrániť</button>`:'<div></div>'}<div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  const f=document.getElementById('vye');f.from.addEventListener('change',()=>{if(f.to.value<f.from.value)f.to.value=f.from.value});
  f.onsubmit=x=>{x.preventDefault();let a=f.from.value,b=f.to.value||a;if(b<a)[a,b]=[b,a];const o={...e,kind:'vyrev',text:f.text.value.trim(),type:(f.querySelector('[name=type]:checked')||{}).value||'ine',from:a,to:b};delete o.color;closeModal();save(id||uid(),o)}}

function crewDlg(){if(auth()&&!AUTH.admin)return;let TR=trans().join(', '),L=JSON.parse(JSON.stringify(crews())),CAP=String((S.items.tsettings||{}).vyrCap||'');
  const draw=()=>{modal(`<h2>Doprava a montážne tímy</h2><div class="f" style="margin-bottom:14px"><label>Doprava (oddeľ čiarkou)</label><input id="vytr" value="${esc(TR)}"></div><p class="dim">Montážne tímy – farba je prúžok na magnetke.</p><div class="vycl">${L.map((c,i)=>`<div class="vycrw"><input type="color" value="${esc(c.c)}" data-i="${i}" data-k="c"><input value="${esc(c.n)}" data-i="${i}" data-k="n"><button class="btn sm pjic" title="Odstrániť" data-x="${i}">×</button></div>`).join('')}</div><button class="hlink" id="vycadd">+ pridať</button><div class="f" style="margin-top:14px;max-width:260px"><label>Kapacita výroby [m² / týždeň]</label><input id="vycap" inputmode="numeric" value="${esc(CAP)}" placeholder="nezadaná" oninput="this.dataset.v=1"><small class="dim">Pri týždni sa zobrazí, ako je vyťažený.</small></div>
    <div class="mfoot"><button class="btn" id="vycdef">Predvolené</button><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="vycok">Uložiť</button></div></div>`);
    document.getElementById('vycap').addEventListener('input',e=>{CAP=e.target.value});document.getElementById('vytr').addEventListener('input',e=>{TR=e.target.value});document.querySelectorAll('.vycl input').forEach(x=>x.oninput=()=>{L[+x.dataset.i][x.dataset.k]=x.value});
    document.querySelectorAll('.vycl [data-x]').forEach(x=>x.onclick=()=>{L.splice(+x.dataset.x,1);draw()});
    document.getElementById('vycadd').onclick=()=>{L.push({n:'',c:'#8E9399'});draw();const a=document.querySelectorAll('.vycl input[data-k=n]');a[a.length-1].focus()};
    document.getElementById('vycdef').onclick=()=>{L=JSON.parse(JSON.stringify(DEF_CREWS));draw()};
    document.getElementById('vycok').onclick=()=>{const base=S.items.tsettings||{ptpl:settings().ptpl,pcard:settings().pcard,ptplDef:settings().ptplDef,ptplDefCp:settings().ptplDefCp};save('tsettings',{...base,kind:'tsettings',vyrCrews:L.filter(c=>c.n.trim()).map(c=>({n:c.n.trim(),c:c.c})),vyrCap:(document.getElementById('vycap').value||'').replace(/\D/g,''),vyrTrans:TR.split(',').map(x=>x.trim()).filter(Boolean)});closeModal();toast('Uložené')}};draw()}

// ---------- stránka ----------
window.vVyroba=function(){if(!S.vyW)S.vyW=monday(todayI());
  const n=nW(),last=addD(S.vyW,7*n-3),C=cards();
  const inR=C.filter(c=>c.date&&c.date>=S.vyW&&c.date<=last);
  const late=C.filter(c=>c.date&&c.date<todayI()&&!c.done).length;
  const m1=dOf(S.vyW),m2=dOf(last);const ml=m1.getMonth()===m2.getMonth()?`${MN[m1.getMonth()]} ${m1.getFullYear()}`:`${MN[m1.getMonth()]} – ${MN[m2.getMonth()]} ${m2.getFullYear()}`;
  const evL=evs().filter(e=>(e.to||e.from)>=S.vyW&&e.from<=last).length;
  const lateF=C.filter(c=>c.date&&c.date<todayI()&&!c.done).sort((a,b)=>a.date.localeCompare(b.date))[0];
  const usedC=[...new Set(C.map(c=>c.crew).filter(Boolean))];const crL=[...crews().filter(c=>usedC.includes(c.n)),...usedC.filter(n=>!crews().some(c=>c.n===n)).map(n=>({n,c:'#8E9399'}))];
  const pct=inR.length?Math.round(inR.filter(c=>c.done).length/inR.length*100):0;
  return `<div class="pj vy"><div class="vyprint">
    <div class="vyhd"><div><h1>Plán výroby</h1><div class="vysub">${mLab(ml)}</div></div><span class="vysp"></span>
      <div class="vynav"><button class="btn sm pjic" title="Predchádzajúci týždeň" onclick="VY.nav(-1)">${ic('l')}</button><button class="btn sm" onclick="VY.nav(0)">Dnes</button><button class="btn sm pjic" title="Nasledujúci týždeň" onclick="VY.nav(1)">${ic('r')}</button>
        <label class="btn sm pjic vycal" title="Prejsť na dátum">${ic('cal')}<input type="date" onchange="VY.goto(this.value)"></label></div>
      ${canE()?`<button class="btn sm" onclick="VY.evAdd()">${ic('ev')}Udalosť</button><button class="btn sm p" onclick="VY.add('')">${ic('plus')}Položka</button>`:''}
      <button class="btn sm pjic" title="Vytlačiť tabuľu" onclick="VY.print()">${ic('prn')}</button>${!auth()||AUTH.admin?`<button class="btn sm pjic" title="Doprava, tímy a kapacita" onclick="VY.crews()">${ic('set')}</button>`:''}</div>
    <div class="vyfb">${autoN()>1?`<div class="vyseg" role="group" aria-label="Počet týždňov">${[1,2,3].filter(k=>k<=autoN()).map(k=>`<button class="${!isM()&&nW()===k?'on':''}" onclick="VY.setN(${k})">${k} ${k===1?'týždeň':'týždne'}</button>`).join('')}<button class="${isM()?'on':''}" onclick="VY.mode('m')">Mesiac</button></div>`:`<div class="vyseg" role="group"><button class="${!isM()?'on':''}" onclick="VY.mode('')">Týždeň</button><button class="${isM()?'on':''}" onclick="VY.mode('m')">Mesiac</button></div>`}
<label class="vyq">${ic('srch')}<input type="search" placeholder="Hľadať na tabuli…" value="${esc(S.vyQ||'')}" oninput="VY.q(this.value)"></label>
      ${crL.length?`<div class="vycf"><button class="${!S.vyCrew?'on':''}" onclick="VY.crew('')">Všetky tímy</button>${crL.map(c=>`<button class="${S.vyCrew===c.n?'on':''}" style="--cc:${c.c}" onclick="VY.crew('${jsq(esc(c.n))}')" data-notr><i></i>${esc(c.n)}</button>`).join('')}</div>`:''}<div class="vylg">${TAGS.map(t=>`<span><i class="vyt" style="background:${t[2]};color:${t[3]}">${t[1]}</i></span>`).join('')}${ET.filter(t=>t[0]!=='ine').map(t=>`<span><i class="vyed" style="--ec:${t[2]}"></i>${t[1]}</span>`).join('')}</div></div>
    <div class="vyw"${VYH?` style="height:${VYH}px"`:''}>${board()}</div></div>
    ${backlog()}
    ${(()=>{const d=detail();return d?`<div class="vymo" onclick="if(event.target===this)VY.sel('')">${d}</div>`:''})()}
  </div>`};

// ---------- štýly ----------
const css=document.createElement('style');css.textContent=`
.vy{gap:14px}.vyprint{display:flex;flex-direction:column;gap:14px}.vy .vyi{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:-3px}
.vy .btn .vyi{margin-right:6px}.vy .btn.pjic .vyi{margin:0}.vysp{flex:1}
.vyhd{display:flex;align-items:center;flex-wrap:wrap;gap:10px 10px}.vyhd h1{margin:0}.vysub{font-size:13px;color:var(--muted);margin-top:2px}
.vynav{display:flex;gap:6px;align-items:center}.vycal{position:relative;overflow:hidden}.vycal input{position:absolute;inset:0;opacity:0;cursor:pointer}
.vytb{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}
.vytb>*{display:flex;flex-direction:column;gap:3px;padding:9px 16px 10px;border-left:1px solid var(--line2);min-width:0}.vytb>*:first-child{border-left:0}
.vytb span{font-size:11.5px;color:var(--muted)}.vytb b{font-size:16px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.vytb .bad b{color:#C0392B}
.vyw{border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}
.vyg{display:grid;grid-template-rows:auto repeat(5,minmax(96px,auto))}
.vyhc{border-bottom:1px solid var(--line);background:var(--line2)}
.vywh{display:flex;align-items:baseline;gap:10px;padding:9px 12px;border-bottom:1px solid var(--line);border-left:1px solid var(--line);background:var(--line2);min-width:0}
.vywh b{font-size:14px;font-weight:650;white-space:nowrap}.vywh span{font-size:12.5px;color:var(--muted);white-space:nowrap}.vywh em{margin-left:auto;font-style:normal;font-size:12px;color:var(--ink2);font-variant-numeric:tabular-nums;white-space:nowrap}
.vywh.cur{box-shadow:inset 0 2px 0 #C0392B}
.vydl{display:flex;align-items:flex-start;justify-content:center;padding-top:10px;border-top:1px solid var(--line2);font-size:12px;color:var(--muted)}.vydl b{font-weight:600}.vydl.td b{color:#C0392B}
.vyd{position:relative;display:flex;flex-direction:column;gap:6px;padding:8px 7px 8px;border-top:1px solid var(--line2);border-left:1px solid var(--line);min-width:0;transition:background .12s}
.vyd.past{background:color-mix(in srgb,var(--line2) 35%,transparent)}.vyd.td{background:color-mix(in srgb,#C0392B 6%,transparent)}
.vyd.ho{background:repeating-linear-gradient(135deg,transparent 0 7px,color-mix(in srgb,var(--line) 55%,transparent) 7px 8px)}
.vyd.ov,.vybl.ov{background:color-mix(in srgb,#4F7FD8 12%,transparent);outline:2px dashed color-mix(in srgb,#4F7FD8 60%,transparent);outline-offset:-3px}
.vydh{display:none;align-items:center;gap:6px;min-height:18px;font-size:11.5px;color:var(--muted)}
.vyho{font-style:normal;font-size:10.5px;font-weight:650;color:#C0392B;border:1px solid rgba(192,57,43,.45);border-radius:4px;padding:0 5px;line-height:16px}
.vyd .vydh{display:flex;position:absolute;top:3px;right:4px;z-index:1}.vyho{align-self:flex-start}.vyd .vydh>span{display:none}
.vyadd{all:unset;cursor:pointer;margin-left:auto;width:20px;height:20px;border-radius:5px;display:grid;place-items:center;color:var(--muted);opacity:0;transition:opacity .12s}
.vyd:hover .vyadd,.vyadd:focus-visible{opacity:1}.vyadd:hover{background:var(--hover);color:var(--ink)}.vyadd .vyi{width:14px;height:14px}
.vyhon{font-size:12px;color:var(--muted);font-style:italic}
.vyln{border-left:1px dashed var(--line2);pointer-events:none}
.vyev{all:unset;box-sizing:border-box;cursor:pointer;z-index:1;margin:4px 2px;border-radius:5px;background:color-mix(in srgb,var(--ec) 22%,var(--surface));border:1px solid color-mix(in srgb,var(--ec) 65%,transparent);display:flex;align-items:center;justify-content:center;overflow:hidden;min-height:30px}
.vyev span{writing-mode:vertical-rl;transform:rotate(180deg);font-size:11px;font-weight:600;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-height:100%;padding:4px 0}
.vyev:hover{background:color-mix(in srgb,var(--ec) 36%,var(--surface))}.vyev:focus-visible{outline:2px solid var(--ec)}
.vyk{position:relative;box-sizing:border-box;cursor:pointer;background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--cc);border-radius:6px;padding:5px 7px 6px 8px;font-size:12px;line-height:1.3;box-shadow:0 1px 1.5px rgba(0,0,0,.06);min-width:0;transition:border-color .12s,box-shadow .12s}
.vyk:hover{box-shadow:0 2px 6px rgba(0,0,0,.12)}.vyk.on{outline:2px solid #C0392B;outline-offset:1px}.vyk:focus-visible{outline:2px solid #4F7FD8}
.vyk[draggable=true]{cursor:grab}.vydrag .vyk{cursor:grabbing}
.vyk1{display:flex;align-items:flex-start;gap:4px}.vyk1 b{font-weight:650;font-size:12.5px;color:var(--ink);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;flex:1;min-width:0}
.vyok{flex:none;width:16px;height:16px;border-radius:50%;background:#3E9B5E;color:#fff;display:grid;place-items:center}.vyok .vyi{width:11px;height:11px;stroke-width:2.6}
.vyk2{color:var(--muted);font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vyk3{display:flex;gap:8px;flex-wrap:wrap;color:var(--ink2);font-size:11.5px;font-variant-numeric:tabular-nums;margin-top:1px}
.vyk4{display:flex;gap:3px;flex-wrap:wrap;align-items:center;margin-top:4px}.vyk4 em{font-style:normal;font-size:10.5px;font-weight:600;color:var(--cc);margin-left:auto;white-space:nowrap}
.vyt{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.02em;border-radius:3px;padding:0 4px;line-height:15px;display:inline-block}
.vyk.dn{opacity:.62}.vyk.dn .vyk1 b{text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--ink) 40%,transparent)}
.vylg{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font-size:12px;color:var(--muted)}.vylg span{display:inline-flex;align-items:center;gap:6px}
.vyed{display:inline-block;width:10px;height:14px;border-radius:3px;background:color-mix(in srgb,var(--ec) 30%,var(--surface));border:1px solid var(--ec)}
.vysh{display:flex;align-items:center;gap:10px;margin-bottom:10px}.vysh h2,.vysh h3{margin:0;font-size:15px;font-weight:650;display:flex;align-items:center;gap:8px}.vysh h3{font-size:14px}
.vysh small{font-size:12px;color:var(--muted);font-weight:500}.vysh .vyi{color:#C0392B}
.vybl{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:12px 14px;transition:background .12s}
.vybg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.vybmh{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--ink2);padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid var(--line2)}.vybmh::first-letter{text-transform:uppercase}.vybmh small{color:var(--muted);font-weight:500}
.vybc{display:flex;flex-direction:column;gap:6px}
.vyem{font-size:13px;color:var(--muted);margin:0}.vywarn{margin-bottom:8px}
.vydt{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:14px 16px;display:flex;flex-direction:column;gap:12px;scroll-margin-top:70px}
.vyhint{flex-direction:row;align-items:center;gap:10px;color:var(--muted);font-size:13px;padding:12px 16px;border-style:dashed}.vyhint .vyi{width:20px;height:20px}
.vydh2{display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap}.vycb{align-self:stretch;width:4px;border-radius:2px;background:var(--cc)}
.vydt1{min-width:0}.vydt1 h2{margin:0;font-size:19px;font-weight:650}.vydno{font-size:12.5px;font-weight:600;color:#C0392B;font-variant-numeric:tabular-nums}
.vyx{all:unset;cursor:pointer;width:30px;height:30px;display:grid;place-items:center;border-radius:7px;font-size:20px;color:var(--muted)}.vyx:hover{background:var(--hover);color:var(--ink)}
.vydone{border-color:#3E9B5E!important;color:#3E9B5E!important}
.vydt .pdtb{grid-template-columns:repeat(4,minmax(0,1fr))}.vyok2{display:inline-flex;align-items:center;gap:5px;color:#3E9B5E}.vyok2 .vyi{width:14px;height:14px;stroke-width:2.4}.vyno{color:#E0A33A}
.vyk5{display:flex;flex-wrap:wrap;gap:3px;margin-top:4px}.vyst{display:inline-flex;align-items:center;gap:3px;font-size:10.5px;font-weight:600;line-height:16px;padding:0 5px;border-radius:4px;color:var(--muted);border:1px solid var(--line)}.vyst .vyi{width:11px;height:11px;stroke-width:2.2}
.vyst.w{color:#E0A33A;border-color:rgba(224,163,58,.5);background:rgba(224,163,58,.1)}.vyst.b{color:#E2665A;border-color:rgba(226,102,90,.5);background:rgba(226,102,90,.1)}.vysm{font-size:11.5px;color:var(--muted);font-weight:500}
.vycr{display:inline-flex;align-items:center;gap:6px}.vycr::before{content:'';width:9px;height:9px;border-radius:2px;background:var(--cc)}
.vymv{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.vymv>span{font-size:12px;color:var(--muted);margin-right:4px}.vymv .vycal{width:auto;display:inline-flex;align-items:center}.vynote{font-size:13.5px;color:var(--ink2);padding:9px 12px;border-left:3px solid var(--line);background:var(--line2);border-radius:0 8px 8px 0}
.vydcols{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}.vydcols>.vydm:only-child{grid-column:1/-1}
.vyds{display:flex;flex-direction:column;gap:12px}.vykv{border:1px solid var(--line2);border-radius:10px;padding:10px 12px}.vykv h4{margin:0 0 6px;font-size:12.5px;font-weight:650}
.vykv>div{display:flex;justify-content:space-between;gap:10px;font-size:12.5px;padding:3px 0;border-top:1px solid var(--line2)}.vykv>div:first-of-type{border-top:0}.vykv span{color:var(--muted)}.vykv b{font-weight:550;text-align:right}
.vyform input[readonly]{opacity:.6;cursor:default}.vyps{display:flex;gap:4px;margin-top:6px}.vyps:empty{display:none}.vyform .vyf2{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
.vytg{display:flex;gap:8px;flex-wrap:wrap}.vytc{display:inline-flex;align-items:center;gap:5px;cursor:pointer}.vytc input{width:auto;margin:0}.vytc i{font-style:normal;font-size:11px;font-weight:700;border-radius:4px;padding:2px 7px}
.vyet{display:flex;flex-wrap:wrap;gap:6px 14px}.vyet label{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;cursor:pointer;font-weight:400}.vyet input{width:auto;margin:0}.vyet i{width:10px;height:14px;border-radius:3px;background:color-mix(in srgb,var(--ec) 30%,var(--surface));border:1px solid var(--ec)}
.vycl{display:flex;flex-direction:column;gap:6px;margin:8px 0}.vycrw{display:grid;grid-template-columns:40px 1fr auto;gap:8px;align-items:center}.vycrw input[type=color]{width:40px;height:34px;padding:2px;border-radius:7px}
.vytb>button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:3px;padding:9px 16px 10px;border-left:1px solid var(--line2);min-width:0}.vytb>button:hover{background:color-mix(in srgb,#C0392B 8%,transparent)}.vytb>button span{text-decoration:underline dotted;text-underline-offset:3px}
.vypb{display:block;height:3px;border-radius:2px;background:var(--line2);margin-top:3px;overflow:hidden}.vypb>i{display:block;height:100%;background:#3E9B5E;border-radius:2px}
.vyfb{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap}
.vyseg{display:flex;background:var(--line2);border-radius:9px;padding:3px;gap:2px;flex:none}.vyseg button{all:unset;cursor:pointer;padding:0 11px;height:26px;line-height:26px;border-radius:7px;font-size:13px;color:var(--ink2);white-space:nowrap}.vyseg button:hover{color:var(--ink)}.vyseg button.on{background:var(--surface);color:var(--ink);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.25)}
.vycf{display:flex;gap:4px;flex-wrap:wrap;min-width:0}.vycf button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:1px solid var(--line);border-radius:14px;font-size:12.5px;color:var(--ink2);white-space:nowrap}
.vycf button i{width:8px;height:8px;border-radius:50%;background:var(--cc)}.vycf button:hover{color:var(--ink);border-color:var(--muted)}.vycf button.on{color:var(--ink);font-weight:600;border-color:var(--cc,var(--ink2));background:color-mix(in srgb,var(--cc,#888) 14%,transparent)}
.vyq{display:flex;align-items:center;gap:7px;height:32px;box-sizing:border-box;padding:0 10px;width:200px;max-width:100%;border:1px solid var(--line);border-radius:9px;background:var(--surface);cursor:text;color:var(--muted)}.vyq:focus-within{border-color:var(--muted)}
.vyq input{all:unset;flex:1;min-width:0;font-size:13px;color:var(--ink)}.vyq .vyi{width:15px;height:15px}
.vyw{position:relative}.vyk.dim{opacity:.18;filter:saturate(.3)}.vyk.drg{opacity:.35;transform:scale(.97)}
.vyk.late{border-color:color-mix(in srgb,#C0392B 55%,var(--line))}.vylate{flex:none;font-size:9.5px;font-weight:700;color:#fff;background:#C0392B;border-radius:3px;padding:0 4px;line-height:15px;margin-top:1px}
.vyk:hover{transform:translateY(-1px)}.vyk{transition:border-color .12s,box-shadow .12s,transform .12s,opacity .15s}
.vyd.ov::after{content:attr(data-lbl);position:absolute;left:50%;bottom:6px;transform:translateX(-50%);font-size:11px;font-weight:600;color:#4F7FD8;background:var(--surface);border:1px solid color-mix(in srgb,#4F7FD8 50%,transparent);border-radius:5px;padding:1px 7px;white-space:nowrap;pointer-events:none}
.vysum{margin-top:auto;align-self:flex-end;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums;padding-top:2px}
.vywh{position:relative;flex-wrap:wrap}.vycap{position:absolute;left:0;right:0;bottom:0;height:3px;background:color-mix(in srgb,var(--line) 70%,transparent)}.vycap>i{display:block;height:100%;background:#3E9B5E}.vycap.hi>i{background:#E0A33A}.vycap.over>i{background:#C0392B}
.vyempty{position:absolute;inset:44px 0 0 44px;display:grid;place-items:center;pointer-events:none}.vyempty>div{pointer-events:auto;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;max-width:360px;padding:18px 22px;background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.18)}
.vyempty .vyi{width:26px;height:26px;color:#C0392B}.vyempty b{font-size:14px}.vyempty span{font-size:12.5px;color:var(--muted)}.vyempty .btn{margin-top:6px}
.vyto{display:flex;align-items:center;gap:14px}.vyto button{all:unset;cursor:pointer;font-weight:650;color:#4F7FD8}.vyto button:hover{text-decoration:underline}
@media(hover:none){.vykh{display:none}}
@page{size:A4 landscape;margin:10mm}
@media print{html.vypr body *{visibility:hidden!important}html.vypr .vyprint,html.vypr .vyprint *{visibility:visible!important}
  html.vypr .vyprint{position:absolute;left:0;top:0;width:100%;--surface:#fff;--line:#bbb;--line2:#ddd;--ink:#000;--ink2:#222;--muted:#555;--hover:#eee;background:#fff;color:#000}
  html.vypr .vymo,html.vypr .vybar,html.vypr .vyprint .btn,html.vypr .vyfb,html.vypr .vyadd,html.vypr .vyempty{display:none!important}html.vypr .vyk{box-shadow:none;break-inside:avoid}html.vypr .vyk.dim{opacity:1;filter:none}
  html.vypr body{background:#fff!important}html.vypr .vyw{border-color:#999}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
@media(max-width:1100px){.vytb{grid-template-columns:repeat(3,minmax(0,1fr))}.vytb>*:nth-child(4){border-left:0}.vytb>*:nth-child(n+4){border-top:1px solid var(--line2)}.vydt .pdtb{grid-template-columns:repeat(3,minmax(0,1fr))}.vydcols{grid-template-columns:1fr}}
@media(max-width:819px){.vycf{flex-wrap:nowrap;overflow-x:auto;width:100%;scrollbar-width:none;padding-bottom:2px}.vycf::-webkit-scrollbar{display:none}.vyq{flex:1;width:auto}.vyg{grid-template-rows:auto repeat(5,minmax(70px,auto))}.vyd .vydh{position:static;order:-1}.vyd .vydh>span{display:inline;font-weight:600;color:var(--ink2)}.vyadd{opacity:1}
  .vytb{grid-template-columns:repeat(2,minmax(0,1fr))}.vytb>*:nth-child(n){border-left:1px solid var(--line2);border-top:1px solid var(--line2)}.vytb>*:nth-child(odd){border-left:0}.vytb>*:nth-child(-n+2){border-top:0}
  .vydt .pdtb{grid-template-columns:1fr 1fr}.vyhd .vysp{display:none}.vyhd>div:first-child{flex:1 1 100%}.vyform .vyf2{grid-template-columns:1fr}}



/* polička pod tabuľou (zásobník) */
html body #main .pj.vy .vyw{border-bottom-width:14px!important;margin-bottom:0!important;border-radius:16px 16px 10px 10px!important}html body #main .pj.vy .vyw::after{display:none!important}
html body #main .pj.vy .vybar.vybl{position:relative;margin:-12px 18px 0!important;padding:10px 12px 12px 16px!important;min-height:58px;gap:12px;border-radius:0 0 14px 14px!important;
  background:linear-gradient(180deg,#0c0d0f 0,#1f2125 7px,#1a1b1e 60%,#141518 100%)!important;box-shadow:0 10px 18px -6px rgba(0,0,0,.6),inset 0 -1px 0 rgba(255,255,255,.05),inset 0 -3px 0 rgba(0,0,0,.25)!important}
html body #main .vybar.vybl::before{content:"";position:absolute;left:0;right:0;bottom:0;height:9px;border-radius:0 0 14px 14px;background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0));pointer-events:none}
html body #main .vybar.ov{outline:1.5px dashed rgba(127,178,255,.5)!important;outline-offset:-4px}
html body #main .vybar .vybt{font-size:11px;letter-spacing:.06em;color:#6f747c;flex-direction:column;align-items:flex-start;gap:2px;min-width:70px}html body #main .vybar .vybt .vyi{display:none}html body #main .vybar .vybt b{font-weight:600}html body #main .vybar .vybt small{border:0;padding:0;color:#8f949b;font-size:11px}
html body #main .vybar .vybs{gap:10px;padding:2px 2px 4px}
html body #main .vybar .vybs .vyk{flex:0 0 200px;background:linear-gradient(180deg,#24272c,#1c1e22)!important;border:1px solid rgba(255,255,255,.06)!important;border-left:3px solid var(--cc)!important;border-radius:7px!important;box-shadow:0 4px 8px rgba(0,0,0,.55),0 1px 0 rgba(255,255,255,.04) inset!important;color:#e7e8ea}
html body #main .vybar .vybs .vyk:hover{transform:translateY(-2px)}
html body #main .vybar .vybs .vyk b{font-size:12.5px;color:#f1f2f4}html body #main .vybar .vybs .vyk2{font-size:11px;color:#9ea3aa}
html body #main .vybar .vybml{color:#5f646c;font-size:10.5px;padding:0 0 0 6px}
html body #main .vybar .vyem{color:#5f646c;font-size:12px;font-style:italic}
.vytadd{flex:none;width:30px;height:30px;border-radius:8px;border:1px dashed rgba(255,255,255,.14);background:none;color:#8f949b;display:grid;place-items:center;cursor:pointer}.vytadd:hover{color:#fff;border-color:rgba(255,255,255,.3)}.vytadd .vyi{margin:0}
.vytdec{flex:none;display:flex;align-items:flex-end;gap:6px;padding:0 4px 2px 8px;opacity:.85}
.vytdec .mk{display:block;width:34px;height:7px;border-radius:4px 2px 2px 4px;background:linear-gradient(90deg,var(--c) 0 7px,#2c2f34 7px 26px,#3a3e44 26px)}.vytdec .mk.b{--c:#7fb2ff}.vytdec .mk.r{--c:#ff8a7a}
.vytdec .sp{display:block;width:38px;height:14px;border-radius:3px;background:linear-gradient(180deg,#3b3f45 0 4px,#c9b48a 4px);box-shadow:0 2px 3px rgba(0,0,0,.5)}
@media(max-width:700px){.vytdec{display:none}html body #main .vybar.vybl{margin:-12px 6px 0!important}}

/* podklady – skupiny */
html body #main .vymo .vydcols{grid-template-columns:1fr!important}
.vystg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.vyst2{display:flex;flex-direction:column;min-width:0;border-radius:12px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.05);padding:10px 10px 8px;transition:background .12s,border-color .12s}
.vyst2.em{background:transparent;border-style:dashed;border-color:rgba(255,255,255,.07)}.vyst2.ov{border-color:rgba(201,169,106,.7);background:rgba(201,169,106,.08)}
.vysth{display:flex;align-items:center;gap:9px;margin-bottom:6px}.vysth i{width:28px;height:28px;border-radius:8px;flex:none;display:grid;place-items:center;background:rgba(255,255,255,.05);color:#c9cdd2}.vysth i svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.vyst2.em .vysth i{color:#6f747c}.vysth>div{flex:1;min-width:0;display:flex;flex-direction:column}.vysth b{font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vysth span{font-size:11px;color:var(--muted)}
.vystu{width:26px;height:26px;border-radius:7px;display:grid;place-items:center;color:#8f949b;cursor:pointer;flex:none}.vystu:hover{background:rgba(255,255,255,.06);color:#fff}.vystu .vyi{margin:0!important;width:15px;height:15px}
.vystl{display:flex;flex-direction:column;gap:1px;min-height:22px}.vystl p{margin:2px 2px;font-size:11.5px;color:#5f646c}
.vyfr{display:flex;align-items:baseline;gap:8px;min-width:0;padding:4px 6px;border-radius:6px;text-decoration:none;color:var(--ink);font-size:12.5px;border:0;background:none;font-family:inherit;text-align:left;cursor:pointer}
.vyfr:hover{background:rgba(255,255,255,.05)}.vyfr span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px}.vyfr small{flex:none;font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}.vyfr.d span{color:#d8c79d}.vyfr .vyi{width:14px;height:14px;margin:0!important}
.vyfr[draggable=true]{cursor:grab}
.vyloose{margin-top:12px;border-radius:12px;border:1px dashed rgba(255,255,255,.09);padding:10px 12px}
.vylh{display:flex;align-items:center;gap:10px;margin-bottom:6px}.vylh b{font-size:12.5px}.vylh span{flex:1;font-size:11.5px;color:var(--muted)}
.vylr{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:2px 12px}.vylf{display:flex;align-items:center;gap:6px;min-width:0}.vylf .vyfr{flex:1}
.vylg2{flex:none;border:0;background:rgba(201,169,106,.1);color:#d8c79d;font:inherit;font-size:11px;padding:3px 8px;border-radius:6px;cursor:pointer;white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis}.vylg2:hover{background:rgba(201,169,106,.2)}
@media(max-width:1300px){.vystg{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.vystg{grid-template-columns:1fr}}
/* posun expedície – rovnaká výška tlačidiel */
.vymv{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.vymv>span{font-size:12.5px;color:var(--muted);margin-right:4px}
html body #main .vymv .btn{height:32px!important;min-height:32px;box-sizing:border-box;display:inline-flex!important;align-items:center;justify-content:center;padding-top:0!important;padding-bottom:0!important;line-height:1!important;margin:0!important;vertical-align:middle}
html body #main .vymv .btn .vyi{margin-top:0!important;vertical-align:0}

.vygh{all:unset;box-sizing:border-box;cursor:pointer;flex:0 0 180px;display:flex;flex-direction:column;gap:1px;padding:5px 9px;border-radius:7px;border:1px dashed rgba(255,255,255,.18);color:#b9bdc3;background:rgba(255,255,255,.015)}
.vygh:hover{border-color:rgba(215,183,121,.6);color:#efe3c8}.vygh b{font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vygh small{font-size:10.5px;color:#7d838b}
/* formulár položky – jednoduchý */
.vyn [hidden]{display:none!important}.vyn .vyi{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
html body #main .vyw .vym .vyk :is(.vyk2,.vyk3,.vyk4,.vyk5){display:none!important}html body #main .vyw .vym .vyk{padding:4px 8px 4px 9px!important;border-radius:6px!important}html body #main .vyw .vym .vyk b{font-size:12.5px!important;font-weight:600}
html body #main .vyw .vym .vyk1{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vyn .f{margin-bottom:14px}.vyn .f>label{display:block;font-size:12.5px;color:var(--muted);font-weight:500;margin-bottom:6px}
.vynp{position:relative}
.vynq{position:relative;display:flex;align-items:center}.vynq .vyi{position:absolute;left:12px;color:var(--muted);pointer-events:none}.vynq input{padding-left:36px!important;width:100%}
.vynsel{display:flex;align-items:center;gap:12px;padding:10px 12px 10px 14px;border-radius:10px;background:rgba(255,255,255,.035);border-left:3px solid #c9a96a}
.vynsel>div{flex:1;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px}.vynsel b{font-size:13px;font-weight:600;color:#c9a96a;font-variant-numeric:tabular-nums}.vynsel span{font-size:14px;color:var(--ink);overflow:hidden;text-overflow:ellipsis}.vynsel em{flex-basis:100%;font-style:normal;display:flex;gap:4px}
.vynl{position:absolute;left:0;right:0;top:100%;margin-top:4px;z-index:5;max-height:280px;overflow:auto;padding:4px;border-radius:10px;background:#1a1b1e;border:1px solid rgba(255,255,255,.08);box-shadow:0 14px 34px rgba(0,0,0,.5)}
.vynl button{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:baseline;gap:10px;width:100%;text-align:left;border:0;background:none;color:var(--ink);font:inherit;font-size:13.5px;padding:8px 10px;border-radius:7px;cursor:pointer}
.vynl button b{font-weight:600;color:#c9a96a;font-variant-numeric:tabular-nums;font-size:12.5px}.vynl button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vynl button small{color:var(--muted);font-size:12px;white-space:nowrap}
.vynl button.on,.vynl button:hover{background:rgba(255,255,255,.06)}.vynl p{margin:0;padding:10px;font-size:13px;color:var(--muted)}
.vynrow{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.vynrow input{flex:1;min-width:150px}
.vynseg{display:inline-flex;padding:3px;border-radius:9px;background:rgba(255,255,255,.04)}.vynseg button{border:0;background:none;color:var(--muted);font:inherit;font-size:13px;padding:6px 12px;border-radius:7px;cursor:pointer}.vynseg button.on{background:rgba(255,255,255,.09);color:var(--ink);font-weight:600}
.vynu{position:relative}.vynu input{width:100%;padding-right:38px!important}.vynu span{position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:12.5px;color:var(--muted);pointer-events:none}
.vynch{display:flex;flex-wrap:wrap;gap:6px}.vynch label{cursor:pointer}.vynch input{position:absolute;opacity:0;pointer-events:none}
.vynch span{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:8px;border:1px solid rgba(255,255,255,.09);font-size:13px;color:var(--ink2);transition:background .12s,border-color .12s}
.vynch span i{width:8px;height:8px;border-radius:50%}.vynch label:hover span{border-color:rgba(255,255,255,.18)}
.vynch input:checked+span{background:rgba(201,169,106,.13);border-color:rgba(201,169,106,.55);color:#efe3c8}.vynch input:focus-visible+span{outline:2px solid #c9a96a;outline-offset:1px}
.vyn textarea{resize:vertical;min-height:54px}
/* plná tabuľa + zásobník v jednom riadku + detail ako tabuľa */
html body main#main:has(.pj.vy){max-width:none!important;padding-bottom:18px!important}
html body #main .pj.vy{gap:12px}html body #main .vyprint{gap:12px}
html body #main .vyw{display:flex!important;flex-direction:column;min-height:0;box-sizing:border-box}
html body #main .vyw>.vyg{flex:1;min-height:0}html body #main .vyw>.vyg:not(.vym){grid-template-rows:auto repeat(5,minmax(0,1fr))!important}
html body #main .vyw>.vym{grid-template-columns:44px repeat(5,minmax(0,1fr))!important}
html body #main .vyw .vymh{padding:8px 12px!important}html body #main .vyw .vymh b{font-size:20px!important}
html body #main .vyw .vymw b{font-family:inherit!important;font-size:12px!important;color:#7d838c!important;font-weight:600!important}html body #main .vyw .vymw.td b{color:#c9a96a!important;text-decoration:none!important}
html body #main .vyw .vymd{gap:4px!important;padding:5px 6px 6px!important}html body #main .vyw .vymd.out{opacity:.38}
.vymn{display:flex;align-items:center;gap:6px;min-height:18px;font-size:12px;color:#8d939b;font-variant-numeric:tabular-nums;flex:none}.vymn span{font-weight:600}.vymn em{margin-left:auto;font-style:normal;font-size:11px;color:#86d6a2}
html body #main .vyw .vymd.td .vymn span{color:#1d170c;background:#d7b779;border-radius:6px;padding:0 6px}
.vymev{flex:none;display:block;width:100%;text-align:left;border:0;border-radius:4px;padding:1px 6px;font:inherit;font-size:11px;line-height:16px;cursor:pointer;background:color-mix(in srgb,var(--ec) 18%,#0d0f12);color:color-mix(in srgb,var(--ec) 70%,#fff);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body #main .vyw .vymd .vydh{display:none!important}
html body #main .vyw .vyd{overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.12) transparent}
html body #main .vyfb .vylg{margin-left:auto;font-size:11.5px;gap:6px 12px}
html body #main .vyw .vyd>.vyk{flex-shrink:0}
html body #main .vyw.vyd1 .vyd .vyk5{display:none!important}
html body #main .vyw.vyd2 .vyd :is(.vyk3,.vyk4){display:none!important}html body #main .vyw.vyd2 .vyd{gap:5px!important;padding:6px 7px!important}html body #main .vyw.vyd2 .vyd .vyk{padding:6px 9px 6px 10px!important}
html body #main .vyw.vyd3 .vyd .vyk2{display:none!important}html body #main .vyw.vyd3 .vyd .vysum{display:none}
@media(max-width:1599px){html body #main .vyfb .vylg{display:none}}
html body #main .vymo .pdtb{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important}
@media(max-width:900px){html body #main .vymo .pdtb{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
html body #main .vymo .pdc b{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}
html body #main .vybs .vyk{padding:5px 9px 5px 10px!important;font-size:12px!important}html body #main .vybs .vyk :is(.vyk3,.vyk4,.vyk5){display:none!important}
html body #main .vyhd{row-gap:4px}
html body #main .vybar{display:flex!important;align-items:center;gap:12px;padding:7px 8px 7px 14px!important;min-height:46px;box-sizing:border-box}
.vybt{display:flex;align-items:center;gap:7px;flex:none;font-size:13.5px}.vybt b{font-weight:600}.vybt small{font-size:11.5px;color:var(--muted);font-variant-numeric:tabular-nums;border:1px solid var(--line);border-radius:9px;padding:0 6px;line-height:16px}.vybt .vyi{color:var(--muted)}
.vybs{flex:1;min-width:0;display:flex;align-items:center;gap:8px;overflow-x:auto;scrollbar-width:thin;padding:2px 0}
.vybs .vyk{flex:0 0 220px;margin:0}.vybml{flex:none;font-size:11.5px;color:var(--muted);padding:0 2px 0 6px}.vybml::first-letter{text-transform:uppercase}.vybml:first-child{padding-left:0}
.vybs .vyem{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vymo{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:4vh 3vw;background:rgba(6,7,9,.74);animation:vymoIn .16s ease-out}
@keyframes vymoIn{from{opacity:0}to{opacity:1}}
html body #main .vymo .vydt{width:min(1120px,100%);max-height:100%;overflow:auto;box-sizing:border-box;padding:22px 26px 24px!important;gap:16px;border:12px solid #1b1c1f!important;border-bottom-width:22px!important;border-radius:16px!important;background:#121316!important;box-shadow:0 30px 80px rgba(0,0,0,.6)!important;animation:vydtIn .2s ease-out}
@keyframes vydtIn{from{transform:translateY(8px) scale(.99);opacity:.4}to{transform:none;opacity:1}}
html body #main .vymo .vydt1 h2{font-family:LNMarker,'Segoe Print',cursive;font-size:30px;font-weight:600;color:#f1f2f4;line-height:1.1}
html body #main .vymo .vydno{color:#c9a96a;letter-spacing:.02em}
html body #main .vymo .vyx{font-size:24px;width:34px;height:34px;border-radius:9px;color:#9aa0a8}
html body #main .vymo .vyx:hover{background:rgba(255,255,255,.06);color:#fff}
html body #main .vymo .pdtb{border-color:rgba(255,255,255,.06)!important;background:transparent!important}
@media(prefers-reduced-motion:reduce){.vymo,.vymo .vydt{animation:none!important}}
@media(max-width:700px){.vymo{padding:0}html body #main .vymo .vydt{border-width:0!important;border-radius:0!important;height:100%;padding:18px 16px!important}.vybs .vyk{flex-basis:180px}}
`;document.head.appendChild(css);
})();
