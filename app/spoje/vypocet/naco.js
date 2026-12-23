// Na čo je ktorý detail knižnice: druh miesta (miesta.js), výška dotyku a styk. Z toho vzniká prvý návrh, kým používateľ nedá na také miesto svoje.
//   {kód: [[miesto, výška ('h' | 'd' | 'hd' | '' = hocijaká), styk? (true = prvé drevo tam končí, false = ide ďalej, 'celo' | 'bok' | 'hore'), poradie? (2 = až keď bežný detail nesadne)]…]}; pri viacerých detailoch platí prvý, ktorý tam naozaj sadne (dlhšia kotva, dlhší svorník…).
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka vhodne(detaily, miesto, úroveň) → [detail…] v poradí, nacoJe(kód) → [druh miesta…], RAD_NA {druh miesta: {po, od}} (iný bežný rozostup kotiev na inom mieste).
const na = (L, v = '', styk = null, poradie = 1) => L.map(m => [m, v, styk, poradie]), krat = (A, B) => A.flatMap(a => B.map(b => a + ' na ' + b));
const VAZ = ['väzník', 'námetok', 'nárožný väzník'], KRO = ['krokva', 'nárožná krokva'], POD = ['pomúrnici', 'drevenej stene', 'nosníku'];
const NAR = ['krokva na nárožnej krokve', 'krokva na úžľabnej krokve', 'krokva na nárožnom väzníku', 'nárožná krokva na krokve', 'nárožná krokva na väzníku', 'úžľabná krokva na väzníku', 'úžľabná krokva na krokve', 'nárožné krokvy vo vrchole', 'námetok na nárožnej krokve', 'väzník na nárožnej krokve', 'väzník na nárožnom väzníku', 'nárožný väzník na nárožnom väzníku'];
const SIK = ['vzpera na stĺpiku', 'vzpera na krokve', 'vzpera na väznom tráme', 'krokva na vzpere', 'pásik na stĺpiku', 'pásik na väznici', 'krokva na väznom tráme', 'väzný trám na krokve'], HAMB = [...na(['hambálok na krokve'], '', 'celo'), ...na(['hambálok na krokve', 'krokva na hambálku'], '', 'hore')], ZVI = [...na(['klieština na krokve', 'klieština na stĺpiku', 'klieština na väznici']), ...na(['hambálok na krokve'], '', 'bok')], KOTVY = na(['pomúrnica na stene', 'prah na základe', 'drevená stena na stene']);
const NACO = {
  A01: KOTVY, A02: KOTVY,
  B01: [...na([...NAR, 'námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'h'), ...na(['krokva na väzníku'], 'h', null, 4), ...na(['nárožná krokva na nárožnom väzníku'], 'h', null, 3), ...na(['krokva na krokve'], 'h', 'celo')], B02: [...na(['námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'd'), ...na(krat(VAZ, POD), 'd', null, 3)], B03: na(['námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'hd'),
  B04: [...na([...SIK, ...NAR]), ...HAMB], B05: na(['námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'hd', null, 3), B06: na(['roh a styk stien']), B07: [...na([...SIK, ...NAR, 'krokvy v hrebeni', ...krat(['stropnica'], POD)]), ...na(['drevená stena na stropnici'], '', null, 2), ...HAMB],
  B08: na(['stena nad stenou', 'drevená stena na stropnici', 'drevená stena na čelnej stropnici', 'drevená stena na výmene', 'čelná stropnica na drevenej stene']), B09: na(['stropnica na čelnej stropnici', 'bočnica výlezu na výmene']),
  B10: na(['väzník na väzníku', 'námetok na námetku', 'krokva na krokve'], '', 'bok'), B11: na(['námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'hd', null, 2),
  B12: na([...NAR, 'námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'h', null, 2),
  C01: na(['nárožná krokva na nárožnom väzníku'], 'h'), C02: na(['nárožná krokva na nárožnom väzníku'], 'h', null, 2),
  D02: [...na(krat(VAZ, POD), 'd'), ...na(['väzník na väzníku'], 'd', 'celo'), ...na(krat(KRO, POD), '', null, 2)], D04: [...na(['krokva na väzníku'], 'h', true), ...na(['väzník na väzníku'], 'h', 'celo'), ...na(['krokva na krokve'], 'h', 'celo', 2)], D05: [...na(['námetok na väzníku'], 'd'), ...na(krat(VAZ, POD), 'd', null, 2)],
  D06: [...['celo', 'hore'].flatMap(x => na(['väzník na väzníku'], 'hd', x)), ...na(['stĺpik na väznom tráme', 'väznica na stĺpiku', 'výmena na väzníku', 'výmena na krokve', 'krokva na výmene', ...krat([...VAZ, ...KRO, 'väznica', 'nosník', 'stropnica', 'čelná stropnica'], ['stĺpe']), ...krat(['nosník', 'väznica'], ['pomúrnici', 'drevenej stene']), ...krat(['stĺp'], ['drevenej stene', 'nosníku', 'stropnici', 'čelnej stropnici'])])],
  D07: na(krat([...VAZ, ...KRO, 'väzný trám', 'nosník', 'väznica', 'stropnica', 'čelná stropnica'], ['stene'])),
  E01: [...na(['krokva na väzníku'], 'h', false), ...na(['krokva na väzníku'], 'h', true, 3), ...na(['námetok na väzníku'], 'h')], F07: [...na(['zavetrovací väzník na väzníku']), ...na(['väzník na väzníku'], '', 'bok', 2)], F08: na(['väzník na väzníku'], '', 'bok', 3), F09: na(['rebrík na väzníku'], '', 'bok'),
  H02: na(['stropnica na výmene', 'výmena na stropnici']), H03: na(['stĺp na základe', 'stĺp na stene']),
  I01: na(['väznica na väzníku', 'väznica na námetku', 'väznica na nárožnom väzníku']), I02: na([...krat(KRO, POD), 'krokva na väznici', 'nárožná krokva na väznici']), I12: ZVI, I13: ZVI, I14: ZVI,
};
export const RAD_NA = {'prah na základe': {po: 1200, od: 200}};
export const nacoJe = kod => [...new Set((NACO[kod] || []).map(x => x[0]))];
// úroveň '*' = miesto s jedným dotykom, 'hd' = detail pre oba naraz
const patri = (kod, g, u) => (NACO[kod] || []).find(([m, v, styk]) => m === g.druh && (u === '*' ? !v || v === g.vys : u === 'hd' ? !v || v === 'hd' : v === u) && (styk == null || (typeof styk === 'string' ? styk === g.styk : styk === g.konci[0])));
export const vhodne = (D, g, u) => D.map(d => [d, patri(d.kod, g, u)]).filter(x => x[1]).sort((a, b) => a[1][3] - b[1][3]).map(x => x[0]);
