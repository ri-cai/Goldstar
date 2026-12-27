// Gold Star: final polish applied to every question as it is made (grammar and money format), and a guard that keeps
// study questions inside the National Curriculum number range for each year.
const SINGULAR = { hours: 'hour', minutes: 'minute', days: 'day', weeks: 'week', years: 'year', metres: 'metre', centimetres: 'centimetre', litres: 'litre', kilograms: 'kilogram', grams: 'gram', coins: 'coin', sweets: 'sweet', apples: 'apple', cakes: 'cake', children: 'child', people: 'person', pounds: 'pound', points: 'point', boxes: 'box', packs: 'pack', bags: 'bag', tickets: 'ticket', books: 'book', pages: 'page', eggs: 'egg', marbles: 'marble', stickers: 'sticker', friends: 'friend', seconds: 'second', months: 'month', teams: 'team', rows: 'row', cards: 'card', pens: 'pen', pencils: 'pencil', sides: 'side', corners: 'corner', legs: 'leg', laps: 'lap', goals: 'goal', trips: 'trip', squares: 'square', stamps: 'stamp', chimes: 'chime', cuts: 'cut', posts: 'post', blocks: 'block', weighings: 'weighing', notes: 'note', groups: 'group', cups: 'cup', bottles: 'bottle', slices: 'slice', biscuits: 'biscuit', toys: 'toy', cars: 'car', birds: 'bird', ducks: 'duck', fish: 'fish' };
const PL_RE = new RegExp('(^|[^\\d.,/])1 (' + Object.keys(SINGULAR).join('|') + ')\\b', 'g');
const AN_STOP = /^(one|once|uni|use|usu|eu|ewe|ukulele|u-|and|is|in|or|to|at|on|as|if|it|are|equals)/i;
function polishText(s) {
  if (typeof s !== 'string' || !s) return s;
  return s.replace(PL_RE, (m, pre, w) => `${pre}1 ${SINGULAR[w]}`)
    .replace(/(^|[^\w’'])([Aa]) ([aeiou][a-z]{2,})/g, (m, pre, a, w) => (AN_STOP.test(w) ? m : `${pre}${a}n ${w}`))
    .replace(/£(\d+)\.(\d)(?!\d)/g, '£$1.$20');
}
function polishQ(q) {
  if (!q || typeof q !== 'object') return q;
  const o = { ...q };
  for (const k of ['prompt', 'explain', 'say', 'answerText']) if (typeof o[k] === 'string') o[k] = polishText(o[k]);
  if (typeof o.answer === 'string' && !o.html) o.answer = polishText(o.answer);
  if (Array.isArray(o.options) && !o.html) o.options = o.options.map(x => (typeof x === 'string' ? polishText(x) : x));
  if (Array.isArray(o.choiceOptions)) o.choiceOptions = o.choiceOptions.map(x => (typeof x === 'string' ? polishText(x) : x));
  return o;
}
// The range guard: in the study subjects, an answer above the year's range (or below zero before Year 4) is swapped for a
// fresh question from the same skill. National Curriculum: Reception to 20, Year 1 to 100, Year 2 to 100 (200 allowed
// for money and measures), Year 3 to 1,000, Year 4 to 10,000, Year 5 to 1,000,000, Year 6 to 10,000,000.
const YEAR_CAP = [20, 100, 200, 1000, 10000, 1000000, 10000000];
const RANGE_EXEMPT = new Set(['life1.emergency']);
function answerValue(q) { if (!q) return null; const a = q.answer; if (typeof a === 'number') return a; if (typeof a !== 'string' || q.html) return null; const m = /^£?(−?-?[\d,]+(?:\.\d+)?)\s*[a-z%°]*$/i.exec(a.trim()); return m ? Number(m[1].replace(/,/g, '').replace('−', '-')) : null; }
function inRange(q, y) { const v = answerValue(q); if (v === null || !isFinite(v)) return true; if (Math.abs(v) > YEAR_CAP[y]) return false; if (v < 0 && y < 4) return false; /* negative numbers are taught from Year 4 */ return true; }
for (const subj of ['maths', 'english', 'life', 'words', 'puzzles']) (CURRICULUM[subj] || []).forEach((list, y) => list.forEach(sk => {
  if (RANGE_EXEMPT.has(sk.id)) return; const gen = sk.gen;
  sk.gen = () => { let q = null; for (let t = 0; t < 15; t++) { q = gen(); if (!q || inRange(q, y)) return q; } return q; };
}));
