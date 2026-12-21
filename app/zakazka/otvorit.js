// Správca projektu – karty Otvoriť (zákazky a projekty s hľadaním) a Umiestnenia (priečinky v tomto PC). Spoločný stav priečinkov a zoznamu.
// Vlastník: tento súbor; zvonka otvorit() → {karta Otvoriť (prvok), umiestnenia (prvok), ciel() (kam ide nový projekt), zoznam() (pre kontrolu čísla)}.
import {h, vymen, ikona} from '../spolocne/ui.js';
import {vieVyberat, vyber, zabudni, pristup} from '../spolocne/priecinok.js';
import {KLUCE, priecinky, zakazky, zoServera} from '../projekt/zakazky.js';

export function otvorit({naZmenu, pripravene = null}) {      // pripravene = {U, L, S, cerstve} z obrazovky načítavania
  let U = {projekty: {P: null, stav: null}, lns: {P: null, stav: null}}, L = [], S = new Map();
  const zoznam = h('div', {trieda: 'zk-zoznam'}), umiest = h('div', {trieda: 'zk-um-telo'}), pod = h('p', {trieda: 'sp-pod'});
  const hladaj = h('input', {type: 'search', placeholder: 'hľadať – číslo, názov, klient, miesto', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Hľadať', oninput: () => kresli()});
  hladaj.addEventListener('keydown', ev => ev.stopPropagation());
  const info = t => vymen(zoznam, h('p', {trieda: 'zk-nn'}, t));

  function kresli() {
    const ok = KLUCE.map(([k]) => U[k]).filter(u => u.stav === 'granted').map(u => '„' + u.P.name + '“');
    pod.textContent = ok.length ? 'Z ' + (ok.length > 1 ? 'priečinkov ' + ok.join(' a ') : 'priečinka ' + ok[0]) + ' na tomto počítači.' : '';
    if (!vieVyberat()) return info('V tomto prehliadači sa priečinok s projektmi vybrať nedá – otvor appku v inom prehliadači na počítači.');
    if (!ok.length) { const caka = KLUCE.map(([k]) => U[k]).find(u => u.P && u.stav !== 'granted');
      return info(caka ? (caka.stav === 'chyba' ? 'Priečinok sa nedá prečítať – vyber ho znova v Umiestneniach.' : `Povoľ prístup k priečinku „${caka.P.name}“ v Umiestneniach.`) : 'Vyber priečinok s projektmi v Umiestneniach.'); }
    const q = hladaj.value.trim().toLowerCase(), R = L.map(p => Object.assign({}, S.get(p.cislo) || {}, p));
    const V = q ? R.filter(p => [p.cislo, p.nazov, p.klient, p.miesto, p.cesta].join(' ').toLowerCase().includes(q)) : R;
    if (!V.length) return info(L.length ? 'Nič nenájdené.' : 'V priečinku sa nenašli zákazky (priečinky s číslom, napr. 26ZK157).');
    vymen(zoznam, V.slice(0, 300).map(p => h('button', {trieda: 'zk-r', type: 'button', disabled: !p.subor, title: p.subor ? (p.cesta ? p.cesta + ' / ' : '') + p.priecinok : 'Zákazka bez súboru projektu – prevod pripravujeme', onclick: () => { location.hash = '#/zakazka/' + encodeURIComponent(p.cislo); }},
      h('b', {}, p.cislo), h('span', {}, p.nazov || '—', p.subor ? h('i', {trieda: 'zk-lns', title: 'projekt LNStatik'}, 'LNS') : null), h('small', {}, [p.klient, p.miesto].filter(Boolean).join(' · ') || p.cesta || ''))));
  }
  function riadky() {
    vymen(umiest, KLUCE.map(([k, nazov]) => { const {P, stav} = U[k];
      const t = !P ? (k === 'lns' ? 'ako Projekty' : 'nenastavené') : stav === 'granted' ? P.name : stav === 'chyba' ? P.name + ' · nedá sa prečítať' : P.name + ' · treba potvrdiť prístup';
      return h('div', {trieda: 'zk-umr', 'data-umiestnenie': k}, h('span', {trieda: 'zk-umi'}, ikona('priecinok', 20)), h('span', {trieda: 'zk-umt'}, h('b', {}, nazov), h('small', {}, t)),
        P && stav !== 'granted' ? h('button', {type: 'button', onclick: () => povol(k)}, 'Povoliť') : null,
        vieVyberat() ? h('button', {type: 'button', onclick: () => zmen(k)}, P ? 'Zmeniť' : 'Vybrať priečinok') : null,
        P ? h('button', {trieda: 'zk-umx', type: 'button', title: 'zrušiť', 'aria-label': 'zrušiť', onclick: () => zrus(k)}, '×') : null); }));
  }
  async function obnov() { info('Načítavam priečinok…'); L = await zakazky(U); riadky(); kresli(); naZmenu(); }
  async function zmen(k) { try { const P = await vyber(k); U[k] = {P, stav: await pristup(P)}; await obnov(); } catch (e) { if (e && e.name !== 'AbortError') info('Priečinok sa nepodarilo vybrať.'); } }
  async function povol(k) { U[k].stav = await pristup(U[k].P, true); await obnov(); }
  async function zrus(k) { await zabudni(k); U[k] = {P: null, stav: null}; await obnov(); }

  if (pripravene) { ({U, L, S} = pripravene); pripravene.cerstve.then(m => { if (m) { S = m; kresli(); } }); riadky(); kresli(); }
  else { const server = zoServera(); S = server.pamat; server.cerstve.then(m => { if (m) { S = m; kresli(); } }); riadky(); info('Načítavam priečinok…'); priecinky().then(u => { U = u; return obnov(); }); }
  return {
    karta: h('div', {trieda: 'sp-otv'}, h('label', {trieda: 'zk-hladaj'}, ikona('hladat', 18), hladaj), pod, zoznam),
    umiestnenia: h('div', {trieda: 'sp-um'}, umiest),
    ciel: () => (U.lns.stav === 'granted' && U.lns.P) || (U.projekty.stav === 'granted' && U.projekty.P) || null,      // nový projekt: priečinok .lns, inak Projekty
    zoznam: () => L,
    hladaj,
  };
}
