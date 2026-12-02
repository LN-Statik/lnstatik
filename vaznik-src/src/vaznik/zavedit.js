// ================================================================== ZAVETRENIE – KRESLENIE A ÚPRAVY V 3D (2. 12.)
// Používateľ: „Pamir robí stuženie nahovno – vymazať, pridať, nakresliť“; schválená ukážka: rovnaký pocit ako pri pomúrnici a skrutkách.
//   • klik na pás väzníka = začiatok latky (prichytí sa do roviny väzníka, k existujúcim koncom latiek), klik na druhý väzník = koniec; Shift = voľne
//   • klik na latku = výber; koniec latky chytiť a ťahať; profil 30×80 / 40×100; Delete = zmazať; „↻ opakovať“ = kópie na ďalšie väzníky (Enter)
//   • Esc = zrušiť rozrobené / odznačiť (režim nevypína), Ctrl+Z = krok späť
// Úpravy sú vrstva nad Pamirom (ZAVE) – ukladajú sa so spojmi zákazky.
import * as THREE from 'three';
import {ZAVE, zavApply} from './spoje.js';

const fm = v => Math.round(v).toLocaleString('sk-SK');
const PROF = [[30, 80], [40, 100]];

export function zavTool(A) {
  // A: {R, G, cam, dom, ray(ev), need(), save(), rebuild(), mode(on)}
  const host = A.dom.parentNode, ov = document.createElement('div'); ov.className = 'vzk-3dov'; host.appendChild(ov);
  const grp = new THREE.Group(); grp.renderOrder = 30; A.G.add(grp);
  let items = [], on = false, hov = null, sel = null, drag = null, draw = null, rep = null; const UNDO = [];
  const LM = (c, op = 0.95) => new THREE.LineBasicMaterial({color: c, depthTest: false, transparent: true, opacity: op});
  const clear = () => { items.forEach(o => o.el.remove()); items = []; grp.children.slice().forEach(o => { grp.remove(o); o.geometry.dispose(); o.material.dispose(); }); };
  const V = p => new THREE.Vector3(p[0] / 1000, p[1] / 1000, p[2] / 1000);
  const seg = (pts, c = '#7FD1FF') => { const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts.map(V)), LM(c)); l.renderOrder = 31; l.raycast = () => {}; grp.add(l); };
  const ghost = (a, b, w, h, c = 0x7FD1FF, op = 0.4) => { const d = V(b).sub(V(a)), L = d.length(); if (L < 0.01) return; const m = new THREE.Mesh(new THREE.BoxGeometry(L, w / 1000, h / 1000), new THREE.MeshBasicMaterial({color: c, transparent: true, opacity: op, depthWrite: false, depthTest: false}));
    m.position.copy(V(a).add(V(b)).multiplyScalar(0.5)); const X = d.clone().normalize(), Zw = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3().crossVectors(Zw, X); if (Y.length() < 1e-3) Y.set(0, 1, 0); Y.normalize(); const Z = new THREE.Vector3().crossVectors(X, Y);
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); m.renderOrder = 30; m.raycast = () => {}; grp.add(m); };
  const label = (P, html, cls = '') => { const el = document.createElement('div'); el.className = 'vzk-ov-l pom ' + cls; el.innerHTML = html; ov.appendChild(el); items.push({P: V(P), el}); return el; };
  const post = () => { const r = A.dom.getBoundingClientRect(), hr = host.getBoundingClientRect(), v = new THREE.Vector3();
    items.forEach(o => { v.copy(o.P).project(A.cam); const vis = v.z < 1 && v.z > -1; o.el.style.display = vis ? '' : 'none'; if (!vis) return; o.el.style.left = ((v.x + 1) / 2 * r.width + r.left - hr.left) + 'px'; o.el.style.top = ((1 - v.y) / 2 * r.height + r.top - hr.top) + 'px'; }); };
  const scr = P => { const r = A.dom.getBoundingClientRect(), v = V(P).project(A.cam); return [(v.x + 1) / 2 * r.width + r.left, (1 - v.y) / 2 * r.height + r.top]; };
  const BR = () => A.R.pmr.layout.braces || [], O = () => A.R.pmr.layout.braces0 || BR();
  const push = () => { UNDO.push(JSON.stringify(ZAVE)); if (UNDO.length > 60) UNDO.shift(); };
  const commit = () => { zavApply(A.R); A.rebuild(); A.save(); };
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const ang = (a, b) => Math.round(Math.atan2(Math.abs(b[2] - a[2]), Math.hypot(b[0] - a[0], b[1] - a[1])) * 180 / Math.PI);
  const r1 = P => P.map(x => Math.round(x * 10) / 10);

  // väzník pod bodom: rovina stojaceho väzníka danej značky najbližšie k bodu
  const trussOf = (P, mk) => { let best = null; A.R.sol.forEach(S => { if (mk && S.tm !== mk) return; const F = A.R.byMark[S.tm]; if (!F || F.brace || S.lie || !S.n) return; const d = (P[0] - S.P0[0]) * S.n[0] + (P[1] - S.P0[1]) * S.n[1];
    if (Math.abs(d) > (S.w2 || 30) + 25) return; if (!best || Math.abs(d) < Math.abs(best.d)) best = {S, d}; }); return best; };
  /* PRICHYTENIE: koniec existujúcej latky do 12 px; inak bod na väzníku posunutý do jeho strednej roviny (Shift = presne kam ukazuješ) */
  function hit(ev, skip) { const rc = A.ray(ev), M = []; A.G.traverse(o => { if (o.isMesh && o.visible !== false && (o.userData.mk || o.userData.br)) M.push(o); }); const H = rc.intersectObjects(M, false);
    const out = {}; const hb = H.find(h => h.object.userData.br && h.object.userData.bi !== skip); if (hb && (!H[0] || H[0] === hb || H[0].distance > hb.distance - 0.02)) out.bi = hb.object.userData.bi;
    if (!ev.shiftKey) { let bd = 12; BR().forEach((q, i) => { if (q.del || i === skip) return; [q.a, q.b].forEach(P => { const s = scr(P), d = Math.hypot(s[0] - ev.clientX, s[1] - ev.clientY); if (d < bd) { bd = d; out.P = P.slice(); out.nm = 'koniec latky'; out.snap = 1; } }); }); if (out.P) return out; }
    const hw = H.find(h => h.object.userData.mk); if (!hw) return out; const P = hw.point.clone().multiplyScalar(1000), p = [P.x, P.y, P.z], t = trussOf(p, hw.object.userData.mk);
    if (t && !ev.shiftKey) { out.P = r1([p[0] - t.S.n[0] * t.d, p[1] - t.S.n[1] * t.d, p[2]]); out.nm = 'väzník ' + t.S.tm; out.snap = 1; } else { out.P = r1(p); out.nm = t ? 'väzník ' + t.S.tm : ''; } out.tr = t; return out; }

  // ---------------------------------------------------------------- zobrazenie
  const cross = (P, c = '#E8EEF2', s = 55) => seg([[P[0] - s, P[1], P[2]], [P[0] + s, P[1], P[2]], [P[0], P[1] - s, P[2]], [P[0], P[1] + s, P[2]], [P[0], P[1], P[2] - s], [P[0], P[1], P[2] + s]], c);
  const up = (P, k = 1) => [P[0], P[1], P[2] + 160 * k];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 + 60];
  const nearEnd = (q, ev) => { if (!ev) return null; const sa = scr(q.a), sb = scr(q.b), da = Math.hypot(sa[0] - ev.clientX, sa[1] - ev.clientY), db = Math.hypot(sb[0] - ev.clientX, sb[1] - ev.clientY); return Math.min(da, db) > 18 ? null : da < db ? 'a' : 'b'; };
  /* kópie na ďalšie väzníky: posun o vzdialenosť rovnobežných väzníkov od väzníka pod začiatkom latky, smer a počet podľa kurzora */
  function repOffsets(q, cur) { const t = trussOf(q.a); if (!t || !cur) return []; const S0 = t.S, n = S0.n, dc = (cur[0] - S0.P0[0]) * n[0] + (cur[1] - S0.P0[1]) * n[1], D = new Set();
    A.R.sol.forEach(S => { const F = A.R.byMark[S.tm]; if (!F || F.brace || S.lie || !S.n || Math.abs(S.n[0] * n[0] + S.n[1] * n[1]) < 0.995) return; const d = Math.round((S.P0[0] - S0.P0[0]) * n[0] + (S.P0[1] - S0.P0[1]) * n[1]); if (Math.abs(d) > 50 && Math.sign(d) === Math.sign(dc) && Math.abs(d) <= Math.abs(dc) + 50) D.add(d); });
    return [...D].sort((x, y) => Math.abs(x) - Math.abs(y)).map(d => [n[0] * d, n[1] * d]); }

  function show() { clear(); if (!on) return; const B = BR();
    if (rep) { const q = B[rep.bi]; if (!q) { rep = null; return show(); } seg([q.a, q.b]); const offs = repOffsets(q, hov && hov.P); rep.offs = offs;
      offs.forEach(o => { const a = [q.a[0] + o[0], q.a[1] + o[1], q.a[2]], b = [q.b[0] + o[0], q.b[1] + o[1], q.b[2]]; ghost(a, b, q.w || 30, q.h || 80, 0x7FD1FF, 0.3); seg([a, b], '#5A8FB0'); });
      label(up(q.b, 2), offs.length ? `↻ ${offs.length}× ďalej · klik / Enter = vložiť · Esc = zrušiť` : 'ukáž, kam opakovať (na ďalšie väzníky) · Esc = zrušiť', 'hint'); A.dom.style.cursor = 'crosshair'; post(); A.need(); return; }
    if (draw) { const a = draw.a; cross(a, '#9BE89B'); if (hov && hov.P) { const b = hov.P; ghost(a, b, 30, 80); seg([a, b], '#FFFFFF'); cross(b, hov.snap ? '#9BE89B' : '#E8EEF2');
        label(mid(a, b), `<b>${fm(Math.round(len(a, b) / 5) * 5)}</b> · ${ang(a, b)}°`, 'ovl'); label(up(b), (hov.nm ? hov.nm + ' · ' : '') + 'klik = koniec latky', 'hint'); }
      label(up(a, -1.2), 'Esc = zrušiť · Shift = voľne', 'ovs'); A.dom.style.cursor = 'crosshair'; post(); A.need(); return; }
    if (sel != null && B[sel] && !B[sel].del) { const q = B[sel]; ghost(q.a, q.b, (q.w || 30) + 8, (q.h || 80) + 8, 0x7FD1FF, 0.25); seg([q.a, q.b]);
      const pa = drag ? null : nearEnd(q, hov && hov.ev); [['a', q.a], ['b', q.b]].forEach(([k, P]) => cross(P, (drag && drag.end === k) || pa === k ? '#FFFFFF' : '#7FD1FF', 45));
      label(mid(q.a, q.b), `<b>${fm(len(q.a, q.b))}</b> · ${ang(q.a, q.b)}°`, 'ovl');
      if (drag) { const P = q[drag.end]; label(up(P), (drag.nm ? drag.nm + ' · ' : '') + 'klik = položiť', 'hint'); A.dom.style.cursor = 'grabbing'; post(); A.need(); return; }
      if (pa) label(up(q[pa]), 'koniec – klik = ťahať · Delete = zmazať latku', 'hint');
      const c = [(q.a[0] + q.b[0]) / 2, (q.a[1] + q.b[1]) / 2, Math.min(q.a[2], q.b[2]) - 120], el = label(c, PROF.map(([w, h]) => `<span data-p="${w}x${h}" class="${(q.w || 30) === w && (q.h || 80) === h ? 'on' : ''}">${w}×${h}</span>`).join('') + '<span data-rep>↻ opakovať</span><span data-del>zmazať</span>', 'wch');
      el.onpointerdown = ev => ev.stopPropagation(); el.onclick = ev => { ev.stopPropagation(); const t = ev.target.closest('span'); if (!t) return; if (t.dataset.del != null) return delSel(); if (t.dataset.rep != null) { rep = {bi: sel}; return show(); }
        const [w, h] = t.dataset.p.split('x').map(Number); push(); setBr(sel, {w, h}); commit(); show(); };
      A.dom.style.cursor = pa ? 'grab' : 'default'; }
    if (hov && hov.bi != null && hov.bi !== sel && !drag) { const q = B[hov.bi]; if (q && !q.del) { seg([q.a, q.b], '#4A7A99'); label(mid(q.a, q.b), `${fm(len(q.a, q.b))} · klik = vybrať`, 'hint'); } A.dom.style.cursor = 'pointer'; }
    else if (hov && hov.P && sel == null) { cross(hov.P, hov.snap ? '#9BE89B' : '#E8EEF2'); label(up(hov.P), (hov.nm ? hov.nm + ' · ' : '') + 'klik = začať latku', 'hint'); A.dom.style.cursor = 'crosshair'; }
    post(); A.need(); }

  // ---------------------------------------------------------------- úpravy
  const setBr = (i, o) => { const n0 = O().length, q = BR()[i]; if (i >= n0) { Object.assign(ZAVE.add[i - n0], o); return; } const m = ZAVE.mv[i] || {a: q.a, b: q.b, w: q.w, h: q.h}; ZAVE.mv[i] = Object.assign(m, o); };
  function delSel() { if (sel == null) return true; push(); const n0 = O().length; if (sel >= n0 && sel === n0 + ZAVE.add.length - 1) ZAVE.add.pop(); else { ZAVE.del[sel] = 1; delete ZAVE.mv[sel]; } sel = null; drag = null; commit(); show(); return true; }

  const onPlane = (ev, z) => { const rc = A.ray(ev), o = rc.ray.origin, d = rc.ray.direction; if (Math.abs(d.z) < 1e-6) return null; const t = (z / 1000 - o.z) / d.z; return t > 0 ? [(o.x + d.x * t) * 1000, (o.y + d.y * t) * 1000, z] : null; };
  function move(ev) { if (!on) return false; const H = hit(ev, drag ? sel : null); hov = Object.assign(H, {ev});
    if (rep) { const q = BR()[rep.bi]; if (q) hov.P = onPlane(ev, q.a[2]) || hov.P; }      /* opakovanie: kurzor kdekoľvek – vodorovná rovina začiatku latky */
    if (drag && H.P) { setBr(sel, {[drag.end]: H.P}); drag.nm = H.nm; zavApply(A.R); A.rebuild(); }
    show(); return true; }
  function click(ev) { if (!on) return false;
    if (rep) { const q = BR()[rep.bi]; if (q && rep.offs && rep.offs.length) { push(); rep.offs.forEach(o => ZAVE.add.push({a: r1([q.a[0] + o[0], q.a[1] + o[1], q.a[2]]), b: r1([q.b[0] + o[0], q.b[1] + o[1], q.b[2]]), w: q.w || 30, h: q.h || 80})); commit(); } rep = null; show(); return true; }
    if (drag) { drag = null; A.save(); show(); return true; }
    const H = hit(ev, null);
    if (draw) { if (!H.P || len(draw.a, H.P) < 150) return true; push(); ZAVE.add.push({a: draw.a, b: H.P, w: 30, h: 80}); draw = null; commit(); sel = BR().length - 1; show(); return true; }      /* nová latka ostane vybraná – hneď sa dá opakovať */
    if (sel != null && BR()[sel]) { const pa = nearEnd(BR()[sel], ev); if (pa) { push(); drag = {end: pa}; show(); return true; } }
    if (H.bi != null) { sel = H.bi; show(); return true; }
    if (sel != null) { sel = null; show(); return true; }
    if (H.P) { draw = {a: H.P}; show(); return true; }
    return true; }
  function key(ev) { if (!on) return false;
    if (ev.key === 'Escape') { if (drag) { drag = null; if (UNDO.length) { const z = JSON.parse(UNDO.pop()); Object.assign(ZAVE, z); commit(); } } else if (draw) draw = null; else if (rep) rep = null; else sel = null; show(); return true; }      /* Esc režim nevypína */
    if (ev.key === 'Enter' && rep) return click(ev);
    if (ev.key === 'Delete' || ev.key === 'Backspace') return delSel();
    if ((ev.ctrlKey || ev.metaKey) && (ev.key === 'z' || ev.key === 'Z')) { if (UNDO.length) { const z = JSON.parse(UNDO.pop()); ZAVE.mv = z.mv; ZAVE.del = z.del; ZAVE.add = z.add; sel = null; drag = null; commit(); show(); } return true; }
    return false; }
  function setOn(v) { on = !!v; drag = null; draw = null; rep = null; sel = null; hov = null; if (A.mode) A.mode(on); if (!on) { clear(); A.dom.style.cursor = ''; } else show(); A.need(); }
  return {move, click, key, post, setOn, on: () => on, st: () => ({sel, draw: draw && draw.a, rep: !!rep, drag: !!drag}), hit: ev => { const h = hit(ev, null); return {bi: h.bi, P: h.P, nm: h.nm}; }, revert: () => { ZAVE.mv = {}; ZAVE.del = {}; ZAVE.add = []; sel = null; commit(); show(); }, dispose: () => { clear(); ov.remove(); A.G.remove(grp); }};
}
