// Krokva a nárožná krokva na väzníkoch (typ bez zárezu – krov.js): kde by jej koniec išiel cez iné drevo, tam sa skráti (24. 12. zo skutočných striech: 155 krokiev začína za väzníkom, ktorý ich nemá ako pustiť).
//   Pri úžľabí a na konci valby má väzník horný pás v plnej výške strechy – krokva skončí na jeho boku. Kde má pás znížený (nosný, pod valbou), krokva leží na ňom a nič sa nemení.
//   Nárožná krokva nakreslená od miesta, kde je ešte nárožný väzník, začne na konci jeho horného pásu (v jednej čiare).
// Vlastník: tento súbor (čistý výpočet); zvonka konceNaVaznikoch({prvky, typy, podlazia}, ids) → prvky (skrátené krokvy sú nové objekty, ostatné tie isté).
import {odcitaj, plus, skalar, vektorovy} from './rovina.js';
import {drevaModelu} from './dreva.js';
import {prienik} from './kolizie.js';
import {uholSmeru} from './ukosy.js';
import {predpona, KRATKE} from './druhy.js';

const PRI_KONCI = 400, NAJKRATSIA = 300, DOTYK = 1;      // mm: najďalej od konca krokvy, kde sa ešte skráti (ďalej je to chyba kresby); kratšia krokva nemá zmysel – ostane, ako je nakreslená; zaokrúhlenie
const desatina = v => Math.round(v * 10) / 10 + 0;

// o koľko sa koniec E (smer von) skráti pre väzník y → {d (záporné), smer?} | null
function pred(x, y, E, von) {
  const sin = vektorovy(von, y.u), e = odcitaj(y.p.a, E);
  if (Math.abs(sin) < 0.02) { const S = y.tvar.S.map(s => skalar(plus(e, y.u, s), von)); return predpona(x.p.tid) === 'NK' && predpona(y.p.tid) === 'PN' && Math.abs(vektorovy(von, e)) < (x.sirka + y.sirka) / 2 - DOTYK && Math.max(...S) > -DOTYK && Math.min(...S) < -DOTYK ? {d: Math.min(...S)} : null; }
  if (Math.abs(sin) < 0.2) return null; const s = vektorovy(e, y.u) / sin, q = vektorovy(e, von) / sin, pol = y.sirka / 2 / Math.abs(sin);
  return s < pol && s > -PRI_KONCI && q > y.tvar.S[0] && q < y.tvar.S[1] && prienik(x, y) ? {d: s - pol, smer: y.u} : null;
}
function koniec(x, k, V) {
  const von = k === 'b' ? x.u : [-x.u[0], -x.u[1]], K = V.filter(y => y.p.pd === x.p.pd).map(y => pred(x, y, x.p[k], von)).filter(Boolean).sort((a, b) => a.d - b.d)[0]; if (!K) return null;
  return {[k]: plus(x.p[k], von, K.d).map(desatina), ...(K.smer && Math.abs(skalar(von, K.smer)) > 0.02 ? {['r' + k]: uholSmeru(K.smer)} : {})};
}

export function konceNaVaznikoch({prvky, typy, podlazia}, ids) {
  const D = drevaModelu(prvky, typy, podlazia), V = D.filter(y => y.p.typ === 'vaznik' && y.tvar), nove = new Map();
  for (const x of D) { if (!ids.includes(x.p.id) || !x.tvar || !KRATKE.has(predpona(x.p.tid)) || x.typ.zarez > 0) continue; const p = {...x.p, ...koniec(x, 'a', V), ...koniec(x, 'b', V)}; if (skalar(odcitaj(p.b, p.a), x.u) >= NAJKRATSIA) nove.set(p.id, p); }
  return nove.size ? prvky.map(p => nove.get(p.id) || p) : prvky;
}
