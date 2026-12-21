// Výber zákazky – vzhľad ako v starej appke (karta „Otvoriť zákazku“, hľadanie, riadky číslo | názov + doplnok, „Umiestnenia na tomto počítači“).
// Zoznam = podpriečinky dvoch priečinkov v tomto PC: Projekty (zákazky, podklady z Pamiru) a Projekty LNStatik (.lns; kým nie je zvolený, platí Projekty).
// Klient a miesto sa doplnia zo servera podľa čísla. Klik otvorí zákazku (#/zakazka/<číslo>). Nový projekt = priečinok „číslo názov“ so súborom .lns.
// Dve časti: nacitajProjekty() pripraví údaje (počas obrazovky načítavania), projekty() ich ukáže – obrazovka sa objaví až hotová.
import {h, vymen, ikona} from '../spolocne/ui.js';
import {volaj} from '../jadro/api.js';
import {vieVyberat, ulozeny, vyber, zabudni, pristup, projektyZPriecinka, zluc} from '../spolocne/priecinok.js';
import {okno} from '../spolocne/okno.js';
import {vytvor} from '../projekt/ulozisko.js';

const SK = 'lns_pj';   // údaje zo servera na túto kartu
const zPamate = () => { try { return new Map((JSON.parse(sessionStorage.getItem(SK) || '[]')).map(p => [p.cislo, p])); } catch (e) { return new Map(); } };
const ZE_SERVERA_MAX = 4000;   // najdlhšie čakanie na údaje zo servera; potom sa zoznam ukáže a doplní sa, keď prídu
const KLUCE = [['projekty', 'Projekty'], ['lns', 'Projekty LNStatik (.lns)']];

// priečinky a ich prístup: {projekty: {P, stav}, lns: {P, stav}}; stav 'granted' | 'prompt' | 'denied' | 'chyba' | null (nezvolený)
async function priecinky() { const U = {}; for (const [k] of KLUCE) { const P = await ulozeny(k); U[k] = {P, stav: P ? await pristup(P) : null}; } return U; }
async function zakazky(U) {
  const L = []; for (const [k] of KLUCE) { const u = U[k]; if (u.stav !== 'granted') continue; try { L.push(await projektyZPriecinka(u.P)); } catch (e) { u.stav = 'chyba'; } }
  return zluc(...L);
}

// údaje pre obrazovku; priebeh(podiel, text) hlási kroky obrazovke načítavania
export async function nacitajProjekty(priebeh = () => {}) {
  const server = volaj('/projekty').then(j => { try { sessionStorage.setItem(SK, JSON.stringify(j.projekty)); } catch (e) { /* nič */ } return new Map(j.projekty.map(p => [p.cislo, p])); }).catch(() => null);
  const d = {U: null, L: null, S: zPamate(), server};
  if (vieVyberat()) { d.U = await priecinky(); priebeh(0.75, 'Čítam priečinok projektov'); d.L = await zakazky(d.U); }
  priebeh(0.95, 'Načítavam údaje zo servera');
  const S = await Promise.race([server, new Promise(r => setTimeout(() => r(null), ZE_SERVERA_MAX))]); if (S) d.S = S;
  return d;
}

export function projekty(koren, d) {
  const zoznam = h('div', {trieda: 'zk-zoznam'}), umiest = h('div', {trieda: 'zk-um-telo'});
  const hladaj = h('input', {type: 'search', placeholder: 'hľadať – číslo, názov, klient, miesto', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Hľadať'});
  const det = h('details', {trieda: 'zk-um'}, h('summary', {}, 'Umiestnenia na tomto počítači'), umiest);
  const pod = h('p', {});
  const novy = h('button', {trieda: 'tl tl-hl zk-novy', type: 'button', hidden: true, onclick: () => novyProjekt()}, ikona('plus', 16), 'Nový projekt');
  vymen(koren, h('section', {trieda: 'zk'}, h('div', {trieda: 'zk-hl'}, h('div', {}, h('h1', {}, 'Otvoriť zákazku'), pod), novy),
    h('label', {trieda: 'zk-hladaj'}, ikona('hladat', 18), hladaj), zoznam, det));

  let {U, L, S} = d;
  d.server.then(m => { if (m && koren.isConnected) { S = m; if (L && L.length) kresli(); } });      // ak server odpovedal až po zobrazení, doplní sa

  const info = t => vymen(zoznam, h('p', {trieda: 'zk-nn'}, t));
  function kresli() {
    const q = hladaj.value.trim().toLowerCase(), R = L.map(p => Object.assign({}, S.get(p.cislo) || {}, p));
    const V = q ? R.filter(p => [p.cislo, p.nazov, p.klient, p.miesto, p.cesta].join(' ').toLowerCase().includes(q)) : R;
    if (!V.length) return info(L.length ? 'Nič nenájdené.' : 'V priečinku sa nenašli zákazky (priečinky s číslom, napr. 26ZK157).');
    vymen(zoznam, V.slice(0, 300).map(p => h('button', {trieda: 'zk-r', type: 'button', disabled: !p.cislo, title: p.cesta ? p.cesta + ' / ' + p.priecinok : p.priecinok, onclick: () => { location.hash = '#/zakazka/' + encodeURIComponent(p.cislo); }},
      h('b', {}, p.cislo || '—'), h('span', {}, p.nazov || '—', p.subor ? h('i', {trieda: 'zk-lns', title: 'projekt LNStatik'}, 'LNS') : null), h('small', {}, [p.klient, p.miesto].filter(Boolean).join(' · ') || p.cesta || ''))));
  }

  // riadky umiestnení (ako v starej appke): ikona, názov + priečinok, Povoliť / Zmeniť / Vybrať priečinok, ×
  function riadky() {
    vymen(umiest, KLUCE.map(([k, nazov]) => { const {P, stav} = U[k];
      const t = !P ? (k === 'lns' ? 'ako Projekty' : 'nenastavené') : stav === 'granted' ? P.name : stav === 'chyba' ? P.name + ' · nedá sa prečítať' : P.name + ' · treba potvrdiť prístup';
      return h('div', {trieda: 'zk-umr', 'data-umiestnenie': k}, h('span', {trieda: 'zk-umi'}, ikona('priecinok', 20)), h('span', {trieda: 'zk-umt'}, h('b', {}, nazov), h('small', {}, t)),
        P && stav !== 'granted' ? h('button', {type: 'button', onclick: () => povol(k)}, 'Povoliť') : null,
        h('button', {type: 'button', onclick: () => zmen(k)}, P ? 'Zmeniť' : 'Vybrať priečinok'),
        P ? h('button', {trieda: 'zk-umx', type: 'button', title: 'zrušiť', 'aria-label': 'zrušiť', onclick: () => zrus(k)}, '×') : null); }));
  }
  const ciel = () => (U.lns.stav === 'granted' && U.lns.P) || (U.projekty.stav === 'granted' && U.projekty.P) || null;      // kam ide nový projekt
  function ukaz() {
    riadky(); const ok = KLUCE.map(([k]) => U[k]).filter(u => u.stav === 'granted').map(u => '„' + u.P.name + '“');
    novy.hidden = !ciel(); pod.textContent = ok.length ? 'Z ' + (ok.length > 1 ? 'priečinkov ' + ok.join(' a ') : 'priečinka ' + ok[0]) + ' na tomto počítači.' : 'Vyhľadaj podľa čísla, názvu, klienta alebo miesta.';
    if (!vieVyberat()) return info('V tomto prehliadači sa priečinok s projektmi vybrať nedá – otvor appku v inom prehliadači na počítači.');
    if (ok.length) { kresli(); hladaj.focus(); return; }
    det.open = true;
    const caka = KLUCE.map(([k]) => U[k]).find(u => u.P && u.stav !== 'granted');
    if (caka) return info(caka.stav === 'chyba' ? 'Priečinok sa nedá prečítať – vyber ho znova v Umiestneniach.' : `Povoľ prístup k priečinku „${caka.P.name}“ (prehliadač sa pýta pri každom otvorení).`);
    info('Vyber priečinok s projektmi v Umiestneniach na tomto počítači.');
  }
  async function obnov() { info('Načítavam priečinok…'); L = await zakazky(U); ukaz(); }
  // nový projekt: číslo zadá používateľ (automatické číslovanie príde v nastaveniach)
  function novyProjekt() {
    const pole = (meno, nazov, attr = {}) => { const i = h('input', Object.assign({name: meno, autocomplete: 'off', spellcheck: 'false', 'aria-label': nazov}, attr)); return [i, h('label', {trieda: 'pr-pole'}, h('span', {}, nazov), i)]; };
    const [c, cL] = pole('cislo', 'Číslo', {placeholder: 'napr. 26ZK168', autocapitalize: 'characters'}), [n, nL] = pole('nazov', 'Názov'), [k, kL] = pole('klient', 'Klient'), [m, mL] = pole('miesto', 'Miesto');
    okno({nadpis: 'Nový projekt', popis: 'Uloží sa do priečinka „' + ciel().name + '“.', polia: [cL, nL, kL, mL], tlacidlo: 'Vytvoriť', naOdoslanie: async () => {
      const p = await vytvor(ciel(), L, {cislo: c.value, nazov: n.value, klient: k.value, miesto: m.value}); location.hash = '#/zakazka/' + encodeURIComponent(p.cislo); }});
  }
  async function zmen(k) { try { const P = await vyber(k); U[k] = {P, stav: await pristup(P)}; await obnov(); } catch (e) { if (e && e.name !== 'AbortError') info('Priečinok sa nepodarilo vybrať.'); } }
  async function povol(k) { U[k].stav = await pristup(U[k].P, true); await obnov(); }
  async function zrus(k) { await zabudni(k); U[k] = {P: null, stav: null}; await obnov(); }

  hladaj.addEventListener('input', () => { if (L && L.length) kresli(); });
  if (!U) U = {projekty: {P: null, stav: null}, lns: {P: null, stav: null}}; if (!L) L = [];
  ukaz();
}
