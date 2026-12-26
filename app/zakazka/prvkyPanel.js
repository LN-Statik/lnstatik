// Karta Prvky vpravo: čo v dome je, zhora nadol Strecha · Krov · Stavba · Základy a pod nimi Kresba; prepínač navrchu = len zapnuté podlažie, alebo celý dom.
//   Klik na názov = vybrať všetky toho druhu (a prejsť na podlažie, na ktorom sú), klik na nadpis = celá skupina, Shift alebo Ctrl + klik = pridať k výberu; ovládač ukázať · len tento · zamknúť.
//   Šípka na konci riadka prejde na kartu druhu s jednotlivými kusmi a ich počtom, šípka v hlavičke vráti zoznam (26. 12. „toto nechcem rozbaľovacie.. nech prejde na ďalšiu kartu“); v samotnom zozname počty nie sú (21. 12.).
//   (23. 12. používateľ: „chýba mi tu možnosť označiť napríklad naraz všetky väzníky“, „jednoduchšie by som mal vedieť selektovať“.) Zatvorí ju len jej ikona, nie klik na plochu ani Esc (22. 12.).
// Vlastník: tento súbor; zvonka prvkyPanel({stav, zobrazenie, kreslenie}) → {prvok, zrus()} (obal/panely.js). Kusy počíta kusyDruhu.js.
import {h, vymen} from '../spolocne/ui.js';
import {znak} from '../obal/ikony.js';
import {tl} from '../obal/sleduj.js';
import {vUrovni, prvkyUrovne} from '../model/urovne.js';
import {SKUPINY, DRUHY, SKRYTE, druhPrvku} from './zobrazenie.js';
import {celyZoznam, zapniCelyZoznam} from '../spolocne/skratky.js';
import {kusyDruhu} from './kusyDruhu.js';
import {ovladac} from './ovladacRiadku.js';

const UROVEN_SKUPINY = {Strecha: 'strecha', Krov: 'strecha', Stavba: 'podlazie', Základy: 'zaklady'}, velke = t => t[0].toUpperCase() + t.slice(1), PRIDAT = 'Shift alebo Ctrl = pridať k výberu';
export function prvkyPanel({stav: S, zobrazenie: Z, kreslenie: K}) {
  const prvok = h('div', {trieda: 'lp'}), m = () => S.p.model; let otvoreny = null, cely = celyZoznam();      // otvoreny = {sk, k} druh, ktorého karta je otvorená (null = zoznam); cely = celý dom, alebo len zapnuté podlažie (23. 12. „mohol by som mať prepínač, že iba podlažie alebo všetko“)
  const otvor = o => { otvoreny = o; kresli(); }, naUrovni = (u, p) => vUrovni(u, m(), p) || p.typ === 'stena' && u.druh === 'zaklady' && !!p.zak;
  // rovnaké kusy sú jeden riadok s počtom (22. 12. používateľ: „mám 3 rovnaké väzníky… nech je to zoskupené“); jediný kus má aj svoje označenie
  function riadky(L) { const G = new Map(); for (const q of L) { const k = q.skup || q.t; (G.get(k) || G.set(k, []).get(k)).push(q); } return [...G].map(([k, Q]) => ({popis: Q.length > 1 || !Q[0].zn ? k : Q[0].zn + ' · ' + Q[0].t, ids: Q.flatMap(q => q.ids), n: Q.length})); }
  // kusy, z ktorých na zapnutom podlaží nie je ani jeden, zapnú to svoje (najvyššie); pri pridávaní k výberu ostane zapnuté toto
  const vyber = (ids, ev, U) => { const pridat = ev.shiftKey || ev.ctrlKey || ev.metaKey, uz = pridat ? K.vybrane() : [], vsetky = pridat && ids.every(id => uz.includes(id)), je = u => ids.some(id => naUrovni(u, m().prvky.find(p => p.id === id.split(':')[0]))), ciel = pridat || je(Z.uroven()) ? null : U.find(je); K.nastroj('vyber'); if (ciel) Z.nastav(st => { st.uroven = ciel.id; st.skryteU.delete(ciel.id); }); K.vyber(vsetky ? uz.filter(id => !ids.includes(id)) : [...new Set([...uz, ...ids])]); };
  // podlažia, z ktorých sú kusy skupiny (kresba je na každom)
  const odkial = sk => (cely ? Z.urovne() : [Z.uroven()]).filter(x => !UROVEN_SKUPINY[sk] || UROVEN_SKUPINY[sk] === x.druh), kusy = (sk, k) => { const U = odkial(sk); return U.length ? kusyDruhu(m(), k, m().prvky.filter(p => U.some(x => naUrovni(x, p)))) : []; }, daSa = k => !Z.st.skryte.has(k) && !Z.st.zamknute.has(k);
  const tri = k => ovladac(k, [!Z.st.skryte.has(k), Z.st.lenDruh === k, Z.st.zamknute.has(k)], [zap => Z.nastav(s => { zap ? s.skryte.delete(k) : s.skryte.add(k); }), zap => Z.nastav(s => { s.lenDruh = zap ? k : null; }), zap => Z.nastav(s => { zap ? s.zamknute.add(k) : s.zamknute.delete(k); })]);

  function zoznam(vyb) {
    const st = Z.st, U0 = cely ? Z.urovne() : [Z.uroven()], P = new Map(DRUHY.map(([k, , sk]) => [sk + ':' + k, kusy(sk, k)]));
    // nadpisy skupín sú vždy na svojom mieste, pod nimi len to, čo je nakreslené (23. 12. používateľ: „nech tam bude iba nadpis že základy, ale prvky nech tam nebudú, ktoré ešte neboli nakreslené, aby to nemýlilo“); skrytý, zamknutý alebo jediný ukázaný druh ostáva, aby sa to dalo vrátiť
    const tu = (k, sk) => P.get(sk + ':' + k).length > 0 || st.skryte.has(k) && !SKRYTE.includes(k) || st.zamknute.has(k) || st.lenDruh === k, spolu = [...new Set(U0.flatMap(x => prvkyUrovne(x, m())))].filter(id => { const p = m().prvky.find(q => q.id === id.split(':')[0]); return daSa(id === p.id ? druhPrvku(p) : 'zaklad'); });
    const rozsah = (v, n, title) => h('button', {type: 'button', trieda: cely === v ? 'on' : '', 'data-rozsah': v ? 'vsetko' : 'uroven', title, onclick: () => { if (cely === v) return; cely = v; zapniCelyZoznam(v); kresli(); }}, n);
    const riadok = ([k, n, sk]) => { const L = P.get(sk + ':' + k), ids = L.flatMap(q => q.ids), mozno = daSa(k) && L.length > 0, v = ids.length > 0 && ids.every(id => vyb.has(id));
      return h('div', {trieda: 'lp-r' + (st.skryte.has(k) ? ' vyp' : '') + (L.length ? '' : ' prazdny') + (v ? ' vyb' : ''), 'data-druh': k}, h('button', {trieda: 'lp-druh', type: 'button', disabled: !mozno, 'data-vyber-druh': k, title: mozno ? 'vybrať všetky (' + L.length + '); ' + PRIDAT : '', onclick: ev => vyber(ids, ev, odkial(sk))}, h('span', {trieda: 'lp-meno'}, velke(n))), tri(k), tl({n: 'Jednotlivé kusy', vyp: !L.length, data: {'data-kusy': k}}, () => otvor({sk, k}), 'lp-dalej', znak('dalej', 16))); };
    const skupina = sk => { const D = DRUHY.filter(([k, , s0]) => s0 === sk && tu(k, sk)), ids = D.filter(([k]) => daSa(k)).flatMap(([k]) => P.get(sk + ':' + k).flatMap(q => q.ids)); return [h('button', {trieda: 'rp-sk lp-skh', type: 'button', disabled: !ids.length, 'data-vyber-skupinu': sk, title: ids.length ? 'vybrať celú skupinu; ' + PRIDAT : '', onclick: ev => vyber(ids, ev, odkial(sk))}, sk), D.map(riadok)]; };
    return [h('h2', {}, h('span', {}, 'Prvky')), h('div', {trieda: 'rp-seg rp-seg-cela lp-rozsah'}, rozsah(false, Z.uroven().n, 'len ' + Z.uroven().n), rozsah(true, 'Celý dom', 'celý dom zhora nadol')), h('div', {trieda: 'lp-telo'}, SKUPINY.filter(sk => odkial(sk).length).map(skupina),
      spolu.length ? h('button', {type: 'button', trieda: 'lp-akcia', 'data-vyber-uroven': cely ? 'vsetko' : Z.uroven().id, onclick: ev => vyber(spolu, ev, U0)}, 'Vybrať všetko') : null)];
  }
  // karta druhu: z viacerých podlaží pod menom podlažia (tiež tlačidlo) len jeho kusy
  function karta({sk, k}, vyb) {
    const L = kusy(sk, k), U = odkial(sk), mozno = daSa(k) && L.length > 0, poUrovniach = U.map(x => [x, L.filter(q => naUrovni(x, m().prvky.find(p => p.id === q.ids[0].split(':')[0])))]).filter(([, Q]) => Q.length), viac = UROVEN_SKUPINY[sk] && poUrovniach.length > 1;
    const riadok = (G, data = {}, t = '') => h('button', {trieda: 'lp-pr' + t + (G.ids.every(id => vyb.has(id)) ? ' on' : ''), type: 'button', disabled: !mozno, ...data, onclick: ev => vyber(G.ids, ev, U)}, h('span', {}, G.popis), G.n > 1 ? h('b', {}, G.n + ' ×') : null);
    return [h('h2', {trieda: 'lp-spat'}, tl({n: 'Späť na prvky', data: {'data-na-prvky': ''}}, () => otvor(null), 'lp-hore', znak('vlavo', 18)), h('span', {}, velke(DRUHY.find(d => d[0] === k && d[2] === sk)[1])), tri(k)),
      h('div', {trieda: 'lp-telo'}, L.length > 1 ? riadok({popis: 'Všetky', ids: L.flatMap(q => q.ids), n: L.length}, {'data-vsetky': k}) : null, viac ? poUrovniach.map(([x, Q]) => [riadok({popis: x.n, ids: Q.flatMap(q => q.ids), n: Q.length}, {'data-vsetky-uroven': k + ' ' + x.id}, ' lp-pr-u'), riadky(Q).map(G => riadok(G))]) : riadky(L).map(G => riadok(G)))];
  }
  function kresli() { const telo = prvok.querySelector('.lp-telo'), hore = telo ? telo.scrollTop : 0, bola = prvok.dataset.karta, vyb = new Set(K.vybrane()); if (otvoreny && !kusy(otvoreny.sk, otvoreny.k).length) otvoreny = null; prvok.dataset.karta = otvoreny ? otvoreny.k : ''; vymen(prvok, otvoreny ? karta(otvoreny, vyb) : zoznam(vyb)); if (prvok.dataset.karta === bola) prvok.querySelector('.lp-telo').scrollTop = hore; }
  kresli(); const odhlas = [S, Z, K].map(x => x.naZmenu(kresli)); return {prvok, zrus() { odhlas.forEach(f => f()); }};
}
