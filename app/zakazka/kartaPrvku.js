// Karta Prvok vpravo: z riadkov, ktoré dali panely prvkov, poskladá časti pod nadpismi (26. 12. používateľ: „skúsme rozdeliť aj samotný pravý panel lepšie na jednotlivé sekcie“).
//   Časť s prepínačom (preklady, pomúrnica, veniec, základový pás, výmena) je súčasť prvku: jeden riadok – názov, rozmer, prepínač. Klik na zapnutú prejde na jej vlastnú kartu, šípka vráti späť (26. 12. „toto nechcem rozbaľovacie.. nech prejde na ďalšiu kartu“).
// Vlastník: tento súbor; zvonka kartaPrvku(naZmenu()) → {poskladaj(kľúč (čoho sa karta týka), riadky) → [prvok…]}. Nadpis časti s prepínačom dáva cast() v polia.js.
import {h} from '../spolocne/ui.js';
import {znak} from '../obal/ikony.js';
import {tl} from '../obal/sleduj.js';

const jeNadpis = e => e.classList.contains('rp-sk');
export function kartaPrvku(naZmenu) {
  let kluc = null, otvorena = null;      // otvorena = názov súčasti, ktorej karta je otvorená (null = celý prvok)
  const prejdi = k => { otvorena = k; naZmenu(); };
  function poskladaj(k, riadky) {
    if (k !== kluc) { kluc = k; otvorena = null; }
    const casti = [{nadpis: null, R: []}]; for (const e of riadky) if (jeNadpis(e)) casti.push({nadpis: e, R: []}); else casti[casti.length - 1].R.push(e);
    const [{R: [hlava]}, prvaCast] = casti; if (hlava && hlava.meno && casti[0].R.length === 1 && prvaCast && !prvaCast.nadpis.prep && prvaCast.nadpis.nazov === hlava.meno[0]) prvaCast.nadpis = null;      // nadpis časti neopakuje názov karty
    const sucast = c => !!c.nadpis && !!c.nadpis.prep, S = casti.filter(sucast), O = S.find(c => c.nadpis.nazov === otvorena && c.R.length); if (!O) otvorena = null;
    if (O) return [h('div', {trieda: 'rp-h rp-spat'}, tl({n: 'Späť na celý prvok', data: {'data-na-prvok': ''}}, () => prejdi(null), 'lp-hore', znak('vlavo', 18)), h('b', {}, O.nadpis.nazov), O.nadpis.prep), ...O.R];
    const riadok = ({nadpis: {nazov, prep, text}, R}) => h('div', {trieda: 'rp-r rp-suc'}, h('button', {type: 'button', disabled: !R.length, 'data-sucast': nazov, title: R.length ? nazov + ' – nastavenia' : null, onclick: () => prejdi(nazov)}, h('span', {}, nazov), text && R.length ? h('b', {trieda: 'rp-hodn'}, text) : null), prep);
    const prva = casti.findIndex(sucast); return casti.flatMap((c, i) => !sucast(c) ? [c.nadpis, ...c.R] : i === prva ? [h('div', {trieda: 'rp-sk'}, h('span', {}, 'Súčasti')), ...S.map(riadok)] : []).filter(Boolean);
  }
  return {poskladaj};
}
