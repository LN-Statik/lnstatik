// Porovnanie návrhu spojov appky s ručným výkresom používateľa (SM.dwg → SM.json cez dwgtool/tojson.mjs)
// node porovnaj_sp.mjs 26ZK147 …   (VERB=1 vypíše aj nespárované body; ZDROJ=A = skutočný výstup tlačidla A z a_vs_sm.mjs)
import fs from 'fs';
import {dxfDecode, parseDxf} from '../src/vaznik/2d/dxf2d.js';
import {autoSymbols, pieces} from '../src/vaznik/2d/osad2d.js';

const R = +(process.env.R || 200), VERB = process.env.VERB;
const tot = {};
for (const z of process.argv.slice(2)) {
  const fD = `/tmp/vzdata/${z}/Podlazi1.dxf`, fS = `/tmp/vzdata/${z}/SM.json`; if (!fs.existsSync(fD) || !fs.existsSync(fS)) { console.log(z, 'chýba Podlaží alebo SM.json'); continue; }
  const D = parseDxf(dxfDecode(fs.readFileSync(fD))), app = (process.env.ZDROJ === 'A' && fs.existsSync(`/tmp/vzdata/${z}/A.json`) ? JSON.parse(fs.readFileSync(`/tmp/vzdata/${z}/A.json`)) : autoSymbols(D)).filter(s => s.n !== 'A01').map(s => /^E0[34]$/.test(s.n) ? {...s, n: 'E01'} : s)   /* E03/E04 = E01 ľavá/pravá (rovnaký symbol, 1. 12.) */, ref = JSON.parse(fs.readFileSync(fS)).ins.filter(s => s.n[0] !== 'A');   // kotvy zvlášť (používateľove bloky)
  // SM.dwg je Podlaží posunuté (vlastný počiatok) → posun = najčastejší rozdiel koncov rovnako dlhých osí väzníkov
  { const S = JSON.parse(fs.readFileSync(fS)), L = D.ents.filter(e => e.t === 'LINE' && /^V.zn/i.test(e.ly)).map(e => e.p), H = {};
    (S.lin || []).forEach(a => L.forEach(b => { if (Math.abs(Math.hypot(a[2] - a[0], a[3] - a[1]) - Math.hypot(b[2] - b[0], b[3] - b[1])) > 1) return; [[a[0] - b[0], a[1] - b[1]], [a[0] - b[2], a[1] - b[3]]].forEach(d => { const k = Math.round(d[0]) + ',' + Math.round(d[1]); H[k] = (H[k] || 0) + 1; }); }));
    const top = Object.entries(H).sort((a, b) => b[1] - a[1])[0]; if (top) { const [dx, dy] = top[0].split(',').map(Number); ref.forEach(r => { r.x -= dx; r.y -= dy; }); } }
  const codes = [...new Set([...app.map(s => s.n), ...ref.map(s => s.n)])].sort();
  const usedA = new Set(), pairs = [];
  // párovanie: najbližší s rovnakým kódom do R
  const C = []; ref.forEach((r, i) => app.forEach((a, j) => { if (a.n !== r.n) return; const d = Math.hypot(a.x - r.x, a.y - r.y); if (d < R) C.push({i, j, d}); }));
  C.sort((a, b) => a.d - b.d); const usedR = new Set(); C.forEach(c => { if (usedR.has(c.i) || usedA.has(c.j)) return; usedR.add(c.i); usedA.add(c.j); pairs.push(c); });
  // iný kód na tom istom mieste (do R) = zlý typ
  const wrong = []; ref.forEach((r, i) => { if (usedR.has(i)) return; let b = null; app.forEach((a, j) => { if (usedA.has(j)) return; const d = Math.hypot(a.x - r.x, a.y - r.y); if (d < R && (!b || d < b.d)) b = {j, d}; }); if (b) { usedA.add(b.j); usedR.add(i); wrong.push({r, a: app[b.j]}); } });
  const miss = ref.filter((r, i) => !usedR.has(i)), extra = app.filter((a, j) => !usedA.has(j));
  console.log(`\n${z}: ručne ${ref.length}, appka ${app.length} · zhoda ${pairs.length} (${Math.round(100 * pairs.length / (ref.length || 1))} %) · iný typ ${wrong.length} · chýba ${miss.length} · navyše ${extra.length}`);
  codes.forEach(c => { const r = ref.filter(s => s.n === c).length, a = app.filter(s => s.n === c).length, ok = pairs.filter(p => ref[p.i].n === c).length;
    const T = tot[c] = tot[c] || {r: 0, a: 0, ok: 0}; T.r += r; T.a += a; T.ok += ok;
    console.log(`  ${c}: ručne ${r}, appka ${a}, na mieste ${ok}` + (r !== ok || a !== ok ? '  ✗' : '')); });
  if (wrong.length) { const W = {}; wrong.forEach(w => { const k = `${w.r.n}→appka ${w.a.n}`; W[k] = (W[k] || 0) + 1; }); console.log('  iný typ: ' + Object.entries(W).map(([k, n]) => `${k} ×${n}`).join(', ')); }
  if (VERB) wrong.forEach(w => console.log(`    iný typ ${w.r.n} → appka ${w.a.n} [${Math.round(w.r.x)}, ${Math.round(w.r.y)}]`));
  if (VERB) { const {lines} = pieces(D), near = p => lines.filter(l => { const w = [p.x - l.a.x, p.y - l.a.y], t = w[0] * l.u.x + w[1] * l.u.y, d = Math.abs(w[0] * l.u.y - w[1] * l.u.x); return d < 160 && t > -200 && t < l.len + 200; }).map(l => l.mk).filter(Boolean);
    miss.forEach(m => console.log(`    chýba ${m.n} [${Math.round(m.x)}, ${Math.round(m.y)}] pri ${[...new Set(near(m))].join(', ')}`));
    extra.forEach(m => console.log(`    navyše ${m.n} [${Math.round(m.x)}, ${Math.round(m.y)}] pri ${[...new Set(near(m))].join(', ')}`)); }
}
console.log('\nSPOLU podľa kódu (ručne / appka / na mieste):'); let r = 0, ok = 0;
Object.entries(tot).forEach(([c, T]) => { r += T.r; ok += T.ok; console.log(`  ${c}: ${T.r} / ${T.a} / ${T.ok}  (${Math.round(100 * T.ok / (T.r || 1))} %)`); });
console.log(`  CELKOM: ${ok} z ${r} ručných spojov na mieste (${Math.round(100 * ok / (r || 1))} %)`);
