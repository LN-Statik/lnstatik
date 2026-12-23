// Zoznam nástrojov plochy po režimoch (22. 12. používateľ: „L1 – kapsula s režimami“): jeden zoznam pre dolnú lištu aj príkazové pole.
// Režim má najviac SLOTY nástrojov – lišta má preto vždy rovnakú šírku. Položka: [kľúč, ikona, názov, popis, hotový, skratka?]; popis = krátky návod, kroky oddelené bodkočiarkou (nápoveda ich dá pod seba). Režim: n = názov, p = čo v ňom je.
// Nástroj smie byť vo viacerých režimoch (okno, dvere, stĺp… v Stavbe aj v Drevodome) – popis má len raz.
// Vlastník: tento súbor; zvonka SLOTY, REZIMY, rezimNastroja(k, aktívny režim) → režim (aktívny ostane, ak nástroj má), vsetkyNastroje() (každý raz).
export const SLOTY = 7;
const STLP = ['stlp', 'stlp', 'Stĺp', 'klikni stred stĺpa; rozmer, otočenie a výška sú vpravo', true], NOSNIK = ['nosnik', 'nosnik', 'Nosník', 'klikni začiatok a koniec; na stene sa uloží do nej; s rozostupom ťahaj rad; číslo + Enter = dĺžka', true],
  OKNO = ['okno', 'okno', 'Okno', 'ukáž na stenu a klikni; číslo + Enter = vzdialenosť od bližšej strany; rozmer je vpravo', true], DVERE = ['dvere', 'dvere', 'Dvere', 'ukáž na stenu a klikni; číslo + Enter = vzdialenosť od bližšej strany; Tab = pánty na druhú stranu', true],
  OTVOR_STROPU = ['otvorStropu', 'otvorStropu', 'Otvor v strope', 'klikni stred schodiska alebo komína; Tab = otočiť; rozmer je vpravo', true];
export const REZIMY = [
  // skupiny = na ktorom mieste začína ďalšia skupina (oddelí ju čiarka): konštrukcia | doplnky, v Krove tvar | konštrukcia | doplnky (22. 12. používateľ)
  {k: 'stavba', n: 'Stavba', p: 'steny, stĺpy, otvory, komín', skupiny: [3], N: [
    ['stena', 'stena', 'Stena', 'klikaj body steny; číslo + Enter = dĺžka; Esc ukončí', true], STLP, NOSNIK,
    OKNO, DVERE, ['komin', 'komin', 'Komín', 'klikni stred komína; výška nad strechou, odstup od dreva a výmena sú vpravo', true], ['vylez', 'vylez', 'Stropný výlez', 'klikni do stropu alebo medzi väzníky; Tab = otočiť; rozmer je vpravo', true]]},
  {k: 'murivo', n: 'Murivo', p: 'vence, preklady, murované stropy, základy', skupiny: [2, 4], N: [
    ['veniec', 'veniec', 'Veniec', 'klikni na murovanú stenu; znova klik = zrušiť; Enter = všetky nosné steny podlažia; rozmer a výstuž sú vpravo', true],
    ['preklad', 'preklad', 'Preklad', 'klikni na okno alebo dvere; znova klik = zrušiť; Enter = všetky otvory podlažia; druh sa určí podľa steny alebo vpravo', true],
    ['sdoska', 'sdoska', 'Murovaný strop', 'klikni dovnútra domu = celý strop; alebo dva protiľahlé rohy; šírka, Tab, výška = presný rozmer; železobetón alebo keramický sa vyberá vpravo', true], OTVOR_STROPU,
    ['zaklad', 'zaklad', 'Základový pás', 'klikni na stenu; znova klik = zrušiť; Enter = všetky nosné steny podlažia; rozmery sú vpravo', true],
    ['patka', 'patka', 'Základová pätka', 'klikni stred; na stĺpe si sadne na jeho os; Enter = pod všetky stĺpy podlažia; rozmer je vpravo', true],
    ['zdoska', 'zdoska', 'Základová doska', 'klikni dovnútra domu = celá doska; alebo dva protiľahlé rohy; šírka, Tab, výška = presný rozmer', true]]},
  {k: 'krov', n: 'Krov', p: 'strešná rovina, väzníky, krokvy, väznice, zavetrenie', skupiny: [1, 5], N: [
    ['strecha', 'strecha', 'Strešná rovina', 'klikni dovnútra domu = celý obrys; alebo klikaj vonkajší obrys stien, klik na prvý bod alebo Enter = hotovo', true],
    ['vaznik', 'vaznik', 'Väzník', 'ukáž na strechu a Enter = celý rad; alebo čiara zo steny na stenu a ťahaj rad (Enter = len jeden kus, číslo + Enter = dĺžka radu)', true],
    ['krov', 'krov', 'Priečna väzba', 'krokvy: ukáž na strechu a Enter = celý rad; alebo čiara zo steny na stenu a ťahaj rad (Enter = len jeden kus, číslo + Enter = dĺžka radu)', true],
    ['vaznica', 'vaznica', 'Pozdĺžna väzba', 'väznica a stĺpiky: čiara pozdĺž strechy, potom ťahaj druhú; Enter = len jeden kus; číslo + Enter = vzdialenosť', true],
    ['panel', 'panel', 'Zavetrenie a rebrík', 'zavetrovací väzník: klikni medzi dva väzníky; rebrík: klikni na presah pri štíte; druh sa vyberá vpravo', true], ['prut', 'prut', 'Prút', 'klikni dva body v priestore; výšku dá chytený bod alebo číslo vpravo; konce sa dajú orezať po drevo', true], ['stresneOkno', 'stresneOkno', 'Strešné okno', 'klikni na plochu strechy; s prichytením sadne medzi krokvy; rozmer a výška spodku sú vpravo', true]]},
  {k: 'drevodom', n: 'Drevodom', p: 'drevené steny, okná, dvere, stropy', skupiny: [3, 5], N: [
    ['dstena', 'dstena', 'Drevená stena', 'klikaj body steny; číslo + Enter = dĺžka; Esc ukončí; dvojklik na hotovú stenu = pohľad na jej rám', true], OKNO, DVERE,
    ['strop', 'strop', 'Strop', 'klikni dovnútra domu = celý strop; alebo dva protiľahlé rohy; šírka, Tab, výška = presný rozmer; smer a typ stropníc sú vpravo', true], OTVOR_STROPU, STLP, NOSNIK]},
  {k: 'stuzenie', n: 'Stuženie', p: 'stuženie väzníkov latkami, opláštenie doskami', skupiny: [4], N: [
    ['stuzDp', 'stuzDp', 'Dolný pás', 'PZDP – ukáž na dolný pás väzníka a Enter = celý rad; alebo klikni prvý a posledný väzník; latka vpravo', true],
    ['stuzDd', 'stuzDd', 'Kríže na diagonálach', 'DZDiag – ukáž na diagonálu a Enter = kríže medzi všetkými väzníkmi radu; alebo klikni prvý a posledný väzník', true],
    ['stuzPd', 'stuzPd', 'Pozdĺžne diagonál', 'PZDiag – ukáž na diagonálu a Enter = celý rad; alebo klikni prvý a posledný väzník; Tab = latka zvrchu alebo zospodu', true],
    ['stuzHp', 'stuzHp', 'Horný pás', 'PZHP – ukáž na horný pás a Enter = celý rad; alebo klikni prvý a posledný väzník; latka ide zospodu pásu', true],
    ['oplast', 'oplast', 'Opláštenie', 'klikni na stenu alebo väzník = dosky z tej strany; znova klik = zrušiť; Tab = obe strany; hrúbka, formát a sponky sú vpravo', true]]},
  {k: 'kresba', n: 'Kresba', p: 'čiary, tvary, šrafy', N: [
    ['ciara', 'ciara', 'Čiara', 'klikaj body; Enter alebo Esc ukončí', true], ['obdlznik', 'obdlznik', 'Obdĺžnik', 'dva protiľahlé rohy; šírka, Tab, výška = presný rozmer', true],
    ['kruh', 'kruh', 'Kruh', 'stred a polomer; číslo + Enter = polomer', true], ['obluk', 'obluk', 'Oblúk', 'začiatok, bod na oblúku, koniec', true],
    ['srafa', 'srafa', 'Šrafa', 'klikni dovnútra uzavretej plochy = celá aj s otvormi; inde (alebo po zapnutí obrysu vpravo) klikaj obrys, klik na prvý bod alebo Enter = hotovo', true], ['pomocna', 'pomocna', 'Pomocná čiara', 'nekonečná priamka cez dva body', true],
    ['meranie', 'meranie', 'Meranie', 'klikaj body – dĺžka, X, Y a uhol; od troch bodov aj plocha; nič sa nekreslí', true]]},
  {k: 'koty', n: 'Kóty', p: 'kóty, popisy, texty', N: [
    ['kota', 'kota', 'Kóta', 'dva body a poloha, potom ďalšie body; Tab = vodorovná / zvislá / zarovnaná; Esc ukončí reťaz', true], ['vyska', 'vyska', 'Výšková kóta', 'bod (hodnota = úroveň podlažia)', true],
    ['kotaU', 'kotaU', 'Uhlová kóta', 'vrchol, dve ramená, poloha oblúka', true], ['kotaR', 'kotaR', 'Kóta polomeru', 'stred a bod na obvode', true],
    ['popis', 'popis', 'Popis', 'klikni na prvok – označenie sa napíše samo; druhý klik = miesto textu; Tab = iná časť alebo vlastný text', true], ['text', 'text', 'Text', 'bod, napíš text a Enter', true]]},
  {k: 'upravy', n: 'Úpravy', p: 'posunúť, kopírovať, zrkadliť, otočiť, predĺžiť, odsadiť, rozdeliť', skupiny: [4], N: [
    ['posun', 'posun', 'Posunúť', 'vyber prvky, klikni bod odkiaľ a kam; číslo + Enter = vzdialenosť', true, 'V'], ['kopia', 'kopia', 'Kopírovať', 'vyber prvky, klikni bod odkiaľ; každý ďalší bod = kópia; číslo + Enter = vzdialenosť; počet kópií je vpravo; Esc ukončí', true, 'C'],
    ['zrkadlo', 'zrkadlo', 'Zrkadliť', 'vyber prvky, klikni dva body osi', true, 'Z'], ['otoc', 'otoc', 'Otočiť', 'vyber prvky, klikni stred, potom bod, ktorý sa má otočiť, a kam; alebo stred a uhol + Enter', true, 'O'],
    ['predlz', 'predlz', 'Predĺžiť / skrátiť', 'klikni hranicu, potom konce, ktoré majú siahať po ňu; Esc = iná hranica', true], ['odsad', 'odsad', 'Odsadiť', 'klikni prvok, ukáž stranu; číslo + Enter = vzdialenosť', true], ['rozdel', 'rozdel', 'Rozdeliť', 'klikni prvok v mieste rozdelenia; číslo + Enter = od bližšieho konca', true]]},
];
export function rezimNastroja(k, akt = null) { const L = REZIMY.filter(r => r.N.some(n => n[0] === k)).map(r => r.k); return L.includes(akt) ? akt : L[0] || null; }
export const vsetkyNastroje = () => REZIMY.flatMap(r => r.N.map(n => ({k: n[0], ik: n[1], n: n[2], popis: n[3], hotovy: n[4], skratka: n[5]}))).filter((n, i, L) => L.findIndex(q => q.k === n.k) === i);
