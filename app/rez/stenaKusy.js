// Prahy, preklady, priečky, rozpery, diagonály a voľné kusy drevenej steny pri kreslení a úprave: kam sa body chytia, úchopy vybratého kusu a popis pri kurzore. Tvar a pravidlá má model/kusySteny.js.
//   Súradnice: s po stene od bodu a, z absolútna výška (mm); do modelu ide výška od spodku steny, pri prahu 'd', pod vrchom 'h'.
// Vlastník: tento súbor; zvonka VOLBY (nastavenia nástrojov, platia do zatvorenia appky), NASTROJE_KUSOV {prah, preklad, parapet, priecnik, diagonala, kus} (rozhranie nástrojov v rez.js; bod = ďalší bod, skutocne = náhľad je stena po zmene), uchopyKusu(x, d), chytKus(x, q, [s, z], dosah), zmenaKusu(m, w, x, q, s, z), popisKusu(x, q), cezMedzery(napísané číslo) → text pri kurzore, osKusu(x, k) → [A, B] (v súradniciach steny).
import {pridajKus, zmenKus, predvolene, uholOsi, polia, obalKusu, MEDZNY_UHOL} from '../model/kusySteny.js';
import {mm} from './kresba.js';
import {smerZamku} from '../zakazka/vodiace.js';

export const VOLBY = {prah: {v: null, t: null, str: null}, preklad: {v: null, t: null, str: null}, parapet: {v: null, t: null, str: null}, priecnik: {rad: false, v: null, t: null, str: null}, diagonala: {dr: 'doska', kriz: false, v: null, t: null, str: 'von', cez: null}, kus: {v: null, t: null, str: null}};
const VEDLA_CISLA = 0.3, PRI_KRAJI = 160, ROH = 2.5;      // mm: kto klikne bližšie k prahu alebo vrchu, myslí ich; k rohu sa chytá z väčšej diaľky (násobok dosahu)
const rozmery = o => Object.fromEntries(['v', 't', 'str'].filter(k => o[k] != null).map(k => [k, o[k]])), stojky = x => x.dreva.filter(d => d.meno === 'stojka').map(d => obalKusu(d.B));
const najblizsie = (L, v, d) => L.map(q => [].concat(q)).filter(q => Math.abs(q[0] - v) <= d).sort((a, b) => Math.abs(a[0] - v) - Math.abs(b[0] - v))[0] || null;
const naVysku = (x, z) => z === 'd' ? x.tvar.zp : z === 'h' ? x.tvar.zv : x.tvar.z0 + z, zVysky = (x, z) => Math.abs(z - x.tvar.zp) < 1 ? 'd' : Math.abs(z - x.tvar.zv) < 1 ? 'h' : Math.round(z - x.tvar.z0);
// vodorovný kus na prahu alebo pod horným má os o polovicu svojej výšky ďalej
const polVysky = (x, k) => (k.v || predvolene('vo', k.m, x.typ).v) / 2, osVysky = (x, k, z) => k.d !== 'vo' ? naVysku(x, z) : z === 'd' ? x.tvar.zp + polVysky(x, k) : z === 'h' ? x.tvar.zv - polVysky(x, k) : x.tvar.z0 + z, doVysky = (x, k, z) => k.d !== 'vo' ? zVysky(x, z) : Math.abs(z - osVysky(x, k, 'd')) < 1 ? 'd' : Math.abs(z - osVysky(x, k, 'h')) < 1 ? 'h' : Math.round(z - x.tvar.z0);
export const osKusu = (x, k) => [k.a, k.b].map(([s, z]) => [s, osVysky(x, k, z)]);
const popisOsi = (A, B) => mm(Math.hypot(B[0] - A[0], B[1] - A[1])) + ' · ' + uholOsi(A, B).toFixed(0) + '°';

// bod diagonály a voľného kusu: pri prahu a vrchu roh so stojkou, inde bok stojky a výška; zamok (Shift / Ctrl) = rovno od bodu od – vodorovne alebo zvislo, čo je bližšie
function chytBod(x, [s, z], dosah, {od = null, zamok = null} = {}) {
  const t = x.tvar, kraj = z < t.zp + PRI_KRAJI ? t.zp : z > t.zv - PRI_KRAJI ? t.zv : null, os = od && smerZamku(zamok, s - od[0], z - od[1]); if (os === 'x') z = od[1]; else if (os) s = od[0];
  const S = [[t.S[0], 'koniec steny'], [t.S[1], 'koniec steny'], ...stojky(x).flatMap(q => [[q.s0, 'bok stĺpika'], [q.s1, 'bok stĺpika']])], n = os === 'y' ? null : najblizsie(S, s, kraj == null ? dosah : dosah * ROH);
  return {p: [n ? Math.round(n[0]) : Math.round(s), os === 'x' ? z : kraj == null ? Math.round(z) : kraj], druh: n ? kraj == null ? 'hrany' : 'koncove' : kraj == null ? null : 'vodiace', vod: [], popis: n ? kraj == null ? n[1] : 'roh' : kraj == null ? null : kraj === t.zp ? 'na dolnom prahu' : 'pod horným prahom'};
}
// výška priečnika: ako susedné priečniky, parapet, preklad, styk dosiek alebo stred steny
const POPIS_VYSKY = {parapet: 'ako parapetná priečka', preklad: 'ako preklad', nadpriecka: 'ako priečka nad otvorom'};
function chytVysku(x, z, dosah, okrem = null, navyse = []) {
  const t = x.tvar, V = [[(t.zp + t.zv) / 2, 'v strede výšky'], ...x.dreva.filter(d => d.meno === 'priecnik' && d.vlastny !== okrem).map(d => { const q = obalKusu(d.B); return [(q.z0 + q.z1) / 2, 'ako vedľajší']; }), ...x.dreva.filter(d => POPIS_VYSKY[d.meno] && d.vlastny !== okrem).map(d => { const q = obalKusu(d.B); return [(q.z0 + q.z1) / 2, POPIS_VYSKY[d.meno]]; }), ...navyse], n = najblizsie(V, z, dosah);
  return n ? {z: n[0], popis: n[1]} : {z: Math.round(z), popis: null};
}

export const cezMedzery = t => 'cez ' + t + (t === '1' ? ' medzeru' : +t < 5 ? ' medzery' : ' medzier');
const naStene = (x, s) => s >= x.tvar.S[0] - 200 && s <= x.tvar.S[1] + 200, MIMO = {chyba: 'Ukáž na stenu.'}, stena = (m, x) => m.prvky.find(p => p.id === x.p.id);
// ďalší prah na seba: kde sa začína voľné miesto nad dolnými (pod hornými) prahmi v mieste s
function naPrahoch(x, hore, s) { let z = hore ? x.tvar.zv : x.tvar.zp; const P = x.dreva.filter(d => d.vlastny && d.meno === (hore ? 'vrch' : 'prah')).map(d => obalKusu(d.B)).filter(q => s >= q.s0 && s <= q.s1); for (let i = 0; i <= P.length; i++) { const q = P.find(q => Math.abs((hore ? q.z1 : q.z0) - z) < 1); if (!q) break; z = hore ? q.z0 : q.z1; } return z; }
// preklad a parapetná priečka: od stĺpika po stĺpik vo výške kurzora, cez toľko medzier, koľko napíšem (smerom, kam ukazujem)
const priecka = m => ({navrh({x, dosah}, [s, z], L) {
  if (!naStene(x, s)) return MIMO; const t = x.tvar, o = VOLBY[m], v0 = o.v || predvolene('vo', m, x.typ).v, dorazy = [[t.zp + v0 / 2, 'na dolnom prahu'], [t.zv - v0 / 2, 'pod horným prahom'], ...(x.p.otvory || []).flatMap(q => [[t.z0 + q.p + q.h + v0 / 2, 'hneď nad otvorom'], [t.z0 + q.p - v0 / 2, 'hneď pod otvorom']])], V = chytVysku(x, Math.max(t.zp + v0 / 2, Math.min(t.zv - v0 / 2, z)), dosah, null, dorazy);
  const P = polia(x, V.z - t.z0, v0), i = P.findIndex(([a, b]) => s >= a && s <= b); if (i < 0) return {chyba: 'Ukáž do poľa medzi stĺpikmi.'}; const n = L ? Math.max(1, Math.round(L)) : 1, vpravo = s > (P[i][0] + P[i][1]) / 2; let a = i, b = i; while (b - a + 1 < n) { const kam = vpravo ? (b + 1 < P.length ? 1 : a > 0 ? -1 : 0) : a > 0 ? -1 : b + 1 < P.length ? 1 : 0; if (!kam) break; if (kam > 0) b++; else a--; }
  const s0 = P[a][0], s1 = P[b][1], v = o.v || (m === 'preklad' && x.typ.prs && s1 - s0 > x.typ.prs ? x.typ.prv : v0), zz = Math.abs(V.z - (t.zp + v0 / 2)) < 1 ? 'd' : Math.abs(V.z - (t.zv - v0 / 2)) < 1 ? 'h' : Math.round(V.z - v0 / 2 + v / 2 - t.z0); if ((x.p.otvory || []).some(q => q.s < s1 - 1 && q.s + q.w > s0 + 1 && q.p + t.z0 < V.z + v / 2 - 1 && q.p + q.h + t.z0 > V.z - v / 2 + 1)) return {chyba: 'V ceste je okno alebo dvere.'};
  return {skutocne: true, popis: mm(s1 - s0) + ' · výška ' + mm(V.z - v0 / 2 - t.z0) + (V.popis ? ' · ' + V.popis : ''), koty: [[s0, s1]], kotyZ: t.z0 - 320, zvislo: [t.z0, V.z - v0 / 2, Math.min(Math.max(s, s0), s1)], zmen: mo => ({druh: m, kus: pridajKus(stena(mo, x), {d: 'vo', m, ...rozmery(o), ...(v !== predvolene('vo', m, x.typ).v ? {v} : {}), a: [Math.round(s0), zz], b: [Math.round(s1), zz]})})}; }, cislo: cezMedzery});
export const NASTROJE_KUSOV = {
  // klik v dolnej polovici = ďalší dolný prah, v hornej = ďalší horný; po celej stene, cez otvory v tej výške sa preruší
  prah: {navrh({x}, [s, z], L) {
    if (!naStene(x, s)) return MIMO; const t = x.tvar, [L0, L1] = t.S, hore = z > (t.zp + t.zv) / 2, m = hore ? 'vrch' : 'prah', o = VOLBY.prah, v = o.v || predvolene('vo', m, x.typ).v, od = naPrahoch(x, hore, s), os = hore ? od - v / 2 : od + v / 2, z0 = os - v / 2 - t.z0, z1 = os + v / 2 - t.z0, zz = od === t.zp ? 'd' : od === t.zv ? 'h' : Math.round(os - t.z0);
    const [a, b] = !L ? [L0, L1] : s - L0 <= L1 - s ? [L0, Math.min(L1, L0 + L)] : [Math.max(L0, L1 - L), L1], U = (x.p.otvory || []).filter(q => q.p < z1 - 1 && q.p + q.h > z0 + 1).reduce((U, q) => U.flatMap(([c, d]) => q.s + q.w <= c || q.s >= d ? [[c, d]] : [[c, q.s], [q.s + q.w, d]].filter(([e, f]) => f - e > 80)), [[a, b]]); if (!U.length) return {chyba: 'Na prah tu nie je miesto.'};
    return {skutocne: true, popis: (hore ? 'horný' : 'dolný') + ' prah · ' + U.map(([c, d]) => mm(d - c)).join(' + '), koty: U, kotyZ: t.z0 - 320, zmen: mo => ({druh: m, kus: U.map(([c, d]) => pridajKus(stena(mo, x), {d: 'vo', m, ...rozmery(o), a: [Math.round(c), zz], b: [Math.round(d), zz]}))[0]})}; }},
  preklad: priecka('preklad'), parapet: priecka('parapet'),
  // klik do poľa medzi stojkami; číslo + Enter = výška osi od spodku steny; celý rad = všetky polia v tej výške
  priecnik: {navrh({x, dosah}, [s, z], L) {
    if (!naStene(x, s)) return MIMO; const o = VOLBY.priecnik, v = o.v || predvolene('pr', null, x.typ).v, t = x.tvar, V = L != null ? {z: t.z0 + L, popis: null} : chytVysku(x, Math.max(t.zp + v / 2, Math.min(t.zv - v / 2, z)), dosah), zS = Math.round(V.z - t.z0); if (V.z - v / 2 < t.zp - 1 || V.z + v / 2 > t.zv + 1) return {chyba: 'Tu je dolný alebo horný prah.'};
    const P = polia(x, zS, v), tu = o.rad ? P : P.filter(([a, b]) => s >= a && s <= b); if (!tu.length) return {chyba: 'Ukáž do poľa medzi stĺpikmi.'}; if (tu.every(([a, b]) => x.dreva.some(d => { const q = obalKusu(d.B); return d.meno === 'priecnik' && q.s0 < (a + b) / 2 && q.s1 > (a + b) / 2 && Math.abs((q.z0 + q.z1) / 2 - V.z) < v; }))) return {chyba: 'Tu už rozpera je.'};
    const [a, b] = tu[0]; return {skutocne: true, popis: 'výška ' + mm(zS) + (V.popis ? ' · ' + V.popis : ''), koty: [[a, b]], kotyZ: t.z0 - 320, zvislo: [t.z0, V.z, Math.min(Math.max(s, a), b)], zmen: m => ({druh: 'priecnik', kus: tu.map(([p, q]) => pridajKus(stena(m, x), {d: 'pr', s: Math.round((p + q) / 2), z: zS, ...rozmery(o)}))[0]})}; }, tab() { VOLBY.priecnik.rad = !VOLBY.priecnik.rad; }},
  // dva body: roh pri prahu → roh pri vrchu (alebo naopak); číslo + Enter = vodorovná dĺžka
  diagonala: {navrh({x, dosah, body, zamok}, P, L) {
    if (!naStene(x, P[0])) return MIMO; const o = VOLBY.diagonala, C = chytBod(x, P, dosah), a = body[0]; if (!a) return {bod: C.p, znak: C, popis: C.popis || 'klikni roh pri dolnom alebo hornom prahu'};
    const B = L != null ? [a[0] + (P[0] < a[0] ? -L : L), zVysky(x, a[1]) === 'd' ? x.tvar.zv : zVysky(x, a[1]) === 'h' ? x.tvar.zp : C.p[1]] : C.p; if (Math.abs(B[1] - a[1]) < 200 || Math.abs(B[0] - a[0]) < 100) return {chyba: 'Druhý bod daj k ' + (zVysky(x, a[1]) === 'h' ? 'dolnému prahu.' : 'hornému prahu.')}; const u = uholOsi(a, B), kus = {d: 'di', dr: o.dr, ...rozmery(o), ...(o.dr === 'vzpera' && o.cez ? {cez: o.cez} : {})}; if (o.dr === 'vzpera') delete kus.str; const [p, q] = [a, B].map(([s, z]) => [Math.round(s), zVysky(x, z)]);
    return {skutocne: true, znak: C, popis: popisOsi(a, B) + (u < MEDZNY_UHOL[0] || u > MEDZNY_UHOL[1] ? ' – najlepšie 45 až 60°' : ''), koty: [[Math.min(a[0], B[0]), Math.max(a[0], B[0])]], kotyZ: x.tvar.z0 - 320, zmen: m => { const w = stena(m, x), id = pridajKus(w, {...kus, a: p, b: q}); if (o.kriz || o.dr === 'paska') pridajKus(w, {...kus, a: [q[0], p[1]], b: [p[0], q[1]]}); return {druh: 'diagonala', kus: id}; }}; }, tab() { VOLBY.diagonala.kriz = !VOLBY.diagonala.kriz; }},
  // dva body osi; Shift = rovno; číslo + Enter = dĺžka
  kus: {navrh({x, dosah, body, zamok}, P, L) {
    if (!naStene(x, P[0])) return MIMO; const a = body[0], C = chytBod(x, P, dosah, {od: a, zamok}); if (!a) return {bod: C.p, znak: C, popis: C.popis || 'začiatok kusu'}; const d = Math.hypot(C.p[0] - a[0], C.p[1] - a[1]) || 1, B = L != null ? [a[0] + (C.p[0] - a[0]) / d * L, a[1] + (C.p[1] - a[1]) / d * L] : C.p; if (Math.hypot(B[0] - a[0], B[1] - a[1]) < 80) return {chyba: 'Druhý bod daj ďalej.'};
    return {skutocne: true, znak: C, popis: popisOsi(a, B), koty: [], kotyZ: 0, zmen: m => ({druh: 'kus', kus: pridajKus(stena(m, x), {d: 'ku', ...rozmery(VOLBY.kus), a: [Math.round(a[0]), zVysky(x, a[1])], b: [Math.round(B[0]), zVysky(x, B[1])]})})}; }},
};

const zaznam = (x, id) => (x.p.k || []).find(k => k.id === id);
export function uchopyKusu(x, d) {
  const k = zaznam(x, d.vlastny); if (!k) return []; const u = (co, [s, z], volny, nazov) => ({kluc: 'K:' + k.id + ':' + co, vlastny: k.id, co, s, z, volny, nazov});
  if (k.d === 'pr') { const q = obalKusu(d.B); return [u('stred', [q.s0 + (q.s1 - q.s0) * VEDLA_CISLA, (q.z0 + q.z1) / 2], true, 'Posun')]; } const [A, B] = osKusu(x, k); return [u('a', A, k.d !== 'vo', 'Koniec'), u('b', B, k.d !== 'vo', 'Koniec'), u('stred', [0, 1].map(i => A[i] + (B[i] - A[i]) * VEDLA_CISLA), k.d !== 'di', 'Posun')];
}
export function chytKus(x, q, [s, z], dosah) {
  const k = zaznam(x, q.vlastny); if (!k) return {p: [s, z], druh: null, vod: []}; if (k.d === 'pr' || k.d === 'vo' && q.co === 'stred') { const h = k.d === 'vo' ? polVysky(x, k) : 0, V = chytVysku(x, z, dosah, k.id, h ? [[x.tvar.zp + h, 'na dolnom prahu'], [x.tvar.zv - h, 'pod horným prahom']] : []); return {p: [k.d === 'vo' ? Math.round(s) : s, V.z], druh: V.popis ? 'vodiace' : null, vod: [], popis: V.popis}; }
  if (k.d === 'vo') { const n = najblizsie([[x.tvar.S[0], 'koniec steny'], [x.tvar.S[1], 'koniec steny'], ...stojky(x).flatMap(p => [[p.s0, 'bok stĺpika'], [p.s1, 'bok stĺpika']])], s, dosah); return {p: [Math.round(n ? n[0] : s), q.z], druh: n ? 'hrany' : null, vod: [], popis: n ? n[1] : null}; }
  if (q.co !== 'stred') return chytBod(x, [s, z], dosah); return {p: [Math.round(s), k.d === 'ku' ? Math.round(z) : q.z], druh: null, vod: []};
}
export function zmenaKusu(w, x, q, s, z) {
  const k = zaznam(x, q.vlastny); if (!k) return false; const v = doVysky(x, k, z);
  if (k.d === 'pr') { const t = x.tvar, h = (k.v || predvolene('pr', null, x.typ).v) / 2, zz = Math.max(t.zp + h, Math.min(t.zv - h, z)); zmenKus(w, k.id, o => { o.s = Math.round(Math.max(t.S[0], Math.min(t.S[1], s))); o.z = Math.round(zz - t.z0); }); }
  else if (q.co === 'stred') { const ds = Math.round(s - q.s), dz = Math.round(z - q.z), daj = ([a, b]) => [a + ds, k.d !== 'di' ? doVysky(x, k, osVysky(x, k, b) + dz) : b]; zmenKus(w, k.id, o => { o.a = daj(o.a); o.b = daj(o.b); }); }
  else { const druhy = osKusu(x, k)[q.co === 'a' ? 1 : 0]; if (Math.hypot(druhy[0] - s, druhy[1] - z) < 80) return false; zmenKus(w, k.id, o => { o[q.co] = [Math.round(s), k.d === 'vo' ? o[q.co][1] : v]; }); }
  return k.id;
}
export function popisKusu(x, q) { const k = zaznam(x, q.vlastny); if (!k) return null; if (k.d === 'pr') return 'výška ' + mm(k.z); if (k.d === 'vo') { const [A, B] = osKusu(x, k); return mm(Math.abs(B[0] - A[0])) + ' · výška ' + mm(A[1] - polVysky(x, k) - x.tvar.z0); } return popisOsi(...osKusu(x, k)); }
