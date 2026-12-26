// Pravý okraj s ikonami (25. 12. 18:13 „pravé ikony centrovať“): čo otvára pravý panel (nastavenia prvku, hladiny, kontrola), len toto podlažie a celý dom. Ikony stoja vždy na tom istom mieste, pod nimi je slabý podklad a medzi skupinami čiarka (26. 12. 10:51); späť a dopredu sú hore vedľa skladu (10:52).
//   Report má na tom mieste stĺpec so slovami – čo sa dá na list vložiť (26. 12. 06:42 „tieto ikony nahraď tým vložiť“); vyzerá ako stĺpec nástrojov vľavo.
// Vlastník: tento súbor; zvonka kraj(V) → prvok. V.kraj() → [[{k (znak), n, klik, zap?, vyp?, pocet?, data?}…]…] (skupiny oddelí čiarka), so slovami {k, ik (ikona nástroja), kratko (slovo), n, on, klik, data?}.
import {h, vymen} from '../spolocne/ui.js';
import {znak, ikonaNastroja} from './ikony.js';
import {sleduj, tl} from './sleduj.js';

export function kraj(V) {
  const prvok = h('div', {trieda: 'kraj'});
  const teraz = sleduj(V, () => V.kraj(), q => {
    prvok.className = q.some(L => L.some(o => o.kratko)) ? 'kraj sklo slova' : 'kraj';
    vymen(prvok, q.map((L, i) => [i ? h('hr') : null, L.map((o, j) => { const u = {...o, data: {'data-okraj': o.k, ...o.data}}, klik = () => teraz()[i][j].klik(); return o.kratko ? tl(u, klik, 'nas', ikonaNastroja(o.ik, 16), o.kratko) : tl(u, klik, null, znak(o.ik || o.k), o.pocet ? h('i', {trieda: 'pocet'}, o.pocet > 99 ? '99+' : String(o.pocet)) : null); })]));
  });
  return prvok;
}
