/* LNStatik – Know-how: Pomôcky a Wiki (stránky + literatúra z OneDrive s náhľadom A4) */
(function(){
const LIT='2_Design/TECTUM';
const srv=()=>!!(window.AUTH&&AUTH.srv);
const canKh=()=>!srv()||AUTH.can('kh.edit');
const strip=(h,res)=>canKh()?h:res.reduce((x,re)=>x.replace(re,''),h);

// ---------- Pomôcky: bez práva sa skryjú tlačidlá úprav ----------
const _th=window.vTahaky;
window.vTahaky=function(){return strip(_th(),[/<button[^>]*onclick="thEdit\([^"]*\)"[^>]*>[\s\S]*?<\/button>/g])};

// ---------- Wiki: karty Stránky / Literatúra ----------
const _wk=window.vWiki;
window.vWikiX=function(){const T=S.wTab||'pages';
  const tabs=`<div class="seg kwt">${[['pages','Stránky'],['lit','Literatúra']].map(([k,n])=>`<button class="${T===k?'on':''}" onclick="S.wTab='${k}';render()">${n}</button>`).join('')}</div>`;
  if(T==='lit')return vLit(tabs);
  let h=_wk();h=h.replace('<p class="lead">Súkromné poznámky a know-how.</p>','<p class="lead">Firemné know-how, postupy a odborná literatúra.</p>'+tabs);
  return strip(h,[/<button class="btn p" onclick="S\.wikiEdit='new';render\(\)">Nová stránka<\/button>/g,/<button class="btn" onclick="S\.wikiEdit='[^']*';render\(\)">Upraviť<\/button>/g])};

// ---------- literatúra ----------
let LS=null,lsErr='',CUR=null,DOC=null,BLOB=null,ZOOM=1;
const fmtSize=b=>!b?'':b>1048576?(b/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(b/1024))+' kB';
const ext=n=>(String(n).match(/\.([a-z0-9]+)$/i)||[])[1]?.toLowerCase()||'';
async function load(){LS='load';lsErr='';render();
  try{let it=await AUTH.listDir(LIT);
    if(!it&&srv()&&AUTH.admin){await AUTH.mkdir(LIT);it=[]}
    if(!it){LS=[];lsErr='Priečinok s literatúrou zatiaľ neexistuje.';render();return}
    const out=[];for(const x of it){if(x.folder){const ch=await AUTH.listDir(LIT+'/'+x.name).catch(()=>[])||[];ch.filter(c=>c.file).forEach(c=>out.push({...c,cat:x.name,path:LIT+'/'+x.name+'/'+c.name}))}else if(x.file)out.push({...x,cat:'',path:LIT+'/'+x.name})}
    out.sort((a,b)=>a.cat.localeCompare(b.cat,'sk')||a.name.localeCompare(b.name,'sk'));LS=out}
  catch(e){LS=[];lsErr=e.message||'Literatúru sa nepodarilo načítať.'}render()}
function vLit(tabs){if(LS===null)setTimeout(load,0);
  const q=(S.lq||'').toLowerCase();const P=pref(),FR=firm(),FV=S.lf||'';const tgM=f=>P.tags[f.path]||[],tgF=f=>(FR.tags[f.path]||[]).filter(c=>FR.cats.includes(c));const tg=f=>[...tgF(f).map(c=>'§'+c),...tgM(f)];
  const L=Array.isArray(LS)?LS.filter(f=>(!q||(f.name+' '+f.cat+' '+tg(f).join(' ').replace(/§/g,'')).toLowerCase().includes(q))&&(!FV||(FV==='*'?P.fav[f.path]:FV==='-'?!tg(f).length:tg(f).includes(FV)))):[];
  const nFav=Array.isArray(LS)?LS.filter(f=>P.fav[f.path]).length:0;
  const groups={};L.forEach(f=>(groups[f.cat||'Všeobecné']=groups[f.cat||'Všeobecné']||[]).push(f));
  const adm=srv()&&AUTH.admin;
  return `<div class="head"><div><h1>Wiki</h1><p class="lead">Firemné know-how, postupy a odborná literatúra.</p>${tabs}</div>${adm?`<div style="display:flex;gap:8px"><label class="btn">Nahrať knihy<input type="file" multiple accept=".pdf,application/pdf" hidden onchange="KH.upload(this.files);this.value=''"></label></div>`:''}</div>
   <div class="litg"><div class="panel lits"><input placeholder="Hľadať v literatúre…" value="${(S.lq||'').replace(/"/g,'&quot;')}" oninput="S.lq=this.value;clearTimeout(window._lq);window._lq=setTimeout(()=>{render();const i=document.querySelector('.lits input');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},200)">${Array.isArray(LS)&&LS.length?`<div class="litf">${litDD(P,FV,nFav,FR)}</div>`:''}
    ${LS==='load'?'<p class="dim" style="padding:8px 4px">Načítavam…</p>':lsErr?`<p class="dim" style="padding:8px 4px">${esc(lsErr)}</p>`:!L.length?`<p class="dim" style="padding:8px 4px">${q?'Nič sa nenašlo.':'Zatiaľ tu nie sú žiadne knihy.'+(adm?' Nahraj ich tlačidlom Nahrať knihy. Podpriečinky sa zobrazia ako kapitoly.':'')}</p>`:
     Object.entries(groups).map(([g,fs])=>`<div class="wgh">${esc(g)}</div>${fs.map(f=>{const pq=esc(f.path.replace(/'/g,"\\'"));return `<div class="litrow${P.fav[f.path]?' fav':''}${MN===f.path?' mn':''}"><button class="litb ${CUR===f.path?'on':''}" onclick="KH.open('${pq}')"><i class="litic ${ext(f.name)}"><svg viewBox="0 0 24 18"><path class="mk" d="M3.5 15.5C6 9 9 3.5 11.6 3.2c2.3-.3 2.3 3.3-.2 6.1-2.3 2.6-5.3 3.3-5.5 1.8-.2-1.6 3.6-2.9 7.6-2.4 3.4.4 5.9 2.1 7 3.6"/></svg><em>${esc(ext(f.name).toUpperCase().slice(0,4)||'?')}</em></i><span class="litnm"><b data-notr title="${esc(f.name)}">${esc(f.name.replace(/\.[^.]+$/,'').replace(/[_]+/g,' ').replace(/\s+-\s+/g,' – '))}</b><small>${fmtSize(f.size)}${tgF(f).length?` · <span class="littf">${tgF(f).map(esc).join(', ')}</span>`:''}${tgM(f).length?` · <span class="littg">${tgM(f).map(esc).join(', ')}</span>`:''}</small></span></button><button class="litst" title="${P.fav[f.path]?'Odobrať z obľúbených':'Pridať do obľúbených'}" onclick="KH.fav('${pq}')">${P.fav[f.path]?'★':'☆'}</button><button class="litmb" title="Štítky" onclick="event.stopPropagation();KH.menu('${pq}')">⋯</button>${MN===f.path?tagMenu(P,f.path,FR):''}</div>`}).join('')}`).join('')}</div>
    <div class="panel litv" id="litv">${CUR?'':`<div class="empty"><p>Vyber knihu vľavo – otvorí sa tu na čítanie.</p></div>`}</div></div>`}
async function lib(){if(window._pdfjs)return window._pdfjs;const m=await import(location.origin+'/vendor/pdfjs/pdf.min.mjs');m.GlobalWorkerOptions.workerSrc=location.origin+'/vendor/pdfjs/pdf.worker.min.mjs';window._pdfjs=m;return m}
async function open(path){CUR=path;ZOOM=1;render();const box=document.getElementById('litv');if(!box)return;const f=(LS||[]).find(x=>x.path===path)||{name:path.split('/').pop()};
  box.innerHTML=`<div class="litbar"><b data-notr>${esc(f.name.replace(/\.[^.]+$/,''))}</b><span class="pjsp"></span><span class="dim" id="litpg"></span><button class="btn sm" onclick="KH.zoom(-1)" title="Zmenšiť">−</button><button class="btn sm" onclick="KH.zoom(1)" title="Zväčšiť">+</button><button class="btn sm" onclick="KH.full()">Na celú obrazovku</button></div><div class="litpages" id="litpages"><p class="dim" style="padding:20px">Načítavam knihu…</p></div>`;
  try{if(DOC){try{DOC.destroy()}catch(e){}DOC=null}if(BLOB){URL.revokeObjectURL(BLOB);BLOB=null}
    const b=await AUTH.download(path);if(CUR!==path)return;BLOB=URL.createObjectURL(b);
    if(ext(f.name)!=='pdf'){document.getElementById('litpages').innerHTML=`<div class="empty"><p>Tento typ súboru sa nedá zobraziť v náhľade.</p><a class="btn p" href="${BLOB}" download="${esc(f.name)}">Stiahnuť</a></div>`;return}
    const pdf=await lib();DOC=await pdf.getDocument({data:new Uint8Array(await b.arrayBuffer())}).promise;if(CUR!==path)return;pages()}
  catch(e){console.warn(e);const pg=document.getElementById('litpages');if(pg)pg.innerHTML=`<p class="dim" style="padding:20px">Knihu sa nepodarilo otvoriť: ${esc(e.message||'')}</p>`}}
let IO=null;
async function pages(){const box=document.getElementById('litpages');if(!box||!DOC)return;const n=DOC.numPages;const first=await DOC.getPage(1);const v=first.getViewport({scale:1});
  const W=Math.min(box.clientWidth-24,820)*ZOOM,H=W*v.height/v.width;
  box.innerHTML=Array.from({length:n},(_,i)=>`<div class="litp" data-p="${i+1}" style="width:${W}px;height:${H}px"><span>${i+1}</span></div>`).join('');
  const pg=document.getElementById('litpg');if(pg)pg.textContent=`${n} ${n===1?'strana':n<5?'strany':'strán'}`;
  if(IO)IO.disconnect();IO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!e.target.dataset.r){e.target.dataset.r=1;draw(e.target)}}),{root:box,rootMargin:'600px 0px'});
  box.querySelectorAll('.litp').forEach(el=>IO.observe(el))}
async function draw(el){try{const p=await DOC.getPage(+el.dataset.p);const W=el.clientWidth;const v0=p.getViewport({scale:1});const dpr=Math.min(window.devicePixelRatio||1,2);const v=p.getViewport({scale:W/v0.width*dpr});
  const c=document.createElement('canvas');c.width=v.width;c.height=v.height;c.style.width='100%';c.style.height='100%';await p.render({canvasContext:c.getContext('2d'),viewport:v}).promise;el.innerHTML='';el.appendChild(c)}catch(e){console.warn(e)}}
// ---------- moje obľúbené a štítky kníh (každé konto má svoje) ----------
const myId=()=>'pref-lit-'+String((AUTH.me&&AUTH.me.login)||'local').replace(/[^\w-]/g,'');
function pref(){const o=S.items[myId()]||{};return {fav:o.fav||{},tags:o.tags||{},cats:o.cats||[]}}
const FID='litcat-shared';function firm(){const o=S.items[FID]||{};return {cats:o.cats||[],tags:o.tags||{}}}
let FT=null;function setFirm(fn){const cur=S.items[FID]||{kind:'litcat',cats:[],tags:{}};const o=JSON.parse(JSON.stringify(cur));o.kind='litcat';o.cats=o.cats||[];o.tags=o.tags||{};fn(o);S.items[FID]=o;render();
  clearTimeout(FT);FT=setTimeout(()=>{const c=JSON.parse(JSON.stringify(S.items[FID]));delete c.id;if(typeof col!=='undefined'&&col)(Q[FID]=(Q[FID]||Promise.resolve()).then(()=>col.doc(FID).set(c))).catch(()=>toast('Uloženie zlyhalo'))},500)}
const isAdmK=()=>!!(window.AUTH&&AUTH.admin);
let PT=null;function setPref(fn){const id=myId();const cur=S.items[id]||{kind:'pref',owner:(AUTH.me&&AUTH.me.login)||'local',fav:{},tags:{},cats:[]};const o=JSON.parse(JSON.stringify(cur));o.kind='pref';o.owner=(AUTH.me&&AUTH.me.login)||'local';o.fav=o.fav||{};o.tags=o.tags||{};o.cats=o.cats||[];fn(o);S.items[id]=o;render();
  clearTimeout(PT);PT=setTimeout(()=>{const c=JSON.parse(JSON.stringify(S.items[id]));delete c.id;if(typeof col!=='undefined'&&col)(Q[id]=(Q[id]||Promise.resolve()).then(()=>col.doc(id).set(c))).catch(()=>toast('Uloženie zlyhalo'))},500)}
let MN=null,DD=false;
function litDD(P,FV,nFav,FR){const lab=FV==='*'?'★ Obľúbené':FV==='-'?'Bez štítku':FV?FV.replace(/^§/,''):'Všetky knihy';
  const opt=(v,t,n)=>`<button class="${FV===v?'on':''}" onclick="KH.lf('${esc(v.replace(/'/g,"\\'"))}')"><span>${t}</span>${n!=null?`<small>${n}</small>`:''}${FV===v?'<i>✓</i>':''}</button>`;
  const L=LS||[];const tagsOf=f=>[...(FR.tags[f.path]||[]).filter(c=>FR.cats.includes(c)).map(c=>'§'+c),...(P.tags[f.path]||[])];const cnt=c=>L.filter(f=>tagsOf(f).includes(c)).length;
  return `<div class="litdd${DD?' op':''}"><button class="litddb" onclick="event.stopPropagation();KH.dd()"><span>Zobraziť</span><b>${esc(lab)}</b><svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></button>
   ${DD?`<div class="litddm" onclick="event.stopPropagation()">${opt('','Všetky knihy',L.length)}${opt('*','★ Obľúbené',nFav)}
    ${FR.cats.length||isAdmK()?`<div class="litmh">Firemné – pre všetkých</div>${FR.cats.map(c=>opt('§'+c,esc(c),cnt('§'+c))).join('')}${isAdmK()?`<button onclick="KH.newCat(null,1)"><span class="dim">+ Nový firemný štítok…</span></button>`:''}`:''}
    <div class="litmh">Moje – vidím len ja</div>${P.cats.map(c=>opt(c,esc(c),cnt(c))).join('')}<button onclick="KH.newCat()"><span class="dim">+ Nový môj štítok…</span></button>
    <hr>${opt('-','Bez štítku',L.filter(f=>!tagsOf(f).length).length)}${P.cats.length||(isAdmK()&&FR.cats.length)?'<button onclick="KH.cats()"><span>Upraviť štítky…</span></button>':''}</div>`:''}</div>`}
function tagMenu(P,path,FR){const has=P.tags[path]||[],hasF=FR.tags[path]||[];const pq=esc(path.replace(/'/g,"\\'"));const it=(c,on,fn)=>`<button onclick="${fn}"><i class="${on?'on':''}">${on?'✓':''}</i><span>${esc(c)}</span></button>`;
  return `<div class="litmn" onclick="event.stopPropagation()">${isAdmK()?`<div class="litmh">Firemné – pre všetkých</div>${FR.cats.map(c=>it(c,hasF.includes(c),`KH.ftag('${pq}','${esc(c.replace(/'/g,"\\'"))}')`)).join('')}<button onclick="KH.newCat('${pq}',1)"><i>+</i><span>Nový firemný štítok…</span></button><hr>`:hasF.filter(c=>FR.cats.includes(c)).length?`<div class="litmh">Firemné: ${hasF.filter(c=>FR.cats.includes(c)).map(esc).join(', ')}</div><hr>`:''}
   <div class="litmh">Moje – vidím len ja</div>${P.cats.map(c=>it(c,has.includes(c),`KH.tag('${pq}','${esc(c.replace(/'/g,"\\'"))}')`)).join('')}<button onclick="KH.newCat('${pq}')"><i>+</i><span>Nový môj štítok…</span></button></div>`}
document.addEventListener('click',()=>{if(MN||DD){MN=null;DD=false;render()}});
// ---------- fronta nahrávania: čo sa má nahrať, čo sa nahralo, čo práve ide ----------
let UQ=null;
const QS={wait:['čaká','○'],up:['nahráva sa',''],ok:['nahrané','✓'],dup:['už v knižnici','='],err:['chyba','!']};
function qEl(){let b=document.getElementById('khq');if(!UQ){if(b)b.remove();return null}if(!b){b=document.createElement('div');b.id='khq';b.setAttribute('data-notr','');document.body.appendChild(b)}return b}
function qDraw(){const b=qEl();if(!b)return;const L=UQ.L,c=k=>L.filter(x=>x.st===k).length;const todo=L.filter(x=>x.st!=='dup').length,done=c('ok')+c('err'),cur=L.find(x=>x.st==='up');
  const pct=todo?Math.round((L.filter(x=>x.st!=='dup').reduce((a,x)=>a+(x.st==='ok'||x.st==='err'?1:x.st==='up'?x.p:0),0))/todo*100):100;
  b.className=(UQ.open?'op':'')+(UQ.run?'':' fin');
  b.innerHTML=`<button class="khqh" onclick="KH.qToggle()"><span class="khqt"><b>${UQ.run?(UQ.chk?'Kontrolujem knižnicu…':`Nahrávam ${Math.min(done+1,todo)} z ${todo}`):'Nahrávanie dokončené'}</b><small>${c('ok')} nahrané${c('dup')?` · ${c('dup')} už boli v knižnici`:''}${c('err')?` · <em>${c('err')} chyba</em>`:''}${c('wait')?` · ${c('wait')} čaká`:''}</small></span><span class="khqp">${pct} %</span><svg viewBox="0 0 24 24"><path d="M7 14l5-5 5 5"/></svg></button>
   <div class="khqb"><i style="transform:scaleX(${pct/100})"></i></div>
   ${UQ.open?`<div class="khql">${L.map((x,i)=>`<div class="khqi ${x.st}" id="khq${i}"><span class="khqs">${x.st==='up'?'<i class="khspin"></i>':QS[x.st][1]}</span><span class="khqn"><b>${esc(x.n.replace(/\.pdf$/i,''))}</b><small>${fmtSize(x.sz)} · ${x.st==='err'?esc(x.e||'chyba'):x.st==='up'?`<span class="khqpp">${Math.round(x.p*100)} %</span>`:QS[x.st][0]}</small></span>${x.st==='up'?`<span class="khqib"><i style="transform:scaleX(${x.p})"></i></span>`:''}</div>`).join('')}</div>
   ${UQ.run?'':`<div class="khqf">${c('err')?'<span>Knihy s chybou skús nahrať znova – nahrané sa preskočia.</span>':'<span></span>'}<button class="btn sm" onclick="KH.qClose()">Zavrieť</button></div>`}`:''}`;
  if(cur&&UQ.open){const e=document.getElementById('khq'+L.indexOf(cur));const l=b.querySelector('.khql');if(e&&l&&(e.offsetTop<l.scrollTop||e.offsetTop>l.scrollTop+l.clientHeight-40))l.scrollTop=e.offsetTop-l.clientHeight/2}}
let qT=0;function qBar(x){const now=performance.now();if(now-qT<120)return;qT=now;qDraw()}
window.KH={open,
  fav(p){setPref(o=>{if(o.fav[p])delete o.fav[p];else o.fav[p]=1})},
  menu(p){MN=MN===p?null:p;DD=false;render()},dd(){DD=!DD;MN=null;render()},lf(v){S.lf=v;DD=false;render()},
  ftag(p,c){if(!isAdmK())return;setFirm(o=>{const a=o.tags[p]||[];o.tags[p]=a.includes(c)?a.filter(x=>x!==c):[...a,c];if(!o.tags[p].length)delete o.tags[p]})},
  tag(p,c){setPref(o=>{const a=o.tags[p]||[];o.tags[p]=a.includes(c)?a.filter(x=>x!==c):[...a,c];if(!o.tags[p].length)delete o.tags[p]})},
  newCat(p,fm){MN=null;DD=false;modal(`<h2>${fm?'Nový firemný štítok':'Nový môj štítok'}</h2><p class="dim">${fm?'Uvidia ho všetci – knihy doň zaraďuješ len ty ako administrátor.':'Vidíš ho len ty.'}</p><form id="litnf"><div class="f"><label>Názov štítka</label><input name="n" maxlength="40" placeholder="napr. Statika, Normy, Spoje" required></div><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Pridať</button></div></div></form>`);
    const frm=document.getElementById('litnf');setTimeout(()=>frm.n.focus(),30);frm.onsubmit=e=>{e.preventDefault();KH._addCat(frm.n.value,p,!!fm);closeModal()}},
  _addCat(v,p,f){const n=String(v||'').trim().slice(0,40);if(!n)return;if(f){if(!isAdmK())return;setFirm(o=>{if(!o.cats.includes(n))o.cats.push(n);o.cats.sort((a,b)=>a.localeCompare(b,'sk'));if(p){const a=o.tags[p]||[];if(!a.includes(n))o.tags[p]=[...a,n]}});MN=p||null;DD=false;return}setPref(o=>{if(!o.cats.includes(n))o.cats.push(n);o.cats.sort((a,b)=>a.localeCompare(b,'sk'));if(p){const a=o.tags[p]||[];if(!a.includes(n))o.tags[p]=[...a,n]}});MN=p||null;DD=false},
  cats(){DD=false;const P=pref(),FR=firm();const rows=(L,k)=>L.map(c=>`<div><input class="${k}" value="${esc(c)}" data-old="${esc(c)}" maxlength="40"><button class="btn sm" onclick="this.parentNode.remove()">Zmazať</button></div>`).join('');
    modal(`<h2>Štítky kníh</h2>${isAdmK()?`<h3 class="litch">Firemné – pre všetkých</h3><div class="litcl" id="litcf">${rows(FR.cats,'f')||'<p class="dim">Žiadne.</p>'}</div>`:''}<h3 class="litch">Moje – vidím len ja</h3><div class="litcl" id="litcm">${rows(P.cats,'m')||'<p class="dim">Žiadne.</p>'}</div><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" onclick="KH.catsSave()">Uložiť</button></div></div>`)},
  catsSave(){const read=id=>[...document.querySelectorAll('#'+id+'>div')].map(d=>{const i=d.querySelector('input');return [i.dataset.old,i.value.trim()]}).filter(x=>x[1]);
    const apply=(rows,pre)=>o=>{const keep=new Map(rows);o.cats=[...new Set(rows.map(x=>x[1]))].sort((a,b)=>a.localeCompare(b,'sk'));for(const k in o.tags){o.tags[k]=[...new Set(o.tags[k].filter(c=>keep.has(c)).map(c=>keep.get(c)))];if(!o.tags[k].length)delete o.tags[k]}
      if(S.lf&&!['*','-'].includes(S.lf)&&S.lf.startsWith('§')===!!pre){const v=S.lf.replace(/^§/,'');S.lf=keep.has(v)?pre+keep.get(v):''}};
    setPref(apply(read('litcm'),''));if(isAdmK()&&document.getElementById('litcf'))setFirm(apply(read('litcf'),'§'));closeModal()},
  zoom(d){ZOOM=Math.min(2.5,Math.max(.5,ZOOM+(d>0?.25:-.25)));pages()},
  full(){if(BLOB)window.open(BLOB,'_blank')},
  async upload(files){if(!files||!files.length)return;if(UQ&&UQ.run){toast('Nahrávanie ešte beží – počkaj, kým skončí');return}
    UQ={run:true,open:true,L:[...files].map(f=>({f,n:f.name,sz:f.size,st:'wait',p:0}))};qDraw();
    // čo už v knižnici je (rovnaký názov), sa nenahráva znova – žiadne duplikáty
    UQ.chk=true;qDraw();let have=new Set();try{const it=await AUTH.listDir(LIT)||[];it.filter(x=>x.file).forEach(x=>have.add(x.name.toLowerCase()));for(const x of it.filter(x=>x.folder)){const ch=await AUTH.listDir(LIT+'/'+x.name).catch(()=>[])||[];ch.filter(c=>c.file).forEach(c=>have.add(c.name.toLowerCase()))}}catch(e){}
    UQ.chk=false;UQ.L.forEach(x=>{if(have.has(x.n.toLowerCase()))x.st='dup';else if(x.sz>2000*1048576){x.st='err';x.e='nad 2 GB – nahraj priamo do OneDrive'}});qDraw();
    for(const x of UQ.L){if(x.st!=='wait')continue;x.st='up';x.p=0;qDraw();
      try{await AUTH.upload(LIT+'/'+x.n,x.f,v=>{x.p=v;qBar(x)});x.st='ok';x.p=1}catch(e){x.st='err';x.e=e.message||'chyba'}qDraw()}
    UQ.run=false;UQ.open=true;qDraw();LS=null;render()},
  qToggle(){if(UQ){UQ.open=!UQ.open;qDraw()}},
  qClose(){if(UQ&&!UQ.run){UQ=null;qDraw()}},
  async openDir(){const w=window.open('about:blank','_blank');try{let it=await AUTH.item(LIT);if(!it){await AUTH.mkdir(LIT);it=await AUTH.item(LIT)}if(it&&it.webUrl)w.location=it.webUrl;else w.close()}catch(e){w.close();toast('Priečinok sa nepodarilo otvoriť')}}};
const css=document.createElement('style');css.textContent=`
.kwt{display:inline-flex;margin-top:12px;background:var(--line2);border-radius:9px;padding:3px;gap:2px}.kwt button{all:unset;cursor:pointer;padding:0 14px;height:28px;line-height:28px;border-radius:7px;font-size:13.5px;color:var(--ink2)}.kwt button.on{background:var(--surface);color:var(--ink);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.25)}
.head label.btn{display:inline-flex;align-items:center;cursor:pointer}
.litg{display:grid;grid-template-columns:320px minmax(0,1fr);gap:16px;align-items:start}
.lits{display:flex;flex-direction:column;gap:2px;max-height:calc(100vh - 210px);overflow:auto;position:sticky;top:16px}.lits input{margin-bottom:8px}
#khq{position:fixed;right:18px;bottom:18px;z-index:1700;width:min(380px,calc(100vw - 24px));background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:0 18px 44px -16px rgba(0,0,0,.55);overflow:hidden}
.khqh{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:10px;padding:12px 14px 10px}
.khqt{flex:1;min-width:0}.khqt b{display:block;font-size:14px}.khqt small{display:block;font-size:12px;color:var(--muted);margin-top:1px}.khqt em{font-style:normal;color:#EE7B6A}
.khqp{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}.khqh svg{width:16px;height:16px;fill:none;stroke:var(--muted);stroke-width:2;transition:transform .2s}#khq:not(.op) .khqh svg{transform:rotate(180deg)}
.khqb{height:3px;background:var(--line2)}.khqb i,.khqib i{display:block;height:100%;width:100%;transform-origin:left;background:linear-gradient(90deg,#3F8A16,#7FB069);transition:transform .4s ease-out}
.khql{max-height:min(46vh,380px);overflow:auto;padding:6px;position:relative}
.khqi{display:grid;grid-template-columns:22px minmax(0,1fr);gap:4px 10px;align-items:center;padding:6px 8px;border-radius:8px;position:relative}.khqi.up{background:var(--hover)}
.khqs{width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--muted);border:1.5px solid var(--line)}
.khqi.ok .khqs{background:#4FB57F;border-color:#4FB57F;color:#fff}.khqi.dup .khqs{border-color:var(--line);color:var(--muted)}.khqi.err .khqs{background:#EE7B6A;border-color:#EE7B6A;color:#fff}.khqi.up .khqs{border:0}
.khqn{min-width:0}.khqn b{display:block;font-size:13px;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.khqi.wait .khqn b,.khqi.dup .khqn b{color:var(--muted);font-weight:450}.khqn small{font-size:11.5px;color:var(--muted)}.khqi.err small{color:#EE7B6A}
.khqib{grid-column:2;height:2px;border-radius:2px;background:var(--line2);overflow:hidden}
.khspin{width:16px;height:16px;border-radius:50%;border:2px solid var(--line);border-top-color:#4FB57F;animation:khsp .8s linear infinite}@keyframes khsp{to{transform:rotate(360deg)}}
.khqf{display:flex;align-items:center;gap:10px;justify-content:space-between;padding:8px 12px 12px;font-size:12px;color:var(--muted);border-top:1px solid var(--line)}
@media(max-width:700px){#khq{right:12px;left:12px;bottom:12px;width:auto}}
.litb{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:26px minmax(0,1fr);gap:10px;align-items:center;padding:6px 8px;border-radius:8px}
.litb:hover{background:var(--hover)}
.litb.on{background:var(--hover);box-shadow:inset 3px 0 0 #E2574C}
.litrow{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;border-radius:8px}.litrow+.litrow:before{content:'';position:absolute;left:40px;right:8px;top:0;border-top:1px solid var(--line2)}.litrow:hover:before,.litrow:hover+.litrow:before{opacity:0}.litrow:hover{background:var(--hover)}.litrow .litb:hover{background:none}
.litst,.litmb{all:unset;cursor:pointer;width:26px;height:26px;display:flex;align-items:center;justify-content:center;border-radius:6px;color:var(--muted);font-size:15px;opacity:0}
.litrow:hover .litst,.litrow:hover .litmb,.litrow.fav .litst,.litrow.mn .litmb{opacity:1}.litrow.fav .litst{color:#E0A33A}.litst:hover,.litmb:hover{background:var(--line2);color:var(--ink)}.litmb{font-size:16px;margin-right:2px}
@media(hover:none){.litst,.litmb{opacity:.55}.litrow.fav .litst{opacity:1}}
.littg{color:#4FB57F}.littf{color:#6FA3D8}.litch{font-size:13px;margin:14px 0 4px;color:var(--muted)}
.litf{margin:-2px 0 8px}.litdd{position:relative}.litddb{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:6px;height:32px;padding:0 10px;border:1px solid var(--line);border-radius:8px;font-size:12.5px}.litddb span{color:var(--muted)}.litddb b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.litddb svg{width:14px;height:14px;margin-left:auto;fill:none;stroke:var(--muted);stroke-width:2;flex:none}.litdd.op .litddb{border-color:#4FB57F}
.litddm,.litmn{position:absolute;z-index:70;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 14px 34px -14px rgba(0,0,0,.55);padding:4px;max-height:320px;overflow:auto}.litddm{top:calc(100% + 4px);left:0;right:0}.litmn{top:calc(100% - 2px);right:4px;width:210px}
.litddm button,.litmn button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:8px;padding:6px 9px;border-radius:7px;font-size:12.5px}.litddm button:hover,.litmn button:hover{background:var(--hover)}
.litddm button small{margin-left:auto;color:var(--muted);font-size:11px}.litddm button i{font-style:normal;color:#4FB57F}.litddm button.on{font-weight:600}.litddm hr,.litmn hr{border:0;border-top:1px solid var(--line);margin:4px 2px}
.litmh{font-size:11px;color:var(--muted);padding:4px 9px 2px}.litmn p{font-size:12px;padding:4px 9px;margin:0}.litmn button i{font-style:normal;width:15px;height:15px;border:1.5px solid var(--line);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:10px;flex:none}.litmn button i.on{background:#4FB57F;border-color:#4FB57F;color:#fff}
.litcl{display:flex;flex-direction:column;gap:6px;margin:10px 0}.litcl>div{display:flex;gap:6px}.litcl input{flex:1}
.litnm{min-width:0;display:flex;flex-direction:column;gap:1px}
.litnm b{font-size:12.5px;font-weight:500;line-height:1.3;color:var(--ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.litb.on .litnm b{font-weight:650}
.litnm small{font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.litic{width:26px;display:flex;flex-direction:column;align-items:center;gap:1px;font-style:normal;justify-self:center}
.litic svg{width:24px;height:18px;display:block;overflow:visible;margin-bottom:2px}.litic .mk{fill:none;stroke:#8E9399;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
.litic em{font-style:normal;font-size:8px;font-weight:800;letter-spacing:.06em;line-height:1;color:#9A9FA6}
.litic.pdf .mk{stroke:#EF4A4F}.litic.docx .mk,.litic.doc .mk{stroke:#4A8BE8}.litic.xlsx .mk,.litic.xls .mk{stroke:#2E9E5B}
.litnm{min-width:0;display:flex;flex-direction:column;gap:1px}
.litnm b{font-size:12.5px;font-weight:500;line-height:1.3;color:var(--ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.litb.on .litnm b{font-weight:650}
.litnm small{font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.litic{position:relative;width:20px;height:25px;display:block;font-style:normal;justify-self:center;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.25))}
.litic svg{width:20px;height:25px;display:block}.litic .pg{fill:#E8E9EB}.litic .fo{fill:#C9CCD1}.litic .mk{fill:none;stroke:#8E9399;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.litic em{position:absolute;left:0;right:3px;bottom:3.5px;text-align:center;font-style:normal;font-size:6.6px;font-weight:900;letter-spacing:.02em;line-height:1;color:#9A9FA6}
.litic.pdf .mk{stroke:#E5484D}
.litic.docx .mk,.litic.doc .mk{stroke:#3B7DD8}.litic.xlsx .mk,.litic.xls .mk{stroke:#2E8B57}
.litnm{min-width:0;display:flex;flex-direction:column;gap:1px}
.litnm b{font-size:12.5px;font-weight:500;line-height:1.3;color:var(--ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.litb.on .litnm b{font-weight:650}
.litnm small{font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.litv{padding:0;overflow:hidden;min-height:60vh;display:flex;flex-direction:column}.litv>.empty{margin:auto}
.litbar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line)}.litbar b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.litbar .btn{width:auto}.litbar .dim{font-size:12.5px}
.litpages{display:flex;flex-direction:column;align-items:center;gap:14px;padding:16px 12px;background:#2A2B2F;height:calc(100vh - 230px);overflow:auto}
.litp{background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.35);flex:none;position:relative;display:flex;align-items:center;justify-content:center}.litp>span{color:#bbb;font-size:13px}
@media(max-width:1000px){.litg{grid-template-columns:1fr}.lits{position:static;max-height:none}}`;
document.head.appendChild(css);
})();
