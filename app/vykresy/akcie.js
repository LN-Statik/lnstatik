// Čo sa dá s výkresmi spraviť (okrem ťahania myšou a kreslenia): vložiť pohľad, detail a tabuľku, zmeniť pohľad, kopírovať, zmazať, zarovnať, listy pridať, premenovať, presunúť. Každá akcia = jeden krok späť.
// Vlastník: tento súbor; zvonka akcie(A) → {…}; A = priestor výkresov (vykresy.js).
import {novyList, kopiaListu, zmenFormat, noveId, JEDNOTKA, MIERKY} from '../model/vykresy/udaje.js';
import {vyrezPohladu, zmenMierku, posunPohlad, naPapier} from '../model/vykresy/pohlad.js';
import {navrhMiesta, miestoTabulky} from '../model/vykresy/miesto.js';
import {tvaryTabulky} from '../model/vykresy/tabulka.js';
import {jeKresba} from '../model/kresba.js';

const r2 = v => Math.round(v * 100) / 100, PISMENA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', DETAIL_MM = 70, POSUN_KOPIE = 10;      // mm: ako veľký je nový detail na papieri; o koľko sa odsunie kópia
export const DETAIL = {najmensi: 5};
export function akcie(A) {
  const pohlady = l => l.prvky.filter(p => p.typ === 'pohlad'), posledny = () => pohlady(A.l()).pop();
  // umiestni pohľad v so stredom výrezu na papieri v bode stred
  const naStred = (v, G, [x, y]) => { const c = vyrezPohladu(G, v); v.o = [r2(x - (c[0] + c[2]) / 2 / v.m), r2(y - (c[1] + c[3]) / 2 / v.m)]; };
  // zapamätá si, kde na papieri pohľad je – keby jeho prvok z modelu zmizol, ostane na mieste s vetou
  const pamataj = (v, G) => { if (G.chyba) return; const c = vyrezPohladu(G, v); v.posl = [...naPapier(v, [c[0], c[1]]), ...naPapier(v, [c[2], c[3]])].map(r2); };
  const B = {
    pamataj,
    vlozPohlad(co, pevna = null) {
      const z = posledny(), v = {typ: 'pohlad', o: [0, 0], m: 50, c: null, skry: ['pomocna'], styl: z ? z.styl : 'cb', n: null, ...co}, G = A.G(v); if (G.chyba) { A.hlas(G.chyba); return null; }
      const c = vyrezPohladu(G, v), {m, stred} = navrhMiesta({l: A.l(), vrstvy: A.vrstvy(), s: c[2] - c[0], v: c[3] - c[1], pevna}); v.m = m; naStred(v, G, stred); let id = null; A.zmen(l => { id = noveId(l.prvky, 'v'); l.prvky.push({id, ...v}); }); A.vyber([id]); return id;
    },
    // detail: tá istá rovina ako pôvodný pohľad, len výrez c a väčšia mierka; písmeno sa dá samo
    vlozDetail(v, c, kruh) {
      const pouzite = new Set(A.V().listy.flatMap(l => pohlady(l)).filter(p => p.det).map(p => p.det.p)), p = [...PISMENA].find(x => !pouzite.has(x)) || 'A' + (pouzite.size + 1), naj = Math.max(c[2] - c[0], c[3] - c[1]) / DETAIL_MM, m = MIERKY.filter(x => x >= naj - 1e-6 && x < v.m)[0] || Math.max(1, Math.round(v.m / 2));
      const {id, o, posl, det, koty, ...zdroj} = JSON.parse(JSON.stringify(v)); return B.vlozPohlad({...zdroj, c: c.map(Math.round), kruh: kruh || undefined, n: null, det: {z: v.id, p}}, m);
    },
    vlozTabulku(druh) { const t = {typ: 'tabulka', druh, pd: null}, {s, v} = tvaryTabulky(A.Z(), A.V(), t), [x, y] = miestoTabulky({l: A.l(), vrstvy: A.vrstvy(), s, v}); let id = null; A.zmen(l => { id = noveId(l.prvky, 'b'); l.prvky.push({id, ...t, x: r2(x), y: r2(y)}); }); A.vyber([id]); },
    // zmena vybratých prvkov (panel): fn(prvok, list, geometria pohľadu)
    uprav(ids, fn) { const S = new Set(ids); A.zmen(l => l.prvky.filter(p => S.has(p.id)).forEach(p => { const G = p.typ === 'pohlad' ? A.G(p) : null; fn(p, l, G); if (G) pamataj(p, A.G(p)); })); },
    mierka(ids, m) { B.uprav(ids, (p, l, G) => zmenMierku(l, p, m, G)); },
    posun(l, ids, [dx, dy]) {      // posunie prvky listu o mm; kresba viazaná na posúvaný pohľad ide s ním
      const S = new Set(ids); for (const p of l.prvky) { if (!S.has(p.id)) continue; if (p.typ === 'pohlad') { posunPohlad(p, [dx, dy]); if (p.posl) p.posl = p.posl.map((q, i) => r2(q + (i % 2 ? dy : dx))); } else if (p.typ === 'tabulka') { p.x = r2(p.x + dx); p.y = r2(p.y + dy); }
        else if (jeKresba(p)) { if (p.pd && S.has(p.pd)) continue; const v = p.pd && l.prvky.find(q => q.id === p.pd), k = v ? v.m : JEDNOTKA, g = ([x, y]) => [Math.round(x + dx * k), Math.round(y + dy * k)]; if (p.s) p.s = g(p.s); if (p.body) p.body = p.body.map(g); delete p.kl; } } },
    kopiruj(ids, d = [POSUN_KOPIE, -POSUN_KOPIE]) {
      const nove = []; A.zmen(l => { const nov = new Map(), S = new Set(ids), L = l.prvky.filter(p => S.has(p.id) || (p.pd && S.has(p.pd))).map(p => JSON.parse(JSON.stringify(p))); for (const p of L) { const id = noveId(l.prvky, /^[a-z]+/.exec(p.id)[0]); nov.set(p.id, id); p.id = id; if (p.det) p.det.z = nov.get(p.det.z) || p.det.z; l.prvky.push(p); } for (const p of L) if (p.pd && nov.has(p.pd) && p.typ !== 'pohlad' && p.typ !== 'tabulka') p.pd = nov.get(p.pd); ids.forEach(i => nove.push(nov.get(i))); B.posun(l, nove, d); }); A.vyber(nove.filter(Boolean)); },
    zmaz(ids) { const S = new Set(ids); A.vyber([]); A.zmen(l => { l.prvky = l.prvky.filter(p => !S.has(p.id) && !(jeKresba(p) && p.pd && S.has(p.pd))); }); },
    // zarovnanie vybratých: 'l' | 'sx' | 'p' | 'h' | 'sy' | 'd' podľa prvého vybratého
    zarovnaj(ids, ako) { const W = ids.map(i => A.vrstva(i)).filter(w => w && w.typ !== 'kresba' && w.typ !== 'peciatka'), f = {l: r => r[0], p: r => r[2], sx: r => (r[0] + r[2]) / 2, d: r => r[1], h: r => r[3], sy: r => (r[1] + r[3]) / 2}[ako], x = 'lpsx'.includes(ako); if (W.length < 2) return; const ciel = f(W[0].ram); A.zmen(l => { for (const w of W.slice(1)) { const o = ciel - f(w.ram); B.posun(l, [w.id], x ? [o, 0] : [0, o]); } }); },
    // ── listy
    novyList() { let id; A.zmenV(V => { const l = novyList(V, A.l()); id = l.id; V.listy.push(l); }); A.prepni(id); },
    kopiaListu(idL) { let id; A.zmenV(V => { const i = V.listy.findIndex(l => l.id === idL), k = kopiaListu(V, V.listy[i]); id = k.id; V.listy.splice(i + 1, 0, k); }); A.prepni(id); },
    zmazList(idL) { const L = A.V().listy, i = L.findIndex(l => l.id === idL), dalsi = L[i + 1] || L[i - 1]; A.zmenV(V => { V.listy = V.listy.filter(l => l.id !== idL); }); A.prepni(dalsi ? dalsi.id : null); },
    presunList(idL, kam) { A.zmenV(V => { const i = V.listy.findIndex(l => l.id === idL), [l] = V.listy.splice(i, 1); V.listy.splice(kam, 0, l); }); },
    nazovListu(idL, n) { A.zmenV(V => { V.listy.find(l => l.id === idL).n = n.slice(0, 80); }); },
    format(f, s, v) { const stredy = new Map(A.vrstvy().map(w => [w.id, [(w.ram[0] + w.ram[2]) / 2, (w.ram[1] + w.ram[3]) / 2]])); A.zmen(l => zmenFormat(l, s, v, f, stredy)); A.cely(); },
  };
  return B;
}
