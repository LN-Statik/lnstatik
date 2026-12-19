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
    { const P = []; let on2 = false, x = null; G.forEach(([c, v]) => { if (c === 91) on2 = true; else if (c === 75 || c === 98) on2 = false; else if (!on2) return; else if (c === 10) x = num(v); else if (c === 20 && x != null) { P.push(x, num(v)); x = null; } });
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



// BL = {meno: [[typ, '#rrggbb', [..]]]} (blok2d.js), syms = [{n, x, y, r, m}] (m = zrkadlo podľa osi y bloku)

// farba bloku → vrstva SP_rrggbb (farba sa zachová cez vrstvu)

// výplň → trojuholníky (vejár; tvary symbolov sú konvexné)

// text do R12 (ANSI_1250): znaky mimo 1250 → \U+xxxx
const CP = 'ŠšŤťŽžŹźĽľĹĺŔŕŇňĎďČčÄäÁáÉéÍíÓóÚúÝýÔôŮůĚěŘřŐőŰűÖöÜü°×±';
const enc = s => String(s).replace(/[^\x20-\x7E]/g, ch => CP.includes(ch) ? ch : '\\U+' + ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0'));


