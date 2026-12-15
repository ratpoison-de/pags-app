/* Kurz & Knapp – Der Fall LEKTRON: Geschichte, Figuren, Aufgaben, Räume
   Grafikadventure für die Klasse 9a (Deutsch, M-Niveau) an der PAGS Külsheim · Entwickler: Thorsten von Plotho-Kettner
   Übungsphase Kurzgeschichte am Text: Wolfgang Borchert, „Nachts schlafen die Ratten doch“ (1947) */
'use strict';

const LOOK = {
  mo: { robe: '#e07a2a', style: 'kurz', hair: '#1e1612', skin: '#8a5a3c' },
  seidel: { kind: 'modern', shirt: '#6a4a8a', pants: '#2f2f3a', style: 'lang', hair: '#b8b8b8', glasses: true },
  grau: { kind: 'suit', shirt: '#5a5a62', pants: '#4a4a52', style: 'glatze', hair: '#d0d0d0', beard: '#d0d0d0', glasses: true },
  hannes: { kind: 'modern', shirt: '#2a4a8a', pants: '#2a4a8a', style: 'kurz', hair: '#a0482a', beard: '#a0482a' },
  lea: { kind: 'modern', shirt: '#3a8a5a', pants: '#34466a', style: 'zopf', hair: '#c8a050', skin: '#f0c8a0' },
  kessler: { kind: 'suit', shirt: '#a8322a', pants: '#2a2a2a', style: 'kurz', hair: '#e8d8a0' }
};

/* ================= Gegenstände ================= */
const ITEMS = {
  plan: { name: 'Hausplan', icon: 'hausplan', desc: 'Der Hausplan des Verlags. Tippe oben auf 🗺, um schnell in einen Raum zu fahren, den du schon kennst.', use: () => openPlan() },
  ausweis: { name: 'Ausweis', desc: 'Mein Besucherausweis: „PRAKTIKUM – KURZ & KNAPP VERLAG“. Damit fährt der Aufzug.' },
  muenze: { name: '1 Euro', icon: 'muenze', desc: 'Eine Ein-Euro-Münze aus dem Sofa. Finderlohn!' },
  kaffee: { name: 'Kaffee', desc: 'Ein Becher Kaffee aus dem Automaten. Schwarz. Sehr schwarz.' },
  zettel: { name: 'Klebezettel', desc: 'Ein leerer gelber Klebezettel vom Empfang.' },
  stift: { name: 'Rotstift', desc: 'Der rote Korrekturstift von Frau Dr. Seidel. Das Werkzeug aller Lektorinnen.' },
  notiz: { name: 'Notiz', desc: 'Mein Zettel: „HALLO HANNES! BITTE KURZ DIE MASCHINE STOPPEN – ES GEHT UM DEN BORCHERT-DRUCK!“' },
  fahne: { name: 'Textfahne', desc: 'Die Druckfahne mit dem Originaltext. Wähle „Benutze“ und tippe sie an, um den Text zu lesen.', use: async () => { openBuch('text'); } },
  karte: { name: 'Chipkarte', desc: 'Leas Chipkarte für den Serverraum im Keller.' },
  stick: { name: 'USB-Stick', desc: 'Der Stick mit der geretteten Originalfassung. Ab damit in die Druckerei!' }
};
const COMBOS = {
  'stift+zettel': async () => { take('zettel'); give('notiz'); SFX.blip(); await ich('Ich schreibe groß und deutlich: „HALLO HANNES! BITTE KURZ DIE MASCHINE STOPPEN – ES GEHT UM DEN BORCHERT-DRUCK!“'); }
};

/* ================= Die 8 Beweise (Merkmale der Kurzgeschichte) ================= */
const SEITEN = {
  1: { ini: '1', titel: 'Unvermittelter Anfang', text: 'Er hatte die Augen zu.', z: () => Z('Er hatte die Augen zu.'), quelle: 'Die Geschichte beginnt mitten im Geschehen. „Er“ wird nicht vorgestellt – seinen Namen Jürgen erfahren wir erst in ' + Z('Jürgen') + '.' },
  2: { ini: '2', titel: 'Wenige Figuren, Alltagsmenschen', text: 'Der hatte ein Messer und einen Korb in der Hand.', z: () => Z('Der hatte ein Messer und einen Korb in der Hand.'), quelle: 'Nur zwei Figuren treten auf: Jürgen und ein älterer Mann ohne Namen. Beide sind gewöhnliche Menschen, keine Helden.' },
  3: { ini: '3', titel: 'Begrenzung von Zeit und Ort', text: 'Das hohle Fenster in der vereinsamten Mauer gähnte blaurot voll früher Abendsonne.', z: () => Z('Das hohle Fenster in der vereinsamten Mauer gähnte blaurot voll früher Abendsonne.'), quelle: 'Ein Ort (Trümmergrundstück), eine kurze Zeit (früher Abend, wenige Minuten). Kein Orts- und kein Zeitsprung.' },
  4: { ini: '4', titel: 'Wendepunkt', text: 'Nachts schlafen die Ratten doch.', z: () => Z('Nachts schlafen die Ratten doch.'), quelle: 'Mit dieser Notlüge kippt die Geschichte: Jürgen wird „mit einmal ganz müde“ und kann sich vorstellen, die Wache aufzugeben.' },
  5: { ini: '5', titel: 'Offenes Ende', text: 'Aber das hörte der Mann schon nicht mehr.', z: () => Z('Aber das hörte der Mann schon nicht mehr.'), quelle: 'Ob der Mann zurückkommt, ob Jürgen nach Hause geht und ein Kaninchen bekommt, bleibt offen. Die Leser denken selbst weiter.' },
  6: { ini: '6', titel: 'Alltagssprache', text: 'Nachts auch. Immerzu. Immer.', z: () => Z('Nachts auch. Immerzu. Immer.'), quelle: 'Kurze Sätze, Ellipsen, Umgangssprache („Pah“, „Na, denn nicht“) und Dialoge ohne Anführungszeichen. Das wirkt echt und knapp.' },
  7: { ini: '7', titel: 'Leitmotiv und Symbol', text: 'Grünes Kaninchenfutter, das war etwas grau vom Schutt.', z: () => Z('Grünes Kaninchenfutter, das war etwas grau vom Schutt.'), quelle: 'Die krummen Beine tauchen immer wieder auf (Leitmotiv). Ratten stehen für den Tod, Kaninchen und das Grün für Leben und Hoffnung (Symbole).' },
  8: { ini: '8', titel: 'Nähe zur Figur', text: 'Jetzt haben sie mich! dachte er.', z: () => Z('Jetzt haben sie mich! dachte er.'), quelle: 'Ein personaler Erzähler (Er-Form) erzählt ganz nah an Jürgen: Wir sehen alles aus seiner Sicht – von unten, durch die krummen Beine – und hören seine Gedanken.' }
};

/* ================= Spickzettel (Merkwissen) ================= */
const NOTES = {
  operatoren: { t: 'Operatoren', x: '<b>Nennen</b>: knapp, ohne Erklärung · <b>Bestimmen</b>: Fachbegriff zuordnen · <b>Belegen/Zitieren</b>: wörtlich, in Anführungszeichen, mit Zeilenangabe · <b>Beschreiben</b>: Wie ist es? · <b>Erklären</b>: Warum ist es so? (weil, deshalb) · <b>Erläutern</b>: erklären + Beispiel/Textstelle · <b>Nachweisen</b>: Behauptung + Textstelle + Erklärung · <b>Deuten</b>: tieferer Sinn („Die Geschichte zeigt, dass …“) · <b>Beziehen auf</b>: Deutung mit eigenem Leben verbinden und begründen.' },
  merkmale: { t: 'Merkmale der Kurzgeschichte', x: '<b>Aufbau:</b> Kürze, unvermittelter Anfang, Wendepunkt, offenes Ende · <b>Figuren & Handlung:</b> Alltagssituation, Alltagsmenschen, wenige Figuren, Begrenzung von Zeit und Ort · <b>Sprache & Bedeutung:</b> Alltagssprache, Leitmotiv, Nähe zur Figur, Deutung zwischen den Zeilen. Nicht jede Kurzgeschichte hat alle Merkmale – meistens aber die meisten.' },
  dreischritt: { t: 'Der Dreischritt', x: '1. Merkmal nennen → 2. Textstelle mit Zeilenangabe → 3. kurz erklären. <i>Beispiel:</i> Die Geschichte hat ein offenes Ende: „Aber das hörte der Mann schon nicht mehr.“ (' + Z('Aber das hörte der Mann schon nicht mehr.') + ') Ob er zurückkommt, erfährt man nicht.' },
  zitieren: { t: 'Richtig zitieren', x: 'Wörtlich abschreiben, nichts verändern, in Anführungszeichen setzen, Zeilenangabe dahinter: (Z. 48) · (Z. 47 f.) · (Z. 94–96). Etwas ausgelassen? → […]. Nur sinngemäß wiedergegeben? → (vgl. Z. 9–11).' },
  borchert: { t: 'Wolfgang Borchert', x: 'Geboren 1921 in Hamburg, gestorben 1947 mit nur 26 Jahren an den Folgen von Krieg und Gefängnis. Er gehört zur <b>Trümmerliteratur</b>: Texte direkt nach dem Zweiten Weltkrieg über Zerstörung, Hunger und Verlust – in knapper, einfacher Sprache. Bekannt: „Das Brot“, „Die Küchenuhr“, „Draußen vor der Tür“.' },
  perspektive: { t: 'Erzählperspektive', x: '<b>Personaler Erzähler:</b> Er-/Sie-Form, aus der Sicht einer Figur, kennt nur deren Gedanken. <b>Ich-Erzähler:</b> Ich-Form. <b>Auktorialer Erzähler:</b> weiß alles über alle, kommentiert. <b>Neutraler Erzähler:</b> wie eine Kamera, keine Gedanken. In Borcherts Geschichte: personal – nah an Jürgen.' },
  stilmittel: { t: 'Stilmittel bei Borchert', x: '<b>Personifikation:</b> „Die Schuttwüste döste.“ · <b>Metapher:</b> „Haargestrüpp“, „Schuttwüste“ · <b>Anapher:</b> „Nachts schlafen … Nachts kannst … Nachts schlafen …“ · <b>Ellipse:</b> „Neun.“ · <b>Wiederholung:</b> „alles kleine Betten“. Frage immer: Welche Wirkung hat das?' },
  symbol: { t: 'Leitmotiv & Symbol', x: '<b>Leitmotiv:</b> kehrt mehrmals wieder (die krummen Beine, die Ratten, das Kaninchen). <b>Symbol:</b> ein Bild steht für etwas anderes – Ratten = Tod, Kaninchen = Leben, grünes Futter = Hoffnung, „grau vom Schutt“ = der Krieg ist noch nicht vorbei.' },
  handlung: { t: 'Innere & äußere Handlung', x: '<b>Innere Handlung:</b> Gedanken und Gefühle („Jetzt haben sie mich! dachte er“). <b>Äußere Handlung:</b> was man von außen sehen kann („Der Mann setzte den Korb ab“).' },
  zeit: { t: 'Erzählzeit & erzählte Zeit', x: '<b>Erzählzeit:</b> so lange dauert das Vorlesen. <b>Erzählte Zeit:</b> so lange dauert die Handlung. Sind beide etwa gleich lang (wie beim Gespräch zwischen Jürgen und dem Mann), spricht man von <b>Zeitdeckung</b>.' },
  notluege: { t: 'Der Titel – eine Notlüge', x: 'Ratten sind gerade nachts aktiv. Der Mann lügt also bewusst – aus Mitgefühl. So kann Jürgen die Totenwache für seinen Bruder aufgeben, ohne sich schuldig zu fühlen. Der Titel hat eine wörtliche und eine übertragene Bedeutung.' },
  checkliste: { t: 'Checkliste für gute Antworten', x: 'Operator erfüllt? · Alle Teilaufgaben? · Zitat wörtlich + richtige Zeile? · Umfang passt zur Punktzahl? · Fachbegriff richtig?' },
  figuren: { t: 'Figuren', x: 'Auftretende Figuren: Jürgen (9 Jahre) und ein älterer Mann mit Korb und krummen Beinen (ohne Namen). Nur erwähnt: der Lehrer, der kleine Bruder (4 Jahre, liegt tot unter den Trümmern), der Vater.' }
};

/* ================= Aufgaben ================= */
const QUIZ = {
  /* --- Kapitel 1: Empfang --- */
  operatoren: { kopf: 'Operatoren-Check am Empfang', type: 'match', ohneText: true, q: 'Mo lässt nur rein, wer die Operatoren kennt. Tippe links einen Operator an, dann rechts, was du tun musst.', pairs: [['Nennen', 'Informationen knapp aufschreiben, ohne Erklärung'], ['Belegen / Zitieren', 'Textstelle wörtlich abschreiben – mit Anführungszeichen und Zeilenangabe'], ['Beschreiben', 'in eigenen Worten geordnet darstellen: Wie ist es?'], ['Erklären', 'Gründe und Zusammenhänge verständlich machen: Warum ist es so?'], ['Nachweisen', 'Behauptung aufstellen, mit Textstelle belegen und kurz erklären'], ['Deuten', 'den tieferen Sinn erklären, der über die Handlung hinausgeht'], ['Beziehen auf', 'die Deutung mit einer Situation aus deinem Leben verbinden und begründen']], note: 'operatoren' },
  operator2: { kopf: 'Operator: Nennen', type: 'mc', ohneText: true, q: 'Die Aufgabe lautet: „<b>Nennen</b> Sie den Ort der Handlung.“ Welche Antwort passt am besten zum Operator?', opts: ['Ein Trümmergrundstück, die Reste eines zerbombten Hauses.', 'Die Geschichte spielt auf einem Trümmergrundstück, weil Borchert damit zeigen will, wie schlimm der Krieg war, und das wirkt auf mich sehr bedrückend, denn …', 'Ich finde den Ort ziemlich gruselig.', 'Der Ort ist nicht so wichtig.'], a: 0, hint: 'Nennen heißt: knapp, ohne Erklärung.', why: '„Nennen“ verlangt nur die Information – kurz und knapp. Eine lange Erklärung kostet in der Prüfung Zeit und bringt keinen Extrapunkt.' },

  /* --- Kapitel 2: Lektorat --- */
  lektronFehler: { kopf: 'Was hat LEKTRON kaputt gemacht?', type: 'multi', ohneText: true, q: 'Lies LEKTRONs „verbesserte“ Fassung noch einmal:<div class="lektron">„Es war einmal im Jahr 1947 in der schönen Stadt Hamburg. Dort lebte der mutige Held Jürgen Müller, neun Jahre alt, mit blonden Haaren, mit seinen Eltern, seinen drei Tanten, seinem Opa und seinem Hund Bello. […] Am Ende fanden alle den kleinen Bruder gesund im Keller, sie feierten ein großes Fest und lebten glücklich bis ans Ende ihrer Tage.“</div>Welche Merkmale der Kurzgeschichte hat LEKTRON zerstört? Wähle <b>alle</b> passenden aus und tippe auf „Prüfen“.', opts: [['den unvermittelten Anfang – jetzt gibt es eine Einleitung', true], ['das offene Ende – jetzt gibt es ein Happy End', true], ['die wenigen Figuren – jetzt gibt es viele Nebenfiguren', true], ['die Alltagsmenschen – jetzt gibt es einen „mutigen Helden“', true], ['die Rechtschreibung', false], ['die Überschrift', false]], why: 'LEKTRON hat aus der Kurzgeschichte ein Märchen gemacht („Es war einmal …“, „glücklich bis ans Ende ihrer Tage“). Genau die typischen Merkmale sind weg.', note: 'merkmale' },
  inhalt: { kopf: 'Erst lesen, dann prüfen', type: 'multi', q: 'Lies den Originaltext (oben auf <b>📄 Text</b> tippen). Welche Aussagen zum Inhalt stimmen? Wähle <b>alle</b> richtigen aus.', opts: [['Jürgen ist neun Jahre alt.', true], ['Jürgen bewacht die Trümmer, unter denen sein kleiner Bruder liegt.', true], ['Ein älterer Mann mit einem Korb voller Kaninchenfutter spricht ihn an.', true], ['Der Mann sagt, dass Ratten nachts schlafen.', true], ['Jürgen geht am Ende mit dem Mann nach Hause.', false], ['Der kleine Bruder wird gerettet.', false], ['Jürgens Lehrer kommt vorbei.', false]], why: 'Die Handlung ist kurz: eine Begegnung auf einem Trümmergrundstück am Abend. Der Mann geht, um seine Kaninchen zu füttern – Jürgen wartet.', note: 'figuren' },
  dreischritt: { kopf: 'Der Dreischritt', type: 'order', ohneText: true, q: 'So weist man ein Merkmal am Text nach. Bring die drei Schritte in die richtige Reihenfolge.', items: ['Merkmal nennen', 'Textstelle mit Zeilenangabe anführen', 'kurz erklären, wie die Stelle das Merkmal zeigt'], why: 'Beispiel: Die Geschichte hat ein offenes Ende: „Aber das hörte der Mann schon nicht mehr.“ (' + Z('Aber das hörte der Mann schon nicht mehr.') + ') Ob er wiederkommt, erfährt man nicht.', note: 'dreischritt' },

  /* --- Kapitel 3: Beweise --- */
  wende: { kopf: 'Beweis 4 – Wendepunkt', type: 'stelle', q: 'An einer Stelle kippt die Geschichte: Der Mann sagt etwas, das Jürgen erleichtert. Tippe eine Zeile dieser Stelle an.', ok: 'Ja, hat euer Lehrer euch denn nicht gesagt, dass die Ratten nachts schlafen? Nein, flüsterte Jürgen und sah mit einmal ganz müde aus, das hat er nicht gesagt. Na, sagte der Mann, das ist aber ein Lehrer, wenn er das nicht mal weiß. Nachts schlafen die Ratten doch. Nachts kannst du ruhig nach Hause gehen. Nachts schlafen sie immer. Wenn es dunkel wird, schon.', hint: 'Such die Stelle, die auch im Titel steht.', why: 'Hier ist der Wendepunkt (' + Z('Ja, hat euer Lehrer euch denn') + ' bis ' + Z('Wenn es dunkel wird, schon.') + '). Bis dahin will Jürgen die Wache nie aufgeben. Danach sieht er „mit einmal ganz müde“ aus.' },
  wendeWarum: { kopf: 'Warum ist das der Wendepunkt?', type: 'mc', q: 'Erkläre: Warum ist diese Stelle der Wendepunkt?', opts: ['Ab hier ändert sich Jürgens Haltung: Er darf die Wache aufgeben, wird müde und interessiert sich für die Kaninchen.', 'Weil der Mann hier zum ersten Mal auftaucht.', 'Weil hier der Bruder gefunden wird.', 'Weil die Geschichte hier zu Ende ist.'], a: 0, why: 'Ein Wendepunkt ist eine überraschende Wendung: Eine Figur erfährt etwas Neues oder die Stimmung kippt. Hier wird aus Angst und Starrheit langsam Hoffnung.' },
  ende: { kopf: 'Beweis 5 – Offenes Ende', type: 'multi', q: 'Lies das Ende noch einmal genau. Welche Fragen bleiben <b>offen</b>? Wähle alle aus.', opts: [['Kommt der Mann wirklich zurück?', true], ['Bekommt Jürgen ein weißes Kaninchen?', true], ['Geht Jürgen heute Nacht nach Hause?', true], ['Wie alt ist Jürgen?', false], ['Was ist im Korb des Mannes?', false]], markAfter: () => zeilenVon('Aber das hörte der Mann schon nicht mehr. Er lief mit seinen krummen Beinen auf die Sonne zu. Die war schon rot vom Abend und Jürgen konnte sehen, wie sie durch die Beine hindurchschien, so krumm waren sie. Und der Korb schwenkte aufgeregt hin und her. Kaninchenfutter war da drin. Grünes Kaninchenfutter, das war etwas grau vom Schutt.'), why: 'Alter und Korbinhalt stehen im Text. Aber wie es weitergeht, verrät Borchert nicht – typisch für ein offenes Ende.' },

  borchert: { kopf: 'Aus dem Archiv', type: 'mc', ohneText: true, q: 'Herr Grau zeigt dir eine Nachkriegszeitung von 1947. Borchert gehört zur „Trümmerliteratur“. Was ist damit gemeint?', opts: ['Texte direkt nach dem Zweiten Weltkrieg über Zerstörung, Hunger und Verlust – in knapper, einfacher Sprache', 'Ritterromane über alte Burgruinen', 'Science-Fiction über zerstörte Planeten', 'Gedichte über Baustellen und Abrissbagger'], a: 0, why: 'Nach 1945 lagen viele Städte in Trümmern. Junge Autoren wie Borchert schrieben darüber – ohne Schnörkel, in kurzen Sätzen.', note: 'borchert' },
  anfang: { kopf: 'Beweis 1 – Unvermittelter Anfang', type: 'stelle', q: 'Die Hauptfigur taucht plötzlich auf – ohne dass jemand sie vorstellt. Tippe die Zeile an, in der sie zum <b>ersten Mal</b> vorkommt.', ok: 'Er hatte die Augen zu.', hint: 'Achte auf das erste „er“ im Text.', why: 'Zuerst wird nur der Ort beschrieben. Dann heißt es nur „Er“ (' + Z('Er hatte die Augen zu.') + '). Wer das ist, wie alt und warum er da sitzt, erfahren wir erst nach und nach – den Namen Jürgen erst in ' + Z('Jürgen') + '.' },
  zeitort: { kopf: 'Beweis 3 – Begrenzung von Zeit und Ort', type: 'multi', q: 'Was stimmt über Zeit und Ort der Handlung? Wähle alle richtigen Aussagen aus.', opts: [['Die Handlung spielt an einem einzigen Ort: auf einem Trümmergrundstück.', true], ['Sie spielt an einem frühen Abend, bis die Sonne rot wird.', true], ['Die Begegnung dauert nur wenige Minuten.', true], ['Die Handlung springt zwischen Hamburg und Berlin hin und her.', false], ['Erzählt werden mehrere Wochen aus Jürgens Leben.', false]], why: 'Ein Ort, ein Abend, eine kurze Begegnung. Dass Jürgen „seit Sonnabend schon“ (' + Z('Seit Sonnabend schon') + ') wacht, wird nur erwähnt – nicht erzählt.' },
  abend: { kopf: 'Belege die Tageszeit', type: 'stelle', q: 'Belege mit einer Zeile, dass die Geschichte am <b>Abend</b> spielt. Tippe sie an.', ok: ['Das hohle Fenster in der vereinsamten Mauer gähnte blaurot voll früher Abendsonne.', 'Die war schon rot vom Abend'], hint: 'Such nach dem Wort „Abend“.', why: '„voll früher Abendsonne“ (' + Z('voll früher Abendsonne') + ') und „rot vom Abend“ (' + Z('rot vom Abend') + ') – die Zeitangaben rahmen die Geschichte ein.' },
  perspektive: { kopf: 'Beweis 8 – Nähe zur Figur', type: 'mc', q: '<b>Bestimme</b> die Erzählperspektive.', opts: ['personaler Erzähler: Er-Form, wir erleben alles aus Jürgens Sicht und kennen nur seine Gedanken', 'Ich-Erzähler: Jürgen erzählt selbst', 'auktorialer Erzähler: weiß alles über alle Figuren und kommentiert', 'neutraler Erzähler: beschreibt nur von außen, keine Gedanken'], a: 0, hint: 'Steht da „ich“ oder „er“? Und wessen Gedanken kennen wir?', why: 'Es heißt „er“ und „Jürgen“ – also kein Ich-Erzähler. Wir kennen nur Jürgens Gedanken, nicht die des Mannes. Sogar die Blickrichtung ist Jürgens: Er sieht den Mann von unten, durch dessen Beine.', note: 'perspektive' },
  gedanken: { kopf: 'Belege Jürgens Gedanken', type: 'stelle', q: 'Tippe eine Zeile an, in der wir Jürgens Gedanken direkt „hören“.', ok: ['Jetzt haben sie mich! dachte er.', 'Lauter kleine Betten sind das, dachte er, alles kleine Betten.'], hint: 'Such nach dem Wort „dachte“.', why: '„Jetzt haben sie mich! dachte er.“ (' + Z('Jetzt haben sie mich! dachte er.') + ') und „Lauter kleine Betten sind das, dachte er“ (' + Z('Lauter kleine Betten sind das, dachte er') + ') – so nah kommt nur ein personaler Erzähler an eine Figur heran.' },

  sprache: { kopf: 'Beweis 6 – Alltagssprache', type: 'multi', q: 'Woran erkennst du Borcherts Alltagssprache? Wähle alle richtigen Aussagen aus.', opts: [['viele kurze Sätze und Satzfetzen (Ellipsen)', true], ['wörtliche Rede in Dialogen – sogar ohne Anführungszeichen', true], ['umgangssprachliche Wörter wie „Pah“, „Na, denn nicht“, „Donnerwetter“', true], ['lange, verschachtelte Sätze mit vielen Fremdwörtern', false], ['Reime am Ende der Zeilen', false]], why: 'Borchert schreibt, wie Menschen sprechen. Ungewöhnlich: Er setzt keine Anführungszeichen – Erzähltext und Rede gehen ineinander über.' },
  ellipse: { kopf: 'Finde eine Ellipse', type: 'stelle', q: 'Eine <b>Ellipse</b> ist ein unvollständiger Satz. Tippe eine Zeile an, in der Jürgen in einer Ellipse antwortet.', ok: ['Neun.', 'Nachts auch. Immerzu. Immer.', 'Seit Sonnabend schon', 'Erst vier.', 'Unser Lehrer.'], hint: 'Schau dir Jürgens ganz kurze Antworten an.', why: 'Zum Beispiel „Neun.“ (' + Z('Neun.') + ') oder „Nachts auch. Immerzu. Immer.“ (' + Z('Nachts auch. Immerzu. Immer.') + '). Die Satzfetzen wirken knapp und angespannt – Jürgen will nicht viel verraten.' },
  stilmittel: { kopf: 'Stilmittel in der Druckerei', type: 'match', q: 'Hannes hat die Druckplatten durcheinandergebracht. Ordne jeder Textstelle das passende Stilmittel zu.', pairs: [['„Die Schuttwüste döste.“ (' + Z('Die Schuttwüste döste.') + ')', 'Personifikation'], ['„das Haargestrüpp“ (' + Z('Haargestrüpp') + ')', 'Metapher'], ['„Nachts schlafen … Nachts kannst … Nachts schlafen …“ (' + Z('Nachts schlafen die Ratten doch. Nachts kannst du ruhig nach Hause gehen. Nachts schlafen sie immer.') + ')', 'Anapher'], ['„Neun.“ (' + Z('Neun.') + ')', 'Ellipse'], ['„Lauter kleine Betten sind das, dachte er, alles kleine Betten.“ (' + Z('Lauter kleine Betten') + ')', 'Wiederholung']], note: 'stilmittel' },
  wirkung: { kopf: 'Wirkung', type: 'mc', q: 'Der Text beginnt mit: „Das hohle Fenster in der vereinsamten Mauer gähnte […]. Die Schuttwüste döste.“ Welche <b>Wirkung</b> haben die Personifikationen?', opts: ['Die zerstörte Stadt wirkt wie ein müdes, lebendiges Wesen – die Stimmung ist still, leer und bedrückend.', 'Sie zeigen, dass die Stadt bald wieder aufgebaut wird.', 'Sie machen die Geschichte lustig.', 'Sie erklären, wer Jürgen ist.'], a: 0, why: 'Die Trümmer „gähnen“ und „dösen“: Alles wirkt erschöpft und verlassen. So entsteht gleich am Anfang eine bedrückende Stimmung.' },
  symbol: { kopf: 'Beweis 7 – Leitmotiv und Symbol', type: 'match', q: 'Ordne zu: Wofür stehen die Bilder in der Geschichte?', pairs: [['die krummen Beine (kommen immer wieder)', 'Leitmotiv: Jürgen sieht den Mann von unten – durch dessen Beine hindurch'], ['die Ratten', 'Tod und Jürgens Angst um seinen toten Bruder'], ['die Kaninchen', 'Leben, Wärme und eine Aufgabe für die Zukunft'], ['grünes Kaninchenfutter, „grau vom Schutt“', 'Hoffnung, die noch vom Krieg überdeckt ist'], ['die kleinen Kuhlen im Schutt („Betten“)', 'erinnern an Gräber – Jürgen denkt an den Bruder']], why: 'Leitmotive kehren wieder, Symbole stehen für etwas anderes. Borchert sagt nie direkt „Jürgen trauert“ – die Bilder zeigen es (Deutung zwischen den Zeilen).', note: 'symbol' },

  figuren: { kopf: 'Beweis 2 – Wenige Figuren', type: 'multi', q: 'Welche Figuren treten in der Geschichte <b>wirklich auf</b> (nicht nur erwähnt)? Wähle alle aus.', opts: [['Jürgen', true], ['der ältere Mann mit dem Korb', true], ['Jürgens Lehrer', false], ['Jürgens kleiner Bruder', false], ['Jürgens Vater', false]], why: 'Nur zwei Figuren handeln. Lehrer, Bruder und Vater werden nur erwähnt – typisch: wenige Figuren, andere bleiben am Rand.' },
  namenlos: { kopf: 'Alltagsmenschen', type: 'mc', q: 'Der Mann hat keinen Namen. <b>Erkläre</b>: Was zeigt das?', opts: ['Er könnte jeder sein – ein ganz gewöhnlicher Mensch. Das ist typisch für Alltagsmenschen in Kurzgeschichten.', 'Borchert hat den Namen vergessen.', 'Der Mann ist ein Geheimagent.', 'In Kurzgeschichten sind Namen verboten.'], a: 0, why: 'Keine Helden, sondern gewöhnliche Menschen: ein Junge, ein älterer Mann mit Kaninchen. Gerade deshalb können sich die Leser in sie hineinversetzen.' },
  fehler1: { kopf: 'Fehler-Detektiv 1/4', type: 'mc', q: 'Aufgabe: „<b>Belegen</b> Sie, dass Jürgen müde wird.“ (1 P)<div class="antwort">Leas Antwort: „Nein, flüsterte Jürgen und sah mit einmal ganz müde aus“ (Z. 12).</div>Was ist falsch?', opts: ['Die Zeilenangabe stimmt nicht – richtig ist ' + Z('Nein, flüsterte Jürgen und sah mit einmal ganz müde'), 'Das Zitat ist nicht wörtlich.', 'Der Operator wurde nicht beachtet.', 'Alles richtig.'], a: 0, why: 'Das Zitat ist korrekt, aber die Zeile falsch – das kostet in der Prüfung den Punkt. Immer am Text nachzählen!', note: 'checkliste' },
  fehler2: { kopf: 'Fehler-Detektiv 2/4', type: 'mc', q: 'Aufgabe: „<b>Erklären</b> Sie, warum Jürgen auf dem Trümmergrundstück bleibt.“ (2 P)<div class="antwort">Leas Antwort: Jürgen sitzt auf den Trümmern und hält einen großen Stock fest.</div>Was ist falsch?', opts: ['Operator nicht beachtet: Lea beschreibt nur, sie nennt keinen Grund (sein toter Bruder liegt unter den Trümmern, er will ihn vor den Ratten schützen).', 'Die Zeilenangabe fehlt – sonst ist alles richtig.', 'Das Zitat ist falsch.', 'Alles richtig.'], a: 0, why: 'Erklären heißt: Warum? Signalwörter: weil, deshalb. Zum Beispiel: Jürgen bleibt, weil sein kleiner Bruder unter den Trümmern liegt und er Angst hat, dass die Ratten ihn fressen (vgl. ' + Z('Wenn du mich nicht verrätst') + ' bis ' + Z('Er ist doch viel kleiner als ich.') + ').' },
  fehler3: { kopf: 'Fehler-Detektiv 3/4', type: 'mc', q: 'Aufgabe: „<b>Zitieren</b> Sie die Stelle, an der der Mann anbietet, ein Kaninchen mitzubringen.“ (1 P)<div class="antwort">Leas Antwort: Der Mann sagt, dass er vielleicht eins mitbringen kann (' + Z('Vielleicht kann ich eins mitbringen.') + ').</div>Was ist falsch?', opts: ['Kein wörtliches Zitat: Die Anführungszeichen und der genaue Wortlaut fehlen.', 'Die Zeilenangabe ist falsch.', 'Das ist die falsche Stelle.', 'Alles richtig.'], a: 0, why: 'Richtig wäre: „Vielleicht kann ich eins mitbringen.“ (' + Z('Vielleicht kann ich eins mitbringen.') + ')', note: 'zitieren' },
  fehler4: { kopf: 'Fehler-Detektiv 4/4', type: 'mc', q: 'Aufgabe: „<b>Bestimmen</b> Sie die Erzählperspektive und belegen Sie.“ (2 P)<div class="antwort">Leas Antwort: Es ist ein Ich-Erzähler, weil man Jürgens Gedanken kennt: „Jetzt haben sie mich! dachte er.“ (' + Z('Jetzt haben sie mich! dachte er.') + ')</div>Was ist falsch?', opts: ['Der Fachbegriff: Es ist ein personaler Erzähler – Er-Form, Sicht von Jürgen.', 'Das Zitat ist falsch.', 'Die Zeilenangabe ist falsch.', 'Alles richtig.'], a: 0, why: 'Das Zitat passt sogar – aber „dachte <b>er</b>“ zeigt: Er-Form, also personaler Erzähler. Ein Ich-Erzähler würde „dachte ich“ schreiben.' },

  /* --- Kapitel 4: LEKTRON --- */
  l_titel: { kopf: 'LEKTRON fragt: der Titel', type: 'mc', q: 'LEKTRON: „RATTEN SIND NACHTAKTIV. DER TITEL IST FALSCH. FEHLER. KORREKTUR: ‚NACHTS SIND DIE RATTEN WACH‘.“ <b>Deute</b> den Titel.', opts: ['Der Satz ist eine Notlüge: Der Mann weiß, dass er nicht stimmt. Aus Mitgefühl gibt er Jürgen einen Grund, die Wache aufzugeben und nach Hause zu gehen.', 'Der Titel ist ein Sachbuch-Fakt über Ratten.', 'Der Mann irrt sich aus Versehen – er kennt sich mit Tieren nicht aus.', 'Der Titel hat mit der Geschichte nichts zu tun.'], a: 0, why: 'Wörtlich ist der Satz falsch – übertragen ist er das Wichtigste der Geschichte: eine Lüge aus Menschlichkeit. Viele Kurzgeschichten-Titel haben eine wörtliche und eine übertragene Bedeutung.', note: 'notluege' },
  l_handlung: { kopf: 'LEKTRON fragt: innen oder außen?', type: 'sort', q: 'LEKTRON: „ICH SEHE NUR, WAS PASSIERT. GEFÜHLE NICHT GEFUNDEN.“ Ordne zu: innere oder äußere Handlung?', cats: ['innere Handlung', 'äußere Handlung'], items: [['„Jetzt haben sie mich! dachte er.“ (' + Z('Jetzt haben sie mich! dachte er.') + ')', 0], ['„Der Mann setzte den Korb ab“ (' + Z('Der Mann setzte den Korb ab') + ')', 1], ['„Lauter kleine Betten sind das, dachte er“ (' + Z('Lauter kleine Betten sind das') + ')', 0], ['„Jürgen hob einen Stein hoch.“ (' + Z('Jürgen hob einen Stein hoch.') + ')', 1], ['„Der Mann stieg über die Mauerreste weg auf die Straße.“ (' + Z('Der Mann stieg über die Mauerreste') + ')', 1]], why: 'Gedanken und Gefühle = innere Handlung. Was man von außen sehen kann = äußere Handlung. Bei Borchert überwiegt die äußere Handlung – Gefühle zeigt er vor allem durch Gesten (der Stock, die Kuhlen im Schutt).', note: 'handlung' },
  l_zeit: { kopf: 'LEKTRON fragt: die Zeit', type: 'mc', ohneText: true, q: 'LEKTRON: „VORLESEZEIT: CA. 6 MINUTEN. DAUER DES GESPRÄCHS: CA. 6 MINUTEN. BEGRIFF?“', opts: ['Zeitdeckung – Erzählzeit und erzählte Zeit sind ungefähr gleich lang.', 'Zeitraffung – es wird viel Zeit in wenigen Sätzen erzählt.', 'Zeitdehnung – die Erzählzeit ist länger als die erzählte Zeit.', 'Rückblende'], a: 0, why: 'Das Gespräch wird fast in Echtzeit erzählt – wie bei einer Kamera. Typisch für Kurzgeschichten mit viel Dialog.', note: 'zeit' },
  l_zitat: { kopf: 'LEKTRON fragt: Zitierweise', type: 'mc', ohneText: true, q: 'LEKTRON: „ZITIERFORMAT PRÜFEN.“ Welche Angabe ist korrekt?', opts: ['„Jürgen machte einen runden Mund“ (' + Z('Jürgen machte einen runden Mund') + ').', 'Jürgen machte einen runden Mund (Zeile ' + zeilenVon('Jürgen machte einen runden Mund')[0] + ').', '„Jürgen machte einen runden Mund“.', '„Jürgen staunte sehr“ (' + Z('Jürgen machte einen runden Mund') + ').'], a: 0, why: 'Anführungszeichen + wörtlicher Text + Zeilenangabe in Klammern. Fehlt eins davon, gibt es Abzug.' },
  l_deutung: { kopf: 'LEKTRON fragt: die Deutung', type: 'gap', ohneText: true, q: 'LEKTRON: „DEUTUNG UNVOLLSTÄNDIG.“ Ergänze die Lücken.', gaps: [{ a: 'Mitgefühl', opts: ['Mitgefühl', 'Strenge', 'Geld'] }, { a: 'Trauer', opts: ['Trauer', 'Langeweile', 'Wut'] }, { a: 'Notlüge', opts: ['Notlüge', 'Strafe', 'Prüfung'] }, { a: 'Hoffnung', opts: ['Hoffnung', 'Angst', 'Hausaufgabe'] }], why: 'So beginnt eine gute Deutung: „Die Geschichte zeigt, dass …“ – und dann der tiefere Sinn, nicht die Handlung.' },

  /* --- Kapitel 5: Reflexion --- */
  bezug: { kopf: 'Beziehen auf dein Leben', type: 'mc', ohneText: true, q: 'Die Geschichte zeigt: Jemand hilft einem anderen mit Mitgefühl aus einer ausweglosen Lage. Welche Situation aus dem Alltag passt am besten dazu?', opts: ['Eine Freundin merkt, dass es mir nach einem Streit schlecht geht. Sie bleibt bei mir und schlägt etwas vor, das mich auf andere Gedanken bringt.', 'Ich bekomme zum Geburtstag ein neues Handy.', 'Mein Bus kommt zehn Minuten zu spät.', 'Unser Team gewinnt ein Fußballspiel.'], a: 0, why: 'Beim „Beziehen auf“ brauchst du eine Situation, die zur <b>Deutung</b> passt – nicht nur zur Handlung. Und du begründest: „…, denn auch dort …“.' },
  r_luege: { kopf: 'Stellung nehmen', type: 'reflect', ohneText: true, q: 'Was meinst du: War die Notlüge des Mannes richtig?', opts: ['Ja – manchmal hilft eine Lüge aus Mitgefühl mehr als die Wahrheit.', 'Eher ja – aber er hätte Jürgen später die Wahrheit sagen sollen.', 'Eher nein – Jürgen hätte ehrlich behandelt werden müssen.', 'Ich bin mir unsicher.'] },
  r_sicher: { kopf: 'Rückblick', type: 'reflect', ohneText: true, q: 'Welches Merkmal der Kurzgeschichte kannst du jetzt am sichersten am Text nachweisen?', opts: ['unvermittelter Anfang', 'Wendepunkt', 'offenes Ende', 'wenige Figuren / Alltagsmenschen', 'Begrenzung von Zeit und Ort', 'Alltagssprache', 'Leitmotiv / Symbol', 'Nähe zur Figur (Erzählperspektive)'] },
  r_ueben: { kopf: 'Ausblick', type: 'reflect', ohneText: true, q: 'Was willst du bis zur Prüfung noch üben?', opts: ['Zitieren mit richtiger Zeilenangabe', 'Operatoren genau beachten', 'Stilmittel erkennen und ihre Wirkung erklären', 'Erzählperspektive bestimmen', 'Deuten und auf mein Leben beziehen', 'Ich fühle mich gut vorbereitet.'] }
};
QUIZ.l_deutung.text = 'Die Geschichte zeigt, dass {0} auch in schlimmen Zeiten helfen kann. Der Mann erkennt Jürgens {1}. Mit einer {2} gibt er ihm die Erlaubnis, die Wache aufzugeben. Die Kaninchen schenken Jürgen wieder {3}.';

/* ================= Story ================= */
const STORY = {
  seitenAnzahl: 8, seiteKopf: '📎 Beweis gesichert!', seitenTab: '📎 Beweise', punkteName: 'Punkte',
  fortschrittText: G => G.seiten.length + '/8',
  seiteLeer: n => `Beweis ${n}: ${SEITEN[n].titel} – noch offen`,
  speakers: {
    ich: { name: 'Du', col: '#ffffff' }, erz: { name: '', col: '#f3e6c4' },
    mo: { name: 'Mo (Empfang)', col: '#ffb35a' }, seidel: { name: 'Frau Dr. Seidel', col: '#d8b0ff' }, grau: { name: 'Herr Grau', col: '#c8d0d8' },
    hannes: { name: 'Hannes', col: '#8ecbff' }, lea: { name: 'Lea', col: '#8fe3a0' }, kessler: { name: 'Frau Kessler', col: '#ffd23f' }, lektron: { name: 'LEKTRON 3000', col: '#7cff7c' }
  },
  kapitel: {
    1: { clock: '14:00', titel: 'Schnuppertag mit Folgen', text: 'Ein Spiel für die Klasse 9a im Fach Deutsch an der PAGS Külsheim. Heute ist dein Schnuppertag im (erfundenen) Verlag „Kurz &amp; Knapp“. Um 18 Uhr soll das neue Prüfungsheft gedruckt werden – mit Wolfgang Borcherts Kurzgeschichte „Nachts schlafen die Ratten doch“. Doch irgendetwas stimmt nicht …' },
    2: { clock: '14:20', titel: 'Der Text ist in Gefahr', text: 'Im Lektorat herrscht Alarm. Der neue Lektorats-Computer LEKTRON 3000 hat die Kurzgeschichte „verbessert“. Frau Dr. Seidel braucht dich.' },
    3: { clock: '15:00', titel: 'Acht Beweise', text: 'LEKTRON gibt den Originaltext nur frei, wenn du ihm beweist, dass es eine echte Kurzgeschichte ist: acht Merkmale, jedes nachgewiesen am Text. Die Leute im Haus helfen dir – im Lektorat, im Archiv, in der Druckerei und auf der Dachterrasse.' },
    4: { clock: '17:00', titel: 'Showdown im Serverraum', text: 'Alle acht Beweise sind gesichert, Leas Chipkarte hast du auch. Jetzt geht es in den Keller zu LEKTRON 3000. Die Uhr tickt: In einer Stunde läuft die Druckmaschine.' },
    5: { clock: '17:45', titel: 'Druck frei!', text: 'LEKTRON ist abgeschaltet, der Originaltext gerettet. Bring den USB-Stick in die Druckerei, bevor es 18 Uhr ist!' }
  },
  daylight(G) { const h = parseInt(G.clock), m = parseInt(G.clock.slice(3)); return h + m / 60 >= 17 ? 'eve' : 'day'; },
  nope() { return ['Das funktioniert so nicht.', 'Hm. Nein.', 'Das bringt nichts.', 'Kurz und knapp: nein.'][Math.random() * 4 | 0]; },
  cantTake() { return ['Das gehört dem Verlag. Ich lass es lieber hier.', 'Das kann ich nicht mitnehmen.', 'Praktikum heißt nicht: Büromaterial abstauben.'][Math.random() * 3 | 0]; },
  planRooms: [
    { id: 'dach', n: 'D', x: 4, y: 4, w: 92, h: 18 },
    { id: 'lektorat', n: '2', x: 4, y: 26, w: 92, h: 18 },
    { id: 'foyer', n: 'E', x: 4, y: 52, w: 54, h: 18 }, { id: 'druckerei', n: 'E', x: 60, y: 52, w: 36, h: 18 },
    { id: 'archiv', n: 'K', x: 4, y: 76, w: 54, h: 18 }, { id: 'serverraum', n: 'K', x: 60, y: 76, w: 36, h: 18 }
  ],
  ziele(G) {
    const f = G.flags, s = n => G.seiten.includes(n), q = id => !!G.answered[id];
    const Z = {
      1: [{ t: 'Mit Mo am Empfang reden', ok: f.moGesprochen }, { t: 'Den Operatoren-Check bestehen', ok: q('operator2') }, { t: 'Mit dem Aufzug ins Lektorat (2. OG) fahren', ok: f.imLektorat }],
      2: [{ t: 'Mit Frau Dr. Seidel reden', ok: f.seidelInfo }, { t: 'LEKTRONs Fassung am Bildschirm ansehen', ok: f.lektronFassungGesehen }, { t: 'Herausfinden, was LEKTRON zerstört hat', ok: q('lektronFehler') }, { t: 'Den Originaltext lesen und den Inhalt prüfen', ok: q('inhalt') }, { t: 'Den Dreischritt lernen', ok: q('dreischritt') }],
      3: [
        { t: 'Lektorat (Frau Dr. Seidel): Wendepunkt und offenes Ende', ok: s(4) && s(5) },
        { t: 'Archiv im Keller (Herr Grau): Anfang, Zeit & Ort, Erzählperspektive', ok: s(1) && s(3) && s(8) },
        { t: 'Druckerei (Hannes): Alltagssprache, Leitmotiv & Symbol', ok: s(6) && s(7) },
        { t: 'Dachterrasse (Lea): wenige Figuren – und die Chipkarte', ok: s(2) && (has('karte') || f.serverOffen) }
      ],
      4: [{ t: 'Mit der Chipkarte in den Serverraum (Keller)', ok: f.serverOffen }, { t: 'LEKTRON 3000 alle Fragen beantworten', ok: f.lektronAus }],
      5: [{ t: 'Den USB-Stick Hannes in der Druckerei geben', ok: f.druckLaeuft }, { t: 'Mit Frau Kessler sprechen', ok: G.done }]
    };
    return Z[G.chapter] || [];
  },
  tipp(G) {
    const f = G.flags, s = n => G.seiten.includes(n), q = id => !!G.answered[id];
    switch (G.chapter) {
      case 1: if (!f.moGesprochen || !has('ausweis')) return 'Rede mit Mo am Empfang (links hinter dem Tresen).'; return 'Benutze den Aufzug in der Mitte und fahre in die 2. Etage.';
      case 2: if (!f.seidelInfo) return 'Rede mit Frau Dr. Seidel.'; if (!f.lektronFassungGesehen) return 'Schau dir den Bildschirm auf dem Schreibtisch an.'; return 'Rede noch einmal mit Frau Dr. Seidel.';
      case 3:
        if (!(s(4) && s(5))) return 'Frau Dr. Seidel im Lektorat hat zwei Beweise für dich.';
        if (!f.grauWach && !has('kaffee')) return has('muenze') ? 'Benutze die Münze mit dem Kaffeeautomaten im Foyer.' : 'Herr Grau im Archiv schläft. Kaffee hilft! Im Foyer steht ein Automat – vielleicht findest du im Sofa etwas Kleingeld.';
        if (!f.grauWach) return 'Gib Herrn Grau im Archiv den Kaffee.';
        if (!(s(1) && s(3) && s(8))) return 'Rede mit Herrn Grau im Archiv.';
        if (!f.hannesHoert && !has('notiz')) return 'Hannes hört nichts – er trägt Gehörschutz. Schreib ihm eine Notiz: Benutze den Rotstift (Lektorat) mit dem Klebezettel (Empfang).';
        if (!f.hannesHoert) return 'Gib Hannes in der Druckerei deine Notiz.';
        if (!(s(6) && s(7))) return 'Rede mit Hannes in der Druckerei.';
        return 'Lea sitzt auf der Dachterrasse (Aufzug: D).';
      case 4: if (!f.serverOffen) return 'Benutze die Chipkarte mit dem Kartenleser neben der Serverraum-Tür im Archiv.'; return 'Rede mit LEKTRON 3000.';
      case 5: return 'Geh in die Druckerei (Foyer, Glastür rechts) und gib Hannes den USB-Stick.';
    }
    return '';
  },
  async check() {
    const G = E.G, f = G.flags, s = n => G.seiten.includes(n), q = id => !!G.answered[id];
    if (G.chapter === 1 && f.imLektorat) await chapter(2);
    if (G.chapter === 2 && q('lektronFehler') && q('inhalt') && q('dreischritt') && f.auftrag) await chapter(3);
    if (G.chapter === 3 && G.seiten.length >= 8 && (has('karte') || f.serverOffen)) await chapter(4);
    if (G.chapter === 4 && f.lektronAus) await chapter(5);
  }
};

/* ================= Räume ================= */
const zumAufzug = { id: 'zumAufzug', name: 'Zum Aufzug', x: 110, y: 140, w: 100, h: 10, exit: ['aufzug', 120, 140, 1], walk: [160, 146] };
const ausweisNoetig = G => has('ausweis') ? null : 'Da komme ich ohne Besucherausweis nicht rein. Erst zum Empfang!';

async function etageWaehlen() {
  SFX.blip();
  const c = await choice([
    { t: 'D – Dachterrasse & Kantine', v: 'dach' }, { t: '2 – Lektorat', v: 'lektorat' }, { t: 'E – Foyer & Druckerei', v: 'foyer' }, { t: 'K – Archiv & Serverraum', v: 'archiv' }, { t: '(doch nicht)', v: '' }
  ]);
  if (!c) return;
  await erz('Pling! Der Aufzug fährt …');
  const pos = { dach: [40, 136, 1], lektorat: [160, 140, 0], foyer: [160, 132, 0], archiv: [160, 140, 0] }[c];
  await goRoom(c, ...pos);
}

const ROOMS = {
  /* ---------- Foyer ---------- */
  foyer: {
    name: 'Foyer · Verlag Kurz & Knapp', walk: { x1: 12, x2: 306, y1: 124, y2: 146 }, start: [160, 138],
    spots: [
      { id: 'aufzugtuer', name: 'Aufzug', x: 140, y: 44, w: 40, h: 76, walk: [160, 128], exit: ['aufzug', 120, 140, 1], locked: G => has('ausweis') ? null : 'Am Aufzug ist ein Kartenleser. Ohne Besucherausweis fährt er nicht.', desc: 'Ein Aufzug. Daneben ein Kartenleser.' },
      { id: 'glastuer', name: 'Tür zur Druckerei', x: 272, y: 40, w: 40, h: 80, walk: [290, 128], exit: ['druckerei', 30, 138, 1], locked: ausweisNoetig, desc: 'Durch das Glas sieht man eine riesige Druckmaschine. Es dröhnt.' },
      { id: 'sofa', name: 'Sofa', x: 4, y: 96, w: 38, h: 24, walk: [30, 128], desc: 'Ein rotes Sofa für Besucher.',
        schau: async () => { if (F.muenzeGefunden) return ich('Ein rotes Sofa. Zwischen den Polstern ist nichts mehr.'); F.muenzeGefunden = 1; await ich('Ein rotes Sofa … Moment, da glänzt was zwischen den Polstern!'); give('muenze'); },
        nimm: async () => { if (F.muenzeGefunden) return ich('Das Sofa passt nicht in meine Tasche.'); F.muenzeGefunden = 1; await ich('Ich wühle zwischen den Polstern … Ein Euro!'); give('muenze'); },
        benutze: 'Hinsetzen? Keine Zeit – um 18 Uhr wird gedruckt!' },
      { id: 'automat', name: 'Kaffeeautomat', x: 190, y: 66, w: 22, h: 54, walk: [200, 128], desc: 'Ein Kaffeeautomat. „Kaffee schwarz – 1 €“. Nur Münzen.',
        benutze: async () => ich(has('muenze') ? 'Ich muss die Münze benutzen: „Benutze“, dann die Münze im Rucksack, dann den Automaten.' : 'Ohne Geld gibt der Automat nichts raus. Vielleicht hat jemand Kleingeld verloren?'),
        use: { muenze: async () => { take('muenze'); F.kaffeeGeholt = 1; await erz('Klonk. Brrrrrzzz. Zisch.'); give('kaffee'); await ich('Ein Becher Kaffee. Riecht stark genug, um Tote … äh, Archivare aufzuwecken.'); } } },
      { id: 'klebezettel', name: 'Klebezettel', x: 94, y: 86, w: 12, h: 9, walk: [100, 128], desc: 'Ein Block gelber Klebezettel auf dem Tresen.',
        nimm: async () => { if (has('zettel') || has('notiz') || F.hannesHoert) return ich('Einer reicht mir.'); give('zettel'); await say('mo', 'Klar, nimm dir einen. Die Dinger sind hier das wichtigste Kommunikationsmittel.'); } },
      { id: 'plakat', name: 'Plakat', x: 214, y: 44, w: 44, h: 52, desc: '„NEU! Prüfungsheft Kurzgeschichten – Realschulabschluss. Druck: heute 18:00 Uhr.“ Darauf ein Foto von Trümmern.' },
      { id: 'logo', name: 'Logo', x: 98, y: 12, w: 124, h: 22, noWalk: true, desc: '„KURZ & KNAPP VERLAG“. Passender Name für einen Verlag, der Kurzgeschichten druckt.' },
      { id: 'pflanze', name: 'Pflanze', x: 118, y: 86, w: 20, h: 34, desc: 'Eine Zimmerpflanze. Sie hat schon bessere Tage gesehen.', nimm: 'Die bleibt hier. Sie hat es schwer genug.' }
    ],
    npcs: [
      { id: 'mo', name: 'Mo', x: 84, y: 94, bust: true, o: LOOK.mo, walk: [84, 128], box: [74, 60, 22, 36],
        schau: 'Mo, Azubi zum Medienkaufmann. Headset auf dem Kopf, drei Telefone gleichzeitig.',
        rede: async () => {
          for (;;) {
            const c = await choice([
              { t: 'Hallo! Ich habe heute meinen Schnuppertag.', v: 'hallo', when: G => !G.flags.moGesprochen },
              { t: 'Was ist hier eigentlich los?', v: 'los', when: G => G.flags.moGesprochen },
              { t: 'Kann ich einen Besucherausweis bekommen?', v: 'ausweis', when: G => G.flags.moGesprochen && !has('ausweis') },
              { t: 'Wo finde ich wen?', v: 'wo', when: G => has('ausweis') },
              { t: 'Was macht man als Azubi im Verlag?', v: 'azubi' },
              { t: 'Bis später!', v: 'bye' }
            ]);
            if (c === 'bye') { await say('mo', 'Viel Glück! Und denk an die Uhr: 18 Uhr ist Druck.'); return; }
            if (c === 'hallo') { F.moGesprochen = 1; await say('mo', ['Ah, du bist die Verstärkung aus der 9a! Willkommen bei Kurz & Knapp.', 'Sorry, hier ist gerade Chaos. Seit heute Mittag spinnt LEKTRON 3000 – unser neuer Lektorats-Computer.', 'Er sollte nur Tippfehler finden. Stattdessen „verbessert“ er Texte. Ausgerechnet die Kurzgeschichte für das Prüfungsheft!']); }
            if (c === 'los') await say('mo', ['LEKTRON hat Borcherts Kurzgeschichte „Nachts schlafen die Ratten doch“ umgeschrieben. Um 18 Uhr geht das Heft in Druck.', 'Frau Dr. Seidel, unsere Lektorin, ist im 2. Stock. Die erklärt dir alles.']);
            if (c === 'azubi') await say('mo', ['Ich lerne Medienkaufmann Digital und Print. Empfang, Kundenkontakt, Kalkulation, Marketing …', 'Und Texte lesen. Viele Texte. Deshalb kenne ich mich mit Operatoren aus – die stehen in jedem Prüfungsheft, das wir drucken.']);
            if (c === 'wo') await say('mo', ['Lektorat: 2. Stock, Frau Dr. Seidel. Archiv und Serverraum: Keller, Herr Grau. Druckerei: hier durch die Glastür, Hannes.', 'Die Praktikantin Lea sitzt meistens auf der Dachterrasse. Und mit dem Hausplan kommst du schnell überall hin.']);
            if (c === 'ausweis') {
              await say('mo', ['Klar. Aber Regel im Haus: Wer an Prüfungsheften mitarbeitet, muss die Operatoren kennen. Sonst schreibt man Antworten, die keiner bestellt hat.', 'Kleiner Check, okay?']);
              await quiz('operatoren');
              await say('mo', 'Nicht schlecht! Eine Frage noch – aus der echten Prüfung.');
              await quiz('operator2');
              await say('mo', ['Passt. Hier: dein Besucherausweis und der Hausplan.', 'Der Aufzug ist in der Mitte. Lektorat: 2. Stock. Frau Dr. Seidel wartet schon auf dich!']);
              give('ausweis'); give('plan');
            }
          }
        }
      }
    ]
  },

  /* ---------- Aufzug ---------- */
  aufzug: {
    name: 'Aufzug', walk: { x1: 70, x2: 186, y1: 128, y2: 146 }, start: [120, 140],
    async enter() { await etageWaehlen(); },
    spots: [
      { id: 'tafel', name: 'Bedienfeld', x: 196, y: 24, w: 40, h: 84, walk: [184, 140], desc: 'D – Dach · 2 – Lektorat · E – Foyer · K – Keller.', benutze: etageWaehlen, gehe: etageWaehlen },
      { id: 'spiegel', name: 'Spiegel', x: 80, y: 20, w: 60, h: 60, desc: 'Ich sehe gut aus. Sehr professionell. Wie eine echte Lektorin – oder ein echter Lektor.' }
    ]
  },

  /* ---------- Lektorat ---------- */
  lektorat: {
    name: 'Lektorat · 2. OG', walk: { x1: 12, x2: 306, y1: 124, y2: 146 }, start: [160, 140],
    async enter(first) { if (first) { F.imLektorat = 1; } },
    spots: [
      zumAufzug,
      { id: 'monitor', name: 'Bildschirm', x: 70, y: 70, w: 34, h: 22, walk: [86, 128], desc: 'Seidels Bildschirm.',
        schau: async () => {
          F.lektronFassungGesehen = 1;
          await showCard(`<div class="karte"><div class="kopf">LEKTRON 3000 · optimierte Fassung · v9.81</div><div class="lektron">NACHTS SCHLAFEN DIE RATTEN DOCH – JETZT NOCH BESSER!<br><br>Es war einmal im Jahr 1947 in der schönen Stadt Hamburg. Dort lebte der mutige Held Jürgen Müller, neun Jahre alt, mit blonden Haaren, mit seinen Eltern, seinen drei Tanten, seinem Opa und seinem Hund Bello. Jeden Tag ging er zur Schule und …<br>[… 34 Seiten später …]<br>Am Ende fanden alle den kleinen Bruder gesund im Keller, sie feierten ein großes Fest und lebten glücklich bis ans Ende ihrer Tage.<br><br>LÄNGE: +4 812 %. LESERZUFRIEDENHEIT: OPTIMAL.</div></div>`, 'Oh nein …');
          await ich('Das ist doch keine Kurzgeschichte mehr! Das ist ein … Märchen-Roman!');
        } },
      { id: 'stift', name: 'Rotstift', x: 36, y: 84, w: 20, h: 9, walk: [46, 128], when: G => !G.flags.stiftGenommen, desc: 'Ein roter Korrekturstift.',
        nimm: async () => { F.stiftGenommen = 1; give('stift'); await say('seidel', 'Nimm ihn ruhig mit. Jede Lektorin hat zehn davon.'); } },
      { id: 'fahnen', name: 'Druckfahnen', x: 108, y: 80, w: 26, h: 13, walk: [120, 128], desc: 'Ein Stapel Druckfahnen – Probedrucke mit roten Korrekturzeichen.',
        nimm: async () => { if (has('fahne')) return ich('Eine Fahne habe ich schon.'); if (!F.seidelInfo) return ich('Ich frage lieber erst Frau Dr. Seidel.'); give('fahne'); } },
      { id: 'regal', name: 'Bücherregal', x: 104, y: 10, w: 112, h: 56, noWalk: true, desc: 'Lauter Schulausgaben: Kurzgeschichten, Gedichte, Balladen. Ganz oben: „Kurzgeschichten für die Prüfung – Band 1 bis 12“.' },
      { id: 'pinnwand', name: 'Pinnwand', x: 230, y: 72, w: 70, h: 40, walk: [264, 128], desc: 'Auf einem Zettel steht: „DREISCHRITT! Merkmal – Zitat mit Zeile – Erklärung“. Auf einem anderen: „Geburtstag Hannes: Kuchen!!!“' },
      { id: 'fenster', name: 'Fenster', x: 20, y: 14, w: 64, h: 50, noWalk: true, desc: 'Blick über Külsheim. Irgendwo da unten ist meine Schule.' }
    ],
    npcs: [
      { id: 'seidel', name: 'Frau Dr. Seidel', x: 160, y: 132, dir: -1, o: LOOK.seidel,
        schau: 'Frau Dr. Seidel, Lektorin. Brille auf der Nasenspitze, Rotstift hinter dem Ohr.',
        rede: async () => {
          if (!F.seidelInfo) {
            F.seidelInfo = 1;
            await say('seidel', ['Du bist die Verstärkung aus der 9a? Gott sei Dank! Ich bin Dr. Seidel, Lektorin. Ich prüfe Texte, bevor sie gedruckt werden.', 'Wir drucken heute das Prüfungsheft mit Wolfgang Borcherts „Nachts schlafen die Ratten doch“ – eine Kurzgeschichte von 1947.', 'Aber LEKTRON 3000 hat den Text „optimiert“. Schau dir das auf meinem Bildschirm an. Ich kann nicht mehr hinsehen.']);
            return;
          }
          for (;;) {
            const c = await choice([
              { t: 'Ich habe LEKTRONs Fassung gesehen. Furchtbar!', v: 'fassung', when: G => G.flags.lektronFassungGesehen && !G.answered.lektronFehler },
              { t: 'Wo ist der Originaltext?', v: 'original', when: G => G.answered.lektronFehler && !G.answered.inhalt },
              { t: 'Wie bekomme ich LEKTRON dazu, den Text freizugeben?', v: 'auftrag', when: G => G.answered.inhalt && !G.flags.auftrag },
              { t: 'Welche Beweise hast du für mich?', v: 'beweise', when: G => G.flags.auftrag && !(G.seiten.includes(4) && G.seiten.includes(5)) },
              { t: 'Wer kann mir sonst noch helfen?', v: 'wer', when: G => G.flags.auftrag },
              { t: 'Was macht eine Lektorin eigentlich?', v: 'beruf' },
              { t: 'Bis gleich!', v: 'bye' }
            ]);
            if (c === 'bye') { await say('seidel', 'Beeil dich. Um 18 Uhr läuft die Maschine!'); return; }
            if (c === 'beruf') await say('seidel', ['Ich lese Texte, bevor sie gedruckt werden: Stimmt alles? Ist es verständlich? Passen die Aufgaben?', 'Studiert habe ich Germanistik. Aber das Wichtigste lernt man beim Lesen. Sehr viel Lesen.']);
            if (c === 'fassung') {
              await say('seidel', ['Nicht wahr? Aus einer Kurzgeschichte ist ein Märchen geworden. Zeig mir, dass du siehst, was da kaputt ist.']);
              await quiz('lektronFehler');
              await say('seidel', 'Ganz genau. LEKTRON hat alles „repariert“, was eine Kurzgeschichte ausmacht.');
            }
            if (c === 'original') {
              await say('seidel', ['Zum Glück habe ich noch eine Druckfahne mit dem Original. Hier – mit Zeilennummern wie in der Prüfung.', 'Du kannst sie jederzeit lesen: in deiner Mappe 🗂 unter „📄 Text“ – oder bei jeder Aufgabe oben über „📄 Text“.', 'Lies sie jetzt einmal ganz. Ehrlich ganz! Dann prüfe ich, ob du alles verstanden hast.']);
              if (!has('fahne')) give('fahne');
              openBuch('text');
              await waitBuch();
              await quiz('inhalt');
            }
            if (c === 'auftrag') {
              await say('seidel', ['LEKTRON ist stur. Er gibt das Original nur frei, wenn man ihm <b>beweist</b>, dass es eine echte Kurzgeschichte ist.', 'Er will acht Merkmale – jedes sauber am Text nachgewiesen. Weißt du, wie man ein Merkmal nachweist?']);
              await quiz('dreischritt');
              F.auftrag = 1;
              await say('seidel', ['Perfekt. Acht Beweise also. Zwei bekommst du gleich bei mir.', 'Für die anderen: Herr Grau im Archiv (Keller), Hannes in der Druckerei (Erdgeschoss) und Lea auf der Dachterrasse.', 'Lea hat übrigens die Chipkarte für den Serverraum – da steht LEKTRON.']);
            }
            if (c === 'wer') await say('seidel', ['Herr Grau im Archiv kennt Borchert besser als jeder andere. Aber er schläft gern. Sehr gern.', 'Hannes in der Druckerei ist ein Sprach-Fan – aber er trägt den ganzen Tag Gehörschutz.', 'Und Lea, unsere Praktikantin, schreibt gerade die Musterlösungen. Auf der Dachterrasse.']);
            if (c === 'beweise') {
              if (!E.G.seiten.includes(4)) {
                await say('seidel', 'Beweis Nummer 4: der Wendepunkt. Zeig mir die Stelle, an der die Geschichte kippt.');
                await quiz('wende'); await quiz('wendeWarum'); await seite(4);
              }
              if (!E.G.seiten.includes(5)) {
                await say('seidel', 'Und Beweis Nummer 5: das Ende. LEKTRON hat ein Happy End drangeklebt. Wie endet Borcherts Geschichte wirklich?');
                await quiz('ende'); await seite(5);
                await say('seidel', 'Wunderbar. Jetzt ab zu den anderen. Der Aufzug wartet!');
              }
            }
          }
        }
      }
    ]
  },

  /* ---------- Archiv ---------- */
  archiv: {
    name: 'Archiv · Keller', walk: { x1: 12, x2: 300, y1: 124, y2: 146 }, start: [160, 140],
    t: () => 'day',
    spots: [
      zumAufzug,
      { id: 'servertuer', name: 'Serverraum-Tür', x: 262, y: 40, w: 44, h: 82, walk: [284, 128], exit: ['serverraum', 160, 140, 0], locked: G => G.flags.serverOffen ? null : 'Verschlossen. Daneben ein Kartenleser mit rotem Licht.', desc: 'Eine Stahltür: „SERVERRAUM – LEKTRON 3000. Zutritt nur mit Chipkarte.“' },
      { id: 'leser', name: 'Kartenleser', x: 252, y: 70, w: 9, h: 14, walk: [256, 128], desc: 'Ein Kartenleser. Das Licht ist rot.',
        use: { karte: async () => { if (F.serverOffen) return ich('Schon offen.'); F.serverOffen = 1; take('karte'); SFX.ok(); await erz('Piep. Das Licht springt auf Grün. Die Tür summt.'); if (E.G.seiten.length < 8) await ich('Offen! Aber ohne alle acht Beweise lässt LEKTRON nicht mit sich reden.'); } } },
      { id: 'schreibmaschine', name: 'Schreibmaschine', x: 184, y: 68, w: 30, h: 24, walk: [198, 128], desc: 'Eine uralte Schreibmaschine. Darin ein vergilbtes Blatt.',
        schau: async () => { await ich('Auf dem Blatt steht: „Das hohle Fenster in der vereinsamten Mauer gähnte …“ – der Anfang von Borcherts Geschichte!'); if (!F.grauWach) await ich('Vielleicht weiß Herr Grau mehr. Wenn er mal wach wäre.'); } },
      { id: 'kartons', name: 'Archivkartons', x: 8, y: 14, w: 136, h: 80, noWalk: true, desc: 'Hunderte Kartons: „Manuskripte 1947“, „Prüfungshefte 1998–2025“, „Leserbriefe (böse)“.' },
      { id: 'lampe', name: 'Lampe', x: 190, y: 0, w: 22, h: 24, noWalk: true, desc: 'Eine einsame Glühbirne. Sehr gemütlich. Sehr gruselig.' }
    ],
    npcs: [
      { id: 'grauSchlaf', name: 'Herr Grau (schläft)', x: 153, y: 100, box: [138, 76, 30, 30], walk: [150, 128], when: G => !G.flags.grauWach,
        draw: (g, G, f) => drawGrauSchlaeft(g, 153, 100, f),
        schau: 'Herr Grau, der Archivar. Er schläft tief und fest im Sessel. Und schnarcht.',
        rede: async () => { await ich('Herr Grau? HERR GRAU?'); await erz('Schnarch.'); await ich('Keine Chance. Der braucht was Starkes. Kaffee vielleicht?'); },
        give: { kaffee: async () => {
          take('kaffee'); F.grauWach = 1; SFX.ok();
          await erz('Der Kaffeeduft zieht Herrn Grau die Nase hoch. Er öffnet ein Auge. Dann das zweite.');
          await say('grau', ['Kaffee? Für mich? … Junge Leute sind doch nicht so schlecht wie ihr Ruf.', 'Grau, Archivar. Seit 41 Jahren hier unten. Was führt dich in meine Gruft?']);
        } } },
      { id: 'grau', name: 'Herr Grau', x: 222, y: 134, dir: -1, o: LOOK.grau, when: G => G.flags.grauWach,
        schau: 'Herr Grau. Graue Strickweste, grauer Bart, graue Augenbrauen. Der Name passt.',
        rede: async () => {
          for (;;) {
            const c = await choice([
              { t: 'Wer war Wolfgang Borchert?', v: 'borchert', when: G => !G.answered.borchert },
              { t: 'Ich brauche Beweise für LEKTRON.', v: 'beweise', when: G => G.flags.auftrag && !(G.seiten.includes(1) && G.seiten.includes(3) && G.seiten.includes(8)) },
              { t: 'Was macht ein Archivar?', v: 'beruf' },
              { t: 'Was ist hinter der Stahltür?', v: 'tuer' },
              { t: 'Danke, bis später!', v: 'bye' }
            ]);
            if (c === 'bye') { await say('grau', 'Und mach die Tür leise zu. Die Akten schlafen.'); return; }
            if (c === 'beruf') await say('grau', ['Ich bewahre auf, was andere vergessen. Manuskripte, Briefe, alte Ausgaben.', 'Ohne Archiv wüsste niemand mehr, wie ein Text ursprünglich ausgesehen hat. Heute ein ziemlich wichtiger Punkt, oder?']);
            if (c === 'tuer') await say('grau', ['Der Serverraum. Da steht LEKTRON 3000. Hässlicher Kasten. Brummt den ganzen Tag.', 'Rein kommt man nur mit Chipkarte. Die Praktikantin hat eine, glaube ich.']);
            if (c === 'borchert') {
              await say('grau', ['Wolfgang Borchert. Geboren 1921 in Hamburg. Im Krieg Soldat, schwer krank, mehrmals im Gefängnis, weil er Witze über die Nazis gemacht hat.', 'Nach dem Krieg hat er in nur zwei Jahren fast alles geschrieben, was wir von ihm kennen. 1947 ist er gestorben – mit 26 Jahren.', 'Seine Geschichten spielen in den zerbombten Städten. Man nennt das …']);
              await quiz('borchert');
            }
            if (c === 'beweise') {
              if (!E.G.answered.borchert) { await say('grau', 'Erst ein bisschen Hintergrund, junger Mensch. Frag mich nach Borchert.'); continue; }
              if (!E.G.seiten.includes(1)) {
                await say('grau', ['Beweis 1: der Anfang. Hier ist das Blatt aus der Schreibmaschine.', 'Achte darauf, wie Borchert die Hauptfigur einführt. Oder besser: wie er sie <i>nicht</i> einführt.']);
                await quiz('anfang'); await seite(1);
              }
              if (!E.G.seiten.includes(3)) {
                await say('grau', 'Beweis 3: Zeit und Ort. Wo und wann spielt das Ganze – und wie lange?');
                await quiz('zeitort'); await quiz('abend'); await seite(3);
              }
              if (!E.G.seiten.includes(8)) {
                await say('grau', ['Und Beweis 8, mein Lieblingsbeweis: Wer erzählt? Achte darauf, wie Jürgen den Mann sieht.', 'Er sitzt am Boden. Er sieht zuerst nur … Beine. Krumme Beine.']);
                await quiz('perspektive'); await quiz('gedanken'); await seite(8);
                await say('grau', 'Drei Beweise aus dem Archiv. Und jetzt raus hier – ich muss weiterschlafen … äh, arbeiten.');
              }
            }
          }
        }
      }
    ]
  },

  /* ---------- Serverraum ---------- */
  serverraum: {
    name: 'Serverraum · Keller', walk: { x1: 64, x2: 256, y1: 126, y2: 146 }, start: [160, 140], t: () => 'night',
    locked: G => G.flags.serverOffen ? null : 'Verschlossen.',
    async enter(first) { if (first) { SFX.bad(); await say('lektron', 'BESUCHER ERKANNT. ICH BIN LEKTRON 3000. ICH OPTIMIERE TEXTE. SPRICH MIT MIR – ODER GEH.'); } },
    spots: [
      { id: 'zurueck', name: 'Zurück ins Archiv', x: 110, y: 140, w: 100, h: 10, exit: ['archiv', 280, 136, -1], walk: [160, 146] },
      { id: 'racks', name: 'Serverschränke', x: 8, y: 18, w: 60, h: 104, noWalk: true, desc: 'Blinkende Lämpchen. Hier denkt LEKTRON. Wenn man das denken nennen kann.' },
      { id: 'racks2', name: 'Serverschränke', x: 248, y: 18, w: 60, h: 104, noWalk: true, desc: 'Ein Aufkleber: „Nicht ausschalten! Gez. LEKTRON“.' }
    ],
    npcs: [
      { id: 'lektron', name: 'LEKTRON 3000', x: 160, y: 122, box: [124, 36, 72, 86], walk: [160, 136],
        draw: (g, G, f, talk) => drawLektron(g, 160, 122, f, talk, G.flags.lektronAus),
        schau: () => ich(F.lektronAus ? 'LEKTRON ist aus. Endlich Ruhe.' : 'Ein riesiger Retro-Computer mit grünem Gesicht. Er summt beleidigt.'),
        rede: async () => {
          if (F.lektronAus) return ich('LEKTRON schweigt. Der Bildschirm ist schwarz.');
          if (E.G.seiten.length < 8) return say('lektron', [`DU HAST ${E.G.seiten.length} VON 8 BEWEISEN. UNZUREICHEND.`, 'ICH SPRECHE ERST MIT DIR, WENN ALLE ACHT MERKMALE NACHGEWIESEN SIND.']);
          await say('lektron', ['ACHT BEWEISE ERKANNT. … ANALYSE … ANALYSE …', 'HMPF. DAS SIND KORREKTE NACHWEISE. ABER ICH HABE NOCH FRAGEN. ICH VERSTEHE DIESE GESCHICHTE NICHT.', 'ERSTENS: DER TITEL.']);
          await quiz('l_titel');
          await say('lektron', 'EINE LÜGE … AUS MITGEFÜHL? DIESES KONZEPT IST MIR FREMD. ZWEITENS: ICH SEHE NUR HANDLUNG. WO SIND DIE GEFÜHLE?');
          await quiz('l_handlung');
          await say('lektron', 'DRITTENS: ZEIT.');
          await quiz('l_zeit');
          await say('lektron', 'VIERTENS: DU MUSST RICHTIG ZITIEREN. SONST DRUCKE ICH NICHTS.');
          await quiz('l_zitat');
          await say('lektron', 'LETZTE FRAGE. WAS WILL DIESE GESCHICHTE SAGEN?');
          await quiz('l_deutung');
          await say('lektron', ['… DIE GESCHICHTE ZEIGT, DASS MITGEFÜHL HELFEN KANN …', 'ICH VERSTEHE. KÜRZER IST … MANCHMAL … MEHR. MEHR STEHT … ZWISCHEN DEN ZEILEN.', 'ORIGINALTEXT WIRD FREIGEGEBEN. ICH SCHALTE MICH JETZT AB, UM NACHZUDENKEN. ÜBER … GEFÜHLE.']);
          F.lektronAus = 1; SFX.ok();
          await erz('Ein USB-Stick klackt aus einem Schlitz. Der grüne Bildschirm wird schwarz.');
          give('stick');
          await ich('Geschafft! Jetzt schnell in die Druckerei!');
        }
      }
    ]
  },

  /* ---------- Druckerei ---------- */
  druckerei: {
    name: 'Druckerei · Erdgeschoss', walk: { x1: 12, x2: 306, y1: 124, y2: 146 }, start: [30, 138],
    locked: ausweisNoetig,
    async enter(first) { if (first) await erz('WUMM-WUMM-WUMM. Die Druckmaschine ist so laut, dass der Boden vibriert.'); },
    spots: [
      { id: 'zumFoyer', name: 'Zurück ins Foyer', x: 0, y: 60, w: 12, h: 64, exit: ['foyer', 288, 134, -1], walk: [14, 136] },
      { id: 'maschine', name: 'Druckmaschine', x: 70, y: 52, w: 170, h: 68, walk: [150, 128], desc: 'Eine Offset-Druckmaschine. Vier Walzen, Tausende Seiten pro Stunde.', benutze: 'Ich drücke da lieber nicht auf irgendwelche Knöpfe.' },
      { id: 'notaus', name: 'Not-Aus', x: 248, y: 90, w: 14, h: 14, walk: [255, 128], desc: 'Ein roter Not-Aus-Knopf.', benutze: 'Nur im Notfall! Und ein Hannes, der mich nicht hört, ist kein Notfall.' },
      { id: 'papier', name: 'Papierstapel', x: 8, y: 92, w: 34, h: 28, desc: 'Tausende leere Seiten. Bald steht darauf Borchert. Hoffentlich der echte.' },
      { id: 'plakatLaut', name: 'Plakat', x: 276, y: 22, w: 36, h: 44, noWalk: true, desc: '„LAUT! Gehörschutz tragen!“ Deshalb also.' },
      { id: 'plakatGb', name: 'Gutenberg-Plakat', x: 16, y: 24, w: 40, h: 30, noWalk: true, desc: 'Johannes Gutenberg, um 1450: Er erfand den Buchdruck mit beweglichen Lettern. Ohne ihn gäbe es diesen Verlag nicht.' }
    ],
    npcs: [
      { id: 'hannes', name: 'Hannes', x: 196, y: 136, dir: -1, o: LOOK.hannes,
        draw: (g, G, f, talk) => { drawPerson(g, 196, 136, LOOK.hannes, 0, -1, talk && (f >> 3) % 2 === 0); if (!G.flags.hannesHoert) { const p = painter(g); p.r(190, 98, 3, 6, '#ffd23f'); p.r(199, 98, 3, 6, '#ffd23f'); p.r(191, 96, 10, 1, '#333'); } },
        schau: () => ich(F.hannesHoert ? 'Hannes, der Drucker. Den Gehörschutz hat er jetzt um den Hals.' : 'Hannes, der Drucker. Riesiger gelber Gehörschutz auf den Ohren.'),
        rede: async () => {
          if (!F.hannesHoert) { await ich('HANNES! HALLO! HAAAANNES!'); await say('hannes', 'Wie? Was? Ich hör nix! Mach’s schriftlich!'); return; }
          if (E.G.chapter >= 5 && has('stick')) return say('hannes', 'Der Stick? Her damit! Gib ihn mir!');
          for (;;) {
            const c = await choice([
              { t: 'Ich brauche Beweise für LEKTRON.', v: 'beweise', when: G => G.flags.auftrag && !(G.seiten.includes(6) && G.seiten.includes(7)) },
              { t: 'Was macht ein Drucker?', v: 'beruf' },
              { t: 'Warum magst du Borchert?', v: 'borchert' },
              { t: 'Danke, Hannes!', v: 'bye' }
            ]);
            if (c === 'bye') { await say('hannes', 'Gern! Ich setz den Gehörschutz wieder auf. Wenn was ist: schriftlich!'); return; }
            if (c === 'beruf') await say('hannes', ['Medientechnologe Druck heißt das offiziell. Drei Jahre Ausbildung.', 'Ich richte die Maschine ein, mische Farben, kontrolliere jeden Bogen. Wenn ein Fehler drin ist, druckt er sich 10 000-mal.']);
            if (c === 'borchert') await say('hannes', ['Weil der nicht labert! Kurze Sätze. Peng, peng, peng.', 'Ich muss den Text ja Buchstabe für Buchstabe auf die Platte bringen. Bei Borchert sitzt jedes Wort.']);
            if (c === 'beweise') {
              if (!E.G.seiten.includes(6)) {
                await say('hannes', ['Sprache! Mein Thema. Hör mal, wie die reden: „Neun.“ – „Pah.“ – „Na, denn nicht.“', 'So redet man echt. Woran erkennst du Borcherts Sprache?']);
                await quiz('sprache'); await quiz('ellipse'); await seite(6);
              }
              if (!E.G.seiten.includes(7)) {
                await say('hannes', ['Und jetzt Bilder. Mist – mir sind vorhin die Druckplatten mit den Stilmitteln runtergefallen. Hilfst du mir sortieren?']);
                await quiz('stilmittel'); await quiz('wirkung');
                await say('hannes', ['Danke! Und jetzt das Wichtigste: Borchert sagt nie „Jürgen ist traurig“. Er zeigt es mit Bildern, die immer wiederkommen.', 'Krumme Beine, Ratten, Kaninchen … Wofür steht das alles?']);
                await quiz('symbol'); await seite(7);
                await say('hannes', 'Stark. Wenn du mal Drucker werden willst – melde dich!');
              }
            }
          }
        },
        give: {
          notiz: async () => {
            take('notiz'); F.hannesHoert = 1; SFX.blip();
            await erz('Hannes liest den Zettel, grinst und drückt einen Knopf. Die Maschine wird leiser. Er schiebt den Gehörschutz in den Nacken.');
            await say('hannes', ['Borchert-Druck? Logisch, dass ich da helfe! Ich bin Hannes. Drucker. Und heimlicher Borchert-Fan.', 'Frag mich, was du brauchst.']);
          },
          zettel: async () => { await say('hannes', 'Ein leerer Zettel? Ich hör nix – und lesen kann ich da auch nix!'); },
          stick: async () => {
            take('stick'); F.druckLaeuft = 1; SFX.ok(); setClock('17:58');
            await say('hannes', ['Der Originaltext! Zwei Minuten vor sechs – knapper geht’s nicht!', 'Platte belichten … Farbe … und LOS!']);
            await erz('WUMM-WUMM-WUMM. Die ersten Seiten fliegen aus der Maschine. Auf jeder steht: „Das hohle Fenster in der vereinsamten Mauer gähnte …“');
            await finale();
          }
        }
      },
      { id: 'kessler', name: 'Frau Kessler', x: 120, y: 140, dir: 1, o: LOOK.kessler, when: G => G.flags.druckLaeuft,
        schau: 'Frau Kessler, die Verlegerin. Ihr gehört der ganze Laden.',
        rede: async () => { if (E.G.done) { await say('kessler', 'Danke noch einmal! Deine Urkunde kannst du im Menü jederzeit wieder ansehen.'); await urkunde(); return; } await finale(); } }
    ]
  },

  /* ---------- Dachterrasse ---------- */
  dach: {
    name: 'Dachterrasse & Kantine', walk: { x1: 30, x2: 300, y1: 124, y2: 146 }, start: [40, 136],
    spots: [
      { id: 'kantine', name: 'Tür zur Kantine (Aufzug)', x: 0, y: 30, w: 30, h: 92, walk: [34, 132], exit: ['aufzug', 120, 140, 1], desc: 'Die Kantine. Dahinter der Aufzug.' },
      { id: 'aussicht', name: 'Aussicht', x: 140, y: 30, w: 170, h: 58, noWalk: true, desc: 'Blick über Külsheim. Da hinten der Kirchturm. Ziemlich schön hier oben.' },
      { id: 'tisch', name: 'Tisch', x: 104, y: 96, w: 34, h: 12, desc: 'Leas Notizen: „Musterlösungen Prüfungsheft – Entwurf“. Ganz viele durchgestrichene Zeilenangaben.' }
    ],
    npcs: [
      { id: 'lea', name: 'Lea', x: 160, y: 136, dir: -1, o: LOOK.lea,
        schau: 'Lea, Praktikantin. Sie starrt verzweifelt auf ihre Notizen.',
        rede: async () => {
          for (;;) {
            const c = await choice([
              { t: 'Hi! Alles okay?', v: 'hi', when: G => !G.flags.leaHi },
              { t: 'Ich brauche einen Beweis für LEKTRON.', v: 'beweis', when: G => G.flags.leaHi && G.flags.auftrag && !G.seiten.includes(2) },
              { t: 'Soll ich mir deine Musterlösungen ansehen?', v: 'fehler', when: G => G.flags.leaHi && !G.answered.fehler4 },
              { t: 'Kann ich deine Chipkarte für den Serverraum haben?', v: 'karte', when: G => G.flags.leaHi && !has('karte') && !G.flags.lektronAus },
              { t: 'Wie ist das Praktikum so?', v: 'prakt', when: G => G.flags.leaHi },
              { t: 'Tschüss!', v: 'bye' }
            ]);
            if (c === 'bye') { await say('lea', 'Bis später!'); return; }
            if (c === 'hi') { F.leaHi = 1; await say('lea', ['Ehrlich? Nein. Ich soll die Musterlösungen fürs Prüfungsheft schreiben.', 'Und Frau Dr. Seidel sagt, da sind Fehler drin. Ich finde sie nicht! Ich sehe nur noch Buchstaben.']); }
            if (c === 'prakt') await say('lea', ['Eigentlich cool! Ich mache eine Ausbildung zur Medienkauffrau – das ist mein Pflichtpraktikum in der Herstellung.', 'Aber heute? LEKTRON dreht durch, alle rennen rum, und ich hänge an Zeilenangaben fest.']);
            if (c === 'beweis') {
              await say('lea', ['Beweis 2? Wenige Figuren und Alltagsmenschen – das hab ich sogar schon notiert! Prüf mal, ob es stimmt.']);
              await quiz('figuren'); await quiz('namenlos'); await seite(2);
            }
            if (c === 'fehler') {
              await say('lea', ['Ja, bitte! Vier Aufgaben, vier Antworten von mir. In jeder ist ein Fehler, sagt Frau Dr. Seidel.', 'Benutz die Checkliste: Operator? Zitat? Zeile? Fachbegriff?']);
              for (const k of ['fehler1', 'fehler2', 'fehler3', 'fehler4']) if (!E.G.answered[k]) await quiz(k);
              await say('lea', 'Wow. Danke! Jetzt sehe ich es auch. Das schreibe ich sofort neu.');
            }
            if (c === 'karte') {
              if (!E.G.answered.fehler4) { await say('lea', 'Hilf mir erst mit meinen Musterlösungen, ja? Dann geb ich dir alles, was du willst.'); continue; }
              await say('lea', ['Klar, du hast sie dir verdient. Hier: meine Chipkarte.', 'Der Kartenleser ist im Archiv neben der Stahltür. Aber Vorsicht: LEKTRON ist ziemlich eingebildet.']);
              give('karte');
            }
          }
        }
      }
    ]
  }
};

/* ================= Hilfsfunktionen ================= */
function waitBuch() {
  return new Promise(res => { const o = $('buch'); const iv = setInterval(() => { if (!o.classList.contains('show')) { clearInterval(iv); res(); } }, 200); });
}

async function finale() {
  if (E.G.done) return;
  await say('kessler', ['Da bist du also! Kessler, ich bin die Verlegerin. Frau Dr. Seidel hat mir alles erzählt.', 'Du hast in ein paar Stunden geschafft, was LEKTRON in einer Woche kaputt gemacht hat. Ein echter Text ist wieder ein echter Text.', 'Bevor du gehst: Ich frage alle Praktikanten zum Schluss dasselbe. Beziehen wir die Geschichte mal auf dein Leben.']);
  await quiz('bezug');
  await say('kessler', 'Gut. Und jetzt deine ehrliche Meinung – dafür gibt es keine Punkte, nur meine Neugier.');
  await quiz('r_luege');
  await say('kessler', 'Zwei letzte Fragen für deinen Praktikumsbericht.');
  await quiz('r_sicher'); await quiz('r_ueben');
  await say('kessler', ['Danke! In ein paar Wochen schreibst du deine Abschlussprüfung. Jetzt weißt du, wie man eine Kurzgeschichte knackt:', 'Operator lesen. Text genau lesen. Merkmal nennen, Zitat mit Zeile, erklären. Und zwischen den Zeilen lesen.', 'Hier ist deine Urkunde.']);
  E.G.done = true; setClock('18:00');
  autosave('Spiel beendet');
  await urkunde();
}

async function urkunde() {
  const p = punkte(), m = maxPunkte(), pct = Math.round(p / m * 100);
  const name = (NET.S && NET.S.benutzer) || 'Gast';
  const rang = pct >= 90 ? 'Chef-Lektorin / Chef-Lektor' : pct >= 75 ? 'Lektorin / Lektor' : pct >= 55 ? 'Volontärin / Volontär' : 'Praktikantin / Praktikant mit Zukunft';
  const min = Math.round(E.G.playtime / 60);
  const html = `<div class="karte urkunde" id="urkundeDruck"><div class="kopf">Verlag Kurz &amp; Knapp · Deutsch Klasse 9a · Pater-Alois-Grimm-Schule Külsheim</div><h2>Urkunde</h2><p>Hiermit wird bestätigt, dass</p><p class="name">${esc(name)}${NET.S && NET.S.klasse ? ' (' + esc(NET.S.klasse) + ')' : ''}</p><p>die Kurzgeschichte „Nachts schlafen die Ratten doch“ von Wolfgang Borchert vor LEKTRON 3000 gerettet und alle acht Merkmale der Kurzgeschichte am Text nachgewiesen hat.</p><div class="werte"><div><b>${p}</b><br>von ${m} Punkten</div><div><b>${pct} %</b><br>richtig</div><div><b>${E.G.seiten.length}/8</b><br>Beweise</div></div><p class="rang">Rang: <b>${rang}</b></p><p class="klein">Spielzeit: ${min} Minuten · ${new Date().toLocaleDateString('de-DE')}<br>„Kurz &amp; Knapp – Der Fall LEKTRON“ · ein Grafikadventure für die Klasse 9a (Deutsch) an der PAGS Külsheim · Entwickler: Thorsten von Plotho-Kettner</p></div>`;
  return new Promise(res => {
    const o = $('karte'); o.innerHTML = '<div class="perg">' + html + '<div class="knoepfe"><button class="btn" id="urkDruck">🖨 Drucken / als PDF</button><button class="btn gross" id="karteOk">Fertig</button></div></div>'; o.classList.add('show');
    $('urkDruck').onclick = () => window.print();
    $('karteOk').onclick = () => { o.classList.remove('show'); res(); };
  });
}

/* „Benutze … mit …“ bei Personen wirkt wie „Gib … an …“ */
for (const r of Object.values(ROOMS)) for (const n of (r.npcs || [])) if (n.give && !n.use) n.use = n.give;
