// 19. 12.: prvky appky z importu (väzníky) – pozri NATIV.md
/* PRVKY APPKY Z IMPORTU – väzník = typ (tvar v miestnych súradniciach, ako z Pamiru) + poloha (M: o, x, y, z).
   Prút / plech, ktorý je hranolom kolmo na rovinu väzníka, sa ukladá ako 2D obrys + z0, z1; iný tvar celými stenami. */
const r1 = v => Math.round(v * 1e4) / 1e4;
const loc = (M, v) => { const d = [v[0] - M.o[0], v[1] - M.o[1], v[2] - M.o[2]]; return [r1(d[0] * M.x[0] + d[1] * M.x[1] + d[2] * M.x[2]), r1(d[0] * M.y[0] + d[1] * M.y[1] + d[2] * M.y[2]), r1(d[0] * M.z[0] + d[1] * M.z[1] + d[2] * M.z[2])]; };
const wld = (M, v) => [0, 1, 2].map(i => M.o[i] + v[0] * M.x[i] + v[1] * M.y[i] + v[2] * M.z[i]);
function prism(f) { const V = f.flat(), zs = V.map(v => v[2]), z0 = Math.min(...zs), z1 = Math.max(...zs); if (z1 - z0 < 0.5 || !V.every(v => Math.abs(v[2] - z0) < 0.05 || Math.abs(v[2] - z1) < 0.05)) return null;
  const i0 = f.findIndex(fc => fc.every(v => Math.abs(v[2] - z0) < 0.05)), i1 = f.findIndex(fc => fc.every(v => Math.abs(v[2] - z1) < 0.05)); if (i0 < 0 || i1 < 0) return null;
  const k = q => q.map(v => v[0].toFixed(2) + ',' + v[1].toFixed(2)).sort().join(';'); if (k(f[i0]) !== k(f[i1]) || f.length !== f[i0].length + 2) return null; return {q: f[i0].map(v => [v[0], v[1]]), z0, z1, i0, i1, f: f.map(fc => fc.map(v => { const j = f[i0].findIndex(w => Math.abs(w[0] - v[0]) < 0.05 && Math.abs(w[1] - v[1]) < 0.05); return [j, Math.abs(v[2] - z0) < 0.05 ? 0 : 1]; }))}; }
export function natFromIfc(D) { const typy = {}, inst = [], H = new Map();
  (D.asm || []).forEach(a => { const part = m => { const f = m.f.map(fc => fc.map(v => loc(a.M, v))), P = prism(f), o = Object.assign({}, m); delete o.f; delete o.id; if (P) { o.q = P.q; o.z = [P.z0, P.z1]; o.fi = P.f; } else o.f = f; return o; };
    const T = {mark: a.mark, d: a.d, p: a.p, mem: a.members.map(part), pl: a.plates.map(part)}, key = JSON.stringify(T); let tid = H.get(key); if (!tid) { tid = 't' + (H.size + 1); H.set(key, tid); typy[tid] = T; }
    inst.push({tid, mark: a.mark, M: {o: a.M.o.slice(), x: a.M.x.slice(), y: a.M.y.slice(), z: a.M.z.slice()}}); });
  return {v: 1, typy, inst}; }
export function asmOfNat(T, M, id) { let n = id * 1000; const part = m => { const o = Object.assign({}, m, {id: ++n}); if (m.q) { o.f = m.fi.map(fc => fc.map(([j, s]) => wld(M, [m.q[j][0], m.q[j][1], m.z[s]]))); delete o.q; delete o.z; delete o.fi; } else o.f = m.f.map(fc => fc.map(v => wld(M, v))); return o; };
  return {id, mark: T.mark, d: T.d, p: T.p, M, members: T.mem.map(part), plates: T.pl.map(part)}; }
/* poloha kusu z osi prvku appky: A = počiatok väzníka, B = smer (vodorovne); y = zvislo, z = x × y (ako pri všetkých väzníkoch z Pamiru) */
export function natM(d) { const dx = d.B[0] - d.A[0], dy = d.B[1] - d.A[1], L = Math.hypot(dx, dy) || 1, x = [dx / L, dy / L, 0], y = [0, 0, 1]; return {o: d.A.slice(), x, y, z: [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]}; }
let NAT = null;      /* typy zákazky (načítané s modelom) */
export function natSet(typy) { NAT = typy || null; }
export function natGet() { return NAT; }
export function natAsm(d) { const T = NAT && NAT[d.tid]; if (!T) return null; return asmOfNat(T, natM(d), 900000 + (+d.id || 0)); }
export function natSpan(T) { let x = 0; (T.mem || []).forEach(m => { if (m.q) m.q.forEach(p => { x = Math.max(x, p[0]); }); else (m.f || []).forEach(fc => fc.forEach(v => { x = Math.max(x, v[0]); })); }); return Math.max(100, Math.round(x)); }
/* uloženie typov: JSON → gzip → base64 (server vt_save) */
export async function natPack(o) { const s = new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('gzip')); const b = new Uint8Array(await new Response(s).arrayBuffer()); let t = ''; for (let i = 0; i < b.length; i += 0x8000) t += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(t); }
export async function natUnpack(z) { const b = Uint8Array.from(atob(z), c => c.charCodeAt(0)); const s = new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip')); return JSON.parse(await new Response(s).text()); }
/* strecha appky z rovín importu: F3 = plochy (3D vrcholy), P = obrys (hrany, ktoré patria len jednej ploche, zreťazené) */
export function natRoof(D) { const F = (D.roofs || []).map(r => r.f && r.f[0]).filter(f => f && f.length >= 3).map(f => f.map(v => v.map(x => Math.round(x * 10) / 10))); if (!F.length) return null;
  const k2 = p => Math.round(p[0]) + ',' + Math.round(p[1]), ek = (a, b) => [k2(a), k2(b)].sort().join('_'), cnt = new Map(); F.forEach(f => f.forEach((p, i) => { const k = ek(p, f[(i + 1) % f.length]); cnt.set(k, (cnt.get(k) || 0) + 1); }));
  const E = []; F.forEach(f => f.forEach((p, i) => { const q = f[(i + 1) % f.length]; if (cnt.get(ek(p, q)) === 1) E.push([p, q]); })); if (E.length < 3) return {F3: F, P: F[0].map(v => [v[0], v[1]])};
  const P = [E[0][0]]; let cur = E[0][1], used = new Set([0]); for (let it = 0; it < E.length && k2(cur) !== k2(P[0]); it++) { P.push(cur); const j = E.findIndex((e, i) => !used.has(i) && k2(e[0]) === k2(cur)); if (j < 0) break; used.add(j); cur = E[j][1]; }
  return {F3: F, P: P.map(v => [Math.round(v[0]), Math.round(v[1])])}; }
