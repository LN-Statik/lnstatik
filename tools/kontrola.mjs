// Kontrola pred každým nasadením: node tools/kontrola.mjs  (musí skončiť „KONTROLA: 0 chýb“)
// Stráži hranice jadra prihlásenia a bezpečnostné zásady – aby nový kód nemohol potichu siahnuť tam, kam nemá.
import {readFileSync, readdirSync, statSync} from 'fs'; import path from 'path'; import {execFileSync} from 'child_process'; import {sediPredcitanie, potrebuje} from './predcitanie.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const walk = d => readdirSync(d).flatMap(n => { const p = path.join(d, n); return statSync(p).isDirectory() ? (n === 'node_modules' || n === 'vendor' ? [] : walk(p)) : /\.m?js$/.test(n) ? [p] : []; });
const F = [...walk(path.join(ROOT, 'app')), ...walk(path.join(ROOT, 'api/src'))], rel = f => path.relative(ROOT, f);
let chyb = 0; const zle = (f, m) => { chyb++; console.log('✗', rel(f) + ':', m); };

for (const f of F) {
  const t = readFileSync(f, 'utf8'), r = rel(f);
  try { execFileSync(process.execPath, ['--experimental-default-type=module', '--check', f], {stdio: 'pipe'}); } catch (e) { zle(f, 'syntax: ' + String(e.stderr).split('\n').slice(0, 3).join(' ')); }
  // 1. žiadne HTML z reťazca a žiadne spúšťanie textu ako kódu (ochrana pred vložením cudzieho kódu)
  for (const [re, m] of [[/\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|document\.write/, 'HTML z reťazca – použi h() / textContent'], [/\beval\s*\(|new Function\s*\(|setTimeout\s*\(\s*['"`]/, 'spúšťanie textu ako kódu'], [/\b(alert|confirm|prompt)\s*\(/, 'systémový dialóg (alert/confirm/prompt)'], [/localStorage/, 'localStorage – nič citlivé natrvalo do prehliadača (výnimky: meno v app/jadro/obrazovka.js, skratky v app/spolocne/skratky.js, zvyky spojov v app/spoje/zvyky.js)']]) if (re.test(r === 'app/jadro/obrazovka.js' ? t.replace(/localStorage\.(get|set|remove)Item\(MK\b/g, '') : r === 'app/spolocne/skratky.js' ? t.replace(/localStorage\.(get|set)Item\(KS\b/g, '') : r === 'app/spoje/zvyky.js' ? t.replace(/localStorage\.(get|set|remove)Item\(KZ\b/g, '') : t)) zle(f, m);      /* výnimky: zapamätané meno (kľúč MK), voľby skratiek (kľúč KS), zvyky spojov (kľúč KZ) */
  // 2. token relácie pozná len app/jadro/api.js
  if (/lns_relacia|Authorization/.test(t) && r.startsWith('app/') && r !== 'app/jadro/api.js') zle(f, 'token relácie mimo app/jadro/api.js');
  // 3. obrazovky z jadra smú použiť len volaj() (nie prihlasovanie, kľúč zariadenia, token)
  if (r.startsWith('app/obrazovky/')) for (const m of t.matchAll(/import\s*\{([^}]*)\}\s*from\s*['"]\.\.\/jadro\/([^'"]+)['"]/g)) if (m[2] !== 'api.js' || m[1].split(',').map(s => s.trim()).some(x => x !== 'volaj')) zle(f, 'obrazovka siaha do jadra: ' + m[0]);
  // 4. na serveri: databázu prihlásenia (env.JADRO) používa len api/src/jadro/, databázu projektov (env.DATA) jadro nepoužíva
  if (/env\.JADRO\b/.test(t) && r.startsWith('api/src/') && !r.startsWith('api/src/jadro/')) zle(f, 'databáza prihlásenia mimo jadra');
  if (/env\.DATA\b/.test(t) && r.startsWith('api/src/jadro/')) zle(f, 'jadro siaha do databázy projektov');
  // 5. žiadne ladiace zvyšky
  if (/console\.log\(|debugger;/.test(t) && r.startsWith('app/')) zle(f, 'ladiaci zvyšok (console.log / debugger)');
}
// 7. test/ = nové prostredie bez prihlásenia (25. 12.): len vstupná stránka, ktorá nikam nič nepošle; jej kód nesiaha na prihlásenie, projekty ani server a appka na ňu neodkazuje
{ const str = path.join(ROOT, 'test/index.html'), t = readFileSync(str, 'utf8');
  if (!/Content-Security-Policy" content="default-src 'none'; script-src 'self' 'sha256-[A-Za-z0-9+/=]{44}';[^"]*connect-src 'none'/.test(t)) zle(str, 'chýba prísna CSP bez spojenia so serverom');
  if (/<script(?! type="importmap">)(?![^>]*\bsrc=)/.test(t)) zle(str, 'vložený skript (len súbory a mapa adries)');
  for (const f of potrebuje('app/priestor/priestor.js')) if (/^app\/(jadro|projekt|obrazovky)\//.test(f)) zle(str, 'nové prostredie bez prihlásenia siaha na ' + f);
  for (const f of [...F, path.join(ROOT, 'index.html')]) if (/['"`(]\.?\.?\/?test\//.test(readFileSync(f, 'utf8'))) zle(f, 'appka odkazuje na skúšobnú stránku test/'); }
// 14. štýl priamo v prvku ochrana stránky nepustí (26. 12.: veľkosť čísla v kruhu by sa na webe nepoužila) – nastavuje sa cez prvok.style
{ for (const f of F) if (rel(f).startsWith('app/') && /[{,]\s*style:\s|setAttribute\(\s*['"]style['"]/.test(readFileSync(f, 'utf8'))) zle(f, 'štýl v atribúte prvku – ochrana stránky ho zahodí, použi prvok.style'); }
// 15. farby a rozmery zo štýlov: čo sa používa, je aj zadané (26. 12.: po prerobení vzhľadu ostala v prepínači farba, ktorá už nebola – prehliadač to nepovie, len ju vynechá)
{ const css = d => readdirSync(d).flatMap(n => { const p = path.join(d, n); return statSync(p).isDirectory() ? (n === 'vendor' ? [] : css(p)) : n.endsWith('.css') ? [readFileSync(p, 'utf8')] : []; }), C = css(path.join(ROOT, 'app')).join(''), J = F.filter(f => rel(f).startsWith('app/')).map(f => readFileSync(f, 'utf8')).join(''), najdi = (t, re) => [...t.matchAll(re)].map(m => m[1]);
  const zadane = new Set([...najdi(C, /(--[\w-]+)\s*:/g), ...najdi(J, /setProperty\('(--[\w-]+)'/g)]); for (const v of new Set(najdi(C + J, /var\((--[\w-]+)/g))) if (!zadane.has(v)) { chyb++; console.log('✗ štýly: ' + v + ' sa používa, ale nikde nie je zadané'); } }
// 16. veľkosť ani hrúbku ikony nedáva štýl – zmenšený alebo zväčšený obrázok je rozmazaný (26. 12. používateľ: „musí to byť s vysokým rozlíšením“); zadáva sa v obal/ikony.js a na body ju položí spolocne/ostre.js
{ const css = d => readdirSync(d).flatMap(n => { const p = path.join(d, n); return statSync(p).isDirectory() ? (n === 'vendor' ? [] : css(p)) : n.endsWith('.css') ? [p] : []; });
  for (const c of css(path.join(ROOT, 'app'))) for (const m of readFileSync(c, 'utf8').matchAll(/([^{}]*\.(?:ni|zn)\b[^{}]*)\{([^}]*)\}/g)) if (/(^|;)\s*(width|height|stroke-width|zoom|scale)\s*:/.test(m[2])) zle(c, 'veľkosť ikony v štýle: ' + m[1].trim().slice(-60)); }
// 6. stránka: prísna ochrana obsahu (CSP) musí ostať
const ix = readFileSync(path.join(ROOT, 'index.html'), 'utf8');
if (!/Content-Security-Policy" content="default-src 'none'; script-src 'self';/.test(ix)) { chyb++; console.log('✗ index.html: chýba prísna CSP'); }
if (/<script(?![^>]*\bsrc=)/.test(ix)) { chyb++; console.log('✗ index.html: vložený skript (len súbory)'); }
// 8. štýly: každá { má svoju } (21. 12.: neuzavreté pravidlo potichu vyradilo všetko pod ním)
{ const styly = d => readdirSync(d).flatMap(n => { const p = path.join(d, n); return statSync(p).isDirectory() ? (n === 'vendor' ? [] : styly(p)) : n.endsWith('.css') ? [p] : []; });
  for (const css of styly(path.join(ROOT, 'app'))) { let d = 0; for (const c of readFileSync(css, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')) { if (c === '{') d++; else if (c === '}' && --d < 0) break; }
    if (d !== 0) zle(css, 'nespárované zátvorky { } – štýly pod chybou sa nepoužijú'); } }
// 9. v texte appky nie sú názvy iných aplikácií a programov (21. 12. používateľ) – stráži reťazce, poznámky v kóde môžu
{ const CUDZIE = /\b(AutoCAD|Pamir|Chrome|Firefox|Safari|Excel|Windows|Microsoft|Google|Authenticator|Cadcon|SCIA|OneDrive|Revit|ArchiCAD|Dietrich)|\b(Edge|Word)\b/i;      // aj skloňované (AutoCADe, Pamiru)
  for (const f of F) { const r = rel(f); if (!r.startsWith('app/') || r.startsWith('app/vendor/')) continue;
    const t = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[\s;{}(),])\/\/.*$/gm, '$1');
    for (const m of t.matchAll(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`[^`]*`/g)) if (CUDZIE.test(m[0])) zle(f, 'názov iného programu v texte appky: ' + m[0].slice(0, 60)); } }
// 10. kód schovaný za poznámkou (21. 12.: štyrikrát som poznámku vložil doprostred riadku a vypol tým zvyšok príkazu – napr. zmazanie nemazalo)
//     poznámka na konci riadku, ktorá sama vyzerá ako príkaz (volanie + priradenie / return / bodka a na konci ; { alebo }) = chyba
{ for (const f of F) { const r = rel(f); if (!/\.(m?js)$/.test(r) || r.startsWith('app/vendor/')) continue;
    readFileSync(f, 'utf8').split('\n').forEach((l, i) => { const m = l.match(/(?<![:"'\\/])\/\/(.*)$/); if (!m) return; const t = m[1];
      if (/[;{}]\s*$/.test(t) && /\w\(.*\)/.test(t) && /(=|return|\.\w)/.test(t)) zle(f, 'riadok ' + (i + 1) + ': za poznámkou je kód (nevykoná sa): ' + t.trim().slice(0, 60)); }); } }
// 11. výpočet spojov je know-how, ktoré raz pôjde na server: volá ho len app/spoje/sluzba.js a sám nevie nič o obrazovke
{ const ODKAZ = /(?:from\s*|import\s*\(\s*|import\s+|new URL\(\s*)['"](\.[^'"]+)['"]/g, V = 'app/spoje/vypocet/';
  for (const f of F) { const r = rel(f); if (!r.startsWith('app/')) continue; const vnutri = r.startsWith(V);
    for (const m of readFileSync(f, 'utf8').matchAll(ODKAZ)) { const c = path.posix.normalize(path.posix.join(path.posix.dirname(r), m[1]));
      if (c.startsWith(V) && !vnutri && r !== 'app/spoje/sluzba.js') zle(f, 'výpočet spojov sa volá len cez app/spoje/sluzba.js: ' + m[1]);
      if (vnutri && !c.startsWith(V) && !c.startsWith('app/model/') && c !== 'app/spoje/detaily.js' && c !== 'app/spoje/diely.js') zle(f, 'výpočet spojov siaha mimo modelu a knižnice: ' + m[1]); } } }
// 12. mapa kódu sedí: každý súbor appky je v STRUKTURA.md a nič, čo už neexistuje, v nej neostalo
{ const vsetko = d => readdirSync(d).flatMap(n => { const p = path.join(d, n); return n === 'node_modules' ? [] : statSync(p).isDirectory() ? vsetko(p) : [n]; }), su = new Set(['app', 'api', 'tools', 'test'].flatMap(d => vsetko(path.join(ROOT, d)))), cesta = path.join(ROOT, 'STRUKTURA.md'), mapa = readFileSync(cesta, 'utf8'), slova = new Set(mapa.match(/[\w-]+/g));
  for (const f of F) if (!slova.has(path.basename(f).replace(/\.m?js$/, ''))) zle(f, 'chýba v mape STRUKTURA.md'); for (const n of new Set(mapa.match(/[\w-]+(\.[\w-]+)*\.m?js\b/g))) if (!su.has(n)) zle(cesta, 'v mape je súbor, ktorý už nie je: ' + n); }
// 13. prehliadač si pýta súbory prostredia všetky naraz (rýchle otvorenie)
{ const s = sediPredcitanie(); if (s !== true) { chyb++; console.log('✗', s); } }
console.log(`KONTROLA: ${chyb} chýb (${F.length} súborov)`); process.exit(chyb ? 1 : 0);
