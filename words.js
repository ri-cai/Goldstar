// Gold Star: Word problems. A story engine: names, places, items, comparisons and calculations are all mixed,
// so the same question almost never comes round twice. Every answer is a whole number or exact money.
CURRICULUM.words = [[], [], [], [], [], [], []];
const KIDNAMES = 'Sarah:f Tom:m Aisha:f Leo:m Maya:f Ben:m Priya:f Sam:m Zara:f Ollie:m Chloe:f Kofi:m Mia:f Noah:m Amelia:f Jack:m Isla:f Harry:m Ava:f Oscar:m Freya:f Arjun:m Fatima:f Lucas:m Ruby:f Yusuf:m Grace:f Ethan:m Sofia:f Ibrahim:m Lily:f Theo:m Hannah:f Daniel:m Ella:f Mohammed:m Poppy:f Jacob:m Eva:f Alfie:m Layla:f George:m Nia:f Rohan:m Erin:f Kai:m Ivy:f Max:m Leah:f Felix:m Rosa:f Hugo:m Anya:f Dev:m Esme:f Finn:m Hana:f Luca:m Maryam:f Reggie:m'.split(' ').map(x => x.split(':'));
const kidP = () => { const [n, g] = pick(KIDNAMES); return { n, he: g === 'f' ? 'she' : 'he', He: g === 'f' ? 'She' : 'He', him: g === 'f' ? 'her' : 'him', his: g === 'f' ? 'her' : 'his' }; };
const twoKids = () => { const a = kidP(); let b = kidP(); while (b.n === a.n) b = kidP(); return [a, b]; };
const Cap = s => s[0].toUpperCase() + s.slice(1);
const gbp = p => `£${(p / 100).toFixed(2)}`;
const N = fmt;
const num = (q, a, steps, unit) => ({ prompt: q, kind: 'number', answer: a, unit, explain: steps, wide: true });
const pickN = (q, a, wrongs, steps) => ({ prompt: q, kind: 'choice', options: options(a, wrongs), answer: a, explain: steps, wide: true });
const SIZE = [[2, 6], [5, 14], [12, 70], [110, 700], [1100, 6500], [12000, 90000], [100000, 900000]];   // the first amount in a story, by year
const sizeOf = y => ri(SIZE[y][0], SIZE[y][1]);
const again = (y, id) => CURRICULUM.words[y].find(s => s.id.endsWith('.' + id)).gen();   // try a fresh one
function words(years, id, name, gen, weight = 1) { for (const y of years) skill('words', y, id, name, () => gen(y), weight); }
const ALLY = [0, 1, 2, 3, 4, 5, 6];

/* ---------- comparing two amounts (e.g. fiction and non-fiction books) ---------- */
const PLACES = [
  ['A bookshop', 'has', 'fiction books', 'non-fiction books', 'books'], ['A library', 'has', 'picture books', 'chapter books', 'books'], ['A farm', 'has', 'sheep', 'cows', 'animals'],
  ['A garden centre', 'has', 'roses', 'tulips', 'flowers'], ['A toy shop', 'has', 'teddy bears', 'toy cars', 'toys'], ['A school', 'has', 'girls', 'boys', 'pupils'],
  ['An aquarium', 'has', 'goldfish', 'clownfish', 'fish'], ['An orchard', 'has', 'apple trees', 'pear trees', 'trees'], ['A car park', 'has', 'red cars', 'blue cars', 'cars'],
  ['A sweet shop', 'has', 'lollies', 'chocolate bars', 'sweets'], ['A football stadium', 'has', 'home fans', 'away fans', 'fans'], ['A museum', 'has', 'paintings', 'sculptures', 'works of art'],
  ['A supermarket', 'has', 'bottles of water', 'cartons of juice', 'drinks'], ['A craft shop', 'has', 'red beads', 'blue beads', 'beads'], ['A wildlife park', 'has', 'ducks', 'geese', 'birds'],
  ['A cinema', 'sold', 'adult tickets', 'child tickets', 'tickets'], ['A music shop', 'has', 'guitars', 'keyboards', 'instruments'], ['A forest', 'has', 'oak trees', 'beech trees', 'trees'],
  ['A bakery', 'baked', 'bread rolls', 'cupcakes', 'things'], ['A charity shop', 'has', 'jumpers', 'T-shirts', 'clothes'], ['A sports shop', 'has', 'footballs', 'tennis balls', 'balls'],
  ['A pet shop', 'sold', 'goldfish', 'hamsters', 'pets'], ['A zoo', 'has', 'penguins', 'flamingos', 'birds'], ['A stationery shop', 'has', 'pencils', 'pens', 'writing tools'],
];
const BIG_PLACES = [   // settings where very big numbers make sense
  ['A warehouse', 'has', 'small boxes', 'large boxes', 'boxes'], ['A brick factory', 'made', 'red bricks', 'grey bricks', 'bricks'], ['A city', 'has', 'cars', 'bicycles', 'vehicles'],
  ['A library service', 'has', 'fiction books', 'non-fiction books', 'books'], ['A national forest', 'has', 'oak trees', 'pine trees', 'trees'], ['A music festival', 'sold', 'weekend tickets', 'day tickets', 'tickets'],
  ['A car factory', 'made', 'cars', 'vans', 'vehicles'], ['A seed company', 'sold', 'packets of carrot seeds', 'packets of pea seeds', 'packets'], ['A bottling plant', 'filled', 'bottles of water', 'bottles of lemonade', 'bottles'],
  ['A wildlife survey', 'counted', 'sparrows', 'starlings', 'birds'], ['A theme park', 'sold', 'adult tickets', 'child tickets', 'tickets'], ['A recycling centre', 'collected', 'plastic bottles', 'glass jars', 'items']];
const placeFor = y => (y >= 5 ? pick(BIG_PLACES) : pick(PLACES));
const PAST_VERB = { sold: 'sell', baked: 'bake', made: 'make', filled: 'fill', counted: 'count', collected: 'collect' };
const askAll = p => (p[1] === 'has' ? `How many ${p[4]} are there altogether?` : `How many ${p[4]} did it ${PAST_VERB[p[1]]} altogether?`);
const askB = p => (p[1] === 'has' ? `How many ${p[3]} are there?` : `How many ${p[3]} did it ${PAST_VERB[p[1]]}?`);
function relation(y, A) {   // how the second amount compares with the first
  const kinds = y <= 1 ? ['more', 'fewer'] : y === 2 ? ['more', 'fewer', 'twice', 'half'] : y === 3 ? ['more', 'fewer', 'twice', 'half', 'times'] : y === 4 ? ['more', 'fewer', 'times', 'half', 'quarter'] : ['more', 'fewer', 'times', 'half', 'quarter', 'pct'];
  for (let t = 0; t < 30; t++) {
    const k = pick(kinds);
    if (k === 'more') { const d = y <= 1 ? ri(1, 6) : ri(Math.ceil(A / 10), A); if (y <= 1 && A + d > 20) continue; return { B: A + d, text: v => `It ${v} ${N(d)} more`, how: `${N(A)} + ${N(d)} = ${N(A + d)}` }; }
    if (k === 'fewer') { if (A < 3) continue; const d = ri(1, A - 1); return { B: A - d, text: v => `It ${v} ${N(d)} fewer`, how: `${N(A)} − ${N(d)} = ${N(A - d)}` }; }
    if (k === 'twice') return { B: 2 * A, text: v => `It ${v} twice as many`, how: `2 × ${N(A)} = ${N(2 * A)}`, as: true };
    if (k === 'times') { const m = ri(3, y >= 5 ? 9 : 5); return { B: m * A, text: v => `It ${v} ${m} times as many`, how: `${m} × ${N(A)} = ${N(m * A)}`, as: true }; }
    if (k === 'half' && A % 2 === 0) return { B: A / 2, text: v => `It ${v} half as many`, how: `${N(A)} ÷ 2 = ${N(A / 2)}`, as: true };
    if (k === 'quarter' && A % 4 === 0) return { B: A / 4, text: v => `It ${v} a quarter as many`, how: `${N(A)} ÷ 4 = ${N(A / 4)}`, as: true };
    if (k === 'pct') { const p = pick([10, 20, 25, 50]); if ((A * p) % 100) continue; return { B: A + (A * p) / 100, text: v => `It ${v} ${p}% more`, how: `${p}% of ${N(A)} is ${N((A * p) / 100)}, so ${N(A)} + ${N((A * p) / 100)} = ${N(A + (A * p) / 100)}` }; }
  }
  return { B: A + 1, text: v => `It ${v} 1 more`, how: `${N(A)} + 1 = ${N(A + 1)}` };
}
words([1, 2, 3, 4, 5, 6], 'compare', 'Comparing amounts', y => {
  const p = placeFor(y); let A = y <= 1 ? ri(4, 12) : sizeOf(y); if (y >= 2 && Math.random() < 0.5) A -= A % 4;
  const r = relation(y, A), v = p[1], intro = `${p[0]} ${v} ${N(A)} ${p[2]}. ${r.text(v)} ${p[3]} ${r.as ? 'as' : 'than'} ${p[2]}.`;
  return Math.random() < 0.6
    ? num(`${intro} ${askAll(p)}`, A + r.B, `${Cap(p[3])}: ${r.how}. Altogether: ${N(A)} + ${N(r.B)} = ${N(A + r.B)}.`)
    : num(`${intro} ${askB(p)}`, r.B, `${Cap(p[3])}: ${r.how}.`);
}, 1.6);

/* ---------- a chain of three ---------- */
const COLLECT = [['cans for recycling', 'cans'], ['tokens', 'tokens'], ['house points', 'house points'], ['conkers', 'conkers'], ['stickers', 'stickers'], ['leaves for a project', 'leaves'], ['books for a book sale', 'books'], ['tins for the food bank', 'tins'], ['bottle tops', 'bottle tops']];
const TEAMS = [['Class 3', 'Class 4', 'Class 5'], ['the Red team', 'the Blue team', 'the Green team'], ['Oak class', 'Ash class', 'Elm class'], ['the Lions', 'the Tigers', 'the Bears'], ['Year 4', 'Year 5', 'Year 6']];
const TOWNS = [['Northbridge', 'Southfield', 'Eastbury'], ['Kingsford', 'Millbrook', 'Ashton'], ['Riverside', 'Hillcrest', 'Oakdale'], ['Westwood', 'Brightwater', 'Stoneleigh']];
const BIG_COLLECT = [['pounds for charity', 'pounds'], ['plastic bottles for recycling', 'bottles'], ['signatures for a petition', 'signatures'], ['books for a book bank', 'books'], ['tins for food banks', 'tins']];
words([3, 4, 5, 6], 'chain', 'Three-step comparisons', y => {
  const [a, b, c] = y >= 5 ? pick(TOWNS) : pick(TEAMS), [what, unit] = y >= 5 ? pick(BIG_COLLECT) : pick(COLLECT);
  let A = sizeOf(y); A = Math.max(8, A - (A % 4));
  const d = ri(Math.ceil(A / 8), Math.ceil(A / 2)), B = A + d, halfOk = B % 2 === 0, C = halfOk ? B / 2 : 2 * B;
  const intro = `${Cap(a)} collected ${N(A)} ${what}. ${Cap(b)} collected ${N(d)} more than ${a}. ${Cap(c)} collected ${halfOk ? 'half as many as' : 'twice as many as'} ${b}.`;
  const cStep = `${Cap(c)}: ${halfOk ? `${N(B)} ÷ 2` : `2 × ${N(B)}`} = ${N(C)}.`;
  return y >= 5 && Math.random() < 0.5
    ? num(`${intro} How many ${unit} did they collect altogether?`, A + B + C, `${Cap(b)}: ${N(A)} + ${N(d)} = ${N(B)}. ${cStep} Total: ${N(A)} + ${N(B)} + ${N(C)} = ${N(A + B + C)}.`)
    : num(`${intro} How many ${unit} did ${c} collect?`, C, `${Cap(b)}: ${N(A)} + ${N(d)} = ${N(B)}. ${cStep}`);
}, 1.3);

/* ---------- fractions of a total ---------- */
const GROUPS = [['animals on a farm', 'are sheep', 'are cows', 'are pigs'], ['books in a library', 'are storybooks', 'are comics', 'are atlases'], ['cars in a car park', 'are red', 'are black', 'are silver'],
  ['flowers in a garden', 'are roses', 'are daisies', 'are tulips'], ['pupils in a school', 'walk to school', 'come by car', 'come by bus'], ['sweets in a jar', 'are red', 'are green', 'are yellow'], ['fish in a pond', 'are goldfish', 'are carp', 'are minnows']];
const BIG_GROUPS = [['fans at a football match', 'support the home team', 'support the away team', 'support neither team'], ['trees in a forest', 'are oaks', 'are birches', 'are pines'], ['visitors to a museum', 'are children', 'are students', 'are adults'], ['people at a concert', 'are under 18', 'are aged 18 to 30', 'are over 30'], ['books in a city library', 'are novels', 'are reference books', 'are picture books']];
words([3, 4, 5, 6], 'fraction', 'Fractions of a total', y => {
  const g = y >= 5 ? pick(BIG_GROUPS) : pick(GROUPS);
  if (y <= 4) {
    const b = pick(y === 3 ? [2, 3, 4, 5] : [3, 4, 5, 6, 8, 10]), a = y === 3 ? 1 : ri(1, b - 1), T = b * ri(y === 3 ? 8 : 30, y === 3 ? 60 : 300), part = (T / b) * a;
    return num(`There are ${N(T)} ${g[0]}. ${a}/${b} of them ${g[1]} and the rest ${g[3]}. How many ${g[3]}?`, T - part, `${a}/${b} of ${N(T)} is ${N(T)} ÷ ${b}${a > 1 ? ` × ${a}` : ''} = ${N(part)}. The rest: ${N(T)} − ${N(part)} = ${N(T - part)}.`);
  }
  const [f1, f2] = shuffle([[1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [2, 5], [3, 10], [1, 10]]).slice(0, 2);
  if (f1[0] / f1[1] + f2[0] / f2[1] >= 0.95) return again(y, 'fraction');
  const L = (f1[1] * f2[1]) / gcd(f1[1], f2[1]), T = L * ri(y === 5 ? 10 : 40, y === 5 ? 90 : 400), x = (T / f1[1]) * f1[0], z = (T / f2[1]) * f2[0];
  return num(`There are ${N(T)} ${g[0]}. ${f1[0]}/${f1[1]} ${g[1]}, ${f2[0]}/${f2[1]} ${g[2]} and the rest ${g[3]}. How many ${g[3]}?`, T - x - z, `${f1[0]}/${f1[1]} of ${N(T)} = ${N(x)}. ${f2[0]}/${f2[1]} of ${N(T)} = ${N(z)}. The rest: ${N(T)} − ${N(x)} − ${N(z)} = ${N(T - x - z)}.`);
}, 1.2);

/* ---------- selling and restocking ---------- */
const BIG_STOCK = [['A warehouse', 'parcels', 'gets a delivery of'], ['A distribution centre', 'boxes', 'gets a delivery of'], ['A bottling plant', 'bottles', 'fills'], ['A paper mill', 'rolls of paper', 'makes'], ['A seed company', 'seed packets', 'packs']];
const STOCK = [['A bakery', 'cakes', 'bakes'], ['A café', 'sandwiches', 'makes'], ['A shop', 'comics', 'gets a delivery of'], ['A garden centre', 'plants', 'grows'], ['A toy shop', 'yo-yos', 'gets a delivery of'], ['A market stall', 'apples', 'picks'], ['A bookshop', 'books', 'gets a delivery of'], ['A juice bar', 'smoothies', 'makes'], ['A florist', 'roses', 'gets a delivery of'], ['A pizza van', 'pizzas', 'makes']];
words([1, 2, 3, 4, 5, 6], 'stock', 'Selling and restocking', y => {
  const [who, thing, refill] = y >= 5 ? pick(BIG_STOCK) : pick(STOCK), S = y <= 1 ? ri(10, 18) : sizeOf(y) + ri(0, Math.ceil(sizeOf(y) / 2));
  const s1 = ri(1, Math.max(1, Math.floor(S / (y <= 1 ? 3 : 4)))), s2 = y >= 3 ? ri(1, Math.max(1, Math.floor((S - s1) / 3))) : 0, d = ri(1, y <= 1 ? 6 : Math.max(2, Math.floor(S / 3))), now = S - s1 - s2 + d;
  if (y <= 1 && now > 20) return again(y, 'stock');
  return num(`${who} has ${N(S)} ${thing}. ${s2 ? `It sells ${N(s1)} in the morning and ${N(s2)} in the afternoon.` : `It sells ${N(s1)}.`} Then it ${refill} ${N(d)} more. How many ${thing} does it have now?`, now, `${N(S)} − ${N(s1)}${s2 ? ` − ${N(s2)}` : ''} = ${N(S - s1 - s2)}, then + ${N(d)} = ${N(now)}.`);
}, 1.3);

/* ---------- sharing and grouping ---------- */
const SHARE = [['grapes', 'friends', 1], ['stickers', 'children', 1], ['marbles', 'bags', 0], ['biscuits', 'plates', 0], ['pencils', 'pots', 0], ['books', 'shelves', 0], ['cards', 'players', 1], ['seeds', 'pots', 0], ['sweets', 'party bags', 0], ['coins', 'piggy banks', 0]];
const BOXES = [['eggs', 'boxes', 6], ['cakes', 'tins', 8], ['pens', 'packs', 10], ['children', 'minibuses', 12], ['chairs', 'rows', 9], ['tennis balls', 'tubes', 4], ['cupcakes', 'trays', 12], ['crayons', 'packs', 8], ['people', 'cars', 5], ['plants', 'trays', 6]];
words(ALLY, 'share', 'Sharing and grouping', y => {
  if (y <= 3) {
    const [thing, into, people] = pick(SHARE), k = y === 0 ? 2 : pick(y === 1 ? [2, 4] : y === 2 ? [2, 5, 10] : [3, 4, 8]), each = y === 0 ? ri(1, 5) : ri(2, y === 1 ? 5 : 12), T = k * each;
    const prompt = `${N(T)} ${thing} are shared equally between ${k} ${into}. ${people ? `How many ${thing} does each get?` : `How many ${thing} go in each?`}`, explain = `${N(T)} ÷ ${k} = ${each}.`;
    return y <= 1 ? { ...pickN(prompt, each, near(each, [1, 2], 1).concat([T, k]), explain), visual: y === 0 ? objs(pick(THINGS)[0], T) : undefined } : num(prompt, each, explain);
  }
  const [thing, box, k] = pick(BOXES), q = ri(y === 4 ? 6 : 20, y === 4 ? 40 : 300), r = ri(1, k - 1), T = k * q + r, form = ri(0, 2);
  if (form === 0) return num(`There are ${N(T)} ${thing}. Each of the ${box} holds ${k}. How many ${box} are needed for all of them?`, q + 1, `${N(T)} ÷ ${k} = ${N(q)} remainder ${r}. The last ${r} still need${r === 1 ? 's' : ''} one more, so ${N(q + 1)}.`);
  if (form === 1) return num(`There are ${N(T)} ${thing}. They are put into ${box} of ${k}. How many full ${box} are there?`, q, `${N(T)} ÷ ${k} = ${N(q)} remainder ${r}, so ${N(q)} full ${box}.`);
  return num(`There are ${N(T)} ${thing}. They are put into ${box} of ${k}. How many ${thing} are left over?`, r, `${N(T)} ÷ ${k} = ${N(q)} remainder ${r}, so ${r} left over.`);
}, 1.3);

/* ---------- rates ---------- */
const RATES = [['A machine makes', 'make', 'toys', 'every hour', 'hours'], ['A printer prints', 'print', 'pages', 'every minute', 'minutes'], ['A hen lays', 'lay', 'eggs', 'every week', 'weeks'], ['A baker makes', 'make', 'loaves', 'every hour', 'hours'],
  ['A tap drips', 'drip', 'drops', 'every minute', 'minutes'], ['A farmer plants', 'plant', 'trees', 'every day', 'days'], ['A factory packs', 'pack', 'boxes', 'every hour', 'hours'], ['A reader reads', 'read', 'pages', 'every day', 'days']];
words([2, 3, 4, 5, 6], 'rate', 'Rates', y => {
  const [does, verb, thing, per, unit] = pick(RATES), r = y === 2 ? pick([2, 5, 10]) : y === 3 ? pick([3, 4, 8, 6]) : ri(6, y >= 5 ? 75 : 25), t = ri(3, y >= 5 ? 24 : 12);
  return Math.random() < 0.5
    ? num(`${does} ${r} ${thing} ${per}. How many ${thing} in ${t} ${unit}?`, r * t, `${r} × ${t} = ${N(r * t)}.`)
    : num(`${does} ${r} ${thing} ${per}. How many ${unit} will it take to ${verb} ${N(r * t)} ${thing}?`, t, `${N(r * t)} ÷ ${r} = ${t}.`, unit);
}, 1.1);

/* ---------- spending money ---------- */
const PRICED = [['comic', 'comics', 120, 350], ['notebook', 'notebooks', 85, 260], ['cap', 'caps', 450, 1200], ['puzzle book', 'puzzle books', 199, 499], ['football', 'footballs', 600, 1500], ['pack of pens', 'packs of pens', 150, 425],
  ['T-shirt', 'T-shirts', 500, 1400], ['toy car', 'toy cars', 250, 899], ['sandwich', 'sandwiches', 220, 450], ['smoothie', 'smoothies', 180, 375], ['cinema ticket', 'cinema tickets', 650, 1150], ['board game', 'board games', 1200, 2500],
  ['hairband', 'hairbands', 75, 220], ['keyring', 'keyrings', 99, 350], ['jigsaw', 'jigsaws', 499, 1299], ['water bottle', 'water bottles', 350, 899]];
words([2, 3, 4, 5, 6], 'budget', 'Spending money', y => {
  const P = kidP();
  if (y === 2) { const c = 5 * ri(2, 12), k = ri(2, 4); if (c * k >= 100) return again(2, 'budget'); return num(`${P.n} has £1. ${P.He} buys ${k} pencils that cost ${c}p each. How much money does ${P.he} have left?`, 100 - c * k, `${k} × ${c}p = ${c * k}p. 100p − ${c * k}p = ${100 - c * k}p.`, 'p'); }
  const [one, many, lo, hi] = pick(PRICED.filter(x => y >= 5 || x[3] <= 1500)), price = y === 3 ? 100 * ri(2, 9) : y === 4 ? 50 * ri(Math.ceil(lo / 50), Math.ceil(hi / 50)) : ri(lo, hi), k = ri(2, y === 3 ? 4 : 6);
  const other = y >= 4 ? pick(PRICED.filter(x => x[0] !== one)) : null, extra = other ? (y === 4 ? 50 * ri(2, 12) : ri(other[2], other[3])) : 0, cost = price * k + extra;
  const budget = [1000, 2000, 5000, 10000].find(v => v > cost + 50) || Math.ceil((cost + 100) / 1000) * 1000, show = p => (p % 100 ? gbp(p) : `£${p / 100}`);
  return num(`${P.n} has ${show(budget)}. ${P.He} buys ${k} ${many} at ${show(price)} each${other ? ` and a ${other[0]} for ${gbp(extra)}` : ''}. How much money does ${P.he} have left?`, round((budget - cost) / 100, 2), `${k} × ${gbp(price)} = ${gbp(price * k)}${other ? `, plus ${gbp(extra)} = ${gbp(cost)}` : ''}. ${gbp(budget)} − ${gbp(cost)} = ${gbp(budget - cost)}.`, '£');
}, 1.2);

/* ---------- working backwards ---------- */
const OWN = ['stickers', 'marbles', 'football cards', 'stamps', 'shells', 'beads', 'badges', 'comics'];
words([2, 3, 4, 5, 6], 'backwards', 'Working backwards', y => {
  const P = kidP(), thing = pick(OWN), left = ri(y === 2 ? 10 : 30, y === 2 ? 50 : y === 3 ? 400 : 2000);
  if (y >= 5 && Math.random() < 0.5) {
    const gave = ri(5, 60), before = left + gave, start = before * 2;
    return num(`${P.n} gives away half of ${P.his} ${thing}, then gives ${gave} more to ${pick(['a friend', 'a cousin', 'a neighbour'])}. Now ${P.he} has ${N(left)}. How many ${thing} did ${P.he} start with?`, start, `Work backwards: ${N(left)} + ${gave} = ${N(before)}. That was half, so double it: ${N(start)}.`);
  }
  const change = ri(y === 2 ? 5 : 20, y === 2 ? 40 : 300);
  return Math.random() < 0.5
    ? num(`After giving away ${N(change)} ${thing}, ${P.n} has ${N(left)} left. How many did ${P.he} have to start with?`, left + change, `Add back what ${P.he} gave away: ${N(left)} + ${N(change)} = ${N(left + change)}.`)
    : num(`${P.n} is given ${N(change)} ${thing} and now has ${N(left + change)}. How many did ${P.he} have before?`, left, `Take away what ${P.he} was given: ${N(left + change)} − ${N(change)} = ${N(left)}.`);
}, 1.1);

/* ---------- missing parts ---------- */
const CONTAINERS = [['boxes', 'pencils'], ['crates', 'apples'], ['bags', 'marbles'], ['jars', 'buttons'], ['shelves', 'books'], ['sacks', 'potatoes'], ['vans', 'parcels'], ['baskets', 'eggs']];
const BIG_CONTAINERS = [['lorries', 'parcels'], ['warehouses', 'boxes'], ['trains', 'tonnes of coal'], ['ships', 'containers of bananas'], ['libraries', 'books'], ['stadiums', 'seats']];
words([3, 4, 5, 6], 'missing', 'Missing amounts', y => {
  const [box, thing] = y >= 5 ? pick(BIG_CONTAINERS) : pick(CONTAINERS), k = y >= 5 ? 4 : 3, part = () => sizeOf(Math.max(2, y - 1)) + ri(0, 40), parts = Array.from({ length: k - 1 }, part), last = part(), T = parts.reduce((a, b) => a + b, 0) + last;
  const list = parts.map(N), listed = list.length === 2 ? list.join(' and ') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;
  return num(`${k === 3 ? 'Three' : 'Four'} ${box} hold ${N(T)} ${thing} altogether. ${k === 3 ? 'Two' : 'Three'} of them hold ${listed}. How many ${thing} are in the last one?`, last, `${list.join(' + ')} = ${N(T - last)}. ${N(T)} − ${N(T - last)} = ${N(last)}.`);
}, 1.1);

/* ---------- measures ---------- */
words([3, 4, 5, 6], 'measure', 'Measures in stories', y => {
  const P = kidP(), f = ri(0, 2);
  if (f === 0) { const m = y === 3 ? ri(2, 5) : round(ri(15, 60) / 10, 1), cut = 5 * ri(3, 18), cuts = y >= 5 ? ri(2, 3) : 1, total = Math.round(m * 100), left = total - cut * cuts; if (left <= 0) return again(y, 'measure'); return num(`A ribbon is ${m} m long. ${P.n} cuts off ${cuts > 1 ? `${cuts} pieces of ${cut} cm` : `${cut} cm`}. How much ribbon is left, in centimetres?`, left, `${m} m = ${total} cm. ${cuts > 1 ? `${cuts} × ${cut} = ${cut * cuts} cm cut off. ` : ''}${total} − ${cut * cuts} = ${left} cm.`, 'cm'); }
  if (f === 1) { const kg = y === 3 ? ri(1, 3) : round(ri(10, 50) / 10, 1), used = 50 * ri(2, 14), g = Math.round(kg * 1000); if (used >= g) return again(y, 'measure'); return num(`A bag holds ${kg} kg of flour. ${P.n} uses ${used} g to make bread. How many grams are left?`, g - used, `${kg} kg = ${N(g)} g. ${N(g)} − ${used} = ${N(g - used)} g.`, 'g'); }
  const l = y === 3 ? ri(1, 3) : pick([1.5, 2, 2.5, 3]), glass = pick([150, 200, 250, 300]), n = ri(2, 5), ml = l * 1000; if (glass * n >= ml) return again(y, 'measure');
  return num(`A jug holds ${l} litre${l === 1 ? '' : 's'} of juice. ${P.n} pours ${n} glasses of ${glass} ml. How many millilitres are left in the jug?`, ml - glass * n, `${l} litre${l === 1 ? '' : 's'} = ${N(ml)} ml. ${n} × ${glass} = ${N(glass * n)} ml poured. ${N(ml)} − ${N(glass * n)} = ${N(ml - glass * n)} ml.`, 'ml');
}, 1.1);

/* ---------- time ---------- */
const EVENTS = ['A film', 'A football match', 'A school play', 'A swimming lesson', 'A concert', 'A train journey', 'A birthday party', 'A science show'];
const hm = t => `${Math.floor(t / 60) % 12 || 12}:${String(t % 60).padStart(2, '0')}`;
words([2, 3, 4, 5, 6], 'time', 'Time in stories', y => {
  const ev = pick(EVENTS), st = 60 * ri(9, 18) + 5 * ri(0, 11), len = y === 2 ? 15 * ri(2, 8) : 5 * ri(8, 40), end = st + len;
  if (Math.random() < 0.5) return num(`${ev} starts at ${hm(st)} and finishes at ${hm(end)}. How many minutes does it last?`, len, `From ${hm(st)} to ${hm(end)} is ${len >= 60 ? `${Math.floor(len / 60)} hour${len >= 120 ? 's' : ''} ${len % 60} minutes, which is ` : ''}${len} minutes.`, 'minutes');
  const lenTxt = len >= 60 ? `${Math.floor(len / 60)} hour${len >= 120 ? 's' : ''}${len % 60 ? ` and ${len % 60} minutes` : ''}` : `${len} minutes`;
  return pickN(`${ev} starts at ${hm(st)} and lasts ${lenTxt}. What time does it finish?`, hm(end), [hm(end + 10), hm(end - 10), hm(end + 60), hm(st + (len % 60))], `${hm(st)} + ${lenTxt} = ${hm(end)}.`);
}, 1.1);

/* ---------- older years ---------- */
words([4, 5, 6], 'ages', 'Age puzzles', y => {
  const [A, B] = twoKids(), a = ri(4, 12), later = ri(2, 15);
  if (Math.random() < 0.5) {
    const [rel, lo, hi] = pick([['grandad', 55, 85], ['grandma', 55, 85], ['mum', 24, 50], ['dad', 24, 55], ['aunt', 20, 50], ['uncle', 20, 55]]), ks = [2, 3, 4, 5, 6, 7, 8, 9].filter(k => k * a >= lo && k * a <= hi);
    if (!ks.length) return again(y, 'ages');
    const k = pick(ks); return num(`${A.n} is ${a}. ${A.n}'s ${rel} is ${k} times as old. How old will ${A.n}'s ${rel} be in ${later} years?`, k * a + later, `${Cap(rel)} is ${k} × ${a} = ${k * a} now. In ${later} years: ${k * a + later}.`);
  }
  const b = a + ri(1, 5);
  return num(`${A.n} is ${a} and ${B.n} is ${b}. How old will they be altogether in ${later} years' time?`, a + b + 2 * later, `Each gets ${later} years older: ${a + later} + ${b + later} = ${a + b + 2 * later}.`);
}, 1);
words([5, 6], 'mean', 'Averages in stories', y => {
  const P = kidP(), k = ri(3, 5), m = ri(5, 30), vals = Array.from({ length: k - 1 }, () => ri(Math.max(1, m - 5), m + 5)), last = m * k - vals.reduce((a, b) => a + b, 0);
  if (last < 1) return again(y, 'mean');
  const all = shuffle([...vals, last]), what = pick(['points', 'goals', 'runs', 'stars', 'merits']), firsts = all.slice(0, -1);
  return y === 6 && Math.random() < 0.5
    ? num(`${P.n} wants a mean of ${m} ${what} over ${k} games. In the first ${k - 1} games ${P.he} scored ${firsts.join(', ')}. How many must ${P.he} score in the last game?`, all[k - 1], `A mean of ${m} over ${k} games is ${m * k} in total. ${m * k} − ${firsts.reduce((a, b) => a + b, 0)} = ${all[k - 1]}.`)
    : num(`${P.n} scored ${firsts.join(', ')} and ${all[k - 1]} ${what} in ${k} games. What was ${P.his} mean score?`, m, `Total: ${m * k}. ${m * k} ÷ ${k} = ${m}.`);
}, 1);
words([5, 6], 'sale', 'Sales and vouchers', y => {
  const P = kidP(), c = pick([40, 60, 80, 120, 160, 200, 240, 300]), p = pick([10, 20, 25, 50, 15, 30]), v = pick([5, 10, 15, 20]), off = (c * p) / 100, after = c - off - v;
  if (off % 1 || after <= 0) return again(y, 'sale');
  return num(`A ${pick(['bike', 'scooter', 'tablet case', 'tent', 'skateboard', 'telescope'])} costs £${c}. In a sale it is ${p}% off, and ${P.n} also has a £${v} voucher. How much does ${P.he} pay?`, after, `${p}% of £${c} is £${off}, so the sale price is £${c - off}. Take off the voucher: £${after}.`, '£');
}, 1);
words([6], 'ratio', 'Sharing in a ratio', () => {
  const [A, B] = twoKids(), x = ri(1, 4), y2 = ri(x + 1, 7), part = ri(3, 25), T = (x + y2) * part, thing = pick(['sweets', 'stickers', 'marbles', 'cards', 'raffle tickets']);
  return Math.random() < 0.5
    ? num(`${A.n} and ${B.n} share ${T} ${thing} in the ratio ${x}:${y2}. How many does ${B.n} get?`, y2 * part, `${x} + ${y2} = ${x + y2} parts. ${T} ÷ ${x + y2} = ${part} per part. ${B.n} gets ${y2} × ${part} = ${y2 * part}.`)
    : num(`${A.n} and ${B.n} share some ${thing} in the ratio ${x}:${y2}. ${B.n} gets ${(y2 - x) * part} more than ${A.n}. How many ${thing} are there altogether?`, T, `The difference is ${y2 - x} part${y2 - x > 1 ? 's' : ''}, so one part is ${(y2 - x) * part} ÷ ${y2 - x} = ${part}. Altogether: ${x + y2} × ${part} = ${T}.`);
}, 1.1);
words([3, 4, 5, 6], 'area', 'Area and perimeter stories', y => {
  const l = ri(4, y >= 5 ? 25 : 12), w = ri(3, l), f = ri(0, 2);
  if (f === 0) return num(`A rectangular garden is ${l} m long and ${w} m wide. How many metres of fence go all the way round?`, 2 * (l + w), `${l} + ${w} + ${l} + ${w} = ${2 * (l + w)} m.`, 'm');
  if (f === 1 || y === 3) return num(`A rectangular rug is ${l} m long and ${w} m wide. What is its area?`, l * w, `${l} × ${w} = ${l * w} m².`, 'm²');
  const k = pick([2, 3, 4, 5]); return num(`A room is ${l} m by ${w} m. Carpet costs £${k} per square metre. How much does it cost to carpet the room?`, l * w * k, `Area: ${l} × ${w} = ${l * w} m². Cost: ${l * w} × £${k} = £${l * w * k}.`, '£');
}, 1);
words([5, 6], 'recipe', 'Recipes', () => {
  const from = pick([2, 4, 5, 6]), to = pick([3, 8, 10, 12, 15].filter(x => x !== from)), per = pick([25, 40, 50, 60, 75, 100]), [ing, u] = pick([['flour', 'g'], ['sugar', 'g'], ['milk', 'ml'], ['butter', 'g'], ['oats', 'g'], ['water', 'ml']]);
  return num(`A recipe for ${from} people needs ${per * from} ${u} of ${ing}. How much ${ing} is needed for ${to} people?`, per * to, `For 1 person: ${per * from} ÷ ${from} = ${per} ${u}. For ${to}: ${per} × ${to} = ${per * to} ${u}.`, u);
}, 1);
words([6], 'speed', 'Speed and distance', () => {
  const s = pick([40, 50, 60, 80, 90, 120]), h = ri(1, 4), half = Math.random() < 0.5, d = s * h + (half ? s / 2 : 0);
  return num(`${pick(['A train', 'A coach', 'A car', 'A boat'])} travels at ${s} km per hour. How far does it go in ${h} hour${h > 1 ? 's' : ''}${half ? ' and 30 minutes' : ''}?`, d, `${h} × ${s} = ${s * h} km${half ? `, plus half an hour (${s / 2} km) = ${d} km` : ''}.`, 'km');
}, 0.9);
words([6], 'think', 'Think of a number', () => {
  const P = kidP(), x = ri(3, 25), k = ri(2, 9), b = ri(3, 40), sub = Math.random() < 0.4, res = sub ? k * x - b : k * x + b;
  if (res <= 0) return again(6, 'think');
  return num(`${P.n} thinks of a number, multiplies it by ${k}, then ${sub ? 'takes away' : 'adds'} ${b}. The answer is ${res}. What was the number?`, x, `Work backwards: ${res} ${sub ? '+' : '−'} ${b} = ${k * x}, then ${k * x} ÷ ${k} = ${x}.`);
}, 1);
words([6], 'percent', 'Percentages in stories', () => {
  const n = pick([200, 300, 400, 500, 600, 800, 1200]), p = pick([15, 25, 35, 40, 45, 60, 65]), [who, did, rest] = pick([['pupils', 'walk to school', 'do not walk'], ['tickets', 'were sold online', 'were not sold online'], ['visitors', 'were children', 'were adults'], ['people in a survey', 'chose football', 'chose something else']]);
  return num(`There are ${N(n)} ${who}. ${p}% ${did}. How many ${rest}?`, n - (n * p) / 100, `${p}% of ${N(n)} is ${N((n * p) / 100)}. ${N(n)} − ${N((n * p) / 100)} = ${N(n - (n * p) / 100)}.`);
}, 1);

/* ---------- Reception ---------- */
words([0], 'gets', 'Adding stories', () => {
  const P = kidP(), [e, thing] = pick(THINGS), a = ri(1, 6), b = ri(1, 10 - a), verb = pick(['gets', 'finds', 'is given', 'picks up']);
  return { ...pickN(`${P.n} has ${a} ${thing}. ${P.He} ${verb} ${b} more. How many ${thing} does ${P.n} have now?`, a + b, near(a + b, [1, 2], 1), `${a} and ${b} more makes ${a + b}.`), visual: `${objs(e, a)}<b class="op">+</b>${objs(e, b)}` };
}, 1.3);
words([0], 'eats', 'Taking away stories', () => {
  const P = kidP(), [e, thing, verb] = pick([['🍓', 'strawberries', 'eats'], ['🎈', 'balloons', 'pops'], ['🍪', 'biscuits', 'eats'], ['🧱', 'blocks', 'knocks over'], ['🐟', 'fish', 'lets go of']]), a = ri(3, 10), b = ri(1, a - 1);
  return { ...pickN(`${P.n} has ${a} ${thing}. ${P.He} ${verb} ${b}. How many are left?`, a - b, near(a - b, [1, 2], 0), `${a} take away ${b} leaves ${a - b}.`), visual: objs(e, a, b) };
}, 1.3);
words([0], 'compare0', 'More and fewer', () => {
  const [A, B] = twoKids(), [, thing] = pick(THINGS), a = ri(2, 8), d = ri(1, Math.min(3, a - 1)), more = Math.random() < 0.6, b = more ? a + d : a - d;
  return pickN(`${A.n} has ${a} ${thing}. ${B.n} has ${d} ${more ? 'more' : 'fewer'} than ${A.n}. How many ${thing} does ${B.n} have?`, b, near(b, [1, 2], 0).concat([a]), `${a} ${more ? '+' : '−'} ${d} = ${b}.`);
}, 1);
