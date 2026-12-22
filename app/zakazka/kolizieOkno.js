// Kontrola kolízií modelu (22. 12. používateľ: „mohla by sa vytvoriť ikona kontrola kolízie modelu“): zoznam všetkých prienikov – klik ukáže a vyberie dvojicu.
// Vlastník: tento súbor; zvonka oknoKolizii(ostrov, {S, Z, naUkaz(ids)}) → {zavri, otvorene()}.
import {h} from '../spolocne/ui.js';
import {kolizie} from '../model/kolizie.js';
import {drevaModelu} from '../model/dreva.js';
import {jePom, rozlozId} from '../model/pomurnica.js';
import {zapniKolizie} from '../spolocne/skratky.js';

const KTO = {vaznik: 'Väzník ', krov: 'Priečna väzba ', vaznica: 'Pozdĺžna väzba ', panel: 'Panel '}, NAJVIAC = 100;
const menoPrvku = V => id => { const v = V.find(x => x.p.id === id); return v ? KTO[v.p.typ] + (v.znacka || id.toUpperCase()) : jePom(id) ? 'Pomúrnica ' + rozlozId(id).stena.toUpperCase() : 'Stena ' + id.toUpperCase(); };
const zoznamKolizii = (m, V) => kolizie(m.prvky, id => (m.podlazia.find(x => x.id === id) || m.podlazia[0]).z, V);
export function oknoKolizii(ostrov, {S, Z, naUkaz}) {
  const telo = h('div', {trieda: 'zd-okno kz', role: 'dialog', 'aria-label': 'kolízie modelu'});
  const kresli = () => { const m = S.p.model, V = drevaModelu(m.prvky, m.typy, m.podlazia), L = zoznamKolizii(m, V), kto = menoPrvku(V);
    telo.replaceChildren(h('div', {trieda: 'zd-ok-sk'}, L.length ? 'Kolízie · ' + L.length : 'Bez kolízií'),
      h('label', {trieda: 'kz-r'}, h('span', {}, 'Červenou v modeli'), h('input', {type: 'checkbox', trieda: 'rp-prep rp-prep-r', role: 'switch', 'aria-label': 'Červenou v modeli', 'data-kolizie-model': '', checked: Z.st.kolizie, onchange: ev => { const on = ev.target.checked; zapniKolizie(on); Z.nastav(st => { st.kolizie = on; }); }})), h('div', {trieda: 'kz-zoz'}, ...L.slice(0, NAJVIAC).map(k => h('button', {type: 'button', 'data-kolizia': k.a + ' ' + k.b, onclick: () => naUkaz([k.a, k.b])}, h('b', {}, kto(k.a) + ' × ' + kto(k.b)), h('span', {}, k.preco))))); };
  const mimo = ev => { if (!ostrov.contains(ev.target) && !(ev.target.tagName === 'CANVAS')) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); } }, odhlas = S.naZmenu(() => { if (telo.isConnected) kresli(); });      // plocha pod oknom sa dá otáčať a opravovať, zoznam sa mení s modelom
  function zavri() { telo.remove(); if (odhlas) odhlas(); document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }
  kresli(); ostrov.append(telo); document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
  return {zavri, otvorene: () => telo.isConnected};
}
