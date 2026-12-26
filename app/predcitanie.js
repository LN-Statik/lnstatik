// Súbory pracovného prostredia: po prihlásení si ich prehliadač vypýta všetky naraz. Tento súbor píše tools/predcitanie.mjs – ručne nemeniť.
// Vlastník: tools/predcitanie.mjs; zvonka predcitaj().
const SUBORY = {
  'model': 'bodVlozenia castiPoStene castiSteny castiVazby ciapka ciaraPrvku cislovanie delenie detailOtvoru detailSteny dosky dreva drevostena druhy hranyKusov hranyStrechy kladenie kolizie kolizieLatiek komin kominVStrope konceKrokiev koniecKrokvy kontrola kontrolaDrevodomu kontrolaKrovu kontrolaMuriva kontrolaPomurnic kontrolaVaznikov kopia kostra kotvaPopisu koty kotySteny kresba kresbaTvary krov kusySteny kutPresahu latky latovanie liatyBeton miestaDreva miestaZnaciek miestoOtvoru miestoPopisu murivo nadvaznost nazvyDreva nosnik oblast obrys obrysDomu odkvap odlozene odstup oplastenie otoceny otvorStrechy otvory oznacenie pamat panel pasy patka plneVazby podStrechou podValbou podhlad podklad podlazia podopretie podorysDetailu podorysDreva pomurnica predlzPom preklady prekrytie premena prierez profily prut pruty prvky rad ram ramOtvoru ramy rezanie rohObrysu rohySteny rolaSteny rovina rovnakeKusy rovnomerne schody skladba skladbyProjektu spoj srafy stav steny stlp stojiNa strecha stresneOkno strop stropDoska stropnice stuzenie stuzenieSteny styk susedia telesoDreva tvarSkladby tvarTypu tvarVaznika tvarnice typSteny typyCiar ukosy upravy upravyRamu urovne valba vazba vaznica vaznik veniec vlastneDetaily vykaz vykazDosiek vykazMuriva vymena vyplnNametku vyplnZlomov vyskaDosky vystuzPola vzdialenosti zaNosnym zaklady zarez zmazaneKusy zmazanie zmenaObrysu znackaOtvoru znacky znackyPrvkov znackyUkosov',
  'model/vykresy': 'udaje zakryvanie',
  'obal': 'karta koliesko kraj kruh lista obal panely pohlady spodna volne',
  'projekt': 'model ulozisko zadanie',
  'prvky': 'komin material meranie murivo nosnik obdlznik oplastenie otvor plocha poCiare poKraji popis premeny prut prvky spoj stlp stresneOkno strop stropDoska stuzenie usecka veniec vymena zaklady',
  'rez': 'bok druhy info kotaPis kresba mazanie osi podhladRezu presne prichytenie pudorys rez stena stenaBok stenaKusy stenaKusyBok stenaVystuz sumernost tvarPasu',
  'spoje': 'detaily diely hladanie ikona novy okno panel plocha polohy ponuka rodiny sluzba stav tvaryKovania vypis znacky zoznam zvyky',
  'spolocne': 'pisanka pismo plynule',
  'vendor': 'RoomEnvironment three.module.min',
  'vendor/ciary': 'LineMaterial LineSegments2 LineSegmentsGeometry',
  '.': 'verzia',
  'zakazka': 'beton3d celyDom celyKus chyby ciary cislaBodu diagnostika domov doska doskyPanel druhyNastrojov farbyPlochy hladinyKarta hlasenie hranyPriKurzore klavesyPloche koliesko kolieskoVolieb kontrolaPanel kopieVedla kresba3d kreslenie kreslenieKrovu kreslenieStien kreslenieStrechy krov3d krovSoStrechou materialy medze mieryKladenia mieryNaLici model3d murivo3d narozneSoStrechou nastaveniaPomocok nastroje oblastKurzora obrazokOdkvapu obrazokSkladby oknoVedla okolie okolieVybrateho oplastenie3d otvorit ovladacRiadku oznamenia pamatKrovu pamatStien panel pasPonuky pasStrechy pisanieTextu polia pomocky ponukaSkladieb popisy3d posunKrovu povrchy poznamky pravy pravyKlasika pravyKrov pravyMurivo pravyStena prehlad presahy prichytenie prichytenieKrovu projektKarta prsty rovnakePrvky scena sipkyRohov sklad skladbyKarta spravca stavbaPanel stena3d strazca strecha3d strechaZaStenou stredMedzi strop3d stylKresby susedia text3d textury tvary uchopy uchopyCasti uchopyKresby uchopyKrovu uchopyNaPloche uchopyOtvorov uchopyStrechy urovneKarta uzlabneSoStrechou vodiace volba volbyNastroja vyberoveOkno vzorkovnik vzoryStien zaciatokKrovu zakazka zasah zem zobrazenie zoznamPrvkov',
};
let raz = false;
export function predcitaj() {
  if (raz) return; raz = true; const f = document.createDocumentFragment();
  for (const [k, L] of Object.entries(SUBORY)) for (const m of L.split(' ')) { const l = document.createElement('link'); l.rel = 'modulepreload'; l.href = new URL(`./${k}/${m}.js`, import.meta.url).href; f.append(l); }
  document.head.append(f);
}
