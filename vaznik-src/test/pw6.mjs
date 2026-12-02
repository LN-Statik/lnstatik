export default async()=>{await W(2000);
console.log('B',await p.evaluate(()=>{const A=window.__vzk,R=A.R;return R.pmr.layout.braces.map((q,i)=>{const k=A.braceKind(R,q);if(k!=='hp')return null;return i+' hp a='+q.a.map(Math.round)+' b='+q.b.map(Math.round)+' H='+JSON.stringify(A.braceHits(R,q).map(h=>[Math.round(h.lo),Math.round(h.hi),Math.round(h.y)]))}).filter(Boolean).join('\n')}));}
