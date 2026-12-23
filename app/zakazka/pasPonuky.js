// Pás ponuky nad dolnou lištou: „aj na 23 rovnakých [Enter]“, „Celý rad: 18 väzníkov po 900 [Enter]“. Je jeden a stojí vždy na tom istom mieste; čo v ňom je a čo spraví Enter, vie ten, kto ponúka (app/spoje/ponuka.js, ponuka.js).
// Vlastník: tento súbor; zvonka pasPonuky(plocha) → {ukaz(kto, kľúč | null, () => [obsah], potvrd?) (kľúč null = nič neponúka; s rovnakým kľúčom sa znova nekreslí), zrus()}.
import {h, vymen} from '../spolocne/ui.js';

export function pasPonuky(plocha) {
  const prvok = h('div', {trieda: 'zp-ponuka', role: 'status', hidden: true}); plocha.append(prvok); ['pointerdown', 'pointerup', 'wheel', 'dblclick'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  let kto = null, kluc = null;
  function ukaz(k, novy, obsah, potvrd) {
    if (novy == null) { if (kto === k) { kto = kluc = null; prvok.hidden = true; } return; } if (kto === k && kluc === novy) return;
    kto = k; kluc = novy; prvok.hidden = false; vymen(prvok, ...obsah(), potvrd ? h('button', {type: 'button', 'data-ponuka-enter': '', onclick: potvrd}, 'Enter') : null);
  }
  return {ukaz, zrus() { prvok.remove(); }};
}
