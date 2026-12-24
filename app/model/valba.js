// Valba: strany obrysu strechy, nárožia z jej rohov a pokiaľ po nároží ide drevo – podľa toho ide krov so strechou (zakazka/narozneSoStrechou.js, zmenaObrysu.js).
//   Do kúta nosný × nárožný námetok nepríde (nemal by kde sedieť) – je tesne za ním.
// Vlastník: tento súbor (čistý výpočet); zvonka stranyStrechy(r) → strany obrysu, rohyValby({r, plochy}) → nárožie z každého rohu, pokialNarozie(R, n, par, k) → {D (pokiaľ po nároží R ide drevo s polovicou hrúbky k), presne (stojí tam väzník)}, UZOL a ZA_KUTOM (námetok pri kúte nosný × nárožný).
import {odcitaj, jednotkovy, kolmy, skalar, vektorovy, dlzka} from './rovina.js';
import {presahHrany} from './strecha.js';
import {hranyStrechy} from './nadvaznost.js';

const NAJKRATSIA = 500;      // mm: kratšie nárožie sa nerobí
export const UZOL = 120, ZA_KUTOM = 150;      // mm: os námetku od kúta nosný × nárožný najmenej a keď sa zaň posúva (skutočné strechy 120 – 400)
const smer = (P, Q) => jednotkovy(odcitaj(Q, P));

// strany obrysu strechy: {i, A, C (koniec), u (smer), n (dnu), L, sklon, p (presah)}
export const stranyStrechy = r => r.body.map((A, i) => { const C = r.body[(i + 1) % r.body.length], u = smer(A, C); return {i, A, C, u, n: kolmy(u), L: dlzka(odcitaj(C, A)), sklon: r.hrany[i].d === 'sklon', p: presahHrany(r, i)}; });
// roh i (medzi stranou i − 1 a i): nárožie z neho {P, v (smer), D (dĺžka po vrchol)} | null
export function rohyValby({r, plochy}) {
  const H = stranyStrechy(r), N = H.length, narozia = hranyStrechy(plochy).filter(h => h.narozie);
  return r.body.map((P, i) => { const a = H[(i - 1 + N) % N], b = H[i]; if (!a.sklon || !b.sklon || vektorovy(a.u, b.u) < 0.1) return null; const h = narozia.find(h => { const v = smer(h.A, h.B); return Math.abs(vektorovy(v, odcitaj(P, h.A))) < 5 && skalar(v, odcitaj(h.B, P)) > NAJKRATSIA && skalar(v, a.n) > 0 && skalar(v, b.n) > 0; }); return h ? {P, v: smer(h.A, h.B), D: skalar(smer(h.A, h.B), odcitaj(h.B, P))} : null; });
}
// nárožný ide po vrchol; keď je vo vrchole väzník, zreže sa pred jeho bokom. n = normála strany dnu, par = väzníky rovnobežné s ňou [{h (vzdialenosť osi od strany), t}]
export function pokialNarozie(R, n, par, k) { const vn = skalar(R.v, n), sn = Math.abs(vektorovy(R.v, n)), x = par.find(q => q.h + q.t / 2 > R.D * vn - 1 && q.h - q.t / 2 < R.D * vn + k / sn); return x ? {D: Math.min((x.h - x.t / 2 - k * sn) / vn, R.D - k * vn / sn - 1), presne: true} : {D: R.D, presne: false}; }
