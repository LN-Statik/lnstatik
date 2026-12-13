import {SPP} from './spravidla.js';
// ================================================================== KONTROLA – kontrola projektu pred spojmi (okno pod ikonou ✓ v hlavičke)
// 12. 12. 2026 používateľ: „najprv musí byť spravená kontrola projektu, až potom sa môže vypísať spojovací materiál“;
// karta ako hárok v Exceli – všetko pre danú problematiku prehľadne a po ruke. Vľavo zoznam kontrol so stavom, vpravo detail.
import {rezivoSplit, plechyZak} from './rezivo.js';
import {plechy} from './skset.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const nf = n => Number(n).toLocaleString('sk-SK');
const ST = {sel: null};
const ICO = {ok: '✓', bad: '✕', wa: '!', na: '–'};

/* ctx = {R, pjson, bvx, used: {ifc, pd, pj, bvx}, find} */
export function checks(ctx) {
  const {R, pjson, bvx} = ctx, out = [];
  /* 12. 12. používateľ: Podklady sú v ikone ✓ v hlavičke – v Kontrole nie dvakrát */
  if (R && R.pom) { const P = R.pom; out.push({k: 'pom', n: 'Pomúrnica', st: P.ok ? 'ok' : 'bad', sum: P.ok ? 'JSON = výkres = 3D' : 'nesedí', html: () => `<p class="kp ${P.ok ? 'ok' : 'bad'}">${esc(P.det || '')}</p>`}); }
  /* 13. 12. používateľ: steny z IFC – dve steny cez seba (rovnobežné) a medzera do 10 mm sú skôr chyby v modeli Pamiru */
  if (R && R.pmr && R.pmr.layout && (R.pmr.layout.walls || []).length) { const L = stenyChyby(R.pmr.layout.walls);
    out.push({k: 'ste', n: 'Steny', st: L.length ? 'wa' : 'ok', sum: L.length ? L.length + (L.length === 1 ? ' miesto na overenie' : L.length < 5 ? ' miesta na overenie' : ' miest na overenie') : 'bez prekrytia a medzier',
      html: () => L.length ? `<table class="kt"><thead><tr><th>Steny</th><th>Čo</th><th class="r">mm</th></tr></thead><tbody>${L.map(e => `<tr><td><b>${esc(e.a)}</b> + <b>${esc(e.b)}</b></td><td>${esc(e.co)}</td><td class="r">${e.mm}</td></tr>`).join('')}</tbody></table>` : '<p class="kp ok">Steny sa neprekrývajú a nemajú medzery do 10 mm.</p>'}); }
  if (pjson) {
    const S = rezivoSplit(pjson), B = bvx && bvx.frames, grp = L => { const G = []; L.forEach(e => { let g = G.find(x => x.pfx === e.pfx); if (!g) G.push(g = {pfx: e.pfx, nm: e.nm, L: [], n: 0}); g.L.push(e.label); g.n += e.n; }); return G; };
    let bad = 0; const rows = [];
    [[S.pila, 'Na pílu', true], [S.stavba, 'Nejde na pílu', false]].forEach(([L, ti, want]) => grp(L).forEach(g => { let st = 'na', t = ''; if (B) { const inB = g.L.filter(l => B.has(l)), out2 = g.L.filter(l => !B.has(l));
      if (want) { st = out2.length ? 'bad' : 'ok'; t = out2.length ? (out2.length === g.L.length ? 'nie je v .BVX' : 'chýba ' + out2.join(', ')) : ''; } else { st = inB.length ? 'bad' : 'ok'; t = inB.length ? (inB.length === g.L.length ? 'je v .BVX' : 'v .BVX: ' + inB.join(', ')) : ''; } if (st === 'bad') bad++; }
      rows.push({ti, g, st, t}); }));
    const known = new Set([...S.pila, ...S.stavba, ...S.nove].map(e => e.label)), extra = B ? [...B.keys()].filter(l => !known.has(l)) : [];
    out.push({k: 'bvx', n: 'Rezivo ↔ píla', st: !B ? 'na' : bad || extra.length ? 'bad' : 'ok', sum: !B ? 'bez .BVX' : bad || extra.length ? `${bad + (extra.length ? 1 : 0)} rozdielov` : 'sedí s .BVX' + (bvx.date ? ' · ' + bvx.date : ''),
      html: () => `${!B ? '<p class="kp na">Súbor pre pílu (.BVX) sa pri zákazke nenašiel – kontrola s pílou nie je.</p>' : ''}<table class="kt"><thead><tr><th></th><th>Predpona</th><th>Názov</th><th>Prvky</th><th class="r">Ks</th><th>Píla</th></tr></thead><tbody>${rows.map(({ti, g, st, t}) => `<tr><td class="ks ${st}">${ICO[st]}</td><td><b>${esc(g.pfx)}</b></td><td>${esc(g.nm)}</td><td class="mu">${g.L.map(esc).join(', ')}</td><td class="r">${g.n}</td><td class="${st === 'bad' ? 'bad' : 'mu'}">${esc(t || ti)}</td></tr>`).join('')}</tbody></table>${extra.length ? `<p class="kp bad">V .BVX navyše: ${extra.map(esc).join(', ')}</p>` : ''}`});
    const N = grp(S.nove);
    out.push({k: 'pre', n: 'Pomenovanie prvkov', st: N.length ? 'wa' : 'ok', sum: N.length ? N.length + ' predpôn nie je v tabuľke' : 'všetky podľa tabuľky',
      html: () => N.length ? `<table class="kt"><thead><tr><th>Predpona</th><th>Druh z Pamiru</th><th>Prvky</th><th class="r">Ks</th></tr></thead><tbody>${N.map(g => `<tr><td><b>${esc(g.pfx || '–')}</b></td><td>${esc(g.nm)}</td><td class="mu">${g.L.map(esc).join(', ')}</td><td class="r">${g.n}</td></tr>`).join('')}</tbody></table><p class="kp mu">Predponu doplň v Nastavenia → Rezivo → Prvky.</p>` : '<p class="kp ok">Všetky prvky majú pomenovanie z tabuľky reziva.</p>'});
    const P = plechy(), L = plechyZak(pjson, P), pb = L.filter(e => !e.cat || !e.cat.s);
    out.push({k: 'ple', n: 'Styčníkové plechy', st: !L.length ? 'na' : pb.length ? 'bad' : 'ok', sum: !L.length ? 'v .json nie sú' : pb.length ? pb.length + ' mimo sortimentu' : 'všetky na sklade',
      html: () => `<table class="kt"><thead><tr><th></th><th>Typ</th><th>Kat. č.</th><th>Rozmer</th><th class="r">Ks</th><th>Sklad</th></tr></thead><tbody>${L.map(e => { const ok = e.cat && e.cat.s; return `<tr><td class="ks ${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✕'}</td><td>${esc(e.g)}</td><td><b>${esc(e.k)}</b></td><td class="mu">${(e.cat ? [e.cat.w, e.cat.l] : [e.w, e.l]).map(v => (+v).toLocaleString('sk-SK')).join(' × ')} mm</td><td class="r">${nf(e.n)}</td><td class="${ok ? 'mu' : 'bad'}">${ok ? 'v sortimente' : e.cat ? 'mimo sortimentu' : 'nie je v katalógu'}</td></tr>`; }).join('')}</tbody></table>`});
  }
  return out;
}
/* dvojice stien v rovnakej úrovni (vrch steny): rovnobežné cez seba (prekryv > 5 mm) a medzera 0,5–10 mm (SPP.steny) */
function stenyChyby(walls) { const C = SPP.steny || {}, mx = C.medzera || 10, W = walls.filter(w => w.poly && w.poly.length >= 3 && !/kom[ií]n|chimney/i.test((w.typ || '') + ' ' + (w.name || ''))).map(w => ({n: w.name || '', Q: w.poly.map(p => [p[0], p[1]]), zt: w.zt})), out = [];
  const ax = Q => Q.map((a, i) => { const b = Q[(i + 1) % Q.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  const pr = (Q, n) => { const v = Q.map(p => p[0] * n[0] + p[1] * n[1]); return [Math.min(...v), Math.max(...v)]; };
  const dir = Q => { let b = null; Q.forEach((a, i) => { const c = Q[(i + 1) % Q.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (!b || l > b.l) b = {l, d: [(c[0] - a[0]) / l, (c[1] - a[1]) / l]}; }); return b.d; };
  for (let i = 0; i < W.length; i++) for (let j = i + 1; j < W.length; j++) { const a = W[i], b = W[j]; if (a.zt != null && b.zt != null && Math.abs(a.zt - b.zt) > (C.uroven || 20)) continue;
    let pen = Infinity, gap = -Infinity; [...ax(a.Q), ...ax(b.Q)].forEach(n => { const A = pr(a.Q, n), B = pr(b.Q, n), o = Math.min(A[1], B[1]) - Math.max(A[0], B[0]); pen = Math.min(pen, o); gap = Math.max(gap, -o); });
    const da = dir(a.Q), db = dir(b.Q), par = Math.abs(da[0] * db[1] - da[1] * db[0]) < 0.02;
    if (pen > 5 && par) out.push({a: a.n, b: b.n, co: 'rovnobežné steny cez seba', mm: Math.round(pen)});
    else if (gap > 0.5 && gap <= mx) out.push({a: a.n, b: b.n, co: 'medzera medzi stenami', mm: Math.round(gap * 10) / 10}); }
  return out; }
export const nBad = ctx => checks(ctx).filter(c => c.st === 'bad' || c.st === 'wa').length;

/* 12. 12. používateľ: „šípka a kontrola bude to isté“ – kontroly sú v okne pod ikonou ✓ (spolu s podkladmi); riadok = kontrola, klik rozbalí detail */
export function kontrolaPop(el, ctx) {
  const C = checks(ctx);
  el.innerHTML = C.map(x => `<div class="kq${x.k === ST.sel ? ' on' : ''}"><button class="kq-h" data-kn="${x.k}"><i class="ks ${x.st}">${ICO[x.st]}</i><b>${esc(x.n)}</b><small class="${x.st}">${esc(x.sum)}</small></button>${x.k === ST.sel ? `<div class="kq-d">${x.html()}</div>` : ''}</div>`).join('');
  el.querySelectorAll('[data-kn]').forEach(b => b.onclick = () => { ST.sel = ST.sel === b.dataset.kn ? null : b.dataset.kn; kontrolaPop(el, ctx); });
}
