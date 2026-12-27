// Gold Star: more English. Sentence builders and much longer word lists, so questions rarely repeat.
(function () {
const drop = ids => { for (const list of CURRICULUM.english) for (let i = list.length - 1; i >= 0; i--) if (ids.includes(list[i].id.split('.')[1])) list.splice(i, 1); };
drop(['caps', 'types', 'homo', 'past', 'plural', 'suffix', 'contract', 'prefix', 'ana', 'speech', 'conj', 'poss', 'fronted', 'standard', 'rel', 'modal', 'syn', 'passive', 'formal', 'punct', 'class', 'rhyme']);
const NAMES = 'Sam Mia Leo Ava Tom Zara Ben Isla Kofi Ruby Arjun Grace Noah Lily Yusuf Esme Finn Hana Theo Priya Max Nia Oscar Freya'.split(' ');
const cap = s => s[0].toUpperCase() + s.slice(1);
const Q = (prompt, answer, wrong, explain, extra = {}) => ({ prompt, kind: 'choice', options: options(answer, shuffle(wrong)), answer, explain, ...extra });
const line = s => `<p class="read-line">${s}</p>`;

/* sentence parts */
const WHO = () => pick([pick(NAMES), 'My brother', 'My sister', 'Our teacher', 'The dog', 'The baby', 'Grandma', 'The farmer', 'My friend', 'The class', 'Dad', 'Mum']);
const DID = ['played in the park', 'went to the shops', 'read a book', 'baked a cake', 'fed the ducks', 'painted a picture', 'walked to school', 'built a sandcastle', 'visited the zoo', 'planted some seeds', 'watched a film', 'climbed a tree', 'made a kite', 'found a shell', 'sang a song', 'cleaned the car', 'rode a bike', 'wrote a letter', 'caught a bus', 'drew a map'];
const WHEN = ['yesterday', 'on Monday', 'after school', 'in the morning', 'at the weekend', 'last summer', 'on Saturday', 'before lunch', 'in the holidays', 'at bedtime'];
const DO = ['play football', 'go swimming', 'bake biscuits', 'visit the museum', 'walk the dog', 'tidy your room', 'feed the cat', 'go to the beach', 'read a story', 'paint the fence', 'build a den', 'ride our bikes'];

/* ---------- Year 1: capital letters and full stops ---------- */
skill('english', 1, 'caps', 'Capital letters and full stops', () => {
  const name = pick(NAMES), body = pick([`${name} ${pick(DID)} ${pick(WHEN)}`, `I ${pick(DID)} with ${name}`, `${WHO()} ${pick(DID)}`, `We ${pick(DID)} ${pick(WHEN)}`]), right = cap(body) + '.';
  const wrong = [body[0].toLowerCase() + body.slice(1) + '.', cap(body), right.replace(new RegExp('\\b' + name + '\\b'), name.toLowerCase()), right.replace(/^I /, 'i ').replace(/ I /, ' i ')].filter(x => x !== right);
  return Q('Which sentence is written correctly?', right, wrong.slice(0, 3), 'A sentence starts with a capital letter and ends with a full stop. Names and the word “I” always have capital letters.');
}, 1);

/* ---------- Year 2: kinds of sentence ---------- */
skill('english', 2, 'types', 'Kinds of sentence', () => {
  const t = pick(['Statement', 'Question', 'Command', 'Exclamation']), n = pick(NAMES), act = pick(DO);
  const s = { Statement: `${n} likes to ${act}.`, Question: pick([`Can we ${act} today?`, `Do you want to ${act}?`, `When will we ${act}?`, `Where did ${n} go?`]), Command: pick([`${cap(act)} after lunch.`, `Please ${act} now.`, `Put your coat on before you ${act}.`]), Exclamation: pick([`What a lovely day it is!`, `How fast ${n} can run!`, `What a huge cake that is!`, `How brave you were!`]) }[t];
  return Q('What kind of sentence is this?', t, ['Statement', 'Question', 'Command', 'Exclamation'].filter(x => x !== t), { Statement: 'A statement tells you something.', Question: 'A question asks something and ends with a question mark.', Command: 'A command tells someone to do something.', Exclamation: 'An exclamation starts with “What” or “How” and shows strong feeling.' }[t], { visual: line(s) });
}, 1);

/* ---------- homophones (Years 2 to 6) ---------- */
const HOMO = [
  [['their', 'there', "they're"], ['The children put ___ bags away.', 'They lost ___ way home.'], ['The park is over ___.', 'Is ___ any cake left?'], ['___ going to the beach.', 'I think ___ hungry.']],
  [['to', 'too', 'two'], ['We walked ___ the shop.', 'I want ___ go home.'], ['Can I come ___?', 'This soup is ___ hot.'], ['I have ___ brothers.', 'We need ___ eggs.']],
  [['your', "you're"], ['Is this ___ coat?', 'Wash ___ hands.'], ['___ my best friend.', 'I think ___ right.']],
  [['its', "it's"], ['The dog wagged ___ tail.', 'The tree lost ___ leaves.'], ['___ raining again.', 'I think ___ time for bed.']],
  [['where', 'were', 'wear'], ['___ is my hat?', 'I know ___ the key is.'], ['We ___ late for school.', 'They ___ very happy.'], ['I will ___ my blue coat.', 'You must ___ a helmet.']],
  [['hear', 'here'], ['Can you ___ the birds?', 'I can ___ music.'], ['Come over ___!', 'Put the box ___.']],
  [['see', 'sea'], ['I can ___ the moon.', 'Did you ___ that fox?'], ['We swam in the ___.', 'The ___ was rough.']],
  [['write', 'right'], ['Please ___ your name.', 'I will ___ a story.'], ['Turn ___ at the lights.', 'That answer is ___.']],
  [['knew', 'new'], ['I ___ the answer.', 'She ___ the way.'], ['I got ___ shoes.', 'We have a ___ teacher.']],
  [['know', 'no'], ['Do you ___ the way?', 'I ___ that song.'], ['There is ___ milk left.', '___, thank you.']],
  [['one', 'won'], ['I have ___ sister.', 'Take ___ sweet each.'], ['Our team ___ the match.', 'She ___ first prize.']],
  [['hour', 'our'], ['The film lasts an ___.', 'Wait an ___.'], ['This is ___ house.', 'We love ___ dog.']],
  [['flour', 'flower'], ['Mix the ___ and sugar.', 'Bread is made from ___.'], ['A rose is a ___.', 'She picked a ___.']],
  [['pair', 'pear'], ['I need a new ___ of socks.', 'A ___ of shoes.'], ['I ate a juicy ___.', 'The ___ tree was full.']],
  [['week', 'weak'], ['There are seven days in a ___.', 'See you next ___.'], ['He felt ___ after being ill.', 'The bridge was ___.']],
  [['whole', 'hole'], ['I ate the ___ pizza.', 'The ___ class came.'], ['The dog dug a ___.', 'There is a ___ in my sock.']],
  [['peace', 'piece'], ['The world needs ___.', 'I want some ___ and quiet.'], ['Can I have a ___ of cake?', 'A jigsaw ___.']],
  [['meet', 'meat'], ['Let us ___ at the park.', 'Nice to ___ you.'], ['Vegetarians do not eat ___.', 'The ___ was cooked.']],
  [['sail', 'sale'], ['We will ___ across the lake.', 'The boat has a white ___.'], ['The shoes are on ___.', 'The house is for ___.']],
  [['tail', 'tale'], ['The cat swished its ___.', 'A long ___ helps it balance.'], ['She told a fairy ___.', 'It is an old ___.']],
  [['bear', 'bare'], ['A brown ___ lives in the woods.', 'The ___ ate honey.'], ['He walked on ___ feet.', 'The trees were ___ in winter.']],
  [['blew', 'blue'], ['The wind ___ my hat off.', 'She ___ out the candles.'], ['The sky is ___.', 'I painted it ___.']],
  [['accept', 'except'], ['Please ___ this gift.', 'I ___ your apology.'], ['Everyone came ___ Tom.', 'I like all fruit ___ kiwi.']],
  [['affect', 'effect'], ['Rain can ___ the match.', 'Noise can ___ your sleep.'], ['The ___ of the medicine was quick.', 'What ___ did it have?']],
  [['practice', 'practise'], ['Football ___ is on Tuesday.', 'I need more ___.'], ['I ___ the piano daily.', 'You should ___ your spellings.']],
];
for (const y of [2, 3, 4, 5, 6]) skill('english', y, 'homo', 'Words that sound the same', () => {
  const pool = HOMO.filter(h => (y < 5 ? !['accept', 'affect', 'practice'].includes(h[0][0]) : true)), h = pick(pool), i = ri(0, h[0].length - 1), s = pick(h[i + 1]), ans = h[0][i];
  const show = s.startsWith('___') ? cap(ans) : ans, opts = h[0].map(w => (s.startsWith('___') ? cap(w) : w));
  return { ...Q('Which word fits the gap?', show, opts.filter(x => x !== show), `“${s.replace('___', show)}”`), visual: line(s) };
}, 1);

/* ---------- word classes: lists and in sentences ---------- */
const NOUN = 'dog teacher apple river pencil castle garden kitten rocket window mountain bicycle library sandwich dragon island blanket forest helmet pirate tractor village umbrella violin robot planet ladder carrot penguin puddle'.split(' ');
const VERB = 'run jump swim shout climb laugh write throw whisper build dance carry chase cook draw explore float giggle hide kick listen paint race skip sneeze splash wander wriggle yawn'.split(' ');
const ADJ = 'happy tall shiny noisy cold tiny brave fluffy gentle bright muddy sleepy enormous spiky silly smooth grumpy golden ancient purple delicious freezing curious clumsy fierce peaceful'.split(' ');
const ADV = 'quickly slowly loudly softly happily carefully bravely quietly suddenly gently angrily proudly eagerly nervously calmly secretly'.split(' ');
const CL = { noun: NOUN, verb: VERB, adjective: ADJ, adverb: ADV };
const what = { noun: 'A noun is a person, place or thing.', verb: 'A verb is a doing word.', adjective: 'An adjective describes a noun.', adverb: 'An adverb tells you how something is done, and often ends in “ly”.' };
for (const [y, kinds] of [[2, ['noun', 'verb', 'adjective']], [3, ['noun', 'verb', 'adjective', 'adverb']], [5, ['noun', 'verb', 'adjective', 'adverb']]]) skill('english', y, 'class', 'Nouns, verbs, adjectives and adverbs', () => {
  const k = pick(kinds);
  if (y >= 3 && Math.random() < 0.5) {   // find it in a sentence
    const a = pick(ADJ), n = pick(NOUN), v = pick(['ran', 'jumped', 'waited', 'slept', 'danced', 'wandered', 'splashed', 'laughed']), d = pick(ADV), words = ['The', a, n, v, d];
    const ans = { noun: n, verb: v, adjective: a, adverb: d }[k];
    return { ...Q(`Which word in the sentence is ${k === 'adjective' || k === 'adverb' ? 'an' : 'a'} ${k}?`, ans, [n, v, a, d].filter(x => x !== ans), what[k]), visual: line(words.join(' ') + '.') };
  }
  const right = pick(CL[k]), wrong = shuffle(kinds.filter(x => x !== k)).slice(0, 3).map(x => pick(CL[x]));
  return Q(`Which word is ${k === 'adjective' || k === 'adverb' ? 'an' : 'a'} ${k}?`, right, wrong, what[k]);
}, 1);

/* ---------- past tense, plurals, suffixes, prefixes, contractions ---------- */
const PAST = 'run:ran go:went eat:ate see:saw sing:sang swim:swam buy:bought catch:caught write:wrote make:made take:took think:thought bring:brought teach:taught fly:flew draw:drew grow:grew throw:threw know:knew drink:drank begin:began ring:rang sit:sat stand:stood find:found feel:felt keep:kept sleep:slept leave:left lose:lost meet:met pay:paid say:said tell:told sell:sold hold:held hear:heard build:built send:sent spend:spent win:won dig:dug stick:stuck wake:woke break:broke choose:chose speak:spoke steal:stole ride:rode drive:drove hide:hid bite:bit fall:fell give:gave forget:forgot get:got come:came become:became shake:shook freeze:froze wear:wore tear:tore blow:blew jump:jumped play:played walk:walked shout:shouted carry:carried hop:hopped stop:stopped cry:cried clap:clapped hurry:hurried'.split(' ').map(x => x.split(':'));
skill('english', 2, 'past', 'Past tense', () => {
  const [now, past] = pick(PAST), wrong = [now + 'ed', now.replace(/e$/, '') + 'ed', now + 's', now + 'ing', past + 'ed'].filter(x => x !== past);
  return Q(`Today I ${now}. Yesterday I…`, past, [...new Set(wrong)], past.endsWith('ed') ? `Add “ed” for the past (with any spelling change): ${past}.` : `“${now}” is irregular: the past is “${past}”.`);
}, 1.2);
const PL1 = 'cat:cats box:boxes dog:dogs bus:buses fox:foxes dish:dishes tree:trees brush:brushes church:churches book:books glass:glasses hat:hats wish:wishes cup:cups watch:watches pen:pens dress:dresses bench:benches sock:socks lunch:lunches'.split(' ').map(x => x.split(':'));
const PL3 = 'baby:babies party:parties lady:ladies city:cities pony:ponies leaf:leaves wolf:wolves knife:knives loaf:loaves half:halves child:children mouse:mice tooth:teeth foot:feet man:men woman:women sheep:sheep fish:fish goose:geese potato:potatoes tomato:tomatoes hero:heroes key:keys toy:toys day:days'.split(' ').map(x => x.split(':'));
skill('english', 1, 'plural', 'Plurals with s and es', () => {
  const [one, many] = pick(PL1), es = many === one + 'es';
  return Q(`One ${one}, two…`, many, es ? [one + 's', one + 'ies'] : [one + 'es', one + 'z'], es ? `Words ending in s, x, sh or ch add “es”: ${many}.` : `Most words just add “s”: ${many}.`);
}, 1);
skill('english', 3, 'plural', 'Tricky plurals', () => {
  const [one, many] = pick(PL3), wrong = [one + 's', one + 'es', one.replace(/y$/, 'ys'), one.replace(/f(e?)$/, 'fs')].filter(x => x !== many);
  return Q(`One ${one}, two…`, many, [...new Set(wrong)], many === one ? `“${one}” stays the same: one ${one}, two ${many}.` : `The plural of “${one}” is “${many}”.`);
}, 1);
const SUF = [['care', 'ful', 'careful'], ['hope', 'less', 'hopeless'], ['kind', 'ness', 'kindness'], ['enjoy', 'ment', 'enjoyment'], ['slow', 'ly', 'slowly'], ['help', 'ful', 'helpful'], ['happy', 'ness', 'happiness'], ['sad', 'ly', 'sadly'], ['pay', 'ment', 'payment'], ['play', 'ful', 'playful'], ['silly', 'ness', 'silliness'], ['use', 'less', 'useless'], ['pity', 'ful', 'pitiful'], ['beauty', 'ful', 'beautiful'], ['dark', 'ness', 'darkness'], ['move', 'ment', 'movement'], ['fear', 'less', 'fearless'], ['quick', 'ly', 'quickly'], ['lazy', 'ly', 'lazily'], ['angry', 'ly', 'angrily'], ['merry', 'ment', 'merriment'], ['power', 'ful', 'powerful'], ['home', 'less', 'homeless'], ['ill', 'ness', 'illness'], ['plenty', 'ful', 'plentiful'], ['improve', 'ment', 'improvement']];
skill('english', 2, 'suffix', 'Adding suffixes', () => {
  const [base, suf, word] = pick(SUF), wrong = [base + suf, base + suf + (suf.endsWith('l') ? 'l' : 's'), base.replace(/y$/, 'i') + suf + 'e', base + '-' + suf].filter(x => x !== word);
  return Q(`Add “${suf}” to “${base}”.`, word, [...new Set(wrong)], base.endsWith('y') && word.includes('i' + suf) ? `When a word ends in a consonant then y, change the y to i: ${word}.` : `Just add “${suf}”: ${word}.`);
}, 1);
const PRE = [['happy', 'un', 'not happy'], ['agree', 'dis', 'not agree'], ['behave', 'mis', 'behave badly'], ['build', 're', 'build again'], ['possible', 'im', 'not possible'], ['correct', 'in', 'not correct'], ['legal', 'il', 'not legal'], ['regular', 'ir', 'not regular'], ['spell', 'mis', 'spell wrongly'], ['fair', 'un', 'not fair'], ['visible', 'in', 'not visible'], ['heat', 're', 'heat again'], ['like', 'dis', 'not like'], ['lock', 'un', 'open a lock'], ['patient', 'im', 'not patient'], ['honest', 'dis', 'not honest'], ['read', 're', 'read again'], ['place', 'mis', 'put in the wrong place'], ['kind', 'un', 'not kind'], ['polite', 'im', 'not polite'], ['logical', 'il', 'not logical'], ['responsible', 'ir', 'not responsible'], ['appear', 'dis', 'vanish'], ['write', 're', 'write again'], ['understand', 'mis', 'understand wrongly'], ['active', 'in', 'not active']];
skill('english', 3, 'prefix', 'Prefixes', () => {
  const [w, p, meaning] = pick(PRE), r = p + w, wrong = shuffle(['un', 'dis', 'mis', 'im', 'in', 're', 'il', 'ir'].filter(x => x !== p)).slice(0, 3).map(x => x + w);
  return Q(`Which word means “${meaning}”?`, r, wrong, `“${p}-” ${{ un: 'can mean not', dis: 'can mean not', im: 'means not', in: 'means not', il: 'means not', ir: 'means not', mis: 'means wrongly or badly', re: 'means again' }[p]}: ${r}.`);
}, 1);
const CON = [['do not', "don't"], ['can not', "can't"], ['I am', "I'm"], ['it is', "it's"], ['did not', "didn't"], ['we are', "we're"], ['they are', "they're"], ['is not', "isn't"], ['I will', "I'll"], ['you are', "you're"], ['will not', "won't"], ['should not', "shouldn't"], ['could not', "couldn't"], ['would not', "wouldn't"], ['I have', "I've"], ['we have', "we've"], ['she is', "she's"], ['he will', "he'll"], ['they have', "they've"], ['are not', "aren't"], ['was not', "wasn't"], ['were not', "weren't"], ['has not', "hasn't"], ['let us', "let's"], ['I would', "I'd"], ['you will', "you'll"]];
skill('english', 2, 'contract', 'Apostrophes for missing letters', () => {
  const [full, short] = pick(CON), i = short.indexOf("'"), wrong = [short.replace("'", ''), short.slice(0, i - 1) + "'" + short[i - 1] + short.slice(i + 1), full.replace(' ', "'"), short.replace("'", '') + "'"];
  return Q(`What is the short way to write “${full}”?`, short, [...new Set(wrong)].filter(x => x !== short), full === 'will not' ? '“Will not” is unusual: it becomes “won’t”.' : `The apostrophe goes where letters are missing: ${full} → ${short}.`);
}, 1);

/* ---------- a or an ---------- */
const AN = 'apple egg igloo orange umbrella elephant owl ant hour octopus insect eagle ice cream envelope arrow oven honest answer'.split(/ (?=[a-z])/), A_ = 'pencil cat dog banana unicorn university uniform house car ball tree one-way street useful tool horse lemon rocket';
skill('english', 3, 'ana', 'A or an', () => {
  const an = Math.random() < 0.5, word = an ? pick(['apple', 'egg', 'igloo', 'orange', 'umbrella', 'elephant', 'owl', 'ant', 'hour', 'octopus', 'insect', 'eagle', 'ice cream', 'envelope', 'arrow', 'oven', 'honest answer', 'empty box']) : pick(['pencil', 'cat', 'banana', 'unicorn', 'uniform', 'house', 'ball', 'one-way street', 'useful tool', 'horse', 'lemon', 'rocket', 'university', 'huge wave']);
  const s = `${pick(NAMES)} saw ___ ${word}.`;
  return { ...Q('Which word fits the gap?', an ? 'an' : 'a', [an ? 'a' : 'an'], an ? 'Use “an” before a vowel sound (a, e, i, o, u, or a silent h as in “hour”).' : 'Use “a” before a consonant sound. “Unicorn” and “university” start with a “you” sound, so they take “a”.'), visual: line(s) };
}, 1);

/* ---------- speech marks ---------- */
const SAYS = ['Come here', 'Can I play', 'Watch out', 'Time for bed', 'Where is my bag', 'I found it', 'Look at the sky', 'Are we nearly there', 'Let us go', 'That was amazing', 'Pass the ball', 'Who ate the cake'];
skill('english', 3, 'speech', 'Speech marks', () => {
  const n = pick(NAMES), words = pick(SAYS), q = /^(Can|Where|Are|Who)/.test(words), ex = !q && Math.random() < 0.4, p = q ? '?' : ex ? '!' : ',', verb = q ? 'asked' : ex ? 'shouted' : pick(['said', 'whispered', 'called']);
  const right = `“${words}${p}” ${verb} ${n}.`, wrong = [`“${words}${p} ${verb} ${n}.”`, `${words}${p} “${verb} ${n}.”`, `“${words}”${p} ${verb} ${n}.`];
  return Q('Which sentence uses speech marks correctly?', right, wrong, 'Speech marks go round the exact words spoken, and the punctuation of the speech stays inside them.');
}, 1);

/* ---------- Year 4 ---------- */
const CONJ = [['I was tired, ___ I went to bed.', 'so'], ['We stayed inside ___ it was raining.', 'because'], ['I like apples, ___ I do not like pears.', 'but'], ['You can have cake ___ you finish your dinner.', 'if'], ['We read a story ___ we went to sleep.', 'before'], ['I brushed my teeth ___ I had breakfast.', 'after'],
  ['It was cold, ___ we wore our coats.', 'so'], ['She smiled ___ she won the race.', 'because'], ['The film was long, ___ it was exciting.', 'but'], ['We will go to the beach ___ it is sunny.', 'if'], ['Wash your hands ___ you eat.', 'before'], ['We played outside ___ we finished our homework.', 'after'],
  ['He was hungry, ___ he made a sandwich.', 'so'], ['The plants grew ___ we watered them.', 'because'], ['I wanted to swim, ___ the pool was closed.', 'but'], ['Wear a hat ___ you go out in the sun.', 'if'], ['Tidy up ___ Mum gets home.', 'before'], ['The crowd cheered ___ the goal was scored.', 'after']];
skill('english', 4, 'conj', 'Joining words', () => {
  const [s, a] = pick(CONJ), wrong = shuffle(['so', 'because', 'but', 'if', 'before', 'after'].filter(x => x !== a)).slice(0, 2);
  return { ...Q('Which word fits best?', a, wrong, `“${s.replace('___', a)}”`), visual: line(s) };
}, 1);
const OWNERS = [['dog', 'dogs'], ['cat', 'cats'], ['girl', 'girls'], ['boy', 'boys'], ['teacher', 'teachers'], ['bird', 'birds'], ['horse', 'horses'], ['player', 'players']], IRREG = [['child', 'children'], ['man', 'men'], ['woman', 'women'], ['mouse', 'mice'], ['person', 'people']], ITEMS = ['ball', 'toys', 'bags', 'house', 'food', 'coats', 'books', 'bikes'];
skill('english', 4, 'poss', 'Apostrophes for owning', () => {
  const item = pick(ITEMS), kind = ri(0, 2);
  if (kind === 2) { const [, pl] = pick(IRREG); return Q(`How do you write “the ${item} belonging to the ${pl}”?`, `the ${pl}'s ${item}`, [`the ${pl}s' ${item}`, `the ${pl}' ${item}`, `the ${pl}s ${item}`], `“${pl}” is already plural without an s, so add apostrophe s: the ${pl}'s ${item}.`); }
  const [one, many] = pick(OWNERS), plural = kind === 1, who = plural ? many : one, right = plural ? `the ${many}' ${item}` : `the ${one}'s ${item}`;
  return Q(`How do you write “the ${item} belonging to the ${who}”?`, right, plural ? [`the ${one}'s ${item}`, `the ${many}'s ${item}`, `the ${many} ${item}`] : [`the ${one}s' ${item}`, `the ${one}s ${item}`, `the ${one}'${item}`], plural ? 'For a plural ending in s, the apostrophe goes after the s.' : 'For one owner, add apostrophe s.');
}, 1);
const FRONT = ['After lunch', 'Later that day', 'As quick as a flash', 'In the morning', 'Without a sound', 'Under the old bridge', 'At the end of the day', 'Before the storm', 'All of a sudden', 'Far across the sea', 'Feeling nervous', 'With a big smile', 'Every Saturday', 'Just in time', 'Deep in the forest', 'After a long wait'];
const MAIN = ['we played football', 'the rain stopped', 'the cat pounced', 'we packed our bags', 'the fox crept closer', 'a boat appeared', 'everyone went home', 'the birds flew away', 'the door creaked open', 'the crowd cheered', 'Ali opened the letter', 'the bus arrived'];
skill('english', 4, 'fronted', 'Commas after fronted adverbials', () => {
  const f = pick(FRONT), m = pick(MAIN), ws = f.split(' '), right = `${f}, ${m}.`;
  const wrong = [`${f} ${m}.`, ws.length > 1 ? `${ws[0]}, ${ws.slice(1).join(' ')} ${m}.` : `${f} ${m.split(' ')[0]}, ${m.split(' ').slice(1).join(' ')}.`, `${f} ${m.split(' ').slice(0, 2).join(' ')}, ${m.split(' ').slice(2).join(' ')}.`.replace(/, \.$/, '.')];
  return Q('Which sentence has the comma in the right place?', right, [...new Set(wrong)].filter(x => x !== right), 'When a sentence starts with a “when, where or how” phrase, put a comma after the phrase.');
}, 1);
const STD = [['We were late.', 'We was late.'], ['I did my homework.', 'I done my homework.'], ['They were happy.', 'They was happy.'], ['She has gone home.', 'She has went home.'], ['I saw a fox.', 'I seen a fox.'], ['He doesn’t like peas.', 'He don’t like peas.'], ['Those apples are red.', 'Them apples are red.'], ['I haven’t got any.', 'I haven’t got none.'], ['We came yesterday.', 'We come yesterday.'], ['She ran quickly.', 'She ran quick.'], ['You were brilliant.', 'You was brilliant.'], ['I wrote a poem.', 'I writ a poem.'], ['They have eaten.', 'They have ate.'], ['He was going home.', 'He were going home.']];
skill('english', 4, 'standard', 'Standard English', () => { const [r, w] = pick(STD); return Q('Which sentence is in Standard English?', r, [w], `In Standard English we write “${r}”`); }, 0.8);

/* ---------- Years 5 and 6 ---------- */
const REL = [['The girl ___ won the race was delighted.', 'who'], ['The book, ___ was very old, fell apart.', 'which'], ['The boy ___ dog barked was embarrassed.', 'whose'], ['That is the park ___ we play football.', 'where'], ['I remember the day ___ it snowed.', 'when'],
  ['The man ___ fixed our car was kind.', 'who'], ['The cake, ___ Mum baked, was delicious.', 'which'], ['The author ___ books I love is visiting.', 'whose'], ['This is the house ___ I was born.', 'where'], ['Summer is the time ___ we go camping.', 'when'], ['The players ___ trained hardest won.', 'who'], ['The bike, ___ was rusty, still worked.', 'which']];
skill('english', 5, 'rel', 'Relative clauses', () => {
  const [s, a] = pick(REL), wrong = shuffle(['who', 'which', 'whose', 'where', 'when'].filter(x => x !== a)).slice(0, 3);
  return { ...Q('Which word starts the relative clause?', a, wrong, { who: 'Use “who” for people.', which: 'Use “which” for things.', whose: 'Use “whose” for belonging.', where: 'Use “where” for places.', when: 'Use “when” for times.' }[a]), visual: line(s) };
}, 1);
const MOD = [['It ___ rain later, but I am not sure.', 'might', ['will', 'must']], ['You ___ wear a seatbelt. It is the law.', 'must', ['might', 'could']], ['We ___ go swimming if you like.', 'could', ['must', 'will']], ['The sun ___ rise tomorrow.', 'will', ['might', 'could']], ['You ___ not run by the pool.', 'must', ['might', 'could']], ['I ___ be home late; I will call you.', 'might', ['must', 'shall']], ['Shall we go out? We ___ go to the cinema.', 'could', ['must', 'will']], ['Water ___ boil at 100 °C.', 'will', ['might', 'could']]];
skill('english', 5, 'modal', 'Modal verbs', () => { const [s, a, w] = pick(MOD); return { ...Q('Which word fits best?', a, w, 'Modal verbs show how certain or necessary something is: “will” is certain, “must” is necessary, “might” and “could” are possible.'), visual: line(s) }; }, 1);
const SYN = [['happy', 'cheerful'], ['big', 'enormous'], ['brave', 'courageous'], ['quick', 'rapid'], ['angry', 'furious'], ['tired', 'exhausted'], ['clever', 'intelligent'], ['scared', 'terrified'], ['small', 'tiny'], ['cold', 'freezing'], ['look', 'glance'], ['say', 'announce'], ['walk', 'stroll'], ['funny', 'hilarious'], ['quiet', 'silent'], ['old', 'ancient'], ['rich', 'wealthy'], ['sad', 'miserable'], ['begin', 'commence'], ['end', 'finish'], ['shut', 'close'], ['strange', 'peculiar'], ['shout', 'yell'], ['pretty', 'lovely'], ['hard', 'difficult']];
const ANT = [['ancient', 'modern'], ['generous', 'selfish'], ['expand', 'shrink'], ['victory', 'defeat'], ['rare', 'common'], ['shallow', 'deep'], ['brave', 'cowardly'], ['arrive', 'depart'], ['ancient', 'new'], ['permanent', 'temporary'], ['increase', 'decrease'], ['polite', 'rude'], ['include', 'exclude'], ['hero', 'villain'], ['transparent', 'opaque'], ['accept', 'refuse'], ['visible', 'hidden'], ['minimum', 'maximum'], ['early', 'late'], ['noisy', 'silent'], ['smooth', 'rough'], ['success', 'failure']];
skill('english', 5, 'syn', 'Synonyms and antonyms', () => {
  const syn = Math.random() < 0.5, [w, a] = pick(syn ? SYN : ANT), others = shuffle((syn ? SYN : ANT).filter(x => x[0] !== w && x[1] !== a).map(x => x[1])).slice(0, 3);
  return Q(`Which word means ${syn ? 'the same as' : 'the opposite of'} “${w}”?`, a, others, `“${a}” means ${syn ? 'the same as' : 'the opposite of'} “${w}”.`);
}, 1.2);
const ACT = [['The dog', 'chased', 'the ball', 'was chased'], ['The children', 'ate', 'the cake', 'was eaten'], ['Grandma', 'wrote', 'the letter', 'was written'], ['The wind', 'broke', 'the window', 'was broken'], ['A cat', 'caught', 'the mouse', 'was caught'], ['The class', 'painted', 'the mural', 'was painted'], ['Our team', 'won', 'the cup', 'was won'], ['The chef', 'cooked', 'the dinner', 'was cooked'], ['The storm', 'damaged', 'the roof', 'was damaged'], ['Leo', 'built', 'the model', 'was built'], ['The farmer', 'grew', 'the carrots', 'were grown'], ['The police', 'found', 'the wallet', 'was found']];
skill('english', 6, 'passive', 'Active and passive', () => {
  const [sub, v, obj, pass] = pick(ACT), active = Math.random() < 0.5, s = active ? `${sub} ${v} ${obj}.` : `${cap(obj)} ${pass} by ${sub[0].toLowerCase() + sub.slice(1)}.`.replace(/by ([a-z])/, (m, c) => 'by ' + c).replace(/by leo/i, 'by Leo').replace(/by grandma/i, 'by Grandma');
  return { ...Q('Is this sentence active or passive?', active ? 'Active' : 'Passive', [active ? 'Passive' : 'Active'], 'In an active sentence the subject does the action. In a passive one, the action is done to the subject, often “by” someone.'), visual: line(s) };
}, 1);
const FORMAL = [['We regret to inform you that the event is cancelled.', 'Formal'], ["Sorry, the party's off!", 'Informal'], ['Please ensure all forms are returned by Friday.', 'Formal'], ['Gonna be late, see ya!', 'Informal'], ['Pupils are requested to arrive punctually.', 'Formal'], ['Fancy coming round later?', 'Informal'], ['I am writing to complain about the service.', 'Formal'], ['That film was totally awesome!', 'Informal'], ['Visitors must sign in at reception.', 'Formal'], ["Can't wait to see you lot!", 'Informal'], ['Thank you for your prompt reply.', 'Formal'], ['Grab your stuff, we’re off!', 'Informal'], ['Mobile phones must be switched off.', 'Formal'], ['Cheers for the present, mate!', 'Informal']];
skill('english', 6, 'formal', 'Formal and informal', () => { const [s, a] = pick(FORMAL); return { ...Q('Is this formal or informal?', a, [a === 'Formal' ? 'Informal' : 'Formal'], 'Formal writing is polite and serious, for letters and reports. Informal writing is chatty, for friends.'), visual: line(s) }; }, 1);
const LISTS = [['I packed three things', ['a torch', 'a map', 'a sandwich']], ['We need four ingredients', ['flour', 'eggs', 'milk', 'sugar']], ['There are three primary colours', ['red', 'yellow', 'blue']], ['I have two pets', ['a dog', 'a hamster']], ['Bring the following', ['a pencil', 'a ruler', 'a rubber']]];
const PAIRS = [['It was raining', 'we stayed inside'], ['The bell rang', 'everyone lined up'], ['Ali loves football', 'his sister prefers tennis'], ['The sun set', 'the stars appeared'], ['I was hungry', 'there was no food left']];
skill('english', 6, 'punct', 'Colons, semi-colons and brackets', () => {
  const k = ri(0, 2);
  if (k === 0) { const [intro, items] = pick(LISTS), list = items.length > 2 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items.join(' and '); return Q('Which sentence is punctuated correctly?', `${intro}: ${list}.`, [`${intro}; ${list}.`, `${intro}, ${list}:`, `${intro} ${list}:.`.replace(':.', '.')], 'A colon introduces a list after a complete sentence.'); }
  if (k === 1) { const [a, b] = pick(PAIRS); return Q('Which sentence is punctuated correctly?', `${a}; ${b}.`, [`${a}: ${b};`, `${a} ${b};`, `${a}; ${b};`], 'A semi-colon joins two closely linked sentences.'); }
  const n = pick(NAMES), extra = pick(['who lives in Leeds', 'my best friend', 'aged nine', 'the team captain']); return Q('Which sentence is punctuated correctly?', `${n} (${extra}) is coming to tea.`, [`${n} (${extra} is coming) to tea.`, `(${n} ${extra}) is coming to tea.`, `${n} ${extra}) is coming to tea.`], 'Brackets go round extra information, which could be taken out.');
}, 1);

/* ---------- rhymes for the youngest ---------- */
const RHY = [['cat', 'hat', 'mat', 'bat', 'rat', 'sat'], ['dog', 'log', 'frog', 'fog', 'jog'], ['sun', 'run', 'bun', 'fun', 'one'], ['pig', 'wig', 'dig', 'big', 'fig'], ['bed', 'red', 'fed', 'shed', 'ted'], ['hen', 'pen', 'ten', 'men', 'den'], ['cake', 'lake', 'snake', 'bake', 'make'], ['tree', 'bee', 'see', 'three', 'free'], ['star', 'car', 'jar', 'far'], ['moon', 'spoon', 'soon', 'noon'], ['boat', 'coat', 'goat', 'float'], ['king', 'ring', 'sing', 'wing', 'swing'], ['bell', 'shell', 'well', 'smell'], ['light', 'night', 'kite', 'bite'], ['play', 'day', 'say', 'tray', 'hay'], ['sock', 'rock', 'clock', 'lock']];
for (const y of [0, 1]) skill('english', y, 'rhyme', 'Rhyming words', () => {
  const g = pick(RHY), w = pick(g), right = pick(g.filter(x => x !== w)), wrong = shuffle(RHY.filter(x => x !== g).map(x => pick(x))).slice(0, 2);
  return Q(`Which word rhymes with “${w}”?`, right, wrong, `“${w}” and “${right}” rhyme: they end with the same sound.`);
}, y === 0 ? 1 : 0.6);

/* ---------- made-up stories with questions, at every level ---------- */
const PLACES2 = [['the beach', 'built a sandcastle', ['crabs', 'seagulls', 'shells']], ['the farm', 'fed the lambs', ['cows', 'chickens', 'pigs']], ['the zoo', 'watched the lions', ['penguins', 'monkeys', 'zebras']], ['the park', 'flew a kite', ['ducks', 'squirrels', 'dogs']], ['the woods', 'found a den', ['deer', 'rabbits', 'owls']], ['the aquarium', 'touched a starfish', ['sharks', 'turtles', 'jellyfish']], ['the market', 'bought some apples', ['stalls', 'buskers', 'pigeons']], ['the museum', 'saw a dinosaur skeleton', ['statues', 'paintings', 'mummies']]];
const WITH = ['Gran', 'Dad', 'Mum', 'Uncle Raj', 'Aunt Bea', 'a friend from school', 'Grandpa', 'their cousin'], BRING = ['a red bucket', 'a picnic', 'a camera', 'a blue umbrella', 'some sandwiches', 'a football', 'a notebook', 'a bag of grapes'], FEEL = [['tired but happy', 'happy'], ['excited', 'excited'], ['a little scared', 'scared'], ['proud', 'proud']];
for (const y of [1, 2, 3, 4, 5, 6]) skill('english', y, 'tale', 'Reading a story', () => {
  const n = pick(NAMES), [place, did, seen] = pick(PLACES2), who = pick(WITH), took = pick(BRING), k = ri(2, y <= 2 ? 6 : 12), animal = pick(seen), [feel, feelWord] = pick(FEEL), day = pick(['On Saturday', 'Last Sunday', 'One sunny morning', 'During the holidays', 'After school on Friday']);
  const text = `${day}, ${n} went to ${place} with ${who}. ${n} took ${took}. At ${place} they ${did} and counted ${k} ${animal}. ${y >= 3 ? `On the way home, ${n} felt ${feel}.` : ''}`.trim();
  const qs = [['Who did ' + n + ' go with?', who, shuffle(WITH.filter(x => x !== who)).slice(0, 2)], ['What did ' + n + ' take?', took, shuffle(BRING.filter(x => x !== took)).slice(0, 2)], [`How many ${animal} did they count?`, String(k), [String(k + 1), String(Math.max(1, k - 2))]], ['Where did ' + n + ' go?', place, shuffle(PLACES2.filter(p => p[0] !== place).map(p => p[0])).slice(0, 2)]];
  if (y >= 3) qs.push([`How did ${n} feel on the way home?`, cap(feelWord), shuffle(FEEL.map(f => cap(f[1])).filter(f => f !== cap(feelWord))).slice(0, 2)]);
  const [q, a, w] = pick(qs);
  return { prompt: q, visual: `<article class="story"><p>${text}</p></article>`, kind: 'choice', options: options(a, w), answer: a, explain: 'Look back at the story to find the answer.', wide: true };
}, 1.3);
/* more bank entries (variety) */
MOD.push(['You ___ brush your teeth twice a day.', 'should', ['might', 'could']], ['Look at those dark clouds. It ___ rain soon.', 'will', ['should', 'mustn’t']], ['You ___ run near the pool. It is dangerous.', 'mustn’t', ['might', 'could']], ['I ___ come to your party, but I need to ask Mum.', 'might', ['must', 'will']], ['Passengers ___ show their tickets to the inspector.', 'must', ['might', 'could']], ['With more practice, you ___ win the race next year.', 'could', ['must', 'shall']], ['We ___ be quiet in the library.', 'should', ['might', 'could']], ['It is sunny, so we ___ have a picnic.', 'can', ['must', 'mustn’t']], ['That ___ be the postman at the door.', 'might', ['must not', 'shall']], ['Drivers ___ stop at a red light.', 'must', ['might', 'could']], ['If you hurry, you ___ catch the bus.', 'could', ['must', 'shall']], ['I am sure she ___ love this present.', 'will', ['might not', 'mustn’t']]);
STD.push(['They were playing outside.', 'They was playing outside.'], ['I have eaten my lunch.', 'I have ate my lunch.'], ['She doesn’t like peas.', 'She don’t like peas.'], ['We saw a fox in the garden.', 'We seen a fox in the garden.'], ['He did it by himself.', 'He done it by hisself.'], ['Those are my shoes.', 'Them are my shoes.'], ['I haven’t got any sweets.', 'I haven’t got no sweets.'], ['You were right.', 'You was right.'], ['We have been to the beach.', 'We have went to the beach.'], ['She ran quickly.', 'She ran quick.'], ['He is better at maths than me.', 'He is more better at maths than me.'], ['I wrote a story.', 'I writ a story.'], ['There were lots of people.', 'There was lots of people.'], ['Give me those books.', 'Give me them books.'], ['I am not going.', 'I ain’t going.'], ['We should have left earlier.', 'We should of left earlier.']);
FORMAL.push(['Thank you for your kind invitation, which I am delighted to accept.', 'Formal'], ['Cheers for the invite, I’m in!', 'Informal'], ['Visitors must sign in at reception on arrival.', 'Formal'], ['Just pop in and say hi when you get here.', 'Informal'], ['I am writing to complain about the condition of the park.', 'Formal'], ['The park is a total mess, honestly.', 'Informal'], ['Please find attached the information you requested.', 'Formal'], ['Here’s the stuff you wanted!', 'Informal'], ['We would be grateful if you could reply by Monday.', 'Formal'], ['Let me know by Monday, yeah?', 'Informal'], ['The museum will be closed for refurbishment until further notice.', 'Formal'], ['The museum’s shut for a bit, sorry!', 'Informal'], ['I would like to apologise for the inconvenience caused.', 'Formal'], ['Oops, my bad!', 'Informal'], ['Applicants should submit their forms before the deadline.', 'Formal'], ['Get your forms in before it’s too late!', 'Informal']);
ACT.push(['The storm', 'damaged', 'the roof', 'was damaged'], ['The chef', 'cooked', 'the dinner', 'was cooked'], ['The team', 'won', 'the trophy', 'was won'], ['The builders', 'built', 'the bridge', 'was built'], ['The cat', 'caught', 'the mouse', 'was caught'], ['The wind', 'blew', 'the leaves', 'were blown'], ['The teacher', 'marked', 'the tests', 'were marked'], ['The firefighters', 'rescued', 'the kitten', 'was rescued'], ['The children', 'painted', 'the mural', 'was painted'], ['The police', 'stopped', 'the car', 'was stopped'], ['The farmer', 'milked', 'the cows', 'were milked'], ['The postman', 'delivered', 'the parcel', 'was delivered']);
if (Array.isArray(PL1)) PL1.push(['bed', 'beds'], ['car', 'cars'], ['frog', 'frogs'], ['duck', 'ducks'], ['bag', 'bags'], ['bell', 'bells'], ['ship', 'ships'], ['cake', 'cakes'], ['match', 'matches'], ['class', 'classes'], ['peach', 'peaches'], ['torch', 'torches'], ['kiss', 'kisses'], ['coach', 'coaches'], ['beach', 'beaches'], ['bush', 'bushes'], ['six', 'sixes'], ['crash', 'crashes'], ['patch', 'patches'], ['star', 'stars'], ['tent', 'tents'], ['drum', 'drums']);
if (Array.isArray(PL3)) PL3.push(['fly', 'flies'], ['story', 'stories'], ['puppy', 'puppies'], ['berry', 'berries'], ['shelf', 'shelves'], ['calf', 'calves'], ['thief', 'thieves'], ['life', 'lives'], ['ox', 'oxen'], ['deer', 'deer'], ['echo', 'echoes'], ['volcano', 'volcanoes'], ['monkey', 'monkeys'], ['donkey', 'donkeys'], ['chimney', 'chimneys'], ['cherry', 'cherries'], ['family', 'families'], ['scarf', 'scarves']);

})();
