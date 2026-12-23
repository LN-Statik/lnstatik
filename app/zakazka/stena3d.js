// Steny s oknami a dverami a drevené steny na ploche (mm → m): murivo s dierou bez vnútorných čiar, drevená stena (v 3D rám, v pôdoryse obrys a stojky), okno a dvere (v pôdoryse zaužívaná značka, v 3D tabuľa a krídlo), značka steny AW01.
// Vrstvy steny (model/oplastenie.js): v pôdoryse jemné čiary, v 3D plné opláštenie s otvormi, keď je zapnuté v ľavom paneli.
// Vlastník: tento súbor; zvonka murivo(k, O, pohlad) → {plochy, ciary} (k = teleso z kolizie.js, O = jeho obrys), kresliSteny(c) (drevené steny a otvory všetkých stien; c dáva model3d.js: čo je vidno, vybraté, v kolízii, materiály a pridaj()).
import * as THREE from '../vendor/three.module.min.js';
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, orez} from '../model/rovina.js';
import {useky, podlaPolohy, idOtvoru, chybyOtvorov} from '../model/otvory.js';
import {druhSteny} from '../model/typSteny.js';
import {textNaPloche} from './text3d.js';
import {dosky} from './doska.js';
import {obrys} from '../model/obrys.js';
import {vrstvySteny} from '../model/oplastenie.js';

const M = 0.001, E = 0.5, ZNACKA = {vp: 220, farba: 0xD9C6A3};      // značka steny rovnaká ako značka väzby
const geo = P => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g; };
const os = w => { const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u); return {u, n, s: p => skalar(odcitaj(p, w.a), u), bod: (s, k) => plus(plus(w.a, u, s), n, k)}; };
// zberač trojuholníkov a čiar v mm
function zber() { const P = [], C = [], b = ([x, y, z]) => [x * M, y * M, z * M], tri = (p, q, r) => P.push(...b(p), ...b(q), ...b(r));
  return {P, C, tri, ciara: (p, q) => C.push(...b(p), ...b(q)), stvorec: (p, q, r, s) => { tri(p, q, r); tri(p, r, s); }, hotovo: () => ({plochy: geo(P), ciary: C})}; }
const plocha = (Z, B, z, hore) => { if (B.length < 3) return; const V = B.map(q => new THREE.Vector2(q[0], q[1])); for (let [i, j, k] of THREE.ShapeUtils.triangulateShape(V, [])) { if ((THREE.ShapeUtils.area([V[i], V[j], V[k]]) < 0) === hore) [j, k] = [k, j]; Z.tri([...B[i], z], [...B[j], z], [...B[k], z]); } };
const pas = (w, B, s0, s1) => { const {u} = os(w), o = skalar(w.a, u); return orez(orez(B, u[0], u[1], -(o + s1)), -u[0], -u[1], o + s0); };

// murovaná stena s otvormi. 2D: rez stenou – otvory ju prerušia, na ostení je čiara; 3D: celé teleso s dierami a ostením
export function murivo(k, O, pohlad) {
  const Z = zber(), {w, B, z0, z1} = k, {u, s, bod} = os(w), S = B.map(s), od = Math.min(...S), po = Math.max(...S), h = w.t / 2, D = podlaPolohy(w).map(o => ({s0: Math.max(od, o.s), s1: Math.min(po, o.s + o.w), d: z0 + o.p, h: Math.min(z1, z0 + o.p + o.h), dole: o.p <= 0})).filter(o => o.s1 - o.s0 > E && o.h > o.d), proti = THREE.ShapeUtils.area(B.map(q => new THREE.Vector2(q[0], q[1]))) > 0;
  const pozdlz = ([a, b]) => Math.abs(vektorovy(jednotkovy(odcitaj(b, a)), u)) < 0.02, stena = (a, b, d, v) => { if (!proti) [a, b] = [b, a]; Z.stvorec([...a, d], [...b, d], [...b, v], [...a, v]); }, na = (a, b, x) => { const p = s(a), q = s(b); return plus(a, odcitaj(b, a), (x - p) / ((q - p) || 1)); };
  if (pohlad === '2d') { const U = useky(w, od, po); for (const [p, q] of U) { plocha(Z, pas(w, B, p, q), z1, true); for (const x of [p, q]) if (x > od + E && x < po - E) Z.ciara([...bod(x, -h), z1], [...bod(x, h), z1]); }
    for (const e of O.hrany) { if (!pozdlz(e)) { Z.ciara([...e[0], z1], [...e[1], z1]); continue; } const [p, q] = [s(e[0]), s(e[1])]; for (const [c, d] of U) { const x = Math.max(Math.min(p, q), c), y = Math.min(Math.max(p, q), d); if (y - x > E) Z.ciara([...na(...e, x), z1], [...na(...e, y), z1]); } }
    return Z.hotovo(); }
  const dvere = D.filter(o => o.dole), dole = dvere.reduce((U, o) => U.flatMap(([p, q]) => o.s0 >= q || o.s1 <= p ? [[p, q]] : [[p, o.s0], [o.s1, q]].filter(([x, y]) => y - x > E)), [[od, po]]);
  plocha(Z, B, z1, true); for (const [p, q] of dole) plocha(Z, pas(w, B, p, q), z0, false);
  for (const e of O.hrany) { const [a, b] = e; Z.ciara([...a, z1], [...b, z1]); if (!pozdlz(e)) { Z.ciara([...a, z0], [...b, z0]); stena(a, b, z0, z1); continue; }
    // líc steny: polia medzi zlomami otvorov, v každom výšky, ktoré otvor nezaberá; čiary len po obryse a okolo otvorov
    const p = s(a), q = s(b), lo = Math.min(p, q), hi = Math.max(p, q), X = [lo, hi, ...D.flatMap(o => [o.s0, o.s1]).filter(x => x > lo && x < hi)].sort((x, y) => p < q ? x - y : y - x);
    for (let i = 1; i < X.length; i++) { if (Math.abs(X[i] - X[i - 1]) < E) continue; const m = (X[i] + X[i - 1]) / 2, c = na(a, b, X[i - 1]), d = na(a, b, X[i]), V = D.filter(o => o.s0 < m && o.s1 > m).sort((x, y) => x.d - y.d); let z = z0; for (const o of V) { if (o.d > z) stena(c, d, z, o.d); z = Math.max(z, o.h); } if (z < z1) stena(c, d, z, z1); if (!V.some(o => o.dole)) Z.ciara([...c, z0], [...d, z0]); }
    for (const o of D) { if (o.s0 < lo - E || o.s1 > hi + E) continue; const c = na(a, b, o.s0), d = na(a, b, o.s1); Z.ciara([...c, o.d], [...c, o.h]); Z.ciara([...d, o.d], [...d, o.h]); Z.ciara([...c, o.h], [...d, o.h]); if (!o.dole) Z.ciara([...c, o.d], [...d, o.d]); } }
  for (const o of D) { const [a, b, c, d] = [bod(o.s0, -h), bod(o.s0, h), bod(o.s1, h), bod(o.s1, -h)];      // ostenie: plochy smerujú do otvoru
    Z.stvorec([...a, o.d], [...b, o.d], [...b, o.h], [...a, o.h]); Z.stvorec([...c, o.d], [...d, o.d], [...d, o.h], [...c, o.h]); Z.stvorec([...a, o.h], [...b, o.h], [...c, o.h], [...d, o.h]); if (!o.dole) Z.stvorec([...a, o.d], [...d, o.d], [...c, o.d], [...b, o.d]);
    for (const [p, q] of [[a, b], [d, c]]) { Z.ciara([...p, o.h], [...q, o.h]); Z.ciara([...p, o.d], [...q, o.d]); } }
  for (const r of O.rohy) Z.ciara([...r, z0], [...r, z1]);
  return Z.hotovo();
}

// pôdorys drevenej steny: obrys rámu prerušený otvormi a stojky, ktoré stoja na prahu (skrátené pri okne nie sú vidno – je tam značka okna)
function podorysRamu(x) {
  const w = x.p, {bod} = os(w), [L0, L1] = x.tvar.S, h = w.t / 2, z = x.tvar.vrch, V = zber(), S = zber(), O = podlaPolohy(w);
  for (const [p, q] of useky(w, L0, L1)) { const B = [bod(p, -h), bod(q, -h), bod(q, h), bod(p, h)]; plocha(V, B, z, true); B.forEach((b, i) => V.ciara([...b, z + 1], [...B[(i + 1) % 4], z + 1])); }
  for (const d of x.dreva) { if (d.meno !== 'stojka') continue; const X = d.B.map(q => q[0]), p = Math.min(...X), q = Math.max(...X); if (O.some(o => p < o.s + o.w - E && q > o.s + E)) continue;
    const B = [bod(p, d.k0), bod(q, d.k0), bod(q, d.k1), bod(p, d.k1)]; plocha(S, B, z + 1, true); B.forEach((b, i) => S.ciara([...b, z + 1], [...B[(i + 1) % 4], z + 1])); }
  return {vypln: V.hotovo(), stojky: S.hotovo()};
}

const vyskaPom = w => !w.pom ? 0 : w.pom.kusy ? Math.max(0, ...w.pom.kusy.map(k => k.v)) : w.pom.v;
// okno a dvere: plochy = čo sa dá chytiť (2D pole otvoru, 3D tabuľa alebo krídlo), ciary = čiary otvoru, symbol = kreslí sa slabšie (oblúk otvárania)
function tvarOtvoru(w, o, z0, pohlad) {
  const Z = zber(), Y = zber(), {bod} = os(w), h = w.t / 2, s0 = o.s, s1 = o.s + o.w, okno = o.d === 'okno', kridla = o.kr === 2 ? [[s0, (s0 + s1) / 2, 'a'], [(s0 + s1) / 2, s1, 'b']] : [[s0, s1, o.zav]];
  if (pohlad === '2d') { const z = z0 + w.v + vyskaPom(w) + 2, B = [bod(s0, -h), bod(s1, -h), bod(s1, h), bod(s0, h)]; plocha(Z, B, z, true);      // nad pomúrnicou – značka okna je v pôdoryse vždy vidno
    if (okno) { for (const k of [-h, h]) Z.ciara([...bod(s0, k), z], [...bod(s1, k), z]); const r = Math.min(30, h / 3); for (const k of [-r, r]) Z.ciara([...bod(s0, k), z], [...bod(s1, k), z]); if (o.kr === 2) Z.ciara([...bod((s0 + s1) / 2, -r), z], [...bod((s0 + s1) / 2, r), z]); }
    else if (o.kr === 's') { const k = o.str * (h + 40), d = o.zav === 'a' ? -1 : 1, a = o.zav === 'a' ? s0 - o.w * 0.9 : s0 + o.w * 0.9; Z.ciara([...bod(a, k), z], [...bod(a + o.w, k), z]); for (const x of [s0, s1]) Y.ciara([...bod(x, -h), z], [...bod(x, h), z]); const p = d > 0 ? a + o.w : a, c = d * 90; Y.ciara([...bod(p + d * 260, k), z], [...bod(p + d * 40, k), z]); Y.ciara([...bod(p + d * 260, k), z], [...bod(p + d * 260 - c, k + 50), z]); Y.ciara([...bod(p + d * 260, k), z], [...bod(p + d * 260 - c, k - 50), z]); }
    else if (o.kr !== 0) for (const [p, q, zav] of kridla) { const H = zav === 'a' ? p : q, K = zav === 'a' ? q : p, r = Math.abs(q - p), d = Math.sign(K - H), oblo = f => bod(H + d * r * Math.sin(f), o.str * (h + r * Math.cos(f))); Z.ciara([...bod(H, o.str * h), z], [...bod(H, o.str * (h + r)), z]); for (let i = 0; i < 18; i++) Y.ciara([...oblo(i / 18 * Math.PI / 2), z], [...oblo((i + 1) / 18 * Math.PI / 2), z]); }
    return {...Z.hotovo(), symbol: Y.C}; }
  const d = z0 + o.p, v = z0 + o.p + o.h, r = okno ? 60 : 0, ram = (p, q, a, b, k) => { const B = [[p, a], [q, a], [q, b], [p, b]]; B.forEach((x, i) => { const y = B[(i + 1) % 4]; Z.ciara([...bod(x[0], k), x[1]], [...bod(y[0], k), y[1]]); }); };
  Z.stvorec([...bod(s0, 0), d], [...bod(s1, 0), d], [...bod(s1, 0), v], [...bod(s0, 0), v]);
  if (okno) { ram(s0, s1, d, v, 0); for (const [p, q] of kridla) ram(p + r, q - r, d + r, v - r, 0); }
  else if (o.kr !== 0) for (const [p, q, zav] of kridla) { ram(p, q, d, v, 0); const k = zav === 'a' ? q - 90 : p + 90; Z.ciara([...bod(k, 0), d + 1000], [...bod(k, 0), d + 1120]); }
  return {...Z.hotovo(), symbol: Y.C};
}

// značka steny v pôdoryse: pri obvodovej zvonka, pri vnútornej vľavo; v najdlhšom mieste bez okien a pripojených stien, čitateľná zdola alebo sprava
function miestoZnacky(x, V, vp, siaha) {      // siaha(zn) = kam od osi siahajú vrstvy na tej strane
  const w = x.p, {u, bod} = os(w), [L0, L1] = x.tvar.S, strana = x.typ.pred === 'AW' ? x.von : 1, zle = podlaPolohy(w).filter(o => o.d === 'dvere' && o.str === strana).map(o => [o.s, o.s + o.w]);
  for (const y of V) { if (y === x || y.p.typ !== 'stena' || y.p.pd !== w.pd) continue; for (const P of y.tvar.S.map(s => plus(y.p.a, y.u, s))) { const e = odcitaj(P, w.a), k = skalar(e, x.n), s = skalar(e, u); if (Math.abs(k) < w.t && s > L0 && s < L1 && skalar(odcitaj(plus(y.p.a, odcitaj(y.p.b, y.p.a), 0.5), w.a), x.n) * strana > 0) zle.push([s - y.p.t / 2, s + y.p.t / 2]); } }
  let volne = [[L0, L1]]; for (const [p, q] of zle) volne = volne.flatMap(([a, b]) => q <= a || p >= b ? [[a, b]] : [[a, p], [q, b]].filter(([c, d]) => d > c)); const [a, b] = volne.sort((p, q) => q[1] - q[0] - p[1] + p[0])[0] || [L0, L1];
  let f = Math.atan2(u[1], u[0]); if (f > Math.PI / 2 + 1e-6 || f <= -Math.PI / 2 + 1e-6) f += f > 0 ? -Math.PI : Math.PI; const hore = [-Math.sin(f), Math.cos(f)], zn = skalar(hore, x.n) * strana > 0 ? 1 : -1;
  return {p: bod((a + b) / 2, strana * (siaha(strana) + 70 + (zn > 0 ? 0 : vp))), u: f};
}

// vrstva v pôdoryse: jej vonkajší líc prerušený otvormi a rámom pripojenej steny; v 3D doska rovnakého tvaru s dierami
const castiVrstvy = q => q.medzery.reduce((U, [p, r]) => U.flatMap(([a, b]) => r <= a || p >= b ? [[a, b]] : [[a, p], [r, b]].filter(([c, d]) => d - c > E)), [q.S]);
function ciaryVrstvy(w, q, z) { const {bod} = os(w), C = []; for (const [a, b] of castiVrstvy(q)) for (const [p, r] of useky(w, a, b)) C.push(...bod(p, q.zn * q.d1).map(v => v * M), z * M, ...bod(r, q.zn * q.d1).map(v => v * M), z * M); return C; }
function doskaVrstvy(w, q, z0) { const {n, bod} = os(w), d = (q.d0 + q.d1) / 2 * q.zn, W = {...w, a: plus(w.a, n, d), b: plus(w.b, n, d), t: q.t}, h = q.t / 2; return castiVrstvy(q).map(([a, b]) => { const B = [bod(a, d - h), bod(b, d - h), bod(b, d + h), bod(a, d + h)]; return murivo({w: W, B, z0, z1: z0 + w.v}, obrys([B])[0], '3d'); }); }

// rovnaký rám (tie isté drevá – drevostena.js) sa medzi prekresleniami nemení – jeho tvar sa počíta raz, zvlášť pre 2D a 3D
const TVAR3 = new WeakMap(), TVAR2 = new WeakMap(), raz = (M, x, f) => { let r = M.get(x.dreva); if (!r) M.set(x.dreva, r = f(x)); return r; };
const ram3 = x => raz(TVAR3, x, y => { const {plochy, ciary} = dosky(y); return {plochy, ciary: new Float32Array(ciary)}; });

// c – údaje od model3d.js: prvky, V = drevá modelu, pohlad, viditelny a vyber (otázky na prvok), zle = v kolízii, nad = id pod kurzorom, MAT, HRANA, z = podlaha steny (mm), rozsah = začiatok a koniec murovanej steny, pridaj = plocha s čiarami, text = hotový nápis
export function kresliSteny(c) {
  const {MAT, HRANA, pohlad} = c, v2d = pohlad === '2d', ramy = new Map();
  for (const x of c.V) { const w = x.p; if (w.typ !== 'stena') continue; ramy.set(w.id, x); const ram = c.viditelny(w, 'dstena'), opl = !v2d && c.viditelny(w, 'opl'); if (!ram && !opl) continue; const vyb = c.vyber(w.id), zla = c.zle(w.id), hrana = vyb ? HRANA.vyberDreva : zla ? HRANA.kolizia : c.nad === w.id ? HRANA.nadDreva : HRANA.drevo, drevo = vyb ? MAT.vyberPom : zla && MAT.kolizia ? MAT.kolizia : MAT.drevo;
    if (!v2d) { if (ram) { const {plochy, ciary} = ram3(x); c.pridaj(plochy, drevo, hrana, w.id, ciary, w, 'dstena'); }
      if (opl) for (const q of vrstvySteny(x, c.V, c.skladby)) { const T = doskaVrstvy(w, q, c.z(w)); for (const {plochy: g, ciary: L} of T) c.pridaj(g, vyb ? MAT.vyberPom : MAT.opl, vyb ? HRANA.vyberDreva : c.nad === w.id ? HRANA.nadDreva : HRANA.opl, w.id, L, w, 'opl'); } continue; }
    const L = vrstvySteny(x, c.V, c.skladby); if (L.length) c.pridaj(null, null, vyb ? hrana : HRANA.vrstva, w.id, L.flatMap(q => ciaryVrstvy(w, q, x.tvar.vrch + 1)), w, 'dstena');
    const {vypln, stojky} = raz(TVAR2, x, podorysRamu); c.pridaj(vypln.plochy, vyb ? MAT.vyberVyplne : MAT.vypln, hrana, w.id, vypln.ciary, w, 'dstena'); c.pridaj(stojky.plochy, drevo, hrana, w.id, stojky.ciary, w, 'dstena');
    const {p, u} = miestoZnacky(x, c.V, ZNACKA.vp, zn => Math.max(w.t / 2, ...L.filter(q => q.zn === zn).map(q => q.d1))), t = textNaPloche({p, t: x.znacka, vp: ZNACKA.vp, u, zar: 'stred'}, x.tvar.vrch + 100, ZNACKA.farba); t.userData.znacka = x.znacka; c.text(t); }
  for (const w of c.prvky) { if (w.typ !== 'stena' || !w.otvory || !c.viditelny(w, druhSteny(w)) || !c.viditelny(w, 'otvor')) continue; const x = ramy.get(w.id), zle = new Set((x ? x.chyby.filter(q => !q.info) : chybyOtvorov(w, ...c.rozsah(w), w.v)).map(q => q.o));
    for (const o of w.otvory) { const id = idOtvoru(w, o), vyb = c.vyber(id) || c.vyber(w.id), {plochy, ciary, symbol} = tvarOtvoru(w, o, c.z(w), pohlad), hrana = vyb ? HRANA.vyber : zle.has(o.id) ? HRANA.kolizia : c.nad === id ? HRANA.nad : HRANA.otvor;
      c.pridaj(plochy, vyb ? MAT.vyberOtvoru : MAT[o.d], hrana, id, ciary, w, 'otvor'); if (symbol.length) c.pridaj(null, null, vyb || hrana !== HRANA.otvor ? hrana : HRANA.symbol, id, symbol, w, 'otvor'); } }
}
