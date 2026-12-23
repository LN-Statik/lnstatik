// Karta Prvky v ľavej lište: zhora nadol Strecha · Krov · Stavba · Základy a pod nimi Kresba (čiary, kóty, popisy); prepínač navrchu = len otvorená úroveň, alebo celý dom. Klik na názov = vybrať všetky toho druhu (a otvoriť úroveň, na ktorej sú), klik na nadpis = celá skupina, Shift alebo Ctrl + klik = pridať k výberu; ovládač ukázať · len tento · zamknúť a po rozbalení jednotlivé kusy – rovnaké v jednom riadku s počtom.
//   (23. 12. používateľ: „chýba mi tu možnosť označiť napríklad naraz všetky väzníky“, „jednoduchšie by som mal vedieť selektovať“.)
// Vlastník: tento súbor; zvonka zoznamPrvkov({stav, zobrazenie, kreslenie, rozbalene (Set), obnov}) → () → obsah karty.
import {h} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {dlzkaKresby} from '../model/kresba.js';
import {textVysky} from '../model/kresbaTvary.js';
import {JE_KROV, drevaModelu} from '../model/dreva.js';
import {VLASTNE} from '../model/prvky.js';
import {jeDrevena, typSteny} from '../model/typSteny.js';
import {znackaSteny} from '../model/drevostena.js';
import {maDosky, maLaty} from '../model/latovanie.js';
import {skladbaPrvku} from '../model/skladbyProjektu.js';
import {idyPom} from '../model/pomurnica.js';
import {idOtvoru} from '../model/otvory.js';
import {idCasti} from '../model/liatyBeton.js';
import {druhPrekladu} from '../model/preklady.js';
import {casti} from '../model/castiPoStene.js';
import {vUrovni, prvkyUrovne} from '../model/urovne.js';
import {SKUPINY, DRUHY, SKRYTE, druhPrvku} from './zobrazenie.js';
import {celyZoznam, zapniCelyZoznam} from '../spolocne/skratky.js';
import {ovladac} from './ovladacRiadku.js';

const NAZVY = {pomocna: 'pomocná čiara', kota: 'kóta', kotaU: 'uhlová kóta', kotaR: 'kóta polomeru'}, UROVEN_SKUPINY = {Strecha: 'strecha', Krov: 'strecha', Stavba: 'podlazie', Základy: 'zaklady'};
const IKONA_DRUHU = {stena: 'stena', pom: 'pom', dstena: 'dstena', otvor: 'okno', opl: 'opl', laty: 'laty', veniec: 'veniec', preklad: 'preklad', zaklad: 'zaklad', strecha: 'strecha', vaznik: 'vaznik', krov: 'krov', vaznica: 'vaznica', panel: 'panel', ciara: 'ciara', kruh: 'kruh', obluk: 'obluk', srafa: 'srafa', pomocna: 'pomocna', kota: 'kota', vyska: 'vyska', text: 'text', ...Object.fromEntries(VLASTNE.flatMap(x => x.druhy.map(([k, , , ik]) => [k, ik])))};
const mmT = mm => Math.round(mm).toLocaleString('sk-SK'), dl = p => Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]), velke = t => t[0].toUpperCase() + t.slice(1);

export function zoznamPrvkov({stav: S, zobrazenie: Z, kreslenie: K, rozbalene, obnov}) {
  const m = () => S.p.model, znackaP = p => jeDrevena(p) ? znackaSteny(p, m().typy) : (p.tid || p.id).toUpperCase();
  // kusy druhu na úrovni: {ids (čo sa vyberie), zn (vlastné označenie), t (text), skup (rovnaké kusy majú rovnaký; inak podľa t)}
  function kusy(k, tuna) {
    const W = tuna.filter(p => p.typ === 'stena'), otvory = f => W.flatMap(w => (w.otvory || []).filter(o => f(w, o)).map(o => ({ids: [idOtvoru(w, o)], zn: znackaP(w), t: (o.d === 'okno' ? 'okno ' : 'dvere ') + mmT(o.w) + ' × ' + mmT(o.h)})));
    if (k === 'pom') return W.filter(w => w.pom).map(w => ({ids: idyPom(w), zn: znackaP(w), t: (w.pom.kusy ? w.pom.kusy.map(q => q.s + ' × ' + q.v).filter((x, i, L) => L.indexOf(x) === i).join(', ') : w.pom.s + ' × ' + w.pom.v) + ' · ' + mmT(dl(w)) + ' mm'}));
    if (k === 'otvor') return otvory(() => true); if (k === 'preklad') return otvory(druhPrekladu);
    // veniec a základ po častiach pozdĺž steny; voľný veniec a pás je prvok sám
    const poCastiach = (kl, typ, t) => tuna.flatMap(p => p.typ === typ ? [{ids: [p.id], zn: znackaP(p), t: t(p, p) + ' · ' + mmT(dl(p)) + ' mm'}] : !p[kl] ? [] : casti(p[kl], p.a ? dl(p) : 0).map(c => ({ids: [idCasti(p, kl, c.i)], zn: znackaP(p), t: t(c.q, p) + (p.a ? ' · ' + mmT(c.do - c.od) + ' mm' : '')})));
    if (k === 'veniec') return poCastiach('ven', 'zven', (q, p) => p.typ === 'zven' ? q.s + ' × ' + q.v : 'výška ' + mmT(p.typ === 'sdoska' ? p.v : q.v)); if (k === 'zaklad') return poCastiach('zak', 'zpas', q => q.s + ' × ' + q.v);
    const L = tuna.filter(p => k === 'opl' ? maDosky(skladbaPrvku(m(), p)) : k === 'laty' ? maLaty(skladbaPrvku(m(), p)) : druhPrvku(p) === k); if (!L.length) return [];
    if (JE_KROV(L[0].typ)) { const ids = new Set(L.map(p => p.id)); return drevaModelu(m().prvky, m().typy, m().podlazia).filter(x => ids.has(x.p.id)).map(x => ({ids: [x.p.id], zn: '', t: (x.znacka || x.p.tid) + ' · ' + (x.tvar ? mmT(x.tvar.S[1] - x.tvar.S[0]) + ' mm' : 'bez strechy')})).sort((a, b) => a.t.localeCompare(b.t, 'sk', {numeric: true})); }
    return L.map(p => ({ids: [p.id], zn: znackaP(p), t: textPrvku(p), skup: (p.typ !== 'stena' ? '' : (jeDrevena(p) ? typSteny(m().typy, p.tid).n : p.t + ' × ' + p.v) + ' · ') + textPrvku(p)}));
  }
  const textPrvku = p => p.a && p.b ? mmT(dl(p)) + ' mm' : p.typ === 'kruh' ? 'r ' + mmT(p.r) + ' mm' : p.typ === 'ciara' || p.typ === 'obluk' ? mmT(dlzkaKresby(p)) + ' mm' : p.typ === 'text' || p.typ === 'popis' ? p.t : p.typ === 'vyska' ? textVysky(p.v) : p.typ === 'strecha' || p.typ === 'srafa' ? p.body.length + ' hrany' : p.s ? p.s.map(mmT).join(' × ') : NAZVY[p.typ] || p.typ;
  // rovnaké kusy sú jeden riadok s počtom (22. 12. používateľ: „mám 3 rovnaké väzníky… nech je to zoskupené“); jediný kus má aj svoje označenie
  function riadky(L) { const G = new Map(); for (const q of L) { const k = q.skup || q.t; (G.get(k) || G.set(k, []).get(k)).push(q); } return [...G].map(([k, Q]) => ({popis: Q.length > 1 || !Q[0].zn ? k : Q[0].zn + ' · ' + Q[0].t, ids: Q.flatMap(q => q.ids), n: Q.length})); }
  // kusy, z ktorých na otvorenej úrovni nie je ani jeden, otvoria tú svoju (najvyššiu); pri pridávaní k výberu ostane otvorená táto
  const vyber = (ids, ev, U) => { const pridat = ev.shiftKey || ev.ctrlKey || ev.metaKey, uz = pridat ? K.vybrane() : [], vsetky = pridat && ids.every(id => uz.includes(id)), je = u => ids.some(id => naUrovni(u, m().prvky.find(p => p.id === id.split(':')[0]))), ciel = pridat || je(Z.uroven()) ? null : U.find(je); K.nastroj('vyber'); if (ciel) Z.nastav(st => { st.uroven = ciel.id; st.skryteU.delete(ciel.id); }); K.vyber(vsetky ? uz.filter(id => !ids.includes(id)) : [...new Set([...uz, ...ids])]); };
  const naUrovni = (u, p) => vUrovni(u, m(), p) || p.typ === 'stena' && u.druh === 'zaklady' && !!p.zak;
  let cely = celyZoznam();      // čo je v zozname: celý dom, alebo len otvorená úroveň (23. 12. používateľ: „mohol by som mať prepínač, že iba podlažie alebo všetko“)

  return function karta() {
    // úrovne, z ktorých sú kusy skupiny (kresba je na každej); druh s kusmi z viacerých podlaží sa po rozbalení delí podľa nich
    const st = Z.st, u = Z.uroven(), vyb = new Set(K.vybrane()), odkial = sk => (cely ? Z.urovne() : [u]).filter(x => !UROVEN_SKUPINY[sk] || UROVEN_SKUPINY[sk] === x.druh), P = new Map(DRUHY.map(([k, , sk]) => { const U = odkial(sk); return [sk + ':' + k, U.length ? kusy(k, m().prvky.filter(p => U.some(x => naUrovni(x, p)))) : null]; }));
    // nadpisy skupín sú vždy na svojom mieste, pod nimi len to, čo je nakreslené (23. 12. používateľ: „nech tam bude iba nadpis že základy, ale prvky nech tam nebudú, ktoré ešte neboli nakreslené, aby to nemýlilo“); skrytý, zamknutý alebo jediný ukázaný druh ostáva, aby sa to dalo vrátiť
    const tu = (k, sk) => P.get(sk + ':' + k) && (P.get(sk + ':' + k).length > 0 || st.skryte.has(k) && !SKRYTE.includes(k) || st.zamknute.has(k) || st.lenDruh === k), daSa = k => !st.skryte.has(k) && !st.zamknute.has(k);
    const U0 = cely ? Z.urovne() : [u], spolu = [...new Set(U0.flatMap(x => prvkyUrovne(x, m())))].filter(id => { const p = m().prvky.find(q => q.id === id.split(':')[0]); return daSa(id === p.id ? druhPrvku(p) : 'zaklad'); });
    const rozsah = (v, n, title) => h('button', {type: 'button', trieda: cely === v ? 'on' : '', 'data-rozsah': v ? 'vsetko' : 'uroven', title, onclick: () => { if (cely === v) return; cely = v; zapniCelyZoznam(v); obnov(); }}, n);
    return [h('div', {trieda: 'lp-ctx'}, h('div', {trieda: 'rp-seg lp-rozsah'}, rozsah(false, u.n, 'len ' + u.n), rozsah(true, 'Všetko', 'celý dom zhora nadol')), spolu.length ? h('button', {type: 'button', trieda: 'lp-vsetko', 'data-vyber-uroven': cely ? 'vsetko' : u.id, onclick: ev => vyber(spolu, ev, U0)}, 'Vybrať všetko') : null), SKUPINY.filter(sk => odkial(sk).length).map(skupina)];
    // nadpis skupiny je tlačidlo: označí celú skupinu
    function skupina(sk) { const D = DRUHY.filter(([k, , s0]) => s0 === sk && tu(k, sk)), ids = D.filter(([k]) => daSa(k)).flatMap(([k]) => P.get(sk + ':' + k).flatMap(q => q.ids)); return h('div', {trieda: 'lp-sk'}, h('button', {trieda: 'lp-skh', type: 'button', disabled: !ids.length, 'data-vyber-skupinu': sk, title: ids.length ? 'vybrať celú skupinu; Shift alebo Ctrl = pridať k výberu' : '', onclick: ev => vyber(ids, ev, odkial(sk))}, sk), D.map(([k, n]) => druh(k, n, sk))); }
    function druh(k, n, sk) {
      const L = P.get(sk + ':' + k), otv = rozbalene.has('d:' + k), skr = st.skryte.has(k), mozno = daSa(k) && L.length > 0, U = odkial(sk), ids = L.flatMap(q => q.ids), v = ids.length > 0 && ids.every(id => vyb.has(id));
      const r = h('div', {trieda: 'lp-r' + (otv ? ' otv' : '') + (skr ? ' vyp' : '') + (L.length ? '' : ' prazdny') + (v ? ' vyb' : ''), 'data-druh': k},
        h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', title: otv ? 'zbaliť' : 'jednotlivé kusy', onclick: () => { otv ? rozbalene.delete('d:' + k) : rozbalene.add('d:' + k); obnov(); }}, ikonaK('dalej', 12)),
        h('button', {trieda: 'lp-druh', type: 'button', disabled: !mozno, 'data-vyber-druh': k, title: mozno ? 'vybrať všetky (' + L.length + '); Shift alebo Ctrl = pridať k výberu' : '', onclick: ev => vyber(ids, ev, U)}, h('span', {trieda: 'lp-ikd'}, ikonaK(IKONA_DRUHU[k], sk === 'Kresba' ? 16 : 20)), h('span', {trieda: 'lp-meno'}, velke(n))),
        ovladac(k, [!skr, st.lenDruh === k, st.zamknute.has(k)], [zap => Z.nastav(s => { zap ? s.skryte.delete(k) : s.skryte.add(k); }), zap => Z.nastav(s => { s.lenDruh = zap ? k : null; }), zap => Z.nastav(s => { zap ? s.zamknute.add(k) : s.zamknute.delete(k); })]));
      const riadok = (G, data = {}) => h('button', {trieda: 'lp-pr' + (data['data-vsetky-uroven'] ? ' lp-pr-u' : '') + (G.ids.every(id => vyb.has(id)) ? ' on' : ''), type: 'button', disabled: !mozno, ...data, onclick: ev => vyber(G.ids, ev, U)}, h('span', {}, G.popis), G.n > 1 ? h('b', {}, G.n + ' ×') : null);
      // z viacerých podlaží: pod menom úrovne (tiež tlačidlo) len jej kusy
      const poUrovniach = U.map(x => [x, L.filter(q => naUrovni(x, m().prvky.find(p => p.id === q.ids[0].split(':')[0])))]).filter(([, Q]) => Q.length), viac = UROVEN_SKUPINY[sk] && poUrovniach.length > 1;
      return otv ? [r, h('div', {trieda: 'lp-uprava lp-vl'}, L.length > 1 ? riadok({popis: 'Všetky', ids, n: L.length}, {'data-vsetky': k}) : null, viac ? poUrovniach.map(([x, Q]) => [riadok({popis: x.n, ids: Q.flatMap(q => q.ids), n: Q.length}, {'data-vsetky-uroven': k + ' ' + x.id}), riadky(Q).map(G => riadok(G))]) : riadky(L).map(G => riadok(G)), L.length ? null : h('span', {trieda: 'lp-pocet'}, 'žiadne'))] : r;
    }
  };
}
