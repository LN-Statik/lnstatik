export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
await p.evaluate(()=>{window.__vzk.spL.zavt.setOn(true);window.__vzk.spL.zavt.revert();});await W(500);
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(4.6,3.0,1.0);A.cam.position.set(6.8,-0.8,2.6);A.ctl.update();A.need()});await W(700);
const H=(x,y)=>p.evaluate((x,y)=>window.__vzk.spL.zavt.hit({clientX:x,clientY:y,shiftKey:false}),x,y);
const W2=[];for(let y=300;y<880;y+=22)for(let x=200;x<1450;x+=22){const h=await H(x,y);if(h.P&&h.nm&&h.nm.includes('·'))W2.push({x,y,P:h.P,tm:h.nm.split('· ')[1]})}
const pick=(skip)=>{for(const a of W2){for(const b of W2){const dh=Math.hypot(a.P[0]-b.P[0],a.P[1]-b.P[1]);if(a.tm!==b.tm&&dh>1800&&dh<3200&&Math.abs(a.P[2]-b.P[2])>900&&!skip(a,b))return [a,b]}}return null};
const [A0,B0]=pick(()=>false);console.log('AB',A0.tm,B0.tm);
const drawAB=async(A0,B0,shot)=>{console.log('HA',JSON.stringify(await p.evaluate((x,y)=>window.__vzk.spL.zavt.dbgH({clientX:x,clientY:y,shiftKey:false}),A0.x,A0.y)),'HB',JSON.stringify(await p.evaluate((x,y)=>window.__vzk.spL.zavt.dbgH({clientX:x,clientY:y,shiftKey:false}),B0.x,B0.y)));await p.mouse.move(A0.x,A0.y);await W(150);await p.mouse.click(A0.x,A0.y);await W(150);await p.mouse.move(B0.x,B0.y,{steps:3});await W(300);if(shot)await p.screenshot({path:shot});console.log('ST',await p.evaluate(()=>document.querySelector('.zav-st').textContent));await p.mouse.click(B0.x,B0.y);await W(400);await p.mouse.move(B0.x+260,B0.y+160);await W(300);console.log('X',await p.evaluate(()=>JSON.stringify(window.__vzk.spL.zavt.dbgX(window.__vzk.R.pmr.layout.braces.length-1))));console.log('T',await p.evaluate(()=>[...document.querySelectorAll('.vzk-ov-l.pom.dim')].map(e=>e.textContent).join(' | ')));await p.keyboard.press('Escape');await W(200)};
await drawAB(A0,B0,'/tmp/wr/zx1.png');
/* krížová: z bodu na tm B0 (blízko A0 výšky) do tm A0 (blízko B0 výšky) */
const C=W2.filter(o=>o.tm===A0.tm&&Math.abs(o.P[2]-B0.P[2])<400)[0],D=W2.filter(o=>o.tm===B0.tm&&Math.abs(o.P[2]-A0.P[2])<400)[0];console.log('CD',!!C,!!D);
if(C&&D)await drawAB(D,C,'/tmp/wr/zx2.png');
await p.screenshot({path:'/tmp/wr/zx3.png'});
console.log('ADD',await p.evaluate(()=>JSON.stringify(window.__sps.SP.zav&&window.__sps.SP.zav.add)));
await p.evaluate(()=>{window.__vzk.spL.zavt.revert();window.__vzk.spL.zavt.setOn(false)});await W(500);console.log('ERR',E.join('|'));}
