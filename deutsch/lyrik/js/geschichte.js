/* Gleis 9a – Geschichte, Orte und Figuren
   Grafikadventure zur Textbeschreibung Lyrik für die Klasse 9a (Deutsch, M-Niveau) an der PAGS Külsheim · Entwickler: Thorsten von Plotho-Kettner */
'use strict';
const LOOK = {
  vera: { oben: '#24407a', art: 'schaffner', haut: HAUT.mittel, haar: '#8a3a22', frisur: 'bob', hut: 'schaffner', hutfarbe: '#24407a', hutband: '#e0b048', hose: '#1c2c56', laune: 'froh' },
  streich: { oben: '#5c5c68', art: 'anzug', haar: '#8a8a90', frisur: 'kurz', hut: 'hut', hutfarbe: '#4a4a54', brille: 1, bart: 'schnauz', krawatte: '#b0b0b8', hose: '#4c4c58', laune: 'boese', alt: 1 },
  reimar: { oben: '#f0ece0', art: 'weste', weste: '#7a2a34', haar: '#1e1612', frisur: 'undercut', bart: 'schnauz', haut: HAUT.oliv, hose: '#22202a', laune: 'froh' },
  jambus: { oben: '#6a7a9a', art: 'latz', latz: '#3a4a6a', haar: '#c87a3a', frisur: 'kurz', hut: 'schieber', hutfarbe: '#3a3a48', hose: '#3a4a6a' },
  trochaeus: { oben: '#a8503a', art: 'latz', latz: '#5a3a2a', haar: '#2a1c16', frisur: 'glatze', bart: 'voll', breit: 4, hose: '#5a3a2a', haut: HAUT.braun, laune: 'froh' },
  madame: { oben: '#6a3a7a', art: 'kleid', haar: '#d8d0c8', frisur: 'dutt', kette: '#e8c060', hose: '#4a2a5a', alt: 1 },
  ich2: { oben: '#3a5a9a', art: 'mantel', haar: '#8a6a3a', frisur: 'lang', schal: '#e8e0f0', hose: '#2a3a5a', laune: 'traurig' },
  ich3: { oben: '#5a5660', art: 'mantel', haar: '#8a6a3a', frisur: 'bob', hut: 'hut', hutfarbe: '#3a3640', schal: '#8a8a94', hose: '#3a3640', laune: 'traurig' },
  soldat: { oben: '#6e7460', art: 'uniform', haar: '#8a6a3a', frisur: 'kurz', hut: 'barett', hutfarbe: '#6e7460', hose: '#5e6452', knopf: '#b8b090', laune: 'ernst' },
  mutter: { oben: '#34303c', art: 'mantel', haar: '#9a9498', frisur: 'dutt', schal: '#5a4a5a', hose: '#34303c', laune: 'traurig', alt: 1 }
};
const lyrLook = G => G.kap <= 2 ? LOOK.ich2 : G.kap === 3 ? LOOK.ich3 : G.kap === 4 ? LOOK.soldat : Object.assign({}, spielerLook(), { schal: '#e8c060' });
const madameLook = G => G.F.hutDa ? Object.assign({ hut: 'hut', hutfarbe: '#6a3a7a', hutband: '#e8c060' }, LOOK.madame) : LOOK.madame;

const DINGE = {
  fahrkarte: { name: 'Fahrkarte', x: '„Gleis 9a, Abfahrt 24:00 Uhr, einfache Fahrt ins Gedicht.“ Seltsam. Hier gibt es nur Gleis 9 und Gleis 10.', bild: DBILD.fahrkarte },
  sardine: { name: 'Sardine', x: 'Eine Sardine aus dem Automaten. Frisch. Wieso auch immer.', bild: DBILD.sardine },
  zeiger: { name: 'Uhrzeiger', x: 'Der Minutenzeiger einer Bahnhofsuhr. Leicht angewärmt.', bild: DBILD.zeiger },
  fahrtenbuch: { name: 'Fahrtenbuch', x: 'Das Fahrtenbuch vom Nachtzug. Hier entsteht zu jeder Station eine Textbeschreibung.', bild: DBILD.fahrtenbuch, benutze: () => mappeLesen('buch') },
  hut: { name: 'Hut mit Feder', x: 'Ein violetter Hut mit einer sehr langen Feder. Im Futter steht: „Madame E., Abteil 2“.', bild: DBILD.hut },
  kuss: { name: '„geküsst“', w: 'geküsst', x: 'Ein Wort auf einer goldenen Karte: „geküsst“. Es fühlt sich warm an.', bild: DBILD.kuss },
  wogten: { name: '„wogten“', w: 'wogten', x: 'Ein Wort: „wogten“. Wenn man es ans Ohr hält, rauscht es wie ein Kornfeld im Wind.', bild: DBILD.wogten },
  fluegel: { name: '„Flügel“', w: 'Flügel', x: 'Ein Wort: „Flügel“. Es ist so leicht, dass ich es festhalten muss.', bild: DBILD.fluegel },
  sieb: { name: '„Siebes“', w: 'Siebes', x: 'Ein Wort: „Siebes“. Lauter kleine Löcher, dicht an dicht.', bild: DBILD.sieb },
  haut: { name: '„Haut“', w: 'Haut', x: 'Ein Wort: „Haut“. Hauchdünn. Man hört fast hindurch.', bild: DBILD.haut },
  alleine: { name: '„alleine“', w: 'alleine', x: 'Ein Wort: „alleine“. Es ist klein. Es wiegt viel.', bild: DBILD.alleine },
  kitt: { name: '„Kitt“', w: 'Kitt', x: 'Ein Wort: „Kitt“. Damit klebt man fest, was sonst auseinanderfällt.', bild: DBILD.kitt },
  eisen: { name: '„Eisen“', w: 'Eisen', x: 'Ein Wort: „Eisen“. Kalt und schwer.', bild: DBILD.eisen },
  taschentuch: { name: 'Taschentuch', x: 'Ein weißes Taschentuch mit dem Buchstaben E. Frisch gebügelt.', bild: DBILD.taschentuch },
  blatt: { name: 'Blatt Papier', x: 'Das Gedicht „Abschied“, mit Bleistift geschrieben. Die letzte Zeile ist ganz klein.', bild: DBILD.blatt, schau: () => gedichtKarte('abschied') },
  schluessel: { name: 'Kleiner Schlüssel', x: 'Ein winziger Schlüssel. Der passt höchstens zu einem Tagebuch oder einem Kinderkoffer.', bild: DBILD.schluessel },
  kindergedicht: { name: 'Altes Blatt', x: '„Die Laterne“ von Erwin S., 9 Jahre. Mit Buntstift geschrieben. Quer darüber in Rot: „Zu lang. Überflüssig!“', bild: DBILD.kindergedicht, schau: () => gedichtKarte('laterne') }
};
const WORTE = ['kuss', 'wogten', 'fluegel', 'sieb', 'haut', 'alleine', 'kitt', 'eisen'];
const KOMBI = { 'sardine+fahrkarte': () => ich('Eine Fahrkarte, die nach Fisch riecht? Lieber nicht.'), 'hut+fluegel': () => ich('Der Hut hat schon eine Feder. Ganze Flügel wären übertrieben.') };
WORTE.forEach((a, i) => WORTE.slice(i + 1).forEach(b => { KOMBI[a + '+' + b] = () => ich(`„${DINGE[a].w} ${DINGE[b].w}“. Klingt fast wie ein eigenes Gedicht. Aber kein gutes.`); }));

const STATION = { 1: 'bahnsteig', 2: 'mondnacht', 3: 'staedter', 4: 'abschied', 5: 'endstation' };
const STATNAME = { 2: '„Mondnacht“', 3: '„Städter“', 4: '„Abschied“', 5: 'Endstation' };
const faehrt = G => G.kap > 1 && !G.besucht[STATION[G.kap]];
const mondDa = () => F.wKuss && F.wWogten && F.wFluegel, stadtDa = () => F.wSieb && F.wHaut && F.wAlleine, abschiedDa = () => F.wKitt && F.wEisen;
const gedichtKarte = id => karte(`<div class="karte" style="text-align:left">${textHtml(id)}</div>`, 'Zurück');
const zugTuer = { id: 'zug', name: 'Zurück in den Zug', x: 0, y: 54, w: 30, h: 56, steh: [16, 128], weg: ['gang', 88, 134, 1], schau: 'Der Nachtzug wartet mit offener Tür.' };
/* Lücke im Gedicht: nimmt nur das passende Wort */
function lueckeStelle(id, name, x, y, w, h, vers, richtig, flagge, text) {
  const einsetzen = async () => { raus(richtig); F[flagge] = 1; ton('stueck'); await erz(text); };
  return { id, name, x, y, w, h, tiefe: 60, fern: 1, when: G => !G.F[flagge], bild: (p, x, y, t) => luecke(p, x, y, w, h, t), schau: () => ich(`Hier flimmert es grau. Im Gedicht steht an dieser Stelle: „${vers.replace('#', '…')}“`), nimm: 'Eine Lücke kann man nicht mitnehmen. Man kann sie nur füllen.', benutze: 'Hier fehlt ein Wort. Ich muss „Benutze“ antippen, dann das Wort in meiner Tasche und dann die Lücke.',
    mit: { [richtig]: einsetzen, '*': d => DINGE[d].w ? ich(`„${vers.replace('#', DINGE[d].w)}“? Nein. Das ergibt keinen Sinn.`) : ich('Hier fehlt ein Wort, kein Gegenstand.') } };
}

/* ================= ORTE ================= */
const RAEUME = {
  bahnsteig: {
    name: 'Bahnhof Strophenbach', w: 480, start: [96, 138, 1], musik: 'nacht', lauf: { x1: 14, x2: 466, y1: 126, y2: 146 }, bild: BILDER.bahnsteig,
    unten: (p, g, t, F) => { if (F.morgen) return; const a = Math.floor(t / 90) % 40; if (a < 2) p.licht(357, 34, 30, '#fff0c0', .08, 2); if (F.mitternacht) for (let i = 0; i < 4; i++) { const k = (t / 30 + i * 40) % 160; p.ell(300 + i * 46 + Math.sin(t / 700 + i) * 5, 116 - k / 9, 10 + k / 9, 3, `rgba(190,200,230,${(.16 * (1 - k / 160)).toFixed(3)})`); } },
    stellen: [
      { id: 'tuer', name: 'Bahnhofstür', x: 42, y: 70, w: 28, h: 50, steh: [56, 128], schau: 'Abgeschlossen. Auf dem Schild steht: „Geöffnet: tagsüber, manchmal.“', benutze: 'Abgeschlossen.' },
      { id: 'fenster', name: 'Erleuchtetes Fenster', x: 10, y: 64, w: 24, h: 28, steh: [24, 128], schau: 'Drinnen brennt Licht. Der Stuhl ist leer. Aber die Tasse dampft noch.' },
      { id: 'plan', name: 'Fahrplan', x: 133, y: 60, w: 39, h: 38, steh: [152, 128], schau: () => ich('„Letzte Abfahrt: 23:41 Uhr.“ Und darunter, ganz klein: „24:00 Uhr, Gleis 9a, Nachtzug. Verkehrt nur, wenn die Uhr zwölf schlägt.“') },
      { id: 'automat', name: 'Automat', x: 182, y: 74, w: 26, h: 48, tiefe: 123, steh: [196, 132], bild: (p, x, y, t, F) => { p.r(x, y, 26, 48, '#5a1a24'); p.r(x + 1, y, 24, 47, '#8a2a34'); p.r(x + 1, y, 24, 2, '#b84a54'); p.r(x + 3, y + 5, 20, 12, '#0c2018'); const an = Math.floor(t / 420) % 2; if (F.automatLeer) p.textM(x + 13, y + 9, 'LEER', '#3a7a54'); else if (an) p.textM(x + 13, y + 9, 'REIM?', '#7af0a0'); p.r(x + 4, y + 21, 9, 9, '#3a1018'); for (let i = 0; i < 9; i++) p.px(x + 5 + (i % 3) * 3, y + 22 + (i / 3 | 0) * 3, '#e8c060'); p.r(x + 16, y + 21, 5, 9, '#3a1018'); p.r(x + 4, y + 35, 18, 8, '#1a0a0e'); p.r(x + 4, y + 35, 18, 1, '#c89a3c'); if (!F.automatLeer) p.licht(x + 13, y + 11, 16, '#60ff90', .05); }, schau: 'Ein Automat. Auf dem Display blinkt: „REIM?“ Einen Geldschlitz gibt es nicht.', nimm: 'Der ist festgeschraubt.', benutze: () => automatSpiel(), rede: () => automatSpiel(), std: 'benutze' },
      { id: 'uhr', name: 'Bahnhofsuhr', x: 236, y: 27, w: 30, h: 30, steh: [251, 130], schau: () => ich(F.morgen ? 'Kurz nach sechs. Beide Zeiger laufen.' : F.uhrGanz ? 'Punkt zwölf. Und sie bewegt sich nicht weiter.' : 'Der Stundenzeiger steht auf zwölf. Der Minutenzeiger fehlt. So wird es hier nie Mitternacht.'), benutze: () => ich(F.uhrGanz ? 'Lieber nicht mehr anfassen.' : 'Da fehlt der große Zeiger.'), mit: { zeiger: () => uhrReparieren() } },
      { id: 'bank', name: 'Bank', x: 282, y: 104, w: 52, h: 20, tiefe: 124, steh: [330, 134], bild: (p, x, y) => { p.r(x, y + 8, 52, 3, '#7a5a3c'); p.r(x, y + 8, 52, 1, '#a88050'); p.r(x, y - 4, 52, 3, '#7a5a3c'); p.r(x, y + 1, 52, 3, '#7a5a3c'); for (const a of [4, 46]) { p.r(x + a, y - 6, 2, 26, '#3a4058'); p.r(x + a, y + 11, 2, 9, '#2c3048'); } }, schau: () => ich(F.katzeSatt ? 'Eine Wartebank. Jetzt wieder katzenfrei.' : 'Eine Wartebank. Besetzt von einer Katze, die auf etwas Glänzendem liegt.') },
      { id: 'zeiger', name: 'Etwas Glänzendes', x: 298, y: 102, w: 20, h: 9, tiefe: 125, funkelt: 1, when: G => G.F.katzeSatt && !G.F.zeigerDa, steh: [308, 132], bild: (p, x, y) => { p.linie(x + 2, y + 8, x + 17, y + 6, '#c85a44', 2); p.kreis(x + 2, y + 8, 1, '#e8c060'); }, schau: 'Das ist … ein Uhrzeiger!', std: 'nimm', nimm: async () => { F.zeigerDa = 1; rein('zeiger'); await ich('Der Minutenzeiger der Bahnhofsuhr! Kein Wunder, dass es hier nie Mitternacht wird.'); } },
      { id: 'laterne', name: 'Laterne', x: 346, y: 22, w: 22, h: 24, steh: [357, 132], schau: () => ich(F.morgen ? 'Die Laterne ist aus. Trotzdem ist sie noch da.' : 'Eine alte Laterne. Sie brennt die ganze Nacht, ganz ohne Publikum.') },
      { id: 'gleis9', name: 'Schild „Gleis 9“', x: 196, y: 26, w: 36, h: 14, steh: [214, 128], schau: 'Gleis 9. Und dahinten Gleis 10. Dazwischen ist auffällig viel Platz.' },
      { id: 'gleis10', name: 'Schild „Gleis 10“', x: 434, y: 26, w: 36, h: 14, steh: [452, 128], when: G => !G.F.mitternacht || G.F.morgen, schau: 'Gleis 10. Hier fährt seit Jahren nichts mehr.' },
      { id: 'zug', name: 'Nachtzug', x: 402, y: 52, w: 26, h: 56, steh: [416, 127], when: G => G.F.mitternacht && !G.F.morgen, weg: ['gang', 88, 134, 1], zu: G => G.F.darfRein ? null : () => sag('vera', 'Moment! Erst die Fahrkarte, bitte.'), schau: 'Ein nachtblauer Zug mit goldenen Streifen. An der Seite steht: „Lyrik-Express“.' }
    ],
    personen: [
      { id: 'katze', name: 'Katze', x: G => G.F.katzeSatt ? 264 : 308, y: G => G.F.katzeSatt ? 134 : 112, tiefe: 126, box: G => G.F.katzeSatt ? [256, 108, 22, 28] : [292, 95, 32, 18], steh: G => G.F.katzeSatt ? [286, 136] : [334, 134], fest: 1, zeichne: (p, g, t, F, redet) => katze(p, F.katzeSatt ? 264 : 308, F.katzeSatt ? 134 : 112, t, { liegt: !F.katzeSatt, redet }),
        schau: () => ich(F.katzeSatt ? 'Sie putzt sich die Pfoten und tut, als hätte sie damit nichts zu tun.' : 'Eine schwarze Katze. Unter ihr glänzt etwas. Freiwillig steht die nicht auf.'),
        rede: async () => { if (F.katzeSatt) { await ich('Na, hat’s geschm'); return sag('katze', 'MIAU.'); } await ich('Entschuldigung, könntest du vielleicht ein kleines Stück zur Sei'); await sag('katze', 'MIAU!'); await ich('Sie lässt mich nicht einmal ausreden.'); },
        nimm: async () => { if (F.katzeSatt) return ich('Sie bleibt lieber hier.'); await sag('katze', 'MIAU!'); await ich('Autsch. Die hat Krallen. Vielleicht kann man sie mit etwas Leckerem weglocken.'); }, neinDanke: 'Miau?',
        geben: { sardine: async () => { raus('sardine'); F.katzeSatt = 1; ton('ding'); await sag('katze', 'Mrrrrau!'); await erz('Die Katze schnappt sich die Sardine und springt von der Bank. Wo sie gelegen hat, blitzt es rot.'); } } },
      { id: 'vera', name: 'Schaffnerin', x: 384, y: 134, tiefe: 134, dir: 0, o: LOOK.vera, when: G => G.F.mitternacht && !G.F.morgen, schau: 'Eine Schaffnerin in Nachtblau und Gold. An ihrer Mütze steht: „Lyrik-Express“.', rede: () => veraBahnsteig(), neinDanke: 'Danke, aber ich brauche nur Ihre Fahrkarte.', geben: { fahrkarte: () => veraBahnsteig() } },
      { id: 'streich', name: 'Mann in Grau', x: 344, y: 138, tiefe: 138, dir: 1, o: LOOK.streich, when: G => G.F.streichDa && !G.F.streichKennt, zeichne: (p, g, t, F, redet) => streichBild(p, g, 344, 138, 1, t, redet), schau: 'Ein Mann in Grau mit einem riesigen Radiergummi.', rede: () => veraBahnsteig() }
    ]
  },

  gang: {
    name: 'Wagengang', w: 520, start: [88, 134, 1], musik: 'zug', lauf: { x1: 16, x2: 504, y1: 124, y2: 146 }, bild: BILDER.gang,
    unten: (p, g, t, F, G) => { const z = faehrt(G) ? t : 0, k = G.kap; fahrtFenster(p, 175, 43, 42, 28, z, k, 3); fensterRahmen(p, 175, 43, 42, 28); fahrtFenster(p, 345, 43, 42, 28, z, k, 8); fensterRahmen(p, 345, 43, 42, 28); fahrtFenster(p, 74, 49, 20, 26, z, k, 1); fensterRahmen(p, 74, 49, 20, 26); },
    stellen: [
      { id: 'speise', name: 'Zum Speisewagen', x: 6, y: 56, w: 34, h: 64, steh: [22, 128], weg: ['speisewagen', 284, 136, -1], schau: 'Hier geht es zum Speisewagen und weiter vorn zur Lok.' },
      { id: 'ausstieg', name: () => 'Ausstieg: ' + (STATNAME[E.G.kap] || 'Station'), x: 66, y: 30, w: 36, h: 90, steh: [84, 127], weg: G => [STATION[G.kap], 30, 134, 1], schau: () => ich(faehrt(E.G) ? `Durch das Fenster sieht man schon die nächste Station: ${STATNAME[E.G.kap]}.` : `Draußen liegt die Station ${STATNAME[E.G.kap]}.`) },
      { id: 'pack', name: 'Zum Packwagen', x: 480, y: 56, w: 34, h: 64, steh: [496, 128], weg: ['packwagen', 40, 136, 1], zu: G => G.kap === 2 && !G.F.takt2ok ? async () => { await erz('Hinter der Tür rumpelt und kracht es.'); await ich('Die Lok stampft so unregelmäßig, dass im Packwagen die Koffer fliegen. Da gehe ich nicht rein. Erst muss vorne der Takt stimmen.'); } : null, schau: 'Hier geht es zum Packwagen.' },
      { id: 'bild1', name: 'Bild an der Wand', x: 434, y: 29, w: 30, h: 26, fern: 1, schau: 'Ein Sonnenaufgang am Meer. Darunter steht: „Endstation“.' },
      { id: 'netz1', name: 'Gepäcknetz', x: 224, y: 30, w: 30, h: 12, fern: 1, schau: 'Im Gepäcknetz liegen vergessene Dinge: ein Regenschirm, ein Seufzer, ein halbes Komma.' },
      { id: 'tisch1', nurBild: 1, tiefe: 121, x: 180, y: 94, w: 32, h: 26, bild: (p, x, y) => { p.r(x, y, 32, 3, '#a87c4c'); p.r(x, y, 32, 1, '#d8b078'); p.r(x + 14, y + 3, 4, 22, '#6a4630'); p.r(x + 5, y - 5, 5, 5, '#f0e8d8'); p.r(x + 10, y - 4, 1, 3, '#f0e8d8'); } },
      { id: 'tisch2', nurBild: 1, tiefe: 121, x: 350, y: 94, w: 32, h: 26, bild: (p, x, y) => { p.r(x, y, 32, 3, '#a87c4c'); p.r(x, y, 32, 1, '#d8b078'); p.r(x + 14, y + 3, 4, 22, '#6a4630'); p.r(x + 20, y - 6, 4, 6, '#8a5a9a'); p.px(x + 21, y - 8, '#e8c060'); } }
    ],
    personen: [
      { id: 'vera', name: 'Vera Vers', x: 122, y: 134, dir: 0, o: LOOK.vera, when: G => !(G.kap === 5 && G.F.laterneAn), schau: 'Vera Vers, die Schaffnerin. Sie steht so aufrecht wie eine gute erste Zeile.', rede: () => redeVera(), neinDanke: 'Danke, behalten Sie das ruhig.' },
      { id: 'lyrich', name: 'Fahrgast in Abteil 1', x: 196, y: 118, tiefe: 118, dir: 0, fest: 1, box: [184, 70, 24, 26], steh: [214, 128], o: lyrLook, when: G => !(G.kap === 4 && !G.F.blattDa) && !(G.kap === 5 && G.F.laterneAn), schau: () => ich({ 2: 'Jemand in einem blauen Mantel. Schaut den Mond an, als wäre er ein alter Freund.', 3: 'Dieselbe Person wie vorhin. Aber jetzt in Grau, mit Hut. Sie macht sich ganz schmal.', 4: 'Die Uniform sitzt noch. Aber der Blick ist wieder hier.', 5: 'Moment. Die Person sieht aus wie … ich.' }[E.G.kap]), rede: () => redeIch(), neinDanke: 'Das gehört nicht in mein Gedicht.' },
      { id: 'madame', name: 'Dame in Abteil 2', x: 366, y: 118, tiefe: 118, dir: 0, fest: 1, box: [354, 66, 24, 30], steh: [348, 128], o: madameLook, schau: () => ich(F.hutDa ? 'Madame Enjambement. Mit Hut. Und mit Feder.' : 'Eine elegante Dame in Violett. Sie fasst sich immer wieder an den Kopf, als würde dort etwas fehlen.'), rede: () => redeMadame(), neinDanke: 'Wie reizend. Aber das brauche ich<br>nicht.', geben: { hut: () => hutGeben() } },
      { id: 'katze', name: 'Zäsur, die Katze', x: 282, y: 136, box: [274, 110, 24, 28], fest: 1, when: G => !(G.kap === 5 && G.F.laterneAn), zeichne: (p, g, t, F, redet) => katze(p, 282, 136, t, { redet }), schau: 'Die Katze vom Bahnsteig. Sie ist einfach mit eingestiegen.', rede: async () => { await ich('Weißt du vielleicht, wo die fehlenden Wör'); await sag('katze', 'MIAU!'); await ich('Schon gut.'); }, nimm: 'Lieber nicht. Ich brauche meine Finger noch.', neinDanke: 'MIAU!' },
      { id: 'streich', name: 'Revisor Streich', x: 432, y: 135, dir: -1, when: G => G.kap < 5, steh: [408, 136], box: [418, 84, 28, 52], zeichne: (p, g, t, F, redet) => streichBild(p, g, 432, 135, E.G.x < 432 ? -1 : 1, t, redet), schau: 'Erwin Streich, Revisor. Er zählt leise die Buchstaben auf dem Notausgangsschild.', rede: () => redeStreich(), nimm: 'Den Radiergummi? Den hält er fest wie andere ihren Teddy.', neinDanke: 'Überflüssig.' }
    ]
  },

  speisewagen: {
    name: 'Speisewagen', start: [284, 136, -1], musik: 'zug', lauf: { x1: 16, x2: 304, y1: 125, y2: 146 }, bild: BILDER.speisewagen,
    unten: (p, g, t, F, G) => { const z = faehrt(G) ? t : 0; fahrtFenster(p, 49, 25, 38, 28, z, G.kap, 5); fensterRahmen(p, 49, 25, 38, 28); fahrtFenster(p, 111, 25, 38, 28, z, G.kap, 9); fensterRahmen(p, 111, 25, 38, 28); if (G.kap === 4 && !G.F.kittDa) { p.linie(118, 28, 132, 44, '#e8f0ff'); p.linie(132, 44, 126, 52, '#e8f0ff'); p.linie(132, 44, 146, 40, '#e8f0ff'); } },
    stellen: [
      { id: 'lok', name: 'Zur Lok', x: 4, y: 58, w: 30, h: 62, steh: [18, 128], weg: ['lok', 288, 136, -1], schau: 'Hier geht es zur Lokomotive.' },
      { id: 'abteile', name: 'Zu den Abteilen', x: 288, y: 58, w: 30, h: 62, steh: [302, 128], weg: ['gang', 34, 134, 1], schau: 'Zurück in den Wagengang.' },
      { id: 'karte', name: 'Speisekarte', x: 168, y: 18, w: 58, h: 46, steh: [196, 128], schau: () => ich(fertig('reimarten') ? 'Paarreim a a b b, Kreuzreim a b a b, umarmender Reim a b b a. Guten Appetit.' : 'Die Schrift ist wegradiert. Man sieht nur noch graue Schlieren.') },
      { id: 'kueche', name: 'Küche', x: 232, y: 20, w: 52, h: 40, fern: 1, schau: () => ich(E.G.kap === 3 && !F.siebDa ? 'Töpfe, Gläser, eine Pfanne. Und ein Teesieb, das seltsam golden schimmert.' : 'Töpfe, Gläser, eine Pfanne. Alles in Zweierreihen.') },
      { id: 'sieb', nurBild: 1, tiefe: 90, x: 258, y: 26, w: 10, h: 16, when: G => G.kap === 3 && !G.F.siebDa, funkelt: 1, bild: (p, x, y) => { p.r(x + 4, y - 2, 1, 6, '#1a1a20'); p.ell(x + 4, y + 8, 5, 5, '#e0b048'); p.ell(x + 4, y + 8, 4, 4, '#fff4cc'); for (const [a, b] of [[2, 6], [4, 6], [6, 6], [2, 8], [4, 8], [6, 8], [3, 10], [5, 10]]) p.px(x + a, y + b, '#6a5020'); } },
      ...[52, 114].map((x, i) => ({ id: 'tisch' + i, name: 'Gedeckter Tisch', x, y: 88, w: 34, h: 32, tiefe: 122, steh: [x + 17, 134], bild: (p, x, y) => { p.r(x + 14, y + 12, 5, 20, '#4a3020'); p.r(x, y + 9, 34, 7, '#f4f0e4'); p.r(x, y + 9, 34, 1, '#ffffff'); for (let k = 0; k < 34; k += 4) p.r(x + k, y + 16, 2, 2, '#f4f0e4'); p.r(x + 15, y + 4, 3, 5, '#c89a3c'); p.poly([[x + 11, y + 4], [x + 13, y - 2], [x + 20, y - 2], [x + 22, y + 4]], '#f6d890'); p.licht(x + 16, y + 1, 12, '#ffe0a0', .06, 3); p.r(x + 3, y + 7, 6, 2, '#d8dce8'); p.r(x + 25, y + 5, 3, 4, '#a8c8e0'); }, schau: ['Auf dem Tisch steht ein Kärtchen: „Reserviert für Herrn Goethe“. Er kommt wohl nicht mehr.', 'Zwei Gedecke. Auf den Servietten stehen Reimwörter: Tisch, Fisch, frisch.'][i] })),
      { id: 'theke', nurBild: 1, tiefe: 121, x: 230, y: 92, w: 56, h: 30, bild: (p, x, y) => { p.r(x, y, 56, 30, '#6a4630'); p.bretter(x, y + 4, 56, 26, '#7a5238', 8); p.r(x - 2, y - 2, 60, 4, '#c89a62'); p.r(x - 2, y - 2, 60, 1, '#e8c890'); p.r(x + 6, y - 9, 8, 7, '#d8dce8'); p.r(x + 40, y - 6, 10, 4, '#b8bcc8'); p.ell(x + 45, y - 6, 5, 3, '#d8dce8'); } }
    ],
    personen: [{ id: 'reimar', name: 'Reimar', x: 258, y: 120, tiefe: 112, dir: 0, fest: 1, o: LOOK.reimar, box: [246, 70, 24, 24], steh: [240, 132], schau: 'Reimar, der Kellner. Er deckt sogar das Besteck paarweise.', rede: () => redeReimar(), neinDanke: 'Ich danke sehr, doch hab ich schon.<br>Gib es der richtigen Person!' }]
  },

  lok: {
    name: 'Lokomotive', start: [284, 136, -1], musik: 'zug', lauf: { x1: 18, x2: 304, y1: 125, y2: 146 }, bild: BILDER.lok,
    unten: (p, g, t, F, G) => { for (let i = 0; i < 9; i++) { const h = 10 + (Math.sin(t / 120 + i * 1.7) + Math.sin(t / 77 + i)) * 6; p.poly([[137 + i * 5, 97], [140 + i * 5, 97 - h], [143 + i * 5, 97]], ['#ffb030', '#ff7020', '#ffe080'][(i + Math.floor(t / 160)) % 3]); } p.licht(160, 84, 30 + Math.sin(t / 150) * 3, '#ff9040', .07, 3); const z = faehrt(G) ? t : 0; fahrtFenster(p, 18, 28, 30, 30, z, G.kap, 2); fahrtFenster(p, 262, 28, 30, 30, z, G.kap, 6); },
    stellen: [
      { id: 'speise', name: 'Zum Speisewagen', x: 290, y: 60, w: 28, h: 60, steh: [302, 128], weg: ['speisewagen', 34, 136, 1], schau: 'Zurück zum Speisewagen.' },
      { id: 'hebel', name: 'Takthebel', x: 52, y: 54, w: 46, h: 38, tiefe: 118, steh: [78, 130], funkelt: 0, bild: (p, x, y, t, F) => { p.r(x + 39, y + 7, 3, 26, '#0c0a12'); const hy = y + (F.hebelT ? 9 : F.takt2ok ? 26 : 18); p.linie(x + 40, y + 20, x + 40, hy + 2, '#c0c4d0', 2); p.kreis(x + 40, hy + 2, 3, '#d8443a'); p.px(x + 39, hy + 1, '#ffb0a0'); }, schau: () => ich(`Ein großer Hebel mit zwei Stellungen: JAMBUS und TROCHÄUS. Er steht auf ${F.hebelT ? 'TROCHÄUS' : F.takt2ok ? 'JAMBUS' : 'halb und halb'}.`), benutze: () => hebel(), nimm: () => hebel() },
      { id: 'kessel', name: 'Feuer', x: 134, y: 62, w: 52, h: 38, steh: [160, 130], schau: 'Das Feuer flackert im Rhythmus. Oder es versucht es zumindest.', benutze: 'Das ist die Arbeit von Jambus und Trochäus.' },
      { id: 'manometer', name: 'Druckanzeigen', x: 118, y: 16, w: 84, h: 28, fern: 1, schau: 'Drei Zeiger: „Dampf“, „Tempo“ und „Gefühl“. Der dritte zittert.' },
      { id: 'kohle', name: 'Kohle', x: 252, y: 98, w: 46, h: 24, schau: 'Ein Haufen Kohle. Obenauf liegt ein Zettel: „Prosa, brennt schlecht.“', nimm: 'Das macht nur schwarze Hände.' },
      { id: 'trommel', name: 'Trommel', x: 196, y: 104, w: 22, h: 20, tiefe: 124, steh: [206, 132], bild: (p, x, y, t, F) => { p.r(x, y + 4, 22, 15, '#a83a2e'); p.r(x, y + 4, 22, 1, '#d86a5a'); for (let i = 0; i < 4; i++) p.linie(x + 1 + i * 6, y + 5, x + 4 + i * 6, y + 18, '#e8c060'); p.ell(x + 11, y + 4, 11, 3, F.hautDa && E.G.kap === 3 ? '#1a1216' : '#f0dcc0'); p.r(x, y + 18, 22, 2, '#7a5a2a'); }, schau: () => ich(F.hautDa && E.G.kap === 3 ? 'Kein Fell mehr drauf. Trochäus hat ganze Arbeit geleistet.' : 'Die Trommel von Trochäus. Mit ihr gibt er den Takt an. Lautstark.'), benutze: 'Das lässt Trochäus nicht zu. Er schaut schon ganz nervös.' }
    ],
    personen: [
      { id: 'jambus', name: 'Heizer Jambus', x: 32, y: 135, dir: 0, o: LOOK.jambus, schau: 'Jambus, der dünne Heizer. Er macht bei jedem Schritt einen kleinen und dann einen großen.', rede: () => redeLok('jambus'), neinDanke: 'Ich brauche nichts. Doch danke, dass du fragst.' },
      { id: 'trochaeus', name: 'Heizer Trochäus', x: 236, y: 135, dir: 0, o: LOOK.trochaeus, schau: 'Trochäus, der breite Heizer. Er stampft bei jedem ersten Schritt auf.', rede: () => redeLok('trochaeus'), neinDanke: 'Danke, danke! Weitermachen!' }
    ]
  },

  packwagen: {
    name: 'Packwagen', start: [40, 136, 1], musik: 'zug', lauf: { x1: 16, x2: 304, y1: 125, y2: 146 }, bild: BILDER.packwagen,
    stellen: [
      { id: 'gang', name: 'Zurück in den Wagengang', x: 4, y: 56, w: 32, h: 64, steh: [20, 128], weg: ['gang', 484, 134, -1], schau: 'Zurück zu den Abteilen.' },
      { id: 'schachtel', name: 'Hutschachtel', x: 62, y: 64, w: 32, h: 18, tiefe: 100, steh: [78, 130], funkelt: 1, bild: (p, x, y, t, F) => { p.r(x, y + 4, 32, 14, '#c86a8a'); p.r(x, y + 4, 32, 1, '#f0a0b8'); for (let i = 3; i < 32; i += 6) p.r(x + i, y + 5, 2, 13, '#e0889f'); if (F.hutGefunden) p.r(x + 2, y + 2, 28, 3, '#3a1a28'); else { p.r(x - 1, y, 34, 5, '#a84a6a'); p.r(x - 1, y, 34, 1, '#d87a98'); p.r(x + 14, y - 3, 5, 4, '#e8c060'); } }, schau: () => ich(F.hutGefunden ? 'Die Hutschachtel ist leer.' : 'Eine runde Hutschachtel. Auf dem Etikett: „Madame E., Abteil 2“.'), std: 'benutze', benutze: () => schachtel(), nimm: () => schachtel() },
      { id: 'zahlen', name: 'Koffer mit Zahlenschloss', x: 208, y: 62, w: 40, h: 20, tiefe: 100, steh: [226, 130], bild: (p, x, y, t, F) => { koffer(p, x, y, 40, 20, '#8a5a2a'); p.r(x + 10, y + 7, 20, 7, '#e0b048'); for (let i = 0; i < 4; i++) { p.r(x + 11 + i * 5, y + 8, 3, 5, '#fff8e0'); p.text(x + 11 + i * 5, y + 8, F.wogtenDa ? '1212'[i] : '0', '#2a1a10'); } if (F.wogtenDa) p.r(x + 1, y - 2, 38, 3, '#2a1a10'); }, schau: () => ich(F.wogtenDa ? 'Der Koffer steht offen. Es riecht nach Korn und Sommer.' : 'Ein Koffer mit vierstelligem Zahlenschloss. Auf dem Anhänger steht: „Für Reimkenner: a = 1, b = 2. Zielbahnhof: Mondnacht.“'), std: 'schau', benutze: () => zahlenschloss(), nimm: () => zahlenschloss() },
      { id: 'kinderkoffer', name: 'Kleiner Kinderkoffer', x: 164, y: 102, w: 30, h: 18, tiefe: 118, steh: [180, 132], bild: (p, x, y, t, F) => { koffer(p, x, y, 30, 18, '#3a7a8a'); p.textM(x + 15, y + 6, 'E.S.', '#ffe9a8'); p.kreis(x + 6, y + 13, 1, '#e87a6a'); p.kreis(x + 24, y + 13, 1, '#e8c060'); if (F.kindDa) p.r(x + 1, y - 2, 28, 3, '#143038'); }, schau: () => ich(F.kindDa ? 'Der Kinderkoffer. Er ist leer, bis auf ein paar Buntstifte.' : 'Ein kleiner Kinderkoffer. Mit Buntstift steht darauf: „E. S.“ Er ist abgeschlossen.'), benutze: () => ich(F.kindDa ? 'Da sind nur noch Buntstifte drin.' : 'Abgeschlossen. Dafür bräuchte man einen sehr kleinen Schlüssel.'), nimm: 'Der gehört jemandem. Ich lasse ihn stehen.', mit: { schluessel: () => kinderkoffer() } },
      { id: 'adjektive', name: 'Kiste „Adjektive“', x: 56, y: 96, w: 44, h: 24, steh: [78, 134], schau: 'Eine Kiste gebrauchter Adjektive. „Schön“ und „toll“ sind völlig abgenutzt.', nimm: 'In einer Textbeschreibung kommt man auch ohne „mega“ aus.' },
      { id: 'punkte', name: 'Kiste „Punkte“', x: 220, y: 98, w: 40, h: 22, steh: [240, 134], schau: 'Eine Kiste voller Punkte. Ende.', nimm: 'Punkt.' },
      { id: 'kommas', name: 'Koffer „Kommas“', x: 164, y: 66, w: 38, h: 16, steh: [180, 130], schau: 'Ein Koffer, der, weil er voller Kommas ist, nie zu Ende, also wirklich nie, kommt.' },
      { id: 'prosa', name: 'Koffer „Prosa“', x: 112, y: 28, w: 34, h: 18, steh: [128, 130], schau: 'Ein Koffer voller Prosa. Keine Verse, keine Reime. Dafür sehr schwer.' },
      { id: 'verbenk', name: 'Koffer „Verben“', x: 164, y: 32, w: 30, h: 14, steh: [180, 130], schau: 'Der Koffer wackelt, zappelt und rutscht. Verben eben.' }
    ]
  },

  mondnacht: {
    name: 'Station „Mondnacht“', w: 420, start: [30, 134, 1], musik: 'mond', lauf: { x1: 14, x2: 406, y1: 124, y2: 146 }, bild: BILDER.mondnacht,
    betreten: async erst => { if (erst) { await erz('Der Zug hält auf freiem Feld. Mond, Himmel, Wälder: alles da. Und alles grau.'); await ich('Als hätte jemand die Farbe abgedreht. Und an drei Stellen flimmert es.'); } },
    unten: (p, g, t, F) => { if (F.wWogten) for (let i = 0; i < 74; i++) { const x = 132 + i * 3.9, b = Math.sin(t / 620 + i * .35) * 2.4, y = 119 + (i % 3) * 2; p.linie(x, y, x + b, y - 13, i % 2 ? '#c8a850' : '#a88a3c'); p.r(x + b - 1, y - 16, 2, 4, '#e8cc78'); } if (F.wKuss) for (let i = 0; i < 8; i++) { const k = (t / 22 + i * 60) % 480; p.px(420 - k + Math.sin(t / 400 + i) * 6, 80 + (i * 9) % 34 + k / 16, '#ffe8f0'); } },
    vorn: (p, g, t, F) => { if (F.wFluegel) { const k = (t / 60) % 520 - 50, y = 58 + Math.sin(t / 900) * 9, f = Math.sin(t / 260) * 5; g.save(); g.globalAlpha = .85; p.poly([[k, y], [k - 20, y - 12 - f * 1.6], [k - 12, y - 3 - f], [k + 5, y - 1]], '#b8ccff'); p.ell(k, y, 8, 2, '#e8f0ff'); p.kreis(k + 9, y - 2, 2, '#fff4dc'); p.poly([[k + 1, y - 1], [k + 14, y - 15 - f * 1.6], [k + 12, y - 5 - f], [k + 7, y]], '#ffffff'); g.restore(); } },
    stellen: [
      zugTuer,
      { id: 'tafel', name: 'Gedichttafel', x: 86, y: 66, w: 50, h: 34, steh: [110, 130], schau: () => gedichtKarte('mondnacht'), benutze: () => gedichtKarte('mondnacht'), nimm: 'Die Tafel gehört zur Station.' },
      lueckeStelle('l1', 'Lücke am Horizont', 184, 74, 56, 16, 'Es war, als hätt der Himmel / Die Erde still #', 'kuss', 'wKuss', 'Das Wort leuchtet auf. Wo Himmel und Erde sich berühren, liegt plötzlich ein warmer Schimmer.'),
      lueckeStelle('l2', 'Lücke im Kornfeld', 268, 100, 56, 16, 'Die Ähren # sacht', 'wogten', 'wWogten', 'Ein leiser Wind kommt auf. Das ganze Feld bewegt sich in Wellen.'),
      lueckeStelle('l3', 'Lücke am Himmel', 132, 22, 48, 22, 'Und meine Seele spannte / Weit ihre # aus', 'fluegel', 'wFluegel', 'Etwas Helles löst sich vom Boden, breitet die Flügel aus und schwebt über die Felder davon.'),
      { id: 'mond', name: 'Mond', x: 196, y: 12, w: 36, h: 36, fern: 1, schau: () => ich(mondDa() ? 'Der Mond scheint, als hätte er nie etwas anderes vorgehabt.' : 'Der Mond ist grau wie ein alter Knopf.') },
      { id: 'haus', name: 'Haus in der Ferne', x: 326, y: 60, w: 34, h: 32, fern: 1, schau: 'Ganz weit hinten steht ein Haus. In den Fenstern brennt Licht. „Als flöge sie nach Haus …“' },
      { id: 'wald', name: 'Wald', x: 36, y: 66, w: 44, h: 28, fern: 1, schau: () => ich(mondDa() ? '„Es rauschten leis die Wälder.“ Stimmt. Wenn man still ist, hört man es.' : 'Die Bäume stehen still. Kein Rauschen, nichts.') }
    ],
    personen: [{ id: 'lyrich', name: 'Das lyrische Ich', x: 352, y: 136, dir: 0, o: LOOK.ich2, when: G => G.kap === 2 && G.F.wKuss && G.F.wWogten && G.F.wFluegel, steh: [326, 137], schau: 'Das lyrische Ich steht im Mondlicht und atmet tief ein.', rede: () => mondReden(), neinDanke: 'Nein danke. Ich habe alles, was ich brauche.' }]
  },

  staedter: {
    name: 'Station „Städter“', w: 420, start: [30, 134, 1], musik: 'stadt', lauf: { x1: 14, x2: 406, y1: 125, y2: 146 }, bild: BILDER.staedter,
    betreten: async erst => { if (erst) { await erz('Quietschen, Klingeln, Stimmen. Die Häuser stehen so eng, dass sie sich fast berühren.'); await ich('Hier bekommt man ja kaum Luft. Und wieder flimmern drei Lücken.'); } },
    unten: (p, g, t, F) => { for (let i = 0; i < 5; i++) { const a = Math.floor(t / 700 + i * 3) % 9; if (a < 2) p.r([52, 100, 140, 312, 350][i], [30, 14, 34, 20, 40][i], 3, 5, '#ffe890'); } },
    stellen: [
      zugTuer,
      { id: 'tafel', name: 'Gedichttafel', x: 54, y: 64, w: 46, h: 32, steh: [78, 130], schau: () => gedichtKarte('staedter'), benutze: () => gedichtKarte('staedter'), nimm: 'Die Tafel gehört zur Station.' },
      lueckeStelle('l1', 'Lücke in der Fensterwand', 112, 18, 44, 20, 'Dicht wie die Löcher eines # stehn / Fenster beieinander', 'sieb', 'wSieb', 'Die Fenster rücken zusammen. Hundert winzige Löcher, und hinter jedem ein Mensch.'),
      lueckeStelle('l2', 'Lücke in der Wand', 296, 52, 44, 20, 'Unsre Wände sind so dünn wie #', 'haut', 'wHaut', 'Die Wand wird dünn. Plötzlich hört man alles: Husten, Flüstern, Weinen.'),
      lueckeStelle('l3', 'Lücke im Hauseingang', 366, 84, 32, 22, 'Steht ein jeder fern und fühlt: #', 'alleine', 'wAlleine', 'Im dunklen Eingang steht jemand. Ganz still, mitten in der Menge.'),
      { id: 'tram', name: 'Straßenbahn', x: 164, y: 70, w: 100, h: 54, tiefe: 125, steh: [214, 134], bild: (p, x, y, t) => { const r = Math.sin(t / 90) * .5; p.r(x, y + 4 + r, 100, 42, '#c89a34'); p.r(x, y + 26 + r, 100, 3, '#8a5a20'); p.r(x - 1, y + r, 102, 5, '#7a5a2a'); p.r(x, y + 42 + r, 100, 4, '#5a3a1a'); p.r(x + 47, y + 5 + r, 6, 38, '#a87c28'); for (const a of [4, 26, 56, 78]) { p.r(x + a, y + 8 + r, 18, 16, '#2a2430'); p.r(x + a + 1, y + 9 + r, 16, 14, '#e8d8a0'); for (const [b, f, h] of [[2, '#5a4a50', 0], [8, '#4a4450', 1], [13, '#6a5a58', 0]]) { const hx = x + a + 1 + b, hy = y + 14 + h + r; p.r(hx - 1, hy, 4, 4, ['#d8b090', '#c8a080', '#e0c0a0'][(a + b) % 3]); p.r(hx - 1, hy - 2, 4, 2, f); p.r(hx - 2, hy + 4, 6, 5, f); } } for (const a of [16, 34, 66, 84]) { p.kreis(x + a, y + 48, 5, '#1a1620'); p.kreis(x + a, y + 48, 2, '#8a8490'); } p.linie(x + 50, y, x + 44, y - 14, '#2a2430'); p.r(x - 40, y - 15, 180, 1, '#2a2430'); p.schild(x + 50, y + 32 + r, 'LINIE 14', '#f0e8d0', '#5a2a1a'); }, schau: 'Eine Straßenbahn, voll bis zum letzten Platz. Alle sitzen Knie an Knie und schauen aneinander vorbei.', rede: 'Niemand schaut auf. Dabei sitzen sie so nah, dass sie sich fast berühren.', benutze: 'Da passt keiner mehr hinein.' },
      { id: 'eingang', name: 'Dunkler Hauseingang', x: 366, y: 62, w: 32, h: 20, fern: 1, schau: 'Dunkel wie eine Höhle. „In dick verschlossner Höhle“, steht im Gedicht.' },
      { id: 'haeuser', name: 'Häuser', x: 262, y: 14, w: 28, h: 40, fern: 1, schau: 'Die Häuser lehnen sich aneinander wie müde Leute. „Drängend fassen / Häuser sich so dicht an …“' }
    ],
    personen: [{ id: 'lyrich', name: 'Das lyrische Ich', x: 382, y: 126, tiefe: 124, dir: 0, fest: 1, o: LOOK.ich3, when: G => G.kap === 3 && G.F.wSieb && G.F.wHaut && G.F.wAlleine, steh: [352, 134], schau: 'Das lyrische Ich steht im Eingang. Zwei Meter weiter lachen Leute. Es hört sie. Sie sehen es nicht.', rede: () => stadtReden(), neinDanke: 'Danke. Aber das hilft hier nicht.' }]
  },

  abschied: {
    name: 'Station „Abschied“', w: 420, start: [30, 134, 1], musik: 'abschied', lauf: { x1: 14, x2: 406, y1: 125, y2: 146 }, bild: BILDER.abschied,
    betreten: async erst => { if (erst) { await erz('Ein Bahnsteig im August 1914. Offene Waggons, Abendrot. In den Türen stehen junge Männer. Alle sprechen leise.'); await ich('Hier ist keinem nach Witzen.'); } },
    stellen: [
      zugTuer,
      { id: 'waggon', name: 'Waggon', x: 146, y: 58, w: 52, h: 48, steh: [172, 127], schau: () => ich(F.blattDa ? 'Der Waggon ist voll. Man sieht nur noch Umrisse.' : 'Soldaten steigen ein. Manche winken. Einer summt.'), benutze: 'Nein. In diesen Zug steige ich nicht.' },
      { id: 'waggon2', name: 'Zweiter Waggon', x: 226, y: 58, w: 52, h: 34, steh: [246, 127], schau: 'Einer hat ein Foto an die Holzwand gesteckt. Mehr will ich gar nicht wissen.' },
      { id: 'sonne', name: 'Sonne', x: 312, y: 64, w: 36, h: 28, fern: 1, schau: '„Die Sonne fällt zum Horizont hinab.“ Sie geht nicht unter. Sie fällt.' },
      { id: 'schild', name: 'Schild', x: 196, y: 36, w: 60, h: 14, fern: 1, schau: '„August 1914“. In diesem Monat begann der Erste Weltkrieg. Viele glaubten, sie seien Weihnachten wieder zu Hause.' },
      { id: 'bank', name: 'Bank', x: 286, y: 100, w: 44, h: 22, steh: [306, 132], schau: 'Eine Bank. Darauf liegt eine vergessene Mütze.' }
    ],
    personen: [
      { id: 'soldat', name: 'Junger Soldat', x: 262, y: 136, dir: 0, o: LOOK.soldat, when: G => !G.F.blattDa, steh: [236, 137], schau: 'Ein junger Soldat. Er schreibt etwas auf ein Blatt Papier und streicht es wieder durch. Nein: Es verschwindet von selbst.', rede: () => redeSoldat(), neinDanke: 'Danke. Aber das brauche ich dort nicht.', geben: { kitt: () => kittGeben(), eisen: () => eisenGeben(), '*': d => sag('soldat', DINGE[d].w ? `„${DINGE[d].w}“? Nein. Das Wort gehört in ein anderes Gedicht.` : 'Danke. Aber das brauche ich dort nicht.') } },
      { id: 'mutter', name: 'Frau mit Tuch', x: 356, y: 136, dir: -1, o: LOOK.mutter, steh: [332, 137], schau: () => ich(F.tuchGegeben ? 'Sie hält das Taschentuch fest und schaut den Schienen nach.' : 'Eine ältere Frau. Sie weint, ohne ein Geräusch zu machen.'), rede: () => redeMutter(), neinDanke: 'Sie schüttelt den Kopf.', geben: { taschentuch: () => tuchGeben() } }
    ]
  },

  endstation: {
    name: 'Endstation', w: 320, start: [44, 136, 1], musik: G => G.F.laterneAn ? 'mond' : 'nacht', lauf: { x1: 14, x2: 306, y1: 126, y2: 146 }, bild: BILDER.endstation,
    betreten: async erst => { if (erst) { await erz('Der Zug kreischt und steht. Vor ihm ein Prellbock. Dahinter hören die Schienen einfach auf.'); await sag('streich', 'Endstation! Alle Wörter aussteigen!'); } },
    unten: (p, g, t, F) => { if (F.laterneAn) for (let i = 0; i < 26; i++) { const k = (t / 26 + i * 37) % 420, a = 'ABDEGHIKLMNORSTUW'[i % 17]; if (k < 260) p.text(40 + i * 9 + Math.sin(t / 500 + i) * 6, 118 - k * .45, a, i % 3 ? '#fff6d8' : '#ffd870'); } },
    stellen: [
      { id: 'zug', name: 'Zurück in den Zug', x: 2, y: 56, w: 28, h: 54, steh: [16, 130], weg: ['gang', 88, 134, 1], zu: G => G.F.laterneAn ? 'Jetzt nicht. Ich will sehen, was passiert.' : null, schau: 'Der Nachtzug steht vor dem Prellbock. Weiter geht es hier nicht.' },
      { id: 'haufen', name: 'Haufen Buchstaben', x: 36, y: 92, w: 58, h: 26, steh: [66, 132], when: G => !G.F.laterneAn, schau: 'Tausende gestrichene Buchstaben. Dazwischen glitzern ganze Wörter: „vielleicht“, „leise“, „trotzdem“.', nimm: 'Das sind zu viele. Die müssen alle zurück. Aber wie?' },
      { id: 'prellbock', name: 'Prellbock', x: 156, y: 88, w: 34, h: 32, steh: [172, 132], schau: 'Ein Prellbock, frisch gestrichen. Von Streich.', benutze: 'Der bewegt sich keinen Zentimeter.' },
      { id: 'amt', name: 'Amt für Wortersparnis', x: 196, y: 34, w: 78, h: 30, fern: 1, schau: '„Amt für Wortersparnis“. Das ließe sich auch kürzer sagen.' },
      { id: 'schluessel', name: 'Etwas Kleines auf dem Boden', x: 196, y: 134, w: 12, h: 7, tiefe: 141, funkelt: 1, when: G => G.F.streichBesiegt && !G.F.schluesselDa, steh: [190, 142], bild: (p, x, y) => { p.ring(x + 2, y + 3, 2, '#e8c060'); p.r(x + 4, y + 3, 7, 1, '#e8c060'); p.r(x + 9, y + 4, 1, 2, '#e8c060'); }, schau: 'Ein winziger Schlüssel. Der ist dem Revisor aus der Tasche gefallen.', std: 'nimm', nimm: async () => { F.schluesselDa = 1; rein('schluessel'); await ich('Ein winziger Schlüssel. So einen gibt es an Tagebüchern. Oder an Kinderkoffern.'); } },
      { id: 'laterne', name: 'Laterne', x: 284, y: 34, w: 22, h: 26, steh: [290, 130], schau: () => ich(F.laterneAn ? 'Die Laterne brennt wieder.' : 'Eine alte Laterne. Sie ist aus. Auf dem Sockel klebt ein Zettel: „Überflüssig“.'), benutze: 'Kein Schalter. Kein Streichholz. Die braucht etwas anderes.' }
    ],
    personen: [
      { id: 'streich', name: 'Revisor Streich', x: 232, y: 137, dir: -1, box: [218, 86, 28, 52], steh: [204, 138], zeichne: (p, g, t, F, redet) => streichBild(p, g, 232, 137, -1, t, redet, F.laterneAn), schau: () => ich(F.laterneAn ? 'Erwin Streich. Er sieht jünger aus als vorhin.' : 'Er hat den Radiergummi gezückt. Seine Hand zittert ein wenig.'), rede: () => redeEnde(), neinDanke: 'Überflüssig.', geben: { kindergedicht: () => laterneGeben(), schluessel: () => sag('streich', 'Das alte Ding? Ich weiß nicht mehr, wozu der gehört. Sicher überflüssig. Behalten Sie ihn.') } },
      { id: 'vera', name: 'Vera Vers', x: 116, y: 134, dir: 1, o: LOOK.vera, when: G => G.F.laterneAn, schau: 'Vera Vers. Ihre Knöpfe glänzen in der Morgensonne.', rede: () => redeEnde() },
      { id: 'lyrich', name: 'Das lyrische Ich', x: 146, y: 138, dir: 1, o: lyrLook, when: G => G.F.laterneAn, schau: 'Das lyrische Ich. Heute sieht es aus wie ich. Nur mit goldenem Schal.', rede: () => redeEnde() }
    ]
  }
};
function streichBild(p, g, x, y, dir, t, redet, ohneGummi) { figur(g, x, y, ohneGummi ? Object.assign({}, LOOK.streich, { laune: 'froh' }) : LOOK.streich, { dir, rede: redet, blink: blinzelt('streich') }); if (!ohneGummi) radiergummi(p, x, y + (redet ? -1 : 0), dir); }

/* ================= BAHNSTEIG ================= */
async function automatSpiel() {
  if (F.automatLeer) return sag('automat', 'KEIN REIM MEHR DA, KEIN FISCH, KEIN SCHEIN.<br>DER ZUG FÄHRT GLEICH. NUN STEIG SCHON EIN.');
  if (!fertig('automat')) { await sag('automat', ['GUTEN ABEND, LIEBER GAST!<br>WOHIN DENN IN SO GROSSER HAST?', 'GELD NEHM ICH NICHT. ICH NEHM NUR REIM.<br>WER RICHTIG REIMT, KOMMT WIEDER HEIM.']); await ich('Ein Automat, der reimt. Natürlich. Warum auch nicht.'); await frage('automat'); }
  F.automatLeer = 1; rein('fahrkarte', true); rein('sardine', true); ton('ding'); blitz('+ Fahrkarte, + Sardine');
  await erz('Es rumpelt. Im Ausgabefach liegen eine Fahrkarte und, warum auch immer, eine Sardine.'); await sag('automat', 'ZUR FAHRT GEHÖRT EIN KLEINER FISCH.<br>GUTE REISE. BLEIBEN SIE FRISCH.'); await ich('„Gleis 9a, Abfahrt 24:00 Uhr.“ Gleis 9a? Es gibt hier nur Gleis 9 und Gleis 10.');
}
async function uhrReparieren() { raus('zeiger'); F.uhrGanz = 1; ton('tuer'); await erz('Klick. Der Zeiger rastet ein und springt auf die Zwölf.'); await mitternacht(); }
async function mitternacht() { if (F.mitternacht) return; ton('kapitel'); await erz('Die Uhr schlägt. Eins, zwei, drei … zwölf. Und dann noch einmal, ganz leise.'); F.mitternacht = 1; ton('tuer'); await erz('Zwischen Gleis 9 und Gleis 10 flackert ein goldenes Schild auf. Aus dem Nebel rollt ein Zug, der in keinem Fahrplan steht.'); await ich('Gleis 9a. Das gibt’s doch nicht.'); }
async function veraBahnsteig() {
  if (F.darfRein) return sag('vera', 'Einsteigen, bitte! Türen schließen im Kreuzreim.');
  if (!F.veraKennt) { await sag('vera', ['Einsteigen, bitte! Nachtzug ins Gedicht. Heute mit Halt in „Mondnacht“, „Städter“ und „Abschied“!', 'Vera Vers, Schaffnerin. Dieser Zug hält nur in Gedichten.']); await ich('Ich wollte eigentlich nur nach Hause. Und mein Deutschheft wiederhaben.'); await sag('vera', 'Nach Hause fahren wir auch. Mit einem kleinen Umweg. Ihre Fahrkarte, bitte.'); F.veraKennt = 1; }
  if (!F.karteGezeigt) { if (!hat('fahrkarte')) return sag('vera', 'Ohne Fahrkarte darf ich Sie leider nicht mitnehmen. Der Automat hilft Ihnen weiter.'); raus('fahrkarte'); F.karteGezeigt = 1; ton('klick'); await sag('vera', 'Knips. Danke sehr. Und nun die kleine Fahrgastprüfung.'); }
  if (!fertig('begriffe')) { await frage('begriffe'); await sag('vera', 'Bestens. Sie sind reisetauglich.'); }
  if (!F.streichKennt) {
    F.streichDa = 1; ton('daneben'); await sag('streich', ['Halt! Streich, Erwin. Revisor vom Amt für Wortersparnis.', 'Dieser Zug ist zu lang. Seine Gedichte sind zu lang. Zwölf Verse für eine einzige Nacht! „Es ist dunkel“ hätte gereicht.']);
    await ich('Sie radieren Gedichte aus?'); await sag('streich', ['Nur das Überflüssige. Hier ein Wort, da ein Wort. Bisher hat es keiner gemerkt.', 'Paragraf 9 a: Strecken, die niemand beschreiben kann, werden stillgelegt. Um sechs Uhr früh ist hier Schluss!']);
    await sag('vera', 'Nicht, solange jemand mitfährt, der sie beschreiben kann.'); await sag('streich', 'Wer denn? Jemand ohne Heft?'); F.streichKennt = 1;
  }
  F.darfRein = 1; rein('fahrtenbuch');
  await sag('vera', ['Er hat recht: Sie brauchen ein Heft. Hier, unser Fahrtenbuch.', 'Beschreiben Sie darin jede Station. Was in diesem Buch steht, kann niemand mehr wegradieren. Einsteigen!']);
}

/* ================= IM ZUG ================= */
const fehltSeite = () => { const G = E.G, L = { 2: [[!fertig('basis1'), 'der Basissatz (bei mir)'], [!G.stuecke.includes('m2'), 'die Form (Reimar im Speisewagen, die Heizer in der Lok)'], [!mondDa(), 'die drei fehlenden Wörter draußen an der Station'], [mondDa() && !G.stuecke.includes('m3'), 'Inhalt und Deutung (das lyrische Ich wartet draußen)']], 3: [[!fertig('basis2'), 'der Basissatz (bei mir)'], [!fertig('reim2'), 'das Reimschema (Reimar)'], [!fertig('takt2'), 'der Takt (Lok)'], [!(fertig('enjamb') && fertig('sonett')), 'die Zeilensprünge und die Gedichtform (Madame Enjambement)'], [!stadtDa(), 'die drei fehlenden Wörter draußen'], [stadtDa() && !(fertig('bilder2') && fertig('wirkung') && fertig('gegensatz')), 'Sprache und Deutung (das lyrische Ich wartet draußen)']], 4: [[!abschiedDa(), 'die zwei Wörter für den Soldaten draußen'], [!fertig('form3'), 'die Form (Reimar)'], [F.blattDa && !fertig('inhalt3'), 'der Inhalt (die Mutter am Bahnsteig fragt danach)'], [F.blattDa && !(fertig('bilder3') && fertig('beleg')), 'die Bilder und ein Beleg (das lyrische Ich in Abteil 1)'], [F.blattDa && !(fertig('bdeut') && fertig('basis3') && fertig('meinung3')), 'Einleitung und Schluss (bei mir)']] }[G.kap] || []; return L.filter(q => q[0]).map(q => q[1]); };
const weiterFrage = { t: 'Können wir weiterfahren?', when: G => G.kap < 5, tu: () => sag('vera', 'Noch nicht. Im Fahrtenbuch fehlt: ' + (fehltSeite().join('; ') || 'nichts mehr') + '.') };
const redeVera = () => {
  const k = E.G.kap;
  if (k === 5) return sag('vera', F.kindDa ? 'Zeigen Sie es ihm. Ich glaube, darauf wartet er schon sehr lange.' : F.streichBesiegt ? 'Haben Sie seine Hand gesehen? Der Mann hat selbst einmal etwas geschrieben. Darauf wette ich meine Mütze.' : 'Endstation. Jetzt kommt es auf Ihr Fahrtenbuch an. Er wartet draußen.');
  return gespraech('vera', [
    { t: 'Was ist das für eine Station?', tu: () => k === 2 ? sag('vera', ['„Mondnacht“ von Eichendorff. Naturlyrik. Aber schauen Sie hinaus: alles grau.', 'Streich hat drei Wörter herausradiert. Sie sind noch irgendwo im Zug. Bringen Sie die Wörter an die richtigen Stellen!']) : k === 3 ? sag('vera', ['„Städter“ von Alfred Wolfenstein. Stadtlyrik, erschienen 1914. Vorsicht beim Aussteigen, es ist eng.', 'Auch hier fehlen drei Wörter. Sie kennen sich ja jetzt aus.']) : sag('vera', ['„Abschied“ von Alfred Lichtenstein. Kriegslyrik, August 1914. Der Erste Weltkrieg hat gerade begonnen.', 'Draußen steht ein Soldat, dem zwei Wörter fehlen. Gehen Sie behutsam mit ihm um.']) },
    { t: 'Wie fange ich eine Textbeschreibung an?', when: G => k === 2 && !fertig('basis1'), tu: async () => { await sag('vera', 'Mit dem Basissatz. Er sagt in einem Satz: Was ist das für ein Text, wie heißt er, von wem ist er, von wann, und worum geht es?'); await frage('basis1'); await sag('vera', 'Der sitzt! Merken Sie sich den Bau, Sie werden ihn heute Nacht noch brauchen.'); } },
    { t: 'Ich brauche einen Basissatz für „Städter“.', when: () => k === 3 && !fertig('basis2'), tu: async () => { await sag('vera', 'Ich habe schon einmal angefangen. Den Rest schaffen Sie.'); await frage('basis2'); await sag('vera', 'Sehen Sie? Gleicher Bau, anderes Gedicht.'); } },
    { t: 'Wer war Alfred Lichtenstein?', when: () => k === 4, tu: async () => { await sag('vera', ['Ein Dichter aus Berlin. Er war selbst Soldat und schrieb das Gedicht kurz vor der Abfahrt an die Front. Im September 1914 ist er gefallen, mit 25 Jahren.', 'Trotzdem gilt: Im Gedicht spricht das lyrische Ich. Aber der Autor hat ihm viel von sich mitgegeben.']); } },
    { t: 'Ich habe das Gedicht des Soldaten. Was jetzt?', when: () => k === 4 && F.blattDa && !(fertig('bdeut') && fertig('basis3') && fertig('meinung3')), tu: async () => { await sag('vera', 'Setzen Sie sich. Das ist kein Gedicht, über das man schnell hinweggeht.'); if (!fertig('bdeut')) { await sag('vera', 'Erst das Handwerk: Beschreibung, Deutung und Meinung darf man nicht vermischen.'); await frage('bdeut'); } if (!fertig('basis3')) await sag('vera', 'Und nun Ihr eigener Basissatz.'); await frage('basis3'); await sag('vera', 'Gut. Und ganz am Schluss dürfen Sie sagen, was Sie selbst denken. Mit Begründung.'); await frage('meinung3'); await sag('vera', 'Danke. Das bleibt jetzt im Buch. Für immer.'); } },
    { t: 'Wo finde ich die fehlenden Wörter?', when: () => k < 4 && !(k === 2 ? mondDa() : stadtDa()), tu: () => sag('vera', wortTipp()) },
    { t: 'Wer fährt hier sonst noch mit?', tu: () => sag('vera', ['In Abteil 1 das lyrische Ich. Verwechseln Sie es bloß nicht mit dem Autor! In Abteil 2 Madame Enjambement.', 'Vorn im Speisewagen bedient Reimar. Und in der Lok heizen Jambus und Trochäus.']) },
    { t: 'Wem gehört die Katze?', tu: async () => { await sag('vera', 'Das ist Zäsur. Sie unterbricht einen immer mitten im'); await sag('katze', 'MIAU!'); await sag('vera', 'Satz.'); } },
    weiterFrage
  ], ['Bis gleich, Frau Vers.', 'Gute Fahrt!']);
};
function wortTipp() {
  if (E.G.kap === 2) { const L = []; if (!hat('kuss') && !F.wKuss) L.push(F.madameKennt ? 'Madame Enjambement verschenkt eines, wenn sie ihren Hut wiederhat.' : 'Madame Enjambement in Abteil 2 weiß immer etwas.'); if (!hat('fluegel') && !F.wFluegel) L.push('Das lyrische Ich in Abteil 1 hat eines gerettet.'); if (!hat('wogten') && !F.wWogten) L.push('Eines liegt im Packwagen, in einem Koffer mit Zahlenschloss.'); return L.length ? L : 'Sie haben doch alle Wörter! Tragen Sie sie hinaus an die richtigen Stellen.'; }
  const L = []; if (!hat('sieb') && !F.wSieb) L.push('In der Küche von Reimar glänzt etwas.'); if (!hat('haut') && !F.wHaut) L.push('In der Lok gerät der Takt durcheinander. Schauen Sie dort vorbei.'); if (!hat('alleine') && !F.wAlleine) L.push('Und das lyrische Ich in Abteil 1 ist heute sehr still.'); return L.length ? L : 'Sie haben alle Wörter. Hinaus damit!';
}

const redeIch = async () => {
  const k = E.G.kap;
  if (k === 2) {
    if (!F.ichKennt) { await ich('Guten Abend. Sind Sie Herr von Eichendorff?'); await sag('lyrich', ['NEIN! Immer dasselbe!', 'Ich bin NICHT der Autor. Der Autor hat mich nur erfunden.']); await ich('Und wer sind Sie dann?'); F.ichKennt = 1; }
    if (!fertig('autorIch')) { await frage('autorIch'); await sag('lyrich', 'Endlich versteht es jemand. Ich bin das lyrische Ich. In jedem Gedicht bin ich jemand anderes. Heute Nacht bin ich sehnsüchtig.'); }
    if (!hat('fluegel') && !F.wFluegel) { await ich('Wo kommen Sie in „Mondnacht“ denn vor?'); await sag('lyrich', 'Such mich!'); await frage('ich1'); if (!hat('fluegel') && !F.wFluegel) rein('fluegel'); await sag('lyrich', ['Vers 9. Vorher sieht man nur Himmel und Felder. Dann komme ich. Mit meiner Seele.', 'Streich meinte, Seelen hätten so etwas nicht. Ich habe das Wort gerade noch gerettet. Nimm es.']); return; }
    return sag('lyrich', mondDa() ? 'Geh hinaus. Ich komme nach. So etwas muss man sehen.' : 'Weit ihre … aus. Ohne das Wort bleibt meine Seele am Boden.');
  }
  if (k === 3) {
    if (!hat('alleine') && !F.wAlleine) { await sag('lyrich', 'Pssst. Nicht so laut. Die Wände …'); await ich('Sie sehen ganz anders aus als vorhin.'); await sag('lyrich', 'Neues Gedicht, neues Ich. Hier verstecke ich mich lange. Findest du mich?'); await frage('ich2'); if (!hat('alleine') && !F.wAlleine) rein('alleine'); await sag('lyrich', ['Vers 10. Ich weine, und das ganze Haus hört zu. Aber keiner klopft.', 'Hier, das letzte Wort. Streich fand es überflüssig. Ich habe leider mehr als genug davon.']); return; }
    return sag('lyrich', stadtDa() ? 'Wir sehen uns draußen. Im Eingang. Da, wo es dunkel ist.' : 'So viele Menschen. Und keiner fragt, wie es mir geht. Danke, dass du fragst.');
  }
  if (k === 4) {
    if (!(fertig('bilder3') && fertig('beleg'))) { await ich('Sie sind … noch hier?'); await sag('lyrich', 'Der Soldat ist abgefahren. Aber das Gedicht ist geblieben. Das ist das Gute an Gedichten.'); await sag('lyrich', 'Die Bilder darin sind hart. Verstehst du, was sie bedeuten?'); await frage('bilder3'); await sag('lyrich', 'Und jetzt sieh genau hin: Ich habe so getan, als wäre mir alles egal. In welchem Vers?'); await frage('beleg'); return sag('lyrich', 'Ja. Dabei hatte ich nur Angst. Schreib das so auf.'); }
    return sag('lyrich', 'Man muss aus Eisen sein, haben sie gesagt. War ich nie.');
  }
  await sag('lyrich', 'Überrascht? Im nächsten Gedicht könnte ich du sein. Aber erst müssen wir diese Strecke retten.');
};
const redeMadame = async () => {
  const k = E.G.kap;
  if (!F.madameKennt) { await sag('madame', ['Guten Abend, mein lieber<br>Fahrgast! Ich bin Madame<br>Enjambement.']); await ich('Sie machen an seltsamen Stellen Pause.'); await sag('madame', 'Nicht ich. Der Vers! Er ist zu Ende, aber der Satz springt einfach<br>weiter.'); F.madameKennt = 1; }
  if (!F.hutDa) { if (hat('hut')) { await ich('Ist das hier Ihr Hut?'); return hutGeben(); } if (k === 2) return sag('madame', 'Ohne meinen Hut kann ich an nichts anderes denken als an meinen<br>Hut. Er liegt irgendwo im<br>Packwagen.'); }
  if (k === 3) {
    if (!(fertig('enjamb') && fertig('sonett'))) { await sag('madame', 'Draußen in der Stadt wohnt meine ganze<br>Verwandtschaft! Lauter Verse, die nicht<br>anhalten.'); await frage('enjamb'); await sag('madame', 'Da sind sie ja, die lieben<br>Kleinen! Und nun zählen Sie bitte die Verse. Das ist nämlich eine sehr berühmte<br>Form.'); await frage('sonett'); return sag('madame', 'Ein Sonett! Und Sie haben es ganz ohne meine Hilfe<br>erkannt.'); }
    return sag('madame', 'Ein Sonett ist wie ein gutes Korsett: streng, aber mit<br>Haltung.');
  }
  if (k === 4) {
    if (!F.tuchDa) { await sag('madame', ['Heute springe ich nicht.', 'In diesem Gedicht hört jeder Satz auf, wo der Vers aufhört. Wie ein Schritt. Und noch ein Schritt.', 'Draußen steht eine Frau und weint. Bringen Sie ihr bitte mein Taschentuch.']); F.tuchDa = 1; rein('taschentuch'); return; }
    return sag('madame', F.tuchGegeben ? 'Danke, dass Sie bei ihr waren.' : 'Die Frau auf dem Bahnsteig. Mein Taschentuch. Bitte.');
  }
  if (k === 5) return sag('madame', 'Dieser Streich! Er hat noch nie einen Satz zu Ende<br>gefühlt.');
  return sag('madame', 'Mit Hut fällt mir das Springen viel<br>leichter. Haben Sie das Wort schon zurück<br>gebracht?');
};
async function hutGeben() { tausche('hut', 'kuss', true); F.hutDa = 1; F.madameKennt = 1; ton('ding'); blitz('+ „geküsst“'); await sag('madame', 'Mein Hut! Dafür bekommen Sie einen<br>Kuss!'); await ich('Äh. Danke, nicht nötig.'); await sag('madame', 'Doch nicht von mir! Dieses Wort hat der graue Herr vor meinem Abteil verloren: „geküsst“. Es gehört hinaus in die<br>Mondnacht.'); }

const redeStreich = () => gespraech('streich', [
  { t: 'Haben Sie heute schon etwas gestrichen?', tu: () => sag('streich', { 2: '„Und meine Seele spannte weit ihre Flügel aus.“ Kürzer: „Ich bin gut drauf.“ Vier Wörter gespart.', 3: 'Vierzehn Verse über enge Häuser. Kürzer: „Ziehen Sie aufs Land.“ Zehn Verse gespart. Mindestens.', 4: 'Bei diesem hier habe ich nur zwei Wörter geschafft. Dann hat meine Hand gezittert. Das lag sicher an den Schienen.' }[E.G.kap] || 'Ja.') },
  { t: 'Warum machen Sie das eigentlich?', tu: async () => { await sag('streich', 'Wörter sind gefährlich. Man lässt sie herumliegen, und dann findet sie jemand und lacht darüber.'); await ich('Hat mal jemand über Ihre Wörter gelacht?'); await sag('streich', 'Diese Frage ist überflüssig.'); } },
  { t: 'Schreiben Sie auch selbst?', tu: () => sag('streich', 'Formulare. … Nur noch Formulare.') },
  { t: 'Geben Sie mir den Radiergummi!', tu: () => sag('streich', 'Niemals. Den habe ich, seit ich neun bin.') }
], ['Ich muss weiter.', '„Tschüss“ hätte gereicht.']);

const redeReimar = async () => {
  const k = E.G.kap;
  if (!F.reimarKennt) { await sag('reimar', ['Willkommen hier im Speisewagen!<br>Womit füll ich den leeren Magen?', 'Ich heiße Reimar, reime gern.<br>Die Prosa halte ich mir fern.']); F.reimarKennt = 1; }
  return gespraech('reimar', [
    { t: 'Was gibt es heute zu essen?', when: () => k === 2 && !fertig('reimarten'), tu: async () => { await sag('reimar', ['Drei Reime gibt es heut zu essen.<br>Ich hab die Namen bloß vergessen.', 'Ein grauer Herr mit Radiergummi<br>macht meine Speisekarte dummi.']); await ich('„Dummi“ ist kein Wort.'); await sag('reimar', 'In größter Not<br>reimt jedes Brot.'); await frage('reimarten'); await sag('reimar', 'Bravo! So stimmt die Speisekarte!<br>Das war genau, worauf ich warte.'); } },
    { t: 'Wie ist die „Mondnacht“ gebaut?', when: () => k === 2 && !(fertig('strophen') && fertig('reim1')), tu: async () => { if (!fertig('reimarten')) return sag('reimar', 'Eins nach dem andern, lieber Gast!<br>Erst wird zur Karte aufgepasst.'); if (!fertig('strophen')) { await sag('reimar', 'Zuerst die Frage, gut durchdacht:<br>Wie viele Teller hat die Nacht?'); await frage('strophen'); } await sag('reimar', 'Nun koste von dem zweiten Teller<br>und finde mir den Reim noch schneller.'); await frage('reim1'); await sag('reimar', ['Ein Kreuzreim, knusprig, frisch gebacken!<br>Den kann man sich auch gut einpacken.', 'Am Koffer hängt ein Zahlenschloss.<br>Das a ist eins. Merk dir das bloß!']); await ich('„Schloss“ und „bloß“ reimt sich nicht richtig.'); await sag('reimar', 'Ein unreiner Reim. Schmeckt trotzdem fein.'); } },
    { t: 'Ihr Teesieb glänzt so seltsam.', when: () => k === 3 && !F.siebDa, tu: async () => { await sag('reimar', ['Mein Sieb? Das ist ein Dichterwort.<br>Ein grauer Herr warf’s achtlos fort.', 'Du kriegst es gern. Doch sag zuvor:<br>Wie klingt der Reim in deinem Ohr?']); await frage('reim2'); F.siebDa = 1; rein('sieb'); await sag('reimar', 'Umarmt! Ein Sandwich, gut belegt.<br>So hab ich’s auch zurechtgelegt.'); } },
    { t: 'Was ist mit dem Fenster passiert?', when: () => k === 4 && !F.kittDa, tu: async () => { await sag('reimar', ['Die Scheibe sprang beim lauten Pfiff.<br>Mit Kitt krieg ich das in den Griff.', 'Auf einer Dose stand ein Wort.<br>Es ist für dich. Doch nicht sofort.']); await sag('reimar', 'Beschreib mir erst mit klarem Blick:<br>Wie ist gebaut das kurze Stück?'); await frage('form3'); F.kittDa = 1; rein('kitt'); await sag('reimar', 'So kurz. So hart. Mir wird ganz kalt.<br>Bring ihm sein Wort. Er fährt schon bald.'); } },
    { t: 'Wie erkenne ich ein Reimschema?', tu: () => sag('reimar', 'Ein Ton am Ende kriegt ein a.<br>Ein neuer Klang? Schon ist b da.<br>Und klingt es wie ein alter Schluss,<br>dann weißt du, was man schreiben muss.') },
    { t: 'Reimen Sie eigentlich immer?', tu: async () => { await sag('reimar', 'Nur wenn ich wach bin. Und im Traum.<br>Mit Prosa seh ich mich noch kaum.'); await ich('Sagen Sie mal „Orange“.'); await sag('reimar', '… Möchte vielleicht jemand zahlen?'); } }
  ], [k === 4 ? 'Bis später, Reimar.' : 'Auf Wiedersehen!', k === 4 ? 'Heut reim ich nur, weil ich es muss.<br>Kein Nachtisch und kein Witz zum Schluss.' : 'Mach’s gut, mach’s gut, und gute Fahrt!<br>An Reimen wird hier nicht gespart.']);
};

/* Jambus spricht nur in Jamben, Trochäus nur in Trochäen. */
const redeLok = async () => {
  const k = E.G.kap;
  if (!F.lokKennt) { await sag('jambus', 'Mein Nam’ ist Jambus. Guten Tag.'); await sag('trochaeus', 'Und ich heiße hier Trochäus!'); await sag('jambus', 'Der Takt beginnt ganz leise und dann laut.'); await sag('trochaeus', 'Vorne, vorne muss es knallen!'); await ich('Deshalb ruckelt der Zug so. Ihr zieht in verschiedene Richtungen!'); F.lokKennt = 1; }
  if (k === 2 && !F.takt2ok) { if (!fertig('takt1')) { await sag('jambus', 'Dann sag uns doch: Wie geht die Mondnacht los?'); await frage('takt1'); await sag('jambus', 'Genau. Da-DAMM, da-DAMM. So schlägt das Herz.'); } return sag('trochaeus', 'Stell den Hebel! Los, beeil dich!'); }
  if (k === 3 && !F.takt3ok) { if (!fertig('takt2')) { await sag('jambus', 'Ich fürchte fast, das ist nicht mein Gedicht.'); await sag('trochaeus', 'Hör doch, wie die Häuser drängeln!'); await frage('takt2'); await sag('trochaeus', 'Endlich! Endlich darf ich trommeln!'); } return sag('trochaeus', 'Leg den Hebel um! Nun mach schon!'); }
  if (k === 4 && !F.takt4ok) { if (!fertig('takt3')) { await sag('jambus', 'Wir fahren langsam. Hier hält niemand gern.'); await sag('trochaeus', 'Heute will ich gar nicht trommeln.'); await frage('takt3'); } return sag('jambus', 'Dann leg den Hebel um. Ganz ruhig. Danke.'); }
  if (k === 4) return sag('jambus', 'Der Junge draußen wartet auf sein Wort.');
  if (k === 5) { await sag('jambus', 'Hier ist die Strecke aus. Es tut mir leid.'); return sag('trochaeus', 'Zeig dem Grauen, was du gelernt hast!'); }
  await sag('jambus', k === 2 ? 'Du hast es raus. So läuft der Zug ganz sanft.' : 'Wenn du mich brauchst: Ich ruh ein wenig aus.'); return sag('trochaeus', k === 2 ? 'Langsam, langweilig und leise!' : 'Immer feste! Immer vorne!');
};
async function hebel() {
  const k = E.G.kap, f = { 2: 'takt2ok', 3: 'takt3ok', 4: 'takt4ok' }[k], a = { 2: 'takt1', 3: 'takt2', 4: 'takt3' }[k];
  if (!f || F[f]) return ich('Der Hebel steht richtig. Den fasse ich nicht mehr an.');
  if (!fertig(a)) return ich('Jambus oder Trochäus? Das hängt vom Gedicht ab. Ich sollte erst mit den beiden Heizern reden.');
  const w = await wahl([{ t: 'Auf JAMBUS stellen (unbetont – betont)', v: 'J' }, { t: 'Auf TROCHÄUS stellen (betont – unbetont)', v: 'T' }, { t: 'Lieber noch warten', v: null }], 'Welcher Takt passt zur Station ' + STATNAME[k] + '?'); if (!w) return;
  if (w !== (k === 3 ? 'T' : 'J')) { ton('daneben'); await erz('RUMMS. Der ganze Zug macht einen Satz. Irgendwo fällt Geschirr um.'); return sag(k === 3 ? 'trochaeus' : 'jambus', k === 3 ? 'Falsche Richtung! Schnell zurück da!' : 'O nein! Der falsche Takt! Stell ihn zurück!'); }
  F.hebelT = w === 'T' ? 1 : 0; F[f] = 1; ton('stueck'); await taktLohn();
}
/* Belohnung nach dem richtigen Hebel; wird bei Unterbrechung in pruefe() nachgeholt */
async function taktLohn() {
  const k = E.G.kap;
  if (k === 2 && F.takt2ok && !F.lohn2) { F.lohn2 = 1; await erz('Der Zug hört auf zu ruckeln. Er atmet. Ein und aus, ein und aus.'); await sag('jambus', 'Du hast es raus. So läuft der Zug ganz sanft.'); await sag('trochaeus', 'Langsam, langweilig und leise!'); }
  if (k === 3 && F.takt3ok && !F.hautDa) { F.hautDa = 1; rein('haut'); await erz('BUMM, bumm, BUMM, bumm, BUMM, bumm … RATSCH!'); await sag('trochaeus', ['Meine Trommel ist gerissen!', 'Nimm das Fell! Ich hab ein neues.']); await ich('Auf dem Trommelfell steht ein Wort: „Haut“.'); }
  if (k === 4 && F.takt4ok && !F.eisenDa) { F.eisenDa = 1; rein('eisen'); await erz('Der Zug steht still. Nur das Feuer knistert, ein leiser, gleichmäßiger Takt.'); await sag('jambus', 'Nimm du den Haken. Er ist schwer genug.'); await ich('Auf dem Schürhaken steht ein Wort: „Eisen“.'); }
}

/* ---------- Packwagen ---------- */
async function schachtel() { if (F.hutGefunden) return ich('Die Hutschachtel ist leer.'); F.hutGefunden = 1; rein('hut'); await ich('Ein violetter Hut mit einer riesigen Feder. „Madame E., Abteil 2“.'); }
async function zahlenschloss() {
  if (F.wogtenDa) return ich('Der Koffer ist leer. Nur ein paar Körner liegen noch darin.');
  await ich('Vier Zahlen. Auf dem Anhänger steht: „Für Reimkenner: a = 1, b = 2. Zielbahnhof: Mondnacht.“');
  if (!fertig('reim1')) return ich('Dafür muss ich wissen, wie sich die „Mondnacht“ reimt. Vielleicht hilft mir jemand, der sich mit Reimen auskennt.');
  const w = await wahl([{ t: '1 – 1 – 2 – 2', v: 0 }, { t: '1 – 2 – 1 – 2', v: 1 }, { t: '1 – 2 – 2 – 1', v: 0 }, { t: 'Lieber noch einmal nachsehen', v: null }], 'Welche Zahlen stellst du ein?'); if (w === null) return; if (!w) { ton('falsch'); return ich('Klemmt. Das Reimschema der „Mondnacht“ war ein anderes. Ich kann im Fahrtenbuch unter „Wissen“ nachsehen.'); }
  F.wogtenDa = 1; rein('wogten'); ton('tuer'); await erz('Klack! Der Deckel springt auf. Drinnen rauscht es wie ein Kornfeld. Obenauf liegt ein goldenes Wort: „wogten“.');
}
async function kinderkoffer() { raus('schluessel'); F.kindDa = 1; rein('kindergedicht'); ton('tuer'); await erz('Klick. Im Koffer liegen Buntstifte und ein altes Blatt Papier.'); await gedichtKarte('laterne'); await ich('„Erwin S., 9 Jahre“ … E. S. … Erwin Streich! Das Gedicht ist von ihm!'); }

/* ================= STATIONEN ================= */
async function mondReden() {
  if (E.G.stuecke.includes('m3')) return sag('lyrich', 'Bleib noch einen Moment. Hörst du die Wälder?');
  await sag('lyrich', 'Siehst du? Alles wieder da. Kannst du es beschreiben? Fang mit dem Inhalt an.'); await frage('inhalt1'); await sag('lyrich', 'Und wie ist es gemacht? Schau auf die Bilder in der Sprache.'); await frage('bilder1'); await sag('lyrich', 'Bleibt die schwierigste Frage: Was bedeutet das alles?'); await frage('deut1'); await sag('lyrich', 'Ja. Genau so fühlt es sich an. Wie Heimkommen.');
}
async function stadtReden() {
  if (fertig('bilder2') && fertig('wirkung') && fertig('gegensatz')) return sag('lyrich', 'Danke, dass du stehen geblieben bist. Das macht hier sonst keiner.');
  await sag('lyrich', 'Alle da. Und trotzdem. Sieh dir die Bilder an: Was machen sie mit dir?'); await frage('bilder2'); await sag('lyrich', 'Und jetzt so, dass man es in ein Fahrtenbuch schreiben kann.'); await frage('wirkung'); await sag('lyrich', 'Fehlt nur noch der Sinn. Er steckt im letzten Wort.'); await frage('gegensatz'); await sag('lyrich', 'Du hast mich gehört. Durch alle Wände.');
}
const redeSoldat = async () => {
  if (!F.soldatKennt) { await sag('soldat', 'Still, bitte. Ich muss noch etwas fertig schreiben.'); await ich('Ein Gedicht?'); await sag('soldat', ['Ja. Vor dem Sterben noch eins.', 'Mir fehlen zwei Wörter. Eben waren sie noch da.']); F.soldatKennt = 1; await gedichtKarte('abschied'); return ich('Ich suche Ihre Wörter. Versprochen.'); }
  if (hat('kitt')) return kittGeben(); if (hat('eisen')) return eisenGeben(); if (abschiedDa()) return letzterVers();
  await sag('soldat', !F.wKitt ? '„Der Tod ist unser …“ Etwas, das zusammenhält. Mir fällt das Wort nicht ein.' : '„Man muss aus … sein.“ Etwas Hartes. Etwas, das nicht weint.'); await gedichtKarte('abschied');
};
async function kittGeben() { raus('kitt'); F.wKitt = 1; F.soldatKennt = 1; ton('ding'); await sag('soldat', '„Der Tod ist unser Kitt.“ Ja. Das klebt zusammen, was sonst auseinanderfällt. Uns zum Beispiel.'); if (abschiedDa()) await letzterVers(); }
async function eisenGeben() { raus('eisen'); F.wEisen = 1; F.soldatKennt = 1; ton('ding'); await sag('soldat', '„Man muss aus Eisen sein.“ Das sagen sie uns jeden Tag.'); await ich('Und sind Sie das?'); await sag('soldat', 'Ich kann es hinschreiben.'); if (abschiedDa()) await letzterVers(); }
async function letzterVers() {
  if (F.blattDa) return; await sag('soldat', 'Jetzt fehlt nur noch der letzte Vers.'); await erz('Er sieht zur Sonne hinter den Schienen. Dann schreibt er, ohne abzusetzen.'); F.wLetzter = 1; await sag('soldat', '„Vielleicht bin ich in dreizehn Tagen tot.“'); await erz('Niemand sagt etwas.');
  await sag('soldat', 'Nimm das Blatt mit. Erklär ihnen, was da steht. Ich komme nicht mehr dazu.'); F.blattDa = 1; rein('blatt'); await erz('Ein Pfiff. Er steigt ein und sieht sich nicht mehr um.');
}
const redeMutter = async () => {
  if (!F.tuchGegeben) { if (hat('taschentuch')) return tuchGeben(); await erz('Sie möchte etwas sagen, aber die Tränen sind schneller.'); return ich('Ich sollte sie nicht einfach so stehen lassen.'); }
  if (!F.blattDa) return sag('mutter', 'Er sagt, er geht gern. Aber er hat mich dabei nicht angesehen.');
  if (!fertig('inhalt3')) { await sag('mutter', 'Er hat Ihnen etwas gegeben. Bitte, was steht darin? Erzählen Sie es mir. Der Reihe nach.'); await frage('inhalt3'); return sag('mutter', ['Die dritte Strophe. Da komme ich vor.', 'Er hat es also doch gesehen.']); }
  return sag('mutter', 'Passen Sie gut auf das Blatt auf.');
};
async function tuchGeben() { raus('taschentuch'); F.tuchGegeben = 1; await sag('mutter', 'Danke. Sie sind freundlich.'); await sag('mutter', F.blattDa ? 'Sein Zug fährt schon an.' : 'Das dort ist mein Sohn. Er sagt, er geht gern. Aber er hat mich dabei nicht angesehen.'); if (F.blattDa) await redeMutter(); }

/* ================= ENDSTATION ================= */
const redeEnde = async () => {
  if (E.G.fertig) return; if (F.laterneAn) return finale(); if (hat('kindergedicht')) return laterneGeben();
  if (F.streichBesiegt) return sag('streich', F.kindDa || hat('schluessel') ? 'Lassen Sie mich. Ich zähle gerade meine Sätze. Es sind … wenige.' : 'Ich suche etwas. Etwas Kleines. Ach, sicher war es überflüssig.');
  if (!fertig('ordnung')) { await sag('streich', ['Es ist 5 Uhr 40. In zwanzig Minuten wird diese Strecke stillgelegt.', 'Oder kann hier etwa jemand Gedichte beschreiben?']); await ich('Ich. Alle drei Stationen stehen im Fahrtenbuch.'); await sag('streich', 'Das behaupten viele. Zeigen Sie mir zuerst den Bauplan. Ordnung muss sein.'); await frage('ordnung'); }
  if (!fertig('streichfehler')) { await sag('streich', ['Hm. Stimmt. Aber das kann ich auch! Hier: meine eigene Beschreibung der „Mondnacht“.', 'In drei Minuten geschrieben. Finden Sie darin ruhig einen Fehler!']); await frage('streichfehler'); await sag('streich', 'Vier?! Das … das war der Gummi. Der schmiert.'); }
  await sag('streich', 'Genug! Ich radiere jetzt alles weg. Es sei denn, du hast für jeden einzelnen Vers einen guten Grund!'); await duell('gefecht', 'streich'); F.streichBesiegt = 1;
  await sag('streich', 'Ich … mir fehlen die Worte.'); await ich('Sie haben sie alle eingespart.'); await erz('Er lässt den Arm sinken. Dabei fällt ihm etwas Kleines aus der Manteltasche und bleibt glitzernd auf dem Bahnsteig liegen.');
};
async function laterneGeben() {
  if (F.laterneAn) return finale(); await ich('Herr Streich? Ich glaube, das gehört Ihnen.'); await sag('streich', 'Woher … haben Sie das?'); await erz('Er hält das Blatt, als könnte es zerbrechen.'); await sag('streich', ['Ich war neun. Vor meinem Fenster stand eine Laterne. Mein Vater war auch beim Amt. Er hat gesagt: zu lang.', 'Danach habe ich nie wieder ein Wort zu viel geschrieben.']); await ich('Darf ich es beschreiben?'); await sag('streich', 'Das lohnt sich nicht.'); await ich('Das entscheidet der Text.'); await frage('laterne');
  raus('kindergedicht'); F.laterneAn = 1; ton('stueck'); await sag('streich', '„Das Licht steht für jemanden, der immer da ist.“ … Das wusste ich damals gar nicht. Aber es stimmt.'); await erz('Über dem Bahnsteig flackert die alte Laterne auf. Die gestrichenen Buchstaben heben sich vom Boden und fliegen zurück in ihre Gedichte.'); await stueck('l1'); await finale();
}
async function finale() {
  if (E.G.fertig) return;
  if (!F.parGestrichen) { await sag('streich', 'Paragraf 9 a ist hiermit gestrichen. Es ist das Letzte, was ich streiche.'); await sag('vera', 'Und der Radiergummi?'); await sag('streich', 'Den behalte ich. Für Rechenfehler.'); F.parGestrichen = 1; }
  if (!fertig('eigen') && !F.eigenNein) { await sag('lyrich', 'Drei Gedichte beschrieben, eines gerettet. Und deins? In deinem eigenen Gedicht wäre ich du.'); const w = await wahl([{ t: 'Na gut. Ich schreibe selbst ein paar Verse.', v: 1 }, { t: 'Ein anderes Mal.', v: 0 }], 'Freiwillig, ohne Punkte'); if (w) { await frage('eigen'); await sag('lyrich', 'Danke, dass ich darin vorkommen darf.'); } else { F.eigenNein = 1; await sag('lyrich', 'Du weißt ja, wo du mich findest.'); } }
  await sag('vera', 'Bevor Sie aussteigen: Wie war die Reise?'); await frage('schwer'); await frage('ziele'); E.G.fertig = true; F.morgen = 1; E.G.uhr = '06:02'; geaendert(); autospeichern(); await gehRaum('bahnsteig', 330, 138, -1);
  await erz(['Du blinzelst. Bahnhof Strophenbach, kurz nach sechs. Die Sonne geht auf. Gleis 9a ist verschwunden.', 'In deiner Hand: ein volles Fahrtenbuch. Und neben dir auf der Bank, ordentlich abgegeben: dein Deutschheft.']); await sag('katze', 'MIAU.'); await ich('Klassenarbeit Textbeschreibung? Soll ruhig kommen.'); await zeigeErgebnis(); await urkunde();
}
function zeigeErgebnis() { return karte(`<div class="karte"><div class="kkopf">Dein Fahrtenbuch</div><div class="ktext">${buchHtml(E.G, true)}</div></div>`, 'Weiter', o => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Drucken / als PDF'; b.onclick = () => drucke('karte'); o.querySelector('.knoepfe').prepend(b); }); }

/* ================= FAHRTENBUCH ================= */
function buchHtml(G, ende) {
  let h = ''; const s = id => G.stuecke.includes(id) || fertig(id);
  for (const [i, k] of [['mondnacht', 2], ['staedter', 3], ['abschied', 4]]) { if (G.kap < k) { h += `<div class="notiz"><b>Station ${k - 1}</b><p><i>noch nicht erreicht</i></p></div>`; continue; } const B = BESCHREIBUNG[i]; h += `<div class="notiz"><b>${B.t}</b>${B.teile.map(([n, a, x]) => { const t = s(a) ? wert(x, G) : ''; return `<p><b style="font-size:.85em;color:#9a3324">${n}</b><br>${t || '<i>fehlt noch</i>'}</p>`; }).join('')}</div>`; }
  if (G.texte.eigen && fertig('eigen')) h += `<div class="notiz"><b>Dein Gedicht</b><p>${esc(G.texte.eigen).replace(/\n/g, '<br>')}</p></div>`; return h;
}
function gedichteHtml(G) { const L = [['mondnacht', 2], ['staedter', 3], ['abschied', 4]].filter(q => G.kap >= q[1]).map(q => textHtml(q[0])); if (F.kindDa) L.push(textHtml('laterne')); return L.length ? L.join('<div style="height:.5rem"></div>') : '<p>Noch keine Gedichte. Sie warten im Nachtzug.</p>'; }

/* ================= SPIELRAHMEN ================= */
const SEITEN = { m1: () => fertig('basis1'), m2: () => fertig('strophen') && fertig('reim1') && fertig('takt1'), m3: () => fertig('inhalt1') && fertig('bilder1') && fertig('deut1'), s1: () => fertig('reim2') && fertig('takt2') && fertig('enjamb') && fertig('sonett'), s2: () => fertig('basis2') && fertig('bilder2') && fertig('wirkung') && fertig('gegensatz'), a1: () => fertig('form3') && fertig('inhalt3') && fertig('bilder3') && fertig('beleg'), a2: () => fertig('bdeut') && fertig('basis3') && fertig('meinung3'), l1: () => fertig('laterne') && F.laterneAn };
async function abfahrt(k, text) { if (E.G.raum !== 'gang') { await sag('durchsage', text); await gehRaum('gang', 88, 134, 1); } else await sag('durchsage', text); await kapitel(k); }

const SPIEL = {
  id: 'lyrik', titel: 'Gleis 9a', unter: 'Nachtzug ins Gedicht: ein Abenteuer zur <b>Textbeschreibung Lyrik</b>', dauer: '45 bis 60 Minuten', start: ['bahnsteig', 96, 138, 1], startKnopf: 'Zum Bahnhof',
  farben: { bg: '#0a0f22', bg2: '#151f42', rand: '#33447a', akz: '#ffd46a', akz2: '#c89a3c', kopf: '#8a3040', verb: '#1a2a58', verb2: '#4560a8', verbt: '#b8ccff' },
  stueckName: 'Seiten im Fahrtenbuch', stueckKurz: 'Seiten', punkteName: 'Punkte', mappeName: 'Fahrtenbuch', mappeText: 'deine Textbeschreibungen, die Gedichte',
  fuss: 'Gleis 9a ·', impressum: 'Gedichte: Joseph von Eichendorff, Alfred Wolfenstein, Alfred Lichtenstein (gemeinfrei, Rechtschreibung angepasst). „Die Laterne“ und alle übrigen Texte sind für dieses Spiel geschrieben. Grafik und Musik sind im Code entstanden.', urkundeText: 'ist mit dem Nachtzug durch drei Gedichte gefahren, hat gestrichene Wörter zurückgebracht und drei Textbeschreibungen verfasst.',
  raenge: [[90, 'Goldene Fahrkarte'], [75, 'Silberne Fahrkarte'], [55, 'Bronzene Fahrkarte'], [0, 'Ehrenabzeichen des Nachtzugs']],
  neinDanke: 'Danke, aber das brauche ich nicht.', gehtNicht: (d, z) => d ? `${d} mit ${z}? Das reimt sich nicht.` : ['Das bringt mich nicht weiter.', 'Das reimt sich irgendwie nicht.', 'Hier passiert nichts.'][Math.random() * 3 | 0],
  stumm: z => `${z}: keine Antwort. Nicht jedes Ding spricht in Versen.`, nichtNehmen: () => 'Das lasse ich lieber hier.',
  personen: {
    erz: { name: '', farbe: '#d8d0bc' }, ich: { name: 'Du', farbe: '#9fd8ff' }, vera: { name: 'Vera Vers', farbe: '#a8c0ff', look: LOOK.vera }, durchsage: { name: 'Durchsage', farbe: '#a8c0ff', look: LOOK.vera }, streich: { name: 'Revisor Streich', farbe: '#c8c8d4', look: G => G.F.laterneAn ? Object.assign({}, LOOK.streich, { laune: 'froh' }) : LOOK.streich },
    reimar: { name: 'Reimar', farbe: '#ffb0a8', look: LOOK.reimar }, jambus: { name: 'Jambus', farbe: '#ffc890', look: LOOK.jambus }, trochaeus: { name: 'Trochäus', farbe: '#ff9a78', look: LOOK.trochaeus }, madame: { name: 'Madame Enjambement', farbe: '#e0b0f0', look: madameLook },
    lyrich: { name: 'Das lyrische Ich', farbe: '#ffe49a', look: lyrLook }, soldat: { name: 'Junger Soldat', farbe: '#d8dcc0', look: LOOK.soldat }, mutter: { name: 'Die Mutter', farbe: '#d8c8d8', look: LOOK.mutter }, katze: { name: G => G.kap > 1 ? 'Zäsur, die Katze' : 'Katze', farbe: '#e8d870', portraet: katzeGesicht }, automat: { name: 'Automat', farbe: '#7af0a0', portraet: automatGesicht }
  },
  kapitel: {
    1: { uhr: '23:58', t: 'Der letzte Zug', x: '<p>Bahnhof Strophenbach, kurz vor Mitternacht. Der letzte Zug ist gerade weg. Mit ihm dein Deutschheft.</p><p>Morgen schreibst du die Klassenarbeit: <b>Textbeschreibung, Lyrik</b>.</p>', knopf: 'Na toll' },
    2: { uhr: '00:20', t: 'Mondnacht', x: '<p><b>Station 1: Naturlyrik.</b> Revisor Streich hat drei Wörter aus dem Gedicht radiert. Seitdem ist die Landschaft grau.</p><p>Finde die Wörter im Zug, bring sie zurück und beschreibe das Gedicht im Fahrtenbuch.</p>' },
    3: { uhr: '01:45', t: 'Städter', x: '<p><b>Station 2: Stadtlyrik.</b> Häuser, Lärm, Gedränge. Auch hier fehlen drei Wörter.</p><p>Achte diesmal besonders auf die <b>sprachlichen Mittel und ihre Wirkung</b>.</p>' },
    4: { uhr: '03:30', t: 'Abschied', x: '<p><b>Station 3: Kriegslyrik.</b> August 1914. Der Erste Weltkrieg hat begonnen.</p><p>Diese Station ist ernst. Nimm dir Zeit. Am Ende schreibst du deine <b>eigene Meinung</b>.</p>' },
    5: { uhr: '05:40', t: 'Endstation', x: '<p>Der Morgen dämmert. Um sechs Uhr will das Amt für Wortersparnis die Strecke stilllegen.</p><p>Zeig dem Revisor, was du kannst. Und finde heraus, warum er so geworden ist.</p>', knopf: 'Aussteigen' }
  },
  reiter: [{ id: 'buch', n: 'Beschreibungen', html: G => buchHtml(G) + '<div class="knoepfe"><button class="btn" id="mDruck">Drucken / als PDF</button></div>', danach: () => { $('mDruck').onclick = () => drucke('mappe'); } }, { id: 'gedichte', n: 'Gedichte', html: gedichteHtml }],
  /* holt alles nach, was durch Schließen oder „Später“ unterbrochen wurde */
  pruefe: async () => {
    const G = E.G; if (G.fertig) { if (G.raum !== 'bahnsteig') { F.morgen = 1; await gehRaum('bahnsteig', 330, 138, -1); } return; } if (F.uhrGanz && !F.mitternacht) await mitternacht(); if (G.kap === 1 && G.raum === 'gang') await kapitel(2); if (G.kap >= 4) notiz('themen'); await taktLohn();
    for (const id in SEITEN) if (!G.stuecke.includes(id) && SEITEN[id]()) await stueck(id);
    const s = (...L) => L.every(i => G.stuecke.includes(i)); if (G.kap === 2 && mondDa() && s('m1', 'm2', 'm3')) await abfahrt(3, 'Station „Mondnacht“ vollständig beschrieben. Bitte einsteigen! Nächster Halt: „Städter“.'); if (G.kap === 3 && stadtDa() && s('s1', 's2')) await abfahrt(4, 'Station „Städter“ vollständig beschrieben. Nächster Halt: „Abschied“. Bitte seien Sie leise.'); if (G.kap === 4 && F.blattDa && s('a1', 'a2')) await abfahrt(5, 'Station „Abschied“ vollständig beschrieben. Danke. Nächster und letzter Halt: Endstation.');
  },
  ziele(G) {
    const s = id => G.stuecke.includes(id);
    if (G.kap === 1) return [['Finde heraus, wie du von hier wegkommst (Automat).', !!F.automatLeer], ['Bring die Bahnhofsuhr zum Laufen.', !!F.uhrGanz], ['Zeig der Schaffnerin deine Fahrkarte und steig ein.', !!F.darfRein]];
    if (G.kap === 2) return [['Schreibe den Basissatz (Vera Vers, Wagengang).', s('m1')], ['Bestimme die Form: Strophen und Reim (Reimar, Speisewagen), Takt (Lok).', s('m2')], ['Finde drei Wörter: „…“ am Horizont, im Kornfeld und am Himmel.', hat('kuss') + hat('wogten') + hat('fluegel') + !!F.wKuss + !!F.wWogten + !!F.wFluegel === 3], ['Setze die Wörter draußen an die richtigen Stellen.', mondDa()], ['Beschreibe Inhalt, Sprache und Deutung (lyrisches Ich, draußen).', s('m3')]];
    if (G.kap === 3) return [['Ergänze den Basissatz (Vera Vers).', fertig('basis2')], ['Bestimme Reim (Reimar), Takt (Lok), Zeilensprünge und Gedichtform (Madame).', s('s1')], ['Finde drei Wörter und setze sie draußen ein.', !!stadtDa()], ['Erkläre Sprache und Aussage (lyrisches Ich, draußen).', fertig('bilder2') && fertig('wirkung') && fertig('gegensatz')]];
    if (G.kap === 4) return [['Finde zwei Wörter für den Soldaten.', !!abschiedDa()], ['Hilf der weinenden Frau.', !!F.tuchGegeben], ['Beschreibe Form (Reimar), Inhalt (Mutter) und Bilder (lyrisches Ich).', s('a1')], ['Schreibe Basissatz und Schluss (Vera Vers).', s('a2')]];
    return [['Überzeuge den Revisor.', !!F.streichBesiegt], ['Finde heraus, wozu der kleine Schlüssel gehört.', !!F.kindDa], ['Beschreibe das Gedicht aus dem Kinderkoffer.', s('l1')], ['Rette die Strecke.', G.fertig]];
  },
  tipps(G) {
    if (G.fertig) return ['Du hast alles geschafft! Im Fahrtenbuch findest du deine drei Textbeschreibungen zum Ausdrucken.'];
    if (G.kap === 1) {
      if (!F.automatLeer) return ['Neben dem Fahrplan steht ein Automat. Er blinkt.', 'Tippe auf „Benutze“ und dann auf den Automaten. Er will Reime statt Geld.'];
      if (!F.katzeSatt) return ['Der Bahnhofsuhr fehlt etwas. Und die Katze liegt auf etwas Glänzendem.', 'Katzen mögen Fisch: „Gib“, dann die Sardine, dann die Katze.'];
      if (!F.zeigerDa) return ['Auf der Bank glänzt etwas.', 'Tippe auf „Nimm“ und dann auf „Etwas Glänzendes“ auf der Bank.'];
      if (!F.uhrGanz) return ['Der Zeiger gehört an die Bahnhofsuhr.', '„Benutze“ – Uhrzeiger – Bahnhofsuhr.'];
      if (!F.darfRein) return ['Ein Zug ist da! Sprich mit der Schaffnerin (rechts auf dem Bahnsteig).']; return ['Steig ein: Tippe auf die offene Tür des Nachtzugs.'];
    }
    if (G.kap === 2) {
      if (!fertig('basis1')) return ['Sprich mit Vera Vers im Wagengang.', 'Frag sie: „Wie fange ich eine Textbeschreibung an?“'];
      if (!F.takt2ok) return ['Der Zug ruckelt. Deshalb kommst du noch nicht in den Packwagen.', 'Geh durch den Speisewagen nach vorn in die Lok und rede mit Jambus und Trochäus.', fertig('takt1') ? '„Benutze“ den Takthebel und stelle ihn auf JAMBUS.' : 'Bestimme den Takt der „Mondnacht“. Danach musst du den Hebel richtig stellen.'];
      if (!fertig('reim1') || !fertig('strophen')) return ['Reimar im Speisewagen kennt sich mit Reimen aus.', fertig('reimarten') ? 'Frag ihn: „Wie ist die ‚Mondnacht‘ gebaut?“' : 'Frag ihn, was es zu essen gibt. Danach fragst du, wie die „Mondnacht“ gebaut ist.'];
      if (!F.wFluegel && !hat('fluegel')) return ['In Abteil 1 sitzt das lyrische Ich. Sprich mit ihm.'];
      if (!F.wKuss && !hat('kuss')) return hat('hut') ? ['Der Hut gehört Madame Enjambement in Abteil 2.', '„Gib“ – Hut – Dame in Abteil 2.'] : ['Madame Enjambement in Abteil 2 vermisst ihren Hut.', 'Der Hut liegt im Packwagen in der Hutschachtel (ganz rechts im Wagengang).'];
      if (!F.wWogten && !hat('wogten')) return ['Im Packwagen steht ein Koffer mit Zahlenschloss. a = 1, b = 2.', 'Die „Mondnacht“ hat einen Kreuzreim: a b a b.', 'Also 1 – 2 – 1 – 2. „Benutze“ den Koffer.'];
      if (!mondDa()) return ['Steig aus und bring die Wörter zurück ins Gedicht. Die Lücken flimmern grau.', '„geküsst“ gehört an den Horizont, „wogten“ ins Kornfeld, „Flügel“ an den Himmel.', '„Benutze“ – Wort – Lücke.']; return ['Das lyrische Ich steht jetzt draußen in der Mondnacht (rechts). Sprich mit ihm.'];
    }
    if (G.kap === 3) {
      if (!fertig('basis2')) return ['Vera Vers hat schon einen Basissatz angefangen. Sprich mit ihr.'];
      if (!F.siebDa) return ['„Dicht wie die Löcher eines …“ In Reimars Küche glänzt etwas.', 'Frag Reimar im Speisewagen nach dem Teesieb.'];
      if (!F.takt3ok) return ['In der Lok passt der Takt nicht mehr zur Stadt.', fertig('takt2') ? '„Benutze“ den Takthebel und stelle ihn auf TROCHÄUS.' : 'Rede mit den beiden Heizern und stelle danach den Hebel um.'];
      if (!F.wAlleine && !hat('alleine')) return ['Das lyrische Ich in Abteil 1 hat sich verändert. Sprich mit ihm.'];
      if (!fertig('enjamb') || !fertig('sonett')) return ['Madame Enjambement in Abteil 2 kennt sich mit springenden Sätzen aus.'];
      if (!stadtDa()) return ['Steig aus und setze die Wörter ein.', '„Siebes“ gehört in die Fensterwand (links), „Haut“ in die Wand (rechts), „alleine“ in den dunklen Hauseingang (ganz rechts).', '„Benutze“ – Wort – Lücke.']; return ['Das lyrische Ich steht im dunklen Hauseingang, ganz rechts in der Stadt. Sprich mit ihm.'];
    }
    if (G.kap === 4) {
      if (!F.soldatKennt) return ['Steig aus und sprich mit dem jungen Soldaten auf dem Bahnsteig.'];
      if (!F.kittDa) return ['„Der Tod ist unser …“ Etwas, das Glas festklebt. Im Speisewagen ist ein Fenster gesprungen.', 'Frag Reimar nach dem Fenster.'];
      if (!F.takt4ok) return ['„Man muss aus … sein.“ Etwas Hartes, Schweres. In der Lok gibt es davon genug.', fertig('takt3') ? '„Benutze“ den Takthebel und stelle ihn auf JAMBUS.' : 'Sprich mit den Heizern in der Lok.'];
      if (!abschiedDa()) return ['Bring dem Soldaten die Wörter: „Gib“ – Wort – junger Soldat.']; if (!F.blattDa) return ['Sprich noch einmal mit dem Soldaten.'];
      if (!F.tuchGegeben) return hat('taschentuch') ? ['Die Frau auf dem Bahnsteig weint. „Gib“ – Taschentuch – Frau.'] : ['Die Frau auf dem Bahnsteig weint. Madame Enjambement in Abteil 2 hat etwas für sie.'];
      if (!fertig('inhalt3')) return ['Die Mutter auf dem Bahnsteig möchte wissen, was auf dem Blatt steht.']; if (!fertig('bilder3') || !fertig('beleg')) return ['Das lyrische Ich sitzt wieder in Abteil 1. Sprich mit ihm über die Bilder im Gedicht.']; return ['Sprich mit Vera Vers im Wagengang. Bei ihr schreibst du Basissatz und Schluss.'];
    }
    if (!F.streichBesiegt) return ['Steig aus und stell dich dem Revisor.', 'Im Fahrtenbuch unter „Wissen“ findest du alles, was du dafür brauchst.']; if (!F.schluesselDa) return ['Dem Revisor ist etwas aus der Tasche gefallen. Es glitzert auf dem Bahnsteig.', '„Nimm“ den kleinen Schlüssel.'];
    if (!F.kindDa) return ['Ein sehr kleiner Schlüssel. Wo hast du ein kleines Schloss gesehen?', 'Im Packwagen steht ein Kinderkoffer mit den Buchstaben E. S.', '„Benutze“ – kleiner Schlüssel – Kinderkoffer.']; if (!F.laterneAn) return ['Das Gedicht ist von Erwin Streich. Zeig es ihm.', '„Gib“ – altes Blatt – Revisor Streich (Endstation).']; return ['Sprich mit den Leuten auf dem Bahnsteig.'];
  },
  karteWenn: G => G.kap > 1 && !G.fertig,
  plan: {
    t: 'Streckenplan', x: 'Tippe auf einen Ort, an dem du schon warst, um direkt dorthin zu gehen.',
    orte: [{ id: 'bahnsteig', kurz: 'Bahnhof', x: 14, y: 11 }, { id: 'mondnacht', kurz: '„Mondnacht“', x: 34, y: 31 }, { id: 'staedter', kurz: '„Städter“', x: 60, y: 11 }, { id: 'abschied', kurz: '„Abschied“', x: 80, y: 31 }, { id: 'endstation', x: 88, y: 50 }, { id: 'lok', kurz: 'Lok', x: 13, y: 74 }, { id: 'speisewagen', x: 37, y: 88 }, { id: 'gang', x: 62, y: 74 }, { id: 'packwagen', x: 86, y: 88 }],
    bild(p, G) { p.verlauf(0, 0, 320, 170, ['#0c1434', '#1c2a5c', '#24346a']); sterne(p, 320, 80, 60, 9); p.linie(30, 24, 108, 46, '#e0b048', 2); p.linie(108, 46, 192, 24, '#e0b048', 2); p.linie(192, 24, 256, 46, '#e0b048', 2); p.linie(256, 46, 282, 76, '#e0b048', 2); const pos = { 1: [30, 24], 2: [108, 46], 3: [192, 24], 4: [256, 46], 5: [282, 76] }; for (const k in pos) { p.kreis(pos[k][0], pos[k][1], 4, '#fff4cc'); p.kreis(pos[k][0], pos[k][1], 2, +k === G.kap ? '#d8443a' : '#24346a'); } p.r(0, 156, 320, 2, '#8a90a4'); p.r(0, 162, 320, 2, '#6a7084'); for (const [x, w, c] of [[8, 66, '#3a3040'], [82, 72, '#1d2c5e'], [162, 72, '#1d2c5e'], [242, 72, '#4a3a2a']]) { p.r(x, 104, w, 48, c); p.r(x, 102, w, 3, '#4a5270'); p.r(x, 134, w, 2, '#e0b048'); for (let i = 8; i < w - 10; i += 16) p.r(x + i, 112, 9, 10, '#ffe9a8'); for (let i = 10; i < w; i += 24) { p.kreis(x + i, 154, 4, '#14161e'); p.kreis(x + i, 154, 1, '#c0c4d0'); } } p.r(18, 88, 8, 16, '#3a3040'); for (let i = 0; i < 4; i++) p.ell(20 - i * 4, 84 - i * 5, 4 + i, 2 + i * .5, 'rgba(200,210,240,.35)'); }
  },
  planZu(id, G) { if (['mondnacht', 'staedter', 'abschied', 'endstation', 'bahnsteig'].includes(id) && STATION[G.kap] !== id) return 'Diese Station liegt schon hinter uns. Im Fahrtenbuch ist sie sicher aufgehoben.'; if (id === 'packwagen' && G.kap === 2 && !G.F.takt2ok) return 'Im Packwagen fliegen die Koffer. Erst muss der Takt stimmen.'; if (G.raum === 'endstation' && G.F.laterneAn) return 'Jetzt nicht. Ich will sehen, was passiert.'; return null; },
  treffer(gut) { const t0 = E.zeit; E.fx = (p, g, t) => { const d = t - t0; if (d > 520) { E.fx = null; return; } const [x, y] = gut ? [232, 100] : [E.G.x, E.G.y - 34], r = 4 + d / 22; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + d / 300; p.r(x + Math.cos(a) * r - 1, y + Math.sin(a) * r - 1, 3, 3, gut ? '#ffd84a' : '#a0a8b8'); } p.textM(x, y - 26 - d / 40, gut ? 'TREFFER!' : 'DANEBEN', gut ? '#fffbe0' : '#c8d0dc', 1, '#1a1a22'); }; },
  musik: {
    nacht: { tempo: 72, spuren: [{ typ: 'triangle', v: .05, d: 2, n: 'A2 - - - E3 - - - F2 - - - C3 - - - D3 - - - A2 - - - E2 - - - G#2 - - -' }, { typ: 'triangle', v: .022, d: 2.2, n: 'E4 - - - - - C5 - - - A4 - - - - - F4 - - - A4 - - - G#4 - - - - - - -' }] },
    zug: { tempo: 120, spuren: [{ typ: 'triangle', v: .045, d: 1, n: 'A2 A2 E3 - A2 A2 E3 - F2 F2 C3 - F2 F2 C3 - D2 D2 A2 - D2 D2 A2 - E2 E2 H2 - E2 E2 G#2 -' }, { typ: 'triangle', v: .022, d: 1.6, n: 'A4 - C5 - E5 - D5 C5 A4 - F4 - A4 - - - F4 - A4 - D5 - C5 A4 G#4 - H4 - E4 - - -' }] },
    mond: { tempo: 66, spuren: [{ typ: 'triangle', v: .045, d: 2.4, n: 'E3 - H3 - G#3 - H3 - A3 - E4 - C#4 - E4 - H2 - F#3 - D#3 - F#3 - E3 - H3 - G#3 - H3 -' }, { typ: 'triangle', v: .026, d: 2.6, n: '- - G#4 - H4 - - - C#5 - - - H4 - A4 - F#4 - - - A4 - - - G#4 - - - - - - -' }] },
    stadt: { tempo: 138, spuren: [{ typ: 'square', v: .012, d: .8, n: 'D3 - D3 D#3 D3 - D3 C3 D3 - D3 D#3 F3 - D#3 C3' }, { typ: 'triangle', v: .04, d: 1, n: 'D2 - - D2 - - D2 - G#2 - - G#2 - - G2 -' }] },
    abschied: { tempo: 60, spuren: [{ typ: 'triangle', v: .05, d: 2.4, n: 'D3 - - - A2 - - - B2 - - - F2 - - - G2 - - - D3 - - - A2 - - - A2 - - -' }, { typ: 'triangle', v: .02, d: 2.8, n: 'F4 - - - E4 - - - D4 - - - - - - - B3 - - - A3 - - - C#4 - - - - - - -' }] }
  },
  titelbild: {
    fest(p) { p.verlauf(0, 0, W, 150, ['#070b22', '#101a44', '#223470', '#4a5a90']); sterne(p, W, 100, 160, 6); p.licht(244, 34, 50, '#fff0c0', .08, 5); p.kreis(244, 34, 16, '#fff6da'); p.kreis(238, 30, 3, '#ece0ba'); p.kreis(250, 40, 3, '#ece0ba'); p.poly([[0, 96], [60, 78], [130, 92], [200, 74], [270, 90], [320, 80], [320, 150], [0, 150]], '#16224e'); p.poly([[0, 112], [80, 100], [170, 110], [260, 98], [320, 106], [320, 150], [0, 150]], '#101a3c'); for (let i = 0; i < 20; i++) { const x = i * 17 - 5, y = 110 + (i * 7) % 6; p.poly([[x, y], [x + 6, y - 15 - (i * 5) % 7], [x + 12, y]], '#0a1028'); } p.r(0, 126, W, 24, '#0a0e20'); p.r(0, 136, W, 1, '#8a90a4'); p.r(0, 142, W, 1, '#6a7084'); for (let i = 0; i < W; i += 12) p.r(i, 137, 5, 5, '#241c20'); p.textM(48, 14, 'GLEIS', '#ffd46a', 2, '#1c1426'); p.textM(48, 28, '9A', '#ffd46a', 4, '#1c1426'); },
    lauf(p, g, t) { const x = (t / 22 + 340) % 760 - 380, w = (a, b, h, o) => { p.r(a, 136 - h, b, h, '#1d2c5e'); p.r(a, 134 - h, b, 3, '#38405a'); p.r(a, 118, b, 1, '#e0b048'); for (let i = 5; i < b - 6; i += 11) { p.r(a + i, 107, 7, 7, '#ffe9a8'); if (o && i === 16) p.r(a + i + 2, 109, 3, 5, '#5a3a2a'); } for (let i = 8; i < b; i += 18) { p.kreis(a + i, 137, 3, '#0a0c16'); p.px(a + i, 137, '#c0c4d0'); } }; for (let i = 0; i < 3; i++) w(x + i * 74, 70, 34, i === 1); const l = x + 222; p.r(l, 108, 40, 28, '#2a2430'); p.r(l, 100, 16, 36, '#3a3040'); p.r(l + 4, 104, 8, 8, '#ffe9a8'); p.r(l + 28, 96, 6, 12, '#2a2430'); p.r(l + 26, 94, 10, 3, '#4a4050'); p.kreis(l + 41, 120, 2, '#fff0b0'); p.licht(l + 44, 121, 22, '#ffe9a8', .1, 4); for (const a of [6, 20, 34]) { p.kreis(l + a, 137, 4, '#0a0c16'); p.kreis(l + a, 137, 1, '#c0c4d0'); } for (let i = 0; i < 9; i++) { const k = (t / 40 + i * 9) % 81; p.ell(l + 30 - k * 1.5, 92 - k * .35 + Math.sin(i * 2 + t / 600) * 2, 3 + k / 11, 2 + k / 20, `rgba(200,212,245,${(.34 * (1 - k / 81)).toFixed(3)})`); } const m = Math.floor(t / 700) % 6; p.text(l + 6 - 40, 62, ['VERS', '', 'REIM', '', 'BILD', ''][m], '#8aa0d8'); }
  },
  async vorspann() { await ich(['Na toll. Der letzte Zug ist weg. Und mit ihm mein Deutschheft.', 'Morgen schreiben wir die Klassenarbeit. Textbeschreibung, Lyrik. Ohne Heft bin ich verloren.', 'Und nicht einmal die Bahnhofsuhr funktioniert. Aber da vorn blinkt ein Automat.']); }
};
