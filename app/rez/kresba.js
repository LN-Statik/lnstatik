// Kresba rezu: steny, drevo, strešná rovina, úchopy, výšky od vrchu steny a reťaze kót. Len z tvaru väzby a pohľadu – nič nemení.
// Vlastník: tento súbor; zvonka mm(číslo), cisloTextom(nástroj, text), kresliRez(x, V, D, {vyber, oznacene (Set vybratých kusov aj s náprotivkami za osou), os (s osi súmernosti alebo null), miesta (rovnomerné miesta [[s, z]…] alebo null), filter (len tento druh sa dá vybrať, ostatné sú stlmené), model}) → [svg prvky], znackaRezu(druh, [x, y]) → svg, siet(V, s, z) → svg, kota(V, a, b, y, min?, data? (číslo sa dá kliknúť a prepísať – kotaPis.js)) a kotaZ(V, a, b, x, min?, vpravo?) → svg (vodorovná a zvislá kóta; y, x = miesto na obrazovke, vpravo = číslo vpravo od čiary), text(t, vlastnosti), mm(v), KOTY.
//   V = pohľad: X a Y prevedú mm na obrazovku, k = px na mm, w × h = veľkosť plochy
import {s} from '../spolocne/ui.js';
import {osiDreva} from './osi.js';
import {predpona, POLOVICNE} from '../model/druhy.js';
import {prienikyVnutri} from '../model/kolizie.js';
import {uhlopriecky} from '../model/prierez.js';
import {bodyKot, uchopKoty, uchopSklonu} from './kotaPis.js';
import {znackyUkosov, KROK} from '../model/znackyUkosov.js';

export const KOTY = {hore: 450, dole: 550, celkova: 900};      // vzdialenosť kót od väzby (mm)
const KRIZ_OD = 5;      // px: menší prierez dreva je bez uhlopriečok
export const mm = v => (Math.round(v) || 0).toLocaleString('sk-SK'), cisloTextom = (nastroj, t) => nastroj && nastroj.cislo ? nastroj.cislo(t) : t + ' mm';      // cisloTextom = napísané číslo pri kurzore (nástroj môže mať vlastný význam)
export const text = (t, a) => { const e = s('text', a); e.textContent = t; return e; };

// značka prichytenia pri kurzore – tie isté tvary ako na ploche (zakazka/materialy.js, ZNACKY)
export function znackaRezu(druh, [x, y]) {
  const r = 5, kruzok = (y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, d = {koncove: `M${x - r} ${y - r}h${2 * r}v${2 * r}h${-2 * r}z`, stredy: `M${x} ${y - r}l${r} ${r * 1.8}h${-2 * r}z`, kolmo: `M${x - r} ${y + r}h${2 * r}M${x} ${y + r}v${-2 * r}`,
    priesecnik: `M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}`,
    hrany: `M${x - r} ${y - r}h${2 * r}l${-2 * r} ${2 * r}h${2 * r}z`, vodiace: `M${x - 3.5} ${y}h7M${x} ${y - 3.5}v7`,
    stred: kruzok(y, r), kvadrant: `M${x} ${y - r}l${r} ${r}l${-r} ${r}l${-r} ${-r}z`, dotycnica: kruzok(y + 1, 4) + `M${x - r} ${y - 3}h${2 * r}`,
    predlzenie: `M${x - r} ${y + 2}l3 -1.2M${x - 1.7} ${y + 0.7}l3 -1.2M${x + 1.7} ${y - 0.7}l3 -1.2`, rovnobezne: `M${x - r} ${y + 3}l6 -8M${x - 1} ${y + r}l6 -8`}[druh];
  return d ? s('path', {d, class: 'rz-znacka'}) : null;
}

// sieť 1 m ako na ploche (od bodu s, z); pri oddialení sa hustá sieť nekreslí
export function siet(V, s0, z0) { const G = 1000 * V.k; if (G < 8) return null; let d = ''; for (let a = (V.X(s0) % G + G) % G; a < V.w; a += G) d += `M${a.toFixed(1)} 0V${V.h}`; for (let b = (V.Y(z0) % G + G) % G; b < V.h; b += G) d += `M0 ${b.toFixed(1)}H${V.w}`; return s('path', {d, class: 'rz-siet'}); }
// kóta s číslom, ak sa naň zmestí (min px)
export const kota = (V, a, b, y, min = 34, data = null) => s('g', {class: 'rz-kota' + (data ? ' pis' : '')}, s('path', {d: `M${V.X(a)} ${y}H${V.X(b)}M${V.X(a) - 3} ${y + 3}l6 -6M${V.X(b) - 3} ${y + 3}l6 -6M${V.X(a)} ${y - 5}v10M${V.X(b)} ${y - 5}v10`}), Math.abs(b - a) * V.k > min ? text(mm(Math.abs(b - a)), {x: (V.X(a) + V.X(b)) / 2, y: y - 6, ...data}) : null);
export const kotaZ = (V, a, b, x, min = 34, vpravo = false) => { const xt = x + (vpravo ? 15 : -6), yt = (V.Y(a) + V.Y(b)) / 2; return s('g', {class: 'rz-kota'}, s('path', {d: `M${x} ${V.Y(a)}V${V.Y(b)}M${x - 3} ${V.Y(a) + 3}l6 -6M${x - 3} ${V.Y(b) + 3}l6 -6M${x - 5} ${V.Y(a)}h10M${x - 5} ${V.Y(b)}h10`}), Math.abs(b - a) * V.k > min ? text(mm(Math.abs(b - a)), {x: xt, y: yt, transform: `rotate(-90 ${xt} ${yt})`}) : null); };

export function kresliRez(x, V, D, {vyber, oznacene, filter, os, miesta, model: m}) {
  const t = x.tvar, {X, Y, k} = V, [S0, S1] = t.S, bod = q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1), vrch = t.vrch || Math.max(...t.H.map(p => p[1])), pd = m.podlazia.find(p => p.id === x.p.pd) || m.podlazia[0], out = [];
  const sp = t.uloz === 'sp' && t.opory.some(o => o.z > o.zs), steny = t.opory.filter(o => !o.nosnik), zS = sp ? t.z0 : steny.length ? Math.max(...steny.map(o => o.zs)) : pd.z + pd.h; out.push(siet(V, S0, zS));
  // prerezané drevo má uhlopriečky; drobný prierez nie – splynul by
  const kriz = (B, trieda = '') => { const o = [0, 1].map(i => { const H = B.map(q => q[i]); return (Math.max(...H) - Math.min(...H)) * k; }); return Math.min(...o) < KRIZ_OD ? null : s('path', {d: uhlopriecky(B).map(U => `M${U.map(bod).join('L')}`).join(''), class: 'rz-kriz' + trieda}); }, obd = (s0, s1, z0, z1) => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], plocha = (B, a) => s('polygon', {points: B.map(bod).join(' '), ...a});
  const mimo = k => filter && filter !== k ? ' mimo' : '', zle = new Set(prienikyVnutri(x).flatMap(p => [p[2], p[3]]));
  for (const o of t.stenyPod) if (o.nosnik) { const B = obd(o.s0, o.s1, o.zd, o.z); out.push(plocha(B, {class: 'rz-ine ' + o.mat}), o.mat === 'drevo' && o.napriec && kriz(B)); }
  for (const o of t.stenyPod) { if (o.nosnik) continue; const zd = pd.z, od = X(o.w0 == null ? o.s0 : o.w0), po = X(o.w1 == null ? o.s1 : o.w1); if (o.zs > zd) out.push(s('rect', {x: od, y: Y(o.zs), width: Math.max(1, po - od), height: (o.zs - zd) * k, class: 'rz-stena'})); if (o.z > o.zs) out.push(plocha(obd(o.s0, o.s1, o.zs, o.z), {class: 'rz-pom' + (vyber.druh === 'pom' && (!vyber.opora || vyber.opora === o.id) ? ' on' : '') + mimo('pom'), 'data-druh': 'pom', 'data-opora': o.id}), o.napriec && kriz(obd(o.s0, o.s1, o.zs, o.z), ' pom' + mimo('pom'))); }
  // čo ide rovinou väzby ešte (model/prierez.js): krokva a pás nad väzníkom, nosný väzník, výmena, stĺp, komín, okno… Zvyšok šikmého kusa pod rezom a čo sa neprerezáva, je za väzbou; prerezané je navrchu; čo sa jej len dotýka z boku (výmena na celej krokve), je obrysom
  const ine = (co, trieda) => { for (const q of x.ine || []) if (co(q)) out.push(plocha(q.B, {class: 'rz-ine ' + q.mat + trieda + mimo('ine')}), q.kriz && kriz(q.B, mimo('ine'))); }; for (const q of x.ine || []) if (q.pod) out.push(plocha(q.pod, {class: 'rz-ine podrezom' + mimo('ine')})); ine(q => !q.rez, ' vzadu');
  for (const v of t.vaznice || []) out.push(plocha(obd(v.s0, v.s1, v.z0, v.z), {class: 'rz-prut rz-prerez rz-vyber' + (vyber.druh === 'vaz' && (!vyber.opora || vyber.opora === v.x.p.id) ? ' on' : '') + mimo('vaz'), 'data-druh': 'vaz', 'data-vaznica': v.x.p.id}), kriz(obd(v.s0, v.s1, v.z0, v.z), mimo('vaz')));
  x.dreva.map((q, i) => [q, i]).sort(([a], [b]) => Math.abs(a.k0 + a.k1) - Math.abs(b.k0 + b.k1))      // klieštiny a hambálok z bokov (pred krokvou) navrchu
    .forEach(([q, i]) => out.push(s('polygon', {points: q.B.map(bod).join(' '), class: 'rz-prut rz-vyber' + (Math.abs(q.k0 + q.k1) > 1 ? ' rz-vpredu' : '') + (oznacene.has(q) ? ' on' : '') + (zle.has(i) ? ' zly' : '') + mimo(D.druhDreva(q)), 'data-druh': D.druhDreva(q), 'data-prut': q.i, 'data-usek': q.kus})));
  // úkosy koncov (model/znackyUkosov.js); pri oddialení len hrana kratšieho boku
  for (const q of x.dreva.flatMap(d => znackyUkosov(d))) out.push(s('path', {d: [q.hrana, ...(KROK * k >= 3 ? q.ciarky : [])].filter(Boolean).map(([A, B]) => `M${bod(A)}L${bod(B)}`).join(''), class: 'rz-ukos'}));
  ine(q => q.rez && !q.vedla, ''); ine(q => q.vedla, ' vedla');
  // delenie pásov na kusy (styčníkový plech)
  for (const q of x.delenie || []) for (const {A, B} of q.spoje) out.push(s('path', {d: `M${bod(A)}L${bod(B)}`, class: 'rz-spoj'}));
  // osi reziva – len jemne (22. 12. používateľ: „extrémne jemne v reze pridaj aj osi“)
  for (const O of osiDreva(x)) out.push(s('path', {d: `M${bod(O[0])}L${bod(O[1])}`, class: 'rz-osa'}));
  if (x.p.typ !== 'vaznica') out.push(s('polyline', {points: (t.R || t.H).map(bod).join(' '), class: 'rz-strecha'}));
  // os súmernosti: bodkočiarka so vzorom v mm (pri približovaní nebehá), oddialená plná a slabšia
  if (os != null) { const y0 = vrch + 900, y1 = D.spodok(x) - 1100, plna = 600 * k < 12; out.push(s('path', {d: `M${X(os)} ${Y(y0)}V${Y(y1)}`, class: 'rz-sumernost' + (plna ? ' plna' : ''), 'stroke-dasharray': plna ? null : [360, 100, 40, 100].map(v => v * k).join(' ')})); }
  if (miesta && miesta.length) { const d = miesta.map(q => `M${X(q[0])} ${Y(q[1]) - 8}v16M${X(q[0]) - 5} ${Y(q[1])}h10`).join(''); out.push(s('path', {d, class: 'rz-miesto pod'}), s('path', {d, class: 'rz-miesto'})); }      // tmavý podklad: vidno ich na dreve aj mimo neho
  // výšky od vrchu steny, pri SP od vrchu pomúrnice (22. 12. používateľ: „od vrchu steny… 0,000 niekedy ani nemám zadaná“)
  const uroven = (z, nazov, xx, von, hlavna) => { const y = Y(z), x0 = von > 0 ? xx : xx - 62, zn = z - zS; return s('g', {class: 'rz-uroven' + (hlavna ? ' hlavna' : '')}, s('path', {d: `M${x0} ${y}h62`}), s('path', {d: `M${x0 + 9} ${y}l-5 -7h10z`, class: 'trojuh'}),
    text((zn > 0.5 ? '+' : zn < -0.5 ? '−' : '±') + mm(Math.abs(zn)), {x: x0 + 18, y: y - 5}), text(nazov, {x: x0 + 18, y: y + 13, class: 'nazov'})); };
  out.push(uroven(zS, sp ? 'pomúrnica' : 'vrch steny', X(S0 - 300), -1, false)); if (x.p.typ !== 'vaznica') { const R = t.R || t.H; out.push(uroven(R[R.length - 1][1], POLOVICNE.has(predpona(x.typ.id)) ? 'horný koniec' : 'odkvap', X(R[R.length - 1][0] + 150), 1, true)); const H = [...t.H, ...((t.ciapka && t.ciapka.H) || [])].filter(q => vrch - q[1] < 1).pop(); if (H && H !== t.H[t.H.length - 1]) out.push(uroven(vrch, 'najvyššie', X(H[0] + 300), 1, false)); }
  const kde = o => sp ? o.z : o.zs; if (t.schod && t.schod.length) for (const o of t.opory) if (Math.abs(kde(o) - zS) > 0.5) out.push(s('g', {class: 'rz-kota'}, text((kde(o) > zS ? '+' : '−') + mm(Math.abs(kde(o) - zS)), {x: X((o.w0 + o.w1) / 2), y: Y(o.zs) + 18})));      // steny rôznej výšky: rozdiel priamo na stene
  // kóty: uzly horného pásu nad strechou, dolné (alebo väznice) pod väzbou, pod nimi celková dĺžka; miesto majú pevné v modeli (mm) – pri približovaní sa voči kresbe nehýbu (22. 12. používateľ)
  const K = bodyKot(x, D, vyber), retaz = (rad, y) => K[rad].map((v, i, A) => i ? kota(V, A[i - 1], v, y, 34, uchopKoty(x, D, vyber, rad, i) && {'data-kota': rad, 'data-i': i}) : null), dole = D.spodok(x);
  out.push(...retaz('hore', Y(vrch + KOTY.hore)), ...retaz('dole', Y(dole - KOTY.dole)), kota(V, S0, S1, Y(dole - KOTY.celkova)));
  // úchopy: modré = obrys väzníka, a väznice, červené = uzly a konce prútov; stred úseku a celého prúta menší
  if (!filter || vyber.druh) for (const q of D.uchopy(x, vyber)) out.push(s('circle', {cx: X(q.s), cy: Y(q.z), r: q.stred || q.cely ? 2.4 : 3.2, class: 'rz-uzol ' + (q.pas || q.vaznica ? 'obrys' : 'spolocny') + (q.stred || q.cely ? ' stred' : '') + (vyber.uchop === q.kluc ? ' on' : ''), 'data-uzol': q.kluc}));
  // sklon každého kusa vybratého pásu, z vonkajšej strany; pri vlastnom zlome sa dá prepísať
  const P = {hp: t.H, dp: t.G}[vyber.druh]; if (P && vyber.prut == null && !vyber.viac) for (let i = 1; i < P.length; i++) { const [A, B] = [P[i - 1], P[i]], e = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(...e), zn = vyber.druh === 'hp' ? 1 : -1; if (L * k < 90 || !x.dreva.some(d => d.meno === vyber.druh && d.kus === i - 1)) continue; const n = [-e[1] / L * zn, e[0] / L * zn], pis = uchopSklonu(x, D, vyber, i - 1); out.push(text((Math.round(Math.atan2(Math.abs(e[1]), Math.abs(e[0])) * 1800 / Math.PI) / 10).toLocaleString('sk-SK', {minimumFractionDigits: 1}) + '°', {x: X((A[0] + B[0]) / 2) + n[0] * 20, y: Y((A[1] + B[1]) / 2) - n[1] * 20 + 4, class: 'rz-sklon' + (pis ? ' pis' : ''), ...(pis ? {'data-sklon': i - 1} : {})})); }
  // šípky na koncoch vybratého prúta (22. 12. používateľ): v osi = ide celý (plná) alebo sa zareže (dutá); po bokoch = tá hrana ide uzlom (svieti), inak ide uzlom os; klin pri boku = zárez vodorovného pásu (plný = je, dutý = vypnutý)
  const vp = vyber.prut != null && x.dreva.find(q => q.i === vyber.prut && q.uz && q.styk), pv = vp && (x.typ.pruty || [])[vp.i], w = vp ? (pv ? pv.v : x.typ.di) * k / 2 : 0;
  if (vp) for (const [j, kon] of [[0, 'a'], [1, 'b']]) { const S = vp.styk[kon]; if (!S) continue; const [A, B] = j ? [vp.os[1], vp.os[0]] : vp.os, ax = X(A[0]), ay = Y(A[1]), L = Math.hypot(X(B[0]) - ax, Y(B[1]) - ay) || 1, u = [(X(B[0]) - ax) / L, (Y(B[1]) - ay) / L], n = u[1] > 0 ? [-u[1], u[0]] : [u[1], -u[0]];      // n = doľava
    if (L < 140) continue;      // krátky prút: až po priblížení (v paneli je to stále)
    const P = (d, e) => [ax + u[0] * d + n[0] * e, ay + u[1] * d + n[1] * e], sipka = (co, trieda, navod, body, [cx, cy], r) => out.push(s('g', {class: 'rz-sipka ' + trieda, 'data-koniec': kon, 'data-co': co, title: navod}, s('path', {d: 'M' + body.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z', class: 'rz-sipka-t'}), s('circle', {cx, cy, r, class: 'rz-sipka-d'})));
    if (S.pocet > 1) sipka('os', S.plny ? 'plna' : 'duta', S.plny ? 'ide celý – klik = zarezať po susedovi' : 'zarezaný po susedovi – klik = ísť celý', [P(20, 0), P(35, 4.5), P(31, 0), P(35, -4.5)], P(29, 0), 10);
    if (S.zarez) { const e = -S.zarez.zn * (w + 2), m = -S.zarez.zn; sipka('z', S.zarez.je ? 'plna' : 'duta', S.zarez.je ? 'zárez v páse – diagonála dosadne na šikmý pás; klik = bez zárezu' : 'bez zárezu – klik = zarezať pás, aby diagonála dosadla celou plochou na šikmý', [P(1, e), P(1, e + m * 11), P(15, e)], P(6, e + m * 4), 9); }
    for (const [co, zn, nazov] of [['l', 1, 'ľavá hrana'], ['p', -1, 'pravá hrana']]) { const e = zn * (w + 3), on = S.poloha === co; sipka(co, on ? 'bok on' : 'bok', (on ? nazov + ' ide uzlom – klik = os' : nazov + ' – klik = na uzol'), [P(50, e + zn * 6), P(46.5, e), P(53.5, e)], P(50, e + zn * 2), 8); } }
  return out.filter(Boolean);
}
