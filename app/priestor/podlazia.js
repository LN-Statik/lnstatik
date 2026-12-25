// Podlažia vľavo hore pod znakom LN (25. 12. 20:18 „sem chcem pod LN nejako rozumne podlažia“): zhora nadol ako v dome – strecha, podlažia, základy. Rovnaká šírka a štýl ako stĺpec nástrojov pod nimi.
//   Klik zvolí podlažie a v kruhu otvorí jeho časť. + pridá ďalšie podlažie, krížik pri zvolenom najvyššom ho odoberie.
// Vlastník: tento súbor; zvonka podlazia(V) → prvok.
import {h, vymen} from '../spolocne/ui.js';
import {ikonaNastroja, znak} from './ikony.js';

export function podlazia(V) {
  const zoznam = h('div'), prvok = h('div', {trieda: 'sklo podlazia', role: 'group', 'aria-label': 'Podlažia'}, h('button', {type: 'button', trieda: 'pridaj', title: 'Pridať podlažie', 'aria-label': 'Pridať podlažie', onclick: () => V.pridajPodlazie()}, ikonaNastroja('sjNovy', 14)), zoznam);
  V.naZmenu(() => vymen(zoznam, V.podlazia.map(n => h('div', {trieda: 'riadok'}, h('button', {type: 'button', 'data-podlazie': n, 'aria-current': n === V.podlazie ? 'true' : null, onclick: () => V.vyberPodlazie(n)}, n),
    n === V.podlazie && V.daSaOdobrat(n) ? h('button', {type: 'button', trieda: 'odober', title: 'Odobrať ' + n, 'aria-label': 'Odobrať ' + n, onclick: () => V.odoberPodlazie(n)}, znak('zavri')) : null))));
  return prvok;
}
