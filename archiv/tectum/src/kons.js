/* LNStatik – Konzultácie: miestnosti (len ja / dvaja / skupina) so spoločným plátnom, chatom a prílohami.
   Dáta: 'room' {name,mem[],bg}, 'rmsg' {room,t,att}, 'rstk' {room,c,w,p[]}. Vidia ich len členovia (stráži server). */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const auth=()=>window.AUTH&&AUTH.srv;
const me=()=>(auth()&&AUTH.me&&AUTH.me.login)||'ja';
const people=()=>window.PEOPLE||{};
const nm=l=>(people()[l]||{}).name||(l===me()&&AUTH&&AUTH.me&&AUTH.me.name)||l;
const first=l=>String(nm(l)).split(' ')[0];
const ini=l=>String(nm(l)).split(/\s+/).map(x=>x[0]||'').join('').slice(0,2).toUpperCase();
const av=(l,sz)=>{const p=people()[l]||{};return p.photo?`<img class="ksav" style="width:${sz}px;height:${sz}px" src="${esc(p.photo)}" alt="">`:`<span class="ksav" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.4)}px">${esc(ini(l))}</span>`};
const all=k=>Object.entries(S.items).filter(([,v])=>v&&v.kind===k).map(([id,v])=>({...v,id}));
const rooms=()=>all('room').filter(r=>(r.mem||[]).includes(me())).sort((a,b)=>String(last(b.id)).localeCompare(String(last(a.id))));
const msgs=id=>all('rmsg').filter(m=>m.room===id).sort((a,b)=>String(a.at||'').localeCompare(String(b.at||'')));
const strokes=id=>all('rstk').filter(m=>m.room===id).sort((a,b)=>String(a.at||'').localeCompare(String(b.at||''))||(a.id<b.id?-1:1));
const last=id=>{const m=msgs(id);return m.length?m[m.length-1].at:(S.items[id]||{}).at||''};
const SEEN=()=>{try{return JSON.parse(localStorage.getItem('lns_kseen')||'{}')}catch(e){return {}}};
const seen=id=>{const s=SEEN();s[id]=new Date().toISOString();try{localStorage.setItem('lns_kseen',JSON.stringify(s))}catch(e){}};
const unread=id=>{const t=SEEN()[id]||'';return msgs(id).filter(m=>m.by!==me()&&String(m.at||'')>t).length};
const tm=s=>{if(!s)return '';const d=new Date(s);const t=new Date();const hm=d.toLocaleTimeString('sk-SK',{hour:'2-digit',minute:'2-digit'});return d.toDateString()===t.toDateString()?hm:`${d.getDate()}.${d.getMonth()+1}. ${hm}`};
const kindOf=r=>{const n=(r.mem||[]).length;return n<=1?'Len pre mňa':n===2?'Pre dvoch':`Skupina · ${n}`};
const IC={plus:'<path d="M12 5v14M5 12h14"/>',pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',er:'<path d="M7 20h10M5 15l8-8 6 6-5 5H9z"/>',un:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',tr:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',clip:'<path d="M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/>',send:'<path d="M4 12l16-8-6 16-2.5-6.5z"/>',ed:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',img:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.6 1.6 0 0 1 2.6-1.8L8 13"/>',room:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 13l3-3 2 2 4-4"/>'};
const ic=k=>`<svg class="ksi" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;
const BW=1600,BH=1000;// virtuálne plátno
const COLS=['#eceef1','#d7b779','#e2685c','#7fb2ff','#7ed29a'];
let T={c:COLS[0],w:3,tool:'pen'},cur=null,ROOT=null,LASTROOM='',bgImg={},BGK='';

// ---------- trvalý koreň (prežije prekreslenie appky – nepreruší kreslenie ani písanie) ----------
function root(){if(ROOT)return ROOT;ROOT=document.createElement('div');ROOT.className='ks';
  ROOT.innerHTML=`<div class="ksl"><div class="kslh"><h1>Konzultácie</h1><button class="btn sm p" data-a="new">${ic('plus')}Nová</button></div><div class="kslist"></div></div>
  <section class="ksm"><div class="ksem"><div>${ic('room')}<b>Vyber alebo založ miestnosť</b><span>Miestnosť môže byť len pre teba, pre dvoch alebo pre skupinu – so spoločným plátnom, chatom a prílohami.</span><button class="btn p" data-a="new">${ic('plus')}Nová miestnosť</button></div></div>
   <div class="ksroom" hidden><header class="ksh"><div class="kshn"><h2></h2><span></span></div><div class="ksmem"></div><button class="btn sm ksclr" data-a="clchat" title="Vymazať správy v chate">${ic('tr')}Vymazať chat</button><button class="btn sm" data-a="edit">${ic('ed')}Upraviť</button></header>
    <div class="ksbody"><div class="ksboard"><div class="kstools"></div><div class="kscw"><canvas></canvas></div></div>
     <div class="kschat"><div class="ksmsgs"></div><div class="ksatt" hidden></div><form class="kscomp"><label class="ksclip" title="Priložiť súbor">${ic('clip')}<input type="file" multiple hidden></label><textarea rows="1" placeholder="Napíš správu…"></textarea><button class="kssend" title="Odoslať">${ic('send')}</button></form></div></div></div></section>`;
  ROOT.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
    if(k==='new')dlg();else if(k==='edit')dlg(S.ksRoom);else if(k==='open'){S.ksRoom=a.dataset.id;seen(a.dataset.id);update(true)}
    else if(k==='tool'){T.tool=a.dataset.t;tools()}else if(k==='col'){T.c=a.dataset.c;T.tool='pen';tools()}else if(k==='w'){T.w=+a.dataset.w;tools()}
    else if(k==='dmsg')del(a.dataset.id);else if(k==='clchat')clearChat();else if(k==='undo')undo();else if(k==='zi')KS_ZOOM(1.25);else if(k==='zo')KS_ZOOM(.8);else if(k==='zfit')KS_ZOOM(0);else if(k==='clear')clearAsk();else if(k==='bgoff')setBg('');
    else if(k==='tobg')setBg(a.dataset.id);else if(k==='att')openAtt(a.dataset.id);else if(k==='rmatt'){PEND.splice(+a.dataset.i,1);pendDraw()}});
  const f=ROOT.querySelector('.kscomp'),ta=f.querySelector('textarea');
  f.onsubmit=e=>{e.preventDefault();send()};ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}});
  ta.addEventListener('input',()=>{ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px'});
  ta.addEventListener('paste',e=>{const fl=[...(e.clipboardData||{}).files||[]];if(fl.length){e.preventDefault();addFiles(fl)}});
  f.querySelector('input[type=file]').onchange=e=>{addFiles([...e.target.files]);e.target.value=''};
  const ch=ROOT.querySelector('.kschat');ch.addEventListener('dragover',e=>{e.preventDefault();ch.classList.add('ov')});ch.addEventListener('dragleave',()=>ch.classList.remove('ov'));ch.addEventListener('drop',e=>{e.preventDefault();ch.classList.remove('ov');addFiles([...e.dataTransfer.files])});
  canvasInit();return ROOT}

// ---------- zoznam, hlavička, chat ----------
function update(force){const R=root();const L=rooms();if(S.ksRoom&&!L.some(r=>r.id===S.ksRoom))S.ksRoom='';if(!S.ksRoom&&L.length&&innerWidth>900)S.ksRoom=L[0].id;
  R.querySelector('.kslist').innerHTML=L.length?L.map(r=>{const m=msgs(r.id),lm=m[m.length-1],u=r.id===S.ksRoom?0:unread(r.id);const others=(r.mem||[]).filter(x=>x!==me());
    return `<button class="ksr${r.id===S.ksRoom?' on':''}" data-a="open" data-id="${r.id}"><span class="ksra">${others.length?others.slice(0,3).map(l=>av(l,26)).join(''):av(me(),26)}</span><span class="ksrt"><b data-notr>${esc(r.name||'Miestnosť')}</b><small>${lm?esc((lm.by===me()?'Ty: ':first(lm.by)+': ')+(lm.t||(lm.att?'📎 '+lm.att.n:''))):esc(kindOf(r))}</small></span>${u?`<i>${u}</i>`:lm?`<em>${tm(lm.at)}</em>`:''}</button>`}).join(''):'<p class="ksnone">Zatiaľ žiadna miestnosť.</p>';
  const r=S.items[S.ksRoom];R.querySelector('.ksem').hidden=!!r;R.querySelector('.ksroom').hidden=!r;R.classList.toggle('inroom',!!r);if(!r)return;
  R.querySelector('.kshn h2').textContent=r.name||'Miestnosť';R.querySelector('.kshn span').textContent=kindOf(r);
  R.querySelector('.ksmem').innerHTML=(r.mem||[]).map(l=>`<span title="${esc(nm(l))}">${av(l,28)}</span>`).join('');
  if(force||LASTROOM!==S.ksRoom){LASTROOM=S.ksRoom;PEND=[];pendDraw()}
  chat(force);tools();draw();seen(S.ksRoom)}
function chat(force){const box=ROOT.querySelector('.ksmsgs');const atB=box.scrollHeight-box.scrollTop-box.clientHeight<60;const M=msgs(S.ksRoom);const r=S.items[S.ksRoom]||{};
  let prev=null;box.innerHTML=M.length?M.map(m=>{const mine=m.by===me(),grp=prev&&prev.by===m.by&&(new Date(m.at)-new Date(prev.at))<5*60e3;prev=m;const a=m.att;
    const at=a?(a.type&&a.type.startsWith('image/')?`<button class="ksimg" data-a="att" data-id="${m.id}"><img src="${a.data}" alt="${esc(a.n)}"></button><span class="ksimga"><button data-a="tobg" data-id="${m.id}" title="Položiť ako podklad na plátno">${ic('img')}${r.bg===m.id?'na plátne':'na plátno'}</button></span>`:`<button class="ksfile" data-a="att" data-id="${m.id}">${ic('clip')}<span>${esc(a.n)}</span><small>${Math.round((a.size||0)/1024)} kB</small></button>`):'';
    return `<div class="ksmsg${mine?' me':''}${grp?' grp':''}">${!mine&&!grp?`<span class="ksma">${av(m.by,26)}</span>`:'<span class="ksma"></span>'}<div>${!mine&&!grp?`<b>${esc(first(m.by))}</b>`:''}${m.t?`<p>${esc(m.t).replace(/\n/g,'<br>')}</p>`:''}${at}<small>${tm(m.at)}${mine?`<button class="ksdm" data-a="dmsg" data-id="${m.id}" title="Zmazať správu">${ic('x')}</button>`:''}</small></div></div>`}).join(''):`<p class="ksnomsg">Tu je spoločný chat miestnosti. Môžeš priložiť obrázok alebo súbor a obrázok položiť na plátno.</p>`;
  if(atB||force)box.scrollTop=box.scrollHeight}

// ---------- prílohy ----------
let PEND=[];
async function shrink(f){if(!/^image\/(jpeg|png|webp)$/.test(f.type))return null;const bm=await createImageBitmap(f);const k=Math.min(1,1800/Math.max(bm.width,bm.height));const c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82)}
const rd=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)});
async function addFiles(fl){for(const f of fl){try{let data=await shrink(f),type=data?'image/jpeg':f.type||'application/octet-stream';if(!data){if(f.size>600*1024){toast(`${f.name}: súbor je väčší ako 0,6 MB – vlož ho radšej do projektu`);continue}data=await rd(f)}
    if(data.length>850000){toast(`${f.name}: obrázok je príliš veľký`);continue}PEND.push({n:f.name,type,size:Math.round(data.length*.75),data})}catch(e){toast('Súbor sa nepodarilo načítať')}}pendDraw()}
function pendDraw(){const b=ROOT&&ROOT.querySelector('.ksatt');if(!b)return;b.hidden=!PEND.length;b.innerHTML=PEND.map((a,i)=>`<span class="kspa">${a.type.startsWith('image/')?`<img src="${a.data}" alt="">`:ic('clip')}<em>${esc(a.n)}</em><button data-a="rmatt" data-i="${i}" title="Odobrať">${ic('x')}</button></span>`).join('')}
function send(){const ta=ROOT.querySelector('.kscomp textarea');const t=ta.value.trim();if(!t&&!PEND.length)return;const room=S.ksRoom;if(!room)return;
  const P=PEND.splice(0);if(t||!P.length)save(uid(),{kind:'rmsg',room,t,by:me(),at:new Date().toISOString(),...(P.length&&t?{att:P.shift()}:{})});
  P.forEach((a,i)=>save(uid(),{kind:'rmsg',room,t:'',att:a,by:me(),at:new Date(Date.now()+i+1).toISOString()}));ta.value='';ta.style.height='auto';pendDraw()}
function openAtt(id){const m=S.items[id];if(!m||!m.att)return;fetch(m.att.data).then(r=>r.blob()).then(b=>{const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;if(!b.type.startsWith('image/')&&b.type!=='application/pdf')a.download=m.att.n;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)})}
function setBg(id){const r=S.items[S.ksRoom];if(!r)return;save(S.ksRoom,{...r,bg:id||''})}

// ---------- plátno ----------
let cv,cx,fit={k:1,ox:0,oy:0};const VW={};const vw=()=>VW[S.ksRoom]||(VW[S.ksRoom]={z:1,x:0,y:0});let PTR=new Map(),pinch=null,pan=null,SPACE=false;
addEventListener('keydown',e=>{if(e.code==='Space'&&S.view==='kons'&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')){SPACE=true;if(cv)cv.style.cursor='grab';e.preventDefault()}});addEventListener('keyup',e=>{if(e.code==='Space'){SPACE=false;if(ROOT)tools()}});
function canvasInit(){cv=ROOT.querySelector('canvas');cx=cv.getContext('2d');
  const dev=e=>{const b=cv.getBoundingClientRect();return [(e.clientX-b.left)*devicePixelRatio,(e.clientY-b.top)*devicePixelRatio]};
  const pos=e=>{const [x,y]=dev(e);return [Math.round((x-fit.ox)/fit.k),Math.round((y-fit.oy)/fit.k)]};
  const zoomAt=(px,py,f)=>{const V=vw(),z=Math.max(.25,Math.min(8,V.z*f));const bx=(px-fit.ox)/fit.k,by=(py-fit.oy)/fit.k;const k0=fit.k/V.z,k1=k0*z;V.z=z;V.x=px-bx*k1-fit.bx0;V.y=py-by*k1-fit.by0;draw();zoomLbl()};
  cv.addEventListener('wheel',e=>{if(!S.ksRoom)return;e.preventDefault();const [px,py]=dev(e);if(e.shiftKey||(!e.ctrlKey&&Math.abs(e.deltaX)>Math.abs(e.deltaY))){const V=vw();V.x-=(e.deltaX||e.deltaY)*devicePixelRatio;draw();return}zoomAt(px,py,Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)))},{passive:false});
  cv.addEventListener('pointerdown',e=>{if(!S.ksRoom)return;cv.setPointerCapture(e.pointerId);PTR.set(e.pointerId,dev(e));
    if(PTR.size===2){cur=null;const [a,b]=[...PTR.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2};draw();return}
    if(T.tool==='hand'||SPACE||e.button===1||e.button===2){pan={x:e.clientX,y:e.clientY};cv.style.cursor='grabbing';return}
    const p=pos(e);if(T.tool==='er'){erase(p);cur={er:1};return}cur={c:T.c,w:T.w,p:[...p]};draw()});
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('pointermove',e=>{if(PTR.has(e.pointerId))PTR.set(e.pointerId,dev(e));
    if(pinch&&PTR.size===2){const [a,b]=[...PTR.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;const V=vw();V.x+=mx-pinch.cx;V.y+=my-pinch.cy;draw();zoomAt(mx,my,d/pinch.d);pinch={d,cx:mx,cy:my};return}
    if(pan){const V=vw();V.x+=(e.clientX-pan.x)*devicePixelRatio;V.y+=(e.clientY-pan.y)*devicePixelRatio;pan={x:e.clientX,y:e.clientY};draw();return}
    if(!cur)return;const p=pos(e);if(cur.er){erase(p);return}const n=cur.p.length;if(Math.abs(cur.p[n-2]-p[0])+Math.abs(cur.p[n-1]-p[1])<2)return;cur.p.push(...p);draw()});
  const end=e=>{PTR.delete(e.pointerId);if(pinch){if(PTR.size<2)pinch=null;return}if(pan){pan=null;tools();return}if(!cur)return;const c=cur;cur=null;if(c.er||c.p.length<4){if(!c.er&&c.p.length===2){c.p.push(c.p[0]+1,c.p[1]+1)}else{draw();return}}save(uid(),{kind:'rstk',room:S.ksRoom,c:c.c,w:c.w,p:c.p,by:me(),at:new Date().toISOString()})};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  new ResizeObserver(()=>draw()).observe(ROOT.querySelector('.kscw'));
  KS_ZOOM=(f)=>{if(f===0){VW[S.ksRoom]={z:1,x:0,y:0};draw();zoomLbl();return}zoomAt(cv.width/2,cv.height/2,f)}}
let KS_ZOOM=()=>{};const zoomLbl=()=>{const e=ROOT&&ROOT.querySelector('.kszl');if(e)e.textContent=Math.round(vw().z*100)+' %'};
function erase(p){const r=14/fit.k*devicePixelRatio;strokes(S.ksRoom).forEach(s=>{for(let i=0;i<s.p.length;i+=2)if(Math.abs(s.p[i]-p[0])<r+s.w&&Math.abs(s.p[i+1]-p[1])<r+s.w){del(s.id);break}})}
function undo(){const L=strokes(S.ksRoom).filter(s=>s.by===me());if(L.length)del(L[L.length-1].id)}
function clearAsk(){modal(`<h2>Vymazať celé plátno?</h2><p class="dim">Zmiznú kresby všetkých členov miestnosti. Prílohy v chate ostanú.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p pjred" onclick="closeModal();KONZ.clear()">Vymazať</button></div></div>`)}
function tools(){const b=ROOT.querySelector('.kstools');const r=S.items[S.ksRoom]||{};
  b.innerHTML=`<div class="kstg">${COLS.map(c=>`<button class="kscol${T.tool==='pen'&&T.c===c?' on':''}" data-a="col" data-c="${c}" style="--c:${c}" title="Pero"></button>`).join('')}</div><i></i>
   <div class="kstg">${[2,4,8].map(w=>`<button class="ksw${T.w===w?' on':''}" data-a="w" data-w="${w}" title="Hrúbka"><span style="width:${w+2}px;height:${w+2}px"></span></button>`).join('')}</div><i></i>
   <button class="kstb${T.tool==='hand'?' on':''}" data-a="tool" data-t="hand" title="Posúvať plátno (alebo podrž medzerník, prostredné tlačidlo, dva prsty)">${ic('hand')}</button><button class="kstb${T.tool==='er'?' on':''}" data-a="tool" data-t="er" title="Guma – ťahaj cez čiaru">${ic('er')}</button><button class="kstb" data-a="undo" title="Späť – vráti tvoju poslednú čiaru">${ic('un')}</button><span class="ksgrow"></span><span class="kstg kszm"><button class="kstb" data-a="zo" title="Oddialiť">−</button><button class="kstb kszl" data-a="zfit" title="Celé plátno">${Math.round(vw().z*100)} %</button><button class="kstb" data-a="zi" title="Priblížiť (alebo koliesko myši)">+</button></span><i></i>
   ${r.bg?`<button class="kstb wide" data-a="bgoff" title="Odobrať podklad z plátna">${ic('img')}Odobrať podklad</button>`:''}<button class="kstb" data-a="clear" title="Vymazať plátno">${ic('tr')}</button>`;
  cv.style.cursor=T.tool==='er'?'cell':T.tool==='hand'?'grab':'crosshair'}
function line(s){if(!s.p||s.p.length<2)return;cx.strokeStyle=s.c||'#fff';cx.lineWidth=(s.w||3)*fit.k;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();const P=s.p,X=i=>fit.ox+P[i]*fit.k,Y=i=>fit.oy+P[i+1]*fit.k;cx.moveTo(X(0),Y(0));
  if(P.length<6){for(let i=2;i<P.length;i+=2)cx.lineTo(X(i),Y(i))}else{for(let i=2;i<P.length-2;i+=2){const mx=(X(i)+X(i+2))/2,my=(Y(i)+Y(i+2))/2;cx.quadraticCurveTo(X(i),Y(i),mx,my)}cx.lineTo(X(P.length-2),Y(P.length-2))}cx.stroke()}
function draw(){if(!cv||!S.ksRoom)return;const w=ROOT.querySelector('.kscw'),W=Math.max(10,w.clientWidth),H=Math.max(10,w.clientHeight),d=devicePixelRatio||1;
  if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d);cv.style.width=W+'px';cv.style.height=H+'px'}
  const k0=Math.min(cv.width/BW,cv.height/BH),V=vw(),k=k0*V.z;const bx0=(cv.width-BW*k0)/2,by0=(cv.height-BH*k0)/2;fit={k,ox:bx0+V.x,oy:by0+V.y,bx0,by0};
  cx.fillStyle='#16171a';cx.fillRect(0,0,cv.width,cv.height);
  cx.fillStyle='rgba(255,255,255,.04)';const g=50*k;for(let x=fit.ox%g;x<cv.width;x+=g)for(let y=fit.oy%g;y<cv.height;y+=g)cx.fillRect(x-1,y-1,2,2);
  const r=S.items[S.ksRoom]||{},bm=r.bg&&S.items[r.bg]&&S.items[r.bg].att;if(bm){let im=bgImg[r.bg];if(!im){im=new Image();im.onload=()=>draw();im.src=bm.data;bgImg[r.bg]=im}if(im.complete&&im.naturalWidth){const s=Math.min(BW*.94/im.naturalWidth,BH*.94/im.naturalHeight),iw=im.naturalWidth*s,ih=im.naturalHeight*s;cx.globalAlpha=.92;cx.drawImage(im,fit.ox+(BW-iw)/2*k,fit.oy+(BH-ih)/2*k,iw*k,ih*k);cx.globalAlpha=1}}
  strokes(S.ksRoom).forEach(line);if(cur&&!cur.er)line(cur)}

// ---------- miestnosť: založiť / upraviť ----------
function dlg(id){const r=id?{...S.items[id]}:{kind:'room',name:'',mem:[me()]};const P=Object.values(people()).filter(p=>p.login!==me()&&p.active!==0).sort((a,b)=>String(a.name).localeCompare(String(b.name),'sk'));
  modal(`<h2>${id?'Upraviť miestnosť':'Nová miestnosť'}</h2><form id="ksf" class="ksform"><div class="f"><label>Názov</label><input name="name" value="${esc(r.name)}" placeholder="napr. Krov RD Tóth, Porada projekcie" required></div>
    <div class="f"><label>Kto bude v miestnosti</label><div class="kspick"><span class="kspme">${av(me(),26)}<b>${esc(nm(me()))}</b><small>ty</small></span>${P.map(p=>`<label><input type="checkbox" name="m" value="${esc(p.login)}"${(r.mem||[]).includes(p.login)?' checked':''}>${av(p.login,26)}<b data-notr>${esc(p.name||p.login)}</b></label>`).join('')}</div><small class="dim" id="ksk"></small></div>
    <div class="mfoot">${id&&r.by===me()?`<button type="button" class="btn pjred" id="ksdel">${ic('tr')}Zmazať</button>`:'<div></div>'}<div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">${id?'Uložiť':'Založiť'}</button></div></div></form>`);
  const f=document.getElementById('ksf');const k=()=>{const n=f.querySelectorAll('[name=m]:checked').length+1;document.getElementById('ksk').textContent=n===1?'Len pre teba – súkromná miestnosť.':n===2?'Pre dvoch.':`Skupina – ${n} ľudia.`};f.querySelectorAll('[name=m]').forEach(x=>x.onchange=k);k();
  f.onsubmit=e=>{e.preventDefault();const mem=[me(),...[...f.querySelectorAll('[name=m]:checked')].map(x=>x.value)];const nid=id||uid();const o={...r,kind:'room',name:f.name.value.trim()||'Miestnosť',mem};if(!id){o.by=me();o.at=new Date().toISOString()}closeModal();S.ksRoom=nid;save(nid,o);setTimeout(()=>update(true),50)};
  const d=document.getElementById('ksdel');if(d)d.onclick=()=>modal(`<h2>Zmazať miestnosť?</h2><p class="dim">Miestnosť <b>${esc(r.name)}</b> zmizne všetkým členom aj s plátnom a chatom.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="KONZ.edit('${id}')">Zrušiť</button><button class="btn p pjred" onclick="closeModal();KONZ.del('${id}')">Zmazať</button></div></div>`);
  setTimeout(()=>f.name.focus(),30)}
function clearChat(){const r=S.items[S.ksRoom]||{};const own=r.by===me();const n=msgs(S.ksRoom).filter(m=>own||m.by===me()).length;if(!n){toast('Nemáš tu žiadne správy na zmazanie');return}
  modal(`<h2>Vymazať chat?</h2><p class="dim">${own?'Zmažú sa všetky správy a prílohy v tejto miestnosti – všetkým členom.':'Zmažú sa tvoje správy a prílohy v tejto miestnosti ('+n+'). Celý chat môže vymazať ten, kto miestnosť založil.'} Plátno ostane.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p pjred" onclick="closeModal();KONZ.clearChat()">Vymazať</button></div></div>`)}
function delRoom(id){msgs(id).forEach(m=>del(m.id));strokes(id).forEach(s=>del(s.id));del(id);S.ksRoom=''}

// ---------- zapojenie do appky ----------
window.vKons=function(){return '<div class="pj ksp" id="ksHost"></div>'};
let known=null;
function mount(){const h=document.getElementById('ksHost');if(!h)return;const R=root();if(R.parentNode!==h)h.appendChild(R);
  const ids=rooms().map(r=>r.id).join(',');if(known!==null&&ids!==known&&ids.split(',').some(x=>x&&!known.split(',').includes(x))&&window.SRV_SYNC)SRV_SYNC(true);known=ids;update()}
(function obs(){const m=document.getElementById('main');if(!m)return setTimeout(obs,200);new MutationObserver(()=>{if(S.view==='kons')mount()}).observe(m,{childList:true})})();
setInterval(()=>{if(S.view==='kons'&&!document.hidden&&!cur&&window.SRV_SYNC)SRV_SYNC()},3000);
let lastSig='';setInterval(()=>{if(S.view!=='kons'||!ROOT||!ROOT.isConnected)return;const sig=Object.keys(S.items).length+'|'+all('rmsg').length+'|'+all('rstk').length+'|'+JSON.stringify(S.items[S.ksRoom]||{}).length;if(sig!==lastSig){lastSig=sig;if(!cur)update()}},700);
window.KONZ={clearChat:()=>{const r=S.items[S.ksRoom]||{};msgs(S.ksRoom).filter(m=>r.by===me()||m.by===me()).forEach(m=>del(m.id));toast('Chat vymazaný')},edit:dlg,del:delRoom,clear:()=>strokes(S.ksRoom).forEach(s=>del(s.id)),unread:()=>rooms().reduce((n,r)=>n+unread(r.id),0)};

// ---------- štýly ----------
const st=document.createElement('style');st.textContent=`
html body main#main:has(.ksp){max-width:none!important;padding-bottom:16px!important}
.ks{display:grid;grid-template-columns:280px minmax(0,1fr);gap:14px;height:calc(100vh - 80px);height:calc(100dvh - 80px);min-height:520px}
.ksi{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.ks .btn .ksi,.ksform .btn .ksi{margin-right:6px}
.ksl{display:flex;flex-direction:column;min-height:0;border-radius:16px;background:#131416;padding:14px 10px 10px}
.kslh{display:flex;align-items:center;gap:8px;padding:0 6px 10px}.kslh h1{margin:0;font-size:20px;flex:1}
.kslist{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:2px;scrollbar-width:thin}
.ksr{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;padding:8px;border-radius:10px;min-width:0}.ksr:hover{background:rgba(255,255,255,.04)}.ksr.on{background:rgba(215,183,121,.1)}
.ksra{display:flex;flex:none}.ksra .ksav+.ksav{margin-left:-10px}.ksra .ksav{box-shadow:0 0 0 2px #131416}
.ksrt{flex:1;min-width:0;display:flex;flex-direction:column}.ksrt b{font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ksrt small{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ksr i{font-style:normal;font-size:11px;font-weight:600;color:#1d170c;background:#d7b779;border-radius:9px;padding:0 7px;line-height:18px}.ksr em{font-style:normal;font-size:11px;color:#6f747c}
.ksnone{padding:10px;font-size:13px;color:var(--muted)}
.ksav{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;object-fit:cover;flex:none;background:#2a2d32;color:#c9ccd1;font-weight:600}
.ksm{min-width:0;min-height:0;display:flex;flex-direction:column}
.ksem{flex:1;display:grid;place-items:center;border-radius:16px;background:#131416;text-align:center}.ksem>div{display:flex;flex-direction:column;align-items:center;gap:10px;max-width:380px;padding:30px}.ksem .ksi{width:40px;height:40px;color:#d7b779;stroke-width:1.3}.ksem b{font-size:17px}.ksem span{font-size:13.5px;color:var(--muted);line-height:1.5}
.ksroom{flex:1;display:flex;flex-direction:column;min-height:0;gap:10px}.ksroom[hidden],.ksem[hidden]{display:none}
.ksh{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:16px;background:#131416}.kshn{flex:1;min-width:0}.kshn h2{margin:0;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kshn span{font-size:12px;color:var(--muted)}
.ksmem{display:flex}.ksmem span+span{margin-left:-8px}.ksmem .ksav{box-shadow:0 0 0 2px #131416}
.ksbody{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:10px}
.ksboard{min-height:0;display:flex;flex-direction:column;border-radius:16px;background:#131416;overflow:hidden}
.kstools{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.05)}.kstools>i{width:1px;height:20px;background:rgba(255,255,255,.08)}.ksgrow{flex:1}
.kstg{display:flex;gap:4px}
.kscol{all:unset;cursor:pointer;width:20px;height:20px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.3)}.kscol.on{box-shadow:0 0 0 2px #131416,0 0 0 4px var(--c)}
.ksw{all:unset;cursor:pointer;width:26px;height:26px;border-radius:7px;display:grid;place-items:center}.ksw span{border-radius:50%;background:#c9ccd1}.ksw.on{background:rgba(255,255,255,.08)}
.kstb{all:unset;cursor:pointer;height:28px;min-width:28px;border-radius:7px;display:inline-flex;align-items:center;justify-content:center;gap:6px;color:#aeb3b9;font-size:12.5px}.kstb.wide{padding:0 9px}.kszm .kstb{font-size:15px}.kszl{font-size:11.5px!important;min-width:46px;color:#8f949b}.kstb:hover{background:rgba(255,255,255,.06);color:#fff}.kstb.on{background:rgba(215,183,121,.14);color:#efe3c8}
.kscw{flex:1;min-height:0;position:relative}.kscw canvas{position:absolute;inset:0;touch-action:none;display:block}
.kschat{min-height:0;display:flex;flex-direction:column;border-radius:16px;background:#131416;overflow:hidden;transition:box-shadow .12s}.kschat.ov{box-shadow:inset 0 0 0 2px rgba(215,183,121,.5)}
.ksmsgs{flex:1;overflow-y:auto;padding:12px 10px;display:flex;flex-direction:column;gap:4px;scrollbar-width:thin}
.ksnomsg{margin:auto;text-align:center;font-size:12.5px;color:var(--muted);max-width:240px;line-height:1.5}
.ksmsg{display:flex;gap:7px;align-items:flex-end;margin-top:6px}.ksmsg.grp{margin-top:0}.ksma{width:26px;flex:none}
.ksmsg>div{max-width:82%;display:flex;flex-direction:column;align-items:flex-start;gap:3px}.ksmsg b{font-size:11.5px;color:var(--muted);font-weight:500;margin-left:2px}
.ksmsg p{margin:0;padding:7px 11px;border-radius:14px 14px 14px 4px;background:#1f2125;font-size:13.5px;line-height:1.45;word-break:break-word}
.ksmsg small{font-size:10.5px;color:#5f646c;margin:0 4px;display:inline-flex;align-items:center;gap:4px}.ksdm{all:unset;cursor:pointer;opacity:0;color:#8f949b;display:inline-grid;place-items:center}.ksmsg:hover .ksdm{opacity:1}.ksdm:hover{color:#e2685c}.ksdm .ksi{width:12px;height:12px}@media(pointer:coarse){.ksdm{opacity:.6}}
.ksmsg.me{justify-content:flex-end}.ksmsg.me .ksma{display:none}.ksmsg.me>div{align-items:flex-end}.ksmsg.me p{background:linear-gradient(180deg,#d7b779,#c09a57);color:#1d170c;border-radius:14px 14px 4px 14px}
.ksimg{all:unset;cursor:zoom-in;display:block;border-radius:12px;overflow:hidden;max-width:220px}.ksimg img{display:block;max-width:220px;max-height:180px;object-fit:cover}
.ksimga button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;font-size:11px;color:#9ea3aa;padding:2px 6px;border-radius:6px}.ksimga button:hover{color:#efe3c8;background:rgba(255,255,255,.05)}.ksimga .ksi{width:13px;height:13px}
.ksfile{all:unset;cursor:pointer;display:flex;align-items:center;gap:8px;padding:8px 11px;border-radius:12px;background:#1f2125;font-size:12.5px;max-width:240px}.ksfile span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ksfile small{color:var(--muted)}.ksfile:hover{background:#26292e}
.ksatt{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px 0}.ksatt[hidden]{display:none}.kspa{display:inline-flex;align-items:center;gap:6px;padding:4px 4px 4px 6px;border-radius:9px;background:#1f2125;font-size:11.5px;max-width:180px}.kspa img{width:26px;height:26px;border-radius:5px;object-fit:cover}.kspa em{font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kspa button{all:unset;cursor:pointer;color:#8f949b;display:grid;place-items:center}.kspa .ksi{width:13px;height:13px}
.kscomp{display:flex;align-items:flex-end;gap:6px;padding:10px;border-top:1px solid rgba(255,255,255,.05)}
.kscomp textarea{flex:1;resize:none;min-height:36px;max-height:120px;padding:8px 12px!important;border-radius:12px!important;background:#1b1c1f!important;border:1px solid rgba(255,255,255,.06)!important;font:inherit;font-size:13.5px;color:var(--ink);box-sizing:border-box}
.ksclip,.kssend{all:unset;cursor:pointer;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;color:#9ea3aa;flex:none}.ksclip:hover{background:rgba(255,255,255,.06);color:#fff}.kssend{background:#d7b779;color:#1d170c}.kssend:hover{background:#e2c48a}
.ksform .f{margin-bottom:14px}.kspick{display:flex;flex-direction:column;gap:2px;max-height:300px;overflow:auto;border-radius:10px;background:rgba(255,255,255,.02);padding:4px}
.kspick label,.kspme{display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:8px;cursor:pointer}.kspick label:hover{background:rgba(255,255,255,.04)}.kspick b{font-size:13.5px;font-weight:500;flex:1}.kspme{cursor:default}.kspme small{font-size:11.5px;color:var(--muted)}
.kspick input{accent-color:#d7b779;width:16px;height:16px}
@media(max-width:1250px){.ksbody{grid-template-columns:minmax(0,1fr) 280px}.ks{grid-template-columns:240px minmax(0,1fr)}}
@media(max-width:900px){.ks{grid-template-columns:1fr;height:auto}.ks.inroom .ksl{display:none}.ks:not(.inroom) .ksm{display:none}.ksbody{grid-template-columns:1fr;grid-template-rows:60vh 50vh}}
`;document.head.appendChild(st);
})();
