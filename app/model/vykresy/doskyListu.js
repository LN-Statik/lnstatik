// Dosky OSB a preglejka na výkrese: rozloženie na stene, väzníku, strope a streche (kusy s číslom a rozmerom, sponky, styk bez dreva), výkaz kusov a rezný plán – ktorý kus z ktorej dosky.
// Vlastník: tento súbor (čistý výpočet); zvonka pohladDosiek(Z, {prvok, dosky: strana, obrat}) → geometria pohľadu (zdroj.js) + retaze {S, V (kraje), dole, hore (rady kót), bok} na kóty, menoPlochy(plocha), roznePlochy(Z, pd) → [plocha…], riadkyDosiek(Z, pd) → [{cislo, n, rozmer, pocet, m2, kde}], tvaryRezu(Z, V, pd) → {T, s, v} (rezný plán ako tabuľka, mm papiera), plochyListu(Z, pd) → [plocha…].
import {plochyDosiek, kusyPlochy, sponkyPlochy, suhrnDosiek, cislaDosiek, cisloKusa, rozmerDosky, tvarDosky} from '../dosky.js';
import {SKARA} from '../kladenie.js';
import {naDoske} from '../rezanie.js';
import {em, sirka} from './pismo.js';
import {cesta, text, obalBodov, obdlznik, spoj, miestoVKuse} from './tvary.js';
import {zberBodov} from './body.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), SPONKA = 12, MIERKY = [[12, 50], [40, 75], [Infinity, 100]], MEDZERA = 6, SIRKA = 330;      // mm: polovica dĺžky značky sponky; mierka rezného plánu podľa počtu rôznych dosiek, medzery a šírka radu
const stranaDosiek = k => ({von: 'zvonka', dnu: 'zvnútra', l: 'ľavá strana', p: 'pravá strana'}[k] || '');
export const plochyListu = (Z, pd = null) => { const V = Z.telesa().krov; return Z.dosky || (Z.dosky = plochyDosiek({...Z.m, prvky: Z.m.prvky.filter(Z.tlaci)}, V)), pd == null ? Z.dosky : Z.dosky.filter(p => { const q = Z.m.prvky.find(x => x.id === p.id); return q && Z.pd(q.pd) === Z.pd(pd); }); };

const DRUH = {stena: 'dstena', vaznik: 'vaznik', strop: 'strop', strecha: 'krov'}, NAZVY = {stena: 'Stena', vaznik: 'Väzník', strop: 'Strop', strecha: 'Strecha'}, OKRAJ = 100;
// každá rovnako opláštená plocha raz (desať rovnakých väzníkov = jeden nákres)
export function roznePlochy(Z, pd = null) { const G = new Map(); for (const p of plochyListu(Z, pd)) { const k = [p.druh, p.nazov, p.strana, p.f, kusyPlochy(p).map(k => tvarDosky(p, k)).join()].join('|'); if (!G.has(k)) G.set(k, p); } return [...G.values()]; }
export const menoPlochy = p => NAZVY[p.druh] + ' ' + p.nazov + (stranaDosiek(p.strana) ? ' ' + stranaDosiek(p.strana) : '');
// kraje úsekov za sebou; medzi doskami so škárou je jeden styk v jej strede
function styky(I, skara) { const out = []; let b = null; for (const [a, c] of [...I].sort((p, q) => p[0] - q[0])) { if (b == null) out.push(a); else if (a > b + skara + 0.6) out.push(b, a); else if (a >= b) out.push((a + b) / 2); b = b == null ? c : Math.max(b, c); } return b == null ? out : [...out, b]; }
// pohľad kolmo na opláštenú plochu zo strany dosiek: drevo pod nimi, dosky s číslom a rozmerom, sponky, styk bez dreva
export function pohladDosiek(Z, {prvok, dosky, obrat = false}) {
  const vsetky = plochyListu(Z), p = vsetky.find(q => q.id === prvok && q.strana === dosky); if (!p) return {chyba: 'Dosky na tejto strane už nie sú.'};
  const {U, V, N} = p.ram, vpravo = N[0] * (U[1] * V[2] - U[2] * V[1]) + N[1] * (U[2] * V[0] - U[0] * V[2]) + N[2] * (U[0] * V[1] - U[1] * V[0]) > 0, zn = vpravo !== obrat ? 1 : -1, na = ([x, y]) => [zn * x, y], C = cislaDosiek(vsetky), K = kusyPlochy(p), S = sponkyPlochy(p), kusy = [], body = zberBodov(), id = prvok, druh = DRUH[p.druh];
  p.drevo.forEach((d, i) => { const B = d.B.map(na); kusy.push({druh, id, tr: 'drevo', vypln: [B], hrany: null, o: obalBodov(B)}); body.pridaj(druh, id, B, {kus: 'd' + i + '/' + p.drevo.length}); });
  S.forEach(q => { if (q.bez.length) kusy.push({druh: 'opl', id, tr: 'bezDreva', vypln: null, hrany: q.bez.map(h => h.map(na)), o: null}); });
  K.forEach((k, i) => { const casti = k.casti.map(B => B.map(na)); kusy.push({druh: 'opl', id, tr: 'doska', vypln: casti, hrany: k.hrany.map(h => h.map(na)), o: obalBodov(casti.flat())}); body.pridaj('opl', id, obdlznik(obalBodov(casti.flat())), {kus: 'k' + i + '/' + K.length});
    if (S[i].body.length) kusy.push({druh: 'sponky', id, tr: 'sponka', vypln: null, hrany: S[i].body.map(q => { const [x, y] = na(q); return [[x - SPONKA, y - SPONKA], [x + SPONKA, y + SPONKA]]; }), o: null}); });
  K.forEach(k => kusy.push({druh: 'opl', id, napis: {t: String(cisloKusa(C, p, k)), pod: rozmerDosky(p, k).map(mm).join(' × '), casti: k.casti.map(B => B.map(na))}, o: null}));
  const o = obalBodov(kusy.filter(k => k.o).flatMap(k => obdlznik(k.o))), rady = [...new Set(K.map(k => k.bunka[1]))].sort((a, b) => a - b), spodny = rady[0], horny = rady[rady.length - 1], g = p.v.skara == null ? SKARA : p.v.skara;
  // kóty: styky dosiek v spodnom a hornom rade a výšky radov; pri stene od spodku prahu po vrch (doska má na prahu a vrchu len presah)
  const D = K.map(k => ({r: obalBodov(k.casti.flat().map(na)), j: k.bunka[1]})), X = j => styky(D.filter(d => d.j === j).map(d => [d.r[0], d.r[2]]), g), sd = D.reduce((q, d) => spoj(q, d.r), null), ram = p.druh === 'stena' ? obalBodov(p.drevo.flatMap(d => d.B)) : sd, cisto = (L, a, b) => [...new Set(L.map(Math.round))].sort((x, y) => x - y).filter((v, i, A) => v > a + 5 && v < b - 5 && (!i || v - A[i - 1] > 5));
  return {kusy, body: body.L, vyrez: [o[0] - OKRAJ, o[1] - OKRAJ, o[2] + OKRAJ, o[3] + OKRAJ], retaze: sd && {S: [sd[0], sd[2]], V: [ram[1], ram[3]], dole: [cisto(X(spodny), sd[0], sd[2])], hore: horny > spodny ? [cisto(X(horny), sd[0], sd[2])] : [], bok: cisto(styky(rady.map(j => D.filter(d => d.j === j)).map(L => [Math.min(...L.map(d => d.r[1])), Math.max(...L.map(d => d.r[3]))]), g), ram[1], ram[3])}};
}
export function riadkyDosiek(Z, pd) {
  return suhrnDosiek(plochyListu(Z, pd)).flatMap(q => [...q.kusy.sort((a, b) => a.cislo - b.cislo).map(k => ({cislo: k.cislo, n: q.n + ' ' + String(q.t).replace('.', ','), rozmer: mm(k.s) + ' × ' + mm(k.v) + ({sikmy: ' šikmý', vyrez: ' s výrezom'}[k.tvar] || ''), pocet: k.pocet, m2: k.m2 * k.pocet, kde: k.kde.join(', ')})), {spolu: true, n: q.n + ' ' + String(q.t).replace('.', ','), rozmer: 'dosky ' + q.f.map(mm).join(' × '), pocet: q.dosiek, m2: q.m2, kde: 'sponiek ' + mm(q.sponiek) + (q.sp ? ' po ' + q.sp.join(' / ') + ' mm' : '')}]);
}
// rezný plán: rovnako narezané dosky raz s počtom, kusy s číslami
export function tvaryRezu(Z, V, pd) {
  const h = V.pismo[0], vel = em(h), [w0, w1] = V.ciary, T = []; let y = 0, sir = 40;
  const L = suhrnDosiek(plochyListu(Z, pd)).map(q => { const G = new Map(); for (const d of q.plan) { const k = JSON.stringify(d.kusy.map(c => [q.cisla[c.i], Math.round(c.x), Math.round(c.y), c.otoc, c.zrk])); (G.get(k) || G.set(k, {d, n: 0}).get(k)).n++; } return {q, rozne: [...G.values()]}; }), pocet = L.reduce((a, q) => a + q.rozne.length, 0), M = MIERKY.find(q => pocet <= q[0])[1];
  for (const {q, rozne} of L) { const [W, H] = q.f.map(v => v / M), vRade = Math.max(1, Math.floor((SIRKA + MEDZERA) / (W + MEDZERA))), nadpis = q.n + ' ' + String(q.t).replace('.', ',') + ' mm, ' + q.f.map(mm).join(' × ') + ' – ' + q.dosiek + ' ks'; T.push(text(nadpis, [0, y - V.pismo[1] * 1.1], em(V.pismo[1]), {rez: 600})); sir = Math.max(sir, sirka(nadpis, em(V.pismo[1]), 600)); y -= V.pismo[1] * 2;
    rozne.forEach(({d, n}, i) => { const x0 = (i % vRade) * (W + MEDZERA), y1 = y - Math.floor(i / vRade) * (H + h * 2 + MEDZERA), y0 = y1 - H; T.push(cesta([obdlznik([x0, y0, x0 + W, y1])], {zav: true, v: '#E3E3E3', w: w0}));
      for (const c of d.kusy) { const k = q.narez[c.i], f = naDoske(k, c), na = B => { const [a, b] = f(B); return [x0 + a / M, y0 + b / M]; }, t = String(q.cisla[c.i]), casti = k.casti.map(B => B.map(na)), P = miestoVKuse(casti, sirka(t, vel, 600) + 0.6, h * 1.2); T.push(cesta(casti, {zav: true, v: '#FFFFFF'}), cesta(k.hrany.map(e => e.map(na)), {w: w1})); if (P) T.push(text(t, [P[0], P[1] - h / 2], vel, {zar: 'stred', rez: 600})); }
      T.push(text(n + ' ×', [x0 + W / 2, y0 - h * 1.5], vel, {zar: 'stred'})); sir = Math.max(sir, x0 + W); });
    y -= Math.ceil(rozne.length / vRade) * (H + h * 2 + MEDZERA); }
  if (!T.length) T.push(text('–', [0, -h], vel)); return {T, s: sir, v: Math.max(h * 2, -y - MEDZERA)};
}
