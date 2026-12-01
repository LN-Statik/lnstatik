export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));p.on('console',m=>{if(m.type()==='error')E.push(m.text().slice(0,200))});await W(2000);
await p.evaluate(async()=>{window.__sps.nosym=true;const A=window.__vzk;A.ctl.target.set(2.5,0.1,0.0);A.cam.position.set(1.3,-4.4,3.0);A.ctl.update();A.spL.rebuild();A.need()});await W(1500);
await p.evaluate(()=>document.querySelector('[data-sp="pomt"]').click());await W(800);
const scr=async(x,y,z)=>p.evaluate((x,y,z)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(x,y,z).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},x,y,z);
let [sx,sy]=await scr(1.85,0.15,0.0);await p.mouse.move(sx,sy);await W(800);await p.screenshot({path:'/tmp/wr/pt1.png'});
await p.mouse.click(sx,sy);await W(900);let [ex,ey]=await scr(3.38,0.15,0.0);await p.mouse.move(ex,ey);await W(800);await p.screenshot({path:'/tmp/wr/pt2.png'});
await p.mouse.click(ex,ey);await W(400);let [fx,fy]=await scr(3.62,0.15,0.0);await p.mouse.move(fx,fy,{steps:5});await W(900);await p.screenshot({path:'/tmp/wr/pt3.png'});await p.mouse.click(fx,fy);await W(800);
const r=await p.evaluate(()=>JSON.stringify(window.__sps.SP.pom||null));console.log('POM',r,'ERR',E.slice(0,3).join(' | '));}
