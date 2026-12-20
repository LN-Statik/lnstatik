// Čistenie CSS: presunie do archívu (poznámkový blok, appka ho nečíta) to, čo sa v appke už neuplatní.
//  1) pravidlá, ktorých triedy sa nikde v kóde nevyskytujú (mŕtve selektory),
//  2) vlastnosti prepísané neskorším pravidlom s rovnakým selektorom (rovnaký kontext @media, rovnaká vlastnosť, neskoršia vyhráva).
// Použitie: node tools/kod/css-cistic.mjs [--zapis]   (bez --zapis len vypíše počty)
import fs from 'fs'; import path from 'path'; import postcss from '../../vaznik-src/node_modules/postcss/lib/postcss.js';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), SRC = path.join(ROOT, 'vaznik-src/src');
const CSS = ['ws.css', 'dark.css', 'vaznik.css'], ARCH = path.join(ROOT, 'archiv/css');
const zapis = process.argv.includes('--zapis');
const walk = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const kod = walk(SRC).filter(f => /\.(js|html|mjs)$/.test(f)).concat(walk(path.join(ROOT, 'vaznik')).filter(f => /\.html$/.test(f))).map(f => fs.readFileSync(f, 'utf8')).join('\n');
const zije = new Map(); const tr = c => { if (zije.has(c)) return zije.get(c); const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); let ok = new RegExp('(^|[^\\w-])' + esc(c) + '($|[^\\w-])').test(kod); if (!ok) { const p = c.split('-'); for (let i = p.length - 1; i > 0 && !ok; i--) { const pre = p.slice(0, i).join('-') + '-'; ok = new RegExp(pre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([\'"`]\\s*\\+|\\$\\{)').test(kod); } } zije.set(c, ok); return ok; };
const ziveSel = s => { const t = s.replace(/:(not|has|is|where)\(([^()]|\([^()]*\))*\)/g, '').replace(/::?[a-z-]+(\([^)]*\))?/g, ''); const cl = [...t.matchAll(/\.([A-Za-z_][\w-]*)/g)].map(m => m[1]), id = [...t.matchAll(/#([A-Za-z_][\w-]*)/g)].map(m => m[1]); return cl.every(tr) && id.every(tr); };
const ctx = r => { let p = r.parent, a = []; while (p && p.type !== 'root') { if (p.type === 'atrule') a.push('@' + p.name + ' ' + p.params); p = p.parent; } return a.join('|'); };
const NOVE = /dvh|svh|lvh|color-mix|:has|@supports|-webkit-|-moz-/;
let spolu = {mrtve: 0, prepisane: 0};
for (const f of CSS) {
  const fp = path.join(SRC, f), src = fs.readFileSync(fp, 'utf8'), root = postcss.parse(src), arch = [];
  let mrtve = 0, prep = 0;
  root.walkRules(r => { if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return; const sels = r.selectors, ziv = sels.filter(ziveSel);
    if (!ziv.length) { arch.push('/* mŕtvy selektor */ ' + r.toString()); r.remove(); mrtve++; return; }
    if (ziv.length < sels.length) { arch.push('/* mŕtve časti selektora: ' + sels.filter(s => !ziv.includes(s)).join(', ') + ' */'); r.selectors = ziv; } });
  // prepísané vlastnosti: od konca – pamätá si, čo už neskôr nastavené (selektor + kontext + vlastnosť)
  const later = new Map(), rules = []; root.walkRules(r => rules.push(r));
  for (let i = rules.length - 1; i >= 0; i--) { const r = rules[i], key = ctx(r) + '§' + r.selectors.slice().sort().join(','); const decls = []; r.each(d => { if (d.type === 'decl') decls.push(d); });
    for (let j = decls.length - 1; j >= 0; j--) { const d = decls[j], k = key + '§' + d.prop, l = later.get(k);
      if (l && (l.imp || !d.important) && !NOVE.test(l.val) && !NOVE.test(d.value) && !NOVE.test(d.prop) && !d.prop.startsWith('--')) { arch.push('/* prepísané neskôr */ ' + r.selector + '{' + d.toString() + '}'); d.remove(); prep++; continue; }
      if (!l) later.set(k, {imp: d.important, val: d.value}); else if (d.important && !l.imp) later.set(k, {imp: true, val: d.value}); }
    if (!r.nodes.length) r.remove(); }
  root.walkAtRules(a => { if (a.nodes && !a.nodes.length) a.remove(); });
  console.log(f, 'mŕtve pravidlá', mrtve, 'prepísané vlastnosti', prep, 'veľkosť', src.length, '→', root.toString().length);
  spolu.mrtve += mrtve; spolu.prepisane += prep;
  if (zapis && arch.length) { fs.mkdirSync(ARCH, {recursive: true}); fs.appendFileSync(path.join(ARCH, f + '.txt'), `\n/* ===== ${new Date().toISOString().slice(0, 10)} – vyradené z ${f} ===== */\n` + arch.join('\n') + '\n'); fs.writeFileSync(fp, root.toString()); }
}
console.log('spolu', spolu, zapis ? 'zapísané' : '(len výpis, --zapis zapíše)');
