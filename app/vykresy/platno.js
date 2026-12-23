// Papier na obrazovke: vrstvy listu (model/vykresy/list.js) ako SVG – tie isté tvary, z ktorých sa robí PDF. Posun a priblíženie len pohnú celým listom; vrstva, ktorá sa nezmenila, sa neprekresľuje.
//   Jednotka SVG = desatina mm papiera (malé číslo písma by prehliadač zväčšil). Pri oddialení majú čiary aspoň ČIARA_PX, aby nezmizli; na papieri a pri priblížení platí ich skutočná hrúbka.
//   Obrázok 3D pohľadu sa kreslí chvíľu: dovtedy ostane predošlý presne tam, kde bol – model na liste sa pri prepínaní častí ani nepohne (23. 12. používateľ: „3D model trošku poskakuje“).
// Vlastník: tento súbor; zvonka platno({obrazok(kľúč) → url | null}) → {prvok (svg), nahlad (skupina v px obrazovky), kresli(vrstvy, list), pohlad({k, x, y}) (k = px na mm, x, y = ľavý horný roh papiera v px), obrazky() – doplní hotové obrázky, svetlo(id) – celý obsah pohľadu aj mimo výrezu, napoveda(text)}.
import {s, vymen} from '../spolocne/ui.js';
import {kruznica, obdlznik} from '../model/vykresy/tvary.js';

const J = 10, CIARA_PX = 0.8, c = v => +(v * J).toFixed(2);
const cestaD = (L, zav) => L.map(B => B.map(([x, y], i) => (i ? 'L' : 'M') + c(x) + ' ' + c(-y)).join('') + (zav ? 'Z' : '')).join('');
const OBRAZY = new WeakMap();      // prvok image → jeho tvar
function umiestni(e, O) { for (const [k, v] of Object.entries(O ? {x: c(O.p[0]), y: c(-O.p[1] - O.v), width: c(O.s), height: c(O.v), href: O.url} : {})) if (e.getAttribute(k) !== String(v)) e.setAttribute(k, v); }
// jeden tvar ako prvok SVG (os Y sa otočí)
function tvarSvg(q, obrazok) {
  if (q.cesty) { const ciara = q.w > 0 && q.f, e = s('path', {d: cestaD(q.cesty, q.zav), fill: q.v || 'none', stroke: ciara ? q.f : null, class: ciara || q.spodok ? (ciara ? 'vk-c' : '') + (q.rovne ? ' rovne' : '') + (q.spodok ? ' vk-spodok' : '') : null, 'stroke-dasharray': ciara && q.vz ? q.vz.map(c).join(' ') : null}); if (ciara) e.style.setProperty('--w', c(q.w)); return e; }
  if (q.t != null) { const e = s('text', {x: c(q.p[0]), y: c(-q.p[1]), 'font-size': c(q.em), 'font-weight': q.rez, fill: q.f, 'text-anchor': q.zar === 'stred' ? 'middle' : q.zar === 'vpravo' ? 'end' : null, transform: q.u ? `rotate(${(-q.u * 180 / Math.PI).toFixed(3)} ${c(q.p[0])} ${c(-q.p[1])})` : null}); e.textContent = q.t; return e; }
  const e = s('image', {preserveAspectRatio: 'none', 'data-obraz': q.obraz}); OBRAZY.set(e, q); umiestni(e, obrazok(q)); return e;
}
export function platno({obrazok}) {
  const papier = s('rect', {class: 'vk-papier'}), tien = [3, 6, 10].map(d => s('rect', {class: 'vk-tien', rx: d * J / 5})), rohy = s('defs', {}), vrstvy = s('g', {class: 'vk-vrstvy'}), napoveda = s('text', {class: 'vk-napoveda', 'text-anchor': 'middle'}), list = s('g', {class: 'vk-list'}, ...tien, papier, vrstvy, napoveda), nahlad = s('g', {class: 'vk-nahlad'}), prvok = s('svg', {class: 'vk-obr'}, rohy, list, nahlad);
  const G = new Map(); let H = 0, S = 0, stupen = null, posledne = new Map(), rozsvietene = null;      // G: id → {orezane (tvary), g, telo, vrch, orez}
  // hotový obrázok, inak posledný na svojom mieste (pri zmene mierky zväčšený s ňou)
  const obr = (id, q) => { const url = obrazok(q.obraz); if (url) posledne.set(id, {url, m: q.m, p: q.p, s: q.s, v: q.v}); const O = posledne.get(id); if (!O) return null; const k = O.m / q.m; return {url: O.url, p: O.p.map(x => x * k), s: O.s * k, v: O.v * k}; };
  function vrstva(v) {
    let e = G.get(v.id); if (!e) { e = {g: s('g', {'data-id': v.id}), telo: s('g', {id: 'vk-t-' + v.id}), vrch: s('g', {}), klip: null}; e.svetlo = s('use', {href: '#vk-t-' + v.id, class: 'vk-svetlo'}); e.g.append(e.telo, e.vrch); G.set(v.id, e); }
    e.g.setAttribute('transform', `translate(${c(v.o[0])} ${c(H - v.o[1])})`); if (e.orezane !== v.orezane) { e.orezane = v.orezane; e.telo.replaceChildren(...(v.orezane || []).map(q => tvarSvg(q, o => obr(v.id, o)))); }
    if (v.orez) { const r = v.orez.r; if (!e.klip) { e.klip = s('clipPath', {id: 'vk-o-' + v.id}, s('path', {})); rohy.append(e.klip); } e.klip.firstChild.setAttribute('d', cestaD([v.orez.kruh ? kruznica([(r[0] + r[2]) / 2, (r[1] + r[3]) / 2], (r[2] - r[0]) / 2) : obdlznik(r)], true)); if (!e.obal) { e.obal = s('g', {'clip-path': `url(#vk-o-${v.id})`}); e.g.prepend(e.obal); e.obal.append(e.telo); } }
    else if (e.obal) { e.g.prepend(e.telo); e.obal.remove(); e.obal = null; e.klip.remove(); e.klip = null; }
    if (rozsvietene === v.id) { if (!e.svetlo.isConnected) e.g.prepend(e.svetlo); } else e.svetlo.remove(); vymen(e.vrch, v.T.map(q => tvarSvg(q, o => obr(v.id, o)))); return e.g;
  }
  return {
    prvok, nahlad,
    kresli(L, l) { H = l.v; S = l.s; for (const [e, d] of [[papier, 0], ...tien.map((t, i) => [t, [3, 6, 10][i]])]) for (const [k, v] of Object.entries({x: -d * 0.5, y: -d * 0.2, width: l.s + d, height: l.v + d})) e.setAttribute(k, c(v)); const ids = new Set(L.map(v => v.id)); for (const [id, e] of G) if (!ids.has(id)) { e.g.remove(); if (e.klip) e.klip.remove(); G.delete(id); posledne.delete(id); }
      L.forEach((v, i) => { const g = vrstva(v); if (vrstvy.childNodes[i] !== g) vrstvy.insertBefore(g, vrstvy.childNodes[i] || null); }); },
    pohlad({k, x, y}) { list.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(k / J).toFixed(5)})`); const n = Math.round(4 * Math.log2(k)); if (n !== stupen) { stupen = n; list.style.setProperty('--min', (CIARA_PX * J / k).toFixed(3)); } },
    obrazky() { for (const [id, e] of G) for (const i of e.g.querySelectorAll('image')) umiestni(i, obr(id, OBRAZY.get(i))); },
    svetlo(id) { rozsvietene = id; }, vycisti() { for (const e of G.values()) { e.g.remove(); if (e.klip) e.klip.remove(); } G.clear(); posledne.clear(); },
    napoveda(t) { napoveda.textContent = t || ''; if (t) { napoveda.setAttribute('x', c(S / 2)); napoveda.setAttribute('y', c(H / 2)); napoveda.setAttribute('font-size', c(5)); } },
  };
}
