// Kusy jedného druhu a ich označenie – pre kartu Prvky, prehľad modelu a hľadanie podľa značky (len výpočet, nič nekreslí).
// Vlastník: tento súbor; zvonka kusyDruhu(model, druh, prvky) → [{ids (čo sa vyberie), zn (vlastné označenie), t (text), skup (rovnaké kusy majú rovnaký; inak podľa t)}…], podlaZnacky(model, text) → [id…] (V3 nájde aj V3.1 a V3.2 – ten istý kus s opačnými úkosmi).
import {cisloPrvku} from '../model/cisloPrvku.js';
import {dlzkaKresby, jeKresba} from '../model/kresba.js';
import {textVysky} from '../model/kresbaTvary.js';
import {JE_KROV, drevaModelu} from '../model/dreva.js';
import {jeDrevena, typSteny} from '../model/typSteny.js';
import {znackaSteny} from '../model/drevostena.js';
import {maDosky, maLaty} from '../model/latovanie.js';
import {skladbaPrvku} from '../model/skladbyProjektu.js';
import {idyPom} from '../model/pomurnica.js';
import {idOtvoru} from '../model/otvory.js';
import {idCasti} from '../model/liatyBeton.js';
import {druhPrekladu} from '../model/preklady.js';
import {casti} from '../model/castiPoStene.js';
import {druhPrvku} from './zobrazenie.js';

const NAZVY = {pomocna: 'pomocná čiara', kota: 'kóta', kotaU: 'uhlová kóta', kotaR: 'kóta polomeru'}, mmT = mm => Math.round(mm).toLocaleString('sk-SK'), dl = p => Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]);
const znackaP = (m, p) => jeDrevena(p) ? znackaSteny(p, m.typy) : p.tid ? p.tid.toUpperCase() : cisloPrvku(p);
const textPrvku = p => p.a && p.b ? mmT(dl(p)) + ' mm' : p.typ === 'kruh' ? 'r ' + mmT(p.r) + ' mm' : p.typ === 'ciara' || p.typ === 'obluk' ? mmT(dlzkaKresby(p)) + ' mm' : p.typ === 'text' || p.typ === 'popis' ? p.t : p.typ === 'vyska' ? textVysky(p.v) : p.typ === 'strecha' || p.typ === 'srafa' ? p.body.length + ' hrany' : p.s ? p.s.map(mmT).join(' × ') : NAZVY[p.typ] || p.typ;

export function kusyDruhu(m, k, tuna) {
  const W = tuna.filter(p => p.typ === 'stena'), otvory = f => W.flatMap(w => (w.otvory || []).filter(o => f(w, o)).map(o => ({ids: [idOtvoru(w, o)], zn: znackaP(m, w), t: (o.d === 'okno' ? 'okno ' : 'dvere ') + mmT(o.w) + ' × ' + mmT(o.h)})));
  if (k === 'pom') return W.filter(w => w.pom).map(w => ({ids: idyPom(w), zn: znackaP(m, w), t: (w.pom.kusy ? w.pom.kusy.map(q => q.s + ' × ' + q.v).filter((x, i, L) => L.indexOf(x) === i).join(', ') : w.pom.s + ' × ' + w.pom.v) + ' · ' + mmT(dl(w)) + ' mm'}));
  if (k === 'otvor') return otvory(() => true); if (k === 'preklad') return otvory(druhPrekladu);
  // veniec a základ po častiach pozdĺž steny; voľný veniec a pás je prvok sám
  const poCastiach = (kl, typ, t) => tuna.flatMap(p => p.typ === typ ? [{ids: [p.id], zn: znackaP(m, p), t: t(p, p) + ' · ' + mmT(dl(p)) + ' mm'}] : !p[kl] ? [] : casti(p[kl], p.a ? dl(p) : 0).map(c => ({ids: [idCasti(p, kl, c.i)], zn: znackaP(m, p), t: t(c.q, p) + (p.a ? ' · ' + mmT(c.do - c.od) + ' mm' : '')})));
  if (k === 'veniec') return poCastiach('ven', 'zven', (q, p) => p.typ === 'zven' ? q.s + ' × ' + q.v : 'výška ' + mmT(p.typ === 'sdoska' ? p.v : q.v)); if (k === 'zaklad') return poCastiach('zak', 'zpas', q => q.s + ' × ' + q.v);
  const L = tuna.filter(p => k === 'opl' ? maDosky(skladbaPrvku(m, p)) : k === 'laty' ? maLaty(skladbaPrvku(m, p)) : druhPrvku(p) === k); if (!L.length) return [];
  if (JE_KROV(L[0].typ)) { const ids = new Set(L.map(p => p.id)); return drevaModelu(m.prvky, m.typy, m.podlazia).filter(x => ids.has(x.p.id)).map(x => ({ids: [x.p.id], zn: '', t: (x.znacka || x.p.tid) + ' · ' + (x.tvar ? mmT(x.tvar.S[1] - x.tvar.S[0]) + ' mm' : 'bez strechy')})).sort((a, b) => a.t.localeCompare(b.t, 'sk', {numeric: true})); }
  return L.map(p => ({ids: [p.id], zn: znackaP(m, p), t: textPrvku(p), skup: (p.typ !== 'stena' ? '' : (jeDrevena(p) ? typSteny(m.typy, p.tid).n : p.t + ' × ' + p.v) + ' · ') + textPrvku(p)}));
}

export function podlaZnacky(m, text) {
  const T = text.replace(/\s/g, '').toUpperCase(), je = z => z === T || z.startsWith(T + '.'); if (!T) return [];
  const krov = new Map(drevaModelu(m.prvky, m.typy, m.podlazia).filter(x => JE_KROV(x.p.typ)).map(x => [x.p.id, x.znacka || x.p.tid])); return m.prvky.filter(p => !jeKresba(p) && je((krov.get(p.id) || znackaP(m, p)).replace(/\s/g, '').toUpperCase())).map(p => p.id);
}
