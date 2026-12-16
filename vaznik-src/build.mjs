// build LNS Väzník → ../vaznik (verzie súborov podľa obsahu, aby prehliadač vždy načítal aktuálnu verziu)
import {build} from 'esbuild';
import {createHash} from 'crypto';
import {readFileSync, writeFileSync, copyFileSync, readdirSync, rmSync, mkdirSync} from 'fs';
const OUT = process.env.OUT || '../vaznik', TEST = /test/.test(OUT);      /* 16. 12. používateľ: skúšobná adresa app.lnstatik.sk/test (OUT=../test) – rozpracované sa skúša tam, na ostrú až overené */
mkdirSync(OUT, {recursive: true}); if (TEST) copyFileSync('../vaznik/ikona.svg', OUT + '/ikona.svg');
for (const f of readdirSync(OUT)) if (/\.(js|mjs|css|map)$/.test(f)) rmSync(OUT + '/' + f);
const R = await build({metafile: true, entryPoints: ['src/main.js'], bundle: true, format: 'esm', minify: !process.env.NOMIN, keepNames: !!process.env.NOMIN, splitting: true, outdir: OUT, entryNames: 'app', chunkNames: '[name]-[hash]', loader: {'.css': 'css'}, logLevel: 'warning'});
// pdf.js sa nebalí – používa sa /vendor/pdfjs (jedna kópia pre celý Tectum)
const h = f => createHash('sha1').update(readFileSync(OUT + '/' + f)).digest('hex').slice(0, 10);
// 12. 12. (pomalý štart): program Väzníka (vaznik-*.js a jeho statické časti) sa sťahuje už počas prihlásenia – modulepreload, nespúšťa sa
const O = R.metafile.outputs, key = f => Object.keys(O).find(k => k.endsWith('/' + f)), pre = new Set();
const walk = k => { for (const i of O[k].imports || []) if (i.kind === 'import-statement' && !pre.has(i.path)) { pre.add(i.path); walk(i.path); } };
{ const v = Object.keys(O).find(k => /\/vaznik-[A-Z0-9]+\.js$/.test(k)); if (v) { pre.add(v); walk(v); for (const i of O[v].imports || []) if (i.kind === 'dynamic-import' && /\/(plan2d|kontrola)-/.test(i.path)) { pre.add(i.path); walk(i.path); } } walk(key('app.js')); }
const VER = createHash('sha1').update(readdirSync(OUT).filter(f => /\.(js|css)$/.test(f)).sort().map(f => f + h(f)).join('|')).digest('hex').slice(0, 10);      /* verzia celého programu (aj keď sa zmení len časť) */
const PRE = [...pre].map(k => `<link rel="modulepreload" href="${k.split('/').pop()}">`).join('');
writeFileSync(OUT + '/index.html', readFileSync('index.html', 'utf8').replace('</head>', PRE + '\n</head>').replace('app.css?v=1', 'app.css?v=' + h('app.css')).replace('app.js?v=1', 'app.js?v=' + h('app.js')).replace('__VER__', VER).replace('<title>LNholz</title>', TEST ? '<title>LNholz TEST</title>' : '<title>LNholz</title>').replace('<body>', TEST ? '<body><div style="position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:99;background:#2F6B48;color:#fff;font:600 11px system-ui;padding:2px 10px;border-radius:0 0 6px 6px;pointer-events:none">TEST</div>' : '<body>'));
writeFileSync(OUT + '/verzia.txt', VER);      /* 13. 12.: otvorená appka zistí novú verziu (verzia.txt ≠ jej verzia) */
console.log('LNS Väzník: build hotový');
