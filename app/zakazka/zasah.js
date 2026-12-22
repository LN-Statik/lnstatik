// Čo je na obrazovke pod kurzorom a vo výberovom okne (px) – kresba podľa vzdialenosti od čiary, okno podľa obrysov prvkov.
// Vlastník: tento súbor; zvonka zasah({SC, S, Z, m3, plocha}) → {kresbaPod(ev) → id | null, prvkyVOkne([x0, y0, x1, y1], dotyk) → [id…]}.
import * as THREE from '../vendor/three.module.min.js';
import {jeKresba, druhKresby, ciaryKresby} from '../model/kresba.js';
import {telesaStien} from '../model/steny.js';
import {plochyStrechy} from '../model/strecha.js';
import {podorysVaznika} from '../model/vaznik.js';

const M = 0.001, PRICHYT_PX = 10;

export function zasah({SC, S, Z, m3, plocha}) {
  const v3 = ([x, y], z) => new THREE.Vector3(x * M, y * M, z * M), pdId = id => S.p.model.podlazia.find(x => x.id === id) || S.p.model.podlazia[0];
  // kresba pod kurzorom: najbližšia čiara do PRICHYT_PX na obrazovke
  function kresbaPod(ev) {
    const r = plocha.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top; let naj = PRICHYT_PX, id = null;
    for (const p of S.p.model.prvky) { if (!jeKresba(p) || !Z.vybratelny(p, druhKresby(p))) continue; const z = pdId(p.pd).z;
      for (const [B, zav] of ciaryKresby(p, true)) { const O = B.map(b => SC.naObrazovku(v3(b, z)));
      for (let i = 0; i < O.length - (zav ? 0 : 1); i++) { const a = O[i], b = O[(i + 1) % O.length], e = [b[0] - a[0], b[1] - a[1]], L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((mx - a[0]) * e[0] + (my - a[1]) * e[1]) / L2)), d = Math.hypot(mx - a[0] - e[0] * t, my - a[1] - e[1] * t);
        if (d < naj) { naj = d; id = p.id; } } } }
    return id;
  }
  // obrysy prvkov na obrazovke (px) – len tie, ktoré sa dajú vybrať
  function prvkyVOkne(R, dotyk) {
    const m = S.p.model, pd = id => m.podlazia.find(x => x.id === id) || m.podlazia[0], T = telesaStien(m.prvky.filter(p => p.typ === 'stena')), out = [];
    const naObr = (B, z) => B.map(b => SC.naObrazovku(v3(b, z)));
    for (const p of m.prvky) {
      let B = null;
      if (p.typ === 'stena' && (Z.vybratelny(p, 'stena') || (p.pom && Z.vybratelny(p, 'pom')))) B = naObr(T.get(p.id).stena, pd(p.pd).z + p.v);
      if (p.typ === 'strecha' && Z.vybratelny(p, 'strecha')) { const r = plochyStrechy(p, 0); if (!r.chyba) B = naObr(r.obrys, pd(p.pd).z + pd(p.pd).h + (p.dz || 0)); }
      if (p.typ === 'vaznik' && Z.vybratelny(p, 'vaznik')) { const x = m3.vazniky().find(q => q.p.id === p.id); if (x) B = naObr(podorysVaznika(x), x.tvar ? x.tvar.z0 : pd(p.pd).z); }
      let L = B ? [B] : [];
      if (jeKresba(p) && Z.vybratelny(p, druhKresby(p))) L = ciaryKresby(p, true).map(([Q]) => naObr(Q, pd(p.pd).z));
      if (L.length && (dotyk ? L.some(Q => prekryva(Q, R)) : L.every(Q => Q.every(([x, y]) => x >= R[0] && x <= R[2] && y >= R[1] && y <= R[3])))) out.push(p.id);
    }
    return out;
  }
  // vypuklý mnohouholník a obdĺžnik sa prekrývajú (oddeľujúca os)
  function prekryva(B, R) {
    const RB = [[R[0], R[1]], [R[2], R[1]], [R[2], R[3]], [R[0], R[3]]], osi = [[1, 0], [0, 1]].concat(B.map((p, i) => { const q = B[(i + 1) % B.length]; return [q[1] - p[1], p[0] - q[0]]; }));
    return osi.every(([ax, ay]) => { const pr = P => P.map(([x, y]) => x * ax + y * ay), a = pr(B), b = pr(RB); return Math.max(...a) >= Math.min(...b) && Math.max(...b) >= Math.min(...a); });
  }
  return {kresbaPod, prvkyVOkne};
}
