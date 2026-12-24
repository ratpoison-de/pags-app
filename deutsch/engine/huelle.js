/* Deutsch-Adventures – Hülle: Titelbild, Anmeldung, Menü, Spielfigur, Speichern/Laden, Urkunde, Tastatur. */
'use strict';
const SYMBOLE = {
  auge: p => { p.ell(8, 8, 7, 4, '#ffffff'); p.kreis(8, 8, 3, '#3a7ab0'); p.kreis(8, 8, 1, '#101018'); p.px(9, 7, '#ffffff'); },
  tipp: p => { p.kreis(8, 6, 5, '#ffd84a'); p.r(6, 10, 5, 2, '#ffd84a'); p.r(6, 12, 5, 1, '#8a8a92'); p.r(7, 14, 3, 1, '#8a8a92'); p.r(6, 4, 2, 2, '#fffbe0'); },
  mappe: p => { p.r(1, 4, 14, 10, '#c8862a'); p.r(1, 3, 6, 2, '#c8862a'); p.r(2, 6, 12, 7, '#f4ead0'); p.r(4, 8, 8, 1, '#8a7c66'); p.r(4, 10, 6, 1, '#8a7c66'); },
  karte: p => { p.r(1, 3, 14, 10, '#e8dcb8'); p.r(5, 3, 1, 10, '#b8a880'); p.r(10, 3, 1, 10, '#b8a880'); p.linie(3, 10, 7, 6, '#b23c2c'); p.linie(7, 6, 12, 9, '#b23c2c'); p.r(11, 8, 3, 3, '#b23c2c'); },
  menue: p => { for (const y of [3, 7, 11]) p.r(2, y, 12, 2, '#f0ece0'); },
  uhr: p => { p.kreis(8, 8, 6, '#c8862a'); p.kreis(8, 8, 5, '#fffdf0'); p.r(8, 4, 1, 5, '#201814'); p.r(8, 8, 4, 1, '#201814'); },
  stern: p => { p.poly([[8, 1], [10, 6], [15, 6], [11, 9], [13, 15], [8, 11], [3, 15], [5, 9], [1, 6], [6, 6]], '#ffd84a'); },
  stueck: p => { p.r(3, 2, 10, 12, '#f4ead0'); p.r(4, 5, 7, 1, '#8a7c66'); p.r(4, 7, 8, 1, '#8a7c66'); p.r(4, 9, 6, 1, '#8a7c66'); p.kreis(11, 12, 2, '#b23c2c'); }
};
function symbol(cv, f) { cv.width = cv.height = 16; f(new Maler(cv.getContext('2d'))); return cv; }

function huelleBauen() {
  for (const k in SPIEL.farben || {}) document.documentElement.style.setProperty('--' + k, SPIEL.farben[k]);
  const chip = (id, sy, t) => `<span class="chip" id="${id}Box" title="${t}"><canvas data-sy="${sy}"></canvas><span id="${id}"></span></span>`;
  const kn = (id, sy, t) => `<button id="${id}" title="${t}" aria-label="${t}"><canvas data-sy="${sy}"></canvas></button>`;
  document.body.insertAdjacentHTML('afterbegin', `
  <main id="sTitel" class="schirm"><div class="titelk">
    <div class="tbild"><canvas id="titelCv" width="320" height="150" role="img" aria-label="Titelbild: ${esc(SPIEL.titel)}"></canvas><div class="ttext"><h1>${esc(SPIEL.titel)}</h1><p class="unter">${SPIEL.unter}</p><p class="fuer">Ein Grafikadventure für die <b>Klasse 9a</b> im Fach Deutsch<br>Pater-Alois-Grimm-Schule Külsheim<br><span class="nw">Entwickelt von Thorsten von Plotho-Kettner</span></p><p class="fuer"><a href="../adventures/">Alle Deutsch-Adventures</a></p></div></div>
    <div class="kasten" id="kLogin"><div class="reit2"><button id="tAn" class="an" type="button">Anmelden</button><button id="tNeu" type="button">Neues Konto</button></div>
      <form id="fLogin"><label class="eing"><span id="lNutzerT">Benutzername</span><input id="lNutzer" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="30" required></label>
      <label class="eing"><span>Kennwort (mindestens 4 Zeichen)</span><input id="lPin" type="password" autocomplete="current-password" maxlength="40" required></label>
      <label class="eing weg" id="lKlasseF"><span>Klasse</span><select id="lKlasse"><option>9a</option><option>9b</option><option>9c</option><option>10a</option><option>10b</option><option value="">andere</option></select></label>
      <div class="fehlerz" id="lFehler" role="alert"></div><button class="btn gross voll" id="lLos" type="submit">Anmelden</button></form>
      <button class="link" id="bGast" type="button">Ohne Konto spielen</button>
      <p class="hinw" id="lHinw">Dein Konto gilt für alle Deutsch-Adventures. Du kannst an jedem Gerät weiterspielen.</p></div>
    <div class="kasten weg" id="kMenue"><h2 id="mHallo"></h2><div id="mWeiter"></div><button class="btn voll" id="mLaden">Spielstand laden</button><button class="btn voll" id="mNeu">Neues Spiel</button><button class="btn voll" id="mHilfe">So wird gespielt</button><button class="btn voll weg" id="mPin">Kennwort ändern</button><button class="link" id="mAb">Abmelden</button><p class="hinw">${SPIEL.menueHinweis || ''} Spieldauer: etwa ${SPIEL.dauer}. Das Spiel speichert automatisch.</p></div>
    <div class="kasten weg" id="kFigur"><h2>Wer bist du?</h2><div class="ava"><canvas id="avaCv" width="50" height="74"></canvas><div id="avaW"></div></div><button class="btn gross voll" id="avaLos">${SPIEL.startKnopf || 'Los geht’s!'}</button><button class="link" id="avaZur">Zurück</button></div>
  </div></main>
  <main id="sSpiel" class="weg"><div id="spiel">
    <div id="hud">${chip('hUhr', 'uhr', 'Uhrzeit im Spiel')}${chip('hStueck', 'stueck', SPIEL.stueckName)}${chip('hPunkte', 'stern', SPIEL.punkteName)}<span class="luft"></span><span id="hOrt"></span><span id="sync"></span>${kn('bAuge', 'auge', 'Umschauen: zeigt alles, was du antippen kannst')}${kn('bTipp', 'tipp', 'Tipp')}${kn('bMappe', 'mappe', SPIEL.mappeName)}${kn('bKarte', 'karte', 'Karte')}${kn('bMenue', 'menue', 'Menü: Speichern, Laden, Ton')}</div>
    <div id="buehne"><canvas id="szene" width="320" height="150" role="img" tabindex="-1"></canvas><div id="marken"></div><button id="pfL" class="pfeil weg" aria-label="Nach links gehen">◀</button><button id="pfR" class="pfeil weg" aria-label="Nach rechts gehen">▶</button><div id="blitz" role="status"></div><div id="blende"></div></div>
    <div id="satz"></div>
    <div id="feld" data-art="bedien"><div id="bedien"><div id="verben"></div><div id="inv"></div><div id="invNav"><button id="invHoch" aria-label="Tasche nach oben">▲</button><button id="invRunter" aria-label="Tasche nach unten">▼</button></div></div><div id="rede" aria-live="polite"><canvas id="gesicht" width="48" height="48"></canvas><div class="txt"><b id="rName"></b><div id="rText"></div></div></div><div id="wahl"></div></div>
    <div id="fuss">${SPIEL.fuss || ''} Deutsch Klasse 9a · PAGS Külsheim · Entwickler: Thorsten von Plotho-Kettner</div>
  </div></main>
  <div id="aufgabe" class="ueber" role="dialog" aria-modal="true"></div><div id="mappe" class="ueber" role="dialog" aria-modal="true"></div><div id="plan" class="ueber" role="dialog" aria-modal="true"></div><div id="karte" class="ueber" role="dialog" aria-modal="true"></div><div id="menue" class="ueber" role="dialog" aria-modal="true"></div>`);
  document.querySelectorAll('[data-sy]').forEach(c => symbol(c, SPIEL.symbole && SPIEL.symbole[c.dataset.sy] || SYMBOLE[c.dataset.sy]));
  verdrahten();
}
const kasten = id => ['kLogin', 'kMenue', 'kFigur'].forEach(k => $(k).classList.toggle('weg', k !== id));
function zeigSpiel(an) { $('sTitel').classList.toggle('weg', an); $('sSpiel').classList.toggle('weg', !an); document.body.classList.toggle('spielt', an); if (an) window.scrollTo(0, 0); E.laeuft = an; if (an) passeAn(); }

/* ---------- Titelbild (bewegt) ---------- */
function titelLauf() { const cv = $('titelCv'), g = cv.getContext('2d', { willReadFrequently: true }), hg = document.createElement('canvas'); hg.width = W; hg.height = H; SPIEL.titelbild.fest(new Maler(hg.getContext('2d', { willReadFrequently: true }))); const p = new Maler(g); let l = 0; const f = t => { if (!$('sTitel').classList.contains('weg') && t - l > 45) { l = t; g.drawImage(hg, 0, 0); SPIEL.titelbild.lauf(p, g, t); } requestAnimationFrame(f); }; requestAnimationFrame(f); }

/* ---------- Anmeldung ---------- */
let neuesKonto = false;
function kontoReiter(n) { neuesKonto = n; $('tAn').classList.toggle('an', !n); $('tNeu').classList.toggle('an', n); $('lKlasseF').classList.toggle('weg', !n); $('lLos').textContent = n ? 'Konto anlegen' : 'Anmelden'; $('lNutzerT').textContent = n ? 'Benutzername (ausgedacht, kein Nachname)' : 'Benutzername'; $('lPin').autocomplete = n ? 'new-password' : 'current-password'; $('lFehler').textContent = ''; $('lHinw').textContent = n ? 'Merke dir Benutzername und Kennwort gut. Das Konto gilt für alle Deutsch-Adventures.' : 'Dein Konto gilt für alle Deutsch-Adventures – auch für „Der Fall LEKTRON“. Kennwort vergessen? Frag deine Lehrkraft.'; }
async function loginAbsenden(ev) {
  ev.preventDefault(); acAn(); $('lFehler').textContent = 'Einen Moment …'; $('lLos').disabled = true;
  try { const r = await anmelden($('lNutzer').value.trim(), $('lPin').value, neuesKonto, $('lKlasse').value); if (r.fehler) { $('lFehler').textContent = r.fehler; return; } standSetzen(r.data, r.stand); $('lFehler').textContent = ''; $('lPin').value = ''; zumMenue(); }
  catch (e) { $('lFehler').textContent = 'Keine Verbindung zum Server. Prüfe das Internet oder spiele ohne Konto.'; } finally { $('lLos').disabled = false; }
}
function gastSpiel() { acAn(); KONTO.s = { gast: true, benutzer: 'Gast' }; standSetzen(null, null); zumMenue(); }
async function abmelden() { if (KONTO.s && !KONTO.s.gast) { await Promise.race([sync(), pause(2500)]); Sitzung.weg(); } E.G = null; E.gen++; KONTO.s = null; KONTO.d = null; clearTimeout(KONTO.uhr); kontoReiter(false); kasten('kLogin'); }

/* ---------- Menü ---------- */
function zumMenue(ohneSichern) {
  if (E.G && !ohneSichern) autospeichern(); E.gen++; E.G = null; E.busy = false; E.lauf = null; E.warter = null; E.duell = null; document.body.classList.remove('busy'); schliesseAlles(); musikFuer(); zeigSpiel(false); kasten('kMenue'); if (KONTO.s && !KONTO.s.gast) sync();
  $('mHallo').textContent = KONTO.s.gast ? 'Ohne Konto' : 'Hallo ' + KONTO.s.benutzer + '!'; $('mPin').classList.toggle('weg', !!KONTO.s.gast); $('mAb').textContent = KONTO.s.gast ? 'Zurück zur Anmeldung' : 'Abmelden';
  const a = KONTO.d.auto; $('mWeiter').innerHTML = a ? (a.s.fertig ? '<p>Du hast dieses Adventure geschafft!</p><button class="btn gross voll" id="mUrk">Urkunde ansehen</button><button class="btn voll" id="mGeh">Noch einmal umsehen</button>' : `<button class="btn gross voll" id="mGeh">Weiterspielen</button><p class="hinw">${esc(a.t)} · ${datum(a.ts)}</p>`) : (KONTO.s.gast ? '<p class="hinw">Dein Spielstand bleibt nur auf diesem Gerät.</p>' : '');
  if ($('mGeh')) $('mGeh').onclick = () => starte(a.s); if ($('mUrk')) $('mUrk').onclick = () => { starte(a.s); urkunde(); };
  $('mLaden').disabled = !a && !Object.keys(KONTO.d.plaetze).length;
}
function schliesseAlles() { for (const i of ['aufgabe', 'mappe', 'plan', 'karte', 'menue']) { $(i).classList.remove('an'); $(i).innerHTML = ''; } E.mappeZu = null; marken(false); $('blende').classList.remove('an'); }
function neuesSpiel() { const a = KONTO.d.auto; const los = () => { figurWaehlen(); }; if (a && !a.s.fertig) frageJaNein('Neues Spiel beginnen?', 'Dein automatischer Spielstand wird überschrieben. Die Speicherplätze 1 bis 5 bleiben erhalten.', 'Neu beginnen', los); else los(); }
function frageJaNein(t, x, ja, fn) { const o = $('menue'); o.innerHTML = `<div class="blatt schmal"><div class="kopfz"><span>${t}</span></div><p>${x}</p><div class="knoepfe"><button class="btn" id="jnN">Abbrechen</button><button class="btn gross" id="jnJ">${ja}</button></div></div>`; o.classList.add('an'); $('jnN').onclick = () => { o.classList.remove('an'); o.innerHTML = ''; }; $('jnJ').onclick = () => { o.classList.remove('an'); o.innerHTML = ''; fn(); }; fokus($('jnN')); }
function pinAendern() {
  const o = $('menue'); o.innerHTML = `<div class="blatt schmal"><div class="kopfz"><span>Kennwort ändern</span><button class="zu" id="pinZ">✕</button></div><form id="pinF"><label class="eing"><span style="color:inherit">Neues Kennwort (mindestens 4 Zeichen)</span><input id="pin1" type="password" autocomplete="new-password" maxlength="40" minlength="4" required style="background:#fff;color:#201814"></label><label class="eing"><span style="color:inherit">Noch einmal</span><input id="pin2" type="password" autocomplete="new-password" maxlength="40" required style="background:#fff;color:#201814"></label><p id="pinE" role="alert"></p><button class="btn gross">Ändern</button></form></div>`; o.classList.add('an'); $('pinZ').onclick = () => { o.classList.remove('an'); o.innerHTML = ''; };
  $('pinF').onsubmit = async ev => { ev.preventDefault(); const a = $('pin1').value; if (a !== $('pin2').value) { $('pinE').textContent = 'Die beiden Eingaben sind verschieden.'; return; } if (a.length < 4) { $('pinE').textContent = GRUND.eingabe; return; } try { const r = await rpc('da_pin_aendern', { p_id: KONTO.s.id, p_pin: KONTO.s.pin, p_pin_neu: a }); if (!r.ok) { $('pinE').textContent = GRUND[r.grund] || 'Das hat nicht geklappt.'; return; } KONTO.s.pin = a; Sitzung.setz(KONTO.s); o.innerHTML = '<div class="blatt schmal"><p>Dein Kennwort ist geändert.</p><div class="knoepfe"><button class="btn gross" id="pinZ2">Gut</button></div></div>'; $('pinZ2').onclick = () => { o.classList.remove('an'); o.innerHTML = ''; }; } catch (e) { $('pinE').textContent = 'Keine Verbindung zum Server.'; } };
}

/* ---------- Spielfigur ---------- */
let AVA = { frisur: 'wuschel', haar: '#4a2c18', haut: HAUT.hell, oben: '#2f6d9a' };
const AVAWAHL = [['frisur', 'Frisur', [['wuschel', 'wild'], ['kurz', 'kurz'], ['undercut', 'Undercut'], ['lang', 'lang'], ['zopf', 'Zopf'], ['locken', 'Locken'], ['bob', 'Bob'], ['kopftuch', 'Kopftuch']]], ['haar', 'Haarfarbe / Tuch', ['#4a2c18', '#1e1612', '#c8a050', '#a0482a', '#7a7a82', '#3a6aa0', '#8a4a8a']], ['haut', 'Hautfarbe', Object.values(HAUT)], ['oben', 'Hoodie', ['#2f6d9a', '#a8403a', '#3f7a4a', '#6a4a8a', '#c8862a', '#3a3a44']]];
function figurWaehlen() {
  try { const l = JSON.parse(localStorage.getItem('da_figur')); if (l && l.frisur) AVA = Object.assign(AVA, l); } catch (e) { }
  kasten('kFigur'); const w = $('avaW'); w.innerHTML = AVAWAHL.map(([k, n]) => `<div class="klein">${n}</div><div class="wahlr" data-k="${k}"></div>`).join('');
  AVAWAHL.forEach(([k, , L]) => { const box = w.querySelector(`[data-k=${k}]`); L.forEach(v => { const b = document.createElement('button'); b.type = 'button'; const f = Array.isArray(v); if (f) b.textContent = v[1]; else { b.style.background = v; b.setAttribute('aria-label', k + ' ' + v); } const vv = f ? v[0] : v; b.classList.toggle('an', AVA[k] === vv); b.onclick = () => { AVA[k] = vv; [...box.children].forEach(c => c.classList.toggle('an', c === b)); avaBild(); ton('klick'); }; box.appendChild(b); }); }); avaBild();
}
function avaBild() { const g = $('avaCv').getContext('2d'); g.clearRect(0, 0, 50, 74); g.imageSmoothingEnabled = false; const o = { art: 'hoodie', hose: '#2f3a56', schuhe: '#e8e4dc', tuch: AVA.haar, ...AVA }; figur(g, 25, 70, o, { dir: 0, s: 1.35 }); }

/* ---------- Spiel starten und laden ---------- */
function starte(stand) {
  E.gen++; schliesseAlles(); const G = klon(stand); if (!RAEUME[G.raum]) { G.raum = SPIEL.start[0]; G.x = SPIEL.start[1]; G.y = SPIEL.start[2]; } G.inv = G.inv.filter(i => DINGE[i]); G.notizen = G.notizen.filter(i => NOTIZEN[i]); G.stuecke = G.stuecke.filter(i => STUECKE[i]);
  Object.assign(E, { G, busy: false, verb: 'gehe', obj: null, lauf: null, warter: null, sprecher: null, partner: null, npcPos: {}, bgKey: '', invSeite: 0, fx: null, duell: null, geaendert: false, letzterReiter: null, aktiv: Date.now(), letzteSicherung: Date.now() }); document.body.classList.remove('busy'); E.cam = kameraZiel();
  zeigSpiel(true); feld('bedien'); verben(); inventar(); satz(); anzeige(); musikFuer(); status(KONTO.s.gast ? 'Nur auf diesem Gerät' : '', ''); zeichne();
  if (Object.keys(G.besucht).length) ausfuehren(async () => { }); // holt z. B. einen unterbrochenen Kapitelwechsel nach
}
async function neuBeginnen() {
  try { localStorage.setItem('da_figur', JSON.stringify(AVA)); } catch (e) { } starte(neuerStand(klon(AVA))); E.G.besucht[E.G.raum] = 1; autospeichern();
  await ausfuehren(async () => { await kapitelKarte(1); await anleitung(true); if (SPIEL.vorspann) await SPIEL.vorspann(); });
}
function anleitung(erst) {
  return karte(`<div class="karte"><div class="kkopf">So wird gespielt</div><ul class="anl"><li><b>Antippen:</b> Tippe auf Personen, Dinge und Türen im Bild. Deine Figur geht hin und spricht, schaut oder geht hindurch.</li><li><b>Verben:</b> Willst du etwas anderes tun, tippe zuerst ein Verb an, zum Beispiel <i>Nimm</i>, und dann das Ding.</li><li><b>Tasche:</b> <i>Benutze</i>, dann ein Gegenstand aus der Tasche, dann das Ziel im Bild oder ein zweiter Gegenstand. Genauso mit <i>Gib</i>.</li><li><b>Auge:</b> zeigt alle Stellen, die du antippen kannst. <b>Glühbirne:</b> gibt Tipps, wenn du festhängst.</li><li><b>${esc(SPIEL.mappeName)}:</b> dein Auftrag, ${SPIEL.mappeText || 'alle Materialien'} und das Wissen für die Klassenarbeit.</li><li><b>Speichern:</b> geht automatisch. Im Menü gibt es zusätzlich fünf Speicherplätze.</li></ul></div>`, erst ? 'Verstanden' : 'Zurück');
}

/* ---------- Menü im Spiel ---------- */
function platzZeile(k, s, titel, knopf, aktiv) { return `<div class="platz"><div><b>${titel}</b><small>${s ? esc(s.t) + ' · ' + datum(s.ts) : 'leer'}</small></div><button class="btn" data-p="${k}" ${aktiv ? '' : 'disabled'}>${knopf}</button></div>`; }
function ladeMenue(zurueck) {
  const o = $('menue'), D = KONTO.d; o.innerHTML = `<div class="blatt schmal"><div class="kopfz"><span>Spielstand laden</span><button class="zu" id="ldZ" aria-label="Zurück">✕</button></div>${platzZeile('auto', D.auto, 'Automatisch', 'Laden', !!D.auto)}${[1, 2, 3, 4, 5].map(n => platzZeile(n, D.plaetze[n], 'Platz ' + n, 'Laden', !!D.plaetze[n])).join('')}</div>`; o.classList.add('an');
  $('ldZ').onclick = () => { o.classList.remove('an'); o.innerHTML = ''; if (zurueck) zurueck(); }; o.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const s = b.dataset.p === 'auto' ? D.auto : D.plaetze[b.dataset.p]; starte(s.s); blitz('Spielstand geladen'); if (b.dataset.p !== 'auto') autospeichern(); });
}
function speicherMenue() {
  const o = $('menue'), D = KONTO.d; o.innerHTML = `<div class="blatt schmal"><div class="kopfz"><span>Spiel speichern</span><button class="zu" id="spZ" aria-label="Zurück">✕</button></div><p class="klein">Wähle einen Platz. Ein alter Spielstand auf diesem Platz wird ersetzt.</p>${[1, 2, 3, 4, 5].map(n => platzZeile(n, D.plaetze[n], 'Platz ' + n, 'Speichern', true)).join('')}</div>`; o.classList.add('an');
  $('spZ').onclick = () => spielMenue(); o.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { platzSpeichern(b.dataset.p); o.classList.remove('an'); o.innerHTML = ''; blitz('Gespeichert auf Platz ' + b.dataset.p); ton('ok'); });
}
const EINST = [['ton', 'Geräusche'], ['musik', 'Musik'], ['lesbar', 'Gut lesbare Schrift'], ['vorlesen', 'Texte vorlesen']];
function einstLaden() { try { const e = JSON.parse(localStorage.getItem('da_einst')) || {}; EINST.forEach(([k]) => { if (k in e) E[k] = !!e[k]; }); } catch (e) { } document.documentElement.classList.toggle('lesbar', E.lesbar); }
function einstSetzen(k) { E[k] = !E[k]; try { localStorage.setItem('da_einst', JSON.stringify(Object.fromEntries(EINST.map(([n]) => [n, E[n]])))); } catch (e) { } document.documentElement.classList.toggle('lesbar', E.lesbar); if (k === 'musik') musikFuer(); if (k === 'vorlesen' && !E.vorlesen && 'speechSynthesis' in window) try { speechSynthesis.cancel(); } catch (e) { } passeAn(); }
function spielMenue() {
  if (!E.G) return; const o = $('menue'); if (KONTO.konflikt && o.classList.contains('an')) return;
  o.innerHTML = `<div class="blatt schmal"><div class="kopfz"><span>Menü</span><button class="zu" id="smZ" aria-label="Schließen">✕</button></div><button class="btn voll" id="smS">Spiel speichern</button><button class="btn voll" id="smL">Spielstand laden</button><div class="wahlr" style="margin-top:.5rem">${EINST.map(([k, n]) => `<button type="button" class="wahlk" style="width:auto;margin:0" data-e="${k}" aria-pressed="${E[k]}"><b>${E[k] ? 'An' : 'Aus'}</b> · ${n}</button>`).join('')}</div><button class="btn voll" id="smH">So wird gespielt</button><button class="btn voll" id="smT">Speichern und zum Titel</button><p class="klein">${esc(SPIEL.titel)} · Klasse 9a · Deutsch · PAGS Külsheim<br>Entwickelt von Thorsten von Plotho-Kettner. ${SPIEL.impressum || ''}<br>Angemeldet als <b>${esc(KONTO.s.benutzer)}</b> · Spielzeit ${Math.round(E.G.spielzeit / 60)} Min. · Tipps: ${E.G.tipps}</p><div class="knoepfe"><button class="btn gross" id="smW">Weiterspielen</button></div></div>`; o.classList.add('an');
  const zu = () => { o.classList.remove('an'); o.innerHTML = ''; }; $('smZ').onclick = $('smW').onclick = zu; $('smS').onclick = speicherMenue; $('smL').onclick = () => ladeMenue(spielMenue); $('smT').onclick = () => zumMenue(); $('smH').onclick = () => { zu(); if (!$('karte').classList.contains('an')) anleitung().catch(() => { }); }; o.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { einstSetzen(b.dataset.e); ton('klick'); spielMenue(); }); fokus($('smW'));
}

/* ---------- Urkunde und Druck ---------- */
const minuten = s => { const m = Math.max(1, Math.round(s / 60)); return m === 1 ? '1 Minute' : m + ' Minuten'; };
function drucke(id) { const o = $(id); o.classList.add('druckt'); const ab = () => { o.classList.remove('druckt'); window.removeEventListener('afterprint', ab); }; window.addEventListener('afterprint', ab); setTimeout(ab, 60000); window.print(); }
function urkunde() {
  const p = punkte(), m = maxPunkte(), q = m ? Math.round(p / m * 100) : 0, r = SPIEL.raenge.find(x => q >= x[0])[1], name = KONTO.s.gast ? (E.G.look.name || '______________________') : KONTO.s.benutzer;
  return karte(`<div class="druckblatt"><div class="kkopf">Pater-Alois-Grimm-Schule Külsheim · Deutsch Klasse 9a</div><h2>Urkunde</h2><p class="wer"><b>${esc(name)}</b>${KONTO.s.klasse ? ' (' + esc(KONTO.s.klasse) + ')' : ''}</p><p>${SPIEL.urkundeText}</p><div class="werte"><div><b>${p}</b>von ${m} ${esc(SPIEL.punkteName)}</div><div><b>${q} %</b>richtig</div><div><b>${E.G.stuecke.length}/${Object.keys(STUECKE).length}</b>${esc(SPIEL.stueckKurz)}</div></div><p>Auszeichnung: <b>${r}</b></p><p class="klein">Spielzeit ${minuten(E.G.spielzeit)} · ${new Date().toLocaleDateString('de-DE')} · „${esc(SPIEL.titel)}“<br>Entwickler: Thorsten von Plotho-Kettner</p></div>`, 'Fertig', o => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Drucken / als PDF'; b.onclick = () => drucke('karte'); o.querySelector('.knoepfe').prepend(b); });
}

/* ---------- Größe, Tastatur, Ereignisse ---------- */
function passeAn() {
  const w = document.documentElement.clientWidth, h = window.innerHeight, quer = w > h && h < 480, r = document.documentElement.style; document.body.classList.toggle('quer', quer);
  if (quer) { r.setProperty('--sw', Math.floor(Math.min(w * .62, (h - 46) * W / H)) + 'px'); r.setProperty('--fh', 'auto'); return; }
  const schmal = w <= 700, hud = schmal ? $('hud').offsetHeight || 62 : $('hud').offsetHeight || 46, zeile = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5, min = schmal ? 250 : h > 850 && w > 1500 ? 210 : 168; let sw = Math.min(w - (schmal ? 0 : 16), 1600, (h - hud - zeile - min - 30) * W / H); sw = Math.max(sw, Math.min(w, 300)); r.setProperty('--sw', Math.floor(sw) + 'px');
  const rest = h - hud - zeile - sw * H / W - 40; r.setProperty('--fh', Math.max(min, Math.min(rest, schmal ? 360 : 260)) + 'px');
}
function verdrahten() {
  $('tAn').onclick = () => kontoReiter(false); $('tNeu').onclick = () => kontoReiter(true); $('fLogin').onsubmit = loginAbsenden; $('bGast').onclick = gastSpiel;
  $('mNeu').onclick = neuesSpiel; $('mLaden').onclick = () => ladeMenue(); $('mHilfe').onclick = () => anleitung().catch(() => { }); $('mAb').onclick = abmelden; $('mPin').onclick = pinAendern; $('avaLos').onclick = () => { acAn(); neuBeginnen(); }; $('avaZur').onclick = () => zumMenue();
  $('szene').addEventListener('click', szeneKlick); $('szene').addEventListener('pointermove', szeneBewegt); $('szene').addEventListener('pointerleave', () => { if (!E.busy && E.G) satz(); }); $('rede').addEventListener('click', () => { if (!E.lauf) weiter(); else laufBeenden(); });
  $('bAuge').onclick = () => { if (!E.busy) { ton('klick'); marken(!E.umschau); } }; $('bTipp').onclick = () => { if (!E.busy) { ton('klick'); tippZeigen(); } }; $('bMappe').onclick = () => { if ($('mappe').classList.contains('an')) return; ton('klick'); mappe(); }; $('bKarte').onclick = () => { ton('klick'); planZeigen(); }; $('bMenue').onclick = () => { ton('klick'); spielMenue(); };
  const schieb = dx => { if (E.busy) return; const an = E.umschau; marken(false); laufe(E.G.x + dx, E.G.y).catch(() => { }); E.umschauNach = an; }; $('pfL').onclick = () => schieb(-170); $('pfR').onclick = () => schieb(170); $('invHoch').onclick = () => { E.invSeite--; inventar(); }; $('invRunter').onclick = () => { E.invSeite++; inventar(); };
  document.addEventListener('keydown', ev => {
    if (!E.laeuft || /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return; const offen = document.querySelector('.ueber.an');
    if (ev.key === 'Escape') { if (offen) { const z = offen.querySelector('.zu'); if (z) z.click(); } else spielMenue(); ev.preventDefault(); return; }
    if (offen) return; if ((ev.key === ' ' || ev.key === 'Enter') && E.warter && ev.target.tagName !== 'BUTTON') { ev.preventDefault(); weiter(); return; }
    if (/^[1-9]$/.test(ev.key)) { if ($('feld').dataset.art === 'wahl') { const b = $('wahl').querySelectorAll('.opt')[+ev.key - 1]; if (b) b.click(); } else if (!E.busy && $('verben').children[+ev.key - 1]) $('verben').children[+ev.key - 1].click(); }
  });
  window.addEventListener('resize', passeAn); window.addEventListener('orientationchange', () => setTimeout(passeAn, 200));
  /* Nur sichern, wenn seit dem letzten Mal wirklich gespielt wurde. Sonst käme ein Gerät, das nur offen liegt, einem anderen in die Quere. */
  for (const n of ['pointerdown', 'keydown']) document.addEventListener(n, () => { E.aktiv = Date.now(); }, { capture: true, passive: true });
  const offen = () => E.G && KONTO.d && (E.geaendert || (E.aktiv || 0) > (E.letzteSicherung || 0)), weggehen = () => { if (offen()) autospeichern(); if (KONTO.d && KONTO.s) sync(true); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) weggehen(); }); window.addEventListener('pagehide', weggehen);
  setInterval(() => { const seit = Date.now() - (E.letzteSicherung || 0); if (E.laeuft && offen() && (E.geaendert && seit > 4000 || seit > 60000)) autospeichern(); }, 2000);
}
async function los() {
  huelleBauen(); einstLaden(); kontoReiter(false); titelLauf(); passeAn(); requestAnimationFrame(bild); if (document.fonts && document.fonts.ready) document.fonts.ready.then(passeAn);
  const s = Sitzung.lies(); if (s && s.id) { $('lFehler').textContent = 'Anmeldung wird geprüft …'; try { const r = await anmelden(s.benutzer, s.pin, false); if (KONTO.d) return; if (r.ok) { standSetzen(r.data, r.stand); $('lFehler').textContent = ''; zumMenue(); } else { Sitzung.weg(); $('lFehler').textContent = r.fehler; } } catch (e) { $('lFehler').textContent = 'Keine Verbindung zum Server.'; } }
}
