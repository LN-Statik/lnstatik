export default async()=>{await W(2500);
const cdp=await p.target().createCDPSession();await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:300});
const sel=await p.evaluate(()=>{const L=window.__vzk.spL;return typeof L.tyView});console.log('tyView',sel);
await p.evaluate(()=>{const b=[...document.querySelectorAll('button, .sp-ty, [data-ty]')].find(x=>/D02/.test(x.textContent)&&x.closest('.sp-used, .sp-lib, aside, div'));window.__b=b?b.outerHTML.slice(0,200):'none';});
console.log(await p.evaluate(()=>window.__b));
const prof=async(name,fn)=>{await cdp.send('Profiler.start');await fn();const {profile}=await cdp.send('Profiler.stop');const dt=profile.timeDeltas;const cnt={};profile.samples.forEach((s,i)=>{cnt[s]=(cnt[s]||0)+(dt[i]||0)});const byId={};profile.nodes.forEach(n=>byId[n.id]=n);const parent={};profile.nodes.forEach(n=>(n.children||[]).forEach(c=>parent[c]=n.id));const T={},SF={};
 profile.nodes.forEach(n=>{const c=cnt[n.id]||0;if(!c)return;const k0=n.callFrame.functionName+'@'+n.callFrame.url.split('/').pop()+':'+n.callFrame.lineNumber;SF[k0]=(SF[k0]||0)+c;let id=n.id;const seen=new Set();while(id){const m=byId[id];const k=m.callFrame.functionName+'@'+m.callFrame.url.split('/').pop()+':'+m.callFrame.lineNumber;if(!seen.has(k)){T[k]=(T[k]||0)+c;seen.add(k)}id=parent[id]}});
 console.log(name,'SELF',Object.entries(SF).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,v])=>k+'='+(v/1000).toFixed(0)).join(' | '));console.log(name,'TOT',Object.entries(T).sort((a,b)=>b[1]-a[1]).slice(0,22).map(([k,v])=>k+'='+(v/1000).toFixed(0)).join(' | '));};
const rot=async()=>{for(let i=0;i<20;i++){await p.evaluate(i=>{const A=window.__vzk;const a=i*0.05;A.cam.position.set(4+12*Math.cos(a),4+12*Math.sin(a),9);A.ctl.update();A.need()},i);await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))}};
const t0=Date.now();await prof('normal',rot);console.log('ms normal',Date.now()-t0);
await p.evaluate(()=>{const L=window.__vzk.spL;L.tyView&&L.tyView('D02')});await W(1500);
const t1=Date.now();await prof('ty',rot);console.log('ms ty',Date.now()-t1);}
