// Krajný väzník v presahu štítu stojí pred stenou: pomúrnice bočných stien sa dajú vytiahnuť až po jeho vonkajší bok, aby na nich ležal.
// Vlastník: tento súbor (čistý výpočet); zvonka kratkePomurnice(m, x) → [{id (kus pomúrnice), d (o koľko, aj popod celú hrúbku), smer}] (x = väzník z drevaModelu; pomúrnice, ktoré by naň predĺžené došli; [] = leží alebo žiadne nie sú), predlzPom(m, K) (mení model na mieste).
import {odcitaj, plus, skalar} from './rovina.js';
import {podklady} from './podklad.js';
import {vyskaV} from './pasy.js';
import {telesaStien, rohyPomurnic} from './steny.js';
import {obrysyDomu, domPod} from './obrysDomu.js';
import {rozlozId, prevezmi, koniecKus} from './pomurnica.js';

const NAJVIAC = 3000, TOL = 2;      // mm: ďalej už pomúrnica k väzníku nepatrí; rozdiel výšok, ktorý je ešte dotyk
const vDome = (m, p, pd) => !!domPod(obrysyDomu(m.prvky.filter(w => w.typ === 'stena' && w.pd === pd)), p);
export function kratkePomurnice(m, x) {
  if (!x.tvar || x.tvar.opory.length || vDome(m, plus(x.p.a, x.u, (x.tvar.S[0] + x.tvar.S[1]) / 2), x.p.pd)) return []; const [a, b] = x.tvar.S, G = x.tvar.G, n = [-x.u[1], x.u[0]], spodok = s => vyskaV(G, Math.max(G[0][0], Math.min(G[G.length - 1][0], s)));
  const K = podklady(m.prvky, m.podlazia).opory(x.p.pd).filter(o => o.pom && o.id).map(o => { const E = o.B.map(q => odcitaj(q, x.p.a)), D = E.map(e => skalar(e, n)), S = E.map(e => skalar(e, x.u)), [d0, d1, s0, s1] = [Math.min(...D), Math.max(...D), Math.min(...S), Math.max(...S)], d = Math.max(d0, -d1);
    return d > -x.sirka / 2 && d < NAJVIAC && d1 - d0 > s1 - s0 && s0 > a && s1 < b && Math.abs(o.z - spodok((s0 + s1) / 2)) <= TOL ? {id: o.id, d: d + x.sirka / 2, smer: d0 >= -x.sirka / 2 ? [-n[0], -n[1]] : n} : null; }).filter(Boolean); return K.length > 1 ? K : [];
}
export function predlzPom(m, K) {
  const steny = m.prvky.filter(p => p.typ === 'stena'), C = K.map(k => { const {stena, i} = rozlozId(k.id), w = steny.find(p => p.id === stena); return w && w.pom ? {...k, w, i, kon: skalar(odcitaj(w.b, w.a), k.smer) > 0 ? 'b' : 'a'} : null; }).filter(Boolean);
  for (const {w, kon} of C) { const r = rohyPomurnic(steny).find(r => r.w === w && r.k === kon); if (r) { w.pom.rohy = {...w.pom.rohy, [kon]: 'p'}; r.o.pom.rohy = {...r.o.pom.rohy, [r.kO]: 's'}; } }      // cez roh prechádza tá, ktorá ide von
  const T = telesaStien(steny); for (const {w, i, kon, d} of C) { if (!w.pom.kusy) prevezmi(w, T.get(w.id).pom); const k = w.pom.kusy[i]; if (k) { delete k['k' + kon]; koniecKus(k, kon, Math.ceil(d)); } }
}
