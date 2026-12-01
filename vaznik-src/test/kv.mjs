// krokva na väzníku: miesta kv, osadenie E03/E04 striedavo, snímka
export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const r=await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;const C=L.C.filter(c=>c.kd==='kv');S.SP.list=S.SP.list.filter(x=>!/^kv:/.test(x.key)).concat(C.map((c,i)=>({id:'k'+i,t:c.lr==='L'?'E03':'E04',key:c.key,auto:1})));L.vvReset();L.rebuild();
 const by={};C.forEach(c=>{(by[c.tm+' k'+c.k]=by[c.tm+' k'+c.k]||[]).push(c.host+':'+c.lr)});return {n:C.length,by,at:C[0]&&C[0].at,X:C[0]&&C[0].X}});
console.log(JSON.stringify(r,null,0));
if(r.at){const t=r.at.map(v=>v/1000);await p.evaluate(t=>{const A=window.__vzk;A.ctl.target.set(t[0],t[1],t[2]);A.cam.position.set(t[0]+0.35,t[1]-0.45,t[2]+0.35);A.ctl.update();A.need()},t);await W(2500);await p.screenshot({path:'/tmp/wr/kv1.png',clip:{x:250,y:80,width:1000,height:780}});
 await p.evaluate(t=>{const A=window.__vzk;A.ctl.target.set(t[0],t[1],t[2]);A.cam.position.set(t[0]+0.45,t[1]+0.35,t[2]+0.25);A.ctl.update();A.need()},t);await W(2500);await p.screenshot({path:'/tmp/wr/kv2.png',clip:{x:250,y:80,width:1000,height:780}});}}
