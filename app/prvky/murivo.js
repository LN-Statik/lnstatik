// Nástroje častí murovanej steny: Veniec, Základový pás (ukážem na stenu) a Preklad (ukážem na okno alebo dvere). Klik = vložiť, klik na to isté = zrušiť, Enter = na všetky nosné steny podlažia (preklad: na všetky otvory).
//   Všetko sú časti steny (model/murivo.js, zaklady.js, preklady.js) – idú s ňou pri posune, kópii aj zmene dĺžky.
// Vlastník: tento súbor; zvonka MURIVO_UI (len nástroje, vlastný prvok nemajú), castPrekladu(c, [{w, o}…]) → riadky panelu vybratých otvorov.
import {cast, pole, hodnota, spolocne} from '../zakazka/polia.js';
import {h} from '../spolocne/ui.js';
import {riadkyVenca, riadkyPasu, hodnotyVenca, hodnotyPasu} from '../zakazka/pravyMurivo.js';
import {jeMurovana, nosneSteny, stranaVonku, NOSNA} from '../model/murivo.js';
import {VENIEC0} from '../model/veniec.js';
import {ZAKLAD0} from '../model/zaklady.js';
import {DRUHY_PREKLADU, prepniPreklad, druhPrekladu, prekladOtvoru} from '../model/preklady.js';
import {MURIVO} from '../model/tvarnice.js';
import {obrysyDomu} from '../model/obrysDomu.js';
import {stenaPod} from '../model/miestoOtvoru.js';
import {jeOtvor, najdiOtvor} from '../model/otvory.js';
import {odcitaj, dlzka} from '../model/rovina.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), kopia = q => JSON.parse(JSON.stringify(q)), DOSAH = 400, MENO_PREKLADU = Object.fromEntries(DRUHY_PREKLADU);      // mm: v pôdoryse sa stena chytí aj kúsok vedľa
const stenyPodlazia = (c, ktore) => c.m.prvky.filter(w => w.typ === 'stena' && (c.m.podlazia.find(x => x.id === w.pd) || c.m.podlazia[0]) === c.pd && ktore(w));
function podKurzorom(c, ktore) {      // stena pod kurzorom → {w, s} | null; v 3D na ktoromkoľvek podlaží
  const pd = w => c.m.podlazia.find(x => x.id === w.pd) || c.m.podlazia[0], luc = c.luc(); return luc && stenaPod(c.m.prvky.filter(w => w.typ === 'stena' && ktore(w) && c.Z.viditelny(w, 'stena') && (c.pohlad === '3d' || pd(w) === c.pd)), luc, w => pd(w).z, DOSAH); }

// ── veniec a základ: rovnaký postup, líšia sa kľúčom na stene
function nastrojSteny({k, kluc, zaklad, ktore, zle, popis, riadky, hodnoty, ukaz}) {
  const uloz = (c, W, zap) => { const ids = new Set(W.map(w => w.id)); return c.m.prvky.map(p => { if (!ids.has(p.id)) return p; const q = kopia(p); if (zap) q[k] = kopia(c.o.v); else delete q[k]; return q; }); };
  return {
    moznosti: {v: kopia(zaklad), nosna: NOSNA}, bezCiary: true, volny: true, ukaz,
    panel(c) { const daj = fn => c.K.nastav(M => fn(M[kluc])); return [...riadky(hodnoty(f => f(c.o.v)), fn => daj(o => fn(o.v)), c.m), cast('Enter = všetky nosné'), pole('Vnútorné od hrúbky', c.o.nosna, 'mm', v => daj(o => { o.nosna = v; }))]; },
    navrh(c) { const X = podKurzorom(c, () => true); if (!X) return {chyba: 'Ukáž na stenu.'}; if (!ktore(X.w)) return {chyba: zle}; const zap = JSON.stringify(X.w[k]) !== JSON.stringify(c.o.v); return {prvky: uloz(c, [X.w], zap), ids: [], nad: X.w.id, hotovo: true, popis: popis(c, X.w) + (zap ? '' : ' – zrušiť')}; },
    enter(c) { const W = nosneSteny(stenyPodlazia(c, () => true), c.o.nosna, c.m.typy).filter(ktore); return W.length ? {prvky: uloz(c, W, true), ids: [], hotovo: true, popis: ''} : {chyba: 'Na podlaží nie je žiadna nosná stena.'}; },
  };
}
const veniec = nastrojSteny({k: 'ven', kluc: 'veniec', zaklad: VENIEC0, ktore: jeMurovana, zle: 'Veniec patrí na murovanú stenu.', ukaz: ['veniec'], riadky: (h0, daj) => [cast('Veniec'), ...riadkyVenca(h0, daj)], hodnoty: hodnotyVenca,
  popis(c, w) { const von = stranaVonku(w, obrysyDomu(stenyPodlazia(c, () => true))); return 'veniec ' + mm(w.t - (von ? c.o.v.iz : 0)) + ' × ' + mm(c.o.v.v); }});
const zaklad = nastrojSteny({k: 'zak', kluc: 'zaklad', zaklad: ZAKLAD0, ktore: () => true, zle: '', ukaz: ['zaklad'], riadky: (h0, daj, m) => [cast('Základový pás'), ...riadkyPasu(h0, daj, m)], hodnoty: hodnotyPasu,
  popis: c => 'základ ' + mm(c.o.v.s) + ' × ' + mm(c.o.v.v)});

// ── preklad
const volbyPrekladu = d => { const sel = h('select', {trieda: 'rp-sel', 'aria-label': 'druh prekladu', 'data-preklad': ''}, ...(d === undefined ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...[['steny', 'Podľa steny'], ...DRUHY_PREKLADU].map(([k, n]) => h('option', {value: k, selected: k === d}, n))); return sel; };
const riadokPrekladu = (d, zmen, bez = true) => { const sel = volbyPrekladu(d); if (!bez) sel.querySelector('[value=bez]').remove(); sel.addEventListener('change', () => zmen(sel.value)); return h('div', {trieda: 'rp-r'}, h('span', {}, 'Druh'), sel); };
const textPrekladu = p => (p.d === 'zb' ? 'železobetónový ' + mm(p.b) + ' × ' + mm(p.h) : p.d === 'ven' ? 'spolu s vencom' : (p.n > 1 ? p.n + ' × ' : '') + MENO_PREKLADU[p.d].toLowerCase()) + ' ' + mm(p.L);
function vloz(c, N, d) { const P = c.m.prvky.map(p => N.some(x => x.w === p) ? kopia(p) : p), bezMat = []; let zap = false; for (const {w, o} of N) { const q = P.find(p => p.id === w.id); if (!d && !MURIVO[w.mat]) { bezMat.push(w); continue; } zap = prepniPreklad(q, q.otvory.find(x => x.id === o.id), d) || zap; } return {P, bezMat, zap}; }
const preklad = {
  moznosti: {d: 'steny'}, bezCiary: true, volny: true, ukaz: ['preklad'],
  panel: c => [cast('Preklad'), riadokPrekladu(c.o.d, v => c.K.nastav(M => { M.preklad.d = v; }), false)],
  navrh(c, body, K) {
    const id = c.prvok(), X = jeOtvor(id) ? najdiOtvor(c.m.prvky, id) : null, S = X ? null : podKurzorom(c, jeMurovana), o = S && (S.w.otvory || []).find(q => S.s >= q.s && S.s <= q.s + q.w), T = X || (o ? {w: S.w, o} : null); if (!T || !jeMurovana(T.w)) return {chyba: 'Ukáž na okno alebo dvere v murovanej stene.'};
    const {P, bezMat, zap} = vloz(c, [T], c.o.d === 'steny' ? null : c.o.d); if (bezMat.length) return {chyba: 'Stena nemá materiál – urči ho alebo vyber druh prekladu vpravo.'}; const w = P.find(p => p.id === T.w.id), p = prekladOtvoru(w, w.otvory.find(q => q.id === T.o.id), miera(c, w)); return {prvky: P, ids: [], nad: T.w.id, hotovo: true, popis: zap && p ? 'preklad ' + textPrekladu(p) : 'preklad – zrušiť'};
  },
  enter(c) { const d = c.o.d === 'steny' ? null : c.o.d, N = stenyPodlazia(c, w => jeMurovana(w) && !!w.otvory).flatMap(w => w.otvory.filter(o => !druhPrekladu(w, o) || d && druhPrekladu(w, o) !== d).map(o => ({w, o}))); if (!N.length) return {chyba: 'Všetky otvory už preklad majú.'}; const {P, bezMat} = vloz(c, N, d); return bezMat.length === N.length ? {chyba: 'Steny nemajú materiál – urči ho alebo vyber druh prekladu vpravo.'} : {prvky: P, ids: [], hotovo: true, popis: ''}; },
};
const miera = (c, w) => ({von: stranaVonku(w, obrysyDomu(c.m.prvky.filter(q => q.typ === 'stena' && q.pd === w.pd))), L: dlzka(odcitaj(w.b, w.a))});

// vybraté otvory murovanej steny: druh prekladu a čo z neho vyšlo
export function castPrekladu(c, N) {
  const ma = ({w, o}) => o.pk ? o.pk.d || 'steny' : w.pk ? 'steny' : 'bez', d = spolocne(N, ma), P = N.map(({w, o}) => prekladOtvoru(w, o, miera(c, w))), T = spolocne(P, p => p ? textPrekladu(p) : '');
  return [cast('Preklad'), riadokPrekladu(d == null ? undefined : d, v => c.S.zmen(M => { for (const {w, o} of N) { const W = M.prvky.find(p => p.id === w.id), q = W && W.otvory.find(x => x.id === o.id); if (!q) continue; if (v === 'steny') { if (W.pk) delete q.pk; else q.pk = {}; } else if (v === 'bez' && !W.pk) delete q.pk; else q.pk = {d: v}; } })),
    T ? hodnota('Vyšlo', T) : null, P.length === 1 && P[0] && P[0].d !== 'ven' ? hodnota('Uloženie', mm(N[0].o.s - P[0].S[0]) + ' / ' + mm(P[0].S[1] - N[0].o.s - N[0].o.w)) : null, P.length === 1 && P[0] && P[0].chyba ? h('div', {trieda: 'rp-kol'}, P[0].chyba[0].toUpperCase() + P[0].chyba.slice(1) + '.') : null, d === 'steny' && !P.some(Boolean) ? h('div', {trieda: 'rp-kol'}, 'Stena nemá materiál.') : null].filter(Boolean);
}
export const MURIVO_UI = {typ: 'murivo', nazov: 'Murivo', nastroje: {veniec, preklad, zaklad}};
