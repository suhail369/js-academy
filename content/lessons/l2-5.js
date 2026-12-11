JSA.lesson({
  id: 'l2-5',
  title: 'Numbers',
  objectives: [
    'Use whole numbers, decimals and negative numbers in JavaScript.',
    'Recognise `NaN` and `Infinity` and know what causes them.',
    'Use `Math.round`, `Math.floor`, `Math.ceil`, `Math.max`, `Math.min` and `Math.abs`.',
    'Show a number with a fixed number of decimal places using `toFixed()`.',
    'Make a random number with `Math.random()`.'
  ],
  explanation: [
    'JavaScript has just **one** type for all numbers. Whole numbers (called **integers**) like `12`, **decimals** like `9.75` and **negative** numbers like `-4` are all type `number`. Numbers never have quotes around them.',
    'Use a **dot** for the decimal point: `2.5`, never `2,5`. And do not put commas in big numbers: write `1000000`, not `1,000,000`. In JavaScript, commas separate different things, so they would confuse it.',
    'Sometimes maths goes wrong and the answer is not a number at all. Then JavaScript gives a special value called **`NaN`**, which stands for **N**ot **a** **N**umber. For example, `"pizza" * 2` is `NaN` — you cannot multiply a word! (`*` means multiply.) Funnily enough, `typeof NaN` is still `"number"`.',
    'There is also **`Infinity`**, a value bigger than any other number. You get it if a number becomes too huge, or if you divide by zero: `1 / 0` gives `Infinity`. You will see more of this in the Arithmetic lesson.',
    'JavaScript has a built-in maths toolbox called **`Math`** (with a capital M). You use its tools by writing `Math`, a dot, and the tool\'s name. `Math.round(4.6)` rounds to the **nearest** whole number (`5`). `Math.floor(4.9)` always rounds **down** (`4`) — like falling to the floor. `Math.ceil(4.1)` always rounds **up** (`5`) — up to the ceiling. `Math.max(3, 9, 5)` finds the **biggest** (`9`), `Math.min(3, 9, 5)` the **smallest** (`3`), and `Math.abs(-7)` gives the distance from zero, `7` — it removes the minus sign.',
    'Numbers have their own methods too. `toFixed(2)` shows a number with exactly 2 decimal places: `(4.5).toFixed(2)` gives `"4.50"`. It rounds if it needs to: `(3.14159).toFixed(2)` gives `"3.14"`. Careful: the answer is a **string**, made for showing to people, not for more maths.',
    '`Math.random()` gives a random decimal from `0` up to (but never quite reaching) `1`, like `0.5831…`. It is different every time you run the program. To roll a dice (1 to 6) we stretch and round it: `Math.floor(Math.random() * 6) + 1`. Multiplying by 6 gives 0 up to 5.999…, `Math.floor` turns that into 0–5, and `+ 1` shifts it to 1–6.'
  ],
  keyTerms: [
    { term: 'integer', meaning: 'A whole number with no decimal part, like `7`, `0` or `-12`.' },
    { term: 'decimal', meaning: 'A number with a decimal point, like `2.5` or `9.75`.' },
    { term: 'NaN', meaning: 'Short for "Not a Number". The result of maths that makes no sense, like `"pizza" * 2`.' },
    { term: 'Infinity', meaning: 'A special number bigger than every other number, for example the result of `1 / 0`.' },
    { term: 'Math', meaning: 'JavaScript\'s built-in maths toolbox, with tools like `Math.round()` and `Math.max()`.' },
    { term: 'rounding', meaning: 'Changing a decimal into a nearby whole number: nearest (`round`), down (`floor`) or up (`ceil`).' },
    { term: 'toFixed()', meaning: 'A number method that gives back the number as a string with a set number of decimal places.' }
  ],
  realLife: {
    emoji: '🏊',
    title: 'The swimming gala scoreboard',
    text: 'At a swimming gala, the electronic stopwatch records very precise times like **34.567** seconds. But the big scoreboard only shows two decimal places: **34.57**. To award the trophy, the judges need the **fastest** time (the smallest number), and for the record book they might **round** each time to the nearest second. The pool thermometer might even show a **negative** number outside in winter! A program running the scoreboard does all of this with `Math` tools and `toFixed()`.'
  },
  visual: [
    {
      type: 'table',
      caption: 'The Math toolbox and toFixed()',
      headers: ['Tool', 'Example', 'Result', 'What it does'],
      rows: [
        ['Math.round', 'Math.round(4.5)', '5', 'Nearest whole number (.5 goes up)'],
        ['Math.floor', 'Math.floor(4.9)', '4', 'Always rounds down'],
        ['Math.ceil', 'Math.ceil(4.1)', '5', 'Always rounds up'],
        ['Math.max', 'Math.max(3, 9, 5)', '9', 'The biggest'],
        ['Math.min', 'Math.min(3, 9, 5)', '3', 'The smallest'],
        ['Math.abs', 'Math.abs(-7)', '7', 'Distance from zero (no minus sign)'],
        ['toFixed', '(4.5).toFixed(2)', '"4.50"', 'Fixed decimal places, as a string'],
        ['Math.random', 'Math.random()', '0.5831… (changes!)', 'Random decimal from 0 up to (not including) 1']
      ]
    },
    {
      type: 'steps',
      caption: 'Rounding 4.3, 4.5 and 4.7 three different ways',
      items: [
        { title: 'Math.floor → down', text: '4.3 → **4**, 4.5 → **4**, 4.7 → **4**. Always drops to the floor.' },
        { title: 'Math.round → nearest', text: '4.3 → **4**, 4.5 → **5**, 4.7 → **5**. Exactly .5 goes up.' },
        { title: 'Math.ceil → up', text: '4.3 → **5**, 4.5 → **5**, 4.7 → **5**. Always rises to the ceiling.' }
      ]
    }
  ],
  syntax: {
    code: 'const whole = 12;          // integer\nconst part = 9.75;         // decimal (use a dot!)\nconst cold = -4;           // negative\n\nMath.round(x)   Math.floor(x)   Math.ceil(x)\nMath.max(a, b, c)   Math.min(a, b, c)   Math.abs(x)\nx.toFixed(2)               // a string with 2 decimal places\nMath.random()              // random decimal from 0 up to 1',
    notes: [
      '`Math` always starts with a capital M.',
      'Put the number you want to work on inside the round brackets: `Math.round(4.6)`.',
      '`Math.max` and `Math.min` can take as many numbers as you like, separated by commas.',
      '`toFixed()` gives back a **string**. Use it at the end, for displaying.',
      'Random results change every run, so you cannot predict them exactly.'
    ]
  },
  example: {
    title: 'Swimming gala lap times',
    code: `const lap1 = 34.567;
const lap2 = 36.209;
const lap3 = 33.948;

const fastest = Math.min(lap1, lap2, lap3);
const slowest = Math.max(lap1, lap2, lap3);
const total = lap1 + lap2 + lap3;

console.log("Fastest lap:", fastest);
console.log("Slowest lap:", slowest);
console.log("Total time:", total.toFixed(2));
console.log("Rounded total:", Math.round(total));
console.log("Gap:", (slowest - fastest).toFixed(1));`,
    output: `Fastest lap: 33.948
Slowest lap: 36.209
Total time: 104.72
Rounded total: 105
Gap: 2.3`
  },
  lineByLine: [
    { code: 'const lap1 = 34.567;', explain: 'A decimal number, stored in a `const` because a lap time never changes once it is recorded.' },
    { code: 'const fastest = Math.min(lap1, lap2, lap3);', explain: 'The fastest lap is the **smallest** time. `Math.min` looks at all three and gives back `33.948`.' },
    { code: 'const slowest = Math.max(lap1, lap2, lap3);', explain: '`Math.max` gives back the **biggest** number: `36.209`.' },
    { code: 'const total = lap1 + lap2 + lap3;', explain: 'Adds the three times. The exact answer is 104.724, but computers store decimals in a slightly fuzzy way, so the real value has some tiny extra digits on the end.' },
    { code: 'console.log("Total time:", total.toFixed(2));', explain: '`toFixed(2)` tidies the number to 2 decimal places, so it prints `104.72`, just like a scoreboard.' },
    { code: 'console.log("Rounded total:", Math.round(total));', explain: '104.72… is nearer to 105 than to 104, so `Math.round` gives `105`.' },
    { code: '(slowest - fastest).toFixed(1)', explain: 'The brackets make JavaScript do the subtraction **first** (36.209 − 33.948 = 2.261), then `toFixed(1)` shows it with one decimal place: `2.3`.' }
  ],
  mistakes: [
    {
      title: 'Using a comma as the decimal point',
      wrong: `const height = 1,52;`,
      right: `const height = 1.52;`,
      why: 'In JavaScript the decimal point is always a dot. A comma means "and here comes something else", so this line causes a *SyntaxError*.'
    },
    {
      title: 'Forgetting "Math." or the capital M',
      wrong: `console.log(round(4.6));
console.log(math.round(4.6));`,
      right: `console.log(Math.round(4.6));`,
      why: '`round` on its own does not exist, and `math` with a small m is a different (unknown) name. Both give a *ReferenceError*. The toolbox is called `Math`, with a capital M.'
    },
    {
      title: 'Doing more maths with the result of toFixed()',
      wrong: `const price = (2.5).toFixed(2);
console.log(price + 1); // 2.501`,
      right: `const price = 2.5;
console.log((price + 1).toFixed(2)); // 3.50`,
      why: '`toFixed` gives back a **string**, `"2.50"`. Adding 1 to a string **joins** it instead of adding, giving `"2.501"`. Do all your maths first, then use `toFixed` at the very end for display.'
    },
    {
      title: 'Mixing up floor and round',
      wrong: `console.log(Math.floor(7.9)); // expecting 8`,
      right: `console.log(Math.round(7.9)); // 8`,
      why: '`Math.floor` always goes **down**, so `Math.floor(7.9)` is `7`. If you want the **nearest** whole number, use `Math.round`.'
    }
  ],
  teacher: {
    overview: 'One number type does it all: integers, decimals and negatives. The real skill in this lesson is choosing the right `Math` tool — round (nearest), floor (down), ceil (up), max, min, abs — and using `toFixed()` to display decimals neatly. Students should also recognise `NaN` as "this maths made no sense" and meet `Math.random()`, which they will love using in games later.',
    script: [
      'Before the screen: draw a number line from -5 to 10 on paper. Ask them to point to 4.3. Ask: "Which whole number is nearest? Which whole number is just below it? Just above?" That is round, floor and ceil.',
      'Say: "JavaScript has a maths toolbox called `Math`. Each tool has a name." Write the six tools on cards. For each one, call out a number and let them hold up the result.',
      'Run the swimming gala example together. Ask them to predict each line first. Point out that the total needs `toFixed` to look tidy.',
      'Show the `toFixed` string trap: `console.log((2.5).toFixed(2) + 1);`. Ask: "Why did we get 2.501?" (Because toFixed gives back a string, so + joins.)',
      'Show `NaN`: `console.log("pizza" * 2);`. Say: "NaN means Not a Number — the maths made no sense."',
      'Finish with dice: run `console.log(Math.floor(Math.random() * 6) + 1);` five times. Ask: "Why is it different each time? Could it ever print 0 or 7?" (No.)',
      'Practice questions, challenge, quiz.'
    ],
    questionsToAsk: [
      'What is `Math.floor(5.99)`? (5 — floor always goes down.)',
      'What is `Math.ceil(5.01)`? (6 — ceil always goes up.)',
      'What does NaN stand for, and when do you get it? (Not a Number — when maths makes no sense, like multiplying a word.)',
      'What type of value does `toFixed(2)` give back? (A string.)',
      'What is the smallest and biggest value `Math.floor(Math.random() * 6) + 1` can give? (1 and 6.)'
    ],
    watchFor: [
      'Writing `math` instead of `Math`.',
      'Confusing `floor` (down) with `round` (nearest).',
      'Doing more maths after `toFixed` and getting strings joined together.',
      'Expecting random output to match the example exactly.',
      'Using commas in big numbers or as the decimal point.'
    ],
    explorerTips: 'Use the number line for every rounding question and act out "falling to the floor" and "jumping to the ceiling". Introduce the tools in pairs: max/min first (easiest), then floor/ceil, then round. Let them make up their own numbers to test each tool. Keep `Math.random()` as a fun dice roll at the end rather than explaining the formula fully.',
    challengerTips: 'Show the famous `0.1 + 0.2` surprise and discuss why computers store decimals imperfectly. Ask them to predict `Math.round(-2.5)` and `Math.floor(-2.5)` (−2 and −3). Challenge them to work out a formula for a random whole number from 10 to 20.'
  },
  explorer: {
    analogy: 'Imagine you live in a **tall building** 🏢 and you are standing on a staircase between floors — say at **floor 4.3**.\n\n- `Math.floor` → you walk **down** to the floor below: **4**.\n- `Math.ceil` → you climb **up** to the ceiling, the next floor: **5**.\n- `Math.round` → you go to whichever floor is **closest**: **4**. (If you are exactly halfway at 4.5, you go up to 5.)\n\nAnd `Math.max` and `Math.min`? Line up your friends by height: `max` picks the **tallest**, `min` picks the **shortest**.'
  },
  challenger: {
    deeper: '**The decimal surprise.** Try `0.1 + 0.2` and you get `0.30000000000000004`! Computers store numbers in **binary** (only 0s and 1s), and some decimals cannot be written exactly in binary — just like 1 ÷ 3 cannot be written exactly in normal decimals (0.3333… goes on for ever). So tiny rounding errors creep in. This happens in almost every programming language. Two fixes: use `toFixed()` when you **display** the number, or do your maths in whole numbers (for example, count in millimetres instead of metres).\n\n**Rounding negative numbers.** `Math.round` sends an exact .5 **upwards** (towards positive infinity). So `Math.round(-2.5)` is `-2`, not `-3`. And `Math.floor` always goes down the number line, so `Math.floor(-2.5)` is `-3`.\n\n**Random ranges.** For a random whole number from `min` to `max` (including both), use `Math.floor(Math.random() * (max - min + 1)) + min`.',
    code: `console.log(0.1 + 0.2);
console.log((0.1 + 0.2).toFixed(2));
console.log(Math.round(-2.5));
console.log(Math.floor(-2.5));`,
    output: `0.30000000000000004
0.30
-2
-3`
  },
  practice: [
    {
      id: 'p1', type: 'predict',
      q: 'What will this print?',
      code: `console.log(Math.round(7.5));`,
      answer: '8',
      hints: ['`round` goes to the nearest whole number.', 'What happens when a number is exactly halfway?'],
      solution: 'It prints **8**. 7.5 is exactly halfway between 7 and 8, and `Math.round` sends .5 up.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'What does `Math.floor(9.99)` give?',
      options: ['10', '9.9', '9', '9.99'],
      answer: 2,
      hints: ['Floor always goes in one direction, no matter how close the next number is.'],
      solution: '`Math.floor` always rounds **down**, so 9.99 becomes **9** — even though it is very close to 10.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this print?',
      code: `console.log(Math.max(12, 45, 7, 31));`,
      options: ['12', '31', '45', '7'],
      answer: 2,
      hints: ['`max` is short for maximum.'],
      solution: '`Math.max` gives back the biggest number in the list: **45**.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'The temperature is -3.5 degrees. Fill in the Math tool that tells us how far it is from zero (this should print `3.5`).',
      code: `const temperature = -3.5;
console.log(Math.___(temperature));`,
      blanks: [['abs']],
      output: '3.5',
      hints: ['You want to remove the minus sign.', 'The tool name is short for "absolute".'],
      solution: '`Math.abs` gives the distance from zero, which is always positive: **3.5**.'
    },
    {
      id: 'p5', type: 'tf',
      q: 'True or false: `(3.14159).toFixed(2)` gives back a **number**.',
      answer: false,
      hints: ['Is the answer meant for more maths, or for showing to people?'],
      solution: '**False.** It gives back the **string** `"3.14"`. That is why we use `toFixed` at the end, for displaying.'
    },
    {
      id: 'p6', type: 'code',
      q: 'A weather station recorded rainfall (in millimetres) on three days: `4.2`, `0.8` and `12.6`. Print three lines: `Wettest: ` and the biggest amount, `Driest: ` and the smallest, and `Total: ` and the total to **1 decimal place**.',
      starter: 'const monday = 4.2;\nconst tuesday = 0.8;\nconst wednesday = 12.6;\n\n// Print the wettest, driest and total\n',
      solutionCode: `const monday = 4.2;
const tuesday = 0.8;
const wednesday = 12.6;

console.log("Wettest:", Math.max(monday, tuesday, wednesday));
console.log("Driest:", Math.min(monday, tuesday, wednesday));
console.log("Total:", (monday + tuesday + wednesday).toFixed(1));`,
      check: { output: 'Wettest: 12.6\nDriest: 0.8\nTotal: 17.6' },
      hints: ['Biggest and smallest: which two `Math` tools?', 'Add the three days inside brackets, then use `.toFixed(1)` on the result.'],
      solution: '`Math.max` finds 12.6, `Math.min` finds 0.8. Adding all three gives 17.6, and `toFixed(1)` makes sure it shows exactly one decimal place.'
    },
    {
      id: 'p7', type: 'error',
      q: 'This code crashes with *ReferenceError: math is not defined*. What is wrong?',
      code: `const biggest = math.max(3, 8);
console.log(biggest);`,
      options: [
        '`max` only works with two numbers.',
        'The toolbox is called `Math` with a capital M.',
        '`biggest` should be a `let`.',
        'You cannot store the result of `max` in a variable.'
      ],
      answer: 1,
      solutionCode: `const biggest = Math.max(3, 8);
console.log(biggest);`,
      output: '8',
      hints: ['JavaScript is case-sensitive.', 'Look at the first letter of the toolbox name.'],
      solution: 'JavaScript is case-sensitive, so `math` and `Math` are different names. Only `Math` exists. Fixed, the program prints **8**.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which is the correct way to write **two and a half** in JavaScript?',
      options: ['2,5', '2.5', '"2.5"', '2 1/2'],
      answer: 1,
      hints: ['JavaScript uses a dot for the decimal point.', 'Numbers do not need quotes.'],
      solution: '`2.5` — a dot for the decimal point and no quotes. `"2.5"` would be a string, and `2,5` would be two separate numbers.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What will this print?',
      code: `console.log(Math.ceil(3.2));`,
      answer: '4',
      hints: ['`ceil` is short for ceiling. Which way do you go to reach the ceiling?'],
      solution: 'It prints **4**. `Math.ceil` always rounds **up**, even for 3.2.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'The decimal surprise! What will this print?',
      code: `const sum = 0.1 + 0.2;
console.log(sum);
console.log(sum.toFixed(1));
console.log(Math.round(sum * 10));`,
      answer: '0.30000000000000004\n0.3\n3',
      hints: ['Computers store some decimals with tiny errors.', '`sum * 10` is just a whisker above 3.'],
      solution: 'Line 1 shows the tiny binary error: **0.30000000000000004**. `toFixed(1)` hides it: **0.3**. `sum * 10` is 3.0000000000000004, which rounds to **3**.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger', verify: false,
      q: 'This line rolls a dice. Which of these could it **never** print?',
      code: `console.log(Math.floor(Math.random() * 6) + 1);`,
      options: ['1', '6', '0', '4'],
      answer: 2,
      hints: ['`Math.random()` gives 0 up to (not including) 1. What is the smallest the whole thing can be?', 'Work it out step by step: × 6, then floor, then + 1.'],
      solution: 'It can never print **0**. `Math.random() * 6` is from 0 up to 5.999…, `Math.floor` makes that 0–5, and `+ 1` makes it 1–6. So 1, 4 and 6 are all possible, but 0 is not. (The output is random, so it changes every time you run it.)'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Winter weather report.** Three towns recorded these temperatures: `-2.4`, `5.7` and `3.1`. Write a program that prints exactly:\n\n`Warmest: 5.7`\n`Coldest: -2.4`\n`Range: 8.1`\n`Coldest rounded: -2`\n`Degrees below zero: 2.4`\n\nThe **range** is the warmest minus the coldest, shown to 1 decimal place. Use `Math` tools — do not type the answers in yourself!',
    starter: 'const townA = -2.4;\nconst townB = 5.7;\nconst townC = 3.1;\n\n// Work out and print the report\n',
    solutionCode: `const townA = -2.4;
const townB = 5.7;
const townC = 3.1;

const warmest = Math.max(townA, townB, townC);
const coldest = Math.min(townA, townB, townC);

console.log("Warmest:", warmest);
console.log("Coldest:", coldest);
console.log("Range:", (warmest - coldest).toFixed(1));
console.log("Coldest rounded:", Math.round(coldest));
console.log("Degrees below zero:", Math.abs(coldest));`,
    check: { output: 'Warmest: 5.7\nColdest: -2.4\nRange: 8.1\nColdest rounded: -2\nDegrees below zero: 2.4' },
    hints: [
      'Store the warmest and coldest in their own constants first — you will use them several times.',
      'Subtracting a negative number is like adding: 5.7 − (−2.4) = 5.7 + 2.4.',
      'Rounded to the nearest whole number: which tool? And "how far below zero" means removing the minus sign: which tool?'
    ],
    solution: '`Math.max` gives 5.7 and `Math.min` gives -2.4. The range is 5.7 − (−2.4) = 8.1 (use `toFixed(1)` to hide any tiny decimal error). `Math.round(-2.4)` is -2 because -2 is the nearest whole number. `Math.abs(-2.4)` is 2.4.'
  },
  quiz: [
    {
      q: 'What is `Math.ceil(6.1)`?',
      options: ['6', '6.1', '7', '61'],
      answer: 2,
      hint: 'Ceil = ceiling. Which direction?',
      explain: '`Math.ceil` always rounds up, so 6.1 becomes 7.'
    },
    {
      q: 'What does `NaN` stand for?',
      options: ['Not a Number', 'New and Nice', 'Number and Name', 'Null and None'],
      answer: 0,
      hint: 'You get it when maths makes no sense.',
      explain: '`NaN` means "Not a Number" — for example, the result of `"pizza" * 2`.'
    },
    {
      q: 'What does `(5).toFixed(2)` give back?',
      options: ['5', '5.2', '"5.0"', '"5.00"'],
      answer: 3,
      hint: 'Exactly 2 decimal places — and what type does `toFixed` give?',
      explain: '`toFixed(2)` shows exactly two decimal places, as a string: `"5.00"`.'
    },
    {
      q: 'Which of these could `Math.random()` give?',
      options: ['1', '0.42', '-0.5', '7'],
      answer: 1,
      hint: 'From 0 up to, but not including, 1.',
      explain: '`Math.random()` gives a decimal from 0 up to (but never reaching) 1, so 0.42 is possible.'
    },
    {
      q: 'What is `Math.abs(-15)`?',
      options: ['-15', '15', 'NaN', '0'],
      answer: 1,
      hint: 'How far is -15 from zero?',
      explain: '`Math.abs` gives the distance from zero, which is always positive: 15.'
    }
  ],
  flashcards: [
    { front: 'Math.floor vs Math.round vs Math.ceil?', back: 'floor = always down, round = nearest (.5 goes up), ceil = always up.' },
    { front: 'What is NaN?', back: '"Not a Number" — the result of maths that makes no sense, like `"pizza" * 2`.' },
    { front: 'What type does `toFixed(2)` give back?', back: 'A string, e.g. `"4.50"`. Use it for display, at the end.' },
    { front: 'What range does `Math.random()` give?', back: 'A decimal from 0 up to (not including) 1.' },
    { front: 'How do you roll a 1–6 dice?', back: '`Math.floor(Math.random() * 6) + 1`' }
  ],
  summary: [
    'Integers, decimals and negatives are all type `number`. Use a dot for decimals and no quotes.',
    '`NaN` means "Not a Number"; `Infinity` is bigger than every number (e.g. `1 / 0`).',
    '`Math.round` (nearest), `Math.floor` (down), `Math.ceil` (up), `Math.max`, `Math.min`, `Math.abs`.',
    '`toFixed(2)` shows 2 decimal places but gives back a **string** — use it last.',
    '`Math.random()` gives a random decimal from 0 up to 1; `Math.floor(Math.random() * 6) + 1` rolls a dice.'
  ]
});
