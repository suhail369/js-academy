JSA.lesson({
  id: 'l2-8',
  title: 'Arithmetic Operations',
  objectives: [
    'Use the arithmetic operators `+`, `-`, `*`, `/`, `%` and `**`.',
    'Predict answers using the order of operations (BODMAS), and use brackets to control it.',
    'Use `%` (remainder) to share things out, spot even numbers and split minutes into hours and minutes.',
    'Explain what happens when a program divides by zero.'
  ],
  explanation: [
    'JavaScript is a lightning-fast calculator. It has six **arithmetic operators**: `+` add, `-` subtract, `*` multiply (a star, because there is no × key on a keyboard), `/` divide, `**` **power** and `%` **remainder**.',
    '`**` means "to the power of". `2 ** 3` means 2 × 2 × 2, which is `8`. `5 ** 2` is 5 squared: `25`.',
    '`%` is the **remainder** operator (programmers also call it *modulo*). It divides and gives you **what is left over**. `17 % 5` is `2`, because 5 goes into 17 three times (making 15) with 2 left over. Careful: `%` has **nothing to do with percent**!',
    'The remainder is surprisingly useful. **Sharing:** 23 sweets shared by 4 friends — `23 % 4` is 3 sweets left over. **Even or odd:** any whole number `% 2` is `0` if it is even and `1` if it is odd (for positive numbers). **Time:** `150 % 60` is `30`, so 150 minutes is 2 hours and **30** minutes. Pair it with `Math.floor(150 / 60)`, which gives the whole hours (2).',
    'When a calculation has several operators, JavaScript follows the same **order of operations** as maths class: **BODMAS** — **B**rackets first, then **O**rders (powers, `**`), then **D**ivision and **M**ultiplication (and `%`), and finally **A**ddition and **S**ubtraction. So `2 + 3 * 4` is `14`, not `20`, because the multiplication happens first.',
    'Operators of the **same rank** are worked out from **left to right**: `20 - 5 + 3` is `18`, and `20 / 2 * 5` is `50`.',
    '**Brackets win.** If you want the addition first, wrap it in brackets: `(2 + 3) * 4` is `20`. When you are not sure, add brackets anyway — they make your code clearer for humans too.',
    'In maths, dividing by zero is impossible. JavaScript does not crash — instead, `10 / 0` gives **`Infinity`** and `-10 / 0` gives **`-Infinity`**. (`0 / 0` gives `NaN`.) If you see `Infinity` in your output, it usually means there is a bug somewhere that divided by zero.'
  ],
  keyTerms: [
    { term: 'arithmetic', meaning: 'Doing maths with numbers: adding, subtracting, multiplying, dividing and so on.' },
    { term: 'remainder (%)', meaning: 'What is left over after dividing as many whole times as possible. `17 % 5` is 2. Also called modulo.' },
    { term: 'power (**)', meaning: 'Multiplying a number by itself a number of times. `2 ** 3` is 2 × 2 × 2 = 8. Also called an exponent.' },
    { term: 'order of operations', meaning: 'The rules for which part of a calculation happens first: Brackets, Orders, Division/Multiplication, Addition/Subtraction (BODMAS).' },
    { term: 'brackets', meaning: 'Round brackets `( )` that make the part inside them happen first.' },
    { term: 'Infinity', meaning: 'The special number JavaScript gives when you divide a non-zero number by zero.' }
  ],
  realLife: {
    emoji: '🕒',
    title: 'A clock is a remainder machine',
    text: 'If a film starts at 3:00 and lasts 75 minutes, when does it end? The minute hand does not show "75" — after 59 it **wraps round** to 0 again. 75 minutes is 1 full hour (so the hour hand moves to 4) with **15 minutes left over** (75 % 60 = 15). So the film ends at 4:15. Every clock in the world is doing remainder maths all day long — the minute hand only ever shows what is left after taking away the whole hours.'
  },
  visual: [
    {
      type: 'table',
      caption: 'The six arithmetic operators',
      headers: ['Operator', 'Name', 'Example', 'Result'],
      rows: [
        ['+', 'add', '7 + 2', '9'],
        ['-', 'subtract', '7 - 2', '5'],
        ['*', 'multiply', '7 * 2', '14'],
        ['/', 'divide', '7 / 2', '3.5'],
        ['%', 'remainder', '7 % 2', '1'],
        ['**', 'power', '7 ** 2', '49']
      ]
    },
    {
      type: 'steps',
      caption: 'Working out 10 - 2 * (1 + 3) ** 2 using BODMAS',
      items: [
        { title: 'Brackets', text: '`(1 + 3)` becomes `4` → `10 - 2 * 4 ** 2`' },
        { title: 'Orders (powers)', text: '`4 ** 2` becomes `16` → `10 - 2 * 16`' },
        { title: 'Division / Multiplication', text: '`2 * 16` becomes `32` → `10 - 32`' },
        { title: 'Addition / Subtraction', text: '`10 - 32` becomes **`-22`**' }
      ]
    }
  ],
  syntax: {
    code: 'a + b     // add\na - b     // subtract\na * b     // multiply\na / b     // divide\na % b     // remainder (what is left over)\na ** b    // a to the power of b\n\n(a + b) * c   // brackets happen first',
    notes: [
      'Order: Brackets → Powers → `*` `/` `%` → `+` `-` (BODMAS).',
      'Operators with the same rank go from left to right.',
      '`%` means remainder, **not** percent.',
      'Dividing by zero gives `Infinity` (or `-Infinity`), not an error.'
    ]
  },
  example: {
    title: 'Pizza and film night',
    code: `const pizzas = 3;
const slicesPerPizza = 8;
const friends = 5;

const totalSlices = pizzas * slicesPerPizza;
const eachGets = Math.floor(totalSlices / friends);
const leftOver = totalSlices % friends;

console.log("Total slices:", totalSlices);
console.log("Each friend gets:", eachGets);
console.log("Slices left over:", leftOver);

const filmMinutes = 135;
const hours = Math.floor(filmMinutes / 60);
const minutes = filmMinutes % 60;
console.log("Film: " + hours + " hours " + minutes + " minutes");

const partyCost = pizzas * 9 + friends * 2;
console.log("Party cost:", partyCost, "coins");`,
    output: `Total slices: 24
Each friend gets: 4
Slices left over: 4
Film: 2 hours 15 minutes
Party cost: 37 coins`
  },
  lineByLine: [
    { code: 'const totalSlices = pizzas * slicesPerPizza;', explain: '3 pizzas × 8 slices = 24 slices. `*` is the multiply operator.' },
    { code: 'const eachGets = Math.floor(totalSlices / friends);', explain: '24 ÷ 5 = 4.8, but you cannot give someone 0.8 of a slice fairly, so `Math.floor` rounds down to 4 whole slices each.' },
    { code: 'const leftOver = totalSlices % friends;', explain: 'The **remainder**: 5 friends × 4 slices = 20, and 24 − 20 = 4 slices left over.' },
    { code: 'const hours = Math.floor(filmMinutes / 60);', explain: '135 ÷ 60 = 2.25. Rounding down gives the number of **whole** hours: 2.' },
    { code: 'const minutes = filmMinutes % 60;', explain: 'What is left after taking away the whole hours: 135 − 120 = 15 minutes.' },
    { code: 'const partyCost = pizzas * 9 + friends * 2;', explain: 'Each pizza costs 9 coins and each friend\'s drink costs 2. BODMAS does both multiplications **first** (27 and 10), then adds them: 37. No brackets needed!' }
  ],
  mistakes: [
    {
      title: 'Using x for multiply',
      wrong: `const area = 3 x 4;`,
      right: `const area = 3 * 4;`,
      why: 'JavaScript does not know `x` as an operator — it thinks it is a variable name and gives a *SyntaxError*. The multiply operator is the star `*`.'
    },
    {
      title: 'Forgetting the order of operations',
      wrong: `const average = 8 + 6 + 10 / 3;`,
      right: `const average = (8 + 6 + 10) / 3;`,
      why: 'Division happens **before** addition, so the wrong version works out `10 / 3` first and then adds 8 and 6, giving about 17.33. Brackets make the adding happen first, giving the real average: 24 ÷ 3 = 8.'
    },
    {
      title: 'Thinking % means percent',
      wrong: `const discount = 50 % 10; // hoping for 5`,
      right: `const discount = 50 * 10 / 100; // 10% of 50 is 5`,
      why: '`%` is the remainder: `50 % 10` is `0`, because 10 goes into 50 exactly with nothing left over. To find 10 percent of 50, multiply by 10 and divide by 100.'
    },
    {
      title: 'Using ^ for powers',
      wrong: `console.log(2 ^ 3); // prints 1!`,
      right: `console.log(2 ** 3); // prints 8`,
      why: 'Some calculators use `^` for powers, but in JavaScript `^` is a completely different operator (for working with binary bits). It gives no error — just a wrong answer. Powers use `**`.'
    }
  ],
  teacher: {
    overview: 'Students already know `+ - * /` from maths class. The new ideas are `**` (power), `%` (remainder, not percent!) and making BODMAS *predictable* in code. The big "aha" is the remainder: it turns up everywhere — sharing, even/odd, clocks, and later in games and loops. Pairing `Math.floor(a / b)` with `a % b` (whole groups + leftovers) is a pattern they will use again and again.',
    script: [
      'Before the screen: give them 23 counters (or sweets) and ask them to share them between 4 people. Ask: "How many each? How many left over?" (5 each, 3 left.) Say: "In JavaScript, the left-over part is `23 % 4`."',
      'Write the six operators on cards. Hold each up and ask for an example. Make a big deal that `%` is **not** percent.',
      'Write `2 + 3 * 4` on paper. Ask for the answer. If they say 20, celebrate — this is the trap! Remind them of BODMAS, then show `(2 + 3) * 4`.',
      'Run the pizza example. Ask them to predict each line. Change `friends` to 7 and predict again (3 each, 3 left over).',
      'Show the clock idea: "If something lasts 200 minutes, how many hours and minutes is that?" Let them work it out with `Math.floor` and `%`.',
      'Show even/odd: `console.log(14 % 2);` and `console.log(15 % 2);`. Ask: "What do all even numbers give?"',
      'Show `console.log(10 / 0);` and say: "Infinity is JavaScript\'s way of saying you divided by zero — usually a bug."',
      'Practice questions, challenge, quiz.'
    ],
    questionsToAsk: [
      'What is `17 % 5`? (2)',
      'What is `2 + 3 * 4`, and why? (14 — multiplication happens before addition.)',
      'How do you make the addition happen first? (Put it in brackets: `(2 + 3) * 4`.)',
      'How can you tell if a number is even using `%`? (`n % 2` is 0 for even numbers.)',
      'What does `10 / 0` give in JavaScript? (`Infinity`.)'
    ],
    watchFor: [
      'Reading `%` as percent.',
      'Working left to right regardless of BODMAS.',
      'Writing `x` or `×` for multiply, or `^` for powers.',
      'Forgetting `Math.floor` when they want whole groups, and getting decimals.'
    ],
    explorerTips: 'Use counters or sweets for every remainder question until it feels natural. Practise BODMAS with paper first, writing out each step on a new line like the visual. Introduce `**` last and keep the numbers small.',
    challengerTips: 'Show the challenger surprises: `2 ** 3 ** 2` (powers work right to left: 512), `-7 % 3` (−1), and that `-2 ** 2` is a SyntaxError without brackets. Ask them to convert any number of seconds into hours, minutes and seconds (the challenge), then into days too.'
  },
  explorer: {
    analogy: 'Think of packing **eggs into boxes of 6** 🥚.\n\nYou have 20 eggs.\n\n- `Math.floor(20 / 6)` → how many **full boxes**? **3** boxes (that uses 18 eggs).\n- `20 % 6` → how many eggs are **left over** that do not fill a box? **2** eggs.\n\nSo `/` (with `Math.floor`) counts the **full boxes**, and `%` counts the **leftovers**. Whenever you hear "left over", think `%`!'
  },
  challenger: {
    deeper: '**Same rank, left to right.** `20 / 2 * 5` is worked out as `(20 / 2) * 5` = 50, not `20 / (2 * 5)` = 2.\n\n**Powers are the exception — they go right to left.** `2 ** 3 ** 2` means `2 ** (3 ** 2)` = `2 ** 9` = 512. If you wanted `(2 ** 3) ** 2` (= 64), you need the brackets.\n\n**Negative numbers and powers.** `-2 ** 2` is actually a **SyntaxError** in JavaScript, because it is unclear whether you mean `(-2) ** 2` (4) or `-(2 ** 2)` (−4). JavaScript forces you to add brackets.\n\n**Remainders of negative numbers** keep the sign of the first number: `-7 % 3` is `-1`. That is why the "even or odd" trick is described for positive numbers.\n\n**0 / 0** has no sensible answer at all, so it gives `NaN`.',
    code: `console.log(20 / 2 * 5);
console.log(2 ** 3 ** 2);
console.log((2 ** 3) ** 2);
console.log(-7 % 3);
console.log(0 / 0);`,
    output: `50
512
64
-1
NaN`
  },
  practice: [
    {
      id: 'p1', type: 'predict',
      q: 'What will this print?',
      code: `console.log(2 + 3 * 4);`,
      options: ['20', '14', '24', '9'],
      answer: 1,
      hints: ['Which happens first: adding or multiplying?'],
      solution: 'It prints **14**. Multiplication happens before addition, so 3 × 4 = 12 first, then 2 + 12 = 14.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `console.log(17 % 5);`,
      answer: '2',
      hints: ['How many times does 5 fit into 17?', 'What is left over?'],
      solution: 'It prints **2**. 5 fits into 17 three times (15), and 17 − 15 = 2 is left over.'
    },
    {
      id: 'p3', type: 'mcq',
      q: 'What is `3 ** 2`?',
      options: ['6', '5', '9', '1'],
      answer: 2,
      hints: ['`**` means "to the power of".', '3 ** 2 means 3 × 3.'],
      solution: '`3 ** 2` is 3 to the power of 2 (3 squared): 3 × 3 = **9**. (6 would be `3 * 2`.)'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Add brackets so that the addition happens first and the program prints `20`.',
      code: `console.log(___2 + 3___ * 4);`,
      blanks: [['('], [')']],
      output: '20',
      hints: ['Brackets always happen first.', 'Which two numbers need to be added before multiplying?'],
      solution: '`(2 + 3) * 4` adds first (5), then multiplies by 4, giving **20**.'
    },
    {
      id: 'p5', type: 'tf',
      q: 'True or false: in JavaScript, `10 / 0` crashes the program with an error.',
      answer: false,
      hints: ['JavaScript gives back a special number instead.'],
      solution: '**False.** JavaScript does not crash. `10 / 0` gives the special value `Infinity`.'
    },
    {
      id: 'p6', type: 'code',
      q: 'A funny cat video is `200` seconds long. Use `Math.floor` and `%` to print exactly: `3 minutes and 20 seconds`.',
      starter: 'const totalSeconds = 200;\n\n// Work out the whole minutes and the seconds left over\n\n// Print the result\n',
      solutionCode: `const totalSeconds = 200;
const minutes = Math.floor(totalSeconds / 60);
const seconds = totalSeconds % 60;
console.log(minutes + " minutes and " + seconds + " seconds");`,
      check: { output: '3 minutes and 20 seconds' },
      hints: ['There are 60 seconds in a minute.', 'Whole minutes: `Math.floor(totalSeconds / 60)`. Seconds left over: which operator?'],
      solution: '200 ÷ 60 = 3.33…, so `Math.floor` gives **3** whole minutes. `200 % 60` gives the **20** seconds left over (200 − 180).'
    },
    {
      id: 'p7', type: 'error',
      q: 'Ella scored 7, 9 and 8 in three tests. Her average should be 8, but this prints `18.666666666666668`. What is the bug?',
      code: `const test1 = 7;
const test2 = 9;
const test3 = 8;
const average = test1 + test2 + test3 / 3;
console.log(average);`,
      options: [
        'Averages must use `%` instead of `/`.',
        'Only `test3` is divided by 3, because division happens before addition. The adding needs brackets.',
        'The test scores should be in quotes.',
        'You cannot divide by 3 in JavaScript.'
      ],
      answer: 1,
      solutionCode: `const test1 = 7;
const test2 = 9;
const test3 = 8;
const average = (test1 + test2 + test3) / 3;
console.log(average);`,
      output: '8',
      hints: ['Remember BODMAS: which happens first, `+` or `/`?', 'What do you want to happen first?'],
      solution: 'Because division comes before addition, the buggy line works out `8 / 3` first and then adds 7 and 9. Brackets around the three scores make them add up first: 24 ÷ 3 = **8**.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What will this print?',
      code: `console.log(10 - 2 * 3);`,
      answer: '4',
      hints: ['Do the multiplication first.'],
      solution: 'It prints **4**. 2 × 3 = 6 first, then 10 − 6 = 4.'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: '14 is an even number. What does `14 % 2` give?',
      options: ['0', '1', '7', '2'],
      answer: 0,
      hints: ['Share 14 sweets between 2 friends. How many are left over?'],
      solution: '`14 % 2` is **0** — 2 goes into 14 exactly 7 times with nothing left over. Every even number gives 0.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'A farm packs 50 eggs into boxes of 6. What does this print?',
      code: `const eggs = 50;
const boxSize = 6;
console.log(Math.floor(eggs / boxSize));
console.log(eggs % boxSize);
console.log(boxSize - eggs % boxSize);`,
      answer: '8\n2\n4',
      hints: ['How many full boxes? How many eggs left over?', 'On the last line, `%` happens before `-`.'],
      solution: '50 ÷ 6 = 8.33…, so **8** full boxes. 8 × 6 = 48, so **2** eggs are left over. The last line works out `eggs % boxSize` first (2), then 6 − 2 = **4** — the number of extra eggs needed to fill one more box.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Tricky rules! What does this print?',
      code: `console.log(2 ** 3 ** 2);
console.log((2 + 3) ** 2);
console.log(-10 / 0);`,
      answer: '512\n25\n-Infinity',
      hints: ['Powers are worked out from right to left.', 'A negative number divided by zero…'],
      solution: '`3 ** 2` is done first (9), then `2 ** 9` = **512**. Brackets make `2 + 3` = 5 first, then 5² = **25**. A negative number divided by zero gives **-Infinity**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Marathon finish time.** Kofi finished a marathon in `9999` seconds. Convert this into hours, minutes and seconds and print exactly:\n\n`Finish time: 2 hours, 46 minutes, 39 seconds`\n\nUse `Math.floor`, `/` and `%` — do not type the answers yourself. (There are 3600 seconds in an hour.)',
    starter: 'const totalSeconds = 9999;\n\n// Work out hours, minutes and seconds\n\n// Print the finish time\n',
    solutionCode: `const totalSeconds = 9999;

const hours = Math.floor(totalSeconds / 3600);
const secondsAfterHours = totalSeconds % 3600;
const minutes = Math.floor(secondsAfterHours / 60);
const seconds = secondsAfterHours % 60;

console.log("Finish time: " + hours + " hours, " + minutes + " minutes, " + seconds + " seconds");`,
    check: { output: 'Finish time: 2 hours, 46 minutes, 39 seconds' },
    hints: [
      'Start with the biggest unit. How many whole hours fit into 9999 seconds?',
      'Use `%` to find the seconds left over after taking away the whole hours. Then do the same trick again with 60 for minutes.',
      'You will need `Math.floor` twice and `%` twice.'
    ],
    solution: '9999 ÷ 3600 = 2.77…, so **2** whole hours. `9999 % 3600` = 2799 seconds left over. 2799 ÷ 60 = 46.65, so **46** whole minutes. `2799 % 60` = **39** seconds. The pattern "floor-divide for the whole part, `%` for the leftovers" is used twice, one unit at a time.'
  },
  quiz: [
    {
      q: 'What is `9 % 4`?',
      options: ['2.25', '2', '0', '1'],
      answer: 3,
      hint: 'How many are left over when 9 is shared into groups of 4?',
      explain: '4 goes into 9 twice (8), leaving 1. So `9 % 4` is 1.'
    },
    {
      q: 'What is `6 + 4 / 2`?',
      options: ['5', '8', '10', '12'],
      answer: 1,
      hint: 'Division happens before addition.',
      explain: '4 / 2 = 2 first, then 6 + 2 = 8.'
    },
    {
      q: 'What is `2 ** 4`?',
      options: ['8', '6', '16', '24'],
      answer: 2,
      hint: '2 × 2 × 2 × 2',
      explain: '`2 ** 4` is 2 to the power of 4: 2 × 2 × 2 × 2 = 16.'
    },
    {
      q: 'What does `7 / 0` give in JavaScript?',
      options: ['Infinity', '0', 'An error that stops the program', '7'],
      answer: 0,
      hint: 'JavaScript does not crash when dividing by zero.',
      explain: 'Dividing a positive number by zero gives `Infinity`.'
    },
    {
      q: 'If `n % 2` gives `1` (and n is a positive whole number), then n is…',
      options: ['even', 'zero', 'negative', 'odd'],
      answer: 3,
      hint: 'Even numbers share into pairs with nothing left over.',
      explain: 'A remainder of 1 when dividing by 2 means the number is odd.'
    }
  ],
  flashcards: [
    { front: 'What does `%` do?', back: 'Gives the remainder after dividing: `17 % 5` → 2. It is NOT percent.' },
    { front: 'What does `**` do?', back: 'Power: `2 ** 3` → 2 × 2 × 2 = 8.' },
    { front: 'What is BODMAS?', back: 'The order of operations: Brackets, Orders (powers), Division/Multiplication, Addition/Subtraction.' },
    { front: 'How do you turn 135 minutes into hours and minutes?', back: '`Math.floor(135 / 60)` → 2 hours; `135 % 60` → 15 minutes.' },
    { front: 'What is `10 / 0` in JavaScript?', back: '`Infinity` (no crash — but usually a sign of a bug).' }
  ],
  summary: [
    'The arithmetic operators are `+`, `-`, `*`, `/`, `%` (remainder) and `**` (power).',
    'BODMAS decides the order; same-rank operators go left to right; **brackets always win**.',
    '`%` gives what is left over: great for sharing, even/odd checks and time.',
    '`Math.floor(a / b)` counts whole groups; `a % b` counts the leftovers.',
    'Dividing by zero gives `Infinity`, not an error.'
  ]
});
