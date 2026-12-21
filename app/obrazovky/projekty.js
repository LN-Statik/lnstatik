// Výber zákazky – vzhľad ako v starej appke (karta „Otvoriť zákazku“, hľadanie, riadky číslo | názov + doplnok, „Umiestnenia na tomto počítači“).
// Zoznam = podpriečinky priečinka s projektmi v tomto PC; klient a miesto sa doplnia zo servera podľa čísla. Klik otvorí zákazku (#/zakazka/<číslo>).
// Nový projekt = priečinok „číslo názov“ so súborom projektu (.lns); zákazky so súborom majú značku.
// Dve časti: nacitajProjekty() pripraví údaje (počas obrazovky načítavania), projekty() ich ukáže – obrazovka sa objaví až hotová.
import {h, vymen, ikona} from '../spolocne/ui.js';
import {volaj} from '../jadro/api.js';
import {vieVyberat, ulozeny, vyber, zabudni, pristup, projektyZPriecinka} from '../spolocne/priecinok.js';
import {okno} from '../spolocne/okno.js';
import {vytvor} from '../projekt/ulozisko.js';

const SK = 'lns_pj';   // údaje zo servera na túto kartu
const zPamate = () => { try { return new Map((JSON.parse(sessionStorage.getItem(SK) || '[]')).map(p => [p.cislo, p])); } catch (e) { return new Map(); } };
const ZE_SERVERA_MAX = 4000;   // najdlhšie čakanie na údaje zo servera; potom sa zoznam ukáže a doplní sa, keď prídu

// údaje pre obrazovku; priebeh(podiel, text) hlási kroky obrazovke načítavania
export async function nacitajProjekty(priebeh = () => {}) {
  const server = volaj('/projekty').then(j => { try { sessionStorage.setItem(SK, JSON.stringify(j.projekty)); } catch (e) { /* nič */ } return new Map(j.projekty.map(p => [p.cislo, p])); }).catch(() => null);
  const d = {P: null, stav: vieVyberat() ? 'ziadny' : 'nepodporuje', L: null, S: zPamate(), server};
  if (vieVyberat()) {
    d.P = await ulozeny();
    if (d.P) { d.stav = await pristup(d.P);
      if (d.stav === 'granted') { priebeh(0.75, 'Čítam priečinok projektov'); try { d.L = await projektyZPriecinka(d.P); } catch (e) { d.stav = 'chyba'; } } }
  }
  priebeh(0.95, 'Načítavam údaje zo servera');
  const S = await Promise.race([server, new Promise(r => setTimeout(() => r(null), ZE_SERVERA_MAX))]); if (S) d.S = S;
  return d;
}

export function projekty(koren, d) {
  const zoznam = h('div', {trieda: 'zk-zoznam'}), umiest = h('div', {trieda: 'zk-um-telo'});
  const hladaj = h('input', {type: 'search', placeholder: 'hľadať – číslo, názov, klient, miesto', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Hľadať'});
  const det = h('details', {trieda: 'zk-um'}, h('summary', {}, 'Umiestnenia na tomto počítači'), umiest);
  const pod = h('p', {}, 'Vyhľadaj podľa čísla, názvu, klienta alebo miesta.');
  const novy = h('button', {trieda: 'tl tl-hl zk-novy', type: 'button', hidden: true, onclick: () => novyProjekt()}, ikona('plus', 16), 'Nový projekt');
  vymen(koren, h('section', {trieda: 'zk'}, h('div', {trieda: 'zk-hl'}, h('div', {}, h('h1', {}, 'Otvoriť zákazku'), pod), novy),
    h('label', {trieda: 'zk-hladaj'}, ikona('hladat', 18), hladaj), zoznam, det));

  let {P, L, S} = d;
  d.server.then(m => { if (m && koren.isConnected) { S = m; if (L) kresli(); } });      // ak server odpovedal až po zobrazení, doplní sa

  const info = t => vymen(zoznam, h('p', {trieda: 'zk-nn'}, t));
  function kresli() {
    const q = hladaj.value.trim().toLowerCase(), R = L.map(p => Object.assign({}, S.get(p.cislo) || {}, p));
    const V = q ? R.filter(p => [p.cislo, p.nazov, p.klient, p.miesto, p.cesta].join(' ').toLowerCase().includes(q)) : R;
    if (!V.length) return info(L.length ? 'Nič nenájdené.' : 'V priečinku sa nenašli zákazky (priečinky s číslom, napr. 26ZK157).');
    vymen(zoznam, V.slice(0, 300).map(p => h('button', {trieda: 'zk-r', type: 'button', disabled: !p.cislo, title: p.cesta ? p.cesta + ' / ' + p.priecinok : p.priecinok, onclick: () => { location.hash = '#/zakazka/' + encodeURIComponent(p.cislo); }},
      h('b', {}, p.cislo || '—'), h('span', {}, p.nazov || '—', p.subor ? h('i', {trieda: 'zk-lns', title: 'projekt LNStatik'}, 'LNS') : null), h('small', {}, [p.klient, p.miesto].filter(Boolean).join(' · ') || p.cesta || ''))));
  }

  // riadok umiestnenia (ako v starej appke): ikona, Projekty + názov priečinka, Zmeniť / Vybrať priečinok, ×
  function riadok(stav) {
    const t = !P ? 'nenastavené' : stav === 'granted' ? P.name : P.name + ' · treba potvrdiť prístup';
    vymen(umiest, h('div', {trieda: 'zk-umr'}, h('span', {trieda: 'zk-umi'}, ikona('priecinok', 20)), h('span', {trieda: 'zk-umt'}, h('b', {}, 'Projekty'), h('small', {}, t)),
      P && stav !== 'granted' ? h('button', {type: 'button', onclick: povol}, 'Povoliť') : null,
      vieVyberat() ? h('button', {type: 'button', onclick: zmen}, P ? 'Zmeniť' : 'Vybrať priečinok') : null,
      P ? h('button', {trieda: 'zk-umx', type: 'button', title: 'zrušiť', 'aria-label': 'zrušiť', onclick: zrus}, '×') : null));
  }
  // nový projekt: číslo zadá používateľ (automatické číslovanie príde v nastaveniach)
  function novyProjekt() {
    const pole = (meno, nazov, attr = {}) => { const i = h('input', Object.assign({name: meno, autocomplete: 'off', spellcheck: 'false', 'aria-label': nazov}, attr)); return [i, h('label', {trieda: 'pr-pole'}, h('span', {}, nazov), i)]; };
    const [c, cL] = pole('cislo', 'Číslo', {placeholder: 'napr. 26ZK168', autocapitalize: 'characters'}), [n, nL] = pole('nazov', 'Názov'), [k, kL] = pole('klient', 'Klient'), [m, mL] = pole('miesto', 'Miesto');
    okno({nadpis: 'Nový projekt', polia: [cL, nL, kL, mL], tlacidlo: 'Vytvoriť', naOdoslanie: async () => {
      const p = await vytvor(P, L, {cislo: c.value, nazov: n.value, klient: k.value, miesto: m.value}); location.hash = '#/zakazka/' + encodeURIComponent(p.cislo); }});
  }
  const ukazZoznam = () => { pod.textContent = 'Z priečinka „' + P.name + '“ na tomto počítači.'; riadok('granted'); novy.hidden = false; kresli(); hladaj.focus(); };
  async function nacitaj() {
    pod.textContent = 'Z priečinka „' + P.name + '“ na tomto počítači.'; riadok('granted'); info('Načítavam priečinok…');
    try { L = await projektyZPriecinka(P); } catch (e) { L = null; return info('Priečinok sa nedá prečítať – vyber ho znova v Umiestneniach.'); }
    ukazZoznam();
  }
  async function zmen() { try { P = await vyber(); await nacitaj(); } catch (e) { if (e && e.name !== 'AbortError') info('Priečinok sa nepodarilo vybrať.'); } }
  async function povol() { if (await pristup(P, true) === 'granted') nacitaj(); }
  async function zrus() { await zabudni(); P = null; L = null; novy.hidden = true; pod.textContent = 'Vyhľadaj podľa čísla, názvu, klienta alebo miesta.'; riadok(); det.open = true; info('Vyber priečinok s projektmi v Umiestneniach na tomto počítači.'); }

  hladaj.addEventListener('input', () => { if (L) kresli(); });
  // stav pripravený pri načítaní
  if (d.stav === 'nepodporuje') { riadok(); return info('Priečinok s projektmi sa dá vybrať v Chrome alebo Edge na počítači.'); }
  if (d.stav === 'ziadny') { riadok(); det.open = true; return info('Vyber priečinok s projektmi v Umiestneniach na tomto počítači.'); }
  if (d.stav === 'granted' && L) return ukazZoznam();
  if (d.stav === 'chyba') { riadok('granted'); return info('Priečinok sa nedá prečítať – vyber ho znova v Umiestneniach.'); }
  riadok(d.stav); det.open = true; info(`Povoľ prístup k priečinku „${P.name}“ (prehliadač sa pýta pri každom otvorení).`);
}
