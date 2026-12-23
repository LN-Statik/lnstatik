// Test klasického krovu: časti väzby, nárožné, úžľabné a námetkové krokvy (celé strechy bez kolízií), kontrola chýb, staré projekty bez zmeny a kreslenie v skúšobni. Rozmery sú vymyslené (krov-modely.mjs).
import {dom, domPodla, krov, vaznica, kopia, dreva, kol, kontrola, rad, hrana, vsetkyHrany, KAM, STARE, odtlacok} from './krov-modely.mjs';
import {platneTypy, drevaModelu} from '../../app/model/dreva.js';
import {prienikyVnutri} from '../../app/model/kolizie.js';
import {dosadnutie, TYP_KROVU} from '../../app/model/krov.js';
import {hore, spodok} from '../../app/model/vazba.js';
import {vzorRadu, zadajRad, zalozPlnu} from '../../app/model/plneVazby.js';
import {rozmerDreva, vykazReziva} from '../../app/model/vykaz.js';
import {platneRezivo} from '../../app/model/delenie.js';
import {presahyVaznice, predlz} from '../../app/model/vaznica.js';
import {NOSNIK, NOSNIK0, vyskyNosnika, zadajVysku, nastavVrch} from '../../app/model/nosnik.js';
import {doSteny, nadStlpom, podKrovom} from '../../app/model/podopretie.js';
import {osadStrechu} from '../../app/model/odkvap.js';
import {navrhKrovu} from '../../app/zakazka/kreslenieKrovu.js';
import {doplnModel} from '../../app/projekt/model.js';
import {prichytenie, chyt, TYPY_PRICHYTENIA} from '../../app/zakazka/prichytenie.js';
let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, typeof d === 'string' ? d : JSON.stringify(d)); } };
const blizko = (a, b, tol = 1) => a != null && Math.abs(a - b) <= tol, podla = (V, meno) => V.flatMap(x => x.dreva.filter(d => d.meno === meno)), Zd = d => d.B.map(q => q[1]), Sd = d => d.B.map(q => q[0]), min = Math.min, max = Math.max;
const sTypom = (m, id, zmena) => { Object.assign(m.typy.find(t => t.id === id), zmena); return m; }, chybne = m => dreva(m).filter(x => x.chyba).map(x => x.p.id + ' ' + x.chyba);

{ // staré projekty: typy bez nových vlastností dajú presne to isté drevo ako pred rozšírením krovu (odtlačky z pôvodného kódu)
  const PRED = {sedlo: '2:1xl5anw', 'plna vazba': '4:e2uqsg', valba: '3:10iwa3h', polvalba: '3:1n5hupy', 'strecha nizko': '1:onglf4', 'strecha vysoko': '2:r95j0r', sikma: '2:1399aib', krokvicky: '3:bgz3gv', pruty: '1:6vr5mf', 'bez pomurnic': '1:njj0m'};
  for (const [n, m0] of Object.entries(STARE())) { const m = doplnModel({model: m0}).model, o = odtlacok(drevaModelu(m.prvky, m.typy, m.podlazia)); chk('starý projekt sa nezmenil: ' + n, o === PRED[n], o); }
  const t = platneTypy([{id: 'K1', ks: 80, hrb: 'x', kon: 'k', ham: 1, hz: -5}, {id: 'UK2', ks: 120}])[0]; chk('typ: neznáma voľba a nezmysel dostanú predvolenú hodnotu', t.ks === 80 && t.hrb === 'z' && t.kon === 'k' && t.ham === false && t.hz === TYP_KROVU.hz, t);
}
// sedlo so všetkým: väznice, stĺpiky, klieštiny, hambálok, trám, vzpery
const sedlo = (zmena = {}, V = [2500, 5500], u = 38) => { const m = sTypom(dom(9000, 8000, 'stst', u), 'K1', zmena); m.prvky.push(krov('k1', [2000, -150], [2000, 8150]), krov('k2', [3000, -150], [3000, 8150])); for (const [i, y] of V.entries()) { const w = vaznica('w' + (i + 1), [500, y], [8500, y]); w.z = dosadnutie([...m.prvky, w], m.typy, m.podlazia, w); m.prvky.push(w); } return m; };
{ // časti plnej väzby: výšky a rozmery podľa typu, nič cez seba ani cez väznice
  const T = {ham: true, hz: 2400, kl: true, klz: 1500, tram: true, stl: true, vzp: true, vzh: 700}, m = sedlo(T), V = dreva(m), k = V.find(x => x.p.id === 'k1'), D = n => podla([k], n), z0 = 2800;
  chk('väzba: každá časť raz (klieštiny, stĺpiky a vzpery dve)', ['krokva 2', 'hambálok 1', 'klieština 2', 'väzný trám 1', 'stĺpik 2', 'vzpera 2'].every(t => D(t.slice(0, -2)).length === +t.slice(-1)), k.dreva.map(d => d.meno));
  chk('väzba: hambálok a klieštiny vo výške typu', blizko(min(...Zd(D('hambálok')[0])), z0 + 2400) && blizko(max(...Zd(D('hambálok')[0])), z0 + 2560) && D('klieština').every(d => blizko(min(...Zd(d)), z0 + 1500) && blizko(max(...Zd(d)), z0 + 1680)));
  const w = k.tvar.vaznice[0], tr = D('väzný trám')[0], st = D('stĺpik')[0]; chk('väzba: stĺpik od trámu po spodok väznice', blizko(min(...Zd(st)), max(...Zd(tr))) && blizko(max(...Zd(st)), w.z0) && blizko((min(...Sd(st)) + max(...Sd(st))) / 2, w.s), [Zd(st), w]);
  chk('väzba: nič nejde cez seba ani cez iný prvok a nie je čo vytknúť', !prienikyVnutri(k).length && !kol(m).length && !kontrola(m).length, [prienikyVnutri(k), kol(m), kontrola(m)]);
  const os = 4150, zrk = D('vzpera').map(d => [min(...Sd(d)) - os, max(...Sd(d)) - os]).sort((a, b) => a[0] - b[0]); chk('väzba: vzpery sú súmerné', blizko(zrk[0][0], -zrk[1][1]) && blizko(zrk[0][1], -zrk[1][0]), zrk);
  for (const [n, zm, V2] of [['dva hambálky z bokov', {hd: true}], ['vzpery ku krokve', {vzk: 'k', vzh: 1300}], ['ležatá stolica', {stx: 700, vzp: false}], ['bez trámu', {tram: false}], ['vešadlo – jeden stĺpik v hrebeni', {kl: false, ham: false, hrb: 'v'}, [4000]]]) { const q = sedlo({...T, ...zm}, V2), x = dreva(q).find(p => p.p.id === 'k1'); chk('väzba – ' + n + ': bez prienikov', !prienikyVnutri(x).length && !kol(q).length && !x.tvar.mimo.length, [prienikyVnutri(x), kol(q), x.tvar.mimo]); }
  const lez = podla([dreva(sedlo({...T, stx: 700, vzp: false})).find(p => p.p.id === 'k1')], 'stĺpik')[0], dole = lez.B.filter(q => blizko(q[1], min(...Zd(lez)))).map(q => q[0]); chk('ležatá stolica: päta je bližšie k stene o zadanú hodnotu', blizko((min(...dole) + max(...dole)) / 2, w.s - 700), lez.B);
  const vys = dreva(sedlo({ham: true, hz: 9000}))[2]; chk('hambálok nad hrebeňom nevznikne a väzba o tom vie', !podla([vys], 'hambálok').length && vys.tvar.mimo.includes('hambálok'));
}
{ // tvar krokvy: koniec v presahu, hrebeň, dovolený zárez
  const kr = zm => podla([dreva(sedlo(zm)).find(x => x.p.id === 'k1')], 'krokva'), k = Math.tan(38 * Math.PI / 180), h = Math.hypot(1, k), lava = L => L.find(d => min(...Sd(d)) < 0), dolny = d => d.B.filter(q => q[0] < min(...Sd(d)) + 400).sort((a, b) => a[1] - b[1])[0];
  const z = lava(kr({})), kk = lava(kr({kon: 'k'})), v = lava(kr({kon: 'v', konv: 110})), A = d => d.B.reduce((a, b) => b[0] < a[0] - 1e-6 || blizko(b[0], a[0], 1e-6) && b[1] > a[1] ? b : a);
  chk('koniec zvislý: čelo je zvislé', z.B.filter(q => blizko(q[0], min(...Sd(z)), 0.5)).length === 2);
  { const [p, q] = [A(kk), dolny(kk)]; chk('koniec kolmý: čelo je kolmé na krokvu a má jej výšku', blizko((q[0] - p[0]) * 1 + (q[1] - p[1]) * k, 0, 2) && blizko(Math.hypot(q[0] - p[0], q[1] - p[1]), 160), kk.B); }
  { const L = v.B.filter(q => blizko(q[0], min(...Sd(v)), 0.5)).map(q => q[1]), sp = v.B.filter(q => blizko(q[1], min(...Zd(v)), 0.5)); chk('koniec podrezaný: zvislé čelo výšky konv a vodorovný spodok', L.length === 2 && blizko(max(...L) - min(...L), 110) && sp.length === 2, v.B); }
  const p = kr({hrb: 'p'}), hl = p.filter(d => !d.cast), j = p.filter(d => d.cast); chk('preplátovanie: dve krokvy a dva jazyky, každý na polovicu hrúbky a bez prieniku', hl.length === 2 && j.length === 2 && j.every(d => blizko(d.k1 - d.k0, 50)) && !prienikyVnutri(dreva(sedlo({hrb: 'p'})).find(x => x.p.id === 'k1')).length, p.map(d => [d.k0, d.k1]));
  chk('preplátovanie: výkaz počíta krokvu celú aj s jazykom', hl.every(d => blizko(rozmerDreva(d).L, rozmerDreva(z).L + 160 / Math.tan(76 * Math.PI / 180))), [hl.map(d => rozmerDreva(d).L), rozmerDreva(z).L]);
  const m = sedlo({hrb: 'v'}, [2500, 4000, 5500]), x = dreva(m).find(q => q.p.id === 'k1'), w = x.tvar.vaznice[1]; chk('hrebeň na väznici: krokvy končia na jej bokoch, väznica je vrchom v streche', podla([x], 'krokva').every(d => max(...Sd(d)) <= w.s0 + 0.6 || min(...Sd(d)) >= w.s1 - 0.6) && w.z <= hore(x.tvar.H.slice(1).map((q, i) => { const a = x.tvar.H[i], kk = (q[1] - a[1]) / (q[0] - a[0]); return [a[0], q[0], kk, a[1] - kk * a[0]]; }), w.s0) + 1 && !kol(m).length, [w, kol(m)]);
  const plytko = sedlo({zmax: 20}); chk('zárez hlbší ako dovolený: krokva sa nezareže a ukáže sa ako prienik s dôvodom', kol(plytko).length > 0 && kontrola(plytko).some(q => /najviac 20|viac ako/.test(q.text)), kontrola(plytko));
}
{ // plné a prázdne väzby v jednom rade
  const m = dom(12000, 8000); rad(m, {}, [0, 0], [0, 8000], [12000, 4000]); const K = m.prvky.filter(p => p.typ === 'krov'), plna = zalozPlnu(m, m.typy.find(t => t.id === 'K1')); zadajRad(K, 4, plna, 'K1');
  chk('plné väzby: každá štvrtá od prvej', K.map(p => p.tid === plna ? 1 : 0).join('') === '1000100010001', K.map(p => p.tid)); chk('plné väzby: vzor sa z radu prečíta späť', JSON.stringify(vzorRadu(K)) === JSON.stringify({n: 4, plna, prazdna: 'K1'}), vzorRadu(K));
  K[2].tid = plna; chk('plné väzby: ručne zmenená jedna nie je vzor', vzorRadu(K) === null);
  const n = dom(12000, 8000), N = navrhKrovu('krov', n, [[0, 0], [0, 8000]], [12000, 4000], {roz: 1000, koniec: true, tid: 'K1', kazda: 3, tidP: plna}, KAM); n.typy = m.typy; const M = navrhKrovu('krov', n, [[0, 0], [0, 8000]], [12000, 4000], {roz: 1000, koniec: true, tid: 'K1', kazda: 3, tidP: plna}, KAM); chk('plné väzby: rad jedným ťahom má dva typy', N.ids.length === 13 && M.prvky.filter(p => p.typ === 'krov').map(p => p.tid === plna ? 1 : 0).join('') === '1001001001001');
}
// celé strechy: krokvy väzby v rade, nárožné a úžľabné jedným klikom, námetkové v rade – bez kolízie a bez jedinej vety
const cele = (n, m) => { const K = kol(m), L = kontrola(m), Z = chybne(m); chk(n + ': bez kolízie, bez chýb a bez viet', !K.length && !L.length && !Z.length, [K.slice(0, 3), L.slice(0, 3), Z]); };
{
  for (const u of [22, 35, 45, 52]) { const m = dom(11700, 7700, 'ssss', u); chk('valba: 4 nárožia', vsetkyHrany(m) === 4); rad(m, {}, [600, -150], [600, 7850], [11100, 3000]); rad(m, {}, [-150, 600], [11850, 600], [4000, 7100]); cele('valba ' + u + '°', m);
    if (u === 35) { const V = dreva(m), nk = V.find(x => x.p.tid === 'NK1'), kr = podla([nk], 'krokva')[0], k = Math.tan(35 * Math.PI / 180) / Math.SQRT2; chk('nárožná: leží o pokles nižšie – hrany v rovine strechy', blizko(hore([[0, 1e4, k, nk.tvar.H[0][1] - k * nk.tvar.H[0][0]]], 0), 2800 + m.prvky.find(p => p.typ === 'strecha').dz - Math.tan(35 * Math.PI / 180) * 70 / Math.SQRT2, 1), nk.tvar.H); chk('nárožná: ide celá od rohu odkvapu po hrebeň (v osi sa stretne s druhou)', blizko(min(...Sd(kr)), -500 * Math.SQRT2) && blizko(max(...Sd(kr)), 4000 * Math.SQRT2 + 70), Sd(kr));
      sTypom(m, 'NK1', {skos: true}); cele('valba so skosenou nárožnou', m); chk('skosená nárožná: hrana je v nároží, boky zreže výkres podľa oboch rovín', podla(dreva(m), 'krokva').filter(d => d.skos).length === 4 && podla(dreva(m), 'krokva').filter(d => d.skos).every(d => d.skos.length === 2)); } }
  const stan = dom(9000, 9000, 'ssss', 38); vsetkyHrany(stan); rad(stan, {}, [600, -150], [600, 9150], [8400, 3000]); rad(stan, {}, [-150, 600], [9150, 600], [4000, 8400]); cele('stanová strecha', stan);
  // polvalba: valba len po výšku pv, nad ňou štít
  for (const u of [30, 45]) { const m = dom(10000, 7000, 'spsp', u), xp = -150 + 1000 / Math.tan(u * Math.PI / 180); chk('polvalba: 4 krátke nárožia, štít nad ňou nie je hrana', vsetkyHrany(m) === 4); rad(m, {}, [xp + 60, -150], [xp + 60, 7150], [9940 - xp, 3000]); for (const X of [x => x, x => 10000 - x]) rad(m, {pred: 'KR', roz: 900}, [X(-150), 700], [X(xp), 700], [0, 6300]); cele('polvalba ' + u + '°', m); chk('polvalba: námetkové od odkvapu po štít', dreva(m).filter(x => x.p.tid === 'KR1').length >= 14); }
  const TV = {L: [[0, 0], [11000, 0], [11000, 7000], [7000, 7000], [7000, 13000], [0, 13000]], 'L nerovnaké': [[0, 0], [12000, 0], [12000, 8000], [6000, 8000], [6000, 14000], [0, 14000]], T: [[0, 0], [14000, 0], [14000, 7000], [10000, 7000], [10000, 12000], [4000, 12000], [4000, 7000], [0, 7000]]};
  for (const [n, B] of Object.entries(TV)) for (const u of [30, 45]) for (const stity of [false, true]) { const T = n === 'T', m = domPodla(B, u, stity ? (T ? 'stssstst'.slice(0, 1) + 'tsstsst' : 'stsst' + 's') : undefined), KR = {pred: 'KR'}, X = max(...B.map(p => p[0])), Y = max(...B.map(p => p[1])); vsetkyHrany(m);
    if (T) { rad(m, {}, [500, 0], [500, 7000], [X - 500, 3000]); rad(m, {}, [4000, 11500], [10000, 11500], [7000, 500]); if (!stity) { rad(m, KR, [0, 500], [500, 500], [1000, 6500]); rad(m, KR, [X, 500], [X - 500, 500], [1000, 6500]); rad(m, KR, [4500, Y], [4500, Y - 500], [9500, 3000]); } }
    else { const xb = B[3][0], yb = B[2][1]; rad(m, {}, [500, 0], [500, yb], [X - 500, 3000]); rad(m, {}, [0, Y - 500], [xb, Y - 500], [3000, 500]); if (!stity) { rad(m, KR, [X, 500], [X - 500, 500], [1000, yb - 500]); rad(m, KR, [500, Y], [500, Y - 500], [xb - 500, 3000]); } }
    chk(n + ': úžľabná krokva je v streche', dreva(m).some(x => x.p.tid === 'UK1' && x.tvar)); cele(`${n} ${u}° ${stity ? 'so štítmi' : 's valbami'}`, m); }
}
{ // námetkové: jeden ťah = rad s vlastnými dĺžkami, narovnaný po spáde; druhá nárožná na tom istom mieste nevznikne
  const m = dom(11700, 7700, 'ssss', 38); for (const K of [[1500, 1500], [10000, 1500]]) hrana(m, 'NK', K); const ids = rad(m, {pred: 'KR'}, [1000, -150], [950, 950], [10700, 900]), V = dreva(m).filter(x => ids.includes(x.p.id)), L = V.map(x => Math.round(x.tvar.S[1] - x.tvar.S[0]));
  chk('námetkové: rad je kolmo na odkvap, aj keď druhý klik chytil šikmé nárožie', V.length === 11 && V.every(x => Math.abs(x.u[0]) < 1e-6), V.map(x => x.u)); chk('námetkové: dĺžka rastie po hrebeň a potom klesá', L.slice(0, 4).every((v, i) => !i || v > L[i - 1]) && L.slice(-3).every((v, i, A) => !i || v < A[i - 1]), L); cele('rad námetkových', m);
  chk('nárožná: druhá na tom istom nároží nevznikne', hrana(m, 'NK', [1500, 1500]) === 'Krokva tu už je.'); chk('úžľabná na valbe: povie, že úžľabie nie je', hrana(m, 'UK', [1500, 1500]) === 'Strecha tu nemá úžľabie.');
}
{ // väznica: päta stĺpika na podpere, pásiky aj od stĺpikov plných väzieb
  const m = sedlo({tram: true, stl: true}); sTypom(m, 'P1', {stlpiky: true, nao: true, prvy: 1500, roz: 9000, pasiky: true}); const w = dreva(m).find(x => x.p.id === 'w1'), st = podla([w], 'stĺpik'); chk('väznica: stĺpik na väznom tráme, mimo neho v zadanej výške', st.length === 2 && blizko(min(...Zd(st[0])), 2800 + 250) && blizko(min(...Zd(st[1])), 2800), st.map(Zd)); chk('väznica: pásiky aj pri stĺpikoch plných väzieb', podla([w], 'pásik').length >= 4, podla([w], 'pásik').length);
}
{ // konce väznice: presah za líce štítov ako číslo, po okraj strechy tlačidlom
  const m = dom(10000, 7000), w = vaznica('w1', [500, 2200], [9500, 2200]), x = presahyVaznice(m.prvky, m.podlazia, w); chk('väznica: presah za štít a po okraj strechy', x.steny.join() === '-650,-650' && x.strecha.join() === '-1150,-1150', x); predlz(w, -x.strecha[0], -x.strecha[1]); chk('väznica: po okraj strechy presahuje štít o presah strechy', presahyVaznice(m.prvky, m.podlazia, w).steny.join() === '500,500' && w.a[0] === -650 && w.b[0] === 10650, w);
}
const nosnik = (id, a, b, o = {}) => ({id, typ: 'nosnik', ...KAM, a, b, ...kopia(NOSNIK0), ...o});
{ // nosník: výšky, uloženie v stene, kapsa, dosadnutie stĺpa a krovu
  const m = dom(10000, 7000), pd = m.podlazia[0], n = nosnik('no1', [150, 3500], [9850, 3500]); chk('nosník: predvolene vrch v úrovni stien', vyskyNosnika(n, pd).join() === '2600,2800');
  zadajVysku(n, pd, {ref: 'spodok'}); zadajVysku(n, pd, {od: 'podlaha'}); chk('nosník: iný spôsob merania ho neposunie', vyskyNosnika(n, pd).join() === '2600,2800' && n.z === 2600, n); nastavVrch(n, pd, 2900); chk('nosník: nastavenie vrchu', vyskyNosnika(n, pd).join() === '2700,2900'); nastavVrch(n, pd, 2800);
  Object.assign(n, doSteny(m.prvky, n, pd)); chk('nosník: konce sa uložia o 200 do stien', n.a[0] === -50 && n.b[0] === 10050, [n.a, n.b]); m.prvky.push(n); chk('nosník: v kapse steny nie je kolízia', !kol(m).length, kol(m));
  const h = kopia(m); h.prvky.at(-1).b = [10150, 3500]; chk('nosník: hlbšie ako uloženie je prienik s dôvodom', kol(h).some(k => k.preco === 'nosník zasahuje do steny'), kol(h)); const nad = nosnik('no2', [0, 2000], [10000, 2000], {ref: 'spodok', z: 0}); chk('nosník: na stene ostane, ako je nakreslený', JSON.stringify(doSteny(m.prvky, nad, pd)) === JSON.stringify({a: [0, 2000], b: [10000, 2000]}));
  const sl = {id: 'sl1', typ: 'stlp', ...KAM, a: [5000, 3500], s: [140, 140], u: 0}, na = nadStlpom(dreva(m), sl, 0); chk('stĺp: nájde spodok nosníka nad sebou', na && blizko(na.z, 2600) && na.x.p.id === 'no1', na); m.prvky.push(sl); chk('stĺp vyšší ako nosník je v kolízii, po dosadnutí nie', kol(m).length === 1 && (sl.v = na.z, !kol(m).length), kol(m));
  chk('nosník: oceľ sa neráta do reziva', vykazReziva(dreva({...m, prvky: [{...n, mat: 'ocel'}]}), platneRezivo()).length === 0 && vykazReziva(dreva({...m, prvky: [n]}), platneRezivo())[0].b === 200); chk('nosník: nezmysel v súbore neprejde, chýbajúce sa doplní', !NOSNIK.platny({a: [0, 0], b: [0, 0], s: [1, 1]}) && (() => { const q = {a: [0, 0], b: [5, 5], s: [100, 200], mat: 'zlato'}; return NOSNIK.platny(q) && q.mat === 'drevo' && q.ul === 200; })());
  // terasa: strecha predĺžená nad nosník na stĺpoch – krokvy aj väzníky na ňom ležia
  const t = dom(10000, 7000, 'stst', 25), r = t.prvky[4], no = nosnik('no1', [0, -2800], [10000, -2800]); r.body = [[-150, -2950], [10150, -2950], [10150, 7150], [-150, 7150]]; r.dz = 0; t.prvky.push(no); osadStrechu(t, r, 'krokva'); rad(t, {}, [500, -2950], [500, 7150], [9500, 3000]);
  const zk = podKrovom(t, dreva(t), no); nastavVrch(no, pd, zk); const x = dreva(t).find(q => q.p.typ === 'krov'), o = x.tvar.opory[0]; chk('nosník: krokvy na ňom ležia so zárezom ako na pomúrnici', o.nosnik === 'no1' && blizko(o.z - min(...x.dreva[0].B.filter(q => q[0] > o.s0 + 5 && q[0] < o.s1 - 5).map(q => q[1]), 1e9), 0) || !kol(t).length && !kontrola(t).length, [zk, kol(t), kontrola(t)]); cele('krov nad terasou na nosníku', t);
  const v = dom(10000, 7000, 'stst', 25), rv = v.prvky[4], nv = nosnik('no1', [0, -2800], [10000, -2800]); v.prvky.forEach(p => { if (p.pom) p.pom = {s: 145, v: 45}; }); rv.body = kopia(r.body); rv.dz = 0; v.prvky.push(nv); osadStrechu(v, rv, 'hp'); rad(v, {}, [500, -2950], [500, 7150], [9500, 3000], 'vaznik'); const zv = podKrovom(v, dreva(v), nv); nastavVrch(nv, pd, zv); const vz = dreva(v).find(q => q.p.typ === 'vaznik');
  chk('nosník: väzník naň dosadne ako na stenu', blizko(zv, 2845) && vz.tvar.opory.some(q => q.nosnik) && !kol(v).length, [zv, kol(v)]); const nizky = kopia(v); nizky.prvky.find(p => p.id === 'no1').z = -900; chk('nosník nižšie ako steny väzník nenesie', !dreva(nizky).find(q => q.p.typ === 'vaznik').tvar.opory.some(q => q.nosnik));
}
{ // kontrola: hotový krov bez viet; krokva bez podpery, nízka strecha, väznica pod krokvami a mimo nich; opravy naozaj opravia
  const m = dom(10000, 7000); m.prvky.push(krov('k1', [2000, -150], [2000, 7150]), krov('k2', [3000, -150], [3000, 7150]), vaznica('w1', [500, 2200], [9500, 2200])); m.prvky.at(-1).z = dosadnutie(m.prvky, m.typy, m.podlazia, m.prvky.at(-1));
  chk('kontrola: správny krov nemá žiadnu vetu', !kontrola(m).length, kontrola(m));
  const n = kopia(m); n.prvky[4].dz += 90; let L = kontrola(n); chk('kontrola: strecha vysoko – krokvy neležia, jeden riadok pre obe', L.length === 2 && L.some(q => q.text === 'Krokva neleží na pomúrnici – medzera 60.' && q.ids.join() === 'k1,k2' && q.oprava.n === 'Osadiť strechu') && L.some(q => q.ids.join() === 'w1'), L);
  const o = kopia(m); o.prvky = o.prvky.filter(p => p.id !== 'w1'); o.prvky[4].dz -= 90; L = kontrola(o); chk('kontrola: strecha nízko – zárez hlbší ako dovolený, tlačidlo osadí strechu', L.length === 1 && /Zárez na pomúrnici by mal 120 – viac ako polovicu/.test(L[0].text) && L[0].oprava.n === 'Osadiť strechu', L);
  L[0].oprava.fn(o); chk('kontrola: po osadení je krov v poriadku', !kontrola(o).length && !kol(o).length, [kontrola(o), kol(o)]);
  const w = kopia(m); w.prvky.at(-1).z -= 80; L = kontrola(w); chk('kontrola: väznica nízko – medzera a tlačidlo', L.length === 1 && /^Krokvy na väznici neležia – medzera 5[01]\.$/.test(L[0].text) && L[0].oprava.n === 'Dosadnúť pod krokvy', L); L[0].oprava.fn(w); chk('kontrola: dosadnutie väznicu opraví', !kontrola(w).length && w.prvky.at(-1).z === m.prvky.at(-1).z);
  const v = kopia(m); v.prvky.at(-1).a = [5000, 2200]; chk('kontrola: väznica mimo krokiev', kontrola(v).some(q => q.text === 'Väznica nie je pod žiadnou krokvou.' && q.ids[0] === 'w1' && !q.oprava), kontrola(v));
  const b = dom(10000, 7000); b.prvky = b.prvky.filter(p => p.typ !== 'stena'); b.prvky.push(krov('k1', [2000, -150], [2000, 7150])); chk('kontrola: krokva bez podpery', kontrola(b).length === 1 && /nemá podperu/.test(kontrola(b)[0].text), kontrola(b));
}
{ // chytený bod nesie výšku: roh koruny steny, vrch pomúrnice, šikmá hrana strechy v mieste chytenia
  const m = dom(10000, 7000, 'ssss'), C = prichytenie(m.prvky, {viditelny: () => true, podlazie: () => m.podlazia[0]}), typy = Object.fromEntries(TYPY_PRICHYTENIA.map(([k, , zap]) => [k, zap])), z0 = 2800 + m.prvky[4].dz, k = Math.tan(35 * Math.PI / 180);
  const obr = ([x, y], z) => [x, y - 1.37 * z], ch = (x, y, z) => chyt(C, {p: [x, y], a: null, typy, obr, mx: x, my: y - 1.37 * z, px: 10});
  const a = ch(-150, -150, 2800), b = ch(5000, 70, 2940), h = ch(1600, 1600, z0 + 1750 * k); chk('prichytenie: výška rohu steny, pomúrnice a miesta na nároží', a && blizko(a.z, 2800) && b && blizko(b.z, 2940) && h && h.druh === 'hrany' && blizko(h.z, z0 + 1750 * k) && blizko(h.p[0], 1600), [a, b, h]);
}
console.log(`KROV: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
