// Obrázok odkvapu v paneli (22. 12. používateľ: „aby som chápal, čo sa deje“): skutočný rez okrajom strechy – počíta ho ten istý výpočet ako model na malom dome. Malý obrázok krokvy má klasickú pomúrnicu (s nízkou by krokva šla do steny). Z väzníka len pásy – výplň do schémy odkvapu nepatrí.
// Vlastník: tento súbor; zvonka obrazokOdkvapu(m, strecha, {sirka, vyska, kota}) → svg (kota = s číslami; bez nej malý obrázok na tlačidlo).
import {s} from '../spolocne/ui.js';
import {drevaModelu} from '../model/dreva.js';
import {POMURNICE} from '../projekt/model.js';
import {orez, plocha} from '../model/rovina.js';
import {uhlopriecky} from '../model/prierez.js';
import {oporaPod, vyskaOdkvapu, odPomurnice, typPod, novaStrecha} from '../model/odkvap.js';

const KRIZ_OD = 5;      // px: nižšia pomúrnica je bez uhlopriečok
const KLASIKA = POMURNICE.find(p => p[0] === 'klasika')[2], D = 12000, mm = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)).toLocaleString('sk-SK');

export function obrazokOdkvapu(m, r, {sirka, vyska, kota}) {
  const naj = r.hrany.filter(x => x.d !== 'stit').sort((a, b) => b.u - a.u)[0] || {u: 35}, druh = r.uloz === 'krokva' ? 'krov' : 'vaznik', o0 = oporaPod(m, r) || {v: 0, od: 0, s: 300}, o = !kota && druh === 'krov' && o0.v < KLASIKA.v ? {...o0, ...KLASIKA, od: 80} : o0, presah = Math.max(0, ...r.hrany.map((x, i) => x.d === 'stit' ? 0 : x.p != null ? x.p : r.presah));
  const t = Math.max(o.v ? o.s + 2 * Math.max(0, o.od) : o.s, 100), stena = (id, y) => ({id, typ: 'stena', pd: 'p', a: [-3000, y], b: [3000, y], t, v: 0, pom: o.v ? {s: o.s, v: o.v} : null}), P = typPod(m, r, druh), typ = druh === 'krov' ? {...P, pruty: undefined, kl: false, tram: false} : {id: P.id, t: P.t, hp: P.hp, dp: P.dp, di: P.di, pole: 6000};      // len rozmery dreva – vlastné lomy, prúty a delenie typu do schémy odkvapu nepatria (22. 12. používateľ: „v tých väzníkoch je kopec chýb“)
  const M = {podlazia: [{id: 'p', z: 0, h: 0}], typy: [typ], prvky: [stena('a', t / 2), stena('b', D - t / 2)]};
  const R = {id: 'r', ...novaStrecha(M, {u: naj.u, presah, uloz: r.uloz, vyska: kota ? vyskaOdkvapu(m, r) : null}, {pd: 'p', body: [[-1000, 0], [1000, 0], [1000, D], [-1000, D]]})}; R.hrany[1] = {d: 'stit', u: naj.u}; R.hrany[3] = {d: 'stit', u: naj.u}; const v0 = vyskaOdkvapu({...M, prvky: [...M.prvky, R]}, R), zb = odPomurnice(R) ? o.v : 0, v = zb + v0;
  const x = drevaModelu([...M.prvky, R, {id: 'x', typ: druh, pd: 'p', a: [0, 0], b: [0, D], tid: typ.id}], M.typy, M.podlazia)[0], tgu = Math.tan(naj.u * Math.PI / 180);
  // výrez: od konca presahu po kúsok za stenu; mierka podľa šírky
  const okraj = kota ? 0.34 : 0.1, dlz = presah + t + (kota ? 500 : 350), k = sirka * (1 - okraj) / dlz, X = q => sirka * okraj + (q + presah) * k, dole = Math.min(0, v), Y = z => vyska - (kota ? 36 : 10) - (z - dole) * k, b = q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1);
  const doSteny = d => { const Q = orez(orez(orez(d.B, -1, 0, 1), 1, 0, -t + 1), 0, 1, 1); return Q.length > 2 && Math.abs(plocha(Q)) > 1; };      // drevo v stene = červené, ako v modeli
  const text = (xx, y, t2, a = {}) => { const e = s('text', {x: xx, y, ...a}); e.textContent = t2; return e; }, vy = Y(v), vs = Y(0);
  return s('svg', {viewBox: `0 0 ${sirka} ${vyska}`, class: kota ? 'rp-odkvap' : 'rp-odkvap-m', 'aria-hidden': 'true'},
    s('rect', {x: X(0), y: vs, width: t * k, height: vyska, class: 'stena'}), o.v ? s('rect', {x: X(t / 2 - o.s / 2), y: Y(o.v), width: o.s * k, height: o.v * k, class: 'pom'}) : null, o.v * k > KRIZ_OD ? s('path', {d: uhlopriecky([[t / 2 - o.s / 2, 0], [t / 2 + o.s / 2, 0], [t / 2 + o.s / 2, o.v], [t / 2 - o.s / 2, o.v]]).map(U => `M${U.map(b).join('L')}`).join(''), class: 'pom-kriz'}) : null,
    ...(x.dreva || []).filter(d => d.meno !== 'di' && d.B.some(q => q[0] < 3000)).map(d => s('polygon', {points: d.B.map(b).join(' '), class: 'drevo' + (doSteny(d) ? ' zle' : '')})),
    s('path', {d: `M${b([-presah, v])}L${b([4000, v + (4000 + presah) * tgu])}`, class: 'rovina'}),
    ...(kota ? [s('path', {d: `M8 ${Y(zb)}H${X(zb ? t / 2 - o.s / 2 : 0)}`, class: 'uroven stenova'}), s('path', {d: `M8 ${vy}H${X(-presah)}`, class: 'uroven'}), text(8, Math.abs(vy - Y(zb)) < 16 ? Math.max(vy, Y(zb)) + 13 : Y(zb) + (v0 > 0 ? 13 : -5), zb ? 'pomúrnica' : 'vrch steny'), text(8, vy + (v0 >= 0 || Math.abs(vy - Y(zb)) < 16 ? -6 : 14), mm(v0), {class: 'hlavne'})] : []));
}
