// Čo ukáže lišta pri zvolenom nástroji (obal/lista.js): materiál → druh → rozmer → za čo sa prvok drží. Mení tie isté voľby ako pravý panel (druhyNastrojov.js).
//   Materiál spája druhy, ktoré patria k sebe (Murovaná: keramika, pórobetón…); každý si pamätá svoj naposledy zvolený druh, každý druh svoje hodnoty (HEB 140) a rozmery, ktoré si používateľ napísal sám.
//   Pri vybratých prvkoch tá istá lišta mení ich: rozmer na koliesku a za čo sa držia; ostatné úpravy dopĺňa spodnyPanel.js.
// Vlastník: tento súbor; zvonka volbyNastroja({K, S, dreva() (drevá modelu)}) → {lista() → čo žiada V.lista() | null, zvol(miesto, druh) (zapne nástroj s týmto druhom), najdi() → [{n, ik, miesto, druh}…] (druhy do príkazu)}.
import {druhyMiesta, aktDruh, rozmery, poloha, rozmeryPrvku, polohaPrvku} from './druhyNastrojov.js';
import {miestoNastroja, nazovMiesta, navodNastroja} from './nastroje.js';
import {ciaraSvg, srafaSvg} from './vzorkovnik.js';
import {udajeObrazka} from './udajeObrazka.js';
import {obrazokMiery} from './obrazokMiery.js';
import {jeOtvor, najdiOtvor} from '../model/otvory.js';
import {JE_KROV} from '../model/dreva.js';
import {susedia} from '../model/susedia.js';
import {posunNa} from './kopieVedla.js';
import {typSteny} from '../model/typSteny.js';
import {SKUPINY_CIAR} from '../model/typyCiar.js';
import {SKUPINY_SRAF} from '../model/srafy.js';

const OCEL = ['HEB', 'HEA', 'IPE', 'UPN', 'Jakl', 'Rúrka'], CIARY = SKUPINY_CIAR.map(([n, L]) => [n, L.map(q => q[0])]);
const KROKY = {      // miesto → [[materiál, [kľúč druhu…]]…]; ostatné miesta majú druhy v jednom rade
  stena: [['Murovaná', ['ker', 'por', 'vap', 'teh', 'kam']], ['Betónová', ['zb', 'dt']], ['Drevená', ['dr']], ['Bez materiálu', ['x']]], stlp: [['Drevo', ['drevo']], ['Oceľ', OCEL], ['Betón', ['beton', 'kruh']]], nosnik: [['Drevo', ['drevo']], ['Oceľ', OCEL], ['Betón', ['beton']]],
  preklad: [['Podľa steny', ['steny']], ['Keramický', ['kp', 'pl']], ['Pórobetónový', ['np']], ['Železobetónový', ['zb']], ['S vencom', ['ven']]], ...Object.fromEntries(['ciara', 'obdlznik', 'kruh', 'obluk'].map(k => [k, CIARY])), srafa: SKUPINY_SRAF.map(([n, L]) => [n, L.map(q => q[0])])};
const KRATKO = {'Keramické tvárnice': 'Keramika', 'Vápennopieskové': 'Vápno', 'Debniace tvárnice': 'Debniaca', 'Betón okrúhly': 'Okrúhly', 'Plná tehla': 'Tehla', 'Keramický nosný': 'Nosný', 'Keramický plochý': 'Plochý', 'Krokva na pomúrnici': 'Krokva', 'Väzník – presah horným pásom': 'Väzník, horný pás', 'Väzník – presah dolným pásom': 'Väzník, dolný pás', 'Kríže na diagonálach': 'Kríže', 'Pozdĺžne diagonál': 'Pozdĺžne', 'Otvor bez dverí': 'Bez dverí'};
const MIERA = {zaklad: 'šírka × výška', patka: 'dĺžka × šírka', stlp: 'prierez', okno: 'šírka × výška', dvere: 'šírka × výška', otvorStropu: 'dĺžka × šírka', nosnik: 'prierez', veniec: 'výška', komin: 'dĺžka × šírka', strecha: 'sklon', vaznik: 'rozostup', krov: 'rozostup', vaznica: 'rozostup', stuz: 'lata', prut: 'prierez', stresneOkno: 'šírka × výška', srafa: 'hustota', kopia: 'počet kópií', ciara: 'hrúbka čiary', obdlznik: 'hrúbka čiary', kruh: 'hrúbka čiary', obluk: 'hrúbka čiary'};      // ostatné: hrúbka
// „2 600 × 900“ → [2600, 900]
const cisla = t => (t.replace(/(\d)[\s\u00a0\u202f](?=\d{3}(?!\d))/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []).map(x => parseFloat(x.replace(',', '.'))), mensie = (a, b) => (a[0] || 0) - (b[0] || 0) || (a[1] || 0) - (b[1] || 0);

export function volbyNastroja({K, S, dreva}) {
  const hodnoty = new Map(), posledny = new Map(), vlastne = new Map(), M = () => K.moznosti;      // hodnoty druhu, posledný druh materiálu, napísané rozmery – kým je projekt otvorený
  const kroky = (miesto, D) => (KROKY[miesto] || [['', D.map(d => d.k)]]).map(([n, L]) => [n, L.map(k => D.find(d => d.k === k)).filter(Boolean)]).filter(q => q[1].length);
  function zvolDruh(miesto, d) {
    const n = K.aktivny(), a = miestoNastroja(n) === miesto ? aktDruh(miesto, n, M()) : null; if (a) hodnoty.set(miesto + ' ' + a.k, a.pole(M()[a.volby])); if (d.prerus) K.prerus(); if (n !== d.nastroj) K.nastroj(d.nastroj); K.nastav(Q => d.daj(Q[d.volby], hodnoty.get(miesto + ' ' + d.k)));
    const j = kroky(miesto, druhyMiesta(miesto)).findIndex(q => q[1].includes(d)); posledny.set(miesto + ' ' + j, d.k);
  }
  const zmen = d => fn => K.nastav(Q => fn(Q[d.volby]));
  // rozmery na koliesku: ponuka druhu a medzi nimi (podľa veľkosti) aj tie, ktoré si napísal
  function miera(miesto, d, o) {
    const R = rozmery(d, o, S.p.model); if (!R || !R.L.length) return null; const L = R.L.map(r => ({n: r.n, je: r.je, daj: r.daj})), kl = miesto + ' ' + d.k; if (R.iny && !L.some(r => r.je)) vlastne.set(kl, new Set([...(vlastne.get(kl) || []), R.text]));
    for (const t of vlastne.get(kl) || []) { if (L.some(r => r.n === t)) continue; const v = cisla(t), i = L.findIndex(r => mensie(cisla(r.n), v) > 0 && cisla(r.n).length); L.splice(i < 0 ? L.length : i, 0, {n: t, je: t === R.text, daj: R.iny.daj(v)}); }
    return {n: MIERA[miesto] || 'hrúbka', H: L.map(r => r.n), i: Math.max(0, L.findIndex(r => r.je)), naHodnotu: i => { if (L[i].daj) zmen(d)(L[i].daj); }, naVlastnu: R.iny ? t => { const f = R.iny.daj(cisla(t)); if (f) zmen(d)(f); } : null};
  }
  // drevená stena a drevený strop: druhy sú ich typy
  const typy = (miesto, d, akt) => rozmery(d, M()[d.volby], S.p.model).L.map((r, j) => ({k: 'typ' + j, n: r.n + ' – ' + r.t, kratko: r.n, on: akt && r.je, klik() { if (!akt) zvolDruh(miesto, d); zmen(d)(r.daj); }}));
  const obrazok = d => !d.vzor ? null : d.vzor[0] === 'ciara' ? () => ciaraSvg(d.vzor[1], 32, 20) : () => srafaSvg(d.vzor[1], 32, 24);
  // vybraté prvky rovnakého druhu: ponuka rozmerov, keď majú všetky ten istý; líce, keď sú to steny
  function vybrate() {
    const ids = new Set(K.vybrane()), m = S.p.model, P = m.prvky.filter(p => ids.has(p.id)), [p] = P; if (!ids.size) return null; const rovnake = P.length === ids.size && P.every(q => q.typ === p.typ), zapis = fn => S.zmen(M => M.prvky.filter(q => ids.has(q.id)).forEach(q => fn(M, q)));
    const R = rovnake ? rozmeryPrvku(p, m) : null, su = R && R.L.length && P.every(q => (rozmeryPrvku(q, m) || {}).text === R.text), D = rovnake ? polohaPrvku(p) : null, L = su ? R.L.map(r => ({n: r.n, je: r.je, zapis: r.zapis})) : []; if (su && !L.some(r => r.je)) { const v = cisla(R.text), i = L.findIndex(r => mensie(cisla(r.n), v) > 0); L.splice(i < 0 ? L.length : i, 0, {n: R.text, je: true}); }
    const O = P.length ? [] : [...ids].map(id => jeOtvor(id) && najdiOtvor(m.prvky, id)), typ = p ? p.typ : O[0] && O[0].o.d, vzor = p || O[0] && O[0].o, obr = rovnake || O.length && O.every(q => q && q.o.d === typ) ? udajeObrazka(typ, vzor, m) : null;
    // jeden kus krovu: vzdialenosti k susedným kusom, dajú sa prepísať
    const V = obr && obr.d === 'rad' ? P.length === 1 && JE_KROV(typ) ? susedia(m, dreva(), p.id) : [] : null, vedla = V && V.map(q => ({n: q.zn < 0 ? 'vzdialenosť vľavo' : 'vzdialenosť vpravo', x: q.zn * 24, v: Math.round(q.d), daj: v => S.zmen(M => { posunNa(M, p.id, q.zn * (q.d - v)); })}));
    return {n: '', kroky: [], obr: V ? V.length ? {d: 'rad', ...Object.fromEntries(V.map(q => [q.zn < 0 ? 'l' : 'p', Math.round(q.d)]))} : null : obr, polia: vedla && vedla.length ? vedla : null, kresli: obrazokMiery, miera: su ? {n: MIERA[R.miesto] || 'hrúbka', H: L.map(r => r.n), i: L.findIndex(r => r.je), naHodnotu: i => { if (L[i].zapis && !L[i].je) zapis(L[i].zapis); }, naVlastnu: R.iny ? t => { const f = R.iny(cisla(t)); if (f) zapis(f); } : null} : null, drz: D && {typ: D.typ, akt: P.every(q => (q.ref || 'os') === D.akt) ? D.akt : null, L: D.L, daj: v => zapis((M, q) => D.zapis(M, q, v))}};
  }
  function lista() {
    const n = K.aktivny(); if (n === 'vyber') return vybrate(); const miesto = miestoNastroja(n), D = druhyMiesta(miesto), akt = aktDruh(miesto, n, M()) || D.find(d => d.nastroj === n), nazov = nazovMiesta(miesto);
    if (!akt) return {n: nazov, rada: navodNastroja(n), kroky: [], miera: null, drz: null}; const o = M()[akt.volby], poTypoch = akt.k === 'dr', p = poloha(akt, o), t = n === 'dstena' ? typSteny(S.p.model.typy, o.tid) : null;
    const G = D.length > 1 ? kroky(miesto, D).map(([m, L], j) => ({n: m, on: L.includes(akt), klik: () => zvolDruh(miesto, L.find(d => d.k === posledny.get(miesto + ' ' + j)) || L[0]), druhy: L.flatMap(d => d.k === 'dr' ? typy(miesto, d, d === akt) : [{k: d.k, n: d.n, kratko: miesto === 'stlp' && d.k === 'beton' ? 'Hranatý' : KRATKO[d.n] || d.n, on: d === akt, klik: () => zvolDruh(miesto, d), ...(obrazok(d) ? {obrazok: obrazok(d)} : {})}])})) : [];
    const R = poTypoch ? null : miera(miesto, akt, o); return {obr: udajeObrazka(akt.nastroj, o, S.p.model), kresli: obrazokMiery, n: nazov, rada: G.length || R ? null : navodNastroja(n), kroky: G, miera: R, typ: t ? t.b + ' × ' + t.h + ' po ' + t.roz : null, drz: p && {typ: p.typ, akt: p.akt, L: p.L, daj: v => zmen(akt)(q => p.daj(q, v))}};
  }
  const najdi = () => ['stena', 'stlp', 'nosnik', 'strop', 'okno', 'dvere', 'otvorStropu', 'preklad', 'veniec', 'zaklad', 'oplast', 'vaznik', 'krov', 'panel', 'stuz', 'kota'].flatMap(miesto => druhyMiesta(miesto).map(d => ({n: nazovMiesta(miesto) + ', ' + (/^[A-ZŽ]{2}/.test(d.n) ? d.n : d.n.toLowerCase()), ik: miesto, klik() { zvolDruh(miesto, d); }})));
  return {lista, najdi};
}
