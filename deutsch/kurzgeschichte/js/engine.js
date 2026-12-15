/* Kurz & Knapp – Spiel-Engine (übernommen aus dem Kloster-Adventure): Verben, Laufen, Dialoge, Rätsel, Inventar, Speichern */
'use strict';
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const VERBS = [['gehe', 'Gehe zu'], ['schau', 'Schau an'], ['nimm', 'Nimm'], ['benutze', 'Benutze'], ['rede', 'Rede mit'], ['gib', 'Gib']];
const VERB_NAME = Object.fromEntries(VERBS);

const E = {
  G: null, room: null, busy: false, verb: 'gehe', obj1: null, hover: null,
  bg: null, bgKey: '', frame: 0, walking: null, npcTalk: null, invPage: 0, fx: null, muted: false
};

function newState(look) {
  return {
    v: 1, room: 'foyer', x: 160, y: 138, dir: 1, flags: {}, inv: [], answered: {}, notes: [], seiten: [],
    clock: '14:00', chapter: 1, playtime: 0, visited: {}, look: look || { style: 'kurz', hair: PAL.wd2, skin: PAL.sk }, reflexion: {}, done: false, started: Date.now()
  };
}

/* ---------- Ton ---------- */
let AC = null;
function tone(freq, dur, type = 'sine', vol = .15, delay = 0) {
  if (E.muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), gn = AC.createGain(); o.type = type; o.frequency.value = freq;
    const t0 = AC.currentTime + delay; gn.gain.setValueAtTime(vol, t0); gn.gain.exponentialRampToValueAtTime(.0005, t0 + dur);
    o.connect(gn); gn.connect(AC.destination); o.start(t0); o.stop(t0 + dur + .05);
  } catch (e) { }
}
const SFX = {
  bell: (n = 3) => { for (let i = 0; i < n; i++) { tone(392, 2.4, 'sine', .22, i * 1.1); tone(784, 1.6, 'sine', .07, i * 1.1); tone(1175, 1, 'sine', .04, i * 1.1); } },
  blip: () => tone(660, .08, 'square', .04),
  ok: () => { tone(523, .15, 'triangle', .12); tone(659, .15, 'triangle', .12, .12); tone(784, .3, 'triangle', .12, .24); },
  bad: () => { tone(220, .25, 'sawtooth', .06); tone(196, .3, 'sawtooth', .06, .15); },
  page: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, .35, 'triangle', .12, i * .13)); },
  chant: () => { [196, 220, 196, 175, 196].forEach((f, i) => { tone(f, 1.1, 'sine', .08, i * .9); tone(f * 1.5, 1.1, 'sine', .03, i * .9); }); }
};

/* ---------- Zeichnen ---------- */
const cv = () => $('scene');
function timeOfDay() { const R = ROOMS[E.G.room]; return (R && R.t) ? R.t(E.G) : STORY.daylight(E.G); }
function buildBg() {
  const R = ROOMS[E.G.room]; const t = timeOfDay();
  const key = E.G.room + '|' + t + '|' + JSON.stringify(E.G.flags);
  if (key === E.bgKey && E.bg) return;
  E.bgKey = key;
  E.bg = E.bg || document.createElement('canvas'); E.bg.width = W; E.bg.height = H;
  const g = E.bg.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  ART[R.art || E.G.room](painter(g), g, t, E.G.flags);
}
function visible(o) { return !o.when || o.when(E.G); }
function npcList() { const R = ROOMS[E.G.room]; return (R.npcs || []).filter(visible); }
function spotList() { const R = ROOMS[E.G.room]; return (R.spots || []).filter(visible); }

function render() {
  const g = cv().getContext('2d'); g.imageSmoothingEnabled = false;
  buildBg(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.drawImage(E.bg, 0, 0);
  const R = ROOMS[E.G.room];
  if (R.under) R.under(g, E.G, E.frame);
  const actors = npcList().map(n => ({ y: n.y, draw: () => {
    if (n.draw) return n.draw(g, E.G, E.frame, E.npcTalk === n.id);
    if (n.bust) return drawBust(g, n.x, n.y, n.o);
    drawPerson(g, n.x, n.y, n.o, 0, n.dir == null ? 0 : n.dir, E.npcTalk === n.id && (E.frame >> 3) % 2 === 0);
  } }));
  if (!R.noPlayer) actors.push({ y: E.G.y, draw: () => drawPerson(g, E.G.x, E.G.y, playerLook(), E.walking ? (E.frame >> 3) : 0, E.walking ? E.G.dir : (E.G.dir || 0), E.npcTalk === 'ich' && (E.frame >> 3) % 2 === 0) });
  actors.sort((a, b) => a.y - b.y).forEach(a => a.draw());
  if (R.front) R.front(g, E.G, E.frame);
  if (E.fx) E.fx(g, E.frame);
  E.frame++;
}
function playerLook() {
  const L = E.G.look || {};
  if (STORY.playerLook) return STORY.playerLook(E.G, L);
  if (E.G.flags.kutteAn) return { kind: 'robe', robe: '#2b2725', style: L.style, hair: L.hair, skin: L.skin, trim: PAL.ink };
  return { kind: 'modern', shirt: L.shirt || '#2f6d55', hoodie: true, pants: '#34466a', style: L.style, hair: L.hair, skin: L.skin };
}

/* ---------- Laufen ---------- */
function clampWalk(x, y) {
  const w = ROOMS[E.G.room].walk || { x1: 10, x2: 310, y1: 124, y2: 146 };
  return [Math.max(w.x1, Math.min(w.x2, x)), Math.max(w.y1, Math.min(w.y2, y))];
}
function walkTo(x, y) {
  [x, y] = clampWalk(x, y);
  return new Promise(res => {
    E.walking = { x, y, res };
    if (Math.abs(x - E.G.x) > 1) E.G.dir = x > E.G.x ? 1 : -1;
  });
}
function stepWalk() {
  const w = E.walking; if (!w) return;
  const dx = w.x - E.G.x, dy = w.y - E.G.y, d = Math.hypot(dx, dy);
  const sp = 1.7;
  if (d <= sp) { E.G.x = w.x; E.G.y = w.y; E.walking = null; w.res(); return; }
  E.G.x += dx / d * sp; E.G.y += dy / d * sp * .8;
  if (Math.abs(dx) > 2) E.G.dir = dx > 0 ? 1 : -1;
}

/* ---------- Text & Dialog ---------- */
let advance = null;
function waitClick() { return new Promise(r => { advance = r; }); }
function clickAdvance() { if (advance) { const a = advance; advance = null; SFX.blip(); a(); return true; } return false; }

async function say(who, text) {
  const box = $('speech');
  const sp = STORY.speakers[who] || { name: who, col: '#fff' };
  const parts = Array.isArray(text) ? text : [text];
  for (const part of parts) {
    E.npcTalk = who;
    box.innerHTML = (sp.name ? `<b style="color:${sp.col}">${esc(sp.name)}</b>` : '') + `<span style="color:${sp.col}">${part}</span><i class="weiter">▼</i>`;
    box.className = 'show' + (who === 'erz' ? ' erz' : '');
    await waitClick();
  }
  E.npcTalk = null; box.className = '';
}
const ich = t => say('ich', t);
const erz = t => say('erz', t);

function choice(opts) {
  opts = opts.filter(o => !o.when || o.when(E.G));
  return new Promise(res => {
    const box = $('choices'); box.innerHTML = '';
    opts.forEach((o, i) => {
      const b = document.createElement('button'); b.className = 'opt' + (o.seen && o.seen(E.G) ? ' gesehen' : '');
      b.innerHTML = '<span>▸</span> ' + esc(o.t);
      b.onclick = () => { SFX.blip(); box.classList.remove('show'); $('panel').classList.remove('hide'); res(o.v); };
      box.appendChild(b);
    });
    $('panel').classList.add('hide'); box.classList.add('show');
  });
}

/* ---------- Spielfunktionen für die Story ---------- */
const F = new Proxy({}, { get: (t, k) => E.G.flags[k], set: (t, k, v) => { E.G.flags[k] = v; return true; } });
function has(id) { return E.G.inv.includes(id); }
function give(id, silent) { if (!has(id)) { E.G.inv.push(id); drawInv(); if (!silent) flash(`${ITEMS[id].name} eingesteckt`); } }
function take(id) { E.G.inv = E.G.inv.filter(i => i !== id); if (E.obj1 === id) E.obj1 = null; drawInv(); }
function note(id) { if (!E.G.notes.includes(id)) { E.G.notes.push(id); flash('🗂 Neu im Spickzettel: ' + NOTES[id].t); } }
async function seite(n) {
  if (E.G.seiten.includes(n)) return;
  E.G.seiten.push(n); SFX.page();
  const s = SEITEN[n];
  await showCard(`<div class="karte seite"><div class="kopf">${STORY.seiteKopf} (${E.G.seiten.length} von ${STORY.seitenAnzahl})</div><div class="initiale">${s.ini}</div><h3>${s.titel}</h3><p class="zitat">„${s.text}“ <b>(${s.z()})</b></p><p class="quelle">${s.quelle}</p></div>`, 'Weiter');
  hud(); autosave('Seite ' + n);
}
function flash(t) { const f = $('flash'); f.textContent = t; f.classList.remove('an'); void f.offsetWidth; f.classList.add('an'); }
function showCard(html, btn = 'Weiter') {
  return new Promise(res => { const o = $('karte'); o.innerHTML = `<div class="perg">${html}<div class="knoepfe"><button class="btn gross" id="karteOk">${btn}</button></div></div>`; o.classList.add('show'); $('karteOk').onclick = () => { o.classList.remove('show'); res(); }; });
}
async function goRoom(id, x, y, dir) {
  if (E.G.room === id) return;
  $('fade').classList.add('an'); await sleep(260);
  E.G.room = id; const R = ROOMS[id];
  const st = R.start || [160, 136];
  E.G.x = x != null ? x : st[0]; E.G.y = y != null ? y : st[1]; if (dir != null) E.G.dir = dir;
  E.bgKey = ''; E.hover = null; setSentence();
  const first = !E.G.visited[id]; E.G.visited[id] = 1;
  hud(); $('fade').classList.remove('an'); await sleep(200);
  if (R.enter) await R.enter(first);
  autosave();
}
function setClock(c) { E.G.clock = c; E.bgKey = ''; hud(); }
async function chapter(n) {
  if (E.G.chapter >= n) return;
  E.G.chapter = n; const K = STORY.kapitel[n];
  if (K.clock) setClock(K.clock);
  if (K.bell) SFX.bell(K.bell);
  await showCard(`<div class="karte kapitel"><div class="uhr">🕰 ${K.clock} Uhr</div><div class="kopf">Kapitel ${n}</div><h2>${K.titel}</h2><p>${K.text}</p></div>`, 'Los geht’s');
  autosave('Kapitel ' + n);
}

/* ---------- Rätsel (Pergament) ---------- */
function quizMax(q) {
  if (q.type === 'mc' || q.type === 'stelle') return q.pts || 2;
  if (q.type === 'sort') return q.items.length;
  if (q.type === 'order') return q.items.length;
  if (q.type === 'match') return q.pairs.length;
  if (q.type === 'gap') return q.gaps.length;
  if (q.type === 'multi') return q.opts.filter(o => o[1]).length;
  if (q.type === 'decide') return Math.max(...q.opts.map(o => o.pts));
  return 0;
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }

function quiz(id) {
  const q = QUIZ[id];
  return new Promise(res => {
    const o = $('quiz'); o.classList.add('show');
    const already = E.G.answered[id];
    const max = quizMax(q);
    const finish = (pts, extra) => {
      if (q.markAfter) { const tb = o.querySelector('.qtextbox'); if (tb) { tb.innerHTML = textHtml(q.markAfter()); tb.classList.add('offen'); const m = tb.querySelector('.mark'); if (m) m.scrollIntoView({ block: 'center' }); } }
      if (!already && q.type !== 'reflect') { E.G.answered[id] = { p: pts, m: max }; hud(); }
      if (q.type === 'reflect') E.G.reflexion[id] = extra;
      const why = q.why ? `<div class="why">💡 ${q.why}</div>` : '';
      let head = q.type === 'reflect' ? 'Danke für deine ehrliche Antwort! Sie wird gespeichert.' : (pts === max ? '✨ Alles richtig!' : pts > 0 ? `Gut gemacht – ${pts} von ${max} Punkten.` : 'Das war noch nicht ganz richtig.');
      if (q.type === 'decide') {
        head = (pts === max ? '✨ Eine weise Entscheidung im Sinne der Regel!' : pts > 0 ? 'Vertretbar – aber Benedikt hätte es anders gemacht.' : '✗ Das widerspricht dem Geist der Regel.') + (extra && extra.r ? `</div><div class="reaktion">${extra.r}` : '');
        if (extra && extra.fx) head += '</div><div class="fx">' + fxText(extra.fx, already);
      }
      const ptsInfo = already && q.type !== 'reflect' ? '<div class="klein">(Wiederholung – Punkte zählen nur beim ersten Mal.)</div>' : (q.type !== 'reflect' ? `<div class="klein">+${pts} ${STORY.punkteName}</div>` : '');
      o.querySelector('.qfoot').innerHTML = `<div class="ergebnis">${head}</div>${ptsInfo}${why}<button class="btn gross" id="qWeiter">Weiter</button>`;
      if (pts === max) SFX.ok();
      $('qWeiter').onclick = () => { o.classList.remove('show'); if (q.note) note(q.note); res(pts); };
    };
    const qq = typeof q.q === 'function' ? q.q() : q.q;
    const mitText = q.type === 'stelle' || !q.ohneText;
    o.innerHTML = `<div class="perg"><div class="qkopf">${esc(q.kopf || 'Aufgabe')}${mitText && q.type !== 'stelle' ? '<button class="textknopf" id="qTextBtn">📄 Text</button>' : ''}</div><div class="qtext">${qq}</div>${mitText ? `<div class="qtextbox${q.type === 'stelle' ? ' offen' : ''}">${textHtml(null, q.type === 'stelle')}</div>` : ''}<div class="qbody"></div><div class="qfoot"></div></div>`;
    if ($('qTextBtn')) $('qTextBtn').onclick = () => o.querySelector('.qtextbox').classList.toggle('offen');
    const body = o.querySelector('.qbody'), foot = o.querySelector('.qfoot');
    if (q.type === 'stelle') {
      let tries = 0; const ok = (Array.isArray(q.ok) ? q.ok : [q.ok]).map(t => zeilenVon(t));
      o.querySelectorAll('.tz').forEach(el => el.onclick = () => {
        if (el.classList.contains('ok') || el.classList.contains('falsch') || foot.querySelector('#qWeiter')) return;
        const z = +el.dataset.z; tries++;
        const hit = ok.find(r => z >= r[0] && z <= r[1]);
        if (hit) { o.querySelectorAll('.tz').forEach(t => { const n = +t.dataset.z; if (n >= hit[0] && n <= hit[1]) t.classList.add('mark'); }); el.classList.add('ok'); finish(tries === 1 ? max : tries === 2 ? Math.floor(max / 2) : 0); }
        else { el.classList.add('falsch'); SFX.bad(); foot.innerHTML = `<div class="tipp">✗ Zeile ${z} passt nicht. ${q.hint ? esc(q.hint) : 'Lies noch einmal genau.'}</div>`; }
      });
      foot.innerHTML = '<div class="klein">Tippe im Text auf die passende Zeile.</div>';
    } else if (q.type === 'sort') {
      let pts = 0, done = 0; const tab = document.createElement('div'); tab.className = 'sortier'; body.appendChild(tab);
      q.items.forEach(([t, c]) => {
        const row = document.createElement('div'); row.className = 'srow'; row.innerHTML = `<div class="stext">${t}</div>`;
        q.cats.forEach((cn, ci) => { const b = document.createElement('button'); b.className = 'qopt skat'; b.textContent = cn; b.onclick = () => { row.querySelectorAll('button').forEach(x => x.disabled = true); if (ci === c) { pts++; b.classList.add('ok'); SFX.blip(); } else { b.classList.add('falsch'); row.querySelectorAll('button')[c].classList.add('fehlt'); SFX.bad(); } if (++done === q.items.length) finish(pts); }; row.appendChild(b); });
        tab.appendChild(row);
      });
    } else if (q.type === 'decide') {
      q.opts.forEach((op, i) => {
        const b = document.createElement('button'); b.className = 'qopt'; b.innerHTML = esc(op.t);
        b.onclick = () => { [...body.children].forEach(c => c.disabled = true); b.classList.add(op.pts === max ? 'ok' : op.pts > 0 ? 'sel' : 'falsch'); if (!already) applyFx(op.fx); else if (E.G.answered[id] == null) applyFx(op.fx); finish(op.pts, op); };
        body.appendChild(b);
      });
    } else if (q.type === 'mc' || q.type === 'reflect') {
      let tries = 0; const idx = shuffle(q.opts.map((t, i) => i));
      idx.forEach(i => {
        const b = document.createElement('button'); b.className = 'qopt'; b.innerHTML = esc(q.opts[i]);
        b.onclick = () => {
          if (q.type === 'reflect') { b.classList.add('ok'); [...body.children].forEach(c => c.disabled = true); return finish(0, q.opts[i]); }
          if (b.disabled) return;
          tries++;
          if (i === q.a) { b.classList.add('ok'); [...body.children].forEach(c => c.disabled = true); finish(tries === 1 ? max : tries === 2 ? Math.floor(max / 2) : 0); }
          else { b.classList.add('falsch'); b.disabled = true; SFX.bad(); foot.innerHTML = `<div class="tipp">✗ Leider nicht. ${q.hint ? esc(q.hint) : 'Versuch es noch einmal!'}</div>`; }
        };
        body.appendChild(b);
      });
    } else if (q.type === 'multi') {
      const sel = new Set();
      shuffle(q.opts.map((t, i) => i)).forEach(i => { const b = document.createElement('button'); b.className = 'qopt'; b.innerHTML = '☐ ' + esc(q.opts[i][0]); b.onclick = () => { if (sel.has(i)) { sel.delete(i); b.innerHTML = '☐ ' + esc(q.opts[i][0]); b.classList.remove('sel'); } else { sel.add(i); b.innerHTML = '☑ ' + esc(q.opts[i][0]); b.classList.add('sel'); } }; b.dataset.i = i; body.appendChild(b); });
      foot.innerHTML = '<button class="btn" id="qPruef">Prüfen</button>';
      $('qPruef').onclick = () => {
        let pts = 0; [...body.children].forEach(b => { const i = +b.dataset.i, right = q.opts[i][1]; b.disabled = true; if (right && sel.has(i)) { pts++; b.classList.add('ok'); } else if (!right && sel.has(i)) { pts--; b.classList.add('falsch'); } else if (right) b.classList.add('fehlt'); });
        finish(Math.max(0, pts));
      };
    } else if (q.type === 'order') {
      let pos = 0, err = 0; const ol = document.createElement('div'); ol.className = 'reihe'; body.appendChild(ol);
      const pool = document.createElement('div'); pool.className = 'pool'; body.appendChild(pool);
      shuffle(q.items).forEach(t => {
        const b = document.createElement('button'); b.className = 'qopt'; b.textContent = t;
        b.onclick = () => {
          if (t === q.items[pos]) { pos++; b.remove(); const s = document.createElement('div'); s.className = 'platz'; s.innerHTML = `<b>${pos}.</b> ${esc(t)}${q.extra ? ` <em>${esc(q.extra[pos - 1])}</em>` : ''}`; ol.appendChild(s); SFX.blip(); if (pos === q.items.length) finish(Math.max(0, q.items.length - err)); }
          else { err++; b.classList.add('wackel'); setTimeout(() => b.classList.remove('wackel'), 400); SFX.bad(); foot.innerHTML = `<div class="tipp">✗ Das kommt noch nicht an Stelle ${pos + 1}. ${q.hint ? esc(q.hint) : ''}</div>`; }
        };
        pool.appendChild(b);
      });
    } else if (q.type === 'match') {
      let err = 0, done = 0, left = null;
      const grid = document.createElement('div'); grid.className = 'match'; body.appendChild(grid);
      const L = document.createElement('div'), Rr = document.createElement('div'); grid.append(L, Rr);
      q.pairs.forEach((pr, i) => { const b = document.createElement('button'); b.className = 'qopt links'; b.textContent = pr[0]; b.dataset.i = i; b.onclick = () => { if (b.disabled) return; [...L.children].forEach(c => c.classList.remove('sel')); b.classList.add('sel'); left = i; }; L.appendChild(b); });
      shuffle(q.pairs.map((p, i) => i)).forEach(i => {
        const b = document.createElement('button'); b.className = 'qopt rechts'; b.textContent = q.pairs[i][1];
        b.onclick = () => {
          if (b.disabled) return;
          if (left == null) { foot.innerHTML = '<div class="tipp">Tippe zuerst links einen Begriff an.</div>'; return; }
          if (left === i) { const lb = L.children[i]; lb.disabled = true; lb.classList.remove('sel'); lb.classList.add('ok'); b.disabled = true; b.classList.add('ok'); b.textContent = '✓ ' + b.textContent; left = null; done++; SFX.blip(); foot.innerHTML = ''; if (done === q.pairs.length) finish(Math.max(0, q.pairs.length - err)); }
          else { err++; b.classList.add('wackel'); setTimeout(() => b.classList.remove('wackel'), 400); SFX.bad(); foot.innerHTML = '<div class="tipp">✗ Das passt nicht zusammen. Versuch es noch einmal.</div>'; }
        };
        Rr.appendChild(b);
      });
    } else if (q.type === 'gap') {
      let gi = 0, pts = 0, wrong = false;
      const txt = document.createElement('div'); txt.className = 'lueckentext'; body.appendChild(txt);
      const opts = document.createElement('div'); opts.className = 'pool'; body.appendChild(opts);
      const filled = [];
      const show = () => {
        txt.innerHTML = q.text.replace(/\{(\d+)\}/g, (m, n) => { n = +n; return n < gi ? `<span class="luecke voll">${esc(filled[n])}</span>` : n === gi ? '<span class="luecke jetzt">_____</span>' : '<span class="luecke">_____</span>'; });
        opts.innerHTML = '';
        if (gi >= q.gaps.length) return finish(pts);
        shuffle(q.gaps[gi].opts).forEach(t => { const b = document.createElement('button'); b.className = 'qopt'; b.textContent = t; b.onclick = () => { if (t === q.gaps[gi].a) { if (!wrong) pts++; filled[gi] = t; gi++; wrong = false; foot.innerHTML = ''; SFX.blip(); show(); } else { wrong = true; b.disabled = true; b.classList.add('falsch'); SFX.bad(); foot.innerHTML = '<div class="tipp">✗ Passt nicht in diese Lücke.</div>'; } }; opts.appendChild(b); });
      };
      show();
    }
  });
}

/* ---------- Eingabe ---------- */
function sceneXY(ev) { const r = cv().getBoundingClientRect(); return [(ev.clientX - r.left) * W / r.width, (ev.clientY - r.top) * H / r.height]; }
function hitTest(x, y) {
  for (const n of npcList().slice().reverse()) { const b = n.box || [n.x - 9, n.y - 40, 18, 40]; if (x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3]) return { kind: 'npc', o: n }; }
  for (const s of spotList().slice().reverse()) { if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return { kind: 'spot', o: s }; }
  return null;
}
function setSentence(target) {
  let t = VERB_NAME[E.verb];
  if (E.obj1) t += ' ' + ITEMS[E.obj1].name + (E.verb === 'gib' ? ' an' : ' mit');
  if (target) t += ' ' + target;
  $('sentence').textContent = t;
}
function onMove(ev) {
  if (E.busy) return;
  const [x, y] = sceneXY(ev); const h = hitTest(x, y);
  E.hover = h; cv().style.cursor = h ? 'pointer' : 'crosshair';
  setSentence(h ? h.o.name : '');
}
async function onSceneClick(ev) {
  if (clickAdvance()) return;
  if (E.busy) return;
  const [x, y] = sceneXY(ev); const h = hitTest(x, y);
  if (!h) { E.obj1 = null; setSentence(); E.busy = false; walkTo(x, y); return; }
  setSentence(h.o.name);
  E.busy = true; document.body.classList.add('busy');
  try { await act(h.o, h.kind); await STORY.check(); } catch (e) { console.error(e); }
  E.busy = false; document.body.classList.remove('busy');
  E.verb = 'gehe'; E.obj1 = null; drawVerbs(); setSentence(); hud(); maybeAutosave();
}
async function act(o, kind) {
  const verb = E.verb, item = E.obj1;
  // Zum Objekt gehen
  const wp = o.walk || (kind === 'npc' ? [o.x + (E.G.x < o.x ? -18 : 18), o.y] : [o.x + o.w / 2, (ROOMS[E.G.room].walk || {}).y2 || 140]);
  if (!o.noWalk && !(verb === 'schau' && !o.exit)) await walkTo(wp[0], wp[1]);
  if (kind === 'npc') E.G.dir = o.x > E.G.x ? 1 : -1;
  if (o.exit && (verb === 'gehe' || verb === 'benutze')) {
    const ex = Array.isArray(o.exit) ? o.exit : [o.exit];
    const m = (o.locked && o.locked(E.G)) || (ROOMS[ex[0]].locked && ROOMS[ex[0]].locked(E.G));
    if (m) return say('ich', m);
    return goRoom(ex[0], ex[1], ex[2], ex[3]);
  }
  if (item && (verb === 'benutze' || verb === 'gib')) {
    const fn = (verb === 'gib' ? o.give : o.use) || {};
    if (fn[item]) return fn[item]();
    if (verb === 'gib' && kind !== 'npc') return ich('Das kann ich hier nicht hingeben.');
    if (verb === 'gib') return say(o.id, o.noGive || 'Danke, aber das brauche ich nicht.');
    return ich(STORY.nope());
  }
  const h = o[verb];
  if (typeof h === 'function') return h();
  if (typeof h === 'string') return ich(h);
  if (verb === 'schau') return ich(o.desc || 'Nichts Besonderes.');
  if (verb === 'gehe') return;
  if (verb === 'rede') return kind === 'npc' ? say(o.id, 'Hallo!') : ich('Mit ' + o.name + ' kann ich nicht reden. Ich bin doch nicht LEKTRON.');
  if (verb === 'nimm') return ich(kind === 'npc' ? 'Leute nimmt man nicht mit. Auch nicht im Praktikum.' : STORY.cantTake());
  if (verb === 'gib') return ich('Wähle zuerst einen Gegenstand aus deinem Beutel.');
  if (verb === 'benutze') return ich(STORY.nope());
}
async function onInvClick(id) {
  if (clickAdvance()) return;
  if (E.busy) return;
  const it = ITEMS[id];
  if ((E.verb === 'benutze' || E.verb === 'gib') && !E.obj1) {
    if (E.verb === 'benutze' && it.use) { E.busy = true; try { await it.use(); await STORY.check(); } finally { E.busy = false; E.verb = 'gehe'; drawVerbs(); setSentence(); drawInv(); } return; }
    E.obj1 = id; setSentence(); return;
  }
  if (E.verb === 'benutze' && E.obj1 && E.obj1 !== id) {
    E.busy = true;
    const a = ITEMS[E.obj1], k1 = E.obj1 + '+' + id, k2 = id + '+' + E.obj1;
    try { if (COMBOS[k1]) await COMBOS[k1](); else if (COMBOS[k2]) await COMBOS[k2](); else await ich(`${a.name} und ${it.name}? Das ergibt keinen Sinn.`); } finally { E.busy = false; E.verb = 'gehe'; E.obj1 = null; drawVerbs(); setSentence(); drawInv(); }
    return;
  }
  E.busy = true; try { await ich(typeof it.desc === 'function' ? it.desc() : it.desc); } finally { E.busy = false; E.verb = 'gehe'; E.obj1 = null; drawVerbs(); setSentence(); }
}

/* ---------- Oberfläche ---------- */
function drawVerbs() {
  const v = $('verbs'); v.innerHTML = '';
  VERBS.forEach(([k, n]) => { const b = document.createElement('button'); b.className = 'verb' + (E.verb === k ? ' an' : ''); b.textContent = n; b.onclick = () => { if (clickAdvance() || E.busy) return; E.verb = k; E.obj1 = null; drawVerbs(); setSentence(); }; v.appendChild(b); });
}
function drawInv() {
  const box = $('inv'); box.innerHTML = '';
  const per = 8, pages = Math.max(1, Math.ceil(E.G.inv.length / per));
  E.invPage = Math.min(E.invPage, pages - 1);
  E.G.inv.slice(E.invPage * per, E.invPage * per + per).forEach(id => {
    const b = document.createElement('button'); b.className = 'item' + (E.obj1 === id ? ' an' : ''); b.title = ITEMS[id].name;
    const c = document.createElement('canvas'); c.width = 16; c.height = 16; drawIcon(c, ITEMS[id].icon || id);
    b.appendChild(c); const s = document.createElement('span'); s.textContent = ITEMS[id].name; b.appendChild(s);
    b.onclick = () => { onInvClick(id); drawInv(); };
    box.appendChild(b);
  });
  $('invUp').disabled = E.invPage === 0; $('invDown').disabled = E.invPage >= pages - 1;
}
function punkte() { let p = 0; for (const k in E.G.answered) p += E.G.answered[k].p; return p; }
function maxPunkte() { let m = 0; for (const k in QUIZ) m += quizMax(QUIZ[k]); return m; }
function hud() {
  if (!E.G) return;
  $('hudUhr').textContent = E.G.clock;
  $('hudSeiten').textContent = STORY.fortschrittText ? STORY.fortschrittText(E.G) : E.G.seiten.length + '/7';
  if (STORY.hudExtra) STORY.hudExtra(E.G);
  $('hudPunkte').textContent = punkte();
  $('hudOrt').textContent = ROOMS[E.G.room] ? ROOMS[E.G.room].name : '';
  $('btnPlan').disabled = !has('plan');
}

/* ---------- Klosterbuch & Plan ---------- */
function openBuch(tab = 'auftrag') {
  const o = $('buch'); o.classList.add('show');
  const tabs = [['auftrag', 'Auftrag'], ['text', '📄 Text'], ['wissen', 'Spickzettel'], ['seiten', STORY.seitenTab]];
  let html = `<div class="perg breit"><div class="qkopf">🗂 Meine Praktikumsmappe</div><div class="tabs">${tabs.map(([k, n]) => `<button class="tab${k === tab ? ' an' : ''}" data-t="${k}">${n}</button>`).join('')}</div><div class="buchinhalt">`;
  if (tab === 'auftrag') {
    html += `<p class="klein">Kapitel ${E.G.chapter}: <b>${STORY.kapitel[E.G.chapter].titel}</b> · ${E.G.clock} Uhr</p><ul class="ziele">` + STORY.ziele(E.G).map(z => `<li class="${z.ok ? 'ok' : ''}">${z.ok ? '✔' : '◻'} ${esc(z.t)}</li>`).join('') + '</ul>';
    html += `<p class="tipp">💡 Tipp: ${esc(STORY.tipp(E.G))}</p>`;
  } else if (tab === 'text') {
    html += `<p class="klein">${TEXT.autor}: <b>${TEXT.titel}</b> (${TEXT.jahr}) – mit Zeilennummern wie in der Prüfung.</p><div class="qtextbox offen gross">${textHtml()}</div>`;
  } else if (tab === 'wissen') {
    html += E.G.notes.length ? E.G.notes.map(n => `<div class="notiz"><b>${esc(NOTES[n].t)}</b><p>${NOTES[n].x}</p></div>`).join('') : '<p>Noch leer. Rede mit den Leuten im Verlag und löse Aufgaben – dann füllt sich dein Spickzettel.</p>';
  } else {
    html += Object.keys(SEITEN).map(Number).map(n => E.G.seiten.includes(n) ? `<div class="notiz"><b>${SEITEN[n].ini} ${esc(SEITEN[n].titel)}</b><p><i>„${SEITEN[n].text}“</i> (${SEITEN[n].z()}) – ${SEITEN[n].quelle}</p></div>` : `<div class="notiz leer">${STORY.seiteLeer ? STORY.seiteLeer(n) : 'Seite ' + n + ': noch nicht gefunden'}</div>`).join('');
  }
  html += '</div><button class="btn gross" id="buchZu">Schließen</button></div>';
  o.innerHTML = html;
  o.querySelectorAll('.tab').forEach(b => b.onclick = () => openBuch(b.dataset.t));
  $('buchZu').onclick = () => o.classList.remove('show');
}
function openPlan() {
  if (!has('plan') || E.busy) return;
  if (ROOMS[E.G.room].zeit) { flash('Hier hilft der Hausplan nicht.'); return; }
  const o = $('plan'); o.classList.add('show');
  const cells = STORY.planRooms.map(r => {
    const R = ROOMS[r.id], seen = E.G.visited[r.id];
    return `<button class="raum${E.G.room === r.id ? ' hier' : ''}" style="left:${r.x}%;top:${r.y}%;width:${r.w}%;height:${r.h}%" data-r="${r.id}" ${seen ? '' : 'disabled'}><b>${r.n}</b><span>${seen ? esc(R.name) : '???'}</span></button>`;
  }).join('');
  o.innerHTML = `<div class="perg breit"><div class="qkopf">🗺 Hausplan Verlag Kurz &amp; Knapp</div><p class="klein">Räume, in denen du schon warst, sind beschriftet – tippe einen an, um direkt dorthin zu fahren.</p><div class="planfeld">${cells}</div><button class="btn gross" id="planZu">Schließen</button></div>`;
  o.querySelectorAll('.raum').forEach(b => b.onclick = async () => {
    const id = b.dataset.r; o.classList.remove('show'); if (id === E.G.room) return;
    const R = ROOMS[id]; const m = R.locked && R.locked(E.G); if (m) { E.busy = true; await ich(m); E.busy = false; return; }
    E.busy = true; try { await goRoom(id); } finally { E.busy = false; }
  });
  $('planZu').onclick = () => o.classList.remove('show');
}

/* ---------- Speichern (Supabase + Gerät) ---------- */
const NET = { S: null, D: null, timer: null, running: false, dirty: false };
async function rpc(fn, body, keepalive) {
  const c = window.PAGS_CONFIG || {};
  const r = await fetch(c.supabaseUrl + '/rest/v1/rpc/' + fn, { method: 'POST', keepalive: !!keepalive, headers: { 'Content-Type': 'application/json', apikey: c.supabaseAnonKey, Authorization: 'Bearer ' + c.supabaseAnonKey }, body: JSON.stringify(body || {}) });
  if (!r.ok) { let m = ''; try { m = (await r.json()).message; } catch (e) { } throw new Error(m || ('Fehler ' + r.status)); }
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
function lsKey() { return 'kg_' + (NET.S.gast ? 'gast' : NET.S.benutzer.toLowerCase()); }
function cacheLocal() { try { localStorage.setItem(lsKey(), JSON.stringify(NET.root || NET.D)); } catch (e) { } }
/* Spielstände beider Teile zusammenführen: pro Teil gewinnt der neuere automatische Spielstand */
function tsAuto(d) { return d && d.auto ? d.auto.ts || 0 : 0; }
function mergeDaten(server, local) {
  server = server || {}; local = local || {};
  const out = Object.assign({}, tsAuto(server) >= tsAuto(local) ? server : local);
  out.slots = (tsAuto(server) >= tsAuto(local) ? server.slots : local.slots) || server.slots || local.slots || {};
  const s2 = server.teil2, l2 = local.teil2;
  if (s2 || l2) out.teil2 = tsAuto(s2) >= tsAuto(l2) ? (s2 || l2) : l2;
  out.lokalNeuer = tsAuto(local) > tsAuto(server) || tsAuto(l2) > tsAuto(s2);
  return out;
}
const FXNAME = { gem: '👥 Gemeinschaft', gebet: '🙏 Gebet', kasse: '💰 Kasse', gaeste: '🏠 Gäste & Ruf' };
function fxText(fx, wdh) { if (wdh) return '<span class="klein">(Wiederholung – die Werte ändern sich nicht noch einmal.)</span>'; return Object.entries(fx || {}).filter(([k, v]) => v).map(([k, v]) => `<span class="chip ${v > 0 ? 'plus' : 'minus'}">${FXNAME[k] || k} ${v > 0 ? '+' + v : '−' + Math.abs(v)}</span>`).join(' '); }
function applyFx(fx) { if (!fx || !E.G.werte) return; for (const k in fx) E.G.werte[k] = Math.max(0, Math.min(100, (E.G.werte[k] || 0) + fx[k])); hud(); }
function fortschritt() {
  const G = E.G; return { kapitel: G.chapter, seiten: G.seiten.length, punkte: punkte(), max: maxPunkte(), spielzeit: Math.round(G.playtime / 60), uhr: G.clock, fertig: !!G.done, ort: ROOMS[G.room] ? ROOMS[G.room].name : '', reflexion: G.reflexion, werte: G.werte || null, zuletzt: new Date().toISOString() };
}
function snapshot() { return JSON.parse(JSON.stringify(E.G)); }
function syncStatus(t, cls) { const e = $('sync'); if (e) { e.textContent = t; e.className = cls || ''; } }
function markDirty() {
  NET.D.fortschritt = fortschritt(); cacheLocal(); NET.dirty = true;
  if (NET.S.gast) { syncStatus('Auf diesem Gerät gespeichert', 'ok'); return; }
  syncStatus('Speichert …'); clearTimeout(NET.timer); NET.timer = setTimeout(sync, 800);
}
async function sync(keepalive) {
  if (NET.S.gast || !NET.dirty) return true;
  if (NET.running) { setTimeout(sync, 1000); return false; }
  NET.running = true; NET.dirty = false;
  try {
    const daten = Object.assign({}, NET.root || NET.D); delete daten.lokalNeuer;
    const r = await rpc('kg_speichern', { p_id: NET.S.id, p_pin: NET.S.pin, p_data: daten }, keepalive);
    if (!r || !r.ok) throw new Error(r && r.grund || 'Fehler');
    syncStatus('Online gespeichert ✓', 'ok'); NET.running = false; return true;
  } catch (e) { NET.dirty = true; NET.running = false; syncStatus('Offline – wird nachgeholt', 'warn'); clearTimeout(NET.timer); NET.timer = setTimeout(sync, 15000); return false; }
}
let lastAuto = 0;
function autosave(label) {
  if (!E.G || !NET.D) return;
  NET.D.auto = { ts: Date.now(), label: label || (ROOMS[E.G.room] ? ROOMS[E.G.room].name : ''), state: snapshot() };
  lastAuto = Date.now(); markDirty();
}
function maybeAutosave() { if (Date.now() - lastAuto > 45000) autosave(); }
function saveSlot(n) {
  NET.D.slots = NET.D.slots || {};
  NET.D.slots[n] = { ts: Date.now(), label: `Kap. ${E.G.chapter} · ${E.G.clock} Uhr · ${ROOMS[E.G.room].name} · ${E.G.seiten.length}/${STORY.seitenAnzahl} Beweise`, state: snapshot() };
  markDirty();
}
