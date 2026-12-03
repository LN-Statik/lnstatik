// ================================================================== Uložená kópia modelu strechy (Tectum)
// Po načítaní podkladov sa k zákazke uloží JSON (gzip) so spracovanými podkladmi: kompaktný Pamir, MXF, výrobný výkres, TrussList
// + odtlačok zdrojových súborov (cesta, dátum, veľkosť) + súhrn modelu. Pri ďalšom otvorení:
//  • zdroje sa nezmenili → model sa postaví z kópie (desatiny sekundy namiesto sekúnd), spoje aj výkresy stoja na tej istej geometrii;
//  • zdroje sa zmenili → podklady sa načítajú znova a program ukáže, čo sa v modeli zmenilo (typy, počty, dĺžky prútov).
export const SNAP_V = 3;      // 3 (3. 12.): kópia obsahuje aj výkres krovu a výkaz materiálu (porovnanie podkladov navzájom)
export const SNAP_V2 = 2;      // 2 (3. 12.): oprava odhadnutých koncov rámov podľa dĺžky (25ZK055) – staré kópie sa načítajú znova z podkladov
export function fpOf(U) { const f = x => x ? [x.rel, x.t || 0, x.s || 0] : null; return {pmr: f(U.pmr), mxf: f(U.mxf), vv: f(U.vv), tl: f(U.tl), vk: f(U.vk), mat: f(U.mat), plr: f(U.plr)}; }
export const fpSame = (a, b) => JSON.stringify(a || {}) === JSON.stringify(b || {});
export function summary(R) { const o = {}; R.types.forEach(T => { const m = {}; T.mem.forEach(x => { if (x.ply) return; const k = x.label || '?'; (m[k] = m[k] || []).push(Math.round(x.dim.len)); });
  Object.values(m).forEach(a => a.sort((p, q) => p - q)); o[T.mark] = {n: T.count, span: Math.round(T.span), h: Math.round(T.height), mem: m, pl: (T.plates || []).length}; }); return o; }
// rozdiely medzi dvoma súhrnmi → zoznam viet pre používateľa
export function diff(a, b) { const out = []; if (!a || !b) return out; const ks = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort((p, q) => p.localeCompare(q, 'sk', {numeric: true}));
  ks.forEach(k => { const x = a[k], y = b[k]; if (!x) { out.push(`nový typ ${k} (${y.n} ks)`); return; } if (!y) { out.push(`typ ${k} už nie je`); return; }
    if (x.n !== y.n) out.push(`${k}: počet ${x.n} → ${y.n} ks`); if (Math.abs(x.span - y.span) > 1) out.push(`${k}: dĺžka ${x.span} → ${y.span} mm`); if (Math.abs(x.h - y.h) > 1) out.push(`${k}: výška ${x.h} → ${y.h} mm`);
    if (x.pl !== y.pl) out.push(`${k}: styčníkové dosky ${x.pl} → ${y.pl}`);
    const L = [...new Set([...Object.keys(x.mem), ...Object.keys(y.mem)])]; L.forEach(l => { const p = (x.mem[l] || []).join('/'), q = (y.mem[l] || []).join('/'); if (p !== q) out.push(`${k} ${l}: ${p || '—'} → ${q || '—'} mm`); }); });
  return out; }
export async function pack(obj) { const gz = await new Response(new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer(); const u = new Uint8Array(gz); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
export async function unpack(buf) { const txt = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); return JSON.parse(txt); }
