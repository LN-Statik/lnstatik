// ================================================================== VÝKRES KROVU – pevný zdroj (Tectum/Pamir: „Výkres krovu“, „Návrh krovu“, „Tetőrajz“, „Jóváhagyási terv“, „Ajánlati terv“)
// Čisté funkcie nad slovami PDF ({x, y, w, h, s, a} z vyroba.wordsOf). Z výkresu:
//  · popisy kusov v pôdoryse (V1.1, N3, PN2…) s polohou a natočením = smer kusu → počty, polohy, varianty .1/.2
//  · sklony rovín (25°), mierka (1:75), poznámky: prierez pomúrnice a krokiev, zoznam stĺpov / trámov (G1 1 ks 140x140 C24 5640 mm), stuženie, plocha strechy
// Zarovnanie na model (alignVk): otočenie / zrkadlenie + posun, ktorý najviac popisov položí na os kusu rovnakého označenia.
import {pageLines, baseMk} from './vyroba.js';

const num = s => +String(s).replace(/\s/g, '').replace(',', '.');
const MK = /^(\d+x)?([A-Z]{1,3}\d+(?:\.\d+)?[a-z]?)$/;
const ITEM = /^([A-Z]{1,3}\d+[a-z]?)\s+(\d+)\s*ks\s+(\d+)\s*[x×]\s*(\d+)\s*(?:([A-Z]\d+[A-Z]?)\s+)?(\d+)\s*mm/;

export function parseVk(pages) {
  const P = pages && pages[0]; if (!P) return null;
  const W = joinWords(P.words), all = W.map(w => w.s).join(' ');
  const sc = (W.find(w => /^1:\d+$/.test(w.s)) || {}).s, scale = sc ? +sc.split(':')[1] : 75, k = 25.4 / 72 * scale;   // mm v skutočnosti na 1 pt
  // riadky textu v každom natočení (poznámky ∠0, popisy v pôdoryse aj ∠90 – „Pomúrnica 45x195“ pozdĺž steny)
  const L = [...new Set(W.map(w => w.a || 0))].flatMap(ang => { const r = -ang * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r);
    const G = W.filter(w => (w.a || 0) === ang).map(w => ({...w, x: w.x * c - w.y * sn, y: w.x * sn + w.y * c, src: w}));
    // riadok sa delí na úseky pri veľkej medzere (popis T3 vľavo a poznámka „P1 1 ks…“ vpravo môžu byť v tej istej výške)
    return pageLines(G, 2.5).flatMap(l => { const seg = [[]]; l.items.forEach((it, k) => { const p = l.items[k - 1]; if (p && it.x - (p.x + p.w) > 4 * Math.max(p.h, it.h)) seg.push([]); seg[seg.length - 1].push(it); });
      return seg.map(S => ({y: l.y, a: ang, t: S.map((it, k) => (k && it.x - (S[k - 1].x + S[k - 1].w) > 0.18 * it.h ? ' ' : '') + it.s).join(''), items: S.map(i => i.src)})); }); }), notes = {items: [], krokvy: [], brace: {}}, used = new Set();
  let lastB = null; L.slice().sort((a, b) => (a.a - b.a) || (b.y - a.y)).forEach(l => { const t = l.t, m = ITEM.exec(t);
    if (m) { notes.items.push({mk: m[1], n: +m[2], b: +m[3], h: +m[4], q: m[5] || '', len: +m[6]}); l.items.forEach(w => used.add(w)); }
    let q;
    if ((q = /(?:Prierez pomúrnic|Talpszelemen keresztmetszete)\s*(\d+)\s*\/\s*(\d+)/i.exec(t))) notes.pom = [+q[1], +q[2]];
    if ((q = /(?:Prierez krokiev|Szarufák keresztmetszete)\s*([\d\/,\s]+)/i.exec(t))) notes.krokvy = q[1].split(',').map(x => x.trim()).filter(x => /\d+\/\d+/.test(x)).map(x => x.split('/').map(Number));
    if ((q = /(?:pod sklonom|felülete)\s*:?\s*([\d,]+)\s*m/i.exec(t))) notes.area = num(q[1]);
    if ((q = /^(PZDP|PZHP|PZDiag|DZDiag)\s+(\d+)\s*x\s*(\d+)\s+(?:[A-Z]\d+\s+)?(\d+x\d+(?:\s*,\s*\d+x\d+)*)(?:\s*mm|\s*,?\s*$)/.exec(t.trim()))) { const B = notes.brace[q[1]] = notes.brace[q[1]] || {}; B.prof = [+q[2], +q[3]]; B.list = q[4].split(',').map(x => x.trim().split('x').map(Number)).filter(x => x.length === 2).map(([n, len]) => ({n, len})); lastB = B; }
    else if (lastB && (q = /^(\d+x\d+(?:\s*,\s*\d+x\d+)*)(?:\s*mm|\s*,?\s*$)/.exec(t.trim()))) { lastB.list.push(...q[1].split(',').map(x => x.trim().split('x').map(Number)).map(([n, len]) => ({n, len}))); }      // pokračovanie zoznamu na ďalšom riadku
    else if (!/^(PZDP|PZHP|PZDiag|DZDiag)/.test(t)) lastB = null;
    if ((q = /(PZDP|PZHP|PZDiag|DZDiag)\s+(\d+)\s*x\s*(\d+)\s+(?:[A-Z]\d+\s+)?([\d,]+)\s*m(?!m)/.exec(t))) { const B = notes.brace[q[1]] = notes.brace[q[1]] || {}; B.total = num(q[4]) * 1000; }
    if ((q = /Pomúrnica\s+(\d+)\s*x\s*(\d+)/i.exec(t))) notes.pomPlan = [+q[1], +q[2]];
    if ((q = /(?:Prierez pomúrnic|Talpszelemen keresztmetszete)\s*\d+\s*\/\s*\d+\s*;\s*(\d+)\s*x\s*(\d+)/i.exec(t))) notes.pom2 = [+q[1], +q[2]];   // ručne dopísaný iný prierez
    if (/[a-zá-ž]{3,}/.test(t) && l.items.length >= 3) l.items.forEach(w => used.add(w));      // popis vo vete („…podopretie väzníka T3“) nie je kus
  });
  const labels = W.filter(w => !used.has(w) && MK.test(w.s)).map(w => { const m = MK.exec(w.s), a = ((w.a || 0) % 180 + 180) % 180;
    // stred popisu: posun po smere textu o polovicu šírky (pdf.js dáva ľavý dolný roh)
    const r = (w.a || 0) * Math.PI / 180, cx = w.x + Math.cos(r) * w.w / 2 - Math.sin(r) * w.h / 3, cy = w.y + Math.sin(r) * w.w / 2 + Math.cos(r) * w.h / 3;
    return {mk: m[2], base: baseMk(m[2]), ply: m[1] ? parseInt(m[1]) : 1, x: cx * k, y: cy * k, a}; });
  const pitches = W.map(w => /^(\d+(?:[.,]\d+)?)°$/.exec(w.s)).filter(Boolean).map(m => num(m[1]));
  return {scale, labels, pitches: [...new Set(pitches)], notes, text: all.length};
}

// pdf.js delí popis na kúsky („V1“ + „1“ = V11, „N1“ + „.2“): spoj slová v rovnakom smere, ktoré na seba nadväzujú
function joinWords(W) {
  const out = [], done = new Set();
  W.forEach((w, i) => { if (done.has(i)) return; let c = {...w};
    for (let guard = 0; guard < 4; guard++) { const r = (c.a || 0) * Math.PI / 180, ex = c.x + Math.cos(r) * c.w, ey = c.y + Math.sin(r) * c.w;
      const j = W.findIndex((v, k) => !done.has(k) && k !== i && (v.a || 0) === (c.a || 0) && /^[\d.a-z]+$/.test(v.s) && Math.hypot(v.x - ex, v.y - ey) < 0.12 * c.h);
      if (j < 0) break; done.add(j); const v = W[j]; c = {...c, s: c.s + v.s, w: c.w + v.w}; }
    out.push(c); });
  return out;
}

// zarovnanie popisov na rozmiestnenie modelu: lf = [{tm, ends:[[x,y],[x,y]]}] (mm). Vráti {ok, T, match: [{label, f, d}], free: [label], score}
export function alignVk(V, lf) {
  if (!V || !V.labels.length || !lf || !lf.length) return null;
  const F = lf.filter(f => f.ends && f.ends[0] && f.ends[1]).map((f, i) => { const [A, B] = f.ends, dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy);
    return {i, f, base: baseMk(f.tm), A, B, len, lie: !!f.lie, wide: f.wide || 0, u: len ? [dx / len, dy / len] : [1, 0]}; });
  const ORI = []; for (let r = 0; r < 4; r++) for (const fl of [1, -1]) ORI.push({r, fl});
  const rot = (o, x, y) => { y *= o.fl; for (let i = 0; i < o.r; i++) [x, y] = [-y, x]; return [x, y]; };
  const dirOf = (o, a) => { const r = a * Math.PI / 180; const [x, y] = rot(o, Math.cos(r), Math.sin(r)); return [x, y]; };
  const par = (u, v) => Math.abs(u[0] * v[1] - u[1] * v[0]) < 0.06;
  let best = null;
  for (const o of ORI) {
    const Lb = V.labels.map(l => ({l, p: rot(o, l.x, l.y), u: dirOf(o, l.a)}));
    const vx = {}, vy = {};
    Lb.forEach(({l, p, u}) => F.forEach(f => { if (f.lie || f.base !== l.base || !par(u, f.u)) return;
      if (Math.abs(f.u[1]) < 0.02) { const k = Math.round((f.A[1] - p[1]) / 50); vy[k] = (vy[k] || 0) + 1; }
      else if (Math.abs(f.u[0]) < 0.02) { const k = Math.round((f.A[0] - p[0]) / 50); vx[k] = (vx[k] || 0) + 1; } }));
    const top = (h, n) => Object.entries(h).sort((a, b) => b[1] - a[1]).slice(0, n).map(e => +e[0] * 50);
    // os bez hlasov (všetky väzníky rovnobežné → posun pozdĺž nich sa z kolmých vzdialeností nedá určiť): prejdi celý rozsah po 100 mm
    const bb = (A, k) => [Math.min(...A.map(p => p[k])), Math.max(...A.map(p => p[k]))], MP = F.flatMap(f => [f.A, f.B]), LP = Lb.map(o => o.p);
    const scan = k => { const [m0, m1] = bb(MP, k), [l0, l1] = bb(LP, k), r = []; for (let t = m0 - l1 - 3000; t <= m1 - l0 + 3000; t += 100) r.push(Math.round(t)); return r; };
    let TX = top(vx, 8), TY = top(vy, 8); if (!TX.length && !TY.length) continue;
    const nV = F.filter(f => !f.lie && Math.abs(f.u[0]) < 0.02).length, nH = F.filter(f => !f.lie && Math.abs(f.u[1]) < 0.02).length;
    if (!TX.length || nV < 3) TX = scan(0);
    if (!TY.length || nH < 3) TY = scan(1);
    let ob = null; for (const tx of TX) for (const ty of TY) { const r = matchAll(Lb, F, tx, ty); if (!ob || r.score > ob.score) ob = {...r, T: {...o, tx, ty}}; }
    if (ob) for (let it = 0; it < 2; it++) for (const dx of [-50, -25, 0, 25, 50]) for (const dy of [-50, -25, 0, 25, 50]) {   // doladenie
      const tx = ob.T.tx + dx, ty = ob.T.ty + dy, r = matchAll(Lb, F, tx, ty); if (r.score > ob.score || (r.score === ob.score && r.dsum < ob.dsum)) ob = {...r, T: {...o, tx, ty}}; }
    if (ob && (!best || ob.score > best.score)) best = ob;
  }
  if (!best) return null;
  best.ok = best.match.length >= Math.max(3, 0.6 * V.labels.filter(l => l.inPlan !== false).length) || best.match.length >= 0.8 * F.length;
  return best;
}
function matchAll(Lb, F, tx, ty) {
  const match = [], free = [], tol = 450, used = new Map();
  Lb.forEach(({l, p, u}) => { const q = [p[0] + tx, p[1] + ty]; let bb = null;
    F.forEach(f => { if (f.base !== l.base || (!f.lie && Math.abs(u[0] * f.u[1] - u[1] * f.u[0]) > 0.06)) return;   // ležiaci (W) má popis kreslený inak – stačí poloha
      const wx = q[0] - f.A[0], wy = q[1] - f.A[1], s = wx * f.u[0] + wy * f.u[1], d = Math.max(0, Math.abs(wx * f.u[1] - wy * f.u[0]) - f.wide);   // wide = šírka v pôdoryse (ležiaci W, rebrík GL) – popis je v strede plochy
      const out = s < -2500 ? -2500 - s : s > f.len + 2500 ? s - f.len - 2500 : 0; if (d > tol || out > 0) return;
      const e = d + Math.min(Math.abs(s), Math.abs(s - f.len)) * 0.02 + (used.has(f.i) ? 1000 : 0); if (!bb || e < bb.e) bb = {f, e, d}; });
    if (bb) { match.push({label: l, f: bb.f.f, fi: bb.f.i, d: Math.round(bb.d), q}); used.set(bb.f.i, (used.get(bb.f.i) || 0) + 1); } else free.push({label: l, q}); });
  return {match, free, dsum: match.reduce((a, m) => a + m.d, 0), score: match.length - 0.5 * [...used.values()].filter(n => n > 1).length};
}
