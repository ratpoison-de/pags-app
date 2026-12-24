/* Das Geheimnis von Kap Kontra – Geschichte, Orte und Figuren
   Grafikadventure zur linearen Erörterung für die Klasse 9a (Deutsch, M-Niveau) an der PAGS Külsheim · Entwickler: Thorsten von Plotho-Kettner */
'use strict';
const LOOK = {
  juna: { oben: '#c84a6a', art: 'hoodie', haut: HAUT.braun, haar: '#1e1418', frisur: 'locken', hose: '#2a2a3a', laune: 'froh' },
  kaeptn: { oben: '#2a3a5a', art: 'mantel', haut: HAUT.mittel, haar: '#e8e4dc', bart: 'voll', frisur: 'kurz', hut: 'kapitaen', hose: '#2a2a34', breit: 2, alt: 1, buschig: 1, nase: 'gross' },
  bea: { oben: '#6a4a8a', art: 'kleid', haar: '#a0482a', frisur: 'dutt', schal: '#e8c060' },
  ben: { oben: '#3a3a48', art: 'anzug', haar: '#2a2220', frisur: 'undercut', krawatte: '#e0a020', hose: '#3a3a48', laune: 'boese', kinn: 'eckig', breit: 1 },
  uwe: { oben: '#c86a2a', art: 'latz', latz: '#2f5a8a', haar: '#5a3a22', frisur: 'glatze', bart: 'schnauz', breit: 3, hose: '#2f5a8a', laune: 'froh' },
  resi: { oben: '#a8322a', art: 'mantel', haut: HAUT.oliv, haar: '#2a1a18', frisur: 'bob', kette: '#e8c060', hose: '#2a2430' },
  rhea: { oben: '#1e4a4a', art: 'mantel', haut: HAUT.dunkel, haar: '#d8d8e0', frisur: 'zopf', hose: '#1a2a30', schal: '#c84a3a', alt: 1 },
  inleitung: { oben: '#2a3a6a', art: 'schaffner', haar: '#8a8a90', frisur: 'kurz', bart: 'schnauz', hut: 'schaffner', hose: '#2a3a6a', alt: 1 },
  fiete: { oben: '#e8e4d8', art: 'schuerze', schuerze: '#3a7ab0', haar: '#d8b060', frisur: 'kurz', hut: 'muetze', hutfarbe: '#c03a3a', laune: 'froh' },
  emre: { oben: '#2f7a5a', art: 'tshirt', haut: HAUT.mittel, haar: '#1a1416', frisur: 'undercut', hose: '#3a3a44' },
  aylin: { oben: '#3a5a8a', art: 'latz', latz: '#c8862a', haut: HAUT.mittel, frisur: 'kopftuch', tuch: '#8a5ac0', hose: '#c8862a', laune: 'froh' }
};
function issoGesicht(p, mund, blink) { p.verlauf(0, 0, 48, 48, ['#5f9ace', '#2f5a86']); p.ell(22, 46, 18, 12, '#f6f4ee'); p.ell(24, 22, 14, 13, '#f6f4ee'); p.r(12, 30, 20, 12, '#f6f4ee'); p.ell(12, 44, 9, 8, '#aab4c0'); for (const x of [16, 28]) { p.kreis(x + 2, 19, 4, '#fffdf0'); if (blink) p.r(x - 1, 19, 7, 1, TINTE); else p.kreis(x + 3, 19, 1, TINTE); } p.r(14, 13, 7, 1, '#8a94a0'); p.r(27, 14, 7, 1, '#8a94a0'); p.poly([[22, 24], [44, 27], [44, 30], [22, 30]], '#f0a030'); if (mund) { p.poly([[22, 30], [40, 32 + mund * 2], [38, 35 + mund * 2], [22, 35]], '#d88420'); p.r(24, 30, 12, 1 + mund, '#a83a2a'); } else p.poly([[22, 30], [42, 31], [40, 33], [22, 34]], '#d88420'); p.r(41, 30, 3, 3, '#c83a2a'); }

const DINGE = {
  hering: { name: 'Hering', x: 'Ein Hering. Er guckt vorwurfsvoll.', bild: DBILD.hering },
  brief: { name: 'Brief', x: 'Ein Brief mit dem Siegel der Stadt, adressiert an den Jugendtreff im Leuchtturm. Mit Schnabelabdruck.', bild: DBILD.brief },
  klemmbrett: { name: 'Klemmbrett', x: 'Junas Klemmbrett für die Stoffsammlung. Alles, was ich finde, steht in der Mappe unter „Material“.', bild: DBILD.klemmbrett, benutze: () => mappeLesen('material') },
  broetchen: { name: 'Fischbrötchen', x: 'Ein Fischbrötchen mit extra Zwiebeln. Es riecht nach einem guten Grund.', bild: DBILD.broetchen },
  brille: { name: 'Brille', x: 'Eine runde Brille. Auf dem Bügel steht: „B. Gründung“.', bild: DBILD.brille },
  oel: { name: 'Ölkanne', x: 'Eine Ölkanne vom Kutter. Schmiert alles, was quietscht.', bild: DBILD.oel },
  kurbel: { name: 'Kurbel', x: 'Eine schwere Kurbel. Laut Uwe gehört sie zum Leuchtfeuer oben im Turm.', bild: DBILD.kurbel },
  seite: { name: 'Alte Seite', x: () => 'Auf der vergilbten Seite steht: „Der Schlüssel liegt, wo alle meckern. Oben im Turm zeigt dir das Licht den Stein.“', bild: DBILD.seite, benutze: async () => { await ich('„Der Schlüssel liegt, wo alle meckern. Oben im Turm zeigt dir das Licht den Stein.“ Wo wird in Kap Kontra am meisten gemeckert?'); } },
  schluessel: { name: 'Schlüssel', x: 'Ein uralter Schlüssel mit einem K darauf. Der könnte zur Luke im Leuchtturm passen.', bild: DBILD.schluessel },
  tafel: { name: 'Steintafel', x: 'Das fehlende Stück einer Tafel. Darauf steht: „WER GUTE GRÜNDE HAT, DEN HÖREN WIR AN. WER KEINE HAT, DEM …“ Der Rest fehlt.', bild: DBILD.tafel },
  bericht: { name: 'Stadtbericht', x: 'Der Stadtbericht. Beschwerden am Hafen: vor drei Jahren 42, im letzten Jahr 19. Seit drei Jahren gibt es den Jugendtreff.', bild: DBILD.bericht },
  arg1: { name: 'Argument 1', x: 'Eine Kugel aus der 3B-Presse: „Freizeit ohne viel Geld“. Ganz schön leicht.', bild: DBILD.arg1 },
  arg2: { name: 'Argument 2', x: 'Eine Kugel aus der 3B-Presse: „Hilfe bei Schule und Ausbildung“. Liegt gut in der Hand.', bild: DBILD.arg2 },
  arg3: { name: 'Argument 3', x: 'Eine Kugel aus der 3B-Presse: „Zusammenhalt im ganzen Ort“. Uff, ist die schwer!', bild: DBILD.arg3 },
  florett: { name: 'Feder-Florett', x: 'Ein Florett mit einer Schreibfeder als Spitze. Es trifft nur, wenn man einen Grund hat.', bild: DBILD.florett }
};
const KOMBI = {
  'seite+brille': () => ich('Ich kann die Seite auch ohne Brille lesen.'),
  'hering+broetchen': () => ich('Ein Fischbrötchen mit Extrafisch? Das ist doch schon eins.'),
  'arg1+arg2': () => ich('Klonk. Zwei Argumente nebeneinander sind noch keine Erörterung. Da fehlt etwas dazwischen.'),
  'arg1+arg3': () => ich('Klonk. Die eine ist federleicht, die andere wiegt fast nichts … nein, umgekehrt.'),
  'arg2+arg3': () => ich('Klonk. Eine von beiden wiegt mehr. Aber welche genau? Dafür bräuchte ich eine Waage.')
};

const alleDrei = () => hat('arg1') && hat('arg2') && hat('arg3');
const materialDa = () => fertig('meinungen') && fertig('beispiele') && fertig('begruendungen') && fertig('echte');

/* ================= ORTE ================= */
const RAEUME = {
  mole: {
    name: 'Mole', w: 620, start: [70, 138, 1], musik: 'hafen', lauf: { x1: 14, x2: 606, y1: 124, y2: 146 }, bild: BILDER.mole,
    unten: (p, g, t, F, G) => { wellen(p, 0, 420, 70, 104, t, G.kap); for (let i = 0; i < 3; i++) { const x = (t / 40 + i * 230) % 700 - 40, y = 20 + i * 9 + Math.sin(t / 500 + i) * 4, f = Math.sin(t / 130 + i) > 0 ? 1 : -1; p.linie(x - 5, y - f * 2, x, y, '#f6f4ee'); p.linie(x, y, x + 5, y - f * 2, '#f6f4ee'); } if (G.kap > 3) p.licht(520, 3, 14 + Math.sin(t / 300) * 3, '#ffe890', .12, 3); },
    stellen: [
      { id: 'schild', name: 'Willkommensschild', x: 8, y: 38, w: 96, h: 42, steh: [56, 128], schau: '„Willkommen in Kap Kontra. (Wir waren dagegen.)“ Sehr herzlich.', nimm: 'Zu groß. Und bestimmt wären sie dagegen.' },
      { id: 'eimer', name: 'Eimer mit Heringen', x: 142, y: 112, w: 20, h: 18, tiefe: 128, funkelt: 1, steh: [166, 132], bild: (p, x, y) => { p.r(x + 2, y + 6, 16, 12, '#8a98a4'); p.r(x + 2, y + 6, 3, 12, '#b8c4cc'); p.r(x + 15, y + 6, 3, 12, '#66747e'); p.ell(x + 10, y + 6, 8, 2, '#4a5862'); for (const [a, b] of [[5, 1], [9, -1], [13, 2]]) { p.poly([[x + a - 2, y + b], [x + a + 3, y + b], [x + a + 1, y + b + 6]], '#8aa4b8'); p.px(x + a, y + b + 2, '#d0e0ea'); } }, schau: 'Ein Eimer voller Heringe. Frisch gefangen. Also heute. Oder gestern.', nimm: async () => { if (F.briefDa || hat('hering')) return ich('Ein Hering reicht. Mein Rucksack riecht schon streng.'); rein('hering'); await ich('Ein Hering. Er guckt vorwurfsvoll.'); }, benutze: 'Ich will nicht im Hering wühlen. Einen nehmen reicht.' },
      { id: 'kutter', name: 'Kutter „MS Beispiel“', x: 182, y: 40, w: 156, h: 64, steh: [250, 125], weg: ['kutter', 42, 136, 1], schau: 'Die „MS Beispiel“. Aus der Kajüte hört man jemanden reden. Er fängt jeden Satz mit „Zum Beispiel“ an.' },
      { id: 'steg', name: 'Steg zum Kutter', x: 232, y: 88, w: 36, h: 34, steh: [250, 125], weg: ['kutter', 42, 136, 1], schau: 'Der Steg führt auf den Kutter.' },
      { id: 'bude', name: 'Auslage', x: 360, y: 66, w: 24, h: 28, steh: [372, 126], schau: 'Matjes, Lachs, Makrele. Der eine Fisch zwinkert mir zu. Hoffentlich nicht.', nimm: 'Ohne guten Grund rückt Fiete nichts raus.' },
      { id: 'theke', nurBild: 1, tiefe: 116, x: 354, y: 96, w: 96, h: 26, bild: (p, x, y) => { p.r(x, y, 96, 26, '#c89a62'); p.dielen(x, y + 4, 96, 22, '#b98850', 7, 9); p.r(x - 3, y - 2, 102, 4, '#e8c890'); p.r(x - 3, y + 1, 102, 1, '#8a6038'); p.schild(x + 48, y + 9, 'NUR MIT GUTEM GRUND', '#f4ead0', '#8a2a1e'); } },
      { id: 'waage', name: 'Fischwaage', x: 462, y: 80, w: 28, h: 44, tiefe: 122, steh: [476, 130], bild: (p, x, y, t, F) => { p.r(x + 12, y + 20, 4, 20, '#4a5a66'); p.r(x + 5, y + 39, 18, 5, '#38444e'); p.kreis(x + 14, y + 12, 11, '#38444e'); p.kreis(x + 14, y + 12, 9, '#fffdf0'); for (let i = 0; i < 7; i++) { const a = Math.PI * (1 + i / 6); p.px(x + 14 + Math.cos(a) * 7, y + 12 + Math.sin(a) * 7, '#8a2a1e'); } const w = E.G && E.G.ant.gewicht ? -.4 : -2.6 + Math.sin(t / 700) * .06; p.linie(x + 14, y + 12, x + 14 + Math.cos(w) * 6, y + 12 + Math.sin(w) * 6, '#c8302a'); p.r(x + 1, y - 2, 26, 3, '#9aa8b0'); p.r(x + 1, y - 2, 26, 1, '#d0dce2'); }, schau: 'Eine Fischwaage. Darauf steht: „Wiegt Fische, Fracht und Argumente.“', benutze: () => wiegen(), nimm: 'Die wiegt mehr als ich.', mit: { arg1: () => wiegen(), arg2: () => wiegen(), arg3: () => wiegen(), hering: () => ich('340 Gramm. Und null Argumente.'), '*': d => ich(DINGE[d].name + ' auf der Waage? Der Zeiger zuckt nicht mal.') } },
      { id: 'weiser', name: 'Wegweiser', x: 496, y: 66, w: 46, h: 36, steh: [519, 128], schau: 'Zur Stadt nach rechts, zum Turm nach rechts, zum Meer nach links. Beim Meer hat jemand „leider“ dazugekritzelt.' },
      { id: 'treppe', name: 'Treppe zum Rathausplatz', x: 566, y: 44, w: 54, h: 80, steh: [596, 126], weg: ['platz', 30, 136, 1], schau: 'Die Treppe führt hinauf zum Rathausplatz.' },
      { id: 'meer', name: 'Meer', x: 340, y: 72, w: 14, h: 30, fern: 1, schau: 'Blau, nass, groß. Laut Rathaus „leicht übertrieben“.' }
    ],
    personen: [
      { id: 'isso', name: 'Möwe', x: 128, y: 78, tiefe: 100, box: [108, 56, 36, 24], steh: [112, 128], fest: 1, zeichne: (p, g, t, F, redet) => moewe(p, 128, 77 + (redet ? -1 : 0), t, redet, !F.briefDa, false),
        schau: () => ich(F.briefDa ? 'Isso, die Möwe. Satt und zufrieden. Trotzdem dagegen.' : 'Eine dicke Möwe mit einem Brief im Schnabel. Darauf steht: „An den Jugendtreff im Leuchtturm“.'),
        nimm: async () => { if (F.briefDa) return ich('Eine Möwe im Rucksack? Lieber nicht.'); await ich('Gib mal her, du …'); await sag('isso', 'ISSO! ISSO!'); await ich('Autsch! Einfach wegnehmen geht nicht.'); },
        rede: async () => {
          if (F.briefDa) { await ich('Na, schmeckt’s?'); return sag('isso', 'Isso.'); }
          await ich('Gibst du mir bitte den Brief?'); await sag('isso', 'ISSO!'); await ich('Warum denn nicht?'); await sag('isso', 'ISSO!'); await ich('Das ist keine Begründung!'); await sag('isso', 'ISSO! ISSO! ISSO!'); await ich('Mit der kann man nicht diskutieren. Vielleicht kann man sie bestechen.');
        },
        neinDanke: 'ISSO!', geben: { hering: async () => { tausche('hering', 'brief', true); F.briefDa = 1; ton('ding'); blitz('+ Brief'); await erz('Schnabel auf. Hering rein. Brief raus.'); await ich('Na also! Mal sehen … „An den Jugendtreff im Leuchtturm“. Mit dem Siegel der Stadt. Das bringe ich besser gleich hin.'); } } },
      { id: 'fiete', name: 'Fiete', x: 402, y: 116, tiefe: 112, o: LOOK.fiete, box: [386, 66, 32, 32], steh: [402, 126], schau: 'Fiete, der Fischverkäufer. Rote Mütze, blaue Schürze, gute Laune.', rede: () => redeFiete(), neinDanke: 'Danke, aber ich nehme nur gute Gründe.' }
    ]
  },

  kutter: {
    name: 'Kutter „MS Beispiel“', start: [42, 136, 1], musik: 'hafen', lauf: { x1: 18, x2: 300, y1: 124, y2: 146 }, bild: BILDER.kutter,
    unten: (p, g, t, F, G) => wellen(p, 0, 90, 60, 78, t, G.kap), vorn: (p, g, t) => { const y = 40 + Math.sin(t / 400) * 2; p.r(300, y, 0, 0, '#000'); },
    stellen: [
      { id: 'mole', name: 'Zurück zur Mole', x: 0, y: 82, w: 34, h: 46, steh: [22, 134], weg: ['mole', 250, 130, 1], schau: 'Der Steg zurück auf die Mole.' },
      { id: 'oelkanne', name: 'Ölkanne', x: 250, y: 108, w: 18, h: 18, tiefe: 124, funkelt: 1, when: G => !G.F.oelGenommen, steh: [244, 134], bild: (p, x, y) => { p.r(x + 4, y + 7, 10, 10, '#c8443a'); p.r(x + 4, y + 7, 2, 10, '#e87a6a'); p.r(x + 6, y + 4, 6, 3, '#8a2a22'); p.linie(x + 13, y + 8, x + 17, y + 1, '#c0ccd4', 1); p.r(x + 6, y + 10, 6, 4, '#fff6dc'); }, schau: 'Eine Ölkanne. „Gegen alles, was quietscht.“', nimm: async () => { if (!F.kaeptnSatt) return sag('kaeptn', 'Pfoten weg! Erst das Essen, dann das Öl.'); F.oelGenommen = 1; rein('oel'); await sag('kaeptn', 'Nimm ruhig. Zum Beispiel für Türen, Winschen oder alte Pressen.'); } },
      { id: 'haus', name: 'Steuerhaus', x: 92, y: 22, w: 92, h: 40, fern: 1, schau: 'Im Steuerhaus hängen 40 Jahre Seefahrt: Karten, Knoten, Kaffeeflecken.' },
      { id: 'tuerh', name: 'Tür zum Steuerhaus', x: 130, y: 62, w: 24, h: 52, schau: 'Abgeschlossen. Darauf klebt ein Zettel: „Zum Beispiel jetzt gerade nicht stören.“', benutze: 'Abgeschlossen.' },
      { id: 'netz', name: 'Fischernetz', x: 262, y: 60, w: 56, h: 36, schau: 'Ein Netz mit Löchern. Wie eine Behauptung ohne Begründung: Alles rutscht durch.', nimm: 'Da verheddere ich mich nur.' },
      { id: 'kiste', name: 'Kiste', x: 276, y: 98, w: 34, h: 24, schau: 'Eine Kiste mit der Aufschrift „Netze“. Darin: Netze. Erfrischend ehrlich.' },
      { id: 'ring', name: 'Rettungsring', x: 98, y: 74, w: 24, h: 24, schau: 'Ein Rettungsring. Für den Fall, dass eine Diskussion kentert.', nimm: 'Den lasse ich hängen. Sicherheit geht vor.' }
    ],
    personen: [
      { id: 'kaeptn', name: 'Käpt’n Beispiel', x: 214, y: 134, dir: 0, o: LOOK.kaeptn, schau: 'Käpt’n Beispiel. Weißer Bart, blauer Mantel und zu allem eine Geschichte.', rede: () => redeKaeptn(), neinDanke: 'Lieb von dir. Aber zum Beispiel ein Fischbrötchen wäre mir lieber.', geben: { broetchen: async () => { tausche('broetchen', 'brille', true); F.kaeptnSatt = 1; ton('ding'); blitz('+ Brille'); await erz('Drei Bissen. Dann ist das Fischbrötchen Geschichte.'); await sag('kaeptn', ['Mmmh! Jetzt bin ich wieder ein ganzer Kapitän.', 'Hier, nimm Bea Gründungs Brille mit. Die hab ich mir geliehen, um eine Flaschenpost zu lesen. Das war im März.', 'Und jetzt frag mich, was du willst!']); }, hering: () => sag('kaeptn', 'Roh? Ich bin Kapitän, keine Möwe.'), brille: () => sag('kaeptn', 'Die gehört Bea. In der Bibliothek am Rathausplatz.') } }
    ]
  },

  platz: {
    name: 'Rathausplatz', w: 620, start: [300, 138, 1], musik: 'hafen', lauf: { x1: 14, x2: 608, y1: 126, y2: 146 }, bild: BILDER.platz,
    betreten: async () => { if (!F.benGehoert) await benAuftritt(); },
    unten: (p, g, t) => { for (let i = 0; i < 2; i++) { const x = 640 - (t / 55 + i * 330) % 700, y = 12 + i * 8 + Math.sin(t / 450 + i) * 3, f = Math.sin(t / 140 + i) > 0 ? 1 : -1; p.linie(x - 4, y - f * 2, x, y, '#f6f4ee'); p.linie(x, y, x + 4, y - f * 2, '#f6f4ee'); } },
    stellen: [
      { id: 'hafen', name: 'Treppe zum Hafen', x: 0, y: 80, w: 36, h: 44, steh: [20, 132], weg: ['mole', 586, 132, -1], schau: 'Hier geht es runter zur Mole.' },
      { id: 'bib', name: 'Bibliothek', x: 89, y: 64, w: 24, h: 56, steh: [101, 128], weg: ['bibliothek', 40, 136, 1], schau: 'Die Bibliothek von Kap Kontra. An der Tür: „Bitte leise dagegen sein.“' },
      { id: 'meckerkasten', name: 'Meckerkasten', x: 188, y: 76, w: 32, h: 48, steh: [204, 132], funkelt: 0, schau: 'Der Meckerkasten quillt über. „Zu viel Meer.“ „Der Regen ist zu nass.“ „Dieser Kasten ist hässlich. Isso.“', nimm: () => meckern(), benutze: () => meckern() },
      { id: 'denkmal', name: 'Denkmal', x: 252, y: 18, w: 50, h: 72, steh: [278, 134], schau: 'Kasimir Kontra, der Gründer der Stadt. Er zeigt mit dem Finger in den Himmel. Vermutlich ist er dagegen.', mit: { tafel: () => tafelSetzen() } },
      { id: 'tafelstelle', name: 'Tafel am Denkmal', x: 260, y: 92, w: 36, h: 22, steh: [278, 134], schau: () => ich(F.tafelDran ? '„Wer gute Gründe hat, den hören wir an. Wer keine hat, dem sagen wir: Dagegen!“ So steht es da. Schon immer.' : 'Auf der Tafel steht nur noch „… sagen wir: DAGEGEN!“ Der obere Teil ist abgebrochen.'), mit: { tafel: () => tafelSetzen() } },
      { id: 'rathaus', name: 'Rathaustür', x: 404, y: 58, w: 28, h: 62, steh: [418, 130], weg: ['ratssaal', 40, 138, 1], zu: () => F.einlass ? null : () => sag('inleitung', 'Halt! Ohne ordentliche Einleitung kommt hier niemand rein.'), schau: 'Das Rathaus. Drinnen tagt heute Abend der Rat.' },
      { id: 'uhr', name: 'Rathausuhr', x: 404, y: 0, w: 28, h: 26, fern: 1, schau: () => ich(`Die Rathausuhr: ${E.G.uhr} Uhr. Um 18 Uhr stimmt der Rat ab.`) },
      { id: 'werk', name: 'Werkstatt', x: 518, y: 76, w: 28, h: 46, steh: [532, 130], weg: ['werkstatt', 34, 138, 1], schau: '„Berleitung – Rohre aller Art“. Es klopft und klappert dahinter.' },
      { id: 'turmweg', name: 'Weg zum Leuchtturm', x: 578, y: 44, w: 42, h: 80, steh: [604, 132], weg: ['klippe', 30, 134, 1], schau: 'Der Weg führt hinaus zum Leuchtturm.' },
      { id: 'modell', name: 'Modell vom Yacht-Parkhaus', x: 326, y: 92, w: 24, h: 34, tiefe: 124, steh: [338, 136], bild: (p, x, y) => { p.r(x + 2, y + 22, 2, 12, '#6a4a30'); p.r(x + 20, y + 22, 2, 12, '#6a4a30'); p.r(x, y + 20, 24, 3, '#a87c4c'); for (let i = 0; i < 4; i++) { p.r(x + 3, y + 15 - i * 5, 18, 4, '#d8d8e0'); p.r(x + 3, y + 18 - i * 5, 18, 1, '#8a8a96'); p.r(x + 5 + i * 3, y + 16 - i * 5, 6, 2, ['#d0443a', '#3a7ab0', '#e8c040', '#3f9a5a'][i]); } }, schau: 'Ein Modell: sieben Stockwerke Parkhaus. Für Yachten. Auf dem Schild steht „Weil wir es können“.', nimm: () => sag('ben', 'Finger weg! Das Modell hat mehr gekostet als der ganze Leuchtturm!') },
      { id: 'haeuser', name: 'Häuser', x: 150, y: 50, w: 30, h: 48, fern: 1, schau: 'Schmale Häuser. Aus jedem zweiten Fenster ruft jemand „Dagegen!“' }
    ],
    personen: [
      { id: 'ben', name: 'Ben Hauptung', x: 314, y: 136, dir: 0, o: LOOK.ben, when: G => G.kap < 5, schau: 'Ben Hauptung, Bauunternehmer. Teurer Anzug, großes Megafon, keine Gründe.', rede: () => redeBen(), neinDanke: 'Was soll ich damit? Ich habe ein Megafon!', geben: { arg1: () => sag('ben', 'Was ist das? Eine Begründung? Nimm das weg, davon bekomme ich Ausschlag!') } },
      { id: 'inleitung', name: 'Herr Inleitung', x: 390, y: 130, dir: 0, o: LOOK.inleitung, schau: 'Der Pförtner des Rathauses. Auf dem Namensschild steht: „E. Inleitung“.', rede: () => redeInleitung(), neinDanke: 'Bestechung? Dagegen!', geben: { tafel: () => sag('inleitung', 'Eine Steintafel? Die gehört doch … ans Denkmal, da drüben!') } }
    ]
  },

  bibliothek: {
    name: 'Bibliothek', start: [40, 136, 1], musik: 'innen', lauf: { x1: 16, x2: 300, y1: 124, y2: 146 }, bild: BILDER.bibliothek,
    stellen: [
      { id: 'raus', name: 'Zum Rathausplatz', x: 9, y: 58, w: 26, h: 58, steh: [24, 128], weg: ['platz', 101, 132, 1], schau: 'Die Tür zum Rathausplatz.' },
      { id: 'tisch', nurBild: 1, x: 170, y: 88, w: 66, h: 30, tiefe: 118, bild: (p, x, y) => { p.r(x, y + 8, 66, 4, '#a87048'); p.r(x, y + 8, 66, 1, '#d09a68'); p.r(x + 2, y + 12, 62, 20, '#7a4a2e'); p.r(x + 6, y + 15, 24, 14, '#8a5a38'); p.r(x + 36, y + 15, 24, 14, '#8a5a38'); p.r(x + 6, y + 2, 12, 6, '#a8403a'); p.r(x + 7, y - 1, 11, 3, '#3a6a9a'); p.r(x + 8, y - 4, 10, 3, '#3f7a4a'); p.r(x + 54, y - 6, 2, 14, '#c8a040'); p.poly([[x + 48, y - 6], [x + 62, y - 6], [x + 59, y - 14], [x + 51, y - 14]], '#3f7a4a'); p.licht(x + 55, y - 2, 18, '#ffe0a0', .1, 3); } },
      { id: 'regal1', name: 'Bücherregal', x: 78, y: 20, w: 28, h: 96, schau: '„Ja, aber …“, Band 1 bis 40. „Dagegensein leicht gemacht“. „Tausend Möwen und wie man ihnen entkommt“.', nimm: 'Ohne Ausweis? Bea wäre dagegen. Und sie hätte Gründe.' },
      { id: 'leiter', name: 'Leiter', x: 50, y: 18, w: 26, h: 100, schau: 'Eine Bücherleiter. Oben steht nur Staub.', benutze: 'Ich will nicht riskieren, dass Bea „Ruhe“ ruft.' },
      { id: 'regal2', name: 'Regal mit Stadtakten', x: 236, y: 20, w: 78, h: 96, schau: 'Stadtberichte der letzten hundert Jahre. Bea findet darin bestimmt, was sie sucht. Falls sie etwas sieht.' },
      { id: 'globus', name: 'Globus', x: 113, y: 80, w: 24, h: 36, schau: 'Kap Kontra ist nicht eingezeichnet. Sie waren dagegen.', benutze: 'Ich drehe ihn. Er bleibt immer beim Meer stehen.' },
      { id: 'fenster', name: 'Fenster', x: 172, y: 16, w: 48, h: 50, fern: 1, schau: 'Von hier sieht man den Leuchtturm. Und Ben Hauptung mit seinem Megafon.' },
      { id: 'altbuch', name: 'Altes Buch', x: 146, y: 92, w: 20, h: 28, tiefe: 120, steh: [156, 130], bild: (p, x, y, t, F) => { p.r(x + 8, y + 12, 4, 14, '#6a4428'); p.r(x + 3, y + 25, 14, 3, '#6a4428'); p.poly([[x, y + 12], [x + 20, y + 12], [x + 18, y + 6], [x + 2, y + 6]], '#7a2f3a'); p.poly([[x + 2, y + 9], [x + 10, y + 11], [x + 10, y + 4], [x + 3, y + 3]], '#f0e2b8'); p.poly([[x + 18, y + 9], [x + 10, y + 11], [x + 10, y + 4], [x + 17, y + 3]], '#e0d0a0'); }, schau: async () => { await ich('„Das Geheimnis von Kap Kontra“. Ein uraltes Buch über den Stadtgründer.'); if (!F.seiteDa) await ich(F.beaSieht ? 'Eine Seite ist lose. Ich frage lieber Bea, bevor ich sie nehme.' : 'Eine Seite ist lose.'); }, nimm: async () => { if (F.seiteDa) return ich('Die lose Seite habe ich schon.'); if (!F.beaSieht) return sag('bea', 'Wer raschelt da an meinem alten Buch? Finger weg, solange ich nichts sehe!'); await buchFrage(); }, benutze: () => RAEUME.bibliothek.stellen.find(s => s.id === 'altbuch').schau() }
    ],
    personen: [
      { id: 'bea', name: 'Bea Gründung', x: 204, y: 116, tiefe: 112, dir: 0, o: G => G.F.beaSieht ? Object.assign({ brille: 1 }, LOOK.bea) : LOOK.bea, box: [190, 64, 30, 34], steh: [204, 128], schau: () => ich(F.beaSieht ? 'Bea Gründung, Bibliothekarin. Jeder Satz bekommt bei ihr ein „weil“.' : 'Eine Frau mit rotem Dutt. Sie blinzelt in die falsche Richtung.'), rede: () => redeBea(), neinDanke: 'Danke, aber dafür sehe ich keinen Grund.', geben: { brille: async () => { raus('brille'); F.beaSieht = 1; ton('ding'); await sag('bea', ['Meine Brille! Endlich hat die Welt wieder Kanten.', 'Bea Gründung, Bibliothekarin. Bei mir bekommt jede Behauptung ein „weil“. Womit kann ich helfen?']); } } }
    ]
  },

  werkstatt: {
    name: 'Werkstatt Berleitung', start: [34, 138, 1], musik: 'innen', lauf: { x1: 16, x2: 300, y1: 126, y2: 146 }, bild: BILDER.werkstatt,
    unten: (p, g, t, F) => { if (F.presseLaeuft) { for (let i = 0; i < 3; i++) p.kreis(108 + i * 16, 104, 2 + (Math.floor(t / 200) + i) % 2, '#ffd84a'); if (Math.floor(t / 300) % 2) p.r(84, 64, 3, 3, '#7aff9a'); for (let i = 0; i < 3; i++) { const h = (t / 30 + i * 14) % 40; p.r(120 + i * 6 + Math.sin(h / 6) * 2, 36 - h * .7, 3, 3, `rgba(230,230,240,${.5 - h / 90})`); } } if (Math.floor(t / 900) % 3 === 0) p.r(300, 62 + (t / 12) % 50, 1, 3, '#7ab8d8'); },
    stellen: [
      { id: 'raus', name: 'Zum Rathausplatz', x: 14, y: 60, w: 28, h: 58, steh: [30, 130], weg: ['platz', 532, 134, -1], bild: (p, x, y) => p.tuer(x + 2, y, 24, 58, '#a86a3a'), tiefe: 90, schau: 'Die Tür zum Platz.' },
      { id: 'presse', name: '3B-Presse', x: 76, y: 40, w: 114, h: 80, steh: [124, 130], schau: () => ich(F.presseLaeuft ? 'Die 3B-Presse läuft. Oben drei Trichter: Behauptung, Begründung, Beispiel. Unten kommt ein ganzes Argument heraus.' : 'Eine riesige alte Presse mit drei Trichtern: B, B und B. Völlig verrostet.'), benutze: () => pressen(), mit: { oel: async () => { raus('oel'); F.presseLaeuft = 1; ton('tuer'); await erz('Quietsch … knirsch … klonk … BRUMM!'); await sag('uwe', 'Sie lebt! Baujahr 1923 und schnurrt wie ein Motorboot!'); await ich('Dann wollen wir mal Argumente pressen.'); }, '*': d => sag('uwe', d === 'hering' ? 'Kein Fisch in die Presse! Das hatten wir schon mal.' : 'Da gehören nur Behauptungen, Begründungen und Beispiele rein.') } },
      { id: 'kurbelwand', name: 'Kurbel', x: 226, y: 75, w: 20, h: 20, tiefe: 90, funkelt: 1, when: G => !G.F.kurbelDa, steh: [236, 130], bild: (p, x, y) => { p.r(x + 2, y + 13, 5, 5, '#6a7a84'); p.linie(x + 4, y + 15, x + 13, y + 6, '#a8b4bc', 3); p.r(x + 12, y + 1, 5, 8, '#8a5a34'); p.r(x + 12, y + 1, 2, 8, '#b88a5a'); }, schau: 'Eine schwere Kurbel an der Werkzeugwand. „Leuchtfeuer“ ist eingraviert.', nimm: async () => { F.kurbelDa = 1; rein('kurbel'); await sag('uwe', 'Nimm nur. Die gehört ins Leuchtfeuer, ganz oben im Turm. Ohne Kurbel dreht sich da nichts.'); } },
      { id: 'werkzeug', name: 'Werkzeugwand', x: 212, y: 70, w: 60, h: 24, schau: 'Zangen, Hammer, Schraubenschlüssel. Alles ordentlich verbunden.' },
      { id: 'rohre', name: 'Rohre', x: 56, y: 4, w: 130, h: 34, fern: 1, schau: 'Rohre in alle Richtungen. Jedes führt irgendwohin. So sollten Absätze auch sein.' },
      { id: 'faesser', name: 'Fässer', x: 268, y: 98, w: 38, h: 26, schau: 'Zwei Fässer. Auf einem steht „leer“, auf dem anderen „auch leer“.', benutze: 'Leer ist leer.' }
    ],
    personen: [{ id: 'uwe', name: 'Uwe Berleitung', x: 232, y: 136, dir: 0, o: LOOK.uwe, schau: 'Uwe Berleitung, Klempner. Schnauzbart, Latzhose, ein Rohr unterm Arm.', rede: () => redeUwe(), neinDanke: 'Kann man das anschrauben? Nein? Dann brauch ich’s nicht.' }]
  },

  klippe: {
    name: 'Leuchtturm an der Klippe', w: 540, start: [30, 134, 1], musik: 'hafen', lauf: { x1: 12, x2: 424, y1: 124, y2: 142 }, bild: BILDER.klippe,
    unten: (p, g, t, F, G) => { wellen(p, 440, 100, 80, 146, t, G.kap); },
    stellen: [
      { id: 'stadt', name: 'Weg zur Stadt', x: 0, y: 90, w: 64, h: 40, steh: [18, 134], weg: ['platz', 596, 134, -1], schau: 'Zurück zum Rathausplatz.' },
      { id: 'tuer', name: 'Tür zum Jugendtreff', x: 198, y: 74, w: 26, h: 46, steh: [211, 126], weg: ['treff', 36, 136, 1], schau: 'Eine blaue Tür. Dahinter Musik und Gelächter.' },
      { id: 'turmst', name: 'Leuchtturm', x: 172, y: 0, w: 78, h: 72, fern: 1, schau: 'Der alte Leuchtturm. Fünf Jahre stand er leer. Seit drei Jahren ist er Jugendtreff.' },
      { id: 'rampe', name: 'Skaterampe', x: 90, y: 96, w: 42, h: 24, steh: [112, 128], schau: 'Selbst gebaut, selbst gestrichen, selbst repariert.', benutze: 'Ohne Board? Das gibt nur blaue Flecken.' },
      { id: 'bank', name: 'Bank', x: 280, y: 98, w: 40, h: 24, steh: [300, 130], schau: 'Eine Bank mit Blick aufs Meer. Eingeritzt: „Mats + Band = ♥“.', benutze: 'Hinsetzen? Um 18 Uhr ist Abstimmung!' },
      { id: 'echo', name: 'Echofelsen', x: 434, y: 70, w: 50, h: 60, steh: [418, 130], schau: 'Ein Felsen mit einer Höhle. Er wirft jedes Wort zurück.', rede: async () => { await ich('WARUUUM?'); await erz('„… darum … arum … um …“'); await ich('Sogar das Echo hat hier keine Begründung.'); }, benutze: () => RAEUME.klippe.stellen.find(s => s.id === 'echo').rede() },
      { id: 'meer', name: 'Meer', x: 490, y: 80, w: 48, h: 60, fern: 1, schau: 'Bis zum Horizont nur Wasser. Kein einziges Yacht-Parkhaus. Schön.' }
    ],
    personen: [{ id: 'rhea', name: 'Rhea Torik', x: 372, y: 132, dir: 0, o: LOOK.rhea, schau: 'Eine Frau mit silbernem Zopf und rotem Schal. In der Hand ein Florett, an dessen Spitze eine Schreibfeder steckt.', rede: () => redeRhea(), neinDanke: 'Mit so etwas gewinnt man kein Wortgefecht.' }]
  },

  treff: {
    name: 'Jugendtreff', start: [36, 136, 1], musik: 'innen', lauf: { x1: 16, x2: 304, y1: 124, y2: 146 }, bild: BILDER.treff,
    unten: (p, g, t) => { for (let i = 0; i < 15; i++) { const x = 10 + i * 20, y = 20 + Math.sin(i / 14 * Math.PI * 3) * 4, an = (Math.floor(t / 500) + i) % 3; const c = ['#ffd84a', '#ff7a9a', '#7ad8ff'][i % 3]; p.r(x - 1, y, 3, 3, an ? c : dunkler(c, .5)); if (an) p.licht(x, y + 1, 6, c, .1, 2); } },
    stellen: [
      { id: 'raus', name: 'Nach draußen', x: 10, y: 58, w: 26, h: 60, steh: [26, 130], weg: ['klippe', 211, 130, 1], schau: 'Die Tür nach draußen.' },
      { id: 'pinn', name: 'Pinnwand', x: 48, y: 34, w: 72, h: 46, steh: [84, 128], schau: () => pinnwand(), benutze: () => pinnwand(), nimm: 'Die Zettel gehören hier hin. Ich schreibe sie ab.' },
      { id: 'poster', name: 'Konzertplakat', x: 132, y: 30, w: 34, h: 44, steh: [149, 128], schau: '„Konzert im Turm! Mats und die Nebelhörner. Eintritt: gute Laune.“' },
      { id: 'sofa', name: 'Sofa', x: 192, y: 92, w: 70, h: 28, steh: [226, 130], schau: 'Ein Sofa, das schon alles gehört hat.', benutze: 'Wenn ich mich da reinsetze, komme ich nie wieder hoch.' },
      { id: 'kicker', name: 'Tischkicker', x: 128, y: 94, w: 50, h: 32, tiefe: 124, steh: [118, 136], bild: (p, x, y) => { p.r(x + 4, y + 14, 5, 18, '#5a3a24'); p.r(x + 41, y + 14, 5, 18, '#5a3a24'); p.r(x, y + 2, 50, 14, '#8a5a34'); p.r(x, y + 2, 50, 2, '#b88a5a'); p.r(x + 3, y + 4, 44, 5, '#3f8a4a'); for (let i = 0; i < 6; i++) { p.r(x + 6 + i * 7, y - 2, 1, 20, '#c0c8d0'); p.r(x + 5 + i * 7, y + 4, 3, 4, i % 2 ? '#d0443a' : '#3a6ab0'); } }, schau: 'Ein Tischkicker. Die roten Männchen sehen entschlossen aus.', benutze: async () => { await sag('emre', 'Später, okay? Erst retten wir den Laden hier.'); } },
      { id: 'luke', name: 'Leiter zum Lampenraum', x: 274, y: 0, w: 40, h: 120, steh: [292, 128], weg: ['lampe', 84, 138, 1], zu: () => F.lukeOffen ? null : 'Die Luke ganz oben ist abgeschlossen. Ein uraltes Schloss mit einem K darauf.', schau: () => ich(F.lukeOffen ? 'Die Luke ist offen. Von oben fällt Licht herein.' : 'Eine Leiter. Oben eine Luke mit einem uralten Schloss.'), mit: { schluessel: async () => { raus('schluessel'); F.lukeOffen = 1; ton('tuer'); await erz('Knirsch. Klack. Die Luke springt auf, und es regnet drei Jahre alten Staub.'); await ich('Hatschi! Der Weg nach oben ist frei.'); } } }
    ],
    personen: [
      { id: 'juna', name: 'Juna', x: 196, y: 136, dir: 0, o: LOOK.juna, schau: 'Juna leitet den Jugendtreff. Sie hat zu viele Schlüssel und zu wenig Schlaf.', rede: () => redeJuna(), neinDanke: 'Behalt das ruhig, vielleicht brauchst du es noch.', geben: { brief: () => briefLesen() } },
      { id: 'emre', name: 'Emre', x: 110, y: 130, dir: 1, fest: 1, o: LOOK.emre, schau: 'Emre. Er übt gerade gegen sich selbst. Es steht unentschieden.', rede: async () => { await ich('Bist du oft hier?'); await sag('emre', 'Dreimal in der Woche. Kickern kostet hier nichts. Kino plus Busfahrt in die Stadt: sechzehn Euro. Rechne selbst.'); } },
      { id: 'aylin', name: 'Aylin', x: 250, y: 132, dir: -1, fest: 1, o: LOOK.aylin, schau: 'Aylin in Arbeitshose. An den Händen Bootslack.', rede: async () => { await ich('Was machst du?'); await sag('aylin', ['Ich lerne Bootsbauerin auf der Werft. Die Bewerbung habe ich hier geschrieben, an dem Tisch da hinten.', 'Fünf Versuche. Beim sechsten hat Juna gesagt: Jetzt klingt es nach dir.']); } }
    ]
  },

  lampe: {
    name: 'Lampenraum', start: [84, 138, 1], musik: 'innen', lauf: { x1: 70, x2: 304, y1: 128, y2: 146 }, bild: BILDER.lampe,
    unten: (p, g, t, F, G) => { wellen(p, 0, W, 66, 80, t, G.kap); const x = 160, y = 74; if (F.lichtAn) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,236,160,.16)'; g.beginPath(); g.moveTo(x + 8, y - 8); g.lineTo(232, 94); g.lineTo(262, 116); g.lineTo(x + 8, y + 10); g.fill(); g.restore(); } for (let i = 0; i < 7; i++) { const b = 26 - Math.abs(i - 3) * 5; p.r(x - b, y - 28 + i * 8, b * 2, 7, i === 3 ? (F.lichtAn ? '#fffbe0' : '#c8e0e8') : ['#7aa8c0', '#9ac4d4', '#b4d8e4'][Math.min(2, 3 - Math.abs(i - 3) >= 0 ? 3 - Math.abs(i - 3) : 0)] || '#9ac4d4'); p.r(x - b, y - 28 + i * 8, b * 2, 1, '#e8f8ff'); p.r(x - b, y - 28 + i * 8, 2, 7, '#5a88a0'); } p.r(x - 28, y - 33, 56, 4, '#c8a040'); p.r(x - 28, y + 28, 56, 4, '#c8a040'); p.r(x - 24, y - 37, 48, 4, '#8a6a2a'); if (F.lichtAn) p.licht(x, y, 40 + Math.sin(t / 200) * 2, '#ffe890', .07, 4); },
    stellen: [
      { id: 'runter', name: 'Luke nach unten', x: 24, y: 120, w: 48, h: 24, steh: [78, 138], weg: ['treff', 286, 132, -1], schau: 'Hier geht es wieder hinunter in den Jugendtreff.' },
      { id: 'linse', name: 'Leuchtfeuer', x: 130, y: 36, w: 60, h: 84, steh: [186, 132], schau: () => ich(F.lichtAn ? 'Die große Linse dreht sich. Das Licht bleibt an einem Stein in der Wand hängen.' : 'Die riesige Linse des Leuchtfeuers. Am Sockel ist ein Loch für eine Kurbel. Die Kurbel fehlt.'), benutze: () => ich(F.lichtAn ? 'Das Licht zeigt schon auf die richtige Stelle.' : 'Ohne Kurbel bewegt sich da nichts.'), mit: { kurbel: async () => { raus('kurbel'); F.lichtAn = 1; ton('tuer'); await erz('Du steckst die Kurbel in den Sockel und drehst. Die Linse knarrt, funkelt, wandert …'); await ich('Das Licht zeigt genau auf einen Stein in der Wand. Darauf steht ein K!'); } } },
      { id: 'stein', name: 'Stein mit einem K', x: 234, y: 98, w: 22, h: 16, when: G => !!G.F.lichtAn, steh: [244, 130], funkelt: 0, schau: () => ich(F.schatzGefunden ? 'Das leere Versteck von Kasimir Kontra.' : 'Ein loser Stein mit einem K. Dahinter klingt es hohl.'), nimm: () => schatz(), benutze: () => schatz() },
      { id: 'blick', name: 'Aussicht', x: 5, y: 10, w: 112, h: 80, fern: 1, schau: 'Von hier oben sieht Kap Kontra richtig friedlich aus. Man hört ja nichts.' }
    ],
    personen: []
  },

  ratssaal: {
    name: 'Ratssaal', start: [40, 138, 1], musik: G => G.kap === 5 ? 'finale' : 'innen', lauf: { x1: 16, x2: 300, y1: 126, y2: 146 }, bild: BILDER.ratssaal,
    vorn: (p, g, t, F, G) => { if (E.duell) { p.r(118, 72, 84, 14, '#120c14'); p.r(119, 73, 82, 12, '#2a1a22'); p.textM(160, 77, `RUNDE ${E.duell.r + 1}/${E.duell.n}  ${E.duell.p} PKT`, '#ffd84a'); } },
    stellen: [
      { id: 'raus', name: 'Zum Rathausplatz', x: 6, y: 66, w: 28, h: 58, steh: [24, 130], weg: ['platz', 418, 134, 1], zu: G => G.kap === 5 && !G.fertig ? 'Jetzt kneifen? Nein. Der Rat wartet.' : null, bild: (p, x, y) => p.tuer(x + 2, y, 24, 58, '#5a3a24'), tiefe: 90, schau: 'Die Tür nach draußen.' },
      { id: 'tisch', nurBild: 1, x: 60, y: 90, w: 200, h: 24, tiefe: 117, bild: (p, x, y) => { p.r(x, y, 200, 5, '#8a5a3a'); p.r(x, y, 200, 1, '#b88a62'); p.r(x + 4, y + 5, 192, 22, '#5a3626'); for (let i = 0; i < 8; i++) { p.r(x + 10 + i * 24, y + 9, 16, 14, '#6a4430'); p.r(x + 10 + i * 24, y + 9, 16, 1, '#7a5440'); } for (let i = 0; i < 5; i++) { p.r(x + 16 + i * 40, y - 4, 7, 4, '#fff6dc'); p.r(x + 27 + i * 40, y - 5, 3, 5, '#a8c8d4'); } } },
      { id: 'wappen', name: 'Wappen', x: 132, y: 10, w: 56, h: 48, fern: 1, schau: 'Das Wappen von Kap Kontra: der Leuchtturm. Ausgerechnet den wollen sie loswerden.' },
      { id: 'fenster', name: 'Fenster', x: 22, y: 12, w: 60, h: 46, fern: 1, schau: () => ich(E.G.kap === 5 ? 'Die Sonne geht unter. Es ist so weit.' : 'Man sieht die Klippe und den Leuchtturm.') }
    ],
    personen: [
      { id: 'resi', name: 'Bürgermeisterin Mee', x: 160, y: 116, tiefe: 112, dir: 0, fest: 1, o: LOOK.resi, box: [145, 66, 30, 32], steh: [160, 130], schau: 'Resi Mee, die Bürgermeisterin. Sie kann jede Diskussion in einem Satz zusammenfassen.', rede: () => redeResi(), neinDanke: 'Zusammenfassend: nein, danke.' },
      ...[['rat1', 84, '#4a5a6a', 'glatze', '#8a8a90'], ['rat2', 122, '#6a5a3a', 'dutt', '#c8c8d0'], ['rat3', 198, '#3a6a5a', 'kurz', '#5a3a24'], ['rat4', 236, '#5a3a5a', 'lang', '#b0602a']].map(([id, x, c, fr, h], i) => ({ id, name: 'Ratsmitglied', x, y: 116, tiefe: 111, dir: 0, fest: 1, when: G => G.kap === 5, o: { oben: c, art: 'anzug', frisur: fr, haar: h, haut: [HAUT.hell, HAUT.mittel, HAUT.braun, HAUT.hell][i] }, box: [x - 12, 68, 24, 28], steh: [x, 130], schau: 'Ein Mitglied des Rates. Verschränkte Arme. Prinzipiell dagegen.', rede: () => sag('rat', ['Dagegen! … Worum geht es überhaupt?', 'Ich höre mir das an. Aber nur, wenn es gut gegliedert ist.', 'Schnell, um sieben gibt es Abendessen.', 'Ich bin offen für gute Gründe. Bisher kam nur nie einer.'][i]) })),
      { id: 'ben2', name: 'Ben Hauptung', x: 270, y: 136, dir: -1, fest: 1, o: LOOK.ben, when: G => G.kap === 5, schau: 'Ben Hauptung poliert sein Megafon.', rede: () => G5start() },
      { id: 'juna2', name: 'Juna', x: 60, y: 134, dir: 1, fest: 1, o: LOOK.juna, when: G => G.kap === 5, schau: 'Juna drückt beide Daumen.', rede: () => E.G.fertig ? sag('juna', 'Wir haben es geschafft! Und das alles mit einer Erörterung.') : sag('juna', 'Du schaffst das. Du hast Gründe!') }
    ]
  }
};
const G5start = () => E.G.fertig ? sag('ben', 'Donnerstag, 17 Uhr, Kickern. Ich hab mir extra Turnschuhe gekauft.') : finale();

/* ================= GESPRÄCHE ================= */
async function benAuftritt() {
  F.benGehoert = 1;
  await sag('ben', ['BÜRGER VON KAP KONTRA! DER LEUCHTTURM MUSS WEG! IST SO!', 'STATTDESSEN BAUE ICH EIN YACHT-PARKHAUS! DAS IST BESSER! DAS WEISS DOCH JEDER!']);
  await ich('Und warum ist das besser?'); await sag('ben', 'Weil es besser ist!'); await ich('Das ist kein Grund.');
  await sag('ben', 'Hauptung. Ben Hauptung. Ich brauche keine Gründe, ich habe ein Megafon.'); await ich('Ben Hauptung. Be-hauptung. Passt.');
}
const redeBen = () => gespraech('ben', [
  { t: 'Warum soll der Leuchtturm weg?', tu: async () => { await sag('ben', 'Weil er weg muss. Ist doch logisch.'); await ich('Das ist keine Begründung.'); await sag('ben', 'Das ist eine Hauptung-Begründung. Die braucht keinen Grund.'); } },
  { t: 'Was ist bitte ein Yacht-Parkhaus?', tu: async () => { await sag('ben', 'Ein Parkhaus für Yachten. Sieben Stockwerke! Jeder braucht das!'); await ich('Ich habe gar keine Yacht.'); await sag('ben', 'Ich meine: jeder, der wichtig ist.'); } },
  { t: 'Haben Sie dafür Belege?', tu: () => sag('ben', 'Belege? Kind, ich habe Lautstärke.') },
  { t: 'Sie stellen nur Behauptungen auf.', tu: () => sag('ben', ['Danke! Nimm ruhig ein paar mit, ich habe genug davon:', 'Türme sind von gestern. Jugendliche haben Handys. Möwen sind zu laut. Stimmt alles. Ist so.']) },
  { t: 'Heute Abend sehen wir uns im Rat.', when: G => G.kap >= 4, tu: () => sag('ben', 'Ha! Mit einer Erörterung? Ich habe auch etwas eingereicht. Eine halbe Seite! In Großbuchstaben!') }
], ['Ich muss weiter.', 'ICH HABE RECHT! AUCH WENN DU WEGGEHST!']);

const redeFiete = async () => {
  if (!F.fieteKennt) { F.fieteKennt = 1; await sag('fiete', ['Moin! Fietes Fischbude. Fischbrötchen sind heute gratis.', 'Eine Bedingung: Du nennst mir einen guten Grund. Gründe sind hier seltener als Kabeljau.']); }
  return gespraech('fiete', [
    { t: 'Ich hätte gern ein Fischbrötchen.', when: () => !hat('broetchen') && !F.kaeptnSatt, tu: () => broetchenGrund() },
    { t: 'Warum sind Gründe hier so selten?', tu: () => sag('fiete', ['Siehst du das Schild da drüben? Kap Kontra. Hier sagen alle nur „dagegen“. Und fragt man, warum: „Isso.“', 'Die Möwe hat das von den Leuten gelernt. Nicht umgekehrt.']) },
    { t: 'Wozu ist die Waage da?', tu: () => sag('fiete', ['Für Fische. Und für Argumente. Das glaubt mir nur keiner.', 'Sie fragt: Wen betrifft es? Wie wichtig ist es? Kann man es belegen? Dann weißt du, wie schwer ein Argument wiegt.']) },
    { t: 'Was hältst du vom Jugendtreff?', tu: () => sag('fiete', 'Die holen jeden Freitag zwanzig Fischbrötchen. Für mich ein starkes Argument. Für den Rat wohl eher ein schwaches.') }
  ], ['Tschüss, Fiete!', 'Tschüss! Und immer schön begründen!']);
};
async function broetchenGrund() {
  if (!F.kaeptnHunger) { await sag('fiete', 'Für wen denn? Und warum?'); await ich('Äh … nur so?'); return sag('fiete', '„Nur so“ ist kein Grund. Komm wieder, wenn du einen hast.'); }
  await sag('fiete', 'Aha. Und warum sollte ich dir eins geben?');
  for (;;) {
    const w = await wahl(mische([{ t: 'Bitte, bitte, bitte!', v: 0 }, { t: 'Weil ich eins will.', v: 1 }, { t: 'Weil Käpt’n Beispiel seit heute früh nichts gegessen hat und mir sonst nichts erzählt.', v: 2 }]));
    if (w === 0) { await ich('Bitte, bitte, bitte!'); await sag('fiete', 'Das ist Betteln. Süß, aber kein Grund.'); }
    if (w === 1) { await ich('Weil ich eins will.'); await sag('fiete', 'Ein „weil“ macht noch keine Begründung. Das ist nur ein Wunsch.'); }
    if (w === 2) { await ich('Weil Käpt’n Beispiel seit heute früh nichts gegessen hat und mir sonst nichts erzählt.'); rein('broetchen'); return sag('fiete', 'DAS ist ein Grund! Klar, nachvollziehbar, mit Zwiebeln. Hier, bitte!'); }
  }
}

const redeKaeptn = async () => {
  if (!F.kaeptnHunger) { F.kaeptnHunger = 1; await sag('kaeptn', ['Ahoi! Beispiel, Käpt’n Beispiel. Ich habe zu allem eine Geschichte.', 'Zum Beispiel damals vor Helgoland. Da hatte ich drei Tage nichts gegessen, und …']); await erz('Ein Magen knurrt so laut, dass die Möwen auffliegen.'); return sag('kaeptn', 'Siehst du? So wie heute. Mit leerem Magen erzähle ich nichts mehr. Ein Fischbrötchen von Fiete, das wär’s!'); }
  if (!F.kaeptnSatt) return sag('kaeptn', hat('broetchen') ? 'Rieche ich da ein Fischbrötchen? Gib her, gib her!' : 'Erst was zu beißen, dann Geschichten. Fietes Bude steht gleich da drüben auf der Mole.');
  return gespraech('kaeptn', [
    { t: 'Ich brauche Beispiele für unsere Behauptungen.', when: () => !fertig('beispiele'), tu: async () => { if (!fertig('meinungen')) return sag('kaeptn', 'Beispiele wofür? Ein Beispiel ohne Behauptung ist ein Anker ohne Schiff. Schaut euch erst eure Behauptungen an. Zum Beispiel an der Pinnwand im Treff.'); await sag('kaeptn', ['Da hab ich genug! Aber pass auf: Nicht jede Geschichte passt zu jeder Behauptung.', 'Und manches ist, na ja, Seemannsgarn.']); await frage('beispiele'); await sag('kaeptn', 'Genau so. Ein gutes Beispiel hat einen Namen, einen Ort und passt wie der Korken in die Flasche.'); } },
    { t: 'Was macht ein gutes Beispiel aus?', tu: () => sag('kaeptn', '„Viele Leute“ ist kein Beispiel. „Emre, dreimal die Woche“, das ist eins. Je genauer, desto besser.') },
    { t: 'Darf ich die Ölkanne mitnehmen?', when: () => !F.oelGenommen, tu: () => sag('kaeptn', 'Nur zu. Da hinten beim Netz steht sie.') },
    { t: 'Was halten Sie vom Leuchtturm?', tu: () => sag('kaeptn', 'Ohne den Turm wäre ich längst auf die Klippe gebrummt. Zum Beispiel 1994. Zum Beispiel 2003. Zum Beispiel gestern.') }
  ], ['Mast- und Schotbruch, Käpt’n!', 'Ahoi! Zum Beispiel bis später!']);
};

const redeBea = async () => {
  if (!F.beaSieht) { F.beaBlind = 1; if (hat('brille')) return sag('bea', 'Ist da jemand? Ist das etwa … Metall mit Gläsern? Meine Brille?'); await sag('bea', ['Pssst! Wer ist da? Ohne meine Brille sehe ich nichts. Nicht einmal einen Grund aufzustehen.', 'Käpt’n Beispiel hat sie sich geliehen. Für eine Flaschenpost. Im März!']); return; }
  return gespraech('bea', [
    { t: 'Ich brauche Begründungen für unsere Behauptungen.', when: () => !(fertig('begruendungen') && fertig('echte')), tu: async () => { if (!fertig('meinungen')) return sag('bea', 'Gern. Aber welche Behauptungen? An der Pinnwand im Jugendtreff hängen doch welche. Schau sie dir zuerst an.'); await sag('bea', 'Dann fragen wir bei jeder Behauptung: Warum ist das so?'); await frage('begruendungen'); await sag('bea', 'Sehr schön. Aber Vorsicht: Nicht alles, wo „weil“ davorsteht, ist auch ein Grund.'); await frage('echte'); await sag('bea', 'Jetzt haben deine Behauptungen Beine. Vorher schwebten sie nur in der Luft.'); } },
    { t: 'Gibt es Zahlen zum Jugendtreff?', when: () => !F.berichtDa, tu: async () => { F.berichtDa = 1; rein('bericht'); await sag('bea', ['Natürlich. Hier, der Stadtbericht. Beschwerden am Hafen: vor drei Jahren 42, im letzten Jahr nur noch 19.', 'Und seit drei Jahren gibt es den Treff. Eine Zahl aus einem Bericht nennt man Beleg. Den kann niemand einfach wegbrüllen.']); } },
    { t: 'Was ist das für ein altes Buch?', when: () => !F.seiteDa, tu: () => buchFrage() },
    { t: 'Woran erkenne ich eine gute Begründung?', tu: () => sag('bea', 'Sie beantwortet die Frage „Warum?“, ohne die Behauptung zu wiederholen. „Es ist gut, weil es gut ist“ dreht sich im Kreis.') }
  ], ['Danke, Frau Gründung.', 'Gern. Weil du so gut fragst.']);
};
async function buchFrage() { if (F.seiteDa) return; F.seiteDa = 1; rein('seite'); await sag('bea', ['„Das Geheimnis von Kap Kontra“! Angeblich hat Kasimir Kontra im Leuchtturm einen Schatz versteckt. „Wer ihn findet, gewinnt jeden Streit.“', 'Eine Seite ist lose. Nimm sie mit, vielleicht wirst du schlau daraus.']); await ich('Darauf steht: „Der Schlüssel liegt, wo alle meckern. Oben im Turm zeigt dir das Licht den Stein.“'); }

async function meckern() {
  if (F.schluesselDa) return ich('Nur noch Beschwerden. Eine ist neu: „Jemand hat in den Beschwerden gewühlt! Dagegen!“');
  if (!F.seiteDa) return ich('Lauter Beschwerden. Da greife ich ohne guten Grund nicht hinein.');
  F.schluesselDa = 1; rein('schluessel'); await ich('„Der Schlüssel liegt, wo alle meckern.“ Also rein mit dem Arm …'); await erz('Unter 412 Beschwerden liegt ein uralter Schlüssel. Daran ein Zettel: „Gefunden. Wir waren dagegen.“');
}
async function tafelSetzen() { raus('tafel'); F.tafelDran = 1; ton('stueck'); await erz('Die Steintafel passt genau. Zum ersten Mal seit hundert Jahren ist der ganze Satz zu lesen:'); await karte('<div class="karte"><div class="kkopf">Das Geheimnis von Kap Kontra</div><h2>„Wer gute Gründe hat, den hören wir an. Wer keine hat, dem sagen wir: Dagegen!“</h2><p>Kasimir Kontra, Gründer der Stadt</p></div>', 'Wow'); await ich('Sie waren nie gegen alles. Nur gegen Behauptungen ohne Gründe!'); await sag('inleitung', 'Vierzig Jahre stehe ich hier. Und habe nur die Hälfte gewusst.'); }

const redeInleitung = async () => {
  if (F.einlass) return sag('inleitung', 'Immer herein! Sie sind ja jetzt ordentlich eingeleitet.');
  if (!F.inlKennt) { F.inlKennt = 1; await sag('inleitung', ['Halt! Inleitung. Vorname: E. Ich bin der Anfang von allem.', 'Ohne ordentliche Einleitung kommt hier niemand rein.']); }
  if (E.G.kap < 4) return sag('inleitung', 'Und eine Einleitung braucht etwas, das sie einleiten kann: drei Argumente, gut sortiert. Kommen Sie wieder, wenn Sie so weit sind.');
  if (!F.tafelDran) return sag('inleitung', 'Drei Argumente, gut sortiert? Respekt. Aber in Kap Kontra sind wir nun mal dagegen. So steht es am Denkmal: „DAGEGEN!“ Mehr steht da ja nicht.');
  await sag('inleitung', 'Nach all den Jahren weiß ich endlich, was wir da eigentlich hören wollten: gute Gründe. Also. Zeigen Sie mir Ihre Einleitung!'); await frage('einlBau'); await sag('inleitung', 'Der Bauplan stimmt. Nun zur Ausführung.'); await frage('einlCheck'); await sag('inleitung', 'Hervorragend. Eine letzte Kontrolle: das Handgepäck.'); await frage('einlTabu'); await stueck('einl'); F.einlass = 1; ton('tuer'); await sag('inleitung', 'Bitte sehr. Die Bürgermeisterin erwartet Sie im Ratssaal.');
};

const redeUwe = () => gespraech('uwe', [
  { t: 'Was machen Sie hier?', tu: () => sag('uwe', 'Berleitung, Uwe. Rohre, Röhren, Überleitungen. Ich verbinde alles mit allem.') },
  { t: 'Was ist das für eine Maschine?', when: () => !F.presseLaeuft, tu: async () => { F.presseRostig = 1; await sag('uwe', ['Die 3B-Presse! Oben rein: Behauptung, Begründung, Beispiel. Unten raus: ein ganzes Argument.', 'Leider festgerostet. Und mein Öl ist alle. Vielleicht hat der Käpt’n auf dem Kutter noch welches.']); } },
  { t: 'Wofür ist die Kurbel an der Wand?', when: () => !F.kurbelDa, tu: () => sag('uwe', 'Die gehört ins Leuchtfeuer oben im Turm. Nimm sie mit, wenn du hochgehst. Mir ist das zu viel Treppe.') },
  { t: 'Wie verbinde ich meine Argumente?', when: G => G.kap >= 4 && !G.stuecke.includes('ueber'), tu: async () => { await sag('uwe', ['Mit Überleitungen! Zwischen zwei Argumente gehört ein sauberes Verbindungsstück. Sonst tropft’s.', 'Hier, probier mal.']); await frage('ueber'); await sag('uwe', 'Dicht! Und jetzt sortier mir noch die Restekiste.'); await frage('ueber2'); await stueck('ueber'); await sag('uwe', 'So fließt deine Erörterung von einem Argument zum nächsten.'); } },
  { t: 'Wie verbinde ich meine Argumente?', when: G => G.kap < 4 && alleDrei(), tu: () => sag('uwe', 'Eins nach dem anderen. Erst brauchst du die richtige Reihenfolge, dann kommen die Rohre dazwischen.') }
], ['Danke, Uwe!', 'Immer gern. Und dreh nichts zu fest!']);

async function pressen() {
  if (!F.presseLaeuft) { F.presseRostig = 1; await ich('Der Hebel bewegt sich keinen Millimeter.'); return sag('uwe', 'Festgerostet. Da hilft nur Öl. Und meins ist alle. Auf dem Kutter stand immer eine Kanne.'); }
  if (E.G.stuecke.includes('arg3')) return ich('Drei Argumente sind fertig. Mehr braucht unsere Erörterung nicht.');
  const fehlt = !fertig('meinungen') ? 'BEHAUPTUNG' : !(fertig('begruendungen') && fertig('echte')) ? 'BEGRÜNDUNG' : !fertig('beispiele') ? 'BEISPIEL' : null;
  if (fehlt) { await erz(`Die Presse rumpelt. Dann leuchtet eine Lampe auf: „${fehlt} FEHLT“.`); return ich(fehlt === 'BEHAUPTUNG' ? 'Die Behauptungen hängen an der Pinnwand im Jugendtreff.' : fehlt === 'BEGRÜNDUNG' ? 'Für Begründungen ist Bea Gründung in der Bibliothek zuständig.' : 'Beispiele? Da frage ich Käpt’n Beispiel auf dem Kutter.'); }
  if (!F.berichtDa) { await erz('Die Presse rumpelt. Eine Lampe leuchtet: „BELEG FÜR ZUSAMMENHALT FEHLT“.'); return ich('Zahlen zum Jugendtreff! Vielleicht hat Bea in der Bibliothek etwas.'); }
  if (!fertig('dreib')) { await sag('uwe', 'Erst einstellen, dann pressen. Welcher Satz kommt in welchen Trichter?'); await frage('dreib'); await sag('uwe', 'Eingestellt! Jetzt deine eigenen Argumente.'); }
  for (const n of [1, 2, 3]) if (!E.G.stuecke.includes('arg' + n)) { await frage('arg' + n); rein('arg' + n, true); ton('tuer'); await erz(['Klonk! Eine helle Kugel rollt heraus. Sie wiegt fast nichts.', 'Klonk! Eine braune Kugel. Schon deutlich schwerer.', 'RUMMS! Diese Kugel hinterlässt eine Delle im Boden.'][n - 1]); await stueck('arg' + n); }
  await sag('uwe', 'Drei Prachtstücke! Wie schwer jedes wirklich wiegt, sagt dir Fietes Waage auf der Mole.');
}
async function wiegen() {
  if (fertig('gewicht')) return ich('Leicht: Freizeit. Mittel: Hilfe. Schwer: Zusammenhalt. Die Waage hat gesprochen.');
  if (!alleDrei()) return ich(hat('hering') ? 'Außer einem Hering habe ich nichts zum Wiegen.' : 'Ohne Argumente kann ich hier nichts wiegen. Dafür brauche ich alle drei.');
  await sag('fiete', 'Endlich! Argumente! Leg sie drauf. Die Waage stellt drei Fragen.'); await frage('gewicht'); await sag('fiete', 'Siehst du? Zusammenhalt haut den Zeiger bis zum Anschlag.'); if (!F.schatzGefunden) await ich('Jetzt weiß ich, wie schwer sie sind. Aber in welcher Reihenfolge schreibe ich sie auf?');
}

const redeRhea = async () => {
  if (F.trainiert) return sag('rhea', 'Frag nach dem Grund. Verlange Belege. Bleib bei der Sache. Mehr gibt es nicht zu lernen.');
  if (!F.rheaKennt) { F.rheaKennt = 1; await sag('rhea', ['Rhea Torik. Früher Wortfechtmeisterin des ganzen Nordmeers. Heute übe ich mit dem Echo.', 'Es widerspricht nie. Sehr langweilig.']); }
  if (!E.G.stuecke.includes('arg3')) return sag('rhea', 'Du willst Wortfechten lernen? Komm wieder, wenn du drei Argumente hast. Ohne Klinge kein Gefecht.');
  await sag('rhea', ['Drei Argumente? Dann hast du etwas zu verteidigen. Ben Hauptung wird heute Abend mit Killerphrasen angreifen.', 'Eine Killerphrase klingt wie ein Argument, will das Gespräch aber nur abwürgen. Ich mache sie dir vor. Du konterst. En garde!']); await duell('training', 'rhea', 'rhea'); F.trainiert = 1; rein('florett'); await sag('rhea', 'Du bist bereit. Nimm mein Feder-Florett. Es trifft nur, wenn man einen Grund hat.');
};

const redeJuna = async () => {
  if (!F.junaKennt) { F.junaKennt = 1; await sag('juna', ['Hey! Du bist die Verstärkung aus der 9a? Super. Ich bin Juna, ich leite den Treff.', 'Schlechter Tag zum Anfangen. Ben Hauptung will unseren Leuchtturm abreißen und ein Yacht-Parkhaus bauen. Heute Abend stimmt der Rat ab.']); if (!hat('brief')) await sag('juna', 'Eigentlich sollte heute Post vom Rathaus kommen. Ohne den Brief wissen wir nicht einmal, worüber genau abgestimmt wird. Vielleicht ist er unten an der Mole gelandet.'); }
  return gespraech('juna', [
    { t: 'Hier ist ein Brief vom Rathaus!', when: () => hat('brief'), tu: () => briefLesen(), ohneEcho: 0 },
    { t: 'Was sollen wir jetzt tun?', when: G => G.kap === 2, tu: () => sag('juna', ['Sammeln! Erst sammeln, dann sortieren. Wir brauchen Behauptungen, Begründungen und Beispiele.', 'Behauptungen hängen bei uns an der Pinnwand. Für den Rest musst du dich in der Stadt umhören.']) },
    { t: 'Wir haben alles. Was nun?', when: G => G.kap === 3 && !G.stuecke.includes('arg3'), tu: () => sag('juna', 'In der Werkstatt am Platz steht eine alte Presse. Die macht aus den drei B ein ganzes Argument. Frag Uwe Berleitung!') },
    { t: 'Ich weiß jetzt, wie wir die Argumente ordnen.', when: G => fertig('gewicht') && fertig('steigernd') && !G.stuecke.includes('regel'), tu: async () => { await sag('juna', 'Echt? Dann lass uns die Gliederung aufschreiben!'); await frage('gliederung'); await stueck('regel'); await sag('juna', 'Das ist ein richtiger Bauplan! Es fehlen noch Einleitung, Überleitungen und Schluss.'); await kapitel(4); } },
    { t: 'In welcher Reihenfolge ordnen wir die Argumente?', when: G => G.stuecke.includes('arg3') && !(fertig('gewicht') && fertig('steigernd')), tu: () => sag('juna', !fertig('gewicht') ? 'Dafür müssten wir wissen, wie schwer sie wiegen. Fiete auf der Mole hat eine besondere Waage.' : 'Gute Frage. Es heißt, Kasimir Kontra hatte dafür eine goldene Regel. Und die soll hier im Turm versteckt sein, oben im Lampenraum.') },
    { t: 'Was fehlt uns noch?', when: G => G.kap === 4, tu: () => sag('juna', offen4().length ? 'Noch offen: ' + offen4().join(', ') + '.' : 'Nichts mehr! Geh zur Bürgermeisterin in den Ratssaal und sag, dass du bereit bist.') },
    { t: 'Wie ist es so im Jugendtreff?', tu: () => sag('juna', 'Laut, chaotisch, warm. Hier fragt keiner, was du hast. Nur, ob du mitmachst.') },
    { t: 'Was ist da oben hinter der Luke?', when: () => !F.lukeOffen, tu: () => sag('juna', 'Der alte Lampenraum. Den Schlüssel hat seit Jahren niemand mehr gesehen. In der Bibliothek gibt es ein Buch über den Turm.') }
  ], ['Bis gleich!', 'Viel Erfolg! Und lass dich nicht von der Möwe ärgern.']);
};
const offen4 = () => [[!F.tafelDran, 'die Steintafel ans Denkmal bringen'], [!E.G.stuecke.includes('einl'), 'die Einleitung bei Herrn Inleitung'], [!E.G.stuecke.includes('ueber'), 'die Überleitungen bei Uwe'], [!E.G.stuecke.includes('schluss'), 'der Schluss bei Bürgermeisterin Mee'], [!F.trainiert, 'das Training bei Rhea Torik']].filter(q => q[0]).map(q => q[1]);
async function briefLesen() {
  if (!hat('brief') && !F.briefGelesen) return;
  F.junaKennt = 1; await karte('<div class="karte"><div class="kkopf">Stadt Kap Kontra · Der Rat</div><div class="ktext"><p>Heute um 18 Uhr stimmt der Rat über folgende Frage ab:</p><p><b>„Sollte der alte Leuchtturm Jugendtreff bleiben?“</b></p><p>Gehört wird nur, wer eine <b>lineare Erörterung</b> dabeihat (Stadtordnung § 3 B). Bloßes Rufen zählt nicht.</p><p>gez. Resi Mee, Bürgermeisterin</p></div></div>', 'Oha');
  await sag('juna', 'Eine Erörterung? Bis 18 Uhr? Okay. Durchatmen. Zuerst müssen wir die Frage genau verstehen.'); await frage('schluessel'); await sag('juna', 'Stimmt. Und jetzt noch einmal in deinen Worten.'); await frage('umform'); await sag('juna', 'Da steht „linear“. Weißt du, was das heißt?'); await frage('linear');
  if (hat('brief')) tausche('brief', 'klemmbrett', true); F.briefGelesen = 1; await stueck('frage'); await sag('juna', ['Perfekt. Hier, mein Klemmbrett für die Stoffsammlung.', 'An der Pinnwand haben unsere Leute aufgeschrieben, was sie über den Treff denken. Fang am besten da an!']); await kapitel(2);
}
async function pinnwand() {
  if (E.G.kap < 2) return ich('Lauter bunte Zettel über den Jugendtreff. Die lese ich, wenn ich weiß, worum es heute Abend genau geht.');
  if (fertig('meinungen')) return ich('Drei echte Behauptungen haben wir hier gefunden. Sie stehen in meiner Mappe unter „Material“.');
  await ich('Sieben Zettel. Aber was davon hilft uns im Rat weiter?'); await frage('meinungen'); await ich('Drei Behauptungen, mit denen man arbeiten kann! Aber warum stimmen sie? Und woran sieht man das?'); await sag('juna', 'Für das Warum fragst du am besten Bea Gründung in der Bibliothek. Und Käpt’n Beispiel auf dem Kutter hat zu allem ein Beispiel.');
}
async function schatz() {
  if (F.schatzGefunden && fertig('steigernd')) return ich('Das Versteck ist leer. Den Schatz trage ich jetzt im Kopf.');
  if (!F.schatzGefunden) { await ich('Der Stein lässt sich herausziehen! Dahinter steht … eine Truhe!'); await erz('Mit zitternden Fingern hebst du den Deckel. Kein Gold. Keine Juwelen. Nur eine Steintafel und ein Blatt Pergament.'); F.schatzGefunden = 1; rein('tafel'); }
  await karte('<div class="karte"><div class="kkopf">Kasimir Kontras goldene Regel</div><h2>„Das Stärkste zuletzt!“</h2><div class="ktext"><p>„Wer streiten will, der ordne seine Gründe: erst den leichten, dann den mittleren, am Ende den schweren. So gewinnt er jeden Streit.“</p></div></div>', 'Das war’s?'); await ich('Dafür der ganze Aufwand? Obwohl … da ist etwas dran.'); await frage('steigernd'); await ich('Und auf der Steintafel fehlt ein Stück. Die sieht genauso aus wie die kaputte Tafel am Denkmal!'); if (fertig('gewicht') && !E.G.stuecke.includes('regel')) await ich('Mit der Waage und der Regel kann ich die Argumente jetzt ordnen. Das muss ich Juna zeigen!');
}

const redeResi = async () => {
  if (E.G.fertig) return sag('resi', 'Zusammenfassend lässt sich sagen: Das war eine sehr gute Erörterung.');
  if (E.G.kap === 5) return finale();
  if (!F.resiKennt) { F.resiKennt = 1; await sag('resi', ['Resi Mee, Bürgermeisterin. Zusammenfassend lässt sich sagen: Sie sind früh dran. Das ist gut.', 'Ich achte bei einer Erörterung vor allem auf das Ende. Das ist mein Fachgebiet.']); }
  return gespraech('resi', [
    { t: 'Wie schreibt man einen guten Schluss?', when: G => !G.stuecke.includes('schluss'), tu: async () => { await sag('resi', 'Resümee, eigene Meinung, Ausblick. Mehr nicht. Vor allem keine neuen Argumente! Testen wir das.'); await frage('schlussSort'); await sag('resi', 'Ordentlich. Und nun bauen Sie selbst.'); await frage('schlussBau'); await sag('resi', 'Zusammenfassend: hervorragend. Jetzt fehlt nur noch Ihr eigener. Ich mag keine abgeschriebenen Schlüsse.'); await frage('schlussText'); await stueck('schluss'); } },
    { t: 'Hat Herr Hauptung auch etwas abgegeben?', when: () => !fertig('rotstift'), tu: async () => { await sag('resi', 'Eine halbe Seite in Großbuchstaben. Ich habe sie abtippen lassen. Sagen Sie mir doch, was daran nicht stimmt.'); await frage('rotstift'); await sag('resi', 'Zusammenfassend lässt sich sagen: Er sollte noch üben.'); } },
    { t: 'Ist meine Erörterung vollständig?', when: G => G.stuecke.length === 8 && !fertig('puzzle'), tu: async () => { await sag('isso', 'ISSO! ISSO!'); await sag('resi', 'Wer hat das Fenster offen gelassen? Die Möwe läuft über Ihre Blätter!'); await frage('puzzle'); await sag('resi', 'Alles wieder in Ordnung. Einleitung, drei Argumente mit Steigerung, Überleitungen, Schluss. Vollständig!'); } },
    { t: 'Ist meine Erörterung vollständig?', when: G => G.stuecke.length < 8, tu: () => sag('resi', `Sie haben ${E.G.stuecke.length} von 8 Bauteilen. Es fehlt noch: ${offen4().join(', ') || 'nichts'}.`) },
    { t: 'Ich bin bereit. Die Abstimmung kann beginnen!', when: G => G.stuecke.length === 8 && fertig('puzzle'), raus: 1, tu: async () => { if (!F.trainiert) return sag('resi', 'Mutig. Aber Herr Hauptung wird Sie mit Worten angreifen. Draußen an der Klippe steht Rhea Torik. Lassen Sie sich von ihr zeigen, wie man kontert.'); if (!fertig('rotstift')) { await sag('resi', 'Vorher prüfen Sie bitte noch, was Herr Hauptung eingereicht hat.'); await frage('rotstift'); } await kapitel(5); await finale(); } }
  ], ['Bis später.', 'Um 18 Uhr. Pünktlich.']);
};

/* ================= FINALE ================= */
async function finale() {
  if (E.G.fertig) return;
  if (!fertig('finale')) {
    await laufe(96, 138); E.G.dir = 1;
    await sag('resi', ['Ich eröffne die Sitzung. Es liegen zwei Texte vor: eine lineare Erörterung und … eine halbe Seite Großbuchstaben.', 'Herr Hauptung, Sie wollten etwas sagen?']); await sag('ben2', 'UND OB! Auf ein Wort, du Grünschnabel! Ich fordere ein Wortgefecht!'); await ich('Gern. Aber nur mit Gründen.'); await duell('finale', 'ben2');
  }
  await sag('ben2', 'Mein … mein Megafon ist leer.');
  await sag('resi', ['Zusammenfassend lässt sich sagen: Eine Seite hatte Gründe. Eine Seite hatte ein Megafon.', 'Wir stimmen ab. Wer ist dafür, dass der Leuchtturm Jugendtreff bleibt?']);
  const q = punkte() / Math.max(1, maxPunkte()), ja = q >= .8 ? 5 : q >= .55 ? 4 : 3; ton('stueck');
  await erz(ja === 5 ? 'Fünf Hände gehen nach oben. Alle fünf. In Kap Kontra war noch nie jemand einstimmig für etwas.' : `${ja === 4 ? 'Vier' : 'Drei'} von fünf Händen gehen nach oben. ${ja === 4 ? 'Nur einer ist aus Gewohnheit dagegen.' : 'Knapp, aber es reicht!'}`); await sag('juna2', 'WIR HABEN DEN TURM! WIR HABEN DEN TURM!');
  await sag('ben2', 'Aber … aber ich bin dagegen!'); await ich('Warum eigentlich?'); await sag('ben2', 'Weil … weil …'); await erz('Es wird sehr still im Saal.'); await sag('ben2', '… weil mich noch nie jemand gefragt hat, ob ich mitspielen will. Beim Kickern.'); await sag('juna2', 'Donnerstag, 17 Uhr. Uns fehlt noch ein vierter Mann.'); await sag('ben2', 'Das ist … ein wirklich gutes Argument.');
  await sag('isso', 'WEIL! WEIL! WEIL!'); await ich('Sie hat ein neues Wort gelernt.');
  await frage('schwer'); await frage('ziele'); E.G.fertig = true; geaendert(); autospeichern(); await zeigeErgebnis(); await urkunde();
}
function zeigeErgebnis() { return karte(`<div class="karte"><div class="kkopf">Deine fertige Erörterung</div><div class="ktext">${eroerterungHtml(E.G, true)}</div></div>`, 'Weiter', o => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Drucken / als PDF'; b.onclick = () => drucke('karte'); o.querySelector('.knoepfe').prepend(b); }); }

/* ================= MAPPE ================= */
function eroerterungHtml(G, alles) {
  const T = [['einl', 'einl'], ['arg1', 'arg1'], ['arg2', 'arg2'], ['arg3', 'arg3'], ['schluss', 'schluss']]; let h = '<p><b>Themenfrage:</b> ' + (G.stuecke.includes('frage') ? '„Sollte der alte Leuchtturm Jugendtreff bleiben?“' : '???') + '</p>';
  for (const [s, k] of T) { const da = alles || G.stuecke.includes(s); let x = EROERTERUNG[k][1]; if (!G.stuecke.includes('ueber') && !alles) x = x.replace(/<u>.*?<\/u>/g, '<u>[Überleitung fehlt]</u>'); h += `<div class="notiz"><b>${EROERTERUNG[k][0]}</b><p>${da ? x : '<i>fehlt noch</i>'}</p></div>`; }
  if (G.texte.schlussText && fertig('schlussText')) h += `<div class="notiz"><b>C · Dein eigener Schluss</b><p>${esc(G.texte.schlussText).replace(/\n/g, '<br>')}</p></div>`; return h;
}
function materialHtml(G) {
  const z = (da, f, x) => `<li style="margin:.2rem 0">${da ? x : '<i>fehlt noch</i>'}</li>`; let h = '';
  for (const [k, n, da, c, wo] of [['b', 'Behauptungen', fertig('meinungen'), '#a8322a', 'Pinnwand im Jugendtreff'], ['g', 'Begründungen', fertig('begruendungen') && fertig('echte'), '#1f5f9a', 'Bea Gründung, Bibliothek'], ['e', 'Beispiele und Belege', fertig('beispiele'), '#2f7d46', 'Käpt’n Beispiel, Kutter']]) h += `<div class="notiz"><b style="color:${c}">${n}</b> <small>(${wo})</small><ul>${[1, 2, 3].map(i => z(da && (k !== 'e' || i < 3 || F.berichtDa), k, B3[i][k])).join('')}</ul></div>`; return h;
}

/* ================= SPIELRAHMEN ================= */
const SPIEL = {
  id: 'eroerterung', titel: 'Das Geheimnis von Kap Kontra', unter: 'Rette den Leuchtturm mit guten Gründen: ein Abenteuer zur <b>linearen Erörterung</b>', dauer: '40 bis 50 Minuten', start: ['mole', 60, 138, 1], startKnopf: 'Auf nach Kap Kontra!',
  farben: { bg: '#0d1a26', bg2: '#16283a', rand: '#2f4c62', akz: '#ffc94a', akz2: '#c8862a', kopf: '#9a3324', verb: '#17384a', verb2: '#3a6f88', verbt: '#a8e0f0' },
  stueckName: 'Bauteile der Erörterung', stueckKurz: 'Bauteile', punkteName: 'Punkte', mappeName: 'Klemmbrett', mappeText: 'dein Material, die wachsende Erörterung',
  fuss: 'Das Geheimnis von Kap Kontra ·', impressum: 'Alle Orte, Personen und Zahlen im Spiel sind erfunden. Grafik und Musik sind im Code entstanden.', urkundeText: 'hat das Geheimnis von Kap Kontra gelüftet, eine vollständige lineare Erörterung gebaut und den Jugendtreff im Leuchtturm gerettet.',
  raenge: [[90, 'Goldenes Feder-Florett'], [75, 'Silbernes Feder-Florett'], [55, 'Bronzenes Feder-Florett'], [0, 'Ehrennadel von Kap Kontra']],
  neinDanke: 'Danke, aber dafür habe ich keine Verwendung.', gehtNicht: (d, z) => d ? `${d} mit ${z}? Dafür fällt mir kein guter Grund ein.` : ['Das bringt hier nichts.', 'Dafür gibt es keinen guten Grund.', 'So funktioniert das nicht.'][Math.random() * 3 | 0],
  stumm: z => `${z} antwortet nicht. Immerhin ist es auch nicht dagegen.`, nichtNehmen: z => 'Das lasse ich lieber hier.',
  personen: { erz: { name: '', farbe: '#d8d0bc' }, ich: { name: 'Du', farbe: '#9fd8ff' }, isso: { name: 'Isso, die Möwe', farbe: '#ffe9a0', portraet: issoGesicht }, juna: { name: 'Juna', farbe: '#ff9ab8', look: LOOK.juna }, juna2: { name: 'Juna', farbe: '#ff9ab8', look: LOOK.juna }, kaeptn: { name: 'Käpt’n Beispiel', farbe: '#a8c8f0', look: LOOK.kaeptn }, bea: { name: 'Bea Gründung', farbe: '#d8b0f0', look: G => G.F.beaSieht ? Object.assign({ brille: 1 }, LOOK.bea) : LOOK.bea }, ben: { name: 'Ben Hauptung', farbe: '#ffc060', look: LOOK.ben }, ben2: { name: 'Ben Hauptung', farbe: '#ffc060', look: LOOK.ben }, uwe: { name: 'Uwe Berleitung', farbe: '#ffb07a', look: LOOK.uwe }, resi: { name: 'Bürgermeisterin Mee', farbe: '#ff9a8a', look: LOOK.resi }, rhea: { name: 'Rhea Torik', farbe: '#8ae0d0', look: LOOK.rhea }, inleitung: { name: 'Herr Inleitung', farbe: '#b0c0f0', look: LOOK.inleitung }, fiete: { name: 'Fiete', farbe: '#a0e0f0', look: LOOK.fiete }, emre: { name: 'Emre', farbe: '#a0e8b8', look: LOOK.emre }, aylin: { name: 'Aylin', farbe: '#d0b0ff', look: LOOK.aylin }, rat: { name: 'Ratsmitglied', farbe: '#d0c8b8' } },
  kapitel: {
    1: { uhr: '14:00', t: 'Dagegen!', x: '<p>Kap Kontra, ein kleiner Hafen am Ende der Welt. Hier sind alle dagegen. Wogegen, ist egal.</p><p>Du sollst heute im Jugendtreff im alten Leuchtturm mithelfen. Ein ruhiger Tag, denkst du.</p>' },
    2: { uhr: '14:40', t: 'Gute Gründe gesucht', x: '<p>Um 18 Uhr stimmt der Rat über den Leuchtturm ab. Bis dahin braucht ihr eine vollständige Erörterung.</p><p>Lege eine <b>Stoffsammlung</b> an: Finde Behauptungen, Begründungen und Beispiele.</p>' },
    3: { uhr: '15:40', t: 'Die 3B-Presse', x: '<p>Behauptungen, Begründungen, Beispiele: Alles ist da, aber noch lose.</p><p>Mach daraus <b>ganze Argumente</b> und finde heraus, wie schwer sie wiegen und in welche Reihenfolge sie gehören.</p>' },
    4: { uhr: '16:45', t: 'Vom Anfang und vom Ende', x: '<p>Drei Argumente, gut geordnet. Jetzt fehlen noch <b>Einleitung, Überleitungen und Schluss</b>.</p><p>Und du solltest dich auf Ben Hauptungs Sprüche vorbereiten.</p>' },
    5: { uhr: '17:55', t: 'Das große Wortgefecht', x: '<p>Der Rat ist versammelt. Die Sonne geht unter. Ben Hauptung hat neue Batterien im Megafon.</p><p>Bleib sachlich, nenne Gründe und Belege!</p>', knopf: 'En garde!' }
  },
  reiter: [{ id: 'material', n: 'Material', html: materialHtml }, { id: 'text', n: 'Erörterung', html: G => eroerterungHtml(G) + '<div class="knoepfe"><button class="btn" id="mDruck">Drucken / als PDF</button></div>', danach: o => { $('mDruck').onclick = () => drucke('mappe'); } }],
  /* Kapitelwechsel, auch wenn das Spiel genau vor der Kapitelkarte geschlossen wurde */
  pruefe: async () => { const G = E.G; if (G.kap === 1 && F.briefGelesen) await kapitel(2); if (G.kap === 2 && materialDa()) await kapitel(3); if (G.kap === 3 && G.stuecke.includes('regel')) await kapitel(4); },
  ziele(G) {
    const s = id => G.stuecke.includes(id);
    if (G.kap === 1) return [['Hol dir den Brief von der Möwe auf der Mole.', !!F.briefDa], ['Bring den Brief zu Juna in den Jugendtreff (im Leuchtturm).', !!F.briefGelesen]];
    if (G.kap === 2) return [['Finde drei brauchbare Behauptungen (Pinnwand im Jugendtreff).', fertig('meinungen')], ['Finde passende Begründungen (Bea Gründung, Bibliothek).', fertig('begruendungen') && fertig('echte')], ['Finde passende Beispiele (Käpt’n Beispiel, Kutter).', fertig('beispiele')]];
    if (G.kap === 3) return [['Bring die 3B-Presse in der Werkstatt zum Laufen.', !!F.presseLaeuft], ['Presse drei vollständige Argumente.', s('arg3')], ['Wiege die Argumente auf der Fischwaage (Mole).', fertig('gewicht')], ['Finde Kasimir Kontras goldene Regel (Lampenraum im Turm).', fertig('steigernd')], ['Ordne mit Juna die Gliederung.', s('regel')]];
    if (G.kap === 4) return [['Bring die Steintafel zum Denkmal.', !!F.tafelDran], ['Überzeuge Herrn Inleitung mit einer guten Einleitung.', s('einl')], ['Hol dir Überleitungen bei Uwe Berleitung.', s('ueber')], ['Trainiere Wortfechten bei Rhea Torik (Klippe).', !!F.trainiert], ['Schreibe bei Bürgermeisterin Mee den Schluss (Ratssaal).', s('schluss')], ['Prüfe deine Erörterung und melde dich zur Abstimmung (Ratssaal).', fertig('puzzle')]];
    return [['Gewinne das Wortgefecht gegen Ben Hauptung.', fertig('finale')], ['Rette den Leuchtturm.', G.fertig]];
  },
  tipps(G) {
    const s = id => G.stuecke.includes(id);
    if (G.fertig) return ['Du hast alles geschafft! Im Klemmbrett findest du deine fertige Erörterung zum Ausdrucken.'];
    if (G.kap === 1) { if (!F.briefDa) return hat('hering') ? ['Möwen lieben Fisch.', 'Tippe auf „Gib“, dann auf den Hering in deiner Tasche, dann auf die Möwe.'] : ['Die Möwe auf dem Pfahl hat einen Brief im Schnabel. Einfach wegnehmen geht nicht.', 'Womit kann man eine Möwe bestechen? Schau dich auf der Mole um.', 'Tippe auf „Nimm“ und dann auf den Eimer mit den Heringen. Danach „Gib“ – Hering – Möwe.']; return ['Der Brief ist an den Jugendtreff im Leuchtturm adressiert.', 'Geh auf der Mole ganz nach rechts die Treppe hoch, über den Rathausplatz und weiter nach rechts zum Leuchtturm.', 'Im Leuchtturm: Sprich mit Juna und zeig ihr den Brief.']; }
    if (G.kap === 2) {
      if (!fertig('meinungen')) return ['Im Jugendtreff haben die Leute aufgeschrieben, was sie denken.', 'Tippe im Jugendtreff auf die Pinnwand.'];
      if (!F.kaeptnSatt) { if (hat('broetchen')) return ['Der Käpt’n wartet auf sein Fischbrötchen.', 'Geh auf den Kutter: „Gib“ – Fischbrötchen – Käpt’n Beispiel.']; if (F.kaeptnHunger) return ['Mit leerem Magen erzählt der Käpt’n nichts. Wer verkauft hier etwas zu essen?', 'Sprich mit Fiete an der Fischbude auf der Mole. Er will einen echten Grund hören.', 'Wähle den Grund, der erklärt, warum jemand das Brötchen wirklich braucht.']; return ['Beispiele hat Käpt’n Beispiel. Sein Kutter liegt an der Mole.', 'Geh auf den Kutter und sprich mit ihm.']; }
      if (!fertig('beispiele')) return ['Der Käpt’n ist satt. Frag ihn nach Beispielen für eure Behauptungen.'];
      if (!F.beaSieht) return hat('brille') ? ['Die Brille gehört Bea Gründung in der Bibliothek.', '„Gib“ – Brille – Bea Gründung.'] : ['Bea Gründung in der Bibliothek braucht ihre Brille. Der Käpt’n hat sie.'];
      return ['Bea sieht wieder. Frag sie nach Begründungen für eure Behauptungen.', 'Frag sie auch nach Zahlen und nach dem alten Buch. Das brauchst du später.'];
    }
    if (G.kap === 3) {
      if (!F.presseLaeuft) return hat('oel') ? ['Die Presse ist nur verrostet.', 'In der Werkstatt: „Benutze“ – Ölkanne – 3B-Presse.'] : ['In der Werkstatt am Rathausplatz steht eine alte Presse mit drei Trichtern.', 'Sie braucht Öl. Auf dem Kutter steht eine rote Ölkanne neben dem Netz.', 'Nimm die Ölkanne auf dem Kutter, dann: „Benutze“ – Ölkanne – 3B-Presse.'];
      if (!F.berichtDa) return ['Für das stärkste Argument braucht die Presse einen Beleg mit Zahlen.', 'Frag Bea in der Bibliothek: „Gibt es Zahlen zum Jugendtreff?“']; if (!s('arg3')) return ['Die Presse läuft. Tippe auf „Benutze“ und dann auf die 3B-Presse.'];
      if (!fertig('gewicht')) return ['Wie schwer wiegt ein Argument? Auf der Mole steht neben der Fischbude eine besondere Waage.', '„Benutze“ und dann die Fischwaage.'];
      if (!fertig('steigernd')) { if (!F.seiteDa) return ['Die goldene Regel steht irgendwo im Leuchtturm. In der Bibliothek gibt es ein altes Buch darüber.', 'Frag Bea nach dem alten Buch.']; if (!F.schluesselDa) return ['„Der Schlüssel liegt, wo alle meckern.“ Wo wird in Kap Kontra gemeckert?', 'Auf dem Rathausplatz steht ein roter Meckerkasten. „Benutze“ ihn.']; if (!F.lukeOffen) return ['Der Schlüssel passt zur Luke über der Leiter im Jugendtreff.', '„Benutze“ – Schlüssel – Leiter zum Lampenraum.']; if (!F.lichtAn) return hat('kurbel') ? ['Die Kurbel gehört ins Leuchtfeuer oben im Lampenraum.', '„Benutze“ – Kurbel – Leuchtfeuer.'] : ['Dem Leuchtfeuer fehlt eine Kurbel.', 'In der Werkstatt hängt sie an der Werkzeugwand. „Nimm“ sie mit.']; return ['Das Licht zeigt im Lampenraum auf einen Stein mit einem K.', '„Nimm“ und dann den Stein mit dem K.']; }
      return ['Du kennst das Gewicht und die goldene Regel. Zeig Juna im Jugendtreff, wie ihr die Argumente ordnet.'];
    }
    if (G.kap === 4) {
      if (!F.tafelDran) return ['Die Steintafel aus dem Lampenraum ist ein abgebrochenes Stück. Wo hast du eine kaputte Tafel gesehen?', 'Am Denkmal auf dem Rathausplatz: „Benutze“ – Steintafel – Denkmal.']; if (!s('einl')) return ['Vor dem Rathaus steht Herr Inleitung. Er will eine gute Einleitung sehen.', 'Einleitung = Anlass, Hinführung, Themenfrage. Keine Argumente!']; if (!s('ueber')) return ['Deine Argumente brauchen Verbindungsstücke. Wer in Kap Kontra verbindet alles mit allem?', 'Frag Uwe Berleitung in der Werkstatt.']; if (!F.trainiert) return ['Ben Hauptung wird dich mit Killerphrasen angreifen. An der Klippe beim Leuchtturm trainiert eine Meisterin.', 'Sprich mit Rhea Torik.']; if (!s('schluss')) return ['Im Ratssaal weiß Bürgermeisterin Mee alles über gute Schlüsse.', 'Resümee, eigene Meinung, Ausblick. Und keine neuen Argumente.'];
      return ['Alle Bauteile sind da. Geh in den Ratssaal zu Bürgermeisterin Mee.', 'Lass deine Erörterung prüfen und sag dann, dass du bereit bist.'];
    }
    return ['Sprich im Ratssaal mit Ben Hauptung oder der Bürgermeisterin.', 'Kontere sachlich: Nenne einen Grund, ein Beispiel oder einen Beleg. Beleidigungen und Gegenbehauptungen treffen nicht.'];
  },
  plan: {
    t: 'Karte von Kap Kontra', x: 'Tippe auf einen Ort, an dem du schon warst, um direkt dorthin zu gehen.',
    orte: [{ id: 'mole', x: 24, y: 78 }, { id: 'kutter', kurz: 'Kutter', x: 15, y: 54 }, { id: 'platz', kurz: 'Platz', x: 48, y: 60 }, { id: 'bibliothek', x: 38, y: 34 }, { id: 'ratssaal', x: 56, y: 16 }, { id: 'werkstatt', kurz: 'Werkstatt', x: 62, y: 42 }, { id: 'klippe', kurz: 'Klippe', x: 80, y: 66 }, { id: 'treff', kurz: 'Treff', x: 84, y: 42 }, { id: 'lampe', kurz: 'Lampe', x: 85, y: 18 }],
    bild(p, G) { p.verlauf(0, 0, 320, 170, ['#4f9ab4', '#2f6f92']); p.poly([[60, 170], [84, 120], [100, 70], [120, 36], [170, 12], [220, 18], [262, 34], [300, 60], [296, 104], [270, 130], [220, 140], [160, 146], [120, 170]], '#e0cc98'); p.poly([[70, 170], [94, 122], [108, 74], [128, 42], [172, 20], [218, 26], [256, 40], [290, 64], [286, 100], [264, 122], [218, 132], [158, 138], [112, 170]], '#7aa85a'); p.linie(80, 134, 150, 104, '#d8c08a', 4); p.linie(150, 104, 254, 114, '#d8c08a', 4); p.linie(150, 104, 124, 62, '#d8c08a', 3); p.linie(150, 104, 178, 34, '#d8c08a', 3); p.linie(150, 104, 196, 76, '#d8c08a', 3); for (const [x, y, d] of [[130, 60, '#8a4a3a'], [176, 32, '#4a6a7a'], [204, 72, '#4a4a52'], [160, 96, '#8a4638']]) { p.r(x - 7, y - 4, 14, 10, '#e8dcc0'); p.poly([[x - 9, y - 4], [x + 9, y - 4], [x, y - 12]], d); } turm(p, 270, 104, 60, 16, 1); p.poly([[34, 98], [60, 96], [54, 108], [40, 108]], '#1f4a6a'); p.r(44, 84, 2, 14, '#5a3c26'); p.poly([[46, 85], [58, 96], [46, 96]], '#f0e8d8'); wellen(p, 0, 90, 10, 160, 0, 1); p.text(8, 8, 'N', '#ffffff'); p.linie(10, 16, 10, 28, '#ffffff'); }
  },
  planZu: (id, G) => id === 'ratssaal' && !G.F.einlass ? 'Ins Rathaus komme ich noch nicht.' : G.kap === 5 && !G.fertig ? 'Jetzt nicht. Der Rat wartet.' : null,
  treffer(gut) { const t0 = E.zeit; E.fx = (p, g, t) => { const d = t - t0; if (d > 520) { E.fx = null; return; } const [x, y] = gut ? [E.G.raum === 'klippe' ? 372 : 270, 104] : [E.G.x, E.G.y - 34], r = 4 + d / 22; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + d / 300; p.r(x + Math.cos(a) * r - 1, y + Math.sin(a) * r - 1, 3, 3, gut ? '#ffd84a' : '#a0a8b8'); } if (gut) p.textM(x, y - 26 - d / 40, 'TREFFER!', '#fffbe0', 1, '#2a1a10'); else p.textM(x, y - 22 - d / 40, 'DANEBEN', '#c8d0dc', 1, '#1a1a22'); }; },
  musik: {
    hafen: { tempo: 104, spuren: [{ typ: 'triangle', v: .05, d: 1.5, n: 'A2 - E3 - A2 - E3 - F2 - C3 - F2 - C3 - G2 - D3 - G2 - D3 - E2 - H2 - E2 - G#2 -' }, { typ: 'square', v: .008, d: .7, n: '- C4 - C4 - C4 - C4 - A3 - A3 - A3 - A3 - H3 - H3 - H3 - H3 - G#3 - G#3 - H3 - H3' }, { typ: 'triangle', v: .028, d: 1.8, n: 'E4 - A4 H4 C5 - H4 A4 A4 - G4 F4 - - - - G4 - H4 C5 D5 - C5 H4 H4 - - - - - - - E5 - D5 C5 H4 - A4 - C5 - A4 F4 - - - - D5 - C5 H4 A4 - G4 - E4 - - - - - - -' }] },
    innen: { tempo: 84, spuren: [{ typ: 'triangle', v: .045, d: 2, n: 'D2 - - A2 - - D3 - - C2 - - G2 - - C3 - - H1 - - F2 - - H2 - - A1 - - E2 - - A2 - -' }, { typ: 'sine', v: .03, d: 2.4, n: 'F4 - - A4 - - D5 - - E4 - - G4 - - C5 - - D4 - - F4 - - H4 - - C#4 - - E4 - - A4 - -' }] },
    finale: { tempo: 132, spuren: [{ typ: 'triangle', v: .055, d: 1, n: 'D2 D2 D3 D2 D2 D2 D3 D2 B1 B1 B2 B1 B1 B1 B2 B1 C2 C2 C3 C2 C2 C2 C3 C2 A1 A1 A2 A1 A1 C#2 E2 A2' }, { typ: 'square', v: .01, d: .8, n: 'D4 - F4 - A4 - F4 - D4 - F4 - B4 - A4 - C4 - E4 - G4 - E4 - C#4 - E4 - A4 - G4 -' }] }
  },
  titelbild: {
    fest(p) { himmelMeer(p, W, 5, 78, 150); p.poly([[0, 110], [60, 100], [130, 104], [176, 124], [190, 150], [0, 150]], '#2a2438'); p.poly([[0, 110], [60, 100], [130, 104], [176, 124], [176, 126], [130, 107], [60, 103], [0, 113]], '#5a4460'); turm(p, 74, 104, 72, 22, 5, true); p.r(66, 92, 8, 12, '#1a1424'); p.r(68, 94, 4, 10, '#ffd890'); p.poly([[214, 112], [224, 124], [288, 124], [300, 108], [290, 110], [226, 112]], '#1c1a30'); p.r(240, 98, 20, 12, '#2a2640'); p.r(268, 80, 2, 30, '#1c1a30'); p.linie(269, 82, 296, 108, '#1c1a30'); p.r(243, 101, 5, 4, '#ffd890'); p.r(252, 101, 5, 4, '#ffd890'); },
    lauf(p, g, t) { wellen(p, 190, 130, 84, 146, t, 5); const a = t / 1400; g.save(); g.globalCompositeOperation = 'lighter'; for (const s of [0, Math.PI]) { const w = a + s, x = 74, y = 24; g.fillStyle = 'rgba(255,232,150,.13)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(w - .13) * 330, y + Math.sin(w - .13) * 60); g.lineTo(x + Math.cos(w + .13) * 330, y + Math.sin(w + .13) * 60); g.fill(); } g.restore(); p.licht(74, 26, 12 + Math.sin(t / 200) * 2, '#ffe890', .14, 3); moewe(p, 150, 106, t, Math.floor(t / 900) % 5 === 0, true, true); if (Math.floor(t / 900) % 5 === 0) p.text(168, 82, 'ISSO!', '#fffbe0', 1, '#2a1a30'); figur(g, 118, 108, { art: 'hoodie', oben: '#2f6d9a', haar: '#2a1a14', frisur: 'wuschel', hose: '#23263a' }, { dir: 1, blink: t % 3800 < 120 }); }
  },
  async vorspann() { await erz('Die Fähre legt ab. Du stehst auf der Mole von Kap Kontra. Es riecht nach Fisch und schlechter Laune.'); await ich('Hallo! Ich bin aus der 9a und soll im Jugendtreff mithelfen!'); await sag('isso', 'ISSO!'); await ich('Äh … was ist so?'); await sag('isso', 'ISSO! ISSO!'); await ich('Die Möwe hat einen Brief im Schnabel. Darauf steht etwas von einem Leuchtturm …'); }
};
