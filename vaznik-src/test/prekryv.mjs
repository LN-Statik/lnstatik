/* 16. 12. používateľ: „dve rezivá nemôžu byť cez seba“ – kontrola nakreslených väzníkov: nájde kusy, ktoré sa prekrývajú (konvexné telesá, hĺbka > TOL mm).
   node prekryv.mjs /tmp/vzdata/26ZK000/sp.json */
import fs from 'fs';
globalThis.localStorage = {getItem: () => null, setItem() {}, removeItem() {}};
const K = await import('../src/vaznik/model/kreslenie.js');
const SP = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), L = SP.drw, TOL = +process.env.TOL || 2;
if (process.env.REZ) K.setRez(JSON.parse(process.env.REZ));      /* skúška iných pravidiel delenia */
const AJ = K.wallAdj(L), walls = L.filter(d => d.wall).map(d => K.wallOf(d, AJ[d.id])).filter(Boolean); K.trussRefit(L, walls);
const pl = f => { const c = [0, 1, 2].map(k => f.flat().reduce((s, v) => s + v[k], 0) / f.flat().length); return f.map(q => { let N = [0, 0, 0]; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; N = [N[0] + (a[1] - b[1]) * (a[2] + b[2]), N[1] + (a[2] - b[2]) * (a[0] + b[0]), N[2] + (a[0] - b[0]) * (a[1] + b[1])]; } const l = Math.hypot(...N) || 1; N = N.map(x => x / l); const o = q[0]; let cc = N[0] * o[0] + N[1] * o[1] + N[2] * o[2]; if (N[0] * c[0] + N[1] * c[1] + N[2] * c[2] > cc) { N = N.map(x => -x); cc = -cc; } return [N, cc]; }).filter(p => Math.hypot(...p[0]) > 0.5); };
/* SAT: osi = normály stien oboch telies + vektorové súčiny hrán; hĺbka prieniku = najmenšie prekrytie priemetov */
const edges = f => { const E = []; f.forEach(q => q.forEach((a, i) => { const b = q[(i + 1) % q.length], e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...e); if (l > 1) { const u = e.map(x => x / l); if (!E.some(w => Math.abs(w[0] * u[0] + w[1] * u[1] + w[2] * u[2]) > 0.9999)) E.push(u); } })); return E; };
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const sat = (a, b) => { const ax = a.P.map(p => p[0]).concat(b.P.map(p => p[0])); a.E.forEach(e => b.E.forEach(f => { const c = cr(e, f), l = Math.hypot(...c); if (l > 1e-3) ax.push(c.map(x => x / l)); })); let dm = 1e9; for (const n of ax) { const pa = a.V.map(v => n[0] * v[0] + n[1] * v[1] + n[2] * v[2]), pb = b.V.map(v => n[0] * v[0] + n[1] * v[1] + n[2] * v[2]); const o = Math.min(Math.max(...pa), Math.max(...pb)) - Math.max(Math.min(...pa), Math.min(...pb)); if (o < dm) dm = o; if (dm <= 0) return 0; } return dm; };
const M = []; L.filter(d => d.tpl || (!d.wall && !d.roof && d.A && d.B)).forEach(d => { const A = K.drwAsm(d); A.members.forEach(m => { const V = m.f.flat(); M.push({id: d.mark + '#' + d.id + ' ' + m.n, P: pl(m.f), E: edges(m.f), V, lo: [0, 1, 2].map(k => Math.min(...V.map(v => v[k]))), hi: [0, 1, 2].map(k => Math.max(...V.map(v => v[k])))}); }); });
const out = []; for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length; j++) { const a = M[i], b = M[j]; if ([0, 1, 2].some(k => a.hi[k] < b.lo[k] || b.hi[k] < a.lo[k])) continue; const dm = sat(a, b); if (dm > TOL) out.push([a.id + '  v  ' + b.id, Math.round(dm)]); }
const seen = new Set(); out.sort((x, y) => y[1] - x[1]).forEach(([k, d]) => { const kk = k.split('  v  ').sort().join('|'); if (seen.has(kk)) return; seen.add(kk); console.log(String(d).padStart(4) + ' mm  ' + k); });
console.log('prekrytí:', seen.size);
