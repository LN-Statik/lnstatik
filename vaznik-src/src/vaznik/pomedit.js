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
  let items = [], ovItems = [], hov = null, drag = null, on = false, LAST = null; const UNDO = []; const ogrp = new THREE.Group(); ogrp.renderOrder = 29; A.G.add(ogrp);
  const LM = c => new THREE.LineBasicMaterial({color: c, depthTest: false, transparent: true, opacity: 0.95});
  const clear = () => { items.forEach(o => o.el.remove()); items = []; grp.children.slice().forEach(o => { grp.remove(o); o.geometry.dispose(); o.material.dispose(); }); };
  const V = p => new THREE.Vector3(p[0] / 1000, p[1] / 1000, p[2] / 1000);
  const seg = (pts, c = '#7FD1FF') => { const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts.map(V)), LM(c)); l.renderOrder = 30; l.raycast = () => {}; grp.add(l); };
  const label = (P, html, cls = '', edit = null) => { const el = document.createElement('div'); el.className = 'vzk-ov-l pom ' + cls; el.innerHTML = html; ov.appendChild(el); items.push({P: V(P), el});
    if (edit) { el.classList.add('dim', 'ed'); el.onpointerdown = ev => ev.stopPropagation(); el.onclick = ev => { ev.stopPropagation(); const inp = document.createElement('input'); inp.className = 'vzk-ov-in'; inp.value = el.textContent.replace(/[^\d,.-]/g, ''); el.textContent = ''; el.appendChild(inp); inp.focus(); inp.select();
      inp.onkeydown = e2 => { e2.stopPropagation(); if (e2.key === 'Enter') { const v = +inp.value.replace(',', '.').replace(/\s/g, ''); if (isFinite(v)) edit(v); } if (e2.key === 'Escape') show(); }; }; }
    return el; };
  const post = () => { const r = A.dom.getBoundingClientRect(), hr = host.getBoundingClientRect(), v = new THREE.Vector3();
    items.concat(ovItems).forEach(o => { v.copy(o.P).project(A.cam); const vis = v.z < 1 && v.z > -1; o.el.style.display = vis ? '' : 'none'; if (!vis) return; o.el.style.left = ((v.x + 1) / 2 * r.width + r.left - hr.left) + 'px'; o.el.style.top = ((1 - v.y) / 2 * r.height + r.top - hr.top) + 'px'; }); };
  const pe = i => (POME.m[i] = POME.m[i] || {});
  const snap = (v, ev) => ev && ev.shiftKey ? Math.round(v) : Math.round(v / 10) * 10;
  const push = () => { UNDO.push(JSON.stringify(POME.m)); if (UNDO.length > 60) UNDO.shift(); };
  const commit = (lenChg = true) => { Object.keys(POME.m).forEach(k => { const e = POME.m[k]; if (!e.a && !e.b && !(e.cuts || []).length && !e.del) delete POME.m[k]; }); A.rebuildPom(lenChg); A.save(); if (lenChg) A.changed(); overviewBuild(); };      /* styk nemení spoje – bez prepočtu panelu a kontroly (rez sa „sekol“, 1. 12.) */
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
  /* prehľad všetkých pomúrnic: postaví sa raz (zapnutie / zmena), pri pohybe myši sa nemení – čísla neposkakujú (1. 12.) */
  function overviewBuild() { ovItems.forEach(o => o.el.remove()); ovItems = []; ogrp.children.slice().forEach(o => { ogrp.remove(o); o.geometry.dispose(); o.material.dispose(); }); if (!on) return;
    const n0 = items.length, g0 = grp.children.length; overview(); ovItems = items.splice(n0); grp.children.slice(g0).forEach(o => { grp.remove(o); ogrp.add(o); }); ovItems.forEach(o => { o.el.dataset.pi = o.pi; }); post(); }
  function overview() { platesOf(A.R).forEach(p => { const n0 = items.length; const g = geo(p), m = g.at(g.L / 2), e = POME.m[p.i] || {}, d = Math.round((e.a || 0) + (e.b || 0));
      label([m[0], m[1], g.z + 40], `${fm(g.L)}${d ? ` <i class="pd">${d > 0 ? '+' : ''}${fm(d)}</i>` : ''}`, 'ovl');
      [0, g.L].forEach(t => { const q = g.at(t); seg([[q[0] + g.n[0] * (p.hw + 25), q[1] + g.n[1] * (p.hw + 25), g.z + 1], [q[0] - g.n[0] * (p.hw + 25), q[1] - g.n[1] * (p.hw + 25), g.z + 1]], '#7FD1FF'); });      /* konce – kde chytiť */
      const marks = [0, ...p.cuts.filter(c => c > 0 && c < g.L), g.L]; if (marks.length > 2) marks.slice(1).forEach((mm, k) => { const q = g.at((marks[k] + mm) / 2); label([q[0], q[1], g.z + 1], fm(mm - marks[k]), 'ovs'); }); items.slice(n0).forEach(o => { o.pi = p.i; }); }); }
  function outline(p) { const z = p.top + 1, h = p.top - (p.ph || 45), Q = p.quad, pts = []; for (let i = 0; i < 4; i++) { const a = Q[i], b = Q[(i + 1) % 4]; pts.push([a[0], a[1], z], [b[0], b[1], z], [a[0], a[1], h], [b[0], b[1], h], [a[0], a[1], z], [a[0], a[1], h]); } seg(pts, '#7FD1FF'); }
  // VÝBER (1. 12.: „vyznačiť si pomúrnicu, s ktorou robím… po reze neviem, ako ťahať“): klik = vybrať kus (medzi koncami / stykmi), vybraný kus má
  // na koncoch čeľuste (ako posuvné meradlo) – ťahaním konca sa mení dĺžka, ťahaním čeľuste pri styku sa styk posúva; klik do vybraného kusu = nový rez
  let sel = null;      // {i, k} – pomúrnica a poradie kusu
  const marksOf = (p, L) => [0, ...p.cuts.filter(c => c > 0 && c < L), L].sort((a, b) => a - b);
  const pieceAt = (p, L, s) => { const M = marksOf(p, L); for (let k = 0; k < M.length - 1; k++) if (s <= M[k + 1] || k === M.length - 2) return k; return 0; };
  const selP = () => { if (!sel) return null; const p = platesOf(A.R).find(q => q.i === sel.i); if (!p) { sel = null; return null; } const g = geo(p), M = marksOf(p, g.L); if (sel.k > M.length - 2) sel.k = M.length - 2; return {p, g, M, s0: M[sel.k], s1: M[sel.k + 1]}; };
  const gripAt = (S, s) => { const tol = Math.max(60, Math.min(150, (S.s1 - S.s0) / 4)); return Math.abs(s - S.s0) < tol ? 0 : Math.abs(s - S.s1) < tol ? 1 : null; };
  function boxSeg(p, g, s0, s1, col, lift = 0) { const z = p.top + 1 + lift, h = p.top - (p.ph || 45) - 1, w = p.hw + 2, Q = [[s0, -w], [s1, -w], [s1, w], [s0, w]].map(([t, o]) => { const a = g.at(t); return [a[0] + g.n[0] * o, a[1] + g.n[1] * o]; }), pts = [];
    for (let i = 0; i < 4; i++) { const a = Q[i], b = Q[(i + 1) % 4]; pts.push([a[0], a[1], z], [b[0], b[1], z], [a[0], a[1], h], [b[0], b[1], h], [a[0], a[1], z], [a[0], a[1], h]); } seg(pts, col); }
  function jaw(p, g, t, dir, col) { const a = g.at(t), z = p.top + 2, w = p.hw + 60, n = g.n, u = g.u, J = 34 * dir;      /* čeľusť: zvislá hrana cez šírku + zúbok smerom do kusu */
    seg([[a[0] + n[0] * w, a[1] + n[1] * w, z], [a[0] - n[0] * w, a[1] - n[1] * w, z], [a[0] + n[0] * w, a[1] + n[1] * w, z], [a[0] + n[0] * w + u[0] * J, a[1] + n[1] * w + u[1] * J, z], [a[0] - n[0] * w, a[1] - n[1] * w, z], [a[0] - n[0] * w + u[0] * J, a[1] - n[1] * w + u[1] * J, z]], col); }
  function show() { clear(); const S = on ? selP() : null, hiP = S ? S.p.i : (hov && hov.p ? hov.p.i : null); ovItems.forEach(o => { o.el.style.visibility = o.pi === hiP ? 'hidden' : ''; }); if (!on) { A.need(); return; }
    if (hov && hov.p && (!S || hov.p.i !== S.p.i)) { boxSeg(hov.p, hov.g, 0, hov.g.L, '#4A7A99'); label([...hov.g.at(hov.g.L / 2), hov.p.top + 60], `${fm(hov.g.L)} · klik = vybrať`, 'hint'); }
    if (!S) { A.dom.style.cursor = hov && hov.p ? 'pointer' : 'crosshair'; post(); A.need(); return; }
    const {p, g, M, s0, s1} = S, e = pe(p.i), o1 = -(p.hw + 90), o2 = -(p.hw + 190), dPm = Math.round((e.a || 0) + (e.b || 0));
    boxSeg(p, g, 0, g.L, '#3D6A88'); boxSeg(p, g, s0, s1, '#7FD1FF', 1);
    if (M.length > 2) M.slice(1).forEach((m, k) => { if (k !== sel.k) dimLine(g, M[k], m, o1, fm(m - M[k]), '#8A96A0'); });
    const isA = sel.k === 0, isB = sel.k === M.length - 2;
    dimLine(g, s0, s1, o1, `<b>${fm(s1 - s0)}</b>`, '#7FD1FF', v => { push(); const d = v - (s1 - s0); if (isB) e.b = Math.round((e.b || 0) + d); else e.cuts = (e.cuts || []).map(c => Math.abs(c - s1) < 0.5 ? Math.round(c + d) : c); commit(); });      /* dĺžka kusu – prepísať (mení pravý koniec / styk) */
    dimLine(g, 0, g.L, o2, `${fm(g.L)} mm${dPm ? ` <i class="pd">${dPm > 0 ? '+' : ''}${fm(dPm)}</i>` : ''}`, '#5A8FB0');
    if (e.a || e.b || (e.cuts || []).length) { const q = g.at(0), el = label([q[0] - g.n[0] * (p.hw + 280), q[1] - g.n[1] * (p.hw + 280), g.z + 1], '↺ Pamir', 'act'); el.onpointerdown = ev => ev.stopPropagation(); el.onclick = ev => { ev.stopPropagation(); push(); delete POME.m[p.i]; sel = null; commit(); show(); }; }
    const onSel = hov && hov.p && hov.p.i === p.i && hov.s >= s0 - 160 && hov.s <= s1 + 160, gr = onSel ? gripAt(S, hov.s) : null, dg = drag ? drag.side : gr;
    jaw(p, g, s0, 1, dg === 0 ? '#FFFFFF' : '#7FD1FF'); jaw(p, g, s1, -1, dg === 1 ? '#FFFFFF' : '#7FD1FF');
    if (drag) { A.dom.style.cursor = 'ew-resize'; const t = drag.side ? s1 : s0, q = g.at(t); label([q[0], q[1], g.z + 150], drag.cut != null ? `styk ${fm(t)}` : `${fm(g.L)} mm`, 'hint'); post(); A.need(); return; }
    if (gr != null) { const t = gr ? s1 : s0, q = g.at(t), joint = gr ? !isB : !isA; label([q[0], q[1], g.z + 150], joint ? 'styk – ťahaj · Delete = zrušiť' : (gr ? 'koniec' : 'začiatok') + ' – ťahaj', 'hint'); A.dom.style.cursor = 'ew-resize'; post(); A.need(); return; }
    if (!onSel) { A.dom.style.cursor = hov && hov.p ? 'pointer' : 'default'; post(); A.need(); return; }
    A.dom.style.cursor = 'none';
    let sc = snap(hov.s, hov.ev); if (LAST && LAST.i === p.i && Math.abs(LAST.s - hov.s) < 7) sc = LAST.sc; else LAST = {i: p.i, s: hov.s, sc}; const c = g.at(sc), z = g.z + 1, R0 = 110;
    const T = A.trussAt(p).map(t => ({s: t})).concat(M.map(m => ({s: m}))).filter(o => Math.abs(o.s - sc) > 1), bad = A.trussAt(p).some(t => Math.abs(t - sc) < 60), col = bad ? '#FF6B5E' : '#E8EEF2';
    seg([[c[0] - g.u[0] * R0, c[1] - g.u[1] * R0, z], [c[0] + g.u[0] * R0, c[1] + g.u[1] * R0, z], [c[0] - g.n[0] * (p.hw + 30), c[1] - g.n[1] * (p.hw + 30), z], [c[0] + g.n[0] * (p.hw + 30), c[1] + g.n[1] * (p.hw + 30), z]], bad ? '#FF6B5E' : '#7FD1FF');
    const lo = T.filter(o => o.s < sc).sort((a, b) => b.s - a.s)[0], hi = T.filter(o => o.s > sc).sort((a, b) => a.s - b.s)[0];
    if (lo) dimLine(g, lo.s, sc, p.hw + 70, fm(sc - lo.s), col); if (hi) dimLine(g, sc, hi.s, p.hw + 70, fm(hi.s - sc), col);
    label([c[0] + g.n[0] * (p.hw + 40), c[1] + g.n[1] * (p.hw + 40), z + 120], `${bad ? 'pod väzníkom! ' : ''}klik = rez ${fm(sc)}`, bad ? 'warn' : 'hint');
    post(); A.need(); }

  // ---------------------------------------------------------------- udalosti (vracajú true = spracované)
  function move(ev) { if (!on) return false; const H = hit(ev);
    if (drag) { const S = selP(); if (!S) { drag = null; return true; } const g0 = geo(drag.p0), s = sOnAxis(H.rc, drag.p0, g0); if (s != null) { const e = pe(S.p.i);
        if (drag.cut != null) { const lo = drag.lo + 50, hi = drag.hi - 50, v = Math.max(lo, Math.min(hi, snap(s, ev))); e.cuts = drag.cuts0.map(c => Math.abs(c - drag.cut) < 0.5 ? v : c); drag.curCut = v; }
        else if (drag.side === 1) e.b = snap((drag.b0 || 0) + (s - g0.L), ev); else { e.a = snap((drag.a0 || 0) - s, ev); e.cuts = drag.cuts0.map(c => c + (e.a - (drag.a0 || 0))); }      /* začiatok: styky ostávajú na mieste */
        A.rebuildPom(false); } hov = Object.assign(hit(ev), {ev}); show(); return true; }
    hov = H.p ? Object.assign(H, {ev}) : null; show(); return true; }
  function click(ev) { if (!on) return false;
    if (drag) { drag = null; commit(true); show(); return true; }
    const H = hit(ev); if (!H.p) { sel = null; show(); return true; } const {p, g, s} = H, S = selP();
    if (!S || S.p.i !== p.i || s < S.s0 - 160 || s > S.s1 + 160) { sel = {i: p.i, k: pieceAt(p, g.L, s)}; LAST = null; show(); return true; }      /* prvý klik = vybrať kus */
    const gr = gripAt(S, s), e = pe(p.i);
    if (gr != null) { push(); const t = gr ? S.s1 : S.s0, joint = gr ? sel.k < S.M.length - 2 : sel.k > 0;
      drag = joint ? {p0: p, side: gr, cut: t, cuts0: (e.cuts || []).slice(), lo: S.M[S.M.indexOf(t) - 1], hi: S.M[S.M.indexOf(t) + 1]} : {p0: p, side: gr, a0: e.a || 0, b0: e.b || 0, cuts0: (e.cuts || []).slice()}; return true; }
    push(); const v = LAST && LAST.i === p.i ? LAST.sc : snap(s, ev); e.cuts = (e.cuts || []).concat([v]); commit(false); sel = {i: p.i, k: pieceAt(platesOf(A.R).find(q => q.i === p.i), g.L, v - 1)}; hov = Object.assign(hit(ev), {ev}); show(); return true; }
  function key(ev) { if (!on) return false;
    if (ev.key === 'Escape') { if (drag) { const e = pe(drag.p0.i); if (drag.cut != null) e.cuts = drag.cuts0; else { e.a = drag.a0; e.b = drag.b0; e.cuts = drag.cuts0; } drag = null; A.rebuildPom(false); show(); return true; } if (sel) { sel = null; show(); return true; } return true; }      /* Esc režim nevypína, len odznačí (1. 12.) */
    if ((ev.key === 'Delete' || ev.key === 'Backspace')) { const S = selP(); if (!S) return true; const gr = hov && hov.p && hov.p.i === S.p.i ? gripAt(S, hov.s) : null, t = gr === 1 ? S.s1 : gr === 0 ? S.s0 : null, e = pe(S.p.i);
      if (t != null && (e.cuts || []).some(c => Math.abs(c - t) < 0.5)) { push(); e.cuts = e.cuts.filter(c => Math.abs(c - t) > 0.5); commit(false); show(); return true; }      /* styk pod myšou = zrušiť */
      push(); e.del = 1; sel = null; hov = null; commit(); show(); return true; }      /* inak zmazať vybranú pomúrnicu (Ctrl+Z = späť) */
    if ((ev.ctrlKey || ev.metaKey) && (ev.key === 'z' || ev.key === 'Z')) { if (!UNDO.length) return true; POME.m = JSON.parse(UNDO.pop()); commit(); show(); return true; }
    return false; }
  function setOn(v) { on = !!v; drag = null; hov = null; LAST = null; sel = null; if (A.mode) A.mode(on); overviewBuild(); if (!on) { clear(); A.dom.style.cursor = ''; } else show(); A.changed(); A.need(); }
  return {move, click, key, post, setOn, on: () => on, dispose: () => { clear(); ov.remove(); A.G.remove(grp); A.G.remove(ogrp); },
    revert: i => { push(); delete POME.m[i]; commit(); }, del: i => { push(); pe(i).del = 1; commit(); } };
}
