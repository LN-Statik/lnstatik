export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
await p.evaluate(()=>{window.__vzk.spL.zavt.setOn(true);window.__vzk.spL.zavt.revert();});await W(500);
const look=async(t,c)=>{await p.evaluate((t,c)=>{const A=window.__vzk;A.ctl.target.set(...t);A.cam.position.set(...c);A.ctl.update();A.need()},t,c);await W(600)};
const scr=(P)=>p.evaluate((P)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(P[0]/1000,P[1]/1000,P[2]/1000).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},P);
const BR=await p.evaluate(()=>window.__vzk.R.pmr.layout.braces.map(q=>[q.a,q.b]));
for(const bi of [10,26]){const q=BR[bi];const m=q[0].map((v,i)=>(v+q[1][i])/2);await look(m.map(v=>v/1000),[m[0]/1000+2.6,m[1]/1000-2.2,m[2]/1000+1.8]);
 const s=await scr(m);await p.mouse.move(...s);await W(300);await p.mouse.click(...s);await W(600);console.log('SEL',bi,await p.evaluate(()=>JSON.stringify(window.__vzk.spL.zavt.st().sel)));
 await p.mouse.move(s[0]+300,s[1]+300);await W(400);await p.screenshot({path:`/tmp/wr/zn${bi}.png`});
 console.log('T',await p.evaluate(()=>[...document.querySelectorAll('.vzk-ov-l.pom.dim')].map(e=>e.textContent).join(' | ')));await p.keyboard.press('Escape');await W(300);}
console.log('ERR',E.join('|'));}
