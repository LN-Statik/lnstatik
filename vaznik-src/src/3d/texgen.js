// ================================================================== procedurálne textúry – len kreslenie (bez three.js), aby bežalo aj vo vlákne (texworker.js)
// Generátory murivo / betón / drevo / omietka / krytina… → plátno farby (c) + výšková mapa (ch) → normálová mapa (normalFrom).
// TEX_VER zvýš pri zmene generátorov – uložené textúry (IndexedDB) sa potom vytvoria nanovo.
export const TEX_VER = 6;      // d519: keramické murivo ako čerstvo vymurované (Porotherm / HELUZ)      // d399: keramické tvárnice s hustými zvislými rebrami      // d357: minerálna vlna (vláknitá), EPS / XPS zrnité
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const clamp = v => Math.max(0, Math.min(255, v | 0));
const parse = c => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgb = (r, g, b) => `rgb(${clamp(r)},${clamp(g)},${clamp(b)})`;
function vary(base, R, amt) { const [r, g, b] = parse(base), k = (R() - 0.5) * amt; return rgb(r * (1 + k), g * (1 + k), b * (1 + k * 0.9)); }
export function mk(W, H) { const c = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(W, H) : document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d', {willReadFrequently: true})]; }
// hodnotový šum (hladký, opakovateľný) – do výšky aj farby
function valueNoise(W, H, cell, R) {
  const gx = Math.ceil(W / cell), gy = Math.ceil(H / cell), G = new Float32Array(gx * gy).map(() => R()), out = new Float32Array(W * H);
  // stĺpce: index mriežky a váha (spočítané raz), riadky: dva riadky mriežky → rýchla bilineárna interpolácia
  const I0 = new Int32Array(W), I1 = new Int32Array(W), SU = new Float32Array(W);
  for (let x = 0; x < W; x++) { const fx = x / cell, i = Math.floor(fx), u = fx - i; I0[x] = ((i % gx) + gx) % gx; I1[x] = (((i + 1) % gx) + gx) % gx; SU[x] = u * u * (3 - 2 * u); }
  for (let y = 0; y < H; y++) {
    const fy = y / cell, j = Math.floor(fy), v = fy - j, sv = v * v * (3 - 2 * v), r0 = (((j % gy) + gy) % gy) * gx, r1 = ((((j + 1) % gy) + gy) % gy) * gx, o = y * W;
    for (let x = 0; x < W; x++) { const su = SU[x], a = G[r0 + I0[x]], b = G[r0 + I1[x]], c = G[r1 + I0[x]], d = G[r1 + I1[x]]; out[o + x] = (a + (b - a) * su) * (1 - sv) + (c + (d - c) * su) * sv; }
  }
  return out;
}
function fbm(W, H, R, cells, w) { const out = new Float32Array(W * H); cells.forEach((c, k) => { const n = valueNoise(W, H, c, R); for (let i = 0; i < out.length; i++) out[i] += n[i] * w[k]; }); return out; }
// výšková mapa (odtiene sivej) → normálová mapa (Sobel), drsnosť
export function normalFrom(hc, strength) {
  const W = hc.width, H = hc.height, d = hc.getContext('2d').getImageData(0, 0, W, H).data, [c, x] = mk(W, H), img = x.createImageData(W, H), o = img.data;
  const hv = new Float32Array(W * H); for (let i = 0; i < W * H; i++) hv[i] = d[i * 4] / 255;
  for (let j = 0; j < H; j++) {
    const jm = ((j - 1 + H) % H) * W, j0 = j * W, jp = ((j + 1) % H) * W;
    for (let i = 0; i < W; i++) {
      const im = (i - 1 + W) % W, ip = (i + 1) % W;
      const dx = (hv[jm + ip] + 2 * hv[j0 + ip] + hv[jp + ip]) - (hv[jm + im] + 2 * hv[j0 + im] + hv[jp + im]);
      const dy = (hv[jp + im] + 2 * hv[jp + i] + hv[jp + ip]) - (hv[jm + im] + 2 * hv[jm + i] + hv[jm + ip]);
      const nx = -dx * strength, ny = dy * strength, l = Math.sqrt(nx * nx + ny * ny + 1), k = (j0 + i) * 4;
      o[k] = (nx / l * 0.5 + 0.5) * 255; o[k + 1] = (ny / l * 0.5 + 0.5) * 255; o[k + 2] = (1 / l * 0.5 + 0.5) * 255; o[k + 3] = 255;
    }
  }
  x.putImageData(img, 0, 0); return c;
}
function speckle(ctx, W, H, R, n, size, cols, alpha) {
  for (let i = 0; i < n; i++) { ctx.globalAlpha = alpha * (0.4 + R() * 0.6); ctx.fillStyle = cols[(R() * cols.length) | 0]; const s = size * (0.4 + R()); ctx.fillRect(R() * W, R() * H, s, s); }
  ctx.globalAlpha = 1;
}
// jemná nerovnosť povrchu do farby aj výšky
function grain(x, xh, W, H, R, amt, hamt, cells = [64, 16, 4]) {
  const n = fbm(W, H, R, cells, [0.5, 0.3, 0.2]), I = x.getImageData(0, 0, W, H), Hh = xh.getImageData(0, 0, W, H);
  for (let i = 0; i < W * H; i++) { const k = (n[i] - 0.5); const f = 1 + k * amt; I.data[i * 4] *= f; I.data[i * 4 + 1] *= f; I.data[i * 4 + 2] *= f; const hv = Hh.data[i * 4] + k * hamt * 255; Hh.data[i * 4] = Hh.data[i * 4 + 1] = Hh.data[i * 4 + 2] = clamp(hv); }
  x.putImageData(I, 0, 0); xh.putImageData(Hh, 0, 0);
}

// ---------------------------------------------------------- generátory
function masonry({tile: [TW, TH], bl, bh, base, joint, jw, grooves, pores, seed, amt, S = 1024}) {
  const W = S, H = Math.round(S * TH / TW), [c, x] = mk(W, H), [ch, xh] = mk(W, H), R = rng(seed);
  const kx = W / TW, cols = Math.round(TW / bl), rows = Math.round(TH / bh), bw = W / cols, bhp = H / rows, j = Math.max(1.5, jw * kx / 1000 * 0.5), jv = grooves ? 0.9 : j;      // d399: keramika na pero-drážku – zvislá škára bez malty
  x.fillStyle = joint; x.fillRect(0, 0, W, H); xh.fillStyle = 'rgb(70,70,70)'; xh.fillRect(0, 0, W, H);
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * bw / 2;
    for (let i = -1; i <= cols; i++) {
      const X = i * bw + off, Y = r * bhp;
      x.fillStyle = vary(base, R, amt); x.fillRect(X + jv, Y + j, bw - 2 * jv, bhp - 2 * j);
      // okraj tvárnice mierne tmavší (opálenie), stred svetlejší
      const gr = x.createLinearGradient(X, Y, X, Y + bhp); gr.addColorStop(0, 'rgba(0,0,0,.10)'); gr.addColorStop(0.15, 'rgba(0,0,0,0)'); gr.addColorStop(0.85, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.14)');
      x.fillStyle = gr; x.fillRect(X + jv, Y + j, bw - 2 * jv, bhp - 2 * j);
      xh.fillStyle = 'rgb(200,200,200)'; xh.fillRect(X + jv, Y + j, bw - 2 * jv, bhp - 2 * j);
      if (grooves) {        // d399 (používateľ – foto Porotherm): husté zvislé rebrá po celej ploche tvárnice – tmavá drážka + svetlá hrana rebra, výrazný reliéf
        const n = Math.max(2, Math.round((bw - 2 * jv) / grooves)), gs = (bw - 2 * jv) / n;
        for (let g = 0; g < n; g++) { const gx = X + jv + g * gs;
          x.fillStyle = 'rgba(70,28,16,.38)'; x.fillRect(gx + gs * 0.62, Y + j, gs * 0.30, bhp - 2 * j);
          x.fillStyle = 'rgba(255,225,200,.16)'; x.fillRect(gx + gs * 0.08, Y + j, gs * 0.16, bhp - 2 * j);
          xh.fillStyle = 'rgb(225,225,225)'; xh.fillRect(gx, Y + j, gs * 0.55, bhp - 2 * j); xh.fillStyle = 'rgb(105,105,105)'; xh.fillRect(gx + gs * 0.6, Y + j, gs * 0.34, bhp - 2 * j); }
      }
    }
  }
  if (pores) { speckle(x, W, H, R, pores, 2.2, ['#00000030', '#ffffff50', '#8a867c'], 0.3); speckle(xh, W, H, R, pores, 2.2, ['#606060'], 0.6); }
  grain(x, xh, W, H, R, 0.10, 0.12);
  return {c, ch, TW, TH, ns: 3.2, rough: 0.9};
}
// d519 (používateľ: „má to vyzerať, akoby som išiel na stavbu, kde to akurát vymurovali“): brúsená keramická tvárnica na pero-drážku
//   tvárnica 248 × 249 mm, väzba na polovicu, ložná škára tenká (lepidlo / pena ~1–2 mm, sivá, miestami vytlačená), styčná škára bez malty
//   (tmavá úzka štrbina pero-drážky), na líci husté zvislé rýhy (rebrá), pálená farba s odtieňmi medzi kusmi, tmavšie opálené škvrny,
//   otlčené hrany a rohy, jemný prach
function ceramic({base, bed = 1.5, bedCol = '#B4AFA5', pitch = 10, gw = 0.42, seed = 11, amt = 0.14, S = 1024}) {
  const TW = 1.0, TH = 1.0, W = S, H = S, kx = W / TW, [c, x] = mk(W, H), [ch, xh] = mk(W, H), R = rng(seed);
  const cols = 4, rows = 4, bw = W / cols, bhp = H / rows, jb = Math.max(1.2, bed * kx / 1000), jh = 1.1;
  const [r0, g0, b0] = parse(base), mot = fbm(W, H, R, [96, 28, 9], [0.55, 0.3, 0.15]);
  x.fillStyle = bedCol; x.fillRect(0, 0, W, H); xh.fillStyle = 'rgb(60,60,60)'; xh.fillRect(0, 0, W, H);
  const I = x.getImageData(0, 0, W, H), Hh = xh.getImageData(0, 0, W, H), D = I.data, HD = Hh.data;
  const put = (px, py, r, g, b, h) => { px = Math.round(px); py = Math.round(py); const X = ((px % W) + W) % W, Y = ((py % H) + H) % H, k = (Y * W + X) * 4; D[k] = clamp(r); D[k + 1] = clamp(g); D[k + 2] = clamp(b); HD[k] = HD[k + 1] = HD[k + 2] = clamp(h); };
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * bw / 2, y0 = Math.round(r * bhp + jb / 2), y1 = Math.round((r + 1) * bhp - jb / 2);
    for (let i = -1; i <= cols; i++) {
      const X0 = Math.round(i * bw + off), X1 = Math.round((i + 1) * bw + off);
      const k = (R() - 0.5) * amt, hue = (R() - 0.5) * 0.06, br = r0 * (1 + k + hue), bg = g0 * (1 + k), bb = b0 * (1 + k * 0.8 - hue);
      const gp = pitch * kx / 1000 * (0.92 + R() * 0.16), g0f = R() * gp, burn = R() < 0.35 ? R() * 0.18 : 0, bx = R() * (X1 - X0), by = R() * (y1 - y0);
      const chips = []; for (let q = 0, n = 2 + (R() * 5 | 0); q < n; q++) { const ed = R() * 4 | 0; chips.push({ed, t: R(), w: 3 + R() * 14, d: 1.5 + R() * 4}); }
      for (let py = y0; py < y1; py++) for (let px = Math.ceil(X0 + jh); px < Math.floor(X1 - jh); px++) {
        const lx = px - X0, ly = py - y0, wx = X1 - X0 - 2 * jh, hy = y1 - y0;
        let chip = false; for (const C of chips) { const along = C.ed < 2 ? lx / wx : ly / hy, dist = C.ed === 0 ? ly : C.ed === 1 ? hy - ly : C.ed === 2 ? lx : wx - lx; if (Math.abs(along - C.t) * (C.ed < 2 ? wx : hy) < C.w * (1 - dist / C.d) && dist < C.d) { chip = true; break; } }
        const ph = ((lx + g0f) % gp) / gp, groove = ph > 1 - gw ? Math.sin((ph - (1 - gw)) / gw * Math.PI) : 0;
        const m = mot[((py % H + H) % H) * W + ((px % W + W) % W)] - 0.5, edge = Math.min(lx, wx - lx, ly, hy - ly), eb = edge < 6 ? (6 - edge) / 6 * 0.10 : 0;
        const bd = burn ? burn * Math.max(0, 1 - Math.hypot(lx - bx, ly - by) / 90) : 0;
        const gd = 0.20 + 0.08 * Math.sin(lx * 0.013 + ly * 0.021 + i);
        let f = 1 + m * 0.24 - groove * gd - eb - bd, h = 205 + m * 30 - groove * 110;
        if (chip) { f *= 0.74; h = 110; }
        put(px, py, br * f, bg * f, bb * f, h);
      }
      for (let py = y0; py < y1; py++) { const w = Math.sin(py * 0.05 + i * 1.7) * 0.5; for (let d = -2; d <= 1; d++) put(Math.round(X0 + w + d), py, d === -2 || d === 1 ? 96 : 48, d === -2 || d === 1 ? 52 : 28, d === -2 || d === 1 ? 38 : 22, 30); }      // styčná škára pero-drážka
    }
    for (let px = 0; px < W; px++) if (R() < 0.012) { const L = 2 + R() * 10, t = 1 + R() * 2.5; for (let q = 0; q < L; q++) for (let e = 0; e < t; e++) put(px + q, Math.round(y1 + (R() < 0.5 ? e : -e)), 175, 170, 160, 150); }      // vytlačené lepidlo
  }
  x.putImageData(I, 0, 0); xh.putImageData(Hh, 0, 0);
  speckle(x, W, H, R, 9000, 1.6, ['#ffffff60', '#00000030', '#d8cfc0'], 0.25);      // prach, póry
  grain(x, xh, W, H, R, 0.06, 0.06, [32, 8, 3]);
  return {c, ch, TW, TH, ns: 3.6, rough: 0.92};
}
function concrete({seed, base, tile: [TW, TH], panels, S = 1024}) {
  const W = S, H = Math.round(S * TH / TW), [c, x] = mk(W, H), [ch, xh] = mk(W, H), R = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, W, H); xh.fillStyle = 'rgb(170,170,170)'; xh.fillRect(0, 0, W, H);
  const cl = fbm(W, H, R, [256, 96, 24], [0.55, 0.3, 0.15]), I = x.getImageData(0, 0, W, H);
  for (let i = 0; i < W * H; i++) { const f = 0.88 + cl[i] * 0.22; I.data[i * 4] *= f; I.data[i * 4 + 1] *= f; I.data[i * 4 + 2] *= f * 0.99; }
  x.putImageData(I, 0, 0);
  speckle(x, W, H, R, 9000, 1.6, ['#3e3e3a', '#ffffff', '#8a8984'], 0.16);
  for (let i = 0; i < 420; i++) { const px = R() * W, py = R() * H, s = 0.8 + R() * 2.2; x.fillStyle = '#4c4c47'; x.globalAlpha = 0.55; x.beginPath(); x.arc(px, py, s, 0, 7); x.fill(); xh.fillStyle = '#555'; xh.beginPath(); xh.arc(px, py, s, 0, 7); xh.fill(); }
  x.globalAlpha = 1;
  if (panels) {          // spáry debnenia a otvory po spínacích tyčiach
    x.strokeStyle = 'rgba(60,60,55,.35)'; x.lineWidth = 2.5; x.strokeRect(1, 1, W - 2, H - 2); xh.strokeStyle = '#707070'; xh.lineWidth = 3; xh.strokeRect(1, 1, W - 2, H - 2);
    [[.25, .25], [.75, .25], [.25, .75], [.75, .75]].forEach(([u, v]) => { x.fillStyle = 'rgba(50,50,45,.6)'; x.beginPath(); x.arc(u * W, v * H, 6, 0, 7); x.fill(); xh.fillStyle = '#303030'; xh.beginPath(); xh.arc(u * W, v * H, 6, 0, 7); xh.fill(); });
    for (let i = 0; i < 6; i++) { const yy = R() * H; x.fillStyle = 'rgba(80,78,70,.07)'; x.fillRect(0, yy, W, 6 + R() * 20); }      // stopy po vrstvách betonáže
  }
  grain(x, xh, W, H, R, 0.04, 0.10, [32, 8, 2]);
  return {c, ch, TW, TH, ns: 1.6, rough: 0.86};
}
function timber({seed, base, tile: [TW, TH], board, knots = 3, S = 1024}) {
  const W = S, H = Math.round(S * TH / TW), [c, x] = mk(W, H), [ch, xh] = mk(W, H), R = rng(seed);
  const n = Math.max(1, Math.round(TH / board)), bw = H / n;          // dosky po výške dlaždice (celá plocha textúry)
  xh.fillStyle = 'rgb(170,170,170)'; xh.fillRect(0, 0, W, H);
  for (let i = 0; i < n; i++) {        // pozdĺžne vlákna v smere dĺžky (vodorovne)
    x.fillStyle = vary(base, R, 0.16); x.fillRect(0, i * bw, W, bw);
    for (let g = 0; g < 34; g++) {
      const y0 = i * bw + R() * bw, a = 1 + R() * 4, f = 0.004 + R() * 0.012, ph = R() * 7;
      x.strokeStyle = `rgba(110,62,25,${0.05 + R() * 0.14})`; x.lineWidth = 0.6 + R() * 1.8; x.beginPath();
      for (let xx = 0; xx <= W; xx += 6) x.lineTo(xx, y0 + Math.sin(xx * f + ph) * a);
      x.stroke();
      xh.strokeStyle = `rgba(120,120,120,${0.3})`; xh.lineWidth = 0.8; xh.beginPath(); for (let xx = 0; xx <= W; xx += 6) xh.lineTo(xx, y0 + Math.sin(xx * f + ph) * a); xh.stroke();
    }
    if (n > 1) { x.fillStyle = 'rgba(60,35,15,.4)'; x.fillRect(0, i * bw, W, 2); xh.fillStyle = '#505050'; xh.fillRect(0, i * bw, W, 2.5); }
  }
  for (let k = 0; k < knots; k++) {     // hrče
    const kx = R() * W, ky = R() * H, r = 5 + R() * 9;
    const gr = x.createRadialGradient(kx, ky, 0, kx, ky, r * 2.2); gr.addColorStop(0, 'rgba(70,35,12,.85)'); gr.addColorStop(0.45, 'rgba(110,60,25,.35)'); gr.addColorStop(1, 'rgba(110,60,25,0)');
    x.fillStyle = gr; x.beginPath(); x.ellipse(kx, ky, r * 3, r * 1.6, 0, 0, 7); x.fill();
  }
  grain(x, xh, W, H, R, 0.06, 0.06, [128, 32, 8]);
  return {c, ch, TW, TH, ns: 1.4, rough: 0.72};
}
// CLT panel: vonkajšia vrstva z lamiel na výšku (š. 150 mm), čelné spoje lamiel, škára medzi panelmi (š. panelu 2,4 m)
function clt({seed, base = '#E6CDA2', TW = 2.4, TH = 3.0, lam = 0.15, S = 1024}) {
  const W = S, H = Math.round(S * TH / TW), [c, x] = mk(W, H), [ch, xh] = mk(W, H), R = rng(seed), n = Math.round(TW / lam), bw = W / n;
  xh.fillStyle = 'rgb(170,170,170)'; xh.fillRect(0, 0, W, H);
  for (let i = 0; i < n; i++) { let y = 0;
    while (y < H) { const L = H * (0.35 + R() * 0.65), x0 = i * bw;          // lamela po dĺžke, čelný (zubovitý) spoj
      x.fillStyle = vary(base, R, 0.12); x.fillRect(x0, y, bw, L);
      for (let g = 0; g < 9; g++) { const xx0 = x0 + R() * bw, a = 0.6 + R() * 2.2, f = 0.006 + R() * 0.014, ph = R() * 7; x.strokeStyle = `rgba(120,72,30,${0.04 + R() * 0.1})`; x.lineWidth = 0.5 + R() * 1.4; x.beginPath();
        for (let yy = y; yy <= y + L; yy += 6) x.lineTo(xx0 + Math.sin(yy * f + ph) * a, yy); x.stroke(); }
      if (R() < 0.35) { const ky = y + R() * L, kx = x0 + bw * (0.2 + R() * 0.6), r = 2.5 + R() * 4; const gr = x.createRadialGradient(kx, ky, 0, kx, ky, r * 2); gr.addColorStop(0, 'rgba(120,70,30,.55)'); gr.addColorStop(1, 'rgba(120,70,30,0)'); x.fillStyle = gr; x.beginPath(); x.ellipse(kx, ky, r * 1.4, r * 2.4, 0, 0, 7); x.fill(); }
      if (y + L < H) { x.fillStyle = 'rgba(90,55,25,.35)'; x.fillRect(x0, y + L - 1, bw, 1.5); xh.fillStyle = '#7a7a7a'; xh.fillRect(x0, y + L - 1, bw, 1.5); }
      y += L; }
    x.fillStyle = 'rgba(80,50,22,.32)'; x.fillRect(i * bw, 0, 1.2, H); xh.fillStyle = '#707070'; xh.fillRect(i * bw, 0, 1.4, H); }
  x.fillStyle = 'rgba(60,38,18,.75)'; x.fillRect(0, 0, 3, H); xh.fillStyle = '#303030'; xh.fillRect(0, 0, 3.5, H);          // škára medzi panelmi
  grain(x, xh, W, H, R, 0.05, 0.05, [128, 32, 8]);
  return {c, ch, TW, TH, ns: 1.3, rough: 0.74};
}
function eps({seed, base = '#F2F2EC', dot = 'rgba(150,150,140,.22)'}) {
  const S = 512, [c, x] = mk(S, S), [ch, xh] = mk(S, S), R = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, S, S); xh.fillStyle = 'rgb(180,180,180)'; xh.fillRect(0, 0, S, S);
  for (let i = 0; i < 2600; i++) { const px = R() * S, py = R() * S, r = 2 + R() * 3.5; x.strokeStyle = dot; x.beginPath(); x.arc(px, py, r, 0, 7); x.stroke(); xh.fillStyle = `rgb(${200 + R() * 40 | 0},${200},${200})`; xh.beginPath(); xh.arc(px, py, r, 0, 7); xh.fill(); }
  return {c, ch, TW: 0.3, TH: 0.3, ns: 2, rough: 0.98};
}
// d357: MINERÁLNA VLNA (používateľ: „do venca aj medzi stenami daj materiál z minerálnej vlny – lepšie sa to bude dať rozlišovať“):
//   žltkasto-zelenkavý podklad, husté jemné vlnité vlákna (svetlé aj tmavé), mierne vrstvenie po dĺžke (dosky z vlny), výška = vlákna
function mwool({seed, base = '#D9C463', S = 512}) {
  const [c, x] = mk(S, S), [ch, xh] = mk(S, S), R = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, S, S); xh.fillStyle = 'rgb(128,128,128)'; xh.fillRect(0, 0, S, S);
  for (let i = 0; i < 9; i++) { const y = R() * S, h = 10 + R() * 40; x.fillStyle = R() < 0.5 ? 'rgba(170,150,40,.16)' : 'rgba(240,226,140,.18)'; x.fillRect(0, y, S, h); }      // vrstvy
  const fiber = (ctx, col, lw, wrap) => { const y0 = R() * S, a = 1.5 + R() * 5, f = 0.01 + R() * 0.04, ph = R() * 7, x0 = R() * S, L = 60 + R() * 220, tilt = (R() - 0.5) * 0.35;
    const P = []; for (let t = 0; t <= L; t += 4) P.push([x0 + t, y0 + t * tilt + Math.sin(t * f + ph) * a]);
    ctx.strokeStyle = col; ctx.lineWidth = lw;
    (wrap ? [[0, 0], [-S, 0], [0, -S], [0, S], [-S, -S], [-S, S]] : [[0, 0]]).forEach(([dx, dy]) => { ctx.beginPath(); P.forEach((q, i) => (i ? ctx.lineTo(q[0] + dx, q[1] + dy) : ctx.moveTo(q[0] + dx, q[1] + dy))); ctx.stroke(); }); };      // bezšvová textúra (vlákno cez okraj pokračuje na druhej strane)
  for (let i = 0; i < 1400; i++) { const lt = R() < 0.55, w = 0.4 + R() * 1.1, al = 0.18 + R() * 0.35;
    const col = lt ? `rgba(248,238,170,${al})` : `rgba(${110 + R() * 40 | 0},${105 + R() * 30 | 0},${30 + R() * 20 | 0},${al})`;
    fiber(x, col, w, true); }
  for (let i = 0; i < 900; i++) { const lt = R() < 0.5; xh.globalAlpha = 0.5; fiber(xh, lt ? '#e8e8e8' : '#3a3a3a', 0.6 + R() * 1.2, true); }
  xh.globalAlpha = 1;
  grain(x, xh, S, S, R, 0.12, 0.08, [128, 32, 8]);
  return {c, ch, TW: 0.4, TH: 0.4, ns: 2.4, rough: 1};
}
function lintelTex({seed}) {
  const S = 1024, H = 256, [c, x] = mk(S, H), [ch, xh] = mk(S, H), R = rng(seed);
  x.fillStyle = '#B85E3E'; x.fillRect(0, 0, S, H); xh.fillStyle = 'rgb(190,190,190)'; xh.fillRect(0, 0, S, H);
  for (let i = 1; i < 6; i++) { const y = i * H / 6; x.fillStyle = 'rgba(70,30,20,.35)'; x.fillRect(0, y, S, 3); xh.fillStyle = '#707070'; xh.fillRect(0, y, S, 3); }
  for (let i = 0; i < 6; i++) { const X = i * S / 6; x.fillStyle = 'rgba(70,30,20,.4)'; x.fillRect(X, 0, 3, H); xh.fillStyle = '#404040'; xh.fillRect(X, 0, 3, H); }
  grain(x, xh, S, H, R, 0.1, 0.1);
  return {c, ch, TW: 1.5, TH: 0.24, ns: 2, rough: 0.9};
}
// fasádna omietka (zatieraná, zrnitosť 1,5 mm)
function plaster({seed, base, TW = 1.2}) {
  const S = 1024, [c, x] = mk(S, S), [ch, xh] = mk(S, S), R = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, S, S); xh.fillStyle = 'rgb(128,128,128)'; xh.fillRect(0, 0, S, S);
  const n = fbm(S, S, R, [256, 48, 6, 2], [0.25, 0.25, 0.3, 0.2]), I = x.getImageData(0, 0, S, S), Hh = xh.getImageData(0, 0, S, S);
  for (let i = 0; i < S * S; i++) { const f = 0.96 + n[i] * 0.07; I.data[i * 4] *= f; I.data[i * 4 + 1] *= f; I.data[i * 4 + 2] *= f; Hh.data[i * 4] = Hh.data[i * 4 + 1] = Hh.data[i * 4 + 2] = clamp(60 + n[i] * 150); }
  x.putImageData(I, 0, 0); xh.putImageData(Hh, 0, 0);
  speckle(xh, S, S, R, 26000, 1.6, ['#fff', '#000'], 0.35);
  return {c, ch, TW, TH: TW, ns: 2.2, rough: 0.94};
}
// pálená / betónová škridla: rady vlnoviek, prekrytie, tieň pod hranou
function rooftile({seed, base, TW = 1.2, cw = 0.3, rh = 0.34, S = 1024}) {
  const W = S, H = Math.round(S * (rh * 4) / TW), [c, x] = mk(W, H), [ch, xh] = mk(W, H), R = rng(seed);
  const cols = Math.round(TW / cw), rows = 4, tw = W / cols, th = H / rows;
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
    const X = i * tw, Y = r * th, col = vary(base, R, 0.18);
    const gr = x.createLinearGradient(X, 0, X + tw, 0);        // vlna: svetlý hrebeň, tmavé úžľabie
    gr.addColorStop(0, shade(col, 0.72)); gr.addColorStop(0.3, shade(col, 1.08)); gr.addColorStop(0.55, shade(col, 1.0)); gr.addColorStop(1, shade(col, 0.7));
    x.fillStyle = gr; x.fillRect(X, Y, tw, th);
    const g2 = x.createLinearGradient(0, Y, 0, Y + th); g2.addColorStop(0, 'rgba(0,0,0,.28)'); g2.addColorStop(0.18, 'rgba(0,0,0,0)'); g2.addColorStop(0.9, 'rgba(255,255,255,.05)'); g2.addColorStop(1, 'rgba(0,0,0,.35)');
    x.fillStyle = g2; x.fillRect(X, Y, tw, th);
    const gh = xh.createLinearGradient(X, 0, X + tw, 0); gh.addColorStop(0, '#303030'); gh.addColorStop(0.35, '#e0e0e0'); gh.addColorStop(1, '#303030');
    xh.fillStyle = gh; xh.fillRect(X, Y, tw, th);
    const gv = xh.createLinearGradient(0, Y, 0, Y + th); gv.addColorStop(0, 'rgba(0,0,0,.55)'); gv.addColorStop(0.2, 'rgba(0,0,0,0)'); gv.addColorStop(1, 'rgba(255,255,255,.15)');
    xh.fillStyle = gv; xh.fillRect(X, Y, tw, th);
  }
  speckle(x, W, H, R, 6000, 1.6, ['#00000030', '#ffffff30'], 0.25);
  return {c, ch, TW, TH: rh * 4, ns: 4, rough: 0.7};
}
function shade(c, k) { const m = /rgb\((\d+),(\d+),(\d+)\)/.exec(c); return m ? rgb(+m[1] * k, +m[2] * k, +m[3] * k) : c; }
// plechová krytina – stojatá drážka á 0,5 m
function metalroof({seed, base = '#3B4045', TW = 1.0, S = 512}) {
  const [c, x] = mk(S, S), [ch, xh] = mk(S, S), R = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, S, S); xh.fillStyle = 'rgb(120,120,120)'; xh.fillRect(0, 0, S, S);
  for (let i = 0; i < 2; i++) { const X = i * S / 2; x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(X, 0, 3, S); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(X + 3, 0, 4, S); xh.fillStyle = '#ffffff'; xh.fillRect(X - 2, 0, 6, S); }
  speckle(x, S, S, R, 1500, 1.2, ['#ffffff20', '#00000020'], 0.3);
  return {c, ch, TW, TH: TW, ns: 3, rough: 0.42, metal: 0.55};
}
// smrekové rezivo (väzník): letokruhy ako jemné tmavšie pásiky letného dreva, prirodzene zvlnené, rozostup 2–6 mm,
// hrče s tmavým jadrom, okrajom a vychýlením vlákien okolo, živicové pásiky, nerovnomerná farba po dĺžke; 1 px ≈ 1 mm
function spruce({seed, TW = 2.4, TH = 0.3, base = [240, 216, 166], knots = 5, W = 2048}) {
  const H = Math.round(W * TH / TW), [c, x] = mk(W, H), [ch, xh] = mk(W, H), R = rng(seed), mm = W / (TW * 1000);
  const warpA = fbm(W, H, R, [512, 160, 48], [0.6, 0.3, 0.1]), warpB = fbm(W, H, R, [900, 300], [0.7, 0.3]), tone = fbm(W, H, R, [700, 180, 40], [0.55, 0.3, 0.15]), fine = fbm(W, H, R, [6, 2], [0.6, 0.4]);
  const K = []; for (let k = 0; k < knots; k++) K.push({x: (k + 0.2 + R() * 0.6) / knots * W, y: (0.15 + R() * 0.7) * H, r: (5 + R() * 11) * mm, e: 1.4 + R() * 1.2, d: R() < 0.3});      // hrč: stred, polomer, pretiahnutie, tmavý (mŕtvy)
  const spacing = (3.2 + R() * 1.2) * mm, img = x.createImageData(W, H), hi = xh.createImageData(W, H), o = img.data, oh = hi.data;
  for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) {
    const i = y * W + X;
    // fáza letokruhov: po výške dosky + pomalé zvlnenie a zbiehanie (katedrála) + vychýlenie okolo hrčí
    let ph = y / spacing + (warpA[i] - 0.5) * 3.2 + (warpB[i] - 0.5) * 3.5 * Math.sin(X / W * 6.283 + warpB[i] * 3), kn = 0, rim = 0;      // takmer rovné vlákna (hobľované rezivo ako v Pamire)
    for (const k of K) { const dx = (X - k.x) / (k.r * k.e * 2.6), dy = (y - k.y) / (k.r * 2.6), d2 = dx * dx + dy * dy;
      if (d2 < 9) { ph += Math.sign(y - k.y || 1) * 2.2 * Math.exp(-d2 * 1.2) * (k.r / spacing) * 0.5; const dk = Math.sqrt(((X - k.x) / k.e) ** 2 + (y - k.y) ** 2) / k.r; if (dk < 1) kn = Math.max(kn, 1 - dk * dk * 0.6); else if (dk < 1.25) rim = Math.max(rim, 1 - (dk - 1) / 0.25); } }
    const f = ph - Math.floor(ph), late = (f > 0.8 ? Math.pow((f - 0.8) / 0.2, 1.4) : f < 0.05 ? 1 - f / 0.05 : 0) * 0.45;      // jemný kontrast letného dreva        // ostrá hranica letné → jarné drevo
    const t = 0.94 + tone[i] * 0.1 + (fine[i] - 0.5) * 0.03;
    let r = base[0] * t - late * 46, g = base[1] * t - late * 62, b = base[2] * t - late * 70;
    if (kn > 0) { const dark = K.find(k => Math.abs(X - k.x) < k.r * k.e * 1.3 && Math.abs(y - k.y) < k.r * 1.3); const kd = dark && dark.d ? 0.78 : 0.9, rings = 0.5 + 0.5 * Math.sin(kn * 22), w = kn * 0.55;      // hrče jemné, svetlohnedé
      r = r * (1 - w) + (205 * kd + rings * 18) * w; g = g * (1 - w) + (150 * kd + rings * 12) * w; b = b * (1 - w) + (88 * kd + rings * 6) * w; }
    if (rim > 0) { r -= 22 * rim; g -= 20 * rim; b -= 15 * rim; }
    o[i * 4] = clamp(r); o[i * 4 + 1] = clamp(g); o[i * 4 + 2] = clamp(b); o[i * 4 + 3] = 255;
    const hv = 150 - late * 20 - rim * 40 + (fine[i] - 0.5) * 12 + kn * 6; oh[i * 4] = oh[i * 4 + 1] = oh[i * 4 + 2] = clamp(hv); oh[i * 4 + 3] = 255;
  }
  x.putImageData(img, 0, 0); xh.putImageData(hi, 0, 0);
  for (let k = 0; k < 3; k++) { const yy = R() * H, len = (80 + R() * 260) * mm, x0 = R() * W; x.fillStyle = 'rgba(190,120,40,.16)'; x.fillRect(x0, yy, len, 1.2 + R() * 1.5); }      // živicové pásiky
  for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(255,248,230,${0.03 + R() * 0.04})`; x.fillRect(R() * W, 0, 1 + R() * 2, H); }       // stopy po hobľovaní (sotva viditeľné)
  return {c, ch, TW, TH, ns: 0.6, rough: 0.62};
}
// ---------------------------------------------------------- vzhľady
// styčníková platňa: pozinkovaný plech (svetlé kryštály zinku, jemné škrabance), rady vylisovaných tŕňov – štrbina so zahroteným koncom,
// v štrbine tieň a drevo pod ňou, okraj otvoru vyhnutý (svetlá hrana); dlaždica 100 × 100 mm, rozostup ako na platni (≈ 12,5 × 25 mm)
function nailplate({seed, S = 1024}) {
  const [c, x] = mk(S, S), [ch, xh] = mk(S, S), R = rng(seed), mm = S / 100;
  const n = fbm(S, S, R, [180, 60, 14], [0.5, 0.35, 0.15]), img = x.createImageData(S, S), o = img.data;
  for (let i = 0; i < S * S; i++) { const v = 186 + (n[i] - 0.5) * 34; o[i * 4] = clamp(v - 3); o[i * 4 + 1] = clamp(v + 1); o[i * 4 + 2] = clamp(v + 6); o[i * 4 + 3] = 255; }
  x.putImageData(img, 0, 0); xh.fillStyle = 'rgb(200,200,200)'; xh.fillRect(0, 0, S, S);
  for (let i = 0; i < 420; i++) {       // kryštály zinku (spangle) – mnohouholníky s inou odrazivosťou
    const px = R() * S, py = R() * S, r = (3 + R() * 11) * mm, k = 5 + (R() * 4 | 0), l = 165 + R() * 70 | 0;
    x.fillStyle = `rgba(${l - 4},${l},${l + 6},${0.10 + R() * 0.16})`; x.beginPath();
    for (let j = 0; j < k; j++) { const a = j / k * 6.283 + R() * 0.7, rr = r * (0.55 + R() * 0.55); x.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); }
    x.fill();
  }
  for (let i = 0; i < 70; i++) { const px = R() * S, py = R() * S, l = (4 + R() * 18) * mm, a = R() * 6.283; x.strokeStyle = `rgba(255,255,255,${0.06 + R() * 0.08})`; x.lineWidth = 0.6; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  const dx = 12.5 * mm, dy = 25 / 2 * mm, L = 9 * mm, Wd = 2.2 * mm;
  const slot = (ctx, X, Y, dir, inset) => { ctx.beginPath(); const a = X - dir * L / 2, b = X + dir * L / 2; ctx.moveTo(a, Y - Wd / 2 + inset); ctx.lineTo(b - dir * Wd, Y - Wd / 2 + inset); ctx.lineTo(b - dir * inset, Y); ctx.lineTo(b - dir * Wd, Y + Wd / 2 - inset); ctx.lineTo(a, Y + Wd / 2 - inset); ctx.closePath(); };
  for (let r = -1; r <= Math.ceil(S / dy); r++) for (let k = -1; k <= Math.ceil(S / dx); k++) {
    const X = k * dx + (r % 2 ? dx / 2 : 0) + dx / 4, Y = r * dy + dy / 2, dir = r % 2 ? 1 : -1;
    x.fillStyle = 'rgba(255,255,255,.55)'; slot(x, X, Y - 0.7, dir, -0.8); x.fill();                 // vyhnutý okraj (svetlo zhora)
    x.fillStyle = 'rgb(118,92,58)'; slot(x, X, Y, dir, 0); x.fill();                                   // drevo v štrbine
    const g = x.createLinearGradient(0, Y - Wd / 2, 0, Y + Wd / 2); g.addColorStop(0, 'rgba(20,16,12,.85)'); g.addColorStop(0.6, 'rgba(20,16,12,.35)'); g.addColorStop(1, 'rgba(20,16,12,.1)');
    x.fillStyle = g; slot(x, X, Y, dir, 0); x.fill();                                                   // tieň v štrbine
    xh.fillStyle = '#f2f2f2'; slot(xh, X, Y - 0.5, dir, -1.1); xh.fill(); xh.fillStyle = '#2a2a2a'; slot(xh, X, Y, dir, 0); xh.fill();
  }
  return {c, ch, TW: 0.1, TH: 0.1, ns: 2.6, rough: 0.34, metal: 0.7};
}
export const LOOKS = {
  truss: {gen: () => spruce({seed: 63, W: 4096, TW: 2.0, TH: 0.25}), name: 'smrek – väzník'},
  nailplate: {gen: () => nailplate({seed: 77}), name: 'styčníková platňa'},
  porotherm: {gen: () => ceramic({base: '#C66B43', bed: 1.5, pitch: 9, gw: 0.45, seed: 11, amt: 0.14}), name: 'Porotherm – pálená keramika'},
  heluz: {gen: () => ceramic({base: '#D0835A', bed: 1.5, pitch: 12, gw: 0.5, seed: 23, amt: 0.12}), name: 'HELUZ – pálená keramika'},
  brick: {gen: () => ceramic({base: '#C66B43', bed: 1.5, pitch: 9, gw: 0.45, seed: 7, amt: 0.14}), name: 'keramické murivo'},
  ytong: {gen: () => masonry({tile: [1.2, 1.0], bl: 0.6, bh: 0.25, base: '#E6E4DD', joint: '#ADA99E', jw: 7, grooves: 0, pores: 16000, seed: 31, amt: 0.04}), name: 'Ytong – pórobetón'},
  porfix: {gen: () => masonry({tile: [1.2, 1.0], bl: 0.6, bh: 0.25, base: '#D9D8CF', joint: '#A3A197', jw: 7, grooves: 0, pores: 16000, seed: 37, amt: 0.04}), name: 'PORFIX – pórobetón'},
  concrete: {gen: () => concrete({seed: 41, base: '#A9A8A3', tile: [2.5, 1.25], panels: true}), name: 'pohľadový betón (debnenie)'},
  dt: {gen: () => masonry({tile: [1.0, 1.0], bl: 0.5, bh: 0.25, base: '#9EA1A3', joint: '#6F7376', jw: 7, grooves: 0, pores: 9000, seed: 101, amt: 0.10}), name: 'debniace tvárnice (DT)'},
  slab: {gen: () => concrete({seed: 43, base: '#AEADA8', tile: [3, 3], panels: false}), name: 'betónová doska'},
  wood: {gen: () => timber({seed: 51, base: '#CDA674', tile: [2.0, 1.0], board: 0.2}), name: 'drevo (CLT / masív)'},
  clt: {gen: () => clt({seed: 141}), name: 'CLT – krížom lepené drevo'},
  glulam: {gen: () => timber({seed: 143, base: '#E2C392', tile: [2.4, 0.4], board: 0.04, knots: 1}), name: 'lepené lamelové drevo (GL)'},
  kvh: {gen: () => timber({seed: 57, base: '#D9B27A', tile: [2.0, 0.5], board: 1, knots: 2}), name: 'KVH – hranolové drevo'},
  door: {gen: () => timber({seed: 53, base: '#B98B5A', tile: [1.0, 2.1], board: 1.0, knots: 0}), name: 'krídlo dverí'},
  eps: {gen: () => eps({seed: 61}), name: 'tepelná izolácia EPS'},
  lintel: {gen: () => lintelTex({seed: 71}), name: 'keramický preklad'},
  plaster: {gen: () => plaster({seed: 81, base: '#EEEAE1'}), name: 'fasádna omietka'},
  plasterIn: {gen: () => plaster({seed: 83, base: '#F4F2EE', TW: 1.6}), name: 'vnútorná omietka'},
  tile: {gen: () => rooftile({seed: 91, base: '#A4472E'}), name: 'pálená škridla'},
  tileGray: {gen: () => rooftile({seed: 93, base: '#5B5E62'}), name: 'betónová škridla'},
  metal: {gen: () => metalroof({seed: 95}), name: 'plechová krytina'},
  xps: {gen: () => eps({seed: 63, base: '#F0C6CF', dot: 'rgba(150,80,95,.22)'}), name: 'XPS'},
  mw: {gen: () => mwool({seed: 65}), name: 'minerálna vlna'},
  gravel: {gen: () => concrete({seed: 67, base: '#A39985', tile: [1, 1], panels: false}), name: 'štrk'},
  board: {gen: () => plaster({seed: 85, base: '#E4E0D8', TW: 1.2}), name: 'doskový podhľad'},
  floorTile: {gen: () => masonry({tile: [1.2, 1.2], bl: 0.6, bh: 0.6, base: '#BDB4A7', joint: '#9E968A', jw: 2, grooves: 0, seed: 97, amt: 0.05}), name: 'dlažba'},
  parquet: {gen: () => timber({seed: 59, base: '#C8A276', tile: [1.6, 0.8], board: 0.1, knots: 0}), name: 'parkety'},
  soil: {gen: () => concrete({seed: 103, base: '#8C7D68', tile: [4, 4], panels: false}), name: 'zemina'},
  grass: {gen: () => concrete({seed: 107, base: '#7C8C5C', tile: [4, 4], panels: false}), name: 'tráva'},
  hydro: {color: '#2E3338', rough: 0.7},
  folia: {color: '#6E95BC', rough: 0.5},
  geo: {color: '#E4E6E8', rough: 1},
  steel: {color: '#8A9299', rough: 0.35, metal: 0.8},
  roof: {color: '#3E6FB0', rough: 0.8, name: 'strešná rovina'},
  pvc: {color: '#F4F5F6', rough: 0.35},
  pvcDark: {color: '#383D42', rough: 0.45},
  glass: {color: '#BFD9EA', rough: 0.05, glass: true},
};
