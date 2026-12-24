// Pohľad na jeden prvok z dreva (väzník, väzba, väznica, panel, drevená stena, stĺp…) kolmo na jeho rovinu ako výkres: drevá prvku, čo ho nesie (steny, pomúrnice, väznice – rezané rovinou prvku) a strešná rovina nad ním.
//   Rovina pohľadu: vodorovne vzdialenosť po čiare prvku od bodu a, zvislo absolútna výška (mm); panel vo vlastnej rovine po svahu a naprieč. obrat = pohľad z druhej strany (zľava doprava naopak).
//   Cudzie drevo presne ako v 3D (23. 12. používateľ: „na prvý pohľad mi nesedí to, čo si rozkreslil v pohľade na výkrese, a to, čo je v 3D“ – v rohu steny bol len rez susednou stenou v osi, nie jej krajný stĺpik): kus, ktorý prvkom prechádza, je rezaný v jeho osi;
//   kus, ktorý v ňom končí (susedná stena v rohu), vidno tak, ako ho vidno zvonka. Kríž má len to, čo pohľad naozaj reže. Drevo rovnobežné s prvkom (ďalšia stena v rade, nárožná krokva za nárožným väzníkom) na jeho pohľad nepatrí. Stráži to overenie.js.
// Vlastník: tento súbor (čistý výpočet); zvonka pohladPrvku(Z, {prvok, obrat}) → geometria pohľadu (zdroj.js) + x (väzba), vyrez.
import {kotySteny} from '../kotySteny.js';
import {stuzenieVPohlade} from './stuzenieListu.js';
import {rozsah} from '../podklad.js';
import {telesoDreva} from '../telesoDreva.js';
import {obrys} from '../obrys.js';
import {deleniePasov} from '../delenie.js';
import {odcitaj, skalar, vektorovy, plus, plocha} from '../rovina.js';
import {obalBodov, spoj, vypuklyObal} from './tvary.js';
import {zberBodov, menaKusov} from './body.js';
import {podlaPolohy, idOtvoru} from '../otvory.js';
import {nazovOtvoru} from '../znackaOtvoru.js';
import {navrchuVKrizeni} from '../kusySteny.js';
import {znackyUkosov} from '../znackyUkosov.js';

export const OKRAJ = 100;      // mm: voľný okraj výrezu
const DALEKO = 1e5, OKOLO = 1000, KUS_STENY = 500;      // mm: steny a podpery sa hľadajú do 1 m za koncom prvku; pod uložením sa ukáže 0,5 m steny; čo je pod prvkom hlbšie (základová doska pod väzníkom), ho nenesie

// cudzie drevo na pohľade: teleso ako v 3D, na(bod) → [vodorovne, zvislo, vzdialenosť od oka], [h0, h1] = líca prvku (h0 bližšie k oku) → {V: obrys, rez, h} | null (do prvku nezasahuje)
const VIDNO = 0.5, PLOSKA = 25, ROVNOBEZNE = 0.05;      // mm: menej ako toto do prvku len dosadá; mm²: menšia plôška sa nekreslí; sínus uhla, pod ktorým je drevo s prvkom rovnobežné
function cudzie(d, na, [h0, h1], od, po) {
  const D = d.ram ? d.doska : d; if (D) { const S = D.B.map(q => q[0]), R = [Math.min(...S), Math.max(...S)].flatMap(s => [D.k0, D.k1].map(k => na([...plus(plus(D.P, D.u, s), D.n, k), 0]))), H = R.map(q => q[2]); if (Math.max(...H) <= h0 + VIDNO || Math.min(...H) >= h1 - VIDNO || R.every(q => q[0] < od) || R.every(q => q[0] > po)) return null; }
  const F = telesoDreva(d).steny.map(q => q.V.map(na)), H = F.flat().map(q => q[2]), a = Math.min(...H), b = Math.max(...H); if (!F.length || b <= h0 + VIDNO || a >= h1 - VIDNO) return null; const cez = a <= h0 + VIDNO && b >= h1 - VIDNO, os = (h0 + h1) / 2;
  const v = h => F.flatMap(B => B.flatMap((p, i) => { const q = B[(i + 1) % B.length]; return (p[2] < h) === (q[2] < h) ? [] : [[p[0] + (q[0] - p[0]) * (h - p[2]) / (q[2] - p[2]), p[1] + (q[1] - p[1]) * (h - p[2]) / (q[2] - p[2])]]; }));      // kde steny telesa pretínajú rovinu
  const V = vypuklyObal(cez ? v(os) : [...F.flat().filter(q => q[2] >= h0 && q[2] <= h1), ...v(h0), ...v(h1)]); if (V.length < 3 || Math.abs(plocha(V)) < PLOSKA || V.some(q => q[0] < od || q[0] > po)) return null; const rez = cez || a < h0 - VIDNO; return {V, rez, h: rez ? h0 - 1 : a};
}
// kóty drevenej steny v rovine pohľadu
function retazeListu(x, zr) { const K = kotySteny(x), na = L => zr(L.map(s => [s, 0])).map(q => q[0]).sort((a, b) => a - b), t = x.tvar; return {S: na(t.S), V: [t.z0, t.vrch], hore: [na(K.lica), na(K.osi)], dole: [na(K.kratke), na(K.otvory)], bok: [...K.vysky.slice(1, -1), ...K.rozpery].sort((a, b) => a - b)}; }
// okná a dvere drevenej steny: za rámom podfarbené pole (nič, čo by sa dalo pomýliť s drevom), navrchu názov s rozmerom
function otvorySteny(x, zr) {
  const vzadu = [], navrchu = []; for (const o of podlaPolohy(x.p)) {
    const z0 = x.tvar.z0 + o.p, pole = zr([[o.s, z0], [o.s + o.w, z0], [o.s + o.w, z0 + o.h], [o.s, z0 + o.h]]), spolu = {druh: 'otvor', id: x.p.id, cast: idOtvoru(x.p, o), o: null}, [t, pod] = nazovOtvoru(o), medzera = t.indexOf(' '), meno = t.slice(0, medzera), rozmer = t.slice(medzera + 1), [sirka, vyska] = rozmer.split(/ × /), P = pod ? [pod] : [];
    vzadu.push({...spolu, tr: 'otvorPole', vypln: [pole], hrany: null, vzadu: true}); navrchu.push({...spolu, napis: {t, pod, casti: [pole], uzsie: [[meno, rozmer, ...P], [meno, sirka + ' ×', vyska, ...P], [meno, sirka + ' ×', vyska]]}}); }
  return {vzadu, navrchu};
}
export function pohladPrvku(Z, {prvok, obrat = false}) {
  const {hranoly, krov, strechy} = Z.telesa(), x = krov.find(q => q.p.id === prvok); if (!x) return {chyba: 'Prvok v modeli už nie je.'}; if (!x.dreva || !x.dreva.length || !x.tvar) return {chyba: x.chyba || 'Prvok nemá tvar.'};
  const kusy = [], podpery = [], body = zberBodov(), podpera = V => podpery.push({o: obalBodov(V), z: V[2][1]});      // podpery = rezané cudzie telesá (na nich prvok leží) – podľa nich je výrez
  const kus = (druh, id, tr, V, o = {}) => { kusy.push({druh, id, tr, vypln: [V], hrany: null, o: obalBodov(V), ...o}); body.pridaj(druh, id, V, {kus: o.kus}); };
  let zr = V => V; const R = x.dreva[0].ram;
  if (R) { const N = menaKusov(x.dreva); x.dreva.forEach((d, i) => { if (d.ram === R) kus(x.druh, x.p.id, 'drevoHl', d.B, {kus: N[i]}); }); }
  else {
    const P = x.p.a || x.dreva[0].P, {u, n} = x, S = x.tvar.S, od = S[0] - OKOLO, po = S[1] + OKOLO; if (obrat) zr = V => V.map(([s, z]) => [-s, z]);
    // zvislé telesá na čiare prvku: rez stenou, pomúrnicou, stropom…; obrysy murovanej steny s otvorom má v častiach
    // rovina prvku telesom naozaj ide; keď ide presne po hrane, len vtedy, keď je murivo aj z druhej strany (šikmá škára v rohu dvoch stien)
    const steny = [], R0 = hranoly.filter(k => Z.pd(k.w.pd) === Z.pd(x.p.pd) && k.w.id !== x.p.id).flatMap(k0 => (k0.casti || [k0]).map(k => { const r = rozsah(P, u, od, po, k.B); if (!r || r[1] - r[0] <= 1) return null; const Y = k.B.map(q => skalar(odcitaj(q, P), n)); return {k0, k, r, bok: Math.min(...Y) >= 0 ? 1 : Math.max(...Y) <= 0 ? -1 : 0}; }).filter(Boolean)), spolu = (a, b) => Math.min(a[1], b[1]) - Math.max(a[0], b[0]) > 1;
    for (const {k0, k, r, bok} of R0) { if (bok && !R0.some(q => q.bok === -bok && spolu(q.r, r) && spolu([q.k.z0, q.k.z1], [k.z0, k.z1]))) continue; const V = zr([[r[0], k.z0], [r[1], k.z0], [r[1], k.z1], [r[0], k.z1]]);
      if (k0.druh === 'stena') { steny.push(V); podpera(V); body.pridaj('stena', k0.id, V); } else kus(k0.druh, k0.id, (k0.druh === 'pom' ? 'pom' : 'teleso') + 'Rez', V, {hl: 0, vzadu: true}); podpera(V); }
    if (steny.length) kusy.unshift({druh: 'stena', id: 'steny', tr: 'stenaRez', vypln: steny, hrany: obrys(steny).flatMap(o => o.hrany), o: obalBodov(steny.flat()), hl: 0, vzadu: true});      // steny, ktoré sa dotýkajú, sú v reze jedno murivo
    // drevá: vlastné v rovine prvku celé, cudzie ako v 3D; vzadu skôr, vpredu neskôr (h = vzdialenosť od oka)
    const zn = obrat ? -1 : 1, na = q => { const e = odcitaj(q, P); return [zn * skalar(e, u), q[2], zn * skalar(e, n)]; }, lic = [Infinity, -Infinity], cudzi = [], ukosy = [];
    for (const y of krov) { if (!y.dreva || y.p.typ === 'stuz' || Z.pd(y.p.pd) !== Z.pd(x.p.pd)) continue; const N = menaKusov(y.dreva); for (const [i, d0] of y.dreva.entries()) { if (y !== x) { if (Math.abs(vektorovy((d0.doska || d0).u || y.u, u)) > ROVNOBEZNE) cudzi.push([y, d0, N[i]]); continue; }
      const d = d0.ram ? d0.doska : d0; if (!d) continue; const e = odcitaj(d.P, P); if (Math.abs(vektorovy(d.u, u)) >= 1e-3) { if (!d0.ram) cudzi.push([y, d0, N[i]]); continue; }
      const smer = Math.sign(skalar(d.u, u)), o = skalar(e, u), [h1, h2] = [d.k0, d.k1].map(k => zn * (skalar(e, n) + smer * k)); lic[0] = Math.min(lic[0], h1, h2); lic[1] = Math.max(lic[1], h1, h2); kus(x.druh, x.p.id, 'drevoHl', zr(d.B.map(([s, z]) => [o + smer * s, z])), {hl: Math.min(h1, h2) + (h1 + h2) * 1e-4 - navrchuVKrizeni(d, i, h1 < h2) * 1e-6, vlastne: true, kus: N[i]}); const naList = L => L.map(U => zr(U.map(([s, z]) => [o + smer * s, z]))); for (const q of znackyUkosov(d, h1 > h2)) ukosy.push({druh: x.druh, id: x.p.id, tr: 'ukos', vypln: null, hrany: naList([q.hrana].filter(Boolean)), ciarky: naList(q.ciarky), o: null}); } }
    for (const [y, d, meno] of cudzi) { const q = cudzie(d, na, lic, obrat ? -po : od, obrat ? -od : po); if (!q) continue; kus(y.druh, y.p.id, q.rez ? 'drevoRez' : 'drevo', q.V, {hl: q.h, kriz: q.rez, kus: meno}); if (y !== x && q.rez) podpera(q.V); }
    kusy.sort((a, b) => !!b.vzadu - !!a.vzadu || b.hl - a.hl); if (x.p.typ === 'stena') { const O = otvorySteny(x, zr); kusy.unshift(...O.vzadu); kusy.push(...O.navrchu); }
    kusy.push(...ukosy); kusy.push(...stuzenieVPohlade(x, krov.filter(y => y.p.typ === 'stuz' && y.dreva.length && Z.pd(y.p.pd) === Z.pd(x.p.pd)), zr)); if (x.p.typ === 'vaznik') { const H = deleniePasov(x, Z.m.rezivo).flatMap(q => q.spoje).map(q => zr([q.A, q.B])); if (H.length) kusy.push({druh: x.druh, id: x.p.id, tr: 'spoj', vypln: null, hrany: H, o: null}); }
    for (const s of strechy.filter(s => Z.pd(s.p.pd) === Z.pd(x.p.pd))) { const H = s.plochy.map(f => { const r = rozsah(P, u, -DALEKO, DALEKO, f.body), z = t => { const q = plus(P, u, t); return f.rov[0] * q[0] + f.rov[1] * q[1] + f.rov[2]; }; return r && r[1] - r[0] > 1 && r[0] < po && r[1] > od ? zr([[r[0], z(r[0])], [r[1], z(r[1])]]) : null; }).filter(Boolean);
      if (H.length) { kusy.push({druh: 'strecha', id: s.p.id, tr: 'strecha', vypln: null, hrany: H, o: null}); body.pridaj('strecha', s.p.id, H.flat(), {H: H.map((_, i) => [2 * i, 2 * i + 1])}); } }
    const uzly = x.tvar.uzly && x.tvar.uzly.h ? [...x.tvar.uzly.h, ...x.tvar.uzly.d].map(q => [q.s, q.z]) : []; if (uzly.length) body.pridaj(x.druh, x.p.id, zr(uzly), {H: [], kus: 'uzly'});
  }
  const vl = kusy.filter(k => k.vlastne || R).reduce((o, k) => spoj(o, k.o), null), jeho = podpery.filter(p => p.o[0] < vl[2] + 1 && p.o[2] > vl[0] - 1 && p.z > vl[1] - KUS_STENY), pod = jeho.map(p => p.z), dole = Math.min(vl[1], ...pod) - (pod.length ? KUS_STENY : 0);
  const L = jeho.filter(p => p.o[3] > dole).reduce((o, p) => spoj(o, p.o), vl), vyrez = [Math.min(vl[0], L[0]) - OKRAJ, dole - (pod.length ? 0 : OKRAJ), Math.max(vl[2], L[2]) + OKRAJ, vl[3] + OKRAJ];
  return {kusy, body: body.L, vyrez, x, krov, zr, ...(x.p.typ === 'stena' && !R ? {retaze: retazeListu(x, zr)} : {})};
}
