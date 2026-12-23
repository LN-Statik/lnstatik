# Skladby – odkiaľ sú čísla

Predvolené skladby (`app/model/skladba.js`) sú **obvyklé príklady**, nie posúdenie tepla ani statiky. Všetko sa dá v projekte prepísať.

## Čo sa kreslí a ráta
- V modeli (2D aj 3D) a vo výkaze je zo skladby len **drevo, OSB a preglejka** (`latky.js`, `vm`) – to, čo sa vyrába a predáva. Ostatné vrstvy sú len v obrázku skladby, v tabuľke na výkrese a ako tiaž (23. 12. používateľ).
- Laty: vodorovne od odkvapu po rozstupe, posledná pri hrebeni; kontralaty nad každou krokvou a väzníkom. Rošt steny zvnútra vodorovne, zvonka zvislo po stojkách.
- Tiaž vrstvy = hrúbka × objemová tiaž; rám a rošt v pomere šírky dreva k rozstupu.

## Objemové tiaže (kN/m³)
Základ EN 1991-1-1, príloha A: cementová malta 19–23, vápennocementová 18–20, sadrová 12–18, OSB 7, preglejka 5 (ihličnatá), mäkká drevovláknitá doska 4, betón 24, železobetón 25, asfalt 21–25, oceľ 77–78,5. Drevo 4,5 (smrek C24 pri zabudovaní, 4,2 podľa EN 338 + vlhkosť). Izolácie, dosky SDK a krytiny podľa bežných technických listov výrobcov. **OVERIŤ** pre konkrétny výrobok.

## Obvyklé hrúbky
- Stena drevodomu: omietka · 60–160 izolácia · DHF alebo OSB 15 · rám 140 s vlnou · (parobrzda) · OSB 15 · rošt 40 × 60 s vlnou 40 · sadrokartón 12,5 (whc.sk, mame-domov.sk, woodhouse.sk, drevodomza.sk, rymarovskedomy.sk).
- Strecha medzi a pod krokvami: laty 40 × 60, kontralaty 40 × 60, difúzna fólia, vlna medzi krokvami, vlna v rošte pod nimi (60–100), parozábrana, sadrokartón (rockwool.sk – detaily šikmých striech; estav.cz – šikmá strecha).
- Latovanie: rozstup lát podľa škridly 310–360, kontralaty na každej krokve.
- Plochá strecha: spád z EPS klinov 2 %, parozábrana na nosnej vrstve (dek.sk DEKROOF 04, knauf.com). Zelená extenzívna: hydroizolácia odolná koreňom, ochranná a filtračná textília, nopová drenáž, substrát 60–150 (novazelenausporam.cz – štandardy, doerken.com).
- Podlaha na teréne: štrk 150, podkladový betón 150, hydroizolácia, EPS 100–200, fólia, poter 50–60.

## Opláštenie OSB a preglejka (23. 12. používateľ: „ktorá stena bude pokrytá OSB, koľko OSB, ako na to OSB, sponkovanie“, „aj na väzníky“)
- Dosky sú podľa skladby steny, stropu a strechy, alebo vlastné na jednej strane steny či väzníka (nástroj Stuženie → Opláštenie, pravý panel). Zapínajú sa v ľavom paneli „opláštenie“ a „laty a rošty“.
- Kladenie (`kladenie.js`): doska 1 250 × bežná dĺžka (2 500 / 2 650 / 2 800 / 3 000), na stene tá, ktorá sadne celá s presahom aspoň 30 na prah aj vrch (prečo: DREVODOM.md, Výška steny a doska), stojato, škára **3 mm** (Egger, Kronospan: 3 mm medzi doskami bez pera), styk vždy na stojke. Prvý styk sa volí na rastri tak, aby na kraji neostal pás pod 300 mm a pri otvore nožička pod 100 mm; dá sa zadať „Prvý styk od kraja“. Pri okne a dverách sa vyreže celá doska, styk nejde do rohu otvoru, keď sa dá (APA, LP). Na strope a streche ležia naprieč nosníkom a rady sú vystriedané o polovicu.
- Sponky: po okraji dosky **75 mm**, na dreve v poli **150 mm**, 15 mm od okraja (Egger – smernica OSB 4 TOP / OSB 3: sponky 75/150, klince a skrutky 150/300, od okraja 20 mm, od rohu 25 mm). EN 1995-1-1, 9.2.4.2 a 10.8.2 pre steny: klince po okraji najviac 150, skrutky 200, na vnútorných stojkách najviac dvojnásobok a najviac 300 mm. Typ: 1,53 × 50 pre dosku 12–18 (dĺžka v dreve aspoň 14 × hrúbka drôtu – EN 1995-1-1, 8.4). **OVERIŤ** podľa posudku steny; rozostupy sa dajú zmeniť pri každej doske.
- Styk bez dreva pod ním je na nákrese podfarbený – treba podložku (priečnik) alebo inú polohu dosky.
- Rezný plán (`rezanie.js`): vlákna po dĺžke dosky, hrúbka rezu 4 mm, šikmé kusy po dvoch proti sebe, z výrezu na okno sa reže, čo sa doň zmestí. Počet dosiek vo výkaze = počet z rezného plánu (bez rezervy).

## Napadlo ma (neurobené, treba súhlas)
- Výpočet prechodu tepla U a kondenzácie zo skladby.
