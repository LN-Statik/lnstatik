// Správca projektu (21. 12. používateľ: „pri prvom spustení mi vždy otvor správcu projektu… tam si budem vedieť nastaviť projekty“).
// Karty: Projekt (údaje otvoreného projektu + nový projekt) · Otvoriť (projekty .lns) · Import (zákazka → .lns) · Umiestnenia (aj priečinok diagnostiky) · Licencie (LEN správca – inak sa karta vôbec nevytvorí).
// Vzhľad ako Nastavenia (21. 12. používateľ): karty vľavo, nadpis, obsah ako tabuľka; dole pod kartami verzia programu.
// Bez otvoreného projektu sa nedá zavrieť (projekt treba vybrať alebo vytvoriť).
// Vlastník: tento súbor; zvonka spravca(plocha, {projekt: {S, subor} | null, jeSpravca, karta, pripravene, naZavri}) → {zavri}.
import {h, vymen, datum} from '../spolocne/ui.js';
import {panel} from './panel.js';
import {otvorit} from './otvorit.js';
import {riadokDiagnostiky} from './diagnostika.js';
import {vytvor} from '../projekt/ulozisko.js';
import {VERZIA} from '../verzia.js';

export function spravca(plocha, {projekt, jeSpravca, karta = projekt ? 'projekt' : 'otvorit', pripravene = null, naZavri}) {
  // obnova zoznamu neruší písanie (nepreškreslí kartu Projekt, keď sa v nej píše)
  const O = otvorit({pripravene, naZmenu: () => { if (aktivna === 'projekt' && !(obsah.contains(document.activeElement) && document.activeElement.tagName === 'INPUT')) kresli(); }});
  const KARTY = [['projekt', 'Projekt'], ['otvorit', 'Otvoriť'], ['import', 'Import'], ['umiestnenia', 'Umiestnenia']].concat(jeSpravca ? [['licencie', 'Licencie']] : []);
  const NADPIS = {projekt: 'Projekt', otvorit: 'Otvoriť projekt', import: 'Import zákazky', umiestnenia: 'Umiestnenia', licencie: 'Licencie'};
  let aktivna = karta; const diag = riadokDiagnostiky();
  const taby = h('div', {trieda: 'sp-karty'}), obsah = h('div', {trieda: 'sp-obsah'}), nadpis = h('h1', {});
  const telo = h('div', {trieda: 'sp'}, h('nav', {trieda: 'ns-nav sp-nav'}, taby, h('p', {trieda: 'sp-verzia'}, 'LNStatik · verzia ' + VERZIA)), h('div', {trieda: 'sp-telo'}, nadpis, obsah));
  const P = panel(plocha, {kluc: 'spravca', nazov: 'Správca projektu', hlava: false, telo, zatvorit: !!projekt, naZavri});

  // riadok tabuľky: popis | hodnota (text alebo pole)
  const riadok = (popis, hodnota) => h('div', {trieda: 'sp-r'}, h('span', {}, popis), hodnota);
  const pole = (meno, hodnota, ulozit, attr = {}) => { const i = h('input', Object.assign({name: meno, value: hodnota || '', autocomplete: 'off', spellcheck: 'false', 'aria-label': meno}, attr));
    i.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter' && ulozit) i.blur(); }); if (ulozit) i.addEventListener('change', () => ulozit(i.value.trim())); return i; };

  let novy = false;      // s otvoreným projektom: formulár nového projektu až po tlačidle
  function kartaProjekt() {
    const out = [];
    if (projekt && !novy) { const p = projekt.S.p, uloz = k => v => projekt.S.udaje(x => { x[k] = v.slice(0, 100); });
      out.push(h('div', {trieda: 'sp-tab'}, riadok('Číslo', h('b', {}, p.cislo)), riadok('Názov', pole('nazov', p.nazov, uloz('nazov'))), riadok('Klient', pole('klient', p.klient, uloz('klient'))),
        riadok('Miesto', pole('miesto', p.miesto, uloz('miesto'))), riadok('Súbor', h('span', {}, projekt.subor.name)), riadok('Vytvorený', h('span', {}, datum(p.vytvoreny))), riadok('Upravený', h('span', {}, datum(p.upraveny))),
        h('div', {trieda: 'sp-akcie'}, h('button', {trieda: 'tl', type: 'button', 'data-novy': '', onclick: () => { novy = true; kresli(); }}, 'Nový projekt'))));      // nový projekt až na požiadanie (21. 12. používateľ)
      return out; }
    // nový projekt: číslo zadá používateľ (automatické číslovanie príde v nastaveniach)
    const ciel = O.ciel(), chyba = h('p', {trieda: 'pr-chyba', role: 'alert'});
    const c = pole('cislo', '', null, {placeholder: 'napr. 26ZK168', autocapitalize: 'characters'}), n = pole('nazov-novy', ''), k = pole('klient-novy', ''), m = pole('miesto-novy', '');
    const tl = h('button', {trieda: 'tl tl-hl', type: 'submit', disabled: !ciel}, 'Vytvoriť');
    const spat = projekt ? h('button', {trieda: 'tl', type: 'button', onclick: () => { novy = false; kresli(); }}, 'Zrušiť') : null;
    const f = h('form', {trieda: 'sp-tab', novalidate: true}, riadok('Číslo', c), riadok('Názov', n), riadok('Klient', k), riadok('Miesto', m),
      riadok('Uloží sa do', h('span', {}, ciel ? '„' + ciel.name + '“' : 'najprv vyber priečinok v Umiestneniach')), h('div', {trieda: 'sp-akcie'}, chyba, spat, tl));
    f.addEventListener('submit', async ev => { ev.preventDefault(); if (tl.disabled) return; tl.disabled = true; chyba.textContent = '';
      try { const p = await vytvor(O.ciel(), O.zoznam(), {cislo: c.value, nazov: n.value, klient: k.value, miesto: m.value}); location.hash = '#/zakazka/' + encodeURIComponent(p.cislo); }
      catch (e) { chyba.textContent = e.message; tl.disabled = false; } });
    out.push(f);
    return out;
  }
  function kresli() {
    nadpis.textContent = aktivna === 'projekt' && (!projekt || novy) ? 'Nový projekt' : NADPIS[aktivna];
    vymen(taby, KARTY.map(([k, nazov]) => h('button', {type: 'button', trieda: k === aktivna ? 'on' : '', 'data-karta-sp': k, onclick: () => { aktivna = k; kresli(); }}, nazov)));
    vymen(obsah, aktivna === 'projekt' ? kartaProjekt().filter(Boolean) : aktivna === 'otvorit' ? O.karta : aktivna === 'import' ? O.importKarta : aktivna === 'umiestnenia' ? [O.umiestnenia, diag] : h('p', {trieda: 'sp-prip'}, 'Pripravujeme'));
    if (O.hladaj(aktivna)) O.hladaj(aktivna).focus();
  }
  kresli();
  return P;
}
