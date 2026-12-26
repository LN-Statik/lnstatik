// Údaje v paneli rezu a pohľadu na stenu: dolná časť panela, nič sa v nej nenastavuje; nad ňou sú nastavenia (bok.js, stenaBok.js). (23. 12. používateľ: „v jednej informatívne veci, v druhej, čomu sa dá nastaviť… aby som vedel hneď, čo sa nastavuje a čo nie“; 25. 12.: ľavá tabuľka preč, všetko v jednom paneli vpravo)
//   Nadpis povie, čoho sa týkajú, pod ním chyby a štyri riadky – o celej väzbe či stene, alebo o tom, čo je vybraté (vždy rovnako veľa, aby zoznam pod nimi neposkakoval), a výpis kusov po skupinách. Klik do výpisu tie kusy vyberie, znova klik výber zruší.
// Vlastník: tento súbor; zvonka infoRezu({S, x, D, vyber, zvol(výber)}) a infoSteny({S, x, vyber, vybrate (vybraté drevá), vsetky, zvol(výber)}) → riadky, nazovVazby(x) → „Väzník“, „Drevená stena“…
import {h} from '../spolocne/ui.js';
import {cast, hodnota, nadpis} from '../zakazka/polia.js';
import {prienikyVnutri} from '../model/kolizie.js';
import {BLIZKO} from '../model/podopretie.js';
import {rozmerDreva} from '../model/vykaz.js';
import {orez, odcitaj, dlzka} from '../model/rovina.js';
import {nazovDruhu, predpona} from '../model/druhy.js';
import {spoluS} from '../model/rovnakeKusy.js';
import {cislaKusov, hmotnost} from '../model/drevostena.js';
import {nazovKusa, skupinaKusa, SKUPINY_KUSOV} from '../model/nazvyDreva.js';
import {druhKusu} from '../model/kusySteny.js';
import {coDrzi} from '../model/stuzenieSteny.js';
import {vrstvySteny} from '../model/oplastenie.js';
import {plochyDosiek, kusyPlochy} from '../model/dosky.js';
import {vModeli} from '../model/latky.js';
import {vybrateKusy, klucKusa} from './druhy.js';
import {mm} from './kresba.js';

const cislo = (v, n) => v.toFixed(n).replace('.', ','), chyba = t => h('div', {trieda: 'rp-kol'}, t), riadky = (n, R) => [nadpis('Údaje', n), ...R.map(([k, v]) => hodnota(k, v))], rozmery = r => r.a + ' × ' + r.b;
const sChybami = (zle, [nadpis, ...R]) => [nadpis, ...zle, ...R];      // chyby hneď pod nadpisom
const NAZOV = {vaznik: 'Väzník', krov: 'Priečna väzba', vaznica: 'Pozdĺžna väzba'}, SPOLU = {vaznik: 'Väzník', krov: 'Väzba', vaznica: 'Väzba'}, uholStupne = (A, B) => { const e = odcitaj(B, A), u = Math.abs(Math.atan2(e[1], e[0]) * 180 / Math.PI); return cislo(Math.min(u, 180 - u), 1) + '°'; };
// vybraté drevá: jedno má svoje rozmery a riadok navyše, viac ich má súčet; vaha(D) → [názov, hodnota]
function oDreve(n, D, vaha, navyse) {
  const R = D.map(rozmerDreva), P = new Set(R.map(rozmery)); if (D.length === 1) return riadky(n, [['Prierez', rozmery(R[0])], ['Dĺžka', mm(R[0].L)], vaha(D), navyse(D[0])]);
  return riadky(n, [['Kusov', String(D.length)], ['Prierez', P.size > 1 ? 'rôzny' : [...P][0]], ['Dĺžka spolu', cislo(R.reduce((s, r) => s + r.L, 0) / 1000, 1) + ' m'], vaha(D)]);
}
// skupiny [{nazov, n, on, klik, data, riadky: [{c? (číslo kusa), n, r: {a, b, L}, on, klik, data, title?}]}]
const vypis = G => h('div', {trieda: 'rz-vypis' + (G.some(g => g.riadky.some(q => q.c)) ? '' : ' bez')}, G.flatMap(g => [{...g, trieda: 'rz-vypis-n', co: [h('span', {}, g.nazov), h('span', {}, String(g.n))]}, ...g.riadky.map(q => ({...q, trieda: '', co: [q.c ? h('b', {}, String(q.c)) : null, h('span', {}, q.n + ' ×'), h('span', {}, rozmery(q.r)), h('span', {}, mm(q.r.L))]}))].map(q => h('button', {type: 'button', trieda: q.trieda + (q.on ? ' on' : ''), title: q.title || g.nazov, ...q.data, onclick: q.klik}, ...q.co.filter(Boolean)))));
const zoskup = (L, kluc) => { const M = new Map(); for (const q of L) { const k = kluc(q); (M.get(k) || M.set(k, []).get(k)).push(q); } return [...M]; };

// ── väzník, priečna a pozdĺžna väzba
// ako drevo leží na podpore: 0 = leží, kladné = medzera, záporné = zásah (mm)
function medzera(x, o) { const Z = x.dreva.flatMap(d => orez(orez(d.B, 1, 0, -o.s1 + 1), -1, 0, o.s0 + 1).map(q => q[1])); return Z.length ? Math.round(Math.min(...Z) - o.z) : null; }
export const nazovVazby = x => { if (x.p.typ === 'stena') return 'Drevená stena'; const pred = predpona(x.typ.id); return ['V', 'K', 'P'].includes(pred) ? NAZOV[x.p.typ] : nazovDruhu(pred); };
export function infoRezu({S, x, D, vyber, zvol}) {
  const m = S.p.model, T = x.dreva.filter(d => !d.cast), B = x.dreva.flatMap(d => d.B), roz = i => { const L = B.map(q => q[i]); return Math.max(...L) - Math.min(...L); }, objem = L => ['Objem', cislo(L.reduce((s, d) => { const r = rozmerDreva(d); return s + r.a * r.b * r.L; }, 0) / 1e9, 3) + ' m³'];
  const zle = [], out = []; if (prienikyVnutri(x).length) zle.push(chyba('Prúty idú cez seba – ukonči ich na sebe alebo v uzle.'));
  const O = x.p.typ === 'vaznica' ? [] : x.tvar.opory; O.forEach((o, i) => { const z = medzera(x, o), kde = O.length === 1 ? '' : i === 0 ? ' vľavo' : i === O.length - 1 ? ' vpravo' : ' ' + (i + 1); if (z && !(o.nosnik && z > BLIZKO)) zle.push(chyba((o.nosnik ? 'Nosník' : o.pom ? 'Pomúrnica' : 'Stena') + kde + ': ' + (z > 0 ? 'medzera ' + mm(z) : 'drevo zasahuje ' + mm(-z)) + '.')); });      // len keď nesedí
  const vybrate = new Set(vybrateKusy(x, D, vyber)), V = T.filter(d => vybrate.has(d));
  if (V.length) out.push(...sChybami(zle, oDreve((D.skupiny.find(s => s[0] === vyber.druh) || [])[1] || 'Vybraté', V, objem, d => d.os ? ['Uhol osi', uholStupne(...d.os)] : ['Uhol', uholStupne(...najdlhsia(d.B))])));
  else out.push(...sChybami(zle, riadky(SPOLU[x.p.typ], [['Dĺžka × výška', mm(roz(0)) + ' × ' + mm(roz(1))], objem(T), ['Kusov dreva', String(T.length)], ['V projekte', spoluS(m, {...x, lenTento: false}).length + ' ×']])));
  // pásy sú vo výpise po kusoch reziva, ako sa budú rezať (delenie.js); prúty rovnakého rozmeru sú na jednom riadku a dajú sa vybrať naraz
  const kusy = d => { const r = rozmerDreva(d), q = (x.delenie || []).find(y => !y.ciapka && y.pas === d.meno && y.usek === d.kus); return (q ? q.kusy : [r.L]).map(L => ({d, r: {a: r.a, b: r.b, L: Math.round(L)}})); };
  const G = D.skupiny.flatMap(([k, nazov]) => { const L = T.filter(d => D.druhDreva(d) === k); if (!L.length) return []; const sam = V.length === L.length && L.includes(V[0]);
    return [{nazov, n: L.length, on: sam, data: {'data-skup': k}, klik: () => zvol(sam ? {} : {druh: k}), riadky: zoskup(L.flatMap(kusy), q => [q.r.a, q.r.b, q.r.L].join()).sort((a, b) => b[1][0].r.L - a[1][0].r.L).map(([, Q]) => { const I = [...new Set(Q.map(q => q.d))], v = I.every(d => d.i != null) ? I.length > 1 ? {druh: k, viac: I.map(klucKusa)} : {druh: k, prut: I[0].i} : {druh: k, ...(I.length === 1 && L.length > 1 ? {usek: I[0].kus} : {})}, on = !sam && V.length === I.length && I.every(d => V.includes(d)); return {n: Q.length, r: Q[0].r, on, data: {'data-skup': k}, klik: () => zvol(on ? {} : v)}; })}]; });
  return out.concat(G.length ? vypis(G) : []);
}
const najdlhsia = B => B.map((P, i) => [P, B[(i + 1) % B.length]]).sort((p, q) => dlzka(odcitaj(q[1], q[0])) - dlzka(odcitaj(p[1], p[0])))[0];

// ── drevená stena
export function infoSteny({S, x, vyber, vybrate: V, vsetky, zvol}) {
  const m = S.p.model, w = x.p, [L0, L1] = x.tvar.S, C = cislaKusov(vsetky), plochy = plochyDosiek(m, vsetky, w.id), kg = D => ['Hmotnosť', cislo(D.reduce((s, d) => s + d.rozmer.a * d.rozmer.b * d.rozmer.L * (d.ocel ? 7850 : x.typ.hm), 0) / 1e9, 1) + ' kg'], nazovSkupiny = (SKUPINY_KUSOV.find(q => q[0] === vyber.skup) || [])[1];
  const zle = x.chyby.filter(c => !c.info).map(c => chyba(c.t[0].toUpperCase() + c.t.slice(1) + '.')), out = [];
  if (V.length === 1 || V.length && vyber.kus) out.push(...sChybami(zle, oDreve(nazovKusa(V[0], x) + ' č. ' + C.get(V[0]), V.slice(0, 1), kg, d => druhKusu(d) === 'diagonala' || d.meno === 'kus' ? ['Sklon', uholStupne(...najdlhsia(d.B))] : ['V stene', x.dreva.filter(q => C.get(q) === C.get(d)).length + ' ×'])));
  else if (V.length) out.push(...sChybami(zle, oDreve(vyber.cislo ? nazovKusa(V[0], x) + ' č. ' + vyber.cislo : nazovSkupiny || 'Vybraté', V, kg)));
  else out.push(...sChybami(zle, riadky('Stena', [['Dĺžka × výška', mm(L1 - L0) + ' × ' + mm(w.v)], ['Uhlopriečka', mm(Math.hypot(L1 - L0, w.v))], ['Hmotnosť', mm(hmotnost(x)) + ' kg'], ['Drží ju', coDrzi(x, plochy).text]])));
  // skupiny (prahy, stĺpiky, nad otvormi…), v nich rovnaké kusy (jedno číslo) na jednom riadku
  const jeden = vyber.kus && V.length ? C.get(V[0]) : null, G = SKUPINY_KUSOV.flatMap(([skup, nazov]) => { const L = x.dreva.filter(q => skupinaKusa(q, x) === skup); if (!L.length) return []; const volba = c => { const on = vyber.skup === skup && (vyber.cislo || null) === c; return {on, klik: () => zvol(on ? {} : {druh: druhKusu(L[0]), skup, cislo: c})}; };
    return [{nazov, n: L.length, data: {'data-skup': skup}, ...volba(null), riadky: zoskup(L, d => C.get(d)).sort((a, b) => a[0] - b[0]).map(([c, D]) => { const v = volba(c); return {c, n: D.length, r: D[0].rozmer, data: {'data-skup': skup, 'data-cislo': c}, title: [...new Set(D.map(q => nazovKusa(q, x)))].join(', '), ...v, on: v.on || c === jeden && D.includes(V[0])}; })}]; });
  const str = s => s === 'von' ? 'Zvonka · ' : 'Zvnútra · ', dosky = vrstvySteny(x, vsetky, m.zadanie.skladby).filter(q => vModeli(q.v.k)); out.push(vypis(G));
  return dosky.length ? out.concat([cast('Dosky a laty')], dosky.map(q => hodnota(str(q.strana) + q.v.m + ' ' + mm(q.t), cislo(q.plocha, 1) + ' m²')), plochy.map(p => hodnota(str(p.strana) + 'kusov z ' + p.f.map(mm).join(' × '), String(kusyPlochy(p).length)))) : out;
}
