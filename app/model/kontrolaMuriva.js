// Kontrola murovanej stavby: preklady, vence, základy a podlaha nad murovaným stropom. Hlási sa len to, čo už je nakreslené a nesedí – kto vence alebo základy nekreslí, nedostane nič.
// Vlastník: tento súbor (čistý výpočet); zvonka kontrolaMuriva(m) → [{ids, text, oprava?: {n, fn(model)}}]; volá ju kontrola.js. Dôvody hraníc: MUROVANY.md.
import {odcitaj, plus, dlzka, vObryse} from './rovina.js';
import {koniecSteny, telesaStien} from './steny.js';
import {obrysyDomu} from './obrysDomu.js';
import {jeMurovana, stranaVonku} from './murivo.js';
import {prekladySteny} from './preklady.js';
import {PATKA0, skara, prehlb, zalozenie} from './zaklady.js';
import {obdlznikPrvku} from './otoceny.js';
import {podlahaNadDoskou, posunPodlahy, vyskyDosky} from './stropDoska.js';
import {noveCislo} from './druhy.js';

const VENIEC_SPOLU = 150;      // mm: najmenšia výška, v ktorej sa majú vence susedných stien prekrývať, aby výstuž prešla cez roh (najmenšia výška venca)
const mm = v => Math.round(v).toLocaleString('sk-SK'), Z = id => id.toUpperCase(), kopia = q => JSON.parse(JSON.stringify(q)), zoznam = W => W.length > 3 ? W.slice(0, 3).map(w => Z(w.id)).join(', ') + ' a ďalších (' + W.length + ')' : W.map(w => Z(w.id)).join(', ');
const najdi = (M, id) => M.prvky.find(p => p.id === id), otvorSteny = (w, id) => w.otvory.find(o => o.id === id);

const preklady = (W, von) => W.flatMap(w => prekladySteny(w, {von: von(w), L: dlzka(odcitaj(w.b, w.a))}).filter(p => p.chyba).map(p => ({ids: [w.id + ':' + p.o], text: 'Stena ' + Z(w.id) + ', ' + (otvorSteny(w, p.o).d === 'okno' ? 'okno' : 'dvere') + ': ' + p.chyba,
  ...(p.veniec ? {oprava: {n: 'Preklad spolu s vencom', fn: M => { const x = najdi(M, w.id), o = x && otvorSteny(x, p.o); if (o) o.pk = {d: 'ven'}; }}} : {})})));

function vence(W, von) {
  const V = W.filter(w => w.ven); if (!V.length) return []; const obvod = W.filter(w => von(w)), bez = obvod.some(w => w.ven) ? obvod.filter(w => !w.ven) : [], out = [];
  if (bez.length) out.push({ids: bez.map(w => w.id), text: 'Veniec nie je uzavretý – chýba na ' + (bez.length > 1 ? 'stenách ' : 'stene ') + zoznam(bez), oprava: {n: 'Doplniť veniec', fn: M => bez.forEach(w => { const x = najdi(M, w.id); if (x) x.ven = kopia(V[0].ven); })}});
  const hotove = new Set(); for (const w of V) for (const k of ['a', 'b']) for (const o of koniecSteny(w, k, W).o) { const kl = [w.id, o.id].sort().join(); if (!o.ven || hotove.has(kl)) continue; hotove.add(kl); const spolu = Math.min(w.v, o.v) - Math.max(w.v - w.ven.v, o.v - o.ven.v);
    if (spolu < VENIEC_SPOLU) out.push({ids: [w.id, o.id], text: 'Vence stien ' + Z(w.id) + ' a ' + Z(o.id) + ' nie sú v jednej výške (' + mm(Math.abs(w.v - o.v)) + ' mm) – výstuž cez roh neprejde'}); }
  return out;
}
function zaklady(m, P, steny, von) {
  const stlpy = P.filter(p => p.typ === 'stlp' && !p.od), patky = P.filter(p => p.typ === 'patka'), dosky = P.filter(p => p.typ === 'zdoska'), pasy = steny.filter(w => w.zak), out = []; if (!pasy.length && !patky.length && !dosky.length) return out;
  const bez = pasy.length ? steny.filter(w => von(w) && !w.zak) : []; if (bez.length) out.push({ids: bez.map(w => w.id), text: 'Pod obvodov' + (bez.length > 1 ? 'ými stenami ' : 'ou stenou ') + zoznam(bez) + ' chýba základový pás', oprava: {n: 'Doplniť základ', fn: M => bez.forEach(w => { const x = najdi(M, w.id); if (x) x.zak = kopia(pasy[0].zak); })}});
  const {teren, mraz} = zalozenie(m), plytke = [...pasy.filter(von), ...patky].filter(w => skara(w.zak || w) - teren < mraz - 0.5); if (plytke.length) out.push({ids: plytke.map(w => w.id), text: 'Základ ' + zoznam(plytke) + ' je ' + mm(Math.min(...plytke.map(w => skara(w.zak || w))) - teren) + ' mm pod terénom, nezámrzná hĺbka je ' + mm(mraz) + ' mm', oprava: {n: 'Prehĺbiť', fn: M => plytke.forEach(w => { const x = najdi(M, w.id); if (x) prehlb(x.zak || x, teren + mraz); })}});
  const T = pasy.length ? telesaStien(steny) : null, stoji = p => patky.some(q => vObryse(obdlznikPrvku(q), p.a)) || dosky.some(q => vObryse(q.body, p.a)) || pasy.some(w => vObryse(T.get(w.id).stena, p.a)), bezP = stlpy.filter(p => !stoji(p));
  if (bezP.length) out.push({ids: bezP.map(p => p.id), text: 'Pod ' + (bezP.length > 1 ? 'stĺpmi ' : 'stĺpom ') + zoznam(bezP) + ' nie je základ', oprava: {n: 'Doplniť pätku', fn: M => bezP.forEach(p => { const x = najdi(M, p.id); if (x) M.prvky.push({id: noveCislo(M.prvky, 'pa'), typ: 'patka', pd: x.pd, hl: x.hl, a: x.a.slice(), ...kopia(PATKA0), u: x.u}); })}});
  return out;
}
// strop s vlastným vencom na stenách, ktoré majú tiež svoj – ten istý veniec dvakrát
const dvaVence = P => P.filter(p => p.typ === 'sdoska' && p.ven).flatMap(p => { const z = vyskyDosky(p, P)[0], W = P.filter(w => w.typ === 'stena' && w.ven && Math.abs(w.v - z) < 1 && vObryse(p.body, plus(w.a, odcitaj(w.b, w.a), 0.5))); return W.length ? [{ids: W.map(w => w.id), text: 'Veniec je v ' + (W.length > 1 ? 'stenách ' : 'stene ') + zoznam(W) + ' aj v strope ' + Z(p.id) + ' nad ' + (W.length > 1 ? 'nimi' : 'ňou'), oprava: {n: 'Nechať v strope', fn: M => W.forEach(w => { const x = najdi(M, w.id); if (x) delete x.ven; })}}] : []; });
const stropy = (m, P) => P.filter(p => p.typ === 'sdoska').flatMap(p => { const N = podlahaNadDoskou(m, p); return N && N.stoji && Math.abs(N.d) > 1 ? [{ids: [p.id], text: 'Podlaha ' + N.nad.n + ' je o ' + mm(Math.abs(N.d)) + ' mm ' + (N.d > 0 ? 'nižšie' : 'vyššie') + ' ako vrch stropu ' + Z(p.id), oprava: {n: 'Podlahu na vrch stropu', fn: M => posunPodlahy(M, N.nad.id, N.d)}}] : []; });

export function kontrolaMuriva(m) {
  return m.podlazia.flatMap(pd => { const P = m.prvky.filter(p => (m.podlazia.find(x => x.id === p.pd) || m.podlazia[0]) === pd), steny = P.filter(p => p.typ === 'stena'), D = obrysyDomu(steny), S = new Map(steny.map(w => [w, stranaVonku(w, D)])), von = w => S.get(w) || 0, W = steny.filter(jeMurovana);
    return [...preklady(W, von), ...vence(W, von), ...zaklady(m, P, steny, von), ...dvaVence(P), ...stropy(m, P)]; });
}
