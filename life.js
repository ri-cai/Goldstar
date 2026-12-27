// Real situations for everyday money and time questions (the maths is unchanged).
const LP = () => pick([['Sam', 'he'], ['Mia', 'she'], ['Leo', 'he'], ['Ava', 'she'], ['Tom', 'he'], ['Zara', 'she'], ['Ben', 'he'], ['Isla', 'she'], ['Kofi', 'he'], ['Ruby', 'she'], ['Arjun', 'he'], ['Grace', 'she'], ['Noah', 'he'], ['Lily', 'she'], ['Yusuf', 'he'], ['Esme', 'she'], ['Finn', 'he'], ['Hana', 'she'], ['Theo', 'he'], ['Priya', 'she']]);
const AN = x => (/^[aeiou]/i.test(x) ? 'an ' : 'a ') + x, CAP = x => x[0].toUpperCase() + x.slice(1);
const SHOP5 = [['the newsagent', 'a comic and a drink'], ['the bakery', 'a sandwich'], ['the toy shop', 'a toy car'], ['the stationer', 'a notebook and pens'], ['the cinema kiosk', 'a box of popcorn'], ['the museum shop', 'a fridge magnet'], ['the farm shop', 'a box of eggs'], ['the café', 'a hot chocolate and a muffin'], ['the craft shop', 'a tube of glitter glue'], ['the market', 'a bag of apples'], ['the pet shop', 'a dog chew'], ['the garden centre', 'a packet of seeds'], ['the sports shop', 'a pair of socks'], ['the charity shop', 'a jigsaw'], ['the bookshop', 'a second-hand book'], ['the chemist', 'a toothbrush'], ['the post office', 'some stamps'], ['the sweet shop', 'a bag of sweets'], ['the zoo shop', 'a postcard set'], ['the swimming pool', 'a pair of goggles']];
const JOURNEY = ['A train', 'A coach', 'A ferry', 'A flight', 'A bus', 'A tram', 'A river boat', 'A steam train', 'A minibus', 'A school trip coach'];
const STOPS = ['Station', 'Park', 'Library', 'High Street', 'Hospital', 'Museum', 'Beach', 'School', 'Market', 'Zoo', 'Castle', 'Harbour', 'Leisure Centre', 'Town Hall', 'Garden Centre', 'Football Ground'];
const LONGTHINGS = ['A train journey', 'A coach trip', 'A football tournament', 'A school sports day', 'A film marathon', 'A hike', 'A baking session', 'A flight', 'A car journey', 'A music festival day', 'A theme park visit', 'A swimming gala', 'A wedding', 'A chess tournament', 'A craft workshop'];
const EV24 = ['A train leaves', 'A football match kicks off', 'A film starts', 'A flight departs', 'A party starts', 'A concert begins', 'A ferry sails', 'A TV programme starts', 'A shop opens', 'A swimming lesson starts', 'A bus leaves', 'A museum tour begins'];
const PRODUCTS = ['cereal', 'rice', 'pasta', 'flour', 'dog food', 'coffee', 'washing powder', 'porridge oats', 'bird seed', 'sugar', 'cat litter', 'nuts'];
const FUTURE = ['your birthday', 'the school trip', 'the summer fair', 'a sleepover', 'the cup final', 'a dentist appointment', 'the holiday', 'the school play', 'Grandma’s visit', 'sports day', 'a swimming gala', 'the bake sale'];
const SMALLBUY = ['a lolly', 'a bouncy ball', 'a pencil', 'a sticker', 'a rubber', 'a balloon', 'a badge', 'a banana', 'a bookmark', 'a whistle', 'a hair clip', 'a toffee', 'an apple', 'a keyring', 'a postcard', 'a glow stick', 'a yo-yo', 'a bag of crisps', 'a chocolate coin', 'a paper hat', 'a marble', 'a pencil topper', 'a juice carton', 'a party bag', 'a seed packet'];
// Gold Star: Life skills (money and time), Reception to Year 6.
/* ---------- money ---------- */
const COINS = [1, 2, 5, 10, 20, 50, 100, 200];
const money = p => (p >= 100 ? `£${(p / 100).toFixed(p % 100 ? 2 : 0)}` : `${p}p`);
const pounds = p => `£${(p / 100).toFixed(2)}`;
function coinSvg(p) {
  const size = { 1: 74, 2: 90, 5: 66, 10: 86, 20: 78, 50: 96, 100: 84, 200: 100 }[p];   // real coins' relative sizes, made big enough to read and tap
  const poly = (n, r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`; }).join(' ');
  const copper = '#C8763A', silver = '#C9D0D9', gold = '#E2B13C';
  let body;
  if (p <= 2) body = `<circle cx="50" cy="50" r="46" fill="${copper}"/>`;
  else if (p <= 10) body = `<circle cx="50" cy="50" r="46" fill="${silver}"/>`;
  else if (p <= 50) body = `<polygon points="${poly(7, 47)}" fill="${silver}"/>`;
  else if (p === 100) body = `<polygon points="${poly(12, 47)}" fill="${gold}"/><circle cx="50" cy="50" r="30" fill="${silver}"/>`;
  else body = `<circle cx="50" cy="50" r="47" fill="${gold}"/><circle cx="50" cy="50" r="31" fill="${silver}"/>`;
  return `<svg class="coin" viewBox="0 0 100 100" style="width:${size}px;height:${size}px" role="img" aria-label="${money(p)} coin">${body}<text x="50" y="58">${money(p)}</text></svg>`;
}
const noteSvg = p => `<svg class="note" viewBox="0 0 160 84" role="img" aria-label="${money(p)} note"><rect x="2" y="2" width="156" height="80" rx="8" fill="${{ 500: '#3FA7A3', 1000: '#E8823A', 2000: '#8E5CF7' }[p]}"/><text x="80" y="54">${money(p)}</text></svg>`;
const purse = list => `<div class="purse">${list.map(p => (p >= 500 ? noteSvg(p) : coinSvg(p))).join('')}</div>`;
const randCoins = (k, from) => Array.from({ length: k }, () => pick(from)).sort((a, b) => b - a);
const sum = a => a.reduce((x, y) => x + y, 0);
const SHOP = [['a lolly', 35], ['a comic', 120], ['a pencil', 45], ['an apple', 30], ['a ball', 250], ['a book', 399], ['a drink', 85], ['a sandwich', 275], ['stickers', 150], ['a yo-yo', 180], ['crayons', 225], ['a notebook', 140]];

skill('life', 0, 'coinname', 'Knowing coins', () => {
  const p = pick([1, 2, 5, 10, 20]), opts = shuffle([p, ...shuffle([1, 2, 5, 10, 20].filter(x => x !== p)).slice(0, 2)]);
  return { prompt: `Which coin is ${money(p)}?`, kind: 'choice', html: true, options: opts.map(coinSvg), answer: coinSvg(p), explain: `This is a ${money(p)} coin. Look for the number on it.` };
}, 1.2);
skill('life', 0, 'worth', 'Which coin is worth more?', () => {
  const a = pick([1, 2, 5, 10, 20, 50]); let b = pick([1, 2, 5, 10, 20, 50]); while (b === a) b = pick([1, 2, 5, 10, 20, 50]);
  return { prompt: 'Which coin is worth more?', kind: 'choice', html: true, options: shuffle([coinSvg(a), coinSvg(b)]), answer: coinSvg(Math.max(a, b)), explain: `${money(Math.max(a, b))} is worth more than ${money(Math.min(a, b))}, even if it looks smaller.` };
}, 1.2);
skill('life', 1, 'addcoins', 'Adding coins', () => {
  const c = randCoins(ri(2, 3), [1, 2, 5, 10]), t = sum(c);
  return { prompt: 'How much money is this?', visual: purse(c), kind: 'choice', options: options(money(t), near(t, [1, 2, 5], 1).map(money)), answer: money(t), explain: `${c.map(money).join(' + ')} = ${money(t)}.` };
}, 1.2);
skill('life', 1, 'pennies', 'Counting pennies', () => {
  const n = ri(3, 12);
  return { prompt: 'How many pence is this?', visual: purse(Array(n).fill(1)), kind: 'choice', options: options(money(n), near(n, [1, 2], 1).map(money)), answer: money(n), explain: `Each 1p coin is worth 1p. Count them: ${money(n)}.` };
}, 1.2);
skill('life', 2, 'total', 'Totals up to £1', () => {
  const c = randCoins(ri(3, 5), [1, 2, 5, 10, 20, 50]), t = sum(c);
  if (t > 100) return CURRICULUM.life[2][0].gen();
  return { prompt: 'How much money is this, in pence?', visual: purse(c), kind: 'number', unit: 'p', answer: t, explain: `Start with the biggest coin and count on: ${c.map(money).join(' + ')} = ${t}p.` };
}, 1.2);
skill('life', 2, 'pay', 'Paying the exact amount', () => {
  const t = 5 * ri(3, 19);
  return { prompt: `Tap coins to pay exactly ${money(t)}.`, kind: 'coins', coins: [1, 2, 5, 10, 20, 50], answer: t, explain: `One way to make ${money(t)}: ${makeAmount(t).map(money).join(' + ')}.` };
}, 1.5);
function makeAmount(t) { const out = []; for (const c of [50, 20, 10, 5, 2, 1]) while (t >= c) { out.push(c); t -= c; } return out; }
skill('life', 2, 'change', 'Change from 50p and £1', () => {
  const pay = pick([50, 100]), cost = 5 * ri(1, pay / 5 - 1), item = pick(SMALLBUY);
  return { prompt: `${item[0].toUpperCase() + item.slice(1)} costs ${money(cost)}. You pay with ${money(pay)}. How much change do you get?`, kind: 'number', unit: 'p', answer: pay - cost, explain: `Count up from ${money(cost)} to ${money(pay)}: ${money(pay - cost)} change.` };
}, 1.2);
skill('life', 3, 'pounds', 'Pounds and pence', () => {
  const p = ri(105, 999), right = pounds(p), wrongs = [`£${p}`, `£${(p / 10).toFixed(2)}`, `£${(p / 1000).toFixed(3)}`, pounds(p + 10)];
  return { prompt: pick([`Write ${p}p in pounds.`, `A piggy bank holds ${p}p. How is that written in pounds?`, `${LP()[0]} has saved ${p}p. Which shows this amount in pounds?`, `A price label should say ${p}p. Which is the same amount in pounds?`, `A charity jar contains ${p}p. Write it in pounds.`, `The bill at the café comes to ${p}p. How is that written in pounds?`]), kind: 'choice', options: options(right, wrongs), answer: right, explain: `100p = £1, so ${p}p = ${right}.` };
}, 1.2);
skill('life', 3, 'addprice', 'Adding prices', () => {
  const [[a, pa], [b, pb]] = shuffle(SHOP).slice(0, 2);
  return { prompt: `${a[0].toUpperCase() + a.slice(1)} costs ${money(pa)} and ${b} costs ${money(pb)}. How much altogether?`, kind: 'number', unit: '£', answer: round((pa + pb) / 100, 2), explain: `${pounds(pa)} + ${pounds(pb)} = ${pounds(pa + pb)}.` };
}, 1.2);
skill('life', 3, 'change5', 'Change from £5', () => {
  const cost = 5 * ri(30, 95);
  return { prompt: (() => { const [n, pr] = LP(), [shop, item] = pick(SHOP5); return pick([`${n} buys ${item} at ${shop} for ${pounds(cost)} and pays with a £5 note. How much change does ${pr} get?`, `At ${shop}, ${item} costs ${pounds(cost)}. You pay with a £5 note. How much change do you get?`, `${n} has a £5 note and spends ${pounds(cost)} on ${item}. How much change is left?`]); })(), visual: purse([500]), kind: 'number', unit: '£', answer: round((500 - cost) / 100, 2), explain: `£5.00 − ${pounds(cost)} = ${pounds(500 - cost)}. Count up from ${pounds(cost)} to £5.` };
}, 1.2);
skill('life', 4, 'list', 'Shopping lists', () => {
  const items = shuffle(SHOP).slice(0, 3), t = sum(items.map(x => x[1]));
  return { prompt: `What is the total cost of ${items.map(x => `${x[0]} (${money(x[1])})`).join(', ').replace(/, ([^,]*)$/, ' and $1')}?`, kind: 'number', unit: '£', answer: round(t / 100, 2), explain: `${items.map(x => pounds(x[1])).join(' + ')} = ${pounds(t)}.` };
}, 1.2);
skill('life', 4, 'afford', 'Can you afford it?', () => {
  const budget = pick([500, 1000, 1000, 2000]), [[a, pa], [b, pb]] = shuffle(SHOP).slice(0, 2), t = pa + pb, ok = t <= budget;
  return { prompt: `You have ${money(budget)}. Can you buy ${a} (${money(pa)}) and ${b} (${money(pb)})?`, kind: 'choice', options: ['Yes', 'No'], answer: ok ? 'Yes' : 'No', explain: `They cost ${pounds(t)} together, which is ${ok ? `within ${money(budget)} (${pounds(budget - t)} left over)` : `more than ${money(budget)} (${pounds(t - budget)} short)`}.` };
}, 1.2);
skill('life', 4, 'value', 'Best value', () => {
  const unitA = ri(15, 40), nA = pick([2, 3, 4]), nB = pick([5, 6, 10]); let unitB = unitA + pick([-6, -4, -3, 3, 4, 6]); if (unitB < 5) unitB = unitA + 5;
  const many = pick(PRICED)[1], A = `${nA} ${many} for ${money(unitA * nA)}`, B = `${nB} ${many} for ${money(unitB * nB)}`;
  return { prompt: 'Which is better value?', kind: 'choice', options: shuffle([A, B]), answer: unitA < unitB ? A : B, explain: `Work out one pen: ${money(unitA)} in the first deal, ${money(unitB)} in the second. Cheaper each is better value.` };
}, 1.2);
skill('life', 5, 'discount', 'Sales and discounts', () => {
  const p = pick([10, 20, 25, 50]), price = pick([20, 40, 60, 80, 120, 200]) * 100, off = (price * p) / 100;
  return { prompt: `${AN(money(price)).replace(/^an? /, 'A ')} ${pick(SALE_ITEMS)} is ${p === 50 ? 'half price' : `${p}% off`} in a sale. What does it cost now?`, kind: 'number', unit: '£', answer: round((price - off) / 100, 2), explain: `${p}% of ${money(price)} is ${pounds(off)}. ${pounds(price)} − ${pounds(off)} = ${pounds(price - off)}.` };
}, 1.2);
skill('life', 5, 'save', 'Saving up', () => {
  const per = pick([2, 3, 4, 5, 6]), weeks = ri(4, 12), goal = per * weeks, thing = AN(pick(SALE_ITEMS));
  return { prompt: `You save £${per} a week for ${thing} that costs £${goal}. How many weeks will it take?`, kind: 'number', unit: 'weeks', answer: weeks, explain: `£${goal} ÷ £${per} = ${weeks} weeks.` };
}, 1.2);
skill('life', 5, 'unit', 'Comparing prices', () => {
  const a = pick([100, 150, 200, 250]), small = 500, big = 1000, bigPrice = Math.random() < 0.5 ? a * 2 - pick([10, 20, 30]) : a * 2 + pick([10, 20, 30]);
  const A = `${small} g for ${pounds(a)}`, B = `1 kg for ${pounds(bigPrice)}`, better = bigPrice < a * 2 ? B : A;
  return { prompt: `Which ${pick(['box', 'bag', 'pack'])} of ${pick(PRODUCTS)} is better value?`, kind: 'choice', options: shuffle([A, B]), answer: better, explain: `1 kg is 2 × 500 g. Two small boxes would cost ${pounds(a * 2)}, against ${pounds(bigPrice)} for the big one.` };
}, 1.2);
skill('life', 6, 'percent', 'Percentage discounts', () => {
  const p = pick([15, 30, 35, 40, 5]), price = pick([20, 40, 60, 80, 120]) * 100, off = (price * p) / 100;
  return { prompt: (() => { const it = pick(SALE_ITEMS); return `${CAP(AN(it))} costs ${money(price)}. It is ${p}% off. What is the sale price?`; })(), kind: 'number', unit: '£', answer: round((price - off) / 100, 2), explain: `10% of ${money(price)} is ${pounds(price / 10)}, so ${p}% is ${pounds(off)}. ${pounds(price)} − ${pounds(off)} = ${pounds(price - off)}.` };
}, 1.2);
skill('life', 6, 'interest', 'Savings and interest', () => {
  const amt = pick([100, 200, 300, 400, 500]), r = pick([2, 3, 4, 5, 10]);
  return { prompt: pick([`You put £${amt} in a savings account that pays ${r}% interest a year. How much interest do you earn in one year?`, `${LP()[0]} saves birthday money of £${amt} in a bank account paying ${r}% a year. How much interest is added after one year?`, `A children’s savings account pays ${r}% interest a year. How much interest does £${amt} earn in a year?`, `Grandad puts £${amt} into a savings account for you at ${r}% a year. How much interest does it earn in the first year?`, `A school saves £${amt} for a trip in an account that pays ${r}% a year. How much interest does it earn in one year?`]), kind: 'number', unit: '£', answer: (amt * r) / 100, explain: `${r}% of £${amt} = £${amt} ÷ 100 × ${r} = £${(amt * r) / 100}.` };
}, 1.2);
skill('life', 6, 'budget', 'Budgeting', () => {
  const total = pick([8, 12, 16, 20, 24]), [f, word] = pick([[4, 'a quarter'], [2, 'half'], [8, 'an eighth']]);
  if (total % f) return CURRICULUM.life[6][2].gen();
  return { prompt: pick([`You get £${total} pocket money and save ${word} of it. How much do you save?`, `${LP()[0]} earns £${total} washing cars and saves ${word} of it. How much is saved?`, `You are given £${total} for your birthday and put ${word} of it in your money box. How much goes in?`, `A team wins £${total} in a quiz and saves ${word} of it for next time. How much do they save?`, `${LP()[0]} sells old toys for £${total} and saves ${word} of the money. How much is saved?`]), kind: 'number', unit: '£', answer: total / f, explain: `${word[0].toUpperCase() + word.slice(1)} of £${total} = £${total} ÷ ${f} = £${total / f}.` };
}, 1.2);
skill('life', 6, 'needs', 'Needs and wants', () => {
  const needs = ['Food', 'A warm coat', 'Somewhere to live', 'Clean water', 'School shoes that fit'], wants = ['A games console', 'Sweets', 'A new toy', 'Football stickers', 'A second bike', 'Designer trainers'];
  const isNeed = Math.random() < 0.5, right = pick(isNeed ? needs : wants), wrong = shuffle(isNeed ? wants : needs).slice(0, 3);
  return { prompt: `Which of these is a ${isNeed ? 'need' : 'want'}?`, kind: 'choice', options: shuffle([right, ...wrong]), answer: right, explain: 'Needs are things we must have to live safely and well. Wants are nice to have, but we can live without them.' };
}, 1);

/* ---------- time ---------- */
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function clockSvg(h, m) {
  const hand = (deg, len, w) => { const a = ((deg - 90) * Math.PI) / 180; return `<line x1="50" y1="50" x2="${(50 + len * Math.cos(a)).toFixed(1)}" y2="${(50 + len * Math.sin(a)).toFixed(1)}" stroke-width="${w}" stroke-linecap="round"/>`; };
  const nums = Array.from({ length: 12 }, (_, i) => { const a = (((i + 1) * 30 - 90) * Math.PI) / 180; return `<text x="${(50 + 37 * Math.cos(a)).toFixed(1)}" y="${(50 + 37 * Math.sin(a) + 4).toFixed(1)}">${i + 1}</text>`; }).join('');
  const ticks = Array.from({ length: 60 }, (_, i) => { const a = ((i * 6 - 90) * Math.PI) / 180, r1 = i % 5 ? 44 : 42; return `<line x1="${(50 + r1 * Math.cos(a)).toFixed(1)}" y1="${(50 + r1 * Math.sin(a)).toFixed(1)}" x2="${(50 + 46 * Math.cos(a)).toFixed(1)}" y2="${(50 + 46 * Math.sin(a)).toFixed(1)}" class="${i % 5 ? 'tick' : 'tick5'}"/>`; }).join('');
  return `<svg class="clock" viewBox="0 0 100 100" role="img" aria-label="A clock"><circle cx="50" cy="50" r="48" class="face"/>${ticks}${nums}<g class="hands">${hand((h % 12) * 30 + m * 0.5, 24, 4)}${hand(m * 6, 36, 2.6)}</g><circle cx="50" cy="50" r="2.6" class="pin"/></svg>`;
}
const nextH = h => (h % 12) + 1;
function says(h, m) {
  if (m === 0) return `${h} o'clock`;
  if (m === 30) return `half past ${h}`;
  if (m === 15) return `quarter past ${h}`;
  if (m === 45) return `quarter to ${nextH(h)}`;
  return m < 30 ? `${m} past ${h}` : `${60 - m} to ${nextH(h)}`;
}
const digital = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const h24 = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

skill('life', 0, 'days', 'Days of the week', () => {
  const i = ri(0, 6), after = Math.random() < 0.6, a = DAYS[(i + (after ? 1 : 6)) % 7];
  return { prompt: `What day comes ${after ? 'after' : 'before'} ${DAYS[i]}?`, kind: 'choice', options: options(a, shuffle(DAYS.filter(d => d !== a && d !== DAYS[i]))), answer: a, explain: `The days go: ${DAYS.join(', ')}.` };
}, 0.8);
skill('life', 0, 'meals', 'Times of day', () => {
  const [q, a, opts] = pick([['What meal do we usually eat in the morning?', 'Breakfast', ['Breakfast', 'Lunch', 'Dinner']], ['What meal do we usually eat in the middle of the day?', 'Lunch', ['Breakfast', 'Lunch', 'Dinner']], ['What meal do we usually eat in the evening?', 'Dinner', ['Breakfast', 'Lunch', 'Dinner']], ['When do we usually go to sleep?', 'At night', ['In the morning', 'At lunchtime', 'At night']], ['When does the sun come up?', 'In the morning', ['In the morning', 'At night', 'At teatime']], ['When can we see the moon and stars best?', 'At night', ['At breakfast', 'At midday', 'At night']], ['When do we eat breakfast: before or after we wake up?', 'After we wake up', ['Before we wake up', 'After we wake up']]]);
  return { prompt: q, kind: 'choice', options: opts, answer: a, explain: 'Morning comes first, then the middle of the day, then the evening and night.' };
}, 0.8);
skill('life', 1, 'oclock', "O'clock and half past", () => {
  const h = ri(1, 12), m = pick([0, 30]), right = says(h, m);
  return { prompt: 'What time does the clock show?', visual: clockSvg(h, m), kind: 'choice', options: options(right, [says(h, 30 - m), says(nextH(h), m), says(h === 1 ? 12 : h - 1, m)]), answer: right, explain: m === 0 ? `The long hand points straight up to 12, and the short hand to ${h}: ${right}.` : `The long hand points down to 6 (half past), and the short hand is just after ${h}: ${right}.` };
}, 0.8);
skill('life', 1, 'months', 'Months of the year', () => {
  const i = ri(0, 11), a = MONTHS[(i + 1) % 12];
  return { prompt: `Which month comes after ${MONTHS[i]}?`, kind: 'choice', options: options(a, shuffle(MONTHS.filter(x => x !== a && x !== MONTHS[i]))), answer: a, explain: `After ${MONTHS[i]} comes ${a}.` };
}, 0.8);
skill('life', 2, 'quarter', 'Quarter past and quarter to', () => {
  const h = ri(1, 12), m = pick([15, 45, 0, 30]), right = says(h, m);
  return { prompt: 'What time does the clock show?', visual: clockSvg(h, m), kind: 'choice', options: options(right, [says(h, (m + 30) % 60), says(nextH(h), m), says(h, (m + 15) % 60)]), answer: right, explain: m === 15 ? `The long hand points to 3, a quarter of the way round: ${right}.` : m === 45 ? `The long hand points to 9, a quarter before the next hour: ${right}.` : m === 0 ? `The long hand points up to 12: ${right}.` : `The long hand points down to 6, halfway round: ${right}.` };
}, 0.8);
skill('life', 2, 'five', 'Telling the time to 5 minutes', () => {
  const h = ri(1, 12), m = pick([5, 10, 20, 25, 35, 40, 50, 55]), right = says(h, m);
  return { prompt: 'What time does the clock show?', visual: clockSvg(h, m), kind: 'choice', options: options(right, [says(h, (m + 5) % 60 || 5), says(h, 60 - m), says(nextH(h), m)]), answer: right, explain: `Count in 5s round the clock to the long hand: it says ${right}.` };
}, 0.8);
skill('life', 3, 'digital', 'Analogue to digital', () => {
  const h = ri(1, 12), m = 5 * ri(0, 11), right = digital(h, m);
  return { prompt: 'Which digital time matches the clock?', visual: clockSvg(h, m), kind: 'choice', options: options(right, [digital(h, (m + 30) % 60), digital(nextH(h), m), digital(h, m / 5 || 12)]), answer: right, explain: `The short hand shows the hour (${h}) and the long hand the minutes (${m}): ${right}.` };
}, 0.8);
skill('life', 3, 'duration', 'How long?', () => {
  const h = ri(1, 9), m = 5 * ri(0, 11), len = 5 * ri(4, 20), end = h * 60 + m + len;
  return { prompt: `${pick(EVENTS)} starts at ${digital(h, m)} and ends at ${digital(Math.floor(end / 60), end % 60)}. How many minutes long is it?`, kind: 'number', unit: 'minutes', answer: len, explain: `Count on from ${digital(h, m)} to ${digital(Math.floor(end / 60), end % 60)}: ${len} minutes.` };
}, 0.8);
skill('life', 4, 'h24', '24-hour clock', () => {
  const h = ri(1, 11), m = 5 * ri(0, 11), pm = Math.random() < 0.6, right = h24(pm ? h + 12 : h, m);
  return { prompt: Math.random() < 0.3 ? `What is ${digital(h, m)} ${pm ? 'pm' : 'am'} in 24-hour time?` : `${pick(EV24)} at ${digital(h, m)} ${pm ? 'pm' : 'am'}. What is that in 24-hour time?`, kind: 'choice', options: options(right, [h24(pm ? h : h + 12, m), h24(h + 10, m), `${h}:${String(m).padStart(2, '0')}`]), answer: right, explain: pm ? `For pm times add 12 to the hour: ${h} + 12 = ${h + 12}, so ${right}.` : `Morning times keep their hour${h < 10 ? ', with a 0 in front' : ''}: ${right}.` };
}, 0.8);
skill('life', 4, 'tomins', 'Hours and minutes', () => {
  const h = ri(1, 4), m = 5 * ri(1, 11);
  return { prompt: Math.random() < 0.3 ? `How many minutes are in ${h} hour${h > 1 ? 's' : ''} and ${m} minutes?` : `${pick(LONGTHINGS)} lasts ${h} hour${h > 1 ? 's' : ''} and ${m} minutes. How many minutes is that altogether?`, kind: 'number', unit: 'minutes', answer: h * 60 + m, explain: `${h} × 60 = ${h * 60} minutes, plus ${m}: ${h * 60 + m} minutes.` };
}, 0.8);
skill('life', 5, 'timetable', 'Reading a timetable', () => {
  const start = 9 * 60 + 5 * ri(0, 6), gap = pick([20, 25, 30]), legs = [0, pick([10, 15]), pick([25, 30, 35])];
  const buses = [0, 1, 2].map(i => legs.map(l => start + i * gap + l)), hm = t => h24(Math.floor(t / 60), t % 60);
  const need = buses[1][2] + ri(0, gap - 5), best = buses.filter(b => b[2] <= need).pop(), [A, B, Z] = shuffle([...STOPS]).slice(0, 3), mode = pick(['bus', 'tram', 'train', 'coach']);
  const table = `<table class="tt"><tr><th>${A}</th>${buses.map(b => `<td>${hm(b[0])}</td>`).join('')}</tr><tr><th>${B}</th>${buses.map(b => `<td>${hm(b[1])}</td>`).join('')}</tr><tr><th>${Z}</th>${buses.map(b => `<td>${hm(b[2])}</td>`).join('')}</tr></table>`;
  return { prompt: pick([`You must be at the ${Z} by ${hm(need)}. Which ${mode} is the latest you can catch from the ${A}?`, `${LP()[0]} needs to reach the ${Z} by ${hm(need)}. What is the latest ${mode} from the ${A} that gets there in time?`, `A meeting at the ${Z} starts at ${hm(need)}. Which is the last ${mode} from the ${A} that arrives in time?`]), visual: table, kind: 'choice', options: buses.map(b => hm(b[0])), answer: hm(best[0]), explain: `The ${hm(best[0])} ${mode} reaches the ${Z} at ${hm(best[2])}, in time for ${hm(need)}. The next one arrives too late.` };
}, 0.8);
skill('life', 5, 'tohours', 'Minutes into hours', () => {
  const t = 5 * ri(14, 60);
  return { prompt: Math.random() < 0.3 ? `How long is ${t} minutes in hours and minutes?` : `${pick(LONGTHINGS)} lasts ${t} minutes. How long is that in hours and minutes?`, kind: 'choice', options: options(`${Math.floor(t / 60)} h ${t % 60} min`, [`${Math.floor(t / 60) + 1} h ${t % 60} min`, `${Math.floor(t / 100)} h ${t % 100} min`, `${Math.floor(t / 60)} h ${(t % 60) + 10} min`]), answer: `${Math.floor(t / 60)} h ${t % 60} min`, explain: `There are 60 minutes in an hour: ${t} = ${Math.floor(t / 60)} × 60 + ${t % 60}.` };
}, 0.8);
skill('life', 6, 'arrive', 'Journey times', () => {
  const dep = 6 * 60 + 5 * ri(0, 150), len = 5 * ri(9, 40), arr = dep + len, hm = t => h24(Math.floor(t / 60) % 24, t % 60);
  return { prompt: `${pick(JOURNEY)} leaves at ${hm(dep)}. The journey takes ${Math.floor(len / 60)} h ${len % 60} min. When does it arrive?`, kind: 'choice', options: options(hm(arr), [hm(arr + 60), hm(arr - 10), hm(dep + Math.floor(len / 60) * 60 + (len % 60) + 40)]), answer: hm(arr), explain: `${hm(dep)} + ${Math.floor(len / 60)} h = ${hm(dep + Math.floor(len / 60) * 60)}, then + ${len % 60} min = ${hm(arr)}.` };
}, 0.8);
skill('life', 6, 'daysahead', 'Days ahead', () => {
  const i = ri(0, 6), k = ri(8, 30), a = DAYS[(i + k) % 7];
  return { prompt: Math.random() < 0.3 ? `Today is ${DAYS[i]}. What day of the week will it be in ${k} days?` : `Today is ${DAYS[i]}. ${CAP(pick(FUTURE))} is in ${k} days. On what day of the week is it?`, kind: 'choice', options: options(a, shuffle(DAYS.filter(d => d !== a))), answer: a, explain: `Every 7 days it is ${DAYS[i]} again. ${k} days is ${Math.floor(k / 7)} week${Math.floor(k / 7) > 1 ? 's' : ''} and ${k % 7} day${k % 7 === 1 ? '' : 's'}, so it will be ${a}.` };
}, 0.8);
