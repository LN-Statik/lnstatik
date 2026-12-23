// Značky väzieb a stien v pôdoryse tak, aby neležali na cudzích drevách, na značkách spojov ani jedna na druhej (23. 12. používateľ: „nápisy zakrývajú prvky… nie vždy je to problém, len ten roh je už celkom taký mishung“, „zakrývajú sa aj texty, to je chyba“).
//   Značka ostane na svojom mieste (znackyPrvkov.js), kým pod ňou nič cudzie nie je. Inak sa posunie po svojom prvku, nad značky spojov, na druhú stranu prvku (stena ostane na svojej) alebo za jeho voľný koniec – kam je to najbližšie. Keď voľné miesto nie je, vezme to, kde zakryje najmenej.
// Vlastník: tento súbor (čistý výpočet); zvonka rozmiestniZnacky(L, {krov, od, okraj, sirka?(t, vp), spoje?, texty?}) → [text…] v poradí L; L = [{q (text zo znackyPrvkov.js), x (prvok z dreva.js)}], krov = všetky drevá, od = odstup od dreva, okraj = voľné miesto po stranách,
//   spoje = {body: [[x, y, uhol °]…], r (polovica značky), cisla?: [ram čísla…]}, texty = {ramy: [[x0, y0, x1, y1]…]} (kóty a texty kresby – miestoPopisu.js), všetko v mm · ramySpojov(spoje) → [ram…].
import {odcitaj, plus, skalar, kolmy} from './rovina.js';
import {ram, ramObdlznika, ramPasu, ramTextu, hlbka} from './ramy.js';

// cena miesta: dotyk dreva, spoja alebo textu, inej značky, steny; druhá strana prvku, miesto nad značkami spojov, za koncom, posun o výšku písma; presah cez koniec krátkeho prvku
const DREVO = 10, INE = 25, ZNACKA = 30, STENA = 1.5, DRUHA_STRANA = 0.5, NAD_SPOJMI = 0.7, ZA_KONCOM = 2.5, POSUN = 0.15, CEZ_KONIEC = 1.5, TESNE = 0.3;      // TESNE = podiel ceny, keď je porušené len voľné miesto okolo
const VYSKA = 0.36, VOLNO = 0.18, PRESAH = 0.9;      // polovica výšky veľkého písmena; medzera okolo značky (násobok písma); o koľko smie presiahnuť koniec krátkeho prvku (násobok polovice značky)
export const ramySpojov = ({body, r, cisla = []}) => [...body.map(([x, y, uhol = 0]) => ram([x, y], uhol * Math.PI / 180, r)), ...cisla];

export function rozmiestniZnacky(L, {krov, od, okraj, sirka = (t, vp) => vp * 0.66 * t.length, spoje = null, texty = null}) {
  const P = krov.filter(y => y.tvar && y.p.a && y.sirka).map(y => ({y, R: ramPasu(y), c: y.p.typ === 'stena' ? STENA : DREVO})), pevne = [...(spoje ? ramySpojov(spoje) : []), ...(texty ? texty.ramy.map(ramObdlznika) : [])].map(R => ({R, c: INE})), hotove = new Array(L.length).fill(null), ramZ = q => ramTextu({...q, zar: 'stred'}, sirka(q.t, q.vp));
  // koľko stojí miesto R značky prvku x: čo naozaj zakryje, tým viac, čím hlbšie; len malý odstup (do m) stojí málo
  const cena = (R, x, m, vp) => { let c = 0; const daj = o => { const h = hlbka(R, o.R); if (h > 0) c += o.c * (1 + Math.min(1, h / vp)); else if (m && hlbka(R, o.R, m) > 0) c += o.c * TESNE; }; for (const o of P) if (o.y !== x && o.y.p.pd === x.p.pd) daj(o); pevne.forEach(daj); for (const h of hotove) if (h) daj(h); return c; };
  const poloz = (i, q) => { hotove[i] = {q, R: ramZ(q), c: ZNACKA}; }, nadStenou = (x, s, h) => (x.tvar.opory || []).some(o => s + h > o.w0 && s - h < o.w1) ? STENA : 0, poloha = (x, q) => skalar(odcitaj(q.p, x.p.a), x.u);
  // popis stropu ostane, kde je (strop nemá os, po ktorej by sa značka posúvala); najprv tie, ktorým ich miesto vyhovuje; ostatné od najkratšieho prvku (má najmenej miesta)
  const zle = L.map((_, i) => i).filter(i => { const {q, x} = L[i]; if (!x.tvar || !x.u || !x.p.a || x.p.typ === 'panel' || cena(ramZ(q), x, 0, q.vp) + nadStenou(x, poloha(x, q), sirka(q.t, q.vp) / 2) < STENA) { poloz(i, q); return false; } return true; }), dl = i => L[i].x.tvar.S[1] - L[i].x.tvar.S[0];
  for (const i of zle.sort((a, b) => dl(a) - dl(b))) {
    const {q, x} = L[i], [S0, S1] = x.tvar.S, d = [Math.cos(q.u), Math.sin(q.u)], n = kolmy(d), h = sirka(q.t, q.vp) / 2, s0 = poloha(x, q), k0 = skalar(odcitaj(q.p, x.p.a), n), na = (s, k) => ({...q, p: plus(plus(x.p.a, x.u, s), n, k)}), stena = x.p.typ === 'stena', V = 2 * VYSKA * q.vp;
    // riadky pozdĺž prvku: kde značka je, nad značkami spojov, na druhej strane a tam nad nimi
    const hore = k0 > 0, vedla = zn => zn ? x.sirka / 2 + od : -x.sirka / 2 - od - V, nad = zn => zn ? spoje.r + od / 2 : -spoje.r - od / 2 - V, dalej = zn => spoje && Math.abs(nad(zn)) > Math.abs(zn === hore ? k0 : vedla(zn)) + 1, riadky = [[k0, 0], ...(dalej(hore) ? [[nad(hore), NAD_SPOJMI]] : []), ...(stena ? [] : [[vedla(!hore), DRUHA_STRANA], ...(dalej(!hore) ? [[nad(!hore), DRUHA_STRANA + NAD_SPOJMI]] : [])])], miesta = [];
    for (let s = S0; s <= S1; s += q.vp / 4) { const cez = Math.max(0, S0 + h + okraj - s, s + h + okraj - S1) / (h + okraj); if (cez <= PRESAH) for (const [k, c] of riadky) miesta.push([POSUN * Math.abs(s - s0) / q.vp + c + cez * CEZ_KONIEC + nadStenou(x, s, h), na(s, k)]); }      // pri krátkom prvku smie značka kúsok presahovať
    if (!stena) for (const s of [S0 - od * 2 - h, S1 + od * 2 + h]) miesta.push([ZA_KONCOM + (s > S1 ? 1 : 0), na(s, -q.vp * VYSKA)]);      // za voľným koncom v osi prvku; pri odkvape skôr ako pri nosnom
    let naj = {c: cena(ramZ(q), x, q.vp * VOLNO, q.vp) + nadStenou(x, s0, h), q}; for (const [c, t] of miesta.sort((a, b) => a[0] - b[0])) { if (c >= naj.c) break; const v = c + cena(ramZ(t), x, q.vp * VOLNO, q.vp); if (v < naj.c) naj = {c: v, q: t}; } poloz(i, naj.q);
  }
  return hotove.map(h => h.q);
}
