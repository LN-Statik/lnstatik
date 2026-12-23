// Ľavá lišta (21. 12. používateľ: „A – lišta pri okraji + vysúvacia karta“, potom „J4 – stĺpec podľa režimu“): jeden stĺpec.
// Hore režimy Model · Spoje a šípka (rozbalí stĺpec na názvy) – vždy na rovnakom mieste. Pod nimi podľa režimu:
//   Model = čipy úrovní zhora nadol ako v reze (Strecha · podlažia · Základy; klik = aktívna, dvojklik = jej nastavenia, + = nové podlažie; Page Up a Page Down = o úroveň vyššie a nižšie); Spoje = čip aktívnej úrovne (klik = výber) a použité značky; jeho kartu (knižnica, počty, kontrola) kreslí spoje/stlpec.js.
// Karta sa zatvára len svojou ikonou – klik do plochy ani Esc ju nezavrie; prepnutie na druhý režim jeho kartu hneď otvorí (22. 12. používateľ).
// Ikona Model vysunie kartu Prvky (zoznamPrvkov.js) · Podlažia (urovneKarta.js) · Hladiny – prvky a hladiny sú len tie, ktoré má aktívna úroveň; riadok = prepínač zobrazenia, šípka = presnejšie nastavenia.
// Vlastník: tento súbor; zvonka lavyPanel({stav, zobrazenie, kreslenie, spoje}) → {prvok, spoje() (prepne na režim Spoje), zrus()}.
import {h, vymen} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {noveId} from '../projekt/model.js';
import {pridajPodlazie} from '../model/podlazia.js';
import {vUrovni} from '../model/urovne.js';
import {stlpecSpojov} from '../spoje/stlpec.js';
import {zoznamPrvkov} from './zoznamPrvkov.js';
import {urovneKarta, vyskaM} from './urovneKarta.js';
import {ovladac} from './ovladacRiadku.js';

const KARTY = [['prvky', 'Prvky'], ['podlazia', 'Podlažia'], ['hladiny', 'Hladiny']], mmT = mm => Math.round(mm).toLocaleString('sk-SK');

export function lavyPanel({stav: S, zobrazenie: Z, kreslenie: K, spoje: SP}) {
  // siroka = stĺpec rozbalený na názvy (úrovne s výškou, symboly s popisom)
  let rozbaleneU = false, rezim = 'model', karta = 'prvky', otvorena = false, siroka = false; const rozbalene = new Set();
  const telo = h('div', {trieda: 'lp-telo'}), karty = h('div', {trieda: 'lp-karty'}, KARTY.map(([k, n]) => h('button', {type: 'button', 'data-karta': k, onclick: () => { karta = k; kresli(); }}, n))), cipy = h('div', {trieda: 'lp-cipy'});
  const ikHl = h('button', {trieda: 'lp-hl', type: 'button', 'data-rezim': 'model', title: 'Model – prvky, podlažia a hladiny', onclick: () => prepni('model')}, ikonaK('hladiny', 17));
  const ikSp = h('button', {trieda: 'lp-hl', type: 'button', 'data-rezim': 'spoje', title: 'Spoje – vezmi značku zo stĺpca; ukáž drevá a klikni; Enter = aj na rovnakých miestach; Tab = iná dvojica pri myši; Shift + klik = ešte ďalšie drevo', onclick: () => prepni('spoje')}, ikonaK('spoje', 17));
  const ikRoz = h('button', {trieda: 'lp-hl lp-sir', type: 'button', 'data-siroka': '', onclick: () => { siroka = !siroka; kresli(); }}, ikonaK('dalej', 12));
  const vysuv = h('div', {trieda: 'lp-vys', hidden: true}, karty, telo), stlpec = stlpecSpojov({stav: S, zobrazenie: Z, kreslenie: K, spoje: SP});
  function prepni(k) { otvorena = rezim !== k || !otvorena; const iny = rezim !== k; rezim = k; if (!iny) return kresli(); if (k === 'model' && K.aktivny() === 'spoj') K.nastroj('vyber'); if (k === 'spoje') Z.naUroven('nadzemna'); SP.nastav({zapnute: k === 'spoje'}); if (k !== 'spoje') kresli(); }      // v základoch spoje dreva nie sú
  const prvok = h('aside', {trieda: 'lp'}, h('div', {trieda: 'lp-hore'}, ikHl, ikSp, ikRoz), h('i', {trieda: 'lp-odd'}), cipy, vysuv, stlpec.prvok);
  ['pointerdown', 'wheel'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  const m = () => S.p.model, zmen = fn => S.zmen(fn), prejdi = id => Z.nastav(st => { st.uroven = id; st.skryteU.delete(id); });
  const prvky = zoznamPrvkov({stav: S, zobrazenie: Z, kreslenie: K, rozbalene, obnov: () => kresli()}), podlazia = urovneKarta({stav: S, zobrazenie: Z, kreslenie: K, rozbalene, obnov: () => kresli()});

  function hladiny() {
    const akt = Z.hladina().id, u = Z.uroven(), hlP = p => p.hl || m().hladiny[0].id;
    // len hladiny s prvkami na aktívnej úrovni, aktívna a prázdne (21. 12. používateľ)
    const tu = x => x.id === akt || m().prvky.some(p => hlP(p) === x.id && vUrovni(u, m(), p)) || !m().prvky.some(p => hlP(p) === x.id);
    const riadky = m().hladiny.filter(tu).map(x => { const pocet = m().prvky.filter(p => hlP(p) === x.id).length, id = x.id, hl = f => zmen(M => { const y = M.hladiny.find(z => z.id === id); if (y) f(y); });
      const meno = h('span', {trieda: 'lp-meno', title: 'dvojklik = premenovať', ondblclick: () => { const i = h('input', {value: x.n, spellcheck: 'false', onkeydown: ev => { if (ev.key === 'Enter') i.blur(); ev.stopPropagation(); }, onchange: () => { const t = i.value.trim(); if (t) hl(y => { y.n = t.slice(0, 30); }); else kresli(); }}); meno.replaceWith(i); i.focus(); i.select(); }}, x.n);
      const otv = rozbalene.has('h:' + id);
      const r = h('div', {trieda: 'lp-r lp-hl-r' + (otv ? ' otv' : '') + (id === akt ? ' on' : '') + (x.vid === false ? ' vyp' : ''), onclick: () => Z.nastav(st => { st.hladina = id; })},
        h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', title: 'vlastnosti hladiny', 'data-vlastnosti': id, onclick: ev => { ev.stopPropagation(); otv ? rozbalene.delete('h:' + id) : rozbalene.add('h:' + id); kresli(); }}, ikonaK('dalej', 12)),
        h('span', {trieda: 'lp-akt', title: 'aktívna – nové prvky idú do nej'}), meno,
        ovladac(id, [x.vid !== false, Z.st.lenHladina === id, !!x.zam], [zap => hl(y => { y.vid = zap; }), zap => Z.nastav(s => { s.lenHladina = zap ? id : null; }), zap => hl(y => { y.zam = zap; })]));
      if (!otv) return r;
      // vlastnosti hladiny – rozbalia sa len pre jednu (21. 12. používateľ: „tlačiť alebo nie, priehľadnosť… ako v cad-och“); počet prvkov je tu
      return [r, h('div', {trieda: 'lp-uprava lp-vl'},
        h('label', {}, 'Tlačiť', h('input', {type: 'checkbox', trieda: 'rp-prep', role: 'switch', 'aria-label': 'Tlačiť', checked: x.tlac !== false, 'data-tlac': id, onchange: ev => hl(y => { y.tlac = ev.target.checked; })})),
        h('label', {}, 'Priehľadnosť', h('input', {type: 'range', min: 0, max: 90, step: 10, value: x.prieh || 0, 'aria-label': 'priehľadnosť', 'data-prieh': id, onchange: ev => hl(y => { y.prieh = +ev.target.value; })}), h('i', {}, (x.prieh || 0) + ' %')),
        h('span', {trieda: 'lp-pocet'}, pocet + ' ' + (pocet === 1 ? 'prvok' : pocet > 1 && pocet < 5 ? 'prvky' : 'prvkov')),
        m().hladiny.length > 1 && !pocet ? h('button', {trieda: 'lp-zmaz', type: 'button', onclick: () => zmen(M => { M.hladiny = M.hladiny.filter(z => z.id !== id); })}, 'Zmazať hladinu') : null)];
    });
    return [riadky, h('button', {trieda: 'lp-plus', type: 'button', title: 'pridať hladinu', onclick: () => zmen(M => { const id = noveId(M.hladiny, 'h'); M.hladiny.push({id, n: 'Hladina ' + id.slice(1), vid: true, zam: false, tlac: true, prieh: 0}); })}, ikonaK('plus', 14))];
  }

  // čipy úrovní v lište: najvyššia hore; značka (2.NP → 2, Strecha → S, Základy → Z), celé meno v bubline
  const cip = (u, akcia) => { const p = m().podlazia.find(x => x.id === u.pd), vyska = u.druh === 'podlazie' ? vyskaM(p.z) + ' · ' + mmT(p.h) : ''; return h('button', {trieda: 'lp-cip' + (u.id === Z.uroven().id ? ' on' : '') + (Z.st.skryteU.has(u.id) ? ' vyp' : ''), type: 'button', 'data-uroven': u.id, ...(u.druh === 'podlazie' ? {'data-podlazie': u.pd} : {}), title: u.n + (vyska ? ' · ' + vyska : ''), onclick: akcia,
    ondblclick: () => { rozbalene.add('p:' + u.id); karta = 'podlazia'; otvorena = true; kresli(); }}, siroka ? [h('b', {}, u.n), vyska ? h('small', {}, vyska) : null] : u.sk); };
  function kresliCipy() {
    prvok.classList.toggle('siroka', siroka); ikRoz.title = siroka ? 'zúžiť' : 'rozbaliť'; ikRoz.setAttribute('aria-label', ikRoz.title);
    if (rezim === 'model') { vymen(cipy, Z.urovne().map(u => cip(u, () => prejdi(u.id))), h('button', {trieda: 'lp-cip lp-cip-plus', type: 'button', title: 'pridať podlažie (nad najvyššie)', onclick: () => { let id = null; zmen(M => { id = pridajPodlazie(M, 'hore'); }); prejdi(id); }}, '+')); return; }
    // spoje: čip aktívnej úrovne sa rozbalí na všetky nadzemné (22. 12. používateľ); výber ho zbalí. Použité značky pod ním; klik = do ruky
    const akt = Z.uroven(), U = rozbaleneU ? Z.urovne().filter(u => u.druh !== 'zaklady').map(u => cip(u, () => { rozbaleneU = false; u.id === akt.id ? kresliCipy() : prejdi(u.id); })) : [cip(akt, () => { rozbaleneU = true; kresliCipy(); })];
    vymen(cipy, U, h('i', {trieda: 'lp-odd'}), stlpec.symboly(siroka));
  }
  function kresli() {
    kresliCipy(); vysuv.hidden = !otvorena || rezim !== 'model'; stlpec.prvok.hidden = !otvorena || rezim !== 'spoje'; stlpec.kresli(); ikHl.classList.toggle('on', rezim === 'model'); ikSp.classList.toggle('on', rezim === 'spoje');
    if (vysuv.hidden) return; karty.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.karta === karta));
    if (telo.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;      // nerušiť písanie
    vymen(telo, {prvky, podlazia, hladiny}[karta]());
  }
  // o úroveň vyššie alebo nižšie z klávesnice
  const klavesy = ev => { const kam = {PageUp: -1, PageDown: 1}[ev.key]; if (!kam || !K.naPlochu(ev)) return; ev.preventDefault(); const U = Z.urovne(), u = U[U.findIndex(x => x.id === Z.uroven().id) + kam]; if (u) prejdi(u.id); };
  document.addEventListener('keydown', klavesy);
  S.naZmenu(kresli); Z.naZmenu(kresli); K.naZmenu(kresli); SP.naZmenu(() => { if (rezim === 'spoje') kresli(); }); kresli();      // spoje spočítané v pozadí lištu modelu neprekresľujú
  return {prvok, spoje() { if (rezim !== 'spoje') prepni('spoje'); }, zrus() { document.removeEventListener('keydown', klavesy); }};
}
