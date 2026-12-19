// ================================================================== NASTAVENIA → SKLAD (Spoje · Styčníkové plechy · Rezivo)
// 12. 12. 2026 používateľ: „v spojoch nech sú spájacie prostriedky a kovania; z toho nech je zoznam pri symboloch; prostriedku poviem, že je na sklade –
// pri blokoch sa objavuje len to, čo máme reálne na sklade; spojiť s inventúrou“. Časom sklad v Odoo cez API (stockItem / stockQty v spkat.js).
import {lib, PR_GROUPS, prStk, setPrStk, stockItem, stockQty, savePr} from '../spoje/spkat.js';
import {office, officeSave} from '../../spolocne/zadanie.js';
import {PLECHY0} from '../spoje/plechy0.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const ST = {sub: 'sp', q: '', open: null, og: new Set()};
/* 12. 12. používateľ: skupiny pri otvorení zbalené (pri hľadaní otvorené), nadpis skupiny ostane hore pri posúvaní – vždy vidno, kde som */
const gOpen = k => !!ST.q.trim() || ST.og.has(k);
const gHead = (k, n, c, o) => `<button class="sk-gh${o ? ' on' : ''}" data-skg="${esc(k)}"><i>${o ? '▾' : '▸'}</i>${esc(n)}<em>${c}</em></button>`;
export const skReset = () => { ST.og = new Set(); ST.newRz = null; };
const SUBS = [['sp', 'Spoje'], ['pl', 'Styčníkové plechy'], ['rz', 'Rezivo']];
const nf = n => Number(n).toLocaleString('sk-SK');

function spojeHtml() {
  const L = lib(true), q = ST.q.trim().toLowerCase(), PR = Object.values(L.pr).filter(p => !q || (p.sk + ' ' + (p.hu || '')).toLowerCase().includes(q)).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true}));
  const row = p => { const x = stockItem(p), n = x ? stockQty(p) : 0, on = prStk(p);
    return `<tr><td class="sk-n">${esc(p.sk)}</td><td class="sk-hu"><input data-prhu="${esc(p.id)}" value="${esc(p.hu || '')}" placeholder="chýba – výstup HU bude po slovensky"></td><td class="sk-i">${x ? esc(x.n || x.xl || '') : ''}</td><td class="sk-q">${x && n ? nf(n) + ' ks' : ''}</td><td class="pf-sw"><button data-stk="${esc(p.id)}" class="pf-tg${on ? ' on' : ''}">Sklad</button></td></tr>`; };
  return `<div class="sk-tb"><input class="sk-f" id="sk-q" placeholder="hľadať" value="${esc(ST.q)}"></div>` + PR_GROUPS.map(([g, n]) => { const G = PR.filter(p => p.g === g), o = gOpen('s' + g); return G.length ? `${gHead('s' + g, n, G.length, o)}${o ? '' : '<!--'}<div class="pf-tw"><table class="pf-t sk-t"><thead><tr><th>Prostriedok</th><th>Maďarsky</th><th>V inventúre</th><th class="sk-q">Stav</th><th></th></tr></thead><tbody>${G.map(row).join('')}</tbody></table></div>${o ? '' : '-->'}` : ''; }).join('');
}

/* STYČNÍKOVÉ PLECHY – stály sklad v appke (12. 12. používateľ: „nemajú sa načítavať z Excelu, celý sortiment preniesť sem a tu nastavovať“).
   Základ = katalóg PLECHY0 (prenesený z hárku „Tectum plechy“); úpravy (sortiment, nové / zmenené / odobraté plechy) v office().spj.plechy.
   Sortiment = kupujeme na firmu; plech v projekte mimo sortimentu = chyba (report Plechy). */
export const plechy = () => { const P = (((office() || {}).spj || {}).plechy); if (P && P.rows && !P.src) return P;      /* starý import z Excelu (src) sa nahradí katalógom */
  return {rows: PLECHY0.map(([k, n, t, w, l, ks, so]) => ({k, n, t, w, l, ks, s: !!so}))}; };
function plSave(P) { const O = office(); if (!O) return; O.spj = O.spj || {pr: {}, ty: {}}; O.spj.plechy = {rows: P.rows, t: Date.now()}; officeSave(); }

function plechyHtml() { const P = plechy(), q = ST.q.trim().toLowerCase();
  const R = P.rows.map((r, i) => [r, i]).filter(([r]) => !q || (r.n + ' ' + r.k).toLowerCase().includes(q)), G = [...new Set(P.rows.map(r => r.n))].filter(g => R.some(([r]) => r.n === g));
  const inp = (i, f, v, cls) => `<input data-pli="${i}" data-plf="${f}" value="${esc(v == null ? '' : v)}"${cls ? ` class="${cls}"` : ''}>`;
  return `<div class="sk-tb"><input class="sk-f" id="sk-q" placeholder="hľadať" value="${esc(ST.q)}"></div>` + G.map(g => { const o = gOpen('p' + g), nR = R.filter(([r]) => r.n === g).length; return `${gHead('p' + g, g, nR, o)}${o ? '' : '<!--'}<div class="pf-tw"><table class="pf-t sk-t sk-pl"><thead><tr><th>Kat. č.</th><th class="sk-q">Šírka</th><th class="sk-q">Dĺžka</th><th class="sk-q">Hrúbka</th><th class="sk-q">Ks / krabica</th><th></th><th></th></tr></thead><tbody>${R.filter(([r]) => r.n === g).map(([r, i]) => `<tr><td>${inp(i, 'k', r.k)}</td><td>${inp(i, 'w', r.w, 'r')}</td><td>${inp(i, 'l', r.l, 'r')}</td><td>${inp(i, 't', r.t, 'r')}</td><td>${inp(i, 'ks', r.ks, 'r')}</td><td class="pf-sw"><button data-pls="${i}" class="pf-tg${r.s ? ' on' : ''}">Sklad</button></td><td class="pf-x"><button data-pld="${i}" title="odobrať">−</button></td></tr>`).join('')}</tbody></table></div><div class="pf-add"><button data-pla="${esc(g)}">+ plech ${esc(g)}</button></div>${o ? '' : '-->'}`; }).join('')
    + `<div class="sk-tb sk-nt" id="sk-nt"><input class="sk-f" id="pl-nt" placeholder="nový typ plechu (napr. GNA20)"><button data-plt>Pridať typ</button></div>`; }

/* REZIVO – vlastná skladová zásoba (12. 12. používateľ): nová položka = rezivo, trieda, označenie, dĺžka, počet kusov; odpis k projektu.
   office().spj.rezSk = [{id, prz, tr, oz, l, n, odp: [{zk, n, t}]}] – spoločné pre všetky zákazky. */
const rzList = () => (((office() || {}).spj || {}).rezSk) || [];
function rzSave(L) { const O = office(); if (!O) return; O.spj = O.spj || {pr: {}, ty: {}}; O.spj.rezSk = L; officeSave(); }
const curZk = () => { try { return localStorage.getItem('lnsm_vzk') || ''; } catch (e) { return ''; } };
const odpSum = r => (r.odp || []).reduce((a, o) => a + (+o.n || 0), 0);
function rezivoHtml() { const L = rzList(), zk = curZk(), q = ST.q.trim().toLowerCase();
  const R = L.map((r, i) => [r, i]).filter(([r]) => !q || [r.prz, r.tr, r.oz].join(' ').toLowerCase().includes(q));
  const inp = (i, f, v, ph, cls) => `<input data-rz="${i}" data-rf="${f}" value="${esc(v == null ? '' : v)}" placeholder="${ph}"${cls ? ` class="${cls}"` : ''}>`;
  const rowH = ([r, i]) => { const o = odpSum(r), z = (+r.n || 0) - o;
    return `<tr><td>${inp(i, 'prz', r.prz, '45 × 120')}</td><td>${inp(i, 'tr', r.tr, 'C24')}</td><td>${inp(i, 'oz', r.oz, '')}</td><td>${inp(i, 'l', r.l, 'mm', 'r')}</td><td>${inp(i, 'n', r.n, 'ks', 'r')}</td>
      <td class="sk-q">${o ? `<button class="sk-od" data-rzo="${i}" title="odpisy">${o} ks</button>` : ''}</td><td class="sk-q${z < 0 ? ' sk-neg' : ''}">${z} ks</td>
      <td class="sk-oa">${zk ? `<input data-rzn="${i}" type="number" min="1" step="1" placeholder="ks"><button data-rzw="${i}" title="odpísať k zákazke ${esc(zk)}">${esc(zk)}</button>` : ''}</td><td class="pf-x"><button data-rzd="${i}" title="odobrať">−</button></td></tr>`
      + (ST.open === i && (r.odp || []).length ? `<tr class="sk-odl"><td colspan="9">${r.odp.map((x, j) => `<span>${esc(x.zk)} · ${x.n} ks · ${new Date(x.t).toLocaleDateString('sk-SK')}<button data-rzx="${i}:${j}" title="zrušiť odpis">×</button></span>`).join('')}</td></tr>` : ''); };
  /* 12. 12. používateľ: prázdny sklad = len „+ nová položka“ (žiadna prázdna tabuľka); položky v skupinách podľa rozmeru, pri otvorení zbalené */
  if (!L.length) return `<div class="sk-empty"><button data-rza>+ nová položka</button></div>`;
  const head = '<thead><tr><th>Rezivo</th><th>Trieda</th><th>Označenie</th><th class="sk-q">Dĺžka</th><th class="sk-q">Kusy</th><th class="sk-q">Odpísané</th><th class="sk-q">Zostáva</th><th>Odpísať</th><th></th></tr></thead>';
  const G = [...new Set(R.map(([r]) => r.prz || '–'))].sort((a, b) => a.localeCompare(b, 'sk', {numeric: true}));
  return `<div class="sk-tb"><input class="sk-f" id="sk-q" placeholder="hľadať" value="${esc(ST.q)}"></div>` + G.map(g => { const M = R.filter(([r]) => (r.prz || '–') === g), o = gOpen('r' + g) || M.some(([, i]) => i === ST.newRz);
    return `${gHead('r' + g, g, M.length, o)}${o ? `<div class="pf-tw"><table class="pf-t sk-t sk-rz">${head}<tbody>${M.map(rowH).join('')}</tbody></table></div>` : ''}`; }).join('') + `<div class="pf-add"><button data-rza>+ nová položka</button></div>`; }

export function skSetHtml() {
  return `<nav class="pf-tabs pf-sub">${SUBS.map(([k, n]) => `<button data-sks="${k}" class="${ST.sub === k ? 'on' : ''}">${n}</button>`).join('')}</nav><section class="sk-sec">${ST.sub === 'sp' ? spojeHtml() : ST.sub === 'pl' ? plechyHtml() : rezivoHtml()}</section>`;
}

export function skSetWire(root, redraw) {
  root.querySelectorAll('[data-prhu]').forEach(i => { i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); }; i.onchange = () => { const p = lib(true).pr[i.dataset.prhu]; if (!p) return; savePr(Object.assign({}, p, {hu: i.value.trim()})); }; });      /* 12. 12.: maďarský názov pre výstupy HU */
  root.querySelectorAll('[data-skg]').forEach(b => b.onclick = () => { const k = b.dataset.skg; if (ST.og.has(k)) ST.og.delete(k); else ST.og.add(k); redraw(); });
  /* nový typ plechu – len keď je zoznam posunutý úplne na dno */
  { const nt = root.querySelector('#sk-nt'), sc = nt && nt.closest('.ap-scr'); if (nt && sc) { const f = () => { nt.classList.toggle('vis', sc.scrollHeight > sc.clientHeight + 4 && sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4); }; sc.addEventListener('scroll', f, {passive: true}); f(); } }
  root.querySelectorAll('[data-sks]').forEach(b => b.onclick = () => { ST.sub = b.dataset.sks; ST.q = ''; ST.og = new Set(); ST.err = ''; redraw(); });
  /* plechy: sortiment, úprava, nový plech v type, nový typ, odobratie */
  { const P = plechy(), num = v => { const x = String(v).replace(',', '.').trim(); return x === '' ? 0 : +x || 0; };
    root.querySelectorAll('[data-pls]').forEach(b => b.onclick = () => { const r = P.rows[+b.dataset.pls]; if (!r) return; r.s = !r.s; plSave(P); redraw(); });
    root.querySelectorAll('[data-plf]').forEach(el => { el.onkeydown = e => e.stopPropagation(); el.onchange = () => { const r = P.rows[+el.dataset.pli], f = el.dataset.plf; if (!r) return; r[f] = f === 'k' ? el.value.trim() : num(el.value); plSave(P); }; });
    root.querySelectorAll('[data-pld]').forEach(b => b.onclick = () => { P.rows.splice(+b.dataset.pld, 1); plSave(P); redraw(); });
    const addIn = n => { let at = -1; P.rows.forEach((r, j) => { if (r.n === n) at = j; }); P.rows.splice(at < 0 ? P.rows.length : at + 1, 0, {k: '', n, t: 1, w: 0, l: 0, ks: 0, s: true}); plSave(P); redraw(); const ins = [...root.querySelectorAll('[data-plf="k"]')].filter(x => P.rows[+x.dataset.pli] && P.rows[+x.dataset.pli].n === n); if (ins.length) ins[ins.length - 1].focus(); };
    root.querySelectorAll('[data-pla]').forEach(b => b.onclick = () => addIn(b.dataset.pla));
    { const t = root.querySelector('#pl-nt'), b = root.querySelector('[data-plt]'); if (t && b) { t.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') b.click(); }; b.onclick = () => { const n = t.value.trim().toUpperCase(); if (n) addIn(n); }; } } }
  /* rezivo: úpravy, nová položka, odpis k zákazke, zrušenie odpisu */
  const L = rzList(), nm = v => { const x = String(v).replace(',', '.').trim(); return x === '' ? '' : +x || 0; };
  root.querySelectorAll('[data-rf]').forEach(el => { el.onkeydown = e => e.stopPropagation(); el.onchange = () => { const r = L[+el.dataset.rz]; if (!r) return; const f = el.dataset.rf; r[f] = f === 'l' || f === 'n' ? nm(el.value) : el.value.trim(); rzSave(L); if (f === 'n') redraw(); }; });
  { const a = root.querySelector('[data-rza]'); if (a) a.onclick = () => { L.push({id: Math.random().toString(36).slice(2, 9), prz: '', tr: 'C24', oz: '', l: '', n: '', odp: []}); ST.newRz = L.length - 1; rzSave(L); redraw(); const ins = root.querySelectorAll('[data-rf="prz"]'); if (ins.length) ins[ins.length - 1].focus(); }; }
  root.querySelectorAll('[data-rzd]').forEach(b => b.onclick = () => { const r = L[+b.dataset.rzd]; if (r && odpSum(r) && b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '?'; b.title = 'má odpisy – klikni znova na odobratie'; return; } L.splice(+b.dataset.rzd, 1); rzSave(L); redraw(); });
  root.querySelectorAll('[data-rzn]').forEach(el => { el.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') { const b = root.querySelector(`[data-rzw="${el.dataset.rzn}"]`); if (b) b.click(); } }; });
  root.querySelectorAll('[data-rzw]').forEach(b => b.onclick = () => { const i = +b.dataset.rzw, el = root.querySelector(`[data-rzn="${i}"]`), n = Math.round(+(el && el.value) || 0), r = L[i]; if (!r || n <= 0) { if (el) el.focus(); return; } (r.odp = r.odp || []).push({zk: curZk(), n, t: Date.now()}); rzSave(L); redraw(); });
  root.querySelectorAll('[data-rzo]').forEach(b => b.onclick = () => { const i = +b.dataset.rzo; ST.open = ST.open === i ? null : i; redraw(); });
  root.querySelectorAll('[data-rzx]').forEach(b => b.onclick = () => { const [i, j] = b.dataset.rzx.split(':').map(Number), r = L[i]; if (!r) return; r.odp.splice(j, 1); rzSave(L); redraw(); });
  root.querySelectorAll('[data-stk]').forEach(b => b.onclick = () => { const L = lib(true), p = L.pr[b.dataset.stk]; if (p) setPrStk(p.id, !prStk(p)); redraw(); });
  const f = root.querySelector('#sk-q'); if (f) { f.onkeydown = e => e.stopPropagation(); f.oninput = () => { ST.q = f.value; const pos = f.selectionStart; redraw(); const g = root.querySelector('#sk-q'); if (g) { g.focus(); g.setSelectionRange(pos, pos); } }; }
}
