// Gold Star: 11+ practice. Question styles follow the GL Assessment papers (verbal reasoning, non-verbal reasoning,
// maths and English). Everything is generated fresh; the dictionary-based puzzles come from elevendata.js.
(function () {
CURRICULUM.vr = [[]]; CURRICULUM.nvr = [[]]; CURRICULUM.m11 = [[]]; CURRICULUM.e11 = [[]];
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', up = s => s.toUpperCase(), cap = s => s[0].toUpperCase() + s.slice(1);
const W = new Set(VRWORDS);
const Q = (prompt, answer, wrong, explain, extra = {}) => ({ prompt, kind: 'choice', options: options(answer, shuffle(wrong), extra.n || 5), answer, explain, ...extra });
const line = s => `<p class="vr-line">${s}</p>`;
let LV = 2; const lvl = () => (LV = Math.random() < 0.25 ? 1 : Math.random() < 0.47 ? 2 : 3);   // about 25% warm-up, 35% exam standard, 40% hard
const leveled = gen => () => { const L = lvl(); const q = gen(L); if (q) q.level = L; return q; };
const vr = (id, name, gen, w = 1) => skill('vr', 0, id, name, leveled(gen), w), nvr = (id, name, gen, w = 1) => skill('nvr', 0, id, name, leveled(gen), w);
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
const SYN_HARD = 'frugal:thrifty meticulous:thorough reluctant:hesitant amiable:friendly candid:frank abundant:plentiful feeble:frail vacant:empty concise:brief obstinate:stubborn vigilant:watchful hazardous:dangerous compulsory:required genuine:authentic eminent:famous tranquil:serene fragile:delicate adequate:sufficient affluent:wealthy anxious:uneasy coarse:rough diligent:industrious elated:joyful flaw:defect gallant:valiant hinder:obstruct immense:vast jovial:cheerful lament:mourn mimic:imitate novice:beginner peril:danger prudent:sensible quarrel:dispute ravenous:starving scold:reprimand tedious:monotonous unite:join vanish:disappear wary:cautious yearn:long cunning:sly dwelling:residence feast:banquet gather:assemble'.split(' ').map(x => x.split(':'));
const ANT_HARD = 'scarce:plentiful permanent:temporary rigid:flexible maximum:minimum benefit:harm ascend:descend transparent:opaque expand:contract fertile:barren praise:criticise optimistic:pessimistic generous:miserly exterior:interior victory:defeat include:exclude reveal:conceal humble:arrogant cautious:reckless frequent:rare natural:artificial reward:punish vacant:occupied visible:invisible advance:retreat ally:enemy compulsory:optional guilty:innocent hostile:friendly junior:senior lenient:strict major:minor plural:singular sturdy:flimsy shallow:profound import:export modest:boastful'.split(' ').map(x => x.split(':'));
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
vr('closest', 'Closest in meaning', L => groupQ(L === 1 ? SYN2 : L === 2 ? SYN2.concat(SYN_HARD) : SYN_HARD, 'closest in meaning'), 1.1);
vr('opposite', 'Most opposite in meaning', L => groupQ(L === 1 ? ANT2 : L === 2 ? ANT2.concat(ANT_HARD) : ANT_HARD, 'most opposite in meaning'), 1.1);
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
  ['means nearly the same as', SYN_HARD.slice(0, 30)],
  ['is a stronger form of', [['warm', 'hot'], ['cool', 'freezing'], ['damp', 'soaked'], ['happy', 'ecstatic'], ['tired', 'exhausted'], ['hungry', 'ravenous'], ['sad', 'heartbroken'], ['big', 'gigantic'], ['small', 'microscopic'], ['annoyed', 'furious'], ['pleased', 'delighted'], ['walk', 'march']]],
  ['is used to', [['knife', 'cut'], ['pen', 'write'], ['needle', 'sew'], ['spade', 'dig'], ['broom', 'sweep'], ['oven', 'bake'], ['ladder', 'climb'], ['key', 'unlock'], ['towel', 'dry'], ['ruler', 'measure'], ['saw', 'cut'], ['net', 'catch']]],
  ['works in a', [['judge', 'court'], ['teacher', 'school'], ['chef', 'kitchen'], ['nurse', 'hospital'], ['actor', 'theatre'], ['pilot', 'cockpit'], ['librarian', 'library'], ['farmer', 'field'], ['scientist', 'laboratory'], ['astronaut', 'spacecraft']]],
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
const ODD_HARD = [
  [['cheerful', 'merry', 'jolly', 'joyful', 'glad'], ['gloomy', 'sullen', 'glum', 'miserable', 'morose'], 'words for happy', 'words for unhappy'],
  [['whisper', 'mutter', 'murmur', 'mumble'], ['bellow', 'roar', 'yell', 'bawl'], 'quiet ways of speaking', 'loud ways of speaking'],
  [['sprint', 'dash', 'race', 'hurtle'], ['stroll', 'amble', 'saunter', 'wander'], 'fast ways of moving', 'slow ways of moving'],
  [['iron', 'copper', 'silver', 'tin', 'lead'], ['ruby', 'emerald', 'sapphire', 'diamond', 'opal'], 'metals', 'gems'],
  [['novel', 'poem', 'play', 'story', 'diary'], ['author', 'poet', 'playwright', 'writer', 'novelist'], 'kinds of writing', 'kinds of writer'],
  [['glance', 'peek', 'glimpse', 'peep'], ['stare', 'gaze', 'gape', 'ogle'], 'quick looks', 'long looks'],
  [['brook', 'stream', 'river', 'creek'], ['pond', 'lake', 'pool', 'lagoon'], 'flowing water', 'still water'],
  [['century', 'decade', 'year', 'month'], ['metre', 'kilometre', 'mile', 'yard'], 'lengths of time', 'lengths of distance'],
  [['generous', 'kind', 'thoughtful', 'caring'], ['selfish', 'mean', 'greedy', 'spiteful'], 'kind qualities', 'unkind qualities'],
  [['gale', 'breeze', 'gust', 'draught'], ['drizzle', 'downpour', 'shower', 'deluge'], 'moving air', 'falling rain'],
];
vr('oddTwo', 'Odd two out', L => {
  const [A, B, an, bn] = pick(L >= 2 && Math.random() < 0.6 ? ODD_HARD : ODD), flip = Math.random() < 0.5, [main, odd, mn, on] = flip ? [B, A, bn, an] : [A, B, an, bn];
  const three = shuffle(main).slice(0, 3), two = shuffle(odd).slice(0, 2), all = shuffle([...three, ...two]);
  return twoQ('Three of these five words are related in some way. Find the two words that do not go with them.', line(all.join(' &nbsp; ')), all, two, `${three.join(', ')} are ${mn}; ${two.join(' and ')} are ${on}.`);
}, 1.2);
vr('letterSum', 'Letters for numbers', () => {
  for (let t = 0; t < 400; t++) {
    const vals = shuffle([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30, 36, 45]).slice(0, 5), L = 'ABCDE', v = {}; L.split('').forEach((c, i) => (v[c] = vals[i]));
    const k = Math.min(4, 1 + LV), terms = Array.from({ length: k }, () => pick(L)), ops = Array.from({ length: k - 1 }, () => pick(['+', '−', '×', '÷']));
    let val = v[terms[0]], ok = true; for (let i = 0; i < ops.length; i++) { const x = v[terms[i + 1]]; if (ops[i] === '+') val += x; else if (ops[i] === '−') val -= x; else if (ops[i] === '×') val *= x; else { if (val % x) { ok = false; break; } val /= x; } }
    const hit = ok && L.split('').find(c => v[c] === val); if (!hit) continue;
    const expr = terms.map((tm, i) => (i ? ops[i - 1] + ' ' : '') + tm).join(' ');
    return mc('Letters stand for numbers. Work out the answer to the sum, then give it as a letter.', line(`${L.split('').map(c => `${c} = ${v[c]}`).join(', ')}<br>${expr} = [ ? ]`), hit, [], `Working left to right: ${terms.map((tm, i) => (i ? ops[i - 1] + ' ' : '') + v[tm]).join(' ')} = ${val}, which is ${hit}.`, L.split(''));
  }
  return CURRICULUM.vr[0].find(x => x.id.endsWith('balance')).gen();
}, 1);
const SUMS = [   // left side shapes and right side shapes; each pair is a different shape of sum
  ['a + b', (a, b, c) => a + b], ['a − b', (a, b, c) => a - b], ['a × b', (a, b, c) => a * b], ['a ÷ b', (a, b, c) => (a % b ? NaN : a / b)], ['a + b − c', (a, b, c) => a + b - c], ['a × b + c', (a, b, c) => a * b + c], ['a × b − c', (a, b, c) => a * b - c], ['a + b + c', (a, b, c) => a + b + c],
];
const RIGHTS = [['d + ?', (L, d) => L - d], ['d − ?', (L, d) => d - L], ['? − d', (L, d) => L + d], ['d × ?', (L, d) => (L % d ? NaN : L / d)], ['? ÷ d', (L, d) => L * d], ['d ÷ ?', (L, d) => (L && d % L === 0 ? d / L : NaN)], ['? + d', (L, d) => L - d]];
vr('balance', 'Complete the sum', L => {
  if (Math.random() < 0.75) for (let t = 0; t < 600; t++) {
    const [lt, lf] = pick(SUMS), [rt, rf] = pick(RIGHTS), a = ri(2, 30), b = ri(2, 15), c = ri(1, 12), left = lf(a, b, c);
    if (!Number.isInteger(left) || left <= 0 || left > 200) continue;
    const d = rt.includes('×') || rt.includes('÷ ?') ? pick([2, 3, 4, 5, 6, 8, 10, 12]) * (rt.includes('÷ ?') ? left : 1) : ri(2, 40), x = rf(left, d);
    if (!Number.isInteger(x) || x <= 0 || x > 400) continue;
    const show = lt.replace('a', a).replace('b', b).replace('c', c), right = rt.replace('d', d).replace('?', '[ ? ]');
    return mc('Find the number that completes the sum correctly.', line(`${show} = ${right}`), x, [x + 1, x - 1, x + 2, x - 2, x * 2, left, x + 10, x + 3, x + 4, x + 5].filter(y => y > 0 && y !== x), `The left side is ${left}, so ${right.replace('[ ? ]', String(x))} = ${left}.`);
  }
  if (L >= 2) for (let t = 0; t < 400; t++) {   // three terms on the left, as in the harder real questions
    const a = ri(5, 40), b = ri(2, 30), c = ri(2, 25), left = a + b - c; if (left <= 1) continue;
    const d = pick([2, 3, 4, 5, 6, 8, 10]), e = d * ri(2, 9), r = e / d, x = left - r; if (x <= 0 || x > 60) continue;
    return mc('Find the number that completes the sum correctly.', line(`${a} + ${b} − ${c} = ${e} ÷ ${d} + [ ? ]`), x, [x + 1, x - 1, x + 2, left + r, x + 3, x - 2, x * 2].filter(y => y > 0), `The left side is ${left}. ${e} ÷ ${d} = ${r}, so the missing number is ${left} − ${r} = ${x}.`);
  }
  for (let t = 0; t < 400; t++) {
    const a = ri(2, 30), b = ri(2, 20), op1 = pick(['+', '−', '×', '÷']), left = op1 === '+' ? a + b : op1 === '−' ? a - b : op1 === '×' ? a * b : a % b ? null : a / b;
    if (left == null || left <= 0 || left > 150) continue;
    const c = ri(2, 30), op2 = pick(['+', '−', '×', '÷']); let x = op2 === '+' ? left - c : op2 === '−' ? c - left : op2 === '×' ? (left % c ? null : left / c) : left ? c / left : null;
    if (x == null || x <= 0 || !Number.isInteger(x) || x > 99) continue;
    const ans = x, wrong = shuffle([...new Set([ans + 1, ans - 1, ans + 2, ans - 2, ans * 2, ans + 10, Math.abs(left - c), ans + 3])].filter(y => y > 0 && y !== ans));
    return mc('Find the number that completes the sum correctly.', line(`${a} ${op1} ${b} = ${c} ${op2} [ ? ]`), ans, wrong, `The left side is ${left}, and ${c} ${op2} ${ans} = ${left}.`);
  }
}, 1);
function seriesRule() {   // returns six numbers and the rule in words
  const k = ri(0, 24), sgn = x => (x > 0 ? `add ${x}` : `take away ${-x}`);
  if (k === 22) { const a = ri(2, 9), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(i % 2 ? s0[i - 1] * 10 : s0[i - 1] + 1); return [s0, 'multiply by 10, then add 1, and repeat']; }
  if (k === 23) { const o = ri(1, 3), c = ri(1, 9); return [Array.from({ length: 6 }, (_, i) => (i + o) ** 3 - c), `cube numbers, each minus ${c}`]; }
  if (k === 24) { const a = ri(30, 60), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(i % 2 ? s0[i - 1] + 9 : s0[i - 1] - 5); return [s0, 'add 9, then take away 5, and repeat']; }
  if (k === 12) { const a = ri(1, 3), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(s0[i - 1] * (i + 1)); if (s0[5] > 5000) return seriesRule(); return [s0, 'multiply by 2, then 3, then 4, and so on']; }
  if (k === 13) { const o = ri(1, 4); return [Array.from({ length: 6 }, (_, i) => (i + o) * (i + o + 1)), 'each number is n × (n + 1): 1 × 2, 2 × 3, 3 × 4 and so on, moved along'].map((x, j) => (j ? x : x)); }
  if (k === 14) { const a = pick([12, 16, 20, 24, 40]), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(i % 2 ? s0[i - 1] / 2 : s0[i - 1] * 3); if (!s0.every(Number.isInteger)) return seriesRule(); return [s0, 'halve, then multiply by 3, and repeat']; }
  if (k === 15) { const a = ri(60, 120), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(s0[i - 1] - i); return [s0, 'take away 1, then 2, then 3, and so on']; }
  if (k === 16) { const d = ri(2, 5), a = ri(1, 9), s0 = []; for (let i = 0; i < 6; i++) s0.push(i % 2 ? s0[i - 1] * d : (i ? s0[i - 1] - 1 : a)); return [s0, `multiply by ${d}, then take away 1, and repeat`]; }
  if (k === 17) { const o = ri(0, 4); return [Array.from({ length: 6 }, (_, i) => 2 ** (i + o) + 1), 'powers of 2, each plus 1']; }
  if (k === 18) { const o = ri(1, 3); return [Array.from({ length: 6 }, (_, i) => (i + o) ** 2 - (i + o)), 'each number is n² − n']; }
  if (k === 19) { const a = ri(1, 9), b = ri(1, 9), s0 = [a, b]; for (let i = 2; i < 6; i++) s0.push(s0[i - 1] - s0[i - 2] + 10); return [s0, 'take the number two places back from the one before, then add 10']; }
  if (k === 20) { const a = ri(2, 9), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(s0[i - 1] + 11 * (i % 2 ? 1 : 2)); return [s0, 'add 11, then 22, and repeat']; }
  if (k === 21) { const a = ri(100, 200), d = ri(2, 4), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(s0[i - 1] - d * i * i); if (s0[5] < 0) return seriesRule(); return [s0, `take away ${d} × 1², then ${d} × 2², then ${d} × 3², and so on`]; }
  if (k === 0) { const d = pick([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15, -3, -4, -6, -7, -9, -11]), a = d > 0 ? ri(1, 40) : ri(70, 140); return [Array.from({ length: 6 }, (_, i) => a + d * i), `${sgn(d)} each time`]; }
  if (k === 1) { const r = pick([2, 3, 4]), a = ri(1, 6); return [Array.from({ length: 6 }, (_, i) => a * r ** i), `multiply by ${r} each time`]; }
  if (k === 2) { const r = pick([2, 3]), c = pick([1, 2, 3, -1, -2]), a = ri(2, 6), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(s0[i - 1] * r + c); return [s0, `multiply by ${r}, then ${sgn(c)}`]; }
  if (k === 3) { const g = ri(1, 4), d0 = ri(1, 6), a = ri(1, 20), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(s0[i - 1] + d0 + g * (i - 1)); return [s0, `the gap grows by ${g} each time`]; }
  if (k === 4) { const g = pick([2, 3]), a = ri(1, 9), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(s0[i - 1] + g ** (i - 1)); return [s0, `the gaps ${g === 2 ? 'double' : 'are multiplied by 3'} each time`]; }
  if (k === 5) { const [f, nm] = pick([[i => i * i, 'square numbers'], [i => i * i * i, 'cube numbers'], [i => (i * (i + 1)) / 2, 'triangle numbers'], [i => [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31][i - 1], 'prime numbers']]), o = ri(1, 4), c = pick([0, 1, 2, 3, -1, 5, 10]); return [Array.from({ length: 6 }, (_, i) => f(i + o) + c), c ? `${nm}, each ${c > 0 ? 'plus' : 'minus'} ${Math.abs(c)}` : nm]; }
  if (k === 6) { const a = ri(1, 30), b = ri(40, 90), d1 = pick([2, 3, 4, 5, 6, 7]), d2 = pick([-2, -3, -4, -5, -6, 3, 4]), s0 = []; for (let i = 0; i < 6; i++) s0.push(i % 2 === 0 ? a + d1 * (i / 2) : b + d2 * ((i - 1) / 2)); return [s0, `two series take turns: one goes ${sgn(d1).replace('add', 'up by')}, the other ${d2 > 0 ? `up by ${d2}` : `down by ${-d2}`}`]; }
  if (k === 7) { const a = ri(1, 5), b = ri(30, 80), d = pick([-4, -5, -7, 3, 6]), s0 = []; for (let i = 0; i < 6; i++) s0.push(i % 2 === 0 ? a * 2 ** (i / 2) : b + d * ((i - 1) / 2)); return [s0, `two series take turns: one doubles, the other goes ${d > 0 ? `up by ${d}` : `down by ${-d}`}`]; }
  if (k === 8) { const c = pick([0, 1, 2]), a = ri(1, 4), b = ri(1, 6), s0 = [a, b]; for (let i = 2; i < 6; i++) s0.push(s0[i - 1] + s0[i - 2] + c); return [s0, c ? `add the two numbers before, then add ${c}` : 'add the two numbers before']; }
  if (k === 9) { const p = ri(2, 6), m = pick([2, 3]), a = ri(1, 5), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(i % 2 ? s0[i - 1] + p : s0[i - 1] * m); return [s0, `add ${p}, then multiply by ${m}, and repeat`]; }
  if (k === 10) { const d0 = ri(8, 14), a = ri(1, 20), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(s0[i - 1] + d0 - (i - 1)); return [s0, 'the gap shrinks by 1 each time']; }
  const a = pick([64, 96, 128, 160, 192, 256, 320, 384]), s0 = [a]; for (let i = 1; i < 6; i++) s0.push(s0[i - 1] / 2); if (!Number.isInteger(s0[5])) return seriesRule(); return [s0, 'halve each time'];
}
vr('numSeries', 'Number series', () => {
  if (Math.random() < 0.7) { const [sq, why] = seriesRule(), ans = sq[5], shown = sq.slice(0, 5); const wrong = shuffle([...new Set([ans + 1, ans - 1, ans + 2, ans - 2, ans + (sq[5] - sq[4]), ans * 2, Math.round(ans * 1.5), ans + 3, ans + 4, ans + 5, ans + 10])].filter(y => y !== ans && y >= 0));
    return mc('Find the number that continues the series in the most sensible way.', line(shown.join(' &nbsp; ') + ' &nbsp; [ ? ]'), ans, wrong, `The rule: ${why}. So the next number is ${ans}.`); }
  const q = CURRICULUM.vr[0].find(x => x.id.endsWith('numSeqRaw')).gen(), ans = q.answer;
  if (LV === 3 && Math.random() < 0.7) {   // the harder kinds seen near the end of real papers
    const k = ri(0, 4); let sq, why;
    if (k === 0) { const a = ri(2, 6); sq = [a]; for (let i = 1; i < 6; i++) sq.push(sq[i - 1] * 2 - 1); why = 'double and take away 1 each time'; }
    else if (k === 1) { const o = ri(1, 4), c = ri(1, 5); sq = Array.from({ length: 6 }, (_, i) => (i + o) ** 2 + c); why = `square numbers, each plus ${c}`; }
    else if (k === 2) { const a = ri(1, 4); sq = [a]; for (let i = 1; i < 6; i++) sq.push(sq[i - 1] + 2 ** (i - 1) * ri(1, 1)); why = 'the gaps double each time (1, 2, 4, 8…)'; }
    else if (k === 3) { const a = ri(40, 90), b = ri(2, 6), c = ri(1, 3); sq = []; for (let i = 0; i < 6; i++) sq.push(i % 2 ? b * 2 ** ((i - 1) / 2) * c : a - 7 * (i / 2)); why = 'two series take turns: one goes down by 7, the other doubles'; }
    else { const a = ri(1, 3), b = ri(2, 4); sq = [a, b]; for (let i = 2; i < 6; i++) sq.push(sq[i - 1] * sq[i - 2]); if (sq[5] > 9999) return CURRICULUM.vr[0].find(x => x.id.endsWith('numSeries')).gen(); why = 'each number is the two before multiplied together'; }
    const ans3 = sq.pop(), wrong3 = shuffle([ans3 + 1, ans3 - 1, ans3 + 2, ans3 * 2, ans3 - 3, Math.round(ans3 * 1.5)].filter(y => y !== ans3 && y > 0));
    return mc('Find the number that continues the series in the most sensible way.', line(sq.join(' &nbsp; ') + ' &nbsp; [ ? ]'), ans3, wrong3, `The rule: ${why}. So the next number is ${ans3}.`);
  }
  const wrong = shuffle([ans + 1, ans - 1, ans + 2, ans - 2, ans + 5, ans * 2, ans - 3].filter(y => y !== ans && y >= 0));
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
vr('letterSeries', 'Letter series', L => {
  if (L === 3 && Math.random() < 0.5) {   // groups of three letters, each moving in its own way
    const st = [ri(0, 25), ri(0, 25), ri(0, 25)], d = [pick([1, 2, 3]), pick([-1, -2, 2]), pick([3, 4, -3])], at = i => st.map((v, j) => AB[(v + d[j] * i + 260) % 26]).join('');
    const seq = [0, 1, 2, 3].map(at), ans = at(4), sh = (x, j, by) => x.split('').map((c, k) => (k === j ? AB[(AB.indexOf(c) + by + 26) % 26] : c)).join('');
    return mc('Find the letters that continue the series. The alphabet is there to help you.', ALPHA + line(seq.join(' &nbsp; ') + ' &nbsp; [ ? ]'), ans, [sh(ans, 0, 1), sh(ans, 1, 1), sh(ans, 2, -1), sh(ans, 1, -1), sh(ans, 0, -1)], `Each of the three letters moves by its own amount: ${d.map(v => (v > 0 ? '+' + v : v)).join(', ')}.`);
  }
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
const MEAN = [['spring', ['season', 'summer'], ['jump', 'bounce']], ['bark', ['growl', 'howl'], ['trunk', 'branch']], ['bank', ['shore', 'edge'], ['money', 'savings']], ['match', ['game', 'contest'], ['flame', 'spark']], ['watch', ['clock', 'timer'], ['look', 'observe']], ['ring', ['circle', 'band'], ['call', 'phone']], ['rock', ['stone', 'boulder'], ['sway', 'swing']], ['fair', ['just', 'equal'], ['carnival', 'festival']], ['fine', ['well', 'healthy'], ['penalty', 'charge']], ['kind', ['nice', 'gentle'], ['sort', 'type']], ['mean', ['unkind', 'nasty'], ['average', 'middle']], ['park', ['garden', 'playground'], ['stop', 'leave']], ['play', ['game', 'sport'], ['drama', 'show']], ['present', ['gift', 'parcel'], ['now', 'current']], ['row', ['line', 'queue'], ['paddle', 'oar']], ['seal', ['close', 'shut'], ['walrus', 'otter']], ['sink', ['basin', 'tub'], ['drop', 'dip']], ['stamp', ['stomp', 'tread'], ['postage', 'letter']], ['star', ['sun', 'planet'], ['hero', 'celebrity']], ['train', ['coach', 'teach'], ['railway', 'carriage']], ['trip', ['journey', 'outing'], ['stumble', 'fall']], ['wave', ['ripple', 'surf'], ['greet', 'signal']], ['well', ['fit', 'healthy'], ['spring', 'fountain']], ['letter', ['note', 'message'], ['character', 'symbol']], ['pound', ['money', 'coin'], ['hit', 'beat']], ['change', ['alter', 'swap'], ['coins', 'cash']], ['point', ['tip', 'end'], ['aim', 'show']], ['cross', ['angry', 'annoyed'], ['over', 'across']], ['duck', ['goose', 'swan'], ['dodge', 'bend']], ['roll', ['bun', 'bread'], ['spin', 'turn']], ['bow', ['ribbon', 'knot'], ['bend', 'kneel']], ['file', ['folder', 'document'], ['smooth', 'rasp']], ['jam', ['jelly', 'spread'], ['squeeze', 'cram']], ['nail', ['hammer', 'screw'], ['claw', 'talon']], ['ruler', ['king', 'queen'], ['measure', 'tape']], ['date', ['day', 'month'], ['fruit', 'fig']], ['light', ['lamp', 'bulb'], ['feathery', 'weightless']], ['fly', ['soar', 'glide'], ['gnat', 'midge']], ['right', ['correct', 'true'], ['left', 'side']], ['bat', ['club', 'racket'], ['owl', 'moth']], ['pitch', ['field', 'ground'], ['throw', 'toss']], ['tie', ['knot', 'bind'], ['draw', 'level']], ['palm', ['hand', 'wrist'], ['tree', 'coconut']], ['bear', ['tolerate', 'endure'], ['grizzly', 'cub']], ['minute', ['tiny', 'small'], ['second', 'hour']], ['object', ['protest', 'disagree'], ['thing', 'item']], ['refuse', ['decline', 'reject'], ['rubbish', 'waste']], ['lead', ['guide', 'direct'], ['metal', 'iron']], ['wind', ['breeze', 'gale'], ['twist', 'coil']], ['close', ['shut', 'seal'], ['near', 'nearby']], ['desert', ['abandon', 'leave'], ['dunes', 'oasis']], ['current', ['present', 'modern'], ['flow', 'stream']], ['iron', ['metal', 'steel'], ['press', 'smooth']], ['last', ['final', 'end'], ['endure', 'continue']], ['mine', ['yours', 'ours'], ['quarry', 'pit']], ['note', ['message', 'memo'], ['tone', 'sound']], ['pupil', ['student', 'scholar'], ['iris', 'eye']], ['rest', ['relax', 'sleep'], ['remainder', 'others']], ['rose', ['bloom', 'flower'], ['climbed', 'ascended']], ['sentence', ['phrase', 'clause'], ['punishment', 'penalty']], ['shed', ['hut', 'cabin'], ['moult', 'drop']], ['sole', ['only', 'single'], ['plaice', 'flatfish']], ['space', ['gap', 'room'], ['universe', 'cosmos']], ['squash', ['crush', 'squeeze'], ['cordial', 'drink']], ['suit', ['outfit', 'costume'], ['fit', 'match']], ['swallow', ['gulp', 'devour'], ['martin', 'swift']], ['tap', ['knock', 'pat'], ['faucet', 'spout']], ['trunk', ['stem', 'bark'], ['chest', 'case']], ['yard', ['garden', 'court'], ['metre', 'foot']], ['bill', ['beak', 'nib'], ['invoice', 'receipt']], ['bolt', ['lock', 'latch'], ['dash', 'dart']], ['bright', ['shiny', 'gleaming'], ['clever', 'smart']], ['charge', ['cost', 'fee'], ['rush', 'stampede']], ['coach', ['bus', 'carriage'], ['trainer', 'tutor']], ['cold', ['chilly', 'icy'], ['flu', 'sniffle']], ['company', ['firm', 'business'], ['friendship', 'guests']], ['express', ['say', 'state'], ['fast', 'rapid']], ['fire', ['flame', 'blaze'], ['dismiss', 'sack']], ['hide', ['conceal', 'cover'], ['skin', 'leather']], ['loaf', ['bread', 'bun'], ['laze', 'lounge']], ['organ', ['piano', 'keyboard'], ['heart', 'liver']], ['punch', ['hit', 'thump'], ['drink', 'juice']], ['scale', ['climb', 'ascend'], ['balance', 'weighing machine']], ['spell', ['charm', 'magic'], ['period', 'stretch']], ['stick', ['twig', 'branch'], ['glue', 'paste']], ['firm', ['solid', 'hard'], ['business', 'company']]];
vr('meanings', 'Words with two meanings', () => {
  const [w, p1, p2] = pick(MEAN), wrong = shuffle(MEAN.filter(m => m[0] !== w).map(m => m[0])).slice(0, 4);
  return mc('Find the word that goes equally well with both pairs of words in brackets.', line(`${brk(p1)} &nbsp; ${brk(p2)}`), w, wrong, `${cap(w)} goes with ${p1.join(' and ')}, and also with ${p2.join(' and ')}.`);
}, 1);
vr('brackets', 'Number relationships', () => {
  const rules = [[(a, b) => a * b, 'multiply the outside numbers'], [(a, b) => (a - b) * 2, 'take the second from the first, then double']];
  for (const k of [1, 2, 3, 4, 5]) { rules.push([(a, b) => a + b + k, `add the outside numbers, then add ${k}`]); rules.push([(a, b) => a * b + k, `multiply them, then add ${k}`]); rules.push([(a, b) => a * b - k, `multiply them, then take away ${k}`]); }
  for (const k of [2, 3, 4, 5]) { rules.push([(a, b) => (a + b) * k, `add them, then multiply by ${k}`]); rules.push([(a, b) => (a - b) * k, `take the second from the first, then multiply by ${k}`]); rules.push([(a, b) => k * a + b, `multiply the first by ${k}, then add the second`]); rules.push([(a, b) => a + k * b, `add the first to ${k} times the second`]); }
  rules.push([(a, b) => a * b - a, 'multiply them, then take away the first'], [(a, b) => a * b + a, 'multiply them, then add the first'], [(a, b) => a * b + b, 'multiply them, then add the second'], [(a, b) => a * b - b, 'multiply them, then take away the second'], [(a, b) => a * a + b, 'square the first, then add the second'], [(a, b) => a * a - b, 'square the first, then take away the second'], [(a, b) => a + b * b, 'add the first to the square of the second'], [(a, b) => (a + 1) * b, 'add 1 to the first, then multiply by the second'], [(a, b) => a * (b + 1), 'multiply the first by one more than the second'], [(a, b) => (a + 1) * (b + 1), 'add 1 to each, then multiply'], [(a, b) => (a - 1) * (b - 1), 'take 1 from each, then multiply'], [(a, b) => a * a + b * b, 'square both, then add'], [(a, b) => a * a - b * b, 'square both, then take the second from the first'], [(a, b) => 2 * a * b, 'multiply them, then double'], [(a, b) => a * b * 3, 'multiply them, then multiply by 3'], [(a, b) => 10 * a + b, 'put the two digits side by side'], [(a, b) => 10 * b + a, 'put the two digits side by side, the other way round'],
    [(a, b) => (a + b) ** 2, 'add them, then square'], [(a, b) => a * b + a + b, 'multiply them, then add both'], [(a, b) => (a * b) / 2, 'multiply them, then halve'], [(a, b) => (a + b) / 2, 'find the number halfway between them'], [(a, b) => a * b - (a + b), 'multiply them, then take away their sum'], [(a, b) => (a - b) ** 2, 'take the second from the first, then square'], [(a, b) => a * a * b, 'square the first, then multiply by the second'], [(a, b) => a + b + a * b, 'add them, then add their product'], [(a, b) => 3 * a - b, 'treble the first, then take away the second'], [(a, b) => a * 5 + b * 2, 'five times the first plus twice the second'], [(a, b) => (a + 2) * (b - 1), 'add 2 to the first, take 1 from the second, then multiply'], [(a, b) => a * b * 2 + 1, 'multiply them, double, then add 1'], [(a, b) => (a + b) * (a - b), 'multiply their sum by their difference'], [(a, b) => 100 - a * b, 'take their product away from 100'], [(a, b) => a * 10 - b, 'ten times the first, minus the second'], [(a, b) => a * a + 2 * b, 'square the first, then add twice the second'], [(a, b) => (2 * a + b) * 2, 'double the first, add the second, then double'], [(a, b) => a * b + 10, 'multiply them, then add 10'], [(a, b) => a + b + 10, 'add them, then add 10'], [(a, b) => a * b - 10, 'multiply them, then take away 10'], [(a, b) => 4 * a + 4 * b, 'add them, then multiply by 4 (or add four times each)'], [(a, b) => a * a - 2 * b, 'square the first, then take away twice the second'], [(a, b) => (a * b + a) / 2, 'multiply them, add the first, then halve'], [(a, b) => a * b + a * a, 'multiply them, then add the square of the first'], [(a, b) => (a + b) * a, 'add them, then multiply by the first'], [(a, b) => (a - b) * b, 'take the second from the first, then multiply by the second'], [(a, b) => a + b + a + b + 1, 'double their sum, then add 1'], [(a, b) => 50 - a - b, 'take both away from 50']);
  let f, why, rows, ans; for (let t = 0; t < 50; t++) { [f, why] = pick(rules); rows = Array.from({ length: 3 }, () => { const a = ri(3, 12), b = ri(2, a - 1); return [a, b]; }); ans = f(...rows[2]); if (rows.every(r => Number.isInteger(f(...r)) && f(...r) >= 0 && f(...r) < 1000)) break; }
  return mc('Find the number that completes the last set in the same way as the first two sets.', line(rows.map((r, i) => `${r[0]} (${i < 2 ? f(...r) : '?'}) ${r[1]}`).join(' &nbsp;&nbsp; ')), ans, [...new Set([ans + 1, ans - 1, ans + 2, ans - 2, rows[2][0] * rows[2][1], rows[2][0] + rows[2][1], ans + 4])].filter(y => y !== ans && y >= 0), `The rule: ${why}. ${rows[2][0]} and ${rows[2][1]} give ${ans}.`);
}, 1);
vr('logic', 'Logical thinking', L => {
  if (L === 3 && Math.random() < 0.5) for (let t = 0; t < 400; t++) {   // ages: who are the twins?
    const ppl = shuffle(NAMES).slice(0, 5), base = ri(8, 10), ages = shuffle([base + 2, base + 1, base, base, base - 1]), A = {}; ppl.forEach((p, i) => (A[p] = ages[i]));
    const twins = ppl.filter(p => ages.filter(x => x === A[p]).length === 2), facts = [], cands = [];
    for (const x of ppl) for (const y of ppl) if (x !== y && A[x] - A[y] > 0 && A[x] - A[y] <= 2) cands.push(`${x} is ${A[x] - A[y]} year${A[x] - A[y] > 1 ? 's' : ''} older than ${y}.`);
    for (const x of ppl) for (const y of ppl) if (x !== y && A[x] > A[y]) cands.push(`${x} is older than ${y}.`);
    const pickF = shuffle(cands).slice(0, ri(3, 4));
    const parse = f => { let m = f.match(/^(\w+) is (\d) years? older than (\w+)\.$/); if (m) return w => w[m[1]] - w[m[3]] === +m[2]; m = f.match(/^(\w+) is older than (\w+)\.$/); return w => w[m[1]] > w[m[2]]; };
    const tests = pickF.map(parse), worlds = perms(ages).map(p => { const w = {}; ppl.forEach((x, i) => (w[x] = p[i])); return w; }).filter(w => tests.every(f => f(w)));
    const pairs = new Set(worlds.map(w => ppl.filter(p => ppl.filter(q => w[q] === w[p]).length === 2).sort().join(' and ')));
    if (pairs.size !== 1) continue;
    const ans = [...pairs][0], wrong = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { const pr = [ppl[i], ppl[j]].sort().join(' and '); if (pr !== ans) wrong.push(pr); }
    return mc('Read the information, then find the correct answer.', `<div class="vr-facts"><p>${ppl.slice(0, 4).join(', ')} and ${ppl[4]} are ${ages.slice().sort((x, y) => y - x).map(String).join(', ').replace(/, (\d+)$/, ' and $1')} years old, but not in that order.</p>${pickF.map(f => `<p>${f}</p>`).join('')}<p><b>Who are the twins?</b></p></div>`, ans, shuffle(wrong), `Only one way of giving out the ages fits every fact: ${ppl.map(p => `${p} ${A[p]}`).join(', ')}.`);
  }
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
const BASE = { circle: '<circle cx="50" cy="50" r="30"/>', square: '<rect x="22" y="22" width="56" height="56"/>', rectangle: '<rect x="14" y="30" width="72" height="40"/>', triangle: '<polygon points="50,18 82,78 18,78"/>', pentagon: '<polygon points="50,17 82,40 70,79 30,79 18,40"/>', hexagon: '<polygon points="32,19 68,19 86,50 68,81 32,81 14,50"/>', diamond: '<polygon points="50,14 84,50 50,86 16,50"/>', star: '<polygon points="50,14 58,39 85,39 63,55 71,81 50,65 29,81 37,55 15,39 42,39"/>', cross: '<polygon points="40,16 60,16 60,40 84,40 84,60 60,60 60,84 40,84 40,60 16,60 16,40 40,40"/>', lshape: '<polygon points="26,14 46,14 46,62 80,62 80,84 26,84"/>', flag: '<polygon points="30,12 36,12 36,22 80,34 36,48 36,88 30,88"/>', arrow: '<polygon points="50,12 80,44 61,44 61,88 39,88 39,44 20,44"/>', boot: '<polygon points="30,14 50,14 50,58 82,58 82,84 30,84"/>', step: '<polygon points="16,84 16,56 38,56 38,36 60,36 60,16 84,16 84,84"/>', hook: '<polygon points="30,14 70,14 70,62 50,84 32,84 32,70 46,70 56,58 56,28 30,28"/>', pin: '<polygon points="42,10 56,10 56,58 78,58 78,72 56,72 56,90 42,90"/>', rtri: '<polygon points="18,84 84,84 18,24"/>' };
const SIDES = { square: 4, rectangle: 4, triangle: 3, pentagon: 5, hexagon: 6, diamond: 4, cross: 12, lshape: 6, boot: 6, arrow: 7, flag: 7, step: 8, hook: 10, pin: 8, rtri: 3 };
const FILL = { solid: '#1D2B4F', grey: '#9AA7BD', white: '#FFFFFF', striped: 'url(#gs-st)', dotted: 'url(#gs-dt)' };
const DEFS = '<defs><pattern id="gs-st" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#fff"/><rect width="3" height="8" fill="#1D2B4F"/></pattern><pattern id="gs-dt" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#fff"/><circle cx="4.5" cy="4.5" r="2" fill="#1D2B4F"/></pattern></defs>';
const SHAPES = ['circle', 'square', 'triangle', 'pentagon', 'hexagon', 'diamond', 'star', 'cross', 'rectangle'], CHIRAL = ['lshape', 'flag', 'boot', 'step', 'hook', 'pin', 'rtri'], TURNY = ['lshape', 'flag', 'boot', 'arrow'], FILLS = Object.keys(FILL);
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
  ['solid', 'each is shaded black', f => f.fill === 'solid', f => ({ ...f, fill: 'solid' }), f => ({ ...f, fill: pick(['grey', 'white', 'striped', 'dotted']) })],
  ['grey', 'each is shaded grey', f => f.fill === 'grey', f => ({ ...f, fill: 'grey' }), f => ({ ...f, fill: pick(['solid', 'white', 'striped', 'dotted']) })],
  ['dotted', 'each is filled with a dotted pattern', f => f.fill === 'dotted', f => ({ ...f, fill: 'dotted' }), f => ({ ...f, fill: pick(['solid', 'white', 'striped', 'grey']) })],
  ['dots2', 'each has two small dots inside', f => f.n === 2 && !f.spot, f => ({ ...f, n: 2, spot: false }), f => ({ ...f, n: pick([0, 1, 3, 4]) })],
  ['dots1', 'each has one small dot inside', f => f.n === 1 && !f.spot, f => ({ ...f, n: 1, spot: false }), f => ({ ...f, n: pick([0, 2, 3]) })],
  ['oddDots', 'each has an odd number of small dots', f => [1, 3, 5].includes(f.n) && !f.spot, f => ({ ...f, n: pick([1, 3, 5]), spot: false }), f => ({ ...f, n: pick([0, 2, 4]) })],
  ['barH', 'each has a line going straight across it', f => f.bar === 'h', f => ({ ...f, bar: 'h' }), f => ({ ...f, bar: pick(['v', undefined]) })],
  ['right', 'each shape has at least one right angle', f => ['square', 'rectangle', 'cross', 'diamond'].includes(f.shape), f => ({ ...f, shape: pick(['square', 'rectangle', 'cross']) }), f => ({ ...f, shape: pick(['triangle', 'pentagon', 'hexagon', 'circle', 'star']) })],
  ['small', 'each is small', f => f.s === 0.62, f => ({ ...f, s: 0.62 }), f => ({ ...f, s: 1 })],
];
const FGROUP = { spot: 'dots', dots3: 'dots', dots2: 'dots', dots1: 'dots', oddDots: 'dots', sq: 'sq', four: 'shape', right: 'shape', striped: 'fill', solid: 'fill', grey: 'fill', dotted: 'fill', barV: 'line', barH: 'line', small: 'size' };
const likeGen = k => L => retry('like', () => {
  if (L === 3) {   // hard: two features shared at once; each wrong answer has only one of them
    const f1 = pick(FEATS), f2 = pick(FEATS.filter(f => FGROUP[f[0]] !== FGROUP[f1[0]]));
    const both = f => f1[2](f) && f2[2](f), giveBoth = f => f2[3](f1[3](f));
    const left = Array.from({ length: k }, () => giveBoth(randFig({ n: pick([0, 1, 2]) })));
    if (new Set(left.map(f => f.shape)).size < k) return null;
    const right = giveBoth(randFig({ n: pick([0, 1, 2]) })), wrongs = Array.from({ length: 12 }, (_, i) => (i % 2 ? f2[4](giveBoth(randFig())) : f1[4](giveBoth(randFig()))));
    if (!both(right) || wrongs.some(both)) return null;
    return fq(`On the left are ${k === 3 ? 'three' : 'two'} figures that are alike. Which figure on the right is most like them?`, `<div class="nvr-row like">${left.map(fig).join('')}<span class="nvr-sep"></span></div>`, right, wrongs, `Two things are shared: ${f1[1].replace('each ', '')} and ${f2[1].replace('each ', '')}. Only one answer has both.`);
  }
  const [id, why, test, give, broke] = pick(FEATS);
  const left = Array.from({ length: k }, () => give(randFig({ n: pick([0, 0, 1, 2]), bar: pick([undefined, undefined, 'h']) })));
  if (new Set(left.map(f => f.shape)).size < k || new Set(left.map(f => f.fill)).size < 2) return null;   // vary the other features, so only one rule fits
  const right = give(randFig({ n: pick([0, 1, 2]) })), wrongs = Array.from({ length: 10 }, () => broke(give(randFig({ n: pick([0, 1, 2]) }))));
  if (!test(right) || wrongs.some(test)) return null;
  return fq(`On the left are ${k === 3 ? 'three' : 'two'} figures that are alike. Which figure on the right is most like them?`, `<div class="nvr-row like">${left.map(fig).join('')}<span class="nvr-sep"></span></div>`, right, wrongs, `${cap(why)}, and only one answer does too.`);
});
nvr('like3', 'Most like the first three', L => likeGen(3)(L)(), 1.1);
nvr('like2', 'Most like the first two', L => likeGen(2)(L)(), 1.1);
nvr('odd', 'Odd one out', L => retry('odd', () => {
  if (L === 3) {
    const f1 = pick(FEATS), f2 = pick(FEATS.filter(f => FGROUP[f[0]] !== FGROUP[f1[0]])), giveBoth = f => f2[3](f1[3](f)), both = f => f1[2](f) && f2[2](f);
    const four = Array.from({ length: 4 }, () => giveBoth(randFig({ n: pick([0, 1, 2]) }))), odd = (Math.random() < 0.5 ? f1 : f2)[4](giveBoth(randFig({ n: pick([0, 1, 2]) })));
    if (!four.every(both) || both(odd) || new Set(four.map(f => f.shape)).size < 3) return null;
    const r = fig(odd), ws = [...new Set(four.map(fig))]; if (ws.length < 4) return null;
    return { prompt: 'Which figure is most unlike the other four?', kind: 'choice', html: true, abc: true, options: shuffle([r, ...ws]), answer: r, explain: `The other four share two things: ${f1[1].replace('each ', '')} and ${f2[1].replace('each ', '')}. The odd one out is missing one of them.` };
  }
  const [, why, test, give, broke] = pick(FEATS), four = Array.from({ length: 4 }, () => give(randFig({ n: pick([0, 1, 2]) }))), odd = broke(give(randFig({ n: pick([0, 1, 2]) })));
  if (!four.every(test) || test(odd) || new Set(four.map(f => f.shape)).size < 3) return null;
  const r = fig(odd), ws = [...new Set(four.map(fig))]; if (ws.length < 4) return null;
  return { prompt: 'Which figure is most unlike the other four?', kind: 'choice', html: true, abc: true, options: shuffle([r, ...ws]), answer: r, explain: `In the other four, ${why.replace('each has', 'each one has').replace('each is', 'each one is')}.` };
})(), 1);
nvr('series', 'Complete the series', L => retry('series', () => {
  const k = L === 3 ? pick([3, 4, 8]) : pick([0, 1, 2, 5, 6, 7, 9]), gap = ri(0, 4); let seq, wrongs, why;
  if (k === 5) { const shape = pick(SHAPES), fill = pick(['solid', 'grey', 'striped']); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill, s: i % 2 ? 0.62 : 1 })); const t = seq[gap]; wrongs = [{ ...t, s: t.s === 1 ? 0.62 : 1 }, { ...t, fill: 'white' }, { ...t, shape: pick(SHAPES.filter(x => x !== shape)) }, { ...t, spot: true }, { ...t, n: 1 }]; why = 'the figure is big, then small, in turn'; }
  if (k === 6) { const shape = pick(['circle', 'square', 'hexagon']), n0 = ri(0, 1); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill: 'white', bar: i % 2 ? 'v' : 'h', n: n0 + i })); const t = seq[gap]; wrongs = [{ ...t, bar: t.bar === 'h' ? 'v' : 'h' }, { ...t, n: t.n + 1 }, { ...t, n: Math.max(0, t.n - 1) }, { ...t, bar: undefined }, { ...t, fill: 'grey' }]; why = 'the line turns between across and up-and-down, and a dot is added each time'; }
  if (k === 7) { const shape = pick(['circle', 'square', 'pentagon', 'hexagon']), fill = pick(['white', 'grey']); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill, n: 5 - i })); const t = seq[gap]; wrongs = [{ ...t, n: t.n + 1 }, { ...t, n: Math.max(0, t.n - 1) || 2 }, { ...t, fill: 'solid' }, { ...t, shape: pick(['circle', 'square', 'pentagon', 'hexagon'].filter(x => x !== shape)) }, { ...t, n: t.n === 3 ? 4 : 3 }]; why = 'one dot is taken away each time'; }
  if (k === 8) { const shape = pick(TURNY), cyc = shuffle(['solid', 'grey', 'striped', 'white']); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill: cyc[i % 4], rot: 90 * i })); const t = seq[gap]; wrongs = [{ ...t, fill: cyc[(gap + 1) % 4] }, { ...t, rot: t.rot + 90 }, { ...t, rot: t.rot + 90, fill: cyc[(gap + 3) % 4] }, { ...t, flip: true }, { ...t, rot: t.rot + 180 }]; why = `the figure turns 90° each time and the shading goes ${cyc.join(', ')}`; }
  if (k === 9) { const shape = pick(TURNY), fill = pick(['solid', 'white', 'striped']), st = pick([135, 180, -135]); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill, rot: st * i })); const t = seq[gap]; wrongs = [{ ...t, rot: t.rot + 90 }, { ...t, rot: t.rot + 45 }, { ...t, flip: true }, { ...t, rot: t.rot + 180 + 45 }, { ...t, fill: fill === 'solid' ? 'white' : 'solid' }]; why = `the figure turns ${Math.abs(st)}° ${st > 0 ? 'clockwise' : 'anticlockwise'} each time`; }
  if (k >= 5) return fq('Five squares are arranged in order, and one has been left empty. Which figure goes in the empty square?', rowOf(seq, gap), seq[gap], wrongs, `In this series ${why}.`);
  if (k === 4) { const shape = pick(TURNY), st = pick([90, -90]), n0 = ri(0, 1); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill: 'white', rot: st * i, n: n0 + i })); const t = seq[gap]; wrongs = [{ ...t, n: t.n + 1 }, { ...t, rot: t.rot + st }, { ...t, rot: t.rot + st, n: Math.max(0, t.n - 1) }, { ...t, flip: true }, { ...t, n: Math.max(0, t.n - 1) }]; why = `two things change: the figure turns ${Math.abs(st)}° ${st > 0 ? 'clockwise' : 'anticlockwise'} and gains a dot each time`; return fq('Five squares are arranged in order, and one has been left empty. Which figure goes in the empty square?', rowOf(seq, gap), seq[gap], wrongs, `In this series ${why}.`); }
  if (k === 0) { const shape = pick(TURNY), fill = pick(['solid', 'white', 'grey', 'striped']), st = pick([45, 90, -90, -45]), r0 = pick([0, 90, 180]); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill, rot: r0 + st * i })); const t = seq[gap]; wrongs = [{ ...t, rot: t.rot + st }, { ...t, rot: t.rot - st }, { ...t, flip: true }, { ...t, rot: t.rot + 180 }, { ...t, fill: fill === 'solid' ? 'white' : 'solid' }]; why = `the figure turns ${Math.abs(st)}° ${st > 0 ? 'clockwise' : 'anticlockwise'} each time`; }
  else if (k === 1) { const shape = pick(SHAPES.filter(x => x !== 'star' && x !== 'cross')), fill = pick(['white', 'grey']), n0 = ri(0, 1); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill, n: n0 + i })); const t = seq[gap]; wrongs = [{ ...t, n: Math.max(0, t.n - 1) }, { ...t, n: t.n + 1 > 5 ? 3 : t.n + 1 }, { ...t, shape: pick(SHAPES.filter(x => x !== shape && x !== 'star' && x !== 'cross')) }, { ...t, fill: 'solid' }, { ...t, n: t.n === 2 ? 4 : 2 }]; why = 'one more dot is added each time'; }
  else if (k === 2) { const shape = pick(SHAPES), cyc = shuffle(['solid', 'white', 'striped']); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill: cyc[i % 3] })); const t = seq[gap]; wrongs = FILLS.filter(x => x !== t.fill).map(x => ({ ...t, fill: x })); why = `the shading repeats: ${cyc.join(', ')}`; }
  else { const shape = pick(TURNY), fills = shuffle(['solid', 'white']); seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill: fills[i % 2], rot: 90 * i })); const t = seq[gap]; wrongs = [{ ...t, fill: fills[(gap + 1) % 2] }, { ...t, rot: t.rot + 90 }, { ...t, rot: t.rot + 90, fill: fills[(gap + 1) % 2] }, { ...t, flip: true }, { ...t, rot: t.rot + 180 }]; why = 'the figure turns 90° clockwise each time and the shading swaps'; }
  return fq('Five squares are arranged in order, and one has been left empty. Which figure goes in the empty square?', rowOf(seq, gap), seq[gap], wrongs, `In this series ${why}.`);
})(), 1.2);
const TRANS = [['turn', f => ({ ...f, rot: ((f.rot || 0) + 90) % 360 }), 'turns 90° clockwise'], ['flip', f => ({ ...f, flip: !f.flip }), 'is reflected left to right'], ['shade', f => ({ ...f, fill: f.fill === 'solid' ? 'white' : 'solid' }), 'swaps black and white shading'], ['spot', f => ({ ...f, spot: !f.spot }), f => 'gains a black spot'], ['half', f => ({ ...f, rot: ((f.rot || 0) + 180) % 360 }), 'turns half a turn'], ['dot', f => ({ ...f, n: (f.n || 0) + 1 }), 'gains one small dot'],
  ['shrink', f => ({ ...f, s: f.s === 0.62 ? 1 : 0.62 }), 'changes size'], ['bar', f => ({ ...f, bar: f.bar ? undefined : 'h' }), 'gains a line across it'], ['dot2', f => ({ ...f, n: (f.n || 0) + 2 }), 'gains two small dots'], ['turn45', f => ({ ...f, rot: ((f.rot || 0) + 45) % 360 }), 'turns 45° clockwise'], ['anti', f => ({ ...f, rot: ((f.rot || 0) + 270) % 360 }), 'turns 90° anticlockwise'], ['grey', f => ({ ...f, fill: f.fill === 'grey' ? 'white' : 'grey' }), 'swaps its shading for grey'], ['square', f => ({ ...f, sq: !f.sq }), 'gains a small square on its outline']];
nvr('pair', 'Complete the pair', L => retry('pair', () => {
  if (L === 3) {   // hard: two changes at once
    const [t1, t2] = shuffle(TRANS.filter(t => ['turn', 'flip', 'shade', 'spot', 'shrink', 'bar', 'dot', 'grey', 'square', 'anti'].includes(t[0]))).slice(0, 2), T2 = f => t2[1](t1[1](f));
    const A = { shape: pick(TURNY), fill: pick(['solid', 'white']), rot: pick([0, 90]) }, C = { shape: pick(TURNY.filter(x => x !== A.shape)), fill: pick(['solid', 'white']), rot: pick([0, 90, 180]) };
    const B = T2(A), D = T2(C); if (fig(A) === fig(B) || fig(C) === fig(D) || fig(t1[1](C)) === fig(D) || fig(t2[1](C)) === fig(D)) return null;
    const desc = t => (typeof t[2] === 'function' ? t[2]() : t[2]);
    return fq('The first figure changes into the second. Which figure on the right goes with the third in the same way?', `<div class="nvr-row">${fig(A)}<span class="nvr-arrow">→</span>${fig(B)}<span class="nvr-sep"></span>${fig(C)}<span class="nvr-arrow">→</span><span class="nvf q">?</span></div>`, D, [t1[1](C), t2[1](C), C, T2({ ...C, flip: !C.flip }), TRANS.find(t => t[0] === 'half')[1](D)], `Two changes happen: the figure ${desc(t1)} and ${desc(t2)}. Do both to the third.`);
  }
  const [name, T, how] = pick(TRANS), A = { shape: pick(TURNY), fill: pick(['solid', 'white', 'grey']), rot: pick([0, 90]), n: name === 'dot' ? ri(0, 2) : 0 }, C = { shape: pick(TURNY.filter(x => x !== A.shape)), fill: pick(['solid', 'white', 'grey']), rot: pick([0, 90, 180]), n: name === 'dot' ? ri(0, 2) : 0 };
  const B = T(A), D = T(C); if (fig(A) === fig(B) || fig(C) === fig(D)) return null;
  const others = TRANS.filter(t => t[0] !== name).map(t => t[1](C)).concat([C, T({ ...C, flip: !C.flip })]);
  return fq('The first figure changes into the second. Which figure on the right goes with the third in the same way?', `<div class="nvr-row">${fig(A)}<span class="nvr-arrow">→</span>${fig(B)}<span class="nvr-sep"></span>${fig(C)}<span class="nvr-arrow">→</span><span class="nvf q">?</span></div>`, D, shuffle(others), `The first figure ${typeof how === 'function' ? how() : how}; do the same to the third.`);
})(), 1.2);
nvr('grid', 'Complete the grid', retry('grid', () => {
  if (Math.random() < 0.5) {   // 2 by 2: the top row shows a change; do the same along the bottom row
    const [name, T, how] = pick(TRANS.filter(t => t[0] !== 'half')), A = { shape: pick(TURNY), fill: pick(['solid', 'white', 'grey']), rot: pick([0, 90]) }, C = { shape: pick(TURNY.filter(x => x !== A.shape)), fill: pick(['white', 'grey', 'striped']), rot: pick([0, 90, 180]) }, B = T(A), D = T(C);
    if (fig(A) === fig(B)) return null;
    return fq('One square of the big square has been left empty. Which figure on the right should fill it?', `<div class="nvr-grid g2">${fig(A)}${fig(B)}${fig(C)}<span class="nvf q">?</span></div>`, D, shuffle(TRANS.filter(t => t[0] !== name).map(t => t[1](C)).concat([C])), `Along the top the figure ${typeof how === 'function' ? how() : how}; do the same along the bottom.`);
  }
  if (Math.random() < 0.5) {   // 3 by 3: each row has its own shape, each column its own shading (or number of dots)
    const shapes3 = shuffle(SHAPES.filter(x => !['star', 'cross'].includes(x))).slice(0, 3), byDots = Math.random() < 0.5, cols = byDots ? shuffle([1, 2, 3]) : shuffle(['solid', 'white', 'striped', 'grey']).slice(0, 3), gap = ri(0, 8);
    const cellAt = (r, c) => (byDots ? { shape: shapes3[r], fill: 'white', n: cols[c] } : { shape: shapes3[r], fill: cols[c] }), cells = []; for (let i = 0; i < 9; i++) cells.push(cellAt(Math.floor(i / 3), i % 3));
    const t = cells[gap], r0 = Math.floor(gap / 3), c0 = gap % 3;
    return fq('One square of the big square has been left empty. Which figure on the right should fill it?', `<div class="nvr-grid g3">${cells.map((c, i) => (i === gap ? '<span class="nvf q">?</span>' : fig(c))).join('')}</div>`, t, [cellAt((r0 + 1) % 3, c0), cellAt(r0, (c0 + 1) % 3), cellAt((r0 + 2) % 3, (c0 + 2) % 3), cellAt(r0, (c0 + 2) % 3), cellAt((r0 + 1) % 3, (c0 + 1) % 3)], `Each row keeps the same shape and each column keeps the same ${byDots ? 'number of dots' : 'shading'}.`);
  }
  const a = { shape: pick(TURNY), fill: pick(['solid', 'grey']), rot: pick([0, 90, 180, 270]) }, b = { shape: pick(SHAPES.filter(x => x !== 'star')), fill: 'white' }, cells = [], gap = ri(0, 8);   // 3 by 3: two figures alternate
  for (let i = 0; i < 9; i++) cells.push((Math.floor(i / 3) + (i % 3)) % 2 ? b : a);
  const t = cells[gap];
  return fq('One square of the big square has been left empty. Which figure on the right should fill it?', `<div class="nvr-grid g3">${cells.map((c, i) => (i === gap ? '<span class="nvf q">?</span>' : fig(c))).join('')}</div>`, t, t === a ? [{ ...a, rot: (a.rot + 90) % 360 }, { ...a, flip: true }, { ...a, fill: 'white' }, b, { ...a, rot: (a.rot + 180) % 360 }] : [a, { ...b, fill: 'solid' }, { ...b, n: 1 }, { ...b, spot: true }, { ...b, fill: 'grey' }], 'The two figures take turns along every row and every column.');
}), 1.1);
const CODEF = [['shape', ['circle', 'square', 'triangle', 'hexagon', 'pentagon'], 'shape'], ['fill', ['solid', 'white', 'striped', 'grey'], 'shading'], ['n', [1, 2, 3], 'number of dots'], ['bar', ['h', 'v', undefined], 'line through it'], ['s', [1, 0.62], 'size'], ['sq', [true, false], 'small square'], ['spot', [true, false], 'black spot']];
nvr('code', 'Crack the code', L => retry('code', () => {
  if (Math.random() < 0.7) {   // codes from any two (or, at the hard end, three) features
    const k = L === 3 && Math.random() < 0.6 ? 3 : 2, feats = shuffle(CODEF.filter(f => !(f[0] === 'spot' && 0))).slice(0, k);
    if (feats.some(f => f[0] === 'spot') && feats.some(f => f[0] === 'n')) return null;
    const vals = feats.map(f => shuffle(f[1]).slice(0, Math.min(3, f[1].length))), letters = feats.map((_, i) => shuffle((['ABCDEF', 'QRSTVW', 'JKLMNP'][i]).split('')).slice(0, 3));
    const make = idx => { const g = { shape: 'hexagon', fill: 'white' }; feats.forEach((f, i) => (g[f[0]] = vals[i][idx[i]])); return g; };
    const code = idx => idx.map((v, i) => letters[i][v]).join(''), all = []; const rec = (pre) => { if (pre.length === k) { all.push(pre); return; } for (let v = 0; v < vals[pre.length].length; v++) rec([...pre, v]); }; rec([]);
    const tgt = pick(all), ex = shuffle(all.filter(x => code(x) !== code(tgt))).slice(0, k === 3 ? 5 : 4);
    for (let i = 0; i < k; i++) { if (!ex.some(x => x[i] === tgt[i])) return null; if (new Set(ex.map(x => x[i])).size < vals[i].length) return null; }
    const wrong = shuffle(all.filter(x => code(x) !== code(tgt)).map(code)).slice(0, 4); if (wrong.length < 4) return null;
    return { prompt: `Each figure has a code. Each letter stands for one feature. Which code belongs to the test figure?`, visual: `<div class="nvr-row codes">${ex.map(e => `<figure>${fig(make(e))}<figcaption>${code(e)}</figcaption></figure>`).join('')}<figure class="test">${fig(make(tgt))}<figcaption>Test</figcaption></figure></div>`, kind: 'choice', abc: true, options: shuffle([code(tgt), ...wrong]), answer: code(tgt), explain: `The letters give the ${feats.map(f => f[2]).join(', the ').replace(/, the ([^,]*)$/, ' and the $1')}. Match each one from the examples.` };
  }
  const featA = pick([['shape', SHAPES.filter(x => !['star', 'cross'].includes(x))], ['fill', ['solid', 'white', 'striped', 'grey']]]), featB = pick([['n', [1, 2, 3]], ['bar', ['h', 'v', undefined]], ['rot', [0, 90, 180]]].filter(x => featA[0] !== 'fill' || x[0] !== 'rot'));
  const va = shuffle(featA[1]).slice(0, 3), vb = shuffle(featB[1]).slice(0, 3), LA = shuffle('ABCDEFGH'.split('')).slice(0, 3), LB = shuffle('QRSTVWXYZ'.split('')).slice(0, 3);
  const make = (i, j) => { const f = { shape: featA[0] === 'shape' ? va[i] : (featB[0] === 'rot' ? 'arrow' : 'hexagon'), fill: featA[0] === 'fill' ? va[i] : 'white' }; if (featB[0] === 'n') f.n = vb[j]; else if (featB[0] === 'bar') f.bar = vb[j]; else { f.rot = vb[j]; f.shape = featA[0] === 'shape' ? pick(TURNY) : 'arrow'; } return f; };
  if (featB[0] === 'rot' && featA[0] === 'shape') return null;
  const ex = shuffle([[0, 0], [1, 1], [0, 2], [2, 1]]), tgt = [pick([1, 2]), pick([0, 2])];
  if (ex.some(e => e[0] === tgt[0] && e[1] === tgt[1])) return null;
  const code = ([i, j]) => LA[i] + LB[j], ans = code(tgt), wrong = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== tgt[0] || j !== tgt[1]) wrong.push(LA[i] + LB[j]);
  return { prompt: 'Each figure has a code. The first letter stands for one feature and the second letter for another. Which code belongs to the test figure?', visual: `<div class="nvr-row codes">${ex.map(e => `<figure>${fig(make(...e))}<figcaption>${code(e)}</figcaption></figure>`).join('')}<figure class="test">${fig(make(...tgt))}<figcaption>Test</figcaption></figure></div>`, kind: 'choice', abc: true, options: shuffle([ans, ...shuffle(wrong).slice(0, 4)]), answer: ans, explain: `The first letter gives the ${featA[0] === 'shape' ? 'shape' : 'shading'}; the second gives the ${{ n: 'number of dots', bar: 'line through the figure', rot: 'direction' }[featB[0]]}. Match each one from the examples.` };
})(), 1.2);
nvr('reflect', 'Reflections', retry('reflect', () => {
  const F = { shape: pick(CHIRAL), fill: pick(['solid', 'grey', 'striped', 'white']), rot: pick([0, 90, 180, 270]), n: pick([0, 0, 1]) }, across = Math.random() < 0.4;
  const ans = across ? { ...F, flip: !F.flip, rot: (540 - F.rot) % 360 } : { ...F, flip: !F.flip, rot: (360 - F.rot) % 360 };   // mirror line below (flips top to bottom) or beside (left to right)
  return fq('Which figure is the reflection of the first one in the dashed mirror line?', across ? `<div class="nvr-col">${fig(F)}<span class="mirror-h"></span></div>` : `<div class="nvr-row">${fig(F)}<span class="mirror"></span></div>`, ans, [F, { ...F, rot: (F.rot + 180) % 360 }, { ...F, rot: (F.rot + 90) % 360 }, { ...ans, fill: ans.fill === 'solid' ? 'white' : 'solid' }, { ...ans, rot: (ans.rot + 180) % 360 }, across ? { ...F, flip: !F.flip, rot: (360 - F.rot) % 360 } : { ...F, flip: !F.flip, rot: (540 - F.rot) % 360 }], across ? 'A mirror line underneath flips the figure top to bottom.' : 'A mirror line at the side flips the figure left to right.');
}), 0.5);
nvr('rotate', 'Rotations', retry('rotate', () => {
  const F = { shape: pick(CHIRAL), fill: pick(['solid', 'grey', 'striped']), rot: 0, sq: Math.random() < 0.4 }, r = pick([90, 180, 270]);
  return fq('Which figure is the first one turned round, not flipped?', `<div class="nvr-row">${fig(F)}</div>`, { ...F, rot: r }, [0, 90, 180, 270].map(x => ({ ...F, rot: x, flip: true })).concat([{ ...F, fill: F.fill === 'solid' ? 'white' : 'solid', rot: r }]), `It is the same figure turned ${r === 180 ? 'half a turn' : `${r}° clockwise`}; the others are mirror images or shaded differently.`);
}), 0.5);

/* ================= 11+ MATHS AND ENGLISH ================= */
// 11+ maths now lives in eleven_maths.js, in GL's format.
// 11+ English now lives in eleven_english.js, in GL's formats.
/* ---------- verbal: complete the third pair (GL type) ---------- */
const TP = [['drop the first letter', w => w.slice(1)], ['drop the last letter', w => w.slice(0, -1)], ['drop the second letter', w => w[0] + w.slice(2)], ['write it backwards', w => [...w].reverse().join('')], ['swap the first two letters', w => w[1] + w[0] + w.slice(2)]];
const VRSET3 = new Set(VRWORDS.map(w => w.toLowerCase()));
vr('thirdPair', 'Complete the third pair', retry('thirdPair', () => {
  const [rule, f] = pick(TP), pool = shuffle(VRWORDS.map(w => w.toLowerCase()).filter(w => w.length >= 4 && w.length <= 7)), hits = [];
  for (const w of pool) { const t = f(w); if (t !== w && t.length >= 3 && VRSET3.has(t)) hits.push([w, t]); if (hits.length === 3) break; }
  if (hits.length < 3) return null;
  const [[a1, b1], [a2, b2], [w3, ans]] = hits;
  // the first two pairs must not also fit another rule
  if (TP.some(([r2, g]) => r2 !== rule && g(a1) === b1 && g(a2) === b2)) return null;
  const wrong = [...new Set(TP.filter(([r2]) => r2 !== rule).map(([, g]) => g(w3)).filter(x => x !== ans && x.length >= 2).concat(shuffle(VRWORDS.map(w => w.toLowerCase()).filter(x => x.length === ans.length && x !== ans)).slice(0, 4)))];
  return mc('Find the word that completes the third pair in the same way as the first two.', line(`(${a1.toUpperCase()} → ${b1.toUpperCase()}) &nbsp; (${a2.toUpperCase()} → ${b2.toUpperCase()}) &nbsp; (${w3.toUpperCase()} → ?)`), ans.toUpperCase(), wrong.map(x => x.toUpperCase()), `In each pair you ${rule}: ${w3.toUpperCase()} → ${ans.toUpperCase()}.`);
}), 1);
/* ---------- non-verbal: nets of cubes (decided by rolling a cube across the shape) ---------- */
const ROLL = { E: s => ({ B: s.E, E: s.T, T: s.W, W: s.B, N: s.N, S: s.S }), W: s => ({ B: s.W, W: s.T, T: s.E, E: s.B, N: s.N, S: s.S }), N: s => ({ B: s.N, N: s.T, T: s.S, S: s.B, E: s.E, W: s.W }), S: s => ({ B: s.S, S: s.T, T: s.N, N: s.B, E: s.E, W: s.W }) };
function isCubeNet(cells) {
  const key = (x, y) => x + ',' + y, has = new Set(cells.map(([x, y]) => key(x, y))), state = new Map(), start = cells[0];
  state.set(key(...start), { B: 'B', T: 'T', N: 'N', S: 'S', E: 'E', W: 'W' }); const q = [start];
  while (q.length) { const [x, y] = q.shift(), s = state.get(key(x, y)); for (const [d, dx, dy] of [['E', 1, 0], ['W', -1, 0], ['N', 0, -1], ['S', 0, 1]]) { const k = key(x + dx, y + dy); if (!has.has(k)) continue; const ns = ROLL[d](s); if (state.has(k)) { if (state.get(k).B !== ns.B) return false; continue; } state.set(k, ns); q.push([x + dx, y + dy]); } }
  return new Set([...state.values()].map(s => s.B)).size === 6 && state.size === 6;
}
const norm = cells => { const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1])); return cells.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const canon = cells => { const forms = []; let c = cells; for (let r = 0; r < 4; r++) { c = c.map(([x, y]) => [y, -x]); forms.push(JSON.stringify(norm(c)), JSON.stringify(norm(c.map(([x, y]) => [-x, y])))); } return forms.sort()[0]; };
function randHexomino() { const cells = [[0, 0]], has = new Set(['0,0']); while (cells.length < 6) { const [x, y] = pick(cells), [dx, dy] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), k = (x + dx) + ',' + (y + dy); if (!has.has(k)) { has.add(k); cells.push([x + dx, y + dy]); } } return norm(cells); }
const orient = cells => { let c = cells; for (let r = ri(0, 3); r > 0; r--) c = c.map(([x, y]) => [y, -x]); if (Math.random() < 0.5) c = c.map(([x, y]) => [-x, y]); return norm(c); };
const netSvg = cells => { const z = 16, W = Math.max(...cells.map(c => c[0])) + 1, H = Math.max(...cells.map(c => c[1])) + 1, S = Math.max(W, H, 4); return `<svg class="nvf" viewBox="-2 -2 ${S * z + 4} ${S * z + 4}" data-k="${cells.map(c => c.join('.')).join('_')}">${cells.map(([x, y]) => `<rect x="${x * z + ((S - W) * z) / 2}" y="${y * z + ((S - H) * z) / 2}" width="${z}" height="${z}" fill="#fff" stroke="#1D2B4F" stroke-width="2"/>`).join('')}</svg>`; };
nvr('nets', 'Nets of cubes', retry('nets', () => {
  const which = Math.random() < 0.65 ? 'is' : 'isNot', seen = new Set(), goods = [], bads = [];
  for (let t = 0; t < 400 && (goods.length < 4 || bads.length < 4); t++) { const h = randHexomino(), cf = canon(h); if (seen.has(cf)) continue; seen.add(cf); (isCubeNet(h) ? goods : bads).push(h); }
  if (goods.length < (which === 'is' ? 1 : 4) || bads.length < (which === 'is' ? 4 : 1)) return null;
  const right = orient(which === 'is' ? goods[0] : bads[0]), wrongs = (which === 'is' ? bads : goods).slice(0, 4).map(orient), r = netSvg(right);
  return { prompt: which === 'is' ? 'Which of these shapes can be folded to make a cube?' : 'Which of these shapes can NOT be folded to make a cube?', kind: 'choice', html: true, abc: true, options: shuffle([r, ...wrongs.map(netSvg)]), answer: r, explain: which === 'is' ? 'Only this one folds so that each of the six squares becomes a different face; in the others, two squares land on the same face.' : 'In this one, two squares would land on the same face when folded, so it cannot make a cube; the other four can.' };
}), 1);

/* ---------- spatial: fold and punch (GL, CEM and ISEB spatial sections) ---------- */
const fpSvg = (holes, fold) => { const z = 18, pad = 4, size = 4 * z + 2 * pad; let line = ''; if (fold === 'v') line = `<line x1="${pad + 2 * z}" y1="${pad}" x2="${pad + 2 * z}" y2="${pad + 4 * z}" stroke="#1D2B4F" stroke-dasharray="4 3" stroke-width="2"/>`; if (fold === 'h') line = `<line x1="${pad}" y1="${pad + 2 * z}" x2="${pad + 4 * z}" y2="${pad + 2 * z}" stroke="#1D2B4F" stroke-dasharray="4 3" stroke-width="2"/>`; return `<svg class="nvf" viewBox="0 0 ${size} ${size}" data-k="${fold || ''}_${holes.map(h => h.join('.')).sort().join('_')}"><rect x="${pad}" y="${pad}" width="${4 * z}" height="${4 * z}" fill="#fff" stroke="#1D2B4F" stroke-width="2"/>${line}${holes.map(([x, y]) => `<circle cx="${pad + x * z + z / 2}" cy="${pad + y * z + z / 2}" r="${z / 3.2}" fill="#1D2B4F"/>`).join('')}</svg>`; };
const fpFolded = (holes, how) => { const z = 18, pad = 4, size = 4 * z + 2 * pad, w = how === 'h' ? 4 : 2, h = how === 'v' ? 4 : 2; return `<svg class="nvf" viewBox="0 0 ${size} ${size}"><rect x="${pad}" y="${pad}" width="${4 * z}" height="${4 * z}" fill="none" stroke="#9AA3B5" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="${pad}" y="${pad}" width="${w * z}" height="${h * z}" fill="#E9EEF8" stroke="#1D2B4F" stroke-width="2.5"/>${holes.map(([x, y]) => `<circle cx="${pad + x * z + z / 2}" cy="${pad + y * z + z / 2}" r="${z / 3.2}" fill="#1D2B4F"/>`).join('')}</svg>`; };
nvr('foldPunch', 'Fold and punch', L => retry('foldPunch', () => {
  const two = L === 3 && Math.random() < 0.6, fold = pick(['v', 'h']), k = ri(1, two ? 1 : 2), holes = [], key = h => h.join('.');
  // holes are punched in the folded-over quarter or half that stays on top (left half for v, top half for h; top-left quarter for two folds)
  while (holes.length < k) { const h = two ? [ri(0, 1), ri(0, 1)] : fold === 'v' ? [ri(0, 1), ri(0, 3)] : [ri(0, 3), ri(0, 1)]; if (!holes.some(x => key(x) === key(h))) holes.push(h); }
  const mirV = ([x, y]) => [3 - x, y], mirH = ([x, y]) => [x, 3 - y], uniq = a => { const s = new Map(); a.forEach(h => s.set(key(h), h)); return [...s.values()]; };
  const right = uniq(two ? holes.flatMap(h => [h, mirV(h), mirH(h), mirH(mirV(h))]) : holes.flatMap(h => [h, fold === 'v' ? mirV(h) : mirH(h)]));
  const wrongs = [uniq(holes), uniq(holes.flatMap(h => [h, fold === 'v' ? mirH(h) : mirV(h)])), uniq(holes.flatMap(h => [h, fold === 'v' ? [h[0] + 2, h[1]] : [h[0], h[1] + 2]])), uniq(holes.flatMap(h => [h, mirH(mirV(h))])), uniq(right.map(([x, y]) => [x, (y + 1) % 4])), uniq(holes.flatMap(h => [mirV(h), mirH(h)]))];
  const r = fpSvg(right), ws = []; for (const w of wrongs) { const s = fpSvg(w); if (s !== r && !ws.includes(s)) ws.push(s); if (ws.length === 4) break; } if (ws.length < 4) return null;
  const how = two ? 'folded in half and then in half again, into the shaded quarter' : `folded in half (${fold === 'v' ? 'the right half over onto the left' : 'the bottom half up onto the top'}), leaving the shaded part`;
  return { prompt: `A square of paper is ${how}, and ${k === 1 ? 'a hole is' : k + ' holes are'} punched through all the layers as shown. Which picture shows the paper when it is unfolded?`, visual: `<div class="nvr-row">${fpFolded(holes, two ? 'q' : fold)}</div>`, kind: 'choice', html: true, abc: true, options: shuffle([r, ...ws]), answer: r, explain: two ? 'Each fold doubles the holes: unfolding mirrors them across both fold lines, giving four holes for each punch.' : `Unfolding mirrors every hole across the fold line, so each punch makes two holes, one on each side of the ${fold === 'v' ? 'vertical' : 'horizontal'} fold.` };
})(), 1);
/* ---------- verbal: scrambled words and reshuffled sentences (CEM and other entrance tests) ---------- */
const WCATS = { an: ['animal', 'tiger zebra horse camel rabbit monkey donkey parrot spider beetle salmon turtle badger otter weasel'], fr: ['fruit', 'apple mango lemon grape peach melon cherry banana orange plum lime papaya'], co: ['colour', 'purple orange yellow silver violet maroon indigo scarlet crimson'], cl: ['piece of clothing', 'jacket sweater scarf glove trousers sock blouse jumper bonnet'], in: ['musical instrument', 'piano violin guitar trumpet cello flute drum banjo harp oboe'], sp: ['sport', 'tennis hockey rugby cricket netball rowing boxing archery skiing'] };
vr('scramble', 'Scrambled words', retry('scramble', () => {
  const [cat, list] = pick(Object.values(WCATS)), words = shuffle(list.split(' ')), ans = words[0], sorted = w => [...w].sort().join('');
  let sc = ans; for (let t = 0; t < 20 && (sc === ans); t++) sc = shuffle([...ans]).join('');
  if (sc === ans) return null;
  const others = shuffle([...new Set(Object.values(WCATS).flatMap(([, l]) => l.split(' ')))].filter(w => w !== ans && Math.abs(w.length - ans.length) <= 1 && sorted(w) !== sorted(ans))).slice(0, 4);
  if (others.length < 4) return null;
  return mc(`Unscramble the letters to make a ${cat}. Which word is it?`, line(sc.toUpperCase()), ans.toUpperCase(), others.map(w => w.toUpperCase()), `${sc.toUpperCase()} rearranges to ${ans.toUpperCase()}.`);
}), 0.8);
const RSENTS = ['the dog chased the ball across the garden', 'my sister plays the piano every evening', 'we walked to the beach after lunch', 'the farmer fed the hungry sheep', 'grandma baked a cake for my birthday', 'the children built a snowman in the park', 'a tiny bird sang in the old oak tree', 'the train arrived late at the station', 'we read stories before bedtime', 'the cat slept on the warm windowsill', 'our class visited the science museum', 'the boat sailed slowly into the harbour', 'dad cooked pasta for dinner tonight', 'the rain fell heavily all afternoon', 'she painted a picture of the mountains'];
const ODDW = ['banana', 'purple', 'quickly', 'elephant', 'seven', 'pencil', 'thunder', 'jumped', 'bicycle', 'carrot', 'whisper', 'yellow', 'rocket', 'umbrella', 'kettle'];
vr('reshuffle', 'Reshuffled sentences', retry('reshuffle', () => {
  const s = pick(RSENTS).split(' '), extra = pick(ODDW.filter(w => !s.includes(w))), jumbled = shuffle([...s, extra]);
  const wrong = shuffle([...new Set(s.filter(w => w.length > 2 && w !== 'the'))]).slice(0, 4); if (wrong.length < 4) return null;
  return mc('These words can be rearranged to make a sentence, but one word does not belong. Which word is it?', line(jumbled.join(' ')), extra, wrong, `The sentence is “${s.join(' ')}”, so “${extra}” is the extra word.`);
}), 0.8);

/* ---------- CAT4, ISEB and CEM-style verbal additions ---------- */
const VCATS = { trees: 'oak ash elm birch willow beech maple', fish: 'trout salmon cod haddock plaice mackerel herring', birds: 'robin sparrow wren thrush blackbird starling finch', vegetables: 'carrot parsnip turnip cabbage onion leek potato', metals: 'iron copper silver gold tin zinc nickel', planets: 'Mercury Venus Mars Jupiter Saturn Neptune Uranus', furniture: 'table chair sofa wardrobe bookcase stool desk', weather: 'rain snow hail sleet fog drizzle thunder', tools: 'hammer saw drill spanner chisel screwdriver pliers', shapes: 'square circle triangle hexagon pentagon octagon rectangle' };
vr('vclass', 'Which word belongs with the group?', retry('vclass', () => {
  const cats = Object.keys(VCATS), c = pick(cats), mem = shuffle(VCATS[c].split(' ')), group = mem.slice(0, 3), ans = mem[3], others = shuffle(cats.filter(x => x !== c)).slice(0, 4).map(x => pick(VCATS[x].split(' ')));
  return mc(`Which word goes best with these three: ${group.join(', ')}?`, null, ans, others, `${group.join(', ')} and ${ans} are all ${c}.`);
}), 1);
vr('numAnalogy', 'Number analogies', retry('numAnalogy', () => {
  const rules = [[x => x * x, 'square it'], [x => 2 * x + 1, 'double it and add 1'], [x => 3 * x, 'multiply by 3'], [x => x + 7, 'add 7'], [x => 3 * x - 2, 'multiply by 3 and take away 2'], [x => x * x + 1, 'square it and add 1'], [x => 4 * x, 'multiply by 4'], [x => 10 * x - 1, 'multiply by 10 and take away 1'], [x => (x * (x + 1)) / 2, 'add all the numbers up to it']], [f, why] = pick(rules), xs = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
  const clash = rules.some(([g]) => g !== f && g(xs[0]) === f(xs[0]) && g(xs[1]) === f(xs[1]));
  if (clash) return null;
  const ans = f(xs[2]), wrong = [...new Set([ans + 1, ans - 1, ans + xs[2], ans * 2, ...rules.map(([g]) => g(xs[2]))])].filter(y => y !== ans && y > 0);
  return mc('Find the number that completes the last pair in the same way as the first two.', line(`${xs[0]} → ${f(xs[0])} &nbsp; ${xs[1]} → ${f(xs[1])} &nbsp; ${xs[2]} → ?`), ans, wrong, `The rule is: ${why}. ${xs[2]} → ${ans}.`);
}), 1);
const WDEFS = [['a person who writes books', 'author', ['editor', 'reader', 'printer', 'publisher']], ['a doctor who looks after teeth', 'dentist', ['surgeon', 'chemist', 'optician', 'nurse']], ['a word that means the opposite of another', 'antonym', ['synonym', 'homophone', 'acronym', 'pronoun']], ['a young swan', 'cygnet', ['gosling', 'duckling', 'chick', 'cub']], ['a place where bees are kept', 'apiary', ['aviary', 'aquarium', 'stable', 'kennel']], ['a group of stars that makes a pattern', 'constellation', ['galaxy', 'planet', 'comet', 'satellite']], ['to make something less severe', 'reduce', ['increase', 'repeat', 'remove', 'reveal']], ['a story that teaches a lesson, often with animals', 'fable', ['legend', 'myth', 'novel', 'diary']], ['the person in charge of a ship', 'captain', ['pilot', 'sailor', 'admiral', 'steward']], ['an animal that eats only plants', 'herbivore', ['carnivore', 'omnivore', 'predator', 'scavenger']], ['a period of ten years', 'decade', ['century', 'fortnight', 'millennium', 'season']], ['a person who flies a plane', 'pilot', ['captain', 'driver', 'navigator', 'steward']], ['to look at something very carefully', 'examine', ['ignore', 'glance', 'admire', 'imagine']], ['a building where films are shown', 'cinema', ['theatre', 'museum', 'gallery', 'library']], ['the study of living things', 'biology', ['geology', 'geography', 'chemistry', 'astronomy']], ['a very large group of people', 'crowd', ['team', 'pair', 'family', 'class']], ['an instrument for looking at distant objects', 'telescope', ['microscope', 'periscope', 'stethoscope', 'kaleidoscope']], ['brave in the face of danger', 'courageous', ['cautious', 'nervous', 'generous', 'curious']]];
vr('defs', 'Word definitions', () => { const [d, a, w] = pick(WDEFS); return mc(`Which word means “${d}”?`, null, a, w, `“${a[0].toUpperCase() + a.slice(1)}” means ${d}.`); }, 1);
vr('alphaPos', 'Alphabet positions', retry('alphaPos', () => {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', k = ri(0, 3), near = (idx, ans) => { const out = []; for (const d of [1, -1, 2, -2, 3, -3, 4, 5, -4]) { const L = A[idx + d]; if (L && L !== ans && !out.includes(L)) out.push(L); if (out.length === 4) break; } return out; };
  if (k === 0) { const i = ri(0, 19), d = ri(2, 6), ans = A[i + d]; return mc(`Which letter is ${d} places after ${A[i]} in the alphabet?`, null, ans, near(i + d, ans), `${A[i]} → ${[...Array(d)].map((_, t) => A[i + t + 1]).join(', ')}.`); }
  if (k === 1) { const i = ri(6, 25), d = ri(2, 6), ans = A[i - d]; return mc(`Which letter is ${d} places before ${A[i]} in the alphabet?`, null, ans, near(i - d, ans), `Count back ${d} from ${A[i]}: ${ans}.`); }
  if (k === 2) { const n = ri(1, 26), ans = A[26 - n], w = near(26 - n, ans); if (!w.includes(A[n - 1]) && A[n - 1] !== ans) w[3] = A[n - 1]; return mc(`If the alphabet were written backwards (Z first), which letter would be number ${n}?`, null, ans, w, `Backwards, number ${n} is ${ans} (forwards it would be ${A[n - 1]}).`); }
  const i = ri(0, 21), g = ri(1, 2), ans = A[i + g]; return mc(`Which letter is exactly halfway between ${A[i]} and ${A[i + 2 * g]}?`, null, ans, near(i + g, ans), `${A.slice(i, i + 2 * g + 1).split('').join(', ')}: the middle one is ${ans}.`);
}), 0.8);
/* ---------- spatial: rotating a dot grid, completing a symmetrical pattern ---------- */
const gridSvg = (cells, n, mirror) => { const z = 16, pad = 3, W = n * z + 2 * pad; return `<svg class="nvf" viewBox="0 0 ${W} ${W}" data-k="${n}_${[...cells].sort().join('_')}">${[...Array(n * n)].map((_, i) => `<rect x="${pad + (i % n) * z}" y="${pad + Math.floor(i / n) * z}" width="${z}" height="${z}" fill="${cells.has(i) ? '#1D2B4F' : '#fff'}" stroke="#1D2B4F" stroke-width="1"/>`).join('')}${mirror ? `<line x1="${pad + (n / 2) * z}" y1="0" x2="${pad + (n / 2) * z}" y2="${W}" stroke="#D2691E" stroke-width="2.5" stroke-dasharray="4 3"/>` : ''}</svg>`; };
const tf = (cells, n, f) => new Set([...cells].map(i => { const [r, c] = f(Math.floor(i / n), i % n); return r * n + c; }));
nvr('gridRotate', 'Rotate the grid', retry('gridRotate', () => {
  const n = 3, cells = new Set(shuffle([...Array(9).keys()]).slice(0, ri(3, 4))), cw = (r, c) => [c, n - 1 - r], acw = (r, c) => [n - 1 - c, r], h = (r, c) => [n - 1 - r, n - 1 - c], mv = (r, c) => [r, n - 1 - c], mh = (r, c) => [n - 1 - r, c];
  const right = gridSvg(tf(cells, n, cw), n), cand = [tf(cells, n, acw), tf(cells, n, h), tf(cells, n, mv), tf(cells, n, mh), cells].map(x => gridSvg(x, n)), ws = [...new Set(cand)].filter(x => x !== right);
  if (ws.length < 4) return null;
  return { prompt: 'Which grid shows the first grid turned a quarter turn (90°) clockwise?', visual: `<div class="nvr-row">${gridSvg(cells, n)}</div>`, kind: 'choice', html: true, abc: true, options: shuffle([right, ...ws.slice(0, 4)]), answer: right, explain: 'A quarter turn clockwise moves the top row to the right-hand column, the right-hand column to the bottom row, and so on.' };
}), 0.9);
nvr('symComplete', 'Complete the symmetrical pattern', retry('symComplete', () => {
  const n = 4, left = new Set(shuffle([0, 1, 4, 5, 8, 9, 12, 13]).slice(0, ri(2, 4))), mirror = c => tf(c, n, (r, k) => [r, n - 1 - k]), full = new Set([...left, ...mirror(left)]);
  const shiftR = new Set([...left].map(i => i + 2)), right = gridSvg(full, n, true), cand = [new Set([...left, ...shiftR]), new Set([...left, ...tf(left, n, (r, k) => [n - 1 - r, n - 1 - k])]), new Set([...left, ...tf(mirror(left), n, (r, k) => [(r + 1) % n, k])]), new Set([...left]), new Set([...left, ...tf(left, n, (r, k) => [n - 1 - r, k + 2 < n ? k + 2 : k])])].map(x => gridSvg(x, n, true)), ws = [...new Set(cand)].filter(x => x !== right);
  if (ws.length < 4) return null;
  return { prompt: 'The orange dashed line is a mirror line. Which grid shows the left half reflected to complete the pattern?', visual: `<div class="nvr-row">${gridSvg(left, n, true)}</div>`, kind: 'choice', html: true, abc: true, options: shuffle([right, ...ws.slice(0, 4)]), answer: right, explain: 'Each shaded square on the left appears the same distance from the mirror on the right.' };
}), 0.9);

})();
