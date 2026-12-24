// Väzník ako väzba (22. 12. používateľ: „áno väzba… áno A má byť hlavné kreslenie“): zvislý rez krovom postavený na čiare a→b v pôdoryse.
//   prvok {id, typ:'vaznik', pd, hl, a, b, tid, ra?, rb? (úkos konca v pôdoryse, ° – ukosy.js), za? (len tento kus: o koľko horný pás presahuje za nosný väzník; inak podľa typu), vr? (len tento kus: počet vrstiev), hpv?, hpp? (len tento kus: presah horného pásu na začiatku a na konci od obrysu stien, mm; inak podľa typu a strechy)} · typ (model.typy) {id:'V1', t (hrúbka), hp, dp, di (výšky: horný pás, dolný pás, diagonály), pole (najväčšie pole horného pásu), vr? (počet vrstiev hrubých t vedľa seba), uzly?}
// Tvar sa neukladá – počíta sa zo strechy a stien (tvarVaznika.js); pri zmene sklonu alebo stien sa prepočíta sám.
// Vlastník: tento súbor (typ); zvonka vazniky(prvky, typy, podlazia) → [{p, typ, znacka, u, n, tvar | chyba, orez? (námetok nakreslený až cez nosný: kde sa orezal)}], PRESAH {koniec: kľúč vlastného presahu}, vlastnyPresah(p) → {hpv?, hpp?}, typVaznika, platneTypyVaznikov, platnyVaznik. Rad väzníkov: rad.js.
//   dreva = prúty ako dosky v priestore (spoločný tvar dreva – dreva.js)
//   tvar = {z0 (spodok), S:[od, do] po čiare (celý), W (rozsah dolného pásu a osi pásov – pruty.js), H:[[s, z]…] (vrch horného pásu), G (spodok dolného pásu), R (strecha), pruty:[{d:'hp'|'dp'|'di'|'zv', B:[[s, z]…]}], uzly:{h:[{s, z}], d:[{s, z}]}}; s = vzdialenosť od bodu a, z = absolútna výška (mm)
import {odcitaj, jednotkovy, kolmy, skalar, vektorovy, dlzka} from './rovina.js';
import {podklady} from './podklad.js';
import {medzeVKutoch} from './kutPresahu.js';
import {platnePruty} from './pruty.js';
import {platneSpoje} from './delenie.js';
import {tvarVaznika} from './tvarVaznika.js';
import {stojiVCeste} from './zaNosnym.js';
import {predpona, vrstvy, hrubkaVaznika, POLOVICNE} from './druhy.js';
import {ocisluj} from './cislovanie.js';
import {nosnyPriKonci, pozdlzSteny, orezNaNosnom, NA_BOKU} from './nadvaznost.js';
import {pamat} from './pamat.js';
import {VYROBNE_POLE} from './vyplnNametku.js';

export const TYP_VAZNIKA = {t: 45, hp: 120, dp: 120, di: 80, pole: 2500};      // predvolený typ – všetko sa dá zmeniť v paneli
export const NAVYSE = {V: {kr: 120, sch: 1}, N: {za: 240, kr: 120, pole: VYROBNE_POLE}, PN: {za: 1500, pole: VYROBNE_POLE}};      // čo má navyše nový typ podľa druhu (druhy.js): kr = krokva na páse pod valbou (pri námetku pod úžľabím), sch = dolný pás po stenách rôznej výšky (schody.js), za = presah horného pásu za nosný väzník
const VOLITELNE = {V: ['vd', 'kr', 'reb', 'del', 'pod', 'atv', 'atp', 'sch', 'schu', 'schv', 'zs', 'hzv', 'hzp', 'vr', 'bzv', 'bzp'], N: ['vd', 'za', 'kr', 'vr', 'bzv', 'bzp'], PN: ['vd', 'za', 'vr', 'bzv', 'bzp']};
export const typVaznika = (typy, id) => (typy || []).find(t => t.id === id) || Object.assign({id: id || 'V1'}, TYP_VAZNIKA);

// ── kontrola pri otvorení súboru
const kladne = (v, z) => Number.isFinite(v) && v > 0 ? v : z, podiel = x => Number.isFinite(x) && x > 0 && x < 1;
export const platneTypyVaznikov = T => T.filter(t => t && /^(V|N|PN)\d+$/.test(t.id)).map(t => { const o = {id: t.id}; for (const [k, z] of Object.entries({...TYP_VAZNIKA, ...(NAVYSE[predpona(t.id)].pole ? {pole: VYROBNE_POLE} : {})})) o[k] = kladne(t[k], z);
  const U = t.uzly; if (U && U.n > 0 && Array.isArray(U.h) && Array.isArray(U.d) && U.h.every(x => Array.isArray(x) && x[0] >= 0 && x[0] < U.n && podiel(x[1])) && U.d.every(podiel)) o.uzly = {n: U.n, h: U.h, d: U.d}; if (Array.isArray(t.pruty)) o.pruty = platnePruty(t.pruty);
  if (t.od === 'obrys') o.od = 'obrys'; for (const k of ['hl', 'dl']) if (Array.isArray(t[k])) { const L = t[k].filter(x => Array.isArray(x) && x.length === 2 && x.every(Number.isFinite) && Math.abs(x[0]) <= 3 && Math.abs(x[1]) < 2e4).slice(0, 50); if (L.length) o[k] = L; }
  for (const k of ['hk', 'dk']) if (Array.isArray(t[k])) { const L = t[k].filter(x => Array.isArray(x) && x.length === 3 && x.every(Number.isFinite) && x[0] < x[1] && x[2] > 0).slice(0, 50); if (L.length) o[k] = L; }
  for (const k of ['hpv', 'hpp', 'dpv', 'dpp']) if (Number.isFinite(t[k]) && Math.abs(t[k]) < 1e5) o[k] = t[k];
  for (const k of VOLITELNE[predpona(t.id)]) if (Number.isFinite(t[k]) && t[k] >= 0 && t[k] < 1e5) o[k] = t[k]; Object.assign(o, platneSpoje(t)); return o; });      // tvar upravený v reze (tvarVaznika.js)
const bodOk = P => Array.isArray(P) && P.length === 2 && P.every(Number.isFinite);
export function platnyVaznik(p) { for (const k of Object.values(PRESAH)) if (!(Number.isFinite(p[k]) && Math.abs(p[k]) < 1e5)) delete p[k]; return bodOk(p.a) && bodOk(p.b) && dlzka(odcitaj(p.b, p.a)) >= 1 && typeof p.tid === 'string'; }

export function vazniky(prvky, typy, podlazia) {
  const V = prvky.filter(p => p.typ === 'vaznik'); if (!V.length) return [];
  const {strechaNad, opory} = podklady(prvky, podlazia), hotove = new Map(), kuty = medzeVKutoch(V, p => hrubkaVaznika(typVaznika(typy, p.tid), p), (p, u, L) => strechaNad(p.pd, p.a, u, 0, L));
  // väzník uložený na inom: koniec na boku nosného je vnútorný (nepredlžuje sa po okraj strechy); bez steny leží tak vysoko ako nosný. Aj námetok môže začínať na boku väzníka (pri kúte dvoch krídel), hore končí vždy na nosnom.
  const naBoku = (p, k, nad) => { const cely = predpona(p.tid) === 'V'; if (!cely && k === 'b') return null; const n = nosnyPriKonci(V, typy, p, k); return n && Math.abs(n.d) <= NA_BOKU && (cely || !nad || !pozdlzSteny(V.find(v => v.id === n.id), nad.r.body)) ? n.id : null; };
  const vazba = p0 => { if (hotove.has(p0.id)) return hotove.get(p0.id); hotove.set(p0.id, null);      // null = práve sa počíta (dva väzníky opreté o seba navzájom)
    const e = odcitaj(p0.b, p0.a), u = jednotkovy(e), typ = typVaznika(typy, p0.tid), nad = strechaNad(p0.pd, p0.a, u, 0, dlzka(e)), orez = nad && POLOVICNE.has(predpona(p0.tid)) ? orezNaNosnom(V, typy, p0, nad.plochy) : null, p = orez ? {...p0, rb: undefined, ...orez} : p0, L = dlzka(odcitaj(p.b, p.a)), O = nad ? opory(nad.pd).filter(o => naPriamke(p.a, u, o.B)) : [], na = [naBoku(p, 'a', nad), naBoku(p, 'b')];
    const Z = na.map(id => id && vazba(V.find(q => q.id === id))).filter(x => x && x.tvar).map(x => x.tvar.z0), kon = {ra: p.ra, rb: p.rb, medze: kuty.get(p0.id), nosne: na.map(Boolean), vyskaNosnych: Z.length ? Math.max(...Z) : nad && !O.length ? vyskaVedla(p.a, u, L, opory(nad.pd)) : null}, n = vrstvy(typ, p); if (nad && POLOVICNE.has(predpona(p.tid))) kon.stop = stojiVCeste(p, u, L, {...typ, t: typ.t * n, ...(p.za >= 0 ? {za: p.za} : {})}, nad.plochy, V, vazba);
    const x = {p: p0, typ, u, n: kolmy(u), sirka: hrubkaVaznika(typ, p), vrstiev: n, ...(orez ? {orez} : {}), ...tvarRaz(JSON.stringify([p.a, p.b, p.za, p.hpv, p.hpp, n, kon, typ, nad && [nad.z, nad.r], O]), () => hotovy(p, u, L, typ, n, nad, O, kon))}; hotove.set(p0.id, x); return x; };
  const out = V.map(vazba); ocisluj(out, typy); return out;
}
// väzník mimo stien (krajný v presahu štítu) leží tak vysoko ako najbližšie pomúrnice, ktoré by naň predĺžené došli
const VEDLA = 3000;      // mm: najviac tak ďaleko
function vyskaVedla(P, u, L, O) {
  let naj = null; for (const o of O) { const E = o.B.map(q => odcitaj(q, P)), D = E.map(e => vektorovy(u, e)), S = E.map(e => skalar(e, u)), [d0, d1, s0, s1] = [Math.min(...D), Math.max(...D), Math.min(...S), Math.max(...S)], d = Math.max(d0, -d1, 0); if (d1 - d0 <= s1 - s0 || s0 > L || s1 < 0 || d > VEDLA) continue; if (!naj || d < naj.d - 1 || d < naj.d + 1 && o.z > naj.z) naj = {d, z: o.z}; }
  return naj ? naj.z : null;
}
// tvar závisí len od čiary, typu, strechy nad ňou, podpôr na nej a nosných väzníkov na koncoch – pri kreslení iného prvku ostane hotový
const tvarRaz = pamat(1000), naPriamke = ([x, y], [ux, uy], B) => { let od = Infinity, po = -Infinity; for (const q of B) { const d = ux * (q[1] - y) - uy * (q[0] - x); if (d < od) od = d; if (d > po) po = d; } return od <= 1 && po >= -1; };
// presah len tohto kusu má prednosť pred typom (23. 12. používateľ: ťahanie konca zmení presah len tomu väzníku)
export const PRESAH = {a: 'hpv', b: 'hpp'}, vlastnyPresah = p => Object.fromEntries(Object.values(PRESAH).filter(k => Number.isFinite(p[k])).map(k => [k, p[k]]));
function hotovy(p, u, L, typ, n, nad, O, kon) {
  const T = typ.t * n, t = nad ? tvarVaznika(p.a, u, L, {...typ, t: T, ...(p.za >= 0 ? {za: p.za} : {}), ...vlastnyPresah(p)}, nad, O, kon) : {chyba: 'Nad väzníkom nie je strešná rovina.'}; if (t.chyba) return {chyba: t.chyba};
  const doska = (m, o, i) => ({P: p.a.slice(), u, n: kolmy(u), B: m.B, k0: i * typ.t - T / 2, k1: (i + 1) * typ.t - T / 2, ...(m.rezy ? {rezy: m.rezy} : {}), ...o, ...(i ? {vrstva: i} : {})});
  const vrstva = i => [...t.pruty.map(m => doska(m, {meno: m.d, i: m.i, kus: m.u}, i)), ...(t.ciapka && t.ciapka.pruty ? t.ciapka.pruty.map(m => doska(m, {meno: 'čiapka'}, i)) : [])];      // strojený väzník = rovnaké vrstvy vedľa seba (prvá je na začiatku zoznamu – s ňou pracuje rez)
  return {tvar: t, dreva: Array.from({length: n}, (_, i) => vrstva(i)).flat()};
}
