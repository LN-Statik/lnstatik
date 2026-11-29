// ================================================================== Výrobné výkresy väzníkov (Tectum)
// Pre každý typ väzníka list A3 na šírku: pohľad na väzník v mierke (prúty s pozíciami, styčníkové dosky, kóty uzlov, celková dĺžka a výška),
// tabuľka prútov (pozícia, druh, prierez, trieda, ks, celková a stredová dĺžka, uhly rezov, úkos), styčníkové dosky a rohová pečiatka.
// Ďalej rezací zoznam celej zákazky (pre pílu) a výstup DXF (vrstvy PRUTY, DOSKY, POPIS, KOTY).
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const fm = (v, d = 0) => v == null || !isFinite(v) ? '–' : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d});
const uniq = A => [...new Set(A)];
const SCALES = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 150, 200];
const ord = l => { const m = /^([A-Z]*)(\d*)/.exec(l || ''); return (m[1] === 'O' ? 0 : m[1] === 'U' ? 1 : m[1] ? 3 : 2) * 1000 + (+m[2] || 0); };
export function groupsOf(T) { const M = T.mem.filter(x => !x.ply), ply = (T.S && T.S.ply) || 1, G = [];
  M.forEach(x => { let g = G.find(q => q.label === x.label); if (!g) G.push(g = {label: x.label, kind: x.kind || '', b: x.b, h: x.h, grade: x.grade || '', L: [], LC: [], bev: [], ang: [], n: 0}); g.n += ply; g.L.push(Math.round(x.dim.len)); if (x.dim.lenC != null) g.LC.push(Math.round(x.dim.lenC)); (x.ukos || []).forEach(b => g.bev.push(Math.round(b.ang * 10) / 10)); (x.rez || []).forEach(a => g.ang.push(Math.round(a.ang * 10) / 10)); });
  return G.sort((a, b) => ord(a.label) - ord(b.label)); }
export function platesOf(T) { const m = {}; (T.plates || []).forEach(p => { const k = (p.gauge || '') + ' ' + (p.type || '') + ' ' + fm(p.w) + '×' + fm(p.l); m[k] = (m[k] || 0) + 2 * ((T.S && T.S.ply) || 1) / ((T.S && T.S.ply) || 1); }); return Object.entries(m).map(([k, n]) => ({k, n})); }
const P = (A, s, ox, oy) => A.map(p => (ox + p[0] / s).toFixed(2) + ',' + (oy - p[1] / s).toFixed(2)).join(' ');

// jeden list A3 (420 × 297 mm), súradnice SVG v mm
export function sheetSvg(T, R, info = {}) {
  const W = 420, H = 297, M = T.mem.filter(x => !x.ply), pts = M.flatMap(x => x.dim.out); if (!pts.length) return '';
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0, h = y1 - y0;
  const area = {x: 16, y: 18, w: 388, h: 128}; const need = Math.max(w / area.w, h / area.h); const s = SCALES.find(k => k >= need) || Math.ceil(need);
  const ox = area.x + (area.w - w / s) / 2 - x0 / s, oy = area.y + (area.h + h / s) / 2 + y0 / s + 4;
  const o = []; const ln = (a, b, at) => `<line x1="${(ox + a[0] / s).toFixed(2)}" y1="${(oy - a[1] / s).toFixed(2)}" x2="${(ox + b[0] / s).toFixed(2)}" y2="${(oy - b[1] / s).toFixed(2)}" ${at}/>`;
  const tx = (p, t, sz, at = '') => `<text x="${(ox + p[0] / s).toFixed(2)}" y="${(oy - p[1] / s).toFixed(2)}" font-size="${sz}" ${at}>${esc(t)}</text>`;
  // prúty
  M.forEach(x => o.push(`<polygon points="${P(x.dim.out, s, ox, oy)}" fill="#F3E6C9" stroke="#3A2E1E" stroke-width=".25"/>`));
  // styčníkové dosky + čísla
  const PL = platesOf(T), pIdx = {}; PL.forEach((q, i) => { pIdx[q.k] = i + 1; });
  (T.plates || []).forEach(p => { const a = (p.a || 0) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], Q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [p.at[0] + i * p.l / 2 * u[0] + j * p.w / 2 * v[0], p.at[1] + i * p.l / 2 * u[1] + j * p.w / 2 * v[1]]);
    o.push(`<polygon points="${P(Q, s, ox, oy)}" fill="#C9D1D7" fill-opacity=".85" stroke="#3E4A55" stroke-width=".2"/>`); });
  // pozície prútov
  M.forEach(x => { const c = [x.dim.out.reduce((a, p) => a + p[0], 0) / x.dim.out.length, x.dim.out.reduce((a, p) => a + p[1], 0) / x.dim.out.length];
    o.push(`<text x="${(ox + c[0] / s).toFixed(2)}" y="${(oy - c[1] / s).toFixed(2)}" font-size="3" font-weight="700" text-anchor="middle" dominant-baseline="middle" fill="#14202A" stroke="#F3E6C9" stroke-width=".9" paint-order="stroke">${esc(x.label)}</text>`); });
  // kóty: reťaz uzlov (stredy dosiek) pod väzníkom + celková dĺžka; výška vľavo
  // uzly = stredy dosiek; spodný pás → reťaz pod väzníkom, horný pás → reťaz nad väzníkom (blízke body < 80 mm sa zlúčia)
  const chain = A => { const v = uniq(A.map(Math.round)).sort((a, b) => a - b), r = []; v.forEach(x => { if (!r.length || x - r[r.length - 1] >= 80) r.push(x); }); return r; };
  const PLs = T.plates || [], lowY = y0 + h * 0.25, hiY = y1 - h * 0.25;
  const bot = chain(PLs.filter(p => p.at[1] <= lowY).map(p => p.at[0]).concat([x0, x1])), top = chain(PLs.filter(p => p.at[1] > lowY).map(p => p.at[0])); void hiY;
  const yb = y0 - 7 * s, yb2 = y0 - 13 * s, dimL = (a, b, y, t) => { const A = [a, y], B = [b, y]; return ln(A, B, 'stroke="#1F5FA8" stroke-width=".18"') + ln([a, y - 1.2 * s], [a, y + 1.2 * s], 'stroke="#1F5FA8" stroke-width=".18"') + ln([b, y - 1.2 * s], [b, y + 1.2 * s], 'stroke="#1F5FA8" stroke-width=".18"')
    + ((b - a) / s > 6 ? `<text x="${(ox + (a + b) / 2 / s).toFixed(2)}" y="${(oy - y / s - .8).toFixed(2)}" font-size="2.3" text-anchor="middle" fill="#1F5FA8">${esc(t)}</text>` : ''); };
  for (let i = 1; i < bot.length; i++) o.push(dimL(bot[i - 1], bot[i], yb, fm(bot[i] - bot[i - 1])));
  if (top.length > 1) { const yt = y1 + 6 * s, tt = [x0, ...top, x1].filter((v, i, A) => !i || v - A[i - 1] >= 80); for (let i = 1; i < tt.length; i++) o.push(dimL(tt[i - 1], tt[i], yt, fm(tt[i] - tt[i - 1]))); }
  o.push(dimL(x0, x1, yb2, fm(w)));
  const xh = x0 - 8 * s; o.push(ln([xh, y0], [xh, y1], 'stroke="#1F5FA8" stroke-width=".18"') + ln([xh - 1.2 * s, y0], [xh + 1.2 * s, y0], 'stroke="#1F5FA8" stroke-width=".18"') + ln([xh - 1.2 * s, y1], [xh + 1.2 * s, y1], 'stroke="#1F5FA8" stroke-width=".18"'));
  o.push(`<text x="${(ox + xh / s - 1).toFixed(2)}" y="${(oy - (y0 + y1) / 2 / s).toFixed(2)}" font-size="2.3" text-anchor="middle" fill="#1F5FA8" transform="rotate(-90 ${(ox + xh / s - 1).toFixed(2)} ${(oy - (y0 + y1) / 2 / s).toFixed(2)})">${fm(h)}</text>`);
  // rez na stavbe
  (T.F.site || []).forEach(Q => o.push(`<polygon points="${P(Q, s, ox, oy)}" fill="none" stroke="#E07B00" stroke-width=".35" stroke-dasharray="1.5 .8"/>`));
  void tx;
  // tabuľka prútov
  const G = groupsOf(T), ty0 = 160, cols = [['Poz.', 14], ['Druh', 34], ['Prierez', 22], ['Trieda', 16], ['ks', 10], ['Celková', 22], ['Stredová', 22], ['Uhly rezov °', 58], ['Úkos °', 30]];
  let cx = 16; const head = cols.map(([t, wd]) => { const r = `<text x="${cx + 1.2}" y="${ty0 + 3.6}" font-size="2.6" font-weight="700">${t}</text>`; cx += wd; return r; }).join(''), tw = cols.reduce((a, c) => a + c[1], 0);
  const rh = Math.min(4.6, (H - 14 - ty0 - 6) / Math.max(1, G.length + 1));
  const rows = G.map((g, i) => { const y = ty0 + 5.5 + (i + 1) * rh - 1.2; let x = 16; const vals = [g.label, g.kind, (g.b || '–') + '×' + (g.h || '–'), g.grade, g.n, uniq(g.L).map(v => fm(v)).join('/'), uniq(g.LC).map(v => fm(v)).join('/') || '–', uniq(g.ang).sort((a, b) => a - b).map(a => fm(a, 1)).join(', '), uniq(g.bev).map(a => fm(a, 1)).join(', ') || ''];
    return (i % 2 ? `<rect x="16" y="${(y - rh + 1.3).toFixed(2)}" width="${tw}" height="${rh.toFixed(2)}" fill="#F2F4F6"/>` : '') + vals.map((v, k) => { const r = `<text x="${(x + 1.2).toFixed(2)}" y="${y.toFixed(2)}" font-size="${Math.min(2.5, rh * .62).toFixed(2)}"${k === 0 ? ' font-weight="700"' : ''}>${esc(String(v ?? ''))}</text>`; x += cols[k][1]; return r; }).join(''); }).join('');
  o.push(`<rect x="16" y="${ty0}" width="${tw}" height="5.5" fill="#E4E8EC"/>${head}${rows}<rect x="16" y="${ty0}" width="${tw}" height="${(5.5 + G.length * rh + 1).toFixed(2)}" fill="none" stroke="#3A4650" stroke-width=".25"/>`);
  // styčníkové dosky
  const px = 16 + tw + 8, pw = W - 12 - px; o.push(`<rect x="${px}" y="${ty0}" width="${pw}" height="5.5" fill="#E4E8EC"/><text x="${px + 1.2}" y="${ty0 + 3.6}" font-size="2.6" font-weight="700">Styčníkové dosky (obojstranne)</text><text x="${px + pw - 1.2}" y="${ty0 + 3.6}" font-size="2.6" font-weight="700" text-anchor="end">ks/väz.</text>`);
  PL.forEach((q, i) => o.push(`<text x="${px + 1.2}" y="${ty0 + 9.5 + i * 4.2}" font-size="2.5">${esc(q.k)}</text><text x="${px + pw - 1.2}" y="${ty0 + 9.5 + i * 4.2}" font-size="2.5" text-anchor="end">${q.n}</text>`));
  o.push(`<rect x="${px}" y="${ty0}" width="${pw}" height="${7 + PL.length * 4.2}" fill="none" stroke="#3A4650" stroke-width=".25"/>`);
  // pečiatka
  const bx = W - 12 - 150, by = H - 12 - 34, row = (y, l, v, x = bx, wd = 150) => `<text x="${x + 2}" y="${by + y}" font-size="2" fill="#5D6873">${esc(l)}</text><text x="${x + 2}" y="${by + y + 4.2}" font-size="3.2" font-weight="600">${esc(v)}</text>`; void row;
  o.push(`<rect x="${bx}" y="${by}" width="150" height="34" fill="#fff" stroke="#1D2329" stroke-width=".4"/>
    <line x1="${bx}" y1="${by + 11}" x2="${bx + 150}" y2="${by + 11}" stroke="#1D2329" stroke-width=".25"/><line x1="${bx}" y1="${by + 22.5}" x2="${bx + 150}" y2="${by + 22.5}" stroke="#1D2329" stroke-width=".25"/>
    <line x1="${bx + 75}" y1="${by + 11}" x2="${bx + 75}" y2="${by + 34}" stroke="#1D2329" stroke-width=".25"/><line x1="${bx + 112}" y1="${by + 11}" x2="${bx + 112}" y2="${by + 34}" stroke="#1D2329" stroke-width=".25"/>
    <text x="${bx + 3}" y="${by + 7.4}" font-size="5" font-weight="800" fill="#2F6B48">TECTUM</text><text x="${bx + 29}" y="${by + 7.4}" font-size="5" font-weight="500" fill="#1D2329">NOVUM</text><text x="${bx + 147}" y="${by + 4.5}" font-size="2" text-anchor="end" fill="#5D6873">Výrobný výkres väzníka</text><text x="${bx + 147}" y="${by + 9}" font-size="3.4" font-weight="700" text-anchor="end">${esc(info.zk || R.job || '')}${info.place ? ' · ' + esc(info.place) : ''}</text>
    <text x="${bx + 2}" y="${by + 14}" font-size="2" fill="#5D6873">Typ väzníka</text><text x="${bx + 2}" y="${by + 20.5}" font-size="6" font-weight="800">${esc(T.mark)}</text><text x="${bx + 30}" y="${by + 20.5}" font-size="3.4" font-weight="600">${T.count} ks${(T.S && T.S.ply) > 1 ? ' · ' + T.S.ply + '× vrstva' : ''}</text>
    <text x="${bx + 77}" y="${by + 14}" font-size="2" fill="#5D6873">Dĺžka × výška</text><text x="${bx + 77}" y="${by + 19.5}" font-size="3.2" font-weight="600">${fm(w)} × ${fm(h)}</text>
    <text x="${bx + 114}" y="${by + 14}" font-size="2" fill="#5D6873">Mierka</text><text x="${bx + 114}" y="${by + 19.5}" font-size="3.2" font-weight="600">1:${s}</text>
    <text x="${bx + 2}" y="${by + 25.5}" font-size="2" fill="#5D6873">Projekt</text><text x="${bx + 2}" y="${by + 31}" font-size="2.9" font-weight="600">${esc(String(info.title || (R.meta && (R.meta.TextValue0 || '')) || '').slice(0, 44))}</text>
    <text x="${bx + 77}" y="${by + 25.5}" font-size="2" fill="#5D6873">Vypracoval</text><text x="${bx + 77}" y="${by + 31}" font-size="2.9" font-weight="600">${esc(info.by || '')}</text>
    <text x="${bx + 114}" y="${by + 25.5}" font-size="2" fill="#5D6873">Dátum · list</text><text x="${bx + 114}" y="${by + 31}" font-size="2.9" font-weight="600">${esc(info.date || '')} · ${esc(info.page || '')}</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}mm" height="${H}mm" font-family="Arial, Helvetica, sans-serif"><rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/><rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="none" stroke="#1D2329" stroke-width=".5"/>${o.join('')}</svg>`;
}
// rezací zoznam celej zákazky: prierez + trieda → dĺžky a počty (všetky väzníky × ks × vrstvy)
export function sawList(R) { const rows = []; R.types.forEach(T => groupsOf(T).forEach(g => { const L = uniq(g.L); L.forEach(len => { const n = g.L.filter(v => v === len).length / Math.max(1, g.L.length) * g.n * T.count; rows.push({sec: (g.b || 0) + '×' + (g.h || 0), b: g.b || 0, h: g.h || 0, grade: g.grade, len, n: Math.round(n), typ: T.mark, pos: g.label, ang: uniq(g.ang).sort((a, b) => a - b).map(a => fm(a, 1)).join(', '), bev: uniq(g.bev).map(a => fm(a, 1)).join(', ')}); }); }));
  return rows.sort((a, b) => a.b - b.b || a.h - b.h || String(a.grade).localeCompare(String(b.grade)) || b.len - a.len || a.typ.localeCompare(b.typ, 'sk', {numeric: true})); }
export function sawHtml(R, info = {}) { const L = sawList(R), tot = {}; L.forEach(r => { const k = r.sec + ' ' + r.grade; tot[k] = (tot[k] || 0) + r.n * r.len / 1000; });
  let cur = ''; const body = L.map(r => { const k = r.sec + ' ' + r.grade, hd = k !== cur ? `<tr class="h"><td colspan="7">${esc(r.sec)} mm · ${esc(r.grade || '')} — spolu ${fm(tot[k], 1)} bm</td></tr>` : ''; cur = k;
    return hd + `<tr><td>${esc(r.typ)}</td><td><b>${esc(r.pos)}</b></td><td class="r">${fm(r.len)}</td><td class="r">${r.n}</td><td>${esc(r.ang)}</td><td>${esc(r.bev)}</td><td class="r">${fm(r.n * r.len / 1000, 2)}</td></tr>`; }).join('');
  return `<div class="saw"><h1>Rezací zoznam · ${esc(info.zk || R.job || '')}</h1><p>${esc(info.title || '')} · ${R.types.length} typov, ${R.types.reduce((a, t) => a + t.count, 0)} väzníkov · ${esc(info.date || '')}</p>
    <table><thead><tr><th>Typ</th><th>Poz.</th><th class="r">Dĺžka mm</th><th class="r">ks</th><th>Uhly rezov °</th><th>Úkos °</th><th class="r">bm</th></tr></thead><tbody>${body}</tbody></table></div>`; }
// tlač: nové okno s listami A3 a rezacím zoznamom → systémová tlač / uloženie do PDF
export function printSheets(R, marks, info = {}) { const T = R.types.filter(t => !marks || marks.includes(t.mark)); const n = T.length + (marks ? 0 : 1);
  const pages = T.map((t, i) => `<section class="pg">${sheetSvg(t, R, {...info, page: (i + 1) + '/' + n})}</section>`).join('') + (marks ? '' : `<section class="pg a4">${sawHtml(R, info)}</section>`);
  const w = window.open('', '_blank'); if (!w) { alert('Prehliadač zablokoval nové okno – povoľ vyskakovacie okná pre Tectum.'); return; }
  w.document.write(`<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>Výrobné výkresy ${esc(info.zk || R.job || '')}</title><style>
    @page{size:A3 landscape;margin:0}html,body{margin:0;background:#888}.pg{width:420mm;height:297mm;margin:10px auto;background:#fff;page-break-after:always;overflow:hidden}.pg svg{display:block;width:420mm;height:297mm}.pg.a4{height:auto;overflow:visible;page-break-after:auto}
    .saw{padding:14mm 16mm;font:10pt Arial,sans-serif;color:#1d2329}.saw h1{font-size:16pt;margin:0 0 2mm}.saw p{margin:0 0 5mm;color:#5d6873}.saw table{width:100%;border-collapse:collapse;font-size:9pt}.saw th,.saw td{padding:1.2mm 2mm;border-bottom:.2mm solid #d5dbe0;text-align:left}.saw th{background:#e4e8ec}.saw .r{text-align:right}.saw tr.h td{background:#f1f4f2;font-weight:700;padding-top:2.4mm}
    @media print{html,body{background:#fff}.pg{margin:0}.bar{display:none}}.bar{position:sticky;top:0;background:#1d2329;color:#fff;padding:8px 14px;font:14px Arial;display:flex;gap:10px;align-items:center}.bar button{font:inherit;padding:6px 12px;border-radius:6px;border:0;cursor:pointer}</style></head>
    <body><div class="bar"><b>Výrobné výkresy ${esc(info.zk || R.job || '')}</b><span>${T.length} ${T.length === 1 ? 'list' : 'listov'}${marks ? '' : ' + rezací zoznam'}</span><span style="flex:1"></span><button onclick="print()">Tlačiť / uložiť PDF</button></div>${pages}</body></html>`);
  w.document.close(); }
// DXF (R12): všetky vybrané typy pod sebou v mierke 1:1 (mm), vrstvy PRUTY / DOSKY / POPIS / KOTY
export function dxf(R, marks) { const out = ['0', 'SECTION', '2', 'ENTITIES']; const T = R.types.filter(t => !marks || marks.includes(t.mark)); let oy = 0;
  const pl = (A, layer, dx, dy) => { out.push('0', 'POLYLINE', '8', layer, '66', '1', '70', '1'); A.forEach(p => out.push('0', 'VERTEX', '8', layer, '10', (p[0] + dx).toFixed(2), '20', (p[1] + dy).toFixed(2))); out.push('0', 'SEQEND', '8', layer); };
  const tx = (p, t, h, layer, dx, dy) => out.push('0', 'TEXT', '8', layer, '10', (p[0] + dx).toFixed(2), '20', (p[1] + dy).toFixed(2), '40', String(h), '1', String(t).normalize('NFD').replace(/[̀-ͯ]/g, ''));
  T.forEach(t => { const M = t.mem.filter(x => !x.ply), pts = M.flatMap(x => x.dim.out); if (!pts.length) return; const ys = pts.map(p => p[1]), xs = pts.map(p => p[0]), y0 = Math.min(...ys), y1 = Math.max(...ys), x0 = Math.min(...xs), dy = oy - y0, dx = -x0;
    tx([0, y1 + 250], `${t.mark}  ${t.count} ks`, 120, 'POPIS', dx + x0, dy);
    M.forEach(x => { pl(x.dim.out, 'PRUTY', dx, dy); const c = [x.dim.out.reduce((a, p) => a + p[0], 0) / x.dim.out.length, x.dim.out.reduce((a, p) => a + p[1], 0) / x.dim.out.length]; tx([c[0] - 30, c[1] - 30], x.label, 60, 'POPIS', dx, dy); });
    (t.plates || []).forEach(p => { const a = (p.a || 0) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]]; pl([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [p.at[0] + i * p.l / 2 * u[0] + j * p.w / 2 * v[0], p.at[1] + i * p.l / 2 * u[1] + j * p.w / 2 * v[1]]), 'DOSKY', dx, dy); });
    oy += (y1 - y0) + 1200; });
  out.push('0', 'ENDSEC', '0', 'EOF'); return out.join('\r\n'); }
