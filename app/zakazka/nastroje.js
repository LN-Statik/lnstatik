// Nástroje plochy: jeden zoznam pre kruh so stĺpcom, spodnú lištu aj príkaz. Kruh má štyri časti – Základy, Stavba a Strecha sú úrovne stavby (model/urovne.js) a v stĺpci majú svoje nástroje, Spoje majú detaily (spoje/rodiny.js); 2D kreslenie a úpravy sú na každej úrovni rovnaké, preto sú stále dole.
//   Poradie je také, ako sa stavia (23. 12. používateľ: „najprv si poskladám hlavné prvky.. potom do nich idem osadiť otvory.. potom dokončím nosníky.. a potom sa ešte pozriem na doplnky“): hlavné prvky | otvory | nosníky a komín | doplnky; v streche strecha | väzníky a ich stuženie | klasický krov | doplnky.
//   Miesto = jedna ikona; keď má viac nástrojov (Stena: murovaná a drevená), vyberá sa medzi nimi druhom v lište nástroja (volbyNastroja.js).
//   N = {kľúč: [názov, popis, skratka?]}; popis = krátky návod, kroky oddelené bodkočiarkou (nápoveda ich dá pod seba). V stĺpci má každé miesto jedno krátke slovo (25. 12. „veľmi krátke, extra výstižné“).
// Vlastník: tento súbor; zvonka CASTI [{k, n (názov), ik (ikona)}…], KOTY [[nástroj, krátky názov]…], skupinyMiest('zaklady' | 'podlazie' | 'strecha' | 'kresba' | 'upravy') → [[{k (miesto, aj ikona), n, kratko, popis, skratka, nastroje: [kľúč…]}…]…], miestoNastroja(k) → miesto, nazovMiesta(miesto), navodNastroja(k) → návod, castNastroja(k) → 'stavba' | 'kresba' | 'upravy' | null,
//   urovenNastroja(k) → 'zaklady' | 'podlazie' | 'strecha' | 'nadzemna' (podlažie aj strecha) | null (robí sa na tej, ktorá je otvorená), sediNaUrovni(k, druh úrovne) → bool, vsetkyNastroje() → [nástroj {k, n, popis, skratka}…] (každý raz).
export const CASTI = [{k: 'zaklady', n: 'Základy', ik: 'zaklady'}, {k: 'stavba', n: 'Stavba', ik: 'stavba'}, {k: 'strecha', n: 'Strecha', ik: 'strechaCast'}, {k: 'spoje', n: 'Spoje', ik: 'spoje'}];      // dookola od spodku
const N = {
  zaklad: ['Základový pás', 'klikni na stenu; znova klik = zrušiť; Enter = všetky nosné steny podlažia; Voľný sa kreslí od bodu k bodu – od pätky k pásu'],
  patka: ['Základová pätka', 'klikni stred; na stĺpe si sadne na jeho os; Enter = pod všetky stĺpy podlažia; číslo, Tab, číslo = presné vzdialenosti; Tab = otočiť'],
  zdoska: ['Základová doska', 'klikni dovnútra domu = celá doska; alebo dva protiľahlé rohy; šírka, Tab, výška = presný rozmer'],
  stena: ['Stena', 'klikaj body steny; začiatok: číslo, Tab, číslo = vzdialenosti od stien; ďalej: číslo + Enter = dĺžka, Tab = koľko ostáva po stenu; Esc ukončí'],
  dstena: ['Drevená stena', 'klikaj body steny; začiatok: číslo, Tab, číslo = vzdialenosti od stien; ďalej: číslo + Enter = dĺžka, Tab = koľko ostáva po stenu; Esc ukončí; dvojklik na hotovú stenu = pohľad na jej rám'],
  okno: ['Okno', 'ukáž na stenu a klikni; číslo + Enter = vzdialenosť od bližšej strany; Tab = od druhej'],
  dvere: ['Dvere', 'ukáž na stenu a klikni; číslo + Enter = vzdialenosť od bližšej strany; Tab = od druhej; Shift + koliesko = pánty'],
  stlp: ['Stĺp', 'klikni stred stĺpa; číslo, Tab, číslo = presné vzdialenosti od stien; Tab = otočiť; Shift + koliesko = iný bod vloženia'],
  nosnik: ['Nosník', 'klikni začiatok a koniec; na stene sa uloží do nej; s rozostupom ťahaj rad; číslo + Enter = dĺžka, Tab = koľko ostáva po stenu'],
  veniec: ['Veniec', 'klikni na murovanú stenu; znova klik = zrušiť; Enter = všetky nosné steny podlažia; Voľný sa kreslí od bodu k bodu'],
  preklad: ['Preklad', 'klikni na okno alebo dvere; znova klik = zrušiť; Enter = všetky otvory podlažia; druh sa určí podľa steny'],
  sdoska: ['Murovaný strop', 'klikni dovnútra domu = celý strop; alebo dva protiľahlé rohy; šírka, Tab, výška = presný rozmer'],
  strop: ['Drevený strop', 'klikni dovnútra domu = celý strop; alebo dva protiľahlé rohy; šírka, Tab, výška = presný rozmer; smer stropníc je v nastaveniach prvku'],
  otvorStropu: ['Otvor v strope', 'klikni stred schodiska alebo komína; číslo, Tab, číslo = presné vzdialenosti od stien; Tab = otočiť'],
  komin: ['Komín', 'klikni stred komína; číslo, Tab, číslo = presné vzdialenosti od stien; Tab = otočiť; výška nad strechou a výmena sú v nastaveniach prvku'],
  vylez: ['Stropný výlez', 'klikni do stropu alebo medzi väzníky; Tab = otočiť'],
  oplast: ['Opláštenie', 'klikni na stenu alebo väzník = dosky z tej strany; znova klik = zrušiť; Tab = obe strany; formát a sponky sú v nastaveniach prvku'],
  strecha: ['Strešná rovina', 'klikni dovnútra domu = celý obrys; alebo klikaj vonkajší obrys stien, klik na prvý bod alebo Enter = hotovo; dva rohy sa zapnú v nastaveniach prvku; šírka, Tab, výška = presný rozmer'],
  vaznik: ['Väzník', 'dva kliky zo steny na stenu = jeden väzník; číslo + Enter = dĺžka; dole zvoľ rozostup a potom ťahaj rad (číslo + Enter = dĺžka radu)'],
  krov: ['Priečna väzba', 'krokvy: dva kliky zo steny na stenu = jedna väzba; dole zvoľ rozostup a potom ťahaj rad (číslo + Enter = dĺžka radu)'],
  vaznica: ['Pozdĺžna väzba', 'väznica a stĺpiky: dva kliky pozdĺž strechy; dole zvoľ rozostup a potom ťahaj druhú (číslo + Enter = vzdialenosť)'],
  panel: ['Zavetrenie a rebrík', 'zavetrovací väzník: klikni medzi dva väzníky; rebrík: klikni na presah pri štíte'],
  prut: ['Prút', 'klikni dva body v priestore; výšku dá chytený bod alebo číslo v nastaveniach prvku; konce sa dajú orezať po drevo'],
  stresneOkno: ['Strešné okno', 'klikni na plochu strechy; s prichytením sadne medzi krokvy; výška spodku je v nastaveniach prvku'],
  stuzDp: ['Stuženie – dolný pás', 'PZDP – ukáž na dolný pás väzníka a Enter = celý rad; alebo klikni prvý a posledný väzník'],
  stuzDd: ['Stuženie – kríže na diagonálach', 'DZDiag – ukáž na diagonálu a Enter = kríže medzi všetkými väzníkmi radu; alebo klikni prvý a posledný väzník'],
  stuzPd: ['Stuženie – pozdĺžne diagonál', 'PZDiag – ukáž na diagonálu a Enter = celý rad; alebo klikni prvý a posledný väzník; Tab = latka zvrchu alebo zospodu'],
  stuzHp: ['Stuženie – horný pás', 'PZHP – ukáž na horný pás a Enter = celý rad; alebo klikni prvý a posledný väzník; latka ide zospodu pásu'],
  ciara: ['Čiara', 'klikaj body; Enter alebo Esc ukončí'],
  obdlznik: ['Obdĺžnik', 'dva protiľahlé rohy; šírka, Tab, výška = presný rozmer'],
  kruh: ['Kruh', 'stred a polomer; číslo + Enter = polomer'],
  obluk: ['Oblúk', 'začiatok, bod na oblúku, koniec'],
  srafa: ['Šrafa', 'klikni dovnútra uzavretej plochy = celá aj s otvormi; inde (alebo po zapnutí obrysu v nastaveniach prvku) klikaj obrys, klik na prvý bod alebo Enter = hotovo'],
  pomocna: ['Pomocná čiara', 'nekonečná priamka cez dva body'],
  meranie: ['Meranie', 'klikaj body – dĺžka, X, Y a uhol; od troch bodov aj plocha; nič sa nekreslí'],
  kota: ['Kóta', 'dva body a poloha, potom ďalšie body; Tab = vodorovná / zvislá / zarovnaná; Esc ukončí reťaz'],
  vyska: ['Výšková kóta', 'bod (hodnota = úroveň podlažia)'],
  kotaU: ['Uhlová kóta', 'vrchol, dve ramená, poloha oblúka'],
  kotaR: ['Kóta polomeru', 'stred a bod na obvode'],
  popis: ['Popis', 'klikni na prvok – označenie sa napíše samo; druhý klik = miesto textu; Tab = iná časť alebo vlastný text'],
  text: ['Text', 'bod, napíš text a Enter'],
  posun: ['Posunúť', 'vyber prvky, klikni bod odkiaľ a kam; číslo + Enter = vzdialenosť', 'V'],
  kopia: ['Kopírovať', 'vyber prvky, klikni bod odkiaľ; každý ďalší bod = kópia; číslo + Enter = vzdialenosť; počet kópií zvoľ dole; Esc ukončí', 'C'],
  zrkadlo: ['Zrkadliť', 'vyber prvky, klikni dva body osi', 'Z'],
  otoc: ['Otočiť', 'vyber prvky, klikni stred, potom bod, ktorý sa má otočiť, a kam; alebo stred a uhol + Enter', 'O'],
  predlz: ['Predĺžiť / skrátiť', 'klikni hranicu, potom konce, ktoré majú siahať po ňu; Esc = iná hranica'],
  odsad: ['Odsadiť', 'klikni prvok, ukáž stranu; číslo + Enter = vzdialenosť'],
  rozdel: ['Rozdeliť', 'klikni prvok v mieste rozdelenia; číslo + Enter = od bližšieho konca'],
};
export const KOTY = [['kota', 'Kóta'], ['vyska', 'Výšková'], ['kotaU', 'Uhlová'], ['kotaR', 'Polomer']];      // krátke názvy do lišty nástroja
// miesta s viacerými nástrojmi: [nástroje, názov]
const MIESTA = {stena: [['stena', 'dstena'], 'Stena'], strop: [['sdoska', 'strop'], 'Strop'], otvorStropu: [['otvorStropu', 'vylez'], 'Otvor v strope'], stuz: [['stuzDp', 'stuzDd', 'stuzPd', 'stuzHp'], 'Stuženie väzníkov'], kota: [KOTY.map(q => q[0]), 'Kóty']};
const KRATKO = {zaklad: 'Pás', patka: 'Pätka', zdoska: 'Doska', otvorStropu: 'Otvor', oplast: 'Plášť', strecha: 'Rovina', panel: 'Rebrík', stuz: 'Kríže', krov: 'Krokva', vaznica: 'Väznica', stresneOkno: 'Okno'};      // kde sa celý názov do stĺpca nezmestí
const SKUPINY = {
  zaklady: [['zaklad', 'patka', 'zdoska']],
  podlazie: [['stena', 'stlp', 'strop'], ['okno', 'dvere', 'otvorStropu'], ['preklad', 'nosnik', 'veniec', 'komin'], ['oplast']],
  strecha: [['strecha'], ['vaznik', 'panel', 'stuz'], ['krov', 'vaznica', 'prut'], ['stresneOkno', 'oplast']],
  kresba: [['ciara', 'obdlznik', 'kruh', 'obluk'], ['srafa', 'pomocna', 'meranie'], ['kota', 'popis', 'text']],
  upravy: [['posun', 'kopia', 'zrkadlo', 'otoc'], ['predlz', 'odsad', 'rozdel']],
};
const NADZEMNA = new Set(['stlp', 'nosnik', 'komin', 'vylez', 'oplast']), UROVNE = ['zaklady', 'podlazie', 'strecha'];      // na nich krov leží alebo okolo nich ide – dajú sa kresliť aj pri otvorenej streche
const nastroj = k => { const [n, popis, skratka] = N[k]; return {k, n, popis, skratka}; }, ma = (sk, k) => SKUPINY[sk].some(L => L.includes(k)), miesto = k => ({...(MIESTA[k] ? {k, n: MIESTA[k][1], popis: 'druh vyber dole; ' + N[MIESTA[k][0][0]][1], nastroje: MIESTA[k][0]} : {...nastroj(k), nastroje: [k]}), kratko: KRATKO[k] || nazovMiesta(k)});
export const miestoNastroja = k => Object.keys(MIESTA).find(q => MIESTA[q][0].includes(k)) || k;
export const nazovMiesta = k => MIESTA[k] ? MIESTA[k][1] : N[k] ? N[k][0] : '';
export const navodNastroja = k => { const t = N[k] ? N[k][1] : ''; return t && t[0].toUpperCase() + t.slice(1); };
export const skupinyMiest = sk => SKUPINY[sk].map(L => L.map(miesto));
export const castNastroja = k => { const q = miestoNastroja(k); return ma('kresba', q) ? 'kresba' : ma('upravy', q) ? 'upravy' : N[k] ? 'stavba' : null; };
export const urovenNastroja = k => NADZEMNA.has(k) ? 'nadzemna' : UROVNE.find(u => ma(u, miestoNastroja(k))) || null;
export const sediNaUrovni = (k, druh) => { const u = urovenNastroja(k); return !u || u === druh || u === 'nadzemna' && druh !== 'zaklady'; };
export const vsetkyNastroje = () => Object.keys(N).map(nastroj);
