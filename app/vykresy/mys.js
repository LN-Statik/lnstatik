// Výber a ťahanie na liste: klik = výber (Shift pridá), ťahanie = posun s prichytením k iným pohľadom, úchopy na okrajoch pohľadu = výrez, stredový úchop alebo dvojklik do pohľadu = posun obsahu pod výrezom (mierka sa nikdy nemení), úchopy kresby ako na ploche.
//   Názov pohľadu sa ťahá sám (aj s mierkou), pohľad ostane na mieste; vrátený na pôvodné miesto ide zasa sám.
//   Shift alebo Ctrl pri ťahaní = rovno v smere kurzora ako pri kreslení. Úchop sa dá ťahať, alebo klik zoberie a ďalší klik položí (ako všade v appke); Esc vráti. Prázdne miesto + ťahanie = výber oknom (zľava celé vnútri, sprava aj dotyk).
// Vlastník: tento súbor; zvonka mys(A, pisanie, chytanie) → {dolu(ev), pohyb(ev), hore(ev), dvojklik(ev), zrus() → true (niečo sa zrušilo), klaves(ev) → true, pustene(ev), znacky() → prvky náhľadu, tip(), obsah() → id pohľadu, ktorého obsah sa posúva, nadId() (čo je pod kurzorom), vRuke() → {id, k} (ťahaný bod kresby) | null, zabudni() – iný list}, vZasahu(A, px, py) → vrstva | null.
import {s} from '../spolocne/ui.js';
import {uchopyKresby, navrhKresby, popisKresby} from '../zakazka/uchopyKresby.js';
import {upravKotu, rad, odstup} from '../model/koty.js';
import {jeKresba, vnutroKresby} from '../model/kresba.js';
import {znackaRezu} from '../rez/kresba.js';
import {stopa, zamokKlaves, smerZamku} from '../zakazka/vodiace.js';
import {jePrst} from '../zakazka/prsty.js';
import {kluceKresby} from '../model/vykresy/body.js';
import {naPapier, zPapiera, vyrezPohladu, posunObsah, zmenVyrez} from '../model/vykresy/pohlad.js';
import {cielePohladu, prichyt} from '../model/vykresy/miesto.js';
import {rohyTextu} from '../model/vykresy/tvary.js';
import {naNazve, prichytNazov, posunNazov} from '../model/vykresy/nazov.js';
import {vnutri} from '../model/vykresy/zakryvanie.js';
import {PAPIER} from '../model/vykresy/kresbaListu.js';
import {vObryse, naUsecke} from '../model/rovina.js';

const DOSAH = 6, UCHOP = 8, PRST = 18, POHYB = 4, CHYT = 7, KRAJ = 5;      // px: zásah kresby, úchopu, úchopu prstom, začiatok ťahania, prichytenie; najmenší výrez v mm papiera
const mm = v => (Math.round(v * 10) / 10).toLocaleString('sk-SK');
const vRame = ([x, y], r, o = 0) => x >= r[0] - o && x <= r[2] + o && y >= r[1] - o && y <= r[3] + o;
// kresba podľa vzdialenosti od čiar a textov, ostatné podľa obdĺžnika; navrchu pečiatka, tabuľky, kresba, potom šrafa a vyplnená kresba v celej svojej ploche, názov pohľadu a najmenší pohľad pod kurzorom
export function vZasahu(A, px, py) {
  const P = A.zPx(px, py), o = DOSAH / A.k(), L = [...A.vrstvy()].reverse(); for (const w of L) { if (w.typ === 'ram' || w.typ === 'pohlad' || !vRame(P, w.ram, o)) continue; if (w.typ !== 'kresba') return w; if (w.p && w.p.typ === 'srafa') continue; const q = [P[0] - w.o[0], P[1] - w.o[1]];
    if (w.T.some(t => t.spodok ? false : t.t != null ? vnutri([rohyTextu(t)], q, 0) : t.w > 0 && t.cesty.some(B => B.some((a, i) => i ? naUsecke(B[i - 1], a, q)[1] <= o : t.zav && naUsecke(B[B.length - 1], a, q)[1] <= o)))) return w; }
  for (const w of L) { const O = w.typ === 'kresba' && w.p && vRame(P, w.ram, o) && vnutroKresby(w.p); if (!O) continue; const q = zPapiera(w.p.pd ? A.prvok(w.p.pd) || PAPIER : PAPIER, P); if (vObryse(O[0], q) && !O.slice(1).some(D => vObryse(D, q))) return w; }
  const plocha = w => (w.ram[2] - w.ram[0]) * (w.ram[3] - w.ram[1]); return L.find(w => naNazve(w, P)) || L.filter(w => w.typ === 'pohlad' && vRame(P, w.ram, o)).sort((a, b) => plocha(a) - plocha(b))[0] || null;
}

export function mys(A, pisanie, CH) {
  let tah = null, nad = null, okno = null, obsahId = null, vod = [], klik = {id: null, cas: 0}, popis = '', pisane = '', znak = null, zamok = null; const ST = stopa();      // zamok = držaný Shift / Ctrl; ST = body, ktorých sa ťahanie chytilo; tah má uprav (posun → zmena listu), od (px), P0 a P (bod papiera na začiatku a teraz)
  const jediny = () => { const V = A.vybrate(); return V.length === 1 ? A.prvok(V[0]) : null; };
  const uchopyPohladu = () => { const p = jediny(), w = p && p.typ === 'pohlad' && A.vrstva(p.id); if (!w || w.chyba || obsahId) return []; const [a, b, c, d] = w.ram, x = (a + c) / 2, y = (b + d) / 2; return [...(p.kruh ? [['l', a, y], ['p', c, y], ['h', x, d], ['d', x, b]] : [['l', a, y], ['p', c, y], ['h', x, d], ['d', x, b], ['lh', a, d], ['ph', c, d], ['ld', a, b], ['pd', c, b]]), ['stred', x, y]].map(([k, X, Y]) => ({k, P: [X, Y], w})); };
  const aktualna = p => { const w = A.vrstva(p.id); return w && w.p ? w.p : p; }, rovina = p => p.pd ? A.prvok(p.pd) || PAPIER : PAPIER;
  const uchopyPrvku = () => { const p = jediny(); if (!p || !p.id || p.typ === 'pohlad' || p.typ === 'tabulka') return []; const q = aktualna(p), R = rovina(p); return uchopyKresby(q, 0).map(u => ({...u, P: naPapier(R, u.bod), R})); };
  const najblizsi = (U, px, py, dosah = UCHOP) => { let naj = dosah, out = null; for (const u of U) { const [x, y] = A.naPx(u.P), d = Math.hypot(x - px, y - py); if (d < naj) { naj = d; out = u; } } return out; };

  // ── začiatok ťahania: uprav(d (mm papiera), P (bod papiera)) → zmena listu
  const zacni = (px, py, uprav, o = {}) => { tah = {od: [px, py], P0: A.zPx(px, py), uprav, pohlo: false, ...o}; pisane = ''; ST.zabudni(); };
  function tahajUchop(u, px, py) {
    const {w} = u, id = w.id, v0 = A.prvok(id), G = A.G(v0), c0 = vyrezPohladu(G, v0); if (u.k === 'stred') return zacni(px, py, d => l => posunObsah(l.prvky.find(p => p.id === id), d, G), {popis: () => 'posun obsahu'});
    const cely = vyrezPohladu(G, {...v0, c: null}), C = cielePohladu(A.l(), A.vrstvy(), id), chytZnak = (P, i) => { const L = [naPapier(v0, [cely[0], cely[1]])[i], naPapier(v0, [cely[2], cely[3]])[i], ...(i ? C.y : C.x).filter(q => q[3] !== 'os').map(q => q[0])], b = L.map(q => [Math.abs(q - P[i]), q]).filter(q => q[0] * A.k() <= CHYT).sort((a, b) => a[0] - b[0])[0]; return b ? b[1] : P[i]; };
    zacni(px, py, (d, P) => { const Q = [chytZnak(P, 0), chytZnak(P, 1)], q = zPapiera(v0, Q), naj = KRAJ * v0.m, c = c0.slice(); if (v0.kruh) { const s0 = [(c[0] + c[2]) / 2, (c[1] + c[3]) / 2], r = Math.max(naj / 2, 'lp'.includes(u.k) ? Math.abs(q[0] - s0[0]) : Math.abs(q[1] - s0[1])); return l => zmenVyrez(l.prvky.find(p => p.id === id), [s0[0] - r, s0[1] - r, s0[0] + r, s0[1] + r]); }
      if (u.k[0] === 'l') c[0] = Math.min(q[0], c[2] - naj); if (u.k[0] === 'p') c[2] = Math.max(q[0], c[0] + naj); if (/h$/.test(u.k)) c[3] = Math.max(q[1], c[1] + naj); if (/d$/.test(u.k)) c[1] = Math.min(q[1], c[3] - naj); return l => zmenVyrez(l.prvky.find(p => p.id === id), c); }, {svetlo: id});
  }
  // úchop kresby: chytá sa na to isté ako pri kreslení; mení sa len kresba v tej istej rovine. Napísané číslo je dĺžka v rovine kresby, pri polohe kóty odstup v mm na papieri
  function tahajKresbu(u, px, py) {
    const p = jediny(), id = p.id, q0 = aktualna(p), R = u.R, poloha = p.typ === 'kota' && u.k === 'v2', jednotka = poloha ? R.m : R === PAPIER ? PAPIER.m : 1;
    zacni(px, py, (d, P) => {
      const [x, y] = A.naPx(P), K0 = zPapiera(R, P), c = poloha ? CH.poloha(R, {...q0, body: [q0.body[0], q0.body[1], K0]}, x, y, rad(A.l().prvky, id)) : CH.bod(R, x, y, {a: u.pevny, zamok, bez: id, stopa: ST}), dl = pisane ? parseFloat(pisane.replace(',', '.')) * jednotka || null : null; znak = c.znak && [c.znak, naPapier(R, c.q)]; vod = c.vod.map(V => V.map(q => naPapier(R, q)));
      return l => {
        const L = l.prvky.map(q => q.id === id ? JSON.parse(JSON.stringify(q0)) : q), nove = new Map(navrhKresby(L.filter(q => jeKresba(q) && (q.pd || null) === (p.pd || null)), u, c.q, dl).map(q => [q.id, q])), n = nove.get(id); l.prvky = L.map(q => nove.get(q.id) || q); popis = poloha ? mm(odstup(n) / R.m) + ' mm od obrysu' : R === PAPIER ? '' : popisKresby(u, [n]);
        if (n.kl && u.k[0] === 'v' && !poloha) for (const q of p.typ === 'kota' ? rad(l.prvky, id).map(z => nove.get(z)) : [n]) q.kl = kluceKresby(A.G(R), q);
      };
    }, {popis: () => pisane ? pisane + ' mm' : popis, cislo: true, bod: {id, k: u.k}});
  }
  function tahajVybrane(px, py) {
    const ids = A.vybrate(), W = ids.map(i => A.vrstva(i)).filter(w => w && w.typ !== 'peciatka'); if (!W.length) return; const p = jediny(); if (p && p.typ === 'kota') { const R = rovina(p); return zacni(px, py, (d, P) => l => upravKotu(l.prvky, p.id, 2, zPapiera(R, P))); }
    const hlavna = W.filter(w => w.typ !== 'kresba'), ram = hlavna.length ? hlavna.reduce((o, w) => [Math.min(o[0], w.ram[0]), Math.min(o[1], w.ram[1]), Math.max(o[2], w.ram[2]), Math.max(o[3], w.ram[3])], [1e9, 1e9, -1e9, -1e9]) : null, C = ram && hlavna.length === 1 ? cielePohladu(A.l(), A.vrstvy(), hlavna[0].id) : null, o0 = hlavna.length === 1 && hlavna[0].typ === 'pohlad' ? hlavna[0].o : null;
    zacni(px, py, D => { const os = smerZamku(zamok, ...D), d = [os === 'y' ? 0 : D[0], os === 'x' ? 0 : D[1]]; let e = d; vod = []; if (C && !zamok) { const n = prichyt(ram.map((q, i) => q + d[i % 2]), o0 && [o0[0] + d[0], o0[1] + d[1]], C, CHYT / A.k()); e = [d[0] + n.d[0], d[1] + n.d[1]]; vod = n.ciary; } return l => A.akcie.posun(l, ids, e); }); }

  function tahajNazov(w, px, py) {
    zacni(px, py, D => { const os = smerZamku(zamok, ...D), B = [w.nazov.bod[0] + (os === 'y' ? 0 : D[0]), w.nazov.bod[1] + (os === 'x' ? 0 : D[1])], n = zamok ? {bod: B, ciary: []} : prichytNazov(w, A.vrstvy(), B, CHYT / A.k()); vod = n.ciary; return l => posunNazov(l.prvky.find(p => p.id === w.id), w, n.bod); }, {lenTahom: true});
  }

  const prepocitaj = () => { const {P, P0} = tah; tah.zmena = tah.uprav([P[0] - P0[0], P[1] - P0[1]], P); A.nahlad(tah.zmena); };
  const poloz = () => { const t = tah; tah = null; zamok = null; vod = []; znak = null; pisane = ''; popis = ''; A.svetlo(null); A.nahlad(null); if (t && t.zmena) A.zmen(t.zmena, true); };
  return {
    obsah: () => obsahId, tah: () => !!tah,
    dolu(ev) {
      const [px, py] = A.px(ev), dosah = jePrst(ev) ? PRST : UCHOP; if (tah) { if (ev.pointerType !== 'mouse') this.pohyb(ev); return poloz(); } const w = vZasahu(A, px, py);      // úchop v ruke: ďalší klik ho položí (pero a prst sa pred stlačením nepohybujú)
      if (obsahId) { const v = A.vrstva(obsahId); if (w && v && vRame(A.zPx(px, py), v.ram)) { const id = obsahId, G = A.G(A.prvok(id)); return zacni(px, py, d => l => posunObsah(l.prvky.find(p => p.id === id), d, G), {svetlo: id, lenTahom: true}); } this.koniecObsahu(); }
      const u = najblizsi(uchopyPohladu(), px, py, dosah); if (u) return tahajUchop(u, px, py); const g = najblizsi(uchopyPrvku(), px, py, dosah); if (g) return tahajKresbu(g, px, py);
      klik = {id: w && w.id, pred: klik};
      if (!w) { if (!ev.shiftKey) A.vyber([]); okno = {od: [px, py], po: null}; return; }
      const V = A.vybrate(); if (ev.shiftKey) { A.vyber(V.includes(w.id) ? V.filter(i => i !== w.id) : [...V.filter(i => i !== 'peciatka'), w.id]); return; } if (!V.includes(w.id)) A.vyber([w.id]); if (naNazve(w, A.zPx(px, py))) return tahajNazov(w, px, py); if (w.id !== 'peciatka') { tahajVybrane(px, py); if (tah) tah.lenTahom = true; }
    },
    pohyb(ev) {
      const [px, py] = A.px(ev); if (okno) { if (Math.hypot(px - okno.od[0], py - okno.od[1]) > POHYB) okno.po = [px, py]; return A.znacky(); }
      if (tah) { if (!tah.pohlo && Math.hypot(px - tah.od[0], py - tah.od[1]) < POHYB) return; tah.pohlo = true; if (tah.svetlo) A.svetlo(tah.svetlo); tah.P = A.zPx(px, py); zamok = zamokKlaves(ev); return prepocitaj(); }
      const w = vZasahu(A, px, py), u = najblizsi([...uchopyPohladu(), ...uchopyPrvku()], px, py), n = u ? null : w && w.id, k = u ? u.k : w && naNazve(w, A.zPx(px, py)) ? 'nazov' : null; if (n !== (nad && nad.id) || k !== (nad && nad.k)) { nad = {id: n, k}; A.znacky(); }
    },
    hore() {
      if (okno) { const o = okno; okno = null; if (o.po) { const [a, b] = [A.zPx(...o.od), A.zPx(...o.po)], r = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])], dotyk = o.po[0] < o.od[0]; A.vyber(A.vrstvy().filter(w => w.typ !== 'ram' && w.typ !== 'peciatka' && (dotyk ? w.ram[0] < r[2] && w.ram[2] > r[0] && w.ram[1] < r[3] && w.ram[3] > r[1] : vRame([w.ram[0], w.ram[1]], r) && vRame([w.ram[2], w.ram[3]], r))).map(w => w.id)); } return A.znacky(); }
      if (!tah) return; if (tah.pohlo || tah.lenTahom) return poloz();      // inak úchop chytený klikom: ide za kurzorom, položí ho ďalší klik
    },
    dvojklik(ev) {
      const [px, py] = A.px(ev), w = vZasahu(A, px, py); if (tah) { tah = null; A.nahlad(null); } if (!w) return; const P = A.zPx(px, py), p = A.prvok(w.id);
      if (w.typ === 'peciatka') { const b = w.bunky.find(q => vRame(P, q.r)); if (b) A.pisPole(b); return; } if (p.typ === 'text' || p.typ === 'popis') return A.pisText(p);
      if (w.typ === 'pohlad' && !w.chyba) { if (naNazve(w, P)) return A.pisNazov(p, w); obsahId = p.id; A.vyber([p.id]); A.svetlo(p.id); }
    },
    koniecObsahu() { nad = null; if (!obsahId) return false; obsahId = null; A.svetlo(null); return true; },
    zrus() { if (tah) { tah = null; zamok = null; vod = []; znak = null; pisane = ''; A.svetlo(obsahId); A.nahlad(null); return true; } if (okno) { okno = null; A.znacky(); return true; } if (this.koniecObsahu()) return true; if (A.vybrate().length) { A.vyber([]); return true; } return false; },
    // číslo počas ťahania úchopu kresby = presná hodnota (dĺžka, odstup, polomer)
    klaves(ev) { if (tah && tah.P && (ev.key === 'Shift' || ev.key === 'Control')) { zamok = ev.key === 'Shift' ? 'x' : 'y'; prepocitaj(); return true; } if (!tah || !tah.cislo || !tah.P) return false; if (/^[0-9]$/.test(ev.key) || (/^[.,]$/.test(ev.key) && !/[.,]/.test(pisane))) pisane += ev.key; else if (ev.key === 'Backspace') pisane = pisane.slice(0, -1); else if (ev.key === 'Enter') { poloz(); return true; } else return false; prepocitaj(); return true; },
    pustene(ev) { if ((ev.key === 'Shift' || ev.key === 'Control') && zamok && tah && tah.P) { zamok = null; prepocitaj(); } },
    vRuke: () => tah && tah.bod || null,
    zabudni() { nad = null; tah = null; zamok = null; okno = null; obsahId = null; znak = null; vod = []; },
    znacky() {
      const N = [], ramik = (r, trieda) => { const [x0, y0] = A.naPx([r[0], r[3]]), [x1, y1] = A.naPx([r[2], r[1]]); return s('rect', {x: x0.toFixed(1), y: y0.toFixed(1), width: (x1 - x0).toFixed(1), height: (y1 - y0).toFixed(1), class: trieda}); }, bod = (P, trieda, r = 4) => { const [x, y] = A.naPx(P); return s('circle', {cx: x.toFixed(1), cy: y.toFixed(1), r, class: trieda}); };
      if (nad && nad.id && !tah) { const w = A.vrstva(nad.id); if (nad.k === 'nazov' && w && w.nazov) N.push(ramik(w.nazov.ram, 'vk-nad')); else if (w && w.typ !== 'kresba' && !A.vybrate().includes(w.id)) N.push(ramik(w.ram, 'vk-nad')); } for (const i of A.vybrate()) { const w = A.vrstva(i); if (w && w.typ !== 'kresba') N.push(ramik(w.ram, 'vk-ram' + (obsahId === i ? ' obsah' : ''))); }
      for (const [a, b] of vod) { const p = A.naPx(a), q = A.naPx(b); N.push(s('path', {d: `M${p}L${q}`, class: 'vk-vod'})); } if (znak && tah && tah.pohlo) { const e = znackaRezu(znak[0], A.naPx(znak[1])); if (e) N.push(e); } if (A.nastroj() === 'vyber' && (!tah || tah.pohlo === false)) { for (const u of uchopyPohladu()) N.push(u.k === 'stred' ? s('path', {d: (([x, y]) => `M${x - 6} ${y}h12M${x} ${y - 6}v12`)(A.naPx(u.P)), class: 'vk-stred' + (nad && nad.k === 'stred' ? ' nad' : '')}) : bod(u.P, 'vk-uchop' + (nad && nad.k === u.k ? ' nad' : ''))); for (const u of uchopyPrvku()) N.push(bod(u.P, 'vk-uchop' + (nad && nad.k === u.k ? ' nad' : ''), 3.5)); }
      if (okno && okno.po) { const [a, b] = [okno.od, okno.po]; N.push(s('rect', {x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), width: Math.abs(a[0] - b[0]), height: Math.abs(a[1] - b[1]), class: 'vk-okno' + (b[0] < a[0] ? ' dotyk' : '')})); } return N;
    },
    tip: () => tah && tah.pohlo && tah.popis ? tah.popis() : '', nadId: () => nad && nad.id,
  };
}
