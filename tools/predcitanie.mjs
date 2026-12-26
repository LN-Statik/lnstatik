// Zoznam súborov, ktoré si má prehliadač vypýtať všetky naraz (modulepreload). Bez neho sa o každom dozvie, až keď prečíta ten, ktorý ho používa – 27 kôl za sebou, na jeho počítači spolu 2,7 s (24. 12.).
//   Stránky (index.html = prihlásenie, test/index.html = nové prostredie bez prihlásenia): v každej len to, čo potrebuje sama. Pracovné prostredie (aj s 3D knižnicou): app/predcitanie.js, vypýta si ho start.js, až keď je kto prihlásený.
//   Spustenie: node tools/predcitanie.mjs (prepíše všetky zoznamy) · s --kontrola len povie, či sedia (kontrola.mjs, bod 13).
//   Nové prostredie má za každou adresou odtlačok obsahu (?v=…): po nahratí sa po jednom obnovení načíta všetko nové naraz. Bez neho si tablet nechal staré súbory v pamäti (25. 12. 17:30 „viackrát som obnovil tablet a stále ukazuje staré rozhranie“).
//   Mapa adries (importmap) musí byť priamo v stránke, preto CSP dovolí jej presný odtlačok – nič iné.
//   Štýl appky je styl.css a časti, ktoré si pripája (@import); aj tie sa vypýtajú hneď (preload).
// Vlastník: tento súbor; zvonka sediPredcitanie() → true | text, čo nesedí; potrebuje(modul) → [súbory].
import {readFileSync, writeFileSync, existsSync} from 'fs'; import path from 'path'; import {createHash} from 'crypto';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), STRANKY = [['index.html', 'app/start.js'], ['test/index.html', 'app/priestor/priestor.js', ['app/spolocne/vzhlad.css', 'app/obal/obal.css', 'app/priestor/priestor.css']]], STYL = 'app/spolocne/styl.css', PR = path.join(ROOT, 'app/predcitanie.js'), OD = '<!-- predcitanie: node tools/predcitanie.mjs -->', PO = '<!-- /predcitanie -->';
function subory(vstup) {      // všetko, čo vstup potrebuje hneď (dynamický import sa načíta, až keď ho treba)
  const su = new Set(), rad = [vstup]; while (rad.length) { const f = rad.shift(); if (su.has(f)) continue; su.add(f); const t = readFileSync(path.join(ROOT, f), 'utf8'); for (const m of t.matchAll(/(?:^|;)\s*(?:import|export)\s(?:[^'"]*?\sfrom\s*)?['"](\.[^'"]+)['"]/gm)) rad.push(path.normalize(path.join(path.dirname(f), m[1]))); }
  return [...su].sort();
}
const odtlacok = (t, a, k) => createHash(a).update(t).digest(k);
const castiStylu = () => [...readFileSync(path.join(ROOT, STYL), 'utf8').matchAll(/@import url\(([^)]+)\)/g)].map(m => path.posix.join(path.posix.dirname(STYL), m[1]));
function zoznam([str, vstup, styly]) {      // styly = stránka s odtlačkami v adresách
  const adresa = f => path.posix.relative(path.posix.dirname(str), f), L = subory(vstup), link = f => `<link rel="modulepreload" href="${f}">`; if (!styly) return [OD, ...castiStylu().map(f => `<link rel="preload" as="style" href="${adresa(f)}">`), ...L.map(f => link(adresa(f))), PO].join('\n');
  const nova = f => adresa(f) + '?v=' + odtlacok(readFileSync(path.join(ROOT, f)), 'sha256', 'hex').slice(0, 10);
  return [OD, ...styly.map(f => `<link rel="stylesheet" href="${nova(f)}">`), `<script type="importmap">${JSON.stringify({imports: Object.fromEntries(L.map(f => [adresa(f), nova(f)]))})}</script>`, ...L.map(f => link(nova(f))), `<script type="module" src="${nova(vstup)}"></script>`, PO].join('\n');
}
function stranka(s) {      // celá stránka tak, ako má byť
  const t = readFileSync(path.join(ROOT, s[0]), 'utf8'), stare = vStranke(s), z = zoznam(s), n = stare ? t.replace(stare, () => z) : t.replace('<script type="module"', () => z + '\n<script type="module"'), mapa = z.match(/<script type="importmap">(.*)<\/script>/);
  return mapa ? n.replace(/script-src 'self'[^;]*;/, `script-src 'self' 'sha256-${odtlacok(mapa[1], 'sha256', 'base64')}';`) : n;
}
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
const vStranke = ([str]) => { const t = readFileSync(path.join(ROOT, str), 'utf8'), i = t.indexOf(OD), j = t.indexOf(PO); return i > 0 ? t.slice(i, j + PO.length) : ''; };
const chybaju = () => [...readFileSync(PR, 'utf8').matchAll(/^  '([^']+)': '([^']+)'/gm)].flatMap(([, k, L]) => L.split(' ').map(f => path.join('app', k, f + '.js'))).filter(f => !existsSync(path.join(ROOT, f)));
export const potrebuje = subory;      // všetky súbory, ktoré modul potrebuje hneď (kontrola.mjs)
export const sediPredcitanie = () => STRANKY.every(s => readFileSync(path.join(ROOT, s[0]), 'utf8') === stranka(s)) && existsSync(PR) && readFileSync(PR, 'utf8') === prostredie() && !chybaju().length || 'zoznam predčítania nesedí – spusti node tools/predcitanie.mjs';
if (process.argv[1] && path.resolve(process.argv[1]) === path.join(ROOT, 'tools/predcitanie.mjs')) {
  if (process.argv.includes('--kontrola')) { const s = sediPredcitanie(); console.log(s === true ? 'predčítanie sedí' : s); process.exit(s === true ? 0 : 1); }
  if (!existsSync(PR)) writeFileSync(PR, ''); writeFileSync(PR, prostredie());
  for (const s of STRANKY) { writeFileSync(path.join(ROOT, s[0]), stranka(s)); console.log(s[0], subory(s[1]).length); }
  console.log('prostredie', prostredie().split(/[ \n]/).length);
}
