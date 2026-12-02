export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
await p.evaluate(()=>{const u=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Použité');u&&u.click()});await W(800);
await p.evaluate(()=>{const b=document.querySelector('[data-sela="B01"]');b&&b.click()});await W(2000);
console.log('R',await p.evaluate(()=>{const L=window.__vzk.spL,T=window.__vzk.THREE;const out=[];const grp=[];window.__vzk.scene.traverse(o=>{if(o.isMesh&&o.userData.spid)grp.push(o)});
 L.tyList().forEach(o=>{const ms=grp.filter(m=>m.userData.spid===o.s.id);let n=0;ms.forEach(m=>n+=m.geometry.attributes.position.count*(m.isInstancedMesh?m.count:1));out.push(o.c.key.slice(0,30)+' kd='+o.c.kd+' ms='+ms.length+' v='+n+' vis='+ms.map(m=>m.visible?1:0).join(''))});return out.join('\n')}));
console.log('ERR',E.join('|'));}
