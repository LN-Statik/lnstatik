// ================================================================== ÚPRAVA POMÚRNICE PRIAMO V 3D (1. 12.)
// Používateľ: „presné modelovanie, pocit z presnosti ako vojenské hodinky“, „bez tabuľky“, „niečo podobné ako pri ukladaní skrutky“ – vybraný návrh 4:
//   • nástroj zapnutý → ukážeš na pomúrnicu: nitkový kríž na vrchu, kóty k najbližším väzníkom / stykom / koncom, dĺžky kusov
//   • pri konci (do 150 mm): kóta celej dĺžky + rozdiel oproti Pamiru; klik = ťahať koniec (prichytenie 10 mm, Shift 1 mm), klik = hotovo
//   • klik do vybraného kusu = rez → dve samostatné pomúrnice; ich konce sa ťahajú zvlášť (medzera bez pomúrnice), Delete na konci = spojiť; čísla kót sa dajú prepísať (klik na číslo)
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
  function overview() { platesOf(A.R).forEach(p => { const n0 = items.length; const g = geo(p), e = POME.m[p.i] || {}, d = Math.round((e.a || 0) + (e.b || 0)), one = p.pieces.length === 1;
      p.pieces.forEach(q => { const m = g.at((q.s0 + q.s1) / 2); label([m[0], m[1], g.z + 40], `${fm(q.s1 - q.s0)}${one && d ? ` <i class="pd">${d > 0 ? '+' : ''}${fm(d)}</i>` : ''}`, 'ovl');      /* každý kus = samostatná pomúrnica, vlastná dĺžka */
        [q.s0, q.s1].forEach(t => { const c = g.at(t); seg([[c[0] + g.n[0] * (p.hw + 25), c[1] + g.n[1] * (p.hw + 25), g.z + 1], [c[0] - g.n[0] * (p.hw + 25), c[1] - g.n[1] * (p.hw + 25), g.z + 1]], '#7FD1FF'); }); });      /* konce – kde chytiť */
      p.cuts.forEach(([lo, hi]) => { if (hi - lo < 1) return; const m = g.at((lo + hi) / 2); label([m[0], m[1], g.z + 1], `medzera ${fm(hi - lo)}`, 'ovs'); });
      items.slice(n0).forEach(o => { o.pi = p.i; }); }); }
  function outline(p) { const z = p.top + 1, h = p.top - (p.ph || 45), Q = p.quad, pts = []; for (let i = 0; i < 4; i++) { const a = Q[i], b = Q[(i + 1) % 4]; pts.push([a[0], a[1], z], [b[0], b[1], z], [a[0], a[1], h], [b[0], b[1], h], [a[0], a[1], z], [a[0], a[1], h]); } seg(pts, '#7FD1FF'); }
  // VÝBER (1. 12.: „vyznačiť si pomúrnicu, s ktorou robím… po reze neviem, ako ťahať“): klik = vybrať kus (medzi koncami / stykmi), vybraný kus má
  // na koncoch čeľuste (ako posuvné meradlo) – ťahaním konca sa mení dĺžka, ťahaním čeľuste pri styku sa styk posúva; klik do vybraného kusu = nový rez
  let sel = null;      // {i, k} – pomúrnica a poradie kusu (p.pieces)
  const pieceAt = (p, s) => { let best = 0, bd = 1e9; p.pieces.forEach((q, k) => { const d = s < q.s0 ? q.s0 - s : s > q.s1 ? s - q.s1 : 0; if (d < bd) { bd = d; best = k; } }); return best; };
  const selP = () => { if (!sel) return null; const p = platesOf(A.R).find(q => q.i === sel.i); if (!p || !p.pieces.length) { sel = null; return null; } if (sel.k > p.pieces.length - 1) sel.k = p.pieces.length - 1; const q = p.pieces[sel.k];
    return {p, g: geo(p), q, s0: q.s0, s1: q.s1, first: q.k === 0, last: q.k === p.cuts.length}; };
  const gripAt = (S, s) => { const tol = Math.max(60, Math.min(150, (S.s1 - S.s0) / 4)); return Math.abs(s - S.s0) < tol ? 0 : Math.abs(s - S.s1) < tol ? 1 : null; };
  const setCuts = (e, C) => { e.cuts = C.map(([l, h]) => Math.abs(h - l) < 0.5 ? Math.round(l) : [Math.round(l), Math.round(h)]); };      /* styk = číslo, medzera = [koniec, začiatok] */
  function boxSeg(p, g, s0, s1, col, lift = 0) { const z = p.top + 1 + lift, h = p.top - (p.ph || 45) - 1, w = p.hw + 2, Q = [[s0, -w], [s1, -w], [s1, w], [s0, w]].map(([t, o]) => { const a = g.at(t); return [a[0] + g.n[0] * o, a[1] + g.n[1] * o]; }), pts = [];
    for (let i = 0; i < 4; i++) { const a = Q[i], b = Q[(i + 1) % 4]; pts.push([a[0], a[1], z], [b[0], b[1], z], [a[0], a[1], h], [b[0], b[1], h], [a[0], a[1], z], [a[0], a[1], h]); } seg(pts, col); }
  function jaw(p, g, t, dir, col) { const a = g.at(t), z = p.top + 2, w = p.hw + 60, n = g.n, u = g.u, J = 34 * dir;      /* čeľusť: zvislá hrana cez šírku + zúbok smerom do kusu */
    seg([[a[0] + n[0] * w, a[1] + n[1] * w, z], [a[0] - n[0] * w, a[1] - n[1] * w, z], [a[0] + n[0] * w, a[1] + n[1] * w, z], [a[0] + n[0] * w + u[0] * J, a[1] + n[1] * w + u[1] * J, z], [a[0] - n[0] * w, a[1] - n[1] * w, z], [a[0] - n[0] * w + u[0] * J, a[1] - n[1] * w + u[1] * J, z]], col); }
  function show() { clear(); const S = on ? selP() : null, hiP = S ? S.p.i : (hov && hov.p ? hov.p.i : null); ovItems.forEach(o => { o.el.style.visibility = o.pi === hiP ? 'hidden' : ''; }); if (!on) { A.need(); return; }
    if (hov && hov.p && (!S || hov.p.i !== S.p.i)) { boxSeg(hov.p, hov.g, 0, hov.g.L, '#4A7A99'); label([...hov.g.at(hov.g.L / 2), hov.p.top + 60], `${fm(hov.g.L)} · klik = vybrať`, 'hint'); }
    if (!S) { A.dom.style.cursor = hov && hov.p ? 'pointer' : 'crosshair'; post(); A.need(); return; }
    const {p, g, q, s0, s1} = S, e = pe(p.i), o1 = -(p.hw + 90), o2 = -(p.hw + 190), dPm = Math.round((e.a || 0) + (e.b || 0));
    p.pieces.forEach((r, k) => { if (k !== sel.k) boxSeg(p, g, r.s0, r.s1, '#3D6A88'); }); boxSeg(p, g, s0, s1, '#7FD1FF', 1);
    p.pieces.forEach((r, k) => { if (k !== sel.k) dimLine(g, r.s0, r.s1, o1, fm(r.s1 - r.s0), '#8A96A0'); });
    p.cuts.forEach(([lo, hi]) => { if (hi - lo >= 1) dimLine(g, lo, hi, o1, `medzera ${fm(hi - lo)}`, '#5A8FB0'); });
    dimLine(g, s0, s1, o1, `<b>${fm(s1 - s0)}</b>`, '#7FD1FF', v => { push(); const d = Math.round(v - (s1 - s0)); if (S.last) e.b = Math.round((e.b || 0) + d); else { const C = p.cuts.map(c => c.slice()), c = C[q.k]; c[0] = Math.min(c[1], c[0] + d); setCuts(e, C); } commit(); });      /* dĺžka kusu – prepísať (mení pravý koniec) */
    if (p.pieces.length > 1 || dPm) dimLine(g, 0, g.L, o2, `${fm(g.L)} mm${dPm ? ` <i class="pd">${dPm > 0 ? '+' : ''}${fm(dPm)}</i>` : ''}`, '#5A8FB0');
    if (e.a || e.b || (e.cuts || []).length) { const c0 = g.at(0), el = label([c0[0] - g.n[0] * (p.hw + 280), c0[1] - g.n[1] * (p.hw + 280), g.z + 1], '↺ Pamir', 'act'); el.onpointerdown = ev => ev.stopPropagation(); el.onclick = ev => { ev.stopPropagation(); push(); delete POME.m[p.i]; sel = null; commit(); show(); }; }
    const onSel = hov && hov.p && hov.p.i === p.i && hov.s >= s0 - 160 && hov.s <= s1 + 160, gr = onSel ? gripAt(S, hov.s) : null, dg = drag ? drag.side : gr;
    jaw(p, g, s0, 1, dg === 0 ? '#FFFFFF' : '#7FD1FF'); jaw(p, g, s1, -1, dg === 1 ? '#FFFFFF' : '#7FD1FF');
    if (drag) { A.dom.style.cursor = 'ew-resize'; const t = drag.side ? s1 : s0, c = g.at(t); label([c[0], c[1], g.z + 150], `${fm(s1 - s0)} mm`, 'hint'); post(); A.need(); return; }
    if (gr != null) { const t = gr ? s1 : s0, c = g.at(t), inner = gr ? !S.last : !S.first; label([c[0], c[1], g.z + 150], (gr ? 'koniec' : 'začiatok') + ' – ťahaj' + (inner ? ' · Delete = spojiť' : ''), 'hint'); A.dom.style.cursor = 'ew-resize'; post(); A.need(); return; }
    if (!onSel) { A.dom.style.cursor = hov && hov.p ? 'pointer' : 'default'; post(); A.need(); return; }
    A.dom.style.cursor = 'none';
    let sc = snap(hov.s, hov.ev); if (LAST && LAST.i === p.i && Math.abs(LAST.s - hov.s) < 7) sc = LAST.sc; else LAST = {i: p.i, s: hov.s, sc}; const c = g.at(sc), z = g.z + 1, R0 = 110;
    const T = A.trussAt(p).map(t => ({s: t})).concat(p.pieces.flatMap(r => [{s: r.s0}, {s: r.s1}])).filter(o => Math.abs(o.s - sc) > 1), bad = A.trussAt(p).some(t => Math.abs(t - sc) < 60), col = bad ? '#FF6B5E' : '#E8EEF2';
    seg([[c[0] - g.u[0] * R0, c[1] - g.u[1] * R0, z], [c[0] + g.u[0] * R0, c[1] + g.u[1] * R0, z], [c[0] - g.n[0] * (p.hw + 30), c[1] - g.n[1] * (p.hw + 30), z], [c[0] + g.n[0] * (p.hw + 30), c[1] + g.n[1] * (p.hw + 30), z]], bad ? '#FF6B5E' : '#7FD1FF');
    const lo = T.filter(o => o.s < sc).sort((a, b) => b.s - a.s)[0], hi = T.filter(o => o.s > sc).sort((a, b) => a.s - b.s)[0];
    if (lo) dimLine(g, lo.s, sc, p.hw + 70, fm(sc - lo.s), col); if (hi) dimLine(g, sc, hi.s, p.hw + 70, fm(hi.s - sc), col);
    label([c[0] + g.n[0] * (p.hw + 40), c[1] + g.n[1] * (p.hw + 40), z + 120], `${bad ? 'pod väzníkom! ' : ''}klik = rez ${fm(sc)}`, bad ? 'warn' : 'hint');
    post(); A.need(); }

  // ---------------------------------------------------------------- udalosti (vracajú true = spracované)
  function move(ev) { if (!on) return false; const H = hit(ev);
    if (drag) { const g0 = geo(drag.p0), s = sOnAxis(H.rc, drag.p0, g0); if (s != null) { const e = pe(drag.p0.i), v = Math.max(drag.min, Math.min(drag.max, snap(s + drag.off, ev)));
        if (drag.kind === 'a') { e.a = Math.round((drag.a0 || 0) - v); setCuts(e, drag.C0.map(c => c.map(x => x + e.a - (drag.a0 || 0)))); }      /* začiatok: rezy ostávajú na mieste */
        else if (drag.kind === 'b') e.b = Math.round((drag.b0 || 0) + v - g0.L);
        else { const C = drag.C0.map(c => c.slice()); C[drag.ci][drag.kind === 'lo' ? 0 : 1] = v; setCuts(e, C); }
        A.rebuildPom(false); } hov = Object.assign(hit(ev), {ev}); show(); return true; }
    hov = H.p ? Object.assign(H, {ev}) : null; show(); return true; }
  function click(ev) { if (!on) return false;
    if (drag) { drag = null; commit(true); show(); return true; }
    const H = hit(ev); if (!H.p) { sel = null; show(); return true; } const {p, s} = H, S = selP();
    if (!S || S.p.i !== p.i || s < S.s0 - 160 || s > S.s1 + 160) { sel = {i: p.i, k: pieceAt(p, s)}; LAST = null; show(); return true; }      /* prvý klik = vybrať kus */
    const gr = gripAt(S, s), e = pe(p.i), C0 = p.cuts.map(c => c.slice());
    if (gr != null) { push(); const k = S.q.k;      /* koniec kusu ťahať – pri reze sa otvorí medzera, kusy sú samostatné */
      drag = gr === 0 ? (S.first ? {kind: 'a', min: -1e5, max: S.s1 - 50} : {kind: 'hi', ci: k - 1, min: C0[k - 1][0], max: S.s1 - 50})
        : (S.last ? {kind: 'b', min: S.s0 + 50, max: 1e6} : {kind: 'lo', ci: k, min: S.s0 + 50, max: C0[k][1]});
      Object.assign(drag, {p0: p, side: gr, C0, a0: e.a || 0, b0: e.b || 0, off: (gr ? S.s1 : S.s0) - s});      /* koniec neskočí pod kurzor – ťahá sa o posun */ return true; }
    push(); const v = LAST && LAST.i === p.i ? LAST.sc : snap(s, ev); setCuts(e, C0.concat([[v, v]]).sort((x, y) => x[0] - y[0])); commit(false); sel = {i: p.i, k: sel.k}; hov = Object.assign(hit(ev), {ev}); show(); return true; }      /* rez = dva kusy, vybraný ostáva ľavý */
  function key(ev) { if (!on) return false;
    if (ev.key === 'Escape') { if (drag) { const e = pe(drag.p0.i); e.a = drag.a0; e.b = drag.b0; setCuts(e, drag.C0); drag = null; A.rebuildPom(false); show(); return true; } if (sel) { sel = null; show(); return true; } return true; }      /* Esc režim nevypína, len odznačí (1. 12.) */
    if ((ev.key === 'Delete' || ev.key === 'Backspace')) { const S = selP(); if (!S) return true; const {p, q} = S, e = pe(p.i), C = p.cuts.map(c => c.slice()), gr = hov && hov.p && hov.p.i === p.i ? gripAt(S, hov.s) : null;
      if (gr === 0 && !S.first) { push(); const gap = C[q.k - 1][1] - C[q.k - 1][0] > 1; C.splice(q.k - 1, 1); setCuts(e, C); sel.k = Math.max(0, sel.k - 1); commit(gap); show(); return true; }      /* rez pod myšou = spojiť kusy */
      if (gr === 1 && !S.last) { push(); const gap = C[q.k][1] - C[q.k][0] > 1; C.splice(q.k, 1); setCuts(e, C); commit(gap); show(); return true; }
      push();      /* inak zmazať vybraný kus (Ctrl+Z = späť) */
      if (p.pieces.length === 1) e.del = 1;
      else if (S.first) { const t = C[0][1]; C.shift(); e.a = Math.round((e.a || 0) - t); setCuts(e, C.map(c => c.map(x => x - t))); }
      else if (S.last) { const t = C[C.length - 1][0]; C.pop(); e.b = Math.round((e.b || 0) - (S.g.L - t)); setCuts(e, C); }
      else { const lo = C[q.k - 1][0], hi = C[q.k][1]; C.splice(q.k - 1, 2, [lo, hi]); setCuts(e, C); }
      sel = null; hov = null; commit(); show(); return true; }
    if ((ev.ctrlKey || ev.metaKey) && (ev.key === 'z' || ev.key === 'Z')) { if (!UNDO.length) return true; POME.m = JSON.parse(UNDO.pop()); commit(); show(); return true; }
    return false; }
  function setOn(v) { on = !!v; drag = null; hov = null; LAST = null; sel = null; if (A.mode) A.mode(on); overviewBuild(); if (!on) { clear(); A.dom.style.cursor = ''; } else show(); A.changed(); A.need(); }
  return {move, click, key, post, setOn, on: () => on, dispose: () => { clear(); ov.remove(); A.G.remove(grp); A.G.remove(ogrp); },
    revert: i => { push(); delete POME.m[i]; commit(); }, del: i => { push(); pe(i).del = 1; commit(); } };
}
