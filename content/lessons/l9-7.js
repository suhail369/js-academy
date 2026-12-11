JSA.lesson({
  id: 'l9-7',
  title: 'reduce()',
  objectives: [
    'Explain what `reduce()` does: it boils a whole array down to **one value**.',
    'Write a reducer that uses an **accumulator** and the **current item**, and always give a starting value.',
    'Use reduce to add up totals, find the biggest item, count things into an object and build strings.',
    'Trace a reduce call step by step in a table.'
  ],
  explanation: [
    'You already know two array superpowers: `map()` changes every item and `filter()` keeps only some items. Both give you back a **new array**. But sometimes you want just **one answer** from a whole list: the total of all the scores, the biggest number, or how many votes each pet got. That is the job of `reduce()`. It **reduces** (boils down) a whole list to a single value.',
    'reduce walks along the array one item at a time, carrying a **running answer** with it. This running answer is called the **accumulator** (to *accumulate* means to collect or build up). Think of a snowball rolling down a hill, getting bigger with every patch of snow it rolls over.',
    'You give reduce **two things**: a callback function (called the **reducer**) and a **starting value**. In `numbers.reduce((total, n) => total + n, 0)` the reducer is `(total, n) => total + n` and the starting value is the `0` at the end, so `total` begins at 0.',
    'reduce calls your reducer **once for every item**. Each time, it passes in **(1) the accumulator so far** and **(2) the current item**. Whatever your reducer **returns** becomes the accumulator for the next item. After the last item, reduce gives back the final accumulator. That is your answer.',
    'The accumulator can be **any type**: a number for totals, a string for building text, an object for counting things, even an array. The starting value decides which: `0` for totals, `""` for strings, `{}` for counting.',
    '**Always give a starting value.** Without one, reduce secretly uses the *first item* as the starting accumulator and begins at the second item. That happens to work for adding plain numbers, but with objects it goes wrong (you end up adding a whole object to a number), and on an **empty array** reduce crashes with a `TypeError`. With a starting value, an empty array simply gives back the starting value. One small habit, lots of bugs avoided.'
  ],
  keyTerms: [
    { term: 'reduce()', meaning: 'An array method that walks through every item and combines them into one final value.' },
    { term: 'accumulator', meaning: 'The running answer that reduce carries from one item to the next, like a running total.' },
    { term: 'reducer', meaning: 'The callback function you give to reduce. It receives the accumulator and the current item and returns the new accumulator.' },
    { term: 'starting value', meaning: 'The second argument you give to reduce: the value the accumulator starts with (also called the *initial value*).' },
    { term: 'current item', meaning: 'The array item the reducer is looking at right now.' }
  ],
  realLife: {
    emoji: '🛒',
    title: 'The supermarket till',
    text: 'When your shopping goes along the conveyor belt, the till screen starts at **0** (the starting value). Each item is scanned one at a time (the current item) and its price is added to the number on the screen (the accumulator). After the last item, the screen shows **one number**: the total. The till never hands you a list back. It boils the whole trolley down to one answer. That is exactly what `reduce()` does.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Tracing `[5, 10, 3].reduce((total, n) => total + n, 0)` — the accumulator grows one step at a time.',
      headers: ['Step', 'total (accumulator) coming in', 'n (current item)', 'Reducer returns (the new total)'],
      rows: [
        ['Start', '—', '—', '0 (the starting value)'],
        ['1', '0', '5', '0 + 5 = 5'],
        ['2', '5', '10', '5 + 10 = 15'],
        ['3', '15', '3', '15 + 3 = 18'],
        ['End', '18', '—', 'reduce gives back 18']
      ]
    },
    {
      type: 'compare',
      caption: 'The three array superpowers side by side',
      columns: [
        { title: 'map()', emoji: '🎨', points: ['Changes every item', 'Gives back a new array', 'Same length as before', '[1, 2, 3] → [2, 4, 6]'] },
        { title: 'filter()', emoji: '🧹', points: ['Keeps only some items', 'Gives back a new array', 'Same length or shorter', '[1, 2, 3] → [2, 3]'] },
        { title: 'reduce()', emoji: '🧮', points: ['Combines all the items', 'Gives back ONE value', 'A number, string, object…', '[1, 2, 3] → 6'] }
      ]
    }
  ],
  syntax: {
    code: 'const result = array.reduce((accumulator, item) => {\n  // use the item to work out the new accumulator\n  return newAccumulator;\n}, startingValue);\n\n// Short version for one-line reducers (returns automatically):\nconst total = numbers.reduce((sum, n) => sum + n, 0);',
    notes: [
      'The reducer gets the **accumulator first**, then the **current item**. You can name them anything (`total`, `sum`, `best`, `counts`…), but the order never changes.',
      'If the reducer uses curly braces `{ }`, you must write `return`. A one-line arrow function without braces returns its answer automatically.',
      'The **starting value** goes after the reducer, just before the final `)`.',
      'reduce does **not** change the original array. It just gives back the answer.'
    ]
  },
  example: {
    title: 'The class reading log',
    code: `const readingLog = [
  { name: "Amir", pages: 120 },
  { name: "Zara", pages: 85 },
  { name: "Kofi", pages: 140 },
  { name: "Mei", pages: 95 }
];

// 1. Add up every reader's pages
const totalPages = readingLog.reduce((total, entry) => total + entry.pages, 0);
console.log(\`Class total: \${totalPages} pages\`);

// 2. Use the total to work out the average
const average = totalPages / readingLog.length;
console.log(\`Average: \${average} pages each\`);

// 3. Find the top reader
const topReader = readingLog.reduce((best, entry) => {
  if (entry.pages > best.pages) {
    return entry;
  }
  return best;
}, readingLog[0]);
console.log(\`Top reader: \${topReader.name} (\${topReader.pages} pages)\`);`,
    output: `Class total: 440 pages
Average: 110 pages each
Top reader: Kofi (140 pages)`
  },
  lineByLine: [
    { code: 'const totalPages = readingLog.reduce((total, entry) => total + entry.pages, 0);', explain: 'The `0` at the end is the starting value, so `total` begins at 0. For each entry, the reducer adds that reader\'s pages to the total and returns it: 0 → 120 → 205 → 345 → **440**. The final answer is stored in `totalPages`.' },
    { code: 'console.log(`Class total: ${totalPages} pages`);', explain: 'A template literal drops the total into the sentence. reduce gave back a normal number, so we can print it like any other variable.' },
    { code: 'const average = totalPages / readingLog.length;', explain: 'Because reduce gave us a plain number, we can keep doing maths with it: 440 ÷ 4 readers = **110**.' },
    { code: 'const topReader = readingLog.reduce((best, entry) => {', explain: 'A second reduce. This time the accumulator is called `best`: the **champion so far**. It holds a whole reader object, not a number.' },
    { code: 'if (entry.pages > best.pages) { return entry; }', explain: 'If the current reader has read more pages than the champion, they become the new champion: we return them.' },
    { code: 'return best;', explain: 'Otherwise the old champion stays. Either way the reducer **returns** something, so the accumulator is never lost.' },
    { code: '}, readingLog[0]);', explain: 'The starting value is the **first entry** (Amir). Step by step: Amir vs Amir (no change), Zara 85 < 120 (Amir stays), Kofi 140 > 120 (Kofi takes over), Mei 95 < 140 (Kofi stays). Kofi wins!' }
  ],
  mistakes: [
    {
      title: 'Forgetting return inside curly braces',
      wrong: `const coins = [4, 6, 10];
const total = coins.reduce((sum, c) => {
  sum + c;
}, 0);
console.log(total); // undefined`,
      right: `const coins = [4, 6, 10];
const total = coins.reduce((sum, c) => {
  return sum + c;
}, 0);
console.log(total); // 20`,
      why: 'With curly braces, an arrow function only gives back a value if you write `return`. Without it, the reducer returns `undefined`, so the running total is lost after the very first item and the final answer is `undefined`. Either add `return`, or use the short form `(sum, c) => sum + c`.'
    },
    {
      title: 'Leaving out the starting value',
      wrong: `const bags = [
  { colour: "red", marbles: 3 },
  { colour: "blue", marbles: 5 }
];
const total = bags.reduce((sum, bag) => sum + bag.marbles);
console.log(total); // [object Object]5`,
      right: `const bags = [
  { colour: "red", marbles: 3 },
  { colour: "blue", marbles: 5 }
];
const total = bags.reduce((sum, bag) => sum + bag.marbles, 0);
console.log(total); // 8`,
      why: 'With no starting value, reduce uses the **first item** (the whole red bag object!) as the accumulator and starts at the second item. So it works out "red bag object + 5", which JavaScript turns into the strange text `[object Object]5`. On an empty array it would crash instead. Give `0` as the starting value and it works: 0 + 3 + 5 = 8.'
    },
    {
      title: 'Changing the object but not returning it',
      wrong: `const votes = ["cats", "dogs", "cats"];
const tally = votes.reduce((counts, vote) => {
  counts[vote] = (counts[vote] || 0) + 1;
}, {});`,
      right: `const votes = ["cats", "dogs", "cats"];
const tally = votes.reduce((counts, vote) => {
  counts[vote] = (counts[vote] || 0) + 1;
  return counts;
}, {});
console.log(tally); // { cats: 2, dogs: 1 }`,
      why: 'Updating the object is not enough. The reducer must **hand it back** with `return counts;`. In the wrong version the first step returns `undefined`, so on the second step `counts` is `undefined` and JavaScript crashes with a TypeError (something like "Cannot set properties of undefined").'
    },
    {
      title: 'Putting the item first and the accumulator second',
      wrong: `const fruits = ["kiwi", "plum", "kiwi"];
const counts = fruits.reduce((fruit, totals) => {
  totals[fruit] = (totals[fruit] || 0) + 1;
  return totals;
}, {});`,
      right: `const fruits = ["kiwi", "plum", "kiwi"];
const counts = fruits.reduce((totals, fruit) => {
  totals[fruit] = (totals[fruit] || 0) + 1;
  return totals;
}, {});
console.log(counts); // { kiwi: 2, plum: 1 }`,
      why: 'reduce **always** passes the accumulator first and the item second. The names you choose do not change that. In the wrong version, `fruit` actually holds the counts object and `totals` holds each fruit name, so the counting never works. Accumulator first, item second.'
    }
  ],
  teacher: {
    overview: 'The big idea: reduce **combines a whole list into one value** by carrying a running answer (the accumulator) from item to item. The "aha" moment is seeing that **whatever the reducer returns becomes the next accumulator**. A student who can fill in a trace table by hand truly understands reduce. Make "always give a starting value" the lesson\'s motto.',
    script: [
      'Before the screen: write 5, 10 and 3 on three sticky notes and put them in a row on the table. Give one student a "running total" card with **0** written on it.',
      'Say: "You are the accumulator. Walk along the row. At each sticky note, add its number to your card, cross out the old number and write the new one." Let them do it: 0 → 5 → 15 → 18.',
      'Say: "That is exactly what reduce does. The card is the **accumulator**, the sticky note you are standing at is the **current item**, and the 0 you started with is the **starting value**."',
      'Show the trace table visual. Point at each row and ask: "What comes in? What does the reducer return?"',
      'Open the example and ask them to predict the top reader **before** running it. Then change Kofi\'s pages to 60 and predict again (Amir should win now).',
      'Show mistake 1 (no `return`) live. Ask: "Why `undefined`?" Link it back to the card: if you forget to hand the card on, the next step has nothing to add to.',
      'Show mistake 2. Then run `[].reduce((a, b) => a + b)` (crash) and `[].reduce((a, b) => a + b, 0)` (gives 0). Say: "Always give a starting value."',
      'Practice time. Do the vote-counting question together first: draw the object on paper and update it after every vote.'
    ],
    questionsToAsk: [
      'What is the accumulator? (The running answer that reduce carries from one item to the next.)',
      'Does reduce give back an array or one value? (One value — although that one value could be an object or an array.)',
      'In `nums.reduce((a, n) => a + n, 100)`, what does `a` start as? (100.)',
      'Why do we always give a starting value? (So empty arrays do not crash, and the accumulator starts as the right type: 0, "", or {}.)',
      'Which parameter comes first in the reducer? (The accumulator, always.)'
    ],
    watchFor: [
      'Forgetting `return` when the reducer uses curly braces.',
      'Putting the starting value in the wrong place, for example inside the arrow function\'s brackets instead of after the reducer.',
      'Thinking the first parameter is the item. It is always the accumulator.',
      'Reaching for reduce when map or filter is the better tool. reduce is for when you want ONE final value.'
    ],
    explorerTips: 'Repeat the sticky-note walk several times with different starting values (0, then 100) before touching the keyboard. Stay with number totals until the trace table feels easy, then try building a string (starting with `""`), and only then objects. Ask them to fill in a trace table on paper before every run, and celebrate when the computer agrees with them.',
    challengerTips: 'Ask them to rebuild `map` and `filter` using only reduce (the accumulator is an array that starts as `[]`). Explore chaining filter → map → reduce, and the extra reducer parameters (index and the whole array). Set the league-table challenge, then ask them to add goal difference or a "most wins" search.'
  },
  explorer: {
    analogy: 'Imagine rolling a **snowball** down a snowy hill.\n\n- The little ball of snow you start with is the **starting value**.\n- Every patch of snow it rolls over is an **item** in the array.\n- The snowball itself is the **accumulator**. It gets bigger with every patch it picks up.\n- At the bottom of the hill you have **one big snowball**: the answer!\n\nFor `[5, 10, 3]` starting at `0`: tiny snowball 0 → picks up 5 → 5 → picks up 10 → 15 → picks up 3 → **18** at the bottom.'
  },
  challenger: {
    deeper: 'The reducer can actually receive **four** arguments: `(accumulator, item, index, array)`. Most of the time you only need the first two. Because the accumulator can be anything, reduce is the most flexible array method: you could even rebuild `map` or `filter` with it by starting with `[]` and pushing into it.\n\nReal programs often **chain** methods: first `filter` out what you don\'t want, then `map` each item to a number, then `reduce` to one total. Read the chain from top to bottom like a factory line.\n\nWhat really happens with **no** starting value? reduce takes item 0 as the accumulator and begins at item 1. For an empty array there is no item 0, so it throws an error like *TypeError: Reduce of empty array with no initial value*.',
    code: `const pocketMoney = [
  { week: 1, earned: 5, spent: 2 },
  { week: 2, earned: 5, spent: 7 },
  { week: 3, earned: 8, spent: 1 }
];

const saved = pocketMoney
  .filter((w) => w.earned > w.spent)
  .map((w) => w.earned - w.spent)
  .reduce((total, amount) => total + amount, 0);

console.log(\`Saved in good weeks: \${saved} coins\`);`,
    output: `Saved in good weeks: 10 coins`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What does `reduce()` give back?',
      options: [
        'A new array, the same length as the original',
        'A shorter array containing only some of the items',
        'One single value built from all the items',
        'Nothing — it only changes the original array'
      ],
      answer: 2,
      hints: ['Think about the supermarket till: what does it show at the end?', 'The name means "boil down".'],
      solution: '**One single value.** reduce combines all the items into one answer, using the accumulator. `map` gives a same-length array and `filter` gives a shorter (or equal) array. reduce never changes the original array.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'Maya wore a step counter for three days. What will this print?',
      code: `const steps = [3000, 4500, 2500];
const totalSteps = steps.reduce((sum, s) => sum + s, 0);
console.log(totalSteps);`,
      answer: '10000',
      hints: ['`sum` starts at 0 because of the starting value.', 'Add the items one at a time: 0 + 3000, then + 4500, then + 2500.'],
      solution: 'It prints **10000**. The accumulator goes 0 → 3000 → 7500 → 10000, and reduce gives back the final value.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the code adds up all the marbles and prints **28**.',
      code: `const marbles = [12, 7, 9];
const total = marbles.___((sum, m) => sum + m, ___);
console.log(total);`,
      blanks: [['reduce'], ['0']],
      output: '28',
      hints: ['Which array method boils a list down to one value?', 'What number should a running total start at?'],
      solution: '`marbles.reduce((sum, m) => sum + m, 0)` starts the total at **0**, then adds 12, 7 and 9 to get **28**.'
    },
    {
      id: 'p4', type: 'error',
      q: 'Leo wants to add up the laps he swam, but this prints `undefined`. What is wrong?',
      code: `const laps = [2, 4, 1];
const totalLaps = laps.reduce((sum, lap) => {
  sum + lap;
}, 0);
console.log(totalLaps);`,
      options: [
        'The starting value should be 1, not 0.',
        'The reducer uses curly braces but never returns the new total, so the accumulator becomes undefined.',
        'reduce cannot be used on arrays of numbers.',
        'The parameter `lap` must be called `item`.'
      ],
      answer: 1,
      solutionCode: `const laps = [2, 4, 1];
const totalLaps = laps.reduce((sum, lap) => {
  return sum + lap;
}, 0);
console.log(totalLaps);`,
      output: '7',
      hints: ['What does a function with curly braces give back if it has no `return`?', 'Whatever the reducer returns becomes the next accumulator.'],
      solution: 'With curly braces you must write `return sum + lap;`. Without it, every step returns `undefined`. The fixed code prints **7** (0 + 2 + 4 + 1).'
    },
    {
      id: 'p5', type: 'code',
      q: 'The class is voting for a class pet. Use `reduce` to count the votes into an object, then print it. It should print `{ hamster: 3, fish: 2, rabbit: 1 }`.',
      starter: 'const votes = ["hamster", "fish", "hamster", "rabbit", "hamster", "fish"];\n\n// Use reduce to count the votes into an object called tally\n// Start with an empty object {}\n\n',
      solutionCode: `const votes = ["hamster", "fish", "hamster", "rabbit", "hamster", "fish"];

const tally = votes.reduce((counts, vote) => {
  counts[vote] = (counts[vote] || 0) + 1;
  return counts;
}, {});

console.log(tally);`,
      check: { output: '{ hamster: 3, fish: 2, rabbit: 1 }' },
      hints: [
        'The starting value is an empty object: `{}`.',
        'Inside the reducer, `counts[vote]` is `undefined` the first time a pet appears. `(counts[vote] || 0) + 1` turns that into 1.',
        'Do not forget `return counts;` at the end of the reducer.'
      ],
      solution: 'Start with `{}`. For each vote, `counts[vote] = (counts[vote] || 0) + 1;` adds 1 to that pet\'s count (using 0 if the pet is new, because `undefined || 0` gives 0). Then `return counts;` hands the object on to the next step. The final object is `{ hamster: 3, fish: 2, rabbit: 1 }`.'
    },
    {
      id: 'p6', type: 'tf',
      q: 'True or false: if you leave out the starting value and the array is empty, reduce crashes with an error.',
      answer: true,
      hints: ['Without a starting value, reduce tries to use the first item as the accumulator. What if there is no first item?'],
      solution: '**True.** With no starting value, reduce needs item 0 to start with. An empty array has no item 0, so it throws a TypeError. With a starting value, `[].reduce((a, b) => a + b, 0)` just gives back `0`.'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'Look closely at the starting value! What does this print?',
      code: `const result = [1, 2, 3].reduce((acc, n) => acc + n, 10);
console.log(result);`,
      options: ['6', '10', '16', '123'],
      answer: 2,
      hints: ['The accumulator does not start at 0 this time.', 'Start at 10, then add 1, 2 and 3.'],
      solution: 'It prints **16**. The starting value is 10, so the accumulator goes 10 → 11 → 13 → 16.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Noah\'s football team scored these goals in four matches: `[2, 0, 3, 1]`. Use `reduce` to add them up and print the total.',
      starter: 'const goals = [2, 0, 3, 1];\n\n// Add up all the goals with reduce, then print the total\n',
      solutionCode: `const goals = [2, 0, 3, 1];
const totalGoals = goals.reduce((total, g) => total + g, 0);
console.log(totalGoals);`,
      check: { output: '6' },
      hints: ['Copy the pattern: `goals.reduce((total, g) => total + g, 0)`.', 'Store the answer in a variable, then `console.log` it.'],
      solution: '`goals.reduce((total, g) => total + g, 0)` starts at 0 and adds each match: 0 → 2 → 2 → 5 → **6**.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'reduce can build strings too. What does this print?',
      code: `const words = ["portable", "network", "graphics"];
const acronym = words.reduce((acc, word) => acc + word[0].toUpperCase(), "");
console.log(acronym);`,
      answer: 'PNG',
      hints: ['The starting value is an empty string `""`.', '`word[0]` is the first letter of each word.'],
      solution: 'It prints **PNG**. The accumulator starts as `""`, then gains the first letter of each word in capitals: "" → "P" → "PN" → "PNG". (PNG is a real picture file type!)'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'Use `reduce` to find the **longest word** in `["cat", "giraffe", "hippo", "elephant", "ant"]` and print it.',
      starter: 'const words = ["cat", "giraffe", "hippo", "elephant", "ant"];\n\n// Find the longest word with reduce\n',
      solutionCode: `const words = ["cat", "giraffe", "hippo", "elephant", "ant"];

const longest = words.reduce((best, word) => {
  if (word.length > best.length) {
    return word;
  }
  return best;
}, "");

console.log(longest);`,
      check: { output: 'elephant' },
      hints: ['The accumulator is the longest word found so far.', 'Compare `word.length` with `best.length`. A starting value of `""` (length 0) works, because every word is longer than nothing.'],
      solution: 'The accumulator `best` holds the champion so far. Each word that is longer replaces it: "" → "cat" → "giraffe" → "giraffe" → "elephant" → "elephant". It prints **elephant**.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Ella wants the **highest** temperature from a week of freezing winter readings: `[-5, -2, -8, -3]`. She writes `temps.reduce((best, t) => Math.max(best, t), 0)`. Explain why her answer will be wrong and how to fix it.',
      hints: ['What is the biggest number out of 0 and all those readings?', 'Is 0 actually one of the readings?'],
      solution: 'Her starting value is **0**, and every reading is below 0, so 0 stays the "highest" all the way through and the answer is **0**, a temperature that was never measured. The fix is to start with a real reading, for example the first one: `temps.reduce((best, t) => Math.max(best, t), temps[0])`, which gives **-2**. When finding the biggest or smallest item, start with the first item, not with 0.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**League table.** A win earns **3 points**, a draw **1 point** and a loss **0 points**. Use `reduce` to turn the `results` array into an object of points for each team, then print it. It should print `{ Rockets: 6, Comets: 4, Meteors: 1 }`.',
    starter: 'const results = [\n  { team: "Rockets", result: "win" },\n  { team: "Comets", result: "draw" },\n  { team: "Rockets", result: "loss" },\n  { team: "Comets", result: "win" },\n  { team: "Rockets", result: "win" },\n  { team: "Meteors", result: "draw" }\n];\n\n// Build the points table with reduce\n\n',
    solutionCode: `const results = [
  { team: "Rockets", result: "win" },
  { team: "Comets", result: "draw" },
  { team: "Rockets", result: "loss" },
  { team: "Comets", result: "win" },
  { team: "Rockets", result: "win" },
  { team: "Meteors", result: "draw" }
];

const table = results.reduce((points, match) => {
  let earned = 0;
  if (match.result === "win") {
    earned = 3;
  } else if (match.result === "draw") {
    earned = 1;
  }
  points[match.team] = (points[match.team] || 0) + earned;
  return points;
}, {});

console.log(table);`,
    check: { output: '{ Rockets: 6, Comets: 4, Meteors: 1 }' },
    hints: [
      'This is like counting votes, but instead of adding 1 each time you add the points that match earned.',
      'Start with `{}`. Inside the reducer, work out `earned` (3, 1 or 0) with if / else if.',
      'Then do `points[match.team] = (points[match.team] || 0) + earned;` and remember to `return points;`.'
    ],
    solution: 'Start with an empty object. For each match, work out how many points were earned (3 for a win, 1 for a draw, 0 for a loss), then add them to that team\'s total, using 0 if the team is new. Return the object every time. Rockets: 3 + 0 + 3 = **6**, Comets: 1 + 3 = **4**, Meteors: **1**.'
  },
  quiz: [
    {
      q: 'In `scores.reduce((total, s) => total + s, 0)`, what is `total`?',
      options: ['The current item', 'The accumulator — the running answer so far', 'The length of the array', 'The original array'],
      answer: 1,
      hint: 'It is the first parameter of the reducer.',
      explain: '`total` is the accumulator. It starts at 0 and carries the running answer from one item to the next.'
    },
    {
      q: 'What does this print?',
      code: 'const r = [2, 4, 6].reduce((acc, n) => acc + n, 0);\nconsole.log(r);',
      options: ['12', '246', '[2, 4, 6]', '6'],
      answer: 0,
      hint: 'Start at 0 and add each number.',
      explain: '0 + 2 + 4 + 6 = 12. reduce gives back one number.'
    },
    {
      q: 'Why should you always give reduce a starting value?',
      options: [
        'It makes reduce run faster',
        'It lets reduce change the original array',
        'Without it, the first item becomes the accumulator, which breaks with objects and crashes on empty arrays',
        'reduce cannot add numbers without it'
      ],
      answer: 2,
      hint: 'Think about what happens with an empty array.',
      explain: 'Without a starting value, reduce uses item 0 as the accumulator. That goes wrong with arrays of objects and throws a TypeError on empty arrays. A starting value avoids both problems.'
    },
    {
      q: 'What does this print?',
      code: 'const word = ["a", "b", "c"].reduce((acc, letter) => letter + acc, "");\nconsole.log(word);',
      options: ['abc', 'a', 'An error', 'cba'],
      answer: 3,
      hint: 'Look carefully: the new letter is added in FRONT of the accumulator.',
      explain: 'The accumulator goes "" → "a" → "ba" → "cba", because each new letter is placed before what we had so far.'
    },
    {
      q: 'What must a reducer written with curly braces `{ }` always do?',
      options: ['Print the item with console.log', 'Change the original array', 'Return the new accumulator', 'Call reduce again'],
      answer: 2,
      hint: 'Whatever it gives back becomes the next accumulator.',
      explain: 'The reducer must `return` the new accumulator. If it forgets, the accumulator becomes `undefined`.'
    }
  ],
  flashcards: [
    { front: 'What does reduce() do?', back: 'Combines all the items in an array into ONE value, using a running answer called the accumulator.' },
    { front: 'What are the reducer\'s first two parameters?', back: '(accumulator, currentItem) — the accumulator always comes first.' },
    { front: 'Why always give reduce a starting value?', back: 'So empty arrays don\'t crash and the accumulator starts as the right type: 0, "", {} or the first item.' },
    { front: 'How do you count things into an object with reduce?', back: 'Start with {}, then in the reducer: counts[item] = (counts[item] || 0) + 1; return counts;' }
  ],
  summary: [
    '`reduce()` boils a whole array down to **one value**.',
    'The reducer gets the **accumulator** (the answer so far) and the **current item**, and must **return** the new accumulator.',
    '**Always give a starting value**: `0` for totals, `""` for strings, `{}` for counting, the first item when searching for the biggest.',
    'With curly braces, remember `return`, or the accumulator becomes `undefined`.',
    'Trace tables (accumulator in → current item → value returned) are the best way to understand and check a reduce.'
  ]
});
