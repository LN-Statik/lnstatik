// Pás pri kurzore po uzavretí obrysu strechy: Sklon → Presah → Odkvap (22. 12. používateľ: „jednoducho zadávať pri behu kreslenia“).
// Píše sa rovno číslo, Tab ďalšie, Enter hotovo, Esc zahodí obrys. Plocha medzitým ukazuje strechu presne tak, ako vznikne.
// Hodnoty sú tie isté, čo v pravom paneli (moznosti.strecha). Vlastník: tento súbor; zvonka pasStrechy(plocha, [x, y], {hodnoty() → {u, presah, vyska, nazov (od čoho sa odkvap meria)}, zmen(kluc, v), hotovo, zahod}) → {obnov(), zrus()}.
import {h} from '../spolocne/ui.js';

const POLIA = [['u', 'Sklon °', 1, 89], ['presah', 'Presah', 0, 1e5], ['vyska', 'Odkvap', -1e5, 1e5]], OKRAJ = 12, DOLE = 76;      // DOLE = miesto nad dolnou lištou

export function pasStrechy(plocha, [x, y], {hodnoty, zmen, hotovo, zahod}) {
  const uloz = (i, [k, , min, max]) => { const v = parseFloat(i.value.replace(/\s/g, '').replace('−', '-').replace(',', '.')); if (Number.isFinite(v) && v >= min && v <= max && v !== hodnoty()[k]) zmen(k, v); obnov(); };
  const V = POLIA.map(p => { const i = h('input', {inputmode: 'decimal', 'aria-label': p[1], 'data-pas': p[0], autocomplete: 'off', onfocus: () => i.select(), onchange: () => uloz(i, p)});
    i.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); uloz(i, p); hotovo(); } else if (ev.key === 'Escape') { ev.preventDefault(); zahod(); }
      else if (ev.key === 'Tab') { ev.preventDefault(); const j = (V.indexOf(i) + (ev.shiftKey ? V.length - 1 : 1)) % V.length; V[j].focus(); } }); return i; });
  const prvok = h('div', {trieda: 'zp-pas', role: 'group', 'aria-label': 'strecha'}, POLIA.map((p, j) => h('label', {}, h('span', {}, p[1]), V[j])), h('button', {type: 'button', title: 'hotovo (Enter)', 'aria-label': 'hotovo', onclick: hotovo}, '✓'));
  function obnov() { const H = hodnoty(); V[2].previousSibling.textContent = H.nazov; POLIA.forEach(([k], j) => { if (document.activeElement !== V[j] || V[j].value === '') V[j].value = String(H[k]).replace('.', ',').replace('-', '−'); }); }
  ['pointerdown', 'pointerup', 'wheel', 'dblclick'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  plocha.append(prvok); obnov();
  const r = plocha.getBoundingClientRect(); prvok.style.left = Math.max(68, Math.min(x + 16, r.width - prvok.offsetWidth - 300)) + 'px'; prvok.style.top = Math.max(52, Math.min(y + 16, r.height - prvok.offsetHeight - DOLE - OKRAJ)) + 'px';      // mimo ľavej lišty a pravého panela
  V[0].focus();
  return {obnov, zrus() { prvok.remove(); }};
}
