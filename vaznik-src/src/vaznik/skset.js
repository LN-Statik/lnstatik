// ================================================================== NASTAVENIA → SKLAD (Spoje · Styčníkové plechy · Rezivo)
// 12. 12. 2026 používateľ: „v spojoch nech sú spájacie prostriedky a kovania; z toho nech je zoznam pri symboloch; prostriedku poviem, že je na sklade –
// pri blokoch sa objavuje len to, čo máme reálne na sklade; spojiť s inventúrou“. Časom sklad v Odoo cez API (stockItem / stockQty v spkat.js).
import {lib, PR_GROUPS, prStk, setPrStk, stockItem, stockQty} from './spkat.js';
import {office, officeSave} from '../rozhranie/zadanie.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const ST = {sub: 'sp', q: '', open: null};
const SUBS = [['sp', 'Spoje'], ['pl', 'Styčníkové plechy'], ['rz', 'Rezivo']];
const nf = n => Number(n).toLocaleString('sk-SK');

function spojeHtml() {
  const L = lib(true), q = ST.q.trim().toLowerCase(), PR = Object.values(L.pr).filter(p => !q || (p.sk + ' ' + (p.hu || '')).toLowerCase().includes(q)).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true}));
  const row = p => { const x = stockItem(p), n = x ? stockQty(p) : 0, on = prStk(p);
    return `<tr><td class="sk-n">${esc(p.sk)}</td><td class="sk-i">${x ? esc(x.n || x.xl || '') : ''}</td><td class="sk-q">${x && n ? nf(n) + ' ks' : ''}</td><td class="pf-sw"><button data-stk="${esc(p.id)}" class="pf-tg${on ? ' on' : ''}">Sklad</button></td></tr>`; };
  return `<div class="sk-tb"><input class="sk-f" id="sk-q" placeholder="hľadať" value="${esc(ST.q)}"></div>` + PR_GROUPS.map(([g, n]) => { const G = PR.filter(p => p.g === g); return G.length ? `<h4 class="pf-h4">${esc(n)}</h4><div class="pf-tw"><table class="pf-t sk-t"><thead><tr><th>Prostriedok</th><th>V inventúre</th><th class="sk-q">Stav</th><th></th></tr></thead><tbody>${G.map(row).join('')}</tbody></table></div>` : ''; }).join('');
}

/* STYČNÍKOVÉ PLECHY – katalóg z hárku „Tectum plechy“ (MaterialVazniky…xlsx, stály hárok); Sortiment = Áno → kupujeme na firmu (na sklade).
   Ukladá sa do kancelárie (office().spj.plechy), nie do repozitára. Plech v projekte mimo sortimentu = chyba (kontrola – ďalší krok). */
export const plechy = () => (((office() || {}).spj || {}).plechy) || null;
function plSave(P) { const O = office(); if (!O) return; O.spj = O.spj || {pr: {}, ty: {}}; O.spj.plechy = P; officeSave(); }
async function plImport(file) { const {readSheet} = await import('./xlsxmini.js'), R = await readSheet(await file.arrayBuffer(), 'Tectum plechy');
  const hi = R.findIndex(r => (r || []).some(v => /kat\.?\s*č/i.test(String(v)))); if (hi < 0) throw new Error('V hárku chýba hlavička „Kat. č.“');
  const H = R[hi].map(v => String(v || '').toLowerCase()), ix = re => H.findIndex(h => re.test(h));
  const c = {k: ix(/kat/), n: ix(/názov/), t: ix(/hrúbka/), w: ix(/šírka/), l: ix(/dĺžka/), kg: ix(/váha/), ks: ix(/ks/), s: ix(/sortiment/)};
  const rows = R.slice(hi + 1).filter(r => r && r[c.k] !== undefined && r[c.k] !== '' && r[c.n]).map(r => ({k: String(r[c.k]), n: String(r[c.n]).trim(), t: +r[c.t] || 0, w: +r[c.w] || 0, l: +r[c.l] || 0, kg: +r[c.kg] || 0, ks: +r[c.ks] || 0, s: /^(á|a)no$/i.test(String(r[c.s] || '').trim())}));
  if (!rows.length) throw new Error('Hárok „Tectum plechy“ je prázdny'); plSave({rows, src: file.name, t: Date.now()}); return rows.length; }

function plechyHtml() { const P = plechy(), q = ST.q.trim().toLowerCase();
  const head = `<div class="sk-tb"><input class="sk-f" id="sk-q" placeholder="hľadať" value="${esc(ST.q)}"><span class="fill"></span>${P ? `<span class="sk-src">${esc(P.src || '')}</span>` : ''}<label class="sk-imp">Načítať z Excelu<input type="file" id="pl-f" accept=".xlsx,.xlsm" hidden></label></div>${ST.err ? `<p class="sk-err">${esc(ST.err)}</p>` : ''}`;
  if (!P) return head;
  const R = P.rows.map((r, i) => [r, i]).filter(([r]) => !q || (r.n + ' ' + r.k).toLowerCase().includes(q)), G = [...new Set(R.map(([r]) => r.n))];
  return head + G.map(g => `<h4 class="pf-h4">${esc(g)}</h4><div class="pf-tw"><table class="pf-t sk-t sk-pl"><thead><tr><th>Kat. č.</th><th>Rozmer</th><th>Hrúbka</th><th class="sk-q">Ks / krabica</th><th></th></tr></thead><tbody>${R.filter(([r]) => r.n === g).map(([r, i]) => `<tr><td class="sk-n">${esc(r.k)}</td><td>${[r.w, r.l].map(v => (+v).toLocaleString('sk-SK')).join(' × ')} mm</td><td class="sk-i">${(+r.t).toLocaleString('sk-SK')} mm</td><td class="sk-q">${r.ks || ''}</td><td class="pf-sw"><button data-pls="${i}" class="pf-tg${r.s ? ' on' : ''}">Sklad</button></td></tr>`).join('')}</tbody></table></div>`).join(''); }

/* REZIVO – vlastná skladová zásoba (12. 12. používateľ): nová položka = rezivo, trieda, označenie, dĺžka, počet kusov; odpis k projektu.
   office().spj.rezSk = [{id, prz, tr, oz, l, n, odp: [{zk, n, t}]}] – spoločné pre všetky zákazky. */
const rzList = () => (((office() || {}).spj || {}).rezSk) || [];
function rzSave(L) { const O = office(); if (!O) return; O.spj = O.spj || {pr: {}, ty: {}}; O.spj.rezSk = L; officeSave(); }
const curZk = () => { try { return localStorage.getItem('lnsm_vzk') || ''; } catch (e) { return ''; } };
const odpSum = r => (r.odp || []).reduce((a, o) => a + (+o.n || 0), 0);
function rezivoHtml() { const L = rzList(), zk = curZk(), q = ST.q.trim().toLowerCase();
  const R = L.map((r, i) => [r, i]).filter(([r]) => !q || [r.prz, r.tr, r.oz].join(' ').toLowerCase().includes(q));
  const inp = (i, f, v, ph, cls) => `<input data-rz="${i}" data-rf="${f}" value="${esc(v == null ? '' : v)}" placeholder="${ph}"${cls ? ` class="${cls}"` : ''}>`;
  const rows = R.map(([r, i]) => { const o = odpSum(r), z = (+r.n || 0) - o;
    return `<tr><td>${inp(i, 'prz', r.prz, '45 × 120')}</td><td>${inp(i, 'tr', r.tr, 'C24')}</td><td>${inp(i, 'oz', r.oz, '')}</td><td>${inp(i, 'l', r.l, 'mm', 'r')}</td><td>${inp(i, 'n', r.n, 'ks', 'r')}</td>
      <td class="sk-q">${o ? `<button class="sk-od" data-rzo="${i}" title="odpisy">${o} ks</button>` : ''}</td><td class="sk-q${z < 0 ? ' sk-neg' : ''}">${z} ks</td>
      <td class="sk-oa">${zk ? `<input data-rzn="${i}" type="number" min="1" step="1" placeholder="ks"><button data-rzw="${i}" title="odpísať k zákazke ${esc(zk)}">${esc(zk)}</button>` : ''}</td><td class="pf-x"><button data-rzd="${i}" title="odobrať">−</button></td></tr>`
      + (ST.open === i && (r.odp || []).length ? `<tr class="sk-odl"><td colspan="9">${r.odp.map((x, j) => `<span>${esc(x.zk)} · ${x.n} ks · ${new Date(x.t).toLocaleDateString('sk-SK')}<button data-rzx="${i}:${j}" title="zrušiť odpis">×</button></span>`).join('')}</td></tr>` : ''); }).join('');
  return `<div class="sk-tb"><input class="sk-f" id="sk-q" placeholder="hľadať" value="${esc(ST.q)}"></div><div class="pf-tw"><table class="pf-t sk-t sk-rz"><thead><tr><th>Rezivo</th><th>Trieda</th><th>Označenie</th><th class="sk-q">Dĺžka</th><th class="sk-q">Kusy</th><th class="sk-q">Odpísané</th><th class="sk-q">Zostáva</th><th>Odpísať</th><th></th></tr></thead><tbody>${rows || '<tr class="pf-em"><td colspan="9">&nbsp;</td></tr>'}</tbody></table></div><div class="pf-add"><button data-rza>+ nová položka</button></div>`; }

export function skSetHtml() {
  return `<nav class="pf-tabs pf-sub">${SUBS.map(([k, n]) => `<button data-sks="${k}" class="${ST.sub === k ? 'on' : ''}">${n}</button>`).join('')}</nav><section class="sk-sec">${ST.sub === 'sp' ? spojeHtml() : ST.sub === 'pl' ? plechyHtml() : rezivoHtml()}</section>`;
}

export function skSetWire(root, redraw) {
  root.querySelectorAll('[data-sks]').forEach(b => b.onclick = () => { ST.sub = b.dataset.sks; ST.q = ''; ST.err = ''; redraw(); });
  root.querySelectorAll('[data-pls]').forEach(b => b.onclick = () => { const P = plechy(), r = P && P.rows[+b.dataset.pls]; if (!r) return; r.s = !r.s; plSave(P); redraw(); });
  /* rezivo: úpravy, nová položka, odpis k zákazke, zrušenie odpisu */
  const L = rzList(), nm = v => { const x = String(v).replace(',', '.').trim(); return x === '' ? '' : +x || 0; };
  root.querySelectorAll('[data-rf]').forEach(el => { el.onkeydown = e => e.stopPropagation(); el.onchange = () => { const r = L[+el.dataset.rz]; if (!r) return; const f = el.dataset.rf; r[f] = f === 'l' || f === 'n' ? nm(el.value) : el.value.trim(); rzSave(L); if (f === 'n') redraw(); }; });
  { const a = root.querySelector('[data-rza]'); if (a) a.onclick = () => { L.push({id: Math.random().toString(36).slice(2, 9), prz: '', tr: 'C24', oz: '', l: '', n: '', odp: []}); rzSave(L); redraw(); const ins = root.querySelectorAll('[data-rf="prz"]'); if (ins.length) ins[ins.length - 1].focus(); }; }
  root.querySelectorAll('[data-rzd]').forEach(b => b.onclick = () => { const r = L[+b.dataset.rzd]; if (r && odpSum(r) && b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '?'; b.title = 'má odpisy – klikni znova na odobratie'; return; } L.splice(+b.dataset.rzd, 1); rzSave(L); redraw(); });
  root.querySelectorAll('[data-rzn]').forEach(el => { el.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') { const b = root.querySelector(`[data-rzw="${el.dataset.rzn}"]`); if (b) b.click(); } }; });
  root.querySelectorAll('[data-rzw]').forEach(b => b.onclick = () => { const i = +b.dataset.rzw, el = root.querySelector(`[data-rzn="${i}"]`), n = Math.round(+(el && el.value) || 0), r = L[i]; if (!r || n <= 0) { if (el) el.focus(); return; } (r.odp = r.odp || []).push({zk: curZk(), n, t: Date.now()}); rzSave(L); redraw(); });
  root.querySelectorAll('[data-rzo]').forEach(b => b.onclick = () => { const i = +b.dataset.rzo; ST.open = ST.open === i ? null : i; redraw(); });
  root.querySelectorAll('[data-rzx]').forEach(b => b.onclick = () => { const [i, j] = b.dataset.rzx.split(':').map(Number), r = L[i]; if (!r) return; r.odp.splice(j, 1); rzSave(L); redraw(); });
  { const f = root.querySelector('#pl-f'); if (f) f.onchange = async () => { const x = f.files[0]; if (!x) return; ST.err = ''; try { await plImport(x); } catch (e) { ST.err = e.message || String(e); } redraw(); }; }
  root.querySelectorAll('[data-stk]').forEach(b => b.onclick = () => { const L = lib(true), p = L.pr[b.dataset.stk]; if (p) setPrStk(p.id, !prStk(p)); redraw(); });
  const f = root.querySelector('#sk-q'); if (f) { f.onkeydown = e => e.stopPropagation(); f.oninput = () => { ST.q = f.value; const pos = f.selectionStart; redraw(); const g = root.querySelector('#sk-q'); if (g) { g.focus(); g.setSelectionRange(pos, pos); } }; }
}
