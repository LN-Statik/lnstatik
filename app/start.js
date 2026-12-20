// Štart appky: bez platnej relácie len prihlásenie (jadro). Po prihlásení rám appky a obrazovky podľa adresy (#/projekty, #/nastavenia).
// Obrazovky dostanú len overeného používateľa – k prihláseniu, heslám ani tokenu prístup nemajú.
import {h, vymen, ikona, logo, pozadie} from './spolocne/ui.js';
import {volaj, mamRelaciu, zabudniRelaciu, priOdhlaseni} from './jadro/api.js';
import {prihlasenie, zmenaHesla} from './jadro/obrazovka.js';
import {projekty} from './obrazovky/projekty.js';
import {nastavenia} from './obrazovky/nastavenia.js';

const koren = document.getElementById('appka');
let ja = null, ohlasenie = null, prva = true;

async function spusti() {
  if (!mamRelaciu()) return prihlasenie(koren, spusti);
  try { ja = await volaj('/jadro/ja'); } catch (e) { zabudniRelaciu(); return prihlasenie(koren, spusti); }
  if (ja.zmenaHesla) return zmenaHesla(koren, spusti);
  prva = true; ram(); cesta();
}
priOdhlaseni(() => { ja = null; clearInterval(ohlasenie); prihlasenie(koren, spusti); });

async function odhlas() { try { await volaj('/jadro/odhlasit', {}); } catch (e) { /* aj tak zabudnúť */ } zabudniRelaciu(); ja = null; clearInterval(ohlasenie); location.hash = ''; prihlasenie(koren, spusti); }

let obsah, znacka, tabZk, kol;
// hlavička ako v starej appke: logo LN, záložka Zákazky, vpravo koliesko (len správca) a odhlásenie
function ram() {
  znacka = h('span', {trieda: 'ram-znacka', hidden: true});
  kol = ja.rola === 'spravca' ? h('a', {trieda: 'ram-ik', href: '#/nastavenia', title: 'Nastavenia', 'aria-label': 'Nastavenia'}, ikona('koliesko', 17), znacka) : null;
  tabZk = h('a', {trieda: 'ram-tab', href: '#/projekty'}, 'Zákazky');
  obsah = h('div', {trieda: 'ram-obsah'});
  vymen(koren, h('div', {trieda: 'ram'}, pozadie(),
    h('header', {trieda: 'ram-hore'}, h('a', {trieda: 'ram-logo', href: '#/projekty', 'aria-label': 'LNStatik'}, logo(16)), h('nav', {trieda: 'ram-taby'}, tabZk), h('span', {trieda: 'ram-sp'}),
      h('span', {trieda: 'ram-meno'}, ja.meno), kol, h('button', {trieda: 'ram-ik', type: 'button', title: 'Odhlásiť', 'aria-label': 'Odhlásiť', onclick: odhlas}, ikona('odhlasit', 17))),
    obsah));
  ukazOhlasenie(ja.caka); clearInterval(ohlasenie); if (ja.rola === 'spravca') ohlasenie = setInterval(obnovOhlasenie, 60000);
}
// ohlásenie pre správcu: počet zariadení, ktoré čakajú na schválenie (číslo na koliesku)
function ukazOhlasenie(n) { if (!znacka) return; znacka.hidden = !n; znacka.textContent = n > 9 ? '9+' : String(n || ''); }
async function obnovOhlasenie() { try { const j = await volaj('/jadro/ja'); ukazOhlasenie(j.caka); } catch (e) { /* pri 401 sa odhlási samo */ } }

function cesta() {
  if (!ja || !obsah) return; if (ja.rola === 'spravca' && !prva) obnovOhlasenie(); prva = false;      /* pri štarte je stav čerstvý z /jadro/ja – netreba ho pýtať dvakrát */
  const c = location.hash.replace(/^#/, '') || '/projekty';
  const nast = c === '/nastavenia' && ja.rola === 'spravca'; tabZk.classList.toggle('on', !nast); if (kol) kol.classList.toggle('on', nast);
  if (nast) return nastavenia(obsah, {ja, priZmene: obnovOhlasenie});
  if (c !== '/projekty') { history.replaceState(null, '', '#/projekty'); }
  projekty(obsah, {ja});
}
addEventListener('hashchange', cesta);
document.addEventListener('visibilitychange', () => { if (!document.hidden && ja && ja.rola === 'spravca') obnovOhlasenie(); });      /* návrat k appke = hneď aktuálne ohlásenie */
spusti();
