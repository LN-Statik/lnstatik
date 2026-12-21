// Nastavenia pomôcok kreslenia (21. 12. používateľ: „tieto ikony nemali mať nastavenia?“) – pravé tlačidlo na prichytení, orte alebo uhle v dolnej lište.
//   Prichytenie: koncové body a rohy · stredy · na čiaru; Vodiace čiary (vodorovne a zvislo z chytených bodov) zap / vyp.
// Okno nad ostrovčekom; zatvorí sa klikom mimo alebo Esc. Voľby si pamätá počítač (skratky.js cez kreslenie.nastav).
// Vlastník: tento súbor; zvonka oknoPomocok(ostrov, kreslenie) → {zavri, otvorene()}.
import {h} from '../spolocne/ui.js';
import {TYPY_PRICHYTENIA} from './prichytenie.js';

export function oknoPomocok(ostrov, K) {
  const prepinac = (popis, zap, zmen, kluc) => h('label', {trieda: 'zd-ok-r'}, h('span', {}, popis), h('input', {type: 'checkbox', trieda: 'rp-prep', role: 'switch', 'aria-label': popis, 'data-volba': kluc, checked: zap, onchange: ev => zmen(ev.target.checked)}));
  const telo = h('div', {trieda: 'zd-okno', role: 'dialog', 'aria-label': 'nastavenia pomôcok'});
  const kresli = () => { const P = K.pomocky;
    telo.replaceChildren(h('div', {trieda: 'zd-ok-sk'}, 'Prichytenie'), ...TYPY_PRICHYTENIA.map(([k, n]) => prepinac(n, P.typy[k], on => K.nastav((_, Q) => { Q.typy[k] = on; }), k)),
      h('div', {trieda: 'zd-ok-sk'}, 'Pomôcky'), prepinac('Vodiace čiary', P.vodiace, on => K.nastav((_, Q) => { Q.vodiace = on; }), 'vodiace')); };
  // klik v ostrovčeku okno nechá; klik na plochu ho len zavrie (nekreslí)
  const mimo = ev => { if (ostrov.contains(ev.target)) return; zavri(); if (ev.target.tagName === 'CANVAS') ev.stopPropagation(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); } };
  function zavri() { telo.remove(); document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }
  kresli(); ostrov.append(telo);
  document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
  telo.addEventListener('change', kresli);
  return {zavri, otvorene: () => telo.isConnected};
}
