// PÔVODNÉ SYMBOLY TECTUM – presne podľa 1_SP_Gen_Pro2026.xlsm (hárok Detaily) a SP_TEC.dwt, prekreslené do vektora.
// Súradnice v jednotkách polomeru r okolo stredu (x, y); y rastie nadol (SVG). colOver = zvýraznenie (výber).
const C = {A: '#2F8F46', B: '#F2601A', Bf: '#F9A985', Cs: '#3A9BFF', Cd: '#1C6FD8', Cf: '#8EC4FF', D: '#474C99', Df: '#A3A6CF', E: '#99329F', Ef: '#D59BDB',
  F: '#EBA410', G: '#2A9D8F', Gf: '#97ECDC', I: '#22A06B', If: '#D2EEE2', H: '#D90D1F'};
export const ORIG_COL = {A: C.A, B: C.B, C: C.Cs, D: C.D, E: C.E, F: C.F, G: C.G, H: C.H, I: C.I};

export function origSym(id, x, y, r, colOver) {
  const code = String(id || ''), g = code[0], n = +code.slice(1);
  if (!/^[A-I]\d\d$/.test(code)) return null;
  const f = v => v.toFixed(2), X = u => f(x + u * r), Y = v => f(y + v * r), pts = a => a.map(([u, v]) => X(u) + ',' + Y(v)).join(' ');
  const sw = k => f(Math.max(.5, r * k)), hl = colOver;
  const S = (col, k = .14) => `stroke="${hl || col}" stroke-width="${sw(k)}" stroke-linejoin="round" stroke-linecap="round"`;
  const fill = col => `fill="${col}"`, none = 'fill="none"', white = 'fill="#fff" fill-opacity=".9"';
  const ln = (a, b, col, k) => `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" ${S(col, k)}/>`;
  const pg = (a, fl, col, k) => `<polygon points="${pts(a)}" ${fl} ${S(col, k)}/>`;
  const pl = (a, col, k) => `<polyline points="${pts(a)}" ${none} ${S(col, k)}/>`;
  const ci = (u, v, rr, fl, col, k) => `<circle cx="${X(u)}" cy="${Y(v)}" r="${f(rr * r)}" ${fl} ${S(col, k)}/>`;
  const rc = (u0, v0, u1, v1, fl, col, k) => `<rect x="${X(u0)}" y="${Y(v0)}" width="${f((u1 - u0) * r)}" height="${f((v1 - v0) * r)}" ${fl} ${S(col, k)}/>`;
  const tx = (s, u, v, sz, col, w = 400) => `<text x="${X(u)}" y="${Y(v + sz * .36)}" font-family="Arial,Helvetica,sans-serif" font-size="${f(sz * r)}" font-weight="${w}" text-anchor="middle" fill="${hl || col}">${s}</text>`;
  const bg = ci(0, 0, 1.05, 'fill="#fff" fill-opacity=".001"', '#fff', 0).replace(/stroke="[^"]*"/, 'stroke="none"');      // zásah myšou
  let o = '';
  switch (g) {
    case 'A': if (n === 1) { o = ln([-.8, -.8], [.8, .8], C.A, .2) + ln([-.8, .8], [.8, -.8], C.A, .2); break; }
      if (n === 2 || n === 3) { o = ci(-.38, 0, .5, white, C.A, .12) + ln([-.9, -.52], [.14, .52], C.A, .17) + ln([-.9, .52], [.14, -.52], C.A, .17) + tx(n === 2 ? 'P' : 'C', .55, .02, 1.05, C.A); break; }
      return null;
    case 'B': if (n === 1) o = pg([[0, -.78], [.82, .7], [-.82, .7]], white, C.B, .15);
      else if (n === 2) o = pg([[0, -.78], [.82, .7], [-.82, .7]], fill(C.Bf), C.B, .15);
      else if (n === 3) o = pg([[-.55, 0], [.55, 0], [0, .98]], fill(C.Bf), C.B, .15) + pg([[0, -.98], [.55, 0], [-.55, 0]], white, C.B, .15);
      else if (n === 4) o = pg([[-.78, -.68], [.78, -.68], [-.78, .68], [.78, .68]], white, C.B, .15);
      else return null; break;
    case 'C': if (n === 1) { o = [-.62, -.22, .18].map(u => pl([[u - .22, -.62], [u + .22, 0], [u - .22, .62]], C.Cs, .13)).join(''); break; }
      if (n === 2) { o = pg([[-.25, -.62], [.45, -.62], [.85, 0], [.45, .62], [-.25, .62], [.15, 0]], fill(C.Cf), C.Cd, 0).replace(/stroke-width="[^"]*"/, 'stroke-width="0"')
          + pl([[-.95, -.62], [.15, 0], [-.95, .62]], C.Cd, .08) + pl([[-.25, -.62], [.15, 0], [-.25, .62]], C.Cd, .08) + pl([[.45, -.62], [.85, 0], [.45, .62]], C.Cd, .1) + ln([-.25, -.62], [.45, -.62], C.Cf, .04); break; }
      return null;
    case 'D': if (n === 1 || n === 2) { o = ci(0, 0, .52, n === 2 ? fill(C.Df) : white, C.D, .1) + ln([-.52, 0], [.52, 0], C.D, .08) + ln([0, -.52], [0, .52], C.D, .08); break; }
      if (n === 3) { const R = .78; o = ci(0, 0, R, white, C.D, .1) + `<path d="M${X(0)} ${Y(0)}L${X(0)} ${Y(-R)}A${f(R * r)} ${f(R * r)} 0 0 1 ${X(R)} ${Y(0)}ZM${X(0)} ${Y(0)}L${X(0)} ${Y(R)}A${f(R * r)} ${f(R * r)} 0 0 1 ${X(-R)} ${Y(0)}Z" ${fill(C.Df)} stroke="none"/>`
          + ci(0, 0, R, none, C.D, .1) + ln([-R, 0], [R, 0], C.D, .09) + ln([0, -R], [0, R], C.D, .09); break; }
      if (n === 4 || n === 5) { o = rc(-.5, -.5, .5, .5, n === 5 ? fill(C.Df) : white, C.D, .09); break; }
      if (n === 6) { o = rc(-.5, -.5, .5, .5, white, C.D, .09) + pg([[-.5, -.5], [.5, .5], [-.5, .5]], fill(C.Df), C.D, .07); break; }
      return null;
    case 'E': if (n >= 1 && n <= 4) { const fl = n === 2 ? fill(C.Ef) : white;
      /* 12. 12. používateľ: E03 = krokvová spojka DOMAX LK (ľavá aj pravá spolu) – pol napol: jeden obdĺžnik šrafovaný, druhý bez (E04 zlúčená do E03) */
      if (n >= 3) { const u0 = -.38, u1 = 0, v0 = -.82, v1 = .3, H = [];      /* šrafa 45° orezaná výpočtom na obdĺžnik (bez clipPath – nezväčší rozmer ikony) */
        for (let c = v0 - u1 + .2; c < v1 - u0; c += .22) { const a = [Math.max(u0, v0 - c), 0], b = [Math.min(u1, v1 - c), 0]; a[1] = a[0] + c; b[1] = b[0] + c; if (b[0] - a[0] > .02) H.push(ln(a, b, C.E, .045)); }
        o = rc(u0, v0, u1, v1, white, C.E, .09) + H.join('') + rc(u0, v0, u1, v1, none, C.E, .09) + rc(0, -.28, .3, .9, white, C.E, .09); break; }
      o = rc(-.38, -.82, 0, .3, fl, C.E, .09) + rc(0, -.28, .3, .9, fl, C.E, .09); break; }
      return null;
    case 'F': { const star = [[.12, -.98], [.38, -.22], [.98, 0], [.38, .22], [.12, .98], [-.16, .32], [-.3, 0], [-.16, -.32]];
      if (n >= 1 && n <= 6) { const dg = n > 3 ? n - 3 : n; o = pg(star, white, C.F, .1) + ln([-.16, -.32], [.38, .22], C.F, .07) + ln([-.16, .32], [.38, -.22], C.F, .07) + tx(String(dg), -.72, .03, 1.05, C.F);
        if (n > 3) o += ln([-.3, 0], [.98, 0], C.F, .06) + ln([.12, -.98], [.12, .98], C.F, .06) + ln([-.16, -.32], [.6, .4], C.F, .05); break; }
      const dia = cy => pg([[0, cy - .5], [.32, cy], [0, cy + .5], [-.32, cy]], white, C.F, .1);
      if (n === 7) { o = dia(-.47) + dia(.47); break; }
      if (n === 8) { o = dia(-.47) + dia(.47) + ln([0, -1.02], [0, 1.02], C.F, .07) + ln([-.55, -.47], [.55, -.47], C.F, .07) + ln([-.55, .47], [.55, .47], C.F, .07); break; }
      return null; }
    case 'G': if (n === 1) { o = pg([[0, -.85], [.74, .43], [-.74, .43]], fill(C.Gf), C.G, .1) + pg([[0, .85], [.74, -.43], [-.74, -.43]], fill(C.Gf), C.G, .1); break; }
      if (n === 2) { o = pg([[0, -.48], [.5, .38], [-.5, .38]], fill(C.Gf), C.G, .1) + ln([-.3, -.75], [-.85, .2], C.G, .08) + ln([.3, -.75], [.85, .2], C.G, .08) + ln([-.5, .62], [.5, .62], C.G, .08); break; }
      if (n === 3) { o = rc(-.42, -.42, .42, .42, fill(C.Gf), C.G, .1) + ln([-.42, -.78], [.42, -.78], C.G, .08) + ln([-.42, .78], [.42, .78], C.G, .08) + ln([-.78, -.42], [-.78, .42], C.G, .08) + ln([.78, -.42], [.78, .42], C.G, .08); break; }
      return null;
    case 'H': if (n >= 1 && n <= 9) { o = ci(0, 0, .95, white, C.H, .03) + tx(String(n), 0, .05, 1.3, C.H, 700); break; }
      return null;
    case 'I': if (n >= 1 && n <= 99) {      /* 12. 12.: aj vlastné štandardné detaily I10, I11… (zelená ikona s číslom) */ o = rc(-.55, -.75, .55, .75, white, '#fff', 0).replace(/stroke-width="[^"]*"/, 'stroke-width="0"') + ln([-.62, -.62], [-.62, .62], C.If, .04) + ln([.62, -.62], [.62, .62], C.If, .04) + tx(String(n), 0, .05, 1.35, C.I, 700); break; }
      if (n >= 8 && n <= 14) { o = rc(-.62, -.72, .62, .72, fill(C.If), C.If, 0) + ln([-.95, -.72], [-.95, .72], C.I, .06) + ln([-.78, -.72], [-.78, .72], C.I, .06) + ln([.78, -.72], [.78, .72], C.I, .06) + ln([.95, -.72], [.95, .72], C.I, .06) + tx(String(n - 7), 0, .05, 1.35, C.I, 700); break; }
      return null;
    default: return null;
  }
  return bg + o;
}
