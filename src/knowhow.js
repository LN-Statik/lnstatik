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
     Object.entries(groups).map(([g,fs])=>`<div class="wgh">${esc(g)}</div>${fs.map(f=>`<button class="litb ${CUR===f.path?'on':''}" onclick="KH.open('${esc(f.path.replace(/'/g,"\\'"))}')"><i class="litx ${ext(f.name)}">${esc(ext(f.name).toUpperCase()||'?')}</i><span data-notr>${esc(f.name.replace(/\.[^.]+$/,''))}</span><small>${fmtSize(f.size)}</small></button>`).join('')}`).join('')}</div>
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
window.KH={open,
  zoom(d){ZOOM=Math.min(2.5,Math.max(.5,ZOOM+(d>0?.25:-.25)));pages()},
  full(){if(BLOB)window.open(BLOB,'_blank')},
  async upload(files){if(!files||!files.length)return;const all=[...files],bad=[],big=[],okN=[];let ok=0;
    // čo už v knižnici je (rovnaký názov), sa nenahráva znova – žiadne duplikáty
    let have=new Set();try{const it=await AUTH.listDir(LIT)||[];have=new Set(it.filter(x=>x.file).map(x=>x.name.toLowerCase()));for(const x of it.filter(x=>x.folder)){const ch=await AUTH.listDir(LIT+'/'+x.name).catch(()=>[])||[];ch.filter(c=>c.file).forEach(c=>have.add(c.name.toLowerCase()))}}catch(e){}
    const dup=all.filter(f=>have.has(f.name.toLowerCase())).map(f=>f.name);const L=all.filter(f=>!have.has(f.name.toLowerCase()));toast(`Nahrávam ${L.length} ${L.length===1?'súbor':L.length<5?'súbory':'súborov'} – jeden po druhom, nechaj stránku otvorenú`);
    for(const f of L){if(f.size>2000*1048576){big.push(f.name);continue}try{await AUTH.upload(LIT+'/'+f.name,f);ok++;okN.push(f.name)}catch(e){bad.push(f.name)}}
    LS=null;render();
    const li=a=>`<ul class="khul">${a.map(n=>`<li data-notr>${esc(n)}</li>`).join('')}</ul>`;
    if(!bad.length&&!big.length&&!dup.length)toast(`Nahrané: ${ok}`);
    else modal(`<h2>Nahrávanie dokončené</h2><p>Nahrané: <b>${ok}</b> z ${all.length}.</p>${okN.length?`<details><summary>Nahrané teraz (${okN.length})</summary>${li(okN)}</details>`:''}${dup.length?`<p><b>Už boli v knižnici</b> – preskočené, aby nevznikli duplikáty:</p>${li(dup)}`:''}${big.length?`<p><b>Príliš veľké (nad 2 GB)</b> – nahraj ich priamo do OneDrive:</p><ul>${big.map(n=>`<li data-notr>${esc(n)}</li>`).join('')}</ul>`:''}${bad.length?`<p><b>Nepodarilo sa nahrať</b> – skús ich znova:</p><ul>${bad.map(n=>`<li data-notr>${esc(n)}</li>`).join('')}</ul>`:''}<div class="mfoot"><div></div><button class="btn p" onclick="closeModal()">OK</button></div>`)},
  async openDir(){const w=window.open('about:blank','_blank');try{let it=await AUTH.item(LIT);if(!it){await AUTH.mkdir(LIT);it=await AUTH.item(LIT)}if(it&&it.webUrl)w.location=it.webUrl;else w.close()}catch(e){w.close();toast('Priečinok sa nepodarilo otvoriť')}}};
const css=document.createElement('style');css.textContent=`
.kwt{display:inline-flex;margin-top:12px;background:var(--line2);border-radius:9px;padding:3px;gap:2px}.kwt button{all:unset;cursor:pointer;padding:0 14px;height:28px;line-height:28px;border-radius:7px;font-size:13.5px;color:var(--ink2)}.kwt button.on{background:var(--surface);color:var(--ink);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.25)}
.head label.btn{display:inline-flex;align-items:center;cursor:pointer}
.litg{display:grid;grid-template-columns:300px minmax(0,1fr);gap:16px;align-items:start}
.lits{display:flex;flex-direction:column;gap:2px;max-height:calc(100vh - 210px);overflow:auto;position:sticky;top:16px}.lits input{margin-bottom:8px}
.khul{max-height:160px;overflow:auto;margin:6px 0 10px;padding-left:20px;font-size:13.5px}
.litb{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 8px;border-radius:8px;font-size:13.5px}.litb:hover{background:var(--hover)}.litb.on{background:rgba(192,57,43,.12)}
.litb span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.litb small{font-size:11.5px;color:var(--muted)}
.litx{font-style:normal;font-size:9.5px;font-weight:700;text-align:center;padding:3px 0;border-radius:4px;background:var(--line2);color:var(--muted)}.litx.pdf{background:rgba(192,57,43,.16);color:#EE7B6A}
.litv{padding:0;overflow:hidden;min-height:60vh;display:flex;flex-direction:column}.litv>.empty{margin:auto}
.litbar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line)}.litbar b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.litbar .btn{width:auto}.litbar .dim{font-size:12.5px}
.litpages{display:flex;flex-direction:column;align-items:center;gap:14px;padding:16px 12px;background:#2A2B2F;height:calc(100vh - 230px);overflow:auto}
.litp{background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.35);flex:none;position:relative;display:flex;align-items:center;justify-content:center}.litp>span{color:#bbb;font-size:13px}
@media(max-width:1000px){.litg{grid-template-columns:1fr}.lits{position:static;max-height:none}}`;
document.head.appendChild(css);
})();
