// obrázok okolia: Podlaží (osi, popisy, steny) + bloky používateľa (čierne) + návrh appky (červené)
// node sp_obraz.mjs <ZK> <x> <y> <polomer> [subor]
import fs from 'fs'; import {dxfDecode, parseDxf} from '../src/vaznik/2d/dxf2d.js'; import {autoSymbols} from '../src/vaznik/2d/osad2d.js';
const [z, cx, cy, rr, fo] = process.argv.slice(2), r = +rr || 1500, X = +cx, Y = +cy;
const D = parseDxf(dxfDecode(fs.readFileSync(`/tmp/vzdata/${z}/Podlazi1.dxf`))), S = JSON.parse(fs.readFileSync(`/tmp/vzdata/${z}/SM.json`));
const L = D.ents.filter(e => e.t === 'LINE' && /^V.zn/i.test(e.ly)).map(e => e.p), H = {};
S.lin.forEach(a => L.forEach(b => { if (Math.abs(Math.hypot(a[2] - a[0], a[3] - a[1]) - Math.hypot(b[2] - b[0], b[3] - b[1])) > 1) return; [[a[0] - b[0], a[1] - b[1]], [a[0] - b[2], a[1] - b[3]]].forEach(d => { const k = Math.round(d[0]) + ',' + Math.round(d[1]); H[k] = (H[k] || 0) + 1; }); }));
const [dx, dy] = Object.entries(H).sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number);
const fs_ = r / 28; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${X - r} ${-Y - r} ${2 * r} ${2 * r}" width="900"><rect x="${X - r}" y="${-Y - r}" width="${2 * r}" height="${2 * r}" fill="#fff"/>`;
D.hatch.filter(h => h.c === 9).forEach(h => { const P = []; for (let i = 0; i < h.pts.length; i += 2) P.push(h.pts[i] + ',' + (-h.pts[i + 1])); s += `<polygon points="${P.join(' ')}" fill="#ccc" fill-opacity=".6"/>`; });
D.ents.forEach(e => { const tr = /^V.zn/i.test(e.ly); if (e.t === 'LINE') s += `<line x1="${e.p[0]}" y1="${-e.p[1]}" x2="${e.p[2]}" y2="${-e.p[3]}" stroke="${tr ? '#258' : '#999'}" stroke-width="${tr ? r / 300 : r / 500}"/>`;
  if ((e.t === 'LWPOLYLINE') && !tr) { const P = []; for (let i = 0; i < e.p.length; i += 2) P.push(e.p[i] + ',' + (-e.p[i + 1])); s += `<polyline points="${P.join(' ')}" fill="none" stroke="#999" stroke-width="${r / 500}"/>`; }
  if (e.t === 'TEXT' && tr) s += `<text x="${e.x}" y="${-e.y}" font-size="${fs_}" fill="#258" transform="rotate(${-(e.r || 0)} ${e.x} ${-e.y})">${e.s}</text>`; });
const sym = (b, col, dyT) => { const x = b.x, y = -b.y, a = (b.r || 0) * Math.PI / 180, ax = Math.cos(a) * r / 18, ay = -Math.sin(a) * r / 18;
  s += `<circle cx="${x}" cy="${y}" r="${r / 70}" fill="none" stroke="${col}" stroke-width="${r / 300}"/><line x1="${x}" y1="${y}" x2="${x + ax}" y2="${y + ay}" stroke="${col}" stroke-width="${r / 400}"/><text x="${x + r / 60}" y="${y + dyT}" font-size="${fs_ * 0.9}" fill="${col}" font-weight="bold">${b.n}${b.m ? '*' : ''}</text>`; };
S.ins.forEach(b => sym({...b, x: b.x - dx, y: b.y - dy}, '#000', -r / 60));
autoSymbols(D).forEach(b => sym(b, '#d00', r / 25));
fs.writeFileSync(fo || '/tmp/sp.svg', s + '</svg>');
