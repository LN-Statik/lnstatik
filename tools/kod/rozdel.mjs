// node tools/kod/rozdel.mjs <súbor> <nový súbor> a-b [a-b …] "hlavička nového súboru"
// Presunie riadky a..b (celé príkazy na najvyššej úrovni) do nového súboru a sám doplní importy / exporty v oboch súboroch aj v ostatných súboroch.
// Hlási POZOR, keď sa do presunutej premennej zapisuje z iného súboru (treba setter – napr. setV3, setKind, spBaseline).
// Po behu: node tools/kod/mrtvy.mjs, node tools/kod/kontrola.mjs, build, test. Dynamické importy (import('…')) treba upraviť ručne.
import {readFileSync, writeFileSync, existsSync} from 'fs'; import path from 'path'; import {eslint, parse as parseS, SRC as ROOTS} from './spolocne.mjs';
const [SRC, NEW, ...rest] = process.argv.slice(2); const head = rest.pop(); const R = rest.map(r => r.split('-').map(Number));
const ROOT = ROOTS;
const es = eslint();
const parse = parseS;
const imports = s => { const m = {}; for (const n of parse(s).body) if (n.type === 'ImportDeclaration') for (const sp of n.specifiers) m[sp.local.name] = {src: n.source.value, imported: sp.imported ? sp.imported.name : sp.type === 'ImportDefaultSpecifier' ? 'default' : '*'}; return m; };
const tops = s => { const m = {}; for (const n of parse(s).body) { const d = n.type === 'ExportNamedDeclaration' ? n.declaration : n; if (!d) continue; const ex = n.type === 'ExportNamedDeclaration'; if (d.type === 'FunctionDeclaration' || d.type === 'ClassDeclaration') m[d.id.name] = {ex, start: n.start, kind: d.type}; if (d.type === 'VariableDeclaration') d.declarations.forEach(x => { if (x.id.type === 'Identifier') m[x.id.name] = {ex, start: n.start, kind: d.kind}; }); } return m; };
const addExport = (s, names) => { const T = tops(s), starts = [...new Set(names.map(n => { if (!T[n]) throw new Error('nie je top-level: ' + n); return T[n].ex ? null : T[n].start; }).filter(x => x != null))].sort((a, b) => b - a); for (const st of starts) s = s.slice(0, st) + 'export ' + s.slice(st); return s; };
const addImport = (s, names, spec) => { if (!names.length) return s; const ast = parse(s); const ex = ast.body.find(n => n.type === 'ImportDeclaration' && n.source.value === spec && n.specifiers.every(x => x.type === 'ImportSpecifier'));
  if (ex) { const have = new Set(ex.specifiers.map(x => x.local.name)), add = names.filter(n => !have.has(n)); if (!add.length) return s; const last = ex.specifiers[ex.specifiers.length - 1]; return s.slice(0, last.end) + ', ' + add.join(', ') + s.slice(last.end); }
  const lastImp = ast.body.filter(n => n.type === 'ImportDeclaration').pop(); const at = lastImp ? lastImp.end : 0; return s.slice(0, at) + (at ? '\n' : '') + `import {${names.join(', ')}} from '${spec}';` + (at ? '' : '\n') + s.slice(at); };
const rel = (from, to) => { let r = path.relative(path.dirname(from), to); if (!r.startsWith('.')) r = './' + r; return r; };
const undef = async (f, s) => { const [r] = await es.lintText(s, {filePath: f}); const bad = r.messages.filter(m => m.ruleId === 'no-import-assign' || m.fatal); if (bad.length) console.log('POZOR', f, bad.map(m => m.line + ' ' + m.message).join(' | ')); return [...new Set(r.messages.filter(m => m.ruleId === 'no-undef').map(m => m.message.match(/'(.+?)'/)[1]))]; };
let src = readFileSync(SRC, 'utf8'); const L = src.split('\n'); const moved = [], keep = [];
L.forEach((l, i) => (R.some(([a, b]) => i + 1 >= a && i + 1 <= b) ? moved : keep).push(l));
const IM = imports(src);
let nw0 = existsSync(NEW) ? readFileSync(NEW, 'utf8') + '\n' : head + '\n'; { const mt = Object.keys(tops(moved.join('\n').replace(/^export /gm, ''))); const ast = parse(nw0);
  for (const n of ast.body.filter(n => n.type === 'ImportDeclaration').reverse()) { const st = n.specifiers.filter(x => !mt.includes(x.local.name)); if (st.length === n.specifiers.length) continue; const txt = sp => sp.imported.name === sp.local.name ? sp.local.name : `${sp.imported.name} as ${sp.local.name}`;
    nw0 = nw0.slice(0, n.start) + (st.length ? `import {${st.map(txt).join(', ')}} from '${n.source.value}';` : '') + nw0.slice(n.end); } }
let nw = nw0 + moved.join('\n') + '\n'; src = keep.join('\n');
// importy pôvodného súboru ostávajú (nepoužité sa neskôr zmažú); nový súbor: chýbajúce mená
for (let it = 0; it < 4; it++) {
  const uN = await undef(NEW, nw), uS = await undef(SRC, src), TS = tops(src), TN = tops(nw);
  if (!uN.length && !uS.length) break;
  // nový súbor potrebuje
  const bySpec = {}; const fromSrc = [];
  for (const n of uN) { if (IM[n]) { const sp = IM[n].src.startsWith('.') ? rel(NEW, path.resolve(path.dirname(SRC), IM[n].src)) : IM[n].src; if (IM[n].imported === '*' || IM[n].imported === 'default') { if (!nw.includes(`from '${sp}'`) || IM[n].imported === '*') nw = (IM[n].imported === '*' ? `import * as ${n} from '${sp}';\n` : `import ${n} from '${sp}';\n`) + nw; continue; } (bySpec[sp] = bySpec[sp] || []).push(IM[n].imported === n ? n : `${IM[n].imported} as ${n}`); } else if (TS[n]) fromSrc.push(n); else console.log('neznáme v novom:', n); }
  for (const [sp, ns] of Object.entries(bySpec)) nw = addImport(nw, ns, sp);
  if (fromSrc.length) { src = addExport(src, fromSrc); nw = addImport(nw, fromSrc, rel(NEW, SRC)); }
  const fromNew = uS.filter(n => TN[n]); uS.filter(n => !TN[n]).forEach(n => console.log('neznáme v pôvodnom:', n));
  if (fromNew.length) { nw = addExport(nw, fromNew); src = addImport(src, fromNew, rel(SRC, NEW)); }
}
writeFileSync(SRC, src); writeFileSync(NEW, nw);
// ostatné súbory: importy mien, ktoré sa presunuli
const TN = tops(nw), ALL = (await import('child_process')).execSync(`find ${ROOT} -name '*.js'`).toString().trim().split('\n');
for (const f of ALL) { if (f === path.resolve(NEW)) continue; let s = readFileSync(f, 'utf8'); const ast = parse(s); let ch = false;
  for (const n of ast.body.filter(n => n.type === 'ImportDeclaration').reverse()) { if (!n.source.value.startsWith('.') || path.resolve(path.dirname(f), n.source.value) !== path.resolve(SRC)) continue;
    const mv = n.specifiers.filter(x => x.type === 'ImportSpecifier' && TN[x.imported.name] && !tops(src)[x.imported.name]); if (!mv.length) continue;
    const stay = n.specifiers.filter(x => !mv.includes(x)); const txt = sp => sp.imported.name === sp.local.name ? sp.local.name : `${sp.imported.name} as ${sp.local.name}`;
    const rep = (stay.length ? `import {${stay.map(txt).join(', ')}} from '${n.source.value}';\n` : '') + `import {${mv.map(txt).join(', ')}} from '${rel(f, NEW)}';`;
    s = s.slice(0, n.start) + rep + s.slice(n.end); ch = true; }
  // dynamické importy ostávajú cez pôvodný súbor – nahlásiť
  if (s.includes("import('" + rel(f, SRC) + "')")) console.log('POZOR dynamický import pôvodného súboru v', path.relative(ROOT, f), '– skontroluj mená');
  if (ch) { writeFileSync(f, s); console.log('importy upravené:', path.relative(ROOT, f)); } }
console.log('hotovo', path.relative(ROOT, NEW), (nw.length / 1024).toFixed(0) + ' kB, pôvodný', (src.length / 1024).toFixed(0) + ' kB');
