// Skratky – voľby ovládania ako v AutoCADe (21. 12. používateľ: „pravé tlačidlo myši ako Enter… keď kliknem znova, nech sa použije posledný príkaz“).
// Obe predvolene vypnuté. Pamätá si ich tento počítač (trvalé úložisko prehliadača, kľúč KS – nič citlivé, len dve voľby).
// Vlastník: tento súbor; zvonka SKRATKY (zoznam volieb), KLAVESY (pevné klávesy), skratky() → {pravyEnter, pravyOpakuj}, nastavSkratku(k, on).
const KS = 'lns_skratky';
export const SKRATKY = [
  ['pravyEnter', 'Pravé tlačidlo myši = Enter', 'Pravé tlačidlo aj klávesa Enter počas príkazu potvrdí a príkaz ukončí – aj keď práve ťaháš stenu (rozkreslený úsek sa zahodí); strecha s aspoň 3 bodmi sa dokončí.'],
  ['pravyOpakuj', 'Pravé tlačidlo myši = posledný príkaz', 'Keď nebeží žiadny príkaz, spustí znova naposledy použitý (napr. Stena).'],
];
// pevné klávesy (vždy zapnuté) – v nastaveniach sa len ukážu
export const KLAVESY = [['F8', 'Orto – zapnúť / vypnúť'], ['Shift / Ctrl (podržať)', 'Kreslenie v smere X / Y od posledného bodu, dĺžka podľa bodu pod kurzorom'], ['Esc', 'Zrušiť rozkreslené / ukončiť príkaz / zrušiť výber'], ['Delete', 'Zmazať vybraté'], ['Ctrl + Z / Ctrl + Y', 'Späť / dopredu']];
export function skratky() {
  let o = {}; try { o = JSON.parse(localStorage.getItem(KS) || '{}') || {}; } catch (e) { o = {}; }
  return {pravyEnter: o.pravyEnter === true, pravyOpakuj: o.pravyOpakuj === true};
}
export function nastavSkratku(k, on) { const o = skratky(); o[k] = !!on; try { localStorage.setItem(KS, JSON.stringify(o)); } catch (e) { /* nezapamätá sa */ } }
