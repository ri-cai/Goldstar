// Gold Star: 11+ practice. Question styles follow the GL Assessment papers (verbal reasoning, non-verbal reasoning,
// maths and English). Everything is generated fresh; the dictionary-based puzzles come from elevendata.js.
(function () {
CURRICULUM.vr = [[]]; CURRICULUM.nvr = [[]]; CURRICULUM.m11 = [[]]; CURRICULUM.e11 = [[]];
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', up = s => s.toUpperCase(), cap = s => s[0].toUpperCase() + s.slice(1);
const W = new Set(VRWORDS);
const Q = (prompt, answer, wrong, explain, extra = {}) => ({ prompt, kind: 'choice', options: options(answer, shuffle(wrong), extra.n || 5), answer, explain, ...extra });
const line = s => `<p class="vr-line">${s}</p>`;
const vr = (id, name, gen, w = 1) => skill('vr', 0, id, name, gen, w), nvr = (id, name, gen, w = 1) => skill('nvr', 0, id, name, gen, w);
const NAMES = 'Amy Ben Cal Dev Eve Finn Gus Hana Ivy Jay Kit Leo Mia Ned Ola Pip Raj Sue Tom Uma Viv Wes Zoe'.split(' ');

/* ================= VERBAL REASONING (GL formats: five options A to E, or one word from each of two groups) ================= */
const mc = (prompt, visual, answer, wrong, explain, keep) => { const w = [...new Set(wrong.map(String))].filter(x => x !== String(answer)).slice(0, 4); return { prompt, visual, kind: 'choice', options: keep ? keep : shuffle([String(answer), ...w]), answer: String(answer), explain, abc: true }; };
const pairQ = (prompt, visual, g1, g2, a, b, explain) => ({ prompt, visual, kind: 'pair', groups: [g1, g2], answer: [g1.indexOf(a), g2.indexOf(b)], answerText: `${a} and ${b}`, explain });
const twoQ = (prompt, visual, words, picks, explain) => ({ prompt, visual, kind: 'two', options: words, answer: picks.map(w => words.indexOf(w)).sort((x, y) => x - y), answerText: picks.join(' and '), explain });
const brk = a => `(${a.join(' &nbsp;')})`;
const ALPHA = `<p class="vr-alpha">${AB.split('').join(' ')}</p>`;
const byLetter = {}; VR_MISSING.forEach(m => (byLetter[m[1]] = byLetter[m[1]] || []).push(m));
vr('insert', 'Insert a letter', () => {
  const l = pick(Object.keys(byLetter).filter(k => byLetter[k].length >= 2)), [p, q2] = shuffle(byLetter[l]).slice(0, 2);
  return mc('Find the letter that will end the first word and start the second word. The same letter must work for both pairs.', line(`${p[0]} [ ? ] ${p[2]} &nbsp;&nbsp;&nbsp; ${q2[0]} [ ? ] ${q2[2]}`), l, shuffle(AB.toLowerCase().split('').filter(x => x !== l)), `${p[0] + l} and ${l + p[2]}; ${q2[0] + l} and ${l + q2[2]}.`);
}, 1);
const MOVE5 = VR_MOVE.filter(m => m[0].length === 5 && new Set(m[0]).size === 5);
vr('move', 'Move a letter', () => {
  const [w1, w2, c, r, t] = pick(MOVE5);
  return mc('One letter can be moved from the first word to the second word to make two new words. The other letters stay in order. Which letter moves?', line(`${w1} &nbsp;&nbsp; ${w2}`), c, [], `Moving ${c} gives ${r} and ${t}.`, w1.split(''));
}, 1);
vr('hidden', 'Hidden four-letter word', () => {
  for (let t = 0; t < 50; t++) {
    const [s, h] = pick(VR_HIDDEN), ws = s.split(' '), clean = ws.map(w => w.replace(/[^A-Za-z]/g, '').toLowerCase());
    if (ws.length < 6) continue;
    let at = -1; for (let i = 0; i < ws.length - 1; i++) { const j = clean[i] + clean[i + 1]; for (let k = 1; k <= Math.min(3, clean[i].length); k++) if (j.slice(clean[i].length - k, clean[i].length - k + 4) === h && clean[i + 1].length >= 4 - k) at = i; }
    if (at < 0) continue;
    const start = Math.max(0, Math.min(at - ri(0, 4), ws.length - 6)), pairs = []; for (let i = start; i < start + 5; i++) pairs.push(`${ws[i]} ${ws[i + 1]}`);
    if (at < start || at > start + 4) continue;
    return mc('A four-letter word is hidden at the end of one word and the start of the next. Which pair of words contains it?', line(s), pairs[at - start], [], `The hidden word is ${h}, in “${pairs[at - start]}”.`, pairs);
  }
  return CURRICULUM.vr[0].find(x => x.id.endsWith('insert')).gen();
}, 1.1);
vr('miss3', 'Missing three letters', () => {
  const [shown, mid, full, wrong] = pick(GL_MISS3);
  return mc('The word in capitals has had three letters next to each other taken out. These three letters spell a word. Which word completes the sentence?', line(shown), mid.toUpperCase(), wrong.map(up), `The word is ${full.toUpperCase()}: ${mid.toUpperCase()} goes back in.`);
}, 1.1);
vr('middle', 'Complete the middle word', () => {
  const [L, M, R, L2, R2, M2, wrong] = pick(GL_MID);
  return mc('The three words in the second group go together in the same way as the three in the first group. Which word is missing?', line(`(${L} [${M}] ${R}) &nbsp;&nbsp; (${L2} [ ? ] ${R2})`), M2, wrong, `${M} takes its letters from ${L} and ${R}; taking the same letters from ${L2} and ${R2} gives ${M2}.`);
}, 1.1);
const COMP_OK = GL_COMP.filter(c => new Set([...c[0], ...c[1]]).size === 6);
vr('compound', 'Make a compound word', () => {
  const [g1, g2, a, b, w] = pick(COMP_OK);
  return pairQ('Find two words, one from each group, that together make one correctly spelt word. The word from the first group comes first.', null, g1, g2, a, b, `${a} + ${b} = ${w}.`);
}, 1.1);
const SYN2 = 'big:large small:tiny happy:glad fast:quick angry:cross begin:start end:finish shut:close hard:difficult easy:simple rich:wealthy brave:bold calm:peaceful smart:clever shout:yell look:glance quiet:silent wet:damp old:ancient strange:odd tired:weary scared:afraid wide:broad shy:timid huge:enormous jump:leap rip:tear shine:gleam grab:snatch hide:conceal fix:mend error:mistake gift:present friend:pal loyal:faithful rapid:swift brief:short weep:cry chat:talk fetch:bring answer:reply choose:pick cot:cradle eat:feed above:over enemy:foe awake:alert little:small sleepy:drowsy cheerful:merry gentle:mild tidy:neat thin:slim speak:talk shop:store wealth:riches'.split(' ').map(x => x.split(':'));
const ANT2 = 'hot:cold big:small fast:slow happy:sad early:late full:empty open:shut light:dark wet:dry loud:quiet rough:smooth hard:soft heavy:light young:old rich:poor brave:cowardly tall:short wide:narrow arrive:leave win:lose push:pull top:bottom inside:outside above:below friend:enemy kind:cruel clean:dirty strong:weak awake:asleep true:false shallow:deep buy:sell lend:borrow give:take always:never polite:rude generous:mean ancient:modern accept:refuse simple:complex expand:shrink rare:common tame:wild sweet:sour first:last float:sink laugh:cry tight:loose begin:end'.split(' ').map(x => x.split(':'));
const groupQ = (list, how) => {
  const [a, b] = pick(list), others = shuffle(list.filter(x => ![a, b].includes(x[0]) && ![a, b].includes(x[1])));
  const g1 = [a], g2 = [b], half = Math.floor(others.length / 2);   // wrong words come from different pairs, so no second answer
  for (const [x] of others.slice(0, half)) if (g1.length < 3 && !g1.includes(x) && !g2.includes(x)) g1.push(x);
  for (const [, y] of others.slice(half)) if (g2.length < 3 && !g2.includes(y) && !g1.includes(y)) g2.push(y);
  if (g1.length < 3 || g2.length < 3) return groupQ(list, how);
  g1.sort(() => Math.random() - 0.5); g2.sort(() => Math.random() - 0.5);
  for (const x of g1) for (const y of g2) if (!(x === a && y === b) && list.some(p => (p[0] === x && p[1] === y) || (p[0] === y && p[1] === x))) return groupQ(list, how);   // (cannot happen now, kept as a guard)
  return pairQ(`Find two words, one from each group, that are ${how}.`, null, g1, g2, a, b, `${a} and ${b} are ${how.replace('most ', '').replace('closest in meaning', 'close in meaning')}.`);
};
vr('closest', 'Closest in meaning', () => groupQ(SYN2, 'closest in meaning'), 1);
vr('opposite', 'Most opposite in meaning', () => groupQ(ANT2, 'most opposite in meaning'), 1);
const REL2 = [
  ['is the opposite of', ANT2],
  ['is the young of', [['calf', 'cow'], ['puppy', 'dog'], ['kitten', 'cat'], ['lamb', 'sheep'], ['foal', 'horse'], ['cub', 'bear'], ['chick', 'hen'], ['tadpole', 'frog'], ['kid', 'goat'], ['duckling', 'duck'], ['piglet', 'pig'], ['cygnet', 'swan']]],
  ['lives in a', [['bee', 'hive'], ['bird', 'nest'], ['horse', 'stable'], ['pig', 'sty'], ['rabbit', 'burrow'], ['dog', 'kennel'], ['fox', 'den'], ['spider', 'web'], ['monk', 'monastery'], ['eagle', 'eyrie']]],
  ['makes the sound', [['dog', 'bark'], ['cat', 'purr'], ['lion', 'roar'], ['duck', 'quack'], ['owl', 'hoot'], ['horse', 'neigh'], ['snake', 'hiss'], ['bee', 'buzz'], ['cow', 'moo'], ['sheep', 'bleat']]],
  ['uses a', [['painter', 'brush'], ['writer', 'pen'], ['gardener', 'spade'], ['doctor', 'stethoscope'], ['carpenter', 'saw'], ['farmer', 'tractor'], ['plumber', 'wrench'], ['artist', 'easel'], ['fisherman', 'net'], ['knitter', 'needle']]],
  ['is part of a', [['wheel', 'car'], ['page', 'book'], ['petal', 'flower'], ['key', 'keyboard'], ['wing', 'bird'], ['leaf', 'tree'], ['string', 'guitar'], ['finger', 'hand'], ['room', 'house'], ['sail', 'boat'], ['blade', 'knife'], ['lens', 'camera']]],
  ['in the past is', [['is', 'was'], ['see', 'saw'], ['run', 'ran'], ['eat', 'ate'], ['write', 'wrote'], ['sing', 'sang'], ['give', 'gave'], ['take', 'took'], ['fly', 'flew'], ['swim', 'swam'], ['go', 'went'], ['come', 'came']]],
  ['is worn on the', [['shoe', 'foot'], ['glove', 'hand'], ['hat', 'head'], ['sock', 'foot'], ['ring', 'finger'], ['scarf', 'neck'], ['watch', 'wrist'], ['belt', 'waist']]],
  ['is made of', [['book', 'paper'], ['window', 'glass'], ['table', 'wood'], ['jumper', 'wool'], ['coin', 'metal'], ['tyre', 'rubber'], ['candle', 'wax'], ['brick', 'clay']]],
  ['is kept in a', [['money', 'bank'], ['book', 'library'], ['car', 'garage'], ['food', 'fridge'], ['water', 'reservoir'], ['painting', 'gallery'], ['clothes', 'wardrobe'], ['flowers', 'vase']]],
  ['is a kind of', [['apple', 'fruit'], ['carrot', 'vegetable'], ['oak', 'tree'], ['rose', 'flower'], ['robin', 'bird'], ['salmon', 'fish'], ['ant', 'insect'], ['piano', 'instrument'], ['blue', 'colour'], ['two', 'number']]],
];
const ASSOC = {}; REL2.forEach(([, list]) => list.forEach(([x, y]) => { (ASSOC[x] = ASSOC[x] || new Set()).add(y); (ASSOC[y] = ASSOC[y] || new Set()).add(x); }));
const ALLREL = REL2.flatMap(([, list]) => list).flat();
const sameRel = (a, x, b, y) => REL2.some(([, list]) => list.some(p => p[0] === a && p[1] === x) && list.some(p => p[0] === b && p[1] === y));
vr('analogy', 'Word analogies (two groups)', () => {
  const [how, list] = pick(REL2), [p, q2] = shuffle(list).slice(0, 2);
  if (p[1] === q2[1] || p[0] === q2[1] || q2[0] === p[1]) return CURRICULUM.vr[0].find(z => z.id.endsWith('.analogy')).gen();
  const tempt = (stem, ans, avoid) => shuffle([...(ASSOC[stem] || [])].filter(x => x !== ans && !avoid.includes(x))).concat(shuffle(ALLREL.filter(x => x !== ans && !avoid.includes(x) && x !== stem)));
  const g1 = [p[1]]; for (const x of tempt(p[0], p[1], [q2[0], q2[1]])) { if (g1.length === 3) break; if (!g1.includes(x)) g1.push(x); }
  const g2 = [q2[1]]; for (const x of tempt(q2[0], q2[1], [p[0], q2[0], ...g1])) { if (g2.length === 3) break; if (!g2.includes(x)) g2.push(x); }
  for (const x of g1) for (const y of g2) if (!(x === p[1] && y === q2[1]) && sameRel(p[0], x, q2[0], y)) return CURRICULUM.vr[0].find(z => z.id.endsWith('.analogy')).gen();
  g1.sort(() => Math.random() - 0.5); g2.sort(() => Math.random() - 0.5);
  return pairQ('Find two words, one from each group, that complete the sentence in the best way.', line(`${cap(p[0])} is to ${brk(g1)} as ${q2[0]} is to ${brk(g2)}`), g1, g2, p[1], q2[1], `${cap(p[0])} ${how} ${p[1]}, as ${q2[0]} ${how} ${q2[1]}.`.replace(/(\w+) in the past is (\w+)/g, '$1 in the past is $2'));
}, 1.2);
const ODD = [
  [['cup', 'mug', 'beaker', 'jug', 'bowl'], ['china', 'pottery', 'plastic', 'metal', 'glass'], 'containers', 'materials'],
  [['river', 'stream', 'brook', 'creek', 'canal'], ['pour', 'tip', 'spill', 'splash', 'drip'], 'flowing water', 'ways of emptying'],
  [['eyes', 'ears', 'nose', 'mouth', 'chin'], ['arms', 'legs', 'knees', 'elbows', 'toes'], 'parts of the face', 'parts of the arms and legs'],
  [['long', 'tall', 'wide', 'deep', 'high'], ['around', 'across', 'through', 'under', 'beside'], 'measurements', 'position words'],
  [['taste', 'touch', 'see', 'hear', 'smell'], ['sweet', 'soft', 'loud', 'bright', 'rough'], 'senses', 'describing words'],
  [['rain', 'snow', 'hail', 'sleet', 'fog'], ['summer', 'winter', 'spring', 'autumn'], 'weather', 'seasons'],
  [['house', 'cottage', 'castle', 'palace', 'bungalow'], ['kitchen', 'bedroom', 'hall', 'attic', 'cellar'], 'homes', 'rooms'],
  [['puppy', 'kitten', 'cub', 'calf', 'foal'], ['dog', 'cat', 'lion', 'cow', 'horse'], 'young animals', 'grown-up animals'],
  [['hour', 'minute', 'second', 'week', 'month'], ['metre', 'gram', 'litre', 'mile', 'inch'], 'units of time', 'other units'],
  [['robin', 'eagle', 'swan', 'owl', 'crow'], ['bee', 'ant', 'wasp', 'beetle', 'moth'], 'birds', 'insects'],
  [['oak', 'ash', 'elm', 'beech', 'pine'], ['rose', 'daisy', 'tulip', 'lily', 'poppy'], 'trees', 'flowers'],
  [['drum', 'flute', 'violin', 'harp', 'piano'], ['bang', 'crash', 'buzz', 'hum', 'clatter'], 'instruments', 'sounds'],
  [['coat', 'scarf', 'jumper', 'cardigan', 'hat'], ['boot', 'shoe', 'sandal', 'slipper', 'trainer'], 'clothes', 'footwear'],
  [['car', 'bus', 'van', 'lorry', 'tractor'], ['yacht', 'canoe', 'ferry', 'raft', 'dinghy'], 'road vehicles', 'boats'],
  [['oven', 'fridge', 'kettle', 'toaster', 'freezer'], ['bath', 'shower', 'basin', 'towel', 'soap'], 'kitchen things', 'bathroom things'],
  [['circle', 'square', 'triangle', 'oval', 'rectangle'], ['cube', 'sphere', 'cone', 'cylinder', 'pyramid'], 'flat shapes', 'solid shapes'],
  [['doctor', 'teacher', 'farmer', 'baker', 'pilot'], ['hospital', 'school', 'farm', 'bakery', 'airport'], 'jobs', 'places of work'],
  [['whisper', 'shout', 'mutter', 'yell', 'murmur'], ['glance', 'stare', 'peer', 'gaze', 'peek'], 'ways of speaking', 'ways of looking'],
  [['huge', 'large', 'vast', 'giant', 'enormous'], ['tiny', 'little', 'minute', 'small', 'slight'], 'words for big', 'words for small'],
  [['quick', 'fast', 'rapid', 'swift', 'speedy'], ['run', 'dash', 'sprint', 'race', 'hurry'], 'describing words for speed', 'doing words'],
  [['happy', 'sad', 'angry', 'scared', 'proud'], ['laugh', 'cry', 'shout', 'tremble', 'smile'], 'feelings', 'actions'],
  [['bread', 'rice', 'pasta', 'cereal', 'toast'], ['bake', 'boil', 'fry', 'roast', 'grill'], 'foods', 'ways of cooking'],
];
vr('oddTwo', 'Odd two out', () => {
  const [A, B, an, bn] = pick(ODD), flip = Math.random() < 0.5, [main, odd, mn, on] = flip ? [B, A, bn, an] : [A, B, an, bn];
  const three = shuffle(main).slice(0, 3), two = shuffle(odd).slice(0, 2), all = shuffle([...three, ...two]);
  return twoQ('Three of these five words are related in some way. Find the two words that do not go with them.', line(all.join(' &nbsp; ')), all, two, `${three.join(', ')} are ${mn}; ${two.join(' and ')} are ${on}.`);
}, 1.2);
vr('letterSum', 'Letters for numbers', () => {
  for (let t = 0; t < 400; t++) {
    const vals = shuffle([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30, 36, 45]).slice(0, 5), L = 'ABCDE', v = {}; L.split('').forEach((c, i) => (v[c] = vals[i]));
    const k = ri(2, 4), terms = Array.from({ length: k }, () => pick(L)), ops = Array.from({ length: k - 1 }, () => pick(['+', '−', '×', '÷']));
    let val = v[terms[0]], ok = true; for (let i = 0; i < ops.length; i++) { const x = v[terms[i + 1]]; if (ops[i] === '+') val += x; else if (ops[i] === '−') val -= x; else if (ops[i] === '×') val *= x; else { if (val % x) { ok = false; break; } val /= x; } }
    const hit = ok && L.split('').find(c => v[c] === val); if (!hit) continue;
    const expr = terms.map((tm, i) => (i ? ops[i - 1] + ' ' : '') + tm).join(' ');
    return mc('Letters stand for numbers. Work out the answer to the sum, then give it as a letter.', line(`${L.split('').map(c => `${c} = ${v[c]}`).join(', ')}<br>${expr} = [ ? ]`), hit, [], `Working left to right: ${terms.map((tm, i) => (i ? ops[i - 1] + ' ' : '') + v[tm]).join(' ')} = ${val}, which is ${hit}.`, L.split(''));
  }
  return CURRICULUM.vr[0].find(x => x.id.endsWith('balance')).gen();
}, 1);
vr('balance', 'Complete the sum', () => {
  for (let t = 0; t < 400; t++) {
    const a = ri(2, 30), b = ri(2, 20), op1 = pick(['+', '−', '×', '÷']), left = op1 === '+' ? a + b : op1 === '−' ? a - b : op1 === '×' ? a * b : a % b ? null : a / b;
    if (left == null || left <= 0 || left > 150) continue;
    const c = ri(2, 30), op2 = pick(['+', '−', '×', '÷']); let x = op2 === '+' ? left - c : op2 === '−' ? c - left : op2 === '×' ? (left % c ? null : left / c) : left ? c / left : null;
    if (x == null || x <= 0 || !Number.isInteger(x) || x > 99) continue;
    const ans = x, wrong = shuffle([...new Set([ans + 1, ans - 1, ans + 2, ans - 2, ans * 2, ans + 10, Math.abs(left - c), ans + 3])].filter(y => y > 0 && y !== ans));
    return mc('Find the number that completes the sum correctly.', line(`${a} ${op1} ${b} = ${c} ${op2} [ ? ]`), ans, wrong, `The left side is ${left}, and ${c} ${op2} ${ans} = ${left}.`);
  }
}, 1);
vr('numSeries', 'Number series', () => {
  const q = CURRICULUM.vr[0].find(x => x.id.endsWith('numSeqRaw')).gen(), ans = q.answer, wrong = shuffle([ans + 1, ans - 1, ans + 2, ans - 2, ans + 5, ans * 2, ans - 3].filter(y => y !== ans && y >= 0));
  return mc('Find the number that continues the series in the most sensible way.', q.visual, ans, wrong, q.explain);
}, 1);
vr('numSeqRaw', 'Number series (raw)', () => {
  const k = ri(0, 5); let s, why;
  if (k === 0) { const a = ri(2, 30), d = ri(3, 14); s = Array.from({ length: 6 }, (_, i) => a + d * i); why = `add ${d} each time`; }
  else if (k === 1) { const a = ri(1, 9), d0 = ri(1, 5), dd = ri(1, 3); s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] + d0 + dd * (i - 1)); why = `the gap grows by ${dd} each time`; }
  else if (k === 2) { const a = ri(1, 5), m = pick([2, 3]); s = Array.from({ length: 6 }, (_, i) => a * m ** i); why = `multiply by ${m} each time`; }
  else if (k === 3) { const a = ri(3, 12); s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] * 2 - ri(0, 0) + (i % 2 ? 3 : -3) * 0 + 3); why = 'double and add 3 each time'; }
  else if (k === 4) { const a = ri(1, 6), b = ri(1, 9); s = [a, b]; for (let i = 2; i < 6; i++) s.push(s[i - 1] + s[i - 2]); why = 'each number is the sum of the two before'; }
  else { const a = ri(20, 60), b = ri(10, 40), d1 = ri(2, 8), d2 = ri(2, 8); s = []; for (let i = 0; i < 6; i++) s.push(i % 2 ? b + d2 * ((i - 1) / 2) : a - d1 * (i / 2)); why = 'two series take turns: one goes down, the other up'; }
  const ans = s.pop();
  return { prompt: 'What number comes next?', visual: line(s.join(' &nbsp; ') + ' &nbsp; [ ? ]'), kind: 'number', answer: ans, explain: `The rule: ${why}. So the next number is ${ans}.` };
}, 0);
vr('letterSeries', 'Letter series', () => {
  const a0 = ri(0, 14), da = pick([1, 2, 3, -1, -2]), mode = pick(['step', 'grow', 'repeat']), b0 = ri(4, 25), db = pick([1, 2, 3, -1, -2, -3]);
  const at = i => { const a = (a0 + (mode === 'grow' ? (i * (i + 1)) / 2 * Math.sign(da) : da * i) + 260) % 26, b = (b0 + (mode === 'repeat' ? db * Math.floor(i / 2) : db * i) + 260) % 26; return AB[a] + AB[b]; };
  const seq = [0, 1, 2, 3, 4].map(at), ans = at(5), sh = (x, d1, d2) => AB[(AB.indexOf(x[0]) + d1 + 26) % 26] + AB[(AB.indexOf(x[1]) + d2 + 26) % 26];
  return mc('Find the letters that continue the series. The alphabet is there to help you.', ALPHA + line(seq.join(' &nbsp; ') + ' &nbsp; [ ? ]'), ans, [sh(ans, 1, 0), sh(ans, 0, 1), sh(ans, -1, 0), sh(ans, 0, -1), ans[1] + ans[0], sh(ans, 1, 1)], `First letters: ${seq.map(x => x[0]).join(', ')}, ${ans[0]}. Second letters: ${seq.map(x => x[1]).join(', ')}, ${ans[1]}.`);
}, 1);
const codeWith = (w, pat) => up(w).split('').map((c, i) => AB[(AB.indexOf(c) + pat(i) + 2600) % 26]).join('');
vr('codes', 'Letter codes', () => {
  const pool = VRWORDS.filter(w => w.length >= 3 && w.length <= 6), [a, b] = [pick(pool), pick(pool.filter(x => x !== 'xx'))], k = pick([1, 2, 3, 4, -1, -2, -3, -4]);
  const pats = [[i => k, `each letter moves ${Math.abs(k)} ${k > 0 ? 'on' : 'back'}`], [i => (i % 2 ? -Math.abs(k) : Math.abs(k)), `the letters move ${Math.abs(k)} on, ${Math.abs(k)} back, ${Math.abs(k)} on, and so on`], [i => i + 1, 'the letters move 1 on, then 2 on, then 3 on, and so on']];
  const [pat, how] = pick(pats), mirror = Math.random() < 0.15, enc = w => (mirror ? up(w).split('').map(c => AB[25 - AB.indexOf(c)]).join('') : codeWith(w, pat)), decode = Math.random() < 0.35;
  const why = mirror ? 'each letter swaps with its mirror in the alphabet (A and Z, B and Y, and so on)' : how;
  if (decode) { const wrong = [codeWith(b, i => -1), codeWith(b, i => 1), up(b).split('').reverse().join(''), codeWith(b, i => 2), codeWith(b, i => -2)].filter(x => x !== up(b)); return mc('Use the alphabet to work out the code.', ALPHA + line(`If the code for ${up(a)} is ${enc(a)}, what does ${enc(b)} mean?`), up(b), wrong, `In this code ${why}, so work backwards: ${enc(b)} is ${up(b)}.`); }
  const ans = enc(b), wrong = [codeWith(b, i => (mirror ? 1 : pat(i) + 1)), codeWith(b, i => (mirror ? -1 : pat(i) - 1)), codeWith(b, i => (mirror ? 2 : -pat(i))), ans.split('').reverse().join(''), codeWith(b, i => (mirror ? 3 : pat(i) + 2))];
  return mc('Use the alphabet to work out the code.', ALPHA + line(`If the code for ${up(a)} is ${enc(a)}, what is the code for ${up(b)}?`), ans, wrong, `In this code ${why}: ${up(b)} becomes ${ans}.`);
}, 1.2);
vr('wordCode', 'Number codes for words', () => {
  for (let t = 0; t < 200; t++) {
    const base = pick(VRWORDS.filter(w => w.length >= 4 && w.length <= 5 && new Set(w).size === w.length)), letters = base.split('');
    const others = VRWORDS.filter(w => w !== base && w.length >= 3 && new Set(w).size === w.length && w.split('').every(c => letters.includes(c)));
    if (!others.length) continue;
    const digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, letters.length), code = {}; letters.forEach((c, i) => (code[c] = digits[i]));
    const enc = w => w.split('').map(c => code[c]).join(''), w2 = pick(others), ans = enc(w2);
    const wrong = [...new Set([ans.split('').reverse().join(''), ans.slice(1) + ans[0], ans[ans.length - 1] + ans.slice(0, -1), ...Array.from({ length: 12 }, () => shuffle(ans.split('')).join(''))])].filter(x => x !== ans);
    if (wrong.length < 4) continue;
    return mc('Each letter stands for a number. Work out the code.', line(`If the code for ${up(base)} is ${enc(base)}, what is the code for ${up(w2)}?`), ans, wrong, `${letters.map(c => `${up(c)} = ${code[c]}`).join(', ')}, so ${up(w2)} is ${ans}.`);
  }
  return CURRICULUM.vr[0].find(x => x.id.endsWith('codes')).gen();
}, 0.8);
const MEAN = [['spring', ['season', 'summer'], ['jump', 'bounce']], ['bark', ['growl', 'howl'], ['trunk', 'branch']], ['bank', ['shore', 'edge'], ['money', 'savings']], ['match', ['game', 'contest'], ['flame', 'spark']], ['watch', ['clock', 'timer'], ['look', 'observe']], ['ring', ['circle', 'band'], ['call', 'phone']], ['rock', ['stone', 'boulder'], ['sway', 'swing']], ['fair', ['just', 'equal'], ['carnival', 'festival']], ['fine', ['well', 'healthy'], ['penalty', 'charge']], ['kind', ['nice', 'gentle'], ['sort', 'type']], ['mean', ['unkind', 'nasty'], ['average', 'middle']], ['park', ['garden', 'playground'], ['stop', 'leave']], ['play', ['game', 'sport'], ['drama', 'show']], ['present', ['gift', 'parcel'], ['now', 'current']], ['row', ['line', 'queue'], ['paddle', 'oar']], ['seal', ['close', 'shut'], ['walrus', 'otter']], ['sink', ['basin', 'tub'], ['drop', 'dip']], ['stamp', ['stomp', 'tread'], ['postage', 'letter']], ['star', ['sun', 'planet'], ['hero', 'celebrity']], ['train', ['coach', 'teach'], ['railway', 'carriage']], ['trip', ['journey', 'outing'], ['stumble', 'fall']], ['wave', ['ripple', 'surf'], ['greet', 'signal']], ['well', ['fit', 'healthy'], ['spring', 'fountain']], ['letter', ['note', 'message'], ['character', 'symbol']], ['pound', ['money', 'coin'], ['hit', 'beat']], ['change', ['alter', 'swap'], ['coins', 'cash']], ['point', ['tip', 'end'], ['aim', 'show']], ['cross', ['angry', 'annoyed'], ['over', 'across']], ['duck', ['goose', 'swan'], ['dodge', 'bend']], ['roll', ['bun', 'bread'], ['spin', 'turn']], ['bow', ['ribbon', 'knot'], ['bend', 'kneel']], ['file', ['folder', 'document'], ['smooth', 'rasp']], ['jam', ['jelly', 'spread'], ['squeeze', 'cram']], ['nail', ['hammer', 'screw'], ['claw', 'talon']], ['ruler', ['king', 'queen'], ['measure', 'tape']], ['date', ['day', 'month'], ['fruit', 'fig']], ['light', ['lamp', 'bulb'], ['feathery', 'weightless']], ['fly', ['soar', 'glide'], ['gnat', 'midge']], ['right', ['correct', 'true'], ['left', 'side']], ['bat', ['club', 'racket'], ['owl', 'moth']], ['pitch', ['field', 'ground'], ['throw', 'toss']], ['tie', ['knot', 'bind'], ['draw', 'level']], ['palm', ['hand', 'wrist'], ['tree', 'coconut']]];
vr('meanings', 'Words with two meanings', () => {
  const [w, p1, p2] = pick(MEAN), wrong = shuffle(MEAN.filter(m => m[0] !== w).map(m => m[0])).slice(0, 4);
  return mc('Find the word that goes equally well with both pairs of words in brackets.', line(`${brk(p1)} &nbsp; ${brk(p2)}`), w, wrong, `${cap(w)} goes with ${p1.join(' and ')}, and also with ${p2.join(' and ')}.`);
}, 1);
vr('brackets', 'Number relationships', () => {
  const rules = [[(a, b) => a * b, 'multiply the outside numbers'], [(a, b) => a + b + 1, 'add the outside numbers, then add 1'], [(a, b) => 2 * (a + b), 'add the outside numbers, then double'], [(a, b) => a * b - a, 'multiply them, then take away the first'], [(a, b) => a * a + b, 'square the first, then add the second'], [(a, b) => (a + b) * 3, 'add them, then multiply by 3'], [(a, b) => a * b + b, 'multiply them, then add the second'], [(a, b) => (a - b) * 2, 'take the second from the first, then double']];
  const [f, why] = pick(rules), rows = Array.from({ length: 3 }, () => { const a = ri(3, 12), b = ri(2, a - 1); return [a, b]; }), ans = f(...rows[2]);
  return mc('Find the number that completes the last set in the same way as the first two sets.', line(rows.map((r, i) => `${r[0]} (${i < 2 ? f(...r) : '?'}) ${r[1]}`).join(' &nbsp;&nbsp; ')), ans, [...new Set([ans + 1, ans - 1, ans + 2, ans - 2, rows[2][0] * rows[2][1], rows[2][0] + rows[2][1], ans + 4])].filter(y => y !== ans && y >= 0), `The rule: ${why}. ${rows[2][0]} and ${rows[2][1]} give ${ans}.`);
}, 1);
vr('logic', 'Logical thinking', () => {
  for (let t = 0; t < 300; t++) {
    const people = shuffle(NAMES).slice(0, 5), [more, less, top, bottom] = pick([['taller', 'shorter', 'tallest', 'shortest'], ['older', 'younger', 'oldest', 'youngest'], ['faster', 'slower', 'fastest', 'slowest'], ['richer', 'poorer', 'richest', 'poorest']]);
    const truth = shuffle(people), rank = p => truth.indexOf(p), facts = [];
    const pairs = shuffle([0, 1, 2, 3, 4].flatMap(i => [0, 1, 2, 3, 4].filter(j => j > i).map(j => [truth[i], truth[j]])));
    for (const [x, y] of pairs.slice(0, ri(3, 4))) facts.push([x, y]);
    const worlds = perms(people).filter(w => facts.every(([x, y]) => w.indexOf(x) < w.indexOf(y)));
    const stmts = [];
    for (const x of people) for (const y of people) if (x !== y) stmts.push([`${x} is ${more} than ${y}.`, w => w.indexOf(x) < w.indexOf(y)]);
    for (const x of people) { stmts.push([`${x} is the ${top}.`, w => w[0] === x]); stmts.push([`${x} is the ${bottom}.`, w => w[4] === x]); }
    const must = stmts.filter(s => worlds.every(s[1]) && !facts.some(([x, y]) => s[0] === `${x} is ${more} than ${y}.`)), notMust = stmts.filter(s => !worlds.every(s[1]));
    if (!must.length || notMust.length < 4) continue;
    const right = pick(must)[0], wrong = shuffle(notMust).slice(0, 4).map(s => s[0]), text = facts.map(([x, y]) => (Math.random() < 0.5 ? `${x} is ${more} than ${y}.` : `${y} is ${less} than ${x}.`));
    return mc('Read the information. If these statements are true, only one of the sentences below must be true. Which one?', `<div class="vr-facts">${shuffle(text).map(f => `<p>${f}</p>`).join('')}</div>`, right, wrong, `From the facts, the order (most to least) can be ${worlds[0].join(', ')}${worlds.length > 1 ? ', but other orders are possible too' : ''}. Only “${right}” is true in every possible order.`);
  }
}, 1.2);
function perms(a) { if (a.length <= 1) return [a.slice()]; const o = []; a.forEach((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).forEach(p => o.push([x, ...p]))); return o; }

/* ================= NON-VERBAL REASONING (GL sections: five options a to e) ================= */
const BASE = { circle: '<circle cx="50" cy="50" r="30"/>', square: '<rect x="22" y="22" width="56" height="56"/>', rectangle: '<rect x="14" y="30" width="72" height="40"/>', triangle: '<polygon points="50,18 82,78 18,78"/>', pentagon: '<polygon points="50,17 82,40 70,79 30,79 18,40"/>', hexagon: '<polygon points="32,19 68,19 86,50 68,81 32,81 14,50"/>', diamond: '<polygon points="50,14 84,50 50,86 16,50"/>', star: '<polygon points="50,14 58,39 85,39 63,55 71,81 50,65 29,81 37,55 15,39 42,39"/>', cross: '<polygon points="40,16 60,16 60,40 84,40 84,60 60,60 60,84 40,84 40,60 16,60 16,40 40,40"/>', lshape: '<polygon points="26,14 46,14 46,62 80,62 80,84 26,84"/>', flag: '<polygon points="30,12 36,12 36,22 80,34 36,48 36,88 30,88"/>', arrow: '<polygon points="50,12 80,44 61,44 61,88 39,88 39,44 20,44"/>', boot: '<polygon points="30,14 50,14 50,58 82,58 82,84 30,84"/>' };
const SIDES = { square: 4, rectangle: 4, triangle: 3, pentagon: 5, hexagon: 6, diamond: 4, cross: 12, lshape: 6, boot: 6, arrow: 7, flag: 7 };
const FILL = { solid: '#1D2B4F', grey: '#9AA7BD', white: '#FFFFFF', striped: 'url(#gs-st)', dotted: 'url(#gs-dt)' };
const DEFS = '<defs><pattern id="gs-st" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#fff"/><rect width="3" height="8" fill="#1D2B4F"/></pattern><pattern id="gs-dt" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#fff"/><circle cx="4.5" cy="4.5" r="2" fill="#1D2B4F"/></pattern></defs>';
const SHAPES = ['circle', 'square', 'triangle', 'pentagon', 'hexagon', 'diamond', 'star', 'cross', 'rectangle'], CHIRAL = ['lshape', 'flag', 'boot'], TURNY = ['lshape', 'flag', 'boot', 'arrow'], FILLS = Object.keys(FILL);
const dotsAt = n => [[50, 50], [40, 50, 60, 50], [38, 56, 50, 44, 62, 56], [41, 41, 59, 41, 41, 59, 59, 59], [38, 40, 62, 40, 50, 50, 38, 60, 62, 60]][n - 1] || [];
const fig = f => { const n = f.n || 0, d = dotsAt(n), ink = f.fill === 'solid' ? '#fff' : '#1D2B4F'; let extra = '';
  for (let i = 0; i < d.length; i += 2) extra += `<circle cx="${d[i]}" cy="${d[i + 1]}" r="4.5" fill="${ink}"/>`;
  if (f.spot) extra += `<circle cx="50" cy="${f.shape === 'triangle' ? 58 : 50}" r="8" fill="${f.fill === 'solid' ? '#fff' : '#1D2B4F'}"/>`;
  if (f.bar) extra += `<line x1="${f.bar === 'h' ? 10 : 50}" y1="${f.bar === 'h' ? 50 : 8}" x2="${f.bar === 'h' ? 90 : 50}" y2="${f.bar === 'h' ? 50 : 92}" stroke="#1D2B4F" stroke-width="3.5"/>`;
  if (f.sq) extra += '<rect x="66" y="10" width="20" height="20" fill="#fff" stroke="#1D2B4F" stroke-width="3"/>';
  return `<svg class="nvf" viewBox="0 0 100 100" data-k="${[f.shape, f.fill, f.rot || 0, f.flip ? 1 : 0, n, f.spot ? 1 : 0, f.bar || '', f.sq ? 1 : 0, f.s || 1].join('-')}">${DEFS}<g transform="translate(50 50) scale(${f.s || 1}) translate(-50 -50) rotate(${f.rot || 0} 50 50)${f.flip ? ' translate(100 0) scale(-1 1)' : ''}"><g fill="${FILL[f.fill]}" stroke="#1D2B4F" stroke-width="3" stroke-linejoin="round">${BASE[f.shape]}</g>${extra}</g></svg>`; };
const key = f => fig(f);
const fq = (prompt, visual, right, wrongs, explain) => { const r = fig(right), ws = []; for (const w of wrongs) { const x = fig(w); if (x !== r && !ws.includes(x)) ws.push(x); if (ws.length === 4) break; } if (ws.length < 4) return null; return { prompt, kind: 'choice', html: true, abc: true, options: shuffle([r, ...ws]), answer: r, explain, visual }; };
const retry = (id, gen) => () => { for (let t = 0; t < 60; t++) { const q = gen(); if (q) return q; } return null; };
const rowOf = (figs, gapAt = -1) => `<div class="nvr-row">${figs.map((f, i) => (i === gapAt ? '<span class="nvf q">?</span>' : fig(f))).join('')}</div>`;
const randFig = (o = {}) => ({ shape: pick(SHAPES), fill: pick(FILLS), ...o });
// shared features used by "most like" and "odd one out": each has a test, a way to give it, and a way to break it
const FEATS = [
  ['spot', 'each has a black spot in the middle', f => !!f.spot, f => ({ ...f, spot: true, n: 0 }), f => ({ ...f, spot: false })],
  ['sq', 'each has a small white square on its outline', f => !!f.sq, f => ({ ...f, sq: true }), f => ({ ...f, sq: false })],
  ['dots3', 'each has three small dots inside', f => f.n === 3, f => ({ ...f, n: 3, spot: false }), f => ({ ...f, n: pick([1, 2, 4]) })],
  ['four', 'each has four straight sides', f => SIDES[f.shape] === 4, f => ({ ...f, shape: pick(['square', 'rectangle', 'diamond']) }), f => ({ ...f, shape: pick(['triangle', 'pentagon', 'hexagon', 'circle', 'star']) })],
  ['striped', 'each is shaded with stripes', f => f.fill === 'striped', f => ({ ...f, fill: 'striped' }), f => ({ ...f, fill: pick(['solid', 'grey', 'white', 'dotted']) })],
  ['barV', 'each has a line going straight up and down through it', f => f.bar === 'v', f => ({ ...f, bar: 'v' }), f => ({ ...f, bar: pick(['h', undefined]) })],
];
const likeGen = k => retry('like', () => {
  const [id, why, test, give, broke] = pick(FEATS);
  const left = Array.from({ length: k }, () => give(randFig({ n: pick([0, 0, 1, 2]), bar: pick([undefined, undefined, 'h']) })));
  if (new Set(left.map(f => f.shape)).size < k || new Set(left.map(f => f.fill)).size < 2) return null;   // vary the other features, so only one rule fits
  const right = give(randFig({ n: pick([0, 1, 2]) })), wrongs = Array.from({ length: 10 }, () => broke(give(randFig({ n: pick([0, 1, 2]) }))));
  if (!test(right) || wrongs.some(test)) return null;
  return fq(`On the left are ${k === 3 ? 'three' : 'two'} figures that are alike. Which figure on the right is most like them?`, `<div class="nvr-row like">${left.map(fig).join('')}<span class="nvr-sep"></span></div>`, right, wrongs, `${cap(why)}, and only one answer does too.`);
});
nvr('like3', 'Most like the first three', likeGen(3), 1.1);
nvr('like2', 'Most like the first two', likeGen(2), 1.1);
nvr('odd', 'Odd one out', retry('odd', () => {
  const [, why, test, give, broke] = pick(FEATS), four = Array.from({ length: 4 }, () => give(randFig({ n: pick([0, 1, 2]) }))), odd = broke(give(randFig({ n: pick([0, 1, 2]) })));
  if (!four.every(test) || test(odd) || new Set(four.map(f => f.shape)).size < 3) return null;
  const r = fig(odd), ws = [...new Set(four.map(fig))]; if (ws.length < 4) return null;
  return { prompt: 'Which figure is most unlike the other four?', kind: 'choice', html: true, abc: true, options: shuffle([r, ...ws]), answer: r, explain: `In the other four, ${why.replace('each has', 'each one has').replace('each is', 'each one is')}.` };
}), 1);
nvr('series', 'Complete the series', retry('series', () => {
  const k = ri(0, 3), gap = ri(0, 4); let seq, wrongs, why;
  if (k === 0) { const shape = pick(TURNY), fill = pick(['solid', 'white', 'grey', 'striped']), st = pick([45, 90, -90, -45]), r0 = pick([0, 90, 180]); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill, rot: r0 + st * i })); const t = seq[gap]; wrongs = [{ ...t, rot: t.rot + st }, { ...t, rot: t.rot - st }, { ...t, flip: true }, { ...t, rot: t.rot + 180 }, { ...t, fill: fill === 'solid' ? 'white' : 'solid' }]; why = `the figure turns ${Math.abs(st)}° ${st > 0 ? 'clockwise' : 'anticlockwise'} each time`; }
  else if (k === 1) { const shape = pick(SHAPES.filter(x => x !== 'star' && x !== 'cross')), fill = pick(['white', 'grey']), n0 = ri(0, 1); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill, n: n0 + i })); const t = seq[gap]; wrongs = [{ ...t, n: Math.max(0, t.n - 1) }, { ...t, n: t.n + 1 > 5 ? 3 : t.n + 1 }, { ...t, shape: pick(SHAPES.filter(x => x !== shape && x !== 'star' && x !== 'cross')) }, { ...t, fill: 'solid' }, { ...t, n: t.n === 2 ? 4 : 2 }]; why = 'one more dot is added each time'; }
  else if (k === 2) { const shape = pick(SHAPES), cyc = shuffle(['solid', 'white', 'striped']); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill: cyc[i % 3] })); const t = seq[gap]; wrongs = FILLS.filter(x => x !== t.fill).map(x => ({ ...t, fill: x })); why = `the shading repeats: ${cyc.join(', ')}`; }
  else { const shape = pick(TURNY), fills = shuffle(['solid', 'white']); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill: fills[i % 2], rot: 90 * i })); const t = seq[gap]; wrongs = [{ ...t, fill: fills[(gap + 1) % 2] }, { ...t, rot: t.rot + 90 }, { ...t, rot: t.rot + 90, fill: fills[(gap + 1) % 2] }, { ...t, flip: true }, { ...t, rot: t.rot + 180 }]; why = 'the figure turns 90° clockwise each time and the shading swaps'; }
  return fq('Five squares are arranged in order, and one has been left empty. Which figure goes in the empty square?', rowOf(seq, gap), seq[gap], wrongs, `In this series ${why}.`);
}), 1.2);
const TRANS = [['turn', f => ({ ...f, rot: ((f.rot || 0) + 90) % 360 }), 'turns 90° clockwise'], ['flip', f => ({ ...f, flip: !f.flip }), 'is reflected left to right'], ['shade', f => ({ ...f, fill: f.fill === 'solid' ? 'white' : 'solid' }), 'swaps black and white shading'], ['spot', f => ({ ...f, spot: !f.spot }), f => 'gains a black spot'], ['half', f => ({ ...f, rot: ((f.rot || 0) + 180) % 360 }), 'turns half a turn'], ['dot', f => ({ ...f, n: (f.n || 0) + 1 }), 'gains one small dot']];
nvr('pair', 'Complete the pair', retry('pair', () => {
  const [name, T, how] = pick(TRANS), A = { shape: pick(TURNY), fill: pick(['solid', 'white', 'grey']), rot: pick([0, 90]), n: name === 'dot' ? ri(0, 2) : 0 }, C = { shape: pick(TURNY.filter(x => x !== A.shape)), fill: pick(['solid', 'white', 'grey']), rot: pick([0, 90, 180]), n: name === 'dot' ? ri(0, 2) : 0 };
  const B = T(A), D = T(C); if (fig(A) === fig(B) || fig(C) === fig(D)) return null;
  const others = TRANS.filter(t => t[0] !== name).map(t => t[1](C)).concat([C, T({ ...C, flip: !C.flip })]);
  return fq('The first figure changes into the second. Which figure on the right goes with the third in the same way?', `<div class="nvr-row">${fig(A)}<span class="nvr-arrow">→</span>${fig(B)}<span class="nvr-sep"></span>${fig(C)}<span class="nvr-arrow">→</span><span class="nvf q">?</span></div>`, D, shuffle(others), `The first figure ${typeof how === 'function' ? how() : how}; do the same to the third.`);
}), 1.2);
nvr('grid', 'Complete the grid', retry('grid', () => {
  if (Math.random() < 0.5) {   // 2 by 2: the top row shows a change; do the same along the bottom row
    const [name, T, how] = pick(TRANS.slice(0, 4)), A = { shape: pick(TURNY), fill: pick(['solid', 'white', 'grey']), rot: pick([0, 90]) }, C = { shape: pick(TURNY.filter(x => x !== A.shape)), fill: pick(['white', 'grey', 'striped']), rot: pick([0, 90, 180]) }, B = T(A), D = T(C);
    if (fig(A) === fig(B)) return null;
    return fq('One square of the big square has been left empty. Which figure on the right should fill it?', `<div class="nvr-grid g2">${fig(A)}${fig(B)}${fig(C)}<span class="nvf q">?</span></div>`, D, shuffle(TRANS.filter(t => t[0] !== name).map(t => t[1](C)).concat([C])), `Along the top the figure ${typeof how === 'function' ? how() : how}; do the same along the bottom.`);
  }
  const a = { shape: pick(TURNY), fill: pick(['solid', 'grey']), rot: pick([0, 90, 180, 270]) }, b = { shape: pick(SHAPES.filter(x => x !== 'star')), fill: 'white' }, cells = [], gap = ri(0, 8);   // 3 by 3: two figures alternate
  for (let i = 0; i < 9; i++) cells.push((Math.floor(i / 3) + (i % 3)) % 2 ? b : a);
  const t = cells[gap];
  return fq('One square of the big square has been left empty. Which figure on the right should fill it?', `<div class="nvr-grid g3">${cells.map((c, i) => (i === gap ? '<span class="nvf q">?</span>' : fig(c))).join('')}</div>`, t, t === a ? [{ ...a, rot: (a.rot + 90) % 360 }, { ...a, flip: true }, { ...a, fill: 'white' }, b, { ...a, rot: (a.rot + 180) % 360 }] : [a, { ...b, fill: 'solid' }, { ...b, n: 1 }, { ...b, spot: true }, { ...b, fill: 'grey' }], 'The two figures take turns along every row and every column.');
}), 1.1);
nvr('code', 'Crack the code', retry('code', () => {
  const featA = pick([['shape', SHAPES.filter(x => !['star', 'cross'].includes(x))], ['fill', ['solid', 'white', 'striped', 'grey']]]), featB = pick([['n', [1, 2, 3]], ['bar', ['h', 'v', undefined]], ['rot', [0, 90, 180]]].filter(x => featA[0] !== 'fill' || x[0] !== 'rot'));
  const va = shuffle(featA[1]).slice(0, 3), vb = shuffle(featB[1]).slice(0, 3), LA = shuffle('ABCDEFGH'.split('')).slice(0, 3), LB = shuffle('QRSTVWXYZ'.split('')).slice(0, 3);
  const make = (i, j) => { const f = { shape: featA[0] === 'shape' ? va[i] : (featB[0] === 'rot' ? 'arrow' : 'hexagon'), fill: featA[0] === 'fill' ? va[i] : 'white' }; if (featB[0] === 'n') f.n = vb[j]; else if (featB[0] === 'bar') f.bar = vb[j]; else { f.rot = vb[j]; f.shape = featA[0] === 'shape' ? pick(TURNY) : 'arrow'; } return f; };
  if (featB[0] === 'rot' && featA[0] === 'shape') return null;
  const ex = shuffle([[0, 0], [1, 1], [0, 2], [2, 1]]), tgt = [pick([1, 2]), pick([0, 2])];
  if (ex.some(e => e[0] === tgt[0] && e[1] === tgt[1])) return null;
  const code = ([i, j]) => LA[i] + LB[j], ans = code(tgt), wrong = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== tgt[0] || j !== tgt[1]) wrong.push(LA[i] + LB[j]);
  return { prompt: 'Each figure has a code. The first letter stands for one feature and the second letter for another. Which code belongs to the test figure?', visual: `<div class="nvr-row codes">${ex.map(e => `<figure>${fig(make(...e))}<figcaption>${code(e)}</figcaption></figure>`).join('')}<figure class="test">${fig(make(...tgt))}<figcaption>Test</figcaption></figure></div>`, kind: 'choice', abc: true, options: shuffle([ans, ...shuffle(wrong).slice(0, 4)]), answer: ans, explain: `The first letter gives the ${featA[0] === 'shape' ? 'shape' : 'shading'}; the second gives the ${{ n: 'number of dots', bar: 'line through the figure', rot: 'direction' }[featB[0]]}. Match each one from the examples.` };
}), 1.2);
nvr('reflect', 'Reflections', retry('reflect', () => {
  const F = { shape: pick(CHIRAL), fill: pick(['solid', 'grey', 'striped', 'white']), rot: pick([0, 90, 180, 270]), n: pick([0, 0, 1]) }, ans = { ...F, flip: !F.flip, rot: (360 - F.rot) % 360 };
  return fq('Which figure is the reflection of the first one in the dashed mirror line?', `<div class="nvr-row">${fig(F)}<span class="mirror"></span></div>`, ans, [F, { ...F, rot: (F.rot + 180) % 360 }, { ...F, rot: (F.rot + 90) % 360 }, { ...ans, fill: ans.fill === 'solid' ? 'white' : 'solid' }, { ...ans, rot: (ans.rot + 180) % 360 }], 'A mirror flips the figure left to right.');
}), 0.5);
nvr('rotate', 'Rotations', retry('rotate', () => {
  const F = { shape: pick(CHIRAL), fill: pick(['solid', 'grey', 'striped']), rot: 0, sq: Math.random() < 0.4 }, r = pick([90, 180, 270]);
  return fq('Which figure is the first one turned round, not flipped?', `<div class="nvr-row">${fig(F)}</div>`, { ...F, rot: r }, [0, 90, 180, 270].map(x => ({ ...F, rot: x, flip: true })).concat([{ ...F, fill: F.fill === 'solid' ? 'white' : 'solid', rot: r }]), `It is the same figure turned ${r === 180 ? 'half a turn' : `${r}° clockwise`}; the others are mirror images or shaded differently.`);
}), 0.5);

/* ================= 11+ MATHS AND ENGLISH ================= */
skill('m11', 0, 'algebra', 'Algebra', () => {
  const a = ri(2, 9), b = ri(2, 9), k = ri(0, 2);
  if (k === 0) { const p = ri(2, 5), q = ri(1, 9); return { prompt: `If a = ${a} and b = ${b}, what is ${p}a + b − ${q}?`, kind: 'number', answer: p * a + b - q, explain: `${p} × ${a} + ${b} − ${q} = ${p * a + b - q}.` }; }
  if (k === 1) { const x = ri(2, 12), m = ri(2, 9), c = ri(1, 20); return { prompt: `Solve: ${m}x + ${c} = ${m * x + c}`, kind: 'number', answer: x, explain: `Take away ${c}: ${m}x = ${m * x}. Divide by ${m}: x = ${x}.` }; }
  return { prompt: `If a = ${a} and b = ${b}, what is a² + ${b === 2 ? '' : ''}2b?`, kind: 'number', answer: a * a + 2 * b, explain: `${a}² = ${a * a}, plus 2 × ${b} = ${2 * b}: ${a * a + 2 * b}.` };
}, 1);
skill('m11', 0, 'angles', 'Missing angles', () => {
  const k = ri(0, 2);
  if (k === 0) { const a = ri(30, 90), b = ri(20, 150 - a); return { prompt: `Two angles of a triangle are ${a}° and ${b}°. What is the third angle?`, kind: 'number', answer: 180 - a - b, unit: '°', explain: `Angles in a triangle add to 180°: 180 − ${a} − ${b} = ${180 - a - b}°.` }; }
  if (k === 1) { const a = ri(40, 130), b = ri(40, 130), c = ri(40, Math.min(150, 340 - a - b)); return { prompt: `Three angles of a quadrilateral are ${a}°, ${b}° and ${c}°. What is the fourth?`, kind: 'number', answer: 360 - a - b - c, unit: '°', explain: `Angles in a quadrilateral add to 360°: ${360 - a - b - c}°.` }; }
  const a = ri(20, 160); return { prompt: `Two angles sit together on a straight line. One is ${a}°. What is the other?`, kind: 'number', answer: 180 - a, unit: '°', explain: `Angles on a straight line add to 180°: ${180 - a}°.` };
}, 1);
skill('m11', 0, 'factors', 'Factors, multiples and primes', () => {
  const k = ri(0, 2);
  if (k === 0) { const a = ri(4, 15), b = ri(4, 15), l = (a * b) / gcd(a, b); return { prompt: `What is the lowest common multiple of ${a} and ${b}?`, kind: 'number', answer: l, explain: `The smallest number in both times tables is ${l}.` }; }
  if (k === 1) { const g = ri(2, 12), a = g * ri(2, 9), b = g * ri(2, 9), h = gcd(a, b); return { prompt: `What is the highest common factor of ${a} and ${b}?`, kind: 'number', answer: h, explain: `The biggest number that divides both is ${h}.` }; }
  const lo = ri(10, 60), hi = lo + ri(10, 20), ps = []; for (let n = lo; n <= hi; n++) { let p = n > 1; for (let d = 2; d * d <= n; d++) if (n % d === 0) p = false; if (p) ps.push(n); }
  return { prompt: `How many prime numbers are there between ${lo} and ${hi}, including both?`, kind: 'number', answer: ps.length, explain: `They are ${ps.join(', ') || 'none'}.` };
}, 1);
skill('m11', 0, 'nth', 'Sequences and the nth term', () => {
  const d = ri(2, 9), c = ri(-5, 9), n = ri(10, 30), seq = [1, 2, 3, 4].map(i => d * i + c);
  return { prompt: `The sequence ${seq.join(', ')}, … continues in the same way. What is the ${n}th term?`, kind: 'number', answer: d * n + c, explain: `It goes up by ${d}, so the nth term is ${d}n ${c >= 0 ? '+ ' + c : '− ' + -c}. For n = ${n}: ${d * n + c}.` };
}, 1);
skill('m11', 0, 'prob', 'Simple probability', () => {
  const r = ri(1, 8), b = ri(1, 8), g = ri(0, 6), n = r + b + g, k = gcd(r, n);
  return { prompt: `A bag has ${r} red, ${b} blue${g ? ` and ${g} green` : ''} counters. One is picked at random. What is the probability it is red? Give your answer as a fraction in its simplest form.`, kind: 'text', answer: `${r / k}/${n / k}`, explain: `${r} red out of ${n}: ${r}/${n}${k > 1 ? ` = ${r / k}/${n / k}` : ''}.` };
}, 0.8);
for (const y of [5, 6]) for (const subj of ['maths', 'words']) for (const s of CURRICULUM[subj][y]) CURRICULUM.m11[0].push({ ...s, id: s.id.replace(/^(maths|words)/, 'm11-$1'), weight: (s.weight || 1) * 0.35 });
const VOCAB = [['reluctant', 'unwilling'], ['meticulous', 'very careful'], ['abundant', 'plentiful'], ['tranquil', 'calm'], ['vivid', 'bright'], ['fragile', 'easily broken'], ['cautious', 'careful'], ['ancient', 'very old'], ['enormous', 'huge'], ['furious', 'very angry'], ['generous', 'giving'], ['hesitate', 'pause'], ['jubilant', 'joyful'], ['peculiar', 'strange'], ['resilient', 'tough'], ['scarce', 'rare'], ['vacant', 'empty'], ['weary', 'tired'], ['obstinate', 'stubborn'], ['diligent', 'hard-working'], ['eloquent', 'well-spoken'], ['feeble', 'weak'], ['gleeful', 'happy'], ['hostile', 'unfriendly'], ['immense', 'huge'], ['lethargic', 'sluggish'], ['novice', 'beginner'], ['ominous', 'threatening'], ['placid', 'calm'], ['rigid', 'stiff'], ['serene', 'peaceful'], ['timid', 'shy'], ['vigilant', 'watchful'], ['wary', 'cautious'], ['astonish', 'amaze'], ['bewildered', 'confused'], ['conceal', 'hide'], ['dismal', 'gloomy'], ['elated', 'thrilled'], ['frantic', 'panicky'], ['gigantic', 'enormous'], ['humid', 'damp'], ['inquisitive', 'curious'], ['lofty', 'high'], ['mischievous', 'naughty'], ['nimble', 'quick'], ['opulent', 'luxurious'], ['prosper', 'thrive'], ['quarrel', 'argue'], ['ravenous', 'very hungry'], ['sincere', 'honest'], ['tedious', 'boring'], ['unruly', 'disorderly'], ['valiant', 'brave'], ['wholesome', 'healthy'], ['zealous', 'eager'], ['ample', 'enough'], ['brisk', 'quick'], ['candid', 'frank'], ['deceive', 'trick']];
skill('e11', 0, 'vocab', '11+ vocabulary', () => {
  const [w, m] = pick(VOCAB), wrong = shuffle(VOCAB.filter(x => x[0] !== w && x[1] !== m).map(x => x[1])).slice(0, 4);
  return Q(`Which word or phrase means the same as ${up(w)}?`, m, wrong, `${cap(w)} means ${m}.`);
}, 1.5);
const CLOZE = [['The ___ explorer refused to turn back, even in the storm.', 'determined', ['delicate', 'drowsy', 'damp']], ['After the long hike, the children were ___ and fell asleep at once.', 'exhausted', ['excited', 'enormous', 'eager']], ['The library was so ___ that you could hear a pin drop.', 'silent', ['crowded', 'colourful', 'cheerful']], ['She was ___ to share her sweets with everyone.', 'happy', ['sorry', 'scared', 'sad']], ['The detective found a vital ___ under the sofa.', 'clue', ['cloud', 'claw', 'clock']], ['The old castle walls were ___ with moss.', 'covered', ['coloured', 'cooked', 'counted']], ['He was too ___ to speak in front of the whole school.', 'nervous', ['noisy', 'nasty', 'normal']], ['The firefighters acted ___ to save the cat.', 'bravely', ['briefly', 'brightly', 'badly']], ['The recipe calls for a ___ of salt.', 'pinch', ['punch', 'patch', 'pitch']], ['Our team was ___ when we won the final.', 'delighted', ['disappointed', 'distant', 'dangerous']], ['The fox moved ___ through the long grass.', 'silently', ['loudly', 'clumsily', 'heavily']], ['The mountain path was steep and ___.', 'treacherous', ['tremendous', 'transparent', 'tropical']]];
skill('e11', 0, 'cloze', 'Choose the best word', () => { const [s, a, w] = pick(CLOZE); return Q('Which word fits best?', a, w, `“${s.replace('___', a)}”`, { visual: line(s), n: 4 }); }, 1.2);
for (const y of [5, 6]) for (const s of CURRICULUM.english[y].filter(x => !/\.(passive|formal)$/.test(x.id))) CURRICULUM.e11[0].push({ ...s, id: s.id.replace(/^english/, 'e11-english'), weight: (s.weight || 1) * 0.5 });
})();
