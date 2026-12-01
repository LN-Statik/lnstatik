export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const r=await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;const C=L.C.filter(c=>c.kd==='kv');S.SP.list=S.SP.list.filter(x=>!/^kv:/.test(x.key)).concat(C.map((c,i)=>({id:'k'+i,t:c.lr==='L'?'E03':'E04',key:c.key,auto:1})));window.__kvlog=[];L.vvReset();L.rebuild();await new Promise(r=>setTimeout(r,2500));
 const best={};window.__kvlog.forEach(x=>{if(!best[x.k]||x.sc>best[x.k].sc)best[x.k]=x});return Object.values(best).map(x=>({k:x.k,sc:x.sc,det:x.det}))});
r.forEach(x=>{const s=x.det,pl=s.slice(0,4),n=s.slice(4);let sh=0,tot=0;for(let i=0;i+5<n.length;i+=6){tot++;if(n[i+3]==='I')sh++;}console.log(x.k,x.sc,pl,'drieky v dreve',sh+'/'+tot)});}
