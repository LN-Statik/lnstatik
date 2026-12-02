export default async()=>{await W(2000);
console.log('K',await p.evaluate(()=>{const L=window.__vzk.spL;const m={};L.C.forEach(c=>{if(c.kd!=='ul')return;const k=L.kindOf(c)+':'+c.tm+':'+Math.round(c.pL);m[k]=(m[k]||0)+1});return JSON.stringify(m)}));
await p.evaluate(()=>{const b=document.querySelector('[data-sptab="au"]');b&&b.click()});await W(1500);await p.evaluate(()=>{const b=document.querySelector('[data-sp="autogo"]');b&&b.click()});await W(5000);
console.log('L',await p.evaluate(()=>{const L=window.__vzk.spL,S=window.__sps;const m={};S.SP.list.forEach(s=>{const c=L.byKey[s.key];const k=(c?L.kindOf(c):'?')+'|'+s.t;m[k]=(m[k]||0)+1});return JSON.stringify(m)}));
for(const [n,t,c] of [['a',[4.97,7.6,0.1],[3.9,6.7,1.0]],['b',[4.97,7.6,0.1],[6.0,8.6,1.0]],['c',[4.97,3.6,0.1],[4.0,4.6,1.0]]]){await p.evaluate((t,c)=>{const A=window.__vzk;A.ctl.target.set(...t);A.cam.position.set(...c);A.ctl.update();A.need()},t,c);await W(1500);await p.screenshot({path:'/tmp/wr/zk7'+n+'.png'})}}
