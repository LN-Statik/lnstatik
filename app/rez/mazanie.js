// Delete v reze väzby: čo sa dá kliknúť, to sa dá zmazať (23. 12. používateľ: „pre hociktorý prvok, na ktorý viem kliknúť, chcem vedieť proste vymazať s Delete“).
//   Bod v ruke alebo vybratý: vlastný lom zmizne · uzol výplne zmaže svoje prúty · koniec pásu a delenie sa vrátia na automatické · väznica zmizne. Kus: nakreslený prút ide zo zoznamu výplne, ostatné kusy do typ.bez (model/zmazaneKusy.js), celá voliteľná časť krovu sa vypne, pomúrnica a väznica sú prvky modelu.
//   So zapnutou osou súmernosti aj zrkadlovo. Posledný kus väzby sa v reze nezmaže – prázdnu väzbu by nebolo čím vybrať.
// Vlastník: tento súbor; zvonka zmazanieVRezu({x, D (druhy.js), vyber, q (úchop | null), os (s osi | null), znova}) → {zmen(m)} | {preco} | null (nič nie je vybraté).
import {typVModeli, vyplnX, zapisVypln, zmazDruh, nastavPresah, vybrateKusy, drevoZvislice} from './druhy.js';
import {naprotivok, naprotiKusom, zmazLomSumerne} from './sumernost.js';
import {zmazKusy} from '../model/zmazaneKusy.js';
import {zmazVybrate} from '../model/zmazanie.js';

const TOL = 3;
const prvky = ids => ({zmen: m => zmazVybrate(m, ids)});
export function zmazanieVRezu({x, D, vyber, q, os, znova}) {
  const P = x.tvar.W ? vyplnX(x) : [], bezPrutov = I => { const L = new Set(I.flatMap(i => [i, os == null ? -1 : naprotivok(P, i)]).filter(i => i >= 0)); return m => zapisVypln(typVModeli(m, x), P.filter((_, i) => !L.has(i))); };
  // bez koncovej zvislice by si automatická výplň hľadala iné uzly – ostatné prúty však ostanú, kde sú
  const bezKusov = (m, L) => { const t = typVModeli(m, x); if (x.p.typ === 'vaznik' && !t.pruty && L.some(d => d.meno === 'zv')) zapisVypln(t, vyplnX(x)); zmazKusy(t, x, L); };
  if (q) {
    if (q.zv != null) { const d = drevoZvislice(x, q), L = [d, ...(os == null ? [] : naprotiKusom(x, [d], os))]; return {zmen: m => bezKusov(m, L)}; }
    if (q.vlastny) return {zmen: m => os == null ? D.zmazUchop(m, x, q) : zmazLomSumerne(m, x, q, znova)}; if (q.lom) return {preco: 'Zlom robí strecha – uprav ju v pôdoryse.'}; if (q.vaznica) return prvky([q.kluc]);
    if (q.uzol) { const I = x.dreva.filter(d => d.i != null && d.uz && d.uz.some(u => Math.hypot(u[0] - q.s, u[1] - q.z) < TOL)).map(d => d.i); return I.length ? {zmen: bezPrutov(I)} : null; }
    if (q.kon != null && q.pas) return x.tvar.presah ? {zmen: m => { for (const i of os == null ? [q.kon] : [0, 1]) nastavPresah(m, x, q.pas, i, null); }} : null; if (q.spoj) return {zmen: m => { delete typVModeli(m, x)[q.spoj.pas === 'hp' ? 'sh' : 'sd']; }};
  }
  if (vyber.prut != null && !vyber.viac) return {zmen: bezPrutov([vyber.prut])}; const {druh, viac, opora} = vyber; if (!druh && !viac) return null;
  if (druh === 'pom') return prvky(opora ? [opora] : x.tvar.opory.filter(o => o.pom).map(o => o.id)); if (druh === 'vaz') return prvky(opora ? [opora] : x.tvar.vaznice.map(v => v.x.p.id)); if (druh === 'väznica') return prvky([x.p.id]);
  const V = vybrateKusy(x, D, vyber), K = os == null ? V : [...V, ...naprotiKusom(x, V, os)]; if (!K.length) return null; if (K.length === x.dreva.length) return {preco: 'Posledný kus – celú väzbu zmaž v pôdoryse.'};
  const cele = druh && x.dreva.filter(d => D.druhDreva(d) === druh).length === K.length ? zmazDruh(x, druh) : null, I = K.filter(d => d.i != null).map(d => d.i), Z = K.filter(d => d.i == null);
  return {zmen(m) { if (cele && x.p.typ !== 'vaznik') return cele(m); if (I.length) bezPrutov(I)(m); if (Z.length) bezKusov(m, Z); }};
}
