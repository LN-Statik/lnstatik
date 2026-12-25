// Pravý okraj s ikonami a vysúvacie panely vľavo a vpravo (25. 12. 18:13 „pravé ikony centrovať, panely fixná výška a šírka“). Ukážu sa až po kliknutí a sú vždy rovnako veľké.
//   V priestore zatiaľ nič nie je, preto panely hovoria, že sú prázdne – nič sa nepredstiera. Fungujú poznámky (kým je stránka otvorená) a Celý dom.
// Vlastník: tento súbor; zvonka panely(V, {naCele()}) → [pravý okraj, ľavý panel, pravý panel].
import {h, vymen} from '../spolocne/ui.js';
import {znak} from './ikony.js';
import {NAZVY} from './horna.js';

const PRAVE = {info: ['Info', 'Nič nie je vybraté.'], prvok: ['Nastavenia prvku', 'Nič nie je vybraté.'], vidno: ['Čo vidno', 'V priestore zatiaľ nič nie je.'], kontrola: ['Kontrola', 'Nie je čo kontrolovať.']}, LAVE = {oznamenia: ['Oznámenia', 'Nič nové.'], prehlad: ['Prehľad', 'Zatiaľ nič nakreslené.'], nastavenia: ['Nastavenia', 'Zatiaľ prázdne.']};

export function panely(V, {naCele}) {
  const poznamky = [], b = (k, n, onclick, x) => h('button', {type: 'button', 'data-okraj': k, title: n, 'aria-label': n, onclick, ...x}, znak(k)), T = Object.entries(PRAVE).map(([k, [n]]) => b(k, n, () => V.panelVpravo(k)));
  const okraj = h('div', {trieda: 'kraj'}, b('spat', 'Späť', null, {disabled: true}), b('dopredu', 'Dopredu', null, {disabled: true}), h('hr'), T, h('hr'), b('len', 'Len toto podlažie', null, {disabled: true}), b('cely', 'Celý dom', naCele)), vlavo = h('aside', {trieda: 'sklo panel vlavo'}), vpravo = h('aside', {trieda: 'sklo panel vpravo'});
  const novaP = h('input', {placeholder: 'Nová poznámka', 'aria-label': 'Nová poznámka', autocomplete: 'off', maxlength: 120, onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Enter' && novaP.value.trim()) { poznamky.unshift(novaP.value.trim()); novaP.value = ''; zoznam(); } else if (ev.key === 'Escape') novaP.blur(); }}), listP = h('div');
  const zoznam = () => vymen(listP, poznamky.length ? poznamky.map((t, i) => h('div', {trieda: 'pozn'}, h('span', {}, t), h('button', {type: 'button', title: 'Zmazať poznámku', 'aria-label': 'Zmazať poznámku', onclick: () => { poznamky.splice(i, 1); zoznam(); }}, znak('zavri')))) : h('p', {}, 'Zatiaľ žiadna.')); zoznam();
  const obsah = k => k === 'spravy' ? [h('h2', {}, 'Poznámky'), novaP, listP] : k === 'domov' ? [h('h2', {}, 'Ponuka'), NAZVY.flat().map(n => h('button', {type: 'button', trieda: 'riadok', onclick: () => V.panelVlavo(n)}, n))] : [h('h2', {}, (LAVE[k] || [k])[0]), h('p', {}, (LAVE[k] || [k, 'Zatiaľ prázdne.'])[1])];
  let bolVlavo = null, bolVpravo = null;
  V.naZmenu(() => {
    vlavo.hidden = !V.vlavo; if (V.vlavo && V.vlavo !== bolVlavo) vymen(vlavo, obsah(V.vlavo)); bolVlavo = V.vlavo; vpravo.hidden = !V.vpravo; if (V.vpravo && V.vpravo !== bolVpravo) vymen(vpravo, h('h2', {}, PRAVE[V.vpravo][0]), h('p', {}, PRAVE[V.vpravo][1])); bolVpravo = V.vpravo;
    for (const t of T) t.setAttribute('aria-pressed', t.dataset.okraj === V.vpravo);
  });
  return [okraj, vlavo, vpravo];
}
