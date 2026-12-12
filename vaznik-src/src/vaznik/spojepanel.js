// ================================================================== SPOJE – okno v strede nad stmaveným modelom (tlačidlo Spoje v hlavičke) + úzky súhrn v 2D
// 12. 12. 2026 používateľ: „v spojoch bude všetko – čo sa musí robiť, vypisovať či nastavovať pre spoje; prehľad na prvú šupu“.
// Varianty z 12. 12.: hlavička Spoje = okno v strede, model stmavený (04); v 2D ikona dole = úzky súhrn vpravo (06) – materiál so skladom a použité bloky.
// Bez zbytočných textov: symbol, kód, počet, zloženie; popis symbolu len v title.
import {lib, typeList, saveType, isSeedType, resetType, GROUPS, PR_GROUPS, prStk, stockItem, stockQty} from './spkat.js';
import {symIcoL} from './spui.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const nf = n => Number(n).toLocaleString('sk-SK');
const ST = {all: false};

/* materiál zákazky = Σ (počet symbolov × množstvo na symbol); C = {typ: počet} */
export function spojeMat(C) { const L = lib(true), need = {};
  typeList(L).forEach(t => { const n = C[t.id] || 0; if (n) (t.it || []).forEach(q => { need[q.pr] = (need[q.pr] || 0) + n * (+q.n || 0); }); });
  return Object.entries(need).map(([id, n]) => { const p = L.pr[id] || {id, sk: id}, x = L.pr[id] && stockItem(p), q = x ? stockQty(p) : null;
    return {id, n, sk: p.sk, q, st: q == null ? 'na' : q >= n ? 'ok' : 'bad'}; }).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true})); }
/* 12. 12. používateľ „čo je to červené?“ – namiesto čísla zo skladu len bodka: zelená = sklad stačí, červená = nestačí; číslo v title */
const matHtml = M => M.length ? M.map(m => `<div class="sj-m ${m.st}" title="${esc(m.sk)}${m.q == null ? ' · nie je v sklade' : ' · na sklade ' + nf(m.q)}"><b>${nf(m.n)}</b><span>${esc(m.sk)}</span><i></i></div>`).join('') : '<div class="sj-e">–</div>';

/* ÚZKY SÚHRN (2D, ikona dole): materiál so skladom + použité bloky */
export function spojeSumHtml(C) { const L = lib(true), U = typeList(L).filter(t => C[t.id]);
  return `<div class="sj-sum"><h4>Materiál</h4>${matHtml(spojeMat(C))}<h4>Bloky</h4><div class="sj-bl">${U.map(t => `<span title="${esc(t.id + (t.sk ? ' · ' + t.sk : ''))}">${symIcoL(t, 20)}<b>${esc(t.id)}</b><i>${C[t.id]}</i></span>`).join('') || '<div class="sj-e">–</div>'}</div></div>`; }

async function counts(cx) { const P2 = await import('./plan2d.js'), d = await P2.plan2dData({zk: cx.zk, dxf: cx.pd}), C = {};
  d.syms.forEach(q => { C[q.n] = (C[q.n] || 0) + 1; }); return C; }

/* OKNO SPOJE: vľavo bloky so zložením (úprava priamo v riadku), vpravo materiál zákazky so skladom */
export async function spojeView(el, cx, redo, close) {
  const C = await counts(cx), L = lib(true), T = typeList(L), PR = Object.values(L.pr).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true}));
  const opts = cur => PR_GROUPS.map(([g, n]) => { const G = PR.filter(p => p.g === g && (p.id === cur || prStk(p))); return G.length ? `<optgroup label="${esc(n)}">${G.map(p => `<option value="${esc(p.id)}"${p.id === cur ? ' selected' : ''}>${esc(p.sk)}</option>`).join('')}</optgroup>` : ''; }).join('') + (cur && !L.pr[cur] ? `<option value="${esc(cur)}" selected>${esc(cur)}</option>` : '');
  const row = t => { const n = C[t.id] || 0;
    return `<div class="sj-r${n ? '' : ' z'}" title="${esc(t.sk || '')}"><span class="sj-i">${symIcoL(t, 22)}</span><b class="sj-k">${esc(t.id)}</b><span class="sj-n">${n ? n + '×' : ''}</span>
      <span class="sj-z">${(t.it || []).map((q, i) => `<span class="sj-c"><input data-jn="${esc(t.id)}:${i}" type="number" min="1" step="1" value="${esc(q.n)}" style="width:${String(q.n).length + 1.2}ch"><span class="sj-p">${esc((L.pr[q.pr] || {}).sk || q.pr)}<select data-jp="${esc(t.id)}:${i}">${opts(q.pr)}</select></span><button data-jd="${esc(t.id)}:${i}" title="odobrať">×</button></span>`).join('')}<button class="sj-a" data-ja="${esc(t.id)}" title="pridať materiál">+</button>${t.own && isSeedType(t.id) ? `<button class="sj-a" data-jr="${esc(t.id)}" title="pôvodné zloženie">↺</button>` : ''}</span></div>`; };
  const list = L2 => GROUPS.map(([g, n]) => { const G = L2.filter(t => t.g === g); return G.length ? `<div class="sj-g"><h5>${esc(n)}</h5>${G.map(row).join('')}</div>` : ''; }).join('');
  const used = T.filter(t => C[t.id]), rest = T.filter(t => !C[t.id]);
  el.innerHTML = `<div class="sj-w"><header class="sj-h"><b>Spoje</b><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header>
    <div class="sj-b2"><section class="ap-scr sj-l">${list(used) || '<div class="sj-e">–</div>'}${rest.length ? `<button class="sj-more" data-jall>${ST.all ? 'Skryť ostatné' : 'Ostatné'} · ${rest.length}</button>${ST.all ? list(rest) : ''}` : ''}</section>
    <aside class="sj-rt"><h4>Materiál</h4>${matHtml(spojeMat(C))}</aside></div></div>`;
  const ty = id => L.ty[id], its = t => (t.it || []).map(q => Object.assign({}, q)), put = (t, it) => { saveType(Object.assign({}, t, {it}), false); redo(); };
  const ref = s => { const [id, i] = s.split(':'); return [ty(id), +i]; };
  el.querySelectorAll('[data-jp]').forEach(s => s.onchange = () => { const [t, i] = ref(s.dataset.jp), a = its(t); a[i].pr = s.value; put(t, a); });
  el.querySelectorAll('[data-jn]').forEach(s => { s.onkeydown = e => e.stopPropagation(); s.onchange = () => { const [t, i] = ref(s.dataset.jn), a = its(t); a[i].n = Math.max(1, Math.round(+s.value || 1)); put(t, a); }; });
  el.querySelectorAll('[data-jd]').forEach(b => b.onclick = () => { const [t, i] = ref(b.dataset.jd), a = its(t); a.splice(i, 1); put(t, a); });
  el.querySelectorAll('[data-ja]').forEach(b => b.onclick = () => { const t = ty(b.dataset.ja), a = its(t), p = a.length ? a[a.length - 1].pr : ((PR.find(prStk) || PR[0] || {}).id); put(t, a.concat([{pr: p, n: 1}])); });
  el.querySelectorAll('[data-jr]').forEach(b => b.onclick = () => { resetType(b.dataset.jr); redo(); });
  { const m = el.querySelector('[data-jall]'); if (m) m.onclick = () => { ST.all = !ST.all; redo(); }; }
  { const x = el.querySelector('[data-jx]'); if (x && close) x.onclick = close; }
}
