// ================================================================== modul Väzníky – presná 3D geometria strechy (čistý JS, bez Three.js – rovnaký kód v programe aj v teste proti MXF)
// overené proti exportu MXF z Pamiru (26ZK146): 40/40 väzníkov, všetky prúty vo všetkých vrcholoch 0,0 mm
// prút = konvexné teleso: obrys prúta (v rovine väzníka) × hrúbka, orezané rovinami:
//   • konce väzníka: zvislá rovina cez rohy konca (líca väzníka na odkvape / na boku hostiteľa) → šikmé rezy (úkosy)
//   • roh strechy (nárožný väzník): roviny odkvapov, ktoré sa v rohu stretajú
//   • väzník, ktorý prechádza: koniec prúta, ktorý by do neho vnikol, sa zreže po jeho bližšom boku (napr. horný pás V1 bokom nárožného PN1)
// súradnice väzníka: x = po osi od začiatku (stred konca 0), y = výška nad spodkom väzníkov, z = kolmo (stred hrúbky 0), všetko v mm

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const norm = a => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };

// rovina: [nx, ny, nz, d] … n·p ≤ d
function det3(m) { return m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]); }
function cross3(A, B, C) {
  const m = [A[0], A[1], A[2], B[0], B[1], B[2], C[0], C[1], C[2]], D = det3(m); if (Math.abs(D) < 1e-12) return null;
  const b = [A[3], B[3], C[3]], r = [];
  for (let k = 0; k < 3; k++) { const q = m.slice(); for (let i = 0; i < 3; i++) q[i * 3 + k] = b[i]; r.push(det3(q) / D); }
  return r;
}
// konvexný mnohosten z polpriestorov: vrcholy (priesečníky trojíc rovín vnútri) a steny (vrcholy na rovine, zoradené)
export function polyhedron(planes) {
  const V = [], eps = 1e-4;
  for (let i = 0; i < planes.length; i++) for (let j = i + 1; j < planes.length; j++) for (let k = j + 1; k < planes.length; k++) {
    const p = cross3(planes[i], planes[j], planes[k]); if (!p) continue;
    let ok = true; for (const q of planes) if (q[0] * p[0] + q[1] * p[1] + q[2] * p[2] > q[3] + eps) { ok = false; break; }
    if (ok && !V.some(v => Math.abs(v[0] - p[0]) < 1e-3 && Math.abs(v[1] - p[1]) < 1e-3 && Math.abs(v[2] - p[2]) < 1e-3)) V.push(p);
  }
  const F = [];
  planes.forEach(q => {
    const idx = V.map((v, i) => [v, i]).filter(([v]) => Math.abs(q[0] * v[0] + q[1] * v[1] + q[2] * v[2] - q[3]) < 1e-3).map(([, i]) => i); if (idx.length < 3) return;
    const c = [0, 1, 2].map(k => idx.reduce((t, i) => t + V[i][k], 0) / idx.length), n = [q[0], q[1], q[2]];
    const a0 = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], e1 = norm3(cr(n, a0)), e2 = cr(n, e1);
    idx.sort((i, j) => { const pi = V[i].map((x, k) => x - c[k]), pj = V[j].map((x, k) => x - c[k]); return Math.atan2(d3(pi, e2), d3(pi, e1)) - Math.atan2(d3(pj, e2), d3(pj, e1)); });
    F.push({n, idx});
  });
  return {V, F};
}
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], d3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm3 = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const convex = P => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], c = P[(i + 2) % P.length], z = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]); if (Math.abs(z) < 1e-6) continue; const sg = Math.sign(z); if (s && sg !== s) return false; s = sg; } return true; };

// výškový rozsah prútov na zvislici x (± 25 mm okolie)
export function vSpan(members, x) { let lo = Infinity, hi = -Infinity;
  for (const m of members) { const P = m.poly; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length];
    for (const xx of [x - 25, x, x + 25]) { if ((a[0] - xx) * (b[0] - xx) > 0) continue; const t = Math.abs(b[0] - a[0]) < 1e-9 ? 0 : (xx - a[0]) / (b[0] - a[0]); const y = a[1] + t * (b[1] - a[1]); lo = Math.min(lo, y, Math.abs(b[0] - a[0]) < 1e-9 ? b[1] : y); hi = Math.max(hi, y, Math.abs(b[0] - a[0]) < 1e-9 ? b[1] : y); } } }
  return lo <= hi ? [lo, hi] : null; }
// roviny prúta: hrany obrysu (zvislé v z) + líca väzníka
function memberPlanes(poly, w2) {
  let A = 0; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; A += a[0] * b[1] - b[0] * a[1]; }
  const sg = A > 0 ? 1 : -1, P = [];
  for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], e = sub(b, a), L = Math.hypot(e[0], e[1]); if (L < 1e-6) continue;
    const n = [e[1] / L * sg, -e[0] / L * sg]; P.push([n[0], n[1], 0, n[0] * a[0] + n[1] * a[1]]); }
  P.push([0, 0, 1, w2], [0, 0, -1, w2]);
  return P;
}
// zvislá rovina cez priamku v pôdoryse (bod p0, smer dl) v súradniciach väzníka; ponechá stranu s bodom keep (x, z)
function cutPlane(p0, dl, F, keep) {
  const a = [dot(sub(p0, F.P0), F.u), dot(sub(p0, F.P0), F.n)], d = [dot(dl, F.u), dot(dl, F.n)];
  let n = [d[1], -d[0]], dd = n[0] * a[0] + n[1] * a[1];
  if (n[0] * keep[0] * F.c + n[1] * keep[1] > dd) { n = [-n[0], -n[1]]; dd = -dd; }
  return [n[0] * F.c, -n[0] * F.s, n[1], dd];      // šikmý rám: os pôdorysu = x·cos − y·sin
}

// hrúbka rámu: z rohov v pôdoryse (viacnásobný), inak hrúbka reziva rámu; počet vrstiev = hrúbka / hrúbka reziva
const wOf = (L, F) => { const th = F.th || 45, k = Math.round((L.w || th) / th); return k >= 2 && Math.abs(L.w - k * th) < 3 ? k * th : th; }, plyOf = (L, F) => Math.max(1, Math.round(wOf(L, F) / (F.th || 45)) * (F.ply || 1));      // F.ply: typ navrhnutý ako viacnásobný (profil 90 = 2 vrstvy po 45)
// rámy pôdorysu → väzníky v priestore (súradnice Pamiru v mm)
export function frameSolids(pmr) {
  const byMark = Object.fromEntries(pmr.frames.map(f => [f.mark, f])), E = pmr.layout.edges || [];
  const ver0 = parseFloat(String((pmr.meta || {}).ProgramVersionName || '').replace(/^(\d{4})\.(\d).*/, '$1.$2')) || 9999;      // verzia Pamiru (šikmé a ležiace rámy: LockedOriginPoint = počiatok až od 2024)
  const inst = pmr.layout.frames.map((L, k) => { const F = byMark[L.tm]; if (!F) return null; const t = L.tl || 0, u = Math.hypot(L.ends[1][0] - L.ends[0][0], L.ends[1][1] - L.ends[0][1]) > 1 ? norm(sub(L.ends[1], L.ends[0])) : [1, 0];      // d377: stĺp (rám s jedným bodom v pôdoryse, ST1 v 25ZK044) – smer x
    // rám v pôdoryse na celú dĺžku obrysu (presah pred uložením, box[0] ≠ 0): koniec = začiatok obrysu, počiatok súradníc väzníka (x = 0) leží o −box[0] ďalej (overené proti MXF)
    // šikmý koniec: stred konca leží o polovicu rozptylu rohov po osi pred krajom obrysu
    const bev = ix => { const C = L.corn && L.corn[ix]; return C ? Math.abs((C[1][0] - C[0][0]) * u[0] + (C[1][1] - C[0][1]) * u[1]) / 2 : 0; };
    const lay = Math.hypot(L.ends[1][0] - L.ends[0][0], L.ends[1][1] - L.ends[0][1]), ct = Math.cos(t), sa = -(F.box[0] * ct + bev(0)), sb = lay - (F.box[2] * ct - bev(1)), ek = (L.ek || '').split('/'), sh = Math.abs(sa - sb) < 1.5 ? sa : F.box[0] < -0.5 && lay > F.box[2] * ct + 0.5 ? (ek[0] === 'roof' ? sa : ek[1] === 'roof' ? sb : ek[0] ? sa : Math.min(-F.box[0] * ct, sb)) : 0;      // rozhoduje koniec na streche (odkvap) – overené proti MXF
    // počiatok väzníka (x = 0) = LockedOriginPoint premietnutý na os rámu (overené proti MXF: počiatok rámu v MXF leží v tomto bode po osi)
    const lpA = L.lp && ((!t && !F.brace) || ver0 >= 2024) ? dot(sub(L.lp, L.ends[0]), u) : null, lpOk = lpA != null && Math.abs(dot(sub(L.lp, L.ends[0]), [u[1], -u[0]])) < 50 && lpA > -F.box[2] - 100 && lpA < lay + 100 && Math.abs(lpA) > 0.5 && Math.abs(lpA - lay) > 0.5;      // bod v koncovom bode rámu = koniec obrysu (nie počiatok) → pôvodné osadenie (230437HU 2xT1)
    // šikmý rám: výška zadaná na začiatku (ends[0]) → výška v počiatku väzníka P0 (presah pred uložením) – overené proti MXF 25ZK050 W3
    // d376: ležiaci (štítový) rebrík s LockedOriginPoint presne v začiatku rámu → počiatok = začiatok rámu (MXF 25ZK004 GL2 / GL3: predĺžený koniec presahuje pred začiatok, nie je posunutý)
    const lp0 = !lpOk && t && !F.brace && ver0 >= 2024 && lpA != null && Math.abs(lpA) <= 0.5 && Math.abs(dot(sub(L.lp, L.ends[0]), [u[1], -u[0]])) < 1;
    const P0 = lpOk ? [L.ends[0][0] + lpA * u[0], L.ends[0][1] + lpA * u[1]] : lp0 ? L.ends[0].slice() : [L.ends[0][0] + sh * u[0], L.ends[0][1] + sh * u[1]], P1 = L.ends[1];
    return {k, L, F, P0, P1, u, n: [u[1], -u[0]], len: dot(sub(P1, P0), u), w2: wOf(L, F) / 2, b0: F.box[0] * Math.cos(t), b2: F.box[2] * Math.cos(t), z: (L.z || 0) + (t ? Math.tan(t) * dot(sub(P0, L.ends[0]), u) : 0), flat: !t && F.brace && (L.z || 0) > 900 && F.box[3] - F.box[1] < F.box[2] - F.box[0], c: Math.cos(t), s: Math.sin(t), ply: plyOf(L, F), t: wOf(L, F) / plyOf(L, F)}; }).filter(Boolean);
  // REZIVO NIKDY NELIETA (3. 12., 25ZK048 pergola, používateľ: „nikdy nemôže lietať – zbytočná chyba“): kus reziva bez platní, ktorého výška v súbore chýba (z = 0)
  // alebo nesedí (G3 2600), sa dosadí na to, čo ho nesie: trám na stĺpy (spodok = vrch stĺpa), trám pod krokvy (vrch = spodok krokiev nad ním), vzpera medzi stĺp a trám (vrch = spodok trámu)
  if (!(globalThis.process && process.env && process.env.NOSNAP)) { const lay = I => Math.hypot(I.L.ends[1][0] - I.L.ends[0][0], I.L.ends[1][1] - I.L.ends[0][1]), post = I => lay(I) < 1 && !I.F.plates.length, wood = I => I.F.members.length <= 3 && I.F.plates.length < I.F.members.length && !I.L.tl;      /* rezivo: max. 3 prúty, platne len ako nadpojenie (G3: 2 prúty + 1 platňa) */
    const zr = (S, P) => { const xs = dot(sub(P, S.P0), S.u) / (S.c || 1); let lo = Infinity, hi = -Infinity; S.F.members.forEach(m => (m.poly || []).forEach((a, i, A) => { const b = A[(i + 1) % A.length]; if ((a[0] - xs) * (b[0] - xs) <= 0 && a[0] !== b[0]) { const y = a[1] + (b[1] - a[1]) * (xs - a[0]) / (b[0] - a[0]); lo = Math.min(lo, y); hi = Math.max(hi, y); } else if (Math.abs(a[0] - xs) < 0.5) { lo = Math.min(lo, a[1]); hi = Math.max(hi, a[1]); } })); return lo <= hi ? [S.z + lo, S.z + hi] : null; };
    const sd = (P, I) => { const d = sub(P, I.P0), x = Math.max(0, Math.min(I.len, dot(d, I.u))); return Math.hypot(d[0] - x * I.u[0], d[1] - x * I.u[1]); };
    const cross = (I, S) => { const d = sub(S.P0, I.P0), den = I.u[0] * S.u[1] - I.u[1] * S.u[0]; if (Math.abs(den) < 0.2) return null; const a = (d[0] * S.u[1] - d[1] * S.u[0]) / den, b = (d[0] * I.u[1] - d[1] * I.u[0]) / den; return a > -I.w2 && a < I.len + I.w2 && b > -S.w2 && b < S.len + S.w2 ? [I.P0[0] + a * I.u[0], I.P0[1] + a * I.u[1]] : null; };
    const slp = I => Math.max(...I.F.members.map(m => m.c ? Math.abs((m.c[3] - m.c[1]) / ((m.c[2] - m.c[0]) || 1e-9)) : 0)), flatW = I => wood(I) && !post(I) && slp(I) < 0.05, diagW = I => wood(I) && !post(I) && slp(I) > 0.3, posts = inst.filter(post), done = new Set();
    const rests = I => { const z0 = I.z + I.F.box[1], z1 = I.z + I.F.box[3]; return inst.some(S => { if (S === I) return false; const P = post(S) ? S.L.ends[0] : cross(I, S); if (!P || (post(S) && sd(P, I) > I.w2 + S.w2 + 5)) return false; const r = zr(S, P); return r && (Math.abs(r[1] - z0) <= 5 || Math.abs(r[0] - z1) <= 5); }) || Math.abs(z0) < 5; };      /* opiera sa = dotyk zospodu alebo zvrchu (prienik cez iný prvok nie je podpora) */
    inst.filter(flatW).forEach(I => { if (rests(I)) return; const pu = posts.filter(S => sd(S.L.ends[0], I) < I.w2 + S.w2 + 5); if (pu.length) { const top = Math.max(...pu.map(S => S.z + S.F.box[3])); I.z = top - I.F.box[1]; I.snap = 'post'; done.add(I); } });
    const rafter = S => wood(S) && !post(S) && slp(S) >= 0.05 && slp(S) < 2;
    /* trám pod krokvami pri stene (25ZK048 G3, výkres krovu rez A-A): leží celý PRED lícom steny (nie napoly v stene) a krokvy na ňom sedia – vrch trámu = spodok krokvy v líci steny (krokva má na tráme vrub) */
    const WL = ((pmr.layout && pmr.layout.walls) || []).flatMap(w => { const P = w.poly || [], c = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); return P.map((a, i) => ({a, b: P[(i + 1) % P.length], c})); });
    const atWall = I => { let best = null; WL.forEach(e => { const d = sub(e.b, e.a), L = Math.hypot(d[0], d[1]); if (L < 300) return; const t = [d[0] / L, d[1] / L]; if (Math.abs(t[0] * I.u[1] - t[1] * I.u[0]) > 0.02) return;
      const n = [-t[1], t[0]], off = dot(sub(I.P0, e.a), n); if (Math.abs(off) > I.w2 + 40) return; const s0 = dot(sub(I.P0, e.a), t), s1 = s0 + I.len * dot(I.u, t); if (Math.min(Math.max(s0, s1), L) - Math.max(Math.min(s0, s1), 0) < 0.5 * I.len) return;
      const out = Math.sign(dot(sub(e.a, e.c), n)) || 1; if (!best || Math.abs(off) < Math.abs(best.off)) best = {n, off, out}; }); return best; };
    inst.filter(flatW).forEach(I => { if (done.has(I) || rests(I)) return; const R0 = inst.filter(S => S !== I && rafter(S)); if (!R0.some(S => cross(I, S))) return;
      const w = atWall(I); let inner = null; if (w) { const mv = w.out * I.w2 - w.off; I.P0 = [I.P0[0] + w.n[0] * mv, I.P0[1] + w.n[1] * mv]; if (I.P1) I.P1 = [I.P1[0] + w.n[0] * mv, I.P1[1] + w.n[1] * mv]; inner = [-w.n[0] * w.out * I.w2, -w.n[1] * w.out * I.w2]; I.wallSide = true; }
      const us = R0.map(S => { let P = cross(I, S); if (P && inner) P = [P[0] + inner[0], P[1] + inner[1]]; const r = P && zr(S, P); return r ? r[0] : null; }).filter(v => v != null); if (us.length) { I.z = Math.min(...us) - I.F.box[3]; I.snap = 'rafters'; done.add(I); } });
    inst.filter(diagW).forEach(I => {  const pu = posts.filter(S => sd(S.L.ends[0], I) < I.w2 + S.w2 + 80); if (!pu.length) return; const bm = inst.filter(S => done.has(S) && flatW(S) && sd(I.L.ends[0], S) < S.w2 + I.w2 + 5); if (!bm.length) return; const bot = Math.max(...bm.map(S => S.z + S.F.box[1])), top = I.z + I.F.box[3]; if (Math.abs(top - bot) > 5) { I.z = bot - I.F.box[3]; I.snap = 'brace'; } });
    if (globalThis.__snapLog) inst.forEach(I => { if (I.snap) globalThis.__snapLog.push([I.L.tm, I.snap, Math.round(I.z)]); }); }
  // dva rovnobežné rámy, ktoré by sa v pôdoryse prekrývali (krokva priložená k námetku, väzník pri väzníku): bod pôdorysu je spoločné líce – rám s menej istým uložením (koniec bez väzby na strechu, menej prútov) sa odsunie, aby sa líca dotýkali (overené proti MXF)
  if (!(globalThis.process && process.env && process.env.NOPAR)) inst.forEach(I => { if (I.L.tl) return; inst.forEach(S => { if (S === I || S.L.tl || Math.abs(dot(S.u, I.u)) < 0.999) return;
    const lat = dot(sub(I.P0, S.P0), S.n), need = I.w2 + S.w2; if (Math.abs(lat) > need - 1 || Math.abs(lat) < 1) return;
    const a0 = dot(sub(I.P0, S.P0), S.u) + I.b0 * Math.sign(dot(I.u, S.u)), a1 = dot(sub(I.P0, S.P0), S.u) + I.b2 * Math.sign(dot(I.u, S.u)); if (Math.min(Math.max(a0, a1), S.b2) - Math.max(Math.min(a0, a1), S.b0) < 100) return;
    const zI = [I.z + Math.min(0, I.F.box[1]), I.z + I.F.box[3]], zS = [S.z + Math.min(0, S.F.box[1]), S.z + S.F.box[3]];      // d377: aj časť pod úrovňou uloženia (trám P2 v 25ZK044 je celý pod väzníkmi) if (Math.min(zI[1], zS[1]) - Math.max(zI[0], zS[0]) < 50) return;
    const rel = T => ((T.L.ek || '').split('/').filter(k => k && k !== 'end').length) * 100 + T.F.members.length;
    if (I.F.members.length !== 1 || S.F.members.length < 2 || I.w2 > 40) return;      // d377: hrubý trám / stĺp (140) sa neodsúva – leží presne podľa Pamiru (25ZK044 P1, P2)      // posúva sa len jednoprútová krokva priložená k väzníku / námetku
    const sg = Math.sign(lat), mv = sg * need - lat; I.P0 = [I.P0[0] + S.n[0] * mv, I.P0[1] + S.n[1] * mv]; I.P1 = [I.P1[0] + S.n[0] * mv, I.P1[1] + S.n[1] * mv]; }); });
  // rám ležiaci v rovine strechy (štítový rebrík, stužidlo): os stúpa so sklonom strechy, výška rámu leží vodorovne v rovine strechy, hrúbka pod rovinou strechy (overené proti MXF)
  // dĺžka úsečky a–b vnútri konvexného mnohouholníka F (Cyrus–Beck)
  const clipLen = (a, b, F) => { let t0 = 0, t1 = 1; const d = sub(b, a); let A = 0; F.forEach((p, i) => { const q = F[(i + 1) % F.length]; A += p[0] * q[1] - q[0] * p[1]; });
    for (let i = 0; i < F.length; i++) { const p = F[i], q = F[(i + 1) % F.length], e = sub(q, p), nn = A > 0 ? [e[1], -e[0]] : [-e[1], e[0]], den = dot(nn, d), num = dot(nn, sub(p, a));
      if (Math.abs(den) < 1e-12) { if (num < 0) return 0; continue; } const t = num / den; if (den < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); if (t0 > t1) return 0; }
    return (t1 - t0) * Math.hypot(d[0], d[1]); };
  const segX = (a, b, c, d) => { const r = (p, q, s) => (q[0] - p[0]) * (s[1] - p[1]) - (q[1] - p[1]) * (s[0] - p[0]); return r(a, b, c) * r(a, b, d) < 0 && r(c, d, a) * r(c, d, b) < 0; };
  const E2 = E.flat(), cen = E2.length ? [E2.reduce((t, p) => t + p[0], 0) / E2.length, E2.reduce((t, p) => t + p[1], 0) / E2.length] : [0, 0];
  // vodorovné stužidlo (bez sklonu, vysoko nad uložením, dlhšie než široké): leží v pôdoryse, horná plocha vo výške BracingRafterOrigin / LockedOriginPoint (overené proti MXF)
  inst.forEach(I => { if (I.flat && I.L.zb != null) I.z = I.L.zb; });
  inst.forEach(I => { if (!I.L.tl && !I.flat) return; const H = I.F.box[3], foot = sd => { const q = (x, y) => [I.P0[0] + x * I.c * I.u[0] + y * sd * I.n[0], I.P0[1] + x * I.c * I.u[1] + y * sd * I.n[1]]; return [q(I.F.box[0] + 20, -5), q(I.F.box[2] - 20, -5), q(I.F.box[2] - 20, H + 5), q(I.F.box[0] + 20, H + 5)]; };
    let sd = -1;      // štítový rebrík: vľavo od osi
    // stužidlo: na tú stranu, kde pod ním ležia podporné (priečne) rámy – dĺžka priečnych rámov v pôdoryse stužidla
    if (I.F.brace) { const cnt = s2 => { const F4 = foot(s2); let tot = 0; inst.forEach(S => { if (S === I || S.L.tl || S.flat || Math.abs(dot(S.u, I.u)) > 0.5) return; tot += clipLen(S.L.ends[0], S.L.ends[1], F4); }); return Math.round(tot); };
      const cr = cnt(1), cl = cnt(-1), mid = [I.P0[0] + I.u[0] * I.len / 2, I.P0[1] + I.u[1] * I.len / 2];
      sd = cr !== cl && !I.flat ? (cr > cl ? 1 : -1) : ((cen[0] - mid[0]) * I.n[0] + (cen[1] - mid[1]) * I.n[1] > 0 ? 1 : -1); }
    // vodorovné stužidlo: na tú stranu, kde vo vzdialenosti jeho šírky končí väzník (os o polovicu hrúbky ďalej) alebo susedné stužidlo (overené proti MXF)
    if (I.F.brace) { const H = I.F.box[3] - I.F.box[1], hit = (s2, off, br) => inst.reduce((t, S) => { if (S === I || (br && !S.F.brace) || Math.abs(dot(S.u, I.u)) < 0.999) return t; const A = S.L.ends.filter(Boolean); if (A.length < 2) return t;      // rovnobežný rám vo vzdialenosti off, prekrývajúci sa po dĺžke
        const b = dot(sub(A[0], I.P0), I.n) * s2, a0 = dot(sub(A[0], I.P0), I.u), a1 = dot(sub(A[1], I.P0), I.u); return t + (Math.abs(b - off) < 3 && Math.max(a0, a1) > 50 && Math.min(a0, a1) < I.len - 50 ? 1 : 0); }, 0);
      for (const [off, br] of [[H + 22.5, false], [H, true]]) { const r = hit(1, off, br), l = hit(-1, off, br); if (r !== l) { sd = r > l ? 1 : -1; break; } } }      // (aj šikmé stužidlá – overené proti MXF, 24ZK101)
    const X = [I.u[0] * I.c, I.u[1] * I.c, I.s], Y = [I.n[0] * sd, I.n[1] * sd, 0]; let N = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]]; if (N[2] < 0) N = N.map(v => -v);
    I.lie = {X, Y, N}; });
  // bod vnútri pásu väzníka S: v rozsahu obrysu, v hrúbke a pred šikmými koncami (rohy konca) – koniec námetku na boku nárožia do neho nezasahuje
  const inStrip = (q, S, tol) => { const x = dot(sub(q, S.P0), S.u), z = dot(sub(q, S.P0), S.n); if (!(x > S.b0 + tol && x < S.b2 - tol && Math.abs(z) < S.w2 - tol)) return false;
    for (const ix of [0, 1]) { const C = S.L.corn && S.L.corn[ix]; if (!C) continue; const d = norm(sub(C[1], C[0])), nn = [-d[1], d[0]], far = S.L.ends[1 - ix], sg = Math.sign(dot(sub(far, C[0]), nn)); if (sg && dot(sub(q, C[0]), nn) * sg < tol) return false; }
    return true; };
  // staršie verzie Pamiru (pred 2024.3): koniec dosadajúci na bok iného väzníka pod iným uhlom než 45° išiel do výroby pravouhlý (bez šikmého rezu v pôdoryse) – overené proti MXF z archívu
  // (od 2024.3 šikmo; výnimka 25ZK012 N1/N7 – pravouhlo aj v 2024.3c, v súbore .pmr sa nenašiel rozlišujúci príznak, EndJointStyle rovnaký ako v 25ZK079, kde je koniec šikmý)
  const ver = parseFloat(String((pmr.meta || {}).ProgramVersionName || '').replace(/^(\d{4})\.(\d).*/, '$1.$2')) || 9999, oldSq = ver < 2024.3;
  const onEdge = C => E.some(([a, b]) => { if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1) return false; const d = norm(sub(b, a)); return C.every(P => Math.abs((P[0] - a[0]) * d[1] - (P[1] - a[1]) * d[0]) < 3); });
  return inst.map(I => {
    const keep = [(I.F.box[0] + I.F.box[2]) / 2, 0], cuts = []; if (I.lie) return {k: I.k, tm: I.L.tm, P0: I.P0, u: I.u, n: I.n, w2: I.w2, z: I.z, c: 1, s: 0, ply: I.ply, lie: I.lie, members: lieMembers(I, lieCuts(I, inst))};
    const sq = [0, 1].map(ix => oldSq && !!(I.L.corn && I.L.corn[ix]) && !onEdge(I.L.corn[ix]) && Math.abs(Math.abs(dot(norm(sub(I.L.corn[ix][1], I.L.corn[ix][0])), I.u)) - Math.SQRT1_2) > 0.02 && Math.abs(dot(norm(sub(I.L.corn[ix][1], I.L.corn[ix][0])), I.u)) > 0.05);
    [0, 1].forEach(ix => { if (sq[ix]) return;
      const C = I.L.corn && I.L.corn[ix];
      if (C) cuts.push(cutPlane(C[0], norm(sub(C[1], C[0])), I, keep));
      else { const EC = E.filter(([a, b]) => { if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1) return false; const d = norm(sub(b, a)), P = I.L.ends[ix]; return Math.abs((P[0] - a[0]) * d[1] - (P[1] - a[1]) * d[0]) < 3 && Math.abs(d[0] * I.u[1] - d[1] * I.u[0]) > 0.05; });
        // roh strechy s presahom (koniec pod úrovňou uloženia): Pamir reže koniec pravouhlo tam, kde líca narazia na odkvapy (bez hrotu) – overené proti MXF
        if (EC.length >= 2 && I.F.box[1] < -1) { const xs = []; EC.forEach(([a, b]) => { const d = norm(sub(b, a)); [-1, 1].forEach(sd => { const p = [I.P0[0] + sd * I.w2 * I.n[0], I.P0[1] + sd * I.w2 * I.n[1]], den = I.u[0] * d[1] - I.u[1] * d[0]; if (Math.abs(den) < 1e-9) return; xs.push(((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / den / I.c); }); });
          const xm = (I.F.box[0] + I.F.box[2]) / 2, side = xs.filter(x => (ix ? x > xm : x < xm)); if (side.length) { const xc = ix ? Math.max(...side.filter((x, i, A) => true)) : 0; const lim = ix ? Math.min(...side) : Math.max(...side); cuts.push(ix ? [1, 0, 0, lim] : [-1, 0, 0, -lim]); return; } }
        EC.forEach(([a, b]) => cuts.push(cutPlane(a, norm(sub(b, a)), I, keep))); } });
    const members = I.F.members.map(m => {
      const xs = m.poly.map(p => p[0]), xm = (Math.min(...xs) + Math.max(...xs)) / 2, M = [I.P0[0] + xm * I.c * I.u[0], I.P0[1] + xm * I.c * I.u[1]], extra = [];
      [Math.min(...xs), Math.max(...xs)].forEach((xe, j) => { if (sq[j]) return;
        const Q = [-1, 1].map(s => [I.P0[0] + xe * I.c * I.u[0] + s * I.w2 * I.n[0], I.P0[1] + xe * I.c * I.u[1] + s * I.w2 * I.n[1]]);
        inst.forEach(S => { if (S === I || S.lie || Math.abs(dot(S.u, I.u)) > 0.97 || inStrip(M, S, -1) || !Q.some(q => inStrip(q, S, 0.5))) return;      // rovnobežný rám vedľa (krokva priložená k námetku) nezrezáva
          const xb = dot(sub(Q[0], S.P0), S.u); if (xb < S.b0 + 250 || xb > S.b2 - 250) return;          // hostiteľ v mieste stretu končí (do 250 mm) – nezrezávať, koniec rieši hostiteľ (overené proti MXF)
          // hostiteľ musí prút v mieste stretu výškovo zasahovať (napr. obvodový trám vyššie, nadstavený väzník)
          const hv = vSpan(S.F.members, xb / S.c), gv = vSpan([m], xe); if (!hv || !gv || Math.min(hv[1] + S.z, gv[1] + I.z) - Math.max(hv[0] + S.z, gv[0] + I.z) < 1) return;
          const side = dot(sub(M, S.P0), S.n) > 0 ? 1 : -1, q0 = [S.P0[0] + S.n[0] * side * S.w2, S.P0[1] + S.n[1] * side * S.w2];
          extra.push(cutPlane(q0, S.u, I, [xm, 0])); }); });
      // presah krokvy: zvislý rez dlhší ako ~150 mm (d377: nie vodorovný prút – samostatný trám, napr. lepený nosník P1 140×320 v 25ZK044 pod úrovňou uloženia) Pamir skráti na 100 mm od hornej hrany a pod ním vodorovný podhľadový rez (overené proti MXF)
      if (!I.F.brace && !/vertik|svislic/i.test(m.kind || '') && !(m.c && Math.abs(m.c[3] - m.c[1]) < 1)) [I.F.box[0], I.F.box[2]].forEach(xb => { const tip = m.poly.filter(p => Math.abs(p[0] - xb) < 0.6); if (tip.length < 2) return;      // nie zvislice a stužujúce rámy (W2 26ZK145-A: zvislica pod úroveň uloženia by ostala 100 mm)
        const yt = Math.max(...tip.map(p => p[1])), yb = Math.min(...tip.map(p => p[1])); if (yb >= -0.5 || yt - yb <= 150.5) return; extra.push([0, -1, 0, -(yt - 100)]); });
      const ok = convex(m.poly), cc = ok ? cuts.concat(extra) : [];
      // viacnásobný väzník: každá vrstva (45 mm) samostatne – ako vo výrobe a v MXF
      // príložka (Scab, vrstva ±1): mimo hrúbky väzníka na prednej / zadnej strane, jedna hrúbka reziva
      if (m.ly) { const t = I.F.th || 45, z1 = m.ly > 0 ? I.w2 + (m.ly - 1) * t : -I.w2 + m.ly * t, z2 = z1 + t, pl = memberPlanes(m.poly, I.w2).slice(0, -2).concat([[0, 0, 1, z2], [0, 0, -1, -z1]]);
        return [{label: m.label, kind: m.kind, ply: 0, scab: m.ly, ...polyhedron(pl.concat(cc)), convex: ok, axis: m.c || null}]; }
      return Array.from({length: I.ply}, (_, p) => { const z1 = -I.w2 + p * I.t, z2 = z1 + I.t, pl = memberPlanes(m.poly, I.w2).slice(0, -2).concat([[0, 0, 1, z2], [0, 0, -1, -z1]]);
        return {label: m.label, kind: m.kind, ply: p, ...polyhedron(pl.concat(cc)), convex: ok, axis: m.c || null}; });
    }).flat();
    return {k: I.k, tm: I.L.tm, P0: I.P0, u: I.u, n: I.n, w2: I.w2, z: I.z, c: I.c, s: I.s, ply: I.ply, members};
  });
}
function lieMembers(I, cc = []) { return I.F.members.flatMap(m => Array.from({length: I.ply}, (_, p) => { const z1 = -I.w2 + p * I.t, z2 = z1 + I.t;
  return {label: m.label, kind: m.kind, ply: p, ...polyhedron(memberPlanes(m.poly, I.w2).slice(0, -2).concat([[0, 0, 1, z2], [0, 0, -1, -z1]], cc)), convex: convex(m.poly), axis: m.c || null}; })); }
// ležiace rámy na dvoch stranách hrebeňa (štítové rebríky): zrezanie zvislou rovinou cez hrebeň (priesečník rovín ich horných líc) – inak sa vo vrchole prekrývajú
function lieCuts(I, inst) {
  const W = v => toWorld(I, v), b = I.F.box, C = [b[0], b[2]].flatMap(x => [b[1], b[3]].flatMap(y => [-I.w2, I.w2].map(z => W([x, y, z])))), NI = I.lie.N, OI = W([b[0], b[1], I.w2]), dI = d3(NI, OI), out = [];
  if (!I.F.brace) inst.forEach(J => { if (J === I || !J.lie) return; const NJ = J.lie.N; if (d3(NI, NJ) > 0.98) return;
    const bj = J.F.box, CJ = [bj[0], bj[2]].flatMap(x => [bj[1], bj[3]].flatMap(y => [-J.w2, J.w2].map(z => toWorld(J, [x, y, z])))), dJ = d3(NJ, toWorld(J, [bj[0], bj[1], J.w2]));
    const d = cr(NI, NJ), dd = d3(d, d); if (dd < 1e-6 || Math.abs(d[2]) > 0.3 * Math.sqrt(dd)) return;      // hrebeň je (takmer) vodorovný
    const p = cr(d, NI).map((v, i) => 0), q = [0, 1, 2].map(i => (dI * cr(NJ, d)[i] + dJ * cr(d, NI)[i]) / dd);
    let a = norm3([d[1], -d[0], 0]), bb = d3(a, q); const side = P => d3(a, P) - bb, ci = C.reduce((t, P) => t + side(P), 0) / C.length; if (ci > 0) { a = a.map(v => -v); bb = -bb; }
    const far = C.filter(P => side(P) > 1).length, jfar = CJ.filter(P => side(P) > 1).length; if (!far || jfar < CJ.length / 2) return;      // rám presahuje cez hrebeň a druhý rám leží za ním
    const along = P => d3(P, d) / Math.sqrt(dd), ia = C.map(along), ja = CJ.map(along); if (Math.min(Math.max(...ia), Math.max(...ja)) - Math.max(Math.min(...ia), Math.min(...ja)) < 20) return;      // prekrývajú sa po dĺžke hrebeňa
    if (Math.min(...CJ.map(P => Math.abs(side(P)))) > 400) return;      // druhý rám musí byť pri hrebeni
    const X = I.lie.X, Y = I.lie.Y, N = I.lie.N, O = [I.P0[0], I.P0[1], I.z];
    out.push([d3(a, X), d3(a, Y), d3(a, N), bb - d3(a, O) + I.w2 * d3(a, N)]); });
  // dolný koniec pri odkvape: zvislý rez v línii koncov susedných väzníkov (rovnobežné stojace rámy) – ako v Pamire, strecha končí na odkvape
  { const X = I.lie.X, xh = norm3([X[0], X[1], 0]), up = X[2] >= 0 ? 1 : -1, low = up > 0 ? b[0] : b[2], Pl = W([low, (b[1] + b[3]) / 2, I.w2]), mid = W([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, I.w2]);
    let best = null; inst.forEach(S => { if (S.lie || S === I || Math.abs(S.u[0] * xh[0] + S.u[1] * xh[1]) < 0.995) return;
      [S.F.box[0], S.F.box[2]].forEach(x => { const T = toWorld(S, [x, 0, 0]), lat = Math.abs((T[0] - Pl[0]) * xh[1] - (T[1] - Pl[1]) * xh[0]), al = (T[0] - Pl[0]) * xh[0] + (T[1] - Pl[1]) * xh[1];
        if (lat > 3000 || Math.abs(al) > 1500) return; const ou = -al * up; if (!best || ou > best.ou + 1) best = {lat, T, S, x, ou}; }); });      // línia odkvapu = najďalej vysunuté konce väzníkov (štítový väzník býva kratší – 25ZK041 V4 o 32 mm)
    if (best) { const Y = I.lie.Y, N = I.lie.N, O = [I.P0[0], I.P0[1], I.z], loc = (a, bb) => [d3(a, X), d3(a, Y), d3(a, N), bb - d3(a, O) + I.w2 * d3(a, N)];
      let a = [xh[0], xh[1], 0], bb = d3(a, best.T); if (d3(a, mid) > bb) { a = a.map(v => -v); bb = -bb; } out.push(loc(a, bb));
      // odkvap ako susedný väzník: zvislý rez len na výšku konca väzníka, pod ním vodorovný podhľadový rez
      const zs = []; best.S.F.members.forEach(m => m.poly.forEach(p => { if (Math.abs(p[0] - best.x) < 1) zs.push(p[1]); }));      // výška zvislého rezu konca väzníka (2D obrys)
      if (zs.length >= 2) { const h = Math.max(...zs) - Math.min(...zs); if (h > 20 && h < 400) out.push(loc([0, 0, -1], -(Pl[2] - h))); } } }
  // d376: koniec rebríka pri okraji strechy (ek 'roof') je rezaný zvislo → ÚKOS podľa sklonu strechy (MXF / výrobný výkres 25ZK004 GL1: O1, O2 úkos 8°, „17“):
  // rovina cez horné líce v začiatku / konci rámu; spodný koniec rebríka obrys presahuje o hrúbka · tg sklonu, horný končí horným lícom v konci rámu.
  // Predĺžený koniec („orezať na stavbe“, GL2 / GL4 – presahuje inak) ostáva pravouhlý.
  if (!I.F.brace && I.L.ends && I.L.ends[0] && I.L.ends[1]) { const X = I.lie.X, Y = I.lie.Y, N = I.lie.N, ch = Math.hypot(X[0], X[1]); if (ch > 0.2 && Math.abs(X[2]) > 0.01) {
    const xh = [X[0] / ch, X[1] / ch, 0], tg = Math.abs(X[2]) / ch, th = 2 * I.w2, up = X[2] > 0 ? 1 : -1, ek = (I.L.ek || '').split('/'), O = [I.P0[0], I.P0[1], I.z];
    const x0 = dot(sub(I.L.ends[0], I.P0), I.u) / ch, x1 = x0 + Math.hypot(I.L.ends[1][0] - I.L.ends[0][0], I.L.ends[1][1] - I.L.ends[0][1]) / ch, ym = (b[1] + b[3]) / 2;
    // dôkaz zvislého rezu je len na dolnom konci (obrys presahuje začiatok rámu práve o hrúbka · tg sklonu); horný koniec sa reže zvislo len spolu s ním
    // (pri hornom konci obrys končí v konci rámu aj pri pravouhlom reze – archív 25WW16, 25ZK005 bez dôkazu ostáva pravouhlo)
    const E2 = [[0, x0, x0 - b[0], -1], [1, x1, b[2] - x1, 1]].map(([ix, xe, beyond, sg]) => ({ix, xe, sg, low: sg * up < 0, ok: ek[ix] === 'roof' && Math.abs(beyond - (sg * up < 0 ? th * tg : 0)) <= 1.5}));
    if (E2.some(e => e.low && e.ok)) E2.forEach(({xe, sg, ok}) => { if (!ok) return;
      const Pt = W([xe, ym, I.w2]), a = xh.map(v => v * sg), bb = d3(a, Pt);
      out.push([d3(a, X), d3(a, Y), d3(a, N), bb - d3(a, O) + I.w2 * d3(a, N)]); }); } }
  return out;
}
// bod v súradniciach väzníka → svet (mm, výška nad spodkom väzníkov)
// z = výška osadenia rámu (nadstavený väzník), c/s = sklon osi (šikmý rám)
export const toWorld = (S, v) => { if (S.mx) { const {o, ex, ey, ez} = S.mx; return [0, 1, 2].map(i => o[i] + v[0] * ex[i] + v[1] * ey[i] + v[2] * ez[i]); } if (S.lie) { const {X, Y, N} = S.lie, t = v[2] - S.w2; return [0, 1, 2].map(i => (i < 2 ? S.P0[i] : S.z) + v[0] * X[i] + v[1] * Y[i] + t * N[i]); }
  const c = S.c ?? 1, s = S.s || 0, a = v[0] * c - v[1] * s; return [S.P0[0] + a * S.u[0] + v[2] * S.n[0], S.P0[1] + a * S.u[1] + v[2] * S.n[1], (S.z || 0) + v[0] * s + v[1] * c]; };

// geometria raz na načítaný projekt (3D aj pôdorys)
const SOLC = new WeakMap();
export function solidsOf(pmr) { let r = SOLC.get(pmr); if (!r) { r = frameSolids(pmr); SOLC.set(pmr, r); } return r; }
// pôdorys rámu: obrys (konvexný obal) všetkých prútov; pri ležiacom ráme obrysy jednotlivých prútov
function hull(P) { P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
const PLC = new WeakMap();
export function planOf(S) { if (PLC.has(S)) return PLC.get(S); const r = planOf0(S); PLC.set(S, r); return r; }
function planOf0(S) { const mem = S.members.map(m => hull(m.V.map(v => toWorld(S, v).slice(0, 2)))).filter(h => h.length >= 3);
  return {out: hull(mem.flat()), mem: S.lie ? mem : null}; }
