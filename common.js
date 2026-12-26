// Gold Star: shared helpers for making questions.
// Every skill is a small generator that makes a fresh question each time:
// { prompt, say?, visual?, kind: 'choice' | 'number' | 'text' | 'coins', options?, html?, answer, explain }
const YEARS = ['Reception', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Year 6'];
const CURRICULUM = { maths: [[], [], [], [], [], [], []], english: [[], [], [], [], [], [], []], life: [[], [], [], [], [], [], []] };

// Genuinely random: the browser's cryptographic random source, used by every question.
if (globalThis.crypto && crypto.getRandomValues) { const buf = new Uint32Array(512); let at = 512; Math.random = () => { if (at >= 512) { crypto.getRandomValues(buf); at = 0; } return buf[at++] / 4294967296; }; }
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));   // a whole number from a to b
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => (typeof n === 'number' ? n.toLocaleString('en-GB', { maximumFractionDigits: 3 }) : String(n));
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const round = (x, dp = 2) => Math.round(x * 10 ** dp) / 10 ** dp;

// The answer plus up to n − 1 different wrong ones, shuffled.
function options(answer, wrongs, n = 4) {
  const out = [String(answer)];
  for (const w of wrongs) {
    const s = String(w);
    if (s && !out.includes(s) && !/NaN|undefined|Infinity/.test(s)) out.push(s);
    if (out.length >= n) break;
  }
  return shuffle(out);
}
// Plausible wrong numbers close to an answer (never below min).
function near(ans, spread = [1, 2, 10], min = 0) {
  const c = [];
  for (const s of spread) c.push(ans + s, ans - s);
  return shuffle(c.filter(x => x >= min && x !== ans).map(x => round(x, 3)));
}
function skill(subject, year, id, name, gen, weight = 1) {
  CURRICULUM[subject][year].push({ id: subject + year + '.' + id, name, gen, subject, year, weight });
}
