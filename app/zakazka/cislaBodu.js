// Čísla pri bode, ktorý sa práve kladie (stena, nosník, voľný základ a veniec, prút) – aby stena, ktorá sa inej nedotýka, bola presne tam, kde má byť (24. 12. používateľ: „pri pridávaní stien neviem nastaviť presne vzdialenosti“).
//   Prvý bod voľne v miestnosti: vzdialenosti k stenám v oboch smeroch ako pri stĺpe (mieryKladenia.js) – číslo, Tab, číslo. Prvý bod na líci steny má na starosti mieryNaLici.js.
//   Ďalší bod: dĺžka a koľko ostáva po stenu, ktorá stojí v ceste (medzera na priechod); číslo platí pre zvýraznenú, Tab prepne.
// Vlastník: tento súbor; zvonka cislaBodu(okolo(K) → vzdialenosti (vzdialenosti.js), vCeste(K, smer) → {d, B, typ} | null) → {prvy: {pise(), zacni(K) → bool, miesto(K, písané), dalej(číslo) (Tab), riadky(K, písané), zabudni()},
//   dalsi: {miery(a, K) → {L (dĺžka), v (smer), N (čo je v ceste) | null} | null, miesto(a, K, mm) → bod | null, prepni(a, K) → bool (Tab), riadky(a, K, písané) → tabuľka | null (v ceste nič nie je), zabudni()}}.
import {odcitaj, jednotkovy, plus, dlzka} from '../model/rovina.js';
import {mieryKladenia, riadokMiery} from './mieryKladenia.js';

const POTIAL = {stena: 'Po stenu', stlp: 'Po stĺp', komin: 'Po komín', patka: 'Po pätku'}, mm = v => Math.round(v).toLocaleString('sk-SK'), cislo = t => parseFloat(String(t).replace(',', '.'));
export function cislaBodu(okolo, vCeste) {
  const P = mieryKladenia(p => okolo(p.a)); let poStenu = false;
  const miery = (a, K) => { const L = dlzka(odcitaj(K, a)); if (L < 1) return null; const v = jednotkovy(odcitaj(K, a)); return {L, v, N: vCeste(K, v)}; };
  const miesto = (a, K, x) => { const M = miery(a, K); return !M || !(x >= 0) ? null : poStenu && M.N ? plus(M.N.B, M.v, -x) : x > 0 ? plus(a, M.v, x) : null; };
  return {
    prvy: {pise: P.pise, zacni: K => P.pise() || P.zacni({a: K}, K), miesto: P.miesto, dalej: P.dalej, riadky: P.riadky, zabudni: P.zabudni},
    dalsi: {
      miery, miesto, zabudni() { poStenu = false; },
      prepni(a, K) { const M = miery(a, K); if (!M || !M.N) return false; poStenu = !poStenu; return true; },
      riadky(a, K, pisane) { const M = miery(a, K); if (!M || !M.N || !poStenu && M.N.d < 1) return null; const X = pisane && miesto(a, K, cislo(pisane)), Q = X && miery(a, X) || M, hodnota = (akt, d) => akt && pisane ? pisane : mm(d);
        return [riadokMiery('Dĺžka', hodnota(!poStenu, Q.L), {akt: !poStenu, tab: poStenu}), riadokMiery(POTIAL[M.N.typ] || 'Po základ', hodnota(poStenu, Q.N ? Q.N.d : 0), {akt: poStenu, tab: !poStenu})]; },
    },
  };
}
