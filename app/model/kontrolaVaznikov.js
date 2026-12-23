// Kontrola väzníkov: čo pri kreslení ľahko ujde – väzník bez podpery, námetok cez nosný, dva na sebe, vyšší ako preprava, dva rovnaké typy. Prieniky dreva hľadá kolizie.js, tu sa neopakujú.
// Vlastník: tento súbor (čistý výpočet, nič nemení); zvonka kontrolaVaznikov(m, V, T) → [{ids: [id prvkov], text: 'krátka veta s dôvodom', oprava?: {n: 'názov tlačidla', fn: model => {…}}}]
//   m = model, V = drevaModelu(…), T = telesaModelu(…) · rovnaká veta pri viacerých kusoch je raz (ids = všetky) · oprava je len tam, kde je riešenie jediné; fn mení model na mieste (volá sa vnútri stav.zmen).
import {odcitaj, plus, skalar, dlzka} from './rovina.js';
import {predpona, POLOVICNE} from './druhy.js';
import {rozsah} from './podklad.js';
import {podorys} from './dreva.js';
import {ukonceny} from './nadvaznost.js';
import {vyskaKusu, rezivaPod, pridajReziva} from './ciapka.js';

const TOL = 2, mm = v => Math.round(v).toLocaleString('sk-SK'), blizko = (a, b) => dlzka(odcitaj(a, b)) <= TOL;
const vysky = y => { const Z = y.dreva.flatMap(d => d.B.map(q => q[1])); return [Math.min(...Z), Math.max(...Z)]; };

// miesta, kde väzník x na niečom leží: steny a pomúrnice z jeho tvaru, ostatné (stĺp, nosník, väznica…) podľa výšky vrchu
function podpory(x, V, T) {
  const {z0, S: [a, b]} = x.tvar, R = x.tvar.opory.filter(o => Math.abs(o.z - z0) <= TOL).length, lezi = B => { const r = rozsah(x.p.a, x.u, a, b, B); return !!r && r[1] - r[0] > TOL; };
  return R + T.filter(k => k.druh !== 'stena' && k.druh !== 'pom' && Math.abs(k.z1 - z0) <= TOL && lezi(k.B)).length
    + V.filter(y => y.tvar && !['vaznik', 'krov', 'panel'].includes(y.p.typ) && Math.abs(vysky(y)[1] - z0) <= TOL && lezi(podorys(y))).length;
}
// koniec dolného pásu (s po čiare) sa bokom dotýka iného väzníka
const naNosnom = (x, s, V) => { const P = plus(x.p.a, x.u, s); return V.some(y => { if (y === x || y.p.typ !== 'vaznik' || !y.tvar || y.p.pd !== x.p.pd) return false; const e = odcitaj(P, y.p.a), l = skalar(e, y.u); return Math.abs(skalar(e, y.n)) <= y.sirka / 2 + TOL && l >= y.tvar.S[0] - TOL && l <= y.tvar.S[1] + TOL; }); };

function bezPodpery(x, V, T) {
  const n = podpory(x, V, T), a = naNosnom(x, 0, V), b = naNosnom(x, dlzka(odcitaj(x.p.b, x.p.a)), V);
  if (POLOVICNE.has(predpona(x.typ.id))) return !n && !a ? 'nemá pod sebou stenu.' : n < 2 && !b ? 'nekončí na nosnom väzníku.' : null;
  return ['nemá podperu.', 'má len jednu podperu.'][n + a + b] || null;
}
// krajná stena, na ktorej väzník neleží, lebo je nižšia ako druhá
function medzeraPriStene(x) { const O = x.tvar.opory; if (O.length < 2) return null; const o = [O.reduce((a, b) => b.s0 < a.s0 ? b : a), O.reduce((a, b) => b.s1 > a.s1 ? b : a)].find(q => x.tvar.z0 - q.z > TOL); return o ? 'neleží na krajnej stene – medzera ' + mm(x.tvar.z0 - o.z) + '.' : null; }
// najväčšie pole horného pásu pri výplni nakreslenej v reze (automatická ho dodrží sama)
function velkePole(x) { const U = x.tvar.uzly.h; if (!x.typ.pruty || !U.length) return null; const S = [x.tvar.W.S0, ...U.map(q => q.s), x.tvar.W.S1].sort((a, b) => a - b), d = Math.max(...S.slice(1).map((s, i) => s - S[i])); return d > x.typ.pole + TOL ? 'má pole horného pásu ' + mm(d) + ', najviac má byť ' + mm(x.typ.pole) + '.' : null; }

export function kontrolaVaznikov(m, V, T) {
  const X = V.filter(x => x.p.typ === 'vaznik'), M = new Map(), lim = m.rezivo && m.rezivo.vyska;
  const daj = (ids, text, oprava) => { const q = M.get(text); if (q) return q.ids.push(...ids); M.set(text, oprava ? {ids, text, oprava} : {ids, text}); };
  const typX = (x, fn) => M2 => { const t = M2.typy.find(q => q.id === x.typ.id); if (t) fn(t); };
  for (const x of X) {
    const kto = x.znacka || x.p.tid, id = x.p.id; if (!x.tvar) { daj([id], kto + ': ' + x.chyba); continue; }
    if (ukonceny(m, x.p)) { const ids = []; daj(ids, kto + ' prechádza cez nosný väzník.', {n: 'Ukončiť na nosnom', fn: M2 => { M2.prvky = M2.prvky.map(p => ids.includes(p.id) && ukonceny(M2, p) || p); }}); daj([id], kto + ' prechádza cez nosný väzník.'); }
    else { const v = bezPodpery(x, V, T); if (v) daj([id], kto + ' ' + v); }
    for (const v of [medzeraPriStene(x), velkePole(x)]) if (v) daj([id], kto + ' ' + v);
    const v = vyskaKusu(x), del = predpona(x.typ.id) === 'V' && !x.typ.del; if (lim && v > lim) daj([id], kto + ' je vysoký ' + mm(v) + ', preprava najviac ' + mm(lim) + '.', del ? {n: 'Rozdeliť na čiapku', fn: typX(x, t => { t.del = lim; if (t.pod == null) t.pod = 45; })} : null);
    const R = x.tvar.ciapka && x.tvar.ciapka.pod > 0 ? rezivaPod(m, X, x) : []; if (R.length && !m.prvky.some(p => p.typ === 'vaznica' && p.pd === x.p.pd && Math.abs(p.z - R[0].z) < TOL)) daj([id], 'Pod čiapkami vo výške ' + mm(x.typ.del) + ' nie sú rezivá.', {n: 'Pridať rezivá', fn: M2 => { pridajReziva(M2, X, x); }});
  }
  // dva väzníky na tej istej čiare
  X.forEach((x, i) => X.slice(i + 1).forEach(({p, znacka}) => { if (x.p.pd !== p.pd || !(blizko(x.p.a, p.a) && blizko(x.p.b, p.b) || blizko(x.p.a, p.b) && blizko(x.p.b, p.a))) return;
    M.set('dva ' + p.id, {ids: [x.p.id, p.id], text: (x.znacka || x.p.tid) + ' a ' + (znacka || p.tid) + ' ležia presne na sebe.', oprava: {n: 'Zmazať druhý', fn: M2 => { M2.prvky = M2.prvky.filter(q => q.id !== p.id); }}}); }));
  // typy s rovnakými rozmermi aj tvarom
  const typy = new Map(); for (const {id, ...t} of m.typy) if (X.some(x => x.p.tid === id)) { const k = predpona(id) + JSON.stringify(Object.keys(t).sort().map(q => [q, t[q]])); (typy.get(k) || typy.set(k, []).get(k)).push(id); }
  for (const [prvy, ...ine] of typy.values()) if (ine.length) M.set('typ ' + prvy, {ids: X.filter(x => x.p.tid === prvy || ine.includes(x.p.tid)).map(x => x.p.id), text: 'Typy ' + [prvy, ...ine].join(', ') + ' sú rovnaké.', oprava: {n: 'Zlúčiť do ' + prvy, fn: M2 => { M2.prvky.forEach(p => { if (ine.includes(p.tid)) p.tid = prvy; }); M2.typy = M2.typy.filter(t => !ine.includes(t.id)); }}});
  return [...M.values()];
}
