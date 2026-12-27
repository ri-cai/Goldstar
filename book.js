// Gold Star: a practice book of hand-written problems (11+ problem solving, and word problems for Years 2 to 6).
// Each item: [question, answer, four wrong answers (11+ only), explanation, check]. The check recomputes the answer.
(function () {
const BOOK11 = {
  pbMoney: ['Problem solving: money', [
    ['A café sells sandwiches for £3.45 and drinks for £1.20. Priya buys 2 sandwiches and 3 drinks and pays with a £20 note. How much change does she get?', '£9.50', ['£10.50', '£8.50', '£9.30', '£11.50'], 'Cost: 2 × £3.45 + 3 × £1.20 = £6.90 + £3.60 = £10.50. Change: £20 − £10.50 = £9.50.', () => 20 - (2 * 3.45 + 3 * 1.2)],
    ['Pencils cost 35p each, or £3.60 for a box of 12. How much do you save by buying the box instead of 12 single pencils?', '60p', ['£4.20', '30p', '£1.20', '5p'], '12 × 35p = £4.20. £4.20 − £3.60 = 60p.', () => 12 * 35 - 360],
    ['A jacket costs £64. In a sale it is reduced by 25%, and then another £8 is taken off at the till. What is the final price?', '£40', ['£56', '£48', '£42', '£39'], '25% of £64 is £16, so £48. Then £48 − £8 = £40. (Taking the £8 off first would give £42, which is wrong here.)', () => 64 * 0.75 - 8],
    ['Tom saves £2.50 every week and already has £14. How many weeks will it take him to have enough for a game costing £39?', '10', ['16', '9', '25', '15'], 'He still needs £39 − £14 = £25. £25 ÷ £2.50 = 10 weeks.', () => (39 - 14) / 2.5],
    ['Three friends share a £27 pizza and £6 of drinks equally. One of them also pays £3 for desserts for everyone, and the others pay her back so that it is fair. How much has each friend paid in the end?', '£12', ['£11', '£13', '£9', '£15'], 'Everything costs £27 + £6 + £3 = £36, shared by 3: £12 each.', () => (27 + 6 + 3) / 3],
    ['A market sells apples at 3 for £1.20 and pears at 4 for £1.80. Ana buys 6 apples and 8 pears. How much does she spend?', '£6.00', ['£3.00', '£5.40', '£6.60', '£12.00'], '6 apples = 2 lots of 3 = £2.40. 8 pears = 2 lots of 4 = £3.60. Total £6.00.', () => 2 * 1.2 + 2 * 1.8],
    ['A cinema ticket costs £8.50 for an adult and £5.75 for a child. How much does it cost for 2 adults and 3 children?', '£34.25', ['£31.50', '£35.25', '£42.50', '£14.25'], '2 × £8.50 = £17.00 and 3 × £5.75 = £17.25. Total £34.25.', () => 2 * 8.5 + 3 * 5.75],
    ['£1 is worth €1.20. Mia changes £150 into euros, spends €126 on holiday, and changes what is left back into pounds at the same rate. How many pounds does she get back?', '£45', ['£54', '£24', '£64.80', '£30'], '£150 = €180. €180 − €126 = €54. €54 ÷ 1.20 = £45.', () => (150 * 1.2 - 126) / 1.2],
  ]],
  pbTime: ['Problem solving: time and journeys', [
    ['A coach leaves at 08:47 and the journey takes 1 hour 38 minutes. At what time does it arrive?', '10:25', ['10:15', '10:35', '09:25', '11:25'], '08:47 + 1 hour = 09:47. Then 38 more minutes: 13 to reach 10:00, and 25 more makes 10:25.', () => { const t = 8 * 60 + 47 + 98; return Math.floor(t / 60) * 100 + (t % 60); }, 1025],
    ['A film lasts 2 hours 15 minutes and finishes at 9:05 pm. At what time did it start?', '6:50 pm', ['7:50 pm', '7:10 pm', '6:40 pm', '11:20 pm'], '9:05 pm − 2 hours = 7:05 pm. Then 15 minutes earlier: 6:50 pm.', () => { const t = 21 * 60 + 5 - 135; return Math.floor(t / 60) * 100 + (t % 60); }, 1850],
    ['A cyclist rides at 12 km per hour for 45 minutes, then at 16 km per hour for 30 minutes. How far does she ride altogether?', '17 km', ['28 km', '14 km', '20 km', '19 km'], '12 × ¾ = 9 km, then 16 × ½ = 8 km. 9 + 8 = 17 km.', () => 12 * 0.75 + 16 * 0.5],
    ['A train travels 150 km in 1 hour 15 minutes. What is its average speed?', '120 km/h', ['130 km/h', '187.5 km/h', '100 km/h', '112.5 km/h'], '1 hour 15 minutes = 1.25 hours. 150 ÷ 1.25 = 120 km per hour.', () => 150 / 1.25],
    ['School starts at 08:50. Each lesson lasts 55 minutes, with 5 minutes between lessons, except that after the second lesson there is a 15-minute break instead. When does the third lesson start?', '11:00', ['10:55', '11:05', '10:45', '11:15'], 'Lesson 1: 08:50–09:45. Lesson 2: 09:50–10:45. Then the 15-minute break: lesson 3 starts at 11:00.', () => { const t = 8 * 60 + 50 + 55 + 5 + 55 + 15; return Math.floor(t / 60) * 100 + (t % 60); }, 1100],
    ['How many seconds are there in 1¼ hours?', '4500', ['7500', '3600', '450', '5400'], '1¼ hours = 75 minutes, and 75 × 60 = 4,500 seconds.', () => 75 * 60],
    ['In a certain year, 1 March is a Tuesday. On what day of the week is 1 April?', 'Friday', ['Thursday', 'Saturday', 'Tuesday', 'Wednesday'], 'March has 31 days, which is 4 weeks and 3 days, so 1 April is 3 days after Tuesday: Friday.', () => ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday'][31 % 7]],
    ['A car uses 6 litres of fuel for every 100 km, and fuel costs £1.50 per litre. How much does the fuel cost for a 250 km journey?', '£22.50', ['£15', '£9', '£37.50', '£25'], '250 km needs 2.5 × 6 = 15 litres. 15 × £1.50 = £22.50.', () => 2.5 * 6 * 1.5],
  ]],
  pbShape: ['Problem solving: shapes and measures', [
    ['A rectangular garden is 12 m by 8 m. A path 1 m wide runs all the way round the inside edge. What is the area of the path?', '36 m²', ['40 m²', '20 m²', '44 m²', '60 m²'], 'The lawn inside is 10 m by 6 m = 60 m². Garden 96 m² − lawn 60 m² = 36 m².', () => 12 * 8 - 10 * 6],
    ['A cube has a total surface area of 150 cm². What is its volume?', '125 cm³', ['25 cm³', '150 cm³', '625 cm³', '216 cm³'], 'Each of the 6 faces is 150 ÷ 6 = 25 cm², so the edge is 5 cm. Volume 5 × 5 × 5 = 125 cm³.', () => Math.sqrt(150 / 6) ** 3],
    ['An isosceles triangle has one angle of 40°, and its other two angles are equal to each other. What size is each of them?', '70°', ['40°', '100°', '140°', '50°'], '180° − 40° = 140°, shared equally: 70° each.', () => (180 - 40) / 2],
    ['A square and an equilateral triangle have the same perimeter. Each side of the square is 9 cm. How long is each side of the triangle?', '12 cm', ['9 cm', '27 cm', '18 cm', '6.75 cm'], 'Perimeter of the square: 4 × 9 = 36 cm. 36 ÷ 3 = 12 cm.', () => (4 * 9) / 3],
    ['A jug holds 2.4 litres of juice. How many 150 ml cups can be filled from it?', '16', ['160', '15', '24', '1.6'], '2.4 litres = 2,400 ml. 2,400 ÷ 150 = 16.', () => 2400 / 150],
    ['A map has a scale of 1 : 25 000. Two villages are 6 cm apart on the map. How far apart are they in real life?', '1.5 km', ['15 km', '150 km', '0.15 km', '25 km'], '6 × 25,000 = 150,000 cm = 1,500 m = 1.5 km.', () => (6 * 25000) / 100000],
    ['A rectangle has a perimeter of 30 cm, and its length is twice its width. What is its area?', '50 cm²', ['30 cm²', '45 cm²', '200 cm²', '25 cm²'], 'Length + width = 15, and length = 2 × width, so width 5 cm and length 10 cm. Area 50 cm².', () => 5 * 10],
    ['Each interior angle of a regular polygon is 140°. How many sides does it have?', '9', ['7', '8', '10', '14'], 'Each exterior angle is 180° − 140° = 40°, and they add to 360°: 360 ÷ 40 = 9 sides.', () => 360 / (180 - 140)],
  ]],
  pbNumber: ['Problem solving: number puzzles', [
    ['I think of a number, multiply it by 4 and subtract 7. The answer is 37. What was my number?', '11', ['7.5', '9', '12', '44'], 'Work backwards: 37 + 7 = 44, then 44 ÷ 4 = 11.', () => (37 + 7) / 4],
    ['Three consecutive odd numbers add up to 51. What is the largest of them?', '19', ['17', '15', '21', '25'], 'The middle one is 51 ÷ 3 = 17, so they are 15, 17 and 19.', () => 51 / 3 + 2],
    ['What is the smallest number greater than 1 that leaves a remainder of 1 when divided by 2, by 3, by 4 and by 5?', '61', ['121', '31', '41', '59'], 'It is 1 more than a number divisible by 2, 3, 4 and 5. The smallest such number is 60, so 61.', () => { for (let n = 2; ; n++) if ([2, 3, 4, 5].every(d => n % d === 1)) return n; }],
    ['Ali is 3 times as old as his sister. In 6 years’ time he will be twice as old as her. How old is Ali now?', '18', ['6', '12', '24', '9'], 'Try it: sister 6, Ali 18. In 6 years: 12 and 24, and 24 is twice 12. ✓', () => { for (let s = 1; s < 50; s++) if (3 * s + 6 === 2 * (s + 6)) return 3 * s; }],
    ['A number is a multiple of 7, lies between 50 and 100, and its digits add up to 10. What is the number?', '91', ['73', '64', '82', '55'], 'The multiples of 7 there are 56, 63, 70, 77, 84, 91, 98. Only 91 has digits adding to 10.', () => { const r = []; for (let n = 51; n < 100; n++) if (n % 7 === 0 && Math.floor(n / 10) + (n % 10) === 10) r.push(n); return r.length === 1 ? r[0] : NaN; }],
    ['What is 0.4 of ⅗ of 250?', '60', ['150', '100', '40', '90'], '⅗ of 250 = 150, and 0.4 × 150 = 60.', () => 0.4 * (3 / 5) * 250],
    ['Each term of a sequence is made by doubling the term before and subtracting 3. The first term is 5. What is the fifth term?', '35', ['19', '67', '37', '29'], '5 → 7 → 11 → 19 → 35.', () => { let t = 5; for (let i = 1; i < 5; i++) t = 2 * t - 3; return t; }],
    ['A box has 3 more red counters than blue ones, and twice as many green counters as red ones. There are 49 counters altogether. How many are blue?', '10', ['13', '26', '12', '9'], 'Blue b, red b + 3, green 2(b + 3): b + b + 3 + 2b + 6 = 4b + 9 = 49, so b = 10.', () => { for (let b = 0; b < 49; b++) if (b + (b + 3) + 2 * (b + 3) === 49) return b; }],
  ]],
  pbData: ['Problem solving: data and logic', [
    ['The mean of five numbers is 8. Four of them are 5, 7, 9 and 12. What is the fifth number?', '7', ['8', '33', '6', '9'], 'Five numbers with mean 8 total 40. 40 − (5 + 7 + 9 + 12) = 40 − 33 = 7.', () => 5 * 8 - (5 + 7 + 9 + 12)],
    ['In a survey of 120 pupils, ⅜ walk to school, 25% come by car and the rest take the bus. How many take the bus?', '45', ['30', '75', '50', '40'], 'Walk: ⅜ × 120 = 45. Car: 25% of 120 = 30. Bus: 120 − 45 − 30 = 45.', () => 120 - (3 / 8) * 120 - 0.25 * 120],
    ['A pie chart shows how 60 children travel to school. The angle for “cycle” is 72°. How many children cycle?', '12', ['72', '20', '6', '15'], '72° is 72/360 = ⅕ of the circle, and ⅕ of 60 = 12.', () => (72 / 360) * 60],
    ['Five children are 132 cm, 128 cm, 140 cm, 128 cm and 137 cm tall. What is the median height?', '132 cm', ['128 cm', '133 cm', '140 cm', '12 cm'], 'In order: 128, 128, 132, 137, 140. The middle one is 132 cm. (133 cm is the mean and 128 cm the mode.)', () => [132, 128, 140, 128, 137].sort((a, b) => a - b)[2]],
    ['Ella, Finn and Gus ran a race with no ties. Ella did not win, and Finn finished after Gus. Who won?', 'Gus', ['Finn', 'Ella', 'It could be any of them', 'It cannot be worked out'], 'Finn finished after Gus, so Finn didn’t win; Ella didn’t win either. So Gus won.', () => { const P = [['E', 'F', 'G'], ['E', 'G', 'F'], ['F', 'E', 'G'], ['F', 'G', 'E'], ['G', 'E', 'F'], ['G', 'F', 'E']].filter(o => o[0] !== 'E' && o.indexOf('F') > o.indexOf('G')); return new Set(P.map(o => o[0])).size === 1 ? { G: 'Gus' }[P[0][0]] : 'many'; }],
    ['In a class, everyone who plays chess also plays the piano. 12 children play the piano, and 5 of them do not play chess. How many play chess?', '7', ['12', '5', '17', '0'], 'All the chess players are among the 12 pianists, and 5 of those don’t play chess: 12 − 5 = 7.', () => 12 - 5],
    ['In a vote, red got 7 votes, blue got 12 and green got 11. What fraction of the votes went to blue, in its simplest form?', '2/5', ['1/3', '3/5', '7/30', '11/30'], '12 out of 30 votes: 12/30 = 2/5.', () => '2/5'],
    ['Amir’s scores in a game were 4, 6, 3, 6 and 1. By how much does his highest score beat his lowest?', '5', ['6', '4', '20', '1'], 'Highest 6, lowest 1: the range is 6 − 1 = 5.', () => 6 - 1],
  ]],
};
const parse = s => { const t = String(s).replace(/[£,]|cm³|cm²|m²|cm|km\/h|km|p$|°/g, '').replace(/(\d)p/, '$1').trim(); if (/^\d+:\d\d$/.test(t)) return +t.replace(':', ''); if (/^\d+:\d\d pm$/.test(t)) { const [h, m] = t.replace(' pm', '').split(':').map(Number); return (h + 12) * 100 + m; } return isNaN(Number(t)) ? t : Number(t); };
for (const [id, [name, items]] of Object.entries(BOOK11)) skill('m11', 0, id, name, () => {
  const [q, a, w, ex] = pick(items);
  return { prompt: q, kind: 'choice', abc: true, level: 3, wide: true, options: shuffle([a, ...w]), answer: a, explain: ex };
}, 0.9);
const BOOKY = {
  2: [['Sam has 23 stickers. He gives 8 to his sister and then buys 5 more. How many stickers does he have now?', 20, 'stickers', '23 − 8 = 15, then 15 + 5 = 20.', () => 23 - 8 + 5],
      ['There are 4 rows of chairs with 5 chairs in each row, but 3 chairs are broken. How many chairs can be used?', 17, 'chairs', '4 × 5 = 20 chairs, and 20 − 3 = 17.', () => 4 * 5 - 3],
      ['A pencil costs 15p. How much do 3 pencils cost?', 45, 'p', '15 + 15 + 15 = 45p.', () => 3 * 15],
      ['Mia reads 6 pages every day. How many pages does she read in a week?', 42, 'pages', 'A week has 7 days: 7 × 6 = 42.', () => 7 * 6]],
  3: [['A baker makes 48 buns and puts them into bags of 6. She sells 5 bags. How many bags are left?', 3, 'bags', '48 ÷ 6 = 8 bags, and 8 − 5 = 3.', () => 48 / 6 - 5],
      ['A bus has 52 seats. 29 people get on at the first stop and 14 more at the next. How many seats are still empty?', 9, 'seats', '29 + 14 = 43 people, and 52 − 43 = 9.', () => 52 - 29 - 14],
      ['Ben has £2. He buys a comic for 85p and a drink for 70p. How much change does he get?', 45, 'p', '85p + 70p = 155p. £2 = 200p, and 200 − 155 = 45p.', () => 200 - 85 - 70],
      ['A ribbon is 1 metre long. Leah cuts off 35 cm and then another 40 cm. How much ribbon is left?', 25, 'cm', '1 m = 100 cm. 100 − 35 − 40 = 25 cm.', () => 100 - 35 - 40]],
  4: [['A school trip costs £7 per child, and 34 children go. How much does the trip cost altogether?', 238, '£', '34 × 7 = 30 × 7 + 4 × 7 = 210 + 28 = £238.', () => 34 * 7],
      ['A farmer has 156 eggs and packs them into boxes of 12. How many full boxes can he make?', 13, 'boxes', '12 × 13 = 156, so exactly 13 boxes.', () => Math.floor(156 / 12)],
      ['A swimming pool is 25 m long. Zoe swims 14 lengths. How far does she swim?', 350, 'm', '14 × 25 = 350 m.', () => 14 * 25],
      ['How many minutes are there from 4:35 pm to 6:15 pm?', 100, 'minutes', '4:35 to 5:35 is 60 minutes, 5:35 to 6:00 is 25, and 6:00 to 6:15 is 15. 60 + 25 + 15 = 100.', () => (18 * 60 + 15) - (16 * 60 + 35)]],
  5: [['A recipe for 4 people uses 300 g of flour. How much flour is needed for 10 people?', 750, 'g', '300 ÷ 4 = 75 g per person, and 75 × 10 = 750 g.', () => (300 / 4) * 10],
      ['A shop sells 3 notebooks for £2.25. How much would 8 notebooks cost?', 6, '£', 'One notebook costs £2.25 ÷ 3 = 75p, and 8 × 75p = £6.', () => (2.25 / 3) * 8],
      ['A tank holds 45 litres and is ⅔ full. How many more litres are needed to fill it?', 15, 'litres', '⅔ of 45 = 30 litres, and 45 − 30 = 15.', () => 45 - (2 / 3) * 45],
      ['The temperature is −4°C at 6 am and rises by 11 degrees by noon. What is the temperature at noon?', 7, '°C', 'Count up from −4: 4 degrees to reach 0, then 7 more: 7°C.', () => -4 + 11]],
  6: [['A car travels 210 miles in 3 hours 30 minutes. What is its average speed in miles per hour?', 60, 'mph', '3 hours 30 minutes = 3.5 hours. 210 ÷ 3.5 = 60.', () => 210 / 3.5],
      ['A coat costs £80. Its price goes up by 10% and then comes down by 10%. What is the final price?', 79.2, '£', 'Up 10%: £88. Down 10% of £88 = £8.80: £79.20. It doesn’t return to £80, because the second 10% is of a bigger amount.', () => 80 * 1.1 * 0.9],
      ['The ratio of boys to girls in a club is 3 : 5, and there are 40 children. How many are girls?', 25, 'girls', '3 + 5 = 8 parts, so 1 part = 5 children. Girls: 5 × 5 = 25.', () => (40 / 8) * 5],
      ['A cuboid is 8 cm long, 5 cm wide and 3 cm high. What is its total surface area?', 158, 'cm²', 'Faces: 8 × 5 = 40, 8 × 3 = 24, 5 × 3 = 15, each twice: 2 × (40 + 24 + 15) = 158 cm².', () => 2 * (8 * 5 + 8 * 3 + 5 * 3)]],
};
for (const [y, items] of Object.entries(BOOKY)) skill('maths', +y, 'book' + y, 'Word problems', () => {
  const [q, a, unit, ex] = pick(items);
  return { prompt: q, kind: 'number', answer: a, unit: unit === '£' ? '£' : unit, explain: ex };
}, 1);
globalThis.__GSBOOK = { BOOK11, BOOKY, parse };   // for the checks
})();
