// Kontrola prenikania telies (21. 12. používateľ: „okrem spojovacieho materiálu nič nemôže zasahovať do hmôt… ak je teleso v telese, prečo je tomu tak“).
// Dotyk (spoločná plocha, pokos, styk T, pomúrnica položená na stene) nie je chyba; chyba je len skutočný prienik objemov.
// Spojovací materiál sa sem nikdy nezaradí (smie prechádzať drevom).
// Väzníky (vaznik.js) sa kontrolujú po prútoch: so stenami, pomúrnicami aj medzi sebou.
// Vlastník: tento súbor; zvonka telesaModelu(prvky, zPod), kolizie(prvky, zPod, vazniky) / kolizieTelies(telesá, vazniky) → [{a, b, preco}] (a, b = id prvkov alebo kusov pomúrnice).
import {odcitaj, vektorovy, dlzka, skalar, orez, plocha} from './rovina.js';
import {telesaStien} from './steny.js';
import {telesaPom} from './pomurnica.js';
import {podorysVaznika} from './vaznik.js';

const TOL = 1;      // mm – menšie presahy sú zaokrúhlenie, nie chyba

// všetky plné telesá modelu (jeden vlastník – kreslenie aj kontrola): {w, id, druh, B (mm), z0, z1 (mm), sam}; zPod(pdId) → výška podlažia v mm
export function telesaModelu(prvky, zPod) {
  const steny = prvky.filter(p => p.typ === 'stena'), T = telesaStien(steny), out = [];
  for (const w of steny) { const z = zPod(w.pd), vrch = z + w.v, t = T.get(w.id);
    out.push({w, id: w.id, druh: 'stena', B: t.stena, z0: z, z1: vrch});      // stena celá po svoj vrch, pomúrnica NAD stenou (21. 12. používateľ)
    for (const K of telesaPom(w, t.pom)) out.push({w, id: K.id, druh: 'pom', B: K.B, z0: vrch, z1: vrch + K.v, sam: !!K.kus}); }
  return out;
}
const vzdialenostOdHrany = (B, p) => Math.min(...B.map((a, i) => { const b = B[(i + 1) % B.length], e = odcitaj(b, a), L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * e[0] + (p[1] - a[1]) * e[1]) / L2)); return Math.hypot(p[0] - a[0] - e[0] * t, p[1] - a[1] - e[1] * t); }));
function vnutri(B, p) { let dnu = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) { const a = B[i], b = B[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < a[0] + (p[1] - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) dnu = !dnu; } return dnu; }
const hlboko = (B, p) => vnutri(B, p) && vzdialenostOdHrany(B, p) > TOL;
// hrany p1p2 a q1q2 sa pretínajú vo vnútri oboch (nie dotyk ani súbežnosť)
function krizuju(p1, p2, q1, q2) {
  const u = odcitaj(p2, p1), v = odcitaj(q2, q1), Lu = dlzka(u), Lv = dlzka(v); if (Lu < TOL || Lv < TOL) return false;
  const d1 = vektorovy(v, odcitaj(p1, q1)) / Lv, d2 = vektorovy(v, odcitaj(p2, q1)) / Lv, d3 = vektorovy(u, odcitaj(q1, p1)) / Lu, d4 = vektorovy(u, odcitaj(q2, p1)) / Lu;
  return ((d1 > TOL && d2 < -TOL) || (d1 < -TOL && d2 > TOL)) && ((d3 > TOL && d4 < -TOL) || (d3 < -TOL && d4 > TOL));
}
const stred = B => [B.reduce((s, p) => s + p[0], 0) / B.length, B.reduce((s, p) => s + p[1], 0) / B.length];
function prekryvajuSa(A, B) {
  if (A.some(p => hlboko(B, p)) || B.some(p => hlboko(A, p)) || hlboko(B, stred(A)) || hlboko(A, stred(B))) return true;
  return A.some((a, i) => B.some((b, j) => krizuju(a, A[(i + 1) % A.length], b, B[(j + 1) % B.length])));
}
const PRECO = {
  'stena|stena': 'steny sa prekrývajú – nie sú napojené (križujú sa alebo idú cez seba)',
  'pom|stena': 'pomúrnica zasahuje do steny – neleží na nej',
  'pom|pom': 'pomúrnice idú cez seba – skráť alebo posuň kus',
};
export const kolizie = (prvky, zPod, V = []) => kolizieTelies(telesaModelu(prvky, zPod), V);
export function kolizieTelies(T, V = []) {
  const out = [];
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const a = T[i], b = T[j];
    if (Math.min(a.z1, b.z1) - Math.max(a.z0, b.z0) <= TOL || !prekryvajuSa(a.B, b.B)) continue;
    out.push({a: a.id, b: b.id, preco: PRECO[[a.druh, b.druh].sort().join('|')] || 'prvky sa prenikajú'}); }
  return out.concat(kolizieVaznikov(V.filter(x => x.tvar), T));
}
// úsek po čiare väzníka x, kde pás jeho šírky pretína pôdorys B (mm), alebo null
function pas(x, B) {
  const t = x.typ.t / 2 - TOL, [s0, s1] = x.tvar.S, L = B.map(q => { const d = odcitaj(q, x.p.a); return [skalar(d, x.u), skalar(d, x.n)]; });
  if (L.every(q => q[1] >= t) || L.every(q => q[1] <= -t)) return null;      // rýchle vylúčenie (rovnobežný rad)
  const Q = orez(orez(orez(orez(L, 0, 1, -t), 0, -1, -t), 1, 0, -s1), -1, 0, s0); if (Q.length < 3 || Math.abs(plocha(Q)) < 1) return null;
  const S = Q.map(q => q[0]), r = [Math.min(...S), Math.max(...S)]; return r[1] - r[0] > TOL ? r : null;
}
// výšky prútov väzníka v úseku r: [od, do]
const vysky = (x, r) => x.tvar.pruty.flatMap(m => { const Q = orez(orez(m.B, 1, 0, -r[1]), -1, 0, r[0]); if (Q.length < 3) return []; const Z = Q.map(q => q[1]); return [[Math.min(...Z), Math.max(...Z)]]; });
const cezSeba = (A, B) => A.some(a => B.some(b => Math.min(a[1], b[1]) - Math.max(a[0], b[0]) > TOL));
function kolizieVaznikov(V, T) {
  const out = [], P = V.map(podorysVaznika);
  V.forEach((x, i) => {
    for (const k of T) { const r = pas(x, k.B); if (r && cezSeba(vysky(x, r), [[k.z0, k.z1]])) out.push({a: x.p.id, b: k.id, preco: k.druh === 'pom' ? 'väzník neleží na pomúrnici' : 'väzník zasahuje do steny'}); }
    for (let j = i + 1; j < V.length; j++) { const r = pas(x, P[j]), q = r && pas(V[j], P[i]); if (q && cezSeba(vysky(x, r), vysky(V[j], q))) out.push({a: x.p.id, b: V[j].p.id, preco: 'väzníky idú cez seba – skráť alebo posuň jeden'}); }
  });
  return out;
}
