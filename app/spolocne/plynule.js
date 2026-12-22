// Plynulé priblíženie kolieskom: zárez = presný krok rozložený v čase (rovnako rýchlo pri každej obnovovacej frekvencii), rýchle točenie sa sčíta.
// Vlastník: tento súbor; zvonka ZAREZ, plynule(pouzi(násobok), koniec) → {pridaj(logf), zastav()}.
export const ZAREZ = 0.2;      // jeden zárez kolieska = × e^0,2
const DOBEH_MS = 90, NAJVIAC = 1.5;

export function plynule(pouzi, koniec = () => {}) {
  let zost = 0, cas = 0, raf = 0;
  const krok = t => { const dt = Math.min(50, Math.max(0, t - cas)); cas = t; const k = Math.abs(zost) < 0.002 ? zost : zost * (1 - Math.exp(-dt / DOBEH_MS)); zost -= k; raf = zost ? requestAnimationFrame(krok) : 0; pouzi(Math.exp(k)); if (!raf) koniec(); };
  return {pridaj(logf) { zost = Math.max(-NAJVIAC, Math.min(NAJVIAC, zost + logf)); if (raf) return; cas = performance.now(); raf = requestAnimationFrame(krok); }, zastav() { cancelAnimationFrame(raf); raf = 0; zost = 0; koniec(); }};
}
