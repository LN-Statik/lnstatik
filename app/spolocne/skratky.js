// Skratky – voľby ovládania ako v AutoCADe (21. 12. používateľ: „pravé tlačidlo myši ako Enter… keď kliknem znova, nech sa použije posledný príkaz“).
// Obe predvolene vypnuté. Pamätá si ich tento počítač (trvalé úložisko prehliadača, kľúč KS – nič citlivé, len dve voľby).
// Vlastník: tento súbor; zvonka SKRATKY (zoznam volieb), skratky() → {pravyEnter, pravyOpakuj}, nastavSkratku(k, on).
const KS = 'lns_skratky';
export const SKRATKY = [
  ['pravyEnter', 'Pravé tlačidlo myši = Enter', 'Počas príkazu potvrdí a príkaz ukončí (stena: koniec reťaze, strecha: hotovo).'],
  ['pravyOpakuj', 'Pravé tlačidlo myši = posledný príkaz', 'Keď nebeží žiadny príkaz, spustí znova naposledy použitý (napr. Stena).'],
];
export function skratky() {
  let o = {}; try { o = JSON.parse(localStorage.getItem(KS) || '{}') || {}; } catch (e) { o = {}; }
  return {pravyEnter: o.pravyEnter === true, pravyOpakuj: o.pravyOpakuj === true};
}
export function nastavSkratku(k, on) { const o = skratky(); o[k] = !!on; try { localStorage.setItem(KS, JSON.stringify(o)); } catch (e) { /* nezapamätá sa */ } }
