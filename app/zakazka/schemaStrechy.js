// Malý pôdorys strechy v pravom paneli (22. 12. používateľ: „presahy strechy rôzne na každej strane… aj tam, kde je štít“): každá strana má pri sebe svoj presah, klik ju vyberie.
// Natočenie ako na výkrese (hore je hore); štít čiarkovane. Vlastník: tento súbor; zvonka schemaStrechy(strecha, vybrana strana | null, vyber(i)) → svg.
import {s} from '../spolocne/ui.js';
import {presahHrany} from '../model/strecha.js';

const S = 236, V = 150, OKRAJ_X = 38, OKRAJ_Y = 24;

export function schemaStrechy(r, vybrana, vyber) {
  const X = r.body.map(p => p[0]), Y = r.body.map(p => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
  const k = Math.min((S - 2 * OKRAJ_X) / Math.max(1, x1 - x0), (V - 2 * OKRAJ_Y) / Math.max(1, y1 - y0)), bod = p => [S / 2 + (p[0] - (x0 + x1) / 2) * k, V / 2 - (p[1] - (y0 + y1) / 2) * k], B = r.body.map(bod);
  return s('svg', {viewBox: `0 0 ${S} ${V}`, class: 'rp-schema', role: 'group', 'aria-label': 'strany strechy'}, s('polygon', {points: B.map(b => b.join(',')).join(' '), class: 'plocha'}),
    ...B.map((a, i) => { const b = B[(i + 1) % B.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], o = Math.abs(n[0]) * 19 + Math.abs(n[1]) * 11, d = `M${a}L${b}`, stit = r.hrany[i].d === 'stit';      // obrys ide proti smeru hodín, na obrazovke je preto von = n
      const t = s('text', {x: (a[0] + b[0]) / 2 + n[0] * o, y: (a[1] + b[1]) / 2 + n[1] * o + 4}); t.textContent = String(Math.round(presahHrany(r, i)));
      const g = s('g', {class: 'strana' + (stit ? ' stit' : '') + (i === vybrana ? ' on' : ''), 'data-strana': i, role: 'button', 'aria-label': (stit ? 'štít ' : 'odkvap ') + (i + 1)}, s('path', {d, class: 'dosah'}), s('path', {d, class: 'ciara'}), t);
      g.addEventListener('click', () => vyber(i)); return g; }));
}
