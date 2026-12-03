// ================================================================== TYPY VÄZNÍKOV – čo znamená skratka a aký tvar má mať (naučené z archívu 2025, VAZNIKY_TYPY.md)
// Bez DOM. Vstup: rám z .pmr (prúty s osou c = [x1,y1,x2,y2], obrysom poly, výškou depth, druhom kind).
import {SPP} from './spravidla.js';

export const TYPY = {
  V: 'väzník (hlavný)', N: 'napájací väzník (valba / kút)', PN: 'nárožný väzník', K: 'krokva', NK: 'nárožná krokva',
  W: 'zavetrovací väzník (leží medzi väzníkmi)', GL: 'štítový rebrík', P: 'nosník / prievlak', O: 'výmena (okolo otvoru)',
  G: 'samostatný prvok (rezivo / lepené)', ST: 'stĺpik / stena', T: 'plochý väzník', U: 'pultový väzník (malý)'};
export const typOf = mark => { const p = String(mark || '').match(/^[A-Za-z]+/); return p ? p[0].toUpperCase() : ''; };

const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
// tvar rámu: profil horného pásu ('/', '/\', '/-\', '-' …), dolný pás vodorovný?, sklony, koncové zvislice (L/R), rozpon, výška
export function tvar(F) {
  const M = (F && F.members) || [], T = M.filter(m => /Horn/.test(m.kind || '')), B = M.filter(m => /Doln/.test(m.kind || ''));
  const sl = m => { const [x1, y1, x2, y2] = m.c; return x2 !== x1 ? (y2 - y1) / (x2 - x1) : 99; };
  const sg = s => Math.abs(s) > 5 ? '|' : s > SPP.typ.plochy ? '/' : s < -SPP.typ.plochy ? '\\' : '-';
  const mid = m => (m.c[0] + m.c[2]) / 2, prof = A => A.slice().sort((a, b) => mid(a) - mid(b)).reduce((s, m) => { const g = sg(sl(m)); return g === '|' || s.slice(-1) === g ? s : s + g; }, '');
  const xs = A => A.flatMap(m => m.poly.map(p => p[0])), bx0 = B.length ? Math.min(...xs(B)) : null, bx1 = B.length ? Math.max(...xs(B)) : null;
  const ev = M.filter(m => /Koncov/.test(m.kind || '')).map(m => (bx0 != null && mid(m) < (bx0 + bx1) / 2) ? 'L' : 'R').sort().join('');
  const ang = [...new Set(T.map(m => Math.round(deg(Math.atan(Math.abs(sl(m)))) * 10) / 10).filter(a => a > 1 && a < 80))];
  const ys = A => A.flatMap(m => m.poly.map(p => p[1]));
  return {top: prof(T), bot: prof(B), ang, ev, nT: T.length, nB: B.length, n: M.length,
    span: bx0 != null ? bx1 - bx0 : null, H: T.length && B.length ? Math.max(...ys(T)) - Math.min(...ys(B)) : null, dep: (T[0] || M[0] || {}).depth};
}
export const nar = a => deg(Math.atan(Math.tan(rad(a)) / Math.SQRT2));      // sklon nárožia pri rovnakom sklone oboch rovín

// sklon nárožia pri dvoch rôznych sklonoch rovín (rovnaké → nar)
const narAB = (a, b) => { const p = Math.tan(rad(a)), q = Math.tan(rad(b)); return deg(Math.atan(p * q / Math.hypot(p, q))); };

// každá pracovná rovina má jeden sklon, roviny môžu mať rôzne sklony → PS = všetky sklony rovín (z V a platných sklonov valby), nikdy jeden sklon strechy
// kontrola tvarov podľa typu → {A, out: {mark: [upozornenia]}}; len informácia (nemení ✓ výrobnej kontroly)
// lf = rozmiestnenie z .pmr (ends v pôdoryse) – napájací väzník pootočený v pôdoryse o θ (rohové pod 25°) má sklon atan(tg α · cos θ)
export function typCheck(frames, lf) {
  const F = (frames || []).map(f => ({f, p: typOf(f.mark), t: tvar(f)})), cnt = {};
  F.filter(o => o.p === 'V').forEach(o => o.t.ang.filter(a => a > 5).forEach(a => { const k = Math.round(a); cnt[k] = (cnt[k] || 0) + 1; }));
  const PS = Object.keys(cnt).map(Number), A = PS.length ? +Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0] : null, U = SPP.typ.uhol, out = {};
  // iný sklon valby (25ZK006: strecha 12°, valba 18°): sklon N / K, ktorý s niektorým sklonom V dáva sklon existujúceho PN / NK → platný sklon valby
  const hipA = F.filter(o => o.p === 'PN' || o.p === 'NK').flatMap(o => o.t.ang);
  F.filter(o => o.p === 'N' || o.p === 'K').flatMap(o => o.t.ang).forEach(e => { const rs = PS.some(a => SPP.typ.nRot.some(th => Math.abs(e - deg(Math.atan(Math.tan(rad(a)) * Math.cos(rad(th))))) <= SPP.typ.uhol)); e = Math.round(e);
    if (!rs && !PS.includes(e) && PS.some(a => hipA.some(h => Math.abs(h - narAB(a, e)) <= SPP.typ.uhol / 2))) PS.push(e); });
  const NA = [...new Set(PS.flatMap(a => PS.map(b => Math.round(narAB(a, b) * 10) / 10)))];
  const dir = e => deg(Math.atan2(e[1][1] - e[0][1], e[1][0] - e[0][0])), V0 = (lf || []).find(x => typOf(x.tm) === 'V' && x.ends), vd = V0 ? dir(V0.ends) : null;
  const rot = mk => { const L = (lf || []).filter(x => x.tm === mk && x.ends); if (vd == null || !L.length) return SPP.typ.nRot; return [...new Set(L.map(x => { const a = ((dir(x.ends) - vd) % 90 + 90) % 90; return Math.round(Math.min(a, 90 - a)); }))]; };
  const add = (mk, s) => (out[mk] = out[mk] || []).push(s), f1 = v => String(Math.round(v * 10) / 10).replace('.', ',');
  F.forEach(({f, p, t}) => { const mk = f.mark;
    if (['V', 'N', 'PN'].includes(p) && t.nB && t.bot !== '-') add(mk, 'dolný pás nie je vodorovný');
    if (PS.length && ['N', 'K'].includes(p) && t.ang.length) { const ok = rot(mk).flatMap(th => PS.map(a => deg(Math.atan(Math.tan(rad(a)) * Math.cos(rad(th))))));
      if (!t.ang.some(a => ok.some(b => Math.abs(a - b) <= U))) add(mk, `sklon ${t.ang.map(f1).join('/')}° ≠ sklon rovín ${PS.join('/')}°`); }
    if (NA.length && ['PN', 'NK'].includes(p) && t.ang.length && !t.ang.some(a => NA.some(b => Math.abs(a - b) <= U))) add(mk, `sklon ${t.ang.map(f1).join('/')}° ≠ sklon nárožia ${NA.map(f1).join('/')}°`);
    if (['N', 'PN'].includes(p) && t.nB && !t.ev) add(mk, 'chýba koncová zvislica pri hrebeni / nárožáku');
    if (p === 'N' && t.span > SPP.typ.nMax) add(mk, `napájací väzník dlhý ${Math.round(t.span)} mm (bežne do ${SPP.typ.nMax})`);
    if ((p === 'W') !== !!f.brace && t.nB) add(mk, p === 'W' ? 'zavetrovací väzník nie je položený (ležiaci)' : 'ležiaci väzník nemá označenie W');
    if (p === 'W' && t.nT && t.top !== '-') add(mk, 'zavetrovací väzník nemá rovný horný pás'); });
  return {A, PS, out};
}

// odhad typu z tvaru (kus bez označenia / kontrola označenia); A = sklon strechy, lie = ležiaci (brace)
export function typGuess(t, A, lie) {
  const near = (a, b) => b != null && Math.abs(a - b) <= SPP.typ.uhol, a = t.ang[0];
  if (lie) return 'W';
  if (t.n === 1 && t.nT) return A && near(a, nar(A)) ? 'NK' : 'K';
  if (t.nB && t.top === '-' && t.dep && t.dep <= 45) return 'GL';
  if (t.nB && (t.top === '/' || t.top === '\\') && t.ev) return A && near(a, nar(A)) ? 'PN' : t.span <= SPP.typ.nMax ? 'N' : 'V';
  return t.nB ? 'V' : '';
}
