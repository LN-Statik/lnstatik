// Obrazovka zákazky: pracovná plocha (2D / 3D) a okolo nej obal – horná lišta, podlažia, kruh s nástrojmi, spodná lišta, pravý okraj a panely (obal/obal.js).
// Spája časti (každá je vlastník svojej): plocha (scena), stav projektu (stav), čo sa ukazuje (zobrazenie), model na ploche (model3d), kreslenie, čo je zvolené (volba) a obsah panelov.
// Projekt LNStatik (.lns) sa dá kresliť a ukladá sa sám po každej zmene. Bez otvoreného projektu sa hneď otvorí Správca projektu a nedá sa zavrieť
// (21. 12. používateľ: „vždy si musím buď vybrať projekt, alebo si vytvoriť nový“).
import {h, vymen} from '../spolocne/ui.js';
import {obal} from '../obal/obal.js';
import {volba} from './volba.js';
import {panel} from './panel.js';
import {spravca as spravcaOkno} from './spravca.js';
import {scena} from './scena.js';
import {strazca} from './strazca.js';
import {strechaZaStenou} from './strechaZaStenou.js';
import {otvor, uloz, povolUkladanie} from '../projekt/ulozisko.js';
import {stav} from '../model/stav.js';
import {zobrazenie} from './zobrazenie.js';
import {model3d} from './model3d.js';
import {kreslenie} from './kreslenie.js';
import {stavbaPanel} from './stavbaPanel.js';
import {pravyPanel} from './pravy.js';
import {kontrolaPanel} from './kontrolaPanel.js';
import {domov} from './domov.js';
import {oznamenia} from './oznamenia.js';
import {prehlad} from './prehlad.js';
import {poznamky} from './poznamky.js';
import {projektKarta} from './projektKarta.js';
import {skladKarta} from './sklad.js';
import {stavSpojov} from '../spoje/stav.js';
import {ponukaSpojov} from '../spoje/ponuka.js';
import {zoznamSpojov} from '../spoje/zoznam.js';
import {pasPonuky} from './pasPonuky.js';
import {spojeKarta} from '../spoje/okno.js';
import {rez} from '../rez/rez.js';
import {nadvaznostKrovu} from './krovSoStrechou.js';
import {diagnostika} from './diagnostika.js';
import {vzhlad, prepniVzhlad, naVzhlad} from '../spolocne/vzhlad.js';

const priestorVykresov = () => import('../vykresy/vykresy.js'), POKOJ_VYKRESOV = 1500;      // načíta sa v pokoji po otvorení projektu (ms), aby prepnutie na výkres nečakalo
const PK = 'lns_pohlad', MK = 'lns_mriezka', ULOZ_PO = 400, KLIK_PX = 5;      // pohľad a mriežku si pamätá karta; uloženie 0,4 s po poslednej zmene; px: klik na plochu, nie otáčanie
const pamat = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { /* nič */ } return null; };

export function zakazka(koren, {cislo, spravca, caka, zoznam = null, naOdhlasenie}) {      // zoznam = projekty pripravené počas načítavania
  const plocha = h('div', {trieda: 'zp'}); let pohlad = pamat(PK) === '2d' ? '2d' : '3d', P = null, SB = null;      // P = otvorený projekt {S, Z, m3, K, SP, prvok, D (diagnostika), subor}, SB = panel stavby
  const celyDom = () => SC.domov(P ? P.m3.obal() : null), mriezka = on => { pamat(MK, on ? '1' : '0'); SC.mriezka(on); };
  // ── obsah panelov okolo plochy
  const okna = {
    domov: {n: 'Domov', daj: () => domov({projekt: () => P && P.S.p, naSpravcu: k => otvorOkno('spravca', k), naZadanie: () => otvorOkno('zadanie'), naSkladby: () => otvorOkno('zadanie', 'skladby'), naSpoje: () => otvorOkno('spoje')})},
    oznamenia: {n: 'Oznámenia', daj: () => oznamenia({S: P && P.S, caka: () => caka, naZariadenia: () => { location.hash = '#/nastavenia'; }, naKontrolu: () => { V.otvor('vlavo', null); V.otvor('vpravo', 'kontrola'); }})},
    prehlad: {n: 'Prehľad', daj: () => prehlad(P)}, spravy: {n: 'Poznámky', daj: () => poznamky(P)},
    podlazia: {n: 'Podlažia, prvky a hladiny', daj: () => SB.daj()}, spoje: {n: 'Spoje', daj: () => zoznamSpojov({stav: P.S, zobrazenie: P.Z, kreslenie: P.K, spoje: P.SP})}, listy: {n: 'Listy', daj: () => VY.listy()},
    kontrola: {n: 'Kontrola', daj: () => kontrolaPanel({S: P.S, Z: P.Z, naUkaz: ids => { if (VY || R) nastav('plocha'); P.K.vyber(ids); SC.domov(P.m3.obal(ids)); }})}, sklad: {n: 'Sklad', daj: () => skladKarta({stav: P.S, spoje: P.SP})}};
  const V = volba({menu: [['Načítať najnovšiu verziu', () => location.reload()], ['Odhlásiť sa', naOdhlasenie]], spravca, okna, naPohlad: k => nastav(k), naMriezku: mriezka, naVzhlad: prepniVzhlad, naCely: celyDom, naSpat: () => spat(), naDopredu: () => dopredu()}), O = obal(V);
  vymen(koren, h('div', {trieda: 'zk-obr'}, O.hore, plocha)); const SC = scena(plocha), platno = plocha.querySelector('canvas'); plocha.append(...O.okolo);
  { const on = pamat(MK) !== '0'; SC.mriezka(on); V.mriezka(on); } V.cakanie(caka); SC.vzhlad(vzhlad()); const odhlasVzhlad = naVzhlad(k => { SC.vzhlad(k); if (P) P.m3.vzhlad(); });
  SC.naDvojklikKolieska(celyDom);      // dvojklik kolieskom = celý dom (ako ikona vpravo)

  // ── rez, report a okno detailu: vlastné priestory cez plochu, obal okolo nich ostáva
  let R = null, VY = null, chceVykresy = pamat(PK) === 'vykres', DT = null;      // chceVykresy = report sa otvorí hneď po načítaní projektu
  const zavriDetail = () => { if (DT) { const x = DT; DT = null; x.zavri(); V.priestor(R ? R.V : null); } };
  const zavriPriestor = () => { zavriDetail(); if (V.otvorene('vlavo') === 'listy') V.otvor('vlavo', null); for (const x of [VY, R]) if (x) x.zavri(); VY = R = null; V.priestor(null); V.nastavPohlad(pohlad); };
  function otvorVykresy() {
    if (!P) { chceVykresy = true; return; } if (VY) return; otvorOkno(null); P.K.nastroj('vyber'); if (P.K.vybrane().length) P.K.vyber([]); P.D.krok('pohlad', {k: 'vykres'}); pamat(PK, 'vykres');
    const cakam = VY = {zavri() {}}; V.nastavPohlad('vykres');      // kým nie je pripravený, vidno to, čo bolo otvorené (aj rez), a dá sa prepnúť inam
    priestorVykresov().then(({vykresy}) => { if (VY !== cakam) return; if (R) { R.zavri(); R = null; } VY = vykresy(plocha, {stav: P.S, spoje: P.SP, smer3d: SC.smerPohladu, naRez: id => P.naRez(id), subor: P.subor, kreslenie: P.K, krok: P.D.krok, naZmenu: V.zmena, naListy: () => V.otvor('vlavo', V.otvorene('vlavo') === 'listy' ? null : 'listy'), jeListy: () => V.otvorene('vlavo') === 'listy'}); V.priestor(VY.V); V.nastavPohlad('vykres'); })
      .catch(() => { if (VY === cakam) { VY = null; V.nastavPohlad(pohlad); veta('Report sa nepodarilo otvoriť – obnov stránku.'); } });
  }
  function nastav(k) { if (k === 'vykres') return otvorVykresy(); if (VY || R) zavriPriestor(); if (k !== 'plocha') pohlad = k; if (P) P.D.krok('pohlad', {k: pohlad}); pamat(PK, pohlad); SC.pohlad(pohlad); V.nastavPohlad(pohlad); if (P) P.Z.nastav(st => { st.pohlad = pohlad; }); }
  nastav(pohlad);

  // ── okná nad plochou (vždy najviac jedno): správca projektu, zadanie stavby, výpis spojov; to isté znova okno zavrie
  let otvorene = null;      // {k, p}
  const zatvor = () => otvorOkno(null);
  function otvorOkno(k, karta) {
    if (otvorene && otvorene.k === 'spravca' && !P && k !== 'spravca') return;      // bez projektu ostáva Správca otvorený
    if (otvorene) { otvorene.p.zavri(); otvorene = null; } if (k && V.otvorene('vlavo') === 'domov') V.otvor('vlavo', null);
    if (k === 'spravca') { otvorene = {k, p: spravcaOkno(plocha, {projekt: P && {S: P.S, subor: P.subor}, jeSpravca: spravca, pripravene: zoznam, naZavri: zatvor, ...(karta ? {karta} : {})})}; zoznam = null; }      // pripravený zoznam len pri prvom otvorení
    else if (k && P) { const o = k === 'zadanie' ? projektKarta({stav: P.S, skladba: karta}) : spojeKarta({stav: P.S, spoje: P.SP, naUkaz: ukazSpoje, naBez: () => { V.spoje(); P.SP.nastav({bez: true}); zatvor(); }}), p = panel(plocha, {kluc: k, nazov: k === 'zadanie' ? 'Zadanie stavby' : 'Spoje', hlava: false, telo: o.prvok, naZavri: zatvor}); otvorene = {k, p: {zavri() { o.zrus(); p.zavri(); }}}; }
  }
  // spoje z okna na ploche: zatvorí okno (aj report), prepne na ich podlažie a vyberie ich
  function ukazSpoje(ids) { const p = P.S.p.model.prvky.find(q => q.id === ids[0]); if (!p) return; zatvor(); if (VY || R) nastav('plocha'); V.spoje(); const U = P.Z.urovne().filter(u => u.pd === p.pd && u.druh !== 'zaklady'); if (U.length) P.Z.nastav(st => { st.uroven = (U.find(u => u.druh === 'strecha') || U[0]).id; }); P.K.nastroj('vyber'); P.K.vyber(ids); }
  const veta = (t, tlacidlo) => { const e = h('p', {trieda: 'zp-chyba', role: 'alert'}, t, tlacidlo || null); plocha.append(e); return e; };

  // uloženie: len po zmene, 0,4 s po poslednej; ak prehliadač ešte nedovolil zápis, ukáže sa tlačidlo na povolenie
  let casovac = 0, rad = Promise.resolve(), vyzva = null;
  const ulozTeraz = () => { clearTimeout(casovac); casovac = 0; rad = rad.then(async () => {
    const v = await uloz(P.subor, P.S.p);
    if (v === 'povolenie' && !vyzva) vyzva = veta('Ukladanie do súboru projektu treba povoliť.', h('button', {trieda: 'tl tl-hl', type: 'button', onclick: async () => { if (await povolUkladanie(P.subor)) { vyzva.remove(); vyzva = null; ulozTeraz(); } }}, 'Povoliť ukladanie'));
  }).catch(() => { veta('Projekt sa nepodarilo uložiť – skontroluj priečinok projektu.'); }); };

  // krok späť: počas kreslenia (na ploche aj na výkrese) vráti posledný bod, inak poslednú zmenu; dopredu rozkreslené zahodí
  const priestor = () => VY && VY.spat ? VY : P.K, spat = () => { if (P && !priestor().spat()) P.S.spat(); }, dopredu = () => { if (P) { priestor().prerus(); P.S.dopredu(); } };
  const klavesy = ev => {      // Ctrl + Z / Ctrl + Y (aj Ctrl + Shift + Z) · Page Up a Page Down = o podlažie vyššie a nižšie
    if (!P || (ev.target.closest && ev.target.closest('input, select, textarea'))) return;
    if (ev.ctrlKey || ev.metaKey) { const k = ev.key.toLowerCase(); if (k === 'z' && !ev.shiftKey) { ev.preventDefault(); spat(); } else if (k === 'y' || (k === 'z' && ev.shiftKey)) { ev.preventDefault(); dopredu(); } return; }
    if (ev.altKey || !P.K.naPlochu(ev)) return; const kam = {PageUp: -1, PageDown: 1}[ev.key]; if (kam) { ev.preventDefault(); const U = P.Z.urovne(), u = U[U.findIndex(x => x.id === P.Z.uroven().id) + kam]; if (u) P.Z.nastav(st => { st.uroven = u.id; st.skryteU.delete(u.id); }); }
  };
  document.addEventListener('keydown', klavesy);
  // písmeno začne príkaz (23. 12. používateľ: „rýchle kreslenie prvkov“); skratka nástroja (V, C, Z, O) má prednosť
  const pismeno = ev => { if (!P || ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey || !/^\p{L}$/u.test(ev.key) || !P.K.naPlochu(ev) || !P.K.volny()) return; ev.preventDefault(); O.prikaz(ev.key); };
  // Esc patrí najprv kresleniu, výberu a ponuke spojov; keď nie je čo zrušiť, zavrie otvorený panel
  const esc = ev => { if (ev.key !== 'Escape' || R || VY || DT || otvorene || document.querySelector('.ok') || (ev.target.closest && ev.target.closest('input, select, textarea')) || P && (P.K.aktivny() !== 'vyber' || !P.K.volny() || P.K.vybrane().length)) return; if (V.zavriJeden()) ev.stopImmediatePropagation(); };
  // klik na plochu (nie otáčanie) zavrie Domov, Oznámenia, Prehľad a Poznámky
  let dole = null; platno.addEventListener('pointerdown', ev => { dole = [ev.clientX, ev.clientY]; }, true); platno.addEventListener('pointerup', ev => { if (dole && Math.hypot(ev.clientX - dole[0], ev.clientY - dole[1]) < KLIK_PX) V.klikNaPlochu(); dole = null; }, true);
  const skryta = () => { if (document.hidden && casovac) ulozTeraz(); };      // karta ide do pozadia – uložiť hneď
  document.addEventListener('visibilitychange', skryta);

  // súbor projektu (.lns) sa číta po zobrazení plochy
  (cislo ? otvor(cislo) : Promise.resolve(null)).then(o => {
    if (!plocha.isConnected) return;
    if (!o) return otvorOkno('spravca');      // bez projektu (alebo zákazka bez súboru .lns) – vybrať alebo vytvoriť projekt
    const S = stav(o.projekt, nadvaznostKrovu(n => K.zaniklo(n))), Z = zobrazenie(S), SP = stavSpojov({stav: S, zobrazenie: Z}); Z.st.pohlad = pohlad;      // stav spojov pred plochou: po zmene modelu má byť hotový skôr, než sa plocha prekreslí
    const m3 = model3d(SC, S, Z, SP), tip = h('div', {trieda: 'zp-tip', hidden: true});
    const naDetail = o => { zavriDetail(); const cakam = DT = {zavri() {}}; import('../detail/detail.js').then(({detail}) => { if (DT !== cakam) return; DT = detail(plocha, {stav: S, ...o, naZavri: zavriDetail, naZmenu: V.zmena}); V.priestor(DT.V); P.D.krok('detail', {druh: o.druh}); }).catch(() => { if (DT === cakam) DT = null; }); };
    const naRez = id => { zatvor(); if (VY || R) zavriPriestor(); K.vyber([]); R = rez(plocha, {stav: S, id, moznosti: K.moznosti, kreslenie: K, naDetail, naZavri: () => nastav('plocha'), naZmenu: V.zmena}); if (R) { P.D.krok('rez', {id}); V.priestor(R.V); V.nastavPohlad(null); } };
    const pas = pasPonuky(plocha), K = kreslenie({scena: SC, stav: S, zobrazenie: Z, m3, tip, plocha, naRez, spoje: SP});
    P = {S, Z, m3, K, SP, subor: o.subor, D: diagnostika({cislo: o.projekt.cislo, stav: S, kreslenie: K, zobrazenie: Z, pohlad: () => VY ? 'vykres' : pohlad})};
    P.naRez = naRez; SB = stavbaPanel({stav: S, zobrazenie: Z, kreslenie: K}); okna.podlazia.ukaz = SB.ukaz;
    P.prvok = pravyPanel({stav: S, kreslenie: K, zobrazenie: Z, spoje: SP, naRez, naDetail, naSkladbu: id => otvorOkno('zadanie', id)}); V.pripoj(P);
    plocha.append(tip); P.SK = strazca({S, K}); P.SS = strechaZaStenou({S, K}); P.pas = pas; P.PS = ponukaSpojov({pas, stav: S, kreslenie: K, spoje: SP});
    S.naZmenu(() => { clearTimeout(casovac); casovac = setTimeout(ulozTeraz, ULOZ_PO); });
    document.title = o.projekt.cislo + ' – LNStatik';
    if (o.projekt.model.prvky.length) SC.domov(m3.obal());
    if (chceVykresy) otvorVykresy(); setTimeout(() => (window.requestIdleCallback || (f => f()))(() => SP.pripravene().then(priestorVykresov).then(M => { if (plocha.isConnected && !VY) M.vPokoji(S, SP); }).catch(() => {})), POKOJ_VYKRESOV);
  }).catch(e => { if (plocha.isConnected) { veta(e.message || 'Súbor projektu sa nedá otvoriť.'); otvorOkno('spravca'); } })
    .then(() => { if (plocha.isConnected) { document.addEventListener('keydown', pismeno); document.addEventListener('keydown', esc, true); } });      // až po kreslení a ponuke spojov: čo si klávesu vezme skôr, má prednosť

  return {zrus() { if (casovac) ulozTeraz(); document.removeEventListener('keydown', klavesy); document.removeEventListener('keydown', pismeno); document.removeEventListener('keydown', esc, true); document.removeEventListener('visibilitychange', skryta); odhlasVzhlad(); zatvor(); V.otvor('vlavo', null); V.otvor('vpravo', null); if (VY || R) zavriPriestor(); if (P) { P.D.zrus(); P.SK.zrus(); P.SS.zrus(); P.PS.zrus(); P.K.zrus(); P.pas.zrus(); P.m3.zrus(); P.SP.zavri(); } O.zrus(); SC.zrus(); document.title = 'LNStatik'; }, ohlasenie(n) { caka = n; V.cakanie(n); }};      // upratanie pri odchode; neuložená zmena sa uloží hneď
}
