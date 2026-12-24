// Kresba orámovania okna a dverí: pohľad na kus steny zvonka – otvor, kusy orámovania s číslami, okolo nich stmavený zvyšok steny (raster, prahy, krátke stĺpiky), kóty a bodky na ťahanie. Rám skladá tá istá funkcia ako stenu, preto je na nákrese presne to, čo sa postaví.
// Vlastník: tento súbor; zvonka ukazka(K, U) → {M (rozmery – detailOtvoru.js), L (dĺžka steny), Z (zostavOtvor), kusy (rám steny)}, rozsahOtvoru(U) → [x0, z0, x1, z1], kresliOtvor({K, U, V, v, tah, miera}) → [svg…], uchopyOtvoru(K, U, v) → [{co: 'stred' | hrana, i, S, x, y, tichy}…].
//   U = na čom sa ukazuje: {t (typ steny), o: {d, w, h, p, pr?}, v (výška steny)}; V = pohľad (detail.js); v = {i, S} vybratý kus na strane S; miera = {os: 'po' | 'vyska', N, X, S} (od čoho sa vybratý kus meria)
import {s} from '../spolocne/ui.js';
import {siet, kota, kotaZ, text} from '../rez/kresba.js';
import {ramSteny} from '../model/ram.js';
import {zostavOtvor, polohaKusa, lezi} from '../model/detailOtvoru.js';
import {rozmeryOtvoru} from '../model/ramOtvoru.js';
import {vyskaPrahu, vyskaVrchu} from '../model/typSteny.js';
import {cislo} from '../model/upravyOtvoru.js';

const VEDLA = 900, RAD = 34, RAD2 = 62;      // mm: koľko steny je popri otvore; px: reťaz kót od steny, miera vybratého kusa
const mm = v => Math.round(v).toLocaleString('sk-SK'), rozmery = ({t, o, v}) => ({...rozmeryOtvoru(t, {...o, s: VEDLA}), zp: vyskaPrahu(t), zv: v - vyskaVrchu(t)});
export function ukazka(K, U) { const {t, o, v} = U, L = o.w + 2 * VEDLA, M = rozmery(U); return {M, L, Z: zostavOtvor(K, M), kusy: ramSteny({typ: t, L0: 0, L1: L, v, otvory: [{...o, id: 'o1', s: VEDLA, K}]}).kusy}; }
export const rozsahOtvoru = ({o, v}) => [0, 0, 2 * VEDLA + o.w, v];

export function kresliOtvor({K, U, V, v, tah, miera}) {
  const {X, Y, k} = V, {M, Z, kusy} = ukazka(K, U), {o, v: v1} = U, out = [siet(V, 0, 0)];
  const detail = new Map([...Z.zvisle, ...Z.lezate].map(q => ['o1:' + q.k, q])), kusDetailu = q => detail.get(q.k.replace(/(:h\d*)+$/, '')), body = B => B.map(([a, b]) => X(a) + ',' + Y(b)).join(' ');
  out.push(s('rect', {x: X(M.x0), y: Y(M.hore), width: (M.x1 - M.x0) * k, height: (M.hore - M.dole) * k, class: 'rz-otvor ' + o.d}), text(o.d === 'okno' ? 'Okno' : 'Dvere', {x: X((M.x0 + M.x1) / 2), y: Y((M.hore + M.dole) / 2) - 8, class: 'rz-otvor-n'}), text(mm(o.w) + ' × ' + mm(o.h), {x: X((M.x0 + M.x1) / 2), y: Y((M.hore + M.dole) / 2) + 8, class: 'rz-otvor-n'}));
  for (const q of kusy.filter(q => !kusDetailu(q))) out.push(s('polygon', {points: body(q.B), class: 'rz-prut dt-okolie'}));
  // pri dotyku zvislých a vodorovných kusov je navrchu užší z nich
  for (const q of kusy.filter(kusDetailu).sort((a, b) => (a.sirka ? 1 : 0) - (b.sirka ? 1 : 0))) { const d = kusDetailu(q); out.push(s('polygon', {points: body(q.B), class: 'rz-prut rz-vyber' + (v && v.i === d.i ? ' on' : ''), 'data-kus': d.i, 'data-strana': d.S || ''})); }
  for (const u of cisla(K, M, Z)) if (Math.min(u.w, u.h) * k > 12) out.push(text(String(cislo(K, u.i)), {x: X(u.x), y: Y(u.y) - (u.h * k > 40 ? 14 : 0), class: 'rz-cislo', ...(u.h * k > 40 ? {} : {dx: 14})}));
  // kóty: hrany stĺpikov dole, výšky vodorovných kusov a otvoru vľavo; vybratý kus má aj mieru, od ktorej sa meria
  const rad = L => [...new Set(L.map(x => Math.round(x * 10) / 10))].sort((a, b) => a - b), H = rad([M.x0, M.x1, ...Z.zvisle.filter(q => !q.vnutri).flatMap(q => [q.s0, q.s1])]), W = rad([0, M.zp, M.dole, M.hore, M.zv, v1, ...Z.lezate.flatMap(q => [q.z0, q.z1])]), y = Y(0) + RAD, x = X(0) - RAD;
  for (let i = 1; i < H.length; i++) out.push(kota(V, H[i - 1], H[i], y, 18)); for (let i = 1; i < W.length; i++) out.push(kotaZ(V, W[i - 1], W[i], x, 18));
  if (miera && Math.abs(miera.X - miera.N.s) > 0.5) { const [a, b] = [miera.N.s, miera.X].sort((c, d) => c - d), kam = u => miera.S === 'l' ? M.x0 - u : M.x1 + u, e = miera.os === 'po' ? kota(V, ...[kam(a), kam(b)].sort((c, d) => c - d), Y(0) + RAD2, 0, {'data-miera': ''}) : kotaZ(V, a, b, x - (RAD2 - RAD), 0); e.classList.add('dt-miera'); if (miera.os !== 'po') { e.classList.add('pis'); e.querySelector('text').dataset.miera = ''; } out.push(e); }
  if (!tah) for (const u of uchopyOtvoru(K, U, v)) out.push(s('circle', {cx: X(u.x), cy: Y(u.y), r: u.tichy ? 2 : 3.4, class: 'rz-uzol ' + (u.tichy ? 'tichy' : 'obrys'), 'data-uchop': u.co + ':' + u.i + u.S}));
  return out.filter(Boolean);
}
// číslo je na každom kuse raz na každej strane otvoru
const cisla = (K, M, Z) => K.flatMap(k => ['l', 'p'].flatMap(S => { const Q = lezi(k) ? S === 'l' ? Z.lezate.filter(q => q.i === k.i) : [] : Z.zvisle.filter(q => q.i === k.i && q.S === S); if (!Q.length) return []; const s0 = Math.min(...Q.map(q => q.s0)), s1 = Math.max(...Q.map(q => q.s1)), z0 = Math.min(...Q.map(q => q.z0)), z1 = Math.max(...Q.map(q => q.z1)); return [{i: k.i, S, x: (s0 + s1) / 2, y: (z0 + z1) / 2, w: s1 - s0, h: z1 - z0}]; }));
// kde sa kus dá chytiť: každý v strede, vybratý aj za hrany – stĺpik na strane, kde je vybratý, vodorovný za oba konce
export function uchopyOtvoru(K, U, v) {
  const {M, Z} = ukazka(K, U), kde = (S, u) => S === 'l' ? M.x0 - u : M.x1 + u; return cisla(K, M, Z).flatMap(c => { const k = K.find(q => q.i === c.i), u = (co, x, y, S = c.S, tichy = false) => ({co, i: c.i, S, x, y, tichy}); if (!v || v.i !== c.i || !lezi(k) && (v.S || c.S) !== c.S) return [u('stred', c.x, c.y, c.S, true)];
    const P = polohaKusa(K, M, c.i); return lezi(k) ? [u('stred', c.x, c.y), u('dolu', c.x, c.y - c.h / 2), u('hore', c.x, c.y + c.h / 2), u('kon', kde('l', P.l[1]), c.y, 'l'), u('kon', kde('p', P.p[1]), c.y, 'p')] : [u('stred', c.x, c.y), u('od', kde(c.S, P[c.S][0]), c.y), u('po', kde(c.S, P[c.S][1]), c.y), u('dolu', c.x, c.y - c.h / 2), u('hore', c.x, c.y + c.h / 2)]; });
}
