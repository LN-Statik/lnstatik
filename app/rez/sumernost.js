// Os súmernosti v reze väzníka aj priečnej väzby (22. 12. používateľ: „chcem os symetrie, nech sa dá zapnúť aj vypnúť… ak začnem ťahať diagonálu od stredu na jednu stranu, nech sa mi to ťahá aj na druhú“).
//   Zapnutá: každá zmena sa urobí aj zrkadlovo – uzol, koniec prúta, lom a koniec pásu, väznica (dvojica v rovnakej výške), nový aj zmazaný prút, výšky. Uzol na osi sa rozdelí: ľavý prút ide doľava, pravý doprava, zvislý ostane.
//   Čo na druhej strane náprotivok nemá, sa zmení samo. Platí len pod súmernou strechou. Voľbu si pamätá počítač (skratky.js), predvolene je vypnutá.
// Vlastník: tento súbor; zvonka osX(x) → s osi | null (nesúmerný), zmenaSumerne(m, x, q, s, z, chytit, znova(m)), zrkadlo(p), naprotivok(P, i) → index | -1, naprotiKusom(x, [drevo…], o) → [drevo…], zmazLomSumerne(m, x, q, znova).
import {nastavStyk, DRUHY, typVModeli, vyplnX, zapisVypln, fZ, prePas, zmenCely} from './druhy.js';
import {rovnaky, rovnakyKoniec} from '../model/pruty.js';
import {rozdelUzol} from '../model/vyplnZlomov.js';

const TOL = 2, STRECHA = 3;      // mm

export function osX(x) {
  if (!x.tvar.W) return null; const {N} = x.tvar.W, R = x.tvar.R || x.tvar.H, o = (N[0] + N[1]) / 2, n = R.length;
  return R.every((p, i) => Math.abs(p[0] - o - (o - R[n - 1 - i][0])) <= STRECHA && Math.abs(p[1] - R[n - 1 - i][1]) <= STRECHA) ? o : null;
}
const koniec = k => [1 - k[0], ...k.slice(1)];
const STRANA = {l: 'p', p: 'l'}, strana = o => STRANA[o] || o;
export const zrkadlo = p => ({...p, a: koniec(p.a), b: koniec(p.b), ...(p.oa ? {oa: strana(p.oa)} : {}), ...(p.ob ? {ob: strana(p.ob)} : {})});
export const naprotivok = (P, i) => { const z = P[i] && zrkadlo(P[i]); return z ? P.findIndex((q, j) => j !== i && rovnaky(q, z)) : -1; };
// kusy na druhej strane osi o, ktoré sa menia a mažú spolu s kusmi V (23. 12. používateľ: „ak je zapnutá symetria a vyberiem prvok, tak nech sa vyberie aj prvok na druhej strane“); čo náprotivok nemá, je samo
const stredS = B => { const S = B.map(q => q[0]); return (Math.min(...S) + Math.max(...S)) / 2; };
export function naprotiKusom(x, V, o) { const P = V.some(d => d.i != null) ? vyplnX(x) : [], I = new Set(V.filter(d => d.i != null).map(d => naprotivok(P, d.i))); return x.dreva.filter(k => !V.includes(k) && (k.i != null ? I.has(k.i) : V.some(d => d.i == null && d.meno === k.meno && Math.abs(stredS(k.B) + stredS(d.B) - 2 * o) < 3))); }
// pripojenie konca aj na druhej strane
export function stykSumerne(P, x, i, kon, co, v) { const j = naprotivok(P, i), k = j >= 0 && ['a', 'b'].find(k => rovnakyKoniec(P[j][k], koniec(P[i][kon]))); nastavStyk(P, x, i, kon, co, v); if (k) nastavStyk(P, x, j, k, co, co === 'o' ? strana(v) : v); }
const D = x => DRUHY[x.p.typ];

// úchop na druhej strane, ktorý zodpovedá úchopu q
function druhy(x, q, o) {
  const s2 = 2 * o - q.s, blizko = u => Math.abs(u.s - s2) <= TOL;
  if (q.prut) { const P = vyplnX(x), p = P[q.i], j = naprotivok(P, q.i), i = j >= 0 ? j : rovnaky(p, zrkadlo(p)) && Math.abs(p.a[0] - p.b[0]) > 1e-6 ? q.i : -1; if (i < 0) return null;      // súmerný prút (hambálok): druhý koniec toho istého
    const c = koniec(p[q.k]), k = ['a', 'b'].find(k => rovnakyKoniec(P[i][k], c)); return k ? {...q, i, k, s: s2} : null; }
  if (q.zv != null) return D(x).uchopy(x, {}).find(u => u.zv === 1 - q.zv && u.na === q.na) || null;
  if (q.uzol) return x.tvar.uzly[q.uzol[0]].filter(u => u.k === q.uzol && blizko(u)).map(u => ({...q, s: u.s, z: u.z}))[0] || null;
  if (q.vaznica) return D(x).uchopy(x, {}).find(u => u.vaznica && blizko(u) && Math.abs(u.z - q.z) <= TOL) || null;
  return D(x).uchopy(x, {druh: q.pas}).find(u => u.pas === q.pas && blizko(u) && !!u.lom === !!q.lom && !!u.stred === !!q.stred) || null;
}
export function zmenaSumerne(m, x, q, s, z, chytit, znova) {
  const o = osX(x); if (o == null) return D(x).zmena(m, x, q, s, z, chytit);
  if (q.vlastnost) return D(x).zmena(m, x, q, s, z, chytit);      // číslo typu platí na oboch stranách
  if (q.cely) { const P = vyplnX(x), j = naprotivok(P, q.i); return zmenCely(m, x, q, s, j < 0 ? null : {p: P[j], os: fZ(x, o)}); }
  const naOsi = Math.abs(q.s - o) <= TOL;
  if (naOsi && q.uzol) { const d = Math.abs(s - o), {S0, S1} = x.tvar.W; if (o - d < S0 || o + d > S1) return false; const f0 = fZ(x, q.s), jeTu = k => k[1] === q.uzol && Math.abs(k[0] - f0) < 1e-6;
    zapisVypln(typVModeli(m, x), vyplnX(x).map(p => { const r = {...p}; for (const [k, i] of [['a', 'b'], ['b', 'a']]) if (jeTu(p[k])) { const f = p[i][0] - f0, zn = Math.abs(f) < 1e-3 ? 0 : Math.sign(f); r[k] = [fZ(x, o + zn * d), ...p[k].slice(1)]; } return r; })); return true; }
  // stredný lom dolného pásu potiahnutý do strany sa rozdelí na dva v rovnakej výške = vodorovná časť v strede (22. 12. používateľ)
  if (naOsi && q.pas === 'dp' && q.kon == null && Math.abs(s - o) > Math.max(chytit, 100)) { if (!D(x).zmena(m, x, {...q, stred: true}, o, z, chytit)) return false; const t = typVModeli(m, x), w = Math.min(Math.abs(s - o), o - q.od - 50, q.po - o - 50), i = (t.dl || []).findIndex(k => Math.abs(k[0] - fZ(x, o)) < 1e-6); if (i < 0 || w < 50) return i >= 0; const h = t.dl[i][1]; t.dl.splice(i, 1, [fZ(x, o - w), h], [fZ(x, o + w), h]); if (x.typ.pruty) zapisVypln(t, rozdelUzol(vyplnX(x), prePas(x, 'dp'), o, o - w, o + w)); return true; }
  if (naOsi && !q.prut) return D(x).zmena(m, x, q, o, z, chytit);      // lom na osi len hore a dolu
  const q2 = druhy(x, q, o); if (q2 && (q.pas || q.vaznica)) s = q.s > o ? Math.max(o, s) : Math.min(o, s);      // lom neprejde cez os na druhú stranu
  if (!D(x).zmena(m, x, q, s, z, chytit)) return false; const y = q2 && znova(m); if (y) D(y).zmena(m, y, q2, 2 * o - s, z, chytit); return true;
}
export function zmazLomSumerne(m, x, q, znova) { const o = osX(x), q2 = o != null && Math.abs(q.s - o) > TOL ? druhy(x, q, o) : null; D(x).zmazUchop(m, x, q); const y = q2 && q2.vlastny && znova(m); if (y) D(y).zmazUchop(m, y, q2); }
