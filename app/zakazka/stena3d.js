// Drevené steny, okná a dvere na ploche (mm → m): drevená stena (v 3D rám, v pôdoryse obrys a stojky), okno a dvere (v pôdoryse zaužívaná značka, v 3D tabuľa; v drevenej stene bez rámu a krídla, aby sa nedali pomýliť s drevom – 23. 12. používateľ), značka steny AW01.
// Drevo zo skladby steny (ostatné vrstvy sa nekreslia): dosky v pôdoryse ako jemné čiary; v 3D dosky a laty kreslí oplastenie3d.js.
// Vlastník: tento súbor; zvonka doskaVrstvy(stena, vrstva, z) → [teleso…] (celá vrstva s otvormi), kresliSteny(c) (drevené steny a otvory všetkých stien aj murovaných; c dáva model3d.js: čo je vidno, vybraté, v kolízii, materiály a pridaj()).
import {plus} from '../model/rovina.js';
import {useky, podlaPolohy, idOtvoru, chybyOtvorov} from '../model/otvory.js';
import {druhSteny, jeDrevena} from '../model/typSteny.js';
import {PISMO} from './popisy3d.js';
import {dosky} from './doska.js';
import {obrys} from '../model/obrys.js';
import {vrstvySteny} from '../model/oplastenie.js';
import {vModeli} from '../model/latky.js';
import {znackaSteny} from '../model/znackyPrvkov.js';
import {poleOtvoru, znackaOtvoru} from '../model/znackaOtvoru.js';
import {os, zber, plocha, murivo} from './murivo3d.js';
import {tvar, klucDreva} from './tvary.js';

const M = 0.001, E = 0.5, ZNACKA = {vp: PISMO, od: 70};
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
  const Z = zber(), Y = zber(), {bod} = os(w), s0 = o.s, s1 = o.s + o.w, okno = o.d === 'okno', kridla = o.kr === 2 ? [[s0, (s0 + s1) / 2, 'a'], [(s0 + s1) / 2, s1, 'b']] : [[s0, s1, o.zav]];
  if (pohlad === '2d') { const z = z0 + w.v + vyskaPom(w) + 2, {ciary, symbol} = znackaOtvoru(w, o), daj = X => ([p, q]) => X.ciara([...p, z], [...q, z]); plocha(Z, poleOtvoru(w, o), z, true); ciary.forEach(daj(Z)); symbol.forEach(daj(Y)); return {...Z.hotovo(), symbol: Y.C}; }      // nad pomúrnicou – značka okna je v pôdoryse vždy vidno
  const d = z0 + o.p, v = z0 + o.p + o.h, r = okno ? 60 : 0, ram = (p, q, a, b, k) => { const B = [[p, a], [q, a], [q, b], [p, b]]; B.forEach((x, i) => { const y = B[(i + 1) % 4]; Z.ciara([...bod(x[0], k), x[1]], [...bod(y[0], k), y[1]]); }); };
  Z.stvorec([...bod(s0, 0), d], [...bod(s1, 0), d], [...bod(s1, 0), v], [...bod(s0, 0), v]);
  if (jeDrevena(w)) ram(s0, s1, d, v, 0);      // len obrys na zvýraznenie, inak ho nevidno
  else if (okno) { ram(s0, s1, d, v, 0); for (const [p, q] of kridla) ram(p + r, q - r, d + r, v - r, 0); }
  else if (o.kr !== 0) for (const [p, q, zav] of kridla) { ram(p, q, d, v, 0); const k = zav === 'a' ? q - 90 : p + 90; Z.ciara([...bod(k, 0), d + 1000], [...bod(k, 0), d + 1120]); }
  return {...Z.hotovo(), symbol: Y.C};
}

// drevá steny v 3D po materiáloch; pri úprave steny aj vybraté kusy a kus pod kurzorom zvlášť → [[drevá, materiál, hrana]…]
function skupinyDriev(x, uprava, bezne, vyb, {MAT, HRANA}) {
  if (!uprava && !x.dreva.some(d => d.ocel)) return [[x.dreva, ...bezne]]; const G = new Map(); for (const d of x.dreva) { const k = (uprava && uprava.stav(d) || '') + (d.ocel ? '+' : ''); (G.get(k) || G.set(k, []).get(k)).push(d); }
  return [...G].map(([k, D]) => { const ocel = k.endsWith('+'), st = k.replace('+', ''); return [D, st === 'vyber' || vyb ? MAT.vyberPom : ocel ? MAT.ocel : bezne[0], st === 'vyber' ? HRANA.vyberDreva : st === 'nad' ? HRANA.nadDreva : ocel && !vyb ? HRANA.ocel : bezne[1]]; });
}
// vrstva v pôdoryse: jej vonkajší líc prerušený otvormi a rámom pripojenej steny; v 3D doska rovnakého tvaru s dierami
const castiVrstvy = q => q.medzery.reduce((U, [p, r]) => U.flatMap(([a, b]) => r <= a || p >= b ? [[a, b]] : [[a, p], [r, b]].filter(([c, d]) => d - c > E)), [q.S]);
function ciaryVrstvy(w, q, z) { const {bod} = os(w), C = []; for (const [a, b] of castiVrstvy(q)) for (const [p, r] of useky(w, a, b)) C.push(...bod(p, q.zn * q.d1).map(v => v * M), z * M, ...bod(r, q.zn * q.d1).map(v => v * M), z * M); return C; }
export function doskaVrstvy(w, q, z0) { const {n, bod} = os(w), d = (q.d0 + q.d1) / 2 * q.zn, W = {...w, a: plus(w.a, n, d), b: plus(w.b, n, d), t: q.t}, h = q.t / 2; return castiVrstvy(q).map(([a, b]) => { const B = [bod(a, d - h), bod(b, d - h), bod(b, d + h), bod(a, d + h)]; return murivo({w: W, B, z0, z1: z0 + w.v}, obrys([B])[0], '3d'); }); }

// c – údaje od model3d.js: prvky, V = drevá modelu, pohlad, viditelny a vyber (otázky na prvok), zle = v kolízii, nad = id pod kurzorom, MAT, HRANA, z = podlaha steny (mm), rozsah = začiatok a koniec murovanej steny, daj = hotový tvar zo skladu, pridaj = plocha s čiarami, objekt = hotový nápis
export function kresliSteny(c) {
  const {MAT, HRANA, pohlad} = c, v2d = pohlad === '2d', ramy = new Map(), kde = w => [w.a, w.b, w.t, w.v, w.otvory];
  for (const x of c.V) { const w = x.p; if (w.typ !== 'stena') continue; ramy.set(w.id, x); if (!c.viditelny(w, 'dstena')) continue; const vyb = c.vyber(w.id), zla = c.zle(w.id), hrana = vyb ? HRANA.vyberDreva : zla ? HRANA.kolizia : c.nad(w.id) ? HRANA.nadDreva : HRANA.drevo, drevo = vyb ? MAT.vyberPom : zla && MAT.kolizia ? MAT.kolizia : MAT.drevo;
    if (!v2d) { for (const [D, mat, ciara] of skupinyDriev(x, c.uprava && c.uprava.id === w.id ? c.uprava : null, [drevo, hrana], vyb, c)) c.pridaj(c.daj(klucDreva(D), () => tvar(dosky({dreva: D}))), mat, ciara, w.id, w, 'dstena'); continue; }
    const z = x.tvar.vrch, D = vrstvySteny(x, c.V, c.skladby).filter(q => vModeli(q.v.k) && !q.v.b); if (D.length) c.pridaj(c.daj('v' + JSON.stringify([kde(w), D, z]), () => tvar({ciary: D.flatMap(q => ciaryVrstvy(w, q, z + 1))})), null, vyb ? hrana : HRANA.vrstva, w.id, w, 'dstena');
    const [vypln, stojky] = c.daj('r' + klucDreva(x.dreva) + JSON.stringify([kde(w), x.tvar.S, z]), () => { const r = podorysRamu(x); return [tvar(r.vypln), tvar(r.stojky)]; }); c.pridaj(vypln, vyb ? MAT.vyberVyplne : MAT.vypln, hrana, w.id, w, 'dstena'); c.pridaj(stojky, drevo, hrana, w.id, w, 'dstena');
    const q = znackaSteny(x, c.V, {...ZNACKA, spoje: c.spojeNa, siaha: zn => Math.max(w.t / 2, ...D.filter(l => l.zn === zn).map(l => l.d1))}); c.popisy.push({q, z, pd: c.pd(w.pd)}); }
  for (const w of c.prvky) { if (w.typ !== 'stena' || !w.otvory || !c.viditelny(w, druhSteny(w)) || !c.viditelny(w, 'otvor')) continue; const x = ramy.get(w.id), zle = new Set((x ? x.chyby.filter(q => !q.info) : chybyOtvorov(w, ...c.rozsah(w), w.v)).map(q => q.o));
    for (const o of w.otvory) { const id = idOtvoru(w, o), vyb = c.vyber(id) || c.vyber(w.id), hrana = vyb ? HRANA.vyber : zle.has(o.id) ? HRANA.kolizia : c.nad(id) ? HRANA.nad : !v2d && jeDrevena(w) ? null : HRANA.otvor;
      const [T, symbol] = c.daj('n' + JSON.stringify([w.a, w.b, w.t, w.v, w.pom, o, c.z(w), pohlad]), () => { const r = tvarOtvoru(w, o, c.z(w), pohlad); return [tvar(r), r.symbol.length ? tvar({ciary: r.symbol}) : null]; });
      c.pridaj(T, vyb ? MAT.vyberOtvoru : MAT[o.d], hrana, id, w, 'otvor'); if (symbol) c.pridaj(symbol, null, vyb || hrana !== HRANA.otvor ? hrana : HRANA.symbol, id, w, 'otvor'); } }
}
