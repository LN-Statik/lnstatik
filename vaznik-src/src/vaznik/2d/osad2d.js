// Automatický návrh symbolov spojov v pôdoryse 2D (z DXF Pamiru). Pravidlá: SPOJE_PRAVIDLA.md – „Návrh výkresu spojov do CAD“ (3. 12., podľa opravy „Podľa 1“: 153/153).
// Vstup: parseDxf(); osi kusov = LINE vo vrstve Väzníky_*, popis (TEXT) 75 mm pod osou; steny = ostatné čiary a polyčiary.
// Výstup: [{n, x, y, r, m}] – n = blok (B01…), r = otočenie °, m = zrkadlo (mierka x = −1).
const V = (x, y) => ({x, y}), sub = (a, b) => V(a.x - b.x, a.y - b.y), add = (a, b) => V(a.x + b.x, a.y + b.y), mul = (a, k) => V(a.x * k, a.y * k);
const dot = (a, b) => a.x * b.x + a.y * b.y, len = a => Math.hypot(a.x, a.y), nrm = a => mul(a, 1 / (len(a) || 1)), crs = (a, b) => a.x * b.y - a.y * b.x;
import {pfxOf} from '../vystupy/predpony.js';
export const isTrussLayer = ly => /^v[äa]zn[íi]k/i.test(ly || '');
// druh kusu = predpona z dohodnutej tabuľky (Nastavenia → Skratky), presná zhoda úvodných písmen (4. 12.)
export const kindOf = mk => pfxOf(mk) || '?';

// osi kusov s popisom (mk) a druhom (k)
export function pieces(D) {
  const lines = [];
  D.ents.forEach((e, ei) => { if (e.t !== 'LINE' || !isTrussLayer(e.ly)) return; const a = V(e.p[0], e.p[1]), b = V(e.p[2], e.p[3]), d = sub(b, a); if (len(d) < 50) return; lines.push({a, b, u: nrm(d), len: len(d), mk: null, ei}); });
  // iný export Pamiru (výkres krovu): kus = uzavretý obrys (obdĺžnik, šikmé konce) → os = stredná čiara obrysu v smere najdlhšej hrany
  D.ents.forEach(e => { if ((e.t !== 'LWPOLYLINE' && e.t !== 'POLYLINE') || !e.cl || !isTrussLayer(e.ly) || e.p.length < 8) return; const P = []; for (let i = 0; i + 1 < e.p.length; i += 2) P.push(V(e.p[i], e.p[i + 1]));
    let u = null, best = 0; P.forEach((q, i) => { const d = sub(P[(i + 1) % P.length], q), l = len(d); if (l > best) { best = l; u = nrm(d); } }); if (!u) return;
    const n = V(-u.y, u.x), S = P.map(q => dot(q, u)), N = P.map(q => dot(q, n)), s0 = Math.min(...S), s1 = Math.max(...S), t0 = Math.min(...N), t1 = Math.max(...N), w = t1 - t0;
    if (w < 20 || w > 300 || s1 - s0 < 300) return; const tm = (t0 + t1) / 2, a = add(mul(u, s0), mul(n, tm)), b = add(mul(u, s1), mul(n, tm)); lines.push({a, b, u, len: s1 - s0, mk: null, w}); });
  const T = D.ents.filter(e => (e.t === 'TEXT' || e.t === 'MTEXT') && isTrussLayer(e.ly) && e.s);
  const par = (r, l) => Math.abs(Math.abs(Math.cos(r) * l.u.x + Math.sin(r) * l.u.y) - 1) < 0.02, dper = (p, l) => Math.abs(crs(sub(p, l.a), l.u));
  const cx = lines.reduce((s, l) => s + (l.a.x + l.b.x) / 2, 0) / (lines.length || 1), cy = lines.reduce((s, l) => s + (l.a.y + l.b.y) / 2, 0) / (lines.length || 1), C = V(cx, cy);
  T.forEach(t => { const p = V(t.x, t.y), r = (t.r || 0) * Math.PI / 180; let best = null; const cand = [];
    lines.forEach(l => { const w = sub(p, l.a), s = dot(w, l.u), dp = dper(p, l), out = s < 0 ? -s : s > l.len ? s - l.len : 0;
      if (dp < 250 && out < 1500 && par(r, l)) { const nu = V(-Math.sin(r), Math.cos(r)), sd = dot(sub(l.a, p), nu), sc = Math.min(Math.abs(sd - 75), Math.abs(sd) + 10) + out * 0.2; cand.push([sc, l]); } });      /* Pamir píše popis 75 mm pod osou kusu (os ako čiara), vo výkrese krovu stredom na osi (obrys) */
    cand.sort((a, b) => a[0] - b[0]); best = cand.find(c => !c[1].mk && c[0] < cand[0][0] + 25) || cand[0] || null;      /* rovnako dobrý kus bez popisu má prednosť (K2 na osi vs N4 45 mm vedľa, 26ZK037) */
    if (t.s.startsWith('NK')) { const Cs = lines.filter(l => { if (!par(r, l) || dper(p, l) >= 250) return false; const s = dot(sub(p, l.a), l.u); return (s < 0 ? -s : s > l.len ? s - l.len : 0) < 1500; }); if (Cs.length) best = [0, Cs.reduce((m, l) => len(sub(mul(add(l.a, l.b), 0.5), C)) < len(sub(mul(add(m.a, m.b), 0.5), C)) ? l : m)]; }      /* NK: popis pri PN – patrí úseku bližšie k stredu */
    if (best && (!best[1].mk || t.s.startsWith('NK'))) best[1].mk = t.s.trim(); });
  for (let it = 0; it < 5; it++) lines.forEach(l => { if (l.mk) return;      // úseky tej istej osi dedia popis
    for (const o of lines) { if (!o.mk || Math.abs(Math.abs(dot(o.u, l.u)) - 1) > 1e-3 || dper(l.a, o) > 5) continue; const s1 = Math.min(dot(sub(l.a, o.a), o.u), dot(sub(l.b, o.a), o.u)), s2 = Math.max(dot(sub(l.a, o.a), o.u), dot(sub(l.b, o.a), o.u)); if (s1 <= o.len + 60 && s2 >= -60) { l.mk = o.mk; break; } } });
  lines.forEach(l => { l.k = kindOf(l.mk); });
  return {lines, C};
}
// úseky stien (všetko mimo vrstvy väzníkov)
function walls(D) { const S = [];
  D.ents.forEach(e => { if (isTrussLayer(e.ly)) return;
    if (e.t === 'LINE') S.push({a: V(e.p[0], e.p[1]), b: V(e.p[2], e.p[3])});
    else if (e.t === 'LWPOLYLINE' || e.t === 'POLYLINE') { const P = []; for (let i = 0; i + 1 < e.p.length; i += 2) P.push(V(e.p[i], e.p[i + 1])); if (e.cl && P.length) P.push(P[0]); for (let i = 0; i + 1 < P.length; i++) S.push({a: P[i], b: P[i + 1]}); } });
  S.forEach(s => { s.len = len(sub(s.b, s.a)); }); return S; }
function inter(l1, l2, ext = 5) {
  const p = l1.a, r = sub(l1.b, l1.a), q = l2.a, s = sub(l2.b, l2.a), den = crs(r, s); if (Math.abs(den) < 1e-6) return null;
  const t = crs(sub(q, p), s) / den, u = crs(sub(q, p), r) / den, L1 = l1.len || len(r), L2 = l2.len || len(s);
  return -ext / L1 <= t && t <= 1 + ext / L1 && -ext / L2 <= u && u <= 1 + ext / L2 ? [add(p, mul(r, t)), t, u] : null;
}
const deg = a => ((a % 360) + 360) % 360;

export function autoSymbols(D) {
  const {lines, C} = pieces(D), S = walls(D), ins = [];
  const put = (n, p, m = false, r = 0) => { if (ins.some(q => q.n === n && Math.hypot(q.x - p.x, q.y - p.y) < 30)) return; ins.push({n, x: p.x, y: p.y, r: deg(r), m}); };
  // D02: kus cez stenu – stred dvojice čiar steny 145 mm (kolmo; šikmý kus ich pretína ďalej od seba), všetky dvojice na kuse; kus musí čiaru naozaj pretnúť (koniec presne na líci steny nie – V7 v „Podľa 1“)
  lines.forEach(l => { if (['W', 'G', 'K', '?'].includes(l.k)) return; const H = [];
    S.forEach(o => { if (o.len < 100) return; const r = inter(l, o, 0), c = Math.abs(dot(nrm(sub(o.b, o.a)), l.u)), e = 2 / l.len; if (r && c < 0.97 && r[1] > e && r[1] < 1 - e) H.push([...r, Math.sqrt(Math.max(0, 1 - c * c))]); });
    H.sort((a, b) => a[1] - b[1]); const used = new Set();
    for (let i = 0; i < H.length; i++) for (let j = i + 1; j < H.length; j++) { if (used.has(i) || used.has(j)) continue;
      if (Math.abs(H[i][3] - H[j][3]) < 0.02 && Math.abs(len(sub(H[i][0], H[j][0])) * H[i][3] - 145) < 4) { used.add(i); used.add(j); const p = mul(add(H[i][0], H[j][0]), 0.5), right = p.x > C.x, top = p.y > C.y, vert = Math.abs(l.u.y) > 0.9, hor = Math.abs(l.u.x) > 0.9;
        const [m, r] = hor ? [right, 0] : vert ? [top, top ? 180 : 0] : [(right && !top) || (top && !right), top ? 180 : 0]; put('D02', p, m, r); } } });
  const girder = v => lines.some(n => n.k === 'N' && (() => { const q = inter(n, v, 0); return q && q[1] > 0.02 && q[1] < 0.98 && q[2] > 0.01 && q[2] < 0.99; })());   // valbový väzník = cez neho prechádza námetok
  // E01: krokva × väzník; B01: nárožná krokva × väzník / krokva; väzník križuje nárožný väzník
  lines.forEach(l1 => lines.forEach(l2 => { if (l1 === l2) return; const r = inter(l1, l2, 0); if (!r) return;
    if (l1.k === 'K' && l2.k === 'V') put('E01', r[0]);
    if (l1.k === 'NK' && (l2.k === 'V' || l2.k === 'K')) put('B01', r[0]);
    if (l1.k === 'PN' && l2.k === 'V' && r[1] > 0.02 && r[1] < 0.98 && r[2] > 0.02 && r[2] < 0.98) { const uA = r[1] < 0.5 ? l1.u : mul(l1.u, -1);
      if (girder(l2)) put('B03', add(r[0], mul(uA, 96)), false, Math.atan2(uA.y, uA.x) * 180 / Math.PI + 90); else put('B01', r[0]); } }));   // nárožák cez prvý valbový väzník (ten, cez ktorý idú námetky) = B03 96 mm od stretu k dlhšej časti PN; cez ďalšie väzníky B01 (7. 12., SM.dwg 26ZK037 / 054)
  // napájací prechádza cez väzník → E01 hore (ak vedľa – krokva 45 mm – už E01 nie je) + D05 dole: uholník v kúte, 45 mm od stretu k dlhšej časti N a 45 mm vpravo, otočený o 90° (7. 12., SM.dwg 8 zákaziek: 60/60 rovnako)
  //   D05 len na prvom väzníku od steny (tam končí spodný pás N); na ďalšom, cez ktorý ide už len horný pás, iba E01 (26ZK176)
  lines.forEach(l1 => { if (l1.k !== 'N') return; const X = [];
    lines.forEach(l2 => { if (l2.k !== 'V') return; const r = inter(l1, l2, 0); if (!r || r[1] <= 0.02 || r[1] >= 0.98) return;
      if (!ins.some(q => q.n === 'E01' && Math.hypot(q.x - r[0].x, q.y - r[0].y) < 80)) put('E01', r[0]); if (r[2] > 0.01 && r[2] < 0.99) X.push(r); });
    const r = X.sort((a, b) => Math.min(b[1], 1 - b[1]) - Math.min(a[1], 1 - a[1]))[0];
    if (r) { const uA = r[1] < 0.5 ? l1.u : mul(l1.u, -1), nR = V(uA.y, -uA.x); put('D05', add(add(r[0], mul(uA, 45)), mul(nR, 45)), false, Math.atan2(uA.y, uA.x) * 180 / Math.PI + 90); } });
  // krokva končí na líci väzníka (nie cez) → D04: 1 uholník 45 mm od stretu po krokve a 45 mm bokom (7. 12., SM.dwg)
  lines.forEach(l => { if (l.k !== 'K') return; [l.a, l.b].forEach(end => lines.forEach(o => { if (o.k !== 'V') return; const r = inter(l, o, 60); if (!r) return; const dE = len(sub(r[0], end)); if (dE > 40 || r[2] < 0.01 || r[2] > 0.99) return;
    const far = end === l.a ? l.b : l.a, uA = nrm(sub(far, end)), nR = V(uA.y, -uA.x); put('D04', add(add(r[0], mul(uA, 45)), mul(nR, 45)), false, Math.atan2(uA.y, uA.x) * 180 / Math.PI + 270); })); });
  // okapová fošňa končí na námetku / väzníku / inej fošni → B02 (2× THT) na konci fošne (7. 12., SM.dwg)
  lines.forEach(l => { if (l.k !== 'O') return; [l.a, l.b].forEach(end => { if (lines.some(o => o !== l && ['N', 'V', 'PN', 'O'].includes(o.k) && (() => { const w = sub(end, o.a), s = dot(w, o.u); return Math.abs(crs(w, o.u)) < 40 && s > -40 && s < o.len + 40; })())) put('B02', end, false, Math.atan2(l.u.y, l.u.x) * 180 / Math.PI); }); });
  // PN končí na nárožnej krokve (NK začína skôr, prekrytie) = predĺženie horného pásu nárožáku → C01 zavetrovací pás za koncom PN (7. 12., SM.dwg: 13–344 mm za koncom, berieme 200; predtým B01)
  lines.forEach(l => { if (l.k !== 'PN') return; [l.a, l.b].forEach(end => lines.forEach(o => { if (o.k !== 'NK') return; const w = sub(end, o.a), s = dot(w, o.u), d = Math.abs(crs(w, o.u));
    if (d < 20 && s > -20 && s < o.len + 20 && len(sub(end, mul(add(l.a, l.b), 0.5))) > 100) { const out = nrm(sub(end, end === l.a ? l.b : l.a)); put('C01', add(end, mul(out, 200)), false, Math.atan2(out.y, out.x) * 180 / Math.PI); } })); });
  // konce kusov: B03 (N/V na PN), B01 (K/NK na NK; PN → NK), D05 + B02 (N zavesený na V)
  lines.forEach(l => { if (!['N', 'V', 'NK', 'K'].includes(l.k)) return;
    [l.a, l.b].forEach(end => lines.forEach(o => { if (o === l) return;
      if (o.k === 'NK' && (l.k === 'K' || l.k === 'NK')) { const r = inter(l, o, 120); if (r && len(sub(r[0], end)) < 120) put('B01', r[0]); }      /* v priesečníku osí (aj vrchol valby) */
      const w = sub(end, o.a), s = dot(w, o.u), d = Math.abs(crs(w, o.u)); if (d > 40 || s < -40 || s > o.len + 40) return;
      const dEnd = Math.min(len(sub(end, o.a)), len(sub(end, o.b)));
      const overV = l.k === 'N' && lines.some(v => { if (v.k !== 'V') return false; const q = inter(l, v, 0); return q && q[1] > 0.02 && q[1] < 0.98 && q[2] > 0.01 && q[2] < 0.99; });   // námetok už prešiel cez väzník → k PN len horný pás
      if (o.k === 'PN' && overV && dEnd > 60) { put('B01', end, false, Math.atan2(l.u.y, l.u.x) * 180 / Math.PI + 90); return; }   // = B01 2× THT na konci N (7. 12., SM.dwg)
      if (o.k === 'PN' && (l.k === 'N' || l.k === 'V') && dEnd > 60) { const far = end === l.a ? l.b : l.a, dj = nrm(sub(far, end)), orth = Math.abs(dj.x) < 1e-3 || Math.abs(dj.y) < 1e-3;
        const tip = len(sub(o.a, C)) < len(sub(o.b, C)) ? o.a : o.b, dp = nrm(sub(tip, end)), cr = crs(dj, dp), m = orth ? cr > 0 : cr < 0;      /* zrkadlo podľa strany k vrcholu nárožia */
        put('B03', add(end, mul(dj, orth ? 133 : 149)), m, Math.atan2(dj.y, dj.x) * 180 / Math.PI + 90); }
      if (o.k === 'PN' && l.k === 'NK' && dEnd < 60) put('B01', end);
      if (o.k === 'V' && l.k === 'N') { const j = sub(mul(add(l.a, l.b), 0.5), end), n0 = V(-o.u.y, o.u.x), n1 = mul(n0, dot(j, n0) > 0 ? 1 : -1);
        put('D05', add(add(end, mul(o.u, 110)), mul(n1, 72))); put('B02', add(sub(add(end, mul(o.u, 130)), mul(n1, 90)), V(0, 0))); } })); });
  // dva väzníky V na jednej osi sa prekrývajú (nadpojenie, 300–2000 mm) → G01 (2× THT Ø8) na oboch koncoch prekrytia (7. 12., SM.dwg 26ZK159 / 176)
  lines.forEach((l, i) => lines.forEach((o, j) => { if (j <= i || l.k !== 'V' || o.k !== 'V' || Math.abs(Math.abs(dot(l.u, o.u)) - 1) > 1e-3 || Math.abs(crs(sub(o.a, l.a), l.u)) > 5) return;
    const s1 = dot(sub(o.a, l.a), l.u), s2 = dot(sub(o.b, l.a), l.u), a0 = Math.max(0, Math.min(s1, s2)), a1 = Math.min(l.len, Math.max(s1, s2)), ov = a1 - a0; if (ov < 300 || ov > 2000) return;
    const r = Math.atan2(l.u.y, l.u.x) * 180 / Math.PI; put('G01', add(l.a, mul(l.u, a0)), true, r); put('G01', add(l.a, mul(l.u, a1)), false, r + 180);   /* zrkadlenie podľa SM.dwg 26ZK159 */ }));
  // zavetrovací väzník W ležiaci 82 mm vedľa väzníka V (aj nepomenovaná čiara na tom mieste): F07 = THT cez pás V do W – 150 mm od oboch koncov a medzi nimi rovnomerne, krok ≤ 900 mm (7. 12., SM.dwg 26ZK147 / 153 / 159)
  lines.forEach(l => { if (!['W', '?'].includes(l.k) || l.len < 1000) return; const nx = lines.some(o => o.k === 'V' && Math.abs(Math.abs(dot(o.u, l.u)) - 1) < 0.01 && (() => { const d = Math.abs(crs(sub(l.a, o.a), o.u)); return d > 75 && d < 90; })() && (() => { const s1 = dot(sub(l.a, o.a), o.u), s2 = dot(sub(l.b, o.a), o.u); return Math.max(s1, s2) > 0 && Math.min(s1, s2) < o.len; })()); if (!nx) return;
    const g = Math.max(0, Math.ceil((l.len - 124) / 900) - 2), st = (l.len - 124) / (g + 2), S = [150]; for (let k = 1; k <= g + 1; k++) S.push(62 + k * st); S.push(l.len - 150); const r = Math.atan2(l.u.y, l.u.x) * 180 / Math.PI + 90;   /* súmerne: krok = (L − 124)/(medzier + 2) ≤ 900 (2488/3983/4513/4708 sedí) */
    S.forEach(t => { const p = add(l.a, mul(l.u, t)); if (!ins.some(q => q.n === 'F07' && Math.hypot(q.x - p.x, q.y - p.y) < 5)) ins.push({n: 'F07', x: p.x, y: p.y, r: deg(r), m: false}); }); });
  // štítový väzník leží pozdĺž pomúrnice (stred osi vo výplni 9): miesto D02 na ňom = 1 uholník D05 z vnútornej strany (zvonka OSB), 44 mm od osi k stredu stavby (7. 12., 26ZK153 / 159 / 138)
  const POM = (D.hatch || []).filter(h => h.c === 9).map(h => { const P = []; for (let i = 0; i + 1 < h.pts.length; i += 2) P.push(V(h.pts[i], h.pts[i + 1])); return P; });
  const inP = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) c = !c; } return c; };
  if (POM.length) ins.forEach(q => { if (q.n !== 'D02') return; const p = V(q.x, q.y);
    const dir = P => { let du = null, bl = 0; P.forEach((a, i) => { const d = sub(P[(i + 1) % P.length], a), L = len(d); if (L > bl) { bl = L; du = nrm(d); } }); return {du, bl}; };
    const Pp = POM.find(P => inP(p, P)); if (!Pp || dir(Pp).bl > 400) return;   // spoj na krátkom kuse pomúrnice naprieč (styk pod štítom), nie na bežnej stene
    const g = lines.find(l => ['V', 'W', 'G'].includes(l.k) && Math.abs(crs(sub(p, l.a), l.u)) < 5 && POM.some(P => inP(mul(add(l.a, l.b), 0.5), P) && Math.abs(dot(l.u, dir(P).du)) > 0.95)); if (!g) return;   // väzník leží pozdĺž pomúrnice
    const n = V(-g.u.y, g.u.x), nI = dot(sub(C, p), n) > 0 ? n : mul(n, -1), np = add(p, mul(nI, 44)); q.n = 'D05'; q.x = np.x; q.y = np.y; q.r = deg(Math.atan2(g.u.y, g.u.x) * 180 / Math.PI); q.m = false; });
  { const PA = pamirAnchors(D); PA.forEach(c => put('A01', c));      /* kotvy nakreslené v Pamire (X) */
    if (!PA.length) anchors2d(D, lines).forEach(c => put('A01', c)); }
  return ins;
}
/* A01 v 2D (11. 12., naučené z 9 ručných výkresov SM.dwg – 283 kotiev): kotva leží na osi pomúrnice (pás 110–200 mm v pôdoryse), v strede poľa medzi
   susednými kusmi, ktoré pomúrnicu pretínajú (pomer 0,5: 196 z 250), v každom druhom poli od začiatku pásu; pri párnom počte polí aj v poslednom poli (oba rohy majú kotvu). */
function anchors2d(D, lines) { const out = [];
  D.ents.forEach(e => { if (e.t !== 'LWPOLYLINE' || !e.p || e.p.length !== 8 || (e.ly && isTrussLayer(e.ly))) return; const P = [0, 1, 2, 3].map(i => [e.p[2 * i], e.p[2 * i + 1]]), E = P.map((a, i) => Math.hypot(P[(i + 1) % 4][0] - a[0], P[(i + 1) % 4][1] - a[1]));
    const ar = Math.abs(P.reduce((t, p, k) => { const q = P[(k + 1) % 4]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, k = E[0] + E[2] > E[1] + E[3] ? 0 : 1, Lx0 = (E[k] + E[k + 2]) / 2, w = ar / (Lx0 || 1);
    if (w < 110 || w > 200 || Lx0 < 3 * w) return; const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], A = m(P[(k + 1) % 4], P[(k + 2) % 4]), B = m(P[(k + 3) % 4], P[k]), d = [B[0] - A[0], B[1] - A[1]], Lx = Math.hypot(...d), u = [d[0] / Lx, d[1] / Lx], X = [];
    lines.forEach(l => { if (!l.mk || l.k === '?') return; const d1 = [l.b.x - l.a.x, l.b.y - l.a.y], den = d1[0] * d[1] - d1[1] * d[0]; if (Math.abs(den) < 1e-6 * Math.hypot(...d1) * Lx) return;
      const w0 = [A[0] - l.a.x, A[1] - l.a.y], t1 = (w0[0] * d[1] - w0[1] * d[0]) / den, t2 = (w0[0] * d1[1] - w0[1] * d1[0]) / den; if (t1 < -0.02 || t1 > 1.02 || t2 < -0.01 || t2 > 1.01) return; X.push(t2 * Lx); });
    const T = [0, ...X.sort((a, b) => a - b), Lx].filter((t, i, Q) => !i || t - Q[i - 1] > 60), F = []; for (let i = 0; i + 1 < T.length; i++) F.push([T[i], T[i + 1]]);
    const sel = F.filter((f, i) => i % 2 === 0); if (F.length > 1 && F.length % 2 === 0) sel.push(F[F.length - 1]);
    sel.forEach(f => { const t = (f[0] + f[1]) / 2; out.push(V(A[0] + u[0] * t, A[1] + u[1] * t)); }); });
  return out; }
// symboly, ktoré už vo výkrese sú (INSERT s menom bloku z katalógu) → upraviteľné
export function symbolsIn(D, names) { return D.ents.filter(e => e.t === 'INSERT' && names.includes(e.n)).map(e => ({n: e.n, x: e.x, y: e.y, r: deg(e.r || 0), m: e.sx < 0})); }

// kotvy nakreslené v Pamire 2D značkou (3. 12. používateľ): „X“ z dvoch krátkych čiar so spoločným stredom, navzájom kolmých → stred = kotva A01
export function pamirAnchors(D, ents) { const S = []; D.ents.forEach((e, ei) => { if (e.t !== 'LINE') return; const a = V(e.p[0], e.p[1]), b = V(e.p[2], e.p[3]), L = len(sub(b, a)); if (L < 80 || L > 600) return; S.push({m: mul(add(a, b), 0.5), u: nrm(sub(b, a)), L, ei}); });
  const out = []; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { const A = S[i], B = S[j]; if (len(sub(A.m, B.m)) > 15 || Math.abs(dot(A.u, B.u)) > 0.25 || Math.abs(A.L - B.L) > 0.3 * Math.max(A.L, B.L)) continue;
    const c = mul(add(A.m, B.m), 0.5); if (ents) { ents.add(A.ei); ents.add(B.ei); } if (!out.some(o => len(sub(o, c)) < 50)) out.push(c); }
  return out; }

// SITUÁCIA symbolu (popis ako v Exceli – hárok Vstup: „Pripojenie väzníka k pomúrnici“…): podľa kusov, ktoré sa v mieste symbolu stretávajú
export const SIT_HU = {'Kotvenie pomúrnice k vencu': 'Talpszelemen rögzítése a koszorúhoz', 'Pripojenie väzníka k pomúrnici': 'Rácsostartók rögzítése a talpszelemenhez', 'Pripojenie štítového väzníka k pomúrnici': 'Oromfali rácsostartó rögzítése a talpszelemenhez',
  'Pripojenie námetku k pomúrnici': 'Fióktartók rögzítése a koszorúhoz', 'Pripojenie námetku k väzníku pri spodnom páse': 'Fióktartók rögzítése a rácsostartóhoz - alsó öv', 'Pripojenie námetku k väzníku pri hornom páse': 'Fióktartók rögzítése a rácsostartóhoz - felső öv',
  'Pripojenie námetku k nárožáku pri spodnom a hornom páse': 'Fióktartók rögzítése az éltartóhoz - alsó + felső öv', 'Pripojenie horného pása námetku k nárožnej krokve': 'Fióktartó rögzítése az élszarufához', 'Pripojenie nárožáku k pomúrnici': 'Éltartók rögzítése a koszorúhoz',
  'Pripojenie nárožáku k väzníku pri spodnom aj hornom páse': 'Éltartók rögzítése a rácsostartóhoz - alsó + felső öv', 'Predĺženie horného pásu nárožáku nárožnou krokvou': 'Élszarufa hosszabbítása', 'Pripojenie nárožnej krokvy k väzníku': 'Élszarufák rögzítése rácsostartóhoz',
  'Spojenie nárožných krokiev pri hrebeni': 'Élszarufák összekötése a csúcsban', 'Pripojenie krokvy k väzníku': 'Szarufák rögzítése rácsostartóhoz', 'Pripojenie krokvy k nárožnej krokve': 'Szarufák rögzítése élszarufához',
  'Pripojenie vertikálneho zavetrovacieho väzníka k väzníku': 'Függőleges szélrács rögzítése a rácsostartókhoz', 'Pripojenie zavetrovacieho väzníka k hornému pásu väzníka': 'Ferde szélrács rögzítése a rácsostartókhoz', 'Pripojenie zavetrovacieho väzníka k hornému pásu väzníka cez OSB': 'Ferde szélrács rögzítése a rácsostartókhoz OSB-n keresztül',
  'Spojenie väzníka s väzníkom pri hornom páse': 'Rácsostartó rögzítése másik rácsostartóhoz - felső öv', 'Napojenie väzníka k väzníku pri spodnom páse': 'Rácsostartó rögzítése másik rácsostartóhoz - alsó öv'};
export function situations(D, syms) { const {lines} = pieces(D);
  const at = s => { const p = V(s.x, s.y), K = new Set(); lines.forEach(l => { if (l.k === '?') return; const w = sub(p, l.a), t = dot(w, l.u), d = Math.abs(crs(w, l.u)); if (d < 160 && t > -200 && t < l.len + 200) K.add(l.k); }); return K; };
  return syms.map(s => { const K = at(s), g = s.n[0], has = k => K.has(k);
    if (g === 'A') return 'Kotvenie pomúrnice k vencu';
    if (g === 'F') return /^F0[1-6]$/.test(s.n) ? 'Pripojenie vertikálneho zavetrovacieho väzníka k väzníku' : s.n === 'F08' ? 'Pripojenie zavetrovacieho väzníka k hornému pásu väzníka cez OSB' : 'Pripojenie zavetrovacieho väzníka k hornému pásu väzníka';
    if (g === 'E') return has('K') ? 'Pripojenie krokvy k väzníku' : has('N') ? 'Pripojenie námetku k väzníku pri hornom páse' : 'Pripojenie krokvy k väzníku';
    if (s.n === 'D05') return 'Pripojenie námetku k väzníku pri spodnom páse';
    if (s.n === 'B02') return 'Pripojenie námetku k väzníku pri hornom páse';
    if (g === 'D') return has('PN') ? 'Pripojenie nárožáku k pomúrnici' : has('N') ? 'Pripojenie námetku k pomúrnici' : has('W') || has('G') ? 'Pripojenie štítového väzníka k pomúrnici' : 'Pripojenie väzníka k pomúrnici';
    if (s.n === 'B03' || s.n === 'B05') return has('N') ? 'Pripojenie námetku k nárožáku pri spodnom a hornom páse' : 'Pripojenie nárožáku k väzníku pri spodnom aj hornom páse';
    if (g === 'B') { if (has('NK') && has('K')) return 'Pripojenie krokvy k nárožnej krokve'; if (has('NK') && has('PN')) return 'Predĺženie horného pásu nárožáku nárožnou krokvou'; if (has('NK') && has('V')) return 'Pripojenie nárožnej krokvy k väzníku'; if (has('NK')) return 'Spojenie nárožných krokiev pri hrebeni'; if (has('N')) return 'Pripojenie horného pása námetku k nárožnej krokve'; }
    return null; }); }
