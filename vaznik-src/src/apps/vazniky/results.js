// ================================================================== Pamir – výsledky statiky väzníka (frames/<guid>/<n>.results.dat)
// readResults(res, frameDat, members) → využitie prútov po úsekoch (CSI, 1 = 100 %)
//   res      = Uint8Array obsahu <n>.results.dat (už rozbalený: zlib → raw objektový prúd MiTek), alebo null / prázdny
//   frameDat = Uint8Array obsahu <n>.dat toho istého rámu (rozbalený) – z neho menovky styčníkov (Node … 03 02 len "3")
//   members  = prúty rámu z parseFrame ({poly, c}) – súradnice rámu v mm, rovnaké ako Node
// Formát (overené na a.pmr / 25WW19, Pamir 2024–2026):
//   MemberResultList → MemberSpan: int32 | 02 len "A-B" (menovky styčníkov) | int32 počet kombinácií | 02 len "1" (alebo "1902:1")
//                      → MemberSpanResult × (kombinácie × 2), telo = float32 LE od začiatku tela:
//      @0..@20  N, V, M na začiatku a na konci úseku (N, N·mm)   @24 poloha rozhodujúceho prierezu od začiatku úseku (mm)
//      @28 dĺžka pre stabilitu, @32 vzperná/klopná dĺžka (mm)     @48 ohyb + osová sila, @52 šmyk, @56, @60 ďalšie posudky
//      @64 VYUŽITIE (CSI) = rozhodujúce z posudkov, to isté ešte raz za bajtom 01 pri konci tela; na konci 02 len "24" = kombinácia
//   Výsledok môže obsahovať viac riešení (FrameResult ×2 → dva MemberResultList, napr. 33 a 54 kombinácií) → berie sa maximum.
//   Rám nespočítaný: chýba results.dat, alebo nemá MemberResultList / žiadny MemberSpan (súbor iba FrameResult + PlyConnections).
const td = new TextDecoder('utf-8');
function walk(d) {
  const objs = [], types = {}; let p = 0, k = 1;
  const find = (k, from) => { const b0 = k & 255, b1 = (k >> 8) & 255, b2 = (k >> 16) & 255, b3 = (k >>> 24) & 255; for (let i = from; i < d.length - 5; i++) if (d[i] === 2 && d[i + 1] === b0 && d[i + 2] === b1 && d[i + 3] === b2 && d[i + 4] === b3) return i; return -1; };
  while (true) { const q = find(k, p); if (q < 0) break; let h = q + 5, t = 0, sh = 0, b; do { b = d[h++]; t |= (b & 127) << sh; sh += 7; } while (b >= 128 && h < d.length);
    if (!(t in types)) { const L = d[h], nm = td.decode(d.subarray(h + 1, h + 1 + L)); if (L > 0 && /^[A-Za-z_][A-Za-z0-9_]*$/.test(nm)) { types[t] = nm; h += 1 + L; } else types[t] = '?' + t; }
    objs.push({id: k, pos: q, hend: h, type: types[t]}); p = h; k++; }
  objs.forEach((o, i) => { o.next = i + 1 < objs.length ? objs[i + 1].pos : d.length; });
  return objs;
}
// menovky styčníkov: Node = int32 index | 03 x y (double) | … | 03 02 len "menovka" (len niektoré uzly; jeden styčník môže mať viac uzlov)
function jointNodes(fd) {
  const objs = walk(fd), dv = new DataView(fd.buffer, fd.byteOffset, fd.byteLength), J = new Map();
  objs.forEach(o => { if (o.type !== 'Node' || fd[o.hend + 4] !== 3 || o.next - o.hend < 30) return;
    const x = dv.getFloat64(o.hend + 5, true), y = dv.getFloat64(o.hend + 13, true); if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) > 1e6 || Math.abs(y) > 1e6) return;
    for (let i = o.hend + 21; i < Math.min(o.next - 3, o.hend + 70); i++) if (fd[i] === 3 && fd[i + 1] === 2 && fd[i + 2] > 0 && fd[i + 2] < 9) {
      const s = td.decode(fd.subarray(i + 3, i + 3 + fd[i + 2])); if (/^[A-Za-z]{0,2}\d{1,3}(:\d{1,2})?$/.test(s)) { (J.get(s) || J.set(s, []).get(s)).push([x, y]); break; } } });
  return J;
}
const inPoly = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const segD = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t); };
const polyD = (p, P) => inPoly(p, P) ? 0 : Math.min(...P.map((a, i) => segD(p, a, P[(i + 1) % P.length])));
const axisOf = m => { const c = m.c, L = Math.hypot(c[2] - c[0], c[3] - c[1]) || 1; return {o: [c[0], c[1]], u: [(c[2] - c[0]) / L, (c[3] - c[1]) / L]}; };

export function readResults(res, frameDat, members = []) {
  const out = {calc: false, spans: [], members: members.map((m, i) => ({mi: i, csi: null})), max: null};
  if (!res || res.length < 20) return out;
  const objs = walk(res), dv = new DataView(res.buffer, res.byteOffset, res.byteLength);
  if (!objs.some(o => o.type === 'FrameResult')) return out;
  const S = new Map(); let cur = null;      // menovka úseku → {csi, parts, at, combo}
  objs.forEach(o => {
    if (o.type === 'MemberSpan') { const b = o.hend + 4; if (res[b] !== 2) { cur = null; return; } const L = res[b + 1]; const lab = td.decode(res.subarray(b + 2, b + 2 + L));
      cur = S.get(lab) || S.set(lab, {lab, csi: -1, n: 0}).get(lab); }
    else if (o.type === 'MemberSpanResult' && cur && o.next - o.hend >= 72) {
      const f = i => dv.getFloat32(o.hend + i, true), v = f(64); if (!Number.isFinite(v) || v < 0 || v > 50) return; cur.n++;
      if (v > cur.csi) { cur.csi = v; cur.parts = [f(48), f(52), f(56), f(60)]; cur.at = f(24); const e = res.subarray(o.next - 8, o.next), k = e.lastIndexOf(2); cur.combo = k >= 0 && k + 2 + e[k + 1] <= e.length ? td.decode(e.subarray(k + 2, k + 2 + e[k + 1])) : ''; } }
    else if (o.type !== 'MemberSpanResult') cur = null; });
  if (![...S.values()].some(s => s.n)) return out;
  out.calc = true;
  const J = frameDat ? jointNodes(frameDat) : new Map(), AX = members.map(axisOf);
  // menovka úseku: šípky ↑↓ (vrstvy viacnásobného prúta) sa pri hľadaní styčníkov vynechajú
  S.forEach(s => { if (!s.n) return; const [la, lb] = s.lab.replace(/[^\w:-]/g, '').split('-'), A = J.get(la) || [], B = J.get(lb) || [];
    // úsek A-B: dvojica uzlov s menovkami A, B, ktorej spojnica leží v prúte (stred v prúte, smer po osi prúta); úsek môže prechádzať cez viac prútov za sebou (nadpojenie pásu)
    const sp = {lab: s.lab, csi: s.csi, parts: s.parts, at: s.at, combo: s.combo, a: null, b: null, on: []};
    let best = Infinity, bi = -1, ok = false;
    A.forEach(a => B.forEach(b => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1) return;
      members.forEach((m, i) => { const {u} = AX[i], sn = Math.abs(((b[0] - a[0]) * u[1] - (b[1] - a[1]) * u[0]) / l);
        const cost = polyD([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m.poly) * 3 + sn * l + 0.2 * (polyD(a, m.poly) + polyD(b, m.poly));
        if (cost < best) { best = cost; bi = i; sp.a = a; sp.b = b; ok = polyD([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m.poly) < 25 && sn * l < 40; } }); }));
    if (bi >= 0 && ok) {
      const a = sp.a, b = sp.b, l = Math.hypot(b[0] - a[0], b[1] - a[1]), K = Math.max(8, Math.ceil(l / 40));
      members.forEach((m, i) => { const {o, u} = AX[i], sn = Math.abs(((b[0] - a[0]) * u[1] - (b[1] - a[1]) * u[0]) / l); if (i !== bi && sn > 0.06) return;
        const pr = p => (p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1], T = [];
        for (let k = 0; k <= K; k++) { const p = [a[0] + (b[0] - a[0]) * k / K, a[1] + (b[1] - a[1]) * k / K]; if (inPoly(p, m.poly) || polyD(p, m.poly) < 8) T.push(pr(p)); }
        if (i === bi || T.length >= 2) { const t = T.length >= 2 ? [Math.min(...T), Math.max(...T)] : [pr(a), pr(b)].sort((p, q) => p - q); sp.on.push({mi: i, s0: t[0], s1: t[1]}); } });
      sp.on.sort((p, q) => (q.mi === bi) - (p.mi === bi)); }
    sp.mi = sp.on.length ? sp.on[0].mi : -1;
    out.spans.push(sp); });
  // pokrytie celého prúta úsekmi (na farbenie): prvý úsek od začiatku prúta, posledný po koniec, medzery delené v strede
  members.forEach((m, i) => { const L = out.spans.flatMap(s => s.on.filter(e => e.mi === i).map(e => ({s, e}))).sort((p, q) => p.e.s0 - q.e.s0); if (!L.length) return;
    const {o, u} = AX[i], pj = m.poly.map(p => (p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1]), lo = Math.min(...pj), hi = Math.max(...pj);
    L.forEach(({e}, k) => { e.c0 = k ? (L[k - 1].e.s1 + e.s0) / 2 : lo; e.c1 = k < L.length - 1 ? (e.s1 + L[k + 1].e.s0) / 2 : hi; });
    out.members[i].csi = Math.max(...L.map(x => x.s.csi));
    out.members[i].segs = L.map(({s, e}) => ({lab: s.lab, csi: s.csi, c0: e.c0, c1: e.c1, s0: e.s0, s1: e.s1})); });
  const all = out.spans.map(s => s.csi); out.max = all.length ? Math.max(...all) : null;
  return out;
}
