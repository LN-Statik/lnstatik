// Karta Prvok, keď nie je nič vybraté: pomôcky na to, čo už v modeli je, a čo v ňom je (26. 12. 11:33 „prvá karta, kde budú informácie alebo pomôcky pre už existujúce prvky v modeli“).
//   Nájsť značku: V3 vyberie všetky V3 a priblíži na ne; čo sa nenašlo, povie pole. Súhrn sa ráta len po zmene modelu.
// Vlastník: tento súbor; zvonka bezVyberu({S, K, Z, naUkaz(ids) (vyberie a priblíži), naKontrolu()}) → () → riadky pravého panela.
import {h} from '../spolocne/ui.js';
import {nadpis, cast, hodnota, tlacidlo} from './polia.js';
import {suhrnModelu} from './prehlad.js';
import {podlaZnacky} from './kusyDruhu.js';
import {prvkyUrovne} from '../model/urovne.js';

export function bezVyberu({S, K, Z, naUkaz, naKontrolu}) {
  let suhrn = null; S.naZmenu(() => { suhrn = null; });
  function najst() {
    const i = h('input', {placeholder: 'napr. V3', 'aria-label': 'nájsť značku', 'data-najst-znacku': '', spellcheck: 'false', autocomplete: 'off', onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Escape') { i.value = ''; i.blur(); } if (ev.key !== 'Enter' || !i.value.trim()) return; const ids = podlaZnacky(S.p.model, i.value); if (ids.length) { i.blur(); naUkaz(ids); } else { i.value = ''; i.placeholder = 'nie je'; } }});
    return h('label', {trieda: 'rp-r'}, h('span', {}, 'Nájsť značku'), i);
  }
  return () => {
    const m = S.p.model, ids = prvkyUrovne(Z.uroven(), m), {casti, material} = suhrn || (suhrn = suhrnModelu(m)), L = casti.flatMap(q => q[1]); return [nadpis('Prvok', null, 'nič nie je vybraté'),
      cast('Pomôcky'), najst(), ids.length ? tlacidlo('Vybrať všetko na podlaží', 'data-vyber-uroven', () => { K.nastroj('vyber'); K.vyber(ids); }) : null, h('div', {trieda: 'rp-dvojica'}, tlacidlo('Zmerať', 'data-zmerat', () => K.nastroj('meranie')), tlacidlo('Skontrolovať', 'data-skontrolovat', naKontrolu)),
      ...(L.length ? [cast('V modeli'), ...L.concat(material).map(([n, k]) => hodnota(n, String(k)))] : [])].filter(Boolean);
  };
}
