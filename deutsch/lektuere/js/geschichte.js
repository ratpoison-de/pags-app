/* Das Foto – Geschichte, Räume und Figuren
   Grafikadventure zur Klassenlektüre „Als die Welt uns gehörte“ (Liz Kessler) für die Klasse 9a (Deutsch, M-Niveau) an der PAGS Külsheim · Entwickler: Thorsten von Plotho-Kettner
   Gestaltungsregeln: Niemand spielt ein Opfer oder einen Täter. Keine Lagerszenen, keine Gewalt, keine Zitate aus dem Roman. Der Raum der Stille kommt ohne Punkte aus. */
'use strict';
const LOOK = {
  sommer: { oben: '#3f6a5a', art: 'anzug', krawatte: '#f0ece0', haar: '#8a8088', frisur: 'bob', hose: '#2e3a44', kette: '#c8a050', laune: 'froh' },
  jonas: { oben: '#5a6a4a', art: 'hoodie', haar: '#c89a4a', frisur: 'undercut', hose: '#3a3a48', haut: HAUT.hell },
  kilian: { oben: '#6a7a8a', art: 'latz', latz: '#3a4a6a', haar: '#a8a4a0', frisur: 'glatze', bart: 'schnauz', hut: 'schieber', hutfarbe: '#4a4038', hose: '#3a4a6a', breit: 2, alt: 1 },
  ruth: { oben: '#4a5a8a', art: 'mantel', haar: '#f0ece8', frisur: 'bob', schal: '#c86a7a', hose: '#3a3a4a', alt: 1, laune: 'froh' },
  gast1: { oben: '#6a5a4a', art: 'anzug', krawatte: '#5a2f2a', haar: '#c8c4bc', frisur: 'kurz', bart: 'voll', hose: '#4a4038', alt: 1 },
  gast2: { oben: '#a84a6a', art: 'pulli', haut: HAUT.oliv, haar: '#2a1c16', frisur: 'zopf', hose: '#3a4a6a' },
  gast3: { oben: '#3a3a48', art: 'hemd', haut: HAUT.braun, haar: '#1e1614', frisur: 'locken', brille: 1, hose: '#2a2a34' }
};
const DINGE = {
  taschenlampe: { name: 'Taschenlampe', x: 'Eine Taschenlampe vom Empfang. Die Batterie ist zum Glück voll.', bild: DBILD.taschenlampe },
  sicherung: { name: 'Sicherung', x: 'Eine neue Sicherung für den Sicherungskasten im Foyer.', bild: DBILD.sicherung },
  schilder: { name: 'Namensschilder', x: 'Drei Schilder: „Leo“, „Elsa“, „Max“. Sie sind beim Sturm von den Sockeln gefallen.', bild: DBILD.schilder },
  negativ: { name: 'Negativ', x: 'Ein Negativ. Hell ist dunkel, dunkel ist hell. Man erkennt ein Riesenrad und drei Gestalten. Damit kann man einen neuen Abzug machen.', bild: DBILD.negativ },
  tee: { name: 'Teekanne', x: 'Eine Thermoskanne mit heißem Tee. Zucker ist schon drin.', bild: DBILD.tee },
  tafeln: { name: 'Fünf Tafeln', x: 'Fünf Tafeln für die Zeitleiste in Raum 2. Die Jahreszahlen stehen nur auf der Rückseite.', bild: DBILD.tafeln },
  garn: { name: 'Drei Fäden', x: 'Garn in Rot, Blau und Grün. Rot für Leo, Blau für Elsa, Grün für Max.', bild: DBILD.garn },
  entwickler: { name: 'Flasche A', x: '„A – Entwickler. Macht das Bild sichtbar.“ Bis eben war sie ein Türstopper.', bild: DBILD.entwickler },
  stoppbad: { name: 'Flasche B', x: '„B – Stoppbad. Beendet die Entwicklung.“ Bis eben war sie eine Blumenvase.', bild: DBILD.stoppbad },
  fixierer: { name: 'Flasche C', x: '„C – Fixierer. Macht das Bild haltbar.“ Bis eben war sie eine Bücherstütze.', bild: DBILD.fixierer },
  foto: { name: 'Foto', x: 'Das Riesenrad, drei Kinder, Arm in Arm. Sie wissen nicht, was kommt.', bild: DBILD.foto, schau: () => fotoKarte() }
};
const FLASCHEN = ['entwickler', 'stoppbad', 'fixierer'];
const KOMBI = { 'schilder+garn': () => ich('Die Schilder gehören auf die Sockel, nicht an eine Leine.') };
FLASCHEN.forEach((a, i) => { FLASCHEN.slice(i + 1).forEach(b => { KOMBI[a + '+' + b] = () => ich('Besser nicht zusammenschütten. Jede Flasche hat ihre eigene Schale im Labor.'); }); KOMBI['negativ+' + a] = () => ich('Nicht hier. Dafür gibt es das Fotolabor hinter dem Magazin.'); });
const fotoKarte = () => karte('<div class="karte"><canvas class="fotocv" width="64" height="46" style="width:min(100%,430px);image-rendering:pixelated"></canvas><p class="klein">Für die Ausstellung nachgestellt</p></div>', 'Zurück', o => fotoBild(new Maler(o.querySelector('.fotocv').getContext('2d')), 0, 0, 1, 4));
const flaschenDa = () => F.fA && F.fB && F.fC;

/* ================= RÄUME ================= */
const RAEUME = {
  foyer: {
    name: 'Foyer', w: 480, start: [170, 138, 1], musik: G => G.F.licht ? 'ruhig' : 'dunkel', lauf: { x1: 14, x2: 468, y1: 125, y2: 146 }, bild: BILDER.foyer,
    unten: (p, g, t, F, G) => { if (G.kap === 5) return; for (let i = 0; i < 16; i++) { const k = (t / 26 + i * 23) % 66, x = 10 + (i * 11 + k * .5) % 36; if (Math.round(x) === 27 || Math.round(x) === 28) continue; p.px(x, 37 + k, '#e8f0ff'); } },
    vorn: (p, g, t, F, G) => { if (!F.licht) { dunkelheit(g, 480, G.x, G.y - 26, hat('taschenlampe') ? 52 : 34); p.r(390, 40, 22, 7, '#1a6a3a'); p.textM(401, 41, 'EXIT', '#c8ffd8'); p.licht(401, 44, 18, '#40ff80', .06, 3); } },
    stellen: [
      { id: 'eingang', name: 'Eingang', x: 6, y: 34, w: 44, h: 84, steh: [30, 128], schau: () => ich(E.G.kap === 5 ? 'Draußen glitzert der Schnee in der Sonne. Die ersten Gäste kommen.' : 'Draußen tobt ein Schneesturm. Bei dem Wetter fährt kein Bus.'), benutze: () => ich(E.G.kap === 5 ? 'Jetzt gehe ich nicht. Gleich geht es los.' : 'Bei dem Sturm? Drinnen werde ich gebraucht.') },
      { id: 'tresen', nurBild: 1, tiefe: 121, x: 70, y: 92, w: 68, h: 28, bild: (p, x, y) => { p.r(x, y, 68, 28, '#7a5236'); p.bretter(x, y + 3, 68, 25, '#8a5f40', 9); p.r(x - 2, y - 2, 72, 5, '#c89a68'); p.r(x - 2, y - 2, 72, 1, '#e8c498'); p.r(x + 6, y - 7, 12, 5, '#fbf6e8'); p.r(x + 22, y - 4, 9, 2, '#d8d0bc'); } },
      { id: 'lampeT', name: 'Taschenlampe', x: 116, y: 82, w: 17, h: 10, tiefe: 122, funkelt: 1, when: G => !G.F.lampeDa, steh: [124, 130], bild: (p, x, y) => { p.r(x + 1, y + 3, 9, 5, '#2a2a34'); p.r(x + 1, y + 3, 9, 1, '#6a6a78'); p.poly([[x + 10, y + 2], [x + 15, y], [x + 15, y + 10], [x + 10, y + 8]], '#c8a050'); p.r(x + 15, y + 1, 1, 8, '#fff4c0'); }, schau: 'Eine Taschenlampe liegt auf dem Tresen.', std: 'nimm', nimm: async () => { F.lampeDa = 1; rein('taschenlampe'); await ich('Eine Taschenlampe. Genau das Richtige für ein dunkles Magazin.'); } },
      { id: 'rahmen', name: 'Leerer Rahmen', x: 166, y: 26, w: 92, h: 62, steh: [212, 128], schau: () => ich(F.fotoHaengt ? 'Das Foto hängt jetzt drinnen im Saal.' : 'Ein großer, leerer Rahmen. „Hier fehlt etwas.“ Der wichtigste Platz der ganzen Ausstellung.'), mit: { foto: () => ich('Frau Sommer möchte es morgen im Saal aufhängen. Da gehört es hin.') } },
      { id: 'saal', name: 'Tür zum Saal', x: 279, y: 58, w: 34, h: 62, steh: [296, 128], weg: ['saal', 60, 138, 1], zu: G => G.kap < 5 ? 'Der Saal ist erst morgen zur Eröffnung offen.' : null, schau: 'Der Veranstaltungssaal. Morgen um zehn ist hier die Eröffnung.' },
      { id: 'kasten', name: 'Sicherungskasten', x: 334, y: 64, w: 24, h: 30, tiefe: 90, steh: [346, 129], bild: (p, x, y, t, F) => { p.r(x, y, 24, 30, '#8a9098'); p.r(x + 1, y + 1, 22, 28, '#b8bec4'); p.r(x + 3, y + 4, 18, 14, '#3a3e44'); for (let i = 0; i < 3; i++) { const an = F.licht || i !== 1; p.r(x + 5 + i * 6, y + 6, 4, 9, an ? '#f0ece0' : '#2a1a14'); p.r(x + 5 + i * 6, y + 13, 4, 1, an ? '#4ac070' : '#c83a2a'); } p.poly([[x + 11, y + 20], [x + 15, y + 20], [x + 12, y + 24], [x + 15, y + 24], [x + 9, y + 28], [x + 11, y + 24]], '#c8a020'); if (!F.licht && Math.floor(t / 500) % 2) p.r(x + 11, y + 13, 4, 1, '#ff6a50'); }, schau: () => ich(F.licht ? 'Alle drei Lämpchen leuchten grün.' : 'Die mittlere Sicherung ist durchgebrannt. Ich brauche eine neue.'), benutze: () => ich(F.licht ? 'Lieber nichts mehr anfassen.' : 'Die Sicherung ist hinüber. Ersatz gibt es im Magazin.'), mit: { sicherung: () => lichtAn() } },
      { id: 'aus', name: 'Zur Ausstellung', x: 375, y: 58, w: 34, h: 62, steh: [392, 128], weg: ['raum36', 40, 136, 1], zu: G => G.F.licht ? null : 'In den Ausstellungsräumen ist es stockdunkel. Da stolpere ich nur über etwas Wertvolles.', schau: 'Hier geht es in die Ausstellung.' },
      { id: 'mag', name: 'Zum Magazin', x: 435, y: 58, w: 34, h: 62, steh: [452, 128], weg: ['magazin', 38, 136, 1], zu: G => G.F.licht || hat('taschenlampe') ? null : 'Da drin sieht man die Hand vor Augen nicht. Ohne Lampe gehe ich nicht hinein.', schau: 'Das Magazin. Hier lagert alles, was gerade nicht gebraucht wird.' },
      { id: 'pflanze', name: 'Zimmerpflanze', x: 257, y: 80, w: 22, h: 39, steh: [268, 128], schau: 'Eine Zimmerpflanze. Jemand hat ihr ein Schild geschrieben: „Bitte nicht gießen, das macht schon Herr Kilian.“' }
    ],
    personen: [
      { id: 'sommer', name: 'Frau Sommer', x: 103, y: 119, tiefe: 112, dir: 0, fest: 1, o: LOOK.sommer, box: [90, 68, 26, 22], steh: [150, 132], when: G => G.kap < 5, schau: 'Mira Sommer, die Leiterin des Museums. Sie telefoniert, sucht Zettel und lächelt trotzdem.', rede: () => redeSommer(), neinDanke: 'Danke, aber das brauchst du bestimmt noch.' },
      { id: 'jonas', name: 'Jonas', x: 228, y: 137, dir: 0, o: LOOK.jonas, when: G => G.kap === 1 && !G.F.licht, schau: 'Jonas aus der Parallelklasse. Er hält sein Handy hoch und sucht Empfang.', rede: () => gespraech('jonas', [{ t: 'Hast du das Buch gelesen?', tu: () => sag('jonas', 'Den Klappentext. Und eine Zusammenfassung. Halb.') }, { t: 'Warum bist du hier?', tu: () => sag('jonas', 'Weil dafür Mathe ausgefallen ist. Und jetzt sitze ich im Dunkeln. Karma.') }, { t: 'Interessiert dich das Thema gar nicht?', tu: () => sag('jonas', 'Ist halt ewig her. Was hat das mit mir zu tun?') }], ['Hilf mir doch mal.', 'Ich halte hier die Stellung.']), neinDanke: 'Nee, behalt mal.' }
    ]
  },

  magazin: {
    name: 'Magazin', start: [38, 136, 1], musik: G => G.F.licht ? 'ruhig' : 'dunkel', lauf: { x1: 16, x2: 304, y1: 125, y2: 146 }, bild: BILDER.magazin,
    vorn: (p, g, t, F, G) => { if (!F.licht) dunkelheit(g, 320, G.x, G.y - 34, 62); },
    stellen: [
      { id: 'foyer', name: 'Zurück ins Foyer', x: 4, y: 58, w: 36, h: 62, steh: [22, 128], weg: ['foyer', 440, 136, -1], schau: 'Zurück ins Foyer.' },
      { id: 'labor', name: 'Zum Fotolabor', x: 281, y: 58, w: 34, h: 62, steh: [298, 128], weg: ['labor', 44, 136, 1], zu: G => G.F.licht ? null : 'Ohne Strom hat ein Fotolabor wenig Sinn.', schau: 'Eine Tür mit rotem Licht darüber. Das alte Fotolabor.' },
      { id: 'elektro', name: 'Kiste „Elektro“', x: 112, y: 60, w: 26, h: 18, tiefe: 100, steh: [126, 130], bild: (p, x, y, t, F) => { p.r(x, y, 26, 18, '#4a7a9a'); p.r(x, y, 26, 1, '#7aa8c8'); p.poly([[x + 14, y + 3], [x + 9, y + 10], [x + 13, y + 10], [x + 11, y + 16], [x + 17, y + 8], [x + 13, y + 8]], '#ffd84a'); if (!F.sicherungDa && (t / 300 | 0) % 3 === 0) p.px(x + 22, y + 3, '#ffffff'); }, schau: () => ich(F.sicherungDa ? 'Kabel, Stecker, Glühbirnen. Sicherungen habe ich schon.' : 'Eine Kiste mit einem Blitz darauf: Elektro.'), std: 'benutze', benutze: () => elektroKiste(), nimm: () => elektroKiste() },
      { id: 'oben', name: 'Kiste ganz oben', x: 116, y: 28, w: 54, h: 22, tiefe: 90, steh: [142, 130], bild: (p, x, y) => { p.r(x, y + 1, 54, 21, '#a8845a'); p.r(x, y + 1, 54, 1, '#d0ac80'); p.r(x + 52, y + 1, 2, 21, '#7a5e3c'); p.r(x + 6, y + 7, 42, 9, '#f4ecd8'); p.textM(x + 27, y + 9, 'TAFELN 38', '#3a3026'); }, schau: '„Tafeln 38“ steht darauf. Die Kiste steht ganz oben, da komme ich nicht heran.', nimm: () => ich(F.tafelnDa ? 'Die Tafeln habe ich schon.' : 'Zu hoch. Dafür braucht man eine Leiter. Und die gehört Herrn Kilian.'), benutze: () => ich(F.tafelnDa ? 'Die Tafeln habe ich schon.' : 'Zu hoch. Ich frage besser Herrn Kilian.') },
      { id: 'naehkasten', name: 'Nähkästchen', x: 84, y: 88, w: 24, h: 18, tiefe: 105, steh: [96, 130], funkelt: 0, bild: (p, x, y, t, F) => { p.r(x, y + 3, 24, 15, '#c86a7a'); p.r(x, y + 3, 24, 1, '#f0a0ac'); p.r(x + 10, y, 4, 4, '#8a4a54'); if (!F.garnDa) for (const [a, c] of [[3, '#c8443a'], [10, '#3a6ac0'], [17, '#4a9a5a']]) { p.r(x + a, y + 7, 4, 7, c); p.r(x + a, y + 6, 4, 1, '#f0e0c0'); p.r(x + a, y + 14, 4, 1, '#f0e0c0'); } }, schau: () => ich(F.garnDa ? 'Nadeln, Knöpfe, ein Fingerhut.' : 'Ein Nähkästchen mit rotem, blauem und grünem Garn.'), std: 'benutze', benutze: () => garnNehmen(), nimm: () => garnNehmen() },
      { id: 'werkbank', name: 'Werkbank', x: 186, y: 24, w: 40, h: 40, fern: 1, schau: 'Jedes Werkzeug hängt an seinem Platz. Jedes hat einen aufgemalten Umriss.' },
      { id: 'stoff', name: 'Regal', x: 50, y: 56, w: 58, h: 22, fern: 1, schau: 'Kisten mit Rahmen, Stoff und Leim. Alles, was eine Ausstellung zusammenhält.' }
    ],
    personen: [{ id: 'kilian', name: 'Herr Kilian', x: 224, y: 135, dir: 0, o: LOOK.kilian, when: G => G.kap < 4, schau: 'Herr Kilian, der Hausmeister. Er kennt hier jede Schraube mit Vornamen.', rede: () => redeKilian(), neinDanke: 'Lass mal. Hier liegt schon genug herum.', geben: { tee: () => teeGeben() } }]
  },

  raum36: {
    name: 'Raum 1: Wien 1936', w: 420, start: [40, 136, 1], musik: 'prater', lauf: { x1: 14, x2: 408, y1: 124, y2: 146 }, bild: BILDER.raum36,
    stellen: [
      { id: 'foyer', name: 'Zum Foyer', x: 7, y: 58, w: 34, h: 62, steh: [24, 128], weg: ['foyer', 392, 134, -1], schau: 'Zurück ins Foyer.' },
      { id: 'weiter', name: 'Raum 2: 1938', x: 377, y: 58, w: 34, h: 62, steh: [394, 128], weg: ['raum38', 40, 136, 1], zu: G => G.kap < 2 ? 'Raum 2 ist noch nicht dran. Erst bringe ich hier alles in Ordnung.' : null, schau: 'Hier geht es ins Jahr 1938.' },
      { id: 'rad', name: 'Riesenrad-Modell', x: 56, y: 32, w: 54, h: 66, tiefe: 90, steh: [84, 128], bild: (p, x, y, t, F) => riesenrad(p, 83, 60, 24, F.radLaeuft && !E.turbo ? (F.negativDa ? t / 5200 : .52) : 0, F.radLaeuft), schau: () => ich(F.radLaeuft ? 'Das Riesenrad dreht sich. In jeder Gondel brennt ein kleines Licht.' : 'Ein Modell vom Wiener Riesenrad. An der Seite ist ein Schalter.'), std: 'benutze', benutze: () => radStarten() },
      { id: 'negativ', name: 'Etwas in der Gondel', x: 74, y: 80, w: 20, h: 14, tiefe: 92, funkelt: 1, when: G => G.F.radLaeuft && !G.F.negativDa, steh: [84, 128], bild: (p, x, y) => { p.r(x + 3, y + 3, 14, 9, '#1a1420'); p.r(x + 4, y + 4, 12, 7, '#7a6a8a'); p.r(x + 7, y + 6, 2, 4, '#c8b8d8'); p.r(x + 11, y + 6, 2, 4, '#c8b8d8'); }, schau: 'In der untersten Gondel klemmt etwas Dunkles, Glänzendes.', std: 'nimm', nimm: async () => { F.negativDa = 1; rein('negativ'); await ich('Das Negativ! Es muss beim Aufbau in die Gondel gerutscht sein.'); } },
      { id: 'umrisse', name: 'Drei Umrisse', x: 196, y: 60, w: 104, h: 58, tiefe: 118, steh: [248, 130], bild: (p, x, y, t, F) => { silhouette(p, 212, 104, 'leo'); silhouette(p, 248, 104, 'elsa', '#5a4636'); silhouette(p, 284, 104, 'max', '#3f342a'); if (F.schilderDran) { [['LEO', 212, '#f4c8b8'], ['ELSA', 248, '#c8d8f0'], ['MAX', 284, '#c8e4b8']].forEach(([n, a, c]) => { p.r(a - 10, 107, 20, 8, c); p.textM(a, 109, n, '#3a3026'); }); } }, schau: () => ich(F.schilderDran ? 'Leo, Elsa und Max. Nur Umrisse. Wie sie aussehen, stellt sich jeder selbst vor.' : 'Drei Kinder, als Umrisse aus Holz. Die Namensschilder fehlen.'), benutze: () => ich(F.schilderDran ? 'Die Schilder sitzen fest.' : 'Hier gehören Namensschilder hin.'), mit: { schilder: () => schilderDran() } },
      { id: 'schilder', name: 'Schilder auf dem Boden', x: 316, y: 128, w: 30, h: 10, tiefe: 132, funkelt: 1, when: G => !G.F.schilderDa, steh: [306, 140], bild: (p, x, y) => { p.r(x, y + 3, 13, 5, '#f4c8b8'); p.r(x + 10, y, 13, 5, '#c8d8f0'); p.r(x + 16, y + 5, 13, 5, '#c8e4b8'); for (const [a, b] of [[2, 5], [12, 2], [18, 7]]) p.r(x + a, y + b, 8, 1, '#4a4a50'); }, schau: 'Drei kleine Schilder. Sie sind wohl heruntergefallen.', std: 'nimm', nimm: async () => { F.schilderDa = 1; rein('schilder'); await ich('„Leo“, „Elsa“, „Max“. Die gehören auf die Sockel.'); } },
      { id: 'torte', name: 'Geburtstagstorte', x: 322, y: 74, w: 38, h: 24, tiefe: 100, steh: [340, 128], bild: (p, x, y, t) => { p.ell(x + 19, y + 20, 18, 3, '#d8d0bc'); p.r(x + 5, y + 8, 28, 12, '#f0d8b8'); p.r(x + 5, y + 8, 28, 4, '#fff4e4'); p.r(x + 5, y + 14, 28, 2, '#c86a5a'); for (let i = 0; i < 9; i++) { const a = x + 6 + i * 3; p.r(a, y + 3, 1, 5, ['#c8443a', '#3a6ac0', '#4a9a5a'][i % 3]); p.px(a, y + 1 + ((t / 200 + i) % 2 | 0), '#ffd860'); } }, schau: 'Eine Torte aus Gips. Neun Kerzen mit elektrischer Flamme.', std: 'benutze', benutze: () => torte(), nimm: 'Gips. Sehr ungesund.' },
      { id: 'bildp', name: 'Wandbild', x: 114, y: 24, w: 56, h: 72, fern: 1, schau: 'Der Prater im Frühling. Die Farben sind warm. Man ahnt nichts.' },
      { id: 'text1', name: 'Texttafel', x: 310, y: 28, w: 56, h: 38, fern: 1, schau: 'Leo feiert seinen neunten Geburtstag. Wien, 1936.' }
    ],
    personen: [{ id: 'jonas', name: 'Jonas', x: 160, y: 137, dir: 0, o: LOOK.jonas, when: G => G.kap === 1 && G.F.licht, schau: 'Jonas steht vor dem Riesenrad. Er tut so, als würde es ihn nicht interessieren.', rede: () => jonas36(), neinDanke: 'Nee, behalt mal.', geben: { negativ: () => jonas36() } }]
  },

  raum38: {
    name: 'Raum 2: Wien 1938', w: 420, start: [40, 136, 1], musik: 'ernst', lauf: { x1: 14, x2: 408, y1: 124, y2: 146 }, bild: BILDER.raum38,
    stellen: [
      { id: 'zurueck', name: 'Raum 1: 1936', x: 7, y: 58, w: 34, h: 62, steh: [24, 128], weg: ['raum36', 380, 136, -1], schau: 'Zurück ins Jahr 1936.' },
      { id: 'weiter', name: 'Raum 3: Drei Wege', x: 377, y: 58, w: 34, h: 62, steh: [394, 128], weg: ['wege', 40, 136, 1], zu: G => G.kap < 3 ? 'Raum 3 kommt später. Hier fehlt noch etwas.' : null, schau: 'Hier geht es zu den drei Wegen.' },
      { id: 'leiste', name: 'Zeitleiste', x: 50, y: 26, w: 190, h: 50, steh: [120, 128], schau: () => ich(fertig('zeitstrahl') ? 'Von 1933 bis 1939. Sechs Jahre. Schritt für Schritt.' : 'Eine Zeitleiste mit fünf leeren Haken. Die Tafeln fehlen.'), benutze: () => leiste(), mit: { tafeln: () => leiste() } },
      { id: 'wippe', name: 'Wippe mit zwei Häusern', x: 176, y: 88, w: 58, h: 32, tiefe: 120, steh: [204, 130], bild: (p, x, y) => { p.poly([[x + 24, y + 32], [x + 29, y + 18], [x + 34, y + 32]], '#5a5048'); p.linie(x + 2, y + 26, x + 56, y + 12, '#8a6a48', 2); const h = (a, b, c, d) => { p.r(a, b - 9, 12, 9, c); p.poly([[a - 2, b - 9], [a + 6, b - 15], [a + 14, b - 9]], d); p.r(a + 4, b - 5, 4, 5, '#3a3026'); }; h(x + 2, y + 25, '#d8d0c0', '#8a5a4a'); h(x + 44, y + 13, '#d8d0c0', '#5a5a62'); }, schau: 'Eine Wippe mit zwei Häusern. Das eine sinkt, das andere steigt. Darunter steht: „Oben und unten“.', std: 'benutze', benutze: () => wippe() },
      { id: 'bank', name: 'Schulbank in der Ecke', x: 250, y: 90, w: 44, h: 30, tiefe: 120, steh: [272, 130], bild: (p, x, y) => { p.r(x, y + 8, 30, 3, '#a87c4c'); p.r(x, y + 8, 30, 1, '#d0a470'); p.r(x + 2, y + 11, 2, 19, '#5a4a3a'); p.r(x + 26, y + 11, 2, 19, '#5a4a3a'); p.r(x + 32, y + 18, 12, 2, '#a87c4c'); p.r(x + 42, y + 4, 2, 16, '#a87c4c'); p.r(x + 34, y + 20, 2, 10, '#5a4a3a'); p.r(x + 41, y + 20, 2, 10, '#5a4a3a'); p.r(x + 6, y + 5, 9, 3, '#fbf6e8'); }, schau: 'Eine Schulbank, ganz allein in der Ecke. Auf dem Schild steht: „Jüdische Kinder mussten 1938 in Wien getrennt von den anderen sitzen. Bald durften sie ihre Schule gar nicht mehr besuchen.“' },
      { id: 'eimer', name: 'Eimer und Bürste', x: 306, y: 100, w: 24, h: 22, tiefe: 122, steh: [318, 131], bild: (p, x, y) => { p.r(x + 1, y + 6, 14, 14, '#8a9098'); p.r(x + 1, y + 6, 3, 14, '#b8bec4'); p.ell(x + 8, y + 6, 7, 2, '#5a6068'); p.linie(x + 1, y + 6, x + 8, y, '#5a6068'); p.linie(x + 8, y, x + 15, y + 6, '#5a6068'); p.r(x + 16, y + 17, 8, 3, '#a87c4c'); p.r(x + 16, y + 20, 8, 2, '#d8d0b8'); }, schau: '„Nach dem ‚Anschluss‘ zwang man jüdische Menschen, die Straßen zu schrubben. Nachbarn standen daneben und lachten.“ Das steht so auf dem Schild. Mehr nicht.', nimm: 'Nein. Den lasse ich stehen.' },
      { id: 'radio', name: 'Altes Radio', x: 338, y: 78, w: 28, h: 42, tiefe: 119, steh: [352, 130], bild: (p, x, y) => { p.r(x + 6, y + 20, 16, 22, '#e0dccf'); p.r(x + 6, y + 20, 16, 1, '#ffffff'); p.r(x, y, 28, 20, '#4a3020'); p.r(x, y, 28, 1, '#7a5638'); p.r(x + 3, y + 3, 14, 13, '#8a7458'); for (let i = 0; i < 13; i += 2) p.r(x + 3, y + 3 + i, 14, 1, '#6a5640'); p.kreis(x + 22, y + 6, 2, '#c8a050'); p.kreis(x + 22, y + 13, 2, '#c8a050'); }, schau: 'Ein Radio aus den Dreißigerjahren. Aus solchen Geräten kamen die Reden. Heute ist es stumm. Gut so.', benutze: 'Es ist nicht angeschlossen.' },
      { id: 'foto38', name: 'Fotografie', x: 259, y: 25, w: 46, h: 36, fern: 1, schau: 'Eine Straße in Wien, viele Menschen. Einige lachen. Einige schauen weg. Niemand hilft.' },
      { id: 'stopper', name: 'Türstopper', x: 412, y: 96, w: 8, h: 24, when: () => false },
      { id: 'flascheA', name: 'Flasche als Türstopper', x: 364, y: 98, w: 14, h: 23, tiefe: 124, funkelt: 1, when: G => !G.F.flA, steh: [360, 132], bild: (p, x, y) => flascheGross(p, x, y, '#c8862a', 'A'), schau: 'Eine braune Flasche hält die Tür auf. Auf dem Etikett steht: „A – Entwickler“.', std: 'nimm', nimm: async () => { F.flA = 1; rein('entwickler'); await ich('Entwickler für Fotos. Das ist kein Türstopper, das brauche ich noch!'); } }
    ],
    personen: [{ id: 'jonas', name: 'Jonas', x: 146, y: 138, dir: 0, o: LOOK.jonas, when: G => G.kap === 2, schau: 'Jonas steht vor der leeren Zeitleiste. Das Handy hat er weggesteckt.', rede: () => jonas38(), neinDanke: 'Nee, behalt mal.' }]
  },

  wege: {
    name: 'Raum 3: Drei Wege', w: 420, start: [40, 136, 1], musik: 'ernst', lauf: { x1: 14, x2: 408, y1: 124, y2: 146 }, bild: BILDER.wege,
    stellen: [
      { id: 'zurueck', name: 'Raum 2: 1938', x: 7, y: 58, w: 34, h: 62, steh: [24, 128], weg: ['raum38', 380, 136, -1], schau: 'Zurück ins Jahr 1938.' },
      { id: 'karte', name: 'Europakarte', x: 58, y: 20, w: 234, h: 90, steh: [200, 128], schau: () => ich(F.garnDran ? 'Drei Fäden. Alle beginnen in Wien. Keiner endet da, wo er sollte.' : 'Eine Karte von Europa mit sechs Nadeln. Daneben steht: „Rot für Leo, Blau für Elsa, Grün für Max“. Die Fäden fehlen.'), benutze: () => karteWege(), mit: { garn: () => karteWege() } },
      { id: 'hoer', name: 'Hörstation', x: 298, y: 66, w: 26, h: 54, tiefe: 120, steh: [311, 131], bild: (p, x, y) => { p.r(x + 10, y + 20, 6, 34, '#2a3450'); p.r(x + 4, y + 52, 18, 3, '#2a3450'); p.r(x, y + 10, 26, 14, '#d8dce8'); p.r(x, y + 10, 26, 1, '#ffffff'); for (const [a, c] of [[2, '#c8443a'], [10, '#3a6ac0'], [18, '#4a9a5a']]) { p.ring(x + a + 3, y + 5, 3, '#2a2a34'); p.r(x + a - 1, y + 5, 2, 5, c); p.r(x + a + 5, y + 5, 2, 5, c); } }, schau: 'Drei Kopfhörer: rot, blau, grün. Drei Stimmen, die dieselbe Zeit ganz verschieden erzählen.', std: 'benutze', benutze: () => hoerstation() },
      { id: 'stille', name: 'Raum der Stille', x: 327, y: 58, w: 32, h: 62, steh: [343, 128], weg: ['stille', 50, 136, 1], zu: G => G.kap < 4 ? 'Der Raum der Stille. Den hebe ich mir für den Schluss auf.' : null, schau: 'Eine dunkelblaue Tür. Dahinter ist es ganz still.' },
      { id: 'weiter', name: 'Schreibwerkstatt', x: 381, y: 58, w: 34, h: 62, steh: [398, 128], weg: ['schreib', 40, 136, 1], schau: 'Hier geht es in die Schreibwerkstatt.' },
      { id: 'flascheB', name: 'Flasche als Blumenvase', x: 363, y: 94, w: 15, h: 28, tiefe: 123, funkelt: 1, when: G => !G.F.flB, steh: [362, 133], bild: (p, x, y) => { p.linie(x + 6, y + 6, x + 3, y - 4, '#4a8a4a'); p.linie(x + 7, y + 6, x + 11, y - 6, '#4a8a4a'); p.kreis(x + 3, y - 5, 2, '#f0c8d8'); p.kreis(x + 11, y - 7, 2, '#ffffff'); flascheGross(p, x + 1, y + 6, '#4a8a9a', 'B'); }, schau: 'Zwei Blumen in einer blauen Flasche. Auf dem Etikett steht: „B – Stoppbad“.', std: 'nimm', nimm: async () => { F.flB = 1; rein('stoppbad'); await ich('Stoppbad fürs Fotolabor. Die Blumen stelle ich in ein Wasserglas.'); } }
    ],
    personen: [
      { id: 'ruth', name: 'Ältere Dame', x: 96, y: 138, dir: 0, o: LOOK.ruth, when: G => G.kap === 3 || G.kap === 4, schau: () => ich(F.ruthKennt ? 'Ruth Adler aus London. Sie steht lange vor der Nadel, an der „Prag“ steht.' : 'Eine ältere Dame mit weißem Haar und rosa Schal. Sie steht ganz nah vor der Karte.'), rede: () => redeRuth(), neinDanke: 'Das ist lieb. Aber behalten Sie es.' },
      { id: 'jonas', name: 'Jonas', x: 142, y: 138, dir: 0, o: LOOK.jonas, when: G => G.kap === 3, schau: 'Jonas hat das Buch in der Hand. Aufgeschlagen.', rede: async () => { if (!F.jonasLiest) { F.jonasLiest = 1; await sag('jonas', 'Ich lese es jetzt doch. Das Exemplar lag da so herum.'); await ich('Und?'); return sag('jonas', 'Stör mich nicht. Ich muss wissen, wie es weitergeht.'); } return sag('jonas', 'Pst. Elsa ist gerade dran.'); }, neinDanke: 'Pst. Ich lese.' }
    ]
  },

  schreib: {
    name: 'Schreibwerkstatt', start: [40, 136, 1], musik: 'ruhig', lauf: { x1: 16, x2: 304, y1: 125, y2: 146 }, bild: BILDER.schreib,
    unten: (p, g, t) => { for (let i = 0; i < 12; i++) { const k = (t / 34 + i * 17) % 42, x = 260 + (i * 13) % 32; if (Math.abs(x - 276) < 1) continue; p.px(x, 35 + k, '#e8f0ff'); } },
    stellen: [
      { id: 'zurueck', name: 'Raum 3: Drei Wege', x: 7, y: 58, w: 34, h: 62, steh: [24, 128], weg: ['wege', 392, 136, -1], schau: 'Zurück zur Karte.' },
      { id: 'pinnwand', name: 'Pinnwand', x: 54, y: 24, w: 78, h: 56, steh: [94, 128], schau: () => ich(fertig('themen') ? 'Vier Themen, vier Stellen im Roman.' : 'Vier Zettel: Freundschaft, Ausgrenzung, Mut, Verantwortung. Daneben ist noch Platz.'), std: 'benutze', benutze: () => pinnwand() },
      { id: 'maschine', name: 'Schreibmaschine', x: 154, y: 72, w: 30, h: 22, tiefe: 100, steh: [168, 130], bild: (p, x, y, t, F) => { p.r(x + 2, y + 12, 26, 9, '#2e3a44'); p.r(x + 2, y + 12, 26, 1, '#5a6a78'); p.r(x + 5, y + 6, 20, 7, '#3a4854'); p.r(x + 3, y + 5, 24, 2, '#1e262e'); p.r(x + 8, y - 5, 14, 11, '#fffdf5'); if (fertig('schreiben')) for (let i = 0; i < 3; i++) p.r(x + 10, y - 3 + i * 3, 9 - i, 1, '#6a6a78'); for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) p.px(x + 5 + j * 3 + (i % 2), y + 14 + i * 2, '#e8e4d8'); }, schau: () => ich(fertig('schreiben') ? 'Mein Text steckt noch in der Maschine. Er gehört jetzt zur Ausstellung.' : 'Eine alte Schreibmaschine. Ein leeres Blatt ist eingespannt.'), std: 'benutze', benutze: () => schreiben() },
      { id: 'lampe', name: 'Schreibtischlampe', x: 198, y: 68, w: 18, h: 24, tiefe: 100, steh: [206, 130], bild: (p, x, y) => { p.r(x + 6, y + 22, 9, 2, '#3a3026'); p.linie(x + 10, y + 22, x + 12, y + 8, '#c8a050', 1); p.poly([[x, y + 10], [x + 5, y + 1], [x + 15, y + 1], [x + 17, y + 10]], '#3f7a5a'); p.r(x + 1, y + 10, 16, 1, '#ffe9a8'); }, schau: 'Eine grüne Lampe. Gutes Licht zum Schreiben.' },
      { id: 'regal', name: 'Bücherregal', x: 210, y: 28, w: 38, h: 74, steh: [230, 130], schau: 'Tagebücher, Briefe, Erinnerungen. Lauter Menschen, die aufgeschrieben haben, was nicht vergessen werden soll.' },
      { id: 'fenster', name: 'Fenster', x: 256, y: 32, w: 40, h: 48, fern: 1, schau: 'Der Sturm hat nachgelassen. Es schneit ganz leise.' },
      { id: 'flascheC', name: 'Flasche als Bücherstütze', x: 232, y: 5, w: 14, h: 23, tiefe: 90, funkelt: 1, when: G => !G.F.flC, steh: [238, 130], bild: (p, x, y) => { p.buch(x - 5, y + 11, '#a8403a', 11, 4); p.buch(x - 10, y + 12, '#3a6a9a', 10, 4); flascheGross(p, x, y, '#7a5aa0', 'C'); }, schau: 'Oben auf dem Regal stützt eine Flasche die Bücher. Auf dem Etikett steht: „C – Fixierer“.', std: 'nimm', nimm: async () => { F.flC = 1; rein('fixierer'); await ich('Fixierer. Ohne den verschwindet jedes Bild wieder.'); } }
    ]
  },

  stille: {
    name: 'Raum der Stille', start: [50, 136, 1], musik: 'keine', lauf: { x1: 16, x2: 304, y1: 125, y2: 146 }, bild: BILDER.stille,
    betreten: async erst => { if (erst) await erz('Es ist sehr ruhig hier. An der Wand leuchten kleine Punkte wie Sterne.'); },
    unten: (p, g, t) => { for (let i = 0; i < 14; i++) if (Math.floor(t / 900 + i * 1.7) % 7 === 0) p.px(64 + (i * 53) % 240, 14 + (i * 29) % 62, '#ffffff'); },
    stellen: [
      { id: 'raus', name: 'Zurück zur Karte', x: 9, y: 58, w: 32, h: 62, steh: [26, 128], weg: ['wege', 343, 134, 1], schau: 'Zurück in Raum 3.' },
      { id: 'lichter', name: 'Lichtpunkte', x: 60, y: 12, w: 160, h: 46, fern: 1, schau: 'Etwa sechs Millionen jüdische Menschen wurden ermordet. So viele Punkte passen auf keine Wand. Hier leuchten 150.' },
      { id: 'kerze', name: 'Kerze', x: 164, y: 78, w: 14, h: 22, tiefe: 110, steh: [170, 132], bild: (p, x, y, t, F) => { p.r(x + 4, y + 8, 6, 14, '#f4ecd8'); p.r(x + 4, y + 8, 2, 14, '#ffffff'); p.r(x + 2, y + 21, 10, 1, '#8a8474'); p.r(x + 6, y + 5, 1, 3, '#2a2430'); if (F.kerzeAn) { const f = Math.sin(t / 140) * .8; p.poly([[x + 4, y + 6], [x + 7 + f, y - 3], [x + 9, y + 6]], '#ffb040'); p.r(x + 6, y + 2, 2, 4, '#fff0b0'); p.licht(x + 7, y + 2, 16, '#ffc060', .1, 3); } }, schau: () => ich(F.kerzeAn ? 'Die Kerze brennt.' : 'Eine weiße Kerze. Daneben liegen Streichhölzer. „Für alle, die mögen.“'), std: 'benutze', benutze: async () => { if (F.kerzeAn) return ich('Sie brennt.'); F.kerzeAn = 1; await erz('Das Streichholz zischt. Die Flamme wird ruhig.'); } },
      { id: 'steine', name: 'Schale mit Steinen', x: 182, y: 86, w: 24, h: 14, tiefe: 110, steh: [194, 132], bild: (p, x, y, t, F) => { p.ell(x + 12, y + 11, 11, 3, '#5a5448'); p.ell(x + 12, y + 9, 9, 3, '#3a3630'); for (const [a, b] of [[6, 8], [10, 9], [14, 8], [18, 9], [12, 6], [8, 6], [15, 6]]) p.ell(x + a, y + b, 2, 1, '#a8a49c'); const n = Math.min(9, F.steine || 0); for (let i = 0; i < n; i++) p.ell(x - 16 + i * 5, y + 24, 2, 1, ['#c8c4bc', '#a8a49c', '#b8b0a4'][i % 3]); }, schau: 'Eine Schale mit kleinen Steinen. „An jüdischen Gräbern legt man Steine ab statt Blumen. Sie sagen: Ich war hier. Du bist nicht vergessen.“', std: 'benutze', benutze: () => steinLegen(), nimm: () => steinLegen() },
      { id: 'kuelsheim', name: 'Tafel „Külsheim“', x: 234, y: 58, w: 68, h: 48, steh: [268, 129], schau: () => kuelsheimTafel(), benutze: () => kuelsheimTafel() }
    ],
    personen: [{ id: 'jonas', name: 'Jonas', x: 104, y: 137, dir: 0, o: Object.assign({}, LOOK.jonas, { laune: 'traurig' }), when: G => G.kap === 4, schau: 'Jonas sitzt auf der Bank. Das Buch liegt zugeklappt neben ihm.', rede: () => jonasStille(), neinDanke: 'Danke. Jetzt nicht.' }]
  },

  labor: {
    name: 'Fotolabor', start: [44, 136, 1], musik: 'dunkel', lauf: { x1: 16, x2: 304, y1: 126, y2: 146 }, bild: (p, g, F, G) => { F = Object.assign({}, F, { laborVoll: F.fA && F.fB && F.fC }); BILDER.labor(p, g, F, G); },
    stellen: [
      { id: 'raus', name: 'Zurück ins Magazin', x: 9, y: 58, w: 32, h: 62, steh: [26, 128], weg: ['magazin', 292, 136, -1], schau: 'Zurück ins Magazin.' },
      { id: 'plakat', name: 'Altes Plakat', x: 50, y: 26, w: 52, h: 52, steh: [76, 129], schau: '„1. Licht. 2. … 3. … 4. … 5. Wasser.“ Die Mitte ist verblichen. Aber auf den Flaschen steht, was sie tun.' },
      { id: 'schalen', name: 'Drei Schalen', x: 166, y: 78, w: 130, h: 18, steh: [226, 129], schau: () => ich(flaschenDa() ? 'Drei gefüllte Schalen: Entwickler, Stoppbad, Fixierer.' : `Drei Schalen, beschriftet mit A, B und C. ${['A', 'B', 'C'].filter(x => !F['f' + x]).length === 3 ? 'Alle leer.' : 'Es fehlt noch: ' + ['A', 'B', 'C'].filter(x => !F['f' + x]).join(', ') + '.'}`), benutze: () => ich(flaschenDa() ? 'Alles bereit. Jetzt fehlt das Negativ im Vergrößerer.' : 'Hier gehören Entwickler, Stoppbad und Fixierer hinein.'), mit: { entwickler: () => einfuellen('entwickler', 'fA'), stoppbad: () => einfuellen('stoppbad', 'fB'), fixierer: () => einfuellen('fixierer', 'fC') } },
      { id: 'geraet', name: 'Vergrößerer', x: 120, y: 42, w: 40, h: 52, steh: [140, 129], schau: () => ich(F.entwickelt ? 'Der Vergrößerer. Er hat seine Arbeit getan.' : 'Ein Vergrößerer. Oben kommt das Negativ hinein, unten liegt das Fotopapier.'), benutze: () => ich(F.entwickelt ? 'Das Foto ist fertig.' : 'Ohne Negativ geht hier nichts.'), mit: { negativ: () => entwickeln() } },
      { id: 'leine', name: 'Wäscheleine', x: 176, y: 28, w: 130, h: 10, fern: 1, when: G => !(G.F.entwickelt && !G.F.fotoDa), schau: 'Eine Leine mit Klammern. Hier trocknen die Abzüge.' },
      { id: 'fotoN', name: 'Das Foto', x: 212, y: 32, w: 46, h: 36, tiefe: 90, funkelt: 1, when: G => G.F.entwickelt && !G.F.fotoDa, steh: [234, 130], bild: (p, x, y) => { fotoBild(p, x, y, .72, 4); p.r(x + 6, y - 3, 2, 5, '#c87a5a'); p.r(x + 38, y - 3, 2, 5, '#c87a5a'); }, schau: () => fotoKarte(), std: 'nimm', nimm: async () => { F.fotoDa = 1; rein('foto'); await ich('Trocken. Da sind sie: Leo, Elsa und Max.'); if (E.G.kap === 4) await sag('kilian', 'Gut gemacht. Mein alter Meister hätte genickt.'); } }
    ],
    personen: [{ id: 'kilian', name: 'Herr Kilian', x: 286, y: 137, dir: 0, o: LOOK.kilian, when: G => G.kap === 4, schau: 'Herr Kilian hat sich die Ärmel hochgekrempelt. In rotem Licht sieht er zwanzig Jahre jünger aus.', rede: () => redeKilian(), neinDanke: 'Das kommt nicht zu mir. Das kommt in die Schalen.' }]
  },

  saal: {
    name: 'Saal', w: 420, start: [60, 138, 1], musik: 'ruhig', lauf: { x1: 14, x2: 406, y1: 126, y2: 146 }, bild: BILDER.saal,
    vorn: p => { for (let i = 0; i < 16; i++) { const x = 12 + i * 27 + (i % 3) * 3, c = ['#4a2c18', '#8a8088', '#c8a050', '#1e1612', '#a0482a', '#d8d4cc'][(i * 5) % 6], k = ['#5a6a7a', '#7a4a4a', '#4a6a5a', '#6a5a7a', '#5a5a62'][(i * 3) % 5]; p.r(x - 9, 148, 19, 2, k); p.r(x - 5, 141, 11, 8, c); p.r(x - 4, 140, 9, 1, c); p.r(x - 3, 141, 4, 1, heller(c, .2)); } },
    betreten: async erst => { if (erst) { await erz('Alle Stühle sind besetzt. In der letzten Reihe stehen sogar Leute.'); await sag('sommer', 'Da bist du ja! Alles hängt, alles leuchtet. Es fehlt nur noch eins. Möchtest du?'); } },
    stellen: [
      { id: 'raus', name: 'Zurück ins Foyer', x: 0, y: 92, w: 20, h: 40, steh: [16, 134], weg: ['foyer', 296, 134, 1], schau: 'Zurück ins Foyer.' },
      { id: 'rahmen', name: 'Rahmen auf der Bühne', x: 170, y: 36, w: 80, h: 62, steh: [210, 128], schau: () => F.fotoHaengt ? fotoKarte() : ich('Der leere Rahmen. Hier gehört das Foto hin.'), benutze: () => ich(F.fotoHaengt ? 'Es hängt gerade.' : 'Hier gehört das Foto hin: „Benutze“, dann das Foto, dann den Rahmen.'), mit: { foto: () => fotoHaengen() } }
    ],
    personen: [
      { id: 'sommer', name: 'Frau Sommer', x: 112, y: 132, dir: 1, o: LOOK.sommer, schau: 'Frau Sommer hat Notizen dabei. Sie schaut nicht ein einziges Mal hinein.', rede: () => redeSaal(), neinDanke: 'Das gehört in den Rahmen auf der Bühne.' },
      { id: 'ruth', name: 'Ruth Adler', x: 296, y: 132, dir: -1, o: LOOK.ruth, schau: 'Ruth sitzt in der ersten Reihe. Jetzt steht sie auf.', rede: () => redeSaal(), neinDanke: 'Das gehört in den Rahmen auf der Bühne.' },
      { id: 'jonas', name: 'Jonas', x: 330, y: 136, dir: -1, o: LOOK.jonas, schau: 'Jonas hat dunkle Ringe unter den Augen. Und das Buch unter dem Arm.', rede: () => redeSaal(), neinDanke: 'Häng es auf. Das ist dein Moment.' },
      { id: 'gast1', name: 'Besucher', x: 50, y: 144, dir: 1, o: LOOK.gast1, when: G => G.F.fotoHaengt, schau: 'Ein älterer Herr mit verschränkten Armen.', rede: () => redeSaal() },
      { id: 'gast2', name: 'Schülerin', x: 368, y: 144, dir: -1, o: LOOK.gast2, when: G => G.F.fotoHaengt, schau: 'Eine Schülerin aus der Siebten. Sie meldet sich die ganze Zeit.', rede: () => redeSaal() },
      { id: 'gast3', name: 'Reporterin', x: 398, y: 142, dir: -1, o: LOOK.gast3, when: G => G.F.fotoHaengt, schau: 'Eine Reporterin von der Lokalzeitung. Sie schreibt mit.', rede: () => redeSaal() }
    ]
  }
};
RAEUME.raum38.stellen = RAEUME.raum38.stellen.filter(s => s.id !== 'stopper');

/* ================= FIGUREN UND HANDLUNGEN ================= */
const redeSommer = async () => {
  if (!F.sommerKennt) { await sag('sommer', ['Danke, dass du geblieben bist. Mira Sommer, ich leite dieses kleine Museum.', 'Morgen um zehn ist Eröffnung. Und jetzt: kein Licht, die Tafeln sind abgefallen, und das wichtigste Bild fehlt.']); F.sommerKennt = 1; }
  const k = E.G.kap;
  return gespraech('sommer', [
    { t: 'Was ist das für eine Ausstellung?', tu: () => sag('sommer', ['„Drei Freunde, drei Wege“. Sie begleitet den Roman „Als die Welt uns gehörte“. Leo, Elsa und Max sind erfunden. Aber was ihnen geschieht, haben Kinder damals wirklich erlebt.', 'Morgen ist der 27. Januar. An diesem Tag wurde 1945 das Lager Auschwitz befreit. Deshalb eröffnen wir genau dann.']) },
    { t: 'Wie bekommen wir wieder Licht?', when: () => !F.licht, tu: () => sag('sommer', 'Der Sicherungskasten hängt drüben an der Wand. Ersatz liegt im Magazin, da ist auch Herr Kilian. Nimm die Taschenlampe vom Tresen mit!') },
    { t: 'Welches Bild fehlt?', when: () => !F.fotoDa, tu: () => sag('sommer', ['Das Foto der drei Freunde. Wir haben es für die Ausstellung nachgestellt. Der Abzug ist beim Transport zerrissen.', F.negativDa ? 'Du hast das Negativ? Wunderbar! Frag Herrn Kilian nach dem alten Fotolabor.' : 'Aber es gibt noch ein Negativ. Es muss irgendwo im ersten Raum sein.']) },
    { t: 'Haben Sie etwas Warmes zu trinken?', when: () => F.kilianTee && !F.teeDa, tu: async () => { F.teeDa = 1; rein('tee'); await sag('sommer', 'Für dich? Ach, für Herrn Kilian! Hier, nimm die ganze Kanne. Zucker ist schon drin.'); } },
    { t: 'Kann ich Ihnen bei den Karten helfen?', when: () => k === 2 && !fertig('roman'), tu: async () => { await sag('sommer', 'Gern! Die Leute fragen immer, was davon wirklich passiert ist. Hilf mir beim Sortieren.'); await frage('roman'); await sag('sommer', 'Danke. Das ist vielleicht die wichtigste Tafel von allen.'); } },
    { t: 'Wer hat den Roman geschrieben?', tu: async () => { await sag('sommer', 'Liz Kessler, eine britische Schriftstellerin. In ihrer eigenen Familie gab es eine zufällige Begegnung mit einem Ehepaar aus England. Sie hat Menschen das Leben gerettet. Daraus wurde dieses Buch.'); notiz('autorin'); } },
    { t: 'Was soll ich als Nächstes tun?', tu: () => sag('sommer', SPIEL.ziele(E.G).filter(z => !z[1]).slice(0, 2).map(z => z[0]).join(' ') || 'Im Moment ist alles getan. Sieh dich ruhig um.') }
  ], ['Ich mache weiter.', k === 4 ? 'Danke. Und nimm dir im Raum der Stille Zeit.' : 'Danke. Du bist eine große Hilfe.']);
};
const redeKilian = async () => {
  const k = E.G.kap;
  if (!F.kilianKennt) { await sag('kilian', [F.licht ? 'Ah, du hast das Licht repariert. Respekt.' : 'Wer da? Ach so, die Schule. Leuchte mir nicht ins Gesicht.', 'Kilian, Hausmeister. Ich finde hier alles. Außer im Dunkeln.']); F.kilianKennt = 1; }
  return gespraech('kilian', [
    { t: 'Ich brauche eine Sicherung.', when: () => !F.licht && !F.sicherungDa, tu: () => sag('kilian', 'Kiste „Elektro“, mittleres Regal. Die blaue mit dem Blitz.') },
    { t: 'Ich brauche die Tafeln für die Zeitleiste.', when: () => k === 2 && !F.tafelnDa, tu: async () => { if (hat('tee')) return teeGeben(); F.kilianTee = 1; await sag('kilian', ['Die stehen ganz oben. Dafür muss ich auf die Leiter. Mit eiskalten Fingern mache ich das nicht.', 'Bring mir etwas Heißes, dann reden wir weiter.']); } },
    { t: 'Kann man hier Fotos entwickeln?', when: () => F.negativDa && !F.entwickelt, tu: async () => { await sag('kilian', 'Hinter mir ist das alte Labor. Vierzig Jahre habe ich darin gestanden. Du brauchst drei Flaschen: Entwickler, Stoppbad, Fixierer.'); if (!(F.flA && F.flB && F.flC)) { await ich('Und wo sind die?'); await sag('kilian', 'Frag nicht. Eine ist jetzt Türstopper, eine Blumenvase, eine stützt Bücher. In den Ausstellungsräumen. Kein Respekt mehr vor der Chemie.'); } else await sag('kilian', k === 4 ? 'Du hast sie ja alle. Füll sie in die Schalen, dann kommt das Negativ in den Vergrößerer.' : 'Du hast sie ja schon alle! Sag Bescheid, wenn du so weit bist. Heute Abend, in Ruhe.'); } },
    { t: 'Wo finde ich Garn?', when: () => k === 3 && !F.garnDa, tu: () => sag('kilian', 'Nähkästchen, unteres Regal. Rosa. Gehörte meiner Frau.') },
    { t: 'In welcher Reihenfolge entwickelt man?', when: () => k === 4 && !fertig('dunkelkammer'), tu: () => sag('kilian', 'Erst Licht. Dann A, B, C, wie im Alphabet. Zum Schluss Wasser. Wer die Reihenfolge vertauscht, hat ein schwarzes Blatt.') },
    { t: 'Haben Sie das Buch gelesen?', tu: () => sag('kilian', ['Zweimal. Beim zweiten Mal langsamer.', 'Mein Vater war so alt wie Max. Er hat nie darüber geredet. Ich habe nie gefragt. Das ärgert mich heute.']) }
  ], ['Danke, Herr Kilian.', 'Nicht dafür.']);
};
async function lichtAn() { raus('sicherung'); F.licht = 1; ton('tuer'); await erz('Klack. Ein Summen. Dann geht in einem Raum nach dem anderen das Licht an.'); await sag('sommer', 'Es werde Licht! Du bist großartig. Jetzt können wir in die Ausstellung.'); await erz('Jonas ist schon vorgegangen.'); }
async function elektroKiste() { if (F.sicherungDa) return ich('Eine Sicherung reicht.'); if (F.licht) return ich('Die brauche ich nicht mehr.'); F.sicherungDa = 1; rein('sicherung'); await ich('Kabel, Stecker … und da, eine Sicherung! Ab damit in den Kasten im Foyer.'); }
async function garnNehmen() { if (F.garnDa) return ich('Mehr brauche ich nicht.'); if (E.G.kap < 3) return ich('Rotes, blaues und grünes Garn. Im Moment habe ich nichts zu nähen.'); F.garnDa = 1; rein('garn'); await ich('Rot, Blau, Grün. Damit kann ich die drei Wege auf der Karte spannen.'); }
async function teeGeben() { raus('tee'); F.tafelnDa = 1; rein('tafeln'); await sag('kilian', ['Ah. Mit Zucker. Moment … so. Hier sind deine Tafeln.', 'Vorsicht, die sind schwer. Nicht vom Gewicht her.']); }

/* ---------- Raum 1 ---------- */
async function radStarten() { if (F.radLaeuft) return ich(F.negativDa ? 'Es dreht sich. Einmal ganz oben sein und auf die Stadt schauen.' : 'Es hat gleich wieder angehalten. In der untersten Gondel klemmt etwas!'); F.radLaeuft = 1; ton('ding'); await erz('Es klickt. In allen Gondeln gehen kleine Lichter an. Das Rad dreht sich ein Stück und bleibt stehen.'); await ich('In der untersten Gondel klemmt etwas.'); }
async function schilderDran() { await frage('figuren'); raus('schilder'); F.schilderDran = 1; await ich('Leo, Elsa, Max. Jetzt haben sie wieder Namen.'); }
async function torte() { if (fertig('geburtstag')) return ich('Neun Kerzen. Leo wird neun. Der Tag, an dem noch alles gut war.'); await ich('Neun Kerzen aus Gips. Darunter liegt eine Karte: „Was geschah an diesem Tag?“'); await frage('geburtstag'); await ich('Ein guter Tag. Und eine zufällige Begegnung, die noch wichtig wird.'); }
const jonas36 = async () => {
  if (!F.negativDa) return sag('jonas', 'Schickes Riesenrad. Wenn man den Rest nicht kennt, sieht das alles nach einem guten Tag aus.');
  if (!fertig('fotosymbol')) { await sag('jonas', 'Ein altes Negativ. Und dafür der ganze Aufwand? Ist doch nur ein Foto.'); await frage('fotosymbol'); return sag('jonas', 'Okay. Vielleicht doch nicht nur ein Foto.'); }
  return sag('jonas', 'Meine Oma hat auch so ein Bild. Von einer Freundin, von der sie nie erzählt.');
};
/* ---------- Raum 2 ---------- */
async function leiste() {
  if (fertig('zeitstrahl') && fertig('begriffe')) return ich('Alle Tafeln hängen. Alle Wörter sind erklärt.');
  if (!fertig('zeitstrahl')) { if (!hat('tafeln')) return ich('Fünf leere Haken. Die Tafeln lagern bestimmt im Magazin bei Herrn Kilian.'); await frage('zeitstrahl'); raus('tafeln'); await ich('Erst Worte, dann Gesetze, dann Gewalt. Schritt für Schritt.'); }
  await frage('begriffe'); await ich('Jetzt versteht man auch die schwierigen Wörter.');
}
async function wippe() { if (fertig('familien')) return ich('Das eine Haus sinkt, das andere steigt. Dabei haben früher alle drei in derselben Gondel gesessen.'); await ich('Unter der Wippe liegen Karten. Sie gehören auf die zwei Häuser.'); await frage('familien'); await ich('Und keiner in Leos oder Elsas Familie hat etwas getan, um das zu verdienen.'); }
const jonas38 = async () => {
  if (!fertig('max')) { await sag('jonas', 'Ich verstehe diesen Max nicht. Das sind seine besten Freunde! Warum sagt er nicht einfach Nein?'); await frage('max'); return sag('jonas', ['Erklären, nicht entschuldigen. Okay.', 'Ich hätte bestimmt Nein gesagt. … Glaube ich.']); }
  return sag('jonas', 'Merkt man das eigentlich, wenn man sich anpasst? Oder merkt man es erst hinterher?');
};
/* ---------- Raum 3 ---------- */
async function karteWege() {
  if (!F.garnDran) { if (!hat('garn')) return ich('Sechs Nadeln, keine Fäden. Rot, Blau und Grün steht daneben. Vielleicht gibt es im Magazin Garn.'); await frage('wege'); raus('garn'); F.garnDran = 1; ton('ding'); await erz('Drei Fäden spannen sich über Europa.'); await ich('Drei Freunde aus derselben Stadt. Und dann das.'); }
  if (!fertig('handlung')) { await ich('Unter der Karte ist noch Platz für die Handlung.'); await frage('handlung'); return ich('So. Jetzt findet sich hier jeder zurecht.'); }
  return ich('Drei Fäden. Alle beginnen in Wien.');
}
async function hoerstation() {
  if (fertig('perspektive') && fertig('warumMax')) return ich('Leo blickt zurück. Elsa ist mittendrin. Max wird beobachtet.');
  if (!fertig('perspektive')) { await ich('Drei Kopfhörer. Die Beschriftung ist weg. Aber man erkennt sie daran, wie sie erzählen.'); await frage('perspektive'); }
  await ich('Seltsam. Zwei sagen „ich“. Und einer nicht.'); await frage('warumMax');
}
const redeRuth = async () => {
  if (!F.ruthKennt) { await sag('ruth', ['Entschuldigung, ich bin viel zu früh. Das bin ich immer.', 'Ruth Adler, aus London. Frau Sommer hat mich zur Eröffnung eingeladen. Dann kam der Schnee.']); F.ruthKennt = 1; }
  if (E.G.kap === 4) return sag('ruth', fertig('schreiben') ? 'Du hast etwas geschrieben? Dann ist diese Ausstellung jetzt auch ein bisschen von dir.' : 'Geh ruhig hinein in den Raum der Stille. Da drin muss man nichts richtig machen.');
  return gespraech('ruth', [
    { t: 'Warum sind Sie den weiten Weg gekommen?', tu: () => sag('ruth', ['Wegen meiner Mutter. Sie war acht, als man sie 1939 in Prag in einen Zug setzte. Allein, mit einem Koffer und einer Nummer um den Hals.', 'Sie hat ihre Eltern nie wiedergesehen. Erzählt hat sie mir davon erst, als ich fünfzig war.']) },
    { t: 'Können Sie mir bei der Tafel dazu helfen?', when: () => !fertig('kinder'), tu: async () => { await sag('ruth', 'Gern. Es ist wichtig, dass die Zahlen stimmen.'); await frage('kinder'); await sag('ruth', 'Meine Mutter hatte Glück. Das Wort konnte sie nicht leiden.'); } },
    { t: 'Warum gehen Leo, Elsa und Max fort?', when: () => !fertig('gruende'), tu: async () => { await sag('ruth', 'Eine Reise ist nicht immer eine Reise. Schau genau hin: Wer darf entscheiden und wer nicht?'); await frage('gruende'); await sag('ruth', 'Siehst du? Dasselbe Wort, „wegfahren“. Und drei ganz verschiedene Welten.'); } },
    { t: 'Und Elsa im Roman?', tu: () => sag('ruth', 'Auch sie soll mit so einem Zug fahren. Aber dann wird Prag besetzt, und es ist zu spät. Das kam oft vor.') }
  ], ['Danke, Frau Adler.', 'Ruth. Sag ruhig Ruth.']);
};
/* ---------- Kapitel 4 ---------- */
async function pinnwand() { if (E.G.kap < 4) return ich('Vier große Themen. Die passenden Stellen suche ich, wenn ich das Buch ganz gelesen habe.'); if (fertig('themen')) return ich('Freundschaft, Ausgrenzung, Mut, Verantwortung. Alles in einem Buch.'); await frage('themen'); await ich('Vier Wörter. Und zu jedem fällt mir sofort eine Stelle ein.'); }
async function schreiben() {
  if (E.G.kap < 4) return ich('Hier schreibe ich später meinen Text für die Ausstellung.'); if (fertig('schreiben')) return ich('Mein Text ist fertig. Er steht in der Mappe unter „Tafeln“.');
  if (!fertig('merkmale')) { await ich('Auf dem Tisch liegt eine Anleitung: „Schreibe aus der Sicht einer Figur.“'); await frage('merkmale'); }
  if (!F.schreibArt) { const w = await wahl(Object.keys(SCHREIBEN).map(k => ({ t: SCHREIBEN[k].n, v: k })).concat([{ t: 'Ich überlege noch.', v: null }]), 'Welchen Text möchtest du schreiben?'); if (!w) return; F.schreibArt = w; }
  try { await frage('schreiben'); } catch (e) { if (e instanceof Abbruch && E.G && !fertig('schreiben') && !(E.G.texte.schreiben || '').trim()) { F.schreibArt = ''; } throw e; }
  await erz('Pling. Die Schreibmaschine schiebt das Blatt nach oben.'); await ich('Das hänge ich zu den anderen Tafeln.');
}
async function steinLegen() { const n = (F.steine || 0) + 1; F.steine = n; if (n === 1) { await erz('Du nimmst einen kleinen Stein aus der Schale und legst ihn vor die Kerze.'); return; } if (n < 6) return erz('Noch ein Stein.'); return ich('Ich lasse den anderen auch welche übrig.'); }
async function kuelsheimTafel() {
  await karte('<div class="karte"><div class="kkopf">Und hier bei uns?</div><h2>Külsheim</h2><div class="ktext"><p>Fast 600 Jahre lang lebten in Külsheim jüdische Familien. Sie hatten eine Synagoge, eine Gemeinde und einen eigenen Friedhof.</p><p>In der Pogromnacht 1938 wurde die Synagoge geplündert.</p><p>Am 22. Oktober 1940 wurden die letzten jüdischen Einwohner nach Gurs in Südfrankreich deportiert, zusammen mit mehr als 6000 Menschen aus Baden, der Pfalz und dem Saarland.</p><p>Seit 2013 erinnert ein Gedenkstein an die Synagoge. Der jüdische Friedhof ist bis heute erhalten.</p></div></div>', 'Weiter');
  notiz('kuelsheim'); if (!F.kuelsheim) { F.kuelsheim = 1; await ich('Hier. Bei uns. Ich gehe da jeden Tag vorbei.'); }
}
const jonasStille = async () => {
  if (!fertig('titel')) { await sag('jonas', 'Ich habe gerade den Schluss gelesen.'); await ich('Und?'); await sag('jonas', ['Ich dachte, in Büchern geht so etwas gut aus.', 'Elsa. Und Max auch. Und Leo trägt das sein ganzes Leben mit sich herum.']); await erz('Eine Weile sagt keiner etwas.'); await sag('jonas', 'Und dann dieser Titel. „Als die Welt uns gehörte“. Klingt nach Urlaub.'); await frage('titel'); await sag('jonas', '„Gehörte.“ Vergangenheit. Das tut richtig weh.'); }
  if (E.G.meinung.verantwortung == null) { await sag('jonas', 'Ist Max jetzt schuld oder nicht? Ich weiß es einfach nicht.'); await frage('verantwortung'); return sag('jonas', 'Ich glaube, darüber muss ich noch eine Weile nachdenken.'); }
  return sag('jonas', 'Ich bleibe noch kurz hier.');
};
async function einfuellen(ding, flagge) { raus(ding); F[flagge] = 1; ton('ding'); await erz({ fA: 'Schale A: Entwickler.', fB: 'Schale B: Stoppbad.', fC: 'Schale C: Fixierer.' }[flagge]); if (flaschenDa()) await ich('Alle drei Schalen sind gefüllt. Jetzt kommt das Negativ in den Vergrößerer.'); }
async function entwickeln() {
  if (E.G.kap < 4) { await ich('Dafür brauche ich Ruhe. Und Herrn Kilian.'); return ich('Erst kümmere ich mich um die Ausstellungsräume.'); }
  if (!flaschenDa()) return ich('Erst müssen Entwickler, Stoppbad und Fixierer in die drei Schalen.');
  await sag('kilian', 'Ganz ruhig. Bevor wir das Licht einschalten: Sag mir die Reihenfolge.'); await frage('dunkelkammer'); await sag('kilian', 'Gut. Dann los. Und jetzt schau genau hin.'); raus('negativ'); F.entwickelt = 1;
  await karte('<div class="karte"><div class="kkopf">Dunkelkammer</div><canvas class="fotocv" width="64" height="46" style="width:min(100%,430px);image-rendering:pixelated;margin:.4rem 0"></canvas><p class="fotot">Ein weißes Blatt.</p></div>', 'Auf die Leine hängen', o => { let n = 0; const T = ['Ein weißes Blatt.', 'Etwas Rundes taucht auf. Ein Rad.', 'Drei Gestalten. Arm in Arm.', 'Gesichter.', 'Sie lachen.']; const schritt = () => { const c = o.querySelector('.fotocv'); if (!c) return; fotoBild(new Maler(c.getContext('2d')), 0, 0, 1, n); o.querySelector('.fotot').textContent = T[n]; if (n < 4) { n++; setTimeout(schritt, E.turbo ? 0 : 1300); } }; schritt(); });
  await ich('Da sind sie.'); await sag('kilian', 'Lass es kurz trocknen. Dann gehört es dir.');
}
/* ---------- Eröffnung ---------- */
async function fotoHaengen() { raus('foto'); F.fotoHaengt = 1; ton('ding'); await erz('Du hängst das Foto in den Rahmen. Im Saal wird es still.'); await redeSaal(); }
const redeSaal = async () => {
  if (E.G.fertig) return sag('sommer', 'Danke. Das hast du gut gemacht.');
  if (!F.fotoHaengt) return sag('sommer', 'Das Foto gehört in den Rahmen auf der Bühne. Möchtest du es aufhängen?');
  if (!F.eroeffnet) { await sag('sommer', ['Guten Morgen. Heute ist der 27. Januar. Wir erinnern an Menschen, denen man alles genommen hat. Auch ihre Namen.', 'Diese Ausstellung erzählt von drei Kindern. Fragen Sie ruhig. Unser jüngstes Teammitglied antwortet Ihnen.']); F.eroeffnet = 1; }
  if (!fertig('fragen')) { await ich('Ich? Oh. Na gut.'); await duell('fragen', 'gast1'); }
  if (E.G.meinung.bleibt == null) { await sag('ruth', 'Ich habe auch eine Frage. Eine ohne richtige Antwort: Was nimmst du von diesem Abend mit?'); await frage('bleibt'); await sag('ruth', 'Das gefällt mir. Solange jemand davon erzählt, sind sie nicht vergessen. Meine Mutter nicht. Und auch die nicht, die keiner mehr kennt.'); }
  if (!F.jonasFertig) { await sag('jonas', 'Ich habe es durch. Um drei Uhr nachts.'); await ich('Und? Was hat das mit dir zu tun?'); await sag('jonas', ['Ziemlich viel.', 'Nächstes Jahr kommt die nächste Neunte hierher. Denen erzähle ich dann davon. Und zwar nicht nur den Klappentext.']); F.jonasFertig = 1; }
  await sag('sommer', 'Bevor du gehst: Was nimmst du für den Unterricht mit?'); await frage('schwer'); await frage('ziele'); E.G.fertig = true; geaendert(); autospeichern(); await erz('Draußen scheint die Sonne auf den Schnee. Drinnen lachen drei Kinder von einem Foto.'); await zeigeErgebnis(); await urkunde();
};
function zeigeErgebnis() { return karte(`<div class="karte"><div class="kkopf">Deine Ausstellung</div><div class="ktext">${tafelHtml(E.G)}</div></div>`, 'Weiter', o => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Drucken / als PDF'; b.onclick = () => drucke('karte'); o.querySelector('.knoepfe').prepend(b); }); }

/* ================= MAPPE ================= */
function tafelHtml(G) { return Object.keys(STUECKE).map((k, i) => { const da = G.stuecke.includes(k); let x = da ? TAFELN[k] : '<i>hängt noch nicht</i>'; if (k === 't8' && da) x = `<b>${esc(schreibArt(G).n)}</b><br>${esc(G.texte.schreiben || '').replace(/\n/g, '<br>')}`; return `<div class="notiz"><b>${i + 1}. ${da ? STUECKE[k].t : 'Tafel ' + (i + 1)}</b><p>${x}</p></div>`; }).join(''); }

/* ================= SPIELRAHMEN ================= */
const TAFELWENN = { t1: () => fertig('figuren') && fertig('geburtstag') && fertig('fotosymbol'), t2: () => fertig('zeitstrahl') && fertig('begriffe'), t3: () => fertig('familien') && fertig('max'), t4: () => fertig('roman'), t5: () => fertig('wege') && fertig('handlung') && fertig('gruende') && fertig('kinder'), t6: () => fertig('perspektive') && fertig('warumMax'), t7: () => fertig('titel') && fertig('themen') && E.G.meinung.verantwortung != null, t8: () => fertig('merkmale') && fertig('schreiben') };
const LESESTAND = { 2: 'was im Roman bis zum Winter 1938 geschieht', 3: 'welche Wege Leo, Elsa und Max während des Krieges gehen', 4: 'wie der Roman endet' };
/* Vor jedem Kapitel: Ist das Buch so weit gelesen? */
async function tor(n) {
  if (F['tor' + n]) return; await erz(`${n === 4 ? 'Es ist spät geworden.' : 'Dieser Teil der Ausstellung ist fertig.'} Kapitel ${n} verrät, ${LESESTAND[n]}.`);
  const w = await wahl([{ t: 'Ich bin im Buch so weit. Weiter mit Kapitel ' + n + '!', v: 1 }, { t: 'Ich lese erst weiter. Speichern und aufhören.', v: 0 }], 'Hast du schon so weit gelesen?'); if (w) { F['tor' + n] = 1; return; }
  autospeichern(); zumMenue(); throw new Abbruch();
}

const SPIEL = {
  id: 'lektuere', titel: 'Das Foto', unter: 'Drei Freunde, drei Wege: ein Abenteuer zum Roman <b>„Als die Welt uns gehörte“</b>', dauer: '40 bis 55 Minuten, in vier Etappen passend zum Lesen', start: ['foyer', 190, 138, 1], startKnopf: 'Ins Museum',
  farben: { bg: '#17120e', bg2: '#2a2119', rand: '#5a4836', akz: '#f0c87a', akz2: '#a8804a', kopf: '#7a3a30', verb: '#33281d', verb2: '#7a6040', verbt: '#f0dcb4' },
  stueckName: 'Ausstellungstafeln', stueckKurz: 'Tafeln', punkteName: 'Punkte', mappeName: 'Ausstellungsmappe', mappeText: 'alle Ausstellungstafeln',
  menueHinweis: 'Das Spiel verrät die Handlung des Romans. Vor jedem Kapitel wirst du gefragt, ob du schon so weit gelesen hast.', fuss: 'Das Foto ·', impressum: 'Begleitmaterial zum Roman „Als die Welt uns gehörte“ von Liz Kessler. Aus dem Buch wird nicht zitiert. Museum, Besucher und Hörproben sind erfunden. Grafik und Musik sind im Code entstanden.', urkundeText: 'hat geholfen, die Ausstellung „Drei Freunde, drei Wege“ zum 27. Januar zu eröffnen, und einen eigenen Text dafür geschrieben.',
  raenge: [[90, 'Ausstellungsleitung'], [75, 'Ausstellungsteam'], [55, 'Museumsteam'], [0, 'Museumshilfe']],
  neinDanke: 'Danke, aber das brauchst du bestimmt noch.', gehtNicht: (d, z) => d ? `${d} mit ${z}? Das passt nicht zusammen.` : ['Das bringt mich hier nicht weiter.', 'Da passiert nichts.', 'Das lasse ich lieber.'][Math.random() * 3 | 0],
  stumm: () => 'Keine Antwort. Es ist ein Museum, kein Theater.', nichtNehmen: () => 'Das gehört zur Ausstellung. Das bleibt hier.',
  personen: {
    erz: { name: '', farbe: '#d8d0bc' }, ich: { name: 'Du', farbe: '#9fd8ff' }, sommer: { name: 'Frau Sommer', farbe: '#a8e0c0', look: LOOK.sommer }, jonas: { name: 'Jonas', farbe: '#d8e0a0', look: G => G.kap === 4 ? Object.assign({}, LOOK.jonas, { laune: 'traurig' }) : LOOK.jonas }, kilian: { name: 'Herr Kilian', farbe: '#f0c890', look: LOOK.kilian }, ruth: { name: G => G.F.ruthKennt ? 'Ruth Adler' : 'Ältere Dame', farbe: '#f0b8c8', look: LOOK.ruth },
    gast1: { name: 'Besucher', farbe: '#e0ccb0', look: LOOK.gast1 }, gast2: { name: 'Schülerin', farbe: '#f0a8c8', look: LOOK.gast2 }, gast3: { name: 'Reporterin', farbe: '#b8c8e8', look: LOOK.gast3 }
  },
  kapitel: {
    1: { uhr: '18:40', t: 'Stromausfall', x: '<p>26. Januar. Im kleinen Museum wird eine Ausstellung zum Roman „Als die Welt uns gehörte“ aufgebaut. Morgen, am Gedenktag für die Opfer des Nationalsozialismus, ist Eröffnung.</p><p>Deine Schule hilft mit. Dann kommt der Sturm.</p>', knopf: 'Weiter' },
    2: { uhr: '19:30', t: '1938', x: '<p>Raum 2 zeigt Wien im Jahr 1938. Österreich gehört jetzt zum Deutschen Reich. Für Leo und Elsa wird alles anders. Für Max auch.</p><p>Hänge die <b>Zeitleiste</b> auf und finde heraus, was mit den drei Familien geschieht.</p>', knopf: 'Weiter' },
    3: { uhr: '20:45', t: 'Drei Wege', x: '<p>Drei Freunde aus einer Stadt. Drei Richtungen.</p><p>Spanne die <b>Wege auf der Karte</b> und hör dir an, wie verschieden Leo, Elsa und Max zu Wort kommen.</p>', knopf: 'Weiter' },
    4: { uhr: '22:10', t: 'Was bleibt', x: '<p>Jetzt geht es um das ganze Buch: um den Titel, die großen Themen und die Frage nach der Verantwortung.</p><p>Und du schreibst selbst, <b>aus der Sicht einer Figur</b>. Nimm dir Zeit.</p>', knopf: 'Weiter' },
    5: { uhr: '09:50', t: '27. Januar', x: '<p>Der Sturm ist vorbei. Die ersten Gäste stehen vor der Tür.</p><p>Auf der Bühne wartet ein leerer Rahmen.</p>', knopf: 'Weiter' }
  },
  reiter: [{ id: 'tafeln', n: 'Tafeln', html: G => tafelHtml(G) + '<div class="knoepfe"><button class="btn" id="mDruck">Drucken / als PDF</button></div>', danach: () => { $('mDruck').onclick = () => drucke('mappe'); } }],
  pruefe: async () => {
    const G = E.G; if (G.fertig) return; for (const id in TAFELWENN) if (!G.stuecke.includes(id) && TAFELWENN[id]()) await stueck(id);
    const s = (...L) => L.every(i => G.stuecke.includes(i)); if (G.kap === 1 && s('t1')) { await tor(2); await kapitel(2); } if (G.kap === 2 && s('t2', 't3', 't4')) { await tor(3); await kapitel(3); } if (G.kap === 3 && s('t5', 't6')) { await tor(4); await kapitel(4); }
    if (G.kap === 4 && s('t7', 't8') && F.fotoDa && F.kuelsheim) { await erz('Alles hängt. Alles leuchtet. Zeit, ein bisschen zu schlafen.'); await gehRaum('foyer', 190, 138, 1); await kapitel(5); }
  },
  ziele(G) {
    const s = id => G.stuecke.includes(id);
    if (G.kap === 1) return [['Bring das Licht wieder zum Laufen (Taschenlampe, Magazin, Sicherungskasten).', !!F.licht], ['Gib den drei Figuren ihre Namen zurück (Raum 1).', fertig('figuren')], ['Finde heraus, was an Leos Geburtstag geschah (Torte).', fertig('geburtstag')], ['Suche das Negativ im Riesenrad und zeig es Jonas.', fertig('fotosymbol')]];
    if (G.kap === 2) return [['Hänge die Zeitleiste auf und erkläre die Begriffe (Raum 2).', s('t2')], ['Vergleiche die Familien (Wippe) und sprich mit Jonas über Max.', s('t3')], ['Hilf Frau Sommer beim Sortieren: Roman oder Wirklichkeit? (Foyer)', s('t4')]];
    if (G.kap === 3) return [['Spanne die drei Wege auf der Karte und ordne die Handlung (Raum 3).', fertig('handlung')], ['Sprich mit der Dame aus London.', fertig('kinder') && fertig('gruende')], ['Hör dir die drei Stimmen an (Hörstation).', s('t6')]];
    if (G.kap === 4) return [['Sprich mit Jonas im Raum der Stille und lies die Tafel über Külsheim.', fertig('titel') && G.meinung.verantwortung != null && !!F.kuelsheim], ['Ordne die Themen an der Pinnwand (Schreibwerkstatt).', fertig('themen')], ['Schreibe deinen eigenen Text (Schreibmaschine).', s('t8')], ['Entwickle das Foto (Fotolabor hinter dem Magazin).', !!F.fotoDa]];
    return [['Hänge das Foto auf (Saal).', !!F.fotoHaengt], ['Beantworte die Fragen der Gäste.', fertig('fragen')], ['Eröffne die Ausstellung.', G.fertig]];
  },
  tipps(G) {
    if (G.fertig) return ['Die Ausstellung ist eröffnet. In der Mappe findest du alle Tafeln und deinen Text zum Ausdrucken.'];
    if (G.kap === 1) {
      if (!F.lampeDa) return ['Auf dem Tresen im Foyer liegt etwas, das im Dunkeln hilft.', '„Nimm“ die Taschenlampe.']; if (!F.sicherungDa && !F.licht) return ['Das Magazin ist ganz rechts im Foyer.', 'In der blauen Kiste mit dem Blitz liegt eine Sicherung.']; if (!F.licht) return ['Die Sicherung gehört in den Sicherungskasten im Foyer.', '„Benutze“ – Sicherung – Sicherungskasten.'];
      if (!fertig('figuren')) return hat('schilder') ? ['Die Schilder gehören zu den drei Umrissen.', '„Benutze“ – Namensschilder – Drei Umrisse.'] : ['In Raum 1 stehen drei Umrisse ohne Namen. Die Schilder liegen auf dem Boden.', 'Schau rechts neben den Umrissen auf den Boden und „Nimm“ die Schilder.']; if (!fertig('geburtstag')) return ['In Raum 1 steht rechts eine Torte. Tippe sie an.'];
      if (!F.radLaeuft) return ['Das Riesenrad in Raum 1 hat einen Schalter.', '„Benutze“ das Riesenrad-Modell.']; if (!F.negativDa) return ['In der untersten Gondel vom Riesenrad klemmt etwas.', '„Nimm“ es heraus.']; return ['Zeig Jonas, was du gefunden hast. Er steht in Raum 1.'];
    }
    if (G.kap === 2) {
      if (!F.tafelnDa) return !F.kilianTee ? ['Die Tafeln für die Zeitleiste sind im Magazin.', 'Sprich mit Herrn Kilian.'] : !F.teeDa ? ['Herr Kilian möchte etwas Heißes trinken.', 'Frag Frau Sommer im Foyer.'] : ['Bring Herrn Kilian den Tee: „Gib“ – Teekanne – Herr Kilian.'];
      if (!fertig('zeitstrahl') || !fertig('begriffe')) return ['Die Tafeln gehören an die Zeitleiste in Raum 2.', '„Benutze“ – Fünf Tafeln – Zeitleiste.']; if (!fertig('familien')) return ['In Raum 2 steht eine Wippe mit zwei Häusern. Tippe sie an.']; if (!fertig('max')) return ['Jonas steht in Raum 2 und versteht etwas nicht. Sprich mit ihm.']; return ['Frau Sommer im Foyer sortiert Karten. Biete ihr deine Hilfe an.'];
    }
    if (G.kap === 3) {
      if (!F.garnDran) return hat('garn') ? ['Die Fäden gehören auf die Europakarte in Raum 3.', '„Benutze“ – Drei Fäden – Europakarte.'] : ['Für die Karte in Raum 3 brauchst du Garn in drei Farben.', 'Im Magazin steht unten im Regal ein rosa Nähkästchen.']; if (!fertig('handlung')) return ['Unter der Karte fehlt noch die Handlung. „Benutze“ die Karte noch einmal.'];
      if (!fertig('kinder') || !fertig('gruende')) return ['Vor der Karte steht eine ältere Dame. Sprich mit ihr.', 'Biete ihr an, bei der Tafel zu helfen, und frag sie, warum die drei fortgehen.']; return ['Die drei Kopfhörer rechts neben der Karte: „Benutze“ die Hörstation.'];
    }
    if (G.kap === 4) {
      if (!fertig('titel') || G.meinung.verantwortung == null) return ['Jonas ist im Raum der Stille (dunkelblaue Tür in Raum 3). Sprich mit ihm.']; if (!F.kuelsheim) return ['Im Raum der Stille steht rechts eine Tafel. Lies sie.']; if (!fertig('themen')) return ['In der Schreibwerkstatt hängt eine Pinnwand mit vier Themen.']; if (!fertig('schreiben')) return ['In der Schreibwerkstatt steht eine Schreibmaschine. Dort schreibst du deinen Text.', 'Du kannst zwischen Brief, Tagebuch und innerem Monolog wählen. In der Mappe unter „Wissen“ stehen die Merkmale.'];
      if (!F.flA || !F.flB || !F.flC) return ['Fürs Fotolabor brauchst du drei Flaschen: A, B und C.', [!F.flA && 'A hält in Raum 2 die rechte Tür auf.', !F.flB && 'B steht in Raum 3 als Blumenvase zwischen den Türen.', !F.flC && 'C stützt in der Schreibwerkstatt oben auf dem Regal die Bücher.'].filter(Boolean).join(' ')]; if (!flaschenDa()) return ['Bring die Flaschen ins Fotolabor (hinter dem Magazin).', '„Benutze“ – Flasche – Drei Schalen. So füllst du alle drei ein.']; if (!F.entwickelt) return ['Jetzt kommt das Negativ in den Vergrößerer.', '„Benutze“ – Negativ – Vergrößerer.']; return ['Das Foto hängt im Labor zum Trocknen an der Leine. Nimm es mit.'];
    }
    if (!F.fotoHaengt) return ['Die Tür zum Saal im Foyer ist jetzt offen.', 'Im Saal: „Benutze“ – Foto – Rahmen auf der Bühne.']; return ['Sprich mit den Leuten im Saal.'];
  },
  karteWenn: G => !!G.F.licht && G.kap < 5,
  plan: {
    t: 'Museumsplan', x: 'Tippe auf einen Raum, in dem du schon warst, um direkt dorthin zu gehen.',
    orte: [{ id: 'foyer', x: 17, y: 70 }, { id: 'saal', x: 17, y: 26 }, { id: 'magazin', x: 42, y: 84 }, { id: 'labor', x: 66, y: 84 }, { id: 'raum36', kurz: 'Raum 1', x: 42, y: 57 }, { id: 'raum38', kurz: 'Raum 2', x: 66, y: 57 }, { id: 'wege', kurz: 'Raum 3', x: 85, y: 40 }, { id: 'stille', kurz: 'Stille', x: 63, y: 22 }, { id: 'schreib', kurz: 'Schreiben', x: 85, y: 12 }],
    bild(p) { p.r(0, 0, 320, 170, '#3a5a8a'); for (let i = 0; i < 320; i += 10) p.r(i, 0, 1, 170, '#44669a'); for (let i = 0; i < 170; i += 10) p.r(0, i, 320, 1, '#44669a'); const R = (x, y, b, h) => { p.r(x, y, b, h, '#e8f0ff'); p.r(x + 2, y + 2, b - 4, h - 4, '#31507e'); }; R(6, 78, 98, 84); R(6, 8, 98, 72); R(102, 82, 78, 38); R(178, 82, 78, 38); R(102, 118, 78, 44); R(178, 118, 78, 44); R(226, 40, 90, 44); R(150, 8, 78, 48); R(226, 4, 90, 38); for (const [x, y, b, h] of [[100, 96, 6, 12], [176, 96, 6, 12], [100, 134, 6, 12], [176, 134, 6, 12], [50, 76, 12, 6], [240, 80, 12, 6], [224, 46, 6, 8], [264, 38, 12, 6]]) p.r(x, y, b, h, '#31507e'); }
  },
  planZu(id, G) { if (G.raum === 'saal') return 'Jetzt bleibe ich hier.'; if (id === 'stille' && G.kap < 4) return 'Den Raum der Stille hebe ich mir für den Schluss auf.'; return null; },
  toene: { stueck: () => { klang(392, .5, 'triangle', .08); klang(523, .7, 'triangle', .08, .22); }, kapitel: () => { klang(262, .7, 'triangle', .08); klang(330, .9, 'triangle', .07, .3); }, falsch: () => klang(220, .2, 'triangle', .07, 0, 180), ok: () => { klang(440, .2, 'triangle', .07); klang(587, .35, 'triangle', .07, .12); } },
  musik: {
    ruhig: { tempo: 72, spuren: [{ typ: 'triangle', v: .042, d: 2.2, n: 'F3 - A3 - C4 - A3 - D3 - F3 - A3 - F3 - B2 - D3 - F3 - D3 - C3 - E3 - G3 - E3 -' }, { typ: 'triangle', v: .02, d: 2.6, n: '- - - - A4 - G4 - F4 - - - - - E4 - D4 - - - F4 - - - E4 - - - - - - -' }] },
    prater: { tempo: 104, spuren: [{ typ: 'triangle', v: .04, d: 1.4, n: 'C3 G3 G3 F3 A3 A3 G2 F3 F3 C3 G3 G3' }, { typ: 'triangle', v: .022, d: 1.6, n: 'E4 - G4 A4 - F4 D4 - H3 C4 - -' }] },
    ernst: { tempo: 58, spuren: [{ typ: 'triangle', v: .045, d: 2.6, n: 'D3 - - - F3 - - - A2 - - - C3 - - - B2 - - - D3 - - - A2 - - - C#3 - - -' }, { typ: 'triangle', v: .018, d: 3, n: '- - A4 - - - - - - - G4 - - - - - - - F4 - - - - - - - E4 - - - - -' }] },
    dunkel: { tempo: 54, spuren: [{ typ: 'triangle', v: .04, d: 3, n: 'D2 - - - - - A2 - - - - - G#2 - - - - - A2 - - - - -' }] }
  },
  titelbild: {
    fest(p) { p.r(0, 0, W, 150, '#1e1812'); p.verlauf(0, 0, W, 118, ['#17120d', '#2a2119', '#35291e']); p.poly([[142, 0], [178, 0], [262, 118], [58, 118]], 'rgba(255,230,170,.10)'); p.poly([[150, 0], [170, 0], [232, 118], [88, 118]], 'rgba(255,230,170,.10)'); p.r(0, 116, W, 3, '#4a3826'); p.r(0, 119, W, 31, '#3a2a1c'); p.dielen(0, 119, W, 31, '#443222', 6, 3); p.r(102, 14, 116, 88, '#14100c'); p.r(104, 16, 112, 84, '#7a5a34'); p.r(104, 16, 112, 2, '#a88050'); fotoBild(p, 108, 20, 1.625, 4); for (const [c, pts] of [['#c8443a', [[104, 60], [62, 40], [30, 56], [-4, 30]]], ['#4a7ad0', [[216, 50], [252, 70], [286, 52], [324, 72]]], ['#4a9a5a', [[216, 82], [250, 96], [290, 84], [324, 104]]]]) { for (let i = 0; i < pts.length - 1; i++) p.linie(...pts[i], ...pts[i + 1], c, 2); pts.slice(0, 3).forEach(q => { p.kreis(q[0], q[1], 2, '#f0e4c8'); }); } },
    lauf(p, g, t) { const f = .016 + Math.sin(t / 900) * .006; p.licht(160, 58, 96, '#ffe0a0', f, 4); for (let i = 0; i < 18; i++) { const k = (t / 60 + i * 31) % 150; p.px(100 + (i * 41) % 130 + Math.sin(t / 900 + i) * 4, k, 'rgba(255,236,200,.35)'); } figur(g, 82, 141, { art: 'hoodie', oben: '#2f6d9a', haar: '#2a1a14', frisur: 'wuschel', hose: '#23263a' }, { dir: 1, blink: t % 4100 < 120 }); figur(g, 240, 142, LOOK.jonas, { dir: -1, blink: (t + 900) % 3700 < 120 }); }
  },
  async vorspann() {
    await karte('<div class="karte"><div class="kkopf">Bevor du anfängst</div><div class="ktext"><p>Dieses Spiel begleitet den Roman <b>„Als die Welt uns gehörte“</b> von Liz Kessler. Es ersetzt das Lesen nicht, und es <b>verrät die Handlung</b>. Vor jedem Kapitel wirst du gefragt, ob du schon so weit gelesen hast. Für Kapitel 1 solltest du den Anfang des Romans kennen (1936 und 1937).</p><p>Es geht um die Verfolgung und Ermordung jüdischer Menschen in der Zeit des Nationalsozialismus. Das Spiel zeigt keine Gewalt. Wenn dich etwas belastet, mach eine Pause und sprich mit jemandem, dem du vertraust, zum Beispiel zu Hause oder mit den Vertrauenslehrkräften.</p></div></div>', 'Verstanden');
    await erz('Der Wind rüttelt an der Tür. Das Licht flackert. Dann ist es aus.'); await sag('sommer', 'Nein! Nicht auch das noch!'); await sag('jonas', 'Super. Können wir dann nach Hause?'); await sag('sommer', 'Bei dem Schnee fährt kein Bus mehr. Ihr zwei sitzt hier fest. Und ich mit euch.');
  }
};
