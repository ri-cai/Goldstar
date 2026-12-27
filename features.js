// Gold Star learning features (loaded after app.js):
//  1. Spaced review of skills: a missed skill comes back after 1, 3 and 7 days as a fresh question (new numbers or story).
//  2. Fairer multiple choice: no wild wrong options (a 1 among answers in the thousands), and plain number questions in
//     the study rounds are typed instead of picked. Spelling: easy words are typed; only tricky words stay multiple choice.
//  3. A timed fluency sprint after the Maths round (5 to 10 questions, set by a grown-up).
//  4. Tap-to-define words in reading passages.
//  5. The grown-ups' Progress view.
if (S.settings && S.settings.fluency === undefined) S.settings.fluency = 5;   // default: a 5-question sprint
if (S.settings && S.settings.stretch === undefined) S.settings.stretch = true;   // default: challenge questions on
const SKILL_BY_ID = {};
for (const [subj, years] of Object.entries(CURRICULUM)) years.forEach((list, y) => list.forEach(s => (SKILL_BY_ID[s.id] = { s, subject: subj, year: y })));
const DAY = 86400000, REVIEW_GAPS = [1, 3, 7];
/* ---------- 1. spaced review of skills ---------- */
function reviewAfter(k, q, ok) {
  if (!q || !q.skill || q.kind === 'tower' || q.kind === 'slide' || q.stretch) return;   // a missed challenge is above their year, so it isn't queued for review
  const R = (k.reviews = k.reviews || {}), r = R[q.skill], now = Date.now();
  if (!ok) { R[q.skill] = { stage: 0, due: now + DAY * REVIEW_GAPS[0], name: q.skillName, lastSig: q.sig, missed: ((r && r.missed) || 0) + 1 }; return; }
  if (r && r.due <= now) { r.stage++; if (r.stage >= REVIEW_GAPS.length) delete R[q.skill]; else { r.due = now + DAY * REVIEW_GAPS[r.stage]; r.lastSig = q.sig; } }
}
function reviewQuestions(k, subject, n, seen, old) {
  const R = k.reviews || {}, now = Date.now(), max = Math.max(1, Math.ceil(n / 4)), out = [];
  const due = Object.entries(R).filter(([id, r]) => r.due <= now && SKILL_BY_ID[id] && SKILL_BY_ID[id].subject === subject).sort((a, b) => a[1].due - b[1].due).slice(0, max);
  for (const [id, r] of due) {
    const sk = SKILL_BY_ID[id].s; let q = null;
    for (let t = 0; t < 20; t++) { const c = sk.gen(); if (!c) continue; const sg = sigOf(c); q = c; if (sg !== r.lastSig && !seen.has(sg) && !old.has(sg)) break; }   // the same skill, but a different question
    if (!q) continue;
    if (typeof afterGen === 'function') q = afterGen(q, k, subject);
    out.push({ ...q, skill: id, skillName: sk.name, sig: sigOf(q), subject, review: true });
  }
  return out;
}
/* ---------- 2. fairer multiple choice, typed answers, spelling ---------- */
const NUMOPT = /^([£€]?)(−?-?\d+(?:\.\d+)?)(\s?(?:[a-z%°²³]+\.?)?)$/i;
const numParse = s => { const m = NUMOPT.exec(String(s).trim()); if (!m) return null; return { pre: m[1], v: Number(m[2].replace('−', '-')), post: m[3] || '', dec: (m[2].split('.')[1] || '').length }; };
function tidyOptions(q) {
  if (q.kind !== 'choice' || !Array.isArray(q.options) || q.html) return q;
  const A = numParse(q.answer); if (!A || Math.abs(A.v) < 8) return q;
  const P = q.options.map(numParse); if (P.some(x => !x)) return q;
  const fmt = v => A.pre + (A.dec ? v.toFixed(A.dec) : String(Math.round(v))).replace(/^-/, '−') + A.post;
  const far = p => p.v === 0 || Math.sign(p.v) !== Math.sign(A.v) || Math.abs(p.v / A.v) > 9 || Math.abs(p.v / A.v) < 1 / 9;   // ×10 slips stay; wild outliers go
  if (!P.some(far)) return q;
  const unit = A.dec ? 10 ** -A.dec : Math.abs(A.v) >= 1000 && A.v % 100 === 0 ? 100 : Math.abs(A.v) >= 100 && A.v % 10 === 0 ? 10 : 1, digits = String(Math.abs(Math.round(A.v))), swapped = digits.length > 1 ? Number(digits.slice(0, -2) + digits.slice(-1) + digits.slice(-2, -1)) * Math.sign(A.v) : null;
  const cands = [1, -1, 2, -2, 10, -10, 3, -3, 5, -5, 9, -9, 11, -11].map(d => A.v + d * unit).concat(swapped && swapped !== A.v ? [swapped] : []).filter(v => Math.sign(v) === Math.sign(A.v) && v !== 0 && !far({ v }));   // a replacement must be a near miss itself
  const used = new Set(q.options.map(String)); const opts = q.options.map(String).map((o, i) => { if (!far(P[i])) return o; const v = cands.find(c => !used.has(fmt(c)) && fmt(c) !== String(q.answer)); if (v === undefined) return o; used.add(fmt(v)); return fmt(v); });
  return { ...q, options: opts };
}
const SELECT = /^(Which|Who|Is it|What type|What kind)|estimate|closest|best|most|least|largest|smallest|bigger|biggest|greater|odd one|nearest|round/i;
function toTyped(q) {
  if (q.kind !== 'choice' || q.html || !Array.isArray(q.options) || SELECT.test(q.prompt)) return q;
  const A = numParse(q.answer); if (!A || !q.options.every(o => numParse(o))) return q;
  const unit = A.pre === '£' ? '£' : (A.post.trim() || q.unit || '');
  return { ...q, kind: 'number', answer: A.v, unit, options: undefined };
}
// Words children commonly misspell (National Curriculum statutory lists and common exception words): these stay as
// "which is spelled correctly?"; easier words are typed after hearing them.
const TRICKY = new Set(('accident accidentally actual actually address although answer appear arrive believe bicycle breath breathe build busy business calendar caught centre century certain circle complete consider continue decide describe different difficult disappear early earth eight eighth enough exercise experience experiment extreme famous favourite february forward forwards fruit grammar group guard guide heard heart height history imagine important increase interest island knowledge learn length library material medicine mention minute natural naughty notice occasion occasionally often opposite ordinary particular peculiar perhaps popular position possess possession possible potatoes pressure probably promise purpose quarter question recent regular reign remember sentence separate special straight strange strength suppose surprise therefore though thought through various weight woman women accommodate accompany according achieve aggressive amateur ancient apparent appreciate attached available average awkward bargain bruise category cemetery committee communicate community competition conscience conscious controversy convenience correspond criticise curiosity definite desperate determined develop dictionary disastrous embarrass environment equip equipped equipment especially exaggerate excellent existence explanation familiar foreign forty frequently government guarantee harass hindrance identity immediate immediately individual interfere interrupt language leisure lightning marvellous mischievous muscle necessary neighbour nuisance occupy occur opportunity parliament persuade physical prejudice privilege profession programme pronunciation queue recognise recommend relevant restaurant rhyme rhythm sacrifice secretary shoulder signature sincere sincerely soldier stomach sufficient suggest symbol system temperature thorough twelfth variety vegetable vehicle yacht because friend people their there could would should beautiful christmas every great busy again laugh water whole sugar money climb parents clothes').split(' '));
const isTricky = w => TRICKY.has(String(w).toLowerCase()) || String(w).length >= 9;
const STUDY = ['maths', 'english', 'life', 'words', 'puzzles'];
function afterGen(q, k, subject) {
  if (!q) return q;
  let x = tidyOptions(typeof polishQ === 'function' ? polishQ(q) : q);
  if (STUDY.includes(subject) && !x.word) x = toTyped(x);
  return x;
}
/* ---------- 3. the fluency sprint ---------- */
const flCount = () => (S.settings.fluency === undefined ? 5 : Number(S.settings.fluency));
const flSecs = y => (y <= 1 ? 12 : y <= 3 ? 10 : 6);
function flQuestion(y) {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), t = (a, b) => [`${a} × ${b}`, a * b], d = (a, b) => [`${a * b} ÷ ${a}`, b];
  if (y === 0) { const a = r(1, 5), b = r(0, 5); return Math.random() < 0.6 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]; }
  if (y === 1) { const k = r(0, 3); if (k === 0) { const a = r(1, 9); return [`${a} + ? = 10`, 10 - a]; } if (k === 1) { const a = r(1, 10); return [`double ${a}`, 2 * a]; } const a = r(2, 12), b = r(1, 8); return k === 2 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]; }
  if (y === 2) { const k = r(0, 3); if (k <= 1) return t(pick([2, 5, 10]), r(1, 12)); if (k === 2) return d(pick([2, 5, 10]), r(1, 12)); const a = r(4, 20) * 2; return [`half of ${a}`, a / 2]; }
  if (y === 3) { const k = r(0, 3); if (k <= 1) return t(pick([2, 3, 4, 5, 8, 10]), r(2, 12)); if (k === 2) return d(pick([3, 4, 8]), r(2, 12)); const a = r(21, 89), b = r(2, 9); return [`${a} + ${b}`, a + b]; }
  if (y === 4) return Math.random() < 0.75 ? t(r(2, 12), r(2, 12)) : d(r(2, 12), r(2, 12));
  if (y === 5) { const k = r(0, 3); if (k <= 1) return t(r(3, 12), r(3, 12)); if (k === 2) return d(r(3, 12), r(3, 12)); const a = r(2, 12); return [`${a}²`, a * a]; }
  const k = r(0, 4); if (k === 0) return t(r(4, 12), r(4, 12)); if (k === 1) return d(r(4, 12), r(4, 12)); if (k === 2) { const a = r(2, 9) * 10; return [`10% of ${a * 10}`, a]; } if (k === 3) { const a = r(2, 9) * 4; return [`¾ of ${a}`, (3 * a) / 4]; } const a = r(11, 99) / 10; return [`${a} × 10`, Math.round(a * 100) / 10];
}
let flTimer = 0;
function fluencyStart() {
  if (!sess || sess.eleven || sess.flDone || sess.rounds[sess.r] !== 'maths' || flCount() <= 0) return false;
  const y = Math.max(0, Math.min(6, (kid.levels && kid.levels.maths != null) ? kid.levels.maths : kid.year)), seen = new Set(), qs = [];
  for (let t = 0; qs.length < flCount() && t < 200; t++) { const [p, a] = flQuestion(y); if (!seen.has(p)) { seen.add(p); qs.push({ p, a }); } }
  sess.fl = { y, qs, i: 0, right: 0, marks: [], started: Date.now(), qStart: 0, secs: flSecs(y) }; go('fluency'); flBegin(); return true;
}
function flBegin() { clearInterval(flTimer); const f = sess.fl; f.qStart = Date.now(); render(); const inp = $('#flans'); if (inp) inp.focus();
  flTimer = setInterval(() => { if (!sess || !sess.fl || view !== 'fluency') { clearInterval(flTimer); return; } const left = f.secs * 1000 - (Date.now() - f.qStart), bar = $('#flbar'); if (bar) bar.style.width = Math.max(0, (100 * left) / (f.secs * 1000)) + '%'; if (left <= 0) flMark(false); }, 100); }
function flMark(ok) { const f = sess.fl; if (!f || f.busy || f.marks.length > f.i) return; f.busy = true; f.marks.push(ok); if (ok) { f.right++; SND.right && SND.right(); } else SND.wrong && SND.wrong();
  f.lastWrong = ok ? null : f.qs[f.i];
  if (f.i + 1 < f.qs.length) { f.i++; f.busy = false; flBegin(); return; }   // straight on to the next question, so nothing typed goes astray
  clearInterval(flTimer); const secs = Math.round((Date.now() - f.started) / 1000); kid.fluency = kid.fluency || []; kid.fluency.unshift({ at: Date.now(), y: f.y, n: f.qs.length, right: f.right, secs }); if (kid.fluency.length > 100) kid.fluency.length = 100; sess.flResult = { right: f.right, n: f.qs.length, secs }; sess.flDone = true; save(); SND.round && SND.round(); go('roundEnd'); }
function flTyped(v) { const f = sess.fl; if (!f) return; const want = f.qs[f.i].a; if (String(v).trim() !== '' && Number(String(v).replace('−', '-')) === want) flMark(true); }
SCREENS.fluency = () => { const f = sess.fl, q = f.qs[f.i];
  return `<main class="center">${header('back', '', '<span></span>').replace('‹ Back', '✕ Stop')}
    <div class="round-intro maths"><span class="round-no">Fluency sprint: ${f.i + 1} of ${f.qs.length}</span>${f.lastWrong ? `<p class="fl-was">That one was ${esc(f.lastWrong.p)} = ${f.lastWrong.a}</p>` : ''}<h1 class="fl-q" id="flq">${esc(q.p)}</h1>
    <div class="fl-bar"><span id="flbar" style="width:100%"></span></div>
    <input id="flans" class="fl-ans" inputmode="numeric" autocomplete="off" aria-label="Your answer" ${padOn() ? 'readonly' : ''}>
    ${padOn() ? `<div class="keypad">${['7', '8', '9', '4', '5', '6', '1', '2', '3', '−', '0', '⌫'].map(k => `<button class="kp" data-act="fl-kp" data-k="${k}">${k}</button>`).join('')}</div>` : ''}
    <p class="small muted">${f.secs} seconds each. Type the answer: it is marked as soon as it’s right. Press Enter to skip.</p>
    <div class="chart">${f.qs.map((_, i) => `<span class="slot ${f.marks[i] === true ? 'won' : f.marks[i] === false ? 'miss' : i === f.i ? 'now' : ''}"></span>`).join('')}</div></div></main>${stopSheet()}`; };
const fluencyLine = () => (sess && sess.flResult && sess.rounds[sess.r] === 'maths' ? `<p class="fl-result">Fluency sprint: <b>${sess.flResult.right} out of ${sess.flResult.n}</b> in ${sess.flResult.secs} seconds</p>` : '');
document.addEventListener('input', e => { if (e.target && e.target.id === 'flans' && view === 'fluency') flTyped(e.target.value); });
document.addEventListener('keydown', e => { if (view === 'fluency' && e.key === 'Enter') { e.preventDefault(); flMark(false); } });
/* ---------- 4. tap-to-define words in passages ---------- */
const GLOSSARY = { aching: 'hurting with a dull pain', apprentice: 'a young person learning a skill or trade from an expert', archaeologists: 'people who study the past by digging up old objects', arithmetic: 'working with numbers: adding, taking away, multiplying and dividing', battered: 'damaged by being hit again and again', beaming: 'smiling widely and happily', bicarbonate: 'a white powder used in baking that fizzes when mixed with vinegar', bleaching: 'turning white or pale', blazed: 'burned brightly and fiercely', canvases: 'pieces of strong cloth that artists paint on', celsius: 'a scale for measuring temperature: water freezes at 0 and boils at 100', compression: 'being squeezed or pressed together', compulsory: 'something you must do; it is required', concentrate: 'to focus all your attention on something', condensation: 'water vapour turning back into tiny drops of liquid as it cools', constantly: 'all the time, without stopping', councillor: 'a person elected to help run a town or city', crooked: 'bent or twisted, not straight', crouched: 'bent down low with knees bent', deserted: 'empty, with nobody there', diarists: 'people who keep diaries', discarding: 'throwing away or getting rid of', discipline: 'keeping rules and order', drifted: 'moved slowly, carried along by air or water', earthquakes: 'sudden, violent shaking of the ground', erupted: 'burst out suddenly', eruption: 'a volcano bursting out lava, ash and gas', eruptions: 'times when a volcano bursts out lava, ash and gas', evaporation: 'liquid turning into vapour (a gas) as it warms up', firebreaks: 'gaps cleared to stop a fire spreading', fleeces: 'soft, warm jackets made from a fluffy fabric', flickered: 'shone or moved unsteadily', flippers: 'flat limbs used for swimming', fossils: 'the remains or shapes of ancient living things, kept in rock', geological: 'to do with rocks and how the Earth is made', glittering: 'sparkling brightly', grasslands: 'large areas of land covered with grass', groaned: 'made a long, low sound of pain or complaint', grumbles: 'complains in a low, cross voice', grumbling: 'complaining in a low, cross voice', hesitated: 'paused because you were unsure', hibernaculum: 'a safe place where an animal sleeps through the winter', hibernate: 'to sleep through the winter', hibernating: 'sleeping through the winter', hibernation: 'a long sleep through the winter', historians: 'people who study history', honeycomb: 'wax cells made by bees to store honey', households: 'the people who live together in each home', huddle: 'to crowd close together', impatient: 'not willing to wait calmly', independently: 'on your own, without help', invaders: 'people who enter a place by force', jagged: 'with rough, sharp points', landfill: 'a place where rubbish is buried', larvae: 'young insects before they change into adults', loaves: 'more than one loaf of bread', marquee: 'a large tent used for events', microscopic: 'so small it can only be seen with a microscope', molten: 'melted by great heat', murmur: 'a low, soft sound of voices', nectar: 'a sweet liquid made by flowers', nocturnal: 'active at night', organisers: 'people who plan and run an event', peered: 'looked closely, as if trying to see better', perched: 'sat on the edge or top of something', pollen: 'a fine powder made by flowers, needed to make seeds', pollination: 'moving pollen from flower to flower so that seeds can form', polyps: 'tiny sea animals that build coral', precipitation: 'water falling from clouds as rain, snow, sleet or hail', prickly: 'covered in sharp points', prised: 'forced open with a tool', propped: 'leaning against something for support', rebuilt: 'built again', recognised: 'knew someone or something from before', recycled: 'made into something new instead of being thrown away', refillable: 'able to be filled again', reptile: 'a cold-blooded animal with scaly skin, such as a snake or lizard', restless: 'unable to keep still or calm', rummage: 'to search untidily through things', scarce: 'in short supply; hard to find', scarlet: 'bright red', scuttling: 'running with short, quick steps', seedlings: 'young plants grown from seeds', shimmered: 'shone with a soft, wavering light', shrugged: 'lifted the shoulders to show you don’t know or don’t mind', signatures: 'people’s names written in their own handwriting', skeletons: 'the frames of bones inside bodies', slates: 'thin, flat pieces of rock that Victorian children wrote on', snuffling: 'sniffing noisily', soared: 'flew high in the air', spines: 'sharp spikes', starve: 'to suffer or die from lack of food', stowaway: 'someone who hides on a ship or plane to travel secretly', streaks: 'long, thin lines or marks', supporters: 'people who back a team or an idea', survives: 'stays alive', suspension: 'hanging from cables (a suspension bridge hangs from cables)', swirls: 'twisting, spiral shapes', tarnished: 'dull and discoloured, no longer shiny', transpiration: 'plants giving off water vapour through their leaves', treacherous: 'very dangerous, especially to walk or travel on', trembling: 'shaking slightly', vapour: 'a gas, such as steam', victorian: 'from the time when Queen Victoria ruled (1837 to 1901)', vinegar: 'a sour liquid used in cooking', violently: 'with great force', volcanologists: 'scientists who study volcanoes', waddled: 'walked with short steps, swaying from side to side', wedged: 'squeezed tightly into a space', zigzag: 'a line that turns sharply one way and then the other', preserved: 'kept in its original state', abandoned: 'left behind and no longer used', fragile: 'easily broken', ancient: 'very old; from long ago', enormous: 'very large', reluctant: 'not wanting to do something', cautious: 'careful to avoid danger', determined: 'not giving up, however hard it gets', magnificent: 'very impressive and beautiful', mysterious: 'strange and hard to explain', pharaohs: 'the kings of ancient Egypt', pyramids: 'huge stone buildings with triangular sides, used as tombs', applause: 'clapping to show you enjoyed something', emergent: 'sticking up above the rest', canopy: 'the thick top layer of leaves in a forest', understorey: 'the shady layer of plants below the canopy', habitats: 'the natural homes of plants and animals', habitat: 'the natural home of a plant or animal', orbit: 'the curved path of a planet or moon around something', gravity: 'the force that pulls things towards each other', migration: 'a long journey animals make every year', predators: 'animals that hunt other animals', patented: 'officially registered an invention so others cannot copy it', erosion: 'the slow wearing away of land', glacier: 'a huge, slow-moving river of ice', decades: 'periods of ten years', limped: 'moved slowly and unevenly, as if hurt', endangered: 'at risk of dying out', species: 'a group of living things of the same kind', welfare: 'health and happiness', radioactivity: 'energy given off by certain substances', elements: 'the simplest substances, such as gold or oxygen', beckoned: 'waved someone towards you', clumsy: 'not careful or skilful with your hands', tweezers: 'a small tool for picking up tiny things', camouflage: 'colours or patterns that help something blend in', astronomer: 'a scientist who studies stars and planets', comet: 'a ball of ice and dust that travels around the Sun, with a glowing tail', statistics: 'facts shown as numbers', wards: 'rooms in a hospital with beds for patients', respectable: 'thought of as good and proper', profession: 'a job that needs special training', brambles: 'prickly bushes, such as blackberry bushes', echoed: 'bounced back as a repeated sound', astonishing: 'very surprising; amazing', atmosphere: 'the layer of gases around the Earth', logging: 'cutting down trees for wood', exhibition: 'a public show of objects or art', marvelled: 'was filled with wonder', cyberbullying: 'bullying that happens online', critics: 'people who point out problems with something', shattered: 'broke into many pieces', splinter: 'a tiny sharp piece broken off something', velvet: 'a soft, smooth fabric', lantern: 'a lamp with a case around the flame or bulb', thrive: 'to do well and grow strong', petition: 'a letter signed by many people asking for a change', volunteers: 'people who help without being paid', smothered: 'covered thickly', prune: 'to cut back branches so a plant grows well', ferment: 'to change slowly, helped by tiny living things', equator: 'the imaginary line around the middle of the Earth', moulds: 'shaped containers that liquids set in', fascinated: 'very interested', gliders: 'aircraft without engines', cautiously: 'carefully, to avoid danger', abandoned: 'left behind and no longer used', fragile: 'easily broken', reluctant: 'not wanting to do something', gobbled: 'ate quickly and greedily', floated: 'drifted gently in the air or on water', gust: 'a sudden rush of wind', curled: 'rolled up in a round shape', tombola: 'a game where you pick a ticket to win a prize', pebbles: 'small, smooth stones', lemmings: 'small furry animals that live in cold northern places', shoots: 'new parts of a plant just starting to grow', cheeky: 'a little bit naughty in a funny way', shivering: 'shaking with cold or fear', thirsty: 'needing a drink', nutrients: 'the goodness that living things need to grow', vanished: 'disappeared suddenly', whiskers: 'long stiff hairs on an animal’s face', chugged: 'moved slowly, with a steady engine noise', guided: 'showed the way', whirred: 'made a soft, buzzing, spinning sound', workshop: 'a room where things are made or mended', smashed: 'broke into pieces with force', silently: 'without making any sound', invaded: 'entered a place by force to take it over', emperor: 'the ruler of an empire', temples: 'buildings for worship', forts: 'strong buildings for soldiers to defend', trembled: 'shook slightly, often from fear', grinned: 'smiled widely', pounding: 'beating hard and fast', slightest: 'smallest', staircase: 'a set of stairs', narrow: 'not wide', effort: 'trying hard', spiral: 'winding round and round like a spring', harbour: 'a sheltered place where boats are kept', sincerely: 'honestly and truly (used to end a formal letter)', consider: 'to think carefully about', creaking: 'making a squeaky, groaning sound', wildebeest: 'large African antelopes that travel in huge herds', plains: 'large areas of flat land', despite: 'even though there is', scramble: 'to climb or move quickly using hands and feet', distances: 'how far apart places are', council: 'the group of people who run a town', tonnes: 'units of weight; one tonne is 1,000 kg', pollution: 'harmful things that make air, water or land dirty', disappointment: 'sadness when something hoped for doesn’t happen', mobbed: 'crowded around excitedly', mathematician: 'an expert in maths', scrambled: 'mixed up so it can’t be understood', ignored: 'took no notice of', gathered: 'collected together', villagers: 'people who live in a village', addressed: 'written with someone’s name and address', hesitated: 'paused because you were unsure', billions: 'thousands of millions', rolling: 'turning over and over', blanket: 'a large warm cover', puddle: 'a small pool of rainwater', wellies: 'rubber boots for wet weather', suddenly: 'quickly and without warning', basket: 'a container woven from strips of material', bounced: 'sprang back after hitting something', faded: 'slowly became quieter or less bright', polar: 'near the North or South Pole' };
const GLOSS_RE = new RegExp('\\b(' + Object.keys(GLOSSARY).sort((a, b) => b.length - a.length).join('|') + ')\\b', 'i');
function glossify(html, skipText) {   // words that appear in the question or its options are left plain, so a definition never gives an answer away
  if (!/<article/.test(html)) return html;
  const skip = String(skipText || '').toLowerCase(), used = new Set(Object.keys(GLOSSARY).filter(w => new RegExp('\\b' + w + '\\b').test(skip))); let count = 0;
  return String(html).split(/(<[^>]+>)/).map(part => { if (part.startsWith('<') || count >= 10) return part;
    let out = '', rest = part, m;
    while (count < 10 && (m = GLOSS_RE.exec(rest))) { const w = m[1], key = w.toLowerCase(); out += rest.slice(0, m.index); if (used.has(key)) out += w; else { used.add(key); count++; out += `<button type="button" class="gloss" data-act="gloss" data-def="${esc(GLOSSARY[key])}">${w}</button>`; } rest = rest.slice(m.index + w.length); }
    return out + rest; }).join('');
}
function closeGloss() { document.querySelectorAll('.gloss-pop').forEach(x => x.remove()); }
document.addEventListener('click', e => {
  const g = e.target.closest && e.target.closest('.gloss');
  if (g) { e.preventDefault(); e.stopPropagation(); const open = g.dataset.open === '1'; closeGloss(); document.querySelectorAll('.gloss').forEach(x => (x.dataset.open = '')); if (open) return; g.dataset.open = '1';
    const pop = document.createElement('div'); pop.className = 'gloss-pop'; pop.setAttribute('role', 'tooltip'); pop.innerHTML = `<b>${esc(g.textContent)}</b>: ${esc(g.dataset.def)}`; document.body.appendChild(pop);
    const r = g.getBoundingClientRect(), w = Math.min(280, innerWidth - 24); pop.style.width = w + 'px'; pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + scrollX + 'px'; pop.style.top = r.bottom + scrollY + 8 + 'px'; return; }
  if (!(e.target.closest && e.target.closest('.gloss-pop'))) closeGloss();
  const b = e.target.closest && e.target.closest('[data-act]'); if (!b) return;
  if (b.dataset.act === 'fl-kp' && view === 'fluency') { const el = $('#flans'), k = b.dataset.k; if (!el) return; if (k === '⌫') el.value = el.value.slice(0, -1); else if (k === '−') el.value = el.value.startsWith('−') ? el.value.slice(1) : '−' + el.value; else el.value += k; flTyped(el.value); }
  if (b.dataset.act === 'prog-kid') { histKid = b.dataset.id; render(); }
}, true);
/* ---------- 5. grown-ups' progress view ---------- */
const PAPERS = [['maths', 'Maths'], ['english', 'English'], ['life', 'Life skills'], ['words', 'Word work'], ['puzzles', 'Puzzles'], ['vr', '11+ verbal'], ['nvr', '11+ non-verbal'], ['m11', '11+ maths'], ['e11', '11+ English']];
function progressTab() {
  const k = S.kids.find(x => x.id === histKid) || S.kids[0];
  if (!k) return '<section class="panel"><p class="muted">No children yet.</p></section>';
  const now = Date.now(), R = k.reviews || {}, groups = {};
  for (const [id, st] of Object.entries(k.skills || {})) { const info = SKILL_BY_ID[id]; if (!info || st.n < 3) continue; const acc = st.r / st.n, last = st.last || '', recent = last.length >= 4 ? [...last.slice(-5)].filter(c => c === '1').length / Math.min(5, last.length) : null;
    const g = (groups[info.subject] = groups[info.subject] || { mastered: [], working: [], help: [], slipping: [] }), item = { name: st.name || info.s.name, acc, n: st.n };
    if (recent !== null && acc >= 0.75 && recent <= acc - 0.3) g.slipping.push(item); else if (acc >= 0.85 && st.n >= 5) g.mastered.push(item); else if (acc >= 0.6) g.working.push(item); else g.help.push(item); }
  const due = Object.values(R).filter(r => r.due <= now), soon = Object.values(R).filter(r => r.due > now).sort((a, b) => a.due - b.due);
  const list = (arr, cls) => arr.length ? `<ul class="prog-list ${cls}">${arr.sort((a, b) => a.acc - b.acc).slice(0, 8).map(x => `<li>${esc(x.name)} <small>${Math.round(x.acc * 100)}% of ${x.n}</small></li>`).join('')}</ul>` : '';
  const fl = (k.fluency || []).slice(0, 8);
  return `<section class="panel progress"><div class="seg kids-seg">${S.kids.map(x => `<button class="${x.id === k.id ? 'on' : ''}" data-act="prog-kid" data-id="${x.id}">${esc(x.name)}</button>`).join('')}</div>
    <h3>Skills to practise again</h3>
    <p class="small muted">A skill missed in a session comes back after 1, 3 and 7 days as a new question, until it is answered right each time.</p>
    ${due.length ? `<p><b>${due.length}</b> due now: ${due.slice(0, 8).map(r => esc(r.name)).join(', ')}${due.length > 8 ? '…' : ''}</p>` : '<p>Nothing due right now.</p>'}
    ${soon.length ? `<p class="small">Coming up: ${soon.slice(0, 6).map(r => `${esc(r.name)} (${Math.max(1, Math.round((r.due - now) / DAY))} day${Math.round((r.due - now) / DAY) > 1 ? 's' : ''})`).join(', ')}</p>` : ''}
    ${PAPERS.filter(([s]) => groups[s]).map(([s, label]) => { const g = groups[s]; return `<div class="prog-subj"><h3>${label}</h3><p class="prog-counts"><span class="m">${g.mastered.length} secure</span><span class="w">${g.working.length} getting there</span><span class="h">${g.help.length} need help</span>${g.slipping.length ? `<span class="s">${g.slipping.length} slipping</span>` : ''}</p>${g.slipping.length ? '<p class="small"><b>Slipping</b> (was strong, recent answers weaker):</p>' + list(g.slipping, 's') : ''}${g.help.length ? '<p class="small"><b>Needs help</b>:</p>' + list(g.help, 'h') : ''}</div>`; }).join('') || '<p class="muted">Skills appear here after a few questions of each.</p>'}
    <h3>Challenge questions</h3><p>${k.challenge && k.challenge.n ? `${k.challenge.r} of ${k.challenge.n} right (these are a little above ${esc(k.name)}’s year).` : 'None answered yet.'}</p>
    <h3>Fluency sprints</h3>${fl.length ? `<div class="tbl"><table><tr><th>When</th><th>Score</th><th>Time</th></tr>${fl.map(f => `<tr><td>${new Date(f.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td><td>${f.right}/${f.n}</td><td>${f.secs}s</td></tr>`).join('')}</table></div>` : '<p class="muted">No sprints yet.</p>'}
  </section>`;
}

/* ---------- 6. challenge questions: a little above the child's year ---------- */
const firstWord = s => String(s).toLowerCase().replace(/[^a-z ]/g, ' ').split(' ').find(w => w.length > 3 && !['word', 'problems', 'with', 'from', 'more', 'than'].includes(w)) || '';
function stretchPool(k, subject) {
  const y = Math.max(0, Math.min(6, k.levels && k.levels[subject] != null ? k.levels[subject] : k.year)), cur = CURRICULUM[subject] && CURRICULUM[subject][y] || [];
  const deep = cur.filter(s => /Reasoning|puzzles and patterns|Logic|Working backwards|Think of a number|Sum and difference|Combinations/i.test(s.name));
  let next = [];
  if (y < 6) { const words = new Set(cur.map(s => firstWord(s.name)).filter(Boolean)); next = (CURRICULUM[subject][y + 1] || []).filter(s => words.has(firstWord(s.name))); }
  else if (subject === 'maths' || subject === 'words') next = (CURRICULUM.m11 && CURRICULUM.m11[0] || []).filter(s => !/pie|nets|views|line graph/i.test(s.name));
  else if (subject === 'english') next = (CURRICULUM.e11 && CURRICULUM.e11[0] || []).filter(s => !/Comprehension|comp/i.test(s.name + s.id));
  return { deep, next };
}
function recentAcc(k, subject) { let r = 0, t = 0; for (const h of (k.history || []).slice(0, 6)) { const x = h.res && h.res[subject]; if (x) { r += x[0]; t += x[1]; } } return t >= 5 ? r / t : null; }
function addStretch(k, subject, n, out, seen, old) {
  if (S.settings.stretch === false || !STUDY.includes(subject) || n < 6 || (sess && sess.eleven)) return;
  const acc = recentAcc(k, subject); if (acc !== null && acc < 0.7) return;   // only when the child is coping well
  const { deep, next } = stretchPool(k, subject); if (!deep.length && !next.length) return;
  const want = n >= 15 ? 2 : 1, used = new Set(out.map(q => q.skillName));
  for (let c = 0; c < want; c++) {
    let q = null;
    for (let t = 0; t < 25 && !q; t++) { const pool = (Math.random() < 0.4 && deep.length) || !next.length ? deep : next, sk = pick(pool); if (used.has(sk.name)) continue; const g0 = sk.gen(); if (!g0) continue; const g1 = afterGen(g0, k, subject), sg = sigOf(g1); if (seen.has(sg) || old.has(sg)) continue; q = { ...g1, skill: sk.id, skillName: sk.name, sig: sg, subject, stretch: true }; used.add(sk.name); seen.add(sg); }
    if (!q) break;
    let at = -1; for (let i = out.length - 1; i >= 0; i--) if (!out[i].review && !out[i].stretch) { at = i; break; }   // replace the last ordinary question, keeping the round the same length
    if (at < 0) break; out[at] = q;
  }
}
