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
function listHtml(){const P=Object.values(people()).filter(p=>p.login!==me().login&&(!FD||dOf(p).includes(FD))&&(!FQ||String(p.name||p.login).toLowerCase().includes(FQ.toLowerCase())));const byL={};CONV.forEach(c=>byL[c.login]=c);
  const L=P.map(p=>({p,c:byL[p.login]})).sort((a,b)=>String((b.c&&b.c.last&&b.c.last.at)||'').localeCompare(String((a.c&&a.c.last&&a.c.last.at)||''))||String(a.p.name).localeCompare(String(b.p.name),'sk'));
  return L.length?L.map(({p,c})=>`<button class="chi ${c&&c.unread?'un':''} ${WITH===p.login?'on':''}" onclick="CHAT.open('${p.login}')">${av(p.login,40)}<span class="chim"><b>${esc(p.name||p.login)}</b><small>${c&&c.last?(c.last.mine?tr2('Ty')+': ':'')+esc(c.last.text):esc(tr2(p.roleName||''))}</small></span><span class="chir">${c&&c.last?`<time>${esc(tm(c.last.at))}</time>`:''}${c&&c.unread?`<em>${c.unread}</em>`:''}</span></button>`).join(''):`<p class="chempty">${tr2(FQ?'Nikto sa nenašiel.':'Zatiaľ tu nie sú žiadni kolegovia.')}</p>`}
function drawIn(listOnly){const el=inl();if(!el)return;el.classList.toggle('th',!!WITH);
  if(listOnly&&el.querySelector('.chinl')){el.querySelector('.chinl').innerHTML=listHtml();return}
  const p=WITH?(people()[WITH]||{login:WITH}):null;
  el.innerHTML=`<div class="chinside"><div class="chinsr"><input placeholder="${tr2('Hľadať kolegu…')}" value="${esc(FQ)}" oninput="CHAT.filter(this.value)">${(()=>{const P=Object.values(people()).filter(p=>p.login!==me().login);const D=DPN.filter(([k])=>P.some(p=>dOf(p).includes(k)));return D.length?`<div class="chdp"><button class="${FD?'':'on'}" onclick="CHAT.dept('')">Všetci</button>${D.map(([k,n])=>`<button class="${FD===k?'on':''}" onclick="CHAT.dept('${k}')">${n}</button>`).join('')}</div>`:''})()}</div><div class="chinl">${listHtml()}</div></div>
   <div class="chinmain">${p?`<div class="chh"><button class="chx chinbk" onclick="CHAT.inBack()" title="${tr2('Späť')}">‹</button>${av(WITH,36)}<span class="chhn"><b>${esc(p.name||WITH)}</b><small>${esc(tr2(p.roleName||''))}${p.phone?' · <a href="tel:'+esc(p.phone)+'">'+esc(p.phone)+'</a>':''}</small></span></div>
    <div class="chm" id="chm">${thread()}</div>
    <form class="chf" onsubmit="event.preventDefault();CHAT.send(this)"><textarea name="t" rows="1" placeholder="${tr2('Napíš správu…')}" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();this.form.requestSubmit()}" oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,140)+'px'"></textarea><button class="chs" title="${tr2('Odoslať')}"><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2-7z"/></svg></button></form>`
    :`<div class="chinempty"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg><b>${tr2('Vyber kolegu vľavo')}</b><span>${tr2('Správy vidíte len vy dvaja.')}</span></div>`}</div>`;
  const m=document.getElementById('chm');if(m)m.scrollTop=m.scrollHeight;const t=el.querySelector('textarea');if(t&&matchMedia('(pointer:fine)').matches)t.focus()}
function thread(){if(!MSG.length)return `<p class="chempty">${tr2('Napíš prvú správu.')}</p>`;let last='';
  return MSG.map(x=>{const day=new Date(x.at).toDateString();const h=day!==last?`<div class="chday">${esc(new Date(x.at).toLocaleDateString(window.LANG==='hu'?'hu-HU':'sk-SK',{weekday:'long',day:'numeric',month:'long'}))}</div>`:'';last=day;
    return `${h}<div class="chb ${x.mine?'me':''}"><div>${linkify(x.text)}</div><time>${esc(new Date(x.at).toLocaleTimeString(window.LANG==='hu'?'hu-HU':'sk-SK',{hour:'2-digit',minute:'2-digit'}))}${x.mine&&x.read?' ✓✓':''}</time></div>`}).join('')}
const tr2=t=>window.tr?tr(t):t;
async function loadThread(more){if(!WITH)return;try{const j=await SRV.apiJ('/chat/'+WITH+(more?'?after='+lastId:''));
    if(more){if(j.messages.length){MSG=[...MSG.filter(x=>!j.messages.some(y=>y.id===x.id)),...j.messages];}}else MSG=j.messages;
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
.chbtn{display:flex!important;align-items:center;justify-content:center;gap:8px;margin-top:8px}.chbtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round}.chbadge{font-style:normal;font-size:11px;font-weight:700;background:#4FB57F;color:#fff;border-radius:999px;padding:0 6px;line-height:18px}.chbadge:empty{display:none}`;
document.head.appendChild(css);
})();
