export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const r=await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;window.__ullog=[];L.vvReset();L.rebuild();await new Promise(r=>setTimeout(r,15000));return window.__ullog});
console.log(JSON.stringify(r));}
