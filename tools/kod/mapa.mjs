// node tools/kod/mapa.mjs – každý súbor kódu musí byť zapísaný v STRUKTURA.md (a nič navyše); vypíše veľkosti skupín a najväčšie súbory.
import {readFileSync, readdirSync, statSync} from 'fs'; import path from 'path'; import {KOREN, SRC} from './spolocne.mjs';
const all = []; (function w(d) { for (const f of readdirSync(d)) { const p = path.join(d, f); if (statSync(p).isDirectory()) w(p); else if (f.endsWith('.js')) all.push(path.relative(SRC, p).split(path.sep).join('/')); } })(SRC);
const md = readFileSync(path.join(KOREN, 'STRUKTURA.md'), 'utf8');
const inMap = f => { const base = path.basename(f), dir = path.dirname(f); return md.includes('`' + f + '`') || md.includes('`' + f.replace(/^vaznik\/[^/]+\//, '') + '`') && md.includes('vaznik/' + dir.split('/')[1] + '/') || (dir === '.' && md.includes('`' + base + '`')) || md.includes(base + '`'); };
const chyba = all.filter(f => !inMap(f)); const skup = {};
all.forEach(f => { const g = f.split('/').slice(0, -1).join('/') || '.'; const s = statSync(path.join(SRC, f)).size; (skup[g] = skup[g] || {n: 0, kB: 0}); skup[g].n++; skup[g].kB += s / 1024; });
Object.entries(skup).sort().forEach(([g, v]) => console.log(g.padEnd(18), String(v.n).padStart(3), 'súborov', String(Math.round(v.kB)).padStart(5), 'kB'));
console.log('najväčšie:', all.map(f => [f, statSync(path.join(SRC, f)).size]).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([f, s]) => f + ' ' + Math.round(s / 1024) + ' kB').join(' · '));
if (chyba.length) { console.log('CHÝBA V STRUKTURA.md:', chyba.join(', ')); process.exit(1); } console.log('mapa sedí');
