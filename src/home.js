/* LNStatik – Úvod: osobný prehľad podľa oprávnení a toho, s čím človek pracuje najviac */
(function(){
const U=()=>(window.PJ&&PJ.util)||null;
const me=()=>(window.AUTH&&AUTH.me)||null;
const srv=()=>!!(window.AUTH&&AUTH.srv);
const can=k=>!srv()||AUTH.can(k);
const isAdm=()=>!srv()||AUTH.admin;
const pad=n=>String(n).padStart(2,'0');
const todayS=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const dayDiff=(a,b)=>Math.round((new Date(a.slice(0,10)+'T12:00')-new Date(b.slice(0,10)+'T12:00'))/864e5);
function firstName(){const m=me();if(!m)return '';const w=String(m.name||'').trim().split(/\s+/).filter(Boolean);if(!w.length)return '';return m.lang==='hu'?w[w.length-1]:w[0]}
function when(d){if(!d)return '';const t=todayS(),day=d.slice(0,10),tm=d.length>10?d.slice(11,16):'';const n=dayDiff(t,day);
  if(n===0)return tm?`dnes ${tm}`:'dnes';if(n===1)return 'včera';if(n>1&&n<7)return `pred ${n} dňami`;return fd(day)}
function initials(login,name){const p=window.PEOPLE&&PEOPLE[login];if(p&&p.photo)return `<img class="hav" src="${esc(p.photo)}" alt="">`;
  const s=login&&/^[a-z]{1,6}$/i.test(login)?login.toUpperCase():String(name||'?').split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();return `<span class="hav">${esc(s)}</span>`}

// ---------- údaje ----------
function data(){const u=U();const all=pList().filter(p=>!(srv()&&AUTH.admin)||((p.ws==='private')===(S.pWs==='private')));
  const login=me()?me().login:'',name=me()?me().name:'';
  const cps=all.filter(u.isCP),zks=all.filter(p=>!u.isCP(p));
  const act=p=>u.stateOf(p).act;
  // aktivita: záznamy na časovej osi
  const feed=[];all.forEach(p=>(p.log||[]).forEach(l=>feed.push({p,l,d:String(l.d||'')})));feed.sort((a,b)=>b.d.localeCompare(a.d));
  const mine=p=>(login&&(p.log||[]).some(l=>l.by===login))||(name&&(p.rep||{}).name===name);
  const lastD=p=>{const L=(p.log||[]).filter(l=>!login||!srv()||l.by===login).map(l=>String(l.d||'')).sort();return L[L.length-1]||String(p.created||'')};
  const recent=all.filter(p=>!srv()||isAdm()||mine(p)).filter(act).sort((a,b)=>lastD(b).localeCompare(lastD(a))).slice(0,6);
  // s čím pracuje najviac (posledných 90 dní)
  const lim=(()=>{const d=new Date();d.setDate(d.getDate()-90);return d.toISOString().slice(0,10)})();
  let wCp=0,wZk=0;feed.forEach(f=>{if(f.d<lim)return;if(login&&srv()&&f.l.by!==login)return;if(u.isCP(f.p))wCp++;else wZk++});
  if(!wCp&&!wZk){wCp=can('cp.create')&&!can('zk.phase')?1:0;wZk=can('zk.view')?.5:0}
  const t=todayS();
  const dl=all.filter(p=>p.deadline&&act(p)).map(p=>({p,n:dayDiff(p.deadline,t)})).filter(x=>x.n<=21).sort((a,b)=>a.n-b.n);
  return {all,cps,zks,act,feed,recent,cpFirst:wCp>wZk,dl,t}}

// ---------- hlavička ----------
function truss(){const c='#E0A867';
  // Prattov väzník: horné uzly v štvrtinách, zvislice, diagonály klesajú k stredu; kĺby vo všetkých uzloch
  const B=[[0,170],[105,170],[210,170],[315,170],[420,170]],T=[[105,105],[210,40],[315,105]];
  const ln=(a,b,w,o)=>`<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}"/>`;
  const chords=ln(B[0],T[0],2.2,.6)+ln(T[0],T[1],2.2,.6)+ln(T[1],T[2],2.2,.6)+ln(T[2],B[4],2.2,.6)+ln(B[0],B[4],2.2,.6);
  const web=ln(B[1],T[0],1.5,.38)+ln(B[2],T[1],1.5,.38)+ln(B[3],T[2],1.5,.38)+ln(T[0],B[2],1.5,.38)+ln(T[2],B[2],1.5,.38);
  const nodes=[...B,...T].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#17171A" stroke="${c}" stroke-opacity=".8" stroke-width="1.4"/>`).join('');
  const gnd=(x,y)=>`<path d="M${x-18} ${y} H${x+18}" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/>${[0,1,2,3,4].map(k=>`<path d="M${x-16+k*8} ${y} l-6 7" stroke="#fff" stroke-opacity=".18" stroke-width="1"/>`).join('')}`;
  const pin=`<path d="M0 173.5 L-11 191 H11 Z" fill="none" stroke="${c}" stroke-opacity=".7" stroke-width="1.5" stroke-linejoin="round"/>${gnd(0,191)}`;
  const rol=`<path d="M420 173.5 L409 188 H431 Z" fill="none" stroke="${c}" stroke-opacity=".7" stroke-width="1.5" stroke-linejoin="round"/><circle cx="413" cy="191.5" r="3" fill="none" stroke="${c}" stroke-opacity=".7" stroke-width="1.2"/><circle cx="427" cy="191.5" r="3" fill="none" stroke="${c}" stroke-opacity=".7" stroke-width="1.2"/>${gnd(420,195)}`;
  return `<g transform="translate(60,30)" fill="none" stroke-linecap="round" stroke-linejoin="round">${web}${chords}${pin}${rol}${nodes}</g>`}
function hero(D){const now=new Date();const hr=now.getHours();const gr=hr<10?'Dobré ráno':hr<18?'Dobrý deň':'Dobrý večer';
  const dt=(s=>s[0].toUpperCase()+s.slice(1))(now.toLocaleDateString(window.LANG==='hu'?'hu-HU':'sk-SK',{weekday:'long',day:'numeric',month:'long'}));
  const grid=Array.from({length:25},(_,i)=>`<path d="M${i*50} 0V320"/>`).join('')+Array.from({length:7},(_,i)=>`<path d="M0 ${i*50}H1200"/>`).join('');
  const kick=srv()?`TECTUM NOVUM${me()&&me().roleName?' · '+esc(me().roleName):''}`:'LN · Statik, drevené konštrukcie';
  return `<section class="hh"><svg class="hbg" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="hhg" cx="85%" cy="10%" r="70%"><stop offset="0" stop-color="#3A2F25"/><stop offset="1" stop-color="#17171A"/></radialGradient></defs><rect width="1200" height="320" fill="url(#hhg)"/><g stroke="#fff" stroke-opacity=".035" stroke-width="1">${grid}</g></svg>
   <svg class="htr" viewBox="36 62 470 176" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">${truss()}</svg>
   <div class="hhi"><div class="hkk"><i></i><span>${kick}</span></div><h1><span>${gr}</span>${firstName()?`, <span data-notr>${esc(firstName())}</span>`:''}.</h1><div class="hdt">${dt}</div></div></section>`}

// ---------- panely ----------
const openP=id=>`S.proj='${id}';S.pTpl=false;S.srvPage=null;go('projekty');scrollTo(0,0)`;
function row(p,sub,right){const u=U();const st=u.stateOf(p);
  return `<button class="hr" onclick="${openP(p.id)}"><i class="hk2 ${u.isCP(p)?'cp':'zk'}">${u.isCP(p)?'CP':'ZK'}</i><span class="hn"><b data-notr>${esc(u.fname(p))}</b><small>${sub||''}</small></span>${right!=null?right:`<i class="tag ${st.c}">${esc(st.n)}</i>`}</button>`}
function pRecent(D){if(!D.recent.length)return '';const login=me()?me().login:'';const u=U();
  return `<div class="hp"><div class="hph"><h3>Pokračuj, kde si skončil</h3></div><div class="h1l">${D.recent.map(p=>{const L=(p.log||[]).filter(l=>!login||!srv()||isAdm()||l.by===login).sort((a,b)=>String(b.d).localeCompare(String(a.d)))[0];const st=u.stateOf(p);
    return `<button class="h1r r" onclick="${openP(p.id)}"><i class="hk2 ${u.isCP(p)?'cp':'zk'}">${u.isCP(p)?'CP':'ZK'}</i>${name1(p,u)}<span class="h1x" data-notr>${L?esc(String(L.t||'')):''}</span><span class="h1w">${L?esc(when(String(L.d||''))):''}</span><span class="h1s">${esc(st.n)}</span></button>`}).join('')}</div></div>`}
const ago=(a,b)=>Math.max(0,dayDiff(a,b));
const dn=n=>n===1?'deň':n>1&&n<5?'dni':'dní';
const sentD=p=>(p.log||[]).filter(l=>/Odoslan/.test(String(l.t))).map(l=>String(l.d)).sort().pop()||String(p.created||'');
const lastAct=p=>(p.log||[]).map(l=>String(l.d||'')).sort().pop()||String(p.created||'');
const dlBadge=(p,t)=>{if(!p.deadline)return '<span class="hdl dim">bez termínu</span>';const n=dayDiff(p.deadline,t);return `<span class="hdl ${n<0?'bad':n<=7?'warn':''}">${esc(fd(p.deadline))}</span>`};
const fl=o=>`S.pFl=Object.assign({typ:'',st:'all',ph:'',rep:'',yr:'',mk:'',sort:'no'},${JSON.stringify(o).replace(/"/g,"'")});S.proj=null;S.pTpl=false;go('projekty')`;
function flow(items){return `<div class="hflow">${items.map((x,k)=>x?`${k&&!x.sep?'<i class="hfa">›</i>':''}${x.sep?'<i class="hfs"></i>':''}<button class="hfi" ${x.on?`onclick="${x.on}"`:'disabled'} style="--c:${x.c}"><b>${x.v}</b><span>${x.l}</span>${x.s?`<small>${x.s}</small>`:''}</button>`:'').join('')}</div>`}
const name1=(p,u)=>`<span class="h1n"><b data-notr>${esc(u.fname(p))}</b>${p.client?`<small data-notr>${esc(p.client)}</small>`:''}</span>`;
function pCp(D){if(!can('cp.view'))return '';const t=D.t,u=U();const by=s=>D.cps.filter(p=>(p.status||'rozprac')===s);
  const lim=(()=>{const d=new Date();d.setDate(d.getDate()-90);return d.toISOString().slice(0,10)})();
  const rz=by('rozprac'),po=by('poslana'),pr=by('prijata').filter(p=>String(p.created||'')>=lim),za=by('zamietnuta').filter(p=>String(p.created||'')>=lim);
  const avgW=po.length?Math.round(po.reduce((s,p)=>s+ago(t,sentD(p)),0)/po.length):0;
  const rate=pr.length+za.length?Math.round(pr.length/(pr.length+za.length)*100):null;
  const noZk=by('prijata').filter(p=>!p.zkId);
  const open=[...po.map(p=>({p,w:ago(t,sentD(p)),k:0})),...rz.map(p=>({p,w:ago(t,String(p.created||t)),k:1}))].sort((a,b)=>a.k-b.k||(a.k?String(a.p.deadline||'9').localeCompare(String(b.p.deadline||'9')):b.w-a.w));
  return `<div class="hp"><div class="hph"><h3>Cenové ponuky</h3><span class="pjsp"></span><button class="hlink" onclick="${fl({typ:'cp'})}">všetky</button>${can('cp.create')?`<button class="hplus" title="Nová cenová ponuka" onclick="go('projekty');setTimeout(()=>PJ.newDlg('cp'),50)">+</button>`:''}</div>
   ${flow([{v:rz.length,l:'rozpracované',c:'#E0A33A',on:rz.length?fl({typ:'cp',ph:'cp:rozprac'}):''},{v:po.length,l:'u klienta',s:po.length?`ø ${avgW} d`:'',c:'#6FA3D8',on:po.length?fl({typ:'cp',ph:'cp:poslana'}):''},{v:pr.length,l:'prijaté',s:'90 d',c:'#4FB57F',on:''},{v:za.length,l:'zamietnuté',s:'90 d',c:'#EE7B6A',on:''},{sep:1,v:rate==null?'–':rate+'%',l:'úspešnosť',c:'#B07CD8',on:''}])}
   ${noZk.length?`<div class="hwarn"><i></i><span><b>${noZk.length}</b> <span>${noZk.length===1?'prijatá ponuka bez projektu':'prijaté ponuky bez projektu'}</span>: <span data-notr>${noZk.map(p=>esc(p.no)).join(', ')}</span></span>${can('zk.create')?`<button class="hlink" onclick="go('projekty');setTimeout(()=>PJ.toProject('${noZk[0].id}'),50)">vytvoriť projekt</button>`:''}</div>`:''}
   ${open.length?`<div class="h1l">${open.slice(0,6).map(({p,w,k})=>`<button class="h1r" onclick="${openP(p.id)}"><i class="hdot" style="--c:${k?'#E0A33A':'#6FA3D8'}" title="${k?'Rozpracovaná':'Odoslaná'}"></i>${name1(p,u)}<span class="h1m" data-notr>${esc((p.rep||{}).name||'')}</span><span class="h1d ${!k&&w>14?'bad':!k&&w>7?'warn':''}">${w}&thinsp;d</span><span class="h1t">${p.deadline?dlBadge(p,t):''}</span></button>`).join('')}${open.length>6?`<button class="hmore" onclick="${fl({typ:'cp'})}">+ ${open.length-6} ďalšie</button>`:''}</div>`:''}</div>`}
function pZk(D){if(!can('zk.view'))return '';const u=U(),t=D.t;const act=D.zks.filter(p=>p.tpl&&D.act(p));
  const over=act.filter(p=>p.deadline&&dayDiff(p.deadline,t)<0),soon=act.filter(p=>p.deadline&&dayDiff(p.deadline,t)>=0&&dayDiff(p.deadline,t)<=7),stale=act.filter(p=>ago(t,lastAct(p))>=14);
  const cols=[];act.forEach(p=>{const P=u.phasesOf(p);const ph=P.find(x=>x.id===p.phase)||P[0];if(!ph)return;let c=cols.find(x=>x.n===ph.n);if(!c){c={n:ph.n,i:P.indexOf(ph),id:ph.id,v:0};cols.push(c)}c.v++});
  cols.sort((a,b)=>a.i-b.i);const PC=['#8E9399','#6FA3D8','#B07CD8','#E0A33A','#4FB57F','#EE7B6A'];
  const urg=p=>p.deadline&&dayDiff(p.deadline,t)<0?0:p.deadline&&dayDiff(p.deadline,t)<=7?1:ago(t,lastAct(p))>=14?2:3;
  const rows=[...act].sort((a,b)=>urg(a)-urg(b)||String(a.deadline||'9').localeCompare(String(b.deadline||'9'))).slice(0,7);
  const steps=p=>{const P=u.phasesOf(p),ci=Math.max(0,P.findIndex(x=>x.id===p.phase)),ph=P[ci],d=((p.done||{})[ph.id])||{},O=ph.out||[],ok=O.filter((_,k)=>d[k]).length,nx=O.find((_,k)=>!d[k]);
    return `<span class="hsteps" title="${esc(ph.n)}">${P.map((_,k)=>`<i class="${k<ci?'p':k===ci?'c':''}"></i>`).join('')}</span><span class="h1ph"><span>${esc(ph.n)}</span>${O.length?` <small>${ok}/${O.length}</small>`:''}${nx?`<em><span>Ďalej:</span> <span>${esc(nx)}</span></em>`:''}</span>`};
  const flags=[over.length?`<span class="bad"><b>${over.length}</b> <span>po termíne</span></span>`:'',soon.length?`<span class="warn"><b>${soon.length}</b> <span>termín do 7 dní</span></span>`:'',stale.length?`<span class="info"><b>${stale.length}</b> <span>bez pohybu 14+ dní</span></span>`:''].filter(Boolean);
  return `<div class="hp"><div class="hph"><h3>Projekty</h3><span class="dim"><b>${act.length}</b> <span>rozpracovaných</span></span><span class="pjsp"></span><button class="hlink" onclick="${fl({typ:'zk'})}">všetky</button>${can('zk.create')?`<button class="hplus" title="Nový projekt" onclick="go('projekty');setTimeout(()=>PJ.newDlg('zk'),50)">+</button>`:''}</div>
   ${act.length?`<div class="hpipe">${cols.map((c,k)=>`<button style="flex:${c.v};--c:${PC[k%PC.length]}" onclick="${fl({typ:'zk',ph:c.id})}" title="${esc(c.n)}: ${c.v}"><i></i><span><b>${c.v}</b> <span>${esc(c.n)}</span></span></button>`).join('')}</div>
   <div class="hflags">${flags.length?flags.join(''):'<span class="ok"><span>všetko podľa plánu</span></span>'}</div>
   <div class="h1l">${rows.map(p=>`<button class="h1r z" onclick="${openP(p.id)}">${name1(p,u)}${steps(p)}<span class="h1t">${p.deadline?dlBadge(p,t):''}${ago(t,lastAct(p))>=14?`<small class="hst2">${ago(t,lastAct(p))}&thinsp;d</small>`:''}</span></button>`).join('')}${act.length>7?`<button class="hmore" onclick="${fl({typ:'zk'})}">+ ${act.length-7} ďalšie</button>`:''}</div>`:'<p class="dim hempty">Žiadne rozpracované projekty.</p>'}</div>`}
function pChat(){if(!srv()||!window.CHAT)return '';const C=CHAT.convs().filter(c=>c.last).sort((a,b)=>String(b.last.at).localeCompare(String(a.last.at))).slice(0,4);const n=CHAT.unread();
  return `<div class="hp"><div class="hph"><h3>Správy</h3>${n?`<i class="hchn">${n}</i>`:''}<span class="pjsp"></span><button class="hplus" title="Nová správa" onclick="CHAT.open()">+</button></div>${C.length?`<div class="hfd">${C.map(c=>`<button class="hfe" onclick="CHAT.open('${c.login}')">${initials(c.login,(PEOPLE[c.login]||{}).name)}<span><b data-notr>${esc((PEOPLE[c.login]||{}).name||c.login)}</b><em data-notr class="${c.unread?'un':''}">${c.last.mine?'<span>Ty</span>: ':''}${esc(c.last.text)}</em></span><time>${c.unread?`<i class="hchn">${c.unread}</i>`:esc(when(String(c.last.at).slice(0,16)))}</time></button>`).join('')}</div>`:'<p class="dim hempty" style="font-size:13px">Napíš kolegovi – klikni na +.</p>'}</div>`}
function pWf(D){const u=U();if(!u.WF)return '';const me0=me()?me().login:'';const W=D.cps.filter(p=>u.wfOf(p));if(!W.length&&!can('wf.design'))return '';
  const sec=[];const rows=(L,right)=>L.map(p=>`<button class="h1r r" onclick="${openP(p.id)}"><i class="hk2 cp">CP</i>${name1(p,u)}<span class="h1x" data-notr>${esc((p.rep||{}).name||'')}</span><span class="h1w">${esc(when(String(p.wf.at||'')))}</span><span class="h1s">${right(p)}</span></button>`).join('');
  if(can('wf.design')){const take=W.filter(p=>['n_cak','o_cak'].includes(p.wf.s)),mine=W.filter(p=>['n_rob','o_rob'].includes(p.wf.s)&&p.wf.by===me0);
    if(take.length)sec.push(`<h4>${LNI('hand')}<span>Čaká na projektanta – prevezmi</span></h4><div class="h1l">${rows(take,p=>`<span class="hbt" onclick="event.stopPropagation();PJ.wf('${p.id}','${p.wf.s==='n_cak'?'take':'otake'}')">Prevziať</span>`)}</div>`);
    if(mine.length)sec.push(`<h4>${LNI('tool')}<span>Robím</span></h4><div class="h1l">${rows(mine,p=>p.wf.s==='n_rob'?'Návrh':'Odsúhlasenie')}</div>`)}
  if(can('cp.status')){const send=W.filter(p=>['n_hot','o_hot'].includes(p.wf.s)),inv=W.filter(p=>['n_inv','o_inv'].includes(p.wf.s));
    if(send.length)sec.push(`<h4>${LNI('send')}<span>Hotové – poslať investorovi</span></h4><div class="h1l">${rows(send,p=>p.wf.s==='n_hot'?'Návrh':'Odsúhlasenie')}</div>`);
    if(inv.length)sec.push(`<h4>${LNI('clock')}<span>U investora</span></h4><div class="h1l">${rows(inv,p=>p.wf.s==='n_inv'?'Návrh':'Odsúhlasenie')}</div>`)}
  const others=W.filter(p=>['n_rob','o_rob'].includes(p.wf.s)&&p.wf.by!==me0);if(others.length&&can('wf.design'))sec.push(`<h4>${LNI('team')}<span>Robia kolegovia</span></h4><div class="h1l">${rows(others,p=>esc(p.wf.byn||''))}</div>`);
  return `<div class="hp"><div class="hph"><h3>Návrhy a odsúhlasenia</h3><span class="pjsp"></span><button class="hlink" onclick="${fl({st:'navrh'})}">všetky</button></div>${sec.join('')||'<p class="dim hempty">Nič nečaká.</p>'}</div>`}
function pDeadlines(D){const u=U();if(!D.dl.length)return `<div class="hp"><div class="hph"><h3>Termíny</h3><span class="pjsp"></span><span class="dim hsm">3 týždne bez termínu</span></div></div>`;
  return `<div class="hp"><div class="hph"><h3>Termíny</h3><span class="pjsp"></span><span class="dim hsm">najbližšie 3 týždne</span></div><div class="h1l">${D.dl.slice(0,8).map(({p,n})=>`<button class="h1r dl" onclick="${openP(p.id)}"><span class="h1n"><b data-notr>${esc(u.fname(p))}</b></span><span class="h1t">${esc(fd(p.deadline).replace(/\.\d{4}$/,''))}</span><span class="h1d ${n<0?'bad':n<=3?'warn':''}">${n<0?`−${-n}&thinsp;d`:n===0?'dnes':`${n}&thinsp;d`}</span></button>`).join('')}</div></div>`}
let FSEEN=null;function pFeed(D){const F=D.feed.slice(0,8);if(!F.length)return '';const u=U();const m=me()||{},nd=x=>String(x||'').replace(' ','T').slice(0,16);
  if(FSEEN===null){try{FSEEN=sessionStorage.getItem('lns_fs')}catch(e){}if(FSEEN===null){try{FSEEN=localStorage.getItem('lns_feed_seen')||''}catch(e){FSEEN=''}try{sessionStorage.setItem('lns_fs',FSEEN)}catch(e){}}}
  setTimeout(()=>{try{const top=nd(D.feed[0]&&D.feed[0].d);if(top>(localStorage.getItem('lns_feed_seen')||''))localStorage.setItem('lns_feed_seen',top)}catch(e){}},1500);
  const isNew=f=>FSEEN&&nd(f.d)>FSEEN&&f.l.by!==m.login&&f.l.by!==m.name&&f.l.byn!==m.name;
  return `<div class="hp"><div class="hph"><h3>Posledné zmeny</h3><span class="pjsp"></span><span class="dim hsm">celý tím</span></div><div class="hfd">${F.map(f=>`<button class="hfe${isNew(f)?' nw':''}" onclick="${openP(f.p.id)}">${initials(f.l.by,f.l.byn)}<span><b data-notr>${esc(f.l.byn||f.l.by||'')}</b> <small data-notr>${f.l.byn||f.l.by?'· ':''}${esc(f.p.no||'')}</small><em data-notr>${esc(String(f.l.t||'').slice(0,110))}</em></span><time>${esc(when(f.d))}</time></button>`).join('')}</div></div>`}
// projektant: na paneli len prehľad návrhov/odsúhlasení/projektov – bez obchodných súhrnov
const isDes=()=>{if(!srv()||isAdm())return false;const m=me()||{};if(m.owner)return false;return can('wf.design')&&!['obchodnik','majitel'].includes(m.role)};
// Môj panel pre projekciu (a admina): meno + rola, pod tým karty Správy / Projekcia / Osobný blog / Fígle
const TABS=[['spravy','Správy','M4 5h16v11H9l-5 4z'],['projekcia','Projekcia','M3 21h18 M5 21V10l7-6 7 6v11 M9 21v-6h6v6'],['blog','Osobný blog','M4 20h4L19 9l-4-4L4 16z M13 7l4 4'],['vypocty','Výpočty','M5 3h14v18H5z M8 7h8 M8 11h2 M12 11h2 M16 11h0 M8 15h2 M12 15h2 M8 18h6'],['figle','Fígle','M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z']];
const canCalc=()=>{if(!srv()||isAdm())return true;const m=me()||{};return ['hlavny','projektant'].includes(m.role)||can('wf.design')||can('calc.edit')};
const tabsFor=()=>TABS.filter(t=>t[0]!=='vypocty'||canCalc());
const tabOf=()=>{let t=S.hTab;if(!t)try{t=localStorage.getItem('lns_htab')}catch(e){}return tabsFor().some(x=>x[0]===t)?t:'projekcia'};
window.HTAB=t=>{S.hTab=t;try{localStorage.setItem('lns_htab',t)}catch(e){}render();scrollTo(0,0)};
function tabbed(D){const m=me()||{};const t=tabOf();const un=window.CHAT&&CHAT.unread?CHAT.unread():0;
  const av=m.photo?`<img class="mphav" src="${esc(m.photo)}" alt="">`:`<span class="mphav">${esc(String(m.name||m.login||'?').split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase())}</span>`;
  const body=t==='spravy'?(window.CHAT&&CHAT.inline?CHAT.inline():'<p class="dim">Správy fungujú len po prihlásení na server.</p>')
    :t==='vypocty'?(typeof vCalcs==='function'?`<div class="mpcalc">${vCalcs()}</div>`:'')
    :t==='blog'?(window.PNL?PNL.blog():''):t==='figle'?(window.PNL?PNL.figle():'')
    :`${window.PJ&&PJ.board?PJ.board():''}`;
  if(window.PNL)setTimeout(()=>PNL.after(),0);
  return `<div class="home"><div class="mph">${av}<div><h1 data-notr>${esc(m.name||m.login||'')}</h1><p><span class="mphr">${esc(m.roleName||(isAdm()?'Administrátor':''))}</span></p></div></div>
   <div class="mpt">${tabsFor().map(([k,n,d])=>(k==='projekcia'&&!(isAdm()||['hlavny','projektant'].includes(m.role))?[k,'Projekty',d]:[k,n,d])).map(([k,n,d])=>`<button class="${t===k?'on':''}" onclick="HTAB('${k}')"><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${n}${k==='spravy'?`<em class="chbadge">${un||''}</em>`:''}</button>`).join('')}</div>
   ${body}</div>`}
window.vHome=function(){if(!U())return '<p class="dim">Načítavam…</p>';const D=data();
  if(srv())return tabbed(D);
  const cp=pCp(D),zk=pZk(D);const m=me();
  return `<div class="home"><div class="head"><div><h1>Kancelária</h1><p class="lead">${m?`<span data-notr>${esc(m.name||'')}</span>${m.roleName?' · '+esc(m.roleName):''}`:'Prehľad tvojej práce'}</p></div></div>
   ${window.PJ&&PJ.board?PJ.board():''}
   <div class="hg">
    ${isDes()?`<div class="hcol">${pDeadlines(D)}${pFeed(D)}</div><div class="hcol hside">${pChat()}</div>`:`<div class="hcol">${window.PJ&&PJ.board?'':pWf(D)}${pRecent(D)}${D.cpFirst?cp+zk:zk+cp}</div>
    <div class="hcol hside">${pChat()}${pDeadlines(D)}${pFeed(D)}</div>`}
   </div></div>`};

// ---------- Úvod: výveska s aktualitami pre všetkých ----------
const canNews=()=>!srv()||AUTH.can('news.write');
let NE=null;   // rozpísaný / upravovaný oznam
const seenKey=()=>'lns_news_seen_'+(me()?me().login:'');
const dflt=()=>{const d=new Date();d.setDate(d.getDate()-3);return d.toISOString()};
const seenAt=()=>{try{return localStorage.getItem(seenKey())||dflt()}catch(e){return dflt()}};
let SESS=null,ANIM=true;   // čo bolo prečítané pred týmto otvorením appky – nové oznamy ostanú zvýraznené do ďalšieho prihlásenia
const newsAll=()=>list('news').sort((a,b)=>(!!b.pin-!!a.pin)||String(b.at||'').localeCompare(String(a.at||'')));
function linkify(t){return esc(t).replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g,'<br>')}
function fdt(s){if(!s)return '';const d=new Date(s);return isNaN(d)?s:d.toLocaleString(window.LANG==='hu'?'hu-HU':'sk-SK',{day:'numeric',month:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'})}
const CATS={oznam:['Oznam','#6FA3D8'],novinka:['Novinka','#4FB57F'],bozp:['Bezpečnosť','#EE7B6A'],akcia:['Akcia','#E0A867'],tim:['Tím','#B07CD8']};
let CMP=false,ZLC=null;
function composer(){const e=NE||{},m=me()||{};const pin='<svg viewBox="0 0 24 24"><path d="M9 4h6l-1 6 4 4H6l4-4z"/><path d="M12 14v6"/></svg>';
  return `<form class="nwc" onsubmit="event.preventDefault();HOME.post(this)">${initials(m.login,m.name)}<div class="nwct"><input name="title" placeholder="${e.id?'Nadpis':'Napíš oznam pre celú firmu…'}" value="${esc(e.title||'')}" maxlength="140" autocomplete="off" onkeydown="if(event.key==='Enter'&&(event.shiftKey||event.ctrlKey)){event.preventDefault();this.form.text.focus()}"><textarea name="text" rows="${e.id?4:1}" placeholder="Text oznamu (nepovinné)" onkeydown="HOME.key(event,this)" oninput="this.style.height='auto';this.style.height=this.scrollHeight+'px'">${esc(e.text||'')}</textarea>
   <div class="nwcb"><div class="nwcats">${Object.entries(CATS).map(([k,[n,c]])=>`<label style="--c:${c}"><input type="radio" name="cat" value="${k}" ${(e.cat||'oznam')===k?'checked':''}><span>${n}</span></label>`).join('')}</div><label class="nwcp"><input type="checkbox" name="pin" ${e.pin?'checked':''}>${pin}<span>pripnúť</span></label><span class="pjsp"></span>${e.id?`<button type="button" class="nwcx" onclick="HOME.cancel()">Zrušiť</button>`:''}<button class="nwcs">${e.id?'Uložiť':'Zverejniť'}</button></div></div></form>`}
function raster(){const C='#e0a867';let o='';for(let x=-1080;x<=480;x+=30)for(let y=14;y<=196;y+=26){const ins=x>=0&&x<=420&&y>170-(x<210?x:420-x)*0.55&&y<=170;const d=x<0?-x:x>420?x-420:0,f=Math.max(0,1-d/(x<0?700:90));const op=ins?.15+.5*(1-Math.abs(x-210)/210):.16*f*f;if(op<.015)continue;o+=`<circle cx="${x}" cy="${y}" r="1.6" fill="${C}" fill-opacity="${op.toFixed(3)}"/>`}return o+`<path d="M0 170L210 55L420 170" fill="none" stroke="${C}" stroke-opacity=".5" stroke-width="1.6" stroke-linejoin="round"/>`}
const bnArt=()=>`<svg class="hbg" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="hhg" cx="85%" cy="10%" r="65%"><stop offset="0" stop-color="#2a2219"/><stop offset="1" stop-color="#141416"/></radialGradient></defs><rect width="1200" height="320" fill="url(#hhg)"/></svg>
   <svg class="htr nwrs" viewBox="-1110 14 1570 182" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${raster()}</svg>`;
function banner(){const now=new Date();const lg=window.LANG==='hu'?'hu-HU':'sk-SK';
  const dt=(s=>s[0].toUpperCase()+s.slice(1))(now.toLocaleDateString(lg,{weekday:'long',day:'numeric',month:'long',year:'numeric'}));
  const d=new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()));const dn=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()+4-dn);const wk=Math.ceil(((d-new Date(Date.UTC(d.getUTCFullYear(),0,1)))/864e5+1)/7);
  
  return `<section class="hh nwb">${bnArt()}
   <div class="hhi nwbi"><img class="nwlogo" src="vendor/brand/tectum-dark.svg?v=3" alt="TECTUM NOVUM"><div class="nwbt"><b>Informačný panel</b><span>${esc(dt)} · <span>${wk}. týždeň</span></span></div></div></section>`}
function wNumbers(D){const u=U();if(!u)return '';const t=D.t,mo=t.slice(0,7);
  const zk=D.zks.filter(D.act).length,cp=D.cps.filter(p=>['rozprac','poslana'].includes(p.status||'rozprac')).length;
  const done=D.feed.filter(f=>f.d.slice(0,7)===mo&&/^Fáza: /.test(String(f.l.t))&&u.phasesOf(f.p).slice(-1)[0]&&String(f.l.t).endsWith(u.phasesOf(f.p).slice(-1)[0].n)).length;
  const won=D.cps.filter(p=>p.status==='prijata'&&(p.log||[]).some(l=>String(l.d||'').slice(0,7)===mo&&/Prijat/.test(String(l.t)))).length;
  const it=[];if(can('zk.view'))it.push([zk,'rozpracovaných projektov']);if(can('cp.view'))it.push([cp,'otvorených ponúk'],[won,'prijatých ponúk tento mesiac']);if(can('zk.view'))it.push([done,'ukončených projektov tento mesiac']);
  if(!it.length)return '';
  return `<div class="hp nww"><div class="hph"><h3>Firma v číslach</h3></div><div class="nwnum">${it.map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div></div>`}
function wTeam(){const P=Object.values(window.PEOPLE||{});if(!P.length)return '';
  const DN=[['vedenie','Vedenie'],['ekonomika','Administratíva'],['obchod','Obchod'],['projekcia','Projekcia'],['it','IT'],['vyroba','Výroba'],['montaz','Montážne tímy'],['','Ostatní']];
  const dsOf=p=>{const d=String(p.dept||'').split(',').filter(Boolean);if(p.owner&&!d.includes('vedenie'))d.unshift('vedenie');return d},isLead=(p,k)=>!!k&&String(p.lead||'')==='1'||!!k&&String(p.lead||'').split(',').includes(k);
  const ml=me()?me().login:'';const ic={tel:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'};const I=k=>`<svg viewBox="0 0 24 24">${ic[k]}</svg>`;
  const row=(p,k)=>{const lead=isLead(p,k);return `<div class="nwtm" onclick="if(!event.target.closest('.nwi'))HOME.person('${esc(p.login)}')"><span class="nwav">${initials(p.login,p.name)}${p.photo?`<img class="nwbig" src="${esc(p.photo)}" alt="">`:''}</span><span><b data-notr>${esc(p.name||p.login)}${p.owner&&k==='vedenie'?' <i class="nwown" title="majiteľ firmy">♛ majiteľ</i>':lead?' <i class="nwlead">vedúci</i>':''}</b><small><span>${esc(p.title||(p.active===0?'':p.roleName||''))}</span>${p.phone?` · <span data-notr class="nwph">${esc(p.phone)}</span>`:''}</small></span>
    <span class="nwic">${srv()&&p.login!==ml&&p.active!==0?`<button class="nwi ch" onclick="CHAT.open('${p.login}')" title="Napísať správu">${I('chat')}</button>`:''}</span></div>`};
  const srtK=k=>(a,b)=>(k==='vedenie'?(b.owner?1:0)-(a.owner?1:0):0)||(isLead(b,k)?1:0)-(isLead(a,k)?1:0)||String(a.name).localeCompare(String(b.name),'sk');
  const sec=DN.map(([k,n])=>{const L=P.filter(p=>k?dsOf(p).includes(k):!dsOf(p).length).sort(srtK(k));if(!L.length)return '';
    if(k==='montaz'){const T={};L.forEach(p=>(T[p.team||'Tím']=T[p.team||'Tím']||[]).push(p));
      return `<div class="nwsec"><div class="nwsh"><span>${n}</span><b>${L.length}</b></div>${Object.entries(T).sort((a,b)=>a[0].localeCompare(b[0],'sk',{numeric:true})).map(([t,M])=>`<div class="nwtt" data-notr>${esc(t)}</div>${M.sort(srtK(k)).map(p=>row(p,k)).join('')}`).join('')}</div>`}
    return `<div class="nwsec"><div class="nwsh"><span>${n}</span><b>${L.length}</b></div>${L.map(p=>row(p,k)).join('')}</div>`}).join('');
  return `<div class="nwtw"><div class="hph"><h3>Náš tím</h3><span class="pjsp"></span><span class="dim hsm">${P.length}</span></div><div class="nwteam">${sec}</div></div>`}
function wApp(){if(!srv())return '';if(ZLC===null){ZLC='load';SRV.apiJ('/reports').then(j=>{ZLC=j.reports;if(S.view==='uvod')render()}).catch(()=>{ZLC=[]})}
  if(!Array.isArray(ZLC))return '';const L=ZLC.filter(r=>r.status==='hotove').slice(0,4);if(!L.length)return '';
  return `<div class="hp nww"><div class="hph"><h3>Novinky v aplikácii</h3><span class="pjsp"></span><button class="hlink" onclick="go('zlepsenia')">všetky</button></div><div class="nwapp">${L.map(r=>`<div><i></i><span data-notr>${esc(String(r.text).slice(0,120))}</span></div>`).join('')}</div></div>`}
function post(n,login,seen,big){const own=!srv()||AUTH.admin||n.by===login;const fresh=seen&&String(n.at||'')>seen&&n.by!==login;const c=CATS[n.cat]||CATS.oznam;const ed=own&&(canNews()||(window.AUTH&&AUTH.admin));
  return `<article class="nw2${big?' big':''}${fresh?' fresh':''}" style="--c:${c[1]}"><div class="nw2h"><span class="nw2no"></span>${initials(n.by,n.byn)}<b data-notr>${esc(n.byn||n.by||'')}</b><span class="nw2d">${esc(fdt(n.at))}${n.upd?' · upravené':''}</span><i class="nw2c">${c[0]}</i>${n.pin?'<i class="nw2p">pripnuté</i>':''}${fresh?'<i class="nw2n">nové</i>':''}<span class="pjsp"></span>${ed?`<button class="nw2a" onclick="HOME.edit('${n.id}')">upraviť</button><button class="nw2a del" onclick="HOME.del('${n.id}')">zmazať</button>`:''}</div>
   ${n.title?`<h3 data-notr>${esc(n.title)}</h3>`:''}<div class="nwt" data-notr>${linkify(n.text||'')}</div>${coms(n,login)}</article>`}
function coms(n,login){const C=list('newsc').filter(c=>c.nid===n.id).sort((a,b)=>String(a.at||'').localeCompare(String(b.at||'')));const O=S.nwCo||{};
  const form=(pid)=>`<form class="nwcf" onsubmit="event.preventDefault();HOME.cadd('${n.id}',this,'${pid||''}')"><input name="t" placeholder="${pid?'Odpovedať…':'Napíš komentár…'}" autocomplete="off" maxlength="1000"><button class="nw2a" style="opacity:1">Odoslať</button></form>`;
  const tree=(pid,d)=>C.filter(c=>(c.pid||'')===pid).map(c=>`<div class="nwcm${d?' sub':''}">${initials(c.by,c.byn)}<div class="nwcq"><span><b data-notr>${esc(c.byn||c.by||'')}</b><small>${esc(fdt(c.at))}</small><button class="nw2a nwci rp" title="Odpovedať" onclick="HOME.copen('${c.id}')"><svg viewBox="0 0 24 24"><path d="M9.5 6.5 4 12l5.5 5.5"/><path d="M4.5 12H14a6 6 0 0 1 6 6"/></svg></button>${(!srv()||c.by===login)?`<button class="nw2a nwci" title="Upraviť" onclick="HOME.cedit('${c.id}')"><svg viewBox="0 0 24 24"><path d="M15.5 5.5l3 3L9 18H6v-3z"/><path d="M13.5 7.5l3 3"/></svg></button>`:''}${(!srv()||AUTH.admin||c.by===login)?`<button class="nw2a nwci del" title="Zmazať" onclick="HOME.cdel('${c.id}')"><svg viewBox="0 0 24 24"><path d="M7.5 7.5l9 9M16.5 7.5l-9 9"/></svg></button>`:''}</span>${S.nwCe===c.id?`<form class="nwcf" onsubmit="event.preventDefault();HOME.csave('${c.id}',this)"><input name="t" value="${esc(c.t||'')}" autocomplete="off" maxlength="1000" onkeydown="if(event.key==='Escape'){S.nwCe=null;render()}"><button class="nw2a" style="color:var(--ink)!important">Uložiť</button></form>`:`<p data-notr>${linkify(c.t||'')}${c.upd?' <small class="nwcu">upravené</small>':''}</p>`}${O[c.id]?form(c.id):''}${tree(c.id,d+1)}</div></div>`).join('');
  return `<div class="nwco">${tree('',0)}${O[n.id]?form(''):`<button class="nwcb2" onclick="HOME.copen('${n.id}')">Komentovať</button>`}</div>`}
window.vNews=function(){const D=U()?data():{feed:[],dl:[],t:todayS(),zks:[],cps:[],act:()=>false};const N=newsAll();const login=me()?me().login:'';
  if(SESS===null&&window.AUTH&&AUTH.ok){const k='lns_news_sess_'+login;try{SESS=sessionStorage.getItem(k)}catch(e){}if(!SESS){SESS=seenAt();try{sessionStorage.setItem(k,SESS)}catch(e){}}setTimeout(()=>ANIM=false,4000)}const seen=SESS||seenAt();
  setTimeout(()=>{try{const top=N.map(n=>String(n.at||'')).sort().pop();if(top&&top>(localStorage.getItem(seenKey())||''))localStorage.setItem(seenKey(),top)}catch(e){}badge()},800);
  const top=N.find(n=>n.pin),rest=N.filter(n=>n!==top);
  return `<div class="nwpage">${banner()}
   <div class="nwgrid"><div class="hcol">
    ${canNews()?composer():''}
    ${top?post(top,login,seen,true):''}
    ${rest.length?`<div class="nwlist2">${rest.map(n=>post(n,login,seen,false)).join('')}</div>`:''}
    ${!N.length?`<p class="nwe0">Zatiaľ žiadne oznamy.</p>`:''}
   </div><div class="hcol">${wApp()}${wTeam()}</div></div></div>`};
function badge(){const b=document.querySelector('#nav [data-v=uvod]');if(!b)return;let e=b.querySelector('.spbadge');if(!e){e=document.createElement('em');e.className='spbadge';b.appendChild(e)}
  const seen=seenAt(),login=me()?me().login:'';const n=list('news').filter(x=>String(x.at||'')>seen&&x.by!==login).length;e.textContent=n?n:''}
setInterval(()=>{if(window.AUTH&&AUTH.ok&&typeof list==='function')badge()},5000);
window.HOME={
  cadd(nid,f,pid){const t=String(new FormData(f).get('t')||'').trim();if(!t)return;const m=me()||{};const id='nc_'+uid();S.nwCo={};save(id,{kind:'newsc',nid,...(pid?{pid}:{}),t,by:m.login||'',byn:m.name||'',at:new Date().toISOString()})},
  cedit(id){S.nwCe=id;S.nwCo={};render();setTimeout(()=>{const i=document.querySelector('.nwcf input');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},30)},
  csave(id,f){const t=String(new FormData(f).get('t')||'').trim();const c=S.items[id];S.nwCe=null;if(!t||!c){render();return}save(id,{...c,t,upd:new Date().toISOString()})},
  copen(k){S.nwCe=null;S.nwCo={[k]:1};render();setTimeout(()=>{const i=document.querySelector('.nwcf input');if(i)i.focus()},30)},
  cdel(id){if(!confirm('Zmazať komentár?'))return;if(typeof del==='function')del(id);else if(window.remove)remove(id)},
  person(l){const p=(window.PEOPLE||{})[l];if(!p)return;const DN={vedenie:'Vedenie',ekonomika:'Administratíva',obchod:'Obchod',projekcia:'Projekcia',it:'IT',vyroba:'Výroba',montaz:'Montážne tímy'};const ds=String(p.dept||'').split(',').filter(Boolean).map(d=>DN[d]||d);const ml=me()?me().login:'';
   const ic={tel:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',grp:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>'};const I=k=>`<svg viewBox="0 0 24 24">${ic[k]}</svg>`;
   const r=(k,v,h)=>v?`<${h?'a href="'+h+'"':'div'} class="nwpr">${I(k)}<span>${v}</span></${h?'a':'div'}>`:'';const about=p.about&&p.about.trim()!==String(p.title||'').trim()?p.about:'';
   modal(`<div class="nwpd"><div class="nwph">${p.photo?`<img src="${esc(p.photo)}" alt="">`:`<span class="nwpi">${esc(String(p.name||p.login).split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase())}</span>`}<div><h2 data-notr>${esc(p.name||p.login)}</h2><small>${esc(p.title||p.roleName||'')}</small>${ds.length||p.owner?`<div class="nwpt">${p.owner?'<i class="o">majiteľ</i>':''}${ds.map(d=>`<i>${esc(d)}</i>`).join('')}${p.team?`<i>${esc(p.team)}</i>`:''}</div>`:''}</div></div>
    <div class="nwpb">${r('tel',p.phone?esc(p.phone):'',p.phone?'tel:'+esc(p.phone.replace(/\s/g,'')):'')}${r('mail',p.email?esc(p.email):'',p.email?'mailto:'+esc(p.email):'')}${about?`<div class="nwpa"><span>Čo robí vo firme</span><p data-notr>${esc(about).replace(/\n/g,'<br>')}</p></div>`:''}${!p.phone&&!p.email&&!about?'<p class="nwp0">Ďalšie údaje zatiaľ nevyplnil.</p>':''}</div>
    <div class="nwpf"><button class="nwpx" onclick="closeModal()">Zavrieť</button>${srv()&&p.login!==ml&&p.active!==0?`<button class="nwcs" onclick="closeModal();CHAT.open('${p.login}')">Napísať správu</button>`:''}</div></div>`);
   const m=document.querySelector('#mroot .modal'),ov=document.getElementById('ov'),a=document.querySelector('aside');if(m)m.classList.add('nwpm');if(ov){ov.classList.add('nwpo');if(a&&innerWidth>=1200){const w=a.getBoundingClientRect().right;if(w>0&&w<500)ov.style.paddingLeft=(w+16)+'px'}}},
  key(e,t){if(e.key!=='Enter'||e.isComposing)return;if(e.shiftKey||e.ctrlKey||e.metaKey){if(e.ctrlKey||e.metaKey){e.preventDefault();const p=t.selectionStart;t.setRangeText('\n',p,t.selectionEnd,'end')}return}e.preventDefault();t.form.requestSubmit()},
  open(){CMP=true;render();setTimeout(()=>{const i=document.querySelector('.nwf input[name=title]');if(i)i.focus()},30)},
  post(f){const d=new FormData(f);let text=String(d.get('text')||'').trim(),ttl=String(d.get('title')||'').trim();if(!text&&!ttl){toast('Napíš oznam');return}if(!text){text=ttl;ttl=''}d.set('title',ttl);const o={...(NE&&NE.id?S.items[NE.id]:{}),kind:'news',cat:String(d.get('cat')||'oznam'),title:String(d.get('title')||'').trim(),text,pin:!!d.get('pin')};CMP=false;
    if(!o.at){const m=me()||{};o.at=new Date().toISOString();o.by=m.login||'';o.byn=m.name||(window.AUTH&&AUTH.user)||''}
    const id=NE&&NE.id?NE.id:'nw_'+uid();NE=null;save(id,o);toast(o.pin?'Oznam je pripnutý na výveske':'Oznam je uverejnený')},
  edit(id){NE={...S.items[id],id};render();scrollTo(0,0)},
  cancel(){NE=null;CMP=false;render()},
  del(id){modal(`<h2>Zmazať oznam?</h2><p>Oznam zmizne z vývesky pre všetkých.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" onclick="closeModal();del('${id}');toast('Oznam je zmazaný')">Zmazať</button></div></div>`)}};

const css=document.createElement('style');css.textContent=`
.home{display:flex;flex-direction:column;gap:16px}
.hh{position:relative;border-radius:18px;overflow:hidden;background:#17171A;color:#fff;box-shadow:0 18px 40px -28px rgba(20,20,24,.6)}
.hh .hbg{position:absolute;inset:0;width:100%;height:100%}
.hh .htr{position:absolute;right:28px;top:14px;height:calc(100% - 28px);width:44%}
.hhi{position:relative;display:flex;flex-direction:column;gap:16px;padding:22px 28px 20px}
.hh .hkk{font-size:12.5px;color:#B9A48A;font-weight:500;display:flex;align-items:center;gap:8px}
.hh .hkk i{width:6px;height:6px;border-radius:50%;background:#E0A867;box-shadow:0 0 0 4px rgba(224,168,103,.15)}
.hh h1{color:#fff;font-size:30px;font-weight:600;letter-spacing:-.03em;margin:8px 0 2px;line-height:1.15}
.hh .hdt{color:#A3A3AC;font-size:14px}
.hhs{display:flex;gap:8px;position:relative;z-index:1;flex-wrap:wrap}
.hhs button{all:unset;box-sizing:border-box;min-width:112px;padding:10px 14px;border-radius:12px;background:rgba(23,23,26,.55);border:1px solid rgba(255,255,255,.08);backdrop-filter:blur(6px);cursor:pointer}
.hhs button[disabled]{cursor:default}.hhs button:not([disabled]):hover{border-color:rgba(224,168,103,.5)}
.hhs b{display:block;font-size:24px;font-weight:600;letter-spacing:-.03em;line-height:1.1;font-variant-numeric:tabular-nums;color:#fff}.hhs b em{font-style:normal;font-size:14px;color:#EE7B6A;margin-left:6px}
.hhs span{display:block;font-size:12px;color:#9C9CA6;margin-top:2px;white-space:nowrap}
.hg{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:16px;align-items:start}
.hcol{display:flex;flex-direction:column;gap:16px;min-width:0}
.hp{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px 18px;display:flex;flex-direction:column;gap:8px;min-width:0}
.hph{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.hph h3{margin:0;font-size:15px}.hph .dim{font-size:12.5px}.hph .btn{width:auto;align-self:center}
.hp h4{margin:8px 0 0;font-size:12px;font-weight:600;color:var(--muted);display:flex;align-items:center;gap:6px}.hp h4 .lni{width:14px;height:14px}
.hl{display:flex;flex-direction:column}
.hr{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 6px;margin:0 -6px;border-radius:8px;border-top:1px solid var(--line2)}
.hl .hr:first-child{border-top-color:transparent}.hr:hover{background:var(--hover)}
.hr .tag{font-style:normal;white-space:nowrap}
.hn{min-width:0}.hn b{display:block;font-size:14px;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hn small{display:block;font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hk2{font-style:normal;font-size:10.5px;font-weight:700;padding:2px 6px;border-radius:4px}.hk2.cp{background:rgba(111,163,216,.18);color:#6FA3D8}.hk2.zk{background:rgba(192,57,43,.18);color:#EE7B6A}
.hbar{display:flex;height:8px;border-radius:5px;overflow:hidden;gap:2px;background:var(--line2);margin-top:4px}.hbar i{display:block;min-width:4px}
.hleg{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:12.5px;color:var(--muted)}.hleg i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px}.hleg b{color:var(--ink);font-weight:600;margin-left:2px}
.hdays{font-size:12.5px;color:var(--muted);white-space:nowrap}.hdays b{font-size:15px;color:var(--ink);font-variant-numeric:tabular-nums}.hdays.warn b,.hdays.warn{color:#E0A33A}.hdays.bad b,.hdays.bad{color:#EE7B6A}
.hdl{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}
.hkb{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(170px,1fr);gap:8px;overflow-x:auto;padding-bottom:2px}
.hkc{display:flex;flex-direction:column;gap:6px;background:var(--line2);border-radius:10px;padding:8px}
.hkh{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:600;color:var(--ink2);padding:2px 4px}.hkh b{font-size:12px;color:var(--muted);font-weight:600}
.hki{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:5px;background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:8px 10px}.hki:hover{border-color:#5A5E66}
.hki b{font-size:13px;font-weight:550;line-height:1.3;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.hpg{display:block;height:4px;border-radius:3px;background:var(--line2);overflow:hidden}.hpg i{display:block;height:100%;background:#4FB57F}.hki small{font-size:11.5px;color:var(--muted)}
.hkm{all:unset;cursor:pointer;font-size:12px;color:var(--muted);padding:2px 4px}.hkm:hover{color:var(--ink)}
.hfd{display:flex;flex-direction:column}
.hfe{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:8px;align-items:start;padding:5px 6px;margin:0 -6px;border-radius:8px}.hfe:hover{background:var(--hover)}
.hav{width:22px;height:22px;font-size:9.5px!important;border-radius:50%;object-fit:cover;display:flex;align-items:center;justify-content:center;background:#2F6B48;color:#fff;font-size:11px;font-weight:700}
.hfe span{min-width:0;font-size:12.5px;line-height:1.35}.hfe b{font-weight:600}.hfe small{color:var(--muted);font-size:12px}.hfe em{display:block;font-style:normal;color:var(--muted);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hchn{font-style:normal;font-size:11px;font-weight:700;background:#4FB57F;color:#fff;border-radius:999px;padding:0 6px;line-height:18px}.hfe em.un{color:var(--ink);font-weight:550}
.hfe time{font-size:11.5px;color:var(--muted);white-space:nowrap;padding-top:2px}
.hkps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:4px 0 4px}
.hkp{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:1px;padding:10px 12px;border:1px solid var(--line);border-left:3px solid var(--c);border-radius:10px;background:var(--line2);min-width:0}.hkp:not([disabled]){cursor:pointer}.hkp:not([disabled]):hover{border-color:var(--c)}
.hkp b{font-size:22px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.15}.hkp span{font-size:12.5px;color:var(--ink2)}.hkp small{font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.halert{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid rgba(79,181,127,.4);background:rgba(79,181,127,.08);border-radius:10px}.halert>b{font-size:13.5px;color:#4FB57F}.halert>span{font-size:12.5px;color:var(--muted)}
.hr2{display:flex;align-items:center;gap:8px}.hr2 .hr{flex:1;border-top:0}.hr2 .btn{width:auto;flex:none}
.htb{display:flex;flex-direction:column;margin-top:4px}
.htr2{all:unset;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1fr) 110px 90px 100px;gap:12px;align-items:center;padding:8px 6px;margin:0 -6px;border-radius:8px;border-top:1px solid var(--line2);cursor:pointer}.htr2:hover:not(.hth){background:var(--hover)}.htr2 .tag{font-style:normal}
.hth{cursor:default;font-size:11.5px;font-weight:600;color:var(--muted);border-top:0;padding-bottom:4px}.hc{font-size:13px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hmore{all:unset;cursor:pointer;font-size:12.5px;color:var(--muted);padding:8px 0 0}.hmore:hover{color:var(--ink)}.hempty{margin:6px 0 2px}
.hdl.warn{color:#E0A33A}.hdl.bad{color:#EE7B6A;font-weight:600}
.hkc2{font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hpgr{display:flex;align-items:center;gap:8px}.hpgr .hpg{flex:1}.hnx{font-size:11.5px;color:var(--ink2);line-height:1.3}.hnx span:first-child{color:var(--muted)}
.hkf{display:flex;justify-content:space-between;gap:6px;font-size:11.5px}.hkf .hdl{font-size:11.5px}.hst2{color:#6FA3D8}.hst2 b{font-weight:600}
@media(max-width:800px){.hkps{grid-template-columns:repeat(2,minmax(0,1fr))}.htr2{grid-template-columns:minmax(0,1fr) 90px}.htr2>:nth-child(2),.htr2>:nth-child(3),.htr2>:nth-child(5){display:none}}
.hlk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.hlk button{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:1fr auto;padding:12px 16px;background:var(--surface);border:1px solid var(--line);border-radius:12px}.hlk button:hover{border-color:#5A5E66}
.hlk b{font-size:14px}.hlk small{grid-column:1;font-size:12px;color:var(--muted)}.hlk em{grid-row:1/3;grid-column:2;align-self:center;font-style:normal;color:#E0A867}
@media(max-width:1100px){.hg{grid-template-columns:1fr}.hh .htr{opacity:.35}}
@media(max-width:700px){.hlk{grid-template-columns:repeat(2,minmax(0,1fr))}.hhs{flex-wrap:wrap}.hhs button{min-width:0;flex:1 1 40%}.hh h1{font-size:24px}}
.hbt{display:inline-block;padding:3px 10px;border-radius:7px;background:#4FB57F;color:#fff;font-weight:600;font-size:12px;cursor:pointer}.hbt:hover{filter:brightness(1.1)}
.hlink{all:unset;cursor:pointer;font-size:12.5px;color:var(--muted)}.hlink:hover{color:var(--ink);text-decoration:underline}
.hplus{all:unset;cursor:pointer;width:24px;height:24px;border-radius:7px;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:16px;color:var(--ink2)}.hplus:hover{background:var(--hover);color:var(--ink)}
.hph{align-items:center}.hph .dim b{color:var(--ink2);font-weight:600}
.hflow{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap}
.hfi{all:unset;box-sizing:border-box;display:flex;align-items:baseline;gap:5px;padding:4px 8px;border-radius:7px}.hfi:not([disabled]){cursor:pointer}.hfi:not([disabled]):hover{background:var(--hover)}
.hfi b{font-size:18px;font-weight:600;color:var(--c);font-variant-numeric:tabular-nums}.hfi span{font-size:12.5px;color:var(--ink2)}.hfi small{font-size:11px;color:var(--muted)}
.hfa{font-style:normal;color:var(--muted);align-self:center;font-size:13px}.hfs{width:1px;background:var(--line);margin:4px 8px}
.hwarn{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--ink2);padding:5px 10px;border-radius:7px;background:rgba(79,181,127,.1)}.hwarn>i{width:6px;height:6px;border-radius:50%;background:#4FB57F;flex:none}.hwarn b{color:#4FB57F}.hwarn .hlink{margin-left:auto;color:#4FB57F}
.h1l{display:flex;flex-direction:column}
.h1r{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:8px minmax(0,1fr) minmax(0,120px) 44px 80px;gap:10px;align-items:center;height:32px;padding:0 6px;margin:0 -6px;border-radius:7px;border-top:1px solid var(--line2);font-size:13px}
.h1r.r{grid-template-columns:auto minmax(0,1fr) minmax(0,1.1fr) 76px 120px}.h1x{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.h1w{font-size:12px;color:var(--muted);text-align:right;white-space:nowrap}.h1s{font-size:12px;color:var(--ink2);text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.h1r.dl{grid-template-columns:minmax(0,1fr) 54px 46px}.hsm{font-size:12px}
.h1r.z{grid-template-columns:minmax(0,1fr) auto minmax(0,1.3fr) 92px}.h1l .h1r:first-child{border-top-color:transparent}.h1r:hover{background:var(--hover)}
.hdot{width:7px;height:7px;border-radius:50%;background:var(--c)}
.h1n{display:flex;align-items:baseline;gap:8px;min-width:0;white-space:nowrap;overflow:hidden}.h1n b{font-weight:550;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto}.h1n small{color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis;flex:0 1000 auto}
.h1m{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h1d{font-size:12.5px;text-align:right;font-variant-numeric:tabular-nums;color:var(--ink2)}.h1d.warn{color:#E0A33A}.h1d.bad{color:#EE7B6A;font-weight:600}
.h1t{display:flex;justify-content:flex-end;align-items:baseline;gap:6px;font-size:12px;font-variant-numeric:tabular-nums}.h1t .hdl{font-size:12px}
.hsteps{display:flex;gap:2px}.hsteps i{width:10px;height:4px;border-radius:2px;background:var(--line)}.hsteps i.p{background:#4FB57F}.hsteps i.c{background:#E0A33A}
.h1ph{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12.5px;color:var(--ink2)}.h1ph small{color:var(--muted);font-size:11.5px}.h1ph em{font-style:normal;color:var(--muted);font-size:12px;margin-left:8px}
.hpipe{display:flex;gap:2px;height:30px;border-radius:7px;overflow:hidden}
.hpipe button{all:unset;cursor:pointer;position:relative;min-width:56px;background:color-mix(in srgb,var(--c) 16%,transparent);display:flex;align-items:center;padding:0 8px;overflow:hidden}.hpipe button:hover{background:color-mix(in srgb,var(--c) 28%,transparent)}
.hpipe button>i{position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--c)}.hpipe span{font-size:12px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hpipe b{color:var(--ink);font-weight:600}
.hflags{display:flex;gap:14px;font-size:12.5px;flex-wrap:wrap}.hflags b{font-weight:600}.hflags .bad{color:#EE7B6A}.hflags .warn{color:#E0A33A}.hflags .info{color:#6FA3D8}.hflags .ok{color:#4FB57F}
@media(max-width:800px){.h1n small{display:none}.h1n b{flex:1 1 auto}.h1r.r{grid-template-columns:auto minmax(0,1fr) 70px}.h1r.r .h1x,.h1r.r .h1s{display:none}.h1r{grid-template-columns:8px minmax(0,1fr) 44px 80px}.h1r .h1m{display:none}.h1r.r{grid-template-columns:auto minmax(0,1fr) minmax(0,1.1fr) 76px 120px}.h1x{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.h1w{font-size:12px;color:var(--muted);text-align:right;white-space:nowrap}.h1s{font-size:12px;color:var(--ink2);text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.h1r.dl{grid-template-columns:minmax(0,1fr) 54px 46px}.hsm{font-size:12px}
.h1r.z{grid-template-columns:minmax(0,1fr) auto 80px}.h1r.z .h1ph{display:none}}

.nwpage{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:16px}
.nwb .hhi{min-height:130px;justify-content:flex-start;padding-left:34px}.nwbi{flex-direction:row!important;align-items:center;gap:22px!important}.nwlogo{width:210px;height:auto;aspect-ratio:698/170}
.nwbt{display:flex;flex-direction:column;gap:3px;padding-left:22px;border-left:1px solid rgba(255,255,255,.14)}.nwbt b{font-size:20px;font-weight:600;color:#fff;letter-spacing:-.01em}.nwbt span{font-size:13.5px;color:#A3A3AC}
.nwgrid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:16px;align-items:start}
.nwopen{all:unset;box-sizing:border-box;cursor:text;display:flex;align-items:center;gap:12px;padding:12px 16px;background:var(--surface);border:1px solid var(--line);border-radius:14px;color:var(--muted);font-size:14px}.nwopen:hover{border-color:#5A5E66}
.nwplus{width:26px;height:26px;border-radius:50%;background:var(--line2);display:flex;align-items:center;justify-content:center;font-size:17px;color:var(--ink2)}
.nwcats{display:flex;gap:6px;flex-wrap:wrap}.nwcats label{cursor:pointer}.nwcats input{display:none}.nwcats span{display:inline-block;font-size:12.5px;padding:4px 10px;border-radius:999px;border:1px solid var(--line);color:var(--ink2)}.nwcats input:checked+span{border-color:var(--c);color:var(--c);background:color-mix(in srgb,var(--c) 12%,transparent);font-weight:600}
.nw{gap:8px;border-top:3px solid var(--c)}
.nw.fresh{border-color:#4FB57F;background:linear-gradient(180deg,rgba(79,181,127,.10),transparent 70%),var(--surface);box-shadow:0 0 0 1px #4FB57F,0 10px 30px -14px rgba(79,181,127,.55)}.nw.fresh.anim{animation:nwglow 1.6s ease-out 2}
.nw.fresh .nwnew{background:#4FB57F;color:#fff;padding:2px 8px;border-radius:999px}
@keyframes nwglow{0%{box-shadow:0 0 0 1px #4FB57F,0 0 0 0 rgba(79,181,127,.55)}70%{box-shadow:0 0 0 1px #4FB57F,0 0 0 12px rgba(79,181,127,0)}100%{box-shadow:0 0 0 1px #4FB57F,0 10px 30px -14px rgba(79,181,127,.55)}}
@media(prefers-reduced-motion:reduce){.nw.fresh.anim{animation:none}}.nw.big{padding:22px 24px}.nw.big h3{font-size:22px;letter-spacing:-.02em}.nw.big .nwt{font-size:15px}
.nwtop{display:flex;align-items:center;gap:10px}.nwact{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 9px;border:1px solid var(--line);border-radius:7px;font-size:12px;color:var(--ink2)}.nwact svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.nwact:hover{background:var(--hover);color:var(--ink)}.nwact.del:hover{border-color:#C0392B;color:#EE7B6A;background:rgba(192,57,43,.1)}@media(max-width:700px){.nwact span{display:none}}.nwcat{font-style:normal;font-size:11.5px;font-weight:650;color:var(--c)}
.nwlist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.nw .nwh{margin-top:auto;padding-top:6px;font-size:12.5px;color:var(--muted)}.nw .nwh .hav{width:22px;height:22px;font-size:9.5px!important}.nw .nwh b{color:var(--ink2);font-weight:600}
.nwempty{align-items:center;text-align:center;padding:40px 24px}.nwempty b{font-size:15px}.nwempty span{color:var(--muted);font-size:13.5px;max-width:420px}
.nww{gap:10px}.nwnum{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 10px}.nwnum b{display:block;font-size:24px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.nwnum span{font-size:12px;color:var(--muted);line-height:1.3;display:block}
.nwteam{display:flex;flex-direction:column}.nwtm{display:flex;align-items:center;gap:9px;padding:5px 0;border-top:1px solid var(--line2)}.nwtm:first-child{border-top:0}.nwtm>span:not(.nwic):not(.hav):not(.nwav){flex:1;min-width:0}.nwteam .nwtm .hav{cursor:zoom-in;width:26px;height:26px;font-size:10px!important}.nwteam .nwtm b{display:block;font-size:13px;font-weight:550;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nwteam .nwtm small{display:block;font-size:11.5px;color:var(--muted);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nwph{user-select:all}.nwsec{display:flex;flex-direction:column}.nwsec+.nwsec{margin-top:20px}.nwsh{display:flex;justify-content:space-between;align-items:baseline;font-size:12px;font-weight:650;color:var(--ink2);padding:4px 0 5px;margin-bottom:2px;border-bottom:1px solid var(--line)}.nwsh b{font-weight:600}.nwtt{font-size:11.5px;color:#E0A867;font-weight:600;padding:6px 0 0}.nwown{font-style:normal;font-size:10.5px;font-weight:700;color:#E8B04B;margin-left:4px;letter-spacing:.01em}.nwlead{font-style:normal;font-size:10.5px;font-weight:600;color:#E0A867;margin-left:4px}.nwsec .nwtm:first-of-type{border-top:0}.nwav{position:relative;flex:none;display:flex}.nwbig{display:none;position:absolute;left:-6px;top:50%;width:132px;height:132px;border-radius:14px;object-fit:cover;transform:translate(-100%,-50%) scale(.92);opacity:0;box-shadow:0 18px 40px -12px rgba(0,0,0,.6);border:2px solid var(--surface);z-index:30;pointer-events:none;transition:opacity .15s,transform .15s}@media(hover:hover){.nwbig{display:block}.nwav:hover .nwbig{opacity:1;transform:translate(-100%,-50%) scale(1)}}.nwi.nwinfo{position:relative;cursor:help}.nwpop{display:none;position:absolute;right:0;top:30px;z-index:20;width:260px;padding:10px 12px;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 12px 30px -10px rgba(0,0,0,.5);font-size:12.5px;line-height:1.45;color:var(--ink2);white-space:normal;cursor:default}.nwpop b{display:block;font-size:13px;color:var(--ink);margin-bottom:3px}.nwinfo:hover .nwpop,.nwinfo:focus .nwpop,.nwinfo:focus-within .nwpop{display:block}
.nwic{display:flex;gap:2px;flex:none}.nwi{all:unset;cursor:pointer;width:26px;height:26px;border-radius:7px;display:flex;align-items:center;justify-content:center;color:var(--muted)}.nwi:hover{background:var(--hover);color:var(--ink)}.nwi.ch:hover{color:#4FB57F}.nwi svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}.nwtm b{display:block;font-size:13.5px;font-weight:550}.nwtm small{font-size:12px;color:var(--muted)}
.nwapp{display:flex;flex-direction:column;gap:7px}.nwapp div{display:flex;gap:9px;font-size:13px;line-height:1.4;color:var(--ink2)}.nwapp i{width:6px;height:6px;border-radius:50%;background:#4FB57F;margin-top:6px;flex:none}
@media(max-width:1000px){.nwgrid{grid-template-columns:1fr}.nwlist{grid-template-columns:1fr}.nwlogo{width:150px}}
@media(max-width:600px){.nwbi{flex-direction:column!important;align-items:flex-start!important}.nwbt{border-left:0;padding-left:0}}
.nwf{display:flex;flex-direction:column;gap:8px}.nwf input:not([type=checkbox]),.nwf textarea{width:100%;border:1px solid var(--line);border-radius:9px;padding:8px 12px;font:inherit;background:var(--surface);color:var(--ink);resize:vertical}.nwf input{font-weight:600}
.nwff{display:flex;align-items:center;gap:8px}.nwff .btn{width:auto}
.nw{gap:6px}.nw.pin{border-color:rgba(224,168,103,.55)}
.nwh{display:flex;align-items:center;gap:10px}.nwh .hav{width:30px;height:30px;font-size:11px!important}.nwa b{display:block;font-size:13.5px}.nwa small{font-size:12px;color:var(--muted)}
.nwpin{font-style:normal;font-size:11.5px;font-weight:600;color:#E0A867}.nwnew{font-style:normal;font-size:11.5px;font-weight:600;color:#4FB57F}
.nw h3{margin:4px 0 0;font-size:16px}.nwt{font-size:14px;line-height:1.55;color:var(--ink2)}.nwt a{color:#6FA3D8}
.nwc{display:flex;gap:14px;align-items:flex-start;padding:16px 18px;background:#171a18;border:0}html:not(.dark) .nwc{background:#f1f3f0}.nwc>.hav{width:36px!important;height:36px!important;font-size:13px!important;flex:none}.nwct{flex:1;min-width:0;display:flex;flex-direction:column}.nwct input,.nwct textarea{all:unset;box-sizing:border-box;width:100%;font:inherit;color:var(--ink);background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important}.nwct input{font-size:15px;padding:6px 0}.nwct input::placeholder,.nwct textarea::placeholder{color:var(--muted)}.nwct textarea{font-size:13.5px;color:var(--ink2);padding:6px 0 14px;resize:none;min-height:0;height:auto;white-space:pre-wrap;field-sizing:content;max-height:300px;overflow:auto}.nwcb{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding-top:10px;border-top:1px solid #2a2f2c}.nwcb .nwcats span{border:0!important;background:none!important;padding:2px 0!important;color:var(--muted);font-size:12.5px}.nwcb .nwcats{gap:12px}.nwcb .nwcats input:checked+span{color:var(--ink)!important;text-shadow:0 0 .6px currentColor}.nwcp{display:flex;align-items:center;gap:5px;font-size:12.5px;color:var(--muted);cursor:pointer}.nwcp input{display:none}.nwcp svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.7}.nwcp:has(input:checked){color:#E0A867}.nwcs{all:unset;cursor:pointer;background:#5fc77e;color:#0b1a0c;font-weight:650;font-size:13px;padding:6px 14px}.nwcs:hover{filter:brightness(1.08)}.nwcx{all:unset;cursor:pointer;font-size:13px;color:var(--muted);padding:6px 4px}.nwe0{color:var(--muted);font-size:13.5px;margin:6px 2px}
.nwtw{border-left:1px solid var(--line2);padding:2px 0 8px 22px;display:flex;flex-direction:column;gap:6px}.nwtw .hph h3{font-size:14px;font-weight:600}.nwtw .nwsh{font-size:11.5px;color:var(--muted);font-weight:500;border:0!important;padding:14px 0 4px!important;display:flex;justify-content:space-between}.nwtw .nwsh b{font-weight:500}.nwtw .nwtm{border-top:0!important;padding:6px 0!important;gap:11px}.nwtw .nwtm .hav{width:32px!important;height:32px!important;font-size:11.5px!important}.nwtw .nwtm b{font-size:13.5px;font-weight:600}.nwtw .nwtm small{font-size:12px;color:var(--muted)}.nwtw .nwi{opacity:.45}.nwtw .nwtm:hover .nwi{opacity:1}.nwtw .nwtm:hover{background:linear-gradient(90deg,var(--hover),transparent)}@media(max-width:1000px){.nwtw{border-left:0;padding-left:0;border-top:1px solid var(--line2);padding-top:12px}}
@media (pointer:coarse),(max-width:1199px){.nwct input{font-size:16px;padding:10px 0}.nwcb{gap:16px}.nwcb .nwcats span,.nwcp{font-size:14.5px;padding:6px 0!important}.nwcs{padding:11px 18px;font-size:15px}.nwtw .nwi{opacity:1}}
.nwtw .nwsec{margin:0!important;padding:0!important;border:0!important}.nwtw .nwsec+.nwsec{margin-top:6px!important}.nwcp:has(input:checked){color:var(--ink);font-weight:400}
.nwb .htr.nwrs{opacity:1!important;top:0;right:0;height:100%;width:100%}.nwc{background:#141416!important}.nwcs{background:#f2f2f3!important;color:#0a0a0b!important}html:not(.dark) .nwc{background:#f1f2f3!important}html:not(.dark) .nwcs{background:#16181a!important;color:#fff!important}
.mphb{margin-bottom:6px}.mphb .mph{flex-direction:row!important;align-items:center!important;gap:18px!important;padding-left:34px;min-height:130px;justify-content:flex-start;margin:0!important;position:relative}.mphb .mph h1{color:#fff}.mphb .mphr{color:rgba(255,255,255,.62)}.home .hp{background:#141416!important;border:0!important;border-radius:0!important;box-shadow:none!important}html:not(.dark) .home .hp{background:#f1f2f3!important}
.home .pvtb{border:0!important;border-radius:0!important;background:#141416!important}.home .pvc1{border-left-color:#202124!important}.home .pvc1.on{background:#1b1b1e!important}.home .pvc1.on::before{opacity:1;background:#f2f2f3!important}.home .pvsub button{border-radius:0!important;border-color:#26272a!important}.home .pvsub button.on{background:#f2f2f3!important;border-color:#f2f2f3!important;color:#0a0a0b!important}.home .pbl{border:0!important;border-radius:0!important;background:#141416!important}.home .pbr{border-top-color:#202124!important}.home .pbgo{background:#f2f2f3!important;color:#0a0a0b!important;border-radius:0!important}.home .pbb{background:#18181b!important}.home .mpt{border-bottom-color:#26272a!important}html:not(.dark) .home .pvtb,html:not(.dark) .home .pbl{background:#f1f2f3!important}html:not(.dark) .home .pvc1.on::before{background:#16181a!important}html:not(.dark) .home .pvsub button.on,html:not(.dark) .home .pbgo{background:#16181a!important;border-color:#16181a!important;color:#fff!important}
.home .chin,.home .pbempty,.home .ctree,.home .ctile,.home .crec2{background:#141416!important;border:0!important;border-radius:0!important;box-shadow:none!important}.home .btn,.home .pbf,.home .h1r,.home .ctm,.home .cb,.home .cct,.home .fgi,.home .chav+span{border-radius:0!important}.home .pnsr,.home .chin input,.home .csr,.home .csr input{border-radius:0!important;background:#141416!important;border-color:#26272a!important;box-shadow:none!important}.home .pbf.on,.home .ctm{box-shadow:none!important}
.home .pvc1{padding:8px 14px 9px!important;gap:2px!important}.home .pvc1 span{font-size:12px}.home .pvc1 b{font-size:17px!important;font-weight:600!important}.home .pvsub{margin-top:8px!important}.home .pvsub button{height:26px!important;font-size:12.5px!important;padding:0 10px!important}.home .pbr{min-height:36px!important;padding:4px 14px!important;font-size:13px!important}.home .pbgo{font-size:12px!important;padding:3px 9px!important}.home .hp{padding:12px 14px!important}.home .hph h3{font-size:13.5px!important;font-weight:600}.home .hg{margin-top:14px!important;gap:14px!important}.home .mpt{margin-bottom:14px!important}.home .mpt button{font-size:13.5px}
html:not(.dark) .home .chin,html:not(.dark) .home .pbempty,html:not(.dark) .home .ctree,html:not(.dark) .home .ctile,html:not(.dark) .home .crec2,html:not(.dark) .home .pnsr,html:not(.dark) .home .chin input{background:#f1f2f3!important;border-color:#dfe2e5!important}
.home .pvtb{background:none!important}.home .pvc1{border-left-color:#1c1d20!important}.home .pvc1 span{color:#6f7277!important}.home .pvc1 b{color:#9a9da2!important;font-size:15px!important}.home .pvc1.on{background:none!important}.home .pvc1.on b,.home .pvc1.on span{color:#d6d7d9!important}.home .pvc1.on::before{background:#55575c!important;height:1px!important}.home .pvsub button{border:0!important;background:none!important;color:#6f7277!important;padding:0 8px!important}.home .pvsub button.on{background:none!important;color:#d6d7d9!important;box-shadow:inset 0 -1px 0 #8a8d92}.home .pvsub button b{color:#55575c!important}
.home .pbl{background:#1b1b1e!important}.home .pbr{color:#f2f2f3}
.home .hg .hp{background:none!important;padding:10px 0!important;border-top:1px solid #1c1d20!important}.home .hg .hp .hph h3{font-size:12.5px!important;color:#8b8d92;font-weight:500}.home .hg .hp,.home .hg .hp *{--ink:#a4a6aa;color:inherit}.home .hg .hp{color:#a4a6aa}.home .hg .hp b{color:#b9bbbf!important;font-weight:550}.home .hg .hp .hav{opacity:.75}
html:not(.dark) .home .pbl{background:#fff!important;box-shadow:0 0 0 1px #e3e5e8}html:not(.dark) .home .hg .hp b{color:#4a4d52!important}
.home .pvc1.on{background:#1b1b1e!important}.home .pvc1.on span{color:#d6d7d9!important}.home .pvc1.on b{color:#f2f2f3!important}.home .pvc1.on::before{background:#f2f2f3!important;height:2px!important;opacity:1!important}html:not(.dark) .home .pvc1.on{background:#f1f2f3!important}html:not(.dark) .home .pvc1.on b{color:#16181a!important}html:not(.dark) .home .pvc1.on::before{background:#16181a!important}
.nw2{background:#121214;padding:14px 18px 16px;margin-top:10px;display:flex;flex-direction:column;gap:6px;position:relative}.nw2.big{padding:18px 20px 20px}.nw2.big h3{font-size:19px}.nw2h{display:flex;align-items:center;gap:9px;font-size:12.5px}.nw2h .hav{width:24px!important;height:24px!important;font-size:9.5px!important}.nw2h b{font-weight:600;color:var(--ink)}.nw2d{color:var(--muted)}.nw2c{font-style:normal;color:var(--c);font-size:12px}.nw2p{font-style:normal;color:#E0A867;font-size:12px}.nw2n{font-style:normal;color:#0a0a0b;background:#f2f2f3;font-size:11px;font-weight:650;padding:1px 6px}.nw2a{all:unset;cursor:pointer;font-size:12px;color:var(--muted);opacity:0;transition:opacity .12s;padding:2px 4px}.nw2:hover .nw2a{opacity:1}.nw2a:hover{color:var(--ink)}.nw2a.del:hover{color:#E2665A}.nw2 h3{margin:4px 0 0;font-size:15.5px;font-weight:650}.nw2 .nwt{font-size:14px;line-height:1.55;color:var(--ink2)}.nw2.fresh{box-shadow:inset 2px 0 0 #f2f2f3}.nwlist2{display:flex;flex-direction:column}html:not(.dark) .nw2{background:#f1f2f3}@media (pointer:coarse),(max-width:1199px){.nw2a{opacity:1;font-size:14px;padding:8px 6px}}
.home .pvsub{min-height:30px;align-items:center}.pvsub0{visibility:hidden}.home .pbe{margin:0!important;padding:0 14px!important;min-height:36px;display:flex;align-items:center;font-size:13px!important}
.home .hfe{opacity:.62}.home .hfe:hover{opacity:1}.home .hfe .hav{filter:grayscale(1)}.home .hfe.nw{opacity:1;background:linear-gradient(90deg,rgba(122,30,48,.38),rgba(122,30,48,.08))!important;box-shadow:inset 2px 0 0 #8e2a3e}.home .hfe.nw .hav{filter:none}.home .hfe.nw b,.home .hfe.nw em{color:#f0dfe2!important}.home .hfe.nw time{color:#d79aa6!important}
.home .pbr:has(.pbgo:hover){background:none!important}.home .pbgo{transition:background .12s,box-shadow .12s}.home .pbgo:hover{background:#fff!important;box-shadow:0 0 0 3px rgba(255,255,255,.18)}html:not(.dark) .home .pbgo:hover{background:#000!important;box-shadow:0 0 0 3px rgba(0,0,0,.12)}
.nw2{border-top:1px solid rgba(255,255,255,.06)}html:not(.dark) .nw2{border-top-color:rgba(0,0,0,.06)}
.nwtw .nwsh b{display:none}.nwtw .hph .hsm{font-size:11.5px;font-weight:500;color:var(--muted);opacity:.7;font-variant-numeric:tabular-nums;border:1px solid var(--line2);padding:1px 7px;border-radius:9px;line-height:1.4}
.nwtw .nwtm b{font-size:13px!important;font-weight:500!important;color:#b9bbbf!important}.nwtw .nwtm small{color:#76797e!important;font-size:11.5px!important}.nwtw .nwtm .hav{width:28px!important;height:28px!important;opacity:.8}.nwtw .nwtm:hover b{color:var(--ink)!important}.nwtw .nwtm:hover .hav{opacity:1}.nwtw .nwown,.nwtw .nwlead{opacity:.75;font-weight:500!important}html:not(.dark) .nwtw .nwtm b{color:#4a4d52!important}
.nwtw .nwtm{cursor:pointer}.nwtw .nwi{width:32px!important;height:32px!important;opacity:.6}.nwtw .nwi svg{width:18px!important;height:18px!important}.nwpd{min-width:min(420px,86vw)}.nwph{display:flex;align-items:center;gap:16px;margin-bottom:16px}.nwph img,.nwpi{width:64px;height:64px;border-radius:50%;object-fit:cover;flex:none}.nwpi{display:flex;align-items:center;justify-content:center;background:#2f6b4c;color:#fff;font-weight:650;font-size:22px}.nwph h2{margin:0;font-size:19px}.nwph small{color:var(--muted);font-size:13px}.nwpr{display:grid;grid-template-columns:110px 1fr;gap:12px;padding:9px 0;border-top:1px solid var(--line2);font-size:13.5px}.nwpr span{color:var(--muted)}.nwpr b{font-weight:500}.nwpr a{color:var(--ink)}.nwpa{border-top:1px solid var(--line2);padding:10px 0 4px;font-size:13.5px}.nwpa span{color:var(--muted);font-size:12.5px}.nwpa p{margin:4px 0 0;line-height:1.5;color:var(--ink2)}
.nw2h{font-size:11.5px!important;gap:7px!important}.nw2h .hav{width:18px!important;height:18px!important;font-size:8px!important;opacity:.6}.nw2h b{font-weight:500!important;color:#76797e!important;font-size:11.5px}.nw2d{color:#5d6065!important}.nw2c,.nw2p{font-size:11px!important;opacity:.7}.nw2 .nwt{margin-top:2px}html:not(.dark) .nw2h b{color:#8a8d92!important}
.nwco{margin-top:8px;display:flex;flex-direction:column;gap:2px}.nwcm{display:flex;gap:8px;padding:7px 0 3px;border-top:1px solid rgba(255,255,255,.04)}.nwcm .hav{width:20px!important;height:20px!important;font-size:8px!important;opacity:.7;flex:none;margin-top:1px}.nwcm span{display:flex;align-items:center;gap:7px;font-size:11.5px}.nwcm b{font-weight:500;color:#8b8d92}.nwcm small{color:#5d6065}.nwcm p{margin:2px 0 0;font-size:13px;color:var(--ink2);line-height:1.45}.nwcm:hover .nw2a{opacity:1}.nwcb2{all:unset;cursor:pointer;align-self:flex-start;font-size:12px;color:#6f7277;padding:4px 0}.nwcb2:hover{color:var(--ink)}.nwcf{display:flex;gap:10px;align-items:center;border-top:1px solid rgba(255,255,255,.05);padding-top:8px}.nwcf input{all:unset;flex:1;font-size:13px;color:var(--ink);padding:5px 0;border-bottom:1px solid #2a2b2e!important;background:none!important}.nwcf input:focus{border-bottom-color:#8b8d92!important}html:not(.dark) .nw2{background:#f5f6f7}
.nwco{margin-top:10px;padding-left:14px;border-left:1px solid rgba(255,255,255,.06)}.nwcm{border-top:0!important;padding:6px 0 2px!important}.nwcm .nwcq{flex:1;min-width:0}.nwcm p{font-size:12.5px!important;color:#a4a6aa!important}.nwcm span{font-size:11px!important}.nwcm .hav{width:18px!important;height:18px!important}.nwcm.sub{margin-top:2px;padding-left:12px!important;border-left:1px solid rgba(255,255,255,.06)}.nwcm .nwcm .nwcm .nwcm .nwcm.sub{padding-left:0!important;border-left:0}.nwcb2{font-size:11.5px!important;padding:6px 0 0!important}.nwcf{border-top:0!important;padding-top:4px!important}.nwcf input{font-size:12.5px!important}
.nwcm.sub>.hav{width:14px!important;height:14px!important;font-size:6.5px!important;margin-top:2px}.nwcm.sub .nwcm.sub>.hav{width:12px!important;height:12px!important;font-size:0!important}
.nw2no{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border:1px solid rgba(255,255,255,.1);border-radius:9px;font-size:10px;color:#6f7277;font-variant-numeric:tabular-nums;flex:none}html:not(.dark) .nw2no{border-color:rgba(0,0,0,.12)}
.nw2h>b,.nw2h>span,.nw2h>i,.nw2h>button,.nwcm .nwcq>span>*{line-height:18px!important;display:inline-flex;align-items:center}.nwcm .nwcq>span{align-items:center!important;line-height:18px}.nwcm small{font-size:11px!important}.nw2d{font-size:11.5px!important}
.nwcm{align-items:flex-start}.nwcm>.hav{margin-top:7px!important}.nwcm.sub>.hav{margin-top:9px!important}.nwcm.sub .nwcm.sub>.hav{margin-top:10px!important}
.nw2a{opacity:1!important;color:#34363a!important}.nw2a:hover{color:#e9eaeb!important}.nw2a.del:hover{color:#E2665A!important}html:not(.dark) .nw2a{color:#cdd0d3!important}html:not(.dark) .nw2a:hover{color:#16181a!important}
.home .pbt{display:flex;align-items:center;gap:10px;min-width:0}.home .pbt b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pbch,.pbdl{font-style:normal;font-size:11px;white-space:nowrap;flex:none;padding:1px 7px;line-height:16px}.pbch{color:#f0dfe2;background:rgba(122,30,48,.55);box-shadow:inset 2px 0 0 #8e2a3e}.pbdl{color:#8b8d92;border:1px solid #2a2b2e}.pbdl.soon{color:#e0a867;border-color:rgba(224,168,103,.35)}.pbdl.late{color:#e2665a;border-color:rgba(226,102,90,.4)}
.nw2h .nw2no{position:absolute;left:-9px;top:-10px;background:#111213;z-index:1}html:not(.dark) .nw2h .nw2no{background:#fff}
.nw2h .nw2no{min-width:0!important;width:9px!important;height:9px!important;padding:0!important;left:-5px!important;top:-5px!important;border-color:rgba(255,255,255,.16)!important}
.ov.nwpo{align-items:center!important}.modal.nwpm{max-width:440px!important;padding:0!important;overflow:hidden;background:#141416!important;border:1px solid #232427!important;border-radius:6px!important}.nwpm .nwpd{min-width:0}.nwpm .nwph{margin:0;padding:24px 24px 20px;gap:18px;align-items:center;background:radial-gradient(circle at 100% 0,rgba(224,168,103,.10),transparent 60%)}.nwpm .nwph img,.nwpm .nwpi{width:72px;height:72px}.nwpm .nwph h2{font-size:19px;font-weight:650;letter-spacing:-.01em}.nwpm .nwph small{display:block;margin-top:2px}.nwpt{display:flex;flex-wrap:wrap;gap:5px;margin-top:9px}.nwpt i{font-style:normal;font-size:11px;color:#a4a6aa;border:1px solid #2a2b2e;padding:1px 7px}.nwpt i.o{color:#e0a867;border-color:rgba(224,168,103,.35)}.nwpb{padding:4px 24px 8px}.nwpm .nwpr{display:flex!important;align-items:center;gap:12px;padding:11px 0!important;border-top:1px solid #1f2023!important;color:var(--ink);text-decoration:none;font-size:13.5px}.nwpm .nwpr svg{width:16px;height:16px;fill:none;stroke:#76797e;stroke-width:1.6;flex:none}.nwpm a.nwpr:hover span{text-decoration:underline}.nwpm .nwpa{border-top:1px solid #1f2023;padding:12px 0 6px}.nwp0{color:var(--muted);font-size:13px;margin:12px 0}.nwpf{display:flex;justify-content:flex-end;gap:10px;padding:14px 24px 18px;border-top:1px solid #1f2023}.nwpx{all:unset;cursor:pointer;font-size:13px;color:var(--muted);padding:7px 10px}.nwpx:hover{color:var(--ink)}html:not(.dark) .modal.nwpm{background:#fff!important;border-color:#e3e5e8!important}
.nwcm .nwcq>span{display:flex!important;width:100%}.nwcsp{flex:1}.nwcm .nwcq>span .nw2a{font-size:11px!important;padding:0 6px!important}.nwcm .nwcq>span .nw2a+.nw2a{border-left:1px solid #26272a}.nwcm .nwcq>span .nw2a.del{} 
.nwcm .nwcq>span .nw2a+.nw2a{border-left:0!important}.nwci{display:inline-flex!important;align-items:center;justify-content:center;width:22px;height:18px;padding:0!important}.nwci svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.nwcu{font-size:10.5px;color:#5d6065}
.nwcm .nwcq>span{width:auto!important}.nwcm .nwcq>span small{margin-right:4px}
.nw2a.nwci.rp{color:#4f6f96!important}.nw2a.nwci.rp:hover{color:#7fb0e0!important}.nw2a.nwci.del{color:#7a3550!important}.nw2a.nwci.del:hover{color:#b8507a!important}
.nwci,.nwci:hover,.nwci:focus,.nwci:active,.nwci:focus-visible{background:none!important;box-shadow:none!important;outline:none!important;border:0!important}.nwci{width:18px!important;min-width:0!important;max-width:18px!important;height:18px!important;min-height:0!important;margin:0!important;padding:0!important;flex:none!important}.nwci svg{width:13px!important;height:13px!important;stroke-width:1.6!important}.nwcm .nwcq>span{gap:4px!important}.nwcm .nwcq>span small{margin-right:6px!important}.nw2a.nwci:not(.rp):not(.del){color:#55575c!important}.nw2a.nwci:not(.rp):not(.del):hover{color:#d6d7d9!important}
.nwcm .nwcq>span .nw2a.nwci{padding:0!important;width:18px!important}
`;
document.head.appendChild(css);
})();
