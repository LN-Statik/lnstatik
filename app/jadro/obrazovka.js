// Prihlasovacia obrazovka – súčasť jadra. Vedie používateľa krokmi, ktoré určí server (krok: totp-nastav / kod / caka / hotovo).
// Meno a heslo sa držia len v pamäti počas prihlasovania a po ňom sa zahodia.
import {h, vymen, qrSvg, ikona, lenCisla} from '../spolocne/ui.js';
import {volaj, volajPodpisane, ulozRelaciu, ChybaServera} from './api.js';
import qrcode from '../vendor/qrcode.js';

export function prihlasenie(koren, hotovo) {
  let udaje = null, cakanie = 0;
  const karta = h('div', {trieda: 'pr-karta'}), zaver = () => { udaje = null; clearTimeout(cakanie); };
  vymen(koren, h('main', {trieda: 'pr'}, h('div', {trieda: 'pr-znak'}, ikona('zamok', 22)), karta, h('p', {trieda: 'pr-pata'}, 'LNStatik')));

  // spoločný formulár kroku: nadpis, text, polia, chyba, tlačidlá; odoslanie len raz naraz
  function krok({nadpis, text, polia = [], tlacidlo, spat, odosli, navyse}) {
    const chyba = h('p', {trieda: 'pr-chyba', role: 'alert'}), ok = h('button', {trieda: 'tl tl-hl', type: 'submit'}, tlacidlo);
    const f = h('form', {trieda: 'pr-f', novalidate: true}, h('h1', {}, nadpis), text ? h('p', {trieda: 'pr-text'}, text) : null, navyse || null, ...polia, chyba,
      h('div', {trieda: 'pr-tl'}, spat ? h('button', {trieda: 'tl', type: 'button', onclick: spat}, 'Späť') : null, ok));
    f.addEventListener('submit', async ev => { ev.preventDefault(); if (ok.disabled) return; ok.disabled = true; chyba.textContent = '';
      try { await odosli(); } catch (e) { chyba.textContent = e instanceof ChybaServera ? e.message : 'Niečo sa nepodarilo – skús znova'; } finally { ok.disabled = false; } });
    vymen(karta, f); const p = f.querySelector('input'); if (p) p.focus();
  }
  const pole = (meno, popis, x = {}) => { const i = h('input', Object.assign({name: meno, spellcheck: 'false', autocapitalize: 'off'}, x)); if (x.inputmode === 'numeric') lenCisla(i); return h('label', {trieda: 'pr-pole'}, h('span', {}, popis), i); };
  const hodnota = meno => (karta.querySelector(`input[name="${meno}"]`) || {}).value || '';

  // výsledok od servera → ďalší krok
  async function dalej(r) {
    if (r.zalozne) return zalozne(r.zalozne, () => dalej(Object.assign({}, r, {zalozne: null})));
    if (r.krok === 'hotovo') { ulozRelaciu(r.token); zaver(); return hotovo(); }
    if (r.krok === 'totp-nastav') return totp(r);
    if (r.krok === 'kod') return kod();
    if (r.krok === 'caka') return caka(r.listok);
    throw new ChybaServera(0, 'Neznámy krok prihlásenia');
  }

  function formular() {
    zaver();
    krok({nadpis: 'Prihlásenie', tlacidlo: 'Prihlásiť',
      polia: [pole('meno', 'Meno', {autocomplete: 'username', required: true}), pole('heslo', 'Heslo', {type: 'password', autocomplete: 'current-password', required: true})],
      odosli: async () => { const meno = hodnota('meno').trim(), heslo = hodnota('heslo'); if (!meno || !heslo) throw new ChybaServera(0, 'Zadaj meno aj heslo');
        udaje = {meno, heslo}; await dalej(await volajPodpisane('/jadro/prihlasit', udaje)); }});
  }

  function kod(zalozny = false) {
    krok({nadpis: 'Nové zariadenie', text: zalozny ? 'Zadaj jeden zo záložných kódov (napr. ABCD-EF23). Každý platí len raz.' : 'Tento počítač ešte nepoznám. Zadaj 6-miestny kód z overovacej appky v mobile.',
      polia: [zalozny ? pole('kod', 'Záložný kód', {autocomplete: 'off', maxlength: 20}) : pole('kod', 'Kód', {inputmode: 'numeric', autocomplete: 'one-time-code'})],
      navyse: h('button', {trieda: 'pr-odkaz', type: 'button', onclick: () => kod(!zalozny)}, zalozny ? 'Mám mobil – kód z appky' : 'Nemám mobil – záložný kód'),
      tlacidlo: 'Pokračovať', spat: formular,
      odosli: async () => { const k = hodnota('kod').trim(); if (!udaje) return formular(); await dalej(await volajPodpisane('/jadro/prihlasit', Object.assign({}, udaje, zalozny ? {zalozny: k} : {kod: k}))); }});
  }

  function totp(r) {
    const qr = qrcode(0, 'M'); qr.addData(r.uri); qr.make();
    const tajne = r.tajne.match(/.{1,4}/g).join(' ');
    krok({nadpis: 'Overovacia appka', text: 'Prvé prihlásenie: v mobile otvor Google alebo Microsoft Authenticator, naskenuj kód a zadaj 6 číslic, ktoré appka ukáže. Ak tam už máš starú položku LNStatik, nahraď ju (tento kód ostáva rovnaký, kým ho nepotvrdíš).',
      navyse: h('div', {trieda: 'pr-qr'}, qrSvg(qr, 184), h('p', {trieda: 'pr-tajne', title: 'ak sa nedá skenovať, zadaj ručne'}, tajne)),
      polia: [pole('kod', 'Kód z appky', {inputmode: 'numeric', autocomplete: 'one-time-code'})],
      tlacidlo: 'Potvrdiť', spat: formular,
      odosli: async () => dalej(await volaj('/jadro/totp-potvrd', {listok: r.listok, kod: hodnota('kod').trim()}))});
  }

  function zalozne(kody, pokracuj) {
    const ok = h('button', {trieda: 'tl tl-hl', type: 'button', disabled: true, onclick: pokracuj}, 'Pokračovať');
    const ch = h('input', {type: 'checkbox', onchange: () => { ok.disabled = !ch.checked; }});
    vymen(karta, h('div', {trieda: 'pr-f'}, h('h1', {}, 'Záložné kódy'),
      h('p', {trieda: 'pr-text'}, 'Ak stratíš mobil alebo počítač, prihlásiš sa jedným z týchto kódov. Každý platí raz. Zapíš si ich alebo vytlač – znova sa už neukážu.'),
      h('ol', {trieda: 'pr-kody'}, kody.map(k => h('li', {}, k))),
      h('label', {trieda: 'pr-ch'}, ch, h('span', {}, 'Mám ich bezpečne uložené')), h('div', {trieda: 'pr-tl'}, ok)));
  }

  function caka(listok) {
    const stav = h('p', {trieda: 'pr-text'}, 'Toto zariadenie je nové. Správca ho musí schváliť v nastaveniach. Keď ho schváli, prihlásim ťa sám.');
    vymen(karta, h('div', {trieda: 'pr-f'}, h('h1', {}, 'Čaká na schválenie'), stav, h('div', {trieda: 'pr-cakam', 'aria-hidden': 'true'}), h('div', {trieda: 'pr-tl'}, h('button', {trieda: 'tl', type: 'button', onclick: formular}, 'Zrušiť'))));
    const skus = async () => { if (!karta.isConnected || !karta.querySelector('.pr-cakam')) return;
      try { const r = await volajPodpisane('/jadro/cakanie', {listok}); if (r.krok === 'hotovo') return dalej(r); }
      catch (e) { if (e instanceof ChybaServera && e.stav && e.stav !== 0) { stav.textContent = e.message; return; } }
      cakanie = setTimeout(skus, 5000); };
    cakanie = setTimeout(skus, 5000);
  }

  formular();
}

// povinná zmena hesla (napr. prvé heslo správcu bolo krátke)
export function zmenaHesla(koren, hotovo) {
  const karta = h('div', {trieda: 'pr-karta'}); vymen(koren, h('main', {trieda: 'pr'}, h('div', {trieda: 'pr-znak'}, ikona('zamok', 22)), karta));
  const chyba = h('p', {trieda: 'pr-chyba', role: 'alert'}), ok = h('button', {trieda: 'tl tl-hl', type: 'submit'}, 'Zmeniť heslo');
  const p = (n, t, a) => h('label', {trieda: 'pr-pole'}, h('span', {}, t), h('input', {name: n, type: 'password', autocomplete: a}));
  const f = h('form', {trieda: 'pr-f', novalidate: true}, h('h1', {}, 'Nové heslo'), h('p', {trieda: 'pr-text'}, 'Nastav si nové heslo – aspoň 12 znakov. Najlepšie niekoľko slov, ktoré si zapamätáš.'),
    p('stare', 'Súčasné heslo', 'current-password'), p('nove', 'Nové heslo', 'new-password'), p('nove2', 'Nové heslo znova', 'new-password'), chyba, h('div', {trieda: 'pr-tl'}, ok));
  const v = n => f.querySelector(`[name="${n}"]`).value;
  f.addEventListener('submit', async ev => { ev.preventDefault(); if (ok.disabled) return; chyba.textContent = '';
    if (v('nove') !== v('nove2')) { chyba.textContent = 'Nové heslá sa nezhodujú'; return; }
    if (v('nove').length < 12) { chyba.textContent = 'Nové heslo musí mať aspoň 12 znakov'; return; }
    ok.disabled = true; try { await volaj('/jadro/heslo', {stare: v('stare'), nove: v('nove')}); hotovo(); } catch (e) { chyba.textContent = e.message; } finally { ok.disabled = false; } });
  vymen(karta, f); f.querySelector('input').focus();
}
