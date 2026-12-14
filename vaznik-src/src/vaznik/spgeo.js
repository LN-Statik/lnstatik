// ================================================================== SPOJE – 3D tvar kusov a typy spojov z kusov (recept s presnou polohou)
// Kus v ráme kusu: počiatok = bod na ploche (hlava skrutky, ohyb uhoľníka), D = os do dreva, R = smer na ploche, W = R × D.
// TYP SPOJA s kusmi: pc = [{pr, p [x y z] mm, rf [rx ry rz] väzba na rozmery miesta, d, r, acc [{pr, n}], kl}] v ráme miesta spoja (X k hostiteľovi / pozdĺž väzníka, Y naprieč, Z hore):
//   rx 'h+' / 'h-' = ± polovica šírky hostiteľa (pomúrnica…), ry 'w+' / 'w-' = ± polovica hrúbky väzníka, rz 'b' = výška dolného pásu → typ sedí aj na hrubší väzník / iný pás.
// Typy z katalógu bez pc dostanú kusy rozložené automaticky (autoPc) – po úprave v 3D sa uložia s presnou polohou.
import * as THREE from 'three';
import {hwHoles} from '../krov/krovhw.js';
import {htOf} from './spkat.js';

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const ACC_KINDS = new Set(['pod', 'mat', 'plat', 'chem']);      // doplnky – nie samostatný kus (k tyči, kotve, skrutke)
export const ROD_KINDS = new Set(['tht', 'skr', 'klin', 'kotva', 'tyc', 'hmoz']);

// závit – mriežka (uhol × dĺžka), polomer podľa fázy skrutkovice (zub + jadro), na konci zúženie do hrotu (LNS Model d481); mm, os +z od 0 po L; cache
const THRC = new Map();
// šesťhranná matica DIN 934: SW ≈ 1,5·d (M12 → 19), zrazené hrany, otvor so závitom
const GC = new Map();
// obrysy kovania (len keď o ne požiada prekreslenie blízkych spojov – withEdges): hrany šablóny sa spočítajú raz a len sa klonujú s kusom
let EDGE_ON = false; export const withEdges = f => { const o = EDGE_ON; EDGE_ON = true; try { return f(); } finally { EDGE_ON = o; } };
const edgeT = (k, g) => { const kk = 'e|' + k; if (!GC.has(kk)) GC.set(kk, new THREE.EdgesGeometry(g, 40)); return GC.get(kk).clone(); };      // šablóny geometrie (rovnaké kusy – klince, ramená KPL 4, matice) → klon namiesto prepočtu
export function hexNut(d, m, z0) { const kk = 'nut|' + d + '|' + m.toFixed(2); if (!GC.has(kk)) GC.set(kk, hexNut0(d, m)); return GC.get(kk).clone().translate(0, 0, z0); }
function hexNut0(d, m) { const z0 = 0; const SW = {6: 10, 8: 13, 10: 17, 12: 19, 16: 24, 20: 30}[d] || 1.55 * d, Rc = SW / Math.sqrt(3), b = Math.min(0.9, m * 0.1), sh = new THREE.Shape();
  for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3, x = Math.cos(a) * (Rc - b), y = Math.sin(a) * (Rc - b); i ? sh.lineTo(x, y) : sh.moveTo(x, y); } sh.closePath();
  const hp = new THREE.Path(); hp.absarc(0, 0, d * 0.43, 0, Math.PI * 2, true); sh.holes.push(hp);
  const g = new THREE.ExtrudeGeometry(sh, {depth: m - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 16}); g.translate(0, 0, z0 + b); return g; }
export function thrGeo(L, ro, ri, pitch, tip) {
  const key = [L, ro, ri, pitch, tip].map(v => Math.round(v * 100)).join(','); if (THRC.has(key)) return THRC.get(key);
  const nt = 16, nz = Math.max(8, Math.min(900, Math.ceil(L / pitch * 7))), pos = [], idx = [];
  for (let i = 0; i <= nz; i++) { const z = L * i / nz, tp = tip > 0 && z > L - tip ? Math.max(0.04, (L - z) / tip) : 1;
    for (let j = 0; j <= nt; j++) { const th = j / nt * Math.PI * 2; let ph = (z / pitch - j / nt) % 1; if (ph < 0) ph += 1; const f = Math.max(0, 1 - Math.abs(ph - 0.5) * 3.2); let rr = (ri + (ro - ri) * f) * tp;
      if (!(tip > 0) && z > L - pitch) rr = Math.min(rr, ri + (ro - ri) * Math.max(0, (L - z) / pitch)); pos.push(Math.cos(th) * rr, Math.sin(th) * rr, z); } }
  for (let i = 0; i < nz; i++) for (let j = 0; j < nt; j++) { const a = i * (nt + 1) + j, b = a + nt + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const c0 = pos.length / 3; pos.push(0, 0, 0); for (let j = 0; j < nt; j++) idx.push(c0, j + 1, j);
  const c1 = pos.length / 3, bs = nz * (nt + 1); pos.push(0, 0, L); for (let j = 0; j < nt; j++) idx.push(c1, bs + j, bs + j + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); THRC.set(key, g); return g;
}
// ------------------------------------------------------------------ tvar kusu (mm) + doplnky (podložky, matice, platne) pri hlave + klince uhoľníka
// klince uhoľníka (otvory, ktoré sa zatĺkajú): rameno A (zvislé, na páse) len otvory min. 5d od ohybu = od spodnej hrany pásu (EN 1995-1-1 tab. 8.2, a4,c = 5d pre d < 5 mm);
// rovnaký výber používa aj kontrola (kolízia klincov z oboch strán)
const UH70 = [[-15, 64, 5], [15, 64, 5], [-20, 46, 5], [20, 46, 5], [-10, 37.5, 5], [10, 37.5, 5], [-20, 28, 5], [20, 28, 5], [-20, 10, 5], [20, 10, 5]];
export const isKPL4 = pr => !!pr && pr.k === 'uhol' && !!pr.kpl4;      // len položka výrobcu (všeobecný uhoľník 70×70×55 sa kreslí parametricky)
// KPL 4 – otvory na ramene (x od osi, y od vonkajšej hrany ohybu), podľa výkresu DOMAX 4054
export const KPL4_HOLES = [[-15, 64, 5], [15, 64, 5], [0, 57.5, 11], [-20, 46, 5], [20, 46, 5], [-9, 37.5, 5], [9, 37.5, 5], [-20, 28, 5], [20, 28, 5], [-20, 10, 5], [20, 10, 5]];
// klince podľa ETA 22/0631 obr. 152 (8 na rameno); pri menšom počte najprv stredné rady
// STATIKA (používateľ 30. 11.): rameno A = do väzníka (zvislé), rameno B = do pomúrnice (vodorovné).
//  • zdvih od vetra: klince v A sú v strihu a väzník ich ťahá hore → zaťažená je spodná hrana pásu = ohyb; EC5 a4,t = (5 + 2 sin α)·d = 7d (bez × 0,7)
//    → do väzníka najprv rady ĎALEKO od ohybu (64, 46 mm), rad 10 mm až pri plnom priklincovaní
//  • klince v B sú pri zdvihu na vytiahnutie a rameno sa odlupuje od ohybu (páčenie) → najviac pracujú klince PRI ohybe → do pomúrnice najprv rady 10, 28 mm
const KPL4_NAILS_A = [[-15, 64], [15, 64], [-20, 46], [20, 46], [-20, 28], [20, 28], [-20, 10], [20, 10]];
const KPL4_NAILS_B = [[-20, 10], [20, 10], [-20, 28], [20, 28], [-20, 46], [20, 46], [-15, 64], [15, 64]];
const KPL4_NAILS_A2 = [[-20, 28], [20, 28], [-20, 10], [20, 10], [-15, 64], [15, 64], [-20, 46], [20, 46]];      /* druhý uholník oproti: zvislé rameno klincované v dolných radoch – klince z oboch strán sa minú výškovo o 18 mm ≥ a2 = 0,7·5d (1. 12.) */
export function uhNails(pr, kl, dn, alt) { if (isKPL4(pr)) { const n = Math.max(0, Math.min(8, kl)); return {A: (alt ? KPL4_NAILS_A2 : KPL4_NAILS_A).slice(0, n), B: KPL4_NAILS_B.slice(0, n)}; } const a = pr.a || 70, b = pr.b || 70, w = pr.w || 55, H = (len, std) => std ? UH70 : hwHoles(w, len, 15);
  const pick = (Hs, n, len, ymin) => Hs.filter(h => h[2] <= 6 && h[1] < len - 4 && h[1] >= ymin).sort((p, q) => p[1] - q[1] || p[0] - q[0]).filter((_, i, A) => i % Math.max(1, Math.floor(A.length / n)) === 0).slice(0, n);
  return {A: pick(H(a, Math.abs(a - 70) < 1), kl, a, 5 * (dn || 4) - 0.5), B: pick(H(b, Math.abs(b - 70) < 1), kl, b, 0)}; }
export function pieceShape(pr, o = {}, L = null) {
  if (pr.k === 'klin' && !o.nocache && !(o.acc || []).length) { const kk = 'klin|' + pr.d + '|' + pr.l + '|' + (o.hi ? 1 : 0); if (!GC.has(kk)) GC.set(kk, pieceShape(pr, {hi: o.hi, nocache: 1}, null)); return GC.get(kk).map(q => ({g: q.g.clone(), m: q.m})); }
  const out = [], k = pr.k, d = pr.d || 6, l = pr.l || 100;
  const cyl = (r, z0, z1, seg = 12) => { const g = new THREE.CylinderGeometry(r, r, Math.max(0.3, z1 - z0), seg); g.rotateX(Math.PI / 2); g.translate(0, 0, (z0 + z1) / 2); return g; };
  const bx = (x0, x1, y0, y1, z0, z1) => { const g = new THREE.BoxGeometry(Math.max(0.3, x1 - x0), Math.max(0.3, y1 - y0), Math.max(0.3, z1 - z0)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };
  let z = 0;      // hlava / vrch nad plochou (-z = von)
  const accs = (o.acc || []).map(a => ({a, p: L && L.pr[a.pr]})).filter(x => x.p);
  if (ROD_KINDS.has(k)) {
    // REALISTICKÝ TVAR (princíp z LNS Model d479–d494): závit ako teleso so stúpaním, hlava podľa druhu, podložky a matice podľa DIN.
    // hi = plný detail (modelár, vybraný spoj, náhľad typu); inak zjednodušený tvar (celá strecha – stovky kusov).
    const hi = !!o.hi, r = d / 2, thr = (z0, z1, ro, ri, pitch, tip) => { if (z1 - z0 < 0.5) return; out.push({g: hi ? thrGeo(z1 - z0, ro, ri, pitch, tip).clone().translate(0, 0, z0) : cyl(ro * 0.92, z0, z1, 10), m: k === 'tht' || k === 'klin' ? 'yz' : 'steel'}); };
    const cone = (r1, r2, z0, z1, seg = 14) => { const g = new THREE.CylinderGeometry(r2, r1, Math.max(0.3, z1 - z0), seg); g.rotateX(Math.PI / 2); g.translate(0, 0, (z0 + z1) / 2); return g; };
    const hw = accs.filter(x => x.p.k === 'pod' || x.p.k === 'mat' || x.p.k === 'plat'), pw = p => Math.max(1.6, (p.d || d) * 0.22), nh = p => (p.d || d) * 0.84;
    const stack = (L2, z0, sg) => { let zz = z0; L2.forEach(({a, p}) => { for (let i = 0; i < Math.max(1, Math.min(4, a.n || 1)); i++) {
      if (p.k === 'plat') { const w = p.w || 100, h = p.h || w, t = p.t || 8; out.push({g: bx(-w / 2, w / 2, -h / 2, h / 2, Math.min(zz, zz + sg * t), Math.max(zz, zz + sg * t)), m: 'steel'}); zz += sg * t; }
      else if (p.k === 'pod') { const t = p.t || pw(p); out.push({g: cyl((p.w || d * 3) / 2, Math.min(zz, zz + sg * t), Math.max(zz, zz + sg * t), 22), m: 'zinc'}); if (hi && EDGE_ON) { const ww = (p.w || d * 3) / 2; out.push({g: edgeT('pod' + ww + '|' + t, cyl(ww, 0, t, 22)).translate(0, 0, Math.min(zz, zz + sg * t)), m: 'edge'}); } zz += sg * t; }
      else if (p.k === 'mat') { const t = nh(p); if (hi && EDGE_ON) out.push({g: edgeT('nut' + (p.d || d) + '|' + t.toFixed(2), hexNut(p.d || d, t, 0)).translate(0, 0, Math.min(zz, zz + sg * t)), m: 'edge'}); out.push({g: hi ? hexNut(p.d || d, t, Math.min(zz, zz + sg * t)) : cyl((p.d || d) * 0.92, Math.min(zz, zz + sg * t), Math.max(zz, zz + sg * t), 6), m: 'zinc'}); zz += sg * t; } } }); return zz; };
    if (k === 'tht') {      // skrutka s talierovou hlavou: hlava na líci, hladký driek, čiastočný závit, hrot
      const tl = Math.min(l * 0.6, Math.max(50, l * 0.45)), z = stack(hw, 0, -1);
      out.push({g: cyl(d * 1.25, z - 2.2, z, 24), m: 'yz'}, {g: cone(d * 1.25, d * 0.62, z, z + d * 0.45, 24), m: 'yz'});
      out.push({g: cyl(r * 0.72, z + d * 0.45, l - tl, 12), m: 'yz'}); thr(l - tl, l, r, r * 0.6, Math.max(1.6, r * 0.95), Math.min(tl * 0.3, 3.4 * r));
      if (hi) out.push({g: bx(-d * 0.55, d * 0.55, -d * 0.09, d * 0.09, z - 2.35, z - 2.15), m: 'dark'}, {g: bx(-d * 0.09, d * 0.09, -d * 0.55, d * 0.55, z - 2.35, z - 2.15), m: 'dark'}); }
    else if (k === 'klin') {      // konvexný klinec: plochá hlava, hladký driek, krúžky, hrot
      out.push({g: cyl(d * 1.1, -d * 0.4, 0, 16), m: 'nail'}, {g: cyl(r, 0, l - 2.2 * r, 10), m: 'nail'}, {g: cone(r, 0.15, l - 2.2 * r, l, 10), m: 'nail'});
      if (hi) for (let q = 0; q < 10; q++) { const t = l * 0.32 + l * 0.55 * q / 10; out.push({g: cone(r, r * 1.28, t, t + l * 0.045, 10), m: 'nail'}); } }
    else if (k === 'skr') {      // metrická skrutka (svorník): šesťhranná hlava + podložka na líci, na druhej strane podložka a matica
      const head = hw.filter(x => x.p.k !== 'mat'), nut = hw.filter(x => x.p.k === 'mat'), hd = head.slice(0, 1).map(x => ({a: Object.assign({}, x.a, {n: 1}), p: x.p})), tl = head.length ? [{a: Object.assign({}, head[0].a, {n: Math.max(0, (head[0].a.n || 1) - 1)}), p: head[0].p}].filter(x => x.a.n > 0) : [];
      const z = stack(hd, 0, -1); out.push({g: cyl(d * 0.92, z - d * 0.65, z, 6), m: 'steel'});
      const over = tl.reduce((a, x) => a + pw(x.p) * (x.a.n || 1), 0) + nut.reduce((a, x) => a + nh(x.p) * Math.max(1, x.a.n || 1), 0) + Math.max(3, d * 0.3), th = Math.max(10, (o.th || l - over));
      out.push({g: cyl(r * 0.98, z, th * 0.5, 14), m: 'steel'}); thr(th * 0.5, l, r, r * 0.84, Math.max(1.25, r * 0.3), 0);
      stack(tl.concat(nut.length ? nut : []), th, 1); }
    else if (k === 'hmoz') {      // rozperná kotva (mosadz) / rámová hmoždinka
      out.push({g: cyl(r * 1.35, 0, l, 14), m: 'brass'}); if (hi) for (let q = 1; q < 5; q++) out.push({g: cyl(r * 1.45, l * q / 5 - 1, l * q / 5 + 1, 14), m: 'brass'}); }
    else if (k === 'kotva' && pr.pbk && !accs.some(x => x.p.k === 'chem')) {      // rozperná kotva DOMAX PBK (ETA 21/0811): rozperný kužeľ + oceľová klipová objímka, driek, závit Lg od vrchu, matica DIN 934 (súčasť kotvy)
      const T = {6: [35, 1.0], 8: [48, 1.25], 10: [65, 1.5], 12: [77, 1.75], 16: [95, 2.0]}[d] || [6.4 * d, 0.15 * d], hnom = T[0], pitch = T[1], Lg = Math.min(l - (hnom - 10), 100);
      const z0 = stack(hw.filter(x => x.p.k !== 'mat'), 0, -1), nutT = 0.8 * d; out.push({g: hi ? hexNut(d, nutT, z0 - nutT) : cyl(d * 0.92, z0 - nutT, z0, 6), m: 'zinc'}); if (hi && EDGE_ON) out.push({g: edgeT('nut' + d + '|' + nutT.toFixed(2), hexNut(d, nutT, 0)).translate(0, 0, z0 - nutT), m: 'edge'});
      // podľa fotky DOMAX: závit prečnieva nad maticu (~0,6 d) a končí čapom so zrazením (úderová hlavička), driek s razeným označením,
      // klipová objímka z plechu s pozdĺžnou štrbinou a vyhnutými jazýčkami, rozperný kužeľ prehnutý („trúbka“) so zaobleným koncom
      const stub = 0.3 * d, top = z0 - nutT - 0.6 * d, zt = top - stub, tip = zt + l, rc = d * 0.36;
      out.push({g: cyl(r * 0.8, zt + 0.6, top, hi ? 18 : 10), m: 'steel'}); if (hi) out.push({g: cone(r * 0.62, r * 0.8, zt, zt + 0.6, 18), m: 'steel'});      // čap so zrazením
      thr(top, top + Lg, r, r * 0.84, pitch, 0);
      const zSh = tip - 3.05 * d, zCn = tip - 1.3 * d;
      out.push({g: cyl(r * 0.97, top + Lg, zSh, hi ? 20 : 10), m: 'steel'});      // hladký driek
      out.push({g: cone(r * 0.97, rc, zSh, zSh + 0.12 * d, 18), m: 'steel'}, {g: cyl(rc, zSh + 0.12 * d, zCn, 14), m: 'steel'});      // osadenie + krčok
      if (hi) { const P = []; for (let q = 0; q <= 12; q++) { const u = q / 12; P.push(new THREE.Vector2(rc + (r - rc) * Math.pow(u, 1.7), zCn + (tip - 0.14 * d - zCn) * u)); }
        for (let q = 1; q <= 5; q++) { const a = q / 5 * Math.PI / 2; P.push(new THREE.Vector2(r - 0.14 * d * (1 - Math.cos(a)) * 1.0, tip - 0.14 * d + 0.14 * d * Math.sin(a))); } P.push(new THREE.Vector2(0, tip));
        const g = new THREE.LatheGeometry(P, 24); g.rotateX(Math.PI / 2); out.push({g, m: 'steel'}); }      // Lathe: os y → po otočení os z
      else out.push({g: cone(rc, r, zCn, tip, 12), m: 'steel'});
      if (hi) {      // objímka: plech ~0,9 mm, pozdĺžna štrbina, zospodu 2 zárezy → jazýčky vyhnuté von
        const ro = r * 1.02, ri = ro - Math.max(0.6, d * 0.075), zs0 = tip - 3.0 * d, zs1 = tip - 1.12 * d, zc = zs0 + (zs1 - zs0) * 0.42;
        const sect = (a0, a1, za, zb, R1 = ro, R0 = ri) => { const sh = new THREE.Shape(); sh.absarc(0, 0, R1, a0, a1, false); sh.absarc(0, 0, R0, a1, a0, true); const g = new THREE.ExtrudeGeometry(sh, {depth: zb - za, bevelEnabled: false, curveSegments: 16}); g.translate(0, 0, za); return g; };
        const gs = Math.max(0.9, d * 0.09) / ro, gz = 0.7 / ro;      // štrbina, zárez
        out.push({g: sect(gs / 2, Math.PI * 2 - gs / 2, zs0, zc), m: 'zinc'});
        const cuts = [gs / 2, 2 * Math.PI / 3, 4 * Math.PI / 3, Math.PI * 2 - gs / 2];
        for (let q = 0; q < 3; q++) { const a0 = cuts[q] + (q ? gz / 2 : 0), a1 = cuts[q + 1] - (q < 2 ? gz / 2 : 0); out.push({g: sect(a0, a1, zc, zs1), m: 'zinc'});
          const am = (a0 + a1) / 2, tw = d * 0.28, tl = (zs1 - zc) * 0.62, tg = new THREE.BoxGeometry(tw, 0.8, tl); tg.translate(0, 0.4, tl / 2); tg.rotateX(-0.09);      // jazýček vyhnutý von (zdola hore)
          tg.translate(0, ro - 0.2, zc + (zs1 - zc) * 0.18); tg.rotateZ(am - Math.PI / 2); out.push({g: tg, m: 'zinc'}); } }
      if (hi && typeof document !== 'undefined') { const Lm = 1.25 * d, Am = 0.62, rr = r * 0.975, z1m = zSh - 0.25 * d, pos = [], uv = [], idx = [], NI = 8, NJ = 8;      // písmo pozdĺž osi (ako na fotke), na strane −y
        for (let a = 0; a <= NI; a++) for (let b = 0; b <= NJ; b++) { const zq = z1m - Lm * a / NI, th = -Math.PI / 2 + Am * (b / NJ - 0.5); pos.push(rr * Math.cos(th), rr * Math.sin(th), zq); uv.push(a / NI, b / NJ); }
        for (let a = 0; a < NI; a++) for (let b = 0; b < NJ; b++) { const q = a * (NJ + 1) + b; idx.push(q, q + NJ + 1, q + 1, q + 1, q + NJ + 1, q + NJ + 2); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); out.push({g, m: 'markC'}); }      // razené označenie na drieku
    }
    else {      // kotva / závitová tyč: celý závit, na líci podložka a matica, kúsok tyče nad nimi
      const ll = k === 'tyc' ? Math.min(l, o.len || 400) : l, chem = /chem/i.test(pr.sk || '') || accs.some(x => x.p.k === 'chem');
      const z = stack(hw.length ? hw : [{a: {n: 1}, p: {k: 'pod', d, w: d * 3}}, {a: {n: 1}, p: {k: 'mat', d}}], 0, -1); thr(z - d * 0.6, ll, r, r * 0.84, Math.max(1.25, r * 0.3), 0);
      if (k === 'kotva' && !chem && hi) out.push({g: cyl(r * 1.25, ll - 3.2 * d, ll - d, 14), m: 'zinc'});
      if (chem) out.push({g: cyl(r * 1.55, ll * 0.45, ll, 14), m: 'chem'}); }
  }
  else if (k === 'spojka' && pr.lk) {      /* DOMAX LK 1 / LK 2 – tvar podľa fotky výrobku a výkresu 4661 (ETA 22/0631), plech 2 mm, zvislá hrana ohybu, horné rameno na boku krokvy, spodné na boku pásu.
      Rameno (u = od ohybu 0..w, y = výška): voľná hrana 100 mm (y 85 → −15), vonkajší koniec zrezaný pri ohybe (≈ 19 × 15 mm), vnútorný koniec šikmo od voľnej hrany k ohybu (ohyb o 12 mm dlhší);
      spodné rameno je to isté otočené (súmerné podľa styku) – ohyb spoločný v pásme y −27..27. Otvory Ø5: rad pri voľnej hrane u 25 (7,5 + 20·i od konca), pri ohybe u 10 (17,5 + 20·i). */
    const w = pr.w || 34.5, t = pr.t || 2, A = pr.a || 170, H = A / 2, fl = 100, cfu = 19, cfv = 15, ci = 12, fx = o.fx || 1, kl = o.kl != null ? o.kl : 8, np = o.np || L && Object.values(L.pr).find(p => p.k === 'klin') || {d: 4, l: 40};
    const HO = []; for (let i = 0; i < 5; i++) HO.push([25, H - 7.5 - 20 * i]); for (let i = 0; i < 5; i++) HO.push([10, H - 17.5 - 20 * i]);      /* (u, y) horného ramena */
    const ri = 1.5, ro = ri + t, yb = H - fl - ci, hi = !!o.hi, c = 1.5;      /* ohyb R 1,5 (vnútorný) – rameno začína za oblúkom (u = ro); rohy plechu zrazené 1,5 mm ako pri výseku */
    const leg0 = () => { const sh = new THREE.Shape(); sh.moveTo(ro, H - cfv); sh.lineTo(cfu - c * 0.6, H - c * 0.8); sh.lineTo(cfu + c, H); sh.lineTo(w - c, H); sh.lineTo(w, H - c); sh.lineTo(w, H - fl + c); sh.lineTo(w - c, H - fl); sh.lineTo(ro, yb); sh.lineTo(ro, H - cfv);
      if (hi) HO.forEach(([u, y]) => { const hp = new THREE.Path(); hp.absarc(u, y, 2.5, 0, Math.PI * 2, true); sh.holes.push(hp); }); return new THREE.ExtrudeGeometry(sh, {depth: t, bevelEnabled: false, curveSegments: hi ? 12 : 6}); };
    const leg = () => { const kk = 'lkleg' + (hi ? 1 : 0); if (!GC.has(kk)) GC.set(kk, leg0()); return GC.get(kk).clone(); };
    const M4 = (r0, r1, r2) => new THREE.Matrix4().set(...r0, ...r1, ...r2, 0, 0, 0, 1);
    const fixW = (g, M) => { if (M.determinant() >= 0) return g; const gi = g.index ? g.toNonIndexed() : g, P = gi.attributes.position;      /* zrkadlenie otočí steny dnu → plech „bez hrúbky“; vrátiť poradie vrcholov */
      for (let i = 0; i < P.count; i += 3) { for (const at of Object.values(gi.attributes)) { const n = at.itemSize; for (let j = 0; j < n; j++) { const a1 = at.array[(i + 1) * n + j]; at.array[(i + 1) * n + j] = at.array[(i + 2) * n + j]; at.array[(i + 2) * n + j] = a1; } } }
      gi.computeVertexNormals(); return gi; };
    const dn0 = np.d || 4, a4t0 = 7 * dn0, eU0 = o.eU || [0, 0], eL0 = o.eL || [0, 0], nU0 = Math.ceil(kl / 2), nL0 = kl - nU0, ri0 = u => u < 17 ? 0 : 1;
    let dy = 0; if (kl > 0 && o.eU) { let bs = null; for (let d = -12; d <= 24; d += 1.5) { const cu = HO.filter(([u, y]) => y + d >= eU0[ri0(u)] + a4t0).length, cl = HO.filter(([u, y]) => -y + d <= eL0[ri0(u)] - a4t0).length, sc = Math.min(cu, nU0) + Math.min(cl, nL0) - Math.abs(d) * 0.001; if (!bs || sc > bs.sc) bs = {sc, d}; } dy = bs.d; }      /* celú spojku posunúť zvisle (pri šikmej krokve) tak, aby sa predpísaný počet klincov zmestil podľa EC5 na obe ramená */
    const MU = M4([fx, 0, 0, 0], [0, 1, 0, dy], [0, 0, 1, -t - 0.3]), ML = M4([0, 0, fx, fx * 0.3], [0, -1, 0, dy], [-1, 0, 0, 0]);      /* horné: (u, y, s) → (fx·u, y, s − t) na líci krokvy; spodné: (u, y, s) → (fx·s, −y, −u) na líci pásu; 0,3 mm od líca proti pruhovaniu */
    out.push({g: fixW(leg().applyMatrix4(MU), MU), m: 'zinc'}, {g: fixW(leg().applyMatrix4(ML), ML), m: 'zinc'});
    if (EDGE_ON) [MU, ML].forEach(M => { const e = edgeT('lkleg' + (hi ? 1 : 0), leg()); e.applyMatrix4(M); out.push({g: e, m: 'edge'}); });
    { /* ohyb: štvrťmedzikružie v spoločnom pásme oboch ramien (y −|yb| .. |yb|), stred (fx·ro, −ro) v rovine x–z */
      const sh = new THREE.Shape(); sh.absarc(0, 0, ro, Math.PI / 2, Math.PI, false); sh.absarc(0, 0, ri, Math.PI, Math.PI / 2, true);
      const g = new THREE.ExtrudeGeometry(sh, {depth: 2 * Math.abs(yb), bevelEnabled: false, curveSegments: 8});      /* profil v (a, b): a = −x smerom k ohybu, b = +z…; vytiahnuté po z → otočiť na y */
      const MB = M4([fx, 0, 0, fx * ro], [0, 0, 1, dy - Math.abs(yb)], [0, 1, 0, -ro]); g.applyMatrix4(MB); out.push({g: fixW(g, MB), m: 'zinc'});
      if (hi) [-1, 1].forEach(sg => {      /* dve výstuhy (prolisy) v ohybe ako na fotke */
        const r = new THREE.SphereGeometry(1, 14, 10); r.scale(1.3, 3.2, 5.5); r.rotateY(fx * Math.PI / 4); r.translate(fx * (ro - 0.2), dy + sg * Math.abs(yb) * 0.45, -(ro - 0.2)); out.push({g: r, m: 'zinc'}); }); }
    if (kl > 0) { const nail = () => pieceShape({k: 'klin', d: np.d, l: np.l}, {hi: o.hi}, null), dn = np.d || 4, a4t = 7 * dn, a2 = 0.7 * 5 * dn, eU = o.eU || [0, 0], eL = o.eL || [0, 0];
      /* EC5 8.3.1.2 tab. 8.2 (oceľ – drevo: rozstupy × 0,7 podľa 8.3.1.4): sila kolmo na vlákna (zdvih) → zaťažený okraj a4,t = (5 + 2 sin 90°)·d = 7d
         = spodná hrana krokvy (horné rameno) a horná hrana pásu (spodné rameno); rozstupy a1 = a2 = 0,7·5d. eU / eL = skutočná výška hrany v mieste radu otvorov (šikmá krokva) */
      const pick = (Hs, ok, n) => { const E2 = Hs.filter(ok), out2 = [], sp = (a, b) => Math.abs(a[0] - b[0]) >= a2 - 0.01 || Math.abs(a[1] - b[1]) >= a2 - 0.01;
        const step = E2.length / Math.max(1, n); for (let i = 0; i < n && i < E2.length; i++) { const h = E2[Math.min(E2.length - 1, Math.floor(i * step + step / 2))]; if (out2.every(q => sp(q, h)) && !out2.includes(h)) out2.push(h); }
        E2.forEach(h => { if (out2.length < n && !out2.includes(h) && out2.every(q => sp(q, h))) out2.push(h); }); return out2; };
      const byY = HO.slice().sort((p, q) => q[1] - p[1]), nU = Math.ceil(kl / 2), nL = kl - nU, ri = u => u < 17 ? 0 : 1;
      pick(byY, ([u, y]) => y + dy >= eU[ri(u)] + a4t, nU).forEach(([u, y]) => nail().forEach(q => { q.g.translate(fx * u, y + dy, -t); out.push(q); }));
      pick(byY.slice().reverse(), ([u, y]) => -y + dy <= eL[ri(u)] - a4t, nL).forEach(([u, y]) => nail().forEach(q => { q.g.rotateY(fx > 0 ? -Math.PI / 2 : Math.PI / 2); q.g.translate(fx * t, -y + dy, -u); out.push(q); })); } }
  else if (k === 'spojka') {      // krokvová spojka 05_31 (E01/E02): dve plechy pod 90° so spoločnou zvislou hranou – horný na boku horného prvku (krokva/námetok), spodný na boku spodného (pás/pomúrnica)
    // miestne: x = W, y = R (hore), z = D (do dreva horného prvku); o.fx = smer horného plechu pozdĺž x (+1 / −1)
    const a = pr.a || 170, w = pr.w || 35, t = pr.t || 2, fx = o.fx || 1, a1 = a / 2, ov = 12, kl = o.kl != null ? o.kl : 4, np = L && Object.values(L.pr).find(p => p.k === 'klin') || {d: 4, l: 40};
    const plate = (len, H) => { if (!o.hi) return bx(-w / 2, w / 2, 0, len, 0, t); const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, len - w * 0.35); sh.lineTo(w * 0.15, len); sh.lineTo(-w / 2, len); sh.lineTo(-w / 2, 0);
      H.forEach(([x, y]) => { const hp = new THREE.Path(); hp.absarc(x, y, 2.5, 0, Math.PI * 2, true); sh.holes.push(hp); }); return new THREE.ExtrudeGeometry(sh, {depth: t, bevelEnabled: false, curveSegments: 6}); };
    const HL = []; for (let y = 10; y < a1 + ov - 12; y += 12) HL.push([(HL.length % 2 ? 1 : -1) * w * 0.22, y]);
    const gU = plate(a1 + ov, HL); if (fx < 0) gU.scale(-1, 1, 1); gU.translate(fx * w / 2, -ov, -t); out.push({g: gU, m: 'zinc'});      // x 0..±w, y −ov..a1, z −t..0
    const gL = plate(a1 + ov, HL); gL.rotateZ(Math.PI); gL.translate(0, ov, 0); gL.rotateY(Math.PI / 2); gL.translate(fx > 0 ? 0 : -t, 0, -w / 2); if (fx < 0) gL.translate(0, 0, 0); out.push({g: gL, m: 'zinc'});      // x 0..t, y −a1..ov, z −w..0
    if (kl > 0) { const nail = () => pieceShape({k: 'klin', d: np.d, l: np.l}, {hi: o.hi}, null), n = Math.min(kl, HL.length);
      HL.slice(0, n).forEach(([x, y], i) => { nail().forEach(q => { q.g.translate(fx * (w / 2 + x), y + 6 - ov, -t); out.push(q); }); nail().forEach(q => { q.g.rotateY(fx > 0 ? -Math.PI / 2 : Math.PI / 2); q.g.translate(fx > 0 ? t : -t, -(y + 6 - ov), -(w / 2 + x)); out.push(q); }); }); } }
  else if (k === 'uhol' && isKPL4(pr)) {      // DOMAX KPL 4 (výkres 4054, ETA 22/0631): 70×70×55, plech 2,0 DX51D+Z275; zrezané rohy 5×45°, ohyb R 2 / 4, prolis v strede ohybu,
    // na každom ramene 10× Ø5 + 1× Ø11; klince podľa ETA (obr. 152): 8 na rameno – vonkajšie otvory, vnútorné Ø5 (±9 / 37,5) a Ø11 ostávajú prázdne
    const w = 55, t = 2, hi = !!o.hi, ri = 2, ro = ri + t, L0 = 70;
    const legShape = () => { const kk = 'kpl4leg' + (hi ? 1 : 0); if (GC.has(kk)) return GC.get(kk).clone(); const g0 = legShape0(); GC.set(kk, g0); return g0.clone(); };
    const legShape0 = () => { const sh = new THREE.Shape(), c5 = 5; sh.moveTo(-w / 2, ro); sh.lineTo(w / 2, ro); sh.lineTo(w / 2, L0 - c5); sh.lineTo(w / 2 - c5, L0); sh.lineTo(-w / 2 + c5, L0); sh.lineTo(-w / 2, L0 - c5); sh.lineTo(-w / 2, ro);
      if (hi) { KPL4_HOLES.forEach(([x, y, dd]) => { const hp = new THREE.Path(); hp.absarc(x, y, dd / 2, 0, Math.PI * 2, true); sh.holes.push(hp); }); } return new THREE.ExtrudeGeometry(sh, {depth: t, bevelEnabled: false, curveSegments: hi ? 10 : 4}); };
    if (EDGE_ON) { const e1 = edgeT('kpl4leg' + (hi ? 1 : 0), legShape()), e2 = e1.clone(); e1.translate(0, 0, -t); e2.rotateX(-Math.PI / 2); out.push({g: e1, m: 'edge'}, {g: e2, m: 'edge'}); }
    const gA = legShape(); gA.translate(0, 0, -t); out.push({g: gA, m: 'zinc'});      // zvislé rameno: z −t..0 (rub na dreve z = 0), y ro..70
    const gB = legShape(); gB.rotateX(-Math.PI / 2); out.push({g: gB, m: 'zinc'});      // vodorovné rameno: y 0..t, z −ro..−70
    // ohyb: štvrťmedzikružie so stredom (y = ro, z = −ro), vnútorný polomer ri, vonkajší ro; profil v rovine (−z, y), vytiahnutý po x
    const prof = (fn) => { const sh = new THREE.Shape(); fn(sh); const g = new THREE.ExtrudeGeometry(sh, {depth: w, bevelEnabled: false, curveSegments: 8}); g.rotateY(Math.PI / 2); g.translate(-w / 2, 0, 0); return g; };
    out.push({g: prof(sh => { const cz = ro, cy = ro; sh.moveTo(cz, cy - ro); sh.absarc(cz, cy, ro, 1.5 * Math.PI, Math.PI, true); sh.lineTo(cz - ri, cy); sh.absarc(cz, cy, ri, Math.PI, 1.5 * Math.PI, false); sh.lineTo(cz, cy - ro); }), m: 'zinc'});
    if (hi) {      // prolis (výstuha): zaoblený vtlačený rebrík v ohybe – kapkovitý tvar, ~24 mm po každom ramene, ~20 mm široký pri ohybe, plynulo do plechu
      const e = 20, NU = 28, NV = 14, base = u => {      // vnútorná plocha L (profil sx = −z, sy = y): rameno A ↓, oblúk R ri, rameno B →
        const Ls = [e, ri * Math.PI / 2, e], tot = Ls[0] + Ls[1] + Ls[2]; let d = u * tot;
        if (d <= Ls[0]) return [t, ro + e - d]; d -= Ls[0];
        if (d <= Ls[1]) { const a = Math.PI + d / ri; return [ro + ri * Math.cos(a), ro + ri * Math.sin(a)]; } d -= Ls[1]; return [ro + d, t]; };
      const top = u => { const A = [t, ro + e], C = [t + 0.6, t + 0.6], B = [ro + e, t], k = 1 - u; return [k * k * A[0] + 2 * k * u * C[0] + u * u * B[0], k * k * A[1] + 2 * k * u * C[1] + u * u * B[1]]; };
      const pos = [], idx = [];
      for (let a = 0; a <= NU; a++) { const u = a / NU, b0 = base(u), t0 = top(u), hw = 10 * Math.pow(Math.sin(Math.PI * u), 0.55) + 0.01;
        for (let c = 0; c <= NV; c++) { const v = -1 + 2 * c / NV, f = Math.sqrt(Math.max(0, 1 - v * v)), sx = b0[0] + (t0[0] - b0[0]) * f, sy = b0[1] + (t0[1] - b0[1]) * f;
          pos.push(v * hw, sy, -sx); } }
      for (let a = 0; a < NU; a++) for (let c = 0; c < NV; c++) { const q = a * (NV + 1) + c; idx.push(q, q + 1, q + NV + 1, q + 1, q + NV + 2, q + NV + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      out.push({g, m: 'zinc'}); }
    if (hi && typeof document !== 'undefined') {      // vylisovaný štítok a typ (len 3D, do výkresov nie): pás medzi otvormi y 42–50 mm
      const gA = new THREE.PlaneGeometry(30, 8); gA.rotateY(Math.PI); gA.translate(0, 46, -t - 0.06); out.push({g: gA, m: 'markA'});
      const gB = new THREE.PlaneGeometry(30, 8); gB.rotateZ(Math.PI); gB.rotateX(-Math.PI / 2); gB.translate(0, t + 0.06, -46); out.push({g: gB, m: 'markB'}); }
    const kl = o.kl != null ? o.kl : 8, np = L && Object.values(L.pr).find(p => p.k === 'klin') || {d: 4, l: 40};
    if (kl > 0) { const nail = () => pieceShape({k: 'klin', d: np.d, l: np.l}, {hi}, null), N = uhNails(pr, kl, np.d || 4, o.nalt);
      N.A.forEach(([x, y]) => nail().forEach(q => { q.g.translate(x, y, 0); q.g.translate(0, 0, -t); out.push(q); }));
      N.B.forEach(([x, y]) => nail().forEach(q => { q.g.rotateX(Math.PI / 2); q.g.translate(x, t, -y); out.push(q); })); } }
  else if (k === 'uhol') {      // uhoľník / krokvová spojka: rameno A na ploche (pozdĺž R), rameno B von z plochy – dosadá na líce protikusu (y = 0); otvory, výstuha, klince v otvoroch
    const a = pr.a || 70, b = pr.b || 70, w = pr.w || 55, t = pr.t || 2, hi = !!o.hi;
    const HA = hwHoles(w, a, 15, k === 'uhol' && Math.abs(a - 70) < 1 ? {a: 70, holes: [[-15, 64, 5], [15, 64, 5], [-20, 46, 5], [20, 46, 5], [-10, 37.5, 5], [10, 37.5, 5], [-20, 28, 5], [20, 28, 5], [-20, 10, 5], [20, 10, 5]]} : null);
    const HB = hwHoles(w, b, 15, k === 'uhol' && Math.abs(b - 70) < 1 ? {a: 70, holes: [[-15, 64, 5], [15, 64, 5], [-20, 46, 5], [20, 46, 5], [-10, 37.5, 5], [10, 37.5, 5], [-20, 28, 5], [20, 28, 5], [-20, 10, 5], [20, 10, 5]]} : null);
    const leg = (H, len) => { if (!hi) return bx(-w / 2, w / 2, 0, len, 0, t); const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, len); sh.lineTo(-w / 2, len); sh.lineTo(-w / 2, 0);
      H.forEach(([x, y, dd]) => { if (y + dd / 2 > len - 1 || y - dd / 2 < t + 0.5) return; const hp = new THREE.Path(); hp.absarc(x, y, (dd || 5) / 2, 0, Math.PI * 2, true); sh.holes.push(hp); });
      return new THREE.ExtrudeGeometry(sh, {depth: t, bevelEnabled: false, curveSegments: 6}); };
    const gA = leg(HA, a); gA.translate(0, 0, -t); out.push({g: gA, m: 'zinc'});
    const gB = leg(HB, b); gB.rotateX(-Math.PI / 2); out.push({g: gB, m: 'zinc'});      // (x, v, z) → (x, z, −v): y 0..t, z 0..−b
    if (hi && k === 'uhol') [-w * 0.18, w * 0.18].forEach(x => { const r = new THREE.BoxGeometry(2.4, 13, 2.4); r.rotateX(Math.PI / 4); r.translate(x, t + 3.2, -t - 3.2); out.push({g: r, m: 'zinc'}); });
    const kl = o.kl != null ? o.kl : 4, np = L && Object.values(L.pr).find(p => p.k === 'klin') || {d: 4, l: 40};
    if (kl > 0) { const pick = (H, n, len) => H.filter(h => h[2] <= 6 && h[1] < len - 4).sort((p, q) => p[1] - q[1]).filter((_, i, A) => i % Math.max(1, Math.floor(A.length / n)) === 0).slice(0, n);
      const nail = () => pieceShape({k: 'klin', d: np.d, l: np.l}, {hi}, null);
      uhNails(pr, kl, np.d || 4).A.forEach(([x, y]) => nail().forEach(q => { q.g.translate(x, y, 0); q.g.translate(0, 0, -t); out.push(q); }));
      uhNails(pr, kl, np.d || 4).B.forEach(([x, y]) => nail().forEach(q => { q.g.rotateX(Math.PI / 2); q.g.translate(x, t, -y); out.push(q); })); } }
  else if (k === 'pas') { const w = pr.w || 40, t = pr.t || 2; out.push({g: bx(-w / 2, w / 2, 0, o.len || l, -t, 0), m: 'zinc'}); }
  else if (k === 'strm') {      // strmeň (záves): plocha = líce hostiteľa, nosník vychádza von (−z); bočnice, dno, krídla na hostiteľovi (vonkajší), klince v krídlach
    const w = pr.w || 50, h = pr.h || 135, t = pr.t || 2, dp = Math.min(90, Math.max(50, h * 0.45)), inner = /vnútor/i.test(pr.sk || ''), wg = inner ? 0 : Math.min(40, Math.max(25, w * 0.4)), hi = !!o.hi;
    out.push({g: bx(-w / 2 - t, -w / 2, 0, h, -dp, 0), m: 'zinc'}, {g: bx(w / 2, w / 2 + t, 0, h, -dp, 0), m: 'zinc'}, {g: bx(-w / 2 - t, w / 2 + t, -t, 0, -dp, 0), m: 'zinc'});
    if (wg) [-1, 1].forEach(sg => { out.push({g: bx(sg > 0 ? w / 2 + t : -w / 2 - t - wg, sg > 0 ? w / 2 + t + wg : -w / 2 - t, 0, h, -t, 0), m: 'zinc'});
      if (hi && L) { const np = Object.values(L.pr).find(p => p.k === 'klin') || {d: 4, l: 40}; for (let y = 15; y < h - 8; y += 22) { const x = sg * (w / 2 + t + wg / 2); pieceShape({k: 'klin', d: np.d, l: np.l}, {hi}, null).forEach(q => { q.g.translate(x, y, -t); out.push(q); }); } } });
    if (hi && L) { const np = Object.values(L.pr).find(p => p.k === 'klin') || {d: 4, l: 40}; [-1, 1].forEach(sg => { for (let y = 20; y < h - 15; y += 30) for (let z = -18; z > -dp + 10; z -= 26) pieceShape({k: 'klin', d: np.d, l: np.l}, {hi}, null).forEach(q => { q.g.rotateY(-sg * Math.PI / 2); q.g.translate(sg * (w / 2 + t), y, z); out.push(q); }); }); } }
  else if (k === 'patka') { const w = pr.w || 140, t = pr.t || 4; out.push({g: bx(-w / 2, w / 2, -w / 2, w / 2, -t, 0), m: 'steel'}); out.push({g: cyl(10, 0, pr.h || 150, 12), m: 'steel'}); }
  else if (k === 'plat') { const w = pr.w || 100, h = pr.h || w, t = pr.t || 8; out.push({g: bx(-w / 2, w / 2, -h / 2, h / 2, -t, 0), m: 'steel'}); }
  else out.push({g: bx(-5, 5, -5, 5, -5, 0), m: 'zinc'});
  return out;
}
// tvar → svet (m): bod P (mm), D, R
export function placeShape(shape, P, D, R) { D = norm(D); R = norm(R); const W = cross(R, D);      // pravotočivá sústava (W, R, D) – inak sú steny otočené dnu a kus nie je vidno
  const M = new THREE.Matrix4().makeBasis(new THREE.Vector3(...W), new THREE.Vector3(...R), new THREE.Vector3(...D)); M.setPosition(P[0], P[1], P[2]); const S = new THREE.Matrix4().makeScale(0.001, 0.001, 0.001).multiply(M);
  shape.forEach(o => o.g.applyMatrix4(S)); return shape; }

// ------------------------------------------------------------------ rám miesta spoja
const base = (rf, c, i) => rf === 'h+' ? (c.hw || 0) : rf === 'h-' ? -(c.hw || 0) : rf === 'w+' ? (c.w2 || 22.5) : rf === 'w-' ? -(c.w2 || 22.5) : rf === 'b' ? (c.hB || 120) : rf === 't' ? (c.zT != null ? c.zT : 0) : rf === 'tt' ? (c.zT != null ? c.zT + (c.hT || 120) : (c.hB || 120) + 520) : rf === 'm' ? (c.mid != null ? c.mid : (c.w2 || 22.5) + 150) : 0;
export function pcResolve(q, c) { const p = [0, 1, 2].map(i => base((q.rf || [])[i], c, i) + (q.p[i] || 0)); if (q.fz != null) p[2] += q.fz * ((q.rf || [])[2] === 't' ? (c.hT || 120) : (c.hB || 120));
  if ((q.rf || [])[1] === 'm' && c.midXY) { p[0] = c.midXY[0] + (q.p[0] || 0); p[1] = c.midXY[1] + (q.p[1] || 0); }
  const toW = v => [0, 1, 2].map(j => c.at[j] * (v === p ? 1 : 0) + c.X[j] * v[0] + c.Y[j] * v[1] + c.Z[j] * v[2]);
  return {P: [0, 1, 2].map(j => c.at[j] + c.X[j] * p[0] + c.Y[j] * p[1] + c.Z[j] * p[2]), D: toW(q.d), R: toW(q.r), p}; }
// svet → záznam typu (väzba na rozmery miesta sa zistí sama: bod na líci väzníka / hostiteľa / vrchu pásu)
export function pcFromWorld(P, D, R, c, extra) {
  const rel = [P[0] - c.at[0], P[1] - c.at[1], P[2] - c.at[2]], loc = v => [dot(v, c.X), dot(v, c.Y), dot(v, c.Z)], p = loc(rel), rf = [0, 0, 0];
  if (c.hw && Math.abs(Math.abs(p[0]) - c.hw) < 4) rf[0] = p[0] > 0 ? 'h+' : 'h-';
  if (Math.abs(Math.abs(p[1]) - (c.w2 || 22.5)) < 4) rf[1] = p[1] > 0 ? 'w+' : 'w-';
  if (c.mid != null && Math.abs(p[1] - c.mid) < 4) rf[1] = 'm';      // kotva v strede medzi väzníkmi
  if (c.hB && Math.abs(p[2] - c.hB) < 4) rf[2] = 'b';
  if (c.midXY && Math.abs(p[0] - c.midXY[0]) < 6 && Math.abs(p[1] - c.midXY[1]) < 6) { rf[0] = 0; rf[1] = 'm'; }
  // úroveň pri námetku: kusy pri hornom páse = horná časť detailu (poloha vzťahovaná k hornému pásu – platí aj v iných uzloch); ostatné spodná
  let lv; if (c.kd === 'vv' && c.zT != null) { lv = p[2] > c.zT - 15 ? 't' : 'd'; if (lv === 't' && !rf[2]) rf[2] = 't'; }
  const pp = p.map((v, i) => Math.round((v - (rf[1] === 'm' && c.midXY && i < 2 ? c.midXY[i] : base(rf[i], c, i))) * 10) / 10), r6 = v => v.map(x => Math.round(x * 1e5) / 1e5);
  return Object.assign({p: pp, rf: rf.some(Boolean) ? rf : undefined, d: r6(norm(loc(D))), r: r6(norm(loc(R)))}, lv ? {lv} : {}, extra || {});
}

// ------------------------------------------------------------------ automatické kusy typu z katalógu (bez presnej polohy)
// výška detailu (h horný / d spodný / hd oba) – jediný zdroj je SEED_HT v spkat.js (htOf); predtým tu bola zastaraná kópia bez B05 (audit 30. 11.)
export function autoPc(ty, L, kd) {
  const it = (ty.it || []).map(q => ({q, p: L.pr[q.pr]})).filter(o => o.p), out = [];
  const rods = it.filter(o => ROD_KINDS.has(o.p.k) && !(o.p.k === 'klin' && o.q.n > 4)), uh = it.filter(o => o.p.k === 'uhol' || o.p.k === 'spojka');
  const acc = it.filter(o => o.p.k === 'pod' || o.p.k === 'mat' || o.p.k === 'plat'), nRod = rods.filter(o => ['kotva', 'tyc', 'skr'].includes(o.p.k)).reduce((a, o) => a + o.q.n, 0) || 1;
  const nails = it.filter(o => o.p.k === 'klin' && o.q.n > 4).reduce((a, o) => a + o.q.n, 0), nUh = uh.reduce((a, o) => a + o.q.n, 0);
  rods.forEach(({q, p}) => { const n = Math.min(40, q.n); const ac = ['kotva', 'tyc', 'skr'].includes(p.k) ? acc.map(o => ({pr: o.q.pr, n: Math.max(1, Math.round(o.q.n / nRod))})) : undefined;
    for (let i = 0; i < n; i++) {
      if (kd === 'ul' && ['kotva', 'tyc', 'hmoz'].includes(p.k)) { out.push({pr: q.pr, p: [(i - (n - 1) / 2) * 60, 0, 0], rf: [0, 'm', 0], d: [0, 0, -1], r: [1, 0, 0], acc: ac}); continue; }
      const step = Math.max(25, (p.d || 6) * 5), cols = n > 2 ? Math.ceil(n / 2) : n, ci = n > 2 ? Math.floor(i / 2) : i, x = (ci - (cols - 1) / 2) * step, y = n > 2 ? (i % 2 ? -10 : 10) : 0;
      if (kd === 'zv') out.push({pr: q.pr, p: [x, 0, 0], rf: [0, 'w-', 0], d: [0, 1, 0], r: [0, 0, 1], acc: ac, zvb: 1});
      else if (kd === 'vv' && p.k === 'tht') {      // námetok na väzníku / nárožáku (montážny návod C01–C03): z boku námetku 60 mm od konca šikmo v pôdoryse do hostiteľa, 2 nad sebou v páse, z jednej strany
        const lv = (htOf(ty) || 'd'), lvs = lv === 'hd' ? ['d', 't'] : lv === 'h' ? ['t'] : ['d'], per = Math.max(1, Math.round(n / lvs.length)), li = Math.floor(i / per), k2 = i % per, lvl = lvs[Math.min(li, lvs.length - 1)];
        const fr = per > 1 ? (k2 + 1) / (per + 1) : 0.5, a = 45 * Math.PI / 180;
        out.push({pr: q.pr, p: [-60, 0, 0], rf: [0, 'w+', lvl === 't' ? 't' : 0], fz: fr, d: [Math.sin(a), -Math.cos(a), 0], r: [0, 0, 1], acc: ac, lv: lvl}); }
      else if (kd === 'vv') out.push({pr: q.pr, p: [0, y, 40 + x * 0], rf: ['h+', 0, 0], d: [-1, 0, 0], r: [0, 0, 1], acc: ac});
      else if (p.k === 'tht' || p.k === 'klin') {      // uloženie: šikmo z boku pásu cez pás do pomúrnice (35° od zvislice), striedavo z oboch strán
        const th = 35 * Math.PI / 180, sg = i % 2 ? -1 : 1, h0 = Math.max(25, (p.l || 100) * Math.cos(th) - 25), xx = (Math.floor(i / 2) - (Math.ceil(n / 2) - 1) / 2) * 40 + (sg < 0 ? 15 : 0);
        out.push({pr: q.pr, p: [xx, 0, h0], rf: [0, sg > 0 ? 'w+' : 'w-', 0], d: [0, -sg * Math.sin(th), -Math.cos(th)], r: [1, 0, 0], acc: ac}); }
      else out.push({pr: q.pr, p: [x, y, 0], rf: [0, 0, 'b'], d: [0, 0, -1], r: [1, 0, 0], acc: ac}); } });
  // uhoľníky / spojky: striedavo z oboch strán; oproti sebe odsadené o 10 mm (klince 2 × 40 sa v hrúbke 45 stretnú)
  let side = 0; uh.forEach(({q, p}) => { for (let i = 0; i < q.n; i++) { const sg = (side++ % 2) ? -1 : 1, pair = Math.floor(i / 2), w = p.w || 55, x = (pair - (Math.ceil(q.n / 2) - 1) / 2) * (w + 30) + (sg < 0 ? 10 : 0), kl = nUh ? Math.round(nails / nUh / 2) : 4;
    if (p.k === 'spojka') { const lvl = (htOf(ty) || 'd') === 'h' ? 't' : 'd';      // krokvová spojka: horný pás (E01) / spodný pás (E02), kusy zrkadlovo z oboch strán
      if (kd === 'vv') out.push({pr: q.pr, p: [0, 0, 0], rf: [0, sg > 0 ? 'w+' : 'w-', lvl === 't' ? 't' : 0], fz: 0.5, d: [0, -sg, 0], r: [0, 0, 1], kl, fx: sg > 0 ? -1 : 1, lv: lvl});
      else out.push({pr: q.pr, p: [0, 0, 0], rf: [sg > 0 ? 'h+' : 'h-', sg > 0 ? 'w+' : 'w-', 0], d: [0, -sg, 0], r: [0, 0, 1], kl, fx: 1}); continue; }
    if (kd === 'vv') out.push({pr: q.pr, p: [0, 0, 0], rf: [0, sg > 0 ? 'w+' : 'w-', 0], fz: 0.5, d: [0, -sg, 0], r: [-1, 0, 0], kl});      /* námetok – valbový nosník: v strede výšky spodného pásu (celý uholník na dreve, 1. 12.) */
    else out.push({pr: q.pr, p: [x, 0, 0], rf: [0, sg > 0 ? 'w+' : 'w-', 0], d: [0, -sg, 0], r: [0, 0, 1], kl}); } });
  // zavetrovací pás: zvislo po boku pásu od vrchu po pomúrnicu a ďalej vodorovne po vrchu pomúrnice (na výpise 1 kus = 2 úseky)
  it.filter(o => o.p.k === 'pas').forEach(({q, p}) => { for (let i = 0; i < q.n; i++) { const sg = i % 2 ? -1 : 1, x = Math.floor(i / 2) * 60, rfy = sg > 0 ? 'w+' : 'w-', L1 = 120, L2 = Math.max(40, (p.l || 300) - L1);
    out.push({pr: q.pr, p: [x, 0, 0], rf: [0, rfy, 'b'], d: [0, -sg, 0], r: [0, 0, -1], len: L1}); out.push({pr: q.pr, p: [x, 0, 0], rf: [0, rfy, 0], d: [0, 0, -1], r: [0, sg, 0], len: L2, sub: 1}); } });
  it.filter(o => o.p.k === 'strm').forEach(({q}) => { for (let i = 0; i < q.n; i++) out.push({pr: q.pr, p: [0, 0, 0], d: [1, 0, 0], r: [0, 0, 1]}); });
  it.filter(o => o.p.k === 'patka').forEach(({q}) => { for (let i = 0; i < q.n; i++) out.push({pr: q.pr, p: [i * 200, 0, 0], d: [0, 0, -1], r: [1, 0, 0]}); });
  return out;
}
export const typePc = (ty, L, kd) => (ty.pc && ty.pc.length ? ty.pc : autoPc(ty, L, kd || ty.kd));
// detail na dve kliknutia (spodný a horný pás zvlášť – používateľ 30. 11.): polovica detailu = len kusy jednej úrovne ('d' spodný, 'h' horný)
// rozpis kusov podľa úrovne (spodný / horný pás) – pre výpis a výkres detailu: {d: {pr: n}, h: {pr: n}, x: {pr: n}} (x = bez úrovne)
export function tyItemsByLevel(ty, L) { const P = typePc(ty, L, 'vv'), out = {}; if (!P.some(q => q.lv) || P.some(q => L.pr[q.pr] && (L.pr[q.pr].k === 'uhol' || L.pr[q.pr].k === 'spojka'))) return null;
  P.forEach(q => { const k = q.lv === 't' ? 'h' : q.lv === 'd' ? 'd' : 'x'; const add = (pr, n) => { (out[k] = out[k] || {})[pr] = (out[k][pr] || 0) + n; }; add(q.pr, 1); (q.acc || []).forEach(a => add(a.pr, a.n || 1)); });
  return out; }
export const tyLevels = (ty, L, kd) => { const S = new Set(typePc(ty, L, kd).map(q => q.lv).filter(Boolean)); return S.has('t') && S.has('d'); };
export const tyHalf = (ty, L, kd, lv) => !lv || !ty ? ty : Object.assign({}, ty, {pc: typePc(ty, L, kd).filter(q => !q.lv || q.lv === (lv === 'h' ? 't' : 'd'))});
// kusy typu v mieste c → tvary vo svete (m)
export function typeShapes(ty, c, L, hi) { const out = []; typePc(ty, L, c.kd).forEach(q => { const pr = L.pr[q.pr]; if (!pr) return; let {P, D, R} = pcResolve(q, c);
  if (q.zvb && c.kd === 'zv') P = [P[0] - c.Y[0] * (c.hB || 30), P[1] - c.Y[1] * (c.hB || 30), P[2] - c.Y[2] * (c.hB || 30)];      // skrutka cez zavetrenie: hlava na vonkajšom líci zavetrenia
  out.push(...placeShape(pieceShape(pr, hi ? Object.assign({}, q, {hi: 1}) : q, L), P, D, R)); }); return out; }

// stred kusov typu v mieste c (mm, svet) – symbol sa kreslí nad skutočnými kusmi (kotva v strede medzi väzníkmi, nie na osi väzníka)
export function typeCenter(ty, c, L) { const P = typePc(ty, L, c.kd).map(q => pcResolve(q, c).P); if (!P.length) return c.at; return [0, 1, 2].map(i => P.reduce((a, p) => a + p[i], 0) / P.length); }

// posun celého detailu v ráme miesta (kotva kdekoľvek po pomúrnici): s.dp = [pozdĺž X, naprieč Y] mm
export const cOf = (s, c) => { if (!c || !s || !s.dp) return c; const d = s.dp, z = d[2] || 0; return Object.assign({}, c, {at: [c.at[0] + c.X[0] * d[0] + c.Y[0] * d[1], c.at[1] + c.X[1] * d[0] + c.Y[1] * d[1], c.at[2] + z]}, s.nm ? {mid: null, midXY: null} : {}); };      /* nm = presne na mieste (zo Segmentu), bez posunu do stredu poľa */
