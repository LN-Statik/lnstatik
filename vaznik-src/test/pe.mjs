export default async()=>{await W(2000);const FT=()=>p.evaluate(()=>new Promise(r=>{const t=performance.now();requestAnimationFrame(()=>requestAnimationFrame(()=>r((performance.now()-t).toFixed(0))))}));
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(2.5,0.1,0.0);A.cam.position.set(1.3,-4.4,3.0);A.ctl.update();A.need()});await W(800);
await p.evaluate(()=>document.querySelector('[data-pomt]').click());await W(1200);await p.evaluate(()=>window.__vzk.spL.pomt.revert(18));await W(800);
const scr=(x)=>p.evaluate((x)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(x,0.15,0).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},x);
const P1=await scr(2.5);await p.mouse.move(...P1);await W(300);await p.mouse.click(...P1);await W(500);
const L0=await p.evaluate(()=>{const g=window.__vzk;return 0});
/* nájdi koniec: posun myšou po osi k začiatku (x malé) */
let P=await scr(0.42);await p.mouse.move(...P);await W(300);await p.mouse.click(...P);await W(200);
const t0=Date.now();await p.evaluate(()=>{window.__pt=performance.now()});
const P2=await scr(0.2);await p.mouse.move(P2[0],P2[1],{steps:8});await W(200);
await p.evaluate(()=>{window.__pc=performance.now()});await p.mouse.click(...P2);console.log('endFt',await FT());
await W(500);console.log('POM',await p.evaluate(()=>JSON.stringify(window.__sps.SP.pom||null)));
await p.evaluate(()=>{console.profile&&0});
const t=await p.evaluate(()=>{const t=performance.now();document.querySelector('[data-pomt]').click();return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r((performance.now()-t).toFixed(0)))))});console.log('exit',t);
await p.evaluate(()=>window.__vzk.spL.pomt.revert(18));}
