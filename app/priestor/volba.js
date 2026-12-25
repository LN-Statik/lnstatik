// Čo je práve zvolené: časť kruhu, nástroj, jeho druh, rozmer a miesto držania, otvorený panel a pohľad. Jediné miesto, kde sa to mení; časti obrazovky sa len prekreslia.
//   Každý nástroj si pamätá svoj druh, každý materiál svoj naposledy zvolený druh a každý druh svoj rozmer.
// Vlastník: tento súbor; zvonka volba() → V {naZmenu(fn), nastroj (kľúč | null), cast, otvorene (je stĺpec nástrojov vidno), vlavo, vpravo (otvorený panel | null), pohlad, pom, materialy (je zoznam otvorený), podlazia [zhora nadol], podlazie a akcie nižšie}.
import {CASTI, NASTROJE, DRUHY, KROKY, KRATKO, RAMY} from './nastroje.js';

const castNastroja = k => Object.keys(CASTI).find(c => CASTI[c].skupiny.flat().some(q => q.k === k)), holy = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const STRECHA = 'Strecha', ZAKLADY = 'Základy', castPodlazia = n => n === STRECHA ? 'strecha' : n === ZAKLADY ? 'zaklady' : 'stavba';
export const POHLADY = [['3d', '3D'], ['2d', '2D'], ['vykres', 'Report']];

export function volba() {
  const P = [], druh = {}, posledny = {}, rozmer = {}, miesto = {}, vlastne = {}, zmena = () => P.forEach(f => f());
  const podlaCasti = () => { if (['zaklady', 'stavba', 'strecha'].includes(V.cast) && castPodlazia(V.podlazie) !== V.cast) V.podlazie = V.cast === 'strecha' ? STRECHA : V.cast === 'zaklady' ? ZAKLADY : V.podlazia[1]; };
  const V = {nastroj: null, cast: 'stavba', stlpec: true, vlavo: null, vpravo: null, pohlad: '3d', materialy: false, podlazia: [STRECHA, '1.NP', ZAKLADY], podlazie: '1.NP', pom: {chyt: true, orto: true, uhol: false, zdom: false}, naZmenu: f => { P.push(f); f(); },
    get otvorene() { return V.stlpec; }, get nazov() { return (NASTROJE.find(q => q.k === V.nastroj) || {n: ''}).n; },
    // ── zvolený druh
    druhy: () => DRUHY[V.nastroj] || [], druh: () => druh[V.nastroj] || 0, coJe: () => V.druhy()[V.druh()] || {n: '', r: null, a: 0, p: null}, kroky: () => KROKY[V.nastroj] || [['', V.druhy().map((_, i) => i)]],
    krok: () => V.kroky().findIndex(q => q[1].includes(V.druh())), ramy: () => (RAMY[V.nastroj] || {})[V.druh()] || null, kratko: i => V.nastroj === 'stlp' && i === 4 ? 'Hranatý' : KRATKO[V.druhy()[i].n] || V.druhy()[i].n,
    // ── rozmery: tie z appky a k nim vlastné, ktoré napísal
    rozmery() { const r = V.coJe().r; return r && (vlastne[V.nastroj + V.druh()] || r); }, rozmer: () => rozmer[V.nastroj + V.druh()] ?? V.coJe().a, dajRozmer(i) { rozmer[V.nastroj + V.druh()] = i; },
    pridajRozmer(t) { const k = V.nastroj + V.druh(), R = [...V.rozmery()], cislo = x => parseFloat(x.replace(/[^\d,]/g, '').replace(',', '.')); if (!R.includes(t)) { const j = R.findIndex(x => cislo(x) > cislo(t)); R.splice(j < 0 ? R.length : j, 0, t); vlastne[k] = R; } rozmer[k] = R.indexOf(t); zmena(); },
    miesto() { const p = V.coJe().p; return p ? miesto[V.nastroj] ?? p.a : null; }, dajMiesto(i) { miesto[V.nastroj] = i; zmena(); },
    // ── podlažia zhora nadol; zvolené podlažie a časť kruhu idú spolu
    vyberPodlazie(n) { V.podlazie = n; V.cast = castPodlazia(n); V.materialy = false; zmena(); }, pridajPodlazie() { const n = V.podlazia.length - 1 + '.NP'; V.podlazia.splice(1, 0, n); V.vyberPodlazie(n); },
    daSaOdobrat: n => V.podlazia.length > 3 && n === V.podlazia[1], odoberPodlazie(n) { V.podlazia = V.podlazia.filter(x => x !== n); V.vyberPodlazie(V.podlazia[1]); },
    // ── akcie
    vyberCast(k) { const je = V.cast === k && V.otvorene; V.cast = k; V.stlpec = !je; V.materialy = false; podlaCasti(); zmena(); },
    vyberNastroj(k) { V.nastroj = k === V.nastroj ? null : k; V.materialy = false; zmena(); }, koniec() { V.nastroj = null; V.materialy = false; zmena(); },
    vyberDruh(i, typ = null) { (posledny[V.nastroj] ||= {}); druh[V.nastroj] = i; posledny[V.nastroj][V.krok()] = i; if (typ != null) V.dajRozmer(typ); V.materialy = false; zmena(); },
    vyberKrok(j) { if (j !== V.krok()) druh[V.nastroj] = (posledny[V.nastroj] || {})[j] ?? V.kroky()[j][1][0]; V.materialy = false; zmena(); },
    ukazMaterialy(on = !V.materialy) { if (on !== V.materialy) { V.materialy = on; zmena(); } }, prepniPomocku(k) { V.pom[k] = !V.pom[k]; zmena(); },
    panelVlavo(k) { V.vlavo = V.vlavo === k ? null : k; V.materialy = false; zmena(); }, panelVpravo(k) { V.vpravo = V.vpravo === k ? null : k; zmena(); }, vyberPohlad(k) { V.pohlad = k; zmena(); },
    // ── príkaz: nájde nástroj, druh (tehla = stena z tehly) aj pohľad, bez dĺžňov a mäkčeňov
    najdi(t) {
      const h = holy(t.trim()), O = []; if (!h) return O; const pozri = (n, x, v = 0) => { const m = holy(n), a = m.startsWith(h) ? 0 : m.split(/[ ,]+/).some(w => w.startsWith(h)) ? 1 : 9; if (a < 9 && !O.some(o => o.n === n)) O.push({n, ...x, a: a + v}); };
      for (const [pohlad, n] of POHLADY) pozri(n, {pohlad});
      for (const podlazie of V.podlazia) pozri(podlazie, {podlazie});
      for (const q of NASTROJE) { pozri(q.n, {k: q.k}); const D = DRUHY[q.k] || []; if (D.length > 1) D.forEach((x, i) => pozri(`${q.n}, ${/^[A-ZŽ]{2}/.test(x.n) ? x.n : x.n.toLowerCase()}`, {k: q.k, i}, 0.5)); }
      return O.sort((a, b) => a.a - b.a).slice(0, 7);
    },
    urob(o) { if (o.pohlad) return V.vyberPohlad(o.pohlad); if (o.podlazie) return V.vyberPodlazie(o.podlazie); const c = castNastroja(o.k); if (c) { V.cast = c; V.stlpec = true; podlaCasti(); } V.vlavo = null; V.nastroj = o.k; if (o.i != null) V.vyberDruh(o.i); else zmena(); }};
  return V;
}
