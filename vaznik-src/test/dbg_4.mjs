// kde vzniknú 4 THT v jednom páse: viac spojov na tom istom konci námetku (rôzni hostitelia) alebo duplicitné záznamy
export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
console.log(await p.evaluate(async()=>{const A=window.__vzk,S=window.__sps,L=A.spL;const C=L.C.filter(c=>c.kd==='vv');
 const ends={};C.forEach(c=>{const e=c.key.split(':').slice(0,3).join(':');(ends[e]=ends[e]||[]).push(c.key+'('+c.tm+'>'+c.host+','+(L.kindOf?'':'')+')')});
 const multi=Object.entries(ends).filter(([e,v])=>v.length>1);
 // po automatike
 return JSON.stringify({koncov_s_viac_hostitelmi:multi.length,priklady:multi.slice(0,8)})}));}
