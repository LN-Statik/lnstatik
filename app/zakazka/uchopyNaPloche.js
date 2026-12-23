// Úchopy vybratých prvkov na ploche: kde sú, ktorý je pod kurzorom a ako sa kreslia (stred hrany jemnejšie, pod kurzorom väčší). Čo úchop spraví, počíta uchopy.js.
// Vlastník: tento súbor; zvonka uchopyNaPloche({SC, S, Z, m3, plocha, vybrane}) → {kresli() → [objekt…], pod(ev) → úchop | null, nad(úchop | null) → či sa zmenil}.
import * as THREE from '../vendor/three.module.min.js';
import {zoznamUchopov} from './uchopy.js';
import {UCHOP} from './materialy.js';
import {UI} from '../prvky/prvky.js';
import {JE_KROV} from '../model/dreva.js';
import {jeKresba} from '../model/kresba.js';
import {plochyStrechy} from '../model/strecha.js';

const M = 0.001, CHYT_PX = 8, kluc = u => u && u.id + '|' + u.k, stredovy = u => u.k === 'stred' || /^[hs]\d/.test(u.k);      // stred hrany (stena, pomúrnica, strecha, kresba)
export function uchopyNaPloche({SC, S, Z, m3, plocha, vybrane}) {
  let nad = null; const pd = id => S.p.model.podlazia.find(x => x.id === id) || S.p.model.podlazia[0];
  // výška, v ktorej prvok úchopy má: stena vrch, strecha odkvap, kresba podlaha
  const vyska = p => { const P = pd(p.pd), ui = UI.get(p.typ); return ui && ui.vyskaUchopu ? ui.vyskaUchopu(p, P, S.p.model) : ui || JE_KROV(p.typ) ? P.z + P.h : p.typ === 'strecha' ? P.z + P.h + (p.dz || 0) : jeKresba(p) ? P.z : P.z + p.v; };
  // zoznam sa počíta raz po zmene modelu, zobrazenia alebo výberu, nie pri každom pohybe myši
  let hotove = null; for (const x of [S, Z]) x.naZmenu(() => { hotove = null; });
  const T = {drevo: id => m3.dreva().find(x => x.p.id === id), teleso: id => m3.telesa().find(x => x.id === id), plochy: r => plochyStrechy(r, vyska(r)).plochy, casti: () => m3.murivo()}, spocitaj = () => zoznamUchopov(S.p.model.prvky, vybrane, (p, druh) => Z.vybratelny(p, druh), vyska, T);
  const vsetky = () => { const k = [...vybrane].join(); if (!hotove || hotove.k !== k) hotove = {k, U: spocitaj()}; return hotove.U; }, bod = ({bod: b, vid = b, z}) => new THREE.Vector3(vid[0] * M, vid[1] * M, z * M);
  return {
    kresli() {
      const U = vsetky(), je = u => kluc(u) === kluc(nad), body = (L, mat, poradie) => L.length ? [Object.assign(new THREE.Points(new THREE.BufferGeometry().setFromPoints(L.map(bod)), mat), {renderOrder: poradie})] : [];
      return [...body(U.filter(u => !je(u) && !stredovy(u)), UCHOP.bod, 1000), ...body(U.filter(u => !je(u) && stredovy(u)), UCHOP.stred, 1000), ...body(U.filter(je), UCHOP.nad, 1001)];
    },
    // najbližší (okraj a hrana strechy môžu byť blízko)
    pod(ev) { const r = plocha.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top; let naj = CHYT_PX, out = null; for (const u of vsetky()) { const [x, y] = SC.naObrazovku(bod(u)), d = Math.hypot(x - mx, y - my); if (d < naj || (d === naj && !out)) { naj = d; out = u; } } return out; },
    nad(u) { const zmena = kluc(u) !== kluc(nad); nad = u; return zmena; },
  };
}
