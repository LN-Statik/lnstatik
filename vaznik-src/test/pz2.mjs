export default async()=>{await W(2500);
await p.evaluate(()=>document.querySelector('[data-zavt]').click());await W(1200);
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(4.9,5.6,1.2);A.cam.position.set(9.8,1.0,6.0);A.ctl.update();A.need()});await W(800);
const scr=(P)=>p.evaluate((P)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(P[0]/1000,P[1]/1000,P[2]/1000).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},P);
const BR=await p.evaluate(()=>window.__vzk.R.pmr.layout.braces.map(q=>[q.a,q.b]));
await p.evaluate(()=>{const L=window.__vzk.spL,f=L.zavt.click;window.__cl=0;L.zavt.click=(e)=>{window.__cl++;return f(e)}});
const P=await scr(BR[7][0]);console.log('P',P.map(Math.round),await p.evaluate(()=>{const r=window.__vzk.renderer.domElement.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round).join(',')}));console.log('HIT',await p.evaluate((x,y)=>JSON.stringify(window.__vzk.spL.zavt.hit({clientX:x,clientY:y,shiftKey:false})),P[0]+3,P[1]+2));for(let i=0;i<3;i++){await p.mouse.move(P[0]+3,P[1]+2);await W(300);await p.mouse.click(P[0]+3,P[1]+2);await W(400);console.log('ST',i,await p.evaluate(()=>window.__cl+' '+JSON.stringify(window.__vzk.spL.zavt.st())));}
}
