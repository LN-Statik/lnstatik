// Priečna väzba a jednotlivé krokvy (krokva KR – na väzníkoch alebo námetková, nárožná NK, úžľabná UK): tvar zo strechy nad čiarou, stien a väzníc pod ňou a z typu (krov.js).
//   Krokva: horná hrana na strešnej rovine, až po okraj strechy (presah); kde leží na pomúrnici alebo väznici, má zárez – najviac po typ.zmax (0 = polovica výšky), hlbšia podpora krokvu nezareže a ukáže sa ako prienik. Len na úsekoch, ktoré v smere väzby stúpajú.
//   Nárožná, úžľabná a námetková so zárezom (typ.zarez > 0) má zárez na celú šírku (cez roh ide šikmo) a jej konce sa orežú po ostatných krokvách; bez neho je to krokva na väzníkoch – ostane, ako je nakreslená.
//   Koniec v presahu (typ.kon): zvislý · kolmý na krokvu · vodorovne podrezaný s čelom výšky konv. Hrebeň (typ.hrb): zvislý rez · krokvy z bokov väznice, ktorá je v hrebeni · preplátovanie na polovicu hrúbky.
//   Nárožná leží o pokles roviny na boku nižšie, alebo (typ.skos) je hore skosená po oboch rovinách. Konce na nároží, v úžľabí a pri inej krokve: konceKrokiev.js, výmeny: vymena.js, ostatné časti väzby: castiVazby.js.
// Postup: najprv základ každej väzby (čo je nad ňou a pod ňou), potom väznice, až potom celý tvar – krokva musí poznať ostatné krokvy aj väznice.
// Vlastník: tento súbor (tvar, bez statiky); zvonka osPrvku(p) → {u, n, L}, obdlznik(P, u, n, od, po, k), hore(U, s) a spodok(U, s, kv) → výška strechy a spodku krokvy, zakladVazby(p, typ, Pk) → základ | {chyba}, tvarVazby(základ, väznice, členy, otvory) → {tvar, dreva} | {chyba}.
import {odcitaj, jednotkovy, kolmy, plus, dlzka, orez, plocha, skalar} from './rovina.js';
import {presahHrany} from './strecha.js';
import {rozsah, rozsahPasu, naCiare, podCiarou, poOkraj, EPS} from './podklad.js';
import {telesaPrutov, uzlyPrutov} from './pruty.js';
import {posunuta, ciara} from './pasy.js';
import {pokles, bokyNarozia} from './nadvaznost.js';
import {predpona, KRATKE} from './druhy.js';
import {smerUhla, dlzkaUkosu, rovinaRezu, koncePodlaObrysu} from './ukosy.js';
import {orezKonca} from './konceKrokiev.js';
import {castiVazby, tramVazby} from './castiVazby.js';
import {prerus} from './vymena.js';

const BEZ_STRECHY = {chyba: 'Nad väzbou nie je strešná rovina.'}, ROVNO = 1e-6, KUSOK = 200, NAJKRATSIA = 100;      // mm: kratší kus za hrebeňom neunesie nárožnú ani úžľabnú; kratší zvyšok po orezaní nie je krokva
export const osPrvku = p => { const u = jednotkovy(odcitaj(p.b, p.a)); return {u, n: kolmy(u), L: dlzka(odcitaj(p.b, p.a))}; };
export const obdlznik = (P, u, n, od, po, k) => [plus(plus(P, u, od), n, -k), plus(plus(P, u, po), n, -k), plus(plus(P, u, po), n, k), plus(plus(P, u, od), n, k)];
// výška strechy (horná hrana) a spodok krokvy v bode s; úseky U = [od, do, sklon, posun]
const usekV = (U, s) => U.find(x => s <= x[1] + EPS) || U[U.length - 1];
export const hore = (U, s) => { const x = usekV(U, s); return x[2] * s + x[3]; };
export const spodok = (U, s, kv) => { const x = usekV(U, s); return x[2] * s + x[3] - kv * Math.hypot(1, x[2]); };
const naObryse = (P, obrys) => (obrys || []).some((A, i) => { const B = obrys[(i + 1) % obrys.length], e = odcitaj(B, A), L = dlzka(e) || 1, w = odcitaj(P, A), t = skalar(w, e) / L; return t > -1 && t < L + 1 && Math.abs(skalar(w, kolmy(e))) / L < 1; });

export function zakladVazby(p, typ, Pk) {
  const {u, n, L} = osPrvku(p), pred = predpona(typ.id), zaklad = {p, typ, pred, u, n, L}, nad = Pk.strechaNad(p.pd, p.a, u, 0, L); if (!nad) return {...zaklad, ...BEZ_STRECHY};
  // samostatná krokva (KR, NK, UK) ide len medzi svojimi bodmi; po okraj strechy len tam, kde strecha hneď za bodom končí
  const kratka = KRATKE.has(pred), siroko = kratka && typ.zarez > 0 ? typ.ks / 2 : 0, smery = [p.ra, p.rb].map(f => f == null ? null : smerUhla(f)), uk = smery.map(v => v ? dlzkaUkosu(typ.ks, u, v) : 0);
  let U = poOkraj(p.a, u, L, nad, siroko ? L / 2 : null); if (!U || !U.length) return {...zaklad, ...BEZ_STRECHY}; const okraj = Math.max(...nad.r.hrany.map((_, i) => presahHrany(nad.r, i))) * 1.5 + 50;
  if (siroko && U.length > 1) U = U.filter(x => x[1] > 2 && x[0] < L - 2);      // za zlomom strechy pri svojom bode nepokračuje
  U = U.map(x => [kratka && U[0][0] < -okraj || smery[0] ? Math.max(x[0], -uk[0]) : x[0], kratka && U[U.length - 1][1] > L + okraj || smery[1] ? Math.min(x[1], L + uk[1]) : x[1], x[2], x[3] - (typ.skos ? 0 : pokles(p.a, u, (x[0] + x[1]) / 2, typ.ks, nad.plochy))]).filter(x => x[1] - x[0] > EPS); if (!U.length) return {...zaklad, ...BEZ_STRECHY};
  // úžľabná končí vo vnútornom rohu odkvapu zvislo na svoju os, ostatné po hranách odkvapu
  const okr = pred === 'UK' ? {od: U[0][0], po: U[U.length - 1][1], rezy: [[], []]} : koncePodlaObrysu(p.a, u, typ.ks, U[0][0], U[U.length - 1][1], nad.obrys || []); U[0][0] = okr.od; U[U.length - 1][1] = okr.po;
  const S0 = U[0][0], S1 = U[U.length - 1][1], stred = plus(p.a, u, (S0 + S1) / 2), ukosy = [0, 1].flatMap(i => smery[i] ? [rovinaRezu(i ? p.b : p.a, smery[i], stred)] : okr.rezy[i]);
  const opory = Pk.opory(nad.pd, true), steny = opory.map(o => naCiare(p.a, u, S0, S1, o, siroko)).filter(Boolean).sort((a, b) => a.s0 - b.s0), kraje = steny.length > 1 ? [steny[0], steny[steny.length - 1]] : null, zS = Pk.pd(p.pd).z + Pk.pd(p.pd).h;
  const useky = U.filter(x => Math.abs(x[2]) > ROVNO); if (!useky.length) return {...zaklad, chyba: 'V smere väzby strecha nestúpa – krokvy tu nevzniknú.'};
  // súvislé behy krokiev (dvojica v hrebeni je jeden) – cez ne ostatné krokvy neprejdú. Tesne vedľa vrcholu strechy (hrebeň, nárožie a úžľabie v jednom bode) ostane za hrebeňom len kúsok: krokva tam akoby končila a nárožná s úžľabnou idú celé
  const dotyk = useky.map((x, i) => i > 0 && x[0] - useky[i - 1][1] < EPS).concat(false), kusok = useky.map((x, i) => x[1] - x[0] < KUSOK && !(dotyk[i] && dotyk[i + 1])), spolu = dotyk.map((d, i) => d && !kusok[i - 1] && !kusok[i]);
  const behy = []; useky.forEach((x, i) => { if (spolu[i]) behy[behy.length - 1][1] = x[1]; else behy.push([x[0], x[1]]); });
  const z = {...zaklad, nad, U, S0, S1, smery, ukosy, kratka, siroko, steny, stenyPod: podCiarou(p.a, u, S0, S1, opory, siroko), kraje, zS, useky, dotyk, spolu, behy, naKraji: [S0, S1].map(s => naObryse(plus(p.a, u, s), nad.obrys))}; z.tram = tramVazby(z); return z;
}

// krokva v úseku [a, b] strechy z = k·s + q: spodná hrana je v miestach podpôr zdvihnutá (zárez)
function obrysKrokvy([a, b, k, q], kv, opory) {
  const zp = kv * Math.hypot(1, k), f = s => k * s + q - zp, X = new Set([a, b]); for (const o of opory) for (const s of [o.s0, o.s1, (o.z + zp - q) / k]) if (s > a && s < b && s >= o.s0 - 1e-6 && s <= o.s1 + 1e-6) X.add(s);
  const R = [...X].sort((x, y) => x - y), D = [], bod = (s, z) => { const l = D[D.length - 1]; if (!l || Math.hypot(l[0] - s, l[1] - z) > 0.01) D.push([s, z]); };
  for (let i = 0; i < R.length - 1; i++) { const m = (R[i] + R[i + 1]) / 2, o = opory.filter(x => m > x.s0 && m < x.s1 && x.z > f(m)).sort((x, y) => y.z - x.z)[0]; bod(R[i], o ? o.z : f(R[i])); bod(R[i + 1], o ? o.z : f(R[i + 1])); }
  return [...D, [b, k * b + q], [a, k * a + q]];
}
// koniec krokvy v presahu: s = kde sa končí strešná rovina, vyššie od neho krokva stúpa
function koniecVPresahu(B, s, k, q, typ) {
  const T = [s, k * s + q], zn = Math.sign(k); if (typ.kon === 'k') return orez(B, -zn, -zn * k, zn * (T[0] + k * T[1])); return typ.kon === 'v' ? orez(B, 0, -1, T[1] - typ.konv) : B;
}
const dlzkaPoOsi = (B, k) => { const h = Math.hypot(1, k), S = B.map(q => (q[0] + k * q[1]) / h); return Math.max(...S) - Math.min(...S); };

export function tvarVazby(z, vaznice, cleny, otvory) {
  if (z.chyba) return {chyba: z.chyba};
  const {p, typ, pred, u, n, U, S0, S1, ukosy, steny, kraje, zS, useky} = z, {ks, kv} = typ;
  const V = vaznice.filter(x => x.tvar && x.p.pd === p.pd).map(x => { const k = x.sirka / 2, B = obdlznik(x.p.a, x.u, x.n, 0, x.tvar.S[1], k), r = z.siroko ? rozsahPasu(p.a, u, z.siroko, S0, S1, B) : rozsah(p.a, u, S0, S1, B); return r && r[1] - r[0] > 1 ? {s0: r[0], s1: r[1], s: (r[0] + r[1]) / 2, z: x.tvar.z1, z0: x.tvar.zv, x} : null; }).filter(Boolean).sort((a, b) => a.s0 - b.s0);
  // zárez najviac po dovolenú hĺbku; hlbšia podpora krokvu nezareže a ukáže sa ako prienik. Šikmá krokva nad rohom sa podreže aj nad vyčnievajúcou stenou
  const zarez = o => o.z - Math.min(spodok(U, o.s0, kv), spodok(U, o.s1, kv)), najviac = o => (typ.zmax || kv / 2) * Math.hypot(1, usekV(U, (o.s0 + o.s1) / 2)[2]);
  const nadStenou = z.siroko ? steny.filter(o => o.pom).map(o => ({...o, s0: o.w0, s1: o.w1, z: o.zs})) : [], opory = steny.concat(V, nadStenou).filter(o => zarez(o) <= najviac(o));
  const casti = [], pridaj = (meno, B, k0, k1, navyse = null) => { if (B.length >= 3 && Math.abs(plocha(B)) > 100) casti.push({meno, B, k0, k1, P: p.a, u, n, ...(meno === 'krokva' && ukosy.length ? {rezy: ukosy} : {}), ...navyse}); };
  let konce = [S0, S1];
  const K = useky.map((x, i) => { let [a, b, k, q] = x, opreta = false; const rezy = [], spolu = [z.spolu[i], z.spolu[i + 1]], kraj = [a === S0, b === S1];
    for (const [j, s, von] of z.kratka && !z.siroko ? [] : [[0, a, -1], [1, b, 1]]) { if (kraj[j] && z.smery[j]) continue; const rezim = spolu[j] ? 'hreben' : z.dotyk[i + j] || kraj[j] && z.naKraji[j] ? 'okraj' : null, r = orezKonca(z, s, von, (a + b) / 2, cleny, rezim); if (!r) continue; if (r.prazdna) return null; if (j) b = r.s; else a = r.s; rezy.push(...r.rezy); if (kraj[j]) konce[j] = r.s; if (!rezim && (k > 0) === !j) opreta = true; }
    return rezy.length && b - a < NAJKRATSIA ? null : {a, b, k, q, rezy, spolu, i, opreta}; }).filter(Boolean);      // opretá = dolný koniec leží na inej krokve (úžľabnej)
  if (!K.length) return {chyba: 'Krokva tu nemá miesto – celá by bola v nárožnej alebo úžľabnej krokve.'};
  // hrebeň: krokvy z bokov väznice, ktorá v ňom leží, alebo preplátovanie
  const vHrebeni = s => V.find(v => v.s0 <= s + EPS && v.s1 >= s - EPS), susedia = K.slice(1).map((x, i) => [K[i], x]).filter(([l, r]) => l.spolu[1] && l.i + 1 === r.i && l.k > 0 && r.k < 0);
  if (typ.hrb === 'v') for (const [l, r] of susedia) { const v = vHrebeni(l.b); if (v) { l.b = v.s0; r.a = v.s1; } }
  if (typ.hrb === 'p') for (const [l, r] of susedia) { const h1 = kv * Math.hypot(1, l.k), h2 = kv * Math.hypot(1, r.k); l.plat = {k: r.k, q: r.q, h: h2, k0: -ks / 2, k1: 0}; r.plat = {k: l.k, q: l.q, h: h1, k0: 0, k1: ks / 2}; const s = l.b; l.b = s + h1 / (l.k - r.k) + 1; r.a = s - h2 / (l.k - r.k) - 1; }
  for (const x of K) { const {a, b, k, q, rezy, plat} = x, dole = k > 0 ? 0 : 1;
    let B = obrysKrokvy([a, b, k, q], kv, opory); if (pred === 'NK' && a === S0 && a > -1 && k > 0) B[B.length - 1] = [a - kv * k / Math.hypot(1, k), k * (a - kv * k / Math.hypot(1, k)) + q];      // nárožná krokva začína kolmo na os – v priamke za nárožným väzníkom
    if (dole ? b === S1 && z.naKraji[1] : a === S0 && z.naKraji[0]) B = koniecVPresahu(B, dole ? b : a, k, q, typ);
    const navyse = {...(x.opreta ? {opreta: true} : {}), ...(rezy.length ? {rezy: [...ukosy, ...rezy]} : {}), ...(typ.skos && pred === 'NK' ? {skos: bokyNarozia(z.nad.plochy, plus(p.a, u, (a + b) / 2), u)} : {})};
    const kusy = !plat ? [[B, -ks / 2, ks / 2, navyse]] : (() => { const cela = orez(B, -plat.k, 1, -plat.q), hlavna = orez(B, -plat.k, 1, plat.h - plat.q), jazyk = orez(cela, plat.k, -1, plat.q - plat.h); return [[hlavna, -ks / 2, ks / 2, {...navyse, dl: dlzkaPoOsi(cela, k)}], [jazyk, plat.k0, plat.k1, {...navyse, cast: true}]]; })();
    for (const [Q, k0, k1, nav] of kusy) for (const [cast, hore] of prerus(Q, k, q, z, otvory)) pridaj('krokva', cast, k0, k1, hore ? {...nav, opreta: true} : nav); }
  const podStrechou = B => { for (const [, , k, q] of U) if (Math.abs(k) > ROVNO) B = orez(B, -k, 1, -q); return B; }, podKrokvou = B => { for (const [, , k, q] of useky) B = orez(B, -k, 1, kv * Math.hypot(1, k) - q); return B; };
  const C = castiVazby(z, V, {pridaj, podStrechou, podKrokvou});
  // prúty nakreslené v reze: od osi krokvy alebo voľne, pod krokvou
  const W = {S0, S1, F: [S0, S1], N: [S0, S1], z0: zS, zd: null, zh: s => (hore(U, s) + spodok(U, s, kv)) / 2, na: {h: s => (hore(U, s) + spodok(U, s, kv)) / 2, hs: s => spodok(U, s, kv), hv: s => hore(U, s)}, orez: (B, q) => q.d === 'kl' ? podStrechou(B) : podKrokvou(B)};
  for (const x of telesaPrutov(typ.pruty || [], W)) { const d = typ.pruty[x.i].d, poc = casti.length;
    if (d === 'kl') { const g = Math.max(ks, typ.klm) / 2, h = x.s || typ.kls; pridaj('klieština', x.B, g, g + h); pridaj('klieština', x.B, -g - h, -g); } else pridaj(d === 'kr' ? 'krokva' : 'prút', x.B, -(x.s || ks) / 2, (x.s || ks) / 2);
    casti.slice(poc).forEach(c => Object.assign(c, {i: x.i, os: x.os, uz: x.uz, styk: x.styk})); }
  if (!casti.length) return {chyba: 'Krokva tu nemá miesto.'};
  const H = [[S0, hore(U, S0)], ...U.map(x => [x[1], x[2] * x[1] + x[3]])], [od, po] = z.kratka ? konce : [S0, S1];
  const medzery = K.map((x, i) => [i ? K[i - 1].b : od, x.a]).concat([[K[K.length - 1].b, po]]).filter(([a, b]) => b - a > 1);      // kde na čiare väzby krokva nie je (pod valbou, za úžľabím)
  return {tvar: {S: [od, po], medzery, W, H, osi: [...posunuta(H, -kv / 2), ...C.osi], uzly: uzlyPrutov(typ.pruty || [], W), vnutro: {hs: ciara(posunuta(H, -kv))}, z0: Math.min(...casti.flatMap(c => c.B.map(q => q[1]))), zU: kraje ? Math.max(kraje[0].z, kraje[1].z) : zS, zarez: steny.length ? Math.round(zarez(steny[0])) : null, opory: steny, stenyPod: z.stenyPod, vaznice: V, tahadla: C.tahadla, mimo: C.mimo}, dreva: casti};
}
