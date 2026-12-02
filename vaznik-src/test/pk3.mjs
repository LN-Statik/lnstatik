export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
await p.evaluate(()=>{const u=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Použité');u&&u.click()});await W(800);
for(const t of ['B03','B01']){await p.evaluate(t=>{const b=document.querySelector(`[data-sela="${t}"]`);b&&b.click()},t);await W(1500);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Ďalší/.test(x.textContent));b&&b.click()});await W(2500);
 await p.evaluate(()=>{const A=window.__vzk;const d=A.cam.position.clone().sub(A.ctl.target);A.cam.position.copy(A.ctl.target.clone().add(d.multiplyScalar(2.2)));A.ctl.update();A.need()});await W(1500);await p.screenshot({path:`/tmp/wr/k_${t}.png`});
 await p.evaluate(t=>{const b=document.querySelector(`[data-sela="${t}"]`);b&&b.click()},t);await W(1200);}
console.log('ERR',E.join('|').slice(0,500));}
