// Úpravy v spodnom paneli: čím sa prvok kreslí a modeluje – riadky, ktoré panely prvkov označili dole() (polia.js). Pri vybratom prvku je vľavo jeho meno a prvé miery, vpravo ostatné; pri nástroji sú vľavo jeho druhy a riadky idú doprava.
//   Vľavo sú najviac dve miery, aby vyzerala rovnako pri každom prvku (ukážka 26. 12. 12:32).
//   Čo sa do lišty nezmestí a čo je zriedkavé, je pod ··· v okne nad lištou; Zmazať vidno vždy. Okno sa zatvorí klikom mimo, Esc a keď sa vyberie niečo iné.
// Vlastník: tento súbor; zvonka spodnyPanel() → {pred, za, okno (prvky, ktoré si lišta položí na svoje miesta – obal/lista.js), nastav(kľúč (čoho sa úpravy týkajú), meno ([názov, značka] | null = nástroj), riadky), zmesti() (po zmene šírky), pise() → práve sa píše do poľa, zrus()}.
import {h, vymen} from '../spolocne/ui.js';

const VLAVO = 2;
export function spodnyPanel() {
  const pred = h('div', {trieda: 'rp up'}), za = h('div', {trieda: 'rp up'}), okno = h('div', {trieda: 'rp sklo up-okno', role: 'group', 'aria-label': 'Ďalšie úpravy', hidden: true});
  const tri = h('button', {type: 'button', trieda: 'up-tri', title: 'Ďalšie úpravy', 'aria-label': 'Ďalšie úpravy', 'aria-expanded': 'false', 'data-dalsie-upravy': '', onclick: () => otvor(okno.hidden)}, '···');
  let kluc = null, meno = null, R = [], zriedkave = [], koniec = [];
  function otvor(on) { okno.hidden = !on; tri.setAttribute('aria-expanded', String(on)); }
  const vojde = e => e.scrollWidth <= e.clientWidth;
  // riadky idú po poradí doľava, potom doprava, zvyšok do okna
  function zmesti() {
    const hlava = meno ? [h('b', {trieda: 'up-meno'}, meno[0], meno[1] ? h('span', {trieda: 'rp-zn'}, meno[1]) : null)] : []; vymen(pred, hlava); vymen(za, tri, koniec); tri.hidden = !zriedkave.length; if (!za.getClientRects().length) return;      // lištu nevidno
    let i = 0; if (meno) for (; i < Math.min(VLAVO, R.length) && R[i].classList.contains('rp-r'); i++) { pred.append(R[i]); if (!vojde(pred)) { R[i].remove(); break; } }
    const vpravo = i; for (; i < R.length; i++) { tri.before(R[i]); if (!vojde(za)) break; }
    if (i < R.length) { tri.hidden = false; R[i].remove(); while (i > vpravo && !vojde(za)) R[--i].remove(); }      // aj ··· potrebuje svoje miesto
    vymen(okno, R.slice(i), zriedkave); if (tri.hidden) otvor(false);
  }
  function nastav(k, nazov, riadky) { if (k !== kluc) otvor(false); kluc = k; meno = nazov; R = riadky.filter(e => e.dole !== 'viac' && e.dole !== 'zmaz'); zriedkave = riadky.filter(e => e.dole === 'viac'); koniec = riadky.filter(e => e.dole === 'zmaz'); zmesti(); }
  const mimo = ev => { if (!okno.hidden && !okno.contains(ev.target) && !tri.contains(ev.target)) otvor(false); }, esc = ev => { if (ev.key === 'Escape' && !okno.hidden) { ev.stopImmediatePropagation(); otvor(false); } };
  document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
  const pise = () => { const e = document.activeElement; return !!e && e.tagName === 'INPUT' && e.type !== 'checkbox' && [pred, za, okno].some(x => x.contains(e)); };
  return {pred, za, okno, nastav, zmesti, pise, zrus() { document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }};
}
