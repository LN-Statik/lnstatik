// node tools/kod/kontrola.mjs – skryté chyby v kóde (nedefinované mená, zápis do importu, zdvojené kľúče) a počet nepoužitých premenných.
// Chyby musia byť 0. Nepoužité premenné zmaže tools/kod/mrtvy.mjs.
import path from 'path'; import {readdirSync, statSync} from 'fs'; import {createRequire} from 'module'; import {lintAll, SRC, KOREN} from './spolocne.mjs';
const R = await lintAll(); let chyby = 0, nep = 0;
for (const f of R) for (const m of f.messages) { if (m.ruleId === 'no-unused-vars') { nep++; continue; } if (/'process'/.test(m.message)) continue; chyby++; console.log(path.relative(SRC, f.filePath) + ':' + m.line, m.ruleId || 'syntax', m.message); }
// zostavenie: chýbajúci export / import (ESLint to nevidí) a súbory, ktoré program vôbec nepoužíva
const {build} = createRequire(path.join(KOREN, 'vaznik-src/package.json'))('esbuild'); let nepouz = [];
try { const r = await build({absWorkingDir: path.join(KOREN, 'vaznik-src'), entryPoints: ['src/main.js'], bundle: true, write: false, metafile: true, format: 'esm', splitting: true, outdir: '/tmp/_kontrola', loader: {'.css': 'css'}, logLevel: 'silent'});
  const ins = new Set(Object.keys(r.metafile.inputs)); const all = []; (function w(d) { for (const f of readdirSync(d)) { const p = path.join(d, f); if (statSync(p).isDirectory()) w(p); else if (/\.(js|css)$/.test(f)) all.push(path.relative(path.join(KOREN, 'vaznik-src'), p)); } })(SRC);
  nepouz = all.filter(f => !ins.has(f)); nepouz.forEach(f => console.log('NEPOUŽITÝ SÚBOR (program ho nenačíta):', f)); }
catch (e) { (e.errors || [{text: e.message}]).forEach(x => { chyby++; console.log((x.location ? x.location.file + ':' + x.location.line + ' ' : '') + 'zostavenie: ' + x.text); }); }
console.log(`chyby: ${chyby} · nepoužité premenné: ${nep} · nepoužité súbory: ${nepouz.length}`); process.exit(chyby || nepouz.length ? 1 : 0);
