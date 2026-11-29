/* LNStatik – správy medzi kolegami (len v aplikácii) */
(function(){
if(!window.LNS_SRV)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const me=()=>(window.AUTH&&AUTH.me)||{};
let CONV=[],OPEN=false,WITH=null,MSG=[],lastId=0,known={},tmr=null,ttmr=null;
const people=()=>window.PEOPLE||{};
const nm=l=>(people()[l]||{}).name||String(l||'').toUpperCase();
function av(l,sz){const p=people()[l]||{};return p.photo?`<img class="chav" style="width:${sz}px;height:${sz}px" src="${esc(p.photo)}" alt="">`:`<span class="chav" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.38)}px">${esc(String(l||'?').toUpperCase())}</span>`}
const linkify=t=>esc(t).replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g,'<br>');
function tm(s){const d=new Date(s);if(isNaN(d))return '';const t=new Date();const same=d.toDateString()===t.toDateString();const lg=window.LANG==='hu'?'hu-HU':'sk-SK';
  return same?d.toLocaleTimeString(lg,{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString(lg,{day:'numeric',month:'numeric'})+' '+d.toLocaleTimeString(lg,{hour:'2-digit',minute:'2-digit'})}
const unreadF=()=>CONV.reduce((s,c)=>s+(c.unread||0),0);

// ---------- súhrn konverzácií (každých 12 s) ----------
async function poll(){if(!window.AUTH||!AUTH.ok)return;try{const j=await SRV.apiJ('/chat');const prev=known;known={};
    j.convs.forEach(c=>{known[c.login]=c.last&&c.last.at;if(c.unread&&c.last&&!c.last.mine&&prev[c.login]!==undefined&&prev[c.login]!==c.last.at&&!(OPEN&&WITH===c.login))note(c)});
    const sig=JSON.stringify(j.convs),ch=sig!==poll.sig;poll.sig=sig;CONV=j.convs;badge();if(OPEN&&!WITH)draw();if(inl()){if(ch)drawIn(true)}else if(ch&&window.S&&S.view==='panel'&&typeof render==='function'&&!document.getElementById('mroot'))render()}catch(e){}}
function note(c){if(typeof toast!=='function')return;toast(`${nm(c.login)}: ${String(c.last.text).slice(0,70)}`);
  const t=document.querySelector('.toast:last-child,#toast');if(t){t.style.cursor='pointer';t.onclick=()=>CHAT.open(c.login)}}
function badge(){const n=unreadF();document.querySelectorAll('.chbadge').forEach(e=>e.textContent=n?n:'');
  const b=document.getElementById('chBtn');if(b)b.classList.toggle('has',!!n)}

// ---------- panel ----------
function shell(){let d=document.getElementById('chat');if(d)return d;d=document.createElement('div');d.id='chat';d.setAttribute('data-notr','');document.body.appendChild(d);return d}
function draw(){const d=shell();d.className=OPEN?'on':'';if(!OPEN){d.innerHTML='';return}
  const P=Object.values(people()).filter(p=>p.login!==me().login);
  if(!WITH){const byL={};CONV.forEach(c=>byL[c.login]=c);const L=P.map(p=>({p,c:byL[p.login]})).sort((a,b)=>String((b.c&&b.c.last&&b.c.last.at)||'').localeCompare(String((a.c&&a.c.last&&a.c.last.at)||''))||String(a.p.name).localeCompare(String(b.p.name),'sk'));
    d.innerHTML=`<div class="chh"><b>${tr2('Správy')}</b><span class="chsp"></span><button class="chx" onclick="CHAT.close()" title="${tr2('Zavrieť')}">×</button></div>
      <div class="chl">${L.length?L.map(({p,c})=>`<button class="chi ${c&&c.unread?'un':''}" onclick="CHAT.open('${p.login}')">${av(p.login,36)}<span class="chim"><b>${esc(p.name||p.login)}</b><small>${c&&c.last?(c.last.mine?tr2('Ty')+': ':'')+esc(c.last.text):esc(tr2(p.roleName||''))}</small></span><span class="chir">${c&&c.last?`<time>${esc(tm(c.last.at))}</time>`:''}${c&&c.unread?`<em>${c.unread}</em>`:''}</span></button>`).join(''):`<p class="chempty">${tr2('Zatiaľ tu nie sú žiadni kolegovia.')}</p>`}</div>`;return}
  const p=people()[WITH]||{login:WITH};
  d.innerHTML=`<div class="chh"><button class="chx" onclick="CHAT.back()" title="${tr2('Späť')}">‹</button>${av(WITH,30)}<span class="chhn"><b>${esc(p.name||WITH)}</b><small>${esc(tr2(p.roleName||''))}${p.phone?' · <a href="tel:'+esc(p.phone)+'">'+esc(p.phone)+'</a>':''}</small></span><span class="chsp"></span><button class="chx" onclick="CHAT.close()" title="${tr2('Zavrieť')}">×</button></div>
    <div class="chm" id="chm">${thread()}</div>
    <form class="chf" onsubmit="event.preventDefault();CHAT.send(this)"><textarea name="t" rows="1" placeholder="${tr2('Napíš správu…')}" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();this.form.requestSubmit()}" oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,140)+'px'"></textarea><button class="chs" title="${tr2('Odoslať')}"><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2-7z"/></svg></button></form>`;
  const m=document.getElementById('chm');if(m)m.scrollTop=m.scrollHeight;const t=d.querySelector('textarea');if(t)t.focus()}
// ---------- vložený messenger (Môj panel → Správy) ----------
const inl=()=>document.getElementById('chIn');let FQ='',FD='';const DPN=[['vedenie','Vedenie'],['ekonomika','Administratíva'],['obchod','Obchod'],['projekcia','Projekcia'],['it','IT'],['vyroba','Výroba'],['montaz','Montáž']];const dOf=p=>{const d=String(p.dept||'').split(',').filter(Boolean);if(p.owner&&!d.includes('vedenie'))d.unshift('vedenie');return d};
const relT=s=>{const d=new Date(s);if(isNaN(d))return '';const t=new Date(),lg=window.LANG==='hu'?'hu-HU':'sk-SK';const dd=Math.floor((new Date(t.toDateString())-new Date(d.toDateString()))/864e5);
  return dd===0?d.toLocaleTimeString(lg,{hour:'2-digit',minute:'2-digit'}):dd===1?tr2('včera'):dd<7?d.toLocaleDateString(lg,{weekday:'short'}):d.toLocaleDateString(lg,{day:'numeric',month:'numeric'})};
function rowHtml(p,c){const un=c&&c.unread;return `<button class="chi2${un?' un':''}${WITH===p.login?' on':''}" onclick="CHAT.open('${p.login}')">${av(p.login,38)}<span class="chim2"><span class="chim2t"><b>${esc(p.name||p.login)}</b>${c&&c.last?`<time>${esc(relT(c.last.at))}</time>`:''}</span><span class="chim2s"><small>${c&&c.last?(c.last.mine?'<i>'+tr2('Ty')+':</i> ':'')+esc(String(c.last.text).replace(/\s+/g,' ')):esc(tr2(String(p.roleName||p.title||'').replace(/[\s,;·]+$/,'')))}</small>${un?`<em>${c.unread}</em>`:''}</span></span></button>`}
function listHtml(){const P=Object.values(people()).filter(p=>p.login!==me().login&&p.active!==0&&(!FD||dOf(p).includes(FD))&&(!FQ||String(p.name||p.login).toLowerCase().includes(FQ.toLowerCase())));const byL={};CONV.forEach(c=>byL[c.login]=c);
  const R=P.filter(p=>byL[p.login]&&byL[p.login].last).sort((a,b)=>String(byL[b.login].last.at).localeCompare(String(byL[a.login].last.at)));
  const O=P.filter(p=>!R.includes(p)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'sk'));
  if(!P.length)return `<p class="chempty">${tr2(FQ?'Nikto sa nenašiel.':'Zatiaľ tu nie sú žiadni kolegovia.')}</p>`;
  return (R.length?`<div class="chsec">${tr2('Nedávne')}</div>${R.map(p=>rowHtml(p,byL[p.login])).join('')}`:'')+(O.length?`<div class="chsec">${tr2(R.length?'Ostatní kolegovia':'Kolegovia')}</div>${O.map(p=>rowHtml(p,null)).join('')}`:'')}
function drawIn(listOnly){const el=inl();if(!el)return;el.classList.toggle('th',!!WITH);
  if(listOnly&&el.querySelector('.chinl')){el.querySelector('.chinl').innerHTML=listHtml();return}
  const p=WITH?(people()[WITH]||{login:WITH}):null;const unr=unreadF();
  const P0=Object.values(people()).filter(x=>x.login!==me().login);const D=DPN.filter(([k])=>P0.some(x=>dOf(x).includes(k)));
  const recent=CONV.filter(c=>c.last).sort((a,b)=>String(b.last.at).localeCompare(String(a.last.at))).slice(0,4).map(c=>people()[c.login]).filter(Boolean);
  el.innerHTML=`<div class="chinside"><div class="chinh"><b>${tr2('Správy')}</b>${unr?`<em>${unr} ${tr2('neprečítané')}</em>`:''}</div>
     <div class="chinsr"><label class="chsrch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg><input placeholder="${tr2('Hľadať kolegu…')}" value="${esc(FQ)}" oninput="CHAT.filter(this.value)"></label>${D.length?`<div class="chdp2"><button class="${FD?'':'on'}" onclick="CHAT.dept('')">${tr2('Všetci')}</button>${D.map(([k,n])=>`<button class="${FD===k?'on':''}" onclick="CHAT.dept('${k}')">${tr2(n)}</button>`).join('')}</div>`:''}</div>
     <div class="chinl">${listHtml()}</div></div>
   <div class="chinmain">${p?`<div class="chh2"><button class="chx chinbk" onclick="CHAT.inBack()" title="${tr2('Späť')}">‹</button>${av(WITH,38)}<span class="chhn2"><b>${esc(p.name||WITH)}</b><small>${esc(tr2(String(p.title||p.roleName||'').replace(/[\s,;·]+$/,'')))}</small></span><span class="chsp"></span>
       ${p.phone?`<a class="chact" href="tel:${esc(p.phone)}" title="${tr2('Zavolať')} ${esc(p.phone)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></a>`:''}${p.email?`<a class="chact" href="mailto:${esc(p.email)}" title="${tr2('E-mail')} ${esc(p.email)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></a>`:''}${window.HOME&&HOME.person?`<button class="chact" onclick="HOME.person('${esc(WITH)}')" title="${tr2('Profil')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></button>`:''}</div>
    <div class="chm2" id="chm">${thread()}</div>
    <form class="chf2" onsubmit="event.preventDefault();CHAT.send(this)"><div class="chfin"><button type="button" class="chemo" title="${tr2('Emoji')}" onclick="CHAT.emo(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4 4 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="2.4"/></svg></button><textarea name="t" rows="1" placeholder="${tr2('Napíš správu pre')} ${esc(String(p.name||WITH).split(' ')[0])}…" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();this.form.requestSubmit()}" oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,160)+'px';this.form.classList.toggle('has',!!this.value.trim())"></textarea><button class="chs2" title="${tr2('Odoslať')} (Enter)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div><div class="chfh">${tr2('Enter odošle · Shift+Enter nový riadok')}</div></form>`
    :`<div class="chinempty2"><div class="chie"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg></div><b>${tr2('Vyber kolegu, s ktorým chceš písať')}</b><span>${tr2('Správy vidíte len vy dvaja.')}</span>${recent.length?`<div class="chrec">${recent.map(x=>`<button onclick="CHAT.open('${x.login}')">${av(x.login,30)}<span>${esc(String(x.name||x.login).split(' ')[0])}</span></button>`).join('')}</div>`:''}</div>`}</div>`;
  const m=document.getElementById('chm');if(m)m.scrollTop=m.scrollHeight;const t=el.querySelector('textarea');if(t&&matchMedia('(pointer:fine)').matches)t.focus()}
function thread(){if(!MSG.length)return `<div class="chnone"><div class="chie"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10h10M7 14h6"/><path d="M4 5h16v11H9l-5 4z"/></svg></div>${tr2('Zatiaľ žiadne správy. Napíš prvú.')}</div>`;const lg=window.LANG==='hu'?'hu-HU':'sk-SK';let lastDay='';const today=new Date().toDateString(),yest=new Date(Date.now()-864e5).toDateString();
  const ck2='<svg class="chck" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6.5l3 3 6.5-7"/><path d="M7 9.5l1 0 6.5-7"/></svg>',ck1='<svg class="chck" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5l3 3 6.5-7"/></svg>',clk='<svg class="chck" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="6" cy="6" r="4.5"/><path d="M6 3.5V6l1.7 1"/></svg>';
  let firstUnread=MSG.findIndex(x=>!x.mine&&x._new);
  return MSG.map((x,i)=>{const d=new Date(x.at),day=d.toDateString();let h='';if(day!==lastDay){h=`<div class="chday2"><span>${day===today?tr2('Dnes'):day===yest?tr2('Včera'):esc(d.toLocaleDateString(lg,{weekday:'long',day:'numeric',month:'long'}))}</span></div>`;lastDay=day}
    if(i===firstUnread)h+=`<div class="chnew"><span>${tr2('Nové správy')}</span></div>`;
    const prev=MSG[i-1],next=MSG[i+1];const sameP=prev&&prev.mine===x.mine&&new Date(x.at)-new Date(prev.at)<5*60e3&&new Date(prev.at).toDateString()===day&&!h;
    const sameN=next&&next.mine===x.mine&&new Date(next.at)-new Date(x.at)<5*60e3&&new Date(next.at).toDateString()===day;
    const t=d.toLocaleTimeString(lg,{hour:'2-digit',minute:'2-digit'});const st=x.mine?(x.read?`<span class="chrd">${ck2}</span>`:x.id?ck2.replace('chck','chck dl'):clk):'';
    const emo=/^\p{Extended_Pictographic}{1,3}$/u.test(String(x.text).trim().replace(/\s/g,''));
    return `${h}<div class="chr2 ${x.mine?'me':''}${sameP?' cp':''}${sameN?' cn':''}">${!x.mine?`<span class="chra">${sameN?'':av(WITH,28)}</span>`:''}<div class="chb2${emo?' emo':''}"><div class="chbt">${linkify(x.text)}<span class="chtm">${esc(t)}${st}</span></div></div></div>`}).join('')}
const tr2=t=>window.tr?tr(t):t;
async function loadThread(more){if(!WITH)return;try{const j=await SRV.apiJ('/chat/'+WITH+(more?'?after='+lastId:''));
    if(more){if(j.messages.length){MSG=[...MSG.filter(x=>!j.messages.some(y=>y.id===x.id)),...j.messages];}}else{MSG=j.messages;MSG.forEach(x=>{if(!x.mine&&!x.read)x._new=true})}
    // ✓✓ prečítané – obnov stav mojich správ
    if(more&&!j.messages.length){const r=await SRV.apiJ('/chat/'+WITH);MSG=r.messages}
    const nl=MSG.length?MSG[MSG.length-1].id:0;const changed=nl!==lastId||!more;lastId=nl;
    if(MSG.some(x=>!x.mine&&!x.read)||!more){await SRV.apiJ('/chat/'+WITH+'/read',{method:'POST',json:{},quiet:true}).catch(()=>{});MSG.forEach(x=>{if(!x.mine)x.read=true});const c=CONV.find(c=>c.login===WITH);if(c)c.unread=0;badge()}
    const m=document.getElementById('chm');if(m&&(changed||more)){const atEnd=m.scrollHeight-m.scrollTop-m.clientHeight<60;m.innerHTML=thread();if(atEnd||!more)m.scrollTop=m.scrollHeight}}catch(e){}}
window.CHAT={
  open(l){if(!inl()&&window.HTAB&&typeof go==='function'){S.hTab='spravy';try{localStorage.setItem('lns_htab','spravy')}catch(e){}go('panel');setTimeout(()=>CHAT.open(l),60);return}if(inl()){WITH=l||null;MSG=[];lastId=0;drawIn();if(WITH){loadThread(false);clearInterval(ttmr);ttmr=setInterval(()=>{if(!inl()&&!OPEN){clearInterval(ttmr);return}loadThread(true)},4000)}return}OPEN=true;WITH=l||null;MSG=[];lastId=0;draw();if(WITH){loadThread(false);clearInterval(ttmr);ttmr=setInterval(()=>loadThread(true),4000)}},
  back(){WITH=null;clearInterval(ttmr);draw();poll()},
  close(){OPEN=false;WITH=null;clearInterval(ttmr);draw();poll()},
  toggle(){if(inl()){document.getElementById('chIn').scrollIntoView({behavior:'smooth',block:'start'});return}CHAT.open()},
  inline(){setTimeout(()=>drawIn(),0);return `<div id="chIn" class="chin${WITH?' th':''}" data-notr><p class="chempty">${tr2('Načítavam…')}</p></div>`},
  inBack(){WITH=null;clearInterval(ttmr);drawIn()},
  filter(v){FQ=v;drawIn(true)},
  dept(k){FD=k;drawIn()},
  async send(f){const t=f.t.value.trim();if(!t||!WITH)return;f.t.value='';f.t.style.height='auto';
    MSG.push({id:0,at:new Date().toISOString(),mine:true,text:t});const m=document.getElementById('chm');if(m){m.innerHTML=thread();m.scrollTop=m.scrollHeight}
    try{await SRV.apiJ('/chat/'+WITH,{method:'POST',json:{text:t},quiet:true});MSG=MSG.filter(x=>x.id);await loadThread(false);poll()}catch(e){if(typeof toast==='function')toast(e.message)}},
  emo(b){const f=b.closest('form');let p=f.querySelector('.chemp');if(p){p.remove();return}const E=['👍','👌','🙏','😊','😂','🙂','👏','🔥','✅','❗','🤔','🏠','🪵','📐','📞','☕'];f.insertAdjacentHTML('beforeend',`<div class="chemp">${E.map(e=>`<button type="button">${e}</button>`).join('')}</div>`);p=f.querySelector('.chemp');p.querySelectorAll('button').forEach(x=>x.onclick=()=>{const t=f.t;const s0=t.selectionStart??t.value.length;t.value=t.value.slice(0,s0)+x.textContent+t.value.slice(t.selectionEnd??s0);t.focus();t.selectionStart=t.selectionEnd=s0+x.textContent.length;f.classList.add('has');p.remove()})},
  unread:unreadF,convs:()=>CONV,refresh:poll};
// správy sú v Kancelárii (karta Správy); v bočnom paneli tlačidlo nie je
setInterval(()=>{const b=document.getElementById('chBtn');if(b)b.remove()},1500);
setTimeout(()=>{poll();tmr=setInterval(poll,12000)},2500);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&OPEN)CHAT.close()});
const css=document.createElement('style');css.textContent=`
#chat{position:fixed;top:0;right:0;bottom:0;width:min(400px,100vw);background:var(--surface);border-left:1px solid var(--line);box-shadow:-20px 0 50px -20px rgba(0,0,0,.5);z-index:900;display:flex;flex-direction:column;transform:translateX(105%);transition:transform .2s ease}
#chat.on{transform:none}
.chh{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}.chh>b{font-size:16px}.chsp{flex:1}
.chx{all:unset;cursor:pointer;width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--muted)}.chx:hover{background:var(--hover);color:var(--ink)}
.chhn{min-width:0}.chhn b{display:block;font-size:14px}.chhn small{font-size:12px;color:var(--muted)}.chhn a{color:inherit}
.chl{flex:1;overflow:auto;padding:6px}
.chi{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:10px;align-items:center;padding:9px 10px;border-radius:10px}.chi:hover{background:var(--hover)}
.chim b{display:block;font-size:14px;font-weight:550}.chim small{display:block;font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.chi.un .chim small{color:var(--ink);font-weight:550}
.chir{display:flex;flex-direction:column;align-items:flex-end;gap:4px}.chir time{font-size:11px;color:var(--muted)}.chir em{font-style:normal;font-size:11px;font-weight:700;background:#4FB57F;color:#fff;border-radius:999px;padding:0 6px;line-height:18px}
.chav{border-radius:50%;object-fit:cover;display:inline-flex;align-items:center;justify-content:center;background:#2F6B48;color:#fff;font-weight:700;flex:none}
.chm{flex:1;overflow:auto;padding:14px 16px;display:flex;flex-direction:column;gap:6px}
.chday{align-self:center;font-size:11.5px;color:var(--muted);margin:8px 0 2px}
.chb{max-width:80%;align-self:flex-start;display:flex;flex-direction:column;gap:2px}.chb>div{background:var(--line2);padding:8px 12px;border-radius:14px 14px 14px 4px;font-size:14px;line-height:1.45;overflow-wrap:anywhere}.chb time{font-size:10.5px;color:var(--muted);padding:0 6px}
.chb.me{align-self:flex-end;align-items:flex-end}.chb.me>div{background:#2F6B48;color:#fff;border-radius:14px 14px 4px 14px}.chb a{color:inherit;text-decoration:underline}
.chf{display:flex;gap:8px;align-items:flex-end;padding:12px;border-top:1px solid var(--line)}.chf textarea{flex:1;resize:none;min-height:40px;max-height:140px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;font-size:14px;background:var(--bg,var(--surface));color:var(--ink)}
.chs{all:unset;cursor:pointer;width:40px;height:40px;border-radius:12px;background:#4FB57F;display:flex;align-items:center;justify-content:center}.chs svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2;stroke-linejoin:round}
.chin{display:grid;grid-template-columns:300px minmax(0,1fr);height:min(70vh,680px);min-height:420px;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--surface)}
.chinside{display:flex;flex-direction:column;border-right:1px solid var(--line);min-height:0}.chinsr{padding:12px}.chinsr input{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:10px;padding:9px 12px;font:inherit;font-size:14px;background:var(--bg,var(--surface));color:var(--ink)}
.chinl{flex:1;overflow:auto;padding:0 6px 6px}.chi.on{background:var(--hover);box-shadow:inset 3px 0 0 #4FB57F}
.chinmain{display:flex;flex-direction:column;min-height:0;min-width:0}.chinmain .chm{background:linear-gradient(var(--surface),var(--surface))}
.chinbk{display:none!important}
.chinempty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--muted);font-size:13.5px}.chinempty svg{width:44px;height:44px;fill:none;stroke:currentColor;stroke-width:1.2;stroke-linejoin:round;opacity:.5;margin-bottom:6px}.chinempty b{color:var(--ink);font-size:15px;font-weight:600}
@media(max-width:760px){.chin{grid-template-columns:1fr;height:calc(100vh - 230px)}.chin.th .chinside{display:none}.chin:not(.th) .chinmain{display:none}.chinbk{display:flex!important}}
.chempty{color:var(--muted);font-size:13.5px;text-align:center;margin:30px 0}
.chbtn{display:flex!important;align-items:center;justify-content:center;gap:8px;margin-top:8px}.chbtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round}.chbadge{font-style:normal;font-size:11px;font-weight:700;background:#4FB57F;color:#fff;border-radius:999px;padding:0 6px;line-height:18px}.chbadge:empty{display:none}
/* ---- messenger v Kancelárii – profesionálnejšia verzia ---- */
.chin{grid-template-columns:320px minmax(0,1fr)!important;height:min(74vh,760px)!important;min-height:480px!important;border:0!important;border-radius:18px!important;background:#131416!important}
html:not(.dark) .chin{background:#f6f7f8!important}
.chinside{border-right:1px solid rgba(255,255,255,.05)!important}
html:not(.dark) .chinside{border-right-color:rgba(0,0,0,.06)!important}
.chinh{display:flex;align-items:baseline;gap:10px;padding:18px 18px 4px}.chinh b{font-size:17px;font-weight:700}.chinh em{font-style:normal;font-size:12px;color:#c9a86a}
.chinsr{padding:10px 14px 6px!important}
.chsrch{display:flex;align-items:center;gap:8px;padding:0 12px;border-radius:10px;background:rgba(255,255,255,.04);height:38px}
html:not(.dark) .chsrch{background:rgba(0,0,0,.04)}
.chsrch svg{width:15px;height:15px;color:var(--muted);flex:none}.chsrch input{all:unset;flex:1;font-size:13.5px;color:var(--ink)}.chsrch input::placeholder{color:var(--muted)}
.chdp2{display:flex;gap:16px;margin-top:10px;overflow-x:auto;scrollbar-width:none}
.chdp2 button{all:unset;cursor:pointer;font-size:12.5px;color:var(--muted);padding:4px 0 7px;white-space:nowrap;position:relative}.chdp2 button:hover{color:var(--ink)}
.chdp2 button.on{color:#e9dcc0}.chdp2 button.on::after{content:"";position:absolute;left:0;right:0;bottom:1px;height:2px;border-radius:2px;background:#c9a86a}
html:not(.dark) .chdp2 button.on{color:#7a5a20}
.chinl{padding:4px 8px 10px!important}
.chsec{font-size:11px;color:var(--muted);opacity:.75;padding:12px 10px 6px}
.chi2{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;gap:11px;align-items:center;padding:8px 10px;border-radius:12px;position:relative}
.chi2:hover{background:rgba(255,255,255,.035)}html:not(.dark) .chi2:hover{background:rgba(0,0,0,.035)}
.chi2.on{background:rgba(255,255,255,.06)}html:not(.dark) .chi2.on{background:rgba(0,0,0,.06)}
.chi2.on::before{content:"";position:absolute;left:0;top:12px;bottom:12px;width:2px;border-radius:2px;background:#c9a86a}
.chim2{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.chim2t{display:flex;align-items:baseline;gap:8px}.chim2t b{flex:1;min-width:0;font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.chim2t time{font-size:11px;color:var(--muted);flex:none}
.chim2s{display:flex;align-items:center;gap:8px}.chim2s small{flex:1;min-width:0;font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.chim2s small i{font-style:normal;opacity:.8}
.chi2.un .chim2s small{color:var(--ink2)}.chi2.un .chim2t time{color:#c9a86a}
.chim2s em{font-style:normal;flex:none;min-width:18px;height:18px;padding:0 5px;box-sizing:border-box;border-radius:999px;background:#c9a86a;color:#17140e;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}
.chh2{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,.05)}
html:not(.dark) .chh2{border-bottom-color:rgba(0,0,0,.06)}
.chhn2{min-width:0}.chhn2 b{display:block;font-size:15px;font-weight:650}.chhn2 small{display:block;font-size:12px;color:var(--muted);margin-top:1px}
.chact{all:unset;cursor:pointer;width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--muted)}.chact svg{width:17px;height:17px}.chact:hover{background:rgba(255,255,255,.06);color:var(--ink)}
.chm2{flex:1;overflow:auto;padding:16px 22px 10px;display:flex;flex-direction:column}
.chday2{display:flex;justify-content:center;margin:14px 0 10px}.chday2 span{font-size:11.5px;color:var(--muted);padding:3px 12px;border-radius:999px;background:rgba(255,255,255,.04)}
.chb2{max-width:min(72%,560px);align-self:flex-start;display:flex;flex-direction:column;align-items:flex-start;margin-top:10px}
.chb2.cp{margin-top:2px}
.chbt{background:#1f2125;color:var(--ink);padding:9px 13px;border-radius:16px;font-size:14px;line-height:1.45;overflow-wrap:anywhere}
html:not(.dark) .chbt{background:#e9ebee}
.chb2.cp .chbt{border-top-left-radius:6px}.chb2.cn .chbt{border-bottom-left-radius:6px}
.chb2.me{align-self:flex-end;align-items:flex-end}
.chb2.me .chbt{background:#2b2620;color:#f1e9d8}
html:not(.dark) .chb2.me .chbt{background:#efe5d2;color:#3d3220}
.chb2.me.cp .chbt{border-top-left-radius:16px;border-top-right-radius:6px}.chb2.me.cn .chbt{border-bottom-left-radius:16px;border-bottom-right-radius:6px}
.chbt a{color:inherit;text-decoration:underline;text-underline-offset:2px}
.chb2 time{font-size:10.5px;color:var(--muted);padding:4px 6px 0}
.chnone{margin:auto;font-size:13px;color:var(--muted)}
.chf2{padding:10px 16px 12px;border-top:1px solid rgba(255,255,255,.05)}
html:not(.dark) .chf2{border-top-color:rgba(0,0,0,.06)}
.chfin{display:flex;align-items:flex-end;gap:8px;padding:6px 6px 6px 14px;border-radius:14px;background:rgba(255,255,255,.04);transition:box-shadow .15s}
html:not(.dark) .chfin{background:#fff;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.chfin:focus-within{box-shadow:inset 0 0 0 1px rgba(201,168,106,.35)}
.chfin textarea{all:unset;flex:1;min-height:22px;max-height:160px;padding:6px 0;font-size:14px;line-height:1.45;color:var(--ink);white-space:pre-wrap;overflow-y:auto}
.chfin textarea::placeholder{color:var(--muted)}
.chs2{all:unset;cursor:pointer;width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06);color:var(--muted);transition:background .15s,color .15s}.chs2 svg{width:17px;height:17px}
.chf2.has .chs2{background:#c9a86a;color:#17140e}
.chsrch input,.chfin textarea,html.dark #main .chsrch input,html.dark #main .chfin textarea{background:none!important;border:0!important;box-shadow:none!important;outline:none!important;border-radius:0!important;height:auto!important;padding-left:0!important;padding-right:0!important}
.chfh{font-size:11px;color:var(--muted);opacity:.6;padding:6px 4px 0}
.chinempty2{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;padding:30px}
.chie{width:56px;height:56px;border-radius:16px;background:rgba(255,255,255,.04);display:flex;align-items:center;justify-content:center;color:var(--muted);margin-bottom:8px}.chie svg{width:26px;height:26px}
.chinempty2 b{font-size:15px;color:var(--ink)}.chinempty2>span{font-size:13px;color:var(--muted)}
.chrec{display:flex;gap:10px;margin-top:18px}.chrec button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 12px;border-radius:12px;font-size:12px;color:var(--ink2)}.chrec button:hover{background:rgba(255,255,255,.04)}
@media(max-width:760px){.chin{grid-template-columns:1fr!important;height:calc(100vh - 210px)!important;border-radius:14px!important}.chb2{max-width:84%}.chm2{padding:12px 14px}.chfh{display:none}}

/* ---- chat ako aplikácia ---- */
.chin{box-shadow:0 0 0 1px rgba(255,255,255,.05),0 18px 40px -20px rgba(0,0,0,.6)!important;height:calc(100vh - 250px)!important;max-height:820px!important}
.chinmain{background:#0f1012}
html:not(.dark) .chinmain{background:#eef0f2}
.chm2{background-image:radial-gradient(120% 80% at 50% 0%,rgba(255,255,255,.025),transparent 70%);background-size:auto;padding:14px 20px 8px!important}
html:not(.dark) .chm2{background-image:none}
.chh2{background:#141518}html:not(.dark) .chh2{background:#fff}
.chf2{background:#141518}html:not(.dark) .chf2{background:#fff}
.chr2{display:flex;align-items:flex-end;gap:8px;margin-top:10px;max-width:100%}
.chr2.cp{margin-top:2px}
.chr2.me{justify-content:flex-end}
.chra{width:28px;flex:none;line-height:0}
.chr2 .chb2{max-width:min(70%,560px);margin:0!important;align-self:auto}
.chr2 .chbt{position:relative;padding:8px 11px 7px 13px;border-radius:16px;box-shadow:0 1px 2px rgba(0,0,0,.22);font-size:14px;line-height:1.42}
.chr2:not(.cn) .chbt{border-bottom-left-radius:4px}
.chr2.me:not(.cn) .chbt{border-bottom-left-radius:14px;border-bottom-right-radius:4px}
.chr2.cp:not(.me) .chbt{border-top-left-radius:6px}.chr2.me.cp .chbt{border-top-right-radius:6px}
.chr2.cn:not(.me) .chbt{border-bottom-left-radius:6px}.chr2.me.cn .chbt{border-bottom-right-radius:6px}
.chr2:not(.cn):not(.me) .chbt::before{content:"";position:absolute;left:-5px;bottom:0;width:10px;height:10px;background:inherit;clip-path:polygon(100% 0,100% 100%,0 100%)}
.chr2.me:not(.cn) .chbt::before{content:"";position:absolute;right:-5px;bottom:0;width:10px;height:10px;background:inherit;clip-path:polygon(0 0,100% 100%,0 100%)}
.chr2 .chbt{background:#1f2125}.chr2.me .chbt{background:linear-gradient(160deg,#d7b779,#c09a57);color:#1d170c}
html:not(.dark) .chr2 .chbt{background:#fff;color:#1d1f22}html:not(.dark) .chr2.me .chbt{background:#efe2c8;color:#3a2e1a}
.chtm{float:right;display:inline-flex;align-items:center;gap:3px;margin:8px 0 -4px 10px;font-size:10.5px;color:rgba(255,255,255,.42);white-space:nowrap;line-height:1}
html:not(.dark) .chtm{color:rgba(0,0,0,.4)}
.chr2.me .chtm{color:rgba(29,23,12,.55)}.chr2.me .chbt a{color:#1d170c}.chr2.me .chrd .chck{color:#1d4f86}
.chck{width:15px;height:11px}.chck.dl{opacity:.75}.chrd .chck{color:#7cc4ff}
.chb2.emo .chbt{background:none!important;box-shadow:none!important;font-size:34px;line-height:1.1;padding:2px 4px}.chb2.emo .chbt::before{display:none}.chb2.emo .chtm{float:none;display:flex;justify-content:flex-end;margin:2px 0 0}
.chnew{display:flex;align-items:center;gap:10px;margin:12px 0 4px;color:#c9a86a;font-size:11.5px}.chnew::before,.chnew::after{content:"";flex:1;height:1px;background:rgba(201,168,106,.3)}
.chnone{display:flex;flex-direction:column;align-items:center;gap:6px}
.chemo{all:unset;cursor:pointer;width:32px;height:32px;margin-left:-8px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--muted);flex:none}.chemo svg{width:20px;height:20px}.chemo:hover{color:var(--ink);background:rgba(255,255,255,.05)}
.chf2{position:relative}
.chemp{position:absolute;left:16px;bottom:calc(100% - 4px);display:grid;grid-template-columns:repeat(8,34px);gap:2px;padding:8px;border-radius:14px;background:#1c1d21;box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.06);z-index:5}
html:not(.dark) .chemp{background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.15),0 0 0 1px rgba(0,0,0,.06)}
.chemp button{all:unset;cursor:pointer;width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:19px}.chemp button:hover{background:rgba(255,255,255,.07)}
.chi2{padding:10px 10px!important}.chi2 .chav{width:44px!important;height:44px!important}
.chfh{display:none}
`;
document.head.appendChild(css);
})();
