export default async()=>{await W(2000);
console.log('M',await p.evaluate(()=>{const R=window.__vzk.R;const m={};R.sol.forEach(S=>{const F=R.byMark[S.tm];const k=S.tm+(F&&F.brace?'(b)':'')+(S.lie?'(lie)':'')+':'+(F?F.members.length:0);m[k]=(m[k]||0)+1});return JSON.stringify(m)}));
console.log('BR',await p.evaluate(()=>{const R=window.__vzk.R;return R.pmr.layout.braces.length}));}
