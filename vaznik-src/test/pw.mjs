export default async()=>{await W(3500);
console.log('W',await p.evaluate(()=>{const L=window.__vzk.spL,S=window.__sps,R=window.__vzk.R;const m={};L.C.forEach(c=>{const h=c.host||((R.sol[+(c.key.split(':')[3]||-1)]||{}).tm);if(/^W/i.test(h||'')||/^W/i.test(c.tm||''))m[c.kd+':'+c.tm+'>'+h]=(m[c.kd+':'+c.tm+'>'+h]||0)+1});return JSON.stringify(m)}));
console.log('SP',await p.evaluate(()=>{const L=window.__vzk.spL,S=window.__sps;return S.SP.list.filter(s=>!L.byKey[s.key]).length+' bez miesta z '+S.SP.list.length}));}
