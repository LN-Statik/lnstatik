import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage();await p.setViewport({width:1600,height:1000});const L=[];if(process.env.LT)await p.evaluateOnNewDocument(()=>{window.__lt0=[];try{new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt0.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({type:'longtask',buffered:true})}catch(e){}});p.on('pageerror',e=>L.push('ERR '+e.message));p.on('console',m=>{if(['error','warning'].includes(m.type()))L.push(m.type()+' '+m.text().slice(0,300))});
const W=t=>new Promise(r=>setTimeout(r,t));
/* 12. 12. 2026: Väzník je samostatný – prihlásenie priamo vo Väzníku (Tectum je v archíve) */
await p.goto('http://localhost:8788/vaznik/index.html');
await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('lns_api','http://localhost:8790/api');localStorage.setItem('lns_srv','1');localStorage.setItem('lns_theme','dark')});
if(process.env.PROF){globalThis.__cdp=await p.target().createCDPSession();await __cdp.send('Profiler.enable');await __cdp.send('Profiler.setSamplingInterval',{interval:200});await __cdp.send('Profiler.start');}globalThis.T0=Date.now();await p.goto('http://localhost:8788/vaznik/index.html?zk='+(process.env.ZK||'25ZK046')+'');await W(1500);
if(await p.$('#vzgate')){await p.type('#vzgate input[name=u]','l.nagy');await p.type('#vzgate input[name=p]',process.argv[2]);await p.click('#vzgate button');}await W(+(process.env.WAIT||22000));
const clk=async t=>{await p.evaluate(t=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===t);if(b)b.click();else console.warn('nenašiel '+t)},t);await W(2500)};
if(!process.env.NO3D){await p.evaluate(()=>{const b=document.querySelector('[data-m="spoje"]');if(b)b.click()});await W(2000);}
globalThis.p=p;globalThis.W=W;globalThis.clk=clk;
const mod=async (kd,i=0,dist=0.75,dir=[-0.55,-0.75,0.6])=>{await p.evaluate((kd,i,dist,dir)=>{const A=window.__vzk,C=A.spL.C.filter(c=>c.kd===kd),c=C[i];A.openMod({P:c.at,X:c.X,Y:c.Y,key:c.key,els:[]});const P=c.at.map(v=>v/1000),X=c.X,Y=c.Y;const d=[0,1,2].map(j=>X[j]*dir[0]+Y[j]*dir[1]+[0,0,1][j]*dir[2]);const l=Math.hypot(...d);A.ctl.target.set(P[0],P[1],P[2]+0.06);A.cam.position.set(P[0]+d[0]/l*dist,P[1]+d[1]/l*dist,P[2]+0.06+d[2]/l*dist);A.ctl.update();A.need()},kd,i,dist,dir);await W(2500)};
globalThis.mod=mod;
const scr=process.argv[3];await (await import(scr)).default();
console.log(L.slice(0,20).join('\n'));await b.close();
