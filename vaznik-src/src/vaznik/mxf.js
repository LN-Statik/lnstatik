// ================================================================== VÄZNÍK – čítanie MXF (MiTek eXchange Format, 06_Výroba/mxf/*.mxf)
// výrobné dáta Pamiru pre pílu / laser / lis: typy väzníkov (prúty s menami O1, U1, 1, 2…, druhom, prednou a zadnou stenou = úkosy),
// styčníkové dosky (obrys v rovine väzníka), osadenie každého kusu v budove (počiatok + osi), rezivo (prierezy), steny a pomúrnice.
// Súradnice MXF v metroch → tu v mm. Rám: x po väzníku, y hore, z hrúbka (0 = predná stena).
const att = (s, k) => { const m = new RegExp('\\b' + k + '="([^"]*)"').exec(s); return m ? m[1] : null; };
const pts = s => (s || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(v => +v * 1000));
const TYP = {TopChord: 'Horný pás', BottomChord: 'Dolný pás', Vertical: 'Zvislica', Web: 'Diagonála'};

export function parseMxf(txt) {
  const X = String(txt).replace(/^﻿/, '');
  if (!/<Mxf\b/.test(X)) throw new Error('Súbor nie je MXF z Pamiru.');
  const TS = {}; for (const m of X.matchAll(/<TimberSection ([^>]*)>/g)) TS[att(m[1], 'id')] = {h: +att(m[1], 'height') * 1000, t: +att(m[1], 'thickness') * 1000, grade: att(m[1], 'grade') || ''};
  const PT = {}; for (const m of X.matchAll(/<PlateType ([^>]*)\/?>/g)) PT[att(m[1], 'id')] = {gauge: att(m[1], 'gauge') || '', name: att(m[1], 'name') || '', l: +att(m[1], 'length') * 1000, w: +att(m[1], 'width') * 1000};
  const frames = {}, byId = {};
  for (const fm of X.matchAll(/<Frame ([^>]*)>([\s\S]*?)<\/Frame>/g)) {
    const h = fm[1], body = fm[2], name = att(h, 'name'), members = [];
    for (const wm of body.matchAll(/<WoodMember ([^>]*)>([\s\S]*?)<\/WoodMember>/g)) {
      const a = wm[1], ff = /<FrontFace>\s*<Face ([^>]*)\/>/.exec(wm[2]), bf = /<BackFace>\s*<Face ([^>]*)\/>/.exec(wm[2]); if (!ff) continue;
      const ts = TS[att(a, 'timberID')] || {h: 0, t: +att(a, 'overallThickness') * 1000}, flat = att(a, 'orientation') === 'flatwise';
      const F = pts(att(ff[1], 'polygon')), z0 = +att(ff[1], 'z') * 1000, B = bf ? pts(att(bf[1], 'polygon')) : null;
      const z1 = bf ? +att(bf[1], 'z') * 1000 : z0 + (flat ? ts.h : ts.t);
      // body úkosov (LeftBevels / RightBevels: hrot v strede hrúbky – 25ZK085 PN1 U1 končí špicou o 22,5 mm ďalej než obe steny)
      const X = [...wm[2].matchAll(/<Bevel ([^>]*)\/>/g)].flatMap(b => ['upperPoint', 'lowerPoint'].map(k => att(b[1], k)).filter(Boolean).map(t => { const v = t.split(',').map(Number); return [v[0] * 1000, v[1] * 1000, z0 + v[2] * 1000]; }));
      members.push({name: att(a, 'name'), type: att(a, 'type'), X, kind: /^K\d/.test(att(a, 'name') || '') ? 'Klin' : TYP[att(a, 'type')] || att(a, 'type'), flat, F, B, z0, z1,
        b: Math.round(Math.min(ts.t, ts.h)), h: Math.round(Math.max(ts.t, ts.h)), grade: ts.grade, ply: +att(a, 'ply') || 1}); }
    const plates = [...body.matchAll(/<Plate plateTypeID="([^"]*)" polygon="([^"]*)"[\s\S]*?<\/Plate>/g)].map(p => ({pt: PT[p[1]] || {name: p[1]}, P: pts(p[2])}));
    const fr = {id: att(h, 'id'), name, family: att(h, 'family') || '', type: att(h, 'type') || '', ply: +att(h, 'ply') || 1, qty: +att(h, 'quantity') || 0, members, plates};
    const inf = /<Information ([^>]*)\/>/.exec(body); if (inf) { fr.span = +att(inf[1], 'indicativeSpan') * 1000; fr.pitch = +att(inf[1], 'indicativePitch'); fr.height = +att(inf[1], 'indicativeHeight') * 1000; fr.weight = +att(inf[1], 'indicativeWeight'); }
    frames[name] = fr; byId[fr.id] = fr; }
  const P3 = s => s.split(',').map(v => +v * 1000);
  const inst = [...X.matchAll(/<BuildingFrame frameID="([^"]*)">\s*<Position origin="([^"]*)" xAxis="([^"]*)" yAxis="([^"]*)" zAxis="([^"]*)"/g)].map(m => {
    const [o, x, y, z] = [m[2], m[3], m[4], m[5]].map(P3), d = q => q.map((v, i) => (v - o[i]) / 1000);
    return {name: (byId[m[1]] || {}).name, o, ex: d(x), ey: d(y), ez: d(z)}; });
  const job = (/<Building job="([^"]*)"/.exec(X) || [])[1] || '', ver = att(X.slice(0, 600), 'originator') || '';
  return {job, ver, frames, inst, timber: TS, plateTypes: PT};
}
// bod rámu (mm) → budova (mm)
export const mxfWorld = (I, p, z) => [0, 1, 2].map(i => I.o[i] + p[0] * I.ex[i] + p[1] * I.ey[i] + z * I.ez[i]);
// všetky vrcholy prúta MXF (predná + zadná stena)
export const mxfVerts = m => m.F.map(p => [p[0], p[1], m.z0]).concat((m.B || m.F).map(p => [p[0], p[1], m.z1]), m.X || []);
