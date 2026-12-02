export default async()=>{await W(2000);
const C=await p.evaluate(()=>{const A=window.__vzk,R=A.R,T=A.THREE;return A.MEM.filter(m=>m.box&&/^W3/.test(R.sol[m.si].tm)).map(m=>{const c=m.box.getCenter(new T.Vector3());const s=m.box.getSize(new T.Vector3());return [c.x,c.y,c.z,s.x,s.y,s.z]})});console.log('C',JSON.stringify(C.map(a=>a.map(v=>Math.round(v*1000)))));
const c=C[0];await p.evaluate(c=>{const A=window.__vzk;A.ctl.target.set(c[0],c[1],c[2]);A.cam.position.set(c[0]+1.6,c[1]-1.8,c[2]+1.2);A.ctl.update();A.need()},c);await W(1500);await p.screenshot({path:'/tmp/wr/gl1.png'});}
