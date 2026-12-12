// ================================================================== TLAČ – tabuľa nad modelom: zoznam dokumentov vľavo (zoskupený), náhľad vpravo
// 12. 12. 2026 používateľ: „tlač má byť zoznam PDF alebo súborov, čo sa bude tlačiť alebo ukladať, a na pravej strane náhľad“.
import {vystupyView} from './vystupy.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
/* 12. 12. (2. verzia): tabuľa nad modelom; zoznam zoskupený – [kľúč, názov, formát, skupina] */
export const DOCS = [['vyk', 'Výkres spojov', 'A3', 'Výkresy'], ['p2sk', 'Sklad', 'A4', 'Spojovací materiál'], ['p2mt', 'Montáž', 'A4', 'Spojovací materiál'], ['rez', 'Výpis reziva', 'A4', 'Rezivo a plechy'], ['pl', 'Styčníkové plechy', 'A4', 'Rezivo a plechy']];
const ST = {sel: 'vyk'};

/* ctx = {R, zk, pd, pjson, bvx, panZoom} */
export function tlacView(el, ctx) {
  const G = [...new Set(DOCS.map(d => d[3]))];
  el.innerHTML = `<div class="tl"><aside class="tl-l">${G.map(g => `<div class="tl-g"><h4>${esc(g)}</h4>${DOCS.filter(d => d[3] === g).map(([k, n, f]) => `<button class="tl-i${k === ST.sel ? ' on' : ''}" data-tl="${k}"><span class="tl-pg ${f === 'A3' ? 'a3' : ''}"></span><b>${esc(n)}</b><small>${f}</small></button>`).join('')}</div>`).join('')}</aside><section class="tl-r"><div class="vzk-view tl-pv rp-a4" id="tl-pv"><div class="vzk-empty">Načítavam…</div></div></section></div>`;
  el.querySelectorAll('[data-tl]').forEach(b => b.onclick = () => { ST.sel = b.dataset.tl; tlacView(el, ctx); });
  show(el.querySelector('#tl-pv'), ctx);
}

async function show(box, ctx) {
  const k = ST.sel, R = ctx.R, P2 = await import('./plan2d.js');
  if (k === 'vyk') { await P2.plan2dSheet(box, {zk: ctx.zk, dxf: ctx.pd, meta: R.meta || {}, panZoom: ctx.panZoom}); return; }
  if (k === 'p2sk' || k === 'p2mt') { const d = await P2.plan2dData({zk: ctx.zk, dxf: ctx.pd}); if (ST.sel !== k) return;
    vystupyView(box, {R, zk: ctx.zk, meta: R.meta, types: R.types, list: [{id: k, n: DOCS.find(x => x[0] === k)[1], s: k === 'p2sk' ? 'Sklad' : 'Montáž', g: 'Spojovací', f: 'A4'}], lsKey: 'lnsm_vzk_tl', sp2: {list: d.syms.map(q => ({t: q.n, n: 1, sit: q.sit}))}, rez: d.sklad, ro: true});      /* 12. 12. používateľ: Tlač = len náhľady, množstvá pre sklad sa nastavujú v Spojoch */ return; }
  const [m, s] = await Promise.all([import('./rezivo.js'), import('./skset.js')]); if (ST.sel !== k) return;
  vystupyView(box, {R, zk: ctx.zk, meta: R.meta, types: R.types, list: [{id: 'rzv', n: DOCS.find(x => x[0] === k)[1], s: k === 'rez' ? 'Rezivo' : 'Plechy', g: '', f: 'A4'}], lsKey: 'lnsm_vzk_tl',
    rzHtml: () => k === 'rez' ? m.rezivoSheet(ctx.pjson, ctx.zk, R.meta, ctx.bvx) : m.plechySheet(ctx.pjson, ctx.zk, R.meta, s.plechy())});
}
