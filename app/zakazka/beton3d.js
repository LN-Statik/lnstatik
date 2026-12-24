// Časti murovanej stavby na ploche: veniec a preklady v stene, základy (pás, múrik, pätka, doska) a murovaný strop.
//   3D: plné telesá s textúrou (textury.js), strop priesvitný ako steny (drevo nad ním a pod ním ostane vidno). 2D: čo je nad rezom podlažia, je čiarkovaný obrys; v úrovni Základy sú pásy a pätky plné a doska len naznačená; klik na dosku a strop prepadne na to, čo je pod nimi.
//   Izolácia pred vencom a prekladom je v 3D vlastná vrstva zvonka (23. 12. používateľ: „nech v 3D vidím izoláciu vo venci, keď už tam má byť“); patrí im – klik vyberie ich, po výbere si nechá svoju farbu, aby bolo vidno jej hrúbku.
//   Veniec a základ sú liate v celku: v rohu ani v styku stien nesmie byť škára ani čiara (23. 12. používateľ: „takéto čiary na venci v rohu nechcem mať v 3D ani vlastne nikde“). Líce majú spoločné so stenou – že vidno vždy veniec a nič nebliká, dáva odsadenie priesvitnej steny (materialy.js).
// Vlastník: tento súbor; zvonka kresliBeton(c) – c dáva model3d.js (c.murivo = telesaMuriva, c.telesa = telesaModelu).
import * as THREE from '../vendor/three.module.min.js';
import {obrys} from '../model/obrys.js';
import {plocha, jednotkovy, odcitaj} from '../model/rovina.js';
import {idTelesa} from '../model/liatyBeton.js';
import {poleNosnikov} from '../model/stropDoska.js';
import {hranol, zber} from './murivo3d.js';
import {PISMO} from './popisy3d.js';
import {tvar} from './tvary.js';
import {suradnice} from './textury.js';

const SIRKA_NOSNIKA = 160, NAVRCH = 500, DRUH = {dt: 'zaklad'}, NA_STOTINU = B => B.map(q => q.map(v => Math.round(v * 100) / 100));      // mm: šírka keramického nosníka; podfarbenie nad pomúrnicou; susedné časti majú v škáre presne tie isté body
// hranol s dierami: každá slučka má svoje boky
function doska({B, diery = [], z0, z1}) {
  const Z = zber(), S = [plocha(B) > 0 ? B : [...B].reverse(), ...diery.map(D => plocha(D) < 0 ? D : [...D].reverse())], V = S.map(L => L.map(q => new THREE.Vector2(q[0], q[1]))), W = S.flat();
  for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V[0], V.slice(1))) { const kladny = (W[j][0] - W[i][0]) * (W[k][1] - W[i][1]) - (W[j][1] - W[i][1]) * (W[k][0] - W[i][0]) > 0, [a, b, c] = kladny ? [i, j, k] : [i, k, j]; Z.tri([...W[a], z1], [...W[b], z1], [...W[c], z1]); Z.tri([...W[a], z0], [...W[c], z0], [...W[b], z0]); }
  for (const L of S) L.forEach((a, i) => { const b = L[(i + 1) % L.length]; Z.stvorec([...a, z0], [...b, z0], [...b, z1], [...a, z1]); Z.ciara([...a, z0], [...b, z0]); Z.ciara([...a, z1], [...b, z1]); Z.ciara([...a, z0], [...a, z1]); }); return Z.hotovo();
}
const ciary = (H, z) => H.flatMap(([a, b]) => [...a, z, ...b, z]).map(v => v * 0.001), obvod = B => B.map((a, i) => [a, B[(i + 1) % B.length]]);

// čo z telies vidno, keď sú vedľa seba (veniec, pás, múrik): boky, vodorovné hrany hore a dole, zvislé hrany v rohoch. Kde sa výška mení (stupeň), je vidno len ten stupeň, inak nič.
function obrysyTelies(K) {
  const pre = (k, f) => { const L = [k, ...K.filter(q => q !== k && f(q))]; return obrys(L.map(q => q.B))[0]; };
  return K.map(k => { const vsetky = pre(k, q => q.z0 < k.z1 && q.z1 > k.z0), plne = pre(k, q => q.z0 <= k.z0 && q.z1 >= k.z1), je = new Set(vsetky.rohy.map(String)), vedla = K.filter(q => q !== k && q.z0 < k.z1 && q.z1 > k.z0), od = Math.min(k.z1, ...vedla.map(q => q.z0)), po = Math.max(k.z0, ...vedla.map(q => q.z1));
    return {hrany: plne.hrany, horne: pre(k, q => q.z1 === k.z1).hrany, dolne: pre(k, q => q.z0 === k.z0).hrany, zvisle: [...vsetky.rohy.map(r => [r, k.z0, k.z1]), ...plne.rohy.filter(r => !je.has(String(r))).flatMap(r => [[r, k.z0, od], [r, po, k.z1]])].filter(([, a, b]) => b - a > 1)}; });
}
export function kresliBeton(c) {
  // plné teleso má aj po vybratí len hrany, ktoré naozaj vidno – skryté by presvitali cez dosku nad ním (23. 12. používateľ: „a tu je tiež nejaká anomália“)
  const {MAT, HRANA} = c, v2d = c.pohlad === '2d', hrana = (id, zaklad, plne = !v2d) => c.vyber(id) ? plne ? HRANA.vyberDreva : HRANA.vyber : c.zle(id) ? HRANA.kolizia : c.nad(id) ? HRANA.nad : zaklad;
  const pas = k => k.druh === 'zaklad' || k.druh === 'dt', G = new Map(); for (const k of c.murivo) { const druh = k.pri || DRUH[k.druh] || k.druh, id = idTelesa(k); if (!c.viditelny(k.w, druh) || v2d && k.pri || v2d && k.druh === 'veniec' && k.stena && !k.q.iz && !c.vyber(id) && !c.nad(id)) continue; const kl = [k.druh, k.w.pd, druh === 'preklad' ? k.w.id + k.o : ''].join('|'); (G.get(kl) || G.set(kl, []).get(kl)).push(k); }      // veniec cez celú šírku steny by v pôdoryse len zdvojil jej čiary
  for (const K of G.values()) { const O = c.daj('b' + JSON.stringify(K.map(k => [k.B, k.z0, k.z1])), () => ({O: obrysyTelies(K)})).O;
    K.forEach((k, i) => { const druh = k.pri || DRUH[k.druh] || k.druh, id = idTelesa(k), vyb = c.vyber(id), plny = v2d && (vyb || pas(k)), z = k.z1 + (vyb && !pas(k) ? NAVRCH : 0), smer = k.w.a && jednotkovy(odcitaj(k.w.b, k.w.a));
      const T = v2d ? c.daj('c' + JSON.stringify([O[i].horne, k.z1, plny && [k.B, z]]), () => tvar({ciary: ciary(O[i].horne, k.z1), ...(plny ? {plochy: doska({B: k.B, z0: z - 1, z1: z}).plochy} : {})})) : c.daj('h' + JSON.stringify([k.B, k.z0, k.z1, O[i], smer]), () => { const t = tvar(hranol(NA_STOTINU(k.B), k.z0, k.z1, O[i])); suradnice(t.plochy, {smer: smer || undefined, z0: k.z0 * 0.001}); return t; });
      c.pridaj(T, vyb && !k.pri ? v2d ? MAT.vyberVyplne : MAT.vyberPom : MAT[k.mat], c.zle(k.w.id) && !vyb ? HRANA.kolizia : hrana(id, v2d && !pas(k) ? HRANA.zaRezom : HRANA[k.mat]), id, k.w, druh, {pod: v2d && !pas(k)}); }); }      // v pôdoryse je vybratý veniec podfarbený aj cez pomúrnicu nad ním; základy sú plné, veniec a preklad čiarkované
  for (const k of c.telesa) { if (k.druh !== 'patka' && k.druh !== 'zdoska' && k.druh !== 'sdoska' || !c.viditelny(k.w, k.druh)) continue; const strop = k.druh === 'sdoska', vyb = c.vyber(k.id), kl = JSON.stringify([k.B, k.diery, k.z0, k.z1]);
    if (!v2d) { c.pridaj(c.daj('s' + kl, () => { const t = tvar(doska(k)); suradnice(t.plochy); return t; }), strop ? MAT[vyb ? 'vyber-stena' : 'stena'] : vyb ? MAT.vyberPom : MAT[k.mat], hrana(k.id, strop ? HRANA.stena : HRANA[k.mat], !strop), k.id, k.w, k.druh); continue; }
    const T = c.daj('d' + kl, () => { const D = doska({...k, z0: k.z1 - 1}), S = [k.B, ...(k.diery || [])]; return tvar({plochy: D.plochy, ciary: ciary(S.flatMap(obvod), k.z1)}); }); c.pridaj(T, vyb ? MAT.vyberVyplne : strop ? MAT.nenapadna : MAT[k.mat], hrana(k.id, strop ? HRANA.zaRezom : HRANA[k.mat]), k.id, k.w, k.druh, {pod: k.druh !== 'patka'});
    if (strop) popisStropu(c, k); }
}
// murovaný strop v pôdoryse: osi keramických nosníkov a nápis
function popisStropu(c, k) {
  const p = k.w, N = c.daj('n' + JSON.stringify([p, k.diery, c.telesa.filter(t => t.druh === 'stena' && t.w.pd === p.pd).map(t => t.B)]), () => ({N: poleNosnikov(p, c.prvky).nosniky})).N, u = p.u * Math.PI / 180, n = [-Math.sin(u), Math.cos(u)], h = SIRKA_NOSNIKA / 2;
  if (N.length) c.pridaj(c.daj('o' + JSON.stringify([N, k.z1]), () => tvar({ciary: ciary(N.flatMap(({A, B}) => [h, -h].map(d => [[A[0] + n[0] * d, A[1] + n[1] * d], [B[0] + n[0] * d, B[1] + n[1] * d]])), k.z1)})), null, c.HRANA.symbol, k.id, p, 'sdoska');
  const X = k.B.reduce((s, q) => [s[0] + q[0] / k.B.length, s[1] + q[1] / k.B.length], [0, 0]), t = p.d === 'ker' ? 'keramický strop ' + p.v : 'ŽB doska ' + p.v, f = u > Math.PI / 2 + 1e-6 ? u - Math.PI : u; c.popisy.push({q: {t, p: [X[0] + Math.sin(f) * PISMO / 2, X[1] - Math.cos(f) * PISMO / 2], u: f, vp: PISMO, zar: 'stred'}, z: k.z1, pd: c.pd(p.pd)});
}
