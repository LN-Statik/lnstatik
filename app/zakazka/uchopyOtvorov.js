// Úchopy vybratého okna a dverí: stred ich posúva po stene, kraje menia šírku. Kóty k rohu, stene alebo susednému otvoru ukazuje náhľad na strane kurzora.
// Vlastník: tento súbor; volá ho uchopy.js a kreslenie.js. Zvonka uchopyOtvorov(prvky, vybrane, zPrvku(w) → vrch steny) → úchopy, navrhOtvoru(model, u, K, dĺžka, krok) → nové prvky, popisOtvoru(u, novy), kotyUchopu(model, u, novy, K) → [[a, b, poloha]…].
import {odcitaj, jednotkovy, kolmy, plus, skalar} from '../model/rovina.js';
import {jeOtvor, najdiOtvor, zmenOtvor} from '../model/otvory.js';
import {miesto, osad, kotyOtvoru} from '../model/miestoOtvoru.js';
import {vonkajsia} from '../model/drevostena.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), smer = w => jednotkovy(odcitaj(w.b, w.a));
export const uchopyOtvorov = (prvky, vybrane, zPrvku) => [...vybrane].filter(jeOtvor).flatMap(id => { const N = najdiOtvor(prvky, id); if (!N) return []; const {w, o} = N, na = s => plus(w.a, smer(w), s), z = zPrvku(w) - w.v + o.p + o.h / 2, s0 = o.s, s1 = o.s + o.w, m = (s0 + s1) / 2;
  return [['l', s0, s1], ['stred', m, m], ['p', s1, s0]].map(([k, s, pevny]) => ({id, k, bod: na(s), os: na(s), pevny: na(pevny), z, otvor: true})); });

// strana steny, na ktorej sa meria: kde je kurzor, tesne pri osi zvonka
const strana = (prvky, w, K) => { const k = skalar(odcitaj(K, w.a), kolmy(smer(w))); return Math.abs(k) > w.t / 2 ? Math.sign(k) : vonkajsia(w, prvky.filter(p => p.typ === 'stena')); };
export function navrhOtvoru(m, u, K, L, krok) {
  const P = JSON.parse(JSON.stringify(m.prvky)), N = najdiOtvor(P, u.id); if (!N || !K) return P; const {w, o} = N, M = miesto(P, m.typy, m.podlazia, w), na = q => skalar(odcitaj(q, w.a), M.u), zn = strana(P, w, K);
  if (u.k === 'stred') { const d = na(K) - na(u.bod), s = osad(M, o, o.s + (L != null ? (Math.sign(d) || 1) * L : d), {krok: L != null ? 0 : krok, strana: zn, stred: L == null}); if (s != null) o.s = s; return P; }
  // kraj: druhý ostane na mieste, šírka po kroku a len po miesto, ktoré je voľné
  const f = na(u.pevny), v = u.k === 'p' ? 1 : -1, sirka = L != null ? L : Math.round((na(K) - f) * v / krok) * krok, naj = najviac(M, o, v); zmenOtvor(w, o.id, q => { const w1 = Math.max(100, Math.min(naj, sirka)); q.s = v > 0 ? f : f - w1; q.w = w1; }); return P;
}
function najviac(M, o, v) { let a = 0, b = 2e4; for (let i = 0; i < 20; i++) { const w = (a + b) / 2, q = {...o, w, s: v > 0 ? o.s : o.s + o.w - w}, s = osad(M, q, q.s, {krok: 0, stred: false}); if (s != null && Math.abs(s - q.s) <= 1) a = w; else b = w; } return Math.max(Math.floor(a), o.w); }
export function popisOtvoru(u, novy) { const N = najdiOtvor(novy, u.id); return !N ? '' : u.k === 'stred' ? 'posun ' + mm(Math.abs(skalar(odcitaj(plus(N.w.a, smer(N.w), N.o.s + N.o.w / 2), u.bod), smer(N.w)))) + ' mm' : 'šírka ' + mm(N.o.w) + ' mm'; }
export function kotyUchopu(m, u, novy, K) { const N = najdiOtvor(novy, u.id); return N ? kotyOtvoru(miesto(novy, m.typy, m.podlazia, N.w), N.o, strana(novy, N.w, K)) : []; }
