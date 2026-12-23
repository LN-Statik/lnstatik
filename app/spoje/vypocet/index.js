// Celý výpočet spojov nad modelom: miesta, kovanie, čo nesedí a návrh na prázdne miesta. Beží mimo hlavného vlákna (worker.js); obrazovka ho volá len cez sluzba.js.
//   vstup {m: {prvky, typy, podlazia, detaily, netreba}, zvyky}; výsledok sú len čísla a texty (dajú sa poslať medzi vláknami aj zo servera):
//   {miesta: [{id, druh, popis, kl, k, pd, c, o, u, konci, vys, uhol, styk, tvar, po: [od, do] (hlavné drevo od miesta, mm), dl?: {P, u, S}, z?, tiche?, spoje: [id…], chyba: [úroveň…] (kde ešte nič nie je), netreba?, navrh: [{kod, novy?, od, diely, n, preco}]}],
//    spoje: {j1: {m: id miesta | null, popis, kl, ur (úroveň, ktorú obsadil – pre zvyky.js), c, o, u, tvar, diely, n, s?, body?, preco ('' = sedí)}}, naco: {kód: [druh miesta…]} (na čo je detail – do panelu), chyb (koľkokrát sa kovanie nedalo spočítať – má byť 0), ms}
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka vytvorVypocet() → {prepocitaj(vstup, telesá?), skus({ciele, detail}) → [{id, preco, diely, n}], miesto({k, b, detail?, s?}) → {miesto, diely?, preco}, velkosti({ciel, detail}) → [{d, preco}]}.
import {drevaModelu} from '../../model/dreva.js';
import {telesaModelu} from '../../model/kolizie.js';
import {vsetky, detail as najdiDetail} from '../detaily.js';
import {VYBER, diel} from '../diely.js';
import {kusyModelu} from './kusy.js';
import {dotyky, dotykMedzi} from './dotyky.js';
import {miestaModelu, miestoZDotykov, menoKusu} from './miesta.js';
import {osad, kontext} from './kovanie.js';
import {chybajuce, uroven, zvykZProjektu, navrhni} from './navrh.js';
import {nacoJe} from './naco.js';

const PRI = 600, TU = 60;      // mm: dotyky ručne vybratých driev okolo miesta spoja; rozdelená stena alebo znova nakreslený väzník – to isté miesto najďalej takto
const kluc = R => [...R].sort().join('|'), daleko = (g, b) => b ? Math.hypot(g.c[0] - b[0], g.c[1] - b[1], (g.c[2] - b[2]) / 4) : 0, najblizsie = (L, b) => L.reduce((p, g) => daleko(g, b) < daleko(p, b) ? g : p);
// ako ďaleko ide hlavné drevo od miesta na obe strany (po ňom sa smie posunúť značka)
const poDreve = ({kusy: [a], c}) => { const s = (c[0] - a.P[0]) * a.u[0] + (c[1] - a.P[1]) * a.u[1]; return [Math.round(a.S[0] - s), Math.round(a.S[1] - s)]; };
const lahke = g => { const {id, druh, popis, kl, k, c, o, u, konci, vys, uhol, styk, tvar, dl, z, tiche, kusy} = g; return {id, druh, popis, kl, k, pd: kusy[0].pd || kusy[1].pd, c, o, u, konci, vys, uhol, styk, tvar, po: poDreve(g), ...(dl ? {dl: {P: dl.P, u: dl.u, S: dl.S}} : {}), ...(z ? {z} : {}), ...(tiche ? {tiche} : {})}; };

export function vytvorVypocet() {
  let X = null;      // posledný spočítaný model: {m, C, M (miesta), podla (kľúč dvojice → miesta), id (id → miesto), spoje (id → {sp, g})}
  // miesto spoja: presne tie drevá → dotyk ručne vybratých driev → rovnaký druh miesta presne tam, kde bol (rozdelená stena, znova nakreslený väzník) → nič
  function kde(sp, inde = true) {
    const R = sp.k, chybaju = R.filter(r => !X.C.podla.has(r)), presne = X.podla.get(kluc(R)) || X.M.filter(g => g.k.length > R.length && R.every(r => g.k.includes(r))); if (presne.length) return {g: najblizsie(presne, sp.b)};
    const D = chybaju.length ? [] : rucne(R, sp.b); if (D.length) { const g = miestoZDotykov(D); return {g: {...g, k: R, id: R.join('|'), ...(R.length > 2 ? {popis: R.map(meno).join(' + ')} : {})}}; }
    const ostali = R.filter(r => !chybaju.includes(r)), L = inde && sp.b ? X.M.filter(g => g.k.length === R.length && !g.tiche && !g.dl && (!sp.n || g.druh === sp.n) && (chybaju.length ? ostali.length && ostali.every(r => g.k.includes(r)) : R.some(r => g.k.includes(r))) && daleko(g, sp.b) < TU) : []; return L.length ? {g: najblizsie(L, sp.b)} : {preco: !chybaju.length ? 'drevá sa nedotýkajú' : chybaju.length < R.length ? 'jedno z driev už nie je' : 'drevá už nie sú'};
  }
  const meno = r => { const L = X.C.podla.get(r); return L ? menoKusu(L[0]) : r.toUpperCase(); }, ma = (k, r) => k.jed === r || k.id === r || k.ref === r;
  function rucne(R, b) {
    const L = R.map(r => X.C.podla.get(r)), out = []; L.forEach((A, i) => L.slice(i + 1).forEach(B => { for (const x of A) for (const y of B) { if (x === y || (x.ref === y.ref)) continue; const d = dotykMedzi(x, y); if (d) out.push(d); } }));
    if (!b || out.length < 2) return out; const min = Math.min(...out.map(d => daleko(d, b))), T = out.filter(d => daleko(d, b) <= min + PRI); return T.some(d => ma(d.a, R[0]) || ma(d.b, R[0])) ? T : out;
  }
  // jedno nečakané miesto nezhodí výpočet celej zákazky; koľko ich bolo, stráži diagnostika
  let chyb = 0; const osadenie = (g, d, sp) => { try { return osad(g, d, X.C, sp); } catch { chyb++; return {diely: [], n: 1, preco: 'kovanie sa tu nedá spočítať'}; } };

  function prepocitaj({m, zvyky}, telesa) {
    chyb = 0; const t0 = performance.now(), pod = id => m.podlazia.find(x => x.id === id) || m.podlazia[0], V = telesa ? telesa.V : drevaModelu(m.prvky, m.typy, m.podlazia), T = telesa ? telesa.T : telesaModelu(m.prvky, id => pod(id).z), K = kusyModelu(V, T, m.podlazia), D = dotyky(K), M = miestaModelu(D);
    X = {m, C: kontext(K, D), M, podla: new Map(), id: new Map(M.map(g => [g.id, g])), spoje: new Map()}; for (const g of M) { const q = kluc(g.k); (X.podla.get(q) || X.podla.set(q, []).get(q)).push(g); }
    const detaily = vsetky(m), spoje = {}, na = new Map(), dvojice = [], bez = [];
    for (const sp of m.prvky) { if (sp.typ !== 'spoj') continue; const d = detaily.find(q => q.kod === sp.kod), {g, preco} = kde(sp); X.spoje.set(sp.id, {sp, g}); const L = g ? na.get(g.id) || na.set(g.id, []).get(g.id) : [];
      const r = !d ? {diely: [], n: 1, preco: 'detail ' + sp.kod + ' nepoznám'} : g ? osadenie(g, d, sp) : {diely: [], n: 1, preco}; if (L.some(q => q.kod === sp.kod)) r.preco = 'je tu dvakrát'; L.push(sp); if (g && d) dvojice.push([g, d, sp]);
      spoje[sp.id] = {m: g && X.id.has(g.id) ? g.id : null, popis: g ? g.popis : sp.k.map(meno).join(' + '), kl: g ? g.kl : null, ur: g && d ? uroven(d, g) : null, c: g ? g.c : sp.b, o: g ? g.o : null, u: g ? g.u : null, tvar: g ? g.tvar : 'bod', ...r}; }
    // spoj troch a viac driev drží aj ich dvojice, ktoré sú pri ňom
    for (const {sp, g} of X.spoje.values()) if (g && sp.k.length > 2 && !X.id.has(g.id)) for (const q of M) if (q.k.every(r => sp.k.includes(r)) && daleko(q, g.c) < PRI) (na.get(q.id) || na.set(q.id, []).get(q.id)).push(sp);
    const nic = new Set((m.netreba || []).map(kluc)), jeNic = g => nic.has(kluc(g.k)); for (const g of M) if (jeNic(g)) bez.push(g); const projekt = zvykZProjektu(dvojice, bez), skusaj = (g, d, sp) => osadenie(g, d, sp);
    const miesta = M.map(g => { const S = na.get(g.id) || [], chyba = chybajuce(g, S.map(sp => detaily.find(q => q.kod === sp.kod)).filter(Boolean)), n = jeNic(g), N = !chyba.length || g.tiche || n ? {navrh: []} : navrhni(g, chyba, {projekt, zvyky, detaily, skus: skusaj, m}); return {...lahke(g), spoje: S.map(sp => sp.id), chyba, ...(n || N.ticho ? {netreba: true} : {}), navrh: N.navrh}; });
    return {miesta, spoje, naco: Object.fromEntries(detaily.map(d => [d.kod, nacoJe(d.kod)]).filter(x => x[1].length)), chyb, ms: performance.now() - t0};
  }
  // cieľ = id miesta alebo spoja (spoj si nesie stranu a rozostup)
  const ciel = id => { const s = X.spoje.get(id); return s ? s : {g: X.id.get(id), sp: {}}; };
  const skus = ({ciele, detail}) => ciele.map(id => { const {g, sp} = ciel(id), d = typeof detail === 'string' ? najdiDetail(X.m, detail) : detail; return {id, ...(g && d ? osadenie(g, d, sp) : {diely: [], n: 1, preco: d ? 'drevá sa nedotýkajú' : 'detail nepoznám'})}; });
  function miesto({k, b, detail, s}) { const {g, preco} = kde({k, b}, false); if (!g) return {miesto: null, preco}; const d = typeof detail === 'string' ? najdiDetail(X.m, detail) : detail; return {miesto: lahke(g), ...(d ? osadenie(g, d, {s}) : {preco: ''})}; }
  function velkosti({ciel: id, detail}) { const {g, sp} = ciel(id); if (!g) return []; const [k, ...ine] = detail.kov; return (VYBER[diel(k.d).t] || []).map(d => ({d, preco: osadenie(g, {...detail, kov: [{...k, d}, ...ine]}, sp).preco})); }
  return {prepocitaj, skus, miesto, velkosti, meno: menoKusu};
}
