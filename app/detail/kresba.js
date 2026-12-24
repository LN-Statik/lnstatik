// Kresba detailu rohu a styku: pôdorys oboch stien s doskami na lícach, kusy s číslami, kóty a bodky na ťahanie. Len z údajov detailu a pohľadu – nič nemení.
// Vlastník: tento súbor; zvonka rozsah(druh, [T1, T2]) → [x0, y0, x1, y1] (čo má byť vidno), kresliDetail({druh, K, T, V, vyber, tah, miera}) → [svg…], uchopy(P, K, vyber) → [{co: 'stred' | 'l' | 'p', i, st, x, y, tichy}…].
//   V = pohľad: X a Y prevedú mm na obrazovku, k = px na mm, w × h = veľkosť plochy; miera = {N (miesto), X (hrana kusa), st} (od čoho sa vybratý kus meria), tah = práve sa ťahá
import {s} from '../spolocne/ui.js';
import {siet, kota, kotaZ, text} from '../rez/kresba.js';
import {podorysDetailu, doskyDetailu, dutiny} from '../model/podorysDetailu.js';
import {cislo} from '../model/upravyDetailu.js';

const DOSKA = 15, ZA = 420, RAD = 34, RAD2 = 62;      // mm: hrúbka dosky v nákrese, koľko steny vidno za detailom; px: reťaz kót od steny, miera vybratého kusa
export const rozsah = (druh, [A, B]) => druh === 'roh' ? [0, 0, B.h + ZA, A.h + ZA] : [-B.h / 2 - ZA, 0, B.h / 2 + ZA, A.h + ZA];

export function kresliDetail({druh, K, T, V, vyber, tah, miera}) {
  const {X, Y} = V, [A, B] = T, P = podorysDetailu(druh, K, T), [x0, , x1, y1] = rozsah(druh, T), l = P.os, p = P.os + B.h, out = [siet(V, 0, 0)];
  const obd = (a, b, c, d, o) => s('rect', {x: X(a), y: Y(d), width: Math.max(0, (c - a) * V.k), height: Math.max(0, (d - b) * V.k), ...o}), ciara = (B, trieda) => s('path', {d: B.map(([a, b, c, d]) => `M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}`).join(''), class: trieda});
  // steny: výplň a líca (za detailom pokračujú, preto tam líce nemajú), dosky po oboch stranách
  out.push(obd(x0, 0, x1, A.h, {class: 'dt-stena'}), obd(l, A.h, p, y1, {class: 'dt-stena'}), ciara([[x0, 0, x1, 0], ...(druh === 'roh' ? [[0, 0, 0, y1], [p, A.h, x1, A.h]] : [[x0, A.h, l, A.h], [p, A.h, x1, A.h], [l, A.h, l, y1]]), [p, A.h, p, y1]], 'dt-lice'));
  const D = druh === 'roh' ? [[-DOSKA, -DOSKA, x1, 0], [-DOSKA, 0, 0, y1], [p, A.h, x1, A.h + DOSKA], [p, A.h + DOSKA, p + DOSKA, y1]] : [[x0, -DOSKA, x1, 0], [x0, A.h, l, A.h + DOSKA], [p, A.h, x1, A.h + DOSKA], [l - DOSKA, A.h + DOSKA, l, y1], [p, A.h + DOSKA, p + DOSKA, y1]]; out.push(...D.map(q => obd(...q, {class: 'dt-doska'})));
  out.push(...dutiny(druh, K, T).map(q => obd(q.x0, q.y0, q.x1, q.y1, {class: 'dt-dutina'})));
  // ležaté rozpery idú po najbližší stĺpik, odrezky sú len v časti výšky – obe slabšie
  const stlpiky = P.kusy.filter(q => q.co === 'stlpik'); for (const q of P.kusy.slice().sort((a, b) => (a.co === 'rozpery' ? 0 : 1) - (b.co === 'rozpery' ? 0 : 1))) { const po = q.co === 'rozpery' ? Math.min(...stlpiky.filter(r => r.st === q.st && r.od >= q.od + q.w - 1).map(r => r.st === 1 ? r.x0 : r.y0), q.st === 1 ? x1 : y1) : null;
    out.push(obd(q.x0, q.y0, q.st === 1 && po != null ? po : q.x1, q.st === 2 && po != null ? po : q.y1, {class: 'rz-prut rz-vyber dt-' + q.co + (vyber === q.i ? ' on' : ''), 'data-kus': q.i})); }
  for (const i of new Set(P.kusy.map(q => q.i))) { const Q = P.kusy.filter(q => q.i === i), q = Q[Math.floor((Q.length - 1) / 2)]; const vysky = (q.y1 - q.y0) * V.k > 40; if (Math.min(q.x1 - q.x0, q.y1 - q.y0) * V.k > 12) out.push(text(String(cislo(K, i)), {x: X((q.x0 + q.x1) / 2) - (vysky ? 0 : 14), y: Y((q.y0 + q.y1) / 2) - (vysky ? 14 : 0), class: 'rz-cislo'})); }      // číslo nad bodkou, v nízkom kuse vedľa nej
  // koľko dreva majú dosky pod okrajom
  for (const d of doskyDetailu(druh, K, T)) { if (d.mm === 'rozpery') continue; const L = Math.max(d.mm, 0) * V.k, zn = d.zn, [x, y] = [X(d.x), Y(d.y)]; out.push(L > 1 ? s('path', {d: d.vodorovne ? `M${x} ${y}h${zn * L}` : `M${x} ${y}v${-zn * L}`, class: 'dt-uloz' + (d.ok ? '' : ' zle')}) : s('circle', {cx: x, cy: y, r: 4, class: 'dt-uloz zle'})); }
  // kóty: hrany kusov prechádzajúcej steny dole, dosadajúcej vľavo; vybratý kus má aj mieru, od ktorej sa meria
  const hrany = (st, k0) => [...new Set([k0, ...stlpiky.filter(q => q.st === st).flatMap(q => st === 1 ? [q.x0, q.x1] : [q.y0, q.y1])].map(v => Math.round(v * 10) / 10))].sort((a, b) => a - b), H = hrany(1, druh === 'roh' ? 0 : l), Z = hrany(2, A.h), yk = Y(-DOSKA) + RAD, xk = X((druh === 'roh' ? 0 : l) - DOSKA) - RAD;
  for (let i = 1; i < H.length; i++) out.push(kota(V, H[i - 1], H[i], yk, 18)); for (let i = 1; i < Z.length; i++) out.push(kotaZ(V, Z[i - 1], Z[i], xk, 18)); out.push(kotaZ(V, 0, A.h, X(x1) + 20, 18), kota(V, l, p, Y(y1) - 14, 18));
  if (miera && Math.abs(miera.X - miera.N.s) > 0.5) { const [a, b] = [miera.N.s, miera.X].sort((c, d) => c - d), e = miera.st === 1 ? kota(V, a, b, Y(-DOSKA) + RAD2, 0, {'data-miera': ''}) : kotaZ(V, A.h + a, A.h + b, X((druh === 'roh' ? 0 : l) - DOSKA) - RAD2, 0); e.classList.add('dt-miera'); if (miera.st === 2) { e.classList.add('pis'); e.querySelector('text').dataset.miera = ''; } out.push(e); }
  // bodky: stred kusa ho posúva, kraje menia šírku
  if (!tah) for (const u of uchopy(P, K, vyber)) out.push(s('circle', {cx: X(u.x), cy: Y(u.y), r: u.tichy ? 2 : 3.4, class: 'rz-uzol ' + (u.tichy ? 'tichy' : 'obrys'), 'data-uchop': u.co + ':' + u.i}));
  return out.filter(Boolean);
}
// kde sa kus dá chytiť: každý v strede, vybratý aj za kraje
export function uchopy(P, K, vyber) {
  return K.flatMap(k => { const Q = P.kusy.filter(q => q.i === k.i); if (!Q.length) return []; const x0 = Math.min(...Q.map(q => q.x0)), x1 = Math.max(...Q.map(q => q.x1)), y0 = Math.min(...Q.map(q => q.y0)), y1 = Math.max(...Q.map(q => q.y1)), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, u = (co, x, y, tichy = false) => ({co, i: k.i, st: k.st, x, y, tichy});
    return vyber !== k.i ? [u('stred', mx, my, true)] : [u('stred', mx, my), ...(k.co === 'rozpery' ? [] : k.st === 1 ? [u('l', x0, my), u('p', x1, my)] : [u('l', mx, y0), u('p', mx, y1)])]; });
}
