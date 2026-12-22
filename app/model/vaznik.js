// Väzník ako väzba (22. 12. používateľ: „áno väzba… áno A má byť hlavné kreslenie“): zvislý rez krovom postavený na čiare a→b v pôdoryse.
//   prvok {id, typ:'vaznik', pd, hl, a, b, tid, ra?, rb? (úkos konca v pôdoryse, ° – ukosy.js)} · typ (model.typy) {id:'V1', t (hrúbka), hp, dp, di (výšky: horný pás, dolný pás, diagonály), pole (najväčšie pole horného pásu), uzly?}
// Tvar sa neukladá – počíta sa zo strechy a stien (tvarVaznika.js); pri zmene sklonu alebo stien sa prepočíta sám.
// Vlastník: tento súbor (typ, značky, rad); zvonka vazniky(prvky, typy, podlazia) → [{p, typ, znacka, u, n, tvar | chyba}], typVaznika, platneTypyVaznikov, platnyVaznik, radVazieb, rozostup, novyRozostup (rad platí aj pre väzby krovu).
//   dreva = prúty ako dosky v priestore (spoločný tvar dreva – dreva.js)
//   tvar = {z0 (spodok), S:[od, do] po čiare (celý), W (rozsah dolného pásu a osi pásov – pruty.js), H:[[s, z]…] (vrch horného pásu), G (spodok dolného pásu), R (strecha), pruty:[{d:'hp'|'dp'|'di'|'zv', B:[[s, z]…]}], uzly:{h:[{s, z}], d:[{s, z}]}}; s = vzdialenosť od bodu a, z = absolútna výška (mm)
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {podklady} from './podklad.js';
import {platnePruty} from './pruty.js';
import {platneSpoje} from './delenie.js';
import {tvarVaznika} from './tvarVaznika.js';
import {predpona} from './druhy.js';

export const TYP_VAZNIKA = {t: 45, hp: 120, dp: 120, di: 80, pole: 2500};      // predvolený typ – všetko sa dá zmeniť v paneli
export const NAVYSE = {V: {kr: 120}, N: {za: 240}, PN: {za: 1500}};      // čo má navyše nový typ podľa druhu (druhy.js): kr = krokvička na páse pod valbou, za = presah horného pásu za nosný väzník
const VOLITELNE = {V: ['kr', 'reb', 'del', 'pod', 'atv', 'atp'], N: ['za'], PN: ['za']};
export const typVaznika = (typy, id) => (typy || []).find(t => t.id === id) || Object.assign({id: id || 'V1'}, TYP_VAZNIKA);

// ── kontrola pri otvorení súboru
const kladne = (v, z) => Number.isFinite(v) && v > 0 ? v : z, podiel = x => Number.isFinite(x) && x > 0 && x < 1;
export const platneTypyVaznikov = T => T.filter(t => t && /^(V|N|PN)\d+$/.test(t.id)).map(t => { const o = {id: t.id}; for (const k of Object.keys(TYP_VAZNIKA)) o[k] = kladne(t[k], TYP_VAZNIKA[k]);
  const U = t.uzly; if (U && U.n > 0 && Array.isArray(U.h) && Array.isArray(U.d) && U.h.every(x => Array.isArray(x) && x[0] >= 0 && x[0] < U.n && podiel(x[1])) && U.d.every(podiel)) o.uzly = {n: U.n, h: U.h, d: U.d}; if (Array.isArray(t.pruty)) o.pruty = platnePruty(t.pruty);
  if (t.od === 'obrys') o.od = 'obrys'; for (const k of ['hl', 'dl']) if (Array.isArray(t[k])) { const L = t[k].filter(x => Array.isArray(x) && x.length === 2 && x.every(Number.isFinite) && Math.abs(x[0]) <= 3 && Math.abs(x[1]) < 2e4).slice(0, 50); if (L.length) o[k] = L; }
  for (const k of ['hk', 'dk']) if (Array.isArray(t[k])) { const L = t[k].filter(x => Array.isArray(x) && x.length === 3 && x.every(Number.isFinite) && x[0] < x[1] && x[2] > 0).slice(0, 50); if (L.length) o[k] = L; }
  for (const k of ['hpv', 'hpp', 'dpv', 'dpp']) if (Number.isFinite(t[k]) && Math.abs(t[k]) < 1e5) o[k] = t[k];
  for (const k of VOLITELNE[predpona(t.id)]) if (Number.isFinite(t[k]) && t[k] >= 0 && t[k] < 1e5) o[k] = t[k]; Object.assign(o, platneSpoje(t)); return o; });      // tvar upravený v reze (tvarVaznika.js)
const bodOk = P => Array.isArray(P) && P.length === 2 && P.every(Number.isFinite);
export const platnyVaznik = p => bodOk(p.a) && bodOk(p.b) && dlzka(odcitaj(p.b, p.a)) >= 1 && typeof p.tid === 'string';

export function vazniky(prvky, typy, podlazia) {
  const V = prvky.filter(p => p.typ === 'vaznik'); if (!V.length) return [];
  const {strechaNad, opory} = podklady(prvky, podlazia);
  const out = V.map(p => { const u = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), typ = typVaznika(typy, p.tid);
    const nad = strechaNad(p.pd, p.a, u, 0, L);
    const t = nad ? tvarVaznika(p.a, u, L, typ, nad, opory(nad.pd), {ra: p.ra, rb: p.rb}) : {chyba: 'Nad väzníkom nie je strešná rovina.'};
    const doska = (m, o) => ({P: p.a, u, n: kolmy(u), B: m.B, k0: -typ.t / 2, k1: typ.t / 2, ...(m.rezy ? {rezy: m.rezy} : {}), ...o});
    return Object.assign({p, typ, u, n: kolmy(u), sirka: typ.t}, t.chyba ? {chyba: t.chyba} : {tvar: t, dreva: [...t.pruty.map(m => doska(m, {meno: m.d, i: m.i, kus: m.u})), ...(t.ciapka && t.ciapka.pruty ? t.ciapka.pruty.map(m => doska(m, {meno: 'čiapka'}))  : [])]}); });
  // značky: rovnaký typ a tvar (aj zrkadlový) = rovnaká značka; ďalší tvar toho istého typu V1.1, V1.2… (písmená a / b patria deleným väzníkom: spodná časť a čiapka)
  const tvary = new Map();
  for (const x of out) { const D = tvary.get(x.typ.id) || tvary.set(x.typ.id, []).get(x.typ.id); if (!x.tvar) { x.znacka = x.typ.id; continue; }
    const k = kluc(x.tvar, x); let i = D.indexOf(k); if (i < 0) i = D.push(k) - 1; x.znacka = x.typ.id + (i ? '.' + i : ''); }
  return out;
}
// tvar na celé 5 mm od svojho začiatku; menší z priameho a zrkadlového
function kluc(t, x) { const r = v => Math.round(v / 5), B = t.H.concat(t.G, t.uzly.h.map(q => [q.s, 0]), t.uzly.d.map(q => [q.s, 0]), t.pruty.filter(x => x.os).flatMap(x => x.os)), h = z => (z ? r(z - t.z0) : 0);
  const K = f => B.map(([s, z]) => r(f(s)) + ':' + h(z)).sort().join(); const uk = t.pruty.concat((t.ciapka && t.ciapka.pruty) || []).flatMap(q => (q.rezy || []).map(q2 => q.d + Math.round(Math.abs(skalar(q2.n, x.u)) * 50))).sort().join(), C = t.ciapka && t.ciapka.H ? t.ciapka.H.map(q => h(q[1])).sort().join() : '';
  return [K(s => s - t.S[0]), K(s => t.S[1] - s)].sort()[0] + '|' + uk + '|' + C; }

// ── rad väzníkov: rovnobežné čiary od prvej po bod K; roz = rozostup (null = len prvá a posledná), koniec = posledný presne pri K
export function radVazieb(a, b, K, roz, koniec, t) {
  const u = jednotkovy(odcitaj(b, a)), n = kolmy(u), d = vektorovy(u, odcitaj(K, a)), zn = Math.sign(d) || 1, D = Math.abs(d), P = [0];
  if (roz) for (let x = roz; x <= D + 1; x += roz) P.push(x);
  if ((koniec || !roz) && D - P[P.length - 1] >= t) P.push(D);
  const r = q => q.map(Math.round); return P.map(x => [r(plus(a, n, zn * x)), r(plus(b, n, zn * x))]);
}
// rovnobežné väzníky W (prvky) na nový rozostup – prvý ostáva; mení prvky na mieste
export function novyRozostup(W, roz) {
  const u = jednotkovy(odcitaj(W[0].b, W[0].a)), n = kolmy(u), Z = W.map(p => [skalar(odcitaj(p.a, W[0].a), n), p]).sort((x, y) => x[0] - y[0]), r = q => q.map(Math.round);
  if (Z[Z.length - 1][1] === W[0]) Z.reverse();      // kreslené opačným smerom
  const zn = Z.length > 1 && Z[1][0] < Z[0][0] ? -1 : 1;
  Z.forEach(([d, p], i) => { const o = Z[0][0] + zn * i * roz - d; p.a = r(plus(p.a, n, o)); p.b = r(plus(p.b, n, o)); });
}
// spoločný rozostup rovnobežných väzníkov: číslo, null = rôzny, undefined = nie sú rovnobežné alebo je len jeden
export function rozostup(W) {
  if (W.length < 2) return undefined; const u = jednotkovy(odcitaj(W[0].b, W[0].a)), n = kolmy(u); if (W.some(p => Math.abs(vektorovy(u, jednotkovy(odcitaj(p.b, p.a)))) > 1e-3)) return undefined;
  const Z = W.map(p => skalar(odcitaj(p.a, W[0].a), n)).sort((a, b) => a - b), R = Z.slice(1).map((z, i) => Math.round(z - Z[i])); return R.every(r => Math.abs(r - R[0]) <= 1) ? R[0] : null;
}
