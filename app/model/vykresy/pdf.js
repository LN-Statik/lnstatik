// Vlastný malý zapisovač PDF: vrstvy listu (list.js) → strany v presnej veľkosti papiera, čiary aj text vektorovo, mierka 1 : 1 voči papieru. Žiadne okno tlače, žiadna cudzia knižnica.
//   Súradnice sa zapisujú v mm (na začiatku strany sa mm prevedú na body), písmo je vložené celé (Geist – app/vendor/pismo), text sa dá hľadať aj kopírovať. Výrezy pohľadov nesú svoju mierku – prehliadač PDF, ktorý vie merať, ukáže skutočné mm.
// Vlastník: tento súbor (bez obrazovky); zvonka pdf({strany: [{s, v (mm), nazov, vrstvy, mierky: [{r (mm papiera), m}]}], obrazky: Map(kľúč → {s, v (px), rgb: Uint8Array}), nazov}) → Promise<Uint8Array>.
import {ZNAKY, SIRKY, RAM, CAP, HORE, DOLE} from '../../vendor/pismo/miery.js';
import {glyfy, sirka} from './pismo.js';
import {kruznica, obdlznik} from './tvary.js';

const PT = 72 / 25.4, REZY = [400, 600], MENO = {400: 'Geist-Regular', 600: 'Geist-SemiBold'};
const c = v => { const t = (Math.round(v * 1000) / 1000).toString(); return t === '-0' ? '0' : /e/.test(t) ? '0' : t; }, bod = q => c(q[0]) + ' ' + c(q[1]), hex2 = n => n.toString(16).padStart(4, '0').toUpperCase();
const farba = f => [1, 3, 5].map(i => c(parseInt(f.slice(i, i + 2), 16) / 255)).join(' '), utf16 = t => '<FEFF' + [...Array(t.length)].map((_, i) => hex2(t.charCodeAt(i))).join('') + '>';
const zlib = async b => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()), bajty = t => Uint8Array.from(t, z => z.charCodeAt(0) & 255);

// tvary → príkazy strany; stav sa zapisuje len pri zmene
function obsahStrany(vrstvy, obrazok) {
  const out = [], S = {}, daj = (k, v, prikaz) => { if (S[k] !== v) { S[k] = v; out.push(prikaz); } }, zabudni = () => { for (const k of Object.keys(S)) delete S[k]; };
  const B = (L, zav) => 'M' && bod(L[0]) + ' m ' + L.slice(1).map(q => bod(q) + ' l').join(' ') + (zav ? ' h' : '');
  const tvar = q => {
    if (q.cesty) { const ciara = q.w > 0 && q.f, L = q.cesty.filter(b => b.length > 1); if (!L.length || (!ciara && !q.v)) return; if (ciara) { daj('w', q.w, c(q.w) + ' w'); daj('f', q.f, farba(q.f) + ' RG'); const vz = q.vz ? q.vz.map(c).join(' ') : ''; daj('vz', vz, '[' + vz + '] 0 d'); daj('J', !!q.rovne, (q.rovne ? 0 : 1) + ' J'); } if (q.v) daj('v', q.v, farba(q.v) + ' rg');
      out.push(L.map(b => B(b, q.zav)).join(' ') + (ciara && q.v ? ' B' : q.v ? ' f' : ' S')); }
    else if (q.t != null) { const g = glyfy(q.t); if (!g.length) return; daj('v', q.f, farba(q.f) + ' rg'); const s = sirka(q.t, q.em, q.rez), x = q.zar === 'stred' ? -s / 2 : q.zar === 'vpravo' ? -s : 0, co = Math.cos(q.u), si = Math.sin(q.u);
      out.push(`BT /F${q.rez} ${c(q.em)} Tf ${[co, si, -si, co].map(v => c(Math.round(v * 1e6) / 1e6)).join(' ')} ${c(q.p[0] + x * co)} ${c(q.p[1] + x * si)} Tm <${g.map(hex2).join('')}> Tj ET`); }
    else { const o = obrazok(q.obraz); if (o) out.push(`q ${c(q.s)} 0 0 ${c(q.v)} ${bod(q.p)} cm /${o} Do Q`); }
  };
  out.push(`${(PT).toFixed(8)} 0 0 ${(PT).toFixed(8)} 0 0 cm 1 j`);
  for (const w of vrstvy) { out.push(`q 1 0 0 1 ${bod(w.o)} cm`); zabudni(); if (w.orezane) { if (w.orez) { const r = w.orez.r; out.push('q ' + B(w.orez.kruh ? kruznica([(r[0] + r[2]) / 2, (r[1] + r[3]) / 2], (r[2] - r[0]) / 2) : obdlznik(r), true) + ' W n'); } w.orezane.forEach(tvar); if (w.orez) { out.push('Q'); zabudni(); } } w.T.forEach(tvar); out.push('Q'); }
  return out.join('\n');
}
// obrázok: riadky ako rozdiel od predošlého riadku – väčšina je biela, zbalí sa na zlomok
async function obrazPdf({s, v, rgb}) { const r = s * 3, o = new Uint8Array((r + 1) * v); for (let y = 0; y < v; y++) { o[y * (r + 1)] = 2; for (let x = 0; x < r; x++) o[y * (r + 1) + 1 + x] = rgb[y * r + x] - (y ? rgb[(y - 1) * r + x] : 0); } return zlib(o); }

export async function pdf({strany, obrazky = new Map(), nazov = ''}) {
  const casti = [], poz = [0], objekty = [], novy = () => objekty.push(null), daj = (i, slovnik, data = null) => { objekty[i - 1] = [slovnik, data]; return i; }, pridaj = (sl, d) => daj(novy(), sl, d);
  const katalog = novy(), stranky = novy(), O = new Map(), pouzite = new Set();
  for (const [k, o] of obrazky) { const d = await obrazPdf(o); O.set(k, {meno: 'O' + O.size, i: pridaj(`/Type /XObject /Subtype /Image /Width ${o.s} /Height ${o.v} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /DecodeParms << /Predictor 15 /Colors 3 /Columns ${o.s} >>`, d)}); }
  // písmo: zložené (Identity-H), glyfy = kódy, mapa späť na znaky
  const F = {}; for (const r of REZY) { const {default: P} = await import(`../../vendor/pismo/geist-${r}.js`), ram = RAM[r].join(' '), znaky = [...ZNAKY], mapy = []; for (let i = 0; i < znaky.length; i += 100) { const L = znaky.slice(i, i + 100); mapy.push(`${L.length} beginbfchar\n${L.map((z, j) => `<${hex2(i + j + 1)}> <${[...z].flatMap(x => [...Array(x.length)].map((_, k) => hex2(x.charCodeAt(k)))).join('')}>`).join('\n')}\nendbfchar`); }
    const subor = pridaj(`/Filter /FlateDecode /Length1 ${P.dlzka}`, bajty(atob(P.data))), popis = pridaj(`/Type /FontDescriptor /FontName /LNSTAT+${MENO[r]} /Flags 32 /FontBBox [${ram}] /ItalicAngle 0 /Ascent ${HORE} /Descent ${DOLE} /CapHeight ${CAP} /StemV ${r / 5} /FontFile2 ${subor} 0 R`);
    const cid = pridaj(`/Type /Font /Subtype /CIDFontType2 /BaseFont /LNSTAT+${MENO[r]} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${popis} 0 R /DW 500 /W [1 [${SIRKY[r].slice(1).join(' ')}]] /CIDToGIDMap /Identity`);
    const mapa = pridaj('/Filter /FlateDecode', await zlib(bajty(`/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n${mapy.join('\n')}\nendcmap\nCMapName currentdict /CMap defineresource pop\nend\nend`)));
    F[r] = pridaj(`/Type /Font /Subtype /Type0 /BaseFont /LNSTAT+${MENO[r]} /Encoding /Identity-H /DescendantFonts [${cid} 0 R] /ToUnicode ${mapa} 0 R`); }
  const ids = []; for (const st of strany) { const pouz = new Set(), text = obsahStrany(st.vrstvy, k => { const o = O.get(k); if (o) pouz.add(o); return o && o.meno; }), obsah = pridaj('/Filter /FlateDecode', await zlib(bajty(text)));
    const vp = (st.mierky || []).map(({r, m}) => { const k = c(25.4 / 72 * m), f = (u, x) => `[<< /Type /NumberFormat /U (${u}) /C ${x} /D 1 >>]`; return `<< /Type /Viewport /BBox [${r.map(q => c(q * PT)).join(' ')}] /Measure << /Type /Measure /Subtype /RL /R (1:${c(m)}) /X ${f('mm', k)} /D ${f('mm', 1)} /A ${f('m2', 0.000001).replace('/C 0 ', '/C 0.000001 ')} >> >>`; });
    ids.push(pridaj(`/Type /Page /Parent ${stranky} 0 R /MediaBox [0 0 ${c(st.s * PT)} ${c(st.v * PT)}] /Contents ${obsah} 0 R /Resources << /Font << ${REZY.map(r => `/F${r} ${F[r]} 0 R`).join(' ')} >>${pouz.size ? ` /XObject << ${[...pouz].map(o => `/${o.meno} ${o.i} 0 R`).join(' ')} >>` : ''} >>${vp.length ? ` /VP [${vp.join(' ')}]` : ''}`)); }
  // záložky = názvy listov; tlač v skutočnej veľkosti
  let zalozky = ''; if (strany.length > 1) { const Z = novy(), P = strany.map(() => novy()); strany.forEach((st, i) => daj(P[i], `/Title ${utf16(st.nazov || 'List ' + (i + 1))} /Parent ${Z} 0 R /Dest [${ids[i]} 0 R /Fit]${i ? ` /Prev ${P[i - 1]} 0 R` : ''}${i < P.length - 1 ? ` /Next ${P[i + 1]} 0 R` : ''}`)); daj(Z, `/Type /Outlines /First ${P[0]} 0 R /Last ${P[P.length - 1]} 0 R /Count ${P.length}`); zalozky = ` /Outlines ${Z} 0 R`; }
  daj(stranky, `/Type /Pages /Kids [${ids.map(i => i + ' 0 R').join(' ')}] /Count ${ids.length}`); daj(katalog, `/Type /Catalog /Pages ${stranky} 0 R /Lang (sk-SK) /ViewerPreferences << /PrintScaling /None /DisplayDocTitle true >>${zalozky}`);
  const info = pridaj(`/Title ${utf16(nazov)} /Producer (LNStatik)`); let dl = 0; const pis = b => { const x = typeof b === 'string' ? bajty(b) : b; casti.push(x); dl += x.length; };
  pis('%PDF-1.7\n%\xE2\xE3\xCF\xD3\n'); objekty.forEach(([sl, d], i) => { poz.push(dl); pis(`${i + 1} 0 obj\n<< ${sl}${d ? ` /Length ${d.length}` : ''} >>\n`); if (d) { pis('stream\n'); pis(d); pis('\nendstream\n'); } pis('endobj\n'); });
  const x = dl; pis(`xref\n0 ${objekty.length + 1}\n0000000000 65535 f \n${poz.slice(1).map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${objekty.length + 1} /Root ${katalog} 0 R /Info ${info} 0 R >>\nstartxref\n${x}\n%%EOF\n`);
  const o = new Uint8Array(dl); let p = 0; for (const b of casti) { o.set(b, p); p += b.length; } return o;
}
