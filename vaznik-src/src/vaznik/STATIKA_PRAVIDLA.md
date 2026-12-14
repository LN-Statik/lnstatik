# Naučené pravidlá – Statika (Väzník)

Rovnaký princíp ako pri spojoch (SPOJE_PRAVIDLA.md), ale s VEĽKÝM DÔRAZOM NA SPRÁVNOSŤ.
Pred akoukoľvek zmenou v `statika.js` / `statui.js` si tento súbor prečítaj. Každú pripomienku používateľa aj vlastné zistenie zapíš sem (s dátumom).

## 0. Zásady správnosti (najvyššia priorita)
- Kontrolovateľnosť je priorita č. 1 (používateľ 30. 11.): každé číslo musí byť dohľadateľné – vstup → vzorec → článok normy → výsledok, zobrazené na liste A4.
- Každá hodnota z normy má pri sebe článok / tabuľku (EN 1990, EN 1991-1-1, -1-3, -1-4, EN 1995-1-1 + SK NA). Hodnoty, ktoré nie sú overené v norme, sú označené „OVERIŤ“ a dajú sa prepísať v programe – nikdy sa nevydávajú za overené.
- Nič si nedomýšľať: keď chýba vstup (lokalita, kategória terénu, výška budovy, krytina), program to povie a použije zjavne označenú predvolenú hodnotu.
- Jednotky jednotne: mm, kN (E v kN/mm², M v kNm, plošné zaťaženie kN/m²). Pri každom výpočte kontrolovať rozmer.
- Bezpečná strana: pri pochybnosti voliť konzervatívnejší predpoklad a napísať to.
- Výsledky sú PREDBEŽNÉ / orientačné, kým ich neoverí statik – v UI aj na liste to musí byť jasné.

## 1. Povinné kontroly pri každej zmene (overiť číselne, nie odhadom)
- Rovnováha: Σ reakcií = Σ zaťaženia pre každý zaťažovací stav a väzník (tolerancia ≤ 0,5 %).
- Ručný prepočet aspoň jedného prostého prípadu (prostý nosník q·L²/8, q·L/2) – program musí dať to isté.
- Plochy: Σ zaťažovacích plôch všetkých prútov = plocha strechy (v sklone aj pôdoryse).
- Vietor: súčet plôch oblastí F…N = plocha danej roviny; zóny podľa e = min(b, 2h).
- Kombinácie: koeficienty γ a ψ vypísané pri každej kombinácii.
- Zmena nesmie potichu zmeniť výsledky iných zákaziek – porovnať pred/po (25WW22, 25ZK046) a rozdiely vysvetliť.

## 2. Model (aktuálny stav)
- Geometria: roviny strechy z Pamiru (pôdorys) + rovina cez horné pásy; budova: rozmery, výška nad terénom.
- Zaťažovacie stavy: G vlastná tiaž (v sklone), Gc podhľad (na dolnom páse), S sneh EN 1991-1-3, W vietor EN 1991-1-4 (4 smery, oblasti F…N, cpe,10, cpi); W−/W+.
- Vrstvy vlastnej tiaže v nastaveniach (kN/m² orientačné, prepíše používateľ).
- Zaťažovacie plochy: bunky 100×100 mm, každá patrí najbližšiemu prútu horného pásu (v pôdoryse).
- Prútový model väzníka: osi prútov z Pamiru, pásy rámové (spojité), výplň kĺbová.
- Podpery: prvá pomúrnica kĺb, ostatné posuvné; stena bez spoja „ul“ tiež podpera; koniec bez podpery leží na väzníku, ktorý ho kríži; samostatný prvok (krokva, väznica) = prostý nosník.
- Zavesenie na nosnom väzníku = zvislá podpera; jej reakcia ide do nosného ako bremeno (najprv sa riešia zavesené).
- Tlak (+) do strechy, sanie (−) von, kolmo na prút.
- Kombinácie EN 1990 (6.10, STR) → zdvih a tlak na každej podpere, porovnanie s únosnosťou spoja.

## 2b. Zadanie statiky v appke (14. 12., `statzat.js`)
- Hlavička v statike: Projekt · Prvky · Zaťažovacie stavy · Kombinácie · Tlač (namiesto Spoje · Sklad · Protokoly).
- Projekt: normy, snehová / veterná oblasť (zo zákazky), kategória terénu (III – OVERIŤ), nadmorská výška (zadať), výška budovy (z modelu od spodku stien), trieda prevádzky (2 – OVERIŤ), trieda následkov (CC2 – OVERIŤ), materiál (C24). Ukladá sa pri zákazke (SPS.SP.proj).
- Prvky: druhy prvkov v zákazke – počet, typy, prierezy z IFC, materiál (z exportu / Projektu, dá sa zmeniť; SPS.SP.mat).
- Zaťažovacie stavy prednastavené podľa druhu prvku („zaťažovacie stavy chcem mať podľa typu prvkov – prednastavené“): G0 vlastná tiaž (auto, celé prvky), G1 strešný plášť (DEAD_LOAD_ROOF, horný pás prvkov v streche), G2 podhľad (DEAD_LOAD_CEILING, dolný pás V/N/PN/T), S1 sneh (SNOW_LOAD), W1 vietor (WIND_LOAD) – hodnoty z exportu strechy, všetko sa dá zmeniť; vlastné stavy C1… Ručné zaťaženia v lište: bodová sila v uzle (kN), spojité na prút (kN/m), smer zvislo / kolmo na prút, zmazať. Na modeli aktívny stav ako na výstupe výpočtu väzníka: priesvitná plocha nad prútom s obrysom a čiarovými šípkami s hrotom (smer pôsobenia; nie kužele – 14. 12.), hodnota (kN/m², kN/m, kN) pri ploche; pri vybranom prvku len jeho zaťaženie (plne, hodnoty), bez výberu celá strecha jemne (farba podľa druhu stavu, mierka Zaťaženie). SPS.SP.zat.
- Zaťaženie v lište (14. 12.): nástroje ikonkami (bodová sila, spojité na prút, zmazať); zobrazenie Všetky / Druh (druh vybraného prvku alebo klik na druh v legende) / Prvok (len vybraný). Klik na ručné zaťaženie (bez nástroja) ho vyberie (modro) – úprava hodnoty, smeru (zvislo / kolmo na prút) a pri spojitom rozsahu pôsobenia od – do v mm od začiatku prúta, zmazať. Plošné zaťaženie stavu sa mení v tabuli Zaťažovacie stavy.
- Úprava zaťaženia (14. 12., 2. verzia – „neviem si kliknúť na zaťaženie a upraviť, odkiaľ kam má ísť… dosť podrobne“): klik vyberie aj plošné zaťaženie zo stavu na prúte (úprava len na tomto prúte – SPS.SP.zat.ovr[stav|prvok|prút]; Podľa stavu / Nepôsobí tu). Kartička: hodnota (rovnomerné / lichobežník začiatok–koniec), smer (zvislo, kolmo na prút, X, Y), vzťahuje sa na dĺžku prúta / pôdorys (sneh predvolene pôdorys), pôsobí od – do mm s posuvníkmi a rýchlymi voľbami (celý prút, 1. / 2. polovica), použiť aj na celý prvok / všetky prvky druhu (rovnaký prút); ručné aj kopírovať do iného stavu a zmazať; bodová sila v uzle alebo na prúte vo vzdialenosti x mm.
- Úprava prvku (14. 12. „klik prvok len vyznačí, niekde možnosť Upraviť… prispôsob vzhľad, aby sa dobre pracovalo, potom ukončím zmeny“ – bez modelára): klik = len výber; v lište „Upraviť V5“ → pohľad kolmo na rovinu prvku na celú šírku, ostatné prvky silno stlmené, popisy uzlov / prútov, aktívne nástroje zaťaženia a výber / úprava zaťaženia (len na upravovanom prvku, aj keď je pred ním iný); rozsah tento prvok / všetky prvky rovnakého typu (tm – nové zaťaženie aj úpravy sa prenášajú, skupina grp); „Ukončiť úpravy“ vráti pohľad. Do úpravy aj dvojklikom na prvok (14. 12.); dvojklik na iný prvok počas úpravy = prepnúť naň (pohľad sa potom vráti na pôvodný). Mimo úprav sa zaťaženie nepridáva ani nevyberá. Kartička úpravy zaťaženia vpravo hore.
- Vlastnosti v úprave (14. 12. „v úpravách na ľavej strane lištu… vyberiem spodný pás a bude tam niečo ako v SCII“): vľavo panel (hore aj dole rovnaká medzera). Bez výberu prútu: prvok (druh, počet rovnakých, prúty, uzly, rozpätie, výška, prierezy, materiál). Klik na prút (zásah do reziva má prednosť pred zaťažením, inak bližšia os) → Prútový prvok B#: úloha (horný / dolný pás / výplň), prierez, materiál (iný ako pre druh), dĺžka, sklon, uzly, kĺby na koncoch (predvolené pás tuhý, výplň kĺb), vzperné dĺžky y/z (predvolené = dĺžka prúta – OVERIŤ), excentricity ey/ez (0), poznámka. Uložené v `SPS.SP.memb['prvok|prút']`; pri „všetky rovnakého typu“ na rovnaký prút všetkých prvkov typu. Výpočet ich zatiaľ nepoužíva (nie je riešič).
- Výber v úprave (14. 12.): uzol má prednosť (tesne pri bode), potom zaťaženie – klik do plochy zaťaženia vyberie zaťaženie, prút len v tesnom okolí osi (0,35 × bežnej tolerancie).
- Rozsah úprav (14. 12. „zmeny na všetkých rovnakých prvkoch – len ak je N5 5 ks, nie že N1 a N5 majú rovnaký spodný pás“): predvolene „všetky {typ}“ = len prvky s rovnakým označením (tm); „tento prvok“ zostáva na výber.
- Podpery (14. 12.): nástroj Podpera v lište (klik na uzol) s predvoľbami Pevný kĺb / Posuvný kĺb / Vetknutie / Pružná; v paneli uzla 3 posuny + 3 pootočenia, každé voľný / tuhý / pružný (tuhosť kN/m, kNm/rad zadá používateľ – bez predvolenej). Osi: X pozdĺž prvku, Y kolmo na rovinu prvku, Z zvislo. SPS.SP.sup. Symbol pod uzlom (zelený), mierka „podpery“.
- Prierez (14. 12. „nastavenia prierezu – typ, rozmery s obrázkom, charakteristiky, trieda a vlastnosti“): okno Prierez – obdĺžnik / zdvojený obdĺžnik / kruh, rozmery, obrázok s osami, A, Iy, Iz, Wy, Wz, iy, iz, It (≈ β·h·b³), vlastná tiaž; trieda C14–C30 (EN 338:2016 tab. 1), GL24h–GL32h (EN 14080 tab. 5), γM (EN 1995-1-1 tab. 2.3) – všetko OVERIŤ. memb.sec, memb.mat.
- Popisy: voľby Vzperné dĺžky (Lcr, resp. Ly · Lz) a Prierezy na prútoch upravovaného prvku; zmenené hodnoty tyrkysovo.
- Vietor ako zaťažovací panel (14. 12. „na väzníku sa to neobjavilo… nedávaj roviny na hornú hranu… ako SCIA zaťažovací panel“): roviny strechy preložené osami horných pásov (analytický model), blízke vrcholy rovín (do 200 mm) zlúčené → spoločné hrany. Na horný pás spojité zaťaženie po úsekoch podľa oblasti: q = qp · cpe,10 · zaťažovacia šírka (polovica vzdialeností k susedným rovnobežným strešným prvkom, inak jedna vzdialenosť; OVERIŤ). cpe: sanie (menšia) / tlak (väčšia) – voľba pri Vetre. Sanie = šípky z druhej strany prúta. Zaťažovacia šírka v paneli prvku.
- Oblasti vetra (14. 12.): pri stave Vietor sa ukážu samé, dajú sa vypnúť (Oblasti); v úprave len roviny upravovaného prvku a slabšie.
- Report statiky (14. 12. „poskladať report ako v SCII… len to, čo patrí do reportu, nič zo spojov či protokolov“): Tlač v režime väzník = skladač reportu (`statreport.js`) – vľavo obsah (poradie ↑↓, odobrať, nastavenie kapitoly: nadpis, prvok, smer vetra, pohľad), ponuka kapitol (titulná strana, údaje projektu, pohľad na model, prvky, prierezy, materiály, podpery, zaťažovacie stavy, ručné zaťaženia, vietor – oblasti, kombinácie, prvok – detail, text); vpravo strany A4 (tabuľky sa delia po riadkoch s hlavičkou). Uložené v SPS.SP.rep; obrázok modelu = len poloha kamery, vytvorí sa pri zobrazení.
- Pás prepínačov zobrazenia vpravo (14. 12., „ako to má riešené SCIA“): Zaťaženie, Uzly, Popisy, Steny a stĺpy, Pomúrnica, Mriežka (zapnuté = modrý pásik), dole Celá strecha do pohľadu. Uzly / Popisy / Vrstvy už nie sú v spodnej lište. Šípka na boku pásu ho rozbalí: pri každej položke názov a mierka (Zaťaženie, Uzly, Popisy, Prúty, Vnútorné sily), pod Zaťažením Všetky / Druh / Prvok a Hodnoty, pod Popismi Prvky / Uzly N / Prúty B (voľby sa pamätajú – lnsm_ana_opt). Popisy = len názvy prvkov, uzly, prúty; hodnoty zaťaženia majú vlastnú voľbu, vlastná tiaž bez textu (14. 12.).
- V statike sa modelár spoja neotvára. Vybraný prvok v Čiarach sýto modrý a hrubší, nad zaťažením. Farby prútov sýte; stlmenie podľa zobrazenia: Prvok – všetko okrem vybraného slabo, Druh – všetko okrem toho druhu slabo, Všetky – nič (Rezivo aj Čiary).
- Kombinácie: automaticky zo stavov – EN 1990 rov. 6.10 (STR), γG 1,35 / 1,0, γQ 1,5 (tab. A1.2(B)), ψ sneh 0,5 / 0,2 / 0, vietor 0,6 / 0,2 / 0 (tab. A1.1); SK NA (6.10a/b) OVERIŤ.

- Cieľ pre čiarovú verziu s výsledkami (14. 12., obrázok od používateľa): pohľad na jeden väzník v jeho rovine (2D), svetlé pozadie, mierka v mm hore a vľavo; prúty ako čiary s uzlami, zaťažovacie plochy pri pásoch, spojité zaťaženie šrafované, priebehy síl farebne (N / V / M) s hodnotami pri uzloch a prútoch, deformovaný tvar, reakcie. Príde s výpočtom (etapa 3–4).

- Oblasti vetra na streche (14. 12., `statvietor.js`, prevzaté z archívnej statiky 30. 11.): pri aktívnom stave druhu vietor (alebo zapnutých Oblastiach v páse vpravo) farebné oblasti F, G, H, I, J, L, M, N na rovinách strechy (plochy z IFC + rovina cez horné pásy), písmeno a cpe,10 (sanie / tlak), šípka smeru vetra; smer +X / −X / +Y / −Y; e = min(b; 2h), h od spodku stien. Rozdelenie zjednodušené podľa obr. 7.8 / 7.9 a cpe,10 podľa tab. 7.4a / 7.5 (θ = 0°) – OVERIŤ. Farby bez oranžovej.

## 3. Hodnoty označené na overenie (OVERIŤ v norme)
- EN 1991-1-4 tab. 7.5 (valbová strecha), θ = 0°, cpe,10 podľa sklonu.
- Rozdelenie oblastí vetra – zjednodušené podľa obr. 7.9.

## 4. UI statiky (od používateľa)
- Len 3D (ako SCIA): dole lišta Zaťaženie / Reakcie / N / V / M / Priehyb / σ / Model / ozubené koliesko; vľavo zaťažovacie stavy a kombinácie.
- Model: drevo skryté, väzníky farebne podľa úlohy, symboly podpier, legenda – musí vysvetliť, ako strecha funguje.
- Podklady a správa na liste A4 (vpravo hore).
- 14. 12. Analytický model (zatiaľ len zobrazenie, bez výpočtu): symbol statiky vedľa 3D v hlavičke (štandardne vypnutý). Zapnutý: model ostáva, vybraný prvok sa ukáže ako osi prútov z IFC (pásy modro, výplň sivo), uzly (koniec osi pritiahnutý na os susedného prúta do 120 mm, zlúčenie do 30 mm – OVERIŤ pri výpočte) a podpery (miesta, kde prvok leží: ul / vv / kv). Dole namiesto Plné / Spojovací lišta statiky: Vybraný prvok / Celá strecha · Uzly · Podpery.
- 14. 12. (2. verzia, „ako SCIA“): prúty = tenké čiary s rovnakou hrúbkou na obrazovke (pásy tmavomodré hrubšie, výplň sivá), uzly = body (koniec pásu → priesečník s osou druhého pásu; koniec výplne → kolmý priemet na os najbližšieho pásu; konce do 150 mm = jeden uzol na osi pásu – 14. 12. „spájanie pri hornom páse nie je dobre“; OVERIŤ excentricitu pri výpočte), podpery = ihlan s podložkou, Popisy N1… / B1… (voľba). Spojovací materiál a popis prvku pri myši sa v analytickom zobrazení nekreslia. V režime väzník (14. 12. „už nemám vidieť drevené prvky a textúry – tvar strechy ako v statickom programe“): drevo, steny a pomúrnica skryté, celá strecha; tmavé pozadie s mriežkou 1 m v počiatku 0,0 na spodku stien (14. 12. „v nule je spodok steny“ – rovina = najčastejší zb stien; nevýrazná) a osami X / Y / Z v počiatku. Rezivo (predvolené – skutočné prvky farbou dreva bez textúr, jemné hrany) / Čiary (analytický model: farba podľa druhu prvku – V drevo, N mätová, PN ružovočervená, K levanduľová, NK žltá, UK tyrkysová, W ružová, O sivá, T limetková; legenda nad lištou, druh vybraného prvku tučne s názvom prvku, ostatné stlmené – 14. 12., uzly biele body – štandardne zapnuté); budova pod strechou ostáva (steny a stĺpy priesvitné sivé s obrysom, pomúrnica plná teplá sivá – „chcem vidieť, kam to budem podopierať“); vybraný prvok modro, ostatné stlmené na ~22 % (14. 12.: „ten jeden prvok dobre vidieť oproti ostatným“); mierky Uzol, Prúty, Popisy, Vnútorné sily. Otáčanie v statike: otočný bod = najbližší prvok v okolí kurzora (±6 px), inak bod na lúči kurzora najbližší k stredu modelu. V statike bez knižnice detailov a bez nástrojov 3D vľavo dole – jedna lišta: Rezivo / Čiary · (Uzly) · Popisy · Vrstvy (steny a stĺpy, pomúrnica, mriežka) · Mierky. Podpery sa zatiaľ nekreslia (14. 12. používateľ: „podpery zatiaľ nebudeš riešiť“). Hlavička: prepínač na 3 rovnaké časti 2D · 3D · väzník (statika); 3D vypne statiku. Mierky (lišta → Mierky): uzol, podpera, popisy, vnútorné sily (pre budúci výpočet), 25–400 %, pamätá sa v prehliadači (`lnsm_ana_sc`).
- 2. 12. Vybraný väzník ako v SCIA: pohľad presne spredu takmer bez perspektívy (úzky uhol kamery), na celú šírku; spojité zaťaženie = pás nad prútom s hustými šípkami (tlak k prútu, sanie od prútu), popis len pri zmene hodnoty; M a V po dĺžke prúta (parabola pri spojitom zaťažení).

## 5. Poučenia z ladenia
- 14. 12.: `Math.sqrt(ray.distanceSqToSegment(…))` dáva NaN pri zásahu presne do osi (malé záporné číslo) → vždy `Math.max(0, …)`. Test: puppeteer `console.warn` má typ 'warn', test zbiera len 'error' – ladiaci výpis cez console.error.
- 2. 12. Diagram M mal na konci j prúta opačné znamienko (ef.Mi a ef.Mj sú v rovnakej konvencii – overené: Mj prúta = Mi nasledujúceho). Kontrola: M(L) = Mi − V·L − qt·L²/2 = Mj na všetkých 446 prútoch 25ZK050 (odchýlka 0,0000).
- Plochy strechy môžu byť nekonvexné → triangulácia ear-clipping, nie vejár (vejár dával zlé plochy aj zobrazenie).

## Otvorené
- 2. 12. Spojité zaťaženie prútov horného pásu kolíše medzi susednými prútmi (napr. sneh na V3 1,56–1,70 kN/m) – plochy sa priraďujú po bunkách siete, nie presným orezaním plochy. Súčet sedí, rozdelenie je zrnité. Navrhnúť presné priradenie plochy (orezanie polygónom).
- Overiť cpe,10 a rozdelenie oblastí priamo v EN 1991-1-4 + SK NA.
- Únosnosti spojov (THT, uholníky, kotvy) – zdroj (ETA výrobcu), s článkom.
