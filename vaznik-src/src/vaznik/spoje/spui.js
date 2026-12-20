
// ================================================================== SPOJE – modelovanie spojov priamo v 3D (karta Väzník)
// Používateľ 10. 11. 2026: „Spoje ako gombík v 3D; pridávanie musí ísť veľmi presne; kotva do pomúrnice; presné vzdialenosti; THT extrémne presne;
// prioritne typy spojov – vytvoriť nový typ z existujúcich prostriedkov a ten používať (katalóg štandardných detailov, neskôr automatické generovanie);
// typy prehľadne (hneď vidím, čo pridávam a načo); podložky a matice nie samostatne, ale ako doplnok ku kotve / tyči / skrutke (aj platňa, 2 podložky, 2 matice);
// vidieť hĺbku klincov a vzdialenosti od okrajov; úchopové body (stred, uzol…) navyše k voľnému kladeniu; jemné štruktúry, žiadne veľké popisy“.
// PROSTRIEDOK: kurzor priamo na ploche prvku (prút väzníka, pomúrnica, zavetrenie), prichytenie na stred plochy, uzol (styčníková doska), miesto stretu s iným prvkom,
//   konce; záznam {id, pr, el {t m / p / b}, f plocha, c1, c2 (mm na ploche), a1, a2 sklon °, rot °, e zapustenie, rr, acc [{pr, n}] doplnky, kl klince na rameno, g {t, key} z typu}.
// TYP SPOJA: recept z databázy; kusy s presnou polohou v ráme miesta spoja (spgeo.js), katalógové bez polohy sa rozložia samé. Kusy → „Uložiť ako typ spoja“,
//   typ → „Upraviť kusy v 3D“ (rozloží na kusy, po úprave „Uložiť späť do typu“).
import {objRef} from '../model/objekty.js';
import * as THREE from 'three';
import {uchopy} from '../model/uchopy.js';

import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';






import {zat} from '../statika/statzat.js';



export const ROOF_PRE = ['V', 'N', 'PN', 'K', 'NK', 'UK', 'T'];
import {getRules, lib, typeList, symSvgT, symOf, saveType, symFam, htOf} from './spkat.js';

import {situacie} from './miesta.js';
import {contacts, sameKey, MAT, platesOf, POME, trussOver, ccClear} from './spoje.js';


import {zavTool} from '../model/zavedit.js';
import {pomTool} from '../model/pomedit.js';
import {SPP} from './spravidla.js';
import {typeCenter, cOf, pieceShape, placeShape, typeShapes, typePc, pcResolve, pcFromWorld, ROD_KINDS, tyLevels, tyHalf, uhNails, withEdges, isKPL4} from './spgeo.js';
import {solidGeo} from '../3d/layer3d.js';
import {toWorld} from '../3d/geom3d.js';

import {edit3d, rowsOf} from './spedit3d.js';


import {KIND, setKind, plateRuns, ruleOf, kindKey} from './paleta.js';
import {sub, norm, cross, add, mul, dot} from './vec.js';
import {elFrame, pieceWorld, pieceGeos, AX, FACE_AX, axVec, pieceLocal} from './obrazky.js';
import {SPS, spView, geoFor, ANA_EL, spSave, uid, esc, spStatus, spRedo, spUndo, spUpdateTypes, spSaveRaw, spBaseline} from './stav.js';
import {rectOf} from '../../spolocne/rect.js';
import {statVrstva3d} from '../statika/vrstva3d.js';


// ------------------------------------------------------------------ 3D VRSTVA SPOJOV
const SYMTX = new Map();
export function spLayer3d(ctx) {
  const {R, G, cam, dom, need} = ctx, C = contacts(R), byKey = Object.fromEntries(C.map(c => [c.key, c])); const SIT = situacie(R, C);
  // ROVNAKÉ ULOŽENIE DVAKRÁT: väzník na rohu pomúrnice má dve miesta ul (jedno na každej pomúrnici, tá istá poloha) – rovnaký detail len raz,
  // inak 2× D02 = 4 uholníky, dva vedľa seba na jednom líci (1. 12.). Pri načítaní sa duplicita odstráni.
  { const keep = [], seen = []; let n = 0; (SPS.SP.list || []).forEach(sp => { const c = sp.t && byKey[sp.key]; if (c && c.kd === 'ul' && seen.some(o => o.t === sp.t && o.k === c.k && Math.hypot(o.at[0] - c.at[0], o.at[1] - c.at[1]) < 250)) { n++; return; } if (c) seen.push({t: sp.t, k: c.k, at: c.at}); keep.push(sp); });
    if (n) { SPS.SP.list = keep; SPS.dedup = (SPS.dedup || 0) + n; } }
  const grp = new THREE.Group(); G.add(grp); const ghost = new THREE.Group(); G.add(ghost); const hov = new THREE.Group(); G.add(hov); const anaG = new THREE.Group(); G.add(anaG); SPS._anaG = anaG; SPS._spG = grp; [grp, ghost, hov, anaG].forEach(o => { o.userData.spl = 1; });      /* spl = vrstva spojov / statiky – pri statike sa skrýva len model */
  let pickSp = [];
  // plochy na kladenie: prúty väzníkov (každý zvlášť), pomúrnice, zavetrenie – neviditeľné telesá s presnými stenami
  const pickEl = [], pm = new THREE.MeshBasicMaterial({visible: false, side: THREE.DoubleSide}), W = (S, v) => { const w = toWorld(S, v); return [w[0] / 1000, w[1] / 1000, w[2] / 1000]; };
  const pvKey = () => (R._drwV || 0) + '|' + JSON.stringify((SPS.SP && SPS.SP.geo) || {});
  /* 19. 12. používateľ (výber oknom v 2D „ako vo výkrese“): oknom aj prvky z Pamiru – zľava doprava celé vnútri, sprava doľava stačí dotyk (bod prvku v okne); Shift = odobrať */
  SPS._selClear = () => { if (!(SPS.wsel || []).length && !SPS.elSel) return false; SPS.wsel = []; SPS.elSel = null; rebuild(); if (ctx.changed) ctx.changed(); return true; };
  SPS._wselRect = (Rc, x0, y0, x1, y1, cross, rem) => { if (SPS._lyLocked && SPS._lyLocked('Väzníky')) return 0;      /* zamknutá hladina Väzníky – nevyberá sa */ const V = new THREE.Vector3(), out = [], KG = {}, inR = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
    pickEl.forEach(me => { const el = me.userData.el; if (!el || el.t !== 'm' || (SPS.grpHid && SPS.grpHid(el))) return; const P = me.geometry.attributes.position; if (!P) return; let all = true, any = false, ax = 1e9, ay = 1e9, bx = -1e9, by = -1e9;
      for (let i = 0; i < P.count; i++) { V.fromBufferAttribute(P, i).project(cam); const sx = Rc.left + (V.x + 1) / 2 * Rc.width, sy = Rc.top + (1 - V.y) / 2 * Rc.height; if (inR(sx, sy)) any = true; else all = false; ax = Math.min(ax, sx); ay = Math.min(ay, sy); bx = Math.max(bx, sx); by = Math.max(by, sy); }
      const hit = cross ? (any || (ax <= x0 && bx >= x1 && ay <= y1 && by >= y0) || (ay <= y0 && by >= y1 && ax <= x1 && bx >= x0)) : all; const g = KG[el.k] || (KG[el.k] = {els: [], all: true, any: false}); g.els.push(el); if (hit) g.any = true; else g.all = false; });
    Object.values(KG).forEach(g => { if (cross ? g.any : g.all) out.push(...g.els); });      /* 19. 12. používateľ: „označovanie nefunguje dobre“ – vyberá sa celý prvok (V8…), ako ho ukazuje popis a zvýraznenie: okno zľava = celý prvok vnútri, sprava = stačí dotyk */
    const key = e => JSON.stringify(e), W = (SPS.wsel || []).slice(); if (SPS.elSel && SPS.elSel.t === 'm' && !W.some(e => key(e) === key(SPS.elSel))) W.push(SPS.elSel); SPS.elSel = null;      /* 19. 12.: kliknutý prvok + okno = jeden spoločný výber (predtým zvýraznenie ostalo len na kliknutom) */ out.forEach(el => { const i = W.findIndex(e => key(e) === key(el)); if (rem) { if (i >= 0) W.splice(i, 1); } else if (i < 0) W.push(el); });
    SPS.wsel = W; SPS.sel = null; SPS.msel = []; rebuild(); if (ctx.changed) ctx.changed(); return out.length; };      /* 17. 12.: aj úpravy prútov v reze (SP.geo) */
  const pickM = () => { R.sol.forEach((S, k) => ((SPS._edSol && SPS._edSol(S, k)) || S.members).forEach((m, i) => { const mi = m._mi != null ? m._mi : i, g = solidGeo(m, S, W, 0), me = new THREE.Mesh(g, pm); me.userData.el = {t: 'm', k, mi}; pickEl.push(me); })); pickEl._v = pvKey(); }; pickM();
  /* 15. 12. (používateľ: „pri presúvaní sa spraví kópia“): po kreslení sa prúty na výber aj drevo v statike postavia znova z aktuálneho modelu */
  const pickSync = () => { if (pickEl._v === pvKey()) return; for (let i = pickEl.length - 1; i >= 0; i--) { const u = pickEl[i].userData.el; if (u && u.t === 'm') { pickEl[i].geometry.dispose(); pickEl.splice(i, 1); } } pickM(); };
  const boxMesh = (F, el) => { const g = new THREE.BoxGeometry((F.B[0][1] - F.B[0][0]) / 1000, (F.B[1][1] - F.B[1][0]) / 1000, (F.B[2][1] - F.B[2][0]) / 1000), c = F.w([(F.B[0][0] + F.B[0][1]) / 2, (F.B[1][0] + F.B[1][1]) / 2, (F.B[2][0] + F.B[2][1]) / 2]);
    const mx = new THREE.Matrix4().makeBasis(new THREE.Vector3(...F.U), new THREE.Vector3(...F.V), new THREE.Vector3(...F.N)); mx.setPosition(c[0] / 1000, c[1] / 1000, c[2] / 1000); g.applyMatrix4(mx); const me = new THREE.Mesh(g, pm); me.userData.el = el; pickEl.push(me); };
  // pomúrnica na výber a kontrolu dosadnutia = skutočný štvoruholník (šikmé konce na rohoch), nie obdĺžnik z osi – obdĺžnik presahoval roh a uholníky „sedeli“ vo vzduchu (1. 12.)
  const quadMesh = (Q, z0, z1, el) => { const v = [], ix = []; Q.forEach(p => v.push(p[0] / 1000, p[1] / 1000, z0 / 1000)); Q.forEach(p => v.push(p[0] / 1000, p[1] / 1000, z1 / 1000));
    [[0, 1, 2], [0, 2, 3], [4, 6, 5], [4, 7, 6]].forEach(t => ix.push(...t)); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; ix.push(i, j, 4 + j, i, 4 + j, 4 + i); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); const me = new THREE.Mesh(g, pm); me.userData.el = el; pickEl.push(me); };
  platesOf(R).forEach(p => { if (p.quad) { p.pieces.forEach(q => quadMesh(q.quad, p.top - (p.ph || 45), p.top, {t: 'p', i: p.i})); return; } const F = elFrame(R, {t: 'p', i: p.i}); if (F) boxMesh(F, {t: 'p', i: p.i}); });
  // KROKVA NA VÄZNÍKU – strana spojky musí byť voľná: ak je pri boku krokvy iný prvok (napr. námetok tesne vedľa), plech by bol medzi dvoma prvkami → druhá strana (1. 12.)
  { const rcK = new THREE.Raycaster(), insideW = P => { rcK.set(new THREE.Vector3(P[0] / 1000, P[1] / 1000, P[2] / 1000), new THREE.Vector3(0.5774, 0.5773, 0.5775)); rcK.far = 5; const cnt = {}; rcK.intersectObjects(pickEl, false).forEach(h => { const k2 = JSON.stringify(h.object.userData.el); cnt[k2] = (cnt[k2] || 0) + 1; }); return Object.values(cnt).some(v => v % 2 === 1); };
    C.filter(c => c.kd === 'kv').forEach(c => { const Fk = elFrame(R, {t: 'm', k: c.k, mi: 0}); if (!Fk) return; const Yk = norm(cross([0, 0, 1], c.X));
      const free = sK => { const kOut = mul(Fk.N, Math.sign(dot(Fk.N, Yk)) * sK || 1), lk = Fk.loc(c.at); lk[2] = dot(kOut, Fk.N) > 0 ? Fk.B[2][1] : Fk.B[2][0]; const E0 = Fk.w(lk); E0[2] = c.at[2]; return [40, 90, 140].every(h => !insideW(add(add(E0, mul(kOut, 8)), [0, 0, h]))); };
      const want = c.lr === 'L' ? 1 : -1; c.lrFree = [free(want), free(-want)]; if (!c.lrFree[0] && c.lrFree[1]) { c.lrBlocked = c.lr; c.lr = c.lr === 'L' ? 'P' : 'L'; } }); }
  (R.pmr.layout.braces || []).forEach((q, i) => { if (q.del) return; const F = elFrame(R, {t: 'b', i}); if (F && F.B[0][1] - F.B[0][0] >= 100) boxMesh(F, {t: 'b', i}); });
  pickEl.forEach(m => m.updateMatrixWorld(true));
  const L = () => lib();
  // veľkosť symbolov podľa vzdialenosti (používateľ 30. 11.): z diaľky malé, bližšie väčšie, pri samotnom spoji zmiznú (vidno skutočné kusy) → nezakrývajú
  const symUpd = () => { let ch = false; const cp = cam.position; grp.children.forEach(o => { if (!o.isSprite || !o.userData.sym) return; const d = o.position.distanceTo(cp), base = d > 25 ? 0.0095 : d > 12 ? 0.0095 + (25 - d) / 13 * 0.0035 : d > 4 ? 0.013 + (12 - d) / 8 * 0.005 : 0.018, kk = base * (o.userData.k0 || 1), op = d < 0.9 ? 0 : d < 1.6 ? (d - 0.9) / 0.7 : 1;
      if (Math.abs(o.scale.x - kk) > 1e-4 || Math.abs(o.material.opacity - op) > 0.01) { o.scale.set(kk, kk, 1); o.material.opacity = op; ch = true;       } }); if (ch) need(); };
  if (ctx.onPost) ctx.onPost(symUpd);
  const clear = g => g.children.slice().forEach(o => { g.remove(o); if (o.isGroup) { clear(o); return; } if (o.geometry && !o.userData.keep) o.geometry.dispose(); if (o.material && !(o.material.userData && o.material.userData.shared)) o.material.dispose(); });
  // pamäť hotových (zlúčených) tvarov spojov: pri prekreslení sa nepočítajú znova, len sa použijú (kľúč = záznam spoja + detail + knižnica)
  const GCACHE = new Map(), LIBID = new WeakMap(); let libN = 0; const libId = Lb => { if (!LIBID.has(Lb)) LIBID.set(Lb, ++libN); return LIBID.get(Lb); };
  const addCached = (e, id) => addMerged(e, id, false, true);
  const isSel = id => SPS.sel === id || SPS.msel.includes(id);
  const FAINT = () => new THREE.MeshStandardMaterial({color: 0x9aa3ab, transparent: true, opacity: 0.12, depthWrite: false});
  // zdieľané materiály (nový materiál na každý kus = zbytočná práca grafiky pri každom prekreslení)
  const SMAT = {}, smat = m => { if (!SMAT[m]) { SMAT[m] = m === 'faint' ? FAINT() : m === 'edge' ? new THREE.LineBasicMaterial({color: 0x39424A, transparent: true, opacity: 0.6}) : m === 'edgeS' ? new THREE.LineBasicMaterial({color: 0x6A2C00, transparent: true, opacity: 0.6}) : (MAT[m] || MAT.zinc)(); SMAT[m].userData.shared = 1; } return SMAT[m]; };
  // zlúčenie kusov spoja podľa materiálu (bez pridania do scény) – používa prekreslenie aj príprava detailov vopred
  const mergeShapes = (shapes, sel, fa) => { const by = {}, EG = [], out = {parts: [], edge: null}; shapes.forEach(o => { if (o.m === 'edge') { if (!fa) EG.push(o.g); return; } const mk = /^mark/.test(o.m); if (mk && (sel || fa)) return; const k = sel ? 'hl' : fa ? 'faint' : o.m; (by[k] = by[k] || []).push(o.g); });
    Object.entries(by).forEach(([m, gs]) => { gs.forEach(x => { ['uv', 'uv1', 'uv2'].forEach(a => { if (x.attributes[a] && !(a === 'uv' && m.startsWith('mark'))) x.deleteAttribute(a); }); if (!x.index) x.setIndex([...Array(x.attributes.position.count).keys()]); }); const g = mergeGeometries(gs, false); gs.forEach(x => x.dispose()); if (g) out.parts.push({m, g}); });
    if (EG.length) { EG.forEach(x => { ['normal', 'uv'].forEach(a => { if (x.attributes[a]) x.deleteAttribute(a); }); }); out.edge = mergeGeometries(EG.map(x => x.index ? x.toNonIndexed() : x), false); } return out; };
  /* 14. 12. používateľ: v zobrazení Spojovací má kovanie farbu svojho detailu (ako symbol v zozname) – nájdeš, čo kde je */
  let CURCOL = null; const CMAT = {}, colMat = c => CMAT[c] || (CMAT[c] = new THREE.MeshStandardMaterial({color: new THREE.Color(c).offsetHSL(0, 0.1, 0.12), emissive: new THREE.Color(c).offsetHSL(0, 0.1, 0.05).multiplyScalar(0.45),      /* jasnejšie a jemne svieti – vynikne na svetlom aj tmavom */ roughness: 0.45, metalness: 0.15, depthTest: false, transparent: true})), METK = new Set(['zinc', 'steel', 'nail', 'yz', 'brass', 'chem']);
  const addMerged = (M, id, sel, keep) => { M.parts.forEach(({m, g}) => { const me = new THREE.Mesh(g, CURCOL && METK.has(m) ? colMat(CURCOL) : smat(m)); me.userData.spid = id; if (spView() === 'pri' && !SPS.mod && METK.has(m)) me.renderOrder = 10; if (keep) me.userData.keep = 1; grp.add(me); pickSp.push(me); });
    if (M.edge) { const eg = new THREE.LineSegments(M.edge, smat(sel ? 'edgeS' : 'edge')); eg.raycast = () => {}; eg.renderOrder = 2; eg.userData.spid = id; if (keep) eg.userData.keep = 1; grp.add(eg); } };
  const addShapes = (shapes, id, sel, ck) => { const fa = !sel && FOC && !FOC.has(id), M = mergeShapes(shapes, sel, fa), cache = ck && !sel; addMerged(M, id, sel, cache); if (cache) { if (GCACHE.size > 3000) GCACHE.clear(); GCACHE.set(ck, M); } };
  // spoj ako symbol (ako na montážnom pôdoryse): stále rovnako veľký na obrazovke, nad miestom spoja; skutočné kusy len pri vybratom spoji alebo s voľbou „3D detail“
  const symTex = (ty, col) => { const k = (ty ? ty.id : '?') + '|' + col + '|' + JSON.stringify(ty && ty.sym || 0); if (SYMTX.has(k)) return SYMTX.get(k);
    const cv = document.createElement('canvas'); cv.width = cv.height = 96; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; SYMTX.set(k, t);
    const im = new Image(); im.onload = () => { const g = cv.getContext('2d'); g.clearRect(0, 0, 96, 96); g.fillStyle = 'rgba(255,255,255,.0)'; g.drawImage(im, 0, 0, 96, 96); t.needsUpdate = true; need(); };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="-12 -12 24 24"><circle r="10.5" fill="#fff" fill-opacity=".6"/>${symSvgT(ty, 0, 0, 7.5, col || null)}</svg>`); return t; };
  // symbol spoja námetku: na osi námetku v pevnej vzdialenosti od OSI hostiteľa (nárožáka) – rohové dvojice sú tak zhora súmerné (používateľ 30. 11.)
  const vvSymP = c => { const H = R.sol[+c.key.split(':')[3]], z = c.at[2] + (c.hB || 120); let t = 0;
    if (H && H.P0 && H.u) { const ux = H.u[0], uy = H.u[1], dx = -c.X[0], dy = -c.X[1], den = dx * uy - dy * ux; if (Math.abs(den) > 1e-3) { const rx = H.P0[0] - c.at[0], ry = H.P0[1] - c.at[1]; t = (rx * uy - ry * ux) / den; } }
    // len rohová dvojica sa meria od osi hostiteľa (súmernosť); ostatné 230 mm od konca námetku. Vždy 150–400 mm od miesta spoja – nikdy „mimo spoja“ (1. 12.)
    let d = vvPartner(c) && Math.abs(t) < 400 ? t + SPP.sym.vvFromHostAxis : SPP.sym.vvFromEnd; d = Math.max(SPP.sym.vvMin, Math.min(SPP.sym.vvMax, d)); return [c.at[0] - c.X[0] * d, c.at[1] - c.X[1] * d, z]; };
  const addSym = (ty, c, id, sel, n, ckey) => { const m = new THREE.SpriteMaterial({map: symTex(ty, sel ? '#B8475E' : ''), depthTest: false, transparent: true, sizeAttenuation: false}); const sp = new THREE.Sprite(m);
    const cE = c.kd === 'vv' && byKey[c.key] && (byKey[c.key].earP || []).length && /^vv\|(pn|nk)$/.test(KIND(c)) ? byKey[c.key].earP : null;      /* symbol tam, kde sú skrutky cez uško (2. 12.) */
    const ce = cE ? [0, 1, 2].map(i => cE.reduce((a, e) => a + e.P[i], 0) / cE.length + (i === 2 ? 120 : 0)) : c.kd === 'zw' ? c.at : c.kd === 'vv' ? vvSymP(c) : ty && ty.it ? typeCenter(ty, c, L()) : c.at;      /* vv: symbol vždy na námetku 230 mm od konca nad spodným pásom – rovnako pri všetkých (používateľ 30. 11.: „symboly všeliako osadené“) */
    const up = !cE && c.kd === 'vv' && byKey[c.key] && byKey[c.key].zT != null && ty && htOf(ty) === 'h' ? byKey[c.key].zT - (c.at[2] || 0) : 0;      /* spoj len pri hornom páse (krokvová spojka E03, 2× THT hore): symbol pri hornom páse, nie dole (3. 12., 25ZK055) */
    const z = (c.kd === 'ul' ? (c.at[2] || 0) + 150 : (ce[2] != null ? ce[2] : (c.at[2] || 0)) + 85) + (up ? up : (n || 0) * 90);      /* na pomúrnici všetky symboly v rovnakej výške nad pomúrnicou (používateľ 30. 11.) */ sp.position.set(ce[0] / 1000, ce[1] / 1000, z / 1000); sp.userData.k0 = sel ? 1.6 : 1; sp.scale.set(.022, .022, 1); sp.renderOrder = 10; sp.userData.spid = id; sp.userData.sym = 1; /* tesne nad svojím spojom (nie pri susednom) */ if (ckey) { sp.userData.ckey = ckey; sp.userData.k0 = 0.7; } grp.add(sp); pickSp.push(sp); };
  
  const nearMod = P => { const M = SPS.mod; return !!M && Math.abs(P[0] - M.P[0]) < 950 && Math.abs(P[1] - M.P[1]) < 950 && Math.abs(P[2] - M.P[2]) < 1300; };
  // vybraté drevené prvky (spájajú sa) – nepriehľadné, ostatné drevo v modelári priesvitné
  const wsg = new THREE.Group(); G.add(wsg); wsg.userData.spl = 1; 
  const HLM = () => new THREE.MeshStandardMaterial({color: 0x8DB4E2, emissive: 0x0A2A5A, roughness: 0.6, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1});
  // ZAOSTRENIE (používateľ: „vyselektujem detail – čo nesúvisí, veľmi slabo; čo súvisí, dobre rozoznateľné“): prvky, ktoré vybraný detail / uzol / prvok spája
  function focusEls() { if (SPS.mod || SPS.P || SPS.T) return null; const out = [], push = e => { if (e && !out.some(x => JSON.stringify(x) === JSON.stringify(e))) out.push(e); };
    const ofC = c => { if (!c) return; cMembers(c).forEach(([k, mi]) => { if (mi != null) push({t: 'm', k, mi}); }); const p = c.key.split(':'); if (c.kd === 'ul') push({t: 'p', i: +p[2]}); if (c.kd === 'zv') push({t: 'b', i: +p[1]}); };
    const sel = SPS.sel && SPS.SP.list.find(x => x.id === SPS.sel);
    if (sel && sel.t) ofC(byKey[sel.key]); else if (sel && sel.pr) { push(sel.el); if (sel.nd) push(sel.nd); }
    else if (SPS.msel.length) SPS.msel.forEach(id => { const x = SPS.SP.list.find(y => y.id === id); if (!x) return; if (x.t) ofC(byKey[x.key]); else { push(x.el); if (x.nd) push(x.nd); } });
    else if (SPS.node) ofC(byKey[SPS.node]); else if (SPS.elSel) { push(SPS.elSel); elContacts(SPS.elSel).forEach(ofC); }
    return out.length ? out : null; }
  let FOCUS = false, ANAON = false; SPS._anaRe = () => { if (ANAON && ctx.anaHide) ctx.anaHide(true); };
  /* 14. 12. používateľ: ÚPRAVA PRVKU – klik prvok len vyznačí; „Upraviť“ prispôsobí pohľad (kolmo na rovinu prvku, celý prvok), ostatné silno stlmené, popisy, nástroje zaťaženia;
     platí pre tento prvok alebo všetky prvky rovnakého typu (tm); „Ukončiť úpravy“ vráti pohľad. Bez modelára. */
  SPS._zat = () => zat(R);      /* 17. 12.: lišta úprav aj v novej zákazke (stavy sa vytvoria predvolené) */
  SPS._anaEdStart = k => { const D = anaData(), e = D.find(x => x.k === k), S = R.sol[k]; if (!e || !S) return; const c = ctx.ctl;
    SPS.anaEd = {k, tm: e.tm, scope: (SPS.anaEd && SPS.anaEd.scope) || 'typ', cam: SPS.anaEd ? SPS.anaEd.cam : {p: cam.position.clone(), t: c.target.clone(), u: cam.up.clone(), fov: cam.fov, far: cam.far, near: cam.near, top: c.enableRotate === false && !!c.fovZoom}, L0: SPS.anaL, Z0: SPS.anaZm, V0: SPS.anaEd ? SPS.anaEd.V0 : SPS.anaV}; SPS.anaL = true; SPS.anaV = 'vyk';      /* 14. 12. používateľ: v úprave najprv Výkres (ako v Pamire – prúty s prierezom, plechy, podpera na murive), prepnúť na Čiary */ SPS.anaTool = null; SPS.anaLd = null;
    let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; e.N.forEach(n => { lo = lo.map((v, i) => Math.min(v, n[i])); hi = hi.map((v, i) => Math.max(v, n[i])); }); const C = new THREE.Vector3((lo[0] + hi[0]) / 2000, (lo[1] + hi[1]) / 2000, (lo[2] + hi[2]) / 2000), size = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 1000 || 2;
    let n = S.mx ? new THREE.Vector3(S.mx.ez[0], S.mx.ez[1], 0) : new THREE.Vector3(-S.u[1], S.u[0], 0); if (n.lengthSq() < 1e-6) n.set(0, -1, 0); n.normalize(); if (cam.position.clone().sub(C).dot(n) < 0) n.negate();
    cam.fov = 1; const asp = Math.max(1, cam.aspect || 1.6), d = size * 0.5 / Math.tan(cam.fov * Math.PI / 360) / Math.min(asp, 1.8) * 1.05;      /* prvok na šírku obrazovky */
    /* 17. 12. používateľ: „nech to je riadne 2D rez a nie 3D“ – kamera kolmo na rovinu väzníka, takmer bez perspektívy, bez otáčania; orezané ±150 mm okolo roviny (len tento väzník a to, čo ním prechádza) */
    const nn = n.clone(), cp = nn.dot(C); SPS._clipPl = [new THREE.Plane(nn.clone(), -cp + 0.15), new THREE.Plane(nn.clone().negate(), cp + 0.15)]; if (ctx.planes) ctx.planes(SPS._clipPl.map(q => q.clone()));
    const vw = 2 * d * 1.45 * Math.tan(cam.fov * Math.PI / 360) * (cam.aspect || 1.6), rt = new THREE.Vector3().crossVectors(n.clone().negate(), new THREE.Vector3(0, 0, 1)).normalize(); C.add(rt.multiplyScalar(-vw * 0.09));      /* celý väzník vedľa panela vľavo */
    const RC = SPS._rezCam; SPS._rezCam = null; cam.up.set(0, 0, 1); if (RC && RC.k === k) { c.target.copy(RC.t); cam.position.copy(RC.p); cam.fov = RC.fov; cam.far = RC.far; cam.near = RC.near; } else { c.target.copy(C); cam.position.copy(C.clone().add(n.multiplyScalar(d * 1.45))); cam.far = Math.max(cam.far, d * 4); cam.near = Math.max(cam.near, d * 0.2); } cam.updateProjectionMatrix();      /* 18. 12.: po zmene v paneli (prestavané 3D) ostane pohľad, kde bol */ c.enableRotate = false; c.fovZoom = true; c.update && c.update(); if (ctx.rez) ctx.rez(e.tm); { const D = window.__vzk && window.__vzk.drw; if (D && D.on) { try { D.close(); } catch (er) { /* nič */ } } }      /* v reze je kreslenie vždy zavreté */ rebuild(); ctx.need && ctx.need(); ctx.changed && ctx.changed(); };
  SPS._anaEdEnd = () => { const E = SPS.anaEd; if (!E) return; const c = ctx.ctl; cam.position.copy(E.cam.p); c.target.copy(E.cam.t); cam.up.copy(E.cam.u); if (E.cam.fov) { cam.fov = E.cam.fov; cam.far = E.cam.far; cam.near = E.cam.near || cam.near; cam.updateProjectionMatrix(); } c.enableRotate = !E.cam.top; c.fovZoom = !!E.cam.top; if (ctx.planes) ctx.planes([]);      /* 19. 12.: z rezu späť do 2D (zhora) – bez otáčania */ if (ctx.rez) ctx.rez(null); c.update && c.update(); SPS.anaL = E.L0; SPS.anaV = E.V0; SPS.anaEd = null; SPS.anaTool = null; SPS._nmA = null; SPS.elSel = null; SPS.anaMem = null; SPS._hovMi = null;      /* 17. 12. používateľ: po odchode z rezu väzník nesmie ostať modrý s popismi */ SPS.anaF = false; SPS.anaR = false;      /* sily a reakcie sa zapínajú len v paneli úpravy – po ukončení vypnúť */ SPS.anaLd = null; SPS.anaMem = null; SPS.anaNd = null; SPS.anaSecDlg = false; rebuild(); ctx.need && ctx.need(); ctx.changed && ctx.changed(); };
  SPS._anaEdSet = () => edSet(anaData());
  const edSet = D => { const E = SPS.anaEd; if (!E) return null; return new Set(D.filter(e => e.k === E.k || (E.scope === 'typ' && e.tm === E.tm)).map(e => e.k)); };
  // MODELÁR: drevo uzla ako v LNS Model – polopriehľadné drevo s hranami (spájané prvky modré hrany), kovanie cez neho vidno
  const WOODT = () => spView() === 'plne' ? new THREE.MeshStandardMaterial({color: 0xD9BC86, roughness: 0.8, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1}) : new THREE.MeshStandardMaterial({color: 0xD9BC86, roughness: 0.8, transparent: true, opacity: spView() === 'kon' ? 0.28 : 0.42, depthWrite: false, side: THREE.DoubleSide});
  /* 14. 12. používateľ: ANALYTICKÝ MODEL (statika, zatiaľ len zobrazenie) – prvok ako osi prútov (z exportu IFC), uzly a podpery; model ostáva, vybraný prvok sa ukáže analyticky */
  /* 14. 12. používateľ: ANALYTICKÝ MODEL ako v SCIA – prúty = tenké čiary s rovnakou hrúbkou na obrazovke (pásy hrubšie), uzly = body, podpery = ihlan s podložkou, popisy N1… / B1… (voľba).
     Uzol: koniec osi prúta sa po vlastnej osi predĺži / skráti na os prúta, ktorého sa dotýka (pás len na pás); konce bližšie ako 60 mm = jeden uzol, ležiaci na osi pásu. Spojovací materiál sa nekreslí. */
  /* 14. 12. používateľ: mierky – veľkosť uzla, podpery, popisov a vykreslených vnútorných síl (zatiaľ bez výpočtu) si nastaví sám; pamätá sa v prehliadači */
  const anaSc = () => { let o = {}; try { o = JSON.parse(localStorage.getItem('lnsm_ana_sc') || '{}'); } catch (e) { /* nič */ } return Object.assign({n: 1, b: 1, p: 1, t: 1, f: 1, z: 1}, o); };
        /* tmavé pozadie statiky */
  let ADOT = null; const anaDot = () => { if (ADOT) return ADOT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.beginPath(); x.arc(32, 32, 30, 0, 7); x.fillStyle = '#fff'; x.fill(); ADOT = new THREE.CanvasTexture(c); return ADOT; };
  const TXC = new Map(), topRO = sp => { Object.defineProperty(sp, 'renderOrder', {get: () => 30, set: () => {}, configurable: true}); return sp; }; const txtSpr = (t, col, lt) => topRO(txtSpr0(t, col, lt)), txtSpr0 = (t, col, lt) => {      /* popisy vždy navrchu (14. 12.) */
    const kk = t + '|' + col + '|' + anaSc().t + (lt ? '|l' : ''); if (TXC.has(kk)) { const o = TXC.get(kk), sp = new THREE.Sprite(o.m); sp.scale.copy(o.s); sp.renderOrder = 9; return sp; } const c = document.createElement('canvas'), x = c.getContext('2d'), f = '600 34px Inter, Segoe UI, Arial'; x.font = f; const w = Math.ceil(x.measureText(t).width) + 18; c.width = w; c.height = 48; x.font = lt ? '500 34px Inter, Segoe UI, Arial' : f; x.textBaseline = 'middle';
    if (!lt) { const r = 10; x.fillStyle = 'rgba(20,22,26,.82)'; x.beginPath(); x.moveTo(r, 2); x.arcTo(w - 1, 2, w - 1, 46, r); x.arcTo(w - 1, 46, 1, 46, r); x.arcTo(1, 46, 1, 2, r); x.arcTo(1, 2, w - 1, 2, r); x.closePath(); x.fill(); }      /* 14. 12. používateľ: „zle sa mi čítajú veci“ – popis na tmavom podklade */
    x.lineWidth = lt ? 5 : 6; x.strokeStyle = lt ? 'rgba(22,24,27,.7)' : 'rgba(22,24,27,.9)'; x.lineJoin = 'round'; x.strokeText(t, 9, 25); x.fillStyle = col; x.fillText(t, 9, 25);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: new THREE.CanvasTexture(c), depthTest: false, transparent: true, sizeAttenuation: false})); const h = (lt ? 0.0105 : 0.014) * anaSc().t; sp.scale.set(h * w / 48, h, 1); sp.renderOrder = 9; sp.material.userData.shared = 1; TXC.set(kk, {m: sp.material, s: sp.scale.clone()}); return sp; };
  /* 14. 12. používateľ: „ak sa prepnem do väzníka, už nemám vidieť drevené prvky a textúry – tvar strechy ako v statickom programe“: drevo, steny a pomúrnica sa skryjú,
     celá strecha = analytický model; predvolené Rúrky (svetlosivé prúty, guľky v uzloch – ako ukážka), voľba Čiary; vybraný prvok modro. Geometria uzlov sa počíta raz na zákazku. */
  let ANAD = null, ANAK = '';
  /* 14. 12. používateľ: „daj tie čiary farebne podľa prvkov“ – farba podľa druhu prvku (predpona); bez modrej (výber) a bez oranžovej */
  const anaPre = tm => (String(tm || '').match(/^\d*x?([A-Za-z]+)/) || [, ''])[1].toUpperCase();
  function anaData() { const gk = JSON.stringify((SPS.SP && SPS.SP.geo) || 0) + '|' + (R._drwV || 0); if (ANAD && ANAD.R === R && ANAD.g === gk) return ANAD.v; const v = [], GEO = (SPS.SP && SPS.SP.geo) || {};
    const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const lineX = (P, d, Q, e) => { const w = sub3(P, Q), a = dot3(d, d), b = dot3(d, e), c = dot3(e, e), dd = dot3(d, w), ee = dot3(e, w), den = a * c - b * b; if (Math.abs(den) < 1e-9) return null; const t = (b * ee - c * dd) / den; return [P[0] + d[0] * t, P[1] + d[1] * t, P[2] + d[2] * t]; };
    const onLine = (p, A, B) => { const d = sub3(B, A), t = dot3(sub3(p, A), d) / (dot3(d, d) || 1); return [A[0] + d[0] * t, A[1] + d[1] * t, A[2] + d[2] * t]; };
    const segD = (p, A, B) => { const d = sub3(B, A), L2 = dot3(d, d) || 1, t = Math.max(0, Math.min(1, dot3(sub3(p, A), d) / L2)); return dist(p, [A[0] + d[0] * t, A[1] + d[1] * t, A[2] + d[2] * t]); };
    const axP = a => a && a.length === 4 ? [[a[0], a[1]], [a[2], a[3]]] : a && a.length === 2 ? a : null;      /* os z IFC: [x0, y0, x1, y1] v rovine prvku */
    R.sol.forEach((S, k) => { if (!S || S.wf) return;      /* rám drevenej steny (kreslenie) sa v statike strechy nepočíta */
      const [gA, gB] = geoFor(S, k), MV = Object.assign({}, gA.mv || {}, gB.mv || {});      /* 17. 12.: posunuté / predĺžené prúty (úchopy) – os v rovine prvku */
      let M = (S.members || []).filter(m => axP(m.axis)).map(m => { const o = MV[S.members.indexOf(m)], q = o ? [o.a, o.b] : axP(m.axis), A = toWorld(S, [q[0][0], q[0][1], 0]), B = toWorld(S, [q[1][0], q[1][1], 0]); return {m, A, B, A0: A, B0: B, d: sub3(B, A), pas: /Horn|Doln/.test(m.kind || '') || S.members.length === 1, h: (m.mxq && m.mxq.h) || 120}; });
      /* 15. 12. používateľ: kreslenie prútov v úprave – SP.geo[typ alebo '#'+k] = {add: [{a:[x,y], b:[x,y], b, h}], del: [index prúta]} v rovine prvku; pridaný prút = výplň (konce sa pripoja na pás / uzol ako pri IFC) */
      { const [g1, g2] = geoFor(S, k), del = new Set([...(g1.del || []), ...(g2.del || [])]); if (del.size) M = M.filter(x => !del.has(S.members.indexOf(x.m)));
        [...(g1.add || []).map((u, j) => [u, 1000 + j]), ...(g2.add || []).map((u, j) => [u, 2000 + j])].forEach(([u, umi]) => { const A = toWorld(S, [u.a[0], u.a[1], 0]), B = toWorld(S, [u.b[0], u.b[1], 0]); M.push({m: {kind: 'Pridaný', axis: [u.a[0], u.a[1], u.b[0], u.b[1]], mxq: {b: u.bw || 45, h: u.h || 120}, label: 'N' + (umi % 1000 + 1)}, umi, A, B, A0: A, B0: B, d: sub3(B, A), pas: false, h: u.h || 120}); }); }
      /* uzly (14. 12., 3. verzia – „spájanie pri hornom páse nie je dobre“): koniec pásu → priesečník s osou druhého pásu; koniec výplne → priesečník jej osi s osou najbližšieho pásu (17. 12., predtým kolmý priemet);
         potom konce do 150 mm = jeden uzol, ktorý leží na osi pásu (systémové čiary sa stretnú v jednom bode ako v statických programoch) – 150 mm OVERIŤ pri výpočte */
      M.forEach((x, i) => ['A0', 'B0'].forEach((e, ei) => { const key = ei ? 'B' : 'A';
        if (x.pas) { let best = null; M.forEach((y, j) => { if (j === i || !y.pas) return; const dd = segD(x[e], y.A0, y.B0); if (dd > Math.max(x.h, y.h) * 0.75 + 20) return; const X = lineX(x[e], x.d, y.A0, y.d); if (!X || dist(X, x[e]) > Math.max(x.h, y.h) * 1.5 + 50) return; if (!best || dd < best.dd) best = {X, dd}; }); if (best) x[key] = best.X; return; }
        let best = null; M.forEach(y => { if (!y.pas) return; const dd = segD(x[e], y.A0, y.B0); if (dd > y.h * 0.75 + 40) return; if (!best || dd < best.dd) best = {y, dd}; }); if (best) { const X = lineX(x[e], x.d, best.y.A0, best.y.d); x[key] = X && dist(X, x[e]) < best.y.h * 1.5 + 100 ? X : onLine(x[e], best.y.A0, best.y.B0); x['ch' + key] = best.y; } }));      /* 17. 12. používateľ („stred diagonály nie je dobrý“, schválil): koniec výplne = priesečník VLASTNEJ osi prúta (stred dreva) s osou pásu, nie kolmý priemet – os ide stredom dreva */
      const E = []; M.forEach(x => ['A', 'B'].forEach(e => E.push({x, e, p: x[e], ch: x.pas ? x : x['ch' + e]}))); const par = E.map((_, i) => i), fd = i => par[i] === i ? i : (par[i] = fd(par[i]));
      E.forEach((a, i) => E.forEach((b, j) => { if (j > i && dist(a.p, b.p) < (a.x.pas && b.x.pas ? 150 : 2)) par[fd(i)] = fd(j); }));      /* 17. 12. používateľ: uzol tam, kde sa osi pretnú; konce výplne sa zlúčia len do 2 mm (17. 12. „bod mimo osi“ – priemer posúval os) – inak vlastný uzol na osi pásu (excentricita je skutočná geometria) */
      const G = {}; E.forEach((a, i) => (G[fd(i)] = G[fd(i)] || []).push(a)); const N = [];
      Object.values(G).forEach(L => { let c = [0, 1, 2].map(t => L.reduce((s, a) => s + a.p[t], 0) / L.length); const cnt = new Map(); L.forEach(a => { if (a.ch) cnt.set(a.ch, (cnt.get(a.ch) || 0) + 1); });
        const ch = [...cnt.entries()].sort((a, b) => b[1] - a[1])[0]; if (ch) c = onLine(c, ch[0].A0, ch[0].B0); L.forEach(a => { a.x[a.e] = c; }); N.push(c); });
      v.push({k, tm: S.tm, pre: anaPre(S.tm), M: M.map(x => ({A: x.A, B: x.B, pas: x.pas, mi: x.umi != null ? x.umi : S.members.indexOf(x.m), usr: x.umi != null, kd: x.m.kind || '', one: S.members.length === 1, q: x.m.mxq || {}, lab: x.m.label || ''})), N}); });
    ANAD = {R, v, g: gk}; SPS._anaPres = [...new Set(v.map(e => e.pre))].sort((a, b) => Object.keys(ANA_EL).indexOf(a) - Object.keys(ANA_EL).indexOf(b)); return v; }
  /* 14. 12. používateľ: ZAŤAŽENIE na modeli – aktívny stav: plošné podľa druhu prvku (šípky na hornom / dolnom páse / celom prvku) + ručné bodové a spojité; farba podľa druhu stavu */
  /* ================= ZAŤAŽENIE NA MODELI (14. 12., 2. verzia – „neviem si kliknúť na zaťaženie a upraviť odkiaľ kam má ísť… sprav lepšie možnosti na úpravu, dosť podrobne“)
     Položky aktívneho stavu: (a) plošné zo stavu podľa druhu prvku – na každom prúte sa dá upraviť (Z.ovr[stav|prvok|prút]: hodnota začiatok / koniec, od – do mm, smer, vzťah na dĺžku / pôdorys, nepôsobí);
     (b) ručné: spojité na prút (lichobežník, od – do), bodová sila v uzle alebo na prúte vo vzdialenosti x. Smer: g zvislo nadol, l kolmo na prút, x / y vodorovne. */
  const _st = statVrstva3d({get ctx() { return ctx; }, get anaData() { return anaData; }, get R() { return R; }, get edSet() { return edSet; }, get txtSpr() { return txtSpr; }, get anaPre() { return anaPre; }, get rebuild() { return rebuild; }, get dom() { return dom; }, get anaSc() { return anaSc; }, get cam() { return cam; }, get pickEl() { return pickEl; }, get ray() { return ray; }, get pickSync() { return pickSync; }, get ANAK() { return ANAK; }, set ANAK(v) { ANAK = v; }, get anaG() { return anaG; }, get clear() { return clear; }, get anaDot() { return anaDot; }});      /* STATIKA – VRSTVA V 3D: zaťaženie na modeli, vnútorné sily (rovinný výpočet prvku), posúdenie, styčníkové plechy, priehyb, prenos síl, podpery podľa pravidiel, → vrstva3d.js */
  SPS._spVis = () => { const v = !document.querySelector('[data-top].on') && (!(SPS.ana && !SPS.mod) || !!SPS.anaSJ); if (grp.visible !== v) { grp.visible = v; need(); } };      /* 20. 12. používateľ: „v 2D zatiaľ takto spoje nechcem vidieť“ – 3D spojovací materiál len v 3D */
  function wsDraw() { clear(wsg); grp.visible = !document.querySelector('[data-top].on') && (!(SPS.ana && !SPS.mod) || !!SPS.anaSJ);      /* 14. 12. používateľ: v statike voľba Spoje – len na zobrazenie (nedá sa na ne kliknúť) */
    { const ro = SPS.ana && !SPS.mod; grp.traverse(o => { if (ro) { if (!o.userData._rc0) { o.userData._rc0 = o.raycast; o.raycast = () => {}; } } else if (o.userData._rc0) { o.raycast = o.userData._rc0; delete o.userData._rc0; } }); }      /* 14. 12.: v analytickom zobrazení bez spojovacieho materiálu */
    if (SPS.ana && !SPS.mod && !SPS.tyV) { if (!ANAON) { ANAON = true; ctx.anaHide && ctx.anaHide(true); } _st.anaDraw(wsg, SPS.elSel && SPS.elSel.t === 'm' ? SPS.elSel.k : null); return; }
    if (ANAON) { ANAON = false; anaG.visible = false; ctx.anaHide && ctx.anaHide(false); } const W0 = (SPS.wsel || []).length ? SPS.wsel : SPS.elSel && !SPS.mod ? [SPS.elSel] : [], isW = el => W0.some(e => JSON.stringify(e) === JSON.stringify(el));
    const FE = SPS.tyV ? null : focusEls(); if (FE) {      /* kontrola typu: bez zvýraznenia dreva – variant 5 (tmavosivé drevo, modré kovanie) */ if (!FOCUS && ctx.xray) { ctx.xray(true, 0.05); FOCUS = true; } const sk = new Set(FE.map(e => JSON.stringify(e)));
      pickEl.forEach(src => { const k = JSON.stringify(src.userData.el); if (!sk.has(k)) return; const sel0 = SPS.elSel && JSON.stringify(SPS.elSel) === k, me = new THREE.Mesh(src.geometry.clone(), new THREE.MeshStandardMaterial({color: sel0 ? 0x8DB4E2 : 0xD9BC86, roughness: 0.8, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide})); me.applyMatrix4(src.matrixWorld); me.renderOrder = 3; me.raycast = () => {}; wsg.add(me);
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(src.geometry, 25), new THREE.LineBasicMaterial({color: sel0 ? 0x3B8FF0 : 0xB08A4C})); e.applyMatrix4(src.matrixWorld); e.raycast = () => {}; wsg.add(e); }); return; }
    if (FOCUS && ctx.xray) { FOCUS = false; ctx.xray(!SPS.tyV && spView() !== 'plne', SPS.mod ? 0.06 : undefined); }
    if (SPS.mod) { const M = SPS.mod, c = new THREE.Vector3(M.P[0] / 1000, M.P[1] / 1000, M.P[2] / 1000 + 0.05), bx = new THREE.Box3(c.clone().subScalar(0.95), c.clone().addScalar(0.95)); bx.min.z = c.z - 0.85; bx.max.z = c.z + 1.3;
      pickEl.forEach(src => { const bb = new THREE.Box3().setFromObject(src); if (!bb.intersectsBox(bx)) return; const w = isW(src.userData.el), me = new THREE.Mesh(src.geometry.clone(), WOODT()); me.applyMatrix4(src.matrixWorld); me.renderOrder = 3; me.raycast = () => {}; wsg.add(me);
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(src.geometry, 25), new THREE.LineBasicMaterial({color: w ? 0x3B8FF0 : 0x9C7A44, transparent: true, opacity: w ? 1 : 0.85})); e.applyMatrix4(src.matrixWorld); e.raycast = () => {}; wsg.add(e); }); return; }
    W0.forEach((el, i) => { const src = pickEl.find(m => JSON.stringify(m.userData.el) === JSON.stringify(el)); if (!src) return; const me = new THREE.Mesh(src.geometry.clone(), HLM()); me.applyMatrix4(src.matrixWorld); me.userData.wi = i; me.raycast = () => {}; wsg.add(me); }); }
  const elName = el => { const F = elFrame(R, el); return F ? F.nm : '?'; };
  // stretnutie vybratých prvkov: miesto spoja (ak ho program pozná) alebo stred prieniku ich obálok
  function meetOf(els) { if (!els || els.length < 2) return null; const ks = els.filter(e => e.t === 'm').map(e => e.k), ps = els.filter(e => e.t === 'p').map(e => e.i);
    let c = C.find(q => q.kd === 'ul' && ks.includes(q.k) && ps.some(i => q.key === `ul:${q.k}:${i}`)) || C.find(q => q.kd === 'vv' && ks.length > 1 && ks.includes(q.k) && ks.some(k2 => k2 !== q.k && R.sol[k2] && R.sol[k2].tm === q.host));
    const B = els.map(e => { const m = pickEl.find(x => JSON.stringify(x.userData.el) === JSON.stringify(e)); return m ? new THREE.Box3().setFromObject(m) : null; }).filter(Boolean); if (B.length < 2) return null;
    let P; if (c) P = c.at.slice(); else { const I = B[0].clone().expandByScalar(0.06); for (let i = 1; i < B.length; i++) I.intersect(B[i].clone().expandByScalar(0.06)); if (I.isEmpty()) { const a = B[0].getCenter(new THREE.Vector3()), b = B[1].clampPoint(a, new THREE.Vector3()), a2 = B[0].clampPoint(b, new THREE.Vector3()); P = [(a2.x + b.x) * 500, (a2.y + b.y) * 500, (a2.z + b.z) * 500]; } else { const q = I.getCenter(new THREE.Vector3()); P = [q.x * 1000, q.y * 1000, q.z * 1000]; } }
    const F = elFrame(R, els[0]); let X = F ? [F.U[0], F.U[1], 0] : [1, 0, 0]; const l = Math.hypot(X[0], X[1]); X = l > 0.2 ? [X[0] / l, X[1] / l, 0] : [1, 0, 0]; const Y = [-X[1], X[0], 0];
    return {P, X, Y, key: c ? c.key : null, els: els.slice()}; }
  let FOC = null;      // id spojov, ktoré súvisia s vybraným (ostatné kovanie slabo)
  function focIds() { const FE = focusEls(); if (!FE) return null; const keys = new Set(), ids = new Set(); const sel = SPS.sel && SPS.SP.list.find(x => x.id === SPS.sel);
    if (sel) ids.add(sel.id); SPS.msel.forEach(i => ids.add(i)); if (SPS.node) keys.add(SPS.node); if (SPS.elSel && !sel && !SPS.msel.length && !SPS.node) elContacts(SPS.elSel).forEach(c => keys.add(c.key)); if (sel && sel.t) keys.add(sel.key);
    SPS.SP.list.forEach(x => { if (x.t && keys.has(x.key)) ids.add(x.id); }); return ids; }
  // DETAIL PODĽA VZDIALENOSTI (používateľ 30. 11.: „spojovacie sa nevykresľujú detailne“): spoje bližšie než ~3 m od kamery (max. 40 najbližších) v plnom detaile
  // (otvory, prolis, závity, krúžky klincov), ďalšie zjednodušene – celá strecha ostane plynulá aj na iPade; po zastavení kamery sa prepočíta
  const LOD_R = 3.2, LOD_N = 40; let HI = new Set(), lodT = 0;
  const posOf = s => { if (s.pr) { const w = pieceWorld(R, s); return w && w.P; } const c = byKey[s.key]; return c && c.at; };
  const lodSet = () => { const cp = cam.position, L2 = []; SPS.SP.list.forEach(s => { const P = posOf(s); if (!P) return; const d = Math.hypot(P[0] / 1000 - cp.x, P[1] / 1000 - cp.y, P[2] / 1000 - cp.z); if (d < LOD_R) L2.push([d, s.id]); });
    return new Set(L2.sort((a, b) => a[0] - b[0]).slice(0, LOD_N).map(x => x[1])); };
  // plynulá zmena detailu: prekreslia sa len spoje, ktoré prešli hranicou, po niekoľkých na snímku (bez zaseknutia celej scény)
  let lodQ = [], lodRaf = 0;
  const isoHas = s => { if (!SPS.isoK) return true; if (!s.key) return false; const p = s.key.split(':'), k = p[0] === 'zv' ? +p[2] : +p[1]; return SPS.isoK.has(k) || (p[0] === 'vv' && SPS.isoK.has(+p[3])); };      /* vybraný väzník: len jeho spoje (aj pri dokresľovaní detailu – 1. 12.: po otočení kamery sa vracal všetok materiál) */
  const lodStep = () => { lodRaf = 0; const Lb = L(), t0 = performance.now(); while (lodQ.length && performance.now() - t0 < 7) { const id = lodQ.shift(), s = SPS.SP.list.find(x => x.id === id); grp.children.filter(o => o.userData && o.userData.spid === id && !o.userData.sym).forEach(o => { grp.remove(o); if (o.geometry && !o.userData.keep) o.geometry.dispose(); if (o.material && !(o.material.userData && o.material.userData.shared)) o.material.dispose(); }); pickSp = pickSp.filter(m => m.userData.spid !== id || m.userData.sym); if (s && isoHas(s) && (!SPS.tyV || tyIn(s.t))) spAdd(s, Lb, false); }
    need(); if (lodQ.length) lodRaf = requestAnimationFrame(lodStep); };
  if (ctx.ctl && ctx.ctl.addEventListener) ctx.ctl.addEventListener('change', () => { clearTimeout(lodT); lodT = setTimeout(() => { if (SPS.mod || !SPS.on) return; const n = lodSet(); const ch = [...n].filter(i => !HI.has(i)).concat([...HI].filter(i => !n.has(i))); if (!ch.length) return; HI = n; FOC = focIds();
      ch.sort((a, b) => (n.has(b) ? 1 : 0) - (n.has(a) ? 1 : 0)); lodQ = [...new Set(ch.concat(lodQ))]; if (!lodRaf) lodRaf = requestAnimationFrame(lodStep); }, 120); });
  function spAdd(s, Lb, withSym, stack = {}) { const sel = isSel(s.id) && !SPS.tyV;      /* pohľad na jeden typ: kovanie v skutočných farbách, nie oranžová hmota */
      if (s.pr) { if (SPS.mod) { const w = pieceWorld(R, s); if (!w || !nearMod(w.P)) return; } const hiS = !!SPS.mod || sel || HI.has(s.id), gs = (hiS ? withEdges : f => f())(() => rowsOf(s).flatMap(x => pieceGeos(R, x, Lb, hiS) || [])); if (gs.length) addShapes(gs, s.id, sel); return; }
      const c = cOf(s, byKey[s.key]); let ty = Lb.ty[s.t]; if (!c || !ty) return; const sk = s.key + (s.dp && Math.hypot(s.dp[0], s.dp[1]) > 60 ? '|' + Math.round(s.dp[0] / 80) + ',' + Math.round(s.dp[1] / 80) : ''), n = stack[sk] = (stack[sk] || 0) + 1;      /* posunutý spoj (kotva v poli) má vlastný symbol – nestohuje sa nad iný spoj väzníka */
      if (s.lv) ty = tyHalf(ty, Lb, c.kd, s.lv);
      if (SPS.mod) { if (nearMod(c.at)) addShapes(withEdges(() => typeShapesFit(ty, c, Lb, true)), s.id, sel); return; }
      const hid = SPS.hideG && SPS.hideG.includes(ty.g) && !sel; if (hid) return; const hiT = sel || HI.has(s.id), fa = FOC && !FOC.has(s.id), ck = s.id + '|' + (hiT ? 1 : 0) + (fa ? 'f' : '') + '|' + libId(Lb) + '|' + JSON.stringify(s);
      CURCOL = spView() === 'pri' && !SPS.mod && !SPS.tyV && !sel ? symOf(ty).col : null;
      if (!sel && GCACHE.has(ck)) addCached(GCACHE.get(ck), s.id); else addShapes((hiT ? withEdges : f => f())(() => typeShapesFit(ty, c, Lb, hiT)), s.id, sel, ck); if (withSym && !SPS.nosym) addSym(ty, c, s.id, sel, n - 1); }
  // PRÍPRAVA DETAILOV VOPRED (používateľ 30. 11.: „pri približovaní to seká pri prekresľovaní“): plné tvary všetkých spojov sa spočítajú v pokoji,
  // po kúsku, keď nič nerobíš → priblíženie k spoju už len vymení hotové tvary (žiadne počítanie v tej chvíli)
  let warmT = 0, warmI = 0; const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, {timeout: 400}) : setTimeout(() => f({timeRemaining: () => 8}), 60));
  const warmHi = dl => { if (SPS.mod || !SPS.on) { warmT = 0; return; } const Lb = L(), LST = SPS.SP.list, t0 = performance.now(), budget = Math.min(10, (dl && dl.timeRemaining ? dl.timeRemaining() : 8));
    while (warmI < LST.length && performance.now() - t0 < budget) { const s = LST[warmI++]; if (s.pr || !s.t || isSel(s.id)) continue; const c0 = byKey[s.key], c = c0 && cOf(s, c0); let ty = Lb.ty[s.t]; if (!c || !ty) continue; if (s.lv) ty = tyHalf(ty, Lb, c.kd, s.lv);
      const ck = s.id + '|1|' + libId(Lb) + '|' + JSON.stringify(s); if (GCACHE.has(ck)) continue; try { GCACHE.set(ck, mergeShapes(withEdges(() => typeShapesFit(ty, c, Lb, true)), false, false)); } catch (e) { /* nič */ } }
    warmT = warmI < LST.length ? idle(warmHi) : 0; };
  const warmStart = () => { warmI = 0; if (!warmT) warmT = idle(warmHi); };
  // shadery všetkých materiálov kovania vopred (inak sa prekladajú pri prvom priblížení = zaseknutie)
  let matsWarm = false; const warmMats = () => { if (matsWarm || !ctx.compile) return; matsWarm = true; const tg = new THREE.Group(), gq = new THREE.BoxGeometry(0.001, 0.001, 0.001), gl = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0.001, 0, 0)]);
    ['zinc', 'steel', 'nail', 'yz', 'brass', 'chem', 'dark', 'hl', 'bad', 'faint', 'markA', 'markB', 'markC'].forEach(m => { const me = new THREE.Mesh(gq, smat(m)); me.position.copy(cam.position); tg.add(me); }); ['edge', 'edgeS'].forEach(m => tg.add(new THREE.LineSegments(gl, smat(m))));
    G.add(tg); ctx.compile(); G.remove(tg); gq.dispose(); gl.dispose(); };
  // KONTROLA: chybné spoje v celej streche označené červenou značkou „!“ (viditeľnou aj z diaľky, cez konštrukciu) – používateľ 30. 11.: „kde v streche ten spoj je?“
  let BADTX = null;
  const badTex = () => { if (BADTX) return BADTX; const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
    g.fillStyle = 'rgba(226,59,47,.25)'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#E23B2F'; g.beginPath(); g.arc(64, 64, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke();
    g.fillStyle = '#fff'; g.font = 'bold 56px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 64, 67); BADTX = new THREE.CanvasTexture(cv); BADTX.colorSpace = THREE.SRGBColorSpace; return BADTX; };
  function badMarks() { const keys = new Set(); plateCheck().forEach(x => { if (!x.ok) keys.add(x.key); });
    keys.forEach(k => { const c = byKey[k]; if (!c) return; const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: badTex(), depthTest: false, transparent: true, sizeAttenuation: false})); sp.position.set(c.at[0] / 1000, c.at[1] / 1000, (c.at[2] || 0) / 1000 + 0.35); sp.scale.set(.034, .034, 1); sp.renderOrder = 20; sp.userData.badKey = k; grp.add(sp); }); }
  const MC0 = {}; const metalGlow = () => { const on = spView() !== 'plne' || !!SPS.tyV, ty = !!SPS.tyV; ['zinc', 'steel', 'nail', 'yz', 'brass'].forEach(k => { const m = smat(k); if (!m || !m.emissive) return; if (!(k in MC0)) MC0[k] = m.color.getHex();
    const pl = ty && k === 'zinc'; m.color.setHex(pl ? 0x4FA3FF : ty ? 0xAEB6BD : MC0[k]); const top = spView() === 'pri' && !SPS.mod && !ty; m.depthTest = !top; m.transparent = top; m.opacity = 1;      /* 14. 12. používateľ: v priesvitnom spojovací materiál vždy navrchu (vidno ho cez krov) */      /* plech modrý, spojovacie v prirodzenej farbe – vidno ich cez priesvitné drevo okolo spoja (1. 12.) */      /* kontrola typu: plech modrý normálne, spojovacie (klince, THT, kotvy) svetlomodré a cez drevo – vidno ich aj v dreve (1. 12.) */      /* kovanie normálne s drevom (cez drevo bolo neprehľadné – 1. 12.); malé miesta nájdeš podľa bodu */ m.emissive.set(ty ? (k === 'zinc' ? 0x185FA5 : 0x000000) : on ? (k === 'nail' ? 0x33404E : k === 'yz' ? 0x4A3E10 : 0x4C4C46) : 0x000000);      /* 14. 12.: v priesvitnom kovanie výraznejšie */ m.needsUpdate = true; }); };      /* kontrola typu: kovanie modré (variant 5, 1. 12.) */      /* priesvitné / kontrola: kovanie jemne svieti – vidno ho cez drevo aj z diaľky */
  // KONTROLA JEDNÉHO TYPU (1. 12.): každé miesto očíslované (poradie = Predch./Ďalší), zelené = kontrola v poriadku, červené = problém; aktuálne miesto väčšie
  // krokvová spojka ľavá + pravá = jedna rodina: pri kontrole jednej sa ukážu obe (striedajú sa – 1. 12.: „chýbajú krokvové spojky“)
  const tyFam = t => { const Lb = L(), lr = id => { const ty = Lb.ty[id], it = ty && (ty.it || []).find(i => (Lb.pr[i.pr] || {}).k === 'spojka'); return it ? (Lb.pr[it.pr].lr || null) : null; }, me = lr(t); if (!me) return [t];
    const n = (Lb.ty[t].it || []).length; return [t].concat(Object.keys(Lb.ty).filter(id => id !== t && lr(id) && lr(id) !== me && (Lb.ty[id].it || []).length === n && SPS.SP.list.some(x => x.t === id))); };
  const tyIn = t => !!SPS.tyV && tyFam(SPS.tyV).includes(t);
  const tyList = () => SPS.SP.list.filter(x => tyIn(x.t)).map(x => { const c0 = byKey[x.key]; if (!c0) return {}; const c = Object.assign({}, cOf(x, c0), {key: x.key, kvSide: c0.kvSide}), ty = L().ty[x.t]; let P = null; try { if (ty && c.kd === 'ul') { const Q = platesFitAll(ty, c).map(q => pcResolve(q, c).P); if (Q.length) P = [0, 1, 2].map(i => Q.reduce((a, p) => a + p[i], 0) / Q.length); } if (!P && ty) P = typeCenter(ty, c, L()); } catch (e) { /* stred spoja nie */ }      /* pomúrnica: skutočne osadené uholníky (aj oba z jednej strany) */ return {s: x, c, P}; }).filter(o => o.c)      /* poloha skutočného spoja (kotva posunutá do poľa) */.sort((a, b) => a.c.at[1] - b.c.at[1] || a.c.at[0] - b.c.at[0]);
  const tyView = o => { const c = o.c, PC = o.P, X = c.X || [1, 0, 0], off = PC ? [PC[0] - c.at[0], PC[1] - c.at[1]] : [0, 0], oL = Math.hypot(off[0], off[1]), Pn = oL > 15 ? [off[0] / oL, off[1] / oL, 0] : [-X[1], X[0], 0];
    const dir = c.kvSide ? [-c.kvSide[0] + X[0] * 0.35, -c.kvSide[1] + X[1] * 0.35, 0.55] : [Pn[0] - X[0] * 0.4, Pn[1] - X[1] * 0.4, 0.6], zc = c.kd === 'kv' ? c.at[2] + 40 : c.kd === 'ul' ? c.at[2] + 60 : c.at[2] + 80;
    return {P: PC && oL < 600 ? [PC[0], PC[1], Math.max(PC[2], c.at[2] + 30)] : [c.at[0], c.at[1], zc], dir}; };      /* stred a smer pohľadu na kovanie jedného miesta */
  const TYT = new Map(), tyTex = (n, bad, cur) => { const k = n + '|' + bad + '|' + cur; if (TYT.has(k)) return TYT.get(k); const cv = document.createElement('canvas'); cv.width = cv.height = 96; const g = cv.getContext('2d');
    g.beginPath(); g.arc(48, 48, 40, 0, Math.PI * 2); g.fillStyle = bad ? '#A32D2D' : '#3B6D11'; g.fill(); g.lineWidth = cur ? 8 : 4; g.strokeStyle = '#FFFFFF'; g.stroke(); g.fillStyle = '#FFFFFF'; g.font = '600 38px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 48, 50);
    const t = new THREE.CanvasTexture(cv); TYT.set(k, t); return t; };
  let DOT = null; const dotTex = () => { if (DOT) return DOT; const cv = document.createElement('canvas'); cv.width = cv.height = 48; const g = cv.getContext('2d'); g.beginPath(); g.arc(24, 24, 22, 0, 7); g.fillStyle = '#4FA3FF'; g.fill();      /* plný bod bez okraja (variant B, 1. 12.) */ DOT = new THREE.CanvasTexture(cv); return DOT; };
  const TYD = []; let tydHook = false;      /* bod zblízka nezavadzia (1. 12.): pod 2,5 m od kamery sa skryje */
  function tyLabels() { TYD.length = 0; if (!tydHook && ctx.onPost) { tydHook = true; ctx.onPost(() => { TYD.forEach(sp => { if (!sp.parent) return; const v = ctx.cam.position.distanceTo(sp.position) > 3; if (sp.visible !== v) { sp.visible = v; (sp.userData.ms || []).forEach(me => { me.visible = !v; }); ctx.need && ctx.need(); }      /* z diaľky len bod, zblízka len spoj */ }); }); }
    const BX = new Map(); grp.children.forEach(me => { if (!me.isMesh || !me.userData.spid) return; me.geometry.computeBoundingBox(); const b = me.geometry.boundingBox.clone().applyMatrix4(me.matrixWorld); if (BX.has(me.userData.spid)) BX.get(me.userData.spid).union(b); else BX.set(me.userData.spid, b); });      /* bod presne nad nakresleným kovaním (1. 12.: „bodky úplne mimo spojov“) */
    let bad = new Set(); try { plateCheck().forEach(x => { if (!x.ok) bad.add(x.key); }); } catch (e) { /* bez kontroly */ }
    /* priesvitné len prúty, cez ktoré naozaj idú skrutky / klince / plech (2. 12.: „spoje nie sú v diagonále, priesvitná diagonála, kde nič nie je“) – body z geometrie kovania */
    try { const SP = [], v = new THREE.Vector3(), M = new THREE.Matrix4(); grp.children.forEach(me => { if (!me.isMesh || !me.userData.spid) return; const pa = me.geometry.attributes.position, n = me.isInstancedMesh ? me.count : 1, st = Math.max(1, Math.floor(pa.count / 40));
        for (let k = 0; k < n; k++) { if (me.isInstancedMesh) me.getMatrixAt(k, M); for (let j = 0; j < pa.count; j += st) { v.fromBufferAttribute(pa, j); if (me.isInstancedMesh) v.applyMatrix4(M); v.applyMatrix4(me.matrixWorld); SP.push([v.x, v.y, v.z]); } } });
      ctx.tintPts && ctx.tintPts(SP); } catch (e) { /* bez priesvitnosti */ }
    tyList().forEach((o, i) => { const cur = i === SPS.tyI, ok0 = SPS.tyI < 0 && !bad.has(o.s.key); const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: ok0 ? dotTex() : tyTex(i + 1, bad.has(o.s.key), cur), depthTest: false, transparent: true, sizeAttenuation: false})); const z = o.c.kd === 'kv' ? 180 : (o.c.zT != null ? o.c.zT + 150 : 200);
      const bx = BX.get(o.s.id); if (bx) { const C = bx.getCenter(new THREE.Vector3()); sp.position.set(C.x, C.y, bx.max.z + (ok0 ? 0.03 : 0.08)); } else sp.position.set(o.c.at[0] / 1000, o.c.at[1] / 1000, (o.c.at[2] + z) / 1000); if (ok0) { sp.userData.tyDot = 1; sp.userData.ms = grp.children.filter(me => me.isMesh && me.userData.spid === o.s.id); TYD.push(sp); } const k0 = ok0 ? 0.007 : cur ? 0.034 : 0.024;      /* menšie značky (1. 12.: „bubliny sú veľké“) */ sp.scale.set(k0, k0, 1);      /* v poriadku = malý modrý bod (vidno aj z diaľky), problém = červené číslo */ sp.renderOrder = 1000; grp.add(sp); }); }
  let HWB = '';      /* 14. 12. „rýchlosť a zasekávanie“: v statike sa spojovací materiál neprestavuje pri každej zmene zobrazenia – len keď sa zmenia spoje */
  function rebuild() { try { sync2d(); } catch (e) { console.warn('spoje z 2D', e); }
    if (SPS.ana && !SPS.mod && !SPS.tyV) { if (!SPS.anaSJ) { wsDraw(); need(); return; }      /* spoje vypnuté – spojovací materiál sa vôbec nestavia */
      const hk = (SPS.SP.list || []).length + ':' + _st.hsh(JSON.stringify(SPS.SP.list || [])); if (HWB === hk) { wsDraw(); need(); return; } HWB = hk; } else HWB = '';
    setTimeout(() => { warmMats(); warmStart(); }, 300); clear(grp); metalGlow(); pickSp = []; FOC = focIds(); wsDraw(); const Lb = L(), stack = {}, have = new Set(); HI = SPS.mod ? new Set() : lodSet();
    SPS.SP.list.forEach(s => { if (s.t && s.key) have.add(s.key); });
    if (SPS.tyV && !SPS.msel.length) { SPS.tyV = null; metalGlow(); if (ctx.clip) ctx.clip(null); if (ctx.tint) ctx.tint(false); if (ctx.xray && !SPS.mod) ctx.xray(spView() !== 'plne'); }
    const tyOk = s => !SPS.tyV || tyIn(s.t);      /* POHĽAD NA JEDEN TYP (1. 12.): ostatné spoje sa nekreslia vôbec */
    SPS.SP.list.forEach(s => { if (isoHas(s) && tyOk(s)) spAdd(s, Lb, !SPS.tyV, stack); });      /* pri kontrole typu namiesto symbolov čísla */
    if (SPS.tyV) tyLabels();
    if (spView() === 'kon' && !SPS.mod) badMarks();
    if (E) { if (SPS.msel.length > 1) E.selectMany(SPS.SP.list.filter(x => SPS.msel.includes(x.id) && x.pr)); else E.select(SPS.sel && !SPS.msel.length ? SPS.SP.list.find(x => x.id === SPS.sel) : null); } kDraw(); nodeDraw(); need(); }
  // údaj pri kurzore (malé písmo)
  const tip = document.createElement('div'); tip.className = 'vzk-sptip'; tip.style.display = 'none'; dom.parentNode.appendChild(tip);
  const showTip = (ev, html) => { if (!html || !ev) { tip.style.display = 'none'; return; } const r = rectOf(dom.parentNode); tip.innerHTML = html; tip.style.display = ''; tip.style.left = (ev.clientX - r.left + 14) + 'px'; tip.style.top = (ev.clientY - r.top + 12) + 'px'; };
  /* 18. 12. používateľ: „ak do prázdna kliknem dvakrát, prepne ma do iného rezu“ + „po kliku do prázdna ostane označená“ – v reze sa nechytá nič, čo je mimo rezu (orezané, nevidno) */
  const clipRc = rc => { if (!rc || rc._clip) return rc; rc._clip = 1; const io = rc.intersectObjects.bind(rc), ok = h => !SPS.anaEd || !SPS._clipPl || SPS._clipPl.every(q => q.distanceToPoint(h.point) >= -1e-4); rc.intersectObjects = (o, r, t) => io(o, r, t).filter(ok); const i1 = rc.intersectObject.bind(rc); rc.intersectObject = (o, r, t) => i1(o, r, t).filter(ok); return rc; };
  const ray = ev => { const r = rectOf(dom), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), cam); return clipRc(rc); };
  // NÁSTROJ POMÚRNICA (1. 12.): predĺžiť / skrátiť / rozrezať priamo v 3D
  /* po úprave pomúrnice zahodiť len výsledky miest na zmenenej pomúrnici (celé zahodenie = 5 s pri vypnutí režimu, 1. 12.); miesta spojov sa prepočítajú pri vypnutí režimu */
  let POMS = JSON.parse(JSON.stringify(POME.m || {})), POMDIRTY = false;
  const pomInval = () => { const ks = new Set([...Object.keys(POMS), ...Object.keys(POME.m)]), ch = new Set(); ks.forEach(k => { if (JSON.stringify(POMS[k] || null) !== JSON.stringify(POME.m[k] || null)) ch.add(+k); }); POMS = JSON.parse(JSON.stringify(POME.m)); if (!ch.size) return;
    const onP = key => /^ul:/.test(key) && ch.has(+key.split('|')[0].split(':')[2]); [...UFA.keys()].forEach(k => { if (onP(k)) UFA.delete(k); }); for (let j = UPL.length - 1; j >= 0; j--) if (onP(UPL[j].key)) UPL.splice(j, 1); [...UWIDE.keys()].forEach(k => { if (onP(k)) UWIDE.delete(k); }); PCC = null; POMDIRTY = true; };
  const pomContacts = () => { if (!POMDIRTY) return; POMDIRTY = false; ccClear(R); const N = contacts(R); C.splice(0, C.length, ...N); Object.keys(byKey).forEach(k => delete byKey[k]); N.forEach(c => { byKey[c.key] = c; }); };
  const POMT = pomTool({R, G: ctx.G, cam, dom, ray, need, save: () => spSave(), changed: () => { ctx.changed && ctx.changed(); }, mode: on => { if (!on) pomContacts(); grp.visible = !on; if (ctx.pomMode) ctx.pomMode(on); if (!on && ctx.xray) ctx.xray(spView() !== 'plne'); },
    rebuildPom: lenChg => { if (ctx.rebuildPom) ctx.rebuildPom(); if (lenChg !== false) try { pomInval(); } catch (e) { /* cache */ } },
    trussAt: p => trussOver(R, p)});
  if (ctx.onPost) ctx.onPost(() => POMT.post());
  /* 20. 12. používateľ: úprava vybratej pomúrnice z panela (výber pomúrnice v kreslení) */
  window.__vzPomEdit = fn => { fn(POME.m); Object.keys(POME.m).forEach(k => { const e = POME.m[k]; if (!e.a && !e.b && !(e.cuts || []).length && !e.del && !e.w && !e.n2 && !e.off && !e.dz && !e.h && !e.cls) delete POME.m[k]; }); if (ctx.rebuildPom) ctx.rebuildPom(); try { pomInval(); pomContacts(); } catch (e) { /* cache */ } spSave(); ctx.changed && ctx.changed(); need(); };
  /* ZAVETRENIE – kreslenie a úpravy v 3D (2. 12.); miesta spojov sa prepočítajú pri vypnutí režimu */
  let ZAVDIRTY = false;
  const ZAVT = zavTool({R, G, cam, dom, need, memRole: id => ctx.memRole ? ctx.memRole(id) : null, memInfo: id => ctx.memInfo ? ctx.memInfo(id) : null, memAll: () => ctx.memAll ? ctx.memAll() : [], schema: r => ctx.zavSchema && ctx.zavSchema(r), ray: ev => { const r = rectOf(dom), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), cam); return rc; },
    save: () => spSave(), changed: () => { if (ctx.changed) ctx.changed(); }, rebuild: () => { ZAVDIRTY = true; if (ctx.rebuildBr) ctx.rebuildBr(); },
    mode: on => { if (!on && ZAVDIRTY) { ZAVDIRTY = false; ccClear(R); const N = contacts(R); C.splice(0, C.length, ...N); Object.keys(byKey).forEach(k => delete byKey[k]); N.forEach(c => { byKey[c.key] = c; }); PCC = null; } grp.visible = !on; if (ctx.zavMode) ctx.zavMode(on); if (!on) ctx.xray(spView() !== 'plne'); }});
  if (ctx.onPost) ctx.onPost(() => ZAVT.post());
  // úchopové body pozdĺž plochy: stred, uzly (styčníkové dosky), miesta stretu s inými prvkami (± ich líce), konce
  function snapsAlong(el, F, k1) { const out = [], ax = AX[k1], B1 = F.B[ax]; out.push([(B1[0] + B1[1]) / 2, 'stred'], [B1[0], 'začiatok'], [B1[1], 'koniec']);
    if (el.t === 'm' && k1 === 'U') { const S = R.sol[el.k], Fr = R.byMark[S.tm];
      (S.plates || Fr && Fr.plates || []).forEach(p => { if (!p.at) return; const u = F.loc(toWorld(S, [p.at[0], p.at[1], 0]))[0]; if (u > B1[0] - 5 && u < B1[1] + 5) out.push([u, 'uzol']); });
      C.forEach(c => { if (c.k !== el.k) return; const u = F.loc(c.at)[0]; if (u < B1[0] - 5 || u > B1[1] + 5) return; out.push([u, c.kd === 'ul' ? 'os pomúrnice' : c.kd === 'zv' ? 'zavetrenie' : 'styk']); if (c.kd === 'ul') { out.push([u - c.hw, 'líce pomúrnice'], [u + c.hw, 'líce pomúrnice']); } }); }
    if (el.t === 'p' && k1 === 'U') { const us = []; C.forEach(c => { if (c.kd !== 'ul' || !c.key.endsWith(':' + el.i)) return; const u = F.loc(c.at)[0]; us.push(u); out.push([u, 'os väzníka'], [u - c.w2, 'líce väzníka'], [u + c.w2, 'líce väzníka']); });
      us.sort((a, b) => a - b).forEach((u, i) => { if (i && u - us[i - 1] > 100) out.push([(u + us[i - 1]) / 2, 'stred medzi väzníkmi']); }); }
    return out; }
  // kus pod kurzorom: plocha prvku, prichytenie, údaj
  function hoverPiece(ev) { const prk = (L().pr[SPS.P] || {}).k, anch = prk === 'kotva' || prk === 'tyc' || prk === 'hmoz', rc = ray(ev), h = rc.intersectObjects(anch ? pickEl.filter(m => m.userData.el.t === 'p') : pickEl, false)[0]; if (anch && h && h.face && h.face.normal.clone().transformDirection(h.object.matrixWorld).z < 0.7) return null; if (!h) return null; const el = h.object.userData.el, F = elFrame(R, el); if (!F) return null;
    const Pw = [h.point.x * 1000, h.point.y * 1000, h.point.z * 1000], nw = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new THREE.Vector3(0, 0, 1), nv = [nw.x, nw.y, nw.z], ln = [dot(nv, F.U), dot(nv, F.V), dot(nv, F.N)];
    const ai = [0, 1, 2].reduce((b, i) => Math.abs(ln[i]) > Math.abs(ln[b]) ? i : b, 0), fa = 'UVN'[ai], f = fa + (ln[ai] > 0 ? '+' : '-'), [k1, k2] = FACE_AX[fa], lp = F.loc(Pw), pr = L().pr[SPS.P] || {};
    // PRICHYTENIE CITLIVO (používateľ: „nie že budem pol kilometra od stredu a hneď ma to hodí na stred – presné, citlivé“): tolerancia v pixeloch obrazovky,
    // mimo bodov krok podľa priblíženia (zblízka 1 mm, zďaleka 5 mm), Alt = bez prichytenia po 1 mm
    const pxmm = E.pxmm(Pw), thr = ev.shiftKey ? 8 / pxmm : -1, step = 1, B1 = F.B[AX[k1]], B2 = F.B[AX[k2]], snap = [];
    let c1 = Math.round(lp[AX[k1]] / step) * step, c2 = Math.round(lp[AX[k2]] / step) * step, rr = 1;
    { // KROK (používateľ: „mimo – po 5 mm, v tesnote po 1 mm“): zaokrúhľuje sa vzdialenosť od najbližšieho prvku okolo, takže kóty vychádzajú okrúhle
      const e1w = norm(F.wd(axVec(k1))), e2w = norm(F.wd(axVec(k2))), Nw = norm(F.wd(axVec(f[0], f[1] === '+' ? 1 : -1))), Ar0 = E.around(Pw, [e1w, e2w], Nw, el);
      [0, 1].forEach(i => { const v = lp[AX[i ? k2 : k1]], pr2 = Ar0[i], h = [pr2[0], pr2[1]].filter(Boolean).sort((a, b) => a.d - b.d)[0]; if (!h) return; const sg = h === pr2[0] ? -1 : 1, ref = v + sg * h.d, st = h.d < 60 ? 1 : 5;
        const nv = ref - sg * Math.max(0, Math.round(h.d / st) * st); if (i) c2 = Math.round(nv * 2) / 2; else c1 = Math.round(nv * 2) / 2; }); }
    if ((pr.k === 'kotva' || pr.k === 'tyc' || pr.k === 'hmoz') && el.t === 'p' && !ev.altKey) { c2 = Math.round((B2[0] + B2[1]) / 2 * 2) / 2; snap.push('stred pomúrnice (Alt = voľne)'); }
    if (ev.shiftKey) { // SHIFT = charakteristické miesta: uzly, osi a líca prvkov (snapsAlong), stred plochy, líca prvkov okolo (lúče) a stred medzi nimi, pri tyčiach aj 4d od okraja
      const e1w = norm(F.wd(axVec(k1))), e2w = norm(F.wd(axVec(k2))), fa0 = f[0], sgn = f[1] === '+' ? 1 : -1, Nw = norm(F.wd(axVec(fa0, sgn))), Ar = E.around(Pw, [e1w, e2w], Nw, el), dd = pr.d || 0;
      const cand = [[], []]; snapsAlong(el, F, k1).forEach(([u, n]) => cand[0].push([u, n])); cand[1].push([(B2[0] + B2[1]) / 2, 'stred']);
      [0, 1].forEach(i => { const cur0 = lp[AX[i ? k2 : k1]], pr2 = Ar[i]; if (pr2[0]) cand[i].push([cur0 - pr2[0].d, 'líce: ' + pr2[0].nm]); if (pr2[1]) cand[i].push([cur0 + pr2[1].d, 'líce: ' + pr2[1].nm]); if (pr2[0] && pr2[1]) cand[i].push([cur0 + (pr2[1].d - pr2[0].d) / 2, 'stred medzi ' + pr2[0].nm + ' a ' + pr2[1].nm]);
        if (ROD_KINDS.has(pr.k) && dd) { const m = i === 0 ? 10 : 5, nm = i === 0 ? '10d od konca (EC5)' : '5d od okraja (EC5)'; if (pr2[0] && pr2[0].nm === 'okraj') cand[i].push([cur0 - pr2[0].d + m * dd, nm]); if (pr2[1] && pr2[1].nm === 'okraj') cand[i].push([cur0 + pr2[1].d - m * dd, nm]); } });
      [0, 1].forEach(i => { const v = lp[AX[i ? k2 : k1]]; let b = null; cand[i].forEach(([u, n]) => { const d = Math.abs(v - u); if (d < thr && (!b || d < b.d)) b = {u, n, d}; }); if (b) { if (i) c2 = Math.round(b.u * 2) / 2; else c1 = Math.round(b.u * 2) / 2; snap.push(b.n); } }); }
    let ec5 = null; if (ROD_KINDS.has(pr.k) && pr.d && !(pr.k === 'kotva' || pr.k === 'tyc' || pr.k === 'hmoz')) {      // STN EN 1995-1-1 tab. 8.2 (klince, skrutky d ≤ 6 ako klince): od konca a3 ≥ 10d, od okraja a4 ≥ 5d
      const d = pr.d, e1w = norm(F.wd(axVec(k1))), e2w = norm(F.wd(axVec(k2))), Nw = norm(F.wd(axVec(f[0], f[1] === '+' ? 1 : -1))), Pf = F.w(Object.assign([0, 0, 0], {[AX[k1]]: c1, [AX[k2]]: c2, [AX[f[0]]]: lp[AX[f[0]]]})), Ar = E.around(Pf, [e1w, e2w], Nw, el);
      const own = h => h && h.nm === 'okraj' ? h.d : null, endD = Math.min(...[own(Ar[0][0]), own(Ar[0][1])].filter(v => v != null), 1e9), edgeD = Math.min(...[own(Ar[1][0]), own(Ar[1][1])].filter(v => v != null), 1e9);
      ec5 = {d, endD, edgeD, a3: 10 * d, a4: 5 * d, ok: endD >= 10 * d - 0.5 && edgeD >= 5 * d - 0.5, bad: endD < 3 * d || edgeD < 2.5 * d}; }
    let rot = 0, partner = null;
    if (pr.k === 'uhol' || pr.k === 'spojka') { const P2 = plateSnap(el, F, f, lp, pr, thr); if (P2) { c1 = P2.c1; c2 = P2.c2; rot = P2.rot; rr = 1; partner = P2.el; snap.push(P2.nm); } else { if (lp[AX[k2]] - B2[0] < B2[1] - lp[AX[k2]]) { c2 = B2[0]; rr = 1; } else { c2 = B2[1]; rr = -1; } snap.push('hrana'); } }
    else if (pr.k === 'strm') { let P2 = hangerSnap(el, F, f, lp, pr);
      if (!P2) { const B = beamToHost(el, F, lp); if (B) { const P3 = hangerSnap(B.el, B.F, B.f, B.lp, pr); if (P3) { const [h1, h2] = FACE_AX[B.f[0]]; return {el: B.el, F: B.F, f: B.f, c1: P3.c1, c2: P3.c2, rr: 1, rot: P3.rot, partner: P3.el, k1: h1, k2: h2, B1: B.F.B[AX[h1]], B2: B.F.B[AX[h2]], snap: [P3.nm]}; } } }
      if (P2) { c1 = P2.c1; c2 = P2.c2; rot = P2.rot; rr = 1; partner = P2.el; snap.push(P2.nm); } }
    let bend = null; if (pr.k === 'pas') { const P2 = plateSnap(el, F, f, lp, pr, thr); if (P2) { c1 = P2.c1; c2 = P2.c2; rot = P2.rot; rr = 1; partner = P2.el; bend = P2; snap.push(P2.nm); } else { if (lp[AX[k2]] - B2[0] < B2[1] - lp[AX[k2]]) { c2 = B2[0]; rr = 1; } else { c2 = B2[1]; rr = -1; } snap.push('hrana'); } }
    return {el, F, f, c1, c2, rr, rot, partner, bend, k1, k2, B1, B2, snap, ec5}; }
  // UHOĽNÍK / SPOJKA: rameno A leží na ploche, ohyb sa prichytí na líce susedného prvku (lúče po ploche ± oboch osí, prvý kolmý zásah do 350 mm),
  // rameno B dosadne na to líce; poloha pozdĺž ohybu = myš (stred plochy, uzly, líca), uhoľník celý na ploche
  const ray2 = new THREE.Raycaster();
  function plateSnap(el, F, f, lp, pr, thr) { const fa = f[0], sg = f[1] === '+' ? 1 : -1, ia = AX[fa], [k1, k2] = FACE_AX[fa], lev = sg > 0 ? F.B[ia][1] : F.B[ia][0], w = pr.w || 55, same = o => JSON.stringify(o.userData.el) === JSON.stringify(el);
    let best = null; [[k1, 1], [k1, -1], [k2, 1], [k2, -1]].forEach(([k, d]) => { const ik = AX[k], p0 = lp.slice(); p0[ia] = lev + sg * 1.5; const O = F.w(p0), dv = [0, 0, 0]; dv[ik] = d; const Dw = norm(F.wd(dv));
      ray2.set(new THREE.Vector3(O[0] / 1000, O[1] / 1000, O[2] / 1000), new THREE.Vector3(...Dw)); ray2.far = 0.35;
      const Dv = new THREE.Vector3(...Dw), h = ray2.intersectObjects(pickEl, false).find(x => !same(x.object) && x.face && x.distance > 0.0005 && x.face.normal.clone().transformDirection(x.object.matrixWorld).dot(Dv) < -0.7); if (!h) return;
      const dist = h.distance * 1000; if (!best || dist < best.dist) best = {k, d, ik, dist, el: h.object.userData.el}; });
    if (!best) return null; const ok = best.k === k1 ? k2 : k1, io = AX[ok], Bo = F.B[io], c = lp.slice(); c[best.ik] = lp[best.ik] + best.d * best.dist;
    let v = lp[io]; const mid = (Bo[0] + Bo[1]) / 2; if (thr > 0 && Math.abs(v - mid) < thr) v = mid; else if (thr > 0 && ok === 'U') { let b2 = null; snapsAlong(el, F, 'U').forEach(([u]) => { const dd = Math.abs(v - u); if (dd < thr && (!b2 || dd < b2.dd)) b2 = {u, dd}; }); if (b2) v = b2.u; else v = Math.round(v); } else v = Math.round(v);
    if (Bo[1] - Bo[0] > w) v = Math.max(Bo[0] + w / 2, Math.min(Bo[1] - w / 2, v)); else v = mid; c[io] = v;
    const Rl = [0, 0, 0]; Rl[best.ik] = -best.d; const rot = bestRot(F, f, c, Rl, k1, k2);
    const dv = [0, 0, 0]; dv[best.ik] = best.d; const nO = [0, 0, 0]; nO[ia] = sg;
    return {c1: Math.round(c[AX[k1]] * 2) / 2, c2: Math.round(c[AX[k2]] * 2) / 2, rot, el: best.el, Pw: F.w(c), Dw: norm(F.wd(dv)), nOut: norm(F.wd(nO)), lenOn: best.d > 0 ? lp[best.ik] - F.B[best.ik][0] : F.B[best.ik][1] - lp[best.ik], nm: 'ohyb na líci: ' + elName(best.el).split(' · ').pop()}; }
  // natočenie rot (po 90°), pri ktorom smer R kusu = Rl (lokálne)
  function bestRot(F, f, c, Rl, k1, k2) { let br = 0, be = -2; [0, 90, 180, -90].forEach(r => { const q = pieceLocal(F, {f, c1: c[AX[k1]], c2: c[AX[k2]], rot: r}), e = dot(q.r, Rl); if (e > be) { be = e; br = r; } }); return br || undefined; }
  // bod (mm, svet) leží v inom prvku? (obálka prvku v jeho ráme – rýchle predvyradenie podľa Box3)
  // PRVKY V OKOLÍ (výkon 1. 12.: lúč cez všetky prúty strechy trval – načítanie sa „seklo“); guľa okolo každého prvku sa spočíta raz
  let PBS = null; const nearEls = (P, r) => { if (!PBS) PBS = pickEl.map(m => { m.geometry.computeBoundingSphere(); return m.geometry.boundingSphere; }); const v = new THREE.Vector3(P[0] / 1000, P[1] / 1000, P[2] / 1000), rr = r / 1000; return pickEl.filter((m, i) => PBS[i].center.distanceTo(v) < rr + PBS[i].radius); };
  let PBX = null; function inEl(P, skip) { if (!PBX) PBX = pickEl.map(m => new THREE.Box3().setFromObject(m)); const v = new THREE.Vector3(P[0] / 1000, P[1] / 1000, P[2] / 1000), sk = JSON.stringify(skip);
    const LST = NEARL || pickEl; for (let j = 0; j < LST.length; j++) { const i = NEARL ? pickEl.indexOf(LST[j]) : j; if (!PBX[i].containsPoint(v)) continue; const el = pickEl[i].userData.el; if (JSON.stringify(el) === sk) continue; const Fe = elFrame(R, el); if (!Fe) continue; const l = Fe.loc(P);
      if (l.every((x, j) => x >= Fe.B[j][0] - 0.5 && x <= Fe.B[j][1] + 0.5)) return el; } return null; }
  // ukázal na nosník → nájdi líce hostiteľa pri jeho konci (lúč osou nosníka z jeho stredu, prvý kolmý zásah do 600 mm)
  function beamToHost(el, F, lp) { const c = [lp[0], (F.B[1][0] + F.B[1][1]) / 2, (F.B[2][0] + F.B[2][1]) / 2], O = F.w(c); let best = null;
    [1, -1].forEach(d => { const Dw = norm(F.wd([d, 0, 0])), Dv = new THREE.Vector3(...Dw); ray2.set(new THREE.Vector3(O[0] / 1000, O[1] / 1000, O[2] / 1000), Dv); ray2.far = 0.6;
      ray2.intersectObjects(pickEl, false).forEach(h => { if (best && h.distance >= best.d) return; const e2 = h.object.userData.el; if (JSON.stringify(e2) === JSON.stringify(el) || !h.face) return; const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); if (n.dot(Dv) > -0.7) return; best = {d: h.distance, h, e2, n}; }); });
    if (!best) return null; const F2 = elFrame(R, best.e2); if (!F2) return null; const nv = [best.n.x, best.n.y, best.n.z], ln = [dot(nv, F2.U), dot(nv, F2.V), dot(nv, F2.N)], ai = [0, 1, 2].reduce((b, i) => Math.abs(ln[i]) > Math.abs(ln[b]) ? i : b, 0);
    const P = [best.h.point.x * 1000, best.h.point.y * 1000, best.h.point.z * 1000]; return {el: best.e2, F: F2, f: 'UVN'[ai] + (ln[ai] > 0 ? '+' : '-'), lp: F2.loc(P)}; }
  // STRMEŇ: plocha = líce hostiteľa; nájde prvok, ktorý do plochy naráža (lúče von z plochy okolo myši) → stred strmeňa na jeho osi, dno na jeho spodku
  function hangerSnap(el, F, f, lp, pr) { const fa = f[0], sg = f[1] === '+' ? 1 : -1, ia = AX[fa], [k1, k2] = FACE_AX[fa], lev = sg > 0 ? F.B[ia][1] : F.B[ia][0], nOut = [0, 0, 0]; nOut[ia] = sg; const Nw = norm(F.wd(nOut));
    const hitAt = (u, v) => { const p0 = [0, 0, 0]; p0[AX[k1]] = u; p0[AX[k2]] = v; p0[ia] = lev + sg * 4; const e = inEl(F.w(p0), el), Fe = e && elFrame(R, e); return Fe && Math.abs(dot(Fe.U, Nw)) > 0.6 ? e : null; };
    let u0 = lp[AX[k1]], v0 = lp[AX[k2]], e0 = hitAt(u0, v0); if (!e0) { for (let r = 10; r <= 200 && !e0; r += 10) for (const [du, dv] of [[r, 0], [-r, 0], [0, r], [0, -r], [r, r], [-r, r], [r, -r], [-r, -r]]) { const e = hitAt(u0 + du, v0 + dv); if (e) { e0 = e; u0 += du; v0 += dv; break; } } } if (!e0) return null; const key = JSON.stringify(e0), isE = (u, v) => { const e = hitAt(u, v); return e && JSON.stringify(e) === key; };
    const span = (fx) => { let a = 0, b = 0; while (a > -400 && fx(a - 4)) a -= 4; while (b < 400 && fx(b + 4)) b += 4; return [a, b]; };
    const [ua, ub] = span(d => isE(u0 + d, v0)), [va, vb] = span(d => isE(u0, v0 + d)); const cu = u0 + (ua + ub) / 2, wU = ub - ua, wV = vb - va;
    // dno strmeňa = spodok prvku (os N, alebo kratší rozmer), šírka = druhý rozmer
    const vert = k2 === 'N' || (k1 !== 'N' && wV >= wU); const c = [0, 0, 0]; if (vert) { c[AX[k1]] = cu; c[AX[k2]] = v0 + va; } else { c[AX[k2]] = v0 + (va + vb) / 2; c[AX[k1]] = u0 + ua; }
    const Rl = [0, 0, 0]; Rl[AX[vert ? k2 : k1]] = 1; const rot = bestRot(F, f, c, Rl, k1, k2);
    return {c1: Math.round(c[AX[k1]] * 10) / 10, c2: Math.round(c[AX[k2]] * 10) / 10, rot, el: e0, nm: `strmeň na ${elName(e0).split(' · ').pop()} (${Math.round(vert ? wU : wV)} mm)`}; }
  
  function showGhost(o) { clear(ghost); if (!o || !o.s) { need(); return; } const s = o.s, gs = pieceGeos(R, s, L(), true); if (!gs) return;
    const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6}); gs.forEach(x => ghost.add(new THREE.Mesh(x.g, m)));
    const F = o.F, q = pieceLocal(F, s), P0 = F.w(q.p), e1 = norm(F.wd(q.e1)), e2 = norm(F.wd(q.e2)), A1 = o.B1, ln = 60;
    // tenký kríž na ploche + čiara po celej ploche v smere osi (vidno polohu voči koncom)
    const pts = [add(P0, mul(e2, -ln)), add(P0, mul(e2, ln)), F.w(Object.assign([...q.p], {[AX[q.k1]]: A1[0]})), F.w(Object.assign([...q.p], {[AX[q.k1]]: A1[1]}))].map(p => new THREE.Vector3(p[0] / 1000, p[1] / 1000, p[2] / 1000));
    void e1; ghost.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({color: 0xB8475E, depthTest: false, transparent: true, opacity: 0.7}))); need(); }
  function hoverType(ev) { const ty = L().ty[SPS.T]; const rc = ray(ev), h = rc.intersectObjects(pickEl, false)[0]; if (!h) return null; const P = [h.point.x * 1000, h.point.y * 1000, h.point.z * 1000]; let best = null; const H = SPS.Thalf;
    C.forEach(c => { if (ty && ty.kd !== '*' && ty.kd !== c.kd) return;
      if (ty && ty.it && c.kd === 'vv' && tyLevels(ty, L(), c.kd)) {      // dvojúrovňový detail: spodná a horná časť sú samostatné ciele; po prvej časti len druhá úroveň toho istého námetku
        ['d', 'h'].forEach(lv => { if (lv === 'h' && c.zT == null) return; if (H && (lv === H.lv || c.k !== H.k)) return; const ref = typeCenter(tyHalf(ty, L(), c.kd, lv), c, L()), d = Math.hypot(...sub(P, ref)) - (H && c.key === H.key ? 150 : 0); if (d < 700 && (!best || d < best.d)) best = {c, d, lv}; }); return; }
      if (H) return; const ref = ty && ty.it ? typeCenter(ty, c, L()) : add(c.at, mul(c.Z, (c.hB || 100) / 2)), d = Math.hypot(...sub(P, ref)); if (d < 700 && (!best || d < best.d)) best = {c, d}; });
    if (!best) return null; if (!best.lv) return best.c; const o = Object.create(best.c); o._lv = best.lv; return o; }
  // TYP (DETAIL) VOĽNE: detail ide za myšou v rovine miesta spoja (na pomúrnici vodorovne, pri väzníku na väzníku po líci hostiteľa, pri zavetrení po páse),
  // kóty k prvkom okolo; SHIFT = presné miesto spoja, líca prvkov okolo a stred medzi nimi (+ stred pomúrnice)
  function typePlane(c) { const Z = [0, 0, 1]; if (c.kd === 'vv') return {axes: [c.Y, Z], N: mul(c.X, -1), ix: [1, 2]}; if (c.kd === 'zv') return {axes: [c.X, Z], N: c.Y, ix: [0, 2]}; return {axes: [c.X, c.Y], N: Z, ix: [0, 1]}; }
  function typeRef(s) { const c = byKey[s.key], ty = L().ty[s.t]; if (!c || !ty) return null; const T = typePlane(c); return Object.assign({P: typeCenter(ty, cOf(s, c), L())}, T); }
  function typeDp(ev, c) { const ty = L().ty[SPS.T]; if (!ty) return null; const T = typePlane(c), ce = typeCenter(ty, c, L()), ry = ray(ev).ray, pl = new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(...T.N), new THREE.Vector3(ce[0] / 1000, ce[1] / 1000, ce[2] / 1000)), hit = new THREE.Vector3();
    if (!ry.intersectPlane(pl, hit)) return null; const P = [hit.x * 1000, hit.y * 1000, hit.z * 1000], rel = sub(P, ce); let u = [dot(rel, T.axes[0]), dot(rel, T.axes[1])]; const sn = [];
    if (Math.hypot(u[0], u[1]) > 900) return null;
    { const Ar0 = E.around(P, T.axes, T.N, null), pm = E.pxmm(P); u = u.map((v, i) => { const pr2 = Ar0[i], h = [pr2[0], pr2[1]].filter(Boolean).sort((a, b) => a.d - b.d)[0]; if (!h) return Math.round(v / 5) * 5; const sg = h === pr2[0] ? -1 : 1, ref = v + sg * h.d, st = h.d < 60 ? 1 : 5; return Math.round((ref - sg * Math.round(h.d / st) * st) * 2) / 2; }); }
    if (ev.shiftKey) { const tol = 8 / E.pxmm(P), Ar = E.around(P, T.axes, T.N, null);
      [0, 1].forEach(i => { const v = dot(rel, T.axes[i]), cand = [[0, 'presne miesto spoja']]; if (c.kd === 'ul' && i === 0) cand.push([-dot(sub(ce, c.at), c.X), 'stred pomúrnice']); const pr2 = Ar[i];
        if (pr2[0]) cand.push([v - pr2[0].d, 'líce: ' + pr2[0].nm]); if (pr2[1]) cand.push([v + pr2[1].d, 'líce: ' + pr2[1].nm]); if (pr2[0] && pr2[1]) cand.push([v + (pr2[1].d - pr2[0].d) / 2, 'stred medzi ' + pr2[0].nm + ' a ' + pr2[1].nm]);
        let b = null; cand.forEach(([x, n]) => { const d = Math.abs(v - x); if (d < tol && (!b || d < b.d)) b = {x, n, d}; }); if (b) { u[i] = Math.round(b.x * 2) / 2; sn.push(b.n); } }); }
    const Pf = add(ce, add(mul(T.axes[0], u[0]), mul(T.axes[1], u[1]))); E.clearAll(); E.aroundDims(Pf, T.axes, T.N, E.around(Pf, T.axes, T.N, null), false); E.infoAdd(`<b>${esc(SPS.T)}</b> · ${esc(c.kd === 'ul' ? c.tm + ' na pomúrnici' : c.kd === 'vv' ? c.tm + ' na ' + c.host : 'zavetrenie · ' + c.tm)}`); if (sn.length) E.infoAdd('<span class="sn">' + esc(sn.join(', ')) + '</span>');
    const dp = [0, 0, 0]; dp[T.ix[0]] += u[0]; dp[T.ix[1]] += u[1]; return Math.abs(u[0]) < 0.05 && Math.abs(u[1]) < 0.05 ? null : dp.map(v => Math.round(v * 10) / 10); }
  function showType(c, all) { clear(hov); clear(ghost); if (!c) { need(); return; } const ty = L().ty[SPS.T]; const list = all ? C.filter(o => sameKey(o) === sameKey(c)) : [c];
    const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6});
    list.slice(0, 60).forEach(o => typeShapesFit(c._lv && !all ? tyHalf(ty, L(), c.kd, c._lv) : ty, cOf(cur && cur.dp ? {dp: cur.dp} : null, o) || o, L(), true).forEach(x => ghost.add(new THREE.Mesh(x.g, m)))); need(); }
  let cur = null;
  function move(ev) {
    if (SPS.ana && SPS.anaEd && SPS.anaTool === 'nm' && !SPS.mod) { try { _st.nmHover(ev); } catch (e) { console.warn('nový prút', e); } return; }
    if (SPS.ana && SPS.anaEd && SPS.anaV === 'vyk' && !SPS.anaTool && !SPS.mod && !_st.UD) { if (!_st.UC && dom.parentElement) _st.UC = uchopy(dom.parentElement, {down: _st.ucDown, move: _st.ucMove, up: _st.ucUp, cancel: _st.ucCancel, type: _st.ucType, sticky: () => { if (ctx.ctl) ctx.ctl.enabled = true; }}); const x = _st.vykPick(ev); SPS._hovMi = x && !(SPS.anaMem && SPS.anaMem.mi === x.mi) ? x.mi : null; _st.hlUpd(); dom.style.cursor = x ? 'pointer' : ''; return; }
    if (!SPS.on) return; if (POMT && POMT.move(ev)) return; if (ZAVT && ZAVT.move(ev)) return;
    if (SPS.P) { cur = hoverPiece(ev); if (cur) cur.s = E.hover(cur, SPS.P, ev.altKey); else E.hover(null); showGhost(cur); showTip(null, ''); dom.style.cursor = cur ? 'none' : 'crosshair'; return; }
    if (SPS.T) { const c = hoverType(ev); cur = c ? Object.assign(Object.create(c), {dp: c.kd === 'ul' || ev.altKey ? typeDp(ev, c) : null}) : null; if (!c) E.clear(); showType(c, ev.ctrlKey || ev.metaKey); if (!cur || !cur.dp && !ev.shiftKey) showTip(ev, c ? `<b>${esc(SPS.T)}</b> · ${esc(c.kd === 'ul' ? c.tm + ' na pomúrnici' : c.kd === 'vv' ? c.tm + ' na ' + c.host : 'zavetrenie · ' + c.tm)}${c._lv ? ' · <b>' + (c._lv === 'h' ? 'horná časť (horný pás)' : 'spodná časť (spodný pás)') + '</b>' + (SPS.Thalf ? ' – 2. klik' : ' – 1. klik, potom druhá časť') : ''}${ev.ctrlKey || ev.metaKey ? ' · všetky rovnaké (' + C.filter(o => sameKey(o) === sameKey(c)).length + ')' : ''}` : ''); dom.style.cursor = c ? 'copy' : 'crosshair'; return; }
    showTip(ev, ''); }
  function leave() { showTip(null, ''); if (SPS.P || SPS.T) clear(ghost); clear(hov); if (E && SPS.P) E.hover(null); need(); }      // náhľad štandardov (oranžový) pri pohybe ostáva
  // rovnaký detail na susednom mieste toho istého väzníka (roh dvoch pomúrnic – dve miesta tesne pri sebe) sa nekladie dvakrát (25WW22: prekryté uhoľníky)
  function dupNear(t, key) { const c = byKey[key]; if (!c) return false; return SPS.SP.list.some(s => s.t === t && s.key !== key && byKey[s.key] && byKey[s.key].k === c.k && byKey[s.key].kd === c.kd && Math.hypot(...sub(byKey[s.key].at, c.at)) < 250); }
  function placeType(c, all) {
    if (c._lv && !all) { const H = SPS.Thalf, other = c._lv === 'h' ? 'd' : 'h';
      if (H && H.key === c.key) { SPS.SP.list = SPS.SP.list.filter(x => x.id !== H.id); SPS.SP.list.push({id: uid(), t: SPS.T, key: c.key}); SPS.Thalf = null; spStatus(SPS.T + ' – položené hore aj dole'); }
      else { const id = uid(); SPS.SP.list.push({id, t: SPS.T, key: c.key, lv: c._lv}); if (H) { SPS.Thalf = null; spStatus(SPS.T + ' – druhá časť položená'); } else { SPS.Thalf = {lv: c._lv, key: c.key, k: c.k, id}; spStatus(`${SPS.T}: ${c._lv === 'h' ? 'horná' : 'spodná'} časť položená – teraz klikni ${other === 'h' ? 'hore (horný pás)' : 'dole (spodný pás)'} · Esc = nechať len túto časť`); } }
      E.clear(); spSave(); rebuild(); ctx.changed && ctx.changed(); return; }
    const list = all ? C.filter(o => sameKey(o) === sameKey(c)) : [c];
    const dp = cur && cur.dp; list.forEach(o => { if (!dp && (SPS.SP.list.some(s => s.key === o.key && s.t === SPS.T) || dupNear(SPS.T, o.key))) return; SPS.SP.list.push(Object.assign({id: uid(), t: SPS.T, key: o.key}, dp ? {dp} : {})); }); E.clear(); spSave(); rebuild(); ctx.changed && ctx.changed(); }
  function click(ev, rc) { rc = clipRc(rc); if (SPS.ana && !SPS.anaEd && !SPS.mod && !SPS.anaZoff && SPS._zpMesh && SPS._zpMesh.length) { const h = rc.intersectObjects(SPS._zpMesh, false)[0]; const id = h ? h.object.userData.zp : null; if (id || SPS.anaZP) { SPS.anaZP = id && id !== SPS.anaZP ? id : (id ? null : null); rebuild(); ctx.changed && ctx.changed(); if (id) return true; } }      /* 15. 12.: klik na zaťažovací panel = vlastnosti vľavo, znova klik / klik mimo = zrušiť */
    if (SPS._ext && SPS.ana && SPS.anaEd) { _st.extClick(ev); return true; }
    if (SPS.ana && SPS.anaEd && SPS.anaTool && !SPS.mod) return _st.zatClick(rc); if (SPS.ana && SPS.anaEd && !SPS.mod) { const np = SPS.anaV === 'vyk' ? null : _st.nodePick(rc);      /* 17. 12. používateľ: vo Výkrese sa uzly zatiaľ nedajú chytať */ if (np) { SPS.anaNd = {k: np.k, i: np.i}; SPS.anaMem = null; SPS.anaLd = null; SPS.anaPT = 'info'; rebuild(); ctx.changed && ctx.changed(); return true; } SPS.anaNd = null; const id = _st.zatPick(rc); SPS.anaLd = id || null; if (id) SPS.anaPT = 'info';      /* v úprave sa výber prvku nemení – klik na zaťaženie ho vyberie, inak klik na prút upravovaného prvku = vlastnosti prúta vľavo */
      if (SPS.anaV === 'vyk' && R.sol[SPS.anaEd.k]) { const x = _st.vykPick(ev);      /* 17. 12. používateľ: „kliknem do diagonály a chytí sa spodný pás“ – vo Výkrese sa vyberá rezivo pod myšou (výplň má prednosť pred pásom) */
        if (x || !id) { SPS.anaLd = null; SPS.anaMem = x ? {k: SPS.anaEd.k, mi: x.mi} : null; if (!x) { const D0 = window.__vzk && window.__vzk.drw; try { if (D0 && D0.clearSel) D0.clearSel(); } catch (er) { /* nič */ } }      /* 18. 12. používateľ: „ak kliknem vedľa prvku, má sa označenie zrušiť“ – aj modrý obrys z výberu */ if (x) SPS.anaPT = 'info'; SPS._hovMi = null; if (_st.UC) _st.UC.hl(null); rebuild(); ctx.changed && ctx.changed(); return true; } }
      const mp = _st.memPick(rc); if (mp && (!id || mp.d < Math.max(0.015, SPS._mpT * 0.35))) { SPS.anaLd = null; SPS.anaMem = {k: mp.k, mi: mp.mi}; SPS.anaPT = 'info'; } else if (!id) SPS.anaMem = null;
      rebuild(); ctx.changed && ctx.changed(); return true; } if (SPS.ro) return false;      /* prehliadač – bez úprav */ if (POMT && POMT.click(ev)) return true; if (ZAVT && ZAVT.click(ev)) return true;
    if (SPS.on && SPS.P) { const o = hoverPiece(ev); if (o && o.ec5 && o.ec5.bad && !ev.altKey) { spStatus(`Tu sa nedá: od ${o.ec5.endD < 3 * o.ec5.d ? 'konca ' + Math.round(o.ec5.endD) + ' mm (min. ' + o.ec5.a3 + ')' : 'okraja ' + Math.round(o.ec5.edgeD) + ' mm (min. ' + o.ec5.a4 + ')'} – Alt + klik = položiť aj tak`, true); return true; } if (o) { const h = E.hover(o, SPS.P, ev.altKey) || {pr: SPS.P}, pr = L().pr[h.pr] || {}, s = {id: uid(), pr: h.pr, el: o.el, f: o.f, c1: o.c1, c2: o.c2}; if (o.rr !== 1) s.rr = o.rr; if (o.rot) s.rot = o.rot; if (h.nd) s.nd = h.nd;
      if (pr.k === 'pas' && o.bend) { const Lt = pr.l || 300, L1 = Math.round(Math.max(40, Math.min(Lt - 40, Math.min(o.bend.lenOn || 150, 150)))); s.len = L1; s.nd = o.bend.el; const F2 = elFrame(R, o.bend.el);
        if (F2) { const nv = mul(o.bend.Dw, -1), ln = [dot(nv, F2.U), dot(nv, F2.V), dot(nv, F2.N)], ai = [0, 1, 2].reduce((b, i) => Math.abs(ln[i]) > Math.abs(ln[b]) ? i : b, 0), f2 = 'UVN'[ai] + (ln[ai] > 0 ? '+' : '-'), [h1, h2] = FACE_AX[f2[0]], c = F2.loc(o.bend.Pw), Rl = [dot(o.bend.nOut, F2.U), dot(o.bend.nOut, F2.V), dot(o.bend.nOut, F2.N)];
          const sub = {id: uid(), pr: h.pr, el: o.bend.el, f: f2, c1: Math.round(c[AX[h1]] * 10) / 10, c2: Math.round(c[AX[h2]] * 10) / 10, len: Lt - L1, sub: 1, nd: o.el, of: s.id}; const r2 = bestRot(F2, f2, c, Rl, h1, h2); if (r2) sub.rot = r2; SPS.SP.list.push(sub); } } if (!(ev.ctrlKey || ev.metaKey)) { SPS.P = null; dom.style.cursor = ''; E.hover(null); clear(ghost); toolView(); }
      // uhoľník oproti inému uhoľníku na tom istom mieste a tenké rezivo (klince by sa stretli) → odsadiť o 10 mm
      if (pr.k === 'uhol' || pr.k === 'spojka') { const opp = o.f[0] + (o.f[1] === '+' ? '-' : '+'), F = o.F, th = F.B[AX[o.f[0]]][1] - F.B[AX[o.f[0]]][0];
        if (th < 2 * 40 && SPS.SP.list.some(x => x.pr && JSON.stringify(x.el) === JSON.stringify(o.el) && x.f === opp && Math.abs(x.c1 - s.c1) < 12)) s.c1 += 10; }
      SPS.SP.list.push(s); SPS.sel = s.id; SPS.msel = []; spSave(); rebuild(); ctx.changed && ctx.changed(); } return true; }
    if (SPS.on && SPS.T) { const c = hoverType(ev); if (c) { cur = Object.assign(Object.create(c), {dp: c.kd === 'ul' || ev.altKey ? typeDp(ev, c) : null}); placeType(c, ev.ctrlKey || ev.metaKey); } return true; }
    const h = rc.intersectObjects(SPS._top ? [] : pickSp, false)[0];
    if (h) { const id = h.object.userData.spid, s = SPS.SP.list.find(x => x.id === id);
      if (s && s.t && !SPS.mod && !ev.shiftKey && SPS.node !== s.key) { SPS.node = s.key; SPS.sel = null; SPS.msel = []; SPS.on = true; rebuild(); ctx.changed && ctx.changed(); return true; }
      if (ev.shiftKey && s) { const L2 = new Set(SPS.msel); if (SPS.sel) L2.add(SPS.sel); L2.has(id) ? L2.delete(id) : L2.add(id); SPS.msel = [...L2]; SPS.sel = null; }
      else { SPS.sel = id; SPS.msel = []; }
      SPS.on = true; rebuild(); ctx.changed && ctx.changed(); return true; }
    // výber drevených prvkov, ktoré sa spájajú (klik = jeden, Shift + klik = pridať / odobrať) → Modelár spoja
    if (SPS.on && !SPS.mod && !ev.shiftKey) { const hw = SPS._lyLocked && SPS._lyLocked('Väzníky') ? null : rc.intersectObjects(pickEl, false)[0]; if (hw) { const el = hw.object.userData.el, same = SPS.elSel && JSON.stringify(SPS.elSel) === JSON.stringify(el); SPS.elSel = same ? null : el; SPS.elPick = el.t === 'm' ? (/Horn/.test(((R.sol[el.k] || {}).members || [])[el.mi] && R.sol[el.k].members[el.mi].kind || '') ? 'h' : /Doln/.test(((R.sol[el.k] || {}).members || [])[el.mi] && R.sol[el.k].members[el.mi].kind || '') ? 'd' : '') : ''; SPS.node = null; SPS.sel = null; SPS.msel = []; SPS.wsel = []; rebuild(); ctx.changed && ctx.changed(); return true; } }
    if (SPS.on && !SPS.mod) { const hw = SPS._lyLocked && SPS._lyLocked('Väzníky') ? null : rc.intersectObjects(pickEl, false)[0]; if (hw) { const el = hw.object.userData.el, W0 = SPS.wsel || [], i = W0.findIndex(e => JSON.stringify(e) === JSON.stringify(el));
        SPS.wsel = ev.shiftKey ? (i >= 0 ? W0.filter((e, j) => j !== i) : W0.concat([el])) : (i >= 0 && W0.length === 1 ? [] : [el]); SPS.sel = null; SPS.msel = []; rebuild(); ctx.changed && ctx.changed(); return true; } }
    // klik mimo = zrušiť každý výber (kus, viac kusov, drevo, prvok, uzol) – používateľ: „ak kliknem mimo, neodznačia sa“
    if (SPS.sel || SPS.msel.length || SPS.elSel || SPS.node || SPS.hlKeys || (SPS.wsel || []).length && !SPS.mod) { SPS.sel = null; SPS.msel = []; SPS.elSel = null; SPS.node = null; SPS.hlKeys = null; SPS.hlKey = null; previewType(null, ''); if (!SPS.mod) SPS.wsel = []; rebuild(); ctx.changed && ctx.changed(); return !!SPS.on; } return !!SPS.on; }
  function key(ev) { if (POMT && POMT.key(ev)) return true; if (ZAVT && ZAVT.key(ev)) return true;
    /* Tab = prepínanie 3D / Pôdorys (vaznik.js) – prepínanie viditeľnosti tabom zrušené 3. 12. */
    if (ev.key === 'Escape' && SPS._ext) { SPS._ext = null; spStatus('Predĺženie zrušené.'); if (_st.UC) _st.UC.snap(null, '', ''); return true; }
    if (/^[gG]$/.test(ev.key) && !ev.ctrlKey && !ev.metaKey && !ev.altKey && SPS.ana && SPS.anaEd && SPS.anaV === 'vyk' && !SPS.mod && !_st.UD && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) { const M = SPS.anaMem; if (!M || M.k !== SPS.anaEd.k) { spStatus('Predĺžiť: najprv klikni na rezivo, ktoré chceš predĺžiť.', true); return true; } SPS._ext = {mi: M.mi}; spStatus('Predĺžiť: klikni na hranu (stena, pomúrnica, iné rezivo, strešná rovina), po ktorú sa má rezivo predĺžiť · Esc zruší.'); return true; }
    if (ev.key === 'Escape' && SPS.ana && SPS.anaEd && !SPS.mod && !_st.UD && !SPS.anaTool) { const D0 = window.__vzk && window.__vzk.drw, had = !!(SPS.anaMem || SPS.anaLd || SPS.anaNd); SPS.anaMem = null; SPS.anaLd = null; SPS.anaNd = null; let c2 = false; try { c2 = !!(D0 && D0.clearSel && D0.clearSel()); } catch (er) { /* nič */ } if (had || c2) { rebuild(); ctx.changed && ctx.changed(); return true; } }      /* 18. 12.: Esc v reze zruší výber prúta aj modrý obrys */
    if (ev.key === 'Delete' && SPS.ana && SPS.anaEd && !SPS.mod && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) { if (_st.anaDelSel()) return true; }
    if (ev.key === 'Escape' && SPS.ana && SPS.anaEd && !SPS.mod) { if (SPS._ucClr) SPS._ucClr(); if (SPS._nmA) SPS._nmA = null; else if (SPS.anaTool) SPS.anaTool = null; else if (SPS.anaMem) { SPS.anaMem = null; SPS._hovMi = null; }      /* 18. 12.: Esc v reze zruší výber prútu (rez ostane) */ else return true;      /* 15. 12. používateľ: z úpravy sa nesmie vyjsť Esc – len tlačidlom Ukončiť */ rebuild(); ctx.changed && ctx.changed(); return true; }
    if (ev.key === 'Escape' && SPS.Thalf) { SPS.Thalf = null; spStatus('Ostala len jedna časť detailu (polovica sa počíta vo výpise ako ½).'); return true; }
    if (!SPS.ro && (ev.ctrlKey || ev.metaKey) && (ev.key === 'z' || ev.key === 'Z' || ev.key === 'y' || ev.key === 'Y')) { const ok = (ev.key === 'y' || ev.key === 'Y' || ev.shiftKey) ? spRedo() : spUndo(); if (ok) { rebuild(); ctx.changed && ctx.changed(); } return true; }
    if (ev.key === 'Escape' && SPS.elSel && !SPS.node && !SPS.P && !SPS.T && !SPS.sel) { SPS.elSel = null; SPS.wsel = []; rebuild(); ctx.changed && ctx.changed(); return true; }
    if (ev.key === 'Escape' && SPS.node && !SPS.P && !SPS.T && !SPS.sel) { SPS.node = null; clear(ghost); rebuild(); ctx.changed && ctx.changed(); return true; }
    if (ev.key === 'Escape' && !SPS.mod && (SPS.wsel || []).length && !SPS.P && !SPS.T) { SPS.wsel = []; rebuild(); ctx.changed && ctx.changed(); return true; }
    if (ev.key === 'Escape' && SPS.mod && !SPS.P && !SPS.T && !SPS.sel && !SPS.msel.length) { ctx.closeMod && ctx.closeMod(); return true; }
    if (ev.key === 'Escape') { if (SPS.P || SPS.T) { SPS.P = SPS.T = null; leave(); E.clear(); dom.style.cursor = ''; toolView(); ctx.changed && ctx.changed(); return true; } if (SPS.sel || SPS.msel.length) { SPS.sel = null; SPS.msel = []; rebuild(); ctx.changed && ctx.changed(); return true; } return false; }
    if (!SPS.ro && (ev.key === 'Delete' || ev.key === 'Backspace') && (SPS.sel || SPS.msel.length)) { const del = new Set([SPS.sel, ...SPS.msel]); SPS.SP.list = SPS.SP.list.filter(x => !del.has(x.id) && !del.has(x.of)); SPS.sel = null; SPS.msel = []; spSave(); rebuild(); ctx.changed && ctx.changed(); return true; }
    if (SPS.msel.length > 1 && /^Arrow/.test(ev.key)) { const st = ev.shiftKey ? 10 : 1; SPS.SP.list.filter(x => SPS.msel.includes(x.id) && x.pr).forEach(x => { if (ev.key === 'ArrowLeft') x.c1 -= st; if (ev.key === 'ArrowRight') x.c1 += st; if (ev.key === 'ArrowUp') x.c2 += st; if (ev.key === 'ArrowDown') x.c2 -= st; }); spSave(); rebuild(); ctx.changed && ctx.changed(); return true; }
    const s = SPS.sel && SPS.SP.list.find(x => x.id === SPS.sel); if (!s) return false;
    if (s.pr && /^Arrow/.test(ev.key)) { const st = ev.shiftKey ? 10 : 1; if (ev.key === 'ArrowLeft') s.c1 -= st; if (ev.key === 'ArrowRight') s.c1 += st; if (ev.key === 'ArrowUp') s.c2 += st; if (ev.key === 'ArrowDown') s.c2 -= st; spSave(); rebuild(); ctx.changed && ctx.changed(); return true; }
    return false; }
  // svet (P, D, R) → kus na ploche prvku (hľadá plochu pod bodom proti osi D)
  function toElemPiece(P, D, Rr, extra) { const o = new THREE.Vector3((P[0] - D[0] * 4) / 1000, (P[1] - D[1] * 4) / 1000, (P[2] - D[2] * 4) / 1000), rc = new THREE.Raycaster(o, new THREE.Vector3(...D).normalize(), 0, 0.03);
    const h = rc.intersectObjects(pickEl, false)[0]; if (!h) return null; const el = h.object.userData.el, F = elFrame(R, el); if (!F) return null;
    const nw = h.face.normal.clone().transformDirection(h.object.matrixWorld), ln = [dot([nw.x, nw.y, nw.z], F.U), dot([nw.x, nw.y, nw.z], F.V), dot([nw.x, nw.y, nw.z], F.N)];
    const ai = [0, 1, 2].reduce((b, i) => Math.abs(ln[i]) > Math.abs(ln[b]) ? i : b, 0), fa = 'UVN'[ai], f = fa + (ln[ai] > 0 ? '+' : '-'), [k1, k2] = FACE_AX[fa], lp = F.loc(P);
    const s = Object.assign({id: uid(), el, f, c1: Math.round(lp[AX[k1]] * 10) / 10, c2: Math.round(lp[AX[k2]] * 10) / 10}, extra);
    // sklon a natočenie: nájsť uhly, pri ktorých sa os a smer kusu zhodujú
    const Dl = [dot(D, F.U), dot(D, F.V), dot(D, F.N)], Rl = [dot(Rr, F.U), dot(Rr, F.V), dot(Rr, F.N)]; let bestE = Infinity, bestA = [0, 0];
    for (let a1 = -85; a1 <= 85; a1 += 5) for (let a2 = -85; a2 <= 85; a2 += 5) { const q = pieceLocal(F, Object.assign({}, s, {a1, a2})), e = Math.hypot(...sub(q.d, Dl)); if (e < bestE) { bestE = e; bestA = [a1, a2]; } }
    for (let st = 2.5; st >= 0.1; st /= 2) { let imp = true; while (imp) { imp = false; for (const [x, y] of [[st, 0], [-st, 0], [0, st], [0, -st]]) { const t = [bestA[0] + x, bestA[1] + y], q = pieceLocal(F, Object.assign({}, s, {a1: t[0], a2: t[1]})), e = Math.hypot(...sub(q.d, Dl)); if (e < bestE - 1e-9) { bestE = e; bestA = t; imp = true; } } } }
    if (Math.abs(bestA[0]) > 0.05) s.a1 = Math.round(bestA[0] * 10) / 10; if (Math.abs(bestA[1]) > 0.05) s.a2 = Math.round(bestA[1] * 10) / 10;
    const q0 = pieceLocal(F, s), cr = cross(q0.r, Rl), ang = Math.atan2(dot(cr, q0.d), dot(q0.r, Rl)) * 180 / Math.PI; if (Math.abs(ang) > 0.5) s.rot = Math.round(ang * 10) / 10;
    return s; }
  // typ → kusy (na úpravu v 3D)
  function explode(id) { const s = SPS.SP.list.find(x => x.id === id), Lb = L(), ty = s && Lb.ty[s.t], c = s && cOf(s, byKey[s.key]); if (!ty || !c) return 0; const out = [];
    typePc(ty, Lb, c.kd).forEach(q => { let {P, D, R: Rr} = pcResolve(q, c); if (q.zvb && c.kd === 'zv') P = sub(P, mul(c.Y, c.hB || 30)); const extra = {pr: q.pr, g: {t: s.t, key: s.key}}; if (q.acc) extra.acc = q.acc; if (q.kl != null) extra.kl = q.kl; if (q.len) extra.len = q.len; if (q.sub) extra.sub = 1;
      const e = toElemPiece(P, D, Rr, extra); if (e) out.push(e); });
    if (!out.length) return 0; SPS.SP.list = SPS.SP.list.filter(x => x !== s).concat(out); SPS.sel = null; SPS.msel = out.map(x => x.id); spSave(); rebuild(); return out.length; }
  // vybraté kusy → typ spoja (poloha v ráme najbližšieho miesta spoja)
  function asType(ids) { const Lb = L(), P = SPS.SP.list.filter(x => ids.includes(x.id) && x.pr).flatMap(rowsOf), Wp = P.map(s => ({s, w: pieceWorld(R, s)})).filter(o => o.w); if (!Wp.length) return null;
    const cen = mul(Wp.reduce((a, o) => add(a, o.w.P), [0, 0, 0]), 1 / Wp.length); let best = null; C.forEach(c => { const d = Math.hypot(...sub(cen, c.at)); if (!best || d < best.d) best = {c, d}; }); if (!best || best.d > 900) return null;
    const c = best.c, pc = Wp.map(({s, w}) => pcFromWorld(w.P, w.D, w.R, c, Object.assign({pr: s.pr}, s.acc ? {acc: s.acc} : {}, s.kl != null ? {kl: s.kl} : {}, s.len ? {len: s.len} : {}, s.sub ? {sub: 1} : {})));
    const cnt = {}; P.forEach(s => { if (s.sub) return; cnt[s.pr] = (cnt[s.pr] || 0) + 1; (s.acc || []).forEach(a => { cnt[a.pr] = (cnt[a.pr] || 0) + (a.n || 1); }); const pr = Lb.pr[s.pr]; if (pr && (pr.k === 'uhol' || pr.k === 'spojka')) { const kl = s.kl != null ? s.kl : 4, kp = Object.values(Lb.pr).find(p => p.k === 'klin'); if (kp && kl) cnt[kp.id] = (cnt[kp.id] || 0) + kl * 2; } });
    return {c, pc, it: Object.entries(cnt).map(([pr, n]) => ({pr, n})), grp: P.find(s => s.g) && P.find(s => s.g).g}; }
  function commitType(ids, meta, bump) { const r = asType(ids); if (!r) return null; const old = lib(true).ty[meta.id]; const ty = Object.assign({}, bump && old ? old : {}, {id: meta.id, g: meta.g || meta.id[0] || 'I', kd: r.c.kd, sk: meta.sk || '', it: r.it, pc: r.pc}); ['cat', 'ht'].forEach(k => { if (meta[k]) ty[k] = meta[k]; else if (meta[k] === '') delete ty[k]; }); { const sb = subOf(r.c); if (sb && !(bump && old && old.sub === '')) ty.sub = sb;  } delete ty.hist; saveType(ty, bump); if (bump) spUpdateTypes([meta.id]);
    SPS.SP.list = SPS.SP.list.filter(x => !ids.includes(x.id)); SPS.SP.list.push({id: uid(), t: ty.id, key: r.c.key}); SPS.msel = []; SPS.sel = null; spSave(); rebuild(); return ty; }
  // otvoriť modelár pri spoji / kuse (dvojklik na spoj, tlačidlo Upraviť v modelári)
  function openAt(id) { const s = SPS.SP.list.find(x => x.id === id); if (!s || !ctx.openMod) return false; let P, X;
    if (s.pr) { const w = pieceWorld(R, s); if (!w) return false; P = w.P; const U = w.F.U, l = Math.hypot(U[0], U[1]); X = l > 0.2 ? [U[0] / l, U[1] / l, 0] : [1, 0, 0]; }
    else { const c = byKey[s.key]; if (!c) return false; P = c.at; X = c.X; }
    ctx.openMod({P, X, Y: [-X[1], X[0], 0], key: s.key || null, els: s.pr ? [s.el].concat(s.nd ? [s.nd] : []) : []}); SPS.sel = id; rebuild(); ctx.changed && ctx.changed(); return true; }
  // kus na protiľahlú plochu toho istého prvku (obojstranné uhoľníky, THT z oboch strán); tenký prvok → odsadiť o 10 mm, aby sa klince nestretli
  function mirror(id) { const s = SPS.SP.list.find(x => x.id === id); if (!s || !s.pr) return null; const F = elFrame(R, s.el); if (!F) return null; const q = pieceLocal(F, s), f2 = s.f[0] + (s.f[1] === '+' ? '-' : '+'), [k1, k2] = FACE_AX[s.f[0]];
    const c = JSON.parse(JSON.stringify(s)); c.id = uid(); c.f = f2; delete c.rot; delete c.rr; const pr = L().pr[s.pr] || {}, th = F.B[AX[s.f[0]]][1] - F.B[AX[s.f[0]]][0];
    let br = 0, be = -2; [0, 90, 180, -90].forEach(r => [1, -1].forEach(rr => { const e = dot(pieceLocal(F, Object.assign({}, c, {rot: r, rr})).r, q.r); if (e > be + 1e-6) { be = e; br = [r, rr]; } })); if (br[0]) c.rot = br[0]; if (br[1] === -1) c.rr = -1;
    if ((pr.k === 'uhol' || pr.k === 'spojka' || ROD_KINDS.has(pr.k)) && th < 80) { const ax = Math.abs(q.r[AX[k1]]) > 0.7 ? 'c2' : 'c1'; c[ax] += 10; }
    SPS.SP.list.push(c); SPS.sel = c.id; spSave(); rebuild(); ctx.changed && ctx.changed(); return c; }
  // počas kladenia drevo, betón a styčníkové plechy priesvitné (ako v modelári); po skončení podľa zvoleného pohľadu
  function toolView() { if (!ctx.xray) return; const on = !!(SPS.P || SPS.T); if (on) ctx.xray(true, SPS.mod ? 0.06 : 0.3); else ctx.xray(spView() !== 'plne', SPS.mod ? 0.06 : undefined); }
  // pravé tlačidlo (bez ťahania) = koniec kladenia
  let rd = null; const rdn = ev => { if (ev.button === 2) rd = [ev.clientX, ev.clientY]; }, rup = ev => { if (ev.button !== 2 || !rd || SPS.ro) return; const mv = Math.hypot(ev.clientX - rd[0], ev.clientY - rd[1]); rd = null; if (mv > 4 || !(SPS.P || SPS.T)) return; SPS.P = SPS.T = null; leave(); E.clear(); dom.style.cursor = ''; toolView(); ctx.changed && ctx.changed(); };
  dom.addEventListener('pointerdown', rdn); dom.addEventListener('pointerup', rup); dom.addEventListener('contextmenu', ev => { if (SPS.P || SPS.T) ev.preventDefault(); });
  const dbl = ev => { if (SPS.ana && !SPS.mod) {      /* 14. 12. používateľ: do úpravy prvku aj dvojklikom na prvok (v úprave dvojklik na iný prvok = prepnúť naň) */
      const h = ray(ev).intersectObjects(pickEl, false).find(x => x.object.userData.el && x.object.userData.el.t === 'm'), k = h && h.object.userData.el.k;
      if (k != null && SPS._anaEdStart && !(SPS.anaEd && SPS.anaEd.k === k)) { ev.preventDefault(); if (SPS.anaEd && SPS._anaEdEnd) SPS._anaEdEnd(); SPS.elSel = {t: 'm', k, mi: h.object.userData.el.mi}; SPS._anaEdStart(k); }
      return; }
    if (!SPS.on || SPS.ro) return; const h = ray(ev).intersectObjects(SPS._top ? [] : pickSp, false)[0]; if (h && openAt(h.object.userData.spid)) { ev.preventDefault(); return; }
    if (!SPS.mod) { const c = hoverType(ev); if (c && ctx.openMod) { ctx.openMod({P: c.at, X: c.X, Y: c.Y, key: c.key, els: []}); } } };
  dom.addEventListener('dblclick', dbl);
  // ---------------------------------------------------------------- KONTROLA (pohľad Kontrola): časť prostriedku, ktorá kotví (v protikuse / v podklade), červeno + mm;
  // zoznam kusov v uzle s hĺbkou a stavom (EC5 8.3: skrutka / konvex ≥ 6d v protikuse, hladký klinec 8d; svorník musí prejsť a mať miesto na maticu; kotva ≥ 8d v podklade)
  const kgrp = new THREE.Group(); kgrp.renderOrder = 30; G.add(kgrp);
  function rodsHere() { const Lb = L(), out = [], near = P => !SPS.mod ? true : nearMod(P) && Math.hypot(...sub(P, SPS.mod.P)) < 900;
    SPS.SP.list.forEach(s => { if (s.pr) { const pr = Lb.pr[s.pr]; if (!pr || !ROD_KINDS.has(pr.k)) return; rowsOf(s).forEach(x => { const w = pieceWorld(R, x); if (w && near(w.P) && (SPS.mod || s.id === SPS.sel)) out.push({id: s.id, pr, P: w.P, D: w.D, el: s.el, nm: pr.sk}); }); return; }
      const c = cOf(s, byKey[s.key]), ty = Lb.ty[s.t]; if (!c || !ty || !(SPS.mod ? near(c.at) : s.id === SPS.sel)) return;
      typePc(s.lv ? tyHalf(ty, Lb, c.kd, s.lv) : ty, Lb, c.kd).forEach(q => { const pr = Lb.pr[q.pr]; if (!pr || !ROD_KINDS.has(pr.k)) return; if (c.kd === 'vv' && pr.k === 'tht' && q.lv === 't' && c.zT == null) return; let {P, D} = pcResolve(q, c); { const f = c.kd === 'vv' && pr.k === 'tht' && q.lv ? vvScrew(c, q) : null; if (f) { P = f.P; D = f.D; } } if (q.zvb && c.kd === 'zv') P = sub(P, mul(c.Y, c.hB || 30)); out.push({id: s.id, pr, P, D: norm(D), el: null, nm: pr.sk + ' · ' + s.t}); }); });
    return out; }
  function checkOf(o) { const pr = o.pr, d = pr.d || 6, L0 = pr.k === 'tyc' ? Math.min(pr.l || 400, 400) : pr.l || 100, W = E.woodAlong(o.P, o.D, o.el); if (!W) return null;
    const anch = pr.k === 'kotva' || pr.k === 'tyc' || pr.k === 'hmoz', rest = L0 - W.th - (W.nx ? W.nx.gap : 0); let a0, a1, emb, need, ok, msg = '';
    if (anch) { a0 = W.th; a1 = L0; emb = L0 - W.th; need = Math.max(8 * d, 70); ok = emb >= need; msg = ok ? '' : `krátke kotvenie (min. ${Math.round(need)})`; }
    else if (pr.k === 'skr') { a0 = W.th; a1 = Math.min(L0, W.th + (W.nx ? W.nx.gap + W.nx.to : 0)); emb = W.nx ? W.nx.to : 0; const over = L0 - W.th - (W.nx ? W.nx.gap + W.nx.to : 0); need = Math.max(10, d * 1.4); ok = !!W.nx && over >= need; msg = !W.nx ? 'chýba protikus' : over < need ? `nevyjde na maticu (treba ${Math.round(need)}, je ${Math.round(over)})` : ''; }
    else { a0 = W.th + (W.nx ? W.nx.gap : 0); a1 = W.nx ? Math.min(L0, a0 + W.nx.to) : L0; emb = W.nx ? Math.max(0, Math.min(rest, W.nx.to)) : 0; need = (pr.k === 'klin' && !/konvex/i.test(pr.sk || '') ? 8 : 6) * d; const out = W.nx ? rest - W.nx.to : rest;
      ok = !!W.nx && emb >= need && out <= 0.5; msg = !W.nx ? (rest > 0.5 ? `bez protikusu, vyčnieva ${Math.round(rest)}` : 'bez protikusu') : out > 0.5 ? `vyčnieva ${Math.round(out)} mm` : emb < need ? `málo v protikuse (min. ${Math.round(need)})` : ''; }
    return {W, a0, a1, emb, need, ok, msg, own: W.th, nm: W.nx ? elName(W.nx.el) : anch ? 'podklad' : '—'}; }
  function kDraw() { clear(kgrp); if (spView() !== 'kon' || !SPS.on) return; const red = new THREE.MeshBasicMaterial({color: 0xE53935, transparent: true, opacity: 0.9, depthTest: false}), yel = new THREE.MeshBasicMaterial({color: 0xF2B233, transparent: true, opacity: 0.9, depthTest: false});
    rodsHere().slice(0, 160).forEach(o => { const k = checkOf(o); if (!k || k.a1 - k.a0 < 0.5) return; const r = (o.pr.d || 6) / 2 * 1.35 / 1000, A0 = add(o.P, mul(o.D, k.a0)), B0 = add(o.P, mul(o.D, k.a1)), Av = new THREE.Vector3(...A0).multiplyScalar(0.001), Bv = new THREE.Vector3(...B0).multiplyScalar(0.001), len = Av.distanceTo(Bv);
      const g = new THREE.CylinderGeometry(r, r, len, 10), m = new THREE.Mesh(g, k.ok ? red : yel); m.position.copy(Av.clone().lerp(Bv, 0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Bv.clone().sub(Av).normalize()); m.renderOrder = 30; m.raycast = () => {}; kgrp.add(m);
      if (SPS.mod) E.label(Av.clone().lerp(Bv, 0.5), `${Math.round(k.emb)}${k.ok ? '' : ' ⚠'}`, 'dim kt' + (k.ok ? '' : ' bad'), 12, 0); }); }
  const checkList = () => rodsHere().map(o => Object.assign({o}, checkOf(o) || {})).filter(x => x.W);
  // KONTROLA PLECHOVÝCH KUSOV (uhoľník, krokvová spojka): rub plechu musí dosadať na drevo, líce nesmie byť v dreve,
  // plech nesmie prekrývať iný plech; pri uhoľníku na pomúrnici celé vodorovné rameno na pomúrnici (nie vo vzduchu za hranou)
  function plateArms(q, c, pr) { const {P, D, R: Rr} = pcResolve(q, c), Dn = norm(D), Rn = norm(Rr), Wn = cross(Rn, Dn), t = pr.t || 2, w = pr.w || 55, pt = (x, y, z) => add(add(add(P, mul(Wn, x)), mul(Rn, y)), mul(Dn, z)), arms = [];
    if (pr.k === 'uhol') { const a = pr.a || 70, b = pr.b || 70; arms.push({n: 'zvislé rameno', S: [[-w / 2 + 4, 4], [w / 2 - 4, 4], [-w / 2 + 4, a - 4], [w / 2 - 4, a - 4]].map(([x, y]) => ({back: pt(x, y, 1.5), front: pt(x, y, -t - 1.5)}))});
      arms.push({n: 'vodorovné rameno', S: [[-w / 2 + 4, -4], [w / 2 - 4, -4], [-w / 2 + 4, -(b - 4)], [w / 2 - 4, -(b - 4)]].map(([x, z]) => ({back: pt(x, -1.5, z), front: pt(x, t + 1.5, z)}))}); }
    else { const a1 = (pr.a || 170) / 2, fx = q.fx || 1; arms.push({n: 'horný plech', S: [[4, 4], [w - 4, 4], [4, a1 - 4], [w - 4, a1 - 4]].map(([x, y]) => ({back: pt(fx * x, y, 1.5), front: pt(fx * x, y, -t - 1.5)}))});
      arms.push({n: 'spodný plech', S: [[-4, -4], [-(w - 4), -4], [-4, -(a1 - 4)], [-(w - 4), -(a1 - 4)]].map(([z, y]) => ({back: pt(-fx * 1.5, y, z), front: pt(fx * (t + 1.5), y, z)}))}); }
    return arms; }
  // STYČNÍKOVÉ PLECHY väzníkov (používateľ 30. 11.: „aby to nešlo cez styčníkový plech – brať hrúbky do úvahy“): obdĺžniky platní na lícach väzníkov vo svete (mm)
  const GPL = (() => { const out = []; try { R.sol.forEach(S => { const F = R.byMark[S.tm]; if (!F || (F.members.length && F.members.every(m => m.sd))) return;
      (S.plates || F.plates || []).forEach(p => { if (!p.at || !p.l || !p.w) return; const a = (p.a || 0) * Math.PI / 180; [-1, 1].forEach(sd => { const c0 = [p.at[0], p.at[1], sd * ((S.w2 || 22.5) + 0.6)], W0 = toWorld(S, c0);
        const ax = d => norm(sub(toWorld(S, [c0[0] + d[0], c0[1] + d[1], c0[2] + d[2]]), W0)); out.push({c: W0, u: ax([Math.cos(a), Math.sin(a), 0]), v: ax([-Math.sin(a), Math.cos(a), 0]), n: ax([0, 0, sd]), hl: p.l / 2, hw: p.w / 2}); }); }); }); } catch (e) { /* bez platní */ }
    return out; })();
  const onGP = q => GPL.some(g => { const d = sub(q, g.c); return Math.abs(dot(d, g.n)) < 4 && Math.abs(dot(d, g.u)) < g.hl + 1 && Math.abs(dot(d, g.v)) < g.hw + 1; });
  const T_GP = 1.2;      // hrúbka styčníkového plechu (mm)
  // koľko bodov plechu kovania (zvislé rameno uhoľníka / plechy spojky) leží na styčníkovom plechu
  const gpOver = (q, c, pr) => { if (!GPL.length || !(pr.k === 'uhol' || pr.k === 'spojka')) return 0; const {P, D, R: Rr} = pcResolve(q, c), Dn = norm(D), Rn = norm(Rr), Wn = cross(Rn, Dn), w = pr.w || 55, pt = (x, y) => add(add(P, mul(Wn, x)), mul(Rn, y));
    const ys = pr.k === 'uhol' ? [6, (pr.a || 70) / 2, (pr.a || 70) - 6] : [6, (pr.a || 170) / 4, (pr.a || 170) / 2 - 6], xs = pr.k === 'uhol' ? [-w / 2 + 4, 0, w / 2 - 4] : [4, w / 2, w - 4].map(x => x * (q.fx || 1));
    let n = 0; xs.forEach(x => ys.forEach(y => { if (onGP(pt(x, y))) n++; })); return n; };
  // DOSADNUTIE PLECHU LÚČOM (1. 12.: uholníky presahovali pomúrnicu – test bodov v obálke prvku púšťal body nad šikmo zrezaným rohom pomúrnice / väzníka):
  // mriežka 3×3 bodov na každom ramene, z vonkajšej strany plechu lúč k drevu – musí trafiť skutočný povrch do hrúbky plechu + 2 mm
  const rcA = new THREE.Raycaster(); const lerp3 = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
  const armGrid = A => { const [p00, p10, p01, p11] = A.S, out = [], tl = (SPP.ul && SPP.ul.overTol) || 0, lu = Math.hypot(...sub(p10.back, p00.back)) || 1, lv = Math.hypot(...sub(p01.back, p00.back)) || 1, tu = Math.min(0.2, tl / lu), tv = Math.min(0.2, tl / lv);      /* body o toleranciu dnu od okraja (presah ≤ 2,5 mm je OK) */
    [tu, 0.5, 1 - tu].forEach(u => [tv, 0.5, 1 - tv].forEach(v => { out.push({back: lerp3(lerp3(p00.back, p10.back, u), lerp3(p01.back, p11.back, u), v), front: lerp3(lerp3(p00.front, p10.front, u), lerp3(p01.front, p11.front, u), v)}); })); return out; };
  const onWood = o => { const d = sub(o.back, o.front), L0 = Math.hypot(...d), D = mul(d, 1 / L0); rcA.set(new THREE.Vector3(o.front[0] / 1000, o.front[1] / 1000, o.front[2] / 1000), new THREE.Vector3(...D)); rcA.far = (L0 + 2) / 1000; return rcA.intersectObjects(NEARL || pickEl, false).length > 0; };
  let NEARL = null;      // nastaví platesFitAll / plateCheck pre jedno miesto
  const armAir = A => armGrid(A).filter(o => !onWood(o)).length;      // počet z 9 bodov ramena bez dreva pod sebou
  const armBad = arms => arms.reduce((n, A) => n + armAir(A) * 3 + A.S.filter(o => inEl(o.front)).length * 4, 0);
  // PREKRYTIE DVOCH PLECHOV podľa skutočných obdĺžnikov ramien (nie osovo zarovnaných kvádrov – tie sa pri šikmom väzníku prekrývali vždy → zlé polohy, 1. 12.)
  const armIn = (P, B) => { const [p00, p10, p01] = B.S, u = sub(p10.back, p00.back), v = sub(p01.back, p00.back), n = sub(B.S[0].front, B.S[0].back), lu = Math.hypot(...u), lv = Math.hypot(...v), ln = Math.hypot(...n), r = sub(P, p00.back);
    const a = dot(r, u) / lu, b = dot(r, v) / lv, c = dot(r, n) / ln; return a > -4 && a < lu + 4 && b > -4 && b < lv + 4 && c > -1.5 && c < ln + 1.5; };
  const armsOverlap = (X, Y) => X.some(A => armGrid(A).some(o => Y.some(B => armIn(o.back, B) || armIn(o.front, B)))) || Y.some(A => armGrid(A).some(o => X.some(B => armIn(o.back, B) || armIn(o.front, B))));
  // UHOĽNÍKY NA POMÚRNICI SPOLU (štandard D02 – používateľ 30. 11.): každý uhoľník hľadá polohu pozdĺž pásu a stranu tak, aby
  //  – celý dosadal (rub na drevo, líce nie v dreve), bol na stavbe prístupný (pred zvislým ramenom voľno na kladivo),
  //  – neprekrýval iný plech a klince z protiľahlých strán nešli cez seba (EN 1995-1-1 8.3.1.1(7): ak t − t_pen ≤ 4d, klince sa nesmú prekrývať → rozostup ≥ 10d pozdĺž alebo ≥ 5d naprieč)
  //  – ak sa z jednej strany nedá (chýba miesto / neprístupné), dá sa druhý uhoľník na tú istú voľnú stranu vedľa prvého
  const UFA = new Map();
  function nailsW(q, c, pr) { const {P, D, R: Rr} = pcResolve(q, c), Dn = norm(D), Rn = norm(Rr), Wn = cross(Rn, Dn), np = Object.values(L().pr).find(p => p.k === 'klin') || {d: 4, l: 40}, N = uhNails(pr, q.kl != null ? q.kl : 4, np.d, q.nalt);
    return {A: N.A.map(([x, y]) => add(add(P, mul(Wn, x)), mul(Rn, y))), B: N.B.map(([x, y]) => add(add(add(P, mul(Wn, x)), mul(Dn, -y)), mul(Rn, -2))), D: Dn, W: Wn, np}; }
  // klince ramena na pomúrnici: od hrán pomúrnice min. 5d (EN 1995-1-1 tab. 8.2, nezaťažený okraj; spoj s oceľovým plechom – okraje bez redukcie)
  const edgeBad = nw => { const e = 5 * (nw.np.d || 4); return nw.B.filter(b => [nw.W, mul(nw.W, -1), nw.D, mul(nw.D, -1)].some(v => !inEl(add(b, mul(v, e))))).length; };
  // EN 1995-1-1 tab. 8.2 (klinec d < 5 mm, bez predvŕtania) + čl. 8.3.1.4: spoj oceľ–drevo → rozostupy × 0,7 (okrajové a koncové vzdialenosti bez zmeny).
  // a1 (pozdĺž vlákien pásu) = (5 + 5·|cos α|)·d, a2 (naprieč) = 5·d; α = uhol sily a vlákien – uhoľník D02 drží väzník proti nadvihnutiu (sila kolmo na pás) → α = 90°.
  // Klince z protiľahlých strán sa v páse prekrývajú (t − t_pen ≤ 4d, čl. 8.3.1.1(7)) → musia mať medzi sebou a1 pozdĺž ALEBO a2 naprieč.
  const ec5Sp = (d, alfa = 90) => ({a1: 0.7 * (5 + 5 * Math.abs(Math.cos(alfa * Math.PI / 180))) * d, a2: 0.7 * 5 * d});
  // stredová vzdialenosť dvoch uhoľníkov vedľa seba z tej istej strany (používateľ 30. 11.: „na stavbe ich dajú takmer k sebe“):
  // šírka + 2 mm vôľa, ale aspoň toľko, aby krajné klince susedných uhoľníkov mali rozostup a2 = 0,7 · 5d (KPL 4: klince na ±20 mm → 40 + 14 = 54 < 55 + 2)
  const sameCd = pr => { const w = pr.w || 55, nx = isKPL4(pr) ? 20 : w / 2 - 8, d = ((Object.values(L().pr).find(p => p.k === 'klin') || {}).d) || 4; return Math.max(w + 2, 2 * nx + ec5Sp(d).a2); };
  const UWIDE = new Map();      // miesto → potrebná šírka pomúrnice (keď sa uholník z druhej strany nezmestí)
  const UPL = [];      // už osadené plechy uholníkov (všetky miesta) – kontrola prekrytia so susedmi
  /* vonkajšia strana väzníka = strana, kde do 2,5 m nie je rovnobežný väzník; uholník na krátkej pomúrnici ide DNU – zvonka štítu ide OSB (2. 12.) */
  const outerSign = c => { let pos = 1e9, neg = 1e9; R.sol.forEach(S => { const F = R.byMark[S.tm]; if (!F || F.brace || S.lie || Math.abs(S.u[0] * c.X[0] + S.u[1] * c.X[1]) < 0.97) return; const d = (S.P0[0] - c.at[0]) * c.Y[0] + (S.P0[1] - c.at[1]) * c.Y[1]; if (Math.abs(d) < 80 || Math.abs(d) > 2500) return; if (d > 0) pos = Math.min(pos, d); else neg = Math.min(neg, -d); }); return pos >= neg ? 1 : -1; };
  function platesFitAll(ty, c) { const Lb = L(); let Q = typePc(ty, Lb, c.kd); if (c.kd === 'ul' && KIND(c) === 'ul|k') { const UQ1 = Q.filter(q => (Lb.pr[q.pr] || {}).k === 'uhol'); if (UQ1.length === 1) { const sg = -outerSign(c); Q = Q.map(q => (Lb.pr[q.pr] || {}).k === 'uhol' && ((q.rf || [])[1] === 'w+') !== (sg > 0) ? Object.assign({}, q, {rf: [q.rf[0], q.rf[1] === 'w+' ? 'w-' : 'w+', q.rf[2]], d: (q.d || [0, 0, 0]).map(v => -v)}) : q); } } const k = c.key + '|' + JSON.stringify(Q.map(q => [q.pr, q.rf, q.p])); if (UFA.has(k)) return UFA.get(k); const nl0 = NEARL; NEARL = nearEls(c.at, 400); const UPLn = UPL.filter(o => Math.hypot(o.at[0] - c.at[0], o.at[1] - c.at[1]) < 700);
    const out = [], chosen = [], t = 2 * (c.w2 || 22.5);
    // stred dvojice na priesečníku osí väzníka a pomúrnice (x = 0 v ráme miesta – používateľ 30. 11.: „ide o statiku“); obojstranné odsadené o 5d, aby sa klince minuli
    const UQ = Q.filter(q => (Lb.pr[q.pr] || {}).k === 'uhol'), stg = ec5Sp(((Object.values(Lb.pr).find(p => p.k === 'klin') || {}).d) || 4).a1, tgtOf = q => { const i = UQ.indexOf(q); return UQ.length === 2 ? (i ? 1 : -1) * 10 : UQ.length === 1 ? 0 : (q.p[0] || 0); };      /* protiľahlé uhoľníky o polovicu rozostupu klincov (20 mm) – klince jednej strany idú do stredu medzi klince druhej (používateľ 30. 11.) */
    // STRED NA OS POMÚRNICE (1. 12.: „uholníky bližšie k vnútornej hrane – prečo?“ – cieľ sa meral od bodu uloženia väzníka, nie od osi pomúrnice):
    // posun pozdĺž väzníka od c.at po priesečník s osou pomúrnice
    const axOff = (() => { const P0 = platesOf(R).find(pp => pp.i === +c.key.split(':')[2]); if (!P0) return 0; const u = [P0.B[0] - P0.A[0], P0.B[1] - P0.A[1]], X = [c.X[0], c.X[1]], den = X[0] * u[1] - X[1] * u[0]; if (Math.abs(den) < 1e-6) return 0;
      const r = [P0.A[0] - c.at[0], P0.A[1] - c.at[1]], t = (r[0] * u[1] - r[1] * u[0]) / den / Math.hypot(X[0], X[1]); return Math.abs(t) < 200 ? t : 0; })();
    const PL0 = platesOf(R).find(pp => pp.i === +c.key.split(':')[2]), PLu = PL0 ? norm([PL0.B[0] - PL0.A[0], PL0.B[1] - PL0.A[1], 0]) : null, PLn = PLu ? [-PLu[1], PLu[0], 0] : null, PLs = PLn ? Math.abs(dot(PLn, [c.X[0], c.X[1], 0])) : 1;      /* PLs = sínus uhla väzník/pomúrnica (striedačka ±10 pozdĺž väzníka → naprieč pomúrnicou) */
    Q.forEach(q => { const pr = Lb.pr[q.pr]; if (!pr || pr.k !== 'uhol' || c.kd !== 'ul') { out.push(q); return; } let best = null; const tg = tgtOf(q) + axOff;
      const flip = q2 => Object.assign({}, q2, {rf: [q2.rf[0], q2.rf[1] === 'w+' ? 'w-' : 'w+', q2.rf[2]], d: q2.d.map(v => -v)});
      (KIND(c) === 'ul|k' ? [q] : [q, flip(q)]).forEach((qs, fi) => { const XS = [];      /* krátka pomúrnica: strana je daná (vnútorná) */ for (let x = -180; x <= 180; x += 10) XS.push(x); let bx0 = null; const evalX = x => { let q2 = Object.assign({}, qs, {p: [tg + x, q.p[1] || 0, q.p[2] || 0]}); { const opp = chosen.find(ch => ch.q.rf && ch.q.rf[1] !== q2.rf[1]); q2.nalt = opp ? (opp.q.nalt ? 0 : 1) : 0; } if (gpOver(q2, c, pr)) { const dl = (q2.d && q2.d[1]) || 0; q2 = Object.assign({}, q2, {p: [q2.p[0], q2.p[1] - Math.sign(dl || 1) * (T_GP + 0.2), q2.p[2]], gp: 1}); }      // posun na styčníkový plech hodnotiť UŽ pri hľadaní (inak rameno po posune presahovalo – 1. 12.)
        const arms = plateArms(q2, c, pr);
        // CENTRICKY: meria sa skutočný stred uholníka (ramena na pomúrnici) pozdĺž väzníka voči osi pomúrnice (+ striedačka ±10), nie kotviaci bod kusu –
        // ten je na kraji uholníka, preto bola dvojica posunutá k vnútornej hrane (1. 12.)
        const AH = arms.find(A => /vodor/i.test(A.n || '')) || arms[arms.length - 1], AC = AH.S.map(o => o.back).reduce((a, b) => add(a, mul(b, 1 / AH.S.length)), [0, 0, 0]), cenX = dot(sub(AC, c.at), c.X);
        let sc = armBad(arms) * 1000 + Math.abs(cenX - tg) * 1.2 + fi * 900 + 0;      /* DVOJICA SPOLU: stred uholníka pozdĺž väzníka = priesečník s osou pomúrnice ± 10 mm (protiľahlé tesne pri sebe – používateľ 1. 12.: „takto ďaleko od seba určite nie“); celé rameno musí ležať na pomúrnici (armBad) */      /* styčníkový plech nevadí – konvexné klince sa cez plech nastreľujú (používateľ 30. 11.); presah mimo pomúrnice je neprípustný (používateľ 30. 11.: „niekde vytŕča“); čo najbližšie k stredu */      // mimo styčníkového plechu, ak sa dá      // štandard: jeden z jednej, druhý z druhej strany – na tú istú stranu len keď druhá strana naozaj nejde (nezmestí sa / zablokovaná)
        const Dq = norm(pcResolve(q2, c).D), acc = arms[0].S.filter(o => inEl(add(o.front, mul(Dq, -60)))).length; sc += acc >= 3 ? 1200 : acc * 40;      // prístup: 60 mm pred zvislým ramenom voľno; zablokovaná strana (≥ 3 rohy) = osadiť z druhej strany
        const box = new THREE.Box3(); arms.forEach(A => A.S.forEach(o => { box.expandByPoint(new THREE.Vector3(...o.back)); box.expandByPoint(new THREE.Vector3(...o.front)); }));
        const nw = nailsW(q2, c, pr), Pq = pcResolve(q2, c).P; sc += edgeBad(nw) * 250; if (UPLn.some(o => o.key !== c.key && armsOverlap(o.arms, arms))) sc += 5000;      // aj plechy susedných väzníkov (nárožie – dva väzníky tesne pri sebe, 1. 12.)
        chosen.forEach(ch => { if (armsOverlap(ch.arms, arms)) sc += 5000; if (dot(ch.nw.D, nw.D) > 0.5 && Math.abs(dot(sub(Pq, ch.P), c.X)) < sameCd(pr) - 0.1) sc += 5000;      // dva uhoľníky z tej istej strany: takmer k sebe (ako na stavbe), len aby susedné klince mali rozostup a podľa EC5 × 0,7
          if (dot(ch.nw.D, nw.D) < -0.5) { const pen = (nw.np.l || 40) - (pr.t || 2); if (t - pen <= 4 * (nw.np.d || 4)) { const X = c.X; nw.A.forEach(a => ch.nw.A.forEach(b => { const r = sub(a, b), dl = Math.abs(dot(r, X)), dz = Math.abs(r[2]); { const S = ec5Sp(nw.np.d || 4); if (dl < ec5Sp(nw.np.d || 4, 0).a1 - 0.1 && dz < S.a2 - 0.1) sc += SPP.ul.nailClashPen; } })); } } });
        if (!best || sc < best.sc) best = {sc, q: q2, box, nw, P: Pq, arms}; if (!bx0 || sc < bx0.sc) bx0 = {sc, x}; };
        XS.forEach(evalX); { const xb = bx0.x; for (let x = xb - 7.5; x <= xb + 7.5; x += 2.5) if (x !== xb) evalX(x); } });      /* hrubo po 10 mm, potom jemne ±7,5 mm po 2,5 (výkon, 1. 12.) */
      // posun na styčníkový plech je už v best.q (hodnotený pri hľadaní)      // nedá sa mimo → leží NA plechu (o jeho hrúbku ďalej od dreva), nie v ňom
      chosen.push(best); best.oi = out.length; out.push(best.q); UPL.push({key: c.key, at: c.at, arms: plateArms(best.q, c, pr)}); });
    // dva uhoľníky z TEJ ISTEJ strany (druhá strana sa nezmestí – spoj je navrhnutý na 2 ks): dvojica CENTROVANÁ na os pomúrnice / priesečník osí,
    // nie prvý v strede a druhý odsunutý ku kraju (používateľ 30. 11.: „uholníky stále zle osadené vzhľadom na pomúrnicu“)
    // OBA Z JEDNEJ STRANY = druhá strana sa na pomúrnicu nezmestí → treba ŠIRŠIU POMÚRNICU (používateľ 1. 12.: „takéto nie – dať najavo, že treba širšiu pomúrnicu“).
    // Potrebná šírka: o koľko by rameno uholníka z druhej strany presahovalo hranu pomúrnice (najlepšia poloha pozdĺž väzníka), zaokrúhlené na 10 mm.
    if (chosen.length === 2 && dot(chosen[0].nw.D, chosen[1].nw.D) > 0.5) { const P0 = platesOf(R).find(pp => pp.i === +c.key.split(':')[2]), pr0 = Lb.pr[chosen[0].q.pr];
      if (P0 && pr0) { const u = norm([P0.B[0] - P0.A[0], P0.B[1] - P0.A[1], 0]), nrm = [-u[1], u[0], 0], q0 = chosen[0].q, qf = Object.assign({}, q0, {rf: [q0.rf[0], q0.rf[1] === 'w+' ? 'w-' : 'w+', q0.rf[2]], d: q0.d.map(v => -v)}); let need = Infinity;
        for (let x = -130; x <= 130; x += 5) { const arms = plateArms(Object.assign({}, qf, {p: [x, qf.p[1] || 0, qf.p[2] || 0]}), c, pr0); let ov = 0; arms.forEach(A => A.S.forEach(o => { ov = Math.max(ov, Math.abs(dot(sub(o.back, [P0.A[0], P0.A[1], 0]), nrm)) - P0.hw - ((SPP.ul && SPP.ul.overTol) || 0)); })); need = Math.min(need, ov); }
        if (need > 0 && need < Infinity) UWIDE.set(c.key, {need: Math.ceil((2 * P0.hw + 2 * need + 4) / 10) * 10, now: Math.round(2 * P0.hw)});
        else {      /* na šírku sa zmestí → prekáža KONIEC POMÚRNICE (1. 12.: N6 – nechýbalo 5 mm na šírku, väzník je 70 mm od konca pomúrnice) */
          const ax = dot(sub([c.at[0], c.at[1], 0], [P0.A[0], P0.A[1], 0]), u), Lp = Math.hypot(P0.B[0] - P0.A[0], P0.B[1] - P0.A[1]), sn = Math.abs(dot(nrm, [c.X[0], c.X[1], 0])) || 1, room = Math.min(ax, Lp - ax) - (c.w2 || 22.5) / sn;
          const A1 = plateArms(qf, c, pr0), AH = A1.find(A => /vodor/i.test(A.n || '')) || A1[A1.length - 1], ext = AH.S.map(o => dot(sub(o.back, [c.at[0], c.at[1], 0]), u)), arm = Math.max(...ext) - Math.min(...ext);
          UWIDE.set(c.key, {end: true, room: Math.round(room), arm: Math.round(arm)}); } } }
    if (chosen.length === 2 && dot(chosen[0].nw.D, chosen[1].nw.D) > 0.5) { const pr = Lb.pr[chosen[0].q.pr], X = c.X, cOf2 = ch => { const AH = ch.arms.find(A => /vodor/i.test(A.n || '')) || ch.arms[ch.arms.length - 1]; return dot(sub(AH.S.map(o => o.back).reduce((a, b) => add(a, mul(b, 1 / AH.S.length)), [0, 0, 0]), c.at), X); }, s0 = cOf2(chosen[0]), s1 = cOf2(chosen[1]), mid = (s0 + s1) / 2 - axOff;
      if (Math.abs(mid) > 2) { const qs = chosen.map(ch => Object.assign({}, ch.q, {p: [(ch.q.p[0] || 0) - mid, ch.q.p[1] || 0, ch.q.p[2] || 0]}));
        const ok = qs.every(q2 => armBad(plateArms(q2, c, pr)) === 0); if (window.__ullog) window.__ullog.push({k: c.key, mid: Math.round(mid), ok}); if (ok) qs.forEach((q2, i) => { out[chosen[i].oi] = q2; }); } }
    // DVOJICA SÚMERNE NAPRIEČ POMÚRNICOU (1. 12.: pri šikmom väzníku bol jeden uholník bližšie k hrane a druhý ďalej): obe sa posunú SPOLU pozdĺž väzníka tak,
    // aby priemer polôh ich ramien naprieč pomúrnicou bol na osi pomúrnice – vzájomná poloha (±10 mm) ostane. Pri kolmom väzníku sa nezmení nič.
    if (chosen.length === 2 && PLn) { const ctrN = qq => { const ar = plateArms(qq, c, Lb.pr[qq.pr]), AH = ar.find(A => /vodor/i.test(A.n || '')) || ar[ar.length - 1]; return dot(sub(AH.S.map(o => o.back).reduce((a2, b2) => add(a2, mul(b2, 1 / AH.S.length)), [0, 0, 0]), [PL0.A[0], PL0.A[1], 0]), PLn); };
      const m = (ctrN(out[chosen[0].oi]) + ctrN(out[chosen[1].oi])) / 2, k1 = dot([c.X[0], c.X[1], 0], PLn);
      if (Math.abs(m) > 2 && Math.abs(k1) > 0.05) { const dx = -m / k1; if (Math.abs(dx) < 150) { const qs = chosen.map(ch => { const q0 = out[ch.oi]; return Object.assign({}, q0, {p: [(q0.p[0] || 0) + dx, q0.p[1] || 0, q0.p[2] || 0]}); });
        if (qs.every(q2 => armBad(plateArms(q2, c, Lb.pr[q2.pr])) === 0)) qs.forEach((q2, i) => { out[chosen[i].oi] = q2; chosen[i].q = q2; }); } } }
    // JEDEN Z KAŽDEJ STRANY AJ PRI NÁROŽÁKU (3. 12., 25ZK055: „nedávaj ich dva vedľa seba – jedna na jednej, druhá na druhej bolo OK, len pozíciu zlepšiť“):
    // výber skončil na jednej strane (pri priesečníku druhá strana nevyšla) → skús druhý uholník na druhú stranu a dvojicu posunúť SPOLU pozdĺž väzníka tam, kde obe celé ležia na pomúrnici
    if (chosen.length === 2 && c.kd === 'ul' && KIND(c) !== 'ul|k' && dot(chosen[0].nw.D, chosen[1].nw.D) > 0.5) { const q0 = out[chosen[0].oi], q1 = out[chosen[1].oi], pr0 = Lb.pr[q0.pr], lim = SPP.ul.fitRange || 200, st = SPP.ul.fitStep || 5;
      const q1f = Object.assign({}, q1, {rf: [q1.rf[0], q1.rf[1] === 'w+' ? 'w-' : 'w+', q1.rf[2]], d: (q1.d || [0, 0, 0]).map(v => -v), p: [(q0.p[0] || 0) + 1.25, q1.p[1] || 0, q1.p[2] || 0], nalt: q0.nalt ? 0 : 1});
      const at = (q, sh) => Object.assign({}, q, {p: [(q.p[0] || 0) + sh, q.p[1] || 0, q.p[2] || 0]}), okAt = sh => { const A0 = plateArms(at(q0, sh), c, pr0), A1 = plateArms(at(q1f, sh), c, pr0); return armBad(A0) === 0 && armBad(A1) === 0 && !armsOverlap(A0, A1) && !UPLn.some(o => o.key !== c.key && (armsOverlap(o.arms, A0) || armsOverlap(o.arms, A1))); };
      let best = null; for (let sh = -lim; sh <= lim; sh += st) if (okAt(sh) && (!best || Math.abs(sh) < Math.abs(best))) best = sh;
      if (best != null) { const n0 = at(q0, best), n1 = at(q1f, best); out[chosen[0].oi] = n0; out[chosen[1].oi] = n1; chosen[0].q = n0; chosen[1].q = n1; chosen[1].nw = nailsW(n1, c, pr0); UWIDE.delete(c.key); if (window.__ullog) window.__ullog.push({k: c.key, twoSides: best}); } }
    // NAJLEPŠIA POLOHA = STRED ROZSAHU, KDE CELÁ DVOJICA LEŽÍ NA POMÚRNICI (3. 12., 25ZK055 nárožák: „máš tam viac miesta, posuň smerom dnu, aby uholníky nevyčnievali“):
    // dvojica sa posunie SPOLU pozdĺž väzníka (vzájomná poloha ostane) do stredu súvislého rozsahu bez presahu; pri kolmom väzníku na rovnej pomúrnici je to os pomúrnice (nič sa nezmení),
    // pri šikmom väzníku cez roh pomúrnice sa dvojica posunie dnu – rezerva na obe strany, klince ďalej od hrán
    if (chosen.length === 2 && c.kd === 'ul') { const st = SPP.ul.fitStep || 5, lim = SPP.ul.fitRange || 200, qs0 = chosen.map(ch => out[ch.oi]), okAt = sh => qs0.every(q0 => { const q2 = Object.assign({}, q0, {p: [(q0.p[0] || 0) + sh, q0.p[1] || 0, q0.p[2] || 0]}), ar = plateArms(q2, c, Lb.pr[q2.pr]); return armBad(ar) === 0 && !UPLn.some(o => o.key !== c.key && armsOverlap(o.arms, ar)); });
      if (okAt(0)) { let a = 0, b = 0; while (a - st >= -lim && okAt(a - st)) a -= st; while (b + st <= lim && okAt(b + st)) b += st; const mid = Math.round((a + b) / 2 / 2.5) * 2.5;
        if (Math.abs(mid) >= 5) qs0.forEach((q0, i) => { const q2 = Object.assign({}, q0, {p: [(q0.p[0] || 0) + mid, q0.p[1] || 0, q0.p[2] || 0]}); out[chosen[i].oi] = q2; chosen[i].q = q2; });
        if (window.__ullog) window.__ullog.push({k: c.key, win: [a, b], mid}); } }
    if (window.__ullog) { const P0 = platesOf(R).find(pp => pp.i === +c.key.split(':')[2]); if (P0) { const u = norm([P0.B[0] - P0.A[0], P0.B[1] - P0.A[1], 0]), nn = [-u[1], u[0], 0]; window.__ullog.push({k: c.key, ty: ty.id, qk: Q.map(q => (Lb.pr[q.pr] || {}).k).join(','), nch: chosen.length, axOff: Math.round(axOff), off: chosen.map(ch => { const ar = plateArms(ch.q, c, Lb.pr[ch.q.pr]); const ctr = ar[1] ? ar[1].S.map(o => o.back).reduce((a, b) => add(a, mul(b, 0.25)), [0, 0, 0]) : ch.P; return Math.round(dot(sub(ctr, [P0.A[0], P0.A[1], 0]), nn)); })}); } }
    UFA.set(k, out); NEARL = nl0; return out; }
  // UHOĽNÍK NA POMÚRNICI: posun pozdĺž pásu, kým celé vodorovné rameno leží na pomúrnici (šikmé nárožné väzníky cez roh pomúrnice) – používateľ 30. 11. (25WW22)
  
  
  let PCC = null;      /* plateCheck je drahý (~0,4 s) – výsledok sa pamätá, kým sa nezmenia spoje ani knižnica (1. 12.: prepínanie kariet sa spomalilo) */
  function plateCheck(onlyKeys) { if (onlyKeys) return plateCheck0(onlyKeys); const sig = libId(L()) + '|' + JSON.stringify(SPS.SP.list); if (PCC && PCC.sig === sig) return PCC.v; const v = plateCheck0(); PCC = {sig, v}; return v; }
  function plateCheck0(onlyKeys) { const Lb = L(), out = [], placed = [];
    SPS.SP.list.forEach(s => { if (!s.t || onlyKeys && !onlyKeys.has(s.key)) return; const c0 = byKey[s.key], ty = Lb.ty[s.t]; if (!c0 || !ty || c0.kd === 'kv') return; const c = cOf(s, c0);
      const tyX = s.lv ? tyHalf(ty, Lb, c.kd, s.lv) : ty, QF = c.kd === 'ul' ? platesFitAll(tyX, c) : typePc(tyX, Lb, c.kd), NW = []; NEARL = nearEls(c.at, 400);
      QF.forEach((q, qi) => { const pr = Lb.pr[q.pr]; if (!pr || (pr.k !== 'uhol' && pr.k !== 'spojka')) return; if (c.kd === 'vv' && pr.k === 'uhol') q = vvUholQ(q, c, pr); if (c.kd === 'vv' && pr.k === 'spojka' && KIND(c) === 'vv|v') { q = spojkaVV(tyX, q, c, Lb, false).q; NEARL = nearEls(c.at, 400); }
        const arms = plateArms(q, c, pr);
        const msgs = []; { const w = UWIDE.get(c.key); if (w && qi === 0) msgs.push(w.end ? `druhý uholník sa z druhej strany nezmestí – väzník je blízko KONCA POMÚRNICE (od boku väzníka po koniec ${w.room} mm, rameno uholníka ${w.arm} mm); oba sú z jednej strany` : `druhý uholník sa z druhej strany nezmestí na pomúrnicu – treba ŠIRŠIU POMÚRNICU (aspoň ${w.need} mm, teraz ${w.now} mm)`); }
        arms.forEach(A => { const air = armAir(A), inw = A.S.filter(o => inEl(o.front)).length;
          if (air === 9) msgs.push(A.n + ' nedosadá na drevo (vo vzduchu)'); else if (air) msgs.push(A.n + ' presahuje hranu dreva (' + air + ' z 9 bodov vo vzduchu)');
          if (inw) msgs.push(A.n + ' je v dreve (prekrýva iný prvok)'); });
        const inf = q.gp ? ['zvislé rameno leží na styčníkovom plechu (podložené o 1,2 mm) – klince sa cez plech nastrelia'] : [];
        if (pr.k === 'uhol') { const Dq = norm(pcResolve(q, c).D), acc = arms[0].S.filter(o => inEl(add(o.front, mul(Dq, -60)))).length; if (acc > 1) msgs.push('zvislé rameno je na stavbe ťažko prístupné (do 60 mm pred ním je drevo)');
          const nw = nailsW(q, c, pr), tt = 2 * (c.w2 || 22.5), dn = nw.np.d || 4, pen = (nw.np.l || 40) - (pr.t || 2);
          if (pen < 6 * dn) msgs.push(`klinec kotví len ${Math.round(pen)} mm (min. 6d = ${6 * dn})`);
          { const eb = edgeBad(nw); if (eb) msgs.push(`${eb} ${eb === 1 ? 'klinec' : 'klince'} na pomúrnici bližšie k hrane než 5d = ${5 * dn} mm`); }
          NW.forEach(o => { if (dot(o.D, nw.D) > -0.5 || tt - pen > 4 * dn) return; const S = ec5Sp(dn), S0 = ec5Sp(dn, 0); let md = null;      /* EC5 8.3.1.1(7): t − t2 ≤ 4d → hroty sa v strede nesmú prekrývať → klince oboch strán ako jedna skupina: pozdĺž vlákien a1 = 0,7·10d alebo naprieč a2 = 0,7·5d (tab. 8.2, 8.3.1.4) */ nw.A.forEach(a2 => o.A.forEach(b2 => { const r = sub(a2, b2), dl = Math.abs(dot(r, c.X)), dz = Math.abs(r[2]); if (dl < S0.a1 - 0.1 && dz < S.a2 - 0.1 && (!md || dl < md.dl)) md = {dl, dz}; }));
            if (md) msgs.push(`klince z oboch strán sa v páse ${Math.round(tt)} mm stretávajú: hroty idú ${Math.round(tt - 2 * pen) < 0 ? 'cez seba o ' + Math.round(2 * pen - tt) + ' mm' : 'tesne'}, pozdĺž pásu ${Math.round(md.dl)} mm (treba ≥ ${Math.round(S0.a1)}) a výškovo ${Math.round(md.dz)} mm (treba ≥ ${Math.round(S.a2)}) – EC5 8.3.1.1(7)`); });
          NW.push(nw); }
        const box = new THREE.Box3(); arms.forEach(A => A.S.forEach(o => { box.expandByPoint(new THREE.Vector3(...o.back)); box.expandByPoint(new THREE.Vector3(...o.front)); }));
        const hit = placed.find(o => o.s !== s.id && armsOverlap(o.arms, arms)); if (hit) msgs.push('prekrýva sa s plechom ' + hit.t);
        placed.push({s: s.id, t: s.t, box, arms});
        out.push({id: s.id, t: s.t, key: s.key, nm: pr.sk + ' · ' + s.t + ' · ' + cDesc(c0), ok: !msgs.length, msg: msgs.concat(typeof inf !== 'undefined' ? inf : []).join('; ')}); }); });
    NEARL = null; return out; }
  // ---------------------------------------------------------------- DRUH UZLA (čo sa stretá) – podľa neho sa ponúkajú len vhodné detaily
  const subOf = c => SIT.sub(c);      /* miesta.js */
  function angOf(c) { const p = c.key.split(':'), A = R.sol[+p[1]], H = R.sol[+p[3]]; return A && H ? Math.round(Math.acos(Math.min(1, Math.abs(A.u[0] * H.u[0] + A.u[1] * H.u[1]))) * 180 / Math.PI) : 0; }
  function cDesc(c) { if (!c) return ''; const sb = subOf(c); if (c.kd === 'ul') return `${c.tm} na pomúrnici – ${sb === 'kon' ? 'koncová podpora' : 'stredná podpora'}`;
    if (c.kd === 'vv') return `${c.tm} na ${c.host} – ${sb === 'kolmo' ? 'námetok kolmo (klasický)' : `námetok šikmo na nárožnom (${angOf(c)}°)`}`; if (c.kd === 'zw') return c.sub === 'v' ? `zavetrovací väzník ${c.tm} – ${c.nT}× THT` : `${c.tm} pri ${c.host} – 1 THT`; return `zavetrenie na ${c.tm}`; }
  // detail nie je viazaný na druh uzla (používateľ: „dalo sa to použiť aj inde a malo to svoj zmysel“) – ponúka sa všetko, len kotvenie patrí na pomúrnicu
  const fits = (ty, c) => (ty.kd === '*' || ty.kd === c.kd || ty.kd !== 'ul' || c.kd === 'ul') && !(symFam(ty, L()) === 'kotva' && c.kd !== 'ul');
  const htFit = (ty, c) => { const h = htOf(ty); if (c.kd !== 'vv' && c.kd !== 'ul') return 0; const pick = c.kd === 'ul' ? 'd' : SPS.elPick; return pick && h ? (h === pick || h === 'hd' ? 1 : 0) : ty.kd === c.kd ? 0.5 : 0; };
  function nodeTypes(c) { const Lb = L(), sk = sameKey(c), used = {}; SPS.SP.list.forEach(s => { if (!s.t) return; const q = byKey[s.key]; if (q && sameKey(q) === sk) used[s.t] = (used[s.t] || 0) + 1; else if (q && subOf(q) === subOf(c) && q.kd === c.kd) used[s.t] = (used[s.t] || 0) + 0.01; });
    return typeList(Lb).filter(t => fits(t, c)).sort((a, b) => (used[b.id] || 0) - (used[a.id] || 0) || htFit(b, c) - htFit(a, c) || (b.sub === subOf(c) ? 1 : 0) - (a.sub === subOf(c) ? 1 : 0) || a.id.localeCompare(b.id, 'sk', {numeric: true})).map(t => ({t, n: used[t.id] || 0})).reduce((acc, x, i, A) => { if (i) return acc;      // rozmanitosť: použité najprv, potom najlepší z každej skupiny (kotva, THT, uhoľník, …), až potom zvyšok (používateľ: „chýba detail uhoľníka“)
      const U = A.filter(o => o.n >= 1), seen = new Set(U.map(o => o.t.g)), cap = g => c.kd === 'ul' && g === 'D' ? 2 : 1, nG = {}, first = A.filter(o => o.n < 1 && !seen.has(o.t.g) && (nG[o.t.g] = (nG[o.t.g] || 0) + 1) <= cap(o.t.g)), rest = A.filter(o => !U.includes(o) && !first.includes(o)), GP = c.kd === 'ul' ? 'ADBHE' : c.kd === 'vv' ? 'BEDH' : c.kd === 'kv' ? 'EB' : 'FCB', gr = o => { const k = GP.indexOf(o.t.g); return k < 0 ? 9 : k; };
      first.sort((a, b) => gr(a) - gr(b)); return U.concat(first, rest); }, []); }
  // KOTVENIE POMÚRNICE (štandard A01 – používateľ 30. 11.): kotva v strede poľa (pole = medzera medzi dvoma väzníkmi na pomúrnici);
  // ľahká krytina (≤ 0,45 kN/m² na horný pás) = každé pole, ťažšia = každé druhé; za posledným väzníkom 300 mm od väzníka, najďalej po min. vzdialenosť od konca pomúrnice (a3 = max(7d, 80) mm)
  function genA01(heavy, tId) { const Lb = L(), ty = Lb.ty[tId || 'A01']; if (!ty) return []; const kp = ty.it.map(q => Lb.pr[q.pr]).find(p => p && (p.k === 'kotva' || p.k === 'tyc')) || {d: 12}, d = kp.d || 12, endMin = Math.max(7 * d, 80), out = [];
    plateRuns(platesOf(R)).forEach(p => { const D = [p.B[0] - p.A[0], p.B[1] - p.A[1]], Lp = Math.hypot(D[0], D[1]) || 1, e = [D[0] / Lp, D[1] / Lp];
      const T = C.filter(c => c.kd === 'ul' && p.ids.includes(+c.key.split(':')[2])).map(c => ({c, s: (c.at[0] - p.A[0]) * e[0] + (c.at[1] - p.A[1]) * e[1], h: (c.w2 || 22.5) / Math.max(0.3, Math.abs(c.X[0] * e[0] + c.X[1] * e[1]) < 0.99 ? Math.sqrt(1 - Math.pow(c.X[0] * e[0] + c.X[1] * e[1], 2)) : 1)})).sort((a, b) => a.s - b.s);
      if (!T.length) return; const nn = [-e[1], e[0]];
      // väzník položený POZDĹŽ pomúrnice (štítový / bočný – používateľ 30. 11.): kotva nie pod ním, ale vedľa neho na voľnej časti pomúrnice,
      // s rezervou na uhoľník z boku väzníka (rameno ~70 mm), aby kotva s ním nekolidovala
      const AL = []; R.sol.forEach(S => { if (Math.abs(S.u[0] * e[0] + S.u[1] * e[1]) < 0.97) return; let s0 = 1e9, s1 = -1e9, v0 = 1e9, v1 = -1e9, zb = 1e9;
        S.members.forEach(m => m.V.forEach(v => { const w = toWorld(S, v), rx = w[0] - p.A[0], ry = w[1] - p.A[1], ss = rx * e[0] + ry * e[1], vv = rx * nn[0] + ry * nn[1]; s0 = Math.min(s0, ss); s1 = Math.max(s1, ss); v0 = Math.min(v0, vv); v1 = Math.max(v1, vv); zb = Math.min(zb, w[2]); }));
        if (v1 < -p.hw - 5 || v0 > p.hw + 5 || Math.abs(zb - p.top) > 150 || s1 < 0 || s0 > Lp) return; AL.push({s0, s1, v0, v1}); });
      const wsh = ty.it.map(q => Lb.pr[q.pr]).find(p2 => p2 && p2.k === 'pod'), rW = ((wsh && wsh.w) || d * 4) / 2;
      const eSh = Math.max(0, Math.max(SPP.a01.edgeD * d, rW + 5) - rW - 5), lat = sv => { const F2 = AL.filter(f => sv > f.s0 - 30 && sv < f.s1 + 30); if (!F2.length) return {v: 0}; let free = [[-p.hw + eSh, p.hw - eSh]];      /* kotva najmenej SPP.a01.edgeD·d od okraja pomúrnice (2. 12.: „veľmi na kraji reziva“) */
        F2.forEach(f => { free = free.flatMap(([a2, b2]) => { const o = []; if (f.v0 - 3 > a2) o.push([a2, Math.min(b2, f.v0 - 3)]); if (f.v1 + 3 < b2) o.push([Math.max(a2, f.v1 + 3), b2]); return o.filter(x => x[1] - x[0] > 0); }); });
        let best = null; free.forEach(([a2, b2]) => { const w = b2 - a2; if (w < 2 * rW + 10) return; const nearT = F2.some(f => Math.abs(f.v1 + 3 - a2) < 1) ? a2 : F2.some(f => Math.abs(f.v0 - 3 - b2) < 1) ? b2 : null;
          let v, ok = true; if (nearT != null) { const want = nearT === a2 ? a2 + 75 + rW : b2 - 75 - rW; v = Math.max(a2 + rW + 5, Math.min(b2 - rW - 5, want)); ok = Math.abs(v - want) < 1; } else v = (a2 + b2) / 2;
          const sc = (ok ? 0 : 100) - w; if (!best || sc < best.sc) best = {sc, v, ok}; }); return best ? {v: best.v, side: true, ok: best.ok} : {v: 0, blocked: true}; };
      const at = (s, c, why) => { const L2 = lat(s); if (L2.blocked) return; const M = [p.A[0] + e[0] * s + nn[0] * L2.v, p.A[1] + e[1] * s + nn[1] * L2.v, p.top], P0 = typeCenter(ty, c, Lb), r = [M[0] - P0[0], M[1] - P0[1]]; out.push({key: c.key, dp: [Math.round((r[0] * c.X[0] + r[1] * c.X[1]) * 2) / 2, Math.round((r[0] * c.Y[0] + r[1] * c.Y[1]) * 2) / 2, 0], s, pi: p.i, why: why + (L2.side ? (L2.ok ? ' vedľa väzníka' : ' vedľa väzníka – málo miesta na uhoľník') : '')}); };
      const F = []; for (let i = 0; i + 1 < T.length; i++) { const a = T[i], b = T[i + 1]; if (b.s - a.s - a.h - b.h > 120) F.push({a, b, s: (a.s + b.s) / 2}); }      // pole = medzera väčšia než 120 mm (dvojitý väzník nie je pole)
      F.forEach((f, i) => { if (heavy && i % 2) return; at(f.s, f.a.c, 'pole'); });
      // konce pomúrnice za posledným väzníkom
      // keď za krajným väzníkom nie je miesto (pomúrnica končí tesne za ním), koniec pomúrnice sa ukotví dodatočnou kotvou v krajnom poli tesne pri väzníku
      // (cez uhoľník KPL 4 to nejde – jeho otvor Ø11 je pre M10, kotva M12 potrebuje Ø13); odstup = hrúbka väzníka + rameno uhoľníka 70 + podložka + 10 mm
      [[T[0], -1, T[0].s, T[1]], [T[T.length - 1], 1, Lp - T[T.length - 1].s, T[T.length - 2]]].forEach(([t, sg, over, nb]) => { const room = over - endMin; if (room >= t.h + 40) { at(t.s + sg * Math.min(300, room), t.c, 'koniec'); return; }
        if (!nb) return; const x = Math.max(150, t.h + 70 + rW + 10), sN = t.s - sg * x; if (Math.abs(nb.s - sN) < nb.h + 70 + rW + 10) return;
        if (out.some(o => o.pi === p.i && (Math.abs(o.s - sN) < 2 * rW + 60 || o.s > Math.min(nb.s, t.s) && o.s < Math.max(nb.s, t.s) && Math.abs(o.s - t.s) <= 700))) return;      /* krajné pole už má kotvu v strede do 700 mm od konca → stačí tá (používateľ 30. 11.: „prečo dve a nie na stred?“) */ at(sN, t.c, 'koniec – v krajnom poli pri väzníku'); }); });
    return out; }
  // náhľad (oranžový) má aj symbol – oranžovo, aby bolo vidno, kam pôjde nový spoj (používateľ 30. 11.: „chýbajú symboly“)
  function ghostSym(ty, c) { if (SPS.nosym) return; const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: symTex(ty, '#B8475E'), depthTest: false, transparent: true, sizeAttenuation: false})); const ce = c.kd === 'vv' ? vvSymP(c) : ty && ty.it ? typeCenter(ty, c, L()) : c.at; sp.position.set(ce[0] / 1000, ce[1] / 1000, (c.kd === 'ul' ? (c.at[2] || 0) + 150 : (ce[2] != null ? ce[2] : c.at[2] || 0) + 85) / 1000); sp.scale.set(.015, .015, 1); sp.renderOrder = 11; ghost.add(sp); }
  function previewGen(t, list) { clear(ghost); const ty = L().ty[t]; if (!ty) { need(); return; } const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.9, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6});
    list.forEach(g => { const c = byKey[g.key]; if (c) { const cc = cOf({dp: g.dp}, c); typeShapesFit(ty, cc, L(), false).forEach(x => ghost.add(new THREE.Mesh(x.g, m))); ghostSym(ty, cc); } }); need(); }
  function previewTypes(ids, key) { clear(ghost); const c = byKey[key]; if (!c) { need(); return; } const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6}); ids.forEach(id => { const ty = L().ty[id]; if (ty) { typeShapesFit(ty, c, L(), true).forEach(x => ghost.add(new THREE.Mesh(x.g, m))); ghostSym(ty, c); } }); need(); }
  setKind(SIT.kind);      /* 12. 12.: situácia miesta je v miesta.js – rovnaká pre 2D aj 3D */
  function previewType(id, key) { clear(ghost); const c = byKey[key], ty = L().ty[id]; if (!c || !ty) { need(); return; } const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6}); typeShapesFit(ty, c, L(), true).forEach(x => ghost.add(new THREE.Mesh(x.g, m))); ghostSym(ty, c); need(); }
  // ---------------------------------------------------------------- PRVOK NAJPRV (používateľ: „kliknem na drevený prvok – ak označím námetok, ukážu sa len detaily pre námetok“)
  // THT V UZLE NÁMETKU NA SKUTOČNOM PRÚTE (montážny návod C01–C03): bok skutočného pásu z MXF, skutočný koniec pásu na tej strane (lúč), hlava 60 mm od konca,
  // šikmo 45° v pôdoryse k hostiteľovi; strana = tá, kde je pri konci viac dreva. Ostatné kusy podľa rámu miesta.
  const rcF = new THREE.Raycaster(), VVC = new Map(), VVS = new Map(), SEGS = [];      // SEGS = už umiestnené skrutky (aby sa z dvoch strán nekrížili)
  // PAMÄŤ POLÔH THT MEDZI NAČÍTANIAMI (výkon 1. 12.: hľadanie polôh pri načítaní trvalo desiatky sekúnd). Kľúč = zákazka + pravidlá (SPP) + geometria strechy;
  // zmena pravidiel, strechy alebo algoritmu ('alg5' – zvýšiť pri zmene vvScrew!) = nový výpočet. Jedna položka na zákazku (VELKOST.md: nič neukladať dvakrát), ~desiatky kB.
  const VVK = (() => { let h = 0; const t = 'alg17|' + JSON.stringify(SPP) + '|' + R.sol.map(S => S.tm + (S.P0 || []).map(v => Math.round(v)).join(',')).join(';'); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return 'lnsvz_vvc_' + (SPS.zk || '') + '_' + (h >>> 0).toString(36); })();
  try { Object.keys(localStorage).forEach(k => { if (k.startsWith('lnsvz_vvc_' + (SPS.zk || '') + '_') && k !== VVK) localStorage.removeItem(k); });
    const o = JSON.parse(localStorage.getItem(VVK) || 'null'); if (o) Object.entries(o).forEach(([ck, v]) => { VVC.set(ck, v); if (v) SEGS.push({ck, A: v.P, B: add(v.P, mul(v.D, v.l || 100)), d: v.d || 6}); }); } catch (e) { /* bez pamäte */ }
  let vvSaveT = 0; const vvSave = () => { clearTimeout(vvSaveT); vvSaveT = setTimeout(() => { try { const o = {}; VVC.forEach((v, k) => { o[k] = v && {P: v.P.map(x => Math.round(x * 10) / 10), D: v.D.map(x => Math.round(x * 1e5) / 1e5), R: v.R.map(x => Math.round(x * 1e5) / 1e5), sc: Math.round(v.sc || 0), l: v.l, d: v.d}; }); localStorage.setItem(VVK, JSON.stringify(o)); } catch (e) { /* plné úložisko */ } }, 2000); };
  function segDist(p1, q1, p2, q2) { const d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p1, p2), a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r); let s0, t0; const c0 = dot(d1, r), b = dot(d1, d2), den = a * e - b * b;
    s0 = den > 1e-9 ? Math.min(1, Math.max(0, (b * f - c0 * e) / den)) : 0; t0 = (b * s0 + f) / e; if (t0 < 0) { t0 = 0; s0 = Math.min(1, Math.max(0, -c0 / a)); } else if (t0 > 1) { t0 = 1; s0 = Math.min(1, Math.max(0, (b - c0) / a)); }
    return Math.hypot(...sub(add(p1, mul(d1, s0)), add(p2, mul(d2, t0)))); }
  // PARTNER ROHOVÉHO NÁMETKU = zrkadlový námetok z DRUHEJ strany hostiteľa s podobným uhlom, najbližší.
  // Nie „prvý do 300 mm“ – pri PN sa v jednom mieste stretajú 4 námetky (N1, N2 z oboch strán) a prvý nájdený býval z tej istej strany / iný typ
  // → zlá striedačka aj strana (poučenie 30. 11.: dobré boli len miesta, kde sa stretajú presne dva námetky).
  const SIGC = new Map();      // SIGC = riešenie pre podpis uzla (rovnaký uzol = rovnaké skrutky)
  const vvPartner = c => SIT.partner(c);      /* miesta.js */
  // DIAGNOSTIKA: úplné prehľadanie polôh THT pre jedno miesto (všetky výšky, strany, odsadenia, uhly, sklony, dĺžky) – čo je fyzicky možné pri pravidlách
  function vvBrute(key, lv, Ls = [100, 120, 140, 160], offMin = 90) { const c = byKey[key]; if (!c) return null; const Z = [0, 0, 1], z0 = lv === 't' ? c.zT : 0; if (z0 == null) return null; const hh = lv === 't' ? (c.hT || 120) : (c.hB || 120);
    const mi = memberAt(c.k, add(add(c.at, mul(c.X, -120)), mul(Z, z0 + hh / 2))); if (mi == null) return null; const el = {t: 'm', k: c.k, mi}, F = elFrame(R, el), mesh = pickEl.find(m => m.userData.el.t === 'm' && m.userData.el.k === c.k && m.userData.el.mi === mi); if (!F || !mesh) return null;
    const s0 = dot(F.U, c.X) >= 0 ? 1 : -1, hostK = +c.key.split(':')[3], res = {}, d = 6, NB = nearEls(c.at, 900); let n = 0;
    for (let fz = 0.15; fz <= 0.851; fz += 0.05) { const lo = F.loc(add(add(c.at, mul(c.X, -150)), mul(Z, z0 + fz * hh))); if (lv === 't') lo[1] = F.B[1][0] + fz * (F.B[1][1] - F.B[1][0]);
      for (const sg of [1, -1]) { const l0 = lo.slice(); l0[2] = (sg > 0 ? F.B[2][1] : F.B[2][0]) - sg * 4; const Ow = F.w(l0); rcF.set(new THREE.Vector3(Ow[0] / 1000, Ow[1] / 1000, Ow[2] / 1000), new THREE.Vector3(...mul(F.U, s0))); rcF.far = 0.6; const h = rcF.intersectObject(mesh, false)[0]; if (!h) continue; const de = h.distance * 1000;
        for (let off = offMin; off <= 220; off += 10) { const l = lo.slice(); l[0] += s0 * (de - off); l[2] = sg > 0 ? F.B[2][1] : F.B[2][0]; const P = F.w(l);
          for (let ang = 10; ang <= 85; ang += 5) for (let tl = -45; tl <= 45; tl += 5) { const ar = ang * Math.PI / 180, tr = tl * Math.PI / 180, D0 = norm(add(mul(F.U, s0 * Math.cos(ar)), mul(F.N, -sg * Math.sin(ar)))), D = norm(add(mul(D0, Math.cos(tr)), mul(F.V, Math.sin(tr)))), W = E.woodAlong(P, D, el, NB); n++;
            if (!W || !W.nx || W.nx.el.t !== 'm' || W.nx.el.k !== hostK || W.nx.gap > SPP.vv.gapMax || (W.t0 || 0) > SPP.vv.headGapMax) continue;
            Ls.forEach(L0 => { const out = L0 - (W.th + W.nx.gap + W.nx.to), emb = Math.min(W.nx.to, L0 - W.th - W.nx.gap); if (out > -SPP.vv.tipCover) return; if (emb >= SPP.vv.embMinD * d) (res['ok' + L0] = res['ok' + L0] || []).push([P, add(P, mul(D, L0))]); const r = res[L0]; if (!r || emb > r.emb) res[L0] = {emb: Math.round(emb), fz: Math.round(fz * 100) / 100, sg, off, ang, tl, th: Math.round(W.th)}; }); } } } }
    return {n, res}; }
  function vvScrew(c, q) { const Z = [0, 0, 1], lv = q.lv || 'd', z0 = lv === 't' ? (c.zT != null ? c.zT : null) : 0; if (z0 == null) return null; const hh = lv === 't' ? (c.hT || 120) : (c.hB || 120); let fz = q.fz != null ? q.fz : 0.5;
    const mi = memberAt(c.k, add(add(c.at, mul(c.X, -120)), mul(Z, z0 + hh / 2))); if (mi == null) { if (window.__vvlog) window.__vvlog.push({k: c.key, lv, nomi: 1}); return null; } const el = {t: 'm', k: c.k, mi}, F = elFrame(R, el), mesh = pickEl.find(m => m.userData.el.t === 'm' && m.userData.el.k === c.k && m.userData.el.mi === mi); if (!F || !mesh) { if (window.__vvlog) window.__vvlog.push({k: c.key, lv, nomesh: 1}); return null; }
    const s0 = dot(F.U, c.X) >= 0 ? 1 : -1;
    const pr = L().pr[q.pr] || {}, Ls = pr.l || 100, d = pr.d || 6, ck = c.key + '|' + q.lv + '|' + (q.fz || 0) + '|' + q.pr; if (VVC.has(ck)) return VVC.get(ck);
    // HĽADANIE POLOHY BEZ VYČNIEVANIA: strana × výška v páse × odsadenie od konca × uhol v pôdoryse, skutočné drevo lúčom.
    // Pri nároží idú THT z jednej strany námetku do nárožáka (používateľ 30. 11.) – obe skrutky jedného pásu z tej istej strany, druhá sa posunie výškou.
    const hostK = +c.key.split(':')[3], sk = c.key + '|' + lv, side0 = VVS.get(sk); let best = null;
    // rohové námetky (dva námetky do jedného miesta nárožáka z oboch strán): 2 THT hore + 2 dole z jednej strany, druhý námetok to isté zrkadlovo (používateľ 30. 11.)
    const pa = vvPartner(c), hx = pa ? add(c.X, pa.X) : null, hOk = sg => !hx || dot(mul(F.N, sg), hx) >= 0;
    // rohové námetky NA STRIEDAČKU po výške (používateľ 30. 11.: „s jednej strany jedna, nad tým z druhej, potom zase z prvej…“): pri 2 skrutkách v páse 4 polohy 1/5…4/5 – námetok A 1. a 3., námetok B 2. a 4.
    if (pa && SPP.vv.cornerStagger) { const per = Math.abs(fz - 0.5) < 0.01 ? 1 : 2, k2 = per > 1 ? (fz < 0.5 ? 0 : 1) : 0, rk = c.key < pa.key ? 0 : 1; fz = SPP.vv.fzLo + (SPP.vv.fzHi - SPP.vv.fzLo) * (2 * k2 + rk) / Math.max(1, 2 * per - 1); }
    const FZ = pa && SPP.vv.cornerStagger ? [fz, fz - SPP.vv.cornerFzStep, fz + SPP.vv.cornerFzStep] : [...new Set([fz, fz - 0.1, fz + 0.1, fz - 0.2, fz + 0.2].map(v => Math.round(Math.min(0.8, Math.max(0.2, v)) * 100) / 100))];
    // horný pás je šikmý: výška v páse sa berie kolmo na os pásu (F.V), nie zvislo – inak sa 150 mm od konca ocitne nad/pod pásom a skrutka nemá kam ísť
    // BOČNÝ ODSTUP: 4 lúče rovnobežne s osou vo vzdialenosti d/2 + 1 mm – všetky musia skončiť v hostiteľovi aspoň 1 mm pod povrchom
    // (1. 12.: na nároží sa drevo zužuje, hrot vyšiel bočnou stenou, hoci po osi bol „v dreve“)
    const sideOk = (P, D) => { const a = Math.abs(D[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], u = norm(cross(D, a)), v = norm(cross(D, u)), r = d / 2 + SPP.vv.sideClear, HM = NV.filter(m => m.userData.el.t === 'm' && m.userData.el.k === hostK);
      // hrot posunutý o polomer do 4 strán musí ležať VNÚTRI hostiteľa: lúč z tohto bodu ďalej po osi pretne povrch hostiteľa nepárny počet krát a prvý raz najskôr po 1 mm
      return [u, mul(u, -1), v, mul(v, -1)].every(e => { const T = add(add(P, mul(D, Ls)), mul(e, r)); rcF.set(new THREE.Vector3(T[0] / 1000, T[1] / 1000, T[2] / 1000), new THREE.Vector3(...D)); rcF.far = 0.5; const H = rcF.intersectObjects(HM, false);
        const ok = H.length % 2 === 1 && H[0].distance * 1000 >= 1; if (!ok && window.__sidelog) window.__sidelog.push(c.key + ' hits=' + H.length + ' d0=' + (H[0] ? (H[0].distance * 1000).toFixed(1) : '-')); return ok; }); };
    const NV = nearEls(c.at, 500), SEGn = SEGS.filter(g => Math.hypot(g.A[0] - c.at[0], g.A[1] - c.at[1], g.A[2] - c.at[2]) < 600);      /* len skrutky v okolí (výkon) */
    const search = (OFFS, TILTS, FZS = FZ, A0 = SPP.vv.angMin, A1 = SPP.vv.angMax, AS = 5) => FZS.forEach(fz2 => { const lo = F.loc(add(add(c.at, mul(c.X, -150)), mul(Z, z0 + fz2 * hh))); lo[1] = F.B[1][0] + fz2 * (F.B[1][1] - F.B[1][0]);      /* OBA pásy rovnako: výška kolmo na os pásu v ráme prvku (1. 12.: dole bol iný princíp – svetová os z a výška hB, skrutky sa zbiehali) */
      const endOn = sg => { const l = lo.slice(); l[2] = (sg > 0 ? F.B[2][1] : F.B[2][0]) - sg * 4; const Ow = F.w(l), Dw = mul(F.U, s0); rcF.set(new THREE.Vector3(Ow[0] / 1000, Ow[1] / 1000, Ow[2] / 1000), new THREE.Vector3(...Dw)); rcF.far = 0.6; const h = rcF.intersectObject(mesh, false)[0]; return h ? h.distance * 1000 : null; };
      [1, -1].forEach(sg => { const de = endOn(sg); if (de == null) return; OFFS.forEach(off => { const l = lo.slice(); l[0] += s0 * (de - off); l[2] = sg > 0 ? F.B[2][1] : F.B[2][0]; const P = F.w(l);
        for (let ang = A0; ang <= A1; ang += AS) for (const tl of TILTS) { const ar = ang * Math.PI / 180, tr = tl * Math.PI / 180, D0 = norm(add(mul(F.U, s0 * Math.cos(ar)), mul(F.N, -sg * Math.sin(ar)))), D = tl ? norm(add(mul(D0, Math.cos(tr)), mul(F.V, Math.sin(tr)))) : D0, W = E.woodAlong(P, D, el, NV); if (!W) continue;
          const nx = W.nx, inHost = nx && nx.el.t === 'm' && nx.el.k === hostK, reach = W.th + (nx ? nx.gap + nx.to : 0), out = Ls - reach, emb = nx ? Math.min(nx.to, Ls - W.th - nx.gap) : 0;
          const B0 = add(P, mul(D, Ls)), clash = SEGn.some(g => g.ck !== ck && segDist(P, B0, g.A, g.B) < (g.ck.startsWith(c.key + '|') || (pa && g.ck.startsWith(pa.key + '|')) || +g.ck.split('|')[0].split(':')[3] === hostK ? SPP.vv.minGapD * d : (d + g.d) / 2 + 3));      // skrutky toho istého spoja / rohovej dvojice od seba aspoň 5d (nie dve tesne vedľa seba)
          const gap = nx ? nx.gap : 99, t0 = W.t0 || 0;      // gap = vzduch medzi námetkom a hostiteľom po osi skrutky, t0 = hlava nad drevom (vstup mimo dreva)
          const sc = (out > -SPP.vv.tipCover ? 1000 + (out + SPP.vv.tipCover) * 20 : 0) + (!nx ? 3000 : 0) + (clash ? 2500 : 0) + (nx && !inHost ? 1500 : 0) + (gap > SPP.vv.gapMax ? 1000 + gap * 50 : 0) + (t0 > SPP.vv.headGapMax ? 1000 + t0 * 50 : 0) + (emb < SPP.vv.embMinD * d ? 600 + (SPP.vv.embMinD * d - emb) * 5 : 0) + Math.abs(ang - SPP.vv.angPref) * 2 + Math.abs(tl) * SPP.vv.tiltPen + Math.abs(off - SPP.vv.offPref) * 1.5 + Math.abs(fz2 - fz) * 300 + (side0 != null && side0 !== sg ? SPP.vv.sidePen : 0) + (hOk(sg) ? 0 : SPP.vv.outerSidePen);
          let sc2 = sc; if (sc < 600 && (!best || sc < best.sc) && !sideOk(P, D)) sc2 += 1000;      /* bočné vytŕčanie hrotu (1. 12.) – len pre kandidáta, ktorý by vyhral (výkon) */
          if (!best || sc2 < best.sc) best = {sc: sc2, P, D, sg, out, off, fz2, ang, tl, emb, nx: !!nx, clash, inHost, gap: Math.round(gap * 10) / 10, t0: Math.round(t0 * 10) / 10, th: Math.round(W.th), side: side0 != null && side0 !== sg, hok: hOk(sg), de: Math.round(de)}; } }); }); });
    // 1. bežné hľadanie (vodorovne); 2. keď nič nevyhovuje pravidlám (sk. ≥ 600), rozšírené: viac odsadení a sklon skrutky vo výške pásu (poučenie 30. 11.: najprv preveriť všetky možnosti, až potom meniť skrutku)
    // ROVNAKÝ UZOL = ROVNAKÉ SKRUTKY (1. 12.: „pri každom rovnakom uzle sú inak“): podpis uzla = typ námetku > typ hostiteľa, úroveň, poloha skrutky v type, kus,
    // uhol námetku k hostiteľovi (po 5°), typ partnera. Prvé vyhovujúce riešenie sa zapamätá (odsadenie, uhol, sklon, výška) a pri ďalšom rovnakom uzle sa použije, ak vyhovuje.
    const sig = (() => { const H = R.sol[hostK]; const u = H && H.u ? H.u : [1, 0], a = Math.round(Math.acos(Math.min(1, Math.abs(u[0] * c.X[0] + u[1] * c.X[1]) / (Math.hypot(u[0], u[1]) || 1))) * 57.3 / 5) * 5;
      return [c.tm, c.host, lv, q.pr, a, pa ? pa.tm : '-'].join('|'); })();      /* bez roly A/B a bez poradia skrutky: oba námetky dvojice aj obe skrutky v páse rovnako (zrkadlovo), líšia sa len výškou (striedačka) */
    const rec = SIGC.get(sig); if (rec) { search([rec.off], [rec.tl || 0], FZ, rec.ang, rec.ang); if (best && best.sc >= 600 && rec.ok) best = null; }      /* aj nevyhovujúci uzol vyzerá všade rovnako (označí ho Kontrola) */
    if (!best) search(SPP.vv.offEnd, [0]);
    if (best && !SIGC.has(sig)) SIGC.set(sig, {off: best.off, ang: best.ang, tl: best.tl || 0, fz2: best.fz2, ok: best.sc < 600});
    if (SPP.vv.stages >= 2 && (!best || best.sc >= 600)) search(SPP.vv.offExt, SPP.vv.tilts);
    // 3. stále nič: celá výška pásu (striedačka je prednosť, nie bezpečnosť – kolízie a rozostup 5d stráži clash)
    if (SPP.vv.stages >= 3 && (!best || best.sc >= 600)) search(SPP.vv.offExt, SPP.vv.tiltsAll, SPP.vv.fzAll, 10, 85, 10);
    // 4. stále nič: jemná mriežka (len pre zostávajúce zlé miesta – je ich málo, výkon OK)
    if (SPP.vv.stages >= 4 && (!best || best.sc >= 600)) search(SPP.vv.offFine, SPP.vv.tiltsFine, SPP.vv.fzFine, 10, 85, 5);
    if (best && side0 == null) VVS.set(sk, best.sg);
    if (window.__vvlog) window.__vvlog.push({k: c.key, lv, pr: q.pr, pa: pa ? pa.key : null, tm: c.tm, host: c.host, cs: Math.round(Math.acos(Math.min(1, Math.abs(dot(F.U, [c.X[0], c.X[1], 0]) / Math.hypot(F.U[0], F.U[1], 1e-9)))) * 57.3), b: best && Object.assign({}, best, {P: undefined, D: undefined})});
    const res = best ? {P: best.P, D: best.D, R: norm(cross(best.D, cross(Z, best.D))), sc: best.sc, l: Ls, d} : null; if (res) SEGS.push({ck, A: res.P, B: add(res.P, mul(res.D, Ls)), d}); VVC.set(ck, res); vvSave(); return res;
  }
  // KROKVOVÁ SPOJKA NA KRÍŽENÍ KROKVY S VÄZNÍKOM (kv): zvislá spoločná hrana v rohu medzi bokom krokvy a bokom horného pásu väzníka;
  // horný plech na boku krokvy (pozdĺž krokvy), spodný na boku pásu (pozdĺž väzníka). Ľavá = ľavý bok krokvy (pri pohľade v smere krokvy), pravá = pravý.
  // Plech ide na tú stranu väzníka, ktorá je k začiatku krokvy (zatiaľ jednotne – 1. 12.).
  // VÝBER NATOČENIA KOVANIA PODĽA DREVA (spojky): plech mimo dreva a s voľným priestorom z vonkajšej strany (nie medzi dvoma prvkami), klince v dreve
  const rcO = new THREE.Raycaster();
  function orientScore(sh, near) { const inside = P => { rcO.set(new THREE.Vector3(...P), new THREE.Vector3(0.5774, 0.5773, 0.5775)); rcO.far = 5; const cnt = {}; rcO.intersectObjects(near, false).forEach(h => { const k2 = JSON.stringify(h.object.userData.el); cnt[k2] = (cnt[k2] || 0) + 1; }); return Object.values(cnt).some(v => v % 2 === 1); };
    let sc = 0; sh.forEach(o => { o.g.computeBoundingBox(); const b = o.g.boundingBox, P = [(b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2];
      if (o.m === 'zinc') { if (inside(P)) { sc -= 10; return; } const pa = o.g.attributes.position; if (pa && pa.count >= 3) { const A = new THREE.Vector3().fromBufferAttribute(pa, 0), B = new THREE.Vector3().fromBufferAttribute(pa, 1), Cc = new THREE.Vector3().fromBufferAttribute(pa, 2), n = B.sub(A).cross(Cc.sub(A)).normalize().multiplyScalar(0.006);
          const s1 = inside([P[0] + n.x, P[1] + n.y, P[2] + n.z]), s2 = inside([P[0] - n.x, P[1] - n.y, P[2] - n.z]); sc += s1 && s2 ? -8 : (s1 || s2) ? 2 : -2; } }      /* jedna strana drevo (dosadá), druhá voľná; obe drevo = medzi dvoma prvkami */
      else { const ex = Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z); if (ex < 0.015) return; sc += inside(P) ? 1 : -3; } });      /* klinec: rozhoduje driek (hlava je vždy na plechu mimo dreva, hrot je krátky) */
    return sc; }
  // THT CEZ „UŠKO“ VALBOVÉHO NOSNÍKA (1. 12., fotky zo stavby): prvok väzníka hostK nad stykom vedľa cieľa → skrutky vodorovne kolmo na rovinu väzníka cez uško do cieľa
  // (nárožná krokva alebo horný pás nárožáka); záber v cieli ≥ 6d, hrot nevyjde, skrutky ≥ 5d od seba; null = uško nie je / nevyhovuje
  function earTHT(hostK, TF, at, uT0, nT0, w2, zLo, zHi, pr, n, zTar) { const inF = (F, P, m = 0) => { const l = F.loc(P); for (let j = 0; j < 3; j++) if (l[j] < F.B[j][0] + m || l[j] > F.B[j][1] - m) return false; return true; }, inT = (P, m) => TF.some(F => inF(F, P, m));
    const FT = pickEl.filter(me => me.userData.el.t === 'm' && me.userData.el.k === hostK).map(me => elFrame(R, me.userData.el)).filter(Boolean), uT = norm([uT0[0], uT0[1], 0]), nT = norm([nT0[0], nT0[1], 0]), L0 = pr.l || 100, dd = pr.d || 6, cand = [];
    if (FT[0]) { const F0 = FT[0], l0 = F0.loc(at), mid = (F0.B[2][0] + F0.B[2][1]) / 2; at = sub(at, mul(F0.N, l0[2] - mid)); at = [at[0], at[1], at[2]]; }      /* miesto styku do strednej roviny väzníka (koniec spodného pásu býva pri líci) */
    for (let sx = -220; sx <= 220; sx += 10) for (let dz = zLo; dz <= zHi; dz += 10) { const Pm = add(at, add(mul(uT, sx), [0, 0, dz])); const ear = FT.find(F => inF(F, Pm, 3)); if (!ear || inT(Pm, 0)) continue;
      [-1, 1].forEach(sd => { const D = mul(nT, sd), P0 = add(Pm, mul(nT, -sd * w2)); let inK = 0; for (let q = 2; q <= L0; q += 2) { const Q = add(P0, mul(D, q)); if (!inF(ear, Q) && inT(Q, 2)) inK += 2; }
        if (inK >= 6 * dd && inT(add(P0, mul(D, L0 + 4)), 1)) cand.push({P: P0, D, sx, dz, sc: inK - Math.abs(dz - (zTar != null ? zTar : zLo + 40)) * 0.05}); }); }
    if (!cand.length) return null; cand.sort((x, y) => y.sc - x.sc); const pick = []; cand.forEach(q => { if (pick.length < n && pick.every(p2 => Math.hypot(p2.sx - q.sx, p2.dz - q.dz) >= 5 * dd)) pick.push(q); }); return pick; }
  function apexTHT(c, pr, n) { const hk = +c.key.split(':')[3], Pk = add(c.at, [0, 0, 40]), mk = memberAt(c.k, Pk), mt = memberAt(hk, add(c.at, [0, 0, -15])); if (mk == null || mt == null) return null;
    const Fk = elFrame(R, {t: 'm', k: c.k, mi: mk}), Ft = elFrame(R, {t: 'm', k: hk, mi: mt}); if (!Fk || !Ft) return null; const Ax = norm([c.X[0], c.X[1], 0]), L0 = pr.l || 100, dd = pr.d || 6, ang = 60 * Math.PI / 180, out = [];
    const fit = (sg, a) => { const lk = Fk.loc(c.at); lk[2] = sg > 0 ? Fk.B[2][1] : Fk.B[2][0]; const S0 = Fk.w(lk), sd = Math.sign(dot(sub(S0, c.at), Fk.N)) || sg;
      const P = add([S0[0], S0[1], c.at[2] + 30], mul(Ax, a)), D = norm(add(mul(Fk.N, -sd * Math.cos(ang)), [0, 0, -Math.sin(ang)])); let m = 1e9;
      for (let q = 0.45; q <= 1.0001; q += 0.11) { const l = Ft.loc(add(P, mul(D, L0 * q))); for (let j = 0; j < 3; j++) m = Math.min(m, l[j] - Ft.B[j][0] - 6, Ft.B[j][1] - l[j] - 6); } return {P, D, m}; };
    for (let i = 0; i < n; i++) { const sg = i % 2 ? -1 : 1; let best = null; for (let a = -80; a <= 80; a += 5) { const f = fit(sg, a); if (!best || f.m > best.m) best = Object.assign(f, {a}); } if (!best || best.m < -6) return out.length ? out : null; out.push({P: best.P, D: best.D, R: norm(cross(best.D, Ax))}); }
    return out; }
  function kvShapes(ty, c, Lb, hi) { const out = [], Z = [0, 0, 1];
    // skutočné líca zo skutočnej geometrie prvkov (nie z w2 – krokva aj pás môžu byť hrubšie / viacvrstvové): F.N = normála roviny prvku, B[2] = hranice hrúbky
    const Fk = elFrame(R, {t: 'm', k: c.k, mi: 0}), mi = memberAt(c.hostK, add(c.at, [0, 0, -15])), Ft = mi != null ? elFrame(R, {t: 'm', k: c.hostK, mi}) : null; if (!Fk || !Ft) return out;
    (ty.it || []).forEach(it => { const pr = Lb.pr[it.pr]; if (pr && pr.k === 'tht') {      /* THT (nárožná krokva – valbový nosník, 1. 12.): z oboch bokov krokvy, 30 mm nad stykom, 60° dolu naprieč krokvou do horného pásu;
        poloha pozdĺž krokvy vybraná tak, aby celý driek pod stykom ostal v páse s najväčšou rezervou (pás ide šikmo pod krokvou), skrutky od seba ≥ 5d */
        const n = Math.min(it.n || 2, 4), Ax = norm([c.X[0], c.X[1], 0]), L0 = pr.l || 100, dd = pr.d || 6, ang = 60 * Math.PI / 180, used = [];
        const fit = (sg, a) => { const lk = Fk.loc(c.at); lk[2] = sg > 0 ? Fk.B[2][1] : Fk.B[2][0]; const S0 = Fk.w(lk), sd = Math.sign(dot(sub(S0, c.at), Fk.N)) || sg;
          const P = add([S0[0], S0[1], c.at[2] + 30], mul(Ax, a)), D = norm(add(mul(Fk.N, -sd * Math.cos(ang)), [0, 0, -Math.sin(ang)])); let m = 1e9;
          for (let q = 0.45; q <= 1.0001; q += 0.11) { const l = Ft.loc(add(P, mul(D, L0 * q))); for (let j = 0; j < 3; j++) m = Math.min(m, l[j] - Ft.B[j][0] - 6, Ft.B[j][1] - l[j] - 6); }
          return {P, D, m}; };
        /* VALBOVÝ NOSNÍK S „UŠKOM“ (1. 12.): keď má väzník pri nárožnej krokve prvok nad stykom (uško), THT idú vodorovne cez uško (kolmo na rovinu väzníka) do nárožnej krokvy */
        { const ear = earTHT(c.hostK, [Fk], c.at, c.uT, c.nT, c.w2T || 22.5, 20, 220, pr, n); c.nkEar = ear ? ear.length : 0; if (ear) { ear.forEach(q => out.push(...placeShape(pieceShape(pr, {hi}, Lb), q.P, q.D, [0, 0, 1]))); return; } }
        for (let i = 0; i < n; i++) { const sg = i % 2 ? -1 : 1; let best = null; for (let a = -60; a <= 60; a += 5) { if (used.some(u => u.sg === sg && Math.abs(u.a - a) < 5 * dd)) continue; const f = fit(sg, a); if (used.some(u => u.sg !== sg && Math.abs(u.a - a) < 5 * dd)) f.m -= 50; if (!best || f.m > best.m) best = Object.assign(f, {a}); }
          used.push({a: best.a, sg}); (c.nkm = c.nkm || []).push(Math.round(best.m)); out.push(...placeShape(pieceShape(pr, {hi}, Lb), best.P, best.D, norm(cross(best.D, Ax)))); } return; }
      if (!pr || pr.k !== 'spojka') return; const lr = (c.lrBlocked && pr.lr === c.lrBlocked) ? c.lr : (pr.lr || c.lr || 'L'),      /* nikdy na stranu, kde je iný prvok */ Yk = norm(cross(Z, c.X)), sK = lr === 'L' ? 1 : -1;
      const kOut = mul(Fk.N, Math.sign(dot(Fk.N, Yk)) * sK || 1), lk = Fk.loc(c.at); lk[2] = dot(kOut, Fk.N) > 0 ? Fk.B[2][1] : Fk.B[2][0]; const E0 = add(Fk.w(lk), [0, 0, c.at[2] - Fk.w(lk)[2]]);
      const nT = norm(c.nT), fT = -(dot(c.X, nT) > 0 ? -1 : 1), tOut = mul(Ft.N, Math.sign(dot(Ft.N, nT)) * fT || 1), lt = Ft.loc(c.at); lt[2] = dot(tOut, Ft.N) > 0 ? Ft.B[2][1] : Ft.B[2][0]; const Pt = Ft.w(lt);
      const den = dot(c.X, tOut) || 1e-6, E = add(E0, mul(c.X, dot(sub(Pt, E0), tOut) / den));
      // tvar spojky: ktorá strana hrany je plech a kam idú klince, overiť priamo na dreve – zo 4 možností (D ±, fx ±) sa vyberie tá, kde sú klince v dreve a plechy mimo dreva
      // (1. 12.: dva pokusy „podľa výpočtu“ dali plech v dreve a klince von – teraz rozhoduje skutočná kontrola)
      const inside = P => { rcA.set(new THREE.Vector3(...P), new THREE.Vector3(0.5774, 0.5773, 0.5775)); rcA.far = 5; const H = rcA.intersectObjects(NEARL || pickEl, false), cnt = {}; H.forEach(h => { const k2 = JSON.stringify(h.object.userData.el); cnt[k2] = (cnt[k2] || 0) + 1; }); return Object.values(cnt).some(v => v % 2 === 1); };
      const ctr = o => { o.g.computeBoundingBox(); const b = o.g.boundingBox; return [(b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2]; };
      const nl0 = NEARL; NEARL = nearEls(E, 500); let best = null; const KLN = (ty.it || []).reduce((n, x) => n + (Lb.pr[x.pr] && Lb.pr[x.pr].k === 'klin' ? (x.n || 1) : 0), 0) || 4;      /* klince podľa typu (LK: 20) */
      const npT = (ty.it || []).map(x => Lb.pr[x.pr]).find(p => p && p.k === 'klin');      /* klinec predpísaný v type (E03/E04: 8× Ø4×40) */
      const zEdge = (F, P, top) => { const l0 = F.loc(P), l1 = F.loc(add(P, [0, 0, 1])), dv = l1[1] - l0[1] || 1e-6, za = (F.B[1][0] - l0[1]) / dv, zb = (F.B[1][1] - l0[1]) / dv; return top ? Math.max(za, zb) : Math.min(za, zb); };      /* výška spodnej / hornej hrany prvku nad E v danom mieste (mm) */
      [[kOut, 1], [kOut, -1], [mul(kOut, -1), 1], [mul(kOut, -1), -1]].forEach(([D, fs]) => { const W = cross(Z, D), fx = (Math.sign(dot(W, tOut)) || 1) * fs;
        const eU = [10, 24.5].map(u => zEdge(Fk, add(E, mul(W, fx * u)), false)), eL = [10, 24.5].map(u => zEdge(Ft, add(E, mul(D, -u)), true));
        const sh = placeShape(pieceShape(pr, {hi, fx, kl: KLN, np: npT, eU, eL}, Lb), E, D, Z);
        const sc = orientScore(sh, NEARL); if (window.__kvlog) window.__kvlog.push({k: c.key, D: D.map(v => Math.round(v * 100) / 100), fs, sc, det: sh.map(o => (o.m || '?')[0] + (inside(ctr(o)) ? 'I' : 'o')).join('')}); if (!best || sc > best.sc) best = {sc, sh, D, fx, eU, eL}; }); c.kvSide = best ? best.D.map(v => Math.round(v * 100) / 100) : null;
      NEARL = nl0; for (let i = 0; i < (it.n || 1); i++) out.push(...(i ? placeShape(pieceShape(pr, {hi, fx: best.fx, kl: KLN, np: npT, eU: best.eU, eL: best.eL}, Lb), E, best.D, Z) : best.sh)); });
    return out; }
  // UHOLNÍK NÁMETOK – VALBOVÝ NOSNÍK (D05): strana, kde neprekryje uholníky D02 na pomúrnici do 0,5 m (1. 12.: N12 → V12 „prekrýva sa s plechom D02“)
  const VSIDE = new Map();
  function vvUholQ(q, c, pr) { if (!(KIND(c) === 'vv|v')) return q; const fl = x => Object.assign({}, x, {rf: [x.rf[0], x.rf[1] === 'w+' ? 'w-' : 'w+', x.rf[2]], d: (x.d || [0, 0, 0]).map(v => -v)});
    if (!VSIDE.has(c.key)) { const Lb = L(), others = []; SPS.SP.list.forEach(s2 => { const c2 = byKey[s2.key], t2 = s2.t && Lb.ty[s2.t]; if (!c2 || !t2 || c2.kd !== 'ul' || Math.hypot(c2.at[0] - c.at[0], c2.at[1] - c.at[1]) > 500) return; platesFitAll(t2, c2).forEach(q2 => { const p2 = Lb.pr[q2.pr]; if (p2 && p2.k === 'uhol') others.push(plateArms(q2, c2, p2)); }); });
      const hit = qq => others.some(A => armsOverlap(A, plateArms(qq, c, pr))); VSIDE.set(c.key, hit(q) && !hit(fl(q))); }
    return VSIDE.get(c.key) ? fl(q) : q; }
  /* ZAVETROVACÍ VÄZNÍK W (2. 12., SPP.zw): zvislý – THT cez krajné zvislice do susedných V (hlava na vnútornom líci zvislice), 1 THT hore šikmo cez horný pás, KPL 4 dole z vnútornej strany;
     ležiaci – 1 THT na miesto (hlava a smer uložené v mieste: c.at, c.D) */
  function zwShapes(ty, c, Lb, hi) { const out = [], cc = byKey[c.key] || c, it = (ty.it || []).map(q => Lb.pr[q.pr]).filter(Boolean), pT = it.find(p => p.k === 'tht'), pU = it.find(p => p.k === 'uhol'), Z = SPP.zw, o0 = hi ? {hi: 1} : {};
    if (cc.sub !== 'v') { if (pT) out.push(...placeShape(pieceShape(pT, o0, Lb), cc.at, cc.D, Math.abs(cc.D[2]) > 0.9 ? cc.X : [0, 0, 1])); return out; }
    const S = R.sol[cc.k], c1 = S.c || 1, u = [S.u[0], S.u[1], 0], Y = cc.Y, wp = (x, z, y) => [S.P0[0] + u[0] * x * c1 + Y[0] * y, S.P0[1] + u[1] * x * c1 + Y[1] * y, S.z + z];
    cc.ends.forEach(e => { const Do = e.j ? u : mul(u, -1), xi = e.j ? e.post.x0 : e.post.x1;
      /* 2. 12.: skrutkovať z opačnej strany – hlava na vonkajšom líci susedného V, cez V do krajnej zvislice W */
      if (pT) for (let i = 0; i < e.nP; i++) { const z = e.post.z0 + (e.post.z1 - e.post.z0) * (i + 0.5) / e.nP; out.push(...placeShape(pieceShape(pT, o0, Lb), add(wp(e.x, z, 0), mul(Do, 2 * (e.hw2 || 22.5))), mul(Do, -1), [0, 0, 1])); }
      /* 2. 12.: horná THT nie šikmo, ale zvislo zhora nadol cez horný pás W do krajnej zvislice */
      if (pT && e.top && Z.top) out.push(...placeShape(pieceShape(pT, o0, Lb), wp((e.post.x0 + e.post.x1) / 2, e.top[1], 0), [0, 0, -1], u));
      if (pU) out.push(...placeShape(pieceShape(pU, Object.assign({kl: Z.kl}, o0), Lb), wp(e.x, e.post.z0 + 5 + 27.5, cc.sg * (cc.w2 || 22.5)), mul(Y, -cc.sg), mul(Do, -1))); });
    return out; }
  /* KROKVOVÁ SPOJKA PRI NÁMETKU NA VALBOVOM NOSNÍKU (3. 12., 25ZK055: plechy presahovali hranu dreva, klinec vytŕčal): zo 4 natočení a posunov pozdĺž námetku / zvisle
     tá poloha, kde oba plechy celé ležia na dreve (armBad = 0, rovnaký test ako Kontrola) a klince sú v dreve; tú istú polohu používa Kontrola */
  const SVV = new Map();
  function spojkaVV(ty, q2, c, Lb, hi) { const k = c.key + '|' + ty.id + '|' + JSON.stringify([q2.p, q2.rf, q2.d]) + (hi ? 'h' : ''); if (SVV.has(k)) return SVV.get(k); const pr = Lb.pr[q2.pr], near = nearEls(c.at, 500), nl0 = NEARL; NEARL = near;
    const fl = x => Object.assign({}, x, {rf: [x.rf[0], x.rf[1] === 'w+' ? 'w-' : 'w+', x.rf[2]], d: (x.d || [0, 0, 0]).map(v => -v)}); let best = null;
    [q2, fl(q2)].forEach(qa => [1, -1].forEach(fs => { const qb = Object.assign({}, qa, {fx: (qa.fx || 1) * fs}); let bq = null;
      for (let dz = -100; dz <= 100; dz += 10) for (let dx = -80; dx <= 40; dx += 10) { const qc = Object.assign({}, qb, {p: [((qb.p && qb.p[0]) || 0) + dx, (qb.p && qb.p[1]) || 0, ((qb.p && qb.p[2]) || 0) + dz]}), bd = armBad(plateArms(qc, c, pr)), sc2 = bd * 100 + Math.abs(dz) * 0.2 + Math.abs(dx) * 0.2; if (!bq || sc2 < bq.sc) bq = {sc: sc2, q: qc, bd}; }
      const sh = typeShapes(Object.assign({}, ty, {pc: [bq.q]}), c, Lb, hi), sc = orientScore(sh, near) - bq.bd * 3; if (!best || sc > best.sc) best = {sc, sh, q: bq.q}; }));
    NEARL = nl0; SVV.set(k, best); return best; }
  function typeShapesFit(ty, c, Lb, hi) { if (c.kd === 'zw') return zwShapes(ty, c, Lb, hi); if (c.kd === 'kv') return kvShapes(ty, c, Lb, hi); if (c.kd === 'ul') return typeShapes(Object.assign({}, ty, {pc: platesFitAll(ty, c)}), c, Lb, hi);
    if (c.kd !== 'vv') return typeShapes(ty, c, Lb, hi); const out = [];
    const KK = KIND(c); typePc(ty, Lb, c.kd).forEach(q => { const pr = Lb.pr[q.pr]; if (!pr) return; if (pr.k === 'tht' && q.lv === 't' && c.zT == null && (KK === 'vv|knk' || KK === 'vv|nknk')) q = Object.assign({}, q, {lv: 'd', rf: [(q.rf || [])[0] || 0, (q.rf || [])[1] || 0, 0]});      /* krokva = jeden prvok: „horné“ THT do jej výšky */
      if (SPP.vv.skipTopIfNoChord && pr.k === 'tht' && q.lv === 't' && c.zT == null && KK !== 'vv|nk' && KK !== 'vv|pnv') return;      // námetok bez samostatného horného pásu (jeden prvok) → horné THT sa vynechajú, nevyčnievajú do vzduchu
      if (pr.k === 'tht' && KK === 'vv|pn' && q.lv === 'd' && (byKey[c.key] || c).zT != null) { const f2 = vvScrew(c, q); if (f2) { out.push(...placeShape(pieceShape(pr, hi ? Object.assign({}, q, {hi: 1}) : q, Lb), f2.P, f2.D, f2.R)); return; } }      /* nárožák na valbovom väzníku = B03: 2 THT dole v páse ako námetok (3. 12., 25ZK055: „malo by tam byť THT aj dole“) */
      if (pr.k === 'tht' && (KK === 'vv|pn' || KK === 'vv|pnv' || KK === 'vv|nk')) {      /* nárožák: horné THT cez uško */ const cb = byKey[c.key] || c; if (!('earP' in cb)) { const c = cb; const hk = +c.key.split(':')[3], H = R.sol[hk], TF = pickEl.filter(me => me.userData.el.t === 'm' && me.userData.el.k === c.k).map(me => elFrame(R, me.userData.el)).filter(Boolean);
          c.earP = H ? earTHT(hk, TF, c.at, H.u, H.n, H.w2 || 22.5, c.zT != null ? Math.max(20, c.zT - 60) : 20, c.zT != null ? c.zT + 260 : 400, pr, 2, c.zT != null ? c.zT + (SPP.vv.earUp || 60) : null) : null; c.earI = 0; }
        if (cb.earP && cb.earP.length) { const e = cb.earP[(cb.earI++) % cb.earP.length]; out.push(...placeShape(pieceShape(pr, hi ? Object.assign({}, q, {hi: 1}) : q, Lb), e.P, e.D, [0, 0, 1])); return; }
        if (KK === 'vv|pnv' || KK === 'vv|pn') {      /* VRCHOL bez uška (3. 12., 25ZK055: „pri vrchu dva symboly ani jedno THT“): ako nárožná krokva bez uška – z oboch bokov nárožáka 30 mm nad stykom, 60° dolu do horného pásu nosníka */
          if (!('apxP' in cb)) cb.apxP = apexTHT(cb, pr, 2); if (cb.apxP && cb.apxP.length) { const e = cb.apxP[(cb.apxI = (cb.apxI || 0) + 1) % cb.apxP.length]; out.push(...placeShape(pieceShape(pr, hi ? Object.assign({}, q, {hi: 1}) : q, Lb), e.P, e.D, e.R)); return; } } }      /* nárožák: horné THT cez uško valbového väzníka */
      const f = pr.k === 'tht' && q.lv ? vvScrew(c, q) : null;
      if (pr.k === 'uhol') q = vvUholQ(q, c, pr);
      let q2 = q; if ((pr.k === 'uhol' || pr.k === 'spojka') && gpOver(q, c, pr)) { const D = norm(pcResolve(q, c).D), loc = [dot(D, c.X), dot(D, c.Y), dot(D, c.Z)]; q2 = Object.assign({}, q, {p: [0, 1, 2].map(i => (q.p[i] || 0) - loc[i] * (T_GP + 0.2)), gp: 1}); }      // spojka / uhoľník na styčníkovom plechu → o hrúbku plechu ďalej od dreva
      if (f) { out.push(...placeShape(pieceShape(pr, hi ? Object.assign({}, q, {hi: 1}) : q, Lb), f.P, f.D, f.R)); return; }
      if (pr.k === 'uhol' && KK === 'vv|v') { const fl = x => Object.assign({}, x, {rf: [x.rf[0], x.rf[1] === 'w+' ? 'w-' : 'w+', x.rf[2]], d: (x.d || [0, 0, 0]).map(v => -v)}), near = nearEls(c.at, 500);      /* D05 pri námetku na valbovom nosníku: klince vytŕčali do vzduchu (3. 12., 25ZK055) – natočenie overené na dreve ako pri spojke; strana podľa vvUholQ má prednosť pri zhode */
        let best = null; [[q2, 0.5], [fl(q2), 0]].forEach(([qa, bon]) => [1, -1].forEach(fs => { const qb = Object.assign({}, qa, {fx: (qa.fx || 1) * fs}), sh = typeShapes(Object.assign({}, ty, {pc: [qb]}), c, Lb, hi), sc = orientScore(sh, near) + bon; if (window.__d05log) window.__d05log.push({k: c.key, fs, bon, sc, n: sh.length}); if (!best || sc > best.sc) best = {sc, sh}; }));
        out.push(...best.sh); return; }
      if (pr.k === 'spojka') { const fl = x => Object.assign({}, x, {rf: [x.rf[0], x.rf[1] === 'w+' ? 'w-' : 'w+', x.rf[2]], d: (x.d || [0, 0, 0]).map(v => -v)}), near = nearEls(c.at, 500);      /* spojka pri námetku: natočenie overené na dreve (1. 12.) */
        if (KK === 'vv|v') { out.push(...spojkaVV(ty, q2, c, Lb, hi).sh); return; }
        let best = null; [q2, fl(q2)].forEach(qa => [1, -1].forEach(fs => { const qb = Object.assign({}, qa, {fx: (qa.fx || 1) * fs}), sh = typeShapes(Object.assign({}, ty, {pc: [qb]}), c, Lb, hi), sc = orientScore(sh, near); if (!best || sc > best.sc) best = {sc, sh}; }));
        out.push(...best.sh); return; }
      out.push(...typeShapes(Object.assign({}, ty, {pc: [q2]}), c, Lb, hi)); });
    return out; }
  // ktorý prút väzníka k sa miesta spoja naozaj týka (bod tesne v dreve pri mieste spoja)
  const MAC = new Map();
  function memberAt(k, P) { let best = null; pickEl.forEach(m => { const e = m.userData.el; if (e.t !== 'm' || e.k !== k) return; const F = elFrame(R, e); if (!F) return; const l = F.loc(P); let d = 0; for (let j = 0; j < 3; j++) d = Math.max(d, F.B[j][0] - l[j], l[j] - F.B[j][1]); if (d < 25 && (!best || d < best.d)) best = {d, mi: e.mi}; }); return best ? best.mi : null; }
  function cMembers(c) { if (MAC.has(c.key)) return MAC.get(c.key); const Z = [0, 0, 1], o = []; const pt = (dx, dz) => add(add(c.at, mul(c.X, dx)), mul(Z, dz));
    if (c.kd === 'ul') o.push([c.k, memberAt(c.k, pt(0, Math.min(40, (c.hB || 80) / 2)))]);
    else if (c.kd === 'vv') { const dz = Math.min(25, (c.hB || 60) / 2), hk = +c.key.split(':')[3]; o.push([c.k, memberAt(c.k, pt(-25, dz))]); o.push([hk, memberAt(hk, pt(20, dz))]); if (c.zT != null) { const zt = c.zT + Math.min(25, (c.hT || 60) / 2); o.push([c.k, memberAt(c.k, pt(-70, zt))]); o.push([hk, memberAt(hk, pt(20, zt))]); } }
    else if (c.kd === 'kv') { o.push([c.k, memberAt(c.k, pt(0, 25))]); if (c.hostK != null) o.push([c.hostK, memberAt(c.hostK, pt(0, -15))]); }      /* krokva aj pás väzníka (1. 12.: pri výbere typu sa nezvýraznilo všetko, čo treba) */
    else if (c.kd === 'zw') { if (c.sub === 'v') { o.push([c.k, memberAt(c.k, add(c.at, [0, 0, -30]))]); (c.ends || []).forEach(e => o.push([e.host, null])); } else { o.push([c.hostK, memberAt(c.hostK, add(c.at, mul(c.D, c.w2 || 22)))]); o.push([c.k, memberAt(c.k, add(c.at, mul(c.D, (c.hd || 45) + 25)))]); } }
    else o.push([c.k, memberAt(c.k, c.at)]);
    MAC.set(c.key, o); return o; }
  function elContacts(el) { if (!el) return []; if (el.t === 'm') return C.filter(c => (c.k === el.k || (c.kd === 'vv' && +c.key.split(':')[3] === el.k)) && (SPS.elAll || cMembers(c).some(([k, mi]) => k === el.k && mi === el.mi)));
    if (el.t === 'p') return C.filter(c => c.kd === 'ul' && c.key.split(':')[2] === String(el.i)); if (el.t === 'b') return C.filter(c => c.kd === 'zv' && c.key.split(':')[1] === String(el.i)); return []; }
  function grpName(c, el) { const sb = subOf(c); if (c.kd === 'ul') return sb === 'kon' ? 'Uloženie na pomúrnici – koniec' : 'Uloženie na pomúrnici – stredná podpora';
    if (c.kd === 'vv') { const host = el && el.t === 'm' && +c.key.split(':')[3] === el.k; return host ? `Námetok ${c.tm} ${sb === 'kolmo' ? 'kolmo' : 'šikmo'} dosadá sem` : `Námetok na ${c.host} – ${sb === 'kolmo' ? 'kolmo (klasický)' : 'šikmo na nárožnom'}`; }
    if (c.kd === 'kv') return /^NK/i.test(c.tm || '') ? 'Nárožná krokva na valbovom väzníku' : 'Krokva na väzníku – krokvová spojka'; if (c.kd === 'zw') return c.sub === 'v' ? 'Zvislý zavetrovací väzník' : 'Šikmý zavetrovací väzník'; return 'Zavetrenie cez väzník'; }
  function elGroups(el) { const G2 = {}; elContacts(el).forEach(c => { const k = grpName(c, el) + '|' + c.kd + '|' + subOf(c); (G2[k] = G2[k] || {nm: grpName(c, el), list: []}).list.push(c); }); return Object.values(G2); }
  function previewKeys(id, keys) { clear(ghost); const ty = id && L().ty[id]; if (!ty) { need(); return; } const m = new THREE.MeshStandardMaterial({color: 0xB8475E, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6}); keys.forEach(k => { const c = byKey[k]; if (c) typeShapesFit(ty, c, L(), keys.length < 8).forEach(x => ghost.add(new THREE.Mesh(x.g, m))); }); need(); }
  // značka vybraného uzla
  const nodeMark = new THREE.Group(); G.add(nodeMark);
  function nodeDraw() { clear(nodeMark);
    if (SPS.elSel && !SPS.node && !SPS.mod) return;      /* výber prvku: žiadne oranžové krúžky na miestach (2. 12.: „vyšli staré spoje… daj preč“) */
    const c = SPS.node && byKey[SPS.node]; if (!c) return; const g = new THREE.TorusGeometry(0.06, 0.003, 8, 40), m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: 0xB8475E, depthTest: false, transparent: true})); m.position.set(c.at[0] / 1000, c.at[1] / 1000, c.at[2] / 1000 + 0.002); m.renderOrder = 40; nodeMark.add(m); }
  const hideSp = id => { grp.children.forEach(o => { if (o.userData.spid === id) o.visible = false; }); };
  const E = edit3d({R, G, cam, dom, ctl: ctx.ctl || {set enabled(v) {}}, pickEl, elFrame, pieceLocal, pieceGeos, snapsAlong, lib: L, need, save: () => spSave(), rebuild: () => rebuild(), changed: () => ctx.changed && ctx.changed(), hideSp, ghost, clear, elName, MAT, typeRef: s => typeRef(s)});
  if (ctx.onPost) ctx.onPost(() => E.post());
  rebuild();
  // spĺňa typ na tomto mieste všetky pravidlá THT? (záber, vytŕčanie, vzduch, hlava, kolízie) – pre automatické spoje
  function vvOk(key, tId) { const c = byKey[key], Lb = L(), ty = Lb.ty[tId]; if (!c || !ty || c.kd !== 'vv') return true; let ok = true;
    // skúška nesmie zanechať stopu: skrutky iného typu na tom istom mieste sa dočasne nerátajú, výsledok skúšky sa po nej zabudne
    const keepS = SEGS.slice(), pa = vvPartner(c), mine = g => g.ck.startsWith(c.key + '|') || (pa && g.ck.startsWith(pa.key + '|'));      // aj partner rohovej dvojice (dostane rovnaké rozhodnutie)
    for (let i = SEGS.length - 1; i >= 0; i--) if (mine(SEGS[i])) SEGS.splice(i, 1); const vk = [...VVC.keys()];
    typePc(ty, Lb, c.kd).forEach(q => { const pr = Lb.pr[q.pr]; if (!pr || pr.k !== 'tht' || !q.lv) return; if (q.lv === 't' && c.zT == null) return; const r = vvScrew(c, q); if (!r || r.sc >= 600) ok = false; });
    SEGS.length = 0; keepS.forEach(g => SEGS.push(g)); [...VVC.keys()].forEach(k => { if (!vk.includes(k)) VVC.delete(k); }); return ok; }
  function ulBrute(key, tId = 'D02') { const c = byKey[key], Lb = L(), ty = Lb.ty[tId]; if (!c || !ty) return null; const out = [];
    typePc(ty, Lb, c.kd).forEach((q, qi) => { const pr = Lb.pr[q.pr]; if (!pr || pr.k !== 'uhol') return; const flip = q2 => Object.assign({}, q2, {rf: [q2.rf[0], q2.rf[1] === 'w+' ? 'w-' : 'w+', q2.rf[2]], d: q2.d.map(v => -v)});
      [q, flip(q)].forEach((qs, fi) => { let best = null; for (let x = -250; x <= 250; x += 5) { const q2 = Object.assign({}, qs, {p: [x, q.p[1] || 0, q.p[2] || 0]}), arms = plateArms(q2, c, pr), air = arms.map(armAir), inw = arms.reduce((n, A) => n + A.S.filter(o => inEl(o.front)).length, 0); const sc = (air[0] + air[1]) * 10 + inw * 10 + Math.abs(x) / 100;
        if (!best || sc < best.sc) best = {sc, x, air, inw}; } out.push({qi, strana: fi ? 'druhá' : 'pôvodná', ...best, w: pr.w, a: pr.a, b: pr.b}); }); });
    const ang = (() => { const p = platesOf(R).find(pp => pp.i === +key.split(':')[2]); if (!p) return null; const u = norm([p.B[0] - p.A[0], p.B[1] - p.A[1], 0]); return Math.round(Math.acos(Math.min(1, Math.abs(dot(u, [c.X[0], c.X[1], 0])))) * 57.3); })();
    return {ang, pomW: (() => { const p = platesOf(R).find(pp => pp.i === +key.split(':')[2]); return p ? 2 * p.hw : null; })(), out}; }
  // KROKVOVÁ SPOJKA na zablokovanej strane (uložený spoj spred kontroly strany – 1. 12.: „je to medzi prvkami, nevidno to“): ľavá ↔ pravá podľa voľnej strany
  try { const Lb = L(), lrT = t => { const ty = Lb.ty[t]; const it = ty && (ty.it || []).find(i => (Lb.pr[i.pr] || {}).k === 'spojka'); return it ? Lb.pr[it.pr].lr || null : null; }, twin = t => Object.keys(Lb.ty).find(t2 => t2 !== t && lrT(t2) && lrT(t2) !== lrT(t) && (Lb.ty[t2].it || []).length === (Lb.ty[t].it || []).length);
    SPS.SP.list.forEach(sp => { const c = byKey[sp.key]; if (!c || c.kd !== 'kv' || !sp.t || !c.lrBlocked || lrT(sp.t) !== c.lrBlocked) return; const t2 = twin(sp.t); if (t2) sp.t = t2; }); } catch (e) { /* bez zmeny */ }
  // UPRATANIE: automatické spoje na miestach, ktorých druh už nemá ten typ v pravidle (napr. B03 na PN2 → N11 – „tento spoj sme ešte nerobili“, 1. 12.); ručné ostanú
  try { const R0 = getRules(), before = SPS.SP.list.length, gone = new Set(); const pomT0 = new Set(ruleOf(R0, 'pom').t); SPS.SP.list = SPS.SP.list.filter(sp => { if (!sp.auto || !sp.t) return true; const c = byKey[sp.key]; if (!c || (c.kd !== 'vv' && c.kd !== 'kv' && c.kd !== 'ul') || (c.kd === 'ul' && pomT0.has(sp.t))) return true; const ok = ruleOf(R0, KIND(c)).t.includes(sp.t);      /* aj pomúrnica (krátka = 1 uholník, 2. 12.); kotvy A01 ostávajú */ if (!ok) gone.add(sp.key); return ok; });
    /* automatický spoj iného typu, než hovorí pravidlo, sa nahradí typom z pravidla (2. 12.: zmena B03 → B01 pri nárožáku miesta vyprázdnila); nárožák bez spoja dostane B01 */
    { const keys = new Set(SPS.SP.list.filter(x => x.t && x.key).map(x => x.key)); C.forEach(c => { if (keys.has(c.key)) return; if (gone.has(c.key) || (!SPS.SP.migPn && KIND(c) === 'vv|pn')) ruleOf(R0, KIND(c)).t.forEach(t => { SPS.SP.list.push({id: uid(), t, key: c.key, auto: 1}); SPS.dedup = (SPS.dedup || 0) + 1; }); }); SPS.SP.migPn = 1; }      /* jednorazovo – ručne zmazaný spoj sa už nevráti */
    if (SPS.SP.list.length < before) SPS.dedup = (SPS.dedup || 0) + before - SPS.SP.list.length; } catch (e) { /* bez upratania */ }
  /* 13. 12. používateľ: „3D detaily sa vkladajú podľa symbolov v 2D“ – každý 2D symbol s miestom (key) = spoj v 3D na tom mieste (z2d).
     Automatické spoje z pravidiel 3D (auto) sa zrušia; ručné úpravy v 3D (bez auto/z2d) ostanú a na ich mieste 2D nič nepridá. */
  let Z2S = null;
  /* 14. 12. používateľ („kotvy si prečo nepridal do 3D?“): symboly zo Segmentu (napr. kotvy pomúrnice A01) nemajú miesto spoja – priradia sa k najbližšiemu uloženiu väzníka
     na pomúrnici a posunú sa presne na miesto symbolu (bez posunu do stredu poľa) */
  const segTo3d = q => { let best = null, bd = 4000; Object.values(byKey).forEach(c => { if (c.kd !== 'ul' || !c.X || !c.Y) return; const d = Math.hypot(q.x - c.at[0], q.y - c.at[1]); if (d < bd) { bd = d; best = c; } }); if (!best) return null;
    const dx = q.x - best.at[0], dy = q.y - best.at[1], lx = Math.hypot(best.X[0], best.X[1]) || 1, ly = Math.hypot(best.Y[0], best.Y[1]) || 1;
    return {key: best.key, dp: [Math.round((dx * best.X[0] + dy * best.X[1]) / (lx * lx)), Math.round((dx * best.Y[0] + dy * best.Y[1]) / (ly * ly)), 0], nm: 1}; };
  function sync2d() { const S2 = SPS.z2d ? SPS.z2d() : null; if (!S2 || SPS.ro) return false;
    const W = S2.filter(q => q.key && byKey[q.key]).concat(S2.filter(q => q.key && !byKey[q.key] && /^sg:/.test(q.key)).map(q => { const m = segTo3d(q); return m ? Object.assign({}, q, m, {seg: 1}) : null; }).filter(Boolean));      /* 13. 12. používateľ: v 2D nič nie je → ani v 3D nič (staré automatické spoje preč); ručné spoje z 3D ostávajú */
    const t3 = q => { if (q.n !== 'E01') return q.n; const e = ruleOf(getRules(), KIND(byKey[q.key])).t.find(t => /^E0[34]$/.test(t)); return e || 'E01'; };      /* vo výkrese neutrálna E01, v 3D ľavá / pravá podľa voľnej strany */
    const want = W.map(q => q.key + '|' + t3(q) + (q.seg ? '|' + q.dp.join(',') : '')), sig = want.slice().sort().join(','); if (sig === Z2S) return false; Z2S = sig;
    const ws = new Set(want), man = new Set(SPS.SP.list.filter(sp => !sp.auto && !sp.z2d && sp.key).map(sp => sp.key)), n0 = JSON.stringify(SPS.SP.list);
    SPS.SP.list = SPS.SP.list.filter(sp => !(sp.auto && byKey[sp.key]) && !(sp.z2d && !ws.has(sp.key + '|' + sp.t + (sp.nm ? '|' + (sp.dp || []).join(',') : ''))));
    const have = new Set(SPS.SP.list.filter(sp => sp.z2d).map(sp => sp.key + '|' + sp.t + (sp.nm ? '|' + (sp.dp || []).join(',') : '')));
    W.forEach((q, i) => { const id = want[i]; if (have.has(id) || man.has(q.key)) return; have.add(id); let ob = q.ob; try { ob = ob || objRef(R, [q.x, q.y]); } catch (e) { ob = null; } SPS.SP.list.push(Object.assign({id: uid(), t: t3(q), key: q.key, z2d: 1}, q.seg ? {dp: q.dp, nm: 1} : {}, ob ? {ob} : {})); });      /* 13. 12.: spoj vie, ku ktorému väzníku a stene patrí */
    SPS.SP.migPn = 1; if (JSON.stringify(SPS.SP.list) === n0) return false; spBaseline(); if (!SPS.SP.list.length) SPS.forceEmpty = true; spSaveRaw(); return true; }      /* prevzatie z 2D nie je krok pre Ctrl+Z */
  try { if (sync2d()) setTimeout(() => { rebuild(); ctx.changed && ctx.changed(); }, 0); } catch (e) { console.warn('spoje z 2D', e); }      /* 13. 12.: 3D sa prekreslí hneď po prevzatí z 2D (inak ostali staré spoje na obrazovke) */
  /* 13. 12.: pomúrnica upravená v 2D – prestavať pomúrnice a miesta spojov v 3D */
  function pomSync() { try { if (ctx.rebuildPom) ctx.rebuildPom(); pomInval(); POMDIRTY = true; pomContacts(); rebuild(); } catch (e) { console.warn('pomúrnica z 2D', e); } }
  return {pomSync, dbgPc: (key, t) => { const c = byKey[key]; return {K: KIND(c), pL: c.pL, sg: outerSign(c), at: c.at, raw: typePc(L().ty[t], L(), c.kd).map(q => ({pr: q.pr, rf: q.rf, d: q.d})), fit: platesFitAll(L().ty[t], c).map(q => ({rf: q.rf, d: q.d, p: q.p}))}; }, dbgVV: (key, t) => { const c = byKey[key], ty = L().ty[t]; if (!c || !ty) return null; const res = []; typePc(ty, L(), c.kd).forEach(q => { const pr = L().pr[q.pr]; if (!pr || pr.k !== 'tht') return; const f = q.lv ? vvScrew(c, q) : null; res.push({lv: q.lv, ok: !!f, P: f ? f.P.map(Math.round) : null}); }); return {res, ear: (c.earP || []).length, at: c.at.map(Math.round), zT: c.zT}; }, kindOf: c => kindKey(c), pomt: POMT, zavt: ZAVT, grpVis: v => { grp.visible = v; need(); }, xrayRe: () => ctx.xray(spView() !== 'plne'), tyList, tyFam, tyView, tint: on => ctx.tint && ctx.tint(on), clip: (P, r) => ctx.clip && ctx.clip(P, r), uwide: () => [...UWIDE], chk: () => plateCheck(), ulDbg: (key, t) => { const c = byKey[key], Lb = L(), ty = Lb.ty[t]; if (!c || !ty) return null; NEARL = nearEls(c.at, 400); const F = platesFitAll(ty, c).filter(q => (Lb.pr[q.pr] || {}).k === 'uhol'); const bad = sh => F.map(q => armBad(plateArms(Object.assign({}, q, {p: [(q.p[0] || 0) + sh, q.p[1] || 0, q.p[2] || 0]}), c, Lb.pr[q.pr]))); const scan = []; for (let sh = -200; sh <= 200; sh += 20) scan.push([sh, bad(sh)]); const q0 = F[0], q1 = F[1]; let flipScan = null; if (q0 && q1) { const q1f = Object.assign({}, q1, {rf: [q1.rf[0], q1.rf[1] === 'w+' ? 'w-' : 'w+', q1.rf[2]], d: (q1.d || [0, 0, 0]).map(v => -v), p: [(q0.p[0] || 0) + 1.25, q1.p[1] || 0, q1.p[2] || 0]}); flipScan = []; for (let sh = -200; sh <= 200; sh += 20) { const at = q => Object.assign({}, q, {p: [(q.p[0] || 0) + sh, q.p[1] || 0, q.p[2] || 0]}), A0 = plateArms(at(q0), c, Lb.pr[q0.pr]), A1 = plateArms(at(q1f), c, Lb.pr[q1.pr]); flipScan.push([sh, armBad(A0), armAir(A1[0]), armAir(A1[1] || A1[0]), A1.reduce((n, A) => n + A.S.filter(o => inEl(o.front)).length, 0), armsOverlap(A0, A1) ? 1 : 0]); } }
      return {now: bad(0), p: F.map(q => q.p[0]), scan, flipScan}; }, ulBrute, vvOk, vvBrute, vvSegs: () => SEGS, vvReset: () => { PCC = null; SVV.clear(); VSIDE.clear(); VVC.clear(); VVS.clear(); SEGS.length = 0; GCACHE.clear(); UFA.clear(); SIGC.clear(); UPL.length = 0; UWIDE.clear(); }, plateRuns: () => plateRuns(platesOf(R)), lib: () => L(), focus: (P, d, dir) => ctx.focus && ctx.focus(P, d, dir), openMod: M => ctx.openMod && ctx.openMod(M), closeMod: () => ctx.closeMod && ctx.closeMod(), meetOf, elName, rebuild, move, leave, click, key, explode, asType, commitType, setTool: (k, v) => { SPS.P = k === 'P' ? v : null; SPS.T = k === 'T' ? v : null; SPS.Thalf = null; SPS.sel = null; SPS.msel = []; leave(); toolView(); dom.style.cursor = v ? 'crosshair' : ''; rebuild(); }, C, byKey, R, E, previewTypes, previewGen, cDesc, genA01, platesFitAll, nailsW, dbg: {pickEl, hoverPiece, plateSnap, elFrame, ghost, cur: () => cur, hoverType, typeDp, move}, openAt, mirror, elContacts, checkList, plateCheck, dupNear, kDraw, subOf, nodeTypes, previewType, elGroups, previewKeys, nodeDraw: () => { nodeDraw(); need(); }, looseNear: () => SPS.mod ? SPS.SP.list.filter(x => { if (!x.pr) return false; const w = pieceWorld(R, x); return w && nearMod(w.P) && Math.hypot(...sub(w.P, SPS.mod.P)) < 700; }) : [], dispose: () => { tip.remove(); E.dispose(); dom.removeEventListener('dblclick', dbl); }};
}

