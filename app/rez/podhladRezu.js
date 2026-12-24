// Spodný pás v reze, ktorý sa riadi podhľadom strechy (model/podhlad.js): upravuje sa rovnako ako vlastný. Na čas zmeny ho dostane typ (vezmiPas v typVModeli), po nej sa nový tvar zapíše do strechy a typ ostane bez vlastného – ostatné väzníky, nárožné aj námetky idú s ním.
//   Námetok a nárožný majú z tvaru len kus: zmena urobená na nich ostane ich vlastná. Nesúmerný tvar na celú strechu preniesť nejde (vo valbe by nemal pokračovanie).
// Vlastník: tento súbor; zvonka sPodhladom(x) → väzba, ktorej typ má platný tvar pásu, spatDoStrechy(m, x) (po zmene), platiPre(m, x) → {teraz: 'typ' | 'strecha', chyba?} | null (nie je čo voliť), nastavPlatnost(m, x, 'typ' | 'strecha').
import {odcitaj, jednotkovy, dlzka} from '../model/rovina.js';
import {podklady} from '../model/podklad.js';
import {nastavPodhlad, sumerny} from '../model/podhlad.js';
import {POLOVICNE, predpona} from '../model/druhy.js';
import {typVModeli} from './druhy.js';

const polovicny = x => POLOVICNE.has(predpona(x.typ.id));
export const sPodhladom = x => x.tvar && x.tvar.podhlad ? {...x, typ: {...x.typ, dl: x.tvar.podhlad}} : x;
const vlastnyPrec = t => { delete t.dl; delete t.vd; };
// p → strecha (prvok modelu m) nad väzníkom
function strechy(m) { const {strechaNad} = podklady(m.prvky, m.podlazia); return p => { const e = odcitaj(p.b, p.a), nad = strechaNad(p.pd, p.a, jednotkovy(e), 0, dlzka(e)); return nad ? m.prvky.find(q => q.id === nad.r.id) : null; }; }

export function spatDoStrechy(m, x) {
  if (!x.tvar || !x.tvar.podhlad) return; const p = m.prvky.find(q => q.id === x.p.id), t = p && m.typy.find(q => q.id === p.tid); if (!t || !t.vd && !t.dl) return;
  if (JSON.stringify(t.dl || []) === JSON.stringify(x.typ.dl)) return vlastnyPrec(t); if (polovicny(x)) return;
  const r = strechy(m)(p); if (r && nastavPodhlad(r, {...x, typ: t})) vlastnyPrec(t);
}
export function platiPre(m, x) {
  const r = x.p.typ === 'vaznik' && x.tvar.W && strechy(m)(x.p); if (!r) return null; if (x.tvar.podhlad) return {teraz: 'strecha'}; if (!r.podhlad && (polovicny(x) || !(x.typ.dl || []).length)) return null;
  return {teraz: 'typ', ...(!polovicny(x) && !sumerny(x) ? {chyba: 'na celú strechu sa dá preniesť len súmerný tvar'} : {})};
}
export function nastavPlatnost(m, x, na) {
  if (na === 'typ') { typVModeli(m, x); return; } if (polovicny(x)) return vlastnyPrec(typVModeli(m, x)); const strecha = strechy(m), r = strecha(x.p); if (!r || !nastavPodhlad(r, x)) return;
  const typy = new Set(m.prvky.filter(p => p.typ === 'vaznik' && strecha(p) === r).map(p => p.tid)); m.typy.filter(t => typy.has(t.id)).forEach(vlastnyPrec);
}
