// ================================================================== NASTAVENIA → SPOJE: zloženie symbolu (čo patrí k jednému symbolu)
// 12. 12. 2026 používateľ: „potrebujem niekde vedieť zadať, aký typ / aké typy spojovacieho materiálu patria k jednému symbolu“ – variant 1:
// karta Spoje v Nastaveniach vedľa Reziva; zoznam symbolov vľavo, zloženie vpravo; platí pre všetky zákazky (knižnica kancelárie, saveType).
import {lib, typeList, saveType, isSeedType, resetType, GROUPS, PR_GROUPS, symSvgT, prStk} from './spkat.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const ST = {sel: null};
const ico = t => `<svg viewBox="-12 -12 24 24" width="20" height="20">${symSvgT(t, 0, 0, 9)}</svg>`;

export function spSetHtml() {
  const L = lib(true), T = typeList(L); if (!ST.sel || !L.ty[ST.sel]) ST.sel = T[0] && T[0].id;
  const t = L.ty[ST.sel], PR = Object.values(L.pr).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true}));
  const opts = cur => PR_GROUPS.map(([g, n]) => { const G = PR.filter(p => p.g === g && (p.id === cur || prStk(p))); return G.length ? `<optgroup label="${esc(n)}">${G.map(p => `<option value="${esc(p.id)}"${p.id === cur ? ' selected' : ''}>${esc(p.sk)}</option>`).join('')}</optgroup>` : ''; }).join('') + (cur && !L.pr[cur] ? `<option value="${esc(cur)}" selected>${esc(cur)} (chýba)</option>` : '');
  const list = GROUPS.map(([g, n]) => { const G = T.filter(x => x.g === g); return G.length ? `<div class="ss-gb">${G.map(x => `<button class="ss-li${x.id === ST.sel ? ' on' : ''}" data-ss="${esc(x.id)}">${ico(x)}<b>${esc(x.id)}</b><span>${esc(n)}</span></button>`).join('')}</div>` : ''; }).join('');
  const rows = t ? (t.it || []).map((q, i) => `<div class="ss-row"><select data-sp="${i}">${opts(q.pr)}</select><input data-sn="${i}" type="number" min="1" step="1" value="${esc(q.n)}"><span class="ss-x">×</span><button class="ss-del" data-sd="${i}" title="odobrať">−</button></div>`).join('') : '';
  return `<div class="ss"><div class="ss-l">${list}</div><div class="ss-r">${t ? `<div class="ss-h">${ico(t)}<b>${esc(t.id)}</b><span>${esc(t.sk || '')}</span>${t.own && isSeedType(t.id) ? '<button class="ss-rs" data-srs title="vrátiť pôvodné zloženie">pôvodné</button>' : ''}</div>
    <div class="ss-cap">Na jeden symbol</div>${rows || '<div class="ss-em">&nbsp;</div>'}<button class="ss-add" data-sa>+ pridať materiál</button>` : ''}</div></div>`;
}

export function spSetWire(root, redraw) {
  const L = lib(true), t = L.ty[ST.sel];
  const save = it => { saveType(Object.assign({}, t, {it}), false); redraw(); };      /* bez novej verzie – zmena platí hneď vo všetkých zákazkách (štandard firmy) */
  root.querySelectorAll('[data-ss]').forEach(b => b.onclick = () => { ST.sel = b.dataset.ss; redraw(); });
  if (!t) return;
  const it = () => (t.it || []).map(q => Object.assign({}, q));
  root.querySelectorAll('[data-sp]').forEach(s => s.onchange = () => { const a = it(); a[+s.dataset.sp].pr = s.value; save(a); });
  root.querySelectorAll('[data-sn]').forEach(s => { s.onkeydown = e => e.stopPropagation(); s.onchange = () => { const v = Math.max(1, Math.round(+s.value || 1)), a = it(); a[+s.dataset.sn].n = v; save(a); }; });
  root.querySelectorAll('[data-sd]').forEach(b => b.onclick = () => { const a = it(); a.splice(+b.dataset.sd, 1); save(a); });
  const ad = root.querySelector('[data-sa]'); if (ad) ad.onclick = () => { const p = (Object.values(L.pr).find(prStk) || Object.values(L.pr)[0] || {}).id; save(it().concat([{pr: (t.it && t.it.length ? t.it[t.it.length - 1].pr : p), n: 1}])); };
  const rs = root.querySelector('[data-srs]'); if (rs) rs.onclick = () => { resetType(t.id); redraw(); };
}
