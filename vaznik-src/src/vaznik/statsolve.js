/* 14. 12. používateľ: „jednoduchý solver … zatiaľ nie na celú konštrukciu, len po 2D“
   Rovinný prútový model (metóda deformácií): uzly [x, y] v mm (x vodorovne v rovine prvku, y zvislo), prúty s E [kN/mm²], A [mm²], I [mm⁴],
   kĺby na koncoch (vlastné pootočenie konca prúta), spojité zaťaženie lichobežník na časti prúta, bodové sily v uzloch a na prúte, podpery tuhé / pružné.
   Každý prút sa delí na podprúty (body zaťaženia + 10 dielov), priebehy N, V, M z rovnováhy podprútu (lineárne zaťaženie → M parabola / kubika).
   Znamienka: N + ťah; V = dM/dx; M + = ťahané vlákna na strane −y prúta (pri vodorovnom prúte zľava doprava = dole). Výsledok PREDBEŽNÝ – OVERIŤ. */

function solveLin(K, F) {      /* Gauss s čiastočným pivotom; vracia null pri singulárnej matici (labilná sústava) */
  const n = F.length, A = K.map((r, i) => { const a = r.slice(); a.push(F[i]); return a; }); let mx = 0; for (let i = 0; i < n; i++) mx = Math.max(mx, Math.abs(K[i][i]));
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; if (Math.abs(A[p][c]) < 1e-10 * (mx || 1)) return null; if (p !== c) { const t = A[c]; A[c] = A[p]; A[p] = t; }
    const ac = A[c]; for (let r = c + 1; r < n; r++) { const ar = A[r], f = ar[c] / ac[c]; if (!f) continue; for (let k = c; k <= n; k++) ar[k] -= f * ac[k]; } }
  const x = new Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = A[i][n]; for (let k = i + 1; k < n; k++) s -= A[i][k] * x[k]; x[i] = s / A[i][i]; } return x; }

/* model: {nodes: [[x, y]], mem: [{i, j, E, A, I, hA, hB, q: [{t0, t1, q0: [qx, qy], q1: [qx, qy]}] (kN/m globálne, t = 0…1 po prúte), P: [{t, F: [Fx, Fy]}] (kN)}],
           nl: [{n, F: [Fx, Fy, M]}] (kN, kNm), sup: [{n, d: [ux, uy, rz] ('f' | 't' | 's'), k: [kx kN/m, ky kN/m, kr kNm/rad]}]}
   výsledok: {ok, msg, mem: [{pts: [{t, x, N, V, M}], max: {N, V, M}}], reac: [{n, F: [Rx, Ry, M]}], sumF, sumR, U} – sily kN, momenty kNm */
export function solve2D(md, nSub = 10) {
  const X = md.nodes.map(p => p.slice()), nN0 = X.length, rot = [], dof = []; let nd = 0;
  const nodeD = i => { if (!dof[i]) dof[i] = [nd++, nd++, nd++]; return dof[i]; }; X.forEach((_, i) => nodeD(i));
  const SE = [], memOut = [], SUPX = [];
  md.mem.forEach((m, mi) => { const A = X[m.i], B = X[m.j], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (!(L > 1)) { memOut.push(null); return; }
    const T = new Set([0, 1]); for (let k = 1; k < nSub; k++) T.add(k / nSub); (m.q || []).forEach(q => { T.add(Math.max(0, Math.min(1, q.t0))); T.add(Math.max(0, Math.min(1, q.t1))); }); (m.P || []).forEach(p => T.add(Math.max(0, Math.min(1, p.t)))); (md.supM || []).forEach(u => { if (u.m === mi) T.add(Math.max(0, Math.min(1, u.t))); });      /* podpera na prúte mimo uzla (14. 12.) */
    X.forEach((p, i) => { if (i === m.i || i === m.j || i >= nN0) return; const t = ((p[0] - A[0]) * (B[0] - A[0]) + (p[1] - A[1]) * (B[1] - A[1])) / (L * L), d = Math.abs((p[0] - A[0]) * (B[1] - A[1]) - (p[1] - A[1]) * (B[0] - A[0])) / L; if (d < 2 && t > 1e-4 && t < 1 - 1e-4) T.add(t); });      /* uzol ležiaci na prúte = styk */
    const ts = [...T].sort((a, b) => a - b).filter((t, k, a) => k === 0 || t - a[k - 1] > 1e-6), nid = ts.map((t, k) => { if (k === 0) return m.i; if (k === ts.length - 1) return m.j;
      const P = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], ex = X.findIndex((p, i) => i < nN0 && Math.hypot(p[0] - P[0], p[1] - P[1]) < 2); if (ex >= 0) return ex; X.push(P); nodeD(X.length - 1); return X.length - 1; });
    /* 14. 12.: deliaci bod tesne pri uzle sa priradí tomu uzlu → dva body na jednom uzle = podprút nulovej dĺžky (delenie nulou → NaN). Také body zlúčiť. */
    for (let k = ts.length - 2; k >= 1; k--) if (nid[k] === nid[k + 1] || nid[k] === nid[k - 1]) { ts.splice(k, 1); nid.splice(k, 1); }
    (md.supM || []).forEach(u => { if (u.m !== mi) return; let bk = 0; ts.forEach((t, q) => { if (Math.abs(t - u.t) < Math.abs(ts[bk] - u.t)) bk = q; }); SUPX.push(Object.assign({}, u, {n: nid[bk]})); });
    const subs = []; for (let k = 0; k + 1 < ts.length; k++) { const i = nid[k], j = nid[k + 1], Ai = X[i], Bj = X[j], l = Math.hypot(Bj[0] - Ai[0], Bj[1] - Ai[1]), c = (Bj[0] - Ai[0]) / l, s = (Bj[1] - Ai[1]) / l; if (!(l > 0.5)) continue;
      const ri = k === 0 && m.hA ? (rot.push(nd), nd++) : dof[i][2], rj = k === ts.length - 2 && m.hB ? (rot.push(nd), nd++) : dof[j][2];
      const tm = (ts[k] + ts[k + 1]) / 2, QS = (m.q || []).filter(q => tm > q.t0 && tm < q.t1);      /* zaťaženia, ktoré pokrývajú tento podprút */
      const qAt = t => QS.reduce((a, q) => { const u = (t - q.t0) / (q.t1 - q.t0); return [a[0] + q.q0[0] + (q.q1[0] - q.q0[0]) * u, a[1] + q.q0[1] + (q.q1[1] - q.q0[1]) * u]; }, [0, 0]);
      const g0 = qAt(ts[k]), g1 = qAt(ts[k + 1]), loc = g => [(g[0] * c + g[1] * s) / 1000, (-g[0] * s + g[1] * c) / 1000];      /* kN/m → kN/mm, lokálne */
      const se = {mi, t0: ts[k], t1: ts[k + 1], l, c, s, E: m.E, A: m.A, I: m.I, id: [dof[i][0], dof[i][1], ri, dof[j][0], dof[j][1], rj], pl: [loc(g0), loc(g1)]}; SE.push(se); subs.push(se); }
    memOut.push({L, subs}); });
  { const bad = SE.find(e => ![e.l, e.E, e.A, e.I, ...e.pl.flat()].every(isFinite)); if (bad) return {ok: false, msg: `Prút B${bad.mi + 1}: neplatný ${!isFinite(bad.E) ? 'materiál' : ![bad.A, bad.I].every(isFinite) ? 'prierez' : 'údaj zaťaženia'}.`}; }
  if ((md.nl || []).some(p => !p.F.every(isFinite)) || md.mem.some(m => (m.P || []).some(p => !p.F.every(isFinite)))) return {ok: false, msg: 'Neplatná bodová sila na prvku.'};
  const SUPA = (md.sup || []).concat(SUPX);
  const K = Array.from({length: nd}, () => new Float64Array(nd)), F = new Float64Array(nd);
  SE.forEach(e => { const {l, c, s, E, A, I} = e, ea = E * A / l, a = 12 * E * I / l ** 3, b = 6 * E * I / l ** 2, d4 = 4 * E * I / l, f2 = 2 * E * I / l;
    const kl = [[ea, 0, 0, -ea, 0, 0], [0, a, b, 0, -a, b], [0, b, d4, 0, -b, f2], [-ea, 0, 0, ea, 0, 0], [0, -a, -b, 0, a, -b], [0, b, f2, 0, -b, d4]], T = [[c, s, 0], [-s, c, 0], [0, 0, 1]];
    const TT = Array.from({length: 6}, () => new Array(6).fill(0)); [0, 3].forEach(o => { TT[o][o] = c; TT[o][o + 1] = s; TT[o + 1][o] = -s; TT[o + 1][o + 1] = c; TT[o + 2][o + 2] = 1; }); e.kl = kl; e.T = TT;
    const [[a1, p1], [a2, p2]] = e.pl, fe = [l * (2 * a1 + a2) / 6, l * (7 * p1 + 3 * p2) / 20, l * l * (3 * p1 + 2 * p2) / 60, l * (a1 + 2 * a2) / 6, l * (3 * p1 + 7 * p2) / 20, -l * l * (2 * p1 + 3 * p2) / 60]; e.fe = fe;      /* náhradné uzlové zaťaženie lineárneho zaťaženia */
    const kg = Array.from({length: 6}, (_, r) => Array.from({length: 6}, (_, cc) => { let v = 0; for (let p = 0; p < 6; p++) { if (!TT[p][r]) continue; for (let q = 0; q < 6; q++) v += TT[p][r] * kl[p][q] * TT[q][cc]; } return v; }));
    for (let r = 0; r < 6; r++) { for (let cc = 0; cc < 6; cc++) K[e.id[r]][e.id[cc]] += kg[r][cc]; let g = 0; for (let p = 0; p < 6; p++) g += TT[p][r] * fe[p]; F[e.id[r]] += g; } });
  let kmx = 0; for (let i = 0; i < nd; i++) kmx = Math.max(kmx, K[i][i]); dof.forEach(d => { K[d[2]][d[2]] += 1e-9 * kmx; });      /* uzol, kde sú všetky prúty kĺbové – pootočenie bez tuhosti */
  const sumF = [0, 0];
  (md.nl || []).forEach(p => { const d = dof[p.n]; if (!d) return; F[d[0]] += p.F[0] || 0; F[d[1]] += p.F[1] || 0; F[d[2]] += (p.F[2] || 0) * 1000; sumF[0] += p.F[0] || 0; sumF[1] += p.F[1] || 0; });
  md.mem.forEach((m, mi) => { const mo = memOut[mi]; if (!mo) return; (m.P || []).forEach(p => { let se = null, at0 = true, bd = 1e9; mo.subs.forEach(e => { [[e.t0, true], [e.t1, false]].forEach(([t, z]) => { const d = Math.abs(t - p.t); if (d < bd) { bd = d; se = e; at0 = z; } }); }); if (!se) return;      /* najbližší bod delenia (bod pri uzle sa zlúčil s uzlom) */ d = at0 ? se.id.slice(0, 2) : se.id.slice(3, 5); F[d[0]] += p.F[0]; F[d[1]] += p.F[1]; sumF[0] += p.F[0]; sumF[1] += p.F[1]; }); });
  SE.forEach(e => { const [[a1, p1], [a2, p2]] = e.pl, ql = e.l * (a1 + a2) / 2, qt = e.l * (p1 + p2) / 2; sumF[0] += ql * e.c - qt * e.s; sumF[1] += ql * e.s + qt * e.c; });
  const fix = new Set(), spr = [];
  SUPA.forEach(u => { const d = dof[u.n]; if (!d) return; u.d.forEach((t, q) => { if (t === 't') fix.add(d[q]); else if (t === 's') { const kv = +(u.k && u.k[q]) || 0; if (kv > 0) { const kk = q === 2 ? kv * 1000 : kv / 1000; K[d[q]][d[q]] += kk; spr.push([d[q], kk]); } } }); });
  if (!fix.size && !spr.length) return {ok: false, msg: 'Prvok nemá podpery – pridaj podperu (klik na uzol → Pridať podperu).'};
  const free = [...Array(nd).keys()].filter(i => !fix.has(i)), uf = solveLin(free.map(i => free.map(j => K[i][j])), free.map(i => F[i]));
  if (!uf) return {ok: false, msg: 'Sústava je labilná (mechanizmus) – doplň podpery alebo skontroluj kĺby.'};
  if (uf.some(v => !isFinite(v))) return {ok: false, msg: 'Výpočet dal neplatné čísla – skontroluj prierezy a zaťaženie prvku.'};
  const U = new Float64Array(nd); free.forEach((d, k) => { U[d] = uf[k]; });
  const reac = SUPA.map(u => { const d = dof[u.n]; if (!d) return null; return {n: u.n, sid: u.sid, F: d.map((dd, q) => { if (fix.has(dd)) { let r = -F[dd]; for (let j = 0; j < nd; j++) r += K[dd][j] * U[j]; return q === 2 ? r / 1000 : r; } const s = spr.find(x => x[0] === dd); return s ? (q === 2 ? -s[1] * U[dd] / 1000 : -s[1] * U[dd]) : 0; })}; }).filter(Boolean);
  const sumR = reac.reduce((a, r) => [a[0] + r.F[0], a[1] + r.F[1]], [0, 0]);
  const mem = memOut.map(mo => { if (!mo) return null; const pts = [], mx = {N: 0, V: 0, M: 0}, add = (t, x, N, V, M) => { pts.push({t, x, N, V, M}); ['N', 'V', 'M'].forEach(k => { const v = {N, V, M}[k]; if (Math.abs(v) > Math.abs(mx[k])) mx[k] = v; }); };
    let x0 = 0; mo.subs.forEach(e => { const ug = e.id.map(i => U[i]), D0 = [ug[0], ug[1]], D1 = [ug[3], ug[4]], ul = e.T.map(r => r.reduce((a, v, q) => a + v * ug[q], 0)), f = e.kl.map((r, i) => r.reduce((a, v, q) => a + v * ul[q], 0) - e.fe[i]);
      const [[a1, p1], [a2, p2]] = e.pl, l = e.l, ns = 4; for (let k = 0; k <= ns; k++) { const x = l * k / ns, ia = a1 * x + (a2 - a1) * x * x / (2 * l), ip = p1 * x + (p2 - p1) * x * x / (2 * l), mp = p1 * x * x / 2 + (p2 - p1) * x ** 3 / (6 * l);
        add(e.t0 + (e.t1 - e.t0) * k / ns, x0 + x, -f[0] - ia, f[1] + ip, (-f[2] + f[1] * x + mp) / 1000); const pp = pts[pts.length - 1], u = k / ns; pp.ux = D0[0] + (D1[0] - D0[0]) * u; pp.uy = D0[1] + (D1[1] - D0[1]) * u; } x0 += l; });      /* posun bodu [mm] – lineárne medzi deliacimi bodmi (diel ≤ L/10) */
    return {L: mo.L, pts, max: mx}; });
  return {ok: true, mem, reac, sumF, sumR, U, nodes: X}; }
