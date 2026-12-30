/* Gold Star: a session of Maths, English and Life questions. Score enough and you've earned your computer time. */
const KEY = 'goldstar-v1';
const SUBJ = { maths: { name: 'Maths', mark: '+−' }, english: { name: 'English', mark: 'Aa' }, life: { name: 'Life skills', mark: '£' }, words: { name: 'Word problems', mark: '?!' }, puzzles: { name: 'Puzzles', mark: '◆' }, mix: { name: 'Mixed round', mark: '★' }, vr: { name: 'Verbal reasoning', mark: 'VR' }, nvr: { name: 'Non-verbal reasoning', mark: 'NVR' }, m11: { name: '11+ maths', mark: '×÷' }, e11: { name: '11+ English', mark: 'Aa' }, mock: { name: 'Mixed mock', mark: '11+' } };
const ELEVEN = ['vr', 'nvr', 'm11', 'e11'], PACE = { vr: 38, nvr: 30, m11: 60, e11: 60 };   // verbal reasoning: 80 questions in 50 minutes
const THIRD = ['life', 'words', 'puzzles'], ALL = ['maths', 'english', ...THIRD];
const DEFAULTS = { count: { maths: 10, english: 10, third: 10 }, pass: 80, third: 'life', tries: 3, read: 'auto', sound: true, eleven: { on: true, papers: { vr: true, nvr: true, m11: true, e11: true } } };
const PRAISE = ['Brilliant!', 'Well done!', 'Super!', 'Spot on!', 'Fantastic!', 'You got it!', 'Great work!', 'Yes!'];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const today = () => new Date().toLocaleDateString('en-CA');
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toLocaleDateString('en-CA'); };
const hashPin = p => { let h = 2166136261; for (const c of 'goldstar:' + p) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };   // a simple lock against little fingers, not a bank vault

/* ---------- saved data ---------- */
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.v === 1) {
      const per = s.settings && s.settings.perRound, had = s.settings && s.settings.count;   // carry over the old single setting
      s.settings = Object.assign({}, DEFAULTS, s.settings); delete s.settings.rounds; delete s.settings.perRound;
      s.settings.count = Object.assign({}, DEFAULTS.count, per ? { maths: per, english: per, third: per } : {}, had || {});
      const ev = (s.settings.eleven && typeof s.settings.eleven === 'object') ? s.settings.eleven : {};
      s.settings.eleven = { on: ev.on !== false, papers: Object.assign({}, DEFAULTS.eleven.papers, ev.papers || {}) };
      return s;
    }
  } catch (e) { /* start fresh */ }
  return { v: 1, pin: null, settings: JSON.parse(JSON.stringify(DEFAULTS)), kids: [], active: null };
}
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked */ } }
// A session left unfinished (stopped, closed or refreshed) still counts as a try, and shows in the history as stopped early.
function recordEarly() {
  if (!S.active) return;
  const k = S.kids.find(x => x.id === S.active.kid);
  if (k) {
    const r = S.active.res, right = Object.values(r).reduce((a, v) => a + v[0], 0);
    k.history.unshift({ at: S.active.started, secs: Math.round(((S.active.last || S.active.started) - S.active.started) / 1000), res: r, score: Math.round((100 * right) / S.active.planned), pass: false, early: true });
  }
  S.active = null; save();
}
recordEarly();

/* ---------- read aloud and sounds ---------- */
const canSpeak = 'speechSynthesis' in window;
let voice = null;
function pickVoice() { if (!canSpeak) return; const vs = speechSynthesis.getVoices(); voice = vs.find(v => /en-GB/i.test(v.lang) && /female|Libby|Sonia|Serena|Kate|Martha/i.test(v.name)) || vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null; }
if (canSpeak) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speakable(t) {
  return String(t).replace(/<[^>]+>/g, ' ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/\+/g, ' plus ').replace(/ = \?/g, ' equals what?').replace(/=/g, ' equals ')
    .replace(/_{2,}/g, ' blank ').replace(/\?\//g, 'what over ').replace(/£(\d+)\.(\d\d)/g, '$1 pounds $2').replace(/(\d)p\b/g, '$1 pence').replace(/°C/g, ' degrees').replace(/cm²/g, ' square centimetres').replace(/cm³/g, ' cubic centimetres');
}
let primed = false;
function primeSpeech() { if (!canSpeak || primed) return; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0.01; speechSynthesis.speak(u); primed = true; } catch (e) { /* no speech */ } }
function speak(t, rate) {
  if (!canSpeak || !t) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(speakable(t)); if (voice) u.voice = voice; u.lang = voice ? voice.lang : 'en-GB'; u.rate = rate || (kid && kid.year <= 2 ? 0.85 : 0.95);
  speechSynthesis.speak(u);
}
let actx = null;
function tone(notes, type = 'sine', len = 0.14, gap = 0.1, vol = 0.18) {
  if (!S.settings.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * gap;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + len + 0.02);
    });
  } catch (e) { /* no audio */ }
}
const SND = { right: () => tone([659, 880], 'triangle'), wrong: () => tone([220, 196], 'sine', 0.22, 0.14, 0.12), round: () => tone([523, 659, 784], 'triangle'), win: () => tone([523, 659, 784, 1047, 784, 1047], 'triangle', 0.18, 0.12) };

/* ---------- picking questions ---------- */
function skillsFor(k, subject) {
  if (ELEVEN.includes(subject)) return CURRICULUM[subject][0].map(s => { const st = k.skills[s.id]; const acc = st && st.n >= 3 ? st.r / st.n : null; return { s, w: s.weight * (acc === null ? 1.2 : 1 + 1.8 * (1 - acc)) }; });
  const lvl = Math.max(0, Math.min(6, (k.levels && k.levels[subject] != null) ? k.levels[subject] : k.year));
  const now = CURRICULUM[subject][lvl].map(s => ({ s, w: s.weight })), before = lvl > 0 ? CURRICULUM[subject][lvl - 1].map(s => ({ s, w: s.weight * 0.3 })) : [];   // some revision of last year
  return now.concat(before).map(x => { const st = k.skills[x.s.id]; const acc = st && st.n >= 3 ? st.r / st.n : null; return { s: x.s, w: x.w * (acc === null ? 1.2 : 1 + 1.8 * (1 - acc)) }; });   // weaker skills come up more
}
const sigOf = q => { let h = 2166136261; for (const c of q.prompt + '|' + (q.visual || '') + '|' + q.answer + '|' + JSON.stringify([q.start, q.goal, q.ball, q.blocks, q.hole, q.groups])) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
function makeRound(k, subject, n) {
  if (subject === 'mix' || subject === 'mock') {   // a real mix: the parts take turns, in a shuffled order
    const kinds = subject === 'mix' ? THIRD : ELEVEN.filter(p => S.settings.eleven.papers[p]), order = []; while (order.length < n) order.push(...shuffle(kinds));
    const parts = {}; kinds.forEach(s => (parts[s] = makeRound(k, s, order.slice(0, n).filter(x => x === s).length)));
    return order.slice(0, n).map(s => ({ ...parts[s].shift(), subject: s }));
  }
  const pool = skillsFor(k, subject), out = [], used = {}, seen = new Set(), old = new Set(k.seen || []);
  let thisPass = new Set();   // no question type comes up twice in a set; types only repeat once every type has been used, and never back to back
  if (typeof reviewQuestions === 'function') for (const rq of reviewQuestions(k, subject, n, seen, old)) { if (out.length >= n) break; out.push(rq); thisPass.add(rq.skillName); seen.add(rq.sig); used[rq.skill] = (used[rq.skill] || 0) + 1; }   // skills missed on earlier days come back as fresh questions
  for (let guard = 0; out.length < n && guard < n * 40; guard++) {
    const last = out.length ? out[out.length - 1].skillName : null;   // a type is its name, so this year's and last year's "Spelling" count as the same
    let avail = pool.filter(x => !thisPass.has(x.s.name) && x.s.name !== last);
    if (!avail.length) { thisPass = new Set(); avail = pool.filter(x => x.s.name !== last); if (!avail.length) avail = pool; }
    let r = Math.random() * avail.reduce((a, x) => a + x.w, 0), pickd = avail[0];
    for (const x of avail) { r -= x.w; if (r <= 0) { pickd = x; break; } }
    const id = pickd.s.id;
    let q = null;
    for (let t = 0; t < 14; t++) {   // try for one this child hasn't had recently
      let c; try { c = pickd.s.gen(); if (subject === 'maths' && typeof scenarioize === 'function') { c = scenarioize(c, k.year <= 1 ? 0.3 : 0.35); if (!c.story) c = scenarioizeBasics(c, 0.35); if (!c.story && typeof rephraseMaths === 'function') c = rephraseMaths(c, id, 0.6); } } catch (e) { continue; }
      q = c; if (!old.has(sigOf(c)) && !seen.has(sigOf(c))) break;
    }
    if (!q) continue;
    const sig = sigOf(q);
    if (seen.has(sig)) continue;
    // Spelling: sometimes listen and type, when the device can speak
    if (q.word && canSpeak && voice && k.year >= 1 && (typeof isTricky !== 'function' || !isTricky(q.word) || Math.random() < 0.3)) q = { ...q, kind: 'text', prompt: 'Listen, then type the word.', say: `${q.word}.`, choiceOptions: q.options, options: null, listen: true };
    if (typeof afterGen === 'function') q = afterGen(q, k, subject);   // fairer options; plain number questions typed
    seen.add(sig); used[id] = (used[id] || 0) + 1; thisPass.add(pickd.s.name); out.push({ ...q, skill: id, skillName: pickd.s.name, sig, subject });
  }
  if (typeof addStretch === 'function') addStretch(k, subject, n, out, seen, old);   // a few challenge questions, a little above the child's year
  return out;
}

/* ---------- screens ---------- */
let view = S.pin ? 'who' : 'welcome', kid = null, sess = null, pin = '', pinNext = null, tab = 'kids', statSub = 'progress', edit = null, histKid = null, setupPin = '', msg = '';
const go = v => { view = v; msg = ''; render(); };
const BACK = { setup: () => (S.pin && pinNext ? 'parent' : 'welcome'), home: 'who', collection: 'home', lock: 'who', parent: 'who', edit: () => (S.kids.length ? 'parent' : 'who'), result: 'home', eleven: 'home', elevenResult: 'eleven' };
function back() {   // true if the app handled it
  if (['intro', 'q', 'roundEnd', 'fluency'].includes(view) && sess) { sess.stopAsk = !sess.stopAsk; render(); return true; }
  const t = BACK[view]; if (!t) return false;
  if (view === 'result' || view === 'elevenResult') sess = null;
  if (view === 'parent' || view === 'lock' || view === 'setup') { pin = ''; setupPin = ''; }
  go(typeof t === 'function' ? t() : t); return true;
}
try { history.replaceState({ gs: 0 }, ''); history.pushState({ gs: 1 }, ''); } catch (e) { /* no history */ }
addEventListener('popstate', () => { if (back()) { try { history.pushState({ gs: 1 }, ''); } catch (e) { /* ignore */ } } else history.back(); });
function render() {
  if (canSpeak) speechSynthesis.cancel();
  $('#app').innerHTML = (SCREENS[view] || SCREENS.who)();
  const f = $('[autofocus]'); if (f) f.focus();
  if (view === 'q' && sess && !sess.done) autoSpeak();
}
const header = (back, title, extra = '') => `<header class="bar">${back ? `<button class="link" data-act="${back}">‹ Back</button>` : '<span></span>'}<span class="title">${title}</span>${extra || '<span></span>'}</header>`;
const starCount = n => `<span class="stars-pill" aria-label="${n} stars"><svg viewBox="0 0 24 24" class="star-ico"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>${n}</span>`;
const triesLeft = k => (S.settings.tries ? Math.max(0, S.settings.tries + (k.extra && k.extra.date === today() ? k.extra.n : 0) - ((k.tries && k.tries.date === today()) ? k.tries.n : 0)) : Infinity);
const rounds = () => ['maths', 'english', S.settings.third];
const countOf = s => Math.max(1, Math.min(30, (S.settings.count || DEFAULTS.count)[s === 'maths' || s === 'english' ? s : 'third'] || 10));
const stopSheet = () => (sess && sess.stopAsk ? `<div class="sheet-back"><div class="sheet" role="dialog" aria-label="Stop?"><h2>Stop this ${sess.eleven ? 'practice' : 'session'}?</h2><p>${sess.eleven ? 'Your answers so far will be saved.' : "It will count as one of today's tries."}</p><button class="btn primary" data-act="stop-no" autofocus>Keep going</button><button class="btn" data-act="stop-yes">Stop</button></div></div>` : '');

const SCREENS = {
  welcome: () => `<main class="center narrow">
      <div class="hero-stickers">${[3, 11, 7].map((i, k) => sticker(i, 'big')).join('')}</div>
      <h1 class="brand">Gold Star</h1>
      <p class="lead">Short sessions of Maths, English and Life skills, from Reception to Year 6. Score enough and you've earned your computer time.</p>
      <button class="btn primary big" data-act="setup">Set up for a grown-up</button>
    </main>`,
  setup: () => `<main class="center narrow">${header('back', '')}
      <h1>${setupPin ? 'Type the PIN again' : 'Choose a 4-digit PIN'}</h1>
      <p class="lead">${setupPin ? 'Just to be sure.' : 'Grown-ups use it to change the rules and see results. Keep it secret from the children!'}</p>
      ${pinPad()}<p class="err">${esc(msg)}</p></main>`,
  who: () => `<main class="center">
      <h1 class="brand small">Gold Star</h1>
      <h2 class="who-q">Who's playing?</h2>
      <div class="kids">${S.kids.map(k => `<button class="kid-tile" data-act="kid" data-id="${k.id}">${sticker(k.avatar, 'big')}<b>${esc(k.name)}</b><small>${YEARS[k.year]}</small></button>`).join('') || '<p class="lead">No children yet. Ask a grown-up to add you.</p>'}</div>
      <button class="link lock" data-act="parent"><svg viewBox="0 0 24 24" class="ico"><path d="M7 10V7a5 5 0 0110 0v3h1a1 1 0 011 1v9a1 1 0 01-1 1H6a1 1 0 01-1-1v-9a1 1 0 011-1h1zm2 0h6V7a3 3 0 00-6 0v3z"/></svg>Grown-ups</button>
    </main>`,
  home: () => {
    const left = triesLeft(kid), rs = rounds(), last = kid.history[0];
    return `<main class="center">${header('back', '', starCount(kid.stars))}
      <div class="me">${sticker(kid.avatar, 'huge')}<h1>Hi ${esc(kid.name)}!</h1>${kid.streak && kid.streak.n > 1 && kid.streak.last >= yesterday() ? `<p class="streak">${kid.streak.n} days in a row</p>` : ''}</div>
      <section class="session-card">
        <h2>Today's session</h2>
        <div class="route">${rs.map((s, i) => `<span class="subj ${s}"><b>${SUBJ[s].mark}</b>${SUBJ[s].name}</span>` + (i < rs.length - 1 ? '<span class="arrow" aria-hidden="true"></span>' : '')).join('')}</div>
        <p>${rs.reduce((a, s) => a + countOf(s), 0)} questions. Score <b>${S.settings.pass}%</b> to earn your computer time.</p>
        ${left > 0 ? `<button class="btn primary big" data-act="start" autofocus>Start</button><p class="small muted">${left === Infinity ? '' : `${left} ${left === 1 ? 'try' : 'tries'} left today`}</p>`
          : `<p class="notice">That's all your tries for today. Come back tomorrow, or ask a grown-up for an extra try.</p>`}
        ${last && last.at && new Date(last.at).toLocaleDateString('en-CA') === today() ? `<p class="small muted">Last try today: ${last.score}% ${last.pass ? '(passed)' : ''}</p>` : ''}
      </section>
      ${S.settings.eleven.on && kid.year >= 4 && ELEVEN.some(p => S.settings.eleven.papers[p]) ? '<button class="btn eleven-btn" data-act="eleven"><b>11+</b> practice</button>' : ''}
      <button class="btn" data-act="collection">My sticker book (${kid.owned.length} of ${CREATURE_COUNT})</button>
    </main>`;
  },
  intro: () => { const s = sess.rounds[sess.r]; return `<main class="center">${header('back', '', '<span></span>').replace('‹ Back', '✕ Stop')}
      <div class="round-intro ${s}"><span class="round-no">Round ${sess.r + 1} of ${sess.rounds.length}</span><span class="big-mark">${SUBJ[s].mark}</span><h1>${SUBJ[s].name}</h1><p>${sess.qs[sess.r].length} questions</p></div>
      <button class="btn primary big" data-act="begin" autofocus>Go!</button></main>${stopSheet()}`; },
  q: () => {
    const s0 = sess.rounds[sess.r], q = sess.qs[sess.r][sess.i], a = sess.answered, marks = sess.marks[sess.r], s = s0 === 'mix' || s0 === 'mock' ? q.subject : s0;
    return `<main class="quiz ${s}">
      <header class="qbar"><button class="stop" data-act="back" aria-label="Stop the session">✕</button><span class="subj ${s}"><b>${SUBJ[s].mark}</b>${s0 === 'mix' ? 'Mixed: ' : s0 === 'mock' ? 'Mock: ' : ''}${SUBJ[s].name}</span>${sess.eleven && sess.eleven.timed ? `<span class="clock" id="clock">${mmss(sess.eleven.deadline - Date.now())}</span>` : ''}
        <div class="chart" aria-label="Question ${sess.i + 1} of ${sess.qs[sess.r].length}">${sess.qs[sess.r].map((_, i) => `<span class="slot ${marks[i] === true ? 'won' : marks[i] === false ? 'miss' : i === sess.i ? 'now' : ''}">${marks[i] === true ? '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>' : ''}</span>`).join('')}</div>
        ${canSpeak ? '<button class="say" data-act="say" aria-label="Read the question aloud"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 00-2.5-4v8a4.5 4.5 0 002.5-4zM14 3.2v2.1a7 7 0 010 13.4v2.1a9 9 0 000-17.6z"/></svg></button>' : '<span></span>'}</header>
      <section class="question ${q.wide ? 'wide' : ''}">
        ${q.visual ? `<div class="visual">${typeof glossify === 'function' ? glossify(q.visual, q.prompt + ' ' + (Array.isArray(q.options) ? q.options.join(' ') : '')) : q.visual}</div>` : ''}
        ${q.review ? `<p class="review-tag">Practising again: ${esc(q.skillName || '')}</p>` : q.stretch ? '<p class="review-tag challenge-tag">Challenge ⭐ <small>a bit harder: a bonus star if you get it</small></p>' : ''}
        <h1 class="prompt">${esc(q.prompt)}</h1>
        ${q.listen && !a ? '<button class="btn primary hear" data-act="say"><svg viewBox="0 0 24 24" class="ico"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 00-2.5-4v8a4.5 4.5 0 002.5-4z"/></svg>Hear the word</button><button class="link" data-act="nohear">Can\'t hear it? Pick from spellings instead</button>' : ''}
        ${answerArea(q, a)}
      </section>
      ${a ? feedback(q, a) : ''}
    </main>${stopSheet()}`;
  },
  roundEnd: () => { const s = sess.rounds[sess.r], [right, total] = sess.res[s]; return `<main class="center">${header('back', '', '<span></span>').replace('‹ Back', '✕ Stop')}
      <div class="round-intro ${s}"><span class="round-no">${SUBJ[s].name} done</span><h1>${right} out of ${total}</h1><div class="chart big">${sess.marks[sess.r].map(m => `<span class="slot ${m ? 'won' : 'miss'}">${m ? '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>' : ''}</span>`).join('')}</div></div>
      ${typeof fluencyLine === 'function' ? fluencyLine() : ''}<button class="btn primary big" data-act="next-round" autofocus>${sess.r + 1 < sess.rounds.length ? `On to ${SUBJ[sess.rounds[sess.r + 1]].name}` : 'See my score'}</button></main>${stopSheet()}`; },
  eleven: () => {
    const papers = ELEVEN.filter(p => S.settings.eleven.papers[p]), choices = papers.length > 1 ? [...papers, 'mock'] : papers, pr = (kid.elevenPrefs = Object.assign({ paper: choices[0], n: 20, timed: false }, kid.elevenPrefs || {}));
    if (!choices.includes(pr.paper)) pr.paper = choices[0];
    const last = p => { const e = (kid.eleven || []).find(x => x.paper === p); return e ? `Last: ${Math.round((100 * e.right) / e.n)}%` : 'Not tried yet'; };
    const mins = Math.round((pr.n * (pr.paper === 'mock' ? papers.reduce((a, p) => a + PACE[p], 0) / papers.length : PACE[pr.paper])) / 60);
    return `<main class="center">${header('back', '11+ practice', starCount(kid.stars))}
      <section class="session-card eleven-card">
        <h2>Choose a paper</h2>
        <div class="papers">${choices.map(p => `<button class="paper ${p} ${pr.paper === p ? 'on' : ''}" data-act="e-paper" data-p="${p}"><b>${SUBJ[p].mark}</b><span>${SUBJ[p].name}</span><small>${last(p)}</small></button>`).join('')}</div>
        <div class="setting"><span>Questions</span><div class="seg">${[10, 20, 40].map(n => `<button class="${pr.n === n ? 'on' : ''}" data-act="e-n" data-n="${n}">${n}</button>`).join('')}</div></div>
        <div class="setting"><span>How</span><div class="seg"><button class="${!pr.timed ? 'on' : ''}" data-act="e-timed" data-v="0">Practice</button><button class="${pr.timed ? 'on' : ''}" data-act="e-timed" data-v="1">Timed, like the exam</button></div></div>
        <p class="small muted">${pr.timed ? `About ${mins} minute${mins === 1 ? '' : 's'} on the clock, at exam pace. Answers and explanations come at the end.` : 'No clock. See the answer and explanation after each question.'}</p>
        <button class="btn primary big" data-act="e-start">Start</button>
      </section></main>`;
  },
  elevenResult: () => {
    const h = sess.entry, byType = {};
    sess.answers.forEach(a => { const t = (byType[a.q.skillName] = byType[a.q.skillName] || [0, 0]); t[1]++; if (a.ok) t[0]++; });
    const wrong = sess.answers.filter(a => !a.ok), show = (q, v, isAns) => (v === undefined ? '<i>not answered</i>' : q.kind === 'pair' ? esc(isAns ? q.answerText : `${q.groups[0][v[0]]} and ${q.groups[1][v[1]]}`) : q.kind === 'two' ? esc(isAns ? q.answerText : v.map(i => q.options[i]).join(' and ')) : q.html ? `<span class="rev-html">${v}</span>` : esc(v)), mm = Math.floor(h.secs / 60), ss = h.secs % 60;
    return `<main class="center">${header('back', '11+ results', starCount(kid.stars))}
      <section class="result-card eleven-res"><p class="small muted">${SUBJ[h.paper].name}${h.timed ? ' · timed' : ''}</p><h1>${h.right} out of ${h.n}</h1>
        <p class="lead">${Math.round((100 * h.right) / h.n)}% in ${mm ? `${mm} min ` : ''}${ss} s${h.timeUp ? '. Time ran out' : h.stopped ? '. Stopped early' : ''}${h.n > h.answered ? ` (${h.n - h.answered} not answered)` : ''}.</p>
        ${sess.earned ? `<p class="small muted">+${sess.earned} star${sess.earned === 1 ? '' : 's'}${sess.newSticker != null ? ' and a new sticker!' : '.'}</p>` : ''}
        <div class="tbl"><table>${Object.entries(byType).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([n, [r, t]]) => `<tr><td>${esc(n)}</td><td><b>${r}/${t}</b></td></tr>`).join('')}</table></div></section>
      ${wrong.length ? `<h2 class="rev-title">Check these</h2>${wrong.map(a => `<article class="review"><p class="rev-q">${esc(a.q.prompt)}</p>${a.q.visual ? `<div class="rev-vis">${a.q.visual}</div>` : ''}${a.q.kind === 'pair' ? `<p class="rev-groups">(${a.q.groups[0].map(esc).join(', ')}) &nbsp; (${a.q.groups[1].map(esc).join(', ')})</p>` : ''}<p>Your answer: ${show(a.q, a.given)}</p><p>Answer: ${show(a.q, a.q.answer, true)}</p>${a.q.explain ? `<p class="small muted">${esc(a.q.explain)}</p>` : ''}</article>`).join('')}` : `<p class="lead">${h.answered ? 'Every one right!' : ''}</p>`}
      <button class="btn primary big" data-act="e-again">Practise again</button></main>`;
  },
  result: () => { const h = sess.entry; return `<main class="center">
      <div class="result ${h.pass ? 'won' : ''}">
        <h1 class="score">${h.score}%</h1>
        <p class="verdict">${h.pass ? "You've earned your computer time!" : h.score >= S.settings.pass - 15 ? `So close! You need ${S.settings.pass}% to pass.` : `Good try! You need ${S.settings.pass}% to pass. Have another go when you're ready.`}</p>
        ${sess.newSticker != null ? `<div class="new-sticker">${sticker(sess.newSticker, 'huge pop')}<p>New sticker: <b>${creature(sess.newSticker).name}</b></p></div>` : ''}
        <div class="proof"><h2>Show a grown-up</h2><p><b>${esc(kid.name)}</b>, ${new Date(h.at).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} at ${new Date(h.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</p>
          <ul>${sess.rounds.map(s => `<li><span>${SUBJ[s].name}</span><b>${h.res[s][0]} / ${h.res[s][1]}</b></li>`).join('')}<li class="tot"><span>Score</span><b>${h.score}% ${h.pass ? 'passed' : `(pass mark ${S.settings.pass}%)`}</b></li></ul>
          <p class="small muted">Took ${Math.max(1, Math.round(h.secs / 60))} minute${Math.max(1, Math.round(h.secs / 60)) === 1 ? '' : 's'}. +${sess.earned} stars.</p></div>
      </div>
      <button class="btn primary big" data-act="done" autofocus>Done</button></main>`; },
  collection: () => `<main class="center">${header('back', 'My sticker book', starCount(kid.stars))}
      <p class="lead">Earn a new sticker for every 20 stars.</p>
      <div class="book">${Array.from({ length: CREATURE_COUNT }, (_, i) => i).map(i => kid.owned.includes(i) ? `<div class="slot-card" title="${creature(i).name}">${sticker(i)}<small>${creature(i).name}</small></div>` : `<div class="slot-card locked"><span class="q">?</span></div>`).join('')}</div>
      ${S.kids.length ? `<p class="small muted">Tap a sticker to make it your picture.</p>` : ''}</main>`,
  lock: () => `<main class="center narrow">${header('back', '')}<h1>Grown-ups only</h1><p class="lead">Type your PIN.</p>${pinPad()}<p class="err">${esc(msg)}</p>
      <details class="small muted forgot"><summary>Forgot the PIN?</summary><p>To start again, clear this site's data in your browser's settings. This deletes all progress.</p></details></main>`,
  parent: () => `<main class="wide-page">${header('back', 'Grown-ups')}
      <nav class="tabs">${[['kids', 'Children'], ['stats', 'Stats'], ['rules', 'Rules']].map(([t, l]) => `<button class="tab ${tab === t || (t === 'stats' && (tab === 'progress' || tab === 'history')) ? 'on' : ''}" data-act="tab" data-t="${t}">${l}</button>`).join('')}</nav>
      ${tab === 'kids' ? kidsTab() : tab === 'rules' ? rulesTab() : statsTab()}</main>`,
  edit: () => { const e = edit; return `<main class="center narrow">${header('back', e.id ? 'Edit child' : 'Add a child')}
      <label class="field">First name<input id="kname" maxlength="20" value="${esc(e.name || '')}" autocomplete="off" autofocus></label>
      <label class="field">School year<select id="kyear">${YEARS.map((y, i) => `<option value="${i}" ${e.year === i ? 'selected' : ''}>${y}</option>`).join('')}</select></label>
      <fieldset class="field"><legend>Pick a sticker</legend><div class="avatars">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<button class="av ${e.avatar === i ? 'on' : ''}" data-act="av" data-i="${i}" aria-label="${creature(i).name}">${sticker(i)}</button>`).join('')}</div></fieldset>
      ${e.id ? `<details class="field"><summary>Different levels per subject</summary><p class="small muted">For a child who is ahead or behind in one subject.</p>${ALL.map(s => `<label class="field inline">${SUBJ[s].name}<select id="lvl-${s}"><option value="">Same as school year</option>${YEARS.map((y, i) => `<option value="${i}" ${e.levels && e.levels[s] === i ? 'selected' : ''}>${y}</option>`).join('')}</select></label>`).join('')}</details>` : ''}
      <button class="btn primary big" data-act="save-kid">${e.id ? 'Save changes' : 'Add child'}</button>
      ${e.id ? `<button class="btn danger" data-act="del-kid">${e.armed ? `Tap again to delete ${esc(e.name)} and all their progress` : 'Delete this child'}</button>` : ''}
      <p class="err">${esc(msg)}</p></main>`; },
};
function pinPad() {
  return `<div class="pin-dots" aria-label="${pin.length} of 4 digits">${[0, 1, 2, 3].map(i => `<span class="${i < pin.length ? 'on' : ''}"></span>`).join('')}</div>
    <div class="pinpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(d => d === '' ? '<span></span>' : `<button class="key" data-act="${d === '⌫' ? 'pin-del' : 'pin'}" data-d="${d}" aria-label="${d === '⌫' ? 'Delete' : d}">${d}</button>`).join('')}</div>`;
}
/* ---------- on-screen number pad (remembered on this device) ---------- */
const padOn = () => { try { return localStorage.getItem('goldstar-pad') === '1'; } catch (e) { return false; } };
function padKey(k) {
  const el = $('#ans'); if (!el) return;
  if (k === '⌫') el.value = el.value.slice(0, -1);
  else if (k === '−') el.value = el.value.startsWith('−') || el.value.startsWith('-') ? el.value.slice(1) : '−' + el.value;
  else if (k === '.' && el.value.endsWith('.')) { if (!el.value.includes('/')) el.value = el.value.slice(0, -1) + '/'; }   // two dots make a fraction line (only one per answer)
  else if (k === '/' && el.value.includes('/')) { /* already a fraction */ }
  else if (el.value.length < 12) el.value += k;
}
document.addEventListener('input', e => { const t = e.target; if (!t || t.id !== 'ans') return; let v = t.value.replace(/\.\./g, '/'); const i = v.indexOf('/'); if (i >= 0) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/\//g, ''); if (v !== t.value) t.value = v; });   // on the phone keyboard too: one fraction line at most
/* ---------- puzzle boards ---------- */
function puz(q) {
  if (!sess.puz || sess.puz.q !== q) sess.puz = q.kind === 'tower' ? { q, pegs: q.start.map(p => p.slice()), held: null, moves: 0 } : { q, ball: q.ball.slice(), blocks: q.blocks.map(b => ({ ...b })), sel: null, moves: 0 };
  return sess.puz;
}
const pegsHtml = (pegs, held, live) => `<div class="pegs ${live ? '' : 'mini'}">${pegs.map((p, i) => `<${live ? 'button' : 'div'} class="peg cap${TOL_CAP[i]} ${held === i ? 'holding' : ''}" ${live ? `data-act="peg" data-p="${i}" aria-label="Peg ${i + 1}, ${p.length} ball${p.length === 1 ? '' : 's'}"` : ''}><span class="pole"></span>${p.map((c, k) => `<span class="ball ${c} ${held === i && k === p.length - 1 ? 'lifted' : ''}" style="--k:${k}"></span>`).join('')}</${live ? 'button' : 'div'}>`).join('')}</div>`;
function towerHtml(q, a) {
  const P = puz(q);
  return `<div class="tol"><div class="tol-play">${pegsHtml(P.pegs, a ? null : P.held, !a)}<p class="moves">Moves: <b>${P.moves}</b> of ${q.limit}</p></div>
    <div class="tol-goal"><span>Make it look like this</span>${pegsHtml(q.goal, null, false)}</div></div>
    ${a ? '' : `<p class="hint">Tap a peg to pick up its top ball, then tap where it should go.</p><button class="link" data-act="giveup">Give up on this one</button>`}`;
}
function towerTap(p) {
  const P = sess.puz, q = P.q;
  if (P.held == null) { if (P.pegs[p].length) { P.held = p; render(); } return; }
  if (P.held === p) { P.held = null; render(); return; }
  if (P.pegs[p].length >= TOL_CAP[p]) { msg = 'That peg is full.'; P.held = null; render(); return; }
  P.pegs[p].push(P.pegs[P.held].pop()); P.held = null; P.moves++;
  if (tolKey(P.pegs) === tolKey(q.goal)) return answer({ solved: true, moves: P.moves });
  if (P.moves >= q.limit) return answer({ solved: false, moves: P.moves });
  render();
}
function slideDirs(q, P) {
  const N = q.N, g = slideOcc(N, P.ball, P.blocks), free = (r, c) => r >= 0 && c >= 0 && r < N && c < N && !g[r][c], out = [];
  if (P.sel === 'ball') { const [r, c] = P.ball; if (free(r - 1, c)) out.push('up'); if (free(r + 1, c)) out.push('down'); if (free(r, c - 1)) out.push('left'); if (free(r, c + 1)) out.push('right'); }
  else if (P.sel != null) { const b = P.blocks[P.sel]; if (b.o === 'h') { if (free(b.r, b.c - 1)) out.push('left'); if (free(b.r, b.c + 2)) out.push('right'); } else { if (free(b.r - 1, b.c)) out.push('up'); if (free(b.r + 2, b.c)) out.push('down'); } }
  return out;
}
const DIRV = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
function slideMove(d) {
  const P = sess.puz, q = P.q;
  if (!slideDirs(q, P).includes(d)) return;
  const [dr, dc] = DIRV[d];
  if (P.sel === 'ball') P.ball = [P.ball[0] + dr, P.ball[1] + dc]; else { const b = P.blocks[P.sel]; b.r += dr; b.c += dc; }
  P.moves++;
  if (P.ball[0] === q.hole[0] && P.ball[1] === q.hole[1]) return answer({ solved: true, moves: P.moves });
  if (P.moves >= q.limit) return answer({ solved: false, moves: P.moves });
  render();
}
function slideCellTap(r, c) {   // tapping the square next to the chosen piece moves it there
  const P = sess.puz; if (P.sel == null) return;
  for (const d of slideDirs(P.q, P)) {
    const [dr, dc] = DIRV[d];
    if (P.sel === 'ball' ? (P.ball[0] + dr === r && P.ball[1] + dc === c) : (() => { const b = P.blocks[P.sel], cells = slideCells(b).map(([y, x]) => [y + dr, x + dc]); return cells.some(([y, x]) => y === r && x === c); })()) { slideMove(d); return; }
  }
}
function slideHtml(q, a) {
  const P = puz(q), N = q.N, dirs = !a ? slideDirs(q, P) : [], cells = [];
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) cells.push(`<button class="cell" data-act="cell" data-r="${r}" data-c="${c}" style="grid-row:${r + 1};grid-column:${c + 1}" tabindex="-1" aria-hidden="true" ${a ? 'disabled' : ''}></button>`);
  const blocks = P.blocks.map((b, i) => `<button class="blk ${b.o} ${P.sel === i ? 'sel' : ''}" data-act="piece" data-i="${i}" style="grid-row:${b.r + 1} / span ${b.o === 'v' ? 2 : 1};grid-column:${b.c + 1} / span ${b.o === 'h' ? 2 : 1}" ${a ? 'disabled' : ''} aria-label="${b.o === 'h' ? 'Sideways block' : 'Up-and-down block'}"></button>`).join('');
  return `<div class="slide-wrap"><div class="slide" style="--n:${N}">${cells.join('')}<span class="hole" style="grid-row:${q.hole[0] + 1};grid-column:${q.hole[1] + 1}"></span>${blocks}<button class="ballpc ${P.sel === 'ball' ? 'sel' : ''}" data-act="piece" data-i="ball" style="grid-row:${P.ball[0] + 1};grid-column:${P.ball[1] + 1}" ${a ? 'disabled' : ''} aria-label="Ball"></button></div>
    ${a ? '' : `<div class="dirs">${[['up', '▲'], ['left', '◀'], ['right', '▶'], ['down', '▼']].map(([d, t]) => `<button class="dir ${d}" data-act="dir" data-d="${d}" ${dirs.includes(d) ? '' : 'disabled'} aria-label="Move ${d}">${t}</button>`).join('')}</div>`}
    <p class="moves">Moves: <b>${P.moves}</b> of ${q.limit}</p></div>
    ${a ? '' : `<p class="hint">${P.sel == null ? 'Tap the ball or a block, then an arrow.' : 'Now tap an arrow (or the square to move into).'}</p><button class="link" data-act="giveup">Give up on this one</button>`}`;
}
function answerArea(q, a) {
  if (q.kind === 'tower') return towerHtml(q, a) + (msg && !a ? `<p class="err">${esc(msg)}</p>` : '');
  if (q.kind === 'slide') return slideHtml(q, a);
  const locked = a ? 'disabled' : '';
  if (q.kind === 'choice') return `<div class="options n${q.options.length} ${q.html ? 'pics' : ''}">${q.options.map((o, i) => { const st = a ? (String(o) === String(q.answer) ? 'right' : String(o) === String(a.given) ? 'wrong' : 'dim') : ''; return `<button class="opt ${st}" data-act="choose" data-i="${i}" ${locked}><span class="key-hint" aria-hidden="true">${q.labels ? q.labels[i] : q.abc ? 'ABCDE'[i] : i + 1}</span>${q.html ? o : esc(o)}</button>`; }).join('')}</div>`;
  if (q.kind === 'pair') {   // one word from each group (A, B, C and X, Y, Z)
    const pk = a ? a.given : sess.pick || [null, null];
    return `<div class="pairs">${q.groups.map((g, gi) => `<div class="pair-col">${g.map((w, i) => { const st = a ? (q.answer[gi] === i ? 'right' : pk[gi] === i ? 'wrong' : 'dim') : pk[gi] === i ? 'on' : ''; return `<button class="opt ${st}" data-act="pk" data-g="${gi}" data-i="${i}" ${locked}><span class="key-hint" aria-hidden="true">${(gi ? 'XYZ' : 'ABC')[i]}</span>${esc(w)}</button>`; }).join('')}</div>`).join('')}</div>${a ? '' : `<button class="btn primary" data-act="pk-check" ${pk[0] != null && pk[1] != null ? '' : 'disabled'}>Check</button>`}`;
  }
  if (q.kind === 'two') {   // two of the five
    const sel = a ? a.given : sess.pick2 || [];
    return `<div class="options n5 two">${q.options.map((w, i) => { const st = a ? (q.answer.includes(i) ? 'right' : sel.includes(i) ? 'wrong' : 'dim') : sel.includes(i) ? 'on' : ''; return `<button class="opt ${st}" data-act="p2" data-i="${i}" ${locked}><span class="key-hint" aria-hidden="true">${'ABCDE'[i]}</span>${esc(w)}</button>`; }).join('')}</div>${a ? '' : `<button class="btn primary" data-act="p2-check" ${sel.length === 2 ? '' : 'disabled'}>Check (pick two)</button>`}`;
  }
  if (q.kind === 'coins') {
    const tray = a ? a.given : sess.tray;
    return `<div class="till"><div class="purse pick">${q.coins.map(c => `<button class="coin-btn" data-act="coin" data-c="${c}" ${locked} aria-label="Add ${money(c)}">${coinSvg(c)}</button>`).join('')}</div>
      <div class="tray" aria-label="Coins paid">${tray.length ? tray.map((c, i) => `<button class="coin-btn" data-act="uncoin" data-i="${i}" ${locked} aria-label="Take back ${money(c)}">${coinSvg(c)}</button>`).join('') : '<span class="muted">Tap coins to pay</span>'}</div>
      ${a ? '' : `<button class="btn primary" data-act="pay" ${tray.length ? '' : 'disabled'}>Pay</button>`}</div>`;
  }
  const unit = q.unit || '', pre = unit === '£' ? '£' : '', post = unit && unit !== '£' ? unit : '';
  const numeric = q.kind === 'number' || /^[−-]?[\d.]+(\/\d+)?$/.test(String(q.answer)), pad = numeric && padOn();
  return `<form class="typed" data-act="submit" onsubmit="return false">${pre ? `<span class="unit">${pre}</span>` : ''}<input id="ans" class="${a ? (a.ok ? 'right' : 'wrong') : ''}" ${pad ? 'inputmode="none" readonly' : q.kind === 'number' ? 'inputmode="decimal"' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" value="${a ? esc(a.given) : ''}" ${a ? 'readonly' : pad ? '' : 'autofocus'}>${post ? `<span class="unit">${esc(post)}</span>` : ''}
    ${a ? '' : '<button class="btn primary" data-act="check">Check</button>'}</form>
    ${!a && numeric ? `<button class="link pad-toggle" data-act="kp-toggle">${pad ? 'Use my own keyboard' : '<b>123</b> Number pad'}</button>` : ''}
    ${!a && numeric && ((kid && kid.year >= 3) || ELEVEN.includes(q.subject)) ? '<p class="dothint">Type <b>.</b> for a decimal point and <b>..</b> for a fraction line (2..3 = 2/3)</p>' : ''}
    ${!a && pad ? `<div class="keypad" role="group" aria-label="Number pad">${['7', '8', '9', '4', '5', '6', '1', '2', '3', '−', '0', '.', '/', '⌫'].map(k => `<button class="kp" data-act="kp" data-k="${k}" aria-label="${k === '⌫' ? 'Delete' : k === '−' ? 'Minus' : k === '/' ? 'Fraction line' : k}">${k}</button>`).join('')}</div>` : ''}`;
}
function feedback(q, a) {
  if (q.kind === 'tower' || q.kind === 'slide') {
    const m = a.given.moves;
    return `<section class="feedback ${a.ok ? 'good' : 'bad'}" role="status">${a.ok ? `<h2>${a.praise}</h2><p>Solved in ${m} move${m === 1 ? '' : 's'}${m > q.min ? `. The fewest possible is ${q.min}.` : ', the fewest possible!'}</p>` : `<h2>Not this time.</h2><p>${a.given.solved ? `Solved, but it took more than ${q.limit} moves.` : `It can be done in ${q.min} moves.`}</p>`}
      <button class="btn primary" data-act="next" autofocus>${sess.i + 1 < sess.qs[sess.r].length ? 'Next question' : 'Finish round'}</button></section>`;
  }
  const ans = q.kind === 'pair' || q.kind === 'two' ? esc(q.answerText) : q.html ? String(q.answer) : q.kind === 'coins' ? money(q.answer) : esc(q.unit === '£' ? `£${Number(q.answer).toFixed(2)}` : q.answer + (q.unit && q.unit !== '£' ? ' ' + q.unit : ''));
  return `<section class="feedback ${a.ok ? 'good' : 'bad'}" role="status">
    ${a.ok ? `<h2>${a.praise}</h2>` : `<h2>Not quite.</h2><p class="right-answer">The answer is <span class="ans">${ans}</span></p>${q.kind === 'coins' ? `<p>You paid ${money(sum(a.given))}.</p>` : ''}`}
    ${!a.ok && q.explain ? `<p class="explain">${esc(q.explain)}</p>` : ''}
    <button class="btn primary" data-act="next" autofocus>${sess.i + 1 < sess.qs[sess.r].length ? 'Next question' : 'Finish round'}</button></section>`;
}
function kidsTab() {
  return `<section class="panel">${S.kids.map(k => { const h = k.history[0]; return `<div class="kid-row">${sticker(k.avatar)}<div class="grow"><b>${esc(k.name)}</b><small>${YEARS[k.year]}${k.levels && Object.values(k.levels).some(v => v != null) ? ' (custom levels)' : ''}. ${h ? `Last session: ${h.score}%${h.pass ? ', passed' : ''}${h.early ? ', stopped early' : ''}` : 'No sessions yet'}</small></div>
      ${S.settings.tries && triesLeft(k) === 0 ? `<button class="btn small" data-act="extra" data-id="${k.id}">Give an extra try</button>` : ''}<button class="btn small" data-act="edit-kid" data-id="${k.id}">Edit</button></div>`; }).join('') || '<p class="muted">No children yet.</p>'}
    <button class="btn primary" data-act="add-kid">Add a child</button></section>`;
}
function rulesTab() {
  const st = S.settings, seg = (key, vals, label) => `<div class="setting"><span>${label}</span><div class="seg">${vals.map(([v, l]) => `<button class="${String(st[key]) === String(v) ? 'on' : ''}" data-act="set" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div></div>`;
  return `<section class="panel">
    ${seg('pass', [[60, '60%'], [70, '70%'], [80, '80%'], [90, '90%'], [100, '100%']], 'Pass mark')}
    <div class="setting"><span>Questions in each round</span><div class="counts">${[['maths', 'Maths'], ['english', 'English'], ['third', 'Third round']].map(([k, l]) => `<div class="count"><small>${l}</small><div class="stepper"><button data-act="cnt" data-k="${k}" data-d="-1" aria-label="Fewer ${l} questions" ${st.count[k] <= 1 ? 'disabled' : ''}>−</button><b>${st.count[k]}</b><button data-act="cnt" data-k="${k}" data-d="1" aria-label="More ${l} questions" ${st.count[k] >= 30 ? 'disabled' : ''}>+</button></div></div>`).join('')}</div></div>
    <div class="setting"><span>Rounds<small class="muted"> (Maths and English are always included)</small></span><span></span></div>
    ${seg('third', [['life', 'Life skills'], ['words', 'Word problems'], ['puzzles', 'Puzzles'], ['mix', 'Mix of all three']], 'Third round')}
    <h3>11+ practice</h3>
    <div class="setting"><span>Show 11+ practice<small class="muted"> (for Years 4 to 6; it doesn't use up tries)</small></span><div class="seg"><button class="${st.eleven.on ? 'on' : ''}" data-act="e-on" data-v="1">On</button><button class="${!st.eleven.on ? 'on' : ''}" data-act="e-on" data-v="0">Off</button></div></div>
    <div class="setting"><span>Papers your area sets</span><div class="seg wrap">${ELEVEN.map(p => `<button class="${st.eleven.papers[p] ? 'on' : ''}" data-act="e-paper-toggle" data-p="${p}">${SUBJ[p].name}</button>`).join('')}</div></div>
    ${seg('fluency', [[0, 'Off'], [5, '5'], [6, '6'], [8, '8'], [10, '10']], 'Timed fluency sprint after Maths (questions)')}
    ${seg('stretch', [[true, 'On'], [false, 'Off']], 'Challenge questions (1 or 2 a round, a little above their year)')}
    ${seg('tries', [[1, '1'], [2, '2'], [3, '3'], [0, 'No limit']], 'Tries per day')}
    ${seg('read', [['auto', 'Up to Year 2'], ['always', 'Always'], ['off', 'Off']], 'Read questions aloud')}
    ${seg('sound', [[true, 'On'], [false, 'Off']], 'Sounds')}
    <div class="setting"><span>PIN</span><button class="btn small" data-act="change-pin">Change PIN</button></div>
    <p class="small muted">Changes apply from the next session. Read-aloud uses this computer's built-in voices${canSpeak ? '' : ', which this browser does not have'}.</p></section>`;
}
// Stats holds two views: Progress (what's secure, what's slipping, reviews, fluency) and History (sessions and scores)
function statsTab() {
  if (tab === 'progress' || tab === 'history') { statSub = tab; tab = 'stats'; }
  return `<div class="subtabs">${[['progress', 'Progress'], ['history', 'History']].map(([v, l]) => `<button class="${statSub === v ? 'on' : ''}" data-act="statsub" data-v="${v}">${l}</button>`).join('')}</div>${statSub === 'history' ? historyTab() : progressTab()}`;
}
function historyTab() {
  const k = S.kids.find(x => x.id === histKid) || S.kids[0];
  if (!k) return '<section class="panel"><p class="muted">No children yet.</p></section>';
  const weak = Object.entries(k.skills).filter(([, v]) => v.n >= 4).map(([id, v]) => ({ id, acc: v.r / v.n, n: v.n, name: v.name })).sort((a, b) => a.acc - b.acc).slice(0, 5).filter(x => x.acc < 0.8);
  return `<section class="panel"><div class="seg kids-seg">${S.kids.map(x => `<button class="${x.id === k.id ? 'on' : ''}" data-act="hist-kid" data-id="${x.id}">${esc(x.name)}</button>`).join('')}</div>
    ${(k.eleven || []).length ? `<h3>11+ practice</h3><div class="tbl"><table><tr><th>When</th><th>Paper</th><th>Score</th><th>Time</th></tr>${k.eleven.slice(0, 40).map(e => `<tr><td>${new Date(e.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td><td>${SUBJ[e.paper].name}${e.timed ? ' (timed)' : ''}</td><td><b>${e.right}/${e.n}</b> ${Math.round((100 * e.right) / e.n)}%${e.stopped ? ' stopped' : e.timeUp ? ' time up' : ''}</td><td>${Math.max(1, Math.round(e.secs / 60))} min</td></tr>`).join('')}</table></div>` : ''}
    ${weak.length ? `<h3>Worth practising</h3><ul class="weak">${weak.map(w => `<li>${esc(w.name || w.id)} <small>${Math.round(w.acc * 100)}% right over ${w.n} questions</small></li>`).join('')}</ul>` : ''}
    <h3>Sessions</h3>${k.history.length ? `<div class="tbl"><table><tr><th>When</th><th>Maths</th><th>English</th><th>Third round</th><th>Score</th><th>Time</th></tr>${k.history.slice(0, 60).map(h => { const third = Object.keys(h.res).find(x => x !== 'maths' && x !== 'english'); return `<tr class="${h.pass ? 'pass' : ''}"><td>${new Date(h.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} ${new Date(h.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</td>${['maths', 'english'].map(s => `<td>${h.res[s] ? `${h.res[s][0]}/${h.res[s][1]}` : '–'}</td>`).join('')}<td>${third ? `${SUBJ[third].name}: ${h.res[third][0]}/${h.res[third][1]}` : '–'}</td><td><b>${h.score}%</b> ${h.pass ? 'passed' : h.early ? 'stopped early' : ''}</td><td>${Math.max(1, Math.round(h.secs / 60))} min</td></tr>`; }).join('')}</table></div>` : '<p class="muted">No sessions yet.</p>'}</section>`;
}

/* ---------- playing ---------- */
function autoSpeak() {
  const q = sess.qs[sess.r][sess.i];
  if (sess.answered) return;
  if (q.listen) { setTimeout(() => speak(q.say, 0.8), 250); return; }
  const mode = S.settings.read;
  if (mode === 'always' || (mode === 'auto' && kid.year <= 2)) {
    const opts = q.kind === 'choice' && !q.html && kid.year <= 1 && q.options.every(o => String(o).length < 30) ? '. ' + q.options.join(', ') + '?' : '';
    setTimeout(() => speak((q.say || q.prompt) + opts), 250);
  }
}
function startSession() {
  const rs = rounds(); if (!rs.length) return;
  const t = today(); kid.tries = kid.tries && kid.tries.date === t ? { date: t, n: kid.tries.n + 1 } : { date: t, n: 1 };
  sess = { rounds: rs, r: 0, i: 0, qs: rs.map(s => makeRound(kid, s, countOf(s))), res: {}, marks: rs.map(() => []), started: Date.now(), tray: [], answered: null };
  rs.forEach(s => (sess.res[s] = [0, 0]));
  S.active = { kid: kid.id, started: sess.started, res: sess.res, planned: sess.qs.reduce((a, q) => a + q.length, 0), last: Date.now() };
  save(); go('intro');
}
function grade(q, given) {
  if (q.kind === 'tower' || q.kind === 'slide') return !!(given && given.solved && given.moves <= q.limit);
  if (q.kind === 'choice') return String(given) === String(q.answer);
  if (q.kind === 'pair') return Array.isArray(given) && given[0] === q.answer[0] && given[1] === q.answer[1];
  if (q.kind === 'two') return Array.isArray(given) && given.length === 2 && [...given].sort((x, y) => x - y).join() === q.answer.join();
  if (q.kind === 'coins') return sum(given) === Number(q.answer);
  const g = String(given).trim();
  if (q.kind === 'text') return g.toLowerCase() === String(q.answer).toLowerCase();
  const clean = x => String(x).replace(/[£,\s]/g, '').replace(/[−–]/g, '-').replace(/(p|cm|mm|m|kg|g|ml|l|°c?|minutes|weeks)$/i, '');
  const val = x => { const t = clean(x), m = /^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(t); if (m) return +m[2] ? +m[1] / +m[2] : NaN; return t === '' || t === '-' ? NaN : Number(t); };   // whole numbers, decimals and fractions (2/3) all count
  const gv = val(g), av = val(q.answer);
  return !isNaN(gv) && !isNaN(av) && Math.abs(gv - av) < 1e-9;
}
function answer(given) {
  if (sess.answered) return;
  const s = sess.rounds[sess.r], q = sess.qs[sess.r][sess.i], ok = grade(q, given);
  sess.answered = { given, ok, praise: pick(PRAISE) };
  sess.res[s][1]++; if (ok) sess.res[s][0]++;
  sess.marks[sess.r][sess.i] = ok;
  const st = (kid.skills[q.skill] = kid.skills[q.skill] || { n: 0, r: 0, name: q.skillName }); st.n++; if (ok) st.r++; st.name = q.skillName; st.last = ((st.last || '') + (ok ? '1' : '0')).slice(-10); if (typeof reviewAfter === 'function') reviewAfter(kid, q, ok); if (q.stretch) { kid.challenge = kid.challenge || { n: 0, r: 0 }; kid.challenge.n++; if (ok) { kid.challenge.r++; sess.bonus = (sess.bonus || 0) + 1; } }
  kid.seen = kid.seen || []; if (q.sig) { kid.seen.push(q.sig); if (kid.seen.length > 2000) kid.seen.splice(0, kid.seen.length - 2000); }
  if (S.active) { S.active.res = sess.res; S.active.last = Date.now(); }
  if (sess.eleven) { sess.answers.push({ q, given, ok }); if (sess.eleven.timed) { save(); SND.click && SND.click(); next(); return; } }
  save();
  (ok ? SND.right : SND.wrong)();
  render();
  if (ok) sess.auto = setTimeout(() => { if (sess && sess.answered && sess.answered.ok) next(); }, 1400);
}
function next() {
  clearTimeout(sess.auto);
  sess.answered = null; sess.tray = []; sess.puz = null; sess.pick = null; sess.pick2 = null; msg = '';
  if (sess.i + 1 < sess.qs[sess.r].length) { sess.i++; render(); return; }
  if (sess.eleven) { finishEleven(); return; }
  if (typeof fluencyStart === 'function' && fluencyStart()) return;   // timed fluency sprint after Maths
  SND.round(); go('roundEnd');
}
/* ---------- 11+ practice ---------- */
let clock = 0;
const mmss = ms => { const t = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
function startEleven() {
  const pr = kid.elevenPrefs, paper = pr.paper, qs0 = makeRound(kid, paper, pr.n);
  const paperOrder = shuffle(ELEVEN), qs = [];
  for (const paper0 of paperOrder) {   // each paper kept together; inside it every type once before any repeats, easier to harder, never the same type twice in a row
    const part = qs0.filter(q => q.subject === paper0), seenN = {}; part.forEach(q => { q._pass = seenN[q.skillName] = (seenN[q.skillName] || 0) + 1; });
    part.sort((x, y) => x._pass - y._pass || (x.level || 2) - (y.level || 2));
    for (let i = 1; i < part.length; i++) if (part[i].skillName === part[i - 1].skillName) { const j = part.findIndex((q, t) => t > i && q.skillName !== part[i - 1].skillName && (!part[i + 1] || t === i + 1 || q.skillName !== part[i + 1].skillName)); if (j > 0) [part[i], part[j]] = [part[j], part[i]]; }
    part.forEach(q => delete q._pass); qs.push(...part);
  }
  if (!qs.length) return;
  const secs = qs.reduce((a, q) => a + (PACE[q.subject] || 60), 0);
  sess = { eleven: { paper, timed: pr.timed, deadline: Date.now() + secs * 1000 }, rounds: [paper], r: 0, i: 0, qs: [qs], res: { [paper]: [0, 0] }, marks: [[]], started: Date.now(), answers: [] };
  primeSpeech(); go('q');
  clearInterval(clock);
  if (pr.timed) clock = setInterval(() => {
    if (!sess || !sess.eleven || !sess.eleven.timed || view === 'elevenResult') { clearInterval(clock); return; }
    const left = sess.eleven.deadline - Date.now(), el = $('#clock'); if (el) { el.textContent = mmss(left); el.classList.toggle('low', left < 60000); }
    if (left <= 0) { sess.eleven.timeUp = true; finishEleven(); }
  }, 500);
}
function giveStars(n) {
  const before = kid.stars; kid.stars += n; sess.newSticker = null;
  if (Math.floor(kid.stars / 20) > Math.floor(before / 20)) { const nxt = Array.from({ length: CREATURE_COUNT }, (_, i) => i).find(i => !kid.owned.includes(i)); if (nxt != null) { kid.owned.push(nxt); sess.newSticker = nxt; } }
}
function finishEleven(stopped) {
  clearInterval(clock); clearTimeout(sess.auto);
  const e = sess.eleven, p = sess.rounds[0], [right, answered] = sess.res[p];
  const entry = { at: sess.started, paper: e.paper, n: sess.qs[0].length, right, answered, secs: Math.round((Date.now() - sess.started) / 1000), timed: e.timed, timeUp: !!e.timeUp, stopped: !!stopped };
  kid.eleven = kid.eleven || []; kid.eleven.unshift(entry); if (kid.eleven.length > 300) kid.eleven.length = 300;
  sess.earned = right; giveStars(right);
  sess.entry = entry; sess.stopAsk = false; save(); SND.round(); go('elevenResult');
}
function finish() {
  const right = sess.rounds.reduce((a, s) => a + sess.res[s][0], 0), total = sess.rounds.reduce((a, s) => a + sess.res[s][1], 0), score = total ? Math.round((100 * right) / total) : 0, pass = score >= S.settings.pass;
  const entry = { at: sess.started, secs: Math.round((Date.now() - sess.started) / 1000), res: sess.res, score, pass };
  kid.history.unshift(entry); if (kid.history.length > 400) kid.history.length = 400;
  const before = kid.stars; sess.earned = right + (pass ? 5 : 0) + (score === 100 ? 5 : 0) + (sess.bonus || 0); kid.stars += sess.earned;
  sess.newSticker = null;
  if (Math.floor(kid.stars / 20) > Math.floor(before / 20)) { const nxt = Array.from({ length: CREATURE_COUNT }, (_, i) => i).find(i => !kid.owned.includes(i)); if (nxt != null) { kid.owned.push(nxt); sess.newSticker = nxt; } }
  if (pass) { const t = today(); kid.streak = kid.streak && kid.streak.last === t ? kid.streak : { n: kid.streak && kid.streak.last === yesterday() ? kid.streak.n + 1 : 1, last: t }; }
  sess.entry = entry; S.active = null; save();
  if (pass) { SND.win(); confetti(); }
  go('result');
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const x = c.getContext('2d'), W = (c.width = innerWidth), H = (c.height = innerHeight), cols = ['#FFC83D', '#2F80ED', '#8E5CF7', '#F5A524', '#2EBD85', '#FF7A59'];
  const ps = Array.from({ length: 140 }, () => ({ x: Math.random() * W, y: -20 - Math.random() * H * 0.5, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 4, r: Math.random() * 6, c: pick(cols), s: 6 + Math.random() * 6, a: Math.random() * 6 }));
  let t0 = performance.now();
  (function step(t) { x.clearRect(0, 0, W, H); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.a += 0.1; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }); if (t - t0 < 3200) requestAnimationFrame(step); else c.remove(); })(t0);
}

/* ---------- PIN ---------- */
function pinDigit(d) {
  if (pin.length >= 4) return;
  pin += d; msg = ''; render();
  if (pin.length < 4) return;
  setTimeout(() => {
    if (view === 'setup') {
      if (!setupPin) { setupPin = pin; pin = ''; render(); return; }
      if (pin === setupPin) { S.pin = hashPin(pin); save(); pin = ''; setupPin = ''; if (pinNext === 'change') { pinNext = null; tab = 'rules'; go('parent'); } else { edit = { name: '', year: 2, avatar: 0 }; go('edit'); } return; }
      setupPin = ''; pin = ''; msg = "Those didn't match. Choose a PIN again."; render(); return;
    }
    if (view === 'lock') { if (hashPin(pin) === S.pin) { pin = ''; go('parent'); } else { pin = ''; msg = 'That PIN is not right.'; render(); } }
  }, 160);
}

/* ---------- taps and keys ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const a = b.dataset.act;
  if (a === 'back') back();
  else if (a === 'stop-no') { sess.stopAsk = false; render(); }
  else if (a === 'stop-yes') { if (canSpeak) speechSynthesis.cancel(); if (sess && sess.eleven) { finishEleven(true); return; } recordEarly(); sess = null; go('home'); }
  else if (a === 'eleven') { go('eleven'); }
  else if (a === 'e-paper') { kid.elevenPrefs.paper = b.dataset.p; save(); render(); }
  else if (a === 'e-n') { kid.elevenPrefs.n = +b.dataset.n; save(); render(); }
  else if (a === 'e-timed') { kid.elevenPrefs.timed = b.dataset.v === '1'; save(); render(); }
  else if (a === 'e-start') startEleven();
  else if (a === 'e-again') { sess = null; go('eleven'); }
  else if (a === 'e-on') { S.settings.eleven.on = b.dataset.v === '1'; save(); render(); }
  else if (a === 'e-paper-toggle') { const p = b.dataset.p, on = S.settings.eleven.papers; if (on[p] && ELEVEN.filter(x => on[x]).length === 1) return; on[p] = !on[p]; save(); render(); }
  else if (a === 'nohear') { const q = sess.qs[sess.r][sess.i]; Object.assign(q, { kind: 'choice', options: q.choiceOptions, listen: false, prompt: 'Which word is spelled correctly?' }); sess.qs.forEach(r => r.forEach(x => { if (x.listen && x !== q) Object.assign(x, { kind: 'choice', options: x.choiceOptions, listen: false, prompt: 'Which word is spelled correctly?' }); })); render(); }
  else if (a === 'peg') towerTap(+b.dataset.p);
  else if (a === 'piece') { sess.puz.sel = b.dataset.i === 'ball' ? 'ball' : +b.dataset.i; render(); }
  else if (a === 'cell') slideCellTap(+b.dataset.r, +b.dataset.c);
  else if (a === 'dir') slideMove(b.dataset.d);
  else if (a === 'giveup') answer({ solved: false, moves: sess.puz ? sess.puz.moves : 0 });
  else if (a === 'setup') { pin = ''; setupPin = ''; go('setup'); }
  else if (a === 'welcome-back') go(S.pin ? 'parent' : 'welcome');
  else if (a === 'pin') pinDigit(b.dataset.d);
  else if (a === 'pin-del') { pin = pin.slice(0, -1); render(); }
  else if (a === 'kid') { kid = S.kids.find(k => k.id === b.dataset.id); go('home'); }
  else if (a === 'who') { kid = null; go('who'); }
  else if (a === 'home') go('home');
  else if (a === 'start') { primeSpeech(); startSession(); }
  else if (a === 'begin') { primeSpeech(); go('q'); }
  else if (a === 'say') { const q = sess && sess.qs[sess.r][sess.i]; if (q) speak(q.listen ? q.say : (q.say || q.prompt), q.listen ? 0.8 : undefined); }
  else if (a === 'choose') { const q = sess.qs[sess.r][sess.i]; answer(q.options[+b.dataset.i]); }
  else if (a === 'kp') padKey(b.dataset.k);
  else if (a === 'kp-toggle') { const v = ($('#ans') || {}).value || ''; try { localStorage.setItem('goldstar-pad', padOn() ? '0' : '1'); } catch (e) { /* ignore */ } render(); const el = $('#ans'); if (el) { el.value = v; if (!padOn()) el.focus(); } }
  else if (a === 'pk') { const p = sess.pick || (sess.pick = [null, null]); p[+b.dataset.g] = +b.dataset.i; render(); }
  else if (a === 'pk-check') { if (sess.pick && sess.pick[0] != null && sess.pick[1] != null) answer(sess.pick.slice()); }
  else if (a === 'p2') { const s2 = sess.pick2 || (sess.pick2 = []), i = +b.dataset.i, k = s2.indexOf(i); if (k >= 0) s2.splice(k, 1); else { if (s2.length === 2) s2.shift(); s2.push(i); } render(); }
  else if (a === 'p2-check') { if (sess.pick2 && sess.pick2.length === 2) answer(sess.pick2.slice()); }
  else if (a === 'check') { const v = ($('#ans') || {}).value || ''; if (v.trim()) answer(v); }
  else if (a === 'coin') { sess.tray.push(+b.dataset.c); sess.tray.sort((x, y) => y - x); render(); }
  else if (a === 'uncoin') { sess.tray.splice(+b.dataset.i, 1); render(); }
  else if (a === 'pay') answer(sess.tray.slice());
  else if (a === 'next') next();
  else if (a === 'next-round') { if (sess.r + 1 < sess.rounds.length) { sess.r++; sess.i = 0; go('intro'); } else finish(); }
  else if (a === 'done') { sess = null; go('home'); }
  else if (a === 'collection') go('collection');
  else if (a === 'parent') { pin = ''; go('lock'); }
  else if (a === 'lock-out') { pin = ''; go('who'); }
  else if (a === 'tab') { tab = b.dataset.t; render(); }
  else if (a === 'statsub') { statSub = b.dataset.v; render(); }
  else if (a === 'hist-kid') { histKid = b.dataset.id; render(); }
  else if (a === 'cnt') { const k = b.dataset.k; S.settings.count[k] = Math.max(1, Math.min(30, S.settings.count[k] + +b.dataset.d)); save(); render(); }
  else if (a === 'set') { const k = b.dataset.k, v = b.dataset.v; S.settings[k] = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v; save(); render(); }
  else if (a === 'round-toggle') { const s = b.dataset.s; if (S.settings.rounds[s] && rounds().length === 1) return; S.settings.rounds[s] = !S.settings.rounds[s]; save(); render(); }
  else if (a === 'change-pin') { pin = ''; setupPin = ''; pinNext = 'change'; go('setup'); }
  else if (a === 'add-kid') { edit = { name: '', year: 2, avatar: S.kids.length % 8 }; go('edit'); }
  else if (a === 'edit-kid') { const k = S.kids.find(x => x.id === b.dataset.id); edit = { ...k, levels: { ...(k.levels || {}) } }; go('edit'); }
  else if (a === 'av') { edit.name = $('#kname').value; edit.year = +$('#kyear').value; edit.avatar = +b.dataset.i; render(); }
  else if (a === 'parent-back') go(S.kids.length ? 'parent' : 'edit');
  else if (a === 'save-kid') {
    const name = $('#kname').value.trim(); if (!name) { msg = 'Type a first name.'; render(); return; }
    const year = +$('#kyear').value, levels = {};
    ALL.forEach(s => { const el = $('#lvl-' + s); if (el && el.value !== '') levels[s] = +el.value; });
    if (edit.id) { const k = S.kids.find(x => x.id === edit.id); Object.assign(k, { name, year, avatar: edit.avatar, levels }); if (!k.owned.includes(edit.avatar)) k.owned.unshift(edit.avatar); }
    else S.kids.push({ id: 'k' + Date.now().toString(36), name, year, avatar: edit.avatar, levels: {}, stars: 0, owned: [edit.avatar], skills: {}, history: [], streak: null, tries: null });
    save(); edit = null; tab = 'kids'; go('parent');
  }
  else if (a === 'del-kid') { if (!edit.armed) { edit.armed = true; edit.name = $('#kname').value || edit.name; render(); return; } S.kids = S.kids.filter(x => x.id !== edit.id); save(); edit = null; go('parent'); }
  else if (a === 'extra') { const k = S.kids.find(x => x.id === b.dataset.id); const t = today(); k.extra = k.extra && k.extra.date === t ? { date: t, n: k.extra.n + 1 } : { date: t, n: 1 }; save(); render(); }
});
document.addEventListener('click', e => {   // in the sticker book, tap one of your stickers to make it your picture
  const card = e.target.closest('.book .slot-card:not(.locked)'); if (!card || view !== 'collection') return;
  const i = [...document.querySelectorAll('.book .slot-card')].indexOf(card); if (kid.owned.includes(i)) { kid.avatar = i; save(); go('home'); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (sess && sess.stopAsk) { sess.stopAsk = false; render(); } else back(); return; }
  if (view === 'q' && sess && !sess.stopAsk) {
    const q = sess.qs[sess.r][sess.i];
    if (q.kind === 'slide' && !sess.answered && e.key.startsWith('Arrow')) { e.preventDefault(); const d = e.key.slice(5).toLowerCase(); if (!sess.puz.sel) { sess.puz.sel = 'ball'; } slideMove(d); return; }
    if (q.kind === 'tower' && !sess.answered && /^[1-3]$/.test(e.key)) { e.preventDefault(); towerTap(+e.key - 1); return; }
    if (!sess.answered && q.kind === 'choice' && /^[1-5]$/.test(e.key) && +e.key <= q.options.length && e.target.tagName !== 'INPUT') { e.preventDefault(); answer(q.options[+e.key - 1]); return; }
    if (!sess.answered && q.kind === 'choice' && q.abc && /^[a-e]$/i.test(e.key) && 'abcde'.indexOf(e.key.toLowerCase()) < q.options.length) { e.preventDefault(); answer(q.options['abcde'.indexOf(e.key.toLowerCase())]); return; }
    if (!sess.answered && q.kind === 'choice' && q.labels && q.labels.map(x => x.toLowerCase()).includes(e.key.toLowerCase())) { e.preventDefault(); answer(q.options[q.labels.map(x => x.toLowerCase()).indexOf(e.key.toLowerCase())]); return; }
    if (!sess.answered && q.kind === 'pair' && /^[abcxyz]$/i.test(e.key)) { e.preventDefault(); const k = e.key.toLowerCase(), p = sess.pick || (sess.pick = [null, null]); if ('abc'.includes(k)) p[0] = 'abc'.indexOf(k); else p[1] = 'xyz'.indexOf(k); render(); return; }
    if (!sess.answered && q.kind === 'two' && /^[a-e]$/i.test(e.key)) { e.preventDefault(); const i = 'abcde'.indexOf(e.key.toLowerCase()), s2 = sess.pick2 || (sess.pick2 = []), k = s2.indexOf(i); if (k >= 0) s2.splice(k, 1); else { if (s2.length === 2) s2.shift(); s2.push(i); } render(); return; }
    if (!sess.answered && e.key === 'Enter' && q.kind === 'pair' && sess.pick && sess.pick[0] != null && sess.pick[1] != null) { e.preventDefault(); answer(sess.pick.slice()); return; }
    if (!sess.answered && e.key === 'Enter' && q.kind === 'two' && sess.pick2 && sess.pick2.length === 2) { e.preventDefault(); answer(sess.pick2.slice()); return; }
    if (e.key === 'Enter') { e.preventDefault(); if (sess.answered) next(); else if (q.kind === 'number' || q.kind === 'text') { const v = ($('#ans') || {}).value || ''; if (v.trim()) answer(v); } else if (q.kind === 'coins' && sess.tray.length) answer(sess.tray.slice()); return; }
  }
  if ((view === 'lock' || view === 'setup') && /^[0-9]$/.test(e.key)) { pinDigit(e.key); return; }
  if ((view === 'lock' || view === 'setup') && e.key === 'Backspace') { pin = pin.slice(0, -1); render(); }
});
render();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) navigator.serviceWorker.register('sw.js').catch(() => {});
