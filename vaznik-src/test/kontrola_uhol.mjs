// uholníky na pomúrnici: výsledky Kontroly (dosadnutie, presah, kolízie) – D02 všade
export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const r=await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;const C=L.C.filter(c=>c.kd==='ul').filter((c,i,a)=>!a.slice(0,i).some(b=>b.k===c.k&&Math.hypot(b.at[0]-c.at[0],b.at[1]-c.at[1])<250));S.SP.list=S.SP.list.filter(x=>!/^ul:/.test(x.key)||x.t==='A01').concat(C.map((c,i)=>({id:'q'+i,t:'D02',key:c.key})));L.vvReset();L.rebuild();await new Promise(r=>setTimeout(r,4000));
 const K=L.plateCheck();const bad=K.filter(x=>!x.ok);return {n:C.length,all:K.length,bad:bad.map(x=>x.key+' '+x.msg)}});
console.log(JSON.stringify(r,null,0));}
