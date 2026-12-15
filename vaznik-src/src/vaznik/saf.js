/* 15. 12. používateľ: krov z ateliéru (SCIA) „chcem to vedieť nakresliť aj v mojej apke“.
   SAF (Structural Analysis Format, .xlsx – export zo SCIA / Dlubal / Tekla) → nakreslené prvky (SP.drw) – rovnaký model ako kreslenie v appke.
   Čítame: uzly (StructuralPointConnection), prúty (StructuralCurveMember), prierezy (StructuralCrossSection), materiály.
   Pomocné tuhé prúty (Type General / materiál „TUHY“) sú len spojky excentricít – do kreslenia nejdú (počet sa vráti). */

/* minimálne čítanie .xlsx: zip (central directory) + DecompressionStream('deflate-raw') + XML */
async function unzip(buf) { const u8 = new Uint8Array(buf), dv = new DataView(buf), out = {}; let e = u8.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('Súbor nie je .xlsx (zip).');
  const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const td = new TextDecoder();
  for (let i = 0; i < n; i++) { const meth = dv.getUint16(p + 10, true), csz = dv.getUint32(p + 20, true), fl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true), name = td.decode(u8.subarray(p + 46, p + 46 + fl));
    p += 46 + fl + xl + cl; const ds = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), raw = u8.subarray(ds, ds + csz);
    out[name] = meth === 0 ? raw : meth === 8 ? new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()) : null; }
  return out; }
const xmlOf = b => new DOMParser().parseFromString(new TextDecoder().decode(b), 'application/xml');
const colN = r => { const m = /^([A-Z]+)/.exec(r || ''); let n = 0; for (const c of m ? m[1] : 'A') n = n * 26 + c.charCodeAt(0) - 64; return n - 1; };
export async function readXlsx(buf) { const Z = await unzip(buf), ss = Z['xl/sharedStrings.xml'] ? [...xmlOf(Z['xl/sharedStrings.xml']).getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(t => t.textContent).join('')) : [];
  const wb = xmlOf(Z['xl/workbook.xml']), rel = xmlOf(Z['xl/_rels/workbook.xml.rels']), RL = {}; [...rel.getElementsByTagName('Relationship')].forEach(r => { RL[r.getAttribute('Id')] = r.getAttribute('Target'); });
  const S = {}; [...wb.getElementsByTagName('sheet')].forEach(sh => { const id = sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id'), t = RL[id]; if (!t) return; const path = t.startsWith('/') ? t.slice(1) : 'xl/' + t.replace(/^\.\//, ''), x = Z[path]; if (!x) return;
    S[sh.getAttribute('name')] = [...xmlOf(x).getElementsByTagName('row')].map(r => { const row = []; [...r.getElementsByTagName('c')].forEach(c => { const v = c.getElementsByTagName('v')[0], t = c.getAttribute('t'); let val = v ? v.textContent : null; if (t === 's') val = ss[+val]; else if (t === 'inlineStr') val = [...c.getElementsByTagName('t')].map(q => q.textContent).join(''); else if (val != null && t !== 'str' && t !== 'b' && isFinite(+val)) val = +val; row[colN(c.getAttribute('r'))] = val; }); return row; }); });
  return S; }

/* druh prvku podľa názvu prierezu (konvencia z ateliéru) alebo typu SAF → predpona v appke */
export const SAF_KIND = [[/krokva_?hv|krokva.*hlav/i, 'KH'], [/krokva/i, 'K'], [/dolna_?vaznica|pomurn/i, 'VD'], [/stredov|stredn.*vaznic/i, 'VS'], [/hrebenov.*vaznic/i, 'VH'], [/vaznica/i, 'VS'], [/kliest/i, 'KL'], [/vazny_?tram/i, 'VT'], [/kratc/i, 'KT'], [/vymen/i, 'VM'], [/vzper/i, 'VZ'], [/pasik/i, 'PS'], [/stlpik/i, 'SS'], [/vesadl/i, 'VE'], [/stlp/i, 'S']];
const BY_TYPE = {Rafter: 'K', Purlin: 'VS', Column: 'S', Beam: 'P'};

export async function safImport(buf, off) { const S = await readXlsx(buf), tab = n => { const T = S[n]; if (!T || !T.length) return []; const H = T[0].map(h => String(h || '').trim()); return T.slice(1).filter(r => r && r.length).map(r => Object.fromEntries(H.map((h, i) => [h, r[i]]))); };
  const N = {}; tab('StructuralPointConnection').forEach(r => { N[r.Name] = [+r['Coordinate X [m]'] * 1000, +r['Coordinate Y [m]'] * 1000, +r['Coordinate Z [m]'] * 1000]; });
  const CS = {}; tab('StructuralCrossSection').forEach(r => { const m = /(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*$/.exec(r.Name || ''), p = String(r['Parameters [mm]'] || '').split(';').map(Number); CS[r.Name] = {b: m ? +m[1].replace(',', '.') : p[1] || 100, h: m ? +m[2].replace(',', '.') : p[0] || 100, mat: r.Material || 'C24'}; });
  const MT = {}; tab('StructuralMaterial').forEach(r => { MT[r.Name] = r; });
  const M = tab('StructuralCurveMember'); if (!M.length || !Object.keys(N).length) throw new Error('V súbore nie sú listy SAF (StructuralPointConnection, StructuralCurveMember).');
  const out = [], skip = {aux: 0, bad: 0};
  M.forEach(r => { const c = CS[r['Cross section']] || {b: 100, h: 100, mat: 'C24'}, mt = MT[c.mat]; if (r.Type === 'General' || /tuh|rigid/i.test((mt && (mt.Type + ' ' + mt.Quality)) || '') || /pomocn|tuhy/i.test(r['Cross section'] || '')) { skip.aux++; return; }
    const A = N[r['Begin node']], B = N[r['End node']]; if (!A || !B) { skip.bad++; return; }
    const nm = String(r['Cross section'] || ''), pre = (SAF_KIND.find(([re]) => re.test(nm)) || [, BY_TYPE[r.Type] || 'P'])[1];
    out.push({A, B, pre, b: Math.round(c.b), h: Math.round(c.h), mat: mt && mt.Quality ? String(mt.Quality) : c.mat, ref: 'os', rot: +r['LCS Rotation [deg]'] || 0, src: r.Name, sec: nm.replace(/\s+\d.*$/, '')}); });
  /* posun do blízkosti nuly (súradnice zo SCIA sú často desiatky metrov od počiatku) – jeden posun pre celý projekt, aby ďalšie krídla (B, C) sedeli */
  if (!off && out.length) { const xs = out.flatMap(d => [d.A[0], d.B[0]]), ys = out.flatMap(d => [d.A[1], d.B[1]]); off = [Math.floor(Math.min(...xs) / 1000) * 1000, Math.floor(Math.min(...ys) / 1000) * 1000, 0]; }
  out.forEach(d => { d.A = d.A.map((v, i) => Math.round(v - (off ? off[i] : 0))); d.B = d.B.map((v, i) => Math.round(v - (off ? off[i] : 0))); });
  return {list: out, off, skip, n: M.length}; }
