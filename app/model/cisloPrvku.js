// Značka prvku, ktorý sa nečísluje podľa rozmerov (murovaná stena, stĺp, strecha, doska…): jeho číslo (S1), alebo vlastná, ktorú používateľ napísal do pravého panela (prvok.zn; prázdne = číslo). Väzníky, krokvy a drevené steny majú značku z rozmerov – cislovanie.js, drevostena.js.
// Vlastník: tento súbor; zvonka cisloPrvku(p) → text, cisloId(prvky, id) → text (aj pre časť prvku: „s1:pom“ → značka steny), platneZnacky(prvky) (pri otvorení súboru).
const DLZKA = 12;      // znakov, aby sa zmestila do nadpisu panela aj do zoznamov
export const cisloPrvku = p => p.zn || p.id.toUpperCase();
export const cisloId = (prvky, id) => { const [k] = id.split(':'), p = prvky.find(q => q.id === k); return p ? cisloPrvku(p) : k.toUpperCase(); };
export const platneZnacky = P => P.forEach(p => { if (p.zn === undefined) return; const z = typeof p.zn === 'string' ? p.zn.trim().slice(0, DLZKA) : ''; if (z) p.zn = z; else delete p.zn; });
