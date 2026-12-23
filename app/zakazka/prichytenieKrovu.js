// Záchytné body pri kreslení a úprave krovu: len to, od čoho sa krov naozaj kladie – obrys domu, priečne a vnútorné steny, okraje a hrany strechy, stĺpy a nosníky, čiary používateľa a už nakreslený krov.
//   23. 12. používateľ: „záchytné body boli čudné a vždy iné.. hlavne ak som už niečo pridal“ – pri celom dome bolo okolo rohu osem rôznych bodov (os steny, obe líca, štyri rohy pomúrnice, odkvap), pri každom pohybe sa chytil iný.
//   Každý cieľ má poradie (0 = najdôležitejší): v dosahu kurzora vyhrá dôležitejší, nie ten o kúsok bližší, a bod tesne pri dôležitejšom sa chytí až po priblížení (chyt v prichytenie.js). Koniec väzníka po jeho čiare tvar nemení, preto stačí jedna čiara na stenu.
// Vlastník: tento súbor (čistý výpočet); zvonka cieleKrovu(prvky, {viditelny(prvok, druh), podlazie(id) → {z, h}, pd (id podlažia), bez (Set id práve upravovaných), zaciatok (hľadá sa prvý bod), stranou (smer prvku, ktorý sa posúva nabok: z čiar platia len rovnobežné s ním, iný krov vôbec nie – ležali by na sebe), konce(id) → [A, B] viditeľného dreva | null})
//   → {body: [[x, y, z, druh, poradie]…], hrany: [[P, Q, z, vnutri (hrebeň, nárožie, krov – nemeria sa od rohu), poradie, [E, F] (rohy domu, od ktorých sa po nej meria)]…], kruhy}.
import {odcitaj, plus, jednotkovy, kolmy, skalar, vektorovy, priesecnik, dlzka} from '../model/rovina.js';
import {obrysyDomu} from '../model/obrysDomu.js';
import {plochyStrechy} from '../model/strecha.js';
import {hranyRovin} from '../model/hranyStrechy.js';
import {jeKresba} from '../model/kresba.js';
import {JE_KROV} from '../model/dreva.js';
import {UI} from '../prvky/prvky.js';
import {prichytenie, prienik} from './prichytenie.js';

const ROH = 0, HLAVNE = 1, VEDLAJSIE = 2, KROV = 3, NA_CIARE = 2, PRI_STENE = 700, OPORY = new Set(['stlp', 'nosnik', 'komin']), CIARY = new Set(['ciara', 'pomocna', 'obluk', 'kruh']);      // mm: bod na čiare; ako ďaleko od konca steny môže byť líc, na ktorý dosadá
const stred = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], hranyObrysu = B => B.map((P, i) => [P, B[(i + 1) % B.length]]);
const odCiary = ([P, Q], X) => { const u = jednotkovy(odcitaj(Q, P)), e = odcitaj(X, P); return {k: Math.abs(vektorovy(u, e)), t: skalar(u, e), L: dlzka(odcitaj(Q, P))}; }, naHrane = (H, X, vola = NA_CIARE) => { const {k, t, L} = odCiary(H, X); return k <= vola && t >= -vola && t <= L + vola; };
const rovnobezne = (a, b) => Math.abs(vektorovy(jednotkovy(a), jednotkovy(b))) < 0.02;

export function cieleKrovu(prvky, {viditelny, podlazie, pd, bez = new Set(), zaciatok = false, stranou = null, konce = () => null}) {
  const body = [], hrany = [], bod = (X, z, druh, por) => body.push([X[0], X[1], z, druh, por]), naPodlazi = (typ, druh = typ) => { const V = prvky.filter(p => p.typ === typ && viditelny(p, druh)), L = V.filter(p => p.pd === pd); return L.length ? L : V; };
  const steny = naPodlazi('stena'), vrch = w => podlazie(w.pd).z + w.v, obrysy = steny.length ? obrysyDomu(steny).flatMap(hranyObrysu) : [], vonku = [];
  // obrys domu: rohy, stredy strán a kde naň dosadajú priečne steny (os, potom líca)
  const lica = steny.map(w => { const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u); return {w, u, os: w.a, L: plus(w.a, n, w.t / 2), P: plus(w.a, n, -w.t / 2), S: stred(w.a, w.b), n}; });
  for (const [P, Q] of obrysy) { const kto = lica.find(q => [1, -1].some(k => naHrane([P, Q], plus(q.S, q.n, k * q.w.t / 2)))), z = kto ? vrch(kto.w) : podlazie(pd).z + podlazie(pd).h; vonku.push({P, Q, z}); if (kto) kto.vonku = true; hrany.push([P, Q, z, false, ROH, [P, Q]]); bod(P, z, 'koncove', ROH); bod(stred(P, Q), z, 'stredy', HLAVNE); }
  for (const q of lica) { const {w, u} = q; if (bez.has(w.id)) continue; for (const {P, Q, z} of vonku) { const e = odcitaj(Q, P); if (rovnobezne(u, e)) continue; for (const [B, por] of [[q.os, HLAVNE], [q.L, VEDLAJSIE], [q.P, VEDLAJSIE]]) { const X = priesecnik(B, u, P, e); if (X && naHrane([P, Q], X) && Math.min(dlzka(odcitaj(X, w.a)), dlzka(odcitaj(X, w.b))) <= PRI_STENE && dlzka(odcitaj(X, P)) > NA_CIARE && dlzka(odcitaj(X, Q)) > NA_CIARE) bod(X, z, 'koncove', por); } }
    if (q.vonku) continue; const z = vrch(w), M = [w.a, w.b].map(K => vonku.map(({P, Q}) => rovnobezne(u, odcitaj(Q, P)) ? null : priesecnik(w.a, u, P, odcitaj(Q, P))).filter(X => X && dlzka(odcitaj(X, K)) <= PRI_STENE)[0] || K);      // vnútorná stena alebo dom, ktorý ešte nie je uzavretý: jej os
    hrany.push([w.a, w.b, z, false, HLAVNE, M]); if (!obrysy.length) { bod(w.a, z, 'koncove', ROH); bod(w.b, z, 'koncove', ROH); } bod(q.S, z, 'stredy', VEDLAJSIE); }
  // strecha: jej obrys (kde nie je na stenách), odkvap a štít s presahom (meria sa od rohu domu), hrebeň, nárožia a úžľabia
  for (const r of naPodlazi('strecha')) { const P0 = podlazie(r.pd), z = P0.z + P0.h + (r.dz || 0), O = hranyObrysu(r.body), H = hranyRovin(plochyStrechy(r, z).plochy || []), uzly = H.filter(h => h[2]).flatMap(h => [h[0], h[1]]), kolko = X => uzly.filter(q => dlzka(odcitaj(q, X)) <= NA_CIARE).length;
    for (const [P, Q] of O) { if (vonku.some(v => naHrane([v.P, v.Q], P) && naHrane([v.P, v.Q], Q))) continue; hrany.push([P, Q, z, false, ROH, [P, Q]]); bod(P, z, 'koncove', ROH); bod(stred(P, Q), z, 'stredy', HLAVNE); }
    const meraj = (P, Q) => { const e = odcitaj(Q, P), u = jednotkovy(e), N = O.filter(([A, B]) => rovnobezne(e, odcitaj(B, A))).map(h => ({h, k: odCiary([P, Q], h[0]).k})).sort((a, b) => a.k - b.k)[0]; return N ? N.h.map(X => plus(P, u, skalar(odcitaj(X, P), u))) : [P, Q]; };
    for (const [P, Q, medzi] of H) { if (bez.has(r.id)) continue; const zS = (P[2] + Q[2]) / 2; if (medzi) { hrany.push([P, Q, zS, true, HLAVNE]); for (const X of [P, Q]) bod(X, X[2], 'koncove', kolko(X) > 1 ? HLAVNE : VEDLAJSIE); bod(stred(P, Q), zS, 'stredy', VEDLAJSIE); }
      else if (!O.some(h => naHrane(h, P) && naHrane(h, Q))) { hrany.push([P, Q, zS, false, VEDLAJSIE, meraj(P, Q)]); bod(P, P[2], 'koncove', VEDLAJSIE); bod(Q, Q[2], 'koncove', VEDLAJSIE); } } }
  for (const p of prvky) { if (!OPORY.has(p.typ) || !viditelny(p, p.typ) || !UI.get(p.typ).ciele || bez.has(p.id)) continue; const C = UI.get(p.typ).ciele(p, podlazie(p.pd), prvky); body.push(...C.body.map(b => [...b.slice(0, 4), VEDLAJSIE])); hrany.push(...C.hrany.map(([P, Q, z]) => [P, Q, z, true, VEDLAJSIE])); }
  // čiary používateľa (pomôcky na kladenie) majú prednosť ako obrys domu
  const K = prichytenie(prvky.filter(p => jeKresba(p) && CIARY.has(p.typ)), {viditelny, podlazie, bez, priesecniky: false}); body.push(...K.body.map(b => [...b.slice(0, 4), ROH])); hrany.push(...K.hrany.map(([P, Q, z]) => [P, Q, z, false, ROH, [P, Q]]));
  // nakreslený krov: jeho čiary; konce a stredy až pri druhom bode – na mieste, kde už krov stojí, sa ďalší nezačína
  const osi = []; if (!stranou) for (const p of prvky) { if (!JE_KROV(p.typ) || p.pd !== pd || !viditelny(p, p.typ) || bez.has(p.id)) continue; const z = podlazie(p.pd).z + podlazie(p.pd).h, [A, B] = konce(p.id) || [p.a, p.b]; osi.push([A, B, z, true, KROV]); if (!zaciatok) { bod(A, z, 'koncove', KROV); bod(B, z, 'koncove', KROV); bod(stred(A, B), z, 'stredy', KROV); } }
  const L = zaciatok ? hrany : hrany.concat(osi); for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const X = prienik(L[i], L[j]); if (X) bod(X, L[i][2], 'priesecnik', Math.max(L[i][4], L[j][4])); }
  return {body, hrany: stranou ? hrany.filter(([P, Q]) => rovnobezne(odcitaj(Q, P), stranou)) : hrany.concat(osi), kruhy: K.kruhy};
}
