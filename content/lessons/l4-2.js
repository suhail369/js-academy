JSA.lesson({
  id: 'l4-2',
  title: 'for Loops',
  objectives: [
    'Write a `for` loop from memory and explain what each of its three parts does.',
    'Make a loop count up, count down, and count in steps of 2, 5 or any size.',
    'Use the loop counter inside calculations, not just to print it.',
    'Fill in a trace table for a `for` loop and use it to predict the output.'
  ],
  explanation: [
    'Last lesson you met the big idea of a loop. Now we learn the most popular loop in JavaScript: the **`for` loop**. It is perfect when you know **how many times** you want to repeat something — 10 seconds of countdown, 7 days of the week, 12 stairs.',
    'A `for` loop squeezes all three parts into one line, inside round brackets, separated by **semicolons**: `for (start; condition; step) { body }`. Because everything is on one line, you can see at a glance where the loop starts, where it ends and how it moves.',
    'JavaScript always follows the same order:\n- 1. Run the **start** (only once).\n- 2. Check the **condition**. If it is `false`, jump past the loop.\n- 3. If it is `true`, run the **body**.\n- 4. Run the **step**.\n- 5. Go back to number 2.',
    'Programmers very often call the counter **`i`** (short for *index*). It is just a normal variable, so you can call it whatever makes sense: `second`, `stair`, `day`. A meaningful name makes your code easier to read.',
    'To **count down**, start high, keep going while the counter is still big enough, and make the step go down: `for (let i = 10; i >= 1; i--)`. The `--` operator is called **decrement**: it subtracts 1. Its partner `++` is called **increment**: it adds 1.',
    'To count in **bigger steps**, change the step. `i += 2` means "add 2 to `i`" (the same as `i = i + 2`), so the counter goes 0, 2, 4, 6… You can use `i += 5`, `i -= 3` and so on.',
    'The counter is a real number, so you can **use it in calculations** inside the body: `i * 150`, `i * i`, `100 - i`. This is where loops become really powerful: one short loop can produce a whole table of results.'
  ],
  keyTerms: [
    { term: 'for loop', meaning: 'A loop that keeps its start, condition and step together in one line: `for (start; condition; step) { … }`. Best when you know how many times to repeat.' },
    { term: 'increment', meaning: 'Adding 1 to a variable, written `i++`.' },
    { term: 'decrement', meaning: 'Subtracting 1 from a variable, written `i--`.' },
    { term: 'i', meaning: 'The traditional short name for a loop counter (from *index*). Any sensible name works.' },
    { term: '+= (step size)', meaning: '`i += 2` adds 2 to `i`. Used as the step to count in jumps bigger than 1.' },
    { term: 'off-by-one error', meaning: 'A very common bug where a loop runs one time too many or one time too few, often from mixing up `<` and `<=`.' }
  ],
  realLife: {
    emoji: '🚀',
    title: 'Mission control countdown',
    text: 'Before a rocket launches, mission control counts down: "5… 4… 3… 2… 1… Lift off!" That is a `for` loop. The **start** is 5. The **condition** is "are we still at 1 or more?" The **step** is "take away 1 each second". When the count would reach 0, the countdown stops and the next instruction happens: launch! Mission control knows **exactly** how many counts there will be before they begin — and that is the perfect job for a `for` loop.'
  },
  visual: [
    {
      type: 'steps',
      caption: 'The order a for loop always follows',
      items: [
        { title: 'Start', text: '`let second = 5` — runs once, at the beginning.' },
        { title: 'Check', text: 'Is `second >= 1` true? If **no**, leave the loop.' },
        { title: 'Body', text: 'If **yes**, run the code inside `{ }`.' },
        { title: 'Step', text: '`second--` makes the counter one smaller.' },
        { title: 'Repeat', text: 'Go back to **Check** and ask the question again.' }
      ]
    },
    {
      type: 'table',
      caption: 'Trace table for the countdown loop in the example',
      headers: ['second', 'second >= 1 ?', 'Printed', 'Step makes second'],
      rows: [
        ['5', 'true', '5...', '4'],
        ['4', 'true', '4...', '3'],
        ['3', 'true', '3...', '2'],
        ['2', 'true', '2...', '1'],
        ['1', 'true', '1...', '0'],
        ['0', 'false', '(loop ends)', '—']
      ]
    },
    {
      type: 'compare',
      caption: 'Three ways to move the counter',
      columns: [
        { title: 'Count up', emoji: '⬆️', points: ['`for (let i = 1; i <= 5; i++)`', 'Gives 1, 2, 3, 4, 5', 'Start low, `<=` the top, step `++`'] },
        { title: 'Count down', emoji: '⬇️', points: ['`for (let i = 5; i >= 1; i--)`', 'Gives 5, 4, 3, 2, 1', 'Start high, `>=` the bottom, step `--`'] },
        { title: 'Steps of 2', emoji: '🦘', points: ['`for (let i = 0; i <= 10; i += 2)`', 'Gives 0, 2, 4, 6, 8, 10', 'Step `+= 2` jumps two at a time'] }
      ]
    }
  ],
  syntax: {
    code: 'for (let i = 1; i <= 10; i++) { … }     // count up: 1 to 10\nfor (let i = 10; i >= 1; i--) { … }     // count down: 10 to 1\nfor (let i = 0; i <= 20; i += 2) { … }  // steps of 2: 0, 2, 4 … 20',
    notes: [
      'Use **semicolons** `;` between the three parts — not commas.',
      'Use `let` for the counter, because its value changes every turn.',
      'No semicolon straight after the closing `)` — the body `{ … }` must come next.',
      'Counting up usually pairs `<=` (or `<`) with `++`. Counting down pairs `>=` (or `>`) with `--`. If they do not match, the loop may never run — or never stop!'
    ]
  },
  example: {
    title: 'Rocket launch',
    code: `console.log("Fuel check complete.");

for (let second = 5; second >= 1; second--) {
  console.log(second + "...");
}

console.log("Lift off!");

for (let t = 1; t <= 3; t++) {
  console.log("After " + t + " seconds: " + (t * 150) + " metres high");
}`,
    output: `Fuel check complete.
5...
4...
3...
2...
1...
Lift off!
After 1 seconds: 150 metres high
After 2 seconds: 300 metres high
After 3 seconds: 450 metres high`
  },
  lineByLine: [
    { code: 'for (let second = 5; second >= 1; second--) {', explain: 'A countdown loop. **Start** at 5. **Keep going** while `second` is 1 or more. **Step**: `second--` takes 1 away after each turn.' },
    { code: '  console.log(second + "...");', explain: 'Prints the current number followed by three dots: `5...`, then `4...`, and so on down to `1...`.' },
    { code: 'console.log("Lift off!");', explain: 'After `second` becomes 0, the condition `0 >= 1` is `false`, so the loop ends and this line runs once.' },
    { code: 'for (let t = 1; t <= 3; t++) {', explain: 'A second, separate loop that counts **up** from 1 to 3. `t` stands for time in seconds.' },
    { code: '  console.log("After " + t + " seconds: " + (t * 150) + " metres high");', explain: 'Uses the counter in a **calculation**. The brackets make JavaScript work out `t * 150` first (150, then 300, then 450) before joining it into the text.' }
  ],
  mistakes: [
    {
      title: 'A semicolon straight after the brackets',
      wrong: `for (let i = 1; i <= 3; i++); {
  console.log("Star!");
}`,
      right: `for (let i = 1; i <= 3; i++) {
  console.log("Star!");
}`,
      why: 'The `;` after `)` ends the loop with an **empty** body. The loop counts to 3 doing nothing, then the `{ … }` block runs just **once**. It prints `Star!` one time instead of three. No semicolon before the opening `{`!'
    },
    {
      title: 'Commas instead of semicolons',
      wrong: `for (let i = 1, i <= 5, i++) {
  console.log(i);
}`,
      right: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
      why: 'The three parts must be separated by semicolons. With commas, JavaScript gets confused and shows a **SyntaxError** before anything runs.'
    },
    {
      title: 'Counting down with an "up" condition',
      wrong: `for (let i = 10; i <= 1; i--) {
  console.log(i);
}`,
      right: `for (let i = 10; i >= 1; i--) {
  console.log(i);
}`,
      why: 'At the start `i` is 10, and `10 <= 1` is `false`, so the loop never runs and nothing is printed. When counting down, the condition should be "keep going while `i` is still **big enough**": `i >= 1`.'
    },
    {
      title: 'Writing i + 2 instead of i += 2',
      wrong: `// ⚠ Do NOT run this — it never stops!
for (let i = 0; i <= 10; i + 2) {
  console.log(i);
}`,
      right: `for (let i = 0; i <= 10; i += 2) {
  console.log(i);
}`,
      why: '`i + 2` works out a number but **does not store it** anywhere, so `i` stays 0 for ever — an infinite loop. `i += 2` actually changes `i` (it means `i = i + 2`).'
    }
  ],
  teacher: {
    overview: 'The goal is fluency with the `for` line: start, condition, step, and the fixed order they run in. The big "aha" moments are (1) the step can be anything — down, by 2, by 5 — as long as it heads towards making the condition false, and (2) the counter is a usable number for calculations. Trace tables keep everything concrete.',
    script: [
      'Unplugged warm-up: do a rocket countdown together from 5. Ask: "Where did we start? When did we stop? How did the number change?" Write the answers as start / condition / step.',
      'Say: "A for loop writes those three answers on one line." Write `for (let second = 5; second >= 1; second--)` on paper and label each part with an arrow.',
      'Show the five-step order (start, check, body, step, repeat). Act it out: one student is the counter and holds up fingers; the other reads the condition aloud before each turn.',
      'Run the example. Then ask them to predict what happens if you change `second >= 1` to `second >= 3` (prints 5, 4, 3 only). Run to check.',
      'Show counting in steps: change the second loop to `t += 2` and `t <= 9`. Ask them to predict the times printed (1, 3, 5, 7, 9) before running.',
      'Fill in the trace table together on paper for a new loop, e.g. `for (let i = 2; i <= 8; i += 3)` (2, 5, 8 then 11 stops).',
      'Walk through the four mistakes. Run the semicolon one so they see `Star!` only once. Do not run the `i + 2` one — trace it instead and show `i` never changes.',
      'Practice questions (15–20 min), then the quiz. Finish by asking each student to write a countdown from 3 from memory.'
    ],
    questionsToAsk: [
      'What separates the three parts inside the `for` brackets? (Semicolons.)',
      'How would you count from 10 down to 1? (`for (let i = 10; i >= 1; i--)`.)',
      'What numbers does `for (let i = 0; i <= 10; i += 5)` give? (0, 5, 10.)',
      'In what order do the start, condition, body and step happen? (Start once; then condition, body, step, condition, body, step… until the condition is false.)',
      'Why does `i + 2` as a step cause an infinite loop? (It calculates a value but never stores it, so `i` never changes.)'
    ],
    watchFor: [
      'Pairing `--` with `<=` (or `++` with `>=`) — loops that never run or never stop.',
      'Off-by-one errors: `<` vs `<=`. Get them to trace the last turn every time.',
      'Forgetting brackets when using the counter in a calculation inside a string, e.g. thinking `"Total: " + i + 1` adds numbers (it joins text: "Total: 21" when i is 2).',
      'Putting a semicolon before the `{`.'
    ],
    explorerTips: 'Stick to counting up and down by 1 first, with the counter always printed so the pattern is visible. Use a number line drawn on paper and hop a finger along it for each step. Introduce `+= 2` only once counting by 1 feels easy. Lots of small "predict then run" rounds.',
    challengerTips: 'Ask for loops with unusual steps: count down by 3 from 20, count up in fives from 5 to 50, and predict how many turns each takes. Introduce `n *= 2` (doubling: 1, 2, 4, 8 …) and ask why it must not start at 0. Try the string-building practice question and challenge.'
  },
  explorer: {
    analogy: 'A `for` loop is like the instructions on a **board game card**:\n\n- "Put your counter on square **1**." *(start)*\n- "While you are on square **10 or less**…" *(condition)*\n- "…say the number out loud…" *(body)*\n- "…then move **one** square forward." *(step)*\n\nIf the card says "move **two** squares forward", you land on 1, 3, 5, 7, 9 — that is `i += 2`. If you start on square 10 and the card says "move **back** one", you are counting down — that is `i--`.'
  },
  challenger: {
    deeper: 'The step can be **any** change, as long as it moves the counter towards the condition becoming `false`. Here Noah climbs a 12-stair staircase **two at a time**, and each stair is 18 cm tall, so the counter is used for both the stair number and a height calculation. You could also double the counter with `n *= 2` (meaning `n = n * 2`) to get 1, 2, 4, 8, 16… — but that would never work if `n` started at 0. Can you see why? (0 × 2 is still 0, so it would never grow — an infinite loop!)',
    code: `for (let stair = 2; stair <= 12; stair += 2) {
  console.log("Stair " + stair + ": " + (stair * 18) + " cm up");
}`,
    output: `Stair 2: 36 cm up
Stair 4: 72 cm up
Stair 6: 108 cm up
Stair 8: 144 cm up
Stair 10: 180 cm up
Stair 12: 216 cm up`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line correctly starts a loop that counts from 1 to 10?',
      options: [
        'for (let i = 1, i <= 10, i++) {',
        'for (i = 1; i <= 10) {',
        'for let i = 1; i <= 10; i++ {',
        'for (let i = 1; i <= 10; i++) {'
      ],
      answer: 3,
      hints: ['Look for round brackets around all three parts.', 'The parts are separated by semicolons, and there must be three of them.'],
      solution: '`for (let i = 1; i <= 10; i++) {` has round brackets, all three parts (start, condition, step) and semicolons between them. The others use commas, miss the step, or miss the brackets.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What does this countdown print?',
      code: `for (let i = 3; i >= 1; i--) {
  console.log(i);
}
console.log("Go!");`,
      answer: '3\n2\n1\nGo!',
      hints: ['`i--` takes 1 away each turn.', 'When `i` is 0, is `0 >= 1` true?'],
      solution: '`i` goes 3, 2, 1, each printed on its own line. Then `i` becomes 0, `0 >= 1` is `false`, the loop ends and **Go!** is printed once.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the loop prints the even numbers 0, 2, 4, 6, 8, 10.',
      code: `for (let i = 0; i <= ___; i ___ 2) {
  console.log(i);
}`,
      blanks: [['10'], ['+=']],
      output: '0\n2\n4\n6\n8\n10',
      hints: ['What is the biggest number you want printed?', 'Which operator adds 2 to `i` and stores the result?'],
      solution: '`i <= 10` keeps going up to and including 10, and `i += 2` adds 2 each turn. So `i` is 0, 2, 4, 6, 8, 10, then 12 stops the loop.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'The counter is used in a calculation. What is printed?',
      code: `for (let i = 1; i <= 4; i++) {
  console.log(i * 5);
}`,
      answer: '5\n10\n15\n20',
      hints: ['Write a trace table with columns `i` and `i * 5`.'],
      solution: '`i` is 1, 2, 3, 4, so `i * 5` is **5, 10, 15, 20**, each on its own line. The counter itself is never printed — only the calculation.'
    },
    {
      id: 'p5', type: 'error',
      q: 'Zara wants three stars, one per line, but she only gets one. What is wrong?',
      code: `for (let i = 1; i <= 3; i++); {
  console.log("Star!");
}`,
      options: [
        'The condition should be `i < 3`.',
        '`console.log` cannot print the word Star.',
        'There is a semicolon after the `)`, so the loop has an empty body and the `{ … }` block runs only once afterwards.',
        'The counter should be called `star`, not `i`.'
      ],
      answer: 2,
      solutionCode: `for (let i = 1; i <= 3; i++) {
  console.log("Star!");
}`,
      output: 'Star!\nStar!\nStar!',
      hints: ['Look very carefully at the end of the first line.', 'What does a semicolon do to a statement?'],
      solution: 'The `;` after `)` ends the `for` statement with an empty body. The loop spins 3 times doing nothing, then the block runs once. Remove the semicolon so `{ … }` is the loop\'s body.'
    },
    {
      id: 'p6', type: 'code',
      q: 'A stopwatch beeps every 5 seconds. Use a `for` loop to print `5 seconds`, `10 seconds`, … up to `30 seconds`, each on its own line.',
      starter: '// Count from 5 to 30 in steps of 5\n',
      solutionCode: `for (let s = 5; s <= 30; s += 5) {
  console.log(s + " seconds");
}`,
      check: { output: '5 seconds\n10 seconds\n15 seconds\n20 seconds\n25 seconds\n30 seconds' },
      hints: ['Start at 5, not 1.', 'The step should be `s += 5`, and the condition should include 30.'],
      solution: '`for (let s = 5; s <= 30; s += 5)` gives 5, 10, 15, 20, 25, 30. Each turn prints the number joined with `" seconds"`.'
    },
    {
      id: 'p7', type: 'tf',
      q: 'True or false: as a loop step, `i++` and `i += 1` do exactly the same thing.',
      answer: true,
      hints: ['How much does each one add to `i`?'],
      solution: '**True.** Both add 1 to `i` and store the result. `i++` is just a shorter way to write it. For other step sizes you need `+=`, e.g. `i += 3`.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which loop counts **down** 5, 4, 3, 2, 1?',
      options: [
        'for (let i = 5; i >= 1; i--)',
        'for (let i = 1; i <= 5; i++)',
        'for (let i = 5; i <= 1; i--)',
        'for (let i = 5; i >= 1; i++)'
      ],
      answer: 0,
      hints: ['Counting down needs `--`.', 'The condition must be true at the start, when `i` is 5.'],
      solution: '`for (let i = 5; i >= 1; i--)` starts at 5, keeps going while `i` is 1 or more, and takes 1 away each turn. Option 3 never runs (5 <= 1 is false) and option 4 never stops (`i` grows).'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Print the numbers 1 to 5, each on its own line, using a `for` loop.',
      starter: 'for (let i = 1; i <= ___; i++) {\n  // print i here\n}\n',
      solutionCode: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
      check: { output: '1\n2\n3\n4\n5' },
      hints: ['Replace `___` with the last number you want.', 'Inside the braces write `console.log(i);`'],
      solution: 'The condition `i <= 5` lets `i` be 1, 2, 3, 4 and 5. `console.log(i);` inside the body prints the counter each turn.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'A loop can build up a string. What does this print?',
      code: `let line = "";

for (let i = 1; i <= 4; i++) {
  line = line + i;
}

console.log(line);`,
      answer: '1234',
      hints: ['`line` starts as empty text, not the number 0.', 'Text + number joins them together.'],
      solution: '`line` starts as `""` (text). Each turn joins the counter onto the end: `"1"`, `"12"`, `"123"`, `"1234"`. Because `line` is text, `+` **joins** rather than adds. The log is after the loop, so it prints once: **1234**.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Print the square numbers from 1 to 6 in this exact format: `1 x 1 = 1`, `2 x 2 = 4` … `6 x 6 = 36`.',
      starter: '',
      solutionCode: `for (let n = 1; n <= 6; n++) {
  console.log(n + " x " + n + " = " + (n * n));
}`,
      check: { output: '1 x 1 = 1\n2 x 2 = 4\n3 x 3 = 9\n4 x 4 = 16\n5 x 5 = 25\n6 x 6 = 36' },
      hints: ['One loop from 1 to 6 is enough.', 'Join the pieces with `+`, and put `(n * n)` in brackets so it is worked out as maths first.'],
      solution: 'Loop `n` from 1 to 6 and print `n + " x " + n + " = " + (n * n)`. The brackets matter: without them JavaScript would still multiply first here, but brackets make your intention clear and protect you from mistakes with `+`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Stepping stones.** Lina crosses a river on stones numbered with odd numbers only. Build one line of text that says `Stones: 1 3 5 7 9 11 13 15` and print it **once**. Use a `for` loop that counts in steps of 2 and adds each number onto the text.',
    starter: 'let line = "Stones:";\n\n// Loop here, adding " " + each stone number onto line\n\nconsole.log(line);\n',
    solutionCode: `let line = "Stones:";

for (let stone = 1; stone <= 15; stone += 2) {
  line = line + " " + stone;
}

console.log(line);`,
    check: { output: 'Stones: 1 3 5 7 9 11 13 15' },
    hints: [
      'Odd numbers start at 1 and go up by 2 each time.',
      'Inside the loop, update the text: `line = line + " " + stone;` (a space goes **before** each number).',
      'Keep the `console.log` **after** the loop so the line is printed only once, when it is finished.'
    ],
    solution: 'The loop `for (let stone = 1; stone <= 15; stone += 2)` gives 1, 3, 5 … 15. Each turn joins a space and the stone number onto `line`. Putting the space *before* each number means there is no extra space at the end. The finished text is printed once, after the loop.'
  },
  quiz: [
    {
      q: 'What separates the three parts inside a `for` loop\'s round brackets?',
      options: ['Commas', 'Full stops', 'Colons', 'Semicolons'],
      answer: 3,
      hint: 'It is the same symbol that ends most statements.',
      explain: 'The start, condition and step are separated by semicolons: `for (let i = 1; i <= 5; i++)`.'
    },
    {
      q: 'What does this print?',
      code: 'for (let i = 10; i >= 6; i -= 2) {\n  console.log(i);\n}',
      options: ['10, 9, 8, 7, 6 (one per line)', '10, 8, 6 (one per line)', '6, 8, 10 (one per line)', 'Nothing at all'],
      answer: 1,
      hint: '`i -= 2` takes 2 away each turn.',
      explain: '`i` goes 10, 8, 6 — all of them are `>= 6`. Then `i` becomes 4 and the loop stops.'
    },
    {
      q: 'Which part of a `for` loop runs only **once**?',
      options: ['The start', 'The condition', 'The body', 'The step'],
      answer: 0,
      hint: 'You only create the counter one time.',
      explain: 'The start (e.g. `let i = 1`) runs once. The condition, body and step run again on every turn.'
    },
    {
      q: 'How many times does this loop run its body?',
      code: 'for (let i = 0; i < 4; i++) {\n  console.log("Hop");\n}',
      options: ['3', '5', '4', '0'],
      answer: 2,
      hint: 'List the values of `i`: 0, 1, …',
      explain: '`i` is 0, 1, 2 and 3 — four turns. When `i` is 4, `4 < 4` is false. Starting at 0 with `<` is a very common way to repeat exactly 4 times.'
    },
    {
      q: 'Why does `for (let i = 0; i <= 10; i + 2)` never stop?',
      options: [
        'Because 10 is too big for a loop',
        'Because `i + 2` does not change `i` — it should be `i += 2`',
        'Because loops cannot start at 0',
        'Because `<=` is not allowed in loops'
      ],
      answer: 1,
      hint: 'Does `i + 2` store its answer anywhere?',
      explain: '`i + 2` calculates a number but throws it away, so `i` stays 0 and `0 <= 10` is always true. `i += 2` stores the new value.'
    }
  ],
  flashcards: [
    { front: 'The shape of a `for` loop?', back: '`for (start; condition; step) { body }` — e.g. `for (let i = 1; i <= 5; i++) { … }`' },
    { front: 'How do you count down from 10 to 1?', back: '`for (let i = 10; i >= 1; i--)`' },
    { front: 'How do you count in steps of 2?', back: 'Use `i += 2` as the step, e.g. `for (let i = 0; i <= 10; i += 2)`.' },
    { front: 'What is an off-by-one error?', back: 'A loop that runs one time too many or too few — often from mixing up `<` and `<=`.' },
    { front: 'Order a `for` loop runs in?', back: 'Start once → check condition → body → step → check again… until the condition is false.' }
  ],
  summary: [
    'A **`for` loop** puts the start, condition and step on one line: `for (let i = 1; i <= 5; i++) { … }`.',
    'Order: start (once) → check → body → step → check again… The loop stops when the condition is `false`.',
    'Count **up** with `++`, **down** with `--`, and in **bigger jumps** with `+= 2`, `-= 3`, etc.',
    'The counter is a real number — use it in **calculations** like `i * 150`.',
    'Watch out for semicolons after `)`, commas instead of semicolons, and conditions that do not match the step direction.'
  ]
});
