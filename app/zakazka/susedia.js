// Vzdialenosti vybratého prvku priamo na ploche, v 2D aj 3D: na každej strane číslo k susedovi (pri krove aj po okraj strechy) a „+“ na nový kus.
//   Klik na číslo = napíš inú vzdialenosť a Enter (prvok sa posunie). Klik na + (alebo rovno číslo z klávesnice na strane, kde je kurzor) = pás Vzdialenosť · Počet a pri susedovi 1 až 5 kusov rovnomerne medzi nimi; nové kusy sú hneď bledo vidno, uloží ich Enter.
//   Do vzdialenosti sa dá napísať aj rad ako v rozostupe: 5x900, 1000 5x840.
// Vlastník: tento súbor; zvonka susediaNaPloche(plocha, {S, m3, O (okolieVybrateho.js), vybrany() → id | null, naObrazovku([x, y, z]), predvolena(id, druhá strana, q) → mm, vyber(ids)}) → {obnov(), umiestni(), ciary() → [[A, B]…], nahlad() (bledé nové kusy, kým je pás otvorený), pis(znak, [x, y]) → bool, zavri(), zrus()}.
import {h} from '../spolocne/ui.js';
import {vzdialenosti, rovnomerne} from './kopieVedla.js';
import {skalar, odcitaj, plus} from '../model/rovina.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), cislo = t => parseFloat(t.replace(/\s/g, '').replace(',', '.')), MEDZI = [1, 2, 3, 4, 5], OKRAJ = 12, DOLE = 76;      // DOLE = miesto nad dolnou lištou (px)
export function susediaNaPloche(plocha, {S, m3, O, vybrany, naObrazovku, predvolena, vyber}) {
  let L = [], kluc = '', pise = null, pas = null;      // L = [{…sused, tl}], pise = strana (kľúč), ktorej číslo sa prepisuje, pas = {id, q (strana), d (k susedovi) | null, polia, N (náhľad)}
  const box = h('div', {trieda: 'zp-presahy zp-sus'}); plocha.append(box); const m = () => S.p.model;
  const stop = (e, T) => T.forEach(t => e.addEventListener(t, ev => ev.stopPropagation(), {passive: true})); stop(box, ['pointerdown', 'pointerup', 'dblclick']);

  function pole(id, q) {      // prepísanie vzdialenosti
    const teraz = String(Math.round(q.d)), hotovo = uloz => { if (pise !== q.k) return; pise = null; kluc = ''; const v = cislo(e.value); if (uloz && v >= 0 && Math.abs(v - q.d) > 0.5) S.zmen(M => O.posun(M, id, q, v)); else obnov(); };
    const e = h('input', {value: teraz, inputmode: 'decimal', 'aria-label': 'vzdialenosť', 'data-sused': q.k, onblur: () => hotovo(true)}); e.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter' || ev.key === 'Escape') { ev.preventDefault(); hotovo(ev.key === 'Enter'); } }); return e;
  }
  const prepis = q => { pise = q.k; kluc = ''; obnov(); const e = box.querySelector('input'); if (e) { e.focus(); e.select(); } };
  const skupina = (id, q) => h('div', {trieda: q.kopia ? '' : 'zp-len'}, pise === q.k ? pole(id, q) : h('button', {type: 'button', 'data-sused': q.k, title: (q.id ? 'k najbližšiemu na tejto strane' : 'po okraj strechy') + ' – klikni a napíš', onclick: () => prepis(q)}, mm(q.d)),
    q.kopia && h('button', {type: 'button', trieda: 'zp-plus', 'data-pridaj': q.k, title: 'nový kus na tejto strane', 'aria-label': 'nový kus na tejto strane', onclick: ev => otvor(id, q, ev)}, '+'));
  function obnov() {
    const id = vybrany(), X = id ? O.okolo(id) : [], k = X.length ? id + JSON.stringify(X) + pise : ''; if (pas && pas.id !== id) zavri(); if (!id) pise = null; if (k === kluc) return umiestni(); kluc = k;
    L = X.map(q => ({...q, tl: skupina(id, q)})); box.replaceChildren(...L.map(q => q.tl)); umiestni();
  }
  function umiestni() { for (const {A, B, tl} of L) { const [a, b] = [A, B].map(naObrazovku); tl.style.transform = `translate(${((a[0] + b[0]) / 2).toFixed(1)}px,${((a[1] + b[1]) / 2).toFixed(1)}px) translate(-50%,-50%)`; } }

  // pás s novými kusmi; naproti = tá istá miera na druhej strane
  const naproti = q => L.find(x => x !== q && (x.v && q.v ? skalar(x.v, q.v) < -0.99 : x.k === -q.k)) || null;
  function otvor(id, q, ev, text = null) {
    zavri(); const v = h('input', {inputmode: 'decimal', value: text || String(Math.round(predvolena(id, naproti(q), q))), 'aria-label': 'Vzdialenosť', autocomplete: 'off', 'data-kopia': 'vzdialenost'}), n = h('input', {inputmode: 'numeric', value: '1', 'aria-label': 'Počet', autocomplete: 'off', 'data-kopia': 'pocet'});
    const cipy = q.id ? h('div', {trieda: 'zp-medzi'}, h('span', {}, 'Rovnomerne medzi'), MEDZI.map(i => h('button', {type: 'button', 'data-medzi': i, title: i + ' ks po ' + mm(q.d / (i + 1)), onpointerenter: () => navrhni(rovnomerne(q.d, i)), onpointerleave: podlaPoli, onclick: () => { navrhni(rovnomerne(q.d, i)); uloz(false); }}, String(i)))) : null;
    const prvok = h('div', {trieda: 'zp-pas zp-kopie', role: 'group', 'aria-label': 'nový kus'}, [[v, 'Vzdialenosť'], [n, 'Počet']].map(([e, t]) => h('label', {}, h('span', {}, t), e)), h('button', {type: 'button', title: 'hotovo (Enter)', 'aria-label': 'hotovo', 'data-kopia-hotovo': '', onclick: () => uloz(true)}, '✓'), cipy);
    stop(prvok, ['pointerdown', 'pointerup', 'wheel', 'dblclick']); prvok.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); uloz(true); } else if (e.key === 'Escape') { e.preventDefault(); zavri(); } }); [v, n].forEach(e => { e.addEventListener('input', podlaPoli); e.addEventListener('focus', () => { if (!text) e.select(); }); });
    plocha.append(prvok); pas = {id, q, d: q.id ? q.d : null, prvok, v, n, N: null}; const r = plocha.getBoundingClientRect(), [x, y] = ev ? [ev.clientX - r.left, ev.clientY - r.top] : naObrazovku(q.B); prvok.style.left = Math.max(68, Math.min(x + 16, r.width - prvok.offsetWidth - 300)) + 'px'; prvok.style.top = Math.max(52, Math.min(y + 16, r.height - prvok.offsetHeight - DOLE - OKRAJ)) + 'px';      // mimo ľavej lišty a pravého panela
    podlaPoli(); v.focus(); if (text) v.setSelectionRange(text.length, text.length);
  }
  const podlaPoli = () => { if (pas) navrhni(vzdialenosti(pas.v.value, cislo(pas.n.value))); };
  function navrhni(D) { if (!pas) return; pas.N = D && D.every(d => d >= 1) ? O.kopie(pas.id, pas.q, D) : null; nahlad(); }
  function nahlad() { if (pas) m3.docasne(pas.N && pas.N.prvky, pas.N ? pas.N.ids : [], null, true); }
  // po pridaní vo vzdialenosti ostane vybratý posledný nový kus (dá sa hneď pokračovať), po rovnomernom rozdelení ten pôvodný
  function uloz(novy) { const {N, id} = pas || {}; if (!N) return; zavri(); S.zmen(M => { M.prvky = N.prvky; }); vyber([novy ? N.ids[N.ids.length - 1] : id]); }
  function zavri() { if (!pas) return; pas.prvok.remove(); pas = null; m3.docasne(null); }

  return {obnov, umiestni, nahlad, zavri, ciary: () => L.map(q => [q.A, q.B]),
    // číslo z klávesnice platí na strane, kde je kurzor: nový kus, alebo (komín, otvor, stena) iná vzdialenosť
    pis(znak, K) { const id = vybrany(), p = id && L.length && m().prvky.find(q => q.id === id); if (!p || !K) return false; const S0 = p.b ? plus(p.a, odcitaj(p.b, p.a), 0.5) : p.a, smer = q => { const e = odcitaj(q.B, q.A), l = Math.hypot(e[0], e[1]) || 1; return skalar(odcitaj(K, S0), e) / l; }, q = L.reduce((a, b) => smer(b) > smer(a) ? b : a); if (smer(q) <= 0) return false;
      if (q.kopia) otvor(id, q, null, znak); else { prepis(q); const e = box.querySelector('input'); if (e) { e.value = znak; e.setSelectionRange(1, 1); } } return true; },
    zrus() { zavri(); box.remove(); }};
}
