/* Abtei Taubenbrunn – Geschichte, Räume, Figuren, Rätsel und Merkwissen
   Inhalte nach der Unterrichtsreihe „Leben im Kloster“ (Religion Kl. 9, PAGS Külsheim) */
'use strict';

/* ================= Figuren ================= */
const LOOK = {
  konrad: { robe: '#25211e', style: 'glatze', hair: '#d8d8d8', beard: '#d8d8d8' },
  abt: { robe: '#1e1a18', style: 'tonsur', hair: '#a0a0a0', beard: '#a0a0a0', kreuz: true },
  lukas: { robe: '#2e2a28', style: 'kurz', hair: '#c8a050' },
  notker: { robe: '#25211e', style: 'tonsur', hair: '#5a4030', glasses: true },
  bjung: { robe: '#6b5a48', style: 'kurz', hair: '#3a2a1a', beard: '#3a2a1a' },
  balt: { robe: '#25211e', style: 'tonsur', hair: '#d0d0d0', beard: '#d0d0d0', kreuz: true },
  ambrosius: { robe: '#25211e', scap: '#e8e0d0', style: 'glatze', hair: '#6a4a2a' },
  scholastika: { robe: '#1a1818', style: 'schleier', veil: '#1a1818', coif: '#f1ece0' },
  bernhard: { robe: '#25211e', scap: '#6b4226', style: 'tonsur', hair: '#b0482a', beard: '#b0482a' },
  maier: { kind: 'suit', shirt: '#3a4a6a', pants: '#3a4a6a', style: 'kurz', hair: '#3a3a3a', glasses: true },
  franz: { robe: '#6b4a2a', cord: '#e8dcc0', style: 'tonsur', hair: '#3a2a1a', beard: '#3a2a1a' },
  maria: { robe: '#efe9dc', scap: '#1a1818', style: 'schleier', veil: '#1a1818', coif: '#f1ece0' },
  anselm: { robe: '#25211e', style: 'kurz', hair: '#2a2a2a' },
  moench: { robe: '#25211e', style: 'tonsur', hair: '#6a5a4a' },
  lektor: { robe: '#25211e', style: 'tonsur', hair: '#8a7a6a', glasses: true }
};

/* ================= Gegenstände ================= */
const ITEMS = {
  plan: { name: 'Klosterplan', desc: 'Ein Plan der Abtei. Tippe oben auf 🗺, um ihn zu öffnen.', use: () => openPlan() },
  kutte: { name: 'Kutte', desc: 'Eine schwarze Gäste-Kutte. Wer in die Klausur will, sollte sie anziehen.', use: async () => { F.kutteAn = true; take('kutte'); SFX.blip(); await ich('So. Die Kutte kratzt ein bisschen – aber jetzt sehe ich aus wie ein echtes Klostermitglied.'); note('habit'); } },
  krug: { name: 'Leerer Krug', desc: 'Ein leerer Tonkrug.' },
  wasserkrug: { name: 'Wasserkrug', desc: 'Ein Krug voll eiskaltem Brunnenwasser.' },
  gallaepfel: { name: 'Galläpfel', desc: 'Kleine Kugeln von den Eichenblättern. Eine Gallwespe hat sie verursacht – und man macht Tinte daraus!' },
  nagel: { name: 'Rostiger Nagel', desc: 'Ein alter, rostiger Eisennagel.' },
  lupe: { name: 'Lupe', desc: 'Bruder Notkers Lupe. Damit sieht man selbst die kleinsten Verzierungen.' },
  zeichen: { name: 'Zeichenkarte', desc: () => 'Meine Spickkarte für die Zeichensprache: Brot = Daumen und Zeigefinger formen einen Kreis. Wasser = Finger wellenförmig bewegen. Salz = mit drei Fingern streuen. Fisch = Hand wie eine Flosse schwänzeln lassen.' },
  kamille: { name: 'Kamille', desc: 'Ein Bund Kamillenblüten aus dem Klostergarten. Riecht nach Heu und Honig.' },
  tee: { name: 'Kamillentee', desc: 'Eine dampfende Tasse Kamillentee.' },
  kescher: { name: 'Kescher', desc: 'Ein Netz an einem langen Stiel – ideal zum Fischen.' },
  fisch: { name: 'Fisch', desc: 'Ein zappelnder Karpfen aus dem Klosterteich. Igitt, glitschig!' },
  brot: { name: 'Brot', desc: 'Frisches Klosterbrot.' }
};
for (let i = 1; i <= 7; i++) ITEMS['seite' + i] = { name: 'Regel-Seite ' + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][i], icon: 'seite', desc: () => { const s = SEITEN[i]; return `„${s.text}“ (${s.quelle})`; } };

const COMBOS = {
  'gallaepfel+nagel': () => ich('Galläpfel, Eisen … dazu noch Wasser – und fertig ist die Tinte? Das macht besser Bruder Notker, der kennt sich aus.'),
  'gallaepfel+wasserkrug': () => ich('Ich glaube, dafür braucht man noch etwas Eisen. Und einen Fachmann: Bruder Notker.'),
  'kamille+wasserkrug': () => ich('Kalter Kamillentee? Nein danke. Das Wasser muss heiß sein – vielleicht in der Küche?'),
  'fisch+brot': () => ich('Fischbrötchen! … Nein, Konzentration. Ich habe eine Mission.')
};

/* ================= Regel-Seiten ================= */
const SEITEN = {
  1: { ini: 'H', titel: 'Prolog – Höre!', text: 'Höre, mein Kind, auf die Weisung des Meisters und neige das Ohr deines Herzens.', quelle: 'Regel Benedikts, Prolog 1', thema: 'Auf Gott hören' },
  2: { ini: 'O', titel: 'Kapitel 6 – Vom Schweigen', text: 'Oft soll man schweigen, sogar über gute Dinge – aus Achtung vor der Stille.', quelle: 'nach Regel Benedikts, Kap. 6', thema: 'Schweigen' },
  3: { ini: 'S', titel: 'Kapitel 16 – Das Stundengebet', text: 'Siebenmal am Tag singe ich dein Lob (Ps 119,164). So beten wir zu den festen Zeiten des Tages.', quelle: 'nach Regel Benedikts, Kap. 16', thema: 'Gebet' },
  4: { ini: 'N', titel: 'Kapitel 33 – Vom Eigentum', text: 'Niemand soll etwas als Eigentum besitzen. Alles gehört allen gemeinsam.', quelle: 'nach Regel Benedikts, Kap. 33', thema: 'Armut & Gemeinschaft' },
  5: { ini: 'M', titel: 'Kapitel 48 – Von der Handarbeit', text: 'Müßiggang ist der Feind der Seele. Darum sollen die Brüder zu bestimmten Zeiten mit Handarbeit beschäftigt sein.', quelle: 'nach Regel Benedikts, Kap. 48', thema: 'Arbeit' },
  6: { ini: 'A', titel: 'Kapitel 53 – Von den Gästen', text: 'Alle Gäste, die kommen, sollen aufgenommen werden wie Christus.', quelle: 'nach Regel Benedikts, Kap. 53', thema: 'Gastfreundschaft' },
  7: { ini: 'A', titel: 'Kapitel 66 – Von der Pforte', text: 'An die Pforte des Klosters stelle man einen weisen älteren Bruder, der Auskunft geben kann.', quelle: 'nach Regel Benedikts, Kap. 66', thema: 'Die Pforte' }
};

/* ================= Merkwissen (Klosterbuch) ================= */
const NOTES = {
  kloster: { t: 'Kloster', x: 'Das Wort kommt vom lateinischen <i>claustrum</i> = abgeschlossener Ort. Im Kloster lebt eine Gemeinschaft nach festen Regeln zusammen, betet und arbeitet.' },
  klausur: { t: 'Klausur', x: 'Bereich im Kloster, der nur für die Ordensleute bestimmt ist. Gäste dürfen nicht hinein – du darfst heute als „Novize auf Zeit“ mit Kutte.' },
  abt: { t: 'Abt & Äbtissin', x: 'Das Wort Abt kommt vom aramäischen <i>abba</i> = Vater. Abt bzw. Äbtissin werden von der Gemeinschaft gewählt und leiten das Kloster. Bei wichtigen Fragen soll der Abt alle Brüder um Rat fragen (Regel Kap. 3).' },
  habit: { t: 'Habit (Kutte)', x: 'Die Ordenskleidung. Benediktiner tragen Schwarz, Zisterzienser Weiß mit schwarzem Skapulier, Franziskaner eine braune Kutte mit Strick.' },
  orden: { t: 'Orden', x: 'Eine Gemeinschaft, die nach derselben Regel lebt – z. B. Benediktiner, Zisterzienser oder Franziskaner.' },
  pforte: { t: 'Pforte & Pförtner', x: 'An der Pforte beginnt die Gastfreundschaft. Benedikt wollte dort einen weisen älteren Bruder (Regel Kap. 66).' },
  stundengebet: { t: 'Das Stundengebet', x: 'Mönche und Nonnen beten mehrmals am Tag zu festen Zeiten: Vigil, Laudes, Terz, Sext, Non, Vesper, Komplet. Grundlage ist Psalm 119,164: „Siebenmal am Tag singe ich dein Lob.“ Gebetet werden vor allem Psalmen – in einer Woche alle 150.' },
  horen: { t: 'Namen der Gebetszeiten', x: 'Vigil = Gebet in der Nacht · Laudes = Morgenlob · Terz, Sext, Non = Gebete am Vormittag, Mittag und Nachmittag · Vesper = Abendlob · Komplet = Nachtgebet. Nach der Komplet beginnt das große Schweigen.' },
  vorrang: { t: 'Nichts ist wichtiger als das Gebet', x: 'Wenn die Glocke läutet, lässt man alles liegen: „Dem Gottesdienst soll nichts vorgezogen werden“ (Regel Kap. 43).' },
  dormitorium: { t: 'Dormitorium', x: 'Der Schlafsaal. Er liegt direkt neben der Kirche, damit die Mönche nachts schnell zur Vigil kommen.' },
  eigentum: { t: 'Kein Privateigentum', x: 'Mönche besitzen nichts für sich allein. Alles gehört der Gemeinschaft; der Abt teilt zu, was jeder braucht (Regel Kap. 33 und 34).' },
  noviziat: { t: 'Der Weg ins Kloster', x: 'Kennenlernen (z. B. „Kloster auf Zeit“) → Postulat → Noviziat (Probezeit, meist ein Jahr) → zeitliche Profess (Gelübde auf Zeit) → ewige (feierliche) Profess.' },
  skriptorium: { t: 'Skriptorium', x: 'In der Schreibstube schrieben Mönche Bücher mit der Hand ab – auf Pergament aus Tierhaut, mit Eisengallustinte aus Galläpfeln und Eisen. So retteten sie antikes Wissen. Klosterschulen waren lange die wichtigsten Bildungsorte.' },
  benedikt: { t: 'Benedikt von Nursia', x: 'Geboren um 480 in Nursia (Italien), Studium in Rom, dann Einsiedler in einer Höhle bei Subiaco. Um 529 gründete er das Kloster Monte Cassino und schrieb eine Regel mit 73 Kapiteln. Seit 1964 ist er Schutzpatron Europas.' },
  einsiedler: { t: 'Einsiedler', x: 'Ein Einsiedler (Eremit) lebt allein, in Stille und Gebet. Benedikt wurde in seiner Höhle von dem Mönch Romanus mit Brot versorgt, das an einem Seil mit Glöckchen herabgelassen wurde (Legende).' },
  regel: { t: 'Die Regel Benedikts', x: 'Sie ordnet das Leben der Gemeinschaft: Gebet, Arbeit, Lesen, Essen, Schlafen. Ihr Grundton ist das Maß: genug, aber nicht zu viel. Leitwort: „Ora et labora“ – bete und arbeite.' },
  montecassino: { t: 'Monte Cassino', x: 'Benedikt baute sein Kloster um 529 auf einem Berg in Mittelitalien – dort, wo früher ein Tempel des Gottes Apollon stand. Das Kloster wurde mehrmals zerstört, zuletzt 1944 im Zweiten Weltkrieg, und wieder aufgebaut.' },
  bronnbach: { t: 'Kloster Bronnbach', x: '1151 von Zisterziensermönchen im Taubertal bei Wertheim gegründet. Die Mönche machten das Tal urbar – Landwirtschaft und Weinbau. Heute ist Bronnbach ein Kultur- und Tagungsort des Main-Tauber-Kreises.' },
  schweigen: { t: 'Schweigen & Zeichensprache', x: 'Im Kloster wird viel geschwiegen – besonders beim Essen und nach der Komplet. Damit man trotzdem um Brot oder Wasser bitten kann, gibt es eine Zeichensprache.' },
  refektorium: { t: 'Refektorium', x: 'Der Speisesaal. Alle essen gemeinsam und schweigend, ein Bruder liest vor (Tischlesung). So werden Leib und Seele genährt.' },
  mass: { t: 'Maß halten', x: 'Die Regel sagt: genug essen, aber nicht zu viel (Kap. 39/40). Auf das Fleisch vierfüßiger Tiere verzichten Mönche – außer Kranke.' },
  cellerar: { t: 'Cellerar', x: 'Der Cellerar verwaltet Vorräte und Küche. Benedikt verlangt, dass er alle Geräte so sorgfältig behandelt wie heilige Altargefäße (Kap. 31).' },
  kraeuter: { t: 'Klostermedizin', x: 'Klöster pflegten Kranke und legten Kräutergärten an: Kamille (Bauch, Entzündungen), Salbei (Hals), Ringelblume (Wunden), Lavendel (Unruhe, Schlaf), Pfefferminze (Übelkeit). Berühmt: Hildegard von Bingen (1098–1179).' },
  landwirtschaft: { t: 'Klöster & Landwirtschaft', x: 'Mönche machten Land urbar, brachten Obst- und Weinbau voran, brauten Bier und legten Fischteiche an – Fisch war an Fastentagen erlaubt.' },
  arbeit: { t: 'Ora et labora', x: '„Müßiggang ist der Feind der Seele“ (Kap. 48). Arbeit gehört zum geistlichen Leben. Mönche arbeiten heute z. B. in Schulen, Werkstätten, Landwirtschaft, Gästehaus, Verlag oder Seelsorge.' },
  gaeste: { t: 'Gastfreundschaft', x: '„Alle Gäste sollen aufgenommen werden wie Christus“ (Kap. 53), vgl. Mt 25,35. Klosterherbergen für Pilger und Arme waren Vorläufer von Hotels und Krankenhäusern.' },
  heute: { t: 'Klöster heute', x: 'Klöster betreiben Schulen, Gästehäuser („Kloster auf Zeit“), Pflege, Seelsorge, Klosterläden und Werkstätten. Viele Menschen suchen dort Ruhe und Stille. Beispiele: Abtei Münsterschwarzach, Erzabtei Beuron.' },
  zisterzienser: { t: 'Zisterzienser', x: '1098 in Cîteaux (Frankreich) gegründeter Reformorden mit strenger Auslegung der Benediktsregel und viel Handarbeit. Weißer Habit, schwarzes Skapulier. Kirchen schlicht, ohne Türme (nur Dachreiter). Bekannt: Bernhard von Clairvaux.' },
  franziskaner: { t: 'Franziskaner', x: 'Von Franz von Assisi um 1209/1210 gegründet. Bettelorden: Die Brüder leben in Armut, mitten in den Städten bei den Armen. Braune Kutte, Strick mit drei Knoten für die drei Gelübde.' },
  gelubde: { t: 'Die Gelübde', x: 'Armut (kein Eigentum), Ehelosigkeit (frei für Gott und alle Menschen), Gehorsam (auf Gott, Abt und Gemeinschaft hören). Benediktiner versprechen zusätzlich die Beständigkeit (stabilitas): ein Leben lang in ihrem Kloster.' },
  profess: { t: 'Profess', x: 'Das feierliche Ablegen der Gelübde vor der Gemeinschaft.' },
  kapitelsaal: { t: 'Kapitelsaal', x: 'Hier versammelt sich die Gemeinschaft. Jeden Tag wird ein Kapitel der Regel vorgelesen – daher der Name. Hier werden auch Entscheidungen getroffen.' },
  kreuzgang: { t: 'Kreuzgang', x: 'Überdachter Gang um einen Innenhof. Er verbindet die wichtigsten Räume (Kirche, Kapitelsaal, Refektorium …) und ist ein Ort der Stille. Am Lavabo (Brunnen) wäscht man sich vor dem Essen die Hände.' },
  plan: { t: 'Ein Kloster ist wie eine kleine Stadt', x: 'Kirche, Kreuzgang, Wohnräume, Küche, Werkstätten, Gärten, Gästehaus: Ein Kloster versorgt sich weitgehend selbst. Der St. Galler Klosterplan (um 820) zeigt ein ideales Kloster. Die Kirche ist das größte Gebäude.' }
};

/* ================= Rätsel ================= */
const QUIZ = {
  abc: { kopf: 'Das Kloster-ABC', type: 'match', q: 'Bruder Konrad lässt nur hinein, wer die wichtigsten Begriffe kennt. Tippe links einen Begriff an, dann rechts die passende Erklärung.', pairs: [['Abt', 'Leiter eines Männerklosters, von „abba“ = Vater'], ['Klausur', 'Bereich nur für die Ordensleute'], ['Novize', 'lernt das Klosterleben in einer Probezeit kennen'], ['Gelübde', 'feierliches Versprechen an Gott'], ['Orden', 'Gemeinschaft, die nach derselben Regel lebt'], ['Habit', 'Ordensgewand, auch Kutte genannt']], note: 'klausur' },
  abt: { kopf: 'Vater Abt', type: 'mc', q: 'Alle nennen ihn „Vater Abt“. Woher kommt das Wort <b>Abt</b>?', opts: ['vom aramäischen Wort „abba“ = Vater', 'vom lateinischen Wort für „Chef“', 'von „Abtei“ = großes Haus', 'von „abtreten“ = Platz machen'], a: 0, why: 'Abba ist aramäisch und heißt „Vater“. Jesus nennt Gott so. Der Abt soll für die Brüder wie ein Vater sein – und sie bei wichtigen Fragen um Rat fragen.', note: 'abt' },
  horenOrder: { kopf: 'Das Stundenbuch', type: 'order', q: 'Im Stundenbuch sind die Gebetszeiten durcheinandergeraten. Tippe sie in der Reihenfolge des Tages an – von der frühesten bis zur spätesten.', items: ['Vigil', 'Laudes', 'Terz', 'Sext', 'Non', 'Vesper', 'Komplet'], extra: ['in der Nacht', 'am Morgen', 'am Vormittag', 'am Mittag', 'am Nachmittag', 'am Abend', 'vor der Nachtruhe'], why: 'Siebenmal am Tag kommt die Gemeinschaft zum Gebet zusammen – wie es in Psalm 119,164 heißt.', note: 'stundengebet' },
  horenNamen: { kopf: 'Was bedeuten die Namen?', type: 'match', q: 'Ordne den Gebetszeiten ihre deutsche Bezeichnung zu.', pairs: [['Vigil', 'Gebet in der Nacht (Nachtwache)'], ['Laudes', 'Morgenlob'], ['Sext', 'Mittagsgebet (zur 6. Stunde)'], ['Vesper', 'Abendlob'], ['Komplet', 'Nachtgebet – danach großes Schweigen']], note: 'horen' },
  psalm: { kopf: 'Die Glocke läutet', type: 'mc', q: 'Bruder Bernhard ist mitten im Bierbrauen, da läutet die Glocke zum Gebet. Was sagt die Regel Benedikts?', opts: ['Sofort alles liegen lassen – dem Gottesdienst soll nichts vorgezogen werden.', 'Erst fertig arbeiten, dann nachkommen.', 'Wer arbeitet, muss nicht beten.', 'Er betet einfach beim Brauen mit.'], a: 0, why: 'Das Gebet hat Vorrang (Regel Kap. 43). Die festen Gebetszeiten geben dem Tag einen Rhythmus – die Arbeit soll nicht wichtiger werden als Gott.', note: 'vorrang' },
  dorm: { kopf: 'Der Blick aus dem Fenster', type: 'mc', q: 'Vom Schlafsaal aus sieht man direkt auf die Kirche. Warum liegt das <b>Dormitorium</b> gleich neben der Kirche?', opts: ['Damit die Mönche nachts schnell und pünktlich zur Vigil kommen.', 'Weil die Kirche nachts geheizt wird.', 'Damit die Glocken die Mönche nicht wecken.', 'Weil dort am wenigsten Platz für Gäste ist.'], a: 0, why: 'Die Mönche stehen mitten in der Nacht zur Vigil auf. Ein kurzer Weg – oft eine eigene „Nachttreppe“ – führt direkt in die Kirche.', note: 'dormitorium' },
  eigentum: { kopf: 'Wem gehört die Truhe?', type: 'mc', q: 'Lukas sagt: „Das ist nicht meine Truhe.“ Was besitzt ein Mönch persönlich?', opts: ['Nichts – alles gehört der Gemeinschaft, der Abt teilt zu, was jeder braucht.', 'Nur sein Handy und seine Kleidung.', 'Alles, was er vor dem Eintritt hatte.', 'Er bekommt jeden Monat Taschengeld für sich.'], a: 0, why: 'Die Regel sagt: Niemand soll etwas als Eigentum haben (Kap. 33). Jeder bekommt, was er braucht (Kap. 34) – nicht mehr und nicht weniger.', note: 'eigentum' },
  noviz: { kopf: 'Der Weg ins Kloster', type: 'order', q: 'Lukas erzählt, wie man Mönch wird. Bringe die Schritte in die richtige Reihenfolge.', items: ['Kloster kennenlernen (z. B. Kloster auf Zeit)', 'Postulat (erste Zeit in der Gemeinschaft)', 'Noviziat (Probezeit, meist 1 Jahr)', 'Zeitliche Profess (Gelübde auf Zeit)', 'Ewige Profess (Gelübde für immer)'], why: 'Niemand muss sich sofort festlegen: Die Gemeinschaft und der Novize prüfen in Ruhe, ob das Leben im Kloster passt.', note: 'noviziat' },
  pergament: { kopf: 'Das Pergament', type: 'mc', q: 'Bruder Notker spannt ein neues Blatt auf. Woraus wurde <b>Pergament</b> hergestellt?', opts: ['aus Tierhaut (z. B. von Kälbern, Schafen, Ziegen)', 'aus Papyrus-Schilf', 'aus Baumrinde', 'aus alten Kutten'], a: 0, why: 'Für eine einzige große Bibel brauchte man die Häute von Hunderten Tieren. Bücher waren deshalb unglaublich wertvoll.' },
  skript: { kopf: 'Was Europa den Schreibstuben verdankt', type: 'multi', q: 'Welche Aussagen über das Skriptorium stimmen? Wähle <b>alle</b> richtigen aus und tippe auf „Prüfen“.', opts: [['Mönche schrieben Bücher von Hand ab.', true], ['So blieben viele antike Texte erhalten.', true], ['Klosterschulen waren lange die wichtigsten Bildungsorte.', true], ['Mönche erfanden im Skriptorium den Buchdruck.', false], ['Im Skriptorium wurde laut Musik gehört.', false]], why: 'Ohne die Schreibstuben der Klöster wären viele Werke der Antike verloren. Den Buchdruck erfand um 1450 Johannes Gutenberg.', note: 'skriptorium' },
  hoehle: { kopf: 'In der Höhle', type: 'mc', q: 'Benedikt lebt hier drei Jahre ganz allein. Wie nennt man so jemanden?', opts: ['Einsiedler (Eremit)', 'Novize', 'Pilger', 'Cellerar'], a: 0, why: 'Einsiedler leben allein in Stille und Gebet. Später merkte Benedikt: Der Glaube braucht auch die Gemeinschaft.', note: 'einsiedler' },
  monte: { kopf: 'Warum eine Regel?', type: 'mc', q: 'Warum schrieb Benedikt eine Regel für seine Mönche?', opts: ['Damit die Gemeinschaft gut zusammenleben kann – mit klarer Ordnung für Gebet, Arbeit und Ruhe, mit Maß.', 'Damit die Mönche möglichst viel Geld verdienen.', 'Damit jeder Mönch tun kann, was er will.', 'Weil der Kaiser es befohlen hat.'], a: 0, why: 'Die Regel ist kein strenges Strafgesetz. Benedikt nennt sie selbst „eine kleine Regel für Anfänger“. Ihr Grundton ist das Maß.', note: 'regel' },
  benedikt: { kopf: 'Benedikts Lebensweg', type: 'gap', q: 'Fülle die Lücken. Tippe für jede Lücke das passende Wort an.', text: 'Benedikt wurde um 480 in {0} geboren. Zum Studium ging er nach {1}, doch das Leben dort gefiel ihm nicht. Deshalb lebte er drei Jahre als {2} in einer Höhle bei Subiaco. Um 529 gründete er auf dem Berg {3} ein Kloster. Für seine Mönche schrieb er eine {4} mit {5} Kapiteln. Ihr Leitwort lautet „Ora et labora“ – „Bete und {6}!“ Seit 1964 ist Benedikt der Schutzpatron {7}.',
    gaps: [{ a: 'Nursia', opts: ['Nursia', 'Assisi', 'Wertheim'] }, { a: 'Rom', opts: ['Rom', 'Paris', 'Athen'] }, { a: 'Einsiedler', opts: ['Einsiedler', 'Ritter', 'Kaufmann'] }, { a: 'Monte Cassino', opts: ['Monte Cassino', 'Golgota', 'Sinai'] }, { a: 'Regel', opts: ['Regel', 'Bibel', 'Zeitung'] }, { a: '73', opts: ['73', '10', '150'] }, { a: 'arbeite', opts: ['arbeite', 'singe', 'schlafe'] }, { a: 'Europas', opts: ['Europas', 'Italiens', 'der Bäcker'] }],
    why: 'Benedikt starb um 547. Seine Regel wurde zur Grundlage für unzählige Klöster in ganz Europa.', note: 'benedikt' },
  bronnbach: { kopf: 'Die Chronik von Bronnbach', type: 'multi', q: 'In der Chronik steht die Geschichte von <b>Kloster Bronnbach</b> bei uns im Taubertal. Welche Aussagen stimmen?', opts: [['Es wurde 1151 gegründet.', true], ['Gründer waren Zisterziensermönche.', true], ['Es liegt im Taubertal bei Wertheim.', true], ['Heute ist es ein Kultur- und Tagungsort.', true], ['Es wurde von Franz von Assisi gegründet.', false], ['Heute leben dort 200 Mönche.', false]], why: 'Die Zisterzienser machten das Taubertal urbar. Heute gehört die Anlage dem Main-Tauber-Kreis – ein Ausflug lohnt sich!', note: 'bronnbach' },
  zeichen: { kopf: 'Die Zeichentafel', type: 'match', q: 'Beim Essen wird geschwiegen. Lerne die Zeichen: Was bedeutet welches Zeichen?', pairs: [['Brot', 'Daumen und Zeigefinger formen einen Kreis'], ['Wasser', 'Finger wellenförmig bewegen'], ['Salz', 'mit drei Fingern streuen'], ['Fisch', 'Hand wie eine Flosse schwänzeln lassen']], why: 'Solche Zeichensprachen gab es in vielen Klöstern – sie halfen, die Stille zu bewahren.', note: 'schweigen' },
  zeichen2: { kopf: 'Am Tisch', type: 'mc', q: 'Du hast Durst, aber es wird geschwiegen. Welches Zeichen machst du?', opts: ['Finger wellenförmig bewegen', 'Daumen und Zeigefinger zum Kreis formen', 'Mit drei Fingern streuen', 'Laut „Wasser bitte!“ rufen'], a: 0, why: 'Wellen = Wasser. Der Kreis bedeutet Brot, das Streuen Salz.' },
  tischlesung: { kopf: 'Die Tischlesung', type: 'mc', q: 'Warum wird beim Essen geschwiegen und vorgelesen?', opts: ['Damit Leib und Seele genährt werden – man isst achtsam und hört gemeinsam zu.', 'Damit das Essen schneller geht.', 'Weil sich die Mönche nicht mögen.', 'Damit niemand merkt, dass das Essen kalt ist.'], a: 0, why: 'Das gemeinsame Essen ist fast wie ein Gottesdienst: ohne Klatsch und Tratsch, mit Zeit zum Hören.', note: 'refektorium' },
  mass: { kopf: 'Was sagt die Regel übers Essen?', type: 'mc', q: 'Bruder Ambrosius fragt: „Wie viel soll ein Mönch laut Regel essen?“', opts: ['Genug, aber nicht zu viel – Maß halten.', 'So wenig wie möglich – Hungern macht heilig.', 'So viel er will.', 'Nur Brot und Wasser.'], a: 0, why: 'Benedikt ist kein Freund von Extremen. Kranke und Schwache bekommen sogar mehr – und Fleisch.', note: 'mass' },
  kraeuter: { kopf: 'Klostermedizin', type: 'match', q: 'Schwester Scholastika zeigt dir ihre Beete. Gegen welche Beschwerden setzte die Klostermedizin die Kräuter ein?', pairs: [['Kamille', 'Bauchweh und Entzündungen'], ['Salbei', 'Halsschmerzen'], ['Ringelblume', 'Wunden heilen'], ['Lavendel', 'Unruhe und Einschlafprobleme'], ['Pfefferminze', 'Übelkeit']], why: 'Klöster waren über Jahrhunderte Orte der Krankenpflege. Klostergärten und Klosterapotheken gibt es bis heute.', note: 'kraeuter' },
  hildegard: { kopf: 'Eine berühmte Frau', type: 'mc', q: 'Wer war <b>Hildegard von Bingen</b>?', opts: ['Eine Äbtissin und Heilkundige (1098–1179)', 'Eine Königin von Frankreich', 'Die Gründerin der Franziskaner', 'Eine Erfinderin des Buchdrucks'], a: 0, why: 'Hildegard leitete ein Frauenkloster, schrieb über Heilkunde, Musik und Glauben und beriet sogar Kaiser und Päpste.' },
  labora: { kopf: 'Müßiggang', type: 'mc', q: 'Benedikt schreibt: „Müßiggang ist der Feind der Seele.“ Was meint er?', opts: ['Wer nur faulenzt, dem tut das nicht gut – Arbeit gehört zum geistlichen Leben.', 'Mönche dürfen sich nie ausruhen.', 'Arbeit ist wichtiger als Gebet.', 'Nur wer viel Geld verdient, ist ein guter Mönch.'], a: 0, why: 'Ora et labora: Gebet und Arbeit gehören zusammen und halten sich die Waage. Mittagsruhe und Lesezeit stehen ebenfalls in der Regel.', note: 'arbeit' },
  fisch: { kopf: 'Der Klosterteich', type: 'mc', q: 'Warum hatten so viele Klöster Fischteiche?', opts: ['Weil Mönche auf das Fleisch vierfüßiger Tiere verzichteten – Fisch war erlaubt, auch an Fastentagen.', 'Weil Fische leiser sind als Kühe.', 'Zum Baden im Sommer.', 'Weil Benedikt Angler war.'], a: 0, why: 'Fastentage gab es viele. Fisch war die wichtigste erlaubte Eiweißquelle – deshalb die vielen Klosterteiche.' },
  wirtschaft: { kopf: 'Die Klosterwirtschaft', type: 'multi', q: 'Was haben Klöster für die Landwirtschaft in Europa geleistet? Wähle alle richtigen Aussagen.', opts: [['Sümpfe trockengelegt und Land urbar gemacht', true], ['Obst- und Weinbau vorangebracht', true], ['Bier gebraut', true], ['Fischteiche angelegt', true], ['Traktoren erfunden', false], ['Fabriken mit Fließbändern gebaut', false]], why: 'Klöster waren Musterbetriebe: Ihr Wissen über Anbau und Zucht verbreitete sich in ganz Europa.', note: 'landwirtschaft' },
  heute: { kopf: 'Klöster heute', type: 'multi', q: 'Herr Maier will wissen, was Klöster heute machen. Wähle alle richtigen Aussagen.', opts: [['Schulen und Internate betreiben', true], ['Gästehaus, Exerzitien und „Kloster auf Zeit“ anbieten', true], ['Kranke und alte Menschen pflegen', true], ['Klosterläden mit Honig, Kerzen und Büchern führen', true], ['Ritter für Kreuzzüge ausbilden', false], ['Burgen gegen Angreifer verteidigen', false]], why: 'Viele Menschen kommen heute ins Kloster, um zur Ruhe zu kommen. Beispiele: Abtei Münsterschwarzach, Erzabtei Beuron.', note: 'heute' },
  gaeste: { kopf: 'Wie Christus', type: 'mc', q: 'Die Regel sagt: „Alle Gäste sollen aufgenommen werden wie Christus.“ Warum?', opts: ['Weil Christus in jedem Menschen begegnet: „Ich war fremd und ihr habt mich aufgenommen“ (Mt 25,35).', 'Weil Gäste viel Geld bezahlen.', 'Weil Christus heimlich im Gästehaus wohnt.', 'Weil Gäste die Arbeit der Mönche übernehmen sollen.'], a: 0, why: 'Klosterherbergen für Pilger, Kranke und Arme gelten als Vorläufer unserer Hotels und Krankenhäuser.', note: 'gaeste' },
  orden: { kopf: 'Welcher Orden?', type: 'match', q: 'Bruder Konrad hat seine Brille verlegt. Hilf ihm: Welcher Orden passt zu welcher Beschreibung?', pairs: [['Benediktiner', 'schwarzer Habit, „Ora et labora“, gegründet um 529'], ['Zisterzienser', 'weißer Habit, schwarzes Skapulier, Reform ab 1098'], ['Franziskaner', 'braune Kutte, Strick mit drei Knoten, Bettelorden']], why: 'Alle drei Orden leben nach den Gelübden – aber jeder hat seinen eigenen Schwerpunkt.', note: 'orden' },
  franz: { kopf: 'Drei Knoten', type: 'mc', q: 'Bruder Franz-Josef zeigt auf seinen Strick. Wofür stehen die <b>drei Knoten</b>?', opts: ['Armut, Ehelosigkeit, Gehorsam', 'Glaube, Liebe, Hoffnung', 'Beten, Arbeiten, Schlafen', 'Vater, Sohn und Heiliger Geist'], a: 0, why: 'Franziskaner erinnern sich bei jedem Blick auf den Strick an ihre drei Gelübde.', note: 'franziskaner' },
  zisterz: { kopf: 'Kirchen ohne Türme', type: 'mc', q: 'Schwester Maria ist Zisterzienserin – wie die Mönche, die Bronnbach gegründet haben. Was ist typisch für Zisterzienserkirchen?', opts: ['Sie sind schlicht, mit wenig Schmuck und ohne Türme (nur ein kleiner Dachreiter).', 'Sie haben besonders viele goldene Türme.', 'Sie sind immer rund.', 'Sie stehen auf Bergspitzen.'], a: 0, why: 'Nichts sollte vom Gebet ablenken. Auch die Klosterkirche in Bronnbach ist so gebaut.', note: 'zisterzienser' },
  gelubde: { kopf: 'Die Gelübde', type: 'match', q: 'Lukas legt gleich seine Gelübde ab und ist nervös. Hilf ihm: Was bedeutet welches Gelübde?', pairs: [['Armut', 'kein persönliches Eigentum – alles gehört allen'], ['Ehelosigkeit', 'keine Ehe, frei für Gott und alle Menschen'], ['Gehorsam', 'auf Gott, den Abt und die Gemeinschaft hören'], ['Beständigkeit', 'ein Leben lang im selben Kloster bleiben (Benediktiner)']], why: 'Die drei Gelübde Armut, Ehelosigkeit und Gehorsam legen alle Ordensleute ab. Die Beständigkeit (stabilitas) ist typisch für Benediktiner.', note: 'gelubde' },
  profess: { kopf: 'Das große Wort', type: 'mc', q: 'Wie nennt man das feierliche Ablegen der Gelübde?', opts: ['Profess', 'Prozession', 'Firmung', 'Prüfung'], a: 0, why: 'Bei der Profess verspricht der Novize vor der ganzen Gemeinschaft, nach der Regel zu leben.', note: 'profess' },
  kapitel: { kopf: 'Der Kapitelsaal', type: 'mc', q: 'Warum heißt dieser Raum <b>Kapitelsaal</b>?', opts: ['Weil hier jeden Tag ein Kapitel der Regel vorgelesen wird.', 'Weil hier Geld (Kapital) aufbewahrt wird.', 'Weil hier Bücher in Kapitel eingeteilt werden.', 'Weil der Abt hier „Kapitän“ heißt.'], a: 0, why: 'Im Kapitelsaal versammelt sich die Gemeinschaft, hört die Regel und berät wichtige Fragen.', note: 'kapitelsaal' },
  seiten: { kopf: 'Die Regel ist wieder vollständig', type: 'match', q: 'Der Abt prüft die sieben Seiten. Ordne jedem Satz das passende Thema zu.', pairs: [['„Höre … neige das Ohr deines Herzens.“', 'Auf Gott hören'], ['„Oft soll man schweigen …“', 'Schweigen'], ['„Siebenmal am Tag singe ich dein Lob.“', 'Gebet'], ['„Niemand soll etwas als Eigentum besitzen.“', 'Armut & Gemeinschaft'], ['„Müßiggang ist der Feind der Seele.“', 'Arbeit'], ['„Alle Gäste … wie Christus.“', 'Gastfreundschaft'], ['„An die Pforte … einen weisen älteren Bruder.“', 'Die Pforte']] },
  f1: { kopf: 'Abschlussprüfung 1/7', type: 'mc', q: 'Welcher Raum verbindet die wichtigsten Räume des Klosters miteinander?', opts: ['der Kreuzgang', 'das Dormitorium', 'der Glockenturm', 'die Pforte'], a: 0, why: 'Vom Kreuzgang aus erreicht man Kirche, Kapitelsaal, Refektorium und die Treppen nach oben.', note: 'kreuzgang' },
  f2: { kopf: 'Abschlussprüfung 2/7', type: 'mc', q: 'Wo liegt das Refektorium meistens?', opts: ['am Kreuzgang, direkt neben der Küche', 'im Glockenturm', 'außerhalb der Klostermauer', 'über der Kirche'], a: 0, why: 'Kurze Wege von der Küche zum Speisesaal – das hat schon der St. Galler Klosterplan so vorgesehen.', note: 'plan' },
  f3: { kopf: 'Abschlussprüfung 3/7', type: 'mc', q: 'Was bedeutet „Ora et labora“?', opts: ['Bete und arbeite', 'Sprich und schweige', 'Iss und trink', 'Lies und schreibe'], a: 0 },
  f4: { kopf: 'Abschlussprüfung 4/7', type: 'mc', q: 'Mit welcher Gebetszeit endet der Tag im Kloster?', opts: ['Komplet', 'Laudes', 'Vigil', 'Terz'], a: 0, why: 'Nach der Komplet beginnt das große Schweigen bis zum nächsten Morgen.' },
  f5: { kopf: 'Abschlussprüfung 5/7', type: 'mc', q: 'Wer leitet ein Frauenkloster?', opts: ['die Äbtissin', 'die Novizin', 'die Pförtnerin', 'der Bischof'], a: 0 },
  f6: { kopf: 'Abschlussprüfung 6/7', type: 'mc', q: 'Wie heißt der über 1.200 Jahre alte Plan eines idealen Klosters?', opts: ['St. Galler Klosterplan', 'Bronnbacher Stadtplan', 'Plan von Monte Cassino', 'Benediktplan'], a: 0, why: 'Der St. Galler Klosterplan entstand um 820 und zeigt: Ein Kloster ist wie eine kleine Stadt.', note: 'plan' },
  f7: { kopf: 'Abschlussprüfung 7/7', type: 'mc', q: 'Welche Aussage über Klöster heute stimmt?', opts: ['Es gibt bis heute lebendige Klöster, z. B. die Abtei Münsterschwarzach oder die Erzabtei Beuron.', 'Seit dem Mittelalter gibt es keine Mönche mehr.', 'Klöster sind heute nur noch Museen.', 'In Klöstern darf man heute nicht mehr beten.'], a: 0 },
  reflexion: { kopf: 'Zum Schluss: deine Meinung', type: 'reflect', q: 'Was aus dem Klosterleben würdest <b>du</b> am ehesten in deinen Alltag übernehmen? (Hier gibt es kein Richtig oder Falsch.)', opts: ['Feste Zeiten und eine klare Tagesstruktur', 'Bewusste Stille – zum Beispiel Handy-Pausen', 'Zeit für Gebet oder Besinnung', 'Gemeinschaft statt Einzelkämpfertum', 'Gastfreundschaft – andere willkommen heißen', 'Maß halten: genug, aber nicht zu viel', 'Ehrlich gesagt: nichts davon'] }
};

/* ================= Erzählung: Kapitel, Ziele, Tipps ================= */
const STORY = {
  speakers: {
    ich: { name: 'Du', col: '#ffffff' }, erz: { name: '', col: '#f3e6c4' },
    konrad: { name: 'Bruder Konrad', col: '#f6c86a' }, abt: { name: 'Abt Bonifatius', col: '#e6b3ff' }, lukas: { name: 'Novize Lukas', col: '#8fe3a0' },
    notker: { name: 'Bruder Notker', col: '#8ecbff' }, bjung: { name: 'Benedikt', col: '#ffe08a' }, balt: { name: 'Benedikt', col: '#ffe08a' }, romanus: { name: 'Stimme von oben', col: '#cfcfcf' },
    ambrosius: { name: 'Bruder Ambrosius', col: '#ffa07a' }, lektor: { name: 'Bruder Lektor', col: '#c8b6ff' }, moench: { name: 'Mönch', col: '#d8d0c0' },
    scholastika: { name: 'Schwester Scholastika', col: '#9ff0e0' }, bernhard: { name: 'Bruder Bernhard', col: '#ffcf6a' }, maier: { name: 'Herr Maier', col: '#ff9fbf' },
    franz: { name: 'Bruder Franz-Josef', col: '#e0b080' }, maria: { name: 'Schwester Maria', col: '#ffffff' }, anselm: { name: 'Pater Anselm', col: '#b0c8ff' }, cassius: { name: 'Kater Cassius', col: '#ffb347' }
  },
  kapitel: {
    1: { clock: '05:00', titel: 'Ankunft an der Pforte', text: 'Ein Spiel für die Lerngruppe 9 in Religion an der PAGS Külsheim. Es ist noch dunkel im Taubertal. Du stehst vor der Abtei Taubenbrunn – einem (erfundenen) Benediktinerkloster. Heute machst du „Kloster auf Zeit“: einen ganzen Tag als Novize oder Novizin. Läute an der Pforte!' },
    2: { clock: '06:00', bell: 3, titel: 'Vigil und Laudes', text: 'Die Mönche sind schon seit der Vigil wach. Um 6:30 Uhr beginnt die Laudes, das Morgenlob. Nur einer fehlt noch: Novize Lukas …' },
    3: { clock: '07:30', bell: 2, titel: 'Ora et labora – die Arbeitszeit', text: 'Nach dem Morgenlob und dem Frühstück beginnt die Arbeitszeit. Im Skriptorium wartet Bruder Notker – und vielleicht mehr als nur alte Bücher …' },
    4: { clock: '12:00', bell: 3, titel: 'Sext und Mittagessen', text: 'Mittag! Nach dem Mittagsgebet, der Sext, gehen alle ins Refektorium. Dort wird gegessen – und geschwiegen.' },
    5: { clock: '14:00', bell: 2, titel: 'Ein Kloster ist wie eine kleine Stadt', text: 'Nach der Mittagsruhe wird wieder gearbeitet: im Garten, im Wirtschaftshof, im Gästehaus. Drei Regel-Seiten fehlen hier noch!' },
    6: { clock: '16:00', bell: 2, titel: 'Orden und Gelübde', text: 'Die ersten Gäste zum Jubiläum stehen an der Pforte – aus ganz verschiedenen Orden. Und im Kapitelsaal legt Lukas heute seine Gelübde ab.' },
    7: { clock: '18:00', bell: 4, titel: 'Vesper und Komplet', text: 'Die Glocken rufen zur Vesper, dem Abendlob. Jetzt muss die Regel vollständig sein! Bring die sieben Seiten zu Abt Bonifatius in die Kirche.' }
  },
  daylight(G) { const h = parseInt(G.clock); const m = parseInt(G.clock.slice(3)); const t = h + m / 60; return t < 6.5 ? 'dawn' : t < 17.5 ? 'day' : t < 19.5 ? 'eve' : 'night'; },
  nope() { return ['Das funktioniert so nicht.', 'Hm. Nein.', 'Das bringt nichts.', 'Benedikt würde jetzt sagen: Alles mit Maß. Und mit Sinn.'][Math.random() * 4 | 0]; },
  cantTake() { return ['Das gehört der Gemeinschaft. Ich lass es lieber hier.', 'Das kann ich nicht mitnehmen.', 'Im Kloster gibt es kein Privateigentum. Also: nein.'][Math.random() * 3 | 0]; },
  planRooms: [
    { id: 'kirche', n: '1', x: 4, y: 4, w: 56, h: 20 }, { id: 'dormitorium', n: '2', x: 62, y: 4, w: 34, h: 15 },
    { id: 'kapitelsaal', n: '3', x: 4, y: 27, w: 18, h: 26 }, { id: 'kreuzgang', n: '4', x: 24, y: 27, w: 36, h: 32 },
    { id: 'skriptorium', n: '5', x: 62, y: 22, w: 34, h: 15 }, { id: 'hof', n: '6', x: 62, y: 40, w: 34, h: 22 },
    { id: 'refektorium', n: '7', x: 24, y: 62, w: 22, h: 14 }, { id: 'kueche', n: '8', x: 48, y: 62, w: 12, h: 14 },
    { id: 'garten', n: '9', x: 4, y: 56, w: 18, h: 20 }, { id: 'gaestehaus', n: '10', x: 62, y: 65, w: 34, h: 14 },
    { id: 'wirtschaftshof', n: '11', x: 4, y: 80, w: 56, h: 15 }, { id: 'pforte', n: '12', x: 62, y: 82, w: 34, h: 13 }
  ],
  ziele(G) {
    const f = G.flags, s = n => G.seiten.includes(n), q = id => !!G.answered[id];
    const Z = {
      1: [{ t: 'An der Pforte läuten', ok: f.konradDa }, { t: 'Das Kloster-ABC bei Bruder Konrad bestehen', ok: q('abc') }, { t: 'Die Kutte anziehen', ok: f.kutteAn }, { t: 'In den Klosterhof gehen', ok: f.abtMission }],
      2: [{ t: 'Einen Krug mit Wasser füllen', ok: f.krug }, { t: 'Novize Lukas im Dormitorium wecken', ok: f.lukasWach }, { t: 'Das Stundenbuch in der Kirche ordnen', ok: q('horenOrder') && q('horenNamen') }, { t: 'Mit Abt Bonifatius die Laudes beten', ok: s(3) }],
      3: [{ t: 'Bruder Notker im Skriptorium besuchen', ok: f.notkerAuftrag }, { t: 'Galläpfel, Eisen und Wasser für Tinte besorgen', ok: f.tinte }, { t: 'Die Initiale genau ansehen', ok: f.zeitreise }, { t: 'Regel-Seite von Benedikt erhalten', ok: s(1) }, { t: '(Zusatz) Die Chronik von Bronnbach lesen', ok: q('bronnbach') }],
      4: [{ t: 'Die Zeichensprache in der Küche lernen', ok: q('zeichen') }, { t: 'Im Refektorium mitessen', ok: f.gegessen }, { t: 'Der Tischlesung zuhören', ok: s(2) }],
      5: [{ t: 'Schwester Scholastika im Garten helfen', ok: q('kraeuter') }, { t: 'Kamillentee für Herrn Maier kochen', ok: f.teeGegeben }, { t: 'Regel-Seite von Herrn Maier (Gästehaus)', ok: s(6) }, { t: 'Regel-Seite von Bruder Bernhard (Wirtschaftshof)', ok: s(5) }, { t: 'Regel-Seite von Kater Cassius zurückholen', ok: s(7) }],
      6: [{ t: 'Bruder Konrad bei den Gästen helfen', ok: f.gaesteVerteilt }, { t: 'Lukas auf seine Profess vorbereiten', ok: q('gelubde') }, { t: 'Die Profess im Kapitelsaal miterleben', ok: s(4) }],
      7: [{ t: 'Die sieben Seiten zum Abt in die Kirche bringen', ok: q('seiten') }, { t: 'Die Abschlussprüfung bestehen', ok: f.pruefung }, { t: 'Vesper und Komplet', ok: G.done }]
    };
    return Z[G.chapter] || [];
  },
  tipp(G) {
    const f = G.flags, s = n => G.seiten.includes(n), q = id => !!G.answered[id];
    switch (G.chapter) {
      case 1: if (!f.konradDa) return 'Benutze den Glockenzug rechts neben dem Tor.'; if (!q('abc')) return 'Rede mit Bruder Konrad und frag, ob du hinein darfst.'; if (!f.kutteAn) return 'Wähle „Benutze“ und tippe dann im Beutel auf die Kutte.'; return 'Geh durch das offene Tor in den Klosterhof.';
      case 2: if (!f.lukasWach && !f.krug) return 'Lukas schläft tief. Vielleicht hilft kaltes Wasser? Am Brunnen im Kreuzgang steht ein Krug.'; if (!f.lukasWach && !has('wasserkrug')) return 'Benutze den leeren Krug mit dem Brunnen (Lavabo) im Kreuzgang.'; if (!f.lukasWach) return 'Benutze den Wasserkrug mit Lukas im Dormitorium (Treppe links im Kreuzgang).'; if (!q('horenOrder')) return 'In der Kirche liegt rechts auf dem Lesepult das Stundenbuch.'; return 'Rede in der Kirche mit Abt Bonifatius.';
      case 3: if (!f.notkerAuftrag) return 'Das Skriptorium erreichst du über die rechte Treppe im Kreuzgang.'; if (!f.tinte) { const fehlt = []; if (!f.gabGall) fehlt.push('Galläpfel (Eiche im Garten)'); if (!f.gabNagel) fehlt.push('Eisen (Werkbank im Wirtschaftshof)'); if (!f.gabWasser) fehlt.push('Wasser (Brunnen im Kreuzgang)'); return 'Gib Bruder Notker noch: ' + fehlt.join(', ') + '.'; } if (!f.zeitreise) return 'Benutze Notkers Lupe mit der Initiale im Buch links.'; if (G.room === 'hoehle') return 'Rede mit dem jungen Benedikt.'; if (G.room === 'montecassino') return 'Rede mit Benedikt. Danach bringt dich das leuchtende Tor zurück.'; return 'Rede noch einmal mit Bruder Notker.';
      case 4: if (!q('zeichen')) return 'Geh durchs Refektorium in die Küche (Tür rechts) und schau dir die Zeichentafel an.'; if (!f.gegessen) return 'Benutze die Zeichenkarte mit einem Mönch am Tisch im Refektorium.'; return 'Hör der Tischlesung zu: Rede mit dem Lektor auf der Kanzel.';
      case 5: if (!s(6) && !has('tee') && !has('kamille')) return 'Herr Maier im Gästehaus ist gestresst. Schwester Scholastika im Garten kennt sich mit Heilkräutern aus.'; if (has('kamille')) return 'Benutze die Kamille mit dem Kessel in der Küche.'; if (has('tee')) return 'Gib den Tee Herrn Maier im Gästehaus.'; if (!s(5)) return 'Rede mit Bruder Bernhard im Wirtschaftshof.'; if (!s(7) && !has('fisch')) return 'Kater Cassius schläft im Kreuzgang auf einer Seite. Was fressen Katzen gern? Im Wirtschaftshof gibt es einen Teich – und einen Kescher.'; return 'Gib Kater Cassius den Fisch.';
      case 6: if (!f.gaesteVerteilt) return 'An der Pforte warten Gäste. Rede mit Bruder Konrad.'; return 'Geh in den Kapitelsaal und rede mit Lukas.';
      case 7: return 'Geh in die Kirche und rede mit Abt Bonifatius.';
    }
    return '';
  },
  async check() {
    const G = E.G, f = G.flags, s = n => G.seiten.includes(n);
    if (G.chapter === 1 && f.abtMission) await chapter(2);
    if (G.chapter === 2 && s(3)) await chapter(3);
    if (G.chapter === 3 && s(1) && !ROOMS[G.room].zeit && f.zurueck) await chapter(4);
    if (G.chapter === 4 && s(2)) await chapter(5);
    if (G.chapter === 5 && s(5) && s(6) && s(7)) await chapter(6);
    if (G.chapter === 6 && s(4) && f.gaesteVerteilt) await chapter(7);
  }
};

/* ================= Räume ================= */
const kutteNoetig = G => G.flags.kutteAn ? null : 'Dahinter beginnt die Klausur. Ohne Kutte komme ich da nicht rein – das hat Bruder Konrad gesagt.';
const arbeitszeit = G => G.chapter < 3 ? 'Jetzt ist Gebetszeit, nicht Arbeitszeit. Erst kommt die Laudes!' : null;
const bottomExit = (to, name, x, y, dir) => ({ id: 'aus_' + to, name, x: 110, y: 140, w: 100, h: 10, exit: [to, x, y, dir], walk: [160, 146] });

const ROOMS = {
  /* ---------- Pforte ---------- */
  pforte: {
    name: 'Klosterpforte', walk: { x1: 20, x2: 300, y1: 124, y2: 146 }, start: [160, 138],
    async enter(first) { if (E.G.chapter === 6 && !F.gaesteGesehen) { F.gaesteGesehen = 1; await say('konrad', 'Ach, gut, dass du kommst! Die Gäste sind da – und ich finde meine Brille nicht!'); } },
    spots: [
      { id: 'tor', name: 'Klostertor', x: 134, y: 66, w: 52, h: 54, walk: [160, 128], desc: 'Ein schweres Eichentor mit Eisenbeschlägen.',
        gehe: async () => { if (!F.torOffen) return ich('Das Tor ist verschlossen. Ich sollte läuten.'); await goRoom('hof', 160, 142, 0); },
        benutze: async () => { if (!F.torOffen) return ich('Abgeschlossen. Klopfen bringt bei dem dicken Holz nichts – aber da ist ein Glockenzug.'); await goRoom('hof', 160, 142, 0); } },
      { id: 'glocke', name: 'Glockenzug', x: 190, y: 66, w: 14, h: 36, walk: [196, 128], desc: 'Ein Seil mit einem Messinggriff. Darüber hängt eine kleine Glocke.',
        benutze: async () => { SFX.bell(1); if (F.konradDa) return say('konrad', 'Ja, ja, ich bin doch schon da!'); await sleep(900); F.konradDa = 1; await erz('Schlurfende Schritte. Ein kleines Fenster im Tor öffnet sich, dann geht eine Nebentür auf.'); await say('konrad', 'Gelobt sei Jesus Christus! So früh schon auf den Beinen? Ah – du bist der Gast für „Kloster auf Zeit“!'); },
        nimm: 'Ich ziehe lieber daran. Das heißt: „Benutze Glockenzug“.' },
      { id: 'schild', name: 'Schild', x: 98, y: 84, w: 24, h: 14, desc: 'Auf dem Schild steht: „KLAUSUR – Zutritt nur für Ordensleute. Gäste melden sich bitte an der Pforte.“', schau: async () => { await ich('„KLAUSUR – Zutritt nur für Ordensleute. Gäste melden sich bitte an der Pforte.“'); note('klausur'); } },
      { id: 'inschrift', name: 'Inschrift', x: 140, y: 54, w: 40, h: 8, desc: 'Über dem Tor steht in Stein gemeißelt: „PAX“ – Friede. Das Motto der Benediktiner.' },
      { id: 'laterne', name: 'Laterne', x: 112, y: 70, w: 9, h: 13, desc: 'Eine alte Laterne. Sie leuchtet für alle, die nachts an die Pforte kommen.', nimm: 'Die Laterne bleibt hier. Hier soll niemand im Dunkeln stehen.' },
      { id: 'bank', name: 'Bank', x: 54, y: 104, w: 34, h: 16, desc: 'Eine Holzbank für wartende Gäste. Hier haben bestimmt schon viele Pilger gesessen.', benutze: 'Keine Zeit zum Sitzen. Ich bin hier, um das Klosterleben kennenzulernen!' },
      { id: 'kirchturm', name: 'Kirchturm', x: 210, y: 0, w: 30, h: 64, noWalk: true, desc: 'Der Turm der Klosterkirche. Von dort rufen die Glocken zum Gebet.' },
      { id: 'tal', name: 'Taubertal', x: 0, y: 30, w: 100, h: 40, noWalk: true, desc: 'Das Taubertal. Ein paar Kilometer weiter liegt das echte Kloster Bronnbach bei Wertheim.' }
    ],
    npcs: [
      { id: 'konrad', name: 'Bruder Konrad', x: 240, y: 134, dir: -1, o: LOOK.konrad, when: G => G.flags.konradDa,
        schau: 'Ein alter Mönch mit freundlichen Augen und einem riesigen Schlüsselbund.',
        rede: async () => {
          for (;;) {
            const c = await choice([
              { t: 'Wer bist du?', v: 'wer' },
              { t: 'Darf ich hinein?', v: 'rein', when: G => !G.answered.abc },
              { t: 'Warum sitzt ausgerechnet du an der Pforte?', v: 'pforte' },
              { t: 'Hier ist eine Regel-Seite über die Pforte!', v: 's7', when: G => G.seiten.includes(7) && !G.flags.konradS7 },
              { t: 'Ich helfe dir mit den Gästen.', v: 'gaeste', when: G => G.chapter === 6 && !G.flags.gaesteVerteilt },
              { t: 'Was ist das hier für ein Kloster?', v: 'kloster' },
              { t: 'Bis später!', v: 'bye' }
            ]);
            if (c === 'bye') { await say('konrad', 'Gott befohlen!'); return; }
            if (c === 'wer') await say('konrad', ['Ich bin Bruder Konrad, der Pförtner. Seit 52 Jahren lebe ich hier im Kloster.', 'Wer an die Pforte klopft – ob Bischof, Bettler oder Schulklasse –, den nehme ich in Empfang.']);
            if (c === 'pforte') { await say('konrad', ['Das steht schon in der Regel unseres Ordensvaters Benedikt: An die Pforte soll ein weiser älterer Bruder.', 'Ob ich weise bin, weiß ich nicht. Aber älter – das bin ich ganz sicher!']); note('pforte'); }
            if (c === 'kloster') { await say('konrad', ['Die Abtei Taubenbrunn! Wir sind Benediktiner und leben nach der Regel des heiligen Benedikt.', 'Das Wort Kloster kommt vom lateinischen „claustrum“ – ein abgeschlossener Ort. Hier lebt eine Gemeinschaft zusammen, betet und arbeitet.', 'Und heute ist ein besonderer Tag: Unsere Abtei feiert 875 Jahre!']); note('kloster'); }
            if (c === 'rein') {
              await say('konrad', ['Natürlich! Aber wer einen Tag als Novize leben will, muss das Kloster-ABC kennen. Bist du bereit?']);
              await quiz('abc');
              await say('konrad', ['Sehr gut! Hier – deine Gäste-Kutte. Hinter dem Kreuzgang beginnt die Klausur, und dort trägt man Kutte.', 'Und nimm diesen Klosterplan. Damit verläufst du dich nicht.']);
              give('kutte'); give('plan'); note('kloster');
              await say('konrad', 'Zieh die Kutte an: Wähle „Benutze“ und tippe sie in deinem Beutel an. Dann geh in den Hof – der Vater Abt wartet schon.');
              F.torOffen = 1; SFX.blip();
            }
            if (c === 's7') { F.konradS7 = 1; await say('konrad', ['„An die Pforte stelle man einen weisen älteren Bruder …“ Hihi. Das ist meine Lieblingsseite!', 'Dieser Kater Cassius hat sie also verschleppt? Na warte, der bekommt heute keine Milch!']); }
            if (c === 'gaeste') {
              await say('konrad', ['Drei Gäste aus drei Orden – und ohne Brille sehen für mich alle Kutten gleich aus!', 'Hilf mir: Welcher Orden ist welcher? Frag die Gäste ruhig auch selbst.']);
              await quiz('orden');
              F.gaesteVerteilt = 1;
              await say('konrad', 'Danke! Dann weiß ich jetzt, wen ich wo einquartiere. Lukas’ Profess beginnt gleich im Kapitelsaal – lauf hin!');
            }
          }
        },
        give: { seite7: async () => { await say('konrad', 'Die gehört in die Regel, nicht zu mir. Bring sie heute Abend dem Abt!'); } }
      },
      { id: 'franz', name: 'Bruder Franz-Josef', x: 64, y: 136, dir: 1, o: LOOK.franz, when: G => G.chapter >= 6 && !G.done,
        schau: 'Ein Mönch in brauner Kutte mit einem weißen Strick um den Bauch. Am Strick sind drei Knoten.',
        rede: async () => {
          await say('franz', ['Pax et bonum – Frieden und alles Gute! Ich bin Franziskaner.', 'Unser Gründer, Franz von Assisi, war Sohn eines reichen Kaufmanns. Um 1209 gab er alles auf und lebte arm wie Jesus.', 'Wir Franziskaner sind ein Bettelorden: Wir leben nicht abgeschieden, sondern mitten in den Städten – bei den Armen.']);
          await quiz('franz');
          await say('franz', 'Richtig. Wer den Strick sieht, soll an unsere Versprechen denken: Armut, Ehelosigkeit und Gehorsam.');
        } },
      { id: 'maria', name: 'Schwester Maria', x: 92, y: 140, dir: 1, o: LOOK.maria, when: G => G.chapter >= 6 && !G.done,
        schau: 'Eine Ordensfrau in weißem Habit mit schwarzem Überwurf, dem Skapulier.',
        rede: async () => {
          await say('maria', ['Grüß Gott! Ich bin Zisterzienserin. Unser Orden entstand 1098 in Cîteaux in Frankreich.', 'Den Gründern waren die Benediktiner damals zu reich geworden. Sie wollten die Regel Benedikts wieder ganz streng leben – mit viel Handarbeit.', 'Übrigens: Auch Kloster Bronnbach, ganz in der Nähe, wurde 1151 von Zisterziensern gegründet.']);
          await quiz('zisterz');
        } },
      { id: 'anselm', name: 'Pater Anselm', x: 270, y: 140, dir: -1, o: LOOK.anselm, when: G => G.chapter >= 6 && !G.done,
        schau: 'Ein jüngerer Mönch in schwarzem Habit. Er tippt auf seinem Handy.',
        rede: async () => { await say('anselm', ['Hallo! Ich bin Benediktiner aus der Abtei Münsterschwarzach in Unterfranken.', 'Bei uns gibt es eine Schule, Werkstätten, einen Verlag und ein Gästehaus. Und viele Brüder arbeiten in der Mission, zum Beispiel in Afrika.', 'Und ja: Auch Mönche haben heute Handys. Aber beim Gebet und beim Essen bleibt es aus!']); note('heute'); } }
    ]
  },

  /* ---------- Klosterhof ---------- */
  hof: {
    name: 'Klosterhof', walk: { x1: 14, x2: 306, y1: 124, y2: 146 }, start: [160, 142],
    async enter(first) {
      if (!F.abtMission) {
        await sleep(300);
        await say('abt', ['Willkommen in der Abtei Taubenbrunn! Ich bin Abt Bonifatius.', 'Wie gut, dass du heute da bist. Wir haben nämlich ein Problem …']);
        F.abtDa = 1;
        await say('abt', ['Heute Abend feiern wir 875 Jahre Abtei. Zur Vesper wollen wir unseren größten Schatz zeigen: eine uralte, handgeschriebene Regel des heiligen Benedikt.', 'Doch heute Nacht hat unser Kater Cassius das Buch vom Pult im Kapitelsaal geworfen. Sieben Seiten haben sich gelöst – und der Wind hat sie im ganzen Kloster verteilt!', 'Bitte: Finde die sieben Seiten bis zur Vesper. Dabei lernst du ganz nebenbei, wie wir hier leben.']);
        const c = await choice([{ t: 'Warum nennen dich alle „Vater Abt“?', v: 1 }, { t: 'Klar, ich helfe!', v: 2 }]);
        if (c === 1) { await quiz('abt'); await say('abt', 'Genau. Und wie ein Vater soll ich auf alle hören. Bei wichtigen Fragen frage ich deshalb die ganze Gemeinschaft um Rat.'); }
        await say('abt', ['Danke! Schreib dir alles in dein Klosterbuch – oben auf 📖. Dort steht auch immer, was als Nächstes zu tun ist.', 'Jetzt muss ich los. Um halb sieben beten wir die Laudes, das Morgenlob. Und Bruder Lukas, unser Novize, hat bestimmt wieder verschlafen …', 'Wärst du so lieb und weckst ihn? Das Dormitorium erreichst du über den Kreuzgang, die Treppe links.']);
        F.abtMission = 1; F.abtDa = 0;
      }
    },
    spots: [
      { id: 'kirchtuer', name: 'Kirchenportal', x: 40, y: 66, w: 30, h: 54, walk: [55, 126], exit: ['kirche', 160, 140, 0], desc: 'Das Portal der Klosterkirche. Darüber ein rundes Fenster, die Fensterrose.' },
      { id: 'kreuzgangtor', name: 'Kreuzgang', x: 150, y: 64, w: 26, h: 44, walk: [163, 126], exit: ['kreuzgang', 160, 140, 0], locked: kutteNoetig, desc: 'Durch diesen Bogen geht es in den Kreuzgang – und in die Klausur.' },
      { id: 'gasttuer', name: 'Gästehaus', x: 262, y: 78, w: 22, h: 42, walk: [273, 126], exit: ['gaestehaus', 40, 136, 1], desc: 'Das Gästehaus. Auf dem Schild daneben steht: „Klosterladen & Gäste“.' },
      { id: 'zumgarten', name: 'Weg zum Klostergarten', x: 0, y: 100, w: 18, h: 50, walk: [16, 136], exit: ['garten', 30, 138, 1], desc: 'Ein Weg führt zum Kräutergarten.' },
      { id: 'zumhof', name: 'Weg zum Wirtschaftshof', x: 298, y: 100, w: 22, h: 50, walk: [304, 136], exit: ['wirtschaftshof', 290, 136, -1], desc: 'Hier geht es zum Wirtschaftshof mit Brauerei und Fischteich.' },
      bottomExit('pforte', 'Zur Pforte', 160, 128, 0),
      { id: 'brunnen', name: 'Brunnen', x: 138, y: 100, w: 44, h: 34, walk: [130, 138], desc: 'Ein Brunnen mitten im Hof. Das Wasser plätschert beruhigend.', benutze: 'Hier draußen ist der Brunnen nur zum Anschauen. Im Kreuzgang gibt es das Lavabo.' },
      { id: 'rose', name: 'Fensterrose', x: 44, y: 27, w: 22, h: 22, noWalk: true, desc: 'Eine runde Fensterrose. Bei Sonnenschein leuchtet sie innen in allen Farben.' }
    ],
    npcs: [{ id: 'abt', name: 'Abt Bonifatius', x: 190, y: 136, dir: -1, o: LOOK.abt, when: G => G.flags.abtDa }]
  },

  /* ---------- Kirche ---------- */
  kirche: {
    name: 'Klosterkirche', walk: { x1: 20, x2: 300, y1: 124, y2: 146 }, start: [160, 140],
    t: G => G.chapter >= 7 ? (G.done ? 'night' : 'eve') : STORY.daylight(G),
    async enter(first) { if (first) { note('vorrang'); await erz('Es riecht nach Weihrauch und kaltem Stein. Ganz vorne brennt das Ewige Licht.'); } },
    spots: [
      bottomExit('hof', 'Zum Klosterhof', 55, 128, 0),
      { id: 'stundenbuch', name: 'Stundenbuch', x: 238, y: 98, w: 30, h: 16, walk: [236, 136], desc: 'Ein dickes Buch mit Psalmen und Gebeten für alle Gebetszeiten des Tages.',
        benutze: async () => { await stundenbuch(); }, nimm: async () => { await ich('Das brauchen alle. Aber ich kann darin lesen.'); await stundenbuch(); } },
      { id: 'altar', name: 'Altar', x: 116, y: 74, w: 88, h: 22, desc: 'Der Altar – der Mittelpunkt der Kirche. Hier wird die Messe gefeiert.' },
      { id: 'kreuz', name: 'Kreuz', x: 150, y: 40, w: 20, h: 30, noWalk: true, desc: 'Ein goldenes Kreuz über dem Altar.' },
      { id: 'licht', name: 'Ewiges Licht', x: 216, y: 54, w: 12, h: 14, noWalk: true, desc: 'Das Ewige Licht brennt Tag und Nacht. Es zeigt: Gott ist hier gegenwärtig.' },
      { id: 'chorl', name: 'Chorgestühl', x: 8, y: 70, w: 86, h: 44, desc: 'Das Chorgestühl. Hier sitzen sich die Mönche beim Stundengebet gegenüber und singen die Psalmen abwechselnd.' },
      { id: 'chorr', name: 'Chorgestühl', x: 226, y: 70, w: 86, h: 28, desc: 'Das Chorgestühl. Jeder Mönch hat seinen festen Platz – geordnet nach dem Tag des Eintritts.' },
      { id: 'fenster', name: 'Kirchenfenster', x: 144, y: 18, w: 32, h: 20, noWalk: true, desc: 'Buntes Glas. Durch die Fenster fällt das Licht in allen Farben.' }
    ],
    npcs: [
      { id: 'abt', name: 'Abt Bonifatius', x: 160, y: 128, dir: 0, o: LOOK.abt, when: G => G.chapter === 2 || G.chapter >= 7,
        schau: 'Der Abt. Er trägt ein schlichtes Brustkreuz.',
        rede: async () => {
          if (E.G.chapter >= 7) return finale();
          if (!F.lukasWach) return say('abt', 'Gleich beginnt die Laudes – aber wo ist Lukas? Weck ihn bitte! Das Dormitorium ist oben, über die linke Treppe im Kreuzgang.');
          if (!E.G.answered.horenOrder || !E.G.answered.horenNamen) return say('abt', 'Lukas ist da, sehr gut! Bevor du mitbetest: Schau dir das Stundenbuch auf dem Lesepult an. Wer mitbetet, sollte wissen, wann wir beten.');
          if (E.G.seiten.includes(3)) return say('abt', 'Ora et labora! Nach dem Gebet kommt die Arbeit. Bruder Notker im Skriptorium wartet auf dich.');
          await say('abt', 'Dann lass uns beten. Stell dich zu den Brüdern ins Chorgestühl.');
          await laudes();
        } },
      { id: 'lukas', name: 'Novize Lukas', x: 108, y: 132, dir: 1, o: LOOK.lukas, when: G => G.chapter === 2 && G.flags.lukasWach,
        rede: () => say('lukas', 'Pssst … Ich bin noch nicht ganz wach. Aber pünktlich! Fast.') },
      { id: 'moench1', name: 'Mönch', x: 40, y: 128, dir: 1, o: LOOK.moench, when: G => G.chapter === 2 || (G.chapter >= 7 && !G.done), rede: () => say('moench', '(flüstert) In der Kirche wird nicht geplaudert. Danach gern!') },
      { id: 'moench2', name: 'Mönch', x: 280, y: 128, dir: -1, o: LOOK.notker, when: G => G.chapter === 2 || (G.chapter >= 7 && !G.done), rede: () => say('notker', '(flüstert) Nach dem Morgenlob sehen wir uns im Skriptorium.') }
    ]
  },

  /* ---------- Kreuzgang ---------- */
  kreuzgang: {
    name: 'Kreuzgang', walk: { x1: 14, x2: 306, y1: 124, y2: 146 }, start: [160, 140],
    locked: kutteNoetig,
    async enter(first) { if (first) { note('kreuzgang'); await ich('Wie still es hier ist. Nur der Brunnen plätschert.'); } },
    spots: [
      bottomExit('hof', 'Zum Klosterhof', 163, 128, 0),
      { id: 'kapteur', name: 'Kapitelsaal', x: 4, y: 64, w: 26, h: 46, walk: [22, 128], exit: ['kapitelsaal', 160, 138, 0], desc: 'Auf dem Schild über der Tür steht: „Kapitelsaal“.' },
      { id: 'reftuer', name: 'Refektorium', x: 290, y: 64, w: 26, h: 46, walk: [298, 128], exit: ['refektorium', 30, 136, 1], desc: 'Auf dem Schild steht: „Refektorium“ – der Speisesaal.', locked: G => G.chapter < 4 ? 'Die Tür ist zu. Gegessen wird erst nach der Sext, um 12 Uhr.' : null },
      { id: 'treppe_dorm', name: 'Treppe zum Dormitorium', x: 48, y: 68, w: 34, h: 44, walk: [64, 126], exit: ['dormitorium', 296, 134, -1], desc: 'Eine Steintreppe nach oben. Ein Pfeil zeigt: Dormitorium.' },
      { id: 'treppe_skr', name: 'Treppe zum Skriptorium', x: 226, y: 68, w: 46, h: 44, walk: [252, 126], exit: ['skriptorium', 260, 136, -1], locked: arbeitszeit, desc: 'Eine Treppe nach oben zum Skriptorium.' },
      { id: 'lavabo', name: 'Lavabo (Brunnen)', x: 140, y: 78, w: 40, h: 34, walk: [148, 126], desc: 'Das Lavabo: ein Brunnen, an dem sich die Mönche vor dem Essen die Hände waschen.',
        benutze: async () => { await ich('Brrr, ist das kalt! Jetzt bin ich auf jeden Fall wach.'); },
        use: { krug: async () => { take('krug'); give('wasserkrug'); SFX.blip(); await ich('Eiskaltes Brunnenwasser. Perfekt zum … Wecken.'); } } },
      { id: 'krug', name: 'Krug', x: 176, y: 98, w: 18, h: 18, walk: [184, 128], when: G => !G.flags.krug, desc: 'Ein leerer Tonkrug aus braunem Ton, rechts neben dem Brunnen.', nimm: async () => { F.krug = 1; give('krug'); } },
      { id: 'garten_innen', name: 'Innenhof', x: 0, y: 40, w: 320, h: 26, noWalk: true, desc: 'Der Innenhof des Kreuzgangs. In der Mitte steht ein alter Baum.' },
      { id: 'kater_seite', name: 'Seite unter dem Kater', x: 194, y: 124, w: 24, h: 10, when: G => G.chapter >= 5 && !G.seiten.includes(7), desc: 'Unter dem Kater liegt eindeutig ein Blatt Pergament!',
        nimm: async () => { SFX.bad(); await say('cassius', 'FFFFHHHH!'); await ich('Okay, okay! Der rückt die Seite nicht freiwillig raus. Vielleicht mit einem Leckerbissen?'); } }
    ],
    npcs: [
      { id: 'cassius', name: 'Kater Cassius', x: 206, y: 132, box: [194, 118, 26, 16], when: G => G.chapter >= 5 && !G.seiten.includes(7), draw: (g) => { const p = painter(g); p.r(194, 125, 24, 9, PAL.ink); p.r(195, 126, 22, 7, PAL.cream); p.r(196, 127, 3, 3, PAL.red); for (let y = 128; y < 132; y += 2) p.r(200, y, 15, 1, PAL.ink2); drawCat(g, 207, 130, true); },
        schau: 'Kater Cassius. Er schläft auf einer Seite Pergament. Ein ziemlich dicker Kater.',
        rede: async () => { await ich('Miez, miez? Darf ich mal deine Seite haben?'); await say('cassius', 'Mrrrrz.'); await ich('Das heißt wohl „Nein“.'); },
        nimm: async () => { SFX.bad(); await say('cassius', 'FFFFHHHH!'); await ich('Er hat mich angefaucht. Vielleicht mag er etwas zu fressen?'); },
        give: {
          fisch: async () => { take('fisch'); await erz('Cassius öffnet ein Auge. Dann das zweite. Dann schnappt er sich den Fisch und verschwindet blitzschnell hinter dem Brunnen.'); await quiz('fisch'); await seite(7); await ich('Kapitel 66 – über die Pforte. Das sollte ich Bruder Konrad zeigen!'); },
          brot: () => say('cassius', 'Mrrz. (Brot? Für einen Kater? Wirklich?)')
        } }
    ]
  },

  /* ---------- Kapitelsaal ---------- */
  kapitelsaal: {
    name: 'Kapitelsaal', walk: { x1: 20, x2: 300, y1: 124, y2: 146 }, start: [160, 138],
    t: G => G.chapter >= 6 ? 'eve' : 'day',
    spots: [
      bottomExit('kreuzgang', 'Zum Kreuzgang', 22, 128, 1),
      { id: 'pult', name: 'Lesepult', x: 214, y: 92, w: 30, h: 16, desc: 'Hier lag die alte Regel-Handschrift. Jetzt fehlen sieben Seiten …', benutze: async () => { await ich('Hier wird jeden Tag ein Kapitel aus der Regel vorgelesen.'); if (!E.G.answered.kapitel) await quiz('kapitel'); } },
      { id: 'teppich', name: 'Wandteppich', x: 100, y: 22, w: 120, h: 52, noWalk: true, desc: 'Ein Wandteppich mit drei Mönchen: links ein Benediktiner in Schwarz, in der Mitte ein Zisterzienser in Weiß mit schwarzem Skapulier, rechts ein Franziskaner in Braun mit Strick.', schau: async () => { await ich('Drei Mönche: links ein Benediktiner in Schwarz, in der Mitte ein Zisterzienser in Weiß mit schwarzem Skapulier, rechts ein Franziskaner in Braun mit Strick.'); note('habit'); } },
      { id: 'abtsstuhl', name: 'Abtsstuhl', x: 148, y: 66, w: 24, h: 44, desc: 'Der Stuhl des Abtes. Er steht nicht erhöht wie ein Thron – der Abt sitzt mitten unter den Brüdern.', benutze: 'Da setze ich mich lieber nicht hin. Den Abt wählt die Gemeinschaft!' },
      { id: 'baenke', name: 'Steinbänke', x: 0, y: 96, w: 100, h: 14, desc: 'Steinbänke an den Wänden. Hier sitzt die Gemeinschaft, wenn sie zusammenkommt.' }
    ],
    npcs: [
      { id: 'abt', name: 'Abt Bonifatius', x: 160, y: 128, dir: 0, o: LOOK.abt, when: G => G.chapter === 6,
        rede: () => say('abt', E.G.answered.gelubde ? 'Wir warten nur noch auf dein Zeichen, Lukas.' : 'Lukas ist sehr aufgeregt. Hilf ihm doch noch ein wenig bei der Vorbereitung.') },
      { id: 'lukas', name: 'Novize Lukas', x: 110, y: 134, dir: 1, o: LOOK.lukas, when: G => G.chapter === 6,
        rede: async () => {
          if (E.G.seiten.includes(4)) return say('lukas', 'Ich hab’s geschafft! Danke, dass du da warst.');
          if (!E.G.flags.gaesteVerteilt) await say('lukas', 'Ah, da bist du! Bruder Konrad sucht übrigens Hilfe an der Pforte.');
          await say('lukas', ['Gleich lege ich meine zeitliche Profess ab – meine Gelübde für drei Jahre. Ich bin so nervös!', 'Kannst du mich abfragen? Ich will nichts durcheinanderbringen.']);
          await quiz('gelubde');
          await quiz('profess');
          if (!E.G.flags.gaesteVerteilt) return say('lukas', 'Danke! Die Feier beginnt, sobald Bruder Konrad die Gäste versorgt hat. Hilf ihm bitte an der Pforte!');
          await profess();
        } }
    ]
  },

  /* ---------- Dormitorium ---------- */
  dormitorium: {
    name: 'Dormitorium', walk: { x1: 20, x2: 300, y1: 130, y2: 146 }, start: [290, 136],
    async enter(first) { if (first && !F.lukasWach) await erz('Ein langer, kühler Schlafsaal mit einfachen Betten. Aus einer Ecke kommt lautes Schnarchen.'); },
    spots: [
      { id: 'treppe', name: 'Treppe nach unten', x: 288, y: 90, w: 30, h: 26, walk: [296, 136], exit: ['kreuzgang', 64, 128, 1], desc: 'Die Treppe zurück in den Kreuzgang.' },
      { id: 'fenster', name: 'Fenster', x: 138, y: 22, w: 44, h: 48, desc: 'Durch das Fenster sieht man direkt auf die Klosterkirche.', schau: async () => { await ich('Von hier sieht man direkt auf die Kirche. Das ist bestimmt kein Zufall …'); if (!E.G.answered.dorm) await quiz('dorm'); } },
      { id: 'truhe', name: 'Truhe', x: 120, y: 110, w: 34, h: 20, desc: 'Eine schlichte Holztruhe.', benutze: async () => { if (!F.lukasWach) return ich('Ich sollte erst Lukas wecken.'); await say('lukas', 'Halt, das ist nicht meine Truhe! … Also, eigentlich gehört hier niemandem etwas. Weißt du warum?'); await quiz('eigentum'); }, nimm: 'Die ist viel zu schwer. Und sie gehört mir sowieso nicht.' },
      { id: 'betten', name: 'Betten', x: 220, y: 104, w: 70, h: 28, desc: 'Einfache Holzbetten mit Strohmatratzen. Jeder Mönch schläft in seiner Kutte – so ist er schnell bereit für die Vigil.' },
      { id: 'kreuz', name: 'Kreuz', x: 70, y: 28, w: 20, h: 22, noWalk: true, desc: 'Ein schlichtes Holzkreuz.' }
    ],
    npcs: [
      { id: 'lukas_schlaf', name: 'Schlafender Novize', x: 40, y: 110, box: [8, 96, 66, 18], noWalk: false, walk: [80, 136], when: G => !G.flags.lukasWach,
        draw: (g, G, fr) => { const p = painter(g); p.r(12, 102, 10, 8, LOOK.lukas.hair); p.r(13, 104, 8, 6, PAL.sk); p.px(15, 106, PAL.ink); p.px(18, 106, PAL.ink); p.r(24, 101, 40, 6, '#5a4a6a'); p.r(24, 100, 40, 2, '#6a5a7a'); const z = (fr >> 4) % 3; g.fillStyle = '#ffffff'; g.font = '8px monospace'; g.fillText('z'.repeat(z + 1), 22, 94 - z * 2); },
        schau: 'Novize Lukas. Er schnarcht so laut, dass die Fensterscheiben wackeln.',
        rede: async () => { await ich('Lukas? LUKAS! Aufstehen! Die Laudes!'); await say('lukas', 'Zzzz … nur noch fünf Minuten, Mama … zzzz …'); await ich('Der braucht etwas Stärkeres als Worte.'); },
        nimm: 'Ich kann ihn doch nicht wegtragen!',
        use: { wasserkrug: async () => wecken() }, give: { wasserkrug: async () => wecken() } },
      { id: 'lukas', name: 'Novize Lukas', x: 90, y: 136, dir: 1, o: LOOK.lukas, when: G => G.flags.lukasWach && G.chapter === 2 && !G.flags.lukasWeg,
        rede: async () => {
          for (;;) {
            const c = await choice([{ t: 'Wie wird man eigentlich Mönch?', v: 'weg' }, { t: 'Warum schlaft ihr alle in einem Saal?', v: 'saal' }, { t: 'Schnell, zur Laudes!', v: 'bye' }]);
            if (c === 'bye') { await say('lukas', 'Bin unterwegs! Wir sehen uns in der Kirche.'); F.lukasWeg = 1; return; }
            if (c === 'saal') await say('lukas', ['Gemeinschaft! Wir beten zusammen, essen zusammen, arbeiten zusammen – und schlafen auch im selben Raum.', 'Heute haben viele Klöster Einzelzimmer, die heißen Zellen. Aber hier im alten Teil ist noch der Schlafsaal.']);
            if (c === 'weg') { await say('lukas', 'Das dauert! Ich bin jetzt seit einem Jahr Novize. Ich erklär’s dir:'); await quiz('noviz'); await say('lukas', 'Genau. Und heute Nachmittag lege ich meine zeitliche Profess ab. Ich bin jetzt schon aufgeregt!'); }
          }
        } }
    ]
  },

  /* ---------- Skriptorium ---------- */
  skriptorium: {
    name: 'Skriptorium', walk: { x1: 20, x2: 300, y1: 126, y2: 146 }, start: [260, 136],
    locked: arbeitszeit,
    async enter() { if (F.zeitreise && !F.zurueck) { F.zurueck = 1; await say('notker', ['Nanu? Du warst eben für einen Moment ganz … durchsichtig.', 'Ach, das wird das Licht sein. Ich bin auch schon seit fünf Uhr wach.']); await ich('Ich habe Benedikt getroffen! … Aber das glaubt mir hier sowieso keiner.'); } },
    spots: [
      { id: 'treppe', name: 'Treppe nach unten', x: 290, y: 100, w: 30, h: 40, walk: [300, 136], exit: ['kreuzgang', 252, 128, -1], desc: 'Die Treppe hinunter in den Kreuzgang.' },
      { id: 'initiale', name: 'Buch mit Initiale', x: 42, y: 98, w: 42, h: 18, walk: [70, 134], desc: 'Ein uraltes Buch. Die erste Seite beginnt mit einem riesigen roten B mit Goldranken: B wie Benedictus.',
        use: { lupe: async () => zeitreise() }, benutze: async () => { if (has('lupe')) return ich('Ich sollte die Lupe dafür benutzen: Benutze Lupe mit Buch.'); await ich('Die Verzierungen sind so winzig – dafür bräuchte ich eine Lupe.'); } },
      { id: 'chronik', name: 'Chronik', x: 262, y: 86, w: 36, h: 16, walk: [276, 136], desc: 'Eine dicke Chronik mit dem Titel: „Klöster im Taubertal“.',
        benutze: async () => chronik(), nimm: async () => chronik() },
      { id: 'regal', name: 'Bücherregal', x: 8, y: 16, w: 76, h: 80, desc: 'Hunderte Bücher – alle von Hand abgeschrieben. Für eine ganze Bibel brauchte ein Mönch oft mehr als ein Jahr.' },
      { id: 'pergament', name: 'Pergamente', x: 96, y: 18, w: 74, h: 28, noWalk: true, desc: 'Frische Pergamentblätter hängen zum Trocknen an einer Leine.', schau: async () => { await ich('Frisch gespannte Pergamentblätter. Woraus die wohl gemacht sind?'); if (!E.G.answered.pergament) await quiz('pergament'); } },
      { id: 'fenster', name: 'Fenster', x: 196, y: 14, w: 40, h: 62, noWalk: true, desc: 'Ein großes Fenster nach Süden. Geschrieben wurde nur bei Tageslicht – Kerzen waren teuer und gefährlich für die Bücher.' },
      { id: 'pulte', name: 'Schreibpult', x: 150, y: 88, w: 36, h: 36, desc: 'Ein schräges Schreibpult. Darauf eine angefangene Seite.' }
    ],
    npcs: [
      { id: 'notker', name: 'Bruder Notker', x: 120, y: 132, dir: 1, o: LOOK.notker,
        schau: 'Bruder Notker, der Bibliothekar. Seine Finger sind voller Tintenflecken.',
        rede: async () => {
          if (!F.notkerAuftrag) {
            F.notkerAuftrag = 1;
            await say('notker', ['Willkommen im Skriptorium, der Schreibstube! Hier haben Mönche jahrhundertelang Bücher abgeschrieben – Buchstabe für Buchstabe.', 'Ich wollte für die Feier heute Abend eine Urkunde schreiben. Aber meine Tinte ist alle!', 'Wir machen Tinte noch wie vor 900 Jahren: Eisengallustinte. Dafür brauche ich drei Dinge: Galläpfel, etwas Eisen und frisches Wasser.', 'Galläpfel wachsen an der Eiche im Klostergarten. Eisen findest du sicher bei Bruder Bernhard im Wirtschaftshof. Und Wasser … das weißt du selbst.']);
            return;
          }
          if (!F.tinte) {
            const c = await choice([{ t: 'Was brauchst du noch mal?', v: 1 }, { t: 'Wie lange schreibt man an einem Buch?', v: 2 }, { t: 'Bis später!', v: 0 }]);
            if (c === 1) await say('notker', STORY.tipp(E.G).replace('Gib Bruder Notker noch:', 'Mir fehlen noch:'));
            if (c === 2) await say('notker', ['Für eine große Bibel oft mehr als ein Jahr! Und dann noch die Bilder und Goldbuchstaben …', 'Am Ende mancher Handschrift haben Mönche geschrieben: „Drei Finger schreiben, aber der ganze Körper arbeitet.“']);
            return;
          }
          if (!F.zeitreise) return say('notker', 'Hast du dir die Initiale schon mit der Lupe angesehen? Das B ist wirklich etwas Besonderes …');
          if (!E.G.answered.bronnbach) return say('notker', ['Hast du schon in die Chronik geschaut? Dort steht viel über unser Nachbarkloster Bronnbach.', 'Und hörst du? Gleich läutet es zur Sext. Dann ist Mittagessen!']);
          await say('notker', 'Gleich läutet es zur Sext. Hunger? Ich auch!');
        },
        give: {
          gallaepfel: async () => { take('gallaepfel'); F.gabGall = 1; await say('notker', 'Wunderbar, Galläpfel! Die zerstoße ich gleich im Mörser.'); await tinteFertig(); },
          nagel: async () => { take('nagel'); F.gabNagel = 1; await say('notker', 'Ein rostiger Nagel – perfekt! Das Eisen macht die Tinte später schön schwarz.'); await tinteFertig(); },
          wasserkrug: async () => { take('wasserkrug'); give('krug', true); F.gabWasser = 1; await say('notker', 'Frisches Wasser. Danke!'); await tinteFertig(); },
          krug: () => say('notker', 'Der Krug ist ja leer! Füll ihn am Lavabo im Kreuzgang.')
        } }
    ]
  },

  /* ---------- Zeitreise: Höhle bei Subiaco ---------- */
  hoehle: {
    name: 'Höhle bei Subiaco, um 500', zeit: true, walk: { x1: 20, x2: 300, y1: 126, y2: 146 }, start: [60, 138], t: () => 'day',
    async enter(first) { if (first) { await erz('Alles dreht sich … Als du die Augen öffnest, stehst du in einer Felsenhöhle. Draußen liegt ein grünes Tal in Italien. Es ist das Jahr 500.'); } },
    spots: [
      { id: 'tal', name: 'Tal', x: 140, y: 50, w: 120, h: 50, noWalk: true, desc: 'Das Tal des Flusses Aniene bei Subiaco, östlich von Rom. Kein Haus, kein Mensch – nur Stille.' },
      { id: 'seil', name: 'Seil mit Glöckchen', x: 186, y: 24, w: 16, h: 56, noWalk: false, walk: [194, 136], desc: 'Von oben hängt ein Seil mit einem Glöckchen. Daran ein Körbchen.',
        benutze: async () => { tone(1400, .3, 'sine', .1); tone(1700, .3, 'sine', .08, .15); await say('romanus', '(von oben) Benedikt! Hier ist dein Brot für heute. Gott segne dich!'); await say('bjung', 'Das ist Bruder Romanus aus dem Kloster oben auf dem Berg. Er lässt mir jeden Tag etwas Brot herunter – sonst wüsste niemand, dass ich hier lebe.'); } },
      { id: 'lager', name: 'Schlafplatz', x: 28, y: 98, w: 44, h: 16, desc: 'Ein Lager aus Stroh und einer Decke. Sehr gemütlich sieht das nicht aus.' },
      { id: 'kreuz', name: 'Holzkreuz', x: 40, y: 66, w: 20, h: 22, noWalk: true, desc: 'Ein einfaches Kreuz aus zwei Ästen.' }
    ],
    npcs: [
      { id: 'bjung', name: 'Der junge Benedikt', x: 110, y: 134, dir: -1, o: LOOK.bjung,
        schau: 'Ein junger Mann mit Bart in einem einfachen, groben Gewand. Er wirkt sehr ruhig.',
        rede: async () => {
          if (F.hoehleFertig) { await say('bjung', 'Geh in Frieden! Und vergiss nicht: Höre mit dem Herzen.'); return goZeit('montecassino'); }
          await say('bjung', ['Ein Gast? Hier findet mich sonst niemand! Friede sei mit dir. Ich bin Benedikt aus Nursia.']);
          const c = await choice([{ t: 'Warum lebst du allein in einer Höhle?', v: 1 }, { t: 'Ich komme aus der Zukunft – aus dem Jahr 2026!', v: 2 }]);
          if (c === 2) await say('bjung', 'Aus der Zukunft? Nun – Gott ist alles möglich. Setz dich!');
          await say('bjung', ['Meine Eltern schickten mich zum Studium nach Rom. Aber dort ging es nur um Geld, Feiern und Macht. Das hat mich nicht froh gemacht.', 'Also bin ich gegangen. Hier in der Höhle lebe ich seit drei Jahren allein – in Stille und Gebet.']);
          await quiz('hoehle');
          await say('bjung', ['Aber weißt du was? In letzter Zeit kommen immer mehr Männer zu mir. Sie wollen so leben wie ich.', 'Ich glaube, Gott will nicht, dass ich allein bleibe. Ein Leben in Gemeinschaft – das braucht eine gute Ordnung …']);
          F.hoehleFertig = 1; note('einsiedler');
          await erz('Die Höhle beginnt zu flimmern. Die Zeit springt weiter …');
          await goZeit('montecassino');
        } }
    ]
  },

  /* ---------- Zeitreise: Monte Cassino 529 ---------- */
  montecassino: {
    name: 'Monte Cassino, um 529', zeit: true,
    front: (g, G, fr) => { if (!G.seiten.includes(1)) return; const p = painter(g); const k = (fr >> 3) % 4;
      p.ell(295, 118, 16 + (k % 2), 22 + (k % 2), 'rgba(255,220,120,.35)'); p.ell(295, 118, 12, 18, 'rgba(255,230,150,.55)');
      p.r(288, 104, 4, 28, PAL.red); p.r(292, 104, 8, 4, PAL.red); p.r(292, 116, 8, 4, PAL.red); p.r(292, 128, 8, 4, PAL.red); p.r(299, 107, 4, 10, PAL.red); p.r(299, 119, 4, 10, PAL.red);
      p.r(289, 105, 2, 26, PAL.gold); p.r(293, 105, 6, 2, PAL.gold); p.r(293, 117, 6, 2, PAL.gold); p.r(293, 129, 6, 2, PAL.gold);
      [[280, 100], [310, 108], [284, 136], [306, 132], [295, 94]].forEach(([x, y], i) => { if ((k + i) % 2) p.r(x, y, 2, 2, '#fff6c8'); }); }, walk: { x1: 20, x2: 300, y1: 124, y2: 146 }, start: [60, 136], t: () => 'day',
    async enter(first) { if (first) { await erz('Ein Berg in Mittelitalien, um das Jahr 529. Überall wird gebaut. Neben alten Tempelsäulen wachsen neue Klostermauern.'); } },
    spots: [
      { id: 'saeulen', name: 'Tempelsäulen', x: 34, y: 60, w: 60, h: 50, desc: 'Reste eines Tempels für den römischen Gott Apollon. Benedikt baut sein Kloster genau hier.' },
      { id: 'mauern', name: 'Neue Klostermauern', x: 150, y: 52, w: 120, h: 50, noWalk: true, desc: 'Hier entsteht das Kloster Monte Cassino. Es wird Jahrhunderte später berühmt – und 1944 im Krieg zerstört und wieder aufgebaut.', schau: async () => { await ich('Hier entsteht das Kloster Monte Cassino. Es wird später mehrmals zerstört – zuletzt 1944 im Zweiten Weltkrieg – und immer wieder aufgebaut.'); note('montecassino'); } },
      { id: 'portal', name: 'Leuchtendes Tor', x: 280, y: 100, w: 30, h: 40, walk: [280, 136], when: G => G.seiten.includes(1), desc: 'Ein goldenes, flimmerndes B in der Luft – der Weg zurück!',
        gehe: async () => heimkehr(), benutze: async () => heimkehr() },
      { id: 'steine', name: 'Steine', x: 118, y: 112, w: 26, h: 16, desc: 'Bausteine für das neue Kloster.', nimm: 'Die sind viel zu schwer. Respekt an die Mönche, die die hier hochtragen!' }
    ],
    npcs: [
      { id: 'balt', name: 'Benedikt', x: 200, y: 134, dir: -1, o: LOOK.balt,
        schau: 'Benedikt – inzwischen mit grauem Bart. Viele Mönche hören auf ihn.',
        rede: async () => {
          if (E.G.seiten.includes(1)) return say('balt', 'Geh zurück durch das Tor, mein Kind. Deine Brüder warten auf dich.');
          await say('balt', ['Ach, der Gast aus der Höhle! Du hast dich kein bisschen verändert. Ich dagegen …', 'Wir bauen hier ein Kloster: Monte Cassino. Viele Brüder leben jetzt mit mir. Und für sie schreibe ich gerade eine Regel.']);
          await quiz('monte');
          await say('balt', ['Ja. Gebet und Arbeit, Lesen und Ruhe – alles zu seiner Zeit. Ora et labora!', 'Und nun erzähl mir: Was weißt du in deiner Zukunft noch über mich?']);
          await quiz('benedikt');
          await say('balt', ['Schutzpatron Europas? Ich? Gott hat Humor.', 'Nimm diese Seite mit. Es ist der Anfang meiner Regel – das Wichtigste von allem.']);
          note('regel');
          await seite(1);
          await say('balt', 'Siehst du das goldene Tor dort drüben? Es bringt dich zurück. Geh in Frieden!');
        } },
      { id: 'bau1', name: 'Mönch', x: 96, y: 140, dir: 1, o: { robe: '#4a4038', style: 'kurz', hair: '#2a2018' }, rede: () => say('moench', 'Steine schleppen ist auch Gebet, sagt der Vater Benedikt. Mein Rücken betet heute sehr viel.') }
    ]
  },

  /* ---------- Refektorium ---------- */
  refektorium: {
    name: 'Refektorium', walk: { x1: 20, x2: 296, y1: 128, y2: 146 }, start: [30, 136],
    async enter(first) {
      F.kuecheOffen = 1;
      if (first) { note('refektorium'); await erz('Ein langer Saal. Die Mönche sitzen schon am Tisch. Niemand spricht – nur der Bruder auf der Kanzel liest aus einem Buch vor.'); await ich('(flüstert) Ich hab so einen Hunger … aber wie frage ich nach Brot, wenn alle schweigen?'); }
    },
    front: (g) => { const p = painter(g); ART.refektorium_vorne(p, g); },
    spots: [
      { id: 'aus', name: 'Zum Kreuzgang', x: 0, y: 64, w: 16, h: 80, walk: [22, 136], exit: ['kreuzgang', 296, 128, -1], desc: 'Zurück in den Kreuzgang.' },
      { id: 'kuechentuer', name: 'Küchentür', x: 294, y: 62, w: 24, h: 40, walk: [292, 132], exit: ['kueche', 30, 136, 1], desc: 'Die Tür zur Klosterküche.' },
      { id: 'wandbild', name: 'Wandbild', x: 80, y: 20, w: 160, h: 40, noWalk: true, desc: 'Ein Bild vom letzten Abendmahl: Jesus mit seinen zwölf Jüngern am Tisch. Passend für einen Speisesaal.' },
      { id: 'tisch', name: 'Tisch', x: 30, y: 98, w: 210, h: 18, walk: [140, 134], desc: 'Ein langer Holztisch. Auf jedem Platz ein Teller und ein Becher – alle gleich.',
        benutze: async () => essen(), use: { zeichen: async () => essen(true) } }
    ],
    npcs: [
      ...[50, 82, 114, 146, 178, 210].map((x, i) => ({ id: 'tm' + i, name: i === 2 ? 'Abt Bonifatius' : 'Mönch', x, y: 101, bust: true, box: [x - 7, 78, 14, 24], walk: [x, 134],
        o: i === 2 ? { robe: '#1e1a18', hair: '#a0a0a0', beard: '#a0a0a0' } : i === 4 ? { robe: '#2e2a28', hair: '#c8a050' } : { robe: '#25211e', hair: ['#6a5a4a', '#5a4030', '#b0482a', '#d8d8d8', '#3a2a1a', '#8a7a6a'][i] },
        when: G => G.chapter === 4,
        schau: i === 4 ? 'Lukas. Er schaut sehnsüchtig auf den Brotkorb.' : 'Ein Mönch beim schweigenden Mittagessen.',
        rede: async () => { if (F.gegessen) return say('moench', '(lächelt nur und nickt)'); await say('moench', 'Psssst!'); await ich('Ups. Beim Essen wird geschwiegen. Ich muss mich mit Zeichen verständigen.'); },
        use: { zeichen: async () => essen(true) }, give: { zeichen: async () => essen(true) } })),
      { id: 'lektor', name: 'Bruder Lektor', x: 270, y: 64, box: [256, 40, 28, 28], walk: [270, 134], when: G => G.chapter === 4,
        draw: (g, G, fr, talk) => drawBust(g, 270, 64, LOOK.lektor),
        schau: 'Der Lektor liest auf der Kanzel vor. Heute aus der Regel des heiligen Benedikt.',
        rede: async () => {
          if (!F.gegessen) return say('lektor', '„… und sie sollen essen, was ihnen vorgesetzt wird …“ (Er liest weiter und schaut dich streng an. Erst wird gegessen!)');
          if (E.G.seiten.includes(2)) return say('lektor', '(liest weiter vor)');
          await say('lektor', ['„… Oft soll man schweigen, sogar über gute Dinge – aus Achtung vor der Stille …“', '(Er blättert. Dann stutzt er, beugt sich unter das Pult und hält ein loses Blatt hoch.)']);
          await quiz('tischlesung');
          await erz('Nach dem Dankgebet ist das Essen vorbei. Der Lektor kommt herunter und drückt dir das Blatt in die Hand. Er flüstert:');
          await say('lektor', 'Die lag unter meiner Kanzel. Ich glaube, die gehört in die alte Regel.');
          await seite(2);
        } }
    ]
  },

  /* ---------- Küche ---------- */
  kueche: {
    name: 'Klosterküche', walk: { x1: 20, x2: 300, y1: 126, y2: 146 }, start: [30, 136],
    locked: G => G.chapter < 4 ? 'Die Küche erreicht man nur durchs Refektorium. Das ist noch zu.' : null,
    spots: [
      { id: 'aus', name: 'Zum Refektorium', x: 2, y: 62, w: 24, h: 44, walk: [22, 136], exit: ['refektorium', 290, 134, -1], desc: 'Zurück ins Refektorium.' },
      { id: 'tafel', name: 'Zeichentafel', x: 104, y: 36, w: 52, h: 36, noWalk: true, desc: 'Eine Tafel mit gezeichneten Händen: die Zeichensprache für die Mahlzeiten.',
        schau: async () => { if (!E.G.answered.zeichen) { await ich('Gezeichnete Hände mit Erklärungen. Das ist die Zeichensprache für das Essen!'); await quiz('zeichen'); give('zeichen'); await ich('Ich mache mir eine Spickkarte. Sicher ist sicher.'); } else { if (!has('zeichen')) give('zeichen'); await ich('Brot = Kreis, Wasser = Wellen, Salz = streuen, Fisch = Flosse.'); } },
        benutze: async () => ROOMS.kueche.spots[1].schau(), nimm: async () => ROOMS.kueche.spots[1].schau() },
      { id: 'herd', name: 'Herd', x: 190, y: 26, w: 90, h: 80, desc: 'Ein riesiger offener Herd. Hier wird für die ganze Gemeinschaft gekocht.' },
      { id: 'kessel', name: 'Kessel', x: 216, y: 66, w: 34, h: 22, desc: 'Ein großer Kessel über dem Feuer. Das Wasser darin kocht.',
        use: { kamille: async () => { take('kamille'); give('tee'); SFX.blip(); await ich('Kamillenblüten ins heiße Wasser, kurz ziehen lassen … fertig ist der Kamillentee!'); } }, benutze: 'Ich sollte nicht mit dem Kochlöffel spielen. Vielleicht kann ich etwas darin aufbrühen?' },
      { id: 'brot', name: 'Brot', x: 58, y: 94, w: 24, h: 10, when: G => !G.flags.brotGenommen, desc: 'Ein frisch gebackenes Brot.', nimm: async () => { if (!F.gegessen) return say('ambrosius', 'Finger weg! Erst wird gemeinsam gegessen – drüben im Refektorium.'); F.brotGenommen = 1; give('brot'); await say('ambrosius', 'Nimm ruhig, für unterwegs. Nichts soll verschwendet werden.'); } },
      { id: 'kraeuterbund', name: 'Kräuterbündel', x: 100, y: 0, w: 60, h: 28, noWalk: true, desc: 'Getrocknete Kräuter aus dem Klostergarten: Salbei, Thymian, Lavendel, Minze.' },
      { id: 'regal', name: 'Regal', x: 18, y: 16, w: 76, h: 44, desc: 'Töpfe, Krüge und Vorräte. Alles ordentlich beschriftet.' }
    ],
    npcs: [
      { id: 'ambrosius', name: 'Bruder Ambrosius', x: 170, y: 134, dir: -1, o: LOOK.ambrosius,
        schau: 'Bruder Ambrosius, der Cellerar. Er verwaltet Küche und Vorräte – und hat eine Kochschürze um.',
        rede: async () => {
          for (;;) {
            const c = await choice([
              { t: 'Darf man hier reden?', v: 1 }, { t: 'Was macht ein Cellerar?', v: 2 }, { t: 'Was gibt es zu essen?', v: 3 },
              { t: 'Kann ich hier Tee kochen?', v: 4, when: G => has('kamille') }, { t: 'Danke, tschüss!', v: 0 }
            ]);
            if (c === 0) { await say('ambrosius', 'Gesegnete Mahlzeit!'); return; }
            if (c === 1) await say('ambrosius', ['Leise schon – in der Küche muss man sich ja absprechen. Aber im Refektorium wird geschwiegen.', 'Dafür gibt es unsere Zeichensprache. Schau dir die Tafel an der Wand an!']);
            if (c === 2) { await say('ambrosius', ['Ich bin der Cellerar: Ich verwalte Küche, Keller und Vorräte. Benedikt schreibt, der Cellerar soll für alle sorgen wie ein Vater.', 'Und er soll alle Geräte behandeln wie heilige Altargefäße. Sogar diesen verbeulten Kochtopf!']); note('cellerar'); }
            if (c === 3) { await say('ambrosius', 'Gemüsesuppe, Brot und Käse aus unserer Käserei. Fleisch von Vierbeinern essen wir nicht – nur Kranke bekommen welches.'); await quiz('mass'); }
            if (c === 4) await say('ambrosius', 'Natürlich! Benutze die Kamille einfach mit dem Kessel. Das Wasser kocht schon.');
          }
        } }
    ]
  },

  /* ---------- Klostergarten ---------- */
  garten: {
    name: 'Kräutergarten', walk: { x1: 20, x2: 300, y1: 124, y2: 146 }, start: [30, 138],
    locked: arbeitszeit,
    spots: [
      { id: 'tuer', name: 'Zum Klosterhof', x: 4, y: 62, w: 26, h: 32, walk: [22, 130], exit: ['hof', 22, 136, 1], desc: 'Die Pforte zurück in den Hof.' },
      { id: 'eiche', name: 'Eiche', x: 236, y: 60, w: 50, h: 80, walk: [240, 134], desc: 'Eine alte Eiche. An den Blättern hängen kleine runde Kugeln: Galläpfel!',
        nimm: async () => { if (F.gallaepfel) return ich('Ich habe genug Galläpfel.'); F.gallaepfel = 1; give('gallaepfel'); await ich('Ich pflücke ein paar Galläpfel. Bruder Notker wird sich freuen.'); } },
      { id: 'kamillebeet', name: 'Kamillenbeet', x: 40, y: 94, w: 50, h: 16, desc: 'Weiße Blüten mit gelber Mitte: Kamille.', nimm: async () => { if (!E.G.answered.kraeuter) return say('scholastika', 'Halt! Erst wissen, wofür ein Kraut gut ist – dann pflücken. Komm her, ich zeig’s dir.'); if (has('kamille') || has('tee') || F.teeGegeben) return ich('Ich habe schon genug Kamille.'); give('kamille'); await ich('Ein Bund Kamille. Duftet herrlich.'); } },
      { id: 'salbei', name: 'Salbeibeet', x: 100, y: 94, w: 50, h: 16, desc: 'Graugrüne, samtige Blätter: Salbei.' },
      { id: 'ringel', name: 'Ringelblumen', x: 40, y: 116, w: 50, h: 16, desc: 'Leuchtend orange Blüten: Ringelblumen.' },
      { id: 'lavendel', name: 'Lavendel', x: 100, y: 116, w: 50, h: 16, desc: 'Violette Blütenstände. Es duftet nach Lavendel.' },
      { id: 'minze', name: 'Pfefferminze', x: 160, y: 106, w: 40, h: 16, desc: 'Frische grüne Blätter. Pfefferminze!' },
      { id: 'bienen', name: 'Bienenkörbe', x: 198, y: 86, w: 36, h: 22, desc: 'Bienenkörbe aus Stroh. Die Bienen liefern Honig – und Wachs für die Kerzen in der Kirche.', nimm: 'Nein danke. Die Bienen arbeiten gerade. Ora et labora!' }
    ],
    npcs: [
      { id: 'scholastika', name: 'Schwester Scholastika', x: 128, y: 136, dir: -1, o: LOOK.scholastika,
        schau: 'Eine Benediktinerin mit Gartenhandschuhen. Sie ist zu Gast für das Jubiläum.',
        rede: async () => {
          if (!E.G.answered.kraeuter) {
            await say('scholastika', ['Grüß Gott! Ich bin Schwester Scholastika aus einem Frauenkloster am Rhein. Ich helfe heute im Garten.', 'Klöster waren über Jahrhunderte die Krankenhäuser und Apotheken Europas. Mal sehen, was du über Heilkräuter weißt!']);
            await quiz('kraeuter');
            await say('scholastika', 'Sehr schön! Eine von uns Benediktinerinnen war darin besonders berühmt …');
            await quiz('hildegard');
            await say('scholastika', 'Genau, Hildegard von Bingen! Wenn du Kamille brauchst, nimm dir ruhig welche aus dem Beet.');
            return;
          }
          const c = await choice([{ t: 'Herr Maier im Gästehaus ist total gestresst …', v: 1, when: G => !G.flags.teeGegeben }, { t: 'Heißt du wirklich Scholastika?', v: 2 }, { t: 'Tschüss!', v: 0 }]);
          if (c === 1) await say('scholastika', 'Dann braucht er einen Kamillentee! Nimm Kamille aus dem Beet und brüh sie in der Küche am Kessel auf.');
          if (c === 2) await say('scholastika', 'Ja! Die heilige Scholastika war die Zwillingsschwester von Benedikt. Sie leitete ein Frauenkloster ganz in seiner Nähe.');
        } }
    ]
  },

  /* ---------- Wirtschaftshof ---------- */
  wirtschaftshof: {
    name: 'Wirtschaftshof', walk: { x1: 20, x2: 300, y1: 120, y2: 146 }, start: [290, 136],
    locked: arbeitszeit,
    spots: [
      { id: 'aus', name: 'Zum Klosterhof', x: 296, y: 110, w: 24, h: 40, walk: [304, 136], exit: ['hof', 296, 136, -1], desc: 'Zurück in den Klosterhof.' },
      { id: 'werkbank', name: 'Werkbank', x: 8, y: 68, w: 34, h: 56, desc: 'Eine Werkbank mit Hammer, Säge und allerlei Kram.' },
      { id: 'nagel', name: 'Rostiger Nagel (Eisen)', x: 12, y: 88, w: 26, h: 14, walk: [30, 126], when: G => !G.flags.nagel, desc: 'Ein großer, rostiger Eisennagel liegt auf der Werkbank. Eisen!', nimm: async () => { F.nagel = 1; give('nagel'); await say('bernhard', 'Den kannst du haben. Wofür brauchst du ihn? … Für Tinte? Ah, Bruder Notker!'); } },
      { id: 'kescher', name: 'Kescher', x: 42, y: 66, w: 22, h: 32, walk: [50, 126], when: G => !G.flags.kescher, desc: 'Ein Kescher zum Fischen.', nimm: async () => { if (E.G.chapter < 5) return say('bernhard', 'Den Kescher? Geangelt wird erst am Nachmittag – heute Abend gibt es Fisch!'); F.kescher = 1; give('kescher'); } },
      { id: 'teich', name: 'Fischteich', x: 64, y: 124, w: 92, h: 24, walk: [110, 124], desc: 'Der Klosterteich. Darin schwimmen Karpfen.',
        use: { kescher: async () => { if (has('fisch')) return ich('Ein Fisch reicht.'); take('kescher'); give('fisch'); SFX.blip(); await ich('Hab ihn! Ein dicker Karpfen. Den Kescher lege ich zurück.'); } }, nimm: 'Mit bloßen Händen? Die Karpfen lachen mich aus.' },
      { id: 'kessel', name: 'Braukessel', x: 184, y: 84, w: 30, h: 30, desc: 'Ein kupferner Braukessel. Hier braut Bruder Bernhard das Klosterbier.' },
      { id: 'faesser', name: 'Fässer', x: 246, y: 88, w: 34, h: 28, desc: 'Fässer mit Bier und Wein aus dem eigenen Weinberg.' },
      { id: 'weinberg', name: 'Weinberg', x: 0, y: 30, w: 160, h: 34, noWalk: true, desc: 'Ein Weinberg am Hang. Die Mönche haben den Weinbau im Taubertal stark vorangebracht.' }
    ],
    npcs: [
      { id: 'bernhard', name: 'Bruder Bernhard', x: 160, y: 132, dir: 1, o: LOOK.bernhard,
        schau: 'Bruder Bernhard. Er trägt eine Lederschürze und hat Hände so groß wie Schaufeln.',
        rede: async () => {
          if (E.G.seiten.includes(5)) {
            const c = await choice([{ t: 'Wo kann ich einen Fisch fangen?', v: 1, when: G => !G.seiten.includes(7) }, { t: 'Danke für alles!', v: 0 }]);
            if (c === 1) await say('bernhard', E.G.chapter >= 5 ? 'Nimm den Kescher von der Werkbank und benutze ihn mit dem Teich.' : 'Gefischt wird erst am Nachmittag.');
            if (c === 0) await say('bernhard', 'Gern. Ora et labora!');
            return;
          }
          await say('bernhard', ['Grüß dich! Ich bin Bruder Bernhard. Brauer, Winzer, Fischer, Schreiner … je nachdem, was gerade anfällt.', 'Ein Kloster ist wie eine kleine Stadt: Wir bauen Gemüse an, keltern Wein, brauen Bier, halten Fische. Früher haben Mönche sogar ganze Täler urbar gemacht!']);
          await quiz('wirtschaft');
          await say('bernhard', 'Stimmt alles. Und weißt du, warum wir so viel arbeiten? Das steht schon in der Regel …');
          await quiz('labora');
          await quiz('psalm');
          await say('bernhard', ['Genau! Arbeit ist gut – aber wenn die Glocke läutet, lasse ich sogar das Bier stehen.', 'Hier, die lag heute Morgen im Braukessel. Zum Glück war er noch leer!']);
          await seite(5);
          if (E.G.chapter < 5) await say('bernhard', 'Und heute Nachmittag wird gefischt. Komm dann ruhig wieder!');
        } }
    ]
  },

  /* ---------- Gästehaus ---------- */
  gaestehaus: {
    name: 'Gästehaus & Klosterladen', walk: { x1: 30, x2: 196, y1: 124, y2: 146 }, start: [40, 136],
    locked: arbeitszeit,
    spots: [
      { id: 'aus', name: 'Zum Klosterhof', x: 2, y: 58, w: 26, h: 42, walk: [34, 136], exit: ['hof', 273, 128, 0], desc: 'Zurück in den Hof.' },
      { id: 'laden', name: 'Klosterladen', x: 204, y: 10, w: 104, h: 110, walk: [190, 136], desc: 'Der Klosterladen: Honig, Kerzen, Likör und Bücher – alles aus dem Kloster. Davon lebt die Gemeinschaft auch.', schau: async () => { await ich('Honig, Bienenwachskerzen, Kräuterlikör, Bücher … alles selbst gemacht. Davon lebt die Gemeinschaft auch heute.'); note('heute'); } },
      { id: 'bild', name: 'Bild', x: 126, y: 26, w: 44, h: 26, noWalk: true, desc: 'Auf dem Bild steht: „Ora et labora et lege“ – bete, arbeite und lies.' },
      { id: 'laptop', name: 'Laptop', x: 126, y: 100, w: 18, h: 8, desc: 'Ein Laptop mit 147 ungelesenen E-Mails.', benutze: 'Das ist nicht meiner. Und hier soll man ja gerade mal abschalten.' }
    ],
    npcs: [
      { id: 'maier', name: 'Herr Maier', x: 96, y: 134, dir: 1, o: LOOK.maier, when: G => !G.done,
        schau: 'Ein Mann im Anzug. Er tippt hektisch auf seinem Handy herum und hat dunkle Augenringe.',
        rede: async () => {
          if (!F.teeGegeben) {
            await say('maier', ['Was? Ja? Moment – (tipp, tipp) – Entschuldigung. Maier, Unternehmensberater. Ich mache „Kloster auf Zeit“.', 'Mein Arzt sagt, ich brauche Ruhe. Aber ich kann nicht abschalten! Mir ist schlecht vor Stress, und schlafen kann ich auch nicht …', 'Ich hab hier übrigens so ein altes Blatt als Lesezeichen. Wenn ich nur endlich zur Ruhe käme …']);
            return;
          }
          if (E.G.seiten.includes(6)) return say('maier', 'Ich habe das Handy in den Klosterladen gegeben. Für drei Tage. Ich fühle mich … frei!');
          await maierGespraech();
        },
        give: {
          tee: async () => { take('tee'); F.teeGegeben = 1; F.laptopZu = 1; await erz('Herr Maier trinkt den Tee. Er atmet tief durch. Dann klappt er den Laptop zu.'); await say('maier', 'Ach … das tut gut. Danke. Darf ich dich etwas fragen?'); await maierGespraech(); },
          kamille: () => say('maier', 'Rohe Blüten? Soll ich die kauen? Vielleicht lieber als Tee …'),
          brot: () => say('maier', 'Danke, aber mir ist der Magen gerade wie zugeschnürt.')
        } }
    ]
  }
};

/* ================= Szenen & Abläufe ================= */
async function stundenbuch() {
  if (E.G.answered.horenOrder && E.G.answered.horenNamen) return ich('Vigil, Laudes, Terz, Sext, Non, Vesper, Komplet. Siebenmal am Tag.');
  await ich('Ein Stundenbuch. Aber die Seiten mit den Gebetszeiten sind ganz durcheinander!');
  if (!E.G.answered.horenOrder) await quiz('horenOrder');
  if (!E.G.answered.horenNamen) await quiz('horenNamen');
}
async function wecken() {
  take('wasserkrug'); give('krug', true); F.lukasWach = 1; SFX.bad();
  await erz('PLATSCH!');
  await say('lukas', ['WAAAH! Ist das kalt! Wer … was … Wie spät ist es?', 'Oh nein, gleich ist die Laudes! Danke fürs Wecken – auch wenn’s nass war.']);
  await say('lukas', 'Ich bin Lukas, Novize im zweiten Jahr. Du bist der Gast von heute, oder? Willkommen im Dormitorium, unserem Schlafsaal!');
}
async function laudes() {
  F.lichter = 1; E.bgKey = '';
  await erz('Die Mönche erheben sich im Chorgestühl. Zwei Seiten singen sich die Psalmen abwechselnd zu – mal die linke, mal die rechte Seite.');
  SFX.chant();
  await erz('„Herr, öffne meine Lippen, damit mein Mund dein Lob verkünde.“ So beginnt jeden Tag das Morgenlob.');
  await say('abt', 'Kennst du den Grund, warum wir so oft am Tag beten? Er steht in Psalm 119: „Siebenmal am Tag singe ich dein Lob.“');
  note('stundengebet');
  await say('abt', 'Und schau, was ich nach der Vigil auf meinem Platz gefunden habe – die erste verlorene Seite! Sie handelt genau vom Stundengebet.');
  await seite(3);
  await say('abt', 'Nach dem Morgenlob und dem Frühstück beginnt die Arbeitszeit. Bruder Notker wartet im Skriptorium auf dich – die Treppe rechts im Kreuzgang.');
}
async function tinteFertig() {
  if (!(F.gabGall && F.gabNagel && F.gabWasser) || F.tinte) return;
  F.tinte = 1;
  await erz('Bruder Notker zerstößt die Galläpfel, gibt Wasser dazu und legt den rostigen Nagel hinein. Langsam färbt sich die Flüssigkeit tiefschwarz.');
  await say('notker', ['Eisengallustinte! Damit haben Mönche über tausend Jahre lang geschrieben. Sie hält ewig – manchmal frisst sie sich sogar durchs Pergament.', 'Als Dank darfst du dir etwas Besonderes ansehen: unser ältestes Buch, dort links auf dem Ständer. Hier, nimm meine Lupe.']);
  give('lupe');
  await quiz('skript');
}
async function chronik() {
  await ich('„Klöster im Taubertal“. Da steht etwas über Bronnbach – das liegt ja ganz bei uns in der Nähe!');
  await erz('„Im Jahre des Herrn 1151 kamen Mönche des Zisterzienserordens ins Taubertal bei Wertheim. Sie rodeten den Wald, legten das Tal trocken und bauten Wein an. Heute gehört die Anlage dem Main-Tauber-Kreis und ist ein Ort für Kultur, Konzerte und Tagungen.“');
  if (!E.G.answered.bronnbach) await quiz('bronnbach');
}
async function zeitreise() {
  if (F.zeitreise) return ich('Das B leuchtet nicht mehr. Ein ganz normales, wunderschönes B.');
  F.initialeGlueht = 1; E.bgKey = '';
  await ich('Durch die Lupe sieht man winzige Ranken, Vögel, Blätter … und da, mitten im B: ein kleiner Mann in einer Höhle?!');
  SFX.page();
  await erz('Das B beginnt zu glühen. Gold flutet das Skriptorium. Dir wird schwindelig …');
  F.zeitreise = 1; F.initialeGlueht = 0;
  await goZeit('hoehle');
}
async function goZeit(room) {
  let k = 0; E.fx = (g) => { g.fillStyle = `rgba(224,176,74,${Math.min(.9, k++ / 40)})`; g.fillRect(0, 0, W, H); };
  await sleep(700); E.fx = null;
  await goRoom(room);
}
async function heimkehr() {
  await erz('Du trittst in das goldene Licht. Alles wirbelt – Jahrhunderte rauschen an dir vorbei: Mönche, Kathedralen, Bücher, Glocken …');
  await goZeit('skriptorium');
}
async function essen(mitZeichen) {
  if (F.gegessen) return ich('Ich bin satt. Und es war lecker!');
  if (!mitZeichen) return ich('Ich setze mich – aber wie bitte ich um Brot und Wasser, ohne zu reden? Vielleicht mit der Zeichenkarte?');
  if (!has('zeichen')) return ich('Ich kenne die Zeichen noch nicht. In der Küche gibt es dazu bestimmt Hilfe.');
  await ich('(Ich setze mich ans Ende des Tisches. Zuerst: Brot. Ich forme mit Daumen und Zeigefinger einen Kreis.)');
  await erz('Der Mönch neben dir nickt und reicht dir den Brotkorb.');
  await quiz('zeichen2');
  await erz('Er schiebt dir den Wasserkrug hin. Dazu Gemüsesuppe und Käse. Alle essen schweigend, und vorne liest der Lektor. Erstaunlich: So schmeckt man jeden Bissen.');
  F.gegessen = 1; note('schweigen');
}
async function maierGespraech() {
  await say('maier', 'Was machen die Mönche hier eigentlich den ganzen Tag – außer beten? Und was machen Klöster heute überhaupt noch?');
  await quiz('heute');
  await say('maier', ['Interessant! Und dann nehmen die hier jeden auf, der klingelt? Sogar so einen gestressten Typen wie mich?']);
  await quiz('gaeste');
  await say('maier', ['Wie Christus … das hat mir noch keiner gesagt. Hier – das Blatt, mein Lesezeichen. Ich glaube, das gehört euch.', 'Und mein Handy gebe ich jetzt im Klosterladen ab. Für drei Tage!']);
  await seite(6);
}
async function profess() {
  if (!E.G.answered.kapitel) { await say('abt', 'Bevor wir beginnen, eine Frage an unseren Gast:'); await quiz('kapitel'); }
  await erz('Die Gemeinschaft versammelt sich im Kapitelsaal. Lukas kniet vor dem Abt nieder.');
  await say('abt', 'Lukas, was begehrst du?');
  await say('lukas', 'Die Barmherzigkeit Gottes und die Gemeinschaft der Brüder. Ich verspreche Beständigkeit, klösterlichen Lebenswandel und Gehorsam nach der Regel des heiligen Benedikt.');
  SFX.chant();
  await erz('Lukas unterschreibt seine Professurkunde – mit Bruder Notkers frischer Tinte – und legt sie auf das Lesepult. Dann singt er: „Nimm mich auf, Herr, nach deinem Wort, und ich werde leben.“');
  await say('lukas', ['Geschafft! … Ach, und das hier: Diese Seite lag heute Morgen in der Truhe der Gemeinschaft. Ich wollte sie dir schon längst geben!', 'Passt doch, oder? Ab heute gehört mir offiziell gar nichts mehr.']);
  await seite(4);
}
async function finale() {
  if (E.G.done) return say('abt', 'Gute Nacht. Nach der Komplet schweigen wir.');
  if (E.G.seiten.length < 7) { const fehl = [1, 2, 3, 4, 5, 6, 7].filter(n => !E.G.seiten.includes(n)).length; return say('abt', `Es fehlen noch ${fehl} Seite(n). Schau in dein Klosterbuch!`); }
  await say('abt', ['Alle sieben Seiten! Wunderbar! Lass sie mich ansehen …', 'Bevor ich sie einbinde: Weißt du noch, worum es auf jeder Seite geht?']);
  await quiz('seiten');
  [1, 2, 3, 4, 5, 6, 7].forEach(n => take('seite' + n));
  await say('abt', ['Die Regel ist wieder vollständig! Und nun – wie es bei uns Brauch ist – ein kleines Kapitel. Ich stelle dir sieben Fragen zum Tag.']);
  for (const id of ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7']) await quiz(id);
  F.pruefung = 1;
  await quiz('reflexion');
  await say('abt', 'Danke. Jetzt beginnt die Vesper.');
  SFX.bell(3); SFX.chant();
  await erz('Die Glocken läuten. Die Gemeinschaft singt das Abendlob. Auf dem Altar liegt die alte Regel – vollständig, nach 875 Jahren.');
  setClock('19:45'); E.bgKey = '';
  await erz('Nach dem Abendessen kommt die Komplet, das Nachtgebet. Draußen wird es dunkel.');
  setClock('20:15'); E.G.done = true; E.bgKey = '';
  SFX.chant();
  await say('abt', ['Nun beginnt das große Schweigen bis morgen früh.', 'Danke, dass du heute bei uns warst. Komm wieder – die Pforte steht dir offen.']);
  autosave('Spiel beendet');
  await urkunde();
}
function rang(pct) { return pct >= 90 ? 'Abt / Äbtissin ehrenhalber' : pct >= 75 ? 'Prior / Priorin' : pct >= 60 ? 'Mönch / Nonne mit Profess' : pct >= 40 ? 'Novize / Novizin' : 'Postulant / Postulantin'; }
async function urkunde() {
  const p = punkte(), m = maxPunkte(), pct = Math.round(p / m * 100);
  const name = (NET.S && NET.S.benutzer) || 'Gast';
  const html = `<div class="karte urkunde" id="urkundeDruck"><div class="kopf">Abtei Taubenbrunn · Lerngruppe 9 Religion · Pater-Alois-Grimm-Schule Külsheim</div><h2>Urkunde</h2><p>Hiermit wird bestätigt, dass</p><p class="name">${esc(name)}${NET.S && NET.S.klasse ? ' (' + esc(NET.S.klasse) + ')' : ''}</p><p>einen ganzen Tag „Kloster auf Zeit“ erlebt, alle sieben Seiten der Regel Benedikts gefunden und das Kapitel vor dem Abt bestanden hat.</p><div class="werte"><div><b>${p}</b> von ${m}<br>Weisheitspunkte</div><div><b>${pct} %</b><br>Ergebnis</div><div><b>${Math.round(E.G.playtime / 60)} Min.</b><br>Spielzeit</div></div><p class="rang">Ehrentitel: <b>${rang(pct)}</b></p><p class="klein">„Ora et labora“ · ${new Date().toLocaleDateString('de-DE')}</p><p class="klein">Spiel entwickelt von Thorsten von Plotho-Kettner, Religionslehrer an der PAGS Külsheim</p></div>`;
  return new Promise(res => {
    const o = $('karte'); o.innerHTML = html + '<div class="knoepfe"><button class="btn" id="urkDruck">🖨 Drucken / als PDF</button><button class="btn gross" id="karteOk">Fertig</button></div>'; o.classList.add('show');
    $('urkDruck').onclick = () => window.print();
    $('karteOk').onclick = () => { o.classList.remove('show'); res(); };
  });
}
