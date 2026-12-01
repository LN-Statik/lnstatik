export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
for(const k of ['ul:0:22','ul:11:12','ul:29:12']){const r=await p.evaluate(k=>JSON.stringify(window.__vzk.spL.ulBrute(k)),k);console.log(k,r);}}
