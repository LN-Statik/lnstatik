export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const r=await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;const kk=window.__vzkKind||null;const C=L.C.filter(c=>c.kd==='vv'&&L.subOf(c)==='kolmo'&&/^N\d/.test(c.tm)&&/^V\d/.test(c.host));
 S.SP.list=S.SP.list.filter(x=>!C.some(c=>c.key===x.key)).concat(C.map((c,i)=>({id:'q'+i,t:'D05',key:c.key,auto:1})));L.vvReset();L.rebuild();await new Promise(r=>setTimeout(r,1500));
 return C.map(c=>({key:c.key,tm:c.tm,host:c.host,at:c.at,X:c.X,zT:c.zT}))});
console.log(JSON.stringify(r));const c=r[0];const t=c.at.map(v=>v/1000);
for(const [i,d] of [[1,[-0.3,0.3,0.12]],[2,[0.35,0.0,0.25]]]){const dd=[c.X[0]*d[0]-c.X[1]*d[1],c.X[1]*d[0]+c.X[0]*d[1],d[2]];await p.evaluate((t,d)=>{const A=window.__vzk;A.ctl.target.set(t[0],t[1],t[2]+0.05);A.cam.position.set(t[0]+d[0],t[1]+d[1],t[2]+d[2]);A.ctl.update();A.need()},t,dd);await W(2500);await p.screenshot({path:'/tmp/wr/vk'+i+'.png',clip:{x:250,y:80,width:1000,height:780}});}}
