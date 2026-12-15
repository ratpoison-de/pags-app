// Inhalte der Weihnachts-Rallye – gemeinsam für PowerPoint, Web-App und Punkte-Logger
const RALLYE = {
  title: "Die große Weihnachts-Rallye",
  subtitle: "Unser Religions-Jahr bis Weihnachten",
  klasse: "Religion · Klasse 2a",
  teams: [
    { name: "Sterne", icon: "GiPolarStar", color: "E3A500" },
    { name: "Engel", icon: "GiAngelWings", color: "3A7BD5" },
    { name: "Schafe", icon: "GiSheep", color: "3E9B5F" },
    { name: "Kerzen", icon: "GiCandleLight", color: "D7402F" },
    { name: "Esel", icon: "GiDonkey", color: "8D6E63" },
    { name: "Tauben", icon: "GiDove", color: "8E5BB5" }
  ],
  defaultTeams: 4,
  review: [
    { when: "September – November", title: "Ich bin einmalig", text: "Gott kennt mich und hat mich lieb – so wie ich bin.", icon: "GiFingerPrint" },
    { when: "November", title: "St. Martin", text: "Martin teilt seinen Mantel mit dem Bettler.", icon: "GiCloak" },
    { when: "Dezember", title: "Nikolaus & Advent", text: "Wir warten auf Jesus. Jede Woche brennt eine Kerze mehr.", icon: "GiCandles" },
    { when: "Weihnachten", title: "Jesus wird geboren", text: "Gott kommt als kleines Kind in unsere Welt.", icon: "GiPolarStar" }
  ],
  plan: [["Start", "Teams bilden", 5], ["Station 1", "Eins, zwei oder drei", 10], ["Station 2", "Daumen hoch?", 8], ["Station 3", "Was bin ich?", 10],
         ["Station 4", "Pantomime", 10], ["Station 5", "Bilder-Reihe", 7], ["Finale", "Buchstaben-Salat", 6], ["Ende", "Siegerehrung", 4]],
  stations: [
    { id: "s1", kind: "abc", name: "Eins, zwei oder drei", topic: "Ich bin einmalig", icon: "GiDiceSixFacesThree", min: 10, pts: 10,
      rules: ["Alle Teams spielen gleichzeitig.", "Beratet euch leise im Team.", "Haltet dann die Karte 1, 2 oder 3 hoch.", "Jede richtige Karte bringt 10 Punkte."],
      items: [
        { q: "Was ist bei jedem Menschen auf der Welt anders?", o: ["der Fingerabdruck", "die Zahl der Finger", "die Zahl der Augen"], a: 0,
          x: "Keinen Fingerabdruck gibt es zweimal. Du bist einmalig!", icon: "GiFingerPrint" },
        { q: "Gott sagt in der Bibel: „Ich habe dich beim … gerufen.“", o: ["Telefon", "Namen", "Zähneputzen"], a: 1,
          x: "Gott kennt deinen Namen. Er sagt: Du gehörst zu mir! (Jes 43,1)", icon: "GiOpenBook" },
        { q: "Was macht Jesus, als die Kinder zu ihm kommen?", o: ["Er schickt sie weg.", "Er schimpft mit ihnen.", "Er segnet sie."], a: 2,
          x: "Jesus sagt: Lasst die Kinder zu mir kommen! Er legt ihnen die Hände auf und segnet sie. (Mk 10,13–16)", icon: "FaChild" },
        { q: "Wie hat Gott dich gemacht?", o: ["wunderbar", "langweilig", "aus Versehen"], a: 0,
          x: "In der Bibel steht: Ich danke dir, dass ich so wunderbar gestaltet bin. (Ps 139,14)", icon: "FaSmile" },
        { q: "Gott hat sogar alle … auf deinem Kopf gezählt.", o: ["Mützen", "Haare", "Ohren"], a: 1,
          x: "Gott kennt dich ganz genau – sogar jedes Haar auf deinem Kopf. (Mt 10,30)", icon: "GiBabyFace" },
        { q: "Was haben wir im Religionsunterricht über uns gebastelt?", o: ["ein Mini-Auto", "eine Mini-Pizza", "ein Mini-Me"], a: 2,
          x: "Unser Mini-Me zeigt: So bin ich – und so mag ich es!", icon: "GiMirrorMirror" }
      ] },
    { id: "s2", kind: "tf", name: "Daumen hoch oder Daumen runter?", topic: "St. Martin und Nikolaus", icon: "FaThumbsUp", min: 8, pts: 10,
      rules: ["Ich lese einen Satz vor.", "Stimmt er? Dann Daumen hoch!", "Stimmt er nicht? Dann Daumen runter!", "Das ganze Team zeigt gemeinsam. Richtig = 10 Punkte."],
      items: [
        { q: "Martin war ein Soldat.", a: true, x: "Richtig! Martin war ein Soldat und ritt auf einem Pferd.", icon: "GiHorseHead" },
        { q: "Martin hat sein Brot mit dem Bettler geteilt.", a: false, x: "Falsch! Martin hat seinen Mantel mit dem Schwert geteilt.", icon: "GiCloak" },
        { q: "Im Traum sah Martin Jesus mit dem Mantelstück.", a: true, x: "Richtig! Jesus sagte: Was du dem Bettler getan hast, hast du mir getan.", icon: "GiDove" },
        { q: "Martin hat sich bei den Gänsen versteckt.", a: true, x: "Richtig! Er wollte nicht Bischof werden. Aber die Gänse haben laut geschnattert.", icon: "GiGoose" },
        { q: "Nikolaus war ein Bischof und half armen Menschen.", a: true, x: "Richtig! Nikolaus war Bischof in Myra und schenkte heimlich.", icon: "GiPresent" },
        { q: "Den Nikolaustag feiern wir am 24. Dezember.", a: false, x: "Falsch! Der Nikolaustag ist am 6. Dezember.", icon: "GiCalendar" }
      ] },
    { id: "s3", kind: "riddle", name: "Was bin ich?", topic: "Advent und Weihnachten", icon: "FaQuestion", min: 10, pts: 10,
      rules: ["Ich lese ein Rätsel vor.", "Ihr beratet leise und schreibt die Lösung auf euren Zettel.", "Dann zeigen alle Teams gleichzeitig.", "Richtig = 10 Punkte."],
      items: [
        { q: ["Ich bin rund und grün.", "Ich bin aus Tannenzweigen.", "Auf mir stehen vier Kerzen."], a: "der Adventskranz",
          x: "Jeden Sonntag im Advent zünden wir eine Kerze mehr an.", icon: "GiCandles" },
        { q: ["Ich habe 24 Türchen.", "Jeden Morgen darfst du eins öffnen.", "Hinter mir steckt oft etwas Süßes."], a: "der Adventskalender",
          x: "Mit mir zählst du die Tage bis Weihnachten.", icon: "GiCalendar" },
        { q: ["Ich leuchte hell am Himmel.", "Ich zeige den Weg nach Betlehem.", "Die Sterndeuter folgen mir."], a: "der Stern",
          x: "Der Stern führt die Sterndeuter zum Jesuskind.", icon: "GiPolarStar" },
        { q: ["Ich bin ein Futtertrog für Tiere.", "Ich bin aus Holz und voller Heu.", "Das Jesuskind wurde in mich gelegt."], a: "die Krippe",
          x: "Maria legt ihr Kind in eine Krippe. (Lk 2,7)", icon: "GiBabyFace" },
        { q: ["Ich habe Flügel.", "Ich bringe eine frohe Botschaft.", "Ich sage zu den Hirten: Fürchtet euch nicht!"], a: "der Engel",
          x: "Der Engel sagt den Hirten: Heute ist euch der Retter geboren. (Lk 2,10–11)", icon: "GiAngelWings" }
      ] },
    { id: "s4", kind: "panto", name: "Pantomime", topic: "Ohne Worte vorspielen", icon: "FaTheaterMasks", min: 10, pts: 10,
      rules: ["Ein Kind aus dem Team spielt vor – ohne Worte!", "Ich flüstere dem Spielkind ein Geheimwort ins Ohr.", "Das eigene Team hat 1 Minute zum Raten.", "Richtig erraten = 10 Punkte."],
      items: [
        { q: "Martin teilt seinen Mantel", icon: "GiCloak" },
        { q: "Ein Hirte passt auf seine Schafe auf", icon: "GiShepherdsCrook" },
        { q: "Eine Kerze anzünden und auspusten", icon: "GiCandleLight" },
        { q: "Ein Engel fliegt", icon: "GiAngelWings" },
        { q: "Ein Geschenk auspacken", icon: "GiPresent" },
        { q: "Einen Schneemann bauen", icon: "GiSnowman" }
      ] },
    { id: "s5", kind: "order", name: "Die Bilder-Reihe", topic: "Die Weihnachtsgeschichte", icon: "FaSortNumericDown", min: 7, pts: 20,
      rules: ["Hier ist die Weihnachtsgeschichte durcheinandergeraten!", "Bringt die Buchstaben in die richtige Reihenfolge.", "Schreibt sie auf euren Zettel.", "Alles richtig = 20 Punkte, fast richtig = 10 Punkte."],
      items: [
        { q: "Was passiert zuerst, was danach?", scenes: [
            { k: "A", t: "Die Hirten besuchen das Kind im Stall.", icon: "GiSheep" },
            { k: "B", t: "Maria und Josef wandern nach Betlehem.", icon: "GiDonkey" },
            { k: "C", t: "Ein Engel erscheint den Hirten auf dem Feld.", icon: "GiAngelWings" },
            { k: "D", t: "In der Herberge ist kein Platz mehr.", icon: "GiLantern" },
            { k: "E", t: "Jesus wird geboren und in die Krippe gelegt.", icon: "GiBabyFace" } ],
          a: ["B", "D", "E", "C", "A"], x: "So erzählt es der Evangelist Lukas (Lk 2,1–20)." }
      ] },
    { id: "s6", kind: "scramble", name: "Buchstaben-Salat", topic: "Das große Finale", icon: "FaPuzzlePiece", min: 6, pts: 10,
      rules: ["Die Buchstaben sind durcheinander!", "Welches Wort ist es? Schreibt es auf.", "Ein Bild hilft euch.", "Richtig = 10 Punkte."],
      items: [
        { q: "N R E T S", a: "STERN", icon: "GiPolarStar" },
        { q: "L E G N E", a: "ENGEL", icon: "GiAngelWings" },
        { q: "Z E K R E", a: "KERZE", icon: "GiCandleLight" },
        { q: "T I N M A R", a: "MARTIN", icon: "GiCloak" },
        { q: "P P E K R I", a: "KRIPPE", icon: "GiBabyFace" }
      ] }
  ]
};
if (typeof module !== "undefined") module.exports = RALLYE;
