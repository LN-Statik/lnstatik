// Zoznam nástrojov plochy po režimoch (22. 12. používateľ: „L1 – kapsula s režimami“): jeden zoznam pre dolnú lištu aj príkazové pole.
// Režim má najviac SLOTY nástrojov – lišta má preto vždy rovnakú šírku. Položka: [kľúč, ikona, názov, popis, hotový].
// Vlastník: tento súbor; zvonka SLOTY, REZIMY, rezimNastroja(k), vsetkyNastroje().
export const SLOTY = 7;
export const REZIMY = [
  // skupiny = na ktorom mieste začína ďalšia skupina (oddelí ju čiarka): konštrukcia | doplnky, v Krove tvar | konštrukcia | doplnky (22. 12. používateľ)
  {k: 'stavba', n: 'Stavba', skupiny: [3], N: [
    ['stena', 'stena', 'Stena', 'klikaj body osi; Esc ukončí; číslo + Enter = dĺžka', true], ['stlp', 'stlp', 'Stĺp', 'pripravujeme', false], ['nosnik', 'nosnik', 'Nosník', 'pripravujeme', false],
    ['okno', 'okno', 'Okno', 'pripravujeme', false], ['dvere', 'dvere', 'Dvere', 'pripravujeme', false], ['komin', 'komin', 'Komín', 'pripravujeme', false], ['vylez', 'vylez', 'Stropný výlez', 'pripravujeme', false]]},
  {k: 'krov', n: 'Krov', skupiny: [1, 5], N: [
    ['strecha', 'strecha', 'Strešná rovina', 'klikaj vonkajší obrys stien; klik na prvý bod alebo Enter = hotovo', true],
    ['vaznik', 'vaznik', 'Väzník', 'čiara zo steny na stenu, potom ťahaj rad; Enter = len jeden; číslo + Enter = dĺžka radu', true],
    ['krov', 'krov', 'Priečna väzba', 'krokvy: čiara zo steny na stenu, potom ťahaj rad; Enter = len jedna; číslo + Enter = dĺžka radu', true],
    ['vaznica', 'vaznica', 'Pozdĺžna väzba', 'väznica a stĺpiky: čiara pozdĺž strechy, potom ťahaj druhú; Enter = len jedna; číslo + Enter = vzdialenosť', true],
    ['prut', 'prut', 'Prút', 'pripravujeme', false], ['stresneOkno', 'stresneOkno', 'Strešné okno', 'pripravujeme', false]]},
  {k: 'kresba', n: 'Kresba', N: [
    ['ciara', 'ciara', 'Čiara', 'klikaj body; Enter, Esc alebo pravé tlačidlo ukončí', true], ['obdlznik', 'obdlznik', 'Obdĺžnik', 'dva protiľahlé rohy (šírka, Tab, výška)', true],
    ['kruh', 'kruh', 'Kruh', 'stred a polomer (alebo číslo)', true], ['obluk', 'obluk', 'Oblúk', 'začiatok, bod na oblúku, koniec', true],
    ['srafa', 'srafa', 'Šrafa', 'klikaj obrys; klik na prvý bod alebo Enter = hotovo', true], ['pomocna', 'pomocna', 'Pomocná čiara', 'nekonečná priamka cez dva body', true],
    ['meranie', 'meranie', 'Meranie', 'pripravujeme', false]]},
  {k: 'koty', n: 'Kóty', N: [
    ['kota', 'kota', 'Kóta', 'dva body, poloha (vodorovná, zvislá alebo zarovnaná podľa ťahu; Tab prepne), potom ďalšie body; Esc ukončí reťaz', true], ['vyska', 'vyska', 'Výšková kóta', 'bod (hodnota = úroveň podlažia)', true],
    ['kotaU', 'kotaU', 'Uhlová kóta', 'vrchol, dve ramená, poloha oblúka', true], ['kotaR', 'kotaR', 'Kóta polomeru', 'stred a bod na obvode', true],
    ['popis', 'popis', 'Popis', 'šípka, koleno, napíš text a Enter', true], ['text', 'text', 'Text', 'bod, napíš text a Enter', true]]},
  {k: 'upravy', n: 'Úpravy', N: [
    ['posun', 'posun', 'Posunúť', 'vybraté prvky (V) – bod odkiaľ, bod kam; číslo + Enter = vzdialenosť', true], ['kopia', 'kopia', 'Kopírovať', 'vybraté prvky (C) – bod odkiaľ, potom každý bod = ďalšia kópia; číslo + Enter = vzdialenosť; Esc ukončí', true],
    ['zrkadlo', 'zrkadlo', 'Zrkadliť', 'pripravujeme', false], ['otoc', 'otoc', 'Otočiť', 'pripravujeme', false]]},
];
export const rezimNastroja = k => (REZIMY.find(r => r.N.some(n => n[0] === k)) || {}).k || null;
export const vsetkyNastroje = () => REZIMY.flatMap(r => r.N.map(n => ({k: n[0], ik: n[1], n: n[2], popis: n[3], hotovy: n[4], rezim: r.k})));
