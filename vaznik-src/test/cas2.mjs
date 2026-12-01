export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
for(const mode of ['ul','vv']){const r=await p.evaluate(async(mode)=>{const A=window.__vzk,S=window.__sps,L=A.spL;const C=L.C.filter(c=>c.kd===mode).slice(0,12);
 S.SP.list=S.SP.list.filter(x=>x.t==='A01').concat(C.map((c,i)=>({id:'z'+i,t:mode==='ul'?'D02':'B03',key:c.key})));
 let t=performance.now();L.vvReset();L.plateCheck();const a=performance.now()-t;t=performance.now();C.forEach(c=>L.vvOk&&mode==='vv'&&L.vvOk(c.key,'B03'));return {mode,n:C.length,plate:Math.round(a),vv:Math.round(performance.now()-t)}},mode);console.log(JSON.stringify(r));}}
