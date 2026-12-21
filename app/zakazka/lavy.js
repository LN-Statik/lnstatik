// Ľavý panel (ako v starej appke): hore ikony Hladiny (otvorené) · Spoje (pripravujeme), pod nimi karty Podlažia · Prvky · Hladiny.
//   Podlažia: názov, podlaha, výška stien; klik = aktívne; rozbalenie = úprava. Prvky: druhy so počtom – skryť, zamknúť, len tento; rozbalenie = zoznam (klik vyberie).
//   Hladiny: aktívna (nové prvky idú do nej), premenovanie, skryť, zamknúť, pridať, zmazať prázdnu.
// Klik na otvorenú ikonu panel zbalí. Vlastník: tento súbor; zvonka lavyPanel({stav, zobrazenie, kreslenie}) → {prvok}.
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
  let karta = 'podlazia', zbaleny = false; const rozbalene = new Set();
  const telo = h('div', {trieda: 'lp-telo'}), karty = h('div', {trieda: 'lp-karty'});
  const ikHl = h('button', {trieda: 'lp-hl on', type: 'button', title: 'Podlažia, prvky a hladiny', onclick: () => { zbaleny = !zbaleny; kresli(); }}, ikonaK('hladiny', 17));
  const prvok = h('aside', {trieda: 'lp'}, h('div', {trieda: 'lp-hore'}, ikHl, h('button', {trieda: 'lp-hl', type: 'button', disabled: true, title: 'Spoje – pripravujeme'}, ikonaK('spoje', 17))), karty, telo);
  ['pointerdown', 'wheel'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  const m = () => S.p.model;
  const zmen = fn => S.zmen(fn);

  const vstup = (hodnota, ulozit, attr = {}) => { const i = h('input', Object.assign({value: hodnota, spellcheck: 'false', onchange: () => ulozit(i.value.trim())}, attr)); i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); ev.stopPropagation(); }); return i; };
  const cislo = (hodnota, ulozit) => vstup(String(hodnota), t => { const v = Math.round(+t.replace(',', '.').replace(/\s/g, '')); if (Number.isFinite(v)) ulozit(v); else kresli(); }, {inputmode: 'numeric'});

  function podlazia() {
    const akt = Z.podlazie().id;
    const riadky = m().podlazia.map(p => { const otv = rozbalene.has('p:' + p.id), pocet = m().prvky.filter(x => x.pd === p.id).length;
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
    const pridaj = h('button', {trieda: 'lp-plus', type: 'button', title: 'pridať podlažie (nad najvyšším)', onclick: () => zmen(M => { const vrch = M.podlazia.reduce((a, b) => (b.z > a.z ? b : a)), id = noveId(M.podlazia, 'p');
      M.podlazia.push({id, n: (M.podlazia.length + 1) + '.NP', z: vrch.z + vrch.h, h: vrch.h}); })}, ikonaK('plus', 14));
    return [riadky, pridaj];
  }

  function prvky() {
    const st = Z.st, skup = {};
    DRUHY.forEach(([k, n, sk]) => { (skup[sk] = skup[sk] || []).push([k, n]); });
    const zoznam = k => m().prvky.filter(p => k === 'pom' ? p.typ === 'stena' && p.pom : p.typ === k);
    return Object.entries(skup).map(([sk, D]) => h('div', {trieda: 'lp-sk'}, h('div', {trieda: 'lp-skh'}, h('span', {}, sk),
      ikB(D.every(([k]) => st.skryte.has(k)) ? 'okoNie' : 'oko', 'skryť / ukázať skupinu', () => Z.nastav(s => { const skryt = !D.every(([k]) => s.skryte.has(k)); D.forEach(([k]) => skryt ? s.skryte.add(k) : s.skryte.delete(k)); }))),
    D.map(([k, n]) => { const L = zoznam(k), otv = rozbalene.has('d:' + k), skr = st.skryte.has(k);
      const r = h('div', {trieda: 'lp-r' + (skr ? ' vyp' : '')},
        h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', disabled: !L.length, title: 'zoznam', onclick: () => { otv ? rozbalene.delete('d:' + k) : rozbalene.add('d:' + k); kresli(); }}, ikonaK('dalej', 12)),
        h('span', {trieda: 'lp-ikd'}, ikonaK(IKONA_DRUHU[k], 16)), h('span', {trieda: 'lp-meno'}, n), h('span', {trieda: 'lp-n'}, String(L.length)),
        ikB(skr ? 'okoNie' : 'oko', skr ? 'ukázať' : 'skryť', () => Z.nastav(s => { skr ? s.skryte.delete(k) : s.skryte.add(k); })),
        ikB('zamok', st.zamknute.has(k) ? 'odomknúť' : 'zamknúť – nedá sa vybrať', () => Z.nastav(s => { s.zamknute.has(k) ? s.zamknute.delete(k) : s.zamknute.add(k); }), st.zamknute.has(k)),
        ikB('len', st.lenDruh === k ? 'ukázať všetko' : 'len tento druh', () => Z.nastav(s => { s.lenDruh = s.lenDruh === k ? null : k; }), st.lenDruh === k));
      if (!otv) return r;
      const vyb = new Set(K ? K.vybrane() : []);
      return [r, h('div', {trieda: 'lp-zoz'}, L.map(p => h('button', {trieda: 'lp-pr' + (vyb.has(p.id) ? ' on' : ''), type: 'button', disabled: !K, onclick: () => { K.nastroj('vyber'); K.vyber([p.id]); }}, popis(p))))];
    })));
  }
  const popis = p => `${p.id.toUpperCase()} · ` + (p.typ === 'stena' ? `${mmT(Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]))} mm` : p.typ === 'kruh' ? `r ${mmT(p.r)} mm` : p.typ === 'ciara' ? `${mmT(dlzkaKresby(p))} mm` : `${p.body.length} hrany`);

  function hladiny() {
    const akt = Z.hladina().id;
    const riadky = m().hladiny.map(x => { const pocet = m().prvky.filter(p => (p.hl || m().hladiny[0].id) === x.id).length, id = x.id;
      const meno = h('span', {trieda: 'lp-meno', title: 'dvojklik = premenovať', ondblclick: () => { const i = vstup(x.n, t => { if (t) zmen(M => { M.hladiny.find(y => y.id === id).n = t.slice(0, 30); }); else kresli(); }); meno.replaceWith(i); i.focus(); i.select(); }}, x.n);
      return h('div', {trieda: 'lp-r lp-hl-r' + (id === akt ? ' on' : '') + (x.vid === false ? ' vyp' : ''), onclick: () => Z.nastav(st => { st.hladina = id; })},
        h('span', {trieda: 'lp-akt', title: 'aktívna – nové prvky idú do nej'}), meno, h('span', {trieda: 'lp-n'}, String(pocet)),
        ikB(x.vid === false ? 'okoNie' : 'oko', x.vid === false ? 'ukázať' : 'skryť', () => zmen(M => { const y = M.hladiny.find(z => z.id === id); y.vid = y.vid === false; })),
        ikB('zamok', x.zam ? 'odomknúť' : 'zamknúť – nedá sa vybrať', () => zmen(M => { const y = M.hladiny.find(z => z.id === id); y.zam = !y.zam; }), x.zam),
        m().hladiny.length > 1 && !pocet ? h('button', {trieda: 'lp-ik lp-x', type: 'button', title: 'zmazať prázdnu hladinu', onclick: ev => { ev.stopPropagation(); zmen(M => { M.hladiny = M.hladiny.filter(z => z.id !== id); }); }}, '×') : h('i', {trieda: 'lp-ik'}));
    });
    return [riadky, h('button', {trieda: 'lp-plus', type: 'button', title: 'pridať hladinu', onclick: () => zmen(M => { const id = noveId(M.hladiny, 'h'); M.hladiny.push({id, n: 'Hladina ' + id.slice(1), vid: true, zam: false}); })}, ikonaK('plus', 14))];
  }

  function kresli() {
    prvok.classList.toggle('zbaleny', zbaleny); ikHl.classList.toggle('on', !zbaleny);
    if (zbaleny) return;
    if (!karty.children.length) karty.append(...[['podlazia', 'Podlažia'], ['prvky', 'Prvky'], ['hladiny', 'Hladiny']].map(([k, n]) => h('button', {type: 'button', 'data-karta': k, onclick: () => { karta = k; kresli(); }}, n)));
    karty.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.karta === karta));
    if (telo.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;      // nerušiť písanie
    telo.replaceChildren(...[].concat(...[karta === 'podlazia' ? podlazia() : karta === 'prvky' ? prvky() : hladiny()].flat(3)).filter(Boolean));
  }
  S.naZmenu(kresli); Z.naZmenu(kresli); if (K) K.naZmenu(kresli); kresli();
  return {prvok};
}
