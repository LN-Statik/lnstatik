// Kontrola mien: node tools/mena.mjs  (musí skončiť „MENÁ: 0 chýb“) – meno, ktoré nikto nevytvoril (zabudnutý import), import, ktorý v cieli nie je, a mená, ktoré nikto nepoužíva (zbytky po úpravách).
// Používa prekladač typescript z api/node_modules (len na kontrolu, do appky nejde); typy sa neposudzujú, len mená.
import path from 'path'; import {readdirSync, statSync} from 'fs'; import {createRequire} from 'module';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), ts = createRequire(path.join(ROOT, 'api/package.json'))('typescript');
const subory = d => readdirSync(d).flatMap(n => { const p = path.join(d, n); return statSync(p).isDirectory() ? (n === 'vendor' ? [] : subory(p)) : p.endsWith('.js') ? [p] : []; });
const MENA = new Set([2304, 2552, 2305, 2307, 2614, 2300, 2451, 18004, 6133, 6192, 6196]);
const P = ts.createProgram(subory(path.join(ROOT, 'app')), {allowJs: true, checkJs: true, noEmit: true, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, lib: ['lib.esnext.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'], noUnusedLocals: true, skipLibCheck: true, types: []});
const D = ts.getPreEmitDiagnostics(P).filter(d => MENA.has(d.code) && d.file && !d.file.fileName.includes('/vendor/'));
for (const d of D) { const {line} = d.file.getLineAndCharacterOfPosition(d.start); console.log('✗', path.relative(ROOT, d.file.fileName) + ':' + (line + 1), ts.flattenDiagnosticMessageText(d.messageText, ' ')); }
console.log(`MENÁ: ${D.length} chýb`); process.exit(D.length ? 1 : 0);
