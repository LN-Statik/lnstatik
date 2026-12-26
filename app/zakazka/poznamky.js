// Poznámky k projektu v ľavom paneli: krátky text, najnovší hore. Ukladajú sa s projektom, krok späť ich vráti ako každú zmenu. Je to vždy len text.
// Vlastník: tento súbor; zvonka poznamky({S}) → {prvok, zrus()} (obal/panely.js).
import {h, vymen} from '../spolocne/ui.js';
import {znak} from '../obal/ikony.js';
import {nadpisPanela} from '../obal/panely.js';

const den = t => t ? new Date(t).toLocaleDateString('sk-SK') : '';
export function poznamky({S}) {
  const L = () => S.p.model.poznamky || [], uloz = nove => S.zmen(M => { if (nove.length) M.poznamky = nove; else delete M.poznamky; }), zoznam = h('div');
  const nova = h('textarea', {trieda: 'pole-text', rows: 2, placeholder: 'Nová poznámka', 'aria-label': 'Nová poznámka', maxlength: 500, onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Escape') nova.blur(); if (ev.key !== 'Enter' || ev.shiftKey) return; ev.preventDefault(); const t = nova.value.trim(); if (t) { nova.value = ''; uloz([{t, kedy: new Date().toISOString()}, ...L()]); } }});
  const kresli = () => vymen(zoznam, L().length ? L().map((x, i) => h('div', {trieda: 'pozn'}, h('span', {}, x.t, h('small', {}, den(x.kedy))), h('button', {type: 'button', title: 'Zmazať poznámku', 'aria-label': 'Zmazať poznámku', onclick: () => uloz(L().filter((_, j) => j !== i))}, znak('zavri', 16)))) : h('p', {}, 'Zatiaľ žiadna.'));
  kresli(); return {prvok: [nadpisPanela('Poznámky'), nova, zoznam], zrus: S.naZmenu(kresli)};
}
