JSA.lesson({
  id: 'l6-8',
  title: 'Looping Through Arrays',
  objectives: [
    'Visit every item of an array with a `for` loop and an index.',
    'Visit every item more simply with a `for...of` loop.',
    'Use loops to add up a total, find the biggest value and count matching items.',
    'Build a brand-new array inside a loop with `push()`.'
  ],
  explanation: [
    'This is the moment arrays and loops team up — and it is a superpower. Instead of writing one line per item, a **loop** can visit every item for you, whether the list has 7 items or 7,000.',
    '**Way 1: a `for` loop with an index.** You already know `for` loops from Level 4. Start `i` at **0** (the first index), keep going while `i < temps.length`, and add 1 each time. Inside the loop, `temps[i]` is the current item. Because the last index is `length - 1`, the condition must be `<`, **not** `<=`.',
    '**Way 2: a `for...of` loop.** `for (const temp of temps) { ... }` reads like English: "for each temp **of** the temps array". Each time round, `temp` holds the **next item\'s value** — no index, no square brackets, no chance of an off-by-one mistake. Use it whenever you only need the values.',
    'So which one? Use `for...of` when you just need each value. Use the classic `for` loop when you need the **index** — for example to use a **parallel array** (`days[i]` with `temps[i]`) or to **change** the items in the array (`temps[i] = ...`).',
    'Loops over arrays use a few classic **patterns** that you will use again and again:\n- **Total:** start a variable at 0 *before* the loop, and add each item to it inside the loop.\n- **Biggest:** start with the **first item**, then replace it whenever you find something bigger.\n- **Count:** start a counter at 0 and add 1 each time an `if` matches.\n- **Build a new list:** start with an empty array `[]` and `push` the items you want to keep.',
    'Notice that in every pattern the starting variable is made **before** the loop. If you made it inside, it would be reset every time round — and you could not use it after the loop finishes (remember scope from Level 5).'
  ],
  keyTerms: [
    { term: 'iterate', meaning: 'To go through the items of a list one at a time. Each trip round the loop is one **iteration**.' },
    { term: 'for...of', meaning: 'A loop that gives you each **value** in an array, one at a time: `for (const item of list) { ... }`.' },
    { term: 'accumulator', meaning: 'A variable that collects a result as the loop runs, like a running `total` that starts at 0.' },
    { term: 'off-by-one error', meaning: 'A bug where a loop runs one time too many or too few — often from using `<=` instead of `<`.' },
    { term: 'pattern', meaning: 'A common shape of code that solves a common problem, like "total", "biggest" or "count".' }
  ],
  realLife: {
    emoji: '🌡️',
    title: 'The weather diary',
    text: 'For a school science project, Zara records the temperature every day for a week. To find the total, she does not stare at all seven numbers at once — she goes down the list **one at a time**, adding each number to a running total in her head. To find the hottest day, she keeps her finger on "the hottest so far" and moves it whenever she spots something hotter. That is exactly what a loop does: visit each item in turn and do the same small job each time.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Tracing the "total" loop for temps = [14, 17, 21, 19]. total starts at 0 before the loop.',
      headers: ['i', 'i < temps.length?', 'temps[i]', 'total after total += temps[i]'],
      rows: [
        ['0', '0 < 4 → true', '14', '14'],
        ['1', '1 < 4 → true', '17', '31'],
        ['2', '2 < 4 → true', '21', '52'],
        ['3', '3 < 4 → true', '19', '71'],
        ['4', '4 < 4 → false', '—', 'loop stops: total is 71']
      ]
    },
    {
      type: 'compare',
      caption: 'Two ways to loop through an array',
      columns: [
        {
          title: 'for with an index',
          emoji: '🔢',
          points: [
            'for (let i = 0; i < temps.length; i++)',
            'Item is temps[i]',
            'You know the position (i)',
            'Use it for parallel arrays or to change items'
          ]
        },
        {
          title: 'for...of',
          emoji: '✨',
          points: [
            'for (const temp of temps)',
            'Item is temp — the value itself',
            'Shorter, no off-by-one mistakes',
            'Use it when you only need the values'
          ]
        }
      ]
    }
  ],
  syntax: {
    code: '// With an index\nfor (let i = 0; i < list.length; i++) {\n  console.log(i, list[i]);\n}\n\n// Values only\nfor (const item of list) {\n  console.log(item);\n}',
    notes: [
      'Start at `i = 0` and use `i < list.length` (not `<=`).',
      'In `for...of`, the loop variable holds each **value**, not the index.',
      'Make totals, counters and new arrays **before** the loop starts.',
      'Need the index (parallel arrays, changing items)? Use the classic `for` loop.'
    ]
  },
  example: {
    title: 'A week of weather',
    code: `const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const temps = [14, 17, 21, 19, 12, 16, 20];

// 1. Print each day with its temperature
for (let i = 0; i < temps.length; i++) {
  console.log(days[i] + ": " + temps[i] + "°C");
}

// 2. Add them all up
let total = 0;
for (const temp of temps) {
  total += temp;
}
console.log("Total:", total);
console.log("Average:", total / temps.length);

// 3. Find the hottest
let hottest = temps[0];
for (const temp of temps) {
  if (temp > hottest) {
    hottest = temp;
  }
}
console.log("Hottest:", hottest);

// 4. Count and collect the warm days (18°C or more)
let warmCount = 0;
const warmDays = [];
for (let i = 0; i < temps.length; i++) {
  if (temps[i] >= 18) {
    warmCount++;
    warmDays.push(days[i]);
  }
}
console.log("Warm days:", warmCount, warmDays);`,
    output: `Mon: 14°C
Tue: 17°C
Wed: 21°C
Thu: 19°C
Fri: 12°C
Sat: 16°C
Sun: 20°C
Total: 119
Average: 17
Hottest: 21
Warm days: 3 ["Wed", "Thu", "Sun"]`
  },
  lineByLine: [
    { code: 'for (let i = 0; i < temps.length; i++) {', explain: '`i` goes 0, 1, 2 … 6. When `i` reaches 7, `7 < 7` is false and the loop stops — so we never go past the last index.' },
    { code: 'console.log(days[i] + ": " + temps[i] + "°C");', explain: 'The **same** index `i` is used in both parallel arrays, so each day is matched with its own temperature. That is why we need an index here.' },
    { code: 'let total = 0;', explain: 'The accumulator starts at 0 **before** the loop, so it is not reset each time round.' },
    { code: 'for (const temp of temps) {', explain: 'A `for...of` loop: `temp` is 14, then 17, then 21 … — the values themselves. We do not need the index to add things up.' },
    { code: 'total += temp;', explain: 'Add the current temperature to the running total. After the loop, `total` is 119.' },
    { code: 'console.log("Average:", total / temps.length);', explain: 'Average = total ÷ how many. Using `temps.length` (7) means this still works if more days are added.' },
    { code: 'let hottest = temps[0];', explain: 'Start with the **first** temperature as "the hottest so far". (Starting at 0 would go wrong if every temperature were below zero!)' },
    { code: 'if (temp > hottest) { hottest = temp; }', explain: 'Whenever a hotter temperature turns up, it becomes the new "hottest so far". By the end, it is the hottest of all: 21.' },
    { code: 'warmDays.push(days[i]);', explain: 'Build a **new** array: every time a day is warm enough, push its name. The original arrays are not changed.' }
  ],
  mistakes: [
    {
      title: 'Using <= in the loop condition',
      wrong: `const temps = [14, 17, 21];
for (let i = 0; i <= temps.length; i++) {
  console.log(temps[i]);
}`,
      right: `const temps = [14, 17, 21];
for (let i = 0; i < temps.length; i++) {
  console.log(temps[i]);
}`,
      why: 'With `<=`, the loop also runs when `i` is 3 — but the last index is 2, so `temps[3]` is `undefined` and gets printed. This is a classic **off-by-one error**. Use `<` with `.length` (or use `for...of`, which cannot make this mistake).'
    },
    {
      title: 'Starting the biggest at 0',
      wrong: `const winter = [-3, -7, -1];
let warmest = 0;
for (const t of winter) {
  if (t > warmest) { warmest = t; }
}
console.log(warmest);   // 0 — wrong!`,
      right: `const winter = [-3, -7, -1];
let warmest = winter[0];
for (const t of winter) {
  if (t > warmest) { warmest = t; }
}
console.log(warmest);   // -1`,
      why: 'Every temperature is below 0, so none of them is bigger than the starting 0 — and the answer 0 is not even in the list! Start with the **first item** so the answer is always a real value from the array.'
    },
    {
      title: 'Making the total inside the loop',
      wrong: `const rain = [3, 0, 5];
for (const mm of rain) {
  let total = 0;
  total += mm;
}
console.log(total);   // ReferenceError`,
      right: `const rain = [3, 0, 5];
let total = 0;
for (const mm of rain) {
  total += mm;
}
console.log(total);   // 8`,
      why: 'Inside the loop, `total` is reset to 0 on **every** trip round, and because it lives inside the `{ }` block it does not exist after the loop (scope!). Create accumulators **before** the loop.'
    },
    {
      title: 'Trying to change items with for...of',
      wrong: `const temps = [10, 20];
for (let t of temps) {
  t = t + 1;
}
console.log(temps);   // [10, 20] — unchanged`,
      right: `const temps = [10, 20];
for (let i = 0; i < temps.length; i++) {
  temps[i] = temps[i] + 1;
}
console.log(temps);   // [11, 21]`,
      why: 'In `for...of`, the loop variable holds a **copy** of each value. Changing it does not touch the array. To change the items, you need the index: `temps[i] = ...`.'
    }
  ],
  teacher: {
    overview: 'This is the payoff lesson for the whole level: loops + arrays. The two loop styles matter, but the real goal is the **four patterns** — total, biggest, count, build-a-new-list. If they can write each pattern from a blank screen, they are ready for the project.',
    script: [
      'Before the screen: write seven temperatures on separate sticky notes in a row. Hand a student a "total" card that says 0.',
      'Say: "Go along the row one note at a time and add each number to your card." Let them do it out loud. Say: "You just ran a loop with an accumulator."',
      'Write the `for` loop with `i` on paper. Trace it in a table (i, temps[i], total) for the first three notes. Point out why the condition is `i < temps.length`.',
      'Show the `for...of` version. Say: "Same job, but JavaScript hands you each value — no index needed." Ask: "When would we still need `i`?" (To match `days[i]`, or to change items.)',
      'Play "hottest so far": a student keeps a finger on the hottest note while walking along the row, moving it when they find a hotter one. Then write the code together.',
      'Run the example and match each section of output with its pattern.',
      'Show the `<=` mistake and the "biggest starts at 0" mistake with negative winter temperatures. Ask them to predict the wrong output before running.',
      'Practice questions, then the quiz. Finish by asking them to name the four patterns and what each one starts with (0, first item, 0, empty array).'
    ],
    questionsToAsk: [
      'Why is the loop condition `i < temps.length` and not `i <= temps.length`? (The last index is length − 1.)',
      'In `for (const temp of temps)`, what is `temp`? (Each value in the array, one at a time.)',
      'Where should `let total = 0;` go — before, inside or after the loop? (Before.)',
      'Why start `hottest` at `temps[0]` instead of 0? (0 might be higher than every real value, e.g. negative temperatures.)',
      'When do you need a classic `for` loop instead of `for...of`? (When you need the index — parallel arrays or changing items.)'
    ],
    watchFor: [
      'Off-by-one errors with `<=`.',
      'Creating the accumulator inside the loop.',
      'Using `temps[temp]` inside a `for...of` loop (mixing up values and indexes).',
      'Expecting `for...of` to let them change the array items.'
    ],
    explorerTips: 'Act out each pattern with sticky notes before coding it. Teach `for...of` first (it is friendlier), and only add the indexed loop once they are confident. Do one pattern per mini-session: total, then biggest, then count. Trace tables on paper are very helpful.',
    challengerTips: 'Ask them to track the **index** of the biggest value (so they can print which day it was), loop backwards, and stop early with `break` when searching. The challenge combines all four patterns with parallel arrays. Mention that Level 9 shows `map`, `filter` and `reduce`, which wrap these exact patterns up in one line.'
  },
  explorer: {
    analogy: 'Imagine a **conveyor belt at a sushi restaurant**. Plates go past you one at a time, in order.\n\n- `for...of` → each plate stops in front of you, you look at what is on it, then the next one comes along.\n- **Total:** you add up the price of every plate as it passes.\n- **Biggest:** you remember the most expensive plate so far, and swap it whenever a pricier one goes by.\n- **Build a new list:** you take every plate you like and put it on your own tray (`push`).\n\nWhen the belt runs out of plates, the loop stops.'
  },
  challenger: {
    deeper: 'Often you want to know **where** the biggest or smallest value is, not just what it is. Track the **index** instead of the value: start with `0`, and whenever `temps[i]` beats `temps[bestIndex]`, set `bestIndex = i`. Then you can use that index in a parallel array to find the day.\n\nYou can also loop **backwards** by starting at the last index and counting down: `for (let i = list.length - 1; i >= 0; i--)`. And when you are searching for something, `break` (from Level 4) lets you stop as soon as you find it.\n\nIn Level 9 you will meet `map`, `filter` and `reduce`, which do the "build a new list" and "total" patterns in a single line — but they are built on exactly these loops.',
    code: `const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const temps = [14, 17, 9, 19, 12];

let coldIndex = 0;
for (let i = 1; i < temps.length; i++) {
  if (temps[i] < temps[coldIndex]) {
    coldIndex = i;
  }
}
console.log("Coldest:", days[coldIndex], temps[coldIndex]);

const backwards = [];
for (let i = days.length - 1; i >= 0; i--) {
  backwards.push(days[i]);
}
console.log(backwards);`,
    output: `Coldest: Wed 9
["Fri", "Thu", "Wed", "Tue", "Mon"]`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which condition makes `for (let i = 0; ____; i++)` visit **every** index of `temps` exactly once?',
      options: ['i <= temps.length', 'i < temps.length', 'i < temps.length - 1', 'i > temps.length'],
      answer: 1,
      hints: ['The last index is `temps.length - 1`.', 'Which condition is still true for the last index but false straight after?'],
      solution: '`i < temps.length`. It is true for every index from 0 up to `length - 1`, then false. `<=` goes one too far (giving `undefined`), and `< temps.length - 1` stops one too early.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print? Type the exact output.',
      code: `const rainy = ["Mon", "Wed", "Sat"];
for (const day of rainy) {
  console.log("Umbrella on " + day);
}`,
      answer: 'Umbrella on Mon\nUmbrella on Wed\nUmbrella on Sat',
      hints: ['`day` holds each value in turn: first "Mon", then…'],
      solution: 'The loop runs three times, once per item. Each time, `day` holds the next value, so it prints `Umbrella on Mon`, `Umbrella on Wed` and `Umbrella on Sat`.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What does this print?',
      code: `const rain = [3, 0, 5, 2];
let total = 0;
for (const mm of rain) {
  total += mm;
}
console.log(total);`,
      options: ['4', '10', '2', '3052'],
      answer: 1,
      hints: ['Add each value to the running total: 0 + 3, then + 0, then…'],
      solution: 'The total goes 0 → 3 → 3 → 8 → 10. It prints **10**. (The values are numbers, not strings, so `+=` adds rather than joins.)'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks to add up all the temperatures.',
      code: `const temps = [10, 12, 11];
let total = 0;
for (const temp ___ temps) {
  total ___ temp;
}
console.log(total);`,
      blanks: [['of'], ['+=']],
      output: '33',
      hints: ['Which little word makes a loop that gives you each value?', 'Which operator adds to what is already in `total`?'],
      solution: '`for (const temp of temps)` visits each value and `total += temp;` adds it on. 10 + 12 + 11 = **33**.'
    },
    {
      id: 'p5', type: 'tf',
      q: 'True or false: in a `for...of` loop, you get each item\'s **value** directly, without using an index.',
      answer: true,
      hints: ['Look at the example: what is `temp` each time round?'],
      solution: '**True.** In `for (const temp of temps)`, `temp` is the value itself (14, 17, 21…). There is no index unless you make one yourself.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Count how many nights were **below 10** degrees, then print `"Cold nights: "` followed by the count.',
      starter: 'const nightTemps = [8, 11, 6, 9, 12, 7, 10];\n\n// Count the nights below 10\n\n// Print the result\n',
      solutionCode: `const nightTemps = [8, 11, 6, 9, 12, 7, 10];
let coldNights = 0;
for (const temp of nightTemps) {
  if (temp < 10) {
    coldNights++;
  }
}
console.log("Cold nights: " + coldNights);`,
      check: { output: 'Cold nights: 4' },
      hints: ['Make a counter that starts at 0 **before** the loop.', 'Inside the loop, use `if (temp < 10)` and add 1 to the counter.'],
      solution: 'The counting pattern: start at 0, loop through, and add 1 whenever the `if` matches. 8, 6, 9 and 7 are below 10 (10 itself is not), so it prints `Cold nights: 4`.'
    },
    {
      id: 'p7', type: 'error',
      q: 'This loop prints the three temperatures and then an extra `undefined`. What is wrong?',
      code: `const temps = [14, 17, 21];
for (let i = 0; i <= temps.length; i++) {
  console.log(temps[i]);
}`,
      options: [
        'The loop should start at `i = 1`.',
        '`temps` should be made with `let`.',
        '`console.log` cannot print array items in a loop.',
        '`<=` lets `i` reach 3, but the last index is 2. Use `i < temps.length`.'
      ],
      answer: 3,
      solutionCode: `const temps = [14, 17, 21];
for (let i = 0; i < temps.length; i++) {
  console.log(temps[i]);
}`,
      output: '14\n17\n21',
      hints: ['What values does `i` take? Is there an item at every one of those indexes?'],
      solution: 'An **off-by-one** error. With `<=`, `i` takes the values 0, 1, 2 **and 3**, and `temps[3]` is `undefined`. Changing the condition to `i < temps.length` stops at index 2.'
    },
    {
      id: 'p8', type: 'code',
      q: 'Build a **new** array called `fahrenheit` containing each Celsius temperature converted with `c * 9 / 5 + 32`. Then print the new array.',
      starter: 'const celsius = [10, 15, 20, 25];\n\n// Make an empty fahrenheit array\n\n// Loop and push each converted value\n\n// Print it\n',
      solutionCode: `const celsius = [10, 15, 20, 25];
const fahrenheit = [];
for (const c of celsius) {
  fahrenheit.push(c * 9 / 5 + 32);
}
console.log(fahrenheit);`,
      check: { output: '[50, 59, 68, 77]' },
      hints: ['Start with `const fahrenheit = [];` before the loop.', 'Inside the loop, push the converted value: `fahrenheit.push(c * 9 / 5 + 32);`'],
      solution: 'The "build a new list" pattern: an empty array before the loop, and one `push` per item inside it. 10 → 50, 15 → 59, 20 → 68, 25 → 77, so it prints `[50, 59, 68, 77]`. The `celsius` array is unchanged.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Use a `for...of` loop to print each temperature in `temps` on its own line.',
      starter: 'const temps = [12, 15, 13];\n\n// Loop through and print each one\n',
      solutionCode: `const temps = [12, 15, 13];
for (const temp of temps) {
  console.log(temp);
}`,
      check: { output: '12\n15\n13' },
      hints: ['Start with `for (const temp of temps) {`', 'Inside the curly brackets, print `temp`.'],
      solution: '`for (const temp of temps) { console.log(temp); }` runs once per item, printing 12, 15 and 13 on separate lines.'
    },
    {
      id: 'p10', type: 'mcq', track: 'explorer',
      q: 'An array has **5** items. How many times does `for (const item of list) { ... }` run its body?',
      options: ['4', '6', '5', 'Once'],
      answer: 2,
      hints: ['The loop visits each item once.'],
      solution: '**5** times — once for each item.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write an arrow function `biggest` that takes an array of numbers and **returns** the largest one. It must work even when every number is negative. The checker will call it with two arrays.',
      starter: '// Write biggest here\n',
      solutionCode: `const biggest = (list) => {
  let best = list[0];
  for (const n of list) {
    if (n > best) {
      best = n;
    }
  }
  return best;
};`,
      check: {
        output: '9\n-2',
        tests: 'console.log(biggest([3, 9, 2]));\nconsole.log(biggest([-5, -2, -8]));'
      },
      hints: ['Do not start at 0 — what would happen with all-negative numbers?', 'Start with `list[0]`, loop through, and replace it whenever you find something bigger. Return it after the loop.'],
      solution: 'Starting with `list[0]` guarantees the answer is a real value from the list. For `[3, 9, 2]` it returns 9; for `[-5, -2, -8]` it returns -2. (Starting at 0 would wrongly return 0 for the second list.)'
    },
    {
      id: 'p12', type: 'predict', track: 'challenger',
      q: 'Two loops try to multiply every item by 10. What is printed?',
      code: `const nums = [1, 2, 3];
for (let n of nums) {
  n = n * 10;
}
console.log(nums);
for (let i = 0; i < nums.length; i++) {
  nums[i] = nums[i] * 10;
}
console.log(nums);`,
      answer: '[1, 2, 3]\n[10, 20, 30]',
      hints: ['In `for...of`, is `n` the array slot itself, or a copy of the value?', 'The second loop writes back into `nums[i]`.'],
      solution: 'The first loop only changes the copy in `n`, so the array is still `[1, 2, 3]`. The second loop uses the index to write back into each slot, giving `[10, 20, 30]`. To **change** items, use the index.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Weekly weather report.** Using the two parallel arrays, write code that prints exactly:\n\n`Hottest: Sat (16°C)`\n`Coldest: Thu (8°C)`\n`Average: 12°C`\n`Warm days: ["Tue", "Wed", "Sat"]`\n\nA warm day is **13°C or more**. Do not type any of the answers by hand — work them all out with loops, so your code would still work for a different week.',
    starter: 'const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];\nconst temps = [9, 13, 15, 8, 11, 16, 12];\n\n// Find the index of the hottest and coldest day\n\n// Work out the average\n\n// Build the warm days array\n\n// Print the report\n',
    solutionCode: `const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const temps = [9, 13, 15, 8, 11, 16, 12];

let hotIndex = 0;
let coldIndex = 0;
let total = 0;
const warmDays = [];

for (let i = 0; i < temps.length; i++) {
  if (temps[i] > temps[hotIndex]) {
    hotIndex = i;
  }
  if (temps[i] < temps[coldIndex]) {
    coldIndex = i;
  }
  total += temps[i];
  if (temps[i] >= 13) {
    warmDays.push(days[i]);
  }
}

console.log("Hottest: " + days[hotIndex] + " (" + temps[hotIndex] + "°C)");
console.log("Coldest: " + days[coldIndex] + " (" + temps[coldIndex] + "°C)");
console.log("Average: " + Math.round(total / temps.length) + "°C");
console.log("Warm days:", warmDays);`,
    check: { output: 'Hottest: Sat (16°C)\nColdest: Thu (8°C)\nAverage: 12°C\nWarm days: ["Tue", "Wed", "Sat"]' },
    hints: [
      'You need the **day name** for the hottest and coldest, so track the **index** (start at 0) rather than the temperature.',
      'One `for` loop with `i` can do all the jobs at once: compare for hottest, compare for coldest, add to the total, and push warm days.',
      'Average = total ÷ `temps.length`. Print the warm days with a comma in `console.log` so the array shows its brackets.'
    ],
    solution: 'Tracking `hotIndex` and `coldIndex` means we can look up both the day and the temperature at the end. The loop also adds every temperature (total 84) and pushes the names of days at 13°C or more. 84 ÷ 7 = 12, so the average is 12°C. Everything is worked out by the loop, so a new week of data needs no code changes.'
  },
  quiz: [
    {
      q: 'For an array of 4 items, how many times does `for (let i = 0; i < list.length; i++)` run its body?',
      options: ['3', '5', '4', '0'],
      answer: 2,
      hint: 'i takes the values 0, 1, 2, …',
      explain: '`i` is 0, 1, 2 and 3 — four times. When `i` becomes 4, `4 < 4` is false and the loop stops.'
    },
    {
      q: 'In `for (const temp of temps)`, what is `temp`?',
      options: ['The index of each item', 'Each item\'s value, one at a time', 'The whole array', 'The length of the array'],
      answer: 1,
      hint: '`for...of` hands you the items themselves.',
      explain: '`temp` holds each value in turn. `for...of` does not give you the index.'
    },
    {
      q: 'Why should "biggest so far" start at `list[0]` instead of `0`?',
      options: ['Because 0 might be bigger than every real value, e.g. all negative temperatures', 'Because it is shorter to type', 'Because `list[0]` is always the biggest', 'Because JavaScript does not allow 0'],
      answer: 0,
      hint: 'Think about a winter week where every temperature is below zero.',
      explain: 'If every value is negative, starting at 0 gives the answer 0, which is not even in the list. Starting with the first item always gives a real value.'
    },
    {
      q: 'What does this print?',
      code: 'let count = 0;\nfor (const t of [20, 5, 18, 30]) {\n  if (t > 15) {\n    count++;\n  }\n}\nconsole.log(count);',
      options: ['1', '2', '4', '3'],
      answer: 3,
      hint: 'Check each number: is it bigger than 15?',
      explain: '20, 18 and 30 are bigger than 15, so the count is 3.'
    },
    {
      q: 'When do you need a classic `for` loop (with `i`) instead of `for...of`?',
      options: ['Never', 'Only for arrays of strings', 'When you need the index, e.g. to change items or use a parallel array', 'When the array is empty'],
      answer: 2,
      hint: 'What does `for...of` NOT give you?',
      explain: '`for...of` gives values only. If you need the position — to write `list[i] = ...` or to match `days[i]` with `temps[i]` — use the indexed loop.'
    }
  ],
  flashcards: [
    { front: 'Loop through every index of `list`', back: '`for (let i = 0; i < list.length; i++) { ... list[i] ... }`' },
    { front: 'Loop through every value of `list`', back: '`for (const item of list) { ... item ... }`' },
    { front: 'The "total" pattern', back: '`let total = 0;` before the loop, `total += item;` inside it.' },
    { front: 'The "biggest" pattern', back: 'Start with `let best = list[0];`, then `if (item > best) best = item;` inside the loop.' },
    { front: 'The "build a new list" pattern', back: '`const result = [];` before the loop, `result.push(...)` inside it.' }
  ],
  summary: [
    'A `for` loop with `i` from **0** while **`i < list.length`** visits every index; `list[i]` is the current item.',
    'A **`for...of`** loop gives you each **value** directly — simpler, and no off-by-one mistakes.',
    'Use the indexed loop when you need the position: parallel arrays or changing items.',
    'Four key patterns: **total** (start at 0), **biggest** (start at `list[0]`), **count** (start at 0), **build a new list** (start with `[]` and `push`).',
    'Create totals, counters and new arrays **before** the loop, not inside it.'
  ]
});
