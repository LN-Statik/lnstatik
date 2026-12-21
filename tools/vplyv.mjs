// Vplyv zmeny: čo všetko môže zmena ovplyvniť a kde hľadať chybu.
// node tools/vplyv.mjs [git-rozsah | súbory…]   (bez parametra = zmeny od posledného nasadenia, t. j. pracovná kópia proti HEAD)
// Pre každý zmenený súbor vypíše: kto ho importuje (priamo aj nepriamo) a ktoré iné súbory siahajú na tie isté prvky stránky (CSS triedy v querySelector / classList / ws.css).
import {readFileSync, readdirSync, statSync, existsSync} from 'fs'; import {execSync} from 'child_process'; import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), SRC = ROOT, KDE = ['app', 'api/src'];
const walk = d => readdirSync(d).flatMap(n => { const p = path.join(d, n); return statSync(p).isDirectory() ? walk(p) : /\.(js|css)$/.test(n) ? [p] : []; });
const F = KDE.flatMap(k => walk(path.join(ROOT, k))).filter(f => !f.includes('/vendor/')), rel = p => path.relative(SRC, p), T = Object.fromEntries(F.map(f => [rel(f), readFileSync(f, 'utf8')]));
const imp = {}; for (const [f, t] of Object.entries(T)) { if (!f.endsWith('.js')) continue; for (const m of t.matchAll(/(?:from\s*|import\()\s*['"](\.[^'"]+)['"]/g)) { const g = path.normalize(path.join(path.dirname(f), m[1])); (imp[g] = imp[g] || new Set()).add(f); } }
const users = f => { const out = new Set(), q = [f]; while (q.length) { const x = q.shift(); for (const u of imp[x] || []) if (!out.has(u)) { out.add(u); q.push(u); } } return [...out]; };
const cls = t => new Set([...t.matchAll(/['"`][^'"`]*?\.((?:pr|ram|pj|ns|ok|tl)-[a-z0-9-]+)/g)].map(m => m[1]).concat([...t.matchAll(/(?:class(?:Name)?\s*=|trieda:)\s*['"`]([^'"`]+)['"`]/g)].flatMap(m => m[1].split(/\s+/)).filter(c => /^(pr|ram|pj|ns|ok|tl)-/.test(c))));
let arg = process.argv.slice(2), files;
const diff = r => execSync('git diff --name-only ' + r, {cwd: ROOT}).toString().split('\n').filter(x => KDE.some(k => x.startsWith(k + '/')));
if (!arg.length) files = [...new Set([...diff('HEAD'), ...diff('--cached')])]; else if (arg.length === 1 && /\.\.|^[0-9a-f]{6,}$|~/.test(arg[0])) files = diff(arg[0]); else files = arg.map(a => rel(path.resolve(a)));
if (!files.length) { console.log('Žiadne zmenené súbory.'); process.exit(0); }
const changedLines = f => { try { return execSync(`git diff -U0 ${arg.length === 1 && /\.\.|~/.test(arg[0]) ? arg[0] : 'HEAD'} -- ${f}`, {cwd: ROOT}).toString().split('\n').filter(l => /^[+-][^+-]/.test(l)).join('\n'); } catch (e) { return ''; } };
for (const f of files) { if (!T[f]) { console.log(`\n■ ${f}${existsSync(path.join(ROOT, f)) ? "" : " (zmazaný)"}`); continue; }
  const u = users(f), C = cls(changedLines(f)), other = {};
  for (const c of C) for (const [g, t] of Object.entries(T)) if (g !== f && t.includes(c)) (other[g] = other[g] || new Set()).add(c);
  console.log(`\n■ ${f}`); console.log('  importujú ho: ' + (u.length ? u.join(', ') : '—'));
  console.log('  zmenené prvky stránky: ' + (C.size ? [...C].join(' ') : '—'));
  for (const [g, s] of Object.entries(other)) console.log(`  ↳ ${g}: ${[...s].join(' ')}`); }
