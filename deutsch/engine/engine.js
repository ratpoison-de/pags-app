/* Deutsch-Adventures – Spiel-Engine: Räume, Laufen, Verben, Gespräche, Inventar, Mappe, Karte, Tipps.
   Jedes Spiel liefert SPIEL (Rahmen), RAEUME, DINGE (Gegenstände), KOMBI, NOTIZEN, STUECKE und AUFGABEN.
   Grundregel für alle Skripte: Sie müssen an jeder Stelle unterbrochen und später neu begonnen werden können
   (Laden, Schließen, „Später“). Erledigte Aufgaben überspringt frage() von selbst. */
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mische = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

const VERBEN = [['gehe', 'Gehe zu'], ['schau', 'Schau an'], ['rede', 'Rede mit'], ['nimm', 'Nimm'], ['benutze', 'Benutze'], ['gib', 'Gib']];
const VERBNAME = Object.fromEntries(VERBEN);
class Abbruch extends Error { }

const E = {
  G: null, gen: 0, busy: false, verb: 'gehe', obj: null, ziel: null, cam: 0, zeit: 0, sprecher: null, redeBis: 0, partner: null,
  lauf: null, warter: null, turbo: false, bg: null, bgKey: '', invSeite: 0, fx: null, npcPos: {}, geaendert: false, laeuft: false,
  ton: true, musik: false, lesbar: false, vorlesen: false, umschau: false
};
const F = new Proxy({}, { get: (t, k) => E.G ? E.G.F[k] : undefined, set: (t, k, v) => { E.G.F[k] = v; geaendert(); return true; }, has: (t, k) => k in E.G.F });
function geaendert() { E.geaendert = true; }

function neuerStand(look) {
  const s = SPIEL.start;
  return { v: 1, spiel: SPIEL.id, raum: s[0], x: s[1], y: s[2], dir: s[3] || 1, F: {}, inv: (SPIEL.startInv || []).slice(), ant: {}, notizen: [], stuecke: [], kap: 1, uhr: SPIEL.kapitel[1].uhr, spielzeit: 0, besucht: {}, gesagt: {}, look: look || {}, texte: {}, meinung: {}, tipps: 0, fertig: false, begonnen: Date.now() };
}

/* ---------- Ablaufsteuerung ---------- */
/* Jeder Wartepunkt prüft danach, ob inzwischen ein anderer Spielstand geladen wurde. Dann endet das alte Skript still. */
async function takt(p) { const g = E.gen; const r = await p; if (g !== E.gen) throw new Abbruch(); return r; }
const pause = ms => E.turbo ? Promise.resolve() : new Promise(r => setTimeout(r, ms));
const warte = ms => takt(pause(ms));

/* ---------- Räume ---------- */
const raum = () => RAEUME[E.G.raum];
const wert = (v, ...a) => typeof v === 'function' ? v(...a) : v;
const sichtbar = o => !o.when || !!o.when(E.G);
const personen = () => (raum().personen || []).filter(sichtbar);
const alleStellen = () => (raum().stellen || []).filter(sichtbar);
const stellen = () => alleStellen().filter(s => !s.nurBild); // nurBild: gehört zum Bild, ist aber nicht anklickbar
const personPos = n => { const u = E.npcPos[n.id]; return u ? [u.x, u.y] : [wert(n.x, E.G), wert(n.y, E.G)]; };

function hintergrund() {
  const R = raum(), w = R.w || W, key = E.G.raum + '|' + E.G.kap + '|' + JSON.stringify(E.G.F);
  if (key === E.bgKey && E.bg) return;
  E.bgKey = key; if (!E.bg) E.bg = document.createElement('canvas');
  E.bg.width = w; E.bg.height = H; const g = E.bg.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#000'; g.fillRect(0, 0, w, H);
  R.bild(new Maler(g), g, E.G.F, E.G);
}
function tiefe(y) { const t = raum().tiefe; if (!t) return 1; const k = Math.max(0, Math.min(1, (y - t[0]) / (t[2] - t[0]))); return t[1] + (t[3] - t[1]) * k; }
function blinzelt(id) { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) % 4000; return (E.zeit + h) % 4200 < 130; }
const redetGerade = id => E.sprecher === id && E.zeit < E.redeBis && (E.zeit / 130 | 0) % 2 === 0;

function zeichne() {
  const cv = $('szene'), g = cv.getContext('2d'), G = E.G, R = raum(), w = R.w || W; g.imageSmoothingEnabled = false;
  hintergrund();
  const cam = Math.round(E.cam); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.drawImage(E.bg, -cam, 0);
  g.save(); g.translate(-cam, 0); const p = E.pinsel || (E.pinsel = new Maler(g));
  if (R.unten) R.unten(p, g, E.zeit, G.F, G);
  const akt = [];
  for (const s of alleStellen()) if (s.bild) akt.push({ y: s.tiefe != null ? s.tiefe : s.y + s.h - 30, z: () => { s.bild(p, s.x, s.y, E.zeit, G.F); if (s.funkelt) funkeln(p, s); } });
  for (const n of personen()) {
    const [nx, ny] = personPos(n), u = E.npcPos[n.id];
    akt.push({ y: n.tiefe != null ? n.tiefe : ny, z: () => {
      if (n.zeichne) return n.zeichne(p, g, E.zeit, G.F, redetGerade(n.id));
      let dir = wert(n.dir, G); if (dir == null) dir = 0;
      if (u && u.phase != null) dir = u.dir; else if (E.partner === n.id && !n.fest) dir = G.x < nx - 4 ? -1 : G.x > nx + 4 ? 1 : 0;
      figur(g, nx, ny, wert(n.o, G), { dir, phase: u && u.phase != null ? u.phase : null, rede: redetGerade(n.id), blink: blinzelt(n.id), s: tiefe(ny) });
    } });
  }
  if (!R.ohneSpieler) akt.push({ y: G.y, z: () => figur(g, G.x, G.y, spielerLook(), { dir: G.dir, phase: E.lauf ? E.lauf.phase : null, rede: redetGerade('ich'), blink: blinzelt('ich'), s: tiefe(G.y) }) });
  akt.sort((a, b) => a.y - b.y).forEach(a => a.z());
  if (R.vorn) R.vorn(p, g, E.zeit, G.F, G);
  if (E.fx) E.fx(p, g, E.zeit);
  g.restore();
}
function funkeln(p, s) { const t = (E.zeit + s.x * 37) % 3600; if (t > 700) return; const cx = s.x + s.w / 2 + 3, cy = s.y + 3, k = t < 350 ? t / 350 : (700 - t) / 350, r = Math.round(k * 3); p.r(cx - r, cy, r * 2 + 1, 1, '#fffbe0'); p.r(cx, cy - r, 1, r * 2 + 1, '#fffbe0'); }
function spielerLook() { const L = E.G.look || {}; const b = { art: 'hoodie', oben: L.oben || '#2f6d9a', haut: L.haut || HAUT.hell, haar: L.haar || '#4a2c18', frisur: L.frisur || 'wuschel', hose: '#2f3a56', schuhe: '#e8e4dc', laune: 'neutral', tuch: L.haar }; return SPIEL.spielerLook ? SPIEL.spielerLook(b, E.G) : b; }

/* ---------- Kamera und Laufen ---------- */
function kameraZiel() { const w = raum().w || W; return Math.max(0, Math.min(w - W, raum().kamera != null ? raum().kamera : E.G.x - W / 2)); }
function laufbereich(x, y) { const b = raum().lauf || { x1: 10, x2: (raum().w || W) - 10, y1: 122, y2: 145 }; return [Math.max(b.x1, Math.min(b.x2, x)), Math.max(b.y1, Math.min(b.y2, y))]; }
function laufe(x, y) {
  [x, y] = laufbereich(x, y);
  if (E.turbo || raum().ohneSpieler) { E.G.x = x; E.G.y = y; return takt(Promise.resolve()); }
  if (E.lauf && E.lauf.res) E.lauf.res();
  return takt(new Promise(res => { E.lauf = { x, y, res, phase: 0 }; if (Math.abs(x - E.G.x) > 1) E.G.dir = x > E.G.x ? 1 : -1; }));
}
function laufSchritt(dt) {
  const l = E.lauf; if (!l) return; const G = E.G, dx = l.x - G.x, dy = l.y - G.y, d = Math.hypot(dx, dy * 1.6), v = 92 * dt * tiefe(G.y);
  if (d <= v) { G.x = l.x; G.y = l.y; E.lauf = null; l.res(); return; }
  G.x += dx / d * v; G.y += dy / d * v; if (Math.abs(dx) > 1.5) G.dir = dx > 0 ? 1 : -1; l.phase = (l.phase + dt * 1.75) % 1;
}
function laufBeenden() { const l = E.lauf; if (!l) return; E.G.x = l.x; E.G.y = l.y; E.lauf = null; l.res(); }
/* Eine Nebenfigur bewegt sich (nur für kurze Szenen, wird nicht gespeichert) */
async function person(id, x, y) {
  const n = (raum().personen || []).find(q => q.id === id); if (!n) return; const [x0, y0] = personPos(n);
  if (E.turbo) { E.npcPos[id] = { x, y }; return takt(Promise.resolve()); }
  const d = Math.hypot(x - x0, y - y0), n1 = Math.max(1, Math.round(d / 1.6)); for (let i = 1; i <= n1; i++) { E.npcPos[id] = { x: x0 + (x - x0) * i / n1, y: y0 + (y - y0) * i / n1, phase: (i * .035) % 1, dir: x > x0 ? 1 : -1 }; await warte(18); } E.npcPos[id] = { x, y };
}

/* ---------- Bedienfeld: Verben / Rede / Auswahl ---------- */
function feld(art) { const f = $('feld'); if (f.dataset.art !== art) f.dataset.art = art; }
function weiter() { if (E.warter) { const w = E.warter; E.warter = null; ton('klick'); w(); return true; } return false; }
const klick = () => takt(new Promise(r => { E.warter = r; }));

async function sag(wer, text) {
  const s = SPIEL.personen[wer] || { name: wer, farbe: '#ffffff' };
  for (const t of Array.isArray(text) ? text : [text]) {
    if (E.verlauf) { E.verlauf.push([wer, t]); if (E.verlauf.length > 40) E.verlauf.shift(); }
    feld('rede'); const look = wer === 'ich' ? spielerLook() : wert(s.look, E.G);
    $('rede').className = wer === 'erz' ? 'erz' : ''; $('rName').textContent = wer === 'ich' ? 'Du' : (wer === 'erz' ? '' : wert(s.name, E.G)); $('rName').style.color = s.farbe || '#fff';
    $('rText').innerHTML = t; $('rText').scrollTop = 0; $('gesicht').classList.toggle('weg', !look && !s.portraet); E.gesicht = { look, eigen: s.portraet, laune: s.laune };
    E.sprecher = wer; E.redeBis = E.zeit + Math.min(4200, 350 + t.length * 42); gesichtZeichnen(); vorlesen(t);
    await klick();
  }
  E.sprecher = null; stummeStimme();
}
const ich = t => sag('ich', t);
const erz = t => sag('erz', t);
function gesichtZeichnen() { const f = E.gesicht; if (!f || (!f.look && !f.eigen)) return; const cv = $('gesicht'), r = E.sprecher && E.zeit < E.redeBis ? [0, 1, 2, 1, 0, 2][(E.zeit / 120 | 0) % 6] : 0, b = blinzelt('p' + E.sprecher); if (f.eigen) f.eigen(new Maler(cv.getContext('2d')), r, b, E.zeit); else portraet(cv, f.look, { mund: r, blink: b, laune: f.laune }); }

/* Auswahl: opts = [{t, v, when, alt}] → liefert v (oder den Index) */
function wahl(opts, frageText) {
  opts = opts.filter(o => !o.when || o.when(E.G));
  return takt(new Promise(res => {
    feld('wahl'); E.sprecher = null; const box = $('wahl'); box.innerHTML = frageText ? `<p class="wfrage">${frageText}</p>` : '';
    opts.forEach((o, i) => { const b = document.createElement('button'); b.className = 'opt' + (o.alt ? ' alt' : ''); b.innerHTML = `<span>▸</span><span>${o.t}</span>`; b.onclick = () => { ton('klick'); box.innerHTML = ''; feld('rede'); $('rText').innerHTML = ''; $('rName').textContent = ''; $('gesicht').classList.add('weg'); res('v' in o ? o.v : i); }; box.appendChild(b); }); box.scrollTop = 0;
  }));
}
/* Gesprächsschleife: liste = [{t, when, tu, einmal, raus}], ende = [Text, Antwort] */
async function gespraech(wer, liste, ende) {
  E.partner = wer;
  for (;;) {
    const L = liste.filter(o => (!o.when || o.when(E.G)) && !(o.einmal && E.G.gesagt[wer + '|' + o.t]));
    const o = await wahl(L.map(q => ({ t: q.t, v: q, alt: !!E.G.gesagt[wer + '|' + q.t] })).concat([{ t: ende[0], v: null }]));
    if (!o) { if (ende[1]) await sag(wer, ende[1]); return; }
    if (!o.ohneEcho) await ich(o.sage || o.t);
    await o.tu(); E.G.gesagt[wer + '|' + o.t] = 1; geaendert(); if (o.raus) return;
  }
}

/* ---------- Gegenstände, Notizen, Fundstücke ---------- */
const hat = id => E.G.inv.includes(id);
const fertig = id => !!E.G.ant[id];
function rein(id, still) { if (hat(id)) return; E.G.inv.push(id); E.invSeite = Math.floor((E.G.inv.length - 1) / 8); inventar(); geaendert(); if (!still) { blitz('+ ' + DINGE[id].name); ton('ding'); } }
function raus(id) { E.G.inv = E.G.inv.filter(i => i !== id); if (E.obj === id) E.obj = null; inventar(); geaendert(); }
function tausche(alt, neu, still) { E.G.inv = E.G.inv.filter(i => i !== alt); if (!E.G.inv.includes(neu)) E.G.inv.push(neu); if (E.obj === alt) E.obj = null; E.invSeite = Math.floor((E.G.inv.length - 1) / 8); inventar(); geaendert(); if (!still) { blitz('+ ' + DINGE[neu].name); ton('ding'); } }
function notiz(id) { if (E.G.notizen.includes(id)) return; E.G.notizen.push(id); geaendert(); blitz('Neu in der Mappe: ' + NOTIZEN[id].t); }
async function stueck(id) {
  if (E.G.stuecke.includes(id)) return; E.G.stuecke.push(id); geaendert(); anzeige(); ton('stueck');
  const s = STUECKE[id]; await karte(`<div class="karte stueck"><div class="kkopf">${esc(SPIEL.stueckName)} ${E.G.stuecke.length} von ${Object.keys(STUECKE).length}</div>${s.bild ? '<canvas class="kbild" width="48" height="48"></canvas>' : ''}<h2>${s.t}</h2><div class="ktext">${wert(s.x, E.G)}</div></div>`, 'Weiter', o => { const c = o.querySelector('.kbild'); if (c) s.bild(new Maler(c.getContext('2d'))); });
}
function blitz(t) { const f = $('blitz'); if (!f) return; f.textContent = t; f.classList.remove('an'); void f.offsetWidth; f.classList.add('an'); }

/* ---------- Karten und Kapitel ---------- */
function karte(html, knopf = 'Weiter', danach) {
  return takt(new Promise(res => {
    const o = $('karte'); o.innerHTML = `<div class="blatt schmal">${html}<div class="knoepfe"><button class="btn gross" id="karteOk">${knopf}</button></div></div>`; o.classList.add('an'); if (danach) danach(o);
    const b = $('karteOk'); b.onclick = () => { ton('klick'); o.classList.remove('an'); o.innerHTML = ''; res(); }; fokus(b);
  }));
}
function fokus(el) { try { el.focus({ preventScroll: true }); } catch (e) { } }
async function kapitel(n) {
  if (E.G.kap >= n) return; const K = SPIEL.kapitel[n]; E.G.kap = n; if (K.uhr) E.G.uhr = K.uhr; geaendert(); anzeige(); ton('kapitel');
  await kapitelKarte(n);
}
function kapitelKarte(n) { const K = SPIEL.kapitel[n]; return karte(`<div class="karte kap">${K.uhr ? `<div class="kuhr">${K.uhr}${SPIEL.uhrText === undefined ? ' Uhr' : SPIEL.uhrText}</div>` : ''}<div class="kkopf">Kapitel ${n} von ${Object.keys(SPIEL.kapitel).length}</div><h2>${K.t}</h2><div class="ktext">${K.x}</div></div>`, K.knopf || 'Los geht’s'); }
function uhr(t) { E.G.uhr = t; geaendert(); anzeige(); }

async function gehRaum(id, x, y, dir) {
  const bl = $('blende'); bl.classList.add('an'); await warte(240);
  E.G.raum = id; const R = raum(), s = R.start || [160, 138, 1]; E.G.x = x != null ? x : s[0]; E.G.y = y != null ? y : s[1]; E.G.dir = dir != null ? dir : (s[2] || 1);
  E.npcPos = {}; E.bgKey = ''; E.ziel = null; E.partner = null; E.cam = kameraZiel(); const erst = !E.G.besucht[id]; E.G.besucht[id] = 1; geaendert(); anzeige(); musikFuer();
  bl.classList.remove('an'); await warte(180);
  if (R.betreten) await R.betreten(erst);
}

/* ---------- Handlungen ---------- */
function trefferBei(x, y) {
  const L = [];
  for (const n of personen()) { const [nx, ny] = personPos(n), s = tiefe(ny); const b = n.box ? wert(n.box, E.G) : [nx - 11 * s, ny - 48 * s, 22 * s, 48 * s]; L.push({ art: 'person', o: n, b }); }
  for (const s of stellen()) { let b = [s.x, s.y, s.w, s.h]; const mw = Math.max(0, 15 - s.w), mh = Math.max(0, 15 - s.h); if (mw || mh) b = [s.x - mw / 2, s.y - mh / 2, s.w + mw, s.h + mh]; L.push({ art: 'stelle', o: s, b }); }
  return L.filter(q => x >= q.b[0] && x <= q.b[0] + q.b[2] && y >= q.b[1] && y <= q.b[1] + q.b[3]).sort((a, b) => a.b[2] * a.b[3] - b.b[2] * b.b[3])[0] || null;
}
const nameVon = o => wert(o.name, E.G);
function satz(t) { let s = VERBNAME[E.verb]; if (E.obj) s += ' ' + DINGE[E.obj].name + (E.verb === 'gib' ? ' an' : ' mit'); if (t) s += ' ' + t; else if (E.obj) s += ' …'; $('satz').textContent = s; }
async function ausfuehren(fn) {
  if (E.busy) return; const g = E.gen; E.busy = true; document.body.classList.add('busy'); marken(false);
  try { await fn(); await takt(Promise.resolve()); if (SPIEL.pruefe) await SPIEL.pruefe(); }
  catch (e) { if (!(e instanceof Abbruch)) { console.error(e); E.fehler = (E.fehler || 0) + 1; } }
  if (g !== E.gen) return;
  E.busy = false; E.sprecher = null; E.partner = null; document.body.classList.remove('busy'); E.verb = 'gehe'; E.obj = null; feld('bedien'); stummeStimme(); verben(); inventar(); satz(); anzeige(); if (E.geaendert) autospeichern();
}
async function handle(o, art, verb = E.verb, ding = E.obj) {
  const [px, py] = art === 'person' ? personPos(o) : [];
  const b = raum().lauf || { y2: 145 }, wp = wert(o.steh, E.G) || (art === 'person' ? [px + (E.G.x < px ? -24 : 24), Math.min(b.y2, py + 1)] : [o.x + o.w / 2, Math.min(b.y2, Math.max(o.y + o.h + 4, b.y1 || 124))]);
  if (!o.fern && !(verb === 'schau' && !ding)) await laufe(wp[0], wp[1]);
  if (art === 'person') E.G.dir = px > E.G.x ? 1 : -1; else if (o.x + o.w / 2 < E.G.x - 6) E.G.dir = -1; else if (o.x + o.w / 2 > E.G.x + 6) E.G.dir = 1;
  if (ding && (verb === 'benutze' || verb === 'gib')) {
    const alle = Object.assign({}, o.mit, verb === 'gib' ? o.geben : null, verb === 'benutze' ? o.geben : null);
    if (alle[ding]) return alle[ding]();
    if (alle['*']) return alle['*'](ding);
    if (art === 'person') return sag(o.id, wert(o.neinDanke, ding) || SPIEL.neinDanke || 'Danke, aber das brauche ich nicht.');
    return ich(verb === 'gib' ? 'Das kann ich niemandem geben. Da ist ja keiner.' : SPIEL.gehtNicht(DINGE[ding].name, nameVon(o)));
  }
  if (o.weg && (verb === 'gehe' || verb === 'benutze')) {
    const zu = o.zu && o.zu(E.G); if (zu) return typeof zu === 'function' ? zu() : ich(zu);
    const w = wert(o.weg, E.G); return gehRaum(...(Array.isArray(w) ? w : [w]));
  }
  let v = verb; if (v === 'gehe') { v = o.std || (art === 'person' ? 'rede' : 'schau'); if (o.nurHin) return; }
  const h = o[v];
  if (typeof h === 'function') return h();
  if (typeof h === 'string') return ich(h);
  if (v === 'schau') return ich('Nichts Besonderes.');
  if (v === 'rede') return art === 'person' ? sag(o.id, 'Hallo!') : ich(SPIEL.stumm(nameVon(o)));
  if (v === 'nimm') return ich(art === 'person' ? 'Menschen nimmt man nicht mit. Man nimmt sie höchstens ernst.' : SPIEL.nichtNehmen(nameVon(o)));
  if (v === 'gib') return ich('Tippe erst auf „Gib“, dann auf einen Gegenstand in meiner Tasche.');
  if (v === 'benutze') return art === 'person' ? ich('Ich benutze doch keine Menschen.') : ich(SPIEL.gehtNicht(null, nameVon(o)));
}
function szeneKlick(ev) {
  if (E.busy) { if (E.lauf) laufBeenden(); else weiter(); return; }
  const [x, y] = szenePunkt(ev), t = trefferBei(x, y); marken(false);
  if (!t) { E.obj = null; E.verb = 'gehe'; verben(); inventar(); satz(); if (!raum().ohneSpieler) laufe(x, y).catch(() => { }); return; }
  waehle(t);
}
function waehle(t) { if (E.busy) return; satz(nameVon(t.o)); const v = E.verb, d = E.obj; ausfuehren(() => handle(t.o, t.art, v, d)); }
function szenePunkt(ev) { const r = $('szene').getBoundingClientRect(); return [(ev.clientX - r.left) * W / r.width + Math.round(E.cam), (ev.clientY - r.top) * H / r.height]; }
function szeneBewegt(ev) { if (E.busy || ev.pointerType === 'touch') return; const [x, y] = szenePunkt(ev), t = trefferBei(x, y); $('szene').style.cursor = t ? 'pointer' : 'crosshair'; satz(t ? nameVon(t.o) : ''); }
function dingKlick(id) {
  if (E.busy) { weiter(); return; } const it = DINGE[id];
  if ((E.verb === 'benutze' || E.verb === 'gib') && !E.obj) {
    if (E.verb === 'benutze' && it.benutze) { ausfuehren(() => it.benutze()); return; }
    E.obj = id; ton('klick'); satz(); inventar(); return;
  }
  if (E.verb === 'benutze' && E.obj && E.obj !== id) {
    const a = E.obj, k = KOMBI[a + '+' + id] || KOMBI[id + '+' + a];
    ausfuehren(() => k ? k() : ich(SPIEL.gehtNicht(DINGE[a].name, it.name))); return;
  }
  if (E.obj === id) { E.obj = null; satz(); inventar(); return; }
  ausfuehren(async () => { await ich(wert(it.x, E.G)); if (it.schau) await it.schau(); });
}

/* ---------- Oberfläche im Spiel ---------- */
function verben() { const v = $('verben'); if (!v.children.length) VERBEN.forEach(([k, n]) => { const b = document.createElement('button'); b.className = 'verb'; b.dataset.v = k; b.textContent = n; b.onclick = () => { if (E.busy) return; E.verb = k; E.obj = null; ton('klick'); verben(); inventar(); satz(); }; v.appendChild(b); }); [...v.children].forEach(b => { b.classList.toggle('an', b.dataset.v === E.verb); b.setAttribute('aria-pressed', b.dataset.v === E.verb); }); }
function inventar() {
  const box = $('inv'); if (!box || !E.G) return; box.innerHTML = ''; const je = 8, n = Math.max(1, Math.ceil(E.G.inv.length / je)); E.invSeite = Math.max(0, Math.min(E.invSeite, n - 1));
  E.G.inv.slice(E.invSeite * je, E.invSeite * je + je).forEach(id => { const d = DINGE[id]; if (!d) return; const b = document.createElement('button'); b.className = 'ding' + (E.obj === id ? ' an' : ''); b.title = d.name; b.dataset.id = id; const c = document.createElement('canvas'); c.width = c.height = 16; d.bild(new Maler(c.getContext('2d'))); b.appendChild(c); const s = document.createElement('span'); s.textContent = d.name; b.appendChild(s); b.onclick = () => dingKlick(id); box.appendChild(b); });
  for (let i = box.children.length; i < je; i++) { const l = document.createElement('div'); l.className = 'ding leer'; box.appendChild(l); }
  $('invHoch').disabled = E.invSeite === 0; $('invRunter').disabled = E.invSeite >= n - 1; $('invNav').classList.toggle('weg', n < 2);
}
function punkte() { let p = 0; for (const k in E.G.ant) p += E.G.ant[k].p; return p; }
function maxPunkte() { let m = 0; for (const k in AUFGABEN) m += aufgabeMax(AUFGABEN[k]); return m; }
function anzeige() {
  if (!E.G) return; const G = E.G; $('hUhr').textContent = G.uhr || ''; $('hUhrBox').classList.toggle('weg', !G.uhr); $('hStueck').textContent = G.stuecke.length + '/' + Object.keys(STUECKE).length; $('hPunkte').textContent = punkte(); $('hOrt').textContent = wert(raum().name, G); $('bKarte').disabled = SPIEL.karteWenn ? !SPIEL.karteWenn(G) : false; $('szene').setAttribute('aria-label', 'Spielszene: ' + wert(raum().name, G));
}
/* „Umschauen“: beschriftet alle anklickbaren Stellen im sichtbaren Ausschnitt */
function marken(an) {
  const m = $('marken'); m.innerHTML = ''; E.umschau = !!an; E.umschauNach = false; $('bAuge').classList.toggle('an', !!an); if (!an) return; const cam = Math.round(E.cam), belegt = [];
  const alle = [...personen().map(n => { const [x, y] = personPos(n), s = tiefe(y), b = n.box ? wert(n.box, E.G) : [x - 11 * s, y - 48 * s, 22 * s, 48 * s]; return { art: 'person', o: n, x: b[0] + b[2] / 2, y: b[1] + b[3] * .4 }; }), ...stellen().map(s => ({ art: 'stelle', o: s, x: s.x + s.w / 2, y: s.y + s.h / 2 }))].filter(q => q.x - cam > 4 && q.x - cam < W - 4);
  /* Jede Beschriftung kommt an den nächsten freien Platz neben ihrer Stelle */
  const mw = m.clientWidth || 1, mh = m.clientHeight || 1;
  pfeile(); const mr = m.getBoundingClientRect(); for (const p of [$('pfL'), $('pfR')]) if (!p.classList.contains('weg')) { const r = p.getBoundingClientRect(); belegt.push([r.left - mr.left, r.top - mr.top, r.width, r.height]); } // Pfeile bleiben frei
  alle.sort((a, b) => a.y - b.y).forEach(q => {
    const b = document.createElement('button'); b.className = 'marke' + (q.o.weg ? ' weg2' : q.art === 'person' ? ' wer' : ''); b.textContent = (q.o.weg ? '→ ' : '') + nameVon(q.o); m.appendChild(b);
    const bw = b.offsetWidth, bh = b.offsetHeight, kx = v => Math.max(2, Math.min(mw - bw - 2, v)), ky = v => Math.max(2, Math.min(mh - bh - 2, v)), x0 = kx((q.x - cam) / W * mw - bw / 2), y0 = ky(q.y / H * mh - bh / 2), P = [];
    for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const x = kx(x0 + i * 22), y = ky(y0 + j * (bh / 2 + 2)); P.push([x, y, Math.hypot(x - x0, (y - y0) * 1.3)]); }
    const [x, y] = P.sort((c, d) => c[2] - d[2]).find(([x, y]) => !belegt.some(r => x < r[0] + r[2] + 2 && x + bw + 2 > r[0] && y < r[1] + r[3] + 2 && y + bh + 2 > r[1])) || [x0, y0];
    belegt.push([x, y, bw, bh]); b.style.left = x + 'px'; b.style.top = y + 'px'; b.onclick = ev => { ev.stopPropagation(); marken(false); waehle(q); };
  });
}

/* ---------- Tipps ---------- */
function tippZeigen() {
  if (!E.G) return; const L = SPIEL.tipps(E.G); let n = 1; const o = $('karte'); if (o.classList.contains('an')) return;
  const mal = () => { o.innerHTML = `<div class="blatt schmal"><div class="karte"><div class="kkopf">Tipp</div>${L.slice(0, n).map((t, i) => `<p class="tippz"><b>${i + 1}.</b> ${t}</p>`).join('')}</div><div class="knoepfe">${n < L.length ? '<button class="btn" id="tMehr">Noch ein Tipp</button>' : ''}<button class="btn gross" id="tZu">Danke!</button></div></div>`; o.classList.add('an'); if ($('tMehr')) $('tMehr').onclick = () => { n++; ton('klick'); mal(); }; $('tZu').onclick = () => { ton('klick'); o.classList.remove('an'); o.innerHTML = ''; }; fokus($('tZu')); };
  E.G.tipps++; geaendert(); mal();
}

/* ---------- Mappe ---------- */
function mappe(reiter) {
  if (!E.G) return; const o = $('mappe'), R = [{ id: 'auftrag', n: 'Auftrag', html: auftragHtml }].concat(SPIEL.reiter || [], [{ id: 'wissen', n: 'Wissen', html: wissenHtml }]); reiter = reiter || E.letzterReiter || 'auftrag'; const r = R.find(q => q.id === reiter) || R[0]; E.letzterReiter = r.id;
  o.innerHTML = `<div class="blatt breit"><div class="kopfz"><span>${esc(SPIEL.mappeName)}</span><button class="zu" id="mZu" aria-label="Schließen">✕</button></div><div class="reiter" role="tablist">${R.map(q => `<button role="tab" class="${q.id === r.id ? 'an' : ''}" data-r="${q.id}">${q.n}</button>`).join('')}</div><div class="mappeninhalt">${r.html(E.G)}</div></div>`;
  o.classList.add('an'); o.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { ton('klick'); mappe(b.dataset.r); }); $('mZu').onclick = () => { o.classList.remove('an'); o.innerHTML = ''; if (E.mappeZu) { const f = E.mappeZu; E.mappeZu = null; f(); } }; if (r.danach) r.danach(o, E.G);
}
/* Mappe öffnen und warten, bis sie wieder geschlossen wird */
const mappeLesen = r => takt(new Promise(res => { E.mappeZu = res; mappe(r); }));
function auftragHtml(G) { return `<p class="klein">Kapitel ${G.kap} von ${Object.keys(SPIEL.kapitel).length}: <b>${SPIEL.kapitel[G.kap].t}</b>${G.uhr ? ' · ' + G.uhr + (SPIEL.uhrText === undefined ? ' Uhr' : SPIEL.uhrText) : ''}</p><ul class="ziele">${SPIEL.ziele(G).map(z => `<li class="${z[1] ? 'ok' : ''}"><i>${z[1] ? '✔' : '○'}</i><span>${z[0]}</span></li>`).join('')}</ul><p class="klein">Du kommst nicht weiter? Tippe oben im Spiel auf die Glühbirne. Mit dem Auge siehst du alle Stellen, die du antippen kannst.</p>`; }
function wissenHtml(G) { return G.notizen.length ? G.notizen.map(n => NOTIZEN[n] ? `<details class="notiz" open><summary>${esc(NOTIZEN[n].t)}</summary><div>${NOTIZEN[n].x}</div></details>` : '').join('') : '<p>Noch leer. Sprich mit den Leuten und löse Aufgaben – dann sammelt sich hier alles, was du für die Klassenarbeit brauchst.</p>'; }

/* ---------- Karte (Schnellreise) ---------- */
function planZeigen() {
  if (!E.G || E.busy) return; const P = SPIEL.plan, o = $('plan');
  o.innerHTML = `<div class="blatt breit"><div class="kopfz"><span>${esc(P.t)}</span><button class="zu" id="pZu" aria-label="Schließen">✕</button></div><p class="klein">${P.x || 'Tippe auf einen Ort, an dem du schon warst.'}</p><div class="planbild"><canvas id="planCv" width="320" height="170"></canvas>${P.orte.map(r => { const da = E.G.besucht[r.id], hier = E.G.raum === r.id; return `<button class="ort${hier ? ' hier' : ''}" style="left:${r.x}%;top:${r.y}%" data-o="${r.id}" ${da && !hier ? '' : 'disabled'}>${hier ? '● ' : ''}${da ? `<span class="lang">${esc(wert(RAEUME[r.id].name, E.G))}</span><span class="kurz">${esc(r.kurz || wert(RAEUME[r.id].name, E.G))}</span>` : '?'}</button>`; }).join('')}</div></div>`;
  o.classList.add('an');
  { const f = o.querySelector('.planbild'), fw = f.clientWidth, fh = f.clientHeight, k = (v, b, g) => Math.max(b / 2 + 2, Math.min(g - b / 2 - 2, v / 100 * g)) / g * 100; f.querySelectorAll('.ort').forEach((b, i) => { b.style.left = k(P.orte[i].x, b.offsetWidth, fw) + '%'; b.style.top = k(P.orte[i].y, b.offsetHeight, fh) + '%'; }); } P.bild(new Maler($('planCv').getContext('2d', { willReadFrequently: true })), E.G); $('pZu').onclick = () => { o.classList.remove('an'); o.innerHTML = ''; };
  o.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const id = b.dataset.o; o.classList.remove('an'); o.innerHTML = ''; ausfuehren(async () => { const z = SPIEL.planZu && SPIEL.planZu(id, E.G); if (z) return ich(z); await gehRaum(id); }); });
}

/* ---------- Ton ---------- */
let AC = null;
function acAn() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; }
function klang(f, d, typ = 'square', v = .06, wann = 0, nach) { if (!E.ton || E.turbo || !acAn()) return; try { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + wann; o.type = typ; o.frequency.setValueAtTime(f, t); if (nach) o.frequency.exponentialRampToValueAtTime(nach, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + .03); } catch (e) { } }
function rauschen(d, v = .06, fr = 1200, wann = 0) { if (!E.ton || E.turbo || !acAn()) return; try { const n = Math.floor(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = fr; g.gain.value = v; s.connect(f); f.connect(g); g.connect(AC.destination); s.start(AC.currentTime + wann); } catch (e) { } }
const TOENE = {
  klick: () => klang(620, .05, 'square', .025), ding: () => { klang(660, .08, 'square', .05); klang(990, .14, 'square', .05, .07); }, ok: () => [523, 659, 784].forEach((f, i) => klang(f, .16, 'triangle', .12, i * .09)), falsch: () => { klang(210, .18, 'sawtooth', .05); klang(160, .22, 'sawtooth', .05, .12); },
  stueck: () => [392, 523, 659, 784, 1046].forEach((f, i) => klang(f, .28, 'triangle', .11, i * .1)), kapitel: () => [[262, 0], [330, .16], [392, .32], [523, .5]].forEach(([f, t]) => { klang(f, .5, 'triangle', .11, t); klang(f / 2, .5, 'sine', .08, t); }), tuer: () => { rauschen(.18, .08, 500); klang(90, .16, 'sine', .12, .05); }, treffer: () => { rauschen(.12, .12, 2600); klang(880, .1, 'square', .05, .02, 440); }, daneben: () => klang(300, .2, 'sine', .08, 0, 120)
};
function ton(n) { const f = (SPIEL.toene && SPIEL.toene[n]) || TOENE[n]; if (f) f(); }
/* Musik: kleine Schleifen aus Noten, z. B. { tempo: 100, spuren: [{ typ, v, n: 'A2 - E3 - …' }] } */
const M = { t: null, i: 0, stk: null };
function hz(n) { const m = /^([A-H])(#|b)?(\d)$/.exec(n); if (!m) return 0; const s = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, H: 2, B: 1 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); return 440 * Math.pow(2, s / 12 + (+m[3] - 4)); }
function musikFuer() { const s = E.musik && E.G && E.laeuft && !E.turbo ? ((SPIEL.musik || {})[wert(raum().musik, E.G) || 'normal'] || null) : null; if (s === M.stk) return; M.stk = s; clearInterval(M.t); M.t = null; if (!s || !acAn()) return; const sp = s.spuren.map(q => Object.assign({}, q, { L: q.n.trim().split(/\s+/) })), d = 60 / s.tempo / 2; M.i = 0; let naechst = AC.currentTime + .1; M.t = setInterval(() => { if (document.hidden) { naechst = AC.currentTime + .1; return; } while (naechst < AC.currentTime + .25) { sp.forEach(q => { const n = q.L[M.i % q.L.length]; if (n && n !== '-' && n !== '.') musikNote(hz(n), d * (q.d || 1.6), q.typ || 'triangle', q.v || .03, naechst); }); M.i++; naechst += d; } }, 80); }
function musikNote(f, d, typ, v, t) { try { const o = AC.createOscillator(), g = AC.createGain(); o.type = typ; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + .02); } catch (e) { } }
/* Vorlesen über die Sprachausgabe des Geräts */
function vorlesen(t) { if (!E.vorlesen || E.turbo || !('speechSynthesis' in window)) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g, ' ').replace(/[„“»«]/g, '')); u.lang = 'de-DE'; const s = speechSynthesis.getVoices().find(v => /^de/.test(v.lang) && v.localService); if (s) u.voice = s; u.rate = .98; speechSynthesis.speak(u); } catch (e) { } }
function stummeStimme() { if ('speechSynthesis' in window && E.vorlesen) try { speechSynthesis.cancel(); } catch (e) { } }

/* ---------- Bildschleife ---------- */
let _letzt = 0, _gesicht = 0;
function bild(t) {
  const dt = Math.min(.1, (t - _letzt) / 1000 || 0); _letzt = t;
  if (E.laeuft && E.G) { E.zeit += dt * 1000; if (!document.hidden && Date.now() - (E.aktiv || 0) < 180000) E.G.spielzeit += dt; laufSchritt(dt); const z = kameraZiel(); E.cam += (z - E.cam) * Math.min(1, dt * 7); if (Math.abs(z - E.cam) < .6) E.cam = z; if (E.umschauNach && !E.lauf && E.cam === z && !E.busy) marken(true); zeichne(); if (t - _gesicht > 110) { _gesicht = t; if ($('feld').dataset.art === 'rede') gesichtZeichnen(); pfeile(); } }
  requestAnimationFrame(bild);
}
function pfeile() { const w = raum().w || W; $('pfL').classList.toggle('weg', E.busy || w <= W || E.cam < 6); $('pfR').classList.toggle('weg', E.busy || w <= W || E.cam > w - W - 6); }
