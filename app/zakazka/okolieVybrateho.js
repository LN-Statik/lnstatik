// Vzdialenosti vybratého prvku k okoliu, ich prepísanie a nové kusy vedľa neho – pre krov (susedia.js, kopieVedla.js: osovo k susednému kusu alebo po okraj strechy) aj pre steny, stĺpy, nosníky, základy, vence, komín, otvor v strope a strešné okno (vzdialenosti.js).
//   Merané od osi alebo od hrany si volí používateľ v paneli prvku; pamätá sa, kým je appka otvorená. Prepísanie čísla posunie prvok rovnako ako ťahanie za jeho stredný bod (susedné steny idú s ním).
// Vlastník: tento súbor; zvonka okolieVybrateho({S, Z, m3, stredny(id) → úchop v strede prvku}) → {okolo(id) → [{k, v?, d, id, A, B (s výškou), kopia (dá sa pridať kus)}…], posun(M, id, q, v) (mení model: vzdialenosť q bude v), kopie(id, q, [mm…]) → {prvky, ids}},
//   miery(m, p, Z) → vzdialenosti prvku p (vzdialenosti.js) podľa zvoleného merania, riadokMerania(typ, zmenene()) → riadok panela.
import {susedia} from '../model/susedia.js';
import {okolo, maOkolie, OD0} from '../model/vzdialenosti.js';
import {JE_KROV} from '../model/dreva.js';
import {noveCislo} from '../model/druhy.js';
import {plus} from '../model/rovina.js';
import {kopieVedla, posunNa} from './kopieVedla.js';
import {navrh} from './uchopy.js';
import {seg, dole} from './polia.js';

const merane = {...OD0}, KOPIA = new Set(['stlp', 'patka', 'nosnik', 'zpas', 'zven', 'stresneOkno']);      // čo sa kladie v rade; komín, otvor a stena nie
export const miery = (m, p, Z) => okolo(m, p, merane[p.typ], (q, druh) => Z.viditelny(q, druh));
export const riadokMerania = (typ, zmenene) => dole(seg('Merané od', merane[typ], [['os', 'Osi'], ['hrana', 'Hrany']], v => { merane[typ] = v; zmenene(); }, 'data-merane-od'));

export function okolieVybrateho({S, Z, m3, stredny}) {
  const prvok = id => S.p.model.prvky.find(p => p.id === id), krov = id => JE_KROV((prvok(id) || {}).typ);
  return {
    okolo(id) { const p = prvok(id); if (!p) return []; if (JE_KROV(p.typ)) return susedia(S.p.model, m3.dreva(), id).map(({zn, ...q}) => ({k: zn, ...q, kopia: true})); const u = maOkolie(p.typ) && stredny(id); return u ? miery(S.p.model, p, Z).filter(q => q.A).map(q => ({...q, A: [...q.A, u.z], B: [...q.B, u.z], kopia: KOPIA.has(p.typ)})) : []; },
    posun(M, id, q, v) { if (krov(id)) return posunNa(M, id, q.k * (q.d - v)); const u = stredny(id); if (u) M.prvky = navrh(M.prvky, u, plus(u.bod, q.v, q.d - v), null, false, M); },
    kopie(id, q, D) { if (krov(id)) return kopieVedla(S.p.model, id, q.k, D); const p = prvok(id), prvky = S.p.model.prvky.slice(), ids = []; for (const d of D) { const n = {...JSON.parse(JSON.stringify(p)), id: noveCislo(prvky, /^\D+/.exec(p.id)[0])}; for (const k of ['a', 'b']) if (n[k]) n[k] = plus(n[k], q.v, d).map(Math.round); prvky.push(n); ids.push(n.id); } return {prvky, ids}; },
  };
}
