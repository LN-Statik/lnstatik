/* LNStatik – jazyk rozhrania (slovenčina / maďarčina)
   Appka je napísaná po slovensky. Pri maďarčine sa texty na obrazovke prekladajú podľa slovníka nižšie
   (presná zhoda textu alebo vzor). Vlastné texty zo šablón (fázy, výstupy, karty) dopĺňa admin
   v Šablóny → Preklady do maďarčiny (uložené v tsettings.trans). */
(function(){
let L='sk';try{L=localStorage.getItem('lns_lang')==='hu'?'hu':'sk'}catch(e){}
window.LANG=L;document.documentElement.lang=L;

const HU={
'Prijímam úlohu':'Elvállalom','Zrušiť požiadavku na návrh':'Tervkérés visszavonása','Zrušiť požiadavku na odsúhlasenie':'Jóváhagyáskérés visszavonása','Prijímam úlohu – robím návrh':'Elvállalom – készítem a tervet','Prijímam úlohu – robím odsúhlasenie':'Elvállalom – készítem a jóváhagyási tervet',
'Čaká na projektanta':'Tervezőre vár','Rozpracované':'Folyamatban','Hotové / u investora':'Kész / a beruházónál','Voľné – prevezme ktokoľvek':'Szabad – bárki átveheti','Robí projektant':'A tervező dolgozik rajta','Žiadny návrh nečaká na projektanta.':'Nincs tervezőre váró terv.','Nič tu nie je.':'Itt nincs semmi.','Prevziať':'Átvétel',
'Určí projektant':'A tervező határozza meg','doplní projektant':'a tervező tölti ki','Zaťaženie vetrom a snehom podľa miesta stavby – doplní projektant pri návrhu alebo pri projekte na odsúhlasenie.':'Szél- és hóteher a helyszín szerint – a tervező tölti ki a tervezéskor vagy a jóváhagyási tervnél.',
'Cenové ponuky':'Árajánlatok','Prehľad':'Áttekintés','+ Nová verzia':'+ Új verzió','uzavretá':'lezárt','bez DPH':'nettó','odoslané':'elküldve','neodoslané':'nincs elküldve','kompletné':'teljes','Poznámky':'Megjegyzések','Report a dokumenty':'Riport és dokumentumok','Stavba':'Építkezés','Tvar strechy':'Tetőforma','Geometria':'Geometria','Zaťaženie':'Terhelés','Tvar rímsy':'Ereszkialakítás',
'Konštrukcia krovu':'Tetőszerkezet','Strešné doplnky a materiál':'Tetőkiegészítők és anyag','Montáž':'Szerelés','Doprava a manipulácia':'Szállítás és anyagmozgatás','Pridať:':'Hozzáadás:','zatiaľ nič':'még semmi','Celkový sumár ponuky':'Az ajánlat összesítése','Pre projektanta':'A tervezőnek','Vlastné poznámky':'Saját megjegyzések','Text v ponuke pre zákazníka':'Szöveg az ügyfél ajánlatában',
'Odoslanie klientovi':'Elküldés az ügyfélnek','Označiť ako odoslané':'Megjelölés elküldöttként','Vytvorené dokumenty':'Létrehozott dokumentumok','Súbory v OneDrive – Ponuka':'Fájlok a OneDrive-ban – Ajánlat','Zatiaľ nevzniklo žiadne PDF.':'Még nem készült PDF.','Verzie ponuky':'Ajánlatverziók','Prvá ponuka':'Első ajánlat','Aktuálna ponuka':'Aktuális ajánlat','Oproti cenníku':'Az árlistához képest','Klient':'Ügyfél',
'Vývoj ceny':'Árváltozás','Ako som postupoval':'Hogyan haladtam','Čo sa menilo medzi verziami.':'Mi változott a verziók között.','Pretiahni súbory sem':'Húzd ide a fájlokat','alebo klikni a vyber z počítača':'vagy kattints és válassz a gépről','Podklady':'Dokumentumok','Výkresy, rezy, pôdorysy a fotky od zákazníka.':'Rajzok, metszetek, alaprajzok és fotók az ügyféltől.','Nie':'Nem','Áno':'Igen',
'Cenník a fotka':'Árlista és fotó','+ Ďalšie položky':'+ További tételek','Skryť nepoužité položky':'Nem használt tételek elrejtése','Zľava z celku':'Kedvezmény az egészből','Platnosť ponuky':'Ajánlat érvényessége','Poznámka v ponuke':'Megjegyzés az ajánlatban','aktuálna verzia':'aktuális verzió','Náhľad':'Előnézet','Čo som zmenil oproti cenníku':'Mit változtattam az árlistához képest','Podľa cenníka':'Árlista szerint','Predaná cena':'Eladási ár','Rozdiel':'Különbség','Zisk na kroví':'Nyereség a tetőszerkezeten','+ Nová verzia ponuky':'+ Új ajánlatverzió',
'otvorené vždy':'mindig elérhető','výkresy, fotky':'rajzok, fotók',
'nie je v ponuke':'nincs az ajánlatban','voliteľné':'opcionális','Do výroby (väzníky)':'Gyártáshoz (tartók)','Montážne (stuženie, zavetrenie)':'Szereléshez (merevítés, szélrács)','Pomúrnica':'Talpszelemen','Styčníkové plechy':'Szeglemezek','Prirážky':'Pótlékok','Dĺžka':'Hossz','Profil':'Profil','Počet':'Darab','Hmotnosť':'Tömeg','Cena':'Ár','Réžia':'Rezsi','Zisk':'Nyereség','Stratné':'Veszteség',
'Údaje vypĺňa projektant z výstupu Pamiru. Neskôr sa sem bude dať načítať priamo export z Pamiru (Excel).':'Az adatokat a tervező tölti ki a Pamir kimenetéből. Később a Pamir exportja (Excel) közvetlenül betölthető lesz.',
'Podklady a poznámka':'Dokumentumok és megjegyzés','Ponuka pre zákazníka':'Ajánlat az ügyfélnek','hotové':'kész','nepovinné':'nem kötelező','PDF vytvorené':'PDF elkészült','‹ Späť':'‹ Vissza','Cena bez DPH':'Nettó ár','Stiahnuť ponuku (PDF)':'Ajánlat letöltése (PDF)','Objednávka (PDF)':'Megrendelés (PDF)','Nová verzia ponuky':'Új ajánlatverzió','Vyplň údaje označené hviezdičkou':'Töltsd ki a csillaggal jelölt adatokat','Ponuka zatiaľ nemá žiadnu cenu':'Az ajánlatnak még nincs ára','Najprv dokonči predchádzajúci krok':'Előbb fejezd be az előző lépést',
'Cenová ponuka':'Árajánlat','Priebeh a súbory':'Előzmények és fájlok','chýbajú údaje pre návrh':'hiányoznak a tervezési adatok','Údaje pre návrh':'Tervezési adatok','Vypĺňa sa vždy – aj keď sa návrh nerobí.':'Mindig ki kell tölteni – akkor is, ha nem készül terv.','Kompletné':'Teljes',
'Stavba':'Építkezés','Geometria strechy':'Tető geometriája','Zaťaženie':'Terhelés','Názov stavby':'Munka megnevezése','Miesto stavby':'Helyszín','Parcelné číslo':'Helyrajzi szám','Pôdorysné rozmery (d × š)':'Alaprajzi méretek (h × sz)','Tvar strechy':'Tetőforma','Sklon strechy':'Hajlásszög','Pôdorysná plocha':'Tető alapterülete','Vyloženie od múru':'Ereszkilógás (tartófaltól)','Tvar rímsy':'Ereszkialakítás','Zaťažovacia šírka nosníkov':'Tartók távolsága','Štíty':'Oromfalak','Priestor pod strechou':'Tetőtér',
'Horný pás (krytina)':'Felső öv (héjazat)','Krytina – popis':'Héjazat – leírás','Spodný pás (strop)':'Alsó öv (mennyezet)','Vietor':'Szélteher','Sneh':'Hóteher','Úložný priestor':'Rakodótér','Fotovoltika':'Napelem','Iné zaťaženie (technika, VZT…)':'Egyéb teher (gépészet, szellőzés…)','podľa statiky':'statikai méretezés alapján','podľa miesta stavby':'helyszín szerint',
'Poznámka pre projektanta':'Megjegyzés a tervezőnek','Nepovinné – čo má projektant vedieť nad rámec údajov.':'Nem kötelező – amit a tervezőnek még tudnia kell.','Podklady':'Dokumentumok','Výkresy, pôdorysy, rezy a fotky od zákazníka – ukladajú sa do priečinka Podklady v OneDrive.':'Rajzok, alaprajzok, metszetek és fotók az ügyféltől – a OneDrive Podklady mappájába kerülnek.','Nahrať súbory':'Fájlok feltöltése',
'Nacenenie':'Árazás','ďalšie položky (debnenie, krytina, odkvap…)':'további tételek (deszkázat, héjazat, ereszcsatorna…)','rozšírené úpravy cien':'részletes árszerkesztés','Cenník':'Árlista','V cene':'Árban','Voliteľne':'Opcionális','Nie':'Nem','V ponuke':'Ajánlatban','Položka':'Tétel','Množstvo':'Mennyiség','Spolu':'Összesen','Materiál':'Anyagdíj','Práca':'Munkadíj',
'Jedn. cena':'Egységár','Prid. hodnota':'Hozzáadott érték','Zľava':'Kedvezmény','Cena ručne':'Kézi ár','Vzdialenosť (doprava)':'Távolság (szállítás)','Platnosť ponuky':'Ajánlat érvényessége','DPH':'ÁFA','Kontaktná osoba':'Ügyintéző','Poznámka viditeľná v ponuke':'Az ajánlatban látható megjegyzés','Zľava z celku':'Kedvezmény az egészből',
'Celkom bez DPH':'Összesen nettó','Celkom s DPH':'Összesen bruttó','Voliteľné položky':'Opcionális tételek','Výstup':'Kimenet','Náhľad ponuky':'Ajánlat előnézete','Objednávka PDF':'Megrendelés PDF','Nová verzia':'Új verzió','Ponuka PDF':'Ajánlat PDF','Zavrieť':'Bezárás','Stiahnuť a uložiť PDF':'PDF letöltése és mentése',
'Najprv vyplň údaje pre návrh (časť 1)':'Előbb töltsd ki a tervezési adatokat (1. rész)','Kalkulácia nákladov krovu':'Tetőszerkezet költségkalkulációja','Poznámky v ponuke':'Megjegyzések az ajánlatban','Objednávateľ a fakturačné údaje':'Megrendelő és számlázási adatok','Komplikovanosť':'Bonyolultság','Rezivo':'Fűrészáru','Plechy':'Lemezek','Použiť ako jednotkovú cenu krovu':'Használat a tetőszerkezet egységáraként',
'Pri každej položke vyber V cene, Voliteľne (zákazník si môže priplatiť) alebo Nie. Množstvá a ceny sa dopočítajú samé z údajov strechy a cenníka – sivé číslo je návrh, prepíš ho len keď treba.':'Minden tételnél válaszd: Árban, Opcionális (az ügyfél felárért kérheti) vagy Nem. A mennyiségek és árak a tető adataiból és az árlistából számolódnak – a szürke szám javaslat, csak szükség esetén írd át.',
'čaká na odsúhlasenie':'jóváhagyásra vár','nezaplatené':'nincs kifizetve','projekt chýba':'hiányzó projekt','Odsúhlasenie':'Jóváhagyás','Platba':'Fizetés','Odsúhlasené':'Jóváhagyva','Čaká na odsúhlasenie':'Jóváhagyásra vár','Záloha uhradená':'Előleg kifizetve','Nezaplatené':'Nincs kifizetve','neevidované':'nincs nyilvántartva','Fáza projektu':'Projekt fázisa',
'Projekt (zákazka) *':'Projekt (megrendelés) *','Zákazkové číslo':'Megrendelésszám','Na tabuľu ide len projekt so zákazkovým číslom. Odsúhlasenie a platbu appka zistí sama z projektu.':'A táblára csak megrendelésszámmal rendelkező projekt kerülhet. A jóváhagyást és a fizetést az app a projektből állapítja meg.',
'✓ odsúhlasené':'✓ jóváhagyva','✓ záloha uhradená':'✓ előleg kifizetve',
'1 týždeň':'1 hét','2 týždne':'2 hét','3 týždne':'3 hét','Všetky tímy':'Minden csapat','Hľadať na tabuli…':'Keresés a táblán…','mešká':'késik','Späť':'Vissza','Presunuté do zásobníka':'Áthelyezve a várólistára',
'Na tieto týždne zatiaľ nič nie je naplánované':'Ezekre a hetekre még nincs semmi tervezve','Pridaj položku tlačidlom vpravo hore, dvojklikom do dňa, alebo ju pretiahni zo zásobníka.':'Adj hozzá tételt a jobb felső gombbal, dupla kattintással egy napra, vagy húzd át a várólistáról.',
'Výroba ešte nenaplánovala žiadnu expedíciu.':'A gyártás még nem tervezett kiszállítást.','Ťahaj myšou · ←/→ posunie zvolenú o deň, Shift o týždeň · D expedované':'Húzd egérrel · ←/→ egy nappal mozgat, Shift egy héttel · D kiszállítva',
'Kapacita výroby [m² / týždeň]':'Gyártási kapacitás [m² / hét]','Pri týždni sa zobrazí, ako je vyťažený.':'A hétnél látszik, mennyire van kihasználva.','nezadaná':'nincs megadva','Doprava a montážne tímy':'Szállítás és szerelőcsapatok',
'Projektant':'Tervező','Projektant / statik':'Tervező / statikus','— bez projektanta':'— tervező nélkül','— nezadaný —':'— nincs megadva —',
'Čo ďalej s touto CP?':'Mi legyen ezzel az ajánlattal?','Ak treba projektanta, pošli ju na návrh alebo na odsúhlasenie.':'Ha tervező kell, küldd tervezésre vagy jóváhagyásra.','Chcem návrh':'Tervet kérek','Chcem odsúhlasenie':'Jóváhagyást kérek','CP vedie ten, kto ju založil:':'Az ajánlatot az viszi, aki létrehozta:',
// --- výroba
'Plán výroby':'Gyártási terv','Na tabuli':'A táblán','Plocha spolu':'Összes felület','Laty spolu':'Összes léc','Expedované':'Kiszállítva','Meškajú':'Késésben','Udalosti':'Események','Udalosť':'Esemény','Položka':'Tétel',
'Dnes':'Ma','Zásobník':'Várólista','Do zásobníka':'Várólistára','Bez termínu':'Határidő nélkül','Štátny sviatok':'Állami ünnep','Dovolenka':'Szabadság','Servis stroja':'Gépszerviz','Montáž':'Szerelés','Voľno / sviatok':'Szabadnap / ünnep','Iné':'Egyéb',
'Magnetky presúvaj ťahaním myšou.':'A mágneseket egérrel húzva mozgathatod.','Podklady z výroby':'Gyártási dokumentumok','Expedícia':'Kiszállítás','Doprava / montáž':'Szállítás / szerelés','Plocha':'Felület','Laty':'Léc','Materiál':'Anyag',
'Miesto':'Helyszín','Obchodný zástupca':'Üzletkötő','Termín projektu':'Projekt határideje','Stav projektu':'Projekt állapota','Označiť ako expedované':'Megjelölés kiszállítottként','Otvoriť projekt':'Projekt megnyitása','Upraviť':'Szerkesztés',
'Posunúť expedíciu':'Kiszállítás áthelyezése','− týždeň':'− hét','− deň':'− nap','+ deň':'+ nap','+ týždeň':'+ hét','Na dátum':'Dátumra','Nahrať':'Feltöltés',
'Nová položka na tabuľu':'Új tétel a táblára','Upraviť položku':'Tétel szerkesztése','Projekt':'Projekt','Text na magnetke':'Szöveg a mágnesen','Číslo projektu':'Projektszám','Deň expedície':'Kiszállítás napja','Plánovaný mesiac (zásobník)':'Tervezett hónap (várólista)',
'Prázdne = zásobník':'Üres = várólista','Plocha [m²]':'Felület [m²]','Laty [m]':'Léc [m]','Poznámka':'Megjegyzés','Uložiť':'Mentés','Zrušiť':'Mégse','Odstrániť':'Törlés',
'Nová udalosť na tabuli':'Új esemény a táblán','Upraviť udalosť':'Esemény szerkesztése','Typ':'Típus','Text na pruhu':'Szöveg a csíkon','Od':'Tól','Do':'Ig',
'Doprava a montážne tímy':'Szállítás és szerelőcsapatok','Predvolené':'Alapértelmezett','Odstrániť položku z tabule?':'Eltávolítod a tételt a tábláról?',
'Klikni na položku na tabuli – tu sa zobrazia údaje projektu a podklady z výroby.':'Kattints egy tételre a táblán – itt jelennek meg a projekt adatai és a gyártási dokumentumok.',
'Priečinok je zatiaľ prázdny.':'A mappa még üres.','Položka nie je prepojená s projektom.':'A tétel nincs projekthez kapcsolva.','Prepojiť s projektom':'Összekapcsolás projekttel',
'Sem pretiahni položku, ktorá ešte nemá deň expedície.':'Ide húzd azt a tételt, amelynek még nincs kiszállítási napja.','Žiadne položky bez dňa expedície.':'Nincs tétel kiszállítási nap nélkül.',
'Po':'H','Ut':'K','St':'Sze','Št':'Cs','Pi':'P','Pondelok':'Hétfő','Utorok':'Kedd','Streda':'Szerda','Štvrtok':'Csütörtök','Piatok':'Péntek',
// --- prihlásenie, účet
'Prihlasovacie meno (napr. j.novak)':'Felhasználónév (pl. j.novak)','Prihlasovacie meno':'Felhasználónév','Heslo':'Jelszó','Prihlásiť sa':'Bejelentkezés',
'Zapamätať si meno v tomto prehliadači':'Név megjegyzése ebben a böngészőben','Nastav si vlastné heslo.':'Állítsd be a saját jelszavadat.',
'Odteraz sa budeš prihlasovať menom':'Mostantól ezzel a névvel jelentkezel be:','a týmto heslom.':'és ezzel a jelszóval.',
'aspoň 6 znakov':'legalább 6 karakter','aspoň jedno malé a jedno veľké písmeno':'legalább egy kis- és egy nagybetű','aspoň jedno číslo':'legalább egy szám',
'Nepoužívaj heslo, ktoré už máš inde (e-mail, banka a pod.). Administrátor aplikácie môže heslá vidieť.':'Ne használj olyan jelszót, amelyet máshol is használsz (e-mail, bank stb.). Az alkalmazás adminisztrátora láthatja a jelszavakat.',
'nové heslo':'új jelszó','zopakuj heslo':'jelszó újra','Uložiť heslo':'Jelszó mentése','Heslá sa nezhodujú':'A jelszavak nem egyeznek',
'Heslo musí mať aspoň 6 znakov, malé a veľké písmeno a číslo':'A jelszónak legalább 6 karakterből kell állnia, kis- és nagybetűvel és számmal',
'Heslo musí mať aspoň 6 znakov a obsahovať malé písmeno, veľké písmeno a číslo':'A jelszónak legalább 6 karakterből kell állnia, és tartalmaznia kell kisbetűt, nagybetűt és számot',
'Odhlásiť sa':'Kijelentkezés','Svetlý režim':'Világos mód','Tmavý režim':'Sötét mód','Uložené na serveri':'Mentve a szerveren','Uložené':'Mentve','Ukladám…':'Mentés…','Načítavam…':'Betöltés…',
'Zmeniť fotku':'Fotó módosítása','Pridať fotku':'Fotó hozzáadása','Odstrániť':'Eltávolítás','Fotka je uložená':'A fotó elmentve','Jazyk':'Nyelv','Slovenčina':'Szlovák','Magyar':'Magyar','Zmeniť moju fotku':'Fotóm módosítása',
'Administrátor':'Adminisztrátor','Zakladateľ':'Alapító','Hlavný projektant':'Vezető tervező','Projektant':'Tervező','Obchodník':'Üzletkötő','Šéf výroby':'Gyártásvezető','Skladník':'Raktáros','Vlastné práva':'Egyéni jogok',
// --- hlásenia
'Nahlásiť problém alebo nápad':'Probléma vagy ötlet bejelentése','Napíš, čo si chcel urobiť a čo nešlo, alebo čo by ti pomohlo. Správa príde administrátorovi.':'Írd le, mit szerettél volna csinálni és mi nem sikerült, vagy mi segítene. Az üzenet az adminisztrátorhoz kerül.',
'Problém':'Probléma','Nápad':'Ötlet','Otázka':'Kérdés','Napr.: Chcel som k CP pridať výkres, ale nevedel som, kde sa nahráva.':'Pl.: Rajzot akartam csatolni az árajánlathoz, de nem találtam, hol lehet feltölteni.',
'Moje hlásenia':'Bejelentéseim','Odoslať':'Küldés','Ďakujem, hlásenie je odoslané':'Köszönöm, a bejelentés elküldve','Zatiaľ žiadne.':'Még nincs.','Zavrieť':'Bezárás',
'Nové':'Új','Rieši sa':'Folyamatban','Hotové':'Kész','Zamietnuté':'Elutasítva','Napíš, čo sa stalo':'Írd le, mi történt',
// --- všeobecné
'Zrušiť':'Mégse','Uložiť':'Mentés','Áno':'Igen','Nie':'Nem','Projekty':'Projektek','Projekt':'Projekt','Úvod':'Kezdőlap','Domov':'Kezdőlap','Výpočty':'Számítások','Ťaháky':'Segédletek','Databáza':'Adatbázis','Wiki':'Wiki',
'Zmazať':'Törlés','Upraviť':'Szerkesztés','Hore':'Fel','Vyššie':'Feljebb','Nižšie':'Lejjebb',
// --- zoznam projektov
'Hľadaj číslo CP/ZK, názov, klienta, zástupcu':'Keresés: szám, név, ügyfél, üzletkötő','Šablóny':'Sablonok','+ Cenová ponuka':'+ Árajánlat','+ Projekt':'+ Projekt',
'Firemné projekty':'Céges projektek','Moje projekty':'Saját projektek','vidíš len ty':'csak te látod',
'Všetko':'Minden','Cenové ponuky':'Árajánlatok','Rozpracované':'Folyamatban','Ukončené':'Lezárt','Všetky':'Összes','Zrušiť filtre':'Szűrők törlése','Zoradiť':'Rendezés',
'↓ Číslo – najnovšie':'↓ Szám – legújabb','↑ Číslo – najstaršie':'↑ Szám – legrégebbi','Názov A–Z':'Név A–Z','Klient A–Z':'Ügyfél A–Z',
'Fáza: všetky':'Fázis: összes','Zástupca: všetci':'Üzletkötő: mind','Rok: všetky':'Év: összes','Obchodný zástupca':'Üzletkötő','Stav / fáza':'Állapot / fázis',
'Nič sa nenašlo.':'Nincs találat.','Zatiaľ nič. Začni tlačidlom':'Még nincs semmi. Kezdd ezzel a gombbal:',
// stavy
'Rozpracovaná':'Folyamatban','Odoslaná':'Elküldve','Prijatá':'Elfogadva','Zamietnutá':'Elutasítva',
'Rozpracovaný':'Folyamatban','Cenová ponuka':'Árajánlat','Odovzdaný':'Átadva','Vyfakturovaný':'Számlázva','Pozastavený':'Felfüggesztve','Zamietnutý':'Elutasítva','Ponuka prijatá':'Ajánlat elfogadva','Ponuka odoslaná':'Ajánlat elküldve',
// --- nový projekt
'Nová cenová ponuka':'Új árajánlat','Nový projekt':'Új projekt','Z cenovej ponuky':'Árajánlatból','bez cenovej ponuky':'árajánlat nélkül','Šablóna':'Sablon','Číslo CP':'Árajánlat száma','Zákazkové číslo':'Megrendelésszám',
'Názov v appke':'Név az alkalmazásban','(nepovinné)':'(nem kötelező)','ak ho nevyplníš, použije sa názov priečinka':'ha üresen hagyod, a mappa neve lesz használva',
'Založiť CP':'Árajánlat létrehozása','Založiť projekt':'Projekt létrehozása','Priečinok:':'Mappa:','Výpočty pôjdu do':'A számítások helye:','koreňa projektu':'a projekt gyökérmappája','Najprv vytvor šablónu':'Előbb hozz létre sablont',
'Vytváram priečinky v OneDrive…':'Mappák létrehozása a OneDrive-ban…','Cenová ponuka je založená':'Az árajánlat létrejött','Projekt je založený':'A projekt létrejött','Projekt je založený a CP je presunutá do neho':'A projekt létrejött, és az árajánlat átkerült bele',
'Krajina':'Ország','Typ stavby':'Építmény típusa','Charakter':'Jelleg','Mesto':'Város','Objednávateľ':'Megrendelő','Názov':'Név','Vlastný text':'Saját szöveg','Vlastný zoznam':'Saját lista',
'Slovensko':'Szlovákia','Česko':'Csehország','Rakúsko':'Ausztria','Maďarsko':'Magyarország','Poľsko':'Lengyelország','Nemecko':'Németország',
'Rodinný dom':'Családi ház','Bytový dom':'Társasház','Garáž, terasa, altánok, menšie objekty, prístrešky':'Garázs, terasz, pavilon, kisebb építmények, előtetők','Občianske stavby':'Középületek','Priemyselné stavby':'Ipari épületek','Čistička odpadových vôd':'Szennyvíztisztító','Poľnohospodárske stavby':'Mezőgazdasági épületek','Inžinierske stavby':'Mérnöki létesítmények','Oporné múry':'Támfalak','Výťah':'Felvonó',
'Novostavba':'Új építés','Rekonštrukcia':'Felújítás','Prístavba':'Hozzáépítés','Nadstavba':'Ráépítés','Obnova':'Megújítás',
// --- CP -> projekt
'Priradiť cenovú ponuku':'Árajánlat hozzárendelése','Priečinok CP sa presunie do priečinka projektu podľa šablóny.':'Az árajánlat mappája a sablon szerint átkerül a projekt mappájába.','Nie je žiadna voľná cenová ponuka':'Nincs szabad árajánlat',
'Vytvor nový projekt so zákazkovým číslom, alebo ponuku priraď k existujúcemu projektu.':'Hozz létre új projektet megrendelésszámmal, vagy rendeld hozzá az ajánlatot egy meglévő projekthez.',
'+ Nový projekt zo zákazkovým číslom':'+ Új projekt megrendelésszámmal','údaje z CP sa predvyplnia, priečinok CP sa presunie do projektu':'az árajánlat adatai előre kitöltődnek, a mappája átkerül a projektbe',
'Priečinok CP je presunutý do projektu':'Az árajánlat mappája átkerült a projektbe','CP je priradená (jej priečinok sa nenašiel, nepresúval sa)':'Az árajánlat hozzárendelve (a mappája nem található, nem lett áthelyezve)',
// --- detail
'‹ Projekty':'‹ Projektek','(bez názvu)':'(névtelen)','Ponuka prijatá → projekt':'Ajánlat elfogadva → projekt','Upraviť údaje':'Adatok szerkesztése','Otvoriť v OneDrive':'Megnyitás a OneDrive-ban',
'Základné údaje':'Alapadatok','Klient / investor':'Ügyfél / beruházó','Miesto stavby':'Építés helye','Založený':'Létrehozva','Termín':'Határidő','Priečinok':'Mappa',
'Meno':'Név','Firma':'Cég','Telefón':'Telefon','E-mail':'E-mail','Nezadaný. Doplň cez Upraviť údaje.':'Nincs megadva. Pótold az Adatok szerkesztése gombbal.',
'Upraviť kartu':'Kártya szerkesztése','Prázdna karta – doplň cez ✎.':'Üres kártya – töltsd ki a ✎ gombbal.','Priradiť CP':'Árajánlat hozzárendelése','Žiadna. Priraď ju cez +.':'Nincs. Rendeld hozzá a + gombbal.',
'+ Pridať kartu':'+ Kártya hozzáadása','napr. Strecha, Zaťaženia, Kontakty na stavbe – vlastné riadky, uložiteľné ako šablóna':'pl. Tető, Terhek, Kapcsolattartók – saját sorok, sablonként menthető',
'+ Výpočet z katalógu':'+ Számítás a katalógusból','Tlač PDF':'PDF nyomtatás','Otvoriť v Exceli':'Megnyitás Excelben','Otvoriť':'Megnyitás','Premenovať':'Átnevezés','Odstrániť zo zoznamu':'Eltávolítás a listából','Zatiaľ žiadne výpočty.':'Még nincs számítás.',
'Priebeh projektu':'A projekt menete','zmeny, dohody, telefonáty – zoradené podľa času':'változások, megállapodások, telefonok – időrendben',
'Čo sa stalo – napr. OZ poslal novú skladbu strechy':'Mi történt – pl. az üzletkötő új tetőrétegrendet küldött','Pridať záznam':'Bejegyzés hozzáadása','Zatiaľ žiadne záznamy.':'Még nincs bejegyzés.',
'Zmena':'Változás','Poznámka':'Megjegyzés','Telefonát':'Telefonhívás','Dohoda':'Megállapodás','Odovzdanie':'Átadás','Stav':'Állapot',
'Podklady a priečinky':'Dokumentumok és mappák','Doplniť priečinky podľa šablóny':'Mappák pótlása a sablon szerint','Načítavam priečinky…':'Mappák betöltése…','OneDrive nie je pripojený.':'A OneDrive nincs csatlakoztatva.',
'Priečinok projektu ešte neexistuje.':'A projekt mappája még nem létezik.','Vytvoriť priečinky':'Mappák létrehozása','Nahrať súbory sem':'Fájlok feltöltése ide',
'Prázdny priečinok. Súbory sem môžeš aj pretiahnuť.':'Üres mappa. A fájlokat ide is húzhatod.','Priečinky sa nepodarilo načítať.':'A mappákat nem sikerült betölteni.','Nahrané':'Feltöltve','Nahrávanie zlyhalo':'A feltöltés sikertelen',
'Priečinok ešte neexistuje':'A mappa még nem létezik','Priečinok sa nepodarilo otvoriť':'A mappát nem sikerült megnyitni',
// úprava
'Základné':'Alapadatok','Názov projektu':'Projekt neve','Poznámka:':'Megjegyzés:',
// karty
'Pridať kartu':'Kártya hozzáadása','vlastné riadky':'saját sorok','Karta projektu':'Projektkártya','Názov karty':'Kártya neve','Údaj':'Adat','Hodnota':'Érték','Odstrániť riadok':'Sor eltávolítása',
'+ Riadok':'+ Sor','Zmazať kartu':'Kártya törlése','Uložiť ako šablónu karty':'Mentés kártyasablonként','Prázdna karta':'Üres kártya','Nová karta':'Új kártya','Karta':'Kártya','Strecha':'Tető',
'Typ strechy':'Tető típusa','Systém / výrobca':'Rendszer / gyártó','Hydroizolácia / krytina':'Vízszigetelés / tetőfedés','Nosná konštrukcia':'Tartószerkezet','Tepelná izolácia':'Hőszigetelés','Sklon [°]':'Hajlásszög [°]','Plocha [m²]':'Terület [m²]','Výška objektu [m]':'Épületmagasság [m]','Pôdorys (d × š) [m]':'Alaprajz (h × sz) [m]','Veterná / snehová oblasť':'Szél- / hóteher-zóna',
'Plochá':'Lapostető','Šikmá':'Magastető','Pultová':'Félnyereg','Oblúková':'Íves','Iná':'Egyéb','Betón':'Beton','Trapézový plech':'Trapézlemez','Drevo':'Fa','Oceľ':'Acél',
// fázy (predvolené)
'Zameranie':'Felmérés','Zameranie objektu':'Az épület felmérése','Fotodokumentácia':'Fotódokumentáció','Projekt na odsúhlasenie':'Jóváhagyási terv','Výkresy na odsúhlasenie':'Rajzok jóváhagyásra','Odoslané klientovi':'Elküldve az ügyfélnek','Odsúhlasené klientom':'Ügyfél által jóváhagyva',
'Záloha':'Előleg','Zálohová faktúra':'Előlegszámla','Záloha uhradená':'Előleg kifizetve','Realizácia':'Kivitelezés','Realizačný projekt':'Kiviteli terv','Výrobné výkresy':'Gyártási rajzok','Spojovací materiál':'Kötőelemek','Čiastkové posúdenia':'Részszámítások','Ostatné dokumenty':'Egyéb dokumentumok','Odovzdané':'Átadva','Vyfakturované':'Számlázva',
// výpočty
'Premenovať výpočet':'Számítás átnevezése','Názov v projekte':'Név a projektben','Odstrániť výpočet zo zoznamu?':'Eltávolítod a számítást a listából?','PDF je uložené v zákazke':'A PDF a projektben elmentve','Počkaj na dokončenie prepočtu':'Várd meg az újraszámolás végét',
// zmazanie
'Zmazať natrvalo z appky':'Végleges törlés az alkalmazásból','Na potvrdenie zadaj PIN':'Megerősítéshez add meg a PIN-t','Zmazané z appky':'Törölve az alkalmazásból','Zmazané – priečinok je v koši OneDrive':'Törölve – a mappa a OneDrive lomtárában van','Nesprávny PIN':'Hibás PIN',
// šablóny
'+ Šablóna CP':'+ Árajánlat-sablon','+ Šablóna projektu':'+ Projektsablon','Duplikovať':'Másolás','neuložená':'nincs mentve','Nová šablóna':'Új sablon','Kde vznikajú priečinky':'Hol jönnek létre a mappák','napr. TECTUM, LERAC':'pl. TECTUM, LERAC',
'Zatiaľ žiadne priečinky.':'Még nincs mappa.','+ Priečinok':'+ Mappa','výpočty do koreňa projektu':'számítások a projekt gyökerébe','výpočty':'számítások','Sem sa ukladajú výpočty':'Ide kerülnek a számítások','Sem sa presunie priečinok cenovej ponuky':'Ide kerül az árajánlat mappája',
'Pridať podpriečinok':'Almappa hozzáadása','Fázy projektu':'Projektfázisok','Názov priečinka projektu':'A projektmappa neve','Zmazať šablónu':'Sablon törlése','Nastaviť ako predvolenú':'Beállítás alapértelmezettként','Uložiť šablónu':'Sablon mentése',
'Číslo projektu':'Projektszám','Medzery v názvoch':'Szóközök a nevekben','ponechať':'megtartás','nahradiť _':'csere: _','nahradiť -':'csere: -','medzera':'szóköz','nič':'semmi','Oddeľovač pred časťou':'Elválasztó a rész előtt',
'zoznam':'lista','text':'szöveg','+ Pridať časť':'+ Rész hozzáadása','Príklad:':'Példa:','+ Fáza':'+ Fázis','Nová fáza':'Új fázis','výstupy fázy, jeden na riadok':'a fázis kimenetei, soronként egy',
'Po prijatí ponuky prechádza projekt týmito fázami. Výstupy sú body na odškrtnutie (jeden na riadok).':'Az ajánlat elfogadása után a projekt ezeken a fázisokon megy át. A kimenetek kipipálható pontok (soronként egy).',
'Šablóna je uložená':'A sablon elmentve','Šablóna je zmazaná':'A sablon törölve','Zadaj názov šablóny':'Add meg a sablon nevét','Najprv šablónu ulož':'Előbb mentsd a sablont','Použiť':'Alkalmaz','Nový priečinok':'Új mappa',
'Preklady do maďarčiny':'Magyar fordítások','Uložiť preklady':'Fordítások mentése','Preklady sú uložené':'A fordítások elmentve',
// chyby zo servera
'Chýbajú údaje':'Hiányzó adatok','Do tohto priestoru nemáš prístup':'Ehhez a részhez nincs hozzáférésed','Fotka musí byť malý obrázok':'A fotó legyen kis méretű kép','K tomuto priečinku nemáš prístup':'Ehhez a mappához nincs hozzáférésed',
'Len pre administrátora':'Csak adminisztrátornak','Na mazanie nemáš oprávnenie':'Nincs jogosultságod a törléshez','Na túto časť nemáš prístup':'Ehhez a részhez nincs hozzáférésed','Na úpravu nemáš oprávnenie':'Nincs jogosultságod a szerkesztéshez',
'Najprv si nastav vlastné heslo':'Előbb állítsd be a saját jelszavadat','Neplatná cesta':'Érvénytelen útvonal','Neplatné údaje':'Érvénytelen adatok','Nesprávne prihlasovacie údaje':'Hibás bejelentkezési adatok','Priečinok sa nenašiel':'A mappa nem található',
'Prihlás sa':'Jelentkezz be','Prihlásenie vypršalo':'A bejelentkezés lejárt','Príliš veľa pokusov. Skús to o chvíľu.':'Túl sok próbálkozás. Próbáld újra kicsit később.','Súbory Excel sú len pre administrátora – otvor PDF':'Az Excel-fájlok csak az adminisztrátornak érhetők el – nyisd meg a PDF-et',
'Zadaj prihlasovacie heslo':'Add meg a jelszót','Záznam je príliš veľký':'A bejegyzés túl nagy','Záznamy na časovej osi sa dajú len pridávať':'Az idővonal bejegyzéseit csak hozzáadni lehet','Šablóny môže meniť len administrátor':'A sablonokat csak az adminisztrátor módosíthatja',
'Všetky ponuky':'Összes ajánlat','Všetky projekty':'Összes projekt','rozpracované':'folyamatban','odoslané klientovi':'elküldve az ügyfélnek','prijaté za 90 dní':'elfogadva 90 nap alatt','úspešnosť ponúk':'ajánlatok sikeressége','prijaté / rozhodnuté za 90 dní':'elfogadott / eldöntött 90 nap alatt',
'Prijaté ponuky bez projektu':'Elfogadott ajánlatok projekt nélkül','Klient ponuku prijal, ale ešte nemá zákazkové číslo.':'Az ügyfél elfogadta az ajánlatot, de még nincs megrendelésszáma.','Vytvoriť projekt':'Projekt létrehozása',
'Otvorené ponuky':'Nyitott ajánlatok','Čaká / vek':'Vár / kor','bez termínu':'nincs határidő','po termíne':'lejárt','termín do 7 dní':'határidő 7 napon belül','bez pohybu 14+ dní':'14+ napja nincs változás','bez pohybu':'nincs változás','Ďalej:':'Következő:','všetky':'összes','u klienta':'ügyfélnél','prijaté':'elfogadva','zamietnuté':'elutasítva','úspešnosť':'sikeresség','rozpracovaných':'folyamatban','všetko podľa plánu':'minden a terv szerint','prijatá ponuka bez projektu':'elfogadott ajánlat projekt nélkül','prijaté ponuky bez projektu':'elfogadott ajánlat projekt nélkül','vytvoriť projekt':'projekt létrehozása','3 týždne bez termínu':'3 hétig nincs határidő','90 d':'90 nap','Nová cenová ponuka':'Új árajánlat','Môj panel':'Saját panel','Kancelária':'Iroda','— nezadaný —':'— nincs megadva —','Vybrať z kont obchodníkov':'Választás az üzletkötők közül','— ručne —':'— kézzel —','Postup':'Előrehaladás','Termín do 7 dní':'Határidő 7 napon belül','Po termíne':'Lejárt','Údaje':'Adatok','Z ponuky':'Ajánlatból','Založené':'Létrehozva','Doplniť priečinky':'Mappák pótlása','+ Výpočet':'+ Számítás','koreň projektu':'a projekt gyökere','Pridať':'Hozzáadás','Strecha, Zaťaženia, Kontakty na stavbe…':'Tető, terhek, kapcsolattartók…','Nezadaný.':'Nincs megadva.','Nezadaný. Doplň cez Upraviť údaje.':'Nincs megadva. Pótold az Adatok szerkesztése gombbal.','Prázdna karta.':'Üres kártya.','Žiadna.':'Nincs.','zmeny, dohody, telefonáty':'változások, megállapodások, telefonok','Miesto stavby':'Építés helye','Nová CP':'Új ajánlat','Hľadať číslo, názov, klienta…':'Keresés: szám, név, ügyfél…','Fáza':'Fázis','Zástupca':'Üzletkötő','Najnovšie':'Legújabb','Najstaršie':'Legrégebbi','Všetci':'Mind','★ Stáli':'★ Állandók','Číslo':'Szám','Názov a klient':'Név és ügyfél','len pre teba':'csak neked','Nič sa nenašlo. Skús zmeniť filtre.':'Nincs találat. Próbálj más szűrőket.','Zatiaľ tu nič nie je. Začni tlačidlom':'Még nincs itt semmi. Kezdd ezzel:','Návrh':'Terv','Odsúhlasenie':'Jóváhagyás','Iné':'Egyéb','Začína':'Kezdés','Bez projektanta':'Tervező nélkül','Návrh – čaká na projektanta':'Terv – tervezőre vár','Návrh – robí':'Terv – készíti','Návrh hotový – poslať investorovi':'Terv kész – küldés a beruházónak','Návrh u investora':'Terv a beruházónál',
'Odsúhlasenie – čaká na projektanta':'Jóváhagyás – tervezőre vár','Odsúhlasenie – robí':'Jóváhagyás – készíti','Odsúhlasenie hotové – poslať investorovi':'Jóváhagyás kész – küldés a beruházónak','Odsúhlasenie u investora':'Jóváhagyás a beruházónál',
'Prevziať návrh':'Terv átvétele','Návrh je hotový':'A terv kész','Uvoľniť':'Felszabadítás','Odoslané investorovi':'Elküldve a beruházónak','Investor súhlasí → odsúhlasenie':'A beruházó egyetért → jóváhagyás','Investor chce zmeny':'A beruházó változtatást kér','Prevziať odsúhlasenie':'Jóváhagyás átvétele','Odsúhlasenie je hotové':'A jóváhagyás kész','Investor potvrdil → projekt':'A beruházó megerősítette → projekt',
'Založiť projekt':'Projekt létrehozása','Projekt založený':'Projekt létrehozva','Investor potvrdil – čaká na projekt':'A beruházó megerősítette – projektre vár','Táto CP nejde cez návrh ani odsúhlasenie.':'Ez az ajánlat nem megy át terven és jóváhagyáson.','poslať na návrh':'küldés tervezésre','poslať na odsúhlasenie':'küldés jóváhagyásra',
'Návrhy a odsúhlasenia':'Tervek és jóváhagyások','Čaká na projektanta – prevezmi':'Tervezőre vár – vedd át','Robím':'Dolgozom rajta','Hotové – poslať investorovi':'Kész – küldés a beruházónak','U investora':'A beruházónál','Robia kolegovia':'Kollégák dolgoznak rajta','Prevziať':'Átvétel','Nič nečaká.':'Semmi sem vár.',
'Poslané na návrh projektantom':'Elküldve tervezésre','Poslané na odsúhlasenie':'Elküldve jóváhagyásra','Návrh je hotový':'A terv kész','Návrh odoslaný investorovi':'A terv elküldve a beruházónak','Investor súhlasí s návrhom – ide na odsúhlasenie':'A beruházó egyetért a tervvel – jóváhagyásra megy','Investor chce zmeny v návrhu':'A beruházó változtatást kér a terven',
'Odsúhlasenie odoslané investorovi':'A jóváhagyás elküldve a beruházónak','Investor potvrdil odsúhlasenie – ide do projektu':'A beruházó megerősítette – projektbe megy','Investor chce zmeny v odsúhlasení':'A beruházó változtatást kér a jóváhagyáson','Návrh uvoľnený pre iného projektanta':'A terv felszabadítva más tervezőnek','Odsúhlasenie uvoľnené pre iného projektanta':'A jóváhagyás felszabadítva más tervezőnek','začni písať – ponúkne uložených':'kezdj el gépelni – felajánlja a mentetteket','Stáli objednávatelia':'Állandó megrendelők','Objednávatelia':'Megrendelők','★ stály objednávateľ':'★ állandó megrendelő','Objednávateľ: všetci':'Megrendelő: mind','★ Stáli objednávatelia':'★ Állandó megrendelők','Hľadať objednávateľa…':'Megrendelő keresése…','len ★ stáli':'csak ★ állandók','+ Nový':'+ Új','Nový objednávateľ':'Új megrendelő','Názov / meno':'Név','★ stály':'★ állandó','Zmazať objednávateľa?':'Törlöd a megrendelőt?','Uložené':'Mentve','Rok':'Év','(ďalšie v poradí)':'(következő a sorban)','Priečinok a názov:':'Mappa és név:','Vlastná poznámka':'Saját megjegyzés','Zadaj rok dvoma číslicami':'Add meg az évet két számjeggyel','Vedenie':'Vezetés','Administratíva':'Adminisztráció','IT':'IT','Obchod':'Értékesítés','Projekcia':'Tervezés','Montážne tímy':'Szerelőcsapatok','Ostatní':'Egyéb','vedúci':'vezető','♛ majiteľ':'♛ tulajdonos','Majiteľ':'Tulajdonos','Mažem…':'Törlés…','Overujem prihlásenie':'Bejelentkezés ellenőrzése','Načítavam projekty a údaje':'Projektek és adatok betöltése','Pripravujem pracovné prostredie':'Munkakörnyezet előkészítése','Hotovo':'Kész','Prihlasujem a načítavam údaje…':'Bejelentkezés és adatok betöltése…','Aktualizujem na najnovšiu verziu…':'Frissítés a legújabb verzióra…','Je pripravená nová verzia appky.':'Elérhető az alkalmazás új verziója.','Obnoviť':'Frissítés','Správy':'Üzenetek','Ty':'Te','Späť':'Vissza','Napíš správu…':'Írj üzenetet…','Napíš prvú správu.':'Írd meg az első üzenetet.','Zatiaľ tu nie sú žiadni kolegovia.':'Még nincsenek kollégák.','Nová správa':'Új üzenet','Napíš kolegovi – klikni na +.':'Írj egy kollégának – kattints a + jelre.',
'Čo robím vo firme':'Mit csinálok a cégnél','(s čím ma môžu kolegovia kontaktovať)':'(miben kereshetnek a kollégák)','Napr.: cenové ponuky pre región západ, obhliadky striech, objednávky materiálu':'Pl.: árajánlatok a nyugati régióban, tetőfelmérések, anyagrendelés','Pracovný telefón':'Munkahelyi telefon','Pracovný e-mail':'Munkahelyi e-mail','Uložiť kontakt':'Kapcsolat mentése','Kontakt je uložený':'A kapcsolat elmentve','Zavolať':'Hívás','Napísať e-mail':'E-mail írása','Napísať správu v aplikácii':'Üzenet írása az alkalmazásban','Môj profil':'Profilom','Prázdna správa':'Üres üzenet','Informačný panel':'Információs panel','Napíš oznam pre celú firmu…':'Írj hírt az egész cégnek…','Nadpis':'Cím','Text oznamu…':'A hír szövege…','pripnúť ako hlavnú správu':'kiemelés fő hírként','Hlavná správa':'Fő hír','Oznam':'Közlemény','Novinka':'Újdonság','Bezpečnosť':'Biztonság','Akcia':'Esemény','Tím':'Csapat',
'Firma v číslach':'A cég számokban','rozpracovaných projektov':'folyamatban lévő projekt','otvorených ponúk':'nyitott ajánlat','prijatých ponúk tento mesiac':'elfogadott ajánlat ebben a hónapban','ukončených projektov tento mesiac':'lezárt projekt ebben a hónapban','Náš tím':'Csapatunk','Novinky v aplikácii':'Újdonságok az alkalmazásban',
'Zatiaľ žiadne oznamy':'Még nincsenek hírek','Tu sa budú zobrazovať novinky, oznamy a dôležité informácie pre celú firmu.':'Itt jelennek meg az újdonságok, közlemények és fontos információk az egész cég számára.','Know-how':'Know-how','Pomôcky':'Segédletek','Výroba':'Gyártás','Sklad':'Raktár','Montáž':'Szerelés','Stránky':'Oldalak','Literatúra':'Szakirodalom','Hľadať v literatúre…':'Keresés a szakirodalomban…','Hľadať…':'Keresés…',
'Vyber knihu vľavo – otvorí sa tu na čítanie.':'Válassz könyvet a bal oldalon – itt nyílik meg olvasásra.','Načítavam knihu…':'Könyv betöltése…','Na celú obrazovku':'Teljes képernyő','Zmenšiť':'Kicsinyítés','Zväčšiť':'Nagyítás','Zatiaľ tu nie sú žiadne knihy.':'Még nincsenek könyvek.','Všeobecné':'Általános','Stiahnuť':'Letöltés',
'Firemné know-how, postupy a odborná literatúra.':'Céges know-how, eljárások és szakirodalom.','Tabuľky, materiály, výcuc z noriem a pomôcky pre každodennú prácu.':'Táblázatok, anyagok, szabványkivonatok és segédletek a mindennapi munkához.','Táto časť sa pripravuje.':'Ez a rész előkészítés alatt áll.',
'Nadpis (nepovinné)':'Cím (nem kötelező)','Čo chceš oznámiť? Napr. zmena v postupe, nový dodávateľ, firemná akcia…':'Mit szeretnél közölni? Pl. eljárásváltozás, új beszállító, céges esemény…','pripnúť navrch':'kitűzés felülre','Uverejniť':'Közzététel','Pripnuté':'Kitűzve','upravené':'szerkesztve','upraviť':'szerkesztés','zmazať':'törlés',
'Na výveske zatiaľ nič nie je.':'A hirdetőtáblán még nincs semmi.','Napíš prvý oznam vyššie.':'Írd meg az első hírt fent.','Oznam je uverejnený':'A hír közzétéve','Oznam je pripnutý na výveske':'A hír kitűzve a hirdetőtáblára','Zmazať oznam?':'Törlöd a hírt?','Oznam zmizne z vývesky pre všetkých.':'A hír mindenki számára eltűnik a hirdetőtábláról.','Oznam je zmazaný':'A hír törölve',
'Vylepšenia':'Fejlesztések','Dobré ráno':'Jó reggelt','Dobrý deň':'Jó napot','Dobrý večer':'Jó estét','otvorené CP':'nyitott árajánlat','rozpracované projekty':'folyamatban lévő projekt','termíny do 7 dní':'határidő 7 napon belül','termíny do 7 dní · po termíne':'határidő 7 napon belül · lejárt','záznamy dnes':'mai bejegyzés',
'Pokračuj, kde si skončil':'Folytasd, ahol abbahagytad','tvoje CP a projekty':'a te árajánlataid és projektjeid','naposledy upravované':'legutóbb módosított','Čakajú na odpoveď klienta':'Ügyfél válaszára vár','Žiadne otvorené cenové ponuky.':'Nincs nyitott árajánlat.',
'Projekty podľa fázy':'Projektek fázisok szerint','Žiadne rozpracované projekty.':'Nincs folyamatban lévő projekt.','Termíny':'Határidők','najbližšie 3 týždne':'a következő 3 hét','Na najbližšie 3 týždne nie je žiadny termín.':'A következő 3 hétben nincs határidő.',
'po termíne':'lejárt','dnes':'ma','včera':'tegnap','o':'még','d':'nap','deň':'nap','dni':'nap','dní':'nap','Posledné zmeny':'Legutóbbi változások','celý tím':'az egész csapat',
'Nápady, problémy a otázky k aplikácii od celého tímu – kto čo napísal, kedy a ako sa to vyriešilo.':'Ötletek, problémák és kérdések az alkalmazással kapcsolatban az egész csapattól – ki mit írt, mikor, és hogyan oldódott meg.',
'+ Nový nápad alebo problém':'+ Új ötlet vagy probléma','Otvorené':'Nyitott','Vyriešené':'Megoldva','Všetky typy':'Minden típus','Nápady':'Ötletek','Problémy':'Problémák','Otázky':'Kérdések','len moje':'csak a sajátjaim','Odpoveď':'Válasz','Všetky hlásenia':'Összes bejelentés',
'Nič tu nie je. Pridaj prvý nápad tlačidlom hore.':'Még nincs itt semmi. Add hozzá az első ötletet a fenti gombbal.','Načítavam…':'Betöltés…','Neznámy stav':'Ismeretlen állapot','Trh':'Piac','Trh: všetky':'Piac: összes','Staršia príloha – otvor ju v OneDrive':'Régebbi melléklet – nyisd meg a OneDrive-ban'
};
// vzory (text s číslami a názvami)
const RX=[
[/^Ďalej: (.+) ›$/,(m,a)=>'Tovább: '+tr(a)+' ›'],[/^chýba (\d+)$/,'hiányzik $1'],[/^Vyplň ešte (\d+) (údaj|údaje|údajov) označené hviezdičkou\.$/,'Még $1 csillaggal jelölt adatot tölts ki.'],
[/^(\d+)\. týždeň$/,'$1. hét'],[/^Pustiť na (.+)$/,'Ide: $1'],[/^· (\d+)\. týž\.$/,'· $1. hét'],[/^(\d+) bez dňa expedície$/,'$1 kiszállítási nap nélkül'],[/^Presunuté na (\S+) (.+)$/,(m,a,b)=>'Áthelyezve: '+({pondelok:'hétfő',utorok:'kedd',stredu:'szerda',štvrtok:'csütörtök',piatok:'péntek'}[a]||a)+' '+b],[/^Laty (\d.*) m$/,'Léc $1 m'],[/^Zásobník · (.+)$/,'Várólista · $1'],
[/^Návrh – robí (.+)$/,'Terv – készíti: $1'],[/^Odsúhlasenie – robí (.+)$/,'Jóváhagyás – készíti: $1'],[/^Návrh prevzal (.+)$/,'A tervet átvette: $1'],[/^Odsúhlasenie prevzal (.+)$/,'A jóváhagyást átvette: $1'],[/^od (\d.+)$/,'$1 óta'],
[/^(\p{Extended_Pictographic}\uFE0F?\s)(.+)$/u,(m,a,b)=>a+tr(b)],[/^(SK|HU) – (.+)$/,(m,a,b)=>a+' – '+tr(b)],
[/^(\d+) (ponuka\/projekt|ponuky\/projekty|ponúk\/projektov)$/,'$1 ajánlat/projekt'],
[/^Nahrávam (?!\d)(.+)$/,'Feltöltés: $1'],[/^Načítavam (.+\..+)$/,'Betöltés: $1'],
[/^(\d+)\. týždeň$/,'$1. hét'],
[/^(\d+) (strana|strany|strán)$/,'$1 oldal'],
[/^ø (\d+) d$/,'ø $1 nap'],[/^(−?\d+)\u2009d$/,'$1 nap'],
[/^priemerne čakajú (\d+) (deň|dni|dní)$/,'átlagosan $1 napja várnak'],[/^zamietnuté (\d+)$/,'elutasítva $1'],[/^bez termínu (\d+)$/,'határidő nélkül $1'],[/^Zobraziť všetkých (\d+)$/,'Mind a(z) $1 megjelenítése'],
[/^dnes (\d\d:\d\d)$/,'ma $1'],[/^pred (\d+) dňami$/,'$1 napja'],[/^\+ (\d+) ďalšie$/,'+ $1 további'],[/^(\d+) rozpracovaných$/,'$1 folyamatban'],
[/^(\d+) nové · (\d+) v riešení · (\d+) vyriešené$/,'$1 új · $2 folyamatban · $3 megoldva'],[/^TECTUM NOVUM · (.+)$/,(m,a)=>'TECTUM NOVUM · '+tr(a)],
[/^(\d+) z (\d+)$/,'$1 / $2'],
[/^Vitaj, (.+)$/,'Üdv, $1'],
[/^Priečinok (.+) sa presunie do$/,'A(z) $1 mappa helye:'],
[/^\+(\d+) (deň|dni|dní)$/,'+$1 nap'],
[/^(\d+) \/ (\d+)$/,'$1 / $2'],
[/^Fáza: (.+)$/,(m,a)=>'Fázis: '+tr(a)],
[/^Stav: Prijatá – projekt (.+)$/,'Állapot: Elfogadva – projekt $1'],
[/^Stav: (.+)$/,(m,a)=>'Állapot: '+tr(a)],
[/^Hotové: (.+)$/,(m,a)=>'Kész: '+tr(a)],
[/^Ďalej: (.+) ›$/,(m,a)=>'Tovább: '+tr(a)+' ›'],
[/^(.+) – výstupy:$/,(m,a)=>tr(a)+' – kimenetek:'],
[/^Cenová ponuka založená$/,'Árajánlat létrehozva'],
[/^Projekt založený z ponuky (.+)$/,'Projekt létrehozva a(z) $1 ajánlatból'],
[/^Projekt založený$/,'Projekt létrehozva'],
[/^Priradená cenová ponuka (.+)$/,'Hozzárendelt árajánlat: $1'],
[/^CP · (.+)$/,(m,a)=>'Árajánlat · '+tr(a)],
[/^Cenová ponuka · (.*)$/,'Árajánlat · $1'],
[/^ · z ponuky $/,' · ajánlatból: '],[/^ · projekt $/,' · projekt '],
[/^ · z (.+)$/,' · ajánlatból: $1'],
[/^ · (\d+) výpočty$/,' · $1 számítás'],
[/^ukladajú sa do (.+)$/,(m,a)=>'mentés helye: '+tr(a)],
[/^Ponuka (.+) je prijatá$/,'A(z) $1 ajánlat elfogadva'],
[/^Priradiť k (.+)$/,'Hozzárendelés: $1'],
[/^(.+) – údaje projektu$/,'$1 – projekt adatai'],
[/^Číslo (.+) už existuje$/,'A(z) $1 szám már létezik'],
[/^Nahrávam (\d+) súbor\(y\)…$/,'$1 fájl feltöltése…'],
[/^Zmazať cenovú ponuku (.+)\?$/,'Törlöd a(z) $1 árajánlatot?'],[/^Zmazať projekt (.+)\?$/,'Törlöd a(z) $1 projektet?'],
[/^Na potvrdenie napíš číslo (.+)$/,'Megerősítéshez írd be a számot: $1'],[/^Zadaj presne číslo (.+)$/,'Írd be pontosan a számot: $1'],
[/^Pripojí sa aj obrazovka: (.+)$/,'Csatolva lesz a képernyő is: $1'],
[/^Výpočet je v projekte (.+)\. PDF urobíš v projekte tlačidlom Tlač PDF\.$/,'A számítás a(z) $1 projektben van. A PDF-et a projektben a PDF nyomtatás gombbal készíted.'],
[/^Výpočet je uložený v zákazke (.+)$/,'A számítás elmentve a projektben: $1'],
[/^Príliš veľa nesprávnych pokusov\. Skús to o (\d+) min\.$/,'Túl sok hibás próbálkozás. Próbáld újra $1 perc múlva.'],
[/^Účet je na (\d+) minút zablokovaný$/,'A fiók $1 percre zárolva'],
[/^Medzitým to zmenil (.+)$/,'Közben módosította: $1'],
[/^Šablóna karty „(.+)“ je uložená – nájdeš ju v Pridať kartu$/,'A(z) „$1” kártyasablon elmentve – a Kártya hozzáadása alatt találod'],
[/^Priečinky sú podľa šablóny (.+)$/,'A mappák a(z) $1 sablon szerint készültek'],
[/^Výpočty z Excelu sa uložia do: $/,'Az Excel-számítások helye: '],
[/^(\d+) priečinkov( · (\d+) fáz)?$/,(m,a,b,c)=>a+' mappa'+(c?' · '+c+' fázis':'')],
[/^predvolená · (\d+) priečinkov( · (\d+) fáz)?$/,(m,a,b,c)=>'alapértelmezett · '+a+' mappa'+(c?' · '+c+' fázis':'')],
[/^Položky \((\d+)\)$/,'Elemek ($1)']
];
const own=()=>{try{return (window.S&&S.items&&S.items.tsettings&&S.items.tsettings.trans)||{}}catch(e){return {}}};
function tr(s){if(L!=='hu'||!s)return s;const k=String(s).trim();if(!k)return s;const o=own();if(o[k])return o[k];if(HU[k])return HU[k];
  for(const [re,rep] of RX){if(re.test(k))return k.replace(re,rep)}return s}
window.tr=tr;window.HU_BASE=HU;
const ORIG=new WeakMap();let ON=false;
// ---------- preklad obrazovky ----------
const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','CODE','PRE']);
function trText(n){const v=n.nodeValue;if(!v||!/[A-Za-zÀ-ž]/.test(v))return;const k=v.trim();const t=tr(k);if(t!==k){if(!ORIG.has(n))ORIG.set(n,v);n.nodeValue=v.replace(k,t)}}
function trEl(e){for(const a of ['placeholder','title','aria-label']){const v=e.getAttribute&&e.getAttribute(a);if(v){const t=tr(v);if(t!==v){if(!e.hasAttribute('data-o-'+a))e.setAttribute('data-o-'+a,v);e.setAttribute(a,t)}}}}
const acc=n=>n.nodeType===1?(SKIP.has(n.nodeName)||n.hasAttribute('data-notr')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT):NodeFilter.FILTER_ACCEPT;
function walk(root){if(root.nodeType===3){const p=root.parentNode;if(p&&!SKIP.has(p.nodeName)&&!(p.closest&&p.closest('[data-notr]')))trText(root);return}
  if(root.nodeType!==1||SKIP.has(root.nodeName)||root.hasAttribute('data-notr')||(root.closest&&root.closest('[data-notr]')))return;trEl(root);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:acc});
  let n;while((n=w.nextNode())){if(n.nodeType===3)trText(n);else trEl(n)}}
function unwalk(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){if(n.nodeType===3){if(ORIG.has(n))n.nodeValue=ORIG.get(n)}else for(const a of ['placeholder','title','aria-label']){const o=n.getAttribute('data-o-'+a);if(o!=null){n.setAttribute(a,o);n.removeAttribute('data-o-'+a)}}}}
const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='attributes'&&!m.attributeName.startsWith('data-'))trEl(m.target)}});
function start(){if(ON||!document.body)return;ON=true;walk(document.body);mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['placeholder','title']})}
function stop(){if(!ON)return;ON=false;mo.disconnect();unwalk()}
// zmena jazyka bez znovunačítania stránky
window.setLang=function(l){l=l==='hu'?'hu':'sk';try{localStorage.setItem('lns_lang',l)}catch(e){}if(l===L)return;L=l;window.LANG=l;document.documentElement.lang=l;
  if(l==='hu')start();else stop();if(typeof render==='function')try{render()}catch(e){}};
if(L==='hu'){if(document.body)start();else document.addEventListener('DOMContentLoaded',start)}
})();
