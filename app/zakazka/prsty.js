// Pohľad prstami na tablete (25. 12. používateľ: „chcem si to skúšať aj na tablete.. aby sa dala používať aj applepen a aj posuny rukou, čo otočenia, nech sú korektné“).
//   1 prst otáča · 2 prsty posúvajú, približujú a krútením otáčajú: miesto, ktoré je medzi nimi, ostane pod nimi · krátke ťuknutie = klik · dvojité ťuknutie = celý pohľad (ako dvojklik kolieskom)
//   Pero je to isté čo ľavé tlačidlo myši (rieši ho scena.js). Kým sa pero dotýka, dlaň ani prsty nič nerobia.
//   Keď prst pribudne, začína sa z miesta, kde prsty práve sú, a keď po dvoch prstoch jeden ostane, už nič nerobí – obraz nikdy neposkočí.
// Vlastník: tento súbor; zvonka jePrst(ev), prsty(el, {zacni(x, y) → O, otoc(O, dx, dy), chyt(x, y) → B, drz(B, x, y, násobok, uhol), klik(ev), dvojtuk(ev)}) – x, y = px v okne
//   a prstyKresby(el, {zastav(), posun(dx, dy), bod(px, py) → B, drz(B, násobok, px, py), klik(ev), dvojtuk(ev)}) – to isté pre rovný výkres (rez, detail, report): 1 prst posúva; px, py = px v prvku, B = miesto na výkrese, ktoré má ostať medzi prstami.
const POHYB_PX = 8, TUK_MS = 300, DVOJTUK_MS = 350, DVOJTUK_PX = 40;      // po koľkých px prst začne hýbať pohľadom · najdlhšie ťuknutie · medzera medzi dvoma
const KRUT = 0.12, NAJBLIZSIE = 24;      // rad: krútenie začne až po tomto uhle, aby sa pohľad pri obyčajnom približovaní nenatáčal · px: prsty pri sebe

export const jePrst = ev => ev.pointerType === 'touch';
export function prstyKresby(el, {zastav, posun, bod, drz, klik, dvojtuk}) {
  const vPrvku = (x, y) => { const r = el.getBoundingClientRect(); return [x - r.left, y - r.top]; };
  prsty(el, {zacni: () => true, otoc: (O, dx, dy) => posun(dx, dy), chyt(x, y) { zastav(); return bod(...vPrvku(x, y)); }, drz: (B, x, y, f) => drz(B, f, ...vPrvku(x, y)), klik, dvojtuk});
}
export function prsty(el, {zacni, otoc, chyt, drz, klik, dvojtuk}) {
  const P = new Map(); let pero = null, G = null, tuk = null;      // P = prsty na ploche, G = prebiehajúci pohyb {prstov, …}, tuk = predošlé ťuknutie
  const medzi = () => { const [a, b] = [...P.values()], x = b.x - a.x, y = b.y - a.y; return {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(NAJBLIZSIE, Math.hypot(x, y)), u: Math.atan2(y, x)}; };
  const zabudni = () => { P.clear(); G = null; };
  el.addEventListener('pointerdown', ev => {
    if (ev.pointerType === 'pen') { pero = ev.pointerId; zabudni(); return; }
    if (ev.pointerType !== 'touch' || pero !== null) return; if (ev.isPrimary) zabudni(); if (P.size === 2) return;
    P.set(ev.pointerId, {x: ev.clientX, y: ev.clientY});
    if (P.size === 2) { const m = medzi(); G = {prstov: 2, B: chyt(m.x, m.y), m, krut: 0}; } else G = G ? {prstov: 0} : {prstov: 1, x: ev.clientX, y: ev.clientY, O: null, cas: ev.timeStamp};
  });
  el.addEventListener('pointermove', ev => {
    const p = P.get(ev.pointerId); if (!p) return; const dx = ev.clientX - p.x, dy = ev.clientY - p.y;
    if (G.prstov === 1) { if (!G.O && Math.hypot(ev.clientX - G.x, ev.clientY - G.y) <= POHYB_PX) return; if (G.O) otoc(G.O, dx, dy); else G.O = zacni(ev.clientX, ev.clientY); }
    p.x = ev.clientX; p.y = ev.clientY; if (G.prstov !== 2) return;
    const m = medzi(); let u = Math.atan2(Math.sin(m.u - G.m.u), Math.cos(m.u - G.m.u)); if (Math.abs(G.krut) < KRUT) { G.krut += u; u = 0; }
    drz(G.B, m.x, m.y, G.m.d / m.d, u); G.m = m;
  });
  const pusti = ev => {
    if (ev.pointerId === pero) pero = null; if (!P.delete(ev.pointerId)) return;
    if (G.prstov === 1 && !G.O && ev.type === 'pointerup' && ev.timeStamp - G.cas < TUK_MS) { const t = ev.timeStamp, dva = tuk && t - tuk.t < DVOJTUK_MS && Math.hypot(ev.clientX - tuk.x, ev.clientY - tuk.y) < DVOJTUK_PX; tuk = dva ? null : {t, x: ev.clientX, y: ev.clientY}; if (dva) dvojtuk(ev); else klik(ev); }
    G = P.size ? {prstov: 0} : null;
  };
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, pusti);
}
