/* Gleis 9a – Bilder der Orte, Gegenstände und besonderen Figuren (alles im Code gezeichnet) */
'use strict';
const NACHT = ['#070b22', '#101a40', '#1f2c5c', '#384478'];
const sterne = (p, w, h, n = 60, seed = 5, x0 = 0) => { p.streu(x0, 0, w, h, '#5a6ca0', n, seed); p.streu(x0, 0, w, h * .8, '#aebce0', n * .5 | 0, seed + 3); p.streu(x0, 0, w, h * .7, '#fff6d8', n * .2 | 0, seed + 9); };
/* nimmt einem Bild die Farbe: t = 0 grau, t = 1 volle Farbe */
function entfaerben(g, w, t, ton = [1, 1, 1.06]) { if (t >= 1) return; const d = g.getImageData(0, 0, w, H), a = d.data; for (let i = 0; i < a.length; i += 4) { const l = (a[i] * .32 + a[i + 1] * .52 + a[i + 2] * .16) * .92 + 12; a[i] = l * ton[0] + (a[i] - l * ton[0]) * t; a[i + 1] = l * ton[1] + (a[i + 1] - l * ton[1]) * t; a[i + 2] = l * ton[2] + (a[i + 2] - l * ton[2]) * t; } g.putImageData(d, 0, 0); }
/* flimmernde Lücke im Bild, in der ein Wort fehlt */
function luecke(p, x, y, w, h, t) { const k = Math.floor(t / 180); p.r(x, y, w, h, '#0a0c16'); for (let j = 0; j < h; j += 3) for (let i = 0; i < w; i += 3) { const v = (i * 7 + j * 13 + k * 5) % 11; if (v < 5) p.r(x + i, y + j, 2, 2, v < 2 ? '#c8ccd8' : '#4a5064'); } const a = '#ffd86a'; p.r(x - 1, y - 1, w + 2, 1, a); p.r(x - 1, y + h, w + 2, 1, a); p.r(x - 1, y, 1, h, a); p.r(x + w, y, 1, h, a); const mx = Math.round(x + w / 2), my = Math.round(y + h / 2); p.r(mx - 6, my - 7, 12, 14, '#0a0c16'); p.r(mx - 5, my - 6, 10, 12, '#2a2f44'); p.textM(mx, my - 5, '?', (t / 400 | 0) % 2 ? '#ffffff' : '#ffd86a', 2); }
/* Eisenbahnwagen von außen */
function wagenAussen(p, x, y, w, o = {}) {
  const c = o.farbe || '#1d2c5e', h = 62; p.r(x, y + 6, w, h - 6, c); p.r(x, y, w, 7, '#38405a'); p.r(x + 2, y - 3, w - 4, 3, '#4a5270'); p.r(x, y + 6, w, 1, '#0c1226'); p.r(x, y + 38, w, 2, '#e0b048'); p.r(x, y + 41, w, 1, '#a87c2c'); p.r(x, y + h - 6, w, 6, dunkler(c, .4)); p.r(x, y + 8, w, 1, heller(c, .2));
  for (let i = 0; i < (o.fenster || []).length; i++) { const fx = x + o.fenster[i]; p.r(fx - 2, y + 11, 26, 22, '#0c1226'); p.r(fx - 1, y + 12, 24, 20, '#c89a3c'); p.verlauf(fx, y + 13, 22, 18, ['#ffe9a8', '#f0b858']); p.r(fx, y + 13, 4, 18, '#8a3a34'); p.r(fx + 18, y + 13, 4, 18, '#8a3a34'); p.r(fx + 4, y + 13, 14, 3, '#a84a40'); }
  if (o.tuer != null) { const tx = x + o.tuer; p.r(tx - 2, y + 10, 26, h - 10, '#0c1226'); if (o.offen) { p.verlauf(tx, y + 12, 22, h - 14, ['#ffe9a8', '#e0a040', '#8a4a2a']); p.r(tx, y + 12, 5, h - 14, heller(c, .1)); p.licht(tx + 12, y + 40, 26, '#ffd070', .12); } else { p.r(tx, y + 12, 22, h - 12, heller(c, .12)); p.verlauf(tx + 4, y + 15, 14, 18, ['#ffe9a8', '#f0b858']); p.r(tx + 17, y + 38, 2, 5, '#e8c060'); } p.r(tx - 3, y + h, 28, 3, '#5a6078'); p.r(tx - 1, y + h + 5, 24, 3, '#4a5068'); }
  for (let i = 14; i < w - 10; i += o.rad || 40) { p.kreis(x + i, y + h + 5, 6, '#14161e'); p.kreis(x + i, y + h + 5, 4, '#4a4e5e'); p.kreis(x + i, y + h + 5, 1, '#c0c4d0'); }
}
/* Landschaft, die am Fenster vorbeizieht */
const DRAUSSEN = { 1: [NACHT, '#141c3a', '#0c1226'], 2: [['#0c1434', '#1c2a5c', '#34487e'], '#1a2850', '#101a38'], 3: [['#17131f', '#33283c', '#5c4a4a'], '#2a2430', '#17131c'], 4: [['#1c1424', '#4a2434', '#8a3c34'], '#2c1a24', '#1a1018'], 5: [['#2a2a5a', '#8a5a7a', '#f0a878'], '#3a3050', '#241e38'] };
function fahrtFenster(p, x, y, w, h, t, k, seed = 1) {
  const D = DRAUSSEN[k] || DRAUSSEN[2], n = 5; for (let i = 0; i < n; i++) p.r(x, y + h * i / n, w, h / n + 1, D[0][Math.min(2, i * 3 / n | 0)]);
  const g = p.g; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  if (k === 2) { p.kreis(x + w * .7, y + 7, 4, '#f6f0d0'); } if (k !== 5) for (let i = 0; i < 6; i++) p.px(x + (i * 17 + seed * 5) % w, y + (i * 5) % (h * .5), '#c8d0e8');
  for (let i = 0; i < 3; i++) { const bx = x + ((i * 40 + seed * 13 - t / 60) % 120 + 120) % 120 - 30; p.ell(bx, y + h - 1, 24, 8, D[1]); }
  for (let i = 0; i < 4; i++) { const bx = x + ((i * 30 + seed * 7 - t / 14) % 120 + 120) % 120 - 20; if (k === 3) { p.r(bx, y + h - 14 - i * 3 % 7, 11, 22, D[2]); p.r(bx + 3, y + h - 10, 2, 2, '#e8c060'); p.r(bx + 7, y + h - 6, 2, 2, '#e8c060'); } else { p.r(bx + 3, y + h - 6, 2, 6, D[2]); p.poly([[bx - 2, y + h - 4], [bx + 4, y + h - 16], [bx + 10, y + h - 4]], D[2]); } }
  g.restore();
}
function fensterRahmen(p, x, y, w, h) { p.r(x - 3, y - 3, w + 6, 3, '#c89a3c'); p.r(x - 3, y + h, w + 6, 3, '#a87c2c'); p.r(x - 3, y, 3, h, '#c89a3c'); p.r(x + w, y, 3, h, '#a87c2c'); p.r(x - 4, y + h + 3, w + 8, 2, '#5a3420'); }
const wandHolz = (p, w, c = '#5c2f28') => { p.r(0, 0, w, 150, dunkler(c, .15)); p.r(0, 0, w, 10, '#e8d8b0'); p.r(0, 9, w, 2, '#a87c2c'); p.r(0, 11, w, 107, c); for (let i = 0; i < w; i += 9) { p.r(i, 72, 1, 46, dunkler(c, .3)); p.r(i + 1, 72, 1, 46, heller(c, .08)); } p.r(0, 70, w, 2, '#c89a3c'); p.r(0, 72, w, 1, dunkler(c, .5)); p.r(0, 114, w, 4, dunkler(c, .4)); p.r(0, 118, w, 32, '#3a2a4a'); for (let i = -20; i < w; i += 20) p.poly([[i, 150], [i + 10, 118], [i + 14, 118], [i + 6, 150]], '#46345a'); p.r(0, 118, w, 1, '#1e1428'); p.raster(0, 119, w, 4, '#1e1428', 7); };
const lampe = (p, x, y, c = '#ffe0a0') => { p.r(x - 1, y, 2, 5, '#c89a3c'); p.poly([[x - 5, y + 10], [x - 3, y + 4], [x + 3, y + 4], [x + 5, y + 10]], '#f6d890'); p.r(x - 5, y + 10, 11, 1, '#c89a3c'); p.licht(x, y + 10, 20, c, .07); };
function koffer(p, x, y, w, h, c, o = {}) { p.r(x + w / 2 - 4, y - 3, 8, 1, '#2a1a14'); p.r(x + w / 2 - 4, y - 3, 1, 3, '#2a1a14'); p.r(x + w / 2 + 3, y - 3, 1, 3, '#2a1a14'); p.r(x, y, w, h, c); p.r(x, y, w, 1, heller(c, .3)); p.r(x, y + h - 1, w, 1, dunkler(c, .4)); p.r(x, y, 1, h, heller(c, .15)); p.r(x + 3, y, 2, h, dunkler(c, .3)); p.r(x + w - 5, y, 2, h, dunkler(c, .3)); if (o.t) p.textM(x + w / 2, y + h / 2 - 2, o.t, o.tf || '#f4ead0'); }
/* Bahnsteigkatze Zäsur */
function katze(p, x, y, t, o = {}) {
  const f = o.farbe || '#2c2a34', h = heller(f, .16), sch = Math.sin(t / 500) * 3;
  if (o.liegt) { p.ell(x, y - 5, 12, 5, f); p.ell(x - 1, y - 7, 9, 3, h); p.linie(x + 11, y - 4, x + 15, y - 2 + sch / 3, f, 2); p.kreis(x - 10, y - 8, 5, f); p.poly([[x - 14, y - 11], [x - 13, y - 16], [x - 10, y - 12]], f); p.poly([[x - 9, y - 12], [x - 7, y - 16], [x - 6, y - 11]], f); const auf = o.wach || (t % 5200) < 600; if (auf) { p.r(x - 13, y - 9, 2, 2, '#e8d040'); p.r(x - 9, y - 9, 2, 2, '#e8d040'); } else { p.r(x - 13, y - 8, 2, 1, '#0c0c14'); p.r(x - 9, y - 8, 2, 1, '#0c0c14'); } p.px(x - 11, y - 6, '#d89a9a'); if (o.redet) p.r(x - 12, y - 5, 3, 2, '#c05a5a'); return; }
  p.ell(x, y - 7, 6, 8, f); p.ell(x - 1, y - 6, 2, 5, h); p.linie(x + 5, y - 2, x + 12, y - 4 + sch, f, 2); p.r(x - 5, y - 2, 4, 2, f); p.r(x + 1, y - 2, 4, 2, f); p.kreis(x - 1, y - 18, 5, f); p.poly([[x - 6, y - 20], [x - 6, y - 26], [x - 2, y - 22]], f); p.poly([[x + 0, y - 22], [x + 4, y - 26], [x + 4, y - 20]], f); const zu = (t % 3900) < 150; p.r(x - 4, y - 19, 2, zu ? 1 : 2, zu ? '#0c0c14' : '#e8d040'); p.r(x + 1, y - 19, 2, zu ? 1 : 2, zu ? '#0c0c14' : '#e8d040'); p.px(x - 1, y - 16, '#d89a9a'); if (o.redet) p.r(x - 2, y - 15, 3, 2, '#c05a5a');
}
function katzeGesicht(p, mund, blink) { p.verlauf(0, 0, 48, 48, ['#1f2c5c', '#0c1430']); p.ell(24, 47, 15, 12, '#2c2a34'); p.kreis(24, 25, 15, '#2c2a34'); p.poly([[10, 18], [9, 3], [20, 12]], '#2c2a34'); p.poly([[28, 12], [39, 3], [38, 18]], '#2c2a34'); p.poly([[12, 14], [12, 7], [17, 12]], '#a86a72'); p.poly([[31, 12], [36, 7], [36, 14]], '#a86a72'); for (const x of [17, 31]) { if (blink) p.r(x - 4, 24, 8, 1, '#0c0c14'); else { p.ell(x, 24, 4, 4, '#e8d040'); p.r(x, 20, 1, 9, '#0c0c14'); } } p.r(23, 30, 3, 2, '#d89a9a'); p.linie(24, 32, 21, 34, '#8a8490'); p.linie(24, 32, 27, 34, '#8a8490'); if (mund) p.ell(24, 36, mund + 1, mund, '#c05a5a'); for (const s of [-1, 1]) for (const d of [0, 3]) p.linie(24 + s * 7, 31 + d, 24 + s * 18, 29 + d * 2, '#b8b4c0'); }
function automatGesicht(p, mund, blink, t = 0) { p.r(0, 0, 48, 48, '#8a2a34'); p.r(3, 3, 42, 42, '#5a1a24'); p.r(5, 6, 38, 24, '#0c2018'); const c = '#7af0a0'; if (blink) { p.r(12, 14, 6, 1, c); p.r(30, 14, 6, 1, c); } else { p.r(12, 11, 6, 6, c); p.r(30, 11, 6, 6, c); } p.r(16, 23 - (mund ? 1 : 0), 16, 1 + mund * 2, c); for (let i = 7; i < 30; i += 3) p.r(5, i, 38, 1, '#0a1a14'); p.r(9, 34, 18, 5, '#1a0c10'); p.kreis(36, 37, 4, '#e8c060'); p.r(35, 35, 1, 4, '#8a5a1a'); }

const BILDER = {
  /* ---------- Bahnsteig ---------- */
  bahnsteig(p, g, F, G) {
    const w = 480; if (F.morgen) { p.verlauf(0, 0, w, 96, ['#5a78b0', '#c090a0', '#ffb880', '#ffe0a8']); p.licht(300, 74, 60, '#ffe090', .1, 6); p.kreis(300, 72, 12, '#fff0b8'); } else { p.verlauf(0, 0, w, 96, NACHT); sterne(p, w, 80, 90, 4); p.kreis(300, 18, 7, '#f0e8c8'); p.kreis(304, 16, 7, '#101a40'); } p.poly([[120, 82], [170, 64], [230, 74], [290, 58], [350, 72], [420, 60], [480, 70], [480, 100], [120, 100]], F.morgen ? '#6a6a86' : '#141c3c'); for (let i = 0; i < 16; i++) { const x = 128 + i * 23, y = 88 + (i * 7) % 6; p.poly([[x, y + 10], [x + 6, y - 8], [x + 12, y + 10]], F.morgen ? '#4a5066' : '#0c1228'); }
    p.r(0, 98, w, 20, '#2c2a34'); p.streu(0, 99, w, 17, '#4a4754', 200, 8); p.r(0, 104, w, 2, '#8a90a4'); p.r(0, 112, w, 2, '#a0a6ba'); for (let i = 4; i < w; i += 14) p.r(i, 106, 6, 6, '#3c2c28');
    if (F.mitternacht && !F.morgen) { p.r(0, 100, w, 18, 'rgba(120,130,180,.18)'); wagenAussen(p, 290, 42, 200, { tuer: 114, offen: 1, fenster: [12, 44, 76, 146], rad: 34 }); p.textM(322, 85, 'LYRIK-EXPRESS', '#e8c060'); p.schild(404, 32, 'GLEIS 9A', '#e8c060', '#1c1426'); p.licht(404, 36, 24, '#ffe090', .08); }
    p.r(0, 118, w, 32, '#4a4a5c'); p.steine(0, 124, w, 26, F.morgen ? '#8a8088' : '#565668', 6); p.r(0, 118, w, 3, '#6c6c80'); p.r(0, 121, w, 2, '#c8a83c'); p.raster(0, 123, w, 3, '#1a1a28', 7);
    // Bahnhofsgebäude
    p.r(0, 28, 118, 92, '#6a3a34'); p.ziegel(0, 40, 118, 80, '#7a443a', '#5a302a'); p.poly([[-10, 42], [0, 18], [112, 18], [130, 42]], '#2c3048'); p.poly([[-10, 42], [130, 42], [130, 45], [-10, 45]], '#1a1e30'); p.linie(0, 18, 112, 18, '#4a5070'); p.tuer(44, 72, 24, 48, '#3a4a6a', { glas: '#2a3450' }); p.fenster(12, 66, 20, 24, { glas: ['#ffe9a8', '#e8a850'], rahmen: '#c8b890' }); p.fenster(82, 66, 20, 24, { glas: ['#2a3450', '#1c2440'], rahmen: '#c8b890' }); p.licht(22, 78, 30, '#ffd070', .06); p.schild(59, 50, 'STROPHENBACH', '#e8e0c8', '#1c2440'); p.r(110, 44, 4, 76, '#3a4058'); p.r(110, 44, 1, 76, '#5a6280');
    // Fahrplan
    p.r(136, 66, 3, 56, '#3a4058'); p.r(166, 66, 3, 56, '#3a4058'); p.r(133, 60, 39, 38, '#2a3a6a'); p.r(135, 62, 35, 34, '#f0ead4'); p.r(135, 62, 35, 6, '#c8a83c'); p.textM(152, 63, 'PLAN', '#2a2430'); for (let i = 0; i < 7; i++) { p.r(138, 71 + i * 3, 7, 1, '#7a7468'); p.r(148, 71 + i * 3, 12 + (i * 5) % 8, 1, '#7a7468'); }
    // Gleisschilder
    for (const [x, t] of [[214, 'GLEIS 9'], [452, 'GLEIS 10']]) { p.r(x - 1, 34, 2, 86, '#3a4058'); p.schild(x, 30, t, '#2a3a6a', '#ffffff'); }
    // Uhr am Pfosten
    p.r(249, 50, 4, 72, '#3a4058'); p.r(249, 50, 1, 72, '#6a7290'); p.r(246, 118, 10, 4, '#2c3048'); p.kreis(251, 42, 14, '#2c3048'); p.kreis(251, 42, 12, '#fff8e0'); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.px(251 + Math.sin(a) * 10, 42 - Math.cos(a) * 10, i % 3 ? '#8a8474' : '#1c1a24'); } p.licht(251, 42, 22, '#fff0c0', .05); p.r(251, 35, 1, 8, '#1c1a24'); p.r(250, 36, 1, 6, '#1c1a24'); if (F.uhrGanz) p.r(251, 32, 1, 11, '#a83a2a'); p.kreis(251, 42, 1, '#a83a2a');
    // Laterne
    p.r(356, 40, 3, 82, '#2c3048'); p.r(352, 119, 11, 3, '#2c3048'); p.poly([[350, 40], [352, 26], [363, 26], [365, 40]], '#ffe9a8'); p.r(349, 24, 17, 3, '#2c3048'); p.r(349, 40, 17, 2, '#2c3048'); p.licht(357, 34, 36, '#ffe0a0', .07); p.poly([[330, 150], [350, 122], [366, 122], [390, 150]], 'rgba(255,224,150,.10)');
  },

  /* ---------- Wagengang ---------- */
  gang(p, g, F, G) {
    const w = 520; wandHolz(p, w); p.r(0, 0, w, 9, '#d8c498');
    // Türen an den Enden
    for (const [x, t] of [[10, 'SPEISEWAGEN'], [484, 'PACKWAGEN']]) { p.tuer(x, 60, 26, 60, '#7a3f2c', { glas: '#d8a850', rahmen: '#3a1e18' }); p.schild(x < 100 ? 36 : 488, 47, t, '#e8d8b0', '#4a2418'); }
    // Ausstieg
    p.r(66, 40, 36, 80, '#3a1e18'); p.r(69, 43, 30, 77, '#24407a'); p.r(69, 43, 30, 1, '#4a6ab0'); p.r(73, 80, 22, 30, dunkler('#24407a', .2)); p.r(93, 84, 2, 6, '#e8c060'); p.schild(84, 31, 'AUSSTIEG', '#e8c060', '#3a1e18');
    // Abteile
    for (const [x, t] of [[136, '1'], [306, '2']]) {
      p.r(x - 4, 20, 128, 100, '#3a1e18'); p.r(x, 24, 120, 96, '#7a4a38'); p.r(x, 24, 120, 6, '#5a3224'); for (let i = 0; i < 120; i += 6) p.r(x + i, 30, 1, 60, '#6a3e30');
      p.r(x + 4, 32, 26, 3, '#c89a3c'); p.r(x + 90, 32, 26, 3, '#c89a3c'); for (let i = 0; i < 5; i++) { p.r(x + 6 + i * 5, 35, 1, 4, '#a87c2c'); p.r(x + 92 + i * 5, 35, 1, 4, '#a87c2c'); }
      p.r(x + 36, 40, 48, 34, '#2a1610'); // Fenster (Landschaft wird bewegt gezeichnet)
      p.r(x, 86, 34, 34, '#8a2c34'); p.r(x, 78, 8, 42, '#a83a42'); p.r(x, 86, 34, 3, '#c0525a'); p.r(x + 86, 86, 34, 34, '#8a2c34'); p.r(x + 112, 78, 8, 42, '#a83a42'); p.r(x + 86, 86, 34, 3, '#c0525a'); p.r(x + 34, 114, 52, 6, '#3a2a4a'); p.r(x, 118, 120, 2, '#c89a3c');
      p.r(x - 4, 20, 4, 100, '#5a2f22'); p.r(x + 120, 20, 4, 100, '#5a2f22'); p.r(x - 3, 20, 1, 100, '#8a5038'); p.schild(x + 60, 13, 'ABTEIL ' + t, '#e8d8b0', '#4a2418');
    }
    // Bilder an der Wand
    p.r(435, 30, 28, 24, '#c89a3c'); p.verlauf(437, 32, 24, 20, ['#24407a', '#6a5a9a', '#e8a878']); p.kreis(449, 42, 3, '#fff0c0'); lampe(p, 118, 16); lampe(p, 284, 16); lampe(p, 474, 16);
  },

  /* ---------- Speisewagen ---------- */
  speisewagen(p, g, F, G) {
    const w = 320; wandHolz(p, w, '#4a3a2c'); p.tuer(6, 62, 24, 58, '#5a6070', { glas: '#e89048', rahmen: '#2a1e18' }); p.schild(19, 49, 'LOK', '#e8d8b0', '#4a2418'); p.tuer(290, 62, 24, 58, '#7a3f2c', { glas: '#d8a850', rahmen: '#2a1e18' }); p.schild(296, 49, 'ABTEILE', '#e8d8b0', '#4a2418');
    for (const x of [46, 108]) p.r(x, 22, 44, 34, '#2a1610');
    // Speisekarte
    p.r(168, 18, 58, 46, '#c89a3c'); p.r(170, 20, 54, 42, '#22302a'); p.textM(197, 23, 'SPEISEKARTE', '#f0e8d0'); [['PAARREIM', 'a a b b'], ['KREUZREIM', 'a b a b'], ['UMARMT', 'a b b a']].forEach((z, i) => { const y = 32 + i * 10; if (fertig('reimarten')) { p.text(173, y, z[0], '#ffe9a8'); p.text(173, y + 0, '', '#fff'); p.g.fillStyle = '#9ad0a8'; p.r(212, y + 1, 9, 3, ['#e88a6a', '#7ab0e0', '#e8c060'][i]); } else { p.r(173, y, 30, 5, '#3a4c42'); p.r(208, y, 12, 5, '#3a4c42'); } });
    // Theke und Küche
    p.r(232, 20, 50, 44, '#2e2a30'); p.r(234, 22, 46, 40, '#4a4650'); for (const [x, c] of [[238, '#c0c4d0'], [248, '#b87a4a'], [270, '#c0c4d0']]) { p.r(x + 3, 24, 1, 6, '#1a1a20'); p.ell(x + 3, 34, 4, 4, c); p.ell(x + 2, 33, 2, 2, heller(c, .3)); } p.r(234, 56, 46, 3, '#8a6040'); for (let i = 0; i < 6; i++) p.r(237 + i * 7, 48, 4, 8, ['#e8d8b0', '#7ab0a0', '#d07a5a', '#e8d8b0', '#8a7ab0', '#d8b050'][i]);
    lampe(p, 98, 14); lampe(p, 160, 14); lampe(p, 230, 14);
  },

  /* ---------- Lokomotive ---------- */
  lok(p, g, F, G) {
    p.r(0, 0, 320, 150, '#1c1e28'); p.r(0, 0, 320, 14, '#2c303e'); for (let i = 0; i < 320; i += 24) { p.r(i, 14, 1, 104, '#141620'); p.r(i + 1, 14, 1, 104, '#2c3040'); for (let j = 20; j < 116; j += 16) p.px(i + 5, j, '#5a6074'); }
    // Seitenfenster
    for (const x of [18, 262]) { p.r(x - 3, 25, 36, 36, '#0c0e16'); p.r(x, 28, 30, 30, '#101a40'); }
    // Kessel mit Feuerklappe
    p.r(104, 26, 112, 94, '#2a2c38'); p.ell(160, 60, 54, 44, '#343846'); p.ell(160, 58, 48, 38, '#3e4354'); p.ring(160, 60, 50, '#1a1c26'); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; p.kreis(160 + Math.cos(a) * 49, 60 + Math.sin(a) * 40, 1, '#8a90a4'); } p.r(134, 62, 52, 38, '#14151c'); p.r(137, 65, 46, 32, '#3a0c08');
    // Manometer
    for (const [x, y, c] of [[128, 34, '#e8c060'], [160, 24, '#e8c060'], [192, 34, '#e8c060']]) { p.kreis(x, y, 8, c); p.kreis(x, y, 6, '#fff8e0'); p.linie(x, y, x + 3, y - 3, '#a83a2a'); p.px(x, y, '#1c1a24'); }
    p.r(100, 14, 4, 106, '#b87a3a'); p.r(101, 14, 1, 106, '#e8b070'); p.r(216, 14, 4, 106, '#b87a3a'); p.r(217, 14, 1, 106, '#e8b070'); p.r(100, 46, 8, 4, '#b87a3a');
    // Kohle
    p.poly([[226, 122], [238, 100], [262, 94], [288, 104], [300, 122]], '#14141a'); p.streu(236, 100, 54, 20, '#4a4c5a', 60, 3); p.streu(236, 100, 54, 20, '#26262e', 90, 6);
    // Boden
    p.r(0, 118, 320, 32, '#3a2a22'); p.dielen(0, 120, 320, 30, '#4a362a', 6, 4); p.r(0, 118, 320, 2, '#1a120e'); p.licht(160, 92, 70, '#ff8030', .05, 5);
    // Hebelpult
    p.r(52, 54, 46, 66, '#4a3a5a'); p.r(52, 54, 46, 2, '#7a6a90'); p.r(54, 58, 42, 32, '#1c1626'); p.text(56, 80, 'JAMBUS', '#ffe9a8'); p.text(56, 63, 'TROCHÄUS', '#ffb080'); p.textM(75, 97, 'TAKT', '#c8b8e0'); p.tuer(294, 64, 22, 56, '#5a4a3a', { glas: '#d8a850', rahmen: '#141620' });
  },

  /* ---------- Packwagen ---------- */
  packwagen(p, g, F, G) {
    p.r(0, 0, 320, 150, '#3a2c24'); p.bretter(0, 8, 320, 110, '#5a4432', 11); p.r(0, 0, 320, 8, '#2a1e18'); for (const x of [40, 160, 280]) { p.r(x, 8, 5, 110, '#3a2a1e'); p.r(x, 8, 1, 110, '#6a5038'); } p.r(0, 118, 320, 32, '#4a3626'); p.dielen(0, 118, 320, 32, '#5a4230', 7, 9); p.r(0, 117, 320, 2, '#1e1410');
    p.tuer(8, 60, 24, 60, '#7a3f2c', { glas: '#d8a850', rahmen: '#2a1a14' }); p.schild(20, 47, 'ABTEILE', '#e8d8b0', '#4a2418');
    // Regale
    p.r(52, 46, 212, 3, '#7a5a3c'); p.r(52, 49, 212, 1, '#3a281a'); p.r(52, 82, 212, 3, '#7a5a3c'); p.r(52, 85, 212, 1, '#3a281a'); for (const x of [52, 156, 261]) p.r(x, 22, 3, 98, '#6a4a30');
    koffer(p, 60, 30, 26, 16, '#6a7a4a'); koffer(p, 90, 34, 18, 12, '#8a4a3a'); koffer(p, 112, 28, 34, 18, '#3a5a7a', { t: 'PROSA' }); koffer(p, 164, 32, 30, 14, '#7a5a8a', { t: 'VERBEN' }); koffer(p, 200, 30, 24, 16, '#a87c3c'); koffer(p, 230, 34, 26, 12, '#4a6a5a'); koffer(p, 112, 68, 22, 14, '#a8643c'); koffer(p, 164, 66, 38, 16, '#5a6a3a', { t: 'KOMMAS' });
    // Kisten unten
    for (const [x, y, b, h, t] of [[56, 96, 44, 24, 'ADJEKTIVE'], [220, 98, 40, 22, 'PUNKTE']]) { p.r(x, y, b, h, '#a87c4c'); p.dielen(x, y, b, h, '#b08a58', 6, x); p.r(x, y, b, 1, '#d0ac78'); p.r(x, y, 2, h, '#7a5634'); p.r(x + b - 2, y, 2, h, '#7a5634'); p.textM(x + b / 2, y + h / 2 - 2, t, '#3a2214'); }
    lampe(p, 100, 8); lampe(p, 220, 8);
  },

  /* ---------- Station 1: Mondnacht ---------- */
  mondnacht(p, g, F, G) {
    const w = 420, t = (F.wKuss ? 1 : 0) + (F.wWogten ? 1 : 0) + (F.wFluegel ? 1 : 0); p.verlauf(0, 0, w, 92, ['#0c1a4a', '#1c3472', '#36589a', '#7a94c0']); sterne(p, w, 70, 130, 11); p.licht(214, 30, 60, '#fff0c0', .07, 5); p.kreis(214, 30, 17, '#fff6da'); p.kreis(208, 26, 3, '#ece0ba'); p.kreis(220, 35, 4, '#ece0ba'); p.kreis(217, 24, 2, '#ece0ba');
    p.poly([[0, 82], [50, 72], [120, 80], [200, 70], [290, 78], [350, 68], [420, 76], [420, 100], [0, 100]], '#22406a'); for (let i = 0; i < 26; i++) { const x = i * 17 - 4, y = 90 + (i * 11) % 7; if (x > 150 && x < 270) continue; p.poly([[x, y + 6], [x + 7, y - 18 - (i * 5) % 8], [x + 14, y + 6]], i % 2 ? '#16304e' : '#1a3858'); }
    if (F.wKuss) { p.licht(212, 90, 76, '#ffd8a0', .1, 6); for (let i = 0; i < 9; i++) p.raster(212 - 78 + i * 6, 91 - i, 156 - i * 12, 1, i < 4 ? '#fff0cc' : '#f6d8b0', 13 - i); }
    p.r(0, 94, w, 26, '#6a7a4a'); p.verlauf(0, 94, w, 26, ['#8a8a58', '#5a7048']); p.r(330, 74, 26, 20, '#c8b890'); p.poly([[326, 76], [343, 62], [360, 76]], '#5a3a34'); p.r(334, 80, 5, 6, '#ffd870'); p.r(346, 80, 5, 6, '#ffd870'); p.licht(342, 84, 18, '#ffd870', .08);
    p.r(0, 118, w, 32, '#3a5a3c'); p.verlauf(0, 118, w, 32, ['#4a6e46', '#2c4a34']); p.streu(0, 120, w, 28, '#7a9a62', 160, 3); if (F.wKuss) p.streu(0, 119, w, 26, '#ffe8f0', 70, 8); p.poly([[60, 150], [120, 128], [420, 126], [420, 140], [180, 150]], '#8a8468'); p.poly([[60, 150], [120, 130], [420, 128], [420, 130], [130, 134], [90, 150]], '#a09a7c');
    wagenAussen(p, -60, 46, 112, { tuer: 66, offen: 1, fenster: [20] });
    // Gedichttafel
    p.r(92, 96, 3, 32, '#4a3424'); p.r(126, 96, 3, 32, '#4a3424'); p.r(86, 66, 50, 34, '#5a3c28'); p.r(88, 68, 46, 30, '#f0e6c8'); p.textM(111, 71, 'MONDNACHT', '#2a3a6a'); for (let i = 0; i < 6; i++) p.r(92, 79 + i * 3, 20 + (i * 9) % 18, 1, '#8a8068');
    entfaerben(g, w, t / 3);
  },

  /* ---------- Station 2: Städter ---------- */
  staedter(p, g, F, G) {
    const w = 420, t = (F.wSieb ? 1 : 0) + (F.wHaut ? 1 : 0) + (F.wAlleine ? 1 : 0); p.verlauf(0, 0, w, 70, ['#2a2434', '#5a4454', '#a08a5c']);
    const block = (x, y, b, h, c, sch, seed) => { const z = zufall(seed); p.poly([[x + sch, y], [x + b + sch, y], [x + b, y + h], [x, y + h]], c); p.poly([[x + sch, y], [x + sch + 2, y], [x + 2, y + h], [x, y + h]], heller(c, .12)); for (let j = 0; j < h / 9 - 1; j++) for (let i = 0; i < b / 6 - 1; i++) { const sx = x + 3 + i * 6 + sch * (1 - (j * 9 + 5) / h); p.r(sx, y + 5 + j * 9, 3, 5, z() > .62 ? '#e8d060' : z() > .5 ? '#c08a3a' : dunkler(c, .5)); } };
    block(44, 8, 40, 114, '#6a5a64', 8, 3); block(84, -6, 46, 128, '#5a5048', 5, 5); block(128, 16, 40, 106, '#70605a', 1, 7); block(262, 10, 38, 112, '#66584e', -3, 11); block(296, -4, 46, 126, '#584c5a', -6, 13); block(340, 14, 40, 108, '#6e6258', -9, 17); block(378, -2, 50, 124, '#544a50', -12, 19);
    p.r(168, 46, 94, 76, '#4a4044'); block(170, 40, 30, 80, '#5e525a', 0, 23); block(200, 50, 30, 70, '#6a5c56', 0, 29); block(230, 36, 32, 84, '#564a52', 0, 31);
    // Straße
    p.r(0, 118, w, 32, '#4c4a50'); p.steine(0, 122, w, 28, '#5c5a60', 12); p.r(0, 118, w, 3, '#8a8478'); p.r(0, 128, w, 1, '#a8a49a'); p.r(0, 140, w, 1, '#a8a49a'); p.raster(0, 121, w, 4, '#1c1a20', 7);
    // dunkler Hauseingang („Höhle“)
    p.r(364, 66, 36, 54, '#2a2228'); p.ell(382, 70, 17, 12, '#2a2228'); p.r(367, 70, 30, 50, '#0e0a12'); p.ell(382, 72, 14, 9, '#0e0a12');
    wagenAussen(p, -62, 46, 112, { tuer: 66, offen: 1, fenster: [20] });
    p.r(60, 92, 3, 34, '#2a2228'); p.r(92, 92, 3, 34, '#2a2228'); p.r(54, 64, 46, 32, '#2a2228'); p.r(56, 66, 42, 28, '#e8e0c8'); p.textM(77, 69, 'STÄDTER', '#5a2a2a'); for (let i = 0; i < 5; i++) p.r(60, 77 + i * 3, 18 + (i * 9) % 16, 1, '#8a8068');
    entfaerben(g, w, t / 3, [1.02, 1, .96]);
  },

  /* ---------- Station 3: Abschied, August 1914 ---------- */
  abschied(p, g, F, G) {
    const w = 420, t = (F.wKitt ? 1 : 0) + (F.wEisen ? 1 : 0); p.verlauf(0, 0, w, 96, ['#3a2a4a', '#8a3c44', '#d8683c', '#f0a850']); p.licht(330, 82, 60, '#ffb060', .08, 5); p.kreis(330, 84, 16, '#ffd070'); for (const [x, y, b] of [[250, 40, 60], [300, 52, 90], [120, 28, 70], [30, 48, 60]]) { p.r(x, y, b, 2, '#c8604a'); p.r(x + 10, y + 2, b - 24, 1, '#e88a5a'); }
    p.poly([[0, 88], [80, 82], [180, 88], [280, 84], [420, 90], [420, 102], [0, 102]], '#4a2a3a');
    // Gleise und wartender Zug (hinten)
    p.r(0, 98, w, 22, '#3a2c34'); p.streu(0, 99, w, 20, '#5a4448', 200, 5); p.r(0, 106, w, 2, '#a08078'); p.r(0, 114, w, 2, '#b8968a');
    p.r(112, 52, 206, 54, '#5a4a3a'); p.bretter(112, 54, 206, 50, '#66543f', 8); p.r(110, 49, 210, 5, '#3a3028'); for (const x of [150, 230]) { p.r(x, 60, 44, 44, '#1e161a'); p.r(x - 2, 58, 48, 2, '#2a2228'); p.r(x - 8, 60, 7, 44, '#7a6650'); } for (let i = 126; i < 312; i += 34) { p.kreis(i, 108, 6, '#1a161c'); p.kreis(i, 108, 4, '#4a4048'); }
    // Schatten im Waggon: nur Umrisse
    for (const [x, y] of [[158, 74], [170, 70], [182, 75], [240, 72], [254, 74]]) { p.kreis(x, y, 4, '#3a2c34'); p.r(x - 5, y + 4, 11, 26, '#3a2c34'); p.r(x - 4, y - 5, 9, 2, '#4a3a40'); }
    // Bahnsteig
    p.r(0, 118, w, 32, '#6a5450'); p.steine(0, 124, w, 26, '#7a625a', 9); p.r(0, 118, w, 3, '#9a7e70'); p.raster(0, 121, w, 4, '#2a1c24', 7);
    for (const x of [100, 346]) { p.r(x, 34, 3, 86, '#2c2228'); p.r(x - 4, 28, 11, 8, '#2c2228'); p.r(x - 2, 30, 7, 5, '#ffe0a0'); } p.schild(225, 40, 'AUGUST 1914', '#e8dcc0', '#3a2a2a');
    // Bank
    p.r(286, 112, 44, 3, '#5a3a2a'); p.r(286, 104, 44, 3, '#5a3a2a'); p.r(288, 100, 2, 24, '#3a2a24'); p.r(326, 100, 2, 24, '#3a2a24'); p.r(289, 115, 2, 9, '#3a2a24');
    wagenAussen(p, -62, 46, 112, { tuer: 66, offen: 1, fenster: [20] }); entfaerben(g, w, .35 + t * .325, [1.04, 1, .95]);
  },

  /* ---------- Endstation ---------- */
  endstation(p, g, F, G) {
    const w = 320, hell = F.laterneAn; p.verlauf(0, 0, w, 88, hell ? ['#4a5a9a', '#c08098', '#ffb070', '#ffe0a0'] : ['#2a2c50', '#5a5078', '#a87888', '#d8a890']); if (hell) { p.licht(210, 82, 80, '#ffe090', .1, 6); p.kreis(210, 84, 18, '#fff0b0'); } else sterne(p, w, 40, 24, 7);
    p.r(0, 86, w, 34, hell ? '#e8b888' : '#8a7890'); p.verlauf(0, 86, w, 34, hell ? ['#f0c890', '#b09a88'] : ['#8a7890', '#5e5670']); p.poly([[0, 88], [60, 80], [130, 88]], hell ? '#7a6a80' : '#4a4460'); p.poly([[220, 90], [280, 78], [320, 84], [320, 92]], hell ? '#7a6a80' : '#4a4460');
    p.r(0, 104, 190, 16, '#4a4450'); p.streu(0, 105, 190, 14, '#6e6674', 120, 4); p.r(0, 108, 176, 2, '#a8a4b4'); p.r(0, 115, 176, 2, '#b8b4c4'); // Gleis endet
    p.r(170, 92, 6, 28, '#6a2a24'); p.r(158, 90, 30, 9, '#a83a2a'); p.r(158, 90, 30, 1, '#d86a50'); for (let i = 0; i < 4; i++) p.poly([[160 + i * 8, 99], [164 + i * 8, 90], [167 + i * 8, 90], [163 + i * 8, 99]], '#f0e8d8'); p.r(162, 99, 3, 21, '#4a1e1a'); p.r(181, 99, 3, 21, '#4a1e1a');
    p.r(0, 118, w, 32, '#6c6470'); p.steine(0, 122, w, 28, hell ? '#9a8a80' : '#787080', 5); p.r(0, 118, w, 3, '#a89ca0'); p.raster(0, 121, w, 4, '#2a2434', 7);
    // Amtshäuschen
    p.r(196, 48, 78, 72, '#7a7a86'); p.bretter(196, 50, 78, 70, '#84848f', 7); p.poly([[188, 50], [200, 34], [270, 34], [282, 50]], '#4a4a56'); p.r(188, 49, 94, 3, '#3a3a46'); p.r(210, 62, 50, 32, '#2c2c36'); p.r(212, 64, 46, 28, F.laterneAn ? '#ffe0a0' : '#4a4a58'); p.r(208, 94, 54, 4, '#a0a0ac'); p.schild(235, 38, 'AMT FÜR', '#d8d8dc', '#3a3a46'); p.schild(235, 52, 'WORTERSPARNIS', '#d8d8dc', '#3a3a46');
    // Haufen gestrichener Buchstaben
    if (!F.laterneAn) { const z = zufall(19), A = 'ABCDEFGHIKLMNORSTUWZ'; for (let i = 0; i < 20; i++) p.r(34 + i * 1.6, 119 - i, 62 - i * 3.2, 1, '#3a3648'); for (let i = 0; i < 34; i++) { const h = Math.floor(i / 9), n = [10, 9, 8, 7][h], k = i % 9; if (k >= n) continue; p.text(37 + h * 5 + k * 6 + z() * 2, 113 - h * 6 + z() * 2, A[Math.floor(z() * A.length)], ['#f4f0e4', '#c8c4c0', '#a8a4ac'][i % 3]); } }
    // Laterne
    p.r(293, 52, 3, 70, '#2c2a38'); p.r(289, 119, 11, 3, '#2c2a38'); p.poly([[287, 52], [289, 38], [300, 38], [302, 52]], F.laterneAn ? '#fff0b0' : '#5a5868'); p.r(286, 36, 17, 3, '#2c2a38'); p.r(286, 52, 17, 2, '#2c2a38'); if (F.laterneAn) p.licht(294, 46, 34, '#ffe0a0', .1);
    wagenAussen(p, -84, 46, 122, { tuer: 88, offen: 1, fenster: [16, 48] });
  }
};

/* ---------- Gegenstände (16 × 16) ---------- */
const wortkarte = (p, f) => { p.r(0, 0, 16, 16, '#e0b048'); p.r(1, 1, 14, 14, '#fff4cc'); p.r(1, 1, 14, 1, '#ffffff'); f(p); };
const DBILD = {
  fahrkarte: p => { p.r(1, 4, 14, 8, '#f0dca0'); p.r(1, 4, 14, 1, '#fff4cc'); p.r(1, 11, 14, 1, '#c8a050'); p.r(3, 6, 6, 1, '#8a3a2a'); p.r(3, 8, 8, 1, '#8a7a50'); p.kreis(12, 8, 1, '#0c1430'); },
  sardine: p => { p.ell(7, 8, 6, 3, '#8aa8c0'); p.ell(7, 7, 5, 1, '#c8dcec'); p.poly([[11, 8], [15, 4], [15, 12]], '#6a8aa4'); p.px(3, 7, '#101018'); p.r(6, 9, 4, 1, '#5a7a94'); },
  zeiger: p => { p.linie(3, 13, 12, 3, '#a83a2a', 2); p.poly([[10, 5], [14, 1], [13, 6]], '#c85a44'); p.kreis(3, 13, 2, '#7a2a1e'); p.px(3, 13, '#e8c060'); },
  fahrtenbuch: p => { p.r(2, 1, 12, 14, '#24407a'); p.r(2, 1, 2, 14, '#16294e'); p.r(5, 3, 7, 4, '#e8c060'); p.r(6, 4, 5, 1, '#24407a'); p.r(14, 2, 1, 12, '#f4ead0'); p.r(5, 10, 7, 1, '#e8c060'); },
  hut: p => { p.ell(8, 11, 7, 2, '#5a2a6a'); p.r(4, 4, 8, 7, '#6a3a7a'); p.r(4, 4, 8, 1, '#8a5a9a'); p.r(4, 9, 8, 1, '#e8c060'); p.linie(11, 8, 15, 1, '#f0e8d8', 1); p.linie(12, 7, 14, 1, '#d8a0c0', 1); },
  kuss: p => wortkarte(p, p => { p.ell(5, 6, 3, 2, '#c8344a'); p.ell(10, 6, 3, 2, '#c8344a'); p.poly([[2, 7], [13, 7], [8, 13]], '#c8344a'); p.r(3, 7, 10, 1, '#7a1a2a'); p.r(4, 5, 2, 1, '#f08a94'); }),
  wogten: p => wortkarte(p, p => { for (let i = 0; i < 3; i++) for (let x = 2; x < 14; x++) p.px(x, 5 + i * 3 + Math.round(Math.sin((x + i * 2) * .9)), ['#c89a3c', '#a87c2c', '#8a6420'][i]); p.r(5, 9, 1, 5, '#7a8a3a'); p.r(9, 10, 1, 4, '#7a8a3a'); }),
  fluegel: p => wortkarte(p, p => { for (let i = 0; i < 5; i++) { p.linie(3, 4 + i, 13 - i, 4 + i * 2, i % 2 ? '#a8c0e0' : '#6a8ac0', 1); } p.linie(3, 3, 13, 4, '#3a5a9a', 1); p.linie(3, 3, 3, 10, '#3a5a9a', 1); }),
  sieb: p => wortkarte(p, p => { p.ell(6, 8, 4, 4, '#8a90a0'); p.ell(6, 8, 3, 3, '#d0d4e0'); for (const [x, y] of [[4, 6], [6, 6], [8, 6], [4, 8], [6, 8], [8, 8], [5, 10], [7, 10]]) p.px(x, y, '#3a4050'); p.r(10, 7, 4, 2, '#7a5030'); }),
  haut: p => wortkarte(p, p => { p.ell(8, 8, 6, 5, '#e8c8a0'); p.ell(7, 7, 4, 3, '#f6e0c4'); p.linie(8, 4, 9, 9, '#a87850', 1); p.linie(9, 9, 7, 12, '#a87850', 1); }),
  alleine: p => wortkarte(p, p => { p.r(1, 12, 14, 1, '#8a8490'); p.kreis(8, 6, 1, '#2a2430'); p.r(7, 8, 3, 4, '#2a2430'); p.r(10, 12, 4, 1, '#c8c0b0'); }),
  kitt: p => wortkarte(p, p => { p.r(4, 5, 8, 8, '#8a90a0'); p.r(4, 5, 8, 1, '#c8ccd8'); p.r(3, 4, 10, 1, '#5a6070'); p.r(5, 7, 6, 3, '#e8e0c8'); p.ell(8, 3, 3, 1, '#d8d0b8'); }),
  eisen: p => wortkarte(p, p => { p.linie(3, 13, 11, 4, '#4a4e5c', 2); p.linie(11, 4, 13, 6, '#4a4e5c', 2); p.linie(3, 12, 10, 4, '#8a90a4', 1); p.r(2, 12, 3, 2, '#2a2c38'); }),
  taschentuch: p => { p.poly([[2, 4], [13, 2], [14, 12], [4, 14]], '#f4f0e8'); p.linie(2, 4, 13, 2, '#c8c0b0'); p.linie(4, 14, 14, 12, '#c8c0b0'); p.r(9, 9, 3, 2, '#8a5a9a'); p.linie(5, 5, 7, 12, '#dcd6ca'); },
  blatt: p => { p.r(3, 1, 10, 14, '#e8dcc0'); p.r(3, 1, 10, 1, '#fff8e4'); for (let i = 0; i < 5; i++) { p.r(5, 3 + i * 2 + (i > 2 ? 1 : 0), 6 - i % 2, 1, '#5a4a4a'); } p.r(12, 13, 1, 2, '#a89878'); },
  schluessel: p => { p.ring(4, 6, 2, '#e8c060'); p.kreis(4, 6, 1, '#7a5a1a'); p.r(6, 6, 8, 1, '#e8c060'); p.r(11, 7, 1, 2, '#e8c060'); p.r(13, 7, 1, 3, '#e8c060'); },
  kindergedicht: p => { p.poly([[2, 3], [12, 1], [14, 13], [4, 15]], '#fff8e4'); for (let i = 0; i < 4; i++) p.linie(4 + i * .3, 5 + i * 2, 11 + i * .3, 4 + i * 2, '#3a5a9a'); p.linie(3, 12, 13, 4, '#c8342a', 1); p.linie(4, 5, 13, 11, '#c8342a', 1); }
};
/* Der Revisor trägt seinen riesigen Radiergummi */
function radiergummi(p, x, y, d) { const X = d < 0 ? x - 20 : x + 7; p.r(X, y - 33, 13, 9, '#d85a6a'); p.r(X, y - 33, 13, 2, '#f08a94'); p.r(X, y - 26, 13, 5, '#4a7ab0'); p.r(X, y - 26, 13, 1, '#7aa8d8'); }
