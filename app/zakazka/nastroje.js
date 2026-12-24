// Nástroje plochy (23. 12. používateľ vybral „Tri slová“: „ikony podľa typu podlažia.. takže vždy všetko to, čo potrebujem pre dané podlažie, by som mal k dispozícii“): jeden zoznam pre dolnú lištu aj príkazové pole.
//   Lišta má tri režimy Stavba · Kresba · Úpravy; Stavba ukazuje nástroje otvorenej úrovne (model/urovne.js), Kresba a Úpravy sú na každej rovnaké.
//   Poradie je také, ako sa stavia (23. 12. používateľ: „najprv si poskladám hlavné prvky.. potom do nich idem osadiť otvory.. potom dokončím nosníky.. a potom sa ešte pozriem na doplnky“): hlavné prvky | otvory | nosníky a komín | doplnky; v streche strecha | väzníky a ich stuženie | klasický krov | doplnky.
//   Miesto = jedna ikona v lište; keď má viac nástrojov (Stena: murovaná a drevená), vyberá sa medzi nimi druhom v rýchlych voľbách (druhyNastrojov.js).
//   N = {kľúč: [ikona, názov, popis, skratka?]}; popis = krátky návod, kroky oddelené bodkočiarkou (nápoveda ich dá pod seba).
// Vlastník: tento súbor; zvonka REZIMY [{k, n (názov), p (čo v ňom je)}], skupinyMiest(režim, druh úrovne) → [[{k (miesto), ik, n, popis, skratka, nastroje: [kľúč…]}…]…] (skupiny oddelí čiarka), miestoNastroja(k) → miesto, rezimNastroja(k) → režim | null,
//   urovenNastroja(k) → 'zaklady' | 'podlazie' | 'strecha' | 'nadzemna' (podlažie aj strecha) | null (robí sa na tej, ktorá je otvorená), sediNaUrovni(k, druh úrovne) → bool, vsetkyNastroje() → [nástroj {k, ik, n, popis, skratka}…] (každý raz).
export const REZIMY = [{k: 'stavba', n: 'Stavba', p: 'čo sa na tejto úrovni stavia; úroveň sa vyberá vľavo'}, {k: 'kresba', n: 'Kresba', p: 'čiary, šrafy, kóty, popisy'}, {k: 'upravy', n: 'Úpravy', p: 'posunúť, kopírovať, zrkadliť, otočiť, predĺžiť, odsadiť, rozdeliť'}];
const N = {
  zaklad: ['zaklad', 'Základový pás', 'klikni na stenu; znova klik = zrušiť; Enter = všetky nosné steny podlažia; vpravo prepni na Voľný a kresli od bodu k bodu – od pätky k pásu'],
  patka: ['patka', 'Základová pätka', 'klikni stred; na stĺpe si sadne na jeho os; Enter = pod všetky stĺpy podlažia; číslo, Tab, číslo = presné vzdialenosti; Tab = otočiť'],
  zdoska: ['zdoska', 'Základová doska', 'klikni dovnútra domu = celá doska; alebo dva protiľahlé rohy; šírka, Tab, výška = presný rozmer'],
  stena: ['stena', 'Stena', 'klikaj body steny; začiatok: číslo, Tab, číslo = vzdialenosti od stien; ďalej: číslo + Enter = dĺžka, Tab = koľko ostáva po stenu; Esc ukončí'],
  dstena: ['dstena', 'Drevená stena', 'klikaj body steny; začiatok: číslo, Tab, číslo = vzdialenosti od stien; ďalej: číslo + Enter = dĺžka, Tab = koľko ostáva po stenu; Esc ukončí; dvojklik na hotovú stenu = pohľad na jej rám'],
  okno: ['okno', 'Okno', 'ukáž na stenu a klikni; číslo + Enter = vzdialenosť od bližšej strany; Tab = od druhej; rozmer je vpravo'],
  dvere: ['dvere', 'Dvere', 'ukáž na stenu a klikni; číslo + Enter = vzdialenosť od bližšej strany; Tab = od druhej; Shift + koliesko = pánty'],
  stlp: ['stlp', 'Stĺp', 'klikni stred stĺpa; číslo, Tab, číslo = presné vzdialenosti od stien; Tab = otočiť; Shift + koliesko = iný bod vloženia'],
  nosnik: ['nosnik', 'Nosník', 'klikni začiatok a koniec; na stene sa uloží do nej; s rozostupom ťahaj rad; číslo + Enter = dĺžka, Tab = koľko ostáva po stenu'],
  veniec: ['veniec', 'Veniec', 'klikni na murovanú stenu; znova klik = zrušiť; Enter = všetky nosné steny podlažia; vpravo prepni na Voľný a kresli od bodu k bodu; rozmer a výstuž sú vpravo'],
  preklad: ['preklad', 'Preklad', 'klikni na okno alebo dvere; znova klik = zrušiť; Enter = všetky otvory podlažia; druh sa určí podľa steny alebo vpravo'],
  sdoska: ['sdoska', 'Murovaný strop', 'klikni dovnútra domu = celý strop; alebo dva protiľahlé rohy; šírka, Tab, výška = presný rozmer; železobetón alebo keramický sa vyberá vpravo'],
  strop: ['strop', 'Drevený strop', 'klikni dovnútra domu = celý strop; alebo dva protiľahlé rohy; šírka, Tab, výška = presný rozmer; smer a typ stropníc sú vpravo'],
  otvorStropu: ['otvorStropu', 'Otvor v strope', 'klikni stred schodiska alebo komína; číslo, Tab, číslo = presné vzdialenosti od stien; Tab = otočiť; rozmer je vpravo'],
  komin: ['komin', 'Komín', 'klikni stred komína; číslo, Tab, číslo = presné vzdialenosti od stien; Tab = otočiť; výška nad strechou a výmena sú vpravo'],
  vylez: ['vylez', 'Stropný výlez', 'klikni do stropu alebo medzi väzníky; Tab = otočiť; rozmer je vpravo'],
  oplast: ['oplast', 'Opláštenie', 'klikni na stenu alebo väzník = dosky z tej strany; znova klik = zrušiť; Tab = obe strany; hrúbka, formát a sponky sú vpravo'],
  strecha: ['strecha', 'Strešná rovina', 'klikni dovnútra domu = celý obrys; alebo klikaj vonkajší obrys stien, klik na prvý bod alebo Enter = hotovo; vpravo prepni na Dva rohy; šírka, Tab, výška = presný rozmer'],
  vaznik: ['vaznik', 'Väzník', 'dva kliky zo steny na stenu = jeden väzník; číslo + Enter = dĺžka; vpravo zapni Rad a potom ho ťahaj (číslo + Enter = dĺžka radu)'],
  krov: ['krov', 'Priečna väzba', 'krokvy: dva kliky zo steny na stenu = jedna väzba; vpravo zapni Rad a potom ho ťahaj (číslo + Enter = dĺžka radu)'],
  vaznica: ['vaznica', 'Pozdĺžna väzba', 'väznica a stĺpiky: dva kliky pozdĺž strechy; vpravo zapni Rad a potom ťahaj druhú (číslo + Enter = vzdialenosť)'],
  panel: ['panel', 'Zavetrenie a rebrík', 'zavetrovací väzník: klikni medzi dva väzníky; rebrík: klikni na presah pri štíte; druh sa vyberá vpravo'],
  prut: ['prut', 'Prút', 'klikni dva body v priestore; výšku dá chytený bod alebo číslo vpravo; konce sa dajú orezať po drevo'],
  stresneOkno: ['stresneOkno', 'Strešné okno', 'klikni na plochu strechy; s prichytením sadne medzi krokvy; rozmer a výška spodku sú vpravo'],
  stuzDp: ['stuzDp', 'Stuženie – dolný pás', 'PZDP – ukáž na dolný pás väzníka a Enter = celý rad; alebo klikni prvý a posledný väzník; latka vpravo'],
  stuzDd: ['stuzDd', 'Stuženie – kríže na diagonálach', 'DZDiag – ukáž na diagonálu a Enter = kríže medzi všetkými väzníkmi radu; alebo klikni prvý a posledný väzník'],
  stuzPd: ['stuzPd', 'Stuženie – pozdĺžne diagonál', 'PZDiag – ukáž na diagonálu a Enter = celý rad; alebo klikni prvý a posledný väzník; Tab = latka zvrchu alebo zospodu'],
  stuzHp: ['stuzHp', 'Stuženie – horný pás', 'PZHP – ukáž na horný pás a Enter = celý rad; alebo klikni prvý a posledný väzník; latka ide zospodu pásu'],
  ciara: ['ciara', 'Čiara', 'klikaj body; Enter alebo Esc ukončí'],
  obdlznik: ['obdlznik', 'Obdĺžnik', 'dva protiľahlé rohy; šírka, Tab, výška = presný rozmer'],
  kruh: ['kruh', 'Kruh', 'stred a polomer; číslo + Enter = polomer'],
  obluk: ['obluk', 'Oblúk', 'začiatok, bod na oblúku, koniec'],
  srafa: ['srafa', 'Šrafa', 'klikni dovnútra uzavretej plochy = celá aj s otvormi; inde (alebo po zapnutí obrysu vpravo) klikaj obrys, klik na prvý bod alebo Enter = hotovo'],
  pomocna: ['pomocna', 'Pomocná čiara', 'nekonečná priamka cez dva body'],
  meranie: ['meranie', 'Meranie', 'klikaj body – dĺžka, X, Y a uhol; od troch bodov aj plocha; nič sa nekreslí'],
  kota: ['kota', 'Kóta', 'dva body a poloha, potom ďalšie body; Tab = vodorovná / zvislá / zarovnaná; Esc ukončí reťaz'],
  vyska: ['vyska', 'Výšková kóta', 'bod (hodnota = úroveň podlažia)'],
  kotaU: ['kotaU', 'Uhlová kóta', 'vrchol, dve ramená, poloha oblúka'],
  kotaR: ['kotaR', 'Kóta polomeru', 'stred a bod na obvode'],
  popis: ['popis', 'Popis', 'klikni na prvok – označenie sa napíše samo; druhý klik = miesto textu; Tab = iná časť alebo vlastný text'],
  text: ['text', 'Text', 'bod, napíš text a Enter'],
  posun: ['posun', 'Posunúť', 'vyber prvky, klikni bod odkiaľ a kam; číslo + Enter = vzdialenosť', 'V'],
  kopia: ['kopia', 'Kopírovať', 'vyber prvky, klikni bod odkiaľ; každý ďalší bod = kópia; číslo + Enter = vzdialenosť; počet kópií je vpravo; Esc ukončí', 'C'],
  zrkadlo: ['zrkadlo', 'Zrkadliť', 'vyber prvky, klikni dva body osi', 'Z'],
  otoc: ['otoc', 'Otočiť', 'vyber prvky, klikni stred, potom bod, ktorý sa má otočiť, a kam; alebo stred a uhol + Enter', 'O'],
  predlz: ['predlz', 'Predĺžiť / skrátiť', 'klikni hranicu, potom konce, ktoré majú siahať po ňu; Esc = iná hranica'],
  odsad: ['odsad', 'Odsadiť', 'klikni prvok, ukáž stranu; číslo + Enter = vzdialenosť'],
  rozdel: ['rozdel', 'Rozdeliť', 'klikni prvok v mieste rozdelenia; číslo + Enter = od bližšieho konca'],
};
// miesta s viacerými nástrojmi: [nástroje, názov, ikona]
const MIESTA = {stena: [['stena', 'dstena'], 'Stena', 'stena'], strop: [['sdoska', 'strop'], 'Strop', 'sdoska'], otvorStropu: [['otvorStropu', 'vylez'], 'Otvor v strope', 'otvorStropu'], stuz: [['stuzDp', 'stuzDd', 'stuzPd', 'stuzHp'], 'Stuženie väzníkov', 'stuz'], kota: [['kota', 'vyska', 'kotaU', 'kotaR'], 'Kóty', 'kota']};
const SKUPINY = {
  zaklady: [['zaklad', 'patka', 'zdoska']],
  podlazie: [['stena', 'stlp', 'strop'], ['okno', 'dvere', 'otvorStropu'], ['preklad', 'nosnik', 'veniec', 'komin'], ['oplast']],
  strecha: [['strecha'], ['vaznik', 'panel', 'stuz'], ['krov', 'vaznica', 'prut'], ['stresneOkno', 'oplast']],
  kresba: [['ciara', 'obdlznik', 'kruh', 'obluk'], ['srafa', 'pomocna', 'meranie'], ['kota', 'popis', 'text']],
  upravy: [['posun', 'kopia', 'zrkadlo', 'otoc'], ['predlz', 'odsad', 'rozdel']],
};
const NADZEMNA = new Set(['stlp', 'nosnik', 'komin', 'vylez', 'oplast']), UROVNE = ['zaklady', 'podlazie', 'strecha'];      // na nich krov leží alebo okolo nich ide – dajú sa kresliť aj pri otvorenej streche
const nastroj = k => { const [ik, n, popis, skratka] = N[k]; return {k, ik, n, popis, skratka}; }, ma = (sk, k) => SKUPINY[sk].some(L => L.includes(k)), miesto = k => MIESTA[k] ? {k, ik: MIESTA[k][2], n: MIESTA[k][1], popis: 'druh vyber vedľa; ' + N[MIESTA[k][0][0]][2], nastroje: MIESTA[k][0]} : {...nastroj(k), nastroje: [k]};
export const miestoNastroja = k => Object.keys(MIESTA).find(q => MIESTA[q][0].includes(k)) || k;
export const skupinyMiest = (rezim, uroven) => SKUPINY[rezim === 'stavba' ? uroven : rezim].map(L => L.map(miesto));
export const rezimNastroja = k => { const q = miestoNastroja(k); return ma('kresba', q) ? 'kresba' : ma('upravy', q) ? 'upravy' : N[k] ? 'stavba' : null; };
export const urovenNastroja = k => NADZEMNA.has(k) ? 'nadzemna' : UROVNE.find(u => ma(u, miestoNastroja(k))) || null;
export const sediNaUrovni = (k, druh) => { const u = urovenNastroja(k); return !u || u === druh || u === 'nadzemna' && druh !== 'zaklady'; };
export const vsetkyNastroje = () => Object.keys(N).map(nastroj);
