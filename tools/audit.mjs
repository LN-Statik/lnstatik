// AUDIT – hľadá zdvojenia, mŕtvy a zastaraný kód, ladiace zvyšky. Spustenie: node tools/audit.mjs [--json]
// Výsledok je zoznam PODOZRENÍ – každé treba overiť človekom / zručnosťou lns-oprava, nie mazať naslepo.
import fs from 'fs'; import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIRS = ['vaznik-src/src', 'src'], out = [];
const walk = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]);
const files = DIRS.flatMap(d => fs.existsSync(path.join(ROOT, d)) ? walk(path.join(ROOT, d)) : []);
const js = files.filter(f => /\.(m?js)$/.test(f)), css = files.filter(f => f.endsWith('.css'));
const rel = f => path.relative(ROOT, f), src = Object.fromEntries(js.map(f => [f, fs.readFileSync(f, 'utf8')]));
const add = (typ, kde, co) => out.push({typ, kde, co});
// 1. rovnaké mená funkcií vo viacerých súboroch (možné zdvojenie)
const fn = {}; js.forEach(f => { for (const m of src[f].matchAll(/(?:^|\s)function\s+([A-Za-z_$][\w$]*)\s*\(/g)) (fn[m[1]] = fn[m[1]] || new Set()).add(rel(f)); });
Object.entries(fn).forEach(([n, s]) => { if (s.size > 1 && n.length > 3) add('zdvojenie-funkcie', [...s].join(', '), n); });
// 2. exporty, ktoré nikto neimportuje (vaznik-src)
const all = Object.values(src).join('\n');
js.filter(f => f.includes('vaznik-src')).forEach(f => { for (const m of src[f].matchAll(/export\s+(?:function|const|let)\s+([A-Za-z_$][\w$]*)/g)) { const n = m[1], re = new RegExp('\\b' + n.replace('$', '\\$') + '\\b', 'g'); if ((all.match(re) || []).length <= 1) add('nepouzity-export', rel(f), n); } });
// 3. funkcie definované a nikde nevolané (v rámci súboru aj celku)
js.forEach(f => { for (const m of src[f].matchAll(/(?:^|\s)function\s+([A-Za-z_$][\w$]*)\s*\(/g)) { const n = m[1]; if (n.length < 4) continue; const c = (all.match(new RegExp('\\b' + n.replace('$', '\\$') + '\\b', 'g')) || []).length; if (c <= 1) add('mrtva-funkcia', rel(f), n); } });
// 4. nedosiahnuteľný kód: return …; return na tom istom riadku / hneď za sebou
js.forEach(f => src[f].split('\n').forEach((l, i, L) => { const t = l.trim(), nx = (L[i + 1] || '').trim(); if (/^return\b[^;]*;\s*$/.test(t) && /^return\b/.test(nx)) add('nedosiahnutelny-kod', rel(f) + ':' + (i + 2), nx.slice(0, 80)); if (/;\s*return\b[^;{}]*;\s*return\b/.test(t)) add('nedosiahnutelny-kod', rel(f) + ':' + (i + 1), t.slice(0, 80)); }));
// 5. ladiace zvyšky
js.forEach(f => src[f].split('\n').forEach((l, i) => { if (/console\.log\(|debugger;/.test(l)) add('ladiaci-zvysok', rel(f) + ':' + (i + 1), l.trim().slice(0, 80)); if (/\b(TODO|FIXME|XXX|HACK)\b/.test(l)) add('todo', rel(f) + ':' + (i + 1), l.trim().slice(0, 80)); }));
// 6. CSS: ten istý selektor definovaný viackrát (neskoršie prepisuje skoršie – zastarané bloky)
css.forEach(f => { const t = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), seen = {}; for (const m of t.matchAll(/([^{}@]+)\{[^{}]*\}/g)) m[1].split(',').map(s => s.trim()).filter(Boolean).forEach(s => { seen[s] = (seen[s] || 0) + 1; }); Object.entries(seen).forEach(([s, n]) => { if (n > 2) add('css-viackrat', rel(f), `${s} ×${n}`); }); });
// 7. veľmi dlhé súbory (ťažká údržba)
js.forEach(f => { const n = src[f].split('\n').length; if (n > 3000) add('dlhy-subor', rel(f), n + ' riadkov'); });
if (process.argv.includes('--json')) console.log(JSON.stringify(out, null, 1));
else { const by = {}; out.forEach(o => (by[o.typ] = by[o.typ] || []).push(o)); Object.entries(by).forEach(([t, L]) => { console.log(`\n## ${t} (${L.length})`); L.slice(0, 40).forEach(o => console.log(`- ${o.kde}: ${o.co}`)); if (L.length > 40) console.log(`- … a ďalších ${L.length - 40}`); }); console.log(`\nSpolu podozrení: ${out.length}`); }
