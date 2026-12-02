// ================================================================== ZAVETRENIE – KRESLENIE A ÚPRAVY V 3D (2. 12.)
// Používateľ: „Pamir robí stuženie nahovno – vymazať, pridať, nakresliť“; schválená ukážka: rovnaký pocit ako pri pomúrnici a skrutkách.
//   • klik na pás väzníka = začiatok latky (prichytí sa do roviny väzníka, k existujúcim koncom latiek), klik na druhý väzník = koniec; Shift = voľne
//   • klik na latku = výber; koniec latky chytiť a ťahať; profil 30×80 / 40×100; Delete = zmazať; „↻ opakovať“ = kópie na ďalšie väzníky (Enter)
//   • Esc = zrušiť rozrobené / odznačiť (režim nevypína), Ctrl+Z = krok späť
// Úpravy sú vrstva nad Pamirom (ZAVE) – ukladajú sa so spojmi zákazky.
import * as THREE from 'three';
import {ZAVE, zavApply} from './spoje.js';
import {SPP} from './spravidla.js';
import {braceAxes, braceKind, BR_KINDS} from './zavetrenie.js';

const fm = v => Math.round(v).toLocaleString('sk-SK');
const PROF = [[30, 80], [40, 100]];

export function zavTool(A) {
  // A: {R, G, cam, dom, ray(ev), need(), save(), rebuild(), mode(on)}
  const host = A.dom.parentNode, ov = document.createElement('div'); ov.className = 'vzk-3dov'; host.appendChild(ov);
  const grp = new THREE.Group(); grp.renderOrder = 30; A.G.add(grp);
  let items = [], on = false, hov = null, sel = null, drag = null, draw = null, rep = null; const UNDO = [];
  /* TYP ZAVETRENIA (2. 12., schválené): vyberie sa pred kreslením; určuje, na aké prúty sa prichytí, ako latka leží a či je vodorovná */
  const KR = {sp: {role: 'sp', flat: true, nm: 'spodný pás'}, dg: {role: 'dg', flat: false, nm: 'diagonály'}, pd: {role: 'dg', flat: true, nm: 'pozdĺžne diagonál'}, hp: {role: 'hp', flat: false, nm: 'horný pás'}};
  let kind = 'dg'; const kcss = k => (BR_KINDS.find(K => K.k === k) || {}).css || '#7FD1FF', kcol = k => (BR_KINDS.find(K => K.k === k) || {}).col || 0x7FD1FF;
  const pick = document.createElement('div'); pick.className = 'zav-ty'; pick.style.display = 'none'; host.appendChild(pick);
  const pickDraw = () => { pick.innerHTML = Object.entries(KR).map(([k, o]) => `<button data-k="${k}" class="${k === kind ? 'on' : ''}"><i style="background:${kcss(k)}"></i>${o.nm}</button>`).join(''); };
  pick.onpointerdown = ev => ev.stopPropagation(); pick.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; ev.stopPropagation(); kind = b.dataset.k; draw = null; pickDraw(); if (A.schema) A.schema(KR[kind].role); show(); };
  const LM = (c, op = 0.95) => new THREE.LineBasicMaterial({color: c, depthTest: false, transparent: true, opacity: op});
  const clear = () => { items.forEach(o => o.el.remove()); items = []; grp.children.slice().forEach(o => { grp.remove(o); o.geometry.dispose(); o.material.dispose(); }); };
  const V = p => new THREE.Vector3(p[0] / 1000, p[1] / 1000, p[2] / 1000);
  const seg = (pts, c = '#7FD1FF') => { const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts.map(V)), LM(c)); l.renderOrder = 31; l.raycast = () => {}; grp.add(l); };
  const ghost = (a, b, w, h, c = 0x7FD1FF, op = 0.4, r = 0) => { const L = len(a, b); if (L < 10) return; const X0 = braceAxes({a, b, w, h, r}, 'dg'), Vv = v => new THREE.Vector3(v[0], v[1], v[2]);      /* náhľad natočený ako skutočná latka */
    const m = new THREE.Mesh(new THREE.BoxGeometry(L / 1000, X0.h / 1000, X0.t / 1000), new THREE.MeshBasicMaterial({color: c, transparent: true, opacity: op, depthWrite: false, depthTest: false}));
    m.position.copy(V(a).add(V(b)).multiplyScalar(0.5)); m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(Vv(X0.X), Vv(X0.H), Vv(X0.T))); m.renderOrder = 30; m.raycast = () => {}; grp.add(m); };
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
  function hit(ev, skip) { const rc = A.ray(ev), M = []; A.G.traverse(o => { if (o.isMesh && (o.userData.mk || (o.userData.br && o.visible !== false))) M.push(o); });      /* drevo je v schéme skryté, lúč naň mieri stále */ const H = rc.intersectObjects(M, false);
    const out = {}; const hb = H.find(h => h.object.userData.br && h.object.userData.bi !== skip); if (hb && (!H[0] || H[0] === hb || H[0].distance > hb.distance - 0.02)) out.bi = hb.object.userData.bi;
    if (!ev.shiftKey) { let bd = 12; BR().forEach((q, i) => { if (q.del || i === skip) return; [q.a, q.b].forEach(P => { const s = scr(P), d = Math.hypot(s[0] - ev.clientX, s[1] - ev.clientY); if (d < bd) { bd = d; out.P = P.slice(); out.nm = 'koniec latky'; out.snap = 1; } }); }); if (out.P) return out; }
    const kk = (draw && draw.k) || (drag && drag.k) || kind, role = KR[kk].role, roleOf = h => { const a = h.object.geometry.attributes.aMid; return a && h.face && A.memRole ? A.memRole(Math.round(a.getX(h.face.a))) : null; };
    const hw = H.find(h => h.object.userData.mk && (!A.memRole || roleOf(h) === role)); if (!hw) { if (H.find(h => h.object.userData.mk)) out.nm = 'ukáž na ' + KR[kk].nm; return out; }      /* len prúty pre zvolený typ (prechádza cez priesvitné ostatné) */ const P = hw.point.clone().multiplyScalar(1000), p = [P.x, P.y, P.z], t = trussOf(p, hw.object.userData.mk); if (hw.face) out.N = [hw.face.normal.x, hw.face.normal.y, hw.face.normal.z];      /* plocha prútu, na ktorú latka ľahne */
    if (t && !ev.shiftKey) { out.P = r1([p[0] - t.S.n[0] * t.d, p[1] - t.S.n[1] * t.d, p[2]]); out.nm = 'väzník ' + t.S.tm; out.snap = 1; } else { out.P = r1(p); out.nm = t ? 'väzník ' + t.S.tm : ''; } out.tr = t;
    /* UZLY AKO JEMNÝ MAGNET (2. 12.): na prúte do 10 px od uzla = v uzle, inak voľne po prúte s krokom 5 mm od najbližšieho uzla; Shift = úplne voľne */
    const a = hw.object.geometry.attributes.aMid, mi = a && hw.face && A.memInfo ? A.memInfo(Math.round(a.getX(hw.face.a))) : null;
    if (mi && mi.a) { const ma = mi.a.map(v => v * 1000), mb = mi.b.map(v => v * 1000), L = len(ma, mb) || 1, u = [(mb[0] - ma[0]) / L, (mb[1] - ma[1]) / L, (mb[2] - ma[2]) / L], P0 = out.P, tt = (P0[0] - ma[0]) * u[0] + (P0[1] - ma[1]) * u[1] + (P0[2] - ma[2]) * u[2];
      const at = x => r1([P0[0] + u[0] * (x - tt), P0[1] + u[1] * (x - tt), P0[2] + u[2] * (x - tt)]); 
      /* 2. 12.: „nech jednoduchšie viem chytať body, bez bodov to viem shiftom“ → bez Shiftu vždy do najbližšieho uzla prútu; Shift = voľne po prúte s krokom 5 mm od uzla */
      /* UZOL = miesto, kde prút vychádza z reziva v uzle (os prúta končí vnútri pásu – latka tam išla cez rezivo, 2. 12.): posun od konca osi o polovicu výšky
         stretávajúceho sa prúta / sin uhla + pol šírky latky + 10 mm */
      const nodeIn = end => { const E = end ? mb : ma, ue = end ? u.map(v => -v) : u, hb = ((SPP.zav.prof[(draw && draw.k) || kind] || [30, 80])[1]) / 2; let d = 0;
        (A.memAll ? A.memAll() : []).forEach(o => { if (!o.a || o === mi || o.si !== mi.si) return; const oa = o.a.map(v => v * 1000), ob = o.b.map(v => v * 1000), ol = len(oa, ob) || 1, uo = [(ob[0] - oa[0]) / ol, (ob[1] - oa[1]) / ol, (ob[2] - oa[2]) / ol];
          const w = [E[0] - oa[0], E[1] - oa[1], E[2] - oa[2]], tp = Math.max(0, Math.min(ol, w[0] * uo[0] + w[1] * uo[1] + w[2] * uo[2])), dist = Math.hypot(w[0] - uo[0] * tp, w[1] - uo[1] * tp, w[2] - uo[2] * tp); if (dist > (o.r + mi.r) * 1000 * 1.15) return;
          const sn = Math.hypot(ue[1] * uo[2] - ue[2] * uo[1], ue[2] * uo[0] - ue[0] * uo[2], ue[0] * uo[1] - ue[1] * uo[0]); if (sn < 0.15) return; d = Math.max(d, o.r * 1000 / sn + hb + 10); });
        return Math.min(d, L / 2 - 1); };
      const nk = tt < L / 2 ? 0 : L, nd = nodeIn(nk > 0), nt = nk ? L - nd : nd; out.node = at(nt); out.nodes = [at(nodeIn(false)), at(L - nodeIn(true))]; if (!ev.shiftKey) { out.P = at(nt); out.dn = 0; out.nm = (out.nm ? out.nm + ' · ' : '') + 'uzol'; } else { const dn = Math.round((tt - nt) * (nk ? -1 : 1) / 5) * 5; out.P = at(nt + (nk ? -dn : dn)); out.dn = dn; } }
    return out; }

  /* PRIBITIE (2. 12.: fotka zo stavby – latka leží na prútoch a musí sa dať pribiť na každý väzník): v každom väzníku, cez ktorý latka prechádza,
     zmerať lúčom kolmo na latku (os T), ako ďaleko je najbližší prút: medzera > 0 = nedosadá, < 0 = zasahuje do prútu */
  const RC = new THREE.Raycaster();
  function crossings(q) { if (!q || q.del) return []; const X0 = braceAxes(q, braceKind(A.R, q)), T = X0.T, t2 = X0.t / 2, d = [q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]], out = [], W = {};
    A.G.traverse(o => { if (o.isMesh && o.userData.mk) W[o.userData.mk] = o; });
    A.R.sol.forEach(S => { const F = A.R.byMark[S.tm]; if (!F || F.brace || S.lie || !S.n || !W[S.tm]) return; const den = d[0] * S.n[0] + d[1] * S.n[1]; if (Math.abs(den) < 1e-6) return;
      const tt = ((S.P0[0] - q.a[0]) * S.n[0] + (S.P0[1] - q.a[1]) * S.n[1]) / den; if (tt < -0.03 || tt > 1.03) return;      /* aj väzníky na koncoch latky – tam latka nesmie ísť cez rezivo (2. 12.) */ const Q = [q.a[0] + d[0] * tt, q.a[1] + d[1] * tt, q.a[2] + d[2] * tt];
      const x = ((Q[0] - S.P0[0]) * S.u[0] + (Q[1] - S.P0[1]) * S.u[1]) / (S.c || 1); if (x < F.box[0] - 30 || x > F.box[2] + 30) return;
      const inPl = h => Math.abs((h.point.x * 1000 - S.P0[0]) * S.n[0] + (h.point.y * 1000 - S.P0[1]) * S.n[1]) < (S.w2 || 30) + 3;
      const ms = W[S.tm], side0 = ms.material.side; ms.material.side = THREE.DoubleSide;      /* aj zvnútra prútu (latka zasahuje) */
      const first = sg => { const dir = new THREE.Vector3(T[0] * sg, T[1] * sg, T[2] * sg); RC.set(V(Q), dir); RC.far = 0.4; const h = RC.intersectObject(ms, false).find(inPl); return h ? {d: h.distance * 1000, exit: h.face && h.face.normal.dot(dir) > 0} : null; };
      const hp = first(1), hn = first(-1); ms.material.side = side0; let best = null;
      [[1, hp, hn], [-1, hn, hp]].forEach(([sg, h, o]) => { if (!h) return; let g; if (!h.exit) g = h.d - t2; else g = -((o ? o.d : 0) + t2);      /* von: medzera k prútu; vnútri: o koľko latku vysunúť na opačnú stranu */
        if (g < 150 && (!best || Math.abs(g) < Math.abs(best.g))) best = {g: Math.round(g), sg}; });
      out.push({Q, tt, tm: S.tm, g: best ? best.g : null, sg: best ? best.sg : 0, T}); });
    return out; }
  /* dosadnúť: posun latky po T tak, aby ležala na prútoch strany, kde ich je viac – najbližší prút sa dotkne, žiadny nezasahuje */
  function seat(i) { let ch = false; for (let k = 0; k < 4; k++) { if (!seat1(i)) break; ch = true; zavApply(A.R); } return ch; }      /* pár krokov – po posune sa zmení, ktorý prút je najbližší */
  /* DOSADNUTIE KONCOV (2. 12.: „rezivo ide cez rezivo, diagonály sa neosádzajú“): každý koniec latky sa posunie kolmo na latku tak, aby ležal presne na prúte
     svojho väzníka (bez medzery, bez zásahu); medzi koncami program len ukáže stav – rovná latka nemusí sadnúť na každý väzník */
  function seat1(i) { const q = BR()[i], C = crossings(q).filter(c => c.g != null && c.g < 150); if (!C.length) return false; const cA = C.reduce((m, c) => c.tt < m.tt ? c : m), cB = C.reduce((m, c) => c.tt > m.tt ? c : m);
    const vA = Math.abs(cA.g) >= 1 && cA.tt < 0.35 ? cA.T.map(x => x * cA.sg * cA.g) : [0, 0, 0], vB = Math.abs(cB.g) >= 1 && cB.tt > 0.65 ? cB.T.map(x => x * cB.sg * cB.g) : [0, 0, 0];
    if (!vA.some(Boolean) && !vB.some(Boolean)) return false; setBr(i, {a: r1(q.a.map((x, k) => x + vA[k])), b: r1(q.b.map((x, k) => x + vB[k]))}); return true; }
  const nailMarks = q => crossings(q).forEach(c => { const P = c.Q, ok = c.g != null && Math.abs(c.g) <= 3, col = c.g == null ? '#8A96A0' : ok ? '#9BE89B' : c.g < 0 ? '#FF6B5E' : '#E8EEF2';
    seg([[P[0], P[1], P[2] - 40], [P[0], P[1], P[2] + 40]], col); label([P[0], P[1], P[2] + 90], c.g == null ? `${c.tm} · bez prútu` : ok ? `${c.tm} ✓` : c.g < 0 ? `${c.tm} zasahuje ${fm(-c.g)}` : `${c.tm} medzera ${fm(c.g)}`, 'dim' + (c.g != null && c.g < -3 ? ' warn' : '')); });

  // ---------------------------------------------------------------- zobrazenie
  const cross = (P, c = '#E8EEF2', s = 55) => seg([[P[0] - s, P[1], P[2]], [P[0] + s, P[1], P[2]], [P[0], P[1] - s, P[2]], [P[0], P[1] + s, P[2]], [P[0], P[1], P[2] - s], [P[0], P[1], P[2] + s]], c);
  const up = (P, k = 1) => [P[0], P[1], P[2] + 160 * k];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 + 60];
  const nearEnd = (q, ev) => { if (!ev) return null; const sa = scr(q.a), sb = scr(q.b), da = Math.hypot(sa[0] - ev.clientX, sa[1] - ev.clientY), db = Math.hypot(sb[0] - ev.clientX, sb[1] - ev.clientY); return Math.min(da, db) > 18 ? null : da < db ? 'a' : 'b'; };
  /* kópie na ďalšie väzníky: posun o vzdialenosť rovnobežných väzníkov od väzníka pod začiatkom latky, smer a počet podľa kurzora */
  function repOffsets(q, cur) { const t = trussOf(q.a); if (!t || !cur) return []; const S0 = t.S, n = S0.n, dc = (cur[0] - S0.P0[0]) * n[0] + (cur[1] - S0.P0[1]) * n[1], D = new Set();
    A.R.sol.forEach(S => { const F = A.R.byMark[S.tm]; if (!F || F.brace || S.lie || !S.n || Math.abs(S.n[0] * n[0] + S.n[1] * n[1]) < 0.995) return; const d = Math.round((S.P0[0] - S0.P0[0]) * n[0] + (S.P0[1] - S0.P0[1]) * n[1]); if (Math.abs(d) > 50 && Math.sign(d) === Math.sign(dc) && Math.abs(d) <= Math.abs(dc) + 50) D.add(d); });
    return [...D].sort((x, y) => Math.abs(x) - Math.abs(y)).map(d => [n[0] * d, n[1] * d]); }

  const nodeMarks = h => { if (!h || !h.nodes) return; h.nodes.forEach(P => { const s2 = scr(P), d = h.ev ? Math.hypot(s2[0] - h.ev.clientX, s2[1] - h.ev.clientY) : 0; if (d < 90) cross(P, h.dn === 0 && h.node === P ? '#9BE89B' : '#9FB3C2', 22); });
    if (h.dn != null && h.node) { seg([h.node, h.P], '#7FD1FF'); label([h.P[0], h.P[1], h.P[2] - 110], h.dn === 0 ? 'v uzle' : `od uzla ${fm(h.dn)}`, 'dim'); } };      /* body uzlov len pri kurzore + vzdialenosť od uzla */
  function show() { clear(); if (!on) return; const B = BR();
    if (rep) { const q = B[rep.bi]; if (!q) { rep = null; return show(); } seg([q.a, q.b]); const offs = repOffsets(q, hov && hov.P); rep.offs = offs;
      offs.forEach(o => { const a = [q.a[0] + o[0], q.a[1] + o[1], q.a[2]], b = [q.b[0] + o[0], q.b[1] + o[1], q.b[2]]; ghost(a, b, q.w || 30, q.h || 80, 0x7FD1FF, 0.3, q.r || 0); seg([a, b], '#5A8FB0'); });
      label(up(q.b, 2), offs.length ? `↻ ${offs.length}× ďalej · klik / Enter = vložiť · Esc = zrušiť` : 'ukáž, kam opakovať (na ďalšie väzníky) · Esc = zrušiť', 'hint'); A.dom.style.cursor = 'crosshair'; post(); A.need(); return; }
    if (draw) { const a0 = draw.a; cross(a0, '#9BE89B'); if (hov && hov.P) { const [a, b] = extend(a0, hov.P, draw.ext, hov.nm !== 'koniec latky'); nodeMarks(hov); const [w0, h0] = SPP.zav.prof[draw.k] || [30, 80], rr = draw.k === 'sp' ? 90 : rotOf(a, b, draw.N, hov.N); ghost(a, b, w0, h0, kcol(draw.k), 0.5, rr); if (len(a, b) > 300) nailMarks({a, b, w: w0, h: h0, r: rr, k: draw.k});      /* už pri kreslení vidno, kde latka sadne / zasahuje – vybrať lepší uzol */ seg([a, b], '#FFFFFF'); cross(b, hov.snap ? '#9BE89B' : '#E8EEF2');
        label(mid(a, b), `<b>${fm(Math.round(len(a, b) / 5) * 5)}</b> · ${ang(a, b)}°`, 'ovl'); label(up(b), (hov.nm ? hov.nm + ' · ' : '') + 'klik = koniec latky', 'hint'); }
      label(up(a0, -1.2), `presah ${SPP.zav.ext} mm za väzník · Esc = zrušiť · Shift = voľne po prúte`, 'ovs'); A.dom.style.cursor = 'crosshair'; post(); A.need(); return; }
    if (sel != null && B[sel] && !B[sel].del) { const q = B[sel]; ghost(q.a, q.b, (q.w || 30) + 8, (q.h || 80) + 8, 0x7FD1FF, 0.25, q.r || 0); seg([q.a, q.b]);
      const pa = drag ? null : nearEnd(q, hov && hov.ev); [['a', q.a], ['b', q.b]].forEach(([k, P]) => cross(P, (drag && drag.end === k) || pa === k ? '#FFFFFF' : '#7FD1FF', 45));
      label(mid(q.a, q.b), `<b>${fm(len(q.a, q.b))}</b> · ${ang(q.a, q.b)}°`, 'ovl'); nailMarks(q);
      if (drag) { const P = q[drag.end]; label(up(P), (drag.nm ? drag.nm + ' · ' : '') + 'klik = položiť', 'hint'); A.dom.style.cursor = 'grabbing'; post(); A.need(); return; }
      if (pa) label(up(q[pa]), 'koniec – klik = ťahať · Delete = zmazať latku', 'hint');
      const c = [(q.a[0] + q.b[0]) / 2, (q.a[1] + q.b[1]) / 2, Math.min(q.a[2], q.b[2]) - 120], el = label(c, PROF.map(([w, h]) => `<span data-p="${w}x${h}" class="${(q.w || 30) === w && (q.h || 80) === h ? 'on' : ''}">${w}×${h}</span>`).join('') + '<b class="sep"></b>' + Object.keys(KR).map(k => `<span data-k="${k}" class="${braceKind(A.R, q) === k ? 'on' : ''}" title="${KR[k].nm}"><i style="background:${kcss(k)}"></i></span>`).join('') + '<b class="sep"></b><span data-seat>⇕ dosadnúť</span><span data-rep>↻ opakovať</span><span data-del>zmazať</span>', 'wch');
      el.onpointerdown = ev => ev.stopPropagation(); el.onclick = ev => { ev.stopPropagation(); const t = ev.target.closest('span'); if (!t) return; if (t.dataset.del != null) return delSel(); if (t.dataset.rep != null) { rep = {bi: sel}; return show(); } if (t.dataset.k) { push(); const k = t.dataset.k, o = {k}; if (KR[k].flat) { const z = (q.a[2] + q.b[2]) / 2; o.a = [q.a[0], q.a[1], z]; o.b = [q.b[0], q.b[1], z]; } o.r = k === 'sp' ? 90 : rotOf(o.a || q.a, o.b || q.b); setBr(sel, o); zavApply(A.R); seat(sel); commit(); return show(); }      /* zmena typu: prestaví výšku a natočenie */ if (t.dataset.seat != null) { push(); if (seat(sel)) commit(); else UNDO.pop(); return show(); }
        const [w, h] = t.dataset.p.split('x').map(Number); push(); setBr(sel, {w, h}); commit(); show(); };
      A.dom.style.cursor = pa ? 'grab' : 'default'; }
    if (hov && hov.bi != null && hov.bi !== sel && !drag) { const q = B[hov.bi]; if (q && !q.del) { seg([q.a, q.b], '#4A7A99'); label(mid(q.a, q.b), `${fm(len(q.a, q.b))} · klik = vybrať`, 'hint'); } A.dom.style.cursor = 'pointer'; }
    else if (hov && !hov.P && hov.nm && sel == null && !draw) { /* nič */ }
    else if (hov && hov.P && sel == null) { nodeMarks(hov); cross(hov.P, hov.snap ? '#9BE89B' : '#E8EEF2'); label(up(hov.P), (hov.nm ? hov.nm + ' · ' : '') + `klik = začať latku (${KR[kind].nm})`, 'hint'); A.dom.style.cursor = 'crosshair'; }
    post(); A.need(); }

  // ---------------------------------------------------------------- úpravy
  /* NATOČENIE LATKY (2. 12.: „neprispôsobilo sa náklonu diagonál“): latka leží širokou stranou na hranách prútov väzníka – rovina latky obsahuje
     smer latky X aj normálu väzníka n → hrúbka T = X × n; natočenie r okolo osi ako v Pamire (braceAxes). Keď je latka kolmo na väzníky, r = 0. */
  const trussesAt = P => A.R.sol.filter(S => { const F = A.R.byMark[S.tm]; return F && !F.brace && !S.lie && S.n && Math.abs((P[0] - S.P0[0]) * S.n[0] + (P[1] - S.P0[1]) * S.n[1]) < (S.w2 || 30) + 25; });
  /* 2. 12.: „nie je v dobrej polohe, má byť otočená o 90°“ → latka ľahne na PLOCHU PRÚTU, na ktorú si klikol (normála plochy = hrúbka latky); bez nej odhad z väzníka */
  const rotN = (X, N) => { const d = N[0] * X[0] + N[1] * X[1] + N[2] * X[2]; let T = [N[0] - d * X[0], N[1] - d * X[1], N[2] - d * X[2]]; const tl = Math.hypot(...T); if (tl < 0.7) return null; T = T.map(v => v / tl); return rFromT(X, T); };      /* bočná plocha väzníka (normála pozdĺž latky) sa nepoužije */
  const rFromT = (X, T) => { let Zp = [-X[2] * X[0], -X[2] * X[1], 1 - X[2] * X[2]]; const zl = Math.hypot(...Zp); if (zl < 1e-6) return 0; Zp = Zp.map(v => v / zl); const W = [X[1] * Zp[2] - X[2] * Zp[1], X[2] * Zp[0] - X[0] * Zp[2], X[0] * Zp[1] - X[1] * Zp[0]];
    const H = [T[1] * X[2] - T[2] * X[1], T[2] * X[0] - T[0] * X[2], T[0] * X[1] - T[1] * X[0]]; return Math.round(Math.atan2(-(H[0] * W[0] + H[1] * W[1] + H[2] * W[2]), H[0] * Zp[0] + H[1] * Zp[1] + H[2] * Zp[2]) * 1800 / Math.PI) / 10; };
  const rotOf = (a, b, NA, NB) => { const L = len(a, b) || 1, X = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, (b[2] - a[2]) / L];
    for (const N of [NA, NB]) if (N) { const r = rotN(X, N); if (r != null) return r; }
    const cand = trussesAt(a).concat(trussesAt(b)).concat(A.R.sol.filter(S => { const F = A.R.byMark[S.tm]; if (!F || F.brace || S.lie || !S.n) return false; const da = (a[0] - S.P0[0]) * S.n[0] + (a[1] - S.P0[1]) * S.n[1], db = (b[0] - S.P0[0]) * S.n[0] + (b[1] - S.P0[1]) * S.n[1]; return da * db < 0; }));      /* aj väzníky, cez ktoré latka prechádza (konce sú po presahu mimo väzníka) */ if (!cand.length) return 0; const S = cand.sort((s1, s2) => Math.abs(X[0] * s2.n[0] + X[1] * s2.n[1]) - Math.abs(X[0] * s1.n[0] + X[1] * s1.n[1]))[0], n = [S.n[0], S.n[1], 0];      /* väzník, cez ktorý latka naozaj prechádza */
    let T = [X[1] * n[2] - X[2] * n[1], X[2] * n[0] - X[0] * n[2], X[0] * n[1] - X[1] * n[0]]; const tl = Math.hypot(...T); if (tl < 0.25) return 90;      /* latka kolmo na väzníky = naplocho (ako Pamir 90°) */ T = T.map(v => v / tl);
    let Zp = [-X[2] * X[0], -X[2] * X[1], 1 - X[2] * X[2]]; const zl = Math.hypot(...Zp); if (zl < 1e-6) return 0; Zp = Zp.map(v => v / zl); const W = [X[1] * Zp[2] - X[2] * Zp[1], X[2] * Zp[0] - X[0] * Zp[2], X[0] * Zp[1] - X[1] * Zp[0]];
    const H = [T[1] * X[2] - T[2] * X[1], T[2] * X[0] - T[0] * X[2], T[0] * X[1] - T[1] * X[0]]; return Math.round(Math.atan2(-(H[0] * W[0] + H[1] * W[1] + H[2] * W[2]), H[0] * Zp[0] + H[1] * Zp[1] + H[2] * Zp[2]) * 1800 / Math.PI) / 10; };
  /* PRESAH (2. 12.: „automatické predĺženie aspoň 100 mm“): koniec na väzníku sa predĺži o SPP.zav.ext za väzník; koniec prichytený ku koncu inej latky nie */
  const extend = (a, b, ea, eb) => { const L = len(a, b) || 1, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, (b[2] - a[2]) / L], e = SPP.zav.ext; return [ea ? r1(a.map((v, i) => v - u[i] * e)) : a, eb ? r1(b.map((v, i) => v + u[i] * e)) : b]; };
  const setBr = (i, o) => { const n0 = O().length, q = BR()[i]; if (i >= n0) { Object.assign(ZAVE.add[i - n0], o); return; } const m = ZAVE.mv[i] || {a: q.a, b: q.b, w: q.w, h: q.h}; ZAVE.mv[i] = Object.assign(m, o); };
  function delSel() { if (sel == null) return true; push(); const n0 = O().length; if (sel >= n0 && sel === n0 + ZAVE.add.length - 1) ZAVE.add.pop(); else { ZAVE.del[sel] = 1; delete ZAVE.mv[sel]; } sel = null; drag = null; commit(); show(); return true; }

  const onPlane = (ev, z) => { const rc = A.ray(ev), o = rc.ray.origin, d = rc.ray.direction; if (Math.abs(d.z) < 1e-6) return null; const t = (z / 1000 - o.z) / d.z; return t > 0 ? [(o.x + d.x * t) * 1000, (o.y + d.y * t) * 1000, z] : null; };
  /* vodorovné typy: druhý koniec v rovnakej výške ako prvý – priesečník lúča s vodorovnou rovinou, posunutý do roviny väzníka */
  const level = (H, ev, z) => { if (!H.P) return H; const p = onPlane(ev, z); if (!p) return H; const t = trussOf(p) || H.tr; if (t) { const d = (p[0] - t.S.P0[0]) * t.S.n[0] + (p[1] - t.S.P0[1]) * t.S.n[1]; p[0] -= t.S.n[0] * d; p[1] -= t.S.n[1] * d; } H.P = r1(p); return H; };
  const hitK = (ev, skip) => { const H = hit(ev, skip); if (draw && KR[draw.k].flat && H.P && H.nm !== 'koniec latky') level(H, ev, draw.a[2]); return H; };
  function move(ev) { if (!on) return false; const H = hitK(ev, drag ? sel : null); hov = Object.assign(H, {ev});
    if (rep) { const q = BR()[rep.bi]; if (q) hov.P = onPlane(ev, q.a[2]) || hov.P; }      /* opakovanie: kurzor kdekoľvek – vodorovná rovina začiatku latky */
    if (drag && H.P) { const q = BR()[sel], o = {[drag.end]: H.P}, a2 = drag.end === 'a' ? H.P : q.a, b2 = drag.end === 'b' ? H.P : q.b; o.r = rotOf(a2, b2, H.N); setBr(sel, o); drag.nm = H.nm; zavApply(A.R); A.rebuild(); }
    show(); return true; }
  function click(ev) { if (!on) return false;
    if (rep) { const q = BR()[rep.bi]; if (q && rep.offs && rep.offs.length) { push(); rep.offs.forEach(o => ZAVE.add.push({a: r1([q.a[0] + o[0], q.a[1] + o[1], q.a[2]]), b: r1([q.b[0] + o[0], q.b[1] + o[1], q.b[2]]), w: q.w || 30, h: q.h || 80, r: q.r || 0})); commit(); } rep = null; show(); return true; }
    if (drag) { const q = BR()[sel]; if (q && drag.nm && drag.nm !== 'koniec latky') { const [a, b] = extend(q.a, q.b, drag.end === 'a', drag.end === 'b'); setBr(sel, {a, b}); commit(); } else A.save(); drag = null; show(); return true; }
    const H = hitK(ev, null);
    if (draw) { if (!H.P || len(draw.a, H.P) < 150) return true; push(); const [a, b] = extend(draw.a, H.P, draw.ext, H.nm !== 'koniec latky'); const [w0, h0] = SPP.zav.prof[draw.k] || [30, 80]; ZAVE.add.push({a, b, w: w0, h: h0, r: draw.k === 'sp' ? 90 : rotOf(a, b, draw.N, H.N), k: draw.k}); draw = null; zavApply(A.R); sel = BR().length - 1; seat(sel); commit(); show(); return true; }      /* nová latka ostane vybraná – hneď sa dá opakovať */
    if (sel != null && BR()[sel]) { const pa = nearEnd(BR()[sel], ev); if (pa) { push(); drag = {end: pa, k: braceKind(A.R, BR()[sel])}; show(); return true; } }
    if (H.bi != null) { sel = H.bi; show(); return true; }
    if (sel != null) { sel = null; show(); return true; }
    if (H.P) { draw = {a: H.P, ext: H.nm !== 'koniec latky', N: H.N, k: kind}; show(); return true; }
    return true; }
  function key(ev) { if (!on) return false;
    if (ev.key === 'Escape') { if (drag) { drag = null; if (UNDO.length) { const z = JSON.parse(UNDO.pop()); Object.assign(ZAVE, z); commit(); } } else if (draw) draw = null; else if (rep) rep = null; else sel = null; show(); return true; }      /* Esc režim nevypína */
    if (ev.key === 'Enter' && rep) return click(ev);
    if (ev.key === 'Delete' || ev.key === 'Backspace') return delSel();
    if ((ev.ctrlKey || ev.metaKey) && (ev.key === 'z' || ev.key === 'Z')) { if (UNDO.length) { const z = JSON.parse(UNDO.pop()); ZAVE.mv = z.mv; ZAVE.del = z.del; ZAVE.add = z.add; sel = null; drag = null; commit(); show(); } return true; }
    return false; }
  function setOn(v) { on = !!v; drag = null; draw = null; rep = null; sel = null; hov = null; pick.style.display = on ? '' : 'none'; if (on) pickDraw(); if (A.mode) A.mode(on); if (A.schema) A.schema(on ? KR[kind].role : null); if (!on) { clear(); A.dom.style.cursor = ''; } else show(); A.need(); }
  return {move, click, key, post, setOn, on: () => on, st: () => ({sel, draw: draw && draw.a, rep: !!rep, drag: !!drag}), hit: ev => { const h = hit(ev, null); return {bi: h.bi, P: h.P, nm: h.nm}; }, rot: (a, b) => rotOf(a, b), revert: () => { ZAVE.mv = {}; ZAVE.del = {}; ZAVE.add = []; sel = null; commit(); show(); }, dispose: () => { clear(); ov.remove(); A.G.remove(grp); }};
}
