// Obrázok umiestnenia a veľkosti v kruhu v strede spodnej lišty (26. 12. 12:32 „páči sa mi, že v strede je taký obrázok umiestnenia a veľkosti“, „dole musia byť len také veci, čo mi k niečomu pomôžu“; 13:00 vybratá ukážka „Dva kruhy“): rez, pôdorys alebo pohľad na to, čo sa kreslí alebo čo je vybraté, v pomere k jeho rozmeru.
//   Bordová je os, kraj alebo bod, za ktorý sa prvok drží; klik na iné miesto ho zmení. Číslo pod obrázkom je koliesko rozmerov (obal/lista.js).
// Vlastník: tento súbor; zvonka obrazokMiery(údaje (udajeObrazka.js), drz ({typ, akt, L, daj(hodnota)} | null)) → svg.
import {s} from '../spolocne/ui.js';
import {hrubka, naBody, cesta} from '../spolocne/ostre.js';
import {profil, plechy} from '../model/profily.js';
import {srafaSvg, ciaraSvg} from './vzorkovnik.js';

const D = 140, C = D / 2, HORE = 22, DNO = 66, KOTA = 81;      // px: priemer kruhu a jeho stred, kde sa začína a končí kresba, kótovacia čiara
const medze = (v, a, b) => Math.max(a, Math.min(b, v)), r = v => Math.round(v * 10) / 10;

// ── kreslenie: hm = hmota, hr = hrana, ko = kóta a tenká čiara, os = za čo sa drží, sr = šrafa; hrúbky čiar v px, čo tu nie je, je len plocha
const HRUBKA = {hr: 2, os: 2, kr: 3, sk: 2, zv: 2, ko: 1, krt: 1, du: 1};
const p = (d, c) => { const w = HRUBKA[c] ? hrubka(HRUBKA[c]) : 0; return s('path', {d: cesta(d, {w}), class: c, 'stroke-width': w || null}); }, bodka = (x, y, on) => s('circle', {cx: naBody(x), cy: naBody(y), r: on ? 4 : 3.5, class: on ? 'zap' : 'bo', 'stroke-width': on ? null : hrubka(1)}), obd = (x, y, w, v) => `M${r(x)} ${r(y)}h${r(w)}v${r(v)}h${r(-w)}z`;
const kota = (x0, x1, y = KOTA) => p(`M${r(x0)} ${y - 5}v10M${r(x1)} ${y - 5}v10M${r(x0 - 6)} ${y}H${r(x1 + 6)}M${r(x0 - 3)} ${y + 3}l6-6M${r(x1 - 3)} ${y + 3}l6-6`, 'ko');
function srafy(vzor, x, y, w, v, k = 6) { if (!vzor) return null; const e = srafaSvg(vzor, Math.max(1, Math.round(w)), Math.max(1, Math.round(v)), k); for (const [a, b] of [['x', naBody(x)], ['y', naBody(y)], ['class', 'sr']]) e.setAttribute(a, b); return e; }
// držanie po osi alebo po kraji: čiara a tri bodky nad ňou
const osi = (x0, x1, y0, y1, drz) => { const X = {l: x0, os: (x0 + x1) / 2, p: x1}, D3 = drz && drz.typ === 'lice' ? drz : null; return D3 ? [D3.akt == null ? null : p(`M${r(X[D3.akt])} ${r(y0 - 4)}V${r(y1 + 5)}`, 'os'), ...D3.L.map(([k]) => bodka(X[k], y0 - 9, k === D3.akt))] : [p(`M${C} ${r(y0 - 4)}V${r(y1 + 5)}`, 'os')]; };
const KRESBY = {
  pas({w, srafa}, drz) { const a = medze(26 + w * 0.133, 30, 84), x = C - a / 2, v = DNO - HORE; return {x: [x, x + a], y: [HORE, DNO], prvky: [p(obd(x, HORE, a, v), 'hm'), srafy(srafa, x, HORE, a, v), p(`M${r(x)} ${HORE}v${v}M${r(x + a)} ${HORE}v${v}`, 'hr'), ...osi(x, x + a, HORE, DNO, drz), kota(x, x + a)]}; },
  prierez({a, b, srafa, kruh, pf, duty, otvor, bod}, drz) {
    const P = pf && profil(pf), [w0, v0] = P ? [P.b, P.h] : [a, b], k = Math.min(46 / v0, 74 / w0), w = w0 * k, v = v0 * k, x = C - w / 2, y = 45 - v / 2, K = [];
    if (P && P.tvar !== 'R') K.push(...plechy(P).map(q => p(obd(C + q.x0 * k, 45 - q.y1 * k, (q.x1 - q.x0) * k, (q.y1 - q.y0) * k), 'oc'))); else if (kruh || P) K.push(s('circle', {cx: C, cy: 45, r: naBody(v / 2), class: 'hm'}), s('circle', {cx: C, cy: 45, r: naBody(v / 2), class: 'hr', 'stroke-width': hrubka(2)}));
    else K.push(p(obd(x, y, w, v), 'hm'), srafy(srafa, x, y, w, v), duty ? p(obd(x + w * 0.24, y + v * 0.24, w * 0.52, v * 0.52), 'du') : null, otvor ? p(`M${r(x)} ${r(y)}l${r(w)} ${r(v)}M${r(x + w)} ${r(y)}l${r(-w)} ${r(v)}`, 'ko') : null, p(obd(x, y, w, v), 'hr'));
    return {x: [x, x + w], y: [y, y + v], bod, prvky: [...K, ...(bod ? drz ? drz.L.map(([i]) => bodka(x + i % 3 * w / 2, y + Math.floor(i / 3) * v / 2, i === drz.akt)) : [] : drz ? osi(x, x + w, y, y + v, drz) : []), kota(x, x + w)]};
  },
  doska({v, srafa, zem}) { const h = medze(v * 0.1, 9, 28), x = 24, w = 88, y = 42 - h / 2 - (zem ? 0 : 6), y1 = y + h; return {prvky: [zem ? null : p(`${obd(x, y1, 14, 20)}${obd(x + w - 14, y1, 14, 20)}`, 'hm'), zem ? null : p(`M${x} ${r(y1)}v20M${x + 14} ${r(y1)}v20M${x + w - 14} ${r(y1)}v20M${x + w} ${r(y1)}v20`, 'ko'), p(obd(x, y, w, h), 'hm'), srafy(srafa, x, y, w, h), p(`M${x} ${r(y)}h${w}M${x} ${r(y1)}h${w}`, 'hr'), p(`M10 ${r(zem ? y : y1)}h104`, 'os'), p(`M118 ${r(y)}h10M118 ${r(y1)}h10M123 ${r(y - 6)}V${r(y1 + 6)}M120 ${r(y + 3)}l6-6M120 ${r(y1 + 3)}l6-6`, 'ko')]}; },
  okno({w, h, p: par, kr, svah}) { const zem = 80, k = Math.min(66 / (h + par), 88 / w), a = w * k, v = h * k, y = zem - (par + h) * k - (svah ? 10 : 0), x = C - a / 2, pr = y + v; return {cele: true, prvky: [p(obd(0, 0, D, zem), 'hm'), svah ? null : p(`M0 ${zem}h${D}`, 'hr'), p(obd(x, y, a, v), 'sk'), kr === 2 ? p(`M${C} ${r(y)}v${r(v)}`, 'ko') : null, svah ? null : p(`M${r(x - 10)} ${r(pr)}H${r(x + a + 10)}`, 'os'), svah || par < 200 ? null : p(`M${r(x - 23)} ${r(pr)}h10M${r(x - 18)} ${r(pr - 5)}V${zem}M${r(x - 21)} ${r(pr + 3)}l6-6`, 'ko')]}; },
  dvere({w, ruka, kr}) { const a = medze(w * 0.045, 28, 60), x0 = C - a / 2, x1 = C + a / 2, y = 69, k = 13, L = Math.min(a, 44), list = (x, z, l) => [p(`M${r(x)} ${y - k}v${r(-l)}`, 'kr'), p(`M${r(x)} ${r(y - k - l)}A${r(l)} ${r(l)} 0 0 ${z > 0 ? 1 : 0} ${r(x + z * l)} ${y - k}`, 'krt')];
    return {cele: true, prvky: [p(`${obd(-2, y - k, x0 + 2, k)}${obd(x1, y - k, D - x1 + 2, k)}`, 'hm'), p(`M-2 ${y - k}H${r(x0)}v${k}H-2M${D + 2} ${y - k}H${r(x1)}v${k}H${D + 2}`, 'ko'), ...(kr === 1 ? list(ruka === 'p' ? x1 : x0, ruka === 'p' ? -1 : 1, L) : kr === 2 ? [...list(x0, 1, a / 2 - 1), ...list(x1, -1, a / 2 - 1)] : kr === 's' ? [p(`M${r(x0 + 4)} ${y - k / 2}H${r(x1 + 26)}`, 'kr')] : []), kota(x0, x1, 84)]}; },
  strecha({u, presah}) { const t = Math.tan(medze(u, 3, 75) * Math.PI / 180), dx = Math.min(80, 48 / t), dy = dx * t, x = C - dx / 2 + 6, y = 72, o = medze(presah * 0.04, 0, 26), R = Math.min(26, dx * 0.45), a = Math.atan(t); return {prvky: [p(`M${r(x)} ${y}h${r(dx)}v${r(-dy)}z`, 'hm'), p(`M${r(x)} ${y}h${r(dx)}M${r(x + R)} ${y}A${r(R)} ${r(R)} 0 0 0 ${r(x + R * Math.cos(a))} ${r(y - R * Math.sin(a))}`, 'ko'), p(`M${r(x - o)} ${r(y + o * t)}L${r(x + dx)} ${r(y - dy)}`, 'hr'), p(`M${r(x)} ${y - 15}v29`, 'os')]}; },
  rad({rad, l, p: q}, drz) { const w = 11, R = 48, tu = i => !i || rad || (i < 0 ? l : q) != null, K = [-1, 0, 1].filter(tu).flatMap(i => { const x = C + i * R, y = i ? 36 : HORE, v = i ? 34 : 50; return [p(obd(x - w / 2, y, w, v), 'hm'), p(`M${x - w / 2} ${y}v${v}M${x + w / 2} ${y}v${v}`, i ? 'ko' : 'hr')]; }); return {x: [C - w / 2, C + w / 2], y: [HORE, 72], prvky: [...K, ...osi(C - w / 2, C + w / 2, HORE, 72, drz), ...[-1, 1].filter(tu).map(i => kota(Math.min(C, C + i * R), Math.max(C, C + i * R), 86))]}; },
  ciara({typ, w}) { const e = ciaraSvg(typ, 104, 24, medze(w * 6, 1, 9)); for (const [a, b] of [['x', 18], ['y', 38], ['class', 'vz']]) e.setAttribute(a, b); return {prvky: [e]}; },
  srafa({vzor, roz}) { const e = srafy(vzor, 22, HORE, 96, 52, medze(1400 / roz, 5, 28) / 2); e.setAttribute('class', 'vz'); return {prvky: [e, p(obd(22, HORE, 96, 52), 'ko')]}; },
  plast({t}) { const h = medze(t * 0.55, 5, 16), y = 36; return {prvky: [p(`${obd(30, y + h, 14, 34)}${obd(96, y + h, 14, 34)}`, 'hm'), srafy('drevoPriecne', 30, y + h, 14, 34), srafy('drevoPriecne', 96, y + h, 14, 34), p(`${obd(30, y + h, 14, 34)}${obd(96, y + h, 14, 34)}`, 'ko'), p(obd(16, y, 108, h), 'zv')]}; },
  kopia({n}) { const N = medze(n, 1, 4), R = Math.min(22, 84 / N), x = C - N * R / 2 - 8; return {prvky: Array.from({length: N + 1}, (_, i) => p(obd(x + i * R, 32 + (i ? 0 : 0), 16, 30), i ? 'zv' : 'hm')).concat(p(obd(x, 32, 16, 30), 'hr'))}; },
};
export function obrazokMiery(o, drz = null) {
  const K = KRESBY[o.d](o, drz), e = s('svg', {viewBox: `0 0 ${D} ${D}`, width: D, height: D, 'data-obrazok': o.d}, ...K.prvky.filter(Boolean)); if (!drz || !K.x && !K.cele) return e;
  // miesta na kliknutie: tretiny prvku (os a kraje), deväť bodov, alebo celý obrázok = ďalšia poloha (pánty, parapet)
  const drzi = drz.L.find(([v]) => v === drz.akt); if (drzi) e.setAttribute('aria-label', drzi[1]); e.dataset.poloha = drz.typ; const miesto = (d, v, n) => { const q = p(d, 'kl'); q.dataset.drz = v; q.append(s('title', {}, n + ' – Shift + koliesko na ploche = ďalšia poloha')); q.addEventListener('click', () => drz.daj(v)); e.append(q); };
  if (K.cele) { const i = Math.max(0, drz.L.findIndex(([v]) => v === drz.akt)); miesto(obd(0, 0, D, 88), drz.L[(i + 1) % drz.L.length][0], drz.L[i][1]); return e; }
  const [x0, x1] = K.x, [y0, y1] = K.y, sx = Math.max(20, (x1 - x0) / 3), sy = Math.max(14, (y1 - y0) / 3), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  for (const [v, n] of drz.L) if (K.bod) miesto(obd(mx + (v % 3 - 1.5) * sx, my + (Math.floor(v / 3) - 1.5) * sy, sx, sy), v, n); else { const i = {l: 0, os: 1, p: 2}[v]; miesto(obd(mx + (i - 1.5) * sx, 0, sx, KOTA - 6), v, n); }
  return e;
}
