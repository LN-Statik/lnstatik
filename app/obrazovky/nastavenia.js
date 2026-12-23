// Nastavenia (koliesko) – len pre správcu; server pustí len správcu. Licencie a používatelia prídu neskôr.
// Zariadenia: schválenie / zamietnutie nových počítačov, vždy potvrdené kódom z overovacej appky.
import {h, vymen, datum, lenCisla, ikona} from '../spolocne/ui.js';
import {okno} from '../spolocne/okno.js';
import {volaj} from '../jadro/api.js';
import {SKRATKY, KLAVESY, skratky, nastavSkratku} from '../spolocne/skratky.js';

const ODDIELY = [['vitajte', 'Vitajte', 'Vitajte v nastaveniach'], ['zariadenia', 'Zariadenia'], ['skratky', 'Skratky']];      // kľúč, názov vľavo, nadpis (ak je iný)
const STAV = {caka: 'čaká na schválenie', povolene: 'povolené', zamietnute: 'zamietnuté'};

// zavretie: × vpravo hore, Esc alebo znova koliesko → späť tam, odkiaľ prišiel (zákazky alebo zákazka); vracia {zrus}
export function nastavenia(koren, {ja, priZmene, naZavri}) {
  let oddiel = 'vitajte';
  const nadpis = h('h1', {}), telo = h('div', {trieda: 'ns-obsah'}), nav = h('nav', {trieda: 'ns-nav'});      // nadpis stojí, posúva sa len obsah pod ním – posuvník nejde popod krížik
  vymen(koren, h('section', {trieda: 'ns'}, nav, h('div', {trieda: 'sp-telo'}, nadpis, telo), h('button', {trieda: 'ns-zavri', type: 'button', title: 'zavrieť (Esc)', 'aria-label': 'zavrieť', onclick: naZavri}, ikona('zavriet', 18))));
  const esc = ev => { if (ev.key === 'Escape' && !document.querySelector('.ok')) naZavri(); };      // okno potvrdenia má vlastný Esc
  document.addEventListener('keydown', esc);
  const prepni = k => { oddiel = k; vymen(nav, ODDIELY.map(([kk, n]) => h('button', {trieda: kk === oddiel ? 'on' : '', type: 'button', onclick: () => prepni(kk)}, n))); const [, nazov, dlhy = nazov] = ODDIELY.find(([kk]) => kk === k); nadpis.textContent = dlhy; telo.scrollTop = 0; ({vitajte, zariadenia, skratky: skratkyOddiel})[k](); };

  function vitajte() {
    vymen(telo, h('p', {trieda: 'ns-text'}, `Dobrý deň, ${ja.meno}. Tu budete spravovať používateľov a zabezpečenie appky. Licencie sú v Správcovi projektu.`),
      h('p', {trieda: 'ns-text ns-tlmene'}, 'Zatiaľ sú pripravené Zariadenia – schvaľovanie nových počítačov a Skratky.'));
  }

  // skratky ovládania (platia na tomto počítači); prepínač sa uloží hneď
  function skratkyOddiel() {
    const S = skratky();
    vymen(telo, h('p', {trieda: 'ns-text ns-tlmene'}, 'Platí na tomto počítači.'),
      SKRATKY.map(([k, nazov, popis]) => { const p = h('button', {trieda: 'ns-prep' + (S[k] ? ' on' : ''), type: 'button', role: 'switch', 'aria-checked': String(S[k]), 'aria-label': nazov, 'data-skratka': k,
        onclick: () => { const on = !p.classList.contains('on'); nastavSkratku(k, on); p.classList.toggle('on', on); p.setAttribute('aria-checked', String(on)); }}, h('i', {}));
        return h('div', {trieda: 'ns-volba'}, h('div', {}, h('b', {}, nazov), h('span', {}, popis)), p); }),
      h('h2', {}, 'Klávesy'), KLAVESY.map(([k, co]) => h('div', {trieda: 'ns-klaves'}, h('kbd', {}, k), h('span', {}, co))));
  }

  async function zariadenia() {
    vymen(telo, h('p', {trieda: 'ns-tlmene'}, 'Načítavam…'));
    let Z = null, chyba = null; try { Z = (await volaj('/jadro/sprava/zariadenia')).zariadenia; } catch (e) { chyba = e.message; }
    if (oddiel !== 'zariadenia') return; if (chyba) return vymen(telo, h('p', {trieda: 'pr-chyba'}, chyba));      // medzitým prepol na iný oddiel – odpoveď ho nesmie prepísať
    const riadok = z => h('div', {trieda: 'ns-zar' + (z.stav === 'caka' ? ' caka' : '')},
      h('div', {trieda: 'ns-zar-a'}, h('b', {}, z.popis || 'zariadenie'), z.toto ? h('span', {trieda: 'ns-stitok'}, 'toto zariadenie') : null),
      h('div', {trieda: 'ns-zar-b'}, `${z.pouzivatel} · ${STAV[z.stav] || z.stav} · prvé ${datum(z.vytvorene)} · naposledy ${datum(z.naposledy)}${z.ip ? ' · ' + z.ip : ''}${z.krajina ? ' · ' + z.krajina : ''}`),
      h('div', {trieda: 'ns-zar-c'}, z.stav !== 'povolene' ? h('button', {trieda: 'tl tl-hl', type: 'button', onclick: () => rozhodni(z, 'povolit')}, 'Schváliť') : null,
        z.stav === 'caka' || (z.stav === 'povolene' && !z.toto) ? h('button', {trieda: 'tl', type: 'button', onclick: () => rozhodni(z, 'zamietnut')}, 'Zamietnuť') : null,
        z.stav !== 'caka' && !z.toto ? h('button', {trieda: 'tl', type: 'button', onclick: () => rozhodni(z, 'odobrat')}, 'Odobrať') : null));
    const C = Z.filter(z => z.stav === 'caka'), O = Z.filter(z => z.stav !== 'caka');
    vymen(telo, h('p', {trieda: 'ns-text ns-tlmene'}, 'Každé nové zariadenie musíš schváliť. Každé rozhodnutie potvrdíš kódom z overovacej appky.'),
      C.length ? [h('h2', {}, 'Čakajú na schválenie'), C.map(riadok)] : null, h('h2', {}, 'Všetky zariadenia'), O.length ? O.map(riadok) : h('p', {trieda: 'ns-tlmene'}, 'Žiadne'));
  }

  // potvrdenie kódom (vlastné okno, žiadne systémové dialógy)
  function rozhodni(z, akcia) {
    const nazov = {povolit: 'Schváliť', zamietnut: 'Zamietnuť', odobrat: 'Odobrať'}[akcia];
    const vstup = lenCisla(h('input', {name: 'kod', inputmode: 'numeric', autocomplete: 'one-time-code', 'aria-label': 'Kód z overovacej appky'}));
    okno({nadpis: `${nazov} zariadenie`, popis: `${z.popis} · ${z.pouzivatel}`, polia: [h('label', {trieda: 'pr-pole'}, h('span', {}, 'Kód z overovacej appky'), vstup)], tlacidlo: nazov,
      naOdoslanie: async () => { await volaj('/jadro/sprava/zariadenie', {akcia, pouzivatel: z.pouzivatel, id: z.id, kod: vstup.value.trim()}); priZmene(); zariadenia(); }});
  }


  prepni('vitajte');
  return {zrus() { document.removeEventListener('keydown', esc); }};
}
