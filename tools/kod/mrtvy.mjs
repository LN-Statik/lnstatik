// node tools/kod/mrtvy.mjs – zmaže nepoužité deklarácie (funkcie, konštanty, importy), opakovane, kým nejaké sú.
// Bezpečné: len deklarácie bez vedľajších účinkov (funkcia, šípka, literál, new Map/Set). Premenná, do ktorej sa ešte zapisuje, ostane.
// Po behu: node tools/kod/kontrola.mjs (musí byť 0 chýb), build, test.
import {readFileSync, writeFileSync} from 'fs'; import path from 'path'; import {lintAll, parse, walk, SRC} from './spolocne.mjs';
const pure = n => !n || ['ArrowFunctionExpression', 'FunctionExpression', 'Literal', 'Identifier'].includes(n.type) || (n.type === 'TemplateLiteral' && !n.expressions.length) ||
  (n.type === 'ObjectExpression' && n.properties.every(p => p.type === 'Property' && pure(p.value))) || (n.type === 'ArrayExpression' && n.elements.every(e => e && pure(e))) ||
  (n.type === 'NewExpression' && ['Map', 'Set', 'WeakMap'].includes(n.callee.name) && !n.arguments.length) || (n.type === 'UnaryExpression' && pure(n.argument)) ||
  (n.type === 'BinaryExpression' && pure(n.left) && pure(n.right)) || (n.type === 'MemberExpression' && !n.computed && pure(n.object));
const assigned = (ast, name) => { let a = false; walk.simple(ast, {AssignmentExpression(n) { if (n.left.type === 'Identifier' && n.left.name === name) a = true; }, UpdateExpression(n) { if (n.argument.type === 'Identifier' && n.argument.name === name) a = true; }}); return a; };
let spolu = 0;
for (let kolo = 0; kolo < 8; kolo++) { let n = 0;
  for (const f of await lintAll()) { const M = f.messages.filter(m => m.ruleId === 'no-unused-vars'); if (!M.length) continue;
    const src = readFileSync(f.filePath, 'utf8'), ast = parse(src), want = new Set(M.map(m => m.line + ':' + m.column)), cut = [];
    const at = id => want.has(id.loc.start.line + ':' + (id.loc.start.column + 1));
    walk.fullAncestor(ast, (nd, st, anc) => { const par = anc[anc.length - 2];
      if (nd.type === 'FunctionDeclaration' && nd.id && at(nd.id)) cut.push(par && par.type === 'ExportNamedDeclaration' ? [par.start, par.end] : [nd.start, nd.end]);
      if (nd.type === 'VariableDeclaration' && !(par && /^For/.test(par.type))) { const D = nd.declarations, dead = D.filter(d => d.id.type === 'Identifier' && at(d.id) && pure(d.init) && !assigned(ast, d.id.name)); if (!dead.length) return;
        if (dead.length === D.length) cut.push(par && par.type === 'ExportNamedDeclaration' ? [par.start, par.end] : [nd.start, nd.end]);
        else dead.forEach(d => { const i = D.indexOf(d); cut.push(i < D.length - 1 ? [d.start, D[i + 1].start] : [D[i - 1].end, d.end]); }); }
      if (nd.type === 'ImportDeclaration') { const S = nd.specifiers, dead = S.filter(s => at(s.local)); if (!dead.length) return;
        if (dead.length === S.length) cut.push([nd.start, nd.end]); else dead.forEach(s => { const i = S.indexOf(s); cut.push(i < S.length - 1 ? [s.start, S[i + 1].start] : [S[i - 1].end, s.end]); }); } });
    if (!cut.length) continue; cut.sort((a, b) => b[0] - a[0]); let s = src, last = Infinity;
    for (const [a, b] of cut) { if (b > last) continue; s = s.slice(0, a) + s.slice(b); last = a; n++; }
    writeFileSync(f.filePath, s); console.log(path.relative(SRC, f.filePath), cut.length); }
  spolu += n; if (!n) break; }
console.log('zmazaných deklarácií:', spolu);
