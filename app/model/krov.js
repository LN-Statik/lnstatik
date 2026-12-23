// Klasický krov (22. 12. používateľ: „áno väzba“, „teraz sprav časť krov“): priečna väzba (krokvy) na čiare a→b a väznica = väzba v druhom smere (pozdĺžna).
// NIČ SA NESPÁJA SAMO (22. 12. používateľ: „strechu si potrebujem vedieť poskladať tak, ako chcem, a chcem vedieť, čo pritom robím“): v type je presne to, čo na väzbe je; výšky sú čísla používateľa,
//   väznica sa po zmene strechy ani krokiev neposunie. Čo nesedí, ukáže kontrola prienikov (červené hrany + veta) a kontrolaKrovu.js; osadenie strechy a dosadnutie väznice sú tlačidlá.
//   väzba   {id, typ:'krov', pd, hl, a, b, tid} · väznica {id, typ:'vaznica', pd, hl, a, b, tid, z (vrch nad vrchom stien podlažia)}
//   typ K1… (aj KR krokva na väzníkoch / námetková, NK nárožná, UK úžľabná – tie majú len krokvu) {ks × kv krokva, zarez (na osadenie), zmax (najhlbší dovolený zárez, 0 = polovica krokvy), kon koniec v presahu ('z' zvislý, 'k' kolmý, 'v' vodorovne podrezaný s čelom konv), hrb hrebeň ('z' zvislý rez, 'v' z bokov väznice, 'p' preplátovanie), skos (nárožná skosená zhora namiesto zníženia),
//     kl klieštiny, kls × klv (z oboch strán), klz (spodok nad vrchom stien), klm (svetlosť medzi klieštinami, 0 = krokva), tram, ts × tv, ham hambálok, hs × hv, hz, hd (dva z bokov), stl stĺpiky pod väznicami, sts × stv, stp, stx, vzp vzpery, vs × vv, vzk, vzh (castiVazby.js), rmax (najväčší rozostup, 0 = nestráži sa), pruty? (nakreslené v reze – pruty.js)}
//   typ P1… {s × v väznica, stlpiky, ss × sv, prvy (os prvého a posledného stĺpika od konca), roz (najväčší rozostup), pata (nad vrchom stien), nao (päta na tom, čo je pod ňou), pasiky, ps × pv, pr (rameno), prz (rameno po stĺpiku, 0 = rovnaké)}
// Vlastník: tento súbor (typy a zloženie; tvar: vazba.js, vaznica.js); zvonka TYP_KROVU, KROKVICKA, TYP_VAZNICE, typKrovu, typVaznice, platneTypyKrovu, krovy(prvky, typy, podlazia) → [{p, typ, u, n, sirka, dreva, tvar | chyba}], krokvaVedla(prvky, typy, podlazia, x, d, posun) → [drevo],
//   osadenie(prvky, typ, podlazia, strecha) → výška odkvapu (dz), vyskaNaPomurnici(typ, sklon, zp, sp, zs, ss), dosadnutie(prvky, typy, podlazia, väznica, šírka?) → z pod krokvami | null (aj nosník – so svojou šírkou), hreben(prvky, podlazia, väznica) → vzdialenosť od hrebeňa | null, poNarozia(prvky, typy, podlazia, väznica) → {a, b, z} | null.
import {odcitaj, jednotkovy, kolmy, plus} from './rovina.js';
import {rozsah, usekyStrechy, podklady, EPS} from './podklad.js';
import {platnePruty} from './pruty.js';
import {predpona, KRATKE} from './druhy.js';
import {ocisluj} from './cislovanie.js';
import {osPrvku, hore, spodok, zakladVazby, tvarVazby} from './vazba.js';
import {tvarVaznice} from './vaznica.js';
import {cleny} from './konceKrokiev.js';
import {otvory} from './otvorStrechy.js';

export const TYP_KROVU = {ks: 100, kv: 160, zarez: 30, kl: false, kls: 60, klv: 180, klz: 2000, klm: 0, tram: false, ts: 200, tv: 250, zmax: 0, kon: 'z', konv: 100, hrb: 'z', skos: false,
  ham: false, hs: 100, hv: 160, hz: 2200, hd: false, stl: false, sts: 140, stv: 140, stp: 0, stx: 0, vzp: false, vs: 100, vv: 140, vzk: 's', vzh: 200, rmax: 0};
export const KROKVICKA = {ks: 45, kv: 120, zarez: 0};      // nový typ krokvy (KR, NK, UK) na väzníkoch
export const TYP_VAZNICE = {s: 155, v: 185, stlpiky: false, ss: 160, sv: 160, prvy: 500, roz: 3500, pata: 0, nao: false, pasiky: false, ps: 100, pv: 130, pr: 700, prz: 0};
const NULA = new Set(['klz', 'klm', 'zarez', 'prvy', 'pata', 'zmax', 'hz', 'stp', 'stx', 'vzh', 'rmax', 'prz']);      // hodnoty, ktoré smú byť 0
const VOLBY = {kon: ['z', 'k', 'v'], hrb: ['z', 'v', 'p'], vzk: ['s', 'k']};
const typZ = (T, pismeno, id, vzor) => (T || []).find(t => t.id === id) || (T || []).find(t => predpona(t.id) === pismeno) || {id: pismeno + '1', ...vzor};
export const typKrovu = (typy, id) => typZ(typy, 'K', id, TYP_KROVU), typVaznice = (typy, id) => typZ(typy, 'P', id, TYP_VAZNICE);
const platna = (k, v, z) => typeof z === 'boolean' ? (typeof v === 'boolean' ? v : z) : VOLBY[k] ? (VOLBY[k].includes(v) ? v : z) : Number.isFinite(v) && (v > 0 || (v === 0 && NULA.has(k))) ? v : z;
export const platneTypyKrovu = T => T.filter(t => t && /^(K|KR|NK|UK|P)\d+$/.test(t.id)).map(t => { const vaznica = predpona(t.id) === 'P', o = {id: t.id}; for (const [k, z] of Object.entries(vaznica ? TYP_VAZNICE : TYP_KROVU)) o[k] = platna(k, t[k], z); if (!vaznica && Array.isArray(t.pruty)) o.pruty = platnePruty(t.pruty); return o; });

export function krovy(prvky, typy, podlazia) {
  const K = prvky.filter(p => p.typ === 'krov'), W = prvky.filter(p => p.typ === 'vaznica'); if (!K.length && !W.length) return [];
  const Pk = podklady(prvky, podlazia), Z = K.map(p => zakladVazby(p, typKrovu(typy, p.tid), Pk)), V = W.map(p => tvarVaznice(p, typVaznice(typy, p.tid), Pk, Z)), C = cleny(Z), O = otvory(prvky, typKrovu(typy), Pk);
  const out = Z.map(z => Object.assign({p: z.p, typ: z.typ, u: z.u, n: z.n, sirka: z.typ.ks, znacka: z.typ.id}, tvarVazby(z, V, C, O))); ocisluj(out.filter(x => KRATKE.has(predpona(x.typ.id))), typy); return V.concat(out);
}

// krokva hneď vedľa krokvy d väzby x (zdvojenie pri výmene): tá istá krokva posunutá nabok – konce na nároží a v úžľabí má svoje, len na strane strechy, kde leží d
export function krokvaVedla(prvky, typy, podlazia, x, d, posun) {
  const Pk = podklady(prvky, podlazia), K = prvky.filter(p => p.typ === 'krov'), Z = K.map(p => zakladVazby(p, typKrovu(typy, p.tid), Pk)), V = prvky.filter(p => p.typ === 'vaznica').map(p => tvarVaznice(p, typVaznice(typy, p.tid), Pk, Z)), na = q => plus(q, x.n, posun), typ = {...x.typ, kl: false, ham: false, tram: false, stl: false, vzp: false, pruty: undefined}, z = zakladVazby({...x.p, a: na(x.p.a), b: na(x.p.b)}, typ, Pk);
  const S = B => B.map(q => q[0]), spolu = q => Math.min(Math.max(...S(q.B)), Math.max(...S(d.B))) - Math.max(Math.min(...S(q.B)), Math.min(...S(d.B))), t = tvarVazby(z, V, cleny(Z), []); return (t.dreva || []).filter(q => q.meno === 'krokva' && spolu(q) > (Math.max(...S(d.B)) - Math.min(...S(d.B))) / 2);
}

// rezy strechou kolmo na väznicu v jej začiatku, strede a konci (väznica je v 0)
const KRAJ = 200;      // mm: o menej sa väznica neskracuje a kratší úsek nemá zmysel
const stredP = p => [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2];
function rezyNad(p, sirka, Pk) {
  const {u, n, L} = osPrvku(p), k = sirka / 2, D = 1e5, nad = Pk.strechaNad(p.pd, stredP(p), n, -k, k); if (!nad) return [];
  return [1, L / 2, L - 1].map(s => usekyStrechy(plus(p.a, u, s), n, -D, D, nad.plochy)).filter(U => U && U[0][0] < -k && U[U.length - 1][1] > k);
}
const vrchol = U => { let naj = U[0][0]; for (const x of U) if (hore(U, x[1]) > hore(U, naj) + EPS) naj = x[1]; return naj; };
// výška väznice, pri ktorej na nej krokvy ležia so zárezom typu (platí najnižší z rezov); v hrebeni, kde krokvy končia na jej bokoch, je vrchom v streche; null = nie je nad ňou strecha
export function dosadnutie(prvky, typy, podlazia, p, sirka = typVaznice(typy, p.tid).s) {
  const Pk = podklady(prvky, podlazia), K = typKrovu(typy), k = sirka / 2, R = rezyNad(p, sirka, Pk); if (!R.length) return null; const z0 = Pk.pd(p.pd).z + Pk.pd(p.pd).h;
  if (K.hrb === 'v' && R.every(U => Math.abs(vrchol(U)) < k)) return Math.floor(Math.min(...R.map(U => Math.min(hore(U, -k), hore(U, k)))) - z0);
  return Math.round(Math.min(...R.map(U => Math.min(spodok(U, -k, K.kv), spodok(U, k, K.kv)))) + K.zarez - z0);
}
// väznica nakreslená aj popod valbu: úsek, kde je strecha nad ňou stále rovnako vysoko (medzi nárožiami), s výškou pod krokvy; null = je v ňom celá alebo tam taký úsek nie je
export function poNarozia(prvky, typy, podlazia, p) {
  const {u, n, L} = osPrvku(p), nad = podklady(prvky, podlazia).strechaNad(p.pd, stredP(p), n, -1, 1), U = nad && usekyStrechy(p.a, u, 0, L, nad.plochy); if (!U) return null;
  const [x] = U.filter(q => Math.abs(q[2]) < 1e-3).sort((a, b) => b[1] - b[0] - a[1] + a[0]); if (!x || x[1] - x[0] > L - KRAJ || x[1] - x[0] < KRAJ) return null;
  const q = {...p, a: plus(p.a, u, x[0]).map(Math.round), b: plus(p.a, u, x[1]).map(Math.round)}, z = dosadnutie(prvky, typy, podlazia, q); return z == null ? null : {a: q.a, b: q.b, z};
}
// vodorovná vzdialenosť hrebeňa od väznice (so znamienkom, v smere jej kolmice)
export function hreben(prvky, typy, podlazia, p) { const R = rezyNad(p, typVaznice(typy, p.tid).s, podklady(prvky, podlazia)), U = R[Math.floor(R.length / 2)]; return U ? Math.round(vrchol(U) * 10) / 10 : null; }

// výška strešnej roviny (v mieste 0), pri ktorej krokva sedí na pomúrnici (vrch zp, vonkajší okraj sp) so zárezom typu; do rohu steny (vrch zs, okraj ss) nesmie – zárez sa zmenší, najviac na nulu (22. 12. používateľ: „kolízia so stenou je tiež kolízia“)
export function vyskaNaPomurnici(typ, k, zp, sp, zs, ss) { const h = typ.kv * Math.hypot(1, k), v = zp - typ.zarez + h - k * sp; return Math.max(v, Math.min(v + typ.zarez, zs + h - k * ss)); }
// výška odkvapu nad stenou (dz), pri ktorej majú krokvy na pomúrnici práve zárez typu; najvyššia zo všetkých šikmých hrán, null = pod strechou nie je stena
const spolocne = r => r.hrany.some(x => x.d !== 'stit' && !x.z) ? {...r, hrany: r.hrany.map(x => x.z ? {...x, d: 'stit'} : x)} : r;      // strana s vlastnou výškou (hrana.z) sa osádza zvlášť od svojej steny, spoločnú výšku určujú ostatné
export function osadenie(prvky, typ, podlazia, strecha) {
  const r = spolocne(strecha), Pk = podklady(prvky, podlazia), O = Pk.opory(Pk.pd(r.pd).id), z0 = Pk.pd(r.pd).z + Pk.pd(r.pd).h; let dz = null;
  r.body.forEach((A, i) => { const B = r.body[(i + 1) % r.body.length], x = r.hrany[i]; if (!x || x.d === 'stit') return; const k = Math.tan(x.u * Math.PI / 180), dnu = kolmy(jednotkovy(odcitaj(B, A)));
    for (const f of [0.3, 0.5, 0.7]) { const P = plus(A, odcitaj(B, A), f), R = O.map(o => [rozsah(P, dnu, -600, 1500, o.B), o.z, rozsah(P, dnu, -600, 1500, o.stena), o.drevena ? -Infinity : o.zs]).filter(q => q[0] && q[0][1] - q[0][0] > 1).sort((a, b) => a[0][0] - b[0][0])[0]; if (!R) continue;
      const v = vyskaNaPomurnici(typ, k, R[1], R[0][0], R[3], R[2] ? R[2][0] : R[0][0]) - z0;
      if (dz == null || v > dz) dz = v; } });
  return dz == null ? null : Math.round(dz);
}
