import fs from 'fs'; import {dxfDecode, parseDxf} from '../src/vaznik/dxf2d.js'; import {pamirAnchors, pieces} from '../src/vaznik/osad2d.js';
for (const z of process.argv.slice(2)) { const D = parseDxf(dxfDecode(fs.readFileSync(`/tmp/vzdata/${z}/Podlazi1.dxf`))), {lines} = pieces(D), E = new Set(), A = pamirAnchors(D, E);
  const onAx = A.filter(c => lines.some(l => ['V','N','PN','K','NK','W','T'].includes(l.k) && Math.abs((c.x - l.a.x) * l.u.y - (c.y - l.a.y) * l.u.x) < 30 && ((c.x - l.a.x) * l.u.x + (c.y - l.a.y) * l.u.y) > -30 && ((c.x - l.a.x) * l.u.x + (c.y - l.a.y) * l.u.y) < l.len + 30)).length;
  const ly = {}; [...E].forEach(i => { const e = D.ents[i]; ly[e.ly + ' L' + Math.round(Math.hypot(e.p[2]-e.p[0], e.p[3]-e.p[1]))] = (ly[e.ly + ' L' + Math.round(Math.hypot(e.p[2]-e.p[0], e.p[3]-e.p[1]))] || 0) + 1; });
  let sm = ''; if (fs.existsSync(`/tmp/vzdata/${z}/SM.json`)) sm = ' · tvoje A01 v SM: ' + JSON.parse(fs.readFileSync(`/tmp/vzdata/${z}/SM.json`)).ins.filter(b => b.n === 'A01').length;
  console.log(z, 'X z Pamiru', A.length, 'z toho na osi prvku', onAx, sm, JSON.stringify(ly).slice(0, 160)); }
