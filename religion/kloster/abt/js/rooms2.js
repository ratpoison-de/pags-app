/* Teil 2 „Der Abt“ – zusätzliche Räume (Abtszimmer, Krankenstube, Glockenturm) */
'use strict';

ART.abtei = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.wd2);
  // Holzvertäfelung
  p.r(0, 0, W, 104, '#d8c8a4'); for (let i = 0; i < W; i += 16) p.r(i, 0, 1, 104, '#c8b890');
  p.r(0, 64, W, 40, PAL.wd3); for (let i = 0; i < W; i += 32) { p.r(i + 2, 68, 28, 32, PAL.wd4); p.r(i + 4, 70, 24, 28, PAL.wd3); }
  p.r(0, 62, W, 3, PAL.wd2);
  // Fenster mit Blick in den Hof
  p.archFrame(236, 12, 44, 46, PAL.wd2, 3); p.arch(236, 12, 44, 46, (SKY[t] || SKY.day)[3]); p.r(240, 36, 36, 22, PAL.st4); p.poly([[238, 38], [258, 26], [278, 38]], PAL.rf2); p.r(257, 12, 2, 46, PAL.wd2); p.r(236, 34, 44, 2, PAL.wd2);
  // Bücherregal
  p.shelf(10, 6, 62, 4, 14);
  // Kreuz und Bild
  p.cross(108, 14, 22, PAL.wd2);
  p.r(130, 14, 30, 22, PAL.gold2); p.r(132, 16, 26, 18, PAL.cream); drawBust(g, 145, 35, { robe: '#25211e', hair: '#d0d0d0', beard: '#d0d0d0' });
  // Abtsstab an der Wand
  if (!F.stab) { p.r(178, 6, 2, 56, PAL.gold2); p.r(178, 4, 8, 2, PAL.gold); p.r(185, 4, 2, 7, PAL.gold); p.r(182, 10, 4, 2, PAL.gold); p.r(174, 26, 10, 2, PAL.wd2); p.r(174, 46, 10, 2, PAL.wd2); }
  else { p.r(174, 26, 10, 2, PAL.wd2); p.r(174, 46, 10, 2, PAL.wd2); }
  // Schlüsselbrett
  p.r(196, 20, 26, 14, PAL.wd3); [200, 207, 214].forEach((x, i) => { p.r(x, 22, 2, 2, PAL.ink); if (!(i === 1 && F.schluessel)) { p.r(x, 24, 2, 6, PAL.gold2); p.r(x - 1, 29, 4, 3, PAL.gold); } });
  // Boden und Teppich
  p.planks(0, 104, W, 46, PAL.wd4, PAL.wd3);
  p.r(70, 118, 180, 26, '#7a2a2a'); p.r(74, 121, 172, 20, '#9a3a2e'); p.r(80, 125, 160, 12, '#7a2a2a');
  // Schreibtisch
  p.r(96, 90, 92, 8, PAL.wd4); p.r(96, 98, 92, 4, PAL.wd2); p.r(100, 102, 6, 22, PAL.wd2); p.r(178, 102, 6, 22, PAL.wd2); p.r(108, 102, 30, 16, PAL.wd3);
  p.r(104, 84, 22, 6, PAL.rf1); p.r(104, 83, 22, 1, PAL.cream); // Kassenbuch
  p.r(138, 80, 20, 10, '#3a3a4a'); p.r(139, 81, 18, 7, '#8ab8e8'); p.r(136, 89, 24, 2, '#2a2a3a'); // Laptop
  p.r(166, 78, 2, 12, PAL.ink2); p.r(162, 74, 10, 5, PAL.gold); // Lampe
  // Lesepult mit der Regel
  p.r(24, 104, 3, 22, PAL.wd3); p.poly([[12, 98], [38, 94], [40, 106], [10, 108]], PAL.wd4); p.r(15, 96, 22, 9, PAL.cream); p.r(26, 96, 1, 9, PAL.st3); p.r(16, 97, 4, 4, PAL.red);
  // Tür
  p.door(292, 62, 22, 42, PAL.wd3, PAL.wd2, true);
};

ART.infirmarium = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.cream);
  p.r(0, 0, W, 102, '#efe8d8'); p.r(0, 100, W, 2, PAL.st4);
  p.window(150, 18, 20, 40, (SKY[t] || SKY.day)[3], PAL.st3);
  p.cross(60, 20, 18, PAL.wd3);
  // Arzneischrank
  p.r(220, 24, 70, 70, PAL.wd3); p.r(222, 26, 66, 66, PAL.wd4); p.r(222, 48, 66, 2, PAL.wd2); p.r(222, 70, 66, 2, PAL.wd2);
  const glas = ['#9cc3e6', '#c8e0a0', '#e8c0a0', '#d0b0e0'];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { p.r(226 + i * 10, 34 + r * 22, 6, 13, glas[(i + r) % 4]); p.r(226 + i * 10, 32 + r * 22, 6, 2, PAL.wd2); }
  // Kräuterbündel
  [100, 112, 124].forEach((x, i) => { p.r(x, 0, 1, 8, PAL.ink2); p.poly([[x - 3, 8], [x + 3, 8], [x + 1, 22], [x - 1, 22]], [PAL.gr3, PAL.gr4, PAL.vio][i]); });
  p.tiles(102, '#d8d0c0', '#e8e0d0', 12);
  // Betten
  const bett = (x, y) => { p.r(x, y, 80, 12, PAL.white); p.r(x, y + 12, 80, 4, PAL.wd3); p.r(x, y - 10, 4, 26, PAL.wd2); p.r(x + 76, y - 4, 4, 20, PAL.wd2); p.r(x + 4, y + 16, 3, 8, PAL.wd2); p.r(x + 72, y + 16, 3, 8, PAL.wd2); p.r(x + 4, y - 2, 18, 6, PAL.white); p.r(x + 20, y - 1, 56, 5, '#8aa0c0'); };
  bett(14, 108); bett(180, 116);
  // Stuhl und Tisch
  p.r(110, 112, 22, 4, PAL.wd4); p.r(112, 116, 3, 14, PAL.wd2); p.r(127, 116, 3, 14, PAL.wd2);
  p.r(116, 106, 8, 6, PAL.white); p.r(124, 108, 2, 3, PAL.white);
  // Tür
  p.door(296, 62, 20, 40, PAL.wd3, PAL.wd2, true);
};

ART.glockenturm = (p, g, t, F) => {
  p.r(0, 0, W, H, PAL.st2);
  p.bricks(0, 0, W, 150, PAL.st3, PAL.st2, 14, 7, PAL.st4);
  // Schallöffnungen
  [60, 240].forEach(x => { p.arch(x, 14, 20, 40, (SKY[t] || SKY.day)[2]); p.r(x, 30, 20, 2, PAL.wd3); p.r(x, 38, 20, 2, PAL.wd3); p.r(x, 46, 20, 2, PAL.wd3); });
  // Glockenstuhl
  p.r(110, 6, 100, 6, PAL.wd2); p.r(112, 12, 6, 70, PAL.wd2); p.r(202, 12, 6, 70, PAL.wd2); p.line(118, 20, 140, 12, PAL.wd2); p.line(202, 20, 180, 12, PAL.wd2);
  // Glocken
  const glocke = (cx, y, s) => { p.poly([[cx - 6 * s, y], [cx + 6 * s, y], [cx + 9 * s, y + 18 * s], [cx - 9 * s, y + 18 * s]], '#b8862e'); p.r(cx - 10 * s, y + 18 * s, 20 * s, 3, '#9a6a20'); p.r(cx - 4 * s, y + 3, 2, 12 * s, '#e0b04a'); p.r(cx - 1, y + 18 * s, 3, 4, PAL.ink2); };
  glocke(140, 14, 1.3); glocke(180, 18, 1);
  // Seil
  p.r(160, 12, 2, 112, PAL.wd5); p.r(158, 120, 6, 10, '#c8a060');
  // Leiter und Boden
  p.r(20, 30, 4, 110, PAL.wd3); p.r(36, 30, 4, 110, PAL.wd3); for (let y = 36; y < 140; y += 10) p.r(20, y, 20, 2, PAL.wd4);
  p.planks(0, 126, W, 24, PAL.wd3, PAL.wd2);
  p.r(270, 100, 30, 26, PAL.ink2); for (let s = 0; s < 4; s++) p.r(272, 104 + s * 6, 26, 2, PAL.wd3);
};

/* Zusätzliche Türen in bekannten Räumen (werden über dem Hintergrund gezeichnet) */
const EXTRA_DOORS = {
  kapitelsaal: p => { p.door(282, 64, 22, 34, PAL.wd3, PAL.wd2); p.r(278, 54, 30, 8, PAL.wd3); p.r(279, 55, 28, 6, PAL.cream); p.r(282, 57, 22, 2, PAL.red); },
  dormitorium: p => { p.door(198, 58, 22, 42, PAL.wd3, PAL.wd2); p.r(196, 48, 26, 8, PAL.wd3); p.r(197, 49, 24, 6, PAL.white); p.r(207, 50, 4, 4, PAL.red); p.r(205, 51, 8, 2, PAL.red); },
  hof: p => { p.door(86, 90, 16, 30, PAL.wd2, PAL.wd1); p.r(84, 82, 20, 6, PAL.wd3); p.r(85, 83, 18, 4, PAL.cream); p.r(92, 84, 4, 2, PAL.gold2); }
};
