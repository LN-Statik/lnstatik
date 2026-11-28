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
function pRecent(D){if(!D.recent.length)return '';const login=me()?me().login:'';
  return `<div class="hp hw"><div class="hph"><h3>Pokračuj, kde si skončil</h3><span class="dim">${srv()&&!isAdm()?'tvoje CP a projekty':'naposledy upravované'}</span></div><div class="hl">${D.recent.map(p=>{const L=(p.log||[]).filter(l=>!login||!srv()||isAdm()||l.by===login).sort((a,b)=>String(b.d).localeCompare(String(a.d)))[0];
    return row(p,L?`<span>${esc(when(String(L.d||'')))}</span> · <span data-notr>${esc(String(L.t||'').slice(0,90))}</span>`:esc([p.client,p.place].filter(Boolean).join(' · ')))}).join('')}</div></div>`}
const ago=(a,b)=>Math.max(0,dayDiff(a,b));
const dn=n=>n===1?'deň':n>1&&n<5?'dni':'dní';
const sentD=p=>(p.log||[]).filter(l=>/Odoslan/.test(String(l.t))).map(l=>String(l.d)).sort().pop()||String(p.created||'');
const lastAct=p=>(p.log||[]).map(l=>String(l.d||'')).sort().pop()||String(p.created||'');
const dlBadge=(p,t)=>{if(!p.deadline)return '<span class="hdl dim">bez termínu</span>';const n=dayDiff(p.deadline,t);return `<span class="hdl ${n<0?'bad':n<=7?'warn':''}">${esc(fd(p.deadline))}</span>`};
const fl=o=>`S.pFl=Object.assign({typ:'',st:'act',ph:'',rep:'',yr:'',mk:'',sort:'no'},${JSON.stringify(o).replace(/"/g,"'")});S.proj=null;S.pTpl=false;go('projekty')`;
function kpi(v,l,sub,c,on){return `<button class="hkp" ${on?`onclick="${on}"`:'disabled'} style="--c:${c}"><b>${v}</b><span>${l}</span>${sub?`<small>${sub}</small>`:''}</button>`}
function pCp(D){if(!can('cp.view'))return '';const t=D.t;const by=s=>D.cps.filter(p=>(p.status||'rozprac')===s);
  const lim=(()=>{const d=new Date();d.setDate(d.getDate()-90);return d.toISOString().slice(0,10)})();
  const rz=by('rozprac'),po=by('poslana'),pr=by('prijata').filter(p=>String(p.created||'')>=lim),za=by('zamietnuta').filter(p=>String(p.created||'')>=lim);
  const avgW=po.length?Math.round(po.reduce((s,p)=>s+ago(t,sentD(p)),0)/po.length):0;
  const rate=pr.length+za.length?Math.round(pr.length/(pr.length+za.length)*100):null;
  const noZk=by('prijata').filter(p=>!p.zkId);
  const open=[...po.map(p=>({p,w:ago(t,sentD(p)),k:0})),...rz.map(p=>({p,w:ago(t,String(p.created||t)),k:1}))].sort((a,b)=>a.k-b.k||(a.k?String(a.p.deadline||'9').localeCompare(String(b.p.deadline||'9')):b.w-a.w));
  const u=U();
  return `<div class="hp"><div class="hph"><h3>Cenové ponuky</h3><span class="pjsp"></span><button class="btn sm" onclick="${fl({typ:'cp'})}">Všetky ponuky</button>${can('cp.create')?`<button class="btn sm p" onclick="go('projekty');setTimeout(()=>PJ.newDlg('cp'),50)">+ Cenová ponuka</button>`:''}</div>
   <div class="hkps">${kpi(rz.length,'rozpracované','','#E0A33A',fl({typ:'cp',ph:'cp:rozprac'}))}${kpi(po.length,'odoslané klientovi',po.length?`priemerne čakajú ${avgW} ${dn(avgW)}`:'','#6FA3D8',fl({typ:'cp',ph:'cp:poslana'}))}${kpi(pr.length,'prijaté za 90 dní',za.length?`zamietnuté ${za.length}`:'','#4FB57F','')}${kpi(rate==null?'–':rate+' %','úspešnosť ponúk','prijaté / rozhodnuté za 90 dní','#B07CD8','')}</div>
   ${noZk.length?`<div class="halert"><b>Prijaté ponuky bez projektu</b><span>Klient ponuku prijal, ale ešte nemá zákazkové číslo.</span><div class="hl">${noZk.map(p=>`<div class="hr2"><button class="hr" onclick="${openP(p.id)}"><i class="hk2 cp">CP</i><span class="hn"><b data-notr>${esc(u.fname(p))}</b><small data-notr>${esc([p.client,p.place].filter(Boolean).join(' · '))}</small></span></button>${can('zk.create')?`<button class="btn sm p" onclick="go('projekty');setTimeout(()=>PJ.toProject('${p.id}'),50)">Vytvoriť projekt</button>`:''}</div>`).join('')}</div></div>`:''}
   ${open.length?`<div class="htb"><div class="htr2 hth"><span>Otvorené ponuky</span><span>Obchodný zástupca</span><span>Stav</span><span>Čaká / vek</span><span>Termín</span></div>${open.slice(0,8).map(({p,w,k})=>`<button class="htr2" onclick="${openP(p.id)}"><span class="hn"><b data-notr>${esc(u.fname(p))}</b><small data-notr>${esc([p.client,p.place].filter(Boolean).join(' · '))}</small></span><span class="hc" data-notr>${esc((p.rep||{}).name||'–')}</span><span><i class="tag ${k?'warn':''}">${k?'Rozpracovaná':'Odoslaná'}</i></span><span class="hdays ${!k&&w>14?'bad':!k&&w>7?'warn':''}"><b>${w}</b> <span>${dn(w)}</span></span><span>${dlBadge(p,t)}</span></button>`).join('')}${open.length>8?`<button class="hmore" onclick="${fl({typ:'cp'})}">Zobraziť všetkých ${open.length}</button>`:''}</div>`:'<p class="dim hempty">Žiadne otvorené cenové ponuky.</p>'}</div>`}
function pZk(D){if(!can('zk.view'))return '';const u=U(),t=D.t;const act=D.zks.filter(p=>p.tpl&&D.act(p));
  const over=act.filter(p=>p.deadline&&dayDiff(p.deadline,t)<0),soon=act.filter(p=>p.deadline&&dayDiff(p.deadline,t)>=0&&dayDiff(p.deadline,t)<=7),nod=act.filter(p=>!p.deadline),stale=act.filter(p=>ago(t,lastAct(p))>=14);
  const cols=[];act.forEach(p=>{const P=u.phasesOf(p);const ph=P.find(x=>x.id===p.phase)||P[0];if(!ph)return;let c=cols.find(x=>x.n===ph.n);if(!c){c={n:ph.n,i:P.indexOf(ph),id:ph.id,it:[]};cols.push(c)}c.it.push({p,ph})});
  cols.sort((a,b)=>a.i-b.i);cols.forEach(c=>c.it.sort((a,b)=>String(a.p.deadline||'9').localeCompare(String(b.p.deadline||'9'))));
  const card=({p,ph})=>{const d=((p.done||{})[ph.id])||{},O=ph.out||[],ok=O.filter((_,k)=>d[k]).length,nx=O.find((_,k)=>!d[k]),st=ago(t,lastAct(p));
    return `<button class="hki" onclick="${openP(p.id)}"><b data-notr>${esc(u.fname(p))}</b><small class="hkc2" data-notr>${esc([p.client,(p.rep||{}).name].filter(Boolean).join(' · ')||'–')}</small>
      ${O.length?`<span class="hpgr"><span class="hpg"><i style="width:${Math.round(ok/O.length*100)}%"></i></span><small>${ok} / ${O.length}</small></span>`:''}
      ${nx?`<small class="hnx"><span>Ďalej:</span> <span>${esc(nx)}</span></small>`:''}
      <span class="hkf">${p.deadline?dlBadge(p,t):'<span class="hdl dim">bez termínu</span>'}${st>=14?`<span class="hst2"><span>bez pohybu</span> <b>${st}</b> <span>d</span></span>`:''}</span></button>`};
  return `<div class="hp"><div class="hph"><h3>Projekty podľa fázy</h3><span class="pjsp"></span><button class="btn sm" onclick="${fl({typ:'zk'})}">Všetky projekty</button>${can('zk.create')?`<button class="btn sm p" onclick="go('projekty');setTimeout(()=>PJ.newDlg('zk'),50)">+ Projekt</button>`:''}</div>
   <div class="hkps">${kpi(act.length,'rozpracované projekty','','#8E9399',fl({typ:'zk'}))}${kpi(over.length,'po termíne','','#EE7B6A','')}${kpi(soon.length,'termín do 7 dní','','#E0A33A','')}${kpi(stale.length,'bez pohybu 14+ dní',nod.length?`bez termínu ${nod.length}`:'','#6FA3D8','')}</div>
   ${cols.length?`<div class="hkb">${cols.map(c=>`<div class="hkc"><div class="hkh"><span>${esc(c.n)}</span><b>${c.it.length}</b></div>${c.it.slice(0,5).map(card).join('')}${c.it.length>5?`<button class="hkm" onclick="${fl({typ:'zk',ph:c.id})}">+ ${c.it.length-5} ďalšie</button>`:''}</div>`).join('')}</div>`:'<p class="dim hempty">Žiadne rozpracované projekty.</p>'}</div>`}
function pDeadlines(D){if(!D.dl.length)return `<div class="hp"><div class="hph"><h3>Termíny</h3></div><p class="dim">Na najbližšie 3 týždne nie je žiadny termín.</p></div>`;
  return `<div class="hp"><div class="hph"><h3>Termíny</h3><span class="dim">najbližšie 3 týždne</span></div><div class="hl">${D.dl.slice(0,7).map(({p,n})=>row(p,esc(fd(p.deadline)),`<span class="hdays ${n<0?'bad':n<=3?'warn':''}">${n<0?`<span>po termíne</span> <b>${-n}</b> <span>d</span>`:n===0?'<span>dnes</span>':`<span>o</span> <b>${n}</b> <span>d</span>`}</span>`)).join('')}</div></div>`}
function pFeed(D){const F=D.feed.slice(0,8);if(!F.length)return '';const u=U();
  return `<div class="hp"><div class="hph"><h3>Posledné zmeny</h3><span class="dim">celý tím</span></div><div class="hfd">${F.map(f=>`<button class="hfe" onclick="${openP(f.p.id)}">${initials(f.l.by,f.l.byn)}<span><b data-notr>${esc(f.l.byn||f.l.by||'')}</b> <small data-notr>${f.l.byn||f.l.by?'· ':''}${esc(f.p.no||'')}</small><em data-notr>${esc(String(f.l.t||'').slice(0,110))}</em></span><time>${esc(when(f.d))}</time></button>`).join('')}</div></div>`}
window.vHome=function(){if(!U())return '<p class="dim">Načítavam…</p>';const D=data();
  const cp=pCp(D),zk=pZk(D);
  return `<div class="home">${hero(D)}
   <div class="hg">
    <div class="hcol">${pRecent(D)}${D.cpFirst?cp+zk:zk+cp}</div>
    <div class="hcol hside">${pDeadlines(D)}${pFeed(D)}</div>
   </div></div>`};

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
.hp h4{margin:8px 0 0;font-size:12px;font-weight:600;color:var(--muted)}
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
.hfe{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:10px;align-items:start;padding:8px 6px;margin:0 -6px;border-radius:8px}.hfe:hover{background:var(--hover)}
.hav{width:28px;height:28px;border-radius:50%;object-fit:cover;display:flex;align-items:center;justify-content:center;background:#2F6B48;color:#fff;font-size:11px;font-weight:700}
.hfe span{min-width:0;font-size:13px;line-height:1.35}.hfe b{font-weight:600}.hfe small{color:var(--muted);font-size:12px}.hfe em{display:block;font-style:normal;color:var(--ink2);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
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
@media(max-width:700px){.hlk{grid-template-columns:repeat(2,minmax(0,1fr))}.hhs{flex-wrap:wrap}.hhs button{min-width:0;flex:1 1 40%}.hh h1{font-size:24px}}`;
document.head.appendChild(css);
})();
