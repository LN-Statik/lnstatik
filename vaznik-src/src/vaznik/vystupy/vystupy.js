// ================================================================== VÝSTUPY – výkresy a výpisy na tlač (montážny výkres, rezy, detaily na A4, výpis pre montáž, výpis do skladu)
// Každý výstup je list papiera v mm (A3 na šírku / A4 na výšku) s rohovou rozpiskou; náhľad sa zmenší na šírku okna, tlač = PDF cez prehliadač.
import {SPS} from '../spoje/stav.js';
import {detailImg} from '../spoje/obrazky.js';
import {spUsedKd, spRezy, spRezSave} from '../spoje/stav.js';
import {spSheets, soEdit, mimgSync} from '../spoje/vypis.js';
import {tyItemsByLevel} from '../spoje/spgeo.js';
import {lib} from '../spoje/spkat.js';
import {LOGO} from '../app/logo.js';
import {symIcoP} from '../spoje/obrazky.js';
import {BR_KINDS} from '../model/zavetrenie.js';
import {detailCalc, ec5Note} from '../statika/ec5.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } return null; };
const IMG = new Map();      // cache obrázkov detailov a rezov (kľúč podľa obsahu)

// rohová rozpiska (ako blok Rohová_Rozpiska_TEC v SP_Gen)
function rozpiska(ctx, nazov, fmt, cis, mier) {      // rohová rozpiska – vzor 33 (používateľ 30. 11.): bez rámu, text zarovnaný vpravo, hrubá zvislá čiara, logo a číslo výkresu
  const m = ctx.meta || {}, d = new Date().toLocaleDateString('sk-SK'), st = [m.TextValue0, m.TextValue1].filter(Boolean).join(' · '), mi = mier && mier !== '–' ? mier : '';
  return `<div class="rzp2"><div class="rz-t"><b>${esc(nazov)}</b><span>${esc(st)}</span><p>${[esc(ctx.zk || ''), mi ? esc(mi.startsWith('M') ? mi : 'M ' + mi) : '', esc(fmt), d, 'rev. 0'].filter(Boolean).join(' — ')}</p></div><div class="rz-n"><img src="${LOGO}" alt="TECTUMNOVUM"><b>${esc(cis)}</b></div></div>`;
}

function sheetList(ctx) {
  const L = [{id: 'mont', n: 'Výkres detailov – kovanie a spojovací materiál', s: 'Detaily', g: 'Výkresy', f: 'A3'}, {id: 'stuz', n: 'Výkres stuženia strechy', s: 'Stuženie', g: 'Výkresy', f: 'A3'}, {id: 'cut', n: 'Porezový plán stuženia', s: 'Porez', g: 'Výkresy', f: 'A4'}];
  spRezy().forEach(z => L.push({id: 'rez:' + z.id, n: 'Rez ' + z.n + '–' + z.n, s: z.n + '–' + z.n, g: 'Rezy', f: 'A3'}));
  const Lb = lib(), used = {}; SPS.SP.list.forEach(s => { if (s.t) used[s.t] = (used[s.t] || 0) + (s.n || 1); });
  Object.keys(used).sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})).forEach(t => { if (Lb.ty[t]) L.push({id: 'det:' + t, n: 'Detail ' + t, s: t, sub: Lb.ty[t].sk || '', g: 'Detaily spojov', f: 'A4', t, cnt: used[t]}); });
  L.push({id: 'vm', n: 'Výpis spojovacieho materiálu – montáž', s: 'Montáž', g: 'Výpisy', f: 'A4'}, {id: 'vs', n: 'Výpis do skladu', s: 'Sklad', g: 'Výpisy', f: 'A4'});
  return L;
}

// ------------------------------------------------------------------ jednotlivé listy
// montážny výkres v skutočnej mierke (1:50 … 1:250 podľa veľkosti strechy), písmo a značky v mm papiera, okraj so zónami, mierka, výpis väzníkov, poznámky
const SCALES = [50, 75, 100, 125, 150, 200, 250, 300];
// montážny výkres (používateľ 30. 11.): na výkrese len strecha + značky detailov, bez popisov väzníkov; čo najväčšia mierka; vpravo len legenda detailov,
// postup a kompaktná rozpiska – aby sa v tom chlapi na stavbe dobre orientovali
function sheetMont(ctx, nr) {
  return sheetPlan(ctx, nr, 'mont');
}
function sheetPlan(ctx, nr, kind) {
  const ST = kind === 'stuz', PO = ST ? {nosp: true} : {nobr: true};
  const P1 = ctx.plan(Object.assign({out: true, fs: 1}, PO)); if (!P1) return '<div class="sht a3l"><p>Pôdorys je prázdny.</p></div>';
  const AW = 300, AH = 258, gw = P1.vb[2] - 14, gh = P1.vb[3] - 14, padP = 2.4 * 7;      // kresliaca plocha v mm; okraj na kóty (fs·7) na papieri
  const fitM = (w, h) => SCALES.find(m => w / m + 2 * padP <= AW && h / m + 2 * padP <= AH) || SCALES[SCALES.length - 1];
  const M0 = fitM(gw, gh), Mr = fitM(gh, gw), rot = Mr < M0, M = rot ? Mr : M0;      // úzka vysoká strecha → otočiť o 90°, ak sa tak zmestí vo väčšej mierke
  const P = ctx.plan(Object.assign({out: true, fs: 2.4 * M}, PO)); if (rot) { const v = P.vb; P.vb = [v[1], -(v[0] + v[2]), v[3], v[2]]; P.inner = `<g transform="rotate(-90)">${P.inner}</g>`; }
  const wmm = Math.min(AW, P.vb[2] / M), hmm = Math.min(AH, P.vb[3] / M);
  const Lb = lib(), used = Object.keys(P.used).sort((a, b) => a.localeCompare(b, 'sk', {numeric: true}));
  const nm = id => (Lb.pr[id] || {}).sk || id;
  const legend = used.map(t => { const ty = Lb.ty[t]; return `<div class="lgi"><span class="sy">${symIcoP(ty, 34)}</span><div class="tx"><div class="h"><b>${esc(t)}</b><em>${P.used[t]} ks</em></div><div class="s">${esc(ty ? ty.sk || '' : '')}</div><div class="r">${esc(ty ? ty.it.map(q => q.n + '× ' + nm(q.pr)).join(' · ') : '')}</div></div></div>`; }).join('');
  const bar = (() => { const step = M <= 75 ? 500 : M <= 150 ? 1000 : 2000, n = 5, wm = step / M; return `<div class="sbar"><div class="sbr">${Array.from({length: n}, (_, i) => `<i style="width:${wm}mm" class="${i % 2 ? '' : 'k'}"></i>`).join('')}</div><div class="sbt">${Array.from({length: n + 1}, (_, i) => `<span style="width:${i < n ? wm : 0}mm">${i * step / 1000}</span>`).join('')}<em>m</em></div><b>M 1:${M}</b></div>`; })();
  const TI = ST ? 'Výkres stuženia strechy' : 'Výkres detailov – kovanie a spojovací materiál';
  const brLeg = BR_KINDS.filter(K => P.br && P.br[K.k]).map(K => { const u = P.br[K.k], pc = Object.entries(u.pc).sort((a, b) => b[0] - a[0]), pr = Object.keys(u.pr).join(', ');
    return `<div class="lgi"><span class="sy"><svg width="34" height="14" viewBox="0 0 34 14"><line x1="2" y1="7" x2="32" y2="7" stroke="${K.css}" stroke-width="2.6" stroke-linecap="round" ${K.k === 'sp' ? '' : 'stroke-dasharray="6 3"'}/></svg></span><div class="tx"><div class="h"><b>${esc(K.n)}</b><em>${u.n} ks</em></div><div class="s">${pr ? 'prierez ' + esc(pr) + ' mm · ' : ''}spolu ${(u.L / 1000).toFixed(1).replace('.', ',')} m</div><div class="r">kusy č. ${(() => { const N = (ctx.cut ? ctx.cut().parts : []).filter(p => p.k === K.k).map(p => p.no).sort((a, b) => a - b); return N.length ? N.join(', ') : '–'; })()}</div></div></div>`; }).join('');
  const zones = (n, a) => Array.from({length: n}, (_, i) => `<span>${a ? String.fromCharCode(65 + i) : i + 1}</span>`).join('');
  return `<div class="sht a3l mont"><div class="zn zt">${zones(8)}</div><div class="zn zb">${zones(8)}</div><div class="zn zl">${zones(6, 1)}</div><div class="zn zr">${zones(6, 1)}</div>
    <div class="frm"><div class="drw"><div class="dtit"><b>${TI}</b><span>Pôdorys strechy · pohľad zhora${rot ? ' · otočené o 90°' : ''} · M 1:${M}</span></div>
      <svg class="pl" style="width:${wmm}mm;height:${hmm}mm" viewBox="${P.vb.join(' ')}" preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision" xmlns="http://www.w3.org/2000/svg">${P.inner}</svg>${bar}</div>
    <div class="col">
      ${ST ? `<h4>Stuženie</h4><div class="lgl">${brLeg || '<p class="pz">Projekt nemá stuženie.</p>'}</div>
      <h4>Postup</h4><ol class="pzl"><li>Čiara na výkrese = jeden kus stuženia, číslo pri čiare = dĺžka kusu v mm.</li><li>Farba a druh čiary = druh stuženia (vpravo). Plná čiara spodný pás, čiarkovaná diagonály a horný pás.</li><li>Stuženie pripevniť ku každému väzníku, cez ktorý prechádza, 2 klincami podľa projektu.</li><li>Rozmery v mm – pred montážou overiť na stavbe.</li></ol>`
      : `<h4>Detaily na výkrese</h4><div class="lgl">${legend || '<p class="pz">Zatiaľ žiadne spoje.</p>'}</div>
      <h4>Postup</h4><ol class="pzl"><li>Značka na výkrese = miesto detailu. Ako ho osadiť, je na liste <b>Detail</b> s rovnakým kódom.</li><li>Uhoľníky na pomúrnici: jeden z každej strany väzníka, v osi pomúrnice.</li><li>Kotvy pomúrnice podľa značiek.</li><li>Kovanie a spojovací materiál podľa výpisu pre montáž.</li></ol>`}
      <div class="lgk"><span><i class="kp"></i>pomúrnica</span><span><i class="km"></i>murivo</span><span><i class="kr"></i>čiara rezu</span></div>
      ${rozpiska(ctx, TI, 'A3', nr, 'M 1:' + M)}</div></div></div>`;
}

function sheetRez(ctx, z, nr) {
  const Z = ctx.rezSvg(z), AW = 300, AH = 250, M = Z ? ([25, 50, 75, 100, 125, 150, 200].find(m => Z.vb[2] / m <= AW && Z.vb[3] / m <= AH) || 200) : 50;
  return `<div class="sht a3l rzs"><div class="frm"><div class="drw rz"><div class="dtit"><b>Rez ${esc(z.n)}–${esc(z.n)}</b><span>M 1:${M}</span></div>${Z ? `<svg style="width:${(Z.vb[2] / M).toFixed(1)}mm;height:${(Z.vb[3] / M).toFixed(1)}mm" viewBox="${Z.vb.join(' ')}" preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision" xmlns="http://www.w3.org/2000/svg">${Z.inner}</svg>` : '<p>Rez neprechádza strechou.</p>'}</div>
    <div class="col"><h4>Rez ${esc(z.n)}–${esc(z.n)}</h4><p class="pz">Pohľad v smere šípok na montážnom výkrese. Prerezané drevo so šrafou krížom, murivo šikmo; za rezom pohľad na väzníky (do 6 m) a steny. Výšky v m od ±0,000.</p>
      <div class="rza"><button data-rz="flip">Otočiť smer pohľadu</button><button data-rz="ren">Premenovať</button><button data-rz="del" class="dg">Zmazať rez</button></div>${rozpiska(ctx, 'Rez ' + z.n + '–' + z.n, 'A3', nr, 'M 1:' + M)}</div></div></div>`;
}

function sheetDet(ctx, it, nr) {
  const Lb = lib(), ty = Lb.ty[it.t]; if (!ty) return '';
  const kd = spUsedKd(ctx.R, it.t), k0 = it.t + '|' + JSON.stringify(ty.pc || ty.it) + '|' + kd;
  const im = v => { const k = k0 + '|' + v; if (!IMG.has(k)) IMG.set(k, detailImg(ty, Lb, kd, v, v === '3d' ? 1400 : 700, v === '3d' ? 900 : 520)); return IMG.get(k); };
  const B = tyItemsByLevel(ty, Lb), rowsOfIt = its => its.map(q => ({q, p: Lb.pr[q.pr]})).filter(o => o.p);
  const items = rowsOfIt(ty.it || []), lvRows = B ? ['h', 'd', 'x'].filter(k => B[k]).map(k => ({k, n: k === 'h' ? 'Horný pás' : k === 'd' ? 'Spodný pás' : 'Ostatné', r: rowsOfIt(Object.entries(B[k]).map(([pr, n]) => ({pr, n})))})) : null;
  const hasE = !!detailCalc(ty, Lb);
  return `<div class="sht a4p${hasE ? ' hasec5' : ''}"><div class="frm"><div class="dh"><span class="dsy">${symIcoP(ty, 48)}</span><div><h3>Detail ${esc(ty.id)}</h3><p>${esc(ty.sk || '')}</p></div><div class="dn"><b>${it.cnt}×</b><small>v zákazke</small></div></div>
    <div class="d3"><img src="${im('3d')}" alt=""></div>
    <div class="dv">${[['bok', 'Bok'], ['celo', 'Čelo'], ['zhora', 'Zhora']].map(([v, n]) => `<figure><img src="${im(v)}" alt=""><figcaption>${n}</figcaption></figure>`).join('')}</div>
    <table class="lg dt"><thead><tr><th>Položka</th><th class="c">ks / 1 detail</th><th class="c">ks spolu</th></tr></thead><tbody>${lvRows ? lvRows.map(L2 => `<tr class="lvh"><td colspan="3">${L2.n}</td></tr>` + L2.r.map(({q, p}) => `<tr><td>${esc(p.sk)}</td><td class="c">${q.n}</td><td class="c"><b>${q.n * it.cnt}</b></td></tr>`).join('')).join('') : items.map(({q, p}) => `<tr><td>${esc(p.sk)}</td><td class="c">${q.n}</td><td class="c"><b>${q.n * it.cnt}</b></td></tr>`).join('')}</tbody></table>
    <p class="pz">Skrutky a klince osadiť podľa obrázka; minimálne vzdialenosti od okrajov a koncov podľa EN 1995-1-1. Symbol na montážnom výkrese označuje miesto detailu.</p>
    ${(() => { const E = detailCalc(ty, Lb); if (!E) return ''; return `<div class="ec5"><div class="eh"><b>Únosnosť na zdvih (sanie vetra) – EN 1995-1-1</b><span>R<sub>1,d</sub> = <b>${(Math.round(E.Rd / 10) / 100).toLocaleString('sk-SK')} kN</b></span></div><table>${E.lines.map(l => `<tr><td>${esc(l[0])}</td><td class="r">${esc(l[1])}</td><td class="n">${esc(l[2])}</td></tr>`).join('')}</table><p>${esc(ec5Note())}${E.smooth ? ' · osová únosnosť klinca ako hladký klinec – výrobca nedeklaroval fax,k (EN 14592), skutočná únosnosť krúžkového klinca je vyššia' : ''}</p></div>`; })()}
    ${rozpiska(ctx, 'Detail ' + ty.id + (ty.sk ? ' – ' + ty.sk : ''), 'A4', nr)}</div></div>`;
}

function sheetVyp(ctx, which, nr) {
  if (ctx.sp2) { const S2 = spSheets(ctx.R, LS('lnsm_vzk_vlang') || 'sk', ctx.sp2, ctx.rez || {}, !!ctx.ro); return `<div class="sht a4p vp">${which === 'p2mt' ? S2.montX : which === 'p2so' ? S2.sortiment : S2.skladX}</div>`; }      /* report Spojovací: z 2D */
  const S = spSheets(ctx.R, LS('lnsm_vzk_vlang') || 'sk');
  return `<div class="sht a4p vp">${which === 'vm' ? S.sheet : S.sklad}</div>`;
}

// POREZOVÝ PLÁN STUŽENIA: laty 6 m, na každej kusy s číslom a dĺžkou (rovnaké čísla ako na výkrese stuženia), odpad šrafovaný; zaškrtnúť po narezaní
function sheetCut(ctx, nr) {      /* porezový plán v2 (používateľ 30. 11.): rovnaké laty zlúčené do jedného rezu (A, B…), čistá schéma, čísla kusov, políčka na odškrtnutie */
  const BP = ctx.cut(), f0 = v => Math.round(v).toLocaleString('sk-SK'), W = 118, H = 7;
  const kn = k => (BR_KINDS.find(x => x.k === k) || {}).css || '#555', grp = {}; BP.bars.forEach(b => (grp[b.prof] = grp[b.prof] || []).push(b));
  let L = 0; const letter = () => { const n = L++; return n < 26 ? String.fromCharCode(65 + n) : 'A' + String.fromCharCode(65 + n - 26); };
  const body = Object.entries(grp).map(([pf, B]) => { const used = B.reduce((s, b) => s + b.it.reduce((a, x) => a + x.len, 0), 0), all = B.length * BP.stock, pc = B.reduce((s, b) => s + b.it.length, 0);
    const pat = []; B.forEach(b => { const key = b.it.map(p => Math.round(p.len) + p.k).join('|'), g = pat.find(q => q.key === key); if (g) g.bars.push(b); else pat.push({key, bars: [b]}); });
    const rows = pat.map(g => { const b0 = g.bars[0]; let x = 0; const seg = b0.it.map((p, k) => { const w = p.len / BP.stock * W, o = `<g transform="translate(${x.toFixed(2)} 0)"><rect width="${w.toFixed(2)}" height="${H}" fill="#FFFFFF" stroke="#1F2328" stroke-width="0.22"/><rect y="${H - 0.9}" width="${w.toFixed(2)}" height="0.9" fill="${kn(p.k)}"/>${w > 9 ? `<text x="${(w / 2).toFixed(2)}" y="4.3" font-size="2.9" font-weight="600" text-anchor="middle" fill="#1F2328">${f0(p.len)}</text>` : ''}<text x="1" y="2.4" font-size="1.9" fill="#6B7178">${esc(g.bars.map(b => b.it[k] ? b.it[k].no : '').join(', '))}</text></g>`; x += w + BP.kerf / BP.stock * W; return o; }).join('');
      const ww = Math.max(0, W - x), nums = g.bars.map(b => b.it.map(p => p.no).join('+')), n = g.bars.length;
      return `<tr><td class="cl"><i>${letter()}</i></td><td class="cn"><b>${n}</b><small>× lata</small></td><td class="cs"><svg width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}">${seg}${ww > 0.4 ? `<rect x="${x.toFixed(2)}" width="${ww.toFixed(2)}" height="${H}" fill="url(#cw2)"/>${ww > 14 ? `<text x="${(x + ww / 2).toFixed(2)}" y="4.6" font-size="2.4" text-anchor="middle" fill="#8B929B">odpad ${f0(b0.waste)}</text>` : ''}` : ''}</svg>
</td><td class="ck2">${Array.from({length: n}, () => '<i></i>').join('')}</td></tr>`; }).join('');
    return `<section class="cg2"><div class="cgh2"><b>Rezivo ${esc(pf)} mm</b><div class="cm"><span><b>${B.length}</b> lát 6 m</span><span><b>${pc}</b> kusov</span><span><b>${pat.length}</b> rezov</span><span><b>${Math.round((all - used) / all * 100)} %</b> odpad</span></div></div>
      <table class="ct2"><thead><tr><th>rez</th><th>laty</th><th>schéma rezu – dĺžky v mm, vľavo hore čísla kusov z výkresu stuženia</th><th>hotové</th></tr></thead><tbody>${rows}</tbody></table></section>`; }).join('');
  const sp = BP.parts.filter(p => p.split).length, kinds = [...new Set(BP.parts.map(p => p.k))];
  return `<div class="sht a4p vp cut cut2"><div class="frm"><div class="dtit"><b>Porezový plán stuženia</b><span>laty 6 m · rez ${BP.kerf} mm · kusy číslované ako na výkrese stuženia</span></div>
    <svg width="0" height="0" style="position:absolute"><defs><pattern id="cw2" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.6" height="1.6" fill="#F4F5F7"/><line x1="0" y1="0" x2="0" y2="1.6" stroke="#D3D6DA" stroke-width="0.35"/></pattern></defs></svg>
    ${body || '<p class="pz">Projekt nemá stuženie.</p>'}
    <div class="cleg">${kinds.map(k => { const K = BR_KINDS.find(x => x.k === k) || {n: k}; return `<span><i style="background:${kn(k)}"></i>${esc(K.n)}</span>`; }).join('')}<span><i class="w"></i>odpad</span></div>
    <ol class="pzl"><li>Narež rez toľkokrát, koľko je lát; každý kus označ číslom v jeho políčku.</li>${sp ? '<li>Kusy s písmenom (napr. 5a, 5b) sú časti jedného stuženia – nadpojiť na väzníku.</li>' : ''}</ol>
    ${rozpiska(ctx, 'Porezový plán stuženia', 'A4', nr, '–')}</div></div>`;
}

function sheetHtml(ctx, it, i) {
  const nr = 'SP-' + String(i + 1).padStart(2, '0');
  if (it.id === 'rzv' && ctx.rzHtml) return `<div class="sht a4p vp">${ctx.rzHtml()}</div>`;      /* report Rezivo (12. 12.) */
  if (it.id === 'mont') return sheetMont(ctx, nr);
  if (it.id === 'stuz') return sheetPlan(ctx, nr, 'stuz');
  if (it.id === 'cut') return sheetCut(ctx, nr);
  if (it.id.startsWith('rez:')) { const z = spRezy().find(q => 'rez:' + q.id === it.id); return z ? sheetRez(ctx, z, nr) : ''; }
  if (it.id.startsWith('det:')) return sheetDet(ctx, it, nr);
  return sheetVyp(ctx, it.id, nr);
}


/* 12. 12. používateľ: „stále iné výšky A4 nechcem“ – náhľad delí dlhý výpis na pevné A4 strany (tabuľka pokračuje s hlavičkou, nadpis ostáva s tabuľkou, číslo strany dole) */
function paginate(z) { const sh = z.firstElementChild; if (!sh || !sh.classList.contains('a4p')) return; const doc = sh.querySelector(':scope > .spv-sheet'); if (!doc) return;
  sh.classList.add('pgd'); const mm = sh.offsetWidth / 210, PH = 297 * mm, ft = doc.querySelector(':scope > .so-f'), cs = getComputedStyle(doc), pb = parseFloat(cs.paddingBottom) || 0;
  const fh = ft ? ft.offsetHeight + 4 * mm : 0, LIM = PH - pb - fh;
  const over = pg => { const l = pg.lastElementChild; if (!l) return false; const b = l.getBoundingClientRect().bottom - pg.getBoundingClientRect().top; return b > LIM; };
  const kids = [...doc.children].filter(x => x !== ft); if (ft) ft.remove(); kids.forEach(k => k.remove());
  const pages = [doc]; let pg = doc;
  const newPage = () => { const w = document.createElement('div'); w.className = sh.className; const d = doc.cloneNode(false); w.appendChild(d); z.appendChild(w); pages.push(d); pg = d; return d; };
  for (let i = 0; i < kids.length; i++) { const k = kids[i], nx = kids[i + 1];
    if (k.tagName === 'TABLE' && k.tBodies[0]) { const rows = [...k.tBodies[0].rows], th = k.tHead; const mk = () => { const t = k.cloneNode(false); if (th) t.appendChild(th.cloneNode(true)); t.appendChild(document.createElement('tbody')); pg.appendChild(t); return t; };
      let t = mk(); for (const r of rows) { t.tBodies[0].appendChild(r); if (over(pg) && t.tBodies[0].rows.length > 1) { r.remove(); newPage(); t = mk(); t.tBodies[0].appendChild(r); } } continue; }
    pg.appendChild(k); let fits = !over(pg);
    if (fits && k.tagName === 'H3' && nx && nx.tagName === 'TABLE' && nx.tBodies[0] && nx.tBodies[0].rows[0]) { const t = nx.cloneNode(false); if (nx.tHead) t.appendChild(nx.tHead.cloneNode(true)); const tb = document.createElement('tbody'); tb.appendChild(nx.tBodies[0].rows[0].cloneNode(true)); t.appendChild(tb); pg.appendChild(t); fits = !over(pg); t.remove(); }      /* nadpis nezostane sám na konci strany */
    if (!fits && pg.children.length > 1) { k.remove(); newPage(); pg.appendChild(k); } }
  if (ft) pages.forEach((d, i) => { const f = ft.cloneNode(true); f.textContent = (i + 1) + ' | Strana'; d.appendChild(f); }); }

// ------------------------------------------------------------------ obrazovka Výstupy
let ZF = 1;
export function vystupyView(box, ctx) {
  const L = ctx.list || sheetList(ctx), LK = ctx.lsKey || 'lnsm_vzk_out', C0 = L[0] ? L[0].id : 'mont'; let cur = LS(LK) || C0; if (!L.some(x => x.id === cur)) cur = C0;      /* ctx.list = iný súbor listov (report Spojovací) */
  const groups = [...new Set(L.map(x => x.g))];
  const GN = {'Výkresy': 'Výkresy', 'Rezy': 'Rezy', 'Detaily spojov': 'Detaily', 'Výpisy': 'Výpisy'};      /* A4 systém (používateľ 30. 11.): hore riadok listov, pod ním papier */
  box.innerHTML = `<div class="out out2"><div class="out-tb">${groups.map(g => `<div class="og"><span>${esc(GN[g] || g)}</span>${L.filter(x => x.g === g).map(x => `<button class="${x.id === cur ? 'on' : ''}" data-sh="${esc(x.id)}" title="${esc(x.n + (x.sub ? ' – ' + x.sub : '') + ' · ' + x.f)}">${esc(x.s || x.n)}</button>`).join('')}${g === 'Výkresy' && !ctx.list ? '<button class="add" data-addrez title="pridať rez – dva body na pôdoryse">＋ rez</button>' : ''}</div>`).join('')}
    <span class="fill"></span><span class="zmb"><button data-zm="-1" title="oddialiť (Ctrl + koliesko)">−</button><button data-zm="0" class="zv" title="na šírku">100 %</button><button data-zm="1" title="priblížiť (Ctrl + koliesko)">+</button></span><span class="pr2b"><button data-one class="pri" title="tento list – tlač alebo PDF">Tlačiť</button><button data-all title="všetky listy do jedného PDF">Všetky</button></span></div>
    <div class="out-pv"><div class="out-z"></div></div><span class="out-t" hidden></span></div>`;
  const pv = box.querySelector('.out-pv'), z = box.querySelector('.out-z'), title = box.querySelector('.out-t');
  const show = () => { const i = L.findIndex(x => x.id === cur), it = L[i]; title.textContent = it ? it.n : ''; z.innerHTML = it ? sheetHtml(ctx, it, i) : ''; z.style.zoom = 1; paginate(z); fit(); wire(it); };
  const fit = () => { const sh = z.firstElementChild; if (!sh) return; z.style.zoom = 1; const w = sh.offsetWidth, h = sh.offsetHeight, W = pv.clientWidth - 32, H = pv.clientHeight - 32, base = box.closest('.rp-a4') ? Math.min(W / w, 1.6) : Math.min(W / w, H / h, 1.4); z.style.zoom = (base * ZF).toFixed(3); pv.classList.toggle('zin', ZF > 1); const zv = box.querySelector('.zv'); if (zv) zv.textContent = Math.round(ZF * 100) + ' %'; };      /* priblíženie listu (používateľ 30. 11.) */
  box.querySelectorAll('[data-zm]').forEach(b => b.onclick = () => { const k = +b.dataset.zm; ZF = k ? Math.max(0.5, Math.min(4, ZF * (k > 0 ? 1.25 : 0.8))) : 1; fit(); });
  pv.addEventListener('wheel', ev => { if (!ev.ctrlKey && !ev.metaKey) return; ev.preventDefault(); ZF = Math.max(0.5, Math.min(4, ZF * (ev.deltaY < 0 ? 1.12 : 0.89))); fit(); }, {passive: false});
  { let dg = null; pv.addEventListener('pointerdown', ev => { if (ZF <= 1 || ev.button !== 0 || ev.target.closest('button,a,input')) return; const sc = pv; dg = {x: ev.clientX, y: ev.clientY, l: pv.scrollLeft, t: sc.scrollTop, sc}; pv.classList.add('drag'); }); window.addEventListener('pointermove', ev => { if (!dg) return; pv.scrollLeft = dg.l - (ev.clientX - dg.x); dg.sc.scrollTop = dg.t - (ev.clientY - dg.y); }); window.addEventListener('pointerup', () => { dg = null; pv.classList.remove('drag'); }); }
  const ro = new ResizeObserver(fit); ro.observe(pv);
  const wire = it => { z.querySelectorAll('[data-rzpr]').forEach(i => { i.onkeydown = ev => ev.stopPropagation(); i.onchange = () => { const v = i.value.trim(); ctx.rez = ctx.rez || {}; if (v === '') delete ctx.rez[i.dataset.rzpr]; else ctx.rez[i.dataset.rzpr] = /^\d+$/.test(v) ? +v : v; ctx.setRez && ctx.setRez(i.dataset.rzpr, v === '' ? null : ctx.rez[i.dataset.rzpr]); }; });      /* sklad: s rezervou (zadá človek) */
    z.querySelectorAll('[data-sodel]').forEach(b => b.onclick = () => { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Odobrať?'; setTimeout(() => { b.dataset.sure = ''; b.textContent = '✕'; }, 3000); return; } soEdit('del', b.dataset.sodel); show(); });
    { const ab = z.querySelector('[data-soadd]'); if (ab) { z.querySelectorAll('[data-soa]').forEach(i => { i.onkeydown = ev => ev.stopPropagation(); }); ab.onclick = () => { const v = {}; z.querySelectorAll('[data-soa]').forEach(i => { v[i.dataset.soa] = i.value.trim(); }); if (!v.sk) return; soEdit('add', v); show(); }; } }
    if (!it || !it.id.startsWith('rez:')) return; const zz = spRezy().find(q => 'rez:' + q.id === it.id); if (!zz) return;
    z.querySelectorAll('[data-rz]').forEach(b => b.onclick = () => { const a = b.dataset.rz;
      if (a === 'flip') zz.flip = !zz.flip;
      if (a === 'ren') { const n = prompt('Označenie rezu', zz.n); if (!n) return; zz.n = n.trim().toUpperCase().slice(0, 3); }
      if (a === 'del') { if (!confirm('Zmazať rez ' + zz.n + '–' + zz.n + '?')) return; SPS.SP.rezy = spRezy().filter(q => q !== zz); cur = 'mont'; LS('lnsm_vzk_out', cur); }
      spRezSave(); vystupyView(box, ctx); }); };
  box.querySelectorAll('[data-sh]').forEach(b => b.onclick = () => { cur = b.dataset.sh; LS(LK, cur); box.querySelectorAll('[data-sh]').forEach(x => x.classList.toggle('on', x === b)); show(); });
  box.querySelector('[data-one]').onclick = () => printSheets(ctx, L.filter(x => x.id === cur), L);
  box.querySelector('[data-all]').onclick = () => printSheets(ctx, L, L);
  { const ar = box.querySelector('[data-addrez]'); if (ar) ar.onclick = () => pickRez(box, ctx); }
  show();
}

// nový rez: dva body na pôdoryse (klik, klik); Esc = zrušiť
function pickRez(box, ctx) {
  const pv = box.querySelector('.out-pv'), z = box.querySelector('.out-z'), P = ctx.plan(); if (!P) return;
  z.style.zoom = 1; z.innerHTML = `<div class="pick"><div class="pickh">Klikni na začiatok a koniec čiary rezu. Šípky (smer pohľadu) sa dajú potom otočiť. <b>Esc</b> = zrušiť</div><svg viewBox="${P.vb.join(' ')}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">${P.inner}<line id="rzl" stroke="#C0392B" stroke-width="2" stroke-dasharray="10 4" vector-effect="non-scaling-stroke" x1="0" y1="0" x2="0" y2="0" visibility="hidden"/></svg></div>`;
  const svg = z.querySelector('svg'), ln = svg.querySelector('#rzl'); let a = null;
  const pt = ev => { const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, -q.y]; };
  svg.addEventListener('pointermove', ev => { if (!a) return; const b = pt(ev); ln.setAttribute('x2', b[0]); ln.setAttribute('y2', -b[1]); });
  svg.addEventListener('click', ev => { const p = pt(ev); if (!a) { a = p; ln.setAttribute('x1', a[0]); ln.setAttribute('y1', -a[1]); ln.setAttribute('x2', a[0]); ln.setAttribute('y2', -a[1]); ln.setAttribute('visibility', 'visible'); return; }
    if (Math.hypot(p[0] - a[0], p[1] - a[1]) < 300) return;
    const used = new Set(spRezy().map(q => q.n)); let n = 'A'; while (used.has(n)) n = String.fromCharCode(n.charCodeAt(0) + 1);
    const id = Math.random().toString(36).slice(2, 9); spRezy().push({id, n, a: a.map(v => Math.round(v)), b: p.map(v => Math.round(v)), flip: false}); spRezSave(); LS('lnsm_vzk_out', 'rez:' + id); document.removeEventListener('keydown', esc1); vystupyView(box, ctx); });
  const esc1 = ev => { if (ev.key === 'Escape') { document.removeEventListener('keydown', esc1); vystupyView(box, ctx); } }; document.addEventListener('keydown', esc1);
  pv.scrollTop = 0;
}

// tlač: nové okno so všetkými vybranými listami (pomenované stránky A3 na šírku / A4 na výšku)
function printSheets(ctx, sel, all) {
  const w = window.open('', '_blank'); if (!w) { alert('Prehliadač zablokoval nové okno – povoľ vyskakovacie okná pre tlač.'); return; }
  const css = [...document.styleSheets].map(ss => { try { return [...ss.cssRules].map(r => r.cssText).join('\n'); } catch (e) { return ''; } }).join('\n');      /* 11. 12.: štýly len raz (predtým dvakrát – pomalá tlač) */
  mimgSync(true); let html = ''; try { html = sel.map(it => sheetHtml(ctx, it, all.indexOf(it))).join(''); } finally { mimgSync(false); }      /* tlač s hotovými obrázkami */
  w.document.write(`<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>${esc(ctx.zk || '')} – výstupy</title><style>${css}</style><style>*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}html,body{background:#fff!important;overflow:visible!important;height:auto!important;display:block!important}.sht{box-shadow:none!important;margin:0!important;break-after:page}.sht:last-child{break-after:auto}.rza{display:none!important}@page a3l{size:A3 landscape;margin:0}@page a4p{size:A4 portrait;margin:0}.sht.a3l{page:a3l}.sht.a4p{page:a4p}</style></head><body>${html}<script>window.onload=()=>setTimeout(()=>print(),50)<\/script></body></html>`);
  w.document.close();
}
