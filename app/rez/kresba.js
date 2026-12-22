// Kresba rezu: steny, drevo, strešná rovina, úchopy, výšky od vrchu steny a reťaze kót. Len z tvaru väzby a pohľadu – nič nemení.
// Vlastník: tento súbor; zvonka kresliRez(x, V, D, {vyber, os (s osi súmernosti alebo null), filter (len tento druh sa dá vybrať, ostatné sú stlmené), model}) → [svg prvky], znackaRezu(druh, [x, y]) → svg, mm(v), KOTY.
//   V = pohľad: X a Y prevedú mm na obrazovku, k = px na mm, w × h = veľkosť plochy
import {s} from '../spolocne/ui.js';
import {prienikyVnutri} from '../model/kolizie.js';

export const KOTY = {hore: 450, dole: 550, celkova: 900};      // vzdialenosť kót od väzby (mm)
export const mm = v => Math.round(v).toLocaleString('sk-SK');
const text = (t, a) => { const e = s('text', a); e.textContent = t; return e; };

export function znackaRezu(druh, [x, y]) {
  const r = 5, d = {koncove: `M${x - r} ${y - r}h${2 * r}v${2 * r}h${-2 * r}z`, stredy: `M${x} ${y - r}l${r} ${r * 1.8}h${-2 * r}z`, kolmo: `M${x - r} ${y + r}h${2 * r}M${x} ${y + r}v${-2 * r}`,
    priesecnik: `M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}`,
    hrany: `M${x - r} ${y - r}h${2 * r}l${-2 * r} ${2 * r}h${2 * r}z`, vodiace: `M${x - 3.5} ${y}h7M${x} ${y - 3.5}v7`}[druh];
  return d ? s('path', {d, class: 'rz-znacka'}) : null;
}

export function kresliRez(x, V, D, {vyber, filter, os, model: m}) {
  const t = x.tvar, {X, Y, k} = V, [S0, S1] = t.S, bod = q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1), vrch = Math.max(...t.H.map(p => p[1])), pd = m.podlazia.find(p => p.id === x.p.pd) || m.podlazia[0], out = [];
  // sieť 1 m ako na ploche; pri oddialení sa hustá sieť nekreslí
  const sp = t.uloz === 'sp' && t.opory.some(o => o.z > o.zs), zS = sp ? t.z0 : t.opory.length ? Math.max(...t.opory.map(o => o.zs)) : pd.z + pd.h, G = 1000 * k; if (G >= 8) { let d = ''; for (let a = X(S0) % G; a < V.w; a += G) d += `M${a.toFixed(1)} 0V${V.h}`; for (let b = Y(zS) % G; b < V.h; b += G) d += `M0 ${b.toFixed(1)}H${V.w}`; out.push(s('path', {d, class: 'rz-siet'})); }
  const mimo = k => filter && filter !== k ? ' mimo' : '', zle = new Set(prienikyVnutri(x).flatMap(p => [p[2], p[3]]));
  for (const o of t.opory) { const zd = pd.z, od = X(o.w0 == null ? o.s0 : o.w0), po = X(o.w1 == null ? o.s1 : o.w1); if (o.zs > zd) out.push(s('rect', {x: od, y: Y(o.zs), width: Math.max(1, po - od), height: (o.zs - zd) * k, class: 'rz-stena'})); if (o.z > o.zs) out.push(s('rect', {x: X(o.s0), y: Y(o.z), width: (o.s1 - o.s0) * k, height: (o.z - o.zs) * k, class: 'rz-pom' + (vyber.druh === 'pom' && (!vyber.opora || vyber.opora === o.id) ? ' on' : '') + mimo('pom'), 'data-druh': 'pom', 'data-opora': o.id})); }
  for (const v of t.vaznice || []) out.push(s('rect', {x: X(v.s0), y: Y(v.z), width: (v.s1 - v.s0) * k, height: (v.z - v.z0) * k, class: 'rz-prut rz-hlbka rz-vyber' + (vyber.druh === 'vaz' && (!vyber.opora || vyber.opora === v.x.p.id) ? ' on' : '') + mimo('vaz'), 'data-druh': 'vaz', 'data-vaznica': v.x.p.id}));
  x.dreva.map((q, i) => [q, i]).sort(([a], [b]) => Math.abs(a.k0 + a.k1) - Math.abs(b.k0 + b.k1))      // klieštiny (pred krokvou) navrchu
    .forEach(([q, i]) => out.push(s('polygon', {points: q.B.map(bod).join(' '), class: 'rz-prut rz-vyber' + (q.meno === 'klieština' ? ' rz-vpredu' : '') + (vyber.druh === D.druhDreva(q) && (vyber.prut == null || vyber.prut === q.i) && (vyber.usek == null || vyber.usek === q.kus) ? ' on' : '') + (zle.has(i) ? ' zly' : '') + mimo(D.druhDreva(q)), 'data-druh': D.druhDreva(q), 'data-prut': q.i, 'data-usek': q.kus})));
  // osi reziva – len jemne (22. 12. používateľ: „extrémne jemne v reze pridaj aj osi“)
  for (const O of [...(t.osi || []), ...x.dreva.filter(q => q.os).map(q => q.os)]) out.push(s('path', {d: `M${bod(O[0])}L${bod(O[1])}`, class: 'rz-osa'}));
  if (x.p.typ !== 'vaznica') out.push(s('polyline', {points: (t.R || t.H).map(bod).join(' '), class: 'rz-strecha'}));
  // os súmernosti: bodkočiarka so vzorom v mm (pri približovaní nebehá), oddialená plná a slabšia
  if (os != null) { const y0 = vrch + 900, y1 = D.spodok(x) - 1100, plna = 600 * k < 12; out.push(s('path', {d: `M${X(os)} ${Y(y0)}V${Y(y1)}`, class: 'rz-sumernost' + (plna ? ' plna' : ''), 'stroke-dasharray': plna ? null : [360, 100, 40, 100].map(v => v * k).join(' ')})); }
  // výšky od vrchu steny, pri SP od vrchu pomúrnice (22. 12. používateľ: „od vrchu steny… 0,000 niekedy ani nemám zadaná“)
  const uroven = (z, nazov, xx, von, hlavna) => { const y = Y(z), x0 = von > 0 ? xx : xx - 62, zn = z - zS; return s('g', {class: 'rz-uroven' + (hlavna ? ' hlavna' : '')}, s('path', {d: `M${x0} ${y}h62`}), s('path', {d: `M${x0 + 9} ${y}l-5 -7h10z`, class: 'trojuh'}),
    text((zn > 0.5 ? '+' : zn < -0.5 ? '−' : '±') + mm(Math.abs(zn)), {x: x0 + 18, y: y - 5}), text(nazov, {x: x0 + 18, y: y + 13, class: 'nazov'})); };
  out.push(uroven(zS, sp ? 'pomúrnica' : 'vrch steny', X(S0 - 300), -1, false)); if (x.p.typ !== 'vaznica') { const R = t.R || t.H; out.push(uroven(R[R.length - 1][1], 'odkvap', X(R[R.length - 1][0] + 150), 1, true)); const H = t.H.filter(q => vrch - q[1] < 1).pop(); if (H !== t.H[t.H.length - 1]) out.push(uroven(vrch, 'najvyššie', X(H[0] + 300), 1, false)); }
  // kóty: uzly horného pásu nad strechou, dolné (alebo väznice) pod väzbou, pod nimi celková dĺžka; miesto majú pevné v modeli (mm) – pri približovaní sa voči kresbe nehýbu (22. 12. používateľ)
  const kota = (a, b, y) => s('g', {class: 'rz-kota'}, s('path', {d: `M${X(a)} ${y}H${X(b)}M${X(a) - 3} ${y + 3}l6 -6M${X(b) - 3} ${y + 3}l6 -6M${X(a)} ${y - 5}v10M${X(b)} ${y - 5}v10`}), (b - a) * k > 34 ? text(mm(b - a), {x: (X(a) + X(b)) / 2, y: y - 6}) : null);
  const retaz = (U, y) => !U.length ? [] : [S0, ...U.filter(v => v > S0 + 1 && v < S1 - 1), S1].map((v, i, A) => i ? kota(A[i - 1], v, y) : null), [hore, dolu] = D.retaze(x, vyber), dole = D.spodok(x);
  out.push(...retaz(hore, Y(vrch + KOTY.hore)), ...retaz(dolu, Y(dole - KOTY.dole)), kota(S0, S1, Y(dole - KOTY.celkova)));
  // úchopy: modré = obrys väzníka, červené = spoločné uzly výplne, svetlé = konce vybratého prúta a väznice; stred úseku menší
  if (!filter || vyber.druh) for (const q of D.uchopy(x, vyber)) out.push(s('circle', {cx: X(q.s), cy: Y(q.z), r: q.stred ? 2.4 : 3.3, class: 'rz-uzol ' + (q.pas ? 'obrys' : q.uzol ? 'spolocny' : 'volny') + (q.stred ? ' stred' : '') + (vyber.uchop === q.kluc ? ' on' : ''), 'data-uzol': q.kluc}));
  return out.filter(Boolean);
}
