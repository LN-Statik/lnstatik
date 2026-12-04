// ================================================================== VÝKRES KROVU – pevný zdroj (Tectum/Pamir: „Výkres krovu“, „Návrh krovu“, „Tetőrajz“, „Jóváhagyási terv“, „Ajánlati terv“)
// Čisté funkcie nad slovami PDF ({x, y, w, h, s, a} z vyroba.wordsOf). Z výkresu:
//  · popisy kusov v pôdoryse (V1.1, N3, PN2…) s polohou a natočením = smer kusu → počty, polohy, varianty .1/.2
//  · sklony rovín (25°), mierka (1:75), poznámky: prierez pomúrnice a krokiev, zoznam stĺpov / trámov (G1 1 ks 140x140 C24 5640 mm), stuženie, plocha strechy
// Zarovnanie na model (alignVk): otočenie / zrkadlenie + posun, ktorý najviac popisov položí na os kusu rovnakého označenia.
import {pageLines, baseMk, wordsOf} from './vyroba.js';

const num = s => +String(s).replace(/\s/g, '').replace(',', '.');
const MK = /^(\d+x)?([A-Z]{1,3}\d+(?:\.\d+)?[a-z]?)$/;
const ITEM = /^([A-Z]{1,3}\d+[a-z]?)\s+(\d+)\s*ks\s+(\d+)\s*[x×]\s*(\d+)\s*(?:([A-Z]\d+[A-Z]?)\s+)?(\d+)\s*mm/;

// strana výkresu: slová + prečiarknuté obdĺžniky (rez prvku v reze A-A …) a sivé pomúrnice v reze – z čiar PDF (pdf.js getOperatorList)
export async function vkPages(lib, buf) {
  const doc = await lib.getDocument({data: new Uint8Array(buf), verbosity: 0, isEvalSupported: false}).promise, p = await doc.getPage(1), vp = p.getViewport({scale: 1});
  const tc = await p.getTextContent(), ol = await p.getOperatorList(), O = lib.OPS, R = [], D = [];
  let ctm = [1, 0, 0, 1, 0, 0], col = null; const st = [];
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const ap = (x, y) => [ctm[0] * x + ctm[2] * y + ctm[4], ctm[1] * x + ctm[3] * y + ctm[5]];
  for (let i = 0; i < ol.fnArray.length; i++) { const f = ol.fnArray[i], a = ol.argsArray[i];
    if (f === O.save) st.push([ctm, col]); else if (f === O.restore) [ctm, col] = st.pop() || [ctm, col]; else if (f === O.transform) ctm = mul(ctm, a);
    else if (f === O.setStrokeRGBColor) col = Array.isArray(a) ? a.join(',') : String(a);
    else if (f === O.constructPath) { const [ops, cs] = a; let k = 0, cur = []; const polys = [];
      for (const op of ops) { if (op === O.moveTo) { if (cur.length > 1) polys.push(cur); cur = [ap(cs[k], cs[k + 1])]; k += 2; } else if (op === O.lineTo) { cur.push(ap(cs[k], cs[k + 1])); k += 2; } else if (op === O.curveTo) { cur.push(ap(cs[k + 4], cs[k + 5])); k += 6; } else if (op === O.curveTo2 || op === O.curveTo3) { cur.push(ap(cs[k + 2], cs[k + 3])); k += 4; } else if (op === O.closePath) { if (cur.length) cur.push(cur[0]); } else if (op === O.rectangle) { const [x, y, w, h] = cs.slice(k, k + 4); k += 4; if (cur.length > 1) polys.push(cur); cur = [ap(x, y), ap(x + w, y), ap(x + w, y + h), ap(x, y + h), ap(x, y)]; } }
      if (cur.length > 1) polys.push(cur);
      polys.forEach(P => { if (P.length === 2) D.push(P); else if (P.length === 5 && P.slice(0, 4).every((q, j) => Math.abs(q[0] - P[j + 1][0]) < 0.05 || Math.abs(q[1] - P[j + 1][1]) < 0.05)) { const xs = P.map(q => q[0]), ys = P.map(q => q[1]); R.push({x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), col}); } }); } }
  const cr = r => D.some(([a, b]) => Math.abs(Math.min(a[0], b[0]) - r.x0) < 0.1 && Math.abs(Math.max(a[0], b[0]) - r.x1) < 0.1 && Math.abs(Math.min(a[1], b[1]) - r.y0) < 0.1 && Math.abs(Math.max(a[1], b[1]) - r.y1) < 0.1 && Math.abs(a[0] - b[0]) > 0.3 && Math.abs(a[1] - b[1]) > 0.3);
  const seen = new Set(), boxes = R.filter(r => r.x1 - r.x0 > 0.8 && r.y1 - r.y0 > 0.8 && r.x1 - r.x0 < 40 && r.y1 - r.y0 < 40 && cr(r)).filter(r => { const k = [r.x0, r.y0, r.x1, r.y1].map(v => v.toFixed(1)).join(); if (seen.has(k)) return false; seen.add(k); return true; }).map(r => ({...r, grey: r.col === '211,211,211'}));
  try { await doc.destroy(); } catch (e) { /* nič */ }
  return [{w: vp.width, h: vp.height, words: wordsOf(tc.items), boxes}];
}

export function parseVk(pages) {
  const P = pages && pages[0]; if (!P) return null;
  const W = joinWords(P.words), all = W.map(w => w.s).join(' ');
  // mierka: celé slovo „1:75“, inak z riadku hlavičky („MĚŘÍTKO 1:80“ – pdf.js ho rozdelí na kúsky: 26ZK071 má 1:80, nie predvolených 75)
  const scW = (W.find(w => /^1:\d+$/.test(w.s)) || {}).s, scL = scW ? null : pageLines(W.filter(w => !w.a), 2.5).map(l => l.t).sort((a, b) => /M[ĚEI][ŘR][ÍI]?[TE]K[OA]|MIERKA|MÉRETARÁNY|SCALE/i.test(b) - /M[ĚEI][ŘR][ÍI]?[TE]K[OA]|MIERKA|MÉRETARÁNY|SCALE/i.test(a)).map(t => /(?:^|[^\d.,])1\s*:\s*(\d{2,3})(?!\d)/.exec(t)).find(Boolean);
  const scale = scW ? +scW.split(':')[1] : scL ? +scL[1] : 75, k = 25.4 / 72 * scale;   // mm v skutočnosti na 1 pt
  // riadky textu v každom natočení (poznámky ∠0, popisy v pôdoryse aj ∠90 – „Pomúrnica 45x195“ pozdĺž steny)
  const L = [...new Set(W.map(w => w.a || 0))].flatMap(ang => { const r = -ang * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r);
    const G = W.filter(w => (w.a || 0) === ang).map(w => ({...w, x: w.x * c - w.y * sn, y: w.x * sn + w.y * c, src: w}));
    // riadok sa delí na úseky pri veľkej medzere (popis T3 vľavo a poznámka „P1 1 ks…“ vpravo môžu byť v tej istej výške)
    return pageLines(G, 2.5).flatMap(l => { const seg = [[]]; l.items.forEach((it, k) => { const p = l.items[k - 1]; if (p && it.x - (p.x + p.w) > 4 * Math.max(p.h, it.h)) seg.push([]); seg[seg.length - 1].push(it); });
      return seg.map(S => ({y: l.y, x: S[0] ? S[0].x : 0, a: ang, t: S.map((it, k) => (k && it.x - (S[k - 1].x + S[k - 1].w) > 0.18 * it.h ? ' ' : '') + it.s).join(''), items: S.map(i => i.src)})); }); }), notes = {items: [], krokvy: [], brace: {}}, used = new Set();
  let lastB = null; L.slice().sort((a, b) => (a.a - b.a) || (b.y - a.y)).forEach(l => { const t = l.t, m = ITEM.exec(t);
    if (m) { notes.items.push({mk: m[1], n: +m[2], b: +m[3], h: +m[4], q: m[5] || '', len: +m[6]}); l.items.forEach(w => used.add(w)); }
    let q;
    if ((q = /(?:Prierez pomúrnic|Talpszelemen keresztmetszete)\s*(\d+)\s*\/\s*(\d+)/i.exec(t))) notes.pom = [+q[1], +q[2]];
    if ((q = /(?:Prierez krokiev|Szarufák keresztmetszete)\s*([\d\/,\s]+)/i.exec(t))) notes.krokvy = q[1].split(',').map(x => x.trim()).filter(x => /\d+\/\d+/.test(x)).map(x => x.split('/').map(Number));
    if ((q = /(?:pod sklonom|felülete)\s*:?\s*([\d,]+)\s*m/i.exec(t))) notes.area = num(q[1]);
    if ((q = /^(PZDP|PZHP|PZDiag|DZDiag)\s+(\d+)\s*x\s*(\d+)\s+(?:[A-Z]\d+\s+)?(\d+x\d+(?:\s*,\s*\d+x\d+)*)(?:\s*mm|\s*,?\s*$)/.exec(t.trim()))) { const B = notes.brace[q[1]] = notes.brace[q[1]] || {}; B.prof = [+q[2], +q[3]]; B.list = q[4].split(',').map(x => x.trim().split('x').map(Number)).filter(x => x.length === 2).map(([n, len]) => ({n, len})); lastB = B; lastB._x = l.x; }
    else if (lastB && Math.abs(l.x - lastB._x) < 60 && (q = /^(\d+x\d+(?:\s*,\s*\d+x\d+)*)(?:\s*mm|\s*,?\s*$)/.exec(t.trim()))) { lastB.list.push(...q[1].split(',').map(x => x.trim().split('x').map(Number)).map(([n, len]) => ({n, len}))); }      // pokračovanie zoznamu na ďalšom riadku
    else if (!/^(PZDP|PZHP|PZDiag|DZDiag)/.test(t) && (!lastB || Math.abs(l.x - lastB._x) < 60)) lastB = null;      /* 4. 12. (26ZK037): text ľavého stĺpca v rovnakej výške nesmie prerušiť zoznam DZDiag na viac riadkoch */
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
  // rezy: prečiarknutý obdĺžnik = prierez prvku; výška voči vrchu najbližšej pomúrnice v tom istom reze (sivý obdĺžnik … ×45) = výška voči uloženiu väzníkov (z = 0 modelu)
  const B = P.boxes || [], plates = B.filter(b => b.grey && Math.abs((b.y1 - b.y0) * k - 45) < 4), lab0 = W.filter(w => !w.a && MK.test(w.s));
  const sec = B.filter(b => !b.grey).map(b => { const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
    const pl = plates.filter(q => b.y0 - q.y1 > -70 && b.y0 - q.y1 < 300).sort((u, v) => Math.hypot((u.x0 + u.x1) / 2 - cx, (u.y1 - b.y0) * 0.3) - Math.hypot((v.x0 + v.x1) / 2 - cx, (v.y1 - b.y0) * 0.3))[0];
    const near = lab0.map(w => ({mk: MK.exec(w.s)[2], d: Math.hypot(w.x + w.w / 2 - cx, w.y + w.h / 3 - cy)})).filter(o => o.d < 20).sort((u, v) => u.d - v.d);
    return {w: Math.round((b.x1 - b.x0) * k), h: Math.round((b.y1 - b.y0) * k), zb: pl ? Math.round((b.y0 - pl.y1) * k) : null, zt: pl ? Math.round((b.y1 - pl.y1) * k) : null, near: near.slice(0, 3).map(o => o.mk)}; });
  return {scale, labels, pitches: [...new Set(pitches)], notes, sec, text: all.length};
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

// PLR výkres (06_Výroba/PLR výkres.pdf): súpis vyrobených väzníkov – na každý variant sklon, hrúbka, dĺžka, výška, počet (CZ „Sklon/Šířka/Délka/Výška … ks“, HU „Szög/Vastagság/hossz/magasság … rtg“)
export function parsePlr(pages) {
  const out = [];
  (pages || []).forEach(P => { const W = joinWords(P.words), num = s => +String(s).replace('*', '').replace(',', '.');
    // stĺpce blokov = začiatky riadkov „Délka:/hossz:…“ – šírka stĺpca sa líši (110 b. 26ZK071 … 199 b. 25ZK055), popis „n ks typ“ je vpravo od začiatku svojho stĺpca
    const CX = [...new Set(W.filter(v => /^(Délka|Dĺžka|hossz|Výška|magasság):?/.test(v.s)).map(v => Math.round(v.x)))].sort((a, b) => a - b);
    W.forEach((w, i) => { if (!/^(ks|rtg|db)$/.test(w.s)) return; const n = W[i - 1], mk = W[i + 1]; if (!n || !mk || !/^\d+$/.test(n.s)) return;
      const c0 = CX.filter(x => x <= n.x - 5).pop(), x0 = c0 != null ? c0 - 2 : w.x - 160, x1 = c0 != null ? (CX.find(x => x > c0 + 20) ?? c0 + 192) - 2 : w.x + 150;
      const B = W.filter(v => v.x >= x0 && v.x < x1 && v.y > w.y + 15 && v.y < w.y + 420), T = pageLines(B, 2.5).map(l => { const seg = l.items; return seg.map((it, k) => (k && it.x - (seg[k - 1].x + seg[k - 1].w) > 0.18 * it.h ? ' ' : '') + it.s).join(''); }).filter(t => /:/.test(t)).slice(-4).join(' ');   // len stĺpec tohto bloku (susedný blok v tej istej výške nie)
      const g = re => { const m = re.exec(T); return m ? num(m[1].replace(/\s/g, '')) : null; };
      out.push({mk: mk.s.replace(/^\d+X/i, ''), ply: /^\d+X/i.test(mk.s) ? parseInt(mk.s) : 1, n: +n.s, base: baseMk(mk.s.replace(/^\d+X/i, '')), deg: g(/(?:Sklon|Szög):\s*(-?\s*[\d,]+)\s*°/), th: g(/(?:Šířka|Šírka|Vastagság):\s*([\d,]+)/), len: g(/(?:Délka|Dĺžka|hossz):\s*([\d\s]+?)\*?\s*mm/), h: g(/(?:Výška|magasság):\s*([\d\s]+?)\*?\s*mm/)}); }); });
  return out;
}
