// Gold Star: Maths, Reception to Year 6 (following the National Curriculum for England).
const THINGS = [['🍎', 'apples'], ['🍌', 'bananas'], ['⭐', 'stars'], ['🐟', 'fish'], ['🚗', 'cars'], ['🌸', 'flowers'], ['🐞', 'ladybirds'], ['🧁', 'cakes'], ['⚽', 'balls'], ['🦆', 'ducks']];
const objs = (e, n, gone = 0) => `<div class="objs">${Array.from({ length: n }, (_, i) => `<span class="${i >= n - gone ? 'gone' : ''}">${e}</span>`).join('')}</div>`;
const tenFrame = n => `<div class="frame">${Array.from({ length: 10 }, (_, i) => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}</div>`;
const SHAPES = {
  circle: '<circle cx="50" cy="50" r="38"/>', square: '<rect x="14" y="14" width="72" height="72"/>', triangle: '<polygon points="50,10 90,86 10,86"/>',
  rectangle: '<rect x="6" y="26" width="88" height="48"/>', oval: '<ellipse cx="50" cy="50" rx="44" ry="30"/>', star: '<polygon points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38"/>', heart: '<path d="M50,88 C10,60 4,32 24,20 C38,12 48,22 50,30 C52,22 62,12 76,20 C96,32 90,60 50,88Z"/>', semicircle: '<path d="M8,70 A42,42 0 0 1 92,70 Z"/>', pentagon: '<polygon points="50,8 92,39 76,88 24,88 8,39"/>',
  hexagon: '<polygon points="27,10 73,10 96,50 73,90 27,90 4,50"/>', heptagon: '<polygon points="50,6 85,23 94,61 70,92 30,92 6,61 15,23"/>', parallelogram: '<polygon points="26,22 96,22 74,78 4,78"/>', trapezium: '<polygon points="30,24 70,24 94,78 6,78"/>', rhombus: '<polygon points="50,6 88,50 50,94 12,50"/>', octagon: '<polygon points="34,6 66,6 94,34 94,66 66,94 34,94 6,66 6,34"/>',
};
const SIDES = { triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6, heptagon: 7, octagon: 8, parallelogram: 4, trapezium: 4, rhombus: 4 };
const shapeSvg = s => `<svg class="shape" viewBox="0 0 100 100" aria-label="${s}">${SHAPES[s]}</svg>`;
const frac = (a, b) => `${a}/${b}`;
const sn = n => (n < 0 ? '−' + Math.abs(n) : String(n));   // a printed minus sign, as in maths books
const times = (a, b) => ({ prompt: `${a} × ${b} = ?`, kind: 'number', answer: a * b, explain: `${a} × ${b} means ${a} lots of ${b}, which is ${a * b}.`, fact: `${Math.min(a, b)}x${Math.max(a, b)}` });
const divide = (a, b) => ({ prompt: `${a * b} ÷ ${b} = ?`, kind: 'number', answer: a, explain: `${b} × ${a} = ${a * b}, so ${a * b} ÷ ${b} = ${a}.`, fact: `${Math.min(a, b)}x${Math.max(a, b)}` });

/* ---------- Reception ---------- */
skill('maths', 0, 'count', 'Counting to 10', () => {
  const [e, name] = pick(THINGS), n = ri(1, 10);
  return { prompt: `How many ${name} are there?`, visual: objs(e, n), kind: 'choice', options: options(n, near(n, [1, 2, 3], 1)), answer: n, explain: `Count them one at a time: there are ${n}.` };
});
skill('maths', 0, 'more', 'One more, one less', () => {
  const n = ri(1, 19), more = Math.random() < 0.5, a = more ? n + 1 : n - 1;
  return { prompt: `What is one ${more ? 'more' : 'less'} than ${n}?`, kind: 'choice', options: options(a, [more ? n - 1 : n + 1, n, a + 1, a - 1].filter(x => x >= 0)), answer: a, explain: `One ${more ? 'more' : 'less'} than ${n} is ${a}: count ${more ? 'on' : 'back'} one.` };
});
skill('maths', 0, 'add', 'Adding to 10', () => {
  const [e, name] = pick(THINGS), a = ri(1, 6), b = ri(1, 10 - a);
  return { prompt: `${a} ${name} and ${b} more. How many altogether?`, visual: `${objs(e, a)}<b class="op">+</b>${objs(e, b)}`, kind: 'choice', options: options(a + b, near(a + b, [1, 2], 1)), answer: a + b, explain: `${a} + ${b} = ${a + b}.` };
});
skill('maths', 0, 'take', 'Taking away', () => {
  const n = ri(3, 10), k = ri(1, n - 1);
  return { prompt: `There are ${n} birds. ${k} fly away. How many are left?`, visual: objs('🐦', n, k), kind: 'choice', options: options(n - k, near(n - k, [1, 2], 0)), answer: n - k, explain: `${n} take away ${k} leaves ${n - k}.` };
});
skill('maths', 0, 'bonds', 'Number bonds to 10', () => {
  const n = ri(1, 9);
  return { prompt: `${n} and how many more make 10?`, visual: tenFrame(n), kind: 'choice', options: options(10 - n, near(10 - n, [1, 2], 0)), answer: 10 - n, explain: `${n} + ${10 - n} = 10. Count the empty spaces!` };
});
skill('maths', 0, 'shapes', 'Shapes', () => {
  const all = ['circle', 'square', 'triangle', 'rectangle', 'oval', 'star', 'heart', 'semicircle'], s = pick(all);
  const opts = shuffle([s, ...shuffle(all.filter(x => x !== s)).slice(0, 3)]);
  return { prompt: `Which one is a ${s}?`, kind: 'choice', html: true, options: opts.map(shapeSvg), answer: shapeSvg(s), explain: `A ${s} looks like this.` };
});
skill('maths', 0, 'double', 'Doubles', () => {
  const n = ri(1, 5);
  return { prompt: `What is double ${n}?`, visual: `<div class="objs">${'🔵'.repeat(n)}</div><div class="objs">${'🔵'.repeat(n)}</div>`, kind: 'choice', options: options(2 * n, near(2 * n, [1, 2], 1)), answer: 2 * n, explain: `Double ${n} is ${n} + ${n} = ${2 * n}.` };
});
skill('maths', 0, 'most', 'Which has more?', () => {
  const [e, name] = pick(THINGS), a = ri(1, 9); let b = ri(1, 9); while (b === a) b = ri(1, 9);
  const g = n => `<span class="group">${objs(e, n)}</span>`;
  return { prompt: `Which group has more ${name}?`, kind: 'choice', html: true, options: shuffle([g(a), g(b)]), answer: g(Math.max(a, b)), explain: `${Math.max(a, b)} is more than ${Math.min(a, b)}.` };
});

/* ---------- Year 1 ---------- */
skill('maths', 1, 'add20', 'Adding to 20', () => {
  const a = ri(2, 15), b = ri(1, 20 - a);
  return { prompt: `${a} + ${b} = ?`, kind: 'choice', options: options(a + b, near(a + b, [1, 2, 10], 0)), answer: a + b, explain: `Start at ${a} and count on ${b}: ${a + b}.` };
});
skill('maths', 1, 'sub20', 'Taking away within 20', () => {
  const a = ri(5, 20), b = ri(1, a - 1);
  return { prompt: `${a} − ${b} = ?`, kind: 'choice', options: options(a - b, near(a - b, [1, 2, 10], 0)), answer: a - b, explain: `Start at ${a} and count back ${b}: ${a - b}.` };
});
skill('maths', 1, 'missing', 'Missing numbers', () => {
  const a = ri(2, 12), c = ri(a + 1, 20);
  return { prompt: `${a} + ? = ${c}`, kind: 'choice', options: options(c - a, near(c - a, [1, 2], 0).concat([c + a])), answer: c - a, explain: `${a} + ${c - a} = ${c}. Count on from ${a} to ${c}.` };
});
skill('maths', 1, 'bonds20', 'Number bonds to 20', () => {
  const n = ri(1, 19);
  return { prompt: `${n} + ? = 20`, kind: 'choice', options: options(20 - n, near(20 - n, [1, 2, 10], 0)), answer: 20 - n, explain: `${n} + ${20 - n} = 20.` };
});
skill('maths', 1, 'countin', 'Counting in 2s, 5s and 10s', () => {
  const step = pick([2, 5, 10]), start = step * ri(0, 5), seq = Array.from({ length: 5 }, (_, i) => start + i * step), gap = ri(1, 3);
  const shown = seq.map((x, i) => (i === gap ? '?' : x)).join(', ');
  return { prompt: `What is the missing number? ${shown}`, kind: 'choice', options: options(seq[gap], [seq[gap] + 1, seq[gap] - 1, seq[gap] + step].filter(x => x >= 0)), answer: seq[gap], explain: `These go up in ${step}s, so the missing number is ${seq[gap]}.` };
});
skill('maths', 1, 'half', 'Halves and quarters', () => {
  if (Math.random() < 0.6) { const n = 2 * ri(1, 10); return { prompt: `What is half of ${n}?`, kind: 'choice', options: options(n / 2, near(n / 2, [1, 2], 1).concat([n * 2])), answer: n / 2, explain: `Share ${n} into 2 equal groups: ${n / 2} in each.` }; }
  const n = 4 * ri(1, 5);
  return { prompt: `What is a quarter of ${n}?`, kind: 'choice', options: options(n / 4, near(n / 4, [1, 2], 1).concat([n / 2])), answer: n / 4, explain: `Share ${n} into 4 equal groups: ${n / 4} in each.` };
});
skill('maths', 1, 'bigger', 'Which is more?', () => {
  const a = ri(10, 99); let b = ri(10, 99); while (b === a) b = ri(10, 99);
  return { prompt: `Which number is more: ${a} or ${b}?`, kind: 'choice', options: shuffle([String(a), String(b)]), answer: Math.max(a, b), explain: `${Math.max(a, b)} has more tens${Math.floor(a / 10) === Math.floor(b / 10) ? ' (or the same tens and more ones)' : ''}.` };
});
skill('maths', 1, 'more100', 'One more and one less to 100', () => {
  const n = ri(10, 98), more = Math.random() < 0.5, a = more ? n + 1 : n - 1;
  return { prompt: `What is one ${more ? 'more' : 'less'} than ${n}?`, kind: 'choice', options: options(a, [more ? n - 1 : n + 1, n + (more ? 10 : -10), a + 1]), answer: a, explain: `One ${more ? 'more' : 'less'} than ${n} is ${a}.` };
});

/* ---------- Year 2 ---------- */
skill('maths', 2, 'times', 'Times tables: 2, 5 and 10', () => times(pick([2, 5, 10]), ri(1, 12)), 1.5);
skill('maths', 2, 'divide', 'Dividing by 2, 5 and 10', () => divide(ri(1, 12), pick([2, 5, 10])));
skill('maths', 2, 'add2', 'Adding 2-digit numbers', () => {
  const a = ri(11, 70), b = ri(10, 99 - a);
  return { prompt: `${a} + ${b} = ?`, kind: 'number', answer: a + b, explain: `Add the tens (${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10}), then the ones (${a % 10} + ${b % 10}): ${a + b}.` };
});
skill('maths', 2, 'sub2', 'Taking away 2-digit numbers', () => {
  const a = ri(30, 99), b = ri(10, a - 5);
  return { prompt: `${a} − ${b} = ?`, kind: 'number', answer: a - b, explain: `Count back the tens, then the ones: ${a} − ${b} = ${a - b}.` };
});
skill('maths', 2, 'place', 'Tens and ones', () => {
  const n = ri(21, 99), tens = Math.random() < 0.5;
  return { prompt: `How many ${tens ? 'tens' : 'ones'} are in ${n}?`, kind: 'choice', options: options(tens ? Math.floor(n / 10) : n % 10, [tens ? n % 10 : Math.floor(n / 10), n, Math.floor(n / 10) * 10]), answer: tens ? Math.floor(n / 10) : n % 10, explain: `${n} is ${Math.floor(n / 10)} tens and ${n % 10} ones.` };
});
skill('maths', 2, 'oddeven', 'Odd and even', () => {
  const n = ri(11, 99);
  return { prompt: `Is ${n} odd or even?`, kind: 'choice', options: ['Odd', 'Even'], answer: n % 2 ? 'Odd' : 'Even', explain: `Look at the last digit, ${n % 10}: ${n % 2 ? 'it is odd (1, 3, 5, 7, 9)' : 'it is even (0, 2, 4, 6, 8)'}.` };
});
skill('maths', 2, 'fracof', 'Fractions of amounts', () => {
  const [a, b] = pick([[1, 2], [1, 3], [1, 4], [3, 4], [2, 4]]), n = b * ri(2, 6);
  return { prompt: `What is ${frac(a, b)} of ${n}?`, kind: 'number', answer: (n / b) * a, explain: `Split ${n} into ${b} equal parts of ${n / b}${a > 1 ? `, then take ${a} of them: ${(n / b) * a}` : ''}.` };
});
skill('maths', 2, 'compare', 'Using <, > and =', () => {
  const a = ri(10, 99), b = Math.random() < 0.15 ? a : ri(10, 99), s = a < b ? '<' : a > b ? '>' : '=';
  return { prompt: `Which sign goes in the gap?  ${a} __ ${b}`, kind: 'choice', options: ['<', '>', '='], answer: s, explain: `${a} is ${s === '<' ? 'less than' : s === '>' ? 'greater than' : 'equal to'} ${b}, so use ${s}. The open mouth eats the bigger number.` };
});
skill('maths', 2, 'story', 'Word problems', () => {
  const name = pick(['Sam', 'Aisha', 'Leo', 'Maya', 'Tom', 'Zara', 'Ben', 'Priya']), item = pick(['stickers', 'marbles', 'conkers', 'shells', 'cards']);
  if (Math.random() < 0.5) { const a = ri(12, 50), b = ri(5, 40); return { prompt: `${name} has ${a} ${item}. ${name} gets ${b} more. How many ${item} now?`, kind: 'number', answer: a + b, explain: `Getting more means add: ${a} + ${b} = ${a + b}.` }; }
  const a = ri(20, 60), b = ri(5, a - 5);
  return { prompt: `${name} has ${a} ${item} and gives away ${b}. How many are left?`, kind: 'number', answer: a - b, explain: `Giving away means take away: ${a} − ${b} = ${a - b}.` };
});
skill('maths', 2, 'sides', 'Sides of shapes', () => {
  const s = pick(Object.keys(SIDES)), corners = Math.random() < 0.4;
  return { prompt: `How many ${corners ? 'corners (vertices)' : 'sides'} does a ${s} have?`, visual: shapeSvg(s), kind: 'choice', options: options(SIDES[s], shuffle([3, 4, 5, 6, 7, 8])), answer: SIDES[s], explain: `Count the ${corners ? 'corners' : 'straight sides'}: a ${s} has ${SIDES[s]}. A flat shape with straight sides has the same number of corners as sides.` };
});

/* ---------- Year 3 ---------- */
skill('maths', 3, 'times', 'Times tables: 3, 4 and 8', () => times(pick([3, 3, 4, 4, 8, 8, 2, 5, 10]), ri(1, 12)), 1.5);   // mostly the new tables, some revision
skill('maths', 3, 'divide', 'Dividing by 3, 4 and 8', () => divide(ri(1, 12), pick([3, 4, 8])));
skill('maths', 3, 'add3', 'Adding 3-digit numbers', () => {
  const a = ri(100, 600), b = ri(100, 999 - a);
  return { prompt: `${a} + ${b} = ?`, kind: 'number', answer: a + b, explain: `Add hundreds, tens and ones (carry if a column passes 9): ${a + b}.` };
});
skill('maths', 3, 'sub3', 'Taking away 3-digit numbers', () => {
  const a = ri(300, 999), b = ri(100, a - 50);
  return { prompt: `${a} − ${b} = ?`, kind: 'number', answer: a - b, explain: `Take away the hundreds, tens and ones (exchange if you need to): ${a - b}.` };
});
skill('maths', 3, 'more100', '10 or 100 more or less', () => {
  const n = ri(120, 880), d = pick([10, 100]), more = Math.random() < 0.5, a = more ? n + d : n - d;
  return { prompt: `What is ${d} ${more ? 'more' : 'less'} than ${n}?`, kind: 'number', answer: a, explain: `Only the ${d === 10 ? 'tens' : 'hundreds'} digit changes: ${a}.` };
});
skill('maths', 3, 'fracof', 'Fractions of amounts', () => {
  const b = pick([2, 3, 4, 5, 6, 8, 10]), a = ri(1, b - 1), n = b * ri(2, 9);
  return { prompt: `What is ${frac(a, b)} of ${n}?`, kind: 'number', answer: (n / b) * a, explain: `${n} ÷ ${b} = ${n / b}, then × ${a} = ${(n / b) * a}.` };
});
skill('maths', 3, 'equiv', 'Equivalent fractions', () => {
  const [a, b] = pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5]]), k = ri(2, 4);
  return { prompt: `${frac(a, b)} = ?/${b * k}`, kind: 'number', answer: a * k, explain: `The bottom was multiplied by ${k}, so multiply the top by ${k} too: ${a * k}/${b * k}.` };
});
skill('maths', 3, 'fraccmp', 'Comparing fractions', () => {
  const b = pick([5, 6, 7, 8, 9, 10]), a = ri(1, b - 1); let c = ri(1, b - 1); while (c === a) c = ri(1, b - 1);
  return { prompt: `Which is bigger: ${frac(a, b)} or ${frac(c, b)}?`, kind: 'choice', options: shuffle([frac(a, b), frac(c, b)]), answer: frac(Math.max(a, c), b), explain: `The parts are the same size (${b}ths), so more parts is bigger.` };
});
skill('maths', 3, 'perim', 'Perimeter', () => {
  const w = ri(2, 12), h = ri(2, 9);
  return { prompt: 'What is the perimeter of this rectangle?', visual: `<div class="rect-pic"><svg viewBox="0 0 160 110"><rect x="25" y="20" width="110" height="70"/><text x="80" y="14">${w} cm</text><text x="148" y="60">${h} cm</text></svg></div>`, kind: 'number', unit: 'cm', answer: 2 * (w + h), explain: `Add all four sides: ${w} + ${h} + ${w} + ${h} = ${2 * (w + h)} cm.` };
});
skill('maths', 3, 'mult21', '2-digit × 1-digit', () => {
  let a = ri(12, 49); if (a % 10 === 0) a++; const b = ri(2, 9);
  return { prompt: `${a} × ${b} = ?`, kind: 'number', answer: a * b, explain: `${Math.floor(a / 10) * 10} × ${b} = ${Math.floor(a / 10) * 10 * b}, and ${a % 10} × ${b} = ${(a % 10) * b}. Together: ${a * b}.` };
});
skill('maths', 3, 'measure', 'Measures', () => {
  const [big, small, k] = pick([['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['l', 'ml', 1000]]), n = ri(2, 9);
  return { prompt: `How many ${small} are in ${n} ${big}?`, kind: 'number', unit: small, answer: n * k, explain: `1 ${big} = ${fmt(k)} ${small}, so ${n} ${big} = ${fmt(n * k)} ${small}.` };
});

/* ---------- Year 4 ---------- */
skill('maths', 4, 'times', 'Times tables to 12 × 12', () => times(ri(2, 12), ri(2, 12)), 2.5);
skill('maths', 4, 'divide', 'Division facts to 12', () => divide(ri(2, 12), ri(2, 12)));
skill('maths', 4, 'round', 'Rounding', () => {
  const to = pick([10, 100, 1000]), n = ri(to === 1000 ? 1000 : 100, 9999), a = Math.round(n / to) * to;
  return { prompt: `Round ${fmt(n)} to the nearest ${fmt(to)}.`, kind: 'number', answer: a, explain: `Look at the digit after the ${fmt(to)}s: 5 or more rounds up. ${fmt(n)} rounds to ${fmt(a)}.` };
});
skill('maths', 4, 'add4', 'Adding and taking away 4-digit numbers', () => {
  if (Math.random() < 0.5) { const a = ri(1000, 5000), b = ri(1000, 4999); return { prompt: `${fmt(a)} + ${fmt(b)} = ?`, kind: 'number', answer: a + b, explain: `Line up the columns and add, carrying when a column passes 9: ${fmt(a + b)}.` }; }
  const a = ri(3000, 9999), b = ri(1000, a - 500);
  return { prompt: `${fmt(a)} − ${fmt(b)} = ?`, kind: 'number', answer: a - b, explain: `Line up the columns and take away, exchanging when you need to: ${fmt(a - b)}.` };
});
skill('maths', 4, 'neg', 'Negative numbers', () => {
  const t = ri(-3, 8), d = ri(Math.max(1, t + 1), t + 10);   // always ends below zero
  return { prompt: `It is ${sn(t)}°C. The temperature falls by ${d} degrees. What is it now?`, kind: 'number', unit: '°C', answer: t - d, explain: `Count down ${d} from ${sn(t)}, past zero: ${sn(t - d)}°C.` };
});
skill('maths', 4, 'dec', 'Tenths and hundredths', () => {
  if (Math.random() < 0.5) { const n = ri(11, 99), by = pick([10, 100]); return { prompt: `${n} ÷ ${by} = ?`, kind: 'number', answer: round(n / by, 2), explain: `Dividing by ${by} moves the digits ${by === 10 ? 'one place' : 'two places'} to the right: ${round(n / by, 2)}.` }; }
  const a = ri(1, 8), b = ri(1, 9 - a);
  return { prompt: `0.${a} + 0.${b} = ?`, kind: 'number', answer: round((a + b) / 10, 1), explain: `${a} tenths + ${b} tenths = ${a + b} tenths = ${round((a + b) / 10, 1)}.` };
});
const ROMAN = n => { const m = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, r] of m) while (n >= v) { s += r; n -= v; } return s; };
skill('maths', 4, 'roman', 'Roman numerals', () => {
  const n = ri(4, 99);
  if (Math.random() < 0.5) return { prompt: `What number is ${ROMAN(n)}?`, kind: 'number', answer: n, explain: `${ROMAN(n)}: ${ROMAN(n).split('').join(' ')} adds up to ${n} (a smaller numeral before a bigger one takes away).` };
  return { prompt: `How do you write ${n} in Roman numerals?`, kind: 'choice', options: options(ROMAN(n), [ROMAN(n + 1), ROMAN(Math.max(1, n - 1)), ROMAN(n + 10), ROMAN(Math.max(1, n - 10)), ROMAN(n).split('').reverse().join('')]), answer: ROMAN(n), explain: `${n} is ${ROMAN(n)}.` };
});
skill('maths', 4, 'area', 'Area', () => {
  const w = ri(2, 9), h = ri(2, 6);
  return { prompt: 'Each square is 1 cm². What is the area?', visual: `<div class="grid-pic" style="--w:${w}">${'<span></span>'.repeat(w * h)}</div>`, kind: 'number', unit: 'cm²', answer: w * h, explain: `${w} squares in each row × ${h} rows = ${w * h} cm².` };
});
skill('maths', 4, 'fracadd', 'Adding fractions', () => {
  const b = ri(5, 12), a = ri(1, b - 2), c = ri(1, b - a - 1);
  return { prompt: `${frac(a, b)} + ${frac(c, b)} = ?/${b}`, kind: 'number', answer: a + c, explain: `Same size parts, so add the tops: ${a} + ${c} = ${a + c}, making ${frac(a + c, b)}.` };
});
skill('maths', 4, 'mult31', '3-digit × 1-digit', () => {
  const a = ri(102, 499), b = ri(3, 9);
  return { prompt: `${a} × ${b} = ?`, kind: 'number', answer: a * b, explain: `Multiply hundreds, tens and ones by ${b} and add: ${fmt(a * b)}.` };
});

/* ---------- Year 5 ---------- */
skill('maths', 5, 'pow10', '× and ÷ by 10, 100, 1000', () => {
  const by = pick([10, 100, 1000]);
  if (Math.random() < 0.5) { const n = round(ri(11, 999) / 10, 1); return { prompt: `${fmt(n)} × ${fmt(by)} = ?`, kind: 'number', answer: round(n * by, 3), explain: `Multiplying by ${fmt(by)} moves the digits ${String(by).length - 1} places to the left: ${fmt(round(n * by, 3))}.` }; }
  const n = ri(5, 9999);
  return { prompt: `${fmt(n)} ÷ ${fmt(by)} = ?`, kind: 'number', answer: round(n / by, 3), explain: `Dividing by ${fmt(by)} moves the digits ${String(by).length - 1} places to the right: ${fmt(round(n / by, 3))}.` };
});
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
skill('maths', 5, 'prime', 'Prime numbers', () => {
  const primes = [], others = [];
  for (let n = 2; n < 100; n++) (isPrime(n) ? primes : others).push(n);
  const p = pick(primes), wrong = shuffle(others.filter(x => x % 2 || x > 30)).slice(0, 3);
  return { prompt: 'Which of these is a prime number?', kind: 'choice', options: shuffle([p, ...wrong].map(String)), answer: p, explain: `${p} can only be divided by 1 and itself. ${wrong.map(w => `${w} = ${smallFactor(w)} × ${w / smallFactor(w)}`).join('; ')}.` };
});
function smallFactor(n) { for (let i = 2; i <= n; i++) if (n % i === 0) return i; return n; }
skill('maths', 5, 'factor', 'Factors and multiples', () => {
  const n = pick([12, 18, 20, 24, 30, 36, 40, 42, 48, 56, 60, 72]), fs = []; for (let i = 2; i < n; i++) if (n % i === 0) fs.push(i);
  const f = pick(fs), nots = shuffle(Array.from({ length: 20 }, (_, i) => i + 2).filter(x => n % x)).slice(0, 3);
  return { prompt: `Which number is a factor of ${n}?`, kind: 'choice', options: shuffle([f, ...nots].map(String)), answer: f, explain: `${f} × ${n / f} = ${n}, so ${f} is a factor of ${n}.` };
});
skill('maths', 5, 'square', 'Square and cube numbers', () => {
  if (Math.random() < 0.65) { const n = ri(2, 12); return { prompt: `What is ${n} squared (${n}²)?`, kind: 'number', answer: n * n, explain: `${n}² means ${n} × ${n} = ${n * n}.` }; }
  const n = ri(2, 5);
  return { prompt: `What is ${n} cubed (${n}³)?`, kind: 'number', answer: n ** 3, explain: `${n}³ means ${n} × ${n} × ${n} = ${n ** 3}.` };
});
skill('maths', 5, 'pct', 'Percentages of amounts', () => {
  const p = pick([10, 20, 25, 50, 75, 5]), n = pick([20, 40, 60, 80, 100, 120, 200, 300, 400]), a = (n * p) / 100;
  return { prompt: `What is ${p}% of ${n}?`, kind: 'number', answer: a, explain: p === 50 ? `50% is half: ${a}.` : p === 25 ? `25% is a quarter: ${n} ÷ 4 = ${a}.` : p === 75 ? `25% is ${n / 4}, so 75% is 3 × ${n / 4} = ${a}.` : `10% is ${n / 10}${p === 10 ? '' : p === 5 ? `, so 5% is half of that: ${a}` : `, so ${p}% is ${p / 10} × ${n / 10} = ${a}`}.` };
});
skill('maths', 5, 'fdp', 'Fractions, decimals and percentages', () => {
  const sets = [['1/2', '0.5', '50%'], ['1/4', '0.25', '25%'], ['3/4', '0.75', '75%'], ['1/10', '0.1', '10%'], ['1/5', '0.2', '20%'], ['2/5', '0.4', '40%'], ['3/10', '0.3', '30%']];
  const s = pick(sets), from = ri(0, 2); let to = ri(0, 2); while (to === from) to = ri(0, 2);
  const names = ['fraction', 'decimal', 'percentage'];
  return { prompt: `Write ${s[from]} as a ${names[to]}.`, kind: 'choice', options: options(s[to], shuffle(sets.filter(x => x !== s)).map(x => x[to])), answer: s[to], explain: `${s[0]} = ${s[1]} = ${s[2]}.` };
});
skill('maths', 5, 'mixed', 'Mixed numbers', () => {
  const b = ri(2, 8), w = ri(1, 4); let a = ri(1, b - 1); while (gcd(a, b) > 1) a = ri(1, b - 1);   // already in simplest form
  const top = w * b + a;
  return { prompt: `Write ${frac(top, b)} as a mixed number.`, kind: 'choice', options: options(`${w} ${frac(a, b)}`, [`${w + 1} ${frac(a, b)}`, `${w} ${frac(Math.max(1, a - 1), b)}`, `${Math.max(1, w - 1)} ${frac(a, b)}`, `${a} ${frac(w, b)}`]), answer: `${w} ${frac(a, b)}`, explain: `${top} ÷ ${b} = ${w} remainder ${a}, so ${frac(top, b)} = ${w} ${frac(a, b)}.` };
});
skill('maths', 5, 'line', 'Angles on a straight line', () => {
  const a = ri(15, 165);
  return { prompt: `Two angles sit on a straight line. One is ${a}°. What is the other?`, kind: 'number', unit: '°', answer: 180 - a, explain: `Angles on a straight line add up to 180°: 180 − ${a} = ${180 - a}°.` };
});
skill('maths', 5, 'angletype', 'Types of angle', () => {
  const a = pick([ri(10, 85), 90, ri(95, 175), ri(185, 350)]), t = a < 90 ? 'Acute' : a === 90 ? 'Right angle' : a < 180 ? 'Obtuse' : 'Reflex';
  return { prompt: `An angle of ${a}° is…`, kind: 'choice', options: ['Acute', 'Right angle', 'Obtuse', 'Reflex'], answer: t, explain: 'Acute is less than 90°, a right angle is exactly 90°, obtuse is between 90° and 180°, reflex is more than 180°.' };
});
skill('maths', 5, 'mult22', 'Long multiplication', () => {
  const a = ri(12, 49), b = ri(11, 39);
  return { prompt: `${a} × ${b} = ?`, kind: 'number', answer: a * b, explain: `${a} × ${b % 10} = ${a * (b % 10)}, and ${a} × ${b - (b % 10)} = ${a * (b - (b % 10))}. Add them: ${fmt(a * b)}.` };
});
skill('maths', 5, 'rounddec', 'Rounding decimals', () => {
  const n = round(ri(101, 999) / 100, 2), whole = Math.random() < 0.5, a = whole ? Math.round(n) : round(n, 1);
  return { prompt: `Round ${n} to ${whole ? 'the nearest whole number' : '1 decimal place'}.`, kind: 'number', answer: a, explain: `Look at the next digit: 5 or more rounds up. ${n} rounds to ${a}.` };
});

/* ---------- Year 6 ---------- */
skill('maths', 6, 'bodmas', 'Order of operations', () => {
  const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), form = ri(0, 2);
  if (form === 0) return { prompt: `${a} + ${b} × ${c} = ?`, kind: 'number', answer: a + b * c, explain: `Multiply first: ${b} × ${c} = ${b * c}, then add ${a}: ${a + b * c}.` };
  if (form === 1) return { prompt: `(${a} + ${b}) × ${c} = ?`, kind: 'number', answer: (a + b) * c, explain: `Brackets first: ${a} + ${b} = ${a + b}, then × ${c}: ${(a + b) * c}.` };
  const big = b * c + a;
  return { prompt: `${big} − ${b} × ${c} = ?`, kind: 'number', answer: big - b * c, explain: `Multiply first: ${b} × ${c} = ${b * c}, then ${big} − ${b * c} = ${big - b * c}.` };
});
skill('maths', 6, 'pct', 'Percentages', () => {
  const p = pick([5, 15, 30, 35, 40, 60, 12.5]), n = pick([40, 80, 120, 160, 200, 240, 320, 400]), a = (n * p) / 100;
  return { prompt: `What is ${p}% of ${n}?`, kind: 'number', answer: a, explain: `1% of ${n} is ${n / 100}, so ${p}% is ${p} × ${n / 100} = ${a}.` };
});
skill('maths', 6, 'simplify', 'Simplifying fractions', () => {
  const b = ri(3, 9), a = ri(1, b - 1), g = gcd(a, b), k = ri(2, 6), A = (a / g) * k, B = (b / g) * k;
  return { prompt: `Simplify ${frac(A, B)} as far as possible.`, kind: 'choice', options: options(frac(a / g, b / g), [frac(A / 2, B / 2), frac(a / g + 1, b / g), frac(a / g, b / g + 1), frac(b / g, a / g)].filter(x => !x.includes('.'))), answer: frac(a / g, b / g), explain: `Divide the top and bottom by ${k}: ${frac(A, B)} = ${frac(a / g, b / g)}.` };
});
skill('maths', 6, 'fracmul', 'Multiplying fractions', () => {
  const a = ri(1, 3), b = ri(a + 1, 5), c = ri(1, 3), d = ri(c + 1, 6), t = a * c, bt = b * d, g = gcd(t, bt);
  return { prompt: `${frac(a, b)} × ${frac(c, d)} = ?`, kind: 'choice', options: options(frac(t / g, bt / g), [frac(a + c, b + d), frac(t, b + d), frac(a * d, b * c), frac(t / g + 1, bt / g)]), answer: frac(t / g, bt / g), explain: `Multiply the tops (${a} × ${c} = ${t}) and the bottoms (${b} × ${d} = ${bt})${g > 1 ? `, then simplify: ${frac(t / g, bt / g)}` : ''}.` };
});
skill('maths', 6, 'ratio', 'Ratio and recipes', () => {
  const from = pick([2, 4, 5]), to = pick([3, 6, 8, 10].filter(x => x !== from)), per = pick([50, 100, 150, 200]), amount = per * from;
  const ing = pick(['flour', 'sugar', 'butter', 'oats']);
  return { prompt: `A recipe for ${from} people uses ${amount} g of ${ing}. How much for ${to} people?`, kind: 'number', unit: 'g', answer: per * to, explain: `For 1 person: ${amount} ÷ ${from} = ${per} g. For ${to}: ${per} × ${to} = ${per * to} g.` };
});
skill('maths', 6, 'algebra', 'Simple equations', () => {
  const n = ri(2, 12), a = ri(2, 6), b = ri(1, 15), c = a * n + b;
  return { prompt: `${a}n + ${b} = ${c}. What is n?`, kind: 'number', answer: n, explain: `Take away ${b}: ${a}n = ${c - b}. Divide by ${a}: n = ${n}.` };
});
skill('maths', 6, 'longdiv', 'Long division', () => {
  const d = ri(11, 25), q = ri(12, 45);
  return { prompt: `${d * q} ÷ ${d} = ?`, kind: 'number', answer: q, explain: `${d} × ${q} = ${d * q}, so ${d * q} ÷ ${d} = ${q}.` };
});
skill('maths', 6, 'mean', 'Mean average', () => {
  const k = ri(3, 5), m = ri(4, 20); let vals = Array.from({ length: k - 1 }, () => ri(Math.max(1, m - 6), m + 6)); const last = m * k - vals.reduce((x, y) => x + y, 0);
  if (last < 1) vals = Array.from({ length: k - 1 }, (_, i) => m + (i % 2 ? -1 : 1));   // keep every number positive
  const all = shuffle([...vals, m * k - vals.reduce((x, y) => x + y, 0)]);
  return { prompt: `Find the mean of ${all.slice(0, -1).join(', ')} and ${all[all.length - 1]}.`, kind: 'number', answer: m, explain: `Add them up (${m * k}) and divide by how many there are (${k}): ${m}.` };
});
skill('maths', 6, 'area', 'Area of triangles', () => {
  const b = 2 * ri(2, 9), h = ri(3, 12);
  return { prompt: `A triangle has a base of ${b} cm and a height of ${h} cm. What is its area?`, kind: 'number', unit: 'cm²', answer: (b * h) / 2, explain: `Area of a triangle = base × height ÷ 2 = ${b} × ${h} ÷ 2 = ${(b * h) / 2} cm².` };
});
skill('maths', 6, 'volume', 'Volume of cuboids', () => {
  const l = ri(2, 10), w = ri(2, 6), h = ri(2, 5);
  return { prompt: `A box is ${l} cm long, ${w} cm wide and ${h} cm high. What is its volume?`, kind: 'number', unit: 'cm³', answer: l * w * h, explain: `Volume = length × width × height = ${l} × ${w} × ${h} = ${l * w * h} cm³.` };
});
skill('maths', 6, 'neg', 'Calculating with negative numbers', () => {
  const a = ri(-12, -1), b = ri(2, 15);
  return Math.random() < 0.5
    ? { prompt: `${sn(a)} + ${b} = ?`, kind: 'number', answer: a + b, explain: `Start at ${sn(a)} and count up ${b}: ${sn(a + b)}.` }
    : { prompt: `${b} − ${b - a} = ?`, kind: 'number', answer: a, explain: `Start at ${b} and count down ${b - a}, past zero: ${sn(a)}.` };
});
skill('maths', 6, 'convert', 'Converting units', () => {
  const [big, small, k] = pick([['km', 'm', 1000], ['kg', 'g', 1000], ['l', 'ml', 1000], ['m', 'cm', 100]]), n = round(ri(11, 95) / 10, 1);
  return { prompt: `How many ${small} are in ${n} ${big}?`, kind: 'number', unit: small, answer: round(n * k, 1), explain: `1 ${big} = ${fmt(k)} ${small}, so ${n} ${big} = ${fmt(round(n * k, 1))} ${small}.` };
});
