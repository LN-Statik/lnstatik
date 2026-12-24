// Obrazovka zákazky: horná lišta + pracovná plocha (2D / 3D) + dolná lišta + ľavý a pravý panel.
// Spája časti (každá je vlastník svojej): plocha (scena), stav projektu (stav), čo sa ukazuje (zobrazenie), model na ploche (model3d), kreslenie.
// Projekt LNStatik (.lns) sa dá kresliť a ukladá sa sám po každej zmene. Bez otvoreného projektu sa hneď otvorí Správca projektu a nedá sa zavrieť
// (21. 12. používateľ: „vždy si musím buď vybrať projekt, alebo si vytvoriť nový“).
import {h, vymen} from '../spolocne/ui.js';
import {lista, PANELY} from './lista.js';
import {panel} from './panel.js';
import {spravca as spravcaOkno} from './spravca.js';
import {scena} from './scena.js';
import {prikazovePole} from './prikaz.js';
import {strazca} from './strazca.js';
import {strechaZaStenou} from './strechaZaStenou.js';
import {dolnaLista} from './dolna.js';
import {otvor, uloz, povolUkladanie} from '../projekt/ulozisko.js';
import {stav} from '../model/stav.js';
import {zobrazenie} from './zobrazenie.js';
import {model3d} from './model3d.js';
import {kreslenie} from './kreslenie.js';
import {lavyPanel} from './lavy.js';
import {pravyPanel} from './pravy.js';
import {projektKarta} from './projektKarta.js';
import {skladKarta} from './sklad.js';
import {stavSpojov} from '../spoje/stav.js';
import {ponukaSpojov} from '../spoje/ponuka.js';
import {pasPonuky} from './pasPonuky.js';
import {spojeKarta} from '../spoje/okno.js';
import {rez} from '../rez/rez.js';
import {nadvaznostKrovu} from './krovSoStrechou.js';
import {diagnostika} from './diagnostika.js';

const priestorVykresov = () => import('../vykresy/vykresy.js'), POKOJ_VYKRESOV = 1500;      // načíta sa v pokoji po otvorení projektu (ms), aby prepnutie na výkres nečakalo
const PK = 'lns_pohlad', MK = 'lns_mriezka', ULOZ_PO = 400;      // pohľad a mriežku si pamätá karta; uloženie 0,4 s po poslednej zmene

export function zakazka(koren, {cislo, spravca, caka, zoznam = null, naOdhlasenie}) {      // zoznam = projekty pripravené počas načítavania
  const plocha = h('div', {trieda: 'zp'});
  let pohlad = sessionStorage.getItem(PK) === '2d' ? '2d' : '3d', P = null;      // P = otvorený projekt {S, Z, m3, K, subor}
  const L = lista({cislo, spravca, naOdhlasenie, naPohlad: k => nastav(k), naPanel: k => otvorPanel(otvoreny && otvoreny.k === k ? null : k), naSpravcu: () => otvorPanel('spravca'),
    naSpat: () => spat(), naDopredu: () => dopredu()});
  L.historia({spat: false, dopredu: false});
  vymen(koren, h('div', {trieda: 'zk-obr'}, L.prvok, plocha));
  const SC = scena(plocha);
  let D = null;
  const dolna = (o = {}) => { const nova = dolnaLista(Object.assign({naMriezku: on => mriezka(on), naCelyPohlad: () => SC.domov(P ? P.m3.obal() : null), naUkaz: ids => { P.K.vyber(ids); SC.domov(P.m3.obal(ids)); }}, o)); if (D) { D.zrus(); D.prvok.replaceWith(nova.prvok); } else plocha.append(nova.prvok); D = nova; mriezka(sessionStorage.getItem(MK) !== '0'); };
  function mriezka(on) { try { sessionStorage.setItem(MK, on ? '1' : '0'); } catch (e) { /* nič */ } D.mriezka(on); SC.mriezka(on); }
  dolna();
  SC.naDvojklikKolieska(() => SC.domov(P ? P.m3.obal() : null));      // dvojklik kolieskom = celý pohľad (ako tlačidlo v lište)
  let R = null;      // otvorený rez väzby (vlastný priestor cez plochu) alebo úprava steny v 3D – otvorí ich dvojklik, zavrie prepnutie na 2D / 3D
  let VY = null, chceVykresy = sessionStorage.getItem(PK) === 'vykres';      // otvorené výkresy (tiež priestor cez plochu); chceVykresy = otvoria sa hneď po načítaní projektu
  let DT = null; const zavriDetail = () => { if (DT) { const x = DT; DT = null; x.zavri(); } };      // okno detailu rohu alebo styku (nad plochou alebo nad rezom)
  const zavriRez = () => {      // zavrie priestor cez plochu – rez alebo výkresy
    zavriDetail();
    if (VY) { const x = VY; VY = null; x.zavri(); L.pohlad(pohlad); }
    if (R) { const x = R; R = null; x.zavri(); L.pohlad(pohlad); }
  };
  function otvorVykresy() {
    if (!P) { chceVykresy = true; return; } if (VY) return; otvorPanel(null); P.K.nastroj('vyber'); if (P.K.vybrane().length) P.K.vyber([]); P.D.krok('pohlad', {k: 'vykres'}); try { sessionStorage.setItem(PK, 'vykres'); } catch (e) { /* nič */ }
    const caka = VY = {zavri() {}}; L.pohlad('vykres');      // kým nie je pripravený, vidno to, čo bolo otvorené (aj rez), a dá sa prepnúť inam
    priestorVykresov().then(({vykresy}) => { if (VY !== caka) return; if (R) { const x = R; R = null; x.zavri(); L.pohlad('vykres'); } VY = vykresy(plocha, {stav: P.S, spoje: P.SP, smer3d: SC.smerPohladu, naRez: id => P.naRez(id), subor: P.subor, kreslenie: P.K, krok: P.D.krok}); })
      .catch(() => { if (VY === caka) { VY = null; L.pohlad(pohlad); veta('Výkresy sa nepodarilo otvoriť – obnov stránku.'); } });
  }
  function nastav(k) { if (k === 'vykres') return otvorVykresy(); zavriRez(); pohlad = k; if (P) P.D.krok('pohlad', {k}); try { sessionStorage.setItem(PK, k); } catch (e) { /* nič */ } L.pohlad(k); SC.pohlad(k); if (P) P.Z.nastav(st => { st.pohlad = k; }); }
  nastav(pohlad); L.ohlasenie(caka);
  // jedno okno naraz (panel alebo Správca projektu); znova klik na ten istý panel ho zavrie
  let otvoreny = null;
  function otvorPanel(k, skladba = null) {      // skladba = karta Projekt hneď na úprave tejto skladby
    if (otvoreny && otvoreny.k === 'spravca' && !P && k !== 'spravca') return;      // bez projektu ostáva Správca otvorený
    if (otvoreny) { otvoreny.p.zavri(); otvoreny = null; }
    if (k === 'spravca') { otvoreny = {k, p: spravcaOkno(plocha, {projekt: P && {S: P.S, subor: P.subor}, jeSpravca: spravca, pripravene: zoznam, naZavri: () => otvorPanel(null)})}; zoznam = null; }      // pripravený zoznam len pri prvom otvorení
    else if (k) { const karta = !P ? null : k === 'projekt' ? projektKarta({stav: P.S, skladba}) : k === 'sklad' ? skladKarta({stav: P.S, spoje: P.SP}) : k === 'spoje' ? spojeKarta({stav: P.S, spoje: P.SP, naUkaz: ukazSpoje, naBez: () => { P.LP.spoje(); P.SP.nastav({bez: true}); otvorPanel(null); }}) : null, p = panel(plocha, {kluc: k, nazov: PANELY.flat().find(x => x[0] === k)[1], hlava: !karta, telo: karta && karta.prvok, naZavri: () => otvorPanel(null)});
      otvoreny = {k, p: {zavri() { if (karta) karta.zrus(); p.zavri(); }}}; }
    L.panel(k); L.spravca(k === 'spravca');
  }
  // spoje z okna na ploche: zatvorí okno (aj výkres), prepne na ich podlažie a vyberie ich
  function ukazSpoje(ids) { const p = P.S.p.model.prvky.find(q => q.id === ids[0]); if (!p) return; otvorPanel(null); zavriRez(); P.LP.spoje(); const U = P.Z.urovne().filter(u => u.pd === p.pd && u.druh !== 'zaklady'); if (U.length) P.Z.nastav(st => { st.uroven = (U.find(u => u.druh === 'strecha') || U[0]).id; }); P.K.nastroj('vyber'); P.K.vyber(ids); }
  const veta = (t, tlacidlo) => { const e = h('p', {trieda: 'zp-chyba', role: 'alert'}, t, tlacidlo || null); plocha.append(e); return e; };

  // uloženie: len po zmene, 0,4 s po poslednej; ak prehliadač ešte nedovolil zápis, ukáže sa tlačidlo na povolenie
  let casovac = 0, rad = Promise.resolve(), vyzva = null;
  const ulozTeraz = () => { clearTimeout(casovac); casovac = 0; rad = rad.then(async () => {
    const v = await uloz(P.subor, P.S.p);
    if (v === 'povolenie' && !vyzva) vyzva = veta('Ukladanie do súboru projektu treba povoliť.', h('button', {trieda: 'tl tl-hl', type: 'button', onclick: async () => { if (await povolUkladanie(P.subor)) { vyzva.remove(); vyzva = null; ulozTeraz(); } }}, 'Povoliť ukladanie'));
  }).catch(() => { veta('Projekt sa nepodarilo uložiť – skontroluj priečinok projektu.'); }); };

  // krok späť: počas kreslenia (na ploche aj na výkrese) vráti posledný bod, inak poslednú zmenu; dopredu rozkreslené zahodí
  const priestor = () => VY && VY.spat ? VY : P.K, spat = () => { if (P && !priestor().spat()) P.S.spat(); }, dopredu = () => { if (P) { priestor().prerus(); P.S.dopredu(); } };
  const klavesy = ev => {      // Ctrl + Z / Ctrl + Y (aj Ctrl + Shift + Z)
    if (!P || !(ev.ctrlKey || ev.metaKey) || (ev.target.closest && ev.target.closest('input, select, textarea'))) return;
    const k = ev.key.toLowerCase(); if (k === 'z' && !ev.shiftKey) { ev.preventDefault(); spat(); } else if (k === 'y' || (k === 'z' && ev.shiftKey)) { ev.preventDefault(); dopredu(); }
  };
  document.addEventListener('keydown', klavesy);
  const skryta = () => { if (document.hidden && casovac) ulozTeraz(); };      // karta ide do pozadia – uložiť hneď
  document.addEventListener('visibilitychange', skryta);

  // súbor projektu (.lns) sa číta po zobrazení plochy
  (cislo ? otvor(cislo) : Promise.resolve(null)).then(o => {
    if (!plocha.isConnected) return;
    if (!o) return otvorPanel('spravca');      // bez projektu (alebo zákazka bez súboru .lns) – vybrať alebo vytvoriť projekt
    const S = stav(o.projekt, nadvaznostKrovu(n => K.zaniklo(n))), Z = zobrazenie(S), SP = stavSpojov({stav: S, zobrazenie: Z}); Z.st.pohlad = pohlad;      // stav spojov pred plochou: po zmene modelu má byť hotový skôr, než sa plocha prekreslí
    const m3 = model3d(SC, S, Z, SP), tip = h('div', {trieda: 'zp-tip', hidden: true});
    const naDetail = o => { zavriDetail(); const caka = DT = {zavri() {}}; import('../detail/detail.js').then(({detail}) => { if (DT !== caka) return; DT = detail(plocha, {stav: S, ...o, naZavri: zavriDetail}); P.D.krok('detail', {druh: o.druh}); }).catch(() => { if (DT === caka) DT = null; }); };
    const naRez = id => { otvorPanel(null); zavriRez(); K.vyber([]); R = rez(plocha, {stav: S, id, moznosti: K.moznosti, naZnacku: z => L.rez(z), naDetail, naZavri: zavriRez}); if (R) { P.D.krok('rez', {id}); L.pohlad(null); } };
    const pas = pasPonuky(plocha), K = kreslenie({scena: SC, stav: S, zobrazenie: Z, m3, tip, plocha, naRez, spoje: SP});
    P = {S, Z, m3, K, SP, subor: o.subor, D: diagnostika({cislo: o.projekt.cislo, stav: S, kreslenie: K, zobrazenie: Z, pohlad: () => VY ? 'vykres' : pohlad})};
    P.naRez = naRez;
    P.LP = lavyPanel({stav: S, zobrazenie: Z, kreslenie: K, spoje: SP});
    plocha.append(tip, P.LP.prvok, pravyPanel({stav: S, kreslenie: K, zobrazenie: Z, spoje: SP, naRez, naDetail, naSkladbu: id => otvorPanel('projekt', id)}).prvok);
    dolna({kreslenie: K, stav: S, zobrazenie: Z}); P.PR = prikazovePole({plocha, kreslenie: K}); P.SK = strazca({S, K}); P.SS = strechaZaStenou({S, K}); P.pas = pas; P.PS = ponukaSpojov({pas, stav: S, kreslenie: K, spoje: SP});
    S.naZmenu(() => { L.historia(S.mozno()); clearTimeout(casovac); casovac = setTimeout(ulozTeraz, ULOZ_PO); });
    L.projekt(o.projekt); document.title = o.projekt.cislo + ' – LNStatik';
    if (o.projekt.model.prvky.length) SC.domov(m3.obal());
    if (chceVykresy) otvorVykresy(); setTimeout(() => (window.requestIdleCallback || (f => f()))(() => SP.pripravene().then(priestorVykresov).then(M => { if (plocha.isConnected && !VY) M.vPokoji(S, SP); }).catch(() => {})), POKOJ_VYKRESOV);
  }).catch(e => { if (plocha.isConnected) { veta(e.message || 'Súbor projektu sa nedá otvoriť.'); otvorPanel('spravca'); } });

  return {zrus() { if (casovac) ulozTeraz(); if (D) D.zrus(); document.removeEventListener('keydown', klavesy); document.removeEventListener('visibilitychange', skryta); otvorPanel(null); zavriRez(); if (P) { P.D.zrus(); P.LP.zrus(); P.SK.zrus(); P.SS.zrus(); P.PR.zrus(); P.PS.zrus(); P.K.zrus(); P.pas.zrus(); P.m3.zrus(); P.SP.zavri(); } L.zrus(); SC.zrus(); document.title = 'LNStatik'; }, ohlasenie: L.ohlasenie};      // upratanie pri odchode; neuložená zmena sa uloží hneď
}
