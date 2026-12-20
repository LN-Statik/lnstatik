import {SNP} from '../model/prichytenie.js';
// Pomôcky na kreslenie v 2D (3. 12. používateľ: „pridať pomôcky na kreslenie… neskôr si môžeme vytvoriť úplne nový systém práce“)
// Index úsekov výkresu (mriežka), prichytenie: koniec, stred, priesečník, kolmo; ortho. Súradnice v mm výkresu.
const CELL = 1000;
// segs: [{a:{x,y}, b:{x,y}, mk?}] – čiary a polyčiary DXF + osi kusov (s označením) + vlastné čiary
export function buildIndex(D, axes, own = [], hide = new Set()) {      // hide = skryté (zmazané) entity výkresu
  const segs = [], add = (ax, ay, bx, by, mk, own, ei) => { if (Math.hypot(bx - ax, by - ay) < 1) return; segs.push({a: {x: ax, y: ay}, b: {x: bx, y: by}, mk, own, ei}); };
  D.ents.forEach((e, ei) => { if (e.skip || hide.has(ei)) return;
    if (e.t === 'LINE') add(e.p[0], e.p[1], e.p[2], e.p[3], null, 0, ei);
    else if ((e.t === 'LWPOLYLINE' || e.t === 'POLYLINE') && e.p.length >= 4) { const n = e.p.length / 2; for (let i = 0; i < n - 1; i++) add(e.p[2 * i], e.p[2 * i + 1], e.p[2 * i + 2], e.p[2 * i + 3], null, 0, ei); if (e.cl) add(e.p[2 * n - 2], e.p[2 * n - 1], e.p[0], e.p[1], null, 0, ei); }
    else if (e.t === 'CIRCLE' || e.t === 'ARC') { const [cx, cy, r] = e.p, a0 = e.t === 'ARC' ? e.p[3] : 0, a1 = e.t === 'ARC' ? e.p[4] : 360, sw = ((a1 - a0) % 360 + 360) % 360 || 360, n = Math.max(8, Math.round(sw / 15)); for (let i = 0; i < n; i++) { const t0 = (a0 + sw * i / n) * Math.PI / 180, t1 = (a0 + sw * (i + 1) / n) * Math.PI / 180; add(cx + r * Math.cos(t0), cy + r * Math.sin(t0), cx + r * Math.cos(t1), cy + r * Math.sin(t1), null, 0, ei); } }
  });
  axes.forEach(l => add(l.a.x, l.a.y, l.b.x, l.b.y, l.mk || null));
  own.forEach((l, i) => add(l.a.x, l.a.y, l.b.x, l.b.y, null, i + 1));
  const grid = new Map(), key = (i, j) => i + ',' + j;
  segs.forEach((s, k) => { const i0 = Math.floor(Math.min(s.a.x, s.b.x) / CELL), i1 = Math.floor(Math.max(s.a.x, s.b.x) / CELL), j0 = Math.floor(Math.min(s.a.y, s.b.y) / CELL), j1 = Math.floor(Math.max(s.a.y, s.b.y) / CELL);
    if ((i1 - i0 + 1) * (j1 - j0 + 1) > 400) { (grid.get('big') || grid.set('big', []).get('big')).push(k); return; }      // veľmi dlhé čiary zvlášť
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const kk = key(i, j); (grid.get(kk) || grid.set(kk, []).get(kk)).push(k); } });
  return {segs, grid, near(p, r) { const out = new Set(grid.get('big') || []), i0 = Math.floor((p.x - r) / CELL), i1 = Math.floor((p.x + r) / CELL), j0 = Math.floor((p.y - r) / CELL), j1 = Math.floor((p.y + r) / CELL);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) (grid.get(key(i, j)) || []).forEach(k => out.add(k));
    return [...out].map(k => segs[k]).filter(s => distSeg(p, s) <= r); }};
}
export function distSeg(p, s) { const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y, L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p.x - s.a.x) * dx + (p.y - s.a.y) * dy) / L)); return Math.hypot(p.x - s.a.x - dx * t, p.y - s.a.y - dy * t); }
function inter(s1, s2) { const r = {x: s1.b.x - s1.a.x, y: s1.b.y - s1.a.y}, s = {x: s2.b.x - s2.a.x, y: s2.b.y - s2.a.y}, den = r.x * s.y - r.y * s.x; if (Math.abs(den) < 1e-9) return null;
  const q = {x: s2.a.x - s1.a.x, y: s2.a.y - s1.a.y}, t = (q.x * s.y - q.y * s.x) / den, u = (q.x * r.y - q.y * r.x) / den; return t > -0.001 && t < 1.001 && u > -0.001 && u < 1.001 ? {x: s1.a.x + r.x * t, y: s1.a.y + r.y * t} : null; }
// prichytenie: najbližší bod do r (mm); poradie dôležitosti: koniec > priesečník > stred > kolmo
export const SNAP_N = {end: 'koniec', int: 'priesečník', mid: 'stred', per: 'kolmo', nea: 'na prvku', ext: 'predĺženie'};
export function snapAt(idx, p, r, from) {
  const S = idx.near(p, r).slice(0, 80), C = [];
  S.forEach(s => { C.push({p: s.a, k: 'end', s}, {p: s.b, k: 'end', s}, {p: {x: (s.a.x + s.b.x) / 2, y: (s.a.y + s.b.y) / 2}, k: 'mid', s});
    if (SNP.nea || SNP.ext) { const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y, L = dx * dx + dy * dy || 1, t = ((p.x - s.a.x) * dx + (p.y - s.a.y) * dy) / L, q = {x: s.a.x + dx * t, y: s.a.y + dy * t}; if (t >= 0 && t <= 1) C.push({p: q, k: 'nea', s}); else if (t > -2 && t < 3) C.push({p: q, k: 'ext', s}); }      /* 20. 12.: na prvku, predĺženie */
    if (from) { const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y, L = dx * dx + dy * dy || 1, t = ((from.x - s.a.x) * dx + (from.y - s.a.y) * dy) / L; if (t > 0 && t < 1) C.push({p: {x: s.a.x + dx * t, y: s.a.y + dy * t}, k: 'per', s}); } });
  for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { const q = inter(S[i], S[j]); if (q) C.push({p: q, k: 'int', s: S[i]}); }
  const W = {end: 0, int: 0.15, mid: 0.35, per: 0.5, nea: 0.75, ext: 0.85}; let best = null;
  C.forEach(c => { if (!SNP[c.k]) return;      /* 20. 12. používateľ: k čomu sa chytať – vyberá sa v okne pri ikone prichytenia */ const d = Math.hypot(c.p.x - p.x, c.p.y - p.y); if (d > r) return; const sc = d / r + W[c.k]; if (!best || sc < best.sc) best = Object.assign({sc, d}, c); });
  return best;
}
// ortho: vodorovne / zvislo od bodu from
export const ortho = (from, p) => Math.abs(p.x - from.x) >= Math.abs(p.y - from.y) ? {x: p.x, y: from.y} : {x: from.x, y: p.y};
// značka prichytenia (v súradniciach výkresu, veľkosť r)
export function snapMark(c, r) { const {x, y} = c.p, h = r * 0.55;
  if (c.k === 'end') return `<rect x="${x - h}" y="${y - h}" width="${2 * h}" height="${2 * h}" fill="none" stroke="#FFD24A" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`;
  if (c.k === 'mid') return `<polygon points="${x},${y + h} ${x - h},${y - h * 0.8} ${x + h},${y - h * 0.8}" fill="none" stroke="#FFD24A" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`;
  if (c.k === 'int') return `<path d="M${x - h} ${y - h}L${x + h} ${y + h}M${x - h} ${y + h}L${x + h} ${y - h}" stroke="#FFD24A" stroke-width="1.8" vector-effect="non-scaling-stroke"/>`;
  return `<path d="M${x - h} ${y + h}V${y - h}H${x + h}M${x - h} ${y}H${x}V${y - h}" fill="none" stroke="#FFD24A" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`;
}

// výber oknom ako v AutoCADe: zľava doprava = okno (celé vnútri), sprava doľava = krížové (stačí dotyk)
export function segInRect(s, r) { const inP = p => p.x >= r.x0 && p.x <= r.x1 && p.y >= r.y0 && p.y <= r.y1; return inP(s.a) && inP(s.b); }
export function segTouchRect(s, r) { const inP = p => p.x >= r.x0 && p.x <= r.x1 && p.y >= r.y0 && p.y <= r.y1; if (inP(s.a) || inP(s.b)) return true;
  const E = [[{x: r.x0, y: r.y0}, {x: r.x1, y: r.y0}], [{x: r.x1, y: r.y0}, {x: r.x1, y: r.y1}], [{x: r.x1, y: r.y1}, {x: r.x0, y: r.y1}], [{x: r.x0, y: r.y1}, {x: r.x0, y: r.y0}]];
  return E.some(([a, b]) => inter(s, {a, b}) != null); }
