export default async()=>{await W(2000);const FT=()=>p.evaluate(()=>new Promise(r=>{const t=performance.now();requestAnimationFrame(()=>requestAnimationFrame(()=>r((performance.now()-t).toFixed(0))))}));
const cdp=await p.target().createCDPSession();await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});
await p.evaluate(()=>document.querySelector('[data-pomt]').click());await W(1200);
const prof=async(name,fn)=>{await cdp.send('Profiler.start');await fn();const {profile}=await cdp.send('Profiler.stop');const self={},tot={};const dt=profile.timeDeltas;const cnt={};profile.samples.forEach((s,i)=>{cnt[s]=(cnt[s]||0)+(dt[i]||0)});const byId={};profile.nodes.forEach(n=>byId[n.id]=n);
 profile.nodes.forEach(n=>{const k=n.callFrame.functionName+'@'+(n.callFrame.url.split('/').pop())+':'+n.callFrame.lineNumber;self[k]=(self[k]||0)+(cnt[n.id]||0)});
 const parent={};profile.nodes.forEach(n=>(n.children||[]).forEach(c=>parent[c]=n.id));const T={};profile.nodes.forEach(n=>{let id=n.id;const seen=new Set();const c=cnt[n.id]||0;if(!c)return;while(id){const m=byId[id];const k=m.callFrame.functionName+'@'+(m.callFrame.url.split('/').pop())+':'+m.callFrame.lineNumber;if(!seen.has(k)){T[k]=(T[k]||0)+c;seen.add(k)}id=parent[id]}});
 console.log(name,'SELF',Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v])=>k+'='+(v/1000).toFixed(0)).join(' | '));
 console.log(name,'TOT',Object.entries(T).sort((a,b)=>b[1]-a[1]).slice(0,25).map(([k,v])=>k+'='+(v/1000).toFixed(0)).join(' | '));};
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(3.5,0.0,0.0);A.cam.position.set(3.0,-1.6,1.6);A.ctl.update();A.need()});await W(800);await p.evaluate(()=>window.__vzk.spL.pomt.revert(18));await W(500);
const scr=(x,y=0.15)=>p.evaluate((x,y)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(x,y,0).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},x,y);
let P=await scr(3.0);await p.mouse.move(...P);await W(300);await p.mouse.click(...P);await W(400);
P=await scr(3.40);await p.mouse.move(...P);await W(300);await p.mouse.click(...P);await W(200);const P2=await scr(3.49);await p.mouse.move(P2[0],P2[1],{steps:6});await W(400);
await prof('end',async()=>{await p.mouse.click(...P2);await FT();});await W(300);
await prof('exit',async()=>{await p.evaluate(()=>{document.querySelector('[data-pomt]').click();return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});});
}
