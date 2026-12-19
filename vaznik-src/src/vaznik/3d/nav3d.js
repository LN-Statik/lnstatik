import {wheelKind} from './wheel.js';
// ================================================================== OVLÁDANIE KAMERY 3D – napísané nanovo (30. 11.)
// Myš:   ľavé = otáčať · pravé / stredné = posúvať · koliesko = približovať (k bodu pod kurzorom)
// Dotyk: 1 prst = otáčať · 2 prsty = posúvať + približovať · pero = kamerou nehýbe (je to nástroj)
// Touchpad: 2 prsty = posúvať · roztiahnuť / stiahnuť prsty = približovať (wheel.js)
//
// Zásady:
//  1. Otáča sa okolo BODU POD KURZOROM na konštrukcii, zvoleného raz pri stlačení. Kamera aj cieľ sa otáčajú tuho okolo neho, takže chytený
//     bod ostáva na obrazovke na mieste. Keď kurzor ukazuje do prázdna (alebo cez medzeru na vzdialenú stenu), stred je na lúči v pracovnej
//     vzdialenosti (vzdialenosť k tomu, na čo sa práve pozeráš) – nikdy ďaleko za ňou, takže nič neuskočí.
//  2. Pracovná vzdialenosť = najbližšia konštrukcia v strede obrazovky / pod kurzorom. Podľa nej sa riadi rýchlosť posunu aj zoomu:
//     v celej streche rýchlo, pri spoji jemne. Zoom nikdy neprejde cez povrch (zastaví 2 cm pred ním).
//  3. Plynulosť: pohyb sa nekreslí po každej udalosti myši, ale raz za snímok; každý snímok dobehne polovicu zvyšku (vyhladenie bez zotrvačnosti).
//  4. Lúče len na viditeľné drevo / steny / plechy (bez kovania spojov), cez BVH strom (rýchle); v modelári len vnútri orezania.
// Rozhranie ako OrbitControls (target, update(), enabled, addEventListener('change')) – modelár, pohľady a Home ho používajú rovnako.
import * as THREE from 'three';
import {computeBoundsTree, disposeBoundsTree, acceleratedRaycast} from 'three-mesh-bvh';
import {rectOf} from '../../spolocne/rect.js';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree; THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree; THREE.Mesh.prototype.raycast = acceleratedRaycast;

const ROT = 0.006;          // rad / px
const ZOOM = 0.0011;        // log-krok zoomu na jednotku deltaY kolieska
const SMOOTH = 0.5;         // časť zvyšku pohybu vykonaná za jeden snímok
const LIM = Math.PI / 2 - 0.02;

export function createNav({cam, dom, scene, renderer, isPen, sparse}) {
  const ev = new THREE.EventDispatcher(), target = new THREE.Vector3(), rc = new THREE.Raycaster(), v2 = new THREE.Vector2();
  const ctl = {target, enabled: true, enableRotate: true, fovZoom: false, rotateSpeed: 1,
    update() { cam.lookAt(target); ev.dispatchEvent({type: 'change'}); },
    addEventListener: (t, f) => ev.addEventListener(t, f), removeEventListener: (t, f) => ev.removeEventListener(t, f), dispatchEvent: e => ev.dispatchEvent(e),
    dragging: () => !!S, dispose() { offs.forEach(f => f()); cancelAnimationFrame(raf); }};
  const offs = [], on = (el, t, f, o) => { el.addEventListener(t, f, o); offs.push(() => el.removeEventListener(t, f, o)); };

  // ---------------------------------------------------------------- lúče na konštrukciu
  let TG = [], TGt = -1e9;
  const targets = () => { const t = performance.now(); if (t - TGt < 500) return TG; TGt = t; TG = [];
    scene.traverseVisible(o => { if (!o.isMesh || !o.material || o.material.visible === false) return; if (o.material.transparent && o.material.opacity < 0.04) return;      /* priesvitné drevo v modelári (0,06) je tiež cieľ – inak sa nedalo priblížiť */
      const g = o.geometry; if (g && !g.boundsTree && g.attributes.position && g.attributes.position.count > 300) { try { g.computeBoundsTree(); } catch (e) { /* bez stromu */ } } TG.push(o); });
    return TG; };
  const inClip = p => !(renderer.clippingPlanes || []).some(pl => pl.distanceToPoint(p) < -1e-4);
  const toNdc = (x, y) => { const r = rectOf(dom); return [(x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1]; };
  const castN = (nx, ny) => { v2.set(nx, ny); rc.setFromCamera(v2, cam); let first = null;      /* cez priesvitné drevo sa cieli na kovanie za ním (do 0,4 m) */
    for (const i of rc.intersectObjects(targets(), false)) { if (!inClip(i.point)) continue; const tr = i.object.material.transparent && i.object.material.opacity < 0.3; if (!tr) return first && i.distance - first.distance > 0.4 ? first : i; if (!first) first = i; } return first; };
  const rayDir = (x, y) => { const [nx, ny] = toNdc(x, y); v2.set(nx, ny); rc.setFromCamera(v2, cam); return rc.ray.direction.clone(); };

  // pracovná vzdialenosť: najbližšia konštrukcia v strede a okolí obrazovky (9 lúčov) a pod kurzorom; pamätá sa posledná platná hodnota
  let work = 0;
  const workDist = (x, y) => { let d = Infinity; const [nx, ny] = toNdc(x, y), hit = castN(nx, ny); if (hit) d = hit.distance;
    for (const a of [-0.5, 0, 0.5]) for (const b of [-0.5, 0, 0.5]) { const h = castN(a, b); if (h && h.distance < d) d = h.distance; }
    if (isFinite(d)) work = d; else work = Math.max(0.3, cam.position.distanceTo(target));      /* nič pod kurzorom → vzdialenosť k cieľu (nie stará malá hodnota – zoom by zamrzol) */
    return {d: work, hit}; };

  // ---------------------------------------------------------------- pohyby (kamera aj cieľ spolu, tuho)
  const rotate = (P, dx, dy) => { const up = cam.up; cam.updateMatrixWorld();
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).normalize(), fw = target.clone().sub(cam.position).normalize();
    const elev = Math.asin(Math.max(-1, Math.min(1, -fw.dot(up))));      // uhol pohľadu pod horizont (+ = zhora)
    const a = Math.max(elev - LIM, Math.min(elev + LIM, -dy * ROT * ctl.rotateSpeed));      // ťah dole = viac zhora; nikdy cez zvislicu
    const q = new THREE.Quaternion().setFromAxisAngle(up, -dx * ROT * ctl.rotateSpeed).multiply(new THREE.Quaternion().setFromAxisAngle(right, a));
    for (const v of [cam.position, target]) v.sub(P).applyQuaternion(q).add(P); ctl.update(); };
  const pan = (dx, dy, depth) => { const h = rectOf(dom).height || 1, k = 2 * depth * Math.tan(cam.fov * Math.PI / 360) / h; cam.updateMatrixWorld();
    const mv = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).multiplyScalar(-dx * k).add(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1).multiplyScalar(dy * k));
    cam.position.add(mv); target.add(mv); ctl.update(); };
  /* 17. 12. používateľ (rez: „keď sa veľmi priblížim, skrolovanie je neovládateľné, pri priblížení prúser“): v 2D reze (ctl.fovZoom) sa kamera nepribližuje – zúži sa záber
     (teleobjektív), bod pod kurzorom ostáva na mieste; bez perspektívy pri akomkoľvek priblížení */
  const zoomFov = (x, y, s) => { const dir = cam.getWorldDirection(new THREE.Vector3()), pl = new THREE.Plane().setFromNormalAndCoplanarPoint(dir, target), at = () => { const [nx, ny] = toNdc(x, y); v2.set(nx, ny); rc.setFromCamera(v2, cam); const q = new THREE.Vector3(); return rc.ray.intersectPlane(pl, q) ? q : null; };
    const P0 = at(); cam.fov = Math.max(0.0005, Math.min(30, cam.fov * Math.exp(-s))); cam.updateProjectionMatrix(); const P1 = at(); if (P0 && P1) { const d = P0.sub(P1); cam.position.add(d); target.add(d); } ctl.update(); };
  const zoom = (x, y, s) => {      // s > 0 = priblížiť (log-krok)
    if (ctl.fovZoom) { zoomFov(x, y, s); return; }
    if (!zWD) zWD = workDist(x, y); const {d, hit} = zWD, dir = rayDir(x, y); let step = d * (1 - Math.exp(-s));      /* 20. 12. („nejde to plynulo“): pracovná vzdialenosť raz na otočenie kolieska, nie v každom snímku (rýchlosť neskáče) */
    if (hit && step > 0) step = Math.min(step, Math.max(0, hit.distance - 0.02));
    const mv = dir.multiplyScalar(step); cam.position.add(mv); target.add(mv);
    if (cam.position.distanceTo(target) < 0.05) target.copy(cam.position).add(cam.getWorldDirection(new THREE.Vector3()).multiplyScalar(Math.max(0.1, d)));
    work = Math.max(0.02, d - step); zWD = {d: work, hit: hit ? {distance: hit.distance - step} : null}; cam.near = Math.max(0.002, Math.min(0.05, work / 40)); cam.updateProjectionMatrix(); ctl.update(); };

  // ---------------------------------------------------------------- vstup → vyhladený pohyb raz za snímok
  let zWD = null; let S = null, cur = null, acc = [0, 0], zAcc = 0, zAt = [0, 0], raf = 0; const touches = new Map();
  const frame = () => { raf = 0; let more = false;
    if (cur && Math.abs(acc[0]) + Math.abs(acc[1]) > 0.05) { const dx = acc[0] * SMOOTH, dy = acc[1] * SMOOTH; acc[0] -= dx; acc[1] -= dy; if (cur.k === 'rot') rotate(cur.P, dx, dy); else pan(dx, dy, cur.d); more = true; }
    else { acc = [0, 0]; if (!S) cur = null; }
    if (Math.abs(zAcc) > 0.001) { const z = zAcc * SMOOTH; zAcc -= z; zoom(zAt[0], zAt[1], z); more = true; } else zAcc = 0;
    if (more) raf = requestAnimationFrame(frame); };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  /* 14. 12. používateľ (statika, tenké prvky): „chytím bod, okolo ktorého je zlé otáčať“ – pri riedkom modeli sa hľadá prvok v okolí kurzora (±6 px, najbližší);
     keď nič, otáča sa okolo bodu na lúči kurzora najbližšieho k stredu modelu */
  const pivotSparse = (x, y) => { let best = null; for (const [dx, dy] of [[0, 0], [6, 0], [-6, 0], [0, 6], [0, -6], [4, 4], [-4, 4], [4, -4], [-4, -4]]) { const [nx, ny] = toNdc(x + dx, y + dy), h = castN(nx, ny); if (h && (!best || h.distance < best.distance)) best = h; }
    if (best) return best.point.clone(); const bb = new THREE.Box3(); targets().forEach(o => bb.expandByObject(o)); if (bb.isEmpty()) return null; const c = bb.getCenter(new THREE.Vector3()), p = new THREE.Vector3(); new THREE.Ray(cam.position.clone(), rayDir(x, y)).closestPointToPoint(c, p); return p; };
  const pivotAt = (x, y) => { if (sparse && sparse()) { const p = pivotSparse(x, y); if (p) return p; } const {d, hit} = workDist(x, y); if (hit && hit.distance <= d * 3 + 0.5) return hit.point.clone(); return cam.position.clone().add(rayDir(x, y).multiplyScalar(d)); };
  const panDepth = (x, y) => { if (ctl.fovZoom) return cam.position.distanceTo(target); const {d, hit} = workDist(x, y); return hit ? Math.min(hit.distance, d * 3 + 0.5) : d; };

  on(dom, 'contextmenu', e => e.preventDefault());
  /* 18. 12. používateľ: „keď kliknem kolesom, ostane posúvanie“ – prehliadač pri kliku kolesom zapne vlastné automatické posúvanie; tu ho zakázať (koliesko = len posun kamery ťahaním) */
  on(dom, 'mousedown', e => { if (e.button === 1) e.preventDefault(); }); on(dom, 'auxclick', e => { if (e.button === 1) e.preventDefault(); });
  on(dom, 'pointerdown', e => { if (!ctl.enabled || e.pointerType === 'pen' || isPen()) return;
    if (e.pointerType === 'touch') { touches.set(e.pointerId, [e.clientX, e.clientY]);
      if (touches.size === 2) { const [a, b] = [...touches.values()], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; cur = null; acc = [0, 0]; zWD = null; S = {k: 'pinch', mx, my, dd: Math.hypot(a[0] - b[0], a[1] - b[1]), d: panDepth(mx, my)}; return; }
      if (touches.size > 2) return; }
    let k = e.pointerType === 'touch' || e.button === 0 ? 'rot' : e.button === 1 || e.button === 2 ? 'pan' : null; if (!k) return; if (k === 'rot' && ctl.leftWin && ctl.leftWin(e)) return;      /* 19. 12.: 2D zhora – ľavé tlačidlo patrí výberu oknom (ako v CADe), posun stredným */ if (k === 'rot' && ctl.enableRotate === false) k = 'pan';      /* 17. 12. rez / úprava väzníka = 2D: ľavé tlačidlo posúva, neotáča */
    S = {k, id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false}; if (k === 'rot') S.P = pivotAt(e.clientX, e.clientY); else S.d = panDepth(e.clientX, e.clientY);
    cur = S; acc = [0, 0]; try { dom.setPointerCapture(e.pointerId); } catch (x) { /* nič */ } });
  on(dom, 'pointermove', e => { if (!S) return; if (e.pointerType === 'mouse' && S.k !== 'pinch' && e.buttons === 0) { const id = S.id; S = null; kick(); try { dom.releasePointerCapture(id); } catch (x) { /* nič */ } return; }      /* 18. 12.: pustenie tlačidla sa stratilo (iné tlačidlo naraz, mimo okna) – myš bez stlačeného tlačidla kamerou nehýbe */
    if (S.k === 'pinch') { if (!touches.has(e.pointerId)) return; touches.set(e.pointerId, [e.clientX, e.clientY]); if (touches.size < 2) return;
      const [a, b] = [...touches.values()], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dd = Math.hypot(a[0] - b[0], a[1] - b[1]);
      pan(mx - S.mx, my - S.my, S.d); if (S.dd > 10 && dd > 10) { zoom(mx, my, Math.log(dd / S.dd)); S.d = Math.max(0.02, S.d * S.dd / dd); } S.mx = mx; S.my = my; S.dd = dd; return; }
    if (e.pointerId !== S.id) return; if (e.pointerType === 'touch') touches.set(e.pointerId, [e.clientX, e.clientY]);
    if (!S.moved) { if (Math.hypot(e.clientX - S.x0, e.clientY - S.y0) < 3) return; S.moved = true; S.x = S.x0; S.y = S.y0; }
    acc[0] += e.clientX - S.x; acc[1] += e.clientY - S.y; S.x = e.clientX; S.y = e.clientY; kick(); });
  const up = e => { if (e.pointerType === 'touch') { touches.delete(e.pointerId); if (S && S.k === 'pinch') { S = null; return; } }
    if (S && e.pointerId === S.id) { S = null; kick(); try { dom.releasePointerCapture(e.pointerId); } catch (x) { /* nič */ } } };
  on(dom, 'pointerup', up); on(dom, 'pointercancel', up);
  on(dom, 'wheel', e => { e.preventDefault(); if (!ctl.enabled) return; const wk = wheelKind(e);
    if (wk === 'pan') { pan(-e.deltaX, -e.deltaY, panDepth(e.clientX, e.clientY)); return; }      /* touchpad: 2 prsty = posun (ako stredné tlačidlo) */
    const dy = (e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY) * (wk === 'pinch' ? 4 : 1);
    zAcc += Math.max(-0.6, Math.min(0.6, -dy * ZOOM)); zAt = [e.clientX, e.clientY]; zWD = null; kick(); }, {passive: false});
  setTimeout(() => { try { targets(); } catch (e) { /* nič */ } }, 1500);      // BVH stromy vopred
  return ctl;
}
