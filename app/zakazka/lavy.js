// Ľavá lišta (21. 12. používateľ vybral „A – lišta pri okraji + vysúvacia karta“): úzka lišta s ikonami Hladiny · Spoje (pripravujeme) a podlažiami ako čipmi
// (klik = aktívne podlažie, + = nové nad najvyšším). Ikona Hladiny vysunie kartu nad plochu s kartami Podlažia · Prvky · Hladiny; klik mimo alebo Esc ju zavrie.
//   Podlažia: názov, podlaha, výška stien; klik = aktívne; rozbalenie = úprava. Prvky: druhy so počtom – skryť, zamknúť, len tento; rozbalenie = zoznam (klik vyberie).
//   Hladiny: aktívna (nové prvky idú do nej), premenovanie, skryť, zamknúť, pridať, zmazať prázdnu; rozbalenie = vlastnosti (tlač, priehľadnosť) a počet prvkov.
// Vlastník: tento súbor; zvonka lavyPanel({stav, zobrazenie, kreslenie}) → {prvok}.
import {h} from '../spolocne/ui.js';
import {dlzkaKresby} from '../model/kresba.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {noveId} from '../projekt/model.js';
import {DRUHY} from './zobrazenie.js';

const IKONA_DRUHU = {stena: 'druhStena', pom: 'druhPom', strecha: 'druhStrecha', ciara: 'ciara', kruh: 'kruh'};
const m3 = mm => (mm >= 0 ? '+' : '−') + (Math.abs(mm) / 1000).toFixed(3).replace('.', ',');
const mmT = mm => Math.round(mm).toLocaleString('sk-SK');
const ikB = (ik, title, akcia, on) => h('button', {trieda: 'lp-ik' + (on ? ' on' : ''), type: 'button', title, 'aria-label': title, onclick: ev => { ev.stopPropagation(); akcia(); }}, ikonaK(ik, 15));

export function lavyPanel({stav: S, zobrazenie: Z, kreslenie: K}) {
  // siroka = čipy podlaží rozbalené na názvy a úrovne (ako kedysi paleta spojov)
  let karta = 'prvky', otvorena = false, siroka = false; const rozbalene = new Set();
  const telo = h('div', {trieda: 'lp-telo'}), karty = h('div', {trieda: 'lp-karty'}), cipy = h('div', {trieda: 'lp-cipy'});
  const ikHl = h('button', {trieda: 'lp-hl', type: 'button', title: 'Podlažia, prvky a hladiny', onclick: () => { otvorena = !otvorena; kresli(); }}, ikonaK('hladiny', 17));
  const vysuv = h('div', {trieda: 'lp-vys', hidden: true}, karty, telo);
  const prvok = h('aside', {trieda: 'lp'}, h('div', {trieda: 'lp-hore'}, ikHl, h('button', {trieda: 'lp-hl', type: 'button', disabled: true, title: 'Spoje – pripravujeme'}, ikonaK('spoje', 17))), h('i', {trieda: 'lp-odd'}), cipy, vysuv);
  // vysunutá karta sa zatvorí klikom mimo lišty alebo Esc
  const mimo = ev => { if (otvorena && !prvok.contains(ev.target)) { otvorena = false; kresli(); } }, esc = ev => { if (otvorena && ev.key === 'Escape' && !(ev.target.closest && ev.target.closest('input'))) { otvorena = false; kresli(); } };
  document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc);
  ['pointerdown', 'wheel'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  const m = () => S.p.model;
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
    const zoznam = k => m().prvky.filter(p => k === 'pom' ? p.typ === 'stena' && p.pom : p.typ === k);
    return Object.entries(skup).map(([sk, D]) => h('div', {trieda: 'lp-sk'}, h('div', {trieda: 'lp-skh'}, h('span', {}, sk),
      ikB(D.every(([k]) => st.skryte.has(k)) ? 'okoNie' : 'oko', 'skryť / ukázať skupinu', () => Z.nastav(s => { const skryt = !D.every(([k]) => s.skryte.has(k)); D.forEach(([k]) => skryt ? s.skryte.add(k) : s.skryte.delete(k)); }))),
    D.map(([k, n]) => { const L = zoznam(k), otv = rozbalene.has('d:' + k), skr = st.skryte.has(k);
      const r = h('div', {trieda: 'lp-r' + (skr ? ' vyp' : '') + (L.length ? '' : ' prazdny')},
        h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', disabled: !L.length, title: 'zoznam', onclick: () => { otv ? rozbalene.delete('d:' + k) : rozbalene.add('d:' + k); kresli(); }}, ikonaK('dalej', 12)),
        h('span', {trieda: 'lp-ikd'}, ikonaK(IKONA_DRUHU[k], 16)), h('span', {trieda: 'lp-meno'}, n[0].toUpperCase() + n.slice(1)),      // počet až v rozbalenom zozname (21. 12. používateľ); prázdny druh je sivý

        ikB(skr ? 'okoNie' : 'oko', skr ? 'ukázať' : 'skryť', () => Z.nastav(s => { skr ? s.skryte.delete(k) : s.skryte.add(k); }), skr),
        ikB('zamok', st.zamknute.has(k) ? 'odomknúť' : 'zamknúť – nedá sa vybrať', () => Z.nastav(s => { s.zamknute.has(k) ? s.zamknute.delete(k) : s.zamknute.add(k); }), st.zamknute.has(k)),
        ikB('len', st.lenDruh === k ? 'ukázať všetko' : 'len tento druh', () => Z.nastav(s => { s.lenDruh = s.lenDruh === k ? null : k; }), st.lenDruh === k));
      if (!otv) return r;
      const vyb = new Set(K ? K.vybrane() : []);
      return [r, h('div', {trieda: 'lp-zoz'}, h('span', {trieda: 'lp-pocet'}, L.length + ' ' + (L.length === 1 ? 'prvok' : L.length < 5 ? 'prvky' : 'prvkov')), L.map(p => h('button', {trieda: 'lp-pr' + (vyb.has(p.id) ? ' on' : ''), type: 'button', disabled: !K, onclick: () => { K.nastroj('vyber'); K.vyber([p.id]); }}, popis(p))))];
    })));
  }
  const popis = p => `${p.id.toUpperCase()} · ` + (p.typ === 'stena' ? `${mmT(Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]))} mm` : p.typ === 'kruh' ? `r ${mmT(p.r)} mm` : p.typ === 'ciara' ? `${mmT(dlzkaKresby(p))} mm` : `${p.body.length} hrany`);

  function hladiny() {
    const akt = Z.hladina().id;
    const riadky = m().hladiny.map(x => { const pocet = m().prvky.filter(p => (p.hl || m().hladiny[0].id) === x.id).length, id = x.id;
      const meno = h('span', {trieda: 'lp-meno', title: 'dvojklik = premenovať', ondblclick: () => { const i = vstup(x.n, t => { if (t) zmen(M => { M.hladiny.find(y => y.id === id).n = t.slice(0, 30); }); else kresli(); }); meno.replaceWith(i); i.focus(); i.select(); }}, x.n);
      const otv = rozbalene.has('h:' + id), hl = f => zmen(M => { const y = M.hladiny.find(z => z.id === id); if (y) f(y); });
      const r = h('div', {trieda: 'lp-r lp-hl-r' + (id === akt ? ' on' : '') + (x.vid === false ? ' vyp' : ''), onclick: () => Z.nastav(st => { st.hladina = id; })},
        h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', title: 'vlastnosti hladiny', 'data-vlastnosti': id, onclick: ev => { ev.stopPropagation(); otv ? rozbalene.delete('h:' + id) : rozbalene.add('h:' + id); kresli(); }}, ikonaK('dalej', 12)),
        h('span', {trieda: 'lp-akt', title: 'aktívna – nové prvky idú do nej'}), meno,
        ikB(x.vid === false ? 'okoNie' : 'oko', x.vid === false ? 'ukázať' : 'skryť', () => zmen(M => { const y = M.hladiny.find(z => z.id === id); y.vid = y.vid === false; }), x.vid === false),
        ikB('zamok', x.zam ? 'odomknúť' : 'zamknúť – nedá sa vybrať', () => zmen(M => { const y = M.hladiny.find(z => z.id === id); y.zam = !y.zam; }), x.zam),
        m().hladiny.length > 1 && !pocet ? h('button', {trieda: 'lp-ik lp-x', type: 'button', title: 'zmazať prázdnu hladinu', onclick: ev => { ev.stopPropagation(); zmen(M => { M.hladiny = M.hladiny.filter(z => z.id !== id); }); }}, '×') : h('i', {trieda: 'lp-ik'}));
      if (!otv) return r;
      // vlastnosti hladiny – rozbalia sa len pre jednu (21. 12. používateľ: „tlačiť alebo nie, priehľadnosť… ako v cad-och“); počet prvkov je tu
      const pr = h('input', {type: 'range', min: 0, max: 90, step: 10, value: x.prieh || 0, 'aria-label': 'priehľadnosť', 'data-prieh': id, onchange: ev => hl(y => { y.prieh = +ev.target.value; })});
      return [r, h('div', {trieda: 'lp-uprava lp-vl'},
        h('label', {}, 'Tlačiť', h('input', {type: 'checkbox', trieda: 'rp-prep', role: 'switch', checked: x.tlac !== false, 'data-tlac': id, onchange: ev => hl(y => { y.tlac = ev.target.checked; })})),
        h('label', {}, 'Priehľadnosť', pr, h('i', {}, (x.prieh || 0) + ' %')),
        h('span', {trieda: 'lp-pocet'}, pocet + ' ' + (pocet === 1 ? 'prvok' : pocet > 1 && pocet < 5 ? 'prvky' : 'prvkov')))];
    });
    return [riadky, h('button', {trieda: 'lp-plus', type: 'button', title: 'pridať hladinu', onclick: () => zmen(M => { const id = noveId(M.hladiny, 'h'); M.hladiny.push({id, n: 'Hladina ' + id.slice(1), vid: true, zam: false}); })}, ikonaK('plus', 14))];
  }

  // čipy podlaží v lište: najvyššie hore; skratka z názvu (2.NP → 2, 1.PP → P, 2.PP → P2), celé meno v bubline
  const skratka = n => { let x = /^(\d+)\s*\.?\s*NP$/i.exec(n); if (x) return x[1]; x = /^(\d+)\s*\.?\s*PP$/i.exec(n); if (x) return x[1] === '1' ? 'P' : 'P' + x[1]; return n.slice(0, 2); };
  function kresliCipy() {
    const akt = Z.podlazie().id, P = [...m().podlazia].sort((a, b) => b.z - a.z);
    prvok.classList.toggle('siroka', siroka);
    cipy.replaceChildren(...P.map(p => h('button', {trieda: 'lp-cip' + (p.id === akt ? ' on' : ''), type: 'button', 'data-podlazie': p.id, title: p.n + ' · ' + m3(p.z) + ' · ' + mmT(p.h), onclick: () => Z.nastav(st => { st.podlazie = p.id; })},
        siroka ? [h('b', {}, p.n), h('small', {}, m3(p.z) + ' · ' + mmT(p.h))] : skratka(p.n))),
      h('button', {trieda: 'lp-cip lp-cip-plus', type: 'button', title: 'pridať podlažie (nad najvyšším)', onclick: () => pridajPodlazie()}, '+'),
      h('button', {trieda: 'lp-cip lp-cip-roz', type: 'button', title: siroka ? 'zúžiť' : 'rozbaliť podlažia', 'aria-label': siroka ? 'zúžiť' : 'rozbaliť podlažia', 'data-siroka': '', onclick: () => { siroka = !siroka; kresliCipy(); }}, ikonaK('dalej', 12)));
  }
  const pridajPodlazie = () => zmen(M => { const vrch = M.podlazia.reduce((a, b) => (b.z > a.z ? b : a)), id = noveId(M.podlazia, 'p'); M.podlazia.push({id, n: (M.podlazia.length + 1) + '.NP', z: vrch.z + vrch.h, h: vrch.h}); });
  function kresli() {
    kresliCipy(); vysuv.hidden = !otvorena; ikHl.classList.toggle('on', otvorena);
    if (!otvorena) return;
    if (!karty.children.length) karty.append(...[['podlazia', 'Podlažia'], ['prvky', 'Prvky'], ['hladiny', 'Hladiny']].map(([k, n]) => h('button', {type: 'button', 'data-karta': k, onclick: () => { karta = k; kresli(); }}, n)));
    karty.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.karta === karta));
    if (telo.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;      // nerušiť písanie
    telo.replaceChildren(...[].concat(...[karta === 'podlazia' ? podlazia() : karta === 'prvky' ? prvky() : hladiny()].flat(3)).filter(Boolean));
  }
  S.naZmenu(kresli); Z.naZmenu(kresli); if (K) K.naZmenu(kresli); kresli();
  return {prvok, zrus() { document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc); }};
}
