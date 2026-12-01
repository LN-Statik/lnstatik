export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
console.log(await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;const C=L.C.filter(c=>c.kd==='ul');S.SP.list=S.SP.list.filter(x=>!/^ul:/.test(x.key)||x.t==='A01').concat(C.map((c,i)=>({id:'q'+i,t:'D02',key:c.key})));L.vvReset();L.rebuild();await new Promise(r=>setTimeout(r,3000));L.plateCheck();
 const K=L.plateCheck().filter(x=>/11:11/.test(x.key));return JSON.stringify({w:L.uwide(),k:K.map(x=>x.msg+'|'+x.ok)})}));}
