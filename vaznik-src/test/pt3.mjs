export default async()=>{const FT=()=>p.evaluate(()=>new Promise(r=>{const t=performance.now();requestAnimationFrame(()=>requestAnimationFrame(()=>r((performance.now()-t).toFixed(0))))}));const E=[];p.on('pageerror',e=>E.push(e.message));await W(2000);
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(2.5,0.1,0.0);A.cam.position.set(1.3,-4.4,3.0);A.ctl.update();A.need()});await W(800);
await p.evaluate(()=>document.querySelector('[data-pomt]').click());await W(1200);await p.evaluate(()=>window.__vzk.spL.pomt.revert(18));await W(500);
const scr=(x)=>p.evaluate((x)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(x,0.15,0).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},x);
const P1=await scr(1.85);await p.mouse.move(...P1);await W(400);await p.mouse.click(...P1);await W(500);await p.mouse.click(...P1);await W(700);console.log('Aft',await FT());console.log('A',await p.evaluate(()=>JSON.stringify(window.__sps.SP.pom||null)));
/* vybraný ľavý kus: chyť jeho koniec pri reze a ťahaj doľava = medzera */
const P3=await scr(1.80);await p.mouse.move(...P3);await W(400);await p.mouse.click(...P3);await W(300);console.log('B',await p.evaluate(()=>JSON.stringify(window.__sps.SP.pom||null)));const P4=await scr(1.40);await p.mouse.move(P4[0],P4[1],{steps:6});await W(400);await p.mouse.click(...P4);await W(700);
const P6=await scr(2.3);await p.mouse.move(...P6);await W(500);await p.screenshot({path:'/tmp/wr/pg1.png'});
/* vyber pravý kus */
const P5=await scr(2.3);await p.mouse.move(...P5);await W(300);await p.mouse.click(...P5);await W(600);await p.screenshot({path:'/tmp/wr/pg2.png'});
await p.keyboard.press('Delete');console.log('delFt',await FT());await W(600);console.log('D',await p.evaluate(()=>JSON.stringify(window.__sps.SP.pom||null)));await p.keyboard.down('Control');await p.keyboard.press('z');await p.keyboard.up('Control');await W(500);console.log('POM',await p.evaluate(()=>JSON.stringify(window.__sps.SP.pom||null)),'ERR',E.join('|'));
await p.evaluate(()=>window.__vzk.spL.pomt.revert(18));await W(800);}
