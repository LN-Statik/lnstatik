/* SPOLOČNÉ – poloha plochy na obrazovke bez prepočtu rozloženia stránky pri každom pohybe myši (19. 12.: „zvykne to sekať“).
   Pamätá sa 200 ms; po zmene okna, posune alebo stlačení tlačidla myši sa zmeria hneď znova (klik je vždy presný). */
const C = new WeakMap(); let gen = 0;
const inv = () => { gen++; };
addEventListener('resize', inv); addEventListener('scroll', inv, true); addEventListener('pointerdown', inv, true);
export const rectOf = el => { const t = performance.now(), c = C.get(el); if (c && c.g === gen && t - c.t < 200) return c.r; const r = el.getBoundingClientRect(); C.set(el, {r, t, g: gen}); return r; };
