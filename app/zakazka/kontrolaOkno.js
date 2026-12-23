// Okno kontroly modelu (22. 12. používateľ: „ikona kontrola kolízie modelu“; 23. 12.: „prejsť, aké chyby pri kreslení vieme vychytať, a prispôsobiť ich k jednotlivým sekciám“):
//   hore kolízie (kusy cez seba – v modeli červenou), pod nimi chyby po sekciách kreslenia; klik na riadok miesto ukáže, tlačidlo vpravo ho opraví (Ctrl + Z vráti). Hranice sú dole v Nastavení.
// Vlastník: tento súbor; zvonka oknoKontroly(ostrov, {S, Z, naUkaz(ids)}) → {zavri, otvorene()}.
import {h} from '../spolocne/ui.js';
import {SEKCIE, opravVsetko} from '../model/kontrola.js';
import {chybyModelu, najdiChyby} from './chyby.js';
import {zapniKolizie, volbyKontroly, ulozKontrolu} from '../spolocne/skratky.js';

const NAJVIAC = 100;
export function oknoKontroly(ostrov, {S, Z, naUkaz}) {
  let nastavenie = false; const telo = h('div', {trieda: 'zd-okno kz', role: 'dialog', 'aria-label': 'kontrola modelu'});
  const prepinac = (popis, on, zmen, data) => h('label', {trieda: 'kz-r'}, h('span', {}, popis), h('input', Object.assign({type: 'checkbox', trieda: 'rp-prep', role: 'switch', 'aria-label': popis, checked: on, onchange: ev => zmen(ev.target.checked)}, data)));
  const uloz = zmena => { ulozKontrolu({...volbyKontroly(), ...zmena}); kresli(); };
  const cislo = (popis, k, jednotka, naj) => h('label', {trieda: 'kz-r'}, h('span', {}, popis), h('span', {trieda: 'kz-pole'}, h('input', {inputmode: 'decimal', 'aria-label': popis, 'data-hranica': k, value: String(volbyKontroly()[k]).replace('.', ','), onfocus: ev => ev.target.select(), onchange: ev => { const v = parseFloat(ev.target.value.replace(',', '.')); uloz(v >= 0 && v <= naj ? {[k]: v} : {}); }}), h('i', {}, jednotka)));
  const riadok = k => h('div', {trieda: 'kz-p'}, h('button', {type: 'button', trieda: 'kz-kde', 'data-nalez': k.ids.join(' '), onclick: () => naUkaz(k.ids)}, k.kto && h('b', {}, k.kto), h('span', {}, k.text)), k.oprava && h('button', {type: 'button', trieda: 'kz-oprav', 'data-oprav': k.ids.join(' '), onclick: () => { S.zmen(k.oprava.fn); }}, k.oprava.n));
  const nadpis = (t, n, vpravo) => h('div', {trieda: 'zd-ok-sk kz-sk'}, h('span', {}, t + ' · ' + n), vpravo);
  function kresli() {
    const {kolizie, ostatne} = chybyModelu(S.p.model), V = volbyKontroly(), zoznam = h('div', {trieda: 'kz-zoz'}, kolizie.length ? [nadpis('Kolízie', kolizie.length), ...kolizie.slice(0, NAJVIAC).map(riadok)] : null,
      ...SEKCIE.flatMap(([k, n]) => { const L = ostatne.filter(x => x.sekcia === k), oprav = L.filter(x => x.oprava).length; return L.length ? [nadpis(n, L.length, oprav > 1 && h('button', {type: 'button', trieda: 'kz-oprav', 'data-oprav-vsetko': k, onclick: () => S.zmen(m => { opravVsetko(m, k, najdiChyby); })}, 'Opraviť všetko')), ...L.slice(0, NAJVIAC).map(riadok)] : []; }));
    telo.replaceChildren(...[!kolizie.length && !ostatne.length && h('div', {trieda: 'zd-ok-sk'}, 'V modeli nie je chyba'), zoznam,
      h('button', {type: 'button', trieda: 'kz-viac', 'data-kontrola-nastavenie': '', 'aria-expanded': String(nastavenie), onclick: () => { nastavenie = !nastavenie; kresli(); }}, 'Nastavenie'),
      ...(nastavenie ? [prepinac('Kolízie v modeli červenou', Z.st.kolizie, on => { zapniKolizie(on); Z.nastav(st => { st.kolizie = on; }); }, {'data-kolizie-model': ''}), prepinac('Upozorniť hneď pri kreslení', V.hned, on => uloz({hned: on}), {'data-kontrola-hned': ''}), cislo('Medzera medzi stenami do', 'medzera', 'mm', 500), cislo('Krivá stena do', 'uhol', '°', 10)] : [])].filter(Boolean)); }
  const mimo = ev => { if (!ostrov.contains(ev.target) && !(ev.target.tagName === 'CANVAS')) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); } }, odhlas = S.plocha.naZmenu(() => { if (telo.isConnected) kresli(); });      // plocha pod oknom sa dá otáčať a opravovať, zoznam sa mení s modelom
  function zavri() { telo.remove(); if (odhlas) odhlas(); document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }
  kresli(); ostrov.append(telo); document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
  return {zavri, otvorene: () => telo.isConnected};
}
