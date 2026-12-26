// Akú úlohu stena v dome má: obvodová alebo vnútorná (podľa toho sa líšia bežné okná a dvere) a nosná alebo nenosná (či nad otvorom musí byť preklad, veniec, základ). (23. 12. používateľ: „mali by sme rozoznávať obvodové a vnútorné steny… a kvôli statike nosné a nenosné“)
//   Drevená stena to má v type (typ.pred, typ.nos). Murovaná je obvodová, keď je dom len z jednej jej strany (kým dom nie je uzavretý, podľa hrúbky); nosná je obvodová a vnútorná od hrúbky NOSNA, alebo ako povie používateľ (stena.nos). Polohu jej vie tiež určiť sám (stena.pol: 'von' obvodová, 'dnu' vnútorná).
// Vlastník: tento súbor; zvonka rolaSteny(w, steny, typy) → {vonku, nosna}.
import {jeDrevena, typSteny} from './typSteny.js';
import {obrysyDomu} from './obrysDomu.js';
import {stranaVonku, NOSNA} from './murivo.js';

const OBVODOVA = 250;      // mm: kým dom nie je uzavretý, takto hrubá murovaná stena sa berie ako obvodová
export function rolaSteny(w, steny, typy) {
  if (jeDrevena(w)) { const t = typSteny(typy, w.tid); return {vonku: t.pred === 'AW', nosna: t.nos !== false}; }
  const D = obrysyDomu(steny.filter(q => q.pd === w.pd)), vonku = w.pol ? w.pol === 'von' : D.length ? !!stranaVonku(w, D) : w.t >= OBVODOVA; return {vonku, nosna: w.nos != null ? w.nos : vonku || w.t >= NOSNA};
}
