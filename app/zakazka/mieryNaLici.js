// Prvý bod steny, nosníka či čiary na líci steny (alebo inej hrane): vzdialenosti na obe strany – po roh alebo po priečnu stenu, ktorá na líce dosadá (24. 12. používateľ: „pri pridávaní stien neviem nastaviť presne vzdialenosti“).
//   Číslo platí pre bližšiu stranu, po Tab pre druhú; v strede medzi nimi sa bod chytí presne.
// Vlastník: tento súbor (čistý výpočet); zvonka mieryNaLici(steny, H (prichytenie.js odRohu), {cislo (mm | null), druha (platí vzdialenejšia strana), dosah (mm, na ktoré sa chytí stredu)}) → {X (miesto), miery: [{v (smer k tomu, od čoho sa meria), A (od čoho), B (= X), d, akt}…], von (smer od líca ku kótam), pri: 'v strede' | null, z (výška hrany)}.
import {odcitaj, jednotkovy, kolmy, dlzka, plus} from '../model/rovina.js';
import {volnaHrana} from '../model/miestoOtvoru.js';

export function mieryNaLici(steny, {E, F, d, z}, {cislo = null, druha = false, dosah = 0} = {}) {
  const u = jednotkovy(odcitaj(F, E)), [a, b] = volnaHrana(steny, E, F, d), kA = (d - a <= b - d) !== druha, stred = (a + b) / 2, vStrede = cislo == null && Math.abs(d - stred) <= dosah && b - a < dlzka(odcitaj(F, E)) + 1;
  const s = cislo != null ? kA ? a + cislo : b - cislo : vStrede ? stred : d, X = plus(E, u, s), miera = (kam, zn, akt) => ({v: [u[0] * zn, u[1] * zn], A: plus(E, u, kam), B: X, d: Math.abs(s - kam), akt});
  return {X, miery: [miera(a, -1, kA), miera(b, 1, !kA)], von: kolmy(u), pri: vStrede ? 'v strede' : null, z};
}
