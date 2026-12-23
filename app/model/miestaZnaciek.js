// Značky väzieb v pôdoryse tak, aby neležali na cudzích drevách ani jedna na druhej (23. 12. používateľ: „nápisy zakrývajú prvky… nie vždy je to problém, len ten roh je už celkom taký mishung“).
//   Značka ostane na svojom mieste (znacky.js), kým pod ňou nič cudzie nie je. Inak sa posunie po svojom prvku, na jeho druhú stranu alebo za jeho voľný koniec – kam je to najbližšie.
// Vlastník: tento súbor (čistý výpočet); zvonka rozmiestniZnacky(L, {krov, od, okraj, sirka?(t, vp), spoje?, texty?}) → [text…] v poradí L; L = [{q (text zo znackyPrvkov.js), x (prvok z dreva.js)}], krov = všetky drevá, od = odstup od dreva, okraj = voľné miesto po stranách,
//   spoje = {body: [[x, y]…], r}, texty = {ramy: [[x0, y0, x1, y1]…]} (kóty a texty kresby – miestoPopisu.js), všetko v mm.
import {odcitaj, plus, skalar, kolmy} from './rovina.js';

const VYSKA = 0.36, DREVO = 10, ZNACKA = 30, INE = 15, STENA = 0.8, DRUHA_STRANA = 0.5, ZA_KONCOM = 2.5, POSUN = 0.15, VOLNO = 0.18, PRESAH = 0.9, CEZ_KONIEC = 1.5;      // polovica výšky veľkého písmena; cena prekrytia dreva, inej značky, spoja alebo textu, steny; cena druhej strany, miesta za koncom a posunu o výšku písma; medzera okolo značky (násobok písma); o koľko smie presiahnuť koniec krátkeho prvku (násobok polovice značky) a cena
const cezSeba = (A, B, m = 0) => { const e = odcitaj(B.s, A.s), dosah = (R, os, k) => R.osi.reduce((s, [o, r]) => s + Math.abs(skalar(o, os)) * (r + k), 0); return [...A.osi, ...B.osi].every(([os]) => Math.abs(skalar(e, os)) < dosah(A, os, m) + dosah(B, os, 0) - 1e-6); };
const ramPasu = x => { const [a, b] = x.tvar.S, n = kolmy(x.u); return {s: plus(x.p.a, x.u, (a + b) / 2), osi: [[x.u, (b - a) / 2], [n, x.sirka / 2]], r: (b - a) / 2 + x.sirka}; };
const ramKruhu = ([x, y], r) => ({s: [x, y], osi: [[[1, 0], r], [[0, 1], r]], r: r * 1.5}), ramObdlznika = ([a, b, c, d]) => ({s: [(a + c) / 2, (b + d) / 2], osi: [[[1, 0], (c - a) / 2], [[0, 1], (d - b) / 2]], r: Math.hypot(c - a, d - b) / 2});

export function rozmiestniZnacky(L, {krov, od, okraj, sirka = (t, vp) => vp * 0.66 * t.length, spoje = null, texty = null}) {
  const P = krov.filter(y => y.tvar && y.p.a && y.sirka).map(y => ({y, ...ramPasu(y)})), pevne = [...(spoje ? spoje.body.map(q => ramKruhu(q, spoje.r)) : []), ...(texty ? texty.ramy.map(ramObdlznika) : [])], hotove = new Array(L.length).fill(null);
  const ram = q => { const d = [Math.cos(q.u), Math.sin(q.u)], h = sirka(q.t, q.vp) / 2; return {s: plus(q.p, kolmy(d), q.vp * VYSKA), osi: [[d, h], [kolmy(d), q.vp * VYSKA]], r: h + q.vp}; }, blizko = (A, B) => Math.hypot(A.s[0] - B.s[0], A.s[1] - B.s[1]) < A.r + B.r;
  const cena = (R, x, m) => { let c = 0; for (const o of P) if (o.y !== x && o.y.p.pd === x.p.pd && blizko(R, o) && cezSeba(R, o, m)) c += o.y.p.typ === 'stena' ? STENA : DREVO; for (const o of pevne) if (blizko(R, o) && cezSeba(R, o, m)) c += INE; for (const h of hotove) if (h && blizko(R, h.R) && cezSeba(R, h.R, m)) c += ZNACKA; return c; };
  const poloz = (i, q) => { hotove[i] = {q, R: ram(q)}; }, nadStenou = (x, s, h) => (x.tvar.opory || []).some(o => s + h > o.w0 && s - h < o.w1) ? STENA : 0, poloha = (x, q) => skalar(odcitaj(q.p, x.p.a), x.u);
  // popis stropu a značky stien ostanú, kde sú (strop nemá os, po ktorej by sa značka posúvala); najprv tie, ktorým ich miesto vyhovuje; ostatné od najkratšieho prvku (má najmenej miesta)
  const zle = L.map((_, i) => i).filter(i => { const {q, x} = L[i]; if (!x.tvar || !x.u || !x.p.a || x.p.typ === 'stena' || x.p.typ === 'panel' || cena(ram(q), x, 0) + nadStenou(x, poloha(x, q), sirka(q.t, q.vp) / 2) < STENA) { poloz(i, q); return false; } return true; }), dl = i => L[i].x.tvar.S[1] - L[i].x.tvar.S[0];
  for (const i of zle.sort((a, b) => dl(a) - dl(b))) {
    const {q, x} = L[i], [S0, S1] = x.tvar.S, d = [Math.cos(q.u), Math.sin(q.u)], n = kolmy(d), h = sirka(q.t, q.vp) / 2, s0 = poloha(x, q), k0 = skalar(odcitaj(q.p, x.p.a), n), na = (s, k) => ({...q, p: plus(plus(x.p.a, x.u, s), n, k)});
    const hore = x.sirka / 2 + od, dole = -x.sirka / 2 - od - q.vp * 2 * VYSKA, strany = k0 > 0 ? [k0, dole] : [k0, hore], miesta = [];
    for (let s = S0; s <= S1; s += q.vp / 4) { const cez = Math.max(0, S0 + h + okraj - s, s + h + okraj - S1) / (h + okraj); if (cez <= PRESAH) strany.forEach((k, j) => miesta.push([POSUN * Math.abs(s - s0) / q.vp + j * DRUHA_STRANA + cez * CEZ_KONIEC + nadStenou(x, s, h), na(s, k)])); }      // pri krátkom prvku smie značka kúsok presahovať
    for (const s of [S0 - od * 2 - h, S1 + od * 2 + h]) miesta.push([ZA_KONCOM + (s > S1 ? 1 : 0), na(s, -q.vp * VYSKA)]);      // za voľným koncom v osi prvku; pri odkvape skôr ako pri nosnom
    let naj = {c: cena(ram(q), x, q.vp * VOLNO) + nadStenou(x, s0, h), q}; for (const [c, t] of miesta.sort((a, b) => a[0] - b[0])) { if (c >= naj.c) break; const v = c + cena(ram(t), x, q.vp * VOLNO); if (v < naj.c) naj = {c: v, q: t}; } poloz(i, naj.q);
  }
  return hotove.map(h => h.q);
}
