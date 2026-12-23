// Murovaná stavba na pôdoryse výkresu. Pohľad zhora ukáže strop aj s nosníkmi a steny pod ním čiarkovane; rez podlažím preklady nad otvormi (bodkočiarkovane) a vence ako obrys nad rezom; rez pod podlahou základy (inde sa základy nekreslia – zakrýva ich podlaha).
// Vlastník: tento súbor (čistý výpočet); zvonka BETONOVE (druhy telies, ktoré kreslí tento súbor), kusyMuriva(Z, podlažie, výška rezu | null) → {pod, rez, nad, navrchu: [kus…], body: [[druh, id, obrys]…]} (kusy: zdroj.js), rezZakladov(Z, podlažie) → mm nad podlahou (záporné) | null (nemá základy).
import {obrys} from '../obrys.js';
import {MURIVO} from '../tvarnice.js';
import {poleNosnikov, castiDosky} from '../stropDoska.js';
import {casti} from './zakryvanie.js';
import {odcitaj, jednotkovy, plus, skalar} from '../rovina.js';

const SIRKA_NOSNIKA = 160, SRAFA = {keram: 'tehla', porob: 'porobeton', izolacia: 'izolaciaVseob'};      // mm: keramický nosník; šrafa prekladu a izolácie podľa materiálu (inak železobetón)
export const BETONOVE = new Set(['patka', 'zdoska', 'sdoska']);
export const srafaSteny = w => MURIVO[w.mat] ? MURIVO[w.mat].srafa : null;
const spolu = (K, kl) => { const G = new Map(); for (const k of K) { const q = kl(k); (G.get(q) || G.set(q, []).get(q)).push(k); } return [...G.values()]; }, obvod = B => B.map((a, i) => [a, B[(i + 1) % B.length]]);
const telesa = (Z, P) => { const je = k => Z.pd(k.w.pd) === P, {hranoly, murivo} = Z.telesa(); return {beton: hranoly.filter(k => BETONOVE.has(k.druh) && je(k)), M: murivo.filter(je)}; };

export function rezZakladov(Z, P) { const {beton, M} = telesa(Z, P), K = [...M, ...beton].filter(k => ['zaklad', 'dt', 'patka'].includes(k.druh)), dosky = beton.filter(k => k.druh === 'zdoska'); return K.length ? Math.round(Math.min(...[...K].map(k => k.z1).filter((z, i, L) => z === Math.max(...L)), ...dosky.map(k => k.z0)) - P.z - 20) : dosky.length ? Math.round((dosky[0].z0 + dosky[0].z1) / 2 - P.z) : null; }

// kusy prekladu vedľa seba (aj s izoláciou medzi nimi) ako jeden obdĺžnik
function obrysPrekladu(K) { const [a, b, , d] = K[0].B, u = jednotkovy(odcitaj(b, a)), n = jednotkovy(odcitaj(d, a)), R = K.flatMap(k => k.B.map(q => skalar(odcitaj(q, a), n))), L = skalar(odcitaj(b, a), u), [k0, k1] = [Math.min(...R), Math.max(...R)]; return [[0, k0], [L, k0], [L, k1], [0, k1]].map(([s, k]) => plus(plus(a, u, s), n, k)); }
export function kusyMuriva(Z, P, zR) {
  const {beton, M} = telesa(Z, P), out = {pod: [], rez: [], nad: [], navrchu: [], body: []}, zaklady = zR != null && zR < P.z;
  const teleso = (K, druh, o = {}) => ({druh, id: K[0].w.id, idy: K.map(k => k.w.id), tr: 'teleso', vypln: K.map(k => k.B), hrany: obrys(K.map(k => k.B)).flatMap(x => x.hrany), casti: K.flatMap(k => casti(k.B)), hore: () => K[0].z1, z: K[0].z1, ...(K[0].druh !== druh ? {telo: K[0].druh} : {}), ...o});      // telo = druh telesa, keď sa na výkrese zapína spolu s iným (základová stena s pásom)
  if (zaklady) { for (const K of spolu([...M.filter(k => k.druh === 'zaklad' || k.druh === 'dt'), ...beton.filter(k => k.druh !== 'sdoska')], k => BETONOVE.has(k.druh) ? k.id : [k.druh, k.z0, k.z1].join())) { const druh = K[0].druh === 'dt' ? 'zaklad' : K[0].druh, {z0, z1} = K[0]; if (z0 >= zR) out.nad.push(teleso(K, druh)); else if (z1 <= zR) out.pod.push(teleso(K, druh)); else out.rez.push(teleso(K, druh, {tr: 'telesoRez', srafa: K[0].druh === 'dt' ? 'debniace' : 'beton'})); for (const k of K) out.body.push([druh, k.w.id, k.B]); }
    return out; }
  // veniec a preklad sú v stene namiesto muriva: pod rezom ich vidno zhora (kúsok pod vrchom steny – keď sú steny skryté), kadiaľ ide rez, tam sú so šrafou cez múr, nad rezom ostane len obrys
  const vStene = (K, druh, nad, o = {}) => { const {z0, z1, mat} = K[0]; if (zR == null || z1 <= zR) out.pod.push(teleso(K, druh, {...o, hore: () => z1 - 1, z: z1 - 1})); else if (z0 < zR) out.navrchu.push(teleso(K, druh, {...o, tr: 'telesoRez', srafa: SRAFA[mat] || 'zelezobeton'})); else nad(K, o); };
  for (const K of spolu(M.filter(k => k.druh === 'veniec'), k => k.z0 + '|' + k.z1)) vStene(K, 'veniec', () => out.nad.push(teleso(K, 'veniec')));
  for (const K of spolu(M.filter(k => k.druh === 'preklad'), k => k.w.id + k.o)) vStene(K, 'preklad', (K, o) => out.navrchu.push({druh: 'preklad', id: K[0].w.id, ...o, tr: 'nadOtvorom', vypln: null, hrany: obvod(obrysPrekladu(K))}), {cast: K[0].w.id + ':' + K[0].o});
  // izolácia pred vencom a prekladom sa zapína s nimi; nad rezom ju ukáže obrys venca
  for (const K of spolu(M.filter(k => k.druh === 'izolacia'), k => [k.pri, k.z0, k.z1, k.pri === 'preklad' ? k.w.id + k.o : ''].join('|'))) vStene(K, K[0].pri, () => {}, K[0].pri === 'preklad' ? {cast: K[0].w.id + ':' + K[0].o} : {});
  if (zR != null) { for (const k of beton) if (k.druh === 'sdoska' && k.z1 > zR) { if (k.z0 >= zR) out.nad.push({druh: 'sdoska', id: k.id, tr: 'teleso', vypln: [k.B], hrany: [k.B, ...k.diery].flatMap(obvod)}); else { out.rez.push({druh: 'sdoska', id: k.id, tr: 'telesoRez', vypln: [k.B, ...k.diery], diery: k.diery.length > 0, hrany: null}); out.body.push(...[k.B, ...k.diery].map(B => ['sdoska', k.id, B])); } } }
  for (const k of beton) { if (k.druh !== 'sdoska' || zR != null && k.z1 > zR) continue; out.pod.push({druh: 'sdoska', id: k.id, tr: 'telesoHl', vypln: [k.B, ...k.diery], diery: k.diery.length > 0, hrany: null, casti: castiDosky(k.w, Z.m.prvky), hore: () => k.z1, z: k.z1}); out.body.push(['sdoska', k.id, k.B], ...k.diery.map(B => ['sdoska', k.id, B]));
    const {nosniky} = poleNosnikov(k.w, Z.m.prvky), a = k.w.u * Math.PI / 180, n = [-Math.sin(a) * SIRKA_NOSNIKA / 2, Math.cos(a) * SIRKA_NOSNIKA / 2]; if (nosniky.length) out.navrchu.push({druh: 'sdoska', id: k.id, tr: 'otvor', vypln: null, hrany: nosniky.flatMap(({A, B}) => [1, -1].map(z => [[A[0] + n[0] * z, A[1] + n[1] * z], [B[0] + n[0] * z, B[1] + n[1] * z]]))});
    const W = Z.telesa().hranoly.filter(q => q.druh === 'stena' && Z.pd(q.w.pd) === P); if (W.length) out.navrchu.push({druh: 'stena', id: W[0].w.id, tr: 'podDoskou', vypln: null, hrany: obrys(W.map(q => q.B)).flatMap(x => x.hrany)}); }
  return out;
}
