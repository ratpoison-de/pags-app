# PAGS-App

Info-App der **Pater-Alois-Grimm-Schule (PAGS) Külsheim** im Design von [pags-kuelsheim.de](https://pags-kuelsheim.de).

Entwickelt von **Thorsten von Plotho-Kettner** (t.von.plotho-kettner@pagskuelsheim.de).

| Seite | Zweck |
|---|---|
| `index.html` | Startseite mit beiden Einstiegen |
| `kennenlernen.html` | Erstinformation für neue Familien: Konzept, Grundschule, Sekundarstufe, Abschlüsse, Fächer, Ganztag, Anmeldung, Ansprechpartner |
| `PAGS-App_Leitfaden.pdf` | Kurzleitfaden für Eltern, Schüler und Kollegium (5 Seiten) |
| `alltag.html` | Tagesbegleiter: Sekretariat offen/geschlossen, Krankmeldung, Mensa, Ferien 2026/27, Kontakte, Schulordnung, Links – plus **eigene Termine, Notizen und Links** |
| `bildungswege/` | Klasse 9a: interaktive Übersicht „Wie geht’s weiter nach dem Realschulabschluss?“ – Schaubild, Wegfinder, Abschlüsse, Fahrplan (lokal gespeichert), Quiz, PDF zum Download; Assistent-Figur (Klementine, Bit, Olli aus der Assistent-App) in `bildungswege/buddy.js` |
| `religion/jesus-quiz/` | Religion Klasse 4a/b: Quizshow „Das große Jesus-Quiz“ für 6 Teams (ca. 60 Min.) zur Klassenarbeit – Runden nach „1, 2 oder 3“, „Wer wird Millionär?“, „Der große Preis“, „Familien-Duell“ und Finale mit Einsatz; Punkte, Joker, Lösungen, Ranking, Siegerehrung, Urkunden; für iPad im Querformat optimiert, Splitscreen mit mitlaufendem Punkte-Logger (Knopf ◫) (als App zum Home-Bildschirm hinzufügbar); PowerPoint im iPad-Format und als 16:9-Beamerfassung zum Download; `logger.html` = Punkte-Logger zur PowerPoint (gespielte Felder werden gesperrt, Punkte automatisch summiert) |
| `geographie/orientierung-5/` | Geographie Klasse 5: Beamer-Präsentation „Sich auf der Erde orientieren“ zur Testvorbereitung – Inputphase (Kontinente & Ozeane, Gradnetz mit drehendem Globus, Luftbild/Karte mit Schieberegler, Maßstab, Himmelsrichtungen, Sonne–Erde–Mond mit Animationen zu Tag/Nacht, Jahr und Mondphasen) und Quiz mit 20 Fragen (je 30-s-Timer, Lösung nach jeder Frage). Steuerung: →/Leertaste/Presenter, F Vollbild, Ü Übersicht, Q zum Quiz, T Timer. `antwortzettel.html` = Antwortzettel zum Drucken (2 pro A4) |
| `deutsch/kurzgeschichte/` | Deutsch Klasse 9a: Grafikadventure „Kurz & Knapp – Der Fall LEKTRON“ zur Übungsphase Kurzgeschichte (ca. 30–40 Min.), siehe unten |
| `deutsch/adventures/` | Deutsch Klasse 9a: Startseite aller Deutsch-Adventures mit einem Konto für alle Spiele, dazu der Lehrerbereich `lehrer.html` (Konten für die Klasse anlegen, Ergebnisse), siehe unten |
| `deutsch/eroerterung/` | Deutsch Klasse 9a: Grafikadventure „Das Geheimnis von Kap Kontra“ zur linearen Erörterung (ca. 40–50 Min.) |
| `deutsch/lyrik/` | Deutsch Klasse 9a: Grafikadventure „Gleis 9a – Nachtzug ins Gedicht“ zur Textbeschreibung Lyrik (ca. 45–60 Min.) |
| `deutsch/lektuere/` | Deutsch Klasse 9a: Grafikadventure „Das Foto – Drei Freunde, drei Wege“ zur Klassenlektüre „Als die Welt uns gehörte“ (ca. 40–55 Min., in Etappen) |
| `religion/kloster/` | Religion Klasse 9: Grafikadventure „Die verlorene Regel – ein Tag im Kloster“ im Stil von Zak McKracken (ca. 90 Min.), siehe unten |
| `werkstatt/` | Lehrkräfte: Prompt-Werkstatt – 45-Minuten-Workshop zum Leitfaden „Claude im Schulalltag“ mit Login und Speicherständen, siehe unten |
| `technik/strom-check/` | Technik Klasse 9: „Strom-Check“ zur Klassenarbeit Elektrotechnik – Lernkarten, Quiz, Ohm-Trainer, Farbcode-Trainer, Vorwiderstand-Trainer, Schaltungs-Labor (Schalter klicken, Lampen sehen, Wertetabellen üben), Probe-Klassenarbeit mit Note, Erklärvideo mit Sprecher (MP4), Lernheft mit allen Arbeitsblättern und Lösungen (PDF), Lernzettel (PDF), QR-Code |
| `technik/strom-check/uebungsklausur/` | Technik Klasse 9: Online-Übungsklausur Elektrotechnik mit 60 Aufgaben (99 Punkte) – Multiple Choice, Richtig/Falsch, Rechenaufgaben, Zuordnungen, Wertetabellen; automatische Auswertung mit Note, Lösungen und Erklärungen, Zwischenspeicherung, Druck als PDF, QR-Code |
| `smv/` | SMV-Pinnwand: Pinnwand wie Taskcards (Spalten, Karten mit Fotos, Herzen, Abstimmung dafür/dagegen/Enthaltung, Aufgaben mit Wer/Bis wann/erledigt, Kommentare, anonyme Karten, Suche, Klassenfilter, Sortierung) plus Live-Notizblock wie Etherpad mit beliebig vielen Unternotizblöcken als Reiter (Yjs, Autorenfarben, Cursor der anderen, Verlauf mit Wiederherstellen). Moderation mit PIN: sperren, Timer für alle, Karte groß auf alle Bildschirme, Zugangscode, Papierkorb. Jede Änderung wird sofort gespeichert (Supabase, siehe `supabase/smv.sql`), live per Realtime-Broadcast plus Abgleich alle 20 s. Protokoll drucken/PDF, Export .txt/.md/.json, QR-Code. Weitere Treffen: `smv/?b=smv-JJJJ-MM-TT` |
| `werwolf/` | Werwolf zu viert: Gesellschaftsspiel für vier Handys mit Raumcode, die App ist der Erzähler. Rollen Werwolf, Seherin, Hexe und Dorfbewohner oder Jäger; alle tippen nachts gleichzeitig, damit sich niemand verrät; Redezeit mit Uhr, geheime Abstimmung, Vorlesefunktion, Rückkehr nach Verbindungsabbruch. Die Rollen liegen nur auf dem Server, jedes Handy bekommt nur, was es wissen darf (Supabase, siehe `supabase/werwolf.sql`) |
| `tagesinfo/` | Beamer-Seite für das Klassenzimmer (Querformat, weiß/schwarz): Digitaluhr oben links (Zeit wird alle 30 s mit dem Server abgeglichen), Datum oben rechts, in der Mitte die „Infos des Tages“ (Schrift passt sich automatisch an, ab vielen Einträgen zweispaltig). F = Vollbild, R = neu laden, Bildschirm bleibt an. `lehrer.html` = Lehrerbereich mit Zugangsschlüssel: Infos je Datum oder „jeden Tag“, wichtig markieren, sortieren, auf anderen Tag kopieren, eigene Tafeln je Klasse (`tagesinfo/?t=9a`). Supabase: `supabase/tagesinfo.sql` |

Veröffentlicht über GitHub Pages: `https://ratpoison-de.github.io/pags-app/`

## Persönliche Daten: Anmeldung und automatisches Speichern

In `alltag.html` kann sich jede Person mit ihrer E-Mail-Adresse anmelden (Anmeldelink per E-Mail, kein Passwort).
Danach werden ihre Einträge automatisch gespeichert und stehen auf jedem Gerät bereit. Jede Person sieht nur ihre eigenen Daten.

- Ohne Anmeldung bleiben die Einträge im Browser des Geräts. Bei der ersten Anmeldung werden sie ins Konto übernommen.
- Gespeichert wird beim Eintragen und Löschen automatisch, offline Geändertes wird nachgeholt.
- Unter „Meine Daten“ kann man sich abmelden und alle eigenen Daten endgültig löschen.

Technik: [Supabase](https://supabase.com) (Auth per Magic Link + Postgres mit Row Level Security). Die Tabelle steht in `supabase/schema.sql`.

### Einrichtung

Eingerichtet im Supabase-Projekt **pags-lernplaner** (EU, Frankfurt), Tabelle `public.pags_alltag`. Offen ist nur Schritt 3 (Anmelde-Adressen).

Für ein neues Projekt:

1. Auf supabase.com ein kostenloses Konto und ein **neues Projekt** anlegen, Region **Central EU (Frankfurt)**.
2. Im Projekt **SQL Editor** öffnen, den Inhalt von `supabase/schema.sql` einfügen und ausführen.
3. **Authentication → URL Configuration**
   - Site URL: `https://ratpoison-de.github.io/pags-app/alltag.html`
   - Redirect URLs: `https://ratpoison-de.github.io/pags-app/**`
4. **Authentication → Sign In / Providers → Email**: aktiviert lassen. „Confirm email“ kann aktiv bleiben.
5. **Project Settings → API**: `Project URL` und den Schlüssel `anon public` kopieren und in `config.js` eintragen.
6. Änderung committen. Nach ca. einer Minute ist die Anmeldung auf der Seite aktiv.

Hinweis: Der kostenlose Supabase-Tarif verschickt nur wenige Anmelde-Mails pro Stunde. Für viele Nutzer unter **Authentication → Emails → SMTP Settings** einen eigenen Mailversand (z. B. das Schul-Postfach) hinterlegen.

## Datenschutz

Gespeichert werden nur die E-Mail-Adresse zur Anmeldung und die selbst eingetragenen Termine, Notizen und Links.
Bevor die App an Eltern oder Schülerinnen und Schüler weitergegeben wird, sollte sie mit der Schulleitung und der/dem Datenschutzbeauftragten abgestimmt werden (Verarbeitungsverzeichnis, Auftragsverarbeitungsvertrag mit Supabase, Datenschutzhinweis).

## Inhalte aktualisieren

Die Schuldaten (Kontakte, Ferien, Links) stehen in `alltag.html` im Block `<script type="application/json" id="pags-data">`.
Stand der Inhalte: Oktober 2026, übernommen von pags-kuelsheim.de.

## Deutsch: DECODE – Operation Rhetorik

`deutsch/stilmittel.html` – Agenten-Adventure für Klasse 9 (14–16 J.): Die KI VOXA manipuliert mit Sprache. In fünf Zonen (Werbeagentur, Social Media, Talkshow, Newsroom, Rede-Labor) werden 30 Stilmittel in realistischen Texten gescannt, Firewalls (6 Fragen, mind. 4 richtig) geknackt und VOXA im Endkampf mit Zeitlimit besiegt. XP, Ränge, Combos, Blitzrunde (60 s) mit Rekord, druckbare Decoder-Lizenz. Spielstand bleibt im Browser des Geräts.
Link: `https://ratpoison-de.github.io/pags-app/deutsch/stilmittel.html` · QR-Code: `deutsch/stilmittel-qr.png`
Definitionen nach der Übersicht „Rhetorische Mittel“ von lehrerfreund.de.

## Deutsch: Villa Kauderwelsch

`deutsch/villa-kauderwelsch.html` – Point-and-Click-Adventure im Stil von Maniac Mansion für Klasse 9a (M-Niveau), passend zur Klassenarbeit „Sprache untersuchen“: Professor Kauderwelsch will alle Sprachregeln löschen. Neun Stationen: Fehlertext, Getrennt-/Zusammenschreibung, Rechtschreibstrategien, Wortarten, Tempora, Aktiv/Passiv, Synonyme/Antonyme, Satzglieder, Kommasetzung. Touchsteuerung fürs iPad, Merkkästen, Wiederholung falscher Aufgaben, Trainingsraum, Urkunde. Spielstand bleibt im Browser des Geräts.
Link: `https://ratpoison-de.github.io/pags-app/deutsch/villa-kauderwelsch.html` · QR-Code: `deutsch/villa-kauderwelsch-qr.png`

## Graduierung – Selbstbewertung (`graduierung/`)

Selbstbewertungsbogen für die Stufen Walker, Hiker, Climber und Freeclimber. Direktlinks: `graduierung/?stufe=walker|hiker|climber|freeclimber`. QR-Codes: `graduierung/QR-Codes_Graduierung.pdf`.

- **Schüler** (`graduierung/index.html`): Name, Datum, Graduierungswoche (Kalenderwoche, Spalte `woche` = Montag), Punkte wählen → „Abgeben“. Die Abgabe wird in Supabase gespeichert (Tabelle `public.graduierung`, Projekt pags-lernplaner). Schüler können nur abgeben, nichts lesen.
- **Lehrer** (`graduierung/lehrer.html`): Zugang nur mit Zugangsschlüssel (in der Datenbank nur als SHA-256-Hash in `public.graduierung_zugang`). „Bewerten“ öffnet eine Seitenleiste mit Lehrerpunkten je Kriterium , einem Gesamtfeld (wird berechnet, kann überschrieben werden) und einem Feld „Bemerkungen Lernbegleiter“; gespeichert über `graduierung_bewerten`. „Drucken“ lädt alle angezeigten Bögen als PDF mit 4 Bögen (A6) pro A4-Seite herunter. Liste mit Filter nach Graduierungswoche (Standard: neueste Woche), Stufe und Name; PDF-Vorschau in einer Seitenleiste mit Herunterladen, Sammel-PDF der angezeigten Abgaben, CSV für Excel, Löschen.
- Gemeinsame Kriterien und PDF-Layout: `graduierung/bogen.js`.

## Praktikum Klasse 9 (`praktikum/`)

Begleit-App für das Betriebspraktikum (Woche ab 16.11.2026). Link: `https://ratpoison-de.github.io/pags-app/praktikum/` · QR-Code: `praktikum/qr-praktikum.png`

- **Schüler** (`praktikum/index.html`): Anmeldung mit Name, Klasse und selbst gewähltem Kennwort (kein E-Mail-Konto nötig). Alles wird automatisch in Supabase gespeichert und ist auf jedem Gerät wieder abrufbar; ohne Netz bleiben die Einträge im Gerät und werden nachgeholt.
  - *Vorbereiten:* Steckbrief des Betriebs, Checkliste, Erwartungen, Verhaltenstipps, „Was tue ich, wenn …“.
  - *Woche:* Tagesbericht für Montag bis Freitag (Arbeitszeit, Tätigkeiten, Gelerntes, Schwieriges, Highlight, Stimmung) mit einem Auftrag pro Tag.
  - *Erkunden:* Betrieb, Berufsbild, Arbeitsvorgang Schritt für Schritt, Interview.
  - *Bericht:* Rückblick mit Selbsteinschätzung; „Bericht erstellen“ baut aus allen Einträgen den Praktikumsbericht, der abschnittsweise überarbeitet, abgegeben und als PDF heruntergeladen werden kann.
- **Lehrer** (`praktikum/lehrer.html`): Zugang mit demselben Zugangsschlüssel wie bei der Graduierung. Übersicht aller Schüler (Betrieb, Tagesberichte Mo–Fr, Stand des Berichts), Lesen in der Seitenleiste (abgegebener Bericht oder aktuelle Einträge), PDF einzeln oder alle als ein PDF, **Drucken** (einzelner Bericht, alle abgegebenen, Übersichtsliste), **CSV-Export** der Übersicht (Excel), Kennwort zurücksetzen, Löschen. Gilt gleich für den Hauptschlüssel und die Klassenzugänge (z. B. 9b).
- Abgegebene Berichte werden als fester Stand gesichert; spätere Änderungen sieht der Lehrer im Bericht erst nach erneutem Abgeben.
- Technik: Tabelle `public.praktikum` und Funktionen `praktikum_*` in `supabase/praktikum.sql`; gemeinsame Logik und PDF-Layout in `praktikum/bericht.js`.
- **Klassen mit Papierbögen** (z. B. Klasse 5, eigener Zugangsschlüssel mit `klasse` in `graduierung_zugang`): Klassenliste (`graduierung_kinder`) auf der Lehrerseite pflegen, „Papierbögen drucken“ erzeugt pro Kind einen kindgerechten Bogen mit QR-Code (2 pro A4). `graduierung/erfassen.html` scannt den QR-Code mit der Kamera (jsQR) und speichert über `graduierung_erfassen`. Jeder Zugang sieht nur Abgaben seiner Klasse. Schlüssel lassen sich über „🔑 Schlüssel ändern“ selbst ändern (`graduierung_schluessel_aendern`); neue Zugänge mit `erst_schluessel = true` werden nach der ersten Anmeldung dazu aufgefordert. Als Web-App installierbar (`graduierung/manifest.webmanifest`).

### Klasse 9b – eigener Lehrerzugang

- Schüler 9b: `https://ratpoison-de.github.io/pags-app/praktikum/9b/` (Klasse ist fest auf 9b gestellt) · QR-Code: `praktikum/qr-praktikum-9b.png`
- Lehrkraft 9b: `https://ratpoison-de.github.io/pags-app/praktikum/9b/lehrer.html` – Anmeldung mit Benutzername und Kennwort. Mit den Startdaten muss die Lehrkraft beim ersten Anmelden eigene Zugangsdaten und ihren Namen festlegen; später über „Zugangsdaten ändern“.
- Die Lehrkraft der 9b sieht nur die 9b. Der Hauptschlüssel der Graduierung (`praktikum/lehrer.html`) sieht nur Klassen ohne eigenen Zugang; Klassenschlüssel der Graduierung (z. B. Klasse 5) öffnen das Praktikum nicht.
- Weitere Klassen: Zeile in `public.praktikum_lehrer` anlegen (siehe `supabase/praktikum.sql`), Link `praktikum/?klasse=9c` bzw. `praktikum/lehrer.html?klasse=9c`.

## Elternumfrage (`elternumfrage/`)

Umfrage-App für Eltern (zuerst Klasse 9a, „Die ersten acht Wochen in der 9a“). Link: `https://ratpoison-de.github.io/pags-app/elternumfrage/` · QR-Code: `elternumfrage/qr-elternumfrage.png`

- **Eltern** (`elternumfrage/index.html`): Konto mit frei gewähltem Benutzernamen und Kennwort (keine E-Mail nötig). Umfrage in Schritten (ein Abschnitt pro Schritt), Zwischenstand bleibt im Gerät. Am Ende wählen die Eltern **mit Namen** (Name, optional Name des Kindes) oder **anonym**. Abgaben mit Namen und die Rückmeldungen des Lehrers sind im Konto sichtbar. „Mein Konto“: Namen, Kennwort ändern, Konto löschen. Andere Klassen: `elternumfrage/?klasse=9b`.
- **Lehrer** (`elternumfrage/lehrer.html`): Zugang mit dem Hauptschlüssel der Graduierung.
  - *Auswertung:* Kennzahlen (Abgaben, mit Namen/anonym, Rücklauf, Ø Zufriedenheit), Schaubilder (Stimmungsbild aller Skalenfragen als an der Mitte ausgerichtete Verteilungsbalken, Durchschnitt je Themenbereich mit Vorrunde, Abgaben pro Tag), Gesprächswünsche, jede Frage mit Balken bzw. Freitexten; Filter alle/mit Namen/anonym; Vergleich mit der vorherigen Runde (gleiche Frage-ID); Drucken/PDF.
  - *Abgaben:* Liste mit Suche und Filtern (offen, Gesprächswunsch …), Einzelansicht in der Seitenleiste, **Rückmeldung an die Eltern** (nur bei Abgabe mit Namen), Haken „erledigt“, Drucken, CSV für Excel. **Löschen** einzeln (✕) oder per Häkchen mehrere auf einmal; bei Abgaben mit Namen lässt sich erlauben, dass die Eltern erneut abgeben.
  - *Umfragen:* öffnen/schließen, bearbeiten (Fragetypen: Skala 1–5, eine Antwort, mehrere Antworten, Freitext, Abschnitte), **als neue Runde kopieren** zum Wiederverwenden, Elternlink kopieren. Fragen sind gesperrt, sobald es Abgaben gibt.
  - *Elternkonten:* Kennwort zurücksetzen, **Konten löschen** einzeln oder per Häkchen mehrere (löscht auch deren Abgaben mit Namen; anonyme Abgaben bleiben).
- **Ergebnisse für Eltern:** Unter *Umfragen* lässt sich je Umfrage „Ergebnisse für Eltern freigeben“ (Standard: aus). Eltern, die teilgenommen haben, sehen dann in ihrer App Schaubilder der Klasse zu Skalen- und Auswahlfragen – ohne Freitexte, Namen, Einzelabgaben und Gesprächswunsch, erst ab 5 Abgaben (`supabase/elternumfrage_ergebnisse.sql`, eingerichtet).
- **Anonymität:** Bei anonymer Abgabe speichert die Datenbank weder Konto noch Namen noch Uhrzeit (nur das Datum). Dass ein Konto teilgenommen hat, steht getrennt und ohne Verweis in `umfrage_teilnahme` (verhindert doppelte Abgaben, auch für den Lehrerzugang nicht lesbar).
- Technik: Tabellen `public.umfrage_*` und Funktionen `umfrage_*` in `supabase/elternumfrage.sql` (Projekt pags-lernplaner, eingerichtet). Die Löschfunktionen stehen in `supabase/elternumfrage_loeschen.sql` (ebenfalls eingerichtet). Gemeinsame Hilfen: `elternumfrage/umfrage.js`.

## Standortgespräche (`standortgespraech/`)

Terminbuchung für die Standortgespräche (zuerst Klasse 9a). Link für Eltern: `https://ratpoison-de.github.io/pags-app/standortgespraech/` · QR-Code: `standortgespraech/qr-standortgespraech.png`

- **Eltern** (`standortgespraech/index.html`): Konto mit Benutzername und Kennwort – dasselbe Konto wie bei der Elternumfrage. Freie Viertelstunden-Termine antippen und buchen (Name, Name des Kindes, freiwillig Telefon und Anliegen). Belegte Termine sind für alle gesperrt und ohne Namen als „belegt“ sichtbar. Den eigenen Termin können Eltern verlegen, die Angaben ändern oder absagen. Ein Termin pro Konto. Andere Klassen: `standortgespraech/?klasse=9b`.
- **Lehrer** (`standortgespraech/lehrer.html`): Zugang mit dem Hauptschlüssel der Graduierung.
  - *Termine:* Sprechzeit anlegen (Tag + Zeitfenster von/bis → automatisch Viertelstunden-Termine; mehrere Fenster pro Tag möglich), einzelne Termine oder ganze Tage löschen, Eltern selbst eintragen, Buchungen bearbeiten, verlegen, absagen. Buchung für Eltern öffnen/schließen.
  - *Meldungen:* jede Buchung, Verlegung, Änderung und Absage; Zähler am Reiter, Hinweisbanner, Abfrage alle 30 Sekunden.
  - *Übersicht:* Tabelle nach Tagen; als PDF herunterladen (ohne Zusatzbibliothek erzeugt), drucken, als Text für Claude kopieren, CSV.
  - *Einstellungen:* Titel, Ort, Hinweis für die Eltern, Elternlink.
- Technik: Tabellen `public.gespraech_*` und Funktionen `gespraech_*` in `supabase/standortgespraech.sql` (Projekt pags-lernplaner, eingerichtet am 15.11.2026). Doppelbuchungen verhindert die Datenbank (eindeutiger Schlüssel auf dem Termin). Meldungen schreibt ein Trigger. E-Mail-Benachrichtigung: stündliche geplante Aufgabe ruft `gespraech_neue_meldungen_melden()` auf (`supabase/standortgespraech_meldung.sql`) und mailt Art und Termin, ohne Namen. Gemeinsame Hilfen: `standortgespraech/gespraech.js`.

## Standortgespräch vorbereiten (`gespraechsvorbereitung/`)

Vorbereitung auf das Standortgespräch der Klasse 9a für Eltern, Schüler und Klassenlehrer.
Link für Familien: `https://ratpoison-de.github.io/pags-app/gespraechsvorbereitung/` · QR-Code: `gespraechsvorbereitung/qr-gespraechsvorbereitung.png`

- **Familien** (`index.html`): Mit dem Zugangscode vom Zettel legt jede Person ein eigenes Konto an (Elternteil oder Schüler/in) – oder Eltern und Kind nutzen ein gemeinsames Konto. Höchstens 4 Konten je Code. Die Bögen bestehen aus Kernaussagen zum Antippen (Smileys, Auswahlknöpfe, Ampel, ++ bis – –), Freitext nur in einer freiwilligen Zeile. Schülerteil (du): Wohlbefinden, Arbeitsverhalten (8 Aussagen), Fächer, Stärken und Zukunft, Ziele und Themen. Elternteil (Sie): Kind und Schule, Einschätzung (dieselben 8 Aussagen), Stärken und Zukunft, Themen und Wünsche. Im PDF erscheinen alle Möglichkeiten als Ankreuzkästchen. Speichert automatisch. Am Ende **PDF zum Ausdrucken** mit Notizseite und Vereinbarungen; freiwillige **Freigabe** für den Klassenlehrer. Der persönliche QR-Code auf dem Zettel trägt den Code schon ein (`?code=…`).
- **Lehrer** (`lehrer.html`, Hauptschlüssel der Graduierung): Schülerliste anlegen (Namen einfügen oder 20 Platzhalter), Zugangscodes als PDF (4 Zettel je A4-Seite mit QR-Code), je Schüler eine **Gesprächsvorlage** zum Antippen (Rahmen, Gesamteindruck, Fächer-Ampel, Arbeits-/Sozialverhalten, Fehlzeiten, Graduierung, Abschlussprognose, Stärken, Entwicklungsfelder, Themen, Vereinbarungen für Schüler/Eltern/Schule, Überprüfung), **Vergleich** Schüler – Eltern – Lehrer (Abweichungen rot), Feld **Rückmeldungen der Fachlehrkräfte** (Freitext, auch im PDF), gebuchter Termin aus der Terminbuchung, PDF je Schüler oder alle zusammen, Leitfaden zur Gesprächsführung, Kennwort zurücksetzen.
- Datenbank: Projekt pags-lernplaner, Tabellen `public.vb_schueler` und `public.vb_konten`, nur über Funktionen erreichbar (`supabase/gespraechsvorbereitung.sql`). Die Löschfunktionen stehen in `supabase/gespraechsvorbereitung_loeschen.sql`.
- **Meine Gesprächsvorbereitung** (`vorbereitung.html`, nur mit dem Hauptschlüssel): eigener Bereich je Schüler, Abschnitte wie die Familienbögen (Wohlbefinden, Leistung und Arbeitsverhalten, Stärken und Zukunft, Schwerpunkte, Vereinbarungen) zum Antippen; darunter jeweils die freigegebenen Antworten von Schüler und Eltern, Arbeitsverhalten im Dreier-Vergleich; PDF je Schüler oder für alle. Gleiche Daten wie die Vorlage im Lehrerbereich.
- Anleitung für Familien (2 Seiten, mit Screenshots): `gespraechsvorbereitung/Anleitung_Standortgespraech_vorbereiten.pdf`

## Englisch: Irregular Verbs Trainer (`englisch/irregular-verbs/`)

Trainer für die 98 unregelmäßigen Verben aus der „List of irregular verbs“ des Englischbuchs (S. 199–201), für Klasse 10 (M-Niveau). Link: `https://ratpoison-de.github.io/pags-app/englisch/irregular-verbs/` · QR-Code: `englisch/irregular-verbs/qr-irregular-verbs.png`

- **Zugang:** Benutzername und Kennwort selbst anlegen (keine E-Mail). Der Lernstand wird nach jeder Antwort in Supabase gespeichert (Tabelle `public.verben`). „⏸ Pause“ oder „Abmelden“ sichert die angefangene Übung; nach dem nächsten Anmelden – auch auf einem anderen Gerät – geht es an derselben Aufgabe weiter. Ohne Netz bleibt der Stand im Gerät und wird nachgeholt.
- **Übungsarten:** Karteikarten, Formen eintippen, Lückensätze, Schnellquiz (mit typischen Fallen wie *buyed*), Wiederholen (gemischt, unsichere Verben zuerst), Probetest mit Punkten und Note.
- **Auswahl:** alle Verben, unsichere, noch nicht geübte, Pakete à 10 in Buchreihenfolge, Muster AAA/ABB/ABA/ABC.
- **Lernstufen** (Leitner): neu → noch unsicher → geübt → gefestigt → sicher → Profi. Falsche Antworten kommen in derselben Runde noch einmal dran.
- Verbliste mit Suche, Musterfilter und Sprachausgabe (britisches Englisch); Fortschritt je Paket, Tage in Folge, Verlauf der Probetests.
- Verbdaten und Beispielsätze: `englisch/irregular-verbs/verbs.js`. Datenbank: `supabase/irregular-verbs.sql`.

## Landing Page aller Schul-Apps (`apps/`)

`https://ratpoison-de.github.io/pags-app/apps/` · QR-Code: `apps/qr/landing.png`

Alle Web-Apps für die PAGS auf einer Seite, getrennt nach **Schülern**, **Lehrkräften** und **Eltern** (auch die Apps aus `pags-lernplaner`, `lerntagebuch`, `unterrichtsplaner` und `tag-der-berufe`). Jede Karte hat „Öffnen“, wo vorhanden „Anleitung“ und einen QR-Code zum Zeigen über das Apple TV (`apps/qr/*.png`). Mit Suchfeld.

**Bilder** (Dezember 2026): Jede Karte zeigt eine Vorschau (`apps/img/vorschau/<name>.webp`, 880 × 550, gleicher Name wie der QR-Code; Tippen öffnet die App). Apps mit Anmeldung sind mit erfundenen Beispieldaten aufgenommen, ohne Zugriff auf die Datenbank. Dazu die Geräte-Collage im Kopf (`apps/img/hero-geraete.webp`) und drei Zeichnungen für die Bereiche (`apps/img/bereich-*.svg`). Neue Karte: Bild mit demselben Namen ablegen und den `<a class="shot">`-Block kopieren.

**Assistent-Figur** (`apps/buddy.js`, aus der Assistent-App wie bei den Bildungswegen): Klementine, Bit oder Olli begleiten durch die Seite. App-Finder (erst Schüler/Lehrkraft/Eltern, dann wofür → die passende Karte leuchtet auf, mit Öffnen und QR-Code), Fragen zu Anmeldung, QR-Codes im Unterricht, Home-Bildschirm und Datenschutz, Tipps, Hinweise je Bereich (einmal pro Gerät), Hilfe bei erfolgloser Suche. Frei verschiebbar; Auswahl oder „Aus“ im Seitenfuß.

## Stimmabgabe Ausbildungsberufe 2026/27

`berufewahl/index.html` – Schülerinnen und Schüler wählen aus der Liste der Ausbildungsberufe genau **2 Berufe** und geben ihre Stimmen ab (Name + Klasse, jede Person nur einmal).
Link: `https://ratpoison-de.github.io/pags-app/berufewahl/` · QR-Code: `berufewahl/qr-berufewahl.png`

- Datenbank: Supabase-Projekt pags-lernplaner, Tabelle `public.berufewahl_stimmen` (per RLS gesperrt), Abgabe nur über `berufewahl_abstimmen()`. SQL: `supabase/berufewahl.sql`
- Lehrerbereich: `berufewahl/lehrer.html` (gleicher Zugangsschlüssel wie Elternumfrage) – Stimmen je Beruf live, Rangliste, Abgaben mit Löschen, PDF über Drucken. Funktionen `berufewahl_lehrer()`, `berufewahl_loeschen()`.
- Auswertung: `select public.berufewahl_ergebnis();` (nur mit Service-Zugang) → JSON in `berufewahl/auswertung.py` geben → PDF mit Stimmen je Beruf (Reihenfolge der Liste) und Rangliste.

## Lehrkräfte: IT-Start für neue Lehrkräfte

`it-start/index.html` – Checkliste für neue Kolleginnen und Kollegen auf Grundlage des Medienkonzepts: 24 Punkte in fünf Bereichen (Zugänge, Unterricht, Datenschutz, Kommunikation, Medienkonzept). Abhaken mit automatischem Datum, Notizen je Punkt, Fortschrittsanzeige, Filter, Drucken/PDF, „Stand kopieren“ als Text sowie Sicherung als Datei speichern und laden (Gerätewechsel). Der Fortschritt bleibt im Browser des Geräts, es gibt keinen Server.
Link: `https://ratpoison-de.github.io/pags-app/it-start/` · QR-Code: `apps/qr/it-start.png`
Die Punkte stehen im Skript im Array `ITEMS`, die Bereiche in `CATS`.

## Schülerseite: Apps und Material (`schueler/`)

`https://ratpoison-de.github.io/pags-app/schueler/` · QR-Code: `schueler/qr-schueler.png` · Plakat (A4): `schueler/Plakat-Schueler-QR.pdf`

Alle Angebote für Schülerinnen und Schüler, getrennt in **Apps** (Planen, Organisieren, Schulalltag, Berufsorientierung) und **Material** (Lernspiele, Trainer, Übungen), jeweils gruppiert nach **Klassenstufe → Fach → Thema**. Filter nach Klasse und Fach, Suche, QR-Code je Karte. Direktlinks: `schueler/?klasse=9`, `schueler/?fach=deutsch`.
Neue Einträge im Skript im Array `ITEMS` ergänzen (`typ: 'app'|'mat'`, `k: [Klassen]`, `fach`, `thema`).

## Azubi-App (`azubi/`)

Begleit-App für Auszubildende – aufgebaut wie die Praktikums-App, mit Ausbildungsnachweis (Berichtsheft) statt Praktikumswoche. Link: `https://ratpoison-de.github.io/pags-app/azubi/` · QR-Code: `azubi/qr-azubi.png` · Fester Gruppenlink: `azubi/?gruppe=Kfz%202026`

- **Auszubildende** (`azubi/index.html`): Anmeldung mit Name, Gruppe und selbst gewähltem Kennwort. Alles wird automatisch gespeichert (auch offline).
  - *Start-Info:* Steckbrief mit Betrieb, Ausbilder und Berufsschule, Beginn und Dauer, Checkliste zum Ausbildungsstart, Ziele, Rechte und Pflichten (BBiG/JArbSchG, Kurzüberblick), Tipps.
  - *Nachweis:* ein Wochennachweis je Ausbildungswoche ab Ausbildungsbeginn (Abteilung, Stunden Betrieb/Schule, Tätigkeiten, Unterweisungen, Berufsschulthemen, Gelerntes, Fragen), Urlaub/Krank/Frei, „Woche fertig“, Hinweis auf offene Wochen.
  - *Ausbildung:* Ausbildungsplan (Abteilungsdurchlauf), Berufsschule, Prüfungen, Kompetenz-Selbsteinschätzung.
  - *Bericht:* Rückblick mit Berichtszeitraum, Ausbildungsbericht (aus Einträgen und Wochennachweisen erzeugt, überarbeitbar, abgebbar, PDF) und Berichtsheft als PDF mit Unterschriftsfeldern für Azubi und Ausbilder.
- **Betreuer** (`azubi/lehrer.html`): Zugang mit dem Hauptschlüssel der Graduierung (nur `klasse is null`). Übersicht (Betrieb, Stand, Wochen offen, Bericht), Lesen in der Seitenleiste (Berichtsheft, abgegebener Bericht, Bericht aus Einträgen), PDF und Drucken (einzeln, alle Berichte, alle Berichtshefte), CSV-Übersicht, Kennwort zurücksetzen, Löschen.
- Technik: Tabelle `public.azubi` und Funktionen `azubi_*` in `supabase/azubi.sql`; Logik und PDF-Layout in `azubi/azubi.js` (nutzt `praktikum/bericht.js` und die lokale jsPDF-Kopie des Praktikums).

## ePub-Finder (`epub-finder/`)

Suche nach gemeinfreien Büchern mit direktem ePub-Download. Quellen: Project Gutenberg (über die Schnittstelle gutendex.com) und Internet Archive (nur gemeinfreie Bibliotheks-Scans, z. B. Sammlungen americana, toronto, europeanlibraries). Filter nach Quelle und Sprache, „Mehr laden“, Merkliste (bleibt im Browser des Geräts). Ohne Suchbegriff zeigt die Startseite die beliebtesten Gutenberg-Bücher der gewählten Sprache.
Link: `https://ratpoison-de.github.io/pags-app/epub-finder/` · QR-Code: `epub-finder/qr-epub-finder.png`

## Religion: Die verlorene Regel – ein Tag im Kloster

`religion/kloster/` – Point-and-Click-Adventure für die Lerngruppe 9 in Religion an der PAGS Külsheim, entwickelt von Thorsten von Plotho-Kettner, zur Reihe „Leben im Kloster“ (ca. 90 Min.). Die Spielerin/der Spieler verbringt als „Novize auf Zeit“ einen Tag in der erfundenen Benediktinerabtei Taubenbrunn im Taubertal und sucht bis zur Vesper die sieben verlorenen Seiten der Regel Benedikts. Verben wie bei Zak McKracken (Gehe zu, Schau an, Nimm, Benutze, Rede mit, Gib), Inventar, Dialoge, Zeitreise zu Benedikt (Subiaco, Monte Cassino), Klosterplan zum Schnellreisen, Klosterbuch mit Auftrag/Tipps/Merkwissen.

- 7 Kapitel entlang des Stundengebets: Pforte (Kloster-ABC) · Vigil/Laudes (Stundengebet, Dormitorium, Noviziat) · Arbeitszeit (Skriptorium, Eisengallustinte, Benedikts Leben, Bronnbach) · Mittagessen (Schweigen, Zeichensprache, Tischlesung, Maß) · Nachmittag (Klostermedizin/Hildegard, Landwirtschaft, Gastfreundschaft, Klöster heute) · Orden & Gelübde (Benediktiner, Zisterzienser, Franziskaner, Profess) · Vesper/Komplet (Abschlussprüfung, Urkunde zum Drucken)
- 39 Rätsel plus eine Meinungsfrage (Zuordnen, Reihenfolge, Lückentext, Auswahl), Weisheitspunkte nur beim ersten Versuch, Ehrentitel auf der Urkunde
- **Login:** eigener Benutzername + Kennwort (bcrypt), Klasse wählbar. Automatisches Speichern (Raumwechsel, Seiten, Kapitel, alle 45 s) + 3 Speicherplätze, online in Supabase (`public.kloster_spieler`, siehe `supabase/kloster.sql`), offline im Browser zwischengespeichert. Ohne Anmeldung spielbar (nur dieses Gerät).
- **Lehrerübersicht:** `religion/kloster/lehrer.html` mit dem Lehrer-Hauptschlüssel: Fortschritt, Punkte, Spielzeit, Schlussmeinung; Kennwort zurücksetzen, Zugang löschen, CSV.
- Grafik komplett im Code gezeichnet (Canvas 320 × 150, Pixel-Stil), keine fremden Bilder.

Link: `https://ratpoison-de.github.io/pags-app/religion/kloster/` · QR-Code: `religion/kloster/kloster-qr.png`

## Prompt-Werkstatt (Workshop für das Kollegium)

`werkstatt/` – interaktiver 45-Minuten-Workshop zum guten Prompting, passend zum Leitfaden „Claude im Schulalltag“, entwickelt von Thorsten von Plotho-Kettner. Sechs Stationen: Welcher Prompt gewinnt?, die sieben Bausteine (Prompt-Anatomie), Prompt-Doktor, Prompt-Baukasten mit Qualitätsanzeige und Kopieren, Datenschutz-Ampel, Transfer mit persönlichem Spickzettel. Lernpfade Einsteiger/Erfahren, Stationstimer, Ablaufplan für Moderierende.

- **Login:** frei gewählter Benutzername + Kennwort (bcrypt), kein Klarname nötig. Automatisches Speichern (1,5 s nach jeder Änderung, alle 30 s, beim Verlassen der Seite) in Supabase (`public.werkstatt_teilnehmer`, siehe `supabase/werkstatt.sql`), offline im Browser zwischengespeichert. Beim nächsten Anmelden – auch an einem anderen Gerät – „Willkommen zurück“ mit Station und Fortschritt, dann weiterarbeiten. Ohne Anmeldung nutzbar (Stand nur auf diesem Gerät).
- **Moderation:** `werkstatt/moderation.html` mit dem Lehrer-Hauptschlüssel: Zugänge, Lernpfad, aktuelle Station, erledigte Stationen, zuletzt aktiv; Kennwort zurücksetzen, Zugang löschen. Eingaben der Teilnehmenden sind dort nicht sichtbar.

Link: `https://ratpoison-de.github.io/pags-app/werkstatt/` · QR-Code: `werkstatt/werkstatt-qr.png`

### Teil 2: Der Abt

`religion/kloster/abt/` – Fortsetzung für die Lerngruppe 9 in Religion an der PAGS Külsheim (ca. 90 Min.), entwickelt von Thorsten von Plotho-Kettner. Zwanzig Jahre später leitet die Spielerin/der Spieler als Abt die Abtei Taubenbrunn. Schwerpunkt ist **neues, vertieftes Wissen**: Abtswahl und Insignien (RB 64, RB 2), das Zeichen zum Gebet (RB 47), Ämter im Kloster und Dekane (RB 21, 31, 65), Rat der Brüder (RB 3), Säkularisation 1803 und Konversen in Bronnbach, Lectio divina (RB 48), Arbeit nach Kräften, Wirtschaftsethik und UIOGD (RB 57), der Abt als weiser Arzt (RB 23, 27), Versöhnung (RB 4), Maß mit Herz (RB 39), Demut und Jakobsleiter (RB 7), Gästeempfang (RB 53, 56), Oblaten, Finanzierung und Wandel der Klöster heute, Kranke und Alte (RB 36, 37), Novizenprüfung und Suscipe (RB 58), Dienen statt herrschen (RB 64, 72).

- Neue Räume: Abtszimmer, Glockenturm, Krankenstube (`abt/js/rooms2.js`); Story in `abt/js/story2.js`; Engine, Grafik und Räume aus Teil 1 werden mitbenutzt (`../js/`).
- Neuer Rätseltyp **Entscheidung** (`type: 'decide'`): Auswahl mit Reaktion, Punkten nach dem Geist der Regel und Auswirkung auf vier Werte (👥 Gemeinschaft, 🙏 Gebet, 💰 Kasse, 🏠 Gäste & Ruf), sichtbar oben im Spiel und auf der Urkunde.
- 7 Abtssiegel, 39 Rätsel und Entscheidungen plus zwei Mitmach-Fragen, Abschluss „Rechenschaft“ beim Altabt, Urkunde mit Führungsstil.
- Gleicher Login wie Teil 1; die Spielstände liegen getrennt unter `data.teil2` (Supabase `kloster_spieler`). Beide Teile führen beim Anmelden lokale und Online-Spielstände pro Teil zusammen. Die Lehrerübersicht zeigt beide Teile.

Link: `https://ratpoison-de.github.io/pags-app/religion/kloster/abt/` · QR-Code: `religion/kloster/abt/abt-qr.png`


## Kurz & Knapp – Der Fall LEKTRON (Deutsch 9a, Kurzgeschichte)

`deutsch/kurzgeschichte/` – Point-and-Click-Adventure im Stil von Zak McKracken für die Klasse 9a (Deutsch, M-Niveau) an der PAGS Külsheim, entwickelt von Thorsten von Plotho-Kettner, für die Übungsphase Kurzgeschichte (ca. 30–40 Min.). Schnuppertag im erfundenen Verlag „Kurz & Knapp“: Der Lektorats-Computer LEKTRON 3000 hat Wolfgang Borcherts „Nachts schlafen die Ratten doch“ (1947, gemeinfrei) in ein Märchen verwandelt. Die Spielerin/der Spieler sichert acht Beweise (Merkmale der Kurzgeschichte, nachgewiesen im Dreischritt am Text) und rettet das Original bis zum Druck um 18 Uhr.

- **Inhalte:** Operatoren, Inhalt, Merkmale (unvermittelter Anfang, wenige Figuren/Alltagsmenschen, Zeit & Ort, Wendepunkt, offenes Ende, Alltagssprache, Leitmotiv/Symbol, Nähe zur Figur), Erzählperspektive, Stilmittel und Wirkung, Fehler-Detektiv (Zitat, Zeile, Operator, Fachbegriff), Titel/Notlüge, innere/äußere Handlung, Zeitdeckung, Zitierweise, Deutung, Bezug zum eigenen Leben, Reflexion.
- **Text mit festen Zeilennummern** (`js/text.js`, 124 Zeilen); alle Zeilenangaben im Spiel werden daraus berechnet. Aufgabentyp „Zeile im Text antippen“.
- **Login & Speichern:** wie beim Kloster-Adventure, Supabase-Tabelle `public.kg_spieler` (siehe `supabase/kurzgeschichte.sql`). Ohne Anmeldung spielbar (nur dieses Gerät).
- **Lehrerübersicht:** `deutsch/kurzgeschichte/lehrer.html` mit dem Lehrer-Hauptschlüssel: Fortschritt, Punkte, Spielzeit, Reflexionsantworten (sicher bei / will üben / Notlüge), Kennwort zurücksetzen, Zugang löschen, CSV.

Link: `https://ratpoison-de.github.io/pags-app/deutsch/kurzgeschichte/` · QR-Code: `deutsch/kurzgeschichte/kurzgeschichte-qr.png`

## Deutsch-Adventures (Deutsch 9a: Erörterung, Lyrik, Klassenlektüre)

Drei Point-and-Click-Adventures im Stil von Monkey Island und Zak McKracken für die Klasse 9a (Deutsch, M-Niveau) an der PAGS Külsheim, entwickelt von Thorsten von Plotho-Kettner. Zusammen mit „Der Fall LEKTRON“ und „Villa Kauderwelsch“ decken sie die Themen des Stoffverteilungsplans 2026/27 ab.

| Spiel | Thema | Umfang |
|---|---|---|
| **Das Geheimnis von Kap Kontra** (`deutsch/eroerterung/`) | Lineare Erörterung: Themenfrage, Meinung/Behauptung, Argument (Behauptung, Begründung, Beleg/Beispiel, Folgerung), Ordnen nach Gewicht, Gliederung, Einleitung, Überleitungen, Schluss, Überarbeiten, eigener Text | 28 Aufgaben, 5 Kapitel |
| **Gleis 9a – Nachtzug ins Gedicht** (`deutsch/lyrik/`) | Textbeschreibung Lyrik an Eichendorff „Mondnacht“, Wolfenstein „Städter“ und Lichtenstein „Abschied“ (gemeinfrei) sowie „Die Laterne“ (eigener Text): Basissatz, Inhalt, Form, Reimschema, Metrum, lyrisches Ich, sprachliche Bilder, Zitieren, Deutung; drei wachsende Mustertexte zum Ausdrucken | 36 Aufgaben, 5 Kapitel |
| **Das Foto – Drei Freunde, drei Wege** (`deutsch/lektuere/`) | Klassenlektüre Liz Kessler, „Als die Welt uns gehörte“: Figuren, Handlung, Zeitgeschichte, Begriffe, Roman und Wirklichkeit, Erzählperspektive, Titel, Themen, Verantwortung, eigener Text aus Sicht einer Figur; Bezug zu Külsheim. Fragt vor jedem Kapitel nach dem Lesestand. Enthält keine Zitate aus dem Roman | 24 Aufgaben, 5 Kapitel |

- **Startseite:** `deutsch/adventures/` – einmal anmelden, alle Spiele mit Fortschritt.
- **Konten:** Ein Konto (Benutzername + Kennwort, bcrypt) gilt für alle Deutsch-Adventures, auch für LEKTRON (`public.kg_spieler`). Schülerinnen und Schüler legen es selbst an, oder die Lehrkraft legt im Lehrerbereich die ganze Klasse an. Nach vielen falschen Kennwörtern ist ein Konto zehn Minuten gesperrt.
- **Spielstände:** `public.da_spielstaende`, ein Eintrag je Konto und Spiel, nur über Funktionen erreichbar (`supabase/deutsch-adventures.sql`). Automatisches Speichern nach jeder Handlung plus fünf Speicherplätze; zuerst auf dem Gerät, dann online. Ohne Netz wird das Hochladen nachgeholt. Haben zwei Geräte verschiedene Stände, fragt das Spiel nach. Ohne Konto bleibt der Stand nur auf dem Gerät.
- **Lehrerbereich:** `deutsch/adventures/lehrer.html` mit dem Lehrer-Hauptschlüssel: Klassenliste einfügen, Kennwörter erzeugen, Zugangskarten drucken, Kennwort neu vergeben, Konto umbenennen oder löschen, einzelnes Spiel zurücksetzen; Fortschritt, schwierige Aufgaben, freie Texte, Selbsteinschätzung, CSV.
- **Technik:** gemeinsame Engine in `deutsch/engine/` (Räume, Laufen, Verben, Gespräche, Inventar, 16 Aufgabenarten, Ton, Urkunde). Jedes Spiel besteht nur aus `js/bilder.js`, `js/aufgaben-daten.js` und `js/geschichte.js`. Alle Grafiken werden im Code gezeichnet. Ändern sich Aufgaben, muss `deutsch/adventures/daten.js` (Aufgabentitel für den Lehrerbereich) angepasst werden.
- **Zugänglichkeit:** Tastatur (Ziffern 1–9, Leertaste, Esc), „Gut lesbare Schrift“, Vorlesefunktion, Umschauen-Knopf, gestufte Tipps, jede Aufgabe lässt sich mit „Später“ verschieben.

Links: `https://ratpoison-de.github.io/pags-app/deutsch/adventures/` · `…/deutsch/eroerterung/` · `…/deutsch/lyrik/` · `…/deutsch/lektuere/` · QR-Codes: `apps/qr/deutsch-adventures.png`, `apps/qr/eroerterung.png`, `apps/qr/lyrik.png`, `apps/qr/lektuere.png`
