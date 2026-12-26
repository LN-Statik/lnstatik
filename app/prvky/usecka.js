// Prvok medzi dvoma bodmi a → b (voľný základový pás, voľný veniec): úchopy na koncoch a v strede, ich ťahanie, prichytenie a riadok s dĺžkou.
// Vlastník: tento súbor; zvonka usecka(vyska(p, podlažie, prvky) → mm) → {uchopy, vyskaUchopu, navrhUchopu, popisUchopu, ciele} do rozhrania prvku (prvky.js), dlzkaUsecky(p), riadokDlzky(P, uprava(fn)) → riadok panela.
import {plus, odcitaj, jednotkovy, dlzka} from '../model/rovina.js';
import {pole, hodnota, spolocne, dole} from '../zakazka/polia.js';

const NAJKRATSIA = 10, mm = v => Math.round(v).toLocaleString('sk-SK'), stred = p => plus(p.a, odcitaj(p.b, p.a), 0.5);      // mm: kratší prvok nevznikne
export const dlzkaUsecky = p => dlzka(odcitaj(p.b, p.a));
export const riadokDlzky = (P, uprava) => { const L = spolocne(P, p => Math.round(dlzkaUsecky(p))); return P.length === 1 ? dole(pole('Dĺžka', L, 'mm', v => uprava(p => { p.b = plus(p.a, jednotkovy(odcitaj(p.b, p.a)), v).map(Math.round); }), {min: NAJKRATSIA})) : hodnota('Dĺžka', L == null ? 'rôzna' : mm(L)); };
export const usecka = vyska => ({
  uchopy: (p, z) => { const S = stred(p); return [['a', p.a, p.b], ['stred', S, S], ['b', p.b, p.a]].map(([k, B, pevny]) => ({id: p.id, k, bod: B.slice(), os: B.slice(), pevny: pevny.slice(), z})); },
  vyskaUchopu: (p, pd, m) => vyska(p, pd, m.prvky),
  navrhUchopu(prvky, u, K, L) { const P = JSON.parse(JSON.stringify(prvky)), p = P.find(x => x.id === u.id); if (!p || !K) return P; const X = L != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), L) : K, d = odcitaj(X, u.bod);
    if (u.k === 'stred') { p.a = plus(p.a, d).map(Math.round); p.b = plus(p.b, d).map(Math.round); } else if (dlzka(odcitaj(X, u.pevny)) >= NAJKRATSIA) p[u.k] = X.map(Math.round); return P; },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); return !p ? '' : u.k === 'stred' ? 'posun ' + mm(dlzka(odcitaj(stred(p), u.pevny))) + ' mm' : mm(dlzkaUsecky(p)) + ' mm'; },
  ciele(p, pd, prvky) { const z = vyska(p, pd, prvky); return {body: [[...p.a, z, 'koncove'], [...p.b, z, 'koncove'], [...stred(p), z, 'stredy']], hrany: [[p.a, p.b, z]]}; },
});
