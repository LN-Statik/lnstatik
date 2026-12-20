// Výber projektov. Zatiaľ len zoznam a hľadanie – otvoriť projekt sa ešte nedá (20. 12. používateľ).
import {h, vymen, ikona} from '../spolocne/ui.js';
import {volaj} from '../jadro/api.js';

export async function projekty(koren) {
  const zoznam = h('div', {trieda: 'pj-zoznam'}, h('p', {trieda: 'pj-prazdne'}, 'Načítavam…'));
  const hladaj = h('input', {trieda: 'pj-hladaj', type: 'search', placeholder: 'Hľadať číslo, názov, klienta, miesto', 'aria-label': 'Hľadať'});
  vymen(koren, h('section', {trieda: 'pj'},
    h('div', {trieda: 'pj-hore'}, h('h1', {}, 'Projekty'), h('label', {trieda: 'pj-hl'}, ikona('hladat', 16), hladaj)),
    h('p', {trieda: 'pj-pozn'}, 'Otváranie projektov pripravujeme.'), zoznam));
  let L = [];
  try { L = (await volaj('/projekty')).projekty; } catch (e) { vymen(zoznam, h('p', {trieda: 'pj-prazdne'}, e.message)); return; }
  const kresli = () => { const q = hladaj.value.trim().toLowerCase(), V = q ? L.filter(p => [p.cislo, p.nazov, p.klient, p.miesto].join(' ').toLowerCase().includes(q)) : L;
    if (!V.length) return vymen(zoznam, h('p', {trieda: 'pj-prazdne'}, L.length ? 'Nič sa nenašlo' : 'Žiadne projekty'));
    vymen(zoznam, h('div', {trieda: 'pj-hlavicka'}, h('span', {}, 'Číslo'), h('span', {}, 'Názov'), h('span', {}, 'Klient'), h('span', {}, 'Miesto'), h('span', {}, 'Vytvorený')),
      V.map(p => h('div', {trieda: 'pj-riadok'}, h('b', {}, p.cislo), h('span', {}, p.nazov || '–'), h('span', {}, p.klient || '–'), h('span', {}, p.miesto || '–'), h('span', {}, p.datum || '–')))); };
  hladaj.addEventListener('input', kresli); kresli(); hladaj.focus();
}
