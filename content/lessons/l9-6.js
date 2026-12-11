JSA.lesson({
  id: 'l9-6',
  title: 'map() and filter()',
  objectives: [
    'Use `map()` to transform every item of an array into a new array of the same length.',
    'Use `filter()` to keep only the items for which a callback returns `true`.',
    'Explain that neither method changes the original array, and store the new array they return.',
    'Chain `filter()` then `map()` to process arrays of objects in one go.'
  ],
  explanation: [
    'Two jobs come up again and again with lists: **change every item** (turn every star rating out of 5 into a rating out of 10) and **pick out some items** (only the songs with over 1000 plays). You could do both with a loop, a new empty array and `push`. But arrays have two built-in methods that do each job in one line: `map()` and `filter()`. Both take a **callback**, so last lesson is about to pay off.',
    '**map()** calls your callback once for every item and collects whatever the callback **returns** into a brand-new array. One item goes in, one new value comes out. So the new array always has the **same length** as the original. `ratings.map((r) => r * 2)` turns `[3, 5, 4]` into `[6, 10, 8]`.',
    '**filter()** also calls your callback once for every item, but this time the callback is a **test**: it must answer a yes-or-no question by returning `true` or `false`. If it returns `true`, the item is **kept** in the new array. If it returns `false`, the item is left out. The new array can be shorter (or even empty), and the items it keeps are not changed at all.',
    'Neither method changes the original array. They always build and return a **new** array, so store it in a variable (or print it straight away). If you do not, the result is simply thrown away.',
    'They are brilliant with **arrays of objects**. The callback receives each whole object, so you can use dot notation inside it: `chart.map((song) => song.title)` pulls the title out of every song, and `chart.filter((song) => song.plays >= 1000)` keeps the big hits.',
    'Because `filter()` returns an array, you can call `map()` on it straight away. This is called **chaining**: `chart.filter(…).map(…)`. Read it from top to bottom like a factory line: first the filter removes what you do not want, then map transforms the items that survived. The order matters!',
    'One reminder about arrow functions: with no curly brackets, as in `(r) => r * 2`, the value is **returned automatically**. If you add curly brackets, you must write `return` yourself, otherwise the callback returns `undefined`.'
  ],
  keyTerms: [
    { term: 'map()', meaning: 'An array method that calls a callback on every item and returns a new array of the results. Always the same length as the original.' },
    { term: 'filter()', meaning: 'An array method that returns a new array containing only the items for which the callback returned true.' },
    { term: 'transform', meaning: 'To change each item into something new, such as a number into double that number, or a song object into its title.' },
    { term: 'test function', meaning: 'A callback that answers a yes/no question by returning true or false, as used by filter.' },
    { term: 'chaining', meaning: 'Calling one method straight after another on its result, like `list.filter(…).map(…)`.' },
    { term: 'implicit return', meaning: 'When an arrow function without curly brackets automatically returns the value of its expression.' }
  ],
  realLife: {
    emoji: '🎵',
    title: 'The weekly music chart',
    text: 'Think of the team that makes the weekly music chart. One person goes through **every** song and writes a shiny label for it: every song in, one label out. That is **map**. Another person is the **bouncer** at the chart\'s door: "1000 plays or more? You\'re in. Fewer? Sorry!" That is **filter**. When the bouncer lets the hits through first and the label-maker then labels only those, that is **chaining**. And nobody ever scribbles on the original list of songs. They always start a fresh list.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'map() vs filter()',
      columns: [
        {
          title: 'map()',
          emoji: '🏷️',
          points: [
            'Changes **every** item.',
            'New array is the **same length**.',
            'The callback returns the **new value**.',
            '`[3, 5, 4].map((r) => r * 2)` gives `[6, 10, 8]`'
          ]
        },
        {
          title: 'filter()',
          emoji: '🚪',
          points: [
            'Keeps **some** items.',
            'New array is the same length or **shorter**.',
            'The callback returns **true** (keep) or **false** (leave out).',
            '`[3, 5, 4].filter((r) => r > 3)` gives `[5, 4]`'
          ]
        }
      ]
    },
    {
      type: 'table',
      caption: 'chart.filter((song) => song.plays >= 1000) tests every song',
      headers: ['song', 'song.plays >= 1000', 'Result'],
      rows: [
        ['Neon Skies', '1520 >= 1000 → true', 'kept ✅'],
        ['Paper Boats', '870 >= 1000 → false', 'left out ❌'],
        ['Run It Back', '2310 >= 1000 → true', 'kept ✅'],
        ['Quiet Storm', '640 >= 1000 → false', 'left out ❌']
      ]
    },
    {
      type: 'flow',
      caption: 'Chaining is a factory line: filter first, then map the survivors',
      nodes: [
        { kind: 'start', text: 'chart: 4 song objects' },
        { kind: 'process', text: 'filter: keep songs with 1000+ plays' },
        { kind: 'process', text: '2 song objects left' },
        { kind: 'process', text: 'map: turn each song into "title by artist"' },
        { kind: 'end', text: 'hitLines: 2 strings (chart is unchanged)' }
      ]
    }
  ],
  syntax: {
    code: `const newArray = oldArray.map((item) => newValue);         // change every item
const keepers = oldArray.filter((item) => trueOrFalse);     // keep some items
const result = oldArray.filter(test).map(change);           // chain: filter, then map`,
    notes: [
      'Both take a callback and call it once for every item.',
      'map: the callback **returns the new value**. filter: the callback **returns true or false**.',
      'Both return a **new** array. The original is never changed.',
      'If the arrow function has curly brackets, you must write `return`.'
    ]
  },
  example: {
    title: 'This week\'s music chart',
    code: `// map with numbers: star ratings out of 5 become out of 10
const ratings = [3, 5, 4];
const outOfTen = ratings.map((r) => r * 2);
console.log(outOfTen);

const chart = [
  { title: "Neon Skies", artist: "Orbit Club", plays: 1520 },
  { title: "Paper Boats", artist: "Mei Lin", plays: 870 },
  { title: "Run It Back", artist: "Kofi K", plays: 2310 },
  { title: "Quiet Storm", artist: "Lina Rose", plays: 640 }
];

// map: one new value for EVERY song
const titles = chart.map((song) => song.title);
console.log(titles);

// filter: keep only the songs that pass the test
const hits = chart.filter((song) => song.plays >= 1000);
console.log(hits.length);

// chain them: filter first, then map the survivors
const hitLines = chart
  .filter((song) => song.plays >= 1000)
  .map((song) => \`\${song.title} by \${song.artist}\`);
console.log(hitLines);

// the original chart is untouched
console.log(chart.length);`,
    output: `[6, 10, 8]
["Neon Skies", "Paper Boats", "Run It Back", "Quiet Storm"]
2
["Neon Skies by Orbit Club", "Run It Back by Kofi K"]
4`
  },
  lineByLine: [
    { code: 'const outOfTen = ratings.map((r) => r * 2);', explain: '`map` calls the arrow function once for each rating: 3 becomes 6, 5 becomes 10, 4 becomes 8. It collects the returned values into a new array: `[6, 10, 8]`. `ratings` is unchanged.' },
    { code: 'const titles = chart.map((song) => song.title);', explain: 'Each item is a whole song object. The callback returns just its title, so we get a new array of 4 strings. Same length as the chart, as map always is.' },
    { code: 'const hits = chart.filter((song) => song.plays >= 1000);', explain: 'The callback is a test. For Neon Skies, `1520 >= 1000` is true, so it is kept. For Paper Boats, `870 >= 1000` is false, so it is left out. Two songs pass, so `hits.length` is 2.' },
    { code: '.filter((song) => song.plays >= 1000)', explain: 'Step 1 of the chain: filter makes a new array holding only the 2 hit song objects.' },
    { code: '.map((song) => \`\${song.title} by \${song.artist}\`);', explain: 'Step 2: `map` is called on filter\'s result (not on the whole chart), turning each hit into a sentence with a template literal.' },
    { code: 'console.log(chart.length);', explain: 'Still 4. Neither `map` nor `filter` changed the original array. They only built new ones.' }
  ],
  mistakes: [
    {
      title: 'Curly brackets without return',
      wrong: `const ratings = [3, 5, 4];
const outOfTen = ratings.map((r) => {
  r * 2;
});
console.log(outOfTen);`,
      right: `const ratings = [3, 5, 4];
const outOfTen = ratings.map((r) => {
  return r * 2;
});
console.log(outOfTen);`,
      why: 'With curly brackets, an arrow function only gives back a value if you write `return`. Without it, the callback returns `undefined` for every item, so the wrong version prints `[undefined, undefined, undefined]`. Either add `return` or drop the curly brackets: `(r) => r * 2`.'
    },
    {
      title: 'Not storing the new array',
      wrong: `const plays = [870, 1520, 640];
plays.filter((p) => p >= 1000);
console.log(plays);`,
      right: `const plays = [870, 1520, 640];
const bigOnes = plays.filter((p) => p >= 1000);
console.log(bigOnes);`,
      why: '`filter` does not change `plays`. It returns a **new** array, and in the wrong version that new array is thrown away, so all three numbers are printed. Store the result in a variable and print that: `[1520]`.'
    },
    {
      title: 'Using map when you want to pick items',
      wrong: `const plays = [1520, 870, 2310];
const hits = plays.map((p) => p >= 1000);
console.log(hits);`,
      right: `const plays = [1520, 870, 2310];
const hits = plays.filter((p) => p >= 1000);
console.log(hits);`,
      why: '`map` puts whatever the callback returns into the new array, so a test gives you the answers to the test: `[true, false, true]`. To **keep** the items that pass, use `filter`, which gives `[1520, 2310]`.'
    },
    {
      title: 'Chaining in the wrong order',
      wrong: `const songs = [{ title: "Echo", plays: 1200 }, { title: "Glow", plays: 300 }];
const result = songs.map((s) => s.title).filter((s) => s.plays >= 1000);
console.log(result);`,
      right: `const songs = [{ title: "Echo", plays: 1200 }, { title: "Glow", plays: 300 }];
const result = songs.filter((s) => s.plays >= 1000).map((s) => s.title);
console.log(result);`,
      why: 'In the wrong version, `map` runs first and turns every song into just a title string. Strings have no `plays` property, so `s.plays` is `undefined`, every test is false, and the result is `[]`. Filter first while you still have the whole objects, then map: `["Echo"]`.'
    }
  ],
  teacher: {
    overview: '`map` and `filter` are two of the most-used tools in real-world JavaScript. The big ideas: map **changes every item** (the same number come out as went in), filter **keeps some items** (the callback answers yes or no), and **both make a new array** without touching the original. The "aha" is that they are just last lesson\'s callbacks at work: you write a tiny function that handles ONE item, and the method does the looping for you.',
    script: [
      'Before the screen: write the 4 songs from the example on cards (title, artist, plays). Have sticky notes and a pen ready.',
      'Say: "Last lesson we passed functions into other functions. Today two array methods use that trick to do the two most common list jobs in programming."',
      'MAP: You are the map method. A student is the callback, with the job "write the song\'s title on a sticky note". Hand them each card in turn and line up the notes they give back. Ask: "How many cards went in? How many notes came out?" (4 and 4.) "Did the cards change?" (No.)',
      'FILTER: Now the student is the callback "Does this song have 1000 plays or more? Say yes or no." Put each "yes" card into a new pile. Ask: "How many came out?" (2.) "Did we change the songs themselves?" (No, we just chose some.)',
      'Show the ratings `map` and the titles `map` in code and run them. Then show the `filter`. Stress the difference: a map callback returns a new VALUE, a filter callback returns TRUE or FALSE.',
      'Chaining: repeat the card activity, filtering first and then making sticky notes only for the survivors. Then show the chained code and read it aloud from top to bottom: "Take the chart, keep the hits, then turn each hit into a sentence."',
      'Show mistake 1 (curly brackets, no return) and let them see the `undefined`s. Then show mistake 4 (wrong chain order) and ask them to explain why it gives an empty array.',
      'Give 20 minutes of practice (there is plenty in this lesson), then the quiz. Challengers move on to the loot challenge.'
    ],
    questionsToAsk: [
      'If an array has 6 items, how many items does `.map(…)` give back? (Always 6.)',
      'What must a filter callback return? (true to keep the item, false to leave it out.)',
      'After `const big = nums.filter((n) => n > 10);`, has `nums` changed? (No. filter made a new array called big.)',
      'Why does `songs.map((s) => s.title).filter((s) => s.plays > 1000)` give an empty array? (After map, the items are just strings, and strings have no plays property.)',
      'When do you have to write `return` in the callback? (When the arrow function has curly brackets.)'
    ],
    watchFor: [
      'Using `map` to pick items and getting an array of true/false values.',
      'Curly brackets with no `return`, giving `undefined` for every item.',
      'Calling `map` or `filter` without storing the result, then wondering why nothing changed.',
      'Thinking `filter` changes the items it keeps. It only chooses them.',
      'Putting `map` before `filter` in a chain on objects.'
    ],
    explorerTips: 'Do the song-card activity for both methods before any code, then repeat it with number cards. Practise `map` on simple number arrays first (`* 2`, `+ 1`), then `filter` on numbers (`> 10`), before moving on to objects. Leave chaining until both feel easy, and draw it as a factory line on paper.',
    challengerTips: 'Show the index parameter and map returning new objects with spread (see the challenger section). Ask them to rewrite a loop-and-push program from Level 6 using `map` or `filter`. Set the loot challenge, then ask them to add an extra filter to the chain (for example, only weapons).'
  },
  explorer: {
    analogy: 'Picture a **sweet factory** with two machines.\n\n- The **map machine** dips every sweet in chocolate. 10 sweets go in and 10 chocolate sweets come out. Every single one is changed.\n- The **filter machine** is a sieve. Only the sweets that are small enough fall through. 10 go in, maybe 4 come out, and they come out exactly as they went in.\n\nYou tell each machine what to do with ONE sweet (that is the callback), and the machine does it for the whole conveyor belt. The sweets on the shelf are never touched, because the machines always fill a **new** box.'
  },
  challenger: {
    deeper: 'The callback for `map` and `filter` actually receives **two** useful values: the item, and its **index** (its position number). That makes numbering easy: `.map((title, i) => …)`.\n\n`map` can also return **new objects**. Combine it with spread from l9-3 to make an updated copy of every object without changing the originals. There is one trap: an arrow function that returns an object literal needs **round brackets** around the curly brackets, as in `(song) => ({ ...song })`. Without them, JavaScript thinks the curly brackets are the function body, not an object.',
    code: `const topThree = ["Neon Skies", "Run It Back", "Paper Boats"];
const numbered = topThree.map((title, i) => \`\${i + 1}. \${title}\`);
console.log(numbered);

const songs = [{ title: "Echo", plays: 90 }, { title: "Glow", plays: 300 }];
const boosted = songs.map((song) => ({ ...song, plays: song.plays + 100 }));
console.log(boosted);
console.log(songs[0].plays);`,
    output: `["1. Neon Skies", "2. Run It Back", "3. Paper Boats"]
[{ title: "Echo", plays: 190 }, { title: "Glow", plays: 400 }]
90`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'You have an array of temperatures in °C and want a new array with every temperature converted to °F. Which method should you use?',
      options: ['filter()', 'map()', 'forEach()', 'push()'],
      answer: 1,
      hints: ['Do you want to keep some items, or change every item?', 'The new array should have the same number of items as the old one.'],
      solution: '**map()**, because every temperature must be **transformed** into a new value, and the new array has the same length. `filter()` would only choose some of the temperatures without changing them.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `const levels = [2, 4, 6];
console.log(levels.map((n) => n * 10));`,
      answer: '[20, 40, 60]',
      hints: ['map runs the callback on every item and collects the results.'],
      solution: 'It prints `[20, 40, 60]`. Each number is multiplied by 10, and map collects the three results into a new array.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'Weather readings! What is printed?',
      code: `const temps = [12, 25, 18, 30, 9];
const warm = temps.filter((t) => t >= 18);
console.log(warm);
console.log(temps.length);`,
      answer: '[25, 18, 30]\n5',
      hints: ['Test each temperature: is it 18 or more?', 'Does filter change `temps`?'],
      solution: 'It prints `[25, 18, 30]` and then `5`. Only 25, 18 and 30 pass the test (18 counts because the test is `>=`). The original `temps` array still has all 5 readings.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the method names: the first should keep only the cold readings, and the second should turn every reading into a label.',
      code: `const readings = [14, 21, 7, 19];
const cold = readings.___((t) => t < 10);
const labels = readings.___((t) => \`\${t}°C\`);
console.log(cold);
console.log(labels);`,
      blanks: [['filter'], ['map']],
      output: '[7]\n["14°C", "21°C", "7°C", "19°C"]',
      hints: ['The first callback returns true or false. Which method uses a test?', 'The second callback returns a new value for every item.'],
      solution: 'The first blank is `filter`: the callback is a test (`t < 10`), so only 7 is kept. The second is `map`: the callback returns a new string for every reading, so all 4 become labels.'
    },
    {
      id: 'p5', type: 'error',
      q: 'This prints `[undefined, undefined, undefined]` instead of `[11, 12, 13]`. What is wrong?',
      code: `const levels = [1, 2, 3];
const boosted = levels.map((lvl) => {
  lvl + 10;
});
console.log(boosted);`,
      options: [
        '`map` cannot be used on numbers.',
        'The callback needs two parameters.',
        '`boosted` should be declared with `let`.',
        'With curly brackets, the callback needs `return`. Otherwise it returns undefined for every item.'
      ],
      answer: 3,
      solutionCode: `const levels = [1, 2, 3];
const boosted = levels.map((lvl) => {
  return lvl + 10;
});
console.log(boosted);`,
      output: '[11, 12, 13]',
      hints: ['What does a function give back if it never says `return`?', 'Look at the curly brackets around the callback\'s body.'],
      solution: 'An arrow function with curly brackets must use `return` to give back a value. Without it, every call returns `undefined`, and map collects three undefineds. Adding `return` (or writing `(lvl) => lvl + 10` with no curly brackets) fixes it.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Use `map` to make a new array called `loudSongs` with every song title in CAPITALS, then print it.',
      starter: 'const songs = ["neon skies", "paper boats", "quiet storm"];\n\n// Use map to make loudSongs, then print it\n',
      solutionCode: `const songs = ["neon skies", "paper boats", "quiet storm"];
const loudSongs = songs.map((song) => song.toUpperCase());
console.log(loudSongs);`,
      check: { output: '["NEON SKIES", "PAPER BOATS", "QUIET STORM"]' },
      hints: ['The callback gets one title at a time. Which string method makes capitals?', '`songs.map((song) => song.toUpperCase())`, then store and print it.'],
      solution: '`map` calls the callback on each title, and `.toUpperCase()` returns the capitalised version. The three results are collected into `loudSongs`.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Make an array `rainyDays` holding the **names** of the days that had some rain (`rain` more than 0), then print it. Use `filter` and `map` chained together.',
      starter: 'const week = [\n  { day: "Mon", rain: 0 },\n  { day: "Tue", rain: 6 },\n  { day: "Wed", rain: 0 },\n  { day: "Thu", rain: 3 }\n];\n\n// Make rainyDays, then print it\n',
      solutionCode: `const week = [
  { day: "Mon", rain: 0 },
  { day: "Tue", rain: 6 },
  { day: "Wed", rain: 0 },
  { day: "Thu", rain: 3 }
];

const rainyDays = week
  .filter((d) => d.rain > 0)
  .map((d) => d.day);
console.log(rainyDays);`,
      check: { output: '["Tue", "Thu"]' },
      hints: ['First keep only the day objects where `d.rain > 0`.', 'Then map each remaining object to just its `day` property.'],
      solution: '`filter` keeps the Tuesday and Thursday objects (the only ones with rain above 0). Then `map` turns each object into just its day name, giving `["Tue", "Thu"]`. Filtering first matters, because after the map we would no longer have the rain values.'
    },
    {
      id: 'p8', type: 'tf',
      q: 'True or false: `filter()` always returns an array with the same length as the original.',
      answer: false,
      hints: ['What happens to items whose test returns false?'],
      solution: '**False.** `filter()` leaves out every item whose test returns false, so its new array can be shorter, or even empty. It is `map()` that always keeps the same length.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const players = ["sam", "zara"];
console.log(players.map((p) => p.toUpperCase()));`,
      answer: '["SAM", "ZARA"]',
      hints: ['map changes every item and puts the results in a new array.'],
      solution: 'It prints `["SAM", "ZARA"]`. Each name is turned into capitals, and the two results are collected into a new array.'
    },
    {
      id: 'p10', type: 'code', track: 'explorer',
      q: 'Use `filter` to make `warmDays`: only the temperatures that are **10 or more**. Print it.',
      starter: 'const temps = [8, 15, 22, 11, 5];\n\n// Make warmDays with filter, then print it\n',
      solutionCode: `const temps = [8, 15, 22, 11, 5];
const warmDays = temps.filter((t) => t >= 10);
console.log(warmDays);`,
      check: { output: '[15, 22, 11]' },
      hints: ['The callback should return true for temperatures you want to keep.', '"10 or more" is written `t >= 10`.'],
      solution: '`temps.filter((t) => t >= 10)` keeps 15, 22 and 11, and leaves out 8 and 5. The kept numbers stay in their original order: `[15, 22, 11]`.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'What does this chain print?',
      code: `const songs = [
  { title: "Echo", plays: 1200 },
  { title: "Glow", plays: 300 }
];
const result = songs
  .map((song) => song.title)
  .filter((song) => song.plays >= 1000);
console.log(result);`,
      answer: '[]',
      hints: ['After the `map`, what kind of items are in the array: objects or strings?', 'What is `"Echo".plays`?'],
      solution: 'It prints `[]`. The map runs first and turns every song into just its title string. In the filter, `song.plays` is `undefined` for a string, and `undefined >= 1000` is false, so nothing is kept. Filter first, then map.'
    },
    {
      id: 'p12', type: 'code', track: 'challenger',
      q: 'Make `chartLines`: for every song with **500 or more** plays, a line like *1. Neon Skies (1520)*. The numbers must count only the songs that made it (1, 2, 3…). Print it.',
      starter: 'const chart = [\n  { title: "Neon Skies", plays: 1520 },\n  { title: "Paper Boats", plays: 870 },\n  { title: "Tiny Drums", plays: 120 },\n  { title: "Quiet Storm", plays: 640 }\n];\n\n// Make chartLines, then print it\n',
      solutionCode: `const chart = [
  { title: "Neon Skies", plays: 1520 },
  { title: "Paper Boats", plays: 870 },
  { title: "Tiny Drums", plays: 120 },
  { title: "Quiet Storm", plays: 640 }
];

const chartLines = chart
  .filter((song) => song.plays >= 500)
  .map((song, i) => \`\${i + 1}. \${song.title} (\${song.plays})\`);
console.log(chartLines);`,
      check: { output: '["1. Neon Skies (1520)", "2. Paper Boats (870)", "3. Quiet Storm (640)"]' },
      hints: ['Filter first, so the numbering only counts songs that made it.', 'The map callback can take a second parameter: the index. Indexes start at 0, so add 1.'],
      solution: 'Filter keeps the three songs with 500+ plays. Then map uses its second parameter, the index `i`, to number them. Because the map runs on the **filtered** array, Quiet Storm is number 3, not 4.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Loot shop.** In a video game you can sell loot for **half** its value. Write a function `sellList(loot, minValue)` that returns an array of strings like *Dragon Shield sells for 60 coins*, but only for items worth **at least** `minValue`. Use `filter` and `map`, and do not change the `loot` array.',
    starter: 'const loot = [\n  { item: "Iron Sword", type: "weapon", value: 40 },\n  { item: "Health Potion", type: "potion", value: 16 },\n  { item: "Dragon Shield", type: "armour", value: 120 },\n  { item: "Mana Potion", type: "potion", value: 30 },\n  { item: "Golden Bow", type: "weapon", value: 90 }\n];\n\nfunction sellList(loot, minValue) {\n  // 1. Keep only items worth at least minValue\n  // 2. Turn each one into "<item> sells for <half its value> coins"\n}\n\nconsole.log(sellList(loot, 50));\n',
    solutionCode: `const loot = [
  { item: "Iron Sword", type: "weapon", value: 40 },
  { item: "Health Potion", type: "potion", value: 16 },
  { item: "Dragon Shield", type: "armour", value: 120 },
  { item: "Mana Potion", type: "potion", value: 30 },
  { item: "Golden Bow", type: "weapon", value: 90 }
];

function sellList(loot, minValue) {
  return loot
    .filter((thing) => thing.value >= minValue)
    .map((thing) => \`\${thing.item} sells for \${thing.value / 2} coins\`);
}

console.log(sellList(loot, 50));`,
    check: {
      tests: 'console.log(sellList(loot, 20));\nconsole.log(sellList(loot, 500));\nconsole.log(loot.length);',
      output: '["Dragon Shield sells for 60 coins", "Golden Bow sells for 45 coins"]\n["Iron Sword sells for 20 coins", "Dragon Shield sells for 60 coins", "Mana Potion sells for 15 coins", "Golden Bow sells for 45 coins"]\n[]\n5'
    },
    hints: [
      'Step 1 is a test, so use `filter` with the callback `(thing) => thing.value >= minValue`.',
      'Step 2 changes each remaining item into a string, so chain `.map(…)` and use a template literal.',
      'Half the value is `thing.value / 2`. Do not forget to `return` the whole chain from the function!'
    ],
    solution: 'The function returns one chain. `filter` keeps the items whose value is at least `minValue`. `map` then turns each kept object into a sentence, working out half the value inside a placeholder. When nothing is valuable enough (500), filter returns an empty array, and mapping an empty array gives `[]`. The final test proves `loot` still has all 5 items, because neither method changes the original.'
  },
  quiz: [
    {
      q: 'What does `map()` give back?',
      options: [
        'The same array, changed in place',
        'A new array with one result for every item',
        'Only the items that pass a test',
        'A single number'
      ],
      answer: 1,
      hint: 'Every item goes in, and one new value comes out for each.',
      explain: '`map()` returns a brand-new array of the callback\'s results, always the same length as the original. The original is not changed.'
    },
    {
      q: 'What does this print?',
      code: 'const nums = [1, 2, 3, 4];\nconsole.log(nums.filter((n) => n > 2));',
      options: ['[3, 4]', '[1, 2]', '[false, false, true, true]', '[3, 4, 5, 6]'],
      answer: 0,
      hint: 'filter keeps the items whose test is true.',
      explain: 'Only 3 and 4 are greater than 2, so filter keeps them: `[3, 4]`. An array of true/false would come from `map`, not `filter`.'
    },
    {
      q: 'What does this print?',
      code: 'const words = ["hi", "yo"];\nconsole.log(words.map((w) => w + "!"));',
      options: ['["hi", "yo"]', '["hi!"]', 'hi! yo!', '["hi!", "yo!"]'],
      answer: 3,
      hint: 'map changes every item and returns an array.',
      explain: 'Each word gets an exclamation mark added, and map collects both results in a new array: `["hi!", "yo!"]`.'
    },
    {
      q: 'After `const big = scores.filter((s) => s > 50);`, what has happened to `scores`?',
      options: [
        'Its small scores were deleted',
        'It is now empty',
        'Nothing: filter made a new array called big',
        'It was sorted into order'
      ],
      answer: 2,
      hint: 'Do map and filter ever change the original?',
      explain: 'filter never changes the original array. It builds a new array (here called `big`) holding the scores over 50.'
    },
    {
      q: 'Which line gives the titles of only the songs with more than 1000 plays?',
      options: [
        'songs.map((s) => s.title).filter((s) => s.plays > 1000)',
        'songs.filter((s) => s.plays > 1000).map((s) => s.title)',
        'songs.map((s) => s.plays > 1000)',
        'songs.filter((s) => s.title)'
      ],
      answer: 1,
      hint: 'You need the whole objects to test the plays, so which must come first?',
      explain: 'Filter first, while the items are still whole song objects with a `plays` property, then map the survivors to their titles. Mapping first would leave only strings, which have no plays.'
    }
  ],
  flashcards: [
    { front: 'What does `map()` do?', back: 'Calls a callback on every item and returns a NEW array of the results, always the same length.' },
    { front: 'What does `filter()` do?', back: 'Returns a NEW array containing only the items for which the callback returned true.' },
    { front: 'Do map and filter change the original array?', back: 'No. They always return a new array, so store the result.' },
    { front: 'In a chain, which usually comes first with arrays of objects: filter or map?', back: 'filter first (while you still have the whole objects), then map the survivors.' },
    { front: 'Why might map give `[undefined, undefined]`?', back: 'The callback has curly brackets but no `return`.' }
  ],
  summary: [
    '**map()** transforms every item: the callback returns the new value, and the new array has the same length.',
    '**filter()** keeps some items: the callback returns true (keep) or false (leave out).',
    'Both take a **callback**, both return a **new** array, and neither changes the original.',
    'With arrays of objects, use dot notation in the callback: `song.title`, `song.plays >= 1000`.',
    '**Chain** them like a factory line: `list.filter(test).map(change)`. Filter first, then map.',
    'Arrow functions with curly brackets need `return`. Without curly brackets the value is returned automatically.'
  ]
});
