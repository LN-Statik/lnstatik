// Rez väzby (22. 12. používateľ schválil: „dvojklik na väzbu otvorí editor“): väzník zboku, uzly sa ťahajú po páse, presná poloha číslom, rozmery typu vpravo.
// Úprava patrí typu – zmení všetky jeho kusy. Uzol v lome strechy alebo na konci je pevný (určuje ho strecha).
// Vlastník: tento súbor; zvonka rezVaznika(plocha, {stav, id, naZavri}) → {zavri} alebo null (väzník nemá tvar).
import {h, s, vymen} from '../spolocne/ui.js';
import {vazniky, uzlyZTvaru} from '../model/vaznik.js';
import {panel} from './panel.js';
import {pole, cast} from './polia.js';
import {castTypu} from './pravyVaznik.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), OKRAJ = 0.06;

export function rezVaznika(plocha, {stav: S, id, naZavri}) {
  const najdi = typy => vazniky(S.p.model.prvky, typy || S.p.model.typy, S.p.model.podlazia).find(x => x.p.id === id);
  if (!najdi() || !najdi().tvar) return null;
  let zvoleny = null, tah = null;      // zvolený uzol [druh, i]; ťah = {druh, i, uzly}
  const obraz = h('div', {trieda: 'rz-obr'}), bok = h('div', {trieda: 'rz-bok'}), nadpis = h('span', {trieda: 'rz-n'});
  const P = panel(plocha, {kluc: 'rez', nazov: 'Rez', hlavicka: nadpis, telo: h('div', {trieda: 'rz'}, obraz, bok), naZavri});
  const sUzlami = uzly => S.p.model.typy.map(t => t.id === najdi().typ.id ? Object.assign({}, t, {uzly}) : t), uloz = uzly => S.zmen(M => { M.typy.find(t => t.id === najdi().typ.id).uzly = uzly; });

  function kresli() {
    const x = najdi(tah && tah.uzly ? sUzlami(tah.uzly) : null); if (!x || !x.tvar) return naZavri();
    const t = x.tvar, [S0, S1] = t.S, r = obraz.getBoundingClientRect(), vrch = Math.max(...t.H.map(p => p[1])), V = vrch - t.z0, L = S1 - S0;
    const k = Math.min(r.width * (1 - 2 * OKRAJ) / L, (r.height - 130) / V), X = v => (r.width - L * k) / 2 + (v - S0) * k, Y = z => (r.height - 60 + V * k) / 2 + 20 - (z - t.z0) * k, bod = q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1);
    nadpis.textContent = x.znacka + ' · ' + mm(L) + ' × ' + mm(V);
    const kota = (a, b, y) => s('g', {class: 'rz-kota'}, s('path', {d: `M${X(a)} ${y}H${X(b)}M${X(a)} ${y - 5}v10M${X(b)} ${y - 5}v10`}), Object.assign(s('text', {x: (X(a) + X(b)) / 2, y: y - 5}), {textContent: (b - a) * k > 34 ? mm(b - a) : ''}));
    const kotaV = (a, b, xx) => s('g', {class: 'rz-kota'}, s('path', {d: `M${xx} ${Y(a)}V${Y(b)}M${xx - 5} ${Y(a)}h10M${xx - 5} ${Y(b)}h10`}), Object.assign(s('text', {x: 0, y: 0, transform: `translate(${xx - 6} ${(Y(a) + Y(b)) / 2}) rotate(-90)`}), {textContent: mm(b - a)}));
    const uzol = (q, druh, i) => { const on = zvoleny && zvoleny[0] === druh && zvoleny[1] === i, c = s('circle', {cx: X(q.s), cy: Y(q.z), r: 5, class: 'rz-uzol' + (q.pevny ? ' pevny' : '') + (on ? ' on' : ''), 'data-uzol': druh + i});
      if (!q.pevny) c.addEventListener('pointerdown', ev => { ev.preventDefault(); zvoleny = [druh, i]; tah = {druh, i, uzly: null, naS: xx => S0 + (xx - obraz.getBoundingClientRect().left - X(S0)) / k}; kresli(); kresliBok(); }); return c; };
    // reťaz kót uzlov: horné nad strechou, dolné pod pásom, pod nimi celková dĺžka
    const retaz = (U, y) => !U.length ? [] : [S0, ...U.map(q => q.s).filter(v => v > S0 + 1 && v < S1 - 1), S1].map((v, i, A) => i ? kota(A[i - 1], v, y) : null);
    const dole = Y(t.z0);
    vymen(obraz, s('svg', {width: r.width, height: r.height}, ...t.opory.map(o => s('rect', {x: X(o.s0), y: Y(o.z), width: Math.max(1, (o.s1 - o.s0) * k), height: 14, class: 'rz-opora'})),
      ...t.pruty.map(q => s('polygon', {points: q.B.map(bod).join(' '), class: 'rz-prut'})), s('polyline', {points: t.H.map(bod).join(' '), class: 'rz-strecha'}),
      ...retaz(t.uzly.h, Y(vrch) - 16), ...retaz(t.uzly.d, dole + 38), kota(S0, S1, dole + 62), kotaV(t.z0, vrch, X(S0) - 16), ...t.uzly.h.map((q, i) => uzol(q, 'h', i)), ...t.uzly.d.map((q, i) => uzol(q, 'd', i))));
  }
  function kresliBok() {
    if (bok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;      // nerušiť písanie
    const x = najdi(); if (!x || !x.tvar) return; const q = zvoleny && x.tvar.uzly[zvoleny[0]][zvoleny[1]];
    vymen(bok, cast('Typ ' + x.typ.id + ' · ' + S.p.model.prvky.filter(p => p.typ === 'vaznik' && p.tid === x.typ.id).length + ' ks'), castTypu(S, x.typ),
      q ? [cast(zvoleny[0] === 'h' ? 'Uzol horného pásu' : 'Uzol dolného pásu'), pole('Od začiatku', q.s - x.tvar.S[0], 'mm', v => { const U = uzlyZTvaru(x.tvar, zvoleny[0], zvoleny[1], x.tvar.S[0] + v); if (U) uloz(U); else kresliBok(); })] : null);
  }
  const pohyb = ev => { if (!tah) return; const x = najdi(), U = uzlyZTvaru(x.tvar, tah.druh, tah.i, Math.round(tah.naS(ev.clientX))); if (U) { tah.uzly = U; kresli(); } };
  const pusti = () => { if (!tah) return; const U = tah.uzly; tah = null; if (U) uloz(U); else kresli(); };
  document.addEventListener('pointermove', pohyb); document.addEventListener('pointerup', pusti);
  const velkost = new ResizeObserver(kresli); velkost.observe(obraz);
  const odhlas = S.naZmenu(() => { kresli(); kresliBok(); }); kresli(); kresliBok();
  return {zavri() { odhlas(); velkost.disconnect(); document.removeEventListener('pointermove', pohyb); document.removeEventListener('pointerup', pusti); P.zavri(); }};
}
