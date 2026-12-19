// ================================================================== IFC z Pamiru (11. 12. používateľ: „primárne nech pracuje s .ifc, .dxf a .json“)
// Vlastné čítanie súboru IFC (STEP, IFC2X3) bez knižnice – Pamir zapisuje len jednoduché telesá: IFCFACETEDBREP (prúty, platne, stuženie),
// IFCFACEBASEDSURFACEMODEL (strešné roviny, plochy podpier), IFCEXTRUDEDAREASOLID s lomenou čiarou (steny). Jednotky mm, os z hore.
// Výstup: zostavy (väzníky) s prútmi a platňami, stuženie, steny, roviny – všetko vo svetových súradniciach (mm).

const DEC = s => String(s || '').replace(/\\X2\\([0-9A-F]+)\\X0\\/g, (m, h) => h.match(/.{4}/g).map(x => String.fromCharCode(parseInt(x, 16))).join(''))
  .replace(/\\X\\([0-9A-F]{2})/g, (m, h) => String.fromCharCode(parseInt(h, 16))).replace(/''/g, "'");

// jeden záznam „TYP(argumenty)“ → [typ, args]; args: číslo, reťazec, {r: id}, {e: 'ENUM'}, null, pole, {t: 'IFCTEXT', v}
function parseArgs(s) { let i = 0; const ws = () => { while (s[i] === ' ' || s[i] === '\n' || s[i] === '\r' || s[i] === '\t') i++; };
  const val = () => { ws(); const c = s[i];
    if (c === '(') { i++; const a = []; ws(); if (s[i] === ')') { i++; return a; } for (;;) { a.push(val()); ws(); if (s[i] === ',') { i++; continue; } if (s[i] === ')') { i++; return a; } throw new Error('IFC: zlá syntax'); } }
    if (c === "'") { let j = i + 1, o = ''; for (;;) { const k = s.indexOf("'", j); if (k < 0) throw new Error('IFC: neukončený text'); if (s[k + 1] === "'") { o += s.slice(j, k + 1); j = k + 2; continue; } o += s.slice(j, k); i = k + 1; return DEC(o); } }
    if (c === '#') { let j = i + 1; while (s[j] >= '0' && s[j] <= '9') j++; const r = +s.slice(i + 1, j); i = j; return {r}; }
    if (c === '$' || c === '*') { i++; return null; }
    if (c === '.') { const k = s.indexOf('.', i + 1); const e = s.slice(i + 1, k); i = k + 1; return {e}; }
    if (c >= 'A' && c <= 'Z') { let j = i; while (/[A-Z0-9_]/.test(s[j])) j++; const t = s.slice(i, j); i = j; const v = val(); return {t, v: Array.isArray(v) ? v[0] : v}; }
    let j = i; while (j < s.length && !',)'.includes(s[j])) j++; const n = parseFloat(s.slice(i, j)); i = j; return n; };
  return val(); }

export function readIfc(buf) {
  const txt = typeof buf === 'string' ? buf : new TextDecoder('latin1').decode(buf);
  const d0 = txt.indexOf('DATA;'); if (d0 < 0 || !/ISO-10303-21/.test(txt.slice(0, 100))) throw new Error('Nie je to súbor IFC');
  const E = new Map(), byT = {}; const re = /#(\d+)\s*=\s*([A-Z0-9_]+)\s*\(/g; re.lastIndex = d0; let m;
  while ((m = re.exec(txt))) { const id = +m[1], t = m[2], a = m.index + m[0].length - 1; let k = a, dep = 0, q = false;      /* koniec záznamu: zátvorky mimo textu */
    for (; k < txt.length; k++) { const c = txt[k]; if (q) { if (c === "'") { if (txt[k + 1] === "'") k++; else q = false; } continue; } if (c === "'") q = true; else if (c === '(') dep++; else if (c === ')') { if (--dep === 0) break; } }
    E.set(id, {t, s: txt.slice(a, k + 1)}); (byT[t] || (byT[t] = [])).push(id); re.lastIndex = k + 1; }
  const A = id => { const e = E.get(id); if (!e) return null; if (!e.a) e.a = parseArgs(e.s); return e.a; }, T = id => (E.get(id) || {}).t;
  const R = v => v && v.r != null ? v.r : null;
  // geometria
  const pt = id => { const a = A(id)[0]; return [a[0] || 0, a[1] || 0, a[2] || 0]; }, dir = id => { const a = A(id)[0]; const v = [a[0] || 0, a[1] || 0, a[2] || 0], l = Math.hypot(...v) || 1; return v.map(x => x / l); };
  const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const ax3 = id => { const a = A(id), o = pt(R(a[0])), z = a[1] ? dir(R(a[1])) : [0, 0, 1]; let x = a[2] ? dir(R(a[2])) : (Math.abs(z[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]);
    const y0 = cr(z, x), ly = Math.hypot(...y0) || 1, y = y0.map(v => v / ly); x = cr(y, z); return {o, x, y, z}; };
  const mul = (P, C) => ({o: [0, 1, 2].map(i => P.o[i] + C.o[0] * P.x[i] + C.o[1] * P.y[i] + C.o[2] * P.z[i]), x: [0, 1, 2].map(i => C.x[0] * P.x[i] + C.x[1] * P.y[i] + C.x[2] * P.z[i]),
    y: [0, 1, 2].map(i => C.y[0] * P.x[i] + C.y[1] * P.y[i] + C.y[2] * P.z[i]), z: [0, 1, 2].map(i => C.z[0] * P.x[i] + C.z[1] * P.y[i] + C.z[2] * P.z[i])});
  const PLC = new Map(); const place = id => { if (id == null) return {o: [0, 0, 0], x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1]}; if (PLC.has(id)) return PLC.get(id); const a = A(id); const loc = ax3(R(a[1])), r = a[0] ? mul(place(R(a[0])), loc) : loc; PLC.set(id, r); return r; };
  const W = (M, p) => [0, 1, 2].map(i => M.o[i] + p[0] * M.x[i] + p[1] * M.y[i] + p[2] * M.z[i]);
  // tvar prvku: zoznam stien (každá = body), steny pri vytiahnutí sa skladajú z obrysu
  const loops = faces => faces.map(f => { const b = A(R(f))[0].map(R).map(x => A(x)); const lp = b[0] ? A(R(b[0][0]))[0].map(r => pt(R(r))) : []; return lp; }).filter(l => l.length >= 3);
  const curve = id => { const t = T(id), a = A(id); if (t === 'IFCPOLYLINE') return a[0].map(r => pt(R(r))); if (t === 'IFCCOMPOSITECURVE') return a[0].flatMap(sg => { const p = curve(R(A(R(sg))[2])); return p; }).filter((p, i, L) => !i || Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) > 0.01); if (t === 'IFCTRIMMEDCURVE') return curve(R(a[0])); return []; };
  const item = id => { const t = T(id), a = A(id);
    if (t === 'IFCFACETEDBREP') return loops(A(R(a[0]))[0]);
    if (t === 'IFCFACEBASEDSURFACEMODEL') return a[0].flatMap(sh => loops(A(R(sh))[0]));
    if (t === 'IFCSHELLBASEDSURFACEMODEL') return a[0].flatMap(sh => loops(A(R(sh))[0]));
    if (t === 'IFCEXTRUDEDAREASOLID') { const pf = A(R(a[0])), P = ax3(R(a[1])), dv = dir(R(a[2])), h = a[3]; let C = T(R(pf[2])) ? curve(R(pf[2])) : [];
      if (C.length > 2 && Math.hypot(C[0][0] - C[C.length - 1][0], C[0][1] - C[C.length - 1][1]) < 0.01) C = C.slice(0, -1); if (C.length < 3) return [];
      const bot = C.map(p => W(P, [p[0], p[1], 0])), top = C.map(p => W(P, [p[0] + dv[0] * h, p[1] + dv[1] * h, dv[2] * h])); return [bot, top.slice().reverse(), ...C.map((p, i) => { const j = (i + 1) % C.length; return [bot[i], bot[j], top[j], top[i]]; })]; }
    if (t === 'IFCMAPPEDITEM') { const mp = A(R(a[0])), org = ax3(R(mp[0])), tr = A(R(a[1])); const sc = tr && tr[3] != null ? tr[3] : 1, to = tr ? {o: pt(R(tr[2])), x: tr[0] ? dir(R(tr[0])) : [1, 0, 0], y: tr[1] ? dir(R(tr[1])) : [0, 1, 0], z: [0, 0, 1]} : {o: [0, 0, 0], x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1]};
      to.z = cr(to.x, to.y); const M = mul(to, {o: org.o.map(v => -v), x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1]}); void sc; return A(R(mp[1]))[3].flatMap(r => item(R(r))).map(f => f.map(p => W(M, p))); }
    if (t === 'IFCBOOLEANCLIPPINGRESULT' || t === 'IFCBOOLEANRESULT') return item(R(a[1]));
    return []; };
  const shape = (pid, rid) => { const M = place(pid), rep = A(rid); if (!rep) return []; const out = []; rep[2].forEach(r => { const sr = A(R(r)); if (sr[1] === 'Axis' || sr[1] === 'FootPrint') return; sr[3].forEach(it => item(R(it)).forEach(f => out.push(f.map(p => W(M, p))))); }); return out; };
  // vzťahy: prvok → zostava
  const par = new Map(); (byT.IFCRELAGGREGATES || []).forEach(id => { const a = A(id), p = R(a[4]); a[5].forEach(o => par.set(R(o), p)); });
  const pset = new Map(); (byT.IFCRELDEFINESBYPROPERTIES || []).forEach(id => { const a = A(id), ps = A(R(a[5])); if (!ps || T(R(a[5])) !== 'IFCPROPERTYSET') return; const o = {};
    (ps[4] || []).forEach(r => { const v = A(R(r)); if (v && T(R(r)) === 'IFCPROPERTYSINGLEVALUE') o[v[0]] = v[2] && v[2].v !== undefined ? (v[2].v && v[2].v.e ? v[2].v.e === 'T' : v[2].v) : v[2]; });
    a[4].forEach(e => { const id2 = R(e); pset.set(id2, Object.assign(pset.get(id2) || {}, {['@' + ps[2]]: 1}, o)); }); });
  const el = id => { const a = A(id); return {id, n: a[2] || '', d: a[3] || '', ot: a[4] || '', f: shape(R(a[5]), R(a[6])), p: pset.get(id) || {}}; };
  const asm = new Map(); (byT.IFCELEMENTASSEMBLY || []).forEach(id => { const a = A(id); asm.set(id, {id, mark: a[2] || '', d: a[3] || '', M: place(R(a[5])), members: [], plates: [], p: pset.get(id) || {}}); });
  const loose = [];
  (byT.IFCMEMBER || []).forEach(id => { const e = el(id), g = asm.get(par.get(id)); const [grade, sec] = (() => { const m2 = /^(\S+)\s+(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)/i.exec(e.d); return m2 ? [m2[1], [+m2[2].replace(',', '.'), +m2[3].replace(',', '.')]] : ['', null]; })();
    const o = {...e, grade, sec}; if (g) g.members.push(o); else loose.push(o); });
  (byT.IFCPLATE || []).forEach(id => { const e = el(id), g = asm.get(par.get(id)); if (g) g.plates.push(e); });
  const braces = [], supports = []; (byT.IFCBUILDINGELEMENTPROXY || []).forEach(id => { const e = el(id); if (/VirtualSupport/i.test(e.d) || e.p['@Pamir Support']) supports.push(e); else braces.push(e); });
  const walls = [...(byT.IFCWALLSTANDARDCASE || []), ...(byT.IFCWALL || [])].map(el), roofs = (byT.IFCSLAB || []).map(el);
  const proj = (byT.IFCPROJECT || []).map(id => A(id)[2])[0] || '', site = (byT.IFCSITE || []).map(id => A(id)[2])[0] || '';
  const app = (/FILE_NAME\s*\((.*?)\);/s.exec(txt.slice(0, d0)) || [])[1] || '';
  return {proj, site, app: DEC(app), asm: [...asm.values()].filter(g => g.members.length), loose, braces, supports, walls, roofs};
}
