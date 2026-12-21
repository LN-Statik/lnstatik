// Vyskakovacie okno s formulárom (žiadne systémové dialógy). Jeden vlastník pre všetky okná appky.
// okno({nadpis, popis, polia, tlacidlo, naOdoslanie}) – naOdoslanie() vráti sľub; chyba sa ukáže ako veta v okne, úspech okno zavrie.
// Zavretie: Zrušiť, Esc, klik mimo. Vracia {zavri}.
import {h} from './ui.js';

export function okno({nadpis, popis, polia = [], tlacidlo, naOdoslanie}) {
  const chyba = h('p', {trieda: 'pr-chyba', role: 'alert'}), ok = h('button', {trieda: 'tl tl-hl', type: 'submit'}, tlacidlo);
  const esc = ev => { if (ev.key === 'Escape') zavri(); }, zavri = () => { o.remove(); document.removeEventListener('keydown', esc); };
  const f = h('form', {trieda: 'ok-karta', novalidate: true}, h('h2', {}, nadpis), popis ? h('p', {trieda: 'ns-text'}, popis) : null, ...polia, chyba,
    h('div', {trieda: 'pr-tl'}, h('button', {trieda: 'tl', type: 'button', onclick: zavri}, 'Zrušiť'), ok));
  const o = h('div', {trieda: 'ok', onclick: ev => { if (ev.target === o) zavri(); }}, f);
  f.addEventListener('submit', async ev => { ev.preventDefault(); if (ok.disabled) return; ok.disabled = true; chyba.textContent = '';
    try { await naOdoslanie(); zavri(); } catch (e) { chyba.textContent = e.message || 'Nepodarilo sa.'; } finally { ok.disabled = false; } });
  document.addEventListener('keydown', esc); document.body.append(o);
  const prve = f.querySelector('input'); if (prve) prve.focus();
  return {zavri};
}
