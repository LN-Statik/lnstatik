// Čo ukáže obal, kým je otvorený report (obal/obal.js, zakazka/volba.js): v stĺpci, čo vložiť z modelu, dole to isté kreslenie a úpravy ako na ploche na tých istých miestach (čo sa na list nedá, je stlmené), pod znakom LN listy a vpravo PDF a celý list.
//   V lište nástroja sa vyberá typ čiary, šrafy a kóty ako na ploche; ostatné nastavenia sú vpravo (bok.js).
// Vlastník: tento súbor; zvonka lista(A, {plocha, prvok (pravý panel), naListy(), jeListy()}) → {V, zrus()}.
import {pomocky} from '../zakazka/pomocky.js';
import {ciaraSvg, srafaSvg} from '../zakazka/vzorkovnik.js';
import {SKUPINY_CIAR} from '../model/typyCiar.js';
import {SKUPINY_SRAF} from '../model/srafy.js';
import {menoListu} from '../model/vykresy/udaje.js';
import {NASTROJE} from './kresli.js';
import {UPRAVY} from './upravyListu.js';
import {ponuky} from './ponuky.js';

const VLOZ = [['podorys', 'vkPodorys', 'Pôdorys', 'podlažie zhora alebo v reze'], ['prvok', 'vkPrvok', 'Prvok', 'väzník, väzba, väznica, stĺp… z boku'], ['d3', 'vk3d', '3D', 'rovnobežný pohľad na celý model'], ['detail', 'vkDetail', 'Detail', 'klikni stred v pohľade a potom veľkosť; Tab = kruh / obdĺžnik'], ['tabulka', 'vkTabulka', 'Tabuľka', 'výkaz reziva, zoznam prvkov alebo spoje']];
const VYBER = 'Výber – klik = pohľad, kóta, text…; ťahaním posunieš; dvojklik do pohľadu = posun obsahu; dvojklik na text = písať', TU = new Map([...NASTROJE, ...UPRAVY].map(([k, , n, navod, kl]) => [k, {n, navod, kl}])), KOTY = ['kota', 'vyska'], velke = t => t[0].toUpperCase() + t.slice(1);
export function lista(A, {plocha, prvok, naListy, jeListy}) {
  const PO = ponuky(A, plocha), zapni = k => { PO.zavri(); A.zapni(A.nastroj() === k ? 'vyber' : k); };
  // miesto spodnej lišty → nástroj reportu
  const miesto = q => { const k = q.nastroje.find(x => TU.has(x)), t = TU.get(k); return t ? {k: q.k, ik: q.k, n: t.n + (t.kl ? ' (' + t.kl + ')' : '') + ' – ' + t.navod, on: q.nastroje.includes(A.nastroj()), klik: () => zapni(q.nastroje.includes(A.nastroj()) ? A.nastroj() : k), data: {'data-vk-nastroj': k}} : null; };
  const zoSkupin = (skupiny, akt, daj, obrazok) => skupiny.map(([n, L]) => ({n, on: L.some(q => q[0] === akt), klik: () => daj(L[0][0]), druhy: L.map(([k, nazov]) => ({k, n: velke(nazov), kratko: nazov, on: k === akt, klik: () => daj(k), obrazok: () => obrazok(k)}))}));
  function druhy(n) {
    const O = A.volby, nastav = (o, k) => v => { o[k] = v; A.ozvi(); };
    if (KOTY.includes(n)) return [{n: '', on: true, klik() {}, druhy: KOTY.map((k, i) => ({k, n: TU.get(k).n, kratko: ['Kóta', 'Výšková'][i], on: k === n, klik: () => { if (k !== n) A.zapni(k); }}))}];
    if (n === 'srafa') return zoSkupin(SKUPINY_SRAF, O.srafa.vzor, nastav(O.srafa, 'vzor'), k => srafaSvg(k, 32, 24)); return ['ciara', 'obdlznik', 'kruh'].includes(n) ? zoSkupin(SKUPINY_CIAR, O.styl.ciara, nastav(O.styl, 'ciara'), k => ciaraSvg(k, 32, 20)) : [];
  }
  const V = {k: 'report', cast: null, prvok: {prvok, plny: () => true}, miesto,
    karta: () => ({n: 'Listy', pridaj: {n: 'Nový list – formát a pečiatku prevezme z tohto', klik: () => A.akcie.novyList(), data: {'data-list-novy': ''}}, rozbal: {n: 'Listy – názvy, poradie, kópia', on: jeListy(), klik: naListy}, L: A.V().listy.map((l, i) => ({k: l.id, n: l.oz || i + 1 + ' ' + l.n, popis: menoListu(l), on: l.id === A.l().id, klik: () => { if (l.id !== A.l().id) A.prepni(l.id); }, dvojklik: () => { if (!jeListy()) naListy(); }, data: {'data-list': l.id}}))}),
    stlpec: () => [VLOZ.map(([k, ik, n, navod]) => ({k, ik, n: n + ' – ' + navod, kratko: n, on: k === 'detail' ? A.nastroj() === k : PO.akt() === k, klik: () => { if (k === 'detail') return zapni(k); if (A.nastroj() !== 'vyber') A.zapni('vyber'); PO.otvor(k, plocha.querySelector('[data-vloz="' + k + '"]')); }, data: {'data-vloz': k, ...(k === 'detail' ? {'data-vk-nastroj': k} : {})}}))],
    stred() { const n = A.nastroj(), t = TU.get(n), ik = {detail: 'vkDetail', vyska: 'kota'}[n] || n; return n === 'vyber' ? {ik: null, n: VYBER, klik() {}} : {ik, n: (t ? t.n : 'Detail') + ' – klik ukončí kreslenie', klik: () => A.zapni('vyber')}; },
    lista() { const n = A.nastroj(); if (n === 'vyber') return null; const t = TU.get(n) || {n: 'Detail', navod: VLOZ[3][3]}, K = druhy(n); return {n: t.n, nadpis: K.length === 1 ? t.n : null, rada: K.length ? null : velke(t.navod), kroky: K, miera: null, drz: null}; },
    pomocky: () => A.nastroj() !== 'vyber' || A.vybrate().length ? pomocky(A.K) : null,
    kraj: () => [{k: 'pdf', n: 'PDF – presná veľkosť papiera a mierka', zap: PO.akt() === 'pdf', klik: () => PO.otvor('pdf', plocha.querySelector('[data-okraj="pdf"]')), data: {'data-vloz': 'pdf'}}, {k: 'cely', n: 'Celý list – aj dvojklik kolieskom', klik: () => A.cely(), data: {'data-vk-cely': ''}}]};
  return {V, zrus: () => PO.zavri()};
}
