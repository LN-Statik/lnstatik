// ================================================================== ÚPRAVA POMÚRNICE PRIAMO V 3D (1. 12.)
// Používateľ: „presné modelovanie, pocit z presnosti ako vojenské hodinky“, „bez tabuľky“, „niečo podobné ako pri ukladaní skrutky“ – vybraný návrh 4:
//   • nástroj zapnutý → ukážeš na pomúrnicu: nitkový kríž na vrchu, kóty k najbližším väzníkom / stykom / koncom, dĺžky kusov
//   • pri konci (do 150 mm): kóta celej dĺžky + rozdiel oproti Pamiru; klik = ťahať koniec (prichytenie 10 mm, Shift 1 mm), klik = hotovo
//   • inde klik = rez (styk); pri existujúcom styku klik = zrušiť styk; čísla kót sa dajú prepísať (klik na číslo)
//   • Ctrl+Z = krok späť, Esc = koniec ťahania / nástroja
// Úpravy sú vrstva nad Pamirom (POME.m) – ukladajú sa so spojmi zákazky, Pamir sa neprepisuje.
import * as THREE from 'three';
import {POME, platesOf} from './spoje.js';

const fm = v => Math.round(v).toLocaleString('sk-SK');

export function pomTool(A) {
  // A: {R, G, cam, dom, ray(ev), need(), trussAt(i) → [mm od začiatku osi], save(), changed(), rebuildPom()}
  const host = A.dom.parentNode, ov = document.createElement('div'); ov.className = 'vzk-3dov'; host.appendChild(ov);
  const grp = new THREE.Group(); grp.renderOrder = 30; A.G.add(grp);
  let items = [], hov = null, drag = null, on = false, LAST = null; const UNDO = [];
  const LM = c => new THREE.LineBasicMaterial({color: c, depthTest: false, transparent: true, opacity: 0.95});
  const clear = () => { items.forEach(o => o.el.remove()); items = []; grp.children.slice().forEach(o => { grp.remove(o); o.geometry.dispose(); o.material.dispose(); }); };
  const V = p => new THREE.Vector3(p[0] / 1000, p[1] / 1000, p[2] / 1000);
  const seg = (pts, c = '#7FD1FF') => { const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts.map(V)), LM(c)); l.renderOrder = 30; l.raycast = () => {}; grp.add(l); };
  const label = (P, html, cls = '', edit = null) => { const el = document.createElement('div'); el.className = 'vzk-ov-l pom ' + cls; el.innerHTML = html; ov.appendChild(el); items.push({P: V(P), el});
    if (edit) { el.classList.add('dim', 'ed'); el.onpointerdown = ev => ev.stopPropagation(); el.onclick = ev => { ev.stopPropagation(); const inp = document.createElement('input'); inp.className = 'vzk-ov-in'; inp.value = el.textContent.replace(/[^\d,.-]/g, ''); el.textContent = ''; el.appendChild(inp); inp.focus(); inp.select();
      inp.onkeydown = e2 => { e2.stopPropagation(); if (e2.key === 'Enter') { const v = +inp.value.replace(',', '.').replace(/\s/g, ''); if (isFinite(v)) edit(v); } if (e2.key === 'Escape') show(); }; }; }
    return el; };
  const post = () => { const r = A.dom.getBoundingClientRect(), hr = host.getBoundingClientRect(), v = new THREE.Vector3();
    items.forEach(o => { v.copy(o.P).project(A.cam); const vis = v.z < 1 && v.z > -1; o.el.style.display = vis ? '' : 'none'; if (!vis) return; o.el.style.left = ((v.x + 1) / 2 * r.width + r.left - hr.left) + 'px'; o.el.style.top = ((1 - v.y) / 2 * r.height + r.top - hr.top) + 'px'; }); };
  const pe = i => (POME.m[i] = POME.m[i] || {});
  const snap = (v, ev) => ev && ev.shiftKey ? Math.round(v) : Math.round(v / 10) * 10;
  const push = () => { UNDO.push(JSON.stringify(POME.m)); if (UNDO.length > 60) UNDO.shift(); };
  const commit = () => { Object.keys(POME.m).forEach(k => { const e = POME.m[k]; if (!e.a && !e.b && !(e.cuts || []).length && !e.del) delete POME.m[k]; }); A.rebuildPom(); A.save(); A.changed(); };
  // geometria vybranej pomúrnice: os A→B (už s úpravami), smer, normála von, výška vrchu
  const geo = p => { const L = Math.hypot(p.B[0] - p.A[0], p.B[1] - p.A[1]) || 1, u = [(p.B[0] - p.A[0]) / L, (p.B[1] - p.A[1]) / L], n = [-u[1], u[0]]; return {L, u, n, z: p.top, at: s => [p.A[0] + u[0] * s, p.A[1] + u[1] * s]}; };
  const inQuad = (Q, x, y) => { let c = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const a = Q[i], b = Q[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  // bod lúča najbližšie k osi pomúrnice (na ťahanie konca) – parameter s po osi
  const sOnAxis = (rc, p, g) => { const O = rc.ray.origin.clone().multiplyScalar(1000), D = rc.ray.direction, P0 = new THREE.Vector3(p.A[0], p.A[1], g.z), U = new THREE.Vector3(g.u[0], g.u[1], 0);
    const w = O.clone().sub(P0), a = D.dot(D), b = D.dot(U), c = 1, d = D.dot(w), e = U.dot(w), den = a * c - b * b; return Math.abs(den) < 1e-9 ? null : (a * e - b * d) / den; };

  function hit(ev) { const rc = A.ray(ev), PL = platesOf(A.R), pm = []; A.G.traverse(o => { if (o.isMesh && o.userData.pom) pm.push(o); });
    const h = rc.intersectObjects(pm, false)[0]; if (!h) return {rc}; const P = h.point.clone().multiplyScalar(1000), p = PL.find(q => inQuad(q.quad, P.x, P.y)); if (!p) return {rc};
    const g = geo(p), s0 = sOnAxis(rc, p, g), s = s0 != null ? s0 : (P.x - p.A[0]) * g.u[0] + (P.y - p.A[1]) * g.u[1]; return {rc, p, g, s}; }      /* poloha z lúča k osi – nitkový kríž neposkakuje medzi vrchom a bokom (1. 12.) */

  // ---------------------------------------------------------------- zobrazenie
  function dimLine(g, s0, s1, off, txt, col, edit) { const o = off, a = g.at(s0), b = g.at(s1), z = g.z + 1, n = g.n;
    const A0 = [a[0] + n[0] * o, a[1] + n[1] * o, z], B0 = [b[0] + n[0] * o, b[1] + n[1] * o, z], t = 12 * Math.sign(o || 1);
    seg([A0, B0, [a[0] + n[0] * (o - t), a[1] + n[1] * (o - t), z], [a[0] + n[0] * (o + t), a[1] + n[1] * (o + t), z], [b[0] + n[0] * (o - t), b[1] + n[1] * (o - t), z], [b[0] + n[0] * (o + t), b[1] + n[1] * (o + t), z]], col);
    return label([(A0[0] + B0[0]) / 2 + n[0] * 30 * Math.sign(o || 1), (A0[1] + B0[1]) / 2 + n[1] * 30 * Math.sign(o || 1), z], txt, '', edit); }
  function overview(skip) { platesOf(A.R).forEach(p => { if (skip === p.i) return; const g = geo(p), m = g.at(g.L / 2), e = POME.m[p.i] || {}, d = Math.round((e.a || 0) + (e.b || 0));
      label([m[0], m[1], g.z + 40], `${fm(g.L)}${d ? ` <i class="pd">${d > 0 ? '+' : ''}${fm(d)}</i>` : ''}`, 'ovl');
      [0, g.L].forEach(t => { const q = g.at(t); seg([[q[0] + g.n[0] * (p.hw + 25), q[1] + g.n[1] * (p.hw + 25), g.z + 1], [q[0] - g.n[0] * (p.hw + 25), q[1] - g.n[1] * (p.hw + 25), g.z + 1]], '#7FD1FF'); });      /* konce – kde chytiť */
      const marks = [0, ...p.cuts.filter(c => c > 0 && c < g.L), g.L]; if (marks.length > 2) marks.slice(1).forEach((mm, k) => { const q = g.at((marks[k] + mm) / 2); label([q[0], q[1], g.z + 1], fm(mm - marks[k]), 'ovs'); }); }); }
  function outline(p) { const z = p.top + 1, h = p.top - (p.ph || 45), Q = p.quad, pts = []; for (let i = 0; i < 4; i++) { const a = Q[i], b = Q[(i + 1) % 4]; pts.push([a[0], a[1], z], [b[0], b[1], z], [a[0], a[1], h], [b[0], b[1], h], [a[0], a[1], z], [a[0], a[1], h]); } seg(pts, '#7FD1FF'); }
  function show() { clear(); if (!on) { A.need(); return; } overview(hov && hov.p ? hov.p.i : null); if (!hov || !hov.p) { A.need(); return; } outline(hov.p); const {p, g, s} = hov, e = pe(p.i), L = g.L, o1 = -(p.hw + 90), o2 = -(p.hw + 190);
    const marks = [0, ...p.cuts.filter(c => c > 0 && c < L), L].sort((a, b) => a - b);
    // kusy (reťazová kóta) + celá dĺžka s rozdielom oproti Pamiru (klik = prepísať dĺžku – mení sa koniec)
    const dPm = Math.round((e.a || 0) + (e.b || 0));
    marks.slice(1).forEach((m, k) => { if (marks.length > 2) dimLine(g, marks[k], m, o1, fm(m - marks[k]), '#C9D1D8'); });
    dimLine(g, 0, L, o2, `${fm(L)} mm${dPm ? ` <i class="pd">${dPm > 0 ? '+' : ''}${fm(dPm)}</i>` : ''}`, '#7FD1FF', v => { push(); e.b = Math.round((e.b || 0) + (v - L)); commit(); });
    if (e.a || e.b || (e.cuts || []).length) { const q = g.at(0), el = label([q[0] - g.n[0] * (p.hw + 260), q[1] - g.n[1] * (p.hw + 260), g.z + 1], '↺ Pamir', 'act'); el.onpointerdown = ev => ev.stopPropagation(); el.onclick = ev => { ev.stopPropagation(); push(); delete POME.m[p.i]; commit(); hov = null; show(); }; }
    if (drag) { A.dom.style.cursor = 'ew-resize'; A.need(); return; }
    const end = s < 150 ? 'a' : s > L - 150 ? 'b' : null, near = p.cuts.find(c => Math.abs(c - s) < 25);
    if (end) { const q = g.at(end === 'a' ? 0 : L); seg([[q[0] + g.n[0] * (p.hw + 40), q[1] + g.n[1] * (p.hw + 40), g.z + 1], [q[0] - g.n[0] * (p.hw + 40), q[1] - g.n[1] * (p.hw + 40), g.z + 1]], '#7FD1FF');
      label([q[0], q[1], g.z + 140], end === 'a' ? 'začiatok – klik a ťahaj' : 'koniec – klik a ťahaj', 'hint'); A.dom.style.cursor = 'ew-resize'; A.need(); return; }
    A.dom.style.cursor = 'none';
    let sc = near != null ? near : snap(s, hov.ev); if (near == null && LAST && LAST.i === p.i && Math.abs(LAST.s - s) < 7) sc = LAST.sc; LAST = {i: p.i, s: near == null && LAST && LAST.i === p.i && Math.abs(LAST.s - s) < 7 ? LAST.s : s, sc}; const c = g.at(sc), z = g.z + 1, R0 = 110;
    seg([[c[0] - g.u[0] * R0, c[1] - g.u[1] * R0, z], [c[0] + g.u[0] * R0, c[1] + g.u[1] * R0, z], [c[0] - g.n[0] * (p.hw + 30), c[1] - g.n[1] * (p.hw + 30), z], [c[0] + g.n[0] * (p.hw + 30), c[1] + g.n[1] * (p.hw + 30), z]], near != null ? '#FF6B5E' : '#7FD1FF');
    // vzdialenosti k najbližšiemu väzníku / styku / koncu na oboch stranách
    const T = A.trussAt(p).map(t => ({s: t, k: 'väzník'})).concat(marks.map(m => ({s: m, k: m === 0 || m === L ? 'koniec' : 'styk'}))).filter(o => Math.abs(o.s - sc) > 1);
    const lo = T.filter(o => o.s < sc).sort((a, b) => b.s - a.s)[0], hi = T.filter(o => o.s > sc).sort((a, b) => a.s - b.s)[0], bad = A.trussAt(p).some(t => Math.abs(t - sc) < 60);
    if (lo) dimLine(g, lo.s, sc, p.hw + 70, `${fm(sc - lo.s)}`, bad ? '#FF6B5E' : '#E8EEF2'); if (hi) dimLine(g, sc, hi.s, p.hw + 70, `${fm(hi.s - sc)}`, bad ? '#FF6B5E' : '#E8EEF2');
    label([c[0] + g.n[0] * (p.hw + 40), c[1] + g.n[1] * (p.hw + 40), z + 120], near != null ? `styk ${fm(near)} · klik = zrušiť` : `${bad ? 'pod väzníkom! ' : ''}rez ${fm(sc)}`, near != null || bad ? 'warn' : 'hint');
    A.need(); }

  // ---------------------------------------------------------------- udalosti (vracajú true = spracované)
  function move(ev) { if (!on) return false; const H = hit(ev);
    if (drag) { const {p0, end} = drag, g0 = geo(p0), s = sOnAxis(H.rc, p0, g0); if (s != null) { const e = pe(p0.i); if (end === 'b') e.b = snap((drag.b0 || 0) + (s - g0.L), ev); else e.a = snap((drag.a0 || 0) - s, ev); A.rebuildPom(); const p = platesOf(A.R).find(q => q.i === p0.i); if (p) hov = {p, g: geo(p), s: end === 'b' ? geo(p).L : 0, ev}; } show(); return true; }
    hov = H.p ? Object.assign(H, {ev}) : null; if (!hov) A.dom.style.cursor = 'crosshair'; show(); return true; }
  function click(ev) { if (!on) return false;
    if (drag) { drag = null; commit(); show(); return true; }
    const H = hit(ev); if (!H.p) return true; const {p, g, s} = H, e = pe(p.i), L = g.L;
    if (s < 150 || s > L - 150) { push(); const end = s < 150 ? 'a' : 'b'; drag = {p0: p, end, a0: e.a || 0, b0: e.b || 0}; return true; }
    const near = p.cuts.find(c => Math.abs(c - s) < 25); push();
    if (near != null) { e.cuts = (e.cuts || []).filter(c => Math.abs(c - near) > 0.5); } else { e.cuts = (e.cuts || []).concat([snap(s, ev)]); }
    commit(); hov = Object.assign(hit(ev), {ev}); show(); return true; }
  function key(ev) { if (!on) return false;
    if (ev.key === 'Escape') { if (drag) { const e = pe(drag.p0.i); e.a = drag.a0; e.b = drag.b0; drag = null; A.rebuildPom(); show(); return true; } setOn(false); return true; }
    if ((ev.key === 'Delete' || ev.key === 'Backspace') && hov && hov.p) { push(); pe(hov.p.i).del = 1; hov = null; commit(); show(); return true; }      /* zmazať pomúrnicu (Ctrl+Z = späť) */
    if ((ev.ctrlKey || ev.metaKey) && (ev.key === 'z' || ev.key === 'Z')) { if (!UNDO.length) return true; POME.m = JSON.parse(UNDO.pop()); commit(); show(); return true; }
    return false; }
  function setOn(v) { on = !!v; drag = null; hov = null; LAST = null; if (A.mode) A.mode(on); if (!on) { clear(); A.dom.style.cursor = ''; } else show(); A.changed(); A.need(); }
  return {move, click, key, post, setOn, on: () => on, dispose: () => { clear(); ov.remove(); A.G.remove(grp); },
    revert: i => { push(); delete POME.m[i]; commit(); }, del: i => { push(); pe(i).del = 1; commit(); } };
}
