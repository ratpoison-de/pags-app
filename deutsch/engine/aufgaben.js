/* Deutsch-Adventures – Aufgaben. frage(id) zeigt AUFGABEN[id], speichert das Ergebnis und liefert die Punkte.
   Arten: mc, mehr, folge, paare, sort, luecke, bau, vers, reim, takt, woerter, fehler, text, meinung, skala; dazu duell() in der Szene. */
'use strict';
const OHNE_PUNKTE = { meinung: 1, skala: 1 };
function aufgabeMax(A) {
  if (A.pts != null) return A.pts;
  switch (A.art) {
    case 'mc': case 'vers': return 2;
    case 'mehr': return A.o.filter(o => o[1]).length;
    case 'folge': return A.folge.length;
    case 'paare': return A.paare.length;
    case 'sort': return A.karten.length;
    case 'luecke': return A.luecken.length;
    case 'bau': return A.teile.length;
    case 'reim': case 'takt': case 'text': return 3;
    case 'woerter': return (A.satz.match(/\*/g) || []).length / 2;
    case 'fehler': return A.saetze.filter(s => s[1]).length;
    case 'duell': return A.runden.length * 2;
  } return 0;
}
/* Gedicht oder Text mit Versnummern */
function textHtml(id, o = {}) {
  const T = TEXTE[id]; if (!T) return ''; if (T.html) return `<div class="gedicht"><h3>${T.titel}</h3>${T.html}</div>`; let n = 0;
  return `<div class="gedicht"><h3>${esc(T.autor)}: ${esc(T.titel)} <small>(${esc(T.jahr)})</small></h3>${T.strophen.map(s => `<div class="strophe">${s.map(v => { n++; return `<div class="v${(o.mark || []).includes(n) ? ' mark' : ''}${o.klick ? ' kl' : ''}" data-n="${n}"${o.klick ? ' role="button" tabindex="0"' : ''}><i>${n}</i><span>${v}</span>${o.reim ? `<button class="rb" data-n="${n}" aria-label="Reimbuchstabe Vers ${n}">?</button>` : ''}</div>`; }).join('')}</div>`).join('')}${T.quelle ? `<p class="quelle">${T.quelle}</p>` : ''}</div>`;
}
function frage(id, opt = {}) {
  const A = AUFGABEN[id]; if (!A) { console.error('Aufgabe fehlt: ' + id); return Promise.resolve(0); }
  if ((OHNE_PUNKTE[A.art] ? E.G.meinung[id] != null : fertig(id)) && !opt.wdh) return Promise.resolve(OHNE_PUNKTE[A.art] ? 0 : E.G.ant[id].p);
  return takt(new Promise((res, rej) => aufgabeZeigen(id, A, res, rej)));
}
function aufgabeZeigen(id, A, res, rej) {
  const o = $('aufgabe'), max = aufgabeMax(A), mitText = !!A.text; E.sprecher = null; E.aufgabe = id;
  const qh = wert(A.q, E.G);
  o.innerHTML = `<div class="blatt aufg${mitText ? ' zwei' : ''}"><div class="kopfz"><span>${A.kopf || 'Aufgabe'}</span>${mitText ? '<button class="tz" id="aText">Text zeigen</button>' : ''}<button class="zu" id="aZu" aria-label="Aufgabe später machen">Später ✕</button></div><div class="aufgteile">${mitText ? `<div class="textsp">${textHtml(A.text, { mark: A.mark, klick: A.art === 'vers', reim: A.art === 'reim' })}</div>` : ''}<div class="fragesp"><div class="fq">${qh}</div><div class="fb"></div><div class="ff" aria-live="polite"></div></div></div></div>`;
  o.classList.add('an'); o.scrollTop = 0; const fb = o.querySelector('.fb'), ff = o.querySelector('.ff'); let zu = false;
  if (A.art === 'vers' || A.art === 'reim') o.querySelector('.blatt').classList.add('textauf');
  if ($('aText')) $('aText').onclick = () => { const b = o.querySelector('.blatt'); b.classList.toggle('textauf'); $('aText').textContent = b.classList.contains('textauf') ? 'Text ausblenden' : 'Text zeigen'; };
  const schliessen = () => { zu = true; E.aufgabe = null; o.classList.remove('an'); o.innerHTML = ''; };
  $('aZu').onclick = () => { ton('klick'); const fertigSchon = zuEnde; schliessen(); if (fertigSchon) return res(E.G.ant[id] ? E.G.ant[id].p : 0); blitz('Aufgabe verschoben. Du kannst jederzeit zurückkommen.'); rej(new Abbruch()); };
  let zuEnde = false;
  /* Ergebnis sofort sichern, dann die Erklärung zeigen */
  const ende = (p, extra = '') => {
    if (zuEnde || zu) return; zuEnde = true; $('aZu').textContent = '✕'; $('aZu').setAttribute('aria-label', 'Schließen'); const ohne = OHNE_PUNKTE[A.art];
    if (!ohne && !fertig(id)) E.G.ant[id] = { p, m: max }; if (A.notiz) notiz(A.notiz); geaendert(); anzeige(); autospeichern();
    const kopf = ohne ? (A.dank || 'Danke! Deine Antwort ist gespeichert.') : A.art === 'text' ? (A.dank || 'Dein Text ist gespeichert.') : p === max ? 'Alles richtig!' : p > 0 ? `${p} von ${max} Punkten` : 'Das war noch nicht richtig.';
    if (A.zeige) o.querySelectorAll('.textsp .v').forEach(v => { if (A.zeige.includes(+v.dataset.n)) v.classList.add('mark'); });
    ff.innerHTML = `<div class="erg${!ohne && p < max ? ' teils' : ''}">${kopf}${!ohne && max ? `<small>+${p} ${esc(SPIEL.punkteName)}</small>` : ''}</div>${extra}${A.warum ? `<div class="warum">${wert(A.warum, E.G)}</div>` : ''}<button class="btn gross" id="aWeiter">Weiter</button>`;
    ton(ohne || p === max ? 'ok' : p > 0 ? 'ding' : 'falsch'); $('aWeiter').onclick = () => { ton('klick'); schliessen(); res(p); }; fokus($('aWeiter')); requestAnimationFrame(() => { try { $('aWeiter') && $('aWeiter').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } });
  };
  const tipp = t => { ff.innerHTML = `<div class="tipp">${t}</div>`; };
  const knopf = (t, cls = 'wahlk') => { const b = document.createElement('button'); b.className = cls; b.innerHTML = t; return b; };
  const gut = n => n === 1 ? max : n === 2 ? Math.floor(max / 2) : 0;
  ART[A.art]({ id, A, o, fb, ff, max, ende, tipp, knopf, gut });
}

const ART = {
  /* eine richtige Antwort: o = [Text oder [Text, Rückmeldung]], a = Index */
  mc({ A, fb, ende, tipp, knopf, gut }) {
    let n = 0; const T = A.o.map(x => Array.isArray(x) ? x : [x]); (A.fest ? T.map((_, i) => i) : mische(T.map((_, i) => i))).forEach(i => {
      const b = knopf(T[i][0]); b.dataset.i = i; b.onclick = () => { if (b.disabled) return; n++; if (i === A.a) { b.classList.add('ok'); [...fb.children].forEach(c => c.disabled = true); ende(gut(n)); } else { b.disabled = true; b.classList.add('nein'); ton('falsch'); tipp('Das passt nicht. ' + (T[i][1] || A.hilfe || 'Versuch es noch einmal.')); } }; fb.appendChild(b);
    });
  },
  /* mehrere richtige: o = [[Text, richtig]] */
  mehr({ A, fb, ff, ende, knopf }) {
    const S = new Set(); mische(A.o.map((_, i) => i)).forEach(i => { const b = knopf(`<i class="kast"></i><span>${A.o[i][0]}</span>`, 'wahlk mitk'); b.dataset.i = i; b.setAttribute('aria-pressed', 'false'); b.onclick = () => { S.has(i) ? S.delete(i) : S.add(i); b.classList.toggle('an', S.has(i)); b.setAttribute('aria-pressed', S.has(i)); ton('klick'); $('aPruef').disabled = !S.size; }; fb.appendChild(b); });
    ff.innerHTML = '<p class="klein">Es können mehrere Antworten richtig sein.</p>'; const p = knopf('Prüfen', 'btn'); p.id = 'aPruef'; p.disabled = true; ff.appendChild(p);
    p.onclick = () => { let n = 0; [...fb.children].forEach(b => { const i = +b.dataset.i, r = A.o[i][1]; b.disabled = true; if (r && S.has(i)) { n++; b.classList.add('ok'); } else if (r) b.classList.add('fehlt'); else if (S.has(i)) { n--; b.classList.add('nein'); } }); ende(Math.max(0, n)); };
  },
  /* Reihenfolge: folge = [Texte in richtiger Reihenfolge] */
  folge({ A, fb, ende, tipp, knopf }) {
    let pos = 0, err = 0; const L = document.createElement('ol'); L.className = 'reihe'; const P = document.createElement('div'); P.className = 'vorrat'; fb.append(L, P); mische(A.folge.map((_, i) => i)).forEach(i => { const b = knopf(A.folge[i]); b.dataset.i = i; b.onclick = () => { if (A.folge[i] === A.folge[pos]) { pos++; b.remove(); const li = document.createElement('li'); li.innerHTML = A.folge[pos - 1] + (A.dazu ? ` <em>${A.dazu[pos - 1]}</em>` : ''); L.appendChild(li); ton('klick'); if (pos === A.folge.length) ende(Math.max(0, A.folge.length - err)); } else { err++; b.classList.remove('wackel'); void b.offsetWidth; b.classList.add('wackel'); ton('falsch'); tipp(`Das kommt noch nicht an Stelle ${pos + 1}. ${A.hilfe || ''}`); } }; P.appendChild(b); });
    tipp('Tippe die Karten in der richtigen Reihenfolge an.');
  },
  /* Zuordnen: paare = [[links, rechts]] */
  paare({ A, fb, ff, ende, tipp, knopf }) {
    let li = null, re = null, err = 0, n = 0; const g = document.createElement('div'); g.className = 'paare'; const L = document.createElement('div'), R = document.createElement('div'); g.append(L, R); fb.appendChild(g);
    const pruef = () => { if (li == null || re == null) return; const a = L.querySelector(`[data-i="${li}"]`), b = R.querySelector(`[data-i="${re}"]`); if (A.paare[li][1] === A.paare[re][1]) { [a, b].forEach(x => { x.classList.remove('an'); x.classList.add('ok'); x.disabled = true; }); n++; const m = document.createElement('i'); m.className = 'nr'; m.textContent = n; b.prepend(m.cloneNode(true)); a.prepend(m); ton('klick'); ff.innerHTML = ''; if (n === A.paare.length) ende(Math.max(0, A.paare.length - err)); } else { err++; [a, b].forEach(x => { x.classList.remove('an', 'wackel'); void x.offsetWidth; x.classList.add('wackel'); }); ton('falsch'); tipp('Das gehört nicht zusammen. ' + (A.hilfe || 'Lies beide Seiten noch einmal.')); } li = re = null; };
    A.paare.forEach((p, i) => { const b = knopf(p[0], 'wahlk links'); b.dataset.i = i; b.onclick = () => { li = i; [...L.children].forEach(c => c.classList.toggle('an', c === b)); pruef(); }; L.appendChild(b); });
    mische(A.paare.map((_, i) => i)).forEach(i => { const b = knopf(A.paare[i][1], 'wahlk'); b.dataset.i = i; b.onclick = () => { re = i; [...R.children].forEach(c => c.classList.toggle('an', c === b)); pruef(); }; R.appendChild(b); }); tipp('Tippe links und dann rechts an, was zusammengehört.');
  },
  /* Karten einsortieren: faecher = [Namen], karten = [[Text, Fach, Rückmeldung]] */
  sort({ A, fb, ff, ende, knopf }) {
    let k = 0, p = 0; const R = A.fest ? A.karten.map((_, i) => i) : mische(A.karten.map((_, i) => i)), prot = [];
    const zeig = () => { const c = A.karten[R[k]]; fb.innerHTML = `<div class="punktreihe">${R.map((_, i) => `<i class="${i < k ? (prot[i] ? 'gut' : 'schl') : i === k ? 'jetzt' : ''}"></i>`).join('')}</div><div class="skarte">${c[0]}</div><div class="faecher"></div>`; const f = fb.querySelector('.faecher'); A.faecher.forEach((n, i) => { const b = knopf(n, 'wahlk fach'); b.dataset.i = i; b.onclick = () => { const r = i === c[1]; prot.push(r); if (r) p++; [...f.children].forEach((x, j) => { x.disabled = true; if (j === c[1]) x.classList.add('ok'); }); if (!r) b.classList.add('nein'); ton(r ? 'klick' : 'falsch'); k++; const letzte = k >= R.length; if (r && !c[2] && !letzte) { setTimeout(() => { if (fb.isConnected) { ff.innerHTML = ''; zeig(); } }, E.turbo ? 0 : 420); return; } ff.innerHTML = `<div class="tipp${r ? ' gutt' : ''}">${r ? 'Richtig. ' : `Hier passt „${A.faecher[c[1]]}“. `}${c[2] || ''}</div>`; const w = knopf(letzte ? 'Auswertung' : 'Nächste Karte', 'btn'); w.id = 'aNaechste'; w.onclick = () => { if (letzte) { fb.querySelector('.faecher').remove(); fb.querySelector('.skarte').remove(); fb.querySelector('.punktreihe').innerHTML = prot.map(x => `<i class="${x ? 'gut' : 'schl'}"></i>`).join(''); ende(p, `<details class="notiz"><summary>Alle Karten mit Lösung</summary><div>${A.karten.map(q => `<p>${q[0]} → <b>${A.faecher[q[1]]}</b></p>`).join('')}</div></details>`); } else { ff.innerHTML = ''; zeig(); } }; ff.appendChild(w); fokus(w); }; f.appendChild(b); }); }; zeig();
  },
  /* Lückentext: t = "… {0} …", luecken = [{a, o:[…]}] */
  luecke({ A, fb, ff, ende, tipp, knopf }) {
    let i = 0, p = 0, falsch = false; const T = document.createElement('div'); T.className = 'lueckent'; const V = document.createElement('div'); V.className = 'vorrat'; fb.append(T, V);
    const zeig = () => { T.innerHTML = A.t.replace(/\{(\d+)\}/g, (m, n) => +n < i ? `<b class="lk voll">${A.luecken[n].a}</b>` : +n === i ? '<b class="lk jetzt">&nbsp;?&nbsp;</b>' : '<b class="lk">&nbsp;…&nbsp;</b>'); V.innerHTML = ''; if (i >= A.luecken.length) return ende(p); mische(A.luecken[i].o).forEach(t => { const b = knopf(t); b.onclick = () => { if (t === A.luecken[i].a) { if (!falsch) p++; falsch = false; i++; ton('klick'); ff.innerHTML = ''; zeig(); } else { falsch = true; b.disabled = true; b.classList.add('nein'); ton('falsch'); tipp('Passt hier nicht. ' + (A.luecken[i].h || '')); } }; V.appendChild(b); }); const j = T.querySelector('.jetzt'); if (j) try { j.scrollIntoView({ block: 'nearest' }); } catch (e) { } }; zeig();
  },
  /* Argument bauen: teile = [{n, o:[Text…], a}] */
  bau({ A, fb, ff, ende, tipp, knopf }) {
    let i = 0, p = 0, falsch = false; const S = document.createElement('div'); S.className = 'bauplatz'; const V = document.createElement('div'); V.className = 'vorrat voll'; fb.append(S, V);
    const zeig = () => { S.innerHTML = A.teile.map((t, k) => `<div class="teil t${k}${k === i ? ' jetzt' : ''}"><b>${t.n}</b><span>${k < i ? t.o[t.a] : k === i ? 'Welcher Baustein passt?' : ''}</span></div>`).join(''); V.innerHTML = ''; if (i >= A.teile.length) return ende(p); const t = A.teile[i]; mische(t.o.map((_, k) => k)).forEach(k => { const x = t.o[k], b = knopf(x); b.onclick = () => { if (k === t.a) { if (!falsch) p++; falsch = false; i++; ton('klick'); ff.innerHTML = ''; zeig(); } else { falsch = true; b.disabled = true; b.classList.add('nein'); ton('falsch'); tipp((t.f && t.f[k]) || 'Dieser Baustein passt hier nicht.'); } }; V.appendChild(b); }); }; zeig();
  },
  /* Vers antippen: ok = [Versnummern], n = wie viele gefunden werden müssen */
  vers({ A, o, ende, tipp, gut }) {
    const ziel = A.n || 1; let n = 0, da = 0; tipp(`Tippe im Gedicht auf ${ziel > 1 ? ziel + ' passende Verse' : 'einen passenden Vers'}.`);
    o.querySelectorAll('.v.kl').forEach(v => { v.onclick = () => { if (v.classList.contains('ok') || v.classList.contains('nein') || o.querySelector('#aWeiter')) return; if (A.ok.includes(+v.dataset.n)) { v.classList.add('ok'); da++; ton('klick'); if (da >= ziel) { o.querySelectorAll('.v.kl').forEach(x => x.classList.remove('kl')); ende(gut(n + 1)); } else tipp(`Richtig! Noch ${ziel - da}.`); } else { n++; v.classList.add('nein'); ton('falsch'); tipp(`Vers ${v.dataset.n} passt nicht. ${A.hilfe || ''}`); } }; v.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); v.onclick(); } }; });
  },
  /* Reimschema: soll = 'abab cddc …' über alle Verse, von/bis begrenzt auf Verse */
  reim({ A, o, fb, ff, ende, tipp, knopf }) {
    const B = 'abcdefgh', soll = A.soll.replace(/\s/g, ''), v0 = A.von || 1; let n = 0; const wahlen = {}; o.querySelectorAll('.rb').forEach(b => { const i = +b.dataset.n - v0; if (i < 0 || i >= soll.length) { b.remove(); return; } b.onclick = () => { if (b.disabled) return; const w = wahlen[i]; wahlen[i] = w == null ? 0 : (w + 1) % Math.max(...[...soll].map(c => B.indexOf(c) + 2)); b.textContent = B[wahlen[i]]; b.dataset.c = wahlen[i]; b.classList.remove('nein'); ton('klick'); $('aPruef').disabled = Object.keys(wahlen).length < soll.length; }; });
    fb.innerHTML = `<p class="klein">Tippe am Versende auf das Fragezeichen: Der Buchstabe wechselt mit jedem Tippen (a, b, c …). Gleiche Buchstaben bedeuten gleicher Reim.</p>`; const p = knopf('Prüfen', 'btn'); p.id = 'aPruef'; p.disabled = true; ff.appendChild(p);
    p.onclick = () => { n++; const falsch = []; for (let i = 0; i < soll.length; i++) { const e = [...soll].findIndex(c => c === soll[i]), eig = [...soll].findIndex((c, k) => wahlen[k] === wahlen[i]); if (e !== eig) falsch.push(i); } if (!falsch.length) { o.querySelectorAll('.rb').forEach(b => { b.disabled = true; b.classList.add('ok'); }); ende(Math.max(1, 4 - n)); return; } if (n >= 4) { o.querySelectorAll('.rb').forEach(b => { const i = +b.dataset.n - v0; b.textContent = soll[i]; b.dataset.c = B.indexOf(soll[i]); b.disabled = true; b.classList.add('ok'); }); ende(0, '<p class="klein">Die richtige Lösung steht jetzt am Rand des Gedichts.</p>'); return; } o.querySelectorAll('.rb').forEach(b => b.classList.toggle('nein', falsch.includes(+b.dataset.n - v0))); ton('falsch'); ff.innerHTML = `<div class="tipp">Bei ${falsch.length === 1 ? 'einem Vers' : falsch.length + ' Versen'} stimmt der Buchstabe noch nicht. Lies die Versenden laut. ${A.hilfe || ''}</div>`; ff.appendChild(p); };
  },
  /* Metrum: silben = ['Es','war',…], betont = [Index…] */
  takt({ A, fb, ff, ende, tipp, knopf }) {
    let n = 0; const S = new Set(), Z = document.createElement('div'); Z.className = 'silben'; A.silben.forEach((s, i) => { const b = knopf(`<i></i>${s}`, 'silbe'); b.dataset.i = i; b.onclick = () => { S.has(i) ? S.delete(i) : S.add(i); b.classList.toggle('an', S.has(i)); b.setAttribute('aria-pressed', S.has(i)); klang(S.has(i) ? 330 : 220, .12, 'triangle', .12); }; Z.appendChild(b); }); fb.appendChild(Z);
    const p = knopf('Prüfen', 'btn'), h = knopf('Rhythmus anhören', 'btn leise'); p.id = 'aPruef'; h.onclick = () => A.silben.forEach((_, i) => klang(A.betont.includes(i) ? 200 : 130, .16, 'triangle', A.betont.includes(i) ? .3 : .1, i * .3)); ff.innerHTML = '<p class="klein">Sprich den Vers laut und klatsche mit. Tippe alle <b>betonten</b> Silben an.</p>'; ff.append(p, h);
    p.onclick = () => { n++; const ok = A.betont.length === S.size && A.betont.every(i => S.has(i)); if (ok || n >= 4) { [...Z.children].forEach((b, i) => { b.disabled = true; b.classList.toggle('an', A.betont.includes(i)); b.classList.add('ok'); }); ende(ok ? Math.max(1, 4 - n) : 0); } else { ton('falsch'); ff.innerHTML = `<div class="tipp">Noch nicht ganz. Hör dir den Rhythmus an: Betonte und unbetonte Silben wechseln sich ab.</div>`; ff.append(p, h); } };
  },
  /* Wörter antippen: satz = 'Sollte der *Leuchtturm* …' */
  woerter({ A, fb, ff, ende, knopf }) {
    const T = A.satz.split(/\s+/).map(w => ({ w: w.replace(/\*/g, ''), r: /\*/.test(w) })), S = new Set(), Z = document.createElement('div'); Z.className = 'wortreihe'; T.forEach((t, i) => { const b = knopf(t.w, 'wort'); b.dataset.i = i; b.onclick = () => { S.has(i) ? S.delete(i) : S.add(i); b.classList.toggle('an', S.has(i)); b.setAttribute('aria-pressed', S.has(i)); ton('klick'); $('aPruef').disabled = !S.size; }; Z.appendChild(b); }); fb.appendChild(Z);
    const p = knopf('Prüfen', 'btn'); p.id = 'aPruef'; p.disabled = true; ff.appendChild(p); p.onclick = () => { let n = 0; T.forEach((t, i) => { const b = Z.children[i]; b.disabled = true; if (t.r && S.has(i)) { n++; b.classList.add('ok'); } else if (t.r) b.classList.add('fehlt'); else if (S.has(i)) { n--; b.classList.add('nein'); } }); ende(Math.max(0, n)); };
  },
  /* Fehler im Text finden: saetze = [[Satz, null | Erklärung]] */
  fehler({ A, fb, ff, ende, tipp, knopf }) {
    const ges = A.saetze.filter(s => s[1]).length; let da = 0, err = 0; const Z = document.createElement('div'); Z.className = 'fehlertext'; A.saetze.forEach((s, i) => { const b = knopf(s[0], 'satzk'); b.dataset.i = i; b.onclick = () => { if (b.disabled) return; if (s[1]) { b.disabled = true; b.classList.add('ok'); da++; ton('klick'); ff.innerHTML = `<div class="tipp gutt"><b>Gefunden (${da}/${ges}):</b> ${s[1]}</div>`; if (da === ges) { [...Z.children].forEach(c => c.disabled = true); ende(Math.max(0, ges - err), `<details class="notiz" open><summary>Alle Fehler</summary><div>${A.saetze.filter(q => q[1]).map(q => `<p>„${q[0]}“<br>→ ${q[1]}</p>`).join('')}</div></details>`); } } else { err++; b.disabled = true; b.classList.add('okay'); ton('falsch'); tipp('Dieser Satz ist in Ordnung.'); } }; Z.appendChild(b); }); fb.appendChild(Z); tipp(`Es sind ${ges} Fehler versteckt. Tippe die Sätze an, die so nicht stehen bleiben dürfen.`);
  },
  /* Freier Text: min = Mindestwörter, hilfen = [Formulierungen], punkteliste = [[Text, RegExp]] */
  text({ id, A, fb, ff, ende, max, knopf }) {
    const alt = E.G.texte[id] || '', hilfen = wert(A.hilfen, E.G), kriterien = wert(A.punkteliste, E.G); fb.innerHTML = `${hilfen ? `<div class="hilfen">${hilfen.map(h => `<button type="button">${h}</button>`).join('')}</div>` : ''}<textarea id="aFrei" rows="7" maxlength="2500" spellcheck="true" lang="de" placeholder="${esc(wert(A.platz, E.G) || 'Schreibe hier …')}"></textarea><div class="zaehler"><span id="aWoerter">0</span> Wörter (mindestens ${A.min})</div>${kriterien ? `<ul class="kriterien">${kriterien.map(k => `<li><i></i>${k[0]}</li>`).join('')}</ul>` : ''}`;
    const T = $('aFrei'), b = knopf(A.knopf || 'Fertig', 'btn gross'); b.id = 'aFertig'; ff.innerHTML = '<p class="klein">Dein Text wird gespeichert und kann von deiner Lehrkraft gelesen werden. Du kannst ihn später in der Mappe ansehen.</p>'; ff.appendChild(b); T.value = alt;
    const zahl = () => (T.value.trim().match(/\S+/g) || []).length, pr = () => { const n = zahl(); $('aWoerter').textContent = n; b.disabled = n < A.min; E.G.texte[id] = T.value; geaendert(); if (kriterien) fb.querySelectorAll('.kriterien li').forEach((li, i) => li.classList.toggle('ok', !!T.value.trim() && (kriterien[i][1] ? kriterien[i][1].test(T.value) : false))); }; T.oninput = pr; pr();
    fb.querySelectorAll('.hilfen button').forEach(h => h.onclick = () => { const s = T.selectionStart, t = h.textContent.replace(/\s*…$/, ' '); T.value = T.value.slice(0, s) + (s && !/\s$/.test(T.value.slice(0, s)) ? ' ' : '') + t + T.value.slice(T.selectionEnd); T.focus(); T.selectionStart = T.selectionEnd = T.value.length; pr(); });
    b.onclick = () => { E.G.texte[id] = T.value.trim(); T.readOnly = true; b.remove(); ende(max); };
  },
  meinung({ id, A, fb, ende, knopf }) { A.o.forEach((t, i) => { const b = knopf(t); b.onclick = () => { [...fb.children].forEach(c => c.disabled = true); b.classList.add('ok'); E.G.meinung[id] = t; ende(0); }; fb.appendChild(b); }); },
  skala({ id, A, fb, ff, ende, knopf }) {
    const W3 = [['Kann ich', 2], ['Geht so', 1], ['Muss ich üben', 0]], R = {}; fb.innerHTML = A.punkteliste.map((t, i) => `<div class="skz" data-k="${i}"><span>${t}</span><div>${W3.map(w => `<button data-w="${w[1]}" class="sk${w[1]}">${w[0]}</button>`).join('')}</div></div>`).join(''); const b = knopf('Fertig', 'btn gross'); b.id = 'aFertig'; b.disabled = true; ff.appendChild(b);
    fb.querySelectorAll('.skz button').forEach(k => k.onclick = () => { const z = k.closest('.skz'); z.querySelectorAll('button').forEach(x => x.classList.toggle('an', x === k)); R[z.dataset.k] = +k.dataset.w; ton('klick'); b.disabled = Object.keys(R).length < A.punkteliste.length; }); b.onclick = () => { E.G.meinung[id] = A.punkteliste.map((t, i) => [t, R[i]]); fb.querySelectorAll('button').forEach(k => k.disabled = true); b.remove(); ende(0); };
  }
};

/* Wortgefecht in der Szene: runden = [{ s: Angriff, o: [[Antwort, richtig, Reaktion]], m: Merksatz }] */
async function duell(id, gegner, coach) {
  const A = AUFGABEN[id]; if (fertig(id)) return E.G.ant[id].p; let p = 0; const max = aufgabeMax(A);
  for (let r = 0; r < A.runden.length; r++) {
    const R = A.runden[r], wer = R.von || gegner; E.duell = { r, n: A.runden.length, p }; if (R.vor) await sag(R.vor[0], R.vor[1]); await sag(wer, R.s); let L = mische(R.o), n = 0;
    for (;;) { const o = await wahl(L.map(q => ({ t: q[0], v: q })), A.frage ? A.frage(r + 1, A.runden.length) : `Runde ${r + 1} von ${A.runden.length} – womit konterst du?`); n++; await ich(o[0]); if (o[1]) { p += n === 1 ? 2 : n === 2 ? 1 : 0; E.duell.p = p; ton(A.frage ? 'ding' : 'treffer'); if (SPIEL.treffer) SPIEL.treffer(true); await sag(R.wer || wer, o[2]); break; } ton(A.frage ? 'klick' : 'daneben'); if (SPIEL.treffer) SPIEL.treffer(false); await sag(wer, o[2]); L = L.filter(q => q !== o); }
    if (R.m && coach) await sag(coach, R.m);
  }
  E.duell = null; if (!fertig(id)) E.G.ant[id] = { p, m: max }; if (A.notiz) notiz(A.notiz); geaendert(); anzeige(); return p;
}
