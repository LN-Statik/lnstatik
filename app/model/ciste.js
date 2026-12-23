// Čo z navrhnutých kusov krovu ide položiť čisto: bez prieniku s hotovými aj medzi sebou (kolizie.js) a bez pripomienky, že kus visí alebo nekončí na nosnom (kontrolaVaznikov.js, kontrolaKrovu.js).
//   Ponuka kreslenia ostatné vynechá – radšej menej kusov ako chyba (23. 12.). Z dvoch nových, ktoré idú cez seba, ustúpi ten menej dôležitý.
// Vlastník: tento súbor (čistý výpočet); zvonka lenCiste(m, nove, navyse?) → {prvky, ids}: m = model aj s novými kusmi, nove = ich id, navyse(zlé, zvyšné) → ďalšie id, ktoré bez vyradených nemajú zmysel.
import {drevaModelu} from './dreva.js';
import {kolizieTelies, telesaModelu} from './kolizie.js';
import {kontrolaVaznikov} from './kontrolaVaznikov.js';
import {kontrolaKrovu} from './kontrolaKrovu.js';
import {predpona} from './druhy.js';

const VAHA = {KR: 1, N: 2, UK: 3, NK: 3, W: 3, GL: 3, PN: 4, V: 5, K: 5}, KOLA = 8, prvok = id => String(id).split(':')[0];
function prekazky(m, ids) {
  const zle = new Set(), pred = new Map(m.prvky.map(p => [p.id, p.tid ? predpona(p.tid) : ''])), pod = id => m.podlazia.find(x => x.id === id) || m.podlazia[0], V = drevaModelu(m.prvky, m.typy, m.podlazia), T = telesaModelu(m.prvky, id => pod(id).z), novy = id => ids.has(id);
  for (const x of V) if (x.chyba && novy(x.p.id)) zle.add(x.p.id);
  // klasická krokva sa na pomúrnicu zarezáva až po osadení strechy (tlačidlo v paneli) – so stenou sa tu neporovnáva
  for (const k of kolizieTelies(T, V)) { const [a, b] = [prvok(k.a), prvok(k.b)], [na, nb] = [novy(a), novy(b)]; if (!na && !nb || [a, b].some(id => pred.get(id) === 'K') && [a, b].some(id => !pred.get(id))) continue; zle.add(na && nb ? (VAHA[pred.get(a)] < VAHA[pred.get(b)] ? a : b) : na ? a : b); }
  for (const q of kontrolaVaznikov(m, V, T)) if (q.visi) q.ids.filter(novy).forEach(id => zle.add(id));
  for (const q of kontrolaKrovu(m, V, T)) q.ids.filter(id => novy(id) && (pred.get(id) === 'KR' || pred.get(id) === 'NK')).forEach(id => zle.add(id)); return zle;
}
export function lenCiste(m, nove, navyse = () => []) {
  const ids = new Set(nove); let prvky = m.prvky; for (let i = 0; i < KOLA && ids.size; i++) { const zle = prekazky({...m, prvky}, ids); if (!zle.size) break; for (const id of navyse(zle, ids)) zle.add(id); prvky = prvky.filter(p => !(ids.has(p.id) && zle.has(p.id))); zle.forEach(id => ids.delete(id)); }
  return {prvky, ids: nove.filter(id => ids.has(id))};
}
