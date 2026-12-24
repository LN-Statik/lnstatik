// Zoznam súborov, ktoré si má prehliadač vypýtať všetky naraz (modulepreload). Bez neho sa o každom dozvie, až keď prečíta ten, ktorý ho používa – 27 kôl za sebou, na jeho počítači spolu 2,7 s (24. 12.).
//   Prihlasovacia strana: v index.html len to, čo potrebuje sama. Pracovné prostredie (aj s 3D knižnicou): app/predcitanie.js, vypýta si ho start.js, až keď je kto prihlásený.
//   Spustenie: node tools/predcitanie.mjs (prepíše oba zoznamy) · s --kontrola len povie, či sedia (kontrola.mjs, bod 13).
// Vlastník: tento súbor; zvonka sediPredcitanie() → true | text, čo nesedí.
import {readFileSync, writeFileSync, existsSync} from 'fs'; import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), IX = path.join(ROOT, 'index.html'), PR = path.join(ROOT, 'app/predcitanie.js'), OD = '<!-- predcitanie: node tools/predcitanie.mjs -->', PO = '<!-- /predcitanie -->';
function subory(vstup) {      // všetko, čo vstup potrebuje hneď (dynamický import sa načíta, až keď ho treba)
  const su = new Set(), rad = [vstup]; while (rad.length) { const f = rad.shift(); if (su.has(f)) continue; su.add(f); const t = readFileSync(path.join(ROOT, f), 'utf8'); for (const m of t.matchAll(/^\s*(?:import|export)\s(?:[^'"]*?\sfrom\s*)?['"](\.[^'"]+)['"]/gm)) rad.push(path.normalize(path.join(path.dirname(f), m[1]))); }
  return [...su].sort();
}
const stranka = () => [OD, ...subory('app/start.js').map(f => `<link rel="modulepreload" href="${f}">`), PO].join('\n');
function prostredie() { const uz = new Set(subory('app/start.js')), L = subory('app/zakazka/zakazka.js').filter(f => !uz.has(f)).map(f => f.slice(4, -3)), K = {}; for (const f of L) { const d = path.dirname(f); (K[d] = K[d] || []).push(path.basename(f)); }
  return `// Súbory pracovného prostredia: po prihlásení si ich prehliadač vypýta všetky naraz. Tento súbor píše tools/predcitanie.mjs – ručne nemeniť.
// Vlastník: tools/predcitanie.mjs; zvonka predcitaj().
const SUBORY = {
${Object.entries(K).map(([k, L]) => `  '${k}': '${L.join(' ')}',`).join('\n')}
};
let raz = false;
export function predcitaj() {
  if (raz) return; raz = true; const f = document.createDocumentFragment();
  for (const [k, L] of Object.entries(SUBORY)) for (const m of L.split(' ')) { const l = document.createElement('link'); l.rel = 'modulepreload'; l.href = new URL(\`./\${k}/\${m}.js\`, import.meta.url).href; f.append(l); }
  document.head.append(f);
}
`; }
const vStranke = () => { const t = readFileSync(IX, 'utf8'), i = t.indexOf(OD), j = t.indexOf(PO); return i > 0 ? t.slice(i, j + PO.length) : ''; };
const chybaju = () => [...readFileSync(PR, 'utf8').matchAll(/^  '([^']+)': '([^']+)'/gm)].flatMap(([, k, L]) => L.split(' ').map(f => path.join('app', k, f + '.js'))).filter(f => !existsSync(path.join(ROOT, f)));
export const sediPredcitanie = () => vStranke() === stranka() && existsSync(PR) && readFileSync(PR, 'utf8') === prostredie() && !chybaju().length || 'zoznam predčítania nesedí – spusti node tools/predcitanie.mjs';
if (process.argv[1] && path.resolve(process.argv[1]) === path.join(ROOT, 'tools/predcitanie.mjs')) {
  if (process.argv.includes('--kontrola')) { const s = sediPredcitanie(); console.log(s === true ? 'predčítanie sedí' : s); process.exit(s === true ? 0 : 1); }
  if (!existsSync(PR)) writeFileSync(PR, ''); const t = readFileSync(IX, 'utf8'), stare = vStranke(); writeFileSync(PR, prostredie()); writeFileSync(IX, stare ? t.replace(stare, () => stranka()) : t.replace('<script type="module"', () => stranka() + '\n<script type="module"')); console.log('prihlásenie', stranka().split('\n').length - 2, '· prostredie', prostredie().split(/[ \n]/).length);
}
