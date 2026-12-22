// Kontrola kolízií modelu (22. 12. používateľ: „mohla by sa vytvoriť ikona kontrola kolízie modelu“): zoznam všetkých prienikov – klik ukáže a vyberie dvojicu.
// Vlastník: tento súbor; zvonka menaPrvkov(m) → {kto(id), koho(id)} (názvy do viet), zoznamKolizii(m) → [{a, b, preco}], oknoKolizii(ostrov, {S, naUkaz(ids)}) → {zavri, otvorene()}.
import {h} from '../spolocne/ui.js';
import {kolizie} from '../model/kolizie.js';
import {drevaModelu} from '../model/dreva.js';
import {jePom, rozlozId} from '../model/pomurnica.js';

const KTO = {vaznik: ['Väzník ', 'väzníka '], krov: ['Priečna väzba ', 'priečnej väzby '], vaznica: ['Pozdĺžna väzba ', 'pozdĺžnej väzby ']}, NAJVIAC = 100;
export function menaPrvkov(m, V = drevaModelu(m.prvky, m.typy, m.podlazia)) {
  const meno = i => id => { const v = V.find(x => x.p.id === id); return v ? KTO[v.p.typ][i] + (v.znacka || id.toUpperCase()) : jePom(id) ? ['Pomúrnica ', 'pomúrnice '][i] + rozlozId(id).stena.toUpperCase() : ['Stena ', 'steny '][i] + id.toUpperCase(); };
  return {kto: meno(0), koho: meno(1)};
}
export const zoznamKolizii = (m, V = drevaModelu(m.prvky, m.typy, m.podlazia)) => kolizie(m.prvky, id => (m.podlazia.find(x => x.id === id) || m.podlazia[0]).z, V);
export function oknoKolizii(ostrov, {S, naUkaz}) {
  const telo = h('div', {trieda: 'zd-okno kz', role: 'dialog', 'aria-label': 'kolízie modelu'});
  const kresli = () => { const m = S.p.model, V = drevaModelu(m.prvky, m.typy, m.podlazia), L = zoznamKolizii(m, V), {kto} = menaPrvkov(m, V);
    telo.replaceChildren(h('div', {trieda: 'zd-ok-sk'}, L.length ? 'Kolízie · ' + L.length : 'Bez kolízií'), h('div', {trieda: 'kz-zoz'}, ...L.slice(0, NAJVIAC).map(k => h('button', {type: 'button', 'data-kolizia': k.a + ' ' + k.b, onclick: () => naUkaz([k.a, k.b])}, h('b', {}, kto(k.a) + ' × ' + kto(k.b)), h('span', {}, k.preco))))); };
  const mimo = ev => { if (!ostrov.contains(ev.target) && !(ev.target.tagName === 'CANVAS')) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); } }, odhlas = S.naZmenu(() => { if (telo.isConnected) kresli(); });      // plocha pod oknom sa dá otáčať a opravovať, zoznam sa mení s modelom
  function zavri() { telo.remove(); if (odhlas) odhlas(); document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }
  kresli(); ostrov.append(telo); document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
  return {zavri, otvorene: () => telo.isConnected};
}
