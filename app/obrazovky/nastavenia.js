// Nastavenia (koliesko) – len pre správcu; server pustí len správcu. Licencie a používatelia prídu neskôr.
// Zariadenia: schválenie / zamietnutie nových počítačov, vždy potvrdené kódom z overovacej appky.
import {h, vymen, datum, lenCisla} from '../spolocne/ui.js';
import {volaj} from '../jadro/api.js';

const ODDIELY = [['vitajte', 'Vitajte'], ['zariadenia', 'Zariadenia'], ['udalosti', 'Udalosti']];
const UDALOSTI = {'prihlasenie': 'Prihlásenie', 'odhlasenie': 'Odhlásenie', 'zle-heslo': 'Nesprávne heslo', 'nove-zariadenie': 'Nové zariadenie čaká', 'prve-zariadenie': 'Prvé zariadenie', 'zariadenie-zaloznym-kodom': 'Zariadenie povolené záložným kódom', 'zamietnute-zariadenie': 'Pokus zo zamietnutého zariadenia', 'totp-nastavene': 'Overovacia appka nastavená', 'zmena-hesla': 'Zmena hesla', 'zariadenie-povolit': 'Zariadenie schválené', 'zariadenie-zamietnut': 'Zariadenie zamietnuté', 'zariadenie-odobrat': 'Zariadenie odobraté'};
const STAV = {caka: 'čaká na schválenie', povolene: 'povolené', zamietnute: 'zamietnuté'};

export function nastavenia(koren, {ja, priZmene}) {
  let oddiel = 'vitajte';
  const telo = h('div', {trieda: 'ns-telo'}), nav = h('nav', {trieda: 'ns-nav'});
  vymen(koren, h('section', {trieda: 'ns'}, nav, telo));
  const prepni = k => { oddiel = k; vymen(nav, ODDIELY.map(([kk, n]) => h('button', {trieda: kk === oddiel ? 'on' : '', type: 'button', onclick: () => prepni(kk)}, n))); ({vitajte, zariadenia, udalosti})[k](); };

  function vitajte() {
    vymen(telo, h('h1', {}, 'Vitajte v nastaveniach'), h('p', {trieda: 'ns-text'}, `Dobrý deň, ${ja.meno}. Tu budete spravovať používateľov, licencie a zabezpečenie appky.`),
      h('p', {trieda: 'ns-text ns-tlmene'}, 'Zatiaľ sú pripravené Zariadenia (schvaľovanie nových počítačov) a Udalosti (kto sa kedy prihlásil).'));
  }

  async function zariadenia() {
    vymen(telo, h('h1', {}, 'Zariadenia'), h('p', {trieda: 'ns-tlmene'}, 'Načítavam…'));
    let Z; try { Z = (await volaj('/jadro/sprava/zariadenia')).zariadenia; } catch (e) { return vymen(telo, h('h1', {}, 'Zariadenia'), h('p', {trieda: 'pr-chyba'}, e.message)); }
    const riadok = z => h('div', {trieda: 'ns-zar' + (z.stav === 'caka' ? ' caka' : '')},
      h('div', {trieda: 'ns-zar-a'}, h('b', {}, z.popis || 'zariadenie'), z.toto ? h('span', {trieda: 'ns-stitok'}, 'toto zariadenie') : null),
      h('div', {trieda: 'ns-zar-b'}, `${z.pouzivatel} · ${STAV[z.stav] || z.stav} · prvé ${datum(z.vytvorene)} · naposledy ${datum(z.naposledy)}${z.ip ? ' · ' + z.ip : ''}${z.krajina ? ' · ' + z.krajina : ''}`),
      h('div', {trieda: 'ns-zar-c'}, z.stav !== 'povolene' ? h('button', {trieda: 'tl tl-hl', type: 'button', onclick: () => rozhodni(z, 'povolit')}, 'Schváliť') : null,
        z.stav === 'caka' || (z.stav === 'povolene' && !z.toto) ? h('button', {trieda: 'tl', type: 'button', onclick: () => rozhodni(z, 'zamietnut')}, 'Zamietnuť') : null,
        z.stav !== 'caka' && !z.toto ? h('button', {trieda: 'tl', type: 'button', onclick: () => rozhodni(z, 'odobrat')}, 'Odobrať') : null));
    const C = Z.filter(z => z.stav === 'caka'), O = Z.filter(z => z.stav !== 'caka');
    vymen(telo, h('h1', {}, 'Zariadenia'), h('p', {trieda: 'ns-text ns-tlmene'}, 'Každé nové zariadenie musíš schváliť. Každé rozhodnutie potvrdíš kódom z overovacej appky.'),
      C.length ? [h('h2', {}, 'Čakajú na schválenie'), C.map(riadok)] : null, h('h2', {}, 'Všetky zariadenia'), O.length ? O.map(riadok) : h('p', {trieda: 'ns-tlmene'}, 'Žiadne'));
  }

  // potvrdenie kódom (vlastné okno, žiadne systémové dialógy)
  function rozhodni(z, akcia) {
    const nazov = {povolit: 'Schváliť', zamietnut: 'Zamietnuť', odobrat: 'Odobrať'}[akcia];
    const chyba = h('p', {trieda: 'pr-chyba', role: 'alert'}), vstup = lenCisla(h('input', {name: 'kod', inputmode: 'numeric', autocomplete: 'one-time-code', 'aria-label': 'Kód z overovacej appky'}));
    const ok = h('button', {trieda: 'tl tl-hl', type: 'submit'}, nazov), esc = ev => { if (ev.key === 'Escape') zavri(); }, zavri = () => { okno.remove(); document.removeEventListener('keydown', esc); };
    const f = h('form', {trieda: 'ok-karta', novalidate: true}, h('h2', {}, `${nazov} zariadenie`), h('p', {trieda: 'ns-text'}, `${z.popis} · ${z.pouzivatel}`), h('label', {trieda: 'pr-pole'}, h('span', {}, 'Kód z overovacej appky'), vstup), chyba,
      h('div', {trieda: 'pr-tl'}, h('button', {trieda: 'tl', type: 'button', onclick: zavri}, 'Zrušiť'), ok));
    const okno = h('div', {trieda: 'ok', onclick: ev => { if (ev.target === okno) zavri(); }}, f);
    f.addEventListener('submit', async ev => { ev.preventDefault(); if (ok.disabled) return; ok.disabled = true; chyba.textContent = '';
      try { await volaj('/jadro/sprava/zariadenie', {akcia, pouzivatel: z.pouzivatel, id: z.id, kod: vstup.value.trim()}); zavri(); priZmene(); zariadenia(); } catch (e) { chyba.textContent = e.message; } finally { ok.disabled = false; } });
    document.addEventListener('keydown', esc);
    document.body.append(okno); vstup.focus();
  }

  async function udalosti() {
    vymen(telo, h('h1', {}, 'Udalosti'), h('p', {trieda: 'ns-tlmene'}, 'Načítavam…'));
    let U; try { U = (await volaj('/jadro/sprava/udalosti')).udalosti; } catch (e) { return vymen(telo, h('h1', {}, 'Udalosti'), h('p', {trieda: 'pr-chyba'}, e.message)); }
    vymen(telo, h('h1', {}, 'Udalosti'), h('p', {trieda: 'ns-text ns-tlmene'}, 'Posledných 100 udalostí prihlasovania.'),
      h('div', {trieda: 'ns-ud'}, U.map(u => h('div', {trieda: 'ns-ud-r'}, h('span', {}, datum(u.cas)), h('b', {}, UDALOSTI[u.typ] || u.typ), h('span', {}, u.pouzivatel || ''), h('span', {}, [u.detail, u.ip].filter(Boolean).join(' · '))))));
  }

  prepni('vitajte');
}
