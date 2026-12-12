/* LNStatik – výpočty cez Excel v OneDrive.
   Šablóna (xlsx + manifest json) leží v OneDrive v 3_Template. Appka vytvorí kópiu, zapisuje do nej vstupy
   cez Microsoft Graph, Excel Online prepočíta a OneDrive vráti PDF – presne tlač Excelu.
   Vzorce ani šablóny nie sú v tomto repozitári. */
(function(){
const TPLS={etics:{file:'3_Template/Kotvenie ETICS steny.xlsx',man:'3_Template/Kotvenie ETICS steny.json',mod:'xl_etics',short:'Kotvenie ETICS steny'}};
const WORK='4_LNStatik/3_Vypocty_rozpracovane';
const XLSX='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const G=(p,o)=>AUTH.graph(p,o);
const J=async r=>{if(!r.ok){let t='';try{t=(await r.json()).error.message}catch(e){t=r.statusText}throw new Error(r.status+' '+t)}return r.status===204||r.status===202?null:r.json()};
const nmU=(id,n)=>`/me/drive/items/${id}/workbook/names/${encodeURIComponent(n)}/range`;
const stamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}-${p(d.getMinutes())}`};
const lsGet=k=>{try{return JSON.parse(localStorage.getItem('xlc_'+k)||'null')}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem('xlc_'+k,JSON.stringify(v))}catch(e){}};

let X=null;   // stav otvoreného výpočtu

// ---------- Graph: dávky ----------
async function batch(reqs,chain){const out={};
  for(let i=0;i<reqs.length;i+=20){const part=reqs.slice(i,i+20).map((q,k)=>({id:String(i+k),method:q.method||'GET',url:q.url,headers:q.body?{'Content-Type':'application/json',...(q.headers||{})}:(q.headers||{}),body:q.body,...(chain&&k?{dependsOn:[String(i+k-1)]}:{})}));
    const r=await J(await G('/$batch',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({requests:part})}));
    r.responses.forEach(x=>out[x.id]=x)}
  return reqs.map((q,i)=>out[String(i)])}
const rel=u=>u.replace('https://graph.microsoft.com/v1.0','');

// ---------- otvorenie ----------
async function open(tid,opt={}){
  const T=TPLS[tid];if(!T){toast&&toast('Neznámy výpočet');return}
  close();css();
  X={mode:'excel',tid,T,man:null,file:null,vals:{},pend:{},busy:false,again:false,pdf:null,pdfBlob:null,pages:[],act:null,res:{},err:''};
  const d=document.createElement('div');d.id='xlc';document.body.appendChild(d);document.body.style.overflow='hidden';
  lib().catch(()=>{});   // pdf.js sa načíta popri tom
  const cm=lsGet('man_'+tid);
  const manP=(async()=>{const mi=await AUTH.item(T.man);if(!mi)throw new Error('Chýba popis šablóny '+T.man);const m=await (await G(`/me/drive/items/${mi.id}/content`)).json();lsSet('man_'+tid,m);return m})();
  shell('Načítavam…');
  try{
    X.man=cm&&cm.inputs&&cm.inputs[0]&&'def' in cm.inputs[0]?cm:await manP;if(cm)manP.then(m=>{if(X&&JSON.stringify(m)!==JSON.stringify(cm)){X.man=m}}).catch(()=>{});
    shell();
    let f=null;
    if(opt.path){f=await AUTH.item(opt.path);if(!f)throw new Error('Súbor výpočtu sa nenašiel: '+opt.path);f.path=opt.path;X.proj=opt.proj||null;X.calcIdx=opt.calcIdx}
    else{const last=lsGet('work_'+tid);if(last&&last.path){f=await AUTH.item(last.path);if(f)f.path=last.path}}
    if(!f){defaults();renderSide();f=await newFile();X.file={id:f.id,path:f.path,name:f.name,webUrl:f.webUrl};renderSide();await X.tplShown;X.etag=await etag(f.id).catch(()=>null);status('Nový výpočet je pripravený – klikni Otvoriť v Exceli');return}
    X.file={id:f.id,path:f.path,name:f.name,webUrl:f.webUrl};
    status('Načítavam tlač a hodnoty z Excelu…',false,true);
    const cached=await pdfCache(X.file.id);
    if(cached)await showPdf(cached.blob).catch(()=>{});
    await Promise.all([readAll().then(()=>{renderSide();overlay()}),cached?Promise.resolve():refreshPdf()]);
    if(cached)status('Tlač z Excelu je aktuálna');
    X.etag=await etag(X.file.id).catch(()=>null);
  }catch(e){console.error(e);status('Chyba: '+e.message,true)}
}
async function newFile(){
  status('Vytváram nový výpočet zo šablóny…');
  const t=await AUTH.item(X.T.file);if(!t)throw new Error('Šablóna sa nenašla: '+X.T.file);X.tplId=t.id;
  X.tplShown=tplPdf().catch(e=>console.warn(e));   // tlač šablóny sa zobrazí, kým sa súbor kopíruje
  const blob=await (await G(`/me/drive/items/${t.id}/content`)).blob();
  await AUTH.mkdir(WORK);
  const name=`${X.man.short} ${stamp()}.xlsx`,path=`${WORK}/${name}`;
  let f=await AUTH.putFile(path,blob,XLSX);
  if(!f||!f.id){await new Promise(r=>setTimeout(r,800));f=await AUTH.item(path)}
  if(!f||!f.id)throw new Error('Nový súbor výpočtu sa nepodarilo vytvoriť');
  lsSet('work_'+X.tid,{path});f.path=path;
  return f}
// nový výpočet: hodnoty a tlač sú zo šablóny (tlač prázdnej šablóny sa pamätá) – nič netreba čítať z Excelu
function defaults(){X.vals={};X.res={};X.man.inputs.forEach(f=>X.vals[f.n]=f.def??'');X.man.header.forEach(f=>X.vals[f.n]='');X.man.zones.forEach(z=>X.vals[z.volba]='')}
async function tplPdf(){
  const id=X.tplId;const c=await pdfCache('tpl:'+id,id);if(c)return showPdf(c.blob);
  const r=await G(`/me/drive/items/${id}/content?format=pdf`);if(!r.ok)throw new Error('PDF šablóny '+r.status);const b=await r.blob();await showPdf(b);pdfCacheSet('tpl:'+id,b,id)}
function close(){const d=$('#xlc');if(d)d.remove();document.body.style.overflow='';if(X&&X.pdfUrl)URL.revokeObjectURL(X.pdfUrl);X=null}

// ---------- čítanie / zápis ----------
const allFields=()=>[...X.man.inputs,...X.man.header,...X.man.zones.map(z=>({n:z.volba,kind:'list',opts:X.man.volba_opts}))];
async function readAll(){
  const F=allFields();
  const rs=await batch(F.map(f=>({url:rel(nmU(X.file.id,f.n))+'?$select=values,text'})));
  rs.forEach((r,i)=>{if(r&&r.status===200){const v=r.body.values[0][0];X.vals[F[i].n]=v===null?'':v;X.vtext=X.vtext||{};X.vtext[F[i].n]=r.body.text[0][0]}});
  await readRes()}
async function readRes(sid){
  const names=[X.man.status.chyb,X.man.status.ok,...X.man.zones.flatMap(z=>[z.auto,z.idx,z.eta,z.ok])];
  const rs=await batch(names.map(n=>({url:rel(nmU(X.file.id,n))+'?$select=text',headers:sid?{'workbook-session-id':sid}:{}})));
  rs.forEach((r,i)=>{X.res[names[i]]=r&&r.status===200?r.body.text[0][0]:''});
  X.res.h=X.vals.h}
function setVal(n,v){X.pend[n]=v;X.vals[n]=v;renderSide();overlay();schedule()}
let tmr=null;
// relácia Excelu sa otvára už pri kliknutí do poľa, aby prepočet nečakal na jej vytvorenie
function ses(){if(X.sesP&&Date.now()-X.sesT<240000)return X.sesP;X.sesT=Date.now();
  X.sesP=(async()=>(await J(await G(`/me/drive/items/${X.file.id}/workbook/createSession`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({persistChanges:true})}))).id)();
  X.sesP.catch(()=>{X.sesP=null});return X.sesP}
const warm=()=>{if(X&&X.file&&!X.busy)ses()};
function schedule(){clearTimeout(tmr);warm();const n=Object.keys(X.pend).length;pendUi();if(!n)return;
  if(X.act){status(`Zmeny: ${n} · prepočíta sa po dopísaní (alebo F9)`);return}
  status(`Zmeny: ${n} · prepočet o chvíľu… (F9 hneď)`);tmr=setTimeout(recalc,1600)}
function pendUi(){const b=$('#xlc-calc');if(!b)return;const n=X?Object.keys(X.pend).length:0;b.textContent=n?`Prepočítať (${n})`:'Prepočítať';b.classList.toggle('x-hot',!!n)}
async function recalc(){
  clearTimeout(tmr);if(!X||!Object.keys(X.pend).length)return;
  if(X.busy){X.again=true;return}
  X.busy=true;const T0=performance.now();const P=X.pend;X.pend={};
  try{
    status('Prepočítavam v Exceli…',false,true);
    const sid=await ses();X.sesP=null;
    const H={'workbook-session-id':sid};
    const reqs=Object.entries(P).map(([n,v])=>{const f=allFields().find(x=>x.n===n)||{};
      if(v===''||v==null)return {method:'POST',url:rel(nmU(X.file.id,n))+'/clear',headers:H,body:{applyTo:'Contents'}};
      let val=v;if(f.kind==='num'||(f.kind==='list'&&typeof v==='number')){const x=Number(String(v).replace(',','.'));if(!isNaN(x))val=x}
      return {method:'PATCH',url:rel(nmU(X.file.id,n)),headers:H,body:{values:[[val]]}}});
    const rs=await batch(reqs,true);
    const bad=rs.find(r=>!r||r.status>=300);if(bad)throw new Error('Zápis do Excelu zlyhal ('+(bad&&bad.status)+')');
    // ak sa zmenila krajina, mohla sa zmeniť ponuka oblastí
    await readRes(sid);
    await G(`/me/drive/items/${X.file.id}/workbook/closeSession`,{method:'POST',headers:H});
    renderSide();pendUi();
    await refreshPdf(T0);
  }catch(e){console.error(e);Object.assign(X.pend,P);status('Chyba: '+e.message,true)}
  X.busy=false;if(X&&X.again){X.again=false;recalc()}
}

// ---------- PDF ----------
let pdfjs=null;
async function lib(){if(pdfjs)return pdfjs;pdfjs=await import(location.origin+'/vendor/pdfjs/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc=location.origin+'/vendor/pdfjs/pdf.worker.min.mjs';return pdfjs}
async function refreshPdf(T0){
  T0=T0||performance.now();status('Pripravujem tlač z Excelu…',false,true);
  let b=null;for(let a=0;a<6&&!b;a++){if(a)await new Promise(r=>setTimeout(r,2000));const r=await G(`/me/drive/items/${X.file.id}/content?format=pdf`);if(r.ok)b=await r.blob()}
  if(!b)throw new Error('OneDrive nevytvoril PDF');
  await showPdf(b);pdfCacheSet(X.file.id,b);
  status(`Tlač z Excelu je aktuálna · ${((performance.now()-T0)/1000).toFixed(1)} s`);
}
async function showPdf(b){
  if(X.act){X.deferPdf=b;return}
  X.pdfBlob=b;const L=await lib();const doc=await L.getDocument({data:await b.arrayBuffer()}).promise;
  const host=$('#xlc-pages');const keep=host.scrollTop;const frag=document.createDocumentFragment();const pages=[];
  for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i);const vp=pg.getViewport({scale:1});const dpr=Math.min(2.5,(window.devicePixelRatio||1)*1.6);
    const cv=document.createElement('canvas');const v2=pg.getViewport({scale:dpr*(Math.min(860,host.clientWidth-40)/vp.width)});cv.width=v2.width;cv.height=v2.height;
    await pg.render({canvasContext:cv.getContext('2d'),viewport:v2}).promise;
    const tc=await pg.getTextContent();
    const wrap=document.createElement('div');wrap.className='x-pg';wrap.id='xlc-p'+i;wrap.appendChild(cv);const ov=document.createElement('div');ov.className='x-ov';wrap.appendChild(ov);frag.appendChild(wrap);
    pages.push({i,vp,items:tc.items.filter(t=>t.str&&t.str.trim()),ov})}
  host.innerHTML='';host.appendChild(frag);host.scrollTop=keep;X.pages=pages;layout();overlay();thumbs();
}
// posledná tlač každého súboru sa pamätá v prehliadači (eTag = verzia súboru), otvorenie je potom okamžité
const IDBX={p:null,db(){return this.p||(this.p=new Promise((ok,er)=>{const r=indexedDB.open('lns_xlc',1);r.onupgradeneeded=()=>r.result.createObjectStore('pdf');r.onsuccess=()=>ok(r.result);r.onerror=()=>er(r.error)}))},
  async get(k){const d=await this.db();return new Promise(ok=>{const q=d.transaction('pdf').objectStore('pdf').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})},
  async set(k,v){const d=await this.db();d.transaction('pdf','readwrite').objectStore('pdf').put(v,k)}};
async function etag(id){const r=await G(`/me/drive/items/${id}?$select=eTag`);return r.ok?(await r.json()).eTag:null}
async function pdfCache(key,id){try{const [c,e]=await Promise.all([IDBX.get(key),etag(id||key)]);return c&&e&&c.etag===e?c:null}catch(x){return null}}
async function pdfCacheSet(key,blob,id){try{const e=await etag(id||key);if(e)await IDBX.set(key,{etag:e,blob})}catch(x){}}
// poloha vstupných buniek: riadok podľa textu popisu v PDF, stĺpce podľa šírok stĺpcov Excelu
function layout(){
  const M=X.man,cols=Object.keys(M.cols),cum={};let acc=0;cols.forEach(c=>{cum[c]=acc;acc+=M.cols[c]});cum._end=acc;
  const next=c=>{const i=cols.indexOf(c);return i+1<cols.length?cum[cols[i+1]]:cum._end};
  X.cells=[];
  for(const P of X.pages){
    const tL=P.items.find(t=>t.str.trim().startsWith(M.title.slice(0,8))),tR=P.items.find(t=>t.str.trim().endsWith(M.anchorRText.slice(-8)));if(!tL||!tR)continue;
    // riadky textu (položky s rovnakou základnou čiarou), aby popis rozdelený na viac kúskov stále sedel
    const L={};P.items.forEach(t=>{const k=Math.round(t.transform[5]*2)/2;(L[k]=L[k]||[]).push(t)});
    const lines=Object.values(L).map(a=>{a.sort((x,y)=>x.transform[4]-y.transform[4]);return {t:a[0],s:a.map(x=>x.str).join('').replace(/\s+/g,'')}});
    const xL=tL.transform[4],xR=tR.transform[4]+tR.width;const s=(xR-xL)/(next(M.anchorR)-cum[M.anchorL]);const x0=xL-cum[M.anchorL]*s;
    for(const f of M.inputs){if(X.cells.some(c=>c.f.n===f.n))continue;
      const key=f.label.replace(/\s+/g,'');const ln=lines.find(l=>l.s.startsWith(key));if(!ln)continue;const lab=ln.t;
      const fs=Math.hypot(lab.transform[0],lab.transform[1]);const yc=lab.transform[5]+fs*0.32;const h=20*s;
      const xa=x0+cum[f.c0]*s,xb=x0+next(f.c1)*s;
      X.cells.push({f,p:P,l:xa/P.vp.width*100,w:(xb-xa)/P.vp.width*100,t:(P.vp.height-(yc+h/2))/P.vp.height*100,h:h/P.vp.height*100})}}
}
function fmtShow(f,v){if(v===''||v==null)return '';if(f.kind==='num'){const x=Number(v);if(isNaN(x))return String(v);const d=(String(f.fmt||'').match(/0\.(0+)/)||['',''])[1].length;return x.toFixed(d)}return String(v)}
function opts(f){let o=f.opts||[];if(f.n==='oblast'&&X.vals.krajina!=='Česko')o=o.filter(x=>x!=='V');return o}
function edDone(){if(X.deferPdf&&!X.act){const b=X.deferPdf;X.deferPdf=null;showPdf(b)}schedule()}
function overlay(){
  if(!X||!X.cells)return;if(X.mode==='excel'){X.pages.forEach(P=>P.ov.innerHTML='');return}X.pages.forEach(P=>P.ov.innerHTML='');
  for(const c of X.cells){const f=c.f,pos=`left:${c.l}%;top:${c.t}%;width:${c.w}%;height:${c.h}%`;const pend=f.n in X.pend,empty=X.vals[f.n]===''||X.vals[f.n]==null;
    let h;
    if(X.act===f.n){
      if(f.kind==='list')h=`<select class="x-ed" style="${pos}" data-n="${f.n}">${empty?'<option value=""></option>':''}${opts(f).map(o=>`<option${String(o)===String(X.vals[f.n])?' selected':''}>${esc(o)}</option>`).join('')}</select>`;
      else h=`<input class="x-ed" style="${pos}" data-n="${f.n}" value="${esc(fmtShow(f,X.vals[f.n]))}" inputmode="decimal">`;
    }else h=`<button class="x-cell${pend?' x-pend':''}${empty&&f.req?' x-miss':''}" style="${pos}" data-n="${f.n}" title="${esc(f.label)}">${pend?`<span>${esc(fmtShow(f,X.vals[f.n]))}</span>`:''}</button>`;
    c.p.ov.insertAdjacentHTML('beforeend',h)}
  X.commitCur=null;
  document.querySelectorAll('#xlc .x-cell').forEach(b=>b.onmousedown=ev=>{ev.preventDefault();warm();if(X.commitCur)X.commitCur(true);X.act=b.dataset.n;overlay();const e=document.querySelector('#xlc .x-ed');if(e){e.focus();if(e.select)e.select()}});
  const e=document.querySelector('#xlc .x-ed');if(e){const n=e.dataset.n,f=X.man.inputs.find(x=>x.n===n);
    const commit=(stay)=>{if(X.act!==n)return;X.act=null;let v=e.value.trim();if(f.kind==='num'&&v!==''){const x=Number(v.replace(',','.'));if(isNaN(x)){toast('Zadaj číslo');overlay();return}v=x}
      if(String(v)!==String(X.vals[n]??'')){X.pend[n]=v;X.vals[n]=v;renderSide()}
      if(!stay){overlay();edDone()}};
    X.commitCur=commit;
    if(e.tagName==='SELECT')e.onchange=()=>commit();e.onblur=()=>setTimeout(()=>{if(X&&X.act===n)commit()},0);
    e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key==='Tab'){ev.preventDefault();commit(true);nextCell(n,ev.key==='Tab'&&ev.shiftKey)}else if(ev.key==='Escape'){X.act=null;overlay();edDone()}else if(ev.key==='F9'){ev.preventDefault();commit();recalc()}}}
}
function nextCell(n,back){const i=X.cells.findIndex(c=>c.f.n===n);const c=X.cells[i+(back?-1:1)];if(!c){overlay();edDone();return}X.act=c.f.n;overlay();const e=document.querySelector('#xlc .x-ed');if(e){e.focus();if(e.select)e.select();e.scrollIntoView({block:'nearest'})}}
function thumbs(){const t=$('#xlc-th');if(!t)return;t.innerHTML='';X.pages.forEach(P=>{const src=P.ov.previousSibling;const c=document.createElement('canvas');c.width=96;c.height=Math.round(96*src.height/src.width);c.getContext('2d').drawImage(src,0,0,c.width,c.height);
  const a=document.createElement('button');a.appendChild(c);a.insertAdjacentHTML('beforeend',`<span>${P.i}</span>`);a.onclick=()=>$('#xlc-p'+P.i).scrollIntoView({behavior:'smooth',block:'start'});t.appendChild(a)})}

// ---------- vzhľad ----------
function shell(msg){
  const M=X.man;const d=$('#xlc');
  d.innerHTML=`<header><button class="x-bk" id="xlc-back">‹ Výpočty</button><span class="x-tt">${esc(M?M.short:'Výpočet')}<small>${esc(M?M.norm:'')}</small></span><span class="x-st" id="xlc-st">${esc(msg||'')}</span><span class="x-sp"></span>
    <button class="x-hb x-xl" id="xlc-xl">Otvoriť v Exceli</button><button class="x-hb" id="xlc-ref">Obnoviť tlač</button><button class="x-hb" id="xlc-new">+ Nový výpočet</button><button class="x-hb" id="xlc-open">Otvoriť PDF</button><button class="x-hb" id="xlc-save">Uložiť do zákazky</button><button class="x-hb x-pr" id="xlc-dl">Stiahnuť PDF</button></header>
   <div class="x-bd"><nav id="xlc-th"></nav><div class="x-pages" id="xlc-pages"><div class="x-ph">Tlač z Excelu sa načítava…</div></div><aside id="xlc-side"></aside></div>`;
  $('#xlc-back').onclick=()=>close();
  $('#xlc-xl').onclick=()=>openXl();
  $('#xlc-ref').onclick=()=>sync(true);
  $('#xlc-new').onclick=async()=>{if(!X||X.busy)return;
    if(!await ask('Nový výpočet','Otvorí sa prázdny výpočet zo šablóny. Rozpracovaný výpočet ostane uložený v OneDrive – v priečinku rozpracovaných výpočtov.','Začať nový výpočet'))return;
    X.proj=null;X.calcIdx=null;
    const w=window.open('about:blank','_blank');   // okno treba otvoriť hneď pri kliknutí, inak ho prehliadač zablokuje
    try{if(w)w.document.write('<p style="font:16px system-ui;padding:40px">Pripravujem nový výpočet v Exceli…</p>');clearTimeout(tmr);X.pend={};status('Vytváram nový výpočet…',false,true);defaults();renderSide();const f=await newFile();X.file={id:f.id,path:f.path,name:f.name,webUrl:f.webUrl};X.etag=null;renderSide();
      if(w)w.location=f.webUrl;await X.tplShown;status('Nový výpočet je otvorený v Exceli – po vyplnení sa sem vráť')}catch(e){if(w)w.close();status('Chyba: '+e.message,true)}};
  $('#xlc-dl').onclick=()=>{if(!X||!X.pdfBlob)return;const a=document.createElement('a');a.href=URL.createObjectURL(X.pdfBlob);a.download=pdfName();a.click()};
  $('#xlc-open').onclick=()=>{if(!X||!X.pdfBlob)return;window.open(URL.createObjectURL(X.pdfBlob),'_blank')};
  $('#xlc-save').onclick=saveDlg;
}
// potvrdzovacie okno v štýle appky (namiesto confirm prehliadača)
function ask(title,text,ok,cancel){return new Promise(res=>{const d=document.createElement('div');d.className='x-dlg';
  d.innerHTML=`<div class="x-box" role="dialog" aria-modal="true"><b class="x-dt">${esc(title)}</b><p class="x-dp">${esc(text)}</p><div class="x-row"><button class="x-hb" data-r="0">${esc(cancel||'Zrušiť')}</button><button class="x-hb x-pr" data-r="1">${esc(ok||'OK')}</button></div></div>`;
  const done=v=>{d.remove();removeEventListener('keydown',key,true);res(v)};const key=e=>{if(e.key==='Escape'){e.stopPropagation();done(false)}else if(e.key==='Enter'){e.preventDefault();done(true)}};
  d.onclick=e=>{if(e.target===d)done(false);const b=e.target.closest('[data-r]');if(b)done(b.dataset.r==='1')};addEventListener('keydown',key,true);
  $('#xlc').appendChild(d);d.querySelector('.x-pr').focus()})}
// ---------- režim Excel: vypĺňa sa v Exceli, appka robí tlač, kontrolu a uloženie ----------
function openXl(){if(!X||!X.file||!X.file.webUrl)return;window.open(X.file.webUrl,'_blank');status('Výpočet je otvorený v Exceli – po vyplnení sa sem vráť, tlač sa obnoví sama')}
let syncing=false;
async function sync(force){
  if(!X||!X.file||syncing)return;syncing=true;
  try{const e=await etag(X.file.id);
    if(force||!X.etag||e!==X.etag){status('Načítavam zmeny z Excelu…',false,true);const T0=performance.now();X.etag=e;
      await Promise.all([readAll().then(()=>renderSide()),refreshPdf(T0)])}
  }catch(er){console.error(er);status('Chyba: '+er.message,true)}
  syncing=false}
function onBack(){if(document.visibilityState!=='visible'||!X||X.mode!=='excel')return;sync();setTimeout(()=>sync(),5000)}   // Excel ukladá s malým oneskorením
document.addEventListener('visibilitychange',onBack);addEventListener('focus',onBack);
function pdfName(){const v=X.vals;return `${X.man.short} ${[v.cislo,v.objekt].filter(Boolean).join(' ')||stamp()}.pdf`.replace(/[\\/:*?"<>|]/g,'-')}
function status(t,err,spin){const s=$('#xlc-st');if(s){s.textContent=t;s.className='x-st'+(err?' x-err':'')+(spin?' x-spin':'')}}
function renderSide(){
  const s=$('#xlc-side');if(!s||!X.man)return;const M=X.man,V=X.vals,R=X.res;
  const req=M.req.map(q=>({d:q.desc,ok:!(V[q.n]===''||V[q.n]==null)}));const okN=req.filter(x=>x.ok).length;
  const z2=Number(V.h)>15;
  s.innerHTML=`
  <section><div class="x-sh"><b>Kontrola zadania</b><span class="${okN===req.length?'x-good':'x-bad'}">${okN} z ${req.length}</span></div>
    <div class="x-bar"><i style="width:${req.length?okN/req.length*100:0}%" class="${okN===req.length?'x-g':''}"></i></div>
    ${req.filter(x=>!x.ok).map(x=>`<div class="x-ck"><i></i>${esc(x.d)}</div>`).join('')||'<div class="x-dim">Všetky povinné údaje sú vyplnené.</div>'}
  </section>
  <section><div class="x-sh"><b>Výsledok</b><span class="${R[M.status.ok]==='Vyhovuje'?'x-good':R[M.status.ok]==='Nevyhovuje'?'x-bad':'x-dim'}">${esc(R[M.status.ok]||'–')}</span></div>
    <table class="x-zt"><tr><th>Oblasť</th><th>n</th><th>η</th><th>Ručná voľba</th></tr>
    ${M.zones.map(z=>{const off=z.cond&&!z2;const v=V[z.volba];return `<tr class="${off?'x-off':''}"><td><b>${z.z}</b></td><td>${off?'–':esc(R[z.auto]||'–')}</td><td class="${R[z.ok]==='Nevyhovuje'?'x-bad':''}">${off?'–':esc(R[z.eta]||'–')}</td>
      <td><select data-v="${z.volba}" ${off?'disabled':''}><option value="">auto</option>${M.volba_opts.map(o=>`<option${String(o)===String(v)?' selected':''}>${o}</option>`).join('')}</select></td></tr>`}).join('')}</table>
    <div class="x-dim">n v ks/m². Ručná voľba sa netlačí – len vyberie schému.</div>
  </section>
  <section><div class="x-sh"><b>Údaje do hlavičky</b><span class="x-dim">netlačia sa samostatne</span></div>
    ${M.header.map(f=>`<label><span>${esc(f.label)}</span>${f.opts?`<select data-h="${f.n}" class="${f.req&&!V[f.n]?'x-miss':''}"><option value=""></option>${f.opts.map(o=>`<option${o===V[f.n]?' selected':''}>${esc(o)}</option>`).join('')}</select>`:`<input data-h="${f.n}" value="${esc(V[f.n]??'')}" class="${f.req&&!V[f.n]?'x-miss':''}">`}</label>`).join('')}
  </section>
  <section class="x-ft"><div class="x-dim">Súbor: ${esc(X.file?X.file.path||X.file.name:'')}</div><div class="x-dim">${X.mode==='excel'?'Údaje sa zadávajú v Exceli (Otvoriť v Exceli). Keď sa sem vrátiš, tlač, kontrola aj výsledky sa obnovia samy.':'Sivé polia v tlači sa dajú meniť – klikni do nich. Všetko ostatné počíta tvoj Excel.'}</div></section>`;
  if(X.mode==='excel'){s.querySelectorAll('select,input').forEach(e=>e.disabled=true);return}
  s.querySelectorAll('select,input').forEach(e=>e.addEventListener('focus',warm));
  s.querySelectorAll('[data-v]').forEach(e=>e.onchange=()=>setVal(e.dataset.v,e.value===''?'':Number(e.value)));
  s.querySelectorAll('[data-h]').forEach(e=>{const n=e.dataset.h;const go=()=>{const v=e.value.trim();if(v!==String(V[n]??''))setVal(n,v)};if(e.tagName==='SELECT')e.onchange=go;else{e.onchange=go;e.onkeydown=ev=>{if(ev.key==='Enter')e.blur()}}});
}
async function saveDlg(){
  if(!X||!X.pdfBlob)return;if(Object.keys(X.pend).length||X.busy){toast('Počkaj na dokončenie prepočtu');return}
  const ps=(typeof pList==='function'?pList():[]).filter(p=>!['zamietnuta','fakturovana'].includes(p.status)).sort((a,b)=>String(b.no).localeCompare(String(a.no)));
  const d=document.createElement('div');d.className='x-dlg';
  d.innerHTML=`<div class="x-box"><b>Uložiť do zákazky</b><select id="xlc-pj">${ps.map(p=>`<option value="${p.id}"${p.id===X.proj?' selected':''}>${esc(p.no)} – ${esc(p.name||p.place||p.client||'')}</option>`).join('')}</select>
    <label><span>Názov výpočtu</span><input id="xlc-nm" value="${esc(X.vals.objekt||X.man.short)}"></label>
    <div class="x-dim">Do priečinka zákazky (${esc(typeof P_CALC!=='undefined'?P_CALC:'Výpočty')}) sa uloží PDF aj Excel súbor výpočtu.</div>
    <div class="x-row"><button class="x-hb" id="xlc-cn">Zrušiť</button><button class="x-hb x-pr" id="xlc-ok">Uložiť</button></div></div>`;
  $('#xlc').appendChild(d);$('#xlc-cn').onclick=()=>d.remove();
  $('#xlc-ok').onclick=async()=>{const id=$('#xlc-pj').value,nm=$('#xlc-nm').value.trim()||X.man.short;if(!id)return;$('#xlc-ok').disabled=true;
    try{const P={...S.items[id],id};await pMakeFolders(id,true);const dir=pFolder(P)+'/'+P_CALC;await AUTH.mkdir(dir);
      const base=`${P.no}_${X.man.short}_${pSafe(nm)}_${today()}`.replace(/[–—]/g,'-').replace(/ /g,'_');
      const r=await AUTH.putFile(`${dir}/${base}.pdf`,X.pdfBlob,'application/pdf');
      const xb=await (await G(`/me/drive/items/${X.file.id}/content`)).blob();await AUTH.putFile(`${dir}/${base}.xlsx`,xb,XLSX);
      const o={...S.items[id]};const us=X.man.zones.filter(z=>!z.cond||Number(X.vals.h)>15).map(z=>parseFloat(String(X.res[z.eta]||'').replace(',','.'))/100).filter(x=>!isNaN(x));const ent={mod:X.T.mod,u:us.length?Math.max(...us):0,name:nm,date:today(),url:r&&r.webUrl||'',file:base+'.pdf',xlsx:`${dir}/${base}.xlsx`,res:X.res[X.man.status.ok]||''};
      o.calcs=[...(o.calcs||[])];if(X.proj===id&&X.calcIdx!=null&&o.calcs[X.calcIdx]&&o.calcs[X.calcIdx].mod===X.T.mod)o.calcs[X.calcIdx]=ent;else o.calcs.push(ent);
      await save(id,o);d.remove();toast('Výpočet je uložený v zákazke '+P.no)}
    catch(e){console.error(e);toast('Uloženie zlyhalo: '+e.message);$('#xlc-ok').disabled=false}};
}
function css(){if($('#xlc-css'))return;const s=document.createElement('style');s.id='xlc-css';s.textContent=`
#xlc{position:fixed;inset:0;z-index:900;background:#D9D9D6;color:#1C1D1F;font:14px/1.4 Geist,system-ui,sans-serif;font-variant-numeric:tabular-nums;display:flex;flex-direction:column}
#xlc header{display:flex;align-items:center;gap:10px 14px;padding:8px 18px;background:#1C1D1F;color:#fff;flex-wrap:wrap}
#xlc .x-bk{background:none;border:0;color:#A9AAAE;font:inherit;cursor:pointer;padding:6px 4px}#xlc .x-bk:hover{color:#fff}
#xlc .x-tt{font-weight:600;font-size:15px}#xlc .x-tt small{font-weight:400;color:#8E8F94;margin-left:10px;font-size:12px}
#xlc .x-st{font-size:12.5px;color:#A9AAAE}#xlc .x-st.x-err{color:#FF8A7A}#xlc .x-st.x-spin:before{content:'';display:inline-block;width:9px;height:9px;margin-right:7px;border:2px solid #6A6B70;border-top-color:#fff;border-radius:50%;animation:xlcs .8s linear infinite;vertical-align:-1px}
@keyframes xlcs{to{transform:rotate(360deg)}}
#xlc .x-sp{flex:1}#xlc .x-hb{height:32px;padding:0 13px;border:1px solid #4A4B50;border-radius:5px;background:transparent;color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
#xlc .x-hb:hover{border-color:#8E8F94}#xlc .x-hb.x-xl{background:#1D6F42;border-color:#1D6F42}#xlc .x-hb.x-xl:hover{background:#185C37}#xlc section select:disabled,#xlc section input:disabled{color:#1C1D1F;opacity:1;cursor:default}#xlc .x-hb.x-hot{border-color:#E8B400;color:#FFE27A}#xlc .x-hb.x-pr{background:#C0392B;border-color:#C0392B}#xlc .x-hb[disabled]{opacity:.5}
#xlc .x-bd{flex:1;display:flex;min-height:0}
#xlc nav{flex:0 0 116px;overflow:auto;padding:18px 10px;display:flex;flex-direction:column;gap:12px;align-items:center}
#xlc nav button{border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;font:12px Geist,sans-serif;color:#4A4B50}
#xlc nav canvas{box-shadow:0 1px 3px rgba(0,0,0,.25);background:#fff}
#xlc .x-pages{flex:1;overflow:auto;padding:18px 20px 40px;display:flex;flex-direction:column;align-items:center;gap:20px}
#xlc .x-ph{margin-top:80px;color:#6A6B70}
#xlc .x-pg{position:relative;width:min(860px,100%);background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.18)}#xlc .x-pg canvas{width:100%;display:block}
#xlc .x-ov{position:absolute;inset:0}
#xlc .x-cell{all:unset;position:absolute;box-sizing:border-box;cursor:text;outline:1px dashed rgba(192,57,43,.45);outline-offset:-1px}
#xlc .x-cell:hover{outline:2px solid #C0392B;background:rgba(192,57,43,.05)}
#xlc .x-cell.x-miss{outline:1.5px solid rgba(192,57,43,.8)}
#xlc .x-cell.x-pend{background:#FFF3C4;color:#1C1D1F;font-family:Geist,sans-serif;outline:1px solid #D9A400;display:flex;align-items:center;padding:0 6px;font-weight:700;font-size:12.5px;overflow:hidden;white-space:nowrap}
#xlc .x-ed{all:unset;position:absolute;box-sizing:border-box;border:2px solid #C0392B;background:#fff;font:700 13px Geist,sans-serif;padding:0 6px;box-shadow:0 2px 6px rgba(0,0,0,.2);z-index:2;min-height:22px;border-radius:0;color:#1C1D1F}#xlc select.x-ed{appearance:auto;cursor:pointer}
#xlc aside{flex:0 0 320px;overflow:auto;padding:18px 18px 30px 0;display:flex;flex-direction:column;gap:14px}
#xlc section{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.12);padding:14px 16px;display:flex;flex-direction:column;gap:7px;font-size:13px}
#xlc .x-sh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}#xlc .x-sh b{font-size:13.5px}
#xlc .x-good{color:#2F6B22;font-weight:600}#xlc .x-bad{color:#C0392B;font-weight:600}#xlc .x-dim{color:#6A6B70;font-size:12px}
#xlc .x-bar{height:5px;background:#EDEDEA}#xlc .x-bar i{display:block;height:5px;background:#C0392B}#xlc .x-bar i.x-g{background:#2F6B22}
#xlc .x-ck{display:flex;align-items:center;gap:8px;padding:2px 0;border-bottom:1px solid #F0F0ED}#xlc .x-ck i{width:7px;height:7px;border-radius:50%;background:#C0392B}
#xlc .x-zt{width:100%;border-collapse:collapse}#xlc .x-zt th{font-weight:500;color:#6A6B70;font-size:12px;text-align:left;padding:2px 4px}#xlc .x-zt td{padding:3px 4px;border-top:1px solid #F0F0ED}
#xlc .x-zt tr.x-off td{color:#A9AAAE}#xlc .x-zt select{width:72px}
#xlc label{display:flex;align-items:center;gap:8px}#xlc label span{flex:0 0 112px;color:#404040;font-style:italic}
#xlc section input,#xlc section select{flex:1;min-width:0;height:26px;border:0;background:#F2F2F2;padding:0 6px;font:inherit;box-sizing:border-box}
#xlc section .x-miss{background:#FBEFF3}#xlc section input:focus,#xlc section select:focus{outline:2px solid #C0392B;outline-offset:-1px}
#xlc .x-ft{background:transparent;box-shadow:none;padding:0 4px}
.x-dlg .x-hb{height:32px;padding:0 13px;border:1px solid #C9CDD2;border-radius:5px;background:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer}.x-dlg .x-hb.x-pr{background:#C0392B;border-color:#C0392B;color:#fff}.x-dlg .x-hb[disabled]{opacity:.6}
#xlcd.x-dlg{position:fixed;z-index:950;font:14px/1.4 Geist,system-ui,sans-serif;color:#1C1D1F}#xlcd .x-box{width:min(480px,94vw)}#xlcd label{display:flex;align-items:center;gap:10px}#xlcd label span{flex:0 0 70px;color:#404040}#xlcd select,#xlcd input{flex:1;min-width:0;height:34px;border:1px solid #C9CDD2;padding:0 8px;font:inherit;box-sizing:border-box}
#xlcd .x-seg{display:flex;border:1px solid #C9CDD2}#xlcd .x-seg button{flex:1;border:0;background:#fff;padding:8px;font:inherit;cursor:pointer;color:#404040}#xlcd .x-seg button.on{background:#1D6F42;color:#fff;font-weight:600}
#xlcd .x-rec{border-top:1px solid #E6E6E6;padding-top:10px;display:flex;flex-direction:column;gap:2px}#xlcd .x-rec button{all:unset;cursor:pointer;display:flex;justify-content:space-between;gap:10px;padding:6px 4px;font-size:13px}#xlcd .x-rec button:hover{background:#F2F2F2}#xlcd .x-rec span{color:#6A6B70}
.x-dlg{position:absolute;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;z-index:5}
.x-dlg .x-box{background:#fff;padding:22px 24px 18px;border-top:3px solid #C0392B;width:min(440px,92vw);display:flex;flex-direction:column;gap:12px;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.x-dlg select,.x-dlg input{height:32px;border:1px solid #C9CDD2;padding:0 8px;font:inherit;flex:1}
.x-dt{font-size:16px}.x-dp{margin:0;color:#404040;line-height:1.5}.x-dlg .x-row{margin-top:4px;display:flex;justify-content:flex-end;gap:8px}.x-dlg .x-hb{color:#1C1D1F;border-color:#C9CDD2}.x-dlg .x-hb.x-pr{color:#fff}
@media(max-width:1100px){#xlc nav{display:none}}
@media(max-width:820px){#xlc .x-bd{flex-direction:column;overflow:auto}#xlc .x-pages{overflow:visible}#xlc aside{flex:none;padding:0 14px 30px}}`;document.head.appendChild(s)}

// ================= Excel ako editor: appka vytvorí súbor, otvorí ho v Exceli a z uloženého súboru robí PDF =================
const where=()=>'web';
// Excel na ploche potrebuje priamu adresu súboru (webDavUrl), nie odkaz na Excel pre web
function launch(webUrl,w,dav){if(where()==='desk'){if(w)w.close();if(dav)location.href='ms-excel:ofe|u|'+dav;else toast('Chýba adresa súboru pre Excel na ploche')}else if(w)w.location=webUrl;else window.open(webUrl,'_blank')}
async function urls(id){const r=await G(`/me/drive/items/${id}?$select=id,webUrl,webDavUrl`);return r.ok?r.json():{}}
function preWin(msg){if(where()==='desk')return null;const w=window.open('about:blank','_blank');try{w.document.write(`<title>LNStatik</title><p style="font:16px system-ui;padding:40px;color:#444">${msg}</p>`)}catch(e){}return w}
function modal(html){css();const d=document.createElement('div');d.className='x-dlg';d.id='xlcd';d.innerHTML=`<div class="x-box">${html}</div>`;document.body.appendChild(d);
  const key=e=>{if(e.key==='Escape')close2()};function close2(){d.remove();removeEventListener('keydown',key)}addEventListener('keydown',key);d.onclick=e=>{if(e.target===d)close2()};d.close2=close2;return d}
function projs(){return (typeof pList==='function'?pList():[]).filter(p=>!['zamietnuta','fakturovana'].includes(p.status)).sort((a,b)=>String(b.no).localeCompare(String(a.no)))}
function start(tid){
  if(tid&&typeof tid==='object'){TPLS[tid.mod.slice(3)]=tid;tid=tid.mod.slice(3)}
  const T=TPLS[tid];if(!T){toast('Neznámy výpočet');return}
  if(!(window.S&&S.calcProj&&S.items[S.calcProj])){quick(T);return}
  const ps=projs();
  const pre=window.S&&S.calcProj&&S.items[S.calcProj]?S.calcProj:'';
  const d=modal(`<b class="x-dt">${esc(T.short)}</b>
    <label><span>Projekt</span><select id="xs-pj">${pre?'':'<option value="" disabled selected>vyber zákazku alebo CP</option>'}<option value="__none">Bez projektu – len rozpracovaný výpočet</option>${ps.map(p=>`<option value="${p.id}"${p.id===pre?' selected':''}>${esc(p.no)} – ${esc(p.title||p.place||p.client||'')}</option>`).join('')}</select></label>
    <p class="x-dp" id="xs-nm"></p>
    <div class="x-row"><button class="x-hb" id="xs-cn">Zrušiť</button><button class="x-hb x-pr" id="xs-ok">Vytvoriť výpočet</button></div>`);
  const sel=d.querySelector('#xs-pj');
  const nameFor=pid=>{const P=S.items[pid];if(!P)return null;const n=(P.calcs||[]).filter(c=>c.mod===T.mod).length;return `${P.no}_${T.short}${n?'_'+(n+1):''}`};
  const upd=()=>{if(sel.value==='__none'){d.querySelector('#xs-nm').innerHTML=`Vytvorí sa <b>${esc(T.short)} ${esc(stamp())}.xlsx</b> v priečinku Rozpracované výpočty a otvorí sa v Exceli. Neuloží sa k žiadnemu projektu.`;return}const n=nameFor(sel.value);d.querySelector('#xs-nm').innerHTML=n?`Vytvorí sa <b>${esc(n)}.xlsx</b> v priečinku projektu na výpočty a otvorí sa v Exceli.`:'Výpočet sa uloží do vybraného projektu.'};sel.onchange=upd;upd();
  
  d.querySelector('#xs-cn').onclick=()=>d.close2();
  d.querySelector('#xs-ok').onclick=async()=>{const pid=sel.value;if(!pid){toast('Vyber projekt');sel.focus();return}
    const w=preWin('Pripravujem nový výpočet v Exceli…');const btn=d.querySelector('#xs-ok');btn.disabled=true;btn.textContent='Vytváram…';
    try{const t=await AUTH.item(T.file);if(!t)throw new Error('Šablóna sa nenašla: '+T.file);
      const blob=await (await G(`/me/drive/items/${t.id}/content`)).blob();
      if(pid==='__none'){await AUTH.mkdir(WORK);const path=`${WORK}/${(T.short+' '+stamp()).replace(/[\\/:*?"<>|]/g,'-')}.xlsx`;let f=await AUTH.putFile(path,blob,XLSX);if(!f||!f.id){f=await AUTH.item(path)}const U=await urls(f.id);d.close2();launch(U.webUrl||f.webUrl,w,U.webDavUrl);toast('Výpočet je v Rozpracovaných výpočtoch');return}
      const P={...S.items[pid],id:pid};if(!P.tpl)await pMakeFolders(pid,true);const dir=pCalcDir(P);await AUTH.mkdir(dir);
      const base=nameFor(pid).replace(/[\\\\/:*?"<>|]/g,'-');const path=`${dir}/${base}.xlsx`;
      let f=await AUTH.putFile(path,blob,XLSX);if(!f||!f.id){f=await AUTH.item(path)}const U=await urls(f.id);f.webUrl=U.webUrl||f.webUrl;f.dav=U.webDavUrl;
      const o={...S.items[pid]};o.calcs=[...(o.calcs||[]),{mod:T.mod,name:base.replace(/_/g,' '),date:today(),xlsx:path,web:f.webUrl,dav:f.dav,url:'',file:'',u:0,res:''}];await save(pid,o);
      d.close2();launch(f.webUrl,w,f.dav);toast(`Výpočet je v projekte ${P.no}. PDF urobíš v projekte tlačidlom Tlač PDF.`)}
    catch(e){console.error(e);if(w)w.close();btn.disabled=false;btn.textContent='Vytvoriť výpočet';toast('Chyba: '+e.message)}};
}
// otvorenie výpočtu zo zákazky
async function openCalc(pid,i){const c=(S.items[pid].calcs||[])[i];if(!c)return;
  if(c.web&&c.dav){launch(c.web,null,c.dav);return}const w=preWin('Otváram výpočet v Exceli…');
  try{const f=await AUTH.item(c.xlsx);if(!f)throw new Error('Súbor sa nenašiel');const U=await urls(f.id);launch(U.webUrl||f.webUrl,w,U.webDavUrl);const o={...S.items[pid]};o.calcs=[...o.calcs];o.calcs[i]={...c,web:U.webUrl||f.webUrl,dav:U.webDavUrl};await save(pid,o)}
  catch(e){if(w)w.close();toast('Chyba: '+e.message)}}
// PDF zo súboru v zákazke = tlač Excelu; uloží sa vedľa xlsx a doplní sa výsledok
async function pdf(pid,i){const c=(S.items[pid].calcs||[])[i];if(!c||!c.xlsx)return;const tid=String(c.mod).slice(3),T=TPLS[tid];
  const w=window.open('about:blank','_blank');try{w.document.write('<title>LNStatik</title><p style="font:16px system-ui;padding:40px;color:#444">Pripravujem tlač z Excelu…</p>')}catch(e){}
  try{const f=await AUTH.item(c.xlsx);if(!f)throw new Error('Súbor výpočtu sa nenašiel');
    const r=await G(`/me/drive/items/${f.id}/content?format=pdf`);if(!r.ok)throw new Error('OneDrive nevytvoril PDF ('+r.status+')');const b=await r.blob();
    w.location=URL.createObjectURL(new Blob([b],{type:'application/pdf'}));
    const pp=c.xlsx.replace(/\.xlsx$/i,'.pdf');const up=await AUTH.putFile(pp,b,'application/pdf');
    let u=c.u||0,res=c.res||'';
    try{let m=lsGet('man_'+tid);if(!m){const mi=await AUTH.item(T.man);m=await (await G(`/me/drive/items/${mi.id}/content`)).json();lsSet('man_'+tid,m)}
      const names=[m.status.ok,'h',...m.zones.map(z=>z.eta)];const rs=await batch(names.map(n=>({url:rel(nmU(f.id,n))+'?$select=text,values'})));
      const v=rs.map(x=>x&&x.status===200?x.body:null);res=v[0]?v[0].text[0][0]:'';const h=v[1]?Number(v[1].values[0][0]):0;
      const us=m.zones.map((z,k)=>(!z.cond||h>15)&&v[2+k]?parseFloat(String(v[2+k].text[0][0]).replace(',','.'))/100:NaN).filter(x=>!isNaN(x));u=us.length?Math.max(...us):0}catch(e){console.warn(e)}
    const o={...S.items[pid]};o.calcs=[...o.calcs];o.calcs[i]={...c,url:up&&up.webUrl||c.url,file:pp.split('/').pop(),u,res,date:today()};await save(pid,o);toast('PDF je uložené v zákazke')}
  catch(e){console.error(e);try{w.close()}catch(x){}toast('Chyba: '+e.message)}}

// ---------- rýchly výpočet bez projektu: hneď sa otvorí, do projektu sa uloží neskôr ----------
async function quick(T){const w=preWin('Pripravujem výpočet v Exceli…');
  try{const t=await AUTH.item(T.file);if(!t)throw new Error('Šablóna sa nenašla: '+T.file);
    const blob=await (await G(`/me/drive/items/${t.id}/content`)).blob();await AUTH.mkdir(WORK);
    const path=`${WORK}/${(T.short+' '+stamp()).replace(/[\\/:*?"<>|]/g,'-')}.xlsx`;let f=await AUTH.putFile(path,blob,XLSX);if(!f||!f.id){f=await AUTH.item(path)}
    const U=await urls(f.id);const L=lsGet('wmods')||{};L[path.split('/').pop()]=T.mod;lsSet('wmods',L);launch(U.webUrl||f.webUrl,w,U.webDavUrl);
    toast('Výpočet je otvorený v Exceli. Do projektu ho uložíš vo Výpočtoch → Rozpracované.');setTimeout(()=>{if(typeof render==='function'&&window.S&&S.view==='panel')render()},1500)}
  catch(e){console.error(e);if(w)w.close();toast('Chyba: '+e.message)}}
async function works(){const L=await AUTH.listDir(WORK).catch(()=>null);return (L||[]).filter(f=>f.file&&/\.xlsx$/i.test(f.name)).sort((a,b)=>String(b.lastModifiedDateTime).localeCompare(String(a.lastModifiedDateTime)))}
async function openWork(name){const w=preWin('Otváram výpočet v Exceli…');try{const f=await AUTH.item(`${WORK}/${name}`);if(!f)throw new Error('Súbor sa nenašiel');const U=await urls(f.id);launch(U.webUrl||f.webUrl,w,U.webDavUrl)}catch(e){if(w)w.close();toast('Chyba: '+e.message)}}
function assign(name){const ps=projs();if(!ps.length){toast('Najprv založ projekt v Projektoch');return}
  const base=name.replace(/\.xlsx$/i,'').replace(/ \d{4}-\d{2}-\d{2} \d{2}-\d{2}$/,'');
  const d=modal(`<b class="x-dt">Uložiť výpočet do projektu</b><p class="x-dp">${esc(name)}</p>
    <label><span>Projekt</span><select id="xa-pj"><option value="" disabled selected>vyber zákazku alebo CP</option>${ps.map(p=>`<option value="${p.id}">${esc(p.no)} – ${esc(p.title||p.place||p.client||'')}</option>`).join('')}</select></label>
    <div class="x-row"><button class="x-hb" id="xa-cn">Zrušiť</button><button class="x-hb x-pr" id="xa-ok">Uložiť do projektu</button></div>`);
  d.querySelector('#xa-cn').onclick=()=>d.close2();
  d.querySelector('#xa-ok').onclick=async()=>{const pid=d.querySelector('#xa-pj').value;if(!pid){toast('Vyber projekt');return}const btn=d.querySelector('#xa-ok');btn.disabled=true;btn.textContent='Ukladám…';
    try{const src=await AUTH.item(`${WORK}/${name}`);if(!src)throw new Error('Súbor sa nenašiel');const blob=await (await G(`/me/drive/items/${src.id}/content`)).blob();
      const P={...S.items[pid],id:pid};if(!P.tpl)await pMakeFolders(pid,true);const dir=pCalcDir(P);await AUTH.mkdir(dir);
      const mod=(lsGet('wmods')||{})[name]||('xl_'+base.normalize('NFD').replace(/[^\w]+/g,'_').toLowerCase());
      const n=(P.calcs||[]).filter(c=>c.mod===mod).length;const fn=`${P.no}_${base}${n?'_'+(n+1):''}`.replace(/[\\/:*?"<>|]/g,'-');const path=`${dir}/${fn}.xlsx`;
      let f=await AUTH.putFile(path,blob,XLSX);if(!f||!f.id){f=await AUTH.item(path)}const U=await urls(f.id);
      const o={...S.items[pid]};o.calcs=[...(o.calcs||[]),{mod,name:fn.replace(/_/g,' '),date:today(),xlsx:path,web:U.webUrl||f.webUrl,dav:U.webDavUrl,url:'',file:'',u:0,res:''}];await save(pid,o);
      await G(`/me/drive/items/${src.id}`,{method:'DELETE'}).catch(()=>{});d.close2();toast(`Výpočet je uložený v projekte ${P.no}`);if(typeof render==='function')render()}
    catch(e){console.error(e);btn.disabled=false;btn.textContent='Uložiť do projektu';toast('Chyba: '+e.message)}}}
window.XLC={open,close,start,openCalc,pdf,mods:TPLS,works,openWork,assign};
addEventListener('keydown',e=>{if(e.key==='F9'&&X&&$('#xlc')){e.preventDefault();recalc()}});
// priamy odkaz: app.lnstatik.sk/#xl/etics
function check(){const m=location.hash.match(/^#xl\/(\w+)/);if(!m)return;if(!window.AUTH||!AUTH.ok||!AUTH.graph||!AUTH.fsOk||!AUTH.fsOk()){setTimeout(check,400);return}
  history.replaceState(null,'',location.pathname+'#vypocty');open(m[1])}
addEventListener('load',check);addEventListener('hashchange',check);
})();
