export default async()=>{await W(2500);
console.log('CV',await p.evaluate(()=>{const L=window.__vzk.spL,S=window.__sps;const have=new Set(S.SP.list.filter(s=>s.t&&s.key).map(s=>s.key));const m={};L.C.forEach(c=>{if(have.has(c.key))return;const k=L.kindOf(c);m[k]=(m[k]||0)+1});return JSON.stringify(m)}));
console.log('RULES',await p.evaluate(()=>{const S=window.__sps;return JSON.stringify((S.SP.rules||S.rules||{})['vv|s']||null)+' '+Object.keys(S.SP).join(',')}));
console.log('TXT',await p.evaluate(()=>{const e=document.querySelector('[data-sp="autogo"]');return e?e.textContent:'none'}));}
