/* LNStatik – úložisko v OneDrive (Microsoft Graph) namiesto claude.ai.
   Poskytuje rovnaké rozhranie ako claude.use('db'|'user'|'downloads'|'assets'). */
(function(){
const CFG=window.LNS_CONFIG||{};
const SCOPES=['User.Read','Files.ReadWrite'];
const GRAPH='https://graph.microsoft.com/v1.0';
const BASES=['Dokumenty/1-- LNStatik/4_LNStatik/2_Financie','Documents/1-- LNStatik/4_LNStatik/2_Financie','1-- LNStatik/4_LNStatik/2_Financie'];
const DATA_DIR='LNStatik_data',DATA_FILE='lnstatik_data.json',ATT_DIR='Prilohy';
const enc=p=>p.split('/').map(encodeURIComponent).join('/');

let msal=null,account=null;
const AUTH={ok:false,ready:false,err:'',user:''};
// Zapamätané prihlásenie len pre majiteľa (účet z tenantu LN-Statik); ostatní sa prihlasujú pri každom otvorení.
const REM=(()=>{try{let r=localStorage.getItem('lns_remember');if(r===null){r=Object.keys(localStorage).some(k=>k.includes(CFG.clientId||'~'))?'1':'0';localStorage.setItem('lns_remember',r)}return r==='1'}catch(e){return false}})();
const isOwner=a=>!!(a&&CFG.tenantId&&String(a.homeAccountId||'').toLowerCase().endsWith('.'+String(CFG.tenantId).toLowerCase()));
AUTH.remember=REM;
window.AUTH=AUTH;

AUTH.loginHTML=function(){
  if(!CFG.clientId)return `<div class="gate"><div class="lg">${(typeof sig!=='undefined'?sig(15,'#8B929B','#1F2328'):'')}</div><p class="dim">Appka ešte nie je prepojená s Microsoft 365 (chýba Client ID v config.js).</p></div>`;
  return `<div class="gate"><div class="lg">${(typeof sig!=='undefined'?sig(15,'#8B929B','#1F2328'):'')}</div>
   <div class="day" style="font-size:26px">Prihlásenie</div><div class="dt" style="text-transform:none">Dáta sú uložené v tvojom OneDrive.</div>
   ${AUTH.err?`<p style="color:var(--bad);font-size:14px">${AUTH.err}</p>`:''}
   <button class="gb" onclick="AUTH.login()"><span>Prihlásiť sa cez Microsoft<small>Konto LN-Statika</small></span><span class="ar">›</span></button>
   <a class="gb" href="/kalendar/" style="text-decoration:none;color:inherit"><span>SB Kalendár<small>Kapela – akcie a dovolenky</small></span><span class="ar">›</span></a></div>`};
AUTH.login=()=>msal.loginRedirect({scopes:SCOPES,prompt:REM?'select_account':'login'});
AUTH.logout=()=>{try{IDB.clear().catch(()=>{});Object.keys(localStorage).filter(k=>k.startsWith('lns_base')||k.startsWith('xlc_')).forEach(k=>localStorage.removeItem(k));try{indexedDB.deleteDatabase('lns_xlc')}catch(x){}Object.keys(localStorage).filter(k=>k.startsWith('msal.')||k.includes(CFG.clientId)).forEach(k=>localStorage.removeItem(k));sessionStorage.clear()}catch(e){}msal.logoutRedirect({account})};

async function token(sc){sc=sc||SCOPES;
  try{return (await msal.acquireTokenSilent({scopes:sc,account})).accessToken}
  catch(e){if(sc!==SCOPES){try{sessionStorage.setItem('lns_after_consent','1')}catch(x){}await msal.acquireTokenRedirect({scopes:sc,account});const er=new Error('Presmerovanie na povolenie Outlooku');er.redirect=true;throw er}await msal.acquireTokenRedirect({scopes:sc,account});throw e}}
async function g(path,opt={}){
  const t=await token();
  return fetch(path.startsWith('http')?path:GRAPH+path,{...opt,headers:{Authorization:'Bearer '+t,...(opt.headers||{})}})}

// ---------- dáta ----------
let lastSnap=null,base=null,state={items:{},u:{},del:{}},etag=null,dirty={},listeners=[],saving=null,timer=null,loaded=false,cached=false;
// lokálna kópia dát (len pre majiteľa na jeho zariadení) – appka sa zobrazí hneď, OneDrive sa načíta na pozadí
const IDB={p:null,open(){return this.p||(this.p=new Promise((ok,er)=>{const r=indexedDB.open('lns',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>er(r.error)}))},
  async run(m,f){const d=await this.open();return new Promise((ok,er)=>{const t=d.transaction('kv',m);const q=f(t.objectStore('kv'));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>er(t.error)})},
  get(k){return this.run('readonly',o=>o.get(k))},set(k,v){return this.run('readwrite',o=>o.put(v,k))},clear(){return this.run('readwrite',o=>o.clear())}};
const cacheKey=()=>'data:'+((account&&account.homeAccountId)||'');
let cacheT=null;function cacheSave(){if(!AUTH.owner||!REM)return;clearTimeout(cacheT);cacheT=setTimeout(()=>{IDB.set(cacheKey(),{at:Date.now(),base,state}).catch(()=>{})},400)}
const FILE=()=>`/me/drive/root:/${enc(base+'/'+DATA_DIR+'/'+DATA_FILE)}`;
async function findBase(){
  if(CFG.basePath){base=CFG.basePath;return}
  if(base)return;
  for(const b of BASES){const r=await g(`/me/drive/root:/${enc(b)}?$select=id`);if(r.ok){base=b;return}}
  base='LNStatik';}
function emit(fromCache){const docs=Object.entries(state.items).map(([id,d])=>({id,exists:true,data:()=>JSON.parse(JSON.stringify(d))}));
  listeners.forEach(f=>{try{f({docs,metadata:{fromCache:!!fromCache}})}catch(e){console.error(e)}})}
async function pull(){
  const [m,c]=await Promise.all([g(FILE()+'?$select=eTag,id'),g(FILE()+':/content')]);
  if(m.status===404){etag=null;return {items:{},u:{},del:{}}}
  if(!m.ok)throw new Error('read '+m.status);
  const meta=await m.json();if(!c.ok)throw new Error('read '+c.status);
  const j=await c.json();etag=meta.eTag;return {items:j.items||{},u:j.u||{},del:j.del||{}}}
function merge(remote){
  const out={items:{...remote.items},u:{...remote.u},del:{...remote.del}};
  for(const [id,ts] of Object.entries(dirty)){
    const rts=Math.max(remote.u[id]||0,remote.del[id]||0);if(rts>ts)continue;
    if(state.items[id]!==undefined){out.items[id]=state.items[id];out.u[id]=ts;delete out.del[id]}
    else{delete out.items[id];delete out.u[id];out.del[id]=ts}}
  state=out}
async function push(){
  const body=JSON.stringify({app:'LNStatik',verzia:1,ulozene:new Date().toISOString(),items:state.items,u:state.u,del:state.del});
  const sent={...dirty};
  const r=await g(FILE()+':/content',{method:'PUT',headers:{'Content-Type':'application/json',...(etag?{'If-Match':etag}:{})},body});
  if(r.status===412||r.status===409){merge(await pull());emit(false);return push()}
  if(!r.ok)throw new Error('write '+r.status);
  etag=(await r.json()).eTag;cacheSave();
  try{const d=new Date().toISOString().slice(0,10);if(lastSnap!==d){lastSnap=d;snapshot(d,body)}}catch(e){console.warn('snapshot',e)}
  for(const [id,ts] of Object.entries(sent))if(dirty[id]===ts)delete dirty[id]}
function schedule(){clearTimeout(timer);setStatus('Ukladám…');timer=setTimeout(flush,800)}
async function flush(){if(saving)return saving;
  saving=(async()=>{try{await ready;while(Object.keys(dirty).length)await push();setStatus('Uložené v OneDrive')}
    catch(e){console.error(e);setStatus('Neuložené – skúsim znova');clearTimeout(timer);timer=setTimeout(flush,8000)}
    finally{saving=null}})();return saving}
function setStatus(t){const s=document.getElementById('status');if(s)s.textContent=t}
async function poll(){if(!loaded||document.hidden||Object.keys(dirty).length||saving)return;
  try{const m=await g(FILE()+'?$select=eTag');if(!m.ok)return;const e=(await m.json()).eTag;if(e!==etag){state=await pull();cacheSave();emit(false)}}catch(e){}}
setInterval(poll,20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});
window.addEventListener('beforeunload',e=>{if(Object.keys(dirty).length){flush();e.preventDefault();e.returnValue=''}});

const col={doc:id=>({
    set:async d=>{state.items[id]=JSON.parse(JSON.stringify(d));state.u[id]=Date.now();delete state.del[id];dirty[id]=state.u[id];schedule();cacheSave()},
    delete:async()=>{delete state.items[id];delete state.u[id];state.del[id]=Date.now();dirty[id]=state.del[id];schedule()}}),
  onSnapshot:(f,err)=>{listeners.push(f);if(cached&&!loaded)setTimeout(()=>{if(!loaded)f({docs:Object.entries(state.items).map(([id,d])=>({id,exists:true,data:()=>JSON.parse(JSON.stringify(d))})),metadata:{fromCache:true}})},0);ready.then(()=>emit(false)).catch(e=>err&&err(e));return()=>{listeners=listeners.filter(x=>x!==f)}}};

// denná záloha: gzip, ponechá 7 posledných dní + 1 za každý mesiac (12 mesiacov)
async function snapshot(d,body){const dir=base+'/'+DATA_DIR+'/zalohy';let blob=new Blob([body],{type:'application/json'}),ext='.json';
  if(window.CompressionStream){blob=await new Response(blob.stream().pipeThrough(new CompressionStream('gzip'))).blob();ext='.json.gz'}
  await g(`/me/drive/root:/${enc(dir+'/lnstatik_data_'+d+ext)}:/content`,{method:'PUT',headers:{'Content-Type':'application/octet-stream'},body:blob});
  const r=await g(`/me/drive/root:/${enc(dir)}:/children?$select=id,name&$top=500`);if(!r.ok)return;const files=((await r.json()).value||[]).map(f=>({...f,d:(f.name.match(/(\d{4}-\d{2}-\d{2})/)||[])[1]})).filter(f=>f.d).sort((a,b)=>b.d.localeCompare(a.d));
  const keep=new Set();files.slice(0,7).forEach(f=>keep.add(f.id));const months={};files.forEach(f=>{const m=f.d.slice(0,7);if(!months[m])months[m]=f});Object.values(months).sort((a,b)=>b.d.localeCompare(a.d)).slice(0,12).forEach(f=>keep.add(f.id));
  for(const f of files)if(!keep.has(f.id))await g(`/me/drive/items/${encodeURIComponent(f.id)}`,{method:'DELETE'})}

// ---------- prílohy ----------
async function attFolder(){return base+'/'+DATA_DIR+'/'+ATT_DIR}
const assets={
  upload:async(file,{type}={})=>{const name=Date.now().toString(36)+'_'+(file.name||'priloha').replace(/[\\/:*?"<>|#%]/g,'_');
    const path=`/me/drive/root:/${enc((await attFolder())+'/'+name)}`;let item;
    if(file.size<=4*1024*1024){const r=await g(path+':/content',{method:'PUT',headers:{'Content-Type':type||file.type||'application/octet-stream'},body:file});if(!r.ok)throw new Error('upload '+r.status);item=await r.json()}
    else{const s=await g(path+':/createUploadSession',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});const {uploadUrl}=await s.json();
      const CH=5*327680;for(let o=0;o<file.size;o+=CH){const part=file.slice(o,o+CH);const r=await fetch(uploadUrl,{method:'PUT',headers:{'Content-Range':`bytes ${o}-${o+part.size-1}/${file.size}`},body:part});if(!r.ok)throw new Error('upload '+r.status);if(r.status===200||r.status===201)item=await r.json()}}
    return {id:item.id,contentType:(item.file&&item.file.mimeType)||type||file.type,sizeBytes:item.size}},
  delete:async id=>{await g(`/me/drive/items/${encodeURIComponent(id)}`,{method:'DELETE'})}};
async function openAtt(id){const w=window.open('about:blank','_blank');
  try{const r=await g(`/me/drive/items/${encodeURIComponent(id)}?$select=@microsoft.graph.downloadUrl,webUrl,file`);const j=await r.json();
    const u=j['@microsoft.graph.downloadUrl']||j.webUrl;if(w)w.location=u;else location.href=u}catch(e){if(w)w.close();alert('Prílohu sa nepodarilo otvoriť.')}}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="/_blob/"]');if(!a)return;e.preventDefault();e.stopPropagation();openAtt(decodeURIComponent(a.getAttribute('href').slice(7)))},true);

// ---------- kalendár v Outlooku (záloha akcií kapely) ----------
AUTH.calSync=async(evs,map,calName)=>{const t=await token(['Calendars.ReadWrite']);const H={Authorization:'Bearer '+t,'Content-Type':'application/json'};
  const q=async(path,o={})=>{const r=await fetch(GRAPH+path,{...o,headers:{...H,...(o.headers||{})}});if(!r.ok&&r.status!==404){let m='';try{m=(await r.json()).error.message}catch(e){}throw new Error(m||('Outlook '+r.status))}return r};
  let cal=(await (await q(`/me/calendars?$select=id,name&$top=100`)).json()).value.find(c=>c.name===calName);
  if(!cal)cal=await (await q('/me/calendars',{method:'POST',body:JSON.stringify({name:calName})})).json();
  const out={};
  for(const e of evs){const body=JSON.stringify(e.ev);let id=map[e.id];
    if(id){const r=await q(`/me/calendars/${cal.id}/events/${encodeURIComponent(id)}`,{method:'PATCH',body});if(r.status===404)id=null}
    if(!id){const r=await q(`/me/calendars/${cal.id}/events`,{method:'POST',body});id=(await r.json()).id}
    out[e.id]=id}
  for(const [k,id] of Object.entries(map))if(!out[k])await q(`/me/calendars/${cal.id}/events/${encodeURIComponent(id)}`,{method:'DELETE'});
  return out};

// ---------- PDF faktúr do OneDrive ----------
AUTH.savePdf=async(inv,blob)=>{if(!base)return;const y=String(inv.issueDate||'').slice(0,4)||'bez_roku';const n=String(inv.number||'faktura').replace(/[^\w-]/g,'');
  try{await g(`/me/drive/root:/${enc(base+'/LNStatik_zaloha/Faktury_PDF/'+y+'/Faktura_'+n+'.pdf')}:/content`,{method:'PUT',headers:{'Content-Type':'application/pdf'},body:blob})}catch(e){console.warn('pdf',e)}};


// ---------- súbory projektov ----------
const proot=()=>base.replace(/\/4_LNStatik\/2_Financie$/,'');const rel=p=>proot()+'/'+String(p).replace(/^\/+/,'');
AUTH.fsOk=()=>!!base;AUTH.graph=(p,o)=>g(p,o);
AUTH.mkdir=async(path)=>{const parts=String(path).split('/').filter(Boolean);let cur=proot();
  for(const nm of parts){const r=await g(`/me/drive/root:/${enc(cur)}:/children`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:nm,folder:{},'@microsoft.graph.conflictBehavior':'fail'})});
    if(!r.ok&&r.status!==409)throw new Error('mkdir '+r.status);cur+='/'+nm}
  const it=await g(`/me/drive/root:/${enc(cur)}?$select=id,webUrl,name`);return it.ok?it.json():null};
AUTH.putFile=async(path,blob,type)=>{const r=await g(`/me/drive/root:/${enc(rel(path))}:/content`,{method:'PUT',headers:{'Content-Type':type||'application/octet-stream'},body:blob});if(!r.ok)throw new Error('put '+r.status);return r.json()};
AUTH.upload=async(path,file)=>{const pp=`/me/drive/root:/${enc(rel(path))}`;let item;
  if(file.size<=4*1024*1024){const r=await g(pp+':/content?@microsoft.graph.conflictBehavior=rename',{method:'PUT',headers:{'Content-Type':file.type||'application/octet-stream'},body:file});if(!r.ok)throw new Error('upload '+r.status);return r.json()}
  const s=await g(pp+':/createUploadSession',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({item:{'@microsoft.graph.conflictBehavior':'rename'}})});if(!s.ok)throw new Error('session '+s.status);const {uploadUrl}=await s.json();
  const CH=10*327680;for(let o=0;o<file.size;o+=CH){const part=file.slice(o,o+CH);const r=await fetch(uploadUrl,{method:'PUT',headers:{'Content-Range':`bytes ${o}-${o+part.size-1}/${file.size}`},body:part});if(!r.ok)throw new Error('upload '+r.status);if(r.status===200||r.status===201)item=await r.json()}
  return item||{}};
AUTH.item=async(path)=>{const r=await g(`/me/drive/root:/${enc(rel(path))}?$select=id,webUrl,name`);return r.ok?r.json():null};
AUTH.rename=async(path,name)=>{const r=await g(`/me/drive/root:/${enc(rel(path))}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({name})});if(!r.ok)throw new Error('rename '+r.status);return r.json()};
AUTH.listDir=async(path)=>{const r=await g(`/me/drive/root:/${enc(rel(path))}:/children?$select=name,webUrl,size,lastModifiedDateTime,folder,file&$top=200`);if(r.status===404)return null;if(!r.ok)throw new Error('list '+r.status);return (await r.json()).value||[]};

// ---------- Outlook koncept ----------
AUTH.mailDraft=async({subject,html,to,pdfs,logo})=>{const t=await token(['Mail.ReadWrite']);
  const att=pdfs.map(p=>({'@odata.type':'#microsoft.graph.fileAttachment',name:p.name,contentType:'application/pdf',contentBytes:p.b64}));
  if(logo)att.push({'@odata.type':'#microsoft.graph.fileAttachment',name:'lnstatik.png',contentType:'image/png',contentBytes:logo,isInline:true,contentId:'lnlogo@lnstatik'});
  const r=await fetch(GRAPH+'/me/messages',{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},
    body:JSON.stringify({subject,body:{contentType:'HTML',content:html},toRecipients:String(to||'').split(/[,;]\s*/).filter(Boolean).map(a=>({emailAddress:{address:a}})),attachments:att})});
  if(!r.ok){let m='';try{m=(await r.json()).error.message}catch(e){}throw new Error(m||('Outlook '+r.status))}
  const j=await r.json();return j.webLink||'https://outlook.office.com/mail/drafts'};

// ---------- sťahovanie ----------
const downloads={save:async({filename,data})=>{const b=data instanceof Blob?data:new Blob([data],{type:'application/octet-stream'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}};

// ---------- štart ----------
let readyRes,readyRej;const ready=new Promise((a,b)=>{readyRes=a;readyRej=b});ready.catch(()=>{});
let authRes;const authed=new Promise(a=>authRes=a);
async function start(){
  if(!CFG.clientId||!window.msal){AUTH.ready=true;authRes();return}
  msal=new window.msal.PublicClientApplication({auth:{clientId:CFG.clientId,authority:'https://login.microsoftonline.com/'+(CFG.tenantId||'organizations'),redirectUri:location.origin+location.pathname},cache:{cacheLocation:REM?'localStorage':'sessionStorage'}});
  await msal.initialize();
  try{const r=await msal.handleRedirectPromise();if(r&&r.account)account=r.account}catch(e){AUTH.err='Prihlásenie zlyhalo: '+(e.errorMessage||e.message||e)}
  account=account||msal.getAllAccounts()[0]||null;
  AUTH.ready=true;
  if(!account){authRes();try{if(sessionStorage.getItem('lns_autologin')){sessionStorage.removeItem('lns_autologin');msal.loginRedirect({scopes:SCOPES,prompt:REM?'select_account':'login'});return}}catch(x){}if(window.render)render();return}
  try{const own=isOwner(account);if(own&&!REM)localStorage.setItem('lns_remember','1');
    if(!own&&REM){localStorage.setItem('lns_remember','0');Object.keys(localStorage).filter(k=>k.startsWith('msal.')||k.includes(CFG.clientId)).forEach(k=>localStorage.removeItem(k));sessionStorage.setItem('lns_autologin','1');location.reload();return}}catch(x){}
  AUTH.ok=true;AUTH.owner=isOwner(account);AUTH.user=account.username||'';
  if(AUTH.owner&&REM){try{const c=await IDB.get(cacheKey());if(c&&c.state&&c.state.items){state=c.state;base=c.base||null;cached=true}}catch(e){}}
  let baseCached=!!base;if(!base&&AUTH.owner){try{base=localStorage.getItem('lns_base:'+account.homeAccountId)||null;baseCached=!!base}catch(e){}}
  authRes();if(window.render)render();
  try{if(sessionStorage.getItem('lns_after_consent')){sessionStorage.removeItem('lns_after_consent');setTimeout(()=>{try{toast('Outlook je povolený. Otvor faktúru a klikni znova na Otvoriť v Outlooku.')}catch(x){}},1500)}}catch(x){}
  try{await findBase();let remote;
    try{remote=await pull();if(baseCached&&etag===null)throw new Error('base?')}catch(e){if(!baseCached)throw e;base=null;await findBase();remote=await pull()}
    if(AUTH.owner){try{localStorage.setItem('lns_base:'+account.homeAccountId,base)}catch(e){}}
    if(Object.keys(dirty).length)merge(remote);else state=remote;loaded=true;cacheSave();readyRes()}
  catch(e){console.error(e);AUTH.err='Nepodarilo sa načítať dáta z OneDrive.';readyRej(e)}
}
const started=start();
window.claude={use:async k=>{await authed;if(!AUTH.ok)return null;
  if(k==='db')return {collection:()=>col};
  if(k==='user')return {id:async()=>'me'};
  if(k==='downloads')return downloads;
  if(k==='assets')return assets;return null}};
})();
