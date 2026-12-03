// ================================================================== VÝKAZ MATERIÁLU (06_Výroba/MaterialVazniky*.xlsx, export Pamiru)
// List1: „Výpis vazníků“ (variant väzníka, vrstvy, počet, kubatúra 1 ks) a „Výpis řeziva dle skladových“ (prierezy, skladové dĺžky);
// list „Výroba“: plocha strechy v sklone, pôdorysná plocha, dĺžka pomúrnice. Bez knižnice: xlsx = zip + XML.
import {unzip} from '../apps/vazniky/pamir.js';
import {baseMk} from './vyroba.js';

const dec = u => new TextDecoder('utf-8').decode(u);
const ent = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const col = r => { let n = 0; for (const ch of r.replace(/\d+$/, '')) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };

function sheetRows(xml, ss) {
  const rows = [];
  for (const m of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) { const r = [];
    for (const c of m[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) { const a = c[1], ref = /r="([A-Z]+\d+)"/.exec(a), t = /t="(\w+)"/.exec(a), body = c[2] || '';
      if (!ref) continue; let v = /<v>([\s\S]*?)<\/v>/.exec(body); v = v ? v[1] : null; const is = /<is>([\s\S]*?)<\/is>/.exec(body);
      let val = null; if (t && t[1] === 's' && v != null) val = ss[+v]; else if (is) val = ent(is[1].replace(/<[^>]+>/g, '')); else if (t && t[1] === 'str') val = v != null ? ent(v) : null; else if (v != null) val = isNaN(+v) ? ent(v) : +v;
      r[col(ref[1])] = val; }
    rows.push(r); }
  return rows;
}

export async function parseMat(buf) {
  const Z = await unzip(buf), ssx = Z['xl/sharedStrings.xml'] ? dec(Z['xl/sharedStrings.xml']) : '';
  const ss = [...ssx.matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m => ent([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(t => t[1]).join('')));
  const wb = dec(Z['xl/workbook.xml'] || new Uint8Array()), rels = dec(Z['xl/_rels/workbook.xml.rels'] || new Uint8Array());
  const sheets = {}; for (const m of wb.matchAll(/<sheet\b[^>]*name="([^"]+)"[^>]*r:id="([^"]+)"/g)) { const t = new RegExp('Id="' + m[2] + '"[^>]*Target="([^"]+)"').exec(rels) || new RegExp('Target="([^"]+)"[^>]*Id="' + m[2] + '"').exec(rels); if (t) sheets[ent(m[1])] = 'xl/' + t[1].replace(/^\/?xl\//, ''); }
  const rowsOf = n => sheets[n] && Z[sheets[n]] ? sheetRows(dec(Z[sheets[n]]), ss) : [];
  const L1 = rowsOf('List1'), out = {trusses: [], timber: [], area: null, plan: null, pomLen: null};
  let mode = '';
  L1.forEach(r => { const a = r[0];
    if (a === 'Vazník' && r[1] === 'Vrstva') { mode = 'v'; return; }
    if (typeof a === 'string' && /Výpis řeziva/.test(a)) { mode = 'r'; return; }
    if (typeof a === 'string' && /Výpis styčníkových/.test(a)) { mode = ''; return; }
    if (mode === 'v') { if (r[4] === 'Celkem:' || (a == null && r[5] != null)) { mode = ''; return; } if (typeof a === 'string' && a.trim() && typeof r[2] === 'number') out.trusses.push({mk: a.trim(), base: baseMk(a.trim()), ply: r[1] || 1, n: r[2], m3: r[3]}); }
    if (mode === 'r' && typeof r[1] === 'number' && typeof r[2] === 'number' && typeof r[3] === 'number') out.timber.push({q: r[0], b: r[1], h: r[2], len: Math.round(r[3] * 1000), n: r[4]}); });
  const sc = L1.find(r => typeof r[0] === 'string' && /střešní plocha/i.test(r[0])); if (sc) out.area = r6(sc);
  const pc = L1.find(r => typeof r[0] === 'string' && /půdorysná plocha/i.test(r[0])); if (pc) out.plan = r6(pc);
  rowsOf('Výroba').forEach(r => { if (typeof r[0] === 'string' && /Dĺžka pomúrnice/i.test(r[0]) && typeof r[1] === 'number') out.pomLen = r[1] * 1000; });
  return out;
}
const r6 = r => { const v = r.slice(1).find(x => typeof x === 'number'); return v != null ? Math.round(v * 100) / 100 : null; };
