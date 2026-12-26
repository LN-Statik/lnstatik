// Ostrosť líšt a panelov: ikony sa kreslia 1 : 1, hrúbka čiary je celý počet bodov obrazovky a rovné čiary ležia presne na nich (26. 12. používateľ: „musí to byť s vysokým rozlíšením, aby to bolo ostré a nie rozmazané“). Spustenie: node test/ostrost.test.mjs
import {skusobna} from './skusobna.mjs'; import {MODELY} from './modely.mjs';
let ok = 0, zle = 0; const chk = (n, c, info = '') => { if (c) ok++; else { zle++; console.log('✗ ' + n, info); } };
const S = await skusobna({model: MODELY[6](), sirka: 1600, vyska: 900, pohlad: '3d', panel: false}), {p, pockaj} = S, VIDNO = new Set();
// čo na obrazovke nie je ostré: mierka obrázka, hrúbka čiary a rohy ciest v bodoch obrazovky
const neostre = () => p.evaluate(() => {
  const m = devicePixelRatio, cele = v => Math.abs(v - Math.round(v)) < 0.03, Z = [], O = [...document.querySelectorAll('svg[data-ostre], .obr svg[data-obrazok]')].filter(e => e.getClientRects().length); const meno = e => { const b = e.closest('button, [data-cast], .obr'); return (b && (b.title || b.getAttribute('aria-label') || b.className)) || e.getAttribute('class'); };
  for (const e of O) { const c = e.getScreenCTM(), k = Math.hypot(c.a, c.b), r = e.getBoundingClientRect(); if (Math.abs(k - 1) > 0.001 || !e.closest('.kruh') && !cele(r.width * m)) Z.push(meno(e) + ': mierka ' + k.toFixed(3) + ', šírka ' + r.width);
    for (const q of e.querySelectorAll('path')) { if (q.closest('svg') !== e || !q.getClientRects().length) continue; const st = getComputedStyle(q), w = st.stroke === 'none' ? 0 : parseFloat(st.strokeWidth) * m; if (!cele(w)) Z.push(meno(e) + ': čiara ' + w); if (e.parentElement.classList.contains('kruh')) continue;
      let pred = null; for (const [, t, x] of q.getAttribute('d').matchAll(/([MLACSQZ])([^MLACSQZ]*)/g)) { const N = x.trim().split(' ').map(Number), B = N.slice(-2); if (t === 'L' && pred) for (const i of [0, 1]) if (B[i] === pred[i] && !cele(B[i] * m - w / 2)) Z.push(meno(e) + ': čiara mimo bodov ' + q.getAttribute('d').slice(0, 60)); pred = B; } } }
  return {Z: [...new Set(Z)], L: O.map(meno)}; });
const over = async kde => { await pockaj(120); const {Z, L} = await neostre(); L.forEach(n => VIDNO.add(n)); chk(kde + ': všetko ostré', !Z.length, Z.slice(0, 6)); };

await over('3D bez nástroja'); await S.vyber(['s1']); await over('vybratá stena'); await S.vyber(['v3']); await over('vybratý väzník'); await S.vyber([]);
const cast = async c => { await p.evaluate(c => { const g = document.querySelector(`.kruh g[data-cast="${c}"]`); if (g.getAttribute('aria-expanded') !== 'true') g.dispatchEvent(new MouseEvent('click', {bubbles: true})); }, c); await pockaj(100); };
for (const c of ['zaklady', 'stavba', 'strecha', 'spoje']) { await cast(c); await over('stĺpec ' + c); }
for (const n of ['stena', 'okno', 'dvere', 'stlp', 'nosnik', 'strecha', 'vaznik', 'krov', 'patka', 'srafa', 'ciara']) { await S.nastroj(n); await over('nástroj ' + n); } await S.klaves('Escape'); await S.klaves('Escape');
for (const k of ['podlazie', 'prvky', 'hladiny', 'kontrola']) { await p.click(`[data-okraj=${k}]`); await over('karta ' + k); }
chk('prezreté boli ikony líšt aj panelov', VIDNO.size > 70, VIDNO.size);

// kruh: obrázok má presne toľko bodov ako jeho miesto, prstenec aj bordová čiara majú okraje na celých bodoch
const kruh = () => p.evaluate(() => { const e = document.querySelector('.kruh > svg'), r = e.getBoundingClientRect(), v = e.viewBox.baseVal, o = document.querySelector('.kruh g[aria-expanded=true] > .o'), i = document.querySelector('.kruh g:not([aria-expanded=true]) > .o'), polomer = q => +/A([\d.]+)/.exec(q.getAttribute('d'))[1], w = q => parseFloat(getComputedStyle(q).strokeWidth), m = devicePixelRatio; return {mierka: r.width / v.width, von: (polomer(i) + w(i) / 2) * m, dnu: (polomer(i) - w(i) / 2) * m, bordova: [(polomer(o) + w(o) / 2) * m, (polomer(o) - w(o) / 2) * m]}; }), cele = v => Math.abs(v - Math.round(v)) < 0.03;
await cast('stavba'); { const K = await kruh(); chk('kruh sa kreslí 1 : 1', K.mierka === 1, K); chk('prstenec a bordová čiara končia na celých bodoch', [K.von, K.dnu, ...K.bordova].every(cele), K); }

// skutočné body: ikona z rovných čiar nemá ani jeden napoly vyfarbený
const napoly = n => p.evaluate(async n => { const e = document.querySelector(`.stlpec [data-nastroj~=${n}] svg`), m = devicePixelRatio, k = e.cloneNode(true); k.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); k.setAttribute('fill', 'none'); k.setAttribute('stroke', '#000'); const o = new Image(), px = Math.round(e.getBoundingClientRect().width * m); k.setAttribute('width', px); k.setAttribute('height', px); await new Promise((ok, nie) => { o.onload = ok; o.onerror = nie; o.src = 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(k)); });
  const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d'); g.drawImage(o, 0, 0); const D = g.getImageData(0, 0, px, px).data; let plne = 0, cast = 0; for (let i = 3; i < D.length; i += 4) if (D[i] > 250) plne++; else if (D[i] > 5) cast++; return {plne, cast}; }, n);
for (const n of ['stena', 'okno', 'strop', 'nosnik']) { const q = await napoly(n); chk('ikona ' + n + ' má len plné body', q.plne > 40 && !q.cast, q); }

// iné zväčšenie stránky: obrázky sa prekreslia samy
for (const [m, width] of [[1.25, 1590], [1.5, 1580], [2, 1570]]) { await p.setViewport({width, height: 900, deviceScaleFactor: m}); await pockaj(250); await over('zväčšenie ' + m); const K = await kruh(); chk('kruh pri zväčšení ' + m, K.mierka === 1 && [K.von, K.dnu, ...K.bordova].every(cele), K); const q = await napoly('stena'); chk('ikona pri zväčšení ' + m, m === 1.25 ? q.cast <= 40 : !q.cast, q); }
chk('konzola bez chýb', !S.chyby.length, S.chyby.slice(0, 3)); await S.zavri();
console.log(`OSTROSŤ: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
