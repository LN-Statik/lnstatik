export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const r=await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;const c=L.C.find(c=>c.key==='kv:47:7');S.SP.list=S.SP.list.filter(x=>!/^kv:/.test(x.key)).concat([{id:'k0',t:'E03',key:c.key,auto:1}]);window.__kvlog=[];L.vvReset();L.rebuild();await new Promise(r=>setTimeout(r,1500));return window.__kvlog.slice(0,4)});
r.forEach(x=>console.log(JSON.stringify(x)));}
