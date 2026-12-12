// ================================================================== REZIVO – report vedľa Spojovacieho
// 12. 12. 2026 používateľ: „nájdeš všetky prvky strechy v projekte a dáš rozpis podľa našej tabuľky v nastaveniach –
// ktoré idú na pílu, ktoré nejdú na pílu, a zvlášť tie, ktorých pomenovanie v tabuľke ešte nie je“.
// Zdroj: export Pamiru (.json) FRAMES_TABLE – jeden riadok = jeden osadený prvok (LABEL, PLIES). Počet kusov = výskyty × vrstvy.
import {pfxGet, lettersOf} from './predpony.js';
import {LOGO} from './logo.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
// .BVX = súbor pre pílu z Pamiru (XML): <Part Name="O1:GL1" ReqQuantity="2" …> – prvok = časť za dvojbodkou
export function readBvx(text) { const F = new Map(); let date = ''; const d = /DeliveryDate="([^"]*)"/.exec(text); if (d) date = d[1];
  for (const m of text.matchAll(/<Part\b[^>]*\bName="([^"]*)"[^>]*?(?:\bReqQuantity="(\d+)")?[^>]*>/g)) { const nm = m[1], lb = (nm.includes(':') ? nm.split(':').pop() : nm).trim(); if (lb) F.set(lb, (F.get(lb) || 0) + (+m[2] || 1)); }
  return {frames: F, date}; }
const natural = (a, b) => a.localeCompare(b, 'sk', {numeric: true});

// prvky projektu: [{label, pfx, n, typ}] – typ = druh z Pamiru (pre neznáme predpony)
export function rezivoItems(pjson) {
  const M = new Map();
  (pjson && pjson.ProjectData || []).forEach(t => (t.FRAMES_TABLE || []).forEach(f => {
    const lb = String(f.LABEL || '').trim(); if (!lb) return;
    const e = M.get(lb) || {label: lb, pfx: lettersOf(lb), n: 0, typ: f.TYPE || f.FAMILY || ''}; e.n += Math.max(1, +f.PLIES || 1); M.set(lb, e);
  }));
  return [...M.values()];
}

// rozdelenie podľa nastavení: pila (na pílu), stavba (nejde na pílu), nove (predpona nie je v tabuľke)
export function rezivoSplit(pjson) {
  const P = pfxGet().rows, ord = new Map(P.map((r, i) => [r.p, i])), row = new Map(P.map(r => [r.p, r]));
  const it = rezivoItems(pjson).sort((a, b) => (ord.has(a.pfx) ? ord.get(a.pfx) : 1e3) - (ord.has(b.pfx) ? ord.get(b.pfx) : 1e3) || natural(a.label, b.label));
  const S = {pila: [], stavba: [], nove: []};
  it.forEach(e => { const r = row.get(e.pfx); e.nm = r ? r.n : e.typ; (!r ? S.nove : r.pila ? S.pila : S.stavba).push(e); });
  return S;
}

const who = () => { try { const A = (window.parent && window.parent.AUTH) || window.AUTH || {}; if (A.admin || A.owner) return 'LN';
  const u = typeof A.user === 'string' ? A.user : (A.me && (A.me.name || A.me.u)) || ''; return u ? String(u).split(/[\s._@-]+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') : ''; } catch (e) { return ''; } };

// list A4 v štýle Spojovacieho (Montáž)
export function rezivoSheet(pjson, zk, meta, bvx) {
  const S = rezivoSplit(pjson), m = meta || {}, today = new Date().toLocaleDateString('sk-SK');
  /* riadok = jedna predpona (K – Krokva – K1, K2…), aby bol rozpis na jeden pohľad */
  /* riadok = jedna predpona (K – Krokva – K1, K2…); stĺpec BVX = kontrola, či prvok naozaj išiel na pílu (12. 12.) */
  const B = bvx && bvx.frames, bad = {n: 0};
  const bv = (g, want) => { if (!B) return ''; const inB = g.L.filter(l => B.has(l)), out = g.L.filter(l => !B.has(l));
    if (want === true) return out.length ? (bad.n++, `<td class="bx no">${out.length === g.L.length ? 'nie je v BVX' : 'chýba ' + out.map(esc).join(', ')}</td>`) : '<td class="bx ok">✓</td>';
    if (want === false) return inB.length ? (bad.n++, `<td class="bx no">${inB.length === g.L.length ? 'je v BVX' : 'v BVX: ' + inB.map(esc).join(', ')}</td>`) : '<td class="bx ok">✓</td>';
    return `<td class="bx">${inB.length ? (out.length ? 'čiastočne' : 'na pílu') : 'nie'}</td>`; };
  const part = (ti, L, want) => { if (!L.length) return ''; const G = []; L.forEach(e => { let g = G.find(x => x.pfx === e.pfx); if (!g) G.push(g = {pfx: e.pfx, nm: e.nm, L: [], n: 0}); g.L.push(e.label); g.n += e.n; });
    const sum = G.reduce((a, g) => a + g.n, 0);
    return `<h3>${ti}<span>${sum} ks</span></h3><table class="${B ? 'wb' : ''}"><thead><tr><th>Predpona</th><th>Názov</th><th>Prvky</th><th class="n">Počet</th>${B ? '<th class="bx">BVX</th>' : ''}</tr></thead><tbody>${G.map(g => `<tr><td class="dt">${esc(g.pfx || '–')}</td><td>${esc(g.nm)}</td><td class="lb">${g.L.map(esc).join(', ')}</td><td class="n">${g.n} ks</td>${bv(g, want)}</tr>`).join('')}</tbody></table>`; };
  const body = part('Na pílu', S.pila, true) + part('Nejde na pílu', S.stavba, false) + part('Pomenovanie nie je v tabuľke', S.nove, null);
  const known = new Set([...S.pila, ...S.stavba, ...S.nove].map(e => e.label)), extra = B ? [...B.keys()].filter(l => !known.has(l)).sort(natural) : [];
  if (extra.length) bad.n++;
  const chk = !B ? '<p class="bxs">Súbor pre pílu (.BVX) sa pri zákazke nenašiel – kontrola s pílou nie je.</p>'
    : `<p class="bxs ${bad.n ? 'no' : 'ok'}">Kontrola s pílou (${esc(bvx.name || '.BVX')}${bvx.date ? ', dodanie ' + esc(bvx.date) : ''}): ${bad.n ? 'nesedí – pozri stĺpec BVX' : 'sedí s tabuľkou'}${extra.length ? ` · v BVX navyše: ${extra.map(esc).join(', ')}` : ''}</p>`;
  return `<div class="spv-sheet skold sk3 rz3"><div class="so-h"><div><h2>Výpis reziva</h2><dl><dt>Číslo zákazky:</dt><dd>${esc(zk || '')}</dd><dt>Projekt:</dt><dd>${esc(m.TextValue0 || '')}</dd><dt>Miesto stavby:</dt><dd>${esc(m.TextValue1 || '')}</dd></dl></div>
    <div class="so-r"><img src="${LOGO}" alt="TECTUMNOVUM"><dl class="r"><dt>Vystavené dňa:</dt><dd>${today}</dd><dt></dt><dd><b>${esc(who())}</b></dd></dl></div></div>
    ${chk}${body || '<p class="c">V exporte Pamiru (.json) nie sú prvky.</p>'}<div class="so-f">1 | Strana</div></div>`;
}

// ------------------------------------------------------------------ STYČNÍKOVÉ PLECHY zákazky + kontrola so sortimentom (12. 12.)
// .json CONNECTORS_TABLE: GAUGE (typ, napr. M20) + MATERIAL_NAME (kat. č. „0510“ = 510), COUNT. Katalóg z Nastavenia → Sklad → Styčníkové plechy.
export function plechyZak(pjson, P) {
  const cat = new Map(((P && P.rows) || []).map(r => [r.n.toUpperCase() + '|' + String(r.k).replace(/^0+/, ''), r])), M = new Map();
  (pjson && pjson.ProjectData || []).forEach(t => (t.CONNECTORS_TABLE || []).forEach(c => {
    const g = String(c.GAUGE || '').trim(), k = String(c.MATERIAL_NAME || '').trim().replace(/^0+/, ''), key = g.toUpperCase() + '|' + k;
    const e = M.get(key) || {g, k, w: +c.DEPTH || 0, l: +c.LENGTH || 0, n: 0, cat: cat.get(key) || null}; e.n += +c.COUNT || 0; M.set(key, e); }));
  return [...M.values()].sort((a, b) => a.g.localeCompare(b.g) || natural(a.k, b.k));
}
export function plechySheet(pjson, zk, meta, P) {
  const L = plechyZak(pjson, P), m = meta || {}, today = new Date().toLocaleDateString('sk-SK'), bad = L.filter(e => !e.cat || !e.cat.s);
  const chk = !P ? '<p class="bxs no">Katalóg plechov nie je načítaný – Nastavenia → Sklad → Styčníkové plechy → Načítať z Excelu.</p>'
    : `<p class="bxs ${bad.length ? 'no' : 'ok'}">${bad.length ? `Mimo skladového sortimentu: ${bad.length} ${bad.length === 1 ? 'plech' : bad.length < 5 ? 'plechy' : 'plechov'} – treba opraviť` : 'Všetky plechy sú v skladovom sortimente'}</p>`;
  const G = [...new Set(L.map(e => e.g))];
  const body = G.map(g => { const R = L.filter(e => e.g === g), sum = R.reduce((a, e) => a + e.n, 0);
    return `<h3>${esc(g)}<span>${sum} ks</span></h3><table class="wb"><thead><tr><th>Kat. č.</th><th>Rozmer</th><th></th><th class="n">Počet</th>${P ? '<th class="bx">Sklad</th>' : ''}</tr></thead><tbody>${R.map(e => `<tr><td class="dt">${esc(e.k)}</td><td>${(e.cat ? [e.cat.w, e.cat.l] : [e.w, e.l]).map(v => (+v).toLocaleString('sk-SK')).join(' × ')} mm</td><td></td><td class="n">${e.n} ks</td>${P ? (e.cat && e.cat.s ? '<td class="bx ok">✓</td>' : `<td class="bx no">${e.cat ? 'mimo sortimentu' : 'nie je v katalógu'}</td>`) : ''}</tr>`).join('')}</tbody></table>`; }).join('');
  return `<div class="spv-sheet skold sk3 rz3"><div class="so-h"><div><h2>Výpis styčníkových plechov</h2><dl><dt>Číslo zákazky:</dt><dd>${esc(zk || '')}</dd><dt>Projekt:</dt><dd>${esc(m.TextValue0 || '')}</dd><dt>Miesto stavby:</dt><dd>${esc(m.TextValue1 || '')}</dd></dl></div>
    <div class="so-r"><img src="${LOGO}" alt="TECTUMNOVUM"><dl class="r"><dt>Vystavené dňa:</dt><dd>${today}</dd><dt></dt><dd><b>${esc(who())}</b></dd></dl></div></div>
    ${chk}${body || '<p class="c">V exporte Pamiru (.json) nie sú styčníkové plechy.</p>'}<div class="so-f">1 | Strana</div></div>`;
}
