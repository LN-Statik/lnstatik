// Predpony prvkov (dohoda od 4. 12.): skratky kusov (zoznam „OSB, BSH, KVH“ sa drží v dátach, v okne je skrytý – 4. 12. používateľ: „daj preč“). Uložené spoločne v Tectume (S.items.vazpfx), mimo Tectumu v prehliadači.
// Predpona = úvodné písmená označenia, porovnáva sa presne („P“ zahrnie P1, P2 – nie PM1 ani PN1), veľké a malé písmená sa nerozlišujú.
import {getVzr, setVzr, VZR_SIT, VZR_ROL, VZR_DEF, getPlt, setPlt} from './spkat.js';
import {PLT_DEF, PLT_KEYS} from './platechk.js';
import {REZ0} from './kreslenie.js';
const ROWS0 = [
  ['GL', 1, 1, 'Rebrík', 'Létra'], ['K', 1, 0, 'Krokva', 'Szarufa'], ['N', 1, 1, 'Námetok', 'Fióktartó'], ['NK', 1, 0, 'Nárožná krokva', 'Élszarufa'],
  ['OF', 1, 0, 'Okapová fošňa', 'Ereszpalló'], ['P', 1, 0, 'Prievlak', 'Áthidaló'], ['PN', 1, 1, 'Nárožák', 'Élgerenda'], ['S', 1, 0, 'Stĺp', 'Oszlop'],
  ['T', 1, 1, 'Priamopásový väzník', 'Párhuzamos övű rácsostartó'], ['V', 1, 1, 'Hlavný väzník', 'Fő rácsostartó'], ['W', 1, 1, 'Zavetrovací väzník', 'Szélmerevítő'],
  ['PM', 0, 0, 'Prievlak montáž', 'Áthidaló – szerelés'], ['SM', 0, 0, 'Stĺp montáž', 'Oszlop – szerelés'], ['HK', 0, 0, 'Hrebeňová krokva', 'Gerincszarufa – szerelés'],
  ['UK', 0, 0, 'Úžlabová krokva', 'Vápaszarufa – szerelés'], ['PK', 0, 0, 'Pomocná krokva', 'Segédszarufa – szerelés'], ['O', 0, 0, 'Okapová fošňa montáž', 'Ereszpalló - szerelés'],
  ['PP', 0, 0, 'Pomocná pomúrnica', 'Segédtalpszelemen – szerelés']];
export const PFX0 = {rows: ROWS0.map(([p, pila, vyr, n, hu]) => ({p, pila: !!pila, vyr: !!vyr, fix: !!pila && !!vyr, n, hu})), rez: ['PM', 'SM']};
const LSK = 'lnsvz_pfx';
const par = () => { try { return window.VZHOST && window.VZHOST.vazPfxGet ? window.VZHOST : null; } catch (e) { return null; } };      /* 12. 12.: predpony zo servera (tectum/host.js) */
let CUR = null;
const norm = d => d && Array.isArray(d.rows) ? {rows: d.rows.map(r => ({p: String(r.p || '').toUpperCase().trim(), pila: !!r.pila, vyr: !!r.vyr, fix: r.fix !== false && !!r.pila && !!r.vyr, g: String(r.g || '').trim(), n: r.n || '', hu: r.hu || ''})).filter(r => r.p), rez: (d.rez || []).map(s => String(s).toUpperCase()), groups: (d.groups || []).map(g => ({n: String(g.n || '').trim(), fix: !!g.fix})).filter(g => g.n)} : null;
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
export function pfxDialog(host, opt = {}) {
  const root = host.ownerDocument.createElement('div'); root.className = 'pf-ov'; host.appendChild(root);
  const D = JSON.parse(JSON.stringify(pfxGet())); let T = 0, TAB = 'pila', DRAG = null, EDIT = null;      /* 12. 12.: Spoje a Sklad sú v hlavičke appky, v Nastaveniach len Rezivo */
  D.groups = D.groups || []; D.rows.forEach(r => { r.g = r.g || ''; });
  /* 11. 12. používateľ: skupina = tlačidlo „+ skupina“ pri časti, pomenujem ju a prvky do nej len natiahnem; poradie ťahaním. Skupina patrí do časti (Montáž / Výroba). */
  const gOf = r => D.groups.find(g => g.n === r.g && g.fix === r.fix);
  const order = () => { D.rows.forEach(r => { if (r.g && !gOf(r)) r.g = ''; }); const R = D.rows.filter(r => !r.g).concat(...D.groups.map(g => D.rows.filter(r => r.g === g.n && r.fix === g.fix))); D.rows.splice(0, D.rows.length, ...R); };
  const commit = () => { clearTimeout(T); order(); const seen = new Set(), rows = D.rows.map(r => ({...r, p: lettersOf(r.p)})).filter(r => r.p && !seen.has(r.p) && seen.add(r.p)), keep = new Set(rows.map(r => r.p)); pfxSave({rows, rez: (D.rez || []).filter(p => keep.has(p)), groups: D.groups}); };
  const later = () => { clearTimeout(T); T = setTimeout(commit, 500); };
  const close = () => { commit(); root.remove(); };
  const keepY = f => { const sc = root.querySelector('.pf-box section'), y = sc ? sc.scrollTop : 0; f(); const s2 = root.querySelector('.pf-box section'); if (s2) s2.scrollTop = y; };
  const newName = fix => { let k = 1, n; do { n = 'Skupina ' + k++; } while (D.groups.some(g => g.n === n && g.fix === fix)); return n; };
  /* telo tabuľky: prvky bez skupiny, potom skupiny (nadpis + prvky, prázdna skupina = miesto na pustenie) */
  /* blok časti: tabuľka s hlavičkou (prvky bez skupiny), pod ňou každá skupina ako bublina bez nadpisu – 11. 12.: „krokvy trošku oddelené od iných“ */
  const blocks = (fixes, cols, rowF, head, cls, sec) => { const L = D.rows.map((r, i) => [r, i]), U = L.filter(([r]) => !r.g && fixes.includes(r.fix)), em = gi => `<tr class="pf-em"${gi != null ? ` data-gi="${gi}"` : ''}><td colspan="${cols}">&nbsp;</td></tr>`;
    let h = `<div class="pf-tw"><table class="pf-t ${cls}">${head}<tbody>${U.length ? U.map(([r, i]) => rowF(r, i)).join('') : em()}</tbody></table></div>`;
    D.groups.forEach((g, gi) => { if (!fixes.includes(g.fix)) return; const M = L.filter(([r]) => r.g === g.n && r.fix === g.fix);
      h += `<div class="pf-gb" data-gi="${gi}"><button class="pf-gx" data-gdel="${gi}" title="zrušiť skupinu (prvky ostanú)">×</button>
        <div class="pf-tw"><table class="pf-t ${cls}">${head.replace('<thead>', '<thead class="pf-hh">')}<tbody>${M.length ? M.map(([r, i]) => rowF(r, i)).join('') : em(gi)}</tbody></table></div></div>`; });
    return `<div class="pf-blk"${sec != null ? ` data-sec="${sec}"` : ''}>${h}</div>`; };
  /* 13. 12. používateľ: údaje otvorenej zákazky (zaťaženia, strecha, konštrukcia) – len na čítanie */
  /* 14. 12. používateľ: Nastavenia → Väzníky – karty prvkov (rola), pravidlá podpier v statickom modeli a napájanie prvkov; poradie pravidiel = priorita */
  let V = getVzr(); const vSave = () => setVzr(V), SUPN = [['k', 'pevný kĺb'], ['p', 'posuvný kĺb'], ['v', 'vetknutie'], ['-', 'žiadna']];
  const vzHtml = () => { const P = D.rows.map(r => r.p), nm = p => (D.rows.find(r => r.p === p) || {}).n || '', opt = (cur, L) => L.map(([k, l]) => `<option value="${esc(k)}"${cur === k ? ' selected' : ''}>${esc(l)}</option>`).join(''), pre = [['*', 'všetky prvky'], ...P.map(p => [p, p + ' – ' + nm(p)])];
    const mv = (k, i, n) => `<span class="vzr-mv"><button data-vup="${k}:${i}" title="vyššia priorita"${i ? '' : ' disabled'}>↑</button><button data-vdn="${k}:${i}" title="nižšia priorita"${i < n - 1 ? '' : ' disabled'}>↓</button></span>`;
    return `<section class="vz-s">
      <h4 class="pf-h4">Prvky</h4><div class="vz-cards">${P.map(p => { const e = V.el[p] || {}, ro = e.rola || 'sam'; return `<div class="vz-card r-${ro}"><div class="vz-ch"><b>${esc(p)}</b><span>${esc(nm(p))}</span></div><div class="vz-rs">${VZR_ROL.map(([k, l, t]) => `<button data-vrol="${esc(p)}:${k}" class="${ro === k ? 'on' : ''}" title="${esc(t)}">${l}</button>`).join('')}</div></div>`; }).join('')}</div>
      <h4 class="pf-h4">Podpery v statickom modeli <small>prvé pravidlo zhora, ktoré sedí, rozhodne</small></h4>
      <div class="pf-tw"><table class="pf-t vz-t"><thead><tr><th>#</th><th>Situácia</th><th>Prvok</th><th>Podpera</th><th>Účel</th><th></th><th></th></tr></thead><tbody>${V.sup.map((r, i) => `<tr class="${r.on ? '' : 'off'}"><td class="vz-n">${i + 1}${mv('sup', i, V.sup.length)}</td>
        <td><select data-vf="sup:${i}:sit" title="${esc((VZR_SIT.find(x => x[0] === r.sit) || [])[2] || '')}">${opt(r.sit, VZR_SIT.map(x => [x[0], x[1]]))}</select></td><td><select data-vf="sup:${i}:pre">${opt(r.pre, pre)}</select></td>
        <td><div class="vz-seg">${SUPN.map(([k, l]) => `<button data-vsup="${i}:${k}" class="${r.typ === k ? 'on' : ''}">${l}</button>`).join('')}</div></td><td><input data-vf="sup:${i}:ucel" value="${esc(r.ucel || '')}" placeholder="prečo"></td>
        <td><button class="pf-tg${r.on ? ' on' : ''}" data-von="sup:${i}">${r.on ? 'zapnuté' : 'vypnuté'}</button></td><td class="pf-x"><button data-vdel="sup:${i}" title="odobrať">−</button></td></tr>`).join('')}</tbody></table></div>
      <div class="vz-add"><button data-vadd="sup">+ pravidlo podpery</button></div>
      <h4 class="pf-h4">Napájanie prvkov <small>ktorý prvok sa kladie na ktorý – podpera vznikne len na uvedenom nosnom prvku</small></h4>
      <div class="pf-tw"><table class="pf-t vz-t"><thead><tr><th>#</th><th>Prvok</th><th></th><th>Nosný prvok</th><th>Spôsob</th><th>Účel</th><th></th><th></th></tr></thead><tbody>${V.con.map((r, i) => `<tr class="${r.on ? '' : 'off'}"><td class="vz-n">${i + 1}${mv('con', i, V.con.length)}</td>
        <td><select data-vf="con:${i}:pre">${opt(r.pre, P.map(p => [p, p + ' – ' + nm(p)]))}</select></td><td class="vz-ar">→</td><td><select data-vf="con:${i}:host">${opt(r.host, P.map(p => [p, p + ' – ' + nm(p)]))}</select></td>
        <td><div class="vz-seg">${[['zav', 'zavesený'], ['ulo', 'uložený']].map(([k, l]) => `<button data-vako="${i}:${k}" class="${r.ako === k ? 'on' : ''}">${l}</button>`).join('')}</div></td><td><input data-vf="con:${i}:ucel" value="${esc(r.ucel || '')}" placeholder="prečo"></td>
        <td><button class="pf-tg${r.on ? ' on' : ''}" data-von="con:${i}">${r.on ? 'zapnuté' : 'vypnuté'}</button></td><td class="pf-x"><button data-vdel="con:${i}" title="odobrať">−</button></td></tr>`).join('')}</tbody></table></div>
      <div class="vz-add"><button data-vadd="con">+ napájanie</button><span class="pf-sp"></span><button data-vres title="vráti prednastavené pravidlá">pôvodné pravidlá</button></div>
      <h4 class="pf-h4">Rezivo a delenie <small>kreslené väzníky – dĺžky kusov, styky, nárožník</small></h4>
      <div class="pf-tw"><table class="pf-t vz-t"><tbody>${REZF.map(([k, l, t]) => `<tr><td>${esc(l)}</td><td><input data-vrez="${k}" inputmode="numeric" value="${esc(String((V.rez || {})[k] ?? REZ0[k]))}" style="width:6em"> mm</td><td class="vz-u">${esc(t)}</td></tr>`).join('')}</tbody></table></div></section>`; };
  /* 16. 12. používateľ: rezivo 5 m → kus max. 4970, styk po 0,5 m (470, 970…), PN do vrcholu do ~2 m, inak nárožná krokva s rezervou */
  const REZF = [['Lmax', 'Najväčšia dĺžka kusu', 'rezivo 5 m – rezerva na dodávku ±5 mm a pílenie'], ['krok', 'Krok styku', 'styk horného pásu PN po tomto kroku od odkvapu'], ['strata', 'Strata pri reze', 'krok − strata = 470, 970, 1470…'],
    ['pnDo', 'PN do vrcholu, ak pokračovanie do', 'dlhšie → PN končí za posledným väzníkom a hore ide nárožná krokva'], ['pnPres', 'PN za posledným väzníkom', 'koniec horného pásu PN za osou väzníka'], ['nkRez', 'Rezerva nárožnej krokvy', 'dĺžka navyše, zarežú na stavbe (250–350)']];
  /* 14. 12. používateľ: „styčníkové plechy podľa normy“ – STN EN 1995-1-1 čl. 8.8; tabuľky únosností (Pilgr 2008, tab. 3–6) – OVERIŤ podľa ETA výrobcu */
  let PL = null; const plGet = () => (PL = PL || getPlt(PLT_DEF));
  const plHtml = () => { const P = plGet(), n = v => String(v).replace('.', ',');      /* 15. 12.: parametre dosky podľa STN EN 1995-1-1 8.8.4 a 8.8.5.2 (zo skúšok – vyhlásenie o parametroch) */
    return `<section class="vz pl"><div class="vz-card"><h4>Výpočet</h4><div class="vz-rw"><span>Postup</span><b>STN EN 1995-1-1 čl. 8.8 – kotvenie (8.42)–(8.52), tlačený kontakt 8.8.5.1(3),(4), doska v škáre (8.53)–(8.60). Pravidlá: STATIKA_PRAVIDLA.md – Plechy.</b></div>
      <div class="vz-rw"><span>γ<sub>M</sub> kotvenie (spoje, tab. 2.3)</span><input class="pl-in" data-plg="gMa" value="${n(P.gMa || 1.3)}"><span>γ<sub>M</sub> oceľ dosky (tab. 2.3)</span><input class="pl-in" data-plg="gMs" value="${n(P.gMs || 1.25)}"></div>
      <div class="vz-rw"><span>Typ, keď ho export neuvádza (export dáva len rozmer, napr. 1015)</span><select data-pldef><option value="">– žiadny (plech sa neposúdi)</option>${P.typ.map(t => `<option${(P.def || '') === t.id ? ' selected' : ''}>${esc(t.id)}</option>`).join('')}</select></div>
      <div class="vz-rw"><span>Tlačený kontakt dreva (8.8.5.1(3), (4))</span><button class="pf-tg${P.kont !== false ? ' on' : ''}" data-plk>${P.kont !== false ? 'áno – škára ≤ 1,5 mm, spoj na F/2, styk pásov (8.50)' : 'nie – plech na celú silu'}</button></div>
      <div class="vz-rw"><span></span><button class="pf-ga" data-pladd>+ typ plechu</button><button class="pf-ga" data-plres>Predvolené hodnoty</button></div></div>
      ${P.typ.map((T, ti) => `<div class="vz-card"><h4><input class="pl-id" data-pl="${ti}|id" value="${esc(T.id)}"> <button class="pf-x pl-del" data-pldel="${ti}" title="odobrať typ">−</button></h4>
        <div class="vz-rw"><span>Rozpoznanie v exporte (regulárny výraz)</span><input data-pl="${ti}|re" value="${esc(T.re)}"><span>Hlavný smer dosky</span><select data-pl="${ti}|dir"><option value="l"${T.dir !== 'w' ? ' selected' : ''}>pozdĺž dĺžky</option><option value="w"${T.dir === 'w' ? ' selected' : ''}>pozdĺž šírky</option></select></div>
        <div class="pl-pg">${PLT_KEYS.map(([k, l, u, ref]) => `<label title="${ref}"><span>${l}</span><input class="pl-in" data-pl="${ti}|${k}" value="${n(T[k] ?? '')}"><i>${u}</i></label>`).join('')}</div>
        <div class="vz-rw"><span>Zdroj hodnôt</span><input data-pl="${ti}|src" value="${esc(T.src || '')}" style="flex:1"></div></div>`).join('')}</section>`; };
  const plWire = () => { const P = plGet(), sv = () => { setPlt(P); }, num = v => +String(v).replace(',', '.'), NUM = new Set(PLT_KEYS.map(q => q[0]));
    root.querySelectorAll('[data-pl]').forEach(el => el.onchange = () => { const [ti, k] = el.dataset.pl.split('|'), T = P.typ[+ti]; if (!T) return; T[k] = NUM.has(k) ? num(el.value) : el.value; sv(); });
    root.querySelectorAll('[data-plg]').forEach(el => el.onchange = () => { P[el.dataset.plg] = num(el.value); sv(); });
    const d0 = root.querySelector('[data-pldef]'); if (d0) d0.onchange = () => { P.def = d0.value; sv(); };
    const k0 = root.querySelector('[data-plk]'); if (k0) k0.onclick = () => { P.kont = P.kont === false; sv(); keepY(draw); };
    const a0 = root.querySelector('[data-pladd]'); if (a0) a0.onclick = () => { P.typ.push(Object.assign(JSON.parse(JSON.stringify(PLT_DEF.typ[0])), {id: 'nový', re: 'nový', src: 'vyhlásenie o parametroch výrobcu'})); sv(); keepY(draw); };
    const r0 = root.querySelector('[data-plres]'); if (r0) r0.onclick = () => { PL = JSON.parse(JSON.stringify(PLT_DEF)); setPlt(PL); keepY(draw); };
    root.querySelectorAll('[data-pldel]').forEach(b => b.onclick = () => { P.typ.splice(+b.dataset.pldel, 1); sv(); keepY(draw); }); };
  const vzWire = () => { const ch = () => { vSave(); keepY(draw); }, L = k => V[k];
    root.querySelectorAll('[data-vrez]').forEach(x => { x.onkeydown = e => e.stopPropagation(); x.onchange = () => { const v = Math.round(parseFloat(String(x.value).replace(',', '.'))); V.rez = V.rez || {}; if (v >= 0) V.rez[x.dataset.vrez] = v; else delete V.rez[x.dataset.vrez]; vSave(); }; });
    root.querySelectorAll('[data-vrol]').forEach(b => b.onclick = () => { const [p, r] = b.dataset.vrol.split(':'); V.el[p] = Object.assign({}, V.el[p], {rola: r}); ch(); });
    root.querySelectorAll('[data-vsup]').forEach(b => b.onclick = () => { const [i, t] = b.dataset.vsup.split(':'); V.sup[+i].typ = t; ch(); });
    root.querySelectorAll('[data-vako]').forEach(b => b.onclick = () => { const [i, t] = b.dataset.vako.split(':'); V.con[+i].ako = t; ch(); });
    root.querySelectorAll('[data-von]').forEach(b => b.onclick = () => { const [k, i] = b.dataset.von.split(':'); L(k)[+i].on = !L(k)[+i].on; ch(); });
    root.querySelectorAll('[data-vdel]').forEach(b => b.onclick = () => { const [k, i] = b.dataset.vdel.split(':'); L(k).splice(+i, 1); ch(); });
    root.querySelectorAll('[data-vup]').forEach(b => b.onclick = () => { const [k, i] = b.dataset.vup.split(':'), A = L(k), j = +i; [A[j - 1], A[j]] = [A[j], A[j - 1]]; ch(); });
    root.querySelectorAll('[data-vdn]').forEach(b => b.onclick = () => { const [k, i] = b.dataset.vdn.split(':'), A = L(k), j = +i; [A[j + 1], A[j]] = [A[j], A[j + 1]]; ch(); });
    root.querySelectorAll('[data-vadd]').forEach(b => b.onclick = () => { const k = b.dataset.vadd, id = k[0] + Date.now().toString(36); if (k === 'sup') V.sup.push({id, on: true, sit: 'ul2', pre: '*', typ: 'p', ucel: ''}); else V.con.push({id, on: true, pre: D.rows[0] ? D.rows[0].p : 'N', host: 'V', ako: 'zav', ucel: ''}); ch(); });
    root.querySelectorAll('[data-vf]').forEach(x => { x.onkeydown = e => e.stopPropagation(); x.onchange = () => { const [k, i, f] = x.dataset.vf.split(':'); L(k)[+i][f] = x.value; vSave(); if (x.tagName === 'SELECT') keepY(draw); }; });
    { const r = root.querySelector('[data-vres]'); if (r) r.onclick = () => { V = JSON.parse(JSON.stringify(VZR_DEF)); ch(); }; } };
  const roofHtml = () => { let G = null; try { G = opt.roof ? opt.roof() : null; } catch (e) { G = null; } if (!G) return '<section><p class="pf-rd-e">Otvor zákazku – údaje strechy sú zo zákazky.</p></section>';
    return `<section class="pf-rd">${G.map(([h, L]) => `<h4 class="pf-h4">${esc(h)}</h4><div class="pf-tw"><table class="pf-t pf-rdt"><tbody>${L.map(r => `<tr><td>${esc(r[0])}</td><td class="v">${esc(r[1])}</td><td class="n">${esc(r[2] || '')}</td></tr>`).join('')}</tbody></table></div>`).join('')}</section>`; };
  const draw = () => {
    order();
    const defRow = (r, i) => `<tr data-row="${i}"><td class="pf-dh" title="ťahaním zmeníš poradie / skupinu">⠿</td><td class="pf-p"><input data-f="p" data-i="${i}" value="${esc(r.p)}" maxlength="6"></td><td><input data-f="n" data-i="${i}" value="${esc(r.n)}"></td><td><input data-f="hu" data-i="${i}" value="${esc(r.hu)}" placeholder="Rácsostartó"></td><td class="pf-x"><button data-del="${i}" title="odobrať">−</button></td></tr>`;
    const sw = (r, i, k, a) => `<td class="pf-sw"><button data-sw="${k}" data-i="${i}" class="pf-tg${r[k] ? ' on' : ''}">${a}</button></td>`;      /* jedno slovo – zelené ide, inak nejde */
    const pRow = (r, i) => `<tr draggable="true" data-row="${i}"><td class="pf-p"><b class="pf-bd">${esc(r.p)}</b></td><td class="pf-n">${esc(r.n) || '<i>bez názvu</i>'}</td>${r.fix ? '' : sw(r, i, 'pila', 'Píla') + sw(r, i, 'vyr', 'Výroba')}<td class="pf-mv"><button data-fix="${i}" title="${r.fix ? 'presunúť do Montáž' : 'presunúť do Výroba'}">${r.fix ? '↑' : '↓'}</button></td></tr>`;      /* Výroba = vždy píla aj výroba, bez voľby */
    const pTab = fix => blocks([fix], fix ? 3 : 5, pRow, `<thead><tr><th>Predpona</th><th>Názov</th>${fix ? '' : '<th>Píla</th><th>Výroba</th>'}<th></th></tr></thead>`, 'pf-pl' + (fix ? ' pf-fx' : ''), fix ? 1 : 0);
    const hd = (n, fix) => `<div class="pf-h4r"><h4 class="pf-h4">${n}</h4><button class="pf-ga" data-gadd="${fix ? 1 : 0}">+ skupina</button></div>`;
    root.innerHTML = `<div class="pf-box pf-2" role="dialog" aria-label="Nastavenia – rezivo"><div class="pf-hd"><h2>Nastavenia</h2><nav class="pf-seg">${[['pila', 'Píla a výroba'], ['prvky', 'Prvky'], ['vazniky', 'Väzníky'], ['plechy', 'Plechy'], ['strecha', 'Údaje strechy']].map(([k, n]) => `<button data-tab="${k}" class="${TAB === k ? 'on' : ''}">${n}</button>`).join('')}</nav><span class="pf-sp"></span><button class="pf-cl" data-cl title="zavrieť">✕</button></div>${`
      ${TAB === 'vazniky' ? vzHtml() : TAB === 'plechy' ? plHtml() : TAB === 'strecha' ? roofHtml() : TAB === 'prvky' ? `<section><div class="pf-h4r"><span></span><button class="pf-ga" data-gadd="0">+ skupina</button></div>
        ${blocks([false, true], 5, defRow, '<thead><tr><th></th><th>Predpona</th><th>Názov</th><th>HU</th><th></th></tr></thead>', 'pf-pr', null)}
        <div class="pf-add"><input id="pf-np" placeholder="nová predpona" maxlength="6"><button data-add>Pridať</button></div></section>`
      : `<section>${hd('Montáž', false)}${pTab(false)}${hd('Výroba', true)}${pTab(true)}</section>`}`}</div>`;
    const q = s => root.querySelector(s);
    q('[data-cl]').onclick = close;
    if (TAB === 'vazniky') vzWire(); if (TAB === 'plechy') plWire();
    root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { D.rows.splice(+b.dataset.del, 1); commit(); keepY(draw); });
    root.querySelectorAll('[data-fix]').forEach(b => b.onclick = () => { const r = D.rows[+b.dataset.fix]; r.fix = !r.fix; r.g = ''; if (r.fix) { r.pila = true; r.vyr = true; } commit(); keepY(draw); });
    root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { TAB = b.dataset.tab; EDIT = null; draw(); });
    root.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => { const r = D.rows[+b.dataset.i]; r[b.dataset.sw] = !r[b.dataset.sw]; commit(); keepY(draw); });
    /* skupiny: pridať (hneď na premenovanie), premenovať klikom na názov, zrušiť × */
    root.querySelectorAll('[data-gadd]').forEach(b => b.onclick = () => { const fix = b.dataset.gadd === '1'; D.groups.push({n: newName(fix), fix}); commit(); keepY(draw); });
    root.querySelectorAll('[data-gren]').forEach(b => b.onclick = () => { EDIT = +b.dataset.gren; keepY(draw); });
    root.querySelectorAll('[data-gdel]').forEach(b => b.onclick = () => { const g = D.groups[+b.dataset.gdel]; D.rows.forEach(r => { if (r.g === g.n && r.fix === g.fix) r.g = ''; }); D.groups.splice(+b.dataset.gdel, 1); EDIT = null; commit(); keepY(draw); });
    { const gi = q('[data-gn]'); if (gi) { gi.focus(); gi.select(); const done = () => { if (EDIT == null) return; const g = D.groups[+gi.dataset.gn], v = gi.value.trim(); if (v && !D.groups.some(x => x !== g && x.n === v && x.fix === g.fix)) { D.rows.forEach(r => { if (r.g === g.n && r.fix === g.fix) r.g = v; }); g.n = v; } EDIT = null; commit(); keepY(draw); };
      gi.onkeydown = e => { if (e.key === 'Enter') done(); else if (e.key === 'Escape') { e.stopPropagation(); EDIT = null; keepY(draw); } }; gi.onblur = done; } }
    root.querySelectorAll('input[data-f]').forEach(el => { const set = () => { const r = D.rows[+el.dataset.i], f = el.dataset.f; r[f] = f === 'p' ? el.value.toUpperCase() : el.value; };
      el.oninput = () => { set(); later(); }; el.onchange = () => { set(); commit(); if (el.dataset.f === 'p') keepY(draw); }; });
    /* ťahanie: na riadok = pred neho (jeho skupina a časť), na nadpis / prázdnu skupinu = do skupiny, na prázdnu časť = do časti bez skupiny */
    root.querySelectorAll('.pf-dh').forEach(h => { const tr = h.closest('tr'); h.onpointerdown = () => { tr.draggable = true; }; tr.addEventListener('dragend', () => { tr.draggable = false; }); });
    root.querySelectorAll('.pf-blk').forEach(t => {
      t.addEventListener('dragstart', e => { const tr = e.target.closest('tr[data-row]'); if (!tr) return; DRAG = +tr.dataset.row; tr.classList.add('pf-dg'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(DRAG)); } catch (x) { /* nič */ } });
      t.addEventListener('dragover', e => { if (DRAG == null) return; e.preventDefault(); const tr = e.target.closest('tr[data-row], tr.pf-em, .pf-gt'); root.querySelectorAll('.pf-ins').forEach(x => x.classList.remove('pf-ins')); if (tr) tr.classList.add('pf-ins'); });
      t.addEventListener('drop', e => { if (DRAG == null) return; e.preventDefault(); const tr = e.target.closest('tr[data-row]') || e.target.closest('[data-gi]'); const r = D.rows[DRAG], sec = t.dataset.sec;
        let fix = sec == null ? r.fix : sec === '1', g = '', at;
        const t0 = tr && tr.dataset.row != null ? D.rows[+tr.dataset.row] : null; if (t0 === r) { DRAG = null; draw(); return; }
        D.rows.splice(DRAG, 1);
        if (t0) { g = t0.g; fix = t0.fix; at = D.rows.indexOf(t0); }
        else if (tr && tr.dataset.gi != null) { const G = D.groups[+tr.dataset.gi]; g = G.n; fix = G.fix; at = D.rows.findIndex(x => x.g === g && x.fix === fix); if (at < 0) at = D.rows.length; }
        else at = D.rows.length;
        r.g = g; if (r.fix !== fix) { r.fix = fix; if (fix) { r.pila = true; r.vyr = true; } }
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
