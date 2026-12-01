// čas prepočtu spojov (rebuild po vymazaní pamäte) – meranie výkonu
export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const r=await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;const C=L.C;
 S.SP.list=S.SP.list.filter(x=>!/^(ul|vv):/.test(x.key)||x.t==='A01').concat(C.filter(c=>c.kd==='ul').map((c,i)=>({id:'u'+i,t:'D02',key:c.key}))).concat(C.filter(c=>c.kd==='vv').map((c,i)=>({id:'v'+i,t:'B03',key:c.key})));
 const out={};let t=performance.now();L.vvReset();L.rebuild();out.rebuild=Math.round(performance.now()-t);
 t=performance.now();L.rebuild();out.rebuild2=Math.round(performance.now()-t);t=performance.now();L.plateCheck();out.plateCheck=Math.round(performance.now()-t);t=performance.now();L.checkList&&L.checkList();out.checkList=Math.round(performance.now()-t);
 t=performance.now();await new Promise(r=>setTimeout(r,100));const t2=performance.now();out.n=S.SP.list.length;return out});console.log(JSON.stringify(r));}
