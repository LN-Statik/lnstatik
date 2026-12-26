// Prvok od bodu k bodu kreslený po osi alebo po kraji (voľný základový pás, voľný veniec, nosník): klikané body ležia na osi, ľavom alebo pravom kraji, v modeli ostane jeho os
//   (24. 12. používateľ: „neviem mu ani povedať, že to chcem ťahať po kraji, nie v strede“, „body ako aj pri líci steny… chcem vedieť vymieňať pomocou Shift“ – mení ho aj Shift + koliesko, druhyNastrojov.js). Pás s múrikom sa kreslí po kraji múrika.
// Vlastník: tento súbor; zvonka riadokKraja(hodnota, daj) → riadok panela, naOs([a, b], šírka, kraj) → [a, b] (os), nadviaz(pred, p, šírka) (dva kusy kreslené po kraji sa v rohu stretnú v priesečníku osí – mení koniec pred aj začiatok p).
import {odcitaj, jednotkovy, kolmy, plus, priesecnik, dlzka} from '../model/rovina.js';
import {odOsi} from '../model/upravy.js';
import {seg, lica, dole} from '../zakazka/polia.js';

export const riadokKraja = (hodnota, daj) => dole(seg('Kreslí sa po', hodnota || 'os', lica('kraj'), v => daj(o => { if (v === 'os') delete o.kraj; else o.kraj = v; }), 'data-kraj'), 'drz');
export function naOs([a, b], sirka, kraj) { const d = -odOsi(kraj, sirka); if (!d) return [a, b]; const n = kolmy(jednotkovy(odcitaj(b, a))); return [plus(a, n, d), plus(b, n, d)]; }
export function nadviaz(pred, p, sirka) { const X = priesecnik(pred.a, odcitaj(pred.b, pred.a), p.a, odcitaj(p.b, p.a)); if (!X || dlzka(odcitaj(X, p.a)) > sirka * 2) return; pred.b = X.map(Math.round); p.a = X.map(Math.round); }
