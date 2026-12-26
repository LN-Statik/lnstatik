// Čo ukáže obal, kým je otvorený report (obal/obal.js, zakazka/volba.js): vľavo na celú výšku listy s nastaveniami (listy.js) alebo len malá karta, na pravom okraji namiesto ikon stĺpec, čo vložiť z modelu, dole to isté kreslenie a úpravy ako na ploche na tých istých miestach. Kruh ani pravý panel tu nie sú (26. 12. používateľ: „na pravej strane ten panel daj preč“, „tieto ikony nahraď tým vložiť“).
//   V lište nástroja sa vyberá typ čiary, šrafy, kóty a tvar detailu ako na ploche; ostatné nastavenia sú vľavo.
// Vlastník: tento súbor; zvonka lista(A, {plocha, spat(), dopredu()}) → {V, zrus()}.
import {pomocky} from '../zakazka/pomocky.js';
import {ciaraSvg, srafaSvg} from '../zakazka/vzorkovnik.js';
import {KOTY} from '../zakazka/nastroje.js';
import {panelPrvku, ulozPanelPrvku} from '../spolocne/skratky.js';
import {SKUPINY_CIAR} from '../model/typyCiar.js';
import {SKUPINY_SRAF} from '../model/srafy.js';
import {menoListu} from '../model/vykresy/udaje.js';
import {NASTROJE} from './kresli.js';
import {UPRAVY} from './upravyListu.js';
import {ponuky} from './ponuky.js';
import {listy} from './listy.js';

const VLOZ = [['podorys', 'vkPodorys', 'Pôdorys', 'podlažie zhora alebo v reze'], ['prvok', 'vkPrvok', 'Prvok', 'väzník, väzba, väznica, stĺp… z boku'], ['d3', 'vk3d', '3D', 'rovnobežný pohľad na celý model'], ['detail', 'vkDetail', 'Detail', 'klikni stred v pohľade a potom veľkosť; Tab = kruh / obdĺžnik'], ['tabulka', 'vkTabulka', 'Tabuľka', 'výkaz reziva, zoznam prvkov alebo spoje']];
const TU = new Map([...NASTROJE, ...UPRAVY].map(([k, n, navod, kl]) => [k, {n, navod, kl}])), DETAIL = [['kruh', 'Kruh'], ['obdlznik', 'Obdĺžnik']], velke = t => t[0].toUpperCase() + t.slice(1);
export function lista(A, {plocha, spat, dopredu}) {
  const PO = ponuky(A, plocha), naposledy = new Map(), zapni = k => { PO.zavri(); A.zapni(A.nastroj() === k ? 'vyber' : k); };      // naposledy = druh, ktorý sa na mieste naposledy použil (Kóty)
  // miesto spodnej lišty → nástroj reportu
  const miesto = q => { const akt = A.nastroj(), on = q.nastroje.includes(akt); if (on) naposledy.set(q.k, akt); const k = on ? akt : naposledy.get(q.k) || q.nastroje[0], t = TU.get(k); return {k: q.k, ik: q.k, n: t.n + (t.kl ? ' (' + t.kl + ')' : '') + ' – ' + t.navod, on, klik: () => zapni(k), data: {'data-vk-nastroj': k}}; };
  const zoSkupin = (skupiny, akt, daj, obrazok) => skupiny.map(([n, L]) => ({n, on: L.some(q => q[0] === akt), klik: () => daj(L[0][0]), druhy: L.map(([k, nazov]) => ({k, n: velke(nazov), kratko: nazov, on: k === akt, klik: () => daj(k), obrazok: () => obrazok(k)}))})), jedna = (L, akt, daj) => [{n: '', on: true, klik() {}, druhy: L.map(([k, kratko]) => ({k, n: TU.has(k) && TU.get(k).n || kratko, kratko, on: k === akt, klik: () => daj(k)}))}];
  function druhy(n) {
    const O = A.volby, nastav = (o, k) => v => { o[k] = v; A.ozvi(); };
    if (KOTY.some(q => q[0] === n)) return jedna(KOTY, n, k => { if (k !== n) A.zapni(k); }); if (n === 'detail') return jedna(DETAIL, O.detail, nastav(O, 'detail'));
    if (n === 'srafa') return zoSkupin(SKUPINY_SRAF, O.srafa.vzor, nastav(O.srafa, 'vzor'), k => srafaSvg(k, 32, 24)); return ['ciara', 'obdlznik', 'kruh', 'obluk'].includes(n) ? zoSkupin(SKUPINY_CIAR, O.styl.ciara, nastav(O.styl, 'ciara'), k => ciaraSvg(k, 32, 20)) : [];
  }
  const rozbalene = () => panelPrvku('listy'), zbal = on => { ulozPanelPrvku('listy', !on); A.ozvi(); A.doMiesta(); }, novy = {n: 'Nový list – formát a pečiatku prevezme z tohto', data: {'data-list-pridat': ''}, klik: () => A.akcie.novyList()};
  const V = {k: 'report', kruh: false, miesto, stlpec: () => null,
    vlavo: () => rozbalene() ? {k: 'listy', n: 'Listy', daj: () => listy(A, {spat, dopredu, novy, zbal: {n: 'Zbaliť listy', zap: true, data: {'data-rozbal': ''}, klik: () => zbal(true)}})} : null,
    karta: () => rozbalene() ? null : {n: 'Listy', pridaj: novy, rozbal: {n: 'Listy a nastavenia', on: false, klik: () => zbal(false)}, L: A.V().listy.map((l, i) => ({k: l.id, n: l.oz || i + 1 + ' ' + l.n, popis: menoListu(l), on: l.id === A.l().id, klik: () => { if (l.id !== A.l().id) A.prepni(l.id); }, dvojklik: () => zbal(false), data: {'data-list': l.id}}))},
    lista() { const n = A.nastroj(); if (n === 'vyber') return null; const t = TU.get(n), K = druhy(n); return {n: t.n, nadpis: K.length === 1 ? t.n : null, rada: K.length ? null : velke(t.navod), kroky: K, miera: null, drz: null}; },
    pomocky: () => A.nastroj() !== 'vyber' || A.vybrate().length ? pomocky(A.K) : null,
    okraj: () => [VLOZ.map(([k, ik, n, navod]) => ({k, ik, n: n + ' – ' + navod, kratko: n, on: (PO.akt() || A.nastroj()) === k, klik: () => { if (k === 'detail') return zapni(k); if (A.nastroj() !== 'vyber') A.zapni('vyber'); PO.otvor(k); }, data: {'data-vloz': k}}))]};
  return {V, zrus: () => PO.zavri()};
}
