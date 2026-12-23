// Rovnaké prvky – dvojklik na prvok (22. 12. používateľ): rovnaký druh (steny, pomúrnice, vence, základy, strechy, druh kresby), okná a dvere rovnakého rozmeru; len tie, ktoré sa dajú vybrať.
// Vlastník: tento súbor; zvonka rovnakePrvky(prvky, id, vybratelny(prvok, druh)) → [id…] (prvok, ktorý už nie je = []).
import {druhPrvku} from './zobrazenie.js';
import {jePom, idyPom} from '../model/pomurnica.js';
import {jeOtvor, najdiOtvor} from '../model/otvory.js';
import {jePlocha, rozlozPlochu} from '../model/strecha.js';
import {jeCast, rozlozCast, idCasti} from '../model/liatyBeton.js';

export function rovnakePrvky(P, id, vybratelny) {
  if (jePom(id)) return P.filter(p => p.typ === 'stena' && p.pom && vybratelny(p, 'pom')).flatMap(idyPom);
  if (jeCast(id)) { const {k} = rozlozCast(id); return P.filter(p => p[k] && vybratelny(p, k === 'ven' ? 'veniec' : 'zaklad')).map(p => idCasti(p, k)); }
  if (jeOtvor(id)) { const N = najdiOtvor(P, id); return N ? P.filter(p => p.otvory && vybratelny(p, 'otvor')).flatMap(p => p.otvory.filter(o => ['d', 'w', 'h'].every(k => o[k] === N.o[k])).map(o => p.id + ':' + o.id)) : []; }
  const x = P.find(p => p.id === (jePlocha(id) ? rozlozPlochu(id).strecha : id)); if (!x) return [];
  return P.filter(p => druhPrvku(p) === druhPrvku(x) && vybratelny(p, druhPrvku(p))).map(p => p.id);
}
