// node tools/kod/importy.mjs <pôvodný súbor> <nový súbor> – doplní do nového súboru importy podľa nedefinovaných mien (z importov alebo najvyššej úrovne pôvodného).
import {readFileSync, writeFileSync} from 'fs'; import path from 'path'; import {createRequire} from 'module';
const req = createRequire(new URL('../../vaznik-src/package.json', import.meta.url).pathname); const acorn = req('acorn'); const {ESLint} = req('eslint');
const [SRC, NEW] = process.argv.slice(2).map(p => path.resolve(p));
const es = new ESLint({cwd: new URL('../../vaznik-src/src', import.meta.url).pathname, overrideConfigFile: new URL('./eslint.config.mjs', import.meta.url).pathname});
const parse = s => acorn.parse(s, {ecmaVersion: 'latest', sourceType: 'module'}); let src = readFileSync(SRC, 'utf8'), nw = readFileSync(NEW, 'utf8');
const [r] = await es.lintText(nw, {filePath: NEW}); const und = [...new Set(r.messages.filter(m => m.ruleId === 'no-undef').map(m => m.message.match(/'(.+?)'/)[1]))]; if (r.messages.some(m => m.fatal)) { console.log(r.messages.filter(m => m.fatal)); process.exit(1); }
const IM = {}; for (const n of parse(src).body) if (n.type === 'ImportDeclaration') n.specifiers.forEach(sp => IM[sp.local.name] = {src: n.source.value, imp: sp.imported ? sp.imported.name : sp.type === 'ImportNamespaceSpecifier' ? '*' : 'default'});
const TOP = {}; for (const n of parse(src).body) { const d = n.type === 'ExportNamedDeclaration' ? n.declaration : n; if (!d) continue; const ex = n.type === 'ExportNamedDeclaration'; if (d.id) TOP[d.id.name] = {ex, st: n.start}; if (d.declarations) d.declarations.forEach(x => x.id.name && (TOP[x.id.name] = {ex, st: n.start})); }
const rel = (from, to) => { let x = path.relative(path.dirname(from), to); return x.startsWith('.') ? x : './' + x; };
const by = {}, lines = [], exp = new Set();
for (const nm of und) { if (IM[nm]) { const sp = IM[nm].src.startsWith('.') ? rel(NEW, path.resolve(path.dirname(SRC), IM[nm].src)) : IM[nm].src; if (IM[nm].imp === '*') lines.push(`import * as ${nm} from '${sp}';`); else if (IM[nm].imp === 'default') lines.push(`import ${nm} from '${sp}';`); else (by[sp] = by[sp] || []).push(IM[nm].imp === nm ? nm : `${IM[nm].imp} as ${nm}`); }
  else if (TOP[nm]) { (by[rel(NEW, SRC)] = by[rel(NEW, SRC)] || []).push(nm); if (!TOP[nm].ex) exp.add(TOP[nm].st); } else console.log('NEZNÁME', nm); }
Object.entries(by).forEach(([sp, ns]) => lines.push(`import {${ns.join(', ')}} from '${sp}';`));
const hEnd = nw.indexOf('*/') + 2; nw = nw.slice(0, hEnd) + '\n' + lines.join('\n') + nw.slice(hEnd); writeFileSync(NEW, nw);
[...exp].sort((x, y) => y - x).forEach(st => { src = src.slice(0, st) + 'export ' + src.slice(st); }); writeFileSync(SRC, src); console.log('importy', lines.length, 'nové exporty v pôvodnom', exp.size);
