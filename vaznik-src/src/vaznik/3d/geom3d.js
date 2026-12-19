// ================================================================== modul Väzníky – presná 3D geometria strechy (čistý JS, bez Three.js – rovnaký kód v programe aj v teste proti MXF)
// overené proti exportu MXF z Pamiru (26ZK146): 40/40 väzníkov, všetky prúty vo všetkých vrcholoch 0,0 mm
// prút = konvexné teleso: obrys prúta (v rovine väzníka) × hrúbka, orezané rovinami:
//   • konce väzníka: zvislá rovina cez rohy konca (líca väzníka na odkvape / na boku hostiteľa) → šikmé rezy (úkosy)
//   • roh strechy (nárožný väzník): roviny odkvapov, ktoré sa v rohu stretajú
//   • väzník, ktorý prechádza: koniec prúta, ktorý by do neho vnikol, sa zreže po jeho bližšom boku (napr. horný pás V1 bokom nárožného PN1)
// súradnice väzníka: x = po osi od začiatku (stred konca 0), y = výška nad spodkom väzníkov, z = kolmo (stred hrúbky 0), všetko v mm




// rovina: [nx, ny, nz, d] … n·p ≤ d
function det3(m) { return m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]); }
function cross3(A, B, C) {
  const m = [A[0], A[1], A[2], B[0], B[1], B[2], C[0], C[1], C[2]], D = det3(m); if (Math.abs(D) < 1e-12) return null;
  const b = [A[3], B[3], C[3]], r = [];
  for (let k = 0; k < 3; k++) { const q = m.slice(); for (let i = 0; i < 3; i++) q[i * 3 + k] = b[i]; r.push(det3(q) / D); }
  return r;
}
// konvexný mnohosten z polpriestorov: vrcholy (priesečníky trojíc rovín vnútri) a steny (vrcholy na rovine, zoradené)
export function polyhedron(planes) {
  const V = [], eps = 1e-4;
  for (let i = 0; i < planes.length; i++) for (let j = i + 1; j < planes.length; j++) for (let k = j + 1; k < planes.length; k++) {
    const p = cross3(planes[i], planes[j], planes[k]); if (!p) continue;
    let ok = true; for (const q of planes) if (q[0] * p[0] + q[1] * p[1] + q[2] * p[2] > q[3] + eps) { ok = false; break; }
    if (ok && !V.some(v => Math.abs(v[0] - p[0]) < 1e-3 && Math.abs(v[1] - p[1]) < 1e-3 && Math.abs(v[2] - p[2]) < 1e-3)) V.push(p);
  }
  const F = [];
  planes.forEach(q => {
    const idx = V.map((v, i) => [v, i]).filter(([v]) => Math.abs(q[0] * v[0] + q[1] * v[1] + q[2] * v[2] - q[3]) < 1e-3).map(([, i]) => i); if (idx.length < 3) return;
    const c = [0, 1, 2].map(k => idx.reduce((t, i) => t + V[i][k], 0) / idx.length), n = [q[0], q[1], q[2]];
    const a0 = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], e1 = norm3(cr(n, a0)), e2 = cr(n, e1);
    idx.sort((i, j) => { const pi = V[i].map((x, k) => x - c[k]), pj = V[j].map((x, k) => x - c[k]); return Math.atan2(d3(pi, e2), d3(pi, e1)) - Math.atan2(d3(pj, e2), d3(pj, e1)); });
    F.push({n, idx});
  });
  return {V, F};
}
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], d3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm3 = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };


// výškový rozsah prútov na zvislici x (± 25 mm okolie)
export function vSpan(members, x) { let lo = Infinity, hi = -Infinity;
  for (const m of members) { const P = m.poly; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length];
    for (const xx of [x - 25, x, x + 25]) { if ((a[0] - xx) * (b[0] - xx) > 0) continue; const t = Math.abs(b[0] - a[0]) < 1e-9 ? 0 : (xx - a[0]) / (b[0] - a[0]); const y = a[1] + t * (b[1] - a[1]); lo = Math.min(lo, y, Math.abs(b[0] - a[0]) < 1e-9 ? b[1] : y); hi = Math.max(hi, y, Math.abs(b[0] - a[0]) < 1e-9 ? b[1] : y); } } }
  return lo <= hi ? [lo, hi] : null; }
// roviny prúta: hrany obrysu (zvislé v z) + líca väzníka

// zvislá rovina cez priamku v pôdoryse (bod p0, smer dl) v súradniciach väzníka; ponechá stranu s bodom keep (x, z)


// hrúbka rámu: z rohov v pôdoryse (viacnásobný), inak hrúbka reziva rámu; počet vrstiev = hrúbka / hrúbka reziva
      // F.ply: typ navrhnutý ako viacnásobný (profil 90 = 2 vrstvy po 45)
// rámy pôdorysu → väzníky v priestore (súradnice Pamiru v mm)


// ležiace rámy na dvoch stranách hrebeňa (štítové rebríky): zrezanie zvislou rovinou cez hrebeň (priesečník rovín ich horných líc) – inak sa vo vrchole prekrývajú

// bod v súradniciach väzníka → svet (mm, výška nad spodkom väzníkov)
// z = výška osadenia rámu (nadstavený väzník), c/s = sklon osi (šikmý rám)
export const toWorld = (S, v) => { if (S.mx) { const {o, ex, ey, ez} = S.mx; return [0, 1, 2].map(i => o[i] + v[0] * ex[i] + v[1] * ey[i] + v[2] * ez[i]); } if (S.lie) { const {X, Y, N} = S.lie, t = v[2] - S.w2; return [0, 1, 2].map(i => (i < 2 ? S.P0[i] : S.z) + v[0] * X[i] + v[1] * Y[i] + t * N[i]); }
  const c = S.c ?? 1, s = S.s || 0, a = v[0] * c - v[1] * s; return [S.P0[0] + a * S.u[0] + v[2] * S.n[0], S.P0[1] + a * S.u[1] + v[2] * S.n[1], (S.z || 0) + v[0] * s + v[1] * c]; };

// geometria raz na načítaný projekt (3D aj pôdorys)


// pôdorys rámu: obrys (konvexný obal) všetkých prútov; pri ležiacom ráme obrysy jednotlivých prútov




