// Zárez vodorovného horného pásu pod valbou (23. 12. používateľ: „zväčša dávame vždy tak, že je zárez v hornom páse, aby diagonála netlačila kúsok reziva, ale aby pekne dosadla na celú plochu hrubšieho horného pásu“).
//   Vodorovný pás sa pod šikmý podsúva ostrým klinom. Prút, ktorý by sa oprel o klin, ide až na spodnú hranu šikmého pásu a klin sa zareže po jeho boku. Zmerané na výrobných súboroch 51 zákaziek: zárez má 644 zo 666 takých uzlov, os prúta dosadá najviac v 0,55 a zárez siaha najviac do 0,7 výšky vodorovného pásu.
//   Na uzle sa dá vypnúť: prút {…, ba: 1 | bb: 1} = na konci a / b bez zárezu (platí pre celý uzol).
// Vlastník: tento súbor (čistá geometria v reze); zvonka klinyPasu(S (špičky s j), HU (úseky spodnej hrany), hV (výšky kusov)) → [klin], naHrane(K, Hd) → f(s) spodná hrana, na ktorej uzol v mieste s sedí, klinUzla(K, s) → klin | null, cezKlin(klin, Hd) → Hd so spodnou hranou šikmého pásu potiahnutou ponad klin,
//   zarezanyPas(B, klin, prúty [{A (koniec na páse), O (druhý koniec), v}]) → {B, hlbka (podiel výšky)}.
//   klin má st (špička), zn (kam ide vodorovný pás: 1 vpravo, −1 vľavo), kus (index vodorovného kusu), sikma(s) a rovna(s) (spodné hrany oboch pásov), sk (sklon šikmej) a vyska
import {orez, kolmy, skalar, odcitaj, jednotkovy, plus} from './rovina.js';
import {vyskaV} from './pasy.js';

const OS = 0.6, PRED = 400;      // os prúta najviac v 0,6 výšky klinu (na výrobných výkresoch 0,55); prút, ktorý sedí na šikmom páse do 400 mm pred špičkou, ešte môže bokom siahať pod klin
export const NAJHLBSI = 0.75;      // hlbší zárez by vodorovnému pásu nenechal, čím sa oprie (na výrobných výkresoch najviac 0,7)

const priamka = ([[a, b], [c, d]]) => { const k = (d - b) / (c - a || 1e-9); return [k, b - k * a]; };
export function klinyPasu(S, HU, hV) {
  return S.flatMap(q => { const is = q.vlavo ? q.j - 1 : q.j, kus = q.vlavo ? q.j : q.j - 1; if (!HU[is] || !HU[kus]) return [];
    const [k, a] = priamka(HU[is]), [l, b] = priamka(HU[kus]), zn = q.vlavo ? 1 : -1; if ((k - l) * zn < 1e-3) return []; return [{st: (b - a) / (k - l), zn, kus, sk: k, sikma: s => k * s + a, rovna: s => l * s + b, vyska: hV[kus]}]; });
}
const vKline = (k, s) => k.zn * (s - k.st) > 0 && k.sikma(s) - k.rovna(s) <= OS * k.vyska;
export const naHrane = (K, Hd) => s => { const k = K.find(k => vKline(k, s)); return k ? k.sikma(s) : vyskaV(Hd, s); };
export const klinUzla = (K, s) => K.find(k => vKline(k, s) || k.zn * (s - k.st) <= 0 && Math.abs(s - k.st) <= PRED) || null;
export function cezKlin({st, zn, sikma}, Hd) { const kraj = zn > 0 ? Hd[Hd.length - 1][0] : Hd[0][0], C = Hd.filter(p => zn * (p[0] - st) < -0.01), T = [st, sikma(st)], E = [kraj, sikma(kraj)]; return zn > 0 ? [...C, T, E] : [E, T, ...C]; }
export function zarezanyPas(B, k, P) {
  let hlbka = 0; for (const {A, O, v} of P) { const w = jednotkovy(odcitaj(O, A)); let m = kolmy(w); if ((m[0] + m[1] * k.sk) * k.zn < 0) m = [-m[0], -m[1]]; const p = plus(A, m, v / 2), s = (skalar(m, p) - m[1] * k.sikma(0)) / (m[0] + m[1] * k.sk);      // bok prúta na strane klinu a jeho roh na šikmom páse
    if (k.zn * (s - k.st) <= 0.5) continue; hlbka = Math.max(hlbka, (k.sikma(s) - k.rovna(s)) / k.vyska); B = orez(B, -m[0], -m[1], skalar(m, p)); }
  return {B, hlbka};
}
