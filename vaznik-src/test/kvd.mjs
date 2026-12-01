export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const r=await p.evaluate(async()=>{const A=window.__vzk,L=A.spL;const c=L.C.find(c=>c.key==='kv:47:7');const R=L.R,F=L.dbg.elFrame;
 const Fk=F(R,{t:'m',k:c.k,mi:0});const out={at:c.at,X:c.X,nT:c.nT,lr:c.lr,FkN:Fk.N,FkB:Fk.B,host:c.host};
 const ms=L.dbg.pickEl.filter(m=>{const e=m.userData.el;return e.t==='m'&&(e.k===c.k||e.k===c.hostK)});
 out.els=ms.map(m=>{m.geometry.computeBoundingBox();const b=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);return {el:m.userData.el,min:b.min.toArray().map(v=>Math.round(v*1000)),max:b.max.toArray().map(v=>Math.round(v*1000))}});
 return out});console.log(JSON.stringify(r));}
