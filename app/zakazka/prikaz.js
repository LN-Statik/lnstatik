// Príkazové pole hore na ploche (22. 12. používateľ: „vyhľadávacie pole… hore nenápadne, keď naň ukážem, uvidím ho normálne“):
// napíš časť názvu nástroja (stena, kóta, šrafa…) → zoznam; šípky + Enter alebo klik ho zapne. Esc zavrie.
// Netreba naň klikať: písmeno na ploche začne príkaz samo (23. 12. používateľ: „rýchle kreslenie prvkov“); klávesy úprav (V, C, Z, O) majú prednosť.
// Vlastník: tento súbor; zvonka prikazovePole({plocha, kreslenie}) → {zrus()}.
import {h} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {vsetkyNastroje} from './nastroje.js';

const MAX = 8, bezDiak = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function prikazovePole({plocha, kreslenie: K}) {
  const vstup = h('input', {placeholder: 'Príkaz…', 'aria-label': 'príkaz', 'data-prikaz': '', spellcheck: false, autocomplete: 'off'});
  const zoz = h('div', {trieda: 'zp-prikaz-zoz', role: 'listbox', hidden: true}), pole = h('div', {trieda: 'zp-prikaz'}, ikonaK('hladaj', 14), vstup, zoz);
  let N = [], i = 0;
  const spusti = n => { vstup.value = ''; zoz.hidden = true; vstup.blur(); K.nastroj(n.k); };
  function kresli() {
    const t = bezDiak(vstup.value.trim()), slova = x => bezDiak(x).split(/[\s,–()]+/), zhoda = n => bezDiak(n.n).startsWith(t) ? 0 : slova(n.n).some(sl => sl.startsWith(t)) ? 1 : slova(n.popis).some(sl => sl.startsWith(t)) ? 2 : 3;      // najprv názov, potom popis
    N = t ? vsetkyNastroje().filter(n => n.hotovy).map(n => [zhoda(n), n]).filter(([z]) => z < 3).sort((a, b) => a[0] - b[0]).map(([, n]) => n).slice(0, MAX) : [];
    i = Math.min(i, Math.max(0, N.length - 1)); zoz.hidden = !N.length;
    zoz.replaceChildren(...N.map((n, j) => h('button', {type: 'button', role: 'option', trieda: j === i ? 'on' : '', 'data-prikaz-n': n.k, onpointerdown: ev => ev.preventDefault(), onclick: () => spusti(n)}, ikonaK(n.ik, 15), h('span', {}, n.n))));
  }
  vstup.addEventListener('input', () => { i = 0; kresli(); });
  vstup.addEventListener('keydown', ev => { ev.stopPropagation();
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); if (N.length) { i = (i + (ev.key === 'ArrowDown' ? 1 : N.length - 1)) % N.length; kresli(); } }
    else if (ev.key === 'Enter') { ev.preventDefault(); if (N[i]) spusti(N[i]); }
    else if (ev.key === 'Escape') { vstup.value = ''; zoz.hidden = true; vstup.blur(); } });
  vstup.addEventListener('blur', () => { zoz.hidden = true; });
  ['pointerdown', 'wheel'].forEach(t => pole.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  const pismeno = ev => { if (ev.ctrlKey || ev.metaKey || ev.altKey || !/^\p{L}$/u.test(ev.key) || (ev.target.closest && ev.target.closest('input, select, textarea')) || !K.volny() || pole.offsetWidth === 0 || document.querySelector('.ok, .zpn, .rz')) return;
    if (K.aktivny() === 'vyber' && vsetkyNastroje().some(n => n.hotovy && n.skratka === ev.key.toUpperCase())) return; ev.preventDefault(); vstup.focus(); vstup.value = ev.key; i = 0; kresli(); };
  document.addEventListener('keydown', pismeno); plocha.append(pole);
  return {zrus() { document.removeEventListener('keydown', pismeno); pole.remove(); }};
}
