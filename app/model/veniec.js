// Veniec: betón, výstuž, výška a hmotnosť. V stene (stena.ven) aj v hrúbke stropu (sdoska.ven) má tie isté údaje {iz (izolácia pred ním zvonka), n, d (pozdĺžne prúty), ds, as (strmienky)}, v stene navyše {v (výška), c (betón)}. Dôvody a zdroje čísel: MUROVANY.md.
// Vlastník: tento súbor (čistý výpočet); zvonka BETONY, PRUTY, VYSTUZ0, VENIEC0, KRYTIE (mm), platnaVystuz(v), platnyVeniec(v) (neplatné hodnoty = predvolené), spodokVenca(stena) → mm nad pätou steny | null, kgNaMeter(ø), vahaVenca(v, dĺžka, šírka, výška) → {pozdlzna (m), strmienky (ks), kg} (bez presahov a kotvenia).
export const BETONY = ['C12/15', 'C16/20', 'C20/25', 'C25/30', 'C30/37'], PRUTY = [6, 8, 10, 12, 14, 16, 18, 20, 22, 25], KRYTIE = 25, VYSTUZ0 = {iz: 80, n: 4, d: 12, ds: 6, as: 200}, VENIEC0 = {v: 250, c: 'C20/25', ...VYSTUZ0};
const cislo = (v, a, b, z) => Number.isFinite(v) && v >= a && v <= b ? v : z, prut = (v, z) => PRUTY.includes(v) ? v : z;
export const platnaVystuz = v => ({iz: cislo(v.iz, 0, 400, 0), n: Math.round(cislo(v.n, 2, 20, VYSTUZ0.n)), d: prut(v.d, VYSTUZ0.d), ds: prut(v.ds, VYSTUZ0.ds), as: cislo(v.as, 50, 600, VYSTUZ0.as)});
export const platnyVeniec = v => ({v: cislo(v.v, 50, 2000, VENIEC0.v), c: BETONY.includes(v.c) ? v.c : VENIEC0.c, ...platnaVystuz(v)});
export const spodokVenca = w => w.ven ? Math.max(0, w.v - w.ven.v) : null;
export const kgNaMeter = d => Math.PI * d * d / 4 * 7850e-6;
// strmienok: obvod v krytí a dva háky po 10 ø
export function vahaVenca(v, L, b, h) { const pozdlzna = v.n * L / 1000, ks = Math.max(1, Math.floor(L / v.as)) + 1, s = (2 * (Math.max(40, b - 2 * KRYTIE) + Math.max(40, h - 2 * KRYTIE)) + 20 * v.ds) / 1000; return {pozdlzna, strmienky: ks, kg: pozdlzna * kgNaMeter(v.d) + ks * s * kgNaMeter(v.ds)}; }
