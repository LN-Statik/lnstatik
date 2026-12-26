// Nástroj Opláštenie: klik na stenu alebo väzník ho z tej strany oplášti doskami (OSB, preglejka), ďalší klik na oplášteném mieste dosky zruší. V 3D strana, na ktorú sa pozerám, v pôdoryse strana pri kurzore; Tab = obe strany naraz.
//   Dosky patria prvku (stena.op, vaznik.op – model/dosky.js); skladbu typu nemenia.
// Vlastník: tento súbor; zvonka OPLASTENIE_UI (len nástroj, vlastný prvok nemá).
import {cast, seg, dole} from '../zakazka/polia.js';
import {vyberDosky, riadkyDosky} from '../zakazka/doskyPanel.js';
import {DOSKA, poleVaznika} from '../model/dosky.js';
import {vonkajsia} from '../model/drevostena.js';
import {typSteny} from '../model/typSteny.js';
import {vrstvyStrany} from '../model/oplastenie.js';
import {jeKladena} from '../model/latky.js';
import {odcitaj, jednotkovy, kolmy, skalar, vObryse} from '../model/rovina.js';

const kopia = q => JSON.parse(JSON.stringify(q)), nazovDosky = v => (v.k === 'osb' ? 'OSB ' : 'Preglejka ') + v.t;
// na ktorej strane prvku (1 vľavo, −1 vpravo od smeru a → b) je kurzor: v 3D tá, na ktorú sa pozerám
function stranaPod(c, p, K) { const n = kolmy(jednotkovy(odcitaj(p.b, p.a))), L = c.pohlad === '3d' && c.luc(); if (L) { const d = skalar(L.d, n); if (Math.abs(d) > 0.02) return d < 0 ? 1 : -1; } return skalar(odcitaj(K, p.a), n) >= 0 ? 1 : -1; }

// stena alebo väzník, ktorého poľom prechádza pohľad pod kurzorom (aj medzi stojkami a diagonálami); v pôdoryse najbližší k bodu
function podKurzorom(c, K) {
  const L = c.pohlad === '3d' && c.luc(); let naj = null;
  for (const x of c.dreva()) { const p = x.p, stena = p.typ === 'stena'; if (!x.tvar || !(stena || p.typ === 'vaznik') || !c.Z.viditelny(p, stena ? 'dstena' : 'vaznik')) continue; const n = kolmy(x.u), [s0, s1] = x.tvar.S; let t;
    if (L) { const dn = skalar(L.d, n); if (Math.abs(dn) < 0.02) continue; t = skalar(odcitaj(p.a, L.o), n) / dn; if (t <= 0) continue; const X = L.o.map((v, i) => v + L.d[i] * t), s = skalar(odcitaj(X, p.a), x.u), z = X[2] - x.tvar.z0; if (stena ? s < s0 || s > s1 || z < 0 || z > p.v : !vObryse(poleVaznika(x), [s, z])) continue; }
    else { if (p.pd !== c.pd.id) continue; const s = skalar(odcitaj(K, p.a), x.u); t = Math.abs(skalar(odcitaj(K, p.a), n)); if (s < s0 - 50 || s > s1 + 50 || t > x.sirka / 2 + c.naMm(12)) continue; if (stena) t -= 1e-3; }
    if (!naj || t < naj.t) naj = {p, t}; }
  return naj && naj.p;
}
function navrh(c, body, K) {
  const p = podKurzorom(c, K); if (!p) return {chyba: 'Ukáž na drevenú stenu alebo väzník.'};
  const zn = stranaPod(c, p, K), stena = p.typ === 'stena', von = stena && vonkajsia(p, c.m.prvky.filter(q => q.typ === 'stena')), k = stena ? (zn === von ? 'von' : 'dnu') : zn > 0 ? 'l' : 'p', druha = {von: 'dnu', dnu: 'von', l: 'p', p: 'l'}[k], typ = stena && typSteny(c.m.typy, p.tid);
  const ma = s => stena ? vrstvyStrany(p, typ, s, c.m.zadanie.skladby).find(v => jeKladena(v.k)) : p.op && p.op[s], nova = kopia(c.o.v), jeTu = ma(k), rovnaka = jeTu && jeTu.k === nova.k && jeTu.t === nova.t, q = kopia(p); q.op = {...q.op};
  for (const s of c.o.obe ? [k, druha] : [k]) { if (!rovnaka) q.op[s] = nova; else if (stena && typ.skl) q.op[s] = null; else delete q.op[s]; } if (!Object.keys(q.op).length) delete q.op;
  const kde = c.o.obe ? 'obe strany' : {von: 'zvonka', dnu: 'zvnútra', l: 'z tejto strany', p: 'z tejto strany'}[k]; return {prvky: c.m.prvky.map(x => x === p ? q : x), ids: [], nad: p.id, hotovo: true, popis: nazovDosky(nova) + ' · ' + kde + (rovnaka ? ' – zrušiť' : '')};
}
export const OPLASTENIE_UI = {typ: 'oplastenie', nazov: 'Opláštenie', nastroje: {oplast: {
  moznosti: {v: DOSKA(), obe: false}, ukaz: ['opl'], bezCiary: true, volny: true, navrh, tab: o => { o.obe = !o.obe; },
  panel(c) { const daj = fn => c.K.nastav(M => fn(M.oplast)); return [cast('Doska'), dole(vyberDosky('Materiál', c.o.v, {bez: false, zmen: v => daj(o => { o.v = v; })}), 'druh'), ...riadkyDosky(c.o.v, fn => daj(o => { o.v = kopia(o.v); fn(o.v); })), dole(seg('Strana', c.o.obe ? 'obe' : 'jedna', [['jedna', 'Pri kurzore'], ['obe', 'Obe']], x => daj(o => { o.obe = x === 'obe'; }), 'data-strana-dosky'), 'drz')]; },
}}};
