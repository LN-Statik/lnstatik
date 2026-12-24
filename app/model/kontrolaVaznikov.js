// Kontrola väzníkov: čo pri kreslení ľahko ujde – väzník bez podpery, námetok cez nosný, dva na sebe, vyšší ako preprava, dva rovnaké typy. Prieniky dreva hľadá kolizie.js, tu sa neopakujú.
// Vlastník: tento súbor (čistý výpočet, nič nemení); zvonka kontrolaVaznikov(m, V, T) → [{ids: [id prvkov], text: 'krátka veta s dôvodom', oprava?: {n: 'názov tlačidla', fn: model => {…}}, visi?: true (nemá na čom ležať alebo na čom končiť)}]
//   Štítový väzník v presahu do KRAJNY mm pred stenou je bežný (tak stojí na skutočných sedlových strechách) – pripomienku nedostane, pomúrnice pod neho predĺži tlačidlo v paneli.
//   m = model, V = drevaModelu(…), T = telesaModelu(…) · rovnaká veta pri viacerých kusoch je raz (ids = všetky) · oprava je len tam, kde je riešenie jediné; fn mení model na mieste (volá sa vnútri stav.zmen).
import {odcitaj, plus, skalar, dlzka} from './rovina.js';
import {predpona, POLOVICNE} from './druhy.js';
import {rozsah} from './podklad.js';
import {vyskaV} from './pasy.js';
import {podorys} from './dreva.js';
import {ukonceny} from './nadvaznost.js';
import {pasyZnova, vyplnZnova} from './tvarTypu.js';
import {kratkePomurnice, predlzPom} from './predlzPom.js';
import {vyskaKusu, rozdelVysku, rezivaPod, pridajReziva} from './ciapka.js';

const TOL = 2, KRAJNY = 1000, mm = v => Math.round(v).toLocaleString('sk-SK'), blizko = (a, b) => dlzka(odcitaj(a, b)) <= TOL;
const dl = x => dlzka(odcitaj((x.orez || x.p).b, x.p.a));      // dĺžka čiary; námetok nakreslený cez nosný sa končí na ňom
const vysky = y => { const Z = y.dreva.flatMap(d => d.B.map(q => q[1])); return [Math.min(...Z), Math.max(...Z)]; };

// spodok dolného pásu nad podperou (pri stenách rôznej výšky nie je všade rovnako vysoko)
const spodok = (x, od, po) => { const G = x.tvar.G; return vyskaV(G, Math.max(G[0][0], Math.min(G[G.length - 1][0], (od + po) / 2))); };
// miesta, kde väzník x na niečom leží: steny a pomúrnice z jeho tvaru, ostatné (stĺp, nosník, väznica…) podľa výšky vrchu
function podpory(x, V, T) {
  const [a, b] = x.tvar.S, lezi = (B, z) => { const r = rozsah(x.p.a, x.u, a, b, B); return !!r && r[1] - r[0] > TOL && Math.abs(z - spodok(x, ...r)) <= TOL; };
  return x.tvar.opory.filter(o => Math.abs(o.z - spodok(x, o.s0, o.s1)) <= TOL).length + T.filter(k => k.druh !== 'stena' && k.druh !== 'pom' && lezi(k.B, k.z1)).length
    + V.filter(y => y.tvar && !['vaznik', 'krov', 'panel'].includes(y.p.typ) && lezi(podorys(y), vysky(y)[1])).length;
}
// koniec dolného pásu (s po čiare) sa bokom dotýka iného väzníka
const naNosnom = (x, s, V) => { const P = plus(x.p.a, x.u, s); return V.some(y => { if (y === x || y.p.typ !== 'vaznik' || !y.tvar || y.p.pd !== x.p.pd) return false; const e = odcitaj(P, y.p.a), l = skalar(e, y.u); return Math.abs(skalar(e, y.n)) <= y.sirka / 2 + TOL && l >= y.tvar.S[0] - TOL && l <= y.tvar.S[1] + TOL; }); };

// dolný pás skrátený v reze: čiara končí na boku nosného väzníka, drevo pred ním (mm) | 0 (23. 12. používateľ: „sú tie neštandardné námetky… na to si sa pozrel?“ – 14 kusov malo pás o 392 kratší a nič to nepovedalo)
function kratkyPas(x, V) { const G = x.tvar.G, L = dl(x); return Math.max(0, ...[[0, G[0][0]], [L, L - G[G.length - 1][0]]].filter(([s, d]) => d > TOL && naNosnom(x, s, V)).map(q => q[1])); }

function bezPodpery(x, V, T) {
  const n = podpory(x, V, T), a = naNosnom(x, 0, V), b = naNosnom(x, dl(x), V);
  if (POLOVICNE.has(predpona(x.typ.id))) return !n && !a ? 'nemá pod sebou stenu.' : n < 2 && !b ? 'nekončí na nosnom väzníku.' : null;
  return ['nemá podperu.', 'má len jednu podperu.'][n + a + b] || null;
}
// krajná stena, na ktorej väzník neleží, lebo je nižšia ako druhá → medzera (mm) | 0
function medzeraPriStene(x) { const O = x.tvar.opory; if (O.length < 2) return 0; return Math.max(0, ...[O.reduce((a, b) => b.s0 < a.s0 ? b : a), O.reduce((a, b) => b.s1 > a.s1 ? b : a)].map(o => spodok(x, o.s0, o.s1) - o.z).filter(d => d > TOL)); }
// najväčšie pole horného pásu pri výplni nakreslenej v reze (automatická ho dodrží sama)
function velkePole(x) { const U = x.tvar.uzly.h; if (!x.typ.pruty || !U.length) return null; const S = [x.tvar.W.S0, ...U.map(q => q.s), x.tvar.W.S1].sort((a, b) => a - b), d = Math.max(...S.slice(1).map((s, i) => s - S[i])); return d > x.typ.pole + TOL ? 'má pole horného pásu ' + mm(d) + ', najviac má byť ' + mm(x.typ.pole) + '.' : null; }

export function kontrolaVaznikov(m, V, T) {
  const X = V.filter(x => x.p.typ === 'vaznik'), M = new Map(), kratke = new Map(), lim = m.rezivo && m.rezivo.vyska;
  const daj = (ids, text, oprava, visi = false) => { const q = M.get(text); if (q) return q.ids.push(...ids); M.set(text, {ids, text, ...(oprava ? {oprava} : {}), ...(visi ? {visi} : {})}); };
  const typX = (x, fn) => M2 => { const t = M2.typy.find(q => q.id === x.typ.id); if (t) fn(t); };
  for (const x of X) {
    const kto = x.znacka || x.p.tid, id = x.p.id; if (!x.tvar) { daj([id], kto + ': ' + x.chyba); continue; }
    const dalej = !x.orez && ukonceny(m, x.p); if (dalej) { const dl = p => dlzka(odcitaj(p.b, p.a)), chyba = dl(dalej) - dl(x.p), ids = [], veta = kto + (predpona(x.typ.id) === 'V' ? ' nekončí na boku nosného väzníka.' : chyba > TOL ? ' končí ' + mm(chyba) + ' pred nosným väzníkom.' : ' prechádza cez nosný väzník.'); daj(ids, veta, {n: 'Ukončiť na nosnom', fn: M2 => ids.forEach(i => { const j = M2.prvky.findIndex(p => p.id === i), r = j >= 0 && ukonceny(M2, M2.prvky[j]); if (r) M2.prvky[j] = r; })}, true); daj([id], veta); }
    const g = medzeraPriStene(x), pole = velkePole(x), P = predpona(x.typ.id) === 'V' ? kratkePomurnice(m, x) : [], bez = !g && !dalej && !(P.length && P.every(k => k.d <= KRAJNY)) && bezPodpery(x, V, T); if (bez && P.length) { const K = kratke.get(kto) || kratke.set(kto, []).get(kto); K.push(...P); daj([id], kto + ' je pred stenou, pomúrnice po ňu nesiahajú.', {n: 'Predĺžiť pomúrnice', fn: M2 => predlzPom(M2, K)}, true); } else if (bez) daj([id], kto + ' ' + bez, null, true); if (g) daj([id], kto + ' neleží na krajnej stene – medzera ' + mm(g) + '.', predpona(x.typ.id) === 'V' && !x.typ.sch && g > x.typ.dp ? {n: 'Dolný pás po stenách', fn: typX(x, t => { t.sch = 1; })} : null); if (pole) daj([id], kto + ' ' + pole);
    const kr = kratkyPas(x, V); if (kr) daj([id], 'Typ ' + x.typ.id + ' – dolný pás končí ' + mm(kr) + ' pred nosným väzníkom.', {n: 'Tvar znova podľa strechy', fn: typX(x, t => { pasyZnova(t); vyplnZnova(t); })});
    const v = vyskaKusu(x), del = predpona(x.typ.id) === 'V' && !x.typ.del; if (lim && v > lim) daj([id], kto + ' je vysoký ' + mm(v) + ', preprava najviac ' + mm(lim) + '.', del ? {n: 'Rozdeliť na čiapku', fn: M2 => rozdelVysku(M2, x.p, lim)} : null);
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
