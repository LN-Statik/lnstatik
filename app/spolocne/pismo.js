// Písmo textov na ploche a jeho skutočná šírka (22. 12.: čiara pod popisom prečnievala – šírka bola len odhad).
// Vlastník: tento súbor; zvonka pismo(px) → font pre plátno, RIADOK (výška riadka × písmo), sirkaPisma(t, px) (mimo prehliadača, v testoch, odhad).
const VZOR = 100, ODHAD = 0.55, meradlo = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
export const RIADOK = 1.35;
export const pismo = px => `500 ${px}px Inter, system-ui, sans-serif`;
export function sirkaPisma(t, px) { if (!meradlo) return ODHAD * px * String(t).length; meradlo.font = pismo(VZOR); return meradlo.measureText(String(t)).width * px / VZOR; }
