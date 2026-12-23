// Zoznam nástrojov plochy po režimoch (22. 12. používateľ: „L1 – kapsula s režimami“): jeden zoznam pre dolnú lištu aj príkazové pole.
// Režim má najviac SLOTY nástrojov – lišta má preto vždy rovnakú šírku. Položka: [kľúč, ikona, názov, popis, hotový, skratka?]; popis = krátky návod, kroky oddelené bodkočiarkou (nápoveda ich dá pod seba). Režim: n = názov, p = čo v ňom je.
// Vlastník: tento súbor; zvonka SLOTY, REZIMY, rezimNastroja(k), vsetkyNastroje().
export const SLOTY = 7;
export const REZIMY = [
  // skupiny = na ktorom mieste začína ďalšia skupina (oddelí ju čiarka): konštrukcia | doplnky, v Krove tvar | konštrukcia | doplnky (22. 12. používateľ)
  {k: 'stavba', n: 'Stavba', p: 'steny, stĺpy, otvory, komín', skupiny: [3], N: [
    ['stena', 'stena', 'Stena', 'klikaj body steny; číslo + Enter = dĺžka; Esc ukončí', true], ['stlp', 'stlp', 'Stĺp', 'klikni stred stĺpa; rozmer, otočenie a výška sú vpravo', true], ['nosnik', 'nosnik', 'Nosník', 'klikni začiatok a koniec; na stene sa uloží do nej; s rozostupom ťahaj rad; číslo + Enter = dĺžka', true],
    ['okno', 'okno', 'Okno', 'pripravujeme', false], ['dvere', 'dvere', 'Dvere', 'pripravujeme', false], ['komin', 'komin', 'Komín', 'klikni stred komína; výška nad strechou, odstup od dreva a výmena sú vpravo', true], ['vylez', 'vylez', 'Stropný výlez', 'pripravujeme', false]]},
  {k: 'krov', n: 'Krov', p: 'strešná rovina, väzníky, krokvy, väznice, zavetrenie', skupiny: [1, 5], N: [
    ['strecha', 'strecha', 'Strešná rovina', 'klikaj vonkajší obrys stien; klik na prvý bod alebo Enter = hotovo', true],
    ['vaznik', 'vaznik', 'Väzník', 'čiara zo steny na stenu, potom ťahaj rad; Enter = len jeden kus; číslo + Enter = dĺžka radu', true],
    ['krov', 'krov', 'Priečna väzba', 'krokvy: čiara zo steny na stenu, potom ťahaj rad; Enter = len jeden kus; číslo + Enter = dĺžka radu', true],
    ['vaznica', 'vaznica', 'Pozdĺžna väzba', 'väznica a stĺpiky: čiara pozdĺž strechy, potom ťahaj druhú; Enter = len jeden kus; číslo + Enter = vzdialenosť', true],
    ['panel', 'panel', 'Zavetrenie a rebrík', 'zavetrovací väzník: klikni medzi dva väzníky; rebrík: klikni na presah pri štíte; druh sa vyberá vpravo', true], ['prut', 'prut', 'Prút', 'klikni dva body v priestore; výšku dá chytený bod alebo číslo vpravo; konce sa dajú orezať po drevo', true], ['stresneOkno', 'stresneOkno', 'Strešné okno', 'klikni na plochu strechy; s prichytením sadne medzi krokvy; rozmer a výška spodku sú vpravo', true]]},
  {k: 'kresba', n: 'Kresba', p: 'čiary, tvary, šrafy', N: [
    ['ciara', 'ciara', 'Čiara', 'klikaj body; Enter alebo Esc ukončí', true], ['obdlznik', 'obdlznik', 'Obdĺžnik', 'dva protiľahlé rohy; šírka, Tab, výška = presný rozmer', true],
    ['kruh', 'kruh', 'Kruh', 'stred a polomer; číslo + Enter = polomer', true], ['obluk', 'obluk', 'Oblúk', 'začiatok, bod na oblúku, koniec', true],
    ['srafa', 'srafa', 'Šrafa', 'klikaj obrys; klik na prvý bod alebo Enter = hotovo', true], ['pomocna', 'pomocna', 'Pomocná čiara', 'nekonečná priamka cez dva body', true],
    ['meranie', 'meranie', 'Meranie', 'pripravujeme', false]]},
  {k: 'koty', n: 'Kóty', p: 'kóty, popisy, texty', N: [
    ['kota', 'kota', 'Kóta', 'dva body a poloha, potom ďalšie body; Tab = vodorovná / zvislá / zarovnaná; Esc ukončí reťaz', true], ['vyska', 'vyska', 'Výšková kóta', 'bod (hodnota = úroveň podlažia)', true],
    ['kotaU', 'kotaU', 'Uhlová kóta', 'vrchol, dve ramená, poloha oblúka', true], ['kotaR', 'kotaR', 'Kóta polomeru', 'stred a bod na obvode', true],
    ['popis', 'popis', 'Popis', 'šípka, koleno, napíš text a Enter', true], ['text', 'text', 'Text', 'bod, napíš text a Enter', true]]},
  {k: 'upravy', n: 'Úpravy', p: 'posunúť, kopírovať', N: [
    ['posun', 'posun', 'Posunúť', 'vyber prvky, klikni bod odkiaľ a kam; číslo + Enter = vzdialenosť', true, 'V'], ['kopia', 'kopia', 'Kopírovať', 'vyber prvky, klikni bod odkiaľ; každý ďalší bod = kópia; číslo + Enter = vzdialenosť; Esc ukončí', true, 'C'],
    ['zrkadlo', 'zrkadlo', 'Zrkadliť', 'pripravujeme', false], ['otoc', 'otoc', 'Otočiť', 'pripravujeme', false]]},
];
export const rezimNastroja = k => (REZIMY.find(r => r.N.some(n => n[0] === k)) || {}).k || null;
export const vsetkyNastroje = () => REZIMY.flatMap(r => r.N.map(n => ({k: n[0], ik: n[1], n: n[2], popis: n[3], hotovy: n[4], rezim: r.k})));
