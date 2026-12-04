// Predpony prvkov (dohoda od 4. 12.): skratky kusov a zoznam „OSB, BSH, KVH“. Uložené spoločne v Tectume (S.items.vazpfx), mimo Tectumu v prehliadači.
// Predpona = úvodné písmená označenia, porovnáva sa presne („P“ zahrnie P1, P2 – nie PM1 ani PN1), veľké a malé písmená sa nerozlišujú.
const ROWS0 = [
  ['GL', 1, 1, 'Rebrík', 'Létra'], ['K', 1, 0, 'Krokva', 'Szarufa'], ['N', 1, 1, 'Námetok', 'Fióktartó'], ['NK', 1, 0, 'Nárožná krokva', 'Élszarufa'],
  ['OF', 1, 0, 'Okapová fošňa', 'Ereszpalló'], ['P', 1, 0, 'Prievlak', 'Áthidaló'], ['PN', 1, 1, 'Nárožák', 'Élgerenda'], ['S', 1, 0, 'Stĺp', 'Oszlop'],
  ['T', 1, 1, 'Priamopásový väzník', 'Párhuzamos övű rácsostartó'], ['V', 1, 1, 'Hlavný väzník', 'Fő rácsostartó'], ['W', 1, 1, 'Zavetrovací väzník', 'Szélmerevítő'],
  ['PM', 0, 0, 'Prievlak montáž', 'Áthidaló – szerelés'], ['SM', 0, 0, 'Stĺp montáž', 'Oszlop – szerelés'], ['HK', 0, 0, 'Hrebeňová krokva', 'Gerincszarufa – szerelés'],
  ['UK', 0, 0, 'Úžlabová krokva', 'Vápaszarufa – szerelés'], ['PK', 0, 0, 'Pomocná krokva', 'Segédszarufa – szerelés'], ['O', 0, 0, 'Okapová fošňa montáž', 'Ereszpalló - szerelés'],
  ['PP', 0, 0, 'Pomocná pomúrnica', 'Segédtalpszelemen – szerelés']];
export const PFX0 = {rows: ROWS0.map(([p, pila, vyr, n, hu]) => ({p, pila: !!pila, vyr: !!vyr, n, hu})), rez: ['PM', 'SM']};
const LSK = 'lnsvz_pfx';
const par = () => { try { return window.parent !== window && window.parent.SKLD && window.parent.SKLD.vazPfxGet ? window.parent.SKLD : null; } catch (e) { return null; } };
let CUR = null;
const norm = d => d && Array.isArray(d.rows) ? {rows: d.rows.map(r => ({p: String(r.p || '').toUpperCase().trim(), pila: !!r.pila, vyr: !!r.vyr, n: r.n || '', hu: r.hu || ''})).filter(r => r.p), rez: (d.rez || []).map(s => String(s).toUpperCase())} : null;
export function pfxGet() {
  if (CUR) return CUR;
  let d = null; const P = par();
  try { d = norm(P ? P.vazPfxGet() : null); } catch (e) { d = null; }
  if (!d) { try { d = norm(JSON.parse(localStorage.getItem(LSK) || 'null')); } catch (e) { d = null; } }
  return (CUR = d || JSON.parse(JSON.stringify(PFX0)));
}
function pfxSave(d) {
  CUR = norm(d); const P = par();
  try { if (P && P.vazPfxSave) P.vazPfxSave(CUR); else localStorage.setItem(LSK, JSON.stringify(CUR)); } catch (e) { console.warn('predpony', e); }
  try { (pfxSave.cb || []).forEach(f => f(CUR)); } catch (e) { /* nič */ }
}
export const onPfx = f => { (pfxSave.cb = pfxSave.cb || []).push(f); };
// predpona označenia: úvodné písmená (aj s diakritikou), veľkými
export const lettersOf = mk => ((String(mk || '').trim().match(/^[A-Za-zÁ-ž]+/) || [''])[0]).toUpperCase();
export const pfxOf = mk => { const l = lettersOf(mk); return l && pfxGet().rows.some(r => r.p === l) ? l : ''; };

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const yn = (v, k, i, ed) => ed ? `<select data-f="${k}" data-i="${i}"><option value="1"${v ? ' selected' : ''}>Áno</option><option value="0"${v ? '' : ' selected'}>Nie</option></select>` : (v ? 'Áno' : 'Nie');

// okno nastavení (ozubené koliesko vedľa Podkladov)
export function pfxDialog(host) {
  const root = host.ownerDocument.createElement('div'); root.className = 'pf-ov'; host.appendChild(root);
  let D = JSON.parse(JSON.stringify(pfxGet())), ed = false, dirty = false; const del = new Set();
  const close = () => { if (dirty && !confirm('Zmeny v skratkách nie sú uložené. Zavrieť bez uloženia?')) return; root.remove(); };
  const draw = () => {
    const rows = D.rows.map((r, i) => `<tr class="${del.has(i) ? 'del' : ''}"><td class="pf-p">${ed && r._new ? `<input data-f="p" data-i="${i}" value="${esc(r.p)}" maxlength="6">` : `<b>${esc(r.p)}</b>`}</td>
      <td>${yn(r.pila, 'pila', i, ed)}</td><td>${yn(r.vyr, 'vyr', i, ed)}</td>
      <td>${ed ? `<input data-f="n" data-i="${i}" value="${esc(r.n)}">` : esc(r.n)}</td><td>${ed ? `<input data-f="hu" data-i="${i}" value="${esc(r.hu)}" placeholder="Rácsostartó">` : esc(r.hu || 'Rácsostartó')}</td>
      ${ed ? `<td class="pf-x"><button data-del="${i}" title="${del.has(i) ? 'vrátiť' : 'odstrániť po uložení'}">${del.has(i) ? '↺' : '−'}</button></td>` : ''}</tr>`).join('');
    const opts = D.rows.filter(r => !D.rez.includes(r.p)).map(r => `<option>${esc(r.p)}</option>`).join('');
    root.innerHTML = `<div class="pf-box" role="dialog" aria-label="Nastavenia – predpony prvkov"><div class="pf-hd"><h2>Nastavenia</h2><button class="pf-cl" data-cl title="zavrieť">✕</button></div>
      <section><h3>OSB, BSH, KVH</h3><p>Tieto predpony sa vypíšu v tabuľke „Rezivo použité vo výrobe (OSB, BSH, KVH)“. Predpona sa porovnáva presne – „P“ zahrnie P1, P2, nie PM1 ani PN1.</p>
        <div class="pf-chips">${D.rez.map(p => `<span>${esc(p)}<button data-rz="${esc(p)}" title="odobrať">×</button></span>`).join('') || '<i>prázdne</i>'}</div>
        <div class="pf-add"><select id="pf-rz">${opts}</select><button data-rzadd${opts ? '' : ' disabled'}>Pridať</button></div></section>
      <section><h3>Skratky</h3><p>Hlavný zoznam predpôn prvkov. <b>Posiela sa na pílu</b> – Áno ide na pílu ako väzník, Nie je voľné rezivo (rezané na stavbe). <b>Výroba</b> – Áno ponúkne Výroba ako väzník aj bez styčníkových plechov. Prázdne HU = „Rácsostartó“. Zmena platí po „Uložiť“, prečiarknutá predpona sa po uložení odstráni zo všetkých zoznamov.</p>
        <div class="pf-tb">${ed ? `<button class="pri" data-sv${dirty ? '' : ' disabled'}>Uložiť</button><button data-cn>Zrušiť</button>` : `<button class="pri" data-ed>Upraviť</button><button data-pr>Tlač</button>`}</div>
        <div class="pf-tw"><table class="pf-t"><thead><tr><th>Predpona</th><th>Posiela sa na pílu</th><th>Výroba</th><th>Názov</th><th>HU</th>${ed ? '<th></th>' : ''}</tr></thead><tbody>${rows}</tbody></table></div>
        ${ed ? `<div class="pf-add"><input id="pf-np" placeholder="nová predpona" maxlength="6"><button data-add>Pridať</button></div>` : ''}</section></div>`;
    root.querySelector('[data-cl]').onclick = close;
    const q = s => root.querySelector(s);
    root.querySelectorAll('[data-rz]').forEach(b => b.onclick = () => { D.rez = D.rez.filter(p => p !== b.dataset.rz); pfxSave({...pfxGet(), rez: D.rez}); draw(); });
    if (q('[data-rzadd]')) q('[data-rzadd]').onclick = () => { const v = q('#pf-rz').value; if (v && !D.rez.includes(v)) { D.rez.push(v); pfxSave({...pfxGet(), rez: D.rez}); } draw(); };
    if (q('[data-ed]')) q('[data-ed]').onclick = () => { ed = true; draw(); };
    if (q('[data-pr]')) q('[data-pr]').onclick = () => printT(D);
    if (q('[data-cn]')) q('[data-cn]').onclick = () => { D = JSON.parse(JSON.stringify(pfxGet())); del.clear(); ed = false; dirty = false; draw(); };
    if (q('[data-sv]')) q('[data-sv]').onclick = () => {
      const seen = new Set(), rows = D.rows.filter((r, i) => !del.has(i)).map(r => ({...r, p: String(r.p).toUpperCase().trim()})).filter(r => r.p && !seen.has(r.p) && seen.add(r.p));
      rows.forEach(r => delete r._new); const keep = new Set(rows.map(r => r.p));
      pfxSave({rows, rez: D.rez.filter(p => keep.has(p))}); D = JSON.parse(JSON.stringify(pfxGet())); del.clear(); ed = false; dirty = false; draw(); };
    root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const i = +b.dataset.del; del.has(i) ? del.delete(i) : del.add(i); dirty = true; draw(); });
    root.querySelectorAll('[data-f]').forEach(el => el.onchange = el.oninput = () => { const r = D.rows[+el.dataset.i], f = el.dataset.f; r[f] = el.tagName === 'SELECT' ? el.value === '1' : (f === 'p' ? el.value.toUpperCase() : el.value); if (!dirty) { dirty = true; const sv = q('[data-sv]'); if (sv) sv.disabled = false; } });
    if (q('[data-add]')) { const add = () => { const v = lettersOf(q('#pf-np').value); if (!v) return; if (D.rows.some(r => r.p === v)) { q('#pf-np').select(); return; } D.rows.push({p: v, pila: false, vyr: false, n: '', hu: '', _new: true}); dirty = true; draw(); };
      q('[data-add]').onclick = add; q('#pf-np').onkeydown = e => { if (e.key === 'Enter') add(); }; }
  };
  root.onclick = e => { if (e.target === root) close(); };
  root.onkeydown = e => { if (e.key === 'Escape') close(); };
  draw(); root.tabIndex = -1; root.focus();
}
function printT(D) {
  const w = window.open('', '_blank'); if (!w) return;
  w.document.write(`<!doctype html><meta charset="utf-8"><title>Skratky prvkov</title><style>body{font:12px system-ui,sans-serif;margin:16mm}table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:4px 6px;text-align:left}th{background:#eee}</style>
    <h2>Skratky prvkov</h2><table><tr><th>Predpona</th><th>Posiela sa na pílu</th><th>Výroba</th><th>Názov</th><th>HU</th></tr>${D.rows.map(r => `<tr><td><b>${esc(r.p)}</b></td><td>${r.pila ? 'Áno' : 'Nie'}</td><td>${r.vyr ? 'Áno' : 'Nie'}</td><td>${esc(r.n)}</td><td>${esc(r.hu || 'Rácsostartó')}</td></tr>`).join('')}</table>
    <p>OSB, BSH, KVH: ${esc(D.rez.join(', ') || '—')}</p><script>print()<\/script>`);
  w.document.close();
}
