// Pohľad na jeden prvok z dreva (väzník, väzba, väznica, panel, drevená stena, stĺp…) kolmo na jeho rovinu ako výkres: drevá prvku, čo ho nesie (steny, pomúrnice, väznice – rezané rovinou prvku) a strešná rovina nad ním.
//   Rovina pohľadu: vodorovne vzdialenosť po čiare prvku od bodu a, zvislo absolútna výška (mm); panel vo vlastnej rovine po svahu a naprieč. obrat = pohľad z druhej strany (zľava doprava naopak).
// Vlastník: tento súbor (čistý výpočet); zvonka pohladPrvku(Z, {prvok, obrat}) → geometria pohľadu (zdroj.js) + x (väzba), vyrez.
import {kotySteny} from '../kotySteny.js';
import {stuzenieVPohlade} from './stuzenieListu.js';
import {rozsah} from '../podklad.js';
import {obrys} from '../obrys.js';
import {deleniePasov} from '../delenie.js';
import {odcitaj, skalar, vektorovy, plus} from '../rovina.js';
import {obalBodov, spoj} from './tvary.js';
import {zberBodov, menaKusov} from './body.js';
import {podlaPolohy, idOtvoru} from '../otvory.js';
import {pohladOtvoru, nazovOtvoru} from '../znackaOtvoru.js';

const NAD_KLUCKOU = 1200, DALEKO = 1e5, OKOLO = 1000, KUS_STENY = 500, OKRAJ = 100;      // mm: steny a podpery sa hľadajú do 1 m za koncom prvku; pod uložením sa ukáže 0,5 m steny; voľný okraj výrezu
const zNa = (B, s) => { const Z = []; B.forEach((P, i) => { const Q = B[(i + 1) % B.length]; if ((P[0] - s) * (Q[0] - s) <= 0) { if (Math.abs(Q[0] - P[0]) < 1e-9) Z.push(P[1], Q[1]); else Z.push(P[1] + (Q[1] - P[1]) * (s - P[0]) / (Q[0] - P[0])); } }); return Z.length ? [Math.min(...Z), Math.max(...Z)] : null; };

// rez cudzej dosky rovinou (P, u): prierez dreva [[s, z]…] alebo null
function prierez(d, P, u, n) {
  const e = odcitaj(d.P, P), c = skalar(d.u, n), S = d.B.map(q => q[0]), a = Math.min(...S), b = Math.max(...S); if (Math.abs(c) < 0.05) return null;
  const R = [d.k0, d.k1].map(k => { const t = Math.max(a, Math.min(b, -(skalar(e, n) + k * skalar(d.n, n)) / c)), raz = Math.abs(skalar(e, n) + t * c + k * skalar(d.n, n)) < 1, z = zNa(d.B, t); return z && {s: skalar(e, u) + t * skalar(d.u, u) + k * skalar(d.n, u), z, raz}; });
  if (R.some(r => !r) || !R.some(r => r.raz) || Math.abs(R[0].s - R[1].s) < 0.5) return null; const [p, q] = R; return [[p.s, p.z[0]], [q.s, q.z[0]], [q.s, q.z[1]], [p.s, p.z[1]]];
}
// kóty drevenej steny v rovine pohľadu
function retazeListu(x, zr) { const K = kotySteny(x), na = L => zr(L.map(s => [s, 0])).map(q => q[0]).sort((a, b) => a - b), t = x.tvar; return {S: na(t.S), V: [t.z0, t.vrch], hore: [na(K.lica), na(K.osi)], dole: [na(K.kratke), na(K.otvory)], bok: [...K.vysky.slice(1, -1), ...K.rozpery].sort((a, b) => a - b)}; }
// okná a dvere drevenej steny: za rámom sklo s rámom a smerom otvárania, navrchu názov s rozmerom
function otvorySteny(x, zr) {
  const vzadu = [], navrchu = []; for (const o of podlaPolohy(x.p)) { const na = B => zr(B.map(([s, z]) => [o.s + s, x.tvar.z0 + o.p + z])), q = pohladOtvoru(o), k = (tr, vypln, hrany = null) => vzadu.push({druh: 'otvor', id: x.p.id, cast: idOtvoru(x.p, o), tr, vypln, hrany, o: null, vzadu: true});
    k('otvorPole', [na(q.pole)]); if (q.ram.length) k('otvorRam', q.ram.map(na)); if (q.sklo.length) k('otvorSklo', q.sklo.map(na)); if (q.symbol.length) k('otvorZnak', null, q.symbol.map(na)); if (q.klucka.length) k('otvor', null, q.klucka.map(na));
    const [t, pod] = nazovOtvoru(o), [meno, rozmer] = [t.slice(0, t.indexOf(' ')), t.slice(t.indexOf(' ') + 1)], [sirka, vyska] = rozmer.split(/ × /), P = pod ? [pod] : []; navrchu.push({druh: 'otvor', id: x.p.id, cast: idOtvoru(x.p, o), napis: {t, pod, casti: [na(o.d === 'okno' || o.h < 1700 ? q.pole : q.pole.map(([s, z]) => [s, z || NAD_KLUCKOU]))], uzsie: [[meno, rozmer, ...P], [meno, sirka + ' ×', vyska, ...P], [meno, sirka + ' ×', vyska]]}, o: null}); }
  return {vzadu, navrchu};
}
export function pohladPrvku(Z, {prvok, obrat = false}) {
  const {hranoly, krov, strechy} = Z.telesa(), x = krov.find(q => q.p.id === prvok); if (!x) return {chyba: 'Prvok v modeli už nie je.'}; if (!x.dreva || !x.dreva.length || !x.tvar) return {chyba: x.chyba || 'Prvok nemá tvar.'};
  const kusy = [], podpery = [], body = zberBodov(), podpera = V => podpery.push({o: obalBodov(V), z: V[2][1]});      // podpery = rezané cudzie telesá (na nich prvok leží) – podľa nich je výrez
  const kus = (druh, id, tr, V, o = {}) => { kusy.push({druh, id, tr, vypln: [V], hrany: null, o: obalBodov(V), ...o}); body.pridaj(druh, id, V, {kus: o.kus}); };
  let zr = V => V; const R = x.dreva[0].ram;
  if (R) { const N = menaKusov(x.dreva); x.dreva.forEach((d, i) => { if (d.ram === R) kus(x.druh, x.p.id, 'drevoHl', d.B, {kus: N[i]}); }); }
  else {
    const P = x.p.a || x.dreva[0].P, {u, n} = x, S = x.tvar.S, od = S[0] - OKOLO, po = S[1] + OKOLO; if (obrat) zr = V => V.map(([s, z]) => [-s, z]);
    // zvislé telesá na čiare prvku: rez stenou, pomúrnicou, stropom…; obrysy murovanej steny s otvorom má v častiach
    const steny = []; for (const k0 of hranoly.filter(k => Z.pd(k.w.pd) === Z.pd(x.p.pd) && k.w.id !== x.p.id)) for (const k of k0.casti || [k0]) { const r = rozsah(P, u, od, po, k.B); if (!r || r[1] - r[0] <= 1) continue; const V = zr([[r[0], k.z0], [r[1], k.z0], [r[1], k.z1], [r[0], k.z1]]);
      if (k0.druh === 'stena') { steny.push(V); podpera(V); body.pridaj('stena', k0.id, V); } else kus(k0.druh, k0.id, (k0.druh === 'pom' ? 'pom' : 'teleso') + 'Rez', V, {hl: 0, vzadu: true}); podpera(V); }
    if (steny.length) kusy.unshift({druh: 'stena', id: 'steny', tr: 'stenaRez', vypln: steny, hrany: obrys(steny).flatMap(o => o.hrany), o: obalBodov(steny.flat()), hl: 0, vzadu: true});      // steny, ktoré sa dotýkajú, sú v reze jedno murivo
    // drevá: vlastné v rovine prvku celé, cudzie rezané; vzadu skôr, vpredu neskôr (pohľad v smere kolmice n)
    for (const y of krov) { if (!y.dreva || y.p.typ === 'stuz' || Z.pd(y.p.pd) !== Z.pd(x.p.pd)) continue; const N = menaKusov(y.dreva); for (const [i, d0] of y.dreva.entries()) { const d = d0.ram ? d0.doska : d0; if (!d) continue; const e = odcitaj(d.P, P);
      if (y === x && Math.abs(vektorovy(d.u, u)) < 1e-3) { const zn = Math.sign(skalar(d.u, u)), o = skalar(e, u), h = skalar(e, n) + zn * (d.k0 + d.k1) / 2; kus(x.druh, x.p.id, 'drevoHl', zr(d.B.map(([s, z]) => [o + zn * s, z])), {hl: h, vlastne: true, kus: N[i]}); }
      else if (y !== x || !d0.ram) { const V = prierez(d, P, u, n); if (V && V[0][0] > od && V[1][0] < po) { kus(y.druh, y.p.id, 'drevoRez', zr(V), {hl: 0, kriz: true, kus: N[i]}); if (y !== x) podpera(zr(V)); } } } }
    kusy.sort((a, b) => !!b.vzadu - !!a.vzadu || (obrat ? a.hl - b.hl : b.hl - a.hl)); if (x.p.typ === 'stena') { const O = otvorySteny(x, zr); kusy.unshift(...O.vzadu); kusy.push(...O.navrchu); }
    kusy.push(...stuzenieVPohlade(x, krov.filter(y => y.p.typ === 'stuz' && y.dreva.length && Z.pd(y.p.pd) === Z.pd(x.p.pd)), zr)); if (x.p.typ === 'vaznik') { const H = deleniePasov(x, Z.m.rezivo).flatMap(q => q.spoje).map(q => zr([q.A, q.B])); if (H.length) kusy.push({druh: x.druh, id: x.p.id, tr: 'spoj', vypln: null, hrany: H, o: null}); }
    for (const s of strechy.filter(s => Z.pd(s.p.pd) === Z.pd(x.p.pd))) { const H = s.plochy.map(f => { const r = rozsah(P, u, -DALEKO, DALEKO, f.body), z = t => { const q = plus(P, u, t); return f.rov[0] * q[0] + f.rov[1] * q[1] + f.rov[2]; }; return r && r[1] - r[0] > 1 && r[0] < po && r[1] > od ? zr([[r[0], z(r[0])], [r[1], z(r[1])]]) : null; }).filter(Boolean);
      if (H.length) { kusy.push({druh: 'strecha', id: s.p.id, tr: 'strecha', vypln: null, hrany: H, o: null}); body.pridaj('strecha', s.p.id, H.flat(), {H: H.map((_, i) => [2 * i, 2 * i + 1])}); } }
    const uzly = x.tvar.uzly && x.tvar.uzly.h ? [...x.tvar.uzly.h, ...x.tvar.uzly.d].map(q => [q.s, q.z]) : []; if (uzly.length) body.pridaj(x.druh, x.p.id, zr(uzly), {H: [], kus: 'uzly'});
  }
  const vl = kusy.filter(k => k.vlastne || R).reduce((o, k) => spoj(o, k.o), null), jeho = podpery.filter(p => p.o[0] < vl[2] + 1 && p.o[2] > vl[0] - 1), pod = jeho.map(p => p.z), dole = Math.min(vl[1], ...pod) - (pod.length ? KUS_STENY : 0);
  const L = jeho.filter(p => p.o[3] > dole).reduce((o, p) => spoj(o, p.o), vl), vyrez = [Math.min(vl[0], L[0]) - OKRAJ, dole - (pod.length ? 0 : OKRAJ), Math.max(vl[2], L[2]) + OKRAJ, vl[3] + OKRAJ];
  return {kusy, body: body.L, vyrez, x, krov, zr, ...(x.p.typ === 'stena' && !R ? {retaze: retazeListu(x, zr)} : {})};
}
