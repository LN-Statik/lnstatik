// Čo je na obrazovke pod kurzorom a vo výberovom okne (px) – kresba podľa vzdialenosti od čiary, šrafa v celej svojej ploche (stena alebo stĺp pod ňou má prednosť, ďalší klik na to isté vyberie šrafu; nad strechou a stropom vyhráva šrafa), okno podľa obrysov prvkov (v 3D podľa ich telies).
// Vlastník: tento súbor; zvonka zasah({SC, S, Z, m3, plocha, vybrane}) → {prvokPod(ev) → id | null (kresba, telesá, šrafa), telesoPod(ev) → id | null, prvkyVOkne([x0, y0, x1, y1], dotyk) → [id…]}.
import * as THREE from '../vendor/three.module.min.js';
import {jeKresba, druhKresby, ciaryKresby, vnutroKresby} from '../model/kresba.js';
import {telesaStien} from '../model/steny.js';
import {vObryse, plocha as plochaB} from '../model/rovina.js';
import {plochyStrechy, jePlocha, rozlozPlochu} from '../model/strecha.js';
import {jePom, rozlozId} from '../model/pomurnica.js';
import {jeOtvor} from '../model/otvory.js';
import {drevoPod} from './kreslenieKrovu.js';
import {podorys, JE_KROV} from '../model/dreva.js';
import {PRVKY} from '../model/prvky.js';

const M = 0.001, PRICHYT_PX = 10;

export function zasah({SC, S, Z, m3, plocha, vybrane}) {
  const v3 = ([x, y], z) => new THREE.Vector3(x * M, y * M, z * M), pdId = id => S.p.model.podlazia.find(x => x.id === id) || S.p.model.podlazia[0];
  // kresba pod kurzorom: najbližšia čiara do PRICHYT_PX na obrazovke
  function kresbaPod(ev) {
    const r = plocha.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top; let naj = PRICHYT_PX, id = null;
    for (const p of S.p.model.prvky) { if (!jeKresba(p) || p.typ === 'srafa' || !Z.vybratelny(p, druhKresby(p))) continue; const z = pdId(p.pd).z;
      for (const [B, zav] of ciaryKresby(p, true)) { const O = B.map(b => SC.naObrazovku(v3(b, z)));
      for (let i = 0; i < O.length - (zav ? 0 : 1); i++) { const a = O[i], b = O[(i + 1) % O.length], e = [b[0] - a[0], b[1] - a[1]], L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((mx - a[0]) * e[0] + (my - a[1]) * e[1]) / L2)), d = Math.hypot(mx - a[0] - e[0] * t, my - a[1] - e[1] * t);
        if (d < naj) { naj = d; id = p.id; } } } }
    return id;
  }
  // šrafa alebo vyplnená kresba, v ktorej ploche kurzor je (najmenšia); v dierach nie
  function srafaPod(ev) {
    let naj = null; for (const p of S.p.model.prvky) { const O = jeKresba(p) && vnutroKresby(p); if (!O || !Z.vybratelny(p, druhKresby(p))) continue; const b = SC.bodNaRovine(ev, pdId(p.pd).z * M); if (!b) continue; const q = [b.x / M, b.y / M]; if (!vObryse(O[0], q) || O.slice(1).some(D => vObryse(D, q))) continue; const m2 = Math.abs(plochaB(O[0])); if (!naj || m2 < naj.m2) naj = {id: p.id, m2}; } return naj && naj.id;
  }
  const NAD_SRAFOU = new Set(['strecha', 'strop', 'sdoska', 'zdoska']);      // v pôdoryse priesvitné, šrafa pod nimi má prednosť
  function podSrafou(ev) { const id = telesoPod(ev), p = id && S.p.model.prvky.find(x => x.id === (jePlocha(id) ? rozlozPlochu(id).strecha : id)); const navrchu = id && (SC.aktualnyPohlad() === '3d' || !p || !NAD_SRAFOU.has(p.typ)); return navrchu && !(vybrane.size === 1 && vybrane.has(id)) ? id : srafaPod(ev) || id; }
  // v 2D má stena prednosť pred priesvitnou strechou nad ňou a pred stropom alebo doskou nad ňou či pod ňou (pod). Pomúrnica (vo vrchu steny): v 3D má prednosť pred stenou;
  // v 2D leží v strede steny – klik vyberie stenu, ďalší klik na tú istú (jedinú vybratú) stenu vyberie jej pomúrnicu
  // drevo krovu je v pôdoryse úzke – chytí sa aj kúsok vedľa; v 3D má drevo prednosť pred strešnou rovinou nad ním
  function telesoPod(ev) {
    const L = SC.zasahy(ev, m3.objekty()).map(x => ({...x.object.userData, d: x.distance})), v2d = SC.aktualnyPohlad() === '2d', r = plocha.getBoundingClientRect(), kus = L.find(x => !x.strecha && !x.pod), dreva = m3.krov().filter(x => x.tvar && Z.vybratelny(x.p, x.p.typ)), jediny = vybrane.size === 1 ? [...vybrane][0] : null;
    if (kus && (jeOtvor(kus.id) || dreva.some(x => x.p.id === kus.id))) return kus.id;      // okno a dvere sú na stene navrchu
    if (v2d) { const id = drevoPod(dreva, [ev.clientX - r.left, ev.clientY - r.top], (q, z) => SC.naObrazovku(v3(q, z))); if (id) return id; }
    const x = v2d && (L.find(q => !q.strecha && !q.pod && !jePom(q.id)) || L.find(q => q.pod)) || L[0]; if (!x) return null;
    const pom = L.find(q => jePom(q.id) && q.d <= x.d + 0.01); if (pom && (!v2d || jediny === rozlozId(pom.id).stena)) return pom.id; if (!jePlocha(x.id)) return x.id;
    // plocha strechy: prvý klik vyberie strechu, ďalší klik na tú istú (jedinú vybratú) strechu alebo jej plochu vyberie plochu (21. 12. používateľ)
    const s = rozlozPlochu(x.id).strecha; return jediny && (jediny === s || jePlocha(jediny) && rozlozPlochu(jediny).strecha === s) ? x.id : s;
  }
  // obrysy prvkov na obrazovke (px) – len tie, ktoré sa dajú vybrať
  function prvkyVOkne(R, dotyk) {
    const m = S.p.model, pd = id => m.podlazia.find(x => x.id === id) || m.podlazia[0], T = telesaStien(m.prvky.filter(p => p.typ === 'stena')), out = [];
    if (SC.aktualnyPohlad() === '3d') return prvkyVOkne3(R, dotyk);
    const naObr = (B, z) => B.map(b => SC.naObrazovku(v3(b, z)));
    for (const p of m.prvky) {
      let B = null;
      if (p.typ === 'stena' && (Z.vybratelny(p, 'stena') || (p.pom && Z.vybratelny(p, 'pom')))) B = naObr(T.get(p.id).stena, pd(p.pd).z + p.v);
      if (p.typ === 'strecha' && Z.vybratelny(p, 'strecha')) { const r = plochyStrechy(p, 0); if (!r.chyba) B = naObr(r.obrys, pd(p.pd).z + pd(p.pd).h + (p.dz || 0)); }
      if ((JE_KROV(p.typ) || PRVKY.has(p.typ)) && Z.vybratelny(p, p.typ)) { const x = m3.krov().find(q => q.p.id === p.id); if (x) B = naObr(podorys(x), x.tvar ? x.tvar.z0 : pd(p.pd).z); }
      let L = B ? [B] : [];
      if (jeKresba(p) && Z.vybratelny(p, druhKresby(p))) L = ciaryKresby(p, true).map(([Q]) => naObr(Q, pd(p.pd).z));
      if (L.length && (dotyk ? L.some(Q => prekryva(Q, R)) : L.every(Q => Q.every(([x, y]) => x >= R[0] && x <= R[2] && y >= R[1] && y <= R[3])))) out.push(p.id);
    }
    return out;
  }
  // 3D: skutočné telesá na obrazovke – celé vnútri, alebo ktorýkoľvek ich trojuholník sa okna dotýka
  function prvkyVOkne3(R, dotyk) {
    const out = [], vnutri = q => q[0] >= R[0] && q[0] <= R[2] && q[1] >= R[1] && q[1] <= R[3], telesa = new Map(); for (const o of m3.objekty()) { const id = o.userData.id.split(':')[0]; (telesa.get(id) || telesa.set(id, []).get(id)).push(o); }
    for (const p of S.p.model.prvky) { const L = telesa.get(p.id); if (L) { let vsetko = true, dotkne = false;
        for (const o of L) { const P = o.geometry.attributes.position, I = o.geometry.index, B = Array.from({length: P.count}, (_, i) => SC.naObrazovku(new THREE.Vector3().fromBufferAttribute(P, i))); if (!B.every(vnutri)) vsetko = false;
          if (dotyk && !dotkne) for (let i = 0, n = I ? I.count : P.count; i < n && !dotkne; i += 3) dotkne = prekryva([0, 1, 2].map(k => B[I ? I.getX(i + k) : i + k]), R); }
        if (dotyk ? dotkne : vsetko) out.push(p.id); }
      else if (jeKresba(p) && Z.vybratelny(p, druhKresby(p))) { const L2 = ciaryKresby(p, true).map(([Q]) => Q.map(b => SC.naObrazovku(v3(b, pdId(p.pd).z)))); if (L2.length && (dotyk ? L2.some(Q => prekryva(Q, R)) : L2.every(Q => Q.every(vnutri)))) out.push(p.id); } }
    return out;
  }
  // vypuklý mnohouholník a obdĺžnik sa prekrývajú (oddeľujúca os)
  function prekryva(B, R) {
    const RB = [[R[0], R[1]], [R[2], R[1]], [R[2], R[3]], [R[0], R[3]]], osi = [[1, 0], [0, 1]].concat(B.map((p, i) => { const q = B[(i + 1) % B.length]; return [q[1] - p[1], p[0] - q[0]]; }));
    return osi.every(([ax, ay]) => { const pr = P => P.map(([x, y]) => x * ax + y * ay), a = pr(B), b = pr(RB); return Math.max(...a) >= Math.min(...b) && Math.max(...b) >= Math.min(...a); });
  }
  return {prvokPod: ev => kresbaPod(ev) || podSrafou(ev), telesoPod, prvkyVOkne};
}
