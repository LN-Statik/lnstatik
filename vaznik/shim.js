/* LNS Väzník v Tectume: požiadavky programu (api/…) idú na server Tectumu s prihlásením používateľa.
   Strecha sa číta z priečinka zákazky v OneDrive, spoje sa ukladajú k zákazke na server. */
(function(){
const API=(()=>{try{return localStorage.getItem('lns_api')||''}catch(e){return ''}})()||'https://lnstatik-api.lnstatika.workers.dev/api';
const tok=()=>{try{return sessionStorage.getItem('lns_tok')||''}catch(e){return ''}};
const J=o=>Promise.resolve(new Response(JSON.stringify(o),{headers:{'Content-Type':'application/json'}}));
const f0=window.fetch.bind(window);
window.fetch=function(u,o){o=o||{};const s=typeof u==='string'?u:(u&&u.url)||'';const m=s.match(/^(?:\.\/)?api\/(\w+)/)||s.match(/\/vaznik\/api\/(\w+)/);if(!m)return f0(u,o);
  const ep=m[1];if(ep==='bye'||ep==='quit')return J({ok:true});if(ep==='pickdir')return J({});
  const h=Object.assign({},o.headers||{});const t=tok();if(t)h.Authorization='Bearer '+t;try{const v=sessionStorage.getItem('lns_viewas');if(v)h['X-View-As']=v}catch(e){}
  return f0(API+'/vaz'+(ep==='vaz'?'':'/'+ep),Object.assign({},o,{headers:h})).then(r=>{if(r.status===401){try{parent.postMessage({type:'lnsvaz-auth'},'*')}catch(e){}}return r})};
// zmena spojov → daj vedieť Tectumu (prevzatie do Skladu)
const st=document.createElement('style');st.textContent='#hd-set{display:none!important}';document.head.appendChild(st);
// otvorené zo zákazky (?zk=…) → načítaj ju hneď
try{const zk=new URLSearchParams(location.search).get('zk');if(zk){let n=0;const iv=setInterval(()=>{const i=document.getElementById('vzk-zk'),b=document.getElementById('vzk-go');if(i&&b&&!b.disabled){clearInterval(iv);if(!i.value)i.value=zk;b.click()}else if(++n>100)clearInterval(iv)},100)}}catch(e){}
})();
