/* Teil 2 „Der Abt“ – Geschichte, Räume, Figuren, Entscheidungen und Merkwissen
   Schwerpunkt: neues, vertieftes Wissen zum Klosterleben (Leitung, Ämter, Lectio divina, Demut,
   Umgang mit Fehlern, Wirtschaftsethik, Oblaten, Kranke, Novizenprüfung, Geschichte von Bronnbach) */
'use strict';

/* ================= Figuren ================= */
const LOOK = {
  altabt: { robe: '#1e1a18', style: 'glatze', hair: '#e8e8e8', beard: '#e8e8e8', kreuz: true },
  lukas: { robe: '#1e1a18', style: 'tonsur', hair: '#a07838', beard: '#a07838' },
  notker: { robe: '#25211e', style: 'glatze', hair: '#e0e0e0', glasses: true, beard: '#e0e0e0' },
  ambrosius: { robe: '#25211e', scap: '#e8e0d0', style: 'glatze', hair: '#b0b0b0' },
  bernhard: { robe: '#25211e', scap: '#6b4226', style: 'tonsur', hair: '#b08070', beard: '#c0a090' },
  jonas: { robe: '#2e2a28', style: 'kurz', hair: '#2a1a10', skin: '#c08a5a' },
  timo: { robe: '#25211e', style: 'kurz', hair: '#c8a050' },
  pius: { robe: '#25211e', style: 'glatze', hair: '#f0f0f0', beard: '#f0f0f0' },
  maier: { kind: 'suit', shirt: '#5a6a5a', pants: '#3a4a3a', style: 'glatze', hair: '#c0c0c0', glasses: true },
  lehmann: { kind: 'modern', shirt: '#a0402a', pants: '#2a2a3a', style: 'lang', hair: '#3a2a1a' },
  kraemer: { kind: 'modern', shirt: '#5a5040', pants: '#3a3a30', style: 'locken', hair: '#6a6a6a', beard: '#7a7a7a' },
  moench: { robe: '#25211e', style: 'tonsur', hair: '#6a5a4a' }
};

/* ================= Zusätzliche Symbole ================= */
Object.assign(ICONS, {
  schluessel: p => { p.circ(5, 5, 3, PAL.gold2); p.circ(5, 5, 1, '#00000000'); p.r(4, 4, 3, 3, PAL.wd2); p.r(7, 5, 7, 2, PAL.gold); p.r(11, 7, 2, 3, PAL.gold); p.r(13, 7, 1, 2, PAL.gold); },
  protokoll: p => { p.r(3, 1, 10, 14, PAL.white); p.r(3, 1, 10, 2, PAL.blue); for (let y = 5; y < 14; y += 2) { p.r(5, y, 1, 1, PAL.gr3); p.r(7, y, 5, 1, PAL.ink2); } },
  kreide: p => { p.r(3, 9, 10, 3, PAL.white); p.r(3, 9, 2, 3, '#d8d8d8'); p.r(2, 12, 12, 1, '#999'); },
  schale: p => { p.ell(8, 9, 6, 2, PAL.st5); p.poly([[2, 9], [14, 9], [11, 13], [5, 13]], PAL.st4); },
  suppe: p => { p.ell(8, 9, 6, 2, '#c8a040'); p.poly([[2, 9], [14, 9], [11, 13], [5, 13]], PAL.st4); p.px(6, 6, '#ffffffaa'); p.px(9, 4, '#ffffffaa'); p.px(8, 8, PAL.gr4); },
  decke: p => { p.r(2, 5, 12, 8, '#8a3a3a'); p.r(2, 7, 12, 1, '#c8a060'); p.r(2, 10, 12, 1, '#c8a060'); p.r(2, 5, 12, 1, '#a04a4a'); },
  salbei: p => { p.r(7, 8, 1, 7, PAL.gr2); p.ell(5, 6, 3, 2, '#8aa08a'); p.ell(10, 5, 3, 2, '#9ab09a'); p.ell(8, 2, 2, 2, '#8aa08a'); },
  karte: p => { p.r(2, 3, 12, 10, PAL.cream); p.r(2, 3, 12, 1, PAL.gold2); p.r(4, 6, 8, 1, PAL.ink2); p.r(4, 8, 6, 1, PAL.ink2); p.r(4, 10, 7, 1, PAL.ink2); }
});

/* ================= Gegenstände ================= */
const ITEMS = {
  plan: { name: 'Klosterplan', desc: 'Der Plan der Abtei. Oben auf 🗺 tippen, um ihn zu öffnen.', use: () => openPlan() },
  schluessel: { name: 'Turmschlüssel', desc: 'Ein großer alter Schlüssel. Auf dem Anhänger steht „Glockenturm“.' },
  protokoll: { name: 'Ratsprotokoll', desc: () => 'Das Ratsprotokoll zum Kirchendach. Gehört: ' + (['ambrosius', 'notker', 'bernhard', 'jonas'].filter(k => F['rat_' + k]).map(k => STORY.speakers[k].name).join(', ') || 'noch niemand') + '.' },
  kreide: { name: 'Kreide', desc: 'Ein Stück Kreide für die Arbeitstafel im Kreuzgang.' },
  karte: { name: 'Psalmkarte', desc: 'Auf der Karte steht: „Der HERR ist mein Hirt, nichts wird mir fehlen.“ (Ps 23,1)' },
  schale: { name: 'Leere Schale', desc: 'Eine leere Suppenschale aus der Klosterküche.' },
  suppe: { name: 'Heiße Suppe', desc: 'Eine dampfende Gemüsesuppe.' },
  decke: { name: 'Wolldecke', desc: 'Eine dicke, warme Wolldecke aus dem Gästehaus.' },
  salbei: { name: 'Salbei', desc: 'Frische Salbeiblätter aus dem Klostergarten – gut bei Husten und Halsweh.' },
  salbeitee: { name: 'Salbeitee', icon: 'tee', desc: 'Eine Tasse heißer Salbeitee.' }
};
for (let i = 1; i <= 7; i++) ITEMS['seite' + i] = { name: 'Abtssiegel ' + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][i], icon: 'seite', desc: () => { const s = SEITEN[i]; return `„${s.text}“ (${s.quelle})`; } };
const COMBOS = {
  'salbei+suppe': () => ich('Salbei in die Suppe? Lieber einen Tee daraus machen – am Kessel in der Küche.')
};

/* ================= Abtssiegel (eins pro Kapitel) ================= */
const SEITEN = {
  1: { ini: 'E', titel: 'Kapitel 2 – Der Abt als Vorbild', text: 'Er zeige alles Gute und Heilige mehr durch Taten als durch Worte.', quelle: 'nach Regel Benedikts, Kap. 2', thema: 'Vorbild sein' },
  2: { ini: 'A', titel: 'Kapitel 3 – Der Rat der Brüder', text: 'Alle sollen zur Beratung gerufen werden, denn oft offenbart der Herr einem Jüngeren, was das Bessere ist.', quelle: 'nach Regel Benedikts, Kap. 3', thema: 'Alle anhören' },
  3: { ini: 'D', titel: 'Kapitel 57 – Die Handwerker', text: 'Damit kein Geiz aufkommt, verkaufe man etwas billiger als andere – damit in allem Gott verherrlicht werde.', quelle: 'nach Regel Benedikts, Kap. 57', thema: 'Gerecht wirtschaften' },
  4: { ini: 'W', titel: 'Kapitel 27 – Der weise Arzt', text: 'Wie ein weiser Arzt sorge sich der Abt um die Brüder, die Fehler gemacht haben.', quelle: 'nach Regel Benedikts, Kap. 27', thema: 'Mit Fehlern umgehen' },
  5: { ini: 'B', titel: 'Kapitel 53 – Arme und Fremde', text: 'Besonders bei Armen und Fremden zeige man Sorgfalt, denn in ihnen wird Christus aufgenommen.', quelle: 'nach Regel Benedikts, Kap. 53', thema: 'Gastfreundschaft' },
  6: { ini: 'D', titel: 'Kapitel 36 – Die Kranken', text: 'Die Sorge für die Kranken steht vor und über allem.', quelle: 'nach Regel Benedikts, Kap. 36', thema: 'Für Kranke sorgen' },
  7: { ini: 'E', titel: 'Kapitel 64 – Dienen statt herrschen', text: 'Er wisse, dass er mehr nützen als herrschen soll.', quelle: 'nach Regel Benedikts, Kap. 64', thema: 'Dienen' }
};

/* ================= Merkwissen ================= */
const NOTES = {
  wahl: { t: 'Die Abtswahl', x: 'Der Abt wird von der Gemeinschaft gewählt (Regel Kap. 64) – von den Mönchen mit feierlicher Profess. Gewählt werden soll, wer „würdig im Leben und weise in der Lehre“ ist, nicht wer am längsten im Kloster ist.' },
  benediktion: { t: 'Abtsbenediktion & Insignien', x: 'Nach der Wahl segnet der Bischof den neuen Abt (Abtsbenediktion). Zeichen seines Amtes: der <b>Stab</b> (Hirte, der die Herde führt), das <b>Brustkreuz</b> (Christus ist die Mitte) und der <b>Ring</b> (Treue zur Gemeinschaft).' },
  rb2: { t: 'Was ein Abt sein soll', x: 'Der Abt vertritt im Kloster Christus. Er lehrt mehr durch sein Leben als durch Worte, geht auf jeden Einzelnen ein – den einen mit Güte, den anderen mit Ermahnung – und muss vor Gott Rechenschaft für die ihm anvertrauten Menschen ablegen (Regel Kap. 2).' },
  rb47: { t: 'Das Zeichen zum Gebet', x: 'Der Abt ist dafür verantwortlich, dass das Zeichen zum Gottesdienst pünktlich gegeben wird – selbst oder durch einen zuverlässigen Bruder (Regel Kap. 47).' },
  eroeffnung: { t: 'Wie das Stundengebet beginnt', x: 'Die Vigil beginnt mit dem dreimaligen Ruf „Herr, öffne meine Lippen, damit mein Mund dein Lob verkünde“ (Ps 51,17). Die übrigen Gebetszeiten beginnen mit „O Gott, komm mir zu Hilfe“ (Ps 70,2).' },
  rb43: { t: 'Wer zu spät kommt', x: 'Wer zu spät zum Gebet kommt, stellt sich auf den letzten Platz – nicht zur Strafe, sondern damit er umkehrt (Regel Kap. 43). Der Abt soll aber nach dem Grund fragen.' },
  aemter: { t: 'Die Ämter im Kloster', x: '<b>Prior</b>: Stellvertreter des Abtes · <b>Cellerar</b>: Vorräte, Küche, Finanzen · <b>Novizenmeister</b>: begleitet die Neuen · <b>Gastmeister</b>: kümmert sich um die Gäste · <b>Infirmar</b>: pflegt die Kranken · <b>Kantor</b>: leitet den Gesang.' },
  prior: { t: 'Benedikt und der Prior', x: 'Benedikt war vorsichtig: Ein Prior könne stolz werden und sich für einen „zweiten Abt“ halten (Regel Kap. 65). Lieber verteilte er Verantwortung auf <b>Dekane</b> – erfahrene Brüder, die je eine Gruppe von zehn Mönchen betreuen (Kap. 21).' },
  rb3: { t: 'Der Rat der Brüder', x: 'Bei wichtigen Fragen ruft der Abt alle zusammen – auch die Jüngsten, „denn oft offenbart der Herr einem Jüngeren, was das Bessere ist“. Alle sagen ihre Meinung demütig, die Entscheidung trifft am Ende der Abt (Regel Kap. 3).' },
  saekularisation: { t: 'Säkularisation 1803', x: '1803 wurden in Deutschland fast alle Klöster aufgehoben und ihr Besitz an Fürsten verteilt. Kloster Bronnbach kam an die Fürsten von Löwenstein-Wertheim-Rosenberg und diente unter anderem als Brauerei. Seit 1986 gehört es dem Main-Tauber-Kreis.' },
  konversen: { t: 'Konversen (Laienbrüder)', x: 'Bei den Zisterziensern – auch in Bronnbach – gab es neben den Chormönchen viele Laienbrüder, die Konversen. Sie beteten weniger Stundengebete und arbeiteten dafür auf den Feldern und in den Klosterhöfen.' },
  lectio: { t: 'Lectio divina', x: 'Die geistliche Lesung der Bibel in vier Schritten: <b>Lectio</b> (langsam lesen) → <b>Meditatio</b> (nachdenken, wiederholen) → <b>Oratio</b> (antworten, beten) → <b>Contemplatio</b> (still werden, in Gott ruhen). Benedikt plant dafür täglich feste Lesezeiten ein (Regel Kap. 48).' },
  kraefte: { t: 'Arbeit nach Kräften', x: 'Schwache und kranke Brüder sollen eine Arbeit bekommen, bei der sie nicht untätig sind, aber auch nicht unter der Last zusammenbrechen (Regel Kap. 48). Jeder trägt bei, was er kann.' },
  rb57: { t: 'Wirtschaften nach der Regel', x: 'Klosterhandwerker sollen ihre Waren etwas billiger verkaufen als andere, damit kein Geiz aufkommt – „damit in allem Gott verherrlicht werde“ (Regel Kap. 57; lateinisch: <i>Ut in omnibus glorificetur Deus</i>, abgekürzt UIOGD – das Motto der Benediktiner).' },
  arzt: { t: 'Der Abt als weiser Arzt', x: 'Bei Fehlern ermahnt der Abt zuerst unter vier Augen (Regel Kap. 23, vgl. Mt 18,15). Er handelt wie ein weiser Arzt und schickt erfahrene ältere Brüder (Senpekten), die den Betroffenen trösten, damit er nicht in Traurigkeit versinkt (Kap. 27). Wie der gute Hirte geht er dem einen verlorenen Schaf nach.' },
  versoehnung: { t: 'Vor Sonnenuntergang Frieden schließen', x: 'Unter den „Werkzeugen der geistlichen Kunst“ (Regel Kap. 4) steht: „Nach einem Streit noch vor Sonnenuntergang zum Frieden zurückkehren“ – und: „An Gottes Barmherzigkeit niemals verzweifeln.“' },
  zulage: { t: 'Maß – aber mit Herz', x: 'Benedikt legt Speisemengen fest, erlaubt aber dem Abt, etwas hinzuzufügen, wenn die Arbeit besonders schwer war (Regel Kap. 39). Wichtig ist: keine Unmäßigkeit – und niemand soll Not leiden.' },
  demut: { t: 'Die zwölf Stufen der Demut', x: 'Benedikt vergleicht die Demut mit der Himmelsleiter, die Jakob im Traum sah (Gen 28,12): Durch Demut steigt man hinauf, durch Hochmut hinab (Regel Kap. 7). Stufen sind z. B.: Gott vor Augen haben, nicht nur den eigenen Willen suchen, geduldig bleiben, eigene Fehler ehrlich bekennen, sich nicht über andere stellen.' },
  rb53: { t: 'Gäste empfangen', x: 'Der Abt gießt den Gästen Wasser über die Hände; er und die ganze Gemeinschaft waschen ihnen die Füße (Regel Kap. 53). Arme und Fremde verdienen besondere Sorgfalt. Der Abt isst mit den Gästen an einem eigenen Tisch (Kap. 56).' },
  oblaten: { t: 'Oblaten', x: 'Oblaten (lat. <i>oblatus</i> = der Dargebrachte) sind Laien, die einem Kloster verbunden sind und die Regel Benedikts in ihrem Alltag leben – mit Familie und Beruf. Nach einem Probejahr geben sie ein Versprechen ab, legen aber keine Ordensgelübde ab.' },
  finanzen: { t: 'Wovon Klöster heute leben', x: 'Klöster finanzieren sich überwiegend selbst: Gästehaus und Seminare, Schulen und Internate, Landwirtschaft, Werkstätten, Klosterladen, Verlage. Dazu kommen Spenden. Viele alte Gebäude zu erhalten ist teuer.' },
  nachwuchs: { t: 'Klöster im Wandel', x: 'In Deutschland treten heute weniger Menschen in Klöster ein, manche Klöster werden zusammengelegt oder geschlossen. Gleichzeitig suchen viele Menschen Stille: „Kloster auf Zeit“, Exerzitien, Oblaten. Klöster öffnen sich und bleiben Orte des Gebets.' },
  rb36: { t: 'Die Sorge für die Kranken', x: '„Die Sorge für die Kranken steht vor und über allem“ (Regel Kap. 36). Man dient ihnen wie Christus selbst: „Ich war krank und ihr habt mich besucht“ (Mt 25,36). Dafür gibt es eine eigene Krankenstube und den Infirmar.' },
  rb37: { t: 'Alte und Kinder', x: 'Alten Menschen und Kindern gegenüber soll man Rücksicht und Güte zeigen; sie dürfen zum Beispiel früher essen (Regel Kap. 37).' },
  rb58: { t: 'Die Prüfung der Novizen', x: 'Benedikt prüft, „ob der Novize wirklich Gott sucht“. Im Noviziat wird ihm die Regel dreimal vorgelesen – nach zwei, nach sechs und nach weiteren vier Monaten – mit den Worten: Wenn du sie halten kannst, tritt ein; wenn nicht, geh in Freiheit (Regel Kap. 58).' },
  suscipe: { t: 'Das „Suscipe“', x: 'Bei der Profess singt der Mönch dreimal: „Nimm mich auf, Herr, nach deinem Wort, und ich werde leben“ (Ps 119,116) – und die Gemeinschaft wiederholt es.' },
  rb64: { t: 'Dienen statt herrschen', x: 'Der Abt soll „mehr nützen als herrschen“. Er soll die Fehler hassen, aber die Brüder lieben – und alles mit Maß ordnen, damit die Starken etwas suchen und die Schwachen nicht davonlaufen (Regel Kap. 64).' },
  rb72: { t: 'Der gute Eifer', x: 'Im vorletzten Kapitel fasst Benedikt alles zusammen: einander in Achtung zuvorkommen, Schwächen geduldig ertragen, Christus überhaupt nichts vorziehen (Regel Kap. 72).' }
};

/* ================= Rätsel und Entscheidungen ================= */
const D = (t, pts, fx, r) => ({ t, pts, fx, r });
const QUIZ = {
  wahl: { kopf: 'Die Abtswahl', type: 'mc', q: 'Gestern wurdest du zum Abt gewählt. Wer wählt laut Regel Benedikts den Abt?', opts: ['die Gemeinschaft der Mönche', 'der Papst', 'der Bürgermeister von Külsheim', 'der älteste Mönch allein'], a: 0, why: 'Gewählt werden soll, wer „würdig im Leben und weise in der Lehre“ ist – auch wenn er in der Rangfolge der Letzte wäre (Regel Kap. 64).', note: 'wahl' },
  rb2: { kopf: 'Kapitel 2: Der Abt', type: 'multi', q: 'Altabt Bonifatius liest dir das zweite Kapitel der Regel vor. Was gehört zu den Aufgaben eines Abtes? Wähle <b>alle</b> richtigen Aussagen.', opts: [['Er vertritt im Kloster Christus.', true], ['Er lehrt mehr durch sein Vorbild als durch Worte.', true], ['Er geht auf jeden Einzelnen ein – den einen mit Güte, den anderen mit Ermahnung.', true], ['Er muss vor Gott Rechenschaft ablegen.', true], ['Er darf über das Klostervermögen privat verfügen.', false], ['Er muss niemanden um Rat fragen.', false]], why: 'Der Abt ist kein Chef im modernen Sinn, sondern ein geistlicher Vater, der für jeden Einzelnen Verantwortung trägt.', note: 'rb2' },
  insignien: { kopf: 'Stab, Kreuz und Ring', type: 'match', q: 'Was bedeuten die Zeichen deines neuen Amtes?', pairs: [['Abtsstab', 'Hirte, der die Herde führt'], ['Brustkreuz', 'Christus ist die Mitte'], ['Ring', 'Treue zur Gemeinschaft'], ['Abtsbenediktion', 'Segnung des neuen Abtes durch den Bischof']], note: 'benediktion' },
  eroeffnung: { kopf: 'Der erste Ruf', type: 'mc', q: 'Du eröffnest die Vigil. Mit welchem Ruf beginnt das Gebet in der Nacht?', opts: ['„Herr, öffne meine Lippen, damit mein Mund dein Lob verkünde.“', '„Guten Morgen zusammen!“', '„Ora et labora!“', '„Gelobt sei Jesus Christus.“'], a: 0, why: 'Der Ruf stammt aus Psalm 51 und wird dreimal gesungen. Die anderen Gebetszeiten beginnen mit „O Gott, komm mir zu Hilfe“.', note: 'eroeffnung' },
  zuspaet: { kopf: 'Entscheidung: Bruder Pius kommt zu spät', type: 'decide', q: 'Mitten im ersten Psalm schlurft Bruder Pius (86) herein – schon zum dritten Mal diese Woche. Alle schauen dich an. Was tust du?', opts: [
    D('Ihn vor allen laut zurechtweisen: „Pünktlichkeit gilt für alle!“', 0, { gem: -10 }, 'Pius wird rot und senkt den Kopf. Die jungen Brüder sind erschrocken. Bloßstellen widerspricht der Regel.'),
    D('Ihn auf den letzten Platz stellen lassen, wie die Regel es sagt – und ihn nach dem Gebet unter vier Augen fragen, was los ist.', 2, { gem: +8, gebet: +5 }, 'Später erzählt Pius: Seine Knie schmerzen so sehr, dass er die Treppe kaum schafft. Gut, dass du nachgefragt hast!'),
    D('Gar nichts sagen. Er ist eben alt.', 1, { gebet: -3 }, 'Freundlich gemeint – aber so erfährst du nie, warum Pius zu spät kommt. Benedikt will, dass der Abt hinschaut.')], why: 'Die Regel kennt den „letzten Platz“ für Zuspätkommende (Kap. 43) – aber immer mit dem Ziel, dass der Bruder umkehren kann. Der Abt muss wissen, wie es seinen Brüdern geht.', note: 'rb43' },
  aemter: { kopf: 'Die Ämter im Kloster', type: 'match', q: 'Prior Lukas zeigt dir die Liste der Ämter. Welche Aufgabe gehört zu welchem Amt?', pairs: [['Prior', 'Stellvertreter des Abtes'], ['Cellerar', 'Vorräte, Küche und Finanzen'], ['Novizenmeister', 'begleitet die Neuen'], ['Gastmeister', 'kümmert sich um die Gäste'], ['Infirmar', 'pflegt die Kranken'], ['Kantor', 'leitet den Gesang']], note: 'aemter' },
  saekularisation: { kopf: 'Die Chronik, Teil 2', type: 'mc', q: 'Bruder Notker zeigt dir in der Chronik, was 1803 mit Kloster Bronnbach geschah. Was war das?', opts: ['Bei der Säkularisation wurde es aufgehoben und kam an die Fürsten von Löwenstein-Wertheim-Rosenberg.', 'Es brannte vollständig ab.', 'Es wurde zum Königsschloss von Bayern.', 'Die Mönche zogen freiwillig nach Amerika.'], a: 0, why: 'Die Fürsten nutzten das Kloster unter anderem als Brauerei. Seit 1986 gehört es dem Main-Tauber-Kreis.', note: 'saekularisation' },
  konversen: { kopf: 'Wer bestellte die Felder?', type: 'mc', q: 'In Bronnbach lebten neben den Mönchen viele Konversen. Wer war das?', opts: ['Laienbrüder, die weniger Stundengebete beteten und dafür auf Feldern und Höfen arbeiteten', 'bezahlte Knechte aus der Stadt', 'Novizen in ihrer ersten Woche', 'Gäste, die Urlaub machten'], a: 0, why: 'Ohne die Konversen hätten die Zisterzienser ihre großen Ländereien nicht bewirtschaften können.', note: 'konversen' },
  rat: { kopf: 'Den Jüngsten fragen?', type: 'mc', q: 'Bruder Ambrosius murrt: „Warum fragst du den Novizen? Der ist doch erst ein paar Monate hier!“ Was sagt die Regel?', opts: ['Oft offenbart der Herr einem Jüngeren, was das Bessere ist.', 'Novizen dürfen nie mitreden.', 'Nur wer über 50 ist, hat Erfahrung.', 'Der Jüngste muss immer entscheiden.'], a: 0, why: 'Benedikt nimmt alle ernst. Jeder sagt seine Meinung bescheiden – entscheiden muss am Ende der Abt.', note: 'rb3' },
  dach: { kopf: 'Entscheidung: Das Kirchendach', type: 'decide', q: 'Das Kirchendach ist undicht. Die Reparatur kostet 80.000 €, in der Kasse sind 30.000 €. Du hast alle angehört. Wie entscheidest du?', opts: [
    D('Die alte Handschrift mit der goldenen Initiale an einen Sammler verkaufen.', 0, { kasse: +40, gem: -20, gebet: -5 }, 'Das Geld ist da – aber Bruder Notker weint, und ein Stück Gedächtnis der Abtei ist für immer weg.'),
    D('Einen großen Kredit aufnehmen und einen teuren Dachdecker beauftragen.', 1, { kasse: -15, gem: +2 }, 'Das Dach wird dicht. Aber die Schulden drücken die Abtei für viele Jahre.'),
    D('Jonas’ Idee mit Spendenaktion und Führungen, Bernhards Eigenleistung mit Holz aus dem Klosterwald – und für den Rest einen kleinen Kredit.', 2, { kasse: +15, gem: +12, gaeste: +10 }, 'Alle tragen etwas bei. Jonas strahlt, Bernhard krempelt die Ärmel hoch, und Notker darf sein Buch behalten.'),
    D('Erst einmal abwarten. Vielleicht regnet es ja nicht so viel.', 0, { kasse: 0, gem: -8, gebet: -5 }, 'Am nächsten Sonntag tropft es auf den Altar. Abwarten ist keine Entscheidung.')], why: 'Gut beraten heißt: alle hören, die Argumente abwägen und dann verantwortlich entscheiden.' },
  beschluss: { kopf: 'Wer entscheidet?', type: 'mc', q: 'Am Ende des Rats fragt Prior Lukas: „Und wer entscheidet jetzt?“ Was sagt Kapitel 3?', opts: ['Der Abt – nachdem er alle angehört und gründlich überlegt hat.', 'Es wird abgestimmt, die Mehrheit entscheidet immer.', 'Der Prior entscheidet allein.', 'Der Bischof muss jedes Mal gefragt werden.'], a: 0, why: 'Der Abt trägt die Verantwortung und muss vor Gott Rechenschaft ablegen. Die Brüder sollen ihre Meinung sagen, aber nicht hartnäckig darauf beharren.' },
  lectio: { kopf: 'Lectio divina', type: 'order', q: 'Bruder Notker erklärt dir die geistliche Lesung. Bringe die vier Schritte in die richtige Reihenfolge.', items: ['Lectio – langsam lesen', 'Meditatio – nachdenken, wiederholen', 'Oratio – antworten, beten', 'Contemplatio – still werden, in Gott ruhen'], why: 'Man liest nicht viel, sondern wenig – das aber gründlich. Ein Mönchsvater nannte es: das Wort „wiederkäuen“ wie eine Kuh das Gras.', note: 'lectio' },
  lectioIch: { kopf: 'Lectio – probier es selbst', type: 'reflect', q: 'Lies langsam: <i>„Der HERR ist mein Hirt, nichts wird mir fehlen.“</i> (Ps 23,1). Lies den Satz noch zweimal. Welches Wort bleibt bei dir hängen?', opts: ['HERR', 'Hirt', 'nichts', 'fehlen', 'mein'] },
  arbeit: { kopf: 'Die Arbeitstafel', type: 'match', q: 'Teile die Arbeit für heute ein. Achte darauf, was jeder Bruder kann – und was ihm schwerfällt.', pairs: [['Bruder Bernhard (stark, Handwerker)', 'Dachbalken mit dem Zimmermann erneuern'], ['Novize Jonas (kennt sich mit Computern aus)', 'Spendenaktion und Webseite'], ['Bruder Pius (86, schmerzende Knie)', 'Kerzen ziehen – im Sitzen'], ['Bruder Notker (kennt jedes Buch)', 'Gäste durch die Bibliothek führen'], ['Bruder Timo (freundlich, geduldig)', 'Pforte und Gäste']], note: 'kraefte' },
  schwache: { kopf: 'Arbeit nach Kräften', type: 'mc', q: 'Warum bekommt Bruder Pius eine leichte Arbeit – und nicht gar keine?', opts: ['Er soll nicht untätig sein, aber auch nicht unter der Last zusammenbrechen.', 'Weil alte Mönche bestraft werden.', 'Damit er mehr Geld verdient.', 'Weil Arbeit im Kloster freiwillig ist.'], a: 0, why: 'So steht es in Kapitel 48. Jeder gehört dazu und trägt bei, was er kann.' },
  laden: { kopf: 'Entscheidung: Der Klosterladen', type: 'decide', q: 'Cellerar Ambrosius will mit dem Klosterladen mehr Geld für das Dach verdienen. Welches Angebot wählst du?', opts: [
    D('„Mönchs-Wunderlikör – heilt alles!“ für 49 € die Flasche.', 0, { kasse: +10, gaeste: -15 }, 'Erst kaufen viele. Dann schreibt die Zeitung über „falsche Heilsversprechen aus dem Kloster“.'),
    D('Kerzen aus dem eigenen Bienenwachs und Honig aus dem Garten – zu einem fairen Preis, etwas günstiger als im Geschäft.', 2, { kasse: +8, gaeste: +10, gem: +5 }, 'Die Gäste lieben die Kerzen von Bruder Pius. Ehrliche Ware spricht sich herum.'),
    D('Billige Souvenirs mit Mönchsbild aus dem Ausland – teuer weiterverkauft.', 0, { kasse: +6, gaeste: -8, gem: -5 }, 'Bruder Bernhard schüttelt den Kopf: „Das hat mit uns nichts zu tun.“')], why: 'Ehrlichkeit und Maß gelten auch beim Geld. Was im Kloster entsteht, soll für die Menschen gut sein.' },
  rb57: { kopf: 'Kapitel 57', type: 'mc', q: 'Was verlangt Benedikt von den Mönchen, die ihre Waren verkaufen?', opts: ['Etwas billiger zu verkaufen als andere, damit kein Geiz aufkommt – damit in allem Gott verherrlicht werde.', 'Möglichst teuer zu verkaufen, das Kloster braucht Geld.', 'Gar nichts zu verkaufen.', 'Nur an Adlige zu verkaufen.'], a: 0, why: '„Ut in omnibus glorificetur Deus“ – abgekürzt UIOGD – steht bis heute über vielen Benediktinerklöstern.', note: 'rb57' },
  jonasfehler: { kopf: 'Entscheidung: Jonas hat einen Fehler gemacht', type: 'decide', q: 'Ambrosius berichtet: Jonas war nachts heimlich im Gästehaus, hat stundenlang am Handy gesurft und die Vigil verschlafen. „Bestraf ihn vor allen!“, fordert Ambrosius. Was tust du?', opts: [
    D('Ihn beim Mittagessen vor allen bloßstellen, damit es alle lernen.', 0, { gem: -12 }, 'Jonas schämt sich zutiefst und redet den ganzen Tag mit niemandem. Er denkt ans Gehen.'),
    D('Unter vier Augen mit ihm reden, nach dem Grund fragen und einen erfahrenen Bruder bitten, ihm beizustehen.', 2, { gem: +10, gebet: +5 }, 'Jonas gibt zu: Er hatte Heimweh und hat mit seiner kranken Mutter gechattet. Bruder Notker bietet an, mit ihm zu reden.'),
    D('So tun, als hätte ich nichts gehört.', 0, { gem: -5, gebet: -5 }, 'Ambrosius ist sauer, Jonas macht weiter wie bisher. Wegschauen hilft niemandem.')], why: 'Benedikt beginnt immer mit dem Gespräch unter vier Augen (Kap. 23, vgl. Mt 18,15). Strafen ist nicht das Ziel – Heilung ist das Ziel.' },
  arzt: { kopf: 'Kapitel 27', type: 'mc', q: 'Womit vergleicht Benedikt den Abt, wenn es um Brüder geht, die Fehler gemacht haben?', opts: ['mit einem weisen Arzt', 'mit einem strengen Richter', 'mit einem Polizisten', 'mit einem Feldherrn'], a: 0, why: 'Der Arzt will heilen, nicht bestrafen. Benedikt schickt sogar „Senpekten“ – ältere, weise Brüder –, die den Betroffenen trösten.', note: 'arzt' },
  streit: { kopf: 'Entscheidung: Streit im Refektorium', type: 'decide', q: 'Notker und Bernhard streiten laut: Das Hämmern auf dem Dach stört die Stille im Skriptorium. Bernhard: „Soll es lieber reinregnen?“ Wie schlichtest du?', opts: [
    D('Bernhard verbieten zu hämmern. Die Stille geht vor.', 0, { gem: -8, kasse: -5 }, 'Das Dach bleibt undicht, Bernhard fühlt sich ungerecht behandelt.'),
    D('Beide anhören und eine Lösung finden: Gehämmert wird nachmittags, wenn Notker Führungen macht – und beide reichen sich noch heute die Hand.', 2, { gem: +12, gebet: +3 }, 'Vor dem Abendessen sieht man die beiden zusammen im Kreuzgang. Bernhard bringt Notker sogar einen Apfel.'),
    D('Notker sagen, er solle sich nicht so anstellen.', 0, { gem: -8 }, 'Notker zieht sich gekränkt zurück. Der Streit schwelt weiter.')], why: 'In Kapitel 4 steht: Nach einem Streit noch vor Sonnenuntergang Frieden schließen.', note: 'versoehnung' },
  portion: { kopf: 'Entscheidung: Doppelte Portion?', type: 'decide', q: 'Bernhard hat den ganzen Vormittag Balken geschleppt. Er bittet um eine größere Portion. Ambrosius sagt: „Regel ist Regel – alle bekommen gleich viel.“ Du entscheidest:', opts: [
    D('Bernhard bekommt diesmal mehr. Wer schwer arbeitet, braucht mehr Kraft.', 2, { gem: +5 }, 'Bernhard bedankt sich. Ambrosius schaut nach: Tatsächlich, das steht so in Kapitel 39!'),
    D('Nein. Alle bekommen genau gleich viel, egal wie hart sie arbeiten.', 1, { gem: -3 }, 'Gerecht gemeint, aber Benedikt war hier großzügiger als Ambrosius.'),
    D('Alle bekommen ab heute doppelte Portionen.', 0, { kasse: -8, gebet: -3 }, 'Das ist das Gegenteil von Maß halten.')], why: 'Der Abt darf etwas hinzufügen, wenn die Arbeit größer war – aber ohne Unmäßigkeit (Kap. 39).', note: 'zulage' },
  demut: { kopf: 'Die Tischlesung: Kapitel 7', type: 'mc', q: 'Prior Lukas liest bei Tisch das längste Kapitel der Regel vor: über die Demut. Mit welchem Bild beschreibt Benedikt die Demut?', opts: ['mit der Himmelsleiter Jakobs: durch Demut hinauf, durch Hochmut hinab', 'mit einem Berg, auf dem nur einer Platz hat', 'mit einem Wettlauf um den ersten Platz', 'mit einer Waage voller Gold'], a: 0, why: 'Jakob sah im Traum eine Leiter, auf der Engel auf- und niederstiegen (Gen 28,12).', note: 'demut' },
  demut2: { kopf: 'Stufen der Demut', type: 'multi', q: 'Welche Haltungen gehören zu Benedikts Stufen der Demut? Wähle alle richtigen.', opts: [['Gott immer vor Augen haben', true], ['nicht nur den eigenen Willen durchsetzen', true], ['in schwierigen Situationen geduldig bleiben', true], ['eigene Fehler ehrlich bekennen', true], ['sich für besser halten als die anderen', false], ['immer das letzte Wort haben', false]], why: 'Demut heißt nicht, sich klein zu machen. Es heißt, sich selbst realistisch zu sehen – vor Gott und den Menschen.' },
  kraemer: { kopf: 'Entscheidung: Ein Mann an der Pforte', type: 'decide', q: 'An der Pforte steht Herr Krämer. Er ist wohnungslos, friert und hat seit gestern nichts gegessen. Bruder Timo fragt dich, was er tun soll.', opts: [
    D('Ihm 5 € geben und ihn freundlich in die Stadt schicken.', 0, { gaeste: -8 }, 'Herr Krämer geht. Timo schaut dir nachdenklich hinterher.'),
    D('Ihn hereinbitten: eine warme Mahlzeit, eine Decke, ein Bett im Gästehaus – und ein Gespräch.', 2, { gaeste: +12, gem: +5, kasse: -2 }, 'Timo strahlt: „So hat es Benedikt gemeint!“'),
    D('Die Polizei rufen. Man weiß ja nie.', 0, { gaeste: -15, gem: -5 }, 'Herr Krämer läuft davon, bevor jemand kommt.')], why: 'Gerade bei Armen und Fremden soll man besonders sorgfältig sein, denn in ihnen wird Christus aufgenommen (Kap. 53).' },
  haende: { kopf: 'Ein alter Brauch', type: 'mc', q: 'Herr Krämer sitzt im Gästehaus. Was tut der Abt laut Regel bei der Aufnahme von Gästen?', opts: ['Er gießt ihnen Wasser über die Hände; mit der Gemeinschaft wäscht er ihnen die Füße.', 'Er lässt sich von den Gästen bedienen.', 'Er kontrolliert ihren Ausweis.', 'Er schickt sie gleich zur Arbeit.'], a: 0, why: 'Wie Jesus beim letzten Abendmahl (Joh 13) wird der Gast geehrt. Der Abt isst außerdem gemeinsam mit den Gästen (Kap. 56).', note: 'rb53' },
  oblaten: { kopf: 'Herr Maier ist Oblate', type: 'multi', q: 'Herr Maier – vor 20 Jahren der gestresste Manager – ist heute Oblate der Abtei. Was stimmt über Oblaten? Wähle alle richtigen Aussagen.', opts: [['Sie sind Laien mit Familie und Beruf.', true], ['Sie leben die Regel Benedikts in ihrem Alltag.', true], ['Sie sind einem bestimmten Kloster verbunden.', true], ['Nach einem Probejahr geben sie ein Versprechen ab.', true], ['Sie legen die Gelübde der Ehelosigkeit ab.', false], ['Sie müssen im Kloster wohnen.', false]], why: 'Das Wort kommt von lat. „oblatus“ – der Dargebrachte. Viele Klöster haben heute eine Oblatengemeinschaft.', note: 'oblaten' },
  finanz: { kopf: 'Das Interview, Frage 1', type: 'multi', q: 'Frau Lehmann vom „Tauber-Boten“ fragt: „Wovon lebt ein Kloster heute?“ Wähle alle Antworten, die stimmen.', opts: [['Gästehaus und Seminare', true], ['Schulen und Internate', true], ['Landwirtschaft und Werkstätten', true], ['Klosterladen und Spenden', true], ['Jeder Mönch bekommt vom Staat ein Gehalt.', false], ['Die Mönche verkaufen Ablassbriefe.', false]], why: 'Klöster finanzieren sich überwiegend selbst. Ablassbriefe wurden schon im 16. Jahrhundert abgeschafft.', note: 'finanzen' },
  nachwuchs: { kopf: 'Entscheidung: Die schwierige Frage', type: 'decide', q: 'Frau Lehmann: „In vielen Klöstern gibt es kaum noch junge Mönche. Ist das Klosterleben am Ende?“ Was antwortest du?', opts: [
    D('„Alles bestens bei uns, wir haben keine Probleme.“', 0, { gaeste: -8 }, 'Frau Lehmann zieht die Augenbraue hoch. Das glaubt dir niemand.'),
    D('„Ja, es treten weniger ein. Aber viele Menschen suchen Stille – als Gäste, Oblaten oder im Kloster auf Zeit. Wir öffnen uns und bleiben ein Ort des Gebets.“', 2, { gaeste: +12, gebet: +5 }, 'Am nächsten Tag steht in der Zeitung: „Ehrlich und voller Hoffnung – der neue Abt von Taubenbrunn.“'),
    D('„Die Jugend von heute interessiert sich eben für nichts mehr.“', 0, { gaeste: -12, gem: -5 }, 'Jonas hört das im Flur – und ist gekränkt.')], why: 'Ehrlichkeit und Hoffnung schließen sich nicht aus. Klöster verändern sich seit 1.500 Jahren.', note: 'nachwuchs' },
  kranke: { kopf: 'Kapitel 36', type: 'mc', q: 'Warum soll die Sorge für die Kranken „vor und über allem“ stehen?', opts: ['Weil man in ihnen Christus dient: „Ich war krank und ihr habt mich besucht“ (Mt 25,36).', 'Weil Kranke dem Kloster Geld bringen.', 'Weil Kranke keine Gebete mehr beten müssen.', 'Weil der Infirmar sonst nichts zu tun hätte.'], a: 0, why: 'Klöster waren über Jahrhunderte die Krankenhäuser Europas. Die Krankenstube heißt Infirmarium.', note: 'rb36' },
  alte: { kopf: 'Kapitel 37', type: 'mc', q: 'Bruder Konrad ist 95. Was sagt die Regel über alte Menschen?', opts: ['Man soll ihnen mit Rücksicht und Güte begegnen; sie dürfen z. B. früher essen.', 'Sie müssen genauso hart arbeiten wie alle.', 'Sie müssen ins Altersheim umziehen.', 'Sie dürfen nicht mehr mitbeten.'], a: 0, why: 'Benedikt verlangt nichts Unmenschliches – die Regel passt sich dem Menschen an.', note: 'rb37' },
  jonas: { kopf: 'Entscheidung: Jonas will gehen', type: 'decide', q: 'Jonas sitzt mit gepacktem Rucksack auf seinem Bett. „Ich weiß nicht, ob ich hierher gehöre. Vielleicht gehe ich morgen.“ Was sagst du?', opts: [
    D('„Du hast dich verpflichtet. Du bleibst!“', 0, { gem: -10 }, 'Jonas schweigt. Wer unter Druck bleibt, bleibt nicht aus Liebe.'),
    D('„Dann geh doch. Wir brauchen nur Leute, die sich sicher sind.“', 0, { gem: -12 }, 'Jonas ist verletzt. Benedikt wollte prüfen, nicht abweisen.'),
    D('„Dafür ist das Noviziat da: zum Prüfen. Lass dir Zeit, rede mit deinem Novizenmeister – du bist frei, so oder so.“', 2, { gem: +12, gebet: +5 }, 'Jonas atmet auf und packt den Rucksack wieder aus. „Danke. Ich bleibe – erst einmal.“')], why: 'Die Regel sagt dem Novizen: Wenn du sie halten kannst, tritt ein; wenn nicht, geh in Freiheit (Kap. 58).' },
  rb58: { kopf: 'Kapitel 58', type: 'mc', q: 'Wie oft wird einem Novizen im Noviziat die ganze Regel vorgelesen?', opts: ['dreimal – nach zwei, nach sechs und nach weiteren vier Monaten', 'nur einmal am ersten Tag', 'jeden Tag', 'nie – er muss sie selbst lesen'], a: 0, why: 'Benedikt will prüfen, „ob der Novize wirklich Gott sucht“ – und dass er weiß, worauf er sich einlässt.', note: 'rb58' },
  f1: { kopf: 'Rechenschaft 1/8', type: 'mc', q: 'Was bedeutet der Ring des Abtes?', opts: ['Treue zur Gemeinschaft', 'Reichtum der Abtei', 'Herrschaft über das Land', 'Verlobung mit dem Bischof'], a: 0 },
  f2: { kopf: 'Rechenschaft 2/8', type: 'mc', q: 'Welches Amt verwaltet Vorräte, Küche und Finanzen?', opts: ['der Cellerar', 'der Kantor', 'der Infirmar', 'der Gastmeister'], a: 0 },
  f3: { kopf: 'Rechenschaft 3/8', type: 'mc', q: 'Welche Reihenfolge hat die Lectio divina?', opts: ['lesen – nachdenken – beten – in Gott ruhen', 'beten – lesen – schlafen – arbeiten', 'nachdenken – lesen – singen – essen', 'lesen – abschreiben – verkaufen – beten'], a: 0 },
  f4: { kopf: 'Rechenschaft 4/8', type: 'mc', q: 'Was bedeutet das Benediktiner-Motto „UIOGD“?', opts: ['Damit in allem Gott verherrlicht werde', 'Unser Kloster ist das größte Deutschlands', 'Bete und arbeite', 'Friede sei mit dir'], a: 0 },
  f5: { kopf: 'Rechenschaft 5/8', type: 'mc', q: 'Wie geht der Abt laut Regel zuerst mit einem Bruder um, der einen Fehler gemacht hat?', opts: ['Er ermahnt ihn unter vier Augen.', 'Er bestraft ihn vor allen.', 'Er schickt ihn sofort weg.', 'Er schreibt ihn in die Zeitung.'], a: 0 },
  f6: { kopf: 'Rechenschaft 6/8', type: 'mc', q: 'Was sind Oblaten?', opts: ['Laien, die einem Kloster verbunden sind und die Regel im Alltag leben', 'Mönche mit besonders strengen Gelübden', 'Bischöfe im Ruhestand', 'Hostien für die Messe'], a: 0, why: 'Achtung, Verwechslungsgefahr: Die „Oblate“ als dünne Waffel kommt vom selben lateinischen Wort – „das Dargebrachte“.' },
  f7: { kopf: 'Rechenschaft 7/8', type: 'mc', q: 'Was geschah 1803 mit vielen Klöstern – auch mit Bronnbach?', opts: ['Sie wurden bei der Säkularisation aufgehoben.', 'Sie wurden zu Bahnhöfen umgebaut.', 'Sie bekamen neue Glocken.', 'Sie wurden vom Papst geschlossen.'], a: 0 },
  f8: { kopf: 'Rechenschaft 8/8', type: 'mc', q: 'Was soll der Abt laut Kapitel 64 vor allem?', opts: ['mehr nützen als herrschen', 'möglichst viel bestimmen', 'reich werden', 'nie Fehler zugeben'], a: 0, note: 'rb64' },
  reflexion: { kopf: 'Zum Schluss: deine Meinung', type: 'reflect', q: 'Du warst einen Tag lang Abt. Was ist für dich das Wichtigste an einer guten Leitung – in einem Kloster, einer Klasse oder einem Team?', opts: ['Allen zuhören, auch den Jüngsten', 'Selbst ein Vorbild sein', 'Gerecht sein, aber auf jeden Einzelnen eingehen', 'Fehler verzeihen und neu anfangen lassen', 'Für die Schwachen sorgen', 'Mutig entscheiden und Verantwortung tragen'] }
};

/* ================= Erzählung ================= */
const STORY = {
  seiteKopf: 'Abtssiegel erhalten!', seitenTab: 'Abtssiegel', seiteLeer: n => `Siegel ${n}: noch nicht erhalten`,
  fortschrittText: G => G.seiten.length + '/7',
  playerLook: (G, L) => ({ kind: 'robe', robe: '#1e1a18', style: L.style, hair: L.hair, skin: L.skin, beard: L.beard, kreuz: true, stab: !!G.flags.stab }),
  hudExtra(G) { const w = G.werte || {}; ['gem', 'gebet', 'kasse', 'gaeste'].forEach(k => { const e = document.getElementById('w_' + k); if (e) { e.style.width = (w[k] || 0) + '%'; e.parentNode.title = FXNAME[k] + ': ' + (w[k] || 0) + ' von 100'; } }); },
  speakers: {
    ich: { name: 'Du (Abt)', col: '#ffffff' }, erz: { name: '', col: '#f3e6c4' },
    altabt: { name: 'Altabt Bonifatius', col: '#e6b3ff' }, lukas: { name: 'Prior Lukas', col: '#8fe3a0' }, notker: { name: 'Bruder Notker', col: '#8ecbff' },
    ambrosius: { name: 'Cellerar Ambrosius', col: '#ffa07a' }, bernhard: { name: 'Bruder Bernhard', col: '#ffcf6a' }, jonas: { name: 'Novize Jonas', col: '#a0f0c0' },
    timo: { name: 'Bruder Timo', col: '#d0e8ff' }, pius: { name: 'Bruder Pius', col: '#e0d8c8' }, konrad: { name: 'Bruder Konrad', col: '#f6c86a' },
    maier: { name: 'Herr Maier', col: '#ff9fbf' }, lehmann: { name: 'Frau Lehmann', col: '#ffb0a0' }, kraemer: { name: 'Herr Krämer', col: '#c8c0a8' }, moench: { name: 'Mönch', col: '#d8d0c0' }
  },
  kapitel: {
    1: { clock: '05:15', titel: 'Der neue Abt', text: 'Zwanzig Jahre sind vergangen, seit du als Gast „Kloster auf Zeit“ gemacht hast. Du bist geblieben – und gestern hat dich die Gemeinschaft der Abtei Taubenbrunn zum Abt gewählt. Heute ist dein erster Tag. Und gleich musst du das Zeichen zur Vigil geben …' },
    2: { clock: '07:00', bell: 2, titel: 'Der Rat der Brüder', text: 'Nach der Vigil und der Laudes versammelt sich die Gemeinschaft im Kapitelsaal. Eine schwierige Frage wartet: Das Kirchendach ist undicht.' },
    3: { clock: '09:00', bell: 2, titel: 'Lesen und Arbeiten', text: 'Benedikt plant jeden Tag Zeiten für die geistliche Lesung und für die Arbeit ein. Heute musst du die Arbeit gerecht verteilen – und den Klosterladen in Ordnung bringen.' },
    4: { clock: '12:00', bell: 3, titel: 'Der weise Arzt', text: 'Mittagszeit. Doch im Refektorium ist es alles andere als still. Ein Fehler, ein Streit und eine hungrige Frage warten auf dich.' },
    5: { clock: '14:00', bell: 2, titel: 'Gäste wie Christus', text: 'An der Pforte und im Gästehaus ist viel los: ein Mann ohne Wohnung, ein alter Bekannter und eine Journalistin mit unbequemen Fragen.' },
    6: { clock: '16:00', bell: 2, titel: 'Sorge um die Schwachen', text: 'Bruder Konrad liegt krank in der Krankenstube. Und Novize Jonas hat seinen Rucksack gepackt.' },
    7: { clock: '18:00', bell: 4, titel: 'Rechenschaft', text: 'Die Glocken rufen zur Vesper. Altabt Bonifatius wartet in der Kirche. Ein Abt muss Rechenschaft ablegen – vor Gott und vor seiner Gemeinschaft.' }
  },
  daylight(G) { const h = parseInt(G.clock), m = parseInt(G.clock.slice(3)), t = h + m / 60; return t < 6.5 ? 'dawn' : t < 17.5 ? 'day' : t < 19.5 ? 'eve' : 'night'; },
  nope() { return ['Das funktioniert so nicht.', 'Hm. Nein.', 'Auch ein Abt kann nicht alles.', 'Benedikt würde sagen: alles mit Maß – und mit Sinn.'][Math.random() * 4 | 0]; },
  cantTake() { return ['Das gehört der Gemeinschaft. Auch dem Abt gehört hier nichts allein.', 'Das bleibt, wo es ist.', 'Kein Privateigentum – das gilt auch für mich.'][Math.random() * 3 | 0]; },
  planRooms: [
    { id: 'kirche', n: '1', x: 4, y: 4, w: 42, h: 20 }, { id: 'glockenturm', n: '2', x: 47, y: 4, w: 13, h: 20 },
    { id: 'dormitorium', n: '3', x: 62, y: 4, w: 16, h: 15 }, { id: 'infirmarium', n: '4', x: 80, y: 4, w: 16, h: 15 },
    { id: 'kapitelsaal', n: '5', x: 4, y: 27, w: 18, h: 14 }, { id: 'abtei', n: '6', x: 4, y: 43, w: 18, h: 13 },
    { id: 'kreuzgang', n: '7', x: 24, y: 27, w: 36, h: 32 }, { id: 'skriptorium', n: '8', x: 62, y: 22, w: 34, h: 15 },
    { id: 'hof', n: '9', x: 62, y: 40, w: 34, h: 22 }, { id: 'refektorium', n: '10', x: 24, y: 62, w: 22, h: 14 },
    { id: 'kueche', n: '11', x: 48, y: 62, w: 12, h: 14 }, { id: 'garten', n: '12', x: 4, y: 59, w: 18, h: 18 },
    { id: 'gaestehaus', n: '13', x: 62, y: 65, w: 34, h: 14 }, { id: 'wirtschaftshof', n: '14', x: 4, y: 80, w: 56, h: 15 },
    { id: 'pforte', n: '15', x: 62, y: 82, w: 34, h: 13 }
  ],
  ziele(G) {
    const f = G.flags, s = n => G.seiten.includes(n), q = id => !!G.answered[id];
    const Z = {
      1: [{ t: 'Mit Altabt Bonifatius sprechen', ok: q('insignien') }, { t: 'Den Abtsstab nehmen', ok: f.stab }, { t: 'Den Turmschlüssel holen', ok: f.schluessel }, { t: 'Im Glockenturm das Zeichen zur Vigil geben', ok: f.gelaeutet }, { t: 'Die Vigil in der Kirche eröffnen', ok: q('zuspaet') }, { t: 'Zurück zu Altabt Bonifatius', ok: s(1) }],
      2: [{ t: 'Im Kapitelsaal mit Prior Lukas sprechen', ok: f.protokoll }, { t: 'Cellerar Ambrosius anhören', ok: f.rat_ambrosius }, { t: 'Bruder Notker anhören (Skriptorium)', ok: f.rat_notker }, { t: 'Bruder Bernhard anhören (Wirtschaftshof)', ok: f.rat_bernhard }, { t: 'Novize Jonas anhören (Garten)', ok: f.rat_jonas }, { t: 'Im Kapitelsaal entscheiden', ok: s(2) }],
      3: [{ t: 'Lectio divina mit Bruder Notker', ok: q('lectio') }, { t: 'Mit Bruder Pius im Kreuzgang sprechen', ok: f.piusGehoert }, { t: 'Die Arbeit an der Tafel einteilen', ok: q('arbeit') }, { t: 'Den Klosterladen im Gästehaus ordnen', ok: q('rb57') }],
      4: [{ t: 'Mit Jonas über seinen Fehler sprechen', ok: q('jonasfehler') }, { t: 'Den Streit zwischen Notker und Bernhard schlichten', ok: q('streit') }, { t: 'Über Bernhards Portion entscheiden', ok: q('portion') }, { t: 'Der Tischlesung von Prior Lukas zuhören', ok: q('demut2') }],
      5: [{ t: 'Entscheiden, was mit Herrn Krämer geschieht', ok: q('kraemer') }, { t: 'Herrn Krämer Suppe und Decke bringen', ok: f.kraemerVersorgt }, { t: 'Mit Herrn Maier sprechen (Gästehaus)', ok: q('oblaten') }, { t: 'Das Interview mit Frau Lehmann geben', ok: q('nachwuchs') }],
      6: [{ t: 'Bruder Konrad in der Krankenstube besuchen', ok: f.konradBesucht }, { t: 'Salbeitee für Konrad kochen und bringen', ok: f.teeGegeben }, { t: 'Mit Jonas im Dormitorium sprechen', ok: q('jonas') }],
      7: [{ t: 'In der Kirche mit Altabt Bonifatius sprechen', ok: f.pruefung }, { t: 'Vesper und Komplet', ok: G.done }]
    };
    return Z[G.chapter] || [];
  },
  tipp(G) {
    const f = G.flags, q = id => !!G.answered[id];
    switch (G.chapter) {
      case 1: if (!q('insignien')) return 'Rede mit Altabt Bonifatius hier in deinem Abtszimmer.'; if (!f.stab) return 'Dein Abtsstab hängt an der Wand neben dem Bild. Nimm ihn.'; if (!f.schluessel) return 'Am Schlüsselbrett neben dem Stab hängt der Turmschlüssel.'; if (!f.gelaeutet) return 'Die Tür zum Glockenturm ist im Klosterhof, rechts neben dem Kirchenportal. Dort das Seil benutzen.'; if (!q('zuspaet')) return 'Geh in die Kirche und rede mit Prior Lukas.'; return 'Geh zurück ins Abtszimmer (über Kreuzgang und Kapitelsaal) und rede mit Altabt Bonifatius.';
      case 2: if (!f.protokoll) return 'Rede im Kapitelsaal mit Prior Lukas.'; { const m = []; if (!f.rat_ambrosius) m.push('Ambrosius (Kapitelsaal)'); if (!f.rat_notker) m.push('Notker (Skriptorium)'); if (!f.rat_bernhard) m.push('Bernhard (Wirtschaftshof)'); if (!f.rat_jonas) m.push('Jonas (Garten)'); if (m.length) return 'Hör noch an: ' + m.join(', ') + '.'; } return 'Alle sind gehört. Rede im Kapitelsaal mit Prior Lukas und entscheide.';
      case 3: if (!q('lectio')) return 'Geh ins Skriptorium und rede mit Bruder Notker.'; if (!has('kreide') && !q('arbeit')) return 'Für die Arbeitstafel brauchst du Kreide – frag Bruder Notker.'; if (!f.piusGehoert) return 'Rede im Kreuzgang mit Bruder Pius.'; if (!q('arbeit')) return 'Benutze die Kreide mit der Arbeitstafel im Kreuzgang.'; return 'Geh ins Gästehaus zu Cellerar Ambrosius und dem Klosterladen.';
      case 4: if (!q('jonasfehler')) return 'Rede im Refektorium mit Ambrosius oder Jonas.'; if (!q('streit')) return 'Rede mit Notker oder Bernhard.'; if (!q('portion')) return 'Rede noch einmal mit Bruder Bernhard.'; return 'Rede mit Prior Lukas auf der Kanzel.';
      case 5: if (!q('kraemer')) return 'Geh zur Pforte und rede mit Bruder Timo.'; if (!f.kraemerVersorgt) { if (!has('suppe') && !has('schale') && !f.suppeGegeben) return 'Hol in der Küche bei Ambrosius eine Schale.'; if (has('schale')) return 'Benutze die Schale mit dem Kessel in der Küche.'; if (!has('decke') && !f.deckeGegeben) return 'Im Gästehaus liegt eine Wolldecke in der Truhe.'; return 'Gib Herrn Krämer an der Pforte Suppe und Decke.'; } if (!q('oblaten')) return 'Rede im Gästehaus mit Herrn Maier.'; return 'Rede im Gästehaus mit Frau Lehmann.';
      case 6: if (!f.konradBesucht) return 'Die Krankenstube erreichst du über das Dormitorium (Tür mit dem roten Kreuz).'; if (!f.teeGegeben) { if (!has('salbei') && !has('salbeitee')) return 'Pflück Salbei im Kräutergarten (graugrünes Beet).'; if (has('salbei')) return 'Benutze den Salbei mit dem Kessel in der Küche.'; return 'Gib Bruder Konrad den Salbeitee.'; } return 'Rede im Dormitorium mit Jonas.';
      case 7: return 'Geh in die Kirche und rede mit Altabt Bonifatius.';
    }
    return '';
  },
  async check() {
    const G = E.G, s = n => G.seiten.includes(n);
    for (let n = 1; n <= 6; n++) if (G.chapter === n && s(n)) await chapter(n + 1);
  }
};

/* ================= Hilfen für Räume ================= */
const ab = n => G => G.chapter < n ? ['', 'Jetzt ist erst das Gebet dran. Zuerst das Zeichen zur Vigil geben!', 'Erst muss der Rat der Brüder beraten.', 'Das hat bis nach der Arbeitszeit Zeit.', 'Nach dem Mittagessen!', 'Erst kommen die Gäste.', 'Später.'][n - 1] || 'Später.' : null;
const bottomExit = (to, name, x, y, dir) => ({ id: 'aus_' + to, name, x: 110, y: 140, w: 100, h: 10, exit: [to, x, y, dir], walk: [160, 146] });
const doors = id => (g) => { if (EXTRA_DOORS[id]) EXTRA_DOORS[id](painter(g)); };
function drawAltabt(g, x, y, talk, fr) { drawPerson(g, x, y, LOOK.altabt, 0, -1, talk && (fr >> 3) % 2 === 0); const p = painter(g); p.r(x - 11, y - 22, 2, 22, PAL.wd3); p.r(x - 12, y - 23, 4, 2, PAL.wd4); }

/* ================= Räume ================= */
const ROOMS = {
  abtei: {
    name: 'Abtszimmer', walk: { x1: 50, x2: 300, y1: 128, y2: 146 }, start: [210, 138],
    spots: [
      { id: 'tuer', name: 'Tür zum Kapitelsaal', x: 290, y: 60, w: 26, h: 44, walk: [296, 136], exit: ['kapitelsaal', 290, 136, -1], desc: 'Die Tür führt in den Kapitelsaal.' },
      { id: 'stab', name: 'Abtsstab', x: 172, y: 2, w: 18, h: 60, walk: [180, 132], when: G => !G.flags.stab, desc: 'Der Abtsstab. Oben ist er gebogen wie ein Hirtenstab.',
        nimm: async () => { if (!E.G.answered.insignien) return say('altabt', 'Warte – weißt du denn, was der Stab bedeutet? Frag mich erst.'); F.stab = 1; SFX.blip(); await ich('Der Stab ist schwerer, als er aussieht. Ein Hirte, der die Herde führt … und nicht vor ihr herrennt.'); } },
      { id: 'brett', name: 'Schlüsselbrett', x: 194, y: 18, w: 30, h: 18, walk: [210, 132], desc: 'Ein Schlüsselbrett. Am mittleren Haken hängt ein großer Schlüssel: „Glockenturm“.',
        nimm: async () => { if (F.schluessel) return ich('Den Turmschlüssel habe ich schon.'); F.schluessel = 1; give('schluessel'); await ich('Der Schlüssel zum Glockenturm. Der Abt ist dafür verantwortlich, dass das Zeichen zum Gebet pünktlich gegeben wird.'); note('rb47'); } },
      { id: 'regel', name: 'Die Regel', x: 10, y: 92, w: 32, h: 18, walk: [56, 134], desc: 'Die alte Regel-Handschrift – vollständig, seit du vor zwanzig Jahren die sieben Seiten gefunden hast.', benutze: async () => { await ich('Die alte Regel. Ich erinnere mich an jede Seite, die ich damals gesucht habe … Vorne steht: „Höre, mein Kind …“'); } },
      { id: 'kassenbuch', name: 'Kassenbuch', x: 102, y: 80, w: 26, h: 12, walk: [114, 132], desc: 'Das Kassenbuch der Abtei.', benutze: async () => { const k = (E.G.werte || {}).kasse; await ich(`Im Kassenbuch steht der Stand der Kasse. Mein Werte-Balken „Kasse“ zeigt gerade ${k} von 100.`); } },
      { id: 'laptop', name: 'Laptop', x: 136, y: 78, w: 24, h: 14, walk: [146, 132], desc: '84 ungelesene E-Mails. Auch ein Abt hat Büroarbeit.', benutze: 'Später. Benedikt sagt: Dem Gottesdienst soll nichts vorgezogen werden – auch keine E-Mails.' },
      { id: 'bild', name: 'Bild', x: 130, y: 14, w: 30, h: 22, noWalk: true, desc: 'Ein Bild von Altabt Bonifatius aus jüngeren Jahren.' },
      { id: 'fenster', name: 'Fenster', x: 236, y: 12, w: 44, h: 46, noWalk: true, desc: 'Vom Fenster aus sieht man den Klosterhof.' },
      { id: 'regal', name: 'Bücherregal', x: 8, y: 4, w: 66, h: 56, desc: 'Bücher über die Regel, Kirchengeschichte – und ein Ratgeber: „Gut leiten“.' }
    ],
    npcs: [
      { id: 'altabt', name: 'Altabt Bonifatius', x: 236, y: 134, box: [224, 94, 20, 40], when: G => G.chapter === 1, draw: (g, G, fr, talk) => drawAltabt(g, 236, 134, talk, fr),
        schau: 'Altabt Bonifatius. Mit 90 Jahren hat er sein Amt abgegeben. Er stützt sich auf einen Stock.',
        rede: async () => {
          if (E.G.seiten.includes(1)) return say('altabt', 'Geh nur, die Brüder warten im Kapitelsaal.');
          if (F.vigilFertig) return siegel1();
          if (!F.altabtBegruesst) {
            F.altabtBegruesst = 1;
            await say('altabt', ['Guten Morgen, Vater Abt! Ungewohnt, nicht wahr? Gestern hat dich die Gemeinschaft gewählt – mit großer Mehrheit.', 'Vor zwanzig Jahren hast du als junger Gast die sieben Seiten unserer Regel gesucht. Heute trägst du die Verantwortung für die ganze Abtei.']);
            await quiz('wahl');
          }
          for (;;) {
            const c = await choice([
              { t: 'Was muss ein Abt eigentlich tun?', v: 'rb2', seen: G => G.answered.rb2 },
              { t: 'Was bedeuten Stab, Kreuz und Ring?', v: 'ins', seen: G => G.answered.insignien },
              { t: 'Warum ausgerechnet ich?', v: 'warum' },
              { t: 'Was soll ich als Erstes tun?', v: 'erst' },
              { t: 'Danke, ich gehe.', v: 'bye' }
            ]);
            if (c === 'bye') return say('altabt', 'Gott segne dich.');
            if (c === 'rb2') { await say('altabt', 'Das steht in Kapitel 2 der Regel. Hör gut zu …'); await quiz('rb2'); await say('altabt', 'Und vergiss nie: Du wirst einmal Rechenschaft ablegen müssen – für jeden Einzelnen hier.'); }
            if (c === 'ins') { await say('altabt', 'Letzten Sonntag hat dich der Bischof gesegnet. Weißt du noch, was du dabei bekommen hast?'); await quiz('insignien'); await say('altabt', 'Dein Stab hängt dort an der Wand. Nimm ihn – er gehört jetzt dir. Na ja, der Gemeinschaft.'); }
            if (c === 'warum') await say('altabt', ['Weil die Brüder dir vertrauen. Benedikt sagt: Gewählt wird nicht der Älteste, sondern wer würdig lebt und weise lehrt.', 'Ich habe auch gezittert, als ich gewählt wurde. Das ist ein gutes Zeichen.']);
            if (c === 'erst') await say('altabt', ['Das Erste ist immer das Gebet. In ein paar Minuten muss jemand das Zeichen zur Vigil geben – und dafür ist der Abt verantwortlich.', 'Der Turmschlüssel hängt am Schlüsselbrett. Die Turmtür ist im Hof, neben dem Kirchenportal.']);
          }
        } }
    ]
  },

  kapitelsaal: {
    name: 'Kapitelsaal', art: 'kapitelsaal', walk: { x1: 20, x2: 300, y1: 124, y2: 146 }, start: [160, 138], under: doors('kapitelsaal'),
    spots: [
      bottomExit('kreuzgang', 'Zum Kreuzgang', 22, 128, 1),
      { id: 'abttuer', name: 'Tür zum Abtszimmer', x: 278, y: 60, w: 30, h: 40, walk: [292, 132], exit: ['abtei', 290, 136, -1], desc: 'Auf dem Schild steht „Abt“.' },
      { id: 'pult', name: 'Lesepult', x: 214, y: 92, w: 30, h: 16, desc: 'Hier wird jeden Morgen ein Kapitel der Regel vorgelesen. Heute war es Kapitel 3.' },
      { id: 'teppich', name: 'Wandteppich', x: 100, y: 22, w: 120, h: 52, noWalk: true, desc: 'Benediktiner, Zisterzienser, Franziskaner – drei Wege, ein Ziel: Gott suchen.' },
      { id: 'abtsstuhl', name: 'Abtsstuhl', x: 148, y: 66, w: 24, h: 44, desc: 'Dein Platz. Mitten unter den Brüdern, nicht über ihnen.', benutze: 'Ich sitze lieber, wenn alle da sind.' }
    ],
    npcs: [
      { id: 'lukas', name: 'Prior Lukas', x: 110, y: 134, dir: 1, o: LOOK.lukas, when: G => G.chapter === 2,
        schau: 'Prior Lukas – vor zwanzig Jahren der verschlafene Novize. Heute dein Stellvertreter.',
        rede: async () => {
          if (E.G.seiten.includes(2)) return say('lukas', 'Ich gebe den Beschluss gleich an alle weiter.');
          if (!F.protokoll) {
            F.protokoll = 1;
            await say('lukas', ['Guten Morgen, Vater Abt! Wer hätte gedacht, dass ausgerechnet der Gast, der mich damals mit kaltem Wasser geweckt hat, einmal mein Abt wird?', 'Bevor wir anfangen: Kennst du schon alle Ämter? Als Prior bin ich dein Stellvertreter – aber es gibt noch mehr.']);
            await quiz('aemter');
            note('prior');
            await say('lukas', ['Jetzt zum Problem: Das Kirchendach ist undicht. Die Reparatur kostet 80.000 €. In der Kasse sind 30.000 €.', 'Die Regel sagt in Kapitel 3: Bei wichtigen Fragen hört der Abt alle an. Hier ist das Ratsprotokoll. Hör dir die Brüder an – Ambrosius ist hier, Notker im Skriptorium, Bernhard im Wirtschaftshof und Jonas im Garten.']);
            give('protokoll');
            return;
          }
          const fehl = ['ambrosius', 'notker', 'bernhard', 'jonas'].filter(k => !F['rat_' + k]);
          if (fehl.length) return say('lukas', 'Du hast noch nicht alle angehört. Es fehlen: ' + fehl.map(k => STORY.speakers[k].name).join(', ') + '.');
          await say('lukas', 'Alle sind gehört. Die Gemeinschaft wartet auf deine Entscheidung, Vater Abt.');
          await quiz('dach');
          await quiz('beschluss');
          await say('lukas', 'Dann ist es beschlossen. Ich trage es ins Protokoll ein.');
          take('protokoll');
          await seite(2);
        } },
      { id: 'ambrosius', name: 'Cellerar Ambrosius', x: 196, y: 134, dir: -1, o: LOOK.ambrosius, when: G => G.chapter === 2,
        schau: 'Cellerar Ambrosius – er verwaltet die Finanzen. Unter dem Arm hat er ein dickes Kassenbuch.',
        rede: async () => {
          if (!F.protokoll) return say('ambrosius', 'Prior Lukas wollte dir zuerst etwas sagen.');
          if (F.rat_ambrosius) return say('ambrosius', 'Ich habe alles gesagt. Zahlen lügen nicht.');
          F.rat_ambrosius = 1;
          await say('ambrosius', ['Meine Meinung? Wir haben zu wenig Geld. Ein Sammler bietet 50.000 € für die alte Handschrift mit der goldenen Initiale.', 'Ich weiß, ich weiß – Notker wird mich dafür hassen. Aber ein Dach ist ein Dach.']);
          await ich('Notiert. Ich höre mir noch die anderen an.');
          flash('Ratsprotokoll: Ambrosius gehört');
        } }
    ]
  },

  kreuzgang: {
    name: 'Kreuzgang', walk: { x1: 14, x2: 306, y1: 124, y2: 146 }, start: [160, 140],
    under: (g, G) => { if (G.chapter < 3) return; const p = painter(g); p.r(102, 110, 2, 18, PAL.wd2); p.r(126, 110, 2, 18, PAL.wd2); p.r(96, 86, 38, 26, PAL.wd3); p.r(98, 88, 34, 22, '#2a3a2a'); if (G.answered.arbeit) for (let i = 0; i < 5; i++) { p.r(101, 91 + i * 4, 8, 1, '#e8e8e0'); p.r(112, 91 + i * 4, 16, 1, '#e8e8e0'); } else { p.r(104, 92, 22, 1, '#e8e8e0'); p.r(104, 96, 14, 1, '#888'); } },
    spots: [
      bottomExit('hof', 'Zum Klosterhof', 163, 128, 0),
      { id: 'kapteur', name: 'Kapitelsaal', x: 4, y: 64, w: 26, h: 46, walk: [22, 128], exit: ['kapitelsaal', 160, 138, 0], desc: 'Die Tür zum Kapitelsaal. Dahinter liegt auch dein Abtszimmer.' },
      { id: 'reftuer', name: 'Refektorium', x: 290, y: 64, w: 26, h: 46, walk: [298, 128], exit: ['refektorium', 30, 136, 1], desc: 'Die Tür zum Refektorium.' },
      { id: 'treppe_dorm', name: 'Treppe zum Dormitorium', x: 48, y: 68, w: 34, h: 44, walk: [64, 126], exit: ['dormitorium', 296, 134, -1], desc: 'Die Treppe nach oben zum Dormitorium und zur Krankenstube.' },
      { id: 'treppe_skr', name: 'Treppe zum Skriptorium', x: 226, y: 68, w: 46, h: 44, walk: [252, 126], exit: ['skriptorium', 260, 136, -1], desc: 'Die Treppe nach oben zum Skriptorium.' },
      { id: 'lavabo', name: 'Lavabo (Brunnen)', x: 140, y: 78, w: 40, h: 34, walk: [148, 126], desc: 'Das Lavabo. Hier wäscht sich die Gemeinschaft vor dem Essen die Hände.', benutze: 'Das Wasser ist eiskalt. Wie damals, als ich Lukas geweckt habe …' },
      { id: 'tafel', name: 'Arbeitstafel', x: 94, y: 84, w: 42, h: 44, walk: [116, 132], when: G => G.chapter >= 3, desc: 'Die Arbeitstafel. Hier steht, wer heute welche Arbeit übernimmt.',
        use: { kreide: async () => arbeitstafel() }, benutze: async () => { if (E.G.answered.arbeit) return ich('Die Arbeit ist eingeteilt.'); await ich('Zum Schreiben brauche ich Kreide.'); } }
    ],
    npcs: [
      { id: 'pius', name: 'Bruder Pius', x: 204, y: 140, dir: -1, o: LOOK.pius, when: G => G.chapter === 3,
        schau: 'Bruder Pius, 86 Jahre alt. Er geht langsam und hält sich am Geländer fest.',
        rede: async () => {
          F.piusGehoert = 1;
          await say('pius', ['Ach, Vater Abt. Entschuldige wegen heute Nacht. Meine Knie … die Treppe vom Dormitorium wird jeden Tag länger.', 'Aber meine Hände sind noch gut! Früher habe ich alle Kerzen der Abtei gezogen. Im Sitzen geht das prima.']);
        } }
    ]
  },

  hof: {
    name: 'Klosterhof', walk: { x1: 14, x2: 306, y1: 124, y2: 146 }, start: [160, 142], under: doors('hof'),
    spots: [
      { id: 'kirchtuer', name: 'Kirchenportal', x: 40, y: 66, w: 30, h: 54, walk: [55, 126], exit: ['kirche', 160, 140, 0], desc: 'Das Portal der Klosterkirche.' },
      { id: 'turmtuer', name: 'Tür zum Glockenturm', x: 84, y: 84, w: 20, h: 38, walk: [94, 126], exit: ['glockenturm', 286, 138, -1], desc: 'Eine kleine, schwere Tür. Darüber steht „Turm“.',
        locked: G => G.flags.schluessel ? null : 'Abgeschlossen. Den Schlüssel zum Glockenturm hat der Abt – also ich. Er hängt im Abtszimmer.' },
      { id: 'kreuzgangtor', name: 'Kreuzgang', x: 150, y: 64, w: 26, h: 44, walk: [163, 126], exit: ['kreuzgang', 160, 140, 0], desc: 'Der Weg in den Kreuzgang.' },
      { id: 'gasttuer', name: 'Gästehaus', x: 262, y: 78, w: 22, h: 42, walk: [273, 126], exit: ['gaestehaus', 40, 136, 1], desc: 'Das Gästehaus mit dem Klosterladen.' },
      { id: 'zumgarten', name: 'Weg zum Klostergarten', x: 0, y: 100, w: 18, h: 50, walk: [16, 136], exit: ['garten', 30, 138, 1], desc: 'Zum Kräutergarten.' },
      { id: 'zumhof', name: 'Weg zum Wirtschaftshof', x: 298, y: 100, w: 22, h: 50, walk: [304, 136], exit: ['wirtschaftshof', 290, 136, -1], desc: 'Zum Wirtschaftshof.' },
      bottomExit('pforte', 'Zur Pforte', 160, 128, 0),
      { id: 'brunnen', name: 'Brunnen', x: 138, y: 100, w: 44, h: 34, walk: [130, 138], desc: 'Der Brunnen im Hof.' }
    ],
    npcs: []
  },

  glockenturm: {
    name: 'Glockenturm', walk: { x1: 50, x2: 300, y1: 132, y2: 146 }, start: [286, 138],
    spots: [
      { id: 'treppe', name: 'Treppe nach unten', x: 268, y: 98, w: 34, h: 30, walk: [286, 138], exit: ['hof', 94, 128, 1], desc: 'Die Treppe zurück in den Hof.' },
      { id: 'seil', name: 'Glockenseil', x: 152, y: 60, w: 16, h: 72, walk: [170, 138], desc: 'Das Seil der großen Glocke.',
        benutze: async () => { if (F.gelaeutet && E.G.chapter > 1) return ich('Die Glocke läutet nur zu den Gebetszeiten.'); SFX.bell(4); F.gelaeutet = 1; await erz('BONG … BONG … BONG … Die große Glocke ruft durch das dunkle Taubertal.'); await ich('Das Zeichen ist gegeben. Jetzt schnell in die Kirche!'); },
        nimm: 'Ich ziehe lieber daran: „Benutze Glockenseil“.' },
      { id: 'glocken', name: 'Glocken', x: 120, y: 12, w: 80, h: 44, noWalk: true, desc: 'Die große Glocke heißt „Benedikta“. Sie ist fast 300 Jahre alt.' },
      { id: 'leiter', name: 'Leiter', x: 18, y: 30, w: 24, h: 110, desc: 'Eine Leiter hinauf zum Glockenstuhl. Da muss ich nicht hoch.' },
      { id: 'luke', name: 'Schallöffnung', x: 58, y: 12, w: 24, h: 44, noWalk: true, desc: 'Durch die Schallöffnung sieht man das Taubertal.' }
    ],
    npcs: []
  },

  kirche: {
    name: 'Klosterkirche', walk: { x1: 20, x2: 300, y1: 124, y2: 146 }, start: [160, 140],
    t: G => G.chapter >= 7 ? (G.done ? 'night' : 'eve') : STORY.daylight(G),
    spots: [
      bottomExit('hof', 'Zum Klosterhof', 55, 128, 0),
      { id: 'stundenbuch', name: 'Stundenbuch', x: 238, y: 98, w: 30, h: 16, walk: [236, 136], desc: 'Das Stundenbuch mit den Psalmen für alle Gebetszeiten.', benutze: 'Vigil, Laudes, Terz, Sext, Non, Vesper, Komplet – das kann ich auswendig.' },
      { id: 'altar', name: 'Altar', x: 116, y: 74, w: 88, h: 22, desc: 'Der Altar. Seit heute bin ich der, der hier am Sonntag den Segen spricht.' },
      { id: 'licht', name: 'Ewiges Licht', x: 216, y: 54, w: 12, h: 14, noWalk: true, desc: 'Das Ewige Licht brennt Tag und Nacht.' },
      { id: 'chorl', name: 'Chorgestühl', x: 8, y: 70, w: 86, h: 44, desc: 'Das Chorgestühl. Der Platz des Abtes ist vorne rechts.' }
    ],
    npcs: [
      { id: 'lukas', name: 'Prior Lukas', x: 120, y: 132, dir: 1, o: LOOK.lukas, when: G => G.chapter === 1,
        rede: async () => {
          if (F.vigilFertig) return say('lukas', 'Altabt Bonifatius wollte dich nach der Vigil noch sprechen – in deinem Abtszimmer.');
          if (!F.gelaeutet) return say('lukas', '(flüstert) Vater Abt, alle warten auf das Zeichen. Die Glocke! Den Schlüssel zum Turm hast du im Abtszimmer.');
          await say('lukas', '(flüstert) Alle sind da. Du stimmst den ersten Ruf an, Vater Abt.');
          await quiz('eroeffnung');
          SFX.chant();
          await erz('Die Brüder antworten im Chor. Die Psalmen der Vigil hallen durch die dunkle Kirche.');
          await quiz('zuspaet');
          F.vigilFertig = 1; F.lichter = 1; E.bgKey = '';
          await erz('Nach der Vigil und der Laudes geht die Sonne auf.');
          await say('lukas', 'Gut gemacht. Altabt Bonifatius wartet in deinem Abtszimmer auf dich.');
        } },
      { id: 'moench1', name: 'Mönch', x: 40, y: 128, dir: 1, o: LOOK.moench, when: G => G.chapter === 1 || (G.chapter >= 7 && !G.done), rede: () => say('moench', '(flüstert) Gelobt sei Jesus Christus, Vater Abt.') },
      { id: 'moench2', name: 'Bruder Pius', x: 282, y: 128, dir: -1, o: LOOK.pius, when: G => (G.chapter === 1 && G.flags.vigilFertig) || (G.chapter >= 7 && !G.done), rede: () => say('pius', 'Meine Knie, Vater Abt … aber ich bin da.') },
      { id: 'altabt', name: 'Altabt Bonifatius', x: 204, y: 130, box: [192, 90, 20, 40], when: G => G.chapter >= 7, draw: (g, G, fr, talk) => drawAltabt(g, 204, 130, talk, fr),
        rede: async () => finale() }
    ]
  },

  skriptorium: {
    name: 'Skriptorium', walk: { x1: 20, x2: 300, y1: 126, y2: 146 }, start: [260, 136], locked: ab(2),
    spots: [
      { id: 'treppe', name: 'Treppe nach unten', x: 290, y: 100, w: 30, h: 40, walk: [300, 136], exit: ['kreuzgang', 252, 128, -1], desc: 'Zurück in den Kreuzgang.' },
      { id: 'initiale', name: 'Buch mit Initiale', x: 42, y: 98, w: 42, h: 18, walk: [70, 134], desc: 'Die alte Handschrift mit dem goldenen B. Ambrosius möchte sie verkaufen …' },
      { id: 'chronik', name: 'Chronik', x: 262, y: 86, w: 36, h: 16, walk: [276, 136], desc: 'Die Chronik „Klöster im Taubertal“.', benutze: async () => chronik2() },
      { id: 'regal', name: 'Bücherregal', x: 8, y: 16, w: 76, h: 80, desc: 'Hier stehen auch die Bücher für die geistliche Lesung.' }
    ],
    npcs: [
      { id: 'notker', name: 'Bruder Notker', x: 120, y: 132, dir: 1, o: LOOK.notker, when: G => G.chapter === 2 || G.chapter === 3,
        schau: 'Bruder Notker, inzwischen 80. Seine Brille ist noch dicker geworden.',
        rede: async () => {
          if (E.G.chapter === 2) {
            if (F.rat_notker) return chronik2();
            F.rat_notker = 1;
            await say('notker', ['Die Handschrift verkaufen?! Niemals! Dieses Buch ist das Gedächtnis unserer Abtei. Mönche haben über Jahrhunderte daran geschrieben.', 'Weißt du, wie oft Klöster schon alles verloren haben? Schau in die Chronik – 1803 zum Beispiel …']);
            flash('Ratsprotokoll: Notker gehört');
            return chronik2();
          }
          if (!E.G.answered.lectio) {
            await say('notker', ['Vater Abt! Bevor du den ganzen Tag organisierst: Hast du heute schon gelesen? Nicht E-Mails – die Schrift.', 'Benedikt plant jeden Tag feste Zeiten für die geistliche Lesung ein. Wir nennen sie Lectio divina.']);
            await quiz('lectio');
            give('karte');
            await say('notker', 'Hier, eine Karte mit einem Psalmvers. Probier es gleich aus – ganz langsam.');
            await quiz('lectioIch');
            await say('notker', 'Gut. Dieses eine Wort nimmst du mit durch den Tag. Mehr braucht es nicht.');
          }
          if (!has('kreide') && !E.G.answered.arbeit) { give('kreide'); return say('notker', 'Und du willst die Arbeit einteilen? Hier ist Kreide für die Tafel im Kreuzgang. Frag vorher Bruder Pius, wie es ihm geht – er sitzt unten.'); }
          await say('notker', 'Ich führe heute Nachmittag Gäste durch die Bibliothek. Darauf freue ich mich!');
        } }
    ]
  },

  garten: {
    name: 'Kräutergarten', walk: { x1: 20, x2: 300, y1: 124, y2: 146 }, start: [30, 138], locked: ab(2),
    spots: [
      { id: 'tuer', name: 'Zum Klosterhof', x: 4, y: 62, w: 26, h: 32, walk: [22, 130], exit: ['hof', 22, 136, 1], desc: 'Zurück in den Hof.' },
      { id: 'salbei', name: 'Salbeibeet', x: 100, y: 92, w: 50, h: 18, walk: [124, 130], desc: 'Graugrüne, samtige Blätter: Salbei. Gut bei Husten und Halsweh.',
        nimm: async () => { if (E.G.chapter < 6) return ich('Den brauche ich gerade nicht.'); if (has('salbei') || has('salbeitee') || F.teeGegeben) return ich('Ich habe genug Salbei.'); give('salbei'); await ich('Ein paar Salbeiblätter für Bruder Konrad.'); } },
      { id: 'kamillebeet', name: 'Kamillenbeet', x: 40, y: 94, w: 50, h: 16, desc: 'Kamille. Damit hat vor zwanzig Jahren alles mit Herrn Maier angefangen …' },
      { id: 'bienen', name: 'Bienenkörbe', x: 198, y: 86, w: 36, h: 22, noWalk: true, desc: 'Die Bienen liefern das Wachs für die Kerzen von Bruder Pius.' },
      { id: 'eiche', name: 'Eiche', x: 236, y: 60, w: 50, h: 60, noWalk: true, desc: 'Die alte Eiche mit den Galläpfeln.' }
    ],
    npcs: [
      { id: 'jonas', name: 'Novize Jonas', x: 214, y: 140, dir: -1, o: LOOK.jonas, when: G => G.chapter === 2,
        schau: 'Novize Jonas, 22 Jahre alt. Er jätet Unkraut und summt dabei.',
        rede: async () => {
          if (F.rat_jonas) return say('jonas', 'Ich kann sofort eine Webseite für die Spendenaktion bauen!');
          F.rat_jonas = 1;
          await say('jonas', ['Ich? Du fragst mich? Ich bin doch erst seit vier Monaten hier …', 'Also … ich hätte eine Idee: Eine Spendenaktion im Internet, „Ein Dach für Taubenbrunn“. Und Führungen für Schulklassen und Touristen. Viele Leute lieben alte Klöster!']);
          await quiz('rat');
          flash('Ratsprotokoll: Jonas gehört');
        } }
    ]
  },

  wirtschaftshof: {
    name: 'Wirtschaftshof', walk: { x1: 20, x2: 300, y1: 120, y2: 146 }, start: [290, 136], locked: ab(2),
    spots: [
      { id: 'aus', name: 'Zum Klosterhof', x: 296, y: 110, w: 24, h: 40, walk: [304, 136], exit: ['hof', 296, 136, -1], desc: 'Zurück in den Hof.' },
      { id: 'werkbank', name: 'Werkbank', x: 8, y: 68, w: 60, h: 56, desc: 'Bernhards Werkbank. Daneben liegen frisch gesägte Balken.' },
      { id: 'kessel', name: 'Braukessel', x: 184, y: 84, w: 30, h: 30, desc: 'Der Braukessel. Das Klosterbier verkauft sich gut im Laden.' },
      { id: 'teich', name: 'Fischteich', x: 64, y: 124, w: 92, h: 24, desc: 'Der Klosterteich.' },
      { id: 'weinberg', name: 'Weinberg', x: 0, y: 30, w: 160, h: 34, noWalk: true, desc: 'Der Weinberg der Abtei.' }
    ],
    npcs: [
      { id: 'bernhard', name: 'Bruder Bernhard', x: 160, y: 132, dir: 1, o: LOOK.bernhard, when: G => G.chapter === 2,
        schau: 'Bruder Bernhard – grau geworden, aber immer noch stark wie ein Bär.',
        rede: async () => {
          if (F.rat_bernhard) return say('bernhard', 'Gib mir einen Zimmermann zur Seite, und das Dach ist im Frühjahr dicht.');
          F.rat_bernhard = 1;
          await say('bernhard', ['Verkaufen? Schulden? Ach was! Wir haben einen eigenen Wald. Das Holz für die Balken schlage ich selbst.', 'Mit einem Zimmermann aus Külsheim schaffe ich die Hälfte der Arbeit selbst. Ora et labora – auch auf dem Dach!']);
          flash('Ratsprotokoll: Bernhard gehört');
        } }
    ]
  },

  refektorium: {
    name: 'Refektorium', walk: { x1: 20, x2: 296, y1: 130, y2: 146 }, start: [30, 138],
    locked: ab(4),
    async enter() { F.kuecheOffen = 1; if (E.G.chapter === 4 && !F.refBegruesst) { F.refBegruesst = 1; await erz('Statt Stille hörst du laute Stimmen: Notker und Bernhard streiten. Am Tischende sitzt Jonas mit hängendem Kopf, und Ambrosius kommt mit grimmigem Gesicht auf dich zu.'); } },
    under: (g) => { const p = painter(g); p.r(40, 106, 200, 6, PAL.wd4); p.r(40, 112, 200, 3, PAL.wd2); p.r(44, 115, 4, 12, PAL.wd2); p.r(232, 115, 4, 12, PAL.wd2); [60, 100, 140, 180, 220].forEach(x => { p.r(x - 4, 103, 8, 3, PAL.st5); p.r(x + 6, 102, 3, 4, PAL.st4); }); },
    spots: [
      { id: 'aus', name: 'Zum Kreuzgang', x: 0, y: 64, w: 16, h: 80, walk: [22, 136], exit: ['kreuzgang', 296, 128, -1], desc: 'Zurück in den Kreuzgang.' },
      { id: 'kuechentuer', name: 'Küchentür', x: 294, y: 62, w: 24, h: 40, walk: [292, 134], exit: ['kueche', 30, 136, 1], desc: 'Die Tür zur Küche.' },
      { id: 'wandbild', name: 'Wandbild', x: 80, y: 20, w: 160, h: 40, noWalk: true, desc: 'Das letzte Abendmahl.' }
    ],
    npcs: [
      { id: 'ambrosius', name: 'Cellerar Ambrosius', x: 70, y: 140, dir: 1, o: LOOK.ambrosius, when: G => G.chapter === 4,
        rede: async () => { if (E.G.answered.jonasfehler) return say('ambrosius', 'Na gut. Vielleicht war ich zu streng. Ein Arzt, kein Richter … ich merk’s mir.'); await jonasFehler(); } },
      { id: 'jonas', name: 'Novize Jonas', x: 110, y: 142, dir: 1, o: LOOK.jonas, when: G => G.chapter === 4,
        schau: 'Jonas starrt auf seinen Teller.',
        rede: async () => { if (E.G.answered.jonasfehler) return say('jonas', 'Danke, dass du mit mir geredet hast und nicht über mich.'); await jonasFehler(); } },
      { id: 'notker', name: 'Bruder Notker', x: 160, y: 142, dir: 1, o: LOOK.notker, when: G => G.chapter === 4,
        rede: async () => streit() },
      { id: 'bernhard', name: 'Bruder Bernhard', x: 200, y: 142, dir: -1, o: LOOK.bernhard, when: G => G.chapter === 4,
        rede: async () => { if (!E.G.answered.streit) return streit(); if (!E.G.answered.portion) { await say('bernhard', 'Vater Abt … darf ich heute eine doppelte Portion? Ich habe den ganzen Morgen Balken geschleppt.'); await say('ambrosius', 'Regel ist Regel. Alle bekommen gleich viel!'); await quiz('portion'); return kap4Fertig(); } await say('bernhard', 'Mmh, Linsensuppe!'); } },
      { id: 'lektor', name: 'Prior Lukas', x: 270, y: 64, box: [256, 40, 28, 28], walk: [270, 136], when: G => G.chapter === 4,
        draw: (g) => drawBust(g, 270, 64, { robe: '#1e1a18', hair: '#a07838', beard: '#a07838' }),
        schau: 'Prior Lukas liest heute bei Tisch vor.',
        rede: async () => {
          if (E.G.answered.demut2) return say('lukas', '(liest weiter aus Kapitel 7)');
          if (!E.G.answered.streit || !E.G.answered.jonasfehler) return say('lukas', 'Ich beginne mit der Lesung, sobald wieder Ruhe eingekehrt ist, Vater Abt.');
          await say('lukas', ['(liest) „Brüder, die Heilige Schrift ruft uns zu: Wer sich selbst erhöht, wird erniedrigt, und wer sich selbst erniedrigt, wird erhöht …“', 'Das ist der Anfang von Kapitel 7 – dem längsten Kapitel der Regel.']);
          await quiz('demut');
          await quiz('demut2');
          await kap4Fertig();
        } }
    ]
  },

  kueche: {
    name: 'Klosterküche', walk: { x1: 20, x2: 300, y1: 126, y2: 146 }, start: [30, 136], locked: ab(4),
    spots: [
      { id: 'aus', name: 'Zum Refektorium', x: 2, y: 62, w: 24, h: 44, walk: [22, 136], exit: ['refektorium', 290, 136, -1], desc: 'Zurück ins Refektorium.' },
      { id: 'herd', name: 'Herd', x: 190, y: 26, w: 90, h: 80, desc: 'Der große Herd.' },
      { id: 'kessel', name: 'Kessel', x: 216, y: 66, w: 34, h: 22, desc: 'Ein Kessel mit kochendem Wasser, daneben ein Topf Gemüsesuppe.',
        use: {
          schale: async () => { take('schale'); give('suppe'); SFX.blip(); await ich('Eine Schale heiße Gemüsesuppe für Herrn Krämer.'); },
          salbei: async () => { take('salbei'); give('salbeitee'); SFX.blip(); await ich('Salbeiblätter in heißes Wasser … fertig ist der Salbeitee.'); }
        }, benutze: 'Ich sollte etwas mitbringen, das ich hier füllen oder aufbrühen kann.' },
      { id: 'tafel', name: 'Zeichentafel', x: 104, y: 36, w: 52, h: 36, noWalk: true, desc: 'Die alte Zeichentafel: Brot, Wasser, Salz, Fisch.' },
      { id: 'regal', name: 'Regal', x: 18, y: 16, w: 76, h: 44, desc: 'Töpfe, Krüge, Vorräte.' }
    ],
    npcs: [
      { id: 'ambrosius', name: 'Cellerar Ambrosius', x: 170, y: 134, dir: -1, o: LOOK.ambrosius, when: G => G.chapter >= 5,
        rede: async () => {
          if (E.G.chapter === 5 && E.G.answered.kraemer && !has('schale') && !has('suppe') && !F.suppeGegeben) { give('schale'); return say('ambrosius', 'Für den Mann an der Pforte? Hier ist eine Schale. Die Suppe ist im Topf am Kessel.'); }
          await say('ambrosius', 'Was darf’s sein, Vater Abt? Der Kessel kocht immer.');
        } }
    ]
  },

  gaestehaus: {
    name: 'Gästehaus & Klosterladen', walk: { x1: 30, x2: 196, y1: 124, y2: 146 }, start: [40, 136], locked: ab(3),
    under: (g, G) => { const p = painter(g); p.r(156, 112, 36, 16, PAL.wd3); p.r(156, 112, 36, 3, PAL.wd4); p.r(172, 118, 4, 3, PAL.gold2); if (!G.flags.decke) { p.r(160, 106, 28, 6, '#8a3a3a'); p.r(160, 108, 28, 1, '#c8a060'); p.r(160, 106, 28, 1, '#a04a4a'); } },
    spots: [
      { id: 'aus', name: 'Zum Klosterhof', x: 2, y: 58, w: 26, h: 42, walk: [34, 136], exit: ['hof', 273, 128, 0], desc: 'Zurück in den Hof.' },
      { id: 'laden', name: 'Klosterladen', x: 204, y: 10, w: 104, h: 110, walk: [190, 136], desc: 'Honig, Kerzen, Bücher, Klosterbier.', benutze: async () => klosterladen() },
      { id: 'truhe', name: 'Truhe', x: 154, y: 102, w: 40, h: 28, walk: [174, 136], desc: 'Eine Truhe mit Bettzeug für die Gäste.',
        nimm: async () => truhe(), benutze: async () => truhe() },
      { id: 'bild', name: 'Bild', x: 126, y: 26, w: 44, h: 26, noWalk: true, desc: '„Ora et labora et lege“ – bete, arbeite und lies.' }
    ],
    npcs: [
      { id: 'ambrosius', name: 'Cellerar Ambrosius', x: 120, y: 136, dir: 1, o: LOOK.ambrosius, when: G => G.chapter === 3,
        rede: async () => klosterladen() },
      { id: 'maier', name: 'Herr Maier', x: 100, y: 136, dir: 1, o: LOOK.maier, when: G => G.chapter === 5,
        schau: 'Herr Maier – grauhaarig und mit ruhigem Blick. Kaum wiederzuerkennen.',
        rede: async () => {
          if (E.G.answered.oblaten) return say('maier', 'Ich gehe jetzt zur Non. Seit 20 Jahren der schönste Termin meines Tages.');
          await say('maier', ['Vater Abt! Erkennst du mich? Herr Maier – der gestresste Manager mit dem Kamillentee, vor zwanzig Jahren.', 'Seitdem komme ich jeden Monat. Und seit fünfzehn Jahren bin ich Oblate eurer Abtei.']);
          await quiz('oblaten');
          await say('maier', 'Ich lebe mit meiner Familie in Würzburg. Aber die Regel begleitet mich: Morgengebet, Lesezeit, Maß halten … und das Handy bleibt beim Essen aus.');
          await kap5Fertig();
        } },
      { id: 'lehmann', name: 'Frau Lehmann', x: 60, y: 140, dir: 1, o: LOOK.lehmann, when: G => G.chapter === 5,
        schau: 'Eine Journalistin mit Notizblock und Aufnahmegerät.',
        rede: async () => {
          if (E.G.answered.nachwuchs) return say('lehmann', 'Danke für das ehrliche Gespräch, Vater Abt!');
          await say('lehmann', ['Lehmann vom „Tauber-Boten“. Ich schreibe über Klöster im Taubertal. Darf ich Ihnen ein paar Fragen stellen?', 'Erste Frage: Wovon lebt eigentlich ein Kloster heute?']);
          await quiz('finanz');
          await say('lehmann', 'Spannend. Und jetzt die schwierige Frage …');
          await quiz('nachwuchs');
          await kap5Fertig();
        } }
    ]
  },

  pforte: {
    name: 'Klosterpforte', walk: { x1: 20, x2: 300, y1: 124, y2: 146 }, start: [160, 138],
    spots: [
      { id: 'tor', name: 'Klostertor', x: 134, y: 66, w: 52, h: 54, walk: [160, 128], exit: ['hof', 160, 142, 0], desc: 'Das Tor steht offen.' },
      { id: 'bank', name: 'Bank', x: 54, y: 104, w: 34, h: 16, desc: 'Die Bank für wartende Gäste.' },
      { id: 'kirchturm', name: 'Kirchturm', x: 210, y: 0, w: 30, h: 64, noWalk: true, desc: 'Der Glockenturm. Heute Morgen habe ich dort selbst geläutet.' }
    ],
    npcs: [
      { id: 'timo', name: 'Bruder Timo', x: 240, y: 134, dir: -1, o: LOOK.timo, when: G => G.chapter >= 5 && !G.done,
        schau: 'Bruder Timo, Pförtner und Gastmeister. Er hat das Amt von Bruder Konrad übernommen.',
        rede: async () => {
          if (E.G.chapter !== 5) return say('timo', 'An der Pforte ist alles ruhig, Vater Abt.');
          if (!E.G.answered.kraemer) { await say('timo', ['Gut, dass du kommst, Vater Abt. Der Mann auf der Bank heißt Herr Krämer. Er hat keine Wohnung und friert.', 'Was soll ich tun?']); await quiz('kraemer'); }
          if (!F.kraemerVersorgt) return say('timo', 'Herr Krämer braucht etwas Warmes zu essen und eine Decke. Suppe gibt es bei Ambrosius in der Küche, Decken in der Truhe im Gästehaus.');
          return say('timo', 'Herr Krämer schläft heute im Gästehaus. Danke, Vater Abt.');
        } },
      { id: 'kraemer', name: 'Herr Krämer', x: 90, y: 136, dir: 1, o: LOOK.kraemer, when: G => G.chapter === 5 && !G.flags.kraemerVersorgt,
        schau: 'Ein Mann mit dünner Jacke. Er zittert vor Kälte.',
        rede: async () => { if (!E.G.answered.kraemer) return say('kraemer', 'Ich … ich will nicht stören. Ich warte nur, ob mir jemand helfen kann.'); await say('kraemer', 'Danke, dass ich bleiben darf. ' + (F.suppeGegeben ? '' : 'Etwas Warmes zu essen wäre … ') + (F.deckeGegeben ? '' : 'Und mir ist so kalt.')); },
        give: {
          suppe: async () => { take('suppe'); F.suppeGegeben = 1; await say('kraemer', 'Oh … danke. Das tut gut.'); await kraemerFertig(); },
          decke: async () => { take('decke'); F.deckeGegeben = 1; await say('kraemer', 'Endlich warm. Danke!'); await kraemerFertig(); },
          schale: () => say('kraemer', 'Die Schale ist ja leer …')
        } }
    ]
  },

  dormitorium: {
    name: 'Dormitorium', walk: { x1: 20, x2: 300, y1: 130, y2: 146 }, start: [290, 136], under: doors('dormitorium'),
    spots: [
      { id: 'treppe', name: 'Treppe nach unten', x: 288, y: 90, w: 30, h: 26, walk: [296, 136], exit: ['kreuzgang', 64, 128, 1], desc: 'Zurück in den Kreuzgang.' },
      { id: 'kranktuer', name: 'Tür zur Krankenstube', x: 196, y: 46, w: 26, h: 54, walk: [209, 134], exit: ['infirmarium', 296, 136, -1], desc: 'Eine Tür mit einem roten Kreuz: das Infirmarium, die Krankenstube.',
        locked: G => G.chapter < 6 ? 'Der Infirmar bittet um Ruhe – Bruder Konrad schläft. Ich schaue später nach ihm.' : null },
      { id: 'fenster', name: 'Fenster', x: 138, y: 22, w: 44, h: 48, noWalk: true, desc: 'Blick auf die Kirche – und auf das undichte Dach.' },
      { id: 'betten', name: 'Betten', x: 220, y: 104, w: 70, h: 28, desc: 'Heute haben die jungen Brüder eigene Zellen. Hier schlafen nur noch wenige.' }
    ],
    npcs: [
      { id: 'jonas', name: 'Novize Jonas', x: 150, y: 140, dir: -1, o: LOOK.jonas, when: G => G.chapter === 6,
        draw: (g, G, fr, talk) => { const p = painter(g); if (!G.answered.jonas) { p.r(120, 128, 14, 12, '#3a5a3a'); p.r(122, 126, 10, 3, '#2a4a2a'); } drawPerson(g, 150, 140, LOOK.jonas, 0, -1, talk && (fr >> 3) % 2 === 0); },
        schau: 'Jonas. Neben ihm steht ein gepackter Rucksack.',
        rede: async () => {
          if (E.G.answered.jonas) return say('jonas', 'Ich habe meinen Rucksack ausgepackt. Erst einmal.');
          await say('jonas', ['Vater Abt … ich muss dir etwas sagen. Seit heute Mittag denke ich nach. Vielleicht gehöre ich nicht hierher.', 'Ich vermisse meine Familie. Und manchmal frage ich mich, ob Gott mich wirklich hier haben will.']);
          await quiz('jonas');
          await say('jonas', 'Wie war das bei dir damals im Noviziat?');
          await quiz('rb58');
          await ich('Mir wurde die Regel dreimal vorgelesen. Und dreimal habe ich gedacht: Kann ich das? Bei der Profess haben wir dann gesungen: „Nimm mich auf, Herr, nach deinem Wort, und ich werde leben.“');
          note('suscipe');
          await kap6Fertig();
        } }
    ]
  },

  infirmarium: {
    name: 'Krankenstube (Infirmarium)', walk: { x1: 100, x2: 300, y1: 130, y2: 146 }, start: [290, 136], locked: G => G.chapter < 6 ? 'Später.' : null,
    async enter(first) { if (first) { note('rb36'); await erz('Es riecht nach Kräutern. Im Bett am Fenster liegt Bruder Konrad, der alte Pförtner. Er hustet.'); } },
    spots: [
      { id: 'tuer', name: 'Tür zum Dormitorium', x: 294, y: 60, w: 24, h: 42, walk: [296, 136], exit: ['dormitorium', 209, 134, 1], desc: 'Zurück ins Dormitorium.' },
      { id: 'schrank', name: 'Arzneischrank', x: 220, y: 24, w: 70, h: 70, noWalk: true, desc: 'Fläschchen und Tiegel mit Kräutern. Aber gegen Husten hilft am besten frischer Salbeitee.' },
      { id: 'kreuz', name: 'Kreuz', x: 52, y: 18, w: 18, h: 22, noWalk: true, desc: '„Ich war krank und ihr habt mich besucht“ (Mt 25,36).' }
    ],
    npcs: [
      { id: 'konrad', name: 'Bruder Konrad', x: 40, y: 112, box: [14, 98, 80, 22], walk: [110, 136],
        draw: (g, G, fr, talk) => { const p = painter(g); p.r(20, 100, 12, 10, '#e8e8e8'); p.r(21, 102, 10, 8, PAL.sk); p.px(23, 105, PAL.ink); p.px(27, 105, PAL.ink); p.r(22, 108, 8, 3, '#e8e8e8'); if (talk && (fr >> 3) % 2 === 0) p.r(25, 109, 2, 1, PAL.red); },
        schau: 'Bruder Konrad, 95 Jahre alt. Er lächelt schwach.',
        rede: async () => {
          if (!F.konradBesucht) {
            F.konradBesucht = 1;
            await say('konrad', ['Na sowas – der Abt persönlich! Weißt du noch? Vor zwanzig Jahren habe ich dich an der Pforte ins Kloster-ABC geprüft.', 'Seit 72 Jahren lebe ich in diesem Kloster. Stabilitas, du weißt schon. *hust* … Nur dieser Husten will nicht weggehen.']);
            await quiz('kranke');
            await quiz('alte');
            return say('konrad', 'Weißt du, was jetzt gut wäre? Ein Salbeitee wie früher. *hust*');
          }
          if (!F.teeGegeben) return say('konrad', 'Ein Salbeitee … Salbei wächst im Kräutergarten. *hust*');
          await say('konrad', 'Danke, Vater Abt. Ich bete heute Abend für dich – von hier aus.');
        },
        give: { salbeitee: async () => { take('salbeitee'); F.teeGegeben = 1; await erz('Konrad trinkt langsam. Seine Augen leuchten.'); await say('konrad', ['Ahh … wie früher. Danke.', 'Weißt du, warum Benedikt sagt, die Kranken stehen über allem? Weil man hier merkt, worauf es ankommt. Nicht auf Leistung. Auf Liebe.']); await kap6Fertig(); }, salbei: () => say('konrad', 'Roh? Lieber als Tee, mein Sohn. *hust*') } }
    ]
  }
};

/* ================= Abläufe ================= */
async function siegel1() {
  await say('altabt', ['Ich habe die Glocke gehört – pünktlich auf die Minute. Und Lukas hat mir erzählt, wie du mit Bruder Pius umgegangen bist.', 'Weißt du, was das Wichtigste an deinem Amt ist? Es steht in Kapitel 2. Ich schenke dir das erste Siegel deines Tages.']);
  await seite(1);
  await say('altabt', 'Jetzt geh in den Kapitelsaal. Die Brüder warten – und sie haben ein großes Problem mitgebracht.');
}
async function chronik2() {
  await erz('„… Im Jahre 1803 wurden durch die Säkularisation fast alle Klöster in Deutschland aufgehoben. Bronnbach fiel an die Fürsten von Löwenstein-Wertheim-Rosenberg, die darin unter anderem eine Brauerei betrieben. Der letzte Bronnbacher Mönch starb 1859. Seit 1986 gehört die Anlage dem Main-Tauber-Kreis …“');
  if (!E.G.answered.saekularisation) await quiz('saekularisation');
  await erz('„… In seiner Blütezeit lebten in Bronnbach neben den Mönchen zahlreiche Konversen, die die großen Klosterhöfe bewirtschafteten.“');
  if (!E.G.answered.konversen) await quiz('konversen');
  if (E.G.chapter === 2) await say('notker', 'Siehst du? Klöster können alles verlieren. Was wir bewahren können, sollten wir bewahren. Das ist meine Meinung.');
}
async function arbeitstafel() {
  if (E.G.answered.arbeit) return ich('Die Arbeit ist schon eingeteilt.');
  if (!F.piusGehoert) return ich('Bevor ich einteile, sollte ich mit Bruder Pius sprechen. Ich will wissen, was er sich zutraut.');
  await quiz('arbeit');
  await quiz('schwache');
  take('kreide');
  await ich('So. Jeder trägt bei, was er kann.');
  await kap3Fertig();
}
async function klosterladen() {
  if (E.G.chapter !== 3) return ich('Honig, Kerzen, Bücher und Klosterbier. Alles aus eigener Herstellung.');
  if (E.G.answered.rb57) return say('ambrosius', 'Die Kerzen von Bruder Pius sind schon fast ausverkauft!');
  await say('ambrosius', 'Vater Abt, für das Dach brauchen wir Geld. Ich habe drei Angebote für den Laden. Entscheide du.');
  await quiz('laden');
  await quiz('rb57');
  await say('ambrosius', 'UIOGD … das steht ja sogar über unserem Ladeneingang. Hab ich nie drauf geachtet.');
  await kap3Fertig();
}
async function kap3Fertig() {
  if (!E.G.answered.arbeit || !E.G.answered.rb57 || E.G.seiten.includes(3)) return;
  await erz('Die Arbeitszeit endet. Überall wird gearbeitet – jeder nach seinen Kräften.');
  await seite(3);
}
async function jonasFehler() {
  await say('ambrosius', ['Vater Abt, das muss bestraft werden! Jonas war heute Nacht heimlich im Gästehaus, hat stundenlang am Handy gehangen und dann die Vigil verschlafen.', 'Bestraf ihn vor allen, damit es alle lernen!']);
  await say('jonas', '(leise) Es tut mir leid …');
  await quiz('jonasfehler');
  await quiz('arzt');
}
async function streit() {
  if (E.G.answered.streit) return say('notker', 'Wir haben uns vertragen. Bernhard hämmert nachmittags, wenn ich Führungen mache.');
  await say('notker', 'Vater Abt! Jeden Morgen dieses Hämmern! Im Skriptorium versteht man sein eigenes Gebet nicht mehr!');
  await say('bernhard', 'Und was ist dir lieber? Hämmern oder Regen auf deinen alten Büchern?');
  await quiz('streit');
  if (!E.G.answered.portion) { await say('bernhard', 'Ach, und Vater Abt … darf ich heute eine doppelte Portion? Ich habe den ganzen Morgen Balken geschleppt.'); await say('ambrosius', 'Regel ist Regel. Alle bekommen gleich viel!'); await quiz('portion'); }
  await kap4Fertig();
}
async function kap4Fertig() {
  const a = E.G.answered;
  if (!a.jonasfehler || !a.streit || !a.portion || !a.demut2 || E.G.seiten.includes(4)) return;
  await erz('Nach dem Dankgebet ist das Refektorium wieder still. Jonas lächelt zum ersten Mal an diesem Tag.');
  await seite(4);
}
async function truhe() {
  if (F.decke) return ich('Die Truhe ist leer. Die Decke habe ich schon.');
  if (E.G.chapter !== 5 || !E.G.answered.kraemer) return ich('Bettzeug für die Gäste. Gerade brauche ich nichts davon.');
  F.decke = 1; give('decke'); await ich('Eine dicke Wolldecke für Herrn Krämer.');
}
async function kraemerFertig() {
  if (!F.suppeGegeben || !F.deckeGegeben || F.kraemerVersorgt) return;
  F.kraemerVersorgt = 1;
  await erz('Du begleitest Herrn Krämer ins Gästehaus. Wie es die Regel vorsieht, gießt du ihm Wasser über die Hände. Er schaut dich verwundert an.');
  await say('kraemer', 'Warum machen Sie das? Sie sind doch der Chef hier.');
  await quiz('haende');
  await ich('Weil in jedem Gast Christus zu uns kommt. Auch – gerade – in Ihnen.');
  await kap5Fertig();
}
async function kap5Fertig() {
  const a = E.G.answered;
  if (!F.kraemerVersorgt || !a.oblaten || !a.nachwuchs || E.G.seiten.includes(5)) return;
  await erz('Am Abend isst du mit den Gästen – mit Herrn Maier, Frau Lehmann und Herrn Krämer – an einem Tisch. So steht es in Kapitel 56.');
  await seite(5);
}
async function kap6Fertig() {
  if (!F.teeGegeben || !E.G.answered.jonas || E.G.seiten.includes(6)) return;
  await erz('Jonas besucht am Abend Bruder Konrad in der Krankenstube. Die beiden lachen zusammen – der Älteste und der Jüngste der Abtei.');
  await seite(6);
}
async function finale() {
  if (E.G.done) return say('altabt', 'Gute Nacht, Vater Abt. Jetzt beginnt das große Schweigen.');
  if (E.G.seiten.length < 6) return say('altabt', 'Es ist noch einiges zu tun. Schau in dein Klosterbuch.');
  await say('altabt', ['Da bist du ja. Dein erster Tag ist fast vorbei.', 'Benedikt sagt: Der Abt muss einmal Rechenschaft ablegen. Fangen wir heute im Kleinen an. Ich frage dich, was du heute gelernt hast.']);
  for (const id of ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8']) await quiz(id);
  F.pruefung = 1;
  await quiz('reflexion');
  await say('altabt', ['Dann merke dir noch das vorletzte Kapitel der Regel: Einander in Achtung zuvorkommen, Schwächen geduldig ertragen – und Christus überhaupt nichts vorziehen.', 'Und dieses Siegel ist das letzte für heute. Es ist das wichtigste.']);
  note('rb72');
  await seite(7);
  SFX.bell(3); SFX.chant();
  await erz('Die Vesper beginnt. Nach dem Abendessen folgt die Komplet. Am Ende tritt der Abt vor die Gemeinschaft und spricht den Segen über alle.');
  setClock('20:15'); E.G.done = true; E.bgKey = '';
  await ich('„Eine ruhige Nacht und ein gutes Ende gewähre uns der allmächtige Herr.“');
  await erz('Dann beginnt das große Schweigen. Draußen leuchten die Sterne über dem Taubertal.');
  autosave('Spiel beendet');
  await urkunde();
}
function rang(pct) { return pct >= 90 ? 'Ein Abt nach dem Herzen Benedikts' : pct >= 75 ? 'Ein weiser Hirte' : pct >= 60 ? 'Ein guter Vater der Gemeinschaft' : pct >= 40 ? 'Ein Abt, der noch lernt' : 'Ein Abt am Anfang'; }
function stil(w) {
  const b = Object.entries(w).sort((a, b) => b[1] - a[1]);
  const low = b[b.length - 1];
  const t = { gem: 'die Gemeinschaft', gebet: 'das geistliche Leben', kasse: 'die Finanzen', gaeste: 'die Gäste' };
  return `Am stärksten war heute <b>${t[b[0][0]]}</b>. Im Blick behalten solltest du <b>${t[low[0]]}</b>.`;
}
async function urkunde() {
  const p = punkte(), m = maxPunkte(), pct = Math.round(p / m * 100), w = E.G.werte || {};
  const name = (NET.S && NET.S.benutzer) || 'Gast';
  const bar = (k) => `<div class="wz"><span>${FXNAME[k]}</span><i><b style="width:${w[k] || 0}%"></b></i><em>${w[k] || 0}</em></div>`;
  const html = `<div class="karte urkunde" id="urkundeDruck"><div class="kopf">Abtei Taubenbrunn · Teil 2 „Der Abt“ · Lerngruppe 9 Religion · Pater-Alois-Grimm-Schule Külsheim</div><h2>Urkunde</h2><p>Hiermit wird bestätigt, dass</p><p class="name">${esc(name)}${NET.S && NET.S.klasse ? ' (' + esc(NET.S.klasse) + ')' : ''}</p><p>einen Tag lang die Abtei Taubenbrunn als Abt nach der Regel des heiligen Benedikt geleitet und Rechenschaft abgelegt hat.</p><div class="werte"><div><b>${p}</b> von ${m}<br>Weisheitspunkte</div><div><b>${pct} %</b><br>Ergebnis</div><div><b>${Math.round(E.G.playtime / 60)} Min.</b><br>Spielzeit</div></div><div class="werteliste">${['gem', 'gebet', 'kasse', 'gaeste'].map(bar).join('')}</div><p class="klein">${stil(w)}</p><p class="rang">Ehrentitel: <b>${rang(pct)}</b></p><p class="klein">„Mehr nützen als herrschen“ (Regel Kap. 64) · ${new Date().toLocaleDateString('de-DE')}</p><p class="klein">Spiel entwickelt von Thorsten von Plotho-Kettner, Religionslehrer an der PAGS Külsheim</p></div>`;
  return new Promise(res => {
    const o = $('karte'); o.innerHTML = html + '<div class="knoepfe"><button class="btn" id="urkDruck">🖨 Drucken / als PDF</button><button class="btn gross" id="karteOk">Fertig</button></div>'; o.classList.add('show');
    $('urkDruck').onclick = () => window.print();
    $('karteOk').onclick = () => { o.classList.remove('show'); res(); };
  });
}
