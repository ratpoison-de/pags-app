/* Kurz & Knapp – Hintergründe der Räume. Jede Funktion bekommt (p, g, t, F): Zeichner, Kontext, Tageszeit, Spielmarken */
'use strict';
const ART = {};
const VC = { wand: '#2e3a4f', wand2: '#26303f', wand3: '#3b4a63', akzent: '#ffd23f', rot: '#d8452f', rot2: '#a8322a', holz: '#8b5a33', boden: '#4a4f5a', boden2: '#3f434d', glas: '#7fb2d8', glas2: '#a9cfe8' };

function pixText(g, x, y, txt, c, size = 5) {
  g.fillStyle = c; g.font = `${size}px "Press Start 2P", monospace`; g.textBaseline = 'top'; g.fillText(txt, x, y);
}

ART.foyer = (p, g, t, F) => {
  p.r(0, 0, W, 120, VC.wand); p.r(0, 0, W, 6, VC.wand2);
  for (let i = 0; i < W; i += 40) p.r(i, 6, 1, 114, VC.wand2);
  // Logo
  p.r(98, 12, 124, 22, '#111722'); p.r(100, 14, 120, 18, '#1a2232');
  pixText(g, 106, 17, 'KURZ & KNAPP', VC.akzent, 7); pixText(g, 128, 26, 'VERLAG', '#ffffff', 4);
  // Aufzug (Mitte hinten)
  p.r(140, 44, 40, 76, '#5a6678'); p.r(142, 48, 36, 72, '#9aa6b8'); p.r(159, 48, 2, 72, '#5a6678'); p.r(150, 38, 20, 5, '#111722'); pixText(g, 152, 39, 'E', VC.akzent, 4);
  p.r(184, 74, 4, 8, '#111722'); p.px(185, 76, VC.akzent);
  // Glastür Druckerei (rechts)
  p.r(272, 40, 40, 80, '#5a6678'); p.r(275, 44, 34, 76, VC.glas); p.dith(275, 44, 34, 76, VC.glas, VC.glas2); p.r(291, 44, 2, 76, '#5a6678');
  p.r(270, 30, 44, 9, '#111722'); pixText(g, 273, 32, 'DRUCKEREI', '#ffffff', 4);
  // Plakat
  p.r(214, 44, 44, 52, '#f4efe2'); p.r(214, 44, 44, 10, VC.rot); pixText(g, 217, 47, 'NEU!', '#fff', 4);
  p.r(218, 58, 36, 2, '#333'); p.r(218, 62, 30, 2, '#333'); p.r(218, 70, 36, 20, '#8a8070'); p.r(220, 80, 32, 10, '#6b6254'); p.r(232, 72, 8, 8, '#a8a090');
  pixText(g, 217, 91, 'DRUCK 18:00', VC.rot, 3);
  // Empfangstresen (links)
  p.r(46, 96, 80, 28, '#1a2232'); p.r(46, 94, 84, 4, VC.akzent); p.r(50, 100, 72, 20, '#222c40');
  p.r(56, 86, 14, 9, '#111'); p.r(57, 87, 12, 7, '#3a6aa0'); p.r(62, 95, 2, 1, '#111');
  p.r(96, 90, 8, 4, '#ffe66a'); // Klebezettel
  // Sofa
  p.r(4, 104, 38, 16, VC.rot2); p.r(4, 96, 38, 10, VC.rot); p.r(4, 120, 3, 3, '#111'); p.r(39, 120, 3, 3, '#111');
  // Pflanze
  p.r(122, 106, 12, 14, '#c8b090'); p.circ(128, 96, 9, PAL.gr3); p.circ(124, 92, 5, PAL.gr4); p.circ(133, 99, 5, PAL.gr2);
  // Kaffeeautomat
  p.r(190, 66, 22, 54, '#202a3a'); p.r(193, 70, 16, 18, '#4a5a70'); p.r(194, 71, 14, 6, '#ffd23f'); pixText(g, 195, 72, 'KAFFEE', '#202a3a', 3);
  p.r(195, 92, 12, 10, '#111'); p.r(198, 96, 6, 6, F.kaffeeGeholt ? '#111' : '#e7dcc0'); p.r(205, 80, 3, 3, '#c0c0c0');
  p.tiles(120, VC.boden, VC.boden2, 10);
};

ART.aufzug = (p, g, t, F) => {
  p.r(0, 0, W, H, '#1a1f2a');
  p.r(60, 6, 200, 120, '#8a96a8'); p.dith(62, 8, 196, 116, '#8a96a8', '#7e8a9c');
  p.r(60, 6, 200, 4, '#b8c2d0'); for (let i = 70; i < 260; i += 26) p.r(i, 10, 1, 114, '#6e7a8c');
  // Spiegel
  p.r(80, 20, 60, 60, '#5a6a80'); p.r(82, 22, 56, 56, '#9cb4cc'); p.line(90, 30, 110, 50, '#c8d8e8'); p.line(96, 28, 118, 50, '#c8d8e8');
  // Bedienfeld
  p.r(196, 24, 40, 84, '#2a2f3a'); p.r(198, 26, 36, 80, '#3a4150');
  const fl = [['D', 32], ['2', 46], ['E', 60], ['K', 74]];
  fl.forEach(([n, y]) => { p.circ(208, y + 4, 4, '#c8c8c8'); p.circ(208, y + 4, 3, '#e8e8e8'); pixText(g, 206, y + 2, n, '#222', 4); p.r(215, y + 3, 16, 2, '#8a8a8a'); });
  p.r(200, 90, 32, 10, '#111'); pixText(g, 202, 92, 'AUSWEIS', VC.akzent, 3);
  p.r(0, 126, W, 24, '#2a2a2a'); p.dith(0, 126, W, 24, '#2a2a2a', '#333');
  pixText(g, 72, 112, 'Bitte Etage wählen', '#2a2f3a', 4);
};

ART.lektorat = (p, g, t, F) => {
  p.r(0, 0, W, 120, '#e9e2d0'); p.r(0, 0, W, 4, '#c8bfa8');
  // Fenster mit Himmel
  for (const x of [20, 236]) { p.r(x, 14, 64, 50, '#5a5040'); p.bands(x + 2, 16, 60, 46, t === 'eve' ? SKY.eve : SKY.day); p.cloud(x + 30, 30); p.r(x + 31, 16, 2, 46, '#5a5040'); p.r(x + 2, 38, 60, 2, '#5a5040'); p.r(x, 62, 64, 4, '#c8bfa8'); }
  // Regal mit Büchern
  p.shelf(104, 10, 112, 4, 14);
  p.r(104, 66, 112, 2, '#5a3a22');
  // Schreibtisch
  p.r(30, 92, 120, 6, VC.holz); p.r(34, 98, 4, 24, '#5a3a22'); p.r(142, 98, 4, 24, '#5a3a22');
  p.r(70, 70, 34, 22, '#222'); p.r(72, 72, 30, 17, F.lektronFassungGesehen ? '#0a1a0a' : '#1c3a6a');
  if (F.lektronFassungGesehen) { for (let y = 74; y < 88; y += 3) p.r(74, y, 20 + (y % 7), 1, '#7cff7c'); } else { p.r(74, 75, 18, 1, '#fff'); p.r(74, 78, 22, 1, '#fff'); p.r(74, 81, 14, 1, '#fff'); }
  p.r(85, 92, 4, 1, '#222'); p.r(80, 91, 14, 2, '#333');
  // Papierstapel & Stift
  p.r(110, 86, 22, 6, PAL.white); p.r(111, 84, 20, 2, '#f0ece0'); p.r(112, 82, 18, 2, PAL.white); p.r(114, 85, 12, 1, VC.rot);
  if (!F.stiftGenommen) { p.line(40, 90, 52, 88, VC.rot); p.px(39, 90, '#111'); }
  // Pinnwand
  p.r(230, 72, 70, 40, '#b88a5a'); p.r(232, 74, 66, 36, '#c89a6a');
  p.r(236, 78, 16, 12, '#ffe66a'); p.r(256, 80, 18, 14, PAL.white); p.r(278, 76, 16, 12, '#8ad0ff'); p.r(240, 94, 22, 12, PAL.white); p.r(266, 96, 26, 10, '#ffb0a0');
  p.px(244, 79, VC.rot); p.px(264, 81, VC.rot); p.px(286, 77, VC.rot);
  // Pflanze
  p.r(176, 104, 10, 16, '#a85a3a'); p.circ(181, 96, 8, PAL.gr3); p.circ(178, 92, 4, PAL.gr4);
  p.planks(0, 120, W, 30, '#9a7a52', '#86683f');
};

ART.archiv = (p, g, t, F) => {
  p.r(0, 0, W, 120, '#2a2622'); p.bricks(0, 0, W, 120, '#3a332c', '#2a2420', 14, 7, '#463d34');
  // Regale mit Kartons
  for (const x of [8, 80]) {
    p.r(x, 14, 64, 106, '#4a3a2a');
    for (let r = 0; r < 4; r++) { const y = 18 + r * 25; p.r(x + 2, y + 20, 60, 3, '#6b4f33'); for (let i = 0; i < 3; i++) { p.r(x + 4 + i * 20, y + 4, 17, 16, i % 2 ? '#b8946a' : '#a8845a'); p.r(x + 8 + i * 20, y + 9, 9, 4, PAL.white); } }
  }
  // Lampe
  p.r(200, 0, 1, 20, '#111'); p.poly([[192, 20], [209, 20], [205, 14], [196, 14]], '#5a5a3a'); p.r(198, 20, 5, 2, '#ffe9a0');
  g.fillStyle = 'rgba(255,230,150,.08)'; g.beginPath(); g.moveTo(194, 22); g.lineTo(150, 124); g.lineTo(254, 124); g.lineTo(207, 22); g.fill();
  // Tisch mit Schreibmaschine
  p.r(170, 92, 66, 5, '#6b4f33'); p.r(174, 97, 3, 25, '#4a3a2a'); p.r(229, 97, 3, 25, '#4a3a2a');
  p.r(184, 80, 30, 12, '#2a2a2a'); p.r(186, 76, 26, 5, '#3a3a3a'); p.r(190, 70, 18, 7, '#f4efe2'); p.r(186, 84, 26, 1, '#888'); p.r(186, 87, 26, 1, '#888');
  p.r(218, 86, 14, 6, '#e8dcc0'); p.r(219, 85, 12, 1, '#f4efe2');
  // Sessel
  p.r(140, 96, 26, 24, '#6a2a2a'); p.r(138, 84, 30, 14, '#7a3434'); p.r(136, 98, 6, 16, '#5a2222'); p.r(164, 98, 6, 16, '#5a2222');
  // Tür zum Serverraum (rechts)
  p.r(262, 40, 44, 82, '#5a6070'); p.r(266, 44, 36, 78, '#7a8090'); p.r(266, 60, 36, 1, '#5a6070'); p.r(266, 90, 36, 1, '#5a6070');
  p.r(270, 30, 30, 8, '#111'); pixText(g, 272, 32, 'SERVER', '#7cff7c', 3);
  p.r(254, 72, 6, 10, '#111'); p.r(255, 74, 4, 2, F.serverOffen ? '#7cff7c' : VC.rot);
  // Aufzug links
  p.r(0, 120, W, 30, '#3a3530'); p.dith(0, 122, W, 28, '#3a3530', '#332e2a');
};

ART.serverraum = (p, g, t, F) => {
  p.r(0, 0, W, H, '#0b0f14');
  for (const x of [8, 40, 248, 280]) {
    p.r(x, 18, 28, 104, '#1a222c'); p.r(x + 2, 20, 24, 100, '#121820');
    for (let y = 24; y < 118; y += 6) { p.r(x + 4, y, 20, 4, '#202a36'); p.px(x + 6, y + 1, (x + y) % 3 ? '#3aff6a' : '#ffb03a'); p.px(x + 9, y + 1, (x * y) % 5 ? '#3aff6a' : '#1a8a3a'); }
  }
  // Kabel
  p.line(76, 0, 100, 40, '#2a2a3a'); p.line(244, 0, 220, 40, '#2a2a3a');
  p.r(0, 122, W, 28, '#151a22'); for (let i = 0; i < W; i += 20) p.r(i, 122, 1, 28, '#202834'); p.r(0, 136, W, 1, '#202834');
};

ART.druckerei = (p, g, t, F) => {
  p.r(0, 0, W, 120, '#4a4540'); p.r(0, 0, W, 14, '#3a3530');
  for (let i = 10; i < W; i += 60) { p.r(i, 2, 40, 8, '#e8e8d0'); }
  // Druckmaschine
  p.r(70, 52, 170, 68, '#3a5a7a'); p.r(70, 52, 170, 6, '#4a6a8a'); p.r(74, 60, 162, 4, '#2a4a6a');
  for (const x of [100, 140, 180, 220]) { p.circ(x, 84, 13, '#2a2a2a'); p.circ(x, 84, 10, '#888'); p.circ(x, 84, 4, '#444'); }
  p.r(78, 100, 154, 14, '#2a4a6a'); p.r(244, 74, 22, 46, '#2a4a6a'); p.r(248, 78, 14, 10, '#111'); p.r(249, 79, 12, 6, F.druckLaeuft ? '#7cff7c' : '#ffd23f');
  p.circ(255, 98, 4, VC.rot); p.r(250, 108, 10, 4, '#111');
  // Papierbahn
  p.r(30, 92, 40, 4, PAL.white); p.r(10, 100, 30, 20, '#f4efe2'); p.r(12, 96, 26, 4, '#f4efe2'); p.r(12, 104, 26, 1, '#ccc'); p.r(12, 110, 26, 1, '#ccc');
  // Plakate
  p.r(276, 22, 36, 44, '#f4efe2'); p.r(276, 22, 36, 8, VC.rot); pixText(g, 279, 24, 'LAUT!', '#fff', 4); p.r(282, 36, 24, 18, '#333'); p.ell(294, 45, 8, 6, '#ffd23f');
  p.r(16, 24, 40, 30, '#f4efe2'); pixText(g, 19, 27, 'Gutenberg', '#333', 3); p.r(20, 34, 32, 16, '#8a8070');
  p.r(0, 120, W, 30, '#55504a'); p.dith(0, 120, W, 30, '#55504a', '#4c4842');
  p.r(0, 120, W, 2, '#ffd23f'); for (let i = 0; i < W; i += 12) p.r(i, 120, 6, 2, '#222');
};

ART.dach = (p, g, t, F) => {
  p.sky(t, 96);
  if (t === 'day') { p.cloud(70, 18); p.cloud(250, 28); }
  p.hills(66, t === 'eve' ? '#3a3050' : PAL.gr3, t === 'eve' ? '#2a2440' : PAL.gr2);
  // Külsheim in der Ferne: Kirchturm und Häuser
  p.r(214, 56, 10, 28, '#b8a890'); p.poly([[212, 57], [219, 40], [226, 57]], PAL.rf2); p.cross(219, 34, 6, PAL.gold);
  for (let i = 150; i < 300; i += 14) { p.r(i, 72 + (i % 3) * 2, 12, 14, (i % 28) ? '#e8dcc0' : '#d8c8a8'); p.poly([[i - 1, 73 + (i % 3) * 2], [i + 6, 66 + (i % 3) * 2], [i + 13, 73 + (i % 3) * 2]], PAL.rf2); }
  p.r(40, 70, 40, 18, '#c8b898'); p.r(46, 58, 8, 14, '#a89878'); p.poly([[44, 60], [50, 52], [56, 60]], PAL.rf1);
  // Geländer
  p.r(0, 90, W, 2, '#888'); for (let i = 0; i < W; i += 10) p.r(i, 90, 1, 30, '#888'); p.r(0, 104, W, 1, '#777');
  // Tisch, Sonnenschirm
  p.r(120, 98, 2, 24, '#ddd'); p.poly([[96, 62], [121, 50], [146, 62]], VC.rot); p.r(96, 62, 50, 2, VC.rot2);
  p.r(106, 104, 30, 3, '#eee'); p.r(120, 107, 2, 14, '#bbb');
  p.r(116, 99, 6, 5, PAL.white); p.r(126, 100, 8, 4, '#ffe66a');
  // Kantinentür (links)
  p.r(0, 30, 30, 92, '#5a6678'); p.r(2, 34, 26, 88, VC.glas); p.r(0, 22, 32, 7, '#111'); pixText(g, 1, 23, 'KANTINE', '#fff', 3);
  // Pflanzkübel
  p.r(270, 106, 30, 16, '#8a6a4a'); p.bush(278, 104, PAL.gr4, PAL.gr3); p.bush(292, 104, PAL.gr3, PAL.gr2);
  p.planks(0, 122, W, 28, '#a08060', '#8a6a4a');
  if (t === 'eve') p.r(0, 0, W, H, 'rgba(255,120,40,.08)');
};

/* ---------- Eigene Figuren ---------- */
function drawLektron(g, x, y, f, talking, aus) {
  const p = painter(g);
  p.r(x - 36, y - 86, 72, 86, '#c8c0a8'); p.r(x - 36, y - 86, 72, 4, '#e0d8c0'); p.r(x - 36, y - 86, 4, 86, '#a8a088');
  p.r(x - 28, y - 78, 56, 40, '#222'); p.r(x - 26, y - 76, 52, 36, aus ? '#0a0a0a' : '#0a2a12');
  if (!aus) {
    const blink = (f >> 4) % 12 === 0;
    p.r(x - 16, y - 66, 8, blink ? 1 : 6, '#7cff7c'); p.r(x + 8, y - 66, 8, blink ? 1 : 6, '#7cff7c');
    if (talking && (f >> 2) % 2) p.r(x - 10, y - 52, 20, 6, '#7cff7c'); else p.r(x - 10, y - 50, 20, 2, '#7cff7c');
    for (let i = 0; i < 4; i++) p.px(x - 24 + ((f + i * 13) % 48), y - 74, '#3aaa4a');
  } else { p.r(x - 2, y - 59, 4, 2, '#333'); }
  // Bandlaufwerke
  for (const dx of [-24, 6]) { p.r(x + dx, y - 32, 18, 18, '#888'); p.circ(x + dx + 5, y - 23, 4, '#333'); p.circ(x + dx + 13, y - 23, 4, '#333'); p.px(x + dx + 5 + ((f >> 2) % 2), y - 23, '#aaa'); }
  for (let i = 0; i < 6; i++) p.px(x - 30 + i * 4, y - 8, aus ? '#333' : (((f >> 3) + i) % 3 ? '#ff5a3a' : '#ffd23f'));
  pixText(g, x - 30, y - 6, 'LEKTRON 3000', '#555', 3);
}
function drawGrauSchlaeft(g, x, y, f) {
  const p = painter(g);
  drawBust(g, x, y - 2, { robe: '#5a5a62', style: 'kurz', hair: '#d0d0d0', beard: '#d0d0d0' });
  p.r(x - 4, y - 19, 8, 1, PAL.sk2);
  const k = (f >> 5) % 3; pixText(g, x + 8 + k * 2, y - 30 - k * 4, 'z', '#ffffff', 5); if (k > 0) pixText(g, x + 14 + k, y - 38 - k * 3, 'Z', '#cccccc', 6);
}
