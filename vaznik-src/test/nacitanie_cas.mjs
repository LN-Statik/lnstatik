// časová os načítania zákazky a rýchlosť tlačidla A (spúšťať z /tmp/wr kvôli puppeteer): ZK=26ZK071 node nacitanie_cas.mjs <heslo>
// meria časovú os načítania zákazky: kedy je 2D a kedy je model (VZ.R)
import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage();await p.setViewport({width:1600,height:1000});const W=t=>new Promise(r=>setTimeout(r,t));
const net=[];p.on('requestfinished',r=>{const u=r.url();if(/api/.test(u)){let op='';try{op=(JSON.parse(r.request().postData()||'{}').op||'')+' '+((JSON.parse(r.request().postData()||'{}').path||JSON.parse(r.request().postData()||'{}').id||'')+'').slice(-40)}catch(e){};net.push([Date.now(),op])}});
await p.goto('http://localhost:8788/index.html');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('lns_api','http://localhost:8790/api');localStorage.setItem('lns_srv','1');localStorage.setItem('lns_inst_no','1');});
await p.goto('http://localhost:8788/index.html');await W(1800);
await p.type('#gate input[name=u]','l.nagy');await p.type('#gate input[name=l]',process.argv[2]);await p.click('#gate button:not(.lgeye)');await W(4000);
const T0=Date.now();await p.goto('http://localhost:8788/vaznik/index.html?zk='+process.env.ZK);
let t2=0,tR=0;while(Date.now()-T0<60000){await W(200);const s=await p.evaluate(()=>({d2:!!document.querySelector('.p2-tb3'),r:!!(window.__vz&&window.__vz.R)}));if(s.d2&&!t2)t2=Date.now()-T0;if(s.r&&!tR)tR=Date.now()-T0;if(t2&&tR)break;}
let tM=0;while(Date.now()-T0<90000){await W(250);const s=await p.evaluate(()=>!!(window.__vz&&window.__vz.R&&!window.__vz.R.stub));if(s){tM=Date.now()-T0;break;}}console.log('2D panel po',t2,'ms · celý model po',tM,'ms');const t5=Date.now();await W(5000);const a=await p.evaluate(async()=>{const b=document.querySelector('.p2-tb3 [data-pb="auto"]');if(!b)return 'bez A';const t0=performance.now();b.click();await new Promise(r=>setTimeout(r,0));return Math.round(performance.now()-t0)});console.log('A po dočítaní',a,'ms');const a2=await p.evaluate(async()=>{const b=document.querySelector('.p2-tb3 [data-pb="auto"]');const t0=performance.now();b.click();await new Promise(r=>setTimeout(r,0));return Math.round(performance.now()-t0)});console.log('A druhýkrát',a2,'ms');const er=await p.evaluate(()=>window.__vz&&window.__vz.err);console.log('chyba',er||'-');await b.close();
