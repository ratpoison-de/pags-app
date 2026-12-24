/* Das Foto – Bilder der Räume und Gegenstände (alles im Code gezeichnet)
   Gestaltungsregel: Das Spiel zeigt keine Gewalt und keine Lagerszenen. Dargestellt wird eine Ausstellung über den Roman. */
'use strict';
const SEP = ['#f0e2c4', '#d8c098', '#a88a5c', '#6e5434', '#3a2a1c'];
const farbSep = (c, t = 1) => { const [r, g, b] = rgb(c), l = (r * .3 + g * .55 + b * .15) / 255; return misch(c, misch('#2e2014', '#f4e6c8', l), t); };
/* Das Foto der drei Freunde, Grundgröße 64 × 46. stufe 0 bis 4: so weit ist es schon entwickelt */
function fotoBild(p, x, y, s = 1, stufe = 4) {
  const g = p.g; g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s); const q = new Maler(g);
  q.r(0, 0, 64, 46, '#fbf4e2'); const a = [0, .22, .5, .8, 1][stufe]; if (a) { g.globalAlpha = a; q.r(2, 2, 60, 42, '#e6d3ac'); for (let i = 0; i < 24; i++) q.r(2, 2 + i, 60, 1, misch('#f0e4c8', '#d8c29a', i / 24));
    if (stufe > 0) { q.ring(17, 16, 12, '#8a6c44'); q.ring(17, 16, 11, '#b0925e'); for (let i = 0; i < 12; i++) { const w = i / 12 * Math.PI * 2; q.linie(17, 16, 17 + Math.cos(w) * 11, 16 + Math.sin(w) * 11, '#b89a68'); q.r(16 + Math.cos(w) * 12, 15 + Math.sin(w) * 12, 3, 2, '#6e5434'); } q.linie(17, 16, 11, 34, '#7a5c38'); q.linie(17, 16, 23, 34, '#7a5c38'); q.r(2, 33, 60, 11, '#c0a272'); q.r(2, 33, 60, 1, '#a88a5c'); }
    if (stufe > 1) { const kind = (kx, o) => { q.r(kx - 4, 30, 9, 11, o.kleid); q.r(kx - 4, 30, 1, 11, dunkler(o.kleid, .25)); q.r(kx - 3, 41, 3, 3, '#8a6c48'); q.r(kx + 1, 41, 3, 3, '#8a6c48'); q.r(kx - 3, 21, 7, 8, '#ecd4a8'); q.r(kx - 2, 29, 5, 1, '#d8bc8c'); if (o.art === 'kappe') { q.r(kx - 4, 18, 9, 3, '#5a4228'); q.r(kx - 3, 17, 7, 1, '#6e5434'); q.r(kx + 2, 20, 4, 1, '#3a2a1c'); } if (o.art === 'zopf') { q.r(kx - 4, 18, 9, 4, '#4a3420'); q.r(kx - 5, 21, 2, 10, '#4a3420'); q.r(kx + 4, 21, 2, 10, '#4a3420'); q.px(kx - 5, 31, '#f0e2c4'); q.px(kx + 5, 31, '#f0e2c4'); } if (o.art === 'scheitel') { q.r(kx - 4, 18, 9, 3, '#b89458'); q.r(kx - 4, 20, 2, 3, '#b89458'); q.r(kx + 4, 20, 1, 3, '#b89458'); } if (stufe > 2) { q.px(kx - 1, 24, '#3a2a1c'); q.px(kx + 2, 24, '#3a2a1c'); q.r(kx - 1, 26, 4, 1, '#8a4a34'); q.px(kx - 2, 25, '#d8a884'); q.px(kx + 3, 25, '#d8a884'); } }; q.r(29, 31, 28, 3, '#9a7a4e'); kind(32, { kleid: '#7a5c3c', art: 'kappe' }); kind(43, { kleid: '#d8c094', art: 'zopf' }); kind(54, { kleid: '#a08050', art: 'scheitel' }); }
    g.globalAlpha = 1; } q.r(0, 0, 64, 1, '#fffaf0'); q.r(0, 45, 64, 1, '#cbb88e'); q.r(63, 0, 1, 46, '#cbb88e'); g.restore();
}
/* Dunkelheit mit Lichtkreis um die Figur */
function dunkelheit(g, w, cx, cy, r) { g.save(); for (const [k, a] of [[1.55, .3], [1.25, .26], [1, .22]]) { g.fillStyle = `rgba(6,8,26,${a})`; g.beginPath(); g.rect(0, 0, w, 150); if (r) g.arc(Math.round(cx), Math.round(cy), Math.round(r * k), 0, 7); g.fill('evenodd'); } g.restore(); }
const museumWand = (p, w, c = '#d8d2c4', b = '#8a6a48') => { p.r(0, 0, w, 150, c); p.verlauf(0, 0, w, 24, [dunkler(c, .28), dunkler(c, .1), c]); p.r(0, 6, w, 2, '#3a3a40'); for (let x = 30; x < w; x += 62) { p.r(x, 8, 5, 5, '#2a2a30'); p.r(x + 1, 12, 3, 1, '#fff4d0'); p.poly([[x + 1, 13], [x + 4, 13], [x + 26, 80], [x - 21, 80]], 'rgba(255,248,220,.10)'); } p.r(0, 114, w, 5, dunkler(c, .2)); p.r(0, 114, w, 1, heller(c, .3)); p.r(0, 118, w, 32, b); p.dielen(0, 119, w, 31, b, 6, 3); p.raster(0, 119, w, 3, dunkler(b, .5), 7); };
const raumTuer = (p, x, t, c = '#4a5a68', o = {}) => { p.tuer(x, 62, 28, 57, c, Object.assign({ rahmen: '#2e3238', glas: '#b8ccd4' }, o)); p.schild(x + 14, 50, t, '#fbf6e8', '#3a3026'); };
const rahmenBild = (p, x, y, b, h, f) => { p.r(x - 3, y - 3, b + 6, h + 6, '#5a4028'); p.r(x - 2, y - 2, b + 4, h + 4, '#8a6640'); p.r(x, y, b, h, '#f4ecd8'); if (f) f(p, x, y, b, h); };
const textzeilen = (p, x, y, b, n, c = '#8a8070', seed = 3) => { const z = zufall(seed); for (let i = 0; i < n; i++) p.r(x, y + i * 3, Math.round(b * (.6 + z() * .4)), 1, c); };
const silhouette = (p, x, y, art, c = '#4a3a2c') => { /* Figur als flacher Umriss auf einem Sockel */ p.r(x - 13, y, 26, 14, '#ece4d0'); p.r(x - 13, y, 26, 1, '#ffffff'); p.r(x + 10, y, 3, 14, '#c8bea4'); p.kreis(x, y - 34, 6, c); p.r(x - 7, y - 27, 14, 15, c); p.r(x - 5, y - 13, 4, 13, c); p.r(x + 1, y - 13, 4, 13, c); if (art === 'leo') { p.r(x - 7, y - 40, 13, 3, c); p.r(x + 3, y - 38, 7, 2, c); } if (art === 'elsa') { p.poly([[x - 7, y - 16], [x + 7, y - 16], [x + 10, y - 6], [x - 10, y - 6]], c); p.r(x - 9, y - 35, 3, 13, c); p.r(x + 6, y - 35, 3, 13, c); } if (art === 'max') { p.r(x - 6, y - 41, 12, 4, c); p.r(x - 10, y - 26, 3, 12, c); } };
/* vereinfachte Europakarte: Länge −11…26, Breite 44…60 */
const KARTE = { x: 62, y: 24, b: 226, h: 82 }; const kpos = (l, b) => [KARTE.x + (l + 11) / 37 * KARTE.b, KARTE.y + (60 - b) / 16 * KARTE.h];
const ORTE = { england: kpos(-.1, 51.5), prag: kpos(13.4, 50.9), wien: kpos(17.2, 47.6), muenchen: kpos(10.8, 47.4), theresienstadt: kpos(13.2, 52.9), auschwitz: kpos(20.8, 50.9) };
function europa(p) {
  const K = KARTE; p.r(K.x - 4, K.y - 4, K.b + 8, K.h + 8, '#3a3026'); p.r(K.x - 2, K.y - 2, K.b + 4, K.h + 4, '#c8a868'); p.r(K.x, K.y, K.b, K.h, '#9fbccb'); const land = '#eadfc4', rand = '#b8a888', P = L => { const Q = L.map(q => kpos(q[0], q[1])).map(([x, y]) => [Math.max(K.x, Math.min(K.x + K.b, x)), Math.max(K.y, Math.min(K.y + K.h, y))]); p.poly(Q.map(([x, y]) => [x + 1, y + 1]), rand); p.poly(Q, land); };
  P([[-5.7, 50.1], [-3.5, 50.3], [1.4, 51.2], [.4, 52.9], [-.2, 54], [-1.6, 55.6], [-2, 57.6], [-3.1, 58.6], [-5, 58.5], [-5.6, 56.5], [-4.8, 54.8], [-3, 54], [-4.5, 53], [-5.2, 51.9], [-3, 51.4]]); P([[-10, 51.6], [-6.2, 52.2], [-6, 54], [-7.5, 55.3], [-10, 54.2]]);
  P([[-4.7, 48.4], [-1.5, 48.7], [-1.6, 49.7], [.2, 49.6], [1.6, 50.7], [3.5, 51.4], [4.8, 53], [7, 53.5], [8.6, 54], [8.2, 56.8], [10.5, 57.7], [10.5, 55.5], [11, 54.2], [14.2, 54], [18.5, 54.7], [21, 55.3], [21.5, 57.5], [24, 57], [24, 59.4], [26, 59.6], [26, 44], [15, 44], [12.4, 45.4], [12, 44], [-1.2, 44], [-1.2, 46], [-2.5, 47.4]]); P([[10, 60], [11, 59], [12.6, 55.8], [14.3, 55.5], [16.6, 57], [18.6, 60]]);
  p.streu(K.x, K.y, K.b, K.h, 'rgba(120,100,70,.35)', 260, 5); for (const [i, t, dx, dy] of [['england', 'ENGLAND', -18, 7], ['prag', 'PRAG', -20, -2], ['wien', 'WIEN', 5, 2], ['muenchen', 'MÜNCHEN', -20, 5], ['theresienstadt', 'THERESIENSTADT', -28, -9], ['auschwitz', 'AUSCHWITZ', -14, 5]]) { const [x, y] = ORTE[i]; p.kreis(x, y, 2, '#3a3026'); p.px(x, y, '#ffffff'); p.text(x + dx, y + dy, t, '#3a3026'); }
}
function faden(p, L, c) { for (let i = 0; i < L.length - 1; i++) { const [a, b] = ORTE[L[i]], [x, y] = ORTE[L[i + 1]]; p.linie(a, b + 1, x, y + 1, 'rgba(30,20,10,.35)'); p.linie(a, b, x, y, c, 2); } L.forEach(i => { p.kreis(ORTE[i][0], ORTE[i][1], 2, c); p.px(ORTE[i][0] - 1, ORTE[i][1] - 1, '#ffffff'); }); }
const riesenrad = (p, x, y, r, t = 0, an) => { p.linie(x, y, x - r * .5, y + r * 1.35, '#5a3a34', 2); p.linie(x, y, x + r * .5, y + r * 1.35, '#5a3a34', 2); p.ring(x, y, r, '#a8483a', 2); p.ring(x, y, r * .8, '#c86a54'); for (let i = 0; i < 12; i++) { const w = i / 12 * Math.PI * 2 + t; p.linie(x, y, x + Math.cos(w) * r, y + Math.sin(w) * r, '#b87a68'); } for (let i = 0; i < 12; i++) { const w = i / 12 * Math.PI * 2 + t, gx = x + Math.cos(w) * r, gy = y + Math.sin(w) * r; p.r(gx - 3, gy, 7, 5, '#a83a2e'); p.r(gx - 3, gy, 7, 1, '#d86a54'); p.r(gx - 2, gy + 1, 2, 2, an ? '#ffe9a8' : '#4a2420'); p.r(gx + 1, gy + 1, 2, 2, an ? '#ffe9a8' : '#4a2420'); } p.kreis(x, y, 2, '#3a2420'); };

const BILDER = {
  /* ---------- Foyer ---------- */
  foyer(p, g, F, G) {
    const w = 480; museumWand(p, w, '#ddd6c6', '#8a6a4a');
    // Eingang: Glastür, draußen Schnee
    p.r(6, 34, 44, 86, '#2e3238'); p.verlauf(9, 37, 38, 82, G.kap === 5 ? ['#7ab4e4', '#b8dcf4', '#f0f8ff'] : ['#101a34', '#2a3a5c', '#5a6a88']); p.r(27, 37, 2, 82, '#2e3238'); p.r(9, 104, 38, 15, '#e8eef6'); p.r(24, 80, 2, 8, '#c8a050'); p.r(30, 80, 2, 8, '#c8a050'); p.schild(28, 24, 'EINGANG', '#fbf6e8', '#3a3026');
    // Rückwand am Empfang
    p.r(66, 26, 74, 30, '#5a2f2a'); p.textM(103, 31, 'KLEINES MUSEUM', '#f4e6c8'); p.textM(103, 40, 'GESCHICHTE UND', '#d8c098'); p.textM(103, 47, 'GESCHICHTEN', '#d8c098');
    // leerer Rahmen in der Mitte
    p.r(166, 26, 92, 62, '#5a4028'); p.r(168, 28, 88, 58, '#8a6640'); p.r(172, 32, 80, 50, '#b8b0a0'); p.raster(172, 32, 80, 50, '#a89f8c', 5); p.textM(212, 53, 'HIER FEHLT ETWAS', '#6a6254'); p.schild(212, 94, 'DREI FREUNDE, DREI WEGE', '#fbf6e8', '#5a2f2a');
    raumTuer(p, 282, 'SAAL', '#6a3a34'); raumTuer(p, 378, 'AUSSTELLUNG', '#4a5a68', { offen: !!F.licht, innen: '#e8dcc0' }); raumTuer(p, 438, 'MAGAZIN', '#6a5a44');
    // Pflanze
    p.r(262, 106, 12, 13, '#a85a3a'); p.r(262, 106, 12, 2, '#c87a54'); for (const [a, b] of [[-8, -16], [-3, -24], [4, -22], [9, -13], [0, -14]]) p.linie(268, 106, 268 + a, 106 + b, '#3f7a4a', 2);
  },

  /* ---------- Magazin ---------- */
  magazin(p, g, F, G) {
    p.r(0, 0, 320, 150, '#6a6058'); p.ziegel(0, 0, 320, 118, '#7a6e62', '#5e544a', 14, 7); p.r(0, 0, 320, 8, '#4a443e'); p.r(0, 118, 320, 32, '#5a5450'); p.fliesen(0, 118, 320, 32, '#66605a', '#5c5650', 16); p.r(0, 117, 320, 2, '#3a3632'); raumTuer(p, 8, 'FOYER', '#6a5a44'); raumTuer(p, 284, 'LABOR', '#7a2a2a', { glas: '#c83a34' });
    // Regal
    p.r(48, 22, 126, 98, '#4a3a2c'); for (const y of [22, 50, 78, 106]) { p.r(46, y, 130, 4, '#8a6a48'); p.r(46, y, 130, 1, '#b08c62'); } for (const x of [46, 110, 173]) p.r(x, 20, 3, 100, '#6a5038');
    const kiste = (x, y, b, h, c, t) => { p.r(x, y, b, h, c); p.r(x, y, b, 1, heller(c, .3)); p.r(x + b - 2, y, 2, h, dunkler(c, .25)); if (t) { const tb = p.textBreite(t) + 4; p.r(x + b / 2 - tb / 2, y + h / 2 - 4, tb, 8, '#f4ecd8'); p.textM(x + b / 2, y + h / 2 - 2, t, '#3a3026'); } };
    kiste(52, 60, 24, 18, '#a8845a'); kiste(80, 56, 28, 22, '#8a7a9a', 'STOFF'); kiste(116, 64, 20, 14, '#6a8a7a'); kiste(140, 60, 30, 18, '#a8845a', 'RAHMEN'); kiste(52, 88, 30, 18, '#7a8aa0', 'LEIM'); kiste(140, 90, 30, 16, '#a8845a', 'NÄGEL'); p.r(118, 30, 50, 20, '#8a7a5a');
    // Werkbank
    p.r(186, 92, 86, 6, '#a87c4c'); p.r(186, 92, 86, 1, '#d0a470'); p.r(190, 98, 5, 22, '#7a5634'); p.r(263, 98, 5, 22, '#7a5634'); p.r(186, 24, 86, 40, '#8a7458'); for (const [x, y, c] of [[196, 32, '#a8b0bc'], [208, 30, '#c86a4a'], [222, 34, '#a8b0bc'], [236, 30, '#5a7aa0'], [250, 33, '#a8b0bc']]) { p.r(x, y, 3, 16, c); p.r(x - 2, y + 14, 7, 6, '#4a3a2c'); } p.r(258, 78, 12, 14, '#c8ccd4'); p.r(258, 78, 12, 2, '#eef0f4');
  },

  /* ---------- Raum 1936 ---------- */
  raum36(p, g, F, G) {
    const w = 420; museumWand(p, w, '#ecd9b0', '#9a744c'); raumTuer(p, 10, 'FOYER', '#4a5a68'); raumTuer(p, 380, '1938', '#4a5a68');
    // Wandgemälde Prater
    p.r(48, 22, 124, 80, '#6a4a30'); p.verlauf(50, 24, 120, 60, ['#8fbad0', '#c8dcd0', '#f4e0b0']); p.wolke(150, 34, '#ffffff', .7); p.r(50, 82, 120, 18, '#7a9a5a'); for (const [x, s] of [[56, .7], [160, .8], [146, .5]]) p.baum(x, 98, s, '#5a8a4a'); p.r(112, 72, 34, 20, '#d8b888'); p.poly([[108, 74], [129, 62], [150, 74]], '#a84a3a'); p.r(124, 80, 9, 12, '#6a4a30'); p.schild(110, 106, 'PRATER 1936', '#fbf6e8', '#5a3a24');
    // Tisch mit Torte
    p.r(318, 96, 46, 4, '#f4f0e4'); p.r(318, 100, 46, 6, '#e0d8c4'); p.r(324, 106, 4, 14, '#8a6a48'); p.r(354, 106, 4, 14, '#8a6a48'); rahmenBild(p, 309, 30, 60, 34, (q, x, y) => { q.textM(x + 30, y + 5, 'LEO WIRD NEUN', '#8a3a2e'); textzeilen(q, x + 8, y + 14, 44, 6); });
  },

  /* ---------- Raum 1938 ---------- */
  raum38(p, g, F, G) {
    const w = 420; museumWand(p, w, '#b4bab4', '#6e675e'); raumTuer(p, 10, '1936', '#4a5a68'); raumTuer(p, 380, 'DREI WEGE', '#4a5a68');
    // Zeitleiste
    p.r(50, 26, 190, 4, '#3a3a40'); p.r(50, 72, 190, 3, '#3a3a40'); for (let i = 0; i < 5; i++) { const x = 53 + i * 38; if (fertig('zeitstrahl')) { p.r(x, 32, 32, 36, '#fbf6e8'); p.r(x, 32, 32, 9, '#5a2f2a'); p.textM(x + 16, 34, ['1933', '1935', '3/1938', '11/1938', '1939'][i], '#ffffff'); textzeilen(p, x + 4, 45, 24, 7, '#8a8070', i + 2); } else { p.r(x, 32, 32, 36, '#9aa09a'); p.r(x + 1, 33, 30, 34, '#a8aea8'); p.kreis(x + 16, 36, 1, '#4a4a50'); } } p.schild(145, 82, 'WAS GESCHAH WANN?', '#fbf6e8', '#3a3a40');
    // Fotos an der Wand (nur Umrisse)
    rahmenBild(p, 262, 28, 40, 30, (q, x, y) => { q.verlauf(x, y, 40, 30, ['#a8a298', '#d0c8b8']); q.r(x + 3, y + 8, 9, 22, '#6a665e'); q.r(x + 14, y + 4, 11, 26, '#7a756c'); q.r(x + 27, y + 10, 10, 20, '#625e56'); for (const [a, b] of [[5, 11], [9, 11], [17, 8], [21, 8], [29, 14], [33, 14]]) q.r(x + a, y + b, 2, 3, '#d8d0b8'); }); p.schild(282, 66, 'WIEN 1938', '#fbf6e8', '#3a3a40');
  },

  /* ---------- Drei Wege ---------- */
  wege(p, g, F, G) {
    const w = 420; museumWand(p, w, '#46587a', '#6a5a4c'); raumTuer(p, 10, '1938', '#6a7684'); raumTuer(p, 384, 'SCHREIBEN', '#6a7684'); p.tuer(330, 62, 26, 57, '#24304c', { rahmen: '#1a2236' }); p.schild(343, 50, 'STILLE', '#d8e0f0', '#24304c'); europa(p); if (F.garnDran) { faden(p, ['wien', 'england'], '#c8443a'); faden(p, ['wien', 'prag', 'theresienstadt', 'auschwitz'], '#3a6ac0'); faden(p, ['wien', 'muenchen', 'auschwitz'], '#4a9a5a'); }
  },

  /* ---------- Schreibwerkstatt ---------- */
  schreib(p, g, F, G) {
    museumWand(p, 320, '#d8c4a8', '#8a5f3e'); raumTuer(p, 10, 'DREI WEGE', '#4a5a68'); p.fenster(258, 34, 36, 44, { glas: ['#16203c', '#3a4a6a'], rahmen: '#f0e8d8' }); p.regal(212, 30, 34, 4, 18, '#7a5636', 9);
    // Pinnwand Themen
    p.r(54, 24, 78, 56, '#6a4a30'); p.r(56, 26, 74, 52, '#c89a62'); p.raster(56, 26, 74, 52, '#b88a54', 4); const T = ['FREUNDSCHAFT', 'AUSGRENZUNG', 'MUT', 'VERANTWORTUNG']; T.forEach((t, i) => { const y = 29 + i * 12, b = p.textBreite(t) + 5; p.r(60, y, b, 9, ['#ffe9a8', '#f4c8b8', '#c8e4b8', '#c8d8f0'][i]); p.text(62, y + 2, t, '#3a2a1c'); p.px(61, y, '#c8342a'); if (fertig('themen')) { p.r(64 + b, y + 1, 64 - b, 7, '#fbf6e8'); textzeilen(p, 66 + b, y + 2, 58 - b, 2, '#8a8070', i + 4); } });
    // Schreibtisch
    p.r(146, 92, 84, 5, '#8a5a34'); p.r(146, 92, 84, 1, '#b8845a'); p.r(150, 97, 5, 23, '#6a4226'); p.r(221, 97, 5, 23, '#6a4226'); p.r(196, 97, 25, 15, '#7a4c2c'); p.r(206, 103, 5, 2, '#d8b060'); p.licht(166, 80, 40, '#ffe0a0', .07);
  },

  /* ---------- Raum der Stille ---------- */
  stille(p, g, F, G) {
    p.verlauf(0, 0, 320, 118, ['#0e1428', '#1a2442', '#28365c']); p.r(0, 118, 320, 32, '#1c2236'); p.dielen(0, 118, 320, 32, '#222a42', 7, 5); p.r(0, 117, 320, 1, '#3a4870'); p.tuer(12, 62, 26, 57, '#24304c', { rahmen: '#0e1428' });
    // Lichtpunkte in der Wand
    const z = zufall(77); for (let i = 0; i < 150; i++) { const x = 60 + z() * 250, y = 12 + z() * 66; p.px(x, y, z() > .6 ? '#ffe9b8' : '#8a94b8'); }
    // Tafel Külsheim
    p.r(236, 60, 64, 44, '#0e1428'); p.r(238, 62, 60, 40, '#d8d2c0'); p.textM(268, 66, 'KÜLSHEIM', '#2a3050'); textzeilen(p, 244, 76, 48, 8, '#6a6a7a', 6); p.r(266, 104, 4, 16, '#0e1428');
    // Bank
    p.r(74, 106, 58, 4, '#4a5678'); p.r(74, 106, 58, 1, '#7a88b0'); p.r(80, 110, 4, 12, '#36405e'); p.r(122, 110, 4, 12, '#36405e');
    // Tisch
    p.r(156, 100, 52, 4, '#c8c0ac'); p.r(156, 100, 52, 1, '#f0ead8'); p.r(162, 104, 40, 18, '#8a8474'); p.r(162, 104, 40, 2, '#6a6456'); if (F.kerzeAn) p.licht(182, 88, 70, '#ffb860', .08, 6);
  },

  /* ---------- Fotolabor ---------- */
  labor(p, g, F, G) {
    p.r(0, 0, 320, 150, '#3a1014'); p.r(0, 0, 320, 118, '#4a161a'); for (let i = 0; i < 320; i += 16) for (let j = 40; j < 118; j += 12) p.r(i + ((j / 12 | 0) % 2) * 8, j, 15, 11, '#541a1e'); p.r(0, 38, 320, 2, '#6a2428'); p.r(0, 118, 320, 32, '#2a0c10'); p.fliesen(0, 118, 320, 32, '#30100f', '#280a0d', 14); p.tuer(12, 62, 26, 57, '#5a1a1e', { rahmen: '#1e080a' });
    p.r(150, 6, 20, 8, '#1e080a'); p.r(153, 13, 14, 6, '#ff5a40'); p.licht(160, 18, 90, '#ff3020', .07, 6);
    // Plakat
    p.r(50, 26, 52, 52, '#7a2a2a'); p.r(52, 28, 48, 48, '#c86a54'); p.textM(76, 31, 'FOTO', '#3a0c0e'); ['1 LICHT', '2 ???', '3 ???', '4 ???', '5 WASSER'].forEach((t, i) => p.text(57, 40 + i * 7, t, '#4a1214'));
    // Tisch mit Schalen
    p.r(116, 92, 190, 5, '#6a2a2a'); p.r(116, 92, 190, 1, '#9a4a44'); p.r(120, 97, 182, 23, '#3a1214'); for (const x of [166, 212, 258]) { p.r(x, 86, 38, 7, '#8a3a34'); p.r(x + 1, 86, 36, 2, F.laborVoll ? '#e8a890' : '#5a2020'); } ['A', 'B', 'C'].forEach((t, i) => p.textM(185 + i * 46, 100, t, '#c86a54'));
    // Vergrößerer
    p.r(124, 88, 34, 4, '#2a0a0c'); p.r(126, 44, 4, 46, '#2a0a0c'); p.r(126, 48, 22, 12, '#4a1a1c'); p.poly([[132, 60], [148, 60], [144, 68], [136, 68]], '#2a0a0c'); if (F.negativDrin) p.poly([[137, 68], [143, 68], [154, 88], [126, 88]], 'rgba(255,190,150,.25)');
    // Leine
    p.linie(176, 34, 310, 30, '#a85a4a'); for (const x of [196, 232, 268, 298]) p.r(x, 31, 2, 5, '#c87a5a');
  },

  /* ---------- Saal ---------- */
  saal(p, g, F, G) {
    const w = 420; p.r(0, 0, w, 150, '#e8dcc4'); p.verlauf(0, 0, w, 30, ['#b8a888', '#d8caac', '#e8dcc4']); for (const x of [24, 356]) { p.fenster(x, 26, 40, 60, { glas: ['#a8cce8', '#f4f8ff'], rahmen: '#ffffff' }); p.licht(x + 20, 56, 50, '#ffffff', .06); }
    p.r(84, 14, 252, 104, '#7a3a34'); for (let i = 0; i < 252; i += 9) { p.r(84 + i, 14, 3, 104, '#8a4640'); p.r(88 + i, 14, 1, 104, '#662c28'); } p.r(80, 10, 260, 6, '#c8a050'); p.r(128, 26, 164, 82, '#f4ecd8'); p.r(126, 24, 168, 2, '#c8a050'); p.r(126, 108, 168, 2, '#c8a050'); p.textM(210, 30, 'DREI FREUNDE, DREI WEGE', '#5a2f2a'); p.textM(210, 100, '27. JANUAR', '#8a7a5c');
    p.r(60, 112, 300, 10, '#a87c4c'); p.dielen(60, 112, 300, 10, '#b88a58', 5, 4); p.r(0, 118, w, 32, '#8a6a4a'); p.dielen(0, 122, w, 28, '#94724e', 6, 7);
    if (F.fotoHaengt) { p.r(172, 38, 76, 58, '#5a4028'); p.r(174, 40, 72, 54, '#8a6640'); fotoBild(p, 178, 44, 1, 4); } else { p.r(172, 38, 76, 58, '#5a4028'); p.r(174, 40, 72, 54, '#8a6640'); p.r(178, 44, 64, 46, '#d8d0bc'); }
  }
};

const DBILD = {
  taschenlampe: p => { p.r(2, 6, 8, 5, '#3a3a44'); p.r(2, 6, 8, 1, '#6a6a78'); p.poly([[10, 5], [14, 3], [14, 13], [10, 11]], '#c8a050'); p.r(14, 4, 1, 8, '#fff4c0'); p.r(5, 5, 2, 1, '#c8443a'); },
  sicherung: p => { p.r(5, 2, 6, 3, '#c8a050'); p.r(4, 5, 8, 7, '#f0ece0'); p.r(4, 5, 1, 7, '#c8c0b0'); p.r(6, 12, 4, 2, '#c8a050'); p.r(7, 7, 2, 3, '#3a6a9a'); },
  schilder: p => { for (const [x, y, c] of [[2, 3, '#f4c8b8'], [4, 6, '#c8d8f0'], [6, 9, '#c8e4b8']]) { p.r(x, y, 9, 4, c); p.r(x, y, 9, 1, '#ffffff'); p.r(x + 2, y + 2, 5, 1, '#4a4a50'); } },
  negativ: p => { p.r(2, 3, 12, 10, '#1a1420'); p.r(3, 4, 10, 8, '#5a4a6a'); p.kreis(6, 7, 2, '#8a7a9a'); p.r(9, 6, 1, 5, '#c8b8d8'); p.r(11, 7, 1, 4, '#c8b8d8'); p.r(2, 3, 12, 1, '#8a8a9a'); },
  tee: p => { p.r(4, 3, 7, 11, '#3a6a8a'); p.r(4, 3, 2, 11, '#6a9ab8'); p.r(4, 2, 7, 2, '#d8dce4'); p.r(11, 6, 2, 5, '#d8dce4'); p.r(6, 0, 1, 2, '#e8eef4'); p.r(9, 0, 1, 1, '#e8eef4'); },
  tafeln: p => { for (let i = 0; i < 3; i++) { p.r(2 + i * 2, 3 + i * 3, 10, 6, '#fbf6e8'); p.r(2 + i * 2, 3 + i * 3, 10, 2, '#5a2f2a'); p.r(4 + i * 2, 7 + i * 3, 6, 1, '#8a8070'); } },
  garn: p => { for (const [x, c] of [[1, '#c8443a'], [6, '#3a6ac0'], [11, '#4a9a5a']]) { p.r(x, 4, 4, 1, '#c8a878'); p.r(x, 5, 4, 6, c); p.r(x, 5, 1, 6, heller(c, .3)); p.r(x, 11, 4, 1, '#c8a878'); } },
  entwickler: p => flasche(p, '#c8862a', 'A'), stoppbad: p => flasche(p, '#4a8a9a', 'B'), fixierer: p => flasche(p, '#7a5aa0', 'C'),
  hoelzer: p => { p.r(3, 4, 10, 8, '#3a6aa0'); p.r(3, 4, 10, 2, '#e8dcc0'); p.r(4, 8, 8, 3, '#f4c840'); p.r(3, 11, 10, 1, '#6a3a24'); p.linie(9, 3, 14, 1, '#e8c890'); p.px(14, 1, '#c8342a'); },
  stein: p => { p.ell(8, 10, 5, 3, '#8a8a92'); p.ell(7, 9, 3, 2, '#b0b0b8'); },
  foto: p => { p.r(1, 2, 14, 11, '#fbf4e2'); p.r(2, 3, 12, 9, '#d8c098'); p.ring(5, 6, 2, '#8a6c44'); for (const x of [8, 10, 12]) { p.r(x, 7, 1, 1, '#ecd4a8'); p.r(x, 8, 1, 3, '#6e5434'); } },
  buch: p => { p.r(3, 1, 10, 14, '#3a5a8a'); p.r(3, 1, 2, 14, '#24385a'); p.kreis(9, 6, 3, '#f0c870'); p.r(6, 11, 6, 1, '#f4ecd8'); p.r(13, 2, 1, 12, '#f4ecd8'); }
};
function flasche(p, c, t) { p.r(6, 1, 4, 2, '#2a2a30'); p.r(6, 3, 4, 2, dunkler(c, .2)); p.r(4, 5, 8, 10, c); p.r(4, 5, 2, 10, heller(c, .25)); p.r(5, 8, 6, 5, '#fbf6e8'); p.text(7, 8, t, '#2a2a30'); }
const flascheGross = (p, x, y, c, t) => { p.r(x + 4, y, 5, 3, '#2a2a30'); p.r(x + 4, y + 3, 5, 3, dunkler(c, .2)); p.r(x, y + 6, 13, 16, c); p.r(x, y + 6, 3, 16, heller(c, .25)); p.r(x + 2, y + 11, 9, 7, '#fbf6e8'); p.text(x + 5, y + 12, t, '#2a2a30'); };
