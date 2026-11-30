// build LNS Väzník → ../vaznik (verzie súborov podľa obsahu, aby prehliadač vždy načítal aktuálnu verziu)
import {build} from 'esbuild';
import {createHash} from 'crypto';
import {readFileSync, writeFileSync, copyFileSync, readdirSync, rmSync} from 'fs';
const OUT = '../vaznik';
for (const f of readdirSync(OUT)) if (/\.(js|mjs|css|map)$/.test(f)) rmSync(OUT + '/' + f);
await build({entryPoints: ['src/main.js'], bundle: true, format: 'esm', minify: !process.env.NOMIN, keepNames: !!process.env.NOMIN, splitting: true, outdir: OUT, entryNames: 'app', chunkNames: '[name]-[hash]', loader: {'.css': 'css'}, logLevel: 'warning'});
copyFileSync('node_modules/pdfjs-dist/build/pdf.worker.min.mjs', OUT + '/pdf.worker.min.mjs');
const h = f => createHash('sha1').update(readFileSync(OUT + '/' + f)).digest('hex').slice(0, 10);
writeFileSync(OUT + '/index.html', readFileSync('index.html', 'utf8').replace('app.css?v=1', 'app.css?v=' + h('app.css')).replace('app.js?v=1', 'app.js?v=' + h('app.js')));
console.log('LNS Väzník: build hotový');
