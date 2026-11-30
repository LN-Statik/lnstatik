// ================================================================== OVLÁDANIE KAMERY 3D (jediné miesto – nahrádza OrbitControls a staré záplaty)
// Cieľ (používateľ 30. 11.): v streche sa pohybovať hladko a plynule; čím bližšie k detailu, tým jemnejší a presnejší pohyb; nikdy neuskočiť.
//  • otáčanie (ľavé tlačidlo / 1 prst): okolo bodu, ktorý držíš – spoj pri kurzore (keď si blízko), inak najbližšie drevo pod kurzorom; kamera aj cieľ sa
//    otáčajú tuho okolo neho → model sa „drží“ pod kurzorom
//  • posun (pravé / stredné tlačidlo / 2 prsty): bod pod kurzorom ostáva pod kurzorom, rýchlosť obmedzená vzdialenosťou k najbližšej konštrukcii
//  • zoom (koliesko / 2 prsty): k bodu pod kurzorom, krok = časť vzdialenosti k najbližšej konštrukcii (v okolí pohľadu), nikdy cez povrch
//  • pero: kamerou nehýbe (je to nástroj)
// Lúče: len viditeľné drevo, steny, plechy (bez kovania spojov), BVH strom, a v modelári len to, čo je vnútri orezania.
// Rozhranie ako OrbitControls (target, update, enabled, addEventListener('change')), aby ostatný kód (modelár, pohľady, Home) ostal.
import * as THREE from 'three';
import {computeBoundsTree, disposeBoundsTree, acceleratedRaycast} from 'three-mesh-bvh';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree; THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree; THREE.Mesh.prototype.raycast = acceleratedRaycast;

export function createNav({cam, dom, scene, renderer, joints, inMod, isPen}) {
  const ev = new THREE.EventDispatcher(), target = new THREE.Vector3(), rc = new THREE.Raycaster(), V = (x, y, z) => new THREE.Vector3(x, y, z);
  const ctl = {target, enabled: true, rotateSpeed: 1, update() { cam.lookAt(target); ev.dispatchEvent({type: 'change'}); }, addEventListener: (t, f) => ev.addEventListener(t, f), removeEventListener: (t, f) => ev.removeEventListener(t, f), dispatchEvent: e => ev.dispatchEvent(e), dispose() { off.forEach(f => f()); }};
  const off = [], on = (el, t, f, o) => { el.addEventListener(t, f, o); off.push(() => el.removeEventListener(t, f, o)); };
  const ROT = 0.0055;      // rad na pixel

  // ---------------------------------------------------------------- lúče
  let TG = null, TGt = 0, MB = null, MBt = 0;
  const targets = () => { const t = performance.now(); if (TG && t - TGt < 500) return TG; TG = [];
    scene.traverseVisible(o => { if (!o.isMesh || !o.material || o.material.visible === false || (o.userData && o.userData.spid) || (o.material.transparent && o.material.opacity < 0.3)) return;
      const g = o.geometry; if (!g.boundsTree && g.attributes.position && g.attributes.position.count > 300) { try { g.computeBoundsTree(); } catch (e) { /* bez stromu */ } } TG.push(o); }); TGt = t; return TG; };
  const inside = p => !(renderer.clippingPlanes || []).some(pl => pl.distanceToPoint(p) < -1e-4);      // modelár: len vnútri orezania
  const ndc = (x, y) => { const r = dom.getBoundingClientRect(); return [(x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1, r]; };
  const hitN = (nx, ny) => { rc.setFromCamera(new THREE.Vector2(nx, ny), cam); return rc.intersectObjects(targets(), false).find(h => inside(h.point)) || null; };
  const hitXY = (x, y) => { const [nx, ny] = ndc(x, y); return hitN(nx, ny); };
  const modelBox = () => { const t = performance.now(); if (MB && t - MBt < 3000) return MB; MB = new THREE.Box3(); targets().forEach(o => MB.expandByObject(o)); MBt = t; return MB; };
  // vzdialenosť k najbližšej konštrukcii v okolí pohľadu (sieť lúčov po obrazovke + lúč z kurzora)
  let NC = {t: 0, d: Infinity};
  const nearest = (x, y) => { const h = hitXY(x, y); let d = h ? h.distance : Infinity; const t = performance.now();
    if (t - NC.t > 120) { let dg = Infinity; for (const a of [-0.8, -0.4, 0, 0.4, 0.8]) for (const b of [-0.7, 0, 0.7]) { const q = hitN(a, b); if (q && q.distance < dg) dg = q.distance; } NC = {t, d: dg}; }
    d = Math.min(d, NC.d); if (!isFinite(d)) { const mb = modelBox(); d = mb.isEmpty() ? 3 : Math.max(0.5, mb.distanceToPoint(cam.position)); } return {d, h}; };

  // ---------------------------------------------------------------- stred otáčania
  let lastD = 0;
  const pivotAt = (x, y) => { const [nx, ny, r] = ndc(x, y), h = hitN(nx, ny), hd = h ? h.distance : null;
    // 1) spoj pri kurzore – len keď je naozaj „tu“ (nie za povrchom, nie na druhej strane strechy) a kamera je blízko
    if (cam.position.distanceTo(target) < 6 || inMod()) { let best = null; (joints() || []).forEach(c => { const P = V(c.at[0] / 1000, c.at[1] / 1000, c.at[2] / 1000); if (!inside(P)) return; const q = P.clone().project(cam); if (q.z > 1 || q.z < -1) return;
        const dc = P.distanceTo(cam.position); if (hd != null ? (dc > hd + 0.35 || dc < hd - 0.6) : dc > 1.5) return; const dd = Math.hypot((q.x - nx) * r.width / 2, (q.y - ny) * r.height / 2); if (dd < 60 && (!best || dd < best.dd)) best = {dd, P}; });
      if (best) { lastD = best.P.distanceTo(cam.position); return best.P; } }
    // 2) najbližšia konštrukcia v okolí kurzora (lúč často prekĺzne medzerou medzi prútmi až na vzdialenú stenu → stred metre ďaleko = „uskočí“)
    let dmin = hd != null ? hd : Infinity; if (hd == null || hd > 0.25) for (const [ox, oy] of [[22, 0], [-22, 0], [0, 22], [0, -22], [16, 16], [-16, 16], [16, -16], [-16, -16], [45, 0], [-45, 0], [0, 45], [0, -45]]) { const q = hitXY(x + ox, y + oy); if (q && q.distance < dmin) dmin = q.distance; }
    rc.setFromCamera(new THREE.Vector2(nx, ny), cam);
    if (h && h.distance <= dmin * 1.6 + 0.02) { lastD = h.distance; return h.point.clone(); }
    const d = isFinite(dmin) ? dmin : (lastD ? Math.min(lastD * 1.5, cam.position.distanceTo(target)) : cam.position.distanceTo(target)); lastD = d;
    return cam.position.clone().add(rc.ray.direction.clone().multiplyScalar(d)); };

  // ---------------------------------------------------------------- pohyby
  const rotate = (P, dx, dy) => { const up = cam.up.clone().normalize(); cam.updateMatrixWorld();
    const offv = cam.position.clone().sub(target), pol = offv.angleTo(up), right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).normalize();
    const a = Math.max(0.03 - pol, Math.min(Math.PI - 0.03 - pol, -dy * ROT * ctl.rotateSpeed));      // ťah dole = viac zhora; nepreklopiť cez zvislicu
    const q = new THREE.Quaternion().setFromAxisAngle(up, -dx * ROT * ctl.rotateSpeed).multiply(new THREE.Quaternion().setFromAxisAngle(right, a));
    [cam.position, target].forEach(v => v.sub(P).applyQuaternion(q).add(P)); ctl.update(); };
  const panBy = (dx, dy, depth) => { const r = dom.getBoundingClientRect(), k = 2 * depth * Math.tan(cam.fov * Math.PI / 360) / r.height; cam.updateMatrixWorld();
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1), mv = right.multiplyScalar(-dx * k).add(up.multiplyScalar(dy * k));
    cam.position.add(mv); target.add(mv); ctl.update(); };
  const panDepth = (x, y) => { const {d, h} = nearest(x, y), fw = target.clone().sub(cam.position).normalize(); return Math.min(h ? Math.max(0.02, h.point.clone().sub(cam.position).dot(fw)) : Infinity, Math.max(0.05, d * 2)); };
  const dolly = (x, y, f) => { const {d, h} = nearest(x, y), [nx, ny] = ndc(x, y); rc.setFromCamera(new THREE.Vector2(nx, ny), cam); const dir = rc.ray.direction.clone(), ref = Math.max(0.025, d * 1.4);
    let step = f < 1 ? ref * (1 - f) : -ref * (f - 1); if (h && step > 0) step = Math.min(step, Math.max(0, h.distance - 0.03));
    let mv = dir.multiplyScalar(step); const mb = modelBox();
    if (!mb.isEmpty()) { const nb = mb.clone().expandByScalar(Math.max(8, mb.getSize(V(0, 0, 0)).length() * 0.6)), np = cam.position.clone().add(mv); if (!nb.containsPoint(np)) mv = nb.clampPoint(np, V(0, 0, 0)).sub(cam.position); }
    cam.position.add(mv); target.add(mv);
    if (cam.position.distanceTo(target) < 0.05) target.copy(cam.position.clone().add(rc.ray.direction.clone().multiplyScalar(Math.max(0.05, d))));      // cieľ vždy pred kamerou
    cam.near = Math.max(0.002, Math.min(0.05, d / 40)); cam.updateProjectionMatrix(); ctl.update(); };

  // ---------------------------------------------------------------- vstupy
  // jeden stav: 'rot' | 'pan' | 'pinch' | null; pohyb sa zbiera a aplikuje raz za snímok (plynulo, bez zahltenia)
  // HLADKOSŤ (používateľ 30. 11.: „nie je to plynulé“): pohyb myši/kolieska sa nezapíše naraz, ale dobehne v niekoľkých snímkach (každý snímok polovica
  // zvyšku) – bez trhania z hrubých krokov myši a kolieska, bez zotrvačnosti navyše; po pustení len dokončí, čo ostalo
  let S = null, acc = [0, 0], raf = 0, cur = null, zAcc = 0, zAt = [0, 0]; const P2 = new Map();
  const flush = () => { raf = 0; let more = false;
    if (cur && (Math.abs(acc[0]) + Math.abs(acc[1]) > 0.05)) { const k = 0.5, dx = acc[0] * k, dy = acc[1] * k; acc[0] -= dx; acc[1] -= dy; if (cur.k === 'rot') rotate(cur.P, dx, dy); else panBy(dx, dy, cur.d); more = true; }
    else { acc = [0, 0]; if (!S) cur = null; }
    if (Math.abs(zAcc) > 0.002) { const z = zAcc * 0.35; zAcc -= z; dolly(zAt[0], zAt[1], Math.exp(z)); more = true; } else zAcc = 0;
    if (more || S) raf = requestAnimationFrame(flush); };
  const queue = () => { if (!raf) raf = requestAnimationFrame(flush); };
  on(dom, 'contextmenu', e => e.preventDefault());
  on(dom, 'pointerdown', e => { if (!ctl.enabled || e.pointerType === 'pen' || isPen()) return;
    if (e.pointerType === 'touch') { P2.set(e.pointerId, [e.clientX, e.clientY]); if (P2.size === 2) { const [a, b] = [...P2.values()], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; S = {k: 'pinch', mx, my, dist: Math.hypot(a[0] - b[0], a[1] - b[1]), d: panDepth(mx, my)}; acc = [0, 0]; return; } if (P2.size > 2) return; }
    const k = e.pointerType === 'touch' || e.button === 0 ? 'rot' : (e.button === 1 || e.button === 2) ? 'pan' : null; if (!k) return;
    S = {k, id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false}; if (k === 'rot') S.P = pivotAt(e.clientX, e.clientY); else S.d = panDepth(e.clientX, e.clientY); acc = [0, 0]; cur = S;
    try { dom.setPointerCapture(e.pointerId); } catch (x) { /* nič */ } });
  on(dom, 'pointermove', e => { if (!S) return;
    if (S.k === 'pinch') { if (!P2.has(e.pointerId)) return; P2.set(e.pointerId, [e.clientX, e.clientY]); if (P2.size < 2) return; const [a, b] = [...P2.values()], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dd = Math.hypot(a[0] - b[0], a[1] - b[1]);
      panBy(mx - S.mx, my - S.my, S.d); if (S.dist > 10 && dd > 10) { dolly(mx, my, S.dist / dd); S.d = Math.max(0.02, S.d * S.dist / dd); } S.mx = mx; S.my = my; S.dist = dd; return; }
    if (e.pointerId !== S.id) return; if (e.pointerType === 'touch') P2.set(e.pointerId, [e.clientX, e.clientY]);
    if (!S.moved && Math.hypot(e.clientX - S.x0, e.clientY - S.y0) < 3) return; S.moved = true;
    acc[0] += e.clientX - S.x; acc[1] += e.clientY - S.y; S.x = e.clientX; S.y = e.clientY; queue(); });
  const end = e => { if (e.pointerType === 'touch') { P2.delete(e.pointerId); if (S && S.k === 'pinch') { S = null; return; } } if (S && e.pointerId === S.id) { S = null; queue(); try { dom.releasePointerCapture(e.pointerId); } catch (x) { /* nič */ } } };
  on(dom, 'pointerup', end); on(dom, 'pointercancel', end); on(dom, 'lostpointercapture', e => { if (S && S.id === e.pointerId) S = null; });
  on(dom, 'wheel', e => { e.preventDefault(); if (!ctl.enabled) return; const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY; zAcc += Math.max(-0.5, Math.min(0.5, dy * 0.0012)); zAt = [e.clientX, e.clientY]; queue(); }, {passive: false});
  setTimeout(() => { try { targets(); modelBox(); } catch (e) { /* nič */ } }, 1500);      // BVH stromy vopred, nech prvý klik nečaká
  return ctl;
}
