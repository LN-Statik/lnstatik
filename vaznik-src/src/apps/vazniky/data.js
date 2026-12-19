// ================================================================== modul Väzníky – dáta (M.vaz → vazniky.json), osadenie do modelu, súpisy
// M.vaz = {src: {pmr, json, t}, pmr: {meta, frames, layout} | null, json: {...} | null, place: {dx, dy, rot, z}, show: true}


// pomocné podlažie „Steny (.pmr)“: steny z Pamiru ako prvky modelu (len v module Väzníky; v statike sa nezobrazuje)
// spodok väzníkov = place.z, pomúrnica 45 mm → vrch stien place.z − 0,045; výška steny z Pamiru (spodok steny pod pomúrnicou, štandard 3,000 m)

export const vazOf = M => (M && M.vaz && (M.vaz.pmr || M.vaz.json)) ? M.vaz : null;

// osadenie: Pamir (mm, vlastný počiatok) → model (m): otočenie okolo stredu obrysu strechy, posun, výška spodku väzníkov

// bod Pamiru (mm) → model (m)
export function toModel(V, p) {
  const P = V.place || {}, c = [P.cx || 0, P.cy || 0], a = (P.rot || 0) * Math.PI / 180, x = p[0] / 1000 - c[0], y = p[1] / 1000 - c[1];
  return [c[0] + x * Math.cos(a) - y * Math.sin(a) + (P.dx || 0), c[1] + x * Math.sin(a) + y * Math.cos(a) + (P.dy || 0)];
}

// skutočný rozsah väzníka v pôdoryse (mm Pamiru): začiatok úsečky = x 0 väzníka, rozsah podľa jeho obrysu (prečnievanie, zrezania)
export function frameSeg(V, L) {
  const F = V.pmr && V.pmr.frames.find(f => f.mark === L.tm), e = L.ends, l = Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]) || 1, u = [(e[1][0] - e[0][0]) / l, (e[1][1] - e[0][1]) / l];
  if (!F) return e; return [[e[0][0] + u[0] * F.box[0], e[0][1] + u[1] * F.box[0]], [e[0][0] + u[0] * F.box[2], e[0][1] + u[1] * F.box[2]]];
}
// ------------------------------------------------------------------ súpisy

// plechy na jeden väzník: miesta × 2 strany


export function counts(V) { const c = {}; if (V.pmr) V.pmr.layout.frames.forEach(L => { c[L.tm] = (c[L.tm] || 0) + 1; }); else if (V.json) V.json.frames.forEach(f => { c[f.LABEL] = (c[f.LABEL] || 0) + 1; }); return c; }

const jFrame = (V, m) => V.json ? V.json.frames.find(f => f.LABEL === m) : null;
function frameList(V) {
  if (V.pmr) return V.pmr.frames.slice().sort((a, b) => a.mark.localeCompare(b.mark, 'sk', {numeric: true}));
  return [...new Set(V.json.frames.map(f => f.LABEL))].sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})).map(m => { const f = jFrame(V, m); return {mark: m, name: '', box: [0, 0, f.OVERALL_SPAN, f.OVERALL_HEIGHT], pitch: String(f.PITCH), members: [], plates: []}; });
}



const COL = ['#B8742A', '#2F7D6B', '#6B5BA8', '#B4485B', '#3F78B5', '#8A8F2E', '#C0613A', '#4E8E3A', '#8A5A8E', '#2E8FA0', '#A0782E', '#5E6E8C'];
// vzhľad: 'pamir' = ako v Pamire (drevo, obrysy), 'typ' = farba podľa typu väzníka
export const lookOf = V => (V && V.look) || 'pamir';
export const WOOD = '#DDBB84', WOOD_L = '#EFD9AE', WOOD_D = '#4A3A24', PLATE = '#BCC5CB';

export const colOf = (V, m) => { const L = frameList(V).map(f => f.mark); return COL[Math.max(0, L.indexOf(m)) % COL.length]; };
