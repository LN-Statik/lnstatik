// snímky uholníkov D02 pri zadaných miestach ul (zhora šikmo), Plné
export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const keys=(process.env.KEYS||'ul:0:22,ul:0:18').split(',');
await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;const C=L.C.filter(c=>c.kd==='ul').filter((c,i,a)=>!a.slice(0,i).some(b=>b.k===c.k&&Math.hypot(b.at[0]-c.at[0],b.at[1]-c.at[1])<250));S.SP.list=S.SP.list.filter(x=>!/^ul:/.test(x.key)||x.t==='A01').concat(C.map((c,i)=>({id:'q'+i,t:'D02',key:c.key})));L.vvReset();L.rebuild();});await W(5000);
for(const k of keys){const at=await p.evaluate(k=>{const c=window.__vzk.spL.C.find(c=>c.key===k);return c&&c.at},k);if(!at)continue;
 await p.evaluate(t=>{const A=window.__vzk;const P=t.map(v=>v/1000);A.ctl.target.set(P[0],P[1],P[2]);A.cam.position.set(P[0]+0.25,P[1]-0.35,P[2]+0.9);A.ctl.update();A.need()},at);await W(2500);
 await p.screenshot({path:'/tmp/wr/ul_'+k.replace(/:/g,'_')+'.png',clip:{x:250,y:80,width:1100,height:820}});}}
