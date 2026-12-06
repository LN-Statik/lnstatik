// SM.dwg → SM.json (bloky spojov: meno, x, y, otočenie, zrkadlo) + čiary/texty vrstiev pre kontrolu súradníc
import { Dwg_File_Type, LibreDwg } from '@mlightcad/libredwg-web'; import fs from 'fs';
const lib = await LibreDwg.create('./node_modules/@mlightcad/libredwg-web/wasm/');
for (const z of process.argv.slice(2)) { const f = `/tmp/vzdata/${z}/SM.dwg`; if (!fs.existsSync(f)) { console.log(z, 'bez SM.dwg'); continue; }
  const d = lib.dwg_read_data(fs.readFileSync(f), Dwg_File_Type.DWG), db = lib.convert(d); lib.dwg_free(d);
  const ins = db.entities.filter(e => e.type === 'INSERT' && /^[A-H]\d\d$/.test(e.name)).map(e => ({n: e.name, x: e.insertionPoint.x, y: e.insertionPoint.y, r: e.rotation * 180 / Math.PI, m: e.xScale < 0, ly: e.layer}));
  const txt = db.entities.filter(e => (e.type === 'TEXT') && /V.zn/i.test(e.layer)).map(e => ({s: e.text, x: (e.startPoint || e.insertionPoint || {}).x, y: (e.startPoint || e.insertionPoint || {}).y}));
  const lin = db.entities.filter(e => e.type === 'LINE' && /V.zn/i.test(e.layer)).map(e => [e.startPoint.x, e.startPoint.y, e.endPoint.x, e.endPoint.y]);
  fs.writeFileSync(`/tmp/vzdata/${z}/SM.json`, JSON.stringify({ins, txt, lin})); const c = {}; ins.forEach(i => c[i.n] = (c[i.n] || 0) + 1); console.log(z, ins.length, JSON.stringify(c), 'textov', txt.length, 'čiar', lin.length); }
