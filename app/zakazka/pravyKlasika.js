// Riadky klasického krovu v pravom paneli aj v reze: typ väzby (K), krokvičky / námetkovej (KR), nárožnej (NK), úžľabnej (UK) a väznice (P); rad s plnými väzbami.
//   Každá časť väzby má prepínač pri názve, zapnutá vedľa neho rozmer a pod ním svoje čísla. Tvar krokvy (hrebeň, koniec, dovolený zárez) je zriedkavý – v paneli až po rozbalení, v reze pri vybratej krokve hneď.
// Vlastník: tento súbor; zvonka riadkyKlasiky(typ, {r, rozmer, zap, prepinac, daj, zmen}, jednaCast) → {názov časti: () => riadky}, radPlnych({S, K}, typ, rad) → riadky nástroja, plneVybrate(S, W) → riadky vybratého radu, konceVaznice(S, W) → [riadok Presah cez štít | null, tlačidlo Po okraj strechy | null] vybratých väzníc.
import {s} from '../spolocne/ui.js';
import {predpona} from '../model/druhy.js';
import {typPlnej, zalozPlnu, vzorRadu, zadajRad} from '../model/plneVazby.js';
import {presahyVaznice, predlz} from '../model/vaznica.js';
import {pole, dvojica, seg, dalsie, tlacidlo, spolocne} from './polia.js';

const ik = d => s('svg', {viewBox: '0 0 20 14', width: 20, height: 14, 'aria-hidden': 'true'}, s('path', {d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'}));
const HREBEN = [['z', ik('M1 11 10 3l9 8M1 14.5l9-8 9 8M10 3v3.5'), 'Zvislý rez – krokvy sa stretnú v hrebeni'], ['v', ik('M1 11 8 4.6M12 4.6 19 11M1 14.5l7-6.2M12 8.3l7 6.2M8 2.5h4v8H8z'), 'Na väznici – krokvy končia na bokoch hrebeňovej väznice'], ['p', ik('M1 11 12.2 1.2M19 11 7.8 1.2M1 14.5 14 3M19 14.5 6 3'), 'Preplátovanie – krokvy idú cez seba na polovicu hrúbky']];
const KONIEC = [['z', ik('M4 5v7.5M4 5 18-6M4 12.5l14-11'), 'Zvislý rez'], ['k', ik('M3 6l5 6.3M3 6l15-12M8 12.3l11-8.8'), 'Kolmo na krokvu'], ['v', ik('M3 6v5h7M3 6l15-12M10 11l9-7'), 'Zvislé čelo a vodorovný podrez']];
const NIE = {prazdne: true, min: 0};

export function riadkyKlasiky(typ, {r, rozmer, zap, prepinac, daj}, jedna) {
  const pred = predpona(typ.id), nula = k => v => daj(k)(v || 0);
  if (pred === 'P') return {'väznica': () => [rozmer('Väznica', 's', 'v')], 'stĺpik': () => [zap('Stĺpiky', 'stlpiky', 'ss', 'sv'), ...(typ.stlpiky ? [r('Rozostup najviac', 'roz'), r('Krajný od konca', 'prvy', {min: 0}), r('Päta nad stenou', 'pata', {min: 0}), prepinac('Päta na podpere', typ.nao, daj('nao'))] : [])],
    'pásik': () => [zap('Pásiky', 'pasiky', 'ps', 'pv'), ...(typ.pasiky ? [r('Rameno pásika', 'pr'), pole('Rameno po stĺpiku', typ.prz || null, 'mm', nula('prz'), {...NIE, placeholder: String(typ.pr)})] : [])]};
  const koniec = [seg('Koniec krokvy', typ.kon, KONIEC, daj('kon'), 'data-koniec-krokvy'), typ.kon === 'v' ? r('Výška čela', 'konv') : null], zarez = pole('Zárez najviac', typ.zmax || null, 'mm', nula('zmax'), {...NIE, placeholder: 'polovica'}), skryte = (k, L) => jedna ? [] : dalsie(k, L);
  if (pred !== 'K') return {krokva: () => [rozmer('Krokva', 'ks', 'kv'), prepinac('Zárez na podperách', typ.zarez > 0, v => daj('zarez')(v ? 30 : 0)), pred === 'NK' && typ.zarez > 0 ? seg('Horná hrana', typ.skos ? 's' : 'n', [['n', 'Znížená', 'celá nižšie, aby bokom nevytŕčala nad strechu'], ['s', 'Skosená', 'hore zrezaná po oboch rovinách strechy']], v => daj('skos')(v === 's'), 'data-skos') : null, ...(jedna ? [...koniec, zarez] : [])], navyse: () => typ.zarez > 0 ? skryte('krokva', [...koniec, zarez]) : []};
  const tvar = [seg('Hrebeň', typ.hrb, HREBEN, daj('hrb'), 'data-hreben'), ...koniec, zarez, pole('Rozostup najviac', typ.rmax || null, 'mm', nula('rmax'), {...NIE, placeholder: 'nestráži sa'})];
  return {krokva: () => [rozmer('Krokva', 'ks', 'kv'), r('Zárez krokvy', 'zarez', {min: 0}), ...(jedna ? tvar : [])],
    'hambálok': () => [zap('Hambálok', 'ham', 'hs', 'hv'), ...(typ.ham ? [r('Výška nad stenou', 'hz', {min: 0}), seg('Kusy', typ.hd ? 'dva' : 'jeden', [['jeden', '1 v osi', 'jeden kus medzi krokvami'], ['dva', '2 z bokov', 'dva kusy z oboch strán krokvy']], v => daj('hd')(v === 'dva'), 'data-hambalok')] : [])],
    'klieština': () => [zap('Klieštiny 2 ×', 'kl', 'kls', 'klv'), ...(typ.kl ? [r('Výška nad stenou', 'klz', {min: 0}), pole('Medzi klieštinami', typ.klm || null, 'mm', nula('klm'), {...NIE, placeholder: typ.stl && typ.sts > typ.ks ? 'stĺpik' : 'krokva'})] : [])],
    'väzný trám': () => [zap('Väzný trám', 'tram', 'ts', 'tv')],
    'stĺpik': () => [zap('Stĺpiky', 'stl', 'sts', 'stv'), ...(typ.stl ? [typ.tram ? null : r('Päta nad stenou', 'stp', {min: 0}), pole('Päta k stene o', typ.stx || null, 'mm', nula('stx'), {...NIE, placeholder: 'zvislý'})] : [])],
    'vzpera': () => typ.stl ? [zap('Vzpery', 'vzp', 'vs', 'vv'), ...(typ.vzp ? [seg('Idú', typ.vzk, [['s', 'K stene', 'od steny po stĺpik'], ['k', 'Ku krokve', 'od stĺpika hore ku krokve, 45°']], daj('vzk'), 'data-vzpera'), r(typ.vzk === 'k' ? 'Nad pätou stĺpika' : 'Pod väznicou', 'vzh', {min: 0})] : [])] : [],
    navyse: () => skryte('krokva', tvar)};
}

// rad väzieb: každá n-tá je plná. Nástroj má dva typy – prepínač hovorí, ktorého nastavenia sú pod ním
export function radPlnych({S, K}, typ, rad) {
  const m = S.p.model, plna = typPlnej(m.typy, rad.tidP, typ), daj = fn => K.nastav(M => fn(M.krov));
  const zadaj = n => { if (!n) return daj(x => { x.kazda = null; x.strana = null; }); let id = plna && plna.id; if (!id) S.zmen(M => { if (!M.typy.some(t => t.id === typ.id)) M.typy.push(JSON.parse(JSON.stringify(typ))); id = zalozPlnu(M, typ); }); daj(x => { x.kazda = Math.round(n); x.tid = typ.id; x.tidP = id; x.strana = 'plna'; }); };
  return {riadky: [pole('Plná väzba každá', rad.kazda || null, '', zadaj, {prazdne: true, min: 2, max: 99, placeholder: 'všetky rovnaké'}), rad.kazda && plna ? seg('Nastavenia', rad.strana === 'plna' ? 'plna' : 'prazdna', [['prazdna', 'Prázdna ' + typ.id], ['plna', 'Plná ' + plna.id]], v => daj(x => { x.strana = v; }), 'data-strana') : null], typ: rad.kazda && plna && rad.strana === 'plna' ? plna : typ};
}
export function plneVybrate(S, W) {
  const m = S.p.model, vzor = vzorRadu(W), ids = new Set(W.map(p => p.id)), typ = m.typy.find(t => t.id === (vzor ? vzor.prazdna : W[W.length > 1 ? 1 : 0].tid));
  return !typ ? [] : [pole('Plná väzba každá', vzor ? vzor.n : null, '', n => S.zmen(M => { const P = M.prvky.filter(p => ids.has(p.id)); if (!n) return P.forEach(p => { p.tid = typ.id; }); const plna = typPlnej(M.typy, vzor && vzor.plna, typ); zadajRad(P, Math.round(n), plna ? plna.id : zalozPlnu(M, typ), typ.id); }), {prazdne: true, min: 2, max: 99, placeholder: vzor || new Set(W.map(p => p.tid)).size < 2 ? 'všetky rovnaké' : 'rôzne'})];
}
// konce väzníc: presah za vonkajšie líce štítových stien (číslo) a dotiahnutie po okraj strechy (tlačidlo)
export function konceVaznice(S, W) {
  const m = S.p.model, X = W.map(p => presahyVaznice(m.prvky, m.podlazia, p)), zmen = fn => S.zmen(M => W.forEach((w, i) => fn(M.prvky.find(p => p.id === w.id), X[i]))), h = i => spolocne(X, x => x.steny[i]), daj = i => v => zmen((p, x) => { const d = v - x.steny[i]; predlz(p, i ? 0 : d, i ? d : 0); });
  return [X.every(x => x.steny) ? dvojica('Presah cez štít', [['presah na začiatku', h(0), daj(0), {min: -1e5}], ['presah na konci', h(1), daj(1), {min: -1e5}]]) : null,
    X.some(x => x.strecha && x.strecha.some(v => Math.abs(v) > 1)) ? tlacidlo('Po okraj strechy', 'data-po-okraj', () => zmen((p, x) => { if (x.strecha) predlz(p, -x.strecha[0], -x.strecha[1]); })) : null];
}
