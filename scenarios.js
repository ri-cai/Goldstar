// Gold Star: scenarios. The same calculation told as many different real situations, so questions don't feel the same.
// Each situation is tagged with the biggest number it suits: S (up to 100), M (up to 10,000) or L (any size).
const SCN_PEOPLE = 'Sarah:f Tom:m Aisha:f Leo:m Maya:f Ben:m Priya:f Sam:m Zara:f Ollie:m Chloe:f Kofi:m Mia:f Noah:m Amelia:f Jack:m Isla:f Harry:m Ava:f Oscar:m Freya:f Arjun:m Fatima:f Lucas:m Ruby:f Yusuf:m Grace:f Ethan:m Sofia:f Ibrahim:m Lily:f Theo:m Hannah:f Daniel:m Ella:f Layla:f George:m Nia:f Rohan:m Erin:f Kai:m Ivy:f Max:m Leah:f Felix:m Rosa:f Hugo:m Anya:f Dev:m Esme:f'.split(' ').map(x => x.split(':'));
const SCN = {
  add: `S|{n} has {a} stickers and is given {b} more. How many stickers does {he} have now?
S|There are {a} ducks on the pond, and {b} more land on it. How many ducks are on the pond now?
S|{n} read {a} pages on Saturday and {b} pages on Sunday. How many pages did {he} read altogether?
S|A bus has {a} people on it. At the next stop, {b} more get on. How many people are on the bus now?
S|In a game, {n} scored {a} points and then another {b} points. What was {his} total score?
S|A baker made {a} rolls in the morning and {b} rolls in the afternoon. How many rolls did the baker make?
S|A box holds {a} red beads and {b} blue beads. How many beads are in the box?
S|{n} walked {a} metres to the park and then {b} metres to the shop. How many metres did {he} walk?
S|Class 4 collected {a} cans on Monday and {b} cans on Tuesday. How many cans did they collect?
S|{n} had {a}p in a purse and found {b}p down the sofa. How many pence does {he} have now?
S|A farmer has {a} sheep in one field and {b} sheep in another. How many sheep does the farmer have?
S|There were {a} children and {b} adults at a party. How many people were at the party?
S|{n} planted {a} tulips and {b} daffodils. How many bulbs did {he} plant?
S|A shop sold {a} ice creams before lunch and {b} after lunch. How many ice creams were sold?
S|One jar holds {a} marbles and another holds {b}. How many marbles are there altogether?
S|A plant was {a} cm tall and then grew another {b} cm. How tall is it now, in centimetres?
S|There are {a} cars in a car park, and then {b} more arrive. How many cars are there now?
S|A cricket team scored {a} runs in the first innings and {b} in the second. How many runs did they score?
S|{n} has {a} football cards and buys a pack of {b}. How many cards does {he} have now?
S|A puppy weighed {a} kg and has put on {b} kg. How many kilograms does it weigh now?
S|On a nature walk, {n} spotted {a} birds and {b} butterflies. How many creatures did {he} spot?
S|A recipe needs {a} g of butter for the cake and {b} g for the icing. How many grams of butter is that?
S|The first film lasts {a} minutes and the second lasts {b} minutes. How many minutes do they last together?
S|{n} swam {a} lengths on Monday and {b} lengths on Wednesday. How many lengths did {he} swim?
S|A choir has {a} girls and {b} boys. How many singers are in the choir?
M|A school has {a} pupils, and {b} new pupils join this year. How many pupils does it have now?
M|A cinema sold {a} tickets on Saturday and {b} on Sunday. How many tickets did it sell that weekend?
M|A charity raised £{a} in May and £{b} in June. How many pounds did it raise altogether?
M|A farm grew {a} kg of potatoes and {b} kg of carrots. How many kilograms of vegetables did it grow?
M|A train carried {a} passengers in the morning and {b} in the evening. How many passengers was that?
M|A website had {a} visitors yesterday and {b} today. How many visitors has it had over the two days?
M|A lorry delivered {a} bottles to one shop and {b} bottles to another. How many bottles did it deliver?
M|The council planted {a} trees last year and {b} this year. How many trees has it planted?
M|A museum had {a} visitors in March and {b} in April. How many visitors did it have in the two months?
M|A football club sold {a} home shirts and {b} away shirts. How many shirts did it sell?
M|A library has {a} fiction books and {b} non-fiction books. How many books does it have?
M|A bakery used {a} eggs last week and {b} eggs this week. How many eggs is that?
M|A plane flew {a} km on Monday and {b} km on Tuesday. How many kilometres did it fly?
M|A garden centre sold {a} plants in spring and {b} in summer. How many plants did it sell?
M|A swimming pool had {a} swimmers in July and {b} in August. How many swimmers came in the two months?
M|A toy factory made {a} teddies and {b} robots. How many toys did it make?
L|A stadium held {a} fans at the first match and {b} at the second. How many fans came to the two matches?
L|A country grew {a} tonnes of wheat one year and {b} tonnes the next. How many tonnes is that altogether?
L|A city has {a} houses and {b} flats. How many homes does it have?
L|A space probe travelled {a} km on one day and {b} km the next. How many kilometres did it travel?
L|A music festival sold {a} tickets online and {b} at the gate. How many tickets did it sell?
L|One town has {a} people living in it and the next town has {b}. How many people live in the two towns?
L|A ship carried {a} containers on its first trip and {b} on its second. How many containers did it carry?
L|A game app was downloaded {a} times in its first month and {b} times in its second. How many downloads is that?
L|A reservoir held {a} litres of water, and the rain added {b} litres. How many litres does it hold now?
L|An airport had {a} passengers in January and {b} in February. How many passengers was that?
L|A national park has {a} oak trees and {b} beech trees. How many trees is that?
M|A zoo had {a} visitors on Saturday and {b} on Sunday. How many visitors did it have that weekend?
M|A recycling centre collected {a} bottles in one week and {b} the next. How many bottles was that?
M|A hospital car park had {a} cars in the morning and {b} more by the afternoon. How many cars came that day?
M|An orchard picked {a} apples on Monday and {b} on Tuesday. How many apples were picked?
M|A school raised £{a} at the summer fair and £{b} at the winter fair. How many pounds did it raise?
M|A ferry carried {a} cars in the morning and {b} in the afternoon. How many cars did it carry?
M|A bookshop sold {a} books in June and {b} in July. How many books did it sell over the two months?
M|A marathon has {a} runners from the town and {b} from elsewhere. How many runners are there?
M|A beekeeper collected {a} g of honey in spring and {b} g in summer. How many grams did she collect?
M|A car drove {a} miles in the first week and {b} miles in the second. How many miles did it drive?
M|A theatre sold {a} tickets for the matinee and {b} for the evening show. How many tickets did it sell?
M|A post office handled {a} letters and {b} parcels. How many items did it handle?
M|A cafe served {a} drinks and {b} meals in a week. How many items did it serve?
M|A walker climbed {a} m to one peak and then {b} m to the next. How many metres did the walker climb?
M|A youth club had {a} members and {b} more joined. How many members does it have now?
M|A pet shop sold {a} bags of dog food and {b} bags of cat food. How many bags did it sell?
M|A wind farm made {a} units of power on Monday and {b} on Tuesday. How many units is that?
M|A supermarket sold {a} bananas and {b} oranges. How many pieces of fruit did it sell?
M|A charity shop received {a} books and {b} toys. How many items did it receive?
M|A train line carried {a} passengers on weekdays and {b} at the weekend. How many passengers was that?
M|A craft fair had {a} visitors on its first day and {b} on its second. How many visitors came?
M|A town bought {a} new bins and {b} new benches. How many items did it buy?
M|A safari park counted {a} visitors' cars in the morning and {b} in the afternoon. How many cars came?
M|A nursery planted {a} seeds in trays and {b} seeds in pots. How many seeds were planted?
M|A water park had {a} visitors in July and {b} in August. How many visitors came in the two months?`,
  sub: `S|{n} had {a} sweets and ate {b}. How many sweets are left?
S|A tree had {a} apples, and {b} fell off in the wind. How many apples are still on the tree?
S|There were {a} people on a train, and {b} got off at the station. How many are still on the train?
S|{n} had {a}p and spent {b}p on a comic. How many pence does {he} have left?
S|A ribbon is {a} cm long. {n} cuts off {b} cm. How many centimetres of ribbon are left?
S|A book has {a} pages and {n} has read {b} of them. How many pages are left to read?
S|A car park has {a} spaces and {b} of them are taken. How many spaces are free?
S|{n} scored {a} points and {his} friend scored {b}. How many more points did {n} score?
S|There were {a} biscuits in the tin. Now there are {b}. How many biscuits have been eaten?
S|A class has {a} children, and {b} are off sick. How many children are in school?
S|A bag held {a} balloons. {b} of them popped. How many balloons are left?
S|{n} needs {a} stickers to fill the album and has {b}. How many more stickers does {he} need?
S|A pond had {a} frogs. {b} hopped away. How many frogs are still in the pond?
S|{n} is {a} cm tall and {his} little brother is {b} cm tall. How many centimetres taller is {n}?
S|A cake was cut into {a} slices and {b} were eaten. How many slices are left?
S|A jug holds {a} ml of juice and {b} ml is poured out. How many millilitres are left?
S|A game started at {a} lives and {n} lost {b} of them. How many lives are left?
S|There are {a} chairs in the hall and {b} children sitting on them. How many chairs are empty?
S|A shop had {a} loaves and sold {b}. How many loaves are left?
S|{n} has {a} minutes to finish a test and has used {b}. How many minutes are left?
S|A dog had {a} treats in its bowl and ate {b}. How many treats are left?
S|The temperature was {a}°C at lunchtime and fell by {b} degrees by evening. What was the temperature in the evening, in °C?
S|A pack had {a} cards and {b} are missing. How many cards are in the pack?
S|A tank had {a} fish. {b} were moved to another tank. How many fish are left?
S|{n} had {a} pencils and lent {b} to friends. How many pencils does {he} have now?
M|A school has {a} pupils, and {b} are away on a trip. How many pupils are in school?
M|A charity needs to raise £{a}. So far it has £{b}. How many more pounds does it need?
M|A cyclist plans to ride {a} km and has ridden {b} km. How many kilometres are left?
M|A warehouse had {a} boxes and sent out {b}. How many boxes are left?
M|A theatre has {a} seats and has sold {b} tickets. How many seats are unsold?
M|A water tank holds {a} litres and {b} litres have been used. How many litres are left?
M|A farmer had {a} kg of apples and sold {b} kg. How many kilograms are left?
M|A library had {a} books and gave {b} away. How many books does it have now?
M|A mountain is {a} m high. Climbers have reached {b} m. How many metres are left to the top?
M|A shop ordered {a} T-shirts but only {b} arrived. How many are missing?
M|A game costs £{a} and {n} has saved £{b}. How many more pounds does {he} need?
M|A plane has a {a} km journey and still has {b} km to go. How many kilometres has it flown so far?
M|A bakery made {a} cupcakes and sold {b}. How many cupcakes were not sold?
M|A runner aims to run {a} m and stops after {b} m. How many metres short is the runner?
M|A town had {a} streetlights and {b} have been switched to LED. How many have not been switched yet?
L|A city had {a} people, and {b} moved away. How many people live there now?
L|A stadium holds {a} fans and {b} came to the match. How many seats were empty?
L|A reservoir held {a} litres, and {b} litres were used in a dry summer. How many litres are left?
L|A company made {a} toys and sold {b}. How many toys were left in stock?
L|A ship can carry {a} tonnes and is loaded with {b} tonnes. How many more tonnes could it carry?
L|One country has {a} people and another has {b}. How many more people does the first country have?
L|A rocket must travel {a} km and has travelled {b} km. How many kilometres are left?
L|A festival expected {a} visitors, but only {b} came. How many fewer visitors came than expected?
L|A forest had {a} trees, and {b} were cut down. How many trees are left?
L|A video had {a} views on Monday and {b} views on Sunday. How many more views did it have on Monday?
L|A factory had {a} bricks and used {b} to build a school. How many bricks are left?
M|A school ordered {a} books, but {b} were damaged. How many books were not damaged?
M|A zoo expected {a} visitors and {b} came. How many fewer visitors came than expected?
M|A beekeeper had {a} g of honey and sold {b} g. How many grams are left?
M|A car had driven {a} miles. After a service it had driven {b} miles. How many miles had it driven since the service?
M|A theatre printed {a} programmes and sold {b}. How many programmes were left?
M|A farmer had {a} litres of milk and sold {b} litres. How many litres are left?
M|A walker must climb {a} m and has climbed {b} m. How many metres are left to climb?
M|A school had £{a} for books and spent £{b}. How many pounds are left?
M|A bookshop had {a} copies of a new book and sold {b}. How many copies are left?
M|A ferry can carry {a} cars and has {b} on board. How many more cars can it carry?
M|A post office had {a} stamps and sold {b}. How many stamps are left?
M|A garden centre had {a} plants and {b} died in a frost. How many plants survived?
M|A cafe had {a} cups and {b} were broken. How many cups are still usable?
M|A youth club had {a} members and {b} left. How many members are there now?
M|A marathon had {a} runners and {b} finished. How many did not finish?
M|A runner wanted to raise £{a} and has raised £{b}. How many more pounds are needed?
M|A recycling centre had {a} bottles and crushed {b}. How many bottles are left to crush?
M|A cinema had {a} people in the morning and {b} in the afternoon. How many more came in the morning?
M|A pet shop had {a} bags of seed and sold {b}. How many bags are left?
M|A shop had {a} pairs of trainers and sold {b} pairs. How many pairs are left?
M|A coach company had {a} seats booked and {b} were cancelled. How many seats are still booked?
M|A wind farm aimed to make {a} units and made {b}. How many units short was it?
M|A team had {a} points and lost {b} for a foul. How many points does the team have now?
M|A nursery had {a} seeds and planted {b}. How many seeds are left?
M|A water park had {a} towels and {b} were taken home by mistake. How many towels are left?`,
  mul: `S|{a} children each have {b} pencils. How many pencils do they have altogether?
S|There are {a} rows of chairs with {b} chairs in each row. How many chairs are there?
S|Eggs come in boxes of {b}. How many eggs are in {a} boxes?
S|{n} saves {b}p every week. How many pence has {he} saved after {a} weeks?
S|A car park has {a} levels with {b} spaces on each level. How many spaces are there?
S|Each packet has {b} sweets. How many sweets are in {a} packets?
S|A garden has {a} rows of carrots with {b} carrots in each row. How many carrots are there?
S|A minibus carries {b} people. How many people can {a} minibuses carry?
S|A comic costs {b}p. How many pence do {a} comics cost?
S|{a} teams each have {b} players. How many players are there?
S|A tile is {b} cm long. How many centimetres long is a row of {a} tiles?
S|There are {b} biscuits on each plate and {a} plates. How many biscuits are there?
S|A spider made {a} webs, each with {b} strands. How many strands is that?
S|{n} swims {b} lengths every day for {a} days. How many lengths does {he} swim?
S|Each tray holds {b} cupcakes. How many cupcakes are on {a} trays?
S|A bookshelf has {a} shelves with {b} books on each. How many books is that?
S|A bag of apples weighs {b} kg. How many kilograms do {a} bags weigh?
S|{a} friends each bring {b} balloons to a party. How many balloons are there?
S|A packet has {b} stickers. How many stickers are in {a} packets?
S|A row of {a} houses each has {b} windows at the front. How many front windows are there?
S|A flower has {b} petals. How many petals do {a} of these flowers have?
S|There are {b} crayons in each tub and {a} tubs. How many crayons is that?
S|A ticket costs £{b}. How many pounds do {a} tickets cost?
S|A hen lays {b} eggs a week. How many eggs does it lay in {a} weeks?
S|A pond has {a} lily pads with {b} frogs on each. How many frogs is that?
M|A school buys {a} exercise books for each of {b} classes. How many books does it buy?
M|A cinema has {a} rows with {b} seats in each row. How many seats does it have?
M|A factory packs {b} pens into each box and fills {a} boxes. How many pens is that?
M|A machine makes {b} toys an hour. How many toys does it make in {a} hours?
M|Each crate holds {b} bottles. How many bottles are in {a} crates?
M|A class of {a} each pays £{b} for a trip. How many pounds is that altogether?
M|A recipe uses {b} g of flour per cake. How many grams of flour are needed for {a} cakes?
M|A printer prints {b} pages a minute. How many pages does it print in {a} minutes?
M|A lorry carries {b} sacks of potatoes on each trip. How many sacks does it carry in {a} trips?
M|There are {b} seeds in each packet. How many seeds are in {a} packets?
M|A runner runs {b} m on every lap of a track. How many metres are {a} laps?
M|A shop sells {b} newspapers a day. How many does it sell in {a} days?
M|A bus company has {a} buses, each with {b} seats. How many seats is that?
M|A garden centre has {a} trays with {b} plants on each. How many plants is that?
M|A farmer has {a} fields, each with {b} sheep. How many sheep is that?
L|A stadium has {a} sections with {b} seats in each. How many seats does it have?
L|A ship carries {a} containers, each holding {b} boxes. How many boxes is that?
L|A factory makes {b} bricks an hour, for {a} hours. How many bricks does it make?
L|A reservoir loses {b} litres a day for {a} days. How many litres does it lose?
L|A city has {a} streets with {b} houses on each. How many houses is that?
L|An orchard has {a} trees, and each produces {b} apples. How many apples is that?
L|A festival sells {b} tickets a day for {a} days. How many tickets does it sell?
L|A bakery makes {b} loaves a week. How many loaves does it make in {a} weeks?
L|A satellite travels {b} km every minute. How many kilometres does it travel in {a} minutes?
L|A paper mill makes {b} rolls a day for {a} days. How many rolls is that?
L|A school orders {a} boxes of {b} pencils. How many pencils is that?
M|A school has {a} classes, and each needs {b} new chairs. How many chairs is that?
M|A beekeeper has {a} hives, each making {b} g of honey. How many grams of honey is that?
M|A ferry makes {a} trips a week, carrying {b} cars each trip. How many cars does it carry?
M|A theatre runs {a} shows, each with {b} people watching. How many people watched?
M|A cafe sells {b} cups of tea a day. How many does it sell in {a} days?
M|A pet shop has {a} tanks, each with {b} fish. How many fish is that?
M|A post van delivers {b} parcels a day. How many parcels does it deliver in {a} days?
M|A walker walks {b} km a day for {a} days. How many kilometres does the walker cover?
M|A coach has {b} seats. How many seats do {a} coaches have?
M|A bookshop orders {a} boxes of {b} books. How many books is that?
M|A wind turbine makes {b} units of power a day. How many units does it make in {a} days?
M|A nursery has {a} trays with {b} seedlings in each. How many seedlings is that?
M|A football club sells {b} tickets for each of its {a} home games. How many tickets is that?
M|A supermarket stacks {a} shelves with {b} tins on each. How many tins is that?
M|A charity knits {b} hats a week for {a} weeks. How many hats is that?
M|A train has {a} carriages with {b} seats in each. How many seats does it have?
M|A youth club orders {a} packs of {b} balloons. How many balloons is that?
M|A garden has {a} beds with {b} plants in each. How many plants is that?
M|A builder lays {b} bricks an hour for {a} hours. How many bricks is that?
M|A recycling lorry collects {b} bins on each of {a} streets. How many bins is that?
M|A dairy fills {a} crates with {b} bottles each. How many bottles is that?
M|A tour bus visits {a} towns and carries {b} tourists to each. How many tourist visits is that?
M|A cinema shows a film {a} times, and {b} people watch each time. How many people watched?
M|A runner runs {b} m on each of {a} days. How many metres is that?
M|A craft fair has {a} stalls, each selling {b} items. How many items is that?`,
  div: `S|{a} sweets are shared equally between {b} children. How many sweets does each child get?
S|{a} children get into teams of {b}. How many teams are there?
S|A ribbon {a} cm long is cut into {b} equal pieces. How many centimetres long is each piece?
S|{a} eggs are packed into boxes of {b}. How many boxes are filled?
S|{n} reads a {a}-page book in {b} days, reading the same number of pages each day. How many pages a day is that?
S|{a} chairs are put into {b} equal rows. How many chairs are in each row?
S|{a} stickers are shared equally between {b} friends. How many stickers does each friend get?
S|{a} pencils are put into pots of {b}. How many pots are needed?
S|A cake weighing {a} g is cut into {b} equal slices. How many grams is each slice?
S|{a} biscuits are put equally onto {b} plates. How many biscuits are on each plate?
S|£{a} is shared equally between {b} friends. How many pounds does each friend get?
S|{a} flowers are put into vases of {b}. How many vases are filled?
S|{a} cards are dealt equally to {b} players. How many cards does each player get?
S|{a} marbles are shared equally between {b} bags. How many marbles are in each bag?
S|{a} cupcakes are placed in rows of {b}. How many rows are there?
S|A {a} m race is split into {b} equal stages. How many metres long is each stage?
S|{a} seeds are planted equally in {b} pots. How many seeds are in each pot?
S|{a} children sit at tables of {b}. How many tables are needed?
S|{a} grapes are shared equally between {b} bowls. How many grapes are in each bowl?
S|A {a} ml jug of juice fills {b} glasses equally. How many millilitres go in each glass?
S|{a} pupils are split into {b} equal groups. How many pupils are in each group?
S|{n} saves the same amount each week and has {a}p after {b} weeks. How many pence does {he} save each week?
S|{a} books are put equally on {b} shelves. How many books are on each shelf?
S|{a} football cards are put in an album with {b} on each page. How many pages are filled?
S|{a} apples are packed into bags of {b}. How many bags are filled?
M|A school has {a} pupils in {b} equal classes. How many pupils are in each class?
M|A farmer packs {a} eggs into boxes of {b}. How many boxes does the farmer fill?
M|£{a} is shared equally between {b} charities. How many pounds does each charity get?
M|A car travels {a} km in {b} hours at a steady speed. How many kilometres does it travel each hour?
M|A cinema with {a} seats has {b} equal rows. How many seats are in each row?
M|A factory packs {a} pens into boxes of {b}. How many boxes does it fill?
M|A {a} g bag of flour is split into {b} equal amounts. How many grams is each amount?
M|A theatre sold {a} tickets over {b} nights, the same each night. How many tickets were sold each night?
M|A printer prints {a} pages in {b} minutes. How many pages does it print each minute?
M|A {a} m roll of fabric is cut into {b} equal lengths. How many metres long is each length?
M|{a} bottles are packed into crates of {b}. How many crates are filled?
M|A runner ran {a} m in {b} equal laps. How many metres was each lap?
M|A shop sold {a} newspapers in {b} days, the same number each day. How many did it sell each day?
M|A town shares {a} trees equally between {b} parks. How many trees does each park get?
M|A lorry carries {a} kg in {b} equal loads. How many kilograms is each load?
L|A stadium with {a} seats is split into {b} equal sections. How many seats are in each section?
L|A city's {a} houses are shared equally between {b} postmen. How many houses does each postman visit?
L|A factory makes {a} bricks in {b} hours, the same each hour. How many bricks does it make each hour?
L|A reservoir's {a} litres last {b} days, using the same each day. How many litres are used each day?
L|{a} tickets for a festival are sold over {b} days, the same each day. How many are sold each day?
L|A satellite travels {a} km in {b} minutes. How many kilometres does it travel each minute?
L|A {a} kg load is shared equally between {b} lorries. How many kilograms does each lorry carry?
L|A company shares £{a} equally between {b} workers as a bonus. How many pounds does each worker get?
L|A charity sends {a} books equally to {b} schools. How many books does each school get?
L|A ship carries {a} boxes in {b} equal containers. How many boxes are in each container?
L|An orchard's {a} apples are packed into {b} equal crates. How many apples are in each crate?
M|A school shares {a} books equally between {b} classes. How many books does each class get?
M|A beekeeper splits {a} g of honey equally into {b} jars. How many grams go in each jar?
M|A ferry carried {a} cars in {b} equal trips. How many cars did it carry each trip?
M|A theatre sold {a} tickets for {b} shows, the same for each show. How many tickets were sold for each show?
M|A cafe used {a} tea bags in {b} days, the same each day. How many tea bags did it use each day?
M|A pet shop puts {a} fish equally into {b} tanks. How many fish go in each tank?
M|A walker walks {a} km in {b} days, the same distance each day. How many kilometres a day is that?
M|A coach company needs {a} seats, and each coach has {b}. How many coaches are needed?
M|A bookshop packs {a} books into boxes of {b}. How many boxes does it fill?
M|A wind turbine made {a} units of power in {b} days, the same each day. How many units a day is that?
M|A nursery puts {a} seedlings equally onto {b} trays. How many seedlings go on each tray?
M|A football club sold {a} tickets over {b} home games, the same for each game. How many tickets per game?
M|A supermarket stacks {a} tins equally on {b} shelves. How many tins go on each shelf?
M|A charity knitted {a} hats in {b} weeks, the same each week. How many hats a week is that?
M|A train with {a} seats has {b} equal carriages. How many seats are in each carriage?
M|A youth club shares {a} balloons equally between {b} children. How many balloons does each child get?
M|A builder laid {a} bricks in {b} hours, the same each hour. How many bricks an hour is that?
M|A dairy packs {a} bottles into crates of {b}. How many crates are filled?
M|A runner ran {a} m over {b} days, the same each day. How many metres a day is that?
M|A craft fair's {a} items are shared equally between {b} stalls. How many items does each stall get?
M|A recycling lorry emptied {a} bins in {b} streets, the same number in each street. How many bins per street?
M|A cinema showed a film to {a} people over {b} showings, the same each time. How many people per showing?
M|A garden has {a} plants in {b} equal beds. How many plants are in each bed?
M|A tour company has {a} tourists for {b} equal coaches. How many tourists go on each coach?
M|A post van delivered {a} parcels in {b} days, the same each day. How many parcels a day is that?`,
  fracof: `S|{n} had {c} sweets and gave {f} of them to a friend. How many sweets did {he} give away?
S|There are {c} children in a class. {f} of them have a pet. How many children have a pet?
S|A cake was cut into {c} slices and {f} of the slices were eaten. How many slices were eaten?
S|{n} has {c} marbles. {f} of them are blue. How many blue marbles does {he} have?
S|A book has {c} pages. {n} has read {f} of it. How many pages has {he} read?
S|A bag holds {c} sweets. {f} of them are red. How many red sweets are there?
S|{n} had £{c} and spent {f} of it. How many pounds did {he} spend?
S|There are {c} birds on a wire, and {f} of them fly away. How many birds fly away?
S|A garden has {c} flowers. {f} of them are roses. How many roses are there?
S|A tank holds {c} litres. It is {f} full. How many litres are in it?
M|A school has {c} pupils. {f} of them walk to school. How many pupils walk to school?
M|A farmer has {c} animals. {f} of them are sheep. How many sheep does the farmer have?
M|A shop had {c} T-shirts and sold {f} of them. How many T-shirts did it sell?
M|A charity raised £{c}. {f} of it was spent on food. How many pounds was spent on food?
M|A {c} m race is {f} finished. How many metres have been run?
M|A cinema has {c} seats. {f} of them are taken. How many seats are taken?
M|A library has {c} books. {f} of them are fiction. How many fiction books are there?
M|A train carries {c} passengers. {f} of them have bikes. How many passengers have bikes?
M|A field has {c} trees. {f} of them are oaks. How many oaks are there?
M|A bakery made {c} buns. {f} of them were iced. How many buns were iced?
L|A stadium holds {c} fans. {f} of the seats were sold. How many seats were sold?
L|A city has {c} homes. {f} of them have solar panels. How many homes have solar panels?
L|A reservoir holds {c} litres. It is {f} full. How many litres are in it?
L|A festival sold {c} tickets. {f} of them were for children. How many children's tickets were sold?
L|A company made {c} toys. {f} of them were exported. How many toys were exported?
S|{n} has {c} football cards. {f} of them are shiny. How many shiny cards does {he} have?
S|A box holds {c} chocolates. {f} of them have nuts. How many chocolates have nuts?
S|A team has {c} players. {f} of them are girls. How many girls are on the team?
S|{n} grew {c} tomatoes and ate {f} of them. How many tomatoes did {he} eat?
S|A pond has {c} fish. {f} of them are goldfish. How many goldfish are there?
S|A choir has {c} singers. {f} of them sing high notes. How many singers sing high notes?
S|{n} has {c} minutes of screen time and has used {f} of it. How many minutes has {he} used?
S|A bus has {c} seats. {f} of them are by a window. How many window seats are there?
S|A jar has {c} buttons. {f} of them are round. How many round buttons are there?
S|A shelf has {c} books. {f} of them are comics. How many comics are there?
M|A zoo has {c} animals. {f} of them are birds. How many birds are there?
M|A marathon has {c} runners. {f} of them are running for charity. How many are running for charity?
M|A school has {c} books in its library. {f} of them are new. How many new books are there?
M|A farm has {c} chickens. {f} of them are laying eggs. How many chickens are laying eggs?
M|A bakery baked {c} loaves. {f} of them were sold by noon. How many were sold by noon?
M|A garden centre has {c} pots. {f} of them are plastic. How many plastic pots are there?
M|A toy shop has {c} toys. {f} of them are puzzles. How many puzzles are there?
M|A ferry carried {c} people. {f} of them were tourists. How many tourists were there?
M|A sports club has {c} members. {f} of them play tennis. How many play tennis?
M|A survey asked {c} children. {f} said maths was their favourite. How many children said maths?
L|A country has {c} schools. {f} of them are in cities. How many schools are in cities?
L|An airport had {c} passengers. {f} of them flew abroad. How many flew abroad?
L|A forest has {c} trees. {f} of them are pines. How many pines are there?
L|A factory made {c} bottles. {f} of them were green. How many green bottles were there?
L|A music app has {c} songs. {f} of them are pop songs. How many pop songs are there?`,
  pct: `S|{n} had £{c} and spent {p}% of it. How many pounds did {he} spend?
S|A class of {c} children voted. {p}% voted for a trip to the zoo. How many children voted for the zoo?
S|A bag has {c} sweets. {p}% of them are lemon. How many lemon sweets are there?
S|A test has {c} marks. {n} got {p}% of them. How many marks did {he} get?
S|A jacket costs £{c}. In a sale it is {p}% off. How many pounds are taken off?
M|A school has {c} pupils. {p}% of them have school dinners. How many pupils have school dinners?
M|A farm has {c} hens. {p}% of them are brown. How many brown hens are there?
M|A shop sold {c} drinks. {p}% of them were water. How many bottles of water did it sell?
M|A charity raised £{c}. It spent {p}% on medicine. How many pounds did it spend on medicine?
M|A town has {c} trees. {p}% of them are oaks. How many oaks are there?
M|A cinema sold {c} tickets. {p}% of them were for children. How many children's tickets were sold?
M|A bike costs £{c}. The price goes down by {p}%. How many pounds does the price go down by?
M|A library has {c} books. {p}% of them are about science. How many science books are there?
M|A survey asked {c} people. {p}% said they liked football. How many people said they liked football?
M|A train has {c} seats. {p}% are in first class. How many first-class seats are there?
L|A stadium has {c} seats. {p}% were sold. How many seats were sold?
L|A city has {c} people. {p}% of them cycle to work. How many people cycle to work?
L|A company made {c} phones. {p}% of them were sold abroad. How many were sold abroad?
L|A reservoir holds {c} litres. It is {p}% full. How many litres does it hold now?
L|A festival had {c} visitors. {p}% of them camped. How many visitors camped?
S|{n} scored {c} points. {p}% of them came from bonus rounds. How many bonus points did {he} score?
S|A box holds {c} pencils. {p}% of them are blunt. How many pencils are blunt?
S|A packet has {c} seeds. {p}% of them grow into plants. How many seeds grow?
S|A jar has {c} sweets. {p}% of them are strawberry. How many strawberry sweets are there?
S|A football team played {c} matches and won {p}% of them. How many matches did it win?
S|A class read {c} books. {p}% of them were poetry. How many poetry books were read?
S|A garden has {c} plants. {p}% of them flowered. How many plants flowered?
S|A book has {c} pages. {n} has read {p}% of it. How many pages has {he} read?
S|{n} has {c} minutes of homework. {p}% of it is maths. How many minutes of maths is that?
S|A game costs £{c}. It is reduced by {p}%. How many pounds is the reduction?
M|A zoo had {c} visitors. {p}% of them were children. How many children visited?
M|A marathon had {c} runners. {p}% finished in under four hours. How many runners was that?
M|A bakery baked {c} buns. {p}% of them were iced. How many buns were iced?
M|A farm has {c} sheep. {p}% of them had lambs. How many sheep had lambs?
M|A school has {c} pupils. {p}% of them play an instrument. How many pupils play an instrument?
M|A shop had {c} coats. It sold {p}% of them in the sale. How many coats did it sell?
M|A charity raised £{c}. {p}% came from a cake sale. How many pounds came from the cake sale?
M|A train has {c} passengers. {p}% of them are going to work. How many are going to work?
M|A ferry carried {c} cars. {p}% of them were electric. How many electric cars were there?
M|A club has {c} members. {p}% of them are under 12. How many members are under 12?
M|A laptop costs £{c}. Its price rises by {p}%. How many pounds does the price rise by?
M|A town has {c} houses. {p}% of them have gardens. How many houses have gardens?
M|A bookshop sold {c} books. {p}% were for children. How many children's books were sold?
M|A pool had {c} swimmers. {p}% of them used the slide. How many used the slide?
M|A survey asked {c} people. {p}% preferred cats. How many preferred cats?
L|A country has {c} cars. {p}% of them are electric. How many electric cars are there?
L|A city has {c} trees. {p}% of them are planted along streets. How many street trees are there?
L|An airport had {c} flights. {p}% of them were delayed. How many flights were delayed?
L|A factory made {c} bricks. {p}% of them were red. How many red bricks were made?
L|A music festival had {c} fans. {p}% of them were from abroad. How many fans came from abroad?`,
};
const SCN_T = {}; for (const [k, v] of Object.entries(SCN)) SCN_T[k] = v.split('\n').map(l => l.split('|')).filter(x => x.length === 2);
const scnSize = x => (x <= 100 ? 0 : x <= 10000 ? 1 : 2);
function scnFill(t, vals) { const [n, g] = SCN_PEOPLE[Math.floor(Math.random() * SCN_PEOPLE.length)], P = { n, he: g === 'f' ? 'she' : 'he', He: g === 'f' ? 'She' : 'He', his: g === 'f' ? 'her' : 'his' }; return t.replace(/\{(\w+)\}/g, (m, k) => (k in vals ? fmt(vals[k]) : P[k] !== undefined ? P[k] : m)); }
function scnPick(op, biggest) { const need = scnSize(biggest), ok = SCN_T[op].filter(([z]) => 'SML'.indexOf(z) >= need); return ok.length ? ok[Math.floor(Math.random() * ok.length)][1] : null; }
// Turn a bare calculation into a story, keeping the numbers, answer and working exactly the same.
function scenarioize(q, chance = 0.6) {
  if (!q || q.visual || Math.random() > chance || typeof q.prompt !== 'string') return q;
  const p = q.prompt.replace(/,/g, ''), num = x => Number(x);
  let m = p.match(/^(\d+(?:\.\d+)?) ([+−×÷]) (\d+(?:\.\d+)?) = \?$/) || p.match(/^What is (\d+(?:\.\d+)?) ([+−×÷]) (\d+(?:\.\d+)?)\?$/);
  if (m) {
    const a = num(m[1]), b = num(m[3]), op = { '+': 'add', '−': 'sub', '×': 'mul', '÷': 'div' }[m[2]];
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b <= 0 || (op === 'sub' && a <= b)) return q;
    const t = scnPick(op, Math.max(a, b)); if (!t) return q;
    return { ...q, prompt: scnFill(t, { a, b }), kind: q.kind === 'choice' ? q.kind : 'number', story: true };
  }
  m = p.match(/^What is (\d+)\/(\d+) of (\d+)\?$/);
  if (m) { const t = scnPick('fracof', num(m[3])); if (!t) return q; return { ...q, prompt: scnFill(t, { c: num(m[3]), f: `${m[1]}/${m[2]}` }), story: true }; }
  m = p.match(/^What is (\d+)% of (\d+)\?$/);
  if (m) { const t = scnPick('pct', num(m[2])); if (!t) return q; return { ...q, prompt: scnFill(t, { c: num(m[2]), p: num(m[1]) }), story: true }; }
  m = p.match(/^What is (\d+) more than (\d+)\?$/);
  if (m) { const a = num(m[2]), b = num(m[1]), t = scnPick('add', Math.max(a, b)); if (!t) return q; return { ...q, prompt: scnFill(t, { a, b }), story: true }; }
  return q;
}

// Fundamentals told in real settings: same numbers, same answer.
const NUMCTX = ['A stadium has {n} seats.', '{n} people ran in a marathon.', 'A school library has {n} books.', 'A town has {n} homes.', 'A website had {n} visitors last month.', 'A farm has {n} chickens.', 'A charity raised £{n}.', 'A cinema sold {n} tickets this year.', 'A lorry carried {n} kg of sand.', 'A car has driven {n} miles.', 'A festival had {n} visitors.', 'A factory made {n} pencils today.', 'A museum has {n} objects on show.', 'A football club has {n} members.', 'A reservoir holds {n} litres.', 'A bakery sold {n} buns in a year.', 'A city park has {n} trees.', 'A video has {n} views.', 'A plane flew {n} km last month.', 'A school spent £{n} on new books.', 'A shop sold {n} ice creams this summer.', 'A train carried {n} passengers in a week.', 'A forest has {n} oak trees.', 'A beach clean collected {n} bottles.', 'A zoo had {n} visitors in August.', 'A post office sold {n} stamps.', 'A swimming pool had {n} swimmers this year.', 'A newspaper printed {n} copies.', 'A garden centre sold {n} plants.', 'An orchard grew {n} apples.', 'A concert hall sold {n} tickets.', 'A bridge carries {n} cars a day.', 'A recycling centre crushed {n} cans.', 'A hospital car park had {n} cars this week.', 'A game has {n} players online.', 'A choir competition had {n} singers.', 'A bookshop sold {n} copies of a new book.', 'A beekeeper counted {n} bees.', 'A ferry carried {n} passengers this month.', 'A sponsored walk raised £{n}.'];
const ODDCTX = ['There are {n} children in the hall.', 'A bag holds {n} marbles.', '{n} cars are in the car park.', 'A book has {n} pages.', 'A class has {n} crayons.', 'There are {n} sheep in the field.', '{n} people are on the bus.', 'A jar holds {n} sweets.', 'A tree has {n} apples on it.', 'There are {n} chairs in the hall.', 'A box has {n} pencils.', '{n} ducks are on the pond.', 'There are {n} shells in a bucket.', 'A choir has {n} singers.', '{n} birds sit on a wire.', 'A tray holds {n} cupcakes.', 'There are {n} beads on a necklace.', 'A team scored {n} points.', 'A train has {n} seats.', 'There are {n} socks in a drawer.'];
const SQCTX = ['A square garden has sides of {n} m. What is its area, in square metres?', 'A square rug is {n} feet long on each side. How many square feet does it cover?', 'A square patio is made of {n} rows of {n} tiles. How many tiles is that?', 'Chairs are set out in a square of {n} rows with {n} chairs in each. How many chairs?', 'A square chessboard-style grid is {n} squares wide. How many small squares does it have?', 'A square field has sides of {n} m. What is its area, in square metres?', 'A box of chocolates has {n} rows of {n}. How many chocolates?', 'A square tablecloth has sides of {n} dm. What is its area, in square decimetres?', 'A marching band stands in {n} rows of {n}. How many players are there?', 'A square window has {n} panes along each side. How many panes altogether?'];
const KGCTX = ['A bag of {t} weighs {x} kg. How many grams is that?', 'A parcel weighs {x} kg. How many grams is that?', 'A puppy weighs {x} kg. How many grams is that?', 'A melon weighs {x} kg. How many grams is that?', 'A sack of {t} weighs {x} kg. How many grams is that?', 'A recipe needs {x} kg of {t}. How many grams is that?', 'A suitcase weighs {x} kg. How many grams is that?', 'A pumpkin weighs {x} kg. How many grams is that?', 'A box of {t} weighs {x} kg. How many grams is that?', 'A bag of {t} for the garden weighs {x} kg. How many grams is that?'];
const KGT = ['flour', 'sugar', 'rice', 'potatoes', 'apples', 'sand', 'compost', 'oats', 'pasta', 'carrots', 'bird seed', 'dog food', 'grass seed', 'onions', 'lentils'];
const LCTX = ['A bottle holds {x} litres of {t}. How many millilitres is that?', 'A jug holds {x} litres of {t}. How many millilitres is that?', 'A watering can holds {x} litres. How many millilitres is that?', 'A bucket holds {x} litres of water. How many millilitres is that?', 'A recipe uses {x} litres of {t}. How many millilitres is that?', 'A fish tank needs {x} litres of water. How many millilitres is that?', 'A carton holds {x} litres of {t}. How many millilitres is that?', 'A kettle holds {x} litres. How many millilitres is that?', 'A paint tin holds {x} litres. How many millilitres is that?', 'A punch bowl holds {x} litres of {t}. How many millilitres is that?'];
const LT = ['juice', 'milk', 'water', 'lemonade', 'squash', 'soup', 'apple juice', 'orange juice', 'smoothie', 'cola'];
function scenarioizeBasics(q, chance) {
  if (!q || typeof q.prompt !== 'string' || Math.random() > chance) return q;
  const p = q.prompt.replace(/,/g, ''), F = (t, o) => t.replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m));
  let m = p.match(/^Round (\d+) to the nearest (\d+)\.$/);
  if (m && !q.visual) return { ...q, prompt: F(pick(NUMCTX), { n: fmt(+m[1]) }) + ` What is that number rounded to the nearest ${fmt(+m[2])}?`, story: true };
  m = p.match(/^Is (\d+) odd or even\?$/);
  if (m && !q.visual) return { ...q, prompt: F(pick(ODDCTX), { n: m[1] }) + ` Is ${m[1]} an odd or an even number?`, story: true };
  m = p.match(/^What is (\d+) squared/);
  if (m && !q.visual) return { ...q, prompt: F(pick(SQCTX), { n: m[1] }), story: true };
  m = p.match(/^How many g are in ([\d.]+) kg\?$/);
  if (m && !q.visual) return { ...q, prompt: F(pick(KGCTX), { x: m[1], t: pick(KGT) }), story: true };
  m = p.match(/^How many ml are in ([\d.]+) l\?$/);
  if (m && !q.visual) return { ...q, prompt: F(pick(LCTX), { x: m[1], t: pick(LT) }), story: true };
  m = p.match(/^What is half of (\d+)\?$/);
  if (m && !q.visual && +m[1] % 2 === 0) { const t = scnPick('div', +m[1]); if (t && !/\{b\} (weeks|days|hours|equal laps|nights|minutes)/.test(t)) return { ...q, prompt: scnFill(t, { a: +m[1], b: 2 }), story: true }; }
  m = p.match(/^What is double (\d+)\?$/);
  if (m && !q.visual) { const t = scnPick('mul', +m[1]); if (t) return { ...q, prompt: scnFill(t, { a: 2, b: +m[1] }), story: true }; }
  m = p.match(/^What is one (more|less) than (\d+)\?$/);
  if (m && !q.visual) { const n = +m[2], op = m[1] === 'more' ? 'add' : 'sub'; if (op === 'sub' && n <= 1) return q; const t = scnPick(op, n); if (t) return { ...q, prompt: scnFill(t, { a: n, b: 1 }).replace(/\b1 more (\w+)s\b/, '1 more $1').replace(/gives away 1\b/, 'gives away 1'), story: true }; }
  m = p.match(/^(\d+) \+ \? = (\d+)$/);
  if (m && !q.visual) { const have = +m[1], need = +m[2]; if (need > have) return { ...q, prompt: scnFill(pick(['{n} needs {a} stickers to fill a page and has {b}. How many more does {he} need?', 'A box holds {a} eggs. There are {b} in it now. How many more will fill it?', 'A bus has {a} seats and {b} people are sitting down. How many seats are empty?', '{n} wants to read {a} pages and has read {b}. How many pages are left?', 'A game needs {a} points to win. {n} has {b}. How many more points does {he} need?', 'There are {a} cupcakes to ice. {n} has iced {b}. How many are left to ice?', 'A puzzle has {a} pieces. {b} are in place. How many are still to fit?', 'A jar can hold {a} marbles and has {b}. How many more will fit?']), { a: need, b: have }), story: true }; }
  return q;
}

// Different wordings and settings for fundamentals that otherwise always use one sentence (same answer, options and picture).
const PLN = (k, w) => (String(k) === '1' ? `1 ${w.replace(/s$/, '')}` : `${k} ${w}`);
const RN = () => pick(['Sam', 'Mia', 'Leo', 'Ava', 'Tom', 'Zara', 'Kofi', 'Ruby', 'Arjun', 'Grace', 'Noah', 'Lily', 'Yusuf', 'Esme', 'Finn', 'Hana']);
const REPHRASE = {
  bonds: [/^(\d+) and how many more make (\d+)\?$/, (m) => pick([`You have ${PLN(m[1], 'counters')}. How many more do you need to make ${m[2]}?`, `${m[1]} + ? = ${m[2]}`, `What goes with ${m[1]} to make ${m[2]}?`, `There are ${m[2]} seats and ${m[1]} ${m[1] === '1' ? 'child is' : 'children are'} sitting down. How many seats are empty?`, `A box holds ${m[2]} eggs and ${m[1]} ${m[1] === '1' ? 'is' : 'are'} in it. How many more will fill it?`])],
  double: [/^What is double (\d+)\?$/, (m) => pick([`Double ${m[1]} is…`, `What is ${m[1]} + ${m[1]}?`, `A ladybird has ${PLN(m[1], 'spots')} on each wing. How many spots does it have?`, `${RN()} has ${PLN(m[1], 'sweets')} and is given the same again. How many now?`, `Two hands each hold ${PLN(m[1], 'buttons')}. How many buttons altogether?`])],
  bigger: [/^Which number is more: (\d+) or (\d+)\?$/, (m) => pick([`Which is the bigger number: ${m[1]} or ${m[2]}?`, `Which number is greater: ${m[1]} or ${m[2]}?`, `Counting up from 1, which number would you reach later: ${m[1]} or ${m[2]}?`, `One jar has ${m[1]} marbles and another has ${m[2]}. Which number is larger?`, `Which is worth more: ${m[1]}p or ${m[2]}p?`])],
  compare: [/^Which sign goes in the gap\?\s+(.*)$/, (m) => pick([`Choose <, > or = to make this true: ${m[1]}`, `Which symbol makes this correct? ${m[1]}`, `Fill the gap with <, > or =: ${m[1]}`])],
  equiv: [/^(\d+)\/(\d+) = \?\/(\d+)$/, (m) => pick([`Find the missing number: ${m[1]}/${m[2]} = ?/${m[3]}`, ({ 2: 'halves', 3: 'thirds', 4: 'quarters', 5: 'fifths', 6: 'sixths', 7: 'sevenths', 8: 'eighths', 9: 'ninths', 10: 'tenths', 12: 'twelfths', 16: 'sixteenths', 20: 'twentieths' }[m[3]] ? `How many ${{ 2: 'halves', 3: 'thirds', 4: 'quarters', 5: 'fifths', 6: 'sixths', 7: 'sevenths', 8: 'eighths', 9: 'ninths', 10: 'tenths', 12: 'twelfths', 16: 'sixteenths', 20: 'twentieths' }[m[3]]} are the same as ${m[1]}/${m[2]}?` : `Find the missing number: ${m[1]}/${m[2]} = ?/${m[3]}`), `${m[1]}/${m[2]} of a pizza is the same as how many slices, if the pizza is cut into ${m[3]} equal slices?`, `Complete the equivalent fraction: ${m[1]}/${m[2]} = ?/${m[3]}`])],
  fraccmp: [/^Which is bigger: (\S+) or (\S+)\?$/, (m) => pick([`Which fraction is greater: ${m[1]} or ${m[2]}?`, `${RN()} ate ${m[1]} of a pizza and a friend ate ${m[2]} of the same size of pizza. Which fraction is more?`, `Which is the larger amount: ${m[1]} or ${m[2]}?`, `Which would give you more chocolate: ${m[1]} of a bar or ${m[2]} of the same bar?`])],
  perim: [/^What is the perimeter of this rectangle\?$/, () => pick(['How far is it all the way round this rectangle?', 'An ant walks all the way round the edge of this rectangle. How far does it walk?', 'A ribbon goes all the way round this rectangle. How long is the ribbon?', 'What is the total length of all four sides of this rectangle?'])],
  area: [/^Each square is 1 cm². What is the area\?$/, () => pick(['How many 1 cm² squares cover this shape?', 'Each square is 1 cm². How much space does the shape cover?', 'Count the squares: each is 1 cm². What is the area of the shape?'])],
  fracadd: [/^(\d+)\/(\d+) \+ (\d+)\/(\d+) = \?\/(\d+)$/, (m) => pick([`Add the fractions: ${m[1]}/${m[2]} + ${m[3]}/${m[4]} = ?/${m[5]}`, `${RN()} ate ${m[1]}/${m[2]} of a cake and a friend ate ${m[3]}/${m[4]}. What fraction did they eat altogether? (?/${m[5]})`, `A tank is ${m[1]}/${m[2]} full and ${m[3]}/${m[4]} more is added. How full is it now? (?/${m[5]})`])],
  factorPairs: [/^(\d+) × \? = (\d+)\. What is the missing factor\?$/, (m) => pick([`${m[2]} ÷ ${m[1]} = ?`, `What number goes with ${m[1]} to make a factor pair of ${m[2]}?`, `${m[2]} sweets are shared into ${m[1]} equal bags. How many are in each bag?`, `${m[2]} chairs are set out in ${m[1]} equal rows. How many are in each row?`])],
  prime: [/^Which of these is a prime number\?$/, () => pick(['Which number has exactly two factors?', 'Which of these can only be divided exactly by 1 and itself?', 'Which of these numbers is prime?', 'You can only arrange this many counters in a single straight line, never in a rectangle. Which number is it?'])],
  factor: [/^Which number is a factor of (\d+)\?$/, (m) => pick([`Which number divides exactly into ${m[1]}?`, `${m[1]} sweets can be shared equally into groups of which size?`, `Which of these goes into ${m[1]} with no remainder?`, `${m[1]} chairs can be put in equal rows of which length?`])],
  mixed: [/^Write (\d+)\/(\d+) as a mixed number\.$/, (m) => pick([`${m[1]}/${m[2]} = ? (as a mixed number)`, `${m[1]} pieces, each 1/${m[2]} of a cake, make how many cakes?`, `Change ${m[1]}/${m[2]} into a whole number and a fraction.`])],
  line: [/^Two angles sit on a straight line\. One is (\d+)°\. What is the other\?$/, (m) => pick([`Angles on a straight line add up to 180°. If one is ${m[1]}°, what is the other?`, `A see-saw makes an angle of ${m[1]}° with the ground on one side. What is the angle on the other side?`, `A ladder leans against a wall, making ${m[1]}° with the ground on one side. What angle is on the other side, along the ground?`, `A straight line is split into two angles. One is ${m[1]}°. What is the other?`])],
  angletype: [/^An angle of (\d+)° is…$/, (m) => pick([`What type of angle is ${m[1]}°?`, `A ramp rises at ${m[1]}°. What kind of angle is that?`, `The hands of a clock make an angle of ${m[1]}°. Which type of angle is it?`])],
  simplify: [/^Simplify (\d+)\/(\d+) as far as possible\.$/, (m) => pick([`Write ${m[1]}/${m[2]} in its simplest form.`, `${m[1]} out of ${m[2]} children like pizza. What fraction is that, in its simplest form?`, `Cancel ${m[1]}/${m[2]} down as far as it will go.`, `${RN()} scored ${m[1]} out of ${m[2]}. Write the score as a fraction in its simplest form.`])],
  fracmul: [/^(\S+) × (\S+) = \?$/, (m) => pick([`What is ${m[1]} of ${m[2]}?`, `What is ${m[1]} × ${m[2]}?`, `${RN()} eats ${m[1]} of ${m[2]} of a cake. What fraction of the whole cake is that?`])],
  algebra: [/^(\d+)n \+ (\d+) = (\d+)\. What is n\?$/, (m) => pick([`Solve ${m[1]}n + ${m[2]} = ${m[3]}.`, `I think of a number n. ${m[1]} lots of it plus ${m[2]} make ${m[3]}. What is n?`, `${m[1]} equal bags of sweets and ${m[2]} loose sweets make ${m[3]} sweets. How many are in each bag?`, `Find n when ${m[1]}n + ${m[2]} = ${m[3]}.`])],
  triArea: [/^A triangle has a base of (\d+) cm and a height of (\d+) cm\. What is its area\?$/, (m) => pick([`Find the area of a triangle with base ${m[1]} cm and height ${m[2]} cm.`, `A triangular sail has a base of ${m[1]} cm and a height of ${m[2]} cm on a model boat. What is its area?`, `A triangular flag is ${m[1]} cm along the bottom and ${m[2]} cm tall. What is its area?`])],
  volume: [/^A box is (\d+) cm long, (\d+) cm wide and (\d+) cm high\. What is its volume\?$/, (m) => pick([`A fish tank is ${m[1]} cm long, ${m[2]} cm wide and ${m[3]} cm high. What is its volume?`, `Find the volume of a cuboid ${m[1]} cm by ${m[2]} cm by ${m[3]} cm.`, `How many 1 cm cubes would fill a box ${m[1]} cm long, ${m[2]} cm wide and ${m[3]} cm high?`, `A shoebox measures ${m[1]} cm × ${m[2]} cm × ${m[3]} cm. What is its volume?`])],
  triAngles: [/^A triangle has angles of (\d+)° and (\d+)°\. What is the third angle\?$/, (m) => pick([`Two angles of a triangle are ${m[1]}° and ${m[2]}°. Find the third.`, `A slice of pizza is a triangle with angles of ${m[1]}° and ${m[2]}°. What is its third angle?`, `A roof frame is a triangle. Two of its angles are ${m[1]}° and ${m[2]}°. What is the third?`, `Angles in a triangle add to 180°. If two are ${m[1]}° and ${m[2]}°, what is the third?`])],
  place: [/^How many (tens|ones) are in (\d+)\?$/, (m) => pick([`In the number ${m[2]}, how many ${m[1]} are there?`, `${m[2]} is made of tens and ones. How many ${m[1]}?`, `${RN()} makes ${m[2]} with tens rods and ones cubes. How many ${m[1] === 'tens' ? 'rods' : 'cubes'} are used (fewest pieces)?`])],
  rounddec: [/^Round (\d+\.\d+) to 1 decimal place\.$/, (m) => pick([`What is ${m[1]} rounded to the nearest tenth?`, `A runner’s time is ${m[1]} seconds. What is it to 1 decimal place?`, `A parcel weighs ${m[1]} kg. Round it to 1 decimal place.`, `Round ${m[1]} to 1 decimal place.`])],
  neg: [/^(−?\d+) \+ (\d+) = \?$/, (m) => pick([`The temperature is ${m[1]}°C and rises by ${m[2]} degrees. What is it now?`, `A lift is on floor ${m[1]} and goes up ${m[2]} floors. Which floor is it on now?`, `What is ${m[1]} + ${m[2]}?`])],
  circles: [/^A circle has a (radius|diameter) of (\d+) cm\. What is its (radius|diameter)\?$/, (m) => pick([`A round table has a ${m[1]} of ${m[2]} cm. What is its ${m[3]}?`, `A bicycle wheel has a ${m[1]} of ${m[2]} cm. What is its ${m[3]}?`, `A circular pond has a ${m[1]} of ${m[2]} cm. What is its ${m[3]}?`, `A circle has a ${m[1]} of ${m[2]} cm. What is its ${m[3]}?`])],
  bodmas: [/^(.+) = \?$/, (m) => /[×÷]/.test(m[1]) && /[+−]/.test(m[1]) ? pick([`Work out ${m[1]}.`, `Remember the order of operations: ${m[1]} = ?`, `What is ${m[1]}?`]) : null],
  mean: [/^Find the mean of (.+)\.$/, (m) => pick([`${RN()}’s scores were ${m[1]}. What was the mean score?`, `The temperatures over a few days were ${m[1]} degrees. What was the mean?`, `What is the mean of ${m[1]}?`, `Some plants grew ${m[1]} cm. What was the mean growth?`])],
};
const REPHRASE_ID = { 'maths0.bonds': 'bonds', 'maths0.double': 'double', 'maths1.bigger': 'bigger', 'maths2.compare': 'compare', 'maths3.equiv': 'equiv', 'maths3.fraccmp': 'fraccmp', 'maths3.perim': 'perim', 'maths4.area': 'area', 'maths4.fracadd': 'fracadd', 'maths4.factorPairs': 'factorPairs', 'maths5.prime': 'prime', 'maths5.factor': 'factor', 'maths5.mixed': 'mixed', 'maths5.line': 'line', 'maths5.angletype': 'angletype', 'maths6.simplify': 'simplify', 'maths6.fracmul': 'fracmul', 'maths6.algebra': 'algebra', 'maths6.area': 'triArea', 'maths6.volume': 'volume', 'maths6.triAngles': 'triAngles', 'maths1.tensOnes1': 'place', 'maths2.place': 'place', 'maths5.rounddec': 'rounddec', 'maths6.neg': 'neg', 'maths6.circles': 'circles', 'maths6.bodmas': 'bodmas', 'maths6.mean': 'mean' };
function rephraseMaths(q, id, chance = 0.6) {
  const key = REPHRASE_ID[id]; if (!key || !q || typeof q.prompt !== 'string' || Math.random() > chance) return q;
  const [re, f] = REPHRASE[key], m = q.prompt.match(re); if (!m) return q;
  const p = f(m); return p ? { ...q, prompt: p, say: undefined } : q;
}
