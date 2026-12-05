// ================================================================== čítanie projektu MiTek Pamir (.pmr) a jeho exportu (.json)
// .pmr = ZIP (Open Packaging), dáta = zlib binárna serializácia objektov MiTek: 02 <int32 id> <varint typ> [meno typu]; id idú postupne
// overené na projekte 26ZK146 proti exportu JSON (počty väzníkov, platne, rezivo)
import {readResults} from './results.js';
const td = new TextDecoder('utf-8');
async function inflate(u8, fmt) { const ds = new DecompressionStream(fmt); const s = new Blob([u8]).stream().pipeThrough(ds); return new Uint8Array(await new Response(s).arrayBuffer()); }
export async function unzip(buf) {
  const u = new Uint8Array(buf), dv = new DataView(u.buffer, u.byteOffset, u.byteLength);
  let e = u.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('Súbor nie je ZIP / Pamir projekt.');
  const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const out = {};
  for (let i = 0; i < n; i++) {
    const meth = dv.getUint16(p + 10, true), csz = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
    const name = td.decode(u.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
    const lnl = dv.getUint16(lo + 26, true), lxl = dv.getUint16(lo + 28, true), data = u.subarray(lo + 30 + lnl + lxl, lo + 30 + lnl + lxl + csz);
    out[name] = meth === 0 ? data : await inflate(data, 'deflate-raw');
  }
  return out;
}
// .NET Guid (prvé 3 skupiny little-endian)
function guidAt(d, i) { const h = k => d[i + k].toString(16).padStart(2, '0'); return [h(3) + h(2) + h(1) + h(0), h(5) + h(4), h(7) + h(6), h(8) + h(9), [10, 11, 12, 13, 14, 15].map(h).join('')].join('-'); }
const isZ = u => u.length > 2 && u[0] === 0x78;
// objekty: 02 <int32 id> <varint typ> [len meno pri prvom výskyte]; id idú postupne 1, 2, 3…
export function walk(d) {
  const objs = [], types = {}, dv = new DataView(d.buffer, d.byteOffset, d.byteLength);
  let p = 0, k = 1;
  const find = (k, from) => { const b0 = k & 255, b1 = (k >> 8) & 255, b2 = (k >> 16) & 255, b3 = (k >>> 24) & 255; for (let i = from; i < d.length - 5; i++) if (d[i] === 2 && d[i + 1] === b0 && d[i + 2] === b1 && d[i + 3] === b2 && d[i + 4] === b3) return i; return -1; };
  while (true) {
    const q = find(k, p); if (q < 0) break;
    let h = q + 5, t = 0, sh = 0, b; do { b = d[h++]; t |= (b & 127) << sh; sh += 7; } while (b >= 128);
    if (!(t in types)) { const L = d[h], nm = td.decode(d.subarray(h + 1, h + 1 + L));        // meno typu len pri prvom výskyte; ak chýba (typ definovaný inde), meno nečítať
      if (L > 0 && /^[A-Za-z_][A-Za-z0-9_]*$/.test(nm)) { types[t] = nm; h += 1 + L; } else types[t] = '?' + t; }
    objs.push({id: k, pos: q, hend: h, type: types[t]}); p = h; k++;
  }
  objs.forEach((o, i) => { o.next = i + 1 < objs.length ? objs[i + 1].pos : d.length; });
  return {objs, dv};
}
const okD = v => Number.isFinite(v) && Math.abs(v) < 2e5;
const EXP = new Set([0x40, 0xc0, 0x3f, 0xbf, 0x41, 0xc1, 0, 0x3e, 0xbe, 0x3d, 0xbd]);
function dbls(dv, d, i, n) { const r = []; for (let k = 0; k < n; k++) { if (!EXP.has(d[i + 8 * k + 7])) return null; const v = dv.getFloat64(i + 8 * k, true); if (!okD(v)) return null; r.push(v); } return r; }
function str(d, i) { const L = d[i + 1]; return td.decode(d.subarray(i + 2, i + 2 + L)); }
// všetky odkazy 01 <id> na dané id v jednom prechode (len v tele objektu, nie náhodná zhoda v hlavičke): Map id → [pozície]
function refScan(d, dv, objs, ids, skip) {
  const R = new Map(); ids.forEach(id => R.set(id, [])); if (!ids.size) return R; let k = 0;
  for (let i = 0; i < d.length - 5; i++) { if (d[i] !== 1) continue; const id = dv.getInt32(i + 1, true); const L = R.get(id); if (!L) continue;
    while (k + 1 < objs.length && objs[k + 1].pos <= i) k++; const o = objs[k]; if (i < o.hend || (skip && skip.has(o.type))) continue; L.push(i); }
  return R;
}
const bisect = (a, x) => { let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] <= x) lo = m + 1; else hi = m; } return lo - 1; };

// prút z obrysu: os = smer najdlhšej hrany, výška prierezu = rozsah kolmo na os, dĺžka = rozsah po osi, c = os prúta
function polyMember(P, key) {
  let bi = 0, bl = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > bl) { bl = l; bi = i; } });
  const a = P[bi], b = P[(bi + 1) % P.length]; let u = [(b[0] - a[0]) / bl, (b[1] - a[1]) / bl]; if (u[0] < -1e-9 || (Math.abs(u[0]) < 1e-9 && u[1] < 0)) u = [-u[0], -u[1]];
  const n = [-u[1], u[0]], pu = P.map(p => p[0] * u[0] + p[1] * u[1]), pn = P.map(p => p[0] * n[0] + p[1] * n[1]);
  const u0 = Math.min(...pu), u1 = Math.max(...pu), n0 = Math.min(...pn), n1 = Math.max(...pn), nm = (n0 + n1) / 2, pt = (s, t) => [u[0] * s + n[0] * t, u[1] * s + n[1] * t];
  const c = [...pt(u0, nm), ...pt(u1, nm)];
  return {c, poly: P, key, depth: n1 - n0, len: u1 - u0, real: true};
}
function parseFrame(d) {
  const {objs, dv} = walk(d), pos = objs.map(o => o.pos);
  const m = /EntityName\x02([\s\S])/.exec(td.decode(d.subarray(0, 400)));
  let name = ''; { const i = d.indexOf(2, objs[1] ? objs[1].hend : 0); name = str(d, objs[1].hend).trim(); }
  // prúty: skutočný obrys prúta (ModelMember → Polygon2D) – so zrezaniami koncov a osadením päty na dolnom páse (ako výrobný výkres)
  const members = [];
  const pl2 = o => { const h = o.hend; if (d[h] !== 5) return null; const n = d[h + 1], r = []; if (h + 2 + 16 * n > d.length) return null; for (let k = 0; k < n; k++) { const x = dv.getFloat64(h + 2 + 16 * k, true), y = dv.getFloat64(h + 10 + 16 * k, true); if (!okD(x) || !okD(y)) return null; r.push([Math.abs(x) < 1e-6 ? 0 : x, Math.abs(y) < 1e-6 ? 0 : y]); } return r; };
  // vrstva prúta (MemberPart → MemberLayer int32): 0 = v rovine väzníka, −1 / +1 = príložka (Scab) na prednej / zadnej strane (overené proti MXF, 23123HU PN1 SS1)
  const oix = new Map(objs.map((o, i) => [o.id, i]));
  const layerOf = o => { if (d[o.hend] !== 1) return 0; const k = oix.get(dv.getInt32(o.hend + 1, true)); if (k == null || objs[k].type !== 'MemberPart') return 0; const q = objs[k + 1];
    if (!q || q.type !== 'MemberLayer' || q.next - q.hend < 4) return 0; const v = dv.getInt32(q.hend, true); return v >= -3 && v <= 3 ? v : 0; };
  objs.forEach((o, i) => { if (o.type !== 'ModelMember') return;
    for (let j = i + 1; j < i + 6 && j < objs.length; j++) { if (objs[j].type === 'ModelMember') break; if (objs[j].type !== 'Polygon2D') continue;
      const P = pl2(objs[j]); if (P && P.length >= 3) { const ly = layerOf(o), key = P.map(p => p.map(v => Math.round(v)).join(',')).sort().join('|') + (ly ? '@' + ly : ''); if (!members.some(m => m.key === key)) { const m = polyMember(P, key); if (ly) m.ly = ly; members.push(m); } } break; } });
  // starší formát (Pamir ≤ 2024.1) bez Polygon2D: obrys prúta = hrany časti prúta (MemberPart) + lomené čiary koncov (MemberEndpoint → Point2DList, 2–3 body; overené proti MXF)
  if (!members.length) {
    const dbz = (i, n) => { const r = []; for (let k = 0; k < n; k++) { const v = dv.getFloat64(i + 8 * k, true); if (!(Math.abs(v) < 1e-6 || EXP.has(d[i + 8 * k + 7])) || !okD(v)) return null; r.push(Math.abs(v) < 1e-6 ? 0 : v); } return r; };      // aj −0 a zvyšky ~1e-15
    const PL = o => { if (!o || o.type !== 'Point2DList' || d[o.hend] !== 5) return null; const n = d[o.hend + 1], r = []; for (let k = 0; k < n; k++) { const v = dbz(o.hend + 2 + 16 * k, 2); if (!v) return null; r.push(v); } return r.length >= 2 ? r : null; };
    const ME = new Map(), MP = new Map();
    objs.forEach((o, i) => {
      if (o.type === 'MemberEndpoint' && d[o.hend] === 1) { const id = dv.getInt32(o.hend + 1, true), ix = d[o.hend + 5]; if (ix > 1) return;
        for (let j = i + 1; j < i + 24 && j < objs.length; j++) { if (objs[j].type === 'MemberEndpoint' || objs[j].type === 'MemberPartCollection' || objs[j].type === 'Member') break; const P = PL(objs[j]); if (P) { (ME.get(id) || ME.set(id, []).get(id))[ix] = P; break; } } }
      if (o.type === 'MemberPartCollection' && d[o.hend] === 1) { const id = dv.getInt32(o.hend + 1, true), parts = [];
        for (let j = i + 1; j < i + 30 && j < objs.length; j++) { const t = objs[j].type; if (t === 'MemberPartCollection' || t === 'MemberEndpoint' || t === 'Member') break; if (t !== 'MemberPart') continue;
          const q = objs[j], S = []; for (let k = q.hend; k < q.next - 32 && S.length < 8; k++) if (d[k] === 3) { const v = dbz(k + 1, 4); if (v && v.some(x => Math.abs(x) > 0.5)) { if (!S.some(w => w.every((x, m) => Math.abs(x - v[m]) < 0.05))) S.push(v); k += 32; } }
          if (S.length >= 3) parts.push(S); }
        if (parts.length) MP.set(id, parts); } });
    const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];
    MP.forEach((parts, id) => { const E = ME.get(id) || [];
      parts.forEach(S => {
        // hrany: MemberPart = os, hrana 1, hrana 2 (os býva v starých súboroch aj chybná – rozhodujú hrany)
        const L = S.slice(1, 5), dir = l => { const x = l[2] - l[0], y = l[3] - l[1], n = Math.hypot(x, y) || 1; return [x / n, y / n]; }, u = dir(L[0]), nn = [-u[1], u[0]], off = l => l[0] * nn[0] + l[1] * nn[1];
        let e1 = null, e2 = null, best = -1; for (const a of L) for (const b of L) { const sep = off(b) - off(a); if (sep > best && Math.abs(dir(a)[0] * dir(b)[1] - dir(a)[1] * dir(b)[0]) < 1e-3 && Math.abs(dot2(dir(a), dir(b)) - 1) < 1e-3) { best = sep; e1 = a; e2 = b; } }
        if (!e1 || best < 5) return;
        const a1 = [e1[0], e1[1]], b1 = [e1[2], e1[3]], a2 = [e2[0], e2[1]], b2 = [e2[2], e2[3]];
        const chain = (A, B) => { for (const P of E) { if (!P) continue; const f = P[0], l = P[P.length - 1];
            if (near(f, A) < 0.6 && near(l, B) < 0.6) return P; if (near(l, A) < 0.6 && near(f, B) < 0.6) return P.slice().reverse(); } return [A, B]; };
        const poly = [...chain(a2, a1), ...chain(b1, b2)].filter((p, k, arr) => near(p, arr[(k + 1) % arr.length]) > 0.05);
        const key = poly.map(p => p.map(v => Math.round(v)).join(',')).sort().join('|');
        if (poly.length >= 3 && !members.some(m => m.key === key)) members.push(polyMember(poly, key)); }); });
  }
  // najstarší formát: MemberPart = os + 2 hrany (03 + 4 double)
  if (!members.length) objs.filter(o => o.type === 'MemberPart').forEach(o => {
    const S = [];
    for (let i = o.hend; i < o.next - 32 && S.length < 6; i++) if (d[i] === 3) { const v = dbls(dv, d, i + 1, 4); if (v && v.some(x => Math.abs(x) > 0.5)) { if (!S.some(q => q.every((x, k) => Math.abs(x - v[k]) < 0.05))) S.push(v); i += 32; } }
    let c, e1, e2;
    if (S.length >= 3) [c, e1, e2] = S;
    else if (S.length === 2) { [e1, e2] = S; c = e1.map((x, k) => (x + e2[k]) / 2); }       // len dve hrany
    else if (S.length === 1) { const q = S[0], L = Math.hypot(q[2] - q[0], q[3] - q[1]) || 1, n = [-(q[3] - q[1]) / L, (q[2] - q[0]) / L], h = 95, sg = n[1] < 0 ? -1 : 1;      // len jedna čiara (spodná hrana pásu) – výška prierezu 95 mm odhadom
      e1 = q; e2 = [q[0] + n[0] * h * sg, q[1] + n[1] * h * sg, q[2] + n[0] * h * sg, q[3] + n[1] * h * sg]; c = e1.map((x, k) => (x + e2[k]) / 2); }
    else return;
    const poly = [[e1[0], e1[1]], [e1[2], e1[3]], [e2[2], e2[3]], [e2[0], e2[1]]], L = Math.hypot(c[2] - c[0], c[3] - c[1]) || 1, n = [-(c[3] - c[1]) / L, (c[2] - c[0]) / L], pn = poly.map(p => p[0] * n[0] + p[1] * n[1]);
    const key = poly.map(p => p.map(v => Math.round(v)).join(',')).join('|');
    if (!members.some(m => m.key === key)) members.push({c, poly, key, depth: Math.max(...pn) - Math.min(...pn), est: S.length === 1});
  });
  // typy platní (NailplateConnector) a ich použitia v poradí súboru ↔ PlateCenterNode
  const NC = {}; objs.filter(o => o.type === 'NailplateConnector').forEach(o => { const w = dv.getFloat64(o.hend + 32, true), l = dv.getFloat64(o.hend + 40, true); NC[o.id] = {name: str(d, o.hend + 48), w, l, pos: o.pos, hend: o.hend, next: o.next, pg: guidAt(d, o.hend + 16)}; });
  const ev = [];
  { const RS = refScan(d, dv, objs, new Set(Object.keys(NC).map(Number))); Object.entries(NC).forEach(([id, c]) => { ev.push([c.pos, c]); RS.get(+id).forEach(i => ev.push([i, c])); }); }
  ev.sort((a, b) => a[0] - b[0]);
  // poloha platne: PlateCenterNode (poradie = poradie použití typu); prekrytie s prútom (prvý Polygon2D za WoodPlateOverlap) pre natočenie
  const pcn = [], pov = []; { let ov = [], take = false;
    objs.forEach(o => { const t = o.type;
      if (t === 'PlateAreaNode') { ov = []; take = false; } else if (t === 'WoodPlateOverlap') take = true;
      else if (t === 'Polygon2D' && take) { take = false; if (d[o.hend] === 5) { const n = d[o.hend + 1], P = []; for (let k = 0; k < n; k++) P.push([dv.getFloat64(o.hend + 2 + 16 * k, true), dv.getFloat64(o.hend + 10 + 16 * k, true)]); ov.push(P); } }
      else if (t === 'PlateCenterNode') { pcn.push([dv.getFloat64(o.hend + 5, true), dv.getFloat64(o.hend + 13, true)]); pov.push(ov); ov = []; } }); }
  // natočenie: v definícii typu (03 0x 03 03 x y uhol), inak z prekrytia (okraj platne = okraj prekrytia, platňa ho celé obsahuje) – overené proti MXF (187/187)
  const defAng = c => { const b = d.subarray(c.hend, c.next); for (let i = 140; i < b.length - 28; i++) if (b[i] === 3 && b[i + 1] >= 3 && b[i + 1] <= 6 && b[i + 2] === 3 && b[i + 3] === 3) { const a = new DataView(b.buffer, b.byteOffset + i + 20, 8).getFloat64(0, true); return okD(a) ? a : null; } return null; };
  const fitAng = (c, ov, w, l) => { const pts = ov.flat(); if (!pts.length) return 0; const cand = new Set();
    ov.forEach(P => P.forEach((a, i) => { const b = P[(i + 1) % P.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 3) cand.add(Math.round(((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI) % 180 + 180) % 180 * 1000) / 1000); }));
    let best = null; cand.forEach(th => [th, (th + 90) % 180].forEach(rot => { const r = rot * Math.PI / 180, u = [Math.cos(r), Math.sin(r)], v = [-u[1], u[0]]; let on = 0;
      for (const p of pts) { const s = (p[0] - c[0]) * u[0] + (p[1] - c[1]) * u[1], t = (p[0] - c[0]) * v[0] + (p[1] - c[1]) * v[1]; if (Math.abs(s) > l / 2 + 0.6 || Math.abs(t) > w / 2 + 0.6) return; if (Math.abs(Math.abs(s) - l / 2) < 0.6 || Math.abs(Math.abs(t) - w / 2) < 0.6) on++; }
      if (!best || on > best[1]) best = [rot, on]; })); return best ? best[0] : 0; };
  Object.values(NC).forEach(c => { c.ang = defAng(c); });
  const plates = ev.map(([pos, c], i) => { const at = pcn[i] || null, isDef = pos === c.pos; return {type: c.name, w: c.w, l: c.l, pg: c.pg, at, a: at ? (isDef && c.ang != null ? c.ang : fitAng(at, pov[i] || [], c.w, c.l)) : 0}; });
  const txt = td.decode(d);
  const pitch = (txt.match(/(\d{1,2},\d{1,2})°/) || [])[1] || '';
  const mat = (txt.match(/\x02\x05(GL\d\d[hc])/) || txt.match(/\x02\x03(C\d\d)/) || [])[1] || '';      // d377: lepené drevo GL24h (25ZK044 P1)
  const memNames = [...new Set((txt.match(/Řezivo \d+/g) || []))];
  const xs = members.flatMap(m => m.poly.map(p => p[0])), ys = members.flatMap(m => m.poly.map(p => p[1]));
  // druh prúta podľa geometrie: horný / dolný pás, svislica (koncová), diagonála; dĺžka = rozsah prúta po osi
  const hy0 = Math.min(Math.max(...ys), ...members.filter(m => { const d = Math.abs(m.c[2] - m.c[0]); return d > 1 && Math.abs(m.c[3] - m.c[1]) < 0.035 * d; }).map(m => Math.min(...m.poly.map(q => q[1]))));
  const bx = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], bot = members.filter(m => Math.abs(m.c[3] - m.c[1]) < 0.035 * Math.abs(m.c[2] - m.c[0]) && Math.min(m.c[1], m.c[3]) < hy0 + 200), bcx = bot.length ? [Math.min(...bot.flatMap(m => [m.c[0], m.c[2]])), Math.max(...bot.flatMap(m => [m.c[0], m.c[2]]))] : [bx[0], bx[2]], pr = +(pitch || '0').replace(',', '.');
  // d267: horný pás aj bez sklonu v projekte (V2/V3/V4 v 25ZK026 nemajú sklon v texte) – prút, ktorého hrana leží na hornej obálke všetkých prútov
  const UH = (() => { const P = members.filter(m => Math.abs(m.c[2] - m.c[0]) > 0.1 * Math.abs(m.c[3] - m.c[1])).flatMap(m => m.poly).slice().sort((p, q) => p[0] - q[0] || p[1] - q[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), up = [];
    P.slice().reverse().forEach(q => { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }); return up; })();
  const onUH = q => UH.some((A, i) => { if (i === UH.length - 1) return false; const B = UH[i + 1], d = [B[0] - A[0], B[1] - A[1]], l2 = d[0] * d[0] + d[1] * d[1] || 1e-9, k = Math.max(0, Math.min(1, ((q[0] - A[0]) * d[0] + (q[1] - A[1]) * d[1]) / l2)); return Math.hypot(q[0] - A[0] - d[0] * k, q[1] - A[1] - d[1] * k) < 3; });
  const topEdge = m => { const P = m.poly; for (let i = 0; i < P.length; i++) { const A = P[i], B = P[(i + 1) % P.length]; if (Math.hypot(B[0] - A[0], B[1] - A[1]) > 150 && onUH(A) && onUH(B)) return true; } return false; };
  // horný pás = prút, nad ktorým už nie je žiadny iný (okrem zvislíc) – funguje aj pre nekonvexný tvar (znížený pás, schod)
  const isV = m => Math.abs(m.c[2] - m.c[0]) < 0.1 * Math.abs(m.c[3] - m.c[1]);
  const yAt = (P, x) => { let hi = -Infinity; for (let i = 0; i < P.length; i++) { const A = P[i], B = P[(i + 1) % P.length]; if ((A[0] - x) * (B[0] - x) > 0 || A[0] === B[0]) continue; hi = Math.max(hi, A[1] + (B[1] - A[1]) * (x - A[0]) / (B[0] - A[0])); } return hi; };
  const openAbove = m => { const xs = m.poly.map(q => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs); let ok = 0, n = 0;
    for (let k = 1; k < 6; k++) { const x = x0 + (x1 - x0) * k / 6, y = yAt(m.poly, x); if (!isFinite(y)) continue; n++; if (!members.some(o => o !== m && !isV(o) && yAt(o.poly, x) > y + 5)) ok++; }
    return n && ok >= n * 0.6; };
  members.forEach(m => { const c = m.c, dx = c[2] - c[0], dy = c[3] - c[1], L = Math.hypot(dx, dy) || 1, u = [dx / L, dy / L];
    if (!m.real) { const pj = m.poly.map(p => p[0] * u[0] + p[1] * u[1]); m.len = Math.max(...pj) - Math.min(...pj); }
    const ang = Math.abs(Math.atan2(dy, dx) * 180 / Math.PI) % 180, a = Math.min(ang, 180 - ang), ym = Math.min(c[1], c[3]), yM = Math.max(c[1], c[3]);
    if (a > 85) m.kind = (Math.min(Math.abs(c[0] - bcx[0]), Math.abs(c[0] - bcx[1])) < 220) ? 'Koncová vertikála' : 'Svislica';
    else if (a < 2 && ym < hy0 + 200) m.kind = 'Dolný pás';      // najnižší vodorovný prút (presah horného pásu môže ísť nižšie)
    else if ((pr && Math.abs(a - pr) < 3) || (a < 2 && yM > bx[3] - 250) || (a < 75 && (topEdge(m) || openAbove(m)))) m.kind = 'Horný pás';
    else m.kind = 'Diagonála'; });
  { let o = 0, u = 0, w = 0; members.slice().sort((p, q) => Math.min(p.c[0], p.c[2]) - Math.min(q.c[0], q.c[2])).forEach(m => { m.label = m.kind === 'Horný pás' ? 'O' + (++o) : m.kind === 'Dolný pás' ? 'U' + (++u) : String(++w); }); }
  // hrúbka reziva rámu (RectangularMaterialProfile: výška, hrúbka) – najčastejšia
  const thc = {}, dpc = {}; objs.forEach(o => { if (o.type !== 'RectangularMaterialProfile') return; const v = []; for (let q = o.hend; q < o.next - 7 && v.length < 2; q++) { const x = dv.getFloat64(q, true); if (x >= 20 && x <= 400 && Number.isInteger(x * 2)) { v.push(x); q += 7; } } if (v.length === 2) { thc[v[1]] = (thc[v[1]] || 0) + 1; dpc[v[0]] = (dpc[v[0]] || 0) + 1; } });
  let th = +Object.keys(thc).sort((a, b) => thc[b] - thc[a])[0] || 45;
  // viacnásobný väzník navrhnutý ako celok (profily 2× 45 = 90): hrúbka vrstvy = najtenší profil, počet vrstiev = th / vrstva (MXF: 2xV1 ply = 2, 23123HU)
  const tmin = Math.min(...Object.keys(thc).map(Number)), plyK = tmin >= 20 && th > tmin + 5 ? th / tmin : 1, ply = Math.abs(plyK - Math.round(plyK)) < 0.02 ? Math.round(plyK) : 1;
  // prúty otočené naplocho (bežec 45×70, štítový rebrík 45×120): v rovine rámu majú len hrúbku 45, výška prierezu ide do hrúbky rámu (overené na 25ZK041: G1 70×45, GL1 120×45)
  const D = Object.keys(dpc).map(Number), turned = members.length && D.length && members.every(m => Math.abs(m.depth - th) < 1.5) && D.every(v => v > th + 5);
  if (turned) { const sd = +Object.keys(dpc).sort((a, b) => dpc[b] - dpc[a])[0]; members.forEach(m => { m.sd = sd; }); th = sd; }
  // nenavrhnutý rám (bez PlateCenterNode): platne bez polohy → na styky dvoch kusov toho istého pásu (nadpojenie, SoftSplice), natočené po páse
  if (plates.some(p => !p.at)) { const SP = [], ax = m => { const c = m.c, L = Math.hypot(c[2] - c[0], c[3] - c[1]) || 1; return {a: [c[0], c[1]], b: [c[2], c[3]], u: [(c[2] - c[0]) / L, (c[3] - c[1]) / L]}; };
    members.forEach((m, i) => members.forEach((q, j) => { if (j <= i || m.kind !== q.kind || !/pás/.test(m.kind || '')) return; const A = ax(m), B = ax(q); if (Math.abs(A.u[0] * B.u[1] - A.u[1] * B.u[0]) > 0.02) return;
      for (const p of [A.a, A.b]) for (const r of [B.a, B.b]) if (Math.hypot(p[0] - r[0], p[1] - r[1]) < 30) SP.push({at: [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2], a: ((Math.atan2(A.u[1], A.u[0]) * 180 / Math.PI) % 180 + 180) % 180}); }));
    SP.sort((p, q) => p.at[0] - q.at[0]); let k = 0; plates.forEach(p => { if (!p.at && k < SP.length) { p.at = SP[k].at; p.a = SP[k].a; p.guess = true; k++; } }); }
  // bežec (rám len z kusov pásu, napr. G1, G2 v 25ZK041): platňa na styku je v súbore Pamiru (v Pamire na obrázku vidno) – nechať tak (22. 10. 2026: pravidlo „bez plechu“ zatiaľ vypnuté)
  const runner = 0;
  // d377: REZ NA STAVBE (SiteCut): oblasť v rovine väzníka (FrameOwnership: 05 n, n × [x y]) – prút ide z výroby v celku, oblasť sa vyreže až na stavbe (montážne výkresy)
  const site = []; objs.forEach((o, i) => { if (o.type !== 'SiteCut') return; const own = objs.slice(i + 1, i + 12).find(q => q.type === 'FrameOwnership'); if (!own) return;
    for (let p = own.hend; p < own.next - 2; p++) { if (d[p] !== 5) continue; const n = d[p + 1]; if (n < 3 || n > 16 || p + 2 + 16 * n > own.next) continue; const P = [];
      for (let k = 0; k < n; k++) { const x = dv.getFloat64(p + 2 + 16 * k, true), y = dv.getFloat64(p + 10 + 16 * k, true); if (!okD(x) || !okD(y) || Math.abs(x) > 3e4 || Math.abs(y) > 3e4) { P.length = 0; break; } P.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]); }
      if (P.length === n) { site.push(P); break; } } });
  const brace = objs.some(o => o.type === 'BracingFrameWebPattern');      // stužidlo (zavetrovací väzník) ležiace v rovine strechy
  return {name, members, plates, runner, brace, site: site.length ? site : undefined, th, ply: ply > 1 && !turned ? ply : undefined, pitch: pitch.replace(',', '.'), mat, nMembers: memNames.length || members.length, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]};
}

// steny: z koncových hrán obdĺžnik (lichobežník pri zrezanom rohu); chýbajúci koniec = lúč z druhého konca po osi steny k najbližšej inej stene
function completeWalls(WS) {
  const quad = (a, b) => { const ma = [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2], mb = [(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2], ax = [mb[0] - ma[0], mb[1] - ma[1]], side = p => Math.sign((p[0] - ma[0]) * ax[1] - (p[1] - ma[1]) * ax[0]);
    const [b0, b1] = side(b[0]) === side(a[0]) ? [b[0], b[1]] : [b[1], b[0]]; return [a[0], a[1], b1, b0]; };
  const hit = (m, dir, polys) => { let best = Infinity; polys.forEach(P => P.forEach((p, i) => { const q = P[(i + 1) % P.length], ex = q[0] - p[0], ey = q[1] - p[1], den = dir[0] * ey - dir[1] * ex; if (Math.abs(den) < 1e-9) return;
    const t = ((p[0] - m[0]) * ey - (p[1] - m[1]) * ex) / den, u = ((p[0] - m[0]) * dir[1] - (p[1] - m[1]) * dir[0]) / den; if (t > 15 && u >= -1e-6 && u <= 1 + 1e-6 && t < best) best = t; })); return best; };
  const done = WS.filter(w => w.e[0] && w.e[1]).map(w => ({id: w.id, poly: quad(w.e[0], w.e[1])}));
  const all = done.flatMap(w => w.poly), cx = all.length ? all.reduce((t, p) => t + p[0], 0) / all.length : 0, cy = all.length ? all.reduce((t, p) => t + p[1], 0) / all.length : 0;
  for (let pass = 0; pass < 3; pass++) WS.forEach(w => { if (done.some(x => x.id === w.id)) return; const e = w.e[0] || w.e[1]; if (!e) return;
    const m = [(e[0][0] + e[1][0]) / 2, (e[0][1] + e[1][1]) / 2], L = Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]), n = [-(e[1][1] - e[0][1]) / L, (e[1][0] - e[0][0]) / L], P = done.map(x => x.poly);
    const tp = hit(m, n, P), tm = hit(m, [-n[0], -n[1]], P); let dir = null, t = Infinity;
    if (tp < Infinity && tm < Infinity) { const toC = (cx - m[0]) * n[0] + (cy - m[1]) * n[1]; [dir, t] = toC >= 0 ? [n, tp] : [[-n[0], -n[1]], tm]; }
    else if (tp < Infinity) [dir, t] = [n, tp]; else if (tm < Infinity) [dir, t] = [[-n[0], -n[1]], tm];
    if (!dir || t > 3e4) return;
    // známy koniec je šikmý spoj (napr. 45° roh) so stenou, ktorej hranu zdieľa → stena ide kolmo na tú stenu, koniec kolmo (25ZK041, stena medzi rohmi)
    { const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 3, nb = done.find(x => e.every(p => x.poly.some(q => near(p, q))));
      if (nb) { let bi = 0, bl = 0; nb.poly.forEach((p, i) => { const q = nb.poly[(i + 1) % nb.poly.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > bl) { bl = l; bi = i; } });
        const a = nb.poly[bi], b2 = nb.poly[(bi + 1) % nb.poly.length], dn = [(b2[0] - a[0]) / bl, (b2[1] - a[1]) / bl], cos = Math.abs(n[0] * dn[0] + n[1] * dn[1]);
        if (cos > 0.2 && cos < 0.98) { let d2 = [-dn[1], dn[0]]; if (d2[0] * dir[0] + d2[1] * dir[1] < 0) d2 = [-d2[0], -d2[1]];
          const t2 = hit(m, d2, P.filter(Q => Q !== nb.poly)); if (t2 < 3e4) { const sp = p => p[0] * d2[0] + p[1] * d2[1], sf = sp(m) + t2;
            const far = e.map(p => [p[0] + d2[0] * (sf - sp(p)), p[1] + d2[1] * (sf - sp(p))]); done.push({id: w.id, poly: [e[0], e[1], far[1], far[0]], est: true}); return; } } } }
    { // Pamir udáva stenu, na ktorej bok chýbajúci koniec dosadá → lúč k nej (nie k stredu stavby)
      const tid = (w.tg || []).find(x => x != null && x !== w.id), T = tid != null ? done.find(x => x.id === tid) : null;
      if (T) { const a = hit(m, n, [T.poly]), b2 = hit(m, [-n[0], -n[1]], [T.poly]); if (a < 3e4 || b2 < 3e4) [dir, t] = a <= b2 ? [n, a] : [[-n[0], -n[1]], b2]; } }
    const e2 = e.map(p => [p[0] + dir[0] * t, p[1] + dir[1] * t]); done.push({id: w.id, poly: quad(e, e2), est: true}); });
  return done.map(w => { const o = WS.find(x => x.id === w.id) || {}, r = {poly: w.poly, est: !!w.est, sup: !!o.sup, zb: o.zb, zt: o.zt}, pf = o.prof;
    if (pf) { const z0 = (o.zt || 0) + pf.base; if (!pf.P.length) r.zt = z0;
      else { // počiatok profilu = referenčný bod 1. konca, smer k 2. koncu (chýbajúci koniec: os steny po druhý okraj obdĺžnika)
        const R = o.r || [], P = w.poly, cen = [P.reduce((t, p) => t + p[0], 0) / P.length, P.reduce((t, p) => t + p[1], 0) / P.length];
        let A = R[0], B = R[1];
        if (!A || !B) { let bi = 0, bl = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > bl) { bl = l; bi = i; } }); const K = A || B || P[bi];   // bez oboch ref. bodov (26ZK138): začiatok najdlhšej hrany
          const ex = [(P[(bi + 1) % P.length][0] - P[bi][0]) / bl, (P[(bi + 1) % P.length][1] - P[bi][1]) / bl], pj = P.map(p => (p[0] - K[0]) * ex[0] + (p[1] - K[1]) * ex[1]), sg = Math.abs(Math.min(...pj)) > Math.abs(Math.max(...pj)) ? -1 : 1, far = sg < 0 ? Math.min(...pj) : Math.max(...pj);
          let F = [K[0] + ex[0] * far, K[1] + ex[1] * far];
          // koniec dosadá na bok steny T → referenčná čiara pokračuje po referenčnú čiaru T (napr. vonkajšie líce), tam je počiatok profilu (26ZK145-B W12)
          const dSeg = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], L2 = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L2)); return Math.hypot(p[0] - a[0] - vx * t, p[1] - a[1] - vy * t); };
          let ti = (o.tg || [])[A ? 1 : 0]; if (ti == null) { const H = done.find(x => x.id !== w.id && x.poly.some((p, i) => dSeg(F, p, x.poly[(i + 1) % x.poly.length]) < 5)); if (H) ti = H.id; }      // bez väzby v súbore (26ZK145-A): stena, o ktorú sa koniec opiera
          const T = ti != null ? WS.find(x => x.id === ti) : null;
          if (T && T.r && T.r[0] && T.r[1]) { const q = T.r[0], v = [T.r[1][0] - q[0], T.r[1][1] - q[1]], den = ex[0] * v[1] - ex[1] * v[0];
            if (Math.abs(den) > 1e-9) { const tt = ((q[0] - K[0]) * v[1] - (q[1] - K[1]) * v[0]) / den; if (Math.abs(tt - far) < 1000) F = [K[0] + ex[0] * tt, K[1] + ex[1] * tt]; } }
          if (A) B = F; else { A = F; B = K; } }
        const L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L > 1) { const u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]; r.tp = pf.P.map(([x, y]) => [A[0] + u[0] * x, A[1] + u[1] * x, z0 + y]); r.zt = Math.max(...r.tp.map(p => p[2])); void cen; } else r.zt = z0 + Math.max(...pf.P.map(p => p[1])); } }
    if (o.lay) { r.pl = o.lay.pw > 1 ? Math.round(o.lay.pw) : 0; r.ph = o.lay.ph; r.gap = o.lay.gap; }
    return r; });
}
const v2n = (b, a) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
function parseLayout(d) {
  const {objs, dv} = walk(d), byId = new Map(objs.map(o => [o.id, o]));
  const pts03 = (o, n) => { const r = []; for (let i = o.hend; i < o.next - 16; i++) if (d[i] === 3) { const v = dbls(dv, d, i + 1, 2); if (v && (Math.abs(v[0]) > 0.5 || Math.abs(v[1]) > 0.5)) { r.push(v); i += 16; if (r.length >= n) break; } } return r; };
  // hrany strechy (Ridge: hrebeň, nárožia, odkvapy)
  const edges = new Map();
  objs.filter(o => o.type === 'Ridge').forEach(o => { const P = pts03(o, 2); if (P.length === 2 && Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]) > 1) { const k = P.map(p => p.map(v => Math.round(v)).join(',')).sort().join('|'); edges.set(k, P); } });
  const EP = [...edges.values()].flat(), RB = EP.length ? [Math.min(...EP.map(p => p[0])), Math.min(...EP.map(p => p[1])), Math.max(...EP.map(p => p[0])), Math.max(...EP.map(p => p[1]))] : [-1e5, -1e5, 1e5, 1e5];
  const inRB = v => v[0] >= RB[0] - 20 && v[0] <= RB[2] + 20 && v[1] >= RB[1] - 20 && v[1] <= RB[3] + 20 && !(Math.abs(v[0]) < 5 && Math.abs(v[1]) < 20);
  // trusmark každého FrameProxy
  // TrussMark: 02 <predpona> 02 <prípona> int32 int32 <číslo> → predpona + číslo + prípona (V3a)
  const tmOf = o => { let h = o.hend; const L = d[h + 1], pre = td.decode(d.subarray(h + 2, h + 2 + L)); h += 2 + L;
    let suf = ''; if (d[h] === 2) { const L2 = d[h + 1]; suf = td.decode(d.subarray(h + 2, h + 2 + L2)); h += 2 + L2; } else h += 2;
    const dig = dv.getInt32(h, true), num = dv.getInt32(h + 4, true); return pre + (dig > 1 && dig < 6 ? String(num).padStart(dig, "0") : num) + suf; };      // počet číslic (V01)
  const fp = new Map();
  // spoj konca (EndJointStyle za FrameProxy, koniec 0 a 1): 1. bajt 02 = koniec zrezaný podľa pôdorysu (šikmo k odkvapu / boku), 00 = pravouhlý koniec (overené proti MXF)
  const ejs = new Map();
  objs.forEach((o, i) => { if (o.type !== 'FrameProxy') return; const E = [];
    for (let j = i + 1; j < i + 8 && j < objs.length; j++) { if (objs[j].type === 'EndJointStyle') E.push(d[objs[j].hend]); if (objs[j].type === 'TrussMark') { const tm = tmOf(objs[j]); fp.set(o.id, tm); if (E.length === 2) ejs.set(tm, E.map(b => b === 0)); break; } } });
  // konce rámov (overené proti MXF): LayoutFrameEndpoint 01 <rám> <ix> a väzba za ním
  //  • 28 B: 01 <rám> <ix> 01 <odkaz> 03 x y = bod priamo; za ním Point2DList = rohy (líca väzníka)
  //  • LayoutFrameRoofLink → SurfaceLinkData (…03 x y na konci) → Point2DList rohy
  //  • LayoutFrameSideLink → EntityNotifications 01 <ja> 04 00 00 [01 <hostiteľ> <strana> 03 x y] → Point2DList rohy; ak je hostiteľ zapísaný prvýkrát (vnorený LayoutFrame), bod sa dopočíta na boku hostiteľa
  //  • LayoutFrameEndLink → Point2DList rohy
  const LF = new Map(), EPs = objs.map((o, i) => [o, i]).filter(([o]) => o.type === 'LayoutFrameEndpoint' && d[o.hend] === 1);
  const body = o => d.subarray(o.hend, o.next), p03 = (b, i) => { const x = new DataView(b.buffer, b.byteOffset + i + 1, 16); const v = [x.getFloat64(0, true), x.getFloat64(8, true)]; return okD(v[0]) && okD(v[1]) ? v : null; };
  const p2l = o => { if (!o || o.type !== 'Point2DList') return null; const b = body(o); if (b[0] !== 5 || b[1] !== 2 || b.length < 34) return null; const a = p03(b, 1), c = p03(b, 17); return a && c ? [a, c] : null; };
  EPs.forEach(([o, i]) => {
    const own = dv.getInt32(o.hend + 1, true), ix = d[o.hend + 5], ow = byId.get(own); if (!ow || ow.type !== 'LayoutFrame' || ix > 1) return;
    const b = body(o), e = {kind: null, P: null, C: null, host: null};
    if (b.length >= 28 && b[6] === 1 && b[11] === 3) { e.kind = 'pt'; e.P = p03(b, 11); e.C = p2l(objs[i + 1]); }
    const n1 = objs[i + 1], t = n1 ? n1.type : '';
    if (t === 'LayoutFrameRoofLink') { e.kind = e.kind || 'roof';
      for (let k = i + 2; k < i + 5 && k < objs.length; k++) if (objs[k].type === 'SurfaceLinkData') { const sb = body(objs[k]); if (sb.length >= 17 && sb[sb.length - 17] === 3) e.P = e.P || p03(sb, sb.length - 17); e.C = e.C || p2l(objs[k + 1]); break; } }
    else if (t === 'LayoutFrameSideLink') { e.kind = e.kind || 'side'; const en = objs[i + 2];
      if (en && en.type === 'EntityNotifications') { const eb = body(en);
        if (eb.length >= 31 && eb[8] === 1 && eb[14] === 3) { e.host = dv.getInt32(en.hend + 9, true); e.side = eb[13]; e.P = e.P || p03(eb, 14); e.C = e.C || p2l(objs[i + 3]); }
        else if (objs[i + 3] && objs[i + 3].type === 'LayoutFrame') { e.host = objs[i + 3].id; e.inline = true; } } }
    else if (t === 'LayoutFrameEndLink') { e.kind = e.kind || 'end'; for (let k = i + 2; k < i + 5 && k < objs.length; k++) { if (objs[k].type === 'LayoutFrameEndpoint') break; if (objs[k].type === 'Point2DList') { e.C = e.C || p2l(objs[k]); break; } } }
    // bod v EntityNotifications za väzbou: 01 <ja> 04 00 00 03 x y (starší zápis) – ak ho nemáme
    if (!e.P && /Link$/.test(t)) { const en = objs[i + 2]; if (en && en.type === 'EntityNotifications') { const eb = body(en); if (eb.length >= 25 && eb[8] === 3) e.P = p03(eb, 8); } }
    if (e.C) e.P = [(e.C[0][0] + e.C[1][0]) / 2, (e.C[0][1] + e.C[1][1]) / 2];
    // posledná možnosť (neznámy zápis): Point2DList / bod 03 v rozsahu koncového bodu – označiť na kontrolu
    if (!e.P && !e.host) { const lim = (EPs.find(([q]) => q.pos > o.pos) || [{pos: o.pos + 3000}])[0].pos;
      for (let j = i + 1; j < i + 7 && j < objs.length && objs[j].pos < lim; j++) { const c = p2l(objs[j]); if (c && inRB([(c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2])) { e.C = c; e.P = [(c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2]; e.fb = true; break; } }
      if (!e.P) for (let q = o.hend; q < lim - 17; q++) if (d[q] === 3) { const v = dbls(dv, d, q + 1, 2); if (v && inRB(v)) { e.P = v; e.fb = true; break; } } }
    const f = LF.get(own) || {id: own, ends: [], e: [], rel: [], w: 45}; f.e[ix] = e; if (e.P) { f.ends[ix] = e.P; f.rel[ix] = !e.fb; if (e.fb) f.fb = true; } LF.set(own, f);
  });
  // trusmark: udalosti v poradí súboru – FrameProxy (nový / odkaz) patrí naposledy dokončenému rámu bez trusmarku (vnorené rámy = zásobník)
  const evs = [], posL = objs.map(o => o.pos), FPIN = new Set(['FrameEuroCodeProperties', 'WallPanelLayerDataCollection', 'CassetteProxy', 'FrameProxy', 'TrussMark']);
  EPs.forEach(([o]) => { const own = dv.getInt32(o.hend + 1, true); if (LF.has(own) && d[o.hend + 5] === 1) evs.push([o.pos, 'E', own]); });
  { const RS = refScan(d, dv, objs, new Set(fp.keys()), FPIN); fp.forEach((tm, id) => { evs.push([byId.get(id).pos, 'P', tm]); RS.get(id).forEach(i => evs.push([i, 'P', tm])); }); }      // odkazy vnútri zápisu značky (vlastnosti, kazeta) nie sú použitie rámom
  evs.sort((a, b) => a[0] - b[0]);
  // vlastník použitia typu: prvý CeilingLevel 01 <rám> za odkazom na FrameProxy (blok vlastností rámu môže byť zapísaný až za vnorenými rámami – zásobník by sa pomýlil)
  { const CL = objs.filter(o => o.type === 'CeilingLevel' && d[o.hend] === 1).map(o => [o.pos, dv.getInt32(o.hend + 1, true)]).filter(([, id]) => LF.has(id)), cp = CL.map(c => c[0]), PE = evs.filter(e => e[1] === 'P');
    PE.forEach((e, i) => { const j = bisect(cp, e[0]) + 1; if (j >= CL.length) return; const nextP = i + 1 < PE.length ? PE[i + 1][0] : Infinity; if (CL[j][0] > nextP) return; const f = LF.get(CL[j][1]); if (f && !f.tm) { f.tm = e[2]; e.used = true; } }); }
  const stack = [];
  evs.forEach(e => { const [, k, v] = e; if (k === 'E') { if (!LF.get(v).tm) stack.push(v); } else if (!e.used && stack.length) { const f = LF.get(stack.pop()); if (f && !f.tm) f.tm = v; } });
  // výška osadenia (nadstavené väzníky na iných, šikmé rámy): InsertionPoint 01 <rám> → BracingRafterOrigin 01 <id> z0 z1 (šikmý rám: výška na začiatku a na konci) → LockedOriginPoint 03 x y z (overené proti MXF)
  objs.forEach((o, i) => { if (o.type !== 'InsertionPoint' || d[o.hend] !== 1) return; const f = LF.get(dv.getInt32(o.hend + 1, true)); if (!f) return;
    for (let j = i + 1; j < i + 4 && j < objs.length; j++) { const q = objs[j], b = q.hend;
      if (q.type === 'BracingRafterOrigin' && q.next - b >= 21) { const z0 = dv.getFloat64(b + 5, true), z1 = dv.getFloat64(b + 13, true); if (okD(z0) && okD(z1)) { f.bro = [z0, z1]; if (Math.abs(z1 - z0) > 0.5) f.zr = [z0, z1]; } }
      if (q.type === 'LockedOriginPoint' && d[b] === 3) { const P = dbls(dv, d, b + 1, 3); if (P) f.lp = P; if (P && Math.abs(P[2]) > 0.05) f.zo = P;
        if (P && d[b + 25] === 3) { const A = dbls(dv, d, b + 26, 2), B = dbls(dv, d, b + 42, 2); if (A && B && Math.hypot(B[0] - A[0], B[1] - A[1]) > 50) f.lop = [A, B]; } break; } } });
  // LockedOriginPoint nesie oba konce rámu (stred začiatku a konca) – rozhoduje pri neúplnom alebo nezhodnom zápise koncových bodov; rohy nezhodného konca sa dopočítajú
  // hrúbka rámu z rohov konca (líca): viacnásobný väzník 2× 45 = 90 mm
  const wOf = f => { const u = v2n(f.ends[1], f.ends[0]); for (const e of f.e) if (e && e.C) { const w = Math.abs((e.C[1][0] - e.C[0][0]) * u[1] - (e.C[1][1] - e.C[0][1]) * u[0]); if (w > 39 && w < 400) return Math.round(w * 2) / 2; } return 0; };
  LF.forEach(f => { if (f.ends[0] && f.ends[1]) { const w = wOf(f); if (w) { f.w = w; f.wc = true; } } });
  LF.forEach(f => { if (!f.lop) return;
    const u = v2n(f.lop[1], f.lop[0]), n = [-u[1], u[0]], rel = (P, Q) => [(P[0] - Q[0]) * n[0] + (P[1] - Q[1]) * n[1], (P[0] - Q[0]) * u[0] + (P[1] - Q[1]) * u[1]];
    // spoľahlivé konce (väzba na strechu / bod / bok, nie odhad): ich odchýlka od LockedOriginPoint
    const st = [0, 1].filter(ix => f.e[ix] && f.e[ix].P && !f.e[ix].fb && /^(roof|pt|side)$/.test(f.e[ix].kind)).map(ix => rel(f.e[ix].P, f.lop[ix]));
    // vložený za líce / vrstvu: všetky spoľahlivé konce posunuté kolmo o rovnakú hodnotu (≤ polovica hrúbky) – stred = LockedOriginPoint + posun (aj pre konce zapísané po líci)
    const sh = st.length && st.every(([a, b]) => Math.abs(b) < 0.5 && Math.abs(a) < f.w / 2 + 0.5 && Math.abs(a - st[0][0]) < 0.5) ? st[0][0] : 0;
    const T = f.lop.map(Q => [Q[0] + n[0] * sh, Q[1] + n[1] * sh]);
    [0, 1].forEach(ix => { const P = f.ends[ix], Q = T[ix]; if (P && Math.hypot(P[0] - Q[0], P[1] - Q[1]) < 0.5) { if (f.e[ix]) f.e[ix].fb = false; return; }      // potvrdené zápisom polohy
      f.ends[ix] = Q; f.rel[ix] = true; if (f.e[ix]) { f.e[ix].C0 = f.e[ix].C; f.e[ix].C = null; f.e[ix].fb = false; } else f.e[ix] = {kind: 'lop'}; f.lopfix = true; }); if (f.e.every(e => !e || !e.fb)) f.fb = false; });
  const lname = id => { const o = byId.get(id); if (!o) return ''; const s = td.decode(d.subarray(o.hend, o.hend + 120)); const m = /R[áa]m P[ůu]dorysu \d+/.exec(s); return m ? m[0] : ''; };
  const frames = [...LF.values()].map(f => ({...f, name: lname(f.id), sq: ejs.get(f.tm)}));
  // steny (Wall2D): koncové hrany (WallEndpoint 01 <stena> <index> + Point2DList 2 body = vnútorné a vonkajšie líce); koniec napojený na inú stenu sa dopočíta po osi k najbližšej stene
  const WL = new Map();
  objs.forEach((o, i) => { if (o.type !== 'WallEndpoint' || d[o.hend] !== 1) return;
    const own = dv.getInt32(o.hend + 1, true), ix = d[o.hend + 5], ow = byId.get(own); if (!ow || ow.type !== 'Wall2D' || ix > 1) return;
    const w = WL.get(own) || {id: own, e: []}; WL.set(own, w);
    // výšky steny (overené na 25ZK041, 25WW19): @28 spodok steny voči ±0,000 = pomúrnica (štandard −3000), @36 vrch nad ±0,000 (0 = po pomúrnicu, komín napr. 5000)
    // starší zápis: 45 B koniec (@12 x, @20 y, @28 zb, @36 zt); novší: 6 B koniec + EntityNotifications za WallEndLink (rovnaké pole posunuté o 3: @9 x … @33 zt) – 26ZK145
    if (objs[i + 1] && objs[i + 1].type === 'WallSideLink') (w.sl = w.sl || [])[ix] = objs[i + 1].id;      // koniec napojený na bok inej steny
    const zr = q => { const x = dv.getFloat64(q, true), y = dv.getFloat64(q + 8, true), zb = dv.getFloat64(q + 16, true), zt = dv.getFloat64(q + 24, true); if (okD(x) && okD(y)) (w.r = w.r || [])[ix] = [x, y];
      if (okD(zb) && zb < 0 && zb > -20000) w.zb = w.zb == null ? zb : Math.min(w.zb, zb); if (okD(zt) && Math.abs(zt) < 30000) w.zt = w.zt == null ? zt : Math.max(w.zt, zt); };
    if (o.next - o.hend >= 44 && d[o.hend + 11] === 3) zr(o.hend + 12);
    else for (let j = i + 1; j < i + 4 && j < objs.length; j++) { const q = objs[j]; if (q.type === 'EntityNotifications' && q.next - q.hend >= 41 && d[q.hend + 8] === 3) { zr(q.hend + 9); break; } }
    // za koncom býva viac Point2DList (líca steny, pomúrnica, líca napojenej steny) – líca steny = najširší pár (overené na 25WW19)
    let best = 0; for (let j = i + 1; j < i + 12 && j < objs.length; j++) { const t = objs[j].type; if (t === 'WallEndpoint' || t === 'Wall2D' || t === 'WallDescription') break; if (t !== 'Point2DList') continue;
      const q = objs[j].hend; if (d[q] === 5 && d[q + 1] === 2) { const P = [dbls(dv, d, q + 2, 2), dbls(dv, d, q + 18, 2)]; const L = P[0] && P[1] ? Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]) : 0; if (L > 20 && L > best + 0.5) { best = L; w.e[ix] = P; } } } });
  // vrch steny (WallProfile / EmptyWallProfile pred WallPanelOpeningLabels steny): 05 n, n bodov (x po stene od 1. konca, Δz), 1 B, základ z
  // vrch = ±0 + zt + základ + Δz(x) = horná hrana pomúrnice / medzera 45 mm pod väzníkmi; štítová stena = lomená čiara (overené proti MXF 26ZK145-B)
  // vrstva steny (WallLayer): @0 hrúbka, @9 šírka pomúrnice (0 = bez), @17 jej výška, @33 medzera pod väzníkmi (stena bez pomúrnice 45)
  // profil aj vrstva patria stene, na ktorú odkazuje najbližší nasledujúci WallPanelOpeningLabels s odkazom na stenu
  // stena bez vlastného popisu odkazuje na zdieľaný WallDescription cez Appearance3D @26 (26ZK145-B)
  { let pf = null, ly = null, ds = null, dcur = null; const DL = new Map();
    objs.forEach(o => {
      if (o.type === 'WallDescription') { ds = dcur = o.id; return; }
      if (o.type === 'Appearance3D' || o.type === 'StandardTexture') { for (let k = o.hend; k < o.next - 4; k++) if (d[k] === 1) { const r = dv.getInt32(k + 1, true), t = byId.get(r); if (t && t.type === 'WallDescription') { if (dcur == null) ds = r; break; } } }
      if ((o.type === 'WallProfile' || o.type === 'EmptyWallProfile') && d[o.hend] === 5) { const n = d[o.hend + 1]; if (o.next - o.hend !== 11 + 16 * n) return;
        const P = []; for (let k = 0; k < n; k++) { const x = dv.getFloat64(o.hend + 2 + 16 * k, true), y = dv.getFloat64(o.hend + 10 + 16 * k, true); if (!okD(x) || !okD(y)) return; P.push([x, y]); }
        const base = dv.getFloat64(o.hend + 3 + 16 * n, true); if (okD(base)) pf = {P, base}; return; }
      if (o.type === 'WallLayer' && o.next - o.hend >= 41) { const f = k => dv.getFloat64(o.hend + k, true), pw = f(9), ph = f(17), gap = f(33); if ([pw, ph, gap].every(v => okD(v) && v >= 0 && v < 1000)) { const L1 = {pw, ph: pw > 1 ? ph : 0, gap}; if (dcur != null && !DL.has(dcur)) DL.set(dcur, L1); if (!ly || (pw > 1 && !(ly.pw > 1))) ly = L1; } return; }
      if (o.type !== 'WallPanelOpeningLabels') return;
      for (let k = 0; k < Math.min(12, o.next - o.hend - 4); k++) if (d[o.hend + k] === 1) { const w = WL.get(dv.getInt32(o.hend + k + 1, true)); if (w) { if (pf) w.prof = pf; const L2 = ly || (ds != null ? DL.get(ds) : null); if (L2) w.lay = L2; pf = ly = ds = dcur = null; break; } } }); }
  // bok steny X ↔ koniec steny Y: EntityNotifications za WallSideLink v bloku X: 01 <link> 04 00 00 01 <X @9> 02 01 <link konca Y @15> → koniec Y leží na X (26ZK145-B)
  { const SL = new Map(); objs.forEach((o, i) => { if (o.type !== 'EntityNotifications' || i < 1 || objs[i - 1].type !== 'WallSideLink' || o.next - o.hend < 19 || d[o.hend + 8] !== 1 || d[o.hend + 14] !== 1) return; const X = dv.getInt32(o.hend + 9, true), lk = dv.getInt32(o.hend + 15, true); if (WL.has(X)) SL.set(lk, X); });
    WL.forEach(w => { if (w.sl) w.tg = w.sl.map(l => l != null ? SL.get(l) : undefined); }); }
  // nosná stena (leží na nej väzník → pomúrnica) = odkazuje na ňu WallLoadTransferArrow; šírka pomúrnice z popisu steny „300_145“
  const sup = new Set(), wid = new Set(WL.keys());
  objs.forEach(o => { if (o.type !== 'WallLoadTransferArrow') return; for (let i = o.hend; i < o.next - 4; i++) if (d[i] === 1) { const r = dv.getInt32(i + 1, true); if (wid.has(r)) sup.add(r); } });
  let pw = 145; for (const o of objs) { if (o.type !== 'WallLayer' && o.type !== 'WallDescription' && o.type !== 'EntityName') continue; const m = /(\d{2,3})_(\d{2,3})/.exec(td.decode(d.subarray(o.hend, Math.min(o.next, o.hend + 80)))); if (m) { pw = +m[2]; break; } }
  const walls = completeWalls([...WL.values()].map(w => ({...w, sup: sup.has(w.id)}))).map(w => ({...w, pw}));
  // ostatné prvky (počty)
  const cnt = t => objs.filter(o => o.type === t).length;
  // stuženie (LayoutBrace): dva koncové body 3D (EntityNotifications za LinearExtrusionEndLink: 03 x y z), prierez z LinearExtrusionRectangularProfile (napr. 30×80)
  const braces = []; objs.forEach((o, i) => { if (o.type !== 'LayoutBrace') return; const E = []; let prof = null;
    for (let j = i + 1; j < i + 30 && j < objs.length; j++) { const q = objs[j]; if (q.type === 'LayoutBrace') break;
      if (q.type === 'EntityNotifications' && objs[j - 1].type === 'LinearExtrusionEndLink' && d[q.hend + 8] === 3) { const P = dbls(dv, d, q.hend + 9, 3); if (P) E.push(P); }
      if (q.type === 'LinearExtrusionRectangularProfile' && !prof && q.next - q.hend >= 49) { const w = dv.getFloat64(q.hend + 33, true), h = dv.getFloat64(q.hend + 41, true), r = dv.getFloat64(q.hend, true); if (w >= 5 && w <= 500 && h >= 5 && h <= 500) prof = [w, h, okD(r) && Math.abs(r) <= 360 ? r : 0]; } }      // @0 natočenie prierezu (°), @33 šírka, @41 výška
    if (E.length === 2 && Math.hypot(E[1][0] - E[0][0], E[1][1] - E[0][1], E[1][2] - E[0][2]) > 100) braces.push({a: E[0], b: E[1], w: prof ? prof[0] : 30, h: prof ? prof[1] : 80, r: prof ? prof[2] : 0}); });
  // d280: STREŠNÉ PLOCHY (výsledok Pamiru): Polygon2D za PolyArea2D = pôdorys jednej strešnej roviny (05 n, n × [x y]); rovina sa dopočíta z väzníkov
  const rfaces = []; objs.forEach((o, i) => { if (o.type !== 'Polygon2D' || i < 1 || objs[i - 1].type !== 'PolyArea2D' || d[o.hend] !== 5) return; const n = d[o.hend + 1]; if (n < 3 || o.next - o.hend < 2 + 16 * n) return;
    const P = []; for (let k = 0; k < n; k++) { const x = dv.getFloat64(o.hend + 2 + 16 * k, true), y = dv.getFloat64(o.hend + 10 + 16 * k, true); if (!okD(x) || !okD(y) || Math.abs(x) > 1e6 || Math.abs(y) > 1e6) return; P.push([x, y]); }
    const A = Math.abs(P.reduce((t, p, k) => { const q = P[(k + 1) % n]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; if (A > 2e5) rfaces.push(P); });
  return {edges: [...edges.values()], rb: RB, frames, walls, braces, rfaces, counts: {walls: cnt('Wall2D'), roofs: cnt('RoofSurfacePrimary'), wallPlates: cnt('WallPlate'), faceFix: cnt('FrameFaceFix'), topMount: cnt('FrameTopMount'), braces: cnt('LayoutBrace'), nailed: cnt('FrameNailed')}};
}

// ------------------------------------------------------------------ dopočet koncov a rohov (overené proti MXF: poloha, smer, rohy = 0 mm)
// • stred konca = stred rohov (líc väzníka); • chýbajúci koniec: smer z rozostupu rohov druhého konca (sin θ = hrúbka / rozostup, šikmý väzník),
//   z možných smerov ten, pri ktorom väzník dosadne na bok hostiteľa (SideLink) alebo na odkvap svojou dĺžkou; • rohy chýbajúcich koncov = líca ∩ bok hostiteľa / odkvap
const v2 = {sub: (a, b) => [a[0] - b[0], a[1] - b[1]], add: (a, b) => [a[0] + b[0], a[1] + b[1]], mul: (a, k) => [a[0] * k, a[1] * k], dot: (a, b) => a[0] * b[0] + a[1] * b[1], norm: a => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; }, rot: (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]};
function lineHit(p, dvec, a, b) { const e = v2.sub(b, a), den = dvec[0] * e[1] - dvec[1] * e[0]; if (Math.abs(den) < 1e-12) return null; return [((a[0] - p[0]) * e[1] - (a[1] - p[1]) * e[0]) / den, ((a[0] - p[0]) * dvec[1] - (a[1] - p[1]) * dvec[0]) / den]; }
function solveLayout(layout, frames) {
  const byMark = Object.fromEntries(frames.map(f => [f.mark, f])), byId = new Map(layout.frames.map(f => [f.id, f])), Wd = f => f.wc ? f.w : ((byMark[f.tm] && byMark[f.tm].th) || f.w || 45), E = layout.edges;
  const hostFace = (f, ix, from) => { const e = f.e && f.e[ix]; if (!e || !e.host) return null; const h = byId.get(e.host); if (!h || !h.ends[0] || !h.ends[1]) return null;
    const hu = v2.norm(v2.sub(h.ends[1], h.ends[0])), hn = [-hu[1], hu[0]], side = v2.dot(v2.sub(from, h.ends[0]), hn) < 0 ? -1 : 1; return [v2.add(h.ends[0], v2.mul(hn, side * Wd(h) / 2)), hu]; };
  for (let it = 0; it < 6; it++) layout.frames.forEach(f => { const F = byMark[f.tm]; if (!F) return;
    [0, 1].forEach(ix => { if (f.ends[ix]) return; const o = 1 - ix, c = f.e[o] && f.e[o].C; if (!f.ends[o] || !c) return;
      const cl = v2.norm(v2.sub(c[1], c[0])), sp = Math.hypot(c[1][0] - c[0][0], c[1][1] - c[0][1]), th = sp >= Wd(f) ? Math.asin(Math.min(1, Wd(f) / sp)) : Math.PI / 2;
      const hf = hostFace(f, ix, f.ends[o]); let best = null;
      for (const a of [th, -th, Math.PI - th, Math.PI + th]) { const v = v2.rot(cl, a); let L;
        if (hf) { const r = lineHit(f.ends[o], v, hf[0], v2.add(hf[0], hf[1])); if (!r || r[0] <= 0) continue; L = r[0]; }
        else if (f.e[ix] && f.e[ix].host) continue;
        else { const hs = E.map(([a2, b2]) => lineHit(f.ends[o], v, a2, b2)).filter(h => h && h[0] > 1 && h[1] >= -0.001 && h[1] <= 1.001).map(h => h[0]); if (!hs.length) continue; L = Math.min(...hs); }
        const sc = Math.min(Math.abs(L - F.box[2]), Math.abs(L - (F.box[2] - F.box[0]))); if (!best || sc < best[0]) best = [sc, v2.add(f.ends[o], v2.mul(v, L))]; }
      if (best && best[0] < 300) { f.ends[ix] = best[1]; f.solved = true; } }); });
  // ODHADNUTÝ KONIEC PODĽA DĹŽKY (25ZK055, používateľ 3. 12.: „nárožák odskočil“): koniec nájdený len poslednou možnosťou (fb – bod v okolí zápisu) môže patriť inému rohu.
  // Druhý koniec je spoľahlivý a dĺžka rámu v pôdoryse je známa (šírka typu) → z rohov odkvapov / stien a koncov iných rámov vyber bod, ktorý dĺžke sedí.
  { const pts = [], WP = new Set(); E.forEach(([a, b]) => pts.push(a, b)); (layout.walls || []).forEach(w => (w.poly || []).forEach(q => { pts.push(q); WP.add(q); })); layout.frames.forEach(g => [0, 1].forEach(k => { if (g.ends[k] && !(g.e[k] && g.e[k].fb)) pts.push(g.ends[k]); }));
    layout.frames.forEach(f => { const F = byMark[f.tm]; if (!F || !f.ends[0] || !f.ends[1] || f.lopfix) return; const L = F.box[2] - F.box[0]; if (!(L > 300)) return;
      [0, 1].forEach(ix => { const o = 1 - ix, e = f.e[ix]; if (!e || !e.fb || !f.ends[o] || (f.e[o] && f.e[o].fb)) return; const dl = P => Math.abs(Math.hypot(P[0] - f.ends[o][0], P[1] - f.ends[o][1]) - L);
        if (dl(f.ends[ix]) < 60) return; const busy = P => layout.frames.some(g => g !== f && g.tm === f.tm && [0, 1].some(k => g.ends[k] && Math.hypot(g.ends[k][0] - P[0], g.ends[k][1] - P[1]) < 30)); let best = null;      /* roh už obsadený rovnakým typom (iné nárožie) sa vynechá */ for (const P of pts) { const s = dl(P) + (WP.has(P) ? 0 : 8); if (dl(P) < 60 && !busy(P) && (!best || s < best[0])) best = [s, P]; }      /* roh steny má prednosť (rovnako ako ostatné nárožia) */
        if (best) { f.ends[ix] = [best[1][0], best[1][1]]; e.C0 = e.C; e.C = null; e.fb = false; f.lenfix = true; if (f.e.every(x => !x || !x.fb)) f.fb = false; } }); }); }
  // rohy chýbajúcich koncov
  layout.frames.forEach(f => { if (!f.ends[0] || !f.ends[1]) return; const u = v2.norm(v2.sub(f.ends[1], f.ends[0])), n = [-u[1], u[0]], w2 = Wd(f) / 2;
    f.corn = [0, 1].map(ix => { if (f.e[ix] && f.e[ix].C) return f.e[ix].C; let line = hostFace(f, ix, f.ends[1 - ix]);
      if (!line) { const cand = E.filter(([a2, b2]) => { const dd = v2.norm(v2.sub(b2, a2)); return Math.abs((f.ends[ix][0] - a2[0]) * dd[1] - (f.ends[ix][1] - a2[1]) * dd[0]) < 3 && Math.abs(dd[0] * u[1] - dd[1] * u[0]) > 0.05; });
        if (cand.length === 1) line = [cand[0][0], v2.norm(v2.sub(cand[0][1], cand[0][0]))];
        /* ROH STRECHY, keď iný kus TOHO ISTÉHO typu má rohy zo súboru (Pamir ho zarezal po jednom odkvape): rovnaký rez aj tu – inak bol koniec nárožáka orezaný len z jednej strany
           a uholník z druhej strany nemal na čo dosadnúť (25ZK055, používateľ 3. 12.: „jednu stranu máš orezanú, druhú prečo nie – logika je rovnaká“) */
        }
      if (!line) return null;      // roh strechy (viac odkvapov) – rieši sa rovinami odkvapov
      const hit = s => { const p = v2.add(f.ends[ix], v2.mul(n, s * w2)), r = lineHit(p, u, line[0], v2.add(line[0], line[1])); return r ? v2.add(p, v2.mul(u, r[0])) : null; };
      const c = [hit(1), hit(-1)]; return c[0] && c[1] ? c : null; }); });
  // ROH STRECHY bez rohov, keď iný kus TOHO ISTÉHO typu rohy má (25ZK055, používateľ 3. 12.: „jednu stranu máš orezanú, druhú prečo nie – logika je rovnaká“):
  // rovnaký rez – po vonkajšej hrane steny (odkvap v súbore chýba), súmerne okolo konca; inak bol koniec nárožáka orezaný len z jednej strany a uholník z druhej strany nemal na čo dosadnúť
  { const EW = []; (layout.walls || []).forEach(w => { const P = w.poly || []; P.forEach((q, k) => EW.push([q, P[(k + 1) % P.length]])); });
    layout.frames.forEach(f => { if (!f.corn || !f.ends[0] || !f.ends[1] || !layout.frames.some(g => g !== f && g.tm === f.tm && g.corn && g.corn.some(Boolean))) return; const u = v2.norm(v2.sub(f.ends[1], f.ends[0])), n = [-u[1], u[0]], w2 = Wd(f) / 2;
      f.corn = f.corn.map((cc, ix) => { if (cc) return cc; const cw = EW.filter(([a2, b2]) => { const dd = v2.norm(v2.sub(b2, a2)), Ls = Math.hypot(b2[0] - a2[0], b2[1] - a2[1]), t = v2.dot(v2.sub(f.ends[ix], a2), dd); return t > -3 && t < Ls + 3 && Math.abs((f.ends[ix][0] - a2[0]) * dd[1] - (f.ends[ix][1] - a2[1]) * dd[0]) < 3 && Math.abs(dd[0] * u[1] - dd[1] * u[0]) > 0.05; });      /* koniec musí ležať NA hrane steny (nie na jej predĺžení) */ if (!cw.length) return null;
        const line = [cw[0][0], v2.norm(v2.sub(cw[0][1], cw[0][0]))], hit = sg => { const p = v2.add(f.ends[ix], v2.mul(n, sg * w2)), r = lineHit(p, u, line[0], v2.add(line[0], line[1])); return r ? v2.add(p, v2.mul(u, r[0])) : null; }, c2 = [hit(1), hit(-1)]; return c2[0] && c2[1] ? c2 : null; }); }); }
  // neuložené / nevyriešené = odhad (označiť na kontrolu)
  layout.frames.forEach(f => { if (!f.ends[0] || !f.ends[1] || !f.tm || f.fb) f.est = true; });
}
export async function readPamir(buf, progress = () => {}) {
  const Z = await unzip(buf);
  const meta = {}; if (Z['metadata.dat']) td.decode(Z['metadata.dat']).replace(/^﻿/, '').split(/\r?\n/).forEach(l => { const m = /^(\w+)=(.*)$/.exec(l); if (m && !(m[1] in meta)) meta[m[1]] = m[2]; });
  const rels = Z['_rels/.rels'] ? td.decode(Z['_rels/.rels']) : '';
  // katalóg platní (Materials.xml): PlateGuid → rad platne (GNA20, M20, T150…)
  const plateSet = {}; if (Z['Materials.xml']) { const x = td.decode(Z['Materials.xml']); for (const m of x.matchAll(/PlateGuid="([0-9a-f-]+)"[^>]*?PlateName="([^"]+)"/g)) plateSet[m[1]] = m[2]; }
  const frames = []; const fk = Object.keys(Z).filter(k => /^frames\/[^/]+\/\d+\.dat$/.test(k));
  for (let i = 0; i < fk.length; i++) {
    progress(`Väzník ${i + 1} / ${fk.length}`);
    const k = fk[i], g = k.split('/')[1]; let u = Z[k]; if (isZ(u)) u = await inflate(u, 'deflate');
    const F = parseFrame(u); F.plates.forEach(p => { p.gauge = plateSet[p.pg] || ''; });
    // výsledky statiky (využitie prútov po úsekoch) – <n>.results.dat vedľa súboru rámu
    { let r = Z[k.replace(/\.dat$/, '.results.dat')]; try { if (r && isZ(r)) r = await inflate(r, 'deflate'); const R = readResults(r || null, u, F.members); F.res = R.calc ? {calc: true, m: R.members.map(q => q.csi == null ? null : {u: q.csi, seg: (q.segs || []).map(g => [g.c0, g.c1, g.csi])})} : {calc: false}; } catch (e) { F.res = {calc: false, why: 'Výsledky výpočtu sa nepodarilo prečítať.'}; } } const m = new RegExp('Frame_' + g + '_Trussmark_(.*?)_Version').exec(rels); F.mark = m ? m[1] : F.name; F.guid = g; frames.push(F);
  }
  // horný pás s nerovnobežnými hranami (zrezaný koniec) → prierez podľa ostatných horných pásov v projekte
  { const D = frames.flatMap(f => f.members.filter(m => m.kind === 'Horný pás' && m.depth >= 80).map(m => Math.round(m.depth))), mode = D.sort((a, b) => D.filter(x => x === b).length - D.filter(x => x === a).length)[0];
    if (mode) frames.forEach(f => f.members.forEach(m => { if (m.kind === 'Horný pás' && m.depth < 80 && !m.real) { m.depth = mode; m.est = true; } })); }
  progress('Pôdorys…');
  let u = Z['data.dat']; if (isZ(u)) u = await inflate(u, 'deflate');
  const layout = parseLayout(u);
  // značky v pôdoryse bez úvodných núl (V1 ↔ V01)
  { const nk = m => String(m || '').replace(/(\D|^)0+(\d)/g, '$1$2'), has = new Set(frames.map(f => f.mark)), by = new Map(frames.map(f => [nk(f.mark), f.mark]));
    layout.frames.forEach(f => { if (f.tm && !has.has(f.tm) && by.has(nk(f.tm))) f.tm = by.get(nk(f.tm)); }); }
  solveLayout(layout, frames);
  // kontrola značky podľa dĺžky: dĺžka rámu v pôdoryse vôbec nesedí s priradeným typom (odkaz na typ v súbore chýba / je inde) → označiť na kontrolu
  { const by = Object.fromEntries(frames.map(f => [f.mark, f]));
    layout.frames.forEach(f => { const F = by[f.tm]; if (!F || !f.ends[0] || !f.ends[1] || f.zr || F.members.length < 3) return; const w = F.box[2] - F.box[0], lay = Math.hypot(f.ends[1][0] - f.ends[0][0], f.ends[1][1] - f.ends[0][1]);
      if (lay > 1.5 * w || lay < 0.6 * w) { f.est = true; f.tmBad = true; } }); }
  if (globalThis.__pmrDebug) globalThis.__pmrDebug(layout);
  layout.frames = layout.frames.filter(f => f.ends[0] && f.ends[1]);
  return {meta, frames, layout};
}

// export z Pamiru (.json): tabuľky projektu
export function readPamirJson(txt) {
  const d = JSON.parse(String(txt).replace(/^\uFEFF/, '')), T = {}; (d.ProjectData || []).forEach(sec => Object.assign(T, sec));
  if (!T.FRAMES_TABLE) throw new Error('V JSON chýba tabuľka FRAMES_TABLE – je to export z Pamiru?');
  const g = (T.GeneralData || [{}])[0], pick = (rows, keys) => (rows || []).map(r => Object.fromEntries(keys.map(k => [k, r[k]])));
  return {general: Object.fromEntries(['PROJECT_NAME', 'SITE_LOCATION', 'FABRICATOR', 'DESIGNER', 'SOFTWARE_VERSION', 'DESIGN_CODE_LONG', 'PITCH', 'FRAME_SPACING', 'SNOW_LOAD', 'WIND_LOAD', 'ROOF_SURFACE_AREA', 'MATERIAL_TOTAL_TIMBER_VOLUME', 'SERVICE_CLASS', 'SAFETY_CLASS', 'CUSTOM_TEXT_1', 'DEAD_LOAD_ROOF', 'DEAD_LOAD_CEILING'].map(k => [k, g[k]])),
    frames: pick(T.FRAMES_TABLE, ['NAME', 'LABEL', 'TYPE', 'OVERALL_SPAN', 'OVERALL_HEIGHT', 'PITCH', 'CONNECTOR_POINTS']), timber: pick(T.TIMBER_TABLE, ['FRAME', 'QUANTITY', 'LABEL', 'TYPE', 'OVERALL_LENGTH', 'THICKNESS', 'DEPTH', 'GRADE']),
    connectors: pick(T.CONNECTORS_TABLE, ['FRAME', 'COUNT', 'COUNT_PER_PLY', 'DEPTH', 'LENGTH', 'GAUGE', 'MATERIAL_NAME']), bracing: pick(T.BRACING_TABLE, ['NAME', 'TYPE', 'LENGTH', 'STOCK_LENGTH', 'THICKNESS', 'DEPTH', 'GRADE']),
    walls: pick(T.WALLS_TABLE, ['NAME', 'TYPE', 'DESCRIPTION', 'LENGTH', 'WALLPLATE_THICKNESS', 'WALLPLATE_DEPTH', 'HEIGHT_BOTTOM']), surfaces: pick(T.SURFACES_TABLE, ['NAME', 'TYPE', 'PITCH', 'AREA']),
    metalwork: T.METALWORK_TABLE || [], fasteners: T.FASTENERS_TABLE || []};
}
// výsledok čítania .pmr → kompaktné dáta modulu (bez pomocných polí)
// výška osadenia rámu: z = výška začiatku (ends[0]) nad spodkom ostatných väzníkov, tl = sklon osi (rad, + stúpa k ends[1])
function zOf(f) { if (!f.zo || !f.ends[0] || !f.ends[1]) return {}; const L = Math.hypot(f.ends[1][0] - f.ends[0][0], f.ends[1][1] - f.ends[0][1]) || 1;
  const at1 = Math.hypot(f.zo[0] - f.ends[1][0], f.zo[1] - f.ends[1][1]) < Math.hypot(f.zo[0] - f.ends[0][0], f.zo[1] - f.ends[0][1]);
  let z = f.zo[2], tl = 0; if (f.zr && Math.abs(z - f.zr[0]) > 1 && Math.abs(z - f.zr[1]) > 1) z = f.zr[0];      // výška v LockedOriginPoint nesedí s BracingRafterOrigin (ani jeden koniec) → platí BracingRafterOrigin (overené proti MXF, 24ZK026)
  if (f.zr) { const k = (f.zr[1] - f.zr[0]) / L * (at1 ? -1 : 1); tl = Math.atan(k); if (at1) z = f.zo[2] - k * L; }
  return {z: Math.round(z * 1000) / 1000, tl: tl ? Math.round(tl * 1e6) / 1e6 : undefined, zb: !f.zr && f.bro && Math.abs(f.bro[0]) > 0.5 ? Math.round(f.bro[0] * 1000) / 1000 : undefined}; }      // zb: výška ležiaceho (vodorovného) stužidla
export function compactPamir(R) {
  const r1 = v => Math.round(v * 10) / 10, r3 = v => Math.round(v * 1000) / 1000;
  return {meta: Object.fromEntries(['JobNo', 'TextValue0', 'TextValue1', 'Fabricator', 'Users', 'DesignCode', 'ProgramVersionName', 'LastSavedUTC', 'defaultTreatment'].map(k => [k, R.meta[k] || ''])),
    v: 12,      // 12 = počiatok rámu z LockedOriginPoint, príložky (Scab), viacnásobné typy, pravouhlé konce podľa verzie (0.71); 11 = výsledky statiky (0.57); 10 = stuženie (0.55); 9 = druh koncov (0.51); 8 = vodorovné stužidlá (0.50); 7 = typy pri vnorených rámoch, značky V01 (0.49); 6 = hrúbka v pôdoryse, kontrola typu (0.48); 5 = steny (líca), hrúbka reziva (0.47); 2 = skutočné obrysy prútov (0.45), 3 = presné konce, rohy, platne, steny, 4 = výška osadenia, ležiace rámy, vrstvy, presahy (0.46)
    frames: R.frames.map(f => ({mark: f.mark, name: f.name, pitch: f.pitch, mat: f.mat, brace: f.brace || undefined, th: f.th && f.th !== 45 ? f.th : undefined, ply: f.ply || undefined, box: f.box.map(r1), nd: f.members.some(m => m.real) ? undefined : true, members: f.members.map(m => ({poly: m.poly.map(p => p.map(r1)), c: m.c.map(r1), depth: r1(m.depth), sd: m.sd || undefined, ly: m.ly || undefined, len: Math.round(m.len), kind: m.kind, label: m.label, est: m.est || undefined})), plates: f.plates.map(p => ({type: p.type, w: r1(p.w), l: r1(p.l), gauge: p.gauge || '', at: p.at && p.at.map(r3), a: Math.round((p.a || 0) * 1000) / 1000})), runner: f.runner || undefined, site: f.site || undefined, res: f.res ? (f.res.calc ? {calc: true, m: f.res.m.map(q => q && {u: Math.round(q.u * 1e4) / 1e4, seg: q.seg.map(g => [r1(g[0]), r1(g[1]), Math.round(g[2] * 1e4) / 1e4])})} : f.res) : undefined})),
    layout: {rfaces: (R.layout.rfaces || []).map(P => P.map(p => p.map(r1))), braces: (R.layout.braces || []).map(q => ({a: q.a.map(r1), b: q.b.map(r1), w: q.w, h: q.h, r: q.r || undefined})), edges: R.layout.edges.map(e => e.map(p => p.map(r1))), walls: (R.layout.walls || []).map(w => ({poly: w.poly.map(p => p.map(r1)), est: w.est || undefined, sup: w.sup || undefined, pw: w.pw || 145, zb: w.zb != null ? r1(w.zb) : undefined, zt: w.zt ? r1(w.zt) : undefined, tp: w.tp ? w.tp.map(p => p.map(r1)) : undefined, pl: w.pl != null ? w.pl : undefined, ph: w.ph ? r1(w.ph) : undefined, gap: w.gap ? r1(w.gap) : undefined})), rb: R.layout.rb, counts: R.layout.counts, frames: R.layout.frames.map(f => ({name: f.name, tm: f.tm, w: f.wc ? r1(f.w) : undefined, lp: f.lp ? f.lp.map(r3) : undefined, ends: f.ends.map(p => p.map(r3)), corn: (f.corn || []).map(c => c ? c.map(p => p.map(r3)) : null), est: f.est || undefined, tb: f.tmBad || undefined, sq: f.sq && f.sq.some(Boolean) ? f.sq : undefined, ek: (f.e || []).map(e => e ? e.kind : null).join('/') || undefined, ...zOf(f)}))}};
}

// ------------------------------------------------------------------ viac etáp jedného projektu (napr. 26ZK145-A + 26ZK145-B) → jedna strecha
// Pamir ukladá etapy v spoločnom súradnicovom systéme budovy → spájajú sa bez posunu. Rovnaké označenia typov (V1, K1…) sú
// v každej etape iný väzník → označenie dostane predponu etapy (A·V1, B·V1).
// mnohouholník orezaný polrovinami (Sutherland–Hodgman); nič / príliš malé → null
function clipPoly(P, H) { if (!H) return P; let Q = P.slice();
  for (const [a, b, c] of H) { const f = p => a * p[0] + b * p[1] + c, R = []; for (let k = 0; k < Q.length; k++) { const p = Q[k], q = Q[(k + 1) % Q.length], fp = f(p), fq = f(q);
      if (fp >= 0) R.push(p); if ((fp >= 0) !== (fq >= 0)) { const t = fp / (fp - fq); R.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } Q = R; if (Q.length < 3) return null; }
  let A = 0; Q.forEach((p, k) => { const q = Q[(k + 1) % Q.length]; A += p[0] * q[1] - q[0] * p[1]; }); return Math.abs(A) / 2 > 2000 ? Q.map(p => p.map(v => Math.round(v * 10) / 10)) : null; }
export function mergePamir(list) {
  if (list.length === 1) return list[0];
  const tag = (p, i) => { const m = /[-_ ]([A-Z0-9]{1,3})$/i.exec((p.meta && p.meta.JobNo) || ''); return m ? m[1].toUpperCase() : String.fromCharCode(65 + i); };
  const tags = list.map(tag), mk = (t, m) => t + '·' + m;
  // steny: každý .pmr obsahuje steny celej budovy (aj inej etapy, s inou výškou) → každá etapa dá len steny vo svojej časti
  // časť etapy = obrys jej väzníkov + 0,8 m; kde sa časti dvoch etáp prekrývajú, hranica ide stredom medzi ich väzníkmi
  const BX = list.map(p => { const P = p.layout.frames.flatMap(L => L.ends || []).filter(Boolean); return P.length ? [Math.min(...P.map(q => q[0])), Math.min(...P.map(q => q[1])), Math.max(...P.map(q => q[0])), Math.max(...P.map(q => q[1]))] : null; });
  const REG = BX.map((b, i) => { if (!b) return null; const H = [[1, 0, -(b[0] - 800)], [-1, 0, b[2] + 800], [0, 1, -(b[1] - 800)], [0, -1, b[3] + 800]];      // a·x + b·y + c ≥ 0
    BX.forEach((o, j) => { if (j === i || !o) return; const ox = Math.min(b[2], o[2]) - Math.max(b[0], o[0]), oy = Math.min(b[3], o[3]) - Math.max(b[1], o[1]); if (ox < -1600 || oy < -1600) return;
      const ci = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], cj = [(o[0] + o[2]) / 2, (o[1] + o[3]) / 2];
      if (Math.abs(ci[0] - cj[0]) / Math.max(1, b[2] - b[0] + o[2] - o[0]) >= Math.abs(ci[1] - cj[1]) / Math.max(1, b[3] - b[1] + o[3] - o[1])) { const m = ci[0] < cj[0] ? (b[2] + o[0]) / 2 : (o[2] + b[0]) / 2; H.push(ci[0] < cj[0] ? [-1, 0, m] : [1, 0, -m]); }
      else { const m = ci[1] < cj[1] ? (b[3] + o[1]) / 2 : (o[3] + b[1]) / 2; H.push(ci[1] < cj[1] ? [0, -1, m] : [0, 1, -m]); } });
    return H; });
  const out = {meta: Object.assign({}, list[0].meta, {JobNo: list.map(p => p.meta.JobNo).join(' + '), etapy: list.map((p, i) => ({tag: tags[i], job: p.meta.JobNo, saved: p.meta.LastSavedUTC}))}),
    v: Math.min(...list.map(p => p.v || 0)), frames: [], layout: {braces: [], edges: [], walls: [], rb: null, counts: {}, frames: []}};
  list.forEach((p, i) => {
    const t = tags[i];
    p.frames.forEach(f => out.frames.push(Object.assign({}, f, {mark: mk(t, f.mark), etapa: t})));
    p.layout.frames.forEach(L => out.layout.frames.push(Object.assign({}, L, {tm: mk(t, L.tm), etapa: t})));
    ['braces', 'edges'].forEach(k => (p.layout[k] || []).forEach(x => out.layout[k].push(x)));
    (p.layout.walls || []).forEach(w => { const P = clipPoly(w.poly, REG[i]); if (P) out.layout.walls.push(Object.assign({}, w, {poly: P, etapa: t})); });
    Object.entries(p.layout.counts || {}).forEach(([k, n]) => { out.layout.counts[k] = (out.layout.counts[k] || 0) + n; });
    const r = p.layout.rb; if (r) out.layout.rb = out.layout.rb ? [Math.min(out.layout.rb[0], r[0]), Math.min(out.layout.rb[1], r[1]), Math.max(out.layout.rb[2], r[2]), Math.max(out.layout.rb[3], r[3])] : r.slice();
  });
  return out;
}
