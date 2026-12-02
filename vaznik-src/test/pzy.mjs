export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
await p.evaluate(()=>{window.__vzk.spL.zavt.setOn(true);window.__vzk.spL.zavt.revert();});await W(500);
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(4.6,3.0,1.0);A.cam.position.set(6.8,-0.8,2.6);A.ctl.update();A.need()});await W(700);
const H=(x,y)=>p.evaluate((x,y)=>window.__vzk.spL.zavt.hit({clientX:x,clientY:y,shiftKey:false}),x,y);
const W2=[];for(let y=300;y<880;y+=22)for(let x=200;x<1450;x+=22){const h=await H(x,y);if(h.P&&h.nm&&h.nm.includes('·'))W2.push({x,y,P:h.P,tm:h.nm.split('· ')[1]})}
const st=()=>p.evaluate(()=>document.querySelector('.zav-st').textContent);
let done=0;for(const A0 of W2.filter((o,i)=>i%7===0)){await p.mouse.move(A0.x,A0.y);await W(80);await p.mouse.click(A0.x,A0.y);await W(120);
 for(const B0 of W2){if(B0.tm===A0.tm||Math.hypot(B0.P[0]-A0.P[0],B0.P[1]-A0.P[1])<1500)continue;await p.mouse.move(B0.x,B0.y);await W(60);const s=await st();if(s.includes('klik = koniec')&&!s.includes('nesedí')&&!s.includes('cez latku')){console.log('PAIR',A0.tm,B0.tm,s);await p.screenshot({path:'/tmp/wr/zy1.png'});await p.mouse.click(B0.x,B0.y);await W(400);await p.mouse.move(B0.x+260,B0.y+160);await W(300);console.log('T',await p.evaluate(()=>[...document.querySelectorAll('.vzk-ov-l.pom.dim')].map(e=>e.textContent).join(' | ')));await p.screenshot({path:'/tmp/wr/zy2.png'});done=1;break}}
 if(done)break;await p.keyboard.press('Escape');await W(80);}
console.log('done',done);await p.evaluate(()=>{window.__vzk.spL.zavt.revert();window.__vzk.spL.zavt.setOn(false)});await W(400);console.log('ERR',E.join('|'));}
