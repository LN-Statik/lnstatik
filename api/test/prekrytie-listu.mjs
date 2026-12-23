// Pôdorys krovu na liste: čo sa na ňom prekrýva – popisy, čísla a značky spojov (23. 12. používateľ: „zakrývajú sa aj texty, to je chyba“).
// Vlastník: tento súbor; zvonka prekrytia(model, výsledok spojov, mierka) → {popisov, znaciek, textZnacka, textText, znackaZnacka: [čo s čím], biele (vyplnené bielou pod značkami)}.
import {zdroj} from '../../app/model/vykresy/zdroj.js';
import {tvaryPohladu} from '../../app/model/vykresy/pohlad.js';
import {znackySpojov, tvarySpojov} from '../../app/model/vykresy/spoje.js';
import {novyVykres} from '../../app/model/vykresy/udaje.js';
import {sirka} from '../../app/model/vykresy/pismo.js';
import {ram, ramTextu, hlbka} from '../../app/model/ramy.js';

const DOTYK = 0.5;      // mm na papieri: značka sa berie ako štvorec, jej kresba v rohoch prázdna
export function prekrytia(m, R, mierka, pd = 'p1') {
  const V = novyVykres(), Z = zdroj(m), v = {id: 'v1', typ: 'pohlad', druh: 'podorys', pd, rez: null, o: [0, 0], m: mierka, c: null, skry: ['pomocna'], styl: 'cb', n: null}; Z.spoje = R; const O = tvaryPohladu(Z, V, v), S = znackySpojov(Z, v);
  const zn = S.L.map(q => ({t: q.kod, R: ram([q.x / mierka, q.y / mierka], q.uhol * Math.PI / 180, S.r / mierka)})), T = O.T.filter(q => q.t != null && q.t.trim()).map(q => ({t: q.t, R: ramTextu({p: q.p, u: q.u, vp: q.em, zar: q.zar}, sirka(q.t, q.em, q.rez))}));
  const cez = (A, B, ine = false) => A.flatMap((a, i) => B.flatMap((b, j) => (ine || j > i) && hlbka(a.R, b.R) > DOTYK ? [a.t + ' × ' + b.t + ' ' + hlbka(a.R, b.R).toFixed(1)] : []));
  return {popisov: T.length, znaciek: zn.length, textZnacka: cez(T, zn, true), textText: cez(T, T), znackaZnacka: zn.flatMap((a, i) => zn.filter((b, j) => j > i && Math.hypot(a.R.s[0] - b.R.s[0], a.R.s[1] - b.R.s[1]) < 1.9 * S.r / mierka).map(b => a.t + ' × ' + b.t)), biele: tvarySpojov(v, S, 'cb').filter(q => q.v === '#FFFFFF').length + tvarySpojov(v, S, 'farba').filter(q => q.v === '#FFFFFF').length};
}
