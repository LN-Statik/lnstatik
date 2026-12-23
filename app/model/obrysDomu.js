// Obrys domu: vonkajší líc stien podlažia ako uzavretá slučka – strecha nad celým domom jedným klikom (23. 12. používateľ: „aby tá rýchlosť ma tam neobmedzovala“).
//   Dom = slučka, vnútri ktorej je aspoň jedna miestnosť; neuzavreté steny obrys nedajú.
// Vlastník: tento súbor (čistý výpočet, mm); zvonka obrysyDomu(steny) → [[[x, y]…]…] (proti smeru hodín, bez bodov v priamke), domPod(obrysy, bod) → obrys | null.
import {odcitaj, vektorovy, skalar, plocha, dlzka} from './rovina.js';
import {telesaStien} from './steny.js';
import {obrys} from './obrys.js';

const SPOJ = 1.5, NAJMENSI = 1e6;      // mm: konce úsekov bližšie sú ten istý bod; mm²: menšia slučka nie je miestnosť
const vnutri = (p, B) => { let v = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) if ((B[i][1] > p[1]) !== (B[j][1] > p[1]) && p[0] < (B[j][0] - B[i][0]) * (p[1] - B[i][1]) / (B[j][1] - B[i][1]) + B[i][0]) v = !v; return v; };

// úseky spoločného obrysu pospájané koniec na začiatok
function slucky(useky) {
  const volne = useky.slice(), out = [], blizko = (a, b) => dlzka(odcitaj(a, b)) <= SPOJ;
  while (volne.length) { const [A, B] = volne.pop(), L = [A, B]; for (let dalej = true; dalej && !blizko(L[0], L[L.length - 1]);) { const K = L[L.length - 1], i = volne.findIndex(([P, Q]) => blizko(P, K) || blizko(Q, K)); dalej = i >= 0; if (dalej) { const [[P, Q]] = volne.splice(i, 1); L.push(blizko(P, K) ? Q : P); } }
    if (L.length > 3 && blizko(L[0], L[L.length - 1])) out.push(L.slice(0, -1)); }
  return out;
}
function bezPriamych(B) { let Q = B; for (let i = 0; i < Q.length && Q.length > 3;) { const a = Q[(i - 1 + Q.length) % Q.length], b = Q[i], c = Q[(i + 1) % Q.length], u = odcitaj(b, a), v = odcitaj(c, b), l = dlzka(odcitaj(c, a)); if (dlzka(u) <= SPOJ || (l > 0 && Math.abs(vektorovy(u, v)) / l < 1 && skalar(u, v) > 0)) { Q = Q.filter((_, k) => k !== i); i = 0; } else i++; } return Q; }

export function obrysyDomu(steny) {
  const T = [...telesaStien(steny).values()].map(t => t.stena), S = slucky(obrys(T).flatMap(o => o.hrany)).filter(B => Math.abs(plocha(B)) >= NAJMENSI).sort((a, b) => Math.abs(plocha(b)) - Math.abs(plocha(a)));
  return S.filter((B, i) => !S.slice(0, i).some(V => vnutri(B[0], V)) && S.slice(i + 1).some(m => vnutri(m[0], B))).map(B => bezPriamych(plocha(B) < 0 ? [...B].reverse() : B).map(p => p.map(Math.round)));
}
export const domPod = (obrysy, p) => obrysy.find(B => vnutri(p, B)) || null;
