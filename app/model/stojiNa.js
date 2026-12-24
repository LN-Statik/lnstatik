// Na čom stojí murovaná stena a stĺp: na podlahe podlažia, a kde pod nimi v tej výške nič nie je, siahajú dolu po najvyššie z toho, čo pod nimi je – základová doska, základová stena, pás alebo pätka
//   (24. 12. používateľ: stĺp má bez dosky ísť do hĺbky základov; na návrh, aby tam stĺp aj stena siahli samy: „toto je dobrý nápad“).
//   Stena siaha dolu, len keď pod ňou základ naozaj ide (jej vlastný alebo voľný pás v jej smere) – cudzí pás, ktorý ju križuje, jej nohu nespraví. Výška steny, okien a dverí sa meria od podlahy; zadaný spodok stĺpa platí presne.
// Vlastník: tento súbor (čistý výpočet); zvonka podStlpom(prvky, p) → spodok stĺpa v mm od podlahy (pod ňou záporný), patySteny(prvky, w, B (jej pôdorys)) → [{B, z}…] (kusy steny pod podlahou; z = ich spodok od podlahy, záporný).
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, orez} from './rovina.js';
import {telesaZakladov, PATKA, ZDOSKA} from './zaklady.js';
import {obdlznikPrvku} from './otoceny.js';
import {prekryvajuSa} from './prekrytie.js';
import {pamat} from './pamat.js';

const TOL = 1, KRAJ = 5, ROVNOBEZNE = 0.02, V_ZEMI = new Set(['zpas', 'patka', 'zdoska']), raz = pamat(8), NIC = [];      // mm: dotyk; kúsok od líca steny – presah dosky o menej sa neráta; sínus uhla
const smer = p => jednotkovy(odcitaj(p.b, p.a));
// základy modelu: {id, pd, smer (pás a základová stena), B, z (vrch od podlahy)}
function zaklady(prvky) {
  const Z = prvky.filter(p => V_ZEMI.has(p.typ) || p.typ === 'stena' && p.zak); if (!Z.length) return NIC; const nula = () => 0;
  return raz(JSON.stringify(Z.map(p => p.typ === 'stena' ? [p.id, p.pd, p.a, p.b, p.zak] : p)), () => [...telesaZakladov(Z, nula), ...PATKA.telesa(Z, nula), ...ZDOSKA.telesa(Z, nula)].map(k => ({id: k.id, pd: k.w.pd, volny: k.w.typ === 'zpas', smer: k.w.b ? smer(k.w) : null, B: k.B, z: k.z1})));
}
export function podStlpom(prvky, p) { const B = obdlznikPrvku(p), Z = zaklady(prvky).filter(k => k.pd === p.pd && prekryvajuSa(k.B, B)).map(k => k.z); return Z.length ? Math.max(...Z) : 0; }

// úseky čiary P + s·u vnútri mnohouholníka, aj nevypuklého
function vnutri(P, u, B) {
  const S = []; B.forEach((a, i) => { const b = B[(i + 1) % B.length], [k, l] = [a, b].map(q => vektorovy(u, odcitaj(q, P))); if (k > 0 !== l > 0) S.push(skalar(odcitaj(plus(a, odcitaj(b, a), k / (k - l)), P), u)); });
  S.sort((x, y) => x - y); return S.flatMap((s, i) => i % 2 ? [[S[i - 1], s]] : []);
}
export function patySteny(prvky, w, B) {
  const u = smer(w), n = kolmy(u), ciary = [0, 1, -1].map(k => plus(w.a, n, k * (w.t / 2 - KRAJ))), S = B.map(q => skalar(odcitaj(q, w.a), u)), od = Math.min(...S), po = Math.max(...S);
  const jej = ciary.map(P => vnutri(P, u, B)), Z = zaklady(prvky).filter(k => k.pd === w.pd).map(k => ({...k, U: ciary.flatMap((P, i) => vnutri(P, u, k.B).flatMap(([a, b]) => jej[i].map(([c, d]) => [Math.max(a, c), Math.min(b, d)]))).filter(([a, b]) => b - a > TOL)})).filter(k => k.U.length);
  if (!Z.some(k => k.smer && (k.id === w.id || k.volny && Math.abs(vektorovy(k.smer, u)) < ROVNOBEZNE))) return NIC;
  const X = Z.flatMap(k => k.U.flat()).sort((a, b) => a - b), out = [];
  for (let i = 1; i < X.length; i++) { const m = (X[i - 1] + X[i]) / 2, z = Math.max(-Infinity, ...Z.filter(k => k.U.some(([a, b]) => a < m && b > m)).map(k => k.z)), q = out.at(-1); if (X[i] - X[i - 1] < TOL || z === -Infinity || z > -TOL) continue; if (q && Math.abs(q.z - z) < TOL && X[i - 1] - q.po < TOL) q.po = X[i]; else out.push({od: X[i - 1], po: X[i], z}); }
  const o = skalar(w.a, u), hrot = 2 * KRAJ; if (out.length && out[0].od - od < hrot) out[0].od = od; if (out.length && po - out.at(-1).po < hrot) out.at(-1).po = po;      // šikmý roh steny končí hrotom, kam čiary od líca nesiahajú
  return out.map(q => ({z: q.z, B: orez(orez(B, u[0], u[1], -(o + q.po)), -u[0], -u[1], o + q.od)})).filter(q => q.B.length > 2);
}
