// ================================================================== PODKLADY NAVZÁJOM – každý s každým (3. 12., používateľ: „poskladaj strechu ako lego zo všetkých podkladov, každý s každým porovnaj“)
// Zdroje: model (.pmr / MXF), výkres krovu (vkrov.js), výkaz materiálu (matxl.js), výrobný výkres, TrussList, MXF.
// Výstup: zoznam kontrol {co, ok, det, rows?} + oprava podľa výkresu (popis iného typu presne na mieste kusu).
import {toWorld} from '../apps/vazniky/geom3d.js';
import {baseMk} from './vyroba.js';
import {alignVk} from './vkrov.js';
import {typCheck} from './typy.js';
import {mxfVerts} from './mxf.js';

// pôdorysná os každého kusu modelu: koncové body po smere kusu, pri ležiacom / rebríku stred plochy a polovičná šírka
export function planLines(sol) {
  return (sol || []).map((S, k) => { const P = []; (S.members || []).forEach(m => (m.V || []).forEach(v => P.push(toWorld(S, v)))); if (!P.length) return null;
    let u = S.u ? [S.u[0], S.u[1]] : [1, 0]; const ul = Math.hypot(u[0], u[1]) || 1; u = [u[0] / ul, u[1] / ul];
    const n = [-u[1], u[0]], s = P.map(p => p[0] * u[0] + p[1] * u[1]), t = P.map(p => p[0] * n[0] + p[1] * n[1]);
    const s0 = Math.min(...s), s1 = Math.max(...s), t0 = Math.min(...t), t1 = Math.max(...t), wide = S.lie || /^GL/i.test(S.tm) ? (t1 - t0) / 2 : 0, tc = wide ? (t0 + t1) / 2 : t[s.indexOf(s0)];
    const pt = (a, b) => [u[0] * a + n[0] * b, u[1] * a + n[1] * b];
    return {k, tm: S.tm, ends: [pt(s0, tc), pt(s1, tc)], lie: !!S.lie, wide}; }).filter(Boolean);
}

export const mkN = m => String(m || '').toUpperCase();      // V1a = V1A (materiál píše veľkými)
const cntBy = (arr, f) => { const o = {}; arr.forEach(x => { const k = f(x); if (k) { const K = mkN(k.key || k); o[K] = (o[K] || 0) + (k.n || 1); } }); return o; };

// prierez a dĺžka reziva podľa poznámky výkresu krovu (G3 25ZK048: .pmr 45×145 v 2 kusoch, výkres 60×140 1 kus 5 700) → kópia .pmr s opraveným rámom
export function vkTimber(pmr, vk) {
  if (!vk || !vk.notes || !vk.notes.items.length) return {pmr, fix: []};
  const fix = [], frames = pmr.frames.map(F => { const it = vk.notes.items.find(x => x.mk === F.mark); if (!it || F.members.length > 3 || F.plates.length >= F.members.length && F.members.length > 1) return F;
    const th = F.th || 45, dep = Math.max(...F.members.map(m => m.depth)), len = F.members.reduce((a, m) => a + (m.len || 0), 0);
    if (F.members.length === 1 && [th, dep].sort().join() === [it.b, it.h].sort().join()) return F;
    // vodorovný kus: hrúbka = menší rozmer pri trámoch na šírku? – rozmer, ktorý je v .pmr „výška v rovine rámu“, ostáva výškou (G3 145 → 140, hrúbka 45 → 60)
    const H = Math.abs(dep - it.h) <= Math.abs(dep - it.b) ? it.h : it.b, B = H === it.h ? it.b : it.h;
    const xs = F.members.flatMap(m => m.poly.map(p => p[0])), ys = F.members.flatMap(m => m.poly.map(p => p[1])), x0 = Math.min(...xs), x1 = Math.max(...xs), yT = Math.max(...ys);
    const one = F.members.length > 1 && Math.abs(len - it.len) <= 20 && it.n === pmr.layout.frames.filter(L => L.tm === F.mark).length;
    const mem = one ? [{...F.members[0], poly: [[x0, yT - H], [x1, yT - H], [x1, yT], [x0, yT]], c: [x0, yT - H / 2, x1, yT - H / 2], depth: H, len: x1 - x0}] : F.members.map(m => ({...m, depth: H, poly: m.poly.map(p => [p[0], p[1] < yT - 1 ? yT - H : p[1]])}));
    fix.push({mk: F.mark, from: `${th}×${Math.round(dep)}${F.members.length > 1 ? ' (' + F.members.length + ' kusy)' : ''}`, to: `${B}×${H}${one ? ', 1 kus ' + it.len + ' mm' : ''}`});
    return {...F, th: B, members: mem, plates: one ? [] : F.plates, box: [Math.min(x0, F.box[0]), yT - H, Math.max(x1, F.box[2]), yT]}; });
  return fix.length ? {pmr: {...pmr, frames}, fix} : {pmr, fix};
}

export function zdroje(R, {vk, mat, plr}) {
  const checks = [], add = (co, ok, det, rows) => checks.push({co, ok, det, rows}), LN = planLines(R.sol);
  if (R.pmr.wallsMx) add('Steny a uloženie podľa výroby (MXF)', true, 'projekt .pmr je iný návrh (steny inde) – steny, pomúrnice a výška uloženia sú z MXF; roviny strechy a stuženie z návrhu sa nepoužili');
  if (R.vkFix && R.vkFix.length) add('Opravené podľa výkresu krovu', true, R.vkFix.map(f => `${f.mk}: ${f.from} → ${f.to}`).join(' · '));
  const modelCnt = cntBy(R.sol, S => S.tm);
  // ---- výkres krovu ↔ model: každý kus na svojom mieste
  let A = null, ren = [];
  if (vk) {
    A = alignVk(vk, LN);
    if (!A || !A.ok) add('Výkres krovu ↔ model – polohy', false, 'popisy výkresu sa nepodarilo priložiť na model' + (A ? ` (sedí ${A.match.length} z ${LN.length} kusov)` : ''));
    else {
      const per = {}; A.match.forEach(m => { (per[m.fi] = per[m.fi] || []).push(m.label); });
      const bx = LN.flatMap(l => l.ends), X0 = Math.min(...bx.map(p => p[0])) - 1500, X1 = Math.max(...bx.map(p => p[0])) + 1500, Y0 = Math.min(...bx.map(p => p[1])) - 1500, Y1 = Math.max(...bx.map(p => p[1])) + 1500;
      const inPlan = q => q[0] > X0 && q[0] < X1 && q[1] > Y0 && q[1] < Y1;
      const freeP = A.free.filter(o => inPlan(o.q) && !/^C\d/.test(o.label.mk)), noLab = LN.filter(l => !per[l.k]);
      // popis iného typu presne na osi kusu bez popisu → výkres hovorí iné označenie (25ZK046: na výkrese V2, v .pmr V3)
      freeP.forEach(o => { const u = (() => { const r = o.label.a * Math.PI / 180; return [Math.cos(r), Math.sin(r)]; })(); let best = null;
        noLab.forEach(l => { const [a, b] = l.ends, d0 = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d0) || 1, e = [d0[0] / L, d0[1] / L], w = [o.q[0] - a[0], o.q[1] - a[1]];
          const s = w[0] * e[0] + w[1] * e[1], d = Math.max(0, Math.abs(w[0] * e[1] - w[1] * e[0]) - l.wide);
          if (d < 450 && s > -2500 && s < L + 2500 && (l.lie || Math.abs(Math.abs(u[0] * e[0] + u[1] * e[1]) - 1) < 0.01) && (!best || d < best.d)) best = {l, d}; });
        if (best) { ren.push({k: best.l.k, from: best.l.tm, to: o.label.base, mk: o.label.mk}); noLab.splice(noLab.indexOf(best.l), 1); o.used = true; } });
      const mc = {}; A.match.forEach(m => { mc[mkN(m.label.base)] = (mc[mkN(m.label.base)] || 0) + 1; });
      const freeR = freeP.filter(o => !o.used && !((mc[mkN(o.label.base)] || 0) >= (modelCnt[mkN(o.label.base)] || 0) && modelCnt[mkN(o.label.base)]));      // popis v reze (E-E, C-C) kusu, ktorý už v pôdoryse sedí
      add('Výkres krovu ↔ model – polohy', !noLab.length && !freeR.length && !ren.length,
        `${A.match.length} popisov sedí na kuse rovnakého označenia (odchýlka do ${Math.max(0, ...A.match.map(m => m.d))} mm)` +
        (ren.length ? ` · iné označenie na výkrese: ${ren.map(r => r.from + ' → ' + r.mk).join(', ')}` : '') +
        (noLab.length ? ` · v modeli navyše (na výkrese nie sú): ${noLab.map(l => l.tm).join(', ')}` : '') +
        (freeR.length ? ` · na výkrese navyše (v modeli nie sú): ${freeR.map(o => o.label.mk).join(', ')}` : ''));
      R.vkVar = {}; A.match.forEach(m => { const S = R.sol[m.f.k]; if (S && m.label.mk !== S.tm) R.vkVar[m.f.k] = m.label.mk; });      // varianty .1 / .2 podľa výkresu
    }
  }
  // ---- počty každý s každým (po základnom označení)
  const src = {model: modelCnt}; if (!R.pmr.wallsMx) src.pmr = cntBy(R.pmr.layout.frames, f => f.tm);      // .pmr je iný návrh – rozmiestnenie z neho neplatí
  if (A && A.ok) { const v = {}; LN.forEach(l => { const m = A.match.find(x => x.fi === l.k), r = ren.find(x => x.k === l.k), mk = r ? r.to : m ? m.label.base : null; if (mk) v[mkN(mk)] = (v[mkN(mk)] || 0) + 1; }); src['výkres krovu'] = v; }
  if (mat && mat.trusses.length) src['materiál'] = cntBy(mat.trusses, t => ({key: t.base, n: t.n}));
  if (R.tl) { const o = {}; Object.entries(R.tl).forEach(([k, v]) => { if (v && v.count) o[baseMk(k)] = (o[baseMk(k)] || 0) + v.count; }); if (Object.keys(o).length) src.TrussList = o; }
  if (R.vyr && R.vyr.trusses) { const o = {}; Object.entries(R.vyr.trusses).forEach(([k, v]) => { if (v && v.count) o[baseMk(k)] = (o[baseMk(k)] || 0) + v.count; }); if (Object.keys(o).length) src['výrobný výkres'] = o; }
  if (R.mxf && R.mxf.inst) src.MXF = cntBy(R.mxf.inst, I => baseMk(I.name));
  // PLR píše viacvrstvový väzník ako samostatné kusy (25ZK046: „2 ks V5“ = jeden 2×V5) → vrstvy z hrúbky modelu
  const plyP = t => { const MXp = R.mxf && R.mxf.frames && Object.values(R.mxf.frames).find(f => mkN(baseMk(f.name)) === mkN(t.base)); if (MXp && MXp.ply > 1 && t.n % MXp.ply === 0) return MXp.ply; const F = R.pmr.frames.find(f => mkN(f.mark) === mkN(t.base)), k = F && t.th ? (F.th || 45) / t.th : 1; return k > 1.5 && Math.abs(k - Math.round(k)) < 0.05 && t.n % Math.round(k) === 0 ? Math.round(k) : 1; };
  if (plr && plr.length) src.PLR = cntBy(plr, t => ({key: t.base, n: t.n / plyP(t)}));
  Object.keys(src).forEach(k => { const o = {}; Object.entries(src[k]).forEach(([m, n]) => { o[mkN(m)] = (o[mkN(m)] || 0) + n; }); src[k] = o; });
  const prod = ['materiál', 'TrussList', 'výrobný výkres', 'MXF', 'PLR'];      // výroba robí len väzníky – kus, ktorý v nej vôbec nie je (krokva z reziva), sa neporovnáva
  const marks = [...new Set(Object.values(src).flatMap(o => Object.keys(o)))].sort((a, b) => a.localeCompare(b, 'sk', {numeric: true}));
  const rows = marks.map(mk => { const v = {}; Object.entries(src).forEach(([s, o]) => { v[s] = o[mk] != null ? o[mk] : (prod.includes(s) ? null : 0); });
    const vals = Object.values(v).filter(x => x != null); return {mk, v, ok: vals.every(x => x === vals[0])}; });
  const bad = rows.filter(r => !r.ok && !(r.v.model === r.v['výkres krovu'] && Object.entries(r.v).every(([s, x]) => s === 'pmr' || x == null || x === r.v.model)));
  add('Počty kusov – ' + Object.keys(src).join(' · '), !bad.length, bad.length ? bad.map(r => r.mk + ': ' + Object.entries(r.v).filter(([, x]) => x != null).map(([s, x]) => s + ' ' + x).join(', ')).join(' | ') : `${rows.length} typov, všade rovnako`, rows);
  // ---- varianty (.1 / .2) výkres ↔ materiál
  if (A && A.ok && mat && mat.trusses.some(t => /\./.test(t.mk))) {
    const vv = cntBy(A.match, m => m.label.mk), mm = cntBy(mat.trusses, t => ({key: t.mk.replace(/^\d+X/i, ''), n: t.n})), ks = [...new Set([...Object.keys(mm)].filter(k => /\./.test(k)))];
    const b2 = ks.filter(k => (vv[k] || 0) !== mm[k]); add('Varianty .1 / .2 – výkres krovu ↔ materiál', !b2.length, b2.length ? b2.map(k => `${k}: výkres ${vv[k] || 0}, materiál ${mm[k]}`).join(' | ') : `${ks.length} variantov sedí`); }
  // ---- tvar každého typu: PLR výkres (dĺžka, výška, sklon, hrúbka) ↔ model
  if (plr && plr.length) { const bad = [], okN = [], inf = []; const seen = new Set();
    plr.forEach(t => { const T = R.types.find(x => mkN(x.mark) === mkN(t.base)); if (!T || seen.has(t.mk)) return; seen.add(t.mk); const e = [];
      const top = (T.F.members || []).filter(m => /Horn/.test(m.kind || '')).map(m => { const [x1, y1, x2, y2] = m.c; return x2 !== x1 ? Math.atan(Math.abs((y2 - y1) / (x2 - x1))) * 180 / Math.PI : null; }).filter(v => v != null && v > 0.5);
      // dĺžka a výška: s MXF voči obrysu vyrobeného kusu (PLR = MXF: 25ZK046), ležiaci kus môže mať rozmery vymenené; bez MXF voči rámu .pmr (návrh ≠ výroba: 25ZK055)
      const MX = R.mxf && R.mxf.frames && (R.mxf.frames[t.mk] || R.mxf.frames[t.base] || Object.values(R.mxf.frames).find(fr => baseMk(fr.name) === t.base)); let bw = T.span, bh = T.height, src0 = 'model';
      if (MX) { const P = MX.members.flatMap(q => mxfVerts(q)); bw = Math.max(...P.map(p => p[0])) - Math.min(...P.map(p => p[0])); bh = Math.max(...P.map(p => p[1])) - Math.min(...P.map(p => p[1])); src0 = 'MXF'; }
      const dd = (a, b) => Math.abs(a - b) > 5, sw = t.len && t.h && !dd(bw, t.h) && !dd(bh, t.len);
      if (!sw && t.len && dd(bw, t.len)) (MX ? inf : e).push(`${t.mk} dĺžka PLR ${t.len} / ${src0} ${Math.round(bw)}`);
      if (!sw && t.h && dd(bh, t.h)) (MX ? inf : e).push(`${t.mk} výška PLR ${t.h} / ${src0} ${Math.round(bh)}`);
      if (t.deg != null && t.deg > 0 && top.length && !top.some(a => Math.abs(a - Math.abs(t.deg)) < 0.3)) e.push(`${t.mk} sklon PLR ${t.deg}° / model ${top.map(a => a.toFixed(1)).join('/')}°`);
      if (t.th && (T.F.th || 45) !== t.th * plyP(t) && !T.lie) e.push(`${t.mk} hrúbka PLR ${t.th} / model ${T.F.th || 45}`);
      (e.length ? bad : okN).push(e.length ? e.join(', ') : t.mk); });
    add('Tvary typov – PLR výkres ↔ model', !bad.length, (bad.length ? bad.join(' | ') : `${okN.length} variantov: sklon a hrúbka sedia`) + (inf.length ? ` · iná miera v PLR než obrys MXF (OVERIŤ, čo PLR meria): ${inf.join(', ')}` : '')); }
  // ---- sklony rovín: výkres ↔ model
  const TC = typCheck(R.pmr.frames, R.pmr.layout.frames), PS = TC.PS || [];
  if (vk && vk.pitches.length) { const miss = vk.pitches.filter(p => !R.pmr.frames.some(F => F.members.some(m => /Horn/.test(m.kind) && (() => { const [x1, y1, x2, y2] = m.c; return x2 !== x1 && Math.abs(Math.atan(Math.abs((y2 - y1) / (x2 - x1))) * 180 / Math.PI - p) < 0.6; })())));
    add('Sklony rovín – výkres krovu ↔ model', !miss.length, `výkres ${vk.pitches.join(', ').replace(/\./g, ',')}°` + (miss.length ? ` · v modeli chýba sklon ${miss.join(', ')}°` : '')); }
  // ---- prierezy a dĺžky z poznámok výkresu (stĺpy, trámy, prievlaky) ↔ model
  if (vk && vk.notes.items.length) vk.notes.items.forEach(it => { const F = R.pmr.frames.find(f => f.mark === it.mk), n = modelCnt[mkN(it.mk)] || 0;
    if (!F) { add(`${it.mk} – výkres krovu ↔ model`, false, `na výkrese ${it.n} ks ${it.b}×${it.h} dĺ. ${it.len} mm, v modeli nie je`); return; }
    const th = F.th || 45, dep = Math.round(Math.max(...F.members.map(m => m.depth))), mm = [th, dep].sort((a, b) => a - b), vv = [it.b, it.h].sort((a, b) => a - b), len = Math.round(F.members.reduce((s, m) => s + (m.len || 0), 0)), pcs = F.members.length;
    const e = []; if (mm[0] !== vv[0] || mm[1] !== vv[1]) e.push(`prierez ${it.b}×${it.h} ≠ model ${th}×${dep}`); if (Math.abs(len - it.len) > 10) e.push(`dĺžka ${it.len} ≠ model ${len}`); if (n !== it.n) e.push(`počet ${it.n} ≠ model ${n}`); if (pcs > 1 && Math.abs(len - it.len) <= 10) e.push(`v modeli ${pcs} kusy (${F.members.map(m => Math.round(m.len)).join(' + ')}), na výkrese 1 kus`);
    add(`${it.mk} – výkres krovu ↔ model`, !e.length, e.length ? e.join(' · ') : `${it.n} ks ${it.b}×${it.h}, ${it.len} mm`); });
  // ---- rezy výkresu: výška každého prečiarknutého prierezu reziva (voči vrchu pomúrnice = uloženie väzníkov) ↔ model
  if (vk && vk.sec && vk.sec.length) { const zOf = mk => { const L = R.sol.filter(S => S.tm === mk); return L.map(S => { const z = []; S.members.forEach(m => (m.V || []).forEach(v => z.push(toWorld(S, v)[2]))); return [Math.min(...z), Math.max(...z)]; }); };
    const prof = mk => { const F = R.pmr.frames.find(f => f.mark === mk); return F && F.members.length <= 3 && !F.brace && !(F.plates || []).length ? [F.th || 45, Math.round(Math.max(...F.members.map(m => m.depth)))].sort((a, b) => a - b).join('×') : null; };
    const res = []; vk.sec.filter(b => b.zb != null && b.near.length).forEach(b => { const key = [b.w, b.h].sort((x, y) => x - y).join('×'), mk = b.near.find(m => prof(m) === key); if (!mk) return;
      const Z = zOf(mk); if (!Z.length) return; const best = Z.sort((p, q) => Math.abs(p[0] - b.zb) + Math.abs(p[1] - b.zt) - Math.abs(q[0] - b.zb) - Math.abs(q[1] - b.zt))[0];
      const Fm = R.pmr.frames.find(f => f.mark === mk), sl = Fm && Fm.members[0] && Fm.members[0].c ? Math.abs((Fm.members[0].c[3] - Fm.members[0].c[1]) / ((Fm.members[0].c[2] - Fm.members[0].c[0]) || 1e-9)) : 0;      // šikmá krokva: rez je len jedno miesto prúta
      res.push({mk, key, ok: sl > 0.1 ? b.zb >= best[0] - 10 && b.zt <= best[1] + 10 : Math.abs(best[0] - b.zb) <= 10 && Math.abs(best[1] - b.zt) <= 10, d: `${mk} ${key}: rez ${b.zb}…${b.zt}, model ${Math.round(best[0])}…${Math.round(best[1])} mm`}); });
    if (res.length) add('Rezy výkresu – výška reziva ↔ model', res.every(r => r.ok), res.filter(r => !r.ok).map(r => r.d).join(' | ') || res.map(r => r.d).join(' · ')); }
  // ---- prierez krokiev: výkres ↔ model
  if (vk && vk.notes.krokvy.length) { const K = R.pmr.frames.filter(F => /^K\d/.test(F.mark) && F.members.length === 1), pr = [...new Set(K.map(F => (F.th || 45) + '/' + Math.round(F.members[0].depth)))], ok = pr.every(p => vk.notes.krokvy.some(q => q.join('/') === p));
    add('Prierez krokiev – výkres krovu ↔ model', ok, `výkres ${vk.notes.krokvy.map(q => q.join('/')).join(', ')} · model ${pr.join(', ') || '–'}`); }
  // ---- pomúrnica
  if (vk && (vk.notes.pom || vk.notes.pomPlan || vk.notes.pom2)) { const W = R.pmr.layout.walls || [], key = q => q.slice().sort((a, b) => b - a).join('/');
    const pp = [...new Set(W.map(w => key([w.pw || 145, w.ph || w.gap || 45])))], want = [...new Set([vk.notes.pom, vk.notes.pom2, vk.notes.pomPlan].filter(Boolean).map(key))];
    const miss = want.filter(p => !pp.includes(p)), extra = pp.filter(p => !want.includes(p));
    add('Pomúrnica – výkres krovu ↔ model', !miss.length && !extra.length, `výkres ${want.join(', ')} · model ${pp.join(', ')}` + (miss.length ? ` · v modeli chýba pomúrnica ${miss.join(', ')}` : '')); }
  // ---- plocha strechy: výkres ↔ materiál (model počíta vaznik.js roofArea → doplní sa tam)
  const ar = [vk && vk.notes.area ? ['výkres krovu', vk.notes.area] : null, mat && mat.area ? ['materiál', mat.area] : null].filter(Boolean);
  if (ar.length) R.zdrArea = ar;
  // ---- stuženie: výkres ↔ model (.pmr LayoutBrace) – kusy po skladových dĺžkach (výkres zaokrúhľuje nahor na 250 mm)
  if (vk && Object.keys(vk.notes.brace).length && R.pmr.layout.braces) {
    const B = R.pmr.layout.braces.map(q => ({l: Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]), flat: Math.abs(q.b[2] - q.a[2]) < 50})), up = l => Math.ceil((l - 0.5) / 250) * 250;   // Pamir: skladová dĺžka po 250 mm nahor (2 001,99 → 2 250; 2 250,08 → 2 250; 1 936 → 2 000)
    const grp = (flat, keys) => { const want = {}; keys.forEach(k => (vk.notes.brace[k] && vk.notes.brace[k].list || []).forEach(x => { want[x.len] = (want[x.len] || 0) + x.n; }));
      const W = Object.keys(want).map(Number), have = {}; B.filter(b => b.flat === flat).forEach(b => { const ex = W.find(w => w % 250 && Math.abs(w - b.l) <= 100), k = ex || up(b.l); have[k] = (have[k] || 0) + 1; }); return {want, have}; };   // dlhý kus na mieru (19 940) sa porovná presne
    const rep = [], det = [];
    [[true, ['PZDP', 'PZHP'], 'pozdĺžne'], [false, ['DZDiag', 'PZDiag'], 'diagonálne']].forEach(([fl, keys, nm]) => { if (!keys.some(k => vk.notes.brace[k] && vk.notes.brace[k].list && vk.notes.brace[k].list.length)) return;
      const {want, have} = grp(fl, keys), L = [...new Set([...Object.keys(want), ...Object.keys(have)].map(Number))].sort((a, b) => a - b);
      const d = L.filter(l => (want[l] || 0) !== (have[l] || 0)).map(l => `${l} mm: výkres ${want[l] || 0}, model ${have[l] || 0}`);
      const nw = Object.values(want).reduce((a, b) => a + b, 0), nh = Object.values(have).reduce((a, b) => a + b, 0); det.push(`${nm} ${nw} / ${nh} ks`); if (d.length) rep.push(nm + ': ' + d.join(', ')); });
    if (det.length) add('Stuženie – výkres krovu ↔ model', !rep.length, rep.length ? rep.join(' | ') : det.join(' · ') + ' (výkres / model), dĺžky sedia'); }
  return {checks, ren, A};
}
