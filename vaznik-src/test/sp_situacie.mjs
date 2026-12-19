// Kde dáva používateľ daný detail: pre bloky z SM.dwg (zarovnané na Podlaží) opíše okolité kusy – druh, poloha na osi (od konca), stret osí, stena
import fs from 'fs'; import {dxfDecode, parseDxf} from '../src/vaznik/2d/dxf2d.js'; import {pieces} from '../src/vaznik/2d/osad2d.js';
const want = (process.env.KOD || '').split(',').filter(Boolean), out = {};
for (const z of process.argv.slice(2)) {
  const fD = `/tmp/vzdata/${z}/Podlazi1.dxf`, fS = `/tmp/vzdata/${z}/SM.json`; if (!fs.existsSync(fD) || !fs.existsSync(fS)) continue;
  const D = parseDxf(dxfDecode(fs.readFileSync(fD))), S = JSON.parse(fs.readFileSync(fS)), {lines} = pieces(D);
  const L = D.ents.filter(e => e.t === 'LINE' && /^V.zn/i.test(e.ly)).map(e => e.p), H = {};
  S.lin.forEach(a => L.forEach(b => { if (Math.abs(Math.hypot(a[2] - a[0], a[3] - a[1]) - Math.hypot(b[2] - b[0], b[3] - b[1])) > 1) return; [[a[0] - b[0], a[1] - b[1]], [a[0] - b[2], a[1] - b[3]]].forEach(d => { const k = Math.round(d[0]) + ',' + Math.round(d[1]); H[k] = (H[k] || 0) + 1; }); }));
  const [dx, dy] = Object.entries(H).sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number);
  const W = []; D.ents.forEach(e => { if (/^V.zn/i.test(e.ly)) return; if (e.t === 'LINE') W.push([e.p[0], e.p[1], e.p[2], e.p[3]]); });
  const dW = p => Math.min(...W.map(w => { const ax = w[2] - w[0], ay = w[3] - w[1], L2 = ax * ax + ay * ay || 1; let t = ((p.x - w[0]) * ax + (p.y - w[1]) * ay) / L2; t = Math.max(0, Math.min(1, t)); return Math.hypot(p.x - w[0] - t * ax, p.y - w[1] - t * ay); }));
  S.ins.forEach(b => { if (want.length && !want.includes(b.n)) return; const p = {x: b.x - dx, y: b.y - dy};
    const near = lines.map(l => { const w = {x: p.x - l.a.x, y: p.y - l.a.y}, t = w.x * l.u.x + w.y * l.u.y, d = w.x * l.u.y - w.y * l.u.x; return {l, t, d, end: Math.min(Math.abs(t), Math.abs(l.len - t))}; }).filter(o => Math.abs(o.d) < 250 && o.t > -250 && o.t < o.l.len + 250).sort((a, b) => Math.abs(a.d) - Math.abs(b.d));
    const desc = near.slice(0, 3).map(o => `${o.l.mk || '?'}(${o.l.k}) kolmo ${Math.round(o.d)} od konca ${Math.round(o.end)}`).join(' · ');
    const key = b.n + ': ' + [...new Set(near.slice(0, 3).map(o => o.l.k))].sort().join('+'); (out[key] = out[key] || []).push(`${z} [${Math.round(p.x)},${Math.round(p.y)}] r${Math.round(b.r)}${b.m ? ' zrk' : ''} stena ${Math.round(dW(p))} | ${desc}`); });
}
Object.entries(out).sort((a, b) => a[0].localeCompare(b[0])).forEach(([k, v]) => { console.log(`\n${k}  (${v.length}×)`); v.slice(0, +(process.env.N || 4)).forEach(s => console.log('   ' + s)); });
