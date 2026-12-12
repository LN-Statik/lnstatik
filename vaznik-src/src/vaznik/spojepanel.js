// ================================================================== SPOJE – okno v strede nad stmaveným modelom (tlačidlo Spoje v hlavičke) + úzky súhrn v 2D
// 12. 12. 2026 používateľ: „v spojoch bude všetko – čo sa musí robiť, vypisovať či nastavovať pre spoje; prehľad na prvú šupu“.
// Varianty z 12. 12.: hlavička Spoje = okno v strede, model stmavený (04); v 2D ikona dole = úzky súhrn vpravo (06) – materiál so skladom a použité bloky.
// Bez zbytočných textov: symbol, kód, počet, zloženie; popis symbolu len v title.
import {lib, typeList, saveType, isSeedType, resetType, GROUPS, prStk, stockItem, stockQty} from './spkat.js';
import {symIcoL} from './spui.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const nf = n => Number(n).toLocaleString('sk-SK');
const ST = {all: false, sel: null, anim: false};
export const spojeSel = id => { ST.sel = id; ST.anim = true; };      /* otvorí okno so zložením bloku (po položení nového detailu) */

/* materiál zákazky = Σ (počet symbolov × množstvo na symbol); C = {typ: počet} */
export function spojeMat(C) { const L = lib(true), need = {};
  typeList(L).forEach(t => { const n = C[t.id] || 0; if (n) (t.it || []).forEach(q => { need[q.pr] = (need[q.pr] || 0) + n * (+q.n || 0); }); });
  return Object.entries(need).map(([id, n]) => { const p = L.pr[id] || {id, sk: id}, x = L.pr[id] && stockItem(p), q = x ? stockQty(p) : null;
    return {id, n, sk: p.sk, q, st: q == null ? 'na' : q >= n ? 'ok' : 'bad'}; }).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true})); }
/* 12. 12. používateľ: stav z inventúry sa tu neukazuje (ani čísla, ani farby) – len potreba zákazky */
const matHtml = M => M.length ? M.map(m => `<div class="sj-m" title="${esc(m.sk)}"><b>${nf(m.n)}</b><span>${esc(m.sk)}</span></div>`).join('') : '<div class="sj-e">–</div>';

/* ÚZKY SÚHRN (2D, ikona dole): materiál so skladom + použité bloky */
export function spojeSumHtml(C) { const L = lib(true), U = typeList(L).filter(t => C[t.id]);
  return `<div class="sj-sum"><h4>Materiál</h4>${matHtml(spojeMat(C))}<h4>Bloky</h4><div class="sj-bl">${U.map(t => `<span title="${esc(t.id + (t.sk ? ' · ' + t.sk : ''))}">${symIcoL(t, 20)}<b>${esc(t.id)}</b><i>${C[t.id]}</i></span>`).join('') || '<div class="sj-e">–</div>'}</div></div>`; }

async function counts(cx, withSk) { const P2 = await import('./plan2d.js'), d = await P2.plan2dData({zk: cx.zk, dxf: cx.pd}), C = {};
  d.syms.forEach(q => { C[q.n] = (C[q.n] || 0) + 1; }); return withSk ? {C, sk: d.sklad || {}, set: P2.setSklad} : C; }

/* OKNO SPOJE (12. 12. používateľ: K4b, ale len malé okno pri bloku „so šmrncom“): zoznam blokov jedným riadkom textu,
   klik na blok = malé okno vedľa neho; materiál rozdelený Kovanie · Spojovací · Doplnky, každá časť s vlastným + */
const SEC = [['kov', 'Kovanie'], ['sp', 'Spojovací'], ['dop', 'Doplnky']];
export async function spojeView(el, cx, redo, close) {
  const {C, sk: SK, set: setSk} = await counts(cx, true), L = lib(true), T = typeList(L), PR = Object.values(L.pr).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true}));
  const opt = (g, cur) => PR.filter(p => p.g === g && (p.id === cur || prStk(p))).map(p => `<option value="${esc(p.id)}"${p.id === cur ? ' selected' : ''}>${esc(p.sk)}</option>`).join('');
  const sum = t => (t.it || []).map(q => `${q.n}× ${esc((L.pr[q.pr] || {}).sk || q.pr)}`).join('<i>·</i>');
  const row = t => { const n = C[t.id] || 0;
    return `<div class="sj-r${n ? '' : ' z'}${ST.sel === t.id ? ' on' : ''}" data-jrow="${esc(t.id)}" title="${esc(t.sk || '')}"><span class="sj-i">${symIcoL(t, 22)}</span><b class="sj-k">${esc(t.proj ? '#' + t.num : t.id)}</b><span class="sj-n">${n ? n + '×' : ''}</span><span class="sj-t">${sum(t) || '<em>–</em>'}</span></div>`; };
  const list = L2 => GROUPS.map(([g, n]) => { const G = L2.filter(t => t.g === g); return G.length ? `<div class="sj-g"><h5>${esc(n)}</h5>${G.map(row).join('')}</div>` : ''; }).join('');
  const used = T.filter(t => C[t.id]), rest = T.filter(t => !C[t.id]);
  const t = ST.sel && L.ty[ST.sel], n = t ? C[t.id] || 0 : 0;
  const pop = t ? `<div class="sj-pop${ST.anim ? ' in' : ''}" id="sj-pop"><div class="sj-ph"><span class="sj-pi">${symIcoL(t, 34)}</span><div><b>${esc(t.proj ? 'Detail ' + t.num : t.id)}</b><small>${n ? n + '× v projekte' : 'nie je v projekte'}</small></div><button class="sj-px" data-jpx title="zavrieť">×</button></div>
    ${SEC.map(([g, gn]) => { const I = (t.it || []).map((q, i) => [q, i]).filter(([q]) => ((L.pr[q.pr] || {}).g || 'sp') === g);
      return `<div class="sj-s"><div class="sj-sh"><span>${gn}</span><label class="sj-sa" title="pridať – ${gn.toLowerCase()}">+<select data-jag="${g}"><option value="" selected hidden></option>${opt(g, '')}</select></label></div>
        ${I.map(([q, i]) => `<div class="sj-q"><input data-jn="${esc(t.id)}:${i}" type="number" min="1" step="1" value="${esc(q.n)}"><span class="sj-p">${esc((L.pr[q.pr] || {}).sk || q.pr)}<select data-jp="${esc(t.id)}:${i}">${opt((L.pr[q.pr] || {}).g || 'sp', q.pr)}</select></span>${n ? `<em>${n * (+q.n || 0)}</em>` : ''}<button data-jd="${esc(t.id)}:${i}" title="odobrať">×</button></div>`).join('')}</div>`; }).join('')}
    ${t.own && isSeedType(t.id) ? `<button class="sj-rs" data-jr="${esc(t.id)}">↺ pôvodné zloženie</button>` : ''}</div>` : '';
  ST.anim = false;
  el.innerHTML = `<div class="sj-w"><header class="sj-h"><b>Spoje</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header>
    <div class="sj-b2"><section class="ap-scr sj-l" id="sj-l">${ST.all ? `<button class="sj-more on" data-jall><span>Aktuálne v projekte · ${used.length}</span><i>▴</i></button>${list(rest)}` : `${list(used) || '<div class="sj-e">–</div>'}${rest.length ? `<button class="sj-more" data-jall><span>Ostatné · ${rest.length}</span><i>▾</i></button>` : ''}`}${pop}</section>
    <aside class="sj-rt sj-skl"><h4>Do skladu</h4>${(() => { const M = spojeMat(C), kv = M.find(m => /^konvex/i.test(m.sk)), R = M.map(m => [m.id, m.sk, m.n]).concat(kv ? [['plyn', 'Plyn', Math.ceil(kv.n / 1250)]] : []);      /* 12. 12. používateľ: počet pre sklad (s rezervou) sa nastavuje tu, Tlač je len náhľad; plyn = 1 náplň / 1250 konvexov */
      return R.length ? R.map(([id, nm, n]) => `<div class="sj-m sj-mk" title="${esc(nm)}"><b>${nf(n)}</b><span>${esc(nm)}</span><input data-jsk="${esc(id)}" value="${esc(SK[id] != null ? String(SK[id]) : '')}" placeholder="${nf(n)}"></div>`).join('') : '<div class="sj-e">–</div>'; })()}</aside></div></div>`;
  /* poloha okna: vedľa kliknutého bloku, za jeho textom; nevyjde zo zoznamu */
  const P = el.querySelector('#sj-pop'), LS = el.querySelector('#sj-l');
  if (P && t) { const r = el.querySelector(`[data-jrow="${t.id}"]`); if (r) { const tx = r.querySelector('.sj-t'), x = Math.min(r.offsetLeft + Math.max(260, tx.offsetLeft + Math.min(tx.scrollWidth, 380) + 24), LS.clientWidth - P.offsetWidth - 16);
    let y = r.offsetTop - 10; const maxY = LS.scrollTop + LS.clientHeight - P.offsetHeight - 12; if (y > maxY) y = Math.max(LS.scrollTop + 8, maxY); P.style.left = Math.max(16, x) + 'px'; P.style.top = y + 'px'; } }
  const ty = id => L.ty[id], its = q => (q.it || []).map(z => Object.assign({}, z)), put = (q, it) => { if (q.proj) import('./plan2d.js').then(m => { m.setProjType(q.id, it); redo(); }); else { saveType(Object.assign({}, q, {it}), false); redo(); } };      /* detail projektu sa ukladá pri zákazke */
  const ref = s => { const [id, i] = s.split(':'); return [ty(id), +i]; };
  el.querySelectorAll('[data-jrow]').forEach(r => r.onclick = ev => { ev.stopPropagation(); const k = r.dataset.jrow; ST.anim = ST.sel !== k; ST.sel = ST.sel === k ? null : k; redo(); });
  if (P) P.onclick = ev => ev.stopPropagation();
  if (LS) LS.onclick = () => { if (ST.sel) { ST.sel = null; redo(); } };
  el.querySelectorAll('[data-jpx]').forEach(b => b.onclick = () => { ST.sel = null; redo(); });
  el.querySelectorAll('[data-jp]').forEach(s => s.onchange = () => { const [q, i] = ref(s.dataset.jp), a = its(q); a[i].pr = s.value; put(q, a); });
  el.querySelectorAll('[data-jn]').forEach(s => { s.onkeydown = e => e.stopPropagation(); s.onchange = () => { const [q, i] = ref(s.dataset.jn), a = its(q); a[i].n = Math.max(1, Math.round(+s.value || 1)); put(q, a); }; });
  el.querySelectorAll('[data-jd]').forEach(b => b.onclick = () => { const [q, i] = ref(b.dataset.jd), a = its(q); a.splice(i, 1); put(q, a); });
  el.querySelectorAll('[data-jag]').forEach(s => s.onchange = () => { if (!s.value || !t) return; put(t, its(t).concat([{pr: s.value, n: 1}])); });
  el.querySelectorAll('[data-jr]').forEach(b => b.onclick = () => { resetType(b.dataset.jr); redo(); });
  { const m = el.querySelector('[data-jall]'); if (m) m.onclick = ev => { ev.stopPropagation(); ST.all = !ST.all; ST.sel = null; const sc = el.querySelector('.ap-scr'); if (sc) sc.scrollTop = 0; redo(); }; }
  el.querySelectorAll('[data-jsk]').forEach(i => { i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); }; i.onchange = () => { const v = i.value.trim(); setSk(i.dataset.jsk, v === '' ? null : /^\d+$/.test(v) ? +v : v); }; });
  { const x = el.querySelector('[data-jx]'); if (x && close) x.onclick = close; }
}
