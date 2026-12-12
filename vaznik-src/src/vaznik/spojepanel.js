// ================================================================== SPOJE – tabuľa nad modelom (tlačidlo Spoje v strede hlavičky)
// 12. 12. 2026 používateľ: „v spojoch bude všetko – čo sa musí robiť, vypisovať či nastavovať pre spoje; nie ako nastavenia programu,
// niečo nestandardné prispôsobené appke, aby som mal na prvú šupu prehľad o všetkom“. Zloženie symbolu sa presunulo sem z Nastavení.
// Hore bilancia materiálu zákazky (potreba ↔ sklad), pod ňou symboly: počet v zákazke a zloženie na jeden symbol (úprava priamo v riadku).
import {lib, typeList, saveType, isSeedType, resetType, GROUPS, PR_GROUPS, symSvgT, prStk, stockItem, stockQty} from './spkat.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const nf = n => Number(n).toLocaleString('sk-SK');
const ST = {all: false};
const ico = t => `<svg viewBox="-12 -12 24 24" width="26" height="26">${symSvgT(t, 0, 0, 9)}</svg>`;

/* počty symbolov v zákazke (2D pôdorys) – vždy čerstvé, po úpravách v 2D sedia hneď */
async function counts(cx) { const P2 = await import('./plan2d.js'), d = await P2.plan2dData({zk: cx.zk, dxf: cx.pd}), C = {};
  d.syms.forEach(q => { C[q.n] = (C[q.n] || 0) + 1; }); return C; }

export async function spojeView(el, cx, redo) {
  if (!el.firstChild) el.innerHTML = '<div class="ap-scr"><div class="vzk-empty">Načítavam…</div></div>';
  const C = await counts(cx), L = lib(true), T = typeList(L), PR = Object.values(L.pr).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true}));
  /* bilancia: materiál zákazky = Σ (počet symbolov × množstvo na symbol) */
  const need = {}; T.forEach(t => { const n = C[t.id] || 0; if (n) (t.it || []).forEach(q => { need[q.pr] = (need[q.pr] || 0) + n * (+q.n || 0); }); });
  const bal = Object.entries(need).map(([id, n]) => { const p = L.pr[id] || {id, sk: id}, x = L.pr[id] && stockItem(p), q = x ? stockQty(p) : null;
    const st = q == null ? 'na' : q >= n ? 'ok' : 'bad';
    return `<div class="sj-b ${st}"><b>${nf(n)}</b><span>${esc(p.sk)}</span><small>${q == null ? (prStk(p) ? 'sklad' : 'mimo skladu') : 'sklad ' + nf(q)}</small></div>`; }).join('');
  const opts = cur => PR_GROUPS.map(([g, n]) => { const G = PR.filter(p => p.g === g && (p.id === cur || prStk(p))); return G.length ? `<optgroup label="${esc(n)}">${G.map(p => `<option value="${esc(p.id)}"${p.id === cur ? ' selected' : ''}>${esc(p.sk)}</option>`).join('')}</optgroup>` : ''; }).join('') + (cur && !L.pr[cur] ? `<option value="${esc(cur)}" selected>${esc(cur)} (chýba)</option>` : '');
  const row = t => { const n = C[t.id] || 0;
    return `<tr class="${n ? '' : 'sj-0'}"><td class="sj-i">${ico(t)}</td><td class="sj-k"><b>${esc(t.id)}</b><small>${esc(t.sk || '')}</small></td><td class="sj-n">${n ? '×' + n : ''}</td>
      <td><div class="sj-z">${(t.it || []).map((q, i) => `<span class="sj-c"><input data-jn="${esc(t.id)}:${i}" type="number" min="1" step="1" value="${esc(q.n)}"><select data-jp="${esc(t.id)}:${i}">${opts(q.pr)}</select><button data-jd="${esc(t.id)}:${i}" title="odobrať">×</button></span>`).join('')}<button class="sj-a" data-ja="${esc(t.id)}" title="pridať materiál">+</button>${t.own && isSeedType(t.id) ? `<button class="sj-rs" data-jr="${esc(t.id)}" title="vrátiť pôvodné zloženie">↺</button>` : ''}</div></td></tr>`; };
  const used = T.filter(t => C[t.id]), rest = T.filter(t => !C[t.id]);
  const tab = list => GROUPS.map(([g, n]) => { const G = list.filter(t => t.g === g); return G.length ? `<tbody><tr class="sj-g"><th colspan="4">${esc(n)}</th></tr>${G.map(row).join('')}</tbody>` : ''; }).join('');
  el.innerHTML = `<div class="ap-scr sj"><div class="sj-bal">${bal || '<div class="sj-b na"><span>V zákazke zatiaľ nie sú symboly</span></div>'}</div>
    <table class="sj-t">${tab(used)}</table>
    ${rest.length ? `<button class="sj-more${ST.all ? ' on' : ''}" data-jall>Ostatné symboly · ${rest.length}</button>${ST.all ? `<table class="sj-t">${tab(rest)}</table>` : ''}` : ''}</div>`;
  /* úpravy zloženia – platí pre všetky zákazky (knižnica kancelárie), bez novej verzie */
  const ty = id => L.ty[id], its = t => (t.it || []).map(q => Object.assign({}, q)), put = (t, it) => { saveType(Object.assign({}, t, {it}), false); redo(); };
  const ref = s => { const [id, i] = s.split(':'); return [ty(id), +i]; };
  el.querySelectorAll('[data-jp]').forEach(s => s.onchange = () => { const [t, i] = ref(s.dataset.jp), a = its(t); a[i].pr = s.value; put(t, a); });
  el.querySelectorAll('[data-jn]').forEach(s => { s.onkeydown = e => e.stopPropagation(); s.onchange = () => { const [t, i] = ref(s.dataset.jn), a = its(t); a[i].n = Math.max(1, Math.round(+s.value || 1)); put(t, a); }; });
  el.querySelectorAll('[data-jd]').forEach(b => b.onclick = () => { const [t, i] = ref(b.dataset.jd), a = its(t); a.splice(i, 1); put(t, a); });
  el.querySelectorAll('[data-ja]').forEach(b => b.onclick = () => { const t = ty(b.dataset.ja), a = its(t), p = a.length ? a[a.length - 1].pr : ((PR.find(prStk) || PR[0] || {}).id); put(t, a.concat([{pr: p, n: 1}])); });
  el.querySelectorAll('[data-jr]').forEach(b => b.onclick = () => { resetType(b.dataset.jr); redo(); });
  { const m = el.querySelector('[data-jall]'); if (m) m.onclick = () => { ST.all = !ST.all; redo(); }; }
}
