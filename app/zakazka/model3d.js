// Model projektu na ploche (jedna scéna pre 2D aj 3D): steny, pomúrnice, strešné roviny. Model v mm, scéna v m.
// Prestavia sa pri každej zmene modelu alebo zobrazenia (modely sú malé – jednoduché a bez chýb). Vzhľad (materiály, hrany) je v materialy.js.
// Vlastník: tento súbor; zvonka model3d(scena, stav, zobrazenie) → {objekty() (dajú sa vybrať), vyber(ids), nad(id), docasne(prvky, zvyrazni), pohlad(k), obal(), zrus()}.
//   docasne = náhľad počas úpravy / kreslenia: plocha ukáže tieto prvky namiesto modelu (zvýraznené ako vybraté); null = späť na model.
import * as THREE from '../vendor/three.module.min.js';
import {telesaStien} from '../model/steny.js';
import {obrys} from '../model/obrys.js';
import {telesaPom} from '../model/pomurnica.js';
import {plochyStrechy} from '../model/strecha.js';
import {VZHLAD} from './materialy.js';

const M = 0.001;      // mm → m

// zvislý hranol: pôdorys B (mm, vypuklý), od z0 po z1 (mm); každá plocha samostatne = ostré hrany.
// O = spoločný obrys so susednými telesami {hrany, rohy}: boky a čiary len na vonkajších častiach hrán, zvislé čiary len v rohoch obrysu.
// Vracia {plochy, ciary} (geometrie pre plochy a pre čiary hrán).
export function hranol(B, z0, z1, O) {      // export len pre test (plochy lícom von)
  const P = [], C = [], tri = (...V) => V.forEach(([x, y, z]) => P.push(x * M, y * M, z * M)), ciara = (a, b) => C.push(a[0] * M, a[1] * M, a[2] * M, b[0] * M, b[1] * M, b[2] * M);
  // plochy vždy lícom von (21. 12.: telesá stien idú v smere hodín – plochy boli otočené dnu, plné teleso vyzeralo priehľadne)
  const V = B.map(([x, y]) => new THREE.Vector2(x, y)), protiHod = THREE.ShapeUtils.area(V) > 0;      // vrch a spodok – aj nevypuklý (koniec v uzle)
  for (let [i, j, k] of THREE.ShapeUtils.triangulateShape(V, [])) { if (THREE.ShapeUtils.area([V[i], V[j], V[k]]) < 0) [j, k] = [k, j]; tri([...B[i], z1], [...B[j], z1], [...B[k], z1]); tri([...B[i], z0], [...B[k], z0], [...B[j], z0]); }
  for (let [a, b] of O.hrany) { ciara([...a, z0], [...b, z0]); ciara([...a, z1], [...b, z1]); if (!protiHod) [a, b] = [b, a]; tri([...a, z0], [...b, z0], [...b, z1]); tri([...a, z0], [...b, z1], [...a, z1]); }
  for (const r of O.rohy) ciara([...r, z0], [...r, z1]);
  const plochy = new THREE.BufferGeometry(); plochy.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); plochy.computeVertexNormals();      // bez zdieľaných bodov – rohy ostré
  const ciary = new THREE.BufferGeometry(); ciary.setAttribute('position', new THREE.Float32BufferAttribute(C, 3));
  return {plochy, ciary};
}
// rovinný vypuklý mnohouholník v priestore (mm)
function plosa(B) {
  const P = B.flatMap(([x, y, z]) => [x * M, y * M, z * M]), I = []; for (let i = 1; i < B.length - 1; i++) I.push(0, i, i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}

export function model3d(SC, S, Z) {
  const skupina = new THREE.Group(); SC.vrstva.add(skupina);
  let vybrane = new Set(), vybratelne = [], obal = new THREE.Box3(), {MAT, HRANA} = VZHLAD['3d'], docasneP = null, zvyrazni = new Set(), nadId = null;
  const pridaj = (g, material, hrana, id, ciary) => { const ms = new THREE.Mesh(g, material); ms.userData.id = id; ms.userData.strecha = material === MAT.strecha || material === MAT.vyberStrechy; skupina.add(ms); skupina.add(new THREE.LineSegments(ciary || new THREE.EdgesGeometry(g, 20), hrana)); return ms; };
  function prestav() {
    skupina.children.forEach(o => o.geometry && o.geometry.dispose()); skupina.clear(); vybratelne = []; obal = new THREE.Box3();
    const m = S.p.model, pd = id => m.podlazia.find(x => x.id === id) || m.podlazia[0], prvky = docasneP || m.prvky, vyber = id => vybrane.has(id) || zvyrazni.has(id);
    const steny = prvky.filter(p => p.typ === 'stena'), T = telesaStien(steny), kusy = [];
    for (const w of steny) {      // telesá v rovnakej výške majú spoločný obrys
      // stena celá po svoj vrch, pomúrnica NAD stenou (21. 12. používateľ: „pomúrnica musí byť nad stenou a nie v stene“)
      const z = pd(w.pd).z, vrch = z + w.v, t = T.get(w.id);
      if (Z.viditelny(w, 'stena')) kusy.push({w, id: w.id, druh: 'stena', B: t.stena, z0: z, z1: vrch});
      if (Z.viditelny(w, 'pom')) for (const K of telesaPom(w, t.pom)) kusy.push({w, id: K.id, druh: 'pom', B: K.B, z0: vrch, z1: vrch + K.v, sam: !!K.kus});      // ručne upravený kus má vlastný obrys (vidno styky)
    }
    const skup = new Map(); for (const k of kusy) { const kl = k.sam ? k.id : [k.druh, k.w.pd, k.z0, k.z1].join('|'); (skup.get(kl) || skup.set(kl, []).get(kl)).push(k); }
    for (const G of skup.values()) { const O = obrys(G.map(k => k.B));
      G.forEach((k, i) => { const vyb = vyber(k.id), {plochy, ciary} = hranol(k.B, k.z0, k.z1, vyb ? obrys([k.B])[0] : O[i]);      // vybratá stena celá (aj šikmá hrana pokosu), inak spoločný obrys
        const ms = pridaj(plochy, vyb ? (k.druh === 'pom' ? MAT.vyberPom : MAT.vyber) : MAT[k.druh], vyb ? HRANA.vyber : k.id === nadId ? HRANA.nad : HRANA[k.druh], k.id, ciary); if (Z.vybratelny(k.w, k.druh)) vybratelne.push(ms); }); }
    for (const s of prvky.filter(p => p.typ === 'strecha')) {
      if (!Z.viditelny(s, 'strecha')) continue; const P = pd(s.pd), R = plochyStrechy(s, P.z + P.h + (s.dz || 0)); if (R.chyba) continue;
      const vyb = vyber(s.id);
      for (const f of R.plochy) { const ms = pridaj(plosa(f.body), vyb ? MAT.vyberStrechy : MAT.strecha, vyb ? HRANA.vyber : s.id === nadId ? HRANA.nad : HRANA.strecha, s.id); if (Z.vybratelny(s, 'strecha')) vybratelne.push(ms); }
    }
    obal.setFromObject(skupina); SC.kresli();
  }
  S.naZmenu(prestav); Z.naZmenu(prestav); prestav();
  return {
    objekty: () => vybratelne,
    vyber(ids) { vybrane = new Set(ids); prestav(); },
    nad(id) { if (id === nadId) return; nadId = id || null; prestav(); },      // prvok pod kurzorom (svetlejší obrys)
    docasne(prvky, ids = []) { docasneP = prvky; zvyrazni = new Set(prvky ? ids : []); prestav(); },
    pohlad(k) { ({MAT, HRANA} = VZHLAD[k]); prestav(); },      // 2D a 3D majú iný vzhľad (ako v starej appke)
    obal: () => obal.clone(),
    zrus() { skupina.children.forEach(o => o.geometry && o.geometry.dispose()); skupina.removeFromParent(); },
  };
}
