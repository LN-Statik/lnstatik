/* LNStatik – Projekty (nová verzia)
   Projekt = priečinok v OneDrive 1_Projekty vytvorený podľa šablóny štruktúry (TECTUM, LERAC…),
   prehľad (klient, obchodný zástupca, strecha), zmeny, podklady v priečinkoch a výpočty z Excelu. */
(function(){
const ROOT='1_Projekty';
const DEF_TPL={id:'std',name:'Štandard',calc:'05_Statika',tree:[{n:'01_Podklady'},{n:'02_CP'},{n:'03_Účto'},{n:'05_Statika'},{n:'06_Výroba'},{n:'07_Odovzdanie'},{n:'08_Fotky'}]};
// ---------- pomenovanie priečinka projektu (podľa šablóny) ----------
const PRE={
 krajina:{t:'list',label:'Krajina',opts:[['SK','Slovensko'],['CZ','Česko'],['AT','Rakúsko'],['HU','Maďarsko'],['PL','Poľsko'],['DE','Nemecko']]},
 typ:{t:'list',label:'Typ stavby',opts:[['RD','Rodinný dom'],['BD','Bytový dom'],['G','Garáž, terasa, altánok, menšie objekty, prístrešky'],['OB','Občianske stavby'],['PS','Priemyselné stavby'],['ČOV','Čistička odpadových vôd'],['PO','Poľnohospodárske stavby'],['IN','Inžinierske stavby'],['OM','Oporné múry'],['V','Výťah']]},
 char:{t:'list',label:'Charakter',opts:[['N','Novostavba'],['R','Rekonštrukcia'],['P','Prístavba'],['D','Nadstavba'],['O','Obnova']]},
 mesto:{t:'text',label:'Mesto',role:'place'},obj:{t:'text',label:'Objednávateľ',role:'client'},nazov:{t:'text',label:'Názov',role:'title'},
 text:{t:'text',label:'Vlastný text'},list:{t:'list',label:'Vlastný zoznam',opts:[]}};
const DEF_NAMING={no:'{YY}ZK{NNN}',spaces:' ',parts:[{id:'p1',k:'nazov',t:'text',label:'Názov',role:'title',sep:' - '}]};
const naming=t=>(t&&t.naming)||DEF_NAMING;
function nextNo(pat){const d=new Date(),yy=String(d.getFullYear()).slice(2),mm=String(d.getMonth()+1).padStart(2,'0');
  const m=pat.match(/N+/);const nl=m?m[0].length:3;const pre=pat.slice(0,m?m.index:pat.length).replace('{YY}',yy).replace('{MM}',mm).replace(/[{}]/g,'');const post=m?pat.slice(m.index+nl).replace(/[{}]/g,''):'';
  let mx=0;projs().forEach(p=>{const no=String(p.no||'');if(no.startsWith(pre)&&no.endsWith(post)){const n=parseInt(no.slice(pre.length,no.length-post.length||undefined),10);if(!isNaN(n)&&n>mx)mx=n}});
  return pre+String(mx+1).padStart(nl,'0')+post}
function folderName(t,no,vals){const N=naming(t);const sp=v=>N.spaces&&N.spaces!==' '?String(v).trim().replace(/\s+/g,N.spaces):String(v).trim();
  let out=String(no||'');N.parts.forEach(pt=>{const v=vals[pt.id];if(v)out+=(out?pt.sep??'_':'')+sp(v)});return safe(out)}
const ROOF=[['typ','Typ strechy',['Plochá','Šikmá','Pultová','Oblúková','Iná']],['system','Systém / výrobca'],['krytina','Hydroizolácia / krytina'],['konstr','Nosná konštrukcia',['Betón','Trapézový plech','Drevo','Oceľ','Iná']],['ti','Tepelná izolácia'],['sklon','Sklon [°]'],['plocha','Plocha [m²]'],['vyska','Výška objektu [m]'],['rozmer','Pôdorys (d × š) [m]'],['oblast','Veterná / snehová oblasť']];
const ST=[['rozprac','Rozpracovaný','warn'],['cp','Cenová ponuka',''],['odovzdana','Odovzdaný','ok'],['fakturovana','Vyfakturovaný','ok'],['pozastavena','Pozastavený','bad'],['zamietnuta','Zamietnutý','bad'],['prijata','Ponuka prijatá','ok'],['poslana','Ponuka odoslaná','']];
const stName=k=>(ST.find(x=>x[0]===k)||[k,k,''])[1],stCls=k=>(ST.find(x=>x[0]===k)||[0,0,''])[2];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const safe=s=>String(s||'').replace(/[\\/:*?"<>|#%]/g,'-').replace(/\s+/g,' ').trim().slice(0,100);
const tpls=()=>{const t=(settings().ptpl||[]);return t.length?t:[DEF_TPL]};
const tplOf=p=>tpls().find(t=>t.id===p.tpl)||null;
const projs=()=>pList();
const isNew=p=>!!p.tpl;   // projekty založené novou verziou

// ---------- priečinky podľa šablóny ----------
async function mkTree(base,nodes){for(const n of nodes||[]){const path=base+'/'+safe(n.n);await AUTH.mkdir(path);if(n.ch&&n.ch.length)await mkTree(path,n.ch)}}
const oldMake=window.pMakeFolders;
window.pMakeFolders=async function(id,quiet){const p=S.items[id];if(!p||!isNew(p))return oldMake(id,quiet);if(!pFs())return false;
  try{const T=tplOf(p)||DEF_TPL;const f=pFolder(p);await AUTH.mkdir(f);await mkTree(f,T.tree);if(!quiet)toast('Priečinky sú podľa šablóny '+T.name);if(S.proj===id)browse(id,'');return true}
  catch(e){console.warn(e);toast('Priečinky sa nepodarilo vytvoriť');return false}};

// ---------- zoznam ----------
function vList(){
  const q=(S.pQ||'').toLowerCase().trim(),Fl=S.pFl=S.pFl||{st:'act',tpl:'',rep:'',yr:'',sort:'no'};
  const all=projs();
  const act=p=>!['zamietnuta','fakturovana','odovzdana'].includes(p.status);
  const yr=p=>String(p.created||'').slice(0,4)||('20'+String(p.no||'').slice(0,2));
  const okSt=p=>Fl.st==='all'||(Fl.st==='act'?act(p):Fl.st==='done'?!act(p):p.status===Fl.st);
  const shown=all.filter(p=>okSt(p)&&(!Fl.tpl||(Fl.tpl==='-'?!p.tpl:p.tpl===Fl.tpl))&&(!Fl.rep||(p.rep||{}).name===Fl.rep)&&(!Fl.yr||yr(p)===Fl.yr))
    .filter(p=>!q||[p.no,p.title,p.client,p.place,(p.rep||{}).name,(p.rep||{}).firm,(tplOf(p)||{}).name,...Object.values(p.parts||{})].join(' ').toLowerCase().includes(q))
    .sort({no:(a,b)=>String(b.no).localeCompare(String(a.no)),no2:(a,b)=>String(a.no).localeCompare(String(b.no)),nm:(a,b)=>String(a.title).localeCompare(String(b.title),'sk'),cl:(a,b)=>String(a.client).localeCompare(String(b.client),'sk')}[Fl.sort]||(()=>0));
  const opt=(v,n,cur)=>`<option value="${esc(v)}"${String(cur)===String(v)?' selected':''}>${esc(n)}</option>`;
  const set=k=>`onchange="S.pFl.${k}=this.value;render()"`;
  const repsL=[...new Set(all.map(p=>(p.rep||{}).name).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'sk'));
  const yrs=[...new Set(all.map(yr).filter(Boolean))].sort().reverse();
  const nF=['tpl','rep','yr'].filter(k=>Fl[k]).length+(Fl.st!=='act'?1:0);
  return `<div class="pj">
  <div class="pjh"><h1>Projekty</h1><span class="pjsp"></span>
    <label class="pjs"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg><input id="pjq" type="search" placeholder="Hľadaj číslo, názov, klienta, zástupcu" value="${esc(S.pQ||'')}" oninput="S.pQ=this.value;const c=this.selectionStart;render();const i=document.getElementById('pjq');i.focus();i.setSelectionRange(c,c)"></label>
    <button class="btn" onclick="PJ.tplOpen()">Šablóny štruktúry</button><button class="btn p" onclick="PJ.newDlg()">+ Nový projekt</button></div>
  <div class="pjf"><label><span>Stav</span><select ${set('st')}>${opt('act','Aktívne',Fl.st)}${opt('done','Ukončené',Fl.st)}${opt('all','Všetky',Fl.st)}<option disabled>──────</option>${ST.map(([k,n])=>opt(k,n,Fl.st)).join('')}</select></label>
   <label><span>Šablóna</span><select ${set('tpl')}>${opt('','Všetky',Fl.tpl)}${tpls().map(t=>opt(t.id,t.name,Fl.tpl)).join('')}${all.some(p=>!p.tpl)?opt('-','Staré projekty',Fl.tpl):''}</select></label>
   <label><span>Obchodný zástupca</span><select ${set('rep')}>${opt('','Všetci',Fl.rep)}${repsL.map(r=>opt(r,r,Fl.rep)).join('')}</select></label>
   <label><span>Rok</span><select ${set('yr')}>${opt('','Všetky',Fl.yr)}${yrs.map(y=>opt(y,y,Fl.yr)).join('')}</select></label>
   <label><span>Zoradiť</span><select ${set('sort')}>${opt('no','Číslo – najnovšie',Fl.sort)}${opt('no2','Číslo – najstaršie',Fl.sort)}${opt('nm','Názov A–Z',Fl.sort)}${opt('cl','Klient A–Z',Fl.sort)}</select></label>
   <span class="pjsp"></span><span class="dim">${shown.length} z ${all.length}</span>${nF?`<button class="pjclr" onclick="S.pFl=null;render()">Zrušiť filtre</button>`:''}</div>
  ${shown.length?`<div class="pjt"><div class="pjr pjhd"><span>Číslo</span><span>Projekt</span><span>Obchodný zástupca</span><span>Šablóna</span><span>Výpočty</span><span>Stav</span></div>
   ${shown.map(p=>`<button class="pjr" onclick="S.proj='${p.id}';render();scrollTo(0,0)"><span class="pjno">${esc(p.no)}</span><span class="pjn"><b>${esc(p.title||'(bez názvu)')}</b><small>${esc([p.client,p.place].filter(Boolean).join(' · '))}</small></span>
     <span>${esc((p.rep||{}).name||'–')}<small>${esc((p.rep||{}).firm||'')}</small></span><span>${esc((tplOf(p)||{}).name||(isNew(p)?'':'starý projekt'))}</span><span>${(p.calcs||[]).length||'–'}</span><span><i class="tag ${stCls(p.status)}">${esc(stName(p.status))}</i></span></button>`).join('')}</div>`
   :`<div class="pjempty">${all.length?'Nič sa nenašlo.':'Zatiaľ žiadne projekty. Založ prvý tlačidlom <b>+ Nový projekt</b>.'}</div>`}
  </div>`}

// ---------- nový projekt ----------
function reps(){const m={};projs().forEach(p=>{const r=p.rep||{};if(r.name)m[r.name]=r});return Object.values(m)}
function newDlg(){
  const T=tpls();const def=T.find(t=>t.id===settings().ptplDef)||T[0];
  modal(`<h2>Nový projekt</h2><form id="pjnf" class="pjform">
   <div class="fr"><div class="f"><label>Šablóna</label><select name="tpl">${T.map(t=>`<option value="${t.id}"${t.id===def.id?' selected':''}>${esc(t.name)}</option>`).join('')}</select></div><div class="f" style="max-width:170px"><label>Číslo projektu</label><input name="no" required></div></div>
   <div id="pjparts" class="pjrg"></div>
   <div class="fr"><div class="f"><label>Názov projektu v appke <span class="dim">(nepovinné)</span></label><input name="title" placeholder="ak ho nevyplníš, použije sa názov priečinka"></div></div>
   <p class="dim pjpath" id="pjpath"></p>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Založiť projekt</button></div></div></form>`);
  const f=document.getElementById('pjnf');const cur=()=>T.find(x=>x.id===f.tpl.value)||T[0];
  const vals=()=>{const v={};f.querySelectorAll('[data-pt]').forEach(e=>v[e.dataset.pt]=e.value.trim());return v};
  const fields=()=>{const t=cur(),N=naming(t);f.no.value=nextNo(N.no);
    document.getElementById('pjparts').innerHTML=N.parts.map(pt=>pt.t==='list'?`<div class="f"><label>${esc(pt.label)}</label><select data-pt="${pt.id}"><option value=""></option>${(pt.opts||[]).map(([c,d])=>`<option value="${esc(c)}">${esc(c)}${d?' – '+esc(d):''}</option>`).join('')}</select></div>`
      :`<div class="f"><label>${esc(pt.label)}</label><input data-pt="${pt.id}" ${pt.role==='client'?'list="pjcl"':''}></div>`).join('')+`<datalist id="pjcl">${(typeof clientNames==='function'?clientNames():[]).map(n=>`<option value="${esc(n)}">`).join('')}</datalist>`;upd()};
  const upd=()=>{const t=cur();document.getElementById('pjpath').innerHTML=`Priečinok: <b>${ROOT}/${esc(folderName(t,f.no.value,vals()))}</b><br>Štruktúra ${esc(t.name)}, výpočty pôjdu do <b>${esc(t.calc||'koreňa projektu')}</b>.`};
  f.tpl.onchange=fields;f.oninput=e=>{if(e.target!==f.tpl)upd()};fields();setTimeout(()=>{const e=f.querySelector('[data-pt]');if(e)e.focus()},40);
  f.onsubmit=async ev=>{ev.preventDefault();const t=cur(),N=naming(t),v=vals(),no=f.no.value.trim();
    if(projs().some(p=>p.no===no)){toast('Projekt s číslom '+no+' už existuje');return}
    const role=r=>{const pt=N.parts.find(x=>x.role===r);return pt?v[pt.id]||'':''};
    const fname=folderName(t,no,v);const parts={};N.parts.forEach(pt=>parts[pt.label]=v[pt.id]||'');
    const id=uid();const o={kind:'proj',typ:'zk',no,title:f.title.value.trim()||role('title')||fname.slice(no.length).replace(/^[\s_\-–]+/,''),client:role('client'),place:role('place'),parts,status:'rozprac',created:today(),
      tpl:t.id,folder:ROOT+'/'+fname,calcDir:t.calc||'',rep:{},roof:{},log:[{id:uid(),k:'pozn',d:nowLocal(),t:'Projekt založený'}],calcs:[],zl:{}};
    save(id,o);closeModal();S.proj=id;render();scrollTo(0,0);
    if(pFs()){toast('Vytváram priečinky v OneDrive…');await window.pMakeFolders(id,true);toast('Projekt je založený aj s priečinkami')}};
}

// ---------- detail ----------
function vDetail(id){const p={...S.items[id],id};const r=p.rep||{},rf=p.roof||{},T=tplOf(p);
  const row=(l,v)=>v?`<div class="pjkv"><span>${l}</span><b>${v}</b></div>`:'';
  const calcs=(p.calcs||[]).map((c,i)=>({c,i})).reverse();
  
  setTimeout(()=>browse(id,S.pDir||''),0);
  return `<div class="pj">
  <button class="pjback" onclick="S.proj=null;S.pDir='';render()">‹ Projekty</button>
  <div class="pjh"><div><div class="pjno2">${esc(p.no)}${T?` · ${esc(T.name)}`:''}</div><h1>${esc(p.title||'(bez názvu)')}</h1><div class="dim">${esc([p.client,p.place].filter(Boolean).join(' · '))}</div></div><span class="pjsp"></span>
   <select class="pjst" onchange="PJ.set('${id}',{status:this.value})">${ST.map(([k,n])=>`<option value="${k}"${k===p.status?' selected':''}>${n}</option>`).join('')}</select>
   <button class="btn" onclick="PJ.edit('${id}')">Upraviť údaje</button><button class="btn" id="pjOpen" onclick="PJ.openDir('${id}')">Otvoriť v OneDrive</button></div>
  <div class="pjg">
   <div class="pjc"><div class="pjch"><h3>Základné údaje</h3></div>${row('Klient / investor',esc(p.client))}${row('Miesto stavby',esc(p.place))}${row('Založený',fd(p.created))}${row('Termín',fd(p.deadline))}${Object.entries(p.parts||{}).map(([k,v])=>row(esc(k),esc(v))).join('')}${row('Šablóna',esc(T?T.name:''))}${row('Priečinok',esc(pFolder(p)))}${p.note?`<p class="pjnote">${esc(p.note)}</p>`:''}</div>
   <div class="pjc"><div class="pjch"><h3>Obchodný zástupca</h3></div>${r.name?`${row('Meno',esc(r.name))}${row('Firma',esc(r.firm))}${row('Telefón',r.phone?`<a href="tel:${esc(r.phone)}">${esc(r.phone)}</a>`:'')}${row('E-mail',r.email?`<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>`:'')}`:'<p class="dim">Nezadaný. Doplň cez Upraviť údaje.</p>'}</div>
   ${cardsOf(p).map(c=>`<div class="pjc"><div class="pjch"><h3>${esc(c.title)}</h3><span class="pjsp"></span><button class="pjib" title="Upraviť kartu" onclick="PJ.cardEdit('${id}','${c.id}')">✎</button></div>${(c.rows||[]).filter(x=>x.v).map(x=>row(esc(x.l),esc(x.v).replace(/\n/g,'<br>'))).join('')||'<p class="dim">Prázdna karta – doplň cez ✎.</p>'}</div>`).join('')}
   <div class="pjc pjadd"><button onclick="PJ.cardAdd('${id}')"><b>+ Pridať kartu</b><span>napr. Strecha, Zaťaženia, Kontakty na stavbe – vlastné riadky, uložiteľné ako šablóna</span></button></div>
   <div class="pjc pjw"><div class="pjch"><h3>Výpočty</h3><span class="dim">ukladajú sa do ${esc((p.calcDir||(isNew(p)?'':P_CALC))||'koreňa projektu')}</span><span class="pjsp"></span><button class="btn sm p" onclick="S.calcProj='${id}';S.calc=null;go('vypocty')">+ Výpočet z katalógu</button></div>
    ${calcs.length?`<div class="pjcl">${calcs.map(({c,i})=>{const xl=String(c.mod).startsWith('xl_');return `<div class="pjcr"><span class="pjcn"><b>${esc(c.name)}</b><small>${esc(CMOD_N[c.mod]||c.mod)} · ${esc(fd(c.date))}${c.res?' · '+esc(c.res):''}</small></span>${c.u?`<i class="tag ${c.u<=1?'ok':'bad'}">${Math.round(c.u*100)} %</i>`:'<span></span>'}
      <span class="pjca">${xl?`<button class="btn sm" onclick="XLC.pdf('${id}',${i})">Tlač PDF</button>`:''}${c.url?`<a class="btn sm" href="${esc(c.url)}" target="_blank" rel="noopener">PDF</a>`:''}<button class="btn sm" onclick="pOpenCalc('${id}',${i})">${xl?'Otvoriť v Exceli':'Otvoriť'}</button><button class="btn sm pjic" title="Premenovať" onclick="PJ.calcRen('${id}',${i})">✎</button><button class="btn sm pjic" title="Odstrániť zo zoznamu" onclick="PJ.calcDel('${id}',${i})">×</button></span></div>`}).join('')}</div>`:'<p class="dim">Zatiaľ žiadne výpočty.</p>'}</div>
   <div class="pjc pjw"><div class="pjch"><h3>Priebeh projektu</h3><span class="dim">zmeny, dohody, telefonáty – zoradené podľa času</span></div>
    <div class="tl">${tlHtml(id,p)}</div>
    <form class="pjlf" onsubmit="event.preventDefault();PJ.logAdd('${id}',this)"><select name="k">${LK.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select><input type="datetime-local" name="d" value="${nowLocal()}"><input name="t" placeholder="Čo sa stalo – napr. OZ poslal novú skladbu strechy" required><button class="btn sm p">Pridať záznam</button></form></div>
   <div class="pjc pjw"><div class="pjch"><h3>Podklady a priečinky</h3><span class="dim" id="pjDirLbl"></span><span class="pjsp"></span>${pFs()?`<button class="btn sm" onclick="pMakeFolders('${id}')">Doplniť priečinky podľa šablóny</button>`:''}</div>
    <div class="pjfs" id="pjFs" ondragover="event.preventDefault();this.classList.add('drag')" ondragleave="this.classList.remove('drag')" ondrop="PJ.drop(event,'${id}')"><p class="dim">Načítavam priečinky…</p></div></div>
  </div></div>`}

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
      <span class="pjsp"></span><label class="btn sm">Nahrať súbory sem<input type="file" multiple hidden onchange="PJ.upload('${id}',this.files);this.value=''"></label></div>
     <div class="pjfl">${dir?`<button class="pjfi d" onclick="PJ.browse('${id}','${esc(up)}')"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg><span>..</span></button>`:''}
      ${dirs.map(x=>`<button class="pjfi d" onclick="PJ.browse('${id}','${esc((dir?dir+'/':'')+x.name)}')"><svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg><span>${esc(x.name)}</span></button>`).join('')}
      ${files.map(x=>`<a class="pjfi" href="${esc(x.webUrl)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg><span>${esc(x.name)}</span><small>${x.lastModifiedDateTime?fd(String(x.lastModifiedDateTime).slice(0,10)):''}</small></a>`).join('')}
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
   <div class="f"><label>Poznámka</label><textarea name="note" rows="2">${esc(p.note||'')}</textarea></div>
   <h3>Obchodný zástupca</h3><div class="fr">${inp('r_name','Meno',r.name)}${inp('r_firm','Firma',r.firm)}</div><div class="fr">${inp('r_phone','Telefón',r.phone)}${inp('r_email','E-mail',r.email)}</div>
   <div class="mfoot"><button type="button" class="btn q" onclick="PJ.delAsk('${id}')">Zmazať projekt</button><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  const f=document.getElementById('pjef');f.onsubmit=ev=>{ev.preventDefault();const d=new FormData(f);const g=k=>String(d.get(k)||'').trim();
    set(id,{title:g('title'),client:g('client'),place:g('place'),deadline:g('deadline'),note:g('note'),rep:{name:g('r_name'),firm:g('r_firm'),phone:g('r_phone'),email:g('r_email')}});closeModal()}}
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
const cardTpls=()=>settings().pcard&&settings().pcard.length?settings().pcard:DEF_CARDS;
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
  save('settings',{...S.items.settings,pcard:T});toast('Šablóna karty „'+t.title+'“ je uložená – nájdeš ju v Pridať kartu')}
function set(id,ch){const o={...S.items[id],...ch};if(ch.status&&ch.status!==S.items[id].status)o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowStamp(),t:'Stav: '+stName(ch.status)}];save(id,o)}
function logAdd(id,f){const d=new FormData(f);const o={...S.items[id]};o.log=[...(o.log||[]),{id:uid(),k:d.get('k')||'pozn',d:d.get('d')||nowStamp(),t:String(d.get('t')).trim()}];save(id,o)}
function logDel(id,lid){const o={...S.items[id]};o.log=(o.log||[]).filter(l=>l.id!==lid);save(id,o)}
function delAsk(id){const p=S.items[id];modal(`<h2>Zmazať projekt ${esc(p.no)}?</h2><p>Projekt zmizne z appky. Priečinok v OneDrive (${esc(pFolder(p))}) a jeho súbory ostanú nedotknuté.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" onclick="closeModal();S.proj=null;del('${id}')">Zmazať z appky</button></div></div>`)}
async function openDir(id){const w=window.open('about:blank','_blank');try{const it=await AUTH.item(pFolder(S.items[id]));if(it&&it.webUrl)w.location=it.webUrl;else{w.close();toast('Priečinok ešte neexistuje')}}catch(e){w.close();toast('Priečinok sa nepodarilo otvoriť')}}

// ---------- šablóny štruktúry ----------
let TE=null;   // rozpracovaná šablóna v editore
function tplOpen(){S.pTpl=true;S.proj=null;TE=null;render();scrollTo(0,0)}
function vTpl(){const T=tpls();if(!TE){const t=T.find(x=>x.id===S.pTplSel)||T[0];TE=JSON.parse(JSON.stringify(t))}
  const paths=[];const walk=(ns,pre)=>ns.forEach(n=>{const pth=pre?pre+'/'+n.n:n.n;paths.push(pth);if(n.ch)walk(n.ch,pth)});walk(TE.tree,'');
  const node=(n,path,depth)=>{const pth=path?path+'/'+n.n:n.n;const key=pth;return `<div class="tpn" style="--d:${depth}"><svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
     <input value="${esc(n.n)}" data-k="${esc(key)}" onchange="PJ.tRen(this.dataset.k,this.value)">
     <label class="tpc" title="Sem sa ukladajú výpočty"><input type="radio" name="tpcalc" ${TE.calc===pth?'checked':''} onchange="PJ.tCalc('${esc(pth)}')"> výpočty</label>
     <button title="Pridať podpriečinok" onclick="PJ.tAdd('${esc(pth)}')">+</button><button title="Vyššie" onclick="PJ.tMove('${esc(pth)}',-1)">↑</button><button title="Nižšie" onclick="PJ.tMove('${esc(pth)}',1)">↓</button><button title="Odstrániť" onclick="PJ.tDel('${esc(pth)}')">×</button></div>${(n.ch||[]).map(c=>node(c,pth,depth+1)).join('')}`};
  return `<div class="pj"><button class="pjback" onclick="S.pTpl=false;PJ.tReset();render()">‹ Projekty</button>
  <div class="pjh"><h1>Šablóny štruktúry</h1><span class="pjsp"></span><button class="btn" onclick="PJ.tNew()">+ Nová šablóna</button><button class="btn" onclick="PJ.tDup()">Duplikovať</button></div>
  <div class="tpg"><div class="pjc tpl">${T.map(t=>`<button class="${t.id===TE.id?'on':''}" onclick="PJ.tSel('${t.id}')"><b>${esc(t.name)}</b><small>${t.id===settings().ptplDef?'predvolená · ':''}${countN(t.tree)} priečinkov</small></button>`).join('')}${TE.id&&!T.some(t=>t.id===TE.id)?`<button class="on"><b>${esc(TE.name||'Nová šablóna')}</b><small>neuložená</small></button>`:''}</div>
   <div class="pjc"><div class="fr"><div class="f"><label>Názov šablóny</label><input value="${esc(TE.name)}" onchange="PJ.tName(this.value)" placeholder="napr. TECTUM, LERAC"></div></div>
    <div class="tptree">${TE.tree.map(n=>node(n,'',0)).join('')||'<p class="dim">Zatiaľ žiadne priečinky.</p>'}</div>
    <div class="tpb"><button class="btn sm" onclick="PJ.tAdd('')">+ Priečinok</button><label class="tpc"><input type="radio" name="tpcalc" ${!TE.calc?'checked':''} onchange="PJ.tCalc('')"> výpočty do koreňa projektu</label></div>
    <p class="dim">Výpočty z Excelu sa v projektoch s touto šablónou uložia do: <b>${esc(TE.calc||'koreňa projektu')}</b>. Zmena šablóny sa týka len nových projektov.</p>
    <h3 class="tph">Názov priečinka projektu</h3>${namingEd()}
    <div class="mfoot"><div style="display:flex;gap:8px">${T.some(t=>t.id===TE.id)&&T.length>1?`<button class="btn q" onclick="PJ.tRemove()">Zmazať šablónu</button>`:''}<button class="btn q" onclick="PJ.tDefault()">Nastaviť ako predvolenú</button></div><button class="btn p" onclick="PJ.tSave()">Uložiť šablónu</button></div></div></div></div>`}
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
const countN=ns=>(ns||[]).reduce((s,n)=>s+1+countN(n.ch),0);
function findP(path){const parts=path.split('/');let arr=TE.tree,n=null,parent=null;for(const nm of parts){parent=arr;n=arr.find(x=>x.n===nm);if(!n)return {};arr=n.ch=n.ch||[]}return {n,parent}}
function calcRen(id,i){const c=S.items[id].calcs[i];modal(`<h2>Premenovať výpočet</h2><form id="pjcr"><div class="f"><label>Názov v projekte</label><input name="n" value="${esc(c.name)}" required></div><p class="dim">Mení sa len názov v appke. Súbor ostáva: ${esc(String(c.xlsx||c.file||'').split('/').pop())}</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  const f=document.getElementById('pjcr');setTimeout(()=>{f.n.focus();f.n.select()},30);f.onsubmit=ev=>{ev.preventDefault();const o={...S.items[id]};o.calcs=[...o.calcs];o.calcs[i]={...c,name:String(new FormData(f).get('n')).trim()};save(id,o);closeModal()}}
function calcDel(id,i){const c=S.items[id].calcs[i];modal(`<h2>Odstrániť výpočet zo zoznamu?</h2><p><b>${esc(c.name)}</b> zmizne z projektu v appke. Súbory xlsx a PDF v OneDrive ostanú.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="pjcd">Odstrániť</button></div></div>`);
  document.getElementById('pjcd').onclick=()=>{const o={...S.items[id]};o.calcs=o.calcs.filter((_,k)=>k!==i);save(id,o);closeModal()}}
const PJ=window.PJ={newDlg,calcRen,calcDel,cardAdd,cardNew,cardEdit,cardDel,cardTplSave,edit,set,logAdd,logDel,delAsk,openDir,browse,upload,tplOpen,
  drop(ev,id){ev.preventDefault();ev.currentTarget.classList.remove('drag');upload(id,ev.dataTransfer.files)},
  tReset(){TE=null},
  nSet(k,v){TE.naming[k]=k==='no'?v.trim():v;render()},
  nPart(id,k,v){const pt=TE.naming.parts.find(x=>x.id===id);if(pt)pt[k]=k==='label'?v.trim():v;render()},
  nAdd(k){const p=PRE[k];TE.naming.parts.push({...JSON.parse(JSON.stringify(p)),id:uid(),k,sep:'_'});render()},
  nDel(id){TE.naming.parts=TE.naming.parts.filter(x=>x.id!==id);render()},
  nMove(id,d){const a=TE.naming.parts,i=a.findIndex(x=>x.id===id),j=i+d;if(j<0||j>=a.length)return;a.splice(j,0,a.splice(i,1)[0]);render()},
  nOptsDlg(id){const pt=TE.naming.parts.find(x=>x.id===id);modal(`<h2>${esc(pt.label)} – položky</h2><p class="dim">Jedna položka na riadok: SKRATKA = popis. Do názvu priečinka ide skratka.</p><form id="nmo"><textarea name="t" rows="12" style="width:100%;font-family:ui-monospace,Consolas,monospace">${esc((pt.opts||[]).map(([c,d])=>d?c+' = '+d:c).join('\n'))}</textarea><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Použiť</button></div></div></form>`);
    const f=document.getElementById('nmo');f.onsubmit=ev=>{ev.preventDefault();pt.opts=String(f.t.value).split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.split('=');return [m[0].trim(),(m.slice(1).join('=')||'').trim()]});closeModal();render()}},
  tSel(id){S.pTplSel=id;TE=null;render()},
  tNew(){TE={id:uid(),name:'',calc:'',tree:[]};render()},
  tDup(){TE={...JSON.parse(JSON.stringify(TE)),id:uid(),name:(TE.name||'')+' – kópia'};render()},
  tName(v){TE.name=v.trim()},
  tRen(path,v){v=safe(v);const {n}=findP(path);if(!n||!v)return render();const old=path,nw=path.split('/').slice(0,-1).concat(v).join('/');n.n=v;if(TE.calc&&(TE.calc===old||TE.calc.startsWith(old+'/')))TE.calc=nw+TE.calc.slice(old.length);render()},
  tAdd(path){const arr=path?(findP(path).n.ch=findP(path).n.ch||[]):TE.tree;let k=arr.length+1,nm='Nový priečinok';while(arr.some(x=>x.n===nm))nm='Nový priečinok '+(++k);arr.push({n:nm});render();setTimeout(()=>{const i=[...document.querySelectorAll('.tpn input[data-k]')].find(x=>x.value===nm);if(i){i.focus();i.select()}},30)},
  tDel(path){const {n,parent}=findP(path);if(!n)return;parent.splice(parent.indexOf(n),1);if(TE.calc&&(TE.calc===path||TE.calc.startsWith(path+'/')))TE.calc='';render()},
  tMove(path,dir){const {n,parent}=findP(path);const i=parent.indexOf(n),j=i+dir;if(j<0||j>=parent.length)return;parent.splice(i,1);parent.splice(j,0,n);render()},
  tCalc(path){TE.calc=path;render()},
  tSave(){if(!TE.name){toast('Zadaj názov šablóny');return}const T=tpls().filter(t=>t.id!==TE.id||false);const all=(settings().ptpl||[]).length?settings().ptpl:[DEF_TPL];
    const i=all.findIndex(t=>t.id===TE.id);const next=[...all];if(i>=0)next[i]=JSON.parse(JSON.stringify(TE));else next.push(JSON.parse(JSON.stringify(TE)));
    save('settings',{...S.items.settings,ptpl:next});S.pTplSel=TE.id;TE=null;toast('Šablóna je uložená')},
  tRemove(){const all=tpls().filter(t=>t.id!==TE.id);save('settings',{...S.items.settings,ptpl:all});S.pTplSel=null;TE=null;toast('Šablóna je zmazaná')},
  tDefault(){if(!tpls().some(t=>t.id===TE.id)){toast('Najprv šablónu ulož');return}save('settings',{...S.items.settings,ptplDef:TE.id});toast(TE.name+' je predvolená')}};

window.vProjects=function(){if(S.pTpl)return vTpl();if(S.proj&&S.items[S.proj])return vDetail(S.proj);S.proj=null;return vList()};
const css=document.createElement('style');css.textContent=`
.pj{display:flex;flex-direction:column;gap:16px}
.pjh{display:flex;align-items:center;flex-wrap:wrap;gap:10px 12px}.pjh h1{margin:0}.pjsp{flex:1}
.pjs{display:flex;align-items:center;gap:8px;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:0 10px;height:38px;flex:0 1 340px}
.pjs svg{width:16px;height:16px;fill:none;stroke:var(--muted);stroke-width:1.8;flex:none}.pjs input{all:unset;flex:1;min-width:0;font-size:14px;color:var(--ink)}
.pjf{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:flex-end}.pjf label{display:flex;flex-direction:column;gap:3px}.pjf label span{font-size:11.5px;color:var(--muted);font-weight:550}
.pjf select{width:auto;min-width:130px;height:34px;border:1px solid var(--line);border-radius:8px;padding:0 8px;font:inherit;font-size:13.5px;background:var(--surface);color:var(--ink)}.pjf .dim{font-size:13px;padding-bottom:8px}
.pjclr{all:unset;cursor:pointer;font-size:13px;color:#C0392B;padding-bottom:8px}.pjclr:hover{text-decoration:underline}
.pjt{background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.pjr{all:unset;box-sizing:border-box;display:grid;grid-template-columns:110px minmax(0,2.2fr) minmax(0,1.3fr) minmax(0,1fr) 70px 130px;gap:14px;align-items:center;width:100%;padding:11px 18px;border-top:1px solid var(--line2);cursor:pointer;font-size:14px}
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
.pjform h3{margin:16px 0 6px;font-size:14px}.pjrg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}.pjpath{font-size:13px}
.tpg{display:grid;grid-template-columns:240px minmax(0,1fr);gap:14px;align-items:start}
.tpl{gap:2px;padding:8px}.tpl button{all:unset;cursor:pointer;display:flex;flex-direction:column;padding:9px 12px;border-radius:9px}.tpl button:hover{background:var(--hover)}.tpl button.on{background:rgba(192,57,43,.12)}.tpl small{color:var(--muted);font-size:12px}
.tptree{display:flex;flex-direction:column;gap:3px;margin:8px 0}
.tpn{display:flex;align-items:center;gap:6px;padding-left:calc(var(--d)*26px)}.tpn>svg{width:18px;height:18px;flex:none;fill:none;stroke:#D9A441;stroke-width:1.6}
.tpn>input{flex:1;min-width:0;height:32px;border:1px solid var(--line);border-radius:7px;padding:0 8px;font:inherit;background:var(--surface);color:var(--ink)}
.tpn>button{all:unset;cursor:pointer;width:28px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:6px;color:var(--muted);font-size:15px}.tpn>button:hover{background:var(--hover);color:var(--ink)}
.tph{margin:18px 0 6px}.tpn2{font-size:12.5px;margin:0}.nmp{display:flex;flex-direction:column;gap:5px;margin:8px 0}.nmr{display:grid;grid-template-columns:96px minmax(0,1fr) 140px 110px 28px 28px 28px;gap:6px;align-items:center}
.nmr select,.nmr input{height:32px;border:1px solid var(--line);border-radius:7px;padding:0 6px;font:inherit;background:var(--surface);color:var(--ink);width:100%}.nmr>button:not(.btn){all:unset;cursor:pointer;text-align:center;color:var(--muted)}.nmr>button:not(.btn):hover{color:var(--ink)}.nmt{font-size:12px;color:var(--muted)}
.tpb select{height:32px;border:1px solid var(--line);border-radius:7px;padding:0 6px;font:inherit;background:var(--surface);color:var(--ink);width:auto}.nmx{margin:10px 0 0;padding:10px 12px;background:var(--line2);border-radius:8px;font-size:13.5px;overflow-wrap:anywhere}
.tpc{display:flex;align-items:center;gap:4px;font-size:12.5px;color:var(--muted);white-space:nowrap;cursor:pointer}.tpb{display:flex;align-items:center;gap:14px}
@media(max-width:1000px){.pjg{grid-template-columns:1fr}.pjr{grid-template-columns:90px minmax(0,1fr) 110px}.pjr>span:nth-child(3),.pjr>span:nth-child(4),.pjr>span:nth-child(5){display:none}.tpg{grid-template-columns:1fr}}`;
document.head.appendChild(css);
})();
