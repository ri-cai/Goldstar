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

/* ================= VERBAL REASONING ================= */
vr('missing', 'Missing letter', () => {
  const [a, l, b] = pick(VR_MISSING), wrong = shuffle(AB.split('').filter(x => x !== up(l))).slice(0, 4);
  return Q('Which letter ends the first word and starts the second word?', up(l), wrong, `${up(a + l)} and ${up(l + b)}.`, { visual: line(`${up(a)} <b class="gap">( ? )</b> ${up(b)}`) });
}, 1.2);
vr('move', 'Move a letter', () => {
  const [w1, w2, c, r, t] = pick(VR_MOVE), wrong = [...new Set(w1.split(''))].filter(x => x !== c).map(up);
  while (wrong.length < 3) { const x = pick(AB.split('')); if (x !== up(c) && !wrong.includes(x)) wrong.push(x); }
  return Q('Move one letter from the first word into the second word to make two new words. Which letter moves?', up(c), wrong, `Moving ${up(c)}: ${up(w1)} becomes ${up(r)} and ${up(w2)} becomes ${up(t)}.`, { visual: line(`${up(w1)} &nbsp;&nbsp; ${up(w2)}`) });
}, 1.2);
vr('hidden', 'Hidden word', () => {
  const [s, h, fakes] = pick(VR_HIDDEN);
  return Q('A four-letter word is hidden across the end of one word and the start of the next. Which is it?', up(h), shuffle(fakes).slice(0, 3).map(up), `It is hidden in “${s}”: ${up(h)}.`, { visual: line(s), n: 4 });
}, 1.2);
vr('letterSeq', 'Letter sequences', () => {
  const pairs = Math.random() < 0.6, len = 5, a0 = ri(0, 10), da = pick([1, 2, 3, -1]), dd = pick([0, 1]), b0 = ri(0, 20), db = pick([1, 2, 3, 4, -2]);
  const at = i => { const a = (a0 + da * i + (dd ? (i * (i - 1)) / 2 : 0) + 260) % 26, b = (b0 + db * i + 260) % 26; return pairs ? AB[a] + AB[b] : AB[a]; };
  const seq = Array.from({ length: len }, (_, i) => at(i)), ans = at(len);
  const wrong = [...new Set([pairs ? AB[(AB.indexOf(ans[0]) + 1) % 26] + ans[1] : AB[(AB.indexOf(ans) + 1) % 26], pairs ? ans[0] + AB[(AB.indexOf(ans[1]) + 25) % 26] : AB[(AB.indexOf(ans) + 25) % 26], pairs ? ans[1] + ans[0] : AB[(AB.indexOf(ans) + 2) % 26], pairs ? AB[(AB.indexOf(ans[0]) + 25) % 26] + AB[(AB.indexOf(ans[1]) + 1) % 26] : AB[(AB.indexOf(ans) + 24) % 26]])].filter(x => x !== ans);
  return Q('What comes next in the sequence?', ans, wrong, pairs ? `The first letters move ${dd ? 'by growing steps' : `${da > 0 ? '+' : ''}${da}`} each time and the second letters move ${db > 0 ? '+' : ''}${db} (going round from Z to A).` : `Each letter moves ${dd ? 'by a step that grows by one each time' : `${da > 0 ? '+' : ''}${da}`} through the alphabet.`, { visual: line(seq.join(', ') + ', ?') });
}, 1);
vr('numSeq', 'Number sequences', () => {
  const k = ri(0, 5); let s, why;
  if (k === 0) { const a = ri(2, 30), d = ri(3, 14); s = Array.from({ length: 6 }, (_, i) => a + d * i); why = `add ${d} each time`; }
  else if (k === 1) { const a = ri(1, 9), d0 = ri(1, 5), dd = ri(1, 3); s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] + d0 + dd * (i - 1)); why = `the gap grows by ${dd} each time`; }
  else if (k === 2) { const a = ri(1, 5), m = pick([2, 3]); s = Array.from({ length: 6 }, (_, i) => a * m ** i); why = `multiply by ${m} each time`; }
  else if (k === 3) { const o = ri(0, 3); s = Array.from({ length: 6 }, (_, i) => (i + 1 + o) ** 2); why = 'square numbers'; }
  else if (k === 4) { const a = ri(1, 6), b = ri(1, 9); s = [a, b]; for (let i = 2; i < 6; i++) s.push(s[i - 1] + s[i - 2]); why = 'each number is the sum of the two before'; }
  else { const a = ri(20, 60), b = ri(1, 9), d1 = ri(2, 6), d2 = ri(2, 6); s = []; for (let i = 0; i < 6; i++) s.push(i % 2 ? b + d2 * ((i - 1) / 2) : a - d1 * (i / 2)); why = 'two sequences take turns: one goes down, the other up'; }
  const ans = s.pop();
  return { prompt: 'What number comes next?', visual: line(s.join(', ') + ', ?'), kind: 'number', answer: ans, explain: `The rule: ${why}. So the next number is ${ans}.` };
}, 1);
const shiftWord = (w, k) => w.split('').map(c => AB[(AB.indexOf(c) + k + 26) % 26]).join('');
vr('shiftCode', 'Letter codes', () => {
  const pool = VRWORDS.filter(w => w.length >= 4 && w.length <= 6), [a, b] = [pick(pool), pick(pool)], k = pick([1, 2, 3, -1, -2, 25 - 24 + 1]), mirror = Math.random() < 0.2;
  const enc = w => (mirror ? up(w).split('').map(c => AB[25 - AB.indexOf(c)]).join('') : shiftWord(up(w), k)), decode = Math.random() < 0.4;
  if (decode) { const wrong = [shiftWord(up(b), mirror ? 1 : -k), shiftWord(up(b), mirror ? -1 : k + 1), up(b).split('').reverse().join('')].filter(x => x !== up(b)); return Q(`If ${up(a)} is written in code as ${enc(a)}, what does ${enc(b)} stand for?`, up(b), wrong, mirror ? 'Each letter swaps with its mirror in the alphabet (A↔Z, B↔Y, …).' : `Each letter moves ${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} ${k > 0 ? 'forward' : 'back'} to make the code, so move ${k > 0 ? 'back' : 'forward'} to decode.`, { n: 4 }); }
  const ans = enc(b), wrong = [shiftWord(up(b), mirror ? 1 : k + 1), shiftWord(up(b), mirror ? -1 : k - 1 || 2), mirror ? shiftWord(up(b), 1) : shiftWord(up(b), -k), ans.split('').reverse().join('')].filter(x => x !== ans);
  return Q(`If ${up(a)} is written in code as ${enc(a)}, how is ${up(b)} written?`, ans, wrong, mirror ? 'Each letter swaps with its mirror in the alphabet (A↔Z, B↔Y, …).' : `Each letter moves ${Math.abs(k)} place${Math.abs(k) > 1 ? 's' : ''} ${k > 0 ? 'forward' : 'back'}: ${up(b)} → ${ans}.`, { n: 4 });
}, 1.2);
vr('numberCode', 'Number codes for words', () => {
  for (let t = 0; t < 200; t++) {
    const base = pick(VRWORDS.filter(w => w.length >= 4 && w.length <= 5 && new Set(w).size === w.length)), letters = base.split('');
    const others = VRWORDS.filter(w => w !== base && w.length >= 3 && new Set(w).size === w.length && w.split('').every(c => letters.includes(c)));
    if (!others.length) continue;
    const digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, letters.length), code = {}; letters.forEach((c, i) => (code[c] = digits[i]));
    const enc = w => w.split('').map(c => code[c]).join(''), w2 = pick(others), dec = Math.random() < 0.4;
    if (dec) { const wrong = others.filter(o => o !== w2 && o.length === w2.length).slice(0, 2).map(up); while (wrong.length < 3) { const x = up(shuffle(w2.split('')).join('')); if (x !== up(w2) && !wrong.includes(x)) wrong.push(x); } return Q(`If the code for ${up(base)} is ${enc(base)}, what does ${enc(w2)} stand for?`, up(w2), wrong.slice(0, 3), `Each letter has its own number: ${letters.map(c => `${up(c)} = ${code[c]}`).join(', ')}.`, { n: 4 }); }
    const ans = enc(w2), wrong = [...new Set([ans.split('').reverse().join(''), enc(w2).replace(/^(\d)(\d)/, '$2$1'), shuffle(ans.split('')).join('')])].filter(x => x !== ans);
    if (wrong.length < 2) continue;
    return Q(`If the code for ${up(base)} is ${enc(base)}, what is the code for ${up(w2)}?`, ans, wrong, `Each letter has its own number: ${letters.map(c => `${up(c)} = ${code[c]}`).join(', ')}. So ${up(w2)} = ${ans}.`, { n: 4 });
  }
  return CURRICULUM.vr[0].find(s => s.id.endsWith('shiftCode')).gen();
}, 1.2);
/* word banks */
const SYN = 'big:large small:tiny happy:glad sad:unhappy fast:quick angry:cross begin:start end:finish shut:close hard:difficult easy:simple rich:wealthy brave:bold calm:peaceful cold:chilly hot:boiling smart:clever silly:foolish shout:yell look:glance quiet:silent wet:damp old:ancient pretty:lovely strange:odd tired:weary scared:afraid wide:broad shy:timid glad:pleased rude:impolite tidy:neat huge:enormous jump:leap rip:tear shine:gleam grab:snatch hide:conceal fix:mend error:mistake gift:present friend:pal fierce:wild loyal:faithful noisy:loud gentle:mild cheap:inexpensive rapid:swift brief:short enjoy:like weep:cry chat:talk fetch:bring answer:reply choose:pick'.split(' ').map(x => x.split(':'));
const ANT = 'hot:cold big:small fast:slow happy:sad early:late full:empty open:closed light:dark wet:dry loud:quiet rough:smooth hard:soft heavy:light young:old rich:poor sharp:blunt brave:cowardly tall:short wide:narrow arrive:leave win:lose push:pull top:bottom inside:outside above:below friend:enemy kind:cruel clean:dirty strong:weak awake:asleep true:false shallow:deep buy:sell lend:borrow give:take always:never noisy:silent polite:rude generous:mean ancient:modern accept:refuse simple:complex expand:shrink rare:common tame:wild sweet:sour'.split(' ').map(x => x.split(':'));
vr('synonym', 'Words with the same meaning', () => {
  const [a, b] = pick(SYN), wrong = shuffle(SYN.filter(x => x[0] !== a && x[1] !== b && x[0] !== b).map(x => x[1])).slice(0, 4);
  if (Math.random() < 0.5) return Q(`Which word means the same, or nearly the same, as ${up(a)}?`, up(b), wrong.map(up), `${up(a)} and ${up(b)} have nearly the same meaning.`);
  const grp1 = shuffle([a, ...shuffle(SYN.filter(x => x[0] !== a)).slice(0, 2).map(x => x[0])]), grp2 = shuffle([b, ...shuffle(ANT.filter(x => x[0] !== a && x[1] !== b)).slice(0, 2).map(x => x[1])]);
  const ans = `${up(a)} and ${up(b)}`, wrongPairs = [];
  for (const x of grp1) for (const y of grp2) if (!(x === a && y === b)) wrongPairs.push(`${up(x)} and ${up(y)}`);
  return Q('Find one word from each group that are closest in meaning.', ans, shuffle(wrongPairs).slice(0, 3), `${up(a)} and ${up(b)} mean nearly the same.`, { visual: line(`(${grp1.map(up).join(', ')}) &nbsp; (${grp2.map(up).join(', ')})`), n: 4 });
}, 1.1);
vr('antonym', 'Opposites', () => {
  const [a, b] = pick(ANT), flip = Math.random() < 0.5, [x, y] = flip ? [b, a] : [a, b], wrong = shuffle(ANT.filter(p => !p.includes(a) && !p.includes(b)).map(p => p[Math.random() < 0.5 ? 0 : 1])).slice(0, 4);
  return Q(`Which word is most nearly the opposite of ${up(x)}?`, up(y), wrong.map(up), `${up(x)} and ${up(y)} are opposites.`);
}, 1.1);
const REL = [
  ['young', 'is the young of a', [['calf', 'cow'], ['puppy', 'dog'], ['kitten', 'cat'], ['lamb', 'sheep'], ['foal', 'horse'], ['cub', 'bear'], ['chick', 'hen'], ['tadpole', 'frog'], ['kid', 'goat'], ['duckling', 'duck'], ['piglet', 'pig'], ['cygnet', 'swan']]],
  ['home', 'lives in a', [['bee', 'hive'], ['bird', 'nest'], ['horse', 'stable'], ['pig', 'sty'], ['rabbit', 'burrow'], ['dog', 'kennel'], ['spider', 'web'], ['fox', 'den'], ['cow', 'byre'], ['eagle', 'eyrie']]],
  ['sound', 'makes the sound', [['dog', 'bark'], ['cat', 'purr'], ['lion', 'roar'], ['duck', 'quack'], ['owl', 'hoot'], ['horse', 'neigh'], ['snake', 'hiss'], ['bee', 'buzz'], ['cow', 'moo'], ['sheep', 'bleat']]],
  ['worker', 'uses a', [['painter', 'brush'], ['writer', 'pen'], ['chef', 'knife'], ['gardener', 'spade'], ['doctor', 'stethoscope'], ['carpenter', 'saw'], ['farmer', 'tractor'], ['plumber', 'wrench'], ['artist', 'easel'], ['fisherman', 'net']]],
  ['part', 'is part of a', [['wheel', 'car'], ['page', 'book'], ['petal', 'flower'], ['key', 'keyboard'], ['wing', 'bird'], ['leaf', 'tree'], ['string', 'guitar'], ['finger', 'hand'], ['room', 'house'], ['sail', 'boat']]],
  ['group', 'go around in a', [['sheep', 'flock'], ['wolf', 'pack'], ['fish', 'shoal'], ['bee', 'swarm'], ['cow', 'herd'], ['lion', 'pride'], ['bird', 'flock'], ['ship', 'fleet']]],
  ['opposite', 'is the opposite of', ANT.map(([a, b]) => [a, b])],
];
vr('analogy', 'Word analogies', () => {
  const [, how, list] = pick(REL), [p, q2] = shuffle(list).slice(0, 2), wrong = shuffle(list.filter(x => x !== p && x !== q2).map(x => x[1]).filter(x => x !== q2[1])).slice(0, 3);
  while (wrong.length < 3) { const x = pick(VRWORDS); if (x !== q2[1] && !wrong.includes(x)) wrong.push(x); }
  return Q(`${up(p[0])} is to ${up(p[1])} as ${up(q2[0])} is to …`, up(q2[1]), [...new Set(wrong)].map(up), `A ${p[0]} ${how} ${p[1]}; a ${q2[0]} ${how} ${q2[1]}.`.replace('A opposite', 'The opposite').replace(/^A (\w+) is the opposite of (\w+); a (\w+) is the opposite of (\w+)\.$/, '$1 is the opposite of $2, and $3 is the opposite of $4.'), { n: 4 });
}, 1.2);
const COMP = 'sun:flower sun:shine rain:bow rain:coat foot:ball foot:print tooth:brush tooth:paste bed:room bath:room class:room cup:board key:board snow:man snow:ball butter:fly book:case book:shelf head:band hand:bag pan:cake sea:side sea:shell sand:castle star:fish jelly:fish fire:work fire:place play:ground play:time air:port pass:port card:board black:bird blue:bell gold:fish post:man door:bell lady:bird hair:brush tea:pot water:fall arm:chair rose:bud egg:cup moon:light day:time night:fall cow:boy pea:nut sun:set horse:shoe life:boat note:book home:work bed:time week:end ear:ring rain:drop'.split(' ').map(x => x.split(':'));
vr('compound', 'Compound words', () => {
  const [a, b] = pick(COMP), firsts = shuffle([...new Set(COMP.map(x => x[0]).filter(x => x !== a && !COMP.some(c => c[0] === x && c[1] === b)))]).slice(0, 2), seconds = shuffle([...new Set(COMP.map(x => x[1]).filter(x => x !== b && !COMP.some(c => c[1] === x && (c[0] === a || firsts.includes(c[0])))))]).slice(0, 2);
  if (firsts.some(f => COMP.some(c => c[0] === f && (c[1] === b || seconds.includes(c[1]))))) return CURRICULUM.vr[0].find(s => s.id.endsWith('compound')).gen();
  const g1 = shuffle([a, ...firsts]), g2 = shuffle([b, ...seconds]), ans = up(a + b), wrong = []; for (const x of g1) for (const y of g2) if (x + y !== a + b) wrong.push(up(x + y));
  return Q('Join one word from the first group to one from the second to make a new word. Which word do you make?', ans, shuffle(wrong).slice(0, 3), `${up(a)} + ${up(b)} = ${ans}.`, { visual: line(`(${g1.map(up).join(', ')}) &nbsp; (${g2.map(up).join(', ')})`), n: 4 });
}, 1.1);
const CATS = { fruit: 'apple pear plum peach grape lemon mango cherry melon kiwi', animals: 'tiger zebra horse rabbit otter badger camel panda goat moose', colours: 'red blue green yellow purple orange pink brown', furniture: 'chair table sofa desk stool bench shelf wardrobe', weather: 'rain snow hail fog wind storm frost sleet', body: 'elbow knee ankle wrist shoulder chin thumb neck', instruments: 'drum flute guitar violin piano trumpet harp cello', clothes: 'coat scarf jumper skirt shirt sock glove hat', vehicles: 'car bus train van tractor lorry tram bike', birds: 'robin eagle swan owl crow parrot wren hawk' };
vr('oddTwo', 'Odd ones out', () => {
  const [c1, c2] = shuffle(Object.keys(CATS)).slice(0, 2), three = shuffle(CATS[c1].split(' ')).slice(0, 3), two = shuffle(CATS[c2].split(' ')).slice(0, 2), all = shuffle([...three, ...two]);
  const ans = two.map(up).sort().join(' and '), wrong = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { const p = [all[i], all[j]].map(up).sort().join(' and '); if (p !== ans) wrong.push(p); }
  return Q('Which two words are different from the other three?', ans, shuffle(wrong).slice(0, 3), `${three.map(up).join(', ')} are all ${c1}; ${ans} are ${c2}.`, { visual: line(all.map(up).join(' &nbsp; ')), n: 4 });
}, 1.1);
vr('letterSum', 'Letters for numbers', () => {
  const vals = shuffle([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24]).slice(0, 5).sort((a, b) => a - b), L = 'ABCDE', v = {}; L.split('').forEach((c, i) => (v[c] = vals[i]));
  for (let t = 0; t < 200; t++) {
    const [x, y, z] = shuffle(L.split('')).slice(0, 3), op = pick(['x+y-z', 'x*y-z', 'x*y/z', '(x+y)/z', 'x+y+z']), r = { 'x+y-z': v[x] + v[y] - v[z], 'x*y-z': v[x] * v[y] - v[z], 'x*y/z': (v[x] * v[y]) / v[z], '(x+y)/z': (v[x] + v[y]) / v[z], 'x+y+z': v[x] + v[y] + v[z] }[op];
    const hit = L.split('').find(c => v[c] === r); if (!hit) continue;
    const show = { 'x+y-z': `${x} + ${y} − ${z}`, 'x*y-z': `${x} × ${y} − ${z}`, 'x*y/z': `${x} × ${y} ÷ ${z}`, '(x+y)/z': `(${x} + ${y}) ÷ ${z}`, 'x+y+z': `${x} + ${y} + ${z}` }[op];
    return Q(`If ${L.split('').map(c => `${c} = ${v[c]}`).join(', ')}, what is ${show}? Give your answer as a letter.`, hit, L.split('').filter(c => c !== hit), `${show.replace(/[A-E]/g, c => v[c])} = ${r}, and ${r} is ${hit}.`);
  }
  return CURRICULUM.vr[0].find(s => s.id.endsWith('numSeq')).gen();
}, 1);
vr('brackets', 'Number relationships', () => {
  const rules = [[(a, b) => a * b, 'multiply the outside numbers'], [(a, b) => a + b + 1, 'add the outside numbers, then add 1'], [(a, b) => 2 * (a + b), 'add the outside numbers, then double'], [(a, b) => a * b - a, 'multiply them, then take away the first'], [(a, b) => a * a + b, 'square the first, then add the second'], [(a, b) => (a + b) * 3, 'add them, then multiply by 3'], [(a, b) => a * b + b, 'multiply them, then add the second']];
  const [f, why] = pick(rules), rows = Array.from({ length: 3 }, () => [ri(2, 9), ri(2, 9)]), ans = f(...rows[2]);
  return { prompt: 'Find the missing number. The middle number is made from the outside numbers in the same way each time.', visual: line(rows.map((r, i) => `${r[0]} <b>(${i < 2 ? f(...r) : '?'})</b> ${r[1]}`).join(' &nbsp;&nbsp; ')), kind: 'number', answer: ans, explain: `The rule: ${why}. ${rows[2][0]} and ${rows[2][1]} give ${ans}.` };
}, 1.1);
vr('logic', 'Logic puzzles', () => {
  const people = shuffle(NAMES).slice(0, ri(4, 5)), [more, less, adj] = pick([['taller', 'shorter', 'tallest'], ['older', 'younger', 'oldest'], ['faster', 'slower', 'fastest'], ['heavier', 'lighter', 'heaviest']]);
  const order = shuffle(people), facts = []; for (let i = 0; i < order.length - 1; i++) facts.push(Math.random() < 0.5 ? `${order[i]} is ${more} than ${order[i + 1]}.` : `${order[i + 1]} is ${less} than ${order[i]}.`);
  const askTop = Math.random() < 0.5, k = ri(1, order.length - 2), mid = Math.random() < 0.4, ans = mid ? order[k] : askTop ? order[0] : order[order.length - 1];
  const q = mid ? `Who is ${ord(k + 1)} ${adj}?` : askTop ? `Who is the ${adj}?` : `Who is the ${{ tallest: 'shortest', oldest: 'youngest', fastest: 'slowest', heaviest: 'lightest' }[adj]}?`;
  return Q(q, ans, order.filter(x => x !== ans), `In order: ${order.join(', ')}.`, { visual: `<div class="vr-facts">${shuffle(facts).map(f => `<p>${f}</p>`).join('')}</div>` });
}, 1.1);
const ord = n => n + (['th', 'st', 'nd', 'rd'][n % 10] && (n < 11 || n > 13) ? ['th', 'st', 'nd', 'rd'][n % 10] || 'th' : 'th');
vr('alphabet', 'Alphabet positions', () => {
  const k = ri(0, 2);
  if (k === 0) { const s = ri(2, 6), fwd = Math.random() < 0.5, a = fwd ? ri(1, 24 - s) : ri(s + 1, 24), ans = AB[a + (fwd ? s : -s)]; return Q(`Which letter is ${s} places ${fwd ? 'after' : 'before'} ${AB[a]} in the alphabet?`, ans, [AB[a + (fwd ? s + 1 : -s - 1)], AB[a + (fwd ? s - 1 : -s + 1)], AB[a + (fwd ? -s : s)]].filter(Boolean), `Count ${s} ${fwd ? 'on' : 'back'} from ${AB[a]}: ${ans}.`, { n: 4 }); }
  if (k === 1) { const n = ri(3, 12), ans = AB[26 - n]; return Q(`If the alphabet were written backwards, which letter would be ${ord(n)}?`, ans, [AB[n - 1], AB[25 - n], AB[27 - n]].filter(Boolean), `Backwards, the ${ord(n)} letter is ${ans}.`, { n: 4 }); }
  const w = up(pick(VRWORDS.filter(x => x.length >= 5))), sorted = w.split('').sort(), pos = ri(1, w.length), ans = sorted[pos - 1];
  return Q(`If the letters of ${w} were put in alphabetical order, which letter would be ${ord(pos)}?`, ans, [...new Set(w.split('').filter(c => c !== ans))].slice(0, 4), `In order: ${sorted.join(' ')}.`);
}, 0.9);
vr('fromLetters', 'Words from letters', () => {
  for (let t = 0; t < 200; t++) {
    const big = pick(VRWORDS.filter(w => w.length >= 6)), have = {}; for (const c of big) have[c] = (have[c] || 0) + 1;
    const fits = w => { const h = { ...have }; for (const c of w) { if (!h[c]) return false; h[c]--; } return true; };
    const good = VRWORDS.filter(w => w.length >= 3 && w !== big && fits(w)), bad = VRWORDS.filter(w => w.length >= 3 && !fits(w) && w.split('').filter(c => have[c]).length >= w.length - 1);
    if (!good.length || bad.length < 3) continue;
    const ans = pick(good);
    return Q(`Which word can be made using only the letters of ${up(big)}? (Each letter can be used once.)`, up(ans), shuffle(bad).slice(0, 3).map(up), `${up(ans)} uses only letters from ${up(big)}; each of the others needs a letter that isn't there (or one too many times).`, { n: 4 });
  }
  return CURRICULUM.vr[0].find(s => s.id.endsWith('analogy')).gen();
}, 1);
vr('pattern', 'Complete the pattern', () => {
  const k = ri(0, 2);
  if (k === 0) { const pool = VRWORDS.filter(w => w.length >= 3 && w.length <= 4 && W.has(w.split('').reverse().join('')) && w !== w.split('').reverse().join('')); if (pool.length >= 3) { const [a, b, c] = shuffle(pool).slice(0, 3), rc = c.split('').reverse().join(''); return Q('Complete the third pair in the same way as the first two.', up(rc), [up(c), up(rc.slice(1) + rc[0]), up(shuffle(c.split('')).join(''))].filter(x => x !== up(rc)), 'Each word is written backwards.', { visual: line(`(${up(a)}, ${up(a.split('').reverse().join(''))}) &nbsp; (${up(b)}, ${up(b.split('').reverse().join(''))}) &nbsp; (${up(c)}, ?)`), n: 4 }); } }
  if (k === 1) { const pool = VRWORDS.filter(w => w.length >= 3 && W.has(w + 'e')); if (pool.length >= 3) { const [a, b, c] = shuffle(pool).slice(0, 3); return Q('Complete the third pair in the same way as the first two.', up(c + 'e'), [up(c + 's'), up('e' + c), up(c + 'y')].filter(x => !W.has(x.toLowerCase()) || x === up(c + 'e')).slice(0, 3), 'Add an E to the end of the word.', { visual: line(`(${up(a)}, ${up(a + 'e')}) &nbsp; (${up(b)}, ${up(b + 'e')}) &nbsp; (${up(c)}, ?)`), n: 4 }); } }
  const pool = VRWORDS.filter(w => w.length >= 4 && W.has(w.slice(1))); const [a, b, c] = shuffle(pool).slice(0, 3);
  return Q('Complete the third pair in the same way as the first two.', up(c.slice(1)), [up(c.slice(0, -1)), up(c.slice(2)), up(c[0] + c.slice(2))].filter(x => x !== up(c.slice(1))), 'Take away the first letter.', { visual: line(`(${up(a)}, ${up(a.slice(1))}) &nbsp; (${up(b)}, ${up(b.slice(1))}) &nbsp; (${up(c)}, ?)`), n: 4 });
}, 1);

/* ================= NON-VERBAL REASONING ================= */
const BASE = { circle: '<circle cx="50" cy="50" r="32"/>', square: '<rect x="20" y="20" width="60" height="60"/>', triangle: '<polygon points="50,16 84,80 16,80"/>', pentagon: '<polygon points="50,15 84,40 71,80 29,80 16,40"/>', hexagon: '<polygon points="31,17 69,17 88,50 69,83 31,83 12,50"/>', diamond: '<polygon points="50,12 86,50 50,88 14,50"/>', star: '<polygon points="50,12 59,38 87,38 64,55 73,83 50,66 27,83 36,55 13,38 41,38"/>', lshape: '<polygon points="24,14 46,14 46,62 82,62 82,86 24,86"/>', flag: '<polygon points="28,12 34,12 34,22 80,34 34,50 34,88 28,88"/>', arrow: '<polygon points="50,10 82,44 62,44 62,90 38,90 38,44 18,44"/>', boot: '<polygon points="30,12 52,12 52,58 84,58 84,86 30,86"/>' };
const SIDES = { triangle: 3, square: 4, pentagon: 5, hexagon: 6 };
const FILL = { solid: '#1D2B4F', grey: '#9AA7BD', empty: '#FFFFFF', striped: 'url(#gs-st)', dotted: 'url(#gs-dt)' };
const DEFS = '<defs><pattern id="gs-st" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#fff"/><rect width="3" height="8" fill="#1D2B4F"/></pattern><pattern id="gs-dt" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#fff"/><circle cx="4.5" cy="4.5" r="2" fill="#1D2B4F"/></pattern></defs>';
const fig = f => `<svg class="nvf" viewBox="0 0 100 100" data-k="${f.shape}-${f.fill}-${f.rot || 0}-${f.flip ? 1 : 0}-${f.dot || ''}">${DEFS}<g transform="rotate(${f.rot || 0} 50 50)${f.flip ? ' translate(100 0) scale(-1 1)' : ''}"><g fill="${FILL[f.fill]}" stroke="#1D2B4F" stroke-width="3" stroke-linejoin="round">${BASE[f.shape]}</g>${f.dot ? `<circle cx="${{ tl: 30, tr: 70, bl: 30, br: 70, c: 50 }[f.dot]}" cy="${{ tl: 30, tr: 30, bl: 70, br: 70, c: 50 }[f.dot]}" r="7" fill="${f.fill === 'solid' ? '#fff' : '#1D2B4F'}"/>` : ''}</g></svg>`;
const CHIRAL = ['lshape', 'flag', 'boot'], FILLS = Object.keys(FILL), SHAPES2 = ['circle', 'square', 'triangle', 'pentagon', 'hexagon', 'diamond', 'star'];
const same = (a, b) => fig(a) === fig(b);
const nvrQ = (prompt, right, wrongs, explain, visual) => {
  const r = fig(right), ws = [...new Set(wrongs.map(fig))].filter(x => x !== r).slice(0, 4);
  return { prompt, kind: 'choice', html: true, options: shuffle([r, ...ws]), answer: r, explain, visual };
};
const row = (figs, gap = true) => `<div class="nvr-row">${figs.map(fig).join('')}${gap ? '<span class="nvf q">?</span>' : ''}</div>`;
nvr('next', 'What comes next?', () => {
  const k = ri(0, 3);
  if (k === 0) { const shape = pick(CHIRAL), step = pick([45, 90, -90]), fill = pick(['solid', 'empty', 'grey']), seq = [0, 1, 2, 3].map(i => ({ shape, fill, rot: step * i })), ans = { shape, fill, rot: step * 4 };
    return nvrQ('Which figure comes next?', ans, [{ ...ans, flip: true }, { shape, fill, rot: step * 3 }, { shape, fill, rot: step * 5 }, { ...ans, fill: fill === 'solid' ? 'empty' : 'solid' }], `It turns ${Math.abs(step)}° ${step > 0 ? 'clockwise' : 'anticlockwise'} each time.`, row(seq)); }
  if (k === 1) { const order = ['triangle', 'square', 'pentagon', 'hexagon'], fill = pick(['solid', 'empty', 'striped']), seq = order.slice(0, 3).map(s => ({ shape: s, fill })), ans = { shape: 'hexagon', fill };
    return nvrQ('Which figure comes next?', ans, [{ shape: 'pentagon', fill }, { shape: 'hexagon', fill: fill === 'solid' ? 'empty' : 'solid' }, { shape: 'circle', fill }, { shape: 'star', fill }], 'Each shape has one more side than the last: 3, 4, 5, then 6.', row(seq)); }
  if (k === 2) { const shape = pick(['square', 'circle', 'hexagon']), cyc = shuffle(['solid', 'empty', 'striped']), seq = [0, 1, 2, 3, 4].map(i => ({ shape, fill: cyc[i % 3] })), ans = { shape, fill: cyc[5 % 3] };
    return nvrQ('Which figure comes next?', ans, FILLS.filter(f => f !== ans.fill).map(f => ({ shape, fill: f })), `The shading repeats in a cycle of three: ${cyc.join(', ')}.`, row(seq)); }
  const shape = pick(['square', 'circle']), pos = ['tl', 'tr', 'br', 'bl'], fill = pick(['empty', 'grey']), st = ri(0, 3), seq = [0, 1, 2, 3].map(i => ({ shape, fill, dot: pos[(st + i) % 4] })), ans = { shape, fill, dot: pos[(st + 4) % 4] };
  return nvrQ('Which figure comes next?', ans, pos.filter(p => p !== ans.dot).map(p => ({ shape, fill, dot: p })).concat([{ shape, fill, dot: 'c' }]), 'The dot moves one corner clockwise each time.', row(seq));
}, 1.2);
nvr('odd', 'Odd one out', () => {
  const k = ri(0, 2);
  if (k === 0) { const shape = pick(CHIRAL), fill = pick(['solid', 'empty', 'grey', 'striped']), rots = shuffle([0, 90, 180, 270, 45, 135]).slice(0, 5), odd = { shape, fill, rot: rots[4], flip: true }, rest = rots.slice(0, 4).map(r => ({ shape, fill, rot: r }));
    const ans = fig(odd); return { prompt: 'Which figure is the odd one out?', kind: 'choice', html: true, options: shuffle([ans, ...rest.map(fig)]), answer: ans, explain: 'The others are the same shape turned round; the odd one out is a mirror image, which no amount of turning can make.' }; }
  if (k === 1) { const odd = pick(['triangle', 'pentagon']), evens = shuffle(['square', 'hexagon', 'diamond', 'square', 'hexagon']).slice(0, 4), fill = pick(['solid', 'empty', 'striped', 'dotted']), rest = evens.map((s, i) => ({ shape: s, fill, rot: [0, 15, 30, 45][i] }));
    const ans = fig({ shape: odd, fill }); return { prompt: 'Which figure is the odd one out?', kind: 'choice', html: true, options: shuffle([ans, ...rest.map(fig)]), answer: ans, explain: 'The others all have an even number of sides; the odd one out has an odd number.' }; }
  const shape = pick(['square', 'circle', 'hexagon']), dot = pick(['tl', 'tr', 'bl', 'br']), fills = shuffle(['solid', 'empty', 'grey', 'striped', 'dotted']), rest = fills.slice(0, 4).map(f => ({ shape, fill: f, dot })), odd = { shape, fill: fills[4], dot: pick(['tl', 'tr', 'bl', 'br'].filter(d => d !== dot)) };
  const ans = fig(odd); return { prompt: 'Which figure is the odd one out?', kind: 'choice', html: true, options: shuffle([ans, ...rest.map(fig)]), answer: ans, explain: 'The shading changes, but in all the others the dot is in the same corner.' };
}, 1.2);
const TRANS = [['turn', f => ({ ...f, rot: ((f.rot || 0) + 90) % 360 }), 'turns 90° clockwise'], ['flip', f => ({ ...f, flip: !f.flip }), 'is reflected (flipped left to right)'], ['shade', f => ({ ...f, fill: f.fill === 'solid' ? 'empty' : 'solid' }), 'swaps solid and white shading'], ['dot', f => ({ ...f, dot: f.dot ? undefined : 'c' }), 'gains a dot in the middle'], ['half', f => ({ ...f, rot: ((f.rot || 0) + 180) % 360 }), 'turns half a turn']];
nvr('analogy', 'Shape analogies', () => {
  const [name, T, how] = pick(TRANS), A = { shape: pick(CHIRAL.concat(['arrow'])), fill: pick(['solid', 'empty']), rot: pick([0, 90]) }, C = { shape: pick(CHIRAL.concat(['arrow']).filter(s => s !== A.shape)), fill: pick(['solid', 'empty', 'grey']), rot: pick([0, 90, 180]) };
  const B = T(A), D = T(C), others = TRANS.filter(t => t[0] !== name).map(t => t[1](C));
  if (same(A, B) || same(C, D)) return CURRICULUM.nvr[0].find(s => s.id.endsWith('analogy')).gen();
  return nvrQ('The first pair go together. Which figure goes with the third in the same way?', D, [...others, C], `The first figure ${how} to make the second; do the same to the third.`, `<div class="nvr-row">${fig(A)}<span class="nvr-arrow">→</span>${fig(B)}<span class="nvr-sep"></span>${fig(C)}<span class="nvr-arrow">→</span><span class="nvf q">?</span></div>`);
}, 1.2);
nvr('reflect', 'Reflections', () => {
  const F = { shape: pick(CHIRAL), fill: pick(['solid', 'grey', 'striped', 'empty']), rot: pick([0, 90, 180, 270]), dot: pick([undefined, 'tl', 'br']) }, ans = { ...F, flip: !F.flip, rot: (360 - F.rot) % 360 };
  return nvrQ('Which figure is the reflection of the first in the dashed mirror line?', ans, [F, { ...F, rot: (F.rot + 180) % 360 }, { ...F, rot: (F.rot + 90) % 360 }, { ...ans, fill: ans.fill === 'solid' ? 'empty' : 'solid' }], 'A mirror flips the figure left to right: the side nearest the mirror stays nearest it.', `<div class="nvr-row">${fig(F)}<span class="mirror"></span></div>`);
}, 1.1);
nvr('rotate', 'Rotations', () => {
  const F = { shape: pick(CHIRAL), fill: pick(['solid', 'grey', 'striped']), rot: 0, dot: pick([undefined, 'tl']) }, r = pick([90, 180, 270]), ans = { ...F, rot: r }, wrong = [90, 180, 270, 0].map(x => ({ ...F, rot: x, flip: true }));
  return nvrQ('Which figure is the first one turned round (not flipped)?', ans, wrong, `It is the same figure turned ${r === 180 ? 'half a turn' : `${r}° clockwise`}; the others are mirror images.`, `<div class="nvr-row">${fig(F)}</div>`);
}, 1.1);
nvr('code', 'Shape codes', () => {
  const shapes = shuffle(['circle', 'square', 'triangle', 'hexagon']).slice(0, 3), fills = shuffle(['solid', 'empty', 'striped', 'grey']).slice(0, 3), L1 = shuffle('ABCDEF'.split('')).slice(0, 3), L2 = shuffle('XYZWQR'.split('')).slice(0, 3);
  const code = f => L1[shapes.indexOf(f.shape)] + L2[fills.indexOf(f.fill)], ex = [{ shape: shapes[0], fill: fills[0] }, { shape: shapes[1], fill: fills[1] }, { shape: shapes[2], fill: fills[2] }, { shape: shapes[0], fill: fills[1] }];
  const target = { shape: pick([shapes[1], shapes[2]]), fill: pick([fills[0], fills[2]]) }; if (code(target) === code(ex[1]) || code(target) === code(ex[2])) target.fill = fills[0];
  const ans = code(target), wrong = []; for (const a of L1) for (const b of L2) if (a + b !== ans) wrong.push(a + b);
  return { prompt: 'Each figure has a code. The first letter stands for one feature and the second letter for another. What is the code for the last figure?', visual: `<div class="nvr-row codes">${ex.map(f => `<figure>${fig(f)}<figcaption>${code(f)}</figcaption></figure>`).join('')}<figure>${fig(target)}<figcaption>?</figcaption></figure></div>`, kind: 'choice', options: options(ans, shuffle(wrong)), answer: ans, explain: `The first letter gives the shape (${shapes.map((s, i) => `${L1[i]} = ${s}`).join(', ')}) and the second the shading (${fills.map((f, i) => `${L2[i]} = ${f}`).join(', ')}).` };
}, 1.1);
nvr('matrix', 'Matrices', () => matrixQ(pick([5, 6])), 1);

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
