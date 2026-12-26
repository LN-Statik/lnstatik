// Nástroje častí murovanej steny: Veniec, Základový pás (ukážem na stenu, alebo voľne od bodu k bodu – vlastný prvok) a Preklad (ukážem na okno alebo dvere). Klik = vložiť, klik na to isté = zrušiť, Enter = na všetky nosné steny podlažia (preklad: na všetky otvory).
//   Všetko sú časti steny (model/murivo.js, zaklady.js, preklady.js) – idú s ňou pri posune, kópii aj zmene dĺžky.
// Vlastník: tento súbor; zvonka MURIVO_UI (len nástroje, vlastný prvok nemajú), castPrekladu(c, [{w, o}…]) → riadky panelu vybratých otvorov.
import {noveId, PREDVOLENE} from '../projekt/model.js';
import {cast, pole, hodnota, spolocne, seg, dole} from '../zakazka/polia.js';
import {h} from '../spolocne/ui.js';
import {riadkyVenca, riadkyPasu, hodnotyVenca, hodnotyPasu, vrchVybratych} from '../zakazka/pravyMurivo.js';
import {riadkyVolneho} from './veniec.js';
import {jeMurovana, nosneSteny, stranaVonku, telesaMuriva, NOSNA} from '../model/murivo.js';
import {VENIEC0} from '../model/veniec.js';
import {ZAKLAD0, telesaZakladov} from '../model/zaklady.js';
import {obdlznikPrvku} from '../model/otoceny.js';
import {DRUHY_PREKLADU, prepniPreklad, druhPrekladu, prekladOtvoru} from '../model/preklady.js';
import {MURIVO} from '../model/tvarnice.js';
import {obrysyDomu} from '../model/obrysDomu.js';
import {stenaPod} from '../model/miestoOtvoru.js';
import {jeOtvor, najdiOtvor} from '../model/otvory.js';
import {odcitaj, dlzka, vObryse} from '../model/rovina.js';
import {riadokKraja, naOs, nadviaz} from './poKraji.js';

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
const vStene = nastrojSteny({k: 'ven', kluc: 'veniec', zaklad: VENIEC0, ktore: jeMurovana, zle: 'Veniec patrí na murovanú stenu – bez steny ho kresli ako voľný (vpravo).', ukaz: ['veniec'], riadky: (h0, daj) => [cast('Materiál'), ...riadkyVenca(h0, daj)], hodnoty: hodnotyVenca,
  popis(c, w) { const von = stranaVonku(w, obrysyDomu(stenyPodlazia(c, () => true))); return 'veniec ' + mm(w.t - (von ? c.o.v.iz : 0)) + ' × ' + mm(c.o.v.v); }});
const podStenou = nastrojSteny({k: 'zak', kluc: 'zaklad', zaklad: ZAKLAD0, ktore: () => true, zle: '', ukaz: ['zaklad'], riadky: (h0, daj, m) => [cast('Materiál'), ...riadkyPasu(h0, daj, m)], hodnoty: hodnotyPasu,
  popis: c => 'základ ' + mm(c.o.v.s) + ' × ' + mm(c.o.v.v)});
// ten istý nástroj aj bez steny: od bodu k bodu; na inom venci, páse alebo pätke sa kreslenie skončí, inak ide ďalej z posledného bodu (23. 12. používateľ: „mám pätku a pás.. ako ich prepojím?“, „musím vedieť kresliť prvky aj ručne“)
//   udaje(c) → vlastný prvok bez bodov · sirka(p) → pás medzi krajmi, po ktorých sa dá kresliť · riadky(c) → panel · vyska(c) → mm · konci(c, p) → kreslenie na bode b končí
function ajVolny(kluc, N, naStene, {volby = {}, udaje, sirka, riadky, vyska, konci}) {
  const volny = o => o.sposob === 'volny', sposob = c => dole(seg('Kreslí sa', c.o.sposob, [['stena', naStene], ['volny', 'Voľný']], v => { c.K.prerus(); c.K.nastav(M => { M[kluc].sposob = v; }); }, 'data-sposob'), 'druh');
  return {...N, moznosti: {...N.moznosti, sposob: 'stena', ...volby}, volny: o => !volny(o), usek: true, vyska: c => volny(c.o) ? vyska(c) : c.pd.z,
    panel(c) { const R = volny(c.o) ? [N.panel(c)[0], riadokKraja(c.o.kraj, fn => c.K.nastav(M => fn(M[kluc]))), ...riadky(c)] : N.panel(c); return [R[0], sposob(c), ...R.slice(1)]; },
    navrh(c, body, K) { if (!volny(c.o)) return N.navrh(c, body, K); const a = body[0]; if (!a || dlzka(odcitaj(K, a)) < 10) return null; const u = udaje(c), A = a.slice(0, 2), B = K.slice(0, 2).map(Math.round), [oa, ob] = naOs([A, B], sirka(u), c.o.kraj), p = {...u, pd: c.pd.id, hl: c.hl.id, a: oa.map(Math.round), b: ob.map(Math.round)}, prvky = c.m.prvky.map(q => q.id === a.po ? {...q} : q), pred = prvky.find(q => q.id === a.po);
      if (pred && c.o.kraj) nadviaz(pred, p, sirka(u)); return {prvky: prvky.concat([p]), ids: [p.id], hotovo: true, popis: mm(dlzka(odcitaj(B, A))) + ' mm', dalej: konci(c, {...p, b: B}) ? [] : [Object.assign(B.slice(), {po: p.id})]}; },
    enter: (c, body, K) => volny(c.o) ? null : N.enter(c, body, K)};
}
const naTelese = (T, q) => T.some(t => vObryse(t.B, q));
const zaklad = ajVolny('zaklad', podStenou, 'Pod stenu', {sirka: p => p.dt ? p.dt[0] : p.s, udaje: c => ({id: noveId(c.m.prvky, 'zp'), typ: 'zpas', ...kopia(c.o.v)}), riadky: c => riadkyPasu(hodnotyPasu(f => f(c.o.v)), fn => c.K.nastav(M => fn(M.zaklad.v)), c.m), vyska: c => c.pd.z - vrchVybratych(c.o.v.z, c.m, null),
  konci: (c, p) => c.m.prvky.some(x => x.typ === 'patka' && vObryse(obdlznikPrvku(x), p.b)) || naTelese(telesaZakladov(c.m.prvky, () => 0), p.b)});
const {iz, ...VOLNY0} = VENIEC0, vrchStien = c => c.o.volny.z == null ? c.pd.h : c.o.volny.z;
const veniec = ajVolny('veniec', vStene, 'V stene', {sirka: p => p.s, volby: {volny: {s: PREDVOLENE.stena.t, z: null, ...VOLNY0}}, udaje: c => ({id: noveId(c.m.prvky, 've'), typ: 'zven', ...kopia(c.o.volny), z: vrchStien(c)}), riadky: c => riadkyVolneho(c.o.volny, fn => c.K.nastav(M => fn(M.veniec.volny)), c.pd.h), vyska: c => c.pd.z + vrchStien(c),
  konci: (c, p) => naTelese(telesaMuriva(c.m.prvky, () => 0).filter(t => t.druh === 'veniec' && t.w.pd === p.pd && t.z1 === p.z), p.b)});

// ── preklad
const volbyPrekladu = d => { const sel = h('select', {trieda: 'rp-sel', 'aria-label': 'druh prekladu', 'data-preklad': ''}, ...(d === undefined ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...[['steny', 'Podľa steny'], ...DRUHY_PREKLADU].map(([k, n]) => h('option', {value: k, selected: k === d}, n))); return sel; };
const riadokPrekladu = (d, zmen, bez = true) => { const sel = volbyPrekladu(d); if (!bez) sel.querySelector('[value=bez]').remove(); sel.addEventListener('change', () => zmen(sel.value)); return h('div', {trieda: 'rp-r'}, h('span', {}, 'Druh'), sel); };
const textPrekladu = p => (p.d === 'zb' ? 'železobetónový ' + mm(p.b) + ' × ' + mm(p.h) : p.d === 'ven' ? 'spolu s vencom' : (p.n > 1 ? p.n + ' × ' : '') + MENO_PREKLADU[p.d].toLowerCase()) + ' ' + mm(p.L);
function vloz(c, N, d) { const P = c.m.prvky.map(p => N.some(x => x.w === p) ? kopia(p) : p), bezMat = []; let zap = false; for (const {w, o} of N) { const q = P.find(p => p.id === w.id); if (!d && !MURIVO[w.mat]) { bezMat.push(w); continue; } zap = prepniPreklad(q, q.otvory.find(x => x.id === o.id), d) || zap; } return {P, bezMat, zap}; }
const preklad = {
  moznosti: {d: 'steny'}, bezCiary: true, volny: true, ukaz: ['preklad'],
  panel: c => [cast('Preklad'), dole(riadokPrekladu(c.o.d, v => c.K.nastav(M => { M.preklad.d = v; }), false), 'druh')],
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
