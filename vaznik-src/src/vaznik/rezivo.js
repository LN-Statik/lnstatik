// ================================================================== REZIVO – report vedľa Spojovacieho
// 12. 12. 2026 používateľ: „nájdeš všetky prvky strechy v projekte a dáš rozpis podľa našej tabuľky v nastaveniach –
// ktoré idú na pílu, ktoré nejdú na pílu, a zvlášť tie, ktorých pomenovanie v tabuľke ešte nie je“.
// Zdroj: export Pamiru (.json) FRAMES_TABLE – jeden riadok = jeden osadený prvok (LABEL, PLIES). Počet kusov = výskyty × vrstvy.
import {pfxGet, lettersOf} from './predpony.js';
import {LOGO} from './logo.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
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
export function rezivoSheet(pjson, zk, meta) {
  const S = rezivoSplit(pjson), m = meta || {}, today = new Date().toLocaleDateString('sk-SK');
  /* riadok = jedna predpona (K – Krokva – K1, K2…), aby bol rozpis na jeden pohľad */
  const part = (ti, L) => { if (!L.length) return ''; const G = []; L.forEach(e => { let g = G.find(x => x.pfx === e.pfx); if (!g) G.push(g = {pfx: e.pfx, nm: e.nm, L: [], n: 0}); g.L.push(e.label); g.n += e.n; });
    const sum = G.reduce((a, g) => a + g.n, 0);
    return `<h3>${ti}<span>${sum} ks</span></h3><table><thead><tr><th>Predpona</th><th>Názov</th><th>Prvky</th><th class="n">Počet</th></tr></thead><tbody>${G.map(g => `<tr><td class="dt">${esc(g.pfx || '–')}</td><td>${esc(g.nm)}</td><td class="lb">${g.L.map(esc).join(', ')}</td><td class="n">${g.n} ks</td></tr>`).join('')}</tbody></table>`; };
  const body = part('Na pílu', S.pila) + part('Nejde na pílu', S.stavba) + part('Pomenovanie nie je v tabuľke', S.nove);
  return `<div class="spv-sheet skold sk3 rz3"><div class="so-h"><div><h2>Výpis reziva</h2><dl><dt>Číslo zákazky:</dt><dd>${esc(zk || '')}</dd><dt>Projekt:</dt><dd>${esc(m.TextValue0 || '')}</dd><dt>Miesto stavby:</dt><dd>${esc(m.TextValue1 || '')}</dd></dl></div>
    <div class="so-r"><img src="${LOGO}" alt="TECTUMNOVUM"><dl class="r"><dt>Vystavené dňa:</dt><dd>${today}</dd><dt></dt><dd><b>${esc(who())}</b></dd></dl></div></div>
    ${body || '<p class="c">V exporte Pamiru (.json) nie sú prvky.</p>'}<div class="so-f">1 | Strana</div></div>`;
}
