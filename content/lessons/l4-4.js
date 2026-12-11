JSA.lesson({
  id: 'l4-4',
  title: 'do...while Loops',
  objectives: [
    'Write a `do...while` loop with the condition at the bottom.',
    'Explain why a `do...while` body always runs at least once, even when the condition starts false.',
    'Compare `while` and `do...while` and predict the difference when the condition starts false.',
    'Choose the right loop for "at least once" situations — and spot when "at least once" would be a bug.'
  ],
  explanation: [
    'A `while` loop **asks first, then acts**. Sometimes you want the opposite: **act first, then ask** whether to do it again. Think of a video game: you always play at least one round, and *then* the game asks "Play again?"',
    'That is exactly what a **`do...while` loop** does. The body comes **first** and the condition goes at the **bottom**: `do { body } while (condition);`',
    'The order is:\n- 1. Run the body.\n- 2. Check the condition.\n- 3. If it is `true`, go back to step 1. If it is `false`, stop.\nBecause the check comes *after* the body, the body **always runs at least once** — even if the condition was `false` from the very start.',
    'When the condition is `true` at the start, `while` and `do...while` behave the same. The difference only shows up when the condition starts `false`: a `while` loop runs **0** times, but a `do...while` loop still runs **1** time.',
    'Watch the punctuation: a `do...while` loop ends with `while (condition);` — that semicolon belongs there. (In a normal `while` loop, a semicolon after the brackets would be a bug, because it would end the loop with an empty body.)',
    'Read the condition as **"keep going while…"**, not "stop when…". `while (cookies < 30)` means "go round again while we still have fewer than 30 cookies".',
    'Use `do...while` when the action **must happen before you can check**: taste the soup before deciding if it needs more salt; show a menu before reading the choice; take a measurement before comparing it. It is used less often than `for` and `while`, but for "at least once" jobs it is the clearest choice.'
  ],
  keyTerms: [
    { term: 'do...while loop', meaning: 'A loop that runs its body first and checks the condition afterwards: `do { … } while (condition);`.' },
    { term: 'at least once', meaning: 'The guarantee a `do...while` loop gives: its body always runs one or more times.' },
    { term: 'check first', meaning: 'How a `while` loop works: it asks the question before each turn, so it can run zero times.' },
    { term: 'check after', meaning: 'How a `do...while` loop works: it asks the question after each turn, so it always runs at least once.' }
  ],
  realLife: {
    emoji: '🍲',
    title: 'Tasting the soup',
    text: 'Chef Lina is making soup. She cannot know if it needs salt until she has **tasted** it. So she always tastes it at least once. Then she asks: "Is it still too bland?" If yes, she adds a pinch of salt and tastes **again**. If no, the soup is served. She never asks the question *before* the first taste — that would make no sense. Act first, then check: that is a `do...while` loop.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'while vs do...while',
      columns: [
        { title: 'while', emoji: '❓', points: ['Checks the condition **first**', 'Then runs the body', 'Can run **0** times', '`while (x < 5) { … }`'] },
        { title: 'do...while', emoji: '▶️', points: ['Runs the body **first**', 'Then checks the condition', 'Always runs **at least once**', '`do { … } while (x < 5);`'] }
      ]
    },
    {
      type: 'flow',
      caption: 'How a do...while loop runs',
      nodes: [
        { kind: 'start', text: 'Before the loop: let cookies = 0; let trays = 0;' },
        { kind: 'process', text: 'Body: bake a tray (cookies + 12, trays + 1)' },
        { kind: 'decision', text: 'cookies < needed ?', yes: 'go back and bake again', no: 'leave the loop' },
        { kind: 'end', text: 'After the loop: party ready!' }
      ]
    },
    {
      type: 'table',
      caption: 'What if Ella already had 40 cookies? (needed: 30)',
      headers: ['Loop type', 'First thing it does', 'Trays baked', 'Cookies at the end'],
      rows: [
        ['while (cookies < 30)', 'checks: 40 < 30 is false → stops', '0', '40'],
        ['do { … } while (cookies < 30);', 'bakes a tray, then checks 52 < 30 → stops', '1', '52']
      ]
    }
  ],
  syntax: {
    code: 'do {\n  // body: runs first, at least once\n  // remember the update!\n} while (condition);',
    notes: [
      'The keyword `do` starts the loop, and the body comes straight after it in `{ }`.',
      'The condition goes **after** the closing `}`, inside `while ( )`.',
      'End with a semicolon: `while (condition);`.',
      'Just like `while`, you need an **update** inside the body, or the loop may never stop.'
    ]
  },
  example: {
    title: 'Ella bakes cookies for the party',
    code: `const needed = 30;
let cookies = 0;
let trays = 0;

do {
  cookies = cookies + 12;
  trays++;
  console.log("Tray " + trays + ": " + cookies + " cookies so far");
} while (cookies < needed);

console.log("Party ready with " + trays + " trays!");`,
    output: `Tray 1: 12 cookies so far
Tray 2: 24 cookies so far
Tray 3: 36 cookies so far
Party ready with 3 trays!`
  },
  lineByLine: [
    { code: 'const needed = 30;', explain: 'The guests need 30 cookies. This never changes, so it is a `const`.' },
    { code: 'let cookies = 0;\nlet trays = 0;', explain: 'The start: no cookies and no trays baked yet.' },
    { code: 'do {', explain: '`do` means "do this first — no questions asked". The body will run before any condition is checked.' },
    { code: '  cookies = cookies + 12;\n  trays++;', explain: 'Bake one tray: 12 more cookies, and one more tray counted. This is the update that moves the loop towards the end.' },
    { code: '  console.log("Tray " + trays + ": " + cookies + " cookies so far");', explain: 'Print the progress after each tray.' },
    { code: '} while (cookies < needed);', explain: 'Now — **after** the body — ask: "Do we still have fewer than 30?" After tray 1 (12) and tray 2 (24) the answer is yes, so we bake again. After tray 3 (36) it is no, so the loop ends.' },
    { code: 'console.log("Party ready with " + trays + " trays!");', explain: 'Runs once, after the loop, and reports the answer: 3 trays.' }
  ],
  mistakes: [
    {
      title: 'Using do...while when zero times is the right answer',
      wrong: `let stickers = 0;
do {
  stickers--;
  console.log("Gave a sticker away. Left: " + stickers);
} while (stickers > 0);`,
      right: `let stickers = 0;
while (stickers > 0) {
  stickers--;
  console.log("Gave a sticker away. Left: " + stickers);
}`,
      why: 'With no stickers, you should give away **none**. But `do...while` runs the body before checking, so it gives one away anyway and prints `Left: -1` — impossible! When the action must not happen if the condition is false, use a `while` loop.'
    },
    {
      title: 'Writing the condition as "stop when" instead of "keep going while"',
      wrong: `let cookies = 0;
do {
  cookies = cookies + 12;
} while (cookies > 30);
console.log(cookies);`,
      right: `let cookies = 0;
do {
  cookies = cookies + 12;
} while (cookies < 30);
console.log(cookies);`,
      why: 'The loop goes round again while the condition is **true**. After one tray, `12 > 30` is `false`, so it stops at 12 cookies. The condition must describe when to **keep going**: "while we have fewer than 30".'
    },
    {
      title: 'Forgetting the word do',
      wrong: `// ⚠ Do NOT run this — it never stops!
let cookies = 0;
{
  cookies = cookies + 12;
} while (cookies < 30);`,
      right: `let cookies = 0;
do {
  cookies = cookies + 12;
} while (cookies < 30);`,
      why: 'Without `do`, the `{ … }` block runs once on its own, and then `while (cookies < 30);` becomes a separate `while` loop with an **empty** body. `12 < 30` is true and nothing ever changes `cookies` — an infinite loop. The word `do` is what joins the body to the condition.'
    }
  ],
  teacher: {
    overview: 'This is a short lesson with one big idea: **act first, check after**, so the body runs at least once. The "aha" comes from running a `while` and a `do...while` side by side with a condition that starts false (0 runs vs 1 run). Also make sure they can say when "at least once" is right and when it is a bug.',
    script: [
      'Unplugged: give one student a cup of "soup" (water) and say "Taste it. Does it need salt?" Point out they had to taste **before** they could answer. Say: "That is a do...while loop — act first, then check."',
      'Write a `while` loop and a `do...while` loop side by side on paper for the cookie example. Draw arrows showing where the check happens in each one (top vs bottom).',
      'Run the example. Ask them to trace it in a table (trays, cookies, condition) before running.',
      'Now set `cookies` to start at 40. Ask: "How many trays will the do...while bake?" (1.) Then write the `while` version: "How many trays now?" (0.) Run both to prove it.',
      'Say: "Act first, check after means always at least once." Have them repeat it back.',
      'Show the sticker mistake: ask "Is it ever OK to give away a sticker you do not have?" Let them see the `-1` and decide which loop is right.',
      'Show the "stop when" mistake. Practise reading conditions aloud as "keep going while…".',
      'Practice questions, then the quiz. Finish by asking each student for one real-life "at least once" situation.'
    ],
    questionsToAsk: [
      'What is the smallest number of times a `do...while` body can run? (Once.)',
      'And a `while` loop? (Zero times.)',
      'Where is the condition in a `do...while` loop? (At the bottom, after the body, in `while (…);`.)',
      'If the condition is true at the start, is there any difference between `while` and `do...while`? (No — they run the same number of times.)',
      'Give a situation where `do...while` would be a bug. (Anything that must not happen at all when the condition is false — e.g. giving away a sticker when you have none.)'
    ],
    watchFor: [
      'Thinking `do...while` means "do until" — reading the condition as a stop condition.',
      'Forgetting the update inside the body (same infinite-loop risk as `while`).',
      'Believing `do...while` is "better" than `while`. It is only better when the body really must run at least once.',
      'Forgetting the keyword `do`, which turns the code into something very different.'
    ],
    explorerTips: 'Keep coming back to the soup: "taste first, then decide". Physically act out both loops with a cup and counters, especially the "already have 40 cookies" case, so they *see* the extra tray. Use only short loops with 1–3 turns.',
    challengerTips: 'Introduce digit counting (the challenger code), where `do...while` is genuinely the right tool because 0 still has one digit. Ask them to convert between `while` and `do...while` and find inputs where the two give different answers. Try the digit-total challenge.'
  },
  explorer: {
    analogy: 'Imagine a **lucky dip** at the fair. You **always get one dip** for your ticket — no questions asked. Then the stallholder asks: *"Do you have another ticket?"*\n\n- **do:** dip your hand in and pull out a prize.\n- **while:** "Still got a ticket?" Yes → dip again. No → off you go.\n\nEven if you arrived with exactly one ticket, you still got your one dip. That is the "at least once" promise of `do...while`.'
  },
  challenger: {
    deeper: 'A real job where `do...while` shines is **counting the digits** of a number. Each turn chops off the last digit with `Math.floor(number / 10)` (2026 → 202 → 20 → 2 → 0) and counts one digit. The tricky case is the number **0**: it has **one** digit. A `while (number > 0)` loop would check first, see `0 > 0` is false and report **0 digits** — wrong! The `do...while` version counts once before checking, so it correctly reports 1. Spotting these "edge cases" (unusual inputs like 0) is a key programming skill.',
    code: `let number = 2026;
let digits = 0;

do {
  digits++;
  number = Math.floor(number / 10);
} while (number > 0);

console.log("2026 has " + digits + " digits");

number = 0;
digits = 0;

do {
  digits++;
  number = Math.floor(number / 10);
} while (number > 0);

console.log("0 has " + digits + " digit");`,
    output: `2026 has 4 digits
0 has 1 digit`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is the **smallest** number of times the body of a `do...while` loop can run?',
      options: ['0 times', 'It depends on the condition', '1 time', '2 times'],
      answer: 2,
      hints: ['When is the condition checked — before or after the body?'],
      solution: 'The body runs **before** the condition is checked for the first time, so it always runs at least **once**. A `while` loop is the one that can run zero times.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'Look carefully at the starting value. What is printed?',
      code: `let stars = 10;

do {
  console.log("Collected a star!");
  stars++;
} while (stars < 5);

console.log("Stars: " + stars);`,
      answer: 'Collected a star!\nStars: 11',
      hints: ['The condition `10 < 5` is false… but when is it first checked?', 'The body runs once before any check.'],
      solution: 'The body runs first: it prints **Collected a star!** and `stars` becomes 11. Then `11 < 5` is `false`, so the loop stops. Finally it prints **Stars: 11**. A `while` loop here would have printed only `Stars: 10`.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: if the condition is `true` at the start, a `while` loop and a `do...while` loop with the same body and condition run the same number of times.',
      answer: true,
      hints: ['If the first check would say "yes" anyway, does it matter whether it happens before or after the first turn?'],
      solution: '**True.** The only difference is *when* the first check happens. If that first check would be `true`, both loops run the first turn and then behave identically. They only differ when the condition starts `false` (0 runs vs 1 run).'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Amir is practising football kick-ups. Fill in the two keywords to make a `do...while` loop that prints `Kick-up 1` to `Kick-up 3`.',
      code: `let kickUps = 0;

___ {
  kickUps++;
  console.log("Kick-up " + kickUps);
} ___ (kickUps < 3);`,
      blanks: [['do'], ['while']],
      output: 'Kick-up 1\nKick-up 2\nKick-up 3',
      hints: ['The first keyword means "run this first".', 'The second keyword comes just before the condition.'],
      solution: '`do { … } while (kickUps < 3);` runs the body, then checks. After 1 and 2 kick-ups the condition is true, so it goes again; after 3 it is false and the loop ends.'
    },
    {
      id: 'p5', type: 'error',
      q: 'Noah wants to play levels 1 to 4, but the program only plays level 1. What is wrong?',
      code: `let level = 1;

do {
  console.log("Playing level " + level);
  level++;
} while (level > 4);`,
      options: [
        'The word `do` should be `for`.',
        '`level++` should come before the `console.log`.',
        'There should be no semicolon at the end.',
        'The condition is back to front. It should "keep going while" level is 4 or less: `while (level <= 4);`'
      ],
      answer: 3,
      solutionCode: `let level = 1;

do {
  console.log("Playing level " + level);
  level++;
} while (level <= 4);`,
      output: 'Playing level 1\nPlaying level 2\nPlaying level 3\nPlaying level 4',
      hints: ['After level 1, `level` is 2. Is `2 > 4` true?', 'The condition must say when to **keep going**, not when to stop.'],
      solution: 'The body runs once (level 1), then checks `2 > 4`, which is `false`, so it stops. The condition should describe when to **continue**: `level <= 4`. Then it plays levels 1, 2, 3 and 4.'
    },
    {
      id: 'p6', type: 'code',
      q: 'A lift starts on floor 0. Each button press moves it **up 2 floors**. Use a `do...while` loop to press at least once and keep pressing while the floor is **below 7**. Print each floor, then the final message, exactly like this:\n`Floor 2`\n`Floor 4`\n`Floor 6`\n`Floor 8`\n`Arrived at floor 8`',
      starter: 'let floor = 0;\n\n// do...while loop here\n\n// final message here\n',
      solutionCode: `let floor = 0;

do {
  floor = floor + 2;
  console.log("Floor " + floor);
} while (floor < 7);

console.log("Arrived at floor " + floor);`,
      check: { output: 'Floor 2\nFloor 4\nFloor 6\nFloor 8\nArrived at floor 8' },
      hints: ['Inside `do { }`: add 2 to `floor`, then print it.', 'After the `}`, write `while (floor < 7);`', 'The final message goes after the loop.'],
      solution: 'The body adds 2 and prints: 2, 4, 6. Each time, `floor < 7` is true. After 8 is printed, `8 < 7` is false, so the loop ends and the arrival message prints once.'
    },
    {
      id: 'p7', type: 'mcq',
      q: 'Which situation is the **best** fit for a `do...while` loop?',
      options: [
        'Showing a game menu at least once, then showing it again while the player has not chosen "quit"',
        'Printing the numbers 1 to 100',
        'Giving out sweets only while there are some left in the bag',
        'Printing the 5 days of the school week'
      ],
      answer: 0,
      hints: ['Which one must **always** happen at least once?'],
      solution: 'The menu must be shown before the player can choose anything, so it should appear at least once — perfect for `do...while`. Counting 1–100 or 5 days suits `for`, and the sweets must not be given out if the bag is empty, so that needs `while`.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let knock = 1;

do {
  console.log("Knock " + knock);
  knock++;
} while (knock <= 3);

console.log("Come in!");`,
      answer: 'Knock 1\nKnock 2\nKnock 3\nCome in!',
      hints: ['The body prints, then `knock` goes up by 1.', 'Stop when `knock <= 3` is false.'],
      solution: 'It knocks for 1, 2 and 3. When `knock` becomes 4, `4 <= 3` is false, so the loop ends and **Come in!** is printed once.'
    },
    {
      id: 'p9', type: 'tf', track: 'explorer',
      q: 'True or false: in a `do...while` loop, the condition is checked **after** the body has run.',
      answer: true,
      hints: ['Where is the condition written — at the top or the bottom?'],
      solution: '**True.** The condition sits at the bottom in `while (…);`, so it is checked after each turn of the body. That is why the body always runs at least once.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Trace this carefully. What is printed?',
      code: `let x = 1;

do {
  x = x * 3;
} while (x < 20);

console.log(x);`,
      options: ['9', '20', '27', '3'],
      answer: 2,
      hints: ['Make a trace table: x after each turn, then the check.', '1 → 3 → 9 → …'],
      solution: 'x goes 1 → 3 (`3 < 20`, again) → 9 (`9 < 20`, again) → 27 (`27 < 20` is false, stop). It prints **27** — the first value that is **not** below 20.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Leo wrote a `while (number > 0)` loop to count the digits of a number. It works for 365 (3 digits) but says 0 has **0 digits**. Explain why, and how a `do...while` loop fixes it.',
      hints: ['What is `0 > 0`?', 'How many times does a `while` body run if the condition is false at the start?'],
      solution: 'For the number 0, the `while` loop checks `0 > 0` **first**, which is `false`, so the body never runs and the count stays 0. But 0 is written with one digit! A `do...while` loop runs the body (count one digit) **before** checking, so 0 correctly gets 1 digit, while bigger numbers like 365 still give 3. Unusual inputs like 0 are called *edge cases*, and they are where bugs love to hide.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Secret code: digit total.** A spy\'s code number is `4096`. Its *digit total* is 4 + 0 + 9 + 6 = 19. Use a `do...while` loop to work out the digit total of `code` and print `Digit total: 19`. Your loop should work for any whole number, including 0 (which should give 0).',
    starter: 'let code = 4096;\nlet total = 0;\n\n// do...while loop here\n\nconsole.log("Digit total: " + total);\n',
    solutionCode: `let code = 4096;
let total = 0;

do {
  total = total + (code % 10);
  code = Math.floor(code / 10);
} while (code > 0);

console.log("Digit total: " + total);`,
    check: { output: 'Digit total: 19' },
    hints: [
      '`code % 10` gives the **last** digit of a number: `4096 % 10` is 6.',
      '`Math.floor(code / 10)` chops the last digit off: 4096 becomes 409.',
      'Each turn: add the last digit to `total`, then chop it off. Keep going while there are digits left (`code > 0`).'
    ],
    solution: 'Each turn adds the last digit and removes it:\n- 4096: add 6 (total 6), code becomes 409\n- 409: add 9 (total 15), code becomes 40\n- 40: add 0 (total 15), code becomes 4\n- 4: add 4 (total 19), code becomes 0 → `0 > 0` is false, stop.\nThe answer is **19**. For a code of 0, the body runs once, adds 0 and stops, giving 0.'
  },
  quiz: [
    {
      q: 'What is special about a `do...while` loop?',
      options: [
        'It can only count down',
        'It never needs a condition',
        'Its body always runs at least once',
        'It is faster than a for loop'
      ],
      answer: 2,
      hint: 'Think about the soup tasting.',
      explain: 'The condition is checked after the body, so the body always runs at least once.'
    },
    {
      q: 'What does this print?',
      code: 'let n = 8;\ndo {\n  console.log(n);\n  n++;\n} while (n < 3);',
      options: ['8', 'Nothing', '8, 9, 10 (one per line)', '3'],
      answer: 0,
      hint: 'The body runs before the first check.',
      explain: 'The body prints 8 and makes n 9. Then `9 < 3` is false, so the loop stops after one turn.'
    },
    {
      q: 'Where does the condition go in a `do...while` loop?',
      options: [
        'Before the word `do`',
        'Inside the curly braces',
        'There is no condition',
        'After the closing `}`, as `while (condition);`'
      ],
      answer: 3,
      hint: 'The check happens after the body…',
      explain: 'The shape is `do { … } while (condition);` — the condition comes at the bottom.'
    },
    {
      q: 'If the condition starts **false**, how many times does each loop run its body?',
      options: [
        'while: 1 time, do...while: 0 times',
        'while: 0 times, do...while: 1 time',
        'Both run 0 times',
        'Both run 1 time'
      ],
      answer: 1,
      hint: 'Which one checks first?',
      explain: '`while` checks first and stops straight away (0 times). `do...while` runs the body first, then checks (1 time).'
    },
    {
      q: 'Which job would be a **bug** if you used `do...while`?',
      options: [
        'Tasting soup before deciding if it needs salt',
        'Showing a menu before reading the player\'s choice',
        'Paying for snacks only while you still have coins — when you might start with 0 coins',
        'Rolling a dice at least once in a board game'
      ],
      answer: 2,
      hint: 'In which job is doing it zero times sometimes the right answer?',
      explain: 'If you start with 0 coins you must not pay at all. `do...while` would pay once anyway, so a `while` loop is right there.'
    }
  ],
  flashcards: [
    { front: 'Shape of a `do...while` loop?', back: '`do { body } while (condition);`' },
    { front: 'Minimum runs: `while` vs `do...while`?', back: '`while`: 0 times. `do...while`: 1 time.' },
    { front: 'When should you use `do...while`?', back: 'When the body must run at least once before you can check — like tasting soup or showing a menu.' },
    { front: 'How should you read the condition?', back: 'As "keep going while…", not "stop when…".' }
  ],
  summary: [
    'A **`do...while`** loop runs its body **first** and checks the condition **after**.',
    'So its body always runs **at least once** — even if the condition starts `false`.',
    'If the condition starts `true`, `while` and `do...while` behave the same.',
    'Shape: `do { … } while (condition);` — remember the `do` and the final semicolon.',
    'Use it for "act first, then check" jobs; use `while` when zero times might be the right answer.'
  ]
});
