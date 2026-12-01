export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2000);
await p.evaluate(()=>document.querySelector('[data-pomt]').click());await W(1200);
const scr=(x)=>p.evaluate((x)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(x,0.15,0).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},x);
await p.keyboard.press('Escape');await W(300);await p.keyboard.press('Escape');await W(500);
console.log('ON',await p.evaluate(()=>window.__vzk.spL.pomt.on()),!!(await p.$('[data-sp="pomt"]')),'ERR',E.join('|'));
await p.screenshot({path:'/tmp/wr/pt4.png'});}
