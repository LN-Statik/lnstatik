// Úchopy vybratých prvkov na ploche: kde sú, ktorý je pod kurzorom a ako sa kreslia (stred hrany jemnejšie, pod kurzorom väčší). Čo úchop spraví, počíta uchopy.js.
//   Hrana vybratého obrysu (strecha, základová doska, strop, šrafa, čiara) mimo bodov ponúkne nový roh – krúžok s plusom; klik alebo potiahnutie ho pridá (24. 12. používateľ: „neviem pridať bod alebo upraviť pri základovej doske“).
// Vlastník: tento súbor; zvonka uchopyNaPloche({SC, S, Z, m3, plocha, vybrane}) → {kresli() → [objekt…], pod(ev) → úchop | null (novy = poradie hrany, na ktorej roh ešte nie je), nad(úchop | null) → či sa zmenil, stredny(id) → úchop v strede prvku (posúva ho celý) | undefined}.
import * as THREE from '../vendor/three.module.min.js';
import {zoznamUchopov} from './uchopy.js';
import {UCHOP} from './materialy.js';
import {UI} from '../prvky/prvky.js';
import {JE_KROV} from '../model/dreva.js';
import {jeKresba} from '../model/kresba.js';
import {plochyStrechy} from '../model/strecha.js';

const M = 0.001, CHYT_PX = 8, HRANA_PX = 5, BOK_PX = 14, kluc = u => u && u.id + '|' + u.k + (u.novy != null ? u.bod.map(Math.round) : ''), stredovy = u => u.k === 'stred' || /^[hs]\d/.test(u.k);      // stred hrany (stena, pomúrnica, strecha, kresba)
export function uchopyNaPloche({SC, S, Z, m3, plocha, vybrane}) {
  let nad = null; const pd = id => S.p.model.podlazia.find(x => x.id === id) || S.p.model.podlazia[0];
  // výška, v ktorej prvok úchopy má: stena vrch, strecha odkvap, kresba podlaha
  const vyska = p => { const P = pd(p.pd), ui = UI.get(p.typ); return ui && ui.vyskaUchopu ? ui.vyskaUchopu(p, P, S.p.model) : ui || JE_KROV(p.typ) ? P.z + P.h : p.typ === 'strecha' ? P.z + P.h + (p.dz || 0) : jeKresba(p) ? P.z : P.z + p.v; };
  // zoznam sa počíta raz po zmene modelu, zobrazenia alebo výberu, nie pri každom pohybe myši
  let hotove = null; for (const x of [S, Z]) x.naZmenu(() => { hotove = null; });
  const T = {drevo: id => m3.dreva().find(x => x.p.id === id), teleso: id => m3.telesa().find(x => x.id === id), plochy: r => plochyStrechy(r, vyska(r)).plochy, casti: () => m3.murivo()}, spocitaj = () => zoznamUchopov(S.p.model.prvky, vybrane, (p, druh) => Z.vybratelny(p, druh), vyska, T);
  const vsetky = () => { const k = [...vybrane].join(); if (!hotove || hotove.k !== k) hotove = {k, U: spocitaj()}; return hotove.U; }, bod = ({bod: b, vid = b, z}) => new THREE.Vector3(vid[0] * M, vid[1] * M, z * M);
  // body na bokoch malého prvku (stĺp, pätka) len vtedy, keď sú na obrazovke dosť ďaleko od bodu v strede
  const vidno = () => { const U = vsetky(), px = u => SC.naObrazovku(bod(u)); return U.some(u => u.bok) ? U.filter(u => { if (!u.bok) return true; const s = U.find(q => q.id === u.id && !q.bok), [a, b] = [px(u), px(s)]; return Math.hypot(a[0] - b[0], a[1] - b[1]) >= BOK_PX; }) : U; };
  // miesto na hrane A → B najbližšie ku kurzoru na obrazovke (v perspektíve sa podiel hľadá postupným zjemnením)
  function naHrane(A, B, mx, my) {
    const miesto = t => ({bod: [0, 1].map(i => A.bod[i] + (B.bod[i] - A.bod[i]) * t), z: A.z + (B.z - A.z) * t}); let a = 0, b = 1, naj = {d: Infinity, t: 0};
    for (let k = 0; k < 4; k++) { const kr = (b - a) / 8; for (let i = 0; i <= 8; i++) { const t = a + kr * i, [x, y] = SC.naObrazovku(bod(miesto(t))), d = Math.hypot(x - mx, y - my); if (d < naj.d) naj = {d, t}; } a = Math.max(0, naj.t - kr); b = Math.min(1, naj.t + kr); }
    return {...miesto(naj.t), d: naj.d};
  }
  function novyRoh(mx, my) {
    const U = vsetky(); let naj = null; for (const s of U) { const [, h, i] = /^([hs])(\d+)$/.exec(s.k) || []; if (!h) continue; const r = h === 'h' ? 'r' : 'v', roh = j => U.find(u => u.id === s.id && u.k === r + j), A = roh(+i), B = roh(+i + 1) || roh(0); if (!A || !B) continue;
      const X = naHrane(A, B, mx, my); if (X.d <= HRANA_PX && (!naj || X.d < naj.d)) naj = {...A, k: r + (+i + 1), novy: +i, bod: X.bod, os: X.bod, vid: undefined, pevny: A.bod.slice(), z: X.z, d: X.d}; } return naj;
  }
  return {
    kresli() {
      const U = vidno(), je = u => kluc(u) === kluc(nad), body = (L, mat, poradie) => L.length ? [Object.assign(new THREE.Points(new THREE.BufferGeometry().setFromPoints(L.map(bod)), mat), {renderOrder: poradie})] : [];
      return [...body(U.filter(u => !je(u) && !stredovy(u)), UCHOP.bod, 1000), ...body(U.filter(u => !je(u) && stredovy(u)), UCHOP.stred, 1000), ...body(U.filter(je), UCHOP.nad, 1001), ...body(nad && nad.novy != null ? [nad] : [], UCHOP.novy, 1001)];
    },
    // najbližší (okraj a hrana strechy môžu byť blízko)
    pod(ev) { const r = plocha.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top; let naj = CHYT_PX, out = null; for (const u of vidno()) { const [x, y] = SC.naObrazovku(bod(u)), d = Math.hypot(x - mx, y - my); if (d < naj || (d === naj && !out)) { naj = d; out = u; } } return out || novyRoh(mx, my); },
    nad(u) { const zmena = kluc(u) !== kluc(nad); nad = u; return zmena; },
    stredny: id => vsetky().find(u => u.id === id && (u.k === 'bod' || u.k === 'stred')),
  };
}
