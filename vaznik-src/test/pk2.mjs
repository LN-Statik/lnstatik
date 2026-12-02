export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));p.on('console',m=>{if(m.type()==='error'||/shader|GLSL|ERROR/.test(m.text()))E.push(m.text().slice(0,300))});await W(2500);
await p.evaluate(()=>{const u=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Použité');u&&u.click()});await W(800);await p.evaluate(()=>{const b=document.querySelector('[data-sela="D02"]')||[...document.querySelectorAll('[data-sela]')][0];window.__t=b&&b.dataset.sela;b&&b.click()});await W(2000);
console.log('TY',await p.evaluate(()=>window.__t));
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(2.0,0.15,0.0);A.cam.position.set(1.0,-2.0,1.6);A.ctl.update();A.need()});await W(1500);
await p.screenshot({path:'/tmp/wr/pk1.png'});
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(5,4,0.5);A.cam.position.set(-4,-8,12);A.ctl.update();A.need()});await W(1500);await p.screenshot({path:'/tmp/wr/pk2.png'});
console.log('ERR',E.join('|').slice(0,800));}
