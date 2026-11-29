/* LNStatik – Projekty (nová verzia)
   Projekt = priečinok v OneDrive 1_Projekty vytvorený podľa šablóny štruktúry (TECTUM, LERAC…),
   prehľad (klient, obchodný zástupca, strecha), zmeny, podklady v priečinkoch a výpočty z Excelu. */
(function(){
const ROOT='1_Projekty';
const DEF_PH=[{id:'ods',n:'Odsúhlasenie',out:['Zameranie / overenie rozmerov','Návrh prepracovaný na odsúhlasenie','Odoslané klientovi','Odsúhlasené klientom']},{id:'zak',n:'Zákazka',out:['Zavetrovanie','Spoje dopočítané a doplnené','Prvky označené a prečíslované','Výrobné a montážne výkresy','Výpis spojovacieho materiálu','Projekt odovzdaný do výroby','Záloha zaplatená']},{id:'vyr',n:'Výroba',out:['Vyrobené']},{id:'mon',n:'Montáž',out:['Naložené a odvezené','Zmontované','Stavenisko odovzdané','Doplatok zaplatený']},{id:'end',n:'Ukončené',out:[]}];
const OLD_PH=['zam','ods','zal','real','end'];
const DEF_TPL={id:'std',kind:'zk',name:'Štandard',cpDir:'02_CP',phases:DEF_PH,calc:'05_Statika',tree:[{n:'01_Podklady'},{n:'02_CP'},{n:'03_Účto'},{n:'05_Statika'},{n:'06_Výroba'},{n:'07_Odovzdanie'},{n:'08_Fotky'}]};
// ---------- pomenovanie priečinka projektu (podľa šablóny) ----------
const PRE={
 krajina:{t:'list',label:'Krajina',opts:[['SK','Slovensko'],['CZ','Česko'],['AT','Rakúsko'],['HU','Maďarsko'],['PL','Poľsko'],['DE','Nemecko']]},
 typ:{t:'list',label:'Typ stavby',opts:[['RD','Rodinný dom'],['BD','Bytový dom'],['G','Garáž, terasa, altánok, menšie objekty, prístrešky'],['OB','Občianske stavby'],['PS','Priemyselné stavby'],['ČOV','Čistička odpadových vôd'],['PO','Poľnohospodárske stavby'],['IN','Inžinierske stavby'],['OM','Oporné múry'],['V','Výťah']]},
 char:{t:'list',label:'Charakter',opts:[['N','Novostavba'],['R','Rekonštrukcia'],['P','Prístavba'],['D','Nadstavba'],['O','Obnova']]},
 mesto:{t:'text',label:'Mesto',role:'place'},obj:{t:'text',label:'Objednávateľ',role:'client'},nazov:{t:'text',label:'Názov',role:'title'},
 text:{t:'text',label:'Vlastný text'},list:{t:'list',label:'Vlastný zoznam',opts:[]}};
const DEF_NAMING={no:'{YY}ZK{NNN}',spaces:'_',parts:[{id:'p1',k:'nazov',t:'text',label:'Názov',role:'title',sep:' - '}]};
const naming=t=>(t&&t.naming)||DEF_NAMING;
function nextNo(pat,yyo){const d=new Date(),yy=yyo&&/^\d{2}$/.test(yyo)?yyo:String(d.getFullYear()).slice(2),mm=String(d.getMonth()+1).padStart(2,'0');
  const m=pat.match(/N+/);const nl=m?m[0].length:3;const pre=pat.slice(0,m?m.index:pat.length).replace('{YY}',yy).replace('{MM}',mm).replace(/[{}]/g,'');const post=m?pat.slice(m.index+nl).replace(/[{}]/g,''):'';
  let mx=0;projs().forEach(p=>{const no=String(p.no||'');if(no.startsWith(pre)&&no.endsWith(post)){const n=parseInt(no.slice(pre.length,no.length-post.length||undefined),10);if(!isNaN(n)&&n>mx)mx=n}});
  return pre+String(mx+1).padStart(nl,'0')+post}
function folderName(t,no,vals){const N0=naming(t);const N=kindOf(t)==='cp'&&N0.spaces!=='-'?{...N0,spaces:'_'}:N0;const sp=v=>{let x=String(v).trim();if(N.spaces&&N.spaces!==' '){const c=N.spaces;x=x.replace(/\s+/g,c).split(c).filter(Boolean).join(c)}return x};
  let out=String(no||'');N.parts.forEach(pt=>{const v=vals[pt.id];if(v)out+=(out?pt.sep??'_':'')+sp(v)});return safe(out)}
const ROOF=[['typ','Typ strechy',['Plochá','Šikmá','Pultová','Oblúková','Iná']],['system','Systém / výrobca'],['krytina','Hydroizolácia / krytina'],['konstr','Nosná konštrukcia',['Betón','Trapézový plech','Drevo','Oceľ','Iná']],['ti','Tepelná izolácia'],['sklon','Sklon [°]'],['plocha','Plocha [m²]'],['vyska','Výška objektu [m]'],['rozmer','Pôdorys (d × š) [m]'],['oblast','Veterná / snehová oblasť']];
const ST=[['rozprac','Rozpracovaný','warn'],['cp','Cenová ponuka',''],['odovzdana','Odovzdaný','ok'],['fakturovana','Vyfakturovaný','ok'],['pozastavena','Pozastavený','bad'],['zamietnuta','Zamietnutý','bad'],['prijata','Ponuka prijatá','ok'],['poslana','Ponuka odoslaná','']];
const stName=k=>(ST.find(x=>x[0]===k)||[k,k,''])[1],stCls=k=>(ST.find(x=>x[0]===k)||[0,0,''])[2];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const safe=s=>String(s||'').replace(/[\\/:*?"<>|#%]/g,'-').replace(/\s+/g,' ').trim().slice(0,100);
const CP_NAMING={no:'{YY}CP{NNN}',spaces:'_',parts:[{id:'c1',k:'krajina',t:'list',label:'Krajina',opts:[['SK','Slovensko'],['HU','Maďarsko']],sep:'_'},{id:'c2',k:'typ',t:'list',label:'Typ stavby',opts:PRE.typ.opts,sep:'_'},{id:'c3',k:'obj',t:'text',label:'Objednávateľ',role:'client',sep:'_'},{id:'c4',k:'mesto',t:'text',label:'Mesto',role:'place',sep:'_'},{id:'c5',k:'text',t:'text',label:'Vlastná poznámka',sep:'_'}]};
const DEF_CP={id:'cpstd',kind:'cp',name:'Cenová ponuka',base:'1_Projekty/{YY}_CP',calc:'',tree:[{n:'Podklady'},{n:'Ponuka'}],naming:CP_NAMING};
const kindOf=t=>(t&&t.kind)||'zk';
const baseOf=(t,yy)=>String((t&&t.base)||ROOT).replace(/\{YY\}/g,/^\d{2}$/.test(yy||'')?yy:String(new Date().getFullYear()).slice(2)).replace(/\{YYYY\}/g,'20'+(/^\d{2}$/.test(yy||'')?yy:String(new Date().getFullYear()).slice(2)));
const tset=()=>S.items.tsettings||{ptpl:settings().ptpl,pcard:settings().pcard,ptplDef:settings().ptplDef,ptplDefCp:settings().ptplDefCp};
const saveT=ch=>save('tsettings',{kind:'tsettings',...tset(),...ch});
const can=k=>!window.AUTH||!AUTH.srv||AUTH.can(k);
const tpls=()=>{let t=(tset().ptpl||[]).map(x=>kindOf(x)==='cp'&&x.naming&&x.naming.parts&&x.naming.parts.length===1&&x.naming.parts[0].k==='nazov'?{...x,naming:JSON.parse(JSON.stringify(CP_NAMING))}:kindOf(x)==='cp'&&x.naming&&x.naming.spaces===' '?{...x,naming:{...x.naming,spaces:'_'}}:x).map(x=>kindOf(x)==='cp'&&/\/(00|\{YY\})_Cenove_ponuky$/.test(x.base||'')?{...x,base:x.base.replace(/(00|\{YY\})_Cenove_ponuky$/,'{YY}_CP')}:x);if(!t.length)t=[DEF_TPL];if(!t.some(x=>kindOf(x)==='cp'))t=[...t,DEF_CP];return t};
const phasesOf=p=>{const t=tplOf(p);return (t&&t.phases&&t.phases.length)?t.phases:DEF_PH};
const isCP=p=>p.typ==='cp';
const ST_CP=[['rozprac','Rozpracovaná','warn'],['poslana','Odoslaná',''],['prijata','Prijatá','ok'],['zamietnuta','Zamietnutá','bad']];
// ---------- priebeh CP: návrh → odsúhlasenie → projekt ----------
const WF={
 n_cak:{g:'navrh',n:'Návrh – čaká na projektanta',c:'warn',a:[['take','Prijímam úlohu – robím návrh','wf.design']]},
 n_rob:{g:'navrh',n:'Návrh – robí',c:'',a:[['ndone','Návrh je hotový','wf.design'],['release','Uvoľniť','wf.design']]},
 n_hot:{g:'navrh',n:'Návrh hotový – poslať investorovi',c:'ok',a:[['nsent','Odoslané investorovi','cp.status']]},
 n_inv:{g:'navrh',n:'Návrh u investora',c:'',a:[['nok','Investor súhlasí → odsúhlasenie','cp.status'],['nback','Investor chce zmeny','cp.status']]},
 o_cak:{g:'ods',n:'Odsúhlasenie – čaká na projektanta',c:'warn',a:[['otake','Prijímam úlohu – robím odsúhlasenie','wf.design']]},
 o_rob:{g:'ods',n:'Odsúhlasenie – robí',c:'',a:[['odone','Odsúhlasenie je hotové','wf.design'],['orelease','Uvoľniť','wf.design']]},
 o_hot:{g:'ods',n:'Odsúhlasenie hotové – poslať investorovi',c:'ok',a:[['osent','Odoslané investorovi','cp.status']]},
 o_inv:{g:'ods',n:'Odsúhlasenie u investora',c:'',a:[['ook','Investor potvrdil → projekt','cp.status'],['oback','Investor chce zmeny','cp.status']]}};
const wfOf=p=>p&&p.wf&&WF[p.wf.s]?p.wf:null;
const wfName=p=>{const w=wfOf(p);if(!w)return '';const d=WF[w.s];return (w.s==='n_rob'||w.s==='o_rob')&&w.byn?d.n+' '+w.byn:d.n};
const grpOf=p=>{const w=wfOf(p);if(w)return WF[w.s].g;if(isCP(p))return 'ine';return stateOf(p).act?'proj':'ine'};
const phName=p=>{const ph=phasesOf(p).find(x=>x.id===p.phase);return ph?ph.n:''};
function stateOf(p){if(isCP(p)&&wfOf(p)){return {n:wfName(p),c:WF[p.wf.s].c,act:true}}if(isCP(p)){const s=ST_CP.find(x=>x[0]===p.status)||ST_CP[0];return {n:s[0]==='rozprac'?'':s[1],c:s[2],act:['rozprac','poslana'].includes(p.status)}}
  if(p.tpl){const P=phasesOf(p),i=Math.max(0,P.findIndex(x=>x.id===p.phase)),last=i===P.length-1;return {n:P[i]?P[i].n:'',c:last?'ok':'',act:!last&&p.status!=='zamietnuta'}}
  return {n:stName(p.status),c:stCls(p.status),act:!['zamietnuta','fakturovana','odovzdana'].includes(p.status)}}
const fname=p=>String(pFolder(p)).split('/').pop();
const tplOf=p=>tpls().find(t=>t.id===p.tpl)||null;
const projs=()=>pList();
const isNew=p=>!!p.tpl;
const mkOf=p=>p&&p.mk==='hu'?'hu':'sk';
const myMk=()=>!window.AUTH||!AUTH.srv?'all':AUTH.admin?'all':((AUTH.me||{}).market||'sk');
const MKN={sk:'Slovensko',hu:'Maďarsko'};
// jemné čiarové ikony (rovnaký štýl ako bočný panel)
const ICP={eng:'<path d="M4 20L20 4v16z"/><path d="M14 20v-3M17 20v-6M10 14l1.5 1.5"/>',navrh:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',ods:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 14l2 2 4-4"/>',proj:'<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M10 21v-6h4v6"/>',ine:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 all:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 phase:'<path d="M4 12h4l3-6 4 12 3-6h2"/>',rep:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/>',year:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',client:'<path d="M4 21V5l8-2v18"/><path d="M12 9h8v12"/><path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>',
 market:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 4 16.5L3 13a1.5 1.5 0 0 1 2.6-1.4L8 14"/>',tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
 send:'<path d="M4 12l16-8-6 16-2-7z"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',team:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .7 3 2.6 3 6"/>'};
const ico=(k,cls)=>`<svg class="lni i-${k} ${cls||''}" viewBox="0 0 24 24" aria-hidden="true">${ICP[k]||''}</svg>`;window.LNI=ico;
// ---------- databáza objednávateľov ----------
const nkey=n=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const objs=()=>Object.entries(S.items).filter(([,v])=>v.kind==='objed').map(([id,v])=>({...v,id})).sort((a,b)=>(!!b.st-!!a.st)||String(a.name).localeCompare(String(b.name),'sk'));
const findObj=n=>{const k=nkey(n);return k?objs().find(o=>nkey(o.name)===k):null};
function objSave(name,st,mk){name=String(name||'').trim();if(!name)return;const o=findObj(name);
  if(o){if(st!==undefined&&!!o.st!==!!st){const{id,...d}=o;save(id,{...d,st:!!st})}return}
  save('ob_'+uid(),{kind:'objed',name,st:!!st,mk:mk||'sk',created:today()})}
// našepkávač objednávateľov (databáza + doterajšie CP a projekty)
function acList(){const m=new Map();objs().forEach(o=>m.set(nkey(o.name),{name:o.name,st:!!o.st,n:0}));projs().forEach(p=>{const k=nkey(p.client);if(!k)return;const e=m.get(k)||{name:String(p.client).trim(),st:false,n:0};e.n++;m.set(k,e)});return [...m.values()]}
function acBind(inp,box,pick){let L=[],ix=-1;const close=()=>{box.classList.remove('on');ix=-1};
  const draw=()=>{const q=nkey(inp.value);const all=acList();L=all.filter(o=>!q||nkey(o.name).includes(q)).sort((a,b)=>(nkey(a.name).startsWith(q)?0:1)-(nkey(b.name).startsWith(q)?0:1)||(b.st-a.st)||(b.n-a.n)||a.name.localeCompare(b.name,'sk')).slice(0,8);
    if(!L.length||(L.length===1&&nkey(L[0].name)===q)){close();return}
    box.innerHTML=L.map((o,i)=>`<button type="button" class="${i===ix?'on':''}" data-i="${i}">${o.st?'<i>★</i>':'<i></i>'}<span data-notr>${esc(o.name)}</span>${o.n?`<small>${o.n}×</small>`:''}</button>`).join('');box.classList.add('on')};
  inp.addEventListener('input',()=>{ix=-1;draw();pick(inp.value)});inp.addEventListener('focus',draw);inp.addEventListener('blur',()=>setTimeout(close,150));
  inp.addEventListener('keydown',e=>{if(!box.classList.contains('on'))return;if(e.key==='ArrowDown'){e.preventDefault();ix=Math.min(L.length-1,ix+1);draw()}else if(e.key==='ArrowUp'){e.preventDefault();ix=Math.max(0,ix-1);draw()}else if(e.key==='Enter'&&ix>=0){e.preventDefault();inp.value=L[ix].name;close();pick(inp.value)}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}},true);
  box.addEventListener('mousedown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();inp.value=L[+b.dataset.i].name;close();pick(inp.value)})}
const desOf=p=>[...new Set([...(p.des||[]),p.wf&&p.wf.byn,p.eng].filter(Boolean))];
const engPeople=()=>Object.values(window.PEOPLE||{}).filter(p=>p.active!==0&&(['projektant','hlavny'].includes(p.role)||/projekt|statik/i.test(p.roleName||'')||/statik|projekt/i.test(p.title||'')||String(p.dept||'').split(',').includes('projekcia'))).sort((a,b)=>String(a.name).localeCompare(String(b.name),'sk'));
const salesPeople=()=>Object.values(window.PEOPLE||{}).filter(p=>p.active!==0&&(p.role==='obchodnik'||p.role==='majitel'||p.owner||/obchod/i.test(p.roleName||'')||String(p.dept||'').split(',').some(d=>d==='obchod'||d==='vedenie'))).sort((a,b)=>String(a.name).localeCompare(String(b.name),'sk'));
const repFrom=pp=>pp?{name:pp.name||pp.login,login:pp.login,phone:pp.phone||'',email:pp.email||'',firm:'TECTUM NOVUM'}:{};
const objCount=n=>{const k=nkey(n);return projs().filter(p=>nkey(p.client)===k).length};   // projekty založené novou verziou

// ---------- priečinky podľa šablóny ----------
async function mkTree(base,nodes){for(const n of nodes||[]){const path=base+'/'+safe(n.n);await AUTH.mkdir(path);if(n.ch&&n.ch.length)await mkTree(path,n.ch)}}
const oldMake=window.pMakeFolders;
window.pMakeFolders=async function(id,quiet){const p=S.items[id];if(!p||!isNew(p))return oldMake(id,quiet);if(!pFs())return false;
  try{const T=tplOf(p)||DEF_TPL;const f=pFolder(p);await AUTH.mkdir(f);await mkTree(f,T.tree);if(!quiet)toast('Priečinky sú podľa šablóny '+T.name);if(S.proj===id)browse(id,'');return true}
  catch(e){console.warn(e);toast('Priečinky sa nepodarilo vytvoriť: '+e.message);return false}};

// ---------- zoznam ----------
const dueOf=p=>{if(!p.deadline||!stateOf(p).act)return '';const n=Math.round((new Date(p.deadline+'T12:00')-new Date(today()+'T12:00'))/864e5);return n<0?'over':n<=7?'soon':''};
function stepsOf(p){if(isCP(p)){const w=wfOf(p);const pos=w?(WF[w.s].g==='navrh'?(w.s==='n_cak'?0.5:1):2):p.zkId||p.status==='prijata'?3:p.status==='poslana'?2:1;return {n:3,cur:Math.ceil(pos),half:pos%1!==0,lbl:['Návrh','Odsúhlasenie','Projekt']}}
  const P=phasesOf(p);const i=Math.max(0,P.findIndex(x=>x.id===p.phase));return {n:P.length,cur:p.tpl?i+1:(stateOf(p).act?1:P.length),half:false,lbl:P.map(x=>x.n)}}
const stepBar=p=>{const st=stepsOf(p);return `<span class="pvsb" title="${esc(st.lbl.join(' → '))}">${Array.from({length:st.n},(_,k)=>`<i class="${k+1<st.cur?'d':k+1===st.cur?(st.half?'h':'c'):''}"></i>`).join('')}</span>`};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')&&document.getElementById('pjq')){e.preventDefault();document.getElementById('pjq').focus()}});
// ---------- skupiny (Návrh – Odsúhlasenie – Projekt – Iné – Všetky) a pod-filter pre návrh/odsúhlasenie ----------
const GT=[['navrh','Návrh','#E0A33A'],['ods','Odsúhlasenie','#6FA3D8'],['proj','Projekt','#4FB57F'],['ine','Iné','#8E9399'],['all','Všetky','#9AA0A6']];
const SUBS=[['cak','Čaká na projektanta'],['rob','Rozpracované'],['hot','Hotové / u investora'],['','Všetky']];
const subDef=()=>can('wf.design')?'cak':'';
const subOk=(p,sub)=>{if(!sub)return true;const w=wfOf(p);if(!w)return false;const t=w.s.slice(2);return sub==='cak'?t==='cak':sub==='rob'?t==='rob':t==='hot'||t==='inv'};
const inGrp=(p,st,sub)=>(st==='all'||!st||grpOf(p)===st)&&(!(st==='navrh'||st==='ods')||subOk(p,sub));
function tilesHtml(all,F,fn){return `<div class="pvtb">${GT.map(([v,n,c])=>{const k=v==='all'?all.length:all.filter(p=>grpOf(p)===v).length;return `<button class="pvc1 ${(F.st||'all')===v?'on':''}" style="--c:${c}" onclick="${fn}('${v}')"><span>${n==='Odsúhlasenie'?'<em class="pvlo">Odsúhlasenie</em><em class="pvsh">Odsúhl.</em>':n}</span><b>${k}</b></button>`}).join('')}</div>
  ${F.st==='navrh'||F.st==='ods'?`<div class="pvsub">${SUBS.map(([v,n])=>{if(F.st==='ods')n={cak:'Voľné – prevezme ktokoľvek',rob:'Robí projektant',hot:'Hotové / u investora'}[v]||n;const k=all.filter(p=>grpOf(p)===F.st&&subOk(p,v)).length;return `<button class="${(F.sub||'')===v?'on':''}" onclick="${fn}('${F.st}','${v}')">${n}<b>${k}</b></button>`}).join('')}</div>`:'<div class="pvsub pvsub0"></div>'}`}
function pick(v,sub){const F=S.pFl;F.st=v;F.sub=sub!==undefined?sub:(v==='navrh'||v==='ods'?subDef():'');render()}
function hpick(v,sub){const F=S.hb||(S.hb={});F.st=v;F.sub=sub!==undefined?sub:(v==='navrh'||v==='ods'?subDef():'');render()}
const PSEEN=()=>{try{return JSON.parse(localStorage.getItem('lns_pseen')||'{}')}catch(e){return {}}};
function pseen(id){const P=PSEEN();const d=new Date(),q=n=>String(n).padStart(2,'0');P[id]=`${d.getFullYear()}-${q(d.getMonth()+1)}-${q(d.getDate())}T${q(d.getHours())}:${q(d.getMinutes())}`;try{localStorage.setItem('lns_pseen',JSON.stringify(P))}catch(e){}}
function pChg(p){const m=(window.AUTH&&AUTH.me)||{},t=PSEEN()[p.id],wk=new Date(Date.now()-7*864e5).toISOString().slice(0,10);const nd=x=>String(x||'').replace(' ','T').slice(0,16);
  const L=(p.log||[]).filter(l=>l.by&&l.by!==m.login&&l.by!==m.name&&l.byn!==m.name&&(t?nd(l.d)>t:nd(l.d)>=wk));return {n:L.length,last:L[L.length-1]||{}}}
// Projekcia v Kancelárii: výňatok z Projektov podľa profesie prihláseného
function board(){const meL=((window.AUTH&&AUTH.me)||{}).login||'',meN=((window.AUTH&&AUTH.me)||{}).name||'';const P=(window.PEOPLE||{})[meL]||{};const dept=String(P.dept||'').split(',');
  const adm=!window.AUTH||!AUTH.srv||AUTH.admin;
  const R=[['proj','Projektant',adm||can('wf.design')||dept.includes('projekcia')],['obch','Obchod',adm||can('cp.create')||dept.includes('obchod')],['vyr','Výroba',adm||can('vyr.view')||dept.includes('vyroba')],['mon','Montáž',adm||dept.includes('montaz')]].filter(x=>x[2]);
  if(!R.length)return '';let v=S.hbV||(()=>{try{return localStorage.getItem('lns_hbv')}catch(e){return ''}})();if(!R.some(x=>x[0]===v))v=R[0][0];
  const act=projs().filter(p=>!(window.AUTH&&AUTH.srv&&AUTH.admin)||p.ws!=='private').filter(p=>!['done','sleep'].includes(stageOf(p)));act.forEach(p=>p._i=stepOf(p));
  const isMe=n=>!AUTH||!AUTH.srv||n===meN;const rep=p=>!window.AUTH||!AUTH.srv||(p.rep||{}).login===meL||(p.rep||{}).name===meN;const des=p=>desOf(p).includes(meN)||((p.wf||{}).by===meL);
  const by=f=>act.filter(f).sort((a,b)=>a._i-b._i||String(b.no).localeCompare(String(a.no),'sk',{numeric:true}));
  let G=[];const w=p=>wfOf(p)||{};
  if(v==='proj')G=[['Na mne',by(p=>(p._i===0&&/_rob$|_hot$/.test(w(p).s||'')&&des(p))||((p._i===1||p._i===2)&&des(p))),'Nič nečaká – vezmi si niečo z voľných úloh.'],
    ['Voľné úlohy',by(p=>(p._i===0&&/_cak$/.test(w(p).s||''))||((p._i===1||p._i===2)&&!desOf(p).length)),'Žiadna voľná úloha.'],
    ['U klienta',by(p=>p._i===0&&/_inv$/.test(w(p).s||'')&&des(p)),'']];
  if(v==='obch')G=[['Na mne',by(p=>p._i===0&&rep(p)&&p.status!=='poslana'&&!/_(cak|rob|inv)$/.test(w(p).s||'')),'Všetky tvoje ponuky sú vybavené.'],
    ['Čaká na objednávateľa',by(p=>p._i===0&&rep(p)&&p.status==='poslana'),''],
    ['Čaká na projektanta',by(p=>p._i===0&&rep(p)&&/_(cak|rob)$/.test(w(p).s||'')),''],
    ['Moje zákazky',by(p=>p._i>0&&rep(p)),'']];
  if(v==='vyr')G=[['Pripravujú sa – naplánuj na tabuľu',by(p=>p._i===1||p._i===2),'Nič sa nepripravuje.'],['Vo výrobe',by(p=>p._i===3),''],['Na montáži',by(p=>p._i===4),'']];
  if(v==='mon')G=[['Na montáži',by(p=>p._i===4),'Teraz nie je nič na montáži.'],['Prídu z výroby',by(p=>p._i===3),'']];
  const all3=[...new Set(G.flatMap(g=>g[1]))];const stp=S.hbStep;const cnt=PATH.map((_,k)=>all3.filter(p=>p._i===k).length);
  if(stp!==undefined&&stp!=='')G=G.map(g=>[g[0],g[1].filter(p=>p._i===+stp),g[2]]);
  const head=`<div class="pbhd"><span></span><span class="pbtk hd">${PATH.map((n,k)=>`<button class="${String(stp)===String(k)?'on':''}" onclick="S.hbStep=S.hbStep===${k}?'':${k};render()" aria-pressed="${String(stp)===String(k)}"><b>${n}</b><small>${cnt[k]}</small></button>`).join('')}</span><span></span><span></span><span></span></div>`;
  return `<section class="pbx3">${R.length>1?`<div class="pqseg pbrole">${R.map(([k,n])=>`<button class="${v===k?'on':''}" onclick="S.hbV='${k}';try{localStorage.setItem('lns_hbv','${k}')}catch(e){};render()">${n}</button>`).join('')}</div>`:''}
    <div class="pbls">${head}${G.filter(g=>g[1].length||g[2]).map(([t,L,em])=>`<div class="pbgt"><b>${t}</b><span>${L.length||''}</span></div>${L.length?L.slice(0,25).map(p=>pbRow(p,'act')).join(''):`<p class="pqem">${em}</p>`}`).join('')}
    <button class="hlink pbm" onclick="go('projekty')">Všetky projekty ›</button></div></section>`}
// rozbalený riadok na Môj panel: všetko, čo potrebuje projektant
function brief(p){const id=p.id,w=wfOf(p),r=p.rep||{};
  const acts=w?WF[w.s].a.filter(([k,,perm])=>can(perm)):[];
  const cell=(l,v)=>v?`<div><span>${l}</span><b data-notr>${v}</b></div>`:'';
  const head=`<div class="pbb-h"><div class="pbb-k">${cell('Objednávateľ',esc(p.client||''))}${cell('Miesto',esc(p.place||''))}${cell('Obchodný zástupca',esc(r.name||'')+(r.phone?` · <a href="tel:${esc(r.phone)}" onclick="event.stopPropagation()">${esc(r.phone)}</a>`:''))}${cell('Termín',p.deadline?esc(fd(p.deadline)):'')}</div>
    <div class="pbb-a">${acts.map(([k,n],i)=>`<button class="btn sm ${i===0?'p':''}" onclick="PJ.wf('${id}','${k}')">${esc(n)}</button>`).join('')}<button class="btn sm" onclick="S.proj='${id}';S.pTpl=false;go('projekty');scrollTo(0,0)">Otvoriť celé ›</button></div></div>`;
  let body='';
  if(isCP(p)&&window.CPQ&&CPQ.brief)body=CPQ.brief(id);
  else{const C=cardsOf(p);body=`${p.phase?`<div class="pbb-ph">Fáza: <b>${esc(phName(p))}</b></div>`:''}${C.length?`<div class="pbb-cards">${C.map(c=>`<div class="pbb-c"><h5 data-notr>${esc(c.title)}</h5>${(c.rows||[]).filter(x=>x.v).map(x=>`<div><span>${esc(x.l)}</span><b data-notr>${esc(x.v)}</b></div>`).join('')||'<p class="dim">Prázdne.</p>'}</div>`).join('')}</div>`:'<p class="dim">K projektu zatiaľ nie sú karty s údajmi.</p>'}${p.note?`<p class="pbb-note">${esc(p.note)}</p>`:''}`;
    {const cid=(p.cpIds||[]).filter(c=>S.items[c]).slice(-1)[0];if(cid&&window.CPQ&&CPQ.brief)body+=`<div class="pbb-sec"><h5>Údaje z cenovej ponuky ${esc(S.items[cid].no||'')}</h5></div>`+CPQ.brief(cid)}
    if(can('files.view'))setTimeout(()=>briefFiles(id),0);body+=`<div class="pbb-sec"><h5>Súbory projektu</h5><div id="brf-${id}" class="pbb-fs"><p class="dim">Načítavam…</p></div></div>`}
  return `<div class="pbb">${head}${body}</div>`}
async function briefFiles(id){const b=document.getElementById('brf-'+id),p=S.items[id];if(!b||!p)return;if(!pFs()){b.innerHTML='<p class="dim">OneDrive nie je pripojený.</p>';return}
  try{const it=await AUTH.listDir(pFolder(p));const b2=document.getElementById('brf-'+id);if(!b2)return;if(!it){b2.innerHTML='<p class="dim">Priečinok projektu ešte neexistuje.</p>';return}
    const dirs=it.filter(x=>x.folder).sort((a,b)=>a.name.localeCompare(b.name,'sk'));b2.innerHTML=`<div class="pjfl">${dirs.map(x=>`<button class="pjfi d" onclick="S.proj='${id}';S.pDir='${esc(x.name.replace(/'/g,"\\'"))}';go('projekty');scrollTo(0,0)"><svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg><span>${esc(x.name)}</span></button>`).join('')}</div>`}
  catch(e){const b2=document.getElementById('brf-'+id);if(b2)b2.innerHTML='<p class="dim">Súbory sa nepodarilo načítať.</p>'}}
const SORTS=[['no','Číslo'],['nm','Názov'],['pr','Postup'],['rep','Zástupca'],['st','Stav'],['cl','Objednávateľ'],['dl','Termín']];
const sortK=F=>F.sort==='no2'?'no':(F.sort||'no'),sortD=F=>F.dir||(F.sort==='no2'?'asc':(F.sort||'no')==='no'?'desc':'asc');
const progOf=p=>{if(isCP(p))return ['rozprac','poslana','prijata'].indexOf(p.status)/3;const P=phasesOf(p),i=P.findIndex(x=>x.id===p.phase);return (i<0?0:i)/Math.max(1,P.length)+(p.status==='odovzdana'||p.status==='fakturovana'?1:0)};
function flip(){const F=S.pFl||(S.pFl={});F.sort=sortK(F);F.dir=sortD(F)==='asc'?'desc':'asc';render()}
function srt(k){const F=S.pFl||(S.pFl={});if(sortK(F)===k)F.dir=sortD(F)==='asc'?'desc':'asc';else{F.sort=k;F.dir=k==='no'?'desc':'asc'}render()}
const sh=(k,n,F)=>`<button class="pvhs ${sortK(F)===k?'on':''}" onclick="PJ.srt('${k}')" title="Zoradiť – klik znova obráti poradie">${n}${sortK(F)===k?(sortD(F)==='asc'?' ↑':' ↓'):''}</button>`;
// ---------- zoznam: cesta zákazky (ponuka → príprava → výkresy → výroba a montáž → ukončené) ----------
const STG=[
 ['cp','Cenové ponuky','Návrh, nacenenie a čakanie na odpoveď klienta','<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h6M9 16h4"/>'],
 ['prep','Príprava projektu','Zameranie, krov na odsúhlasenie, potvrdenie klientom','<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'],
 ['draw','Výrobné a montážne výkresy','Podklady pre výrobu a montáž','<rect x="3" y="4" width="18" height="14" rx="1.5"/><path d="M7 18v3M17 18v3M7 9h6M7 13h10"/>'],
 ['make','Výroba a montáž','Naplánované vo výrobe, expedícia, montáž','<path d="M3 21V10l6 4V10l6 4V6l6 4v11z"/>'],
 ['sleep','Odložené','Ponuky bez odpovede a pozastavené – kedykoľvek sa dajú obnoviť','<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="8.5"/>'],
 ['done','Ukončené','Archív – vyhľadávanie aj v starších projektoch','<path d="M4 7h16v13H4z"/><path d="M3 4h18v3H3zM10 11h4"/>']];
const ND=x=>String(x||'').replace(' ','T').slice(0,10);
const lastAct=p=>[...(p.log||[]).map(l=>ND(l.d)),ND((p.wf||{}).at),ND(p.created),ND(p.wake)].filter(Boolean).sort().pop()||'';
const agoD=d=>d?Math.max(0,Math.round((new Date(today()+'T12:00')-new Date(d+'T12:00'))/864e5)):null;
const vyrOf=p=>{let r=null;for(const [k,v] of Object.entries(S.items))if(v&&v.kind==='vyr'&&v.pid===p.id){if(!r||(v.date||'')>(r.date||''))r=v}return r};
function stageOf(p){const st=stateOf(p);if(isCP(p)&&p.zkId)return 'done';if(!st.act&&p.status!=='pozastavena')return 'done';
  if(p.sleep||p.status==='pozastavena')return 'sleep';
  if(isCP(p)){if(!wfOf(p)&&p.status==='poslana'&&agoD(lastAct(p))>60)return 'sleep';return 'cp'}
  if(vyrOf(p))return 'make';
  const ph=(phasesOf(p).find(x=>x.id===p.phase)||{});const t=(ph.id||'')+' '+(ph.n||'');
  if(/v[ýy]rob[ay]?\b(?!n)|mont[áa][žz]|exped/i.test(ph.n||''))return 'make';
  if(/real|v[ýy]kres|v[ýy]robn/i.test(t))return 'draw';
  return 'prep'}
// podkrok v rámci časti + poradie
function subOf(p,g){if(g==='cp'){const w=wfOf(p);if(w){const d=WF[w.s];const who=(w.s==='n_rob'||w.s==='o_rob')&&w.byn?' · '+w.byn.split(' ')[0]:'';return d.g==='navrh'?[1,'Návrh',{n_cak:'čaká na projektanta',n_rob:'robí sa'+who,n_hot:'hotový – poslať',n_inv:'u investora'}[w.s]]:[2,'Odsúhlasenie',{o_cak:'čaká na projektanta',o_rob:'robí sa'+who,o_hot:'hotové – poslať',o_inv:'u investora'}[w.s]]}
    if(p.status==='prijata')return [4,'Prijaté – založiť projekt','klient prijal ponuku'];return p.status==='poslana'?[3,'Odoslané klientovi','čaká na odpoveď']:[0,'Nacenenie','rozpracovaná']}
  if(g==='make'){const v=vyrOf(p);if(v){if(v.done)return [3,'Expedované / montáž',v.date?'expedované '+fd(v.date):'expedované'];if(v.date)return [2,'Vo výrobe','expedícia '+fd(v.date)];return [1,'V zásobníku výroby',v.month?'plán '+v.month.slice(5)+'/'+v.month.slice(2,4):'bez termínu']}const P=phasesOf(p),i=P.findIndex(x=>x.id===p.phase);return [i,phName(p)||'Výroba','']}
  if(g==='prep'||g==='draw'){if(!p.tpl)return [0,stName(p.status)||'Rozpracované',''];const P=phasesOf(p),i=Math.max(0,P.findIndex(x=>x.id===p.phase)),ph=P[i];const dn=(p.done||{})[ph.id]||{};const n=(ph.out||[]).filter((o,k)=>dn[k]).length;return [i,ph.n,ph.out&&ph.out.length?`${n}/${ph.out.length} hotové`:'']}
  if(g==='sleep')return [isCP(p)?0:1,isCP(p)?'Ponuky bez odpovede':'Pozastavené projekty',''];
  return [0,'',''];}
function nextOf(p,g){const id=p.id;
  if(g==='cp'){const w=wfOf(p);if(w&&(w.s==='n_cak'||w.s==='o_cak')&&can('wf.design'))return ['Prijímam úlohu',`PJ.wf('${id}','${w.s==='n_cak'?'take':'otake'}')`];
    if(w){const f=cpFlow(id);const a=f.acts.find(x=>x[2])||null;return a?[a[0],a[1]]:null}
    const c=cpc(p);if(p.status==='prijata')return can('zk.create')?['Založiť zákazku',`PJ.toProject('${id}')`]:null;
    if(p.status==='poslana')return can('cp.status')?['Prijal',`PJ.set('${id}',{status:'prijata'})`,0,['Chce úpravu',`PJ.cpRev('${id}')`]]:null;
    if(!can('cp.edit'))return null;for(const [k,n] of CPS.slice(0,2))if(!c[k])return ['✓ '+n,`PJ.cpChk('${id}','${k}')`,1];
    if(!cpReady(p))return ['Vyplniť parametre',`S.proj='${id}';render();scrollTo(0,0)`];
    if(!c.nac)return ['✓ Nacenené',`PJ.cpChk('${id}','nac')`,1,['Chcem návrh',`PJ.wfStart('${id}','n_cak')`]];
    return can('cp.status')?['Odoslané objednávateľovi',`PJ.set('${id}',{status:'poslana'})`]:null}
  if(p.tpl){const P=phasesOf(p),i=Math.max(0,P.findIndex(x=>x.id===p.phase)),ph=P[i],d=(p.done||{})[ph.id]||{};const k=(ph.out||[]).findIndex((_,j)=>!d[j]);
    if(k>=0&&can('zk.done'))return ['✓ '+ph.out[k],`PJ.done('${id}','${ph.id}',${k},true)`,1];
    if(k<0&&i<P.length-1&&can('zk.phase'))return ['Ďalej: '+P[i+1].n,`PJ.phase('${id}','${P[i+1].id}')`]}
  return null}
function cpChk(id,k){const o={...S.items[id]};o.cpc={...(o.cpc||{}),[k]:true};o.log=[...(o.log||[]),{id:uid(),k:'odovz',d:nowLocal(),t:'Hotové: '+(CPS.find(x=>x[0]===k)||[0,k])[1]}];save(id,o)}
function cpTg(id,k){const o={...S.items[id]};o.cpc={...(o.cpc||{}),[k]:!(o.cpc||{})[k]};save(id,o)}
function cpRev(id){const o={...S.items[id]};o.ver=(o.ver||1)+1;o.status='rozprac';o.cpc={...(o.cpc||{}),nac:false};o.log=[...(o.log||[]),{id:uid(),k:'zmena',d:nowLocal(),t:'Objednávateľ chce úpravu – nová verzia CP č. '+o.ver}];save(id,o);toast('Nová verzia CP č. '+o.ver)}
// jednorazový prechod na novú cestu zákazky (spustí administrátor)
function migrateFlow(){if(!(window.AUTH&&AUTH.srv&&AUTH.admin)||tset().flow===2||migrateFlow.run)return;migrateFlow.run=1;
  const T=tpls().map(t=>{if(kindOf(t)!=='zk')return t;const ids=(t.phases||[]).map(x=>x.id).join(',');return !t.phases||ids===OLD_PH.join(',')?{...t,phases:JSON.parse(JSON.stringify(DEF_PH))}:t});
  const ok=new Set(T.filter(t=>kindOf(t)==='zk'&&t.phases.map(x=>x.id).join(',')===DEF_PH.map(x=>x.id).join(',')).map(t=>t.id));
  let n=0;projs().forEach(p=>{if(isCP(p)||!p.tpl||!ok.has(p.tpl)||!OLD_PH.includes(p.phase))return;const D=p.done||{},od=D.ods||{},oz=D.zal||{},orl=D.real||{};const all=k=>Object.fromEntries(DEF_PH.find(x=>x.id===k).out.map((_,j)=>[j,true]));let ph,done={};
    if(p.phase==='zam'){ph='ods';done.ods={0:!!(D.zam||{})[0]}}
    else if(p.phase==='ods'){ph='ods';done.ods={0:true,1:!!od[0],2:!!od[1],3:!!od[2]}}
    else if(p.phase==='zal'){ph='zak';done.ods=all('ods');done.zak={6:!!oz[1]}}
    else if(p.phase==='real'){ph='zak';done.ods=all('ods');done.zak={3:!!orl[1],4:!!orl[2],6:true}}
    else{ph='end';['ods','zak','vyr','mon'].forEach(k=>done[k]=all(k))}
    const o={...p,phase:ph,done};delete o.id;o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowLocal(),t:'Prechod na novú cestu zákazky – fáza: '+DEF_PH.find(x=>x.id===ph).n}];save(p.id,o);n++});
  saveT({ptpl:T,flow:2});if(n)toast('Projekty prevedené na novú cestu: '+n)}
// cesta zákazky – pevné kroky, rovnaké pre všetky
const PATH=['CP','Odsúhlasenie','Zákazka','Výroba','Montáž'];
const CPS=[['pod','Podklady uložené'],['doh','Dohoda zapísaná'],['nac','Nacenené']];
const cpc=p=>p.cpc||{};const cpReady=p=>!window.CPQ||!CPQ.ready||CPQ.ready(p);
function stepOf(p){if(isCP(p))return 0;const id=p.phase||'';const M={ods:1,zam:1,zak:2,zal:2,real:2,vyr:3,mon:4,end:5};if(M[id]!==undefined&&(OLD_PH.includes(id)||DEF_PH.some(x=>x.id===id)))return M[id];
  const ph=(phasesOf(p).find(x=>x.id===id)||{}),t=((ph.n||'')+' '+id).toLowerCase();
  if(/mont/.test(t))return 4;if(/v[ýy]rob[ay]?(\s|$)/.test(t))return 3;if(/z[áa]k|real|v[ýy]kres|z[áa]loh/.test(t))return 2;return 1}
function noteOf(p,i){const d=agoD(lastAct(p));
  if(i===0){const w=wfOf(p);if(w){const by=w.byn?w.byn.split(' ')[0]:'';return {n_cak:'návrh – čaká na projektanta',n_rob:'návrh robí '+by,n_hot:'návrh hotový – naceniť',n_inv:'návrh u objednávateľa',o_cak:'odsúhlasenie – čaká na projektanta',o_rob:'odsúhlasenie robí '+by,o_hot:'odsúhlasenie hotové',o_inv:'odsúhlasenie u klienta'}[w.s]||''}
    const c=cpc(p),v=p.ver>1?' · verzia '+p.ver:'';if(p.status==='prijata')return 'prijatá – založiť zákazku';if(p.status==='poslana')return 'u objednávateľa'+(d!==null?' '+d+' d':'')+v;
    if(!c.pod||!c.doh)return 'zadanie';if(!cpReady(p))return 'chýbajú parametre';return 'nacenenie'+v}
  if(i===3){const v=vyrOf(p);if(v&&v.done)return 'expedované'+(v.date?' '+fd(v.date):'');if(v&&v.date)return 'výroba · expedícia '+fd(v.date);if(v)return 'v zásobníku výroby'}
  if(!p.tpl)return stName(p.status)||'';const P=phasesOf(p),ph=P.find(x=>x.id===p.phase)||P[0],dn=(p.done||{})[ph.id]||{};const k=(ph.out||[]).findIndex((_,j)=>!dn[j]);
  const n=(ph.out||[]).length,h=(ph.out||[]).filter((_,j)=>dn[j]).length;return k>=0?`${h}/${n} · ${ph.out[k].toLowerCase()}`:'hotové'}
const pbRest=p=>{const n=fname(p),no=String(p.no||'');return n.startsWith(no)?n.slice(no.length).replace(/^[\s_\-–]+/,'').replace(/_/g,' '):n};
const pbTrack=(i,note,dim)=>`<span class="pbtk${dim?' dim':''}" style="--i:${i}">${PATH.map((_,k)=>`<i class="${k<i?'d':k===i?'c':''}"></i>`).join('')}<em style="grid-column:${Math.min(i+1,PATH.length)}" class="${i>=PATH.length-1?'r':i>=PATH.length-2&&i<PATH.length?'r':i<=1?'l':''}">${esc(note)}</em></span>`;
function pbRow(p,kind){const i=kind==='done'?PATH.length:kind==='sleep'?stepOf(p):(p._i!==undefined?p._i:stepOf(p));const who=i===0?((p.rep||{}).name||''):(desOf(p)[0]||(p.rep||{}).name||'');
    const ag=agoD(lastAct(p)),nx=kind==='act'?nextOf(p,i===0?'cp':'prep'):null;const lk=isCP(p)&&p.zkId?S.items[p.zkId]:null;
    const note=kind==='done'?(lk?'pokračuje v '+(lk.no||'projekte'):'ukončené'):kind==='sleep'?(isCP(p)?'bez odpovede '+(ag||0)+' d':'pozastavené'):noteOf(p,i);
    return `<div class="pbr2${kind!=='act'?' mut':''}" role="button" tabindex="0" onclick="S.proj='${p.id}';render();scrollTo(0,0)" onkeydown="if(event.key==='Enter')this.click()">
      <span class="pbnm"><b data-notr>${esc(pbRest(p)||'—')}</b><small><span class="pbno">${esc(p.no||'')}</span>${esc([p.client,p.place].filter(Boolean).join(' · '))}</small></span>
      ${pbTrack(Math.min(i,PATH.length),note,kind!=='act')}
      <span class="pbwho" data-notr>${esc(who)}</span>
      <span class="pbact">${kind==='sleep'&&can(isCP(p)?'cp.edit':'zk.edit')?`<button class="pqwk" onclick="event.stopPropagation();PJ.wake('${p.id}')">Obnoviť</button>`:nx?`${nx[3]?`<button class="pqn2" onclick="event.stopPropagation();${nx[3][1]}">${esc(nx[3][0])}</button>`:''}<button class="pqnx${nx[2]?' ck':''}" onclick="event.stopPropagation();${nx[1]}">${esc(nx[0])}</button>`:''}</span>
      <span class="pqa${kind==='act'&&ag>21?' st':''}">${ag===null?'':ag===0?'dnes':ag===1?'včera':ag+' d'}</span></div>`}
function vList(){setTimeout(migrateFlow,600);
  const q=(S.pQ||'').toLowerCase().trim(),Fl=S.pFl=S.pFl||{};
  const all=projs().filter(p=>!(window.AUTH&&AUTH.srv&&AUTH.admin)||p.ws!=='private');
  const yr=p=>String(p.created||'').slice(0,4)||('20'+String(p.no||'').slice(0,2));
  const meN=((window.AUTH&&AUTH.me)||{}).name||'',meL=((window.AUTH&&AUTH.me)||{}).login||'';
  const mine=p=>(p.rep||{}).login===meL||(p.rep||{}).name===meN||desOf(p).includes(meN)||(p.wf||{}).by===meL;
  const okF=p=>(!Fl.mine||mine(p))&&(Fl.step===undefined||Fl.step===''||stageOf(p)==='done'||stageOf(p)==='sleep'||stepOf(p)===+Fl.step);
  const okQ=p=>!q||[p.no,fname(p),p.title,p.client,p.place,(p.rep||{}).name,(p.rep||{}).firm,...desOf(p),...(p.cpIds||[]).map(c=>(S.items[c]||{}).no),...Object.values(p.parts||{})].join(' ').toLowerCase().includes(q);
  const shown=all.filter(p=>okF(p)&&okQ(p));
  const act=[],slp=[],dne=[];shown.forEach(p=>{const g=stageOf(p);(g==='done'?dne:g==='sleep'?slp:act).push(p)});
  act.forEach(p=>p._i=stepOf(p));act.sort((a,b)=>a._i-b._i||String(b.no).localeCompare(String(a.no),'sk',{numeric:true}));
  const cnt=PATH.map((_,i)=>all.filter(p=>!['done','sleep'].includes(stageOf(p))&&stepOf(p)===i&&(!Fl.mine||mine(p))).length);
  const head=`<div class="pbhd"><span></span><span class="pbtk hd">${PATH.map((n,k)=>`<button class="${String(Fl.step)===String(k)?'on':''}" onclick="S.pFl.step=S.pFl.step===${k}?'':${k};render()" aria-pressed="${String(Fl.step)===String(k)}"><b>${n}</b><small>${cnt[k]}</small></button>`).join('')}</span><span></span><span></span><span></span></div>`;
  const drawer=(k,title,L)=>{const open=q||(S.pqOpen||{})[k];if(!L.length)return '';const lim=S.pqLim||40;
    return `<section class="pbdr"><button class="pbdh" onclick="S.pqOpen={...(S.pqOpen||{}),${k}:!(S.pqOpen||{}).${k}};render()"><b>${title}</b><span>${L.length}</span><i>${open?'Skryť':'Zobraziť'}</i></button>${open?L.sort((a,b)=>String(b.no).localeCompare(String(a.no),'sk',{numeric:true})).slice(0,lim).map(p=>pbRow(p,k)).join('')+(L.length>lim?`<button class="pqmore" onclick="S.pqLim=${lim+60};render()">Zobraziť ďalšie (${L.length-lim})</button>`:''):''}</section>`};
  return `<div class="pj pv pq">
  <header class="pvh"><div class="pvt"><h1>Projekty</h1></div>
   <div class="pva"><label class="pvq"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg><input id="pjq" type="search" placeholder="Hľadať aj v ukončených – číslo, názov, klient…" value="${esc(S.pQ||'')}" oninput="S.pQ=this.value;const c=this.selectionStart;render();const i=document.getElementById('pjq');i.focus();i.setSelectionRange(c,c)"></label>
    <span class="pvbtns"><div class="pqseg"><button class="${!Fl.mine?'on':''}" onclick="S.pFl.mine=false;render()">Všetky</button><button class="${Fl.mine?'on':''}" onclick="S.pFl.mine=true;render()">Moje</button></div>${window.AUTH&&AUTH.admin&&AUTH.srv?`<button class="btn" onclick="PJ.importDlg()" title="Načítať projekty 2025 z OneDrive">Import 2025</button>`:''}<button class="btn" onclick="PJ.objOpen()">Objednávatelia</button>${can('cp.create')?`<button class="btn" onclick="PJ.newDlg('cp')">Nová CP</button>`:''}${can('zk.create')?`<button class="btn p" onclick="PJ.newDlg('zk')">Nový projekt</button>`:''}</span></div></header>
  <section class="pbls">${head}${act.length?act.map((p,k)=>(!k||act[k-1]._i!==p._i?`<div class="pbgt${k?' sp':''}"><b>${PATH[p._i]||'Ukončené'}</b><span>${act.filter(x=>x._i===p._i).length}</span></div>`:'')+pbRow(p,'act')).join(''):`<p class="pqem">${q?'Medzi rozpracovanými sa nič nenašlo.':'Žiadna rozpracovaná zákazka.'}</p>`}</section>
  ${drawer('sleep','Odložené',slp)}${drawer('done','Ukončené',dne)}
  ${!all.length?`<div class="pvempty">Zatiaľ tu nič nie je. Začni tlačidlom <b>Nová CP</b>.</div>`:''}
  </div>`}
function jump(k){if(k==='done'||k==='sleep'){S.pqOpen={...(S.pqOpen||{}),[k]:true};render()}setTimeout(()=>{const e=document.getElementById('pq-'+k);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},30)}
function snooze(id){const o={...S.items[id]};o.sleep=true;o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowLocal(),t:'Odložené – klient sa neozýva'}];save(id,o);toast('Presunuté do Odložených')}
function wake(id){const o={...S.items[id]};o.sleep=false;o.wake=today();if(o.status==='pozastavena')o.status='rozprac';o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowLocal(),t:'Obnovené'}];save(id,o);toast('Obnovené – je späť medzi aktívnymi')}

// ---------- nový projekt ----------
function reps(){const m={};projs().forEach(p=>{const r=p.rep||{};if(r.name)m[r.name]=r});return Object.values(m)}
function freeCPs(mk){return projs().filter(p=>isCP(p)&&!p.zkId&&p.status!=='zamietnuta'&&(!mk||mkOf(p)===mk)).sort((a,b)=>String(b.no).localeCompare(String(a.no)))}
function newDlg(kind,cpId){kind=kind||'zk';
  const T=tpls().filter(t=>kindOf(t)===kind);if(!T.length){toast('Najprv vytvor šablónu');return}const def=T.find(t=>t.id===tset()[kind==='cp'?'ptplDefCp':'ptplDef'])||T[0];
  const cp=cpId?S.items[cpId]:null;const fc=freeCPs(cp?mkOf(cp):(myMk()==='all'?'':myMk()));const mkSel=myMk()==='all'&&window.AUTH&&AUTH.srv;
  const mk0=cp?mkOf(cp):(myMk()==='all'?'sk':myMk());
  modal(`<h2>${kind==='cp'?'Nová cenová ponuka':'Nový projekt'}</h2><form id="pjnf" class="pjform">
   ${kind==='zk'?`<div class="f"><label>Z cenovej ponuky</label><select name="cp"><option value="">bez cenovej ponuky</option>${fc.map(c=>`<option value="${c.id}"${c.id===cpId?' selected':''}>${esc(fname(c))}</option>`).join('')}</select></div>`:''}
   ${T.length>1?`<div class="f"><label>Šablóna</label><select name="tpl">${T.map(t=>`<option value="${t.id}"${t.id===def.id?' selected':''}>${esc(t.name)}</option>`).join('')}</select></div>`:`<input type="hidden" name="tpl" value="${def.id}">`}
   <div class="pjnr"><div class="f pjyy" id="pjyyf"><label>Rok</label><input name="yy" maxlength="2" inputmode="numeric" value="${String(new Date().getFullYear()).slice(2)}"></div>
    <div class="f pjno"><label>${kind==='cp'?'Číslo CP':'Zákazkové číslo'} <span class="dim">(ďalšie v poradí)</span></label><input name="no" readonly tabindex="-1"></div>
    ${mkSel?`<div class="f"><label>Trh</label><div class="pjmk" data-notr><input type="hidden" name="mk" value="${mk0}"><button type="button" data-mk="sk" class="${mk0==='sk'?'on':''}">SK</button><button type="button" data-mk="hu" class="${mk0==='hu'?'on':''}">HU</button></div></div>`:''}</div>
   <div id="pjparts" class="pjrg"></div>
   ${(()=>{const sp=salesPeople();const me0=window.AUTH&&AUTH.me?AUTH.me.login:'';const cr=cp&&cp.rep&&cp.rep.login;const def=cr||(sp.some(x=>x.login===me0)?me0:'');return sp.length&&kind!=='cp'?`<div class="f"><label>Obchodný zástupca</label><select name="rep"><option value="">— nezadaný —</option>${sp.map(x=>`<option value="${x.login}"${x.login===def?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div>`:''})()}
   <p class="dim pjpath" id="pjpath"></p>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">${kind==='cp'?'Založiť CP':'Založiť projekt'}</button></div></div></form>`);
  const f=document.getElementById('pjnf');const cur=()=>T.find(x=>x.id===f.tpl.value)||T[0];
  const mkv=()=>f.mk?f.mk.value:(src()?mkOf(src()):mk0);
  const vals=()=>{const v={};f.querySelectorAll('[data-pt]').forEach(e=>v[e.dataset.pt]=e.value.trim());naming(cur()).parts.forEach(pt=>{if(pt.k==='krajina')v[pt.id]=mkv().toUpperCase()});return v};
  const src=()=>f.cp&&f.cp.value?S.items[f.cp.value]:null;
  const num=()=>{const N=naming(cur());document.getElementById('pjyyf').style.display=N.no.includes('{YY}')?'':'none';f.no.value=nextNo(N.no,f.yy.value)};
  const fields=()=>{const t=cur(),N=naming(t),c=src();num();
    const pre=pt=>{if(!c)return '';if(pt.role==='client')return c.client||'';if(pt.role==='place')return c.place||'';if(pt.role==='title')return c.title||'';return (c.parts||{})[pt.label]||''};
    document.getElementById('pjparts').innerHTML=N.parts.filter(pt=>pt.k!=='krajina').map(pt=>pt.t==='list'?`<div class="f"><label>${esc(pt.label)}</label><select data-pt="${pt.id}"><option value=""></option>${(pt.opts||[]).map(([cc,d])=>`<option value="${esc(cc)}"${pre(pt)===cc?' selected':''}>${esc(cc)}${d?' – '+esc(d):''}</option>`).join('')}</select></div>`
      :pt.role==='client'?`<div class="f"><label>${esc(pt.label)}</label><div class="acw"><input data-pt="${pt.id}" data-cl="1" value="${esc(pre(pt))}" autocomplete="off" placeholder="začni písať – ponúkne uložených"><div class="acl" id="pjac"></div></div><label class="pjstal"><input type="checkbox" id="pjstal" ${(findObj(pre(pt))||{}).st?'checked':''}> <span>★ stály objednávateľ</span></label></div>`
      :`<div class="f"><label>${esc(pt.label)}</label><input data-pt="${pt.id}" value="${esc(pre(pt))}"></div>`).join('');
    const ci=f.querySelector('[data-cl]');if(ci)acBind(ci,document.getElementById('pjac'),n=>{const o=findObj(n);const cb=document.getElementById('pjstal');if(cb)cb.checked=!!(o&&o.st);upd()});upd()};
  const upd=()=>{const t=cur(),c=src();document.getElementById('pjpath').innerHTML=`Priečinok a názov: <b>${esc(baseOf(t,f.yy.value))}/${esc(folderName(t,f.no.value,vals()))}</b>${c?`<br>Priečinok ${esc(fname(c))} sa presunie do <b>${esc(t.cpDir||'koreňa projektu')}</b>.`:''}${kind==='zk'?`<br>Výpočty pôjdu do <b>${esc(t.calc||'koreňa projektu')}</b>.`:''}`};
  f.querySelectorAll('.pjmk:not(.pjwf) button').forEach(b=>b.onclick=()=>{f.mk.value=b.dataset.mk;f.querySelectorAll('.pjmk:not(.pjwf) button').forEach(x=>x.classList.toggle('on',x===b));upd()});
  f.querySelectorAll('.pjwf button').forEach(b=>b.onclick=()=>{f.wf0.value=b.dataset.w;f.querySelectorAll('.pjwf button').forEach(x=>x.classList.toggle('on',x===b))});
  f.yy.oninput=()=>{f.yy.value=f.yy.value.replace(/\D/g,'').slice(0,2);if(f.yy.value.length===2)num();upd()};
  f.tpl.onchange=fields;if(f.cp)f.cp.onchange=()=>{const c=src();if(c&&f.mk){f.mk.value=mkOf(c);f.querySelectorAll('.pjmk button').forEach(x=>x.classList.toggle('on',x.dataset.mk===f.mk.value))}fields()};f.oninput=e=>{if(e.target!==f.tpl&&e.target!==f.cp&&e.target!==f.yy)upd()};fields();setTimeout(()=>{const e=f.querySelector('[data-pt]');if(e)e.focus()},40);
  f.onsubmit=async ev=>{ev.preventDefault();const t=cur(),N=naming(t),v=vals(),no=f.no.value.trim(),c=src();
    if(projs().some(p=>p.no===no)){toast('Číslo '+no+' už existuje');return}
    const role=r=>{const pt=N.parts.find(x=>x.role===r);return pt?v[pt.id]||'':''};
    {const ci=f.querySelector('[data-cl]'),cb=document.getElementById('pjstal');if(ci&&ci.value.trim())objSave(ci.value,cb?cb.checked:false,c?mkOf(c):mkv())}
    const fn=folderName(t,no,v);const parts={};N.parts.forEach(pt=>parts[pt.label]=v[pt.id]||'');
    const mk=c?mkOf(c):mkv();if(f.yy.value.length!==2&&naming(t).no.includes('{YY}')){toast('Zadaj rok dvoma číslicami');return}const id=uid();const o={kind:'proj',mk,...(window.AUTH&&AUTH.srv&&AUTH.admin&&S.pWs==='private'?{ws:'private'}:{}),typ:kind,no,title:fn.slice(no.length).replace(/^[\s_\-–]+/,'')||role('title'),client:role('client'),place:role('place'),parts,status:'rozprac',created:today(),
      tpl:t.id,folder:baseOf(t,f.yy.value)+'/'+fn,calcDir:t.calc||'',rep:kind==='cp'?repFrom((window.PEOPLE||{})[(window.AUTH&&AUTH.me||{}).login]||(window.AUTH&&AUTH.me)||null):f.rep&&f.rep.value?repFrom((window.PEOPLE||{})[f.rep.value]):c?{...(c.rep||{})}:{},des:c&&desOf(c).length?desOf(c):undefined,eng:c?(c.odsBy||(c.wf&&c.wf.byn)||(c.des||[]).slice(-1)[0]||undefined):undefined,cards:c&&c.cards?JSON.parse(JSON.stringify(c.cards)):undefined,
      log:[{id:uid(),k:'pozn',d:nowLocal(),t:kind==='cp'?'Cenová ponuka založená':'Projekt založený'+(c?' z ponuky '+c.no:'')}],calcs:[],zl:{}};
    if(kind==='cp'&&f.wf0&&f.wf0.value){o.wf={s:f.wf0.value,at:nowLocal()};o.log.push({id:uid(),k:'stav',d:nowLocal(),t:f.wf0.value==='n_cak'?'Poslané na návrh projektantom':'Poslané na odsúhlasenie'})}
    if(kind==='zk'){o.phase=(t.phases||DEF_PH)[0].id;o.cpIds=c?[c.id]:[];o.done={}}
    if(o.cards===undefined)delete o.cards;
    save(id,o);closeModal();S.proj=id;render();scrollTo(0,0);
    if(pFs()){toast('Vytváram priečinky v OneDrive…');const ok=await window.pMakeFolders(id,true);if(c)await moveCp(id,c.id);if(ok)toast(kind==='cp'?'Cenová ponuka je založená':'Projekt je založený'+(c?' a CP je presunutá do neho':''))}
    else if(c)linkCp(id,c.id)};
}
// CP -> projekt: prepojenie a presun priečinka CP do priečinka projektu
function linkCp(zid,cid,newFolder){const z={...S.items[zid]},c={...S.items[cid]};if(!z.eng){const e=c.odsBy||(c.wf&&c.wf.byn)||(c.des||[]).slice(-1)[0];if(e)z.eng=e}const old=pFolder(c);
  if(newFolder){c.folder=newFolder;c.calcs=(c.calcs||[]).map(x=>x.xlsx&&x.xlsx.startsWith(old+'/')?{...x,xlsx:newFolder+x.xlsx.slice(old.length),web:'',dav:''}:x)}
  c.zkId=zid;if(c.status!=='prijata'){c.status='prijata';c.log=[...(c.log||[]),{id:uid(),k:'stav',d:nowLocal(),t:'Stav: Prijatá – projekt '+z.no}]}
  z.cpIds=[...new Set([...(z.cpIds||[]),cid])];z.log=[...(z.log||[]),{id:uid(),k:'pozn',d:nowLocal(),t:'Priradená cenová ponuka '+c.no}];save(cid,c);save(zid,z)}
async function moveCp(zid,cid){const z=S.items[zid],c=S.items[cid],T=tplOf(z)||DEF_TPL;
  if(!pFs()){linkCp(zid,cid);return}
  try{const destPath=pFolder(z)+(T.cpDir?'/'+T.cpDir:'');const dest=await AUTH.mkdir(destPath);const srcIt=await AUTH.item(pFolder(c));
    if(!srcIt||!dest){linkCp(zid,cid);toast('CP je priradená (jej priečinok sa nenašiel, nepresúval sa)');return}
    if(AUTH.move)await AUTH.move(pFolder(c),destPath);else{const r=await AUTH.graph(`/me/drive/items/${srcIt.id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({parentReference:{id:dest.id}})});
    if(!r.ok)throw new Error('presun '+r.status)}linkCp(zid,cid,destPath+'/'+fname(c));toast('Priečinok CP je presunutý do projektu')}
  catch(e){console.warn(e);linkCp(zid,cid);toast('CP je priradená, ale priečinok sa nepodarilo presunúť: '+e.message)}}
function assignCp(zid){const fc=freeCPs(mkOf(S.items[zid]));if(!fc.length){toast('Nie je žiadna voľná cenová ponuka');return}
  modal(`<h2>Priradiť cenovú ponuku</h2><div class="pjct">${fc.map(c=>`<button onclick="closeModal();PJ.moveCp('${zid}','${c.id}')"><b>${esc(fname(c))}</b><span>${esc([c.client,c.place].filter(Boolean).join(' · '))}</span></button>`).join('')}</div><p class="dim">Priečinok CP sa presunie do priečinka projektu podľa šablóny.</p><div class="mfoot"><div></div><button class="btn" onclick="closeModal()">Zrušiť</button></div>`)}
function toProject(cid){const zs=projs().filter(p=>!isCP(p)&&p.tpl&&stateOf(p).act&&mkOf(p)===mkOf(S.items[cid]));
  modal(`<h2>Ponuka ${esc(S.items[cid].no)} je prijatá</h2><p>Vytvor nový projekt so zákazkovým číslom, alebo ponuku priraď k existujúcemu projektu.</p>
   <div class="pjct"><button onclick="closeModal();PJ.newDlg('zk','${cid}')"><b>+ Nový projekt zo zákazkovým číslom</b><span>údaje z CP sa predvyplnia, priečinok CP sa presunie do projektu</span></button>
   ${zs.map(z=>`<button onclick="closeModal();PJ.moveCp('${z.id}','${cid}')"><b>Priradiť k ${esc(fname(z))}</b><span>${esc([z.client,z.place].filter(Boolean).join(' · '))}</span></button>`).join('')}</div><div class="mfoot"><div></div><button class="btn" onclick="closeModal()">Zrušiť</button></div>`)}

// ---------- detail ----------
const shortNm=n=>{const a=String(n||'').trim().split(/\s+/);return a.length>1?a[0]+' '+a[a.length-1][0]+'.':a[0]||''};const inits=n=>String(n||'').trim().split(/\s+/).map(w=>w[0]||'').join('').toUpperCase();
function vDetail(id){pseen(id);const p={...S.items[id],id};if(p.tpl&&!isCP(p)&&!p.phase)p.phase=phasesOf(p)[0].id;const r=p.rep||{},T=tplOf(p);
  const row=(l,v)=>v?`<div class="pjkv"><span>${l}</span><b>${v}</b></div>`:'';
  const calcs=(p.calcs||[]).map((c,i)=>({c,i})).reverse();const ed=can(isCP(p)?'cp.edit':'zk.edit');
  if(can('files.view'))setTimeout(()=>browse(id,S.pDir||''),0);
  const nm=(()=>{const n=fname(p),no=String(p.no||'');return n.startsWith(no)?n.slice(no.length).replace(/^[\s_\-–]+/,''):(p.title||n)})()||p.title||'(bez názvu)';
  const st=stateOf(p),g=grpOf(p),SC={navrh:'#E0A33A',ods:'#6FA3D8',proj:'#4FB57F',ine:'#8E9399'};
  const link=(pid)=>S.items[pid]?`<a href="#" onclick="event.preventDefault();S.proj='${pid}';render();scrollTo(0,0)">${esc(S.items[pid].no)}</a>`:'';
  const cell=(l,v,cls)=>`<div class="pdc ${cls||''}" title="${esc(l)}: ${esc(String(v||'—').replace(/<[^>]+>/g,''))}"><span>${l}</span><b>${v||'<i class="pvdim">—</i>'}</b></div>`;
  const parts=Object.entries(p.parts||{}).filter(([k,v])=>v&&!/objedn|mesto|krajina|názov/i.test(k));
  const statusCtl=isCP(p)&&wfOf(p)?'':isCP(p)&&can('cp.status')?`<select class="pdsel" onchange="PJ.set('${id}',{status:this.value})">${ST_CP.map(([k,n])=>`<option value="${k}"${k===p.status?' selected':''}>${n}</option>`).join('')}</select>`:!isCP(p)&&!p.phase&&ed?`<select class="pdsel" onchange="PJ.set('${id}',{status:this.value})">${ST.map(([k,n])=>`<option value="${k}"${k===p.status?' selected':''}>${n}</option>`).join('')}</select>`:'';
  return `<div class="pj pd">
  <nav class="pdbc"><a href="#" onclick="event.preventDefault();S.proj=null;S.pDir='';render()">Projekty</a><i>/</i><a href="#" onclick="event.preventDefault();S.proj=null;S.pDir='';S.pFl=S.pFl||{};S.pFl.typ='${isCP(p)?'cp':'zk'}';render()" title="Zoznam – len ${isCP(p)?'cenové ponuky':'projekty'}">${isCP(p)?'Cenové ponuky':'Projekty (zákazky)'}</a><i>/</i><b>${esc(p.no||'')}</b></nav>
  <header class="pdh"><div class="pdt"><h1 data-notr>${esc(nm)}</h1>${!isCP(p)&&(st.n||statusCtl)?`<div class="pdst${statusCtl?' ed':''}"${statusCtl?' title="Zmeniť stav"':''}><i style="background:${SC[g]||'#8E9399'}"></i><span>${esc(st.n||'Stav')}</span>${statusCtl?'<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg>'+statusCtl:''}</div>`:''}</div>
   <div class="pda">${ed?`<button class="btn" onclick="PJ.edit('${id}')">Upraviť údaje</button>`:''}${can('del')?`<button class="btn pjicb pjdel" title="Zmazať" onclick="PJ.delAsk('${id}')"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></button>`:''}</div></header>
  <div class="pdtb">${cell('Číslo',`<span class="pdno">${esc(p.no||'')}</span>`,'nar')}${cell('Objednávateľ',esc(p.client||''),'wide')}${cell('Miesto stavby',esc(p.place||''),'wide')}${cell('Obchodný zástupca',esc(shortNm(r.name||'')),'mid')}${cell(isCP(p)?'Projektant':'Projektant / statik',esc(desOf(p).map(inits).join(', ')),'nar')}
   ${cell('Založené',esc(fd(p.created)),'nar')}${myMk()==='all'&&window.AUTH&&AUTH.srv?cell('Trh',mkOf(p).toUpperCase(),'nar'):''}
   ${(p.cpIds||[]).length?cell('Z ponuky',(p.cpIds||[]).map(link).filter(Boolean).join(', ')):''}${isCP(p)&&p.zkId&&S.items[p.zkId]?cell('Projekt',link(p.zkId)):''}</div>
  ${isCP(p)&&!p.zkId?cpHtml(id,p):''}${!isCP(p)&&p.phase?phaseHtml(id,p):''}
  ${(()=>{if(!isCP(p)||!window.CPQ)return '<div class="pdg">';const v=CPQ.view(id,p);return v.html+(v.log?'<div class="pdg">':'<div class="pdg" style="display:none">')})()}<div class="pdm">
   <section class="pds"><div class="pdsh"><h3>Priebeh projektu</h3><span class="dim">zmeny, dohody, telefonáty</span></div>
    <div class="tl">${tlHtml(id,p)}</div>
    ${can('log.write')?`<form class="pjlf" onsubmit="event.preventDefault();PJ.logAdd('${id}',this)"><select name="k">${LK.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select><input type="datetime-local" name="d" value="${nowLocal()}"><input name="t" placeholder="Čo sa stalo – napr. OZ poslal novú skladbu strechy" required><button class="btn sm p">Pridať</button></form>`:''}</section>
   ${can('files.view')?`<section class="pds"><div class="pdsh"><h3>Podklady a priečinky</h3><span class="dim" id="pjDirLbl"></span><span class="pjsp"></span>${pFs()&&can('zk.edit')?`<button class="btn sm" onclick="pMakeFolders('${id}')">Doplniť priečinky</button>`:''}</div>
    <div class="pjfs" id="pjFs" ondragover="event.preventDefault();this.classList.add('drag')" ondragleave="this.classList.remove('drag')" ondrop="PJ.drop(event,'${id}')"><p class="dim">Načítavam priečinky…</p></div></section>`:''}
   ${can('calc.view')?`<section class="pds"><div class="pdsh"><h3>Výpočty</h3><span class="dim">${esc((p.calcDir||(isNew(p)?'':P_CALC))||'koreň projektu')}</span><span class="pjsp"></span>${can('calc.edit')?`<button class="btn sm" onclick="S.calcProj='${id}';S.calc=null;go('vypocty')">+ Výpočet</button>`:''}</div>
    ${calcs.length?`<div class="pjcl">${calcs.map(({c,i})=>{const xl=String(c.mod).startsWith('xl_');return `<div class="pjcr"><span class="pjcn"><b>${esc(c.name)}</b><small>${esc(CMOD_N[c.mod]||c.mod)} · ${esc(fd(c.date))}${c.res?' · '+esc(c.res):''}</small></span>${c.u?`<i class="tag ${c.u<=1?'ok':'bad'}">${Math.round(c.u*100)} %</i>`:'<span></span>'}
      <span class="pjca">${can('calc.edit')?`${xl?`<button class="btn sm" onclick="XLC.pdf('${id}',${i})">Tlač PDF</button>`:''}${c.url?`<a class="btn sm" href="${esc(c.url)}" target="_blank" rel="noopener">PDF</a>`:''}<button class="btn sm" onclick="pOpenCalc('${id}',${i})">${xl?'Otvoriť v Exceli':'Otvoriť'}</button><button class="btn sm pjic" title="Premenovať" onclick="PJ.calcRen('${id}',${i})">✎</button><button class="btn sm pjic" title="Odstrániť zo zoznamu" onclick="PJ.calcDel('${id}',${i})">×</button>`:(c.file&&c.xlsx?`<button class="btn sm" onclick="AUTH.openFile('${esc(c.xlsx.replace(/\.xlsx$/i,'.pdf'))}')">PDF</button>`:'')}</span></div>`}).join('')}</div>`:'<p class="dim pdempty">Zatiaľ žiadne výpočty.</p>'}</section>`:''}
  </div><div class="pdside">
   <section class="pds"><div class="pdsh"><h3>Obchodný zástupca</h3></div>${r.name?`<div class="pdrep"><span class="pdav">${esc(String(r.name).split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase())}</span><div><b data-notr>${esc(r.name)}</b>${r.firm?`<small data-notr>${esc(r.firm)}</small>`:''}</div></div>${r.phone?`<a class="pdln" href="tel:${esc(r.phone)}">${esc(r.phone)}</a>`:''}${r.email?`<a class="pdln" href="mailto:${esc(r.email)}">${esc(r.email)}</a>`:''}`:`<p class="dim pdempty">Nezadaný.${ed?' Doplň cez Upraviť údaje.':''}</p>`}</section>
   ${parts.length||p.note||T?`<section class="pds"><div class="pdsh"><h3>Údaje</h3></div>${parts.map(([k,v])=>row(esc(k),esc(v))).join('')}${T?row('Šablóna',esc(T.name)):''}${p.note?`<p class="pjnote">${esc(p.note)}</p>`:''}</section>`:''}
   ${!isCP(p)&&p.no&&window.SKLD?(()=>{const sm=SKLD.summary(id);return `<section class="pds"><div class="pdsh"><h3>Spojovací materiál a rezivo</h3></div>${sm?`<p class="pdsm">${sm.det} ${sm.det===1?'detail':sm.det<5?'detaily':'detailov'} · ${sm.lines} ${sm.lines<5?'položky':'položiek'}${sm.closed?' · uzavretý':sm.left?` · <b class="${sm.miss?'bad':''}">${sm.miss?sm.miss+' chýba na sklade':sm.left+' čaká na výdaj'}</b>`:' · <b class="pos">všetko vydané</b>'}</p>`:'<p class="dim pdempty">Výpis zatiaľ nie je.</p>'}<button class="pjcp" onclick="SKLD.openBom('${id}')"><b>${sm?'Otvoriť výpis v Sklade':'Pripraviť výpis (Excel SP / LNS)'}</b><small>detaily, 3D náhľad, výdaj na zákazku</small></button><button class="pjcp" onclick="SKLD.vaz('${id}')"><b>Spoje v 3D – LNS Väzník</b><small>strecha z Pamiru zo zákazky, kladenie spojov</small></button></section>`})():''}
   ${!isCP(p)&&p.tpl?`<section class="pds"><div class="pdsh"><h3>Cenové ponuky</h3><span class="pjsp"></span>${can('zk.edit')?`<button class="pjib" title="Priradiť CP" onclick="PJ.assignCp('${id}')">+</button>`:''}</div>${(p.cpIds||[]).map(c=>S.items[c]).filter(Boolean).map(c=>`<button class="pjcp" onclick="S.proj='${c.id}';render();scrollTo(0,0)"><b>${esc(fname(c))}</b><small>${esc(stateOf(c).n)}</small></button>`).join('')||'<p class="dim pdempty">Žiadna.</p>'}</section>`:''}
   ${cardsOf(p).map(c=>`<section class="pds"><div class="pdsh"><h3 data-notr>${esc(c.title)}</h3><span class="pjsp"></span>${ed?`<button class="pjib" title="Upraviť kartu" onclick="PJ.cardEdit('${id}','${c.id}')">✎</button>`:''}</div>${(c.rows||[]).filter(x=>x.v).map(x=>row(esc(x.l),esc(x.v).replace(/\n/g,'<br>'))).join('')||'<p class="dim pdempty">Prázdna karta.</p>'}</section>`).join('')}
   ${ed?`<button class="pdadd" onclick="PJ.cardAdd('${id}')">+ Pridať kartu <small>Strecha, Zaťaženia, Kontakty na stavbe…</small></button>`:''}
  </div></div></div>`}

// prehliadač priečinkov projektu (aktuálny priečinok + nahrávanie do neho)
const FC={};
async function browse(id,dir){const box=document.getElementById('pjFs');if(box&&FC[id+'|'+dir])box.innerHTML=FC[id+'|'+dir];const p=S.items[id];if(!box||!p)return;if(!pFs()){box.innerHTML='<p class="dim">OneDrive nie je pripojený.</p>';return}
  S.pDir=dir;const base=pFolder(p)+(dir?'/'+dir:'');
  try{const it=await AUTH.listDir(base);if(!document.getElementById('pjFs'))return;
    if(!it){box.innerHTML=`<p class="dim">Priečinok projektu ešte neexistuje.</p>${pFs()?`<button class="btn sm" onclick="pMakeFolders('${id}')">Vytvoriť priečinky</button>`:''}`;return}
    const crumbs=['',...(dir?dir.split('/'):[])];
    const dirs=it.filter(x=>x.folder).sort((a,b)=>a.name.localeCompare(b.name,'sk')),files=it.filter(x=>x.file).sort((a,b)=>a.name.localeCompare(b.name,'sk'));
    const up=dir.split('/').slice(0,-1).join('/');
    const html=`<div class="pjbc">${crumbs.map((c,k)=>{const path=crumbs.slice(1,k+1).join('/');return `<button onclick="PJ.browse('${id}','${esc(path)}')">${k?esc(c):esc(p.no)}</button>`}).join('<i>›</i>')}
      <span class="pjsp"></span>${can('files.upload')?`<label class="btn sm">Nahrať súbory sem<input type="file" multiple hidden onchange="PJ.upload('${id}',this.files);this.value=''"></label>`:''}</div>
     <div class="pjfl">${dir?`<button class="pjfi d" onclick="PJ.browse('${id}','${esc(up)}')"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg><span>..</span></button>`:''}
      ${dirs.map(x=>`<button class="pjfi d" onclick="PJ.browse('${id}','${esc((dir?dir+'/':'')+x.name)}')"><svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg><span>${esc(x.name)}</span></button>`).join('')}
      ${files.map(x=>`<a class="pjfi" ${x.webUrl?`href="${esc(x.webUrl)}" target="_blank" rel="noopener"`:`href="#" onclick="event.preventDefault();AUTH.openFile('${esc(base.replace(/'/g,"\\'"))}/${esc(x.name.replace(/'/g,"\\'"))}')"`}><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg><span>${esc(x.name)}</span><small>${x.lastModifiedDateTime?fd(String(x.lastModifiedDateTime).slice(0,10)):''}</small></a>`).join('')}
      ${!dirs.length&&!files.length?'<p class="dim">Prázdny priečinok. Súbory sem môžeš aj pretiahnuť.</p>':''}</div>`;
    FC[id+'|'+dir]=html;const b2=document.getElementById('pjFs');if(b2)b2.innerHTML=html;
    const l=document.getElementById('pjDirLbl');if(l)l.textContent=dir?'/ '+dir:'';
  }catch(e){console.warn(e);box.innerHTML='<p class="dim">Priečinky sa nepodarilo načítať.</p>'}}
async function upload(id,files){const p=S.items[id];if(!p||!files||!files.length)return;const dir=pFolder(p)+(S.pDir?'/'+S.pDir:'');
  toast(`Nahrávam ${files.length} súbor(y)…`);try{for(const f of files)await AUTH.upload(dir+'/'+f.name,f);toast('Nahrané');browse(id,S.pDir||'')}catch(e){console.warn(e);toast('Nahrávanie zlyhalo')}}

// ---------- úprava údajov ----------
function edit(id){const p={...S.items[id]};const r=p.rep||{},rf=p.roof||{};
  const inp=(n,l,v,ph)=>`<div class="f"><label>${l}</label><input name="${n}" value="${esc(v||'')}" placeholder="${esc(ph||'')}"></div>`;
  modal(`<h2>${esc(p.no)} – údaje projektu</h2><form id="pjef" class="pjform">
   <h3>Základné</h3><div class="fr">${inp('title','Názov projektu',p.title)}${inp('client','Klient / investor',p.client)}</div>
   <div class="fr">${inp('place','Miesto stavby',p.place)}<div class="f"><label>Termín</label><input type="date" name="deadline" value="${esc(p.deadline||'')}"></div></div>
   ${!isCP(p)?`<div class="f" style="max-width:320px"><label>Projektant / statik</label><select name="eng"><option value="">— nezadaný —</option>${[...new Set([...engPeople().map(x=>x.name),p.eng].filter(Boolean))].map(n=>`<option${n===p.eng?' selected':''}>${esc(n)}</option>`).join('')}</select></div>`:''}
   <div class="f"><label>Poznámka</label><textarea name="note" rows="2">${esc(p.note||'')}</textarea></div>
   ${myMk()==='all'&&window.AUTH&&AUTH.srv?`<div class="f" style="max-width:220px"><label>Trh</label><select name="mk"><option value="sk"${mkOf(p)==='sk'?' selected':''}>Slovensko</option><option value="hu"${mkOf(p)==='hu'?' selected':''}>Maďarsko</option></select></div>`:''}
   <h3>Obchodný zástupca</h3>${isCP(p)&&window.AUTH&&AUTH.srv&&!AUTH.admin?`<p class="dim">CP vedie ten, kto ju založil: <b data-notr>${esc(r.name||'—')}</b></p>`:`${salesPeople().length?`<div class="f"><label>Vybrať z kont obchodníkov</label><select id="pjrsel"><option value="">— ručne —</option>${salesPeople().map(x=>`<option value="${x.login}"${r.login===x.login||(!r.login&&r.name===x.name)?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div>`:''}<div class="fr">${inp('r_name','Meno',r.name)}${inp('r_firm','Firma',r.firm)}</div><div class="fr">${inp('r_phone','Telefón',r.phone)}${inp('r_email','E-mail',r.email)}</div>`}
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  const f=document.getElementById('pjef');const rs=document.getElementById('pjrsel');if(rs)rs.onchange=()=>{const pp=(window.PEOPLE||{})[rs.value];if(!pp)return;const R0=repFrom(pp);f.r_name.value=R0.name;f.r_firm.value=R0.firm;f.r_phone.value=R0.phone;f.r_email.value=R0.email};
  f.onsubmit=ev=>{ev.preventDefault();const d=new FormData(f);const g=k=>String(d.get(k)||'').trim();
    set(id,{...(f.mk?{mk:f.mk.value}:{}),...(f.eng?{eng:f.eng.value}:{}),title:g('title'),client:g('client'),place:g('place'),deadline:g('deadline'),note:g('note'),rep:!f.r_name?{...(S.items[id].rep||{})}:{name:g('r_name'),firm:g('r_firm'),phone:g('r_phone'),email:g('r_email'),...(rs&&rs.value&&((window.PEOPLE||{})[rs.value]||{}).name===g('r_name')?{login:rs.value}:{})}});closeModal()}}
// ---------- priebeh (časová os) ----------
const LK=[['zmena','Zmena'],['pozn','Poznámka'],['tel','Telefonát'],['dohoda','Dohoda'],['odovz','Odovzdanie']];
const LKC={zmena:'#E0A33A',pozn:'#8E9399',tel:'#6FA3D8',dohoda:'#4FB57F',odovz:'#C0392B',stav:'#B07CD8'};
const nowLocal=()=>{const d=new Date(),q=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${q(d.getMonth()+1)}-${q(d.getDate())}T${q(d.getHours())}:${q(d.getMinutes())}`};
const nowStamp=()=>nowLocal();
function tlHtml(id,p){const L=[...(p.log||[])].map(l=>({...l,d:String(l.d||'')})).sort((a,b)=>a.d.localeCompare(b.d));if(!L.length)return '<p class="dim">Zatiaľ žiadne záznamy.</p>';
  let last='';return L.map((l,k)=>{const day=l.d.slice(0,10),tm=l.d.length>10?l.d.slice(11,16):'';const head=day!==last?`<div class="tld">${fd(day)}${(()=>{const prev=L[k-1];if(!prev)return '';const n=Math.round((new Date(day)-new Date(prev.d.slice(0,10)))/864e5);return n>0?`<em>+${n} ${n===1?'deň':n<5?'dni':'dní'}</em>`:''})()}</div>`:'';last=day;
    const kind=l.k||(String(l.t).startsWith('Stav:')?'stav':'pozn');const kn=(LK.find(x=>x[0]===kind)||[0,kind==='stav'?'Stav':'Poznámka'])[1];
    return `${head}<div class="tle" style="--c:${LKC[kind]||'#8E9399'}"><time>${tm||''}</time><i></i><div><b>${esc(kn)}</b><span>${esc(l.t)}</span></div><button title="Zmazať" onclick="PJ.logDel('${id}','${l.id}')">×</button></div>`}).join('')}
// ---------- vlastné karty projektu (Strecha a pod.) ----------
const DEF_CARDS=[{title:'Strecha',rows:ROOF.map(([k,l])=>({l,v:''})).concat([{l:'Poznámka',v:''}])},{title:'Prázdna karta',rows:[{l:'',v:''}]}];
const cardTpls=()=>tset().pcard&&tset().pcard.length?tset().pcard:DEF_CARDS;
function cardsOf(p){if(p.cards)return p.cards;const rf=p.roof||{};if(ROOF.some(([k])=>rf[k])||rf.pozn)return [{id:'roof',title:'Strecha',rows:ROOF.map(([k,l])=>({l,v:rf[k]||''})).concat([{l:'Poznámka',v:rf.pozn||''}])}];return []}
function cardAdd(id){const T=cardTpls();modal(`<h2>Pridať kartu</h2><div class="pjct">${T.map((t,i)=>`<button onclick="PJ.cardNew('${id}',${i})"><b>${esc(t.title)}</b><span>${t.rows.map(r=>r.l).filter(Boolean).slice(0,6).map(esc).join(', ')||'vlastné riadky'}</span></button>`).join('')}</div><div class="mfoot"><div></div><button class="btn" onclick="closeModal()">Zrušiť</button></div>`)}
function cardNew(id,i){const t=cardTpls()[i];const o={...S.items[id]};const c={id:uid(),title:t.title==='Prázdna karta'?'Nová karta':t.title,rows:JSON.parse(JSON.stringify(t.rows))};o.cards=[...cardsOf(o),c];save(id,o);closeModal();cardEdit(id,c.id)}
function cardEdit(id,cid){const c=JSON.parse(JSON.stringify(cardsOf(S.items[id]).find(x=>x.id===cid)));if(!c)return;
  const draw=()=>{document.getElementById('pjcre').innerHTML=c.rows.map((r,k)=>`<div class="pjcrr"><input placeholder="Údaj" value="${esc(r.l)}" oninput="PJ._c.rows[${k}].l=this.value"><textarea rows="1" placeholder="Hodnota" oninput="PJ._c.rows[${k}].v=this.value">${esc(r.v)}</textarea><button type="button" title="Hore" onclick="PJ._cm(${k},-1)">↑</button><button type="button" title="Odstrániť riadok" onclick="PJ._cd(${k})">×</button></div>`).join('')};
  PJ._c=c;PJ._cm=(k,d)=>{const j=k+d;if(j<0||j>=c.rows.length)return;c.rows.splice(j,0,c.rows.splice(k,1)[0]);draw()};PJ._cd=k=>{c.rows.splice(k,1);draw()};
  modal(`<h2>Karta projektu</h2><form id="pjcf"><div class="f"><label>Názov karty</label><input name="t" value="${esc(c.title)}" oninput="PJ._c.title=this.value"></div><div id="pjcre" class="pjcre"></div>
   <button type="button" class="btn sm" onclick="PJ._c.rows.push({l:'',v:''});PJ._cdraw()">+ Riadok</button>
   <div class="mfoot"><div style="display:flex;gap:8px"><button type="button" class="btn q" onclick="PJ.cardDel('${id}','${cid}')">Zmazať kartu</button><button type="button" class="btn q" onclick="PJ.cardTplSave()">Uložiť ako šablónu karty</button></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  PJ._cdraw=draw;draw();
  document.getElementById('pjcf').onsubmit=ev=>{ev.preventDefault();const o={...S.items[id]};o.cards=cardsOf(o).map(x=>x.id===cid?{...c,title:c.title.trim()||'Karta',rows:c.rows.filter(r=>r.l||r.v)}:x);save(id,o);closeModal()}}
function cardDel(id,cid){const o={...S.items[id]};o.cards=cardsOf(o).filter(x=>x.id!==cid);save(id,o);closeModal()}
function cardTplSave(){const c=PJ._c;const T=[...cardTpls()];const t={title:(c.title||'Karta').trim(),rows:c.rows.filter(r=>r.l).map(r=>({l:r.l,v:''}))};const i=T.findIndex(x=>x.title===t.title);if(i>=0)T[i]=t;else T.splice(Math.max(0,T.length-1),0,t);
  saveT({pcard:T});toast('Šablóna karty „'+t.title+'“ je uložená – nájdeš ju v Pridať kartu')}
// ---------- fázy projektu ----------
function cpFlow(id){const p=S.items[id];if(!p)return {acts:[],cur:''};const w=wfOf(p),me=window.AUTH&&AUTH.me?AUTH.me.login:'';const acts=[];
  if(w){WF[w.s].a.filter(([k,,perm])=>k!=='take'&&k!=='otake'&&can(perm)&&(!/^(ndone|odone|release|orelease)$/.test(k)||!w.by||w.by===me||!window.AUTH||!AUTH.srv||AUTH.admin)).forEach(([k,n],i)=>acts.push([n,`PJ.wf('${id}','${k}')`,i===0]));
    if(/_(cak|rob)$/.test(w.s)&&can('cp.edit'))acts.push([w.s[0]==='n'?'Zrušiť požiadavku na návrh':'Zrušiť požiadavku na odsúhlasenie',`PJ.wf('${id}','cancel')`,0])}
  else if(!p.zkId&&p.status!=='zamietnuta'){if(p.status!=='prijata'&&can('cp.edit')){acts.push(['Chcem návrh',`PJ.wfStart('${id}','n_cak')`,1]);acts.push(['Chcem odsúhlasenie',`PJ.wfStart('${id}','o_cak')`,0])}if(can('zk.create'))acts.push(['Založiť projekt',`PJ.toProject('${id}')`,p.status==='prijata'])}
  const ini=n=>String(n||'').trim().split(/\s+/).map(x=>x[0]||'').join('').toUpperCase();const cur=w?(/_rob$/.test(w.s)&&w.byn?(w.s[0]==='n'?'Návrh rieši ':'Odsúhlasenie rieši ')+ini(w.byn):wfName(p)):p.zkId?'Projekt založený':p.status==='prijata'?'Investor potvrdil – čaká na projekt':'';const stSel=!w&&can('cp.status')?`<select class="c8st" onchange="PJ.set('${id}',{status:this.value})">${ST_CP.map(([k,n])=>`<option value="${k}"${k===p.status?' selected':''}>${n}</option>`).join('')}</select>`:'';const stN=(ST_CP.find(x=>x[0]===p.status)||[])[1]||'';return {acts,cur,stSel,stN,g:w?WF[w.s].g:'',zk:p.zkId}}
function wfHtml(id,p){const w=wfOf(p);if(!w&&!(p.status==='prijata'||p.zkId))return '';
  const g=w?WF[w.s].g:'proj';const ix={navrh:0,ods:1,proj:2}[g];const me=window.AUTH&&AUTH.me?AUTH.me.login:'';
  const acts=w?WF[w.s].a.filter(([k,,perm])=>can(perm)&&(!/^(ndone|odone|release|orelease)$/.test(k)||!w.by||w.by===me||!window.AUTH||!AUTH.srv||AUTH.admin)):[];
  return `<div class="wf"><div class="wfs">${[['navrh','Návrh'],['ods','Odsúhlasenie'],['proj','Projekt']].map(([e,n],k)=>`<div class="wfst ${k<ix?'past':''} ${k===ix?'cur':''}"><i>${k<ix?'<svg class="lni" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>':ico(e)}</i><span>${n}</span></div>`).join('<em></em>')}</div>
   <div class="wfb"><span class="wfn">${w?`<small>${w.at?'v tomto kroku od '+esc(fd(String(w.at).slice(0,10))):''}</small>`:`<i class="tag ok">${esc(p.zkId?'Projekt založený':'Investor potvrdil – čaká na projekt')}</i>`}</span><span class="pjsp"></span>
    ${acts.map(([k,n],i)=>`<button class="btn sm ${i===0?'p':''}" onclick="PJ.wf('${id}','${k}')">${esc(n)}</button>`).join('')}${!w&&!p.zkId&&can('zk.create')?`<button class="btn sm p" onclick="PJ.toProject('${id}')">Založiť projekt</button>`:''}</div></div>`}
function wf(id,act){const o={...S.items[id]};const w={...(o.wf||{})};const me=(window.AUTH&&AUTH.me)||{};const nm=me.name||me.login||'';let msg='';
  const T={take:()=>{w.s='n_rob';w.by=me.login;w.byn=nm;o.des=[...new Set([...(o.des||[]),nm])];msg='Návrh prevzal '+nm},release:()=>{w.s='n_cak';w.by=null;w.byn=null;msg='Návrh uvoľnený pre iného projektanta'},
   ndone:()=>{w.s='n_hot';msg='Návrh je hotový'},nsent:()=>{w.s='n_inv';o.status='poslana';msg='Návrh odoslaný investorovi'},
   nok:()=>{w.s=w.by?'o_rob':'o_cak';o.status='rozprac';msg='Investor súhlasí s návrhom – ide na odsúhlasenie'},nback:()=>{w.s=w.by?'n_rob':'n_cak';o.status='rozprac';msg='Investor chce zmeny v návrhu'},
   otake:()=>{w.s='o_rob';w.by=me.login;w.byn=nm;o.des=[...new Set([...(o.des||[]),nm])];msg='Odsúhlasenie prevzal '+nm},orelease:()=>{w.s='o_cak';w.by=null;w.byn=null;msg='Odsúhlasenie uvoľnené pre iného projektanta'},
   odone:()=>{w.s='o_hot';msg='Odsúhlasenie je hotové'},osent:()=>{w.s='o_inv';o.status='poslana';msg='Odsúhlasenie odoslané investorovi'},
   cancel:()=>{msg=(w.s[0]==='n'?'Požiadavka na návrh zrušená':'Požiadavka na odsúhlasenie zrušená')+(nm?' ('+nm+')':'');w.s='done'},
   ook:()=>{if(w.byn){o.odsBy=w.byn;o.odsLogin=w.by||''}w.s='done';o.status='prijata';msg='Investor potvrdil odsúhlasenie – ide do projektu'},oback:()=>{w.s=w.by?'o_rob':'o_cak';o.status='rozprac';msg='Investor chce zmeny v odsúhlasení'}};
  if(!T[act])return;const w0={...w};T[act]();w.at=nowLocal();if(!w.req&&w0.req)w.req=w0.req;notifyRep({...o,wf:act==='cancel'?w0:w},act,nm);o.wf=w.s==='done'?null:w;if(!o.wf)delete o.wf;o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowLocal(),t:msg,by:nm}];save(id,o);toast(msg);
  if(act==='ook'&&can('zk.create'))setTimeout(()=>toProject(id),300)}
// správa obchodníkovi v chate, keď projektant prevezme alebo dokončí úlohu
function notifyRep(o,act,nm){const r=o.rep||{},w=o.wf||{},me=(window.AUTH&&AUTH.me)||{};if(!window.SRV||!SRV.apiJ)return;
  const to=act==='cancel'?[w.by]:[r.login,w.req];const U=[...new Set(to.filter(x=>x&&x!==me.login))];if(!U.length)return;
  const nmP=`${o.no||''} ${fname(o).replace(String(o.no||''),'').replace(/^[\s_\-–]+/,'')}`.trim();
  const t={take:`Prijal som úlohu – robím návrh ${nmP}.`,otake:`Prijal som úlohu – robím odsúhlasenie ${nmP}.`,ndone:`Návrh ${nmP} je hotový – môžeš ho poslať investorovi.`,odone:`Odsúhlasenie ${nmP} je hotové – môžeš ho poslať investorovi.`,cancel:`Požiadavka na ${w.s&&w.s[0]==='o'?'odsúhlasenie':'návrh'} ${nmP} bola zrušená – netreba na nej pracovať.`,release:`Návrh ${nmP} som uvoľnil – môže ho prevziať iný projektant.`,orelease:`Odsúhlasenie ${nmP} som uvoľnil – môže ho prevziať iný projektant.`}[act];
  if(t)U.forEach(l=>SRV.apiJ('/chat/'+l,{method:'POST',json:{text:t},quiet:true}).catch(()=>{}))}
function wfStart(id,s0){if(window.CPQ&&S.items[id]&&isCP(S.items[id])&&!CPQ.ready(S.items[id])){CPQ.need(id);toast('Najprv vyplň údaje pre návrh (časť 1)');return}const o={...S.items[id]};const me0=(window.AUTH&&AUTH.me)||{};o.wf={s:s0,at:nowLocal(),req:me0.login||'',reqn:me0.name||''};o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowLocal(),t:s0==='n_cak'?'Poslané na návrh projektantom':'Poslané na odsúhlasenie',by:me0.name||me0.login||''}];save(id,o)}
function cpHtml(id,p){const c=cpc(p),w=wfOf(p),E=can('cp.edit'),st=p.status;
  const it=[[c.pod,'Podklady uložené',E?`PJ.cpTg('${id}','pod')`:''],[c.doh,'Dohoda s objednávateľom zapísaná',E?`PJ.cpTg('${id}','doh')`:''],[cpReady(p),'Základné parametre vyplnené',''],
    [w?WF[w.s].g!=='navrh'||w.s==='n_hot':null,'Návrh od projektanta (ak treba)',''],[c.nac||st==='poslana'||st==='prijata','Nacenené',E?`PJ.cpTg('${id}','nac')`:''],[st==='poslana'||st==='prijata','Odoslané objednávateľovi',''],[st==='prijata','Objednávateľ prijal finálnu ponuku','']];
  return `<div class="cpst"><div class="cpsh"><b>Cenová ponuka</b>${p.ver>1?`<span>verzia ${p.ver}</span>`:''}<i></i>${st==='poslana'&&can('cp.status')?`<button class="btn sm" onclick="PJ.cpRev('${id}')">Objednávateľ chce úpravu</button>`:''}</div>
    <div class="cpsl">${it.map(([v,n,fn])=>v===null?`<span class="cpi op">${n}</span>`:`<${fn?`button onclick="${fn}"`:'span'} class="cpi${v?' ok':''}"><i>${v?'✓':''}</i>${n}</${fn?'button':'span'}>`).join('')}</div></div>`}
function phaseHtml(id,p){const P=phasesOf(p),ci=Math.max(0,P.findIndex(x=>x.id===p.phase)),cur=P[ci],dn=(p.done||{})[cur.id]||{};
  const cnt=ph=>{const d=(p.done||{})[ph.id]||{};return (ph.out||[]).filter((_,k)=>d[k]).length};
  return `<div class="phs">${P.map((ph,k)=>`<button class="ph${k<ci?' past':''}${k===ci?' cur':''}" ${can('zk.phase')?`onclick="PJ.phase('${id}','${ph.id}')"`:'disabled'}><i>${k<ci?'✓':k+1}</i><span><b>${esc(ph.n)}</b><small>${(ph.out||[]).length?cnt(ph)+' / '+ph.out.length:''}</small></span></button>`).join('')}</div>
   ${(cur.out||[]).length?`<div class="phc"><span class="dim">${esc(cur.n)} – výstupy:</span>${cur.out.map((o,k)=>`<label><input type="checkbox" ${dn[k]?'checked':''} ${can('zk.done')?'':'disabled'} onchange="PJ.done('${id}','${cur.id}',${k},this.checked)"> ${esc(o)}</label>`).join('')}${ci<P.length-1&&can('zk.phase')?`<button class="btn sm" onclick="PJ.phase('${id}','${P[ci+1].id}')">Ďalej: ${esc(P[ci+1].n)} ›</button>`:''}</div>`:''}`}
function phase(id,ph,force){const o={...S.items[id]};if(o.phase===ph)return;const P=phasesOf(o),ci=Math.max(0,P.findIndex(x=>x.id===o.phase)),ti=P.findIndex(x=>x.id===ph);
  if(ti>ci&&!force){const miss=[];for(let i=ci;i<ti;i++){const d=(o.done||{})[P[i].id]||{};(P[i].out||[]).forEach((x,k)=>{if(!d[k])miss.push([P[i].n,x])})}
    if(miss.length){const adm=!window.AUTH||!AUTH.srv||AUTH.admin;modal(`<h2>Najprv treba dokončiť</h2><p class="dim">Projekt sa posúva len v poradí, aby nič nevypadlo. Chýba:</p><ul class="pqmiss">${miss.map(([f,x])=>`<li><span>${esc(f)}</span>${esc(x)}</li>`).join('')}</ul><div class="mfoot">${adm?`<button class="btn" onclick="closeModal();PJ.phase('${id}','${ph}',1)">Posunúť aj tak</button>`:'<div></div>'}<button class="btn p" onclick="closeModal()">Rozumiem</button></div>`);return}}
  const n=(P[ti]||{}).n||ph;o.phase=ph;o.status=P[P.length-1].id===ph?'odovzdana':'rozprac';
  o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowLocal(),t:'Fáza: '+n+(force?' (bez dokončenia výstupov)':'')}];save(id,o)}
function done(id,ph,k,v){const o={...S.items[id]};const d={...(o.done||{})};d[ph]={...(d[ph]||{}),[k]:v};o.done=d;const P0=phasesOf(o),P=P0.find(x=>x.id===ph);
  if(v&&P)o.log=[...(o.log||[]),{id:uid(),k:'odovz',d:nowLocal(),t:'Hotové: '+P.out[k]}];
  // všetko hotové → projekt sa sám posunie do ďalšej fázy
  const i=P0.findIndex(x=>x.id===ph);if(v&&P&&o.phase===ph&&i<P0.length-1&&(P.out||[]).every((_,j)=>d[ph][j])&&can('zk.phase')){const nx=P0[i+1];o.phase=nx.id;o.status=i+1===P0.length-1?'odovzdana':'rozprac';o.log.push({id:uid(),k:'stav',d:nowLocal(),t:'Fáza: '+nx.n});setTimeout(()=>toast('Hotovo – projekt ide ďalej: '+nx.n),50)}
  save(id,o)}
// ---------- zmazanie (PIN + priečinok v OneDrive do koša) ----------
function delAsk(id){const p=S.items[id];const kids=isCP(p)?[]:(p.cpIds||[]).filter(c=>S.items[c]);
  modal(`<h2>Zmazať ${isCP(p)?'cenovú ponuku':'projekt'} ${esc(p.no)}?</h2><p>Zmaže sa z appky a jeho priečinok <b>${esc(pFolder(p))}</b> sa v OneDrive presunie do koša${kids.length?' – aj s priradenými CP vnútri':''}. Z koša OneDrive sa dá obnoviť ešte 93 dní.</p>
   <form id="pjdel"><div class="f"><label>${window.AUTH&&AUTH.srv&&!AUTH.admin?'Na potvrdenie napíš číslo '+esc(p.no):'Na potvrdenie zadaj PIN'}</label><input name="pin" type="${window.AUTH&&AUTH.srv&&!AUTH.admin?'text':'password'}" inputmode="numeric" autocomplete="off" required></div>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p pjred">Zmazať natrvalo z appky</button></div></div></form>`);
  const f=document.getElementById('pjdel');setTimeout(()=>f.pin.focus(),40);
  f.onsubmit=async ev=>{ev.preventDefault();const hv=await pinHash(f.pin.value);if(window.AUTH&&AUTH.srv&&!AUTH.admin?f.pin.value!==String(p.no):(hv!==PIN0&&!(settings().pin&&hv===settings().pin))){toast(window.AUTH&&AUTH.srv&&!AUTH.admin?'Zadaj presne číslo '+p.no:'Nesprávny PIN');f.pin.value='';f.pin.focus();return}
    closeModal();let msg='Zmazané z appky';
    if(pFs()){try{const it=await AUTH.item(pFolder(p));if(it){const r=AUTH.remove?await AUTH.remove(pFolder(p)).then(()=>({ok:true})).catch(e=>({status:e.message})):await AUTH.graph(`/me/drive/items/${it.id}`,{method:'DELETE'});msg=r.ok||r.status===204?'Zmazané – priečinok je v koši OneDrive':'Zmazané z appky, priečinok sa nepodarilo zmazať ('+r.status+')'}}catch(e){msg='Zmazané z appky, priečinok sa nepodarilo zmazať'}}
    if(isCP(p)&&p.zkId&&S.items[p.zkId]){const z={...S.items[p.zkId]};z.cpIds=(z.cpIds||[]).filter(x=>x!==id);save(p.zkId,z)}
    kids.forEach(c=>del(c));S.proj=null;del(id);toast(msg)}}
function set(id,ch){const o={...S.items[id],...ch};if(ch.status&&ch.status!==S.items[id].status)o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowStamp(),t:'Stav: '+stName(ch.status)}];save(id,o)}
function logAdd(id,f){const d=new FormData(f);const o={...S.items[id]};o.log=[...(o.log||[]),{id:uid(),k:d.get('k')||'pozn',d:d.get('d')||nowStamp(),t:String(d.get('t')).trim()}];save(id,o)}
function logDel(id,lid){const o={...S.items[id]};o.log=(o.log||[]).filter(l=>l.id!==lid);save(id,o)}
async function openDir(id){const w=window.open('about:blank','_blank');try{const it=await AUTH.item(pFolder(S.items[id]));if(it&&it.webUrl)w.location=it.webUrl;else{w.close();toast('Priečinok ešte neexistuje')}}catch(e){w.close();toast('Priečinok sa nepodarilo otvoriť')}}

// ---------- šablóny štruktúry ----------
let TE=null;   // rozpracovaná šablóna v editore
function tplOpen(){S.pTpl=true;S.proj=null;TE=null;render();scrollTo(0,0)}
function vTpl(){const T=tpls();if(!TE){const t=T.find(x=>x.id===S.pTplSel)||T[0];TE=JSON.parse(JSON.stringify(t))}
  const paths=[];const walk=(ns,pre)=>ns.forEach(n=>{const pth=pre?pre+'/'+n.n:n.n;paths.push(pth);if(n.ch)walk(n.ch,pth)});walk(TE.tree,'');
  const node=(n,path,depth)=>{const pth=path?path+'/'+n.n:n.n;const key=pth;return `<div class="tpn" style="--d:${depth}"><svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
     <input value="${esc(n.n)}" data-k="${esc(key)}" onchange="PJ.tRen(this.dataset.k,this.value)">
     <label class="tpc" title="Sem sa ukladajú výpočty"><input type="radio" name="tpcalc" ${TE.calc===pth?'checked':''} onchange="PJ.tCalc('${esc(pth)}')"> výpočty</label>${kindOf(TE)==='zk'?`<label class="tpc" title="Sem sa presunie priečinok cenovej ponuky"><input type="radio" name="tpcp" ${TE.cpDir===pth?'checked':''} onchange="PJ.tCp('${esc(pth)}')"> CP</label>`:''}
     <button title="Pridať podpriečinok" onclick="PJ.tAdd('${esc(pth)}')">+</button><button title="Vyššie" onclick="PJ.tMove('${esc(pth)}',-1)">↑</button><button title="Nižšie" onclick="PJ.tMove('${esc(pth)}',1)">↓</button><button title="Odstrániť" onclick="PJ.tDel('${esc(pth)}')">×</button></div>${(n.ch||[]).map(c=>node(c,pth,depth+1)).join('')}`};
  return `<div class="pj"><button class="pjback" onclick="S.pTpl=false;PJ.tReset();render()">‹ Projekty</button>
  <div class="pjh"><h1>Šablóny</h1><span class="pjsp"></span><button class="btn" onclick="PJ.tNew('cp')">+ Šablóna CP</button><button class="btn" onclick="PJ.tNew('zk')">+ Šablóna projektu</button><button class="btn" onclick="PJ.tDup()">Duplikovať</button></div>
  <div class="tpg"><div class="pjc tpl">${[['cp','Cenové ponuky'],['zk','Projekty']].map(([k,n])=>`<div class="tplh">${n}</div>`+T.filter(t=>kindOf(t)===k).map(t=>`<button class="${t.id===TE.id?'on':''}" onclick="PJ.tSel('${t.id}')"><b>${esc(t.name)}</b><small>${t.id===tset()[k==='cp'?'ptplDefCp':'ptplDef']?'predvolená · ':''}${countN(t.tree)} priečinkov${k==='zk'?' · '+(t.phases||DEF_PH).length+' fáz':''}</small></button>`).join('')).join('')}${TE.id&&!T.some(t=>t.id===TE.id)?`<button class="on"><b>${esc(TE.name||'Nová šablóna')}</b><small>neuložená</small></button>`:''}</div>
   <div class="pjc"><div class="fr"><div class="f"><label>Názov šablóny ${kindOf(TE)==='cp'?'cenovej ponuky':'projektu'}</label><input value="${esc(TE.name)}" onchange="PJ.tName(this.value)" placeholder="napr. TECTUM, LERAC"></div><div class="f"><label>Kde vznikajú priečinky <span class="dim">({YY} = rok, napr. 1_Projekty/{YY}_CP)</span></label><input value="${esc(TE.base||ROOT)}" onchange="PJ.tBase(this.value)"></div></div>
    <div class="tptree">${TE.tree.map(n=>node(n,'',0)).join('')||'<p class="dim">Zatiaľ žiadne priečinky.</p>'}</div>
    <div class="tpb"><button class="btn sm" onclick="PJ.tAdd('')">+ Priečinok</button><label class="tpc"><input type="radio" name="tpcalc" ${!TE.calc?'checked':''} onchange="PJ.tCalc('')"> výpočty do koreňa projektu</label></div>
    <p class="dim">Výpočty z Excelu sa uložia do: <b>${esc(TE.calc||'koreňa')}</b>.${kindOf(TE)==='zk'?` Priečinok prijatej cenovej ponuky sa presunie do: <b>${esc(TE.cpDir||'koreňa projektu')}</b>.`:''} Zmena šablóny sa týka len nových ${kindOf(TE)==='cp'?'CP':'projektov'}.</p>
    ${kindOf(TE)==='zk'?`<h3 class="tph">Fázy projektu</h3>${phasesEd()}`:''}
    <h3 class="tph">Názov priečinka projektu</h3>${namingEd()}
    <div class="mfoot"><div style="display:flex;gap:8px">${T.some(t=>t.id===TE.id)?`<button class="btn q" onclick="PJ.tRemove()">Zmazať šablónu</button>`:''}<button class="btn q" onclick="PJ.tDefault()">Nastaviť ako predvolenú</button></div><button class="btn p" onclick="PJ.tSave()">Uložiť šablónu</button></div></div></div>${trEd()}</div>`}
function trTexts(){const set=new Set();const add=x=>{x=String(x||'').trim();if(x&&!/^[\d\s.,\-–_/()]+$/.test(x))set.add(x)};
  tpls().forEach(t=>{(kindOf(t)==='zk'?(t.phases||DEF_PH):[]).forEach(ph=>{add(ph.n);(ph.out||[]).forEach(add)});(naming(t).parts||[]).forEach(pt=>{add(pt.label);(pt.opts||[]).forEach(o=>add(o[1]))})});
  cardTpls().forEach(c=>{add(c.title);(c.rows||[]).forEach(r=>add(r.l))});return [...set]}
function trEd(){const T=trTexts(),own=tset().trans||{},B=window.HU_BASE||{};
  return `<div class="pjc" data-notr><div class="pjch"><h3>Preklady do maďarčiny</h3><span class="dim">texty zo šablón (fázy, výstupy, karty, časti názvu) – tak ich uvidia používatelia s maďarčinou</span><span class="pjsp"></span><button class="btn sm p" onclick="PJ.trSave()">Uložiť preklady</button></div>
   <div class="trg" id="trg">${T.map(x=>`<label><span>${esc(x)}</span><input data-sk="${esc(x)}" value="${esc(own[x]||'')}" placeholder="${esc(B[x]||'chýba preklad')}"></label>`).join('')}</div>
   <p class="dim" style="font-size:12.5px">Sivý text je predvolený preklad – použije sa, ak políčko necháš prázdne. Kde preklad chýba, zobrazí sa slovenský text.</p></div>`}
function namingEd(){if(!TE.naming)TE.naming=JSON.parse(JSON.stringify(DEF_NAMING));const N=TE.naming;
  const SEPS=[['_','_'],['-','-'],[' - ',' - '],[' – ',' – '],[' ','medzera'],['','nič']];
  const ex={};N.parts.forEach(pt=>ex[pt.id]=pt.t==='list'?((pt.opts||[])[0]||[''])[0]:({place:'Zlaté Moravce',client:'Bielik',title:'Hala Senec'}[pt.role]||pt.label));
  return `<div class="fr"><div class="f" style="max-width:220px"><label>Číslo projektu</label><input value="${esc(N.no)}" onchange="PJ.nSet('no',this.value)"></div>
     <div class="f" style="max-width:220px"><label>Medzery v názvoch</label><select onchange="PJ.nSet('spaces',this.value)">${[[' ','ponechať'],['_','nahradiť _'],['-','nahradiť -']].map(([v,n])=>`<option value="${v}"${N.spaces===v?' selected':''}>${n}</option>`).join('')}</select></div></div>
    <p class="dim tpn2">YY = rok, MM = mesiac, NNN = poradové číslo (počet N = počet číslic). Napr. {YY}KR{NNN} → ${esc(nextNo('{YY}KR{NNN}'))}, {YY}{MM}{NN} → ${esc(nextNo('{YY}{MM}{NN}'))}</p>
    <div class="nmp">${N.parts.map((pt,k)=>`<div class="nmr"><select title="Oddeľovač pred časťou" onchange="PJ.nPart('${pt.id}','sep',this.value)">${SEPS.map(([v,n])=>`<option value="${esc(v)}"${(pt.sep??'_')===v?' selected':''}>${esc(n)}</option>`).join('')}</select>
      <input value="${esc(pt.label)}" onchange="PJ.nPart('${pt.id}','label',this.value)"><span class="nmt">${pt.t==='list'?'zoznam':'text'}${pt.role?' · '+({client:'objednávateľ',place:'miesto',title:'názov'}[pt.role]):''}</span>
      ${pt.t==='list'?`<button class="btn sm" onclick="PJ.nOptsDlg('${pt.id}')">Položky (${(pt.opts||[]).length})</button>`:'<span></span>'}
      <button onclick="PJ.nMove('${pt.id}',-1)">↑</button><button onclick="PJ.nMove('${pt.id}',1)">↓</button><button onclick="PJ.nDel('${pt.id}')">×</button></div>`).join('')}</div>
    <div class="tpb"><select id="nmAdd">${Object.entries(PRE).map(([k,v])=>`<option value="${k}">${esc(v.label)}${v.t==='list'&&v.opts.length?' (zoznam)':''}</option>`).join('')}</select><button class="btn sm" onclick="PJ.nAdd(document.getElementById('nmAdd').value)">+ Pridať časť</button></div>
    <p class="nmx">Príklad: <b>${esc(folderName(TE,nextNo(N.no),ex))}</b></p>`}
function phasesEd(){if(!TE.phases)TE.phases=JSON.parse(JSON.stringify(DEF_PH));
  return `<p class="dim tpn2">Po prijatí ponuky prechádza projekt týmito fázami. Výstupy sú body na odškrtnutie (jeden na riadok).</p><div class="phe">${TE.phases.map((ph,k)=>`<div class="pher"><span class="phen">${k+1}</span><div><input value="${esc(ph.n)}" onchange="PJ.pSet(${k},'n',this.value)"><textarea rows="${Math.max(2,(ph.out||[]).length)}" onchange="PJ.pSet(${k},'out',this.value)" placeholder="výstupy fázy, jeden na riadok">${esc((ph.out||[]).join('\n'))}</textarea></div><span class="phb"><button onclick="PJ.pMove(${k},-1)">↑</button><button onclick="PJ.pMove(${k},1)">↓</button><button onclick="PJ.pDel(${k})">×</button></span></div>`).join('')}</div><button class="btn sm" onclick="PJ.pAdd()">+ Fáza</button>`}
const countN=ns=>(ns||[]).reduce((s,n)=>s+1+countN(n.ch),0);
function findP(path){const parts=path.split('/');let arr=TE.tree,n=null,parent=null;for(const nm of parts){parent=arr;n=arr.find(x=>x.n===nm);if(!n)return {};arr=n.ch=n.ch||[]}return {n,parent}}
function calcRen(id,i){const c=S.items[id].calcs[i];modal(`<h2>Premenovať výpočet</h2><form id="pjcr"><div class="f"><label>Názov v projekte</label><input name="n" value="${esc(c.name)}" required></div><p class="dim">Mení sa len názov v appke. Súbor ostáva: ${esc(String(c.xlsx||c.file||'').split('/').pop())}</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  const f=document.getElementById('pjcr');setTimeout(()=>{f.n.focus();f.n.select()},30);f.onsubmit=ev=>{ev.preventDefault();const o={...S.items[id]};o.calcs=[...o.calcs];o.calcs[i]={...c,name:String(new FormData(f).get('n')).trim()};save(id,o);closeModal()}}
function calcDel(id,i){const c=S.items[id].calcs[i];modal(`<h2>Odstrániť výpočet zo zoznamu?</h2><p><b>${esc(c.name)}</b> zmizne z projektu v appke. Súbory xlsx a PDF v OneDrive ostanú.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="pjcd">Odstrániť</button></div></div>`);
  document.getElementById('pjcd').onclick=()=>{const o={...S.items[id]};o.calcs=o.calcs.filter((_,k)=>k!==i);save(id,o);closeModal()}}
let OBQ='',OBST=false;
function objOpen(){const canE=can('cp.create')||can('cp.edit')||can('zk.edit');const q=nkey(OBQ);
  // doplň objednávateľov z existujúcich CP a projektov, ktorí ešte v databáze nie sú
  const known=new Set(objs().map(o=>nkey(o.name)));const extra=[...new Set(projs().map(p=>String(p.client||'').trim()).filter(Boolean))].filter(n=>!known.has(nkey(n)));
  const L=[...objs(),...extra.map(n=>({name:n,st:false,id:'',ghost:true}))].filter(o=>(!q||nkey(o.name).includes(q))&&(!OBST||o.st));
  modal(`<h2>Objednávatelia</h2><div class="obtb"><input id="obq" placeholder="Hľadať objednávateľa…" value="${esc(OBQ)}"><label class="zlm"><input type="checkbox" id="obst" ${OBST?'checked':''}> len ★ stáli</label>${canE?`<button class="btn sm p" onclick="PJ.objEdit('')">+ Nový</button>`:''}</div>
   <div class="obl">${L.map(o=>`<div class="obr">${canE?`<button class="obs ${o.st?'on':''}" title="stály objednávateľ" onclick="PJ.objStar('${esc(o.id)}','${esc(o.name.replace(/'/g,"\\'"))}')">★</button>`:`<i class="obs ${o.st?'on':''}">★</i>`}<span class="obn"><b data-notr>${esc(o.name)}</b><small>${[o.phone,o.email].filter(Boolean).map(esc).join(' · ')||''}</small></span><button class="hlink" onclick="closeModal();S.pFl=Object.assign(S.pFl||{},{ob:'${nkey(o.name)}',st:'all'});render()">${(n=>n+' '+(n===1?'ponuka/projekt':n>1&&n<5?'ponuky/projekty':'ponúk/projektov'))(objCount(o.name))}</button>${canE&&o.id?`<button class="hlink" onclick="PJ.objEdit('${o.id}')">upraviť</button>`:''}</div>`).join('')||'<p class="dim">Nič sa nenašlo.</p>'}</div>
   <div class="mfoot"><div></div><button class="btn" onclick="closeModal()">Zavrieť</button></div>`);
  const i=document.getElementById('obq');i.focus();i.setSelectionRange(i.value.length,i.value.length);i.oninput=()=>{OBQ=i.value;clearTimeout(objOpen.t);objOpen.t=setTimeout(objOpen,200)};
  document.getElementById('obst').onchange=e=>{OBST=e.target.checked;objOpen()}}
function objStar(id,name){if(id){const o=S.items[id];save(id,{...o,st:!o.st})}else objSave(name,true,myMk()==='all'?'sk':myMk());setTimeout(objOpen,50)}
function objEdit(id){const o=id?{...S.items[id]}:{name:'',st:false,phone:'',email:'',note:'',mk:myMk()==='all'?'sk':myMk()};
  modal(`<h2>${id?esc(o.name):'Nový objednávateľ'}</h2><form id="obf"><div class="f"><label>Názov / meno</label><input name="name" value="${esc(o.name)}" required></div>
   <label class="zlm"><input type="checkbox" name="st" ${o.st?'checked':''}> ★ stály objednávateľ</label>
   <div class="fr"><div class="f"><label>Telefón</label><input name="phone" value="${esc(o.phone||'')}"></div><div class="f"><label>E-mail</label><input name="email" value="${esc(o.email||'')}"></div></div>
   <div class="f"><label>Poznámka</label><textarea name="note" rows="2">${esc(o.note||'')}</textarea></div>
   <div class="mfoot"><div>${id&&(can('del')||!objCount(o.name))?`<button type="button" class="btn q" onclick="PJ.objDel('${id}')">Zmazať</button>`:''}</div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="PJ.objOpen()">Späť</button><button class="btn p">Uložiť</button></div></div></form>`);
  const f=document.getElementById('obf');f.onsubmit=ev=>{ev.preventDefault();const name=f.name.value.trim();if(!name)return;const dup=findObj(name);if(dup&&dup.id!==id){toast('Objednávateľ '+dup.name+' už existuje');return}
    const d={...o,kind:'objed',name,st:f.st.checked,phone:f.phone.value.trim(),email:f.email.value.trim(),note:f.note.value.trim()};delete d.id;save(id||'ob_'+uid(),d);toast('Uložené');objOpen()}}
function objDel(id){const o=S.items[id];modal(`<h2>Zmazať objednávateľa?</h2><p><b data-notr>${esc(o.name)}</b> sa odstráni z databázy objednávateľov. Cenové ponuky a projekty ostanú bez zmeny.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="PJ.objEdit('${id}')">Zrušiť</button><button class="btn p pjred" onclick="del('${id}');PJ.objOpen()">Zmazať</button></div></div>`)}

// ---------- štýly: cesta zákazky ----------
{const st=document.createElement('style');st.textContent=`
.pq{gap:16px}.pq .pvh{margin-bottom:0}
.pqroad{display:flex;align-items:center;gap:0;padding:14px 18px;border-radius:16px;background:#131416;overflow-x:auto;scrollbar-width:none}
.pqroad s{flex:1;min-width:18px;height:1px;margin:0 6px;background:linear-gradient(90deg,rgba(215,183,121,.45),rgba(255,255,255,.08))}
.pqnode{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;padding:6px 10px 6px 6px;border-radius:12px;flex:none;transition:background .15s}
.pqnode:hover{background:rgba(255,255,255,.04)}.pqnode i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(215,183,121,.1);color:#d7b779;box-shadow:inset 0 0 0 1px rgba(215,183,121,.35)}
.pqnode i svg,.pqh i svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.pqnode span{font-size:13px;color:var(--ink2);white-space:nowrap}.pqnode b{font-size:18px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}
.pqnode.z i{background:rgba(255,255,255,.03);color:#6a7078;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}.pqnode.z b{color:#6a7078}
.pqnode.pqsl{margin-left:18px;padding-left:12px;border-left:1px solid rgba(255,255,255,.08);border-radius:0 12px 12px 0}.pqnode.pqsl span{color:var(--muted)}.pqnode.pqsl b{font-size:14px;color:var(--muted)}
.pqfl{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.pqseg{display:inline-flex;padding:3px;border-radius:10px;background:rgba(255,255,255,.04)}.pqseg button{border:0;background:none;color:var(--muted);font:inherit;font-size:13px;padding:6px 14px;border-radius:7px;cursor:pointer}.pqseg button.on{background:rgba(255,255,255,.09);color:var(--ink);font-weight:600}
.pqqn{font-size:12.5px;color:var(--muted);margin-left:auto}
.pqsec{border-radius:16px;background:#131416;overflow:hidden;scroll-margin-top:16px}
.pqh{display:flex;align-items:center;gap:12px;padding:14px 18px}.pqh i{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.04);color:#c9cdd2;flex:none}
.pqh>div{flex:1;min-width:0}.pqh h2{margin:0;font-size:15px;font-weight:600}.pqh span{font-size:12px;color:var(--muted)}.pqh>b{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}
.pqtg{font-style:normal;font-size:12px;color:var(--muted);padding:4px 10px;border-radius:7px;border:1px solid rgba(255,255,255,.08)}
.pqsec.pq-done .pqh,.pqsec.pq-sleep .pqh{cursor:pointer}.pqsec.coll{background:rgba(19,20,22,.6)}.pqsec.pq-done .pqh i,.pqsec.pq-sleep .pqh i{color:#7d838b}
.pqsec.pq-cp .pqh i{color:#d7b779;background:rgba(215,183,121,.08)}
.pqlist{padding:0 8px 8px}
.pqsub{display:flex;align-items:center;gap:8px;padding:12px 12px 6px;font-size:12px;color:#8d939b;font-weight:600}.pqsub i{font-style:normal;font-weight:500;color:#5f656d}
.pqr{display:grid;grid-template-columns:96px minmax(0,1fr) minmax(0,260px) minmax(0,130px) 72px 96px;gap:14px;align-items:center;padding:8px 12px;border-radius:10px;cursor:pointer;transition:background .12s}
.pqr:hover{background:rgba(255,255,255,.035)}.pqr:focus-visible{outline:2px solid #c9a96a;outline-offset:-2px}
.pqno{font-size:12.5px;font-weight:600;color:#c9a96a;font-variant-numeric:tabular-nums;display:flex;align-items:center;gap:5px;white-space:nowrap}
.pqn{display:flex;flex-direction:column;min-width:0}.pqn b{font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pqn small{font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pqs{min-width:0;display:flex}.pqs em{font-style:normal;font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pqnx{all:unset;box-sizing:border-box;cursor:pointer;max-width:100%;font-size:12px;padding:4px 10px;border-radius:7px;border:1px solid rgba(215,183,121,.35);color:#e4d3ac;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .12s}
.pqnx:hover{background:rgba(215,183,121,.12)}.pqnx.ck{border-color:rgba(255,255,255,.12);color:var(--ink2)}.pqnx.ck:hover{border-color:rgba(126,210,154,.5);color:#bfe8cd;background:rgba(126,210,154,.08)}
.pqw{font-size:12.5px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pqa{font-size:12px;color:var(--muted);text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.pqa.st{color:#d9a978}
.pqd{display:flex;align-items:center;justify-content:flex-end;gap:6px;font-size:12px;color:var(--ink2);font-variant-numeric:tabular-nums;white-space:nowrap}.pqd .late{color:#e08a7e}.pqd .soon{color:#e0b46a}
.pqzz{all:unset;cursor:pointer;width:24px;height:24px;border-radius:6px;display:grid;place-items:center;color:#6f747c;opacity:0;transition:opacity .12s}.pqr:hover .pqzz{opacity:1}.pqzz:hover{background:rgba(255,255,255,.07);color:#fff}.pqzz svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round}
.pqwk{all:unset;cursor:pointer;font-size:12px;padding:4px 10px;border-radius:7px;border:1px solid rgba(215,183,121,.4);color:#e4d3ac}.pqwk:hover{background:rgba(215,183,121,.12)}
.pqem{margin:4px 12px 10px;font-size:12.5px;color:var(--muted)}
.pqmore{all:unset;cursor:pointer;display:block;margin:8px auto 4px;font-size:12.5px;color:#c9a96a;padding:6px 12px;border-radius:7px}.pqmore:hover{background:rgba(255,255,255,.04)}
.cpst{border-radius:14px;background:rgba(255,255,255,.025);padding:12px 14px;margin:12px 0}.cpsh{display:flex;align-items:center;gap:10px;margin-bottom:8px}.cpsh b{font-size:13.5px}.cpsh span{font-size:12px;color:#d7b779}.cpsh i{flex:1}
.cpsl{display:flex;flex-wrap:wrap;gap:6px}.cpi{all:unset;display:inline-flex;align-items:center;gap:7px;font-size:12.5px;padding:5px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.08);color:var(--ink2)}button.cpi{cursor:pointer}button.cpi:hover{border-color:rgba(255,255,255,.2)}
.cpi i{width:14px;height:14px;border-radius:4px;border:1px solid rgba(255,255,255,.25);display:grid;place-items:center;font-style:normal;font-size:10px}.cpi.ok{color:var(--ink)}.cpi.ok i{background:#d7b779;border-color:#d7b779;color:#1d170c}.cpi.op{border-style:dashed;color:var(--muted)}
.pqmiss{list-style:none;padding:0;margin:8px 0 16px;display:flex;flex-direction:column;gap:6px}.pqmiss li{display:flex;gap:10px;font-size:14px}.pqmiss li span{color:var(--muted);min-width:150px;font-size:12.5px}

.pbls{border-radius:16px;background:#131416;padding:4px 10px 10px}
.pbhd,.pbr2{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,2fr) 120px 190px 46px;gap:18px;align-items:center}
.pbhd{position:sticky;top:0;z-index:2;background:#131416;padding:12px 10px 10px;border-bottom:1px solid rgba(255,255,255,.06);margin-bottom:4px}
.pbtk{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:center}
.pbtk.hd button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 0;border-radius:8px}.pbtk.hd button:hover{background:rgba(255,255,255,.04)}
.pbtk.hd b{font-size:12px;font-weight:500;color:var(--ink2)}.pbtk.hd small{font-size:11px;color:#6a7078;font-variant-numeric:tabular-nums}.pbtk.hd button.on b{color:#e4d3ac}.pbtk.hd button.on{background:rgba(215,183,121,.08)}
.pbr2{padding:9px 10px 20px;border-radius:10px;cursor:pointer;transition:background .12s}.pbr2:hover{background:rgba(255,255,255,.035)}.pbr2:focus-visible{outline:2px solid #c9a96a;outline-offset:-2px}
.pbnm{display:flex;flex-direction:column;min-width:0}.pbnm b{font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pbnm small{font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pbno{color:#c9a96a;font-weight:600;margin-right:7px;font-variant-numeric:tabular-nums}
.pbtk:not(.hd)::before{content:"";position:absolute;left:calc(100%/10);right:calc(100%/10);top:50%;height:2px;margin-top:-1px;background:rgba(255,255,255,.08);border-radius:1px}
.pbtk:not(.hd)::after{content:"";position:absolute;left:calc(100%/10);top:50%;height:2px;margin-top:-1px;width:calc((100% - 100%/5) * var(--i) / 4);max-width:calc(100% - 100%/5);background:rgba(215,183,121,.55);border-radius:1px}
.pbtk i{position:relative;z-index:1;justify-self:center;width:9px;height:9px;border-radius:50%;background:#2a2c30;box-shadow:0 0 0 3px #131416}
.pbtk i.d{background:#a8946a}.pbtk i.c{width:15px;height:15px;background:#d7b779;box-shadow:0 0 0 3px #131416,0 0 0 6px rgba(215,183,121,.18)}
.pbr2:hover .pbtk i{box-shadow:0 0 0 3px #1b1c1f}.pbr2:hover .pbtk i.c{box-shadow:0 0 0 3px #1b1c1f,0 0 0 6px rgba(215,183,121,.18)}
.pbtk em{position:absolute;top:calc(50% + 12px);grid-row:1;font-style:normal;font-size:11.5px;color:#e4d3ac;white-space:nowrap;justify-self:center;max-width:220%;overflow:hidden;text-overflow:ellipsis}
.pbtk em{position:static;grid-row:2;margin-top:6px;text-align:center;overflow:visible}.pbtk em.r{text-align:right;justify-self:end}
.pbtk{grid-template-rows:15px auto}.pbtk i{grid-row:1}.pbtk:not(.hd)::before,.pbtk:not(.hd)::after{top:7.5px}
.pbtk.dim::after{background:rgba(255,255,255,.18)}.pbtk.dim i.d{background:#4a4d52}.pbtk.dim i.c{background:#8e949c;box-shadow:0 0 0 3px #131416}.pbtk.dim em{color:var(--muted)}
.pbr2.mut .pbnm b{color:var(--ink2)}
.pbwho{font-size:12.5px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pbact{display:flex;justify-content:flex-end;align-items:center;gap:6px;min-width:0}.pqn2{all:unset;cursor:pointer;font-size:11.5px;color:var(--muted);padding:4px 6px;border-radius:6px;white-space:nowrap}.pqn2:hover{color:var(--ink);background:rgba(255,255,255,.05)}.pbact .pqnx{max-width:100%}
.pbx3{display:flex;flex-direction:column;gap:10px}.pbrole{align-self:flex-start}.pbgt{display:flex;align-items:center;gap:8px;padding:14px 10px 4px;font-size:12.5px}.pbgt b{font-weight:600}.pbgt span{color:var(--muted)}.pbx3 .pbm{display:block;margin:10px auto 4px}
.pbgap{display:block;height:1px;margin:6px 10px;background:rgba(255,255,255,.05)}
.pbdr{border-radius:16px;background:rgba(19,20,22,.7);padding:4px 10px}
.pbdh{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;padding:12px 10px}.pbdh b{font-size:14px;font-weight:600}.pbdh span{font-size:13px;color:var(--muted)}.pbdh i{margin-left:auto;font-style:normal;font-size:12px;color:var(--muted);padding:4px 10px;border-radius:7px;border:1px solid rgba(255,255,255,.08)}
@media(max-width:1200px){.pbhd,.pbr2{grid-template-columns:minmax(0,1fr) minmax(0,1.8fr) 170px 40px}.pbwho,.pbhd>span:nth-child(3){display:none}}
@media(max-width:800px){.pbhd,.pbr2{grid-template-columns:minmax(0,1fr) 40px}.pbhd{display:none}.pbtk{grid-column:1/-1;grid-row:2}.pbact{grid-column:1/-1}.pqa{grid-row:1;grid-column:2}}

/* prehľadnosť cesty */
.pbhd,.pbr2{grid-template-columns:minmax(0,1.15fr) minmax(300px,1.9fr) 120px 230px 44px!important;gap:22px!important}
.pbtk em{max-width:260px;overflow:hidden!important;text-overflow:ellipsis;white-space:nowrap}
.pbtk em.l{justify-self:start!important;text-align:left!important}.pbtk em.r{justify-self:end!important;text-align:right!important}
.pbtk.hd b{font-size:11.5px!important;letter-spacing:0}.pbtk.hd small{color:#7d838b!important}.pbtk.hd button{padding:4px 2px!important}
.pbact .pqnx{white-space:normal!important;text-overflow:clip;overflow:visible;line-height:1.3;text-align:left;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important;padding:5px 10px!important}
.pbr2{padding:10px 10px 22px!important;align-items:start!important}.pbr2>.pbnm,.pbr2>.pbwho,.pbr2>.pbact,.pbr2>.pqa{align-self:center}
.pbgt{padding:12px 10px 4px!important}.pbgt.sp{margin-top:6px;border-top:1px solid rgba(255,255,255,.05);padding-top:14px!important}.pbgt b{font-size:12.5px;color:var(--ink2)}
@media(max-width:1300px){.pbhd,.pbr2{grid-template-columns:minmax(0,1fr) minmax(260px,1.7fr) 200px 40px!important}.pbwho,.pbhd>span:nth-child(3){display:none}}
@media(max-width:800px){.pbhd,.pbr2{grid-template-columns:minmax(0,1fr) 40px!important}}
@media(max-width:1200px){.pqr{grid-template-columns:90px minmax(0,1fr) minmax(0,220px) 70px 90px}.pqw{display:none}}
@media(max-width:800px){.pqr{grid-template-columns:80px minmax(0,1fr) 80px;row-gap:4px}.pqs{grid-column:2/4;grid-row:2}.pqa{display:none}.pqnode span{display:none}.pqh span{display:none}}
`;document.head.appendChild(st)}
const PJ=window.PJ={pseen,jump,snooze,wake,cpChk,cpRev,cpTg,cpFlow,srt,flip,importDlg,pick,hpick,board,wf,wfStart,objOpen,objStar,objEdit,objDel,util:{stateOf,phasesOf,isCP,fname,mkOf,tplOf,wfOf,grpOf,WF,stepOf,stageOf},newDlg,moveCp,assignCp,toProject,phase,done,calcRen,calcDel,cardAdd,cardNew,cardEdit,cardDel,cardTplSave,edit,set,logAdd,logDel,delAsk,openDir,browse,upload,tplOpen,
  drop(ev,id){ev.preventDefault();ev.currentTarget.classList.remove('drag');upload(id,ev.dataTransfer.files)},
  tReset(){TE=null},
  trSave(){const o={...(tset().trans||{})};document.querySelectorAll('#trg input').forEach(i=>{const k=i.dataset.sk,v=i.value.trim();if(v)o[k]=v;else delete o[k]});saveT({trans:o});toast('Preklady sú uložené')},
  tBase(v){TE.base=v.trim().replace(/^\/+|\/+$/g,'')||ROOT},tCp(v){TE.cpDir=v;render()},
  pSet(k,f,v){TE.phases[k][f]=f==='out'?String(v).split('\n').map(x=>x.trim()).filter(Boolean):v.trim()},
  pAdd(){TE.phases.push({id:uid(),n:'Nová fáza',out:[]});render()},pDel(k){if(TE.phases.length<2)return;TE.phases.splice(k,1);render()},
  pMove(k,d){const a=TE.phases,j=k+d;if(j<0||j>=a.length)return;a.splice(j,0,a.splice(k,1)[0]);render()},
  nSet(k,v){TE.naming[k]=k==='no'?v.trim():v;render()},
  nPart(id,k,v){const pt=TE.naming.parts.find(x=>x.id===id);if(pt)pt[k]=k==='label'?v.trim():v;render()},
  nAdd(k){const p=PRE[k];TE.naming.parts.push({...JSON.parse(JSON.stringify(p)),id:uid(),k,sep:'_'});render()},
  nDel(id){TE.naming.parts=TE.naming.parts.filter(x=>x.id!==id);render()},
  nMove(id,d){const a=TE.naming.parts,i=a.findIndex(x=>x.id===id),j=i+d;if(j<0||j>=a.length)return;a.splice(j,0,a.splice(i,1)[0]);render()},
  nOptsDlg(id){const pt=TE.naming.parts.find(x=>x.id===id);modal(`<h2>${esc(pt.label)} – položky</h2><p class="dim">Jedna položka na riadok: SKRATKA = popis. Do názvu priečinka ide skratka.</p><form id="nmo"><textarea name="t" rows="12" style="width:100%;font-family:ui-monospace,Consolas,monospace">${esc((pt.opts||[]).map(([c,d])=>d?c+' = '+d:c).join('\n'))}</textarea><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Použiť</button></div></div></form>`);
    const f=document.getElementById('nmo');f.onsubmit=ev=>{ev.preventDefault();pt.opts=String(f.t.value).split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.split('=');return [m[0].trim(),(m.slice(1).join('=')||'').trim()]});closeModal();render()}},
  tSel(id){S.pTplSel=id;TE=null;render()},
  tNew(k){TE=k==='cp'?{id:uid(),kind:'cp',name:'',base:DEF_CP.base,calc:'',tree:[{n:'Podklady'},{n:'Ponuka'}],naming:JSON.parse(JSON.stringify(DEF_CP.naming))}:{id:uid(),kind:'zk',name:'',base:ROOT,calc:'',cpDir:'',phases:JSON.parse(JSON.stringify(DEF_PH)),tree:[]};render()},
  tDup(){TE={...JSON.parse(JSON.stringify(TE)),id:uid(),name:(TE.name||'')+' – kópia'};render()},
  tName(v){TE.name=v.trim()},
  tRen(path,v){v=safe(v);const {n}=findP(path);if(!n||!v)return render();const old=path,nw=path.split('/').slice(0,-1).concat(v).join('/');n.n=v;if(TE.calc&&(TE.calc===old||TE.calc.startsWith(old+'/')))TE.calc=nw+TE.calc.slice(old.length);render()},
  tAdd(path){const arr=path?(findP(path).n.ch=findP(path).n.ch||[]):TE.tree;let k=arr.length+1,nm='Nový priečinok';while(arr.some(x=>x.n===nm))nm='Nový priečinok '+(++k);arr.push({n:nm});render();setTimeout(()=>{const i=[...document.querySelectorAll('.tpn input[data-k]')].find(x=>x.value===nm);if(i){i.focus();i.select()}},30)},
  tDel(path){const {n,parent}=findP(path);if(!n)return;parent.splice(parent.indexOf(n),1);if(TE.calc&&(TE.calc===path||TE.calc.startsWith(path+'/')))TE.calc='';render()},
  tMove(path,dir){const {n,parent}=findP(path);const i=parent.indexOf(n),j=i+dir;if(j<0||j>=parent.length)return;parent.splice(i,1);parent.splice(j,0,n);render()},
  tCalc(path){TE.calc=path;render()},
  tSave(){if(!TE.name){toast('Zadaj názov šablóny');return}const all=tpls();
    const i=all.findIndex(t=>t.id===TE.id);const next=[...all];if(i>=0)next[i]=JSON.parse(JSON.stringify(TE));else next.push(JSON.parse(JSON.stringify(TE)));
    saveT({ptpl:next});S.pTplSel=TE.id;TE=null;toast('Šablóna je uložená')},
  tRemove(){if(tpls().filter(t=>kindOf(t)===kindOf(TE)).length<2){toast('Posledná šablóna tohto typu sa nedá zmazať');return}const all=tpls().filter(t=>t.id!==TE.id);saveT({ptpl:all});S.pTplSel=null;TE=null;toast('Šablóna je zmazaná')},
  tDefault(){if(!tpls().some(t=>t.id===TE.id)){toast('Najprv šablónu ulož');return}saveT({[kindOf(TE)==='cp'?'ptplDefCp':'ptplDef']:TE.id});toast(TE.name+' je predvolená')}};


// ---------- archív 2025 → Tectum (jednorazovo, pri otvorení Projektov administrátorom; každý projekt má pevné id, takže sa nič nezdvojí) ----------
const AB='5_Archív/2025 Projekty/';
const ARCH25=[
 ['2501-001','2501-001_RD_Csonka_Želiezovce','RD Csonka','Csonka','Želiezovce','SK','RD','N','2025-01-20','2025-07-02','Statický posudok krovu – výkresy P1, P2 (ST01) odovzdané.'],
 ['2502-001','2502-001_RD_Kovács_Želiezovce','RD Kovács','Kovács','Želiezovce','SK','RD','N','2025-09-19','2025-11-06','Výroba vedená ako 25ZK030 – spojovací materiál (SP), výpis pre sklad a montáž.'],
 ['25ZK002','25ZK002_BD_Varjú-Tahitótfalu','BD Varjú','Varjú','Tahitótfalu','HU','BD','N','2025-08-21','2025-09-21','Statika a spojovací materiál. Súvisí s 2509-002.'],
 ['2509-002','2509-002_BD_Varjú-Tahitótfalu','BD Varjú – výroba','Varjú','Tahitótfalu','HU','BD','N','2025-09-01','2026-07-18','Výrobný výkres spojovacieho materiálu. Súvisí s 25ZK002.'],
 ['2510-001','2510-001_VS_Sútoková-šachta_','Sútoková šachta','','','SK','IN','N','2025-09-23','2025-10-05','Realizačný projekt SO 05 – sútoková šachta (ST03 odľahčenie).'],
 ['2510-002','2510-002_Wavebenchek_Švajčiarsko','Wavebench – schodisko a lavice','','Švajčiarsko','CH','G','N','2025-10-27','2026-01-09','Model SCIA a výkresy podpôr (IFC od architekta).'],
 ['2510-003','2510-003_Obnova-Trnava','Obnova SZŠ Trnava – kotvenie strechy','','Trnava','SK','OB','O','2025-10-02','2025-10-06','Posúdenie kotvenia strechy SO-01 a výkresy kotvenia.'],
 ['2510-004','2510-004_Obnova-Bratislava','Obnova Bratislava – kotvenie strechy','','Bratislava','SK','BD','O','2025-10-15','2025-10-19','Časť 1 – návrh kotvenia strechy SO-01.'],
 ['2511-001','2511_001_Kupola-Jasenovo','Konštrukcia pod kupolu','','Jasenovo','SK','OB','R','2025-02-12','2025-10-22','PSP a RP – doska pod kupolu (ST02 výkres výstuže).'],
 ['2511-002','2511-002_Žirafovňa-Bojnice','Pavilón žiráf – ZOO Bojnice','','Bojnice','SK','OB','N','2025-11-23','2026-03-26','Statika budovy, oporný múr (GEO5), zaťaženia vrátane nárazu žirafou, revízia RP.'],
 ['25ZK0121','25ZK0121_Pepo','Pepo','Pepo','','SK','RD','N','2025-09-19','2026-02-22','Spojovací materiál – výpis SP01.'],
 ['25ZK040','25ZK040_RD-Pavol_Komárno','RD Pavol','Pavol','Komárno','SK','RD','N','2026-02-01','2026-02-22','Spojovací materiál – detaily a výpis pre sklad (SP).'],
 ['25ZK085','25ZK085_SK_RD_Šindler -Nitra','RD Šindler – letný dom','Šindler','Nitra – Krškany','SK','RD','N','2025-06-17','2025-07-14','CP → objednávka KR+OS, návrh krovu odsúhlasený, preberací protokol.'],
 ['240301','240301_Čecho_OM_Plot Dúbravka','Oporný múr – plot Dúbravka','Čecho','Bratislava – Dúbravka','SK','OM','R','2025-03-01','2026-03-31','Sanácia oporného múru (JV) – výkresy.']];
// Import: všetky projekty roku 2025 (ZK = zákazka, WW = čierna zákazka, KR = predaj krytiny; XX sa ignoruje) + známe priečinky archívu.
// Pre každý sa založí projekt Tectumu a priečinok v 1_Projekty podľa šablóny; obsah starého priečinka sa SKOPÍRUJE do zodpovedajúcich podpriečinkov (originál ostáva).
const DRUH={ZK:'Zákazka',WW:'Čierna zákazka',KR:'Predaj krytiny'};
const TYPS=PRE.typ.opts.map(x=>x[0]),KRS=['SK','CZ','AT','HU','PL','DE','CH'];
const TYPX=['RRD','ZD','DV','PB','HB'];
function parseDir(name){const m=name.match(/^(\d{2}(?:ZK|WW|KR|XX)\d{2,4}|\d{4}[-_]\d{3}|\d{6})[\s_\-]*(.*)$/i);if(!m)return null;const no=m[1].toUpperCase().replace('_','-'),dr=(no.match(/^\d{2}(ZK|WW|KR|XX)/)||[])[1]||'';
  let tk=m[2].split('_').map(x=>x.trim()).filter(Boolean),kr='',typ='';const isT=w=>TYPS.includes(w)||TYPX.includes(w);
  for(let i=0;i<Math.min(3,tk.length)&&(!kr||!typ);i++){const t=tk[i],w=t.split(/[\s\-]/)[0].toUpperCase();if(!kr&&KRS.includes(t.toUpperCase())){kr=t.toUpperCase();tk[i]='';continue}
    if(!typ&&isT(w)){typ=w;tk[i]=t.slice(w.length).replace(/^[\s\-]+/,'');if(TYPX.includes(tk[i].toUpperCase())){typ+='-'+tk[i].toUpperCase();tk[i]=''}continue}break}
  tk=tk.filter(Boolean);let rest=tk.join('_'),note='';const pm=rest.match(/\s*\(([^)]*)\)\s*$/);if(pm){note=pm[1];rest=rest.slice(0,pm.index)}
  const sp=x=>x.replace(/_/g,' ').replace(/\s+/g,' ').trim();let client='',place='';const di=rest.search(/\s*-\s*/);
  const ci=rest.indexOf(', ');if(di<0&&ci>0){client=sp(rest.slice(0,ci));place=sp(rest.slice(ci+2))}else if(di>0){client=sp(rest.slice(0,di));place=sp(rest.slice(di).replace(/^\s*-\s*/,''))}else{const p2=rest.split('_');client=sp(p2[0]||'');place=sp(p2.slice(1).join(' '))}
  return {no,dr,kr,typ,client,place,note,title:[client,place].filter(Boolean).join(' – ')+(note?' ('+note+')':'')||no}}
const SUBMAP=[[/podklad|^\d*[\s._]*aa\b|architekt/i,/podklad/i],[/\bcp\b|ponuk|^\d*[\s._]*n[áa]vrh/i,/cp|ponuk/i],[/[úu]čto|ucto|fakt|objedn/i,/[úu]čto|ucto/i],[/statik|posud|scia|psp|za[ťt]a[žz]|\brp\b|_rp|v[ýy]po[čc]|geo5|model|revízia|revizia|st pozn/i,/statik/i],[/v[ýy]rob/i,/v[ýy]rob/i],[/odovzd/i,/odovzd/i],[/fotk/i,/fotk/i]];
function subFor(T,nm){const tree=(T.tree||[]).map(n=>n.n);for(const [src,dst] of SUBMAP)if(src.test(nm.replace(/^[\d._\s]+/,''))||src.test(nm)){const t=tree.find(x=>dst.test(x));if(t)return t}return ''}
const SRC25='5_Archív/2022 TECTUM/2025';
// nesprávne nahraté projekty LN-Statiky z 5_Archív/2025 Projekty (prvý pokus importu)
const wrong25=()=>projs().filter(p=>p.arch===2025&&/^5_Archív\/2025 Projekty\//.test(p.archFolder||p.folder||''));
async function delWrong(log){const W=wrong25();if(!W.length){log('Nesprávne nahraté projekty už nie sú.');return}log('Odstraňujem '+W.length+' nesprávne nahratých projektov…');
  let di=0;for(const p of W){PRG('Mažem nesprávne projekty',++di,W.length,p.no);if(p.copied&&/^1_Projekty\//.test(p.folder||'')){try{await AUTH.remove(p.folder);log(p.no+' – kópia '+p.folder+' presunutá do koša OneDrive')}catch(e){log(p.no+' – kópiu sa nepodarilo odstrániť: '+e.message)}}del(p.id);log(p.no+' – vymazaný z Tectumu')}render()}
let PRG=()=>{};
async function importArch(log,clean){const T=tpls().find(t=>kindOf(t)==='zk')||DEF_TPL,P=phasesOf({tpl:T.id}),me=(window.PEOPLE||{})[(AUTH.me||{}).login]||AUTH.me,base=baseOf(T,'25');
  if(clean)await delWrong(log);
  log('Čítam '+SRC25+'…');let L0=[];try{L0=(await AUTH.listDir(SRC25))||[]}catch(e){log('Chyba: '+e.message);return}
  const C=new Map();L0.filter(x=>x.folder).forEach(x=>{const d=parseDir(x.name);if(!d||!d.dr||d.dr==='XX')return;const o=C.get(d.no);if(!o||x.name.length>o.name.length)C.set(d.no,{...d,name:x.name,path:SRC25+'/'+x.name,modified:x.lastModifiedDateTime})});
  const hasPmr=async(dir,dep)=>{let X=[];try{X=(await AUTH.listDir(dir))||[]}catch(e){return false}if(X.some(x=>!x.folder&&/\.pmr$/i.test(x.name)))return true;if(dep<=0)return false;const F=X.filter(x=>x.folder).sort((a,b)=>(/statik|^0?5|pamir/i.test(b.name)?1:0)-(/statik|^0?5|pamir/i.test(a.name)?1:0));for(const f of F)if(await hasPmr(dir+'/'+f.name,dep-1))return true;return false};
  const all=[...C.values()].sort((a,b)=>a.no.localeCompare(b.no,'sk',{numeric:true}));log('Priečinkov 2025: '+all.length+' – hľadám v nich projekt Pamiru (.pmr)…');const L=[];
  let si=0;for(const d of all){PRG('Hľadám .pmr',++si,all.length,d.name);if(S.items['tec25-'+d.no.toLowerCase().replace(/[^a-z0-9]/g,'')]||await hasPmr(d.path,3))L.push(d);else log(d.no+' – bez .pmr, vynechávam')}
  log('S .pmr: '+L.length+' projektov – '+Object.keys(DRUH).map(k=>DRUH[k]+' '+L.filter(x=>x.dr===k).length).join(', '));
  let n=0,cp=0,ii=0;for(const d of L){PRG('Zakladám projekty a kopírujem podklady',++ii,L.length,d.name);const id='tec25-'+d.no.toLowerCase().replace(/[^a-z0-9]/g,'');const ex=S.items[id];
    if(projs().some(p=>p.no===d.no&&p.id!==id&&!(p.arch===2025&&/^5_Archív\/2025 Projekty\//.test(p.archFolder||'')))){log(d.no+' – už je v Tectume, preskakujem');continue}
    const target=base+'/'+safe(d.name);const done={};P.forEach(ph=>{done[ph.id]={};(ph.out||[]).forEach((o,i)=>done[ph.id][i]=true)});const to=String(d.modified||'').slice(0,10);
    const o={...(ex||{}),kind:'proj',mk:d.kr==='HU'?'hu':'sk',typ:'zk',no:d.no,title:d.title,client:d.client,place:d.place,druh:d.dr,
      parts:{'Krajina':d.kr,'Typ stavby':d.typ,'Objednávateľ':d.client,'Mesto':d.place,'Druh':DRUH[d.dr]||''},status:'odovzdana',phase:P[P.length-1].id,done,created:(ex&&ex.created)||to||'2025-01-01',doneAt:to,arch:2025,
      tpl:T.id,folder:target,archFolder:d.path,calcDir:T.calc||'',rep:(ex&&ex.rep)||repFrom(me),des:(ex&&ex.des)||[],cpIds:[],calcs:(ex&&ex.calcs)||[],zl:{},
      log:(ex&&ex.log)||[{id:uid(),k:'pozn',d:nowLocal(),t:(DRUH[d.dr]||'Projekt')+' prenesená z archívu TECTUM 2025'}]};
    if(!(ex&&ex.copied)){log(d.no+' – '+target+' …');try{await AUTH.mkdir(target);await mkTree(target,T.tree);const ch=(await AUTH.listDir(d.path))||[];
        for(const c of ch){if(/^desktop\.ini$/i.test(c.name))continue;const tn=(T.tree||[]).map(x=>safe(x.n)),sub=c.folder?(tn.includes(c.name)?c.name:subFor(T,c.name)):'';
          if(sub){const in2=(await AUTH.listDir(d.path+'/'+c.name))||[];for(const g of in2){await AUTH.copy(d.path+'/'+c.name+'/'+g.name,target+'/'+sub);cp++}}else{await AUTH.copy(d.path+'/'+c.name,target);cp++}}
        o.copied=1;o.log=[...o.log,{id:uid(),k:'stav',d:nowLocal(),t:'Priečinok v 1_Projekty vytvorený, podklady skopírované z '+d.path}]}catch(e){log(d.no+' – chyba: '+e.message)}}
    save(id,o);n++;log(d.no+' ✓ '+(o.title||''))}
  PRG('Hotovo',1,1,n+' projektov nahratých');log('Hotovo: '+n+' projektov, '+cp+' kópií spustených (OneDrive dokopíruje veľké súbory na pozadí).');toast('Archív TECTUM 2025 je v Tectume');render()}
function importDlg(){if(!(window.AUTH&&AUTH.admin)){toast('Len pre správcu');return}const W=wrong25();
  modal(`<h2>Projekty TECTUM 2025 → Tectum</h2><p class="dim">Z priečinka <b>${esc(SRC25)}</b> založí projekty, v ktorých je projekt Pamiru (.pmr) – ZK zákazka, WW čierna zákazka, KR predaj krytiny; XX, test a učenie sa vynechajú – a každému vytvorí priečinok v 1_Projekty podľa šablóny. Podklady sa skopírujú – archív ostane nedotknutý.</p>
  ${W.length?`<label style="display:flex;gap:8px;align-items:flex-start;margin:10px 0;font-size:13.5px"><input type="checkbox" id="pjimpcl" checked style="margin-top:3px"><span>Odstrániť ${W.length} nesprávne nahratých projektov LN-Statiky (${W.map(p=>esc(p.no)).join(', ')}) aj ich kópie v 1_Projekty (do koša OneDrive, dajú sa obnoviť).</span></label>`:''}
  <div id="pjprg" class="pjprg" hidden><div class="pjprgh"><b id="pjprgt">Pripravujem…</b><span id="pjprgn"></span></div><div class="pjprgb"><i id="pjprgi"></i></div><small id="pjprgc" class="dim"></small></div><pre id="pjimp" style="max-height:38vh;overflow:auto;font-size:12.5px;background:var(--hover);padding:10px;border-radius:9px;white-space:pre-wrap">Pripravené.</pre><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zavrieť</button>${W.length?`<button class="btn" id="pjimpdel">Len vymazať nesprávne</button>`:''}<button class="btn p" id="pjimpgo">Spustiť</button></div></div>`);
  const el=document.getElementById('pjimp'),go=document.getElementById('pjimpgo'),dl=document.getElementById('pjimpdel');if(dl)dl.onclick=async()=>{dl.disabled=go.disabled=true;el.textContent='';document.getElementById('pjprg').hidden=false;PRG=(ph,i,n,cur)=>{const q=Math.round(i/Math.max(1,n)*100);document.getElementById('pjprgt').textContent=ph;document.getElementById('pjprgn').textContent=i+' / '+n;document.getElementById('pjprgi').style.width=q+'%';document.getElementById('pjprgc').textContent=cur||''};const log=t=>{el.textContent+=t+'\n';el.scrollTop=1e9};await delWrong(log);dl.textContent='Vymazané';go.disabled=false;const c=document.getElementById('pjimpcl');if(c)c.closest('label').remove()};go.onclick=async()=>{go.disabled=true;if(dl)dl.disabled=true;el.textContent='';const pb=document.getElementById('pjprg');pb.hidden=false;const t0=Date.now();PRG=(ph,i,n,cur)=>{const q=Math.round(i/Math.max(1,n)*100);document.getElementById('pjprgt').textContent=ph;document.getElementById('pjprgn').textContent=ph==='Hotovo'?'100 %':i+' / '+n+' · '+q+' %';document.getElementById('pjprgi').style.width=q+'%';const el2=(Date.now()-t0)/1000,eta=i>2&&ph!=='Hotovo'?Math.round(el2/i*(n-i)):0;document.getElementById('pjprgc').textContent=(cur||'')+(eta?' · ešte asi '+(eta>90?Math.round(eta/60)+' min':eta+' s'):'')};const cl=document.getElementById('pjimpcl');const log=t=>{el.textContent+=t+'\n';el.scrollTop=1e9};try{await importArch(log,!!(cl&&cl.checked))}catch(e){log('Chyba: '+e.message)}go.textContent='Hotovo'}}
window.vProjects=function(){if(S.srvPage&&window.KONTA){const h=KONTA.view();if(h)return h}if(S.pTpl)return vTpl();if(S.proj&&S.items[S.proj])return vDetail(S.proj);S.proj=null;return vList()};
const css=document.createElement('style');css.textContent=`
.pvsub{display:flex;flex-wrap:wrap;gap:6px;margin-top:-4px}.pvsub button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 12px;border:1px solid var(--line);border-radius:15px;font-size:13px;color:var(--ink2)}.pvsub button:hover{border-color:var(--muted);color:var(--ink)}.pvsub button b{font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}.pvsub button.on{background:var(--ink);border-color:var(--ink);color:var(--surface);font-weight:600}.pvsub button.on b{color:inherit;opacity:.7}
.pbx2{display:flex;flex-direction:column;gap:10px;margin-bottom:16px}.pbl{border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}
.pbr{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:86px minmax(0,1fr) minmax(0,150px) minmax(0,220px) 120px;gap:12px;align-items:center;width:100%;min-height:42px;padding:6px 16px;border-top:1px solid var(--line2);font-size:13.5px}.pbr:first-child{border-top:0}.pbr:hover{background:var(--hover)}
.pbn{font-weight:650;font-variant-numeric:tabular-nums;color:var(--ink2)}.pbt b{font-weight:550;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pbx{font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pbs{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pbs i{width:7px;height:7px;border-radius:50%;flex:none}.pbd{text-align:right;font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}
.pbr.on{background:var(--hover)}.pbb{padding:14px 18px 18px;border-top:1px solid var(--line2);background:color-mix(in srgb,var(--line2) 35%,var(--surface));display:flex;flex-direction:column;gap:14px}
.pbb-h{display:flex;gap:12px 20px;flex-wrap:wrap;align-items:flex-start}.pbb-k{display:flex;flex-wrap:wrap;gap:8px 26px;flex:1;min-width:260px}.pbb-k span{display:block;font-size:11.5px;color:var(--muted)}.pbb-k b{font-size:13.5px;font-weight:550}.pbb-k a{color:inherit}
.pbb-a{display:flex;gap:6px;flex-wrap:wrap}.pbb-ph{font-size:13px;color:var(--ink2)}.pbb-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}.pbb-c{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--surface)}.pbb-c h5,.pbb-sec h5{margin:0 0 6px;font-size:12.5px;font-weight:650;color:var(--ink2)}
.pbb-c>div{display:flex;justify-content:space-between;gap:10px;font-size:12.5px;padding:3px 0;border-top:1px solid var(--line2)}.pbb-c>div:first-of-type{border-top:0}.pbb-c span{color:var(--muted)}.pbb-c b{font-weight:550;text-align:right}.pbb-note{margin:0;font-size:13px;color:var(--ink2);padding:8px 12px;border-left:3px solid var(--line);background:var(--surface);border-radius:0 8px 8px 0}
.pbgo{justify-self:end;white-space:nowrap;font-size:12.5px;font-weight:650;color:#fff;background:#4FB57F;border-radius:7px;padding:4px 10px}.pbgo:hover{filter:brightness(1.1)}.pbe{padding:18px 16px;margin:0}.pbm{display:block;padding:10px 16px}
@media(max-width:800px){.pbr{grid-template-columns:70px minmax(0,1fr) auto}.pbx,.pbs{display:none}}
.pj{display:flex;flex-direction:column;gap:16px}
.pjh{display:flex;align-items:center;flex-wrap:wrap;gap:10px 12px}.pjh h1{margin:0}.pjsp{flex:1}
.pjs{display:flex;align-items:center;gap:8px;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:0 10px;height:38px;flex:0 1 340px}
.pjs svg{width:16px;height:16px;fill:none;stroke:var(--muted);stroke-width:1.8;flex:none}.pjs input{all:unset;flex:1;min-width:0;font-size:14px;color:var(--ink)}
.pjtb{display:flex;flex-direction:column;gap:8px;padding:8px;background:var(--surface);border:1px solid var(--line);border-radius:12px}
.pjtb .seg{display:flex;background:var(--line2);border-radius:9px;padding:3px;gap:2px}.pjtb .seg button{all:unset;cursor:pointer;padding:0 12px;height:28px;line-height:28px;border-radius:7px;font-size:13.5px;color:var(--ink2);white-space:nowrap}
.pjtb .seg button:hover{color:var(--ink)}.pjtb .seg button.on{background:var(--surface);color:var(--ink);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.25)}
.pjtb1{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.pjtb2{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}.pjtb2 select.pill{width:100%;text-overflow:ellipsis}
@media(max-width:800px){.pjtb2{grid-template-columns:repeat(2,minmax(0,1fr))}}
.pjtb select.pill{width:auto;height:34px;border:1px solid var(--line);border-radius:9px;padding:0 28px 0 11px;font:inherit;font-size:13.5px;background-color:transparent;color:var(--ink2);cursor:pointer}
.pjtb select.pill.on{border-color:#C0392B;color:var(--ink);background-color:rgba(192,57,43,.1)}.pjtb select.srt{color:var(--ink)}
.pjcnt{font-size:13px;color:var(--muted);white-space:nowrap}.pjtb .pjclr{padding:0}
.pjf{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:flex-end}.pjf label{display:flex;flex-direction:column;gap:3px}.pjf label span{font-size:11.5px;color:var(--muted);font-weight:550}
.pjf select{width:auto;min-width:130px;height:34px;border:1px solid var(--line);border-radius:8px;padding:0 8px;font:inherit;font-size:13.5px;background:var(--surface);color:var(--ink)}.pjf .dim{font-size:13px;padding-bottom:8px}
.pjclr{all:unset;cursor:pointer;font-size:13px;color:#C0392B;padding-bottom:8px}.pjclr:hover{text-decoration:underline}
.pjt{background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.pjr{all:unset;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,2.6fr) minmax(0,1.2fr) 200px;gap:14px;align-items:center;width:100%;padding:11px 18px;border-top:1px solid var(--line2);cursor:pointer;font-size:14px}
.pjr:first-child{border-top:0}.pjr:not(.pjhd):hover{background:var(--hover)}.pjr small{display:block;color:var(--muted);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pjr>span{min-width:0}.pjhd{cursor:default;font-size:12px;color:var(--muted);font-weight:600;padding:9px 18px}
.pjno{font-variant-numeric:tabular-nums;font-weight:600;color:var(--ink2)}.pjn b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pjr .tag{font-style:normal}.pjempty{padding:40px;text-align:center;color:var(--muted);background:var(--surface);border:1px dashed var(--line);border-radius:12px}
.pjback{all:unset;cursor:pointer;color:var(--muted);font-size:14px;align-self:flex-start}.pjback:hover{color:var(--ink)}
.pjno2{font-size:13px;font-weight:600;color:#C0392B;margin-bottom:4px}.pjh select.pjst{width:auto;height:38px;border-radius:9px;padding:0 10px;font:inherit}.pjh .btn{width:auto}
.pjg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.pjw{grid-column:1/-1}
.pjc{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px 18px;display:flex;flex-direction:column;gap:6px;min-width:0}
.pjch{display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px;margin-bottom:4px}.pjch h3{margin:0}
.pjkv{display:flex;justify-content:space-between;gap:12px;font-size:13.5px;padding:4px 0;border-bottom:1px solid var(--line2)}.pjkv span{color:var(--muted)}.pjkv b{font-weight:550;text-align:right;overflow-wrap:anywhere}
.pjkv a{color:inherit}.pjnote{margin:6px 0 0;font-size:13.5px;color:var(--ink2);white-space:pre-wrap}
.pjcl{display:flex;flex-direction:column}.pjcr{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:12px;align-items:center;padding:9px 0;border-top:1px solid var(--line2)}.pjcr:first-child{border-top:0}
.pjcn small{display:block;color:var(--muted);font-size:12.5px}.pjca{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.pjcr .tag{font-style:normal}.pjca .pjic{width:30px;padding-left:0;padding-right:0;color:var(--muted)}
.phs{display:flex;gap:6px;overflow-x:auto}.ph{all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:150px;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;background:var(--surface);border:1px solid var(--line)}
.ph i{flex:none;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:12px;font-weight:700;border:1.5px solid var(--line);color:var(--muted)}
.ph b{display:block;font-size:13.5px;font-weight:600}.ph small{font-size:12px;color:var(--muted)}.ph:hover{border-color:#4A4E55}
.ph.past i{background:#2F6B48;border-color:#2F6B48;color:#fff}.ph.cur{border-color:#C0392B;box-shadow:0 0 0 1px #C0392B inset}.ph.cur i{background:#C0392B;border-color:#C0392B;color:#fff}
.phc{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;padding:12px 16px;background:var(--surface);border:1px solid var(--line);border-radius:12px;font-size:14px}.phc label{display:flex;align-items:center;gap:6px;cursor:pointer}.phc input{width:16px;height:16px;accent-color:#C0392B}.phc .btn{margin-left:auto;width:auto}
.pjk{font-style:normal;font-size:10.5px;font-weight:700;padding:1px 6px;border-radius:4px;margin-right:8px;vertical-align:1px}.pjk.cp{background:rgba(111,163,216,.18);color:#6FA3D8}.pjk.zk{background:rgba(192,57,43,.18);color:#EE7B6A}.pjk.hu{background:rgba(79,181,127,.18);color:#4FB57F}
.pjcp{all:unset;cursor:pointer;display:flex;flex-direction:column;padding:8px 10px;border:1px solid var(--line2);border-radius:9px}.pjcp:hover{background:var(--hover)}.pjcp small{color:var(--muted);font-size:12.5px}
.pjno2 a{color:inherit}.pjicb{width:38px!important;padding:0!important;display:flex;align-items:center;justify-content:center}.pjicb svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7}
.pjred{background:#C0392B!important;border-color:#C0392B!important;color:#fff!important}
.pjws{display:flex;gap:8px}.pjws button{all:unset;cursor:pointer;flex:1;max-width:280px;display:flex;align-items:center;gap:12px;padding:10px 16px;border:1px solid var(--line);border-radius:12px;background:var(--surface)}.pjws button.on{border-color:#5A8F2E;box-shadow:0 0 0 1px #5A8F2E inset}.pjws img{height:22px}.pjws img.dk{display:none}html.dark .pjws img.lt{display:none}html.dark .pjws img.dk{display:block}.pjws span{font-size:12.5px;color:var(--muted)}.pjws b{font-size:14px}
.ph[disabled]{cursor:default}
.tl{display:flex;flex-direction:column;margin:4px 0 12px}
.tld{display:flex;align-items:baseline;gap:10px;font-size:12.5px;font-weight:650;color:var(--ink2);margin:12px 0 4px 64px}.tld:first-child{margin-top:0}.tld em{font-style:normal;font-weight:500;color:var(--muted)}
.tle{display:grid;grid-template-columns:48px 16px minmax(0,1fr) 22px;gap:0 8px;align-items:start;position:relative;padding:5px 0}
.tle time{font-size:12.5px;color:var(--muted);text-align:right;padding-top:1px;font-variant-numeric:tabular-nums}
.tle i{position:relative;width:16px;align-self:stretch}.tle i::before{content:"";position:absolute;left:7px;top:-6px;bottom:-6px;width:2px;background:var(--line)}
.tle i::after{content:"";position:absolute;left:3px;top:4px;width:10px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 0 3px var(--surface)}
.tle div{font-size:14px;line-height:1.45}.tle div b{font-size:11.5px;font-weight:650;color:var(--c);margin-right:8px;text-transform:uppercase;letter-spacing:.03em}
.tle button{all:unset;cursor:pointer;color:var(--muted);visibility:hidden;text-align:center}.tle:hover button{visibility:visible}
.pjlf select{width:auto;height:34px;border:1px solid var(--line);border-radius:8px;padding:0 8px;font:inherit;background:var(--surface);color:var(--ink)}.pjlf input[type=datetime-local]{width:200px;flex:none}
.pjib{all:unset;cursor:pointer;color:var(--muted);width:26px;height:26px;text-align:center;border-radius:6px}.pjib:hover{background:var(--hover);color:var(--ink)}
.pjadd{border-style:dashed;background:transparent;padding:0}.pjadd button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;justify-content:center;gap:4px;height:100%;min-height:120px;padding:16px 18px;border-radius:14px}.pjadd button:hover{background:var(--hover)}.pjadd span{font-size:13px;color:var(--muted)}
.pjct{display:flex;flex-direction:column;gap:6px}.pjct button{all:unset;cursor:pointer;display:flex;flex-direction:column;padding:10px 12px;border:1px solid var(--line);border-radius:10px}.pjct button:hover{background:var(--hover)}.pjct span{font-size:12.5px;color:var(--muted)}
.pjcre{display:flex;flex-direction:column;gap:6px;margin:10px 0}.pjcrr{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr) 28px 28px;gap:6px;align-items:start}
.pjcrr input,.pjcrr textarea{width:100%;min-height:34px;border:1px solid var(--line);border-radius:8px;padding:6px 8px;font:inherit;background:var(--surface);color:var(--ink);resize:vertical}.pjcrr button{all:unset;cursor:pointer;text-align:center;color:var(--muted);line-height:34px}
.pjlf{display:flex;gap:6px}.pjlf input,.pjlf .btn{width:auto}.pjlf input[type=date]{width:140px;flex:none}.pjlf input[name=t]{flex:1;min-width:0}
.pjlf input{height:34px;border:1px solid var(--line);border-radius:8px;padding:0 8px;font:inherit;background:var(--surface);color:var(--ink)}
.pjlog{display:flex;flex-direction:column;max-height:260px;overflow:auto}.pjle{display:grid;grid-template-columns:86px 1fr 20px;gap:8px;padding:6px 0;border-top:1px solid var(--line2);font-size:13.5px}
.pjle time{color:var(--muted);font-variant-numeric:tabular-nums}.pjle button{all:unset;cursor:pointer;color:var(--muted);visibility:hidden}.pjle:hover button{visibility:visible}
.pjfs{border:1px dashed transparent;border-radius:10px}.pjfs.drag{border-color:#C0392B;background:rgba(192,57,43,.06)}
.pjbc{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px}.pjbc button{all:unset;cursor:pointer;font-size:13.5px;font-weight:550;color:var(--ink2)}.pjbc button:hover{color:var(--ink);text-decoration:underline}.pjbc i{font-style:normal;color:var(--muted)}
.pjbc label.btn{cursor:pointer}
.pjfl{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px}
.pjfi{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid var(--line2);border-radius:9px;font-size:13.5px;min-width:0}
.pjfi:hover{border-color:var(--line);background:var(--hover)}.pjfi svg{width:18px;height:18px;flex:none;fill:none;stroke:var(--muted);stroke-width:1.6}.pjfi.d svg{stroke:#D9A441}
.pjfi span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pjfi small{color:var(--muted);font-size:11.5px}
.acw{position:relative}.acl{display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:50;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 14px 30px -12px rgba(0,0,0,.55);padding:4px;max-height:260px;overflow:auto}.acl.on{display:block}
.acl button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:grid;grid-template-columns:16px minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 10px;border-radius:7px;font-size:14px}.acl button:hover,.acl button.on{background:var(--hover)}.acl i{font-style:normal;color:#E0A867}.acl span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.acl small{font-size:11.5px;color:var(--muted)}
.lni{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
.i-navrh,.i-hand,.i-clock,.i-year{color:#E0A33A}.i-ods,.i-tool,.i-rep{color:#6FA3D8}.i-proj,.i-send,.i-client{color:#4FB57F}.i-ine{color:#9AA0A6}.i-all,.i-team,.i-phase{color:#B07CD8}.i-market{color:#4DB6AC}.i-star{color:#E0A867}
.pli>.lni.i-phase{color:#B07CD8}.pli>.lni.i-rep{color:#6FA3D8}.pli>.lni.i-year{color:#E0A33A}.pli>.lni.i-client{color:#4FB57F}.pli>.lni.i-market{color:#4DB6AC}
.wfst.past i .lni{color:#fff}
.pjtb .seg button.segi{display:inline-flex;align-items:center;gap:6px}.segi .lni{opacity:.85}.segi.on .lni{opacity:1}
.pli{position:relative;display:block;min-width:0}.pli>.lni{position:absolute;left:11px;top:50%;transform:translateY(-50%);pointer-events:none}.pjtb .pli select.pill{padding-left:33px!important;width:100%}
.pjmk button .lni{margin-right:7px}.wfst i .lni{width:14px;height:14px}
.segc{font-size:11px;color:var(--muted);font-weight:500;margin-left:2px}
.wf{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px 18px;padding:9px 14px;background:var(--surface);border:1px solid var(--line);border-radius:12px}
.wfs{display:flex;align-items:center;gap:8px}.wfs em{flex:none;width:28px;height:1px;background:var(--line)}.wfst{display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--muted)}.wfst i{font-style:normal;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--line);font-size:13px}
.wfst.past i{background:#2F6B48;border-color:#2F6B48;color:#fff}.wfst.cur{color:var(--ink);font-weight:600}.wfst.cur i{border-color:#E0A867;box-shadow:0 0 0 3px rgba(224,168,103,.18)}
.wfb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;flex:1;min-width:240px}.wfn{display:flex;align-items:baseline;gap:8px}.wfn .tag{font-style:normal}.wfn small{font-size:12px;color:var(--muted)}.wfb .btn{width:auto}
.wfx .btn .lni{width:15px;height:15px;margin-right:6px;vertical-align:-3px}.wfx{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;font-size:13px;padding:8px 14px;border:1px dashed var(--line);border-radius:10px}
.pjstal{display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--ink2);margin-top:6px;cursor:pointer;font-weight:400!important}.pjstal input{width:15px;height:15px;accent-color:#E0A867}.pjstal span{color:#E0A867}
.obtb{display:flex;gap:10px;align-items:center;margin-bottom:8px}.obtb input#obq{flex:1}.obtb .btn{width:auto}.obl{display:flex;flex-direction:column;max-height:55vh;overflow:auto}.obr{display:flex;align-items:center;gap:10px;padding:7px 2px;border-top:1px solid var(--line2)}.obr:first-child{border-top:0}.obn{flex:1;min-width:0}.obn b{display:block;font-size:14px;font-weight:550}.obn small{font-size:12px;color:var(--muted)}
.obs{all:unset;cursor:pointer;font-style:normal;font-size:17px;color:var(--line);width:24px;text-align:center}.obs.on{color:#E0A867}
.pjnr{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}.pjyy{max-width:80px}.pjyy input{text-align:center;font-weight:600}.pjno{max-width:190px}.pjno input{font-weight:600;background:var(--line2)!important;cursor:default}
.pjmk{display:flex;background:var(--line2);border-radius:9px;padding:3px;gap:2px;height:40px;box-sizing:border-box}.pjmk button{all:unset;cursor:pointer;padding:0 16px;border-radius:7px;font-weight:600;font-size:14px;color:var(--ink2);display:flex;align-items:center}.pjmk button.on{background:var(--surface);color:var(--ink);box-shadow:0 1px 2px rgba(0,0,0,.25)}
.pjform h3{margin:16px 0 6px;font-size:14px}.pjrg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}.pjpath{font-size:13px}
.tpg{display:grid;grid-template-columns:240px minmax(0,1fr);gap:14px;align-items:start}
.tpl{gap:2px;padding:8px}.tpl button{all:unset;cursor:pointer;display:flex;flex-direction:column;padding:9px 12px;border-radius:9px}.tpl button:hover{background:var(--hover)}.tpl button.on{background:rgba(192,57,43,.12)}.tpl small{color:var(--muted);font-size:12px}
.tptree{display:flex;flex-direction:column;gap:3px;margin:8px 0}
.tpn{display:flex;align-items:center;gap:6px;padding-left:calc(var(--d)*26px)}.tpn>svg{width:18px;height:18px;flex:none;fill:none;stroke:#D9A441;stroke-width:1.6}
.tpn>input{flex:1;min-width:0;height:32px;border:1px solid var(--line);border-radius:7px;padding:0 8px;font:inherit;background:var(--surface);color:var(--ink)}
.tpn>button{all:unset;cursor:pointer;width:28px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:6px;color:var(--muted);font-size:15px}.tpn>button:hover{background:var(--hover);color:var(--ink)}
.trg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 18px;margin:6px 0}.trg label{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:center;font-size:13.5px}.trg input{height:32px;border:1px solid var(--line);border-radius:7px;padding:0 8px;font:inherit;background:var(--surface);color:var(--ink)}@media(max-width:1000px){.trg{grid-template-columns:1fr}}
.tph{margin:18px 0 6px}.tplh{font-size:11px;font-weight:650;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);padding:10px 12px 4px}
.phe{display:flex;flex-direction:column;gap:8px;margin:8px 0}.pher{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:8px;align-items:start}.phen{width:24px;height:24px;border-radius:50%;background:var(--line2);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;margin-top:4px}
.pher>div{display:flex;flex-direction:column;gap:4px}.pher input,.pher textarea{width:100%;border:1px solid var(--line);border-radius:7px;padding:6px 8px;font:inherit;background:var(--surface);color:var(--ink)}.pher input{font-weight:600}.pher textarea{font-size:13px;resize:vertical}
.phb{display:flex;gap:2px}.phb button{all:unset;cursor:pointer;width:24px;text-align:center;color:var(--muted);line-height:30px}.phb button:hover{color:var(--ink)}.tpn2{font-size:12.5px;margin:0}.nmp{display:flex;flex-direction:column;gap:5px;margin:8px 0}.nmr{display:grid;grid-template-columns:96px minmax(0,1fr) 140px 110px 28px 28px 28px;gap:6px;align-items:center}
.nmr select,.nmr input{height:32px;border:1px solid var(--line);border-radius:7px;padding:0 6px;font:inherit;background:var(--surface);color:var(--ink);width:100%}.nmr>button:not(.btn){all:unset;cursor:pointer;text-align:center;color:var(--muted)}.nmr>button:not(.btn):hover{color:var(--ink)}.nmt{font-size:12px;color:var(--muted)}
.tpb select{height:32px;border:1px solid var(--line);border-radius:7px;padding:0 6px;font:inherit;background:var(--surface);color:var(--ink);width:auto}.nmx{margin:10px 0 0;padding:10px 12px;background:var(--line2);border-radius:8px;font-size:13.5px;overflow-wrap:anywhere}
.tpc{display:flex;align-items:center;gap:4px;font-size:12.5px;color:var(--muted);white-space:nowrap;cursor:pointer}.tpb{display:flex;align-items:center;gap:14px}
@media(max-width:1000px){.pjg{grid-template-columns:1fr}.pjr{grid-template-columns:minmax(0,1fr) auto}.pjr>span:nth-child(2){display:none}.pjr .tag{max-width:44vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block}.tpg{grid-template-columns:1fr}}
@media(max-width:700px){.pjr{grid-template-columns:minmax(0,1fr);gap:6px;padding:11px 14px}.pjhd{display:none!important}.pjr .tag{max-width:100%}
 .pjrg{grid-template-columns:1fr}.pjmk{flex-wrap:wrap;height:auto;min-height:40px}.pjmk button{padding:8px 12px}.pjnr .f{flex:1 1 auto}
 .pjh .pjs{flex:1 1 100%;order:5}.pjh .btn{flex:1 1 auto}.pjtb .seg{flex-wrap:wrap}.pjtb2{grid-template-columns:1fr 1fr}.pjtb1 select.srt{flex:1 1 100%}
 .wfs{flex-wrap:wrap}.wfs em{max-width:24px}.wfb .btn{flex:1 1 auto}.phs{scroll-snap-type:x mandatory}.ph{scroll-snap-align:start;min-width:140px}
 .pjcr{grid-template-columns:1fr;gap:6px}.pjca{justify-content:flex-start}.pjlf{flex-wrap:wrap}.pjlf input[type=datetime-local]{width:100%}.pjfl{grid-template-columns:1fr}
 .obtb{flex-wrap:wrap}.tpn{padding-left:calc(var(--d)*14px)}.nmr{grid-template-columns:1fr 1fr;row-gap:4px}.trg label{grid-template-columns:1fr}}
.pv{gap:14px}
.pvh{display:flex;align-items:center;justify-content:space-between;gap:14px 18px;flex-wrap:wrap}
.pvt{display:flex;align-items:baseline;gap:12px}.pvt h1{margin:0;font-size:28px;letter-spacing:-.02em}.pvc{font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}
.pva{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.pvq{display:flex;align-items:center;gap:8px;height:38px;box-sizing:border-box;padding:0 12px;width:300px;max-width:100%;border:1px solid var(--line);border-radius:10px;background:var(--surface);cursor:text}
.pvq:focus-within{border-color:#5A5E66}.pvq svg{width:16px;height:16px;flex:none;fill:none;stroke:var(--muted);stroke-width:1.8;stroke-linecap:round}
.pvq input{all:unset;flex:1;min-width:0;height:100%;font-size:14px;color:var(--ink);background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}
.pvws{display:flex;gap:22px;border-bottom:1px solid var(--line)}
.pvws button{all:unset;cursor:pointer;padding:6px 0 10px;font-size:14px;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px}.pvws button.on{color:var(--ink);font-weight:600;border-color:var(--ink)}.pvws small{font-size:11.5px;color:var(--muted);font-weight:400;margin-left:4px}
.pvbar{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);flex-wrap:wrap}
.pvtabs{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}.pvtabs::-webkit-scrollbar{display:none}
.pvtabs button{all:unset;cursor:pointer;display:flex;align-items:center;gap:7px;padding:9px 12px 11px;font-size:14px;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap}
.pvtabs button:hover{color:var(--ink)}.pvtabs button.on{color:var(--ink);font-weight:600;border-color:var(--ink)}
.pvtabs i{width:7px;height:7px;border-radius:50%;flex:none}.pvtabs sup{font-size:11px;color:var(--muted);font-weight:500;top:0;font-variant-numeric:tabular-nums}
.pvqt{display:none}@media(max-width:760px){.pvqt{display:flex;margin:10px 0 4px;border:1px solid var(--line);border-radius:10px;padding:3px;gap:3px}.pvqt button{all:unset;flex:1;text-align:center;cursor:pointer;padding:8px 0;font-size:14px;color:var(--muted);border-radius:7px}.pvqt button.on{background:var(--line2);color:var(--ink);font-weight:650}.pvf .pvtype{display:none!important}}.pvtype{display:flex;gap:2px;padding-bottom:7px}.pvtype button{all:unset;cursor:pointer;font-size:13px;color:var(--muted);padding:5px 10px;border-radius:7px}.pvtype button:hover{color:var(--ink)}.pvtype button.on{color:var(--ink);background:var(--line2);font-weight:600}
.pvf{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:-4px}
.pvs{position:relative;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 26px 0 10px;border-radius:8px;cursor:pointer;color:var(--ink2);font-size:13px;white-space:nowrap}
.pvs:hover{background:var(--hover)}.pvs .lni{width:14px;height:14px}.pvsl{color:var(--muted)}
.pvs select{position:absolute;inset:0;width:100%!important;height:100%!important;opacity:0;cursor:pointer;font-size:14px;border:0!important;padding:0!important;margin:0}
.pvsv{font-weight:550;color:var(--ink);max-width:180px;overflow:hidden;text-overflow:ellipsis}
.pvs select option,.pvs select optgroup{background:var(--surface);color:var(--ink)}
.pvs .pvch{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:13px;height:13px;fill:none;stroke:var(--muted);stroke-width:2;stroke-linecap:round;pointer-events:none}
.pvs.on{background:rgba(224,168,103,.1)}.pvs.on .pvsl{color:#E0A867}
.pvclr{all:unset;cursor:pointer;font-size:12.5px;color:#EE7B6A;padding:0 10px;height:32px;display:inline-flex;align-items:center}.pvclr:hover{text-decoration:underline}
.pvt2{border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--surface)}
.pvr{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:118px minmax(0,1fr) minmax(0,170px) minmax(0,230px) 96px;gap:16px;align-items:center;width:100%;min-height:52px;padding:8px 18px;border-top:1px solid var(--line2)}
.pvr:first-child{border-top:0}.pvr:not(.pvhd):hover{background:var(--hover)}
.pvhd{cursor:default;min-height:36px;font-size:12px;color:var(--muted);font-weight:550;background:var(--line2)}
.pvno{font-variant-numeric:tabular-nums;font-weight:600;font-size:13.5px;letter-spacing:.01em;display:flex;align-items:center;gap:6px}
 @media(max-width:700px){.phs{display:grid!important;grid-template-columns:1fr 1fr;overflow:visible!important}.phs .ph{min-width:0!important;border-bottom:1px solid var(--line2)}.phs .ph:last-child:nth-child(odd){grid-column:1/-1}}
.pjprg{margin:12px 0 10px;padding:12px 14px;border:1px solid var(--line);border-radius:10px}.pjprgh{display:flex;justify-content:space-between;gap:10px;font-size:13.5px;margin-bottom:8px}.pjprgh span{font-variant-numeric:tabular-nums;color:var(--muted)}.pjprgb{height:8px;border-radius:4px;background:var(--hover);overflow:hidden}.pjprgb i{display:block;height:100%;width:0;background:#2F6B48;border-radius:4px;transition:width .3s}.pjprg small{display:block;margin-top:7px;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pvsort{display:inline-flex;align-items:center;gap:2px}.pvdir{all:unset;cursor:pointer;height:32px;padding:0 10px;border-radius:8px;font-size:12.5px;color:var(--ink2);white-space:nowrap}.pvdir:hover{background:var(--hover)}@media(min-width:901px){.pvsort{display:none}}
.pvhu{font-style:normal;font-size:10px;font-weight:700;color:#4FB57F;border:1px solid rgba(79,181,127,.45);border-radius:4px;padding:0 4px}.pvhu+.pvhu{margin-left:4px}.pvww{color:#C9A227;border-color:rgba(201,162,39,.5)}.pvkr{color:#6FA0D8;border-color:rgba(111,160,216,.5)}
.pvn{min-width:0}.pvn b{display:block;font-size:14px;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pvn small{display:block;font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
.pvrep{font-size:13px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pvst{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink2);min-width:0}.pvst i{width:7px;height:7px;border-radius:50%;flex:none}.pvst span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pvdl{font-size:13px;font-variant-numeric:tabular-nums;text-align:right;color:var(--ink2)}.pvdim{color:var(--muted)}.pvwarn{color:#E0A33A}.pvbad{color:#EE7B6A;font-weight:600}
.pvempty{padding:48px 20px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:12px;font-size:14px}
@media(max-width:1100px){.pvr{grid-template-columns:110px minmax(0,1fr) minmax(0,200px) 90px}.pvr>.pvrep{display:none}}
@media(max-width:760px){.pvq{width:100%;order:-1}.pva{width:100%}.pva .btn{flex:1 1 auto}.pvtype{padding-bottom:0;width:100%;order:-1}
 .pvr{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"no dl" "n n" "st st";gap:3px 10px;padding:12px 14px}.pvhd{display:none!important}
 .pvno{grid-area:no}.pvdl{grid-area:dl}.pvn{grid-area:n}.pvst{grid-area:st}.pvrep{display:none}.pvsv{max-width:110px}}

.pvtb{display:flex;align-items:stretch;border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}
.pvc1{all:unset;box-sizing:border-box;cursor:pointer;flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:4px;padding:11px 16px 12px;border-left:1px solid var(--line2);position:relative;transition:background .12s}
.pvc1:first-child{border-left:0}.pvc1:hover{background:var(--hover)}
.pvc1::before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:var(--c);opacity:0;transition:opacity .12s}
.pvc1.on{background:color-mix(in srgb,var(--c) 9%,transparent)}.pvc1.on::before{opacity:1}
.pvc1 span{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pvc1.on span{color:var(--ink2)}
.pvc1 b{font-size:22px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.1;color:var(--ink)}
.pvc1.due b{color:var(--c)}.pvc1.due.zero b{color:var(--muted);opacity:.6}
.pvc1 em{font-style:normal}.pvsh{display:none}.pvsep{width:1px;background:var(--line);flex:none}
.pvf .pvtype{padding:0;margin-right:2px}.pvfs{width:1px;height:18px;background:var(--line);margin:0 6px;flex:none}
.pvbtns{display:contents}.pvfbtn{display:none}
@media(max-width:700px){.pvh{gap:10px!important}.pvh h1{font-size:24px}
 .pva{display:grid!important;grid-template-columns:minmax(0,1fr) auto;gap:8px}.pva .pvq{width:auto;height:38px}
 .pvfbtn{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 12px;border:1px solid var(--line);border-radius:10px;font-size:13.5px;font-weight:550;color:var(--ink);background:var(--surface)}
 .pvfbtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}.pvfbtn.on{border-color:var(--ink)}
 .pvfbtn em{font-style:normal;font-size:11px;font-weight:700;background:#4FB57F;color:#fff;border-radius:999px;padding:0 6px;line-height:17px}
 .pvbtns{display:grid;grid-template-columns:1fr 1fr;gap:6px;grid-column:1/-1}.pvbtns .btn{flex:1 1 auto;min-width:0;height:34px;padding:0 8px;font-size:12.5px;white-space:nowrap}
 .pvf{display:none!important}.pvf.open{display:flex!important;padding:10px;border:1px solid var(--line);border-radius:12px;background:var(--surface);margin-top:0}
 .pvws{margin:0}.pvws button{font-size:13px}}
.pvr{grid-template-columns:112px minmax(0,1fr) 92px minmax(0,150px) minmax(0,210px) 92px!important}
.pvsb{display:flex;gap:3px;align-items:center}.pvsb i{flex:1;height:5px;border-radius:2px;background:var(--line);max-width:26px}.pvsb i.d{background:#4FB57F}.pvsb i.c{background:#E0A867}.pvsb i.h{background:linear-gradient(90deg,#E0A867 50%,var(--line) 50%)}
@media(max-width:1100px){.pvr{grid-template-columns:104px minmax(0,1fr) 80px minmax(0,190px) 88px!important}}
@media(max-width:900px){.pvtb{flex-wrap:wrap}.pvc1{flex:1 1 30%;border-top:1px solid var(--line2)}.pvsep{display:none}}
@media(max-width:700px){.pvtb{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;border-radius:10px}.pvtb::-webkit-scrollbar{display:none}
 .pvlo{display:none}.pvsh{display:inline!important}.pvtb .pvc1{flex:1 0 auto;min-width:max-content;flex-direction:row;align-items:baseline;justify-content:center;gap:3px;padding:7px 5px;border-top:0}.pvtb .pvc1 span{font-size:11.5px;overflow:visible}.pvtb .pvc1 b{font-size:11.5px;font-weight:650;color:var(--muted)}.pvtb .pvc1.on b{color:var(--ink)}
 .pvsub{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:-2px -16px 0;padding:0 16px}.pvsub::-webkit-scrollbar{display:none}.pvsub button{flex:none;height:27px;padding:0 10px;font-size:12px;gap:5px}}
@media(max-width:760px){.pvr{grid-template-columns:minmax(0,1fr) auto!important;grid-template-areas:"no dl" "n n" "sb st"!important}.pvsb{grid-area:sb}.pvst{justify-content:flex-end}.pvc1{flex:1 1 45%;padding:9px 12px}.pvc1 b{font-size:19px}.pvfs{display:none}}

.pd{gap:16px}
.pdbc{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted)}.pdbc a{color:var(--muted);text-decoration:none}.pdbc a:hover{color:var(--ink)}.pdbc i{font-style:normal;opacity:.5}.pdbc b{color:var(--ink2);font-weight:600;font-variant-numeric:tabular-nums}
.pdh{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap}
.pdt h1{margin:0;font-size:28px;letter-spacing:-.02em;line-height:1.2;word-break:break-word}.pdst{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:13.5px;color:var(--ink2)}.pdst i{width:8px;height:8px;border-radius:50%}
.pjdel{color:#E2665A!important;border-color:color-mix(in srgb,#E2665A 45%,var(--line))!important}.pjdel:hover{background:rgba(226,102,90,.12)!important;border-color:#E2665A!important}.pdmeta{font-size:13px;color:var(--muted);margin-top:4px}.pdmeta a{color:inherit}.pda{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.pdsel{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;font-size:14px}.pdst.ed{position:relative;width:max-content;cursor:pointer;border-radius:6px;padding:2px 6px;margin-left:-6px}.pdst.ed:hover{background:var(--hover)}.pdst.ed svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;opacity:.6}
.pdtb{display:flex;border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}
.pdc{display:flex;flex-direction:column;gap:3px;padding:10px 14px 11px;border-left:1px solid var(--line2);flex:1 1 0;min-width:0}.pdc:first-child{border-left:0}.pdc.nar{flex:0 0 auto}.pdc.mid{flex:1 1 0}.pdc.wide{flex:2.2 1 0}
.pdc>span{font-size:11.5px;color:var(--muted)}.pdc b{font-size:14px;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pdc b a{color:inherit}.pdno{font-variant-numeric:tabular-nums;letter-spacing:.01em}
.pdsm{font-size:13px;margin:0 0 8px}.pdsm .bad{color:#EE7B6A}.pdsm .pos{color:#4FB57F}
.pdg{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:16px;align-items:start}
.pdm,.pdside{display:flex;flex-direction:column;gap:16px;min-width:0}
.pds{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 18px 16px;display:flex;flex-direction:column;gap:6px;min-width:0}
.pdsh{display:flex;align-items:center;gap:10px;padding-bottom:8px;margin-bottom:4px;border-bottom:1px solid var(--line2)}.pdsh h3{margin:0;font-size:14px;font-weight:600}.pdsh .dim{font-size:12px}.pdsh .btn{width:auto}
.pdempty{margin:2px 0;font-size:13px}
.pdrep{display:flex;align-items:center;gap:10px}.pdav{width:34px;height:34px;border-radius:50%;background:#2F6B48;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}.pdrep b{display:block;font-size:14px}.pdrep small{font-size:12.5px;color:var(--muted)}
.pdln{font-size:13px;color:var(--ink2);text-decoration:none;padding-left:44px}.pdln:hover{color:var(--ink);text-decoration:underline}
.pdadd{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:2px;padding:12px 18px;border:1px dashed var(--line);border-radius:12px;font-size:13.5px;font-weight:600;color:var(--ink2)}.pdadd:hover{background:var(--hover);color:var(--ink)}.pdadd small{font-weight:400;font-size:12px;color:var(--muted)}
.pd .wf,.pd .phs,.pd .phc{border-radius:12px}
@media(max-width:1100px){.pdg{grid-template-columns:1fr}.pdside{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}}
@media(max-width:1000px){.pdtb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}.pdtb .pdc{border-top:1px solid var(--line2);margin:-1px 0 0 -1px}}
@media(max-width:700px){.pdt h1{font-size:22px}.pdtb{display:grid;grid-template-columns:1fr 1fr}.pdtb .pdc{border-top:1px solid var(--line2);margin:-1px 0 0 -1px}.pda{width:100%}.pda .btn{flex:1 1 auto}.pds{padding:12px 14px 14px}}

.pjlf{align-items:center;gap:8px}.pjlf select,.pjlf input{height:36px!important;box-sizing:border-box;border:1px solid var(--line);border-radius:9px;padding:0 10px;font:inherit;font-size:14px;background:var(--surface);color:var(--ink)}.pjlf .btn{height:36px}
.pvlk .pvno,.pvlk .pvn b,.pvlk .pvn small,.pvlk .pvrep,.pvlk .pvsb{opacity:.5}.pvlk .pvno{font-weight:500}.pvlks{color:var(--muted);font-size:12.5px}.pvlks svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.8;flex:none}.pvlks b{color:var(--ink2);font-weight:600}.pvlk:hover .pvno,.pvlk:hover .pvn b{opacity:.85}
.pvhs{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:4px}.pvhs:hover{color:var(--ink)}.pvhs.on{color:var(--ink2)}

.phs{gap:0;border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow-x:auto}
.phs .ph{border:0;border-radius:0;background:transparent;border-left:1px solid var(--line2);min-width:150px;padding:12px 16px}.phs .ph:first-child{border-left:0}.phs .ph:hover{background:var(--hover)}
.phs .ph.cur{box-shadow:inset 0 -2px 0 #E0A867;background:rgba(224,168,103,.07)}.phs .ph.cur i{background:#E0A867;border-color:#E0A867;color:#16171A}
.phc{border-radius:12px}.phc input{accent-color:#4FB57F!important}
.pvhd .pvhs{font-size:12px;color:var(--muted);font-weight:550}
`;
document.head.appendChild(css);
})();
