// Predpony prvkov (dohoda od 4. 12.): skratky kusov (zoznam „OSB, BSH, KVH“ sa drží v dátach, v okne je skrytý – 4. 12. používateľ: „daj preč“). Uložené spoločne v Tectume (S.items.vazpfx), mimo Tectumu v prehliadači.
// Predpona = úvodné písmená označenia, porovnáva sa presne („P“ zahrnie P1, P2 – nie PM1 ani PN1), veľké a malé písmená sa nerozlišujú.
const ROWS0 = [
  ['GL', 1, 1, 'Rebrík', 'Létra'], ['K', 1, 0, 'Krokva', 'Szarufa'], ['N', 1, 1, 'Námetok', 'Fióktartó'], ['NK', 1, 0, 'Nárožná krokva', 'Élszarufa'],
  ['OF', 1, 0, 'Okapová fošňa', 'Ereszpalló'], ['P', 1, 0, 'Prievlak', 'Áthidaló'], ['PN', 1, 1, 'Nárožák', 'Élgerenda'], ['S', 1, 0, 'Stĺp', 'Oszlop'],
  ['T', 1, 1, 'Priamopásový väzník', 'Párhuzamos övű rácsostartó'], ['V', 1, 1, 'Hlavný väzník', 'Fő rácsostartó'], ['W', 1, 1, 'Zavetrovací väzník', 'Szélmerevítő'],
  ['PM', 0, 0, 'Prievlak montáž', 'Áthidaló – szerelés'], ['SM', 0, 0, 'Stĺp montáž', 'Oszlop – szerelés'], ['HK', 0, 0, 'Hrebeňová krokva', 'Gerincszarufa – szerelés'],
  ['UK', 0, 0, 'Úžlabová krokva', 'Vápaszarufa – szerelés'], ['PK', 0, 0, 'Pomocná krokva', 'Segédszarufa – szerelés'], ['O', 0, 0, 'Okapová fošňa montáž', 'Ereszpalló - szerelés'],
  ['PP', 0, 0, 'Pomocná pomúrnica', 'Segédtalpszelemen – szerelés']];
export const PFX0 = {rows: ROWS0.map(([p, pila, vyr, n, hu]) => ({p, pila: !!pila, vyr: !!vyr, fix: true, n, hu})), rez: ['PM', 'SM']};
const LSK = 'lnsvz_pfx';
const par = () => { try { return window.parent !== window && window.parent.SKLD && window.parent.SKLD.vazPfxGet ? window.parent.SKLD : null; } catch (e) { return null; } };
let CUR = null;
const norm = d => d && Array.isArray(d.rows) ? {rows: d.rows.map(r => ({p: String(r.p || '').toUpperCase().trim(), pila: !!r.pila, vyr: !!r.vyr, fix: r.fix !== false, n: r.n || '', hu: r.hu || ''})).filter(r => r.p), rez: (d.rez || []).map(s => String(s).toUpperCase())} : null;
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

// okno nastavení (ozubené koliesko vedľa Podkladov) – tabuľka sa mení priamo, každá zmena sa hneď uloží (4. 12.: bez Upraviť a Tlače)
export function pfxDialog(host) {
  const root = host.ownerDocument.createElement('div'); root.className = 'pf-ov'; host.appendChild(root);
  const D = JSON.parse(JSON.stringify(pfxGet())); let T = 0, TAB = 'pila';
  const commit = () => { clearTimeout(T); const seen = new Set(), rows = D.rows.map(r => ({...r, p: lettersOf(r.p)})).filter(r => r.p && !seen.has(r.p) && seen.add(r.p)), keep = new Set(rows.map(r => r.p)); pfxSave({rows, rez: (D.rez || []).filter(p => keep.has(p))}); };
  const later = () => { clearTimeout(T); T = setTimeout(commit, 500); };
  const close = () => { commit(); root.remove(); };
  const draw = () => {
    /* 11. 12. používateľ: dve karty – Prvky; Píla a výroba (pôvodne dve časti) – 1) Prvky: predpona, názov, HU (tu sa prvky definujú); 2) Píla: predpona a názov len na čítanie, pri každom len či ide na pílu – „pozriem, vidím, viem“ */
    const defs = D.rows.map((r, i) => `<tr><td class="pf-p"><input data-f="p" data-i="${i}" value="${esc(r.p)}" maxlength="6"></td><td><input data-f="n" data-i="${i}" value="${esc(r.n)}"></td><td><input data-f="hu" data-i="${i}" value="${esc(r.hu)}" placeholder="Rácsostartó"></td><td class="pf-x"><button data-del="${i}" title="odobrať">−</button></td></tr>`).join('');
    const sw = (r, i, k, a) => `<td class="pf-sw"><button data-sw="${k}" data-i="${i}" class="pf-tg${r[k] ? ' on' : ''}" title="${r[k] ? 'ide – kliknutím vypnúť' : 'nejde – kliknutím zapnúť'}">${a}</button></td>`;      /* 11. 12. používateľ: jedno slovo – zelené ide, inak nejde */
    const pRow = (r, i) => `<tr class="${r.pila ? 'na' : 'st'}"><td class="pf-p"><b class="pf-bd">${esc(r.p)}</b></td><td class="pf-n">${esc(r.n) || '<i>bez názvu</i>'}</td>${sw(r, i, 'pila', 'Píla')}${sw(r, i, 'vyr', 'Výroba')}<td class="pf-mv"><button data-fix="${i}" title="${r.fix ? 'presunúť do časti Podľa projektu' : 'presunúť do časti Vždy'}">${r.fix ? '↑' : '↓'}</button></td></tr>`;
    const pTab = (fix) => { const L = D.rows.map((r, i) => [r, i]).filter(([r]) => r.fix === fix); return `<div class="pf-tw"><table class="pf-t pf-pl"><thead><tr><th>Predpona</th><th>Názov</th><th>Píla</th><th>Výroba</th><th></th></tr></thead><tbody>${L.length ? L.map(([r, i]) => pRow(r, i)).join('') : `<tr class="pf-em"><td colspan="5">prázdne – presuň sem šípkou ${fix ? '↓' : '↑'}</td></tr>`}</tbody></table></div>`; };      /* obe časti vždy viditeľné (11. 12.) */
    const pila = `<h4 class="pf-h4">Podľa projektu <small>predvolené – v zákazke sa dá zmeniť</small></h4>${pTab(false)}<h4 class="pf-h4">Vždy <small>platí pre každú zákazku, v projekte sa nemení</small></h4>${pTab(true)}`;      /* 11. 12.: Podľa projektu hore – mení sa častejšie */
    root.innerHTML = `<div class="pf-box pf-2" role="dialog" aria-label="Nastavenia – predpony prvkov"><div class="pf-hd"><h2>Nastavenia</h2><button class="pf-cl" data-cl title="zavrieť">✕</button></div>
      <nav class="pf-tabs">${[['pila', 'Píla a výroba'], ['prvky', 'Prvky']].map(([k, n]) => `<button data-tab="${k}" class="${TAB === k ? 'on' : ''}">${n}</button>`).join('')}</nav>
      ${TAB === 'prvky' ? `<section><p>Predpona, slovenský názov a preklad HU – tu sa prvky definujú. Prázdne HU = „Rácsostartó“.</p>
        <div class="pf-tw"><table class="pf-t"><thead><tr><th>Predpona</th><th>Názov</th><th>HU</th><th></th></tr></thead><tbody>${defs}</tbody></table></div>
        <div class="pf-add"><input id="pf-np" placeholder="nová predpona" maxlength="6"><button data-add>Pridať</button></div></section>`
      : `<section><p>Zelené = ide, inak nejde. Klik prepne. <b>Píla</b> – ide na pílu ako väzník (inak voľné rezivo rezané na stavbe). <b>Výroba</b> – Výroba ho ponúkne ako väzník aj bez styčníkových plechov.</p>
        ${pila}</section>`}
      <p class="pf-ft">Zmeny sa ukladajú hneď.</p></div>`;
    const q = s => root.querySelector(s);
    q('[data-cl]').onclick = close;
    root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { D.rows.splice(+b.dataset.del, 1); commit(); draw(); });
    root.querySelectorAll('[data-fix]').forEach(b => b.onclick = () => { const r = D.rows[+b.dataset.fix]; r.fix = !r.fix; commit(); draw(); });
    root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { TAB = b.dataset.tab; draw(); });
    root.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => { { const r = D.rows[+b.dataset.i]; r[b.dataset.sw] = !r[b.dataset.sw]; } commit(); const sc = () => root.querySelector('.pf-box section'), y = sc().scrollTop; draw(); sc().scrollTop = y; });
    root.querySelectorAll('input[data-f]').forEach(el => { const set = () => { const r = D.rows[+el.dataset.i], f = el.dataset.f; r[f] = f === 'p' ? el.value.toUpperCase() : el.value; };
      el.oninput = () => { set(); later(); }; el.onchange = () => { set(); commit(); if (el.dataset.f === 'p') draw(); }; });
    const np = q('#pf-np');
    const add = () => { const inp = q('#pf-np'), v = lettersOf(inp.value); if (!v) return; if (D.rows.some(r => lettersOf(r.p) === v)) { inp.select(); return; } D.rows.push({p: v, pila: false, vyr: false, fix: true, n: '', hu: ''}); commit(); draw(); const n = root.querySelector(`input[data-f="n"][data-i="${D.rows.length - 1}"]`); if (n) { n.scrollIntoView({block: 'nearest'}); n.focus(); } };
    if (np) { q('[data-add]').onclick = add; np.onkeydown = e => { if (e.key === 'Enter') add(); }; }
  };
  root.onclick = e => { if (e.target === root) close(); };
  root.onkeydown = e => { if (e.key === 'Escape') close(); };
  draw(); root.tabIndex = -1; root.focus();
}
