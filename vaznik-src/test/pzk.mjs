export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
console.log('KINDS',await p.evaluate(()=>{const c={};window.__vzk.R.sol.forEach(S=>(S.members||[]).forEach(m=>c[m.kind]=(c[m.kind]||0)+1));return JSON.stringify(c)}));
await p.evaluate(()=>{window.__vzk.spL.zavt.setOn(true);window.__vzk.spL.zavt.revert();});await W(500);
const look=async(t,c)=>{await p.evaluate((t,c)=>{const A=window.__vzk;A.ctl.target.set(...t);A.cam.position.set(...c);A.ctl.update();A.need()},t,c);await W(600)};
await look([4.6,3.0,1.0],[6.8,-0.8,2.6]);
const H=(x,y)=>p.evaluate((x,y)=>window.__vzk.spL.zavt.hit({clientX:x,clientY:y,shiftKey:false}),x,y);
for(const k of ['sp','pd','hp','dg']){await p.evaluate(k=>document.querySelector(`.zav-ty [data-k="${k}"]`).click(),k);await W(200);
 const W2=[];for(let y=250;y<900;y+=30)for(let x=200;x<1450;x+=30){const h=await H(x,y);if(h.P&&h.nm&&h.nm.startsWith('väzník'))W2.push({x,y,P:h.P,nm:h.nm})}
 let A0=null,B0=null;for(const a of W2){for(const b of W2){const dh=Math.hypot(a.P[0]-b.P[0],a.P[1]-b.P[1]);if(a.nm!==b.nm&&dh>1500&&dh<3500){A0=a;B0=b;break}}if(A0)break}
 if(!A0){console.log(k,'nič',W2.length);continue}
 await p.mouse.move(A0.x,A0.y);await W(150);await p.mouse.click(A0.x,A0.y);await W(150);await p.mouse.move(B0.x,B0.y,{steps:3});await W(250);if(k==='pd')await p.screenshot({path:'/tmp/wr/zk1.png'});await p.mouse.click(B0.x,B0.y);await W(400);
 await p.mouse.move(B0.x+250,B0.y+150);await W(300);if(k==='pd')await p.screenshot({path:'/tmp/wr/zk2.png'});
 const ad=await p.evaluate(()=>{const z=window.__sps.SP.zav;return z&&z.add[z.add.length-1]});console.log(k,W2.length,JSON.stringify(ad),await p.evaluate(()=>[...document.querySelectorAll('.vzk-ov-l.pom.dim')].map(e=>e.textContent).join(' | ')));await p.keyboard.press('Escape');await W(200);}
await p.screenshot({path:'/tmp/wr/zk3.png'});
await p.evaluate(()=>{window.__vzk.spL.zavt.revert();window.__vzk.spL.zavt.setOn(false)});await W(500);console.log('ERR',E.join('|'));}
