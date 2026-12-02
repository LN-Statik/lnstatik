export default async()=>{await W(3000);
await p.evaluate(()=>{const u=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Použité');u&&u.click()});await W(800);
await p.evaluate(()=>{const b=document.querySelector('[data-sela="B01"]');b&&b.click()});await W(2000);
const tops=await p.evaluate(()=>{const L=window.__vzk.spL,S=window.__sps,T=window.__vzk.THREE;const ms=[];window.__vzk.scene.traverse(o=>{if(o.isMesh&&o.userData.spid)ms.push(o)});
 return S.SP.list.filter(s=>s.t==='B01'&&L.byKey[s.key]&&L.kindOf(L.byKey[s.key])==='vv|pn').slice(0,3).map(s=>{const m=ms.find(o=>o.userData.spid===s.id);const b=new T.Box3().setFromObject(m);const pa=m.geometry.attributes.position,v=new T.Vector3();let top=null;for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m.matrixWorld);if(!top||v.z>top.z)top=v.clone()}return [top.x,top.y,top.z]})});
console.log('TOPS',JSON.stringify(tops));
let i=0;for(const t of tops){i++;await p.evaluate(t=>{const A=window.__vzk;A.ctl.target.set(t[0],t[1],t[2]-0.05);A.cam.position.set(t[0]+0.7,t[1]-0.6,t[2]+0.4);A.ctl.update();A.need()},t);await W(1200);await p.screenshot({path:'/tmp/wr/pn'+i+'.png'})}}
