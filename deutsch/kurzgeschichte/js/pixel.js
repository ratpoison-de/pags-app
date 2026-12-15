/* Kurz & Knapp – Pixelgrafik (320 × 150 Bildpunkte, alles prozedural gezeichnet; Grundlage aus dem Kloster-Adventure) */
'use strict';
const W = 320, H = 150;

const PAL = {
  ink: '#14110f', ink2: '#2a2420', white: '#f1ece0', cream: '#e7dcc0',
  st1: '#4f483e', st2: '#6b6254', st3: '#8a8070', st4: '#a99f8c', st5: '#c9bfa8',
  wd1: '#3a2414', wd2: '#4a2c18', wd3: '#6b4226', wd4: '#8b5a33', wd5: '#a87445',
  rf1: '#5a2a20', rf2: '#7a3b2e', rf3: '#9a5040',
  gr1: '#1f3320', gr2: '#2b4a2a', gr3: '#3e6b3a', gr4: '#5e8c4a', gr5: '#86b35c',
  gold: '#e0b04a', gold2: '#b8862e', red: '#a4472a', red2: '#d0603a', blue: '#3a5a8a', blue2: '#5a86c0', blue3: '#9cc3e6',
  sk: '#e8b48c', sk2: '#c98e66', sk3: '#8a5a3c', fire: '#ff9a2e', fire2: '#ffd85a', vio: '#6a4a8a',
  water: '#3d6f9a', water2: '#5b93c0'
};

const SKY = {
  dawn: ['#1b1f3a', '#2c2f58', '#4a3f6b', '#8a5a6b', '#d0805a', '#f2a65a'],
  day: ['#4f86c6', '#5f95d0', '#72a5da', '#88b6e2', '#a3c8ea', '#c2dcf0'],
  eve: ['#2a2350', '#4a2f60', '#7a3f5e', '#b8584e', '#e07a3e', '#f4b04a'],
  night: ['#06081a', '#0a0e24', '#10162e', '#151d38', '#1b2442', '#222c4c']
};

function painter(g) {
  const p = {};
  p.r = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  p.px = (x, y, c) => p.r(x, y, 1, 1, c);
  p.dith = (x, y, w, h, a, b) => { p.r(x, y, w, h, a); g.fillStyle = b; for (let j = 0; j < h; j++) for (let i = (j % 2); i < w; i += 2) g.fillRect(x + i, y + j, 1, 1); };
  p.sparse = (x, y, w, h, c, step = 4, seed = 1) => { g.fillStyle = c; let s = seed; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { s = (s * 9301 + 49297) % 233280; if (s / 233280 < 1 / step / step * 2) g.fillRect(x + i, y + j, 1, 1); } };
  p.bands = (x, y, w, h, cols) => { const n = cols.length; for (let k = 0; k < n; k++) { const y0 = y + Math.round(h * k / n), y1 = y + Math.round(h * (k + 1) / n); p.r(x, y0, w, y1 - y0, cols[k]); if (k > 0) { g.fillStyle = cols[k]; for (let i = (k % 2); i < w; i += 2) g.fillRect(x + i, y0 - 1, 1, 1); } } };
  p.bricks = (x, y, w, h, base, mortar, bw = 10, bh = 5, hi) => {
    p.r(x, y, w, h, base);
    g.fillStyle = mortar;
    for (let j = 0; j < h; j += bh) { g.fillRect(x, y + j, w, 1); const off = (j / bh) % 2 ? bw / 2 : 0; for (let i = off; i < w; i += bw) g.fillRect(x + i, y + j, 1, Math.min(bh, h - j)); }
    if (hi) { g.fillStyle = hi; for (let j = 0; j < h; j += bh) { const off = (j / bh) % 2 ? bw / 2 : 0; for (let i = off + 1; i < w - 2; i += bw) g.fillRect(x + i, y + j + 1, 2, 1); } }
  };
  p.poly = (pts, c) => {
    g.fillStyle = c;
    let minY = Infinity, maxY = -Infinity;
    pts.forEach(q => { minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]); });
    for (let y = Math.floor(minY); y <= Math.ceil(maxY); y++) {
      const xs = [];
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        if ((a[1] <= y + .5 && b[1] > y + .5) || (b[1] <= y + .5 && a[1] > y + .5)) xs.push(a[0] + (y + .5 - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
      }
      xs.sort((m, n) => m - n);
      for (let i = 0; i + 1 < xs.length; i += 2) g.fillRect(Math.round(xs[i]), y, Math.round(xs[i + 1]) - Math.round(xs[i]), 1);
    }
  };
  p.circ = (cx, cy, r, c) => { g.fillStyle = c; for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); g.fillRect(cx - w, cy + y, w * 2 + 1, 1); } };
  p.ell = (cx, cy, rx, ry, c) => { g.fillStyle = c; for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(1 - (y * y) / (ry * ry))); g.fillRect(cx - w, cy + y, w * 2 + 1, 1); } };
  p.arch = (x, y, w, h, c) => { const r = w / 2; p.r(x, y + r, w, h - r, c); g.fillStyle = c; for (let j = 0; j < r; j++) { const dy = r - j - .5; const hw = Math.sqrt(Math.max(0, r * r - dy * dy)); g.fillRect(Math.round(x + r - hw), y + j, Math.round(hw * 2), 1); } };
  p.archFrame = (x, y, w, h, c, t = 2) => { p.arch(x - t, y - t, w + 2 * t, h + t, c); };
  p.line = (x0, y0, x1, y1, c) => { g.fillStyle = c; const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1); };
  p.sky = (t, h = 80) => { p.bands(0, 0, W, h, SKY[t] || SKY.day); if (t === 'night' || t === 'dawn') { let s = 7; for (let i = 0; i < (t === 'night' ? 60 : 18); i++) { s = (s * 9301 + 49297) % 233280; const x = s % W; s = (s * 9301 + 49297) % 233280; const y = s % (h * .6); p.px(x, y, i % 5 ? '#c8cde8' : '#ffffff'); } } if (t === 'night') p.circ(268, 18, 7, '#eef0d8'); };
  p.cloud = (x, y, c = '#e8f0f8') => { p.ell(x, y, 14, 4, c); p.ell(x + 10, y - 3, 9, 4, c); p.ell(x - 9, y - 1, 7, 3, c); };
  p.hills = (y, c1, c2) => { p.poly([[0, y + 8], [40, y - 6], [90, y + 4], [150, y - 10], [210, y + 2], [260, y - 8], [320, y + 4], [320, y + 30], [0, y + 30]], c1); p.poly([[0, y + 16], [60, y + 6], [120, y + 14], [190, y + 4], [250, y + 14], [320, y + 8], [320, y + 40], [0, y + 40]], c2); };
  p.window = (x, y, w, h, glass = PAL.blue, frame = PAL.st2, lead = PAL.ink2) => { p.archFrame(x, y, w, h, frame, 2); p.arch(x, y, w, h, glass); g.fillStyle = lead; g.fillRect(x + Math.floor(w / 2), y + 2, 1, h - 2); for (let j = y + w / 2 + 4; j < y + h; j += 6) g.fillRect(x, j, w, 1); p.px(x + 2, y + w / 2 + 1, '#ffffff55'); };
  p.stainedWindow = (x, y, w, h) => { p.archFrame(x, y, w, h, PAL.st2, 2); p.arch(x, y, w, h, PAL.blue); const cols = [PAL.gold, PAL.red2, PAL.blue2, PAL.gr4, PAL.vio]; let k = 0; for (let j = y + 3; j < y + h - 2; j += 4) for (let i = x + 1; i < x + w - 1; i += 4) { if (j < y + w / 2 && Math.hypot(i + 1.5 - (x + w / 2), j - (y + w / 2)) > w / 2 - 2) continue; p.r(i, j, 3, 3, cols[(k++ * 7 + j) % 5]); } };
  p.cross = (x, y, s, c) => { p.r(x - 1, y, 3, s, c); p.r(x - Math.round(s / 3), y + Math.round(s / 4), Math.round(s / 3) * 2 + 1, 2, c); };
  p.door = (x, y, w, h, c1 = PAL.wd3, c2 = PAL.wd2, open = false) => { p.archFrame(x, y, w, h, PAL.st2, 2); if (open) { p.arch(x, y, w, h, PAL.ink); return; } p.arch(x, y, w, h, c1); g.fillStyle = c2; for (let i = x + 3; i < x + w; i += 4) g.fillRect(i, y + 2, 1, h - 2); p.r(x, y + h * .3, w, 1, PAL.ink2); p.r(x, y + h * .75, w, 1, PAL.ink2); p.r(x + w - 4, y + h * .55, 2, 2, PAL.gold); };
  p.candle = (x, y, lit = true) => { p.r(x, y, 2, 6, PAL.white); if (lit) { p.px(x, y - 2, PAL.fire2); p.px(x + 1, y - 1, PAL.fire); p.px(x, y - 1, PAL.fire); } };
  p.tiles = (y, a, b, s = 8) => { const h = s / 2; p.r(0, y, W, H - y, a); for (let j = y, r = 0; j < H; j += h, r++) for (let i = 0, c = 0; i < W; i += h, c++) if ((r + c) % 2) p.r(i, j, h, h, b); p.r(0, y, W, 1, shade(a)); };
  p.cobbles = (y, a, b, c) => { p.r(0, y, W, H - y, a); let s = 3; for (let j = y; j < H; j += 3) for (let i = (j % 6 ? 0 : 3); i < W; i += 6) { s = (s * 9301 + 49297) % 233280; p.r(i, j, 4, 2, s % 3 ? b : c); } };
  p.planks = (x, y, w, h, a, b) => { p.r(x, y, w, h, a); for (let j = y; j < y + h; j += 4) p.r(x, j, w, 1, b); };
  p.book = (x, y, c, h = 8) => { p.r(x, y, 3, h, c); p.px(x + 1, y + 2, PAL.gold); };
  p.shelf = (x, y, w, rows = 3, gap = 12) => { const cols = [PAL.red, PAL.wd4, PAL.blue, PAL.gr3, PAL.rf2, PAL.gold2, PAL.vio]; for (let r = 0; r < rows; r++) { const yy = y + r * gap; p.r(x, yy + gap - 2, w, 2, PAL.wd2); let k = r * 3; for (let i = x + 1; i < x + w - 3; i += 4) p.book(i, yy + gap - 2 - (8 + (k % 3)), cols[k++ % cols.length], 8 + (k % 3)); } p.r(x - 2, y, 2, rows * gap, PAL.wd2); p.r(x + w, y, 2, rows * gap, PAL.wd2); };
  p.tree = (x, y, s = 1, c1 = PAL.gr2, c2 = PAL.gr3, c3 = PAL.gr4) => { p.r(x - 2 * s, y - 20 * s, 4 * s, 20 * s, PAL.wd2); p.circ(x, y - 30 * s, 14 * s, c1); p.circ(x - 8 * s, y - 24 * s, 9 * s, c1); p.circ(x + 8 * s, y - 25 * s, 10 * s, c1); p.circ(x - 3 * s, y - 33 * s, 9 * s, c2); p.circ(x + 5 * s, y - 29 * s, 7 * s, c2); p.circ(x - 5 * s, y - 37 * s, 4 * s, c3); };
  p.bush = (x, y, c = PAL.gr3, d = PAL.gr2) => { p.ell(x, y, 8, 5, d); p.ell(x - 2, y - 2, 6, 4, c); };
  return p;
}

/* ---------- Figuren ---------- */
// o: {kind:'robe'|'modern'|'suit', robe, robe2, trim, skin, hair, style, beard, shirt, pants, scap, hood, cord}
function drawPerson(g, x, y, o, frame = 0, dir = 1, talking = false) {
  const p = painter(g);
  x = Math.round(x); y = Math.round(y);
  const skin = o.skin || PAL.sk, sk2 = o.skin2 || PAL.sk2;
  const step = frame % 4 === 1 ? 1 : frame % 4 === 3 ? -1 : 0;
  // Schatten
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - 7, y - 1, 14, 2);
  if (o.kind === 'modern' || o.kind === 'suit') {
    const pants = o.pants || '#34466a', shirt = o.shirt || PAL.gr3;
    p.r(x - 5 + step, y - 14, 4, 12, pants); p.r(x + 1 - step, y - 14, 4, 12, pants);
    p.r(x - 5 + step, y - 2, 4, 2, PAL.ink); p.r(x + 1 - step, y - 2, 4, 2, o.shoes || PAL.ink);
    p.r(x - 6, y - 27, 12, 14, shirt); p.r(x - 6, y - 27, 2, 14, o.shirt2 || shade(shirt));
    if (o.kind === 'suit') { p.r(x - 1, y - 27, 2, 8, PAL.white); p.r(x - 1, y - 25, 1, 6, PAL.red); }
    if (o.hoodie) { p.r(x - 4, y - 27, 8, 2, shade(shirt)); p.r(x - 2, y - 21, 4, 3, shade(shirt)); }
    p.r(x - 8, y - 26 + (talking ? -1 : 0), 3, 11, shirt); p.r(x + 5, y - 26, 3, 11, shirt);
    p.r(x - 8, y - 15, 3, 2, skin); p.r(x + 5, y - 15, 3, 2, skin);
  } else {
    const robe = o.robe || '#25211e', robe2 = o.robe2 || shade(robe);
    p.r(x - 5 + step, y - 2, 4, 2, PAL.ink); p.r(x + 1 - step, y - 2, 4, 2, PAL.ink);
    p.poly([[x - 6, y - 27], [x + 6, y - 27], [x + 7, y - 2], [x - 7, y - 2]], robe);
    p.poly([[x - 6, y - 27], [x - 3, y - 27], [x - 4, y - 2], [x - 7, y - 2]], robe2);
    if (o.scap) { p.r(x - 3, y - 27, 6, 24, o.scap); }
    if (o.cord) { p.r(x - 6, y - 17, 12, 1, o.cord); p.r(x + 2, y - 16, 1, 8, o.cord); p.px(x + 2, y - 13, PAL.ink2); p.px(x + 2, y - 11, PAL.ink2); p.px(x + 2, y - 9, PAL.ink2); }
    else p.r(x - 6, y - 17, 12, 1, o.trim || PAL.ink);
    p.r(x - 9, y - 26 + (talking ? -1 : 0), 4, 11, robe2); p.r(x + 5, y - 26, 4, 11, robe);
    p.r(x - 8, y - 15, 3, 2, skin); p.r(x + 6, y - 15, 3, 2, skin);
    if (o.hood) p.r(x - 5, y - 28, 10, 3, robe2);
    if (o.kreuz) { p.r(x - 1, y - 25, 2, 6, PAL.gold); p.r(x - 2, y - 23, 4, 1, PAL.gold); }
    if (o.stab) { p.r(x + 10, y - 44, 2, 44, PAL.gold2); p.r(x + 10, y - 46, 6, 2, PAL.gold); p.r(x + 15, y - 45, 2, 5, PAL.gold); p.r(x + 13, y - 41, 3, 2, PAL.gold); }
  }
  // Kopf
  const hx = x - 4, hy = y - 37;
  p.r(hx, hy + 1, 8, 9, skin); p.r(hx + (dir > 0 ? 0 : 7), hy + 2, 1, 7, sk2);
  const hair = o.hair || PAL.wd2;
  switch (o.style) {
    case 'tonsur': p.r(hx, hy + 1, 8, 1, hair); p.r(hx - 1, hy + 2, 1, 4, hair); p.r(hx + 8, hy + 2, 1, 4, hair); p.r(hx + 2, hy, 4, 1, sk2); break;
    case 'glatze': p.r(hx - 1, hy + 4, 1, 3, hair); p.r(hx + 8, hy + 4, 1, 3, hair); break;
    case 'kurz': p.r(hx - 1, hy, 10, 3, hair); p.r(hx - 1, hy + 3, 1, 3, hair); p.r(hx + 8, hy + 3, 1, 3, hair); break;
    case 'lang': p.r(hx - 1, hy, 10, 3, hair); p.r(hx - 2, hy + 2, 2, 11, hair); p.r(hx + 8, hy + 2, 2, 11, hair); break;
    case 'zopf': p.r(hx - 1, hy, 10, 3, hair); p.r(hx - 1, hy + 3, 1, 4, hair); p.r(hx + 8, hy + 3, 1, 4, hair); p.r(hx + (dir > 0 ? -3 : 9), hy + 2, 2, 7, hair); break;
    case 'locken': p.circ(hx + 4, hy + 2, 5, hair); p.r(hx - 2, hy + 3, 2, 6, hair); p.r(hx + 8, hy + 3, 2, 6, hair); p.r(hx + 1, hy + 4, 6, 6, skin); break;
    case 'schleier': p.r(hx - 2, hy - 1, 12, 4, o.veil || PAL.ink); p.r(hx - 2, hy + 3, 2, 12, o.veil || PAL.ink); p.r(hx + 8, hy + 3, 2, 12, o.veil || PAL.ink); p.r(hx, hy + 2, 8, 1, o.coif || PAL.white); p.r(hx, hy + 9, 8, 2, o.coif || PAL.white); break;
    case 'kapuze': p.r(hx - 2, hy - 1, 12, 4, o.robe || PAL.ink); p.r(hx - 2, hy + 3, 2, 9, o.robe || PAL.ink); p.r(hx + 8, hy + 3, 2, 9, o.robe || PAL.ink); break;
    default: p.r(hx - 1, hy, 10, 2, hair);
  }
  if (o.beard) { p.r(hx, hy + 6, 8, 4, o.beard); p.r(hx + 1, hy + 10, 6, 2, o.beard); p.r(hx + 3, hy + 6, 2, 1, skin); }
  // Gesicht
  if (dir === 0) { p.px(hx + 2, hy + 4, PAL.ink); p.px(hx + 5, hy + 4, PAL.ink); }
  else if (dir > 0) { p.px(hx + 5, hy + 4, PAL.ink); p.px(hx + 7, hy + 4, PAL.ink); }
  else { p.px(hx, hy + 4, PAL.ink); p.px(hx + 2, hy + 4, PAL.ink); }
  if (o.glasses) { p.r(hx, hy + 4, 8, 1, PAL.ink2); }
  if (talking) p.r(hx + (dir > 0 ? 5 : dir < 0 ? 1 : 3), hy + 7 + (o.beard ? 0 : 0), 2, 1, PAL.red);
  else if (!o.beard) p.r(hx + (dir > 0 ? 5 : dir < 0 ? 1 : 3), hy + 7, 2, 1, sk2);
}
function shade(hex) { const n = parseInt(hex.slice(1, 7), 16); const r = (n >> 16) * .72 | 0, gg = ((n >> 8) & 255) * .72 | 0, b = (n & 255) * .72 | 0; return '#' + ((1 << 24) | (r << 16) | (gg << 8) | b).toString(16).slice(1); }

// Sitzende Figur hinter einem Tisch (nur Oberkörper)
function drawBust(g, x, y, o) {
  const p = painter(g); const robe = o.robe || '#25211e';
  p.r(x - 6, y - 12, 12, 12, robe); p.r(x - 6, y - 12, 2, 12, shade(robe));
  if (o.scap) p.r(x - 3, y - 12, 6, 12, o.scap);
  const hx = x - 4, hy = y - 22; p.r(hx, hy + 1, 8, 9, o.skin || PAL.sk);
  if (o.style === 'kapuze') { p.r(hx - 2, hy - 1, 12, 4, robe); p.r(hx - 2, hy + 3, 2, 8, robe); p.r(hx + 8, hy + 3, 2, 8, robe); }
  else { p.r(hx, hy + 1, 8, 1, o.hair || PAL.wd2); p.r(hx - 1, hy + 2, 1, 4, o.hair || PAL.wd2); p.r(hx + 8, hy + 2, 1, 4, o.hair || PAL.wd2); }
  if (o.beard) p.r(hx, hy + 7, 8, 3, o.beard);
  p.px(hx + 2, hy + 5, PAL.ink); p.px(hx + 5, hy + 5, PAL.ink);
}

function drawCat(g, x, y, sleeping) {
  const p = painter(g);
  if (sleeping) { p.ell(x, y - 4, 9, 4, '#d07a2a'); p.ell(x + 7, y - 6, 4, 3, '#d07a2a'); p.px(x + 6, y - 10, '#d07a2a'); p.px(x + 9, y - 10, '#d07a2a'); p.r(x + 6, y - 6, 2, 1, PAL.ink); p.r(x - 3, y - 6, 6, 1, '#a85a1a'); p.r(x - 9, y - 3, 4, 2, '#d07a2a'); return; }
  p.r(x - 7, y - 8, 12, 6, '#d07a2a'); p.r(x + 3, y - 13, 6, 6, '#d07a2a'); p.px(x + 3, y - 14, '#d07a2a'); p.px(x + 8, y - 14, '#d07a2a');
  p.px(x + 5, y - 11, PAL.gr5); p.px(x + 7, y - 11, PAL.gr5); p.r(x - 6, y - 2, 2, 2, '#d07a2a'); p.r(x + 2, y - 2, 2, 2, '#d07a2a'); p.r(x - 10, y - 12, 2, 6, '#d07a2a');
}

/* ---------- Inventar-Symbole (16 × 16) ---------- */
const ICONS = {
  plan: p => { p.r(2, 3, 12, 10, PAL.cream); p.r(3, 4, 4, 3, PAL.st3); p.r(8, 4, 5, 6, PAL.st4); p.r(3, 8, 4, 4, PAL.gr4); p.r(2, 3, 12, 1, PAL.gold2); },
  kutte: p => { p.poly([[5, 2], [11, 2], [14, 15], [2, 15]], '#2a2624'); p.r(4, 8, 8, 1, PAL.ink); p.r(6, 1, 4, 2, '#3a3633'); },
  krug: p => { p.r(4, 4, 8, 10, PAL.st5); p.r(5, 2, 6, 2, PAL.st4); p.r(12, 6, 2, 5, PAL.st4); p.r(4, 13, 8, 1, PAL.st3); },
  wasserkrug: p => { p.r(4, 4, 8, 10, PAL.st5); p.r(5, 2, 6, 2, PAL.water2); p.r(12, 6, 2, 5, PAL.st4); p.r(5, 5, 6, 1, PAL.water2); p.px(7, 0, PAL.blue3); },
  gallaepfel: p => { p.circ(5, 9, 3, '#b08a4a'); p.circ(10, 7, 3, '#c49a52'); p.circ(9, 12, 2, '#9a7438'); p.px(10, 5, PAL.ink2); },
  nagel: p => { p.r(7, 3, 2, 10, '#8a4a2a'); p.r(5, 2, 6, 2, '#6a3a22'); p.px(7, 13, '#5a3020'); p.px(8, 7, '#c06a3a'); },
  tinte: p => { p.r(4, 6, 8, 8, '#1a1a2a'); p.r(5, 4, 6, 2, PAL.st3); p.r(5, 7, 2, 5, '#3a3a5a'); },
  kamille: p => { p.r(7, 7, 1, 8, PAL.gr3); for (const [x, y] of [[4, 4], [10, 5], [7, 2]]) { p.circ(x, y, 2, PAL.white); p.px(x, y, PAL.gold); } },
  tee: p => { p.r(3, 6, 9, 7, PAL.white); p.r(12, 8, 2, 3, PAL.white); p.r(4, 7, 7, 2, PAL.gold); p.px(6, 3, '#ffffffaa'); p.px(8, 2, '#ffffffaa'); p.r(2, 13, 12, 1, PAL.st4); },
  zeichen: p => { p.r(2, 2, 12, 12, PAL.wd4); p.r(3, 3, 10, 10, PAL.cream); p.r(5, 5, 2, 4, PAL.sk2); p.r(9, 6, 3, 3, PAL.sk2); p.r(4, 11, 8, 1, PAL.ink2); },
  kescher: p => { p.line(2, 14, 9, 7, PAL.wd3); p.circ(11, 5, 4, PAL.st4); p.circ(11, 5, 3, '#00000000'); p.dith(9, 3, 5, 5, PAL.st5, PAL.st3); },
  fisch: p => { p.ell(7, 8, 5, 3, '#8aa0b0'); p.poly([[11, 8], [15, 5], [15, 11]], '#6a8090'); p.px(4, 7, PAL.ink); p.r(5, 9, 4, 1, '#c0d0d8'); },
  brot: p => { p.ell(8, 9, 6, 4, PAL.wd5); p.r(5, 7, 1, 3, PAL.wd3); p.r(8, 6, 1, 3, PAL.wd3); p.r(11, 7, 1, 3, PAL.wd3); },
  seite: p => { p.r(3, 1, 10, 14, PAL.cream); p.r(4, 3, 3, 3, PAL.red); for (let y = 4; y < 14; y += 2) p.r(8 - (y < 7 ? 0 : 4), y, y < 7 ? 4 : 8, 1, PAL.ink2); p.r(3, 1, 10, 1, PAL.gold2); },
  lupe: p => { p.circ(6, 6, 4, PAL.gold2); p.circ(6, 6, 3, PAL.blue3); p.line(9, 9, 14, 14, PAL.wd2); },
  feder: p => { p.poly([[13, 1], [15, 3], [4, 13], [3, 12]], PAL.white); p.line(2, 14, 5, 11, PAL.ink); },
  ausweis: p => { p.r(2, 3, 12, 10, PAL.white); p.r(2, 3, 12, 3, '#d8452f'); p.r(4, 7, 3, 4, PAL.sk2); p.r(8, 8, 5, 1, PAL.ink2); p.r(8, 10, 4, 1, PAL.ink2); p.r(7, 1, 2, 3, PAL.st3); },
  hausplan: p => { p.r(2, 2, 12, 12, PAL.cream); for (let y = 4; y < 14; y += 3) p.r(3, y, 10, 1, PAL.st3); p.r(3, 2, 1, 12, PAL.st3); p.r(12, 2, 1, 12, PAL.st3); p.r(5, 8, 3, 2, '#d8452f'); },
  muenze: p => { p.circ(8, 8, 5, PAL.gold2); p.circ(8, 8, 4, PAL.gold); p.r(7, 5, 2, 6, PAL.gold2); p.px(6, 6, '#fff8c0'); },
  kaffee: p => { p.r(4, 5, 8, 9, PAL.white); p.r(4, 5, 8, 2, '#6b4226'); p.r(5, 9, 6, 3, '#c8452f'); p.px(6, 2, '#ffffffaa'); p.px(8, 1, '#ffffffaa'); p.px(10, 3, '#ffffffaa'); },
  zettel: p => { p.r(3, 3, 10, 10, '#ffe66a'); p.r(3, 3, 10, 2, '#f2cf3a'); p.px(12, 12, '#d8b42a'); },
  stift: p => { p.line(3, 13, 12, 4, '#d8452f'); p.line(4, 13, 13, 4, '#b8352a'); p.px(2, 14, PAL.ink); p.r(12, 2, 2, 2, PAL.st4); },
  notiz: p => { p.r(3, 3, 10, 10, '#ffe66a'); p.r(4, 5, 8, 1, '#d8452f'); p.r(4, 7, 6, 1, '#d8452f'); p.r(4, 9, 7, 1, '#d8452f'); p.r(4, 11, 4, 1, '#d8452f'); },
  fahne: p => { p.r(3, 1, 10, 14, PAL.white); for (let y = 3; y < 14; y += 2) p.r(5, y, y % 4 ? 6 : 7, 1, PAL.st3); p.r(3, 1, 10, 1, PAL.st4); p.px(4, 5, '#d8452f'); p.px(4, 9, '#d8452f'); },
  karte: p => { p.r(2, 4, 12, 8, '#2a4a8a'); p.r(2, 6, 12, 1, PAL.ink); p.r(9, 8, 3, 3, PAL.gold); p.r(3, 9, 4, 1, PAL.blue3); },
  stick: p => { p.r(5, 2, 6, 10, '#3a3a3a'); p.r(6, 12, 4, 3, PAL.st4); p.r(7, 13, 1, 1, PAL.ink); p.r(6, 4, 4, 2, '#7cff7c'); }
};
function drawIcon(cv, id) {
  const g = cv.getContext('2d'); g.clearRect(0, 0, 16, 16); const p = painter(g);
  (ICONS[id] || ICONS.seite)(p);
}
