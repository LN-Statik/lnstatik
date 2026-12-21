// Úchopy vybratých stien a návrh zmeny počas ťahania – náhľad aj výsledok počíta tá istá funkcia (čo vidíš, to sa uloží).
//   konce osi ('a', 'b'): predĺženie / skrátenie / otočenie; stred ('stred'): posun celej steny kolmo (napojené rohy idú s ňou)
// Vlastník: tento súbor; zvonka zoznamUchopov(prvky, vybrane, vybratelna, zSteny) → [{id, k, bod, z}], pevnyBod(w, k), navrh(prvky, u, K, dlzka) → nové prvky.
import {odcitaj, jednotkovy, kolmy, skalar, dlzka as dlzkaV} from '../model/rovina.js';
import {posunKoniec, posunRovnobezne} from '../model/upravy.js';

const stred = w => [(w.a[0] + w.b[0]) / 2, (w.a[1] + w.b[1]) / 2];
export const zoznamUchopov = (prvky, vybrane, vybratelna, zSteny) => prvky.filter(p => p.typ === 'stena' && vybrane.has(p.id) && vybratelna(p))
  .flatMap(w => [['a', w.a], ['stred', stred(w)], ['b', w.b]].map(([k, bod]) => ({id: w.id, k, bod, z: zSteny(w)})));
// od čoho sa meria (Shift / Ctrl, napísané číslo): pri konci druhý koniec, pri strede stred
export const pevnyBod = (w, k) => k === 'stred' ? stred(w) : (k === 'a' ? w.b : w.a).slice();

// K = bod kurzora (mm), dlzka = napísané číslo (mm) alebo null; vracia upravenú kópiu prvkov
export function navrh(prvky, u, K, dlzka) {
  const P = JSON.parse(JSON.stringify(prvky)), w = P.find(x => x.id === u.id); if (!w || !K) return P;
  if (u.k === 'stred') {
    const n = kolmy(jednotkovy(odcitaj(w.b, w.a))), d = skalar(odcitaj(K, stred(w)), n);
    posunRovnobezne(P, w, dlzka != null ? Math.sign(d || 1) * dlzka : Math.round(d));
  } else {
    const pevny = u.k === 'a' ? w.b : w.a, smer = jednotkovy(odcitaj(K, pevny));
    posunKoniec(P, w, u.k, dlzka != null ? [pevny[0] + smer[0] * dlzka, pevny[1] + smer[1] * dlzka] : K);
  }
  return P;
}
// popis pri kurzore: dĺžka steny alebo posun
export function popisNavrhu(prvky, u, novy) {
  const w0 = prvky.find(x => x.id === u.id), w = novy.find(x => x.id === u.id); if (!w0 || !w) return '';
  if (u.k !== 'stred') return Math.round(dlzkaV(odcitaj(w.b, w.a))).toLocaleString('sk-SK') + ' mm';
  const n = kolmy(jednotkovy(odcitaj(w0.b, w0.a))); return 'posun ' + Math.round(Math.abs(skalar(odcitaj(w.a, w0.a), n))).toLocaleString('sk-SK') + ' mm';
}
