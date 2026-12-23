// Väzník ako väzba (22. 12. používateľ: „áno väzba… áno A má byť hlavné kreslenie“): zvislý rez krovom postavený na čiare a→b v pôdoryse.
//   prvok {id, typ:'vaznik', pd, hl, a, b, tid, ra?, rb? (úkos konca v pôdoryse, ° – ukosy.js), za? (len tento kus: o koľko horný pás presahuje za nosný väzník; inak podľa typu), vr? (len tento kus: počet vrstiev)} · typ (model.typy) {id:'V1', t (hrúbka), hp, dp, di (výšky: horný pás, dolný pás, diagonály), pole (najväčšie pole horného pásu), vr? (počet vrstiev hrubých t vedľa seba), uzly?}
// Tvar sa neukladá – počíta sa zo strechy a stien (tvarVaznika.js); pri zmene sklonu alebo stien sa prepočíta sám.
// Vlastník: tento súbor (typ, rad); zvonka vazniky(prvky, typy, podlazia) → [{p, typ, znacka, u, n, tvar | chyba}], typVaznika, platneTypyVaznikov, platnyVaznik, radVazieb, rozostup, novyRozostup (rad platí aj pre väzby krovu).
//   dreva = prúty ako dosky v priestore (spoločný tvar dreva – dreva.js)
//   tvar = {z0 (spodok), S:[od, do] po čiare (celý), W (rozsah dolného pásu a osi pásov – pruty.js), H:[[s, z]…] (vrch horného pásu), G (spodok dolného pásu), R (strecha), pruty:[{d:'hp'|'dp'|'di'|'zv', B:[[s, z]…]}], uzly:{h:[{s, z}], d:[{s, z}]}}; s = vzdialenosť od bodu a, z = absolútna výška (mm)
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {podklady} from './podklad.js';
import {platnePruty} from './pruty.js';
import {platneSpoje} from './delenie.js';
import {tvarVaznika} from './tvarVaznika.js';
import {predpona, vrstvy, hrubkaVaznika} from './druhy.js';
import {ocisluj} from './cislovanie.js';
import {nosnyPriKonci, NA_BOKU} from './nadvaznost.js';
import {pamat} from './pamat.js';

export const TYP_VAZNIKA = {t: 45, hp: 120, dp: 120, di: 80, pole: 2500};      // predvolený typ – všetko sa dá zmeniť v paneli
export const NAVYSE = {V: {kr: 120, sch: 1}, N: {za: 240}, PN: {za: 1500}};      // čo má navyše nový typ podľa druhu (druhy.js): kr = krokvička na páse pod valbou, sch = dolný pás po stenách rôznej výšky (schody.js), za = presah horného pásu za nosný väzník
const VOLITELNE = {V: ['kr', 'reb', 'del', 'pod', 'atv', 'atp', 'sch', 'schu', 'schv', 'zs', 'hzv', 'hzp', 'vr'], N: ['za', 'vr'], PN: ['za', 'vr']};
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
  const {strechaNad, opory} = podklady(prvky, podlazia), hotove = new Map();
  // väzník uložený na inom: koniec na boku nosného je vnútorný (nepredlžuje sa po okraj strechy); bez steny leží tak vysoko ako nosný
  const naBoku = (p, k) => { if (predpona(p.tid) !== 'V') return null; const n = nosnyPriKonci(V, typy, p, k); return n && Math.abs(n.d) <= NA_BOKU ? n.id : null; };
  const vazba = p => { if (hotove.has(p.id)) return hotove.get(p.id); hotove.set(p.id, null);      // null = práve sa počíta (dva väzníky opreté o seba navzájom)
    const e = odcitaj(p.b, p.a), L = dlzka(e), u = jednotkovy(e), typ = typVaznika(typy, p.tid), nad = strechaNad(p.pd, p.a, u, 0, L), O = nad ? opory(nad.pd).filter(o => naPriamke(p.a, u, o.B)) : [], na = [naBoku(p, 'a'), naBoku(p, 'b')];
    const Z = na.map(id => id && vazba(V.find(q => q.id === id))).filter(x => x && x.tvar).map(x => x.tvar.z0), kon = {ra: p.ra, rb: p.rb, nosne: na.map(Boolean), vyskaNosnych: Z.length ? Math.max(...Z) : null}, n = vrstvy(typ, p);
    const x = {p, typ, u, n: kolmy(u), sirka: hrubkaVaznika(typ, p), vrstiev: n, ...tvarRaz(JSON.stringify([p.a, p.b, p.za, n, kon, typ, nad && [nad.z, nad.r], O]), () => hotovy(p, u, L, typ, n, nad, O, kon))}; hotove.set(p.id, x); return x; };
  const out = V.map(vazba); ocisluj(out, typy); return out;
}
// tvar závisí len od čiary, typu, strechy nad ňou, podpôr na nej a nosných väzníkov na koncoch – pri kreslení iného prvku ostane hotový
const tvarRaz = pamat(1000), naPriamke = ([x, y], [ux, uy], B) => { let od = Infinity, po = -Infinity; for (const q of B) { const d = ux * (q[1] - y) - uy * (q[0] - x); if (d < od) od = d; if (d > po) po = d; } return od <= 1 && po >= -1; };
function hotovy(p, u, L, typ, n, nad, O, kon) {
  const T = typ.t * n, t = nad ? tvarVaznika(p.a, u, L, {...typ, t: T, ...(p.za >= 0 ? {za: p.za} : {})}, nad, O, kon) : {chyba: 'Nad väzníkom nie je strešná rovina.'}; if (t.chyba) return {chyba: t.chyba};
  const doska = (m, o, i) => ({P: p.a.slice(), u, n: kolmy(u), B: m.B, k0: i * typ.t - T / 2, k1: (i + 1) * typ.t - T / 2, ...(m.rezy ? {rezy: m.rezy} : {}), ...o, ...(i ? {vrstva: i} : {})});
  const vrstva = i => [...t.pruty.map(m => doska(m, {meno: m.d, i: m.i, kus: m.u}, i)), ...(t.ciapka && t.ciapka.pruty ? t.ciapka.pruty.map(m => doska(m, {meno: 'čiapka'}, i)) : [])];      // strojený väzník = rovnaké vrstvy vedľa seba (prvá je na začiatku zoznamu – s ňou pracuje rez)
  return {tvar: t, dreva: Array.from({length: n}, (_, i) => vrstva(i)).flat()};
}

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
