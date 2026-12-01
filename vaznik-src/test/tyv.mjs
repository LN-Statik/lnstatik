export default async()=>{await p.evaluate(()=>{window.__sps.libOpen=true;window.__sps.tab='ty';window.__sps.onlyUsed=true;document.querySelector('[data-wk="0"]').click();});await W(1500);await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(2500);
const T=process.env.T||'A01';await p.evaluate(T=>{document.querySelector(`[data-sela="${T}"]`).click()},T);await W(3500);await p.screenshot({path:'/tmp/wr/tyv1.png'});
for(let i=0;i<(+process.env.N||2);i++){await p.evaluate(()=>{const b=document.querySelector('.selp [data-tyn="1"]')||document.querySelector('[data-tyn="1"]');b&&b.click()});await W(2600);}await p.screenshot({path:'/tmp/wr/tyv2.png'});
const e=await p.evaluate(()=>[...document.querySelectorAll('.tyd')].map(x=>x.textContent));console.log(JSON.stringify(e));}
