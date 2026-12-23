// Výška dosky na drevenej stene (23. 12. používateľ: „aké sú bežné výšky drevených stien kvôli osadeniu OSB… na všetko musí byť racionálne vysvetlenie“). Dôvody a zdroje: DREVODOM.md, Výška steny a doska.
//   Doska musí byť prichytená na prah aj na vrch: stačí na každom PRESAH (sponka 15 mm od kraja dosky a 15 mm od hrany dreva). Zvyšok prahu a vrchu ostane bez dosky – pásik navyše stenu nestuží.
//   Poradie: 1. celá – bežná dĺžka dosiahne na prah aj vrch a nie je dlhšia ako stena (nereže sa, bez vodorovného styku) · 2. rez – doska sa skráti na výšku steny · 3. styk – stena je vyššia, vodorovný styk na dreve (priečnik); berie sa dĺžka s najmenším odpadom, pri ktorej horný rad nie je užší ako NAJNIZSI.
//   rám = {H (výška steny), prah, vrch (výšky dreva spolu)}, mm
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka DLZKY (bežné dĺžky dosiek), PRESAH, radyDosiek(rám, h (výška radu)) → {druh: 'cela' | 'rez' | 'styk', od, po (kam dosky siahajú), dole, hore (presah na prah a vrch), rady, zvysok (výška posledného radu)},
//   dlzkaDosky(rám) → bežná dĺžka, vyskyNaDosku(rám, výšky radov?) → [{d, od, po}…] výšky steny, pri ktorých dosky spolu vysoké d sadnú bez rezania, najblizsieVysky(rám, výšky radov?) → [výška…] (najviac nižšia a vyššia; prázdne, keď už sadnú).
export const DLZKY = [2500, 2650, 2800, 3000], PRESAH = 30;
const NAJNIZSI = 300;      // mm: nižší horný rad dosiek nemá medzi stykom a vrchom miesto na priečnik (rovnaká hranica ako úzky pás na kraji – kladenie.js)

export function radyDosiek({H, prah, vrch}, h) {
  const c = H - prah - vrch, n = Math.max(1, Math.ceil((c + 2 * PRESAH) / h - 1e-6)); if (n * h > H + 0.5) { const m = Math.max(1, Math.ceil(H / h - 1e-6)); return {druh: m > 1 ? 'styk' : 'rez', od: 0, po: H, dole: prah, hore: vrch, rady: m, zvysok: H - (m - 1) * h}; }
  const volno = n * h - c, dole = Math.min(prah, Math.max(volno - vrch, volno / 2)); return {druh: n > 1 ? 'styk' : 'cela', od: prah - dole, po: prah - dole + n * h, dole, hore: volno - dole, rady: n, zvysok: h};
}
// koľko dosky (mm dĺžky) padne na jeden stĺpec dosiek: kusy posledného radu sa režú z jednej dosky viackrát
const spotreba = (h, {rady, zvysok}) => h * (rady - 1 + 1 / Math.max(1, Math.floor(h / zvysok + 1e-6)));
export function dlzkaDosky(ram) {
  const L = DLZKY.map(d => ({d, r: radyDosiek(ram, d)})), cele = L.filter(q => q.r.druh === 'cela'), rez = L.filter(q => q.r.druh === 'rez'); if (cele.length) return cele[cele.length - 1].d; if (rez.length) return rez[0].d;
  const V = L.filter(q => q.r.zvysok >= NAJNIZSI); return (V.length ? V : L).reduce((a, b) => spotreba(b.d, b.r) <= spotreba(a.d, a.r) + 1 ? b : a).d;
}
export const vyskyNaDosku = ({prah, vrch}, L = DLZKY) => L.map(d => ({d, od: d, po: d + Math.max(0, prah + vrch - 2 * PRESAH)}));
export function najblizsieVysky(ram, L = DLZKY) { const V = vyskyNaDosku(ram, L); if (V.some(q => q.od <= ram.H && q.po >= ram.H)) return []; const nizsia = V.filter(q => q.po < ram.H).pop(), vyssia = V.find(q => q.od > ram.H); return [nizsia && nizsia.po, vyssia && vyssia.od].filter(Boolean); }
