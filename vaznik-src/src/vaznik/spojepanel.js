// ================================================================== SPOJE – okno v strede nad stmaveným modelom (tlačidlo Spoje v hlavičke) + úzky súhrn v 2D
// 12. 12. 2026 používateľ: „v spojoch bude všetko – čo sa musí robiť, vypisovať či nastavovať pre spoje; prehľad na prvú šupu“.
// Varianty z 12. 12.: hlavička Spoje = okno v strede, model stmavený (04); v 2D ikona dole = úzky súhrn vpravo (06) – materiál so skladom a použité bloky.
// Bez zbytočných textov: symbol, kód, počet, zloženie; popis symbolu len v title.
import {lib, typeList, saveType, isSeedType, resetType, GROUPS, prStk, stockItem, stockQty} from './spkat.js';
import {symIcoL, ruleFor} from './spui.js';
import {SIT_N, KR_E, krPair, navrh2d, stOk} from './navrh2d.js';
import {contacts, extCross, lowBlocked} from './spoje.js';
import {SPP} from './spravidla.js';
import {getR2d, getS2d, setR2d, setS2d, getKr, setKr, getSt, setSt, getAoff, setAoff, getRo, setRo, getSp, setSp, getCmb, setCmb, getSg, setSg} from './spkat.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const nf = n => Number(n).toLocaleString('sk-SK');
const ST = {all: false, sel: null, anim: false, menu: null, exp: null, sheets: [], cur: null, allSit: false, card: 'sp'};
export const spojeSel = id => { ST.cur = id; };      /* 13. 12.: po položení nového detailu sa otvorí jeho list */      /* otvorí okno so zložením bloku (po položení nového detailu) */

/* materiál zákazky = Σ (počet symbolov × množstvo na symbol); C = {typ: počet} */
export function spojeMat(C) { const L = lib(true), need = {};
  typeList(L).forEach(t => { const n = C[t.id] || 0; if (n) (t.it || []).forEach(q => { need[q.pr] = (need[q.pr] || 0) + n * (+q.n || 0); }); });
  return Object.entries(need).map(([id, n]) => { const p = L.pr[id] || {id, sk: id}, x = L.pr[id] && stockItem(p), q = x ? stockQty(p) : null;
    return {id, n, sk: p.sk, q, st: q == null ? 'na' : q >= n ? 'ok' : 'bad'}; }).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true})); }
/* 12. 12. používateľ: stav z inventúry sa tu neukazuje (ani čísla, ani farby) – len potreba zákazky */
const matHtml = M => M.length ? M.map(m => `<div class="sj-m" title="${esc(m.sk)}"><b>${nf(m.n)}</b><span>${esc(m.sk)}</span></div>`).join('') : '<div class="sj-e">–</div>';

/* ÚZKY SÚHRN (2D, ikona dole): materiál so skladom + použité bloky */
export function spojeSumHtml(C) { const L = lib(true), U = typeList(L).filter(t => C[t.id]);
  return `<section class="sj-sec"><div class="sj-sum"><h4>Materiál</h4>${matHtml(spojeMat(C))}</div></section><section class="sj-sec"><div class="sj-sum"><h4>Bloky</h4><div class="sj-bl">${U.map(t => `<span title="${esc(t.id + (t.sk ? ' · ' + t.sk : ''))}">${symIcoL(t, 20)}<b>${esc(t.id)}</b><i>${C[t.id]}</i></span>`).join('') || '<div class="sj-e">–</div>'}</div></div></section>`; }

async function counts(cx, withSk) { const P2 = await import('./plan2d.js'), d = await P2.plan2dData({zk: cx.zk, dxf: cx.pd}), C = {};
  d.syms.forEach(q => { C[q.n] = (C[q.n] || 0) + 1; }); return withSk ? {C, sk: d.sklad || {}, set: P2.setSklad} : C; }

/* OKNO SPOJE (12. 12. používateľ: K4b, ale len malé okno pri bloku „so šmrncom“): zoznam blokov jedným riadkom textu,
   klik na blok = malé okno vedľa neho; materiál rozdelený Kovanie · Spojovací · Doplnky, každá časť s vlastným + */
const SEC = [['kov', 'Kovanie'], ['sp', 'Spojovací'], ['dop', 'Doplnky']];
const prSort = L => Object.values(L.pr).sort((a, b) => a.sk.localeCompare(b.sk, 'sk', {numeric: true}));
/* malé okno so zložením bloku – v okne Spoje aj samostatne po položení vlastného detailu */
function popHtml(t, n, L, PR, anim) {
  const opt = (g, cur) => { const o = p => `<option value="${esc(p.id)}"${p.id === cur ? ' selected' : ''}>${esc(p.sk)}</option>`, A = PR.filter(p => p.g === g), S = A.filter(p => p.id === cur || prStk(p)), O = A.filter(p => !S.includes(p)); return S.map(o).join('') + (O.length ? `<optgroup label="mimo skladu">${O.map(o).join('')}</optgroup>` : ''); };      /* 13. 12. používateľ: výber musí ponúknuť aj iné prostriedky – najprv zo skladu, potom ostatné */
  /* + = vlastná ponuka (nie výber prehliadača): najprv čo je na sklade, pod čiarou ostatné z tej skupiny */
  const menu = g => { const A = PR.filter(p => p.g === g), S = A.filter(prStk), O = A.filter(p => !prStk(p)); return `<div class="sj-mn">${S.map(p => `<button data-jadd="${esc(p.id)}">${esc(p.sk)}</button>`).join('')}${S.length && O.length ? '<hr>' : ''}${O.map(p => `<button class="o" data-jadd="${esc(p.id)}">${esc(p.sk)}</button>`).join('')}${A.length ? '' : '<em>–</em>'}</div>`; };
  /* 13. 12. používateľ (návrh 2): zloženie ako tabuľka Ks · Prostriedok · Skupina, jeden „+ riadok“ (ponuka po skupinách) */
  const GN = Object.fromEntries(SEC), I = (t.it || []).map((q, i) => [q, i]);
  const menuAll = () => `<div class="sj-mn sj-mn2">${SEC.map(([g, gn]) => { const A = PR.filter(p => p.g === g); if (!A.length) return ''; const S = A.filter(prStk), O = A.filter(p => !prStk(p)); return `<h6>${gn}</h6>${S.map(p => `<button data-jadd="${esc(p.id)}">${esc(p.sk)}</button>`).join('')}${S.length && O.length ? '<hr>' : ''}${O.map(p => `<button class="o" data-jadd="${esc(p.id)}">${esc(p.sk)}</button>`).join('')}`; }).join('')}</div>`;
  /* 13. 12. používateľ: moderné okno – skupiny ako nadpisy, rovnaký prostriedok v jednom riadku (polohy v uzle sa rozbalia), bez tabuľkových rámikov */
  const G2 = {}; I.forEach(([q, i]) => { const g = (L.pr[q.pr] || {}).g || 'sp'; ((G2[g] = G2[g] || {})[q.pr] = G2[g][q.pr] || []).push([q, i]); });
  /* 13. 12. používateľ: výmena prostriedku – vlastná ponuka: Na sklade / Mimo skladu jasne oddelené */
  const swMenu = (cur, i) => { const g = (L.pr[cur] || {}).g || 'sp', A = PR.filter(p => p.g === g), S = A.filter(prStk), O = A.filter(p => !prStk(p)), b = p => `<button class="${p.id === cur ? 'cur' : ''}" data-jsw="${esc(t.id)}:${i}:${esc(p.id)}">${esc(p.sk)}</button>`;
    return `<div class="sj-sw">${S.length ? `<h6>Na sklade</h6>${S.map(b).join('')}` : ''}${O.length ? `<h6 class="o">Mimo skladu</h6><div class="o">${O.map(b).join('')}</div>` : ''}</div>`; };
  const nm = id => esc((L.pr[id] || {}).sk || id), row = ([q, i], sub) => `<div class="sj-r${sub ? ' sub' : ''}"><input class="sj-n" data-jn="${esc(t.id)}:${i}" type="number" min="1" step="1" value="${esc(q.n)}"><span class="sj-x">×</span><span class="sj-p${ST.menu === 'sw:' + i ? ' on' : ''}" data-jmenu="sw:${i}">${sub ? '<i>poloha ' + sub + '</i>' : nm(q.pr)}</span>${n && !sub ? `<em class="sj-tot">${n * (+q.n || 0)}</em>` : ''}<button class="sj-del" data-jd="${esc(t.id)}:${i}" title="odobrať">✕</button></div>${ST.menu === 'sw:' + i ? swMenu(q.pr, i) : ''}`;
  const grp = SEC.map(([g, gn]) => !G2[g] ? `<div class="sj-g sj-g-${g} e"><h6>${gn}<span>– žiadne</span></h6></div>` : `<div class="sj-g sj-g-${g}"><h6>${gn}</h6>${Object.entries(G2[g]).map(([pr, R]) => { if (R.length === 1) return row(R[0]); const k = t.id + ':' + pr, op = ST.exp === k, s = R.reduce((a, [q]) => a + (+q.n || 0), 0);
    return `<div class="sj-r sj-rm${op ? ' op' : ''}"><b class="sj-n0">${s}</b><span class="sj-x">×</span><span class="sj-p">${nm(pr)}</span>${n ? `<em class="sj-tot">${n * s}</em>` : ''}<button class="sj-exp" data-jexp="${esc(k)}">${R.length} polohy <svg viewBox="0 0 20 20" width="11" height="11"><path d="${op ? 'M6 12l4-4 4 4' : 'M6 8l4 4 4-4'}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>${op ? R.map((x, j) => row(x, j + 1)).join('') : ''}`; }).join('')}</div>`).join('');
  return `<div class="sj-pop sj-pop3${anim ? ' in' : ''}" id="sj-pop"><div class="sj-ph"><span class="sj-pi">${symIcoL(t, 30)}</span><div><b>${esc(t.proj ? 'Detail ' + t.num : t.id)}</b><small>${n ? n + '× v projekte' : 'nie je v projekte'}</small></div><button class="sj-px" data-jpx title="zavrieť">✕</button></div>
    <div class="sj-body">${grp || '<div class="sj-e">Zatiaľ bez prostriedkov.</div>'}</div>
    <div class="sj-ft"><div class="sj-ad"><button class="sj-add${ST.menu === 'all' ? ' on' : ''}" data-jmenu="all">+ pridať prostriedok</button>${ST.menu === 'all' ? menuAll() : ''}</div>${t.own && isSeedType(t.id) ? `<button class="sj-rs" data-jr="${esc(t.id)}">↺ pôvodné</button>` : ''}</div></div>`; }
function popWire(root, t, L, redo, onClose) {
  const its = q => (q.it || []).map(z => Object.assign({}, z)), put = it => { if (t.proj) import('./plan2d.js').then(m => { m.setProjType(t.id, it); redo(); }); else { saveType(Object.assign({}, t, {it}), false); redo(); } };      /* detail projektu sa ukladá pri zákazke */
  const ix = s => +s.split(':')[1];
  root.querySelectorAll('[data-jpx]').forEach(b => b.onclick = ev => { ev.stopPropagation(); ST.menu = null; onClose(); });
  root.querySelectorAll('[data-jp]').forEach(s => s.onchange = () => { const a = its(t); a[ix(s.dataset.jp)].pr = s.value; put(a); });
  root.querySelectorAll('[data-jn]').forEach(s => { s.onkeydown = e => e.stopPropagation(); s.onchange = () => { const a = its(t); a[ix(s.dataset.jn)].n = Math.max(1, Math.round(+s.value || 1)); put(a); }; });
  root.querySelectorAll('[data-jd]').forEach(b => b.onclick = () => { const a = its(t); a.splice(ix(b.dataset.jd), 1); put(a); });
  root.querySelectorAll('[data-jmenu]').forEach(b => b.onclick = ev => { ev.stopPropagation(); ST.menu = ST.menu === b.dataset.jmenu ? null : b.dataset.jmenu; redo(); });
  root.querySelectorAll('[data-jadd]').forEach(b => b.onclick = ev => { ev.stopPropagation(); ST.menu = null; put(its(t).concat([{pr: b.dataset.jadd, n: 1}])); });
  root.querySelectorAll('[data-jr]').forEach(b => b.onclick = () => { resetType(b.dataset.jr); redo(); });
  root.querySelectorAll('[data-jsw]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const [, i, pr] = b.dataset.jsw.split(':'), a = its(t); ST.menu = null; if (a[+i]) { a[+i].pr = pr; put(a); } });
  root.querySelectorAll('[data-jexp]').forEach(b => b.onclick = ev => { ev.stopPropagation(); ST.exp = ST.exp === b.dataset.jexp ? null : b.dataset.jexp; redo(); });
}
/* SAMOSTATNÁ POMOCNÁ TABUĽKA (12. 12. používateľ): po položení vlastného detailu sa neotvára celé okno Spoje, len malé okno na zadanie prostriedkov */
export async function spojeQuick(host, cx, id, close) {
  const C = await counts(cx), L = lib(true), t = L.ty[id]; if (!t) { close(); return; }
  const first = !host.firstChild; host.innerHTML = popHtml(t, C[id] || 0, L, prSort(L), first);
  const P = host.firstChild; P.onclick = ev => { ev.stopPropagation(); if (ST.menu && !ev.target.closest('.sj-mn,[data-jmenu]')) { ST.menu = null; spojeQuick(host, cx, id, close); } };
  popWire(host, t, L, () => spojeQuick(host, cx, id, close), close);
}
/* 13. 12. používateľ: LIST SPOJA (ako nový hárok v Exceli) – hore popis, pod ním spojovací materiál, pod ním pravidlá ukladania v 2D */
const GN2 = Object.fromEntries(GROUPS);
/* 13. 12. používateľ: Kríženie ako hárok – na začiatku prázdne; pravidlo = riadok „prvok × s čím“, dá sa pridať, upraviť, odobrať */
function krCnt() { const R = typeof window !== 'undefined' && window.__vaz && window.__vaz.VZ.R, cnt = {};
  if (R && R.sol && !R.stub) { try { contacts(R).forEach(c => { const p = krPair(c); cnt[p] = (cnt[p] || 0) + 1; }); } catch (e) {} } return cnt; }
const krList = t => (getKr()[t.id] || []).slice();
function krHtml(t) { const cnt = krCnt(), A = krList(t), key = (a, b) => [a, b].sort().join('×'), E = KR_E.map(e => e[0]);
  const nm = p => (KR_E.find(e => e[0] === p) || [p, p])[1];
  /* 13. 12. používateľ: hlavný prvok je nadpis skupiny, pod ním len prvky, s ktorými sa kríži; v ponuke len ešte možné kombinácie (žiadne duplicity, ani obrátene) */
  const used = (i, a, b) => A.some((x, j) => { if (j === i) return false; const [c, d] = x.split('×'); return c && d && key(c, d) === key(a, b); });
  const G = {}; A.forEach((x, i) => { const b = x.split('×')[1] || ''; (G[b] = G[b] || []).push(i); });
  const mains = E.filter(p => G[p]), free = b => E.filter(p => !used(-1, p, b));
  const opt = (L, v, ph) => `<option value=""${v ? '' : ' selected'}>${ph}</option>${L.map(p => `<option value="${p}"${p === v ? ' selected' : ''}>${esc(nm(p))}</option>`).join('')}`;
  /* 13. 12. používateľ: Kríženie a Stretnutie spolu – pri prvku hneď aj kde sa stretávajú */
  /* 13. 12. používateľ: miesto a poloha ako ukážky na výber (kresbičky), nie ďalšie zoznamy */
  /* 13. 12. používateľ (alternatíva 14): malé jednofarebné ikony bez rámikov, vybraná biela */
  const SGA = [['', 'všade, kde sa dotýkajú', '<svg width="18" height="14" viewBox="0 0 18 14"><path d="M1 7h16M6 1v6M12 1v12" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>'],
    ['1', 'len v priesečníku osí', '<svg width="18" height="14" viewBox="0 0 18 14"><path d="M1 7h16M9 1v12" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 1.5" fill="none"/><circle cx="9" cy="7" r="2" fill="currentColor"/></svg>']];
  const ln = c => `<svg width="20" height="10" viewBox="0 0 20 10"><path d="M1 5h18" stroke="currentColor" stroke-width="1.2"/>${c.map(x => `<circle cx="${x}" cy="5" r="1.8" fill="currentColor"/>`).join('')}</svg>`;
  const SGP = [['', 'kdekoľvek na prvku', ln([3, 10, 17])], ['e', 'len koncová podpora', ln([3, 17])], ['m', 'len stredná podpora', ln([10])]];
  const sg = (pr, f, v, L) => `<span class="kr-sg">${L.map(([k, l, i]) => `<button type="button" class="${k === v ? 'on' : ''}" data-sg="${pr}:${f}:${k}" title="${l}">${i}</button>`).join('')}</span>`;
  const SS = getSt()[t.id] || {}, sel2 = (pr, f, v, L) => `<select class="sj-ks" data-st="${pr}:${f}">${L.map(([k, l]) => `<option value="${k}"${k === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
  let CC = []; { const R = typeof window !== 'undefined' && window.__vaz && window.__vaz.VZ.R; if (R && R.sol && !R.stub) { try { CC = contacts(R); } catch (e) {} } }
  const nX = (pr, s) => { if (!(+(s || {}).ext > 0)) return 0; const R = typeof window !== 'undefined' && window.__vaz && window.__vaz.VZ.R; try { return extCross(R, +s.ext).filter(c => krPair(c) === pr && c.d <= +s.ext && (!s.exA || s.exA === (String(c.tm).match(/^\d*x?([A-Za-z]+)/) || [, ''])[1].toUpperCase().replace(/^OF$/, 'O'))).length; } catch (e) { return 0; } };
  const jn = getSp().join, R0 = typeof window !== 'undefined' && window.__vaz && window.__vaz.VZ.R, okL = (c, s) => !(s && s.low) || (+s.low === 2 ? lowBlocked(R0, c) : !lowBlocked(R0, c)), nOk = (pr, s) => CC.filter(c => krPair(c) === pr && stOk(c, s, jn) && okL(c, s)).length + nX(pr, s), nReg = (pr, s) => CC.filter(c => krPair(c) === pr && stOk(c, s, jn) && okL(c, s)).length;
  /* 13. 12. používateľ: predĺžená os – zapnúť a zadať, o koľko mm sa os môže predĺžiť */
  /* 13. 12. používateľ: „len ak os cestou nepretne iný väzník“ (spodný pás končí na prvom väzníku) – pri dvojici v Krížení */
  const lwI = (x, tl) => `<svg width="22" height="14" viewBox="0 0 22 14"><path d="M1 7h17" stroke="currentColor" stroke-width="1.5"/><path d="M19 1v12" stroke="currentColor" stroke-width="1.8"/><path d="M9 2v10" stroke="currentColor" stroke-width="${x ? 1 : 1.6}"${x ? ' stroke-dasharray="1.6 1.4" opacity=".7"' : ''}/>${x ? '<path d="M6 4l6 6M12 4l-6 6" stroke="currentColor" stroke-width="1.1"/>' : ''}</svg>`;
  /* 13. 12. používateľ: dve voľby – „len ak os cestou NEpretne iný väzník“ (napr. oba pásy N1, N2) a „len ak PRETNE“ (len horný pás N6) */
  const lwH = (pr, s) => `<span class="kr-sg kr-lw"><button type="button" class="${+s.low === 1 ? 'on' : ''}" data-sglw="${pr}:1" title="len ak os prvku cestou k bodu spoja NEPRETNE iný väzník (napr. spodný aj horný pás – N1, N2 pri nárožáku)">${lwI(1)}</button><button type="button" class="${+s.low === 2 ? 'on' : ''}" data-sglw="${pr}:2" title="len ak os prvku cestou k bodu spoja PRETNE iný väzník (spodný pás skončil na prvom valbovom – len horný pás, napr. N6)">${lwI(0)}</button></span>`;
  const exH = (pr, s, a) => `<span class="kr-sg kr-ex"><button type="button" class="${s.ext ? 'on' : ''}" data-sgx="${pr}" data-sgxa="${a}" title="predĺžená os – aj keď sa prvky nespájajú, os predĺžená najviac o zadanú dĺžku pretne os druhého"><svg width="22" height="14" viewBox="0 0 22 14"><path d="M1 13L9 5" stroke="currentColor" stroke-width="1.5"/><path d="M9 5l4-4" stroke="currentColor" stroke-width="1.2" stroke-dasharray="1.6 1.4"/><path d="M15 1v12" stroke="currentColor" stroke-width="1.5"/><circle cx="15" cy="1.8" r="1.6" fill="currentColor"/></svg></button>${s.ext ? `<label class="ro-in kr-mm"><input type="number" step="10" min="0" data-sgxl="${pr}" value="${+s.ext}"><i>mm</i></label>` : ''}</span>`;
  const row = (i, b) => { const a = A[i].split('×')[0], L = E.filter(p => p === a || !used(i, p, b)), pr = a ? key(a, b) : '', s = SS[pr] || {}, all = a ? cnt[pr] || 0 : '', k = a ? nReg(pr, s) : '', kx = a ? nX(pr, s) : 0;
    return `<div class="kr-r"><select class="sj-ks" data-krs="${i}:0">${opt(L, a, 'vyber prvok')}</select>${a ? sg(pr, 'ax', s.ax ? '1' : '', SGA) + sg(pr, 'pos', s.pos || '', SGP) + exH(pr, s, a) + lwH(pr, s) : '<span></span><span></span>'}<span class="kr-n">${a ? k + (k !== all ? '<small>z ' + all + '</small>' : '<small>miest</small>') + (kx ? `<small class="kr-px">+ ${kx} predĺžením</small>` : '') : ''}</span><button class="sj-kd" data-krd="${i}" title="odobrať">✕</button></div>`; };
  const grp = b => { const I = G[b], s = I.reduce((a, i) => { const x = A[i].split('×')[0]; return a + (x ? nOk(key(x, b), SS[key(x, b)]) : 0); }, 0), n = I.filter(i => A[i].split('×')[0]).length, more = !I.some(i => !A[i].split('×')[0]) && free(b).length;
    return `<div class="kr-g"><header><b>${esc(nm(b))}</b><i>${n}</i><span>kríži sa s</span><em>${s} miest</em><button class="sj-kd" data-krg="${b}" title="odobrať celú skupinu">✕</button></header>${I.map(i => row(i, b)).join('')}${more ? `<button class="kr-add" data-kra="${b}">+ pridať prvok</button>` : ''}</div>`; };
  const nw = G[''] ? G[''].map(i => { const L = E.filter(p => !mains.includes(p) && E.some(q => !used(i, q, p))); return `<div class="kr-g nw"><header><select class="sj-ks kr-m" data-krs="${i}:1">${opt(L, '', 'vyber hlavný prvok')}</select><button class="sj-kd" data-krd="${i}" title="zrušiť">✕</button></header></div>`; }).join('') : '';
  const body = mains.map(grp).join('') + nw;
  return `<div class="kr">${body || '<div class="kr-0">Zatiaľ bez pravidla – tlačidlo A tento spoj nekladie.</div>'}${G[''] ? '' : '<button class="sj-ms sj-ka" data-kra="">+ pridať hlavný prvok</button>'}</div>`; }
/* 13. 12. používateľ: karta Natočenie s ukážkou – pôdorys dvojice (hlavný prvok vodorovne, druhý zvislo), os, podľa ktorej sa symbol točí, a symbol spoja natočený presne tak, ako ho položí A */
const krPairsOf = id => (getKr()[id] || []).map(x => x.split('×')).filter(p => p[0] && p[1]);
/* dvojice pre Natočenie: vlastné z Kríženia + pri zlúčenom spoji tie, kde sa stretnú oba zdrojové spoje */
function roPairs(t) { const own = krPairsOf(t.id), K = p => [...p].sort().join('×'), out = own.slice();
  getCmb().filter(z => z.c === t.id && z.a && z.b).forEach(z => { const B = new Set(krPairsOf(z.b).map(K)); krPairsOf(z.a).filter(p => B.has(K(p))).forEach(p => { if (!out.some(q => K(q) === K(p))) out.push(p); }); });
  return out; }
/* 13. 12. používateľ: natočenie a odsadenie aj pre spoje zo Segmentu – podľa osi hlavného prvku */
function roSegHtml(t) { const L = getSg()[t.id] || [], nm = p => (KR_E.find(e => e[0] === p) || [p, p])[1];
  return L.map((g, i) => { if (!g.m) return ''; const r = ((+g.r || 0) % 360 + 360) % 360, k = 0.08, cl = v => Math.max(-34, Math.min(34, v)), ox = cl((+g.dx || 0) * k), oy = cl(-(+g.dy || 0) * k), c = g.m === 'POM' ? 'pm' : 'wd';
    const pv = `<div class="ro-pv"><svg viewBox="0 0 160 96" width="160" height="96"><rect x="6" y="40" width="148" height="16" rx="2" class="${c}"/><rect x="22" y="8" width="14" height="80" rx="2" class="wd"/><rect x="124" y="8" width="14" height="80" rx="2" class="wd"/><line x1="2" y1="48" x2="158" y2="48" class="hl"/><path d="M158 48l-7-4v8z" class="hla"/><text x="40" y="70" class="lb">${esc(nm(g.m))}</text></svg><span class="ro-sym" style="transform:translate(calc(-50% + ${ox}px),calc(-50% + ${oy}px)) rotate(${-r}deg)">${symIcoL(t, 34)}</span><em class="ro-deg">${r}°</em></div>`;
    return `<div class="kr-g"><header><b>${esc(nm(g.m))}</b><span>segment – natočenie pri</span></header><div class="ro-r"><span class="st-a">úseky</span>${pv}<div class="ro-c"><div class="ro-l">Symbol podľa osi</div><div class="ro-seg"><button class="on">${esc(nm(g.m))}</button></div>
      <div class="ro-l">Pootočenie</div><div class="ro-an"><button data-sgrr="${i}:-45" title="o 45° doľava">⟲</button><label class="ro-in"><input type="number" step="1" data-sgf="${i}:r" value="${+g.r || 0}"><i>°</i></label><button data-sgrr="${i}:45" title="o 45° doprava">⟳</button>${[0, 90, 180, 270].map(d => `<button class="q${(+g.r || 0) === d ? ' on' : ''}" data-sgrq="${i}:${d}">${d}°</button>`).join('')}</div>
      <div class="ro-l">Odsadenie od bodu</div><div class="ro-of"><label class="ro-in"><span>po osi</span><input type="number" step="10" data-sgf="${i}:dx" value="${+g.dx || 0}"><i>mm</i></label><label class="ro-in"><span>kolmo</span><input type="number" step="10" data-sgf="${i}:dy" value="${+g.dy || 0}"><i>mm</i></label></div></div></div></div>`; }).join(''); }
function roHtml(t) { const A = roPairs(t), S = getRo()[t.id] || {}, key = (a, b) => [a, b].sort().join('×'), nm = p => (KR_E.find(e => e[0] === p) || [p, p])[1];
  const SGH = roSegHtml(t); if (!A.length) return SGH ? `<div class="kr">${SGH}</div>` : '<div class="kr"><div class="kr-0">Najprv v karte Kríženie alebo Segment pridaj, kde sa spoj kladie (alebo v Špeciálne zlúčenie spojov, ktorého výsledok je tento spoj).</div></div>';
  const G = {}; A.forEach(([a, b]) => (G[b] = G[b] || []).push(a));
  const bar = (p, hor) => { const c = p === 'POM' ? 'pm' : 'wd'; return hor ? `<rect x="6" y="40" width="148" height="16" rx="2" class="${c}"/>` : `<rect x="72" y="4" width="16" height="36" rx="2" class="${c}"/>`; };
  const prev = (a, b, s) => { const ref = s.ref || a, base = ref === b ? 0 : 270, r = (base + (+s.r || 0)) % 360, ba = base * Math.PI / 180, k = 0.08, cl = v => Math.max(-34, Math.min(34, v)), ox = cl(((+s.dx || 0) * Math.cos(ba) - (+s.dy || 0) * Math.sin(ba)) * k), oy = cl(-((+s.dx || 0) * Math.sin(ba) + (+s.dy || 0) * Math.cos(ba)) * k), hl = ref === b ? '<line x1="2" y1="48" x2="158" y2="48" class="hl"/><path d="M158 48l-7-4v8z" class="hla"/>' : '<line x1="80" y1="2" x2="80" y2="60" class="hl"/><path d="M80 60l-4-7h8z" class="hla"/>';
    return `<div class="ro-pv"><svg viewBox="0 0 160 96" width="160" height="96">${bar(b, 1)}${bar(a, 0)}<line x1="2" y1="48" x2="158" y2="48" class="ax"/><line x1="80" y1="56" x2="80" y2="2" class="ax"/>${hl}<text x="6" y="36" class="lb">${esc(nm(b))}</text><text x="92" y="14" class="lb">${esc(nm(a))}</text></svg><span class="ro-sym" style="transform:translate(calc(-50% + ${ox}px),calc(-50% + ${oy}px)) rotate(${-r}deg)">${symIcoL(t, 34)}</span><em class="ro-deg">${r}°</em></div>`; };
  const rowR = (a, b) => { const pr = key(a, b), s = S[pr] || {}, ref = s.ref || a, seg = (v, l) => `<button class="${ref === v ? 'on' : ''}" data-rot="${pr}:${v}">${l}</button>`;
    return `<div class="ro-r"><span class="st-a">${esc(nm(a))}</span>${prev(a, b, s)}<div class="ro-c"><div class="ro-l">Symbol podľa osi</div><div class="ro-seg">${seg(a, esc(nm(a)))}${a !== b ? seg(b, esc(nm(b))) : ''}</div>
      ${1 ? `<div class="ro-l">Pootočenie</div><div class="ro-an"><button data-rotr="${pr}:-45" title="o 45° doľava">⟲</button><label class="ro-in"><input type="number" step="1" data-roin="${pr}" value="${+s.r || 0}" title="vlastný uhol – napíš a Enter"><i>°</i></label><button data-rotr="${pr}:45" title="o 45° doprava">⟳</button>${[0, 90, 180, 270].map(d => `<button class="q${(+s.r || 0) === d ? ' on' : ''}" data-rotq="${pr}:${d}">${d}°</button>`).join('')}</div>` + `<div class="ro-l">Odsadenie od bodu</div><div class="ro-of"><label class="ro-in"><span>po osi</span><input type="number" step="10" data-roof="${pr}:dx" value="${+s.dx || 0}" title="+ v smere osi, − proti nej"><i>mm</i></label><label class="ro-in"><span>kolmo</span><input type="number" step="10" data-roof="${pr}:dy" value="${+s.dy || 0}" title="+ vľavo od osi, − vpravo"><i>mm</i></label><label class="ro-in" title="pri šikmom napojení sa odsadenie po osi zväčší – 100 % = symbol ostane rovnako ďaleko od nosného prvku ako pri kolmom napojení (napr. pri 45° o 41 %, pri 22° o 160 %)"><span>šikmé napojenie</span><input type="number" step="10" min="0" data-roof="${pr}:ang" value="${+s.ang || 0}"><i>%</i></label></div>` : '<div class="ro-l mu">symbol ostáva natočený tak, ako ho program kladie doteraz</div>'}</div></div>`; };
  return `<div class="kr">${KR_E.map(e => e[0]).filter(b => G[b]).map(b => `<div class="kr-g"><header><b>${esc(nm(b))}</b><span>natočenie pri</span></header>${G[b].map(a => rowR(a, b)).join('')}</div>`).join('')}${SGH}</div>`; }
/* 13. 12. používateľ: krajšie zoznamy – vlastná rozbaľovacia ponuka namiesto systémovej (select ostáva skrytý, zmena ide cez jeho onchange) */
function ddEnh(root) { root.querySelectorAll('select.sj-ks').forEach(s => { const w = document.createElement('div'), lab = () => (s.options[s.selectedIndex] || {}).text || '';
  w.className = 'dd' + (!s.value && /^vyber/.test(lab()) ? ' ph' : ''); w.innerHTML = `<button class="dd-b" type="button"><span>${esc(lab())}</span><svg viewBox="0 0 20 20" width="12" height="12"><path d="M6 8l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  s.style.display = 'none'; s.after(w);
  w.firstChild.onclick = ev => { ev.stopPropagation(); const op = root.querySelector('.dd-m'); if (op) { const mine = op.parentElement === w; op.remove(); root.querySelectorAll('.dd.op').forEach(x => x.classList.remove('op')); if (mine) return; }
    const m = document.createElement('div'); m.className = 'dd-m ap-scr'; m.innerHTML = [...s.options].filter(o => !o.disabled && !(o.value === '' && /^vyber/.test(o.text))).map(o => `<button type="button" data-v="${esc(o.value)}" class="${o.selected ? 'on' : ''}">${esc(o.text)}</button>`).join('') || '<em>nič ďalšie</em>';
    w.appendChild(m); w.classList.add('op');
    m.querySelectorAll('[data-v]').forEach(b => b.onclick = e => { e.stopPropagation(); s.value = b.dataset.v; m.remove(); s.onchange && s.onchange(); });
    const off = e => { if (!w.contains(e.target)) { m.remove(); w.classList.remove('op'); document.removeEventListener('mousedown', off, true); } }; document.addEventListener('mousedown', off, true); }; }); }
/* 13. 12. používateľ: karta Špeciálne – zvláštne pravidlá, ktoré si zapneš / vypneš */
function cmbHtml() { const L = lib(true), T = typeList(L), Z = getCmb(), opt = (v, ph) => `<option value=""${v ? '' : ' selected'}>${ph}</option>${T.map(x => `<option value="${esc(x.id)}"${x.id === v ? ' selected' : ''}>${esc(x.id)}${x.sk ? ' – ' + esc(x.sk) : ''}</option>`).join('')}`;
  return `<div class="kr-g spc cmb"><div class="spc-h"><b>Zlúčenie spojov</b><p>Keď na jednom mieste vyjdú oba spoje, dá sa namiesto nich jeden (napr. horný pás + spodný pás = spoj na oba pásy). Polohu a natočenie zlúčeného spoja nastavíš pri ňom v karte Natočenie.</p></div>
    ${Z.map((z, i) => `<div class="cmb-r"><select class="sj-ks" data-cmb="${i}:a">${opt(z.a, 'vyber spoj')}</select><span class="cmb-o">+</span><select class="sj-ks" data-cmb="${i}:b">${opt(z.b, 'vyber spoj')}</select><span class="cmb-o">=</span><select class="sj-ks" data-cmb="${i}:c">${opt(z.c, 'vyber spoj')}</select><button class="sj-kd" data-cmbd="${i}" title="odobrať">✕</button></div>`).join('')}
    <button class="kr-add" data-cmba>+ pridať zlúčenie</button></div>`; }
function spcHtml(t) { const S = getSp();
  const it = (k, on, h, p, extra) => `<div class="spc-r"><button class="sj-tg${on ? ' on' : ''}" data-spc="${k}"></button><div><b>${h}</b><p>${p}</p>${on && extra ? extra : ''}</div></div>`;
  return `<div class="kr"><div class="spc-n">Platí naraz pre všetky spoje.</div><div class="kr-g spc">${it('join', !!S.join, 'Spojiť osi pomúrnic, ktoré sa dotýkajú', 'Keď sa pomúrnica hranou dotýka inej pomúrnice (napr. v rohu), jej os sa predĺži až po os tej druhej. Priesečník osí sa potom nájde aj tam, kde sa osi v pôdoryse nestretnú. Platí pri voľbe „len v priesečníku osí“.')}
    ${it('dup', !!S.dup, 'Jeden spoj v bode spojenia osí', 'Keď prvok prechádza bodom, kde sa spojili osi dvoch pomúrnic (napr. nárožák cez roh), pretína obe pomúrnice v tom istom bode – položí sa tam len jeden spoj, presne do toho bodu. Inde sa spoje nezlučujú.')}</div>${cmbHtml()}</div>`; }
/* 13. 12. používateľ: karta SEGMENT – hlavný prvok, prvky, ktoré ho pretínajú, a ako sa do úsekov medzi nimi kladie tento spoj */
function sgHtml(t) { const L = getSg()[t.id] || [], nm = p => (KR_E.find(e => e[0] === p) || [p, p])[1], used = L.map(g => g.m).filter(Boolean);
  const R = typeof window !== 'undefined' && window.__vaz && window.__vaz.VZ.R; let n = null; try { if (R && R.sol && !R.stub) n = navrh2d(R).filter(q => q.n === t.id && q.k === 'sg'); } catch (e) {}
  const num = (i, f, v, u, tl) => `<label class="ro-in" title="${tl || ''}"><input type="number" step="10" data-sgf="${i}:${f}" value="${+v || 0}"><i>${u}</i></label>`;
  /* 13. 12. používateľ: v štýle Kríženia – hlavný prvok ako nadpis, pod ním prvky (zoznam), ktoré ho pretínajú, a nastavenia úsekov ako malé ikony */
  const sv = (w, b) => `<svg width="${w}" height="14" viewBox="0 0 ${w} 14">${b}</svg>`, tk = x => `<path d="M${x} 2v10" stroke="currentColor" stroke-width="1.5"/>`, ln = (a, b) => `<path d="M${a} 7h${b - a}" stroke="currentColor" stroke-width="1" opacity=".6"/>`, dt = x => `<circle cx="${x}" cy="7" r="1.9" fill="currentColor"/>`;
  const IC = {m: sv(24, tk(2) + tk(22) + ln(2, 22) + dt(12)), a: sv(24, tk(2) + tk(22) + ln(2, 22) + dt(7)), max: sv(24, tk(2) + tk(22) + ln(2, 22) + dt(7) + dt(12) + dt(17)), min: sv(24, tk(2) + tk(22) + '<path d="M5 7h14M5 7l3-2.5M5 7l3 2.5M19 7l-3-2.5M19 7l-3 2.5" stroke="currentColor" stroke-width="1.1" fill="none"/>'),
    ends: sv(24, tk(9) + ln(1, 23) + dt(4) + '<path d="M1 2v10" stroke="currentColor" stroke-width="1" stroke-dasharray="1.5 1.5"/>'), dy: sv(20, '<path d="M2 11h16" stroke="currentColor" stroke-width="1.3"/><path d="M10 11V4M10 4l-2.5 2.5M10 4l2.5 2.5" stroke="currentColor" stroke-width="1.1" fill="none"/>'), r: sv(18, '<path d="M14 7a5 5 0 1 1-1.5-3.6" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M13 1v3.2h-3.2" stroke="currentColor" stroke-width="1.2" fill="none"/>')};
  const inp = (i, f, v, u, tl) => `<label class="ro-in kr-mm" title="${tl}"><input type="number" step="10" data-sgf="${i}:${f}" value="${+v || 0}"><i>${u}</i></label>`;
  const grp = (g, i) => { if (!g.m) { const opts = KR_E.filter(e => !used.includes(e[0])); return `<div class="kr-g nw"><header><select class="sj-ks kr-m" data-sgm="${i}"><option value="" selected>vyber hlavný prvok</option>${opts.map(([p, l]) => `<option value="${p}">${esc(l)}</option>`).join('')}</select><button class="sj-kd" data-sgd="${i}" title="zrušiť">✕</button></header></div>`; }
    const X = g.x || [], c = n ? n.filter(q => q.key.split(':')[2] === String(i)).length : '', free = KR_E.filter(e => e[0] !== g.m && !X.includes(e[0]));
    const row = (p, j) => `<div class="kr-r sg-x"><select class="sj-ks" data-sgxs="${i}:${j}"><option value=""${p ? '' : ' selected'}>vyber prvok</option>${KR_E.filter(e => e[0] !== g.m && (e[0] === p || !X.includes(e[0]))).map(([q, l]) => `<option value="${q}"${q === p ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select><span></span><button class="sj-kd" data-sgxd="${i}:${j}" title="odobrať">✕</button></div>`;
    const b = (f, v, on, tl) => `<button type="button" class="${on ? 'on' : ''}" data-sgb="${i}:${f}:${v}" title="${tl}">${IC[f === 'pos' ? v : f]}</button>`;
    return `<div class="kr-g"><header><b>${esc(nm(g.m))}</b><i>${X.length}</i><span>pretínajú ho</span><em>${c !== '' ? c + ' ks' : ''}</em><button class="sj-kd" data-sgd="${i}" title="odobrať celú skupinu">✕</button></header>
      ${X.map(row).join('')}${(g.xn ? row('', X.length) : '')}${free.length && !g.xn ? `<button class="kr-add" data-sgxa="${i}">+ pridať prvok</button>` : ''}
      <div class="sg-set"><span class="kr-sg">${b('pos', 'm', g.pos !== 'a', 'v strede úseku')}${b('pos', 'a', g.pos === 'a', 'od začiatku úseku')}</span>${g.pos === 'a' ? inp(i, 'd', g.d, 'mm', 'vzdialenosť od začiatku úseku') : ''}
        <span class="kr-sg">${b('max', 1, +g.max > 0, 'viac kusov v úseku – najväčší rozostup')}</span>${+g.max > 0 ? inp(i, 'max', g.max, 'mm', 'najväčší rozostup – v dlhom úseku pribudnú ďalšie kusy') : ''}
        <span class="kr-sg">${b('min', 1, +g.min > 0, 'len úseky dlhšie ako')}</span>${+g.min > 0 ? inp(i, 'min', g.min, 'mm', 'len úseky dlhšie ako') : ''}
        <span class="kr-sg">${b('ends', 1, !!g.ends, 'aj krajné úseky – od konca prvku po prvé pretnutie')}</span>${g.ends ? inp(i, 'eo', g.eo, 'mm', 'od konca prvku najmenej') : ''}</div></div>`; };
  return `<div class="kr">${L.map(grp).join('') || '<div class="kr-0">Zatiaľ bez segmentu – spoj sa do úsekov nekladie.</div>'}${L.some(g => !g.m) ? '' : '<button class="sj-ms sj-ka" data-sga>+ pridať hlavný prvok</button>'}</div>`; }
function sheetHtml(t, n, L, PR) {
  /* 13. 12. používateľ: kotvenie (skupina A) má namiesto Kríženia Segment, ostatné spoje len Kríženie */
  const seg = t.g === 'A', CARDS = [['sp', 'Spojovací'], seg ? ['sg', 'Segment'] : ['kr', 'Kríženie'], ['ro', 'Natočenie'], ['spc', 'Špeciálne']];
  let card = ST.card; if (card === 'kr' && seg) card = 'sg'; if (card === 'sg' && !seg) card = 'kr'; if (!CARDS.some(c => c[0] === card)) card = 'sp';
  const R2 = getR2d(), S2 = getS2d(), ks = Object.keys(SIT_N), rt = k => { try { return (ruleFor(k).t || []).map(x => /^E0[34]$/.test(x) ? 'E01' : x); } catch (e) { return []; } };
  const R = ks.map(k => { const key = t.id + '@' + k, in3 = rt(k).includes(t.id), def = SPP.isty.includes(key), ov = R2[key], on = ov != null ? ov : def, pos = S2[key] || SPP.sym2d[key] || {dx: 0, dy: 0, r: 0}; return {k, key, in3, def, ov, on, pos}; });
  const main = R.filter(r => r.in3 || r.on || r.ov != null), rest = R.filter(r => !main.includes(r));
  const rowK = r => `<tr class="${r.on ? 'on' : ''}"><td><button class="sj-tg${r.on ? ' on' : ''}" data-r2d="${esc(r.key)}" title="${r.on ? 'tlačidlo A ho tu kladie – vypnúť' : 'zapnúť – tlačidlo A ho tu položí'}"></button></td><td><b>${esc(SIT_N[r.k])}</b>${r.ov != null && r.ov !== r.def ? '<em class="sj-own">upravené</em>' : ''}</td></tr>`;
  const rowP = r => `<tr class="on"><td><b>${esc(SIT_N[r.k])}</b></td><td><input class="sj-pi" data-s2d="${esc(r.key)}:dx" value="${r.pos.dx || 0}"></td><td><input class="sj-pi" data-s2d="${esc(r.key)}:dy" value="${r.pos.dy || 0}"></td><td><input class="sj-pi" data-s2d="${esc(r.key)}:r" value="${r.pos.r || 0}"></td></tr>`;
  return `<div class="sj-sh"><button class="sj-back" data-jback><svg viewBox="0 0 20 20" width="14" height="14"><path d="M12 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>všetky spoje</button><section class="sj-s1"><span class="sj-big">${symIcoL(t, 52)}</span><div><h2>${esc(t.proj ? 'Detail ' + t.num : t.id)}</h2><p>${esc(t.sk || '')}</p><div class="sj-meta"><span>${esc(GN2[t.g] || '')}</span><span>${n ? n + '× v projekte' : 'v projekte nie je'}</span>${t.own ? '<span>upravený kanceláriou</span>' : ''}</div></div></section>
    <section class="sj-s3"><nav class="sj-cards">${CARDS.map(([k, nm]) => `<button class="${card === k ? 'on' : ''}" data-jcard="${k}">${nm}</button>`).join('')}</nav>
      ${card === 'kr' ? krHtml(t) : card === 'sg' ? sgHtml(t) : card === 'ro' ? roHtml(t) : card === 'spc' ? spcHtml(t) : `<div class="sj-s2">${popHtml(t, n, L, PR, false).replace(' id="sj-pop"', '')}</div>`}</section></div>`; }
export async function spojeView(el, cx, redo, close) {
  const {C, sk: SK, set: setSk} = await counts(cx, true), L = lib(true), T = typeList(L), PR = prSort(L);
  const sum = t => (t.it || []).map(q => `${q.n}× ${esc((L.pr[q.pr] || {}).sk || q.pr)}`).join('<i>·</i>');
  const AO = getAoff();
  const row = t => { const n = C[t.id] || 0;
    return `<div class="sj-r${n ? '' : ' z'}${ST.sel === t.id ? ' on' : ''}" data-jrow="${esc(t.id)}" title="${esc(t.sk || '')}"><span class="sj-i">${symIcoL(t, 22)}</span><b class="sj-k">${esc(t.proj ? '#' + t.num : t.id)}</b><span class="sj-n">${n ? n + '×' : ''}</span><span class="sj-t">${sum(t) || '<em>–</em>'}</span><button class="sj-tg sj-ao${AO[t.id] ? '' : ' on'}" data-jao="${esc(t.id)}" title="${AO[t.id] ? 'vypnutý pre automatické ukladanie (A) – zapnúť' : 'tlačidlo A ho kladie – vypnúť'}"></button></div>`; };
  const list = L2 => GROUPS.map(([g, n]) => { const G = L2.filter(t => t.g === g); return G.length ? `<div class="sj-g"><h5>${esc(n)}<span class="sj-ah" title="ukladá tlačidlo A">A</span></h5>${G.map(row).join('')}</div>` : ''; }).join('');
  const used = T.filter(t => C[t.id]), rest = T.filter(t => !C[t.id]);
  if (!el.querySelector('.sj-w')) ST.all = !used.length;      /* 13. 12. používateľ: pri otvorení Spoje – Použité, keď je 0, tak Ostatné */
  ST.sheets = ST.sheets.filter(id => L.ty[id]); if (ST.cur && !L.ty[ST.cur]) ST.cur = null; ST.sel = null;
  const t = ST.cur && L.ty[ST.cur], n = t ? C[t.id] || 0 : 0;
  const pop = '';
  const skc = t ? !ST.skOpen : !!ST.skLc;      /* 13. 12. používateľ: Do skladu sa dá stiahnuť na kraj aj v zozname (pri otvorenom spoji je stiahnuté samo) */
  /* 13. 12. používateľ: otvorený spoj je v ľavej časti okna (vpravo ostáva Do skladu), hore šípka späť na všetky spoje */
  ST.anim = false;
  el.innerHTML = `<div class="sj-w"><header class="sj-h"><b>Spoje</b><nav class="sj-tabs">${[[0, 'Použité', used.length], [1, 'Ostatné', rest.length]].map(([k, n, c]) => `<button class="${!!k === !!ST.all ? 'on' : ''}" data-jtab="${k}">${n}<i>${c}</i></button>`).join('')}</nav><button class="sj-x" data-jx title="zavrieť (Esc)">×</button></header>
    <div class="sj-b2${skc ? ' sj-det' : ''}"><section class="ap-scr sj-l${t ? ' sj-shw' : ''}" id="sj-l">${t ? sheetHtml(t, n, L, PR) : (ST.all ? list(rest) : list(used) || '<div class="sj-e">–</div>')}${pop}</section>
    <aside class="sj-rt sj-skl">${skc ? '<button class="sj-skc" data-jskt title="zobraziť Do skladu">Do skladu</button>' : ''}<h4>Do skladu${!skc ? '<button class="sj-skx" data-jskh title="stiahnuť na kraj"><svg viewBox="0 0 20 20" width="13" height="13"><path d="M8 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : ''}</h4>${(() => { const M = spojeMat(C), kv = M.find(m => /^konvex/i.test(m.sk)), R = M.map(m => [m.id, m.sk, m.n]).concat(kv ? [['plyn', 'Plyn', Math.ceil(kv.n / 1250)]] : []);      /* 12. 12. používateľ: počet pre sklad (s rezervou) sa nastavuje tu, Tlač je len náhľad; plyn = 1 náplň / 1250 konvexov */
      /* 12. 12. používateľ: sklad – vidieť koľko je nakreslené blokmi, rezervu (spoločnú aj pre každý riadok zvlášť) a výsledný počet */
      const g = +SK._pct || 0, RP = SK._rp || {}, res = (id, n) => { const r = RP[id] != null ? +RP[id] : g; return Math.ceil(n * (1 + r / 100)); };
      return R.length ? `<div class="sj-pct"><span>Rezerva pre všetko</span><input data-jpct value="${g || ''}" placeholder="0"><i>%</i></div><div class="sj-sk sj-skh"><span></span><span>Nakreslené</span><span>Rezerva</span><span>Spolu</span></div>` + R.map(([id, nm, n]) => { const own = RP[id] != null, v = res(id, n);
        return `<div class="sj-sk${own ? ' own' : ''}" title="${esc(nm)}"><span>${esc(nm)}</span><b class="d">${nf(n)}</b><label><input data-jrp="${esc(id)}" value="${own ? RP[id] : ''}" placeholder="${g || 0}"><i>%</i></label><b class="r${v > n ? ' up' : ''}">${nf(v)}</b></div>`; }).join('') : '<div class="sj-e">–</div>'; })()}</aside></div></div>`;
  /* poloha okna: vedľa kliknutého bloku, za jeho textom; nevyjde zo zoznamu */
  const P = el.querySelector('#sj-pop'), LS = el.querySelector('#sj-l');
  if (P && t) { const r = el.querySelector(`[data-jrow="${t.id}"]`); if (r) { const tx = r.querySelector('.sj-t'), x = Math.min(r.offsetLeft + Math.max(260, tx.offsetLeft + Math.min(tx.scrollWidth, 380) + 24), LS.clientWidth - P.offsetWidth - 16);
    const H = LS.parentElement; if (getComputedStyle(H).position === 'static') H.style.position = 'relative'; H.appendChild(P);      /* 13. 12. používateľ: okno stojí (mimo posúvaného zoznamu), vo zvislom strede zoznamu – pri posúvaní neposkakuje */
    P.style.left = (LS.offsetLeft + Math.max(16, x)) + 'px'; P.style.top = Math.max(LS.offsetTop + 8, LS.offsetTop + (LS.clientHeight - P.offsetHeight) / 2) + 'px'; } }
  { const sk = el.querySelector('[data-jskt]'); if (sk) sk.onclick = ev => { ev.stopPropagation(); if (t) ST.skOpen = true; else ST.skLc = false; redo(); }; } { const sh = el.querySelector('[data-jskh]'); if (sh) sh.onclick = ev => { ev.stopPropagation(); if (t) ST.skOpen = false; else ST.skLc = true; redo(); }; }      /* 13. 12. používateľ: pri otvorenom spoji je Do skladu stiahnuté na kraj */
  el.querySelectorAll('[data-jao]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const id = b.dataset.jao; setAoff(id, !getAoff()[id]); redo(); });      /* 13. 12.: vypnúť pre A */
  el.querySelectorAll('[data-jrow]').forEach(r => r.onclick = ev => { ev.stopPropagation(); const k = r.dataset.jrow; ST.cur = k; ST.skOpen = false; ST.menu = null; ST.allSit = false; const sc = el.querySelector('#sj-l'); ST.ls = sc ? sc.scrollTop : 0; redo(); });      /* 13. 12.: klik = spoj v ľavej časti */
  { const bk = el.querySelector('[data-jback]'); if (bk) bk.onclick = ev => { ev.stopPropagation(); ST.cur = null; ST.skOpen = false; ST.menu = null; redo(); requestAnimationFrame(() => { const sc = el.querySelector('#sj-l'); if (sc) sc.scrollTop = ST.ls || 0; }); }; }
  if (t) { const SW = el.querySelector('.sj-shw'), PP = SW && SW.querySelector('.sj-pop'); if (PP) { PP.removeAttribute('id'); PP.onclick = ev => { if (ST.menu && !ev.target.closest('.sj-mn,[data-jmenu]')) { ST.menu = null; redo(); } }; popWire(PP, t, L, redo, () => {}); }
    SW.querySelectorAll('[data-r2d]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const k = b.dataset.r2d, on = b.classList.contains('on'), def = SPP.isty.includes(k); setR2d(k, !on === def ? null : !on); redo(); });
    SW.querySelectorAll('[data-s2d]').forEach(i => { i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); }; i.onchange = () => { const [k, f] = i.dataset.s2d.split(':'), S2 = getS2d(), cur = Object.assign({dx: 0, dy: 0, r: 0}, S2[k] || SPP.sym2d[k] || {}); cur[f] = Math.round(parseFloat(i.value.replace(',', '.')) || 0); setS2d(k, cur); redo(); }; });
    { const save = A => setKr(t.id, A.length ? A : null);
      SW.querySelectorAll('[data-kra]').forEach(ad => ad.onclick = ev => { ev.stopPropagation(); const A = krList(t); A.push('×' + ad.dataset.kra); save(A); redo(); });
      const forget = x => { const [a, b] = (x || '').split('×'); if (a && b) { const pr = [a, b].sort().join('×'); setSt(t.id, pr, null); setRo(t.id, pr, null); } };      /* odobraté kríženie = zabudnúť aj jeho nastavenia */
      SW.querySelectorAll('[data-krd]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const A = krList(t); forget(A.splice(+b.dataset.krd, 1)[0]); save(A); redo(); });
      SW.querySelectorAll('[data-krg]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const A = krList(t); A.filter(x => x.split('×')[1] === b.dataset.krg).forEach(forget); save(A.filter(x => x.split('×')[1] !== b.dataset.krg)); redo(); });
      SW.querySelectorAll('[data-krs]').forEach(s => { s.onclick = ev => ev.stopPropagation(); s.onchange = () => { const [i, w] = s.dataset.krs.split(':').map(Number), A = krList(t), P = (A[i] || '×').split('×'); P[w] = s.value; const k = P.slice().sort().join('×'); if (P[0] && P[1] && A.some((x, j) => j !== i && x.split('×').sort().join('×') === k)) { redo(); return; } A[i] = P.join('×'); save(A); redo(); }; }); }
    { const cur = pr => Object.assign({}, (getRo()[t.id] || {})[pr]), n45 = x => ((x % 360) + 360) % 360;
      SW.querySelectorAll('[data-rot]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const [pr, v] = b.dataset.rot.split(':'), o = cur(pr); o.ref = v; if (!v) delete o.r; setRo(t.id, pr, o); redo(); });
      SW.querySelectorAll('[data-rotr]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const [pr, d] = b.dataset.rotr.split(':'), o = cur(pr); o.r = n45((+o.r || 0) + +d); setRo(t.id, pr, o); redo(); });
      SW.querySelectorAll('[data-roin]').forEach(i => { i.onclick = ev => ev.stopPropagation(); i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); }; i.onchange = () => { const v = parseFloat(String(i.value).replace(',', '.')); if (!isFinite(v)) { redo(); return; } const o = cur(i.dataset.roin); o.r = Math.round(n45(v) * 10) / 10; setRo(t.id, i.dataset.roin, o); redo(); }; });      /* 13. 12. používateľ: vlastný uhol */
      SW.querySelectorAll('[data-roof]').forEach(i => { i.onclick = ev => ev.stopPropagation(); i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); }; i.onchange = () => { const [pr, f] = i.dataset.roof.split(':'), v = parseFloat(String(i.value).replace(',', '.')), o = cur(pr); if (isFinite(v) && v) o[f] = Math.round(v); else delete o[f]; setRo(t.id, pr, o); redo(); }; });      /* 13. 12.: odsadenie po osi / kolmo */
      SW.querySelectorAll('[data-rotq]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const [pr, d] = b.dataset.rotq.split(':'), o = cur(pr); o.r = +d; setRo(t.id, pr, o); redo(); }); }
    ddEnh(SW);
    SW.querySelectorAll('[data-spc]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const v = getSp(), k = b.dataset.spc; if (k === 'join') { if (v.join) delete v.join; else v.join = 1; } else { if (v.dup) delete v.dup; else v.dup = 1; } setSp(v); redo(); });
    { const ca = SW.querySelector('[data-cmba]'); if (ca) ca.onclick = ev => { ev.stopPropagation(); const Z = getCmb(); Z.push({}); setCmb(Z); redo(); };
      SW.querySelectorAll('[data-cmbd]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const Z = getCmb(); Z.splice(+b.dataset.cmbd, 1); setCmb(Z); redo(); });
      SW.querySelectorAll('[data-cmb]').forEach(s => { s.onclick = ev => ev.stopPropagation(); s.onchange = () => { const [i, f] = s.dataset.cmb.split(':'), Z = getCmb(); Z[+i] = Object.assign({}, Z[+i], {[f]: s.value}); setCmb(Z); redo(); }; }); }
    { const G = () => (getSg()[t.id] || []).map(g => Object.assign({}, g)), sv = L => { setSg(t.id, L); redo(); }, st = ev => ev.stopPropagation();
      const ga = SW.querySelector('[data-sga]'); if (ga) ga.onclick = ev => { st(ev); const L = G(); L.push({}); sv(L); };
      SW.querySelectorAll('[data-sgd]').forEach(b => b.onclick = ev => { st(ev); const L = G(); L.splice(+b.dataset.sgd, 1); sv(L); });
      SW.querySelectorAll('[data-sgm]').forEach(s => { s.onclick = st; s.onchange = () => { const L = G(); L[+s.dataset.sgm].m = s.value; sv(L); }; });
      SW.querySelectorAll('[data-sgxa]').forEach(b => b.onclick = ev => { st(ev); const L = G(); L[+b.dataset.sgxa].xn = 1; sv(L); });
      SW.querySelectorAll('[data-sgxs]').forEach(s => { s.onclick = st; s.onchange = () => { const [i, j] = s.dataset.sgxs.split(':').map(Number), L = G(), X = (L[i].x || []).slice(); if (s.value) X[j] = s.value; L[i].x = [...new Set(X.filter(Boolean))]; delete L[i].xn; sv(L); }; });
      SW.querySelectorAll('[data-sgxd]').forEach(b => b.onclick = ev => { st(ev); const [i, j] = b.dataset.sgxd.split(':').map(Number), L = G(), X = (L[i].x || []).slice(); if (j >= X.length) delete L[i].xn; else X.splice(j, 1); L[i].x = X; sv(L); });
      SW.querySelectorAll('[data-sgb]').forEach(b => b.onclick = ev => { st(ev); const [i, f, v] = b.dataset.sgb.split(':'), L = G(), g = L[+i]; if (f === 'pos') g.pos = v; else if (f === 'ends') g.ends = g.ends ? 0 : 1; else if (f === 'max') g.max = +g.max > 0 ? 0 : 1200; else if (f === 'min') g.min = +g.min > 0 ? 0 : 300; sv(L); });
      SW.querySelectorAll('[data-sgrr]').forEach(b => b.onclick = ev => { st(ev); const [i, d] = b.dataset.sgrr.split(':'), L = G(); L[+i].r = (((+L[+i].r || 0) + +d) % 360 + 360) % 360; sv(L); });
      SW.querySelectorAll('[data-sgrq]').forEach(b => b.onclick = ev => { st(ev); const [i, d] = b.dataset.sgrq.split(':'), L = G(); L[+i].r = +d; sv(L); });
      SW.querySelectorAll('[data-sgf]').forEach(i => { i.onclick = st; i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); }; i.onchange = () => { const [k, f] = i.dataset.sgf.split(':'), v = parseFloat(String(i.value).replace(',', '.')), L = G(); if (isFinite(v) && v) L[+k][f] = Math.round(v); else delete L[+k][f]; sv(L); }; }); }
    SW.querySelectorAll('[data-sglw]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const [pr, m] = b.dataset.sglw.split(':'), v = Object.assign({}, (getSt()[t.id] || {})[pr]); if (+v.low === +m) delete v.low; else v.low = +m; setSt(t.id, pr, v); redo(); });
    SW.querySelectorAll('[data-sgx]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const pr = b.dataset.sgx, v = Object.assign({}, (getSt()[t.id] || {})[pr]); if (v.ext) { delete v.ext; delete v.exA; } else { v.ext = 500; v.exA = b.dataset.sgxa; } setSt(t.id, pr, v); redo(); });
    SW.querySelectorAll('[data-sgxl]').forEach(i => { i.onclick = ev => ev.stopPropagation(); i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); }; i.onchange = () => { const pr = i.dataset.sgxl, n = Math.round(parseFloat(String(i.value).replace(',', '.'))), v = Object.assign({}, (getSt()[t.id] || {})[pr]); if (n > 0) v.ext = n; else delete v.ext; setSt(t.id, pr, v); redo(); }; });
    SW.querySelectorAll('[data-sg]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const [pr, f, val] = b.dataset.sg.split(':'), v = Object.assign({}, (getSt()[t.id] || {})[pr]); if (f === 'ax') v.ax = !!val; else v.pos = val; if (!v.ax) delete v.ax; if (!v.pos) delete v.pos; setSt(t.id, pr, v); redo(); });
    SW.querySelectorAll('[data-st]').forEach(s => { s.onclick = ev => ev.stopPropagation(); s.onchange = () => { const [pr, f] = s.dataset.st.split(':'), v = Object.assign({}, (getSt()[t.id] || {})[pr]); if (f === 'ax') v.ax = !!s.value; else v.pos = s.value; if (!v.ax) delete v.ax; if (!v.pos) delete v.pos; setSt(t.id, pr, v); redo(); }; });
    SW.querySelectorAll('[data-jcard]').forEach(b => b.onclick = ev => { ev.stopPropagation(); ST.card = b.dataset.jcard; redo(); });
    const ms = SW.querySelector('[data-allsit]'); if (ms) ms.onclick = ev => { ev.stopPropagation(); ST.allSit = !ST.allSit; redo(); }; }
  if (P) { P.onclick = ev => { ev.stopPropagation(); if (ST.menu && !ev.target.closest('.sj-mn,[data-jmenu]')) { ST.menu = null; redo(); } }; popWire(P, t, L, redo, () => { ST.sel = null; redo(); }); }
  if (LS && !t) LS.onclick = () => { if (ST.sel) { ST.sel = null; ST.menu = null; redo(); } };
  el.querySelectorAll('[data-jtab]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const v = b.dataset.jtab === '1'; if (v === ST.all && !ST.cur) return; ST.all = v; ST.sel = null; ST.cur = null; const sc = el.querySelector('.ap-scr'); if (sc) sc.scrollTop = 0; redo(); });
  { const rows = [...el.querySelectorAll('[data-jrp]')], N = {}; (function () { const M = spojeMat(C), kv = M.find(m => /^konvex/i.test(m.sk)); M.forEach(m => { N[m.id] = m.n; }); if (kv) N.plyn = Math.ceil(kv.n / 1250); })();
    /* výsledok ide do výpisu Sklad (Tlač): pri nulovej rezerve prázdne pole = nakreslené */
    const apply = () => { const g = +SK._pct || 0, RP = SK._rp || {}; Object.entries(N).forEach(([id, n]) => { const r = RP[id] != null ? +RP[id] : g; setSk(id, r ? Math.ceil(n * (1 + r / 100)) : null); }); };
    rows.forEach(i => { i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); }; i.onchange = () => { const v = i.value.trim().replace(',', '.').replace('%', ''), RP = Object.assign({}, SK._rp || {});
      if (v === '') delete RP[i.dataset.jrp]; else RP[i.dataset.jrp] = Math.max(0, parseFloat(v) || 0); SK._rp = RP; setSk('_rp', RP); apply(); redo(); }; });
    const pi = el.querySelector('[data-jpct]'); if (pi) { pi.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') pi.blur(); }; pi.onchange = () => { const p = Math.max(0, parseFloat(pi.value.replace(',', '.')) || 0); SK._pct = p || null; setSk('_pct', p || null); apply(); redo(); }; } }
  { const x = el.querySelector('[data-jx]'); if (x && close) x.onclick = close; }
}
