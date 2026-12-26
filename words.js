// Gold Star: Word problems. Maths told as short stories, with more steps as children get older.
CURRICULUM.words = [[], [], [], [], [], [], []];
const PEOPLE = [['Sarah', 'she', 'her'], ['Tom', 'he', 'his'], ['Aisha', 'she', 'her'], ['Leo', 'he', 'his'], ['Maya', 'she', 'her'], ['Ben', 'he', 'his'], ['Priya', 'she', 'her'], ['Sam', 'he', 'his'], ['Zara', 'she', 'her'], ['Ollie', 'he', 'his'], ['Chloe', 'she', 'her'], ['Kofi', 'he', 'his']];
const who = () => pick(PEOPLE);
const two = () => { const a = pick(PEOPLE); let b = pick(PEOPLE); while (b[0] === a[0]) b = pick(PEOPLE); return [a, b]; };
const cap = s => s[0].toUpperCase() + s.slice(1);
const num = (q, a, steps, unit) => ({ prompt: q, kind: 'number', answer: a, unit, explain: steps, wide: true });
const pickN = (q, a, wrongs, steps) => ({ prompt: q, kind: 'choice', options: options(a, wrongs), answer: a, explain: steps, wide: true });

/* ---------- Reception: one step, small numbers ---------- */
skill('words', 0, 'gets', 'Adding stories', () => {
  const [n, he] = who(), [e, thing] = pick(THINGS), a = ri(1, 6), b = ri(1, 10 - a);
  return { ...pickN(`${n} has ${a} ${thing}. ${cap(he)} gets ${b} more. How many ${thing} does ${n} have now?`, a + b, near(a + b, [1, 2], 1), `${a} and ${b} more makes ${a + b}.`), visual: `${objs(e, a)}<b class="op">+</b>${objs(e, b)}` };
});
skill('words', 0, 'eats', 'Taking away stories', () => {
  const [n, he] = who(), a = ri(3, 10), b = ri(1, a - 1);
  return { ...pickN(`${n} has ${a} strawberries. ${cap(he)} eats ${b}. How many are left?`, a - b, near(a - b, [1, 2], 0), `${a} take away ${b} leaves ${a - b}.`), visual: objs('🍓', a, b) };
});
skill('words', 0, 'share', 'Sharing stories', () => {
  const [[n], [f]] = two(), k = ri(1, 5);
  return { ...pickN(`${n} shares ${2 * k} grapes equally with ${f}. How many grapes does each of them get?`, k, near(k, [1, 2], 1).concat([2 * k]), `${2 * k} shared between 2 is ${k} each.`), visual: objs('🍇', 2 * k) };
});

/* ---------- Year 1: two steps within 20 ---------- */
skill('words', 1, 'birds', 'Two-step stories', () => {
  const a = ri(8, 15), b = ri(2, a - 2), c = ri(1, 20 - (a - b));
  return pickN(`There are ${a} birds on a fence. ${b} fly away, then ${c} more land. How many birds are on the fence now?`, a - b + c, near(a - b + c, [1, 2], 0).concat([a + b + c, a - b]), `${a} − ${b} = ${a - b}, then ${a - b} + ${c} = ${a - b + c}.`);
});
skill('words', 1, 'cost', 'Shopping stories', () => {
  const a = ri(3, 10), b = ri(2, 20 - a);
  return pickN(`A pencil costs ${a}p and a rubber costs ${b}p. How much do they cost altogether?`, `${a + b}p`, near(a + b, [1, 2, 10], 1).map(x => `${x}p`), `${a}p + ${b}p = ${a + b}p.`);
});
skill('words', 1, 'double', 'Doubling stories', () => {
  const [[n], [f]] = two(), a = ri(2, 10);
  return pickN(`${n} has ${a} stickers. ${f} has double that. How many stickers does ${f} have?`, 2 * a, near(2 * a, [1, 2], 1).concat([a + 2, a]), `Double ${a} is ${a} + ${a} = ${2 * a}.`);
});
skill('words', 1, 'diff', 'How many more?', () => {
  const [[n], [f]] = two(), a = ri(3, 12), b = ri(a + 2, 20);
  return pickN(`${n} has ${a} marbles. ${f} has ${b}. How many more marbles does ${f} have?`, b - a, near(b - a, [1, 2], 1).concat([a + b]), `Count on from ${a} to ${b}: ${b - a} more.`);
});

/* ---------- Year 2 ---------- */
skill('words', 2, 'boxes', 'Groups of', () => {
  const k = pick([2, 5, 10]), n = ri(2, 10), item = pick([['eggs', 'boxes'], ['crayons', 'packs'], ['cakes', 'trays'], ['pencils', 'pots']]);
  return num(`${cap(item[0])} come in ${item[1]} of ${k}. How many ${item[0]} are in ${n} ${item[1]}?`, k * n, `${n} lots of ${k}: ${n} × ${k} = ${k * n}.`);
});
skill('words', 2, 'spend', 'Money stories', () => {
  const [n, he] = who(), a = 5 * ri(8, 18), b = 5 * ri(2, a / 5 - 4), c = 5 * ri(1, 6);
  return num(`${n} has ${a}p. ${cap(he)} spends ${b}p, then finds ${c}p. How much money does ${he} have now?`, a - b + c, `${a}p − ${b}p = ${a - b}p, then + ${c}p = ${a - b + c}p.`, 'p');
});
skill('words', 2, 'teams', 'Sharing into groups', () => {
  const k = pick([2, 5, 10]), t = ri(2, 10);
  return num(`${k * t} children are put into teams of ${k}. How many teams are there?`, t, `${k * t} ÷ ${k} = ${t} teams.`);
});
skill('words', 2, 'bus', 'Getting on and off', () => {
  const a = ri(25, 60), b = ri(5, 20), c = ri(5, 25);
  return num(`A bus has ${a} people on it. At the first stop ${b} get off and ${c} get on. How many people are on the bus now?`, a - b + c, `${a} − ${b} = ${a - b}, then ${a - b} + ${c} = ${a - b + c}.`);
});
skill('words', 2, 'jar', 'Halving stories', () => {
  const [n, he] = who(), a = ri(6, 25);
  return num(`There are ${2 * a} sweets in a jar. ${n} gives half of them to friends. How many sweets are left in the jar?`, a, `Half of ${2 * a} is ${a}, so ${a} are left.`);
});

/* ---------- Year 3 ---------- */
skill('words', 3, 'trip', 'Fractions in stories', () => {
  const [f, word] = pick([[2, 'Half'], [4, 'A quarter'], [3, 'A third']]), n = f * ri(20, 90);
  return num(`There are ${n} pupils in a school. ${word} of them go on a trip. How many pupils stay at school?`, n - n / f, `${word} of ${n} is ${n} ÷ ${f} = ${n / f}. ${n} − ${n / f} = ${n - n / f} stay.`);
});
skill('words', 3, 'rows', 'Rows and columns', () => {
  const r = ri(3, 9), c = pick([3, 4, 8, 5, 10]), d = ri(2, r * c - 5);
  return num(`A garden has ${r} rows of ${c} cabbages. Slugs eat ${d} of them. How many cabbages are left?`, r * c - d, `${r} × ${c} = ${r * c} cabbages. ${r * c} − ${d} = ${r * c - d}.`);
});
skill('words', 3, 'packs', 'Packs and giving away', () => {
  const [n, he] = who(), p = ri(3, 8), k = pick([4, 8, 6, 10]), g = ri(3, p * k - 4);
  return num(`${n} buys ${p} packs of cards. Each pack has ${k} cards. ${cap(he)} gives ${g} cards to ${pick(['a friend', 'a cousin', 'a classmate'])}. How many cards does ${he} have left?`, p * k - g, `${p} × ${k} = ${p * k} cards. ${p * k} − ${g} = ${p * k - g}.`);
});
skill('words', 3, 'run', 'Distance stories', () => {
  const [n, he] = who(), l = ri(30, 90), w = ri(20, l - 5);
  return num(`A field is a rectangle ${l} m long and ${w} m wide. ${n} runs all the way round it twice. How far does ${he} run?`, 4 * (l + w), `Once round: ${l} + ${w} + ${l} + ${w} = ${2 * (l + w)} m. Twice: ${4 * (l + w)} m.`, 'm');
});
skill('words', 3, 'save', 'Saving up', () => {
  const [n, he] = who(), a = 5 * ri(6, 30), w = ri(3, 6);
  return num(`${n} saves ${a}p every week. How much has ${he} saved after ${w} weeks?`, a * w, `${a}p × ${w} = ${a * w}p.`, 'p');
});

/* ---------- Year 4 ---------- */
skill('words', 4, 'apples', 'Several steps', () => {
  const [n, he] = who(), a = 2 * ri(600, 4999), b = ri(120, 950);
  return num(`${n} has ${fmt(a)} apples. ${cap(he)} gives away half of them, then buys ${b} more. How many apples does ${he} have now?`, a / 2 + b, `Half of ${fmt(a)} is ${fmt(a / 2)}. ${fmt(a / 2)} + ${b} = ${fmt(a / 2 + b)}.`);
}, 1.3);
skill('words', 4, 'theatre', 'Empty seats', () => {
  const r = ri(12, 30), s = ri(12, 25), t = ri(Math.floor(r * s / 2), r * s - 10);
  return num(`A theatre has ${r} rows of ${s} seats. ${t} tickets are sold. How many seats are empty?`, r * s - t, `${r} × ${s} = ${r * s} seats. ${r * s} − ${t} = ${r * s - t} empty.`);
});
skill('words', 4, 'minibus', 'Rounding up', () => {
  const k = pick([8, 9, 12, 15]), q = ri(3, 9), n = k * q + ri(1, k - 1);
  return num(`${n} children are going on a trip. A minibus holds ${k} children. How many minibuses are needed?`, q + 1, `${n} ÷ ${k} = ${q} remainder ${n - k * q}. The ${n - k * q} left over ${n - k * q === 1 ? 'still needs' : 'still need'} a minibus, so ${q + 1}.`);
}, 1.2);
skill('words', 4, 'books', 'Money left', () => {
  const [n, he] = who(), price = ri(3, 9), k = ri(2, 6), have = 5 * ri(Math.ceil((price * k + 2) / 5), 12);
  return num(`${n} has £${have}. ${cap(he)} buys ${k} books that cost £${price} each. How much money does ${he} have left?`, have - price * k, `${k} × £${price} = £${price * k}. £${have} − £${price * k} = £${have - price * k}.`, '£');
});
skill('words', 4, 'film', 'Time stories', () => {
  const h = ri(1, 7), m = 5 * ri(0, 11), d = 5 * ri(18, 34), end = h * 60 + m + d, t = (x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`);
  return pickN(`A film starts at ${t(h * 60 + m)} pm and lasts ${d} minutes. What time does it finish?`, `${t(end)} pm`, [`${t(end + 10)} pm`, `${t(end - 15)} pm`, `${t(h * 60 + m + (d % 60))} pm`, `${t(end + 60)} pm`], `${d} minutes is ${Math.floor(d / 60)} hour${Math.floor(d / 60) === 1 ? '' : 's'} and ${d % 60} minutes. ${t(h * 60 + m)} + that = ${t(end)}.`);
});

/* ---------- Year 5 ---------- */
skill('words', 5, 'change', 'Shopping with change', () => {
  const [n, he] = who(), p = 5 * ri(5, 19), k = ri(4, 12), note = [500, 1000, 2000].find(v => v > p * k + 20) || 2000;
  return num(`Pens cost ${p}p each. ${n} buys ${k} pens and pays with a £${note / 100} note. How much change does ${he} get?`, round((note - p * k) / 100, 2), `${k} × ${p}p = ${p * k}p = £${(p * k / 100).toFixed(2)}. £${note / 100}.00 − £${(p * k / 100).toFixed(2)} = £${((note - p * k) / 100).toFixed(2)}.`, '£');
}, 1.2);
skill('words', 5, 'sale', 'Sales and vouchers', () => {
  const [n, he] = who(), c = pick([80, 120, 160, 200, 240, 300]), p = pick([10, 20, 25, 50]), v = pick([5, 10, 15]), after = c - (c * p) / 100 - v;
  return num(`A bike costs £${c}. In a sale it is ${p}% off, and ${n} also has a £${v} voucher. How much does ${he} pay?`, after, `${p}% of £${c} is £${(c * p) / 100}, so the sale price is £${c - (c * p) / 100}. Take off the voucher: £${after}.`, '£');
});
skill('words', 5, 'cycle', 'Adding distances', () => {
  const [n, he] = who(), a = round(ri(15, 60) / 10, 1), b = round(ri(15, 60) / 10, 1), total = round(a + b + 2 * a, 1);
  return num(`${n} cycles ${a} km on Monday and ${b} km on Tuesday. On Wednesday ${he} cycles twice as far as on Monday. How far does ${he} cycle altogether?`, total, `Wednesday: 2 × ${a} = ${round(2 * a, 1)} km. ${a} + ${b} + ${round(2 * a, 1)} = ${total} km.`, 'km');
});
skill('words', 5, 'tiles', 'Packs needed', () => {
  const l = ri(4, 9), w = ri(3, 7), k = pick([6, 8, 10]), packs = Math.ceil((l * w) / k);
  return num(`A floor is ${l} m long and ${w} m wide. Each tile covers 1 m², and tiles come in packs of ${k}. How many packs are needed?`, packs, `Area: ${l} × ${w} = ${l * w} m², so ${l * w} tiles. ${l * w} ÷ ${k} = ${Math.floor((l * w) / k)} remainder ${(l * w) % k}${(l * w) % k ? `, so you need one more pack: ${packs}` : ''}.`);
});
skill('words', 5, 'weeks', 'Saving towards a goal', () => {
  const [n, he] = who(), cost = pick([45, 60, 75, 90, 120]), have = pick([5, 10, 15]), per = pick([5, 7, 8, 10]), weeks = Math.ceil((cost - have) / per);
  return num(`A game costs £${cost}. ${n} has £${have} and saves £${per} a week. How many weeks until ${he} can buy it?`, weeks, `${n} still needs £${cost - have}. £${cost - have} ÷ £${per} = ${((cost - have) / per).toFixed(2).replace(/\.00$/, '')}, so ${weeks} weeks.`, 'weeks');
});

/* ---------- Year 6 ---------- */
skill('words', 6, 'mean', 'Missing number from a mean', () => {
  const m = ri(8, 30), a = ri(m - 6, m + 6), b = ri(m - 6, m + 6), c = 3 * m - a - b;
  if (c <= 0) return CURRICULUM.words[6][0].gen();
  return num(`The mean of three numbers is ${m}. Two of the numbers are ${a} and ${b}. What is the third number?`, c, `Three numbers with mean ${m} add up to 3 × ${m} = ${3 * m}. ${3 * m} − ${a} − ${b} = ${c}.`);
});
skill('words', 6, 'ratio', 'Sharing in a ratio', () => {
  const [[n], [f]] = two(), x = ri(1, 4), y = ri(x + 1, 6), part = ri(3, 12), t = (x + y) * part;
  return num(`${n} and ${f} share ${t} sweets in the ratio ${x}:${y}. How many sweets does ${f} get?`, y * part, `There are ${x} + ${y} = ${x + y} parts. ${t} ÷ ${x + y} = ${part} per part. ${f} gets ${y} × ${part} = ${y * part}.`);
});
skill('words', 6, 'tickets', 'Ticket prices', () => {
  const a = pick([8.5, 9.25, 12.5, 7.75]), c = pick([4.25, 5.5, 6, 3.75]), na = ri(1, 3), nc = ri(2, 4), total = round(a * na + c * nc, 2);
  return num(`Adult tickets cost £${a.toFixed(2)} and child tickets cost £${c.toFixed(2)}. How much do ${na} adult${na > 1 ? 's' : ''} and ${nc} children pay altogether?`, total, `${na} × £${a.toFixed(2)} = £${(a * na).toFixed(2)}. ${nc} × £${c.toFixed(2)} = £${(c * nc).toFixed(2)}. Total £${total.toFixed(2)}.`, '£');
});
skill('words', 6, 'think', 'Think of a number', () => {
  const [n] = who(), x = ri(3, 15), k = ri(2, 9), b = ri(3, 30);
  return num(`${n} thinks of a number. ${n} multiplies it by ${k}, then adds ${b}. The answer is ${k * x + b}. What number did ${n} think of?`, x, `Work backwards: ${k * x + b} − ${b} = ${k * x}, then ${k * x} ÷ ${k} = ${x}.`);
});
skill('words', 6, 'speed', 'Speed and distance', () => {
  const s = pick([40, 60, 80, 90, 120]), h = ri(1, 3), half = Math.random() < 0.6, d = s * h + (half ? s / 2 : 0);
  return num(`A train travels at ${s} km per hour. How far does it go in ${h} hour${h > 1 ? 's' : ''}${half ? ' and 30 minutes' : ''}?`, d, `${h} × ${s} = ${s * h} km${half ? `, plus half an hour (${s / 2} km) = ${d} km` : ''}.`, 'km');
});
skill('words', 6, 'percent', 'Percentages in stories', () => {
  const n = pick([200, 300, 400, 500, 600]), p = pick([15, 25, 35, 40, 45, 60]);
  return num(`A school has ${n} pupils. ${p}% walk to school and the rest come by bus or car. How many do not walk?`, n - (n * p) / 100, `${p}% of ${n} is ${(n * p) / 100}. ${n} − ${(n * p) / 100} = ${n - (n * p) / 100}.`);
});
