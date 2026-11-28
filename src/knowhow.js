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
  const q=(S.lq||'').toLowerCase();const L=Array.isArray(LS)?LS.filter(f=>!q||(f.name+' '+f.cat).toLowerCase().includes(q)):[];
  const groups={};L.forEach(f=>(groups[f.cat||'Všeobecné']=groups[f.cat||'Všeobecné']||[]).push(f));
  const adm=srv()&&AUTH.admin;
  return `<div class="head"><div><h1>Wiki</h1><p class="lead">Firemné know-how, postupy a odborná literatúra.</p>${tabs}</div>${adm?`<div style="display:flex;gap:8px"><label class="btn">Nahrať knihy<input type="file" multiple accept=".pdf,application/pdf" hidden onchange="KH.upload(this.files);this.value=''"></label></div>`:''}</div>
   <div class="litg"><div class="panel lits"><input placeholder="Hľadať v literatúre…" value="${(S.lq||'').replace(/"/g,'&quot;')}" oninput="S.lq=this.value;clearTimeout(window._lq);window._lq=setTimeout(()=>{render();const i=document.querySelector('.lits input');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},200)">
    ${LS==='load'?'<p class="dim" style="padding:8px 4px">Načítavam…</p>':lsErr?`<p class="dim" style="padding:8px 4px">${esc(lsErr)}</p>`:!L.length?`<p class="dim" style="padding:8px 4px">${q?'Nič sa nenašlo.':'Zatiaľ tu nie sú žiadne knihy.'+(adm?' Nahraj ich tlačidlom Nahrať knihy. Podpriečinky sa zobrazia ako kapitoly.':'')}</p>`:
     Object.entries(groups).map(([g,fs])=>`<div class="wgh">${esc(g)}</div>${fs.map(f=>`<button class="litb ${CUR===f.path?'on':''}" onclick="KH.open('${esc(f.path.replace(/'/g,"\\'"))}')"><i class="litic ${ext(f.name)}"><svg viewBox="0 0 24 30"><path class="pg" d="M3 1.5h12.5L22.5 8.5v18a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2v-23a2 2 0 0 1 2-2z"/><path class="fo" d="M15.5 1.5v5a2 2 0 0 0 2 2h5"/></svg><em>${esc(ext(f.name).toUpperCase().slice(0,4)||'?')}</em></i><span class="litnm"><b data-notr title="${esc(f.name)}">${esc(f.name.replace(/\.[^.]+$/,'').replace(/[_]+/g,' ').replace(/\s+-\s+/g,' – '))}</b><small>${fmtSize(f.size)}</small></span></button>`).join('')}`).join('')}</div>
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
.litnm{min-width:0;display:flex;flex-direction:column;gap:1px}
.litnm b{font-size:12.5px;font-weight:500;line-height:1.3;color:var(--ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.litb.on .litnm b{font-weight:650}
.litnm small{font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.litic{position:relative;width:24px;height:30px;display:block;font-style:normal}
.litic svg{width:24px;height:30px;display:block}.litic .pg{fill:var(--line2);stroke:var(--line);stroke-width:1}.litic .fo{fill:none;stroke:var(--line);stroke-width:1}
.litic em{position:absolute;left:-3px;bottom:5px;font-style:normal;font-size:7.5px;font-weight:800;letter-spacing:.02em;line-height:1;padding:2px 3px;border-radius:2.5px;background:#8E9399;color:#fff}
.litic.pdf .pg{fill:rgba(226,87,76,.10);stroke:rgba(226,87,76,.55)}.litic.pdf .fo{stroke:rgba(226,87,76,.55)}.litic.pdf em{background:#E2574C}
.litic.docx em,.litic.doc em{background:#3B7DD8}.litic.xlsx em,.litic.xls em{background:#2E8B57}
.litv{padding:0;overflow:hidden;min-height:60vh;display:flex;flex-direction:column}.litv>.empty{margin:auto}
.litbar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line)}.litbar b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.litbar .btn{width:auto}.litbar .dim{font-size:12.5px}
.litpages{display:flex;flex-direction:column;align-items:center;gap:14px;padding:16px 12px;background:#2A2B2F;height:calc(100vh - 230px);overflow:auto}
.litp{background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.35);flex:none;position:relative;display:flex;align-items:center;justify-content:center}.litp>span{color:#bbb;font-size:13px}
@media(max-width:1000px){.litg{grid-template-columns:1fr}.lits{position:static;max-height:none}}`;
document.head.appendChild(css);
})();
