// Podklady spodných líšt podľa ukážky „Dva kruhy“ (26. 12. 13:00 „Alternatíva 2“): tmavý pod 2D kreslením a pohľadmi („dole to 2D kreslenie musí byť tmavšie“), nad ním sklený pod prvkom a jeho nastavením („ako keby trošku priehľadné“). Sú oddelené medzerou a zaobľujú sa okolo kruhu vľavo aj okolo kruhu s obrázkom v strede. Stĺpec prvkov nad kruhom a lišta s nastavením sú jedna sklená plocha (13:05 „ale z 1 chcem toto prelínanie sa“); bez lišty má stĺpec vlastnú.
//   Podklad sa riadi tým, čo na ňom leží: keď sa lišta pohne alebo zmizne, spraví to isté. Bez obrázka je lišta v jednom kuse; v menšom okne stojí kruh s obrázkom na jej pravom konci; bez kruhu (report) alebo kde ku kruhu nesiaha (tablet nastojato), má rovný koniec.
// Vlastník: tento súbor (kde), tvar počíta tvary.js, farby sú v spolocne/vzhlad.css. Zvonka podklad({kruh, spodna, pohlady, listy, panel (ľavý), stlpec (prvkov)}) → {prvky: [podklad…], zmer() (lišta sa zmenila), zrus()}.
import {h, s} from '../spolocne/ui.js';
import {lista, dosiahne} from './tvary.js';

const OD_KRUHU = 10, OD_OBRAZKA = 9, DOLE = 5, HORE = 8, MEDZI = 6, KRAJ = 2, OKRAJ = 20, OD_PANELA = 12, NAJMENEJ = 40;      // px: medzera okolo kruhov, o koľko podklad presahuje ikony a nastavenia, medzera medzi podkladmi, presah vpravo, ľavý koniec bez kruhu – od kraja okna alebo od ľavého panela; kratší kus lišty za kruhom s obrázkom sa už nekreslí
const diel = trieda => { const cesta = trieda === 'sklena' ? s('path') : null; return {cesta, e: h('div', {trieda: 'podklad ' + trieda, hidden: true}, cesta && s('svg', {class: 'lesk'}, cesta))}; };
export function podklad({kruh, spodna, pohlady, listy, panel, stlpec}) {
  const D = [diel('tmava'), diel('tmava')], S = [diel('sklena'), diel('sklena')], ST = diel('sklena');
  // prvok je len taký veľký ako jeho tvar, aby sa pod sklom rozmazávala čo najmenšia plocha
  function poloz({e, cesta}, T) {
    e.hidden = !T; if (!T) return; const N = T.stlpec, x = Math.floor(N ? N.x0 : T.l.x), y = N ? N.y0 : T.y0, kon = q => q.R ? {...q, x: q.x - x, y: q.y - y} : {x: q.x - x}, d = lista({y0: T.y0 - y, y1: T.y1 - y, l: kon(T.l), p: kon(T.p), stlpec: N && {x0: N.x0 - x, x1: N.x1 - x, y0: 0}});
    Object.assign(e.style, {left: x + 'px', top: y + 'px', width: Math.ceil(T.p.x - x) + 'px', height: T.y1 - y + 'px', clipPath: `path('${d}')`}); if (cesta) cesta.setAttribute('d', d);
  }
  // lišta od l po p; keď do nej zasahuje kruh s obrázkom, sú to dva kusy (na jej konci jeden)
  const rozloz = (L, T, C) => { const deli = T && C && dosiahne(C, T.y0) && dosiahne(C, T.y1); poloz(L[0], T && (deli ? {...T, p: C} : T)); poloz(L[1], deli && C.x + C.R < T.p.x - NAJMENEJ ? {...T, l: C, stlpec: null} : null); };
  function zmer() {
    const Z = kruh.parentElement; if (!Z) return; const z = Z.getBoundingClientRect(), r = e => { const q = e && e.getBoundingClientRect(); return q && q.width ? {l: q.left - z.left, r: q.right - z.left, t: q.top - z.top, b: q.bottom - z.top} : null; }, okolo = (q, o) => q && {x: (q.l + q.r) / 2, y: (q.t + q.b) / 2, R: (q.r - q.l) / 2 + o};
    const I = r(spodna), P = r(pohlady), V = listy.hidden ? null : r(listy.querySelector('.volby:not(.len-pom)')), K = okolo(r(kruh), OD_KRUHU), C = okolo(V && r(listy.querySelector('.obr')), OD_OBRAZKA), p = {x: P ? P.r + KRAJ : I ? I.r : 0}, koniec = (y, x) => K && dosiahne(K, y) ? K : {x};
    const d0 = I && Math.min(I.t, P ? P.t : I.t) - DOLE, L = r(panel), vlavo = y => L && L.b > y ? L.r + OD_PANELA : OKRAJ, dole = I && {y0: d0, y1: Math.max(I.b, P ? P.b : I.b) + DOLE, l: koniec(d0, vlavo(d0)), p}; rozloz(D, dole, C);
    // stĺpec s lištou splynie, keď lišta siaha ku kruhu; inak má vlastnú plochu
    const N = r(stlpec), y1 = V && Math.min(V.b + HORE, dole ? dole.y0 - MEDZI : Infinity), spolu = N && V && K && dosiahne(K, y1 - 2 * MEDZI); rozloz(S, V && {y0: V.t - HORE, y1, l: spolu ? K : koniec(V.t - HORE, vlavo(V.t)), p, stlpec: spolu ? {x0: N.l, x1: N.r, y0: N.t} : null}, C); poloz(ST, N && !spolu ? {y0: N.t, y1: N.b, l: {x: N.l}, p: {x: N.r}} : null);
  }
  const o = new ResizeObserver(zmer); for (const e of [kruh, spodna, pohlady, listy, panel, stlpec]) o.observe(e); addEventListener('resize', zmer);
  return {prvky: [...D, ...S, ST].map(q => q.e), zmer, zrus() { o.disconnect(); removeEventListener('resize', zmer); }};
}
