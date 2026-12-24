/* Deutsch-Adventures – Pixelgrafik (320 × 150 Bildpunkte): Zeichner, Pixelschrift, Figuren, Porträts.
   Alles wird hier im Code gezeichnet, es sind keine fremden Bilder enthalten. */
'use strict';
const W = 320, H = 150;

/* ---------- Farben ---------- */
const TINTE = '#15121a';
const HAUT = { hell: '#f2c6a0', mittel: '#e0a878', oliv: '#c98e62', braun: '#9a6440', dunkel: '#6a422c' };
const _farbe = {};
function rgb(c) { if (_farbe[c]) return _farbe[c]; const n = parseInt(c.slice(1, 7), 16); return (_farbe[c] = [n >> 16, (n >> 8) & 255, n & 255]); }
function hexa(r, g, b) { return '#' + ((1 << 24) | (Math.max(0, Math.min(255, r | 0)) << 16) | (Math.max(0, Math.min(255, g | 0)) << 8) | Math.max(0, Math.min(255, b | 0))).toString(16).slice(1); }
function misch(a, b, t) { const p = rgb(a), q = rgb(b); return hexa(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t); }
const dunkler = (c, f = .28) => misch(c, '#0a0814', f);
const heller = (c, f = .25) => misch(c, '#fff4dc', f);
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function zufall(seed) { let s = seed || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

/* ---------- Pixelschrift 3 × 5 (nur Großbuchstaben) ---------- */
const GLYPHEN = {
  A: '010/101/111/101/101', B: '110/101/110/101/110', C: '011/100/100/100/011', D: '110/101/101/101/110', E: '111/100/110/100/111', F: '111/100/110/100/100',
  G: '011/100/101/101/011', H: '101/101/111/101/101', I: '1/1/1/1/1', J: '001/001/001/101/010', K: '101/101/110/101/101', L: '100/100/100/100/111',
  M: '10001/11011/10101/10001/10001', N: '1001/1101/1011/1001/1001', O: '010/101/101/101/010', P: '110/101/110/100/100', Q: '010/101/101/011/001', R: '110/101/110/101/101',
  S: '011/100/010/001/110', T: '111/010/010/010/010', U: '101/101/101/101/111', V: '101/101/101/101/010', W: '10001/10001/10101/11011/10001', X: '101/101/010/101/101',
  Y: '101/101/010/010/010', Z: '111/001/010/100/111', 'Ä': '101/010/101/111/101', 'Ö': '101/010/101/101/010', 'Ü': '101/000/101/101/111',
  0: '111/101/101/101/111', 1: '01/11/01/01/01', 2: '110/001/010/100/111', 3: '110/001/010/001/110', 4: '101/101/111/001/001', 5: '111/100/110/001/110',
  6: '011/100/111/101/111', 7: '111/001/010/010/010', 8: '111/101/111/101/111', 9: '111/101/111/001/110',
  '.': '0/0/0/0/1', ',': '00/00/00/01/10', '!': '1/1/1/0/1', '?': '110/001/010/000/010', '-': '00/00/11/00/00', '–': '000/000/111/000/000', "'": '1/1/0/0/0', '’': '1/1/0/0/0', ':': '0/1/0/1/0',
  '/': '001/001/010/100/100', '+': '000/010/111/010/000', '&': '010/101/010/101/011', '(': '01/10/10/10/01', ')': '10/01/01/01/10', '§': '011/010/101/010/110', '„': '000/000/000/101/101', '“': '101/101/000/000/000', '=': '000/111/000/111/000',
  '→': '00100/00010/11111/00010/00100', '←': '00100/01000/11111/01000/00100', '*': '101/010/101/000/000', '%': '101/001/010/100/101', ' ': '00/00/00/00/00'
};
const _glyph = {};
for (const k in GLYPHEN) _glyph[k] = GLYPHEN[k].split('/').map(z => [...z].map(Number));

/* ---------- Zeichner ---------- */
class Maler {
  constructor(g) { this.g = g; g.imageSmoothingEnabled = false; }
  r(x, y, w, h, c) { this.g.fillStyle = c; this.g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  px(x, y, c) { this.g.fillStyle = c; this.g.fillRect(Math.round(x), Math.round(y), 1, 1); }
  linie(x0, y0, x1, y1, c, d = 1) { this.g.fillStyle = c; const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) this.g.fillRect(Math.round(x0 + (x1 - x0) * i / n - (d - 1) / 2), Math.round(y0 + (y1 - y0) * i / n - (d - 1) / 2), d, d); }
  kreis(cx, cy, r, c) { this.ell(cx, cy, r, r, c); }
  ell(cx, cy, rx, ry, c) { this.g.fillStyle = c; for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + .3) * (ry + .3))))); this.g.fillRect(Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1); } }
  ring(cx, cy, r, c, d = 1) { this.g.fillStyle = c; const n = Math.ceil(r * 7); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; this.g.fillRect(Math.round(cx + Math.cos(a) * r - (d - 1) / 2), Math.round(cy + Math.sin(a) * r - (d - 1) / 2), d, d); } }
  poly(pts, c) {
    this.g.fillStyle = c; let a = Infinity, b = -Infinity; pts.forEach(q => { a = Math.min(a, q[1]); b = Math.max(b, q[1]); });
    for (let y = Math.floor(a); y <= Math.ceil(b); y++) {
      const xs = [];
      for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; if ((p[1] <= y + .5 && q[1] > y + .5) || (q[1] <= y + .5 && p[1] > y + .5)) xs.push(p[0] + (y + .5 - p[1]) * (q[0] - p[0]) / (q[1] - p[1])); }
      xs.sort((m, n) => m - n);
      for (let i = 0; i + 1 < xs.length; i += 2) this.g.fillRect(Math.round(xs[i]), y, Math.max(1, Math.round(xs[i + 1]) - Math.round(xs[i])), 1);
    }
  }
  /* Verlauf mit geordneter Rasterung – der typische Retro-Himmel */
  verlauf(x, y, w, h, farben, quer) {
    const m = this.g.getTransform(); if (m.a === 1 && m.d === 1) { x += m.e; y += m.f; } // putImageData kennt keine Verschiebung
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (w <= 0 || h <= 0) return;
    const d = this.g.getImageData(x, y, w, h), n = farben.length - 1, f = farben.map(rgb);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const t = (quer ? i / Math.max(1, w - 1) : j / Math.max(1, h - 1)) * n, k = Math.min(n, Math.floor(t)), rest = t - k;
      const c = f[Math.min(n, k + (rest > (BAYER[((y + j) & 3) * 4 + ((x + i) & 3)] + .5) / 16 ? 1 : 0))], o = (j * w + i) * 4;
      d.data[o] = c[0]; d.data[o + 1] = c[1]; d.data[o + 2] = c[2]; d.data[o + 3] = 255;
    }
    this.g.putImageData(d, x, y);
  }
  /* halbtransparentes Raster (für Schatten, Nebel, Spiegelungen) */
  raster(x, y, w, h, c, dichte = 8) { this.g.fillStyle = c; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (BAYER[((y + j) & 3) * 4 + ((x + i) & 3)] < dichte) this.g.fillRect(x + i, y + j, 1, 1); }
  streu(x, y, w, h, c, n, seed = 7) { const z = zufall(seed); this.g.fillStyle = c; for (let i = 0; i < n; i++) this.g.fillRect(Math.floor(x + z() * w), Math.floor(y + z() * h), 1, 1); }
  licht(cx, cy, r, c, a = .1, stufen = 4) { const g = this.g, f = rgb(c); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(${f[0]},${f[1]},${f[2]},${a})`; for (let s = stufen; s > 0; s--) { const q = Math.round(r * s / stufen); for (let y = -q; y <= q; y++) { const w = Math.round(Math.sqrt(q * q - y * y)); g.fillRect(Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1); } } g.restore(); }
  schatten(x, y, w, h, a = .25) { this.r(x, y, w, h, `rgba(6,4,14,${a})`); }
  ziegel(x, y, w, h, c, fuge, bw = 10, bh = 5, hi) {
    this.r(x, y, w, h, c); const g = this.g;
    for (let j = 0, k = 0; j < h; j += bh, k++) { const off = k % 2 ? bw / 2 : 0; g.fillStyle = fuge; g.fillRect(x, y + j, w, 1); for (let i = off; i < w; i += bw) g.fillRect(Math.round(x + i), y + j, 1, Math.min(bh, h - j)); if (hi) { g.fillStyle = hi; for (let i = off + 1; i < w - 2; i += bw) if (((i * 7 + j * 3) | 0) % 5 < 3) g.fillRect(Math.round(x + i), y + j + 1, Math.min(bw - 3, 3), 1); } }
  }
  steine(x, y, w, h, c, seed = 3) { const z = zufall(seed), d = dunkler(c, .35), l = heller(c, .16), m = dunkler(c, .12); this.r(x, y, w, h, d); for (let j = 0; j < h; j += 8) { let i = -Math.floor(z() * 8); while (i < w) { const b = 9 + Math.floor(z() * 10), x0 = Math.max(0, i), x1 = Math.min(w, i + b - 1), hh = Math.min(7, h - j); if (x1 > x0) { this.r(x + x0, y + j, x1 - x0, hh, z() > .5 ? c : m); this.r(x + x0, y + j, x1 - x0, 1, l); } i += b; } } }
  dielen(x, y, w, h, c, bh = 5, seed = 5) { const z = zufall(seed), d = dunkler(c, .3), l = heller(c, .12); this.r(x, y, w, h, c); for (let j = 0; j < h; j += bh) { this.r(x, y + j, w, 1, d); this.r(x, y + j + 1, w, 1, l); let i = Math.floor(z() * 40); while (i < w) { this.r(x + i, y + j, 1, bh, d); i += 30 + Math.floor(z() * 40); } } }
  bretter(x, y, w, h, c, bb = 7) { const d = dunkler(c, .3), l = heller(c, .12); this.r(x, y, w, h, c); for (let i = 0; i < w; i += bb) { this.r(x + i, y, 1, h, d); this.r(x + i + 1, y, 1, h, l); } }
  fliesen(x, y, w, h, a, b, s = 12) { /* perspektivischer Fliesenboden */ const g = this.g; this.r(x, y, w, h, a); g.fillStyle = b; const m = x + w / 2; let yy = 0, zeile = 0, hh = 3; while (yy < h) { const f = .55 + yy / h * .75, br = s * f; for (let i = -Math.ceil(w / br); i < w / br; i++) if ((i + zeile) % 2 === 0) { const x0 = Math.max(x, m + i * br), x1 = Math.min(x + w, m + (i + 1) * br); if (x1 > x0) g.fillRect(Math.round(x0), y + yy, Math.round(x1) - Math.round(x0), Math.min(hh, h - yy)); } yy += hh; zeile++; hh = Math.min(8, hh + 1); } }
  textBreite(t, s = 1) { let b = 0; for (const z of String(t).toUpperCase()) b += ((_glyph[z] || _glyph['?'])[0].length + 1) * s; return b - s; }
  text(x, y, t, c, s = 1, schatten) { if (schatten) this.text(x + s, y + s, t, schatten, s); this.g.fillStyle = c; let cx = Math.round(x); for (const z of String(t).toUpperCase()) { const gl = _glyph[z] || _glyph['?']; gl.forEach((row, j) => row.forEach((v, i) => { if (v) this.g.fillRect(cx + i * s, Math.round(y) + j * s, s, s); })); cx += (gl[0].length + 1) * s; } return cx; }
  textM(cx, y, t, c, s = 1, schatten) { return this.text(cx - this.textBreite(t, s) / 2, y, t, c, s, schatten); }
  schild(cx, y, t, bg, fg, s = 1, rand) { const b = this.textBreite(t, s) + 6 * s, h = 5 * s + 4 * s; const x = Math.round(cx - b / 2); this.r(x - 1, y - 1, b + 2, h + 2, rand || dunkler(bg, .5)); this.r(x, y, b, h, bg); this.r(x, y, b, 1, heller(bg, .2)); this.text(x + 3 * s, y + 2 * s, t, fg, s); return [x, y, b, h]; }
  baum(x, y, s = 1, c = '#2f6b3c') { const d = dunkler(c, .35), l = heller(c, .22); this.r(x - 2 * s, y - 18 * s, 4 * s, 18 * s, '#4a3020'); this.r(x - 2 * s, y - 18 * s, 1, 18 * s, '#6a4a30'); for (const [dx, dy, r, f] of [[0, -28, 12, d], [-9, -22, 9, d], [9, -23, 9, d], [-3, -30, 10, c], [6, -26, 8, c], [-7, -25, 7, c], [-5, -34, 5, l], [3, -31, 4, l]]) this.kreis(x + dx * s, y + dy * s, Math.round(r * s), f); }
  busch(x, y, c = '#3b7a45', s = 1) { this.ell(x, y, Math.round(9 * s), Math.round(5 * s), dunkler(c, .3)); this.ell(x - 2, y - 1, Math.round(7 * s), Math.round(4 * s), c); this.ell(x - 3, y - 3, Math.round(3 * s), Math.round(2 * s), heller(c, .2)); }
  wolke(x, y, c = '#ffffff', s = 1) { const d = misch(c, '#8aa0c0', .35); for (const [dx, dy, a, b, f] of [[0, 2, 15, 4, d], [0, 0, 14, 4, c], [9, -3, 8, 4, c], [-7, -2, 7, 3, c]]) this.ell(x + dx * s, y + dy * s, Math.round(a * s), Math.round(b * s), f); }
  buch(x, y, c, h = 9, w = 3) { this.r(x, y, w, h, c); this.r(x, y, 1, h, heller(c, .25)); this.r(x, y + 2, w, 1, heller(c, .5)); }
  regal(x, y, w, reihen = 3, gap = 14, holz = '#5a3a24', seed = 11) { const z = zufall(seed), f = ['#a8403a', '#3a6a9a', '#3f7a4a', '#c08a3a', '#6a4a8a', '#8a5a34', '#b0603a', '#2f5a6a', '#d0c0a0']; this.r(x - 2, y - 2, w + 4, reihen * gap + 3, dunkler(holz, .35)); this.r(x, y, w, reihen * gap, dunkler(holz, .6)); for (let r = 0; r < reihen; r++) { const by = y + (r + 1) * gap - 2; let i = 1; while (i < w - 4) { const bw = 2 + Math.floor(z() * 3), bh = 7 + Math.floor(z() * (gap - 10)); if (z() > .08) this.buch(x + i, by - bh, f[Math.floor(z() * f.length)], bh, bw); i += bw; } this.r(x, by, w, 2, holz); this.r(x, by, w, 1, heller(holz, .2)); } this.r(x - 2, y - 2, 2, reihen * gap + 3, holz); this.r(x + w, y - 2, 2, reihen * gap + 3, holz); this.r(x - 2, y - 3, w + 4, 2, heller(holz, .1)); }
  tuer(x, y, w, h, c, o = {}) { const d = dunkler(c, .35), l = heller(c, .15), ra = o.rahmen || dunkler(c, .5); this.r(x - 3, y - 3, w + 6, h + 3, ra); this.r(x - 2, y - 2, w + 4, 1, heller(ra, .2)); if (o.offen) { this.r(x, y, w, h, o.innen || '#0c0a14'); this.r(x, y, 4, h, d); this.r(x + 4, y, 1, h, dunkler(c, .6)); return; } this.r(x, y, w, h, c); this.r(x, y, 1, h, l); if (o.glas) { this.r(x + 4, y + 5, w - 8, h * .45, d); this.verlauf(x + 5, y + 6, w - 10, Math.floor(h * .45) - 2, [heller(o.glas, .3), o.glas]); } else { this.r(x + 4, y + 5, w - 8, Math.floor(h * .36), d); this.r(x + 5, y + 6, w - 9, Math.floor(h * .36) - 1, dunkler(c, .12)); } this.r(x + 4, y + Math.floor(h * .56), w - 8, Math.floor(h * .34), d); this.r(x + 5, y + Math.floor(h * .56) + 1, w - 9, Math.floor(h * .34) - 1, dunkler(c, .12)); this.r(x + w - 5, y + Math.floor(h * .5), 2, 3, o.griff || '#e8c060'); }
  fenster(x, y, w, h, o = {}) { const r = o.rahmen || '#e8dcc4', gl = o.glas || ['#6a94b8', '#a8c8dc']; this.r(x - 2, y - 2, w + 4, h + 4, dunkler(r, .25)); this.r(x - 1, y - 1, w + 2, h + 2, r); this.verlauf(x, y, w, h, gl); const mx = Math.floor(w / 2), my = Math.floor(h * (o.t || .4)); this.r(x + mx, y, 1, h, r); this.r(x, y + my, w, 1, r); if (o.bank !== false) { this.r(x - 3, y + h + 2, w + 6, 2, heller(r, .3)); this.r(x - 3, y + h + 4, w + 6, 1, dunkler(r, .4)); } }
}

/* Ein kleines Symbol (16 × 16) vergrößert zeichnen */
function gross(p, f, s = 3) { p.g.save(); p.g.scale(s, s); f(p); p.g.restore(); }

/* ================= FIGUREN =================
   Aussehen o: haut, haar, frisur, oben (Farbe), art, hose, schuhe, rock, hut, hutfarbe, bart, bartfarbe, brille, schal, s (Größe), breit
   Zustand st: dir (-1 links, 0 vorn, 1 rechts), phase (0–1 beim Gehen, sonst null), rede, blink, geste */
function figur(g, x, y, o, st = {}) {
  const c = figur.cv || (figur.cv = Object.assign(document.createElement('canvas'), { width: 64, height: 72 }));
  const k = c.getContext('2d'); k.clearRect(0, 0, 64, 72);
  const p = figur.p || (figur.p = new Maler(k)), dir = st.dir == null ? 1 : st.dir, s = (o.s || 1) * (st.s || 1);
  if (!st.ohneSchatten) { g.fillStyle = 'rgba(6,4,14,.28)'; const sw = Math.round((10 + (o.breit || 0)) * s); g.fillRect(Math.round(x) - sw, Math.round(y) - 1, sw * 2, 1); g.fillRect(Math.round(x) - sw + 2, Math.round(y) - 2, sw * 2 - 4, 3); }
  (dir === 0 ? figurVorn : figurSeite)(p, 32, 70, o, st);
  g.save(); g.imageSmoothingEnabled = false; g.translate(Math.round(x), Math.round(y)); g.scale(dir < 0 ? -s : s, s); g.drawImage(c, -32, -70); g.restore();
}
function _farben(o) {
  const haut = o.haut || HAUT.hell, oben = o.oben || '#3f7a5a', hose = o.hose || '#34466a';
  return { haut, haut2: dunkler(haut, .22), haut3: heller(haut, .2), oben, oben2: dunkler(oben, .28), oben3: heller(oben, .18), hose, hose2: dunkler(hose, .3), haar: o.haar || '#4a2c18', haar2: heller(o.haar || '#4a2c18', .2), haar3: dunkler(o.haar || '#4a2c18', .3), schuh: o.schuhe || '#1e1a20' };
}
const LANGE_JACKE = { mantel: 9, kleid: 9, schuerze: 6, schaffner: 7, uniform: 6 };

function figurSeite(p, x, y, o, st) {
  const f = _farben(o), geht = st.phase != null, w = geht ? st.phase * Math.PI * 2 : 0, sn = geht ? Math.sin(w) : 0, cs = geht ? Math.cos(w) : 0;
  const wipp = geht && Math.abs(sn) > .55 ? 1 : 0, b = o.breit || 0, art = o.art || 'pulli'; y += 0; const oy = y + wipp;
  const bein = (fx, lift, c, sch) => { const fy = y - lift, hy = oy - 17; for (let yy = hy; yy < fy - 1; yy++) { const t = (yy - hy) / Math.max(1, fy - 1 - hy); p.r(x - 2 + (fx - x) * t + (geht ? Math.sin(t * Math.PI) * 1.6 : 0), yy, 4 + (b > 2 ? 1 : 0), 1, c); } p.r(fx - 2, fy - 2, 6, 2, sch); p.r(fx - 2, fy - 3, 4, 1, sch); };
  const arm = (hx, hy, c, hc) => { p.linie(x - 0, oy - 28, hx, hy, c, 3); p.r(hx - 1, hy, 3, 3, hc); };
  // hinteres Bein und hinterer Arm
  bein(geht ? x - sn * 6 : x - 2, geht ? Math.max(0, -cs) * 2.5 : 0, art === 'kleid' && !o.hose ? f.haut2 : f.hose2, dunkler(f.schuh, .2));
  arm(geht ? x + sn * 5 : x + 1, oy - 18, f.oben2, f.haut2);
  bein(geht ? x + sn * 6 : x + 1, geht ? Math.max(0, cs) * 2.5 : 0, art === 'kleid' && !o.hose ? f.haut : f.hose, f.schuh);
  // Rumpf
  p.r(x - 4 - (b >> 1), oy - 31, 9 + b, 15, f.oben); p.r(x - 3 - (b >> 1), oy - 32, 7 + b, 1, f.oben); p.r(x - 4 - (b >> 1), oy - 31, 2, 15, f.oben2); p.r(x + 4 + (b >> 1) + (b % 2), oy - 29, 1, 9, f.oben3);
  if (LANGE_JACKE[art]) { const l = LANGE_JACKE[art]; p.poly([[x - 4 - (b >> 1), oy - 17], [x + 5 + (b >> 1), oy - 17], [x + 6 + (b >> 1) + (geht ? 1 : 0), oy - 17 + l], [x - 6 - (b >> 1), oy - 17 + l]], f.oben); p.r(x - 5 - (b >> 1), oy - 17, 2, l, f.oben2); }
  else p.r(x - 4, oy - 17, 9, 2, art === 'hoodie' || art === 'pulli' ? f.oben2 : f.hose2);
  if (art === 'hoodie') { p.r(x - 6, oy - 32, 5, 4, f.oben2); p.r(x + 2, oy - 24, 3, 4, f.oben2); p.px(x + 4, oy - 29, '#e8e8e8'); p.px(x + 4, oy - 28, '#e8e8e8'); }
  if (art === 'hemd' || art === 'anzug' || art === 'weste') { p.r(x + 2, oy - 32, 3, 2, '#f0ece0'); if (art === 'anzug') { p.r(x + 4, oy - 30, 1, 7, '#f0ece0'); p.r(x + 4, oy - 29, 1, 5, o.krawatte || '#a8322a'); } if (art === 'weste') { p.r(x - 3, oy - 31, 7, 14, o.weste || '#5a4030'); p.r(x + 4, oy - 30, 1, 12, f.oben3); } }
  if (art === 'schaffner' || art === 'uniform' || art === 'mantel') { p.r(x + 3, oy - 28, 1, 1, o.knopf || '#e8c060'); p.r(x + 3, oy - 24, 1, 1, o.knopf || '#e8c060'); p.r(x + 3, oy - 20, 1, 1, o.knopf || '#e8c060'); if (art !== 'mantel') p.r(x - 4, oy - 19, 9, 1, dunkler(f.oben, .5)); }
  if (art === 'schuerze') { p.r(x + 1, oy - 27, 4, 16, o.schuerze || '#f0ece0'); p.r(x - 4, oy - 19, 9, 1, o.schuerze || '#f0ece0'); }
  if (art === 'latz') { p.r(x + 0, oy - 28, 5, 12, o.latz || '#3a5a8a'); p.r(x - 1, oy - 32, 2, 5, o.latz || '#3a5a8a'); }
  if (art === 'streifen') for (let i = 0; i < 14; i += 3) p.r(x - 4, oy - 30 + i, 9, 1, '#f0ece0');
  if (o.schal) { p.r(x - 4, oy - 33, 8, 3, o.schal); p.r(x - 5, oy - 31, 3, 8, dunkler(o.schal, .15)); }
  // vorderer Arm
  if (st.rede || st.geste) { p.linie(x, oy - 28, x + 4, oy - 22, f.oben3, 3); p.linie(x + 4, oy - 22, x + 8, oy - (st.rede ? 27 : 24), f.oben3, 3); p.r(x + 8, oy - (st.rede ? 30 : 26), 3, 3, f.haut); }
  else { arm(geht ? x - sn * 5 : x, oy - 18, f.oben3, f.haut); p.linie(x - 1, oy - 27, geht ? x - sn * 5 - 1 : x - 1, oy - 19, f.oben, 1); }
  kopfSeite(p, x + 1, oy, o, f, st);
}
function kopfSeite(p, x, y, o, f, st) {
  p.r(x - 3, y - 34, 5, 3, f.haut2);
  p.r(x - 4, y - 44, 9, 10, f.haut); p.r(x - 3, y - 45, 7, 1, f.haut); p.r(x - 3, y - 34, 7, 1, f.haut); p.r(x + 5, y - 39, 1, 2, f.haut); p.r(x + 5, y - 38, 1, 1, f.haut2);
  p.r(x - 4, y - 44, 2, 10, f.haut2); p.r(x + 1, y - 37, 2, 1, heller(f.haut, .12)); p.r(x - 2, y - 40, 2, 3, f.haut2);
  if (st.blink) p.r(x + 2, y - 39, 2, 1, f.haut2); else { p.r(x + 2, y - 40, 2, 2, '#fffaf0'); p.r(x + 3, y - 40, 1, 2, TINTE); }
  p.r(x + 1, y - 42, 4, 1, f.haar3);
  if (st.rede) { p.r(x + 2, y - 36, 3, 2, '#6a201c'); } else p.r(x + 2, y - 36, 3, 1, dunkler(f.haut, .35));
  if (o.brille) { p.r(x + 1, y - 41, 4, 1, '#22222a'); p.r(x + 1, y - 38, 4, 1, '#22222a'); p.r(x + 1, y - 41, 1, 4, '#22222a'); p.r(x + 4, y - 41, 1, 4, '#22222a'); p.r(x - 3, y - 40, 4, 1, '#22222a'); }
  const bf = o.bartfarbe || f.haar;
  if (o.bart === 'voll') { p.r(x - 3, y - 37, 8, 1, bf); p.r(x - 3, y - 36, 8, 4, bf); p.r(x - 1, y - 32, 6, 2, bf); p.r(x + 2, y - 36, 3, 1, st.rede ? '#6a201c' : dunkler(bf, .3)); }
  if (o.bart === 'schnauz') p.r(x + 1, y - 37, 5, 1, bf);
  if (o.bart === 'kinn') p.r(x + 1, y - 34, 4, 2, bf);
  const h = f.haar, l = f.haar2, d = f.haar3;
  switch (o.frisur) {
    case 'glatze': p.r(x - 5, y - 41, 2, 4, h); break;
    case 'lang': p.r(x - 5, y - 47, 9, 3, h); p.r(x - 6, y - 45, 4, 16, h); p.r(x - 6, y - 45, 1, 15, d); p.r(x - 3, y - 46, 5, 1, l); p.r(x + 4, y - 45, 1, 2, h); break;
    case 'zopf': p.r(x - 5, y - 47, 10, 3, h); p.r(x - 5, y - 44, 3, 6, h); p.r(x - 9, y - 43, 4, 3, h); p.r(x - 9, y - 41, 3, 9, d); p.r(x - 6, y - 43, 1, 2, o.band || '#d04a4a'); p.r(x - 3, y - 46, 5, 1, l); break;
    case 'locken': for (const [a, b, r] of [[-1, -45, 5], [-4, -42, 4], [3, -45, 3], [-5, -38, 3]]) p.kreis(x + a, y + b, r, h); p.kreis(x - 2, y - 47, 2, l); p.r(x + 1, y - 42, 4, 1, f.haut); break;
    case 'dutt': p.r(x - 5, y - 47, 10, 3, h); p.r(x - 5, y - 44, 3, 5, h); p.kreis(x - 6, y - 47, 3, h); p.px(x - 7, y - 48, l); p.r(x - 3, y - 46, 5, 1, l); break;
    case 'bob': p.r(x - 5, y - 47, 10, 4, h); p.r(x - 6, y - 44, 5, 9, h); p.r(x - 6, y - 36, 6, 2, d); p.r(x - 3, y - 46, 5, 1, l); break;
    case 'undercut': p.r(x - 4, y - 48, 10, 4, h); p.r(x + 3, y - 47, 3, 4, h); p.r(x - 4, y - 44, 2, 4, d); p.r(x - 2, y - 47, 6, 1, l); break;
    case 'wuschel': p.r(x - 6, y - 47, 11, 4, h); for (let i = -6; i < 5; i += 2) p.r(x + i, y - 49 + ((i + 8) % 3), 2, 2, h); p.r(x - 6, y - 44, 3, 6, h); p.r(x - 3, y - 46, 4, 1, l); break;
    case 'kopftuch': { const t = o.tuch || '#b0508a'; p.r(x - 5, y - 47, 9, 3, t); p.r(x - 6, y - 45, 4, 13, t); p.r(x - 4, y - 34, 8, 4, t); p.r(x + 3, y - 46, 2, 2, t); p.r(x - 6, y - 45, 1, 12, dunkler(t, .25)); p.r(x - 3, y - 46, 5, 1, heller(t, .25)); break; }
    default: p.r(x - 5, y - 47, 9, 3, h); p.r(x - 5, y - 44, 3, 5, h); p.r(x + 3, y - 46, 2, 2, h); p.r(x - 3, y - 46, 5, 1, l);
  }
  hut(p, x, y, o, 1);
}
function hut(p, x, y, o, seite) {
  const c = o.hutfarbe || '#2a3a6a', d = dunkler(c, .3), l = heller(c, .2);
  switch (o.hut) {
    case 'kapitaen': p.r(x - 6, y - 50, 12, 4, '#f4f0e4'); p.r(x - 5, y - 51, 10, 1, '#ffffff'); p.r(x - 5, y - 46, 11, 2, c); p.r(seite ? x + 3 : x - 5, y - 44, seite ? 6 : 10, 1, TINTE); p.r(seite ? x + 2 : x - 1, y - 48, 2, 2, '#e8c060'); break;
    case 'schaffner': p.r(x - 5, y - 50, 11, 5, c); p.r(x - 5, y - 46, 11, 1, o.hutband || '#c03a3a'); p.r(x - 4, y - 51, 9, 1, l); p.r(seite ? x + 3 : x - 5, y - 45, seite ? 6 : 11, 1, TINTE); p.r(seite ? x + 3 : x - 1, y - 49, 2, 2, '#e8c060'); break;
    case 'schieber': p.r(x - 6, y - 49, 12, 4, c); p.r(x - 5, y - 50, 9, 1, l); p.r(x + (seite ? 3 : -6), y - 46, seite ? 6 : 12, 2, d); break;
    case 'muetze': p.r(x - 5, y - 49, 11, 5, c); p.r(x - 6, y - 46, 13, 3, l); p.r(x - 1, y - 51, 3, 2, l); break;
    case 'cap': p.r(x - 5, y - 48, 10, 4, c); p.r(x - 4, y - 49, 8, 1, l); p.r(seite ? x + 4 : x - 5, y - 45, seite ? 6 : 10, 1, d); break;
    case 'suedwester': p.r(x - 5, y - 49, 10, 5, c); p.r(x - 4, y - 50, 8, 1, l); p.r(x - 9, y - 45, 17, 2, d); break;
    case 'zylinder': p.r(x - 5, y - 57, 10, 12, c); p.r(x - 5, y - 48, 10, 2, o.hutband || '#8a3a3a'); p.r(x - 8, y - 46, 16, 2, d); p.r(x - 4, y - 56, 1, 8, l); break;
    case 'barett': p.r(x - 6, y - 48, 12, 3, c); p.r(x - 7, y - 47, 6, 3, d); p.r(x, y - 49, 2, 1, l); break;
    case 'hut': p.r(x - 5, y - 51, 10, 6, c); p.r(x - 5, y - 47, 10, 1, o.hutband || TINTE); p.r(x - 8, y - 45, 16, 1, d); p.r(x - 3, y - 51, 6, 1, l); break;
  }
}
function figurVorn(p, x, y, o, st) {
  const f = _farben(o), b = o.breit || 0, bb = b >> 1, art = o.art || 'pulli';
  // Beine
  const bc = art === 'kleid' && !o.hose ? f.haut : f.hose, bd = art === 'kleid' && !o.hose ? f.haut2 : f.hose2;
  p.r(x - 5, y - 17, 4, 15, bc); p.r(x + 1, y - 17, 4, 15, bc); p.r(x - 5, y - 17, 1, 15, bd); p.r(x + 1, y - 17, 1, 15, bd); p.r(x - 1, y - 17, 2, 4, bd);
  p.r(x - 6, y - 2, 5, 2, f.schuh); p.r(x + 1, y - 2, 5, 2, f.schuh); p.r(x - 5, y - 3, 4, 1, f.schuh); p.r(x + 1, y - 3, 4, 1, f.schuh);
  // Rumpf
  p.r(x - 6 - bb, y - 31, 12 + b, 15, f.oben); p.r(x - 5 - bb, y - 32, 10 + b, 1, f.oben); p.r(x - 6 - bb, y - 31, 2, 15, f.oben2); p.r(x + 4 + bb, y - 30, 1, 9, f.oben3);
  if (LANGE_JACKE[art]) { const l = LANGE_JACKE[art]; p.poly([[x - 6 - bb, y - 17], [x + 6 + bb, y - 17], [x + 8 + bb, y - 17 + l], [x - 8 - bb, y - 17 + l]], f.oben); p.poly([[x - 6 - bb, y - 17], [x - 4 - bb, y - 17], [x - 5 - bb, y - 17 + l], [x - 8 - bb, y - 17 + l]], f.oben2); }
  else p.r(x - 6 - bb, y - 17, 12 + b, 2, art === 'hoodie' || art === 'pulli' ? f.oben2 : f.hose2);
  if (art === 'hoodie') { p.r(x - 6, y - 33, 12, 3, f.oben2); p.r(x - 3, y - 22, 6, 4, f.oben2); p.r(x - 2, y - 30, 1, 4, '#e8e8e8'); p.r(x + 1, y - 30, 1, 4, '#e8e8e8'); }
  if (art === 'hemd') { p.r(x - 3, y - 32, 6, 2, heller(f.oben, .45)); p.r(x, y - 30, 1, 13, f.oben2); }
  if (art === 'anzug') { p.poly([[x - 3, y - 32], [x + 3, y - 32], [x, y - 22]], '#f0ece0'); p.r(x - 1, y - 31, 2, 8, o.krawatte || '#a8322a'); p.r(x, y - 22, 1, 6, f.oben2); }
  if (art === 'weste') { p.r(x - 5, y - 31, 10, 14, o.weste || '#5a4030'); p.poly([[x - 3, y - 32], [x + 3, y - 32], [x, y - 25]], '#f0ece0'); p.r(x, y - 24, 1, 7, dunkler(o.weste || '#5a4030', .3)); }
  if (art === 'mantel' || art === 'schaffner' || art === 'uniform') { p.r(x, y - 31, 1, 14 + (LANGE_JACKE[art] || 0), f.oben2); for (const i of [0, 4, 8, 12]) { p.px(x - 2, y - 28 + i, o.knopf || '#e8c060'); if (art !== 'mantel') p.px(x + 2, y - 28 + i, o.knopf || '#e8c060'); } p.r(x - 4, y - 32, 3, 2, f.oben3); p.r(x + 1, y - 32, 3, 2, f.oben3); if (art !== 'mantel') p.r(x - 6 - bb, y - 19, 12 + b, 1, dunkler(f.oben, .5)); }
  if (art === 'schuerze') { p.r(x - 4, y - 27, 8, 17, o.schuerze || '#f0ece0'); p.r(x - 6 - bb, y - 19, 12 + b, 1, o.schuerze || '#f0ece0'); p.r(x - 4, y - 32, 1, 5, o.schuerze || '#f0ece0'); p.r(x + 3, y - 32, 1, 5, o.schuerze || '#f0ece0'); }
  if (art === 'latz') { const c = o.latz || '#3a5a8a'; p.r(x - 4, y - 27, 8, 11, c); p.r(x - 5, y - 32, 2, 6, c); p.r(x + 3, y - 32, 2, 6, c); p.r(x - 2, y - 25, 4, 3, dunkler(c, .25)); }
  if (art === 'streifen') for (let i = 0; i < 14; i += 3) p.r(x - 6 - bb, y - 30 + i, 12 + b, 1, '#f0ece0');
  if (o.schal) { p.r(x - 4, y - 33, 8, 3, o.schal); p.r(x + 1, y - 31, 3, 9, dunkler(o.schal, .15)); }
  if (o.kette) { p.px(x - 2, y - 30, o.kette); p.px(x + 1, y - 30, o.kette); p.px(x, y - 29, o.kette); }
  // Arme
  const armL = (up) => { if (up) { p.linie(x - 7 - bb, y - 29, x - 9 - bb, y - 24, f.oben2, 3); p.linie(x - 9 - bb, y - 24, x - 7 - bb, y - 28, f.oben2, 3); p.r(x - 8 - bb, y - 32, 3, 3, f.haut); } else { p.r(x - 9 - bb, y - 30, 3, 12, f.oben2); p.r(x - 9 - bb, y - 18, 3, 3, f.haut2); } };
  const armR = (up) => { if (up) { p.linie(x + 7 + bb, y - 29, x + 10 + bb, y - 24, f.oben3, 3); p.linie(x + 10 + bb, y - 24, x + 8 + bb, y - 29, f.oben, 3); p.r(x + 7 + bb, y - 32, 3, 3, f.haut); } else { p.r(x + 6 + bb, y - 30, 3, 12, f.oben); p.r(x + 8 + bb, y - 30, 1, 11, f.oben3); p.r(x + 6 + bb, y - 18, 3, 3, f.haut); } };
  armL(false); armR(st.rede || st.geste);
  // Kopf
  p.r(x - 2, y - 34, 4, 3, f.haut2); p.r(x - 5, y - 44, 10, 9, f.haut); p.r(x - 4, y - 45, 8, 1, f.haut); p.r(x - 4, y - 35, 8, 1, f.haut); p.r(x - 3, y - 34, 6, 1, f.haut2); p.r(x - 5, y - 43, 1, 7, f.haut2); p.r(x - 6, y - 40, 1, 3, f.haut2); p.r(x + 5, y - 40, 1, 3, f.haut2);
  if (st.blink) { p.r(x - 3, y - 39, 2, 1, f.haut2); p.r(x + 1, y - 39, 2, 1, f.haut2); } else { p.r(x - 3, y - 40, 2, 2, '#fffaf0'); p.r(x + 1, y - 40, 2, 2, '#fffaf0'); p.r(x - 2, y - 40, 1, 2, TINTE); p.r(x + 1, y - 40, 1, 2, TINTE); }
  p.r(x - 4, y - 42, 3, 1, f.haar3); p.r(x + 1, y - 42, 3, 1, f.haar3); p.r(x, y - 39, 1, 2, f.haut2);
  if (st.rede) p.r(x - 2, y - 37, 4, 2, '#6a201c'); else p.r(x - 2, y - 36, 4, 1, dunkler(f.haut, .35));
  if (o.brille) { p.r(x - 4, y - 41, 8, 1, '#22222a'); for (const a of [-4, 0]) { p.r(x + a, y - 41, 1, 4, '#22222a'); p.r(x + a + 3, y - 41, 1, 4, '#22222a'); p.r(x + a, y - 38, 4, 1, '#22222a'); } }
  const bf = o.bartfarbe || f.haar;
  if (o.bart === 'voll') { p.r(x - 5, y - 39, 1, 4, bf); p.r(x + 4, y - 39, 1, 4, bf); p.r(x - 4, y - 37, 8, 1, bf); p.r(x - 5, y - 36, 10, 3, bf); p.r(x - 4, y - 33, 8, 2, bf); p.r(x - 2, y - 36, 4, 1, st.rede ? '#6a201c' : dunkler(bf, .3)); }
  if (o.bart === 'schnauz') p.r(x - 3, y - 37, 6, 1, bf);
  if (o.bart === 'kinn') p.r(x - 2, y - 35, 4, 2, bf);
  const h = f.haar, l = f.haar2, d = f.haar3;
  switch (o.frisur) {
    case 'glatze': p.r(x - 6, y - 42, 1, 4, h); p.r(x + 5, y - 42, 1, 4, h); break;
    case 'lang': p.r(x - 6, y - 47, 12, 3, h); p.r(x - 7, y - 45, 2, 17, h); p.r(x + 5, y - 45, 2, 17, h); p.r(x - 5, y - 44, 2, 2, h); p.r(x - 3, y - 46, 5, 1, l); break;
    case 'zopf': p.r(x - 6, y - 47, 12, 3, h); p.r(x - 6, y - 44, 1, 5, h); p.r(x + 5, y - 44, 1, 5, h); p.r(x + 6, y - 42, 3, 12, d); p.r(x + 6, y - 43, 2, 1, o.band || '#d04a4a'); p.r(x - 3, y - 46, 5, 1, l); break;
    case 'locken': for (const [a, b2, r] of [[0, -46, 5], [-4, -44, 4], [4, -44, 4], [-6, -39, 2], [6, -39, 2]]) p.kreis(x + a - (a > 0 ? 1 : 0), y + b2, r, h); p.r(x - 4, y - 43, 8, 2, f.haut); p.r(x - 4, y - 42, 3, 1, d); p.r(x + 1, y - 42, 3, 1, d); p.kreis(x - 1, y - 48, 2, l); break;
    case 'dutt': p.kreis(x, y - 49, 3, h); p.px(x - 1, y - 51, l); p.r(x - 6, y - 47, 12, 3, h); p.r(x - 6, y - 44, 1, 5, h); p.r(x + 5, y - 44, 1, 5, h); p.r(x - 3, y - 46, 5, 1, l); break;
    case 'bob': p.r(x - 6, y - 47, 12, 4, h); p.r(x - 7, y - 44, 3, 10, h); p.r(x + 4, y - 44, 3, 10, h); p.r(x - 3, y - 46, 5, 1, l); break;
    case 'undercut': p.r(x - 5, y - 48, 11, 4, h); p.r(x - 6, y - 43, 1, 3, d); p.r(x + 5, y - 43, 1, 3, d); p.r(x - 3, y - 47, 6, 1, l); break;
    case 'wuschel': p.r(x - 6, y - 47, 12, 4, h); for (let i = -6; i < 6; i += 2) p.r(x + i, y - 49 + ((i + 8) % 3), 2, 2, h); p.r(x - 6, y - 44, 2, 4, h); p.r(x + 4, y - 44, 2, 4, h); p.r(x - 3, y - 46, 4, 1, l); break;
    case 'kopftuch': { const t = o.tuch || '#b0508a'; p.r(x - 6, y - 48, 12, 4, t); p.r(x - 7, y - 46, 2, 13, t); p.r(x + 5, y - 46, 2, 13, t); p.r(x - 5, y - 34, 10, 4, t); p.r(x - 3, y - 47, 6, 1, heller(t, .25)); p.r(x - 7, y - 45, 1, 11, dunkler(t, .25)); break; }
    default: p.r(x - 6, y - 47, 12, 3, h); p.r(x - 6, y - 44, 1, 4, h); p.r(x + 5, y - 44, 1, 4, h); p.r(x - 3, y - 46, 5, 1, l);
  }
  hut(p, x, y, o, 0);
}

/* ================= PORTRÄTS (48 × 48) =================
   st: mund (0 zu, 1 halb, 2 offen), blink, laune ('neutral','froh','ernst','boese','traurig') */
function portraet(cv, o, st = {}) {
  const g = cv.getContext('2d'), p = new Maler(g), f = _farben(o), bg = o.bild || dunkler(f.oben, .55), L = st.laune || o.laune || 'neutral';
  p.verlauf(0, 0, 48, 48, [bg, dunkler(bg, .35)]);
  const b = o.breit || 0, rx = 10 + Math.min(3, b), art = o.art || 'pulli', h = f.haar, l = f.haar2, d = f.haar3, fr = o.frisur;
  // Haare hinten
  if (fr === 'lang') { p.r(24 - rx - 2, 12, rx * 2 + 5, 30, d); p.r(24 - rx - 2, 14, 3, 26, h); p.r(24 + rx, 14, 3, 26, h); }
  if (fr === 'bob') { p.r(24 - rx - 3, 12, rx * 2 + 7, 22, d); }
  if (fr === 'zopf') { p.r(24 + rx, 16, 5, 24, d); p.r(24 + rx + 1, 17, 2, 20, h); p.r(24 + rx, 16, 5, 2, o.band || '#d04a4a'); }
  if (fr === 'dutt') { p.kreis(24, 5, 6, h); p.kreis(22, 3, 2, l); }
  if (fr === 'locken') for (const [a, c, r] of [[14, 14, 6], [34, 14, 6], [12, 22, 5], [36, 22, 5], [24, 8, 8]]) p.kreis(a, c, r, h);
  if (fr === 'kopftuch') { const t = o.tuch || '#b0508a'; p.ell(24, 21, rx + 4, 16, t); p.r(24 - rx - 3, 24, rx * 2 + 7, 14, t); }
  // Schultern
  p.r(20, 32, 9, 8, f.haut2); const sw = 15 + b * 2; p.ell(24, 48, sw, 10, f.oben); p.r(24 - sw, 46, sw * 2 + 1, 2, f.oben); p.ell(24 - sw + 4, 49, 4, 8, f.oben2);
  if (art === 'hoodie') { p.ell(24, 39, 10, 3, f.oben2); p.r(19, 40, 1, 7, '#e8e8e8'); p.r(28, 40, 1, 7, '#e8e8e8'); }
  else if (art === 'anzug') { p.poly([[17, 38], [31, 38], [24, 48]], '#f0ece0'); p.poly([[22, 40], [26, 40], [26, 48], [22, 48]], o.krawatte || '#a8322a'); }
  else if (art === 'weste') { p.poly([[15, 40], [33, 40], [36, 48], [12, 48]], o.weste || '#5a4030'); p.poly([[18, 38], [30, 38], [24, 46]], '#f0ece0'); }
  else if (art === 'hemd') { p.poly([[17, 37], [24, 43], [31, 37], [30, 41], [24, 46], [18, 41]], heller(f.oben, .5)); }
  else if (art === 'mantel' || art === 'schaffner' || art === 'uniform') { p.poly([[15, 38], [24, 46], [33, 38], [35, 43], [27, 48], [21, 48], [13, 43]], f.oben3); p.px(20, 46, o.knopf || '#e8c060'); p.px(28, 46, o.knopf || '#e8c060'); }
  else if (art === 'schuerze') { p.r(17, 42, 14, 6, o.schuerze || '#f0ece0'); p.r(17, 37, 2, 6, o.schuerze || '#f0ece0'); p.r(29, 37, 2, 6, o.schuerze || '#f0ece0'); }
  else if (art === 'latz') { const c = o.latz || '#3a5a8a'; p.r(17, 43, 14, 5, c); p.r(16, 37, 3, 8, c); p.r(29, 37, 3, 8, c); }
  else if (art === 'streifen') { for (let i = 40; i < 48; i += 3) p.r(24 - sw + 3, i, sw * 2 - 5, 1, '#f0ece0'); }
  else p.ell(24, 38, 7, 2, f.oben2);
  if (o.schal) { p.ell(24, 38, 11, 4, o.schal); p.r(26, 39, 6, 9, dunkler(o.schal, .15)); p.r(15, 38, 18, 1, heller(o.schal, .2)); }
  // Gesicht
  p.r(24 - rx - 2, 21, 3, 6, f.haut2); p.r(24 + rx, 21, 3, 6, f.haut2);
  p.ell(24, 22, rx, 13, f.haut); if (o.kinn === 'eckig') p.r(24 - rx + 2, 28, rx * 2 - 3, 6, f.haut);
  g.save(); g.globalAlpha = 1; for (let y = 12; y < 35; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - ((y - 22) * (y - 22)) / (13.3 * 13.3)))); p.r(24 - w, y, y > 27 ? 4 : 3, 1, f.haut2); } g.restore();
  p.r(18, 34, 11, 1, f.haut2); p.r(28, 26, 3, 2, heller(f.haut, .15)); if (o.wangen !== false) { p.r(17, 27, 3, 2, misch(f.haut, '#d06a5a', .3)); p.r(29, 27, 3, 2, misch(f.haut, '#d06a5a', .25)); }
  if (o.alt) { p.r(18, 16, 12, 1, f.haut2); p.r(17, 25, 2, 1, f.haut2); p.r(30, 25, 2, 1, f.haut2); p.px(19, 30, f.haut2); p.px(29, 30, f.haut2); p.px(19, 31, f.haut2); p.px(29, 31, f.haut2); }
  if (o.sprossen) for (const [a, c] of [[18, 26], [20, 27], [22, 26], [27, 26], [29, 27], [31, 26]]) p.px(a, c, dunkler(f.haut, .2));
  // Augen
  const au = o.auge || '#3a5a3a', ay = 21;
  for (const ex of [17, 27]) { if (st.blink) { p.r(ex, ay + 1, 5, 1, dunkler(f.haut, .4)); } else { p.r(ex, ay, 5, 3, '#fdf8ee'); p.r(ex + (ex < 20 ? 2 : 1), ay, 2, 3, au); p.px(ex + (ex < 20 ? 2 : 1), ay + 1, TINTE); p.px(ex + (ex < 20 ? 3 : 2), ay + 1, TINTE); p.r(ex, ay - 1, 5, 1, dunkler(f.haut, .55)); p.r(ex, ay + 3, 5, 1, f.haut2); } }
  // Brauen
  const br = o.braue || d; if (L === 'boese') { p.r(16, 17, 3, 1, br); p.r(18, 18, 4, 1, br); p.r(29, 17, 3, 1, br); p.r(26, 18, 4, 1, br); } else if (L === 'traurig') { p.r(16, 18, 3, 1, br); p.r(18, 17, 4, 1, br); p.r(29, 18, 3, 1, br); p.r(26, 17, 4, 1, br); } else if (L === 'froh') { p.r(16, 17, 6, 1, br); p.r(26, 17, 6, 1, br); p.r(17, 16, 4, 1, br); p.r(27, 16, 4, 1, br); } else { p.r(16, 18, 6, 1, br); p.r(26, 18, 6, 1, br); if (o.buschig) { p.r(16, 17, 6, 1, br); p.r(26, 17, 6, 1, br); } }
  // Nase und Mund
  p.r(24, 22, 1, 4, f.haut2); p.r(22, 26, 4, 1, f.haut2); p.px(25, 25, heller(f.haut, .25)); if (o.nase === 'gross') { p.r(22, 24, 4, 3, misch(f.haut, '#d06a5a', .2)); p.r(22, 27, 4, 1, f.haut2); }
  const bf = o.bartfarbe || h;
  if (o.bart === 'voll') { p.ell(24, 32, rx, 6, bf); p.r(24 - rx, 24, 3, 8, bf); p.r(24 + rx - 2, 24, 3, 8, bf); p.r(18, 28, 13, 2, bf); p.ell(22, 35, 5, 2, heller(bf, .15)); }
  if (o.bart === 'kinn') { p.ell(24, 35, 4, 2, bf); }
  const m = st.mund || 0, my = 31; if (m === 0) { p.r(21, my, 7, 1, dunkler(f.haut, .5)); if (L === 'froh') { p.px(20, my - 1, dunkler(f.haut, .5)); p.px(28, my - 1, dunkler(f.haut, .5)); } if (L === 'traurig' || L === 'boese') { p.px(20, my + 1, dunkler(f.haut, .5)); p.px(28, my + 1, dunkler(f.haut, .5)); } p.r(22, my + 2, 5, 1, f.haut2); }
  else { const mh = m === 1 ? 2 : 4; p.r(21, my - 1, 7, mh, '#4a1418'); p.r(22, my - 1, 5, 1, '#fdf8ee'); if (m === 2) p.r(22, my + 1, 5, 1, '#b04a4a'); p.r(22, my - 1 + mh, 5, 1, f.haut2); }
  if (o.bart === 'schnauz' || o.schnauz) { p.r(19, 28, 11, 2, bf); p.r(17, 29, 3, 2, bf); p.r(29, 29, 3, 2, bf); }
  // Haare vorn
  switch (fr) {
    case 'glatze': p.r(24 - rx - 1, 17, 2, 6, h); p.r(24 + rx, 17, 2, 6, h); p.r(21, 11, 5, 1, heller(f.haut, .35)); break;
    case 'lang': p.ell(24, 12, rx + 1, 5, h); p.r(24 - rx - 1, 12, 4, 8, h); p.r(24 + rx - 2, 12, 4, 8, h); p.r(18, 9, 9, 1, l); p.poly([[14, 12], [27, 11], [15, 18]], h); break;
    case 'zopf': p.ell(24, 12, rx + 1, 5, h); p.r(24 - rx, 12, 3, 5, h); p.r(24 + rx - 2, 12, 3, 5, h); p.r(18, 9, 9, 1, l); break;
    case 'locken': for (const [a, c, r] of [[17, 11, 4], [24, 10, 5], [31, 11, 4]]) p.kreis(a, c, r, h); p.kreis(21, 7, 2, l); p.kreis(29, 8, 2, l); break;
    case 'dutt': p.ell(24, 12, rx + 1, 4, h); p.r(24 - rx - 1, 13, 3, 6, h); p.r(24 + rx - 1, 13, 3, 6, h); p.r(18, 10, 9, 1, l); break;
    case 'bob': p.ell(24, 12, rx + 2, 5, h); p.r(24 - rx - 3, 13, 5, 18, h); p.r(24 + rx - 1, 13, 5, 18, h); p.r(15, 14, 18, 2, h); p.r(18, 9, 9, 1, l); p.r(24 - rx - 2, 16, 1, 12, l); break;
    case 'undercut': p.r(14, 7, 21, 7, h); p.r(16, 5, 17, 3, h); p.r(29, 12, 6, 4, h); p.r(18, 7, 10, 1, l); p.r(24 - rx, 14, 2, 5, d); p.r(24 + rx - 1, 14, 2, 5, d); break;
    case 'wuschel': p.ell(24, 11, rx + 2, 5, h); for (let i = 0; i < 9; i++) p.r(12 + i * 3, 4 + (i * 5) % 4, 3, 5, h); p.r(24 - rx - 2, 13, 3, 7, h); p.r(24 + rx, 13, 3, 7, h); p.r(18, 8, 8, 1, l); p.r(16, 14, 4, 2, h); p.r(23, 14, 5, 2, h); break;
    case 'kopftuch': { const t = o.tuch || '#b0508a'; p.ell(24, 10, rx + 3, 4, t); p.r(24 - rx - 2, 10, 3, 22, t); p.r(24 + rx, 10, 3, 22, t); p.ell(24, 38, 11, 4, t); p.r(17, 7, 12, 1, heller(t, .3)); p.r(24 - rx - 2, 14, 1, 16, dunkler(t, .25)); break; }
    default: p.ell(24, 11, rx + 1, 4, h); p.r(24 - rx - 1, 12, 3, 7, h); p.r(24 + rx - 1, 12, 3, 7, h); p.r(16, 13, 16, 1, h); p.r(18, 9, 9, 1, l);
  }
  if (o.brille) { const c = o.brillenfarbe || '#22222a'; for (const a of [15, 26]) { p.r(a, 19, 8, 1, c); p.r(a, 25, 8, 1, c); p.r(a, 19, 1, 7, c); p.r(a + 7, 19, 1, 7, c); p.r(a + 1, 20, 2, 1, '#ffffff'); } p.r(23, 21, 3, 1, c); p.r(24 - rx - 1, 21, 3, 1, c); p.r(33, 21, 3, 1, c); }
  const c = o.hutfarbe || '#2a3a6a', cd = dunkler(c, .3), cl = heller(c, .2);
  switch (o.hut) {
    case 'kapitaen': p.r(10, 3, 28, 7, '#f4f0e4'); p.r(12, 1, 24, 3, '#ffffff'); p.r(12, 9, 25, 4, c); p.r(13, 13, 22, 2, TINTE); p.r(22, 3, 5, 5, '#e8c060'); p.r(23, 4, 3, 3, c); break;
    case 'schaffner': p.r(11, 1, 26, 9, c); p.r(13, 0, 22, 1, cl); p.r(12, 9, 25, 3, o.hutband || '#c03a3a'); p.r(12, 12, 25, 2, TINTE); p.r(22, 3, 5, 5, '#e8c060'); break;
    case 'schieber': p.ell(24, 8, 15, 5, c); p.r(10, 9, 29, 3, cd); p.r(16, 4, 12, 1, cl); break;
    case 'muetze': p.ell(24, 8, 13, 7, c); p.r(11, 9, 27, 4, cl); p.kreis(24, 1, 2, cl); break;
    case 'cap': p.ell(24, 8, 13, 6, c); p.r(11, 10, 27, 2, cd); p.r(16, 4, 12, 1, cl); break;
    case 'suedwester': p.ell(24, 7, 12, 6, c); p.r(6, 11, 37, 3, cd); p.r(8, 11, 33, 1, cl); break;
    case 'zylinder': p.r(13, 0, 23, 10, c); p.r(13, 7, 23, 3, o.hutband || '#8a3a3a'); p.r(8, 10, 33, 3, cd); break;
    case 'barett': p.ell(22, 8, 15, 4, c); p.r(12, 11, 25, 2, cd); break;
    case 'hut': p.r(13, 1, 23, 9, c); p.r(13, 8, 23, 2, o.hutband || TINTE); p.r(6, 10, 37, 2, cd); p.r(16, 2, 14, 1, cl); break;
  }
  p.r(0, 0, 48, 1, 'rgba(255,255,255,.12)');
}
