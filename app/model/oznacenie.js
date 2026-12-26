// Označenie prvku na výkrese (23. 12. používateľ: „ak kliknem na veniec, nech vie, že to je veniec, a dá mi k tomu príslušné označenie“): text, ktorý patrí k stene, vencu, prekladu, základu, stĺpu, drevu… podľa stavebných a betonárskych zvyklostí. Zdroje: KRESBY.md.
//   Prvý riadok pomenuje prvok a jeho rozmer, ďalšie materiál (betón – trieda, oceľ, krytie), výstuž alebo uloženie. Čo projekt nevie (pevnosť muriva, triedu dreva), sa nepíše.
//   Odkaz popisu na prvok: popis.e = {id (prvok alebo otvor „s1:o1“), c (časť – kľúč z CASTI), k? (true = len prvý riadok)}
// Vlastník: tento súbor (čistý výpočet); zvonka CASTI {kľúč: názov časti}, castiPrvku(m, id, druh?) → [kľúč…] (čo sa na prvku dá popísať, prvé = na čo sa ukázalo), idPrvku(id vybrateľného kusa), oznacovac(m) → (e) → text | null (prvok už nie je; drevo a telesá sa rátajú raz a len keď treba). Texty popisov po zmene modelu drží kotvaPopisu.js.
import {odcitaj, jednotkovy, kolmy, dlzka, skalar, vektorovy} from './rovina.js';
import {drevaModelu} from './dreva.js';
import {textVysky} from './kresbaTvary.js';
import {jeDrevena, typSteny} from './typSteny.js';
import {znackaSteny} from './drevostena.js';
import {jeOtvor, najdiOtvor} from './otvory.js';
import {jePlocha, rozlozPlochu} from './strecha.js';
import {jePom, rozlozId} from './pomurnica.js';
import {jeCast, rozlozCast} from './liatyBeton.js';
import {casti} from './castiPoStene.js';
import {MURIVO} from './tvarnice.js';
import {KRYTIE, VENIEC0} from './veniec.js';
import {prekladOtvoru, druhPrekladu} from './preklady.js';
import {stranaVonku} from './murivo.js';
import {obrysyDomu} from './obrysDomu.js';
import {profil} from './profily.js';
import {vyskaStlpa} from './stlp.js';
import {skara, vrchZakladu} from './zaklady.js';
import {typStropu} from './strop.js';
import {typKrovu, typVaznice} from './krov.js';
import {typVaznika} from './vaznik.js';
import {nazovDruhu, predpona, vrstvy, znackaTypu} from './druhy.js';
import {druhStuzenia} from './stuzenie.js';
import {skladbaPrvku, jadroPrvku} from './skladbyProjektu.js';
import {sJadrom, popisVrstvy} from './skladba.js';

export const CASTI = {stena: 'stena', pom: 'pomúrnica', veniec: 'veniec', preklad: 'preklad', zaklad: 'základ', otvor: 'okno / dvere', prvok: 'prvok', skladba: 'skladba'};
const mm = v => Math.round(v).toLocaleString('sk-SK'), des = v => String(v).replace('.', ','), x = (a, b) => mm(a) + ' × ' + mm(b), VYSTUZ = 'B500B, krytie ' + KRYTIE;
const vystuz = v => [v.n + ' ø' + v.d + ', strmienky ø' + v.ds + ' po ' + mm(v.as)], BETON = {ocel: 'Oceľový', beton: 'ŽB', drevo: 'Drevený'};

const DRUHY = {      // druh prvku → riadky textu; k = {m, V (drevá), pd (podlažie)}
  stlp(p, k) { const f = profil(p.pf), v = mm(vyskaStlpa(p, k.pd, k.m.prvky)); return [BETON[p.mat || 'drevo'] + ' stĺp ' + (f ? f.n : p.kruh ? 'ø' + mm(p.s[0]) : x(...p.s)), [p.c, 'výška ' + v].filter(Boolean).join(', ')]; },
  nosnik(p) { const f = profil(p.pf); return [BETON[p.mat] + (p.mat === 'beton' ? ' prievlak ' : ' nosník ') + (f ? f.n : x(...p.s)), [p.c, 'dĺžka ' + mm(dlzka(odcitaj(p.b, p.a)))].filter(Boolean).join(', ')]; },
  patka: (p, k) => ['Základová pätka ' + p.s.map(mm).join(' × ') + ' × ' + mm(p.v), p.c + ', základová škára ' + textVysky(k.pd.z - skara(p, vrchZakladu(k.m.prvky, p)))], zpas: (p, k) => zaklad(p, p, k), zven: (p, k) => veniec(p, k),
  zdoska: (p, k) => ['Základová doska hr. ' + mm(p.v), p.c + ', horná hrana ' + textVysky(k.pd.z - p.z)],
  sdoska: p => p.d === 'zb' ? ['ŽB doska hr. ' + mm(p.v), p.c + ', B500B'] : ['Keramický strop hr. ' + mm(p.v), 'nosníky po ' + mm(p.roz) + ', vložky ' + mm(p.v - p.nad), 'nadbetónovanie ' + mm(p.nad) + ', ' + p.c],
  strop(p, k) { const t = typStropu(k.m.typy, p.tid), v = skladbaPrvku(k.m, p); return ['Stropnice ' + x(t.b, t.h) + ' po ' + mm(t.roz), ...(t.zaklop && !v ? ['záklop ' + mm(t.zaklop)] : [])]; },
  otvorStropu: p => [{schody: 'Otvor pre schodisko', komin: 'Otvor pre komín', vylez: 'Stropný výlez'}[p.d] + ' ' + x(...p.s)],
  komin: p => ['Komín ' + x(...p.s)], stresneOkno: p => ['Strešné okno ' + x(...p.s)], prut: p => ['Prút ' + x(...p.s)],
  strecha(p) { const U = [...new Set(p.hrany.filter(h => h.d !== 'stit').map(h => h.u))]; return ['Strešná rovina, sklon ' + U.map(u => des(u) + '°').join(' / ')]; },
  vaznik(p, k) { const v = k.x(p), t = typVaznika(k.m.typy, p.tid), n = pocet(k, v); return [nazovDruhu(predpona(p.tid)) + ' ' + (v && v.znacka || p.tid), ['hr. ' + mm(t.t) + (vrstvy(t, p) > 1 ? ' × ' + vrstvy(t, p) : ''), v && v.tvar ? 'dĺžka ' + mm(v.tvar.S[1] - v.tvar.S[0]) : '', po(k, p), n > 1 ? n + ' ks' : ''].filter(Boolean).join(', ')]; },
  krov(p, k) { const v = k.x(p), t = typKrovu(k.m.typy, p.tid), d = predpona(p.tid); return [(d === 'K' ? 'Krokva' : nazovDruhu(d)) + ' ' + x(t.ks, t.kv), [po(k, p), v && v.znacka && v.znacka !== znackaTypu(p.tid) ? v.znacka : ''].filter(Boolean).join(', ')]; },
  vaznica(p, k) { const t = typVaznice(k.m.typy, p.tid); return ['Väznica ' + x(t.s, t.v), ...(t.stlpiky ? ['stĺpiky ' + x(t.ss, t.sv) + ' po ' + mm(t.roz)] : [])]; },
  stuz(p) { const q = druhStuzenia(p.d); return [q[1] + ' ' + p.s[0] + ' × ' + p.s[1] + ' ' + p.tr, q[2]]; },
  panel(p, k) { const v = k.x(p); return [nazovDruhu(predpona(p.tid)) + ' ' + (v && v.znacka || p.tid)]; },
};
const pocet = (k, v) => v && v.znacka ? k.V().filter(y => y.znacka === v.znacka).length : 0;
// rozostup rovnobežného radu toho istého typu: „po 900“, len keď je k susedom rovnaký
function po(k, p) { const u = jednotkovy(odcitaj(p.b, p.a)), n = kolmy(u), D = k.m.prvky.filter(q => q !== p && q.typ === p.typ && q.tid === p.tid && q.pd === p.pd && Math.abs(vektorovy(u, jednotkovy(odcitaj(q.b, q.a)))) < 0.01).map(q => skalar(odcitaj(q.a, p.a), n)), vedla = [Math.min(...D.filter(d => d > 1)), -Math.max(...D.filter(d => d < -1))].filter(Number.isFinite).map(Math.round); return vedla.length && Math.max(...vedla) - Math.min(...vedla) <= 5 ? 'po ' + mm(vedla[0]) : ''; }

function stena(w, k) {
  if (jeDrevena(w)) { const t = typSteny(k.m.typy, w.tid); return [t.n + ' ' + znackaSteny(w, k.m.typy), 'rám ' + x(t.b, t.h) + ' po ' + mm(t.roz)]; }
  const M = MURIVO[w.mat], P = w.poz ? ['požiarna odolnosť ' + w.poz] : []; if (!M) return ['Stena hr. ' + mm(w.t), ...P]; return [w.mat === 'zb' ? 'ŽB stena hr. ' + mm(w.t) : 'Murivo ' + M.z + ' hr. ' + mm(w.t), ...(w.fb || w.malta ? [[w.fb ? 'P' + des(w.fb) : '', w.malta ? 'malta ' + w.malta : ''].filter(Boolean).join(', ')] : []), ...P];
}
const pom = w => [w.pom.kusy ? 'Pomúrnica ' + [...new Set(w.pom.kusy.map(q => x(q.s, q.v)))].join(' a ') : 'Pomúrnica ' + x(w.pom.s, w.pom.v)];
function veniec(p, k, i = 0) {
  if (p.typ === 'sdoska') return ['ŽB veniec v strope, výška ' + mm(p.v), ...vystuz(p.ven), p.c + ', ' + VYSTUZ];
  if (p.typ === 'zven') return ['ŽB veniec ' + x(p.s, p.v), ...vystuz(p), p.c + ', ' + VYSTUZ];
  const q = (casti(p.ven)[i] || casti(p.ven)[0]).q, b = p.t - (stranaVonku(p, k.domy(p.pd)) ? q.iz : 0); return ['ŽB veniec ' + x(b, q.v), ...vystuz(q), q.c + ', ' + VYSTUZ];
}
const zaklad = (p, q, k, i = 0) => ['Základový pás ' + x(q.s, q.v), ...(q.dt ? ['múrik z debniacich tvárnic ' + x(...q.dt)] : []), q.c + ', základová škára ' + textVysky(k.pd.z - skara(q, vrchZakladu(k.m.prvky, p, i)))];      // q = údaje pásu (stena.zak alebo voľný pás sám)
function preklad({w, o}, k) {
  const p = prekladOtvoru(w, o, {von: stranaVonku(w, k.domy(w.pd)), L: dlzka(odcitaj(w.b, w.a))}); if (!p) return null; const ul = 'uloženie ' + mm(Math.min(o.s - p.S[0], p.S[1] - o.s - o.w)); if (p.d === 'ven') return ['Preklad je súčasť venca'];
  if (p.d === 'zb') return ['ŽB preklad ' + x(p.b, p.h) + ', dĺžka ' + mm(p.L), (w.ven || VENIEC0).c + ', B500B, ' + ul]; return [(p.n > 1 ? p.n + ' × ' : '') + (p.d === 'np' ? 'pórobetónový' : p.d === 'pl' ? 'keramický plochý' : 'keramický') + ' preklad ' + x(p.b, p.h) + ', dĺžka ' + mm(p.L), ul + (p.iz ? ', tepelná izolácia ' + mm(p.iz) : '')];
}
const otvor = ({o}) => [(o.d === 'okno' ? 'Okno ' : 'Dvere ') + x(o.w, o.h), ...(o.d === 'okno' ? ['parapet ' + mm(o.p)] : [])];
const skladba = (p, k) => { const s = skladbaPrvku(k.m, p); return s && s.vrstvy.length ? [s.n || 'Skladba', ...sJadrom(s, jadroPrvku(k.m, p)).map(v => popisVrstvy(v, s.d))] : null; };

// prvok, ktorému patrí vybrateľný kus: plocha strechy → strecha, kus pomúrnice, veniec a základ → stena; otvor ostane otvorom
export const idPrvku = id => jePlocha(id) ? rozlozPlochu(id).strecha : jePom(id) ? rozlozId(id).stena : jeCast(id) ? rozlozCast(id).prvok : id;
// časti, ktoré sa na prvku dajú popísať: prvá je tá, na ktorú sa ukázalo (druh telesa pod kurzorom)
export function castiPrvku(m, id, druh = null) {
  const N = jeOtvor(id) ? najdiOtvor(m.prvky, id) : null, p = N ? N.w : m.prvky.find(q => q.id === id); if (!p) return [];
  const L = N ? ['otvor', ...(!jeDrevena(p) && druhPrekladu(p, N.o) ? ['preklad'] : []), 'stena'] : p.typ === 'stena' ? ['stena'] : DRUHY[p.typ] ? ['prvok'] : []; if (p.typ === 'stena') { if (p.pom && !jeDrevena(p)) L.push('pom'); if (p.zak) L.push('zaklad'); } if (p.ven) L.push('veniec'); if (skladbaPrvku(m, p)) L.push('skladba');
  const prva = {dt: 'zaklad', opl: 'skladba', laty: 'skladba', dstena: 'stena'}[druh] || (DRUHY[druh] ? 'prvok' : druh); return L.includes(prva) ? [prva, ...L.filter(c => c !== prva)] : L;
}
export function oznacovac(m) {
  let V = null; const domy = new Map(), pod = id => m.podlazia.find(q => q.id === id) || m.podlazia[0], drevo = () => V || (V = drevaModelu(m.prvky, m.typy, m.podlazia));
  const spolu = {m, V: drevo, x: p => drevo().find(q => q.p.id === p.id), domy: pd => domy.get(pd) || domy.set(pd, obrysyDomu(m.prvky.filter(w => w.typ === 'stena' && w.pd === pd))).get(pd)};
  return e => { const N = jeOtvor(e.id) ? najdiOtvor(m.prvky, e.id) : null, p = N ? N.w : m.prvky.find(q => q.id === e.id); if (!p || jeOtvor(e.id) && !N) return null; const k = {...spolu, pd: pod(p.pd)};
    const L = e.c === 'otvor' ? N && otvor(N) : e.c === 'preklad' ? N && preklad(N, k) : e.c === 'pom' ? p.pom && pom(p) : e.c === 'veniec' ? p.ven && veniec(p, k, e.i) : e.c === 'zaklad' ? p.zak && (c => zaklad(p, c.q, k, c.i))(casti(p.zak)[e.i || 0] || casti(p.zak)[0]) : e.c === 'skladba' ? skladba(p, k) : p.typ === 'stena' ? stena(p, k) : DRUHY[p.typ] && DRUHY[p.typ](p, k); if (!L) return null; const T = L.filter(Boolean); T[0] = T[0][0].toUpperCase() + T[0].slice(1); return (e.k ? T.slice(0, 1) : T).join('\n'); };
}
