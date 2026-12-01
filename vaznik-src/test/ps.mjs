export default async()=>{await W(2000);const FT=()=>p.evaluate(()=>new Promise(r=>{const t=performance.now();requestAnimationFrame(()=>requestAnimationFrame(()=>r((performance.now()-t).toFixed(0))))}));
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(3.5,0.0,0.0);A.cam.position.set(3.0,-1.6,1.6);A.ctl.update();A.need()});await W(800);
await p.evaluate(()=>document.querySelector('[data-pomt]').click());await W(1200);await p.evaluate(()=>window.__vzk.spL.pomt.revert(18));await W(800);
const scr=(x,y=0.15)=>p.evaluate((x,y)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(x,y,0).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},x,y);
let P=await scr(3.0);await p.mouse.move(...P);await W(300);await p.mouse.click(...P);await W(400);
P=await scr(3.40);await p.mouse.move(...P);await W(300);await p.mouse.click(...P);await W(200);
const P2=await scr(3.49);await p.mouse.move(P2[0],P2[1],{steps:6});await W(400);await p.screenshot({path:'/tmp/wr/ps1.png'});
await p.mouse.click(...P2);console.log('endFt',await FT());await W(400);
await p.evaluate(()=>{const s=[...document.querySelectorAll('.wch span')].find(x=>x.textContent==='170');s&&s.click()});await W(500);await p.evaluate(()=>{const s=document.querySelector('.wch [data-n2]');s&&s.click()});await W(600);await p.mouse.move(...(await scr(2.6)));await W(400);await p.screenshot({path:'/tmp/wr/ps2.png'});console.log('POM',await p.evaluate(()=>JSON.stringify(window.__sps.SP.pom||null)));
const t=await p.evaluate(()=>{const t=performance.now();document.querySelector('[data-pomt]').click();return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r((performance.now()-t).toFixed(0)))))});console.log('exit',t);
await p.evaluate(()=>window.__vzk.spL.pomt.revert(18));}
