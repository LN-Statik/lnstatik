// Stavebné kocky obrazovky. Text sa vkladá vždy ako text (nikdy ako HTML) – nič z dát nemôže spustiť kód v stránke.
// Vzhľad prevzatý zo starej appky (logo LN, vrstevnice v pozadí, ikony) – prepísaný načisto, bez HTML z reťazca.
export function h(tag, vlastnosti, ...deti) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(vlastnosti || {})) {
    if (v == null || v === false) continue;
    if (k === 'trieda') e.className = v;
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else if (k === 'text') e.textContent = v;
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  if (tag === 'button') e.addEventListener('click', ev => { if (ev.detail) e.blur(); });      // po kliku myšou patria klávesy znova ploche a okolo tlačidla neostane rámček (pri klávesnici áno)
  pridaj(e, deti); return e;
}
function pridaj(e, deti) { for (const d of deti.flat(Infinity)) { if (d == null || d === false) continue; e.append(d instanceof Node ? d : document.createTextNode(String(d))); } }
export function vymen(e, ...deti) { e.replaceChildren(); pridaj(e, deti); return e; }

// SVG prvky
const SVG = 'http://www.w3.org/2000/svg';
export function s(tag, vlastnosti, ...deti) { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(vlastnosti || {})) if (v != null) e.setAttribute(k, String(v)); for (const d of deti) if (d) e.append(d); return e; }

// ikony 24×24, ťah (rovnaké ako v starej appke)
const IKONY = {
  koliesko: ['M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z', 'M19.4 13.6l1.6 1.2-1.9 3.3-1.9-.7a7.6 7.6 0 0 1-1.9 1.1l-.3 2H11l-.3-2a7.6 7.6 0 0 1-1.9-1.1l-1.9.7-1.9-3.3 1.6-1.2a7.7 7.7 0 0 1 0-2.2L5 10.2l1.9-3.3 1.9.7c.6-.5 1.2-.8 1.9-1.1l.3-2h3.8l.3 2c.7.3 1.3.6 1.9 1.1l1.9-.7 1.9 3.3-1.6 1.2c.1.7.1 1.5 0 2.2z'],
  odhlasit: ['M10 5H5v14h5', 'M15 8l4 4-4 4', 'M19 12H10'],
  hladat: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'M20 20l-4-4'],
  priecinok: ['M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z'],
  oko: ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
  spat: ['M14 6l-6 6 6 6'],
  zavriet: ['M6.5 6.5l11 11', 'M17.5 6.5l-11 11'],
  plus: ['M12 5v14', 'M5 12h14'],
  kos: ['M5 7h14', 'M9.5 7V4.8h5V7', 'M7 7l.8 12.2h8.4L17 7', 'M10.3 10.5V16', 'M13.7 10.5V16'],
};
export function ikona(meno, velkost = 18) {
  return s('svg', {viewBox: '0 0 24 24', width: velkost, height: velkost, 'aria-hidden': 'true', class: 'ik'}, ...(IKONY[meno] || []).map(d => s('path', {d})));
}
// plný zámok (prihlásenie)
export const zamok = () => s('svg', {viewBox: '0 0 24 24', class: 'zamok', 'aria-hidden': 'true'}, s('path', {d: 'M7 10V7a5 5 0 0110 0v3h1a1 1 0 011 1v9a1 1 0 01-1 1H6a1 1 0 01-1-1v-9a1 1 0 011-1h1zm2 0h6V7a3 3 0 00-6 0v3z'}));

// logo LN (sivé L, vínové N)
let logoN = 0;
export function logo(vyska = 14) {
  const id = 'lnorez' + (++logoN);
  return s('svg', {viewBox: '15.7 0 59.8 40', height: vyska, width: Math.round(vyska * 1.5), class: 'logo', 'aria-hidden': 'true'},
    s('clipPath', {id}, s('path', {d: 'M-10 -10 H200 V50 H-10 Z M53 44 L40.8 25 L200 25 L200 50 Z', 'clip-rule': 'evenodd'})),
    s('path', {'clip-path': `url(#${id})`, d: 'M19.7 0 V28 Q19.7 36 27.7 36 H60', fill: 'none', stroke: '#5E646B', 'stroke-width': 8}),
    s('path', {d: 'M35.5 28 V11 Q35.5 4 42 4 Q45 4 47 7 L64.5 32.5 Q67 36 70 36 Q71.5 36 71.5 33 V0', fill: 'none', stroke: '#AA4256', 'stroke-width': 8, 'stroke-linejoin': 'round'}));
}

// pozadie – jemné vrstevnice (dve skupiny)
export function pozadie() {
  const g = s('g', {fill: 'none', stroke: 'currentColor'});
  for (const [cx, cy] of [[260, 220], [1200, 700]]) for (let k = 0; k < 16; k++) {
    const p = []; for (let i = 0; i <= 360; i += 4) { const a = i * Math.PI / 180, r = 40 + k * 34 + 18 * Math.sin(a * 3 + k * .45) + 10 * Math.sin(a * 5 - k * .8); p.push(Math.round(cx + r * Math.cos(a) * 1.3) + ',' + Math.round(cy + r * Math.sin(a) * .85)); }
    g.append(s('polygon', {points: p.join(' '), 'stroke-opacity': k % 5 ? .028 : .05}));
  }
  return h('div', {trieda: 'pozadie', 'aria-hidden': 'true'}, s('svg', {viewBox: '0 0 1440 900', preserveAspectRatio: 'xMidYMid slice'}, g));
}

// QR kód ako SVG (štvorčeky, žiadne HTML z reťazca)
export function qrSvg(qr, velkost = 200) {
  const n = qr.getModuleCount(), o = 4; let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + o} ${r + o}h1v1h-1z`;
  return s('svg', {viewBox: `0 0 ${n + 2 * o} ${n + 2 * o}`, width: velkost, height: velkost, 'shape-rendering': 'crispEdges'}, s('rect', {width: n + 2 * o, height: n + 2 * o, fill: '#fff'}), s('path', {d, fill: '#000'}));
}

export const datum = ms => ms ? new Date(ms).toLocaleString('sk-SK', {day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'}) : '–';

// pole na kód: prijme aj medzery / pomlčky (appka v mobile ukazuje „799 745“, pri vložení sa skopírujú) – nechá len číslice, najviac n
export function lenCisla(vstup, n = 6) { vstup.addEventListener('input', () => { const v = vstup.value.replace(/\D/g, '').slice(0, n); if (v !== vstup.value) vstup.value = v; }); return vstup; }
