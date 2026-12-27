'use strict';
const API = 'https://nvobliagvkfissdtfmts.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_xuFL3_3yUwSDuHKzJj6V5w_-S3ehYvH'; // öffentlicher Schlüssel, Zugriff nur über die ww_-Funktionen
const $ = s => document.querySelector(s);
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const merk = {
  get: k => { try { return localStorage.getItem('ww_' + k); } catch { return null; } },
  set: (k, w) => { try { w == null ? localStorage.removeItem('ww_' + k) : localStorage.setItem('ww_' + k, w); } catch { /* privater Modus */ } }
};

const ROLLEN = {
  wolf: { name: 'Werwolf', text: 'Ab der zweiten Nacht holst du dir jede Nacht jemanden. Tagsüber tust du so, als wärst du harmlos.',
    bild: '<path fill-rule="evenodd" d="M9 5l15 12h16L55 5l2 25-9 14-10 15H26L16 44 7 30zM17 30l10 7 1-4zM47 30l-10 7-1-4zM28 49h8l-4 5z"/>' },
  seherin: { name: 'Seherin', text: 'Jede Nacht erfährst du von einer Person, ob sie der Werwolf ist. Verrätst du dich zu früh, bist du das nächste Opfer.',
    bild: '<path fill-rule="evenodd" d="M3 33C12 19 22 13 32 13s20 6 29 20C52 47 42 53 32 53S12 47 3 33zm29 13a13 13 0 100-26 13 13 0 000 26zm0-7a6 6 0 110-12 6 6 0 010 12z"/>' },
  hexe: { name: 'Hexe', text: 'Du hast einen einzigen Zaubertrank. Damit kannst du einmal im Spiel jemanden retten oder jemanden vergiften.',
    bild: '<path fill-rule="evenodd" d="M24 4h16v6h-3v14l16 27c3 5 0 9-5 9H16c-5 0-8-4-5-9l16-27V10h-3zM22 42h20l-7-12V22h-6v8zM27 50a3 3 0 100-.1zM37 53a2 2 0 100-.1z"/>' },
  dorf: { name: 'Dorfbewohner', text: 'Du hast keine besondere Fähigkeit. Hör gut zu, denk mit und stimme klug ab.',
    bild: '<path fill-rule="evenodd" d="M32 6l27 24h-7v28H12V30H5zM27 58h10V42H27zM18 32v8h8v-8zM38 32v8h8v-8z"/>' },
  jaeger: { name: 'Jäger', text: 'Wenn du ausscheidest, darfst du noch einen letzten Schuss abgeben.',
    bild: '<path fill-rule="evenodd" d="M29 3h6v7a22 22 0 0119 19h7v6h-7a22 22 0 01-19 19v7h-6v-7a22 22 0 01-19-19H3v-6h7a22 22 0 0119-19zm0 13a16 16 0 00-13 13h7v6h-7a16 16 0 0013 13v-7h6v7a16 16 0 0013-13h-7v-6h7a16 16 0 00-13-13v7h-6z"/>' }
};
const symbol = r => `<svg viewBox="0 0 64 64" aria-hidden="true">${ROLLEN[r].bild}</svg>`;
const HAUS = [
  '<rect class="wand" x="14" y="46" width="52" height="46"/><path class="dach" d="M6 50 40 14 74 50z"/><rect class="fe" x="21" y="56" width="13" height="13"/><rect class="fe" x="46" y="56" width="13" height="13"/><path class="balken" d="M34 92V76a6 6 0 0112 0v16z"/>',
  '<rect class="balken" x="54" y="10" width="8" height="22"/><rect class="wand" x="20" y="36" width="42" height="56"/><path class="dach" d="M14 40 28 12H54L68 40z"/><rect class="fe" x="27" y="46" width="11" height="13"/><rect class="fe" x="45" y="46" width="11" height="13"/><rect class="balken" x="28" y="70" width="12" height="22"/><rect class="fe" x="46" y="70" width="10" height="10"/>',
  '<rect class="wand" x="8" y="54" width="64" height="38"/><path class="dach" d="M2 58 18 30H62L78 58z"/><path class="dach" d="M30 40 40 24 50 40z"/><rect class="fe" x="14" y="64" width="13" height="12"/><rect class="fe" x="53" y="64" width="13" height="12"/><rect class="balken" x="33" y="68" width="14" height="24"/>',
  '<rect class="wand" x="24" y="34" width="32" height="58"/><path class="dach" d="M18 38 40 4 62 38z"/><circle class="fe" cx="40" cy="50" r="7"/><path class="balken" d="M33 92V74a7 7 0 0114 0v18z"/><rect class="wand" x="54" y="66" width="20" height="26"/><path class="dach" d="M50 68 64 54 78 68z"/><rect class="fe" x="59" y="73" width="9" height="9"/>'
];
const DACH = ['#b4453a', '#c98a2b', '#4f7f5b', '#4a6f9c'];

let raum = '', token = '', st = null, pick = 0, gift = false, gesehenRolle = false, frist = 0, seit = 0, meldung = '', frei = [], taktet = 0;
let warte = false;

async function rpc(f, daten) {
  const ab = new AbortController(), t = setTimeout(() => ab.abort(), 9000);
  try {
    const r = await fetch(API + f, { method: 'POST', signal: ab.signal, headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(daten || {}) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    $('#netz').hidden = true;
    return await r.json();
  } catch (e) { $('#netz').hidden = false; throw e; } finally { clearTimeout(t); }
}

/* ---------- Abgleich ---------- */
async function abgleich() {
  clearTimeout(taktet);
  if (token && !document.hidden) {
    const fuer = token;
    try { const a = await rpc('ww_stand', { p_code: raum, p_token: token, p_v: st ? st.v : 0 }); if (fuer === token) nimm(a); } catch { /* nächster Versuch */ }
  }
  clearTimeout(taktet);
  taktet = setTimeout(abgleich, 1500);
}
function nimm(a) {
  if (a.fehler === 'weg') { merk.set(raum, null); token = ''; st = null; meldung = 'Du bist nicht mehr in dieser Runde. Du kannst wieder einsteigen.'; return maleStart(); }
  if (!a.phase) {
    if (st && a.online) { st.spieler.forEach(s => s.online = a.online.includes(s.platz)); maleDorf(); }
    return;
  }
  if (st && a.v < st.v) return;
  const alt = st; st = a;
  if (a.rest != null) frist = Date.now() + a.rest * 1000;
  seit = Date.now() - a.alter * 1000;
  if (!alt || alt.phase !== a.phase || alt.runde !== a.runde) {
    pick = 0; gift = false; karteZu();
    if (a.phase === 'rolle') gesehenRolle = false;
    if (alt) { navigator.vibrate?.(a.phase === 'nacht' ? [60, 80, 60] : 60); sprich(); scrollTo(0, 0); }
  }
  male();
}
async function tun(a, ziel = null, wahl = null) {
  if (warte || !st) return;
  warte = true;
  document.querySelectorAll('main button').forEach(b => b.disabled = true);
  try { nimm(await rpc('ww_tun', { p_code: raum, p_token: token, p_phase: st.phase, p_runde: st.runde, p_a: a, p_ziel: ziel, p_wahl: wahl })); }
  catch { /* Hinweis steht unten */ }
  warte = false;
  if (st) male();
}

/* ---------- Beitreten ---------- */
const FEHLER = {
  name_leer: 'Gib zuerst deinen Namen ein.', name_belegt: 'Dieser Name ist schon vergeben. Nimm einen anderen.',
  raum: 'Diesen Raum gibt es nicht. Prüfe den Code.', ausgebucht: 'Gerade laufen zu viele Spiele. Versuch es später noch einmal.',
  belegt: 'Dieser Platz ist wieder besetzt.'
};
async function hinein(f, daten) {
  if (warte) return;
  warte = true; meldung = '';
  try {
    const a = await rpc(f, daten);
    if (a.token) {
      raum = a.code; token = a.token; st = null; frei = [];
      merk.set(raum, token); merk.set('name', daten.p_name); merk.set('raum', raum);
      history.replaceState(null, '', '?r=' + raum);
      wachBleiben(); await abgleich();
    } else { frei = a.frei || []; meldung = a.fehler === 'voll' ? 'voll' : FEHLER[a.fehler] || 'Das hat nicht geklappt.'; maleStart(); }
  } catch { meldung = 'Keine Verbindung. Versuch es gleich noch einmal.'; maleStart(); }
  warte = false;
}
function maleStart() {
  document.body.dataset.licht = 'nacht'; $('#runde').textContent = 'Werwolf'; maleDorf();
  const name = $('#name')?.value ?? merk.get('name') ?? '';
  let h = '';
  if (meldung === 'voll') {
    h = `<h1>Diese Runde ist besetzt</h1>` + (frei.length
      ? `<p>Hast du das Handy oder den Browser gewechselt? Dann hol dir deinen Platz zurück:</p>${frei.map(f => `<button class="neben" data-platz="${f.platz}">Ich bin ${esc(f.name)}</button>`).join('')}`
      : `<p>Vier Leute spielen schon. Warte, bis jemand geht, oder eröffne ein eigenes Spiel.</p>`)
      + `<div class="unten"><button class="neben" id="nochmal">Noch einmal versuchen</button><button class="text" id="eigenes">Eigenes Spiel eröffnen</button></div>`;
  } else {
    h = `<h1>${raum ? 'Komm ins Dorf' : 'Einer von euch ist der Werwolf'}</h1>
      ${meldung ? `<p class="fehler" role="alert">${esc(meldung)}</p>` : `<p>${raum ? 'Gib deinen Namen ein. Sobald ihr zu viert seid, geht es los.' : 'Vier Leute, vier Handys. Einer eröffnet das Spiel, die anderen kommen dazu.'}</p>`}
      <div><label for="name">Dein Name</label><input id="name" maxlength="10" autocomplete="off" enterkeyhint="go" value="${esc(name)}"></div>
      ${raum ? `<div class="unten"><button class="haupt" id="mit">Mitspielen</button><button class="text" id="eigenes">Anderes Spiel</button></div>`
        : `<button class="haupt" id="neu">Neues Spiel eröffnen</button>
      <div class="reihe"><div><label for="code">Oder Raumcode eingeben</label><input id="code" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false"></div><button class="neben" id="mitcode">Mitspielen</button></div>`}`;
  }
  $('#tafel').innerHTML = h; meldung = meldung === 'voll' ? 'voll' : '';
  const n = () => $('#name').value.trim();
  const mit = c => { raum = c.trim().toUpperCase(); hinein('ww_beitreten', { p_code: raum, p_name: n() }); };
  const an = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
  an('mit', () => mit(raum));
  an('mitcode', () => { const c = $('#code').value; if (!c.trim()) { meldung = 'Gib den Raumcode ein.'; return maleStart(); } mit(c).catch?.(() => {}); });
  an('neu', async () => {
    if (!n()) { meldung = FEHLER.name_leer; return maleStart(); }
    try { const a = await rpc('ww_neu'); if (a.code) mit(a.code); else { meldung = FEHLER[a.fehler]; maleStart(); } } catch { /* Hinweis steht unten */ }
  });
  an('nochmal', () => { meldung = ''; maleStart(); });
  an('eigenes', () => { meldung = ''; raum = ''; history.replaceState(null, '', location.pathname); maleStart(); });
  document.querySelectorAll('[data-platz]').forEach(b => b.onclick = () => hinein('ww_uebernehmen', { p_code: raum, p_platz: +b.dataset.platz, p_name: merk.get('name') || '' }));
  const i = $('#name'); if (i && raum) i.onkeydown = e => { if (e.key === 'Enter') mit(raum); };
}

/* ---------- Dorf ---------- */
const sp = p => st.spieler.find(s => s.platz === p) || { name: '?' };
const nm = p => p === st.ich.platz ? 'du' : esc(sp(p).name);
function darfWaehlen() {
  if (!st || st.ich.bereit) return false;
  const i = st.ich;
  return (st.phase === 'nacht' && i.lebt && !i.ziel) || (st.phase === 'wahl' && i.lebt) ||
    (st.phase === 'hexe' && i.lebt && i.rolle === 'hexe' && gift) || (st.phase === 'jaeger' && i.rolle === 'jaeger');
}
function maleDorf() {
  const offen = darfWaehlen(), box = $('#haeuser');
  if (!box.children.length) {
    box.innerHTML = HAUS.map((h, x) => `<button type="button" class="haus" data-p="${x + 1}" style="--dach:${DACH[x]}"><svg viewBox="0 0 80 94" aria-hidden="true">${h}<path class="bretter" d="M20 58 58 78M58 56 22 80"/></svg><b></b><i></i></button>`).join('');
    box.onclick = e => { const b = e.target.closest('.offen'); if (b) { pick = +b.dataset.p; male(); } };
  }
  [...box.children].forEach((b, x) => {
    const s = st?.spieler.find(s => s.platz === x + 1), ich = s && s.platz === st.ich.platz;
    const wahl = !!(offen && s && s.lebt && !ich && !(st.phase === 'hexe' && s.platz === st.ich.hexe.opfer));
    b.className = 'haus' + (s ? '' : ' leer') + (s && !s.lebt ? ' tot' : '') + (s && !s.online && !ich ? ' weg' : '') + (wahl ? ' offen' : '') + (wahl && pick === x + 1 ? ' gewaehlt' : '');
    b.disabled = !wahl;
    b.setAttribute('aria-pressed', String(wahl && pick === x + 1));
    b.children[1].textContent = s ? s.name : '';
    b.children[2].textContent = !s ? '' : s.rolle ? ROLLEN[s.rolle].name : ich ? '(du)' : '';
  });
}

/* ---------- Tafel ---------- */
function nachricht(m) {
  const du = m.platz === st.ich.platz, wer = du ? 'Du' : esc(sp(m.platz).name), r = m.rolle && ROLLEN[m.rolle].name;
  switch (m.t) {
    case 'erste': return 'Die erste Nacht war ruhig. Alle sind wohlauf.';
    case 'ruhig': return 'Alle sind aufgewacht. Heute Nacht ist niemandem etwas passiert.';
    case 'keiner': return 'Das Dorf ist sich nicht einig. Niemand muss gehen.';
    case 'tod': return ({
      nacht: `<b>${wer}</b> ${du ? 'bist' : 'ist'} heute Nacht ausgeschieden.`,
      wahl: `<b>${wer}</b> ${du ? 'musst' : 'muss'} das Dorf verlassen.`,
      schuss: `Der Schuss des Jägers trifft <b>${du ? 'dich' : wer}</b>.` })[m.art] + ` Rolle: <b>${r}</b>.`;
  }
  return '';
}
const neuigkeiten = () => st.meldung.filter(m => m.t !== 'stimmen').map(m => `<p>${nachricht(m)}</p>`).join('');
function stimmen() {
  const m = st.meldung.find(m => m.t === 'stimmen'); if (!m) return '';
  return `<ul class="liste">${m.liste.map(s => `<li><span>${esc(sp(s.von).name)}</span><span>${s.fuer ? 'gegen <b>' + esc(sp(s.fuer).name) + '</b>' : 'enthält sich'}</span></li>`).join('')}</ul>`;
}
const lebende = () => st.spieler.filter(s => s.lebt).length;
const wartezeile = () => `<p class="leise">${st.fertig} von ${lebende()} sind fertig.</p>`;
const fertig = t => `<p>${t}</p>${wartezeile()}`;
const rolleKnopf = () => `<button class="neben halten" data-karte>Meine Rolle: gedrückt halten</button>`;

const TAFEL = {
  lobby() {
    const n = st.spieler.length, url = location.origin + location.pathname + '?r=' + raum;
    const q = qrcode(0, 'M'); q.addData(url); q.make();
    const o = (a, w, t, an) => `<button type="button" data-tun="${a}" data-w="${w}" aria-pressed="${an}">${t}</button>`;
    return `<h1>${n < 4 ? (n === 3 ? 'Eine Person fehlt noch' : `${4 - n} Leute fehlen noch`) : 'Das Dorf ist vollzählig'}</h1>
      ${n < 4 ? `<div class="einladung">${q.createSvgTag({ scalable: true, margin: 0 })}<div><p>Zum Mitspielen scannen oder den Code eingeben:</p><p class="raumcode">${esc(raum)}</p>${navigator.share ? '<button class="text" id="teilen" style="margin:0;padding-left:0">Link schicken</button>' : ''}</div></div>` : ''}
      <fieldset><legend>Vierte Rolle neben Werwolf, Seherin und Hexe</legend><div class="wahl">${o('vierte', 'dorf', 'Dorf&shy;bewohner', st.vierte === 'dorf')}${o('vierte', 'jaeger', 'Jäger', st.vierte === 'jaeger')}${o('vierte', 'zufall', 'Zufall', st.vierte === 'zufall')}</div></fieldset>
      <fieldset><legend>Redezeit am Tag</legend><div class="wahl">${[120, 180, 300].map(s => o('redezeit', s, s / 60 + ' Minuten', st.redezeit === s)).join('')}</div></fieldset>
      <div class="unten"><button class="haupt" data-tun="start" ${n < 4 ? 'disabled' : ''}>Spiel starten</button>
      ${st.spieler.filter(s => !s.online && s.platz !== st.ich.platz).map(s => `<button class="text" data-tun="raus" data-z="${s.platz}">${esc(s.name)} ist weg: Platz freigeben</button>`).join('')}
      <button class="text" data-tun="raus" data-z="${st.ich.platz}">Dorf verlassen</button></div>`;
  },
  rolle() {
    return `<h1>Deine geheime Rolle</h1>` + (st.ich.bereit ? fertig('Merk sie dir und lass dir nichts anmerken.')
      : `<p>Halte den Knopf gedrückt und pass auf, dass niemand mitliest.</p>`) +
      `<div class="unten"><button class="neben halten" data-karte style="min-height:5.5rem">Gedrückt halten zum Aufdecken</button>
      ${st.ich.bereit ? '' : `<button class="haupt" data-tun="bereit" ${gesehenRolle ? '' : 'disabled'}>Ich kenne meine Rolle</button>`}</div>`;
  },
  nacht() {
    const i = st.ich, ro = i.rolle, kopf = `<h1>${st.runde}. Nacht</h1>`;
    if (!i.lebt) return kopf + geist('Das Dorf schläft. Nur einer nicht.');
    if (i.bereit) return kopf + fertig('Psst. Warte, bis alle so weit sind.') + `<div class="unten">${rolleKnopf()}</div>`;
    if (i.ziel) {
      const f = i.info[i.info.length - 1];
      const t = ro === 'seherin' ? (f.wolf ? `${nm(i.ziel)} <b>ist der Werwolf</b>.` : `${nm(i.ziel)} ist <b>nicht</b> der Werwolf.`)
        : ro === 'wolf' && st.runde > 1 ? `Du schleichst zum Haus von ${nm(i.ziel)}.` : `Du behältst ${nm(i.ziel)} im Auge.`;
      return kopf + `<p>${t}</p><div class="unten">${rolleKnopf()}<button class="haupt" data-tun="bereit">Augen zu</button></div>`;
    }
    const t = ro === 'seherin' ? 'Über wen willst du die Wahrheit wissen?' : ro === 'wolf' ? (st.runde > 1 ? 'Wen holst du dir heute Nacht?' : 'Heute jagst du noch nicht. Wer könnte dir gefährlich werden?') : 'Wen hast du im Verdacht? Es bleibt geheim.';
    return kopf + `<p>${t}</p><p class="leise">Tippe oben auf ein Haus.</p><div class="unten">${rolleKnopf()}<button class="haupt" data-tun="ziel" data-z="${pick}" ${pick ? '' : 'disabled'}>${pick ? nm(pick) + ' auswählen' : 'Haus auswählen'}</button></div>`;
  },
  hexe() {
    const i = st.ich, kopf = `<h1>Mitternacht</h1>`;
    if (!i.lebt) return kopf + geist('Es brodelt in einem Kessel.');
    if (i.bereit) return kopf + fertig('Gleich wird es hell.') + `<div class="unten">${rolleKnopf()}</div>`;
    const k = (w, t, an = true) => `<button class="neben" data-tun="trank" data-w="${w}" ${an ? '' : 'disabled'}>${t}</button>`;
    if (i.rolle !== 'hexe') return kopf + `<p>Du schläfst tief und träumst. Wovon?</p><div class="unten">${k('mond', 'Vom Vollmond')}${k('brot', 'Von frischem Brot')}${k('nichts', 'Von gar nichts')}</div>`;
    const h = i.hexe;
    if (gift) return kopf + `<p>Wen willst du vergiften?</p><p class="leise">Tippe oben auf ein Haus.</p><div class="unten"><button class="neben" id="zurueck">Zurück</button><button class="haupt" data-tun="trank" data-w="gift" data-z="${pick}" ${pick ? '' : 'disabled'}>${pick ? nm(pick) + ' vergiften' : 'Haus auswählen'}</button></div>`;
    return kopf + `<p>${h.opfer ? `Der Werwolf war bei <b>${h.opfer === i.platz ? 'dir' : esc(sp(h.opfer).name)}</b>. ` : 'Heute Nacht wurde niemand angegriffen.'} ${h.trank ? 'Was tust du?' : 'Dein Trank ist aufgebraucht.'}</p>
      <div class="unten">${k('heil', 'Mit dem Trank retten', h.trank && !!h.opfer)}<button class="neben" id="gift" ${h.trank ? '' : 'disabled'}>Mit dem Trank vergiften</button>${k('nichts', 'Nichts tun')}</div>`;
  },
  tag() {
    return `<h1>${st.runde}. Tag</h1>${neuigkeiten()}
      ${st.ich.lebt ? '<p>Redet miteinander: Wer von euch ist der Werwolf?</p>' : geist()}
      <p class="uhr" id="uhr" role="timer"></p>
      <div class="unten">${st.ich.lebt ? rolleKnopf() + `<button class="haupt" data-tun="bereit" ${st.ich.bereit ? 'disabled' : ''}>${st.ich.bereit ? 'Warten auf die anderen' : 'Bereit zur Abstimmung'} (${st.fertig}/${lebende()})</button>` : ''}</div>`;
  },
  wahl() {
    const kopf = '<h1>Abstimmung</h1>';
    if (!st.ich.lebt) return kopf + geist('Das Dorf stimmt ab.') + wartezeile();
    if (st.ich.bereit) return kopf + fertig('Deine Stimme ist abgegeben.');
    return kopf + `<p>Wer soll das Dorf verlassen? Es braucht mindestens zwei Stimmen.</p><p class="leise">Tippe oben auf ein Haus.</p>
      <div class="unten"><button class="neben" data-tun="stimme" data-z="0">Enthalten</button><button class="haupt" data-tun="stimme" data-z="${pick}" ${pick ? '' : 'disabled'}>${pick ? 'Gegen ' + nm(pick) + ' stimmen' : 'Haus auswählen'}</button></div>`;
  },
  jaeger() {
    const kopf = `<h1>Der letzte Schuss</h1>${neuigkeiten()}`;
    if (st.ich.rolle !== 'jaeger') return kopf + '<p>Der Jäger legt an und zielt …</p>';
    return kopf + `<p>Auf wen schießt du?</p><p class="leise">Tippe oben auf ein Haus.</p><div class="unten"><button class="haupt" data-tun="schuss" data-z="${pick}" ${pick ? '' : 'disabled'}>${pick ? 'Auf ' + nm(pick) + ' schießen' : 'Haus auswählen'}</button></div>`;
  },
  urteil() {
    return `<h1>Das Urteil</h1>${neuigkeiten()}${stimmen()}<div class="unten">${!st.ich.lebt ? geist()
      : `<button class="haupt" data-tun="bereit" ${st.ich.bereit ? 'disabled' : ''}>${st.ich.bereit ? 'Warten auf die anderen' : 'Weiter in die Nacht'} (${st.fertig}/${lebende()})</button>`}</div>`;
  },
  ende() {
    const wolf = st.spieler.find(s => s.rolle === 'wolf'), n = p => `<b>${esc(sp(p).name)}</b>`;
    const zeile = c => ({ wolf: () => `Der Werwolf schlich zu ${n(c.ziel)}.`, seherin: () => `Die Seherin sah ${n(c.ziel)}: ${c.wolf ? 'Werwolf!' : 'kein Werwolf.'}`,
      heil: () => `Die Hexe rettete ${n(c.ziel)}.`, gift: () => `Die Hexe vergiftete ${n(c.ziel)}.`, schuss: () => `Der Jäger traf ${n(c.ziel)}.`,
      verdacht: () => `${n(c.von)} hatte ${n(c.ziel)} im Verdacht${c.ziel === wolf.platz ? ' – richtig!' : '.'}`,
      stimmen: () => `Abstimmung: ${c.liste.map(s => `${esc(sp(s.von).name)} → ${s.fuer ? esc(sp(s.fuer).name) : 'enthalten'}`).join(', ')}.` })[c.t]?.() || '';
    const runden = [...new Set(st.chronik.map(c => c.r))];
    return `<h1>${st.sieger === 'wolf' ? 'Der Werwolf gewinnt' : 'Das Dorf gewinnt'}</h1>
      <p>${esc(wolf.name)} war der Werwolf.</p>${neuigkeiten()}${stimmen()}
      <button class="haupt" data-tun="start">Noch eine Runde</button>
      <h3>Siege bisher</h3><ul class="liste">${[...st.spieler].sort((a, b) => b.siege - a.siege).map(s => `<li><span>${esc(s.name)}</span><b>${s.siege}</b></li>`).join('')}</ul>
      <details><summary><b>Was wirklich geschah</b></summary>${runden.map(r => `<h3>Runde ${r}</h3>${st.chronik.filter(c => c.r === r).map(c => `<p>${zeile(c)}</p>`).join('')}`).join('')}</details>
      <button class="text" data-tun="lobby">Zurück zur Vorbereitung</button>`;
  }
};
const geist = (t = '') => `<p>${t} Du bist jetzt ein Geist: Du siehst alle Rollen, aber du verrätst nichts.</p>`;

function male() {
  const offen = $('#tafel details')?.open;
  document.body.dataset.licht = { tag: 'tag', wahl: 'abend', urteil: 'abend', jaeger: 'abend', ende: st.sieger === 'wolf' ? 'nacht' : 'tag' }[st.phase] || 'nacht';
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--oben').trim();
  $('#runde').textContent = 'Werwolf';
  maleDorf();
  const laeuft = !['lobby', 'ende'].includes(st.phase);
  $('#tafel').innerHTML = TAFEL[st.phase]() + (laeuft ? '<div><button class="text" id="ohne" hidden>Jemand ist weg? Ohne den fehlenden Zug weiter</button><button class="text" id="abbruch">Spiel abbrechen</button></div>' : '');
  if (offen) $('#tafel details').open = true;
  $('#tafel').querySelectorAll('[data-tun]').forEach(b => b.onclick = () => {
    const a = b.dataset.tun, w = b.dataset.w ?? null;
    a === 'redezeit' ? tun(a, +w) : tun(a, b.dataset.z != null ? +b.dataset.z : null, w);
  });
  const an = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
  an('gift', () => { gift = true; pick = 0; male(); });
  an('zurueck', () => { gift = false; pick = 0; male(); });
  an('teilen', () => navigator.share({ title: 'Werwolf', text: 'Komm ins Dorf!', url: location.href }).catch(() => {}));
  an('ohne', () => tun('ohne'));
  an('abbruch', () => { if (confirm('Spiel für alle abbrechen?')) tun('lobby'); });
  const k = $('[data-karte]'); if (k) halten(k);
  tick();
}
function tick() {
  if (!st) return;
  const u = $('#uhr');
  if (u) { const s = Math.max(0, Math.ceil((frist - Date.now()) / 1000)); u.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  const o = $('#ohne'); if (o) o.hidden = st.phase === 'tag' || Date.now() - seit < 62000;
}
setInterval(tick, 500);

/* ---------- Rollenkarte: nur solange gehalten ---------- */
function karteAuf() {
  const i = st.ich, r = ROLLEN[i.rolle];
  $('#karte').innerHTML = `${symbol(i.rolle)}<h2>${r.name}</h2><p>${r.text}</p>`
    + (i.info.length ? `<p>${i.info.map(f => `${esc(sp(f.platz).name)}: <b>${f.wolf ? 'Werwolf!' : 'kein Werwolf'}</b>`).join('<br>')}</p>` : '')
    + (i.hexe ? `<p>Dein Trank: <b>${i.hexe.trank ? 'noch da' : 'aufgebraucht'}</b></p>` : '');
  $('#karte').hidden = false;
}
function karteZu() {
  if ($('#karte').hidden) return;
  $('#karte').hidden = true; $('#karte').innerHTML = '';
  if (st?.phase === 'rolle' && !gesehenRolle) { gesehenRolle = true; const b = $('[data-tun=bereit]'); if (b) b.disabled = false; }
}
function halten(b) {
  b.onpointerdown = e => { e.preventDefault(); karteAuf(); };
  b.oncontextmenu = e => e.preventDefault();
  b.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); karteAuf(); } };
  b.onkeyup = karteZu; b.onblur = karteZu;
}
['pointerup', 'pointercancel', 'blur'].forEach(e => addEventListener(e, karteZu));

/* ---------- Vorlesen, wach bleiben ---------- */
let laut = false;
function sage(t) { if (!('speechSynthesis' in window)) return; const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = .95; speechSynthesis.cancel(); speechSynthesis.speak(u); }
function sprich() {
  if (!laut || !st) return;
  const e = document.createElement('div');
  e.innerHTML = st.meldung.filter(m => m.t === 'tod').map(m => `${esc(sp(m.platz).name)} ist ausgeschieden. Rolle: ${ROLLEN[m.rolle].name}.`).join(' ');
  const tote = e.textContent;
  const t = { rolle: 'Schaut euch eure Rollen an. Heimlich!', nacht: 'Es wird Nacht im Dorf. Schaut nur auf euer eigenes Handy.', hexe: 'Mitternacht. Alle träumen.',
    tag: `Die Sonne geht auf. ${tote || 'Alle sind wohlauf.'} Redet miteinander: Wer ist der Werwolf?`, wahl: 'Es ist Zeit für die Abstimmung.',
    jaeger: `${tote} Der Jäger hat noch einen Schuss.`, urteil: tote || 'Das Dorf ist sich nicht einig. Niemand muss gehen.',
    ende: `${tote} ${st.sieger === 'wolf' ? 'Der Werwolf gewinnt!' : 'Das Dorf gewinnt!'}` }[st.phase];
  if (t) sage(t);
}
if (!('speechSynthesis' in window)) $('#stimme').hidden = true;
$('#stimme').onclick = () => {
  laut = !laut; $('#stimme').setAttribute('aria-pressed', laut); $('#stimme').textContent = 'Vorlesen: ' + (laut ? 'an' : 'aus');
  laut ? sage('Dieses Handy liest jetzt vor.') : speechSynthesis.cancel();
};
$('#regeln').onclick = () => $('#regelblatt').showModal();
let sperre = null;
async function wachBleiben() { try { sperre = await navigator.wakeLock?.request('screen'); } catch { /* nicht unterstützt */ } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && token) { wachBleiben(); abgleich(); } });
document.addEventListener('pointerdown', () => { if (token && (!sperre || sperre.released)) wachBleiben(); });

/* ---------- Los ---------- */
raum = (new URLSearchParams(location.search).get('r') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
if (raum) token = merk.get(raum) || '';
if (token) { $('#tafel').innerHTML = '<p>Einen Moment …</p>'; maleDorf(); } else maleStart();
abgleich();
