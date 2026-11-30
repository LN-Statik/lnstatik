export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const c=await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;L.vvReset();const C=L.C.filter(c=>c.kd==='vv');C.forEach((c,i)=>{const hk=+c.key.split(':')[3];const pa=C.find(q=>q!==c&&+q.key.split(':')[3]===hk&&Math.hypot(q.at[0]-c.at[0],q.at[1]-c.at[1])<300);if(pa){S.SP.list=S.SP.list.filter(x=>x.key!==c.key).concat([{id:'t'+i,t:'B03',key:c.key}])}});L.rebuild();
const c=C.find(c=>c.key==='vv:49:1:0');return c.at});
await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Priesvitné');b&&b.click()});await W(9000);
await p.evaluate((P)=>{const A=window.__vzk;const t=P.map(v=>v/1000);A.ctl.target.set(t[0],t[1],t[2]+0.3);A.cam.position.set(t[0]+0.05,t[1]-0.05,t[2]+3.2);A.ctl.update();A.need()},c);await W(3000);
await p.screenshot({path:'/tmp/wr/b3s0.png',clip:{x:300,y:100,width:1000,height:800}});
await p.evaluate((P)=>{const A=window.__vzk;const t=P.map(v=>v/1000);A.ctl.target.set(t[0],t[1],t[2]+0.3);A.cam.position.set(t[0]+1.0,t[1]-0.9,t[2]+0.5);A.ctl.update();A.need()},c);await W(3000);
await p.screenshot({path:'/tmp/wr/b3s1.png',clip:{x:300,y:100,width:1000,height:800}});}
