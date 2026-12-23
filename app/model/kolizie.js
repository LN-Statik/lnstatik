// Kontrola prenikania telies (21. 12. používateľ: „okrem spojovacieho materiálu nič nemôže zasahovať do hmôt… ak je teleso v telese, prečo je tomu tak“).
// Dotyk (spoločná plocha, pokos, styk T, pomúrnica položená na stene) nie je chyba; chyba je len skutočný prienik objemov.
// Spojovací materiál sa sem nikdy nezaradí (smie prechádzať drevom).
// Krov (dreva.js – väzníky, väzby, väznice) sa kontroluje po jednotlivých drevách: so stenami, pomúrnicami aj medzi prvkami.
// Vlastník: tento súbor; zvonka telesaModelu(prvky, zPod), kolizie(prvky, zPod, vazniky) / kolizieTelies(telesá, vazniky) → [{a, b, preco}] (a, b = id prvkov alebo kusov pomúrnice).
import {odcitaj, jednotkovy, vektorovy, dlzka, skalar, orez, plocha} from './rovina.js';
import {telesaStien} from './steny.js';
import {telesaPom} from './pomurnica.js';
import {podorysDreva, JE_KROV} from './dreva.js';
import {vDreve} from './ukosy.js';
import {predpona} from './druhy.js';
import {VLASTNE, PRVKY} from './prvky.js';
import {jeDrevena} from './typSteny.js';
import {kvadre} from './otvory.js';
import {kolizieLatiek} from './kolizieLatiek.js';

const TOL = 1;      // mm – menšie presahy sú zaokrúhlenie, nie chyba

// všetky plné telesá modelu (jeden vlastník – kreslenie aj kontrola): {w, id, druh, B (mm), z0, z1 (mm), sam, casti? (murovaná stena s oknami a dverami: jej hranoly okolo otvorov)}; zPod(pdId) → výška podlažia v mm
export function telesaModelu(prvky, zPod) {
  const steny = prvky.filter(p => p.typ === 'stena'), T = telesaStien(steny), out = [];
  for (const w of steny) { const z = zPod(w.pd), vrch = z + w.v, t = T.get(w.id);
    if (jeDrevena(w)) continue;      // rám drevenej steny je medzi drevom (dreva.js)
    out.push({w, id: w.id, druh: 'stena', B: t.stena, z0: z, z1: vrch, ...(w.otvory ? {casti: castiSteny(w, t.stena, z)} : {})});      // stena celá po svoj vrch, pomúrnica NAD stenou (21. 12. používateľ)
    for (const K of telesaPom(w, t.pom)) out.push({w, id: K.id, druh: 'pom', B: K.B, z0: vrch, z1: vrch + K.v, sam: !!K.kus}); }
  return out.concat(...VLASTNE.map(x => x.telesa ? x.telesa(prvky, zPod) : []));
}
// časti murovanej steny okolo otvorov ako hranoly (pôdorys steny orezaný po jej dĺžke)
function castiSteny(w, B, z) { const u = jednotkovy(odcitaj(w.b, w.a)), S = B.map(p => skalar(odcitaj(p, w.a), u)), o = skalar(w.a, u), od = Math.min(...S), po = Math.max(...S);
  return kvadre(w, od, po, w.v).map(k => ({B: orez(orez(B, u[0], u[1], -(o + k.s1)), -u[0], -u[1], o + k.s0), z0: z + k.z0, z1: z + k.z1})).filter(k => k.B.length > 2); }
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
export function prekryvajuSa(A, B) {      // pôdorysy (mm) idú cez seba, nielen sa dotýkajú
  if (A.some(p => hlboko(B, p)) || B.some(p => hlboko(A, p)) || hlboko(B, stred(A)) || hlboko(A, stred(B))) return true;
  return A.some((a, i) => B.some((b, j) => krizuju(a, A[(i + 1) % A.length], b, B[(j + 1) % B.length])));
}
const PRECO = {
  'stena|stena': 'steny sa prekrývajú – nie sú napojené (križujú sa alebo idú cez seba)',
  'pom|stena': 'pomúrnica zasahuje do steny – neleží na nej',
  'pom|pom': 'pomúrnice idú cez seba – skráť alebo posuň kus',
};
export const kolizie = (prvky, zPod, V = []) => kolizieTelies(telesaModelu(prvky, zPod), V);
export function kolizieTelies(T0, V = []) {
  const out = [], T = T0.flatMap(k => k.casti ? k.casti.map(c => ({...k, ...c, casti: null})) : [k]).map(k => ({...k, o: obal(k.B, k.z0, k.z1)}));
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const a = T[i], b = T[j]; if (a.id === b.id || daleko(a.o, b.o)) continue;
    if (Math.min(a.z1, b.z1) - Math.max(a.z0, b.z0) <= TOL || !prekryvajuSa(a.B, b.B)) continue;
    out.push({a: a.id, b: b.id, preco: PRECO[[a.druh, b.druh].sort().join('|')] || 'prvky sa prenikajú'}); }
  return out.concat(kolizieDriev(V.filter(x => x.tvar), T), kolizieLatiek(V, T, t => MENO[t] || 'iný prvok', d => PRVKY.has(d) ? PRVKY.get(d).coho : d === 'pom' ? 'pomúrnice' : 'steny'));
}
// úsek po čiare dreva d, kde jeho hrúbka pretína pôdorys B (mm), alebo null
function pas(d, B) {
  const L = B.map(q => { const e = odcitaj(q, d.P); return [skalar(e, d.u), skalar(e, d.n)]; }), a = d.k0 + TOL, b = d.k1 - TOL;
  if (L.every(q => q[1] >= b) || L.every(q => q[1] <= a)) return null;      // rýchle vylúčenie (rovnobežný rad)
  const Q = (d.rezy || []).reduce((q, r) => { const [x, y, z] = vDreve(r, d.P, d.u, d.n); return q.length < 3 ? q : orez(q, x, y, -z); }, orez(orez(L, 0, 1, -b), 0, -1, a)); if (Q.length < 3) return null;
  const S = Q.map(q => q[0]), K = Q.map(q => q[1]), r = [Math.min(...S), Math.max(...S)]; if (Math.abs(plocha(Q)) < TOL * Math.max(1, Math.hypot(r[1] - r[0], Math.max(...K) - Math.min(...K)))) return null;      // pásik užší ako tolerancia = dotyk v spoločnom reze
  return r[1] - r[0] > 2 * TOL ? [r[0] + TOL, r[1] - TOL] : null;
}
// výšky dreva v úseku r: [od, do] alebo null
function vysky(d, r) { const Q = orez(orez(d.B, 1, 0, -r[1]), -1, 0, r[0]); if (Q.length < 3) return null; const Z = Q.map(q => q[1]); return [Math.min(...Z), Math.max(...Z)]; }
// nárožné drevo leží na nosnom väzníku dolnou hranou – kvôli hrúbke doň zasiahne rohom o pár mm (na výrobných výkresoch 9 mm, pri rôznych sklonoch strán do 17 mm); väčší zásah je chyba
const NAROZNE = new Set(['PN', 'NK']), DOSADNUTIE = 18, vola = (x, y) => [[x, y], [y, x]].some(([a, b]) => NAROZNE.has(predpona(a.p.tid)) && b.p.typ === 'vaznik' && predpona(b.p.tid) === 'V') ? DOSADNUTIE : TOL;
const ROVNOBEZNE = 2e-3;      // smery zaokrúhlených koncov (0,1 mm) sa líšia o menej ako toto
const cezSeba = (a, b, tol = TOL) => a && b && Math.min(a[1], b[1]) - Math.max(a[0], b[0]) > tol;
const obal = (B, z0, z1) => { const X = B.map(q => q[0]), Y = B.map(q => q[1]); return [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y), z0, z1]; }, daleko = (a, b) => a[1] <= b[0] || b[1] <= a[0] || a[3] <= b[2] || b[3] <= a[2] || a[5] <= b[4] || b[5] <= a[4];
const sObalom = d => { const B = podorysDreva(d), Z = d.B.map(q => q[1]); return {d, B, o: obal(B, Math.min(...Z), Math.max(...Z))}; };
const drevaCezSeba = (x, y, tol = TOL) => { if (daleko(x.o, y.o)) return false; const r = pas(x.d, y.B), q = r && pas(y.d, x.B); if (!q || !cezSeba(vysky(x.d, r), vysky(y.d, q), tol)) return false;
  if (Math.abs(vektorovy(x.d.u, y.d.u)) > ROVNOBEZNE) return true;
  // drevá v rovnobežných rovinách sa môžu dotýkať šikmou hranou alebo krížiť kdekoľvek – porovnajú sa celé obrysy
  const smer = Math.sign(skalar(x.d.u, y.d.u)), o = skalar(odcitaj(y.d.P, x.d.P), x.d.u); return prekryvajuSa(x.d.B, y.d.B.map(p => [o + smer * p[0], p[1]])); };
export function prienikyVnutri(x) { const D = x.dreva.filter(d => !d.ram && !d.vrstva).map(sObalom), out = []; D.forEach((a, i) => D.slice(i + 1).forEach((b, j) => { if (drevaCezSeba(a, b)) out.push([a.d.meno, b.d.meno, i, i + 1 + j]); })); return out; }      // drevá jedného prvku medzi sebou → [názov, názov, poradie, poradie] (rez, test)
const OBALY = new WeakMap();      // drevá prvku, ktorý sa nezmenil, majú obaly hotové
function sObalmi(dreva) { let r = OBALY.get(dreva); if (!r) { const D = dreva.map(d => d.ram ? d.doska : d).filter(Boolean).map(sObalom), mm = (i, f) => f(...D.map(q => q.o[i])); OBALY.set(dreva, r = {D, o: [mm(0, Math.min), mm(1, Math.max), mm(2, Math.min), mm(3, Math.max), mm(4, Math.min), mm(5, Math.max)]}); } return r; }
const MENO = {vaznik: 'väzník', krov: 'väzba', vaznica: 'pozdĺžna väzba', panel: 'panel', stena: 'drevená stena', ...Object.fromEntries(VLASTNE.map(x => [x.typ, x.meno]))};
// koniec nosníka v kapse steny: najviac o svoje uloženie (d.kapsa, mm) od konca
const vKapse = (d, [a, b]) => { if (!d.kapsa) return false; const S = d.B.map(q => q[0]); return b <= Math.min(...S) + d.kapsa + TOL || a >= Math.max(...S) - d.kapsa - TOL; };
// dôvod prieniku dvoch prvkov podľa toho, ktoré ich drevá idú cez seba: krokvu v mieste komína alebo strešného okna preruší výmena, ostatné sa musí posunúť
const VO_VYMENE = new Set(['K', 'KR']);
function preco([x, a], [y, b]) { const S = [x, y].map(q => q.p.typ === 'stena'); if (S[0] || S[1]) return S[0] && S[1] ? 'drevené steny idú cez seba – nie sú napojené' : MENO[(S[0] ? y : x).p.typ] + ' zasahuje do drevenej steny';
  if (x.p.typ === 'komin' || x.p.typ === 'stresneOkno') [x, a, y, b] = [y, b, x, a]; if (y.p.typ !== 'komin' && y.p.typ !== 'stresneOkno' || y.vymena) return 'idú cez seba – skráť alebo posuň jeden';
  const cim = MENO[y.p.typ], krokva = x.p.typ === 'krov' && a.meno === 'krokva', strop = x.p.typ === 'strop' && y.p.typ === 'komin'; return (krokva ? 'krokva' : x.p.typ === 'krov' || strop ? a.meno : MENO[x.p.typ]) + ' ide cez ' + cim + (krokva && VO_VYMENE.has(predpona(x.p.tid)) ? ' – vlož výmenu' : strop ? ' – vlož otvor v strope' : ' – posuň ' + (y.p.typ === 'komin' ? 'komín' : 'okno')); }
function kolizieDriev(V, T) {
  const out = [], P = V.map(x => ({x, ...sObalmi(x.dreva)}));
  P.forEach((x, i) => { const m = MENO[x.x.p.typ];
    T.forEach(k => { if (!daleko(x.o, k.o) && x.D.some(d => { if (daleko(d.o, k.o)) return false; const r = pas(d.d, k.B); return r && !(k.druh === 'stena' && vKapse(d.d, r)) && cezSeba(vysky(d.d, r), [k.z0, k.z1]); })) out.push({a: x.x.p.id, b: k.id, preco: PRVKY.has(k.druh) ? m + ' zasahuje do ' + PRVKY.get(k.druh).coho + (x.x.p.typ === 'komin' && k.druh === 'sdoska' ? ' – vlož otvor v strope' : '') : k.druh !== 'pom' ? m + ' zasahuje do steny' : JE_KROV(x.x.p.typ) ? m + ' neleží na pomúrnici' : m + ' zasahuje do pomúrnice'}); });
    for (const y of P.slice(i + 1)) if (!daleko(x.o, y.o)) { let par = null; x.D.some(a => y.D.some(b => drevaCezSeba(a, b, vola(x.x, y.x)) && (par = [a.d, b.d]))); if (par) out.push({a: x.x.p.id, b: y.x.p.id, preco: preco([x.x, par[0]], [y.x, par[1]])}); } });
  return out;
}
