// Čo sa dá v reze chytiť a zmeniť pri jednotlivých druhoch väzby: úchopy [{kluc, s, z, pevny, nazov, zvisle? (má aj výšku), vrch?}], reťaze kót a zmena úchopu.
//   Väzník: uzly pásov (patria typu). Priečna väzba: väznice, ktoré ňou prechádzajú (posunie sa celá väznica), a prúty nakreslené v reze. Pozdĺžna väzba: jej stĺpiky a pásiky (len pohľad).
// Vlastník: tento súbor; zvonka DRUHY[typ] = {uchopy(x), retaze(x), spodok(x), zmena(model, x, kluc, s, vrch, chytit) → true, ak sa dá}, typVModeli(model, x), vyplnX(x) → [prúty].
import {uzlyZTvaru, zoznamPrutov} from '../model/vaznik.js';
import {presunUzol} from '../model/pruty.js';
import {dosadnutie} from '../model/krov.js';
import {plus, skalar} from '../model/rovina.js';

// typ v modeli (predvolený typ sa doň zapíše pri prvej zmene)
export function typVModeli(m, x) { let t = m.typy.find(q => q.id === x.typ.id); if (!t) m.typy.push(t = JSON.parse(JSON.stringify(x.typ))); return t; }
export const vyplnX = x => x.p.typ === 'vaznik' ? zoznamPrutov(x.typ, x.tvar) : (x.typ.pruty || []).map(p => ({...p}));

export const DRUHY = {
  vaznik: {uchopy: x => ['h', 'd'].flatMap(k => x.tvar.uzly[k].map((q, i) => ({kluc: k + i, s: q.s, z: q.z, pevny: !!q.pevny, nazov: k === 'h' ? 'Uzol horného pásu' : 'Uzol dolného pásu'}))),
    retaze: x => [x.tvar.uzly.h.map(q => q.s), x.tvar.uzly.d.map(q => q.s)], spodok: x => x.tvar.z0,
    zmena(m, x, kluc, s) { const k = kluc[0], i = +kluc.slice(1), t = typVModeli(m, x), {S0, S1} = x.tvar.W;
      if (!x.tvar.uzly.vlastne) { const U = uzlyZTvaru(x.tvar, k, i, s); if (U) t.uzly = U; return !!U; }
      if (!(s >= S0 && s <= S1)) return false; t.pruty = presunUzol(t.pruty, k, x.tvar.uzly[k][i].f, (s - S0) / (S1 - S0)); return true; }},
  // väznice sa ťahajú do strán aj na výšku; tesne pri krokve sa chytia na dosadnutie
  krov: {uchopy: x => x.tvar.vaznice.map(v => ({kluc: v.x.p.id, s: v.s, z: v.z - v.x.typ.v / 2, zvisle: true, vrch: v.x.p.z, pevny: false, nazov: 'Väznica ' + v.x.znacka})),
    retaze: x => [[], x.tvar.vaznice.map(v => v.s)], spodok: x => Math.min(x.tvar.zU, ...x.tvar.opory.map(o => o.zs)),
    zmena(m, x, kluc, v, vrch, chytit = 0) { const w = m.prvky.find(p => p.id === kluc), o = x.tvar.vaznice.find(q => q.x.p.id === kluc), c = o ? skalar(x.u, o.x.n) : 0; if (!w || !(v > x.tvar.S[0] && v < x.tvar.S[1]) || Math.abs(c) < 0.1) return false;
      const d = (v - o.s) * c, r = q => plus(q, o.x.n, d).map(Math.round); w.a = r(w.a); w.b = r(w.b); if (vrch != null) w.z = Math.round(vrch);
      if (chytit) { const z = dosadnutie(m.prvky, m.typy, m.podlazia, w); if (z != null && Math.abs(z - w.z) <= chytit) w.z = z; } return true; }},
  vaznica: {uchopy: () => [], retaze: x => [[], x.tvar.stlpiky], spodok: x => x.tvar.z0, zmena: () => false},
};
