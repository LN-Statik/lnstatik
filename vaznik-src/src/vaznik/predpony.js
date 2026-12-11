// Predpony prvkov (dohoda od 4. 12.): skratky kusov (zoznam „OSB, BSH, KVH“ sa drží v dátach, v okne je skrytý – 4. 12. používateľ: „daj preč“). Uložené spoločne v Tectume (S.items.vazpfx), mimo Tectumu v prehliadači.
// Predpona = úvodné písmená označenia, porovnáva sa presne („P“ zahrnie P1, P2 – nie PM1 ani PN1), veľké a malé písmená sa nerozlišujú.
const ROWS0 = [
  ['GL', 1, 1, 'Rebrík', 'Létra'], ['K', 1, 0, 'Krokva', 'Szarufa'], ['N', 1, 1, 'Námetok', 'Fióktartó'], ['NK', 1, 0, 'Nárožná krokva', 'Élszarufa'],
  ['OF', 1, 0, 'Okapová fošňa', 'Ereszpalló'], ['P', 1, 0, 'Prievlak', 'Áthidaló'], ['PN', 1, 1, 'Nárožák', 'Élgerenda'], ['S', 1, 0, 'Stĺp', 'Oszlop'],
  ['T', 1, 1, 'Priamopásový väzník', 'Párhuzamos övű rácsostartó'], ['V', 1, 1, 'Hlavný väzník', 'Fő rácsostartó'], ['W', 1, 1, 'Zavetrovací väzník', 'Szélmerevítő'],
  ['PM', 0, 0, 'Prievlak montáž', 'Áthidaló – szerelés'], ['SM', 0, 0, 'Stĺp montáž', 'Oszlop – szerelés'], ['HK', 0, 0, 'Hrebeňová krokva', 'Gerincszarufa – szerelés'],
  ['UK', 0, 0, 'Úžlabová krokva', 'Vápaszarufa – szerelés'], ['PK', 0, 0, 'Pomocná krokva', 'Segédszarufa – szerelés'], ['O', 0, 0, 'Okapová fošňa montáž', 'Ereszpalló - szerelés'],
  ['PP', 0, 0, 'Pomocná pomúrnica', 'Segédtalpszelemen – szerelés']];
export const PFX0 = {rows: ROWS0.map(([p, pila, vyr, n, hu]) => ({p, pila: !!pila, vyr: !!vyr, fix: !!pila && !!vyr, n, hu})), rez: ['PM', 'SM']};
const LSK = 'lnsvz_pfx';
const par = () => { try { return window.parent !== window && window.parent.SKLD && window.parent.SKLD.vazPfxGet ? window.parent.SKLD : null; } catch (e) { return null; } };
let CUR = null;
const norm = d => d && Array.isArray(d.rows) ? {rows: d.rows.map(r => ({p: String(r.p || '').toUpperCase().trim(), pila: !!r.pila, vyr: !!r.vyr, fix: r.fix !== false && !!r.pila && !!r.vyr, g: String(r.g || '').trim(), n: r.n || '', hu: r.hu || ''})).filter(r => r.p), rez: (d.rez || []).map(s => String(s).toUpperCase())} : null;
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
  const D = JSON.parse(JSON.stringify(pfxGet())); let T = 0, TAB = 'pila', DRAG = null;
  D.rows.forEach(r => { r.g = r.g || ''; });
  /* 11. 12. používateľ: vlastné poradie (ťahaním) a skupiny („4 typy krokiev, aby som ich nehľadal“) – skupina = jemný nadpis; poradie skupín podľa prvého výskytu */
  const order = () => { const G = []; D.rows.forEach(r => { if (!G.includes(r.g)) G.push(r.g); }); const R = G.flatMap(g => D.rows.filter(r => r.g === g)); D.rows.splice(0, D.rows.length, ...R); };
  const commit = () => { clearTimeout(T); order(); const seen = new Set(), rows = D.rows.map(r => ({...r, p: lettersOf(r.p)})).filter(r => r.p && !seen.has(r.p) && seen.add(r.p)), keep = new Set(rows.map(r => r.p)); pfxSave({rows, rez: (D.rez || []).filter(p => keep.has(p))}); };
  const later = () => { clearTimeout(T); T = setTimeout(commit, 500); };
  const close = () => { commit(); root.remove(); };
  const keepY = f => { const sc = root.querySelector('.pf-box section'), y = sc ? sc.scrollTop : 0; f(); const s2 = root.querySelector('.pf-box section'); if (s2) s2.scrollTop = y; };
  /* riadky s nadpismi skupín; L = [[r, i]] */
  const withGroups = (L, cols, rowF) => { let g0 = null; return L.map(([r, i]) => { const h = r.g !== g0 && r.g ? `<tr class="pf-gr" data-gh="${esc(r.g)}"><td colspan="${cols}">${esc(r.g)}</td></tr>` : r.g !== g0 && g0 !== null ? `<tr class="pf-gr pf-g0" data-gh=""><td colspan="${cols}"></td></tr>` : ''; g0 = r.g; return h + rowF(r, i); }).join(''); };
  const draw = () => {
    order();
    const groups = [...new Set(D.rows.map(r => r.g).filter(Boolean))];
    const defs = withGroups(D.rows.map((r, i) => [r, i]), 6, (r, i) => `<tr draggable="false" data-row="${i}"><td class="pf-dh" title="ťahaním zmeníš poradie">⠿</td><td class="pf-p"><input data-f="p" data-i="${i}" value="${esc(r.p)}" maxlength="6"></td><td><input data-f="n" data-i="${i}" value="${esc(r.n)}"></td><td><input data-f="hu" data-i="${i}" value="${esc(r.hu)}" placeholder="Rácsostartó"></td><td><input data-f="g" data-i="${i}" value="${esc(r.g)}" list="pf-gl"></td><td class="pf-x"><button data-del="${i}" title="odobrať">−</button></td></tr>`);
    const sw = (r, i, k, a) => `<td class="pf-sw"><button data-sw="${k}" data-i="${i}" class="pf-tg${r[k] ? ' on' : ''}">${a}</button></td>`;      /* jedno slovo – zelené ide, inak nejde */
    const pRow = (r, i) => `<tr draggable="true" data-row="${i}"><td class="pf-p"><b class="pf-bd">${esc(r.p)}</b></td><td class="pf-n">${esc(r.n) || '<i>bez názvu</i>'}</td>${r.fix ? '' : sw(r, i, 'pila', 'Píla') + sw(r, i, 'vyr', 'Výroba')}<td class="pf-mv"><button data-fix="${i}" title="${r.fix ? 'presunúť do Montáž' : 'presunúť do Výroba'}">${r.fix ? '↑' : '↓'}</button></td></tr>`;      /* Výroba = vždy píla aj výroba, bez voľby */
    const pTab = fix => { const L = D.rows.map((r, i) => [r, i]).filter(([r]) => r.fix === fix), c = fix ? 3 : 5; return `<div class="pf-tw"><table class="pf-t pf-pl${fix ? ' pf-fx' : ''}" data-sec="${fix ? 1 : 0}"><thead><tr><th>Predpona</th><th>Názov</th>${fix ? '' : '<th>Píla</th><th>Výroba</th>'}<th></th></tr></thead><tbody>${L.length ? withGroups(L, c, pRow) : `<tr class="pf-em" data-end><td colspan="${c}">&nbsp;</td></tr>`}</tbody></table></div>`; };
    root.innerHTML = `<div class="pf-box pf-2" role="dialog" aria-label="Nastavenia – rezivo"><div class="pf-hd"><h2>Nastavenia</h2><button class="pf-cl" data-cl title="zavrieť">✕</button></div>
      <nav class="pf-main"><button class="on">Rezivo</button></nav><nav class="pf-tabs pf-sub">${[['pila', 'Píla a výroba'], ['prvky', 'Prvky']].map(([k, n]) => `<button data-tab="${k}" class="${TAB === k ? 'on' : ''}">${n}</button>`).join('')}</nav>
      ${TAB === 'prvky' ? `<section><datalist id="pf-gl">${groups.map(g => `<option value="${esc(g)}">`).join('')}</datalist>
        <div class="pf-tw"><table class="pf-t pf-pr"><thead><tr><th></th><th>Predpona</th><th>Názov</th><th>HU</th><th>Skupina</th><th></th></tr></thead><tbody>${defs}</tbody></table></div>
        <div class="pf-add"><input id="pf-np" placeholder="nová predpona" maxlength="6"><button data-add>Pridať</button></div></section>`
      : `<section><h4 class="pf-h4">Montáž</h4>${pTab(false)}<h4 class="pf-h4">Výroba</h4>${pTab(true)}</section>`}</div>`;
    const q = s => root.querySelector(s);
    q('[data-cl]').onclick = close;
    root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { D.rows.splice(+b.dataset.del, 1); commit(); keepY(draw); });
    root.querySelectorAll('[data-fix]').forEach(b => b.onclick = () => { const r = D.rows[+b.dataset.fix]; r.fix = !r.fix; if (r.fix) { r.pila = true; r.vyr = true; } commit(); keepY(draw); });
    root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { TAB = b.dataset.tab; draw(); });
    root.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => { const r = D.rows[+b.dataset.i]; r[b.dataset.sw] = !r[b.dataset.sw]; commit(); keepY(draw); });
    root.querySelectorAll('input[data-f]').forEach(el => { const set = () => { const r = D.rows[+el.dataset.i], f = el.dataset.f; r[f] = f === 'p' ? el.value.toUpperCase() : f === 'g' ? el.value.trim() : el.value; };
      el.oninput = () => { if (el.dataset.f !== 'g') set(); later(); }; el.onchange = () => { set(); if (el.dataset.f === 'g') { const r = D.rows[+el.dataset.i]; D.rows.splice(+el.dataset.i, 1); let k = -1; D.rows.forEach((x, j) => { if (x.g === r.g) k = j; }); D.rows.splice(k < 0 ? D.rows.length : k + 1, 0, r); }      /* nový člen skupiny ide na jej koniec */
        commit(); if (el.dataset.f === 'p' || el.dataset.f === 'g') keepY(draw); }; });
    /* ťahanie: riadok pustený na iný riadok = pred neho (prevezme jeho skupinu a časť), na nadpis skupiny = na začiatok skupiny, na prázdnu časť = do nej */
    const tb = root.querySelectorAll('.pf-pl tbody, .pf-pr tbody');
    root.querySelectorAll('.pf-dh').forEach(h => { const tr = h.closest('tr'); h.onpointerdown = () => { tr.draggable = true; }; tr.addEventListener('dragend', () => { tr.draggable = false; }); });
    tb.forEach(t => {
      t.addEventListener('dragstart', e => { const tr = e.target.closest('tr[data-row]'); if (!tr) return; DRAG = +tr.dataset.row; tr.classList.add('pf-dg'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(DRAG)); } catch (x) { /* nič */ } });
      t.addEventListener('dragover', e => { if (DRAG == null) return; const tr = e.target.closest('tr'); if (!tr) return; e.preventDefault(); root.querySelectorAll('.pf-ins').forEach(x => x.classList.remove('pf-ins')); tr.classList.add('pf-ins'); });
      t.addEventListener('dragleave', e => { const tr = e.target.closest('tr'); if (tr) tr.classList.remove('pf-ins'); });
      t.addEventListener('drop', e => { if (DRAG == null) return; e.preventDefault(); const tr = e.target.closest('tr'); if (!tr) return; const r = D.rows[DRAG], tab = tr.closest('table'), fix = tab.dataset.sec === '1';
        let at, g;
        if (tr.dataset.row != null) { const t0 = D.rows[+tr.dataset.row]; if (t0 === r) { DRAG = null; draw(); return; } g = t0.g; D.rows.splice(DRAG, 1); at = D.rows.indexOf(t0); }
        else if (tr.dataset.gh != null) { g = tr.dataset.gh; D.rows.splice(DRAG, 1); at = D.rows.findIndex(x => x.g === g && (tab.dataset.sec == null || x.fix === fix)); if (at < 0) at = D.rows.length; }
        else { g = r.g; D.rows.splice(DRAG, 1); at = D.rows.length; }
        r.g = g; if (tab.dataset.sec != null && r.fix !== fix) { r.fix = fix; if (fix) { r.pila = true; r.vyr = true; } }
        D.rows.splice(at, 0, r); DRAG = null; commit(); keepY(draw); });
      t.addEventListener('dragend', () => { DRAG = null; root.querySelectorAll('.pf-dg,.pf-ins').forEach(x => x.classList.remove('pf-dg', 'pf-ins')); });
    });
    const np = q('#pf-np');
    const add = () => { const inp = q('#pf-np'), v = lettersOf(inp.value); if (!v) return; if (D.rows.some(r => lettersOf(r.p) === v)) { inp.select(); return; } D.rows.push({p: v, pila: false, vyr: false, fix: false, g: '', n: '', hu: ''}); commit(); draw(); const n = root.querySelector(`input[data-f="n"][data-i="${D.rows.length - 1}"]`); if (n) { n.scrollIntoView({block: 'nearest'}); n.focus(); } };
    if (np) { q('[data-add]').onclick = add; np.onkeydown = e => { if (e.key === 'Enter') add(); }; }
  };
  root.onclick = e => { if (e.target === root) close(); };
  root.onkeydown = e => { if (e.key === 'Escape') close(); };
  draw(); root.tabIndex = -1; root.focus();
}
