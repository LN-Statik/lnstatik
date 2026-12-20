// Stavebné kocky obrazovky. Text sa vkladá vždy ako text (nikdy ako HTML) – nič z dát nemôže spustiť kód v stránke.
export function h(tag, vlastnosti, ...deti) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(vlastnosti || {})) {
    if (v == null || v === false) continue;
    if (k === 'trieda') e.className = v;
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else if (k === 'text') e.textContent = v;
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  pridaj(e, deti); return e;
}
function pridaj(e, deti) { for (const d of deti.flat(Infinity)) { if (d == null || d === false) continue; e.append(d instanceof Node ? d : document.createTextNode(String(d))); } }
export function vymen(e, ...deti) { e.replaceChildren(); pridaj(e, deti); return e; }

// ikony (vlastné kreslenie, bez cudzích súborov)
const SVG = 'http://www.w3.org/2000/svg';
const IKONY = {
  koliesko: ['M10 6.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z', 'M16.4 11.6l1.4 1.1-1.6 2.8-1.7-.6a6.6 6.6 0 0 1-1.6.9l-.3 1.8H9.4l-.3-1.8a6.6 6.6 0 0 1-1.6-.9l-1.7.6-1.6-2.8 1.4-1.1a6.7 6.7 0 0 1 0-1.8L4.2 8.7l1.6-2.8 1.7.6a6.6 6.6 0 0 1 1.6-.9l.3-1.8h3.2l.3 1.8c.6.2 1.1.5 1.6.9l1.7-.6 1.6 2.8-1.4 1.1c.1.6.1 1.2 0 1.8z'],
  odhlasit: ['M8 4H4.5v12H8', 'M12.5 6.5 16 10l-3.5 3.5', 'M16 10H8'],
  spat: ['M12 5l-5 5 5 5'],
  hladat: ['M8.8 3.5a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6z', 'M12.8 12.8 16.5 16.5'],
  zamok: ['M5.5 9h9v7.5h-9z', 'M7.5 9V6.5a2.5 2.5 0 0 1 5 0V9'],
  priecinok: ['M3 5.5h5l1.5 2H17v8H3z'],
};
export function ikona(meno, velkost = 18) {
  const s = document.createElementNS(SVG, 'svg'); s.setAttribute('viewBox', '0 0 20 20'); s.setAttribute('width', velkost); s.setAttribute('height', velkost); s.setAttribute('aria-hidden', 'true');
  for (const d of IKONY[meno] || []) { const p = document.createElementNS(SVG, 'path'); p.setAttribute('d', d); s.append(p); }
  return s;
}

// QR kód ako SVG (štvorčeky, žiadne HTML z reťazca)
export function qrSvg(qr, velkost = 200) {
  const n = qr.getModuleCount(), o = 4, s = document.createElementNS(SVG, 'svg'); s.setAttribute('viewBox', `0 0 ${n + 2 * o} ${n + 2 * o}`); s.setAttribute('width', velkost); s.setAttribute('height', velkost); s.setAttribute('shape-rendering', 'crispEdges');
  const bg = document.createElementNS(SVG, 'rect'); bg.setAttribute('width', n + 2 * o); bg.setAttribute('height', n + 2 * o); bg.setAttribute('fill', '#fff'); s.append(bg);
  let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + o} ${r + o}h1v1h-1z`;
  const p = document.createElementNS(SVG, 'path'); p.setAttribute('d', d); p.setAttribute('fill', '#000'); s.append(p); return s;
}

export const datum = ms => ms ? new Date(ms).toLocaleString('sk-SK', {day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'}) : '–';

// pole na kód: prijme aj medzery / pomlčky (appka v mobile ukazuje „799 745“, pri vložení sa skopírujú) – nechá len číslice, najviac n
export function lenCisla(vstup, n = 6) { vstup.addEventListener('input', () => { const v = vstup.value.replace(/\D/g, '').slice(0, n); if (v !== vstup.value) vstup.value = v; }); return vstup; }
