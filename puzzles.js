// Gold Star: Puzzles. Thinking and planning, not schoolwork. Every move puzzle is checked by a solver,
// so the app knows the fewest moves needed and allows a few extra for each age.
CURRICULUM.puzzles = [[], [], [], [], [], [], []];
const SLACK_TOWER = [3, 3, 2, 2, 2, 1, 1], SLACK_SLIDE = [6, 5, 5, 4, 4, 3, 3];

/* ---------- Copy the towers (the Tower of London planning task) ---------- */
const TOL_CAP = [3, 2, 1];
const tolKey = s => s.map(p => p.join('')).join('|');
function tolMoves(s) {
  const out = [];
  for (let a = 0; a < 3; a++) if (s[a].length) for (let b = 0; b < 3; b++) if (b !== a && s[b].length < TOL_CAP[b]) { const t = s.map(p => p.slice()); t[b].push(t[a].pop()); out.push(t); }
  return out;
}
let TOL = null;
function tolTable() {   // all 36 arrangements and the fewest moves between every pair
  if (TOL) return TOL;
  const start = [['r', 'b', 'y'], [], []], states = new Map([[tolKey(start), start]]), q = [start];
  while (q.length) { const s = q.shift(); for (const t of tolMoves(s)) { const k = tolKey(t); if (!states.has(k)) { states.set(k, t); q.push(t); } } }
  const keys = [...states.keys()], dist = {};
  for (const k of keys) { const d = { [k]: 0 }, qq = [states.get(k)]; while (qq.length) { const s = qq.shift(), ks = tolKey(s); for (const t of tolMoves(s)) { const kt = tolKey(t); if (d[kt] == null) { d[kt] = d[ks] + 1; qq.push(t); } } } dist[k] = d; }
  return (TOL = { states, keys, dist });
}
const TOWER_RANGE = [[1, 2], [2, 3], [3, 3], [3, 4], [4, 5], [5, 6], [6, 8]];
for (let y = 0; y < 7; y++) skill('puzzles', y, 'tower', 'Copy the towers', () => {
  const T = tolTable(), [lo, hi] = TOWER_RANGE[y];
  let goal, start, d;
  for (let i = 0; i < 400; i++) { goal = pick(T.keys); const cands = T.keys.filter(k => T.dist[goal][k] >= lo && T.dist[goal][k] <= hi); if (cands.length) { start = pick(cands); d = T.dist[goal][start]; break; } }
  return { kind: 'tower', prompt: 'Move the balls to make your towers look like the picture.', start: T.states.get(start), goal: T.states.get(goal), min: d, limit: d + SLACK_TOWER[y], answer: 'solved', explain: `It can be done in ${d} move${d === 1 ? '' : 's'}. Plan which ball needs to go at the bottom first.` };
}, 1.3);

/* ---------- Ball to the hole (sliding blocks) ---------- */
const SLIDE_SET = [[4, 2, 2, 4], [4, 2, 3, 5], [4, 3, 4, 6], [5, 3, 5, 7], [5, 4, 6, 9], [5, 5, 8, 11], [5, 5, 9, 14]];   // size, blocks, fewest moves from, to
function slideCells(b) { return b.o === 'h' ? [[b.r, b.c], [b.r, b.c + 1]] : [[b.r, b.c], [b.r + 1, b.c]]; }
function slideOcc(N, ball, blocks, skip = -1) {
  const g = Array.from({ length: N }, () => Array(N).fill(0));
  blocks.forEach((b, i) => { if (i !== skip) slideCells(b).forEach(([r, c]) => (g[r][c] = 1)); });
  if (ball && skip !== 'ball') g[ball[0]][ball[1]] = 2;
  return g;
}
function slideNext(N, st) {   // every position one move away
  const out = [], g = slideOcc(N, st.ball, st.blocks), free = (r, c) => r >= 0 && c >= 0 && r < N && c < N && !g[r][c];
  for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const r = st.ball[0] + dr, c = st.ball[1] + dc; if (free(r, c)) out.push({ ball: [r, c], blocks: st.blocks }); }
  st.blocks.forEach((b, i) => {
    const steps = b.o === 'h' ? [[0, -1, b.r, b.c - 1], [0, 1, b.r, b.c + 2]] : [[-1, 0, b.r - 1, b.c], [1, 0, b.r + 2, b.c]];
    for (const [dr, dc, tr, tc] of steps) if (free(tr, tc)) { const nb = st.blocks.slice(); nb[i] = { ...b, r: b.r + dr, c: b.c + dc }; out.push({ ball: st.ball, blocks: nb }); }
  });
  return out;
}
const slideKey = st => st.ball.join(',') + ';' + st.blocks.map(b => b.r + ',' + b.c).join(';');
function slideSolve(N, st, hole, cap = 60000) {   // fewest moves for the ball to reach the hole, or -1
  const seen = new Set([slideKey(st)]); let frontier = [st], d = 0;
  while (frontier.length && seen.size < cap) {
    if (frontier.some(s => s.ball[0] === hole[0] && s.ball[1] === hole[1])) return d;
    const nxt = [];
    for (const s of frontier) for (const t of slideNext(N, s)) { const k = slideKey(t); if (!seen.has(k)) { seen.add(k); nxt.push(t); } }
    frontier = nxt; d++;
  }
  return -1;
}
function ballOnlyReach(N, st, hole) {   // can the ball get there without moving any block?
  const g = slideOcc(N, null, st.blocks), seen = new Set([st.ball.join()]), q = [st.ball];
  while (q.length) { const [r, c] = q.shift(); if (r === hole[0] && c === hole[1]) return true; for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const nr = r + dr, nc = c + dc; if (nr >= 0 && nc >= 0 && nr < N && nc < N && !g[nr][nc] && !seen.has(nr + ',' + nc)) { seen.add(nr + ',' + nc); q.push([nr, nc]); } } }
  return false;
}
function slidePuzzle(y) {
  const [N, nb, lo, hi] = SLIDE_SET[y];
  for (let relax = 0; relax < 4; relax++) for (let tries = 0; tries < 250; tries++) {
    const hole = pick([[0, ri(0, N - 1)], [N - 1, ri(0, N - 1)], [ri(0, N - 1), 0], [ri(0, N - 1), N - 1]]), blocks = [];
    for (let k = 0, guard = 0; k < nb && guard < 80; guard++) {
      const o = Math.random() < 0.5 ? 'h' : 'v', b = { o, r: ri(0, o === 'v' ? N - 2 : N - 1), c: ri(0, o === 'h' ? N - 2 : N - 1) }, g = slideOcc(N, null, blocks);
      if (slideCells(b).some(([r, c]) => g[r][c] || (r === hole[0] && c === hole[1]))) continue;
      blocks.push(b); k++;
    }
    const g = slideOcc(N, null, blocks), empty = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!g[r][c] && !(r === hole[0] && c === hole[1])) empty.push([r, c]);
    if (!empty.length) continue;
    const st = { ball: pick(empty), blocks };
    if (ballOnlyReach(N, st, hole)) continue;   // it must need some block moves
    const d = slideSolve(N, st, hole);
    if (d >= Math.max(1, lo - relax) && d <= hi + relax) return { N, ball: st.ball, blocks, hole, min: d };
  }
  return null;
}
for (let y = 0; y < 7; y++) skill('puzzles', y, 'slide', 'Ball to the hole', () => {
  const p = slidePuzzle(y) || slidePuzzle(Math.max(0, y - 1));
  return { kind: 'slide', prompt: 'Slide the blocks so the ball can roll into the hole.', ...p, limit: p.min + SLACK_SLIDE[y], answer: 'solved', explain: `It can be done in ${p.min} moves. Look for the block in the way first.` };
}, 1.3);

/* ---------- Patterns and odd one out ---------- */
const PCOL = ['#2F80ED', '#8E5CF7', '#F5A524', '#22A06B', '#F06A43'];
const PSHAPES = {
  circle: '<circle cx="30" cy="30" r="20"/>', square: '<rect x="11" y="11" width="38" height="38" rx="3"/>', triangle: '<polygon points="30,8 52,50 8,50"/>',
  star: '<polygon points="30,7 36,22 52,23 40,33 44,49 30,40 16,49 20,33 8,23 24,22"/>', diamond: '<polygon points="30,6 52,30 30,54 8,30"/>',
  arrow: '<polygon points="30,6 50,28 38,28 38,54 22,54 22,28 10,28"/>',
};
const tile = (shape, col, rot = 0, count = 1) => {
  if (count > 1) { const pos = [[30, 30], [18, 18, 42, 42], [16, 16, 30, 30, 44, 44], [18, 18, 42, 18, 18, 42, 42, 42], [16, 16, 44, 16, 30, 30, 16, 44, 44, 44], [16, 14, 44, 14, 16, 30, 44, 30, 16, 46, 44, 46]][count - 1]; let d = ''; for (let i = 0; i < pos.length; i += 2) d += `<circle cx="${pos[i]}" cy="${pos[i + 1]}" r="7"/>`; return `<svg class="ptile" viewBox="0 0 60 60" fill="${col}" stroke="#1D2B4F" stroke-width="2">${d}</svg>`; }
  return `<svg class="ptile" viewBox="0 0 60 60"><g fill="${col}" stroke="#1D2B4F" stroke-width="2.5" stroke-linejoin="round" transform="rotate(${rot} 30 30)">${PSHAPES[shape]}</g></svg>`;
};
const seqVisual = items => `<div class="seq">${items.join('')}<span class="ptile qmark">?</span></div>`;
function nextQ(y) {
  const shapes = shuffle(Object.keys(PSHAPES).filter(s => s !== 'arrow')), cols = shuffle(PCOL);
  let items, right, wrong;
  if (y === 0) { const a = tile(shapes[0], cols[0]), b = tile(shapes[0], cols[1]); items = [a, b, a, b, a]; right = b; wrong = [a, tile(shapes[0], cols[2])]; }
  else if (y === 1) {
    if (Math.random() < 0.5) { const s = [0, 1, 2].map(i => tile(shapes[i], cols[i])); items = [s[0], s[1], s[2], s[0], s[1]]; right = s[2]; wrong = [s[0], s[1], tile(shapes[3], cols[3])]; }
    else { const a = tile(shapes[0], cols[0]), b = tile(shapes[1], cols[1]); items = [a, a, b, a, a]; right = b; wrong = [a, tile(shapes[2], cols[2])]; }
  } else if (y === 2) { const c = cols[0], st = ri(1, 2), up = Math.random() < 0.7; const ns = up ? [st, st + 1, st + 2, st + 3] : [6, 5, 4, 3]; items = ns.map(n => tile('circle', c, 0, n)); const nx = up ? st + 4 : 2; right = tile('circle', c, 0, nx); wrong = [tile('circle', c, 0, up ? nx - 1 : 3), tile('circle', c, 0, up ? Math.min(6, nx + 1) : 1), tile('circle', cols[1], 0, nx)]; }
  else if (y === 3) { const step = pick([90, 45]), r0 = pick([0, 90, 180]), c = cols[0]; items = [0, 1, 2, 3].map(i => tile('arrow', c, r0 + i * step)); right = tile('arrow', c, r0 + 4 * step); wrong = [tile('arrow', c, r0 + 3 * step), tile('arrow', c, r0 + 4 * step + 90), tile('arrow', c, r0 + 4 * step + 180)]; }
  else if (y === 4) { const sh = shapes.slice(0, 3), cc = cols.slice(0, 2), at = i => tile(sh[i % 3], cc[i % 2]); items = [0, 1, 2, 3, 4].map(at); right = at(5); wrong = [tile(sh[5 % 3], cc[0]), tile(sh[4 % 3], cc[1]), tile(sh[0], cc[1])]; }
  else return matrixQ(y);
  return { prompt: 'What comes next?', visual: seqVisual(items), kind: 'choice', html: true, options: options(right, shuffle(wrong)), answer: right, explain: 'Look for what repeats or changes each time, then carry it on.' };
}
function matrixQ(y) {   // a 3 × 3 grid with one piece missing
  const shapes = shuffle(Object.keys(PSHAPES).filter(s => s !== 'arrow')).slice(0, 3), cols = shuffle(PCOL).slice(0, 3);
  const cell = y === 5 ? (r, c) => tile(shapes[(r + c) % 3], cols[r]) : (r, c) => tile('circle', cols[r], 0, c + 1 + r);   // Year 5: each shape once per row; Year 6: one more dot each step
  const mr = ri(0, 2), mc = ri(0, 2), grid = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) grid.push(r === mr && c === mc ? '<span class="ptile qmark">?</span>' : cell(r, c));
  const right = cell(mr, mc), wrong = y === 5 ? [tile(shapes[(mr + mc + 1) % 3], cols[mr]), tile(shapes[(mr + mc) % 3], cols[(mr + 1) % 3]), tile(shapes[(mr + mc + 2) % 3], cols[(mr + 2) % 3])] : [tile('circle', cols[mr], 0, Math.max(1, mc + mr)), tile('circle', cols[mr], 0, Math.min(6, mc + 2 + mr)), tile('circle', cols[(mr + 1) % 3], 0, mc + 1 + mr)];
  return { prompt: 'Which piece is missing?', visual: `<div class="matrix">${grid.join('')}</div>`, kind: 'choice', html: true, options: options(right, wrong), answer: right, explain: y === 5 ? 'Each row has one of each shape, and each row keeps its colour.' : 'Each row keeps its colour, and each step to the right adds one more dot.' };
}
for (let y = 0; y < 7; y++) skill('puzzles', y, 'next', y >= 5 ? 'Missing pieces' : 'What comes next?', () => nextQ(y), 1);
function oddQ(y) {
  const shapes = shuffle(Object.keys(PSHAPES).filter(s => s !== 'arrow')), cols = shuffle(PCOL);
  let same, odd, why;
  if (y <= 1) { same = [0, 1, 2].map(() => tile(shapes[0], cols[0])); odd = tile(shapes[1], cols[0]); why = 'It is a different shape.'; }
  else if (y <= 3) { same = [0, 1, 2].map(i => tile(shapes[0], cols[i])); odd = tile(shapes[1], cols[3]); why = 'The others are all the same shape in different colours.'; }
  else if (y === 4) { const r = pick([0, 90, 180, 270]); same = [0, 1, 2].map(i => tile('arrow', cols[i], r)); odd = tile('arrow', cols[3], r + pick([45, 90, 180])); why = 'The others all point the same way.'; }
  else { const evens = shuffle([2, 4, 6]), o = pick([1, 3, 5]); same = evens.map((n, i) => tile('circle', cols[i], 0, n)); odd = tile('circle', cols[3], 0, o); why = `The others have an even number of dots; this one has ${o}.`; }
  return { prompt: 'Which one is the odd one out?', kind: 'choice', html: true, options: shuffle([...same.map((s, i) => s.replace('class="ptile"', `class="ptile" data-k="${i}"`)), odd]), answer: odd, explain: why };
}
for (let y = 0; y < 7; y++) skill('puzzles', y, 'odd', 'Odd one out', () => oddQ(y), 0.8);
