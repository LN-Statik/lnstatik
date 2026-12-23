// Drevo krovu na ploche: väzníky, väzby, väznice, stĺpy, nosníky, komín, strešné okná, prúty – každý prvok jedno teleso; v pôdoryse so značkou (V1, K2…).
// Vlastník: tento súbor; zvonka kresliKrov(c) (c dáva model3d.js), miestaZnaciek(V) → Map(prvok → [{t, p, u, vp, zar}]) (počíta sa raz po zmene modelu).
import * as THREE from '../vendor/three.module.min.js';
import {dosky} from './doska.js';
import {tvar, klucDreva} from './tvary.js';
import {PISMO} from './popisy3d.js';
import {farbaCiary, lomena} from './ciary.js';
import {znackyVazby} from '../model/znackyPrvkov.js';
import {rozmiestniZnacky} from '../model/miestaZnaciek.js';
import {sirkaTextu} from '../model/kresbaTvary.js';
import {deleniePasov} from '../model/delenie.js';

const M = 0.001, BEZ_TVARU = 200;      // mm: polovica štvorca, ktorý ukazuje prvok bez tvaru (okno mimo strechy)
export const NEPLATNA = farbaCiary({color: 0xE5484D, depthTest: false, transparent: true, toneMapped: false});      // čo sa nedá spraviť: väzba bez strechy, neplatný obrys strechy
// značka väzby v pôdoryse (22. 12. používateľ: „označenie väzníkov mi chýba v pôdoryse“): miesto a smer počíta model/znackyPrvkov.js
const ZNACKA = {vp: PISMO, od: 60, okraj: 90};
const naKrove = x => x.p.typ !== 'stena' && !x.obrys;      // drevené steny a stropy majú vlastné kreslenie
export function miestaZnaciek(V, spoje) {      // spoje = značky spojov, cez ktoré sa nepíše
  const L = V.filter(x => naKrove(x) && x.tvar && x.znacka).flatMap(x => znackyVazby(x, V, {...ZNACKA, spoje}).map(q => ({x, q}))), M = new Map(); rozmiestniZnacky(L, {krov: V, ...ZNACKA, spoje, sirka: sirkaTextu}).forEach((q, i) => { const {x} = L[i]; if (!M.has(x)) M.set(x, []); M.get(x).push(q); }); return M;
}

export function kresliKrov(c) {
  const {MAT, HRANA} = c;
  for (const x of c.V) { if (!naKrove(x) || !c.viditelny(x.p, x.p.typ)) continue; const id = x.p.id, vyb = c.vyber(id), zly = c.zle(id);
    if (!x.tvar) { const P = c.pd(x.p.pd), z = (P.z + P.h) * M, B = x.p.b ? [x.p.a, x.p.b] : [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x.p.a[0] + a * BEZ_TVARU, x.p.a[1] + b * BEZ_TVARU]); c.objekt(lomena(B.map(b => new THREE.Vector3(b[0] * M, b[1] * M, z)), NEPLATNA, 998, !x.p.b)); continue; }      // bez strechy nad sebou: červená čiara, pri prvku na jednom bode štvorec
    const vaznik = x.p.typ === 'vaznik', T = c.daj(klucDreva(x.dreva) + (vaznik ? JSON.stringify([x.typ, c.rezivo]) : ''), () => tvar(dosky(x, vaznik ? deleniePasov(x, c.rezivo).flatMap(q => q.spoje) : [])));
    c.pridaj(T, c.bledy(id) ? MAT.ponuka : vyb ? (x.mat === 'sklo' ? MAT.vyberSkla : MAT.vyberPom) : zly && MAT.kolizia ? MAT.kolizia : MAT[x.vzhlad || x.mat] || MAT.drevo, c.bledy(id) ? HRANA.ponuka : vyb ? HRANA.vyberDreva : zly ? HRANA.kolizia : c.nad(id) ? HRANA.nadDreva : HRANA[x.vzhlad || x.mat] || HRANA.drevo, id, x.p, x.p.typ);
    if (c.pohlad === '2d' && !c.bledy(id)) for (const q of c.znacky().get(x) || []) c.popisy.push({q, z: x.tvar.vrch || Math.max(...x.tvar.H.map(h => h[1])), pd: c.pd(x.p.pd)}); }
}
