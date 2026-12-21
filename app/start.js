// Štart appky: bez platnej relácie len prihlásenie (jadro). Po prihlásení obrazovky podľa adresy:
//   #/projekty (výber zákazky, v ráme s hlavičkou) · #/nastavenia (správca, v ráme) · #/zakazka/<číslo> (celá obrazovka s vlastnou lištou)
// Obrazovky dostanú len overeného používateľa – k prihláseniu, heslám ani tokenu prístup nemajú.
import {h, vymen, pozadie} from './spolocne/ui.js';
import {logoMenu, roh} from './spolocne/roh.js';
import {volaj, mamRelaciu, zabudniRelaciu, priOdhlaseni} from './jadro/api.js';
import {prihlasenie, zmenaHesla} from './jadro/obrazovka.js';
import {projekty, nacitajProjekty} from './obrazovky/projekty.js';
import {nacitanie} from './spolocne/nacitanie.js';
import {nastavenia} from './obrazovky/nastavenia.js';

const koren = document.getElementById('appka');
let ja = null, ohlasenie = null, prva = true, uprac = null, spatZNastaveni = '#/projekty';      // uprac = {zrus, ohlasenie?} aktuálnej obrazovky

async function spusti(N0) {
  if (!mamRelaciu()) return prihlasenie(koren, spusti);
  // obrazovka načítavania: overenie prihlásenia → projekty (priečinok + server) → až potom sa ukáže výber zákaziek
  const N = N0 || nacitanie(koren); N.krok(0.45, 'Overujem prihlásenie', 700);      // po prihlásení pokračuje tá istá obrazovka (bez preblikutia)
  try { ja = await volaj('/jadro/ja'); } catch (e) { zabudniRelaciu(); return prihlasenie(koren, spusti); }
  if (ja.zmenaHesla) return zmenaHesla(koren, spusti);
  const naProjekty = !CISLO.test(trasa()) && trasa() !== '/nastavenia';
  const data = naProjekty ? await nacitajProjekty((podiel, text) => N.krok(podiel, text)) : null;
  await N.koniec();
  prva = true; obsah = null; cesta(data);
  clearInterval(ohlasenie); if (ja.rola === 'spravca') ohlasenie = setInterval(obnovOhlasenie, 60000);
}
const koniec = () => { odideZObrazovky(); if (LM) { LM.zrus(); LM = null; } ja = null; obsah = null; clearInterval(ohlasenie); prihlasenie(koren, spusti); };
priOdhlaseni(koniec);
async function odhlas() { try { await volaj('/jadro/odhlasit', {}); } catch (e) { /* aj tak zabudnúť */ } zabudniRelaciu(); history.replaceState(null, '', location.pathname); koniec(); }
function odideZObrazovky() { if (uprac) { uprac.zrus(); uprac = null; } }

let obsah = null, tabZk, R = null, LM = null;
// rám výberu zákaziek – rovnaký ako lišta zákazky: logo (menu Odhlásiť sa), záložka Zákazky, vpravo meno + spoločný roh (obnoviť, celá obrazovka, koliesko)
function ram() {
  if (LM) LM.zrus(); LM = logoMenu({naOdhlasenie: odhlas}); R = roh({spravca: ja.rola === 'spravca', pred: [h('span', {trieda: 'zl-meno'}, ja.meno)]});
  tabZk = h('a', {trieda: 'ram-tab', href: '#/projekty'}, 'Zákazky');
  obsah = h('div', {trieda: 'ram-obsah'});
  vymen(koren, h('div', {trieda: 'ram'}, pozadie(), h('header', {trieda: 'zl'}, h('div', {trieda: 'zl-vlavo'}, LM.prvok, h('nav', {trieda: 'ram-taby'}, tabZk)), h('span'), R.prvok), obsah));
  R.ohlasenie(ja.caka);
}
// ohlásenie pre správcu: počet zariadení, ktoré čakajú na schválenie (číslo na koliesku – v ráme aj v lište zákazky)
function ukazOhlasenie(n) { ja.caka = n; if (uprac && uprac.ohlasenie) uprac.ohlasenie(n); if (R && obsah) R.ohlasenie(n); }
async function obnovOhlasenie() { try { const j = await volaj('/jadro/ja'); ukazOhlasenie(j.caka); } catch (e) { /* pri 401 sa odhlási samo */ } }

const CISLO = /^\/zakazka\/([0-9A-Za-z]{4,12})$/;
const trasa = () => location.hash.replace(/^#/, '') || '/projekty';
async function cesta(data) {
  if (!ja) return; if (ja.rola === 'spravca' && !prva) obnovOhlasenie(); prva = false;      /* pri štarte je stav čerstvý z /jadro/ja – netreba ho pýtať dvakrát */
  odideZObrazovky();
  const c = trasa(), zk = CISLO.exec(c); if (c !== '/nastavenia') spatZNastaveni = '#' + c;
  if (zk) { otvorZakazku(zk[1].toUpperCase(), c); return; }
  if (!obsah || !obsah.isConnected) ram();
  const nast = c === '/nastavenia' && ja.rola === 'spravca'; tabZk.classList.toggle('on', !nast); R.koliesko(nast, spatZNastaveni);
  if (nast) { uprac = nastavenia(obsah, {ja, priZmene: obnovOhlasenie, naZavri: () => { location.hash = spatZNastaveni; }}); return; }
  if (c !== '/projekty') history.replaceState(null, '', '#/projekty');
  const o = obsah, d = data && data.server ? data : await nacitajProjekty();
  if (o === obsah && o.isConnected && trasa() === '/projekty') projekty(obsah, d);      // medzitým neodišiel inam
}
// zákazka (s 3D knižnicou, ~690 kB) sa načíta až pri prvom otvorení zákazky – prihlásenie a výber zákaziek sú tak rýchlejšie
async function otvorZakazku(cislo, c) {
  let m; try { m = await import('./zakazka/zakazka.js'); } catch (e) { location.hash = '#/projekty'; return; }
  if (!ja || trasa() !== c) return;      // medzitým odišiel inam
  if (LM) { LM.zrus(); LM = null; } obsah = null;
  uprac = m.zakazka(koren, {cislo, spravca: ja.rola === 'spravca', caka: ja.caka, naZakazky: () => { location.hash = '#/projekty'; }, naOdhlasenie: odhlas});
}
addEventListener('hashchange', () => cesta());
document.addEventListener('visibilitychange', () => { if (!document.hidden && ja && ja.rola === 'spravca') obnovOhlasenie(); });      /* návrat k appke = hneď aktuálne ohlásenie */
spusti();
