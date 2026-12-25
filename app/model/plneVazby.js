// Plné a prázdne väzby v jednom rade: každá n-tá väzba (od prvej) má typ plnej väzby, ostatné typ prázdnej. Plná je tá, ktorá má okrem krokiev aj niečo ďalšie (klieštiny, hambálok, trám, stĺpiky, nakreslené prúty).
//   Rad nie je v modeli zvlášť – sú to obyčajné väzby s dvoma typmi, preto sa dá zmeniť hociktorá sama aj celý rad naraz.
// Vlastník: tento súbor (čistý výpočet); zvonka jePlna(typ), typPlnej(typy, id, prazdna) → typ | null (nový treba založiť), zalozPlnu(m, prazdna) → id, tidVRade(i, n, plna, prazdna), vzorRadu(W) → {n, plna, prazdna} | null, zadajRad(W, n, plna, prazdna) (mení prvky na mieste).
import {odcitaj, jednotkovy, kolmy, skalar} from './rovina.js';
import {predpona} from './druhy.js';
import {typVaznice} from './krov.js';
import {volnyTyp} from './dreva.js';

export const jePlna = t => !!(t && (t.kl || t.ham || t.tram || t.stl || (t.pruty || []).length));
export const typPlnej = (typy, id, prazdna) => typy.find(t => t.id === id && t.id !== prazdna.id) || typy.filter(t => predpona(t.id) === 'K' && t.id !== prazdna.id && jePlna(t)).pop() || null;
// návrh plnej väzby: prázdna + klieštiny a stĺpiky; klieštiny hneď pod väznicou, ak už je nakreslená (ďalej je to číslo typu)
export function zalozPlnu(m, prazdna) {
  const t = {...JSON.parse(JSON.stringify(prazdna)), id: volnyTyp(m, 'K'), kl: true, stl: true}, V = m.prvky.filter(p => p.typ === 'vaznica').map(p => p.z - typVaznice(m.typy, p.tid).v - t.klv).filter(z => z > 0);
  if (V.length) t.klz = Math.round(Math.min(...V)); m.typy.push(t); return t.id;
}
export const tidVRade = (i, n, plna, prazdna) => n && i % n === 0 ? plna : prazdna;
// rad od väzby, ktorá bola nakreslená prvá (v modeli je skôr), na druhý koniec
const zoradene = W => { const n = kolmy(jednotkovy(odcitaj(W[0].b, W[0].a))), Z = W.map(p => [skalar(odcitaj(p.a, W[0].a), n), p]).sort((x, y) => x[0] - y[0]).map(x => x[1]); return Z.indexOf(W[0]) > (Z.length - 1) / 2 ? Z.reverse() : Z; };
export function vzorRadu(W) {
  const T = zoradene(W).map(p => p.tid), rozne = [...new Set(T)]; if (rozne.length !== 2 || T[0] === T[1]) return null; const [plna, prazdna] = [T[0], T[1]], n = T.indexOf(plna, 1) < 0 ? T.length : T.indexOf(plna, 1);
  return T.every((t, i) => t === tidVRade(i, n, plna, prazdna)) ? {n, plna, prazdna} : null;
}
export const zadajRad = (W, n, plna, prazdna) => zoradene(W).forEach((p, i) => { p.tid = tidVRade(i, n, plna, prazdna); });
