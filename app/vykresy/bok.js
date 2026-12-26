// Pravý panel výkresov: bez výberu list (formát, rám, pečiatka, čiary a písmo), inak len nastavenia vybratého – pohľad, kresba, tabuľka alebo viac vecí naraz.
// Vlastník: tento súbor; zvonka bok(A) → {prvok}.
import {h, s, vymen} from '../spolocne/ui.js';
import {cast, nadpis, pole, seg, spolocne} from '../zakazka/polia.js';
import {odZaciatku} from '../obal/panely.js';
import {stylKresby} from '../zakazka/stylKresby.js';
import {DRUHY} from '../zakazka/zobrazenie.js';
import {jeKresba, dlzkaKresby, jeUzavreta, nazovCiary} from '../model/kresba.js';
import {odstup, upravKotu, zmenSmer} from '../model/koty.js';
import {zmenVyrez} from '../model/vykresy/pohlad.js';
import {SMERY} from '../model/vykresy/priestor.js';
import {TABULKY} from '../model/vykresy/tabulka.js';
import {prekryte} from '../model/vykresy/popisyListu.js';
import {plochyListu, menoPlochy} from '../model/vykresy/doskyListu.js';
import {CIARY, FORMATY, POLIA, PREDVOLENE, rozmer} from '../model/vykresy/udaje.js';
import {hrubka} from '../model/vykresy/kresbaListu.js';
import {text, textRiadky, cisla, prepinac, cipy, tlacidlo, dalsie, vyberZo} from './riadky.js';
import {vyberLogo} from './uloz.js';
import {UPRAVY, jeUprava} from './upravyListu.js';

const RYCHLE = [5, 10, 20, 25, 50, 75, 100, 200], REZ = 1000, FARBY = ['#000000', '#5F6670', '#C22F38', '#8A6D12', '#217A5C', '#2456B8', '#6A4FB3'], VYPLNE = ['#D9DDE2', '#B9C0C9', '#F0DDBB', '#CFE0F5', '#D3EAD8', '#F5D3D3', '#FFF0B3'], S_VYPLNOU = new Set(['ciara', 'obdlznik', 'kruh']);      // farby čiar a výplní na biely papier; nástroje, z ktorých môže byť uzavretý tvar
const NAZOV = {kota: 'Kóta', vyska: 'Výšková kóta', text: 'Text', popis: 'Popis', ciara: 'Čiara', kruh: 'Kruh', srafa: 'Šrafa', detail: 'Detail'}, S_TEXTOM = new Set(['kota', 'text', 'popis', 'vyska']), mm = v => Math.round(v).toLocaleString('sk-SK');
const ikona = (...d) => s('svg', {viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true'}, ...d.map(x => s('path', {d: x, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4})));
const ZAROVNAJ = [['l', ['M2 2v12', 'M4.5 4h9v3h-9zM4.5 9.5h6v3h-6z'], 'zarovnať ľavé okraje'], ['sx', ['M8 1.5v13', 'M3.5 4h9v3h-9zM5 9.5h6v3H5z'], 'zarovnať stredy zvislo'], ['p', ['M14 2v12', 'M2.5 4h9v3h-9zM5.5 9.5h6v3h-6z'], 'zarovnať pravé okraje'], ['h', ['M2 2h12', 'M4 4.5h3v9H4zM9.5 4.5h3v6h-3z'], 'zarovnať horné okraje'], ['sy', ['M1.5 8h13', 'M4 3.5h3v9H4zM9.5 5h3v6h-3z'], 'zarovnať stredy vodorovne'], ['d', ['M2 14h12', 'M4 2.5h3v9H4zM9.5 5.5h3v6h-3z'], 'zarovnať dolné okraje']];

export function bok(A) {
  const prvok = h('div', {trieda: 'rp vk-bok'}), ST = stylKresby({farby: FARBY, vyplne: VYPLNE, roz: PREDVOLENE.srafa});
  // ── list
  function panelListu() {
    const {V, l} = A.polia(), zmen = fn => A.zmen(fn), sirka = l.s >= l.v, format = (f, na = sirka) => { const [a, b] = rozmer(f, na); A.akcie.format(f, a, b); }, POLE = k => { const p = A.poleP(k); return text(POLIA.find(q => q[0] === k)[1], p.rucne, p.auto, p.uloz, {'data-pole': k}); };
    return [nadpis('List', (V.listy.indexOf(l) + 1) + ' / ' + V.listy.length), text('Označenie', l.oz, 'napr. ST01', t => A.akcie.oznacenieListu(l.id, t), {'data-oznacenie-listu': ''}), text('Názov', l.n, '', t => t && A.akcie.nazovListu(l.id, t), {'data-nazov-listu': ''}),
      h('div', {trieda: 'rp-seg rp-seg-cela', 'data-formaty': ''}, [...Object.keys(FORMATY), 'vlastny'].map(f => h('button', {type: 'button', trieda: l.f === f ? 'on' : '', 'data-format': f, onclick: () => f === 'vlastny' ? zmen(q => { q.f = 'vlastny'; }) : format(f)}, f === 'vlastny' ? 'Iný' : f))),
      cisla('Šírka × výška', [['šírka listu', l.s, v => A.akcie.format('vlastny', v, l.v), 50, 5000], ['výška listu', l.v, v => A.akcie.format('vlastny', l.s, v), 50, 5000]], '×'),
      h('div', {trieda: 'rp-r'}, h('span', {}, 'Otočenie'), h('div', {trieda: 'rp-seg vk-dva'}, [[true, 'M1.5 4h13v8h-13z', 'na šírku'], [false, 'M4 1.5h8v13H4z', 'na výšku']].map(([na, d, n]) => h('button', {type: 'button', trieda: na === sirka ? 'on' : '', title: n, 'aria-label': n, 'data-otoc': na ? 'sirka' : 'vyska', onclick: () => { if (na !== sirka) A.akcie.format(l.f, l.v, l.s); }}, ikona(d))))),
      cast('Rám', {zap: l.ram, zmen: z => zmen(q => { q.ram = z; })}), l.ram ? cisla('Okraj vľavo · inde', [['okraj vľavo', l.okraj[0], v => zmen(q => { q.okraj[0] = v; }), 0, 99], ['ostatné okraje', l.okraj[1], v => zmen(q => { q.okraj[1] = v; }), 0, 99]]) : null, prepinac('Názov hore', l.nadpis, z => zmen(q => { q.nadpis = z; }), {'data-nadpis': ''}),
      cast('Pečiatka', {zap: !!l.pec, zmen: z => zmen(q => { q.pec = z ? 'plna' : null; })}), ...(l.pec ? [h('div', {trieda: 'rp-seg rp-seg-cela'}, [['plna', 'Plná'], ['mala', 'Malá']].map(([k, n]) => h('button', {type: 'button', trieda: l.pec === k ? 'on' : '', 'data-peciatka': k, onclick: () => zmen(q => { q.pec = k; })}, n))), ...['projekt', 'cislo', 'klient', 'miesto', 'projektant', 'mierka', 'datum'].map(POLE), logo(V)] : []),
      ...dalsie('list', kresli, () => [...(l.pec === 'plna' ? ['kontroloval', 'stupen', 'revizia'].map(POLE) : []), cast('Čiary a písmo'), h('div', {trieda: 'rp-seg rp-seg-cela'}, CIARY.map(([k, n, c]) => h('button', {type: 'button', trieda: c.every((q, i) => q === V.ciary[i]) ? 'on' : '', 'data-ciary': k, onclick: () => A.zmenV(q => { q.ciary = c.slice(); })}, n))),
        cisla('Hrúbky', ['tenká', 'stredná', 'hrubá'].map((n, i) => [n, V.ciary[i], v => A.zmenV(q => { q.ciary[i] = v; }), 0.01, 10])), cisla('Popisy · názvy', [['popisy', V.pismo[0], v => A.zmenV(q => { q.pismo[0] = v; }), 0.5, 50], ['názvy', V.pismo[1], v => A.zmenV(q => { q.pismo[1] = v; }), 0.5, 50]])]),
      ...(n => n ? [tlacidlo('Rozostúpiť popisy (' + n + ')', () => A.akcie.rozostupPopisy(), {'data-rozostup': '', title: 'popisy, ktoré sú cez iný text, posunie na najbližšie voľné miesto'})] : [])(prekryte(A.vrstvy()).length), h('div', {trieda: 'rp-dvojica'}, tlacidlo('Kopírovať list', () => A.akcie.kopiaListu(l.id), {'data-kopia-listu': ''}), V.listy.length > 1 ? tlacidlo('Zmazať list', () => A.akcie.zmazList(l.id), {'data-zmaz-list': ''}, true) : null)];
  }
  const logo = V => h('div', {trieda: 'rp-r rp-segr'}, h('span', {}, 'Logo'), h('div', {trieda: 'rp-seg'}, [['ln', 'LN', V.logo === null, () => A.zmenV(q => { q.logo = null; })], ['vlastne', 'Vlastné…', typeof V.logo === 'string', async () => { const u = await vyberLogo(); if (u) A.zmenV(q => { q.logo = u; }); else if (u === undefined) A.hlas('Tento obrázok sa nedá použiť – skús PNG alebo JPG.'); }], ['bez', 'Bez', V.logo === false, () => A.zmenV(q => { q.logo = false; })]].map(([k, n, on, f]) => h('button', {type: 'button', trieda: on ? 'on' : '', 'data-logo': k, onclick: f}, n))));

  // ── pohľad (jeden alebo viac)
  function panelPohladu(P) {
    const ids = P.map(p => p.id), p = P[0], jeden = P.length === 1, sp = f => spolocne(P, f), uprav = fn => A.akcie.uprav(ids, fn), w = A.vrstva(p.id), m = sp(q => q.m), Z = A.Z(), out = [jeden ? nadpis(p.det ? 'Detail' : 'Pohľad', p.det ? p.det.p : p.id.toUpperCase()) : nadpis('Vybraté', String(P.length))]; if (jeden && w && w.chyba) out.push(h('p', {trieda: 'rp-kol'}, w.chyba));
    out.push(h('div', {trieda: 'rp-r'}, h('span', {}, 'Mierka'), h('div', {trieda: 'rp-dv vk-mierka'}, h('i', {}, '1 :'), cisla('', [['mierka', m, v => A.akcie.mierka(ids, v), 0.01]]).querySelector('input'))), cipy(RYCHLE.map(v => [String(v), String(v), v === m]), k => A.akcie.mierka(ids, +k), 'data-mierka', 'cisla'));
    if (jeden && p.druh === 'podorys') out.push(cast('Pôdorys'), vyberZo('Podlažie', Z.pd(p.pd).id, Z.m.podlazia.map(q => [q.id, q.n]), v => uprav(q => { q.pd = v; }), {'data-podlazie-pohladu': ''}), seg('Pohľad', p.rez == null ? 'zhora' : 'rez', [['zhora', 'Zhora'], ['rez', 'V reze']], v => uprav(q => { q.rez = v === 'rez' ? REZ : null; }), 'data-rez-pohladu'), p.rez != null ? pole('Výška rezu', p.rez, 'mm', v => uprav(q => { q.rez = v; }), {min: -1e5}) : null, p.rez != null ? prepinac('Obrysy nad rezom', !!p.nad, z => uprav(q => { q.nad = z || undefined; }), {'data-nad': ''}) : null, p.rez != null ? prepinac('Šrafy materiálov', !!p.srafy, z => uprav(q => { q.srafy = z || undefined; }), {'data-srafy': ''}) : null);
    if (jeden && p.druh === 'prvok') { const L = Z.prvky(), je = L.find(q => q.id === p.prvok) || (() => { const x = Z.telesa().krov.find(q => q.p.id === p.prvok); return x && L.find(q => q.znacka === x.znacka); })(); out.push(cast('Prvok'), je ? vyberZo('Prvok', je.id, L.map(q => [q.id, (q.znacka || q.rozmer.slice(0, 2).join(' × ')) + ' · ' + q.nazov.toLowerCase()]), v => uprav(q => { q.prvok = v; delete q.dosky; }), {'data-prvok-pohladu': ''}) : null, vyberDosiek(p, uprav), prepinac('Z druhej strany', !!p.obrat, z => uprav(q => { q.obrat = z || undefined; }), {'data-obrat': ''}), prepinac('Kóty uzlov', !!p.koty, z => uprav(q => { q.koty = z || undefined; }), {'data-koty-uzlov': ''}), je ? tlacidlo('Upraviť v reze', () => A.naRez(p.prvok), {'data-do-rezu': ''}) : null); }
    if (jeden && p.druh === '3d') { const k = (SMERY.find(q => q[2] === p.smer[0] && q[3] === p.smer[1]) || ['iny'])[0]; out.push(cast('Smer pohľadu'), vyberZo('Smer', k, [...SMERY.map(q => [q[0], q[1]]), ...(k === 'iny' ? [['iny', 'vlastný']] : [])], v => { const q = SMERY.find(x => x[0] === v); if (q) uprav(x => { x.smer = [q[2], q[3]]; x.c = null; }); }, {'data-smer-pohladu': ''}), cisla('Otočenie · náklon', [['otočenie °', p.smer[0], v => uprav(x => { x.smer = [v, x.smer[1]]; x.c = null; }), -360, 360], ['náklon °', p.smer[1], v => uprav(x => { x.smer = [x.smer[0], v]; x.c = null; }), -90, 90]]), tlacidlo('Ako teraz v 3D', () => { const q = A.smer3d(); uprav(x => { x.smer = q.map(Math.round); x.c = null; }); }, {'data-smer-3d': ''})); }
    const D = new Set(P.flatMap(q => [...A.druhy(q)])), MENA = [...new Map(DRUHY.map(([k, n]) => [k, n])), ['znacky', 'značky'], ['sponky', 'sponky']].filter(([k]) => D.has(k)); if (MENA.length > 1) out.push(cast('Ukázať'), cipy(MENA.map(([k, n]) => [k, n, P.every(q => !q.skry.includes(k))]), (k, zap) => uprav(q => { q.skry = q.skry.filter(x => x !== k).concat(zap ? [] : [k]); }), 'data-ukaz'));
    out.push(cast('Vzhľad'), h('div', {trieda: 'rp-seg rp-seg-cela'}, [['cb', 'Čiernobielo'], ['farba', 'Farebne']].map(([k, n]) => h('button', {type: 'button', trieda: sp(q => q.styl) === k ? 'on' : '', 'data-styl': k, onclick: () => uprav(q => { q.styl = k; })}, n))));
    if (jeden) out.push(cast('Názov', {zap: p.n !== false, zmen: z => uprav(q => { q.n = z ? null : false; })}), p.n !== false ? text('Text', p.n, A.nazov(p), t => uprav(q => { q.n = t || null; }), {'data-nazov-pohladu': ''}) : null);
    if (P.every(q => !q.det)) out.push(cast('Výrez'), prepinac('Rámik', P.every(q => q.rm), z => uprav(q => { q.rm = z || undefined; }), {'data-ramik': ''}), P.some(q => q.c) ? tlacidlo('Celý obsah', () => uprav(q => { zmenVyrez(q, null); delete q.kruh; }), {'data-cely-obsah': ''}) : null);
    return out;
  }
  // ktoré dosky prvku pohľad ukazuje; bez dosiek sa riadok neukáže
  function vyberDosiek(p, uprav) {
    const D = plochyListu(A.Z()).filter(q => q.id === p.prvok); if (!D.length) return null; const rovina = D[0].druh === 'strop' || D[0].druh === 'strecha'; if (rovina && D.length < 2) return null;
    return vyberZo('Dosky', p.dosky || '', [...(rovina ? [] : [['', 'bez dosiek']]), ...D.map(q => [q.strana, rovina ? q.nazov : menoPlochy(q).replace(/^\S+ \S+ /, '')])], v => uprav(q => { if (v) { q.dosky = v; q.koty = true; } else delete q.dosky; }), {'data-dosky-pohladu': ''});
  }
  // ── kresba na liste (výška písma v mm na papieri; prázdne = podľa výkresu)
  const pismo = (vp, zmen) => cisla('Výška písma', [['výška písma', vp, v => zmen(q => { q.vp = v; }), 0.5, 100]]);
  function panelKresby(P) {
    const ids = P.map(p => p.id), {V} = A.polia(), sp = f => spolocne(P, f), zmen = fn => A.zmen(l => l.prvky.filter(q => ids.includes(q.id)).forEach(q => fn(q, l))), p = P[0], jeden = P.length === 1, srafy = P.every(q => q.typ === 'srafa'), out = [jeden ? nadpis(p.typ === 'ciara' ? nazovCiary(p) : NAZOV[p.typ] || 'Kresba') : nadpis('Vybraté', String(P.length))];
    if (jeden && (p.typ === 'text' || p.typ === 'popis')) out.push(textRiadky('Text', p.t, t => t && t !== p.t && zmen(q => { q.t = t; delete q.e; }), {'data-text': ''})); if (jeden && A.vrstva(p.id) && A.vrstva(p.id).stratena) out.push(h('p', {trieda: 'rp-kol'}, p.e ? 'Prvok, ktorý popis označuje, v modeli už nie je.' : 'Bod, ktorý kóta merala, v modeli už nie je.'));
    out.push(...ST.oznacenie(P, zmen), ...ST.riadkyStylu({hrubka: sp(q => hrubka(q, V)), farba: sp(q => q.farba), ciara: sp(q => q.ciara), mierka: sp(q => q.mierka)}, zmen, srafy)); if (P.every(jeUzavreta)) out.push(...ST.castVyplne(P, zmen)); if (P.every(q => S_TEXTOM.has(q.typ))) out.push(pismo(sp(q => q.vp == null ? V.pismo[0] : q.vp), zmen));
    if (srafy) out.push(...ST.castSrafy({vzor: sp(q => q.vzor), roz: sp(q => q.roz), uhol: sp(q => q.uhol)}, zmen)); if (P.some(q => q.hrubka != null || (q.vp != null && S_TEXTOM.has(q.typ)))) out.push(tlacidlo('Podľa výkresu', () => zmen(q => { q.hrubka = null; q.vp = null; }), {'data-podla-vykresu': ''}));
    out.push(ST.druhaStrana(P, zmen)); if (!jeden) return out; const R = p.pd ? A.prvok(p.pd) : null, w = A.vrstva(p.id), q = (w && w.p) || p;
    if (p.typ === 'text') out.push(pole('Uhol', p.u || 0, '°', v => zmen(x => { x.u = v; }), {min: -360, max: 360})); else if (p.typ === 'vyska') out.push(pole('Výška', p.v, 'mm', v => zmen(x => { x.v = v; }), {min: -1e6}));
    else if (p.typ === 'kota' && R) out.push(cast('Kóta'), seg('Smer', p.smer, [['h', 'vodorovná', 'vodorovná'], ['v', 'zvislá', 'zvislá'], ['z', 'zarovnaná', 'zarovnaná']], v => zmen(x => zmenSmer(x, v)), 'data-smer'), cisla('Odstup na papieri', [['odstup', odstup(q) / R.m, v => zmen((x, l) => upravKotu(l.prvky, x.id, 2, x.body[2], v * R.m)), 0, 1000]]), tlacidlo('Pridať ďalšie body', () => A.pokracujKotu(p), {'data-kota-dalej': ''}));
    else if (p.typ === 'ciara' && R) out.push(h('div', {trieda: 'rp-r'}, h('span', {}, 'Dĺžka'), h('b', {trieda: 'rp-hodn'}, mm(dlzkaKresby(p)) + ' mm'))); else if (p.typ === 'kruh' && R) out.push(pole('Polomer', p.r, 'mm', v => zmen(x => { x.r = v; }))); return out;
  }
  const panelTabulky = p => [nadpis('Tabuľka'), vyberZo('Obsah', p.druh, TABULKY, v => A.akcie.uprav([p.id], q => { q.druh = v; }), {'data-tabulka': ''}), vyberZo('Podlažie', p.pd || '', [['', 'všetky'], ...A.Z().m.podlazia.map(q => [q.id, q.n])], v => A.akcie.uprav([p.id], q => { q.pd = v || null; }), {'data-podlazie-tabulky': ''})];
  // nastavenia nástroja: platia pre všetko, čo sa ním nakreslí ďalej
  function panelUpravy(k) {
    const O = A.volby.upravy, daj = fn => { fn(O); A.ozvi(); };
    return [nadpis(UPRAVY.find(q => q[0] === k)[2]), ...(k === 'kopia' ? [pole('Počet kópií', O.n, '', v => daj(o => { o.n = Math.round(v); }), {max: 200}), O.n > 1 ? seg('Vzdialenosť', O.rozmer, [['krok', 'Medzi kusmi'], ['koniec', 'Po posledný']], v => daj(o => { o.rozmer = v; }), 'data-rozmer') : null] : k in O.nechat ? [prepinac('Nechať pôvodné', O.nechat[k], z => daj(o => { o.nechat[k] = z; }), {'data-nechat': ''})] : [])];
  }
  function panelNastroja(k) {
    if (jeUprava(k)) return panelUpravy(k); const {V} = A.polia(), O = A.volby, nastav = o => fn => { fn(o); A.ozvi(); }, typ = k === 'obdlznik' ? 'ciara' : k; if (k === 'detail') return [nadpis('Detail'), seg('Tvar', O.detail, [['kruh', 'Kruh'], ['obdlznik', 'Obdĺžnik']], v => { O.detail = v; A.ozvi(); }, 'data-detail')];
    return [nadpis(k === 'obdlznik' ? 'Obdĺžnik' : NAZOV[k]), ...ST.riadkyStylu({...O.styl, hrubka: hrubka({typ, hrubka: O.styl.hrubka}, V)}, nastav(O.styl), k === 'srafa'), ...(S_VYPLNOU.has(k) ? ST.castVyplne([O.styl], nastav(O.styl)) : []), S_TEXTOM.has(k) ? pismo(O.styl.vp == null ? V.pismo[0] : O.styl.vp, nastav(O.styl)) : null, ...(k === 'srafa' ? ST.castSrafy(O.srafa, nastav(O.srafa)) : []), ...(k === 'popis' ? [seg('Označenie', O.kratky ? 'kratke' : 'cele', [['cele', 'Celé'], ['kratke', 'Krátke']], v => { O.kratky = v === 'kratke'; A.ozvi(); }, 'data-oznacenie')] : [])];
  }

  const naZaciatok = odZaciatku(prvok);
  function kresli() {
    if (prvok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    const n = A.nastroj(), ids = A.vybrate(), P = ids.map(i => A.prvok(i)).filter(Boolean); let O = n !== 'vyber' && panelNastroja(n);
    if (!O) { if (!P.length || n !== 'vyber') O = panelListu(); else { const pohlady = P.filter(p => p.typ === 'pohlad'), K = P.filter(jeKresba); O = pohlady.length === P.length ? panelPohladu(P) : K.length === P.length ? panelKresby(P) : P.length === 1 ? panelTabulky(P[0]) : [nadpis('Vybraté', String(P.length))];
      if (P.filter(p => !jeKresba(p)).length > 1) O.push(cast('Zarovnať'), h('div', {trieda: 'rp-seg rp-seg-cela vk-zar'}, ZAROVNAJ.map(([k, d, t]) => h('button', {type: 'button', title: t, 'aria-label': t, 'data-zarovnaj': k, onclick: () => A.akcie.zarovnaj(ids, k)}, ikona(...d)))));
      const {V, l} = A.polia(); if (V.listy.length > 1 && P.some(p => !jeKresba(p) || !p.pd)) O.push(cast('List'), vyberZo('Na liste', l.id, V.listy.map((q, i) => [q.id, (q.oz || i + 1) + ' – ' + q.n]), v => A.akcie.presun(ids, v), {'data-na-list': ''}));
      if (P.length === 1 && P[0].typ === 'pohlad' && P[0].druh !== '3d') O.push(tlacidlo('Popísať prvky', () => A.akcie.popisatPohlad(P[0].id), {'data-popisat': '', title: 'každé označenie raz, vedľa pohľadu'}));
      O.push(h('div', {trieda: 'rp-dvojica'}, tlacidlo('Kopírovať', () => A.zapni('kopia'), {'data-kopiruj': '', title: 'kopírovať (C)'}), tlacidlo('Zmazať', () => A.akcie.zmaz(ids), {'data-zmaz': '', title: 'zmazať (Delete)'}, true))); } }
    vymen(prvok, O); naZaciatok(n + ' ' + ids.join() + ' ' + A.l().id);
  }
  prvok.addEventListener('obnov', kresli); A.naZmenu(kresli); kresli(); return {prvok};
}
