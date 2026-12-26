/* Gold Star: a session of Maths, English and Life questions. Score enough and you've earned your computer time. */
const KEY = 'goldstar-v1';
const SUBJ = { maths: { name: 'Maths', mark: '+−' }, english: { name: 'English', mark: 'Aa' }, life: { name: 'Life skills', mark: '£' } };
const ORDER = ['maths', 'english', 'life'];
const DEFAULTS = { perRound: 10, pass: 80, rounds: { maths: true, english: true, life: true }, tries: 3, read: 'auto', sound: true };
const PRAISE = ['Brilliant!', 'Well done!', 'Super!', 'Spot on!', 'Fantastic!', 'You got it!', 'Great work!', 'Yes!'];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const today = () => new Date().toLocaleDateString('en-CA');
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toLocaleDateString('en-CA'); };
const hashPin = p => { let h = 2166136261; for (const c of 'goldstar:' + p) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };   // a simple lock against little fingers, not a bank vault

/* ---------- saved data ---------- */
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) { s.settings = Object.assign({}, DEFAULTS, s.settings); s.settings.rounds = Object.assign({}, DEFAULTS.rounds, s.settings.rounds); return s; } } catch (e) { /* start fresh */ }
  return { v: 1, pin: null, settings: JSON.parse(JSON.stringify(DEFAULTS)), kids: [], active: null };
}
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked */ } }
// A session left unfinished (closed or refreshed) still counts as a try, and shows in the history as stopped early.
if (S.active) {
  const k = S.kids.find(x => x.id === S.active.kid);
  if (k) {
    const r = S.active.res, right = ORDER.reduce((a, s) => a + (r[s] ? r[s][0] : 0), 0), total = ORDER.reduce((a, s) => a + (r[s] ? r[s][1] : 0), 0);
    k.history.unshift({ at: S.active.started, secs: Math.round(((S.active.last || S.active.started) - S.active.started) / 1000), res: r, score: total ? Math.round((100 * right) / S.active.planned) : 0, pass: false, early: true });
  }
  S.active = null; save();
}

/* ---------- read aloud and sounds ---------- */
const canSpeak = 'speechSynthesis' in window;
let voice = null;
function pickVoice() { if (!canSpeak) return; const vs = speechSynthesis.getVoices(); voice = vs.find(v => /en-GB/i.test(v.lang) && /female|Libby|Sonia|Serena|Kate|Martha/i.test(v.name)) || vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null; }
if (canSpeak) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speakable(t) {
  return String(t).replace(/<[^>]+>/g, ' ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/\+/g, ' plus ').replace(/ = \?/g, ' equals what?').replace(/=/g, ' equals ')
    .replace(/_{2,}/g, ' blank ').replace(/\?\//g, 'what over ').replace(/£(\d+)\.(\d\d)/g, '$1 pounds $2').replace(/(\d)p\b/g, '$1 pence').replace(/°C/g, ' degrees').replace(/cm²/g, ' square centimetres').replace(/cm³/g, ' cubic centimetres');
}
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
  const lvl = Math.max(0, Math.min(6, (k.levels && k.levels[subject] != null) ? k.levels[subject] : k.year));
  const now = CURRICULUM[subject][lvl].map(s => ({ s, w: s.weight })), before = lvl > 0 ? CURRICULUM[subject][lvl - 1].map(s => ({ s, w: s.weight * 0.3 })) : [];   // some revision of last year
  return now.concat(before).map(x => { const st = k.skills[x.s.id]; const acc = st && st.n >= 3 ? st.r / st.n : null; return { s: x.s, w: x.w * (acc === null ? 1.2 : 1 + 1.8 * (1 - acc)) }; });   // weaker skills come up more
}
function makeRound(k, subject, n) {
  const pool = skillsFor(k, subject), out = [], used = {}, seen = new Set();
  for (let guard = 0; out.length < n && guard < n * 40; guard++) {
    let r = Math.random() * pool.reduce((a, x) => a + x.w, 0), pickd = pool[0];
    for (const x of pool) { r -= x.w; if (r <= 0) { pickd = x; break; } }
    const id = pickd.s.id;
    if ((used[id] || 0) >= Math.max(2, Math.ceil(n / 4))) continue;
    if (out.length && out[out.length - 1].skill === id && pool.length > 2) continue;
    let q; try { q = pickd.s.gen(); } catch (e) { continue; }
    const sig = q.prompt + '|' + (q.visual || '') + '|' + q.answer;
    if (seen.has(sig)) continue;
    // Spelling: sometimes listen and type, when the device can speak
    if (q.word && canSpeak && voice && k.year >= 1 && Math.random() < 0.4) q = { ...q, kind: 'text', prompt: 'Listen, then type the word.', say: `${q.word}.`, options: null, listen: true };
    seen.add(sig); used[id] = (used[id] || 0) + 1; out.push({ ...q, skill: id, skillName: pickd.s.name });
  }
  return out;
}

/* ---------- screens ---------- */
let view = S.pin ? 'who' : 'welcome', kid = null, sess = null, pin = '', pinNext = null, tab = 'kids', edit = null, histKid = null, setupPin = '', msg = '';
const go = v => { view = v; msg = ''; render(); };
function render() {
  if (canSpeak) speechSynthesis.cancel();
  $('#app').innerHTML = (SCREENS[view] || SCREENS.who)();
  const f = $('[autofocus]'); if (f) f.focus();
  if (view === 'q' && sess && !sess.done) autoSpeak();
}
const header = (back, title, extra = '') => `<header class="bar">${back ? `<button class="link" data-act="${back}">‹ Back</button>` : '<span></span>'}<span class="title">${title}</span>${extra || '<span></span>'}</header>`;
const starCount = n => `<span class="stars-pill" aria-label="${n} stars"><svg viewBox="0 0 24 24" class="star-ico"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>${n}</span>`;
const triesLeft = k => (S.settings.tries ? Math.max(0, S.settings.tries + (k.extra && k.extra.date === today() ? k.extra.n : 0) - ((k.tries && k.tries.date === today()) ? k.tries.n : 0)) : Infinity);
const rounds = () => ORDER.filter(s => S.settings.rounds[s]);

const SCREENS = {
  welcome: () => `<main class="center narrow">
      <div class="hero-stickers">${[3, 11, 7].map((i, k) => sticker(i, 'big')).join('')}</div>
      <h1 class="brand">Gold Star</h1>
      <p class="lead">Short sessions of Maths, English and Life skills, from Reception to Year 6. Score enough and you've earned your computer time.</p>
      <button class="btn primary big" data-act="setup">Set up for a grown-up</button>
    </main>`,
  setup: () => `<main class="center narrow">${header('welcome-back', '')}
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
    return `<main class="center">${header('who', '', starCount(kid.stars))}
      <div class="me">${sticker(kid.avatar, 'huge')}<h1>Hi ${esc(kid.name)}!</h1>${kid.streak && kid.streak.n > 1 && kid.streak.last >= yesterday() ? `<p class="streak">${kid.streak.n} days in a row</p>` : ''}</div>
      <section class="session-card">
        <h2>Today's session</h2>
        <div class="route">${rs.map((s, i) => `<span class="subj ${s}"><b>${SUBJ[s].mark}</b>${SUBJ[s].name}</span>${i < rs.length - 1 ? '<span class="arrow" aria-hidden="true"></span>' : ''}`).join('')}</div>
        <p>${rs.length * S.settings.perRound} questions. Score <b>${S.settings.pass}%</b> to earn your computer time.</p>
        ${left > 0 ? `<button class="btn primary big" data-act="start" autofocus>Start</button><p class="small muted">${left === Infinity ? '' : `${left} ${left === 1 ? 'try' : 'tries'} left today`}</p>`
          : `<p class="notice">That's all your tries for today. Come back tomorrow, or ask a grown-up for an extra try.</p>`}
        ${last && last.at && new Date(last.at).toLocaleDateString('en-CA') === today() ? `<p class="small muted">Last try today: ${last.score}% ${last.pass ? '(passed)' : ''}</p>` : ''}
      </section>
      <button class="btn" data-act="collection">My sticker book (${kid.owned.length} of ${CREATURE_COUNT})</button>
    </main>`;
  },
  intro: () => { const s = sess.rounds[sess.r]; return `<main class="center">${header('', '')}
      <div class="round-intro ${s}"><span class="round-no">Round ${sess.r + 1} of ${sess.rounds.length}</span><span class="big-mark">${SUBJ[s].mark}</span><h1>${SUBJ[s].name}</h1><p>${sess.qs[sess.r].length} questions</p></div>
      <button class="btn primary big" data-act="begin" autofocus>Go!</button></main>`; },
  q: () => {
    const s = sess.rounds[sess.r], q = sess.qs[sess.r][sess.i], a = sess.answered, marks = sess.marks[sess.r];
    return `<main class="quiz ${s}">
      <header class="qbar"><span class="subj ${s}"><b>${SUBJ[s].mark}</b>${SUBJ[s].name}</span>
        <div class="chart" aria-label="Question ${sess.i + 1} of ${sess.qs[sess.r].length}">${sess.qs[sess.r].map((_, i) => `<span class="slot ${marks[i] === true ? 'won' : marks[i] === false ? 'miss' : i === sess.i ? 'now' : ''}">${marks[i] === true ? '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>' : ''}</span>`).join('')}</div>
        ${canSpeak ? '<button class="say" data-act="say" aria-label="Read the question aloud"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 00-2.5-4v8a4.5 4.5 0 002.5-4zM14 3.2v2.1a7 7 0 010 13.4v2.1a9 9 0 000-17.6z"/></svg></button>' : '<span></span>'}</header>
      <section class="question ${q.wide ? 'wide' : ''}">
        ${q.visual ? `<div class="visual">${q.visual}</div>` : ''}
        <h1 class="prompt">${esc(q.prompt)}</h1>
        ${q.listen ? '<button class="btn" data-act="say">Hear the word again</button>' : ''}
        ${answerArea(q, a)}
      </section>
      ${a ? feedback(q, a) : ''}
    </main>`;
  },
  roundEnd: () => { const s = sess.rounds[sess.r], [right, total] = sess.res[s]; return `<main class="center">${header('', '')}
      <div class="round-intro ${s}"><span class="round-no">${SUBJ[s].name} done</span><h1>${right} out of ${total}</h1><div class="chart big">${sess.marks[sess.r].map(m => `<span class="slot ${m ? 'won' : 'miss'}">${m ? '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>' : ''}</span>`).join('')}</div></div>
      <button class="btn primary big" data-act="next-round" autofocus>${sess.r + 1 < sess.rounds.length ? `On to ${SUBJ[sess.rounds[sess.r + 1]].name}` : 'See my score'}</button></main>`; },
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
  collection: () => `<main class="center">${header('home', 'My sticker book', starCount(kid.stars))}
      <p class="lead">Earn a new sticker for every 20 stars.</p>
      <div class="book">${Array.from({ length: CREATURE_COUNT }, (_, i) => i).map(i => kid.owned.includes(i) ? `<div class="slot-card" title="${creature(i).name}">${sticker(i)}<small>${creature(i).name}</small></div>` : `<div class="slot-card locked"><span class="q">?</span></div>`).join('')}</div>
      ${S.kids.length ? `<p class="small muted">Tap a sticker to make it your picture.</p>` : ''}</main>`,
  lock: () => `<main class="center narrow">${header('who', '')}<h1>Grown-ups only</h1><p class="lead">Type your PIN.</p>${pinPad()}<p class="err">${esc(msg)}</p>
      <details class="small muted forgot"><summary>Forgot the PIN?</summary><p>To start again, clear this site's data in your browser's settings. This deletes all progress.</p></details></main>`,
  parent: () => `<main class="wide-page">${header('', 'Grown-ups', '<button class="link" data-act="lock-out">Lock</button>')}
      <nav class="tabs">${[['kids', 'Children'], ['rules', 'Rules'], ['history', 'History']].map(([t, l]) => `<button class="tab ${tab === t ? 'on' : ''}" data-act="tab" data-t="${t}">${l}</button>`).join('')}</nav>
      ${tab === 'kids' ? kidsTab() : tab === 'rules' ? rulesTab() : historyTab()}</main>`,
  edit: () => { const e = edit; return `<main class="center narrow">${header('parent-back', e.id ? 'Edit child' : 'Add a child')}
      <label class="field">First name<input id="kname" maxlength="20" value="${esc(e.name || '')}" autocomplete="off" autofocus></label>
      <label class="field">School year<select id="kyear">${YEARS.map((y, i) => `<option value="${i}" ${e.year === i ? 'selected' : ''}>${y}</option>`).join('')}</select></label>
      <fieldset class="field"><legend>Pick a sticker</legend><div class="avatars">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<button class="av ${e.avatar === i ? 'on' : ''}" data-act="av" data-i="${i}" aria-label="${creature(i).name}">${sticker(i)}</button>`).join('')}</div></fieldset>
      ${e.id ? `<details class="field"><summary>Different levels per subject</summary><p class="small muted">For a child who is ahead or behind in one subject.</p>${ORDER.map(s => `<label class="field inline">${SUBJ[s].name}<select id="lvl-${s}"><option value="">Same as school year</option>${YEARS.map((y, i) => `<option value="${i}" ${e.levels && e.levels[s] === i ? 'selected' : ''}>${y}</option>`).join('')}</select></label>`).join('')}</details>` : ''}
      <button class="btn primary big" data-act="save-kid">${e.id ? 'Save changes' : 'Add child'}</button>
      ${e.id ? `<button class="btn danger" data-act="del-kid">${e.armed ? `Tap again to delete ${esc(e.name)} and all their progress` : 'Delete this child'}</button>` : ''}
      <p class="err">${esc(msg)}</p></main>`; },
};
function pinPad() {
  return `<div class="pin-dots" aria-label="${pin.length} of 4 digits">${[0, 1, 2, 3].map(i => `<span class="${i < pin.length ? 'on' : ''}"></span>`).join('')}</div>
    <div class="pinpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(d => d === '' ? '<span></span>' : `<button class="key" data-act="${d === '⌫' ? 'pin-del' : 'pin'}" data-d="${d}" aria-label="${d === '⌫' ? 'Delete' : d}">${d}</button>`).join('')}</div>`;
}
function answerArea(q, a) {
  const locked = a ? 'disabled' : '';
  if (q.kind === 'choice') return `<div class="options n${q.options.length} ${q.html ? 'pics' : ''}">${q.options.map((o, i) => { const st = a ? (String(o) === String(q.answer) ? 'right' : String(o) === String(a.given) ? 'wrong' : 'dim') : ''; return `<button class="opt ${st}" data-act="choose" data-i="${i}" ${locked}><span class="key-hint" aria-hidden="true">${i + 1}</span>${q.html ? o : esc(o)}</button>`; }).join('')}</div>`;
  if (q.kind === 'coins') {
    const tray = a ? a.given : sess.tray;
    return `<div class="till"><div class="purse pick">${q.coins.map(c => `<button class="coin-btn" data-act="coin" data-c="${c}" ${locked} aria-label="Add ${money(c)}">${coinSvg(c)}</button>`).join('')}</div>
      <div class="tray" aria-label="Coins paid">${tray.length ? tray.map((c, i) => `<button class="coin-btn" data-act="uncoin" data-i="${i}" ${locked} aria-label="Take back ${money(c)}">${coinSvg(c)}</button>`).join('') : '<span class="muted">Tap coins to pay</span>'}</div>
      ${a ? '' : `<button class="btn primary" data-act="pay" ${tray.length ? '' : 'disabled'}>Pay</button>`}</div>`;
  }
  const unit = q.unit || '', pre = unit === '£' ? '£' : '', post = unit && unit !== '£' ? unit : '';
  return `<form class="typed" data-act="submit" onsubmit="return false">${pre ? `<span class="unit">${pre}</span>` : ''}<input id="ans" class="${a ? (a.ok ? 'right' : 'wrong') : ''}" ${q.kind === 'number' ? 'inputmode="decimal"' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" value="${a ? esc(a.given) : ''}" ${a ? 'readonly' : 'autofocus'}>${post ? `<span class="unit">${esc(post)}</span>` : ''}
    ${a ? '' : '<button class="btn primary" data-act="check">Check</button>'}</form>`;
}
function feedback(q, a) {
  const ans = q.html ? String(q.answer) : q.kind === 'coins' ? money(q.answer) : esc(q.unit === '£' ? `£${Number(q.answer).toFixed(2)}` : q.answer + (q.unit && q.unit !== '£' ? ' ' + q.unit : ''));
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
    ${seg('perRound', [[5, '5'], [8, '8'], [10, '10'], [15, '15']], 'Questions per round')}
    <div class="setting"><span>Rounds</span><div class="seg">${ORDER.map(s => `<button class="${st.rounds[s] ? 'on' : ''}" data-act="round-toggle" data-s="${s}">${SUBJ[s].name}</button>`).join('')}</div></div>
    ${seg('tries', [[1, '1'], [2, '2'], [3, '3'], [0, 'No limit']], 'Tries per day')}
    ${seg('read', [['auto', 'Up to Year 2'], ['always', 'Always'], ['off', 'Off']], 'Read questions aloud')}
    ${seg('sound', [[true, 'On'], [false, 'Off']], 'Sounds')}
    <div class="setting"><span>PIN</span><button class="btn small" data-act="change-pin">Change PIN</button></div>
    <p class="small muted">Changes apply from the next session. Read-aloud uses this computer's built-in voices${canSpeak ? '' : ', which this browser does not have'}.</p></section>`;
}
function historyTab() {
  const k = S.kids.find(x => x.id === histKid) || S.kids[0];
  if (!k) return '<section class="panel"><p class="muted">No children yet.</p></section>';
  const weak = Object.entries(k.skills).filter(([, v]) => v.n >= 4).map(([id, v]) => ({ id, acc: v.r / v.n, n: v.n, name: v.name })).sort((a, b) => a.acc - b.acc).slice(0, 5).filter(x => x.acc < 0.8);
  return `<section class="panel"><div class="seg kids-seg">${S.kids.map(x => `<button class="${x.id === k.id ? 'on' : ''}" data-act="hist-kid" data-id="${x.id}">${esc(x.name)}</button>`).join('')}</div>
    ${weak.length ? `<h3>Worth practising</h3><ul class="weak">${weak.map(w => `<li>${esc(w.name || w.id)} <small>${Math.round(w.acc * 100)}% right over ${w.n} questions</small></li>`).join('')}</ul>` : ''}
    <h3>Sessions</h3>${k.history.length ? `<div class="tbl"><table><tr><th>When</th><th>Maths</th><th>English</th><th>Life</th><th>Score</th><th>Time</th></tr>${k.history.slice(0, 60).map(h => `<tr class="${h.pass ? 'pass' : ''}"><td>${new Date(h.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} ${new Date(h.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</td>${ORDER.map(s => `<td>${h.res[s] ? `${h.res[s][0]}/${h.res[s][1]}` : '–'}</td>`).join('')}<td><b>${h.score}%</b> ${h.pass ? 'passed' : h.early ? 'stopped early' : ''}</td><td>${Math.max(1, Math.round(h.secs / 60))} min</td></tr>`).join('')}</table></div>` : '<p class="muted">No sessions yet.</p>'}</section>`;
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
  sess = { rounds: rs, r: 0, i: 0, qs: rs.map(s => makeRound(kid, s, S.settings.perRound)), res: {}, marks: rs.map(() => []), started: Date.now(), tray: [], answered: null };
  rs.forEach(s => (sess.res[s] = [0, 0]));
  S.active = { kid: kid.id, started: sess.started, res: sess.res, planned: sess.qs.reduce((a, q) => a + q.length, 0), last: Date.now() };
  save(); go('intro');
}
function grade(q, given) {
  if (q.kind === 'choice') return String(given) === String(q.answer);
  if (q.kind === 'coins') return sum(given) === Number(q.answer);
  const g = String(given).trim();
  if (q.kind === 'text') return g.toLowerCase() === String(q.answer).toLowerCase();
  const n = g.replace(/[£,\s]/g, '').replace(/[−–]/g, '-').replace(/(p|cm|mm|m|kg|g|ml|l|°c?|minutes|weeks)$/i, '');
  return n !== '' && !isNaN(Number(n)) && Math.abs(Number(n) - Number(q.answer)) < 1e-9;
}
function answer(given) {
  if (sess.answered) return;
  const s = sess.rounds[sess.r], q = sess.qs[sess.r][sess.i], ok = grade(q, given);
  sess.answered = { given, ok, praise: pick(PRAISE) };
  sess.res[s][1]++; if (ok) sess.res[s][0]++;
  sess.marks[sess.r][sess.i] = ok;
  const st = (kid.skills[q.skill] = kid.skills[q.skill] || { n: 0, r: 0, name: q.skillName }); st.n++; if (ok) st.r++; st.name = q.skillName;
  if (S.active) { S.active.res = sess.res; S.active.last = Date.now(); }
  save();
  (ok ? SND.right : SND.wrong)();
  render();
  if (ok) sess.auto = setTimeout(() => { if (sess && sess.answered && sess.answered.ok) next(); }, 1400);
}
function next() {
  clearTimeout(sess.auto);
  sess.answered = null; sess.tray = [];
  if (sess.i + 1 < sess.qs[sess.r].length) { sess.i++; render(); return; }
  SND.round(); go('roundEnd');
}
function finish() {
  const right = sess.rounds.reduce((a, s) => a + sess.res[s][0], 0), total = sess.rounds.reduce((a, s) => a + sess.res[s][1], 0), score = total ? Math.round((100 * right) / total) : 0, pass = score >= S.settings.pass;
  const entry = { at: sess.started, secs: Math.round((Date.now() - sess.started) / 1000), res: sess.res, score, pass };
  kid.history.unshift(entry); if (kid.history.length > 400) kid.history.length = 400;
  const before = kid.stars; sess.earned = right + (pass ? 5 : 0) + (score === 100 ? 5 : 0); kid.stars += sess.earned;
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
  if (a === 'setup') { pin = ''; setupPin = ''; go('setup'); }
  else if (a === 'welcome-back') go(S.pin ? 'parent' : 'welcome');
  else if (a === 'pin') pinDigit(b.dataset.d);
  else if (a === 'pin-del') { pin = pin.slice(0, -1); render(); }
  else if (a === 'kid') { kid = S.kids.find(k => k.id === b.dataset.id); go('home'); }
  else if (a === 'who') { kid = null; go('who'); }
  else if (a === 'home') go('home');
  else if (a === 'start') startSession();
  else if (a === 'begin') { go('q'); }
  else if (a === 'say') { const q = sess && sess.qs[sess.r][sess.i]; if (q) speak(q.listen ? q.say : (q.say || q.prompt), q.listen ? 0.8 : undefined); }
  else if (a === 'choose') { const q = sess.qs[sess.r][sess.i]; answer(q.options[+b.dataset.i]); }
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
  else if (a === 'hist-kid') { histKid = b.dataset.id; render(); }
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
    ORDER.forEach(s => { const el = $('#lvl-' + s); if (el && el.value !== '') levels[s] = +el.value; });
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
  if (view === 'q' && sess) {
    const q = sess.qs[sess.r][sess.i];
    if (!sess.answered && q.kind === 'choice' && /^[1-4]$/.test(e.key) && +e.key <= q.options.length && e.target.tagName !== 'INPUT') { e.preventDefault(); answer(q.options[+e.key - 1]); return; }
    if (e.key === 'Enter') { e.preventDefault(); if (sess.answered) next(); else if (q.kind === 'number' || q.kind === 'text') { const v = ($('#ans') || {}).value || ''; if (v.trim()) answer(v); } else if (q.kind === 'coins' && sess.tray.length) answer(sess.tray.slice()); return; }
  }
  if ((view === 'lock' || view === 'setup') && /^[0-9]$/.test(e.key)) { pinDigit(e.key); return; }
  if ((view === 'lock' || view === 'setup') && e.key === 'Backspace') { pin = pin.slice(0, -1); render(); }
});
render();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) navigator.serviceWorker.register('sw.js').catch(() => {});
