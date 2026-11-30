export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
for(const k of ['ul:0:18','ul:0:22','ul:11:11','ul:29:1','ul:2:18']){const r=await p.evaluate(k=>JSON.stringify(window.__vzk.spL.ulBrute(k)),k);console.log(k,r);}}
