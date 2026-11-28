// ================================================================== SPOJOVACÍ MATERIÁL KROVU – katalóg (výrobcovia, rozmery) pre okno väzby
// Údaje sú orientačné (typické rozmery z katalógov výrobcov) – slúžia na kreslenie a kusovník; statické hodnoty sa doplnia podľa EN 1995 / ETA výrobcu.
// Výber sa ukladá pri väzbe: V.j.{uholT, kotvaT, svorT, skrT, klinT, strmT} = id položky alebo 'none'.
export const HW_CAT = [
  ['vaz', 'Väzba'], ['tes', 'Tesárske spoje'], ['uhol', 'Uholníky'], ['kotva', 'Kotevné prvky'], ['svor', 'Svorníky'], ['skr', 'Skrutky'], ['klin', 'Klince'], ['strm', 'Trámové strmene']];
// uholník: a = rameno na krokve (zvislé) [mm], b = rameno na pomúrnici, w = šírka, t = hrúbka, rib = výstuha, ho = otvory Ø [mm], hs = rozostup otvorov
export const HW = {
  uhol: [
    {id: 'bova90', v: 'BOVA', n: 'Úhelník s výstuhou 90×90×65', a: 90, b: 90, w: 65, t: 2.5, rib: 1, ho: 5, hs: 15},
    {id: 'bova105', v: 'BOVA', n: 'Úhelník s výstuhou 105×105×90', a: 105, b: 105, w: 90, t: 3, rib: 1, ho: 5, hs: 15},
    {id: 'bova70', v: 'BOVA', n: 'Úhelník s výstuhou 70×70×55', a: 70, b: 70, w: 55, t: 2, rib: 1, ho: 5, hs: 15},
    {id: 'bova40', v: 'BOVA', n: 'Úhelník bez výstuhy 90×90×40', a: 90, b: 90, w: 40, t: 2, rib: 0, ho: 5, hs: 15},
    {id: 'wbr70', v: 'Rothoblaas', n: 'WBR 70 (70×70×55)', a: 70, b: 70, w: 55, t: 2, rib: 1, ho: 5, hs: 15},
    {id: 'wbr90', v: 'Rothoblaas', n: 'WBR 90 (90×90×65)', a: 90, b: 90, w: 65, t: 2.5, rib: 1, ho: 5, hs: 15},
    {id: 'wbr100', v: 'Rothoblaas', n: 'WBR 100 (100×100×90)', a: 100, b: 100, w: 90, t: 3, rib: 1, ho: 5, hs: 15},
    // Domax KPL 4 – výkres výrobcu 4054 (07.02.2014): 70×70×55, t = 2, DX51D Z275, 20× Ø5 (10 na rameno) + Ø11, skosenie rohov 5×45°, lisovaná výstuha
    {id: 'kpl4', v: 'Domax', n: 'KPL 4 (70×70×55×2) – väzníky', a: 70, b: 70, w: 55, t: 2, rib: 1, ho: 5, hs: 15, ch: 5, holes: [[-15, 64, 5], [15, 64, 5], [0, 57.5, 11], [-20, 46, 5], [20, 46, 5], [-10, 37.5, 5], [10, 37.5, 5], [-20, 28, 5], [20, 28, 5], [-20, 10, 5], [20, 10, 5]]},
    {id: 'dmx90', v: 'Domax', n: 'Uholník s výstuhou 90×90×65', a: 90, b: 90, w: 65, t: 2.5, rib: 1, ho: 5, hs: 15},
    {id: 'dmx105', v: 'Domax', n: 'Uholník s výstuhou 105×105×90', a: 105, b: 105, w: 90, t: 3, rib: 1, ho: 5, hs: 15}],
  kotva: [
    {id: 'fbn12', v: 'Fischer', n: 'FBN II M12 + DIN 440', d: 12, kind: 'rozp'},
    {id: 'fbn16', v: 'Fischer', n: 'FBN II M16 + DIN 440', d: 16, kind: 'rozp'},
    {id: 'fis12', v: 'Fischer', n: 'FIS V + tyč M12 + DIN 440', d: 12, kind: 'chem'},
    {id: 'fis16', v: 'Fischer', n: 'FIS V + tyč M16 + DIN 440', d: 16, kind: 'chem'},
    {id: 'rozp12', v: 'všeobecne', n: 'Rozperná kotva M12 + podložka DIN 440', d: 12, kind: 'rozp'},
    {id: 'rozp16', v: 'všeobecne', n: 'Rozperná kotva M16 + podložka DIN 440', d: 16, kind: 'rozp'}],
  svor: [
    {id: 'm12', v: 'DIN 601 / 933', n: 'Svorník M12 + 2× DIN 440', d: 12},
    {id: 'm16', v: 'DIN 601 / 933', n: 'Svorník M16 + 2× DIN 440', d: 16},
    {id: 'm20', v: 'DIN 601 / 933', n: 'Svorník M20 + 2× DIN 440', d: 20},
    {id: 'svk16', v: 'Rothoblaas', n: 'KOS M16 (skrutka so šesťhrannou hlavou)', d: 16}],
  skr: [
    {id: 'hbs8', v: 'Rothoblaas', n: 'HBS 8 × 240 (zápustná)', d: 8, l: 240},
    {id: 'vgz9', v: 'Rothoblaas', n: 'VGZ 9 × 280 (celozávit)', d: 9, l: 280},
    {id: 'fpf8', v: 'Fischer', n: 'PowerFull II 8 × 240 (celozávit)', d: 8, l: 240},
    {id: 'fpt8', v: 'Fischer', n: 'PowerFast II 8 × 200 (talierová hlava)', d: 8, l: 200}],
  klin: [
    {id: 'kk440', v: 'BOVA', n: 'Kotviaci klinec 4 × 40', d: 4, l: 40},
    {id: 'kk460', v: 'BOVA', n: 'Kotviaci klinec 4 × 60', d: 4, l: 60},
    {id: 'dmxk440', v: 'Domax', n: 'Kotviaci klinec 4,0 × 40', d: 4, l: 40},
    {id: 'lba440', v: 'Rothoblaas', n: 'LBA 4 × 40 (kotviaci klinec)', d: 4, l: 40},
    {id: 'hl31', v: 'všeobecne', n: 'Hladký klinec 3,1 × 90', d: 3.1, l: 90}],
  strm: [
    {id: 'bovats', v: 'BOVA', n: 'Trámová botka 100 × 180', w: 100, h: 180, t: 2},
    {id: 'bovavn', v: 'BOVA', n: 'Trámová botka 100/180 (vnútorné ramená)', w: 100, h: 180, t: 2},
    {id: 'dmxtb', v: 'Domax', n: 'Trámová botka 100 × 180', w: 100, h: 180, t: 2},
    {id: 'bsi100', v: 'Rothoblaas', n: 'BSIL 100 × 180', w: 100, h: 180, t: 2}]};
const DEF = {uholT: 'bova90', kotvaT: 'fbn12', svorT: 'm16', skrT: 'hbs8', klinT: 'kk440', strmT: 'none'};      // výrobcovia dostupní na Slovensku (najpoužívanejší v kancelárii: BOVA, Domax, Fischer, Rothoblaas)
// zvolená položka kategórie (staré nastavenia uhol / kotva / bolt sa prevezmú)
export function hwOf(J, cat) { const key = cat + 'T'; let id = J && J[key];
  if (id == null) { if (cat === 'uhol' && J && J.uhol === 'none') id = 'none'; else if (cat === 'kotva' && J && J.kotva === 'none') id = 'none'; else if (cat === 'kotva' && J && J.kotva === 'chem') id = 'fis12'; else if (cat === 'svor' && J && J.bolt) id = 'm' + J.bolt; else id = DEF[key]; }
  if (id === 'none') return null; const L = HW[cat] || [];      // L.all = celý katalóg aj mimo sortimentu (Databáza) – použité v projektoch sa nájdu
  return (L.all || L).find(x => x.id === id) || L[0] || null; }
// otvory v ramene uholníka (šírka W, výška H [mm], rozostup hs) – striedavo, od ohybu 12 mm a od okraja 8 mm; [x od stredu, y od ohybu]
export function hwHoles(W, H, hs, it) { void hs; if (it && it.holes && Math.abs((it.a || H) - H) < 0.5) return it.holes.map(q => q.slice());      // presné otvory podľa výkresu výrobcu
  // typický vystužený uholník (BOVA / Würth / Rothoblaas WBR – orientačne): v strede ramena kotevný otvor Ø11 (široké Ø13) vo výške ~0,6 H,
  // po stranách stĺpce otvorov Ø5 pre kotviace klince (od okraja 9 mm, druhý stĺpec 21 mm pri šírke ≥ 60), riadky po 12 mm od 14 mm nad ohybom
  const o = [], dA = W >= 80 ? 13 : 11, yA = Math.round(H * 0.6); o.push([0, yA, dA]);
  const xs = W >= 60 ? [W / 2 - 9, W / 2 - 21] : [W / 2 - 8];
  for (let y = 14; y <= H - 8; y += 12) xs.forEach(x => [-1, 1].forEach(sg => { const px = sg * x; if (Math.hypot(px, y - yA) > dA / 2 + 6) o.push([px, y, 5]); }));
  return o; }
// KLINCE V OCEĽOVOM PLECHU PODĽA STN EN 1995-1-1 (tab. 8.2, 8.3.1.4 – rozostupy × 0,7 pri spoji oceľ – drevo; ρ_k ≤ 420, d < 5 mm):
// a1 (∥ s vláknami) = 0,7 · (5 + 5|cos α|) d, a2 (⊥) = 0,7 · 5 d; zapustenie hrotu t_pen ≥ 6 d (profilované / kotviace) alebo 8 d (hladké) – 8.3.1.2
export function nailMin(d, alpha = 0) { const c = Math.abs(Math.cos(alpha)); return {a1: 0.7 * (5 + 5 * c) * d, a2: 0.7 * 5 * d}; }
// výber otvorov Ø5 v ramene: 'norma' = najviac klincov pri dodržaní a1 / a2 (os ∥ s vláknami: 'y' alebo 'x'), 'half' = každý 2., 'full' = všetky
export function nailPick(H, d, grain, mode) { const idx = H.map((q, i) => i).filter(i => (H[i][2] || 5) <= 6);
  if (mode === 'full') return new Set(idx); if (mode === 'half') return new Set(idx.filter((_, k) => k % 2 === 0));
  const m = nailMin(d || 4), ok = [], par = q => grain === 'x' ? q[0] : q[1], per = q => grain === 'x' ? q[1] : q[0];
  idx.slice().sort((i, j) => H[i][1] - H[j][1] || H[i][0] - H[j][0]).forEach(i => { const q = H[i]; if (ok.every(j => { const r = H[j]; return Math.abs(par(q) - par(r)) >= m.a1 - 1e-6 || Math.abs(per(q) - per(r)) >= m.a2 - 1e-6; })) ok.push(i); });
  return new Set(ok); }
export function nailPen(it, t) { if (!it) return null; const ring = /kotv|LBA|profil/i.test(it.n), need = (ring ? 6 : 8) * it.d, pen = it.l - (t || 0); return {pen, need, ok: pen >= need, ring}; }
