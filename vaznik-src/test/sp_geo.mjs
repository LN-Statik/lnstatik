// poloha bloku voči najbližšiemu stretu dvoch kusov (druhy A×B): posun v ráme (pozdĺž A k jeho vzdialenejšiemu koncu, pozdĺž B), otočenie voči A
import fs from 'fs'; import {dxfDecode, parseDxf} from '../src/vaznik/2d/dxf2d.js'; import {pieces} from '../src/vaznik/2d/osad2d.js';
const [kod, kA, kB] = (process.env.Q || 'D05,N,V').split(','), rows = [];
for (const z of process.argv.slice(2)) { const fD = `/tmp/vzdata/${z}/Podlazi1.dxf`, fS = `/tmp/vzdata/${z}/SM.json`; if (!fs.existsSync(fD) || !fs.existsSync(fS)) continue;
  const D = parseDxf(dxfDecode(fs.readFileSync(fD))), S = JSON.parse(fs.readFileSync(fS)), {lines, C} = pieces(D);
  const L = D.ents.filter(e => e.t === 'LINE' && /^V.zn/i.test(e.ly)).map(e => e.p), H = {};
  S.lin.forEach(a => L.forEach(b => { if (Math.abs(Math.hypot(a[2] - a[0], a[3] - a[1]) - Math.hypot(b[2] - b[0], b[3] - b[1])) > 1) return; [[a[0] - b[0], a[1] - b[1]], [a[0] - b[2], a[1] - b[3]]].forEach(d => { const k = Math.round(d[0]) + ',' + Math.round(d[1]); H[k] = (H[k] || 0) + 1; }); }));
  const [dx, dy] = Object.entries(H).sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number);
  S.ins.filter(b => b.n === kod).forEach(b => { const p = {x: b.x - dx, y: b.y - dy}; let best = null;
    lines.forEach(A => { if (A.k !== kA) return; lines.forEach(B => { if (B.k !== kB) return; const r = A.u.x * B.u.y - A.u.y * B.u.x; if (Math.abs(r) < 0.2) return;
      const w = {x: B.a.x - A.a.x, y: B.a.y - A.a.y}, t = (w.x * B.u.y - w.y * B.u.x) / r, s = (w.x * A.u.y - w.y * A.u.x) / r; if (t < -300 || t > A.len + 300 || s < -300 || s > B.len + 300) return;
      const X = {x: A.a.x + A.u.x * t, y: A.a.y + A.u.y * t}, d = Math.hypot(p.x - X.x, p.y - X.y); if (d < 400 && (!best || d < best.d)) best = {d, A, B, X, t, s}; }); });
    if (!best) { rows.push(`${z} [${Math.round(p.x)},${Math.round(p.y)}] bez stretu ${kA}×${kB}`); return; }
    const {A, B, X, t, s} = best, fa = t < A.len / 2 ? 1 : -1, uA = {x: A.u.x * fa, y: A.u.y * fa};   // uA = smer od stretu k ďalšiemu koncu A
    const fb = s < B.len / 2 ? 1 : -1, uB = {x: B.u.x * fb, y: B.u.y * fb}, v = {x: p.x - X.x, y: p.y - X.y};
    const along = v.x * uA.x + v.y * uA.y, side = v.x * (-uA.y) + v.y * uA.x, ang = ((b.r - Math.atan2(uA.y, uA.x) * 180 / Math.PI) % 360 + 360) % 360;
    rows.push(`${z} ${A.mk}×${B.mk} A od stretu do konca ${Math.round(Math.max(t, A.len - t) - 0)} / bližší koniec ${Math.round(Math.min(t, A.len - t))} · B bližší koniec ${Math.round(Math.min(s, B.len - s))} | posun pozdĺž A ${Math.round(along)}, bokom ${Math.round(side)} | otoč. voči A ${Math.round(ang)}${b.m ? ' zrk' : ''}`); }); }
rows.forEach(r => console.log(r));
