// ================================================================== KARTA KONTROLA – kontrola projektu pred spojmi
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
  const {R, pjson, bvx, used = {}} = ctx, out = [];
  const req = [[used.ifc, '3D model', '.ifc'], [used.pd, 'Pôdorys', '.dxf'], [used.pj, 'Export Pamiru', '.json']], miss = req.filter(x => !x[0]);
  out.push({k: 'pod', n: 'Podklady', st: miss.length ? 'bad' : 'ok', sum: miss.length ? 'chýba ' + miss.map(x => x[2]).join(', ') : '.ifc · .dxf · .json' + (used.bvx ? ' · .bvx' : ''),
    html: () => `<table class="kt"><tbody>${req.concat([[used.bvx, 'Súbor pre pílu', '.BVX (nepovinný)']]).map(([f, n, e]) => `<tr><td class="ks ${f ? 'ok' : e.includes('nepovin') ? 'na' : 'bad'}">${f ? '✓' : '–'}</td><td>${n}</td><td class="mu">${e}</td><td class="mu">${f ? esc(f.rel) : 'nenájdené'}</td></tr>`).join('')}</tbody></table>`});
  if (R && R.pom) { const P = R.pom; out.push({k: 'pom', n: 'Pomúrnica', st: P.ok ? 'ok' : 'bad', sum: P.ok ? 'JSON = výkres = 3D' : 'nesedí', html: () => `<p class="kp ${P.ok ? 'ok' : 'bad'}">${esc(P.det || '')}</p>`}); }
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
export const nBad = ctx => checks(ctx).filter(c => c.st === 'bad' || c.st === 'wa').length;

export function kontrolaView(el, ctx) {
  const C = checks(ctx); if (!ST.sel || !C.some(c => c.k === ST.sel)) ST.sel = (C.find(c => c.st === 'bad' || c.st === 'wa') || C[0] || {}).k;
  const c = C.find(x => x.k === ST.sel);
  el.innerHTML = `<div class="kn"><aside class="kn-l">${C.map(x => `<button class="kn-i${x.k === ST.sel ? ' on' : ''}" data-kn="${x.k}"><i class="ks ${x.st}">${ICO[x.st]}</i><span><b>${esc(x.n)}</b><small>${esc(x.sum)}</small></span></button>`).join('')}</aside>
    <section class="kn-r">${c ? `<h2>${esc(c.n)}</h2>${c.html()}` : ''}</section></div>`;
  el.querySelectorAll('[data-kn]').forEach(b => b.onclick = () => { ST.sel = b.dataset.kn; kontrolaView(el, ctx); });
}
