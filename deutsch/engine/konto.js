/* Deutsch-Adventures – Konten und Spielstände (Supabase, Funktionen da_*). Ein Konto gilt für alle Deutsch-Adventures.
   Jeder Stand wird zuerst auf dem Gerät und dann online gesichert. Ohne Netz wird das Hochladen nachgeholt. */
'use strict';
const KONTO = { s: null, d: null, stand: null, geraet: Math.random().toString(36).slice(2) + Date.now().toString(36), neu: { auto: false, plaetze: {} }, uhr: null, laeuft: false, nochmal: false, versuche: 0, konflikt: false };
const GRUND = { eingabe: 'Benutzername: 3 bis 30 Zeichen. Kennwort: mindestens 4 Zeichen.', vergeben: 'Diesen Benutzernamen gibt es schon. Wähle einen anderen.', unbekannt: 'Diesen Benutzernamen gibt es nicht. Neu hier? Dann wähle „Neues Konto“.', pin: 'Das Kennwort stimmt nicht.', gesperrt: 'Zu viele Fehlversuche. Bitte warte 10 Minuten.', voll: 'Es sind keine weiteren Konten möglich.', zugross: 'Der Spielstand ist zu groß.' };

async function rpc(fn, daten, halten) {
  const c = window.PAGS_CONFIG || {}, text = JSON.stringify(daten || {}), st = new AbortController(), t = setTimeout(() => st.abort(), 15000);
  try {
    const r = await fetch(c.supabaseUrl + '/rest/v1/rpc/' + fn, { method: 'POST', keepalive: !!halten && text.length < 60000, signal: st.signal, headers: { 'Content-Type': 'application/json', apikey: c.supabaseAnonKey, Authorization: 'Bearer ' + c.supabaseAnonKey }, body: text });
    if (!r.ok) { let m = ''; try { m = (await r.json()).message; } catch (e) { } throw new Error(m || 'Fehler ' + r.status); }
    const a = await r.text(); return a ? JSON.parse(a) : null;
  } finally { clearTimeout(t); }
}
/* Sitzung: bleibt nur in diesem Browser-Tab erhalten, gilt für alle Deutsch-Adventures */
const Sitzung = {
  lies() { try { return JSON.parse(sessionStorage.getItem('da_sitzung')); } catch (e) { return null; } },
  setz(s) { try { sessionStorage.setItem('da_sitzung', JSON.stringify({ id: s.id, benutzer: s.benutzer, klasse: s.klasse, pin: s.pin })); } catch (e) { } },
  weg() { try { sessionStorage.removeItem('da_sitzung'); } catch (e) { } }
};
const klon = o => JSON.parse(JSON.stringify(o));
const leererStand = () => ({ auto: null, plaetze: {}, fort: null });
const lsName = () => 'da_' + SPIEL.id + '_' + (KONTO.s.gast ? 'gast' : 'k_' + KONTO.s.benutzer.toLowerCase());
function lokalLesen() { try { return JSON.parse(localStorage.getItem(lsName())); } catch (e) { return null; } }
function lokalSichern() { try { localStorage.setItem(lsName(), JSON.stringify(KONTO.d)); return true; } catch (e) { return false; } }

/* Online-Stand und Geräte-Stand zusammenführen: je Speicherplatz gewinnt der neuere */
function vereine(online, lokal) {
  const a = Object.assign(leererStand(), online), b = Object.assign(leererStand(), lokal), out = leererStand(), neu = { auto: false, plaetze: {} }, ab = (online && online.reset) || 0;
  const w = (x, y, merk) => { if (y && y.ts <= ab) y = null; if (!y) return x || null; if (!x || y.ts > x.ts) { merk(); return y; } return x; };
  out.auto = w(a.auto, b.auto, () => { neu.auto = true; });
  for (let n = 1; n <= 5; n++) { const p = w((a.plaetze || {})[n], (b.plaetze || {})[n], () => { neu.plaetze[n] = 1; }); if (p) out.plaetze[n] = p; }
  out.fort = neu.auto ? b.fort : a.fort; if (online && online.reset) out.reset = online.reset;
  return { d: out, neu };
}
function standSetzen(online, stand) { const v = vereine(online, lokalLesen()); KONTO.d = v.d; KONTO.stand = stand || null; KONTO.neu = v.neu; KONTO.konflikt = false; KONTO.versuche = 0; lokalSichern(); if (!KONTO.s.gast && (v.neu.auto || Object.keys(v.neu.plaetze).length)) planeSync(50); }

function status(t, k) { const e = $('sync'); if (e) { e.textContent = t; e.className = k || ''; } }
const standText = () => { const G = E.G; return `Kap. ${G.kap}${G.uhr ? ' · ' + G.uhr + (SPIEL.uhrText === undefined ? ' Uhr' : SPIEL.uhrText) : ''} · ${wert(raum().name, G)} · ${G.stuecke.length}/${Object.keys(STUECKE).length} ${SPIEL.stueckKurz}`; };
function fortschritt() {
  const G = E.G, ant = {}; for (const k in G.ant) ant[k] = [G.ant[k].p, G.ant[k].m]; const texte = {}; for (const k in G.texte) if (AUFGABEN[k] && AUFGABEN[k].art === 'text' && fertig(k)) texte[k] = G.texte[k];
  return { kap: G.kap, kapMax: Object.keys(SPIEL.kapitel).length, st: G.stuecke.length, stMax: Object.keys(STUECKE).length, p: punkte(), m: maxPunkte(), min: Math.round(G.spielzeit / 60), fertig: !!G.fertig, ort: wert(raum().name, G), uhr: G.uhr, tipps: G.tipps, ant, texte, meinung: G.meinung, zuletzt: new Date().toISOString() };
}
/* Automatischer Spielstand (nach jeder Handlung, jeder Aufgabe, beim Raumwechsel und beim Verlassen) */
function autospeichern() {
  if (!E.G || !KONTO.d || !KONTO.s) return; E.geaendert = false; E.letzteSicherung = Date.now();
  KONTO.d.auto = { ts: Date.now(), t: standText(), s: klon(E.G) }; KONTO.d.fort = fortschritt(); KONTO.neu.auto = true; const ok = lokalSichern();
  if (KONTO.s.gast) status(ok ? 'Auf diesem Gerät gespeichert' : 'Speichern nicht möglich', ok ? 'ok' : 'warn'); else planeSync(1200);
}
function platzSpeichern(n) { KONTO.d.plaetze[n] = { ts: Date.now(), t: standText(), s: klon(E.G) }; KONTO.neu.plaetze[n] = 1; autospeichern(); }
function planeSync(ms) { if (KONTO.s && !KONTO.s.gast) { clearTimeout(KONTO.uhr); KONTO.uhr = setTimeout(() => sync(), ms); } }

async function sync(halten, trotzdem) {
  if (!KONTO.s || KONTO.s.gast || !KONTO.d || KONTO.konflikt) return true; const pl = Object.keys(KONTO.neu.plaetze); if (!KONTO.neu.auto && !pl.length) return true;
  if (KONTO.laeuft && !halten) { KONTO.nochmal = true; return false; }
  KONTO.laeuft = true; const s = KONTO.s, altNeu = KONTO.neu; KONTO.neu = { auto: false, plaetze: {} }; status('Speichert …');
  const daten = {}; if (altNeu.auto) { daten.auto = KONTO.d.auto; daten.fort = KONTO.d.fort; } if (pl.length) { daten.plaetze = {}; pl.forEach(n => { daten.plaetze[n] = KONTO.d.plaetze[n]; }); }
  const zurueck = () => { if (KONTO.s !== s) return; if (altNeu.auto) KONTO.neu.auto = true; pl.forEach(n => { KONTO.neu.plaetze[n] = 1; }); };
  let ok = false;
  try {
    const r = await rpc('da_speichern', { p_id: s.id, p_pin: s.pin, p_spiel: SPIEL.id, p_data: daten, p_geraet: KONTO.geraet, p_stand: KONTO.stand, p_trotzdem: !!trotzdem }, halten);
    if (KONTO.s !== s) return false;
    if (r && r.ok) { KONTO.stand = r.stand; KONTO.versuche = 0; status('Online gespeichert', 'ok'); ok = true; }
    else if (r && r.grund === 'neuer') { zurueck(); konfliktZeigen(r); }
    else { zurueck(); status(r && r.grund === 'pin' ? 'Bitte neu anmelden' : 'Nur auf dem Gerät gespeichert', 'warn'); if (r && (r.grund === 'pin' || r.grund === 'unbekannt')) KONTO.konflikt = true; else planeSync(60000); }
  } catch (e) { zurueck(); if (KONTO.s === s) { KONTO.versuche++; status('Offline – wird nachgeholt', 'warn'); planeSync(Math.min(60000, 4000 * KONTO.versuche)); } }
  finally { KONTO.laeuft = false; if (KONTO.nochmal) { KONTO.nochmal = false; planeSync(300); } }
  return ok;
}
/* Ein anderes Gerät hat inzwischen gespeichert: nichts still überschreiben, sondern fragen */
function konfliktZeigen(r) {
  KONTO.konflikt = true; status('Zwei Spielstände', 'warn'); const o = $('menue'), a = r.data && r.data.auto, hier = KONTO.d.auto;
  o.innerHTML = `<div class="blatt schmal"><div class="kopfz"><span>Zwei Spielstände gefunden</span></div><p>Mit deinem Konto wurde auf einem anderen Gerät weitergespielt. Mit welchem Stand möchtest du weitermachen?</p><div class="platz"><div><b>Anderes Gerät</b><small>${a ? esc(a.t) + ' · ' + datum(a.ts) : 'zurückgesetzt'}</small></div><button class="btn" id="kAnders">Diesen nehmen</button></div><div class="platz"><div><b>Dieses Gerät</b><small>${hier ? esc(hier.t) + ' · ' + datum(hier.ts) : 'leer'}</small></div><button class="btn" id="kHier">Diesen nehmen</button></div></div>`;
  o.classList.add('an');
  $('kAnders').onclick = () => { o.classList.remove('an'); const l = klon(KONTO.d); l.auto = null; try { localStorage.setItem(lsName(), JSON.stringify(l)); } catch (e) { } KONTO.d = null; standSetzen(r.data, r.stand); if (KONTO.d.auto) starte(KONTO.d.auto.s); else zumMenue(true); };
  $('kHier').onclick = () => { o.classList.remove('an'); KONTO.konflikt = false; KONTO.stand = r.stand; KONTO.neu.auto = true; sync(false, true); };
}
const datum = ts => new Date(ts).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' Uhr';

async function anmelden(benutzer, pin, neu, klasse) {
  const r = await rpc('da_anmelden', { p_benutzer: benutzer, p_pin: pin, p_neu: !!neu, p_klasse: neu ? klasse : null, p_spiel: typeof SPIEL === 'undefined' ? null : SPIEL.id });
  if (!r || !r.ok) return { fehler: GRUND[r && r.grund] || 'Die Anmeldung hat nicht geklappt.' };
  const s = { id: r.id, benutzer: r.benutzer, klasse: r.klasse, pin }; Sitzung.setz(s); KONTO.s = s; KONTO.spiele = r.spiele || {}; return { ok: true, data: r.data, stand: r.stand };
}
