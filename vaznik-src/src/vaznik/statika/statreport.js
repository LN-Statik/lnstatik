// ================================================================== REPORT STATIKY (14. 12. 2026)
// Používateľ: „tu musí byť tlač vytvorená inak.. musím si vedieť poskladať nejaký report ako v SCII“, „má tu byť len to, čo patrí do reportu – nič zo spojov či z protokolov“.
// Vľavo obsah reportu (kapitoly – poradie, odobrať, nastavenia) a ponuka kapitol na pridanie; vpravo náhľad strán A4. Zloženie sa ukladá pri zákazke (SPS.SP.rep),
// obrázky modelu sa neukladajú – len poloha kamery, obrázok sa vytvorí pri zobrazení (VELKOST.md: nič veľké neukladať).
import {SPS} from '../spoje/stav.js';
import {spSaveStat} from '../spoje/stav.js';
import {zat, kombinacie, proj, PF, ELN, ZTYP, pre, GAM, PSI, CAT as ZCAT, DUR, caseProps} from './statzat.js';
import {secProps, MAT_T, MAT_ROWS, MAT_SRC, SEC_T} from './statprierez.js';
import {windZones, cpeOf, ZONE_TXT, WDIRS} from './statvietor.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const nf = (v, d = 2) => v == null || v === '' || !isFinite(v) ? '–' : (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('sk-SK');
const uid = () => Math.random().toString(36).slice(2, 9);

/* ponuka kapitol: [kľúč, názov, skupina, popis] */
export const CAT = [['tit', 'Titulná strana', 'Projekt', 'názov, zákazka, vystavil, dátum'], ['prj', 'Údaje projektu', 'Projekt', 'normy, oblasti, triedy'],
  ['obr', 'Pohľad na model', 'Model', 'obrázok aktuálneho pohľadu'], ['prv', 'Prvky', 'Model', 'označenie, druh, počet, materiál'], ['prz', 'Prierezy', 'Model', 'rozmery a charakteristiky'],
  ['mat', 'Materiály', 'Model', 'triedy a vlastnosti'], ['sup', 'Podpery', 'Model', 'uzly a stupne voľnosti'],
  ['zs', 'Zaťažovacie stavy', 'Zaťaženie', 'hodnoty a kde pôsobia'], ['zr', 'Ručné zaťaženia', 'Zaťaženie', 'sily a spojité zaťaženia'], ['vtr', 'Vietor – oblasti', 'Zaťaženie', 'e, oblasti, cpe,10'],
  ['kom', 'Kombinácie', 'Zaťaženie', 'súčinitele EN 1990'], ['el', 'Prvok – detail', 'Prvok', 'uzly a prúty vybraného prvku'],
  ['txt', 'Text / poznámka', 'Iné', 'vlastný odsek']];
const CN = Object.fromEntries(CAT.map(c => [c[0], c[1]]));
const DEF = ['tit', 'prj', 'prv', 'prz', 'mat', 'zs', 'kom'];
const rep = () => { const S = SPS.SP; if (!S.rep || !Array.isArray(S.rep.items)) S.rep = {v: 1, items: DEF.map(k => ({id: uid(), k, p: {}}))}; return S.rep; };
const save = () => spSaveStat();
const who = () => { try { const A = (window.parent && window.parent.AUTH) || window.AUTH || {}; if (A.admin || A.owner) return 'LN'; const u = typeof A.user === 'string' ? A.user : (A.me && (A.me.name || A.me.u)) || ''; return u ? String(u).split(/[\s._@-]+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') : ''; } catch (e) { return ''; } };

/* obrázok modelu z uloženej polohy kamery (alebo aktuálnej) */
function snap(pose) { const A = window.__vzk; if (!A || !A.renderer) return ''; const c = A.cam, t = A.ctl, P0 = c.position.clone(), T0 = t ? t.target.clone() : null, U0 = c.up.clone();
  try { if (pose) { c.position.fromArray(pose.p); c.up.fromArray(pose.u); if (t) { t.target.fromArray(pose.t); t.update && t.update(); } else c.lookAt(...pose.t); c.updateMatrixWorld(); }
    A.renderer.render(A.scene, c); const cv = A.renderer.domElement; snap.ar = cv.width / cv.height; return cv.toDataURL('image/jpeg', 0.86); }
  finally { if (pose) { c.position.copy(P0); c.up.copy(U0); if (t) { t.target.copy(T0); t.update && t.update(); } A.renderer.render(A.scene, c); } } }
/* 15. 12. používateľ: titulka – nie aktuálny pohľad, bez pozadia, len nakreslený objekt (izometria z juhozápadu, orezané na objekt, priehľadné PNG) */
function snapIso() { const A = window.__vzk; if (!A || !A.renderer || !A.THREE) return ''; const T = A.THREE, c = A.cam, t = A.ctl, P0 = c.position.clone(), T0 = t ? t.target.clone() : null, U0 = c.up.clone(), hid = [], sc = A.renderer.domElement;
  const shw = SPS.ana && A.G ? A.G.children.filter(o => !o.isGroup && !o.visible) : []; shw.forEach(o => { o.visible = true; });      /* v statike je model skrytý – na obrázok skutočné drevo, bez vrstiev statiky */
  try { A.scene.traverse(o => { const off = (o.userData && o.userData.bgq) || o.isSprite || o.type === 'GridHelper' || (SPS.ana && o === SPS._anaG); if (off && o.visible) { o.visible = false; hid.push(o); } });
    const box = new T.Box3(); (A.G || A.scene).traverse(o => { if ((o.isMesh || o.isLineSegments) && o.geometry && !hid.some(h => h === o) && (() => { let p = o; while (p) { if (!p.visible) return false; p = p.parent; } return true; })()) box.expandByObject(o); }); if (box.isEmpty()) return '';
    const ctr = box.getCenter(new T.Vector3()), rad = box.getSize(new T.Vector3()).length() / 2, d = new T.Vector3(-0.62, -0.8, 0.62).normalize(), dist = rad / Math.sin((c.fov || 40) * Math.PI / 360) * 1.02;
    c.up.set(0, 0, 1); c.position.copy(ctr).addScaledVector(d, dist); if (t) { t.target.copy(ctr); t.update && t.update(); } else c.lookAt(ctr); c.updateMatrixWorld();
    const cc = new T.Color(), ca = A.renderer.getClearAlpha(); A.renderer.getClearColor(cc); A.renderer.setClearColor(0x000000, 0); A.renderer.render(A.scene, c); A.renderer.setClearColor(cc, ca);
    const W = sc.width, H = sc.height, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.drawImage(sc, 0, 0); const D = g.getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (D[(y * W + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 <= x0) return ''; const pd = 6, w = x1 - x0 + 2 * pd, h = y1 - y0 + 2 * pd, o2 = document.createElement('canvas'); o2.width = w; o2.height = h; o2.getContext('2d').drawImage(cv, x0 - pd, y0 - pd, w, h, 0, 0, w, h); snapIso.ar = w / h; return o2.toDataURL('image/png'); }
  catch (e) { return ''; }
  finally { hid.forEach(o => { o.visible = true; }); shw.forEach(o => { o.visible = false; }); c.position.copy(P0); c.up.copy(U0); if (t) { t.target.copy(T0); t.update && t.update(); } A.renderer.render(A.scene, c); } }
const poseNow = () => { const A = window.__vzk; if (!A) return null; const r = a => a.toArray().map(v => Math.round(v * 1000) / 1000); return {p: r(A.cam.position), t: A.ctl ? r(A.ctl.target) : [0, 0, 0], u: r(A.cam.up)}; };

/* obsah kapitoly → bloky (h = nadpis, p = odsek, t = tabuľka {hd, rows}, img) */
function blocks(R, it, ctx) { const k = it.k, p = it.p || {}, B = [], h = t => B.push({h: t}), par = t => B.push({p: t}), tab = (hd, rows, cls) => B.push({t: {hd, rows, cls}}), D = SPS._anaData ? SPS._anaData() : [];
  const types = {}; (R.sol || []).forEach((S, kk) => { const t = types[S.tm] = types[S.tm] || {tm: S.tm, n: 0, k: kk, pre: pre(S.tm)}; t.n++; });
  const P = proj(R), Mdef = P.mat || 'C24', matOf = p0 => ((SPS.SP.mat || {})[p0]) || Mdef, MB = SPS.SP.memb || {};
  if (k === 'tit') { const im = snapIso();      /* 15. 12. používateľ: na prvú stranu pohľad na 3D model (pohľad sa zapamätá pri prvom zobrazení) */
    B.push({tit: {img: im, ar: snapIso.ar || 1.6, t: p.t || 'Statický výpočet – drevené väzníky', zk: SPS.zk || '', m: P.miesto || (R.meta && R.meta.TextValue1) || '', who: P.autor || who(), kontr: P.kontr || '', rev: P.rev || '', d: new Date().toLocaleDateString('sk-SK')}}); return B; }
  h(p.t || CN[k]);
  if (k === 'prj') tab(['Položka', 'Hodnota', 'Zdroj / poznámka'], PF.map(([kk, n, ty, o, , src]) => { let v = P[kk]; if (ty === 'sel' && Array.isArray(o)) { const f = o.find(x => x[0] === String(v)); v = f ? f[1] : v; } if (ty === 'num' && v != null) v = nf(+v, 0) + ' ' + o; return [n, v == null || v === '' ? '–' : v, src || '']; }));
  else if (k === 'obr') { const src = snap(p.pose); if (src) B.push({img: src, ar: snap.ar || 1.6, cap: p.cap || ''}); else par('Obrázok sa nedá vytvoriť – otvor model.'); }
  else if (k === 'prv') tab(['Označenie', 'Druh', 'Počet', 'Materiál', 'Prierezy [mm]'], Object.values(types).sort((a, b) => a.tm.localeCompare(b.tm, 'sk', {numeric: true})).map(t => { const S = R.sol[t.k], q = [...new Set((S.members || []).map(m => m.mxq && m.mxq.b ? Math.round(m.mxq.b) + '×' + Math.round(m.mxq.h) : '').filter(Boolean))]; return [t.tm, ELN[t.pre] || t.pre, t.n, matOf(t.pre), q.join(', ')]; }));
  else if (k === 'prz') { const U = {}; D.forEach(e => e.M.forEach(x => { const o = MB[e.k + '|' + x.mi] || {}, sc = o.sec || {t: 'r', b: Math.round(x.q.b || 0), h: Math.round(x.q.h || 0)}; if (!(sc.b || sc.d)) return; const key = (sc.t || 'r') + '|' + (sc.b || '') + '|' + (sc.h || '') + '|' + (sc.g || '') + '|' + (sc.d || ''); const u = U[key] = U[key] || {sc, n: 0}; u.n++; }));
    tab(['Prierez', 'Typ', 'Prútov', 'A [mm²]', 'Iy [10⁶ mm⁴]', 'Iz [10⁶ mm⁴]', 'Wy [10³ mm³]', 'Wz [10³ mm³]', 'iy / iz [mm]'], Object.values(U).sort((a, b) => b.n - a.n).map(({sc, n}) => { const q = secProps(sc, Mdef); return [sc.t === 'c' ? '⌀' + sc.d : (sc.t === 'r2' ? '2×' : '') + sc.b + '×' + sc.h, SEC_T[sc.t || 'r'], n, nf(q.A, 0), nf(q.Iy / 1e6), nf(q.Iz / 1e6), nf(q.Wy / 1e3, 1), nf(q.Wz / 1e3, 1), nf(q.iy, 1) + ' / ' + nf(q.iz, 1)]; }));
    par('Os y vodorovná (ohyb v rovine prvku), z zvislá. Zdvojený prierez = dva kusy vedľa seba s medzerou.'); }
  else if (k === 'mat') { const used = [...new Set([Mdef, ...Object.values(types).map(t => matOf(t.pre)), ...Object.values(MB).map(o => o.mat).filter(Boolean)])].filter(m => MAT_T[m]);
    tab(['Vlastnosť', '', ...used, 'Jednotka'], MAT_ROWS.map(([kk, l, u], i) => [kk, l, ...used.map(m => nf(MAT_T[m][i], 2)), u])); par(used.map(m => m + ': ' + MAT_SRC(m)).join('; ') + ' – OVERIŤ.'); }
  else if (k === 'sup') { const U = SPS.SP.sup || [], DN = ['X', 'Y', 'Z', 'RX', 'RY', 'RZ'], f = (u, q) => { const v = (u.d || {})[q]; return v === 't' ? 'tuhý' : v === 's' ? 'pruž. ' + nf((u.kv || {})[q], 0) : 'voľný'; };
    if (!U.length) par('Podpery nie sú zadané.'); else { const by = {}; U.forEach(u => { const key = u.tm + '|' + u.i; (by[key] = by[key] || {u, n: 0}).n++; }); tab(['Prvok', 'Uzol', 'Počet', ...DN], Object.values(by).map(({u, n}) => [u.tm, 'N' + (u.i + 1), n, ...DN.map(q => f(u, q))])); par('Osi: X pozdĺž prvku, Y kolmo na rovinu prvku, Z zvislo. Tuhosť pružín: posuny kN/m, pootočenia kNm/rad.'); } }
  else if (k === 'zs') { const Z = zat(R); tab(['Stav', 'Názov', 'Druh', 'Hodnota', 'Pôsobí na', 'Zdroj'], Z.cases.map(c => { const on = Object.entries(c.on || {}).filter(([, w]) => w).map(([p0, w]) => p0 + ' ' + ({h: 'h. pás', d: 'd. pás', c: 'celý'})[w]); return [c.id, c.n, (ZTYP.find(t => t[0] === c.typ) || [, ''])[1], c.q != null ? nf(c.q, 3) + ' kN/m²' : 'z prierezov', on.join(', '), c.src || '']; }));
    tab(['Stav', 'Kategória', 'Trvanie', 'kmod', 'ψ0 / ψ1 / ψ2', 'Počíta sa'], Z.cases.map(c => { const P = caseProps(c, proj(R).sc); return [c.id, (ZCAT[P.cat] || {}).n || '', (DUR.find(d => d[0] === P.dur) || [, ''])[1], nf(P.kmod, 2), c.typ === 'G' ? '–' : P.psi.map(v => nf(v, 1)).join(' / '), c.off ? 'nie' : 'áno']; }));
    par('kmod: EN 1995-1-1 tab. 3.1 podľa triedy trvania zaťaženia (tab. 2.1, 2.2) a triedy prevádzky; ψ: EN 1990 tab. A1.1 – SK NA OVERIŤ.'); }
  else if (k === 'zr') { const Z = zat(R), L = Z.loads || []; if (!L.length) par('Ručné zaťaženia nie sú zadané.');
    else tab(['Stav', 'Prvok', 'Druh', 'Prút / uzol', 'Hodnota', 'Smer', 'Rozsah [mm]'], L.map(l => [l.lc, l.tm, l.kind === 'pt' ? 'bodová sila' : 'spojité', l.kind === 'pt' ? (l.pos === 'm' ? 'B' + ((l.mi || 0) + 1) + ' @ ' + nf(l.xm, 0) : 'uzol') : 'B' + ((l.mi || 0) + 1), l.kind === 'pt' ? nf(l.F, 3) + ' kN' : nf(l.q, 3) + (l.q2 != null && l.q2 !== l.q ? ' → ' + nf(l.q2, 3) : '') + ' kN/m', ({g: 'zvislo', l: 'kolmo na prút', x: 'X', y: 'Y'})[l.dir || 'g'], l.a0 != null || l.a1 != null ? nf(l.a0 || 0, 0) + ' – ' + (l.a1 != null ? nf(l.a1, 0) : 'koniec') : 'celý'])); }
  else if (k === 'vtr') { const Z = zat(R), c = Z.cases.find(q => q.typ === 'W'), Gm = SPS._rg ? SPS._rg() : null, d = p.d != null ? p.d : (SPS.anaWd || 0);
    if (!c || !Gm || !Gm.faces.length) par('Vietor alebo plochy strechy nie sú k dispozícii.');
    else { const W = windZones(Gm, d), md = c.cpe === 'max' ? 1 : 0, Zs = {}; Gm.faces.forEach(f => W.polys(f).forEach(({zn}) => { const cp = cpeOf(zn, f.alpha); if (!Zs[zn]) Zs[zn] = {cp, al: f.alpha}; }));
      par(`Smer vetra ${WDIRS[d][1]}, qp = ${nf(c.q, 3)} kN/m², e = min(b; 2h) = ${nf(W.e / 1000, 2)} m (b = ${nf(W.b, 2)} m, h = ${nf(Gm.h, 2)} m). Na prúty sa dáva ${md ? 'tlak (väčšia hodnota)' : 'sanie (menšia hodnota)'} cpe,10.`);
      tab(['Oblasť', 'Popis', 'Sklon [°]', 'cpe,10 sanie', 'cpe,10 tlak', 'we = qp·cpe [kN/m²]'], Object.keys(Zs).sort().map(zn => { const {cp, al} = Zs[zn]; return [zn, ZONE_TXT[zn] || '', nf(al, 1), nf(cp[0]), nf(cp[1]), nf(c.q * cp[md], 3)]; }));
      par('EN 1991-1-4 čl. 7.2.4–7.2.5, obr. 7.8 / 7.9, tab. 7.4a / 7.5 – zjednodušene, OVERIŤ. q na prút = we · zaťažovacia šírka.'); } }
  else if (k === 'kom') { const Z = zat(R), K = kombinacie(Z), C = Z.cases; tab(['Kombinácia', 'Druh', ...C.map(c => c.id), 'Poznámka'], K.map(r => [r.nm, r.kind, ...C.map(c => r.f[c.id] != null ? nf(r.f[c.id]) : '–'), r.note]));
    par(`EN 1990 vzťah 6.10 a 6.14b–6.16b: γG = ${nf(GAM.Gsup)} / ${nf(GAM.Ginf)}, γQ = ${nf(GAM.Q)}; ψ sneh ${PSI.S.map(v => nf(v, 1)).join(' / ')}, vietor ${PSI.W.map(v => nf(v, 1)).join(' / ')} (ψ0 / ψ1 / ψ2) – OVERIŤ (SK NA).`); }
  else if (k === 'el') { const tm = p.tm || (Object.keys(types)[0]), e = D.find(x => x.tm === tm); if (!e) { par('Prvok nie je v modeli.'); return B; }
    par(`${tm} – ${ELN[e.pre] || e.pre}, ${types[tm] ? types[tm].n : 1} ks, materiál ${matOf(e.pre)}${SPS._tribW && ['V', 'N', 'PN', 'K', 'NK', 'UK', 'T'].includes(e.pre) ? ', zaťažovacia šírka ' + nf(SPS._tribW(e), 0) + ' mm (OVERIŤ)' : ''}.`);
    const sup = i => { const u = (SPS.SP.sup || []).find(q => q.k === e.k && q.i === i); return u ? ['X', 'Y', 'Z', 'RX', 'RY', 'RZ'].map(q => (u.d || {})[q] === 't' ? q : (u.d || {})[q] === 's' ? q + '~' : '').filter(Boolean).join(' ') : ''; };
    tab(['Uzol', 'X [mm]', 'Y [mm]', 'Z [mm]', 'Podpera'], e.N.map((n, i) => ['N' + (i + 1), nf(n[0], 0), nf(n[1], 0), nf(n[2], 0), sup(i)]));
    tab(['Prút', 'Uzly', 'Úloha', 'Dĺžka [mm]', 'Prierez', 'Mat.', 'Kĺby', 'Ly / Lz [mm]'], e.M.map((x, i) => { const o = MB[e.k + '|' + x.mi] || {}, sc = o.sec, L = Math.round(Math.hypot(x.B[0] - x.A[0], x.B[1] - x.A[1], x.B[2] - x.A[2])), rl = /Horn/.test(x.kd) || x.one ? 'h' : /Doln/.test(x.kd) ? 'd' : 'v', hd = rl === 'v' ? 'k' : 't';
      return ['B' + (i + 1), 'N' + (e.N.indexOf(x.A) + 1) + '–N' + (e.N.indexOf(x.B) + 1), ({h: 'horný pás', d: 'dolný pás', v: 'výplň'})[rl], nf(L, 0), sc ? (sc.t === 'c' ? '⌀' + sc.d : (sc.t === 'r2' ? '2×' : '') + sc.b + '×' + sc.h) : Math.round(x.q.b || 0) + '×' + Math.round(x.q.h || 0), o.mat || matOf(e.pre), (o.hA || hd) + '/' + (o.hB || hd), nf(o.ly || L, 0) + ' / ' + nf(o.lz || L, 0)]; }));
    par('Kĺby: t = tuhý, k = kĺb (začiatok / koniec). Podpera: zoznam zabránených posunov / pootočení, ~ = pružné.'); }
  else if (k === 'txt') par(p.txt || '(text kapitoly – dopíš vľavo)');
  return B; }

/* stránkovanie: bloky sa merajú v skrytej strane, tabuľky sa delia po riadkoch (hlavička sa opakuje) */
/* stav kapitoly – čo v nej chýba (zobrazí sa pri kapitole v obsahu) */
const issue = (R, it) => { const k = it.k, Z = zat(R); if (k === 'sup' && !(SPS.SP.sup || []).length) return 'podpery nie sú zadané'; if (k === 'zr' && !(Z.loads || []).length) return 'žiadne ručné zaťaženie'; if (k === 'obr' && !(it.p && it.p.pose)) return 'pohľad nie je zachytený';
  if (k === 'vtr' && !Z.cases.some(c => c.typ === 'W')) return 'chýba stav vietor'; if (k === 'txt' && !(it.p && it.p.txt)) return 'text je prázdny'; return ''; };
const GI = {Projekt: '<path d="M5 2h7l4 4v12H5z"/><path d="M12 2v4h4M8 10h6M8 13h6"/>', Model: '<path d="M10 2 3 6v8l7 4 7-4V6z"/><path d="M3 6l7 4 7-4M10 10v8"/>', 'Zaťaženie': '<path d="M5 2v8M3 8l2 2 2-2M10 2v8M8 8l2 2 2-2M15 2v8M13 8l2 2 2-2"/><path d="M2 13h16"/>', Prvok: '<path d="M2 15 10 5l8 10z"/><path d="M6 10l4 5 4-5"/>', 'Iné': '<path d="M4 4h12M4 8h12M4 12h8"/>'};
const gIco = g => `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${GI[g] || GI['Iné']}</svg>`;
const PH = 1123, PW = 794, BODY = PH - 2 * 56 - 46 - 40;
function pageWrap(inner, n, N, R) { return `<div class="rp-pg"><div class="rp-hd"><span>${esc(SPS.zk || '')}</span><span>Statický výpočet – väzníky</span></div><div class="rp-in">${inner}</div><div class="rp-ft"><span>Vystavil: ${esc(who())}</span><span>${n} / ${N}</span></div></div>`; }
const bHtml = b => b.h ? `<h2>${esc(b.h)}</h2>` : b.p ? `<p>${esc(b.p)}</p>` : b.img ? `<figure><img src="${b.img}" style="aspect-ratio:${b.ar}">${b.cap ? `<figcaption>${esc(b.cap)}</figcaption>` : ''}</figure>` : b.tit ? `<div class="rp-tit"><h1>${esc(b.tit.t)}</h1>${b.tit.img ? `<figure class="rp-tim"><img src="${b.tit.img}" style="aspect-ratio:${b.tit.ar}"></figure>` : ''}<dl><dt>Zákazka</dt><dd>${esc(b.tit.zk)}</dd>${b.tit.m ? `<dt>Miesto stavby</dt><dd>${esc(b.tit.m)}</dd>` : ''}<dt>Vypracoval</dt><dd>${esc(b.tit.who)}</dd>${b.tit.kontr ? `<dt>Kontroloval</dt><dd>${esc(b.tit.kontr)}</dd>` : ''}<dt>Dátum</dt><dd>${esc(b.tit.d)}</dd>${b.tit.rev ? `<dt>Revízia</dt><dd>${esc(b.tit.rev)}</dd>` : ''}</dl></div>` : '';
const tHtml = (t, rows) => `<table class="${t.cls || ''}"><thead><tr>${t.hd.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
function paginate(R, items, meas, rng) { const pages = []; let cur = [], used = 0; const push = () => { pages.push(cur.join('')); cur = []; used = 0; };
  items.forEach(it => { const st0 = pages.length + 1 + (it.k === 'tit' && cur.length ? 1 : 0); const B = blocks(R, it, {}); try { if (rng) rng[it.id] = st0; } catch (e) { /* nič */ } if (B[0] && B[0].tit) { if (cur.length) push(); cur.push(bHtml(B[0])); push(); return; }
    B.forEach((b, bi) => { if (b.t) { meas.innerHTML = tHtml(b.t, b.t.rows); const tb = meas.querySelector('table'), hH = tb.tHead.offsetHeight, RH = [...tb.tBodies[0].rows].map(r => r.offsetHeight); let i = 0;
        while (i < RH.length) { if (used + hH + RH[i] > BODY && cur.length) push(); let j = i, h = hH; while (j < RH.length && used + h + RH[j] <= BODY) { h += RH[j]; j++; } if (j === i) j = i + 1; cur.push(tHtml(b.t, b.t.rows.slice(i, j))); used += h + 10; i = j; } return; }
      meas.innerHTML = bHtml(b); const hh = meas.firstElementChild ? meas.firstElementChild.offsetHeight + 12 : 0, keep = b.h && B[bi + 1] ? 60 : 0;      /* nadpis nezostane sám na konci strany */
      if (used + hh + keep > BODY && cur.length) push(); cur.push(bHtml(b)); used += hh; }); });
  if (cur.length) push(); if (rng) { const ids = items.map(it => it.id); ids.forEach((id, i) => { const a0 = rng[id], nx = i + 1 < ids.length ? rng[ids[i + 1]] : pages.length + 1; rng[id] = [a0, Math.max(a0, Math.min(pages.length, nx - (nx > a0 ? 1 : 0)))]; }); } return pages; }

const REP_CSS = `.rp-pg{width:${PW}px;height:${PH}px;background:#fff;color:#1d2126;position:relative;box-sizing:border-box;padding:56px 60px;font:12px/1.45 Inter,system-ui,sans-serif;overflow:hidden}
.rp-hd,.rp-ft{position:absolute;left:60px;right:60px;display:flex;justify-content:space-between;font-size:10px;color:#6b737c}.rp-hd{top:24px;border-bottom:1px solid #d9dde2;padding-bottom:6px}.rp-ft{bottom:22px;border-top:1px solid #d9dde2;padding-top:6px}
.rp-in h2{font-size:15px;margin:6px 0 10px;color:#1d2126;font-weight:650}.rp-in p{margin:0 0 10px;color:#3b434b;font-size:11px}
.rp-in table{width:100%;border-collapse:collapse;margin:0 0 10px;font-size:10.5px}.rp-in th{background:#eef1f4;text-align:left;font-weight:600;padding:4px 6px;border-bottom:1px solid #c9ced4}.rp-in td{padding:3px 6px;border-bottom:1px solid #e6e9ec;vertical-align:top}
.rp-in figure{margin:0 0 10px}.rp-in img{width:100%;height:auto;object-fit:cover;border-radius:4px;display:block}.rp-in figcaption{font-size:10px;color:#6b737c;margin-top:4px}
.rp-tit{padding-top:70px}.rp-tit h1{font-size:26px;margin:0 0 22px;font-weight:650}.rp-tit .rp-tim{margin:0 0 30px}.rp-tit .rp-tim img{display:block;max-width:100%;max-height:520px;margin:0 auto;object-fit:contain}.rp-tit dl{display:grid;grid-template-columns:140px 1fr;gap:8px 12px;font-size:13px}.rp-tit dt{color:#6b737c}.rp-tit dd{margin:0}`;

export function repView(el, R) {
  const st = {sel: null}; let tok = 0;
  const draw = () => { const Rp = rep(), I = Rp.items, G = [...new Set(CAT.map(c => c[2]))], types = [...new Set((R.sol || []).map(S => S.tm))].sort((a, b) => a.localeCompare(b, 'sk', {numeric: true}));
    const cfg = it => { const p = it.p || {}; if (it.k === 'el') return `<label>Prvok <select data-rpp="tm">${types.map(t => `<option${(p.tm || types[0]) === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
      if (it.k === 'obr') return `<button data-rpsn>Zachytiť aktuálny pohľad</button><label>Popis <input data-rpp="cap" value="${esc(p.cap || '')}"></label>`;
      if (it.k === 'vtr') return `<label>Smer <select data-rpp="d">${WDIRS.map(([, l], i) => `<option value="${i}"${(p.d != null ? +p.d : SPS.anaWd || 0) === i ? ' selected' : ''}>${l}</option>`).join('')}</select></label>`;
      if (it.k === 'txt') return `<label>Nadpis <input data-rpp="t" value="${esc(p.t || '')}"></label><textarea data-rpp="txt" rows="4">${esc(p.txt || '')}</textarea>`;
      return `<label>Nadpis <input data-rpp="t" value="${esc(p.t || '')}" placeholder="${esc(CN[it.k])}"></label>`; };
    const grpOf = k => (CAT.find(c => c[0] === k) || [, , 'Iné'])[2], dsc = k => (CAT.find(c => c[0] === k) || [, , , ''])[3], inRep = new Set(I.map(x => x.k));
    el.innerHTML = `<style>${REP_CSS}</style><div class="tl rp"><aside class="tl-l rp-l">
      <div class="rp-sh"><div><b>Obsah reportu</b><span>${I.length} ${I.length === 1 ? 'kapitola' : I.length < 5 ? 'kapitoly' : 'kapitol'} · <i class="rp-cnt2">…</i></span></div></div>
      <div class="rp-list">${I.length ? I.map((it, i) => { const is = issue(R, it); return `<div class="rp-it${st.sel === it.id ? ' on' : ''}" data-rpi="${it.id}"><span class="rp-n">${i + 1}</span><span class="rp-ic">${gIco(grpOf(it.k))}</span><span class="rp-tx"><b>${esc((it.p && it.p.t) || CN[it.k])}${it.k === 'el' ? ' · ' + esc((it.p && it.p.tm) || types[0] || '') : ''}</b><small>${is ? `<em class="rp-w">⚠ ${esc(is)}</em>` : esc(dsc(it.k))}</small></span><span class="rp-pgs" data-rpg="${it.id}"></span><span class="rp-a"><button data-rpu="${i}" title="vyššie"${i ? '' : ' disabled'}>↑</button><button data-rpd="${i}" title="nižšie"${i < I.length - 1 ? '' : ' disabled'}>↓</button><button data-rpx="${i}" title="odobrať">×</button></span></div>${st.sel === it.id ? `<div class="rp-cfg">${cfg(it)}</div>` : ''}`; }).join('') : '<p class="rp-e">Report je prázdny – pridaj kapitoly nižšie.</p>'}</div>
      <div class="rp-sh rp-sh2"><div><b>Pridať kapitolu</b><span>klik pridá na koniec · ✓ už je v reporte</span></div></div>
      ${G.map(g => `<div class="rp-gr"><h4>${gIco(g)}${esc(g)}</h4><div class="rp-tiles">${CAT.filter(c => c[2] === g).map(([k, n, , d]) => `<button class="rp-add${inRep.has(k) ? ' in' : ''}" data-rpadd="${k}" title="${esc(d)}"><b>${esc(n)}${inRep.has(k) ? ' <i>✓</i>' : ''}</b><small>${esc(d)}</small></button>`).join('')}</div></div>`).join('')}</aside>
      <section class="tl-r rp-r"><div class="rp-bar"><span>${esc(SPS.zk || '')} · statický výpočet · A4</span><span class="rp-cnt"></span><span class="rp-zm" title="priblíženie – Ctrl + koliesko myši"><button data-rpz="-">−</button><b data-rpz="0" title="klik = na šírku">${Math.round((st.z || 0.72) * 100)} %</b><button data-rpz="+">+</button></span><button class="rp-pr" data-rpprint>Tlačiť / PDF</button></div><div class="rp-pv"><div class="rp-meas rp-pg"><div class="rp-in"></div></div><div class="rp-pages" style="zoom:${st.z || 0.72}"></div></div></section></div>`;
    wire(); preview(); };
  const preview = () => { const my = ++tok; requestAnimationFrame(() => { if (my !== tok) return; const pv = el.querySelector('.rp-pages'), meas = el.querySelector('.rp-meas .rp-in'); if (!pv) return;
    let pages = []; st.rng = {}; try { pages = paginate(R, rep().items, meas, st.rng); } catch (e) { console.error(e); } meas.innerHTML = ''; const N = pages.length; st.html = pages.map((h, i) => pageWrap(h, i + 1, N, R)); pv.innerHTML = st.html.join('');
    const nS = N + (N === 1 ? ' strana' : N > 1 && N < 5 ? ' strany' : ' strán'), c = el.querySelector('.rp-cnt'), c2 = el.querySelector('.rp-cnt2'); if (c) c.textContent = nS; if (c2) c2.textContent = nS;
    el.querySelectorAll('[data-rpg]').forEach(x => { const r = st.rng[x.dataset.rpg]; x.textContent = r ? (r[0] === r[1] ? 's. ' + r[0] : 's. ' + r[0] + '–' + r[1]) : ''; });
    if (st.go) { const r = st.rng[st.go], pg = r && pv.children[r[0] - 1]; if (pg) pg.scrollIntoView({behavior: 'smooth', block: 'start'}); st.go = null; } }); };
  const wire = () => { const Rp = rep(), I = Rp.items, ch = () => { save(); draw(); };
    el.querySelectorAll('[data-rpi]').forEach(d => d.onclick = ev => { if (ev.target.closest('button')) return; st.sel = st.sel === d.dataset.rpi ? null : d.dataset.rpi; st.go = d.dataset.rpi; draw(); });      /* klik = nastavenia + náhľad skočí na kapitolu */
    el.querySelectorAll('[data-rpu]').forEach(b => b.onclick = () => { const i = +b.dataset.rpu; [I[i - 1], I[i]] = [I[i], I[i - 1]]; ch(); });
    el.querySelectorAll('[data-rpd]').forEach(b => b.onclick = () => { const i = +b.dataset.rpd; [I[i + 1], I[i]] = [I[i], I[i + 1]]; ch(); });
    el.querySelectorAll('[data-rpx]').forEach(b => b.onclick = () => { I.splice(+b.dataset.rpx, 1); ch(); });
    el.querySelectorAll('[data-rpadd]').forEach(b => b.onclick = () => { const it = {id: uid(), k: b.dataset.rpadd, p: {}}; if (it.k === 'obr') it.p.pose = poseNow(); if (it.k === 'el' && SPS.anaEd) it.p.tm = SPS.anaEd.tm; else if (it.k === 'el' && SPS.elSel && R.sol[SPS.elSel.k]) it.p.tm = R.sol[SPS.elSel.k].tm; I.push(it); st.sel = it.id; st.go = it.id; ch(); });
    const it = I.find(x => x.id === st.sel); if (it) { it.p = it.p || {};
      el.querySelectorAll('[data-rpp]').forEach(x => { x.onkeydown = e => e.stopPropagation(); x.onchange = () => { it.p[x.dataset.rpp] = x.dataset.rpp === 'd' ? +x.value : x.value; ch(); }; });
      const sn = el.querySelector('[data-rpsn]'); if (sn) sn.onclick = () => { it.p.pose = poseNow(); ch(); }; }
    /* priblíženie náhľadu (14. 12. používateľ: „nech si viem priblížiť kolečkom report“) – Ctrl + koliesko okolo kurzora, tlačidlá − / % / +; koliesko bez Ctrl posúva strany */
    { const pv = el.querySelector('.rp-pv'), pg = el.querySelector('.rp-pages'), lab = el.querySelector('.rp-zm b'), setZ = (z, cx, cy) => { const z0 = st.z || 0.72; z = Math.max(0.3, Math.min(2.5, z)); if (Math.abs(z - z0) < 1e-4) return; const r = pv.getBoundingClientRect(), ox = cx == null ? r.width / 2 : cx - r.left, oy = cy == null ? r.height / 2 : cy - r.top, k = z / z0;
        const sx = (pv.scrollLeft + ox) * k - ox, sy = (pv.scrollTop + oy) * k - oy; st.z = z; pg.style.zoom = z; pv.scrollLeft = sx; pv.scrollTop = sy; if (lab) lab.textContent = Math.round(z * 100) + ' %'; };
      if (pv && pg) { pv.addEventListener('wheel', ev => { if (!(ev.ctrlKey || ev.metaKey)) return; ev.preventDefault(); setZ((st.z || 0.72) * Math.exp(-ev.deltaY * 0.0015), ev.clientX, ev.clientY); }, {passive: false});
        el.querySelectorAll('[data-rpz]').forEach(b => b.onclick = () => { const d = b.dataset.rpz; if (d === '0') setZ((pv.clientWidth - 40) / 794); else setZ((st.z || 0.72) * (d === '+' ? 1.15 : 1 / 1.15)); }); } }
    el.querySelector('[data-rpprint]').onclick = () => { const w = window.open('', '_blank'); if (!w) { alert('Prehliadač zablokoval nové okno – povoľ vyskakovacie okná pre tlač.'); return; }
      w.document.write(`<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>${esc(SPS.zk || '')} – statický výpočet</title><style>${REP_CSS}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}html,body{margin:0;background:#fff}.rp-pg{break-after:page}.rp-pg:last-child{break-after:auto}@page{size:A4 portrait;margin:0}</style></head><body>${(st.html || []).join('')}<script>window.onload=()=>setTimeout(()=>print(),80)<\/script></body></html>`); w.document.close(); }; };
  draw(); }
