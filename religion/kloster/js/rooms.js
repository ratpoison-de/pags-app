/* Abtei Taubenbrunn – Hintergründe der Räume. Jede Funktion bekommt (p, g, t, F): Zeichner, Kontext, Tageszeit, Spielmarken */
'use strict';
const ART = {};

ART.pforte = (p, g, t, F) => {
  p.sky(t, 82);
  if (t === 'day') { p.cloud(60, 20); p.cloud(230, 30); }
  p.hills(58, t === 'night' ? '#141c24' : PAL.gr2, t === 'night' ? '#101820' : PAL.gr1);
  // Kirchturm hinter der Mauer
  p.r(214, 18, 22, 60, PAL.st3); p.r(214, 18, 4, 60, PAL.st2); p.poly([[211, 20], [225, 0], [239, 20]], PAL.rf2); p.cross(225, -6, 7, PAL.gold);
  p.arch(220, 30, 10, 14, PAL.ink); p.circ(225, 52, 4, PAL.st2); p.r(225, 49, 1, 3, PAL.ink);
  p.poly([[40, 48], [110, 30], [180, 48]], PAL.rf1); p.r(52, 46, 116, 24, PAL.st4);
  for (let i = 60; i < 160; i += 18) p.window(i, 52, 6, 12, t === 'night' || t === 'eve' ? PAL.gold : PAL.blue);
  // Mauer
  p.bricks(0, 66, 320, 54, PAL.st3, PAL.st2, 12, 6, PAL.st4);
  p.r(0, 63, 320, 4, PAL.st5); p.r(0, 119, 320, 1, PAL.st1);
  // Tor
  p.archFrame(134, 66, 52, 54, PAL.st5, 4);
  if (F.torOffen) { p.arch(134, 66, 52, 54, PAL.gr3); p.r(134, 100, 52, 20, PAL.st4); p.r(134, 92, 52, 8, PAL.gr2); p.r(134, 66, 8, 54, PAL.wd3); p.r(178, 66, 8, 54, PAL.wd3); }
  else { p.arch(134, 66, 52, 54, PAL.wd3); for (let i = 137; i < 186; i += 5) p.r(i, 68, 1, 52, PAL.wd2); p.r(159, 68, 2, 52, PAL.ink2); p.r(134, 82, 52, 2, PAL.ink2); p.r(134, 106, 52, 2, PAL.ink2); p.r(152, 92, 3, 3, PAL.gold); p.r(165, 92, 3, 3, PAL.gold); p.r(166, 78, 6, 5, PAL.ink2); }
  // Inschrift über dem Tor
  p.r(140, 54, 40, 8, PAL.st5); p.r(141, 55, 38, 6, PAL.cream); g.fillStyle = PAL.ink2; for (let i = 144; i < 176; i += 3) g.fillRect(i, 57, 2, 2);
  // Glockenzug
  p.r(196, 70, 2, 26, PAL.wd4); p.r(194, 96, 6, 5, PAL.gold2); p.r(193, 66, 8, 4, PAL.st1);
  // Schild Klausur
  p.r(98, 84, 24, 14, PAL.wd3); p.r(100, 86, 20, 10, PAL.cream); p.r(102, 89, 16, 1, PAL.red); p.r(102, 92, 12, 1, PAL.ink2);
  // Laterne
  p.r(116, 72, 1, 8, PAL.ink); p.r(113, 74, 7, 8, PAL.ink); p.r(114, 75, 5, 6, t === 'day' ? PAL.st4 : PAL.fire2);
  // Bank und Baum
  p.tree(28, 122, 1.2); p.r(56, 108, 30, 3, PAL.wd4); p.r(58, 111, 2, 8, PAL.wd2); p.r(82, 111, 2, 8, PAL.wd2);
  p.cobbles(120, PAL.st3, PAL.st4, PAL.st2);
  p.r(254, 98, 50, 22, PAL.gr2); p.bush(262, 104); p.bush(280, 102); p.bush(298, 105);
  if (t === 'night') { p.r(0, 0, W, H, 'rgba(10,14,40,.35)'); }
};

ART.hof = (p, g, t, F) => {
  p.sky(t, 60);
  if (t === 'day') p.cloud(150, 14);
  // Kirche links
  p.r(0, 20, 110, 100, PAL.st4); p.r(0, 20, 110, 3, PAL.st3); p.poly([[-10, 22], [55, -6], [120, 22]], PAL.rf2);
  p.circ(55, 38, 11, PAL.st2); p.circ(55, 38, 9, PAL.blue); for (let a = 0; a < 8; a++) p.line(55, 38, 55 + Math.round(9 * Math.cos(a * .785)), 38 + Math.round(9 * Math.sin(a * .785)), PAL.gold);
  p.door(40, 66, 30, 54, PAL.wd3, PAL.wd2, false); p.cross(55, 56, 7, PAL.gold2);
  p.window(12, 54, 8, 22); p.window(90, 54, 8, 22);
  // Kreuzgang hinten
  p.r(110, 52, 110, 68, PAL.st3); p.r(110, 46, 110, 6, PAL.rf2);
  for (let i = 116; i < 214; i += 20) p.arch(i, 68, 14, 40, i === 156 ? PAL.ink2 : PAL.st1);
  p.r(110, 108, 110, 12, PAL.st2);
  // Gästehaus rechts
  p.r(220, 30, 100, 90, PAL.cream); p.r(220, 30, 100, 2, PAL.st4); p.poly([[210, 32], [270, 6], [330, 32]], PAL.rf3);
  for (let i = 232; i < 316; i += 22) { p.r(i, 44, 12, 14, PAL.wd2); p.r(i + 1, 45, 10, 12, t === 'night' || t === 'eve' ? PAL.gold : PAL.blue2); p.r(i + 6, 45, 1, 12, PAL.wd2); }
  p.door(262, 78, 22, 42, PAL.gr3, PAL.gr2);
  p.r(290, 72, 26, 10, PAL.wd3); p.r(291, 73, 24, 8, PAL.cream); p.r(293, 76, 20, 1, PAL.gr3);
  // Brunnen in der Mitte
  p.cobbles(120, PAL.st3, PAL.st4, PAL.st2);
  p.ell(160, 128, 22, 6, PAL.st2); p.ell(160, 126, 20, 5, PAL.water); p.r(158, 108, 4, 18, PAL.st4); p.circ(160, 106, 4, PAL.st4); p.px(160, 112, PAL.blue3); p.px(161, 116, PAL.blue3);
  // Wege: links Garten, rechts Wirtschaftshof
  p.r(0, 120, 8, 30, PAL.gr3); p.r(312, 120, 8, 30, PAL.wd4);
  p.r(2, 106, 14, 10, PAL.wd3); p.r(3, 107, 12, 8, PAL.cream); p.poly([[3, 111], [8, 108], [8, 114]], PAL.gr3);
  p.r(300, 106, 16, 10, PAL.wd3); p.r(301, 107, 14, 8, PAL.cream); p.poly([[314, 111], [309, 108], [309, 114]], PAL.wd4);
  if (t === 'night') p.r(0, 0, W, H, 'rgba(10,14,40,.35)');
};

ART.kirche = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.st2);
  p.bricks(0, 0, W, 112, PAL.st3, PAL.st2, 16, 8, PAL.st4);
  // Gewölbe
  for (let i = 0; i < W; i += 80) { p.poly([[i, 0], [i + 40, 22], [i + 80, 0]], PAL.st2); p.line(i, 0, i + 40, 22, PAL.st1); p.line(i + 80, 0, i + 40, 22, PAL.st1); }
  // Fenster
  [30, 270].forEach(x => p.stainedWindow(x, 26, 16, 44));
  p.stainedWindow(144, 18, 32, 46);
  // Säulen
  [80, 232].forEach(x => { p.r(x, 0, 10, 116, PAL.st4); p.r(x, 0, 3, 116, PAL.st5); p.r(x - 2, 108, 14, 6, PAL.st2); });
  // Altarbereich
  p.r(110, 92, 100, 4, PAL.st5); p.r(116, 76, 88, 16, PAL.cream); p.r(116, 76, 88, 3, PAL.gold); p.r(120, 82, 80, 1, PAL.red);
  p.cross(160, 44, 26, PAL.gold); p.candle(132, 68, t !== 'day' || F.lichter); p.candle(186, 68, t !== 'day' || F.lichter);
  p.r(104, 96, 112, 18, PAL.st4); p.r(104, 96, 112, 2, PAL.st5);
  // Chorgestühl
  [[8, 70], [226, 70]].forEach(([x]) => { p.r(x, 84, 86, 30, PAL.wd2); for (let i = x + 2; i < x + 86; i += 12) { p.r(i, 70, 10, 16, PAL.wd3); p.arch(i + 1, 71, 8, 12, PAL.wd2); } p.r(x, 84, 86, 4, PAL.wd4); });
  // Ewiges Licht
  p.r(222, 30, 1, 28, PAL.ink); p.r(219, 58, 7, 8, PAL.red); p.px(222, 59, PAL.fire2);
  p.tiles(114, PAL.st3, PAL.st4, 10);
  // Lesepult mit Stundenbuch
  p.r(250, 112, 4, 22, PAL.wd3); p.poly([[240, 104], [264, 100], [266, 112], [238, 114]], PAL.wd4); p.r(243, 101, 18, 9, PAL.cream); p.r(252, 101, 1, 9, PAL.st3); p.r(246, 109, 12, 2, PAL.red);
  if (t === 'eve' || t === 'night') p.r(0, 0, W, H, 'rgba(30,10,40,.22)');
};

ART.kreuzgang = (p, g, t, F) => {
  p.sky(t === 'night' ? 'night' : t, 70);
  // Innenhof-Garten
  p.r(0, 56, W, 40, PAL.gr3); p.dith(0, 56, W, 40, PAL.gr3, PAL.gr4);
  p.tree(160, 90, .9, PAL.gr2, PAL.gr3, PAL.gr5);
  [40, 280].forEach(x => p.bush(x, 88)); p.r(150, 86, 20, 8, PAL.st4);
  // Arkaden
  p.r(0, 0, W, 16, PAL.st4); p.r(0, 14, W, 2, PAL.st2);
  for (let i = 0; i < W; i += 40) { p.r(i, 16, 8, 92, PAL.st4); p.r(i, 16, 2, 92, PAL.st5); g.fillStyle = PAL.st4; for (let j = 0; j < 16; j++) { const w = Math.round(16 - Math.sqrt(256 - (16 - j) * (16 - j))); g.fillRect(i + 8, 16 + j, w, 1); g.fillRect(i + 40 - w, 16 + j, w, 1); } }
  p.r(0, 96, W, 14, PAL.st3); p.r(0, 96, W, 2, PAL.st5);
  // Lavabo (Brunnen)
  p.r(144, 98, 32, 14, PAL.st5); p.ell(160, 98, 18, 4, PAL.st4); p.ell(160, 97, 15, 3, PAL.water2); p.r(158, 84, 4, 14, PAL.st4); p.circ(160, 82, 4, PAL.st5); p.px(156, 90, PAL.blue3); p.px(164, 92, PAL.blue3);
  // Krug neben dem Lavabo
  if (!F.krug) { p.ell(184, 113, 7, 2, 'rgba(0,0,0,.3)'); p.r(180, 104, 9, 9, '#b8784a'); p.r(181, 102, 7, 2, '#a0643a'); p.r(179, 101, 11, 2, '#c8885a'); p.r(189, 105, 2, 1, '#a0643a'); p.r(190, 106, 1, 4, '#a0643a'); p.r(189, 109, 2, 1, '#a0643a'); p.r(181, 105, 2, 5, '#d8a070'); p.r(180, 112, 9, 1, '#8a5430'); }
  // Türen
  p.door(6, 66, 22, 44); // Kapitelsaal
  p.r(4, 52, 26, 8, PAL.wd3); p.r(5, 53, 24, 6, PAL.cream);
  p.door(292, 66, 22, 44); // Refektorium
  p.r(290, 52, 26, 8, PAL.wd3); p.r(291, 53, 24, 6, PAL.cream);
  // Treppen
  for (let s = 0; s < 6; s++) { p.r(50 + s * 4, 104 - s * 6, 22, 6, s % 2 ? PAL.st4 : PAL.st5); }
  p.r(70, 66, 4, 8, PAL.ink2); // Pfeil Dormitorium
  for (let s = 0; s < 6; s++) { p.r(248 - s * 4, 104 - s * 6, 22, 6, s % 2 ? PAL.st4 : PAL.st5); }
  p.tiles(110, PAL.st3, PAL.st4, 10);
  if (t === 'night') p.r(0, 0, W, H, 'rgba(10,14,40,.4)');
};

ART.kapitelsaal = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.st3);
  p.bricks(0, 0, W, 108, PAL.st4, PAL.st3, 14, 7, PAL.st5);
  for (let i = 0; i <= W; i += 64) { p.r(i - 3, 0, 6, 108, PAL.st5); p.line(i, 0, i + 32, 30, PAL.st2); p.line(i + 64, 0, i + 32, 30, PAL.st2); }
  p.circ(160, 30, 3, PAL.gold2);
  p.window(52, 30, 14, 34, t === 'eve' ? PAL.gold : PAL.blue2); p.window(254, 30, 14, 34, t === 'eve' ? PAL.gold : PAL.blue2);
  // Wandteppich mit Ordensgründern
  p.r(100, 22, 120, 52, PAL.red); p.r(102, 24, 116, 48, '#7a2a1a'); p.r(100, 22, 120, 2, PAL.gold); p.r(100, 72, 120, 2, PAL.gold);
  [[118, '#25211e', 'tonsur'], [160, '#f1ece0', 'tonsur'], [202, '#6b4a2a', 'tonsur']].forEach(([x, robe, st], k) => { drawPerson(g, x, 68, { robe, style: st, hair: PAL.wd2, scap: k === 1 ? PAL.ink : null, cord: k === 2 ? PAL.cream : null }, 0, 0); });
  // Steinbänke
  p.r(0, 100, W, 10, PAL.st2); p.r(0, 98, W, 3, PAL.st5);
  // Abtsstuhl
  p.r(150, 70, 20, 40, PAL.wd2); p.r(148, 66, 24, 6, PAL.wd4); p.r(153, 84, 14, 4, PAL.red);
  // Lesepult
  p.r(228, 104, 3, 24, PAL.wd3); p.poly([[218, 98], [240, 94], [242, 106], [216, 108]], PAL.wd4); p.r(221, 96, 18, 8, PAL.cream); p.r(230, 96, 1, 8, PAL.st3);
  p.tiles(110, PAL.st3, PAL.st2, 12);
};

ART.dormitorium = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.wd2);
  p.planks(0, 0, W, 100, PAL.cream, PAL.st5);
  // Dachbalken
  for (let i = 0; i < W; i += 50) { p.r(i, 0, 6, 100, PAL.wd3); }
  p.r(0, 0, W, 8, PAL.wd2);
  // Fenster mit Blick auf die Kirche
  p.archFrame(140, 24, 40, 44, PAL.wd3, 3); p.arch(140, 24, 40, 44, (SKY[t] || SKY.day)[2]); p.r(146, 40, 28, 28, PAL.st4); p.poly([[144, 42], [160, 30], [176, 42]], PAL.rf2); p.window(156, 48, 8, 16, PAL.blue); p.r(159, 24, 2, 44, PAL.wd3); p.r(140, 46, 40, 2, PAL.wd3);
  p.cross(80, 30, 18, PAL.wd3);
  p.planks(0, 100, W, 50, PAL.wd4, PAL.wd3);
  // Betten
  const bed = (x, y) => { p.r(x, y, 64, 10, PAL.wd3); p.r(x, y - 4, 64, 4, PAL.white); p.r(x + 2, y - 6, 12, 4, PAL.cream); p.r(x + 16, y - 5, 48, 3, '#8a7a5a'); p.r(x, y + 10, 3, 6, PAL.wd2); p.r(x + 61, y + 10, 3, 6, PAL.wd2); };
  bed(8, 110); bed(232, 110); bed(20, 128); bed(220, 128);
  // Truhe
  p.r(122, 112, 30, 16, PAL.wd3); p.r(122, 112, 30, 4, PAL.wd4); p.r(135, 118, 4, 3, PAL.gold2);
  // Treppe nach unten
  p.r(290, 92, 26, 22, PAL.ink2); for (let s = 0; s < 4; s++) p.r(292, 96 + s * 5, 22, 2, PAL.wd3);
  if (t === 'dawn') p.r(0, 0, W, H, 'rgba(20,20,60,.3)');
};

ART.skriptorium = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.st3);
  p.bricks(0, 0, W, 100, PAL.st4, PAL.st3, 16, 8, PAL.st5);
  // großes Fenster mit Lichtstrahl
  p.archFrame(196, 14, 40, 62, PAL.st2, 3); p.arch(196, 14, 40, 62, PAL.blue3); p.r(215, 14, 2, 62, PAL.st2); p.r(196, 44, 40, 2, PAL.st2);
  g.fillStyle = 'rgba(255,240,180,.16)'; for (let k = 0; k < 40; k++) g.fillRect(150 + k * .2 | 0, 76 + k, 90 - k * .5 | 0, 1);
  // Regale
  p.shelf(10, 18, 70, 6, 13);
  p.shelf(256, 26, 56, 5, 13);
  // Pergament an der Leine
  p.r(96, 20, 80, 1, PAL.ink2); [100, 124, 148].forEach(x => { p.r(x, 21, 18, 24, PAL.cream); p.r(x + 2, 24, 14, 1, PAL.st3); p.r(x + 2, 28, 10, 1, PAL.st3); });
  p.planks(0, 100, W, 50, PAL.wd3, PAL.wd2);
  // Schreibpulte
  const pult = (x, y) => { p.r(x + 4, y, 3, 26, PAL.wd2); p.r(x + 27, y, 3, 26, PAL.wd2); p.poly([[x, y], [x + 34, y - 6], [x + 34, y + 2], [x, y + 6]], PAL.wd4); };
  pult(92, 96); pult(150, 98);
  p.r(98, 90, 14, 8, PAL.cream); p.r(156, 92, 14, 8, PAL.cream);
  p.r(118, 88, 5, 5, '#1a1a2a'); p.line(120, 86, 124, 80, PAL.white);
  // Buch mit großer Initiale auf eigenem Ständer
  p.r(60, 112, 4, 20, PAL.wd2); p.poly([[44, 106], [80, 100], [82, 112], [42, 114]], PAL.wd4); p.r(46, 102, 34, 10, PAL.cream); p.r(62, 102, 1, 10, PAL.st3);
  p.r(48, 103, 8, 8, F.initialeGlueht ? PAL.gold : PAL.red); p.r(50, 104, 3, 6, PAL.gold); p.r(53, 104, 2, 2, PAL.gold); p.r(53, 107, 2, 2, PAL.gold);
  // Chronik
  p.r(268, 92, 22, 6, PAL.rf1); p.r(268, 90, 22, 2, PAL.cream);
  p.r(262, 98, 36, 4, PAL.wd2); p.r(264, 102, 3, 24, PAL.wd2); p.r(293, 102, 3, 24, PAL.wd2);
};

ART.refektorium = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.cream);
  p.r(0, 0, W, 12, PAL.wd3); for (let i = 0; i < W; i += 32) p.r(i, 0, 4, 12, PAL.wd2);
  // Wandbild Abendmahl
  p.r(80, 20, 160, 40, PAL.wd2); p.r(82, 22, 156, 36, '#d8c8a0'); p.r(86, 44, 148, 6, PAL.wd3);
  for (let i = 0; i < 13; i++) { const x = 92 + i * 11.5; p.r(x, 33, 7, 11, [PAL.red, PAL.blue, PAL.gr3, PAL.gold2][i % 4]); p.circ(x + 3, 30, 3, PAL.sk); } p.circ(161, 29, 5, '#f0d878'); p.circ(161, 29, 3, PAL.sk);
  [30, 280].forEach(x => p.window(x, 22, 12, 30, PAL.blue2, PAL.wd3));
  p.planks(0, 98, W, 52, PAL.wd4, PAL.wd3);
  p.r(0, 96, W, 3, PAL.wd2);
  // Kanzel (Tischlesung)
  p.r(252, 60, 36, 6, PAL.wd4); p.r(256, 66, 28, 32, PAL.wd3); p.r(256, 66, 28, 3, PAL.wd4); p.r(264, 56, 16, 4, PAL.cream);
  // Tür zur Küche
  p.door(296, 64, 20, 36, PAL.wd3, PAL.wd2, F.kuecheOffen);
};
ART.refektorium_vorne = (p, g) => { // Tisch vor den Mönchen
  p.r(30, 104, 210, 8, PAL.wd4); p.r(30, 112, 210, 3, PAL.wd2); p.r(34, 115, 4, 14, PAL.wd2); p.r(232, 115, 4, 14, PAL.wd2);
  [50, 82, 114, 146, 178, 210].forEach(x => { p.r(x - 4, 101, 8, 3, PAL.st5); p.r(x + 6, 100, 3, 4, PAL.st4); });
};

ART.kueche = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.st3);
  p.bricks(0, 0, W, 104, PAL.st3, PAL.st2, 12, 6, PAL.st4);
  // Herd
  p.r(190, 30, 90, 74, PAL.st2); p.arch(206, 56, 58, 48, PAL.ink); p.r(190, 26, 90, 6, PAL.st5);
  p.poly([[214, 104], [222, 88], [230, 96], [238, 84], [248, 98], [256, 104]], PAL.fire); p.poly([[224, 104], [232, 94], [240, 104]], PAL.fire2);
  p.r(232, 56, 1, 14, PAL.ink2); p.ell(232, 76, 12, 8, '#2a2a2a'); p.r(220, 70, 24, 3, '#3a3a3a');
  p.r(230, 0, 10, 26, PAL.st2);
  // Regale mit Töpfen
  p.r(20, 30, 70, 3, PAL.wd3); p.r(20, 56, 70, 3, PAL.wd3);
  [[24, 20, PAL.red], [38, 22, PAL.st5], [52, 18, PAL.gold2], [70, 21, PAL.gr3], [26, 46, PAL.st5], [44, 44, PAL.wd4], [62, 47, PAL.blue], [78, 45, PAL.st5]].forEach(([x, y, c]) => { p.r(x, y, 10, (y > 40 ? 56 : 30) - y, c); p.r(x + 1, y - 2, 8, 2, shade(c)); });
  // Kräuterbündel
  [110, 124, 138, 152].forEach((x, i) => { p.r(x, 0, 1, 10, PAL.ink2); p.poly([[x - 4, 10], [x + 4, 10], [x + 1, 26], [x - 1, 26]], [PAL.gr3, PAL.gr4, PAL.vio, PAL.gr5][i]); });
  // Zeichentafel
  p.r(104, 36, 52, 36, PAL.wd3); p.r(106, 38, 48, 32, PAL.cream);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { p.r(110 + c * 11, 42 + r * 9, 4, 5, PAL.sk2); p.r(115 + c * 11, 44 + r * 9, 3, 1, PAL.ink2); }
  p.planks(0, 104, W, 46, PAL.st4, PAL.st3);
  // Tisch mit Brot
  p.r(40, 104, 100, 6, PAL.wd4); p.r(44, 110, 4, 20, PAL.wd2); p.r(132, 110, 4, 20, PAL.wd2);
  if (!F.brotGenommen) { p.ell(70, 101, 10, 4, PAL.wd5); p.r(66, 99, 1, 3, PAL.wd3); p.r(72, 99, 1, 3, PAL.wd3); }
  p.ell(110, 102, 9, 3, PAL.st5); p.r(104, 100, 12, 2, PAL.st4);
  // Tür zurück
  p.door(4, 64, 20, 40, PAL.wd3, PAL.wd2, true);
};

ART.garten = (p, g, t, F) => {
  p.sky(t, 70); if (t === 'day') { p.cloud(80, 18); p.cloud(250, 26); }
  p.hills(46, PAL.gr3, PAL.gr2);
  // Mauer hinten
  p.bricks(0, 66, W, 26, PAL.st4, PAL.st3, 12, 6); p.r(0, 64, W, 3, PAL.st5);
  p.door(6, 64, 22, 28, PAL.wd3, PAL.wd2, true);
  p.r(0, 92, W, 58, PAL.wd4); p.dith(0, 92, W, 58, PAL.wd4, PAL.wd3);
  // Beete
  const beet = (x, y, w, c1, c2) => { p.r(x, y, w, 10, PAL.wd2); for (let i = x + 2; i < x + w - 2; i += 5) { p.r(i, y - 3, 3, 6, c1); p.px(i + 1, y - 4, c2); } };
  beet(40, 100, 50, PAL.gr3, PAL.white); // Kamille
  beet(100, 100, 50, '#7a9a7a', '#9ab09a'); // Salbei
  beet(40, 122, 50, PAL.gr3, '#f09a2a'); // Ringelblume
  beet(100, 122, 50, PAL.gr4, PAL.vio); // Lavendel
  beet(160, 112, 40, PAL.gr4, PAL.gr5); // Minze
  // Eiche mit Galläpfeln
  p.tree(258, 132, 1.6, PAL.gr2, PAL.gr3, PAL.gr4);
  if (!F.gallaepfel) [[244, 82], [262, 76], [270, 88], [250, 94], [280, 80]].forEach(([x, y]) => { p.circ(x, y, 2, '#c49a52'); });
  // Bienenkörbe
  [[208, 96], [224, 98]].forEach(([x, y]) => { p.ell(x, y, 7, 8, PAL.gold2); for (let j = y - 6; j < y + 8; j += 3) p.r(x - 7, j, 14, 1, PAL.wd4); p.r(x - 2, y + 4, 4, 3, PAL.ink2); });
  p.r(198, 104, 36, 3, PAL.wd3);
  p.px(214, 86, PAL.ink); p.px(230, 90, PAL.ink); p.px(220, 82, PAL.ink);
  if (t === 'eve') p.r(0, 0, W, H, 'rgba(120,40,20,.15)');
};

ART.wirtschaftshof = (p, g, t, F) => {
  p.sky(t, 70); if (t === 'day') p.cloud(120, 16);
  // Weinberg
  p.poly([[0, 70], [90, 34], [200, 60], [320, 40], [320, 90], [0, 90]], PAL.gr3);
  for (let j = 44; j < 90; j += 5) for (let i = 0; i < W; i += 6) { if (j > 70 - i * .4 + (i > 90 ? (i - 90) * .65 : 0)) p.px(i + (j % 2) * 3, j, PAL.gr1); }
  p.dith(0, 88, 160, 30, PAL.wd4, PAL.wd3);
  // Brauhaus
  p.r(160, 36, 160, 80, PAL.st4); p.poly([[150, 38], [240, 10], [330, 38]], PAL.rf2); p.r(290, 8, 10, 20, PAL.st3);
  p.door(178, 66, 40, 50, PAL.wd3, PAL.wd2, true);
  p.ell(198, 102, 14, 10, '#b8682a'); p.ell(198, 94, 12, 3, '#d8884a'); p.r(196, 76, 4, 16, '#a8582a');
  p.window(240, 52, 12, 22); p.window(276, 52, 12, 22);
  p.r(228, 32, 40, 10, PAL.wd3); p.r(229, 33, 38, 8, PAL.cream); p.r(232, 36, 30, 2, PAL.gold2);
  // Fässer
  [[254, 108], [272, 108], [263, 96]].forEach(([x, y]) => { p.ell(x, y, 8, 7, PAL.wd3); p.r(x - 8, y - 3, 16, 1, PAL.st2); p.r(x - 8, y + 3, 16, 1, PAL.st2); });
  p.cobbles(116, PAL.wd4, PAL.wd5, PAL.wd3);
  // Werkbank
  p.r(10, 98, 60, 6, PAL.wd4); p.r(12, 104, 4, 20, PAL.wd2); p.r(64, 104, 4, 20, PAL.wd2);
  p.r(10, 70, 60, 3, PAL.wd2); p.r(20, 73, 2, 12, PAL.st2); p.r(18, 73, 6, 3, PAL.st3); p.r(34, 73, 1, 14, PAL.wd3); p.r(32, 86, 5, 2, PAL.st3);
  if (!F.kescher) { // Kescher an die Werkbank gelehnt
    p.line(43, 122, 55, 84, PAL.ink); p.line(44, 122, 56, 84, PAL.wd3); p.line(45, 122, 57, 84, PAL.wd4);
    p.circ(58, 76, 8, PAL.ink); p.circ(58, 76, 7, '#c8c0a8'); p.dith(53, 71, 11, 11, '#e8e0c8', '#9a9078'); p.circ(58, 76, 4, '#d8d0b8'); p.dith(55, 73, 7, 7, '#f1ece0', '#a8a088'); }
  if (!F.nagel) { // rostiger Eisennagel auf der Werkbank
    p.r(18, 95, 16, 4, PAL.ink); p.r(19, 96, 12, 2, '#9a5a32'); p.r(19, 96, 12, 1, '#c07a48'); p.r(31, 96, 2, 2, '#6a3a22');
    p.r(16, 93, 4, 7, PAL.ink); p.r(17, 94, 2, 5, '#7a4428'); p.px(17, 94, '#b06a3a');
    p.px(24, 97, '#d08a50'); p.px(27, 96, '#6a3a22'); }
  // Fischteich
  p.ell(110, 136, 46, 12, PAL.wd3); p.ell(110, 136, 43, 10, PAL.water); p.ell(104, 133, 20, 4, PAL.water2);
  p.r(92, 136, 5, 2, '#c0d0d8'); p.r(122, 139, 5, 2, '#c0d0d8'); p.r(70, 128, 3, 6, PAL.gr3); p.r(146, 130, 2, 6, PAL.gr3);
};

ART.gaestehaus = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.cream);
  p.r(0, 0, W, 104, '#e8dcbc'); for (let i = 0; i < W; i += 12) p.r(i, 0, 1, 104, '#ddd0ae');
  p.r(0, 96, W, 2, PAL.wd3);
  // Fenster
  p.r(30, 24, 40, 40, PAL.wd3); p.r(33, 27, 34, 34, t === 'eve' ? PAL.gold : PAL.blue3); p.r(49, 27, 2, 34, PAL.wd3); p.r(33, 43, 34, 2, PAL.wd3);
  p.cross(110, 30, 16, PAL.wd3);
  // Bild "Ora et labora"
  p.r(126, 26, 44, 26, PAL.gold2); p.r(128, 28, 40, 22, PAL.cream); p.r(132, 34, 32, 2, PAL.ink2); p.r(136, 40, 24, 2, PAL.ink2);
  p.planks(0, 98, W, 52, PAL.wd4, PAL.wd3);
  // Sessel mit Laptop
  p.r(70, 92, 40, 28, PAL.red); p.r(66, 86, 8, 34, '#8a3a22'); p.r(106, 86, 8, 34, '#8a3a22'); p.r(70, 78, 40, 16, '#8a3a22');
  p.r(120, 108, 30, 4, PAL.wd3); p.r(124, 112, 3, 16, PAL.wd2); p.r(144, 112, 3, 16, PAL.wd2);
  p.r(126, 100, 18, 8, '#3a3a4a'); p.r(127, 101, 16, 6, F.laptopZu ? '#3a3a4a' : '#8ab8e8');
  // Klosterladen-Regal
  p.r(206, 30, 100, 3, PAL.wd2); p.r(206, 54, 100, 3, PAL.wd2); p.r(206, 78, 100, 3, PAL.wd2); p.r(204, 24, 2, 74, PAL.wd2); p.r(306, 24, 2, 74, PAL.wd2);
  for (let i = 0; i < 8; i++) { p.r(210 + i * 12, 16, 6, 14, [PAL.gr2, PAL.rf2, PAL.gold2][i % 3]); p.r(212 + i * 12, 12, 2, 4, PAL.ink2); }
  for (let i = 0; i < 9; i++) { p.r(210 + i * 11, 44, 8, 10, PAL.gold); p.r(210 + i * 11, 42, 8, 2, PAL.white); }
  for (let i = 0; i < 12; i++) p.r(212 + i * 8, 62 + (i % 2) * 2, 3, 16 - (i % 2) * 2, PAL.white);
  p.r(220, 84, 70, 12, PAL.wd3); p.r(222, 86, 66, 8, PAL.cream); p.r(226, 89, 50, 2, PAL.gr3);
  p.r(206, 96, 100, 24, PAL.wd3); p.r(206, 96, 100, 3, PAL.wd4);
  p.door(4, 60, 22, 38, PAL.wd3, PAL.wd2, true);
};

ART.hoehle = (p, g, t, F) => {
  p.r(0, 0, W, H, '#2a2018');
  p.bands(0, 0, W, 90, ['#3a2a1e', '#4a3626', '#5a442e', '#4a3626']);
  // Höhlenöffnung mit Blick ins Tal
  p.ell(200, 60, 70, 44, '#5a442e'); p.ell(200, 62, 64, 40, '#87b6e0');
  p.poly([[136, 80], [170, 58], [210, 76], [250, 54], [266, 80], [266, 104], [136, 104]], '#6a8a5a');
  p.poly([[136, 90], [180, 76], [230, 88], [266, 78], [266, 104], [136, 104]], '#4a6a3a');
  p.r(194, 30, 1, 40, '#c8b080'); p.r(190, 70, 9, 7, PAL.wd4); p.r(191, 69, 7, 1, PAL.wd2); p.px(194, 28, PAL.gold); p.r(193, 26, 3, 3, PAL.gold2);
  // Felsen
  for (let i = 0; i < 30; i++) { const x = (i * 53) % W, y = (i * 37) % 100; p.r(x, y, 6, 3, '#1e1610'); }
  p.r(0, 100, W, 50, '#3a2c20'); p.dith(0, 100, W, 50, '#3a2c20', '#4a3a2a');
  p.r(30, 104, 40, 8, '#5a4a3a'); p.r(34, 100, 30, 4, '#6a5a4a');
  p.r(80, 112, 12, 4, PAL.wd3); p.r(82, 110, 8, 2, PAL.cream);
  p.cross(50, 70, 14, PAL.wd4);
};

ART.montecassino = (p, g, t, F) => {
  p.sky('day', 90); p.cloud(70, 20, '#ffffff'); p.cloud(250, 14, '#ffffff');
  p.poly([[0, 90], [60, 70], [140, 82], [220, 64], [320, 80], [320, 110], [0, 110]], '#8aa070');
  p.poly([[0, 100], [80, 88], [180, 96], [260, 86], [320, 94], [320, 120], [0, 120]], '#6a8a50');
  // halb gebaute Klostermauern und alter Tempel
  p.r(150, 52, 120, 50, PAL.st5); p.r(150, 52, 120, 3, PAL.st4); p.r(270, 70, 30, 32, PAL.st4);
  p.arch(168, 66, 14, 36, PAL.st2); p.arch(196, 66, 14, 36, PAL.st2); p.arch(224, 66, 14, 36, PAL.st2);
  // Gerüst
  for (let i = 250; i < 300; i += 12) p.r(i, 40, 2, 62, PAL.wd3); p.r(248, 50, 54, 2, PAL.wd3); p.r(248, 70, 54, 2, PAL.wd3);
  // Säulen des Apollon-Tempels
  [40, 60, 80].forEach(x => { p.r(x, 66, 8, 40, PAL.white); p.r(x - 2, 64, 12, 3, PAL.st5); });
  p.r(34, 60, 60, 4, PAL.st5); p.r(52, 106, 30, 4, PAL.st4);
  p.cobbles(118, PAL.wd5, PAL.cream, PAL.wd4);
  // Steinhaufen
  [[120, 120], [128, 116], [136, 121], [124, 124]].forEach(([x, y]) => p.r(x, y, 8, 5, PAL.st4));
};
