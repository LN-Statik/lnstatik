// Spoje v kruhu: stĺpec má rodiny detailov (kotva, skrutka, uholník…), zoznam všetkých, návrh a nový detail; lišta dole ukáže detaily rodiny, ktorá je v ruke, značkou a kódom ako na výkrese.
//   Klik na rodinu vezme do ruky jej naposledy použitý detail; klik na značku v lište iný. Vybraté spoje sa klikom na detail (v lište aj v zozname) vymenia zaň.
// Vlastník: tento súbor; zvonka rodina(detail) → kľúč, vezmi({K, S, SP}, kód) (do ruky / vymeniť vybraté), vybrateSpoje({K, S}) → [id…], stlpecSpojov({K, S, SP, zoznam: {on, klik}}) a listaSpojov({K, S, SP}) → čo žiada obal (V.stlpec(), V.lista()).
import {vsetky, popisObsahu} from './detaily.js';
import {rozlis} from './znacky.js';
import {ikonaZnacky} from './ikona.js';

const RODINY = [[['kotva', 'Kotva', 'sjKotva'], ['patka', 'Pätka', 'sjPatka']], [['skrutka', 'Skrutka', 'sjSkrutka'], ['svornik', 'Svorník', 'sjSvornik']], [['uholnik', 'Uholník', 'sjUholnik'], ['spojka', 'Spojka', 'sjSpojka'], ['strmen', 'Strmeň', 'sjStrmen'], ['pas', 'Pás', 'sjPas']], [['zavetrenie', 'Rebrík', 'sjZavetrenie'], ['ciapka', 'Čiapka', 'sjCiapka']]];
const PLNE = {zavetrenie: 'Zavetrenie a rebrík', patka: 'Pätka stĺpa', skrutka: 'Skrutky', spojka: 'Krokvová spojka'}, NAPOSLEDY = new Map();      // celé názvy, kde je v stĺpci len krátke slovo · naposledy použitý detail rodiny
export const rodina = d => d.kod[0] === 'F' ? 'zavetrenie' : d.kod[0] === 'G' ? 'ciapka' : ((d.kov || [])[0] || {}).t || 'skrutka';      // zavetrenie a čiapka sú zo skrutiek, ale patria k svojmu prvku
export const vybrateSpoje = ({K, S}) => K.aktivny() === 'vyber' ? K.vybrane().filter(id => S.p.model.prvky.some(p => p.id === id && p.typ === 'spoj')) : [];
const doRuky = ({K, S}, zmena) => { K.nastav(M => Object.assign(M.spoj, {kod: null, novy: null, s: null, rad: null, pri: null}, zmena)); K.nastroj('spoj'); }, vRuke = K => K.aktivny() === 'spoj' ? K.moznosti.spoj : {};
export function vezmi(P, kod) {
  const {K, S, SP} = P, ids = vybrateSpoje(P), d = vsetky(S.p.model).find(q => q.kod === kod); if (d) NAPOSLEDY.set(rodina(d), kod); if (ids.length && SP.vymen(ids, kod)) return; if (vRuke(K).kod === kod) return K.nastroj('vyber'); doRuky(P, {kod});
}

export function stlpecSpojov(P) {
  const {K, S, SP, zoznam} = P, o = vRuke(K), D = vsetky(S.p.model), mam = o.kod && rodina(D.find(d => d.kod === o.kod) || {kod: ''});
  const klik = k => { if (mam === k) return K.nastroj('vyber'); const L = D.filter(d => rodina(d) === k), kod = (L.find(d => d.kod === NAPOSLEDY.get(k)) || L[0] || {}).kod; if (kod) { NAPOSLEDY.set(k, kod); doRuky(P, {kod}); } };
  return [[{k: 'zoznam', ik: 'zoznam', n: 'Zoznam detailov – hľadať, koľko ich je, čo chýba a čo nesedí', kratko: 'Zoznam', on: zoznam.on, klik: zoznam.klik, data: {'data-zoznam-spojov': ''}}], ...RODINY.map(L => L.map(([k, n, ik]) => ({k: 'spoj-' + k, ik, n: (PLNE[k] || n) + ' – ukáž drevá a klikni; Enter = aj na rovnakých miestach; Tab = iná dvojica pri myši; Shift + klik = ešte ďalšie drevo', kratko: n, on: mam === k, klik: () => klik(k), data: {'data-rodina': k}}))),
    [{k: 'navrh', ik: 'sjNavrh', n: 'Navrhnúť – bledo doplní, čo chýba; Enter = položiť; klik na bledú ju vynechá', kratko: 'Návrh', on: SP.st.navrhy, klik: () => SP.nastav({navrhy: !SP.st.navrhy}), data: {'data-navrhni': ''}},
      {k: 'novy', ik: 'sjNovy', n: 'Nový detail – ukáž drevá; vpravo vyber kusy; Enter = položiť', kratko: 'Nový', on: !!o.novy, klik: () => o.novy ? K.nastroj('vyber') : doRuky(P, {novy: {d: null, ciel: null, meno: false}}), data: {'data-novy-detail': ''}}]];
}
export function listaSpojov(P) {
  const o = P.K.moznosti.spoj, D = vsetky(P.S.p.model), d = D.find(q => q.kod === o.kod); if (!d) return {n: o.novy ? 'Nový detail' : 'Spoj', rada: o.novy ? 'Ukáž drevá, ktoré má spojiť; vpravo vyber, z čoho je; Enter = položiť' : 'Vyber značku', kroky: [], miera: null, drz: null};
  const L = D.filter(q => rodina(q) === rodina(d)), cisla = rozlis(L);
  return {n: d.n, popis: [d.kod, d.n], kroky: [{n: '', on: true, klik() {}, druhy: L.map(q => ({k: q.kod, n: q.kod + ' ' + q.n + ' – ' + popisObsahu(q).replace(/ · /g, '; '), kratko: q.kod, text: true, on: q.kod === d.kod, obrazok: () => ikonaZnacky(q, 20, cisla.get(q.kod) || ''), klik: () => { if (q.kod !== d.kod) vezmi(P, q.kod); }}))}], miera: null, drz: null};
}
