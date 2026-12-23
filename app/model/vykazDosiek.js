// Výkaz toho, čo sa z dreva a dosiek zo skladieb vyrába a predáva: OSB a preglejka (m², celé dosky z plánu rezania, sponky), debnenie a obklad v m², laty a oceľové pásky v bežných metroch. Ostatné vrstvy skladieb sú len tiaž.
//   Vrstvy pod stropnicami a krokvami sa nekreslia, rátajú sa z plochy.
// Vlastník: tento súbor (čistý výpočet); zvonka vykazDosiek(m, V) → [{n (názov), t, plocha (m²) | bm (bežné metre lát), dosiek?, f? [šírka, dĺžka], sponiek?}], plochaStrechy(r) → m² (šikmá plocha aj s presahmi).
import {plocha as plochaB} from './rovina.js';
import {strany} from './skladba.js';
import {vModeli, jeKladena} from './latky.js';
import {obdlznikPrvku} from './otoceny.js';
import {plochyStrechy} from './strecha.js';
import {vrstvySteny} from './oplastenie.js';
import {latySteny, drevoStrechy} from './latovanie.js';
import {plochyDosiek, suhrnDosiek} from './dosky.js';
import {najdiSkladbu} from './skladbyProjektu.js';

export function vykazDosiek(m, V) {
  const M = new Map(), pridaj = (n, t, o) => { const k = n + '|' + t, q = M.get(k) || M.set(k, {n, t}).get(k); for (const [c, v] of Object.entries(o)) q[c] = (q[c] || 0) + v; }, skladby = (m.zadanie || {}).skladby || [], nase = v => v.t > 0 && vModeli(v.k) && !jeKladena(v.k), dlzka = D => D.reduce((a, d) => a + d.rozmer.L, 0);
  const lata = (v, mm) => pridaj((v.m || 'Laty') + ' ' + v.b + ' × ' + String(v.t).replace('.', ','), v.t, {bm: mm / 1000}), zPlochy = (v, P) => v.b ? lata(v, P / v.roz * 1e6) : pridaj(v.m, v.t, {plocha: P});
  for (const x of V) { const w = x.p; for (const d of x.dreva || []) if (d.ocel) pridaj('Zavetrovacia páska ' + d.rozmer.b + ' × ' + String(d.rozmer.a).replace('.', ','), d.rozmer.a, {bm: d.rozmer.L / 1000}); if (w.typ === 'stena' && x.konce) for (const q of vrstvySteny(x, V, skladby)) if (nase(q.v)) q.v.b ? lata(q.v, dlzka(latySteny(x, q))) : pridaj(q.v.m, q.t, {plocha: q.plocha});
    if (w.typ !== 'strop' || !x.typ.skl) continue; const s = najdiSkladbu(m, x.typ.skl), P = Math.max(0, Math.abs(plochaB(w.body)) - x.otvory.reduce((a, o) => a + Math.abs(plochaB(obdlznikPrvku(o))), 0)) / 1e6; if (s) for (const v of s.vrstvy) if (nase(v)) zPlochy(v, P); }
  for (const r of m.prvky) { const s = r.typ === 'strecha' && najdiSkladbu(m, r.skl); if (!s) continue; const p = m.podlazia.find(q => q.id === r.pd) || m.podlazia[0]; for (const {v, dreva} of drevoStrechy(r, p.z + p.h + (r.dz || 0), V, s)) if (nase(v)) v.b ? lata(v, dlzka(dreva)) : pridaj(v.m, v.t, {plocha: dreva.reduce((a, d) => a + d.plocha, 0)}); for (const v of strany(s).dnu) if (nase(v)) zPlochy(v, plochaStrechy(r)); }
  const dosky = suhrnDosiek(plochyDosiek(m, V)).map(q => ({n: q.n, t: q.t, plocha: q.m2, dosiek: q.dosiek, f: q.f, sponiek: q.sponiek}));
  return [...dosky, ...M.values()].map(q => ({...q, ...(q.plocha != null ? {plocha: Math.round(q.plocha * 10) / 10} : {}), ...(q.bm ? {bm: Math.round(q.bm)} : {})}));
}
export const plochaStrechy = r => { const R = plochyStrechy(r, 0); return R.chyba ? 0 : R.plochy.reduce((a, f) => a + Math.abs(plochaB(f.body)) * Math.hypot(1, f.rov[0], f.rov[1]), 0) / 1e6; };
