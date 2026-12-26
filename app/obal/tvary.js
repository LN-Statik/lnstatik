// Tvary podkladov líšt ako SVG cesty: koniec lišty sa zaoblí okolo kruhu (26. 12. 12:32 „táto časť, že sa to zaobľuje pri kruhu, je mega super“), pri okraji okna je rovný so zaoblenými rohmi. Stĺpec nad kruhom sa vie s lištou prelínať do jednej plochy (13:05 „ale z 1 chcem toto prelínanie sa“).
// Vlastník: tento súbor (len výpočet, nič nečíta z obrazovky); zvonka lista({y0, y1 (hore, dole), l, p (konce: {x, y, R} = kruh | {x} = rovný), stlpec? ({x0, x1, y0} – vyrastá z lišty nahor okolo kruhu l)}) → cesta, dosiahne(kruh, y) → vodorovná hrana y sa ku kruhu dostane. Súradnice v px, y nadol.
const ROH = 14, HROT = 4, ROH_STLPCA = 16, KUT = 20, c = v => Math.round(v * 100) / 100, k = (x, y) => c(x) + ' ' + c(y), A = (r, smer, x, y) => `A${r} ${r} 0 0 ${smer} ${k(x, y)}`;      // px: zaoblenie rovného konca, hrotu pri kruhu, stĺpca a kúta medzi stĺpcom a lištou
// kde sa vodorovná hrana stretne s kruhom: hrot je zaoblený, aby nebol ostrý; z = +1 lišta je vpravo od kruhu, −1 vľavo; null = hrana je mimo kruhu
function hrot({x, y, R}, hrana, hore, z) { const s = hore ? hrana + HROT : hrana - HROT, d2 = (R + HROT) ** 2 - (s - y) ** 2; if (d2 <= 0) return null; const dx = z * Math.sqrt(d2), q = R / (R + HROT); return {hrana: x + dx, x: x + dx * q, y: y + (s - y) * q}; }
export const dosiahne = (kruh, y) => !!hrot(kruh, y, true, 1);

export function lista({y0, y1, l, p, stlpec = null}) {
  const L = l.R ? [stlpec ? null : hrot(l, y0, true, 1), hrot(l, y1, false, 1)] : null, P = p.R ? [hrot(p, y0, true, -1), hrot(p, y1, false, -1)] : null, [a, b, d, e] = [L ? L[0] && L[0].hrana : l.x + ROH, P ? P[0].hrana : p.x - ROH, P ? P[1].hrana : p.x - ROH, L ? L[1].hrana : l.x + ROH];
  const vpravo = P ? `${A(HROT, 1, P[0].x, P[0].y)}${A(p.R, 0, P[1].x, P[1].y)}${A(HROT, 1, d, y1)}` : `${A(ROH, 1, p.x, y0 + ROH)}V${c(y1 - ROH)}${A(ROH, 1, d, y1)}`, vlavo = stlpec ? '' : L ? `${A(HROT, 1, L[1].x, L[1].y)}${A(l.R, 0, L[0].x, L[0].y)}${A(HROT, 1, a, y0)}` : `${A(ROH, 1, l.x, y1 - ROH)}V${c(y0 + ROH)}${A(ROH, 1, a, y0)}`;
  if (!stlpec) return `M${k(a, y0)}H${c(b)}${vpravo}H${c(e)}${vlavo}Z`;
  // ľavý kraj stĺpca končí na kruhu, plocha ide popri ňom zhora aj sprava
  const {x0, x1, y0: h} = stlpec, S = ROH_STLPCA, dx = x0 + HROT - l.x, dy = -Math.sqrt((l.R + HROT) ** 2 - dx * dx), q = l.R / (l.R + HROT);
  return `M${k(x0 + S, h)}H${c(x1 - S)}${A(S, 1, x1, h + S)}V${c(y0 - KUT)}${A(KUT, 0, x1 + KUT, y0)}H${c(b)}${vpravo}H${c(e)}${A(HROT, 1, L[1].x, L[1].y)}${A(l.R, 0, l.x + dx * q, l.y + dy * q)}${A(HROT, 1, x0, l.y + dy)}V${c(h + S)}${A(S, 1, x0 + S, h)}Z`;
}
