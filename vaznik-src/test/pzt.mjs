export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));p.on('console',m=>{if(m.type()==='error')E.push(m.text())});await W(2500);
console.log('E0',E.join('|').slice(0,600),!!(await p.$('[data-zavt]')));await p.evaluate(()=>{window.__vzk.spL.zavt.setOn(true);window.__vzk.spL.zavt.revert();window.__vzk.spL.zavt.setOn(false)});await W(500);
await p.evaluate(()=>document.querySelector('[data-zavt]').click());await W(1200);
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(4.9,5.6,1.2);A.cam.position.set(9.8,1.0,6.0);A.ctl.update();A.need()});await W(800);
const scr=(P)=>p.evaluate((P)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(P[0]/1000,P[1]/1000,P[2]/1000).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},P);
const BR=await p.evaluate(()=>window.__vzk.R.pmr.layout.braces.map(q=>[q.a,q.b]));const n0=BR.length;
const pts=[];for(const q of BR){for(const e of q){const s=await scr(e);if(s[0]>150&&s[0]<1450&&s[1]>150&&s[1]<930)pts.push({e,s})}}
let A0=pts[0],B0=pts.find(o=>Math.hypot(o.s[0]-A0.s[0],o.s[1]-A0.s[1])>250&&Math.hypot(o.e[0]-A0.e[0],o.e[1]-A0.e[1])>1500);console.log('PTS',pts.length,JSON.stringify(A0.s),JSON.stringify(B0&&B0.s));
const S=[A0.s[0]+3,A0.s[1]+2],S2=[B0.s[0]+3,B0.s[1]+2];
await p.mouse.move(...S);await W(300);await p.screenshot({path:'/tmp/wr/zt0.png'});await p.mouse.click(...S);await W(300);console.log('ST1',await p.evaluate(()=>JSON.stringify(window.__vzk.spL.zavt.st())));
await p.mouse.move(S2[0],S2[1],{steps:5});await W(400);await p.screenshot({path:'/tmp/wr/zt1.png'});await p.mouse.click(...S2);await W(600);console.log('ST2',await p.evaluate(()=>JSON.stringify(window.__vzk.spL.zavt.st())));
await p.keyboard.press('Escape');await W(300);await p.screenshot({path:'/tmp/wr/zt5.png'});console.log('ADD',await p.evaluate(()=>JSON.stringify(window.__sps.SP.zav||null)).then(s=>s.slice(0,300)));
await p.screenshot({path:'/tmp/wr/zt2.png'});
/* opakovať */
await p.evaluate(()=>{const s=document.querySelector('.wch [data-rep]');s&&s.click()});await W(300);console.log('RS',await p.evaluate(()=>JSON.stringify(window.__vzk.spL.zavt.st())));await p.mouse.move(S2[0]+250,S2[1]+120,{steps:5});await W(500);await p.screenshot({path:'/tmp/wr/zt3.png'});await p.keyboard.press('Enter');await W(600);
console.log('REP',await p.evaluate(()=>(window.__sps.SP.zav||{add:[]}).add.length));
/* vyber existujúcu latku 6 a zmaž */
const m6=await scr(BR[6][0].map((x,i)=>(x+BR[6][1][i])/2));await p.keyboard.press('Escape');await p.mouse.move(...m6);await W(300);await p.mouse.click(...m6);await W(400);await p.screenshot({path:'/tmp/wr/zt4.png'});await p.keyboard.press('Delete');await W(500);
console.log('DEL',await p.evaluate(()=>JSON.stringify((window.__sps.SP.zav||{}).del)));
const t=await p.evaluate(()=>{const t=performance.now();document.querySelector('[data-zavt]').click();return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r((performance.now()-t).toFixed(0)))))});console.log('exit',t);
console.log('ZV',await p.evaluate(()=>window.__vzk.R.pmr.layout.braces.filter(q=>q.del).length));
await p.evaluate(()=>{window.__vzk.spL.zavt.setOn(true);window.__vzk.spL.zavt.revert();window.__vzk.spL.zavt.setOn(false)});await W(800);
console.log('ERR',E.join('|').slice(0,500));}
