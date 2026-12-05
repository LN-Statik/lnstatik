// 10 nezávislých kontrol strechy (node strecha.mjs 26ZK117 …): model (R.sol) proti Podlaží 1.dxf, JSON, stenám .pmr a sebe samému
import {loadJob} from './job.mjs'; import fs from 'fs';
import {dxfDecode, parseDxf} from '../src/vaznik/dxf2d.js';
import {toWorld} from '../src/apps/vazniky/geom3d.js';

const V = process.env.VERB ? +process.env.VERB : 6;            // koľko nálezov vypísať pri kontrole
const hyp = Math.hypot, R2 = x => Math.round(x);
const dSeg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy || 1; let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L; t = Math.max(0, Math.min(1, t)); return hyp(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const inPoly = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const dPoly = (p, P) => inPoly(p, P) ? 0 : Math.min(...P.map((a, i) => dSeg(p, a, P[(i + 1) % P.length])));
const pairs = f => { const o = []; for (let i = 0; i + 1 < f.length; i += 2) o.push([f[i], f[i + 1]]); return o; };
const base = s => String(s || '').toUpperCase().replace(/\.\d+$/, '').replace(/^\d+X/, '');
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };

// ---- kus: svetové vrcholy po prútoch, os v pôdoryse
function pieces(R) {
  return R.sol.map((S, k) => { const M = (S.members || []).map(m => ({m, W: (m.V || []).map(v => toWorld(S, v))})).filter(x => x.W.length);
    const all = M.flatMap(x => x.W); if (!all.length) return null;
    let u = S.u ? [S.u[0], S.u[1]] : [1, 0]; const ul = hyp(...u) || 1; u = [u[0] / ul, u[1] / ul]; const n = [-u[1], u[0]];
    const s = all.map(p => p[0] * u[0] + p[1] * u[1]), t = all.map(p => p[0] * n[0] + p[1] * n[1]), z = all.map(p => p[2]);
    const s0 = Math.min(...s), s1 = Math.max(...s), t0 = Math.min(...t), t1 = Math.max(...t), tc = (t0 + t1) / 2, pt = (a, b) => [u[0] * a + n[0] * b, u[1] * a + n[1] * b];
    return {k, S, tm: S.tm, b: base(S.tm), M, u, n, s0, s1, t0, t1, z0: Math.min(...z), z1: Math.max(...z), A: pt(s0, tc), B: pt(s1, tc), len: s1 - s0, lie: !!S.lie, wide: t1 - t0}; }).filter(Boolean);
}

// ---- Podlaží 1.dxf: osi väzníkov s popisom, šrafy (9 pomúrnica, 151 rovina strechy, 254 podpora)
function podlazie(z) {
  const f = `/tmp/vzdata/${z}/Podlazi1.dxf`; if (!fs.existsSync(f)) return null;
  const D = parseDxf(dxfDecode(fs.readFileSync(f))), VL = D.ents.filter(e => /^V.zn[ií]ky/i.test(e.ly || ''));
  const L = VL.filter(e => e.t === 'LINE').map(e => ({A: [e.p[0], e.p[1]], B: [e.p[2], e.p[3]]})), T = VL.filter(e => e.t === 'TEXT');
  L.forEach(l => { const u = [l.B[0] - l.A[0], l.B[1] - l.A[1]], la = hyp(...u) || 1; let best = null; T.forEach(t => { const w = [t.x - l.A[0], t.y - l.A[1]], s = (w[0] * u[0] + w[1] * u[1]) / la, d = Math.abs(w[0] * u[1] - w[1] * u[0]) / la; if (d < 60 && s > -350 && s < la + 350 && (!best || d < best.d)) best = {d, s: t.s}; }); l.mk = best ? best.s : null; l.b = base(l.mk); });   // popis stojí na predĺžení osi
  const H = c => D.hatch.filter(h => h.c === c).map(h => pairs(h.pts));
  return {axes: L, labels: T.map(t => ({x: t.x, y: t.y, s: t.s, b: base(t.s)})), pom: H(9), roof: H(151), sup: H(254)};
}

function json(z) { const f = `/tmp/vzdata/${z}/${z}.json`; if (!fs.existsSync(f)) return null; const J = {}; (JSON.parse(fs.readFileSync(f, 'utf8')).ProjectData || []).forEach(t => Object.entries(t).forEach(([k, v]) => { if (Array.isArray(v)) J[k] = (J[k] || []).concat(v); })); return J; }

// ---- konvexné telesá prútov: SAT prienik (hĺbka v mm)
function satDepth(P, Q) {
  const ax = []; const addN = W => { // normály stien konvexného telesa ≈ z trojíc bodov plôch nevieme – použijeme hlavné osi: vektory hrán × hrán
    const E = []; for (let i = 0; i < W.length; i++) for (let j = i + 1; j < W.length; j++) { const d = [W[j][0] - W[i][0], W[j][1] - W[i][1], W[j][2] - W[i][2]], l = hyp(...d); if (l > 1) E.push(d.map(x => x / l)); } return E; };
  const uniq = E => { const o = []; E.forEach(e => { if (!o.some(f => Math.abs(e[0] * f[0] + e[1] * f[1] + e[2] * f[2]) > 0.999)) o.push(e); }); return o; };
  const EP = uniq(addN(P)), EQ = uniq(addN(Q)), cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  [...EP, ...EQ].forEach(e => ax.push(e)); EP.forEach(a => EQ.forEach(b => { const c = cr(a, b), l = hyp(...c); if (l > 1e-3) ax.push(c.map(x => x / l)); }));
  let dmin = Infinity; for (const a of ax) { const pr = W => W.map(p => p[0] * a[0] + p[1] * a[1] + p[2] * a[2]); const p = pr(P), q = pr(Q);
    const o = Math.min(Math.max(...p), Math.max(...q)) - Math.max(Math.min(...p), Math.min(...q)); if (o <= 0) return 0; if (o < dmin) dmin = o; }
  return dmin;
}

const out = [];
const add = (z, co, ok, det) => out.push({z, co, ok, det});

for (const z of process.argv.slice(2)) {
  let J; try { J = await loadJob(z); } catch (e) { add(z, 'Načítanie', false, e.message); continue; }
  const R = J.R, PC = pieces(R), DX = podlazie(z), JS = json(z), W = (R.pmr.layout.walls || []).filter(w => w.poly && w.poly.length > 2);
  const trusses = PC.filter(p => !p.lie && p.M.length >= 3);

  // 1. Podlaží ↔ model: počty podľa označenia a každý popis Podlažia leží na osi kusu rovnakého označenia (iný výstup Pamiru než .pmr/MXF)
  if (DX && DX.labels.length) { const dc = {}, mc = {}; DX.labels.forEach(t => { dc[t.b] = (dc[t.b] || 0) + 1; }); PC.forEach(p => { mc[p.b] = (mc[p.b] || 0) + 1; });
    const cnt = [...new Set([...Object.keys(dc), ...Object.keys(mc)])].filter(k => (dc[k] || 0) !== (mc[k] || 0)).map(k => `${k} Podlaží ${dc[k] || 0} / model ${mc[k] || 0}`);
    const C = []; DX.labels.forEach((t, i) => PC.forEach(p => { if (p.b !== t.b) return; const L = p.len || 1, w = [t.x - p.A[0], t.y - p.A[1]], sAx = w[0] * p.u[0] + w[1] * p.u[1], lat = Math.abs(w[0] * p.n[0] + w[1] * p.n[1] - ((p.t0 + p.t1) / 2 - (p.A[0] * p.n[0] + p.A[1] * p.n[1])));
      const out = sAx < -500 ? -500 - sAx : sAx > L + 500 ? sAx - L - 500 : 0, d = Math.max(0, lat - (p.lie ? p.wide / 2 : 0)) + out; if (d < 400) C.push({i, k: p.k, d}); }));
    C.sort((x, y) => x.d - y.d); const uL = new Set(), uP = new Set(); let dmax = 0; C.forEach(c => { if (uL.has(c.i) || uP.has(c.k)) return; uL.add(c.i); uP.add(c.k); dmax = Math.max(dmax, c.d); });
    const fl = DX.labels.filter((t, i) => !uL.has(i) && mc[t.b]).map(t => t.s), fp = PC.filter(p => !uP.has(p.k) && dc[p.b]).map(p => p.tm);
    add(z, '1 Podlaží ↔ model: počty a polohy', !cnt.length && !fl.length && !fp.length, `${uL.size} popisov leží na kuse rovnakého označenia (do ${R2(dmax)} mm)` + (cnt.length ? ` · počty: ${cnt.join(', ')}` : '') + (fl.length ? ` · popis bez kusu: ${fl.slice(0, V).join(', ')}` : '') + (fp.length ? ` · kus bez popisu: ${fp.slice(0, V).join(', ')}` : '')); }
  else add(z, '1 Podlaží ↔ model: počty a polohy', true, 'Podlaží bez popisov – preskočené');

  // 2. dĺžka kusu v pôdoryse ↔ dĺžka osi v Podlaží (len typy, ktorých osi majú medzi sebou rovnakú dĺžku – inak os nie je dĺžka kusu)
  if (DX && DX.axes.length) { const bad = [], AL = {}; DX.axes.forEach(a => { if (a.b) (AL[a.b] = AL[a.b] || []).push(hyp(a.B[0] - a.A[0], a.B[1] - a.A[1])); });
    const ML = {}; trusses.forEach(p => { (ML[p.b] = ML[p.b] || []).push(p.len); });
    Object.entries(ML).forEach(([b, L]) => { const A = AL[b]; if (!A || Math.max(...A) - Math.min(...A) > 5) return; const la = med(A), lm = med(L); if (Math.abs(la - lm) > 90) bad.push(`${b} model ${R2(lm)} / os ${R2(la)}`); });
    add(z, '2 Dĺžky v pôdoryse ↔ Podlaží', !bad.length, bad.length ? bad.slice(0, V).join(' | ') + (bad.length > V ? ` (+${bad.length - V})` : '') : `dĺžky typov sedia s osami v Podlaží`); }

  // 3. väzník stojí na niečom: spodný pás prechádza aspoň dvoma podporami (stena, pomúrnica, podpora z Podlažia) alebo koncom dosadá na iný kus
  { const supP = [...W.map(w => w.poly), ...(DX ? [...DX.pom, ...DX.sup] : [])], bad = [];
    trusses.forEach(p => { const U = p.M.filter(x => /Doln|Bottom/i.test(x.m.kind || '') || /^U\d/.test(x.m.label || '')); if (!U.length) return; const UW = U.flatMap(x => x.W), uz = Math.min(...UW.map(q => q[2])); p.uz = uz;
      const ss = UW.map(q => q[0] * p.u[0] + q[1] * p.u[1]), a0 = Math.min(...ss), a1 = Math.max(...ss), tc = (p.t0 + p.t1) / 2, at = s => [p.u[0] * s + p.n[0] * tc, p.u[1] * s + p.n[1] * tc];
      let iv = 0, inS = false; for (let s = a0; s <= a1; s += 40) { const q = at(s), hit = supP.some(P => dPoly(q, P) < 5); if (hit && !inS) iv++; inS = hit; }
      const endOn = s => { const q = at(s); return PC.some(o => o.k !== p.k && o.z1 > uz - 30 && o.z0 < uz + 60 && dSeg(q, o.A, o.B) < Math.max(80, o.wide / 2 + 60)); };
      const X = (P1, P2, Q1, Q2) => { const d = (P2[0] - P1[0]) * (Q2[1] - Q1[1]) - (P2[1] - P1[1]) * (Q2[0] - Q1[0]); if (Math.abs(d) < 1e-6) return false; const t = ((Q1[0] - P1[0]) * (Q2[1] - Q1[1]) - (Q1[1] - P1[1]) * (Q2[0] - Q1[0])) / d, u = ((Q1[0] - P1[0]) * (P2[1] - P1[1]) - (Q1[1] - P1[1]) * (P2[0] - P1[0])) / d; return t > 0.02 && t < 0.98 && u >= -0.01 && u <= 1.01; };
      const cross = PC.filter(o => o.k !== p.k && o.z1 > uz - 80 && o.z1 < uz + 40 && X(at(a0), at(a1), o.A, o.B)).length;   // kus pod ním naprieč (nadstavený väzník na nižších)
      const n = iv + (endOn(a0) ? 1 : 0) + (endOn(a1) ? 1 : 0) + cross; if (n < 2) bad.push(`${p.tm} (${n} podp.) pri [${R2(at((a0 + a1) / 2)[0])}, ${R2(at((a0 + a1) / 2)[1])}]`); });
    add(z, '3 Uloženie – väzník na 2 podporách', !bad.length, bad.length ? 'málo podpôr: ' + bad.slice(0, V).join(', ') + (bad.length > V ? ` (+${bad.length - V})` : '') : `${trusses.length} väzníkov má aspoň 2 podpory`); }

  // 4. výška uloženia: väzníky na stenách majú rovnaký spodok
  { const onWall = trusses.filter(p => p.uz != null && W.some(w => dPoly(p.A, w.poly) < 200 || dPoly(p.B, w.poly) < 200)), L = {}; onWall.forEach(p => { const k = R2(p.uz / 5) * 5; L[k] = (L[k] || 0) + 1; });
    const lv = Object.entries(L).sort((a, b) => b[1] - a[1]), main = lv.length ? +lv[0][0] : 0, odd = onWall.filter(p => Math.abs(p.uz - main) > 8 && Math.abs(p.uz - main) < 600);
    add(z, '4 Výška uloženia', !odd.length, `hlavná úroveň spodku ${main} mm (${lv.length ? lv[0][1] : 0} ks)` + (odd.length ? ` · inak: ${odd.slice(0, V).map(p => `${p.tm} ${R2(p.uz)}`).join(', ')}` : '') + (lv.length > 1 ? ` · úrovne: ${lv.slice(0, 5).map(([k, n]) => k + '×' + n).join(', ')}` : '')); }

  // 5. prienik kusov v 3D (SAT na prútoch, rôzne kusy)
  { const box = x => { const a = [0, 1, 2].map(i => Math.min(...x.W.map(p => p[i]))), b = [0, 1, 2].map(i => Math.max(...x.W.map(p => p[i]))); return [a, b]; };
    const MB = PC.flatMap(p => p.M.map(x => ({p, x, bb: box(x)}))), hits = [];
    for (let i = 0; i < MB.length; i++) for (let j = i + 1; j < MB.length; j++) { const A = MB[i], B = MB[j]; if (A.p.k === B.p.k) continue;
      if ([0, 1, 2].some(d => A.bb[1][d] < B.bb[0][d] + 2 || B.bb[1][d] < A.bb[0][d] + 2)) continue; const d = satDepth(A.x.W, B.x.W); if (d > 8) hits.push({d, t: `${A.p.tm}/${A.x.m.label} × ${B.p.tm}/${B.x.m.label} ${R2(d)} mm`}); }
    hits.sort((a, b) => b.d - a.d); add(z, '5 Prienik kusov v 3D (> 8 mm)', !hits.length, hits.length ? `${hits.length} prienikov: ` + hits.slice(0, V).map(h => h.t).join(' | ') : 'kusy sa neprekrývajú'); }

  // 6. medzery v styku prútov vo väzníku (2–80 mm; väčšie = prečnievajúci koniec)
  { const bad = []; trusses.forEach(p => { const F = p.M.map(x => { const f = (x.m.F || []).find(f => f.n[2] > 0.99); return f ? f.idx.map(i => [x.m.V[i][0], x.m.V[i][1]]) : null; });
      F.forEach((P, i) => { if (!P) return; let be = null; P.forEach((a, k) => { const b = P[(k + 1) % P.length], L = hyp(b[0] - a[0], b[1] - a[1]); if (!be || L > be.L) be = {L, u: [(b[0] - a[0]) / L, (b[1] - a[1]) / L]}; });
        const s = P.map(q => q[0] * be.u[0] + q[1] * be.u[1]); [Math.min(...s), Math.max(...s)].forEach(se => { const E = P.filter((q, k) => Math.abs(s[k] - se) < 20);
          const out = se === Math.max(...s) ? 1 : -1, ec = [E.reduce((t, q) => t + q[0], 0) / E.length, E.reduce((t, q) => t + q[1], 0) / E.length];
          const ahead = F.some((Q, j) => Q && j !== i && Q.some(q => { const w = [(q[0] - ec[0]) * out, (q[1] - ec[1]) * out]; return w[0] * be.u[0] + w[1] * be.u[1] > 1 && hyp(...w) < 120; }));
          const d = Math.min(...E.map(q => Math.min(...F.filter((Q, j) => Q && j !== i).map(Q => dPoly(q, Q))))); if (ahead && d > 2 && d < 80) bad.push(`${p.tm}/${p.M[i].m.label} ${R2(d)} mm`); }); }); });
    const u = [...new Set(bad)]; add(z, '6 Styky prútov vo väzníku (medzera 2–80 mm)', !u.length, u.length ? u.slice(0, V).join(', ') + (u.length > V ? ` (+${u.length - V})` : '') : 'prúty na seba dosadajú'); }

  // 7. rozostupy rovnobežných väzníkov v rade
  { const G = []; trusses.forEach(p => { const g = G.find(g => Math.abs(g.u[0] * p.u[1] - g.u[1] * p.u[0]) < 0.01); if (g) g.L.push(p); else G.push({u: p.u, L: [p]}); }); const bad = [];
    G.forEach(g => { const L = g.L.map(p => ({p, t: ((p.A[0] + p.B[0]) / 2) * -g.u[1] + ((p.A[1] + p.B[1]) / 2) * g.u[0], s0: p.A[0] * g.u[0] + p.A[1] * g.u[1]})).sort((a, b) => a.t - b.t);
      const gaps = []; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], ov = Math.min(a.p.s1, b.p.s1) - Math.max(a.p.s0, b.p.s0); if (ov > 300 && b.t - a.t > 80) gaps.push({d: b.t - a.t, a: a.p.tm, b: b.p.tm}); }
      const m = med(gaps.map(x => x.d)); gaps.forEach(x => { if (m && x.d > 1.25 * m + 50) bad.push(`${x.a}–${x.b} ${R2(x.d)} (bežne ${R2(m)})`); }); });
    add(z, '7 Rozostupy väzníkov', !bad.length, bad.length ? 'väčšia medzera: ' + bad.slice(0, V).join(', ') : 'rozostupy v radoch rovnomerné'); }

  // 8. sklony rovín JSON ↔ sklony horných pásov v modeli
  if (JS && JS.SURFACES_TABLE && JS.SURFACES_TABLE.length) { const pj = [...new Set(JS.SURFACES_TABLE.map(s => +(+s.PITCH).toFixed(1)).filter(x => x > 0.5))];
    const pm = new Set(); trusses.forEach(p => p.M.forEach(x => { if (!/Horn|Top|O\d/i.test((x.m.kind || '') + ' ' + x.m.label)) return; const f = (x.m.F || []).find(f => f.n[2] > 0.99); if (!f) return; const P = f.idx.map(i => x.m.V[i]); let be = null;
      P.forEach((a, k) => { const b = P[(k + 1) % P.length], L = hyp(b[0] - a[0], b[1] - a[1]); if (!be || L > be.L) be = {L, a, b}; }); if (be.L > 600) pm.add(+(Math.abs(Math.atan2(be.b[1] - be.a[1], be.b[0] - be.a[0]) * 180 / Math.PI) % 180).toFixed(1)); }));
    const PM = [...pm].map(a => a > 90 ? 180 - a : a), miss = pj.filter(a => !PM.some(b => Math.abs(a - b) < 0.6));
    add(z, '8 Sklony JSON ↔ horné pásy', !miss.length, `JSON ${pj.join('°, ')}°` + (miss.length ? ` · v modeli chýba sklon ${miss.join('°, ')}°` : ' · všetky sú v modeli')); }

  // 9. plocha strechy: JSON (spolu) ↔ JSON (roviny) ↔ .pmr roviny / cos sklonu
  if (JS && JS.SURFACES_TABLE) { const S = JS.SURFACES_TABLE, sumA = S.reduce((t, s) => t + (+s.AREA || 0), 0), tot = +((JS.GeneralData || [])[0] || {}).ROOF_SURFACE_AREA || 0;
    const area = P => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0) / 2) / 1e6;
    const plan = (R.pmr.layout.rfaces || []).reduce((t, P) => t + area(P), 0), planJ = S.reduce((t, s) => t + (+s.AREA || 0) * Math.cos((+s.PITCH || 0) * Math.PI / 180), 0);
    const dxr = DX ? DX.roof.reduce((t, P) => t + area(P), 0) : 0, ok = Math.abs(sumA - tot) < 0.02 * tot + 0.5;   // Podlaží a .pmr len pre informáciu (šrafy nemusia pokryť všetky roviny, .pmr má roviny viackrát)
    add(z, '9 Plocha strechy', ok, `JSON spolu ${tot.toFixed(1)} m², súčet rovín ${sumA.toFixed(1)} m² · pôdorys: JSON ${planJ.toFixed(1)}, Podlaží ${dxr.toFixed(1)}, .pmr ${plan.toFixed(1)} m²`); }

  // 10. rovnaké typy: všetky kusy jedného označenia majú rovnakú dĺžku, výšku a spodok
  { const T = {}; PC.forEach(p => { (T[p.tm] = T[p.tm] || []).push(p); }); const bad = [];
    Object.entries(T).forEach(([tm, L]) => { if (L.length < 2) return; const l = med(L.map(p => p.len)), h = med(L.map(p => p.z1 - p.z0));
      L.forEach(p => { if (Math.abs(p.len - l) > 5 || Math.abs(p.z1 - p.z0 - h) > 5) bad.push(`${tm} dĺžka ${R2(p.len)}/${R2(l)}, výška ${R2(p.z1 - p.z0)}/${R2(h)}`); }); });
    add(z, '10 Rovnaké typy – rovnaký tvar', !bad.length, bad.length ? [...new Set(bad)].slice(0, V).join(' | ') : 'všetky kusy jedného typu sú rovnaké'); }
}

let cur = ''; out.forEach(o => { if (o.z !== cur) { cur = o.z; const L = out.filter(x => x.z === cur); console.log(`\n${cur}: ${L.filter(x => x.ok).length}/${L.length} ✓`); } console.log(`  ${o.ok ? '✓' : '✗'} ${o.co} | ${o.det}`.slice(0, 600)); });
const B = {}; out.forEach(o => { B[o.co] = B[o.co] || [0, 0]; B[o.co][o.ok ? 0 : 1]++; }); console.log('\nPODĽA KONTROLY (✓/✗):'); Object.entries(B).forEach(([k, v]) => console.log(`  ${k}: ${v[0]} / ${v[1]}`));
