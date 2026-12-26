// Gold Star: English, Reception to Year 6. Spelling lists are the statutory lists from the National Curriculum
// for England (Crown copyright, Open Government Licence). Stories and passages are written for Gold Star.
const CVC = [['net', '🥅'], ['pan', '🍳'], ['bin', '🗑️'], ['ant', '🐜'], ['nut', '🥜'], ['tap', '🚰'], ['pin', '📌'], ['gem', '💎'], ['tub', '🛁'], ['cab', '🚕'], ['bag', '👜'], ['cap', '🧢'], ['ram', '🐏'], ['cow', '🐮'], ['cat', '🐱'], ['dog', '🐶'], ['pig', '🐷'], ['sun', '☀️'], ['bus', '🚌'], ['hat', '🎩'], ['bed', '🛏️'], ['fox', '🦊'], ['hen', '🐔'], ['box', '📦'], ['bat', '🦇'], ['map', '🗺️'], ['pen', '🖊️'], ['bug', '🐛'], ['egg', '🥚'], ['van', '🚐'], ['web', '🕸️'], ['rat', '🐀'], ['cup', '🍵'], ['leg', '🦵']];
const SPELL = {
  1: 'the a do to today of said says are were was is his has you your they be he me she we no go so by my here there where love come some one once ask friend school put push pull full house our'.split(' '),
  2: 'door floor poor because find kind mind behind child children wild climb most only both old cold gold hold told every everybody even great break steak pretty beautiful after fast last past father class grass pass plant path bath hour move prove improve sure sugar eye could should would who whole any many clothes busy people water again half money parents Christmas'.split(' '),
  3: 'accident actually address answer appear arrive believe bicycle breath breathe build busy business calendar caught centre century certain circle complete consider continue decide describe different difficult disappear early earth eight eighth enough exercise experience experiment extreme famous favourite February forward fruit grammar group guard guide heard heart height history imagine increase important interest island knowledge learn length library material medicine mention minute natural naughty notice occasion often opposite ordinary particular peculiar perhaps popular position possess possession possible potatoes pressure probably promise purpose quarter question recent regular reign remember sentence separate special straight strange strength suppose surprise therefore though although thought through various weight woman women'.split(' '),
  5: 'accommodate accompany according achieve aggressive amateur ancient apparent appreciate attached available average awkward bargain bruise category cemetery committee communicate community competition conscience conscious controversy convenience correspond criticise curiosity definite desperate determined develop dictionary disastrous embarrass environment equipment especially exaggerate excellent existence explanation familiar foreign forty frequently government guarantee harass hindrance identity immediately individual interfere interrupt language leisure lightning marvellous mischievous muscle necessary neighbour nuisance occupy occur opportunity parliament persuade physical prejudice privilege profession programme pronunciation queue recognise recommend relevant restaurant rhyme rhythm sacrifice secretary shoulder signature sincerely soldier stomach sufficient suggest symbol system temperature thorough twelfth variety vegetable vehicle yacht'.split(' '),
};
SPELL[4] = SPELL[3]; SPELL[6] = SPELL[5];
const ALLWORDS = new Set([].concat(...Object.values(SPELL), CVC.map(x => x[0]), 'their they\'re too two wear were where hear here sea see right write know no new knew'.split(' ')));

// Believable wrong spellings, built from the mistakes children really make.
function misspell(w) {
  const rules = [
    x => x.replace(/([bcdfgklmnprstz])\1/, '$1'), x => x.replace(/([bcdfglmnprst])([aeiouy])/, '$1$1$2'), x => x.replace(/ie/, 'ei'), x => x.replace(/ei/, 'ie'),
    x => x.replace(/ough/, 'off'), x => x.replace(/ou/, 'ow'), x => x.replace(/ar/, 'er'), x => x.replace(/er/, 'ar'), x => x.replace(/tion/, 'shun'), x => x.replace(/sion/, 'tion'),
    x => x.replace(/cious/, 'shus'), x => x.replace(/ce/, 'se'), x => x.replace(/ph/, 'f'), x => x.replace(/^kn/, 'n'), x => x.replace(/^wr/, 'r'), x => x.replace(/mb$/, 'm'),
    x => x.replace(/y$/, 'ie'), x => x.replace(/le$/, 'el'), x => x.replace(/ea/, 'ee'), x => x.replace(/ee/, 'ea'), x => x.replace(/ai/, 'ay'), x => x.replace(/ck/, 'k'),
    x => x.replace(/c(?=[aou])/, 'k'), x => x.replace(/ure$/, 'er'), x => x.replace(/ous$/, 'us'), x => x.replace(/ue$/, 'oo'), x => x.replace(/gh/, ''), x => x.replace(/w(?=h)/, ''),
    x => x.replace(/ui/, 'oo'), x => x.replace(/^h/, ''), x => x.replace(/e$/, ''), x => (x.length > 3 ? x.replace(/([aeiou])/, m => ({ a: 'e', e: 'i', i: 'e', o: 'u', u: 'o' })[m]) : x),
  ];
  const out = new Set();
  for (const f of shuffle(rules)) { const m = f(w); if (m !== w && m.length > 1 && !ALLWORDS.has(m.toLowerCase())) out.add(m); if (out.size >= 6) break; }
  for (let tries = 0; out.size < 3 && tries < 20; tries++) { const i = ri(1, w.length - 1), m = w.slice(0, i) + w.slice(i + 1); if (m !== w && !ALLWORDS.has(m)) out.add(m); }   // capped: never loops forever
  return shuffle([...out]);
}
function spellQ(year) {
  const w = pick(SPELL[year].filter(x => x.length >= 3));   // tiny words like "a" have no believable misspellings
  const wrong = typeof MISSPELL !== 'undefined' && MISSPELL[w] ? shuffle(MISSPELL[w]) : misspell(w);   // checked non-words
  return { prompt: 'Which word is spelled correctly?', say: `Which is the right way to spell ${w}?`, kind: 'choice', options: options(w, wrong), answer: w, word: w, explain: `It is spelled ${w.split('').join('-')}: “${w}”.` };
}
for (const y of [1, 2, 3, 4, 5, 6]) skill('english', y, 'spell', 'Spelling', () => spellQ(y), y <= 2 ? 1.6 : 1.8);

/* ---------- Reception: phonics with pictures ---------- */
skill('english', 0, 'picture', 'Reading picture words', () => {
  const [w, e] = pick(CVC), wrong = shuffle(CVC.filter(x => x[0] !== w)).slice(0, 2).map(x => x[0]);
  return { prompt: 'Which word goes with the picture?', visual: `<div class="pic">${e}</div>`, kind: 'choice', options: shuffle([w, ...wrong]), answer: w, explain: `Sound it out: ${w.split('').join('-')}, ${w}!` };
}, 1.5);
skill('english', 0, 'first', 'First sounds', () => {
  const [w, e] = pick(CVC), wrong = shuffle('abcdefghijklmnoprstuvw'.split('').filter(l => l !== w[0])).slice(0, 2);
  return { prompt: `What sound does ${w} start with?`, say: `What sound does ${w} start with?`, visual: `<div class="pic">${e}</div>`, kind: 'choice', options: shuffle([w[0], ...wrong]), answer: w[0], explain: `${w} starts with ${w[0]}: ${w[0]}-${w.slice(1)}.` };
}, 1.5);
const RHYMES = [['cat', 'hat', 'mat', 'bat'], ['dog', 'log', 'frog', 'fog'], ['sun', 'run', 'bun', 'fun'], ['pig', 'wig', 'dig', 'big'], ['bed', 'red', 'fed', 'shed'], ['hen', 'pen', 'ten', 'men'], ['cake', 'lake', 'snake', 'bake'], ['tree', 'bee', 'see', 'three'], ['star', 'car', 'jar', 'far'], ['moon', 'spoon', 'soon', 'noon']];
skill('english', 0, 'rhyme', 'Rhyming words', () => {
  const g = pick(RHYMES), w = g[0], right = pick(g.slice(1)), wrong = shuffle(RHYMES.filter(x => x !== g).map(x => pick(x))).slice(0, 2);
  return { prompt: `Which word rhymes with ${w}?`, kind: 'choice', options: shuffle([right, ...wrong]), answer: right, explain: `${w} and ${right} rhyme: they both end with “${w.slice(-2)}”.` };
}, 1);
const R_SENT = [['The cat is on the mat.', 'Where is the cat?', 'On the mat', ['In a box', 'Up a tree']], ['The pig is pink.', 'What colour is the pig?', 'Pink', ['Blue', 'Green']], ['Sam has a red hat.', 'What colour is the hat?', 'Red', ['Yellow', 'Black']], ['The dog can dig.', 'What can the dog do?', 'Dig', ['Fly', 'Read']], ['A big bus is at the shop.', 'Where is the bus?', 'At the shop', ['At the zoo', 'In the sea']], ['The hen sat on ten eggs.', 'How many eggs?', 'Ten', ['Two', 'One']]];
skill('english', 0, 'sentence', 'Reading a sentence', () => {
  const ANIMAL = ['cat', 'dog', 'pig', 'hen', 'fox', 'duck', 'frog', 'cow', 'bee', 'owl'], COL = ['red', 'blue', 'green', 'pink', 'black', 'yellow'], CAN = ['run', 'jump', 'swim', 'hop', 'dig', 'sing'], AT = ['on the mat', 'in the box', 'under the bed', 'in the sun', 'on the log', 'in the van'], OBJ = ['hat', 'bag', 'cup', 'box', 'pen', 'bus'], NM = ['Sam', 'Mia', 'Ben', 'Isla', 'Tom', 'Ava', 'Leo', 'Zara'];
  const an = pick(ANIMAL), k = ri(0, 3);
  if (k === 0) { const c = pick(COL); return { prompt: `What colour is the ${an}?`, visual: `<p class="read-line">The ${an} is ${c}.</p>`, kind: 'choice', options: shuffle([c, ...shuffle(COL.filter(x => x !== c)).slice(0, 2)].map(x => x[0].toUpperCase() + x.slice(1))), answer: c[0].toUpperCase() + c.slice(1), explain: `The sentence says the ${an} is ${c}.` }; }
  if (k === 1) { const v = pick(CAN), cap1 = x => x[0].toUpperCase() + x.slice(1); return { prompt: `What can the ${an} do?`, visual: `<p class="read-line">The ${an} can ${v}.</p>`, kind: 'choice', options: shuffle([v, ...shuffle(CAN.filter(x => x !== v)).slice(0, 2)]).map(cap1), answer: cap1(v), explain: `The sentence says the ${an} can ${v}.` }; }
  if (k === 2) { const at = pick(AT), cap1 = x => x[0].toUpperCase() + x.slice(1); return { prompt: `Where is the ${an}?`, visual: `<p class="read-line">The ${an} is ${at}.</p>`, kind: 'choice', options: shuffle([at, ...shuffle(AT.filter(x => x !== at)).slice(0, 2)]).map(cap1), answer: cap1(at), explain: `The sentence says the ${an} is ${at}.` }; }
  const n = pick(NM), c = pick(COL), o = pick(OBJ), right = `A ${c} ${o}`;
  return { prompt: `What does ${n} have?`, visual: `<p class="read-line">${n} has a ${c} ${o}.</p>`, kind: 'choice', options: shuffle([right, `A ${pick(COL.filter(x => x !== c))} ${o}`, `A ${c} ${pick(OBJ.filter(x => x !== o))}`]), answer: right, explain: `The sentence says ${n} has a ${c} ${o}.` };
  const [s, q, a, w] = pick(R_SENT);
  return { prompt: q, visual: `<p class="read-line">${s}</p>`, kind: 'choice', options: shuffle([a, ...w]), answer: a, explain: `The sentence says: “${s}”` };
}, 1.2);

/* ---------- Year 1 ---------- */
const DIGRAPHS = { sh: ['ship', 'shop', 'fish', 'shell'], ch: ['chip', 'chin', 'lunch', 'chick'], th: ['thin', 'bath', 'moth', 'three'], ee: ['tree', 'bee', 'feet', 'sleep'], ai: ['rain', 'tail', 'paint', 'snail'], oa: ['boat', 'coat', 'goat', 'road'], oo: ['moon', 'zoo', 'food', 'spoon'], ar: ['car', 'star', 'farm', 'park'], or: ['fork', 'horn', 'storm', 'corn'], ng: ['ring', 'king', 'song', 'long'] };
skill('english', 1, 'sounds', 'Phonics sounds', () => {
  const keys = Object.keys(DIGRAPHS), k = pick(keys), right = pick(DIGRAPHS[k]), wrong = shuffle(keys.filter(x => x !== k && !DIGRAPHS[x].some(w => w.includes(k)))).slice(0, 2).map(x => pick(DIGRAPHS[x].filter(w => !w.includes(k))));
  return { prompt: `Which word has the “${k}” sound?`, kind: 'choice', options: shuffle([right, ...wrong]), answer: right, explain: `${right} has “${k}” in it: ${right.replace(k, `-${k}-`).replace(/^-|-$/g, '')}.` };
}, 1.2);
const CAPS = [['The dog ran to the park.', ['the dog ran to the park.', 'The dog ran to the park']], ['I like apples.', ['i like apples.', 'I like apples']], ['Mia went to the shop.', ['mia went to the shop.', 'Mia went to the shop']], ['We play in the garden.', ['we play in the garden.', 'We play in the garden']], ['My cat is called Tom.', ['My cat is called tom.', 'my cat is called Tom.']]];
skill('english', 1, 'caps', 'Capital letters and full stops', () => {
  const [r, w] = pick(CAPS);
  return { prompt: 'Which sentence is written correctly?', kind: 'choice', options: shuffle([r, ...w]), answer: r, explain: 'A sentence starts with a capital letter and ends with a full stop. Names and “I” always have capital letters too.' };
}, 1);
const PLURALS = [['cat', 'cats'], ['box', 'boxes'], ['dog', 'dogs'], ['bus', 'buses'], ['fox', 'foxes'], ['dish', 'dishes'], ['tree', 'trees'], ['brush', 'brushes'], ['church', 'churches'], ['book', 'books'], ['glass', 'glasses'], ['hat', 'hats']];
skill('english', 1, 'plural', 'Plurals with s and es', () => {
  const [one, many] = pick(PLURALS), es = many === one + 'es', wrong = es ? [one + 's', one + 'ies'] : [one + 'es', one + 'z'];
  return { prompt: `One ${one}, two…`, kind: 'choice', options: options(many, wrong), answer: many, explain: es ? `Words ending in s, x, sh or ch add “es”: ${many}.` : `Most words just add “s”: ${many}.` };
}, 1);

/* ---------- Year 2 ---------- */
const SUFFIX = [['care', 'ful', 'careful'], ['hope', 'less', 'hopeless'], ['kind', 'ness', 'kindness'], ['enjoy', 'ment', 'enjoyment'], ['slow', 'ly', 'slowly'], ['help', 'ful', 'helpful'], ['happy', 'ness', 'happiness'], ['sad', 'ly', 'sadly'], ['pay', 'ment', 'payment'], ['play', 'ful', 'playful'], ['silly', 'ness', 'silliness'], ['use', 'less', 'useless']];
skill('english', 2, 'suffix', 'Adding suffixes', () => {
  const [base, suf, word] = pick(SUFFIX), wrongs = [base + suf + (suf.endsWith('l') ? 'l' : ''), base.replace(/y$/, 'i') + suf + 'e', base + '-' + suf].filter(x => x !== word);
  return { prompt: `Add “${suf}” to “${base}”.`, kind: 'choice', options: options(word, wrongs.concat([base + suf])), answer: word, explain: base.endsWith('y') && word.includes('i' + suf) ? `When a word ends in y after a consonant, change the y to i: ${word}.` : `Just add “${suf}”: ${word}.` };
}, 1);
const CONTRACT = [['do not', "don't"], ['can not', "can't"], ['I am', "I'm"], ['it is', "it's"], ['did not', "didn't"], ['we are', "we're"], ['they are', "they're"], ['is not', "isn't"], ['I will', "I'll"], ['you are', "you're"]];
skill('english', 2, 'contract', 'Apostrophes for missing letters', () => {
  const [full, short] = pick(CONTRACT), i = short.indexOf("'"), wrong = [short.replace("'", ''), short.slice(0, i - 1) + "'" + short[i - 1] + short.slice(i + 1), full.replace(' ', "'")];
  return { prompt: `What is the short way to write “${full}”?`, kind: 'choice', options: options(short, wrong), answer: short, explain: `The apostrophe goes where letters are missing: ${full} → ${short}.` };
}, 1);
const PAST = [['run', 'ran'], ['go', 'went'], ['eat', 'ate'], ['jump', 'jumped'], ['play', 'played'], ['see', 'saw'], ['sing', 'sang'], ['swim', 'swam'], ['walk', 'walked'], ['buy', 'bought'], ['catch', 'caught'], ['write', 'wrote'], ['make', 'made'], ['take', 'took']];
skill('english', 2, 'past', 'Past tense', () => {
  const [now, past] = pick(PAST), wrong = [now + 'ed', now + 's', now + 'ing'].filter(x => x !== past);
  return { prompt: `Today I ${now}. Yesterday I…`, kind: 'choice', options: options(past, wrong), answer: past, explain: past.endsWith('ed') ? `Add “ed” for the past: ${past}.` : `${now} is a tricky one: the past is “${past}”.` };
}, 1);
const TYPES = [['Where is my coat?', 'Question'], ['Close the door.', 'Command'], ['What a huge cake that is!', 'Exclamation'], ['The sky is blue.', 'Statement'], ['Can you help me?', 'Question'], ['Put your shoes on.', 'Command'], ['How amazing it was!', 'Exclamation'], ['We went to the beach.', 'Statement']];
skill('english', 2, 'types', 'Kinds of sentence', () => {
  const [s, t] = pick(TYPES);
  return { prompt: `What kind of sentence is this?`, visual: `<p class="read-line">${s}</p>`, kind: 'choice', options: ['Statement', 'Question', 'Command', 'Exclamation'], answer: t, explain: { Statement: 'A statement tells you something.', Question: 'A question asks something and ends with a question mark.', Command: 'A command tells someone to do something.', Exclamation: 'An exclamation starts with “What” or “How” and shows strong feeling.' }[t] };
}, 1);
const CLASSES = { noun: ['dog', 'teacher', 'apple', 'river', 'pencil', 'castle', 'garden', 'kitten', 'rocket', 'window'], verb: ['run', 'jump', 'swim', 'shout', 'climb', 'laugh', 'write', 'throw', 'whisper', 'build'], adjective: ['happy', 'tall', 'shiny', 'noisy', 'cold', 'tiny', 'brave', 'fluffy', 'gentle', 'bright'], adverb: ['quickly', 'slowly', 'loudly', 'softly', 'happily', 'carefully', 'bravely', 'quietly'] };
const wordClass = (y, kinds) => skill('english', y, 'class', 'Nouns, verbs and adjectives', () => {
  const k = pick(kinds), right = pick(CLASSES[k]), wrong = shuffle(kinds.filter(x => x !== k)).slice(0, 2).map(x => pick(CLASSES[x]));
  return { prompt: `Which word is ${k === 'adjective' || k === 'adverb' ? 'an' : 'a'} ${k}?`, kind: 'choice', options: shuffle([right, ...wrong]), answer: right, explain: { noun: 'A noun is a person, place or thing.', verb: 'A verb is a doing word.', adjective: 'An adjective describes a noun.', adverb: 'An adverb tells you how something is done, and often ends in “ly”.' }[k] };
}, 1);
wordClass(2, ['noun', 'verb', 'adjective']);
const HOMO = [['They put ___ coats on the hooks.', 'their', ['there', "they're"]], ['The ball is over ___.', 'there', ['their', "they're"]], ['___ going to the park.', "They're", ['Their', 'There']], ['I want to come ___!', 'too', ['to', 'two']], ['I have ___ sisters.', 'two', ['to', 'too']], ['We can ___ the sea from here.', 'see', ['sea', 'sees']], ['Can you ___ the music?', 'hear', ['here', 'heer']], ['Please ___ your name.', 'write', ['right', 'rite']]];
skill('english', 2, 'homo', 'Words that sound the same', () => {
  const [s, a, w] = pick(HOMO);
  return { prompt: 'Which word fits the gap?', visual: `<p class="read-line">${s}</p>`, kind: 'choice', options: shuffle([a, ...w]), answer: a, explain: `“${s.replace('___', a)}”` };
}, 1);

/* ---------- Years 3 and 4 ---------- */
const PREFIX = [['happy', 'un', 'not happy'], ['agree', 'dis', 'not agree'], ['behave', 'mis', 'behave badly'], ['build', 're', 'build again'], ['possible', 'im', 'not possible'], ['correct', 'in', 'not correct'], ['legal', 'il', 'not legal'], ['regular', 'ir', 'not regular'], ['spell', 'mis', 'spell wrongly'], ['fair', 'un', 'not fair'], ['visible', 'in', 'not visible'], ['heat', 're', 'heat again']];
skill('english', 3, 'prefix', 'Prefixes', () => {
  const [w, p, meaning] = pick(PREFIX), r = p + w, wrong = shuffle(['un', 'dis', 'mis', 'im', 'in', 're'].filter(x => x !== p)).slice(0, 3).map(x => x + w);
  return { prompt: `Which word means “${meaning}”?`, kind: 'choice', options: shuffle([r, ...wrong]), answer: r, explain: `“${p}-” ${{ un: 'means not', dis: 'means not', im: 'means not', in: 'means not', il: 'means not', ir: 'means not', mis: 'means wrongly or badly', re: 'means again' }[p]}: ${r}.` };
}, 1);
wordClass(3, ['noun', 'verb', 'adjective', 'adverb']);
const ANA = [['I ate ___ apple.', 'an'], ['She saw ___ elephant.', 'an'], ['We found ___ shell.', 'a'], ['He has ___ umbrella.', 'an'], ['It was ___ huge wave.', 'a'], ['That is ___ owl.', 'an'], ['I need ___ pencil.', 'a'], ['It took ___ hour.', 'an']];
skill('english', 3, 'ana', 'A or an', () => {
  const [s, a] = pick(ANA);
  return { prompt: 'Which word fits the gap?', visual: `<p class="read-line">${s}</p>`, kind: 'choice', options: ['a', 'an'], answer: a, explain: a === 'an' ? 'Use “an” before a vowel sound (a, e, i, o, u, or a silent h).' : 'Use “a” before a consonant sound.' };
}, 1);
const SPEECH = [['“Come here,” said Mum.', ['“Come here, said Mum.”', 'Come here, “said Mum.”']], ['“Can I play?” asked Ali.', ['“Can I play? asked Ali.”', '“Can I play” asked Ali?']], ['Dad said, “Time for bed.”', ['Dad said, “Time for bed.', 'Dad said “Time for bed”.']], ['“Watch out!” shouted Zoe.', ['“Watch out! shouted Zoe.”', 'Watch out! “shouted Zoe.”']]];
skill('english', 3, 'speech', 'Speech marks', () => {
  const [r, w] = pick(SPEECH);
  return { prompt: 'Which sentence uses speech marks correctly?', kind: 'choice', options: shuffle([r, ...w]), answer: r, explain: 'Speech marks go round the exact words spoken, and the punctuation of the speech stays inside them.' };
}, 1);
const CONJ = [['I was tired ___ I went to bed.', 'so'], ['We stayed inside ___ it was raining.', 'because'], ['I like apples ___ I do not like pears.', 'but'], ['You can have cake ___ you finish your dinner.', 'if'], ['We read a story ___ we went to sleep.', 'before'], ['I brushed my teeth ___ I had breakfast.', 'after']];
skill('english', 4, 'conj', 'Joining words', () => {
  const [s, a] = pick(CONJ), wrong = shuffle(['so', 'because', 'but', 'if', 'before', 'after'].filter(x => x !== a)).slice(0, 2);
  return { prompt: 'Which word fits best?', visual: `<p class="read-line">${s}</p>`, kind: 'choice', options: shuffle([a, ...wrong]), answer: a, explain: `“${s.replace('___', a)}”` };
}, 1);
const POSS = [['the bone belonging to the dog', "the dog's bone", ["the dogs' bone", 'the dogs bone']], ['the toys belonging to the children', "the children's toys", ["the childrens' toys", 'the childrens toys']],
  ['the bags belonging to the girls', "the girls' bags", ["the girl's bags", 'the girls bags']], ['the ball belonging to Sam', "Sam's ball", ["Sams' ball", 'Sams ball']],
  ['the nests belonging to the birds', "the birds' nests", ["the bird's nests", 'the birds nests']], ['the tail belonging to the cat', "the cat's tail", ["the cats' tail", 'the cats tail']]];
skill('english', 4, 'poss', 'Apostrophes for owning', () => {
  const [long, r, wrong] = pick(POSS);
  return { prompt: `How do you write “${long}”?`, kind: 'choice', options: shuffle([r, ...wrong]), answer: r, explain: r.includes("s' ") ? 'For a plural ending in s, the apostrophe goes after the s.' : 'For one owner (or a plural not ending in s), add apostrophe s.' };
}, 1);
const FRONTED = [['After lunch, we played football.', ['After lunch we, played football.', 'After, lunch we played football.']], ['Later that day, the rain stopped.', ['Later that day the rain, stopped.', 'Later, that day the rain stopped.']], ['As quick as a flash, the cat pounced.', ['As quick as a flash the cat, pounced.', 'As quick, as a flash the cat pounced.']], ['In the morning, we packed our bags.', ['In the morning we packed, our bags.', 'In, the morning we packed our bags.']]];
skill('english', 4, 'fronted', 'Commas after fronted adverbials', () => {
  const [r, w] = pick(FRONTED);
  return { prompt: 'Where should the comma go? Pick the right sentence.', kind: 'choice', options: shuffle([r, ...w]), answer: r, explain: 'When the sentence starts with a “when, where or how” phrase, put a comma after it.' };
}, 1);
const STANDARD = [['We were late.', ['We was late.']], ['I did my homework.', ['I done my homework.']], ['They were happy.', ['They was happy.']], ['She has gone home.', ['She has went home.']], ['I saw a fox.', ['I seen a fox.']]];
skill('english', 4, 'standard', 'Standard English', () => {
  const [r, w] = pick(STANDARD);
  return { prompt: 'Which sentence is in Standard English?', kind: 'choice', options: shuffle([r, ...w]), answer: r, explain: `In Standard English we write “${r}”` };
}, 0.8);

/* ---------- Years 5 and 6 ---------- */
const REL = [['The girl ___ won the race was delighted.', 'who'], ['The book, ___ was very old, fell apart.', 'which'], ['The boy ___ dog barked was embarrassed.', 'whose'], ['That is the park ___ we play football.', 'where'], ['I remember the day ___ it snowed.', 'when']];
skill('english', 5, 'rel', 'Relative clauses', () => {
  const [s, a] = pick(REL), wrong = shuffle(['who', 'which', 'whose', 'where', 'when'].filter(x => x !== a)).slice(0, 3);
  return { prompt: 'Which word starts the relative clause?', visual: `<p class="read-line">${s}</p>`, kind: 'choice', options: shuffle([a, ...wrong]), answer: a, explain: { who: 'Use “who” for people.', which: 'Use “which” for things.', whose: 'Use “whose” for belonging.', where: 'Use “where” for places.', when: 'Use “when” for times.' }[a] };
}, 1);
const MODALS = [['It ___ rain later, but I am not sure.', 'might', ['will', 'must']], ['You ___ wear a seatbelt. It is the law.', 'must', ['might', 'could']], ['We ___ go swimming if you like.', 'could', ['must', 'will']], ['The sun ___ rise tomorrow.', 'will', ['might', 'could']]];
skill('english', 5, 'modal', 'Modal verbs', () => {
  const [s, a, w] = pick(MODALS);
  return { prompt: 'Which word fits best?', visual: `<p class="read-line">${s}</p>`, kind: 'choice', options: shuffle([a, ...w]), answer: a, explain: 'Modal verbs show how certain or necessary something is: “will” is certain, “must” is necessary, “might” and “could” are possible.' };
}, 1);
const SYN = [['happy', 'cheerful', ['angry', 'tired', 'empty']], ['big', 'enormous', ['tiny', 'quiet', 'slow']], ['brave', 'courageous', ['scared', 'lazy', 'quiet']], ['quick', 'rapid', ['sluggish', 'gentle', 'calm']], ['angry', 'furious', ['calm', 'pleased', 'sleepy']], ['tired', 'exhausted', ['lively', 'hungry', 'clever']], ['clever', 'intelligent', ['foolish', 'noisy', 'kind']], ['scared', 'terrified', ['bold', 'cheerful', 'bored']]];
const ANT = [['ancient', 'modern', ['old', 'huge', 'quiet']], ['generous', 'selfish', ['kind', 'giving', 'friendly']], ['expand', 'shrink', ['grow', 'stretch', 'swell']], ['victory', 'defeat', ['win', 'prize', 'success']], ['rare', 'common', ['unusual', 'scarce', 'odd']], ['shallow', 'deep', ['low', 'thin', 'wide']]];
skill('english', 5, 'syn', 'Synonyms and antonyms', () => {
  const syn = Math.random() < 0.5, [w, a, wrong] = pick(syn ? SYN : ANT);
  return { prompt: `Which word means ${syn ? 'the same as' : 'the opposite of'} “${w}”?`, kind: 'choice', options: shuffle([a, ...wrong]), answer: a, explain: `“${a}” means ${syn ? 'the same as' : 'the opposite of'} “${w}”.` };
}, 1);
const PASSIVE = [['The window was broken by the ball.', 'Passive'], ['The ball broke the window.', 'Active'], ['The cake was eaten by the children.', 'Passive'], ['The children ate the cake.', 'Active'], ['The letter was written by Grandma.', 'Passive'], ['Grandma wrote the letter.', 'Active']];
skill('english', 6, 'passive', 'Active and passive', () => {
  const [s, a] = pick(PASSIVE);
  return { prompt: 'Is this sentence active or passive?', visual: `<p class="read-line">${s}</p>`, kind: 'choice', options: ['Active', 'Passive'], answer: a, explain: 'In an active sentence the subject does the action. In a passive one, the action is done to the subject, often “by” someone.' };
}, 1);
const FORMAL = [['We regret to inform you that the event is cancelled.', 'Formal'], ['Sorry, the party\'s off!', 'Informal'], ['Please ensure all forms are returned by Friday.', 'Formal'], ['Gonna be late, see ya!', 'Informal'], ['Pupils are requested to arrive punctually.', 'Formal'], ['Fancy coming round later?', 'Informal']];
skill('english', 6, 'formal', 'Formal and informal', () => {
  const [s, a] = pick(FORMAL);
  return { prompt: 'Is this formal or informal?', visual: `<p class="read-line">${s}</p>`, kind: 'choice', options: ['Formal', 'Informal'], answer: a, explain: 'Formal writing is polite and serious, for letters and reports. Informal writing is chatty, for friends.' };
}, 1);
const PUNCT = [['I have three pets: a dog, a cat and a fish.', ['I have three pets; a dog, a cat and a fish.', 'I have three pets, a dog: a cat and a fish.']], ['It was raining; we stayed inside.', ['It was raining: we, stayed inside.', 'It was raining we; stayed inside.']], ['My aunt (who lives in Leeds) is visiting.', ['My aunt (who lives) in Leeds is visiting.', 'My (aunt who lives in Leeds) is visiting.']]];
skill('english', 6, 'punct', 'Colons, semi-colons and brackets', () => {
  const [r, w] = pick(PUNCT);
  return { prompt: 'Which sentence is punctuated correctly?', kind: 'choice', options: shuffle([r, ...w]), answer: r, explain: 'A colon introduces a list or explanation. A semi-colon joins two linked sentences. Brackets hold extra information.' };
}, 1);
wordClass(5, ['noun', 'verb', 'adjective', 'adverb']);

/* ---------- reading comprehension ---------- */
const STORIES = [
  [1, 'Pip the Duck', 'Pip the duck lived by a pond. Every morning she swam to the big rock. One day, a frog sat on her rock. Pip did not mind. She shared the rock with her new friend.',
    [['Where did Pip live?', 'By a pond', ['In a tree', 'In a house']], ['Who sat on the rock?', 'A frog', ['A fish', 'A cat']], ['What did Pip do?', 'She shared the rock', ['She flew away', 'She was cross']]]],
  [1, 'Ben Draws', 'Ben has a box of crayons. He draws a big yellow sun and a green tree. Then he draws his cat, Moss, under the tree. Moss is black with white paws.',
    [['What colour is the sun?', 'Yellow', ['Green', 'Black']], ['Where is Moss in the picture?', 'Under the tree', ['On the sun', 'In the box']], ['What colour are Moss\'s paws?', 'White', ['Black', 'Yellow']]]],
  [2, 'The School Garden', 'Class 2 planted seeds in the school garden. Every day they watered them and pulled out the weeds. Soon green shoots appeared. By the summer, the sunflowers were taller than Mr Patel! The children picked the beans and took them home to eat.',
    [['What did the children do every day?', 'Watered the seeds and pulled out weeds', ['Picked the sunflowers', 'Ate the beans']], ['What grew taller than Mr Patel?', 'The sunflowers', ['The beans', 'The weeds']], ['Why did the plants grow well?', 'The children looked after them', ['It never rained', 'Mr Patel planted them']]]],
  [2, 'The Lost Kitten', 'Maya found a tiny grey kitten under a bench. It was shivering. She wrapped it in her scarf and took it to Gran\'s house. Together they made a poster with a photo of the kitten. The next day, a girl knocked on the door. "That\'s my Pebbles!" she cried, and hugged the kitten.',
    [['Where did Maya find the kitten?', 'Under a bench', ['In a tree', 'In a box']], ['Why did Maya wrap the kitten in her scarf?', 'It was cold and shivering', ['It was dirty', 'It was hungry']], ['How do you think the girl felt?', 'Happy and relieved', ['Angry', 'Bored']]]],
  [3, 'Hedgehogs', 'Hedgehogs are small mammals covered in about 5,000 spines. They are nocturnal, which means they sleep in the day and come out at night. They eat beetles, worms and slugs, which makes them a gardener\'s friend. When a hedgehog is frightened, it rolls into a tight, prickly ball. In winter, food is hard to find, so hedgehogs hibernate in a nest of leaves until spring.',
    [['When are hedgehogs most active?', 'At night', ['In the morning', 'At lunchtime']], ['Why does a hedgehog roll into a ball?', 'To protect itself when frightened', ['To keep warm', 'To find food']], ['What does “hibernate” mean here?', 'Sleep through the winter', ['Dig for worms', 'Run away fast']]]],
  [3, 'The Kite', 'Leo and Grandad took the red kite to the top of the hill. The wind tugged at the string and the kite soared higher and higher. Suddenly the string snapped! The kite drifted away and landed in an oak tree. Leo\'s face fell. But a woman walking her dog had a long pole, and she hooked the kite down. "Thank you!" said Leo, beaming.',
    [['Where did Leo and Grandad fly the kite?', 'On a hill', ['On a beach', 'In a park']], ['What made the kite fly away?', 'The string snapped', ['Leo let go', 'A dog chased it']], ['“Leo\'s face fell” means he felt…', 'Disappointed', ['Excited', 'Sleepy']]]],
  [4, 'The Romans in Britain', 'In AD 43, the Roman army invaded Britain. The Romans built long, straight roads so that soldiers could march quickly from place to place. They built towns with shops, temples and public baths. In the north, Emperor Hadrian ordered a huge wall to be built, stretching 73 miles across the country, to guard the edge of Roman Britain.',
    [['When did the Romans invade Britain?', 'AD 43', ['AD 73', '1066']], ['Why were Roman roads built straight?', 'So soldiers could travel quickly', ['Because they were easy to paint', 'So they could be longer']], ['What was Hadrian\'s Wall for?', 'Guarding the edge of Roman Britain', ['Holding up a road', 'Keeping sheep in fields']]]],
  [4, 'Storm at the Lighthouse', 'The storm battered the lighthouse all night. Ella\'s father had gone to the mainland, and the great lamp had flickered out. Ella climbed the 92 steps, her heart pounding. With trembling hands she relit the lamp. Far out on the treacherous rocks, a fishing boat turned just in time and headed safely for the harbour.',
    [['Why did Ella climb the steps?', 'To relight the lamp', ['To find her father', 'To watch the storm']], ['How was Ella feeling as she climbed?', 'Nervous but determined', ['Calm and bored', 'Angry and cross']], ['What does “treacherous” mean?', 'Dangerous', ['Beautiful', 'Distant']]]],
  [5, 'The Water Cycle', 'The Sun heats water in seas, rivers and lakes, turning it into water vapour. This is called evaporation. As the vapour rises, it cools and turns back into tiny droplets, forming clouds: this is condensation. When the droplets become too heavy, they fall as rain, hail or snow, which is called precipitation. The water then flows back into rivers and seas, and the cycle begins again.',
    [['What turns water into vapour?', 'The heat of the Sun', ['The wind', 'Cold air']], ['What is condensation?', 'Vapour cooling into droplets', ['Rain falling', 'Water flowing to the sea']], ['Why is it called a cycle?', 'It repeats over and over', ['It moves very fast', 'It only happens once a year']]]],
  [5, 'The Secret Door', 'Amira had explored every corner of Grandma\'s attic, or so she thought. Behind a dusty wardrobe she noticed a small wooden door. She hesitated, then turned the brass handle. Inside was a tiny room full of letters tied with ribbon. The top one was addressed to her, in Grandma\'s curly handwriting: "For when you are brave enough to find this."',
    [['Where was the door?', 'Behind a wardrobe in the attic', ['Under the stairs', 'In the garden']], ['“She hesitated” means she…', 'Paused because she was unsure', ['Ran away', 'Laughed loudly']], ['What does the letter suggest about Grandma?', 'She expected Amira to find it', ['She had lost the letters', 'She wanted the room kept locked']]]],
  [6, 'Plastic in Our Oceans', 'Every year, millions of tonnes of plastic end up in the sea. Turtles mistake bags for jellyfish, and seabirds feed tiny pieces to their chicks. Plastic can take hundreds of years to break down. Yet every one of us can help: by carrying a refillable bottle, saying no to straws and recycling carefully, we can turn the tide on plastic pollution.',
    [['Why do turtles eat plastic bags?', 'They mistake them for jellyfish', ['They are very hungry', 'The bags smell of fish']], ['What is the writer\'s main purpose?', 'To persuade readers to use less plastic', ['To tell a funny story', 'To describe how turtles swim']], ['What does “turn the tide” mean here?', 'Change things for the better', ['Make the sea move', 'Go swimming']]]],
  [6, 'The Final Match', 'Jordan had missed the penalty that lost last year\'s final, and the memory still stung. Now, with seconds left and the score level, the ball fell to him again. The crowd held its breath. Jordan took a deep breath, ignored the voice of doubt, and struck the ball cleanly into the corner. As his team-mates mobbed him, he finally let the old disappointment go.',
    [['Why was this moment important to Jordan?', 'He had missed a penalty in last year\'s final', ['It was his first match', 'His coach was watching']], ['What does “the memory still stung” mean?', 'It still upset him', ['It was a happy memory', 'He had forgotten it']], ['What is the main message of the story?', 'You can overcome past failures', ['Football is easy', 'Crowds are noisy']]]],
  [0, 'Sam and the Bus', 'Sam got on the bus. The bus was big and red. Sam sat next to Mum.',
    [['What colour was the bus?', 'Red', ['Blue', 'Green']], ['Who did Sam sit next to?', 'Mum', ['Dad', 'A dog']]]],
];
for (const y of [0, 1, 2, 3, 4, 5, 6]) skill('english', y, 'read', 'Reading comprehension', () => {
  const here = STORIES.filter(s => s[0] === y), [, title, text, qs] = pick(here.length ? here : STORIES.filter(s => s[0] === Math.max(1, y - 1))), [q, a, w] = pick(qs);
  return { prompt: q, visual: `<article class="story"><h3>${title}</h3><p>${text}</p></article>`, kind: 'choice', options: shuffle([a, ...w]), answer: a, explain: 'Look back at the text to find the answer.', wide: true };
}, y === 0 ? 0.4 : 0.5);   // hand-written stories: the generated ones come up more often
