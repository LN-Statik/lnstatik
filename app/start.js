// Štart appky: bez platnej relácie len prihlásenie (jadro). Po prihlásení rovno pracovné prostredie (21. 12. používateľ: „rovno do prázdneho projektu“):
//   #/zakazka/<číslo> = otvorený projekt · inak prostredie bez projektu (otvorí sa Správca projektu) · #/nastavenia (správca, v ráme s hlavičkou)
// Obrazovky dostanú len overeného používateľa – k prihláseniu, heslám ani tokenu prístup nemajú.
import {h, vymen} from './spolocne/ui.js';
import {horna} from './obal/horna.js';
import {zacniVzhlad, prepniVzhlad} from './spolocne/vzhlad.js';
import {volaj, mamRelaciu, zabudniRelaciu, priOdhlaseni} from './jadro/api.js';
import {prihlasenie, zmenaHesla} from './jadro/obrazovka.js';
import {napoveda} from './spolocne/napoveda.js';
import {nacitanie} from './spolocne/nacitanie.js';
import {nastavenia} from './obrazovky/nastavenia.js';
import {pripravZoznam} from './projekt/zakazky.js';
import {predcitaj} from './predcitanie.js';

const koren = document.getElementById('appka'); zacniVzhlad(); napoveda();
let ja = null, ohlasenie = null, prva = true, uprac = null, spatZNastaveni = '#/', zoznam = null;      // zoznam projektov pripravený počas načítavania (pre Správcu)      // uprac = {zrus, ohlasenie?} aktuálnej obrazovky
const pracovisko = () => { predcitaj(); return import('./zakazka/zakazka.js'); };      // pracovné prostredie (s 3D knižnicou) – načíta sa, až keď je kto prihlásený; jeho súbory si prehliadač vypýta všetky naraz

async function spusti(N0) {
  if (!mamRelaciu()) return prihlasenie(koren, spusti);
  // obrazovka načítavania: overenie prihlásenia → pracovné prostredie → až potom sa ukáže
  const N = N0 || nacitanie(koren); N.krok(0.3, 'Overujem prihlásenie');      // po prihlásení pokračuje tá istá obrazovka (bez preblikutia)
  const overenie = volaj('/jadro/ja'), P = pracovisko().catch(() => {});      // súbory prostredia sa sťahujú, kým server overuje prihlásenie (chybu ukáže až otvorenie)
  try { ja = await overenie; } catch (e) { zabudniRelaciu(); return prihlasenie(koren, spusti); }
  if (ja.zmenaHesla) return zmenaHesla(koren, spusti);
  N.krok(0.4, 'Pripravujem pracovné prostredie'); await P;
  zoznam = CISLO.test(trasa()) || trasa() === '/nastavenia' ? null : await pripravZoznam((podiel, text) => N.krok(podiel, text));      // Správca sa otvorí hotový
  await N.koniec();
  prva = true; obsah = null; cesta();
  clearInterval(ohlasenie); if (ja.rola === 'spravca') ohlasenie = setInterval(obnovOhlasenie, 60000);
}
const koniec = () => { odideZObrazovky(); zrusRam(); ja = null; clearInterval(ohlasenie); prihlasenie(koren, spusti); };
priOdhlaseni(koniec);
async function odhlas() { try { await volaj('/jadro/odhlasit', {}); } catch (e) { /* aj tak zabudnúť */ } zabudniRelaciu(); history.replaceState(null, '', location.pathname); koniec(); }
function odideZObrazovky() { if (uprac) { uprac.zrus(); uprac = null; } }

let obsah = null, R = null;      // R = {H (horná lišta), kresli()} rámu nastavení
const zrusRam = () => { if (R) R.H.zrus(); R = null; obsah = null; };
// rám nastavení: tá istá horná lišta ako v pracovnom prostredí – znak LN s ponukou, vpravo meno, vzhľad a koliesko (vráti späť)
function ram() {
  zrusRam(); let kresli = () => {}; const V = {naZmenu(f) { kresli = f; f(); }, najdi: () => [], horna: () => ({menu: [['Načítať najnovšiu verziu', () => location.reload()], ['Odhlásiť sa', odhlas]], prikaz: false, vlavo: [], text: ja.meno, vpravo: [{k: 'vzhlad', n: 'Tmavý / svetlý', klik: prepniVzhlad}, {k: 'nastavenia', n: 'Zavrieť nastavenia', on: true, pocet: ja.caka, klik: () => { location.hash = spatZNastaveni; }}]})};
  R = {H: horna(V), kresli: () => kresli()}; obsah = h('div', {trieda: 'ram-obsah'}); vymen(koren, h('div', {trieda: 'ram'}, R.H.prvok, obsah));
}
// ohlásenie pre správcu: počet zariadení, ktoré čakajú na schválenie (číslo na koliesku – v ráme aj v lište)
function ukazOhlasenie(n) { ja.caka = n; if (uprac && uprac.ohlasenie) uprac.ohlasenie(n); if (R) R.kresli(); }
async function obnovOhlasenie() { try { const j = await volaj('/jadro/ja'); ukazOhlasenie(j.caka); } catch (e) { /* pri 401 sa odhlási samo */ } }

const CISLO = /^\/zakazka\/([0-9A-Za-z]{2,20})$/;
const trasa = () => location.hash.replace(/^#/, '') || '/';
function cesta() {
  if (!ja) return; if (ja.rola === 'spravca' && !prva) obnovOhlasenie(); prva = false;      /* pri štarte je stav čerstvý z /jadro/ja – netreba ho pýtať dvakrát */
  odideZObrazovky();
  const c = trasa(), zk = CISLO.exec(c); if (c !== '/nastavenia') spatZNastaveni = '#' + c;
  if (c === '/nastavenia' && ja.rola === 'spravca') {
    if (!obsah || !obsah.isConnected) ram();
    uprac = nastavenia(obsah, {ja, priZmene: obnovOhlasenie, naZavri: () => { location.hash = spatZNastaveni; }}); return;
  }
  if (!zk && c !== '/') { history.replaceState(null, '', '#/'); spatZNastaveni = '#/'; }
  otvorPracovisko(zk ? zk[1].toUpperCase() : null, location.hash || '#/');
}
async function otvorPracovisko(cislo, h0) {
  let m; try { m = await pracovisko(); } catch (e) { return; }
  if (!ja || (location.hash || '#/') !== h0) return;      // medzitým odišiel inam
  zrusRam();
  uprac = m.zakazka(koren, {cislo, spravca: ja.rola === 'spravca', caka: ja.caka, zoznam: cislo ? null : zoznam, naOdhlasenie: odhlas}); zoznam = null;
}
addEventListener('hashchange', () => cesta());
document.addEventListener('visibilitychange', () => { if (!document.hidden && ja && ja.rola === 'spravca') obnovOhlasenie(); });      /* návrat k appke = hneď aktuálne ohlásenie */
spusti();
