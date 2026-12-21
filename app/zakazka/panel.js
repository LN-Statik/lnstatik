// Okno panela nad plochou (Projekt, Prvky, … Tlač) – vzhľad ako v starej appke: plocha stmavená, okno v strede, hlavička s názvom a ×.
// Obsah zatiaľ „Pripravujeme“ (21. 12. používateľ: „prepracuj ostatné panely zo starého… zatiaľ len ako pripravujeme“).
// Vlastník: tento súbor; zvonka panel(plocha, {kluc, nazov, naZavri}) → {zavri}. Zavretie: ×, Esc, klik na stmavenú plochu.
import {h, ikona} from '../spolocne/ui.js';

export function panel(plocha, {kluc, nazov, naZavri}) {
  const tlmenie = h('div', {trieda: 'zpn-tlm', onclick: () => naZavri()});
  const okno = h('section', {trieda: 'zpn zpn-' + kluc, role: 'dialog', 'aria-label': nazov},
    h('header', {trieda: 'zpn-h'}, h('b', {}, nazov), h('button', {trieda: 'zpn-x', type: 'button', title: 'zavrieť (Esc)', 'aria-label': 'zavrieť', onclick: () => naZavri()}, ikona('zavriet', 18))),
    h('div', {trieda: 'zpn-telo'}, h('p', {}, 'Pripravujeme')));
  const esc = ev => { if (ev.key === 'Escape') naZavri(); };
  document.addEventListener('keydown', esc); plocha.append(tlmenie, okno);
  return {zavri() { document.removeEventListener('keydown', esc); tlmenie.remove(); okno.remove(); }};
}
