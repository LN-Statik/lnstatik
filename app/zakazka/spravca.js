// Správca projektu (21. 12. používateľ: „pri prvom spustení mi vždy otvor správcu projektu… tam si budem vedieť nastaviť projekty“).
// Karty: Projekt (údaje otvoreného projektu + nový projekt) · Otvoriť · Umiestnenia · Licencie (LEN správca – inak sa karta vôbec nevytvorí).
// Bez otvoreného projektu sa nedá zavrieť (projekt treba vybrať alebo vytvoriť). Dole verzia programu.
// Vlastník: tento súbor; zvonka spravca(plocha, {projekt: {S, subor} | null, jeSpravca, karta, pripravene, naZavri}) → {zavri}.
import {h, vymen, datum} from '../spolocne/ui.js';
import {panel} from './panel.js';
import {otvorit} from './otvorit.js';
import {vytvor} from '../projekt/ulozisko.js';
import {VERZIA} from '../verzia.js';

export function spravca(plocha, {projekt, jeSpravca, karta = projekt ? 'projekt' : 'otvorit', pripravene = null, naZavri}) {
  const O = otvorit({pripravene, naZmenu: () => { if (aktivna === 'projekt') kresli(); }});
  const KARTY = [['projekt', 'Projekt'], ['otvorit', 'Otvoriť'], ['umiestnenia', 'Umiestnenia']].concat(jeSpravca ? [['licencie', 'Licencie']] : []);
  let aktivna = karta;
  const taby = h('nav', {trieda: 'sp-taby'}), obsah = h('div', {trieda: 'sp-obsah'});
  const telo = h('div', {trieda: 'sp'}, obsah, h('p', {trieda: 'sp-verzia'}, 'LNStatik · verzia ' + VERZIA));
  const P = panel(plocha, {kluc: 'spravca', nazov: 'Správca projektu', hlavicka: taby, telo, zatvorit: !!projekt, naZavri});

  // riadok tabuľky: popis | hodnota (text alebo pole)
  const riadok = (popis, hodnota) => h('div', {trieda: 'sp-r'}, h('span', {}, popis), hodnota);
  const pole = (meno, hodnota, ulozit, attr = {}) => { const i = h('input', Object.assign({name: meno, value: hodnota || '', autocomplete: 'off', spellcheck: 'false', 'aria-label': meno}, attr));
    i.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter' && ulozit) i.blur(); }); if (ulozit) i.addEventListener('change', () => ulozit(i.value.trim())); return i; };

  function kartaProjekt() {
    const out = [];
    if (projekt) { const p = projekt.S.p, uloz = k => v => projekt.S.udaje(x => { x[k] = v.slice(0, 100); });
      out.push(h('h3', {}, 'Otvorený projekt'), h('div', {trieda: 'sp-tab'}, riadok('Číslo', h('b', {}, p.cislo)), riadok('Názov', pole('nazov', p.nazov, uloz('nazov'))), riadok('Klient', pole('klient', p.klient, uloz('klient'))),
        riadok('Miesto', pole('miesto', p.miesto, uloz('miesto'))), riadok('Súbor', h('span', {}, projekt.subor.name)), riadok('Vytvorený', h('span', {}, datum(p.vytvoreny))), riadok('Upravený', h('span', {}, datum(p.upraveny))))); }
    // nový projekt: číslo zadá používateľ (automatické číslovanie príde v nastaveniach)
    const ciel = O.ciel(), chyba = h('p', {trieda: 'pr-chyba', role: 'alert'});
    const c = pole('cislo', '', null, {placeholder: 'napr. 26ZK168', autocapitalize: 'characters'}), n = pole('nazov-novy', ''), k = pole('klient-novy', ''), m = pole('miesto-novy', '');
    const tl = h('button', {trieda: 'tl tl-hl', type: 'submit', disabled: !ciel}, 'Vytvoriť');
    const f = h('form', {trieda: 'sp-tab', novalidate: true}, riadok('Číslo', c), riadok('Názov', n), riadok('Klient', k), riadok('Miesto', m),
      riadok('Uloží sa do', h('span', {}, ciel ? '„' + ciel.name + '“' : 'najprv vyber priečinok v Umiestneniach')), h('div', {trieda: 'sp-akcie'}, chyba, tl));
    f.addEventListener('submit', async ev => { ev.preventDefault(); if (tl.disabled) return; tl.disabled = true; chyba.textContent = '';
      try { const p = await vytvor(O.ciel(), O.zoznam(), {cislo: c.value, nazov: n.value, klient: k.value, miesto: m.value}); location.hash = '#/zakazka/' + encodeURIComponent(p.cislo); }
      catch (e) { chyba.textContent = e.message; tl.disabled = false; } });
    out.push(h('h3', {}, 'Nový projekt'), f);
    return out;
  }
  function kresli() {
    vymen(taby, KARTY.map(([k, nazov]) => h('button', {type: 'button', trieda: k === aktivna ? 'on' : '', 'data-karta-sp': k, onclick: () => { aktivna = k; kresli(); }}, nazov)));
    if (obsah.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && aktivna === 'projekt') return;      // nerušiť písanie
    vymen(obsah, aktivna === 'projekt' ? kartaProjekt() : aktivna === 'otvorit' ? O.karta : aktivna === 'umiestnenia' ? O.umiestnenia : h('p', {trieda: 'sp-prip'}, 'Pripravujeme'));
    if (aktivna === 'otvorit') O.hladaj.focus();
  }
  kresli();
  return P;
}
