// node tools/kod/kontrola.mjs – skryté chyby v kóde (nedefinované mená, zápis do importu, zdvojené kľúče) a počet nepoužitých premenných.
// Chyby musia byť 0. Nepoužité premenné zmaže tools/kod/mrtvy.mjs.
import path from 'path'; import {lintAll, SRC} from './spolocne.mjs';
const R = await lintAll(); let chyby = 0, nep = 0;
for (const f of R) for (const m of f.messages) { if (m.ruleId === 'no-unused-vars') { nep++; continue; } if (/'process'/.test(m.message)) continue; chyby++; console.log(path.relative(SRC, f.filePath) + ':' + m.line, m.ruleId || 'syntax', m.message); }
console.log(`chyby: ${chyby} · nepoužité premenné: ${nep}`); process.exit(chyby ? 1 : 0);
