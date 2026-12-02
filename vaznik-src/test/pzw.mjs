export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
await p.evaluate(()=>{window.__vzk.spL.zavt.setOn(true);window.__vzk.spL.zavt.revert();});await W(500);
const look=async(t,c)=>{await p.evaluate((t,c)=>{const A=window.__vzk;A.ctl.target.set(...t);A.cam.position.set(...c);A.ctl.update();A.need()},t,c);await W(600)};
await look([4.6,3.0,1.0],[6.8,-0.8,2.6]);
const H=(x,y)=>p.evaluate((x,y)=>window.__vzk.spL.zavt.hit({clientX:x,clientY:y,shiftKey:false}),x,y);
const W2=[];for(let y=200;y<900;y+=25)for(let x=200;x<1450;x+=25){const h=await H(x,y);if(h.nm&&h.nm.startsWith('väzník'))W2.push({x,y,P:h.P,nm:h.nm})}
console.log('W',W2.length);
/* dve body na rôznych väzníkoch, vzdialené */
let A0=null,B0=null;for(const a of W2){for(const b of W2){const dh=Math.hypot(a.P[0]-b.P[0],a.P[1]-b.P[1]);if(a.nm!==b.nm&&dh>1500&&dh<3200&&Math.abs(a.P[2]-b.P[2])>1000&&a.y>350&&b.y>350){A0=a;B0=b;break}}if(A0)break}
console.log('AB',JSON.stringify(A0),JSON.stringify(B0));
await p.mouse.move(A0.x,A0.y);await W(200);await p.mouse.click(A0.x,A0.y);await W(200);await p.mouse.move(B0.x,B0.y,{steps:4});await W(300);await p.screenshot({path:'/tmp/wr/zw1.png'});await p.mouse.click(B0.x,B0.y);await W(500);await p.mouse.move(B0.x+200,B0.y+200);await W(400);console.log('T',await p.evaluate(()=>[...document.querySelectorAll('.vzk-ov-l.pom.dim')].map(e=>e.textContent).join(' | ')));await p.keyboard.press('Escape');await W(400);
const ad=await p.evaluate(()=>window.__sps.SP.zav.add[0]);const m=ad.a.map((v,i)=>(v+ad.b[i])/2000);await look(m,[m[0]+1.6,m[1]-0.6,m[2]+0.9]);await p.screenshot({path:'/tmp/wr/zw2.png'});
await p.evaluate(()=>{});console.log('ADD',await p.evaluate(()=>JSON.stringify(window.__sps.SP.zav&&window.__sps.SP.zav.add)));
await p.evaluate(()=>{window.__vzk.spL.zavt.revert();window.__vzk.spL.zavt.setOn(false)});await W(600);console.log('ERR',E.join('|'));}
