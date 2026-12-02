export default async()=>{await W(2500);
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(2.0,0.15,0.0);A.cam.position.set(1.5,-2.6,2.0);A.ctl.update();A.need()});await W(800);
const scr=(x,y=0.15)=>p.evaluate((x,y)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(x,y,0).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},x,y);
await p.screenshot({path:'/tmp/wr/pq0.png'});
const n0=0;
const P=await scr(1.6);await p.mouse.move(...P);await W(300);await p.mouse.click(...P);await W(1200);
await p.screenshot({path:'/tmp/wr/pq1.png'});
console.log('N',n0,await p.evaluate(()=>{const c={};(window.__vzk.scene||{traverse(){}}).traverse(o=>{if(o.visible&&(o.isLine||o.isLineSegments||o.isSprite||o.isMesh)){const k=(o.type)+':'+JSON.stringify(Object.keys(o.userData||{}))+':'+(o.name||'');c[k]=(c[k]||0)+1}});return JSON.stringify(c)}));
console.log('SEL',await p.evaluate(()=>JSON.stringify(window.__sps.sel||null)));}
