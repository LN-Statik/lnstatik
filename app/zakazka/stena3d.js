// Drevené steny, okná a dvere na ploche (mm → m): drevená stena (v 3D rám, v pôdoryse obrys a stojky), okno a dvere (v pôdoryse zaužívaná značka, v 3D tabuľa a krídlo), značka steny AW01.
// Vrstvy steny (model/oplastenie.js): v pôdoryse jemné čiary, v 3D plné opláštenie s otvormi, keď je zapnuté v ľavom paneli.
// Vlastník: tento súbor; zvonka kresliSteny(c) (drevené steny a otvory všetkých stien aj murovaných; c dáva model3d.js: čo je vidno, vybraté, v kolízii, materiály a pridaj()).
import {odcitaj, plus, skalar} from '../model/rovina.js';
import {useky, podlaPolohy, idOtvoru, chybyOtvorov} from '../model/otvory.js';
import {druhSteny} from '../model/typSteny.js';
import {textNaPloche} from './text3d.js';
import {dosky} from './doska.js';
import {obrys} from '../model/obrys.js';
import {vrstvySteny} from '../model/oplastenie.js';
import {os, zber, plocha, murivo} from './murivo3d.js';
import {tvar, klucDreva} from './tvary.js';

const M = 0.001, E = 0.5, ZNACKA = {vp: 220, farba: 0xD9C6A3};      // značka steny rovnaká ako značka väzby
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

// c – údaje od model3d.js: prvky, V = drevá modelu, pohlad, viditelny a vyber (otázky na prvok), zle = v kolízii, nad = id pod kurzorom, MAT, HRANA, z = podlaha steny (mm), rozsah = začiatok a koniec murovanej steny, daj = hotový tvar zo skladu, pridaj = plocha s čiarami, objekt = hotový nápis
export function kresliSteny(c) {
  const {MAT, HRANA, pohlad} = c, v2d = pohlad === '2d', ramy = new Map(), kde = w => [w.a, w.b, w.t, w.v, w.otvory];
  for (const x of c.V) { const w = x.p; if (w.typ !== 'stena') continue; ramy.set(w.id, x); const ram = c.viditelny(w, 'dstena'), opl = !v2d && c.viditelny(w, 'opl'); if (!ram && !opl) continue; const vyb = c.vyber(w.id), zla = c.zle(w.id), hrana = vyb ? HRANA.vyberDreva : zla ? HRANA.kolizia : c.nad === w.id ? HRANA.nadDreva : HRANA.drevo, drevo = vyb ? MAT.vyberPom : zla && MAT.kolizia ? MAT.kolizia : MAT.drevo;
    if (!v2d) { if (ram) c.pridaj(c.daj(klucDreva(x.dreva), () => tvar(dosky(x))), drevo, hrana, w.id, w, 'dstena');
      if (opl) for (const q of vrstvySteny(x, c.V, c.skladby)) for (const T of c.daj('l' + JSON.stringify([kde(w), q, c.z(w)]), () => doskaVrstvy(w, q, c.z(w)).map(tvar))) c.pridaj(T, vyb ? MAT.vyberPom : MAT.opl, vyb ? HRANA.vyberDreva : c.nad === w.id ? HRANA.nadDreva : HRANA.opl, w.id, w, 'opl'); continue; }
    const L = vrstvySteny(x, c.V, c.skladby), z = x.tvar.vrch; if (L.length) c.pridaj(c.daj('v' + JSON.stringify([kde(w), L, z]), () => tvar({ciary: L.flatMap(q => ciaryVrstvy(w, q, z + 1))})), null, vyb ? hrana : HRANA.vrstva, w.id, w, 'dstena');
    const [vypln, stojky] = c.daj('r' + klucDreva(x.dreva) + JSON.stringify([kde(w), x.tvar.S, z]), () => { const r = podorysRamu(x); return [tvar(r.vypln), tvar(r.stojky)]; }); c.pridaj(vypln, vyb ? MAT.vyberVyplne : MAT.vypln, hrana, w.id, w, 'dstena'); c.pridaj(stojky, drevo, hrana, w.id, w, 'dstena');
    const q = {...miestoZnacky(x, c.V, ZNACKA.vp, zn => Math.max(w.t / 2, ...L.filter(l => l.zn === zn).map(l => l.d1))), t: x.znacka, vp: ZNACKA.vp, zar: 'stred'}; c.objekt(c.daj('z' + JSON.stringify([q, z]), () => { const o = textNaPloche(q, z + 100, ZNACKA.farba); o.userData.znacka = q.t; return o; })); }
  for (const w of c.prvky) { if (w.typ !== 'stena' || !w.otvory || !c.viditelny(w, druhSteny(w)) || !c.viditelny(w, 'otvor')) continue; const x = ramy.get(w.id), zle = new Set((x ? x.chyby.filter(q => !q.info) : chybyOtvorov(w, ...c.rozsah(w), w.v)).map(q => q.o));
    for (const o of w.otvory) { const id = idOtvoru(w, o), vyb = c.vyber(id) || c.vyber(w.id), hrana = vyb ? HRANA.vyber : zle.has(o.id) ? HRANA.kolizia : c.nad === id ? HRANA.nad : HRANA.otvor;
      const [T, symbol] = c.daj('n' + JSON.stringify([w.a, w.b, w.t, w.v, w.pom, o, c.z(w), pohlad]), () => { const r = tvarOtvoru(w, o, c.z(w), pohlad); return [tvar(r), r.symbol.length ? tvar({ciary: r.symbol}) : null]; });
      c.pridaj(T, vyb ? MAT.vyberOtvoru : MAT[o.d], hrana, id, w, 'otvor'); if (symbol) c.pridaj(symbol, null, vyb || hrana !== HRANA.otvor ? hrana : HRANA.symbol, id, w, 'otvor'); } }
}
