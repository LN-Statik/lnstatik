// Ľavý panel reportu – jediné miesto s nastaveniami (26. 12. používateľ: „na ľavej strane nechaj tie listy.. na pravej strane ten panel daj preč.. nech si viem otvoriť výkres 1 a tam budú pre ten daný výkres nastavenia“).
//   Všetky listy pod sebou; klik na list ho ukáže a otvorí pod ním jeho nastavenia, ďalší klik ich zbalí. Poradie sa mení ťahaním riadku. Čo je na liste vybraté alebo čím sa kreslí, má nastavenia v tom istom paneli, šípka v hlavičke vráti listy.
//   Hlavička má + a zbalenie na tých istých miestach ako malá karta (obal/karta.js), na ktorú sa panel zbalí; vpravo krok späť a dopredu, úplne dole vždy PDF.
// Vlastník: tento súbor; zvonka listy(A, {spat(), dopredu(), novy, zbal (údaje dvoch tlačidiel hlavičky)}) → {prvok, zrus()} (obal/panely.js).
import {h, vymen} from '../spolocne/ui.js';
import {hlavicka} from '../obal/karta.js';
import {znak} from '../obal/ikony.js';
import {tl} from '../obal/sleduj.js';
import {text, tlacidlo} from './riadky.js';
import {nastavenia} from './nastavenia.js';
import {ulozPdf} from './uloz.js';

const POHNUTE = 5;      // px
let otvoreny = null;      // list, ktorého nastavenia sú otvorené – platí, kým je appka otvorená
export function listy(A, {spat, dopredu, novy, zbal}) {
  let tah = null, rezim = '', horeListov = 0, bolVyber = '', drzi = false, caka = false; const hlava = h('h2', {trieda: 'vk-hlava'}), telo = h('div', {trieda: 'rp lp-telo'}), pata = h('div', {trieda: 'rp-dvojica vk-pata'}), prvok = h('div', {trieda: 'lp vk-panel'}, hlava, telo, pata), N = nastavenia(A, () => kresli());
  const pridaj = f => { f(); otvoreny = A.l().id; kresli(); }, klikRiadku = id => { if (A.l().id === id) { otvoreny = otvoreny === id ? null : id; kresli(); } else { otvoreny = id; A.prepni(id); } };
  function chyt(ev, id) {      // riadok sa pri ťahaní prekladá, preto myš drží panel
    if (ev.button) return; const r = ev.currentTarget, y0 = ev.clientY, KONIEC = ['pointerup', 'pointercancel'], riadky = () => [...telo.querySelectorAll('[data-list-riadok]')]; tah = {id, pohlo: false};
    const pohyb = e => { if (!tah.pohlo) { if (Math.abs(e.clientY - y0) < POHNUTE) return; tah.pohlo = true; telo.setPointerCapture(ev.pointerId); r.classList.add('taha'); } const L = riadky().filter(x => x !== r), za = L.filter(x => { const q = x.getBoundingClientRect(); return e.clientY > q.top + q.height / 2; }).length; if (riadky().indexOf(r) !== za) telo.insertBefore(r, L[za] || null); tah.kam = za; };
    const hore = () => { document.removeEventListener('pointermove', pohyb, true); KONIEC.forEach(t => document.removeEventListener(t, hore, true)); const t = tah; tah = null; r.classList.remove('taha'); if (t.pohlo && t.kam != null && t.kam !== A.V().listy.findIndex(l => l.id === id)) A.akcie.presunList(id, t.kam); else if (t.pohlo) kresli(); else klikRiadku(id); };
    document.addEventListener('pointermove', pohyb, true); KONIEC.forEach(t => document.addEventListener(t, hore, true));
  }
  const nastaveniaListu = l => h('div', {trieda: 'vk-list-udaje'}, text('Označenie', l.oz, 'napr. ST01', t => A.akcie.oznacenieListu(l.id, t)), text('Názov', l.n, '', t => t && A.akcie.nazovListu(l.id, t), {'data-list-nazov': ''}), N.listu(), h('div', {trieda: 'rp-dvojica'}, tlacidlo('Kopírovať list', () => pridaj(() => A.akcie.kopiaListu(l.id)), {'data-list-kopia': ''}), A.V().listy.length > 1 ? tlacidlo('Zmazať', () => A.akcie.zmazList(l.id), {'data-list-zmaz': ''}, true) : null));
  const riadky = () => A.V().listy.flatMap((l, i) => { const on = l.id === A.l().id, otv = on && otvoreny === l.id; return [h('button', {type: 'button', trieda: 'rad', 'data-list-riadok': l.id, title: 'klik = otvoriť a nastaviť; ťahaním sa mení poradie', 'aria-current': on ? 'true' : null, 'aria-expanded': String(otv), onpointerdown: ev => chyt(ev, l.id), onkeydown: ev => { if (ev.key === 'Enter') klikRiadku(l.id); }}, h('i', {}, l.oz || String(i + 1)), h('span', {}, l.n), znak('sipka', 14)), otv ? nastaveniaListu(l) : null]; });
  function kresli() {
    if (drzi) { caka = true; return; } const O = N.vybrate(), teraz = O ? A.nastroj() + ' ' + A.vybrate().join() : 'listy ' + A.l().id, pise = telo.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox'; if (tah || pise && teraz === rezim) return;      // nerušiť ťahanie a písanie
    const vyber = A.vybrate().join(); if (vyber !== bolVyber && vyber === 'peciatka') otvoreny = A.l().id; bolVyber = vyber; if (rezim.startsWith('listy')) horeListov = telo.scrollTop;      // pečiatka sa nastavuje pri liste
    const m = A.S.mozno(), nazov = O ? [...O[0].childNodes] : [h('b', {}, 'Listy')];
    vymen(hlava, O ? hlavicka({n: 'Späť na listy (Esc)', data: {'data-na-listy': ''}, klik: () => A.nastroj() === 'vyber' ? A.vyber([]) : A.zapni('vyber')}, zbal, znak('vlavo', 16)) : hlavicka({...novy, klik: () => pridaj(novy.klik)}, zbal), h('span', {}, nazov), tl({n: 'Späť (Ctrl + Z)', vyp: !m.spat, data: {'data-spat': ''}}, spat, null, znak('spat', 18)), tl({n: 'Dopredu (Ctrl + Y)', vyp: !m.dopredu, data: {'data-dopredu': ''}}, dopredu, null, znak('dopredu', 18)));
    telo.classList.toggle('vk-listy', !O); vymen(telo, O ? O.slice(1) : riadky()); if (teraz !== rezim) telo.scrollTop = O ? 0 : horeListov; rezim = teraz;
    const n = A.V().listy.length; vymen(pata, tlacidlo(n > 1 ? 'PDF listu' : 'Uložiť PDF', () => ulozPdf(A, [A.l()]), {'data-pdf': 'list'}), n > 1 ? tlacidlo('PDF všetkých', () => ulozPdf(A, A.V().listy), {'data-pdf': 'vsetky'}) : null);
  }
  // kým je v paneli stlačené tlačidlo, neprekreslí sa: zápis poľa, z ktorého sa kliklo preč, by inak vymenil tlačidlo pod kurzorom a klik by sa stratil
  const stlac = () => { drzi = true; }, pusti = () => { if (!drzi) return; drzi = false; if (caka) { caka = false; setTimeout(kresli); } }, PUSTENIE = ['pointerup', 'pointercancel']; prvok.addEventListener('pointerdown', stlac, true); PUSTENIE.forEach(t => document.addEventListener(t, pusti, true));
  const odhlas = A.naZmenu(kresli); kresli(); return {prvok, zrus() { odhlas(); PUSTENIE.forEach(t => document.removeEventListener(t, pusti, true)); }};
}
