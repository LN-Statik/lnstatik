// ================================================================== XLSX – čítanie jedného hárku bez knižnice (ZIP cez DecompressionStream)
// readSheet(buf, name) → pole riadkov [[bunka, …], …]; bunka = číslo alebo text. Len hodnoty (vzorce už vypočítané v súbore).
const u16 = (d, o) => d[o] | d[o + 1] << 8, u32 = (d, o) => (d[o] | d[o + 1] << 8 | d[o + 2] << 16 | d[o + 3] << 24) >>> 0;

async function unzip(buf) {
  const d = new Uint8Array(buf), F = {}; let e = d.length - 22; while (e > 0 && u32(d, e) !== 0x06054b50) e--;
  if (e <= 0) throw new Error('Súbor nie je .xlsx');
  let p = u32(d, e + 16); const n = u16(d, e + 10);
  for (let i = 0; i < n; i++) { const m = u16(d, p + 10), cs = u32(d, p + 20), nl = u16(d, p + 28), xl = u16(d, p + 30), cl = u16(d, p + 32), lo = u32(d, p + 42);
    const name = new TextDecoder().decode(d.subarray(p + 46, p + 46 + nl)); F[name] = {m, cs, lo}; p += 46 + nl + xl + cl; }
  const get = async name => { const f = F[name]; if (!f) return null; const o = f.lo + 30 + u16(d, f.lo + 26) + u16(d, f.lo + 28), raw = d.subarray(o, o + f.cs);
    if (f.m === 0) return new TextDecoder().decode(raw);
    const s = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')); return new TextDecoder().decode(await new Response(s).arrayBuffer()); };
  return get;
}

const xml = t => new DOMParser().parseFromString(t, 'application/xml');
const colIx = r => { const c = (r.match(/^[A-Z]+/) || ['A'])[0]; let n = 0; for (const ch of c) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };

export async function readSheet(buf, name) {
  const get = await unzip(buf), wb = xml(await get('xl/workbook.xml')), rels = xml(await get('xl/_rels/workbook.xml.rels'));
  const sh = [...wb.getElementsByTagName('sheet')].find(s => s.getAttribute('name').trim().toLowerCase() === name.toLowerCase()); if (!sh) throw new Error('V súbore chýba hárok „' + name + '“');
  const rid = sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
  const rel = [...rels.getElementsByTagName('Relationship')].find(r => r.getAttribute('Id') === rid), tgt = rel.getAttribute('Target').replace(/^\/?(xl\/)?/, '');
  const ssT = await get('xl/sharedStrings.xml'), SS = ssT ? [...xml(ssT).getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(t => t.textContent).join('')) : [];
  const doc = xml(await get('xl/' + tgt)), out = [];
  for (const r of doc.getElementsByTagName('row')) { const row = [];
    for (const c of r.getElementsByTagName('c')) { const t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0], is = c.getElementsByTagName('is')[0];
      let val = v ? v.textContent : is ? is.textContent : ''; if (t === 's') val = SS[+val] || ''; else if (t !== 'str' && t !== 'inlineStr' && val !== '' && !isNaN(+val)) val = +val;
      row[colIx(c.getAttribute('r') || '')] = val; }
    out.push(row); }
  return out;
}
