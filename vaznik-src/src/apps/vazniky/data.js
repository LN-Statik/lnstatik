// ================================================================== modul Väzníky – dáta (M.vaz → vazniky.json), osadenie do modelu, súpisy
// M.vaz = {src: {pmr, json, t}, pmr: {meta, frames, layout} | null, json: {...} | null, place: {dx, dy, rot, z}, show: true}
const r3 = v => Math.round(v * 1000) / 1000;

// pomocné podlažie „Steny (.pmr)“: steny z Pamiru ako prvky modelu (len v module Väzníky; v statike sa nezobrazuje)
// spodok väzníkov = place.z, pomúrnica 45 mm → vrch stien place.z − 0,045; výška steny z Pamiru (spodok steny pod pomúrnicou, štandard 3,000 m)
export function syncPom(M) {
  const old = new Set((M.floors || []).filter(f => f.kind === 'pom').map(f => f.id));
  M.floors = (M.floors || []).filter(f => !old.has(f.id)); M.elems = (M.elems || []).filter(e => !old.has(e.floor));
  const V = vazOf(M); if (!V || !V.pmr || !V.place) return 0;
  const WS = (V.pmr.layout.walls || []).filter(w => w.poly && w.poly.length >= 4); if (!WS.length) return 0;
  const zbs = WS.map(w => w.zb).filter(v => v != null), zm = zbs.length ? zbs.slice().sort((a, b) => zbs.filter(v => v === b).length - zbs.filter(v => v === a).length)[0] : -3000;
  // každá stena má vlastný spodok (zb) aj vrch (zt / lomený profil tp) voči ±0 = spodok väzníkov (place.z); murivo končí pod pomúrnicou / medzerou (overené proti MXF 26ZK145-B)
  const Z0 = V.place.z || 0, zbOf = w => w.zb != null ? w.zb : zm, zmin = Math.min(...WS.map(zbOf)), L0 = r3(Z0 + zmin / 1000), top = r3(Z0 - 0.045);
  const cutOf = w => w.tp ? (w.gap || 0) : (w.ph != null || w.gap != null ? (w.ph || 0) + (w.gap || 0) : 45);      // štít (lomený vrch) bez pomúrnice – murivo po profil
  const f = {id: 'fpmr', name: 'Steny (.pmr)', kind: 'pom', level: L0, height: r3(top - L0), slab: 0, foils: {pod: 'on', m3: 'on', '2d': 'on', zb: 'on'}, planes: []};
  M.floors.push(f);
  let n = 0;
  WS.forEach((w, i) => { let P = w.poly; if (P.length === 4 && Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]) > Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1]) + 1) P = [P[1], P[2], P[3], P[0]];      // P0–P1 = hrúbka (kratšia strana)
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const a = toModel(V, mid(P[0], P[1])), b = toModel(V, mid(P[3], P[2])), t = Math.round(Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]));
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.05 || t < 50 || t > 1000) return;
    const e = {id: 'wp' + i + Math.random().toString(36).slice(2, 6), type: 'wall', name: 'SP' + (++n), a: a.map(r3), b: b.map(r3), t, align: 'c', kind: w.sup ? 'obv' : 'vnu', mat: 'Murivo', tpl: 'w-zakl', p: {}, floor: f.id, src: 'pmr'};
    const bot = Math.round((zbOf(w) - zmin)); if (bot > 5) e.bot = bot;
    const cut = cutOf(w), hOf = z => (Z0 + (z - cut) / 1000) - L0;      // výška nad úrovňou podlažia [m]
    if (w.tp && w.tp.length >= 2) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
      e.tp = w.tp.map(p => { const q = toModel(V, [p[0], p[1]]); return [r3((q[0] - a[0]) * u[0] + (q[1] - a[1]) * u[1]), r3(hOf(p[2]))]; }).sort((p, q) => p[0] - q[0]);
      // výška = najvyšší bod v rozsahu steny
      const at = s => { const T = e.tp; let k = 0; while (k < T.length - 2 && s > T[k + 1][0]) k++; const A = T[k], B = T[k + 1]; return Math.abs(B[0] - A[0]) < 1e-9 ? A[1] : A[1] + (B[1] - A[1]) * (s - A[0]) / (B[0] - A[0]); };
      const hm = Math.max(at(0), at(L), ...e.tp.filter(p => p[0] > 0 && p[0] < L).map(p => p[1])); e.hh = Math.round(hm * 1000); }
    else { const hh = Math.round(hOf(w.zt || 0) * 1000); if (Math.abs(hh - f.height * 1000) > 5) e.hh = hh; }
    M.elems.push(e); });
  return n;
}
export const vazOf = M => (M && M.vaz && (M.vaz.pmr || M.vaz.json)) ? M.vaz : null;

// osadenie: Pamir (mm, vlastný počiatok) → model (m): otočenie okolo stredu obrysu strechy, posun, výška spodku väzníkov
export function autoPlace(M, V) {
  const rb = V.pmr ? V.pmr.layout.rb : null; if (!rb) return {dx: 0, dy: 0, rot: 0, z: 0};
  const cP = [(rb[0] + rb[2]) / 2000, (rb[1] + rb[3]) / 2000], wP = (rb[2] - rb[0]) / 1000, hP = (rb[3] - rb[1]) / 1000;
  const fl = M.floors || [], str = fl.find(f => f.kind === 'str'), np = fl.filter(f => f.kind === 'np' || f.kind === 'pp');
  const top = np.slice().sort((a, b) => (b.level + b.height) - (a.level + a.height))[0];
  const z = str ? str.level : top ? r3(top.level + top.height) : 0;
  // cieľ: obrys striech, inak steny najvyššieho podlažia
  let P = (M.elems || []).filter(e => e.type === 'roof' && e.pts).flatMap(e => e.pts);
  let inset = 0;
  if (!P.length && top) { P = (M.elems || []).filter(e => e.type === 'wall' && e.floor === top.id).flatMap(e => [e.a, e.b]); inset = 1; }
  if (!P.length) return {dx: -cP[0] + wP / 2, dy: -cP[1] + hP / 2, rot: 0, z};
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]), bx = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  const cM = [(bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2], wM = bx[2] - bx[0], hM = bx[3] - bx[1];
  const rot = (wP > hP) !== (wM > hM) && Math.abs(wM - hM) > 0.5 && Math.abs(wP - hP) > 0.5 ? 90 : 0;
  return {dx: r3(cM[0] - cP[0]), dy: r3(cM[1] - cP[1]), rot, z, cx: r3(cP[0]), cy: r3(cP[1]), how: inset ? 'steny' : 'strecha'};
}
// bod Pamiru (mm) → model (m)
export function toModel(V, p) {
  const P = V.place || {}, c = [P.cx || 0, P.cy || 0], a = (P.rot || 0) * Math.PI / 180, x = p[0] / 1000 - c[0], y = p[1] / 1000 - c[1];
  return [c[0] + x * Math.cos(a) - y * Math.sin(a) + (P.dx || 0), c[1] + x * Math.sin(a) + y * Math.cos(a) + (P.dy || 0)];
}

// skutočný rozsah väzníka v pôdoryse (mm Pamiru): začiatok úsečky = x 0 väzníka, rozsah podľa jeho obrysu (prečnievanie, zrezania)
export function frameSeg(V, L) {
  const F = V.pmr && V.pmr.frames.find(f => f.mark === L.tm), e = L.ends, l = Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]) || 1, u = [(e[1][0] - e[0][0]) / l, (e[1][1] - e[0][1]) / l];
  if (!F) return e; return [[e[0][0] + u[0] * F.box[0], e[0][1] + u[1] * F.box[0]], [e[0][0] + u[0] * F.box[2], e[0][1] + u[1] * F.box[2]]];
}
// ------------------------------------------------------------------ súpisy
export const pKey = p => `${p.type}|${Math.round(p.w)}|${Math.round(p.l)}`;
// plechy na jeden väzník: miesta × 2 strany
export function plateSum(F) { const m = {}; (F.plates || []).forEach(p => { const k = pKey(p); (m[k] = m[k] || {key: k, type: p.type, w: p.w, l: p.l, gauge: p.gauge, n: 0}).n += 2; }); return Object.values(m).sort((a, b) => a.type.localeCompare(b.type, 'sk', {numeric: true}) || a.l - b.l); }
export function jPlates(J, mark) { const m = {}; (J ? J.connectors : []).filter(c => c.FRAME === mark).forEach(c => { const k = `${c.MATERIAL_NAME}|${Math.round(c.DEPTH)}|${Math.round(c.LENGTH)}`; (m[k] = m[k] || {key: k, type: c.MATERIAL_NAME, w: c.DEPTH, l: c.LENGTH, gauge: c.GAUGE, n: 0}).n += c.COUNT_PER_PLY; }); return m; }
export function counts(V) { const c = {}; if (V.pmr) V.pmr.layout.frames.forEach(L => { c[L.tm] = (c[L.tm] || 0) + 1; }); else if (V.json) V.json.frames.forEach(f => { c[f.LABEL] = (c[f.LABEL] || 0) + 1; }); return c; }
export const jCount = (V, m) => V.json ? V.json.frames.filter(f => f.LABEL === m).length : null;
export const jFrame = (V, m) => V.json ? V.json.frames.find(f => f.LABEL === m) : null;
export function frameList(V) {
  if (V.pmr) return V.pmr.frames.slice().sort((a, b) => a.mark.localeCompare(b.mark, 'sk', {numeric: true}));
  return [...new Set(V.json.frames.map(f => f.LABEL))].sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})).map(m => { const f = jFrame(V, m); return {mark: m, name: '', box: [0, 0, f.OVERALL_SPAN, f.OVERALL_HEIGHT], pitch: String(f.PITCH), members: [], plates: []}; });
}
export function plateTable(V) {
  const cnt = counts(V), F = frameList(V), J = V.json, P = V.pmr, tp = {};
  F.forEach(f => { const n = cnt[f.mark] || 0, ps = P ? plateSum(f) : Object.values(jPlates(J, f.mark)), jp = jPlates(J, f.mark);
    ps.forEach(p => { const t = tp[p.key] || (tp[p.key] = {type: p.type, w: p.w, l: p.l, gauge: p.gauge, per: {}, n: 0, jn: 0, bad: false}); t.per[f.mark] = p.n; t.n += p.n * n; if (J && P) { const q = jp[p.key]; if (!q || q.n !== p.n) t.bad = true; } });
    if (J) Object.values(jp).forEach(q => { const t = tp[q.key] || (tp[q.key] = {type: q.type, w: q.w, l: q.l, gauge: q.gauge, per: P ? {} : {[f.mark]: q.n}, n: P ? 0 : 0, jn: 0, bad: !!P}); if (!P) t.per[f.mark] = q.n; t.jn += q.n * (jCount(V, f.mark) || 0); if (!t.gauge) t.gauge = q.gauge; }); });
  const T = Object.values(tp).sort((a, b) => a.type.localeCompare(b.type, 'sk', {numeric: true}) || a.l - b.l);
  if (!P) T.forEach(t => { t.n = t.jn; });
  return {F, cnt, T, total: T.reduce((s, t) => s + t.n, 0)};
}
export function timberTable(V) {
  const cnt = counts(V), tim = {}, jt = {};
  if (V.pmr) V.pmr.frames.forEach(f => { const n = cnt[f.mark] || 0; f.members.forEach(m => { const k = `45 × ${Math.round(m.sd || m.depth)}`; const t = tim[k] || (tim[k] = {sec: k, pcs: 0, len: 0}); t.pcs += n; t.len += n * m.len / 1000; }); });
  if (V.json) V.json.timber.forEach(t => { const k = `${Math.round(t.THICKNESS)} × ${Math.round(t.DEPTH)}`; const r = jt[k] || (jt[k] = {sec: k, grade: t.GRADE, pcs: 0, len: 0}); r.pcs += t.QUANTITY; r.len += t.QUANTITY * t.OVERALL_LENGTH; });
  const secs = [...new Set(Object.keys(tim).concat(Object.keys(jt)))].sort((a, b) => parseFloat(a.split('×')[1]) - parseFloat(b.split('×')[1]));
  return {secs, tim, jt};
}
export function bracingTable(V) {
  const br = V.json ? V.json.bracing : [], bg = {};
  br.forEach(x => { const k = x.TYPE + '|' + x.THICKNESS + '×' + x.DEPTH + ' ' + x.GRADE; const r = bg[k] || (bg[k] = {type: x.TYPE, sec: `${Math.round(x.THICKNESS)} × ${Math.round(x.DEPTH)} ${x.GRADE}`, n: 0, len: 0, stock: 0}); r.n++; r.len += x.LENGTH; r.stock += x.STOCK_LENGTH; });
  return {rows: Object.values(bg), n: br.length, len: br.reduce((t, x) => t + x.LENGTH, 0), stock: br.reduce((t, x) => t + x.STOCK_LENGTH, 0)};
}
export const COL = ['#B8742A', '#2F7D6B', '#6B5BA8', '#B4485B', '#3F78B5', '#8A8F2E', '#C0613A', '#4E8E3A', '#8A5A8E', '#2E8FA0', '#A0782E', '#5E6E8C'];
// vzhľad: 'pamir' = ako v Pamire (drevo, obrysy), 'typ' = farba podľa typu väzníka
export const lookOf = V => (V && V.look) || 'pamir';
export const WOOD = '#DDBB84', WOOD_L = '#EFD9AE', WOOD_D = '#4A3A24', PLATE = '#BCC5CB';
export const fillOf = (V, m) => lookOf(V) === 'typ' ? colOf(V, m) : WOOD;
export const colOf = (V, m) => { const L = frameList(V).map(f => f.mark); return COL[Math.max(0, L.indexOf(m)) % COL.length]; };
