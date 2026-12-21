// Prihlasovacia obrazovka – súčasť jadra. Vzhľad ako v starej appke (karta „Sign in“ so zámkom, oko pri hesle, Remember me, malé LN, vrstevnice).
// Kroky určuje server (krok: totp-nastav / kod / caka / hotovo). Meno a heslo sa držia len v pamäti počas prihlasovania a potom sa zahodia.
import {h, vymen, qrSvg, ikona, zamok, logo, pozadie, lenCisla} from '../spolocne/ui.js';
import {volaj, volajPodpisane, ulozRelaciu, ChybaServera, pripravPodpis} from './api.js';
import {nacitanie} from '../spolocne/nacitanie.js';
import qrcode from '../vendor/qrcode.js';

// „Remember me“ – pamätá si len prihlasovacie meno (nič citlivé)
const MK = 'lns_meno';
const zapamatane = () => { try { return localStorage.getItem(MK) || ''; } catch (e) { return ''; } };
const zapamataj = m => { try { if (m) localStorage.setItem(MK, m); else localStorage.removeItem(MK); } catch (e) { /* nič */ } };

function obal(koren) { const karta = h('div', {trieda: 'pr-karta'}); vymen(koren, h('main', {trieda: 'pr'}, pozadie(), karta)); return karta; }
const hlavicka = (nadpis, text) => [h('div', {trieda: 'pr-hl'}, h('h1', {}, nadpis), zamok()), text ? h('p', {trieda: 'pr-pod'}, text) : null];
const pata = () => h('div', {trieda: 'pr-logo'}, logo(14));
const pole = (meno, popis, x = {}) => { const i = h('input', Object.assign({name: meno, spellcheck: 'false', autocapitalize: 'off'}, x)); if (x.inputmode === 'numeric') lenCisla(i); return h('label', {trieda: 'pr-pole'}, popis, i); };
function poleHesla(meno, popis, x = {}) {
  const i = h('input', Object.assign({name: meno, type: 'password'}, x));
  const oko = h('button', {trieda: 'pr-oko', type: 'button', title: 'Show password', 'aria-label': 'Show password', onclick: () => { const on = i.type === 'password'; i.type = on ? 'text' : 'password'; oko.classList.toggle('on', on); oko.title = on ? 'Hide password' : 'Show password'; i.focus(); }}, ikona('oko', 19));
  return h('label', {trieda: 'pr-pole'}, popis, h('div', {trieda: 'pr-heslo'}, i, oko));
}

export function prihlasenie(koren, hotovo) {
  let udaje = null, cakanie = 0, karta = obal(koren);
  const zaver = () => { udaje = null; clearTimeout(cakanie); }, k = () => { if (!karta.isConnected) karta = obal(koren); return karta; };      // po obrazovke načítavania sa karta postaví znova

  // spoločný formulár kroku; odoslanie len raz naraz
  function krok({nadpis, text, polia = [], tlacidlo, spat, odosli, navyse, poTlacidle, chybaText = ''}) {
    const chyba = h('p', {trieda: 'pr-chyba', role: 'alert'}, chybaText), ok = h('button', {trieda: 'pr-ok', type: 'submit'}, tlacidlo);
    const f = h('form', {trieda: 'pr-f', novalidate: true}, ...hlavicka(nadpis, text), navyse || null, ...polia, poTlacidle || null, ok,
      spat ? h('button', {trieda: 'pr-odkaz', type: 'button', onclick: spat}, 'Späť') : null, chyba, pata());
    f.addEventListener('submit', async ev => { ev.preventDefault(); if (ok.disabled) return; ok.disabled = true; chyba.textContent = '';
      try { await odosli(); } catch (e) { chyba.textContent = e instanceof ChybaServera ? e.message : 'Niečo sa nepodarilo – skús znova'; } finally { ok.disabled = false; } });
    vymen(k(), f); const p = [...f.querySelectorAll('input:not([type=checkbox])')].find(i => !i.value); if (p) p.focus();
  }
  const hodnota = meno => (k().querySelector(`input[name="${meno}"]`) || {}).value || '';

  // výsledok od servera → ďalší krok
  async function dalej(r) {
    if (r.zalozne) return zalozne(r.zalozne, () => dalej(Object.assign({}, r, {zalozne: null})));
    if (r.krok === 'hotovo') { ulozRelaciu(r.token); zaver(); return hotovo(); }
    if (r.krok === 'totp-nastav') return totp(r);
    if (r.krok === 'kod') return kod();
    if (r.krok === 'caka') return caka(r.listok);
    throw new ChybaServera(0, 'Neznámy krok prihlásenia');
  }

  function formular(chybaText = '', meno = '') {
    zaver(); pripravPodpis(); const posledne = meno || zapamatane();
    const rm = h('input', {type: 'checkbox', name: 'rm', checked: !!posledne});
    krok({nadpis: 'Sign in', text: 'Welcome back. Please enter your details.', tlacidlo: 'Sign in',
      polia: [pole('meno', 'Username', {autocomplete: 'username', placeholder: 'Username (e.g. j.novak)', value: posledne || null}), poleHesla('heslo', 'Password', {autocomplete: 'current-password', placeholder: 'Password'})],
      poTlacidle: h('label', {trieda: 'pr-rm'}, rm, 'Remember me'), chybaText,
      // po kliknutí hneď obrazovka načítavania; prihlásenie beží pod ňou (21. 12. používateľ: „to, čo tam čakám, by mohlo robiť počas načítavania“)
      odosli: async () => { const meno = hodnota('meno').trim().toLowerCase(), heslo = hodnota('heslo'); if (!meno || !heslo) throw new ChybaServera(0, 'Enter username and password');
        zapamataj(rm.checked ? meno : ''); udaje = {meno, heslo};
        const N = nacitanie(koren); N.krok(0.3, 'Prihlasujem', 900); let r;
        try { r = await volajPodpisane('/jadro/prihlasit', udaje); } catch (e) { return formular(e instanceof ChybaServera ? e.message : 'Niečo sa nepodarilo – skús znova', meno); }
        if (r.krok === 'hotovo' && !r.zalozne) { ulozRelaciu(r.token); zaver(); return hotovo(N); }      // ďalej pokračuje tá istá obrazovka načítavania
        k(); return dalej(r); }});
  }

  function kod(zalozny = false) {
    krok({nadpis: 'Nové zariadenie', text: zalozny ? 'Zadaj jeden zo záložných kódov (napr. ABCD-EF23). Každý platí len raz.' : 'Tento počítač ešte nepoznám. Zadaj 6-miestny kód z overovacej appky v mobile.',
      polia: [zalozny ? pole('kod', 'Záložný kód', {autocomplete: 'off', maxlength: 20}) : pole('kod', 'Kód z appky', {inputmode: 'numeric', autocomplete: 'one-time-code'})],
      poTlacidle: h('button', {trieda: 'pr-odkaz', type: 'button', onclick: () => kod(!zalozny)}, zalozny ? 'Mám mobil – kód z appky' : 'Nemám mobil – záložný kód'),
      tlacidlo: 'Pokračovať', spat: formular,
      odosli: async () => { const k = hodnota('kod').trim(); if (!udaje) return formular(); await dalej(await volajPodpisane('/jadro/prihlasit', Object.assign({}, udaje, zalozny ? {zalozny: k} : {kod: k}))); }});
  }

  function totp(r) {
    const qr = qrcode(0, 'M'); qr.addData(r.uri); qr.make();
    krok({nadpis: 'Overovacia appka', text: 'Prvé prihlásenie: v mobile otvor Google alebo Microsoft Authenticator (+ → Iné konto), naskenuj kód a zadaj 6 číslic. Kód ostáva rovnaký, kým ho nepotvrdíš.',
      navyse: h('div', {trieda: 'pr-qr'}, qrSvg(qr, 180), h('p', {trieda: 'pr-tajne', title: 'ak sa nedá skenovať, zadaj ručne'}, r.tajne.match(/.{1,4}/g).join(' '))),
      polia: [pole('kod', 'Kód z appky', {inputmode: 'numeric', autocomplete: 'one-time-code'})],
      tlacidlo: 'Potvrdiť', spat: formular,
      odosli: async () => dalej(await volaj('/jadro/totp-potvrd', {listok: r.listok, kod: hodnota('kod').trim()}))});
  }

  function zalozne(kody, pokracuj) {
    const ok = h('button', {trieda: 'pr-ok', type: 'button', disabled: true, onclick: pokracuj}, 'Pokračovať');
    const ch = h('input', {type: 'checkbox', onchange: () => { ok.disabled = !ch.checked; }});
    vymen(k(), h('div', {trieda: 'pr-f'}, ...hlavicka('Záložné kódy', 'Ak stratíš mobil alebo počítač, prihlásiš sa jedným z týchto kódov. Každý platí raz. Zapíš si ich alebo vytlač – znova sa už neukážu.'),
      h('ol', {trieda: 'pr-kody'}, kody.map(k => h('li', {}, k))), h('label', {trieda: 'pr-rm'}, ch, 'Mám ich bezpečne uložené'), ok, pata()));
  }

  function caka(listok) {
    const stav = h('p', {trieda: 'pr-pod'}, 'Toto zariadenie je nové. Správca ho musí schváliť v nastaveniach. Keď ho schváli, prihlásim ťa sám.');
    vymen(k(), h('div', {trieda: 'pr-f'}, ...hlavicka('Čaká na schválenie'), stav, h('div', {trieda: 'pr-cakam', 'aria-hidden': 'true'}),
      h('button', {trieda: 'pr-odkaz', type: 'button', onclick: formular}, 'Zrušiť'), pata()));
    const skus = async () => { if (!karta.isConnected || !karta.querySelector('.pr-cakam')) return;
      try { const r = await volajPodpisane('/jadro/cakanie', {listok}); if (r.krok === 'hotovo') return dalej(r); }
      catch (e) { if (e instanceof ChybaServera && e.stav) { stav.textContent = e.message; return; } }
      cakanie = setTimeout(skus, 5000); };
    cakanie = setTimeout(skus, 5000);
  }

  formular();
}

// povinná zmena hesla (napr. prvé heslo správcu bolo krátke)
export function zmenaHesla(koren, hotovo) {
  const karta = obal(koren), chyba = h('p', {trieda: 'pr-chyba', role: 'alert'}), ok = h('button', {trieda: 'pr-ok', type: 'submit'}, 'Zmeniť heslo');
  const f = h('form', {trieda: 'pr-f', novalidate: true}, ...hlavicka('Nové heslo', 'Nastav si nové heslo – aspoň 12 znakov. Najlepšie niekoľko slov, ktoré si zapamätáš.'),
    poleHesla('stare', 'Súčasné heslo', {autocomplete: 'current-password'}), poleHesla('nove', 'Nové heslo', {autocomplete: 'new-password'}), poleHesla('nove2', 'Nové heslo znova', {autocomplete: 'new-password'}), ok, chyba, pata());
  const v = n => f.querySelector(`[name="${n}"]`).value;
  f.addEventListener('submit', async ev => { ev.preventDefault(); if (ok.disabled) return; chyba.textContent = '';
    if (v('nove') !== v('nove2')) { chyba.textContent = 'Nové heslá sa nezhodujú'; return; }
    if (v('nove').length < 12) { chyba.textContent = 'Nové heslo musí mať aspoň 12 znakov'; return; }
    ok.disabled = true; try { await volaj('/jadro/heslo', {stare: v('stare'), nove: v('nove')}); hotovo(); } catch (e) { chyba.textContent = e.message; } finally { ok.disabled = false; } });
  vymen(karta, f); f.querySelector('input').focus();
}
