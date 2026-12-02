export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
await p.evaluate(()=>{window.__vzk.spL.zavt.setOn(true);window.__vzk.spL.zavt.revert();});await W(800);
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(4.9,5.6,1.2);A.cam.position.set(9.8,1.0,6.0);A.ctl.update();A.need()});await W(900);
const H=(x,y)=>p.evaluate((x,y)=>window.__vzk.spL.zavt.hit({clientX:x,clientY:y,shiftKey:false}),x,y);
let pt=null;for(let y=300;y<850&&!pt;y+=20)for(let x=400;x<1300;x+=20){const h=await H(x,y);if(h.P&&h.nm&&h.nm.startsWith('väzník')){pt={x,y};break}}
await p.mouse.move(pt.x,pt.y);await W(500);await p.screenshot({path:'/tmp/wr/zs1.png'});
await p.mouse.click(pt.x,pt.y);await W(200);await p.mouse.move(pt.x+220,pt.y-160,{steps:4});await W(500);await p.screenshot({path:'/tmp/wr/zs2.png'});
console.log('L',await p.evaluate(()=>[...document.querySelectorAll('.vzk-ov-l.pom')].map(e=>e.textContent).join(' | ')));
await p.keyboard.press('Escape');await p.evaluate(()=>{window.__vzk.spL.zavt.setOn(false)});await W(600);await p.screenshot({path:'/tmp/wr/zs3.png'});
console.log('ERR',E.join('|'));}
