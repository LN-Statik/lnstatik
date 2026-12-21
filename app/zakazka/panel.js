// Okno nad plochou (panely Projekt … Tlač aj Správca projektu) – vzhľad ako v starej appke: plocha stmavená, okno v strede, hlavička s názvom a ×.
// Bez obsahu ukáže „Pripravujeme“. Vlastník: tento súbor (jedno okno pre celú plochu).
// Zvonka panel(plocha, {kluc, nazov, naZavri, hlavicka?, telo?, zatvorit = true}) → {zavri}. Zavretie: ×, Esc, klik na stmavenú plochu (ak zatvorit).
import {h, ikona} from '../spolocne/ui.js';

export function panel(plocha, {kluc, nazov, naZavri, hlavicka = null, telo = null, zatvorit = true}) {
  const zavri = () => { if (zatvorit) naZavri(); };
  const tlmenie = h('div', {trieda: 'zpn-tlm', onclick: zavri});
  const okno = h('section', {trieda: 'zpn zpn-' + kluc, role: 'dialog', 'aria-label': nazov},
    h('header', {trieda: 'zpn-h'}, h('b', {}, nazov), hlavicka, zatvorit ? h('button', {trieda: 'zpn-x', type: 'button', title: 'zavrieť (Esc)', 'aria-label': 'zavrieť', onclick: zavri}, ikona('zavriet', 18)) : h('i', {trieda: 'zpn-x'})),
    h('div', {trieda: 'zpn-telo' + (telo ? ' plne' : '')}, telo || h('p', {}, 'Pripravujeme')));
  const esc = ev => { if (ev.key === 'Escape' && !document.querySelector('.ok')) zavri(); };      // okno s formulárom (.ok) má vlastný Esc
  document.addEventListener('keydown', esc); plocha.append(tlmenie, okno);
  return {zavri() { document.removeEventListener('keydown', esc); tlmenie.remove(); okno.remove(); }};
}
