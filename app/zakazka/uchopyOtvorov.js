// Úchopy vybratého okna a dverí: stred ich posúva po stene, kraje menia šírku. Kóty k rohu, stene alebo susednému otvoru ukazuje náhľad na strane kurzora.
// Vlastník: tento súbor; volá ho uchopy.js a kreslenie.js. Zvonka uchopyOtvorov(prvky, vybrane, zPrvku(w) → vrch steny) → úchopy, navrhOtvoru(model, u, K, dĺžka, {krok, stred (mm, na ktoré sa chytí stredu)}) → nové prvky, popisOtvoru(u, novy), kotyUchopu(model, u, novy, K) → [[a, b, poloha]…].
import {odcitaj, jednotkovy, kolmy, plus, skalar} from '../model/rovina.js';
import {jeOtvor, najdiOtvor} from '../model/otvory.js';
import {miesto, potiahni, kotyOtvoru} from '../model/miestoOtvoru.js';
import {vonkajsia} from '../model/drevostena.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), smer = w => jednotkovy(odcitaj(w.b, w.a));
export const uchopyOtvorov = (prvky, vybrane, zPrvku) => [...vybrane].filter(jeOtvor).flatMap(id => { const N = najdiOtvor(prvky, id); if (!N) return []; const {w, o} = N, na = s => plus(w.a, smer(w), s), z = zPrvku(w) - w.v + o.p + o.h / 2, s0 = o.s, s1 = o.s + o.w, m = (s0 + s1) / 2;
  return [['l', s0, s1], ['stred', m, m], ['p', s1, s0]].map(([k, s, pevny]) => ({id, k, bod: na(s), os: na(s), pevny: na(pevny), z, smer: smer(w), otvor: true})); });

// strana steny, na ktorej sa meria: kde je kurzor, tesne pri osi zvonka
const strana = (prvky, w, K) => { const k = skalar(odcitaj(K, w.a), kolmy(smer(w))); return Math.abs(k) > w.t / 2 ? Math.sign(k) : vonkajsia(w, prvky.filter(p => p.typ === 'stena')); };
export function navrhOtvoru(m, u, K, L, {krok, stred}) {
  const P = JSON.parse(JSON.stringify(m.prvky)), N = najdiOtvor(P, u.id); if (!N || !K) return P; const {w, o} = N, M = miesto(P, m.typy, m.podlazia, w), na = q => skalar(odcitaj(q, w.a), M.u), zn = strana(P, w, K);
  const d = na(K) - na(u.k === 'stred' ? u.bod : u.pevny), kam = L != null ? (Math.sign(d) || 1) * L : d; Object.assign(o, potiahni(M, o, u.k, (u.k === 'stred' ? o.s + o.w / 2 : na(u.pevny)) + kam, {krok, stred, strana: zn, presne: L != null})); return P;
}
export function popisOtvoru(u, novy) { const N = najdiOtvor(novy, u.id); return !N ? '' : u.k === 'stred' ? 'posun ' + mm(Math.abs(skalar(odcitaj(plus(N.w.a, smer(N.w), N.o.s + N.o.w / 2), u.bod), smer(N.w)))) + ' mm' : 'šírka ' + mm(N.o.w) + ' mm'; }
export function kotyUchopu(m, u, novy, K) { const N = najdiOtvor(novy, u.id); return N ? kotyOtvoru(miesto(novy, m.typy, m.podlazia, N.w), N.o, strana(novy, N.w, K)) : []; }
