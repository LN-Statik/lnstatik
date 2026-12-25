// Podklad väzby (väzníka aj klasického krovu): čo je na čiare v pôdoryse nad ňou (strecha) a pod ňou (steny, pomúrnice).
// Vlastník: tento súbor; zvonka VODOROVNE, rozsah, rozsahPasu, obrysNaCiare, usekyStrechy, naCiare, poOkraj, podCiarou(P, u, od, po, opory, k?) → steny a nosníky pod väzbou celé (aj časť za jej koncom a aj tie, na ktorých neleží – do kresby rezu), podklady(prvky, podlazia) → {strechaNad(pdId, P, u, od, po) → {pd, z, r, plochy} | undefined, opory(pdId, všetky?) → [{B, z (vrch), zs (vrch steny), pom, drevena?, nosnik? (id), zd? (jeho spodok), mat?}] (steny, pomúrnice, nosníky; všetky = aj nosníky nižšie ako koruna stien), pd(id)}.
import {odcitaj, jednotkovy, kolmy, plus, skalar, orez, vObryse, vektorovy} from './rovina.js';
import {plochyStrechy, presahHrany} from './strecha.js';
import {telesaStien} from './steny.js';
import {telesaPom} from './pomurnica.js';
import {vyskyNosnika} from './nosnik.js';
import {jeDrevena} from './typSteny.js';

const PRI_DOME = 600, NAPRIEC = 0.1;      // mm: koniec väzby najviac toľko od obrysu domu je pri ňom (hrúbka obvodovej steny s rezervou); sínus uhla, pod ktorým podpera ide už pozdĺž väzby
export const EPS = 0.5, VODOROVNE = 1e-3;      // sklon rezu strechou, ktorý je ešte vodorovný: pootočený dom má rohy na celé mm, takže väzník pod valbou s ňou nie je presne rovnobežný
// ── priamka a mnohouholník: rozsah s, kde čiara P + s·u (od0 ≤ s ≤ po0) leží v B (aj nevypuklý – od prvého po posledný bod), alebo null
export function rozsah(P, u, od0, po0, B) {
  const n = kolmy(u), S = [];
  for (let i = 0; i < B.length; i++) { const a = odcitaj(B[i], P), b = odcitaj(B[(i + 1) % B.length], P), ya = skalar(a, n), yb = skalar(b, n), xa = skalar(a, u), xb = skalar(b, u);
    if (Math.abs(ya) <= EPS) S.push(xa); if (ya * yb < 0) S.push(xa + (xb - xa) * ya / (ya - yb)); }
  if (!S.length) return null; const od = Math.max(od0 - EPS, Math.min(...S)), po = Math.min(po0 + EPS, Math.max(...S)); return po >= od ? [od, po] : null;
}
// obrys strechy na čiare väzby 0…L (najviac od…po): pri nevypuklom obryse (L, T, U) len krídla, nad ktorými väzba je → [od, po] | null
export function obrysNaCiare(P, u, L, od, po, B) {
  const n = kolmy(u), H = B.map((b, i) => [odcitaj(b, P), odcitaj(B[(i + 1) % B.length], P)].map(q => [skalar(q, u), skalar(q, n)])), S = H.flatMap(([a, b]) => [...(Math.abs(a[1]) <= EPS ? [a[0]] : []), ...(a[1] * b[1] < 0 ? [a[0] + (b[0] - a[0]) * a[1] / (a[1] - b[1])] : [])]).sort((a, b) => a - b);
  const na = m => H.some(([a, b]) => Math.max(Math.abs(a[1]), Math.abs(b[1])) <= EPS && (a[0] - m) * (b[0] - m) <= 0), dnu = m => na(m) || H.filter(([a, b]) => a[1] > EPS / 4 !== b[1] > EPS / 4 && a[0] + (b[0] - a[0]) * (EPS / 4 - a[1]) / (b[1] - a[1]) > m).length % 2 === 1;
  const K = S.slice(1).map((b, i) => [S[i], b]).filter(([a, b]) => b - a > EPS && dnu((a + b) / 2) && Math.min(b, L) - Math.max(a, 0) > EPS); return K.length ? [Math.max(od - EPS, K[0][0]), Math.min(po + EPS, K[K.length - 1][1])] : null;
}
// to isté pre pás široký 2·k okolo čiary (krokva šikmo cez roh stien)
export function rozsahPasu(P, u, k, od0, po0, B) {
  const n = kolmy(u), Q = orez(orez(B.map(q => { const e = odcitaj(q, P); return [skalar(e, u), skalar(e, n)]; }), 0, 1, -k), 0, -1, -k); if (Q.length < 3) return null;
  const S = Q.map(q => q[0]), od = Math.max(od0 - EPS, Math.min(...S)), po = Math.min(po0 + EPS, Math.max(...S)); return po >= od ? [od, po] : null;
}
// strecha nad čiarou: úseky [s0, s1, sklon k, posun q] (z = k·s + q), spojité, bez zbytočných lomov; pri medzere alebo schode (štít nad polvalbou) kus nad miestom kde, inak najdlhší
export function usekyStrechy(P, u, od0, po0, plochy, kde = null) {
  const R = plochy.map(f => { const r = rozsah(P, u, od0, po0, f.body); if (!r || r[1] - r[0] <= EPS) return null; const k = f.rov[0] * u[0] + f.rov[1] * u[1], q = f.rov[0] * P[0] + f.rov[1] * P[1] + f.rov[2]; return Math.abs(k) < VODOROVNE ? [r[0], r[1], 0, q + k * (r[0] + r[1]) / 2] : [r[0], r[1], k, q]; }).filter(Boolean).sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const kusy = []; let K = null;
  for (let [a, b, k, q] of R) {
    const po = K && K[K.length - 1]; if (po) { if (b <= po[1] + EPS) continue; a = Math.max(a, po[1]); }
    if (!po || a > po[1] + 2 || Math.abs(k * a + q - po[2] * a - po[3]) > 2) { kusy.push(K = [[a, b, k, q]]); continue; }
    if (Math.abs(k - po[2]) < 1e-6) po[1] = b; else K.push([a, b, k, q]);
  }
  kusy.sort((A, B) => B[B.length - 1][1] - B[0][0] - A[A.length - 1][1] + A[0][0]); return kde != null && kusy.find(K => K[0][0] <= kde + EPS && K[K.length - 1][1] >= kde - EPS) || kusy[0] || null;
}
// podpora na čiare väzby (k > 0: pod pásom širokým 2·k): s0…s1 = miesto uloženia, w0…w1 = stena pod ním, napriec = podpera ide krížom, nie pozdĺž väzby; null = čiara cez ňu nejde
export function naCiare(P, u, od, po, o, k = 0) { const kde = B => k ? rozsahPasu(P, u, k, od, po, B) : rozsah(P, u, od, po, B), r = kde(o.B); if (!r || r[1] - r[0] <= 1) return null; const w = kde(o.stena) || r; return {s0: r[0], s1: r[1], w0: w[0], w1: w[1], z: o.z, zs: o.zs, pom: o.pom, id: o.id, ...(o.nosnik ? {nosnik: o.nosnik, zd: o.zd, mat: o.mat} : {}), napriec: !o.u || Math.abs(vektorovy(u, o.u)) > NAPRIEC}; }
export const podCiarou = (P, u, od, po, opory, k = 0) => opory.map(o => naCiare(P, u, od - PRI_DOME, po + PRI_DOME, o, k)).filter(Boolean);
// strecha nad väzbou P…L predĺžená až po jej okraj: čiara sa predĺži, ak je jej koniec pri obryse domu alebo za ním (hlbšie vnútri domu väzba naozaj končí – 24. 12. skutočný dom: väzník nakreslený po vnútornú stenu sa natiahol o 2,8 m) a strecha za ňou končí najviac o presah (inak pokračuje iná časť strechy); mimo toho ostane koniec, kde je nakreslený; kde ako pri úsekoch; uprav = kde sa pri kúte skončí väzník (kutPresahu.js)
export function poOkraj(P, u, L, nad, kde = null, uprav = U => U) {
  const E = 2 * Math.max(...nad.r.hrany.map((_, i) => presahHrany(nad.r, i))) + 500, U0 = usekyStrechy(P, u, -E, L + E, nad.plochy, kde), U = U0 && uprav(U0); if (!U) return null;
  const priObryse = s => !vObryse(nad.r.body, plus(P, u, s)), od = U[0][0] > -E + 1 && priObryse(-PRI_DOME) ? U[0][0] : 0, po = U[U.length - 1][1] < L + E - 1 && priObryse(L + PRI_DOME) ? U[U.length - 1][1] : L;
  return U.map(x => [Math.max(x[0], od), Math.min(x[1], po), x[2], x[3]]).filter(x => x[1] - x[0] > EPS);
}

export function podklady(prvky, podlazia) {
  const pd = id => podlazia.find(x => x.id === id) || podlazia[0], smer = p => jednotkovy(odcitaj(p.b, p.a)), steny = prvky.filter(p => p.typ === 'stena'), T = telesaStien(steny);
  const O = steny.flatMap(w => { const zs = pd(w.pd).z + w.v, K = telesaPom(w, T.get(w.id).pom), id = pd(w.pd).id; return K.length ? K.map(k => ({pd: id, B: k.B, z: zs + k.v, zs, pom: true, id: k.id, stena: T.get(w.id).stena, u: smer(w)})) : [{pd: id, B: T.get(w.id).stena, stena: T.get(w.id).stena, z: zs, zs, ...(jeDrevena(w) ? {drevena: true} : {})}]; });      // drevená stena: krov leží rovno na vrchu rámu (krokva sa doň smie zarezať ako na pomúrnici)
  // nosník je podperou ako stena bez pomúrnice; nižší ako koruna stien nesie len krokvy (väzník by sa podľa neho uložil)
  const N = prvky.filter(p => p.typ === 'nosnik').map(p => { const P = pd(p.pd), [zd, z] = vyskyNosnika(p, P), u = smer(p), k = p.s[0] / 2, B = [[p.a, -k], [p.b, -k], [p.b, k], [p.a, k]].map(([q, v]) => plus(q, kolmy(u), v)); return {pd: P.id, B, stena: B, u, z, zs: z, zd, nosnik: p.id, mat: p.mat, nizko: z < P.z + P.h - 1}; });
  let S = null; const strechy = () => S || (S = prvky.filter(p => p.typ === 'strecha').map(r => { const z = pd(r.pd).z + pd(r.pd).h, R = plochyStrechy(r, z + (r.dz || 0)); return {pd: pd(r.pd).id, z, r, plochy: R.plochy, obrys: R.obrys}; }).filter(x => x.plochy));      // počítajú sa, až keď ich niekto potrebuje (podpery samy nie)
  // strecha: najprv na podlaží prvku, inak najnižšia nad ním; steny z podlažia tej strechy
  const strechaNad = (id, P, u, od, po) => { const moje = pd(id).id; return strechy().filter(x => x.plochy.some(f => { const r = rozsah(P, u, od, po, f.body); return r && r[1] - r[0] > EPS; })).sort((a, b) => (b.pd === moje) - (a.pd === moje) || a.z - b.z)[0]; };
  return {pd, strechaNad, opory: (id, vsetky = false) => O.concat(N.filter(o => vsetky || !o.nizko)).filter(o => o.pd === id)};
}
