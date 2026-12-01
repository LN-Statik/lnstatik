// ================================================================== SPOJE – PRESNÉ KLADENIE A ÚPRAVA KUSOV PRIAMO V 3D (princíp z LNS Model, volny3d.js d465–d496)
// Používateľ 29. 11. 2026: „neskutočne dobrý systém pre 3D vkladanie spojovacích a spájacích prostriedkov – maximálne detailne a presne“;
// v LNS Model najlepšie fungovali voľne kladené prostriedky (skrutky, svorníky, klince).
//   • kladenie: ukážeš na plochu prvku → náhľad + kóty od konca a od hrán plochy (chytá sa stred, uzly, líca a osi iných prvkov);
//     dĺžka sa vyberie sama podľa skutočného dreva lúčom: hrúbka prvku + medzera + protikus (skrutka / klinec 0,6 × protikus, svorník cez oba + podložky a matica);
//     program si zapamätá, čo kus spája (nd = protikus);
//   • vybraný kus: ✥ na hlave = posun po ploche (s prichytením), ◎ na hrote = sklon (po 5°, Alt = 1°), ↻ = natočenie plechových kusov;
//     kóty ostávajú, klik na číslo = prepísať presne; rady kusov (rn × rs) pozdĺž a naprieč.
import * as THREE from 'three';

const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const V = a => new THREE.Vector3(a[0] / 1000, a[1] / 1000, a[2] / 1000);
const fm = v => (Math.round(v * 2) / 2).toLocaleString('sk-SK', {maximumFractionDigits: 1});
const AX = {U: 0, V: 1, N: 2}, FACE_AX = {U: ['V', 'N'], V: ['U', 'N'], N: ['U', 'V']};
export const RODS = new Set(['tht', 'skr', 'klin', 'kotva', 'tyc', 'hmoz']);

// rady kusov: s.rn = [n pozdĺž, n naprieč], s.rs = [rozteč pozdĺž, naprieč] (mm)
export const rowCount = s => Math.max(1, Math.round(+((s.rn || [])[0]) || 1)) * Math.max(1, Math.round(+((s.rn || [])[1]) || 1));
export function rowsOf(s) { const n1 = Math.max(1, Math.round(+((s.rn || [])[0]) || 1)), n2 = Math.max(1, Math.round(+((s.rn || [])[1]) || 1)), r = s.rs || [40, 30], out = [];
  for (let i = 0; i < n1; i++) for (let j = 0; j < n2; j++) out.push(i || j ? Object.assign({}, s, {c1: s.c1 + i * (+r[0] || 0), c2: s.c2 + j * (+r[1] || 0), rn: undefined}) : Object.assign({}, s, {rn: undefined})); return out; }

export function edit3d(A) {
  // A: {R, cam, dom, ctl, pickEl, elFrame, pieceLocal, pieceGeos, snapsAlong, lib, need, save, rebuild, changed, hideSp, ghost, clear, elName, MAT}
  const host = A.dom.parentNode, ov = document.createElement('div'); ov.className = 'vzk-3dov'; host.appendChild(ov);
  // údaje o kuse a prichytení v pevnom rámčeku vľavo dole (nič neprekrýva kóty ani kus)
  const info = document.createElement('div'); info.className = 'vzk-3dinfo'; host.appendChild(info); let INFO = [];
  const infoAdd = h => { INFO.push(h); info.innerHTML = INFO.map(x => `<div>${x}</div>`).join(''); info.style.display = 'block'; };
  const lines = new THREE.Group(); lines.renderOrder = 20; A.G.add(lines);
  let items = [];      // {P: Vector3, el, dx, dy}
  const LM = col => new THREE.LineBasicMaterial({color: col, depthTest: false, transparent: true, opacity: 0.95});
  function clearAll() { INFO = []; info.innerHTML = ''; info.style.display = 'none'; items = items.filter(o => { if (o.keep) return true; o.el.remove(); return false; }); lines.children.slice().forEach(o => { lines.remove(o); o.geometry.dispose(); o.material.dispose(); }); }
  const label = (P, txt, cls, dx = 0, dy = 0) => { if (/\b(info|snap)\b/.test(cls || '')) { infoAdd(cls === 'snap' ? `<span class="sn">${txt}</span>` : txt); return document.createElement('div'); } const el = document.createElement('div'); el.className = 'vzk-ov-l ' + (cls || ''); el.innerHTML = txt; ov.appendChild(el); const o = {P, el, dx, dy}; items.push(o); return el; };
  const seg = (pts, col = '#6FA0F0') => { const g = new THREE.BufferGeometry().setFromPoints(pts); const l = new THREE.LineSegments(g, LM(col)); l.renderOrder = 20; l.raycast = () => {}; lines.add(l); };
  function post() { const r = A.dom.getBoundingClientRect(), hr = host.getBoundingClientRect(), v = new THREE.Vector3();
    items.forEach(o => { if (o.keep && o.fix) return; v.copy(o.P).project(A.cam); const vis = v.z < 1 && v.z > -1; o.el.style.display = vis ? '' : 'none'; if (!vis) return;
      o.el.style.left = ((v.x + 1) / 2 * r.width + r.left - hr.left + o.dx) + 'px'; o.el.style.top = ((1 - v.y) / 2 * r.height + r.top - hr.top + o.dy) + 'px'; }); }
  const pxPerMm = Pw => { const rt = new THREE.Vector3().setFromMatrixColumn(A.cam.matrixWorld, 0), a = V(Pw).project(A.cam), b = V(add(Pw, [rt.x * 10, rt.y * 10, rt.z * 10])).project(A.cam), r = A.dom.getBoundingClientRect();
    return Math.max(1e-3, Math.hypot((a.x - b.x) * r.width / 2, (a.y - b.y) * r.height / 2) / 10); };

  // ---------------------------------------------------------------- skutočné drevo pozdĺž osi kusu (lúč cez neviditeľné telesá prvkov, obojstranne)
  const rc = new THREE.Raycaster();
  function woodAlong(P, D, el, list) { rc.set(V(sub(P, mul(D, 3))), new THREE.Vector3(...D).normalize()); rc.near = 0; rc.far = 1.2;
    const H = rc.intersectObjects(list || A.pickEl, false); /* list = len prvky v okolí (výkon: tisíce prútov → desiatky, 1. 12.) */ if (!el && H.length) el = H[0].object.userData.el; const same = o => JSON.stringify(o.userData.el) === JSON.stringify(el), mm = h => h.distance * 1000 - 3;
    const own = H.filter(h => same(h.object)); if (!own.length) return null; const t0 = Math.max(0, mm(own[0])), t1 = own.length > 1 ? mm(own[own.length > 1 ? 1 : 0]) : t0;
    const th = Math.max(0, t1 - t0); let nx = null;
    H.filter(h => !same(h.object) && mm(h) > t1 - 2).forEach(h => { const k = JSON.stringify(h.object.userData.el); if (!nx) nx = {el: h.object.userData.el, k, a: mm(h), b: null}; else if (nx.k === k && nx.b == null) nx.b = mm(h); });
    if (nx && nx.b == null) nx.b = nx.a + 40; return {el, th, t0, nx: nx && nx.a - t1 < 60 ? {el: nx.el, gap: Math.max(0, nx.a - t1), to: nx.b - nx.a} : null}; }
  // potrebná dĺžka a najvhodnejší prostriedok z databázy (rovnaký druh a priemer)
  function fitLen(pr, W) { if (!W || !RODS.has(pr.k)) return null; const Lb = A.lib(), th = W.th, nx = W.nx, d = pr.d || 6;
    let need, max = Infinity; if (pr.k === 'skr') { need = th + (nx ? nx.gap + nx.to : 0) + Math.max(14, d * 1.6); }
    else if (pr.k === 'kotva' || pr.k === 'tyc' || pr.k === 'hmoz') return {need: null, pr, th, nx};
    else if (nx) { need = th + nx.gap + Math.max(4 * d, 0.6 * nx.to); max = th + nx.gap + nx.to - 4; } else { need = th * 0.9; max = th - 2; }
    const C = Object.values(Lb.pr).filter(p => p.k === pr.k && Math.abs((p.d || 0) - d) < 0.05 && p.l).sort((a, b) => a.l - b.l);
    let best = C.find(p => p.l >= need && p.l <= max) || (isFinite(max) ? C.filter(p => p.l <= max).pop() : null) || C.find(p => p.l >= need) || pr;
    return {need: Math.round(need), max: isFinite(max) ? Math.round(max) : null, pr: best, th, nx}; }

  // ---------------------------------------------------------------- PRVKY OKOLO (používateľ: „vždy absolútne voľné, rozmery hľadať pri prvkoch okolo spojovacieho“)
  // z bodu P (mm) po osiach roviny (svet, jednotkové) lúče tesne nad aj pod plochou (± 4 mm po N): prvý zásah na každú stranu = líce susedného prvku alebo okraj vlastného
  const rc2 = new THREE.Raycaster();
  function around(P, axes, N, own) { const sk = own ? JSON.stringify(own) : null;
    return axes.map(ax => [-1, 1].map(sg => { let best = null; [4, -4].forEach(h => { const O = add(P, mul(N, h)), D = mul(ax, sg); rc2.set(V(O), new THREE.Vector3(...D)); rc2.near = 0.0006; rc2.far = 0.6;
        const hh = rc2.intersectObjects(A.pickEl, false)[0]; if (!hh) return; const d = hh.distance * 1000, el = hh.object.userData.el, mine = sk && JSON.stringify(el) === sk && h < 0;
        if (!best || d < best.d) best = {d, el, nm: mine ? 'okraj' : A.elName(el).split(' · ').pop()}; }); return best; })); }
  // kóty k prvkom okolo; edit = klik na číslo → presná vzdialenosť (onShift(i, posun mm))
  function aroundDims(P, axes, N, R, edit, onShift, col) { const pts = [], lift = mul(N, 1);
    R.forEach((pair, i) => { if (pair[0] && pair[1] && Math.abs(pair[0].d - pair[1].d) < 0.6) { const A0 = V(add(add(P, mul(axes[i], -pair[0].d)), lift)), B0 = V(add(add(P, mul(axes[i], pair[1].d)), lift)); pts.push(A0, B0); label(A0.clone().lerp(V(add(P, lift)), 0.5), 'stred', 'dim', 0, -8); return; } pair.forEach((h, j) => { if (!h || h.d < 0.4) return; const sg = j ? 1 : -1, Q = add(P, mul(axes[i], sg * h.d)), A0 = V(add(P, lift)), B0 = V(add(Q, lift)), tk = mul(axes[1 - i] || N, 6);
      pts.push(A0, B0, V(add(add(Q, lift), tk)), V(add(add(Q, lift), mul(tk, -1)))); const el = label(A0.clone().lerp(B0, 0.5), fm(h.d), 'dim' + (edit ? ' ed' : ''), 0, -8); el.title = (sg < 0 ? 'k: ' : 'k: ') + h.nm;
      if (edit) { el.onpointerdown = ev => ev.stopPropagation(); el.onclick = ev => { ev.stopPropagation(); const inp = document.createElement('input'); inp.value = fm(h.d); inp.className = 'vzk-ov-in'; el.textContent = ''; el.appendChild(inp); inp.focus(); inp.select();
        const ok = () => { const v = +inp.value.replace(',', '.').replace(/\s/g, ''); if (isFinite(v) && v >= 0) onShift(i, sg < 0 ? v - h.d : h.d - v); else show(); }; inp.onkeydown = e2 => { e2.stopPropagation(); if (e2.key === 'Enter') ok(); if (e2.key === 'Escape') show(); }; inp.onblur = ok; }; } }); });
    seg(pts, col || (edit ? '#6FA0F0' : '#E8A15A')); }
  // osi plochy kusu (svet) a bod hlavy
  function faceAxes(s) { const F = A.elFrame(A.R, s.el); if (!F) return null; const q = A.pieceLocal(F, s); return {F, q, P: F.w(q.p), e1: norm(F.wd(q.e1)), e2: norm(F.wd(q.e2)), N: norm(F.wd(q.nOut))}; }
  function dimsAround(s, edit) { const fa = faceAxes(s); if (!fa) return; const R = around(fa.P, [fa.e1, fa.e2], fa.N, s.el);
    aroundDims(fa.P, [fa.e1, fa.e2], fa.N, R, edit, (i, sh) => { if (i === 0) s.c1 = Math.round((s.c1 + sh) * 2) / 2; else s.c2 = Math.round((s.c2 + sh) * 2) / 2; A.save(); A.rebuild(); A.changed(); }); return R; }
  // ---------------------------------------------------------------- kóty kusu na ploche (pozdĺž od koncov, naprieč od hrán)
  function dims(s, edit) { const F = A.elFrame(A.R, s.el); if (!F) return; const q = A.pieceLocal(F, s), [k1, k2] = [q.k1, q.k2], i1 = AX[k1], i2 = AX[k2], fa = s.f[0], ia = AX[fa], sg = s.f[1] === '+' ? 1 : -1;
    const lev = sg > 0 ? F.B[ia][1] : F.B[ia][0], B1 = F.B[i1], B2 = F.B[i2], P = (u, v, n = 0) => { const p = [0, 0, 0]; p[i1] = u; p[i2] = v; p[ia] = lev + sg * n; return V(F.w(p)); };
    const R = rowsOf(s), cs1 = [...new Set(R.map(x => Math.round(x.c1 * 10) / 10))].sort((a, b) => a - b), cs2 = [...new Set(R.map(x => Math.round(x.c2 * 10) / 10))].sort((a, b) => a - b);
    const o2 = B2[0] - 32, pts = [], col = edit ? '#6FA0F0' : '#E8A15A';
    // pozdĺž: reťaz začiatok – kusy – koniec, vedľa plochy za hranou
    // pozdĺž: od najbližších charakteristických miest na oboch stranách (líca väzníkov / pomúrnice, uzly, konce prvku), nie od začiatku dlhej pomúrnice
    const refs = A.snapsAlong(s.el, F, k1).filter(([, n]) => /líce|uzol|začiatok|koniec/.test(n)).map(([u, n]) => [u, n]), lo = cs1[0], hi = cs1[cs1.length - 1];
    const L0 = refs.filter(([u]) => u < lo - 0.5).sort((a, b) => b[0] - a[0])[0] || [B1[0], 'začiatok'], R0 = refs.filter(([u]) => u > hi + 0.5).sort((a, b) => a[0] - b[0])[0] || [B1[1], 'koniec'];
    const ch1 = [L0[0], ...cs1, R0[0]]; ch1.forEach((u, i) => pts.push(P(u, i === 0 || i === ch1.length - 1 ? B2[0] : cs2[0]), P(u, o2 - 8)));
    for (let i = 1; i < ch1.length; i++) { const a = ch1[i - 1], b = ch1[i]; if (b - a < 0.5) continue; pts.push(P(a, o2), P(b, o2));
      const el = label(P((a + b) / 2, o2), fm(b - a), 'dim' + (edit && i <= 2 || edit && i === ch1.length - 1 ? ' ed' : ''), 0, -8); el.title = i === 1 ? 'od: ' + L0[1] : i === ch1.length - 1 ? 'k: ' + R0[1] : 'rozteč';
      if (edit) { el.dataset.k = i === 1 ? 'o1' : i === ch1.length - 1 ? 'k1' : 'r1'; el.dataset.ref = i === 1 ? L0[0] : R0[0]; } }
    // naprieč: hrana – rady – hrana, za posledným kusom
    const u2 = Math.min(B1[1] - 5, cs1[cs1.length - 1] + 45), ch2 = [B2[0], ...cs2, B2[1]];
    if (B2[1] - B2[0] > 8) { ch2.forEach(v => pts.push(P(cs1[cs1.length - 1], v), P(u2 + 8, v)));
      for (let i = 1; i < ch2.length; i++) { const a = ch2[i - 1], b = ch2[i]; if (b - a < 0.5) continue; pts.push(P(u2, a), P(u2, b));
        const el = label(P(u2, (a + b) / 2), fm(b - a), 'dim' + (edit && (i === 1 || i === ch2.length - 1 || i === 2) ? ' ed' : ''), 10, 0);
        if (edit) el.dataset.k = i === 1 ? 'o2' : i === ch2.length - 1 ? 'k2' : 'r2'; } }
    seg(pts, col);
    if (edit) items.slice(-20).forEach(o => { if (!o.el.dataset.k) return; o.el.onpointerdown = ev => ev.stopPropagation(); o.el.onclick = ev => { ev.stopPropagation(); inlineEdit(o.el, s, B1, B2); }; }); }
  function inlineEdit(el, s, B1, B2) { const v0 = parseFloat(el.textContent.replace(/\s/g, '').replace(',', '.')); const inp = document.createElement('input'); inp.value = fm(v0); inp.className = 'vzk-ov-in'; el.textContent = ''; el.appendChild(inp); inp.focus(); inp.select();
    const ok = () => { const v = +inp.value.replace(',', '.').replace(/\s/g, ''); if (isFinite(v)) { const k = el.dataset.k, rs = (s.rs || [40, 30]).slice();
        const rf = +el.dataset.ref; if (k === 'o1') s.c1 = (isFinite(rf) ? rf : B1[0]) + v; else if (k === 'k1') s.c1 = (isFinite(rf) ? rf : B1[1]) - v - (Math.max(1, (s.rn || [1])[0] || 1) - 1) * (+rs[0] || 0); else if (k === 'o2') s.c2 = B2[0] + v; else if (k === 'k2') s.c2 = B2[1] - v - (Math.max(1, (s.rn || [1, 1])[1] || 1) - 1) * (+rs[1] || 0);
        else if (k === 'r1') { rs[0] = v; s.rs = rs; } else if (k === 'r2') { rs[1] = v; s.rs = rs; } A.save(); A.rebuild(); A.changed(); } else show(); };
    inp.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') ok(); if (ev.key === 'Escape') show(); }; inp.onblur = ok; }

  // ---------------------------------------------------------------- úchopy vybraného kusu
  function grip(P, txt, cls, title) { const el = label(P, txt, 'grip ' + cls); el.title = title; return el; }
  function drag(el, onMove, onEnd) { el.onpointerdown = ev => { if (ev.button !== 0) return; ev.stopPropagation(); ev.preventDefault(); A.ctl.enabled = false; el.setPointerCapture(ev.pointerId); DRAG = true; const it = items.find(o => o.el === el); if (it) it.keep = true; items.filter(o => o.el !== el && o.el.classList.contains('grip')).forEach(o => { o.el.style.visibility = 'hidden'; });
      const mv = e => { onMove(e); if (it) { const r = A.dom.getBoundingClientRect(), hr = host.getBoundingClientRect(); it.fix = [e.clientX - hr.left, e.clientY - hr.top]; el.style.left = it.fix[0] + 'px'; el.style.top = it.fix[1] + 'px'; void r; } }, up = e => { el.releasePointerCapture(ev.pointerId); el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); A.ctl.enabled = true; DRAG = false; if (it) { it.keep = false; } onEnd(e); };
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); }; }
  let DRAG = false;
  const rayAt = ev => { const r = A.dom.getBoundingClientRect(), c = new THREE.Raycaster(); c.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), A.cam); return c.ray; };
  const onPlane = (ev, Pmm, Nw) => { const ry = rayAt(ev), pl = new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(...Nw).normalize(), V(Pmm)), o = new THREE.Vector3(); return ry.intersectPlane(pl, o) ? [o.x * 1000, o.y * 1000, o.z * 1000] : null; };
  function preview(s) { A.hideSp(s.id); A.clear(A.ghost); const m = A.MAT.hl(); rowsOf(s).forEach(x => (A.pieceGeos(A.R, x, A.lib(), true) || []).forEach(o => A.ghost.add(new THREE.Mesh(o.g, m)))); A.need(); }
  function grips(s) { const F = A.elFrame(A.R, s.el), Lb = A.lib(), pr = Lb.pr[s.pr]; if (!F || !pr) return; const q = A.pieceLocal(F, s), P0 = F.w(q.p), D = norm(F.wd(q.d)), nOut = norm(F.wd(q.nOut)), e1 = norm(F.wd(q.e1)), e2 = norm(F.wd(q.e2)), i1 = AX[q.k1], i2 = AX[q.k2];
    // ✥ posun po ploche
    const g1 = grip(V(add(P0, mul(nOut, 6))), '✥', 'mv', 'ťahaj = voľný posun po 1 mm; so Shiftom sa chytá stred, uzly, líca a osi prvkov'); let c0 = [s.c1, s.c2], cur = null;
    drag(g1, ev => { const Pw = onPlane(ev, P0, nOut); if (!Pw) return; const lp = F.loc(Pw); let c1 = lp[i1], c2 = lp[i2]; const tol = 7 / pxPerMm(P0), sn = [];
        if (ev.shiftKey) { let b = null; A.snapsAlong(s.el, F, q.k1).forEach(([u, n]) => { const d = Math.abs(c1 - u); if (d < tol && (!b || d < b.d)) b = {u, n, d}; }); const st = pxPerMm(P0) >= 1.2 ? 1 : 5; if (b) { c1 = b.u; sn.push(b.n); } else c1 = Math.round(c1 / st) * st;
          const B2 = F.B[i2], m2 = (B2[0] + B2[1]) / 2; if (Math.abs(c2 - m2) < tol) { c2 = m2; sn.push('stred'); } else c2 = Math.round(c2 / st) * st; }
        else { const Pw2 = F.w(Object.assign([0, 0, 0], {[i1]: c1, [i2]: c2, [AX[s.f[0]]]: q.p[AX[s.f[0]]]})), Ar = around(Pw2, [e1, e2], nOut, s.el), pm = pxPerMm(P0);
          [0, 1].forEach(j => { const pr2 = Ar[j], h = [pr2[0], pr2[1]].filter(Boolean).sort((a, b) => a.d - b.d)[0], v = j ? c2 : c1; let nv = Math.round(v); if (h) { const sg = h === pr2[0] ? -1 : 1, ref = v + sg * h.d, st = h.d < 60 ? 1 : 5; nv = ref - sg * Math.round(h.d / st) * st; } if (j) c2 = Math.round(nv * 2) / 2; else c1 = Math.round(nv * 2) / 2; }); }
        if (/uhol|spojka|strm/.test(pr.k)) { if (Math.abs(q.r[i1]) > 0.7) c1 = s.c1; else if (Math.abs(q.r[i2]) > 0.7) c2 = s.c2; if (!sn.length) sn.push('ohyb ostáva na líci'); }
        cur = Object.assign({}, s, {c1: Math.round(c1 * 2) / 2, c2: Math.round(c2 * 2) / 2}); preview(cur); clearAll(); dimsAround(cur, false); if (sn.length) label(V(F.w(A.pieceLocal(F, cur).p)), sn.join(', '), 'snap', 12, -16); A.need(); },
      () => { if (cur) { s.c1 = cur.c1; s.c2 = cur.c2; A.save(); } A.clear(A.ghost); A.rebuild(); A.changed(); });
    void c0;
    // ◎ sklon – hrot ide za myšou (rovina cez hrot kolmo na pohľad)
    if (RODS.has(pr.k)) { const L0 = Math.min(pr.l || 100, pr.k === 'tyc' ? 400 : 1e9), T = add(P0, mul(D, L0)), g2 = grip(V(T), '◎', 'tl', 'ťahaj = sklon po 1°, so Shiftom po 5°'); let cs = null;
      drag(g2, ev => { const cd = A.cam.getWorldDirection(new THREE.Vector3()), Pw = onPlane(ev, T, [cd.x, cd.y, cd.z]); if (!Pw) return; let want = norm(sub(Pw, P0)); if (dot(want, nOut) > -0.15) return;
          const Dl = [dot(want, F.U), dot(want, F.V), dot(want, F.N)], st = ev.shiftKey ? 5 : 1; let best = null;
          for (let a1 = -75; a1 <= 75; a1 += st) for (let a2 = -75; a2 <= 75; a2 += st) { const d = A.pieceLocal(F, Object.assign({}, s, {a1, a2})).d, e = (d[0] - Dl[0]) ** 2 + (d[1] - Dl[1]) ** 2 + (d[2] - Dl[2]) ** 2; if (!best || e < best.e) best = {a1, a2, e}; }
          cs = Object.assign({}, s, {a1: best.a1 || undefined, a2: best.a2 || undefined}); preview(cs); clearAll(); label(V(Pw), `${best.a1 || 0}° / ${best.a2 || 0}°`, 'snap', 12, -14); A.need(); },
        () => { if (cs) { s.a1 = cs.a1; s.a2 = cs.a2; A.save(); } A.clear(A.ghost); A.rebuild(); A.changed(); }); }
    else {      // ↻ natočenie plechového kusu okolo osi kolmej na plochu
      const Rw = norm(F.wd(q.r)), Pg = add(P0, add(mul(Rw, 70), mul(nOut, 6))), g3 = grip(V(Pg), '↻', 'rt', 'ťahaj = natočenie po 1°, so Shiftom po 15°'); let cr = null;
      drag(g3, ev => { const Pw = onPlane(ev, P0, nOut); if (!Pw) return; const v = sub(Pw, P0), a = Math.atan2(dot(v, e2), dot(v, e1)) * 180 / Math.PI, r0 = Math.atan2(dot(Rw, e2), dot(Rw, e1)) * 180 / Math.PI, st = ev.shiftKey ? 15 : 1;
          let rot = Math.round((((s.rot || 0) + a - r0) % 360) / st) * st; if (rot > 180) rot -= 360; if (rot < -180) rot += 360; cr = Object.assign({}, s, {rot: rot || undefined}); preview(cr); clearAll(); label(V(Pw), `${rot}°`, 'snap', 12, -14); A.need(); },
        () => { if (cr) { s.rot = cr.rot; A.save(); } A.clear(A.ghost); A.rebuild(); A.changed(); }); }
    // dĺžka a čo spája
    if (RODS.has(pr.k)) { const W = woodAlong(P0, D, s.el), Lb2 = A.lib(); const tl = Math.min(pr.l || 100, pr.k === 'tyc' ? 400 : 1e9);
      label(V(add(P0, mul(D, tl * 0.55))), `${pr.k === 'tyc' ? 'M' + pr.d : 'Ø' + pr.d}×${pr.l}${W ? ` · drevo ${fm(W.th)}${W.nx ? ' + ' + fm(W.nx.to) : ''}` : ''}${s.nd ? ' · do ' + A.elName(s.nd) : ''}`, 'info', 14, 0); void e2; void Lb2; } }

  // ---------------------------------------------------------------- verejné
  let SEL = null;
  function show() { if (DRAG) return; clearAll(); const s = SEL; if (s && s.pr) { if (rowCount(s) > 1) dims(s, true); else dimsAround(s, true); grips(s); } else if (s && s.t && A.typeRef) { const T = A.typeRef(s); if (T) aroundDims(T.P, T.axes, T.N, around(T.P, T.axes, T.N, null), true, (i, sh) => { const dp = (s.dp || [0, 0, 0]).slice(); while (dp.length < 3) dp.push(0); dp[T.ix[i]] = Math.round((dp[T.ix[i]] + sh) * 10) / 10; s.dp = dp; A.save(); A.rebuild(); A.changed(); }); } A.need(); }
  function select(s) { SEL = s || null; MANY = null; show(); }
  // VIAC KUSOV NARAZ: spoločný úchop ✥ v ťažisku, posun vo svete premietnutý na plochu každého kusu
  let MANY = null;
  function selectMany(L) { SEL = null; MANY = L && L.length > 1 ? L : null; if (!MANY) { show(); return; } if (DRAG) return; clearAll(); const W = MANY.map(s => faceAxes(s)).filter(Boolean); if (!W.length) return;
    const cen = mul(W.reduce((a, w) => add(a, w.P), [0, 0, 0]), 1 / W.length), N0 = W[0].N, g = grip(V(add(cen, mul(N0, 8))), '✥', 'mv', 'ťahaj = posun všetkých vybratých kusov (Shift = po 5 mm)'); let delta = null;
    infoAdd(`<b>${MANY.length} kusov</b> · ťahaj ✥ = posun všetkých · šípky = po 1 mm (Shift 10 mm)`);
    drag(g, ev => { const Pw = onPlane(ev, cen, N0); if (!Pw) return; let dv = sub(Pw, cen); const st = ev.shiftKey ? 5 : 1; delta = dv; A.clear(A.ghost); const m = A.MAT.hl();
        MANY.forEach(s => { const w = faceAxes(s); if (!w) return; A.hideSp(s.id); const c = Object.assign({}, s, {c1: Math.round((s.c1 + dot(dv, w.e1)) / st) * st, c2: Math.round((s.c2 + dot(dv, w.e2)) / st) * st}); rowsOf(c).forEach(x => (A.pieceGeos(A.R, x, A.lib(), true) || []).forEach(o => A.ghost.add(new THREE.Mesh(o.g, m)))); }); A.need(); },
      ev => { if (delta) { const st = ev && ev.shiftKey ? 5 : 1; MANY.forEach(s => { const w = faceAxes(s); if (!w) return; s.c1 = Math.round((s.c1 + dot(delta, w.e1)) / st) * st; s.c2 = Math.round((s.c2 + dot(delta, w.e2)) / st) * st; }); A.save(); } A.clear(A.ghost); A.rebuild(); A.changed(); }); A.need(); }
  // náhľad pri kladení: o = hoverPiece; vráti kus s doplnenou dĺžkou a protikusom
  function hover(o, prId, keep) { clearAll(); if (!o) { A.need(); return null; } const Lb = A.lib(), pr0 = Lb.pr[prId]; if (!pr0) return null; const s = {pr: prId, el: o.el, f: o.f, c1: o.c1, c2: o.c2}; if (o.rr !== 1) s.rr = o.rr; if (o.rot) s.rot = o.rot; if (o.partner) s.nd = o.partner;
    let fit = null; if (RODS.has(pr0.k)) { const F = A.elFrame(A.R, o.el), q = A.pieceLocal(F, s), W = woodAlong(F.w(q.p), norm(F.wd(q.d)), o.el); fit = fitLen(pr0, W); if (fit && fit.pr && !keep) s.pr = fit.pr.id; if (fit && fit.nx) s.nd = fit.nx.el; }
    dimsAround(s, false); if (o.snap && o.snap.length) infoAdd(`<span class="sn">${o.snap.join(', ')}</span>`); if (o.ec5) { const e = o.ec5, f2 = v => v > 1e8 ? '–' : Math.round(v); infoAdd(`<span class="${e.ok ? 'ok5' : e.bad ? 'bad5' : 'warn5'}">EC5: od konca ${f2(e.endD)} / min ${e.a3} · od okraja ${f2(e.edgeD)} / min ${e.a4}${e.bad ? ' – tu sa nedá položiť' : e.ok ? ' ✓' : ' ⚠'}</span>`); } const pr = Lb.pr[s.pr]; const F = A.elFrame(A.R, o.el), P0 = F.w(A.pieceLocal(F, s).p);
    if (fit && /kotva|tyc|hmoz/.test(pr.k)) label(V(P0), `<b>${pr.sk}</b><br>${A.elName(o.el).split(' · ').pop()} ${fm(fit.th)} · do podkladu ${fm(Math.max(0, (pr.k === 'tyc' ? Math.min(pr.l, 400) : pr.l) - fit.th))} mm`, 'info', 16, 14);
    else if (fit) label(V(P0), `<b>${pr.sk}</b>${fit.need ? ` · potrebné ≥ ${fit.need}${fit.max ? ' (max ' + fit.max + ')' : ''}` : ''}<br>drevo ${fm(fit.th)}${fit.nx ? ` + medzera ${fm(fit.nx.gap)} + ${A.elName(fit.nx.el)} ${fm(fit.nx.to)}` : ' · bez protikusu'}${keep ? ' · Alt: presne vybraný prostriedok' : ''}`, 'info', 16, 14);
    A.need(); return s; }
  // kóty kotvy pri kladení typu: pozdĺž pomúrnice k lícam väzníkov (vlastného a susedných), naprieč od okrajov pomúrnice
  function anchorDims(c, x, y, L0, R0, sn) { clearAll(); const w2 = c.w2 || 22.5, hw = c.hw || 72.5, z = c.at[2] + 1, W = (lx, ly) => V([c.at[0] + c.X[0] * lx + c.Y[0] * ly, c.at[1] + c.X[1] * lx + c.Y[1] * ly, z]), pts = [], off = -hw - 30;
    const left = y > w2 ? w2 : L0 + w2, right = y < -w2 ? -w2 : R0 - w2;      // líca väzníkov okolo kotvy
    [[left, y], [y, right]].forEach(([a, b]) => { if (b - a < 0.5 || Math.abs(a) > 1990 || Math.abs(b) > 1990) return; pts.push(W(off, a), W(off, b), W(off - 8, a), W(x, a), W(off - 8, b), W(x, b)); label(W(off, (a + b) / 2), fm(b - a), 'dim', 0, -8); });
    const u2 = y + 60; pts.push(W(-hw, u2), W(x, u2), W(x, u2), W(hw, u2), W(-hw, y), W(-hw, u2 + 8), W(hw, y), W(hw, u2 + 8)); label(W((-hw + x) / 2, u2), fm(x + hw), 'dim', 0, -8); label(W((x + hw) / 2, u2), fm(hw - x), 'dim', 0, -8);
    seg(pts, '#E8A15A'); if (sn.length) label(W(x, y), sn.join(', '), 'snap', 14, -18); A.need(); }
  return {selectMany, label, seg, infoAdd, around, aroundDims, clearAll, anchorDims, pxmm: pxPerMm, post, show, select, hover, clear: () => { clearAll(); A.need(); }, dragging: () => DRAG, woodAlong, fitLen, dispose: () => { clearAll(); ov.remove(); info.remove(); A.G.remove(lines); }};
}
