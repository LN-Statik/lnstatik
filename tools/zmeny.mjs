// Denník zmien: pred každým nasadením zapíše do ZMENY.md, čo sa mení a čoho sa to môže dotknúť.
// node tools/zmeny.mjs "čo a prečo (slová používateľa)"
// Keď sa niečo pokazí, najprv sa pozrieť sem: posledné záznamy = podozriví, „dotýka sa“ = kde hľadať.
import {readFileSync, writeFileSync, existsSync} from 'fs'; import {execSync} from 'child_process'; import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), Z = path.join(ROOT, 'ZMENY.md'), MAX = 60;
const msg = process.argv.slice(2).join(' ').trim(); if (!msg) { console.error('Chýba popis zmeny.'); process.exit(1); }
const out = execSync('node tools/vplyv.mjs', {cwd: ROOT}).toString();
const blocks = out.split('\n■ ').slice(1).map(b => { const L = b.split('\n'), f = L[0].trim(), dot = L.filter(l => l.startsWith('  ↳ ')).map(l => l.slice(4).split(':')[0]); return `- \`${f}\`` + (dot.length ? ` → dotýka sa: ${dot.join(', ')}` : ''); });
const ts = new Date().toLocaleString('sv-SE', {timeZone: 'Europe/Bratislava'}).slice(0, 16);
const head = '# ZMENY – denník (posledné hore, najviac ' + MAX + ')\nKeď niečo prestane fungovať: 1) pozri posledné záznamy, 2) „dotýka sa“ ukazuje, kde hľadať, 3) `git log -p -- <súbor>` ukáže presný kód.\n';
const old = existsSync(Z) ? readFileSync(Z, 'utf8').split('\n## ').slice(1).map(x => '## ' + x.trim()) : [];
const ent = `## ${ts} – ${msg}\n${blocks.join('\n') || '- (len dokumenty)'}`;
writeFileSync(Z, head + '\n' + [ent, ...old].slice(0, MAX).join('\n\n') + '\n'); console.log(ent);
// verzia programu (ukazuje ju Správca projektu): deň nasadenia + poradie v ten deň, napr. 2026.12.21-3
{ const V = path.join(ROOT, 'app/verzia.js'), den = ts.slice(0, 10).replace(/-/g, '.'), stara = existsSync(V) ? (/'(\d{4}\.\d\d\.\d\d)-(\d+)'/.exec(readFileSync(V, 'utf8')) || []) : [];
  const n = stara[1] === den ? +stara[2] + 1 : 1;
  writeFileSync(V, `// Verzia programu – zapisuje ju tools/zmeny.mjs pri každom nasadení (needitovať ručne).\nexport const VERZIA = '${den}-${n}';\n`); }
