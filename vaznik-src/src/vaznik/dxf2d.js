// DXF 2D – čítanie pôdorysu z Pamiru / GstarCADu a zápis výkresu so symbolmi spojov (3. 12.: „načítaj pôdorys z .dxf a osaď symboly“)
// Čítame len to, čo pôdorys potrebuje: LINE, LWPOLYLINE, POLYLINE, TEXT, MTEXT, CIRCLE, ARC, INSERT (+ bloky). Súradnice v mm výkresu.

// text súboru: od AutoCAD 2007 (AC1021) je DXF v UTF-8, staršie podľa $DWGCODEPAGE
export function dxfDecode(buf) {
  const u8 = new Uint8Array(buf), head = new TextDecoder('latin1').decode(u8.subarray(0, 4000));
  if (head.startsWith('AutoCAD Binary DXF')) throw new Error('Binárny DXF – ulož výkres ako textový DXF (ASCII).');
  const ver = (head.match(/\$ACADVER\s+1\s+(AC\d+)/) || [])[1] || 'AC1009', cp = (head.match(/\$DWGCODEPAGE\s+3\s+ANSI_(\d+)/) || [])[1];
  let enc = 'utf-8'; if (ver < 'AC1021') enc = cp ? 'windows-' + cp : 'windows-1250';
  let t; try { t = new TextDecoder(enc).decode(u8); } catch (e) { t = new TextDecoder('windows-1250').decode(u8); }
  return t.replace(/\\U\+([0-9A-Fa-f]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16)));
}

const num = v => +v || 0;
// entita zo skupín (kód, hodnota)
function ent(type, G) {
  const g = c => { const x = G.find(p => p[0] === c); return x ? x[1] : undefined; }, e = {t: type, ly: g(8) || '0'}, col = g(62);
  if (col != null) e.c = +col; const tc = g(420); if (tc != null) e.tc = +tc;
  if (type === 'LINE') e.p = [num(g(10)), num(g(20)), num(g(11)), num(g(21))];
  else if (type === 'LWPOLYLINE') { e.p = []; G.forEach(([c, v]) => { if (c === 10) e.p.push(num(v)); else if (c === 20) e.p.push(num(v)); }); e.cl = (num(g(70)) & 1) === 1; }
  else if (type === 'CIRCLE') e.p = [num(g(10)), num(g(20)), num(g(40))];
  else if (type === 'ARC') e.p = [num(g(10)), num(g(20)), num(g(40)), num(g(50)), num(g(51))];
  else if (type === 'TEXT' || type === 'MTEXT') {
    e.x = num(g(10)); e.y = num(g(20)); e.h = num(g(40)) || 100; e.r = num(g(50));
    if (type === 'TEXT') { const h = num(g(72)), v = num(g(73)); if (h || v) { e.x = num(g(11)); e.y = num(g(21)); } e.ha = h; e.va = v; }
    else { const dx = g(11), dy = g(21); if (dx != null && g(50) == null) e.r = Math.atan2(num(dy), num(dx)) * 180 / Math.PI; e.at = num(g(71)) || 1; }
    e.s = (G.filter(p => p[0] === 3).map(p => p[1]).join('') + (g(1) || '')).replace(/\\P/g, ' ').replace(/\\[A-Za-z][^;]*;/g, '').replace(/[{}]/g, '');
  } else if (type === 'INSERT') { e.n = g(2); e.x = num(g(10)); e.y = num(g(20)); e.sx = g(41) != null ? num(g(41)) : 1; e.sy = g(42) != null ? num(g(42)) : 1; e.r = num(g(50)); }
  else if (type === 'POLYLINE') { e.p = []; e.cl = (num(g(70)) & 1) === 1; }
  else if (type === 'VERTEX') e.p = [num(g(10)), num(g(20))];
  else if (type === 'HATCH') { const X = [], Y = []; let on = false; G.forEach(([c, v]) => { if (c === 91) on = true; else if (c === 75 || c === 98) on = false; else if (!on) return; else if (c === 10 || c === 11) X.push(num(v)); else if (c === 20 || c === 21) Y.push(num(v)); });      /* len body hranice (bez bodu výšky a semienok) */ if (X.length && Y.length) e.bb = [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)];
    { const P = []; let on2 = false, et = 0, x = null; G.forEach(([c, v]) => { if (c === 91) on2 = true; else if (c === 75 || c === 98) on2 = false; else if (!on2) return; else if (c === 72) et = +v; else if (c === 10) x = num(v); else if (c === 20 && x != null) { P.push(x, num(v)); x = null; } });
      if (P.length >= 6) e.pts = P; } }      /* body hranice v poradí (začiatky hrán / vrcholy) – obrys výplne */      /* len farba a rozsah výplne (4. 12.: pomúrnica = výplň farby 9) */
  return e;
}

// → {ents, blocks: {meno: [entity]}, layers: {meno: {c, tc}}, ver}
export function parseDxf(text) {
  const L = text.split(/\r?\n/), P = [];
  for (let i = 0; i + 1 < L.length; i += 2) P.push([+L[i].trim(), L[i + 1].replace(/\s+$/, '')]);
  const out = {ents: [], blocks: {}, layers: {}, ver: '', hatch: []}; let sec = '', blk = null, cur = null, G = [], poly = null;
  const flush = () => {
    if (!cur) return; const e = ent(cur, G); cur = null; G = [];
    if (sec !== 'ENTITIES' && sec !== 'BLOCKS') return;
    if (e.t === 'VERTEX') { if (poly) poly.p.push(...e.p); return; }
    if (e.t === 'SEQEND') { poly = null; return; }
    if (e.t === 'HATCH') { if (!blk && e.bb) out.hatch.push(e); return; }
    if (!['LINE', 'LWPOLYLINE', 'POLYLINE', 'CIRCLE', 'ARC', 'TEXT', 'MTEXT', 'INSERT'].includes(e.t)) return;
    if (e.t === 'POLYLINE') poly = e;
    (blk ? blk : out.ents).push(e);
  };
  for (const [c, v] of P) {
    if (c === 0) {
      flush();
      if (v === 'SECTION' || v === 'ENDSEC' || v === 'EOF') { sec = v === 'SECTION' ? '?' : ''; continue; }
      if (sec === 'BLOCKS' && v === 'BLOCK') { cur = null; blk = []; blk.__new = true; continue; }
      if (sec === 'BLOCKS' && v === 'ENDBLK') { blk = null; continue; }
      cur = v; G = []; continue;
    }
    if (c === 2 && sec === '?') { sec = v; continue; }
    if (blk && blk.__new && c === 2) { out.blocks[v] = blk; blk.__new = false; continue; }
    if (sec === 'HEADER' && c === 1 && /^AC\d+$/.test(v) && !out.ver) out.ver = v;
    if (cur) G.push([c, v]);
  }
  flush();
  // vrstvy (tabuľka LAYER: meno v kóde 2)
  const tl = text.match(/\n\s*0\r?\nLAYER\r?\n[\s\S]*?(?=\n\s*0\r?\n)/g) || [];
  tl.forEach(s => { const Q = s.split(/\r?\n/).map(x => x.trim()); let nm = null, c = null, tc = null; for (let i = 1; i + 1 < Q.length; i += 2) { if (Q[i] === '2') nm = Q[i + 1]; else if (Q[i] === '62') c = +Q[i + 1]; else if (Q[i] === '420') tc = +Q[i + 1]; } if (nm) out.layers[nm] = {c, tc}; });
  return out;
}

// ---------------------------------------------------------------- zápis (R12 / AC1009 – otvorí každý CAD; pôvodné čiary, texty + symboly ako bloky)
const ACI_RGB = {1: 0xFF0000, 2: 0xFFFF00, 3: 0x00FF00, 4: 0x00FFFF, 5: 0x0000FF, 6: 0xFF00FF, 7: 0xFFFFFF, 8: 0x808080, 9: 0xC0C0C0};
export function rgbToAci(rgb) { let best = 7, bd = 1e9; for (const [k, v] of Object.entries(ACI_RGB)) { const d = ((v >> 16) - (rgb >> 16)) ** 2 + (((v >> 8) & 255) - ((rgb >> 8) & 255)) ** 2 + ((v & 255) - (rgb & 255)) ** 2; if (d < bd) { bd = d; best = +k; } } return best; }
const f = v => (Math.round(v * 1000) / 1000).toString();
// BL = {meno: [[typ, '#rrggbb', [..]]]} (blok2d.js), syms = [{n, x, y, r, m}] (m = zrkadlo podľa osi y bloku)
export function writeDxf(D, syms, BL, symLayer = 'SPOJE') {
  const o = [], A = (...a) => o.push(...a.map(String)), lays = new Set(['0', symLayer]);
  D.ents.forEach(e => lays.add(e.ly)); Object.values(BL).forEach(P => P.forEach(p => lays.add(lyOf(p[1]))));
  A(0, 'SECTION', 2, 'HEADER', 9, '$ACADVER', 1, 'AC1009', 9, '$DWGCODEPAGE', 3, 'ANSI_1250', 9, '$INSUNITS', 70, 4, 0, 'ENDSEC');
  A(0, 'SECTION', 2, 'TABLES', 0, 'TABLE', 2, 'LTYPE', 70, 1, 0, 'LTYPE', 2, 'CONTINUOUS', 70, 0, 3, 'Solid line', 72, 65, 73, 0, 40, 0, 0, 'ENDTAB', 0, 'TABLE', 2, 'LAYER', 70, lays.size);
  lays.forEach(n => { const L = D.layers[n] || {}, c = n === symLayer ? 1 : /^SP_/.test(n) ? rgbToAci(parseInt(n.slice(3), 16)) : (L.c != null && L.c > 0 ? L.c : 7); A(0, 'LAYER', 2, enc(n), 70, 0, 62, c, 6, 'CONTINUOUS'); });
  A(0, 'ENDTAB', 0, 'ENDSEC', 0, 'SECTION', 2, 'BLOCKS');
  const used = [...new Set(syms.map(s => s.n))]; BL = Object.assign({}, BL); used.forEach(n => { if (!BL[n]) BL[n] = [['c', '#E9604E', [0, 0, 70]], ['t', '#E9604E', [0, 0, 60, n]]]; });      /* detail bez bloku používateľa */
  used.forEach(n => { A(0, 'BLOCK', 8, '0', 2, n, 70, 0, 10, 0, 20, 0, 30, 0, 3, n);
    BL[n].forEach(([t, col, p]) => { const ly = enc(lyOf(col));
      if (t === 'l') A(0, 'LINE', 8, ly, 10, f(p[0]), 20, f(p[1]), 30, 0, 11, f(p[2]), 21, f(p[3]), 31, 0);
      else if (t === 'c') A(0, 'CIRCLE', 8, ly, 10, f(p[0]), 20, f(p[1]), 30, 0, 40, f(p[2]));
      else if (t === 't') A(0, 'TEXT', 8, ly, 10, f(p[0]), 20, f(p[1]), 30, 0, 40, f(p[2]), 1, enc(p[3]), 72, 1, 73, 2, 11, f(p[0]), 21, f(p[1]), 31, 0);
      else if (t === 'h') tri(p).forEach(T => A(0, 'SOLID', 8, ly, 10, f(T[0]), 20, f(T[1]), 30, 0, 11, f(T[2]), 21, f(T[3]), 31, 0, 12, f(T[4]), 22, f(T[5]), 32, 0, 13, f(T[4]), 23, f(T[5]), 33, 0));
      else { A(0, 'POLYLINE', 8, ly, 66, 1, 70, t === 'p' ? 1 : 0, 10, 0, 20, 0, 30, 0); for (let i = 0; i < p.length; i += 2) A(0, 'VERTEX', 8, ly, 10, f(p[i]), 20, f(p[i + 1]), 30, 0); A(0, 'SEQEND', 8, ly); } });
    A(0, 'ENDBLK', 8, '0'); });
  A(0, 'ENDSEC', 0, 'SECTION', 2, 'ENTITIES');
  D.ents.forEach(e => { const ly = enc(e.ly), C = e.c != null ? [62, e.c] : [];
    if (e.t === 'LINE') A(0, 'LINE', 8, ly, ...C, 10, f(e.p[0]), 20, f(e.p[1]), 30, 0, 11, f(e.p[2]), 21, f(e.p[3]), 31, 0);
    else if (e.t === 'LWPOLYLINE' || e.t === 'POLYLINE') { A(0, 'POLYLINE', 8, ly, ...C, 66, 1, 70, e.cl ? 1 : 0, 10, 0, 20, 0, 30, 0); for (let i = 0; i < e.p.length; i += 2) A(0, 'VERTEX', 8, ly, 10, f(e.p[i]), 20, f(e.p[i + 1]), 30, 0); A(0, 'SEQEND', 8, ly); }
    else if (e.t === 'CIRCLE') A(0, 'CIRCLE', 8, ly, ...C, 10, f(e.p[0]), 20, f(e.p[1]), 30, 0, 40, f(e.p[2]));
    else if (e.t === 'ARC') A(0, 'ARC', 8, ly, ...C, 10, f(e.p[0]), 20, f(e.p[1]), 30, 0, 40, f(e.p[2]), 50, f(e.p[3]), 51, f(e.p[4]));
    else if (e.t === 'TEXT' || e.t === 'MTEXT') A(0, 'TEXT', 8, ly, ...C, 10, f(e.x), 20, f(e.y), 30, 0, 40, f(e.h), 1, enc(e.s), 50, f(e.r || 0), ...(e.ha || e.va ? [72, e.ha || 0, 73, e.va || 0, 11, f(e.x), 21, f(e.y), 31, 0] : []));
    else if (e.t === 'INSERT' && !BL[e.n]) { /* cudzie bloky (bez definície v R12) vynecháme */ } });
  syms.forEach(s => A(0, 'INSERT', 8, symLayer, 2, s.n, 10, f(s.x), 20, f(s.y), 30, 0, 41, s.m ? -1 : 1, 42, 1, 43, 1, 50, f(s.r || 0)));
  A(0, 'ENDSEC', 0, 'EOF');
  return encBytes(o.join('\r\n') + '\r\n');
}
// farba bloku → vrstva SP_rrggbb (farba sa zachová cez vrstvu)
const lyOf = col => 'SP_' + col.slice(1).toUpperCase();
// výplň → trojuholníky (vejár; tvary symbolov sú konvexné)
function tri(p) { const T = []; for (let i = 2; i + 3 < p.length; i += 2) T.push([p[0], p[1], p[i], p[i + 1], p[i + 2], p[i + 3]]); return T; }
// text do R12 (ANSI_1250): znaky mimo 1250 → \U+xxxx
const CP = 'ŠšŤťŽžŹźĽľĹĺŔŕŇňĎďČčÄäÁáÉéÍíÓóÚúÝýÔôŮůĚěŘřŐőŰűÖöÜü°×±';
const enc = s => String(s).replace(/[^\x20-\x7E]/g, ch => CP.includes(ch) ? ch : '\\U+' + ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0'));
const W1250 = {'Š': 0x8A, 'š': 0x9A, 'Ť': 0x8D, 'ť': 0x9D, 'Ž': 0x8E, 'ž': 0x9E, 'Ź': 0x8F, 'ź': 0x9F, 'Ľ': 0xBC, 'ľ': 0xBE, 'Ĺ': 0xC5, 'ĺ': 0xE5, 'Ŕ': 0xC0, 'ŕ': 0xE0, 'Ň': 0xD2, 'ň': 0xF2, 'Ď': 0xCF, 'ď': 0xEF, 'Č': 0xC8, 'č': 0xE8, 'Ä': 0xC4, 'ä': 0xE4, 'Á': 0xC1, 'á': 0xE1, 'É': 0xC9, 'é': 0xE9, 'Í': 0xCD, 'í': 0xED, 'Ó': 0xD3, 'ó': 0xF3, 'Ú': 0xDA, 'ú': 0xFA, 'Ý': 0xDD, 'ý': 0xFD, 'Ô': 0xD4, 'ô': 0xF4, 'Ů': 0xD9, 'ů': 0xF9, 'Ě': 0xCC, 'ě': 0xEC, 'Ř': 0xD8, 'ř': 0xF8, 'Ő': 0xD5, 'ő': 0xF5, 'Ű': 0xDB, 'ű': 0xFB, 'Ö': 0xD6, 'ö': 0xF6, 'Ü': 0xDC, 'ü': 0xFC, '°': 0xB0, '×': 0xD7, '±': 0xB1};
function encBytes(s) { const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) { const c = s[i]; b[i] = W1250[c] || (c.charCodeAt(0) < 128 ? c.charCodeAt(0) : 63); } return b; }
