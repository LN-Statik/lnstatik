// Skratky – voľby ovládania ako v AutoCADe (21. 12. používateľ: „pravé tlačidlo myši ako Enter… keď kliknem znova, nech sa použije posledný príkaz“).
// Pravé tlačidlo predvolene vypnuté, ponuky zapnuté (nič nespravia bez Enter). Pamätá si ich tento počítač (trvalé úložisko prehliadača, kľúč KS – nič citlivé, len voľby ovládania).
// Aj naposledy použitá čiara steny pri kreslení (21. 12. používateľ: „nech si appka pamätá líce, ktoré bolo naposledy použité… vždy nech začne kresliť tou“).
// Vlastník: tento súbor; zvonka SKRATKY (zoznam volieb), KLAVESY (pevné klávesy), skratky() → {pravyEnter, pravyOpakuj, ponuky}, nastavSkratku(k, on), posledneLice(), zapamatajLice(r),
//   volbyPomocok() / ulozPomocky({typy, vodiace, kotaRoz}) – druhy prichytenia, vodiace čiary a rozostup kót (mm). osZapnuta() / zapniOs(on) – os súmernosti v reze, rovnomerneRezu() / ulozRovnomerne({on, po}) – rovnomerné miesta v reze, rozostupZapnuty() / zapniRozostup(on) – značky spojov nie sú cez seba, kolizieZapnute() / zapniKolizie(on) – červené kolízie v modeli, celyZoznam() / zapniCelyZoznam(on) – zoznam prvkov z celého domu alebo len z otvorenej úrovne, volbyKontroly() / ulozKontrolu({medzera, uhol, hned}) – hranice kontroly modelu, posledneRezivo() / zapamatajRezivo(r) – sklad pre nový projekt, posledneKrov() / ulozKrov(k) – rozmery a rozostupy krovu, rozmerRezu(k) / ulozRozmerRezu(k, {s?, v}) – štandardný rozmer každého druhu dreva.
const KS = 'lns_skratky';
export const SKRATKY = [
  ['pravyEnter', 'Pravé tlačidlo myši = Enter', 'Pravé tlačidlo aj klávesa Enter počas príkazu potvrdí a príkaz ukončí – aj keď práve ťaháš stenu (rozkreslený úsek sa zahodí); strecha s aspoň 3 bodmi sa dokončí.'],
  ['pravyOpakuj', 'Pravé tlačidlo myši = posledný príkaz', 'Keď nebeží žiadny príkaz, spustí znova naposledy použitý (napr. Stena).'],
  ['ponuky', 'Ponuky pri kreslení krovu', 'Valbové konce a to isté na rovnakých miestach sa ukáže bledo; Enter to uloží, Esc zahodí. Samo sa nič nenakreslí.'],
];
// pevné klávesy (vždy zapnuté) – v nastaveniach sa len ukážu
export const KLAVESY = [['písmeno', 'Začne príkaz – napr. st + Enter = Stena'], ['F8', 'Orto – zapnúť / vypnúť'], ['Shift (podržať)', 'Rovno v smere, kam ukazuješ – vodorovne alebo zvislo'], ['Shift / Ctrl nad iným bodom', 'Naviaže sa naň: Shift vodorovne po jeho zvislicu, Ctrl zvislo po jeho úroveň'], ['Esc', 'Zrušiť rozkreslené / ukončiť príkaz / zrušiť výber'], ['V', 'Posunúť vybraté'], ['C', 'Kopírovať vybraté'], ['Z', 'Zrkadliť vybraté'], ['O', 'Otočiť vybraté'], ['Delete', 'Zmazať vybraté'], ['Ctrl + Z / Ctrl + Y', 'Späť / dopredu']];
const citaj = () => { try { return JSON.parse(localStorage.getItem(KS) || '{}') || {}; } catch (e) { return {}; } };
const zapis = o => { try { localStorage.setItem(KS, JSON.stringify(o)); } catch (e) { /* nezapamätá sa */ } };
export function skratky() { const o = citaj(); return {pravyEnter: o.pravyEnter === true, pravyOpakuj: o.pravyOpakuj === true, ponuky: o.ponuky !== false}; }
export function nastavSkratku(k, on) { const o = citaj(); o[k] = !!on; zapis(o); }
export const posledneLice = () => { const r = citaj().lic; return ['os', 'l', 'p'].includes(r) ? r : 'os'; };
export function zapamatajLice(r) { const o = citaj(); if (o.lic !== r) { o.lic = r; zapis(o); } }
// nastavenia pomôcok: druhy prichytenia (čo nie je uložené, má predvolenú hodnotu) a vodiace čiary (predvolene vypnuté – nová vec)
export function volbyPomocok(predvolene) { const o = citaj().pom || {}; return {typy: Object.assign({}, predvolene, o.typy), vodiace: o.vodiace === true, kotaRoz: o.kotaRoz > 0 ? o.kotaRoz : 250}; }      // predvolene = {druh: zapnutý} (z prichytenie.js)
export const osZapnuta = () => citaj().os === true;      // os súmernosti v reze väzníka
export function zapniOs(on) { const o = citaj(); o.os = !!on; zapis(o); }
export const rovnomerneRezu = () => { const o = citaj().rovno || {}; return {on: o.on === true, po: o.po >= 100 ? o.po : 1000}; };      // rovnomerné miesta na pásoch v reze: zapnuté, približná vzdialenosť (mm)
export function ulozRovnomerne({on, po}) { const o = citaj(); o.rovno = {on: !!on, po}; zapis(o); }
export const rozostupZapnuty = () => citaj().rozostup !== false;      // značky spojov sa rozostúpia, aby neboli cez seba (23. 12. dohoda: predvolene zapnuté)
export function zapniRozostup(on) { const o = citaj(); o.rozostup = !!on; zapis(o); }
export const kolizieZapnute = () => citaj().kolizie !== false;      // kolízie v modeli červenou
export function zapniKolizie(on) { const o = citaj(); o.kolizie = !!on; zapis(o); }
export const celyZoznam = () => citaj().zoznam !== 'uroven';      // karta Prvky: celý dom, alebo len otvorená úroveň
export function zapniCelyZoznam(on) { const o = citaj(); o.zoznam = on ? 'vsetko' : 'uroven'; zapis(o); }
// kontrola modelu: hranice, dokedy je medzera medzi stenami alebo krivá stena omyl (mm, °), a či sa nová chyba ohlási hneď pri kreslení
export function volbyKontroly() { const o = citaj().kontrola || {}; return {medzera: o.medzera >= 0 ? o.medzera : 50, uhol: o.uhol >= 0 ? o.uhol : 0.5, hned: o.hned !== false}; }
export function ulozKontrolu({medzera, uhol, hned}) { const o = citaj(); o.kontrola = {medzera, uhol, hned: !!hned}; zapis(o); }
export const rozmerRezu = k => (citaj().rez || {})[k] || null;      // štandardný rozmer nového dreva v reze {s?, v}, k = dp | hp | di | kr | kl | prut
export function ulozRozmerRezu(k, r) { const o = citaj(); o.rez = {...o.rez, [k]: {...r}}; zapis(o); }
export function ulozPomocky({typy, vodiace, kotaRoz}) { const o = citaj(), n = {typy: Object.assign({}, typy), vodiace: !!vodiace, kotaRoz}; if (JSON.stringify(o.pom) !== JSON.stringify(n)) { o.pom = n; zapis(o); } }
export const posledneRezivo = () => citaj().rezivo || null;      // rezivo (sklad) naposledy nastavené v projekte – z neho začne nový projekt
export function zapamatajRezivo(r) { const o = citaj(); o.rezivo = r; zapis(o); }
export const posledneKrov = () => citaj().krov || null;      // rozmery a rozostupy, s ktorými sa naposledy kreslil krov (obsah určuje app/zakazka/pamatKrovu.js)
export function ulozKrov(k) { const o = citaj(); o.krov = k; zapis(o); }
export const bezneDruhy = miesto => { const L = (citaj().bezne || {})[miesto]; return Array.isArray(L) ? L : null; };      // druhy, ktoré sú v rýchlych voľbách lišty vonku ako ikony (vyberá si ich používateľ hviezdičkou)
export function ulozBezneDruhy(miesto, L) { const o = citaj(); o.bezne = {...o.bezne, [miesto]: L}; zapis(o); }
export const posledneSteny = () => { const s = citaj().steny; return s && typeof s === 'object' ? s : {}; };      // typy drevených stien, naposledy kreslený typ a rozmery okien a dverí (obsah určuje app/zakazka/pamatStien.js)
export function ulozSteny(s) { const o = citaj(); o.steny = s; zapis(o); }
