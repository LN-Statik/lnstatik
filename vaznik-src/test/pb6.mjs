export default async()=>{await W(3500);
console.log('P',await p.evaluate(()=>{const L=window.__vzk.spL,S=window.__sps,R=window.__vzk.R;return S.SP.list.filter(s=>L.byKey[s.key]&&L.kindOf(L.byKey[s.key])==='vv|pn').map(s=>{const c=L.byKey[s.key];return c.tm+'>'+(R.sol[+c.key.split(':')[3]]||{}).tm+' '+s.t+' '+JSON.stringify(L.dbgVV(s.key,s.t))}).join('\n')}));}
