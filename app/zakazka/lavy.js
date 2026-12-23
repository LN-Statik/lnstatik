// Ľavá lišta (21. 12. používateľ: „A – lišta pri okraji + vysúvacia karta“, potom „J4 – stĺpec podľa režimu“): jeden stĺpec.
// Hore režimy Model · Spoje a šípka (rozbalí stĺpec na názvy) – vždy na rovnakom mieste. Pod nimi podľa režimu:
//   Model = čipy podlaží (klik = aktívne, dvojklik = úprava, + = nové); Spoje = čip aktívneho podlažia (klik = výber podlažia) a použité značky; jeho kartu (knižnica, počty, kontrola) kreslí spoje/stlpec.js.
// Karta sa zatvára len svojou ikonou – klik do plochy ani Esc ju nezavrie; prepnutie na druhý režim jeho kartu hneď otvorí (22. 12. používateľ).
// Ikona Model vysunie kartu Prvky · Hladiny – ukazuje len to, čo je na aktívnom podlaží; riadok = prepínač zobrazenia, šípka = presnejšie nastavenia.
// Vlastník: tento súbor; zvonka lavyPanel({stav, zobrazenie, kreslenie, spoje}) → {prvok, spoje() (prepne na režim Spoje)}.
import {h, vymen} from '../spolocne/ui.js';
import {dlzkaKresby} from '../model/kresba.js';
import {textVysky} from '../model/kresbaTvary.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {noveId} from '../projekt/model.js';
import {DRUHY, SKRYTE, druhPrvku} from './zobrazenie.js';
import {JE_KROV, drevaModelu} from '../model/dreva.js';
import {stlpecSpojov} from '../spoje/stlpec.js';
import {VLASTNE} from '../model/prvky.js';
import {jeDrevena, typSteny} from '../model/typSteny.js';
import {znackaSteny} from '../model/drevostena.js';
import {maDosky, maLaty} from '../model/latovanie.js';
import {skladbaPrvku} from '../model/skladbyProjektu.js';
import {idOtvoru} from '../model/otvory.js';
import {druhPrekladu} from '../model/preklady.js';

const NAZVY = {pomocna: 'pomocná čiara', kota: 'kóta', kotaU: 'uhlová kóta', kotaR: 'kóta polomeru'};
const IKONA_DRUHU = {stena: 'stena', pom: 'pom', dstena: 'dstena', otvor: 'okno', opl: 'opl', laty: 'laty', veniec: 'veniec', preklad: 'preklad', zaklad: 'zaklad', strecha: 'strecha', vaznik: 'vaznik', krov: 'krov', vaznica: 'vaznica', panel: 'panel', ciara: 'ciara', kruh: 'kruh', obluk: 'obluk', srafa: 'srafa', pomocna: 'pomocna', kota: 'kota', vyska: 'vyska', text: 'text', ...Object.fromEntries(VLASTNE.flatMap(x => x.druhy.map(([k, , , ik]) => [k, ik])))};
const m3 = mm => (mm >= 0 ? '+' : '−') + (Math.abs(mm) / 1000).toFixed(3).replace('.', ',');
const mmT = mm => Math.round(mm).toLocaleString('sk-SK');
const prepinac = (zap, menit, nazov, data = {}) => h('input', Object.assign({type: 'checkbox', trieda: 'rp-prep', role: 'switch', 'aria-label': nazov, checked: zap, onclick: ev => ev.stopPropagation(), onchange: ev => menit(ev.target.checked)}, data));
// ovládač riadku (22. 12. používateľ: „často používané ľahko dostupné, ostatné skryté“): zobraziť · len tento · zamknúť – každé na jeden klik
const ovladac = (id, [vid, len, zam], [menVid, menLen, menZam]) => h('span', {trieda: 'lp-tri'},
  h('button', {type: 'button', 'data-vid': id, trieda: vid ? 'on' : '', title: vid ? 'skryť' : 'ukázať', 'aria-pressed': String(vid), onclick: ev => { ev.stopPropagation(); menVid(!vid); }}, ikonaK(vid ? 'oko' : 'okoNie', 14)),
  h('button', {type: 'button', 'data-len': id, trieda: len ? 'on' : '', title: len ? 'ukázať všetko' : 'len tento', 'aria-pressed': String(len), onclick: ev => { ev.stopPropagation(); menLen(!len); }}, ikonaK('len', 14)),
  h('button', {type: 'button', 'data-zamok': id, trieda: zam ? 'on' : '', title: zam ? 'odomknúť' : 'zamknúť – nedá sa vybrať', 'aria-pressed': String(zam), onclick: ev => { ev.stopPropagation(); menZam(!zam); }}, ikonaK('zamok', 14)));
const volba = (nazov, zap, menit, data) => h('label', {}, nazov, prepinac(zap, menit, nazov, data));

export function lavyPanel({stav: S, zobrazenie: Z, kreslenie: K, spoje: SP}) {
  // siroka = stĺpec rozbalený na názvy (podlažia s úrovňou, symboly s popisom); karta 'podlazia' = úprava podlaží (bez záložiek)
  let rozbaleneP = false, rezim = 'model', karta = 'prvky', otvorena = false, siroka = false; const rozbalene = new Set();
  const telo = h('div', {trieda: 'lp-telo'}), karty = h('div', {trieda: 'lp-karty'}), cipy = h('div', {trieda: 'lp-cipy'});
  const otvor = k => { karta = k; otvorena = true; kresli(); };
  const ikHl = h('button', {trieda: 'lp-hl', type: 'button', 'data-rezim': 'model', title: 'Model – prvky a hladiny', onclick: () => { if (karta === 'podlazia') karta = 'prvky'; prepni('model'); }}, ikonaK('hladiny', 17));
  const ikSp = h('button', {trieda: 'lp-hl', type: 'button', 'data-rezim': 'spoje', title: 'Spoje – vezmi značku zo stĺpca; ukáž drevá a klikni; Enter = aj na rovnakých miestach; Tab = iná dvojica pri myši; Shift + klik = ešte ďalšie drevo', onclick: () => prepni('spoje')}, ikonaK('spoje', 17));
  const ikRoz = h('button', {trieda: 'lp-hl lp-sir', type: 'button', 'data-siroka': '', onclick: () => { siroka = !siroka; kresli(); }}, ikonaK('dalej', 12));
  const vysuv = h('div', {trieda: 'lp-vys', hidden: true}, karty, telo), stlpec = stlpecSpojov({stav: S, zobrazenie: Z, kreslenie: K, spoje: SP});
  function prepni(k) { otvorena = rezim !== k || !otvorena; const iny = rezim !== k; rezim = k; if (!iny) return kresli(); if (k === 'model' && K.aktivny() === 'spoj') K.nastroj('vyber'); SP.nastav({zapnute: k === 'spoje'}); if (k !== 'spoje') kresli(); }
  const prvok = h('aside', {trieda: 'lp'}, h('div', {trieda: 'lp-hore'}, ikHl, ikSp, ikRoz), h('i', {trieda: 'lp-odd'}), cipy, vysuv, stlpec.prvok);
  ['pointerdown', 'wheel'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  const m = () => S.p.model;
  const naPd = p => (m().podlazia.find(x => x.id === p.pd) || m().podlazia[0]).id;      // podlažie prvku ako ho kreslí plocha (neznáme = prvé)
  const zmen = fn => S.zmen(fn);

  const vstup = (hodnota, ulozit, attr = {}) => { const i = h('input', Object.assign({value: hodnota, spellcheck: 'false', onchange: () => ulozit(i.value.trim())}, attr)); i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); ev.stopPropagation(); }); return i; };
  const cislo = (hodnota, ulozit) => vstup(String(hodnota), t => { const v = Math.round(+t.replace(',', '.').replace(/\s/g, '')); if (Number.isFinite(v)) ulozit(v); else kresli(); }, {inputmode: 'numeric'});

  function podlazia() {
    const akt = Z.podlazie().id;
    const riadky = [...m().podlazia].sort((a, b) => b.z - a.z).map(p => { const otv = rozbalene.has('p:' + p.id), pocet = m().prvky.filter(x => x.pd === p.id).length;
      const r = h('div', {trieda: 'lp-r lp-pod' + (p.id === akt ? ' on' : ''), onclick: () => Z.nastav(st => { st.podlazie = p.id; })},
        h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', title: otv ? 'zbaliť' : 'upraviť', onclick: ev => { ev.stopPropagation(); otv ? rozbalene.delete('p:' + p.id) : rozbalene.add('p:' + p.id); kresli(); }}, ikonaK('dalej', 12)),
        h('b', {}, p.n), h('span', {trieda: 'lp-z'}, m3(p.z)), h('span', {trieda: 'lp-n'}, mmT(p.h)));
      if (!otv) return r;
      const id = p.id;
      return [r, h('div', {trieda: 'lp-uprava'},
        h('label', {}, 'Názov', vstup(p.n, t => t && zmen(M => { M.podlazia.find(x => x.id === id).n = t.slice(0, 20); }))),
        h('label', {}, 'Podlaha', cislo(p.z, v => zmen(M => { M.podlazia.find(x => x.id === id).z = v; })), h('i', {}, 'mm')),
        h('label', {}, 'Výška stien', cislo(p.h, v => v > 0 && zmen(M => { M.podlazia.find(x => x.id === id).h = v; })), h('i', {}, 'mm')),
        m().podlazia.length > 1 && !pocet ? h('button', {trieda: 'lp-zmaz', type: 'button', onclick: () => zmen(M => { M.podlazia = M.podlazia.filter(x => x.id !== id); })}, 'Zmazať podlažie') : null)];
    });
    const pridaj = h('button', {trieda: 'lp-plus', type: 'button', title: 'pridať podlažie (nad najvyšším)', onclick: pridajPodlazie}, ikonaK('plus', 14));
    return [riadky, pridaj];
  }

  function prvky() {
    const st = Z.st, skup = {};
    DRUHY.forEach(([k, n, sk]) => { (skup[sk] = skup[sk] || []).push([k, n]); });
    const pd = Z.podlazie().id, tuna = m().prvky.filter(p => naPd(p) === pd);      // len aktívne podlažie (21. 12. používateľ)
    const zoznam = k => k === 'pom' ? tuna.filter(p => p.typ === 'stena' && p.pom) : k === 'otvor' ? tuna.flatMap(w => (w.otvory || []).map(o => ({typ: 'otvor', id: idOtvoru(w, o), w, o}))) : k === 'opl' ? tuna.filter(p => maDosky(skladbaPrvku(m(), p))) : k === 'laty' ? tuna.filter(p => maLaty(skladbaPrvku(m(), p))) : k === 'veniec' ? tuna.filter(p => p.ven) : k === 'zaklad' ? tuna.filter(p => p.zak) : k === 'preklad' ? tuna.flatMap(w => (w.otvory || []).filter(o => druhPrekladu(w, o)).map(o => ({typ: 'otvor', id: idOtvoru(w, o), w, o}))) : tuna.filter(p => druhPrvku(p) === k);
    // druhy, ktoré na podlaží ešte nie sú, sú zbalené dole (22. 12. používateľ: „nech sú zbalené a nech tam zbytočne nevyrušujú“); skrytý alebo zamknutý druh ostáva navrchu
    const tu = k => zoznam(k).length > 0 || st.skryte.has(k) && !SKRYTE.includes(k) || st.zamknute.has(k) || st.lenDruh === k, vsetky = rozbalene.has('ostatne'), casti = f => Object.entries(skup).map(([sk, D]) => [sk, D.filter(([k]) => f(k))]).filter(([, D]) => D.length), zvysok = DRUHY.filter(([k]) => !tu(k)).length;
    return [skupinyDruhov(casti(tu)), zvysok ? h('button', {trieda: 'lp-ostatne' + (vsetky ? ' otv' : ''), type: 'button', 'data-ostatne': '', onclick: () => { vsetky ? rozbalene.delete('ostatne') : rozbalene.add('ostatne'); kresli(); }}, ikonaK('dalej', 12), h('span', {}, 'Ostatné')) : null, vsetky ? skupinyDruhov(casti(k => !tu(k))) : null];
    function skupinyDruhov(C) { return C.map(([sk, D]) => h('div', {trieda: 'lp-sk'}, h('div', {trieda: 'lp-skh'}, h('span', {}, sk)),
    D.map(([k, n]) => { const L = zoznam(k), otv = rozbalene.has('d:' + k), skr = st.skryte.has(k);
      // riadok: šípka · ikona · názov · prepínač zobrazenia; počet až v rozbalení (21. 12. používateľ); druh bez prvkov na podlaží je sivý
      const r = h('div', {trieda: 'lp-r' + (otv ? ' otv' : '') + (skr ? ' vyp' : '') + (L.length ? '' : ' prazdny'), 'data-druh': k},
        h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', title: 'nastavenia', onclick: () => { otv ? rozbalene.delete('d:' + k) : rozbalene.add('d:' + k); kresli(); }}, ikonaK('dalej', 12)),
        h('span', {trieda: 'lp-ikd'}, ikonaK(IKONA_DRUHU[k], ['Stavba', 'Základy', 'Strecha', 'Krov'].includes(sk) ? 20 : 16)), h('span', {trieda: 'lp-meno'}, n[0].toUpperCase() + n.slice(1)),
        ovladac(k, [!skr, st.lenDruh === k, st.zamknute.has(k)], [zap => Z.nastav(s => { zap ? s.skryte.delete(k) : s.skryte.add(k); }), zap => Z.nastav(s => { s.lenDruh = zap ? k : null; }), zap => Z.nastav(s => { zap ? s.zamknute.add(k) : s.zamknute.delete(k); })]));
      if (!otv) return r;
      const vyb = new Set(K.vybrane());
      return [r, h('div', {trieda: 'lp-uprava lp-vl'},
        h('span', {trieda: 'lp-pocet'}, L.length + ' ' + (L.length === 1 ? 'prvok' : L.length > 1 && L.length < 5 ? 'prvky' : 'prvkov')),
        skupiny(L, k === 'pom').map(G => h('button', {trieda: 'lp-pr' + (G.ids.some(id => vyb.has(id)) ? ' on' : ''), type: 'button', onclick: () => { K.nastroj('vyber'); K.vyber(G.ids); }}, h('span', {}, G.popis), G.ids.length > 1 ? h('b', {}, G.ids.length + ' ×') : null)))];
    }))); }
  }
  // rovnaké kusy krovu (značka a dĺžka) sú jeden riadok s počtom; klik vyberie všetky (22. 12. používateľ: „mám 3 rovnaké väzníky… nech je to zoskupené“)
  // tak isto rovnaké steny (hrúbka, výška, dĺžka), pomúrnice a kresba (22. 12. používateľ: „tu rovnaké prvky dúfam tiež zoskupuješ“); jediný kus má aj svoje označenie
  function skupiny(L, pom) { if (!L.length || !JE_KROV(L[0].typ)) { const G = new Map(); for (const p of L) { const t = popis(p).split(' · ').slice(1).join(' · '), k = (jeDrevena(p) ? typSteny(m().typy, p.tid).n + ' · ' : p.typ === 'stena' ? (pom ? [p.pom.s, p.pom.v] : [p.t, p.v]).join(' × ') + ' · ' : '') + t; (G.get(k) || G.set(k, []).get(k)).push(p); }
      return [...G].map(([k, P]) => ({popis: P.length > 1 ? k : popis(P[0]), ids: P.map(p => p.id)})); }
    const G = new Map(), ids = new Set(L.map(p => p.id)); for (const x of drevaModelu(m().prvky, m().typy, m().podlazia)) { if (!ids.has(x.p.id)) continue; const t = (x.znacka || x.p.tid) + ' · ' + (x.tvar ? mmT(x.tvar.S[1] - x.tvar.S[0]) + ' mm' : 'bez strechy'); (G.get(t) || G.set(t, []).get(t)).push(x.p.id); }
    return [...G].map(([t, I]) => ({popis: t, ids: I})).sort((a, b) => a.popis.localeCompare(b.popis, 'sk', {numeric: true})); }
  const popis = p => `${p.typ === 'otvor' ? popis(p.w).split(' · ')[0] : jeDrevena(p) ? znackaSteny(p, m().typy) : (p.tid || p.id).toUpperCase()} · ` + (p.typ === 'otvor' ? (p.o.d === 'okno' ? 'okno ' : 'dvere ') + mmT(p.o.w) + ' × ' + mmT(p.o.h) : p.typ === 'stena' || JE_KROV(p.typ) ? `${mmT(Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]))} mm` : p.typ === 'kruh' ? `r ${mmT(p.r)} mm` : p.typ === 'ciara' || p.typ === 'obluk' ? `${mmT(dlzkaKresby(p))} mm` : p.typ === 'text' || p.typ === 'popis' ? p.t : p.typ === 'vyska' ? textVysky(p.v) : p.typ === 'strecha' || p.typ === 'srafa' ? `${p.body.length} hrany` : NAZVY[p.typ] || p.typ);

  function hladiny() {
    const akt = Z.hladina().id, pd = Z.podlazie().id, hlP = p => p.hl || m().hladiny[0].id;
    // len hladiny s prvkami na aktívnom podlaží, aktívna a prázdne (21. 12. používateľ)
    const tu = x => x.id === akt || m().prvky.some(p => hlP(p) === x.id && naPd(p) === pd) || !m().prvky.some(p => hlP(p) === x.id);
    const riadky = m().hladiny.filter(tu).map(x => { const pocet = m().prvky.filter(p => hlP(p) === x.id).length, id = x.id;
      const meno = h('span', {trieda: 'lp-meno', title: 'dvojklik = premenovať', ondblclick: () => { const i = vstup(x.n, t => { if (t) zmen(M => { M.hladiny.find(y => y.id === id).n = t.slice(0, 30); }); else kresli(); }); meno.replaceWith(i); i.focus(); i.select(); }}, x.n);
      const otv = rozbalene.has('h:' + id), hl = f => zmen(M => { const y = M.hladiny.find(z => z.id === id); if (y) f(y); });
      const r = h('div', {trieda: 'lp-r lp-hl-r' + (otv ? ' otv' : '') + (id === akt ? ' on' : '') + (x.vid === false ? ' vyp' : ''), onclick: () => Z.nastav(st => { st.hladina = id; })},
        h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', title: 'vlastnosti hladiny', 'data-vlastnosti': id, onclick: ev => { ev.stopPropagation(); otv ? rozbalene.delete('h:' + id) : rozbalene.add('h:' + id); kresli(); }}, ikonaK('dalej', 12)),
        h('span', {trieda: 'lp-akt', title: 'aktívna – nové prvky idú do nej'}), meno,
        ovladac(id, [x.vid !== false, Z.st.lenHladina === id, !!x.zam], [zap => hl(y => { y.vid = zap; }), zap => Z.nastav(s => { s.lenHladina = zap ? id : null; }), zap => hl(y => { y.zam = zap; })]));
      if (!otv) return r;
      // vlastnosti hladiny – rozbalia sa len pre jednu (21. 12. používateľ: „tlačiť alebo nie, priehľadnosť… ako v cad-och“); počet prvkov je tu
      const pr = h('input', {type: 'range', min: 0, max: 90, step: 10, value: x.prieh || 0, 'aria-label': 'priehľadnosť', 'data-prieh': id, onchange: ev => hl(y => { y.prieh = +ev.target.value; })});
      return [r, h('div', {trieda: 'lp-uprava lp-vl'},
        volba('Tlačiť', x.tlac !== false, zap => hl(y => { y.tlac = zap; }), {'data-tlac': id}),
        h('label', {}, 'Priehľadnosť', pr, h('i', {}, (x.prieh || 0) + ' %')),
        h('span', {trieda: 'lp-pocet'}, pocet + ' ' + (pocet === 1 ? 'prvok' : pocet > 1 && pocet < 5 ? 'prvky' : 'prvkov')),
        m().hladiny.length > 1 && !pocet ? h('button', {trieda: 'lp-zmaz', type: 'button', onclick: () => zmen(M => { M.hladiny = M.hladiny.filter(z => z.id !== id); })}, 'Zmazať hladinu') : null)];
    });
    return [riadky, h('button', {trieda: 'lp-plus', type: 'button', title: 'pridať hladinu', onclick: () => zmen(M => { const id = noveId(M.hladiny, 'h'); M.hladiny.push({id, n: 'Hladina ' + id.slice(1), vid: true, zam: false, tlac: true, prieh: 0}); })}, ikonaK('plus', 14))];
  }

  // čipy podlaží v lište: najvyššie hore; skratka z názvu (2.NP → 2, 1.PP → P, 2.PP → P2), celé meno v bubline
  const skratka = n => { let x = /^(\d+)\s*\.?\s*NP$/i.exec(n); if (x) return x[1]; x = /^(\d+)\s*\.?\s*PP$/i.exec(n); if (x) return x[1] === '1' ? 'P' : 'P' + x[1]; return n.slice(0, 2); };
  const cip = (p, akt, akcia) => h('button', {trieda: 'lp-cip' + (p.id === akt ? ' on' : ''), type: 'button', 'data-podlazie': p.id, title: p.n + ' · ' + m3(p.z) + ' · ' + mmT(p.h), onclick: akcia,
    ondblclick: () => { rozbalene.add('p:' + p.id); otvor('podlazia'); }}, siroka ? [h('b', {}, p.n), h('small', {}, m3(p.z) + ' · ' + mmT(p.h))] : skratka(p.n));
  function kresliCipy() {
    const akt = Z.podlazie().id, P = [...m().podlazia].sort((a, b) => b.z - a.z), vyber = id => Z.nastav(st => { st.podlazie = id; });
    prvok.classList.toggle('siroka', siroka); ikRoz.title = siroka ? 'zúžiť' : 'rozbaliť'; ikRoz.setAttribute('aria-label', ikRoz.title);
    if (rezim === 'model') { cipy.replaceChildren(...P.map(p => cip(p, akt, () => vyber(p.id))), h('button', {trieda: 'lp-cip lp-cip-plus', type: 'button', title: 'pridať podlažie (nad najvyšším)', onclick: () => pridajPodlazie()}, '+')); return; }
    // spoje: čip aktívneho podlažia sa rozbalí na všetky podlažia (22. 12. používateľ); výber ho zbalí. Použité značky pod ním; klik = do ruky
    const podl = rozbaleneP ? P.map(p => cip(p, akt, () => { rozbaleneP = false; p.id === akt ? kresliCipy() : vyber(p.id); })) : [cip(P.find(p => p.id === akt), akt, () => { rozbaleneP = true; kresliCipy(); })];
    vymen(cipy, podl, h('i', {trieda: 'lp-odd'}), stlpec.symboly(siroka));
  }
  const pridajPodlazie = () => zmen(M => { const vrch = M.podlazia.reduce((a, b) => (b.z > a.z ? b : a)), id = noveId(M.podlazia, 'p'); M.podlazia.push({id, n: (M.podlazia.length + 1) + '.NP', z: vrch.z + vrch.h, h: vrch.h}); });
  function kresli() {
    kresliCipy(); vysuv.hidden = !otvorena || rezim !== 'model'; stlpec.prvok.hidden = !otvorena || rezim !== 'spoje'; stlpec.kresli(); ikHl.classList.toggle('on', rezim === 'model'); ikSp.classList.toggle('on', rezim === 'spoje');
    if (vysuv.hidden) return;
    if (!karty.children.length) karty.append(...[['prvky', 'Prvky'], ['hladiny', 'Hladiny']].map(([k, n]) => h('button', {type: 'button', 'data-karta': k, onclick: () => { karta = k; kresli(); }}, n)));
    karty.hidden = karta === 'podlazia'; karty.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.karta === karta));
    if (telo.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;      // nerušiť písanie
    // pod záložkami podlažie, pre ktoré karta platí (ako na schválenej ukážke)
    vymen(telo, karta === 'podlazia' ? podlazia() : [h('div', {trieda: 'lp-ctx'}, 'podlažie ', h('b', {}, Z.podlazie().n)), karta === 'prvky' ? prvky() : hladiny()]);
  }
  S.naZmenu(kresli); Z.naZmenu(kresli); K.naZmenu(kresli); SP.naZmenu(() => { if (rezim === 'spoje') kresli(); }); kresli();      // spoje spočítané v pozadí lištu modelu neprekresľujú
  return {prvok, spoje() { if (rezim !== 'spoje') prepni('spoje'); }};
}
