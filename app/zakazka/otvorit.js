// Správca projektu – karty Otvoriť (projekty .lns), Import (zákazky bez .lns → vytvorí .lns) a Umiestnenia (priečinky v PC). Spoločný stav priečinkov a zoznamu.
// Vlastník: tento súbor; zvonka otvorit() → {karta (Otvoriť), importKarta, umiestnenia, ciel() (kam ide nový projekt), zoznam(), hladaj(k)}.
import {h, vymen, ikona} from '../spolocne/ui.js';
import {vieVyberat, vyber, zabudni, pristup} from '../spolocne/priecinok.js';
import {KLUCE, priecinky, zakazky, zoServera} from '../projekt/zakazky.js';
import {importuj} from '../projekt/ulozisko.js';

export function otvorit({naZmenu, pripravene = null}) {      // pripravene = {U, L, S, cerstve} z obrazovky načítavania
  let U = {projekty: {P: null, stav: null}, lns: {P: null, stav: null}}, L = [], S = new Map();
  const umiest = h('div', {trieda: 'zk-um-telo'}), pod = h('p', {trieda: 'sp-pod'});
  // zoznam s hľadaním: Otvoriť = projekty so súborom .lns, Import = zákazky bez neho (tlačidlo Importovať)
  const zoznamKarta = (lenProjekty) => { const zoz = h('div', {trieda: 'zk-zoznam'}), chyba = h('p', {trieda: 'pr-chyba', role: 'alert'});
    const q = h('input', {type: 'search', placeholder: 'hľadať – číslo, názov, klient, miesto', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Hľadať', oninput: () => kresli()});
    q.addEventListener('keydown', ev => ev.stopPropagation());
    return {q, zoz, chyba, lenProjekty, prvok: h('div', {trieda: 'sp-otv'}, h('label', {trieda: 'zk-hladaj'}, ikona('hladat', 18), q), lenProjekty ? pod : null, chyba, zoz)}; };
  const K = {otvorit: zoznamKarta(true), import: zoznamKarta(false)};

  function kresliZoznam(k) {
    const info = t => vymen(k.zoz, h('p', {trieda: 'zk-nn'}, t)), ok = KLUCE.some(([kk]) => U[kk].stav === 'granted');
    if (!vieVyberat()) return info('V tomto prehliadači sa priečinok s projektmi vybrať nedá – otvor appku v inom prehliadači na počítači.');
    if (!ok) { const caka = KLUCE.map(([kk]) => U[kk]).find(u => u.P && u.stav !== 'granted');
      return info(caka ? (caka.stav === 'chyba' ? 'Priečinok sa nedá prečítať – vyber ho znova v Umiestneniach.' : `Povoľ prístup k priečinku „${caka.P.name}“ v Umiestneniach.`) : 'Vyber priečinok s projektmi v Umiestneniach.'); }
    const q = k.q.value.trim().toLowerCase(), R = L.filter(p => !!p.subor === k.lenProjekty).map(p => Object.assign({}, S.get(p.cislo) || {}, p));
    const V = q ? R.filter(p => [p.cislo, p.nazov, p.klient, p.miesto, p.cesta].join(' ').toLowerCase().includes(q)) : R;
    if (!V.length) return info(R.length ? 'Nič nenájdené.' : k.lenProjekty ? 'Zatiaľ žiadne projekty – vytvor nový alebo importuj zákazku.' : 'Žiadne zákazky na import (priečinky s číslom, napr. 26ZK157).');
    const popis = p => [h('b', {}, p.cislo), h('span', {}, p.nazov || '—'), h('small', {}, [p.klient, p.miesto].filter(Boolean).join(' · ') || p.cesta || '')];
    vymen(k.zoz, V.slice(0, 300).map(p => k.lenProjekty
      ? h('button', {trieda: 'zk-r', type: 'button', title: (p.cesta ? p.cesta + ' / ' : '') + p.priecinok, onclick: () => { location.hash = '#/zakazka/' + encodeURIComponent(p.cislo); }}, ...popis(p))
      : h('div', {trieda: 'zk-r zk-imp', title: (p.cesta ? p.cesta + ' / ' : '') + p.priecinok}, ...popis(p), h('button', {trieda: 'tl', type: 'button', 'data-import': p.cislo, onclick: ev => importujZakazku(p, ev.currentTarget)}, 'Importovať'))));
  }
  async function importujZakazku(p, tl) {
    tl.disabled = true; K.import.chyba.textContent = '';
    try { await importuj({lns: U.lns.stav === 'granted' ? U.lns.P : null, koren: U.projekty.P}, p, p); location.hash = '#/zakazka/' + encodeURIComponent(p.cislo); }
    catch (e) { K.import.chyba.textContent = e.message || 'Import sa nepodaril.'; tl.disabled = false; }
  }
  function kresli() {
    const ok = KLUCE.map(([k]) => U[k]).filter(u => u.stav === 'granted').map(u => '„' + u.P.name + '“');
    pod.textContent = ok.length ? 'Z ' + (ok.length > 1 ? 'priečinkov ' + ok.join(' a ') : 'priečinka ' + ok[0]) + ' na tomto počítači.' : '';
    kresliZoznam(K.otvorit); kresliZoznam(K.import);
  }
  function riadky() {
    vymen(umiest, KLUCE.map(([k, nazov]) => { const {P, stav} = U[k];
      const t = !P ? (k === 'lns' ? 'ako Projekty' : 'nenastavené') : stav === 'granted' ? P.name : stav === 'chyba' ? P.name + ' · nedá sa prečítať' : P.name + ' · treba potvrdiť prístup';
      return h('div', {trieda: 'zk-umr', 'data-umiestnenie': k}, h('span', {trieda: 'zk-umi'}, ikona('priecinok', 20)), h('span', {trieda: 'zk-umt'}, h('b', {}, nazov), h('small', {}, t)),
        P && stav !== 'granted' ? h('button', {type: 'button', onclick: () => povol(k)}, 'Povoliť') : null,
        vieVyberat() ? h('button', {type: 'button', onclick: () => zmen(k)}, P ? 'Zmeniť' : 'Vybrať priečinok') : null,
        P ? h('button', {trieda: 'zk-umx', type: 'button', title: 'zrušiť', 'aria-label': 'zrušiť', onclick: () => zrus(k)}, '×') : null); }));
  }
  const info = t => [K.otvorit, K.import].forEach(k => vymen(k.zoz, h('p', {trieda: 'zk-nn'}, t)));
  async function obnov() { info('Načítavam priečinok…'); L = await zakazky(U); riadky(); kresli(); naZmenu(); }
  async function zmen(k) { try { const P = await vyber(k); U[k] = {P, stav: await pristup(P)}; await obnov(); } catch (e) { if (e && e.name !== 'AbortError') info('Priečinok sa nepodarilo vybrať.'); } }
  async function povol(k) { U[k].stav = await pristup(U[k].P, true); await obnov(); }
  async function zrus(k) { await zabudni(k); U[k] = {P: null, stav: null}; await obnov(); }

  if (pripravene) { ({U, L, S} = pripravene); pripravene.cerstve.then(m => { if (m) { S = m; kresli(); } }); riadky(); kresli(); }
  else { const server = zoServera(); S = server.pamat; server.cerstve.then(m => { if (m) { S = m; kresli(); } }); riadky(); info('Načítavam priečinok…'); priecinky().then(u => { U = u; return obnov(); }); }
  return {
    karta: K.otvorit.prvok, importKarta: K.import.prvok,
    umiestnenia: h('div', {trieda: 'sp-um'}, umiest),
    ciel: () => (U.lns.stav === 'granted' && U.lns.P) || (U.projekty.stav === 'granted' && U.projekty.P) || null,      // nový projekt: priečinok .lns, inak Projekty
    zoznam: () => L,
    hladaj: k => (K[k] || {}).q,      // pole hľadania karty (na zameranie)
  };
}
