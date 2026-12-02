export default async()=>{await W(3500);
console.log('L',await p.evaluate(()=>{const L=window.__vzk.spL,S=window.__sps,R=window.__vzk.R;return S.SP.list.map(s=>{const c=L.byKey[s.key];return s.t+' '+(s.auto?'a':'m')+' '+(c?L.kindOf(c)+' '+c.tm+'>'+(c.host||(R.sol[+(c.key.split(':')[3]||-1)]||{}).tm):s.key)}).join('\n')}));
console.log('C',await p.evaluate(()=>{const L=window.__vzk.spL;const m={};L.C.forEach(c=>{const k=L.kindOf(c);m[k]=(m[k]||0)+1});return JSON.stringify(m)}));}
