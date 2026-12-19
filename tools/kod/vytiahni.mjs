// node tools/kod/vytiahni.mjs <súbor> <funkcia> a b <nový súbor> <nová funkcia> "hlavička" – riadky a..b z vnútra veľkej funkcie (uzáveru) do továrne v novom súbore.
// Spoločné premenné idú cez objekty _sv (dnu) a _st (von) s getter/setter, takže sa správanie nemení. Potom: node tools/kod/importy.mjs <súbor> <nový súbor>, mrtvy, kontrola, build, test.
import {readFileSync, writeFileSync} from 'fs'; import {createRequire} from 'module'; import path from 'path';
const req = createRequire(new URL('../../vaznik-src/package.json', import.meta.url).pathname); const acorn = req('acorn'), walk = req('acorn-walk'); const {analyze} = req('eslint-scope');
const [F, FN, a, b, NEW, NEWFN, HEAD] = process.argv.slice(2);
let s = readFileSync(F, 'utf8'); const ast = acorn.parse(s, {ecmaVersion: 'latest', sourceType: 'module', locations: true, ranges: true}); const sm = analyze(ast, {ecmaVersion: 2022, sourceType: 'module'});
const top = ast.body.map(n => n.declaration || n).find(d => d.type === 'FunctionDeclaration' && d.id && d.id.name === FN); const fsc = sm.acquire(top);
const inR = n => n.loc.start.line >= +a && n.loc.end.line <= +b; const stIn = top.body.body.filter(inR), stOut = top.body.body.filter(n => !inR(n));
const RI = stIn.map(n => n.range), RO = stOut.map(n => n.range); const within = (r, R) => R.some(([x, y]) => r[0] >= x && r[1] <= y);
const defIn = new Set(), defOut = new Set(); fsc.variables.forEach(v => { const d = v.defs[0]; if (!d) return; (within(d.name.range, RI) ? defIn : defOut).add(v.name); });
const shorthand = new Set(); walk.full(ast, n => { if (n.type === 'Property' && n.shorthand) shorthand.add(n.value.range[0]); });
const edits = [], NI = {}, NO = {};
const visit = sc => { sc.references.forEach(r => { if (!r.resolved || r.resolved.scope !== fsc) return; const id = r.identifier, nm = id.name;
  let obj = null; if (within(id.range, RI) && defOut.has(nm)) { obj = '_sv'; (NI[nm] = NI[nm] || {w: 0}).w += r.isWrite() ? 1 : 0; } else if (within(id.range, RO) && defIn.has(nm)) { obj = '_st'; (NO[nm] = NO[nm] || {w: 0}).w += r.isWrite() ? 1 : 0; }
  if (!obj) return; edits.push([id.range[0], id.range[1], shorthand.has(id.range[0]) ? `${nm}: ${obj}.${nm}` : `${obj}.${nm}`]); }); sc.childScopes.forEach(visit); };
visit(fsc);
// premenné z ŠTATIKY zapisované zvonku: v továrni potrebujú setter; premenné zvonku zapisované v továrni: setter v _sv
const firstIn = Math.min(...RI.map(r => r[0])), lastIn = Math.max(...RI.map(r => r[1]));
// aplikuj úpravy v rozsahu (pre nový súbor) a mimo (pre pôvodný)
const apply = (txt, off, E) => { E.sort((x, y) => y[0] - x[0]); for (const [x, y, t] of E) txt = txt.slice(0, x - off) + t + txt.slice(y - off); return txt; };
const lineStart = s.lastIndexOf('\n', firstIn) + 1, lineEnd = s.indexOf('\n', lastIn); // celé riadky
const movedTxt = apply(s.slice(lineStart, lineEnd), lineStart, edits.filter(e => e[0] >= lineStart && e[1] <= lineEnd));
const accI = Object.keys(NI).map(nm => `get ${nm}() { return ${nm}; }` + (NI[nm].w ? `, set ${nm}(v) { ${nm} = v; }` : '')).join(', ');
const accO = Object.keys(NO).map(nm => `get ${nm}() { return ${nm}; }` + (NO[nm].w ? `, set ${nm}(v) { ${nm} = v; }` : '')).join(', ');
const call = `  const _st = ${NEWFN}({${accI}});      /* ${HEAD.split('\n')[0].replace(/^\/\* ?/, '').replace(/\*\/$/, '').trim()} → ${path.basename(NEW)} */`;
let out = s.slice(0, lineStart) + call + s.slice(lineEnd);
out = apply(out.slice(0, lineStart), 0, edits.filter(e => e[1] <= lineStart)) + out.slice(lineStart, lineStart + call.length) + apply(out.slice(lineStart + call.length), lineStart + call.length, edits.filter(e => e[0] >= lineEnd).map(([x, y, t]) => [x - lineEnd + lineStart + call.length, y - lineEnd + lineStart + call.length, t]));
writeFileSync(F, out);
writeFileSync(NEW, HEAD + `\nexport function ${NEWFN}(_sv) {\n${movedTxt}\n  return {${accO}};\n}\n`);
console.log('dnu', Object.keys(NI).join(' '), '\nvon', Object.keys(NO).join(' '));
