// Pôdorys podlažia ako výkres: pohľad zhora (všetko, čo na podlaží je – nižšie zakryté vyšším), alebo vodorovný rez vo výške rez (mm nad podlahou): rezané kusy hrubo, nižšie tenko, vyššie len obrys čiarkovane (pohľad to zapína zvlášť).
// Vlastník: tento súbor (čistý výpočet); zvonka podorys(Z, {pd, rez}) → geometria pohľadu (zdroj.js).
import {obrys} from '../obrys.js';
import {hranyRovin} from '../hranyStrechy.js';
import {podorysDreva, JE_KROV} from '../dreva.js';
import {jeKresba, druhKresby, ciaryKresby, odSpodku} from '../kresba.js';
import {odcitaj, skalar, plus, jednotkovy, kolmy, vypuklyObal} from '../rovina.js';
import {idOtvoru} from '../otvory.js';
import {znackaOtvoru} from '../znackaOtvoru.js';
import {casti, odSpodu, spolocnyBod, vnutri} from './zakryvanie.js';
import {obalBodov} from './tvary.js';
import {zberBodov, obvod, menaKusov} from './body.js';
import {kusyMuriva, srafaSteny, BETONOVE} from './murivoListu.js';
import {kusyStuzenia} from './stuzenieListu.js';
import {kruh} from '../profily.js';

const SPOLOCNY_OBRYS = k => !k.sam && k.druh === 'stena';      // murivo nemá v styku čiaru; ostatné telesá majú vlastný obvod
const priS = (B, s) => { let a = Infinity, b = -Infinity; B.forEach((P, i) => { const Q = B[(i + 1) % B.length]; if ((P[0] - s) * (Q[0] - s) > 0) return; for (const z of Math.abs(Q[0] - P[0]) < 1e-9 ? [P[1], Q[1]] : [P[1] + (Q[1] - P[1]) * (s - P[0]) / (Q[0] - P[0])]) { a = Math.min(a, z); b = Math.max(b, z); } }); return b >= a ? [a, b] : null; };
const priZ = (B, z) => { const S = []; B.forEach((P, i) => { const Q = B[(i + 1) % B.length]; if ((P[1] < z) !== (Q[1] < z)) S.push(P[0] + (Q[0] - P[0]) * (z - P[1]) / (Q[1] - P[1])); }); return S.sort((a, b) => a - b); };      // miesta, kde obrys prechádza výškou z (vždy párny počet)
const rozsahZ = d => { const Z = d.ram ? rohyRamu(d).map(q => q[2]) : d.B.map(q => q[1]); return [Math.min(...Z), Math.max(...Z)]; };
// drevo panelu leží vo vlastnej rovine: rohy v priestore, pôdorys = ich vypuklý obal, výška vrchu z roviny
function rohyRamu({ram: {P, U, V, N}, B, k0, k1}) { return [k0, k1].flatMap(k => B.map(([s, t]) => [0, 1, 2].map(i => P[i] + U[i] * s + V[i] * t + N[i] * k))); }

const okruhly = d => kruh(d.kruh).map(([s, k]) => plus(plus(d.P, d.u, s), d.n, k));      // okrúhly stĺp
// drevo ako kus výkresu: pôdorys a výška vrchu v bode
function kusDreva(x, d, B = null) {
  const zaklad = {druh: x.druh, id: x.p.id, tr: 'drevo', hrany: null}; if (d.ram) { const R = rohyRamu(d), V = vypuklyObal(R), {P, N} = d.ram, zR = Math.max(...R.map(q => q[2])), hore = q => Math.abs(N[2]) < 0.1 ? zR : Math.min(zR, P[2] + (d.k1 - N[0] * (q[0] - P[0]) - N[1] * (q[1] - P[1])) / N[2]); return V.length > 2 ? {...zaklad, vypln: [V], casti: casti(V), hore, z: zR} : null; }
  const V = d.kruh ? okruhly(d) : podorysDreva(B ? {...d, B} : d); if (V.length < 3) return null; const S = (B || d.B).map(q => q[0]), a = Math.min(...S), b = Math.max(...S), hore = q => { const r = priS(B || d.B, Math.max(a + 0.01, Math.min(b - 0.01, skalar(odcitaj(q, d.P), d.u)))); return r ? r[1] : -Infinity; };
  return {...zaklad, vypln: [V], casti: casti(V), hore, z: Math.max(...(B || d.B).map(q => q[1]))};
}
// kus väzby celý pod iným kusom tej istej väzby (dolný pás a výplň pod horným pásom) sa nekreslí
const bezZakrytych = K => K.filter((k, i) => !K.some((o, j) => { if (i === j || !k.vypln[0].every(q => vnutri(o.casti, q))) return false; const q = spolocnyBod(k.casti, o.casti); if (!q) return false; const a = k.hore(q), b = o.hore(q); return b > a + 0.2 || (Math.abs(a - b) <= 0.2 && j < i); }));
const orezNad = (B, z) => { const out = []; B.forEach((P, i) => { const Q = B[(i + 1) % B.length]; if (P[1] <= z) out.push(P); if ((P[1] < z && Q[1] > z) || (P[1] > z && Q[1] < z)) out.push([P[0] + (Q[0] - P[0]) * (z - P[1]) / (Q[1] - P[1]), z]); }); return out; };

function kusyKrovu(x, zR) {      // zR = výška rezu alebo null → {pod: [], rez: [], nad: []}
  const out = {pod: [], rez: [], nad: [], skryte: []}, N = menaKusov(x.dreva); for (const [i, d] of x.dreva.entries()) { const kus = N[i], daj = (kam, B) => { const k = kusDreva(x, d, B); if (k) out[kam].push({...k, kus}); }; if (zR == null) { daj('pod'); continue; } const [a, b] = rozsahZ(d); if (a >= zR) { daj('nad'); continue; } if (b <= zR || d.ram) { daj('pod'); continue; }
    const dole = orezNad(d.B, zR); if (dole.length > 2) daj('pod', dole); const S = priZ(d.B, zR); for (let i = 0; i + 1 < S.length; i += 2) { const V = d.kruh ? okruhly(d) : podorysDreva({...d, B: [[S[i], zR], [S[i + 1], zR]]}); if (V.length > 2 && S[i + 1] - S[i] > 0.5) out.rez.push({druh: x.druh, id: x.p.id, tr: 'drevoRez', vypln: [V], hrany: null, kriz: !x.mat, ...(x.mat ? {srafa: x.mat === 'ocel' ? 'plna' : 'zelezobeton'} : {}), kus: kus + 'r' + i}); } }
  for (const k of ['pod', 'nad']) { const V = bezZakrytych(out[k]); if (k === 'pod') out.skryte = out[k].filter(q => !V.includes(q)); out[k] = V; } return out;
}
function kusyTelies(H, zR) {      // zvislé hranoly: steny z jedného materiálu so spoločným obrysom, murovaná stena s otvormi má pri reze časti okolo nich
  const G = new Map(), out = {pod: [], rez: [], nad: []}, L = zR == null ? H : H.flatMap(k => k.casti ? k.casti.map(c => ({...k, ...c})) : [k]);
  for (const k of L) { const kde = zR == null || k.z1 <= zR ? 'pod' : k.z0 >= zR ? 'nad' : 'rez'; if (k.pata && kde !== 'rez') continue;      // čo zo steny ide pod podlahu, zakrýva podlaha; vidno ju, len keď ju reže rovina základov
    const kl = kde + '|' + (SPOLOCNY_OBRYS(k) ? [k.druh, kde === 'rez' ? srafaSteny(k.w) || '' : k.z1].join('|') : k.id + '|' + k.z1); (G.get(kl) || G.set(kl, {kde, L: []}).get(kl)).L.push(k); }
  for (const {kde, L: K} of G.values()) { const O = obrys(K.map(k => k.B)), znama = K[0].druh === 'stena' || K[0].druh === 'pom' ? K[0].druh : 'teleso'; out[kde].push({druh: K[0].druh, id: K[0].w.id, idy: K.map(k => k.w.id), tr: znama + (kde === 'rez' ? 'Rez' : ''), vypln: K.map(k => k.B), hrany: O.flatMap(o => o.hrany), casti: K.flatMap(k => casti(k.B)), hore: () => K[0].z1, z: K[0].z1, ...(kde === 'rez' && K[0].druh === 'stena' && srafaSteny(K[0].w) ? {srafa: srafaSteny(K[0].w)} : {})}); }
  return out;
}

export function podorys(Z, {pd: idPd, rez = null}) {
  const P = Z.pd(idPd), je = p => Z.pd(p.pd) === P, {hranoly, krov, strechy} = Z.telesa(), zR = rez == null ? null : P.z + rez + 0.01, H = hranoly.filter(k => je(k.w) && !BETONOVE.has(k.druh)), B = kusyMuriva(Z, P, zR), X0 = krov.filter(x => je(x.p) && x.tvar && x.dreva), X = X0.filter(x => x.p.typ !== 'stuz'), stuzenie = kusyStuzenia(X0.filter(x => x.p.typ === 'stuz'), zR != null);
  const T = kusyTelies(H, zR), D = X.map(x => [x, kusyKrovu(x, zR)]), kusy = odSpodu([...B.pod, ...T.pod, ...D.flatMap(([, k]) => k.pod)]).concat(B.rez, T.rez, D.flatMap(([, k]) => k.rez), B.navrchu, [...T.nad, ...B.nad, ...D.flatMap(([, k]) => k.nad)].map(k => ({...k, nad: true})));
  kusy.push(...stuzenie); for (const s of strechy.filter(s => je(s.p) && s.plochy.length)) kusy.push({druh: 'strecha', id: s.p.id, tr: 'strecha', vypln: null, hrany: hranyRovin(s.plochy).map(([a, b]) => [a.slice(0, 2), b.slice(0, 2)]), ...(zR == null ? {} : {nad: true})});
  // okná a dvere podlažia, cez ktoré rez ide: zaužívaná značka (zhora sú pod prekladom)
  if (zR != null) for (const w of Z.m.prvky) { if (w.typ !== 'stena' || !w.otvory || !je(w) || !Z.tlaci(w)) continue; for (const o of w.otvory) if (o.p <= rez && o.p + o.h >= rez) { const {ciary, symbol} = znackaOtvoru(w, o), u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), roh = (s, k) => plus(plus(w.a, u, s), n, k * w.t / 2); kusy.push({druh: 'otvor', id: w.id, cast: idOtvoru(w, o), oblast: [[roh(o.s, -1), roh(o.s + o.w, -1), roh(o.s + o.w, 1), roh(o.s, 1)]], tr: 'otvor', vypln: null, hrany: [...ciary, ...symbol]}); } }
  for (const [x, k] of D) if ((x.znacka || x.popis) && (k.pod.length || k.rez.length)) kusy.push({druh: 'znacky', id: x.p.id, znacka: x});
  // kresba patrí úrovni, na ktorej vznikla (urovne.js): do rezu pod podlahou základy, do rezu nad ňou podlažie, do pohľadu zhora strecha (keď nad podlažím nie je, tak podlažie); staršia bez úrovne je všade
  const UR = rez == null ? strechy.some(s => je(s.p)) || X.some(x => JE_KROV(x.p.typ)) ? 's' : 'ps' : rez < 0 ? 'z' : 'p', K = Z.m.prvky.filter(p => jeKresba(p) && je(p) && (!p.ur || UR.includes(p.ur)) && Z.tlaci(p)).sort(odSpodku); for (const p of K)      // šrafa pod čiarami
    kusy.push({druh: druhKresby(p), id: p.id, kresba: p});
  // body na kótovanie: rohy telies a driev, konce hrán strechy, body kresby
  const body = zberBodov(), {pridaj} = body;
  for (const b of B.body) pridaj(...b); for (const k of H) pridaj(k.druh, k.id, k.B); for (const [x, k] of D) for (const q of [...k.pod, ...k.rez, ...k.skryte]) pridaj(x.druh, x.p.id, q.vypln[0], {kus: q.kus, skryty: k.skryte.includes(q)});
  for (const k of kusy) if (k.druh === 'strecha') pridaj(k.druh, k.id, k.hrany.flat(), {H: k.hrany.map((_, i) => [2 * i, 2 * i + 1])});
  for (const p of K) if (p.typ === 'ciara' || p.typ === 'srafa') pridaj(druhKresby(p), p.id, p.body, {H: obvod(p.body).slice(0, p.zavreta || p.typ === 'srafa' ? undefined : -1)}); else if (p.typ === 'kruh') pridaj('kruh', p.id, [p.s, plus(p.s, [p.r, 0]), plus(p.s, [0, p.r]), plus(p.s, [-p.r, 0]), plus(p.s, [0, -p.r])], {H: []});
  for (const k of kusy) k.o = k.druh === 'pomocna' ? null : k.vypln ? obalBodov(k.vypln.flat()) : k.hrany ? obalBodov(k.hrany.flat()) : k.kresba ? obalBodov(ciaryKresby(k.kresba).flatMap(c => c[0])) : null;
  return kusy.length ? {kusy, body: body.L, krov: krov.filter(x => x.p.a)} : {chyba: 'Na podlaží ' + P.n + ' nič nie je.'};
}
