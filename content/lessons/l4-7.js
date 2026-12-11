JSA.lesson({
  id: 'l4-7',
  title: 'Nested Loops',
  objectives: [
    'Explain how a loop inside a loop works: the inner loop runs all the way through for every turn of the outer loop.',
    'Work out how many times the inner body runs (outer turns × inner turns).',
    'Use nested loops to build grids and patterns, printing one finished row at a time.',
    'Trace a nested loop with a row/column table.'
  ],
  explanation: [
    'The body of a loop can contain any code you like — including **another loop**. A loop inside a loop is called a **nested loop**. The one on the outside is the **outer loop**; the one inside it is the **inner loop**.',
    'Here is the golden rule: **for every single turn of the outer loop, the inner loop runs all the way through**, from its start to its end. Then the outer loop takes one step, and the inner loop starts all over again from the beginning.',
    'Think of a clock. The minute hand goes all the way round (60 minutes) for **every one** step of the hour hand. The hour hand is the outer loop; the minute hand is the inner loop.',
    'Nested loops are perfect for **grids** — anything with **rows** and **columns**: cinema seats, a chocolate bar, a chessboard, a times-table square. The outer loop usually handles the **rows**, and the inner loop handles the **columns** (the items across each row).',
    'How many times does the inner body run? Multiply! If the outer loop runs 3 times and the inner loop runs 4 times each time, the inner body runs **3 × 4 = 12** times.',
    'Each `console.log` prints on a **new line**. So to print a whole row on one line, we use a pattern:\n- In the outer loop, start an empty row: `let line = "";`\n- In the inner loop, add pieces to it: `line = line + "*";`\n- After the inner loop finishes (but still inside the outer loop), print the finished row: `console.log(line);`',
    'The inner loop can use the outer loop\'s counter. If the inner condition is `col <= row`, row 1 gets 1 item, row 2 gets 2 items, and so on — that makes **triangle** patterns.',
    'Give the two counters **different, meaningful names** like `row` and `col` (short for column). It makes the code much easier to read and avoids mix-ups.'
  ],
  keyTerms: [
    { term: 'nested loop', meaning: 'A loop written inside the body of another loop.' },
    { term: 'outer loop', meaning: 'The loop on the outside. Each of its turns runs the whole inner loop once.' },
    { term: 'inner loop', meaning: 'The loop on the inside. It runs all the way through for every turn of the outer loop.' },
    { term: 'row', meaning: 'A line of items going **across**, from left to right.' },
    { term: 'column', meaning: 'A line of items going **down**, from top to bottom. Often shortened to `col` in code.' },
    { term: 'grid', meaning: 'Items arranged in rows and columns, like a chessboard or a cinema seating plan.' }
  ],
  realLife: {
    emoji: '🗓️',
    title: 'The school timetable',
    text: 'Your school week is a nested loop. The **outer loop** goes through the days: Monday, Tuesday, Wednesday, Thursday, Friday. For **each** day, the **inner loop** goes through every lesson period: 1, 2, 3, 4, 5, 6. You do all six periods on Monday before Tuesday even starts — and then periods 1 to 6 start all over again. 5 days × 6 periods = 30 lessons a week. That is exactly how nested loops count: outer turns × inner turns.'
  },
  visual: [
    {
      type: 'table',
      caption: 'The cinema seat plan the example prints — rows go across, columns go down',
      headers: ['', 'seat 1', 'seat 2', 'seat 3', 'seat 4'],
      rows: [
        ['row A', 'A1', 'A2', 'A3', 'A4'],
        ['row B', 'B1', 'B2', 'B3', 'B4'],
        ['row C', 'C1', 'C2', 'C3', 'C4']
      ]
    },
    {
      type: 'table',
      caption: 'Row/column trace for the first two rows (the third row works the same way)',
      headers: ['row', 'seat', 'line after this turn', 'printed?'],
      rows: [
        ['0 (A)', '1', '[A1]', 'no'],
        ['0 (A)', '2', '[A1][A2]', 'no'],
        ['0 (A)', '3', '[A1][A2][A3]', 'no'],
        ['0 (A)', '4', '[A1][A2][A3][A4]', 'yes — inner loop finished, print the row'],
        ['1 (B)', '1', '[B1]  (line was reset to "")', 'no'],
        ['1 (B)', '2', '[B1][B2]', 'no'],
        ['1 (B)', '3', '[B1][B2][B3]', 'no'],
        ['1 (B)', '4', '[B1][B2][B3][B4]', 'yes — print the row']
      ]
    },
    {
      type: 'steps',
      caption: 'The order a nested loop runs in',
      items: [
        { title: 'Outer turn 1', text: 'Start row A. The inner loop runs seats 1, 2, 3, 4 — all of them. Print the row.' },
        { title: 'Outer turn 2', text: 'Start row B. The inner loop starts again from seat 1 and runs to 4. Print the row.' },
        { title: 'Outer turn 3', text: 'Start row C. Inner loop: seats 1 to 4 again. Print the row.' },
        { title: 'Finished', text: 'The outer condition is now false. The inner body ran 3 × 4 = 12 times in total.' }
      ]
    }
  ],
  syntax: {
    code: 'for (let row = 1; row <= rows; row++) {       // outer loop: once per row\n  let line = "";                             // start an empty row\n  for (let col = 1; col <= cols; col++) {    // inner loop: once per column\n    line = line + "*";                       // add one item to the row\n  }\n  console.log(line);                         // print the finished row\n}',
    notes: [
      'The inner loop sits completely **inside** the outer loop\'s curly braces.',
      'Use different counter names, e.g. `row` and `col`.',
      'Reset `let line = "";` **inside** the outer loop, so every row starts empty.',
      'Print the row **after** the inner loop, but **before** the outer loop\'s closing `}`.',
      'Indent each loop level by 2 more spaces so you can see what is inside what.'
    ]
  },
  example: {
    title: 'Cinema seat plan',
    code: `const rowLetters = "ABC";
let seats = 0;

for (let row = 0; row < rowLetters.length; row++) {
  let line = "";
  for (let seat = 1; seat <= 4; seat++) {
    line = line + "[" + rowLetters[row] + seat + "]";
    seats++;
  }
  console.log(line);
}

console.log(seats + " seats ready for the film!");`,
    output: `[A1][A2][A3][A4]
[B1][B2][B3][B4]
[C1][C2][C3][C4]
12 seats ready for the film!`
  },
  lineByLine: [
    { code: 'const rowLetters = "ABC";', explain: 'The row names. `rowLetters[0]` is `"A"`, `rowLetters[1]` is `"B"`, `rowLetters[2]` is `"C"`.' },
    { code: 'for (let row = 0; row < rowLetters.length; row++) {', explain: 'The **outer loop**: one turn per row. `row` goes 0, 1, 2 because the string has 3 letters.' },
    { code: '  let line = "";', explain: 'Inside the outer loop, so each new row starts with an **empty** line.' },
    { code: '  for (let seat = 1; seat <= 4; seat++) {', explain: 'The **inner loop**: one turn per seat. It runs 1, 2, 3, 4 — in **every** row.' },
    { code: '    line = line + "[" + rowLetters[row] + seat + "]";', explain: 'Add one seat label to the row, like `[A1]`. It uses **both** counters: the outer one for the letter, the inner one for the number.' },
    { code: '    seats++;', explain: 'Count every seat. This line runs 3 × 4 = 12 times.' },
    { code: '  console.log(line);', explain: 'After the inner loop has finished the row, print it. This runs once per row — 3 times.' },
    { code: 'console.log(seats + " seats ready for the film!");', explain: 'After **both** loops have finished, print the total once.' }
  ],
  mistakes: [
    {
      title: 'Starting the line outside the outer loop',
      wrong: `let line = "";
for (let row = 1; row <= 3; row++) {
  for (let col = 1; col <= 2; col++) {
    line = line + "*";
  }
  console.log(line);
}`,
      right: `for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = 1; col <= 2; col++) {
    line = line + "*";
  }
  console.log(line);
}`,
      why: 'If `line` is created only once, it is never emptied. Each row keeps the old stars and adds more: `**`, `****`, `******`. Create `let line = "";` inside the outer loop so every row starts fresh.'
    },
    {
      title: 'Printing inside the inner loop',
      wrong: `for (let row = 1; row <= 2; row++) {
  let line = "";
  for (let col = 1; col <= 3; col++) {
    line = line + "*";
    console.log(line);
  }
}`,
      right: `for (let row = 1; row <= 2; row++) {
  let line = "";
  for (let col = 1; col <= 3; col++) {
    line = line + "*";
  }
  console.log(line);
}`,
      why: 'Inside the inner loop, `console.log` runs after **every** star, printing half-built rows: `*`, `**`, `***`, `*`, `**`, `***`. Move it below the inner loop\'s `}` so it prints each row once, when it is finished.'
    },
    {
      title: 'Stepping the wrong counter in the inner loop',
      wrong: `// ⚠ Do NOT run this — it never stops!
for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = 1; col <= 4; row++) {
    line = line + "*";
  }
  console.log(line);
}`,
      right: `for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = 1; col <= 4; col++) {
    line = line + "*";
  }
  console.log(line);
}`,
      why: 'The inner loop checks `col` but adds 1 to `row`. `col` stays 1 for ever, so `col <= 4` is always true — an infinite loop. Check that each loop\'s start, condition and step all use the **same** counter.'
    }
  ],
  teacher: {
    overview: 'The big idea is the **golden rule**: the inner loop runs completely for every single turn of the outer loop. Once students see that, counting (outer × inner) and grids follow naturally. The practical skill is the "build a line, print it after the inner loop" pattern, which unlocks all the star and grid patterns.',
    script: [
      'Unplugged: draw a 3 × 4 grid of squares on paper (a chocolate bar). Ask a student to "eat" (tick) every square, row by row, saying "row 1, square 1… row 1, square 2…". Ask: "How many squares altogether?" (12 = 3 × 4.)',
      'Say: "Going along a row is the inner loop. Moving down to the next row is the outer loop. The inner loop finishes the whole row before the outer loop moves on."',
      'Show the clock analogy: the minute hand goes all the way round for every one step of the hour hand.',
      'Run the cinema example. Ask them to predict how many times `seats++` runs before you run it (12).',
      'Fill in the row/column trace table on paper together for the first row. Point out where `line` is reset and where it is printed.',
      'Live-edit: change 4 seats to 6 and add "D" to the letters. Ask them to predict the output first.',
      'Show the triangle trick: change the inner condition to `seat <= row + 1`. Let them work out why each row gets longer.',
      'Show the three mistakes, running the first two so they can see the strange output. Then practice questions and the quiz.'
    ],
    questionsToAsk: [
      'If the outer loop runs 4 times and the inner loop runs 5 times, how many times does the inner body run? (20.)',
      'Which loop usually handles the rows, and which the columns? (Outer = rows, inner = columns.)',
      'Why must `let line = "";` be inside the outer loop? (So every row starts empty.)',
      'Where should `console.log(line)` go? (After the inner loop, inside the outer loop.)',
      'What does an inner condition like `col <= row` do? (Each row gets as many items as its row number — a triangle.)'
    ],
    watchFor: [
      'Thinking both loops step together (1-1, 2-2, 3-3) instead of the inner loop finishing first (1-1, 1-2, 1-3, 2-1…).',
      'Putting `console.log` inside the inner loop and getting one star per line.',
      'Forgetting to reset the line for each row.',
      'Typing `row++` in the inner loop by accident (infinite loop).',
      'Losing track of braces — insist on tidy indentation.'
    ],
    explorerTips: 'Use grid paper and coloured pencils: colour each square as the inner loop "visits" it. Keep grids tiny (2 × 3) and always print the counters (`row + "-" + col`) before moving to patterns. The clock and the timetable are great analogies to repeat.',
    challengerTips: 'Ask them to predict the total runs of triangle loops (1 + 2 + … + n). Explore patterns: upside-down triangles, hollow squares, checkerboards with `(row + col) % 2`. Discuss what `break` does inside the inner loop (it only leaves the inner loop; the outer loop carries on).'
  },
  explorer: {
    analogy: 'Think of **planting seeds in a vegetable patch** with 2 rows and 3 holes in each row.\n\n- **Outer loop:** walk to the next row.\n- **Inner loop:** in that row, drop a seed in hole 1, hole 2, hole 3.\n\nYou finish **all** the holes in row 1 before you walk to row 2. Then you start again at hole 1. Seeds planted: 2 rows × 3 holes = **6**. The inner loop is your hand dropping seeds; the outer loop is your feet moving to the next row.'
  },
  challenger: {
    deeper: 'When the inner loop\'s condition uses the outer counter (`n <= row`), each row has a different length, so you get triangles. The total number of inner turns is then 1 + 2 + 3 + 4 = 10 instead of a simple multiplication. One more detail: `break` inside the inner loop only leaves the **inner** loop — the outer loop carries on with its next turn. And `continue` in the inner loop skips just one inner turn.',
    code: `let total = 0;

for (let row = 1; row <= 4; row++) {
  let line = "";
  for (let n = 1; n <= row; n++) {
    line = line + n;
    total++;
  }
  console.log(line);
}

console.log("Inner turns: " + total);`,
    output: `1
12
123
1234
Inner turns: 10`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'An outer loop runs **3** times. Inside it, an inner loop runs **5** times. How many times does the inner loop\'s body run altogether?',
      options: ['8', '5', '15', '3'],
      answer: 2,
      hints: ['The inner loop runs all the way through for **every** outer turn.', '5 + 5 + 5 = ?'],
      solution: 'The inner loop runs 5 times for each of the 3 outer turns: 3 × 5 = **15**.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What does this print?',
      code: `for (let a = 1; a <= 2; a++) {
  for (let b = 1; b <= 3; b++) {
    console.log(a + "-" + b);
  }
}`,
      answer: '1-1\n1-2\n1-3\n2-1\n2-2\n2-3',
      hints: ['While `a` is 1, `b` runs through 1, 2, 3.', 'Then `a` becomes 2 and `b` starts again from 1.'],
      solution: 'For `a` = 1, the inner loop prints 1-1, 1-2, 1-3. Then `a` = 2 and the inner loop starts again: 2-1, 2-2, 2-3. Six lines in total (2 × 3).'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: in a nested loop, the inner loop runs all the way through for every single turn of the outer loop.',
      answer: true,
      hints: ['Think about the minute hand and the hour hand.'],
      solution: '**True.** That is the golden rule of nested loops. The inner loop starts again from its beginning on every outer turn.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks to print a rectangle of stars that is 3 rows tall and 5 stars wide.',
      code: `for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = 1; col <= ___; col++) {
    line = line + "*";
  }
  ___(line);
}`,
      blanks: [['5'], ['console.log']],
      output: '*****\n*****\n*****',
      hints: ['How many stars wide is each row?', 'Which command prints the finished row?'],
      solution: 'The inner loop runs 5 times to build `*****`. Then `console.log(line)` prints the row. The outer loop repeats this 3 times.'
    },
    {
      id: 'p5', type: 'error',
      q: 'Mei wants to draw a chocolate bar with 3 rows of 4 squares, `[][][][]` on each row. Instead the rows keep getting longer. What is wrong?',
      code: `let line = "";

for (let row = 1; row <= 3; row++) {
  for (let col = 1; col <= 4; col++) {
    line = line + "[]";
  }
  console.log(line);
}`,
      options: [
        'The inner loop should count to 3.',
        '`console.log` should be inside the inner loop.',
        '`"[]"` is not a valid string.',
        '`let line = "";` is outside the outer loop, so the line is never emptied. It should be the first line inside the outer loop.'
      ],
      answer: 3,
      solutionCode: `for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = 1; col <= 4; col++) {
    line = line + "[]";
  }
  console.log(line);
}`,
      output: '[][][][]\n[][][][]\n[][][][]',
      hints: ['How many times is `line` set back to `""`?', 'Where should each new row get a fresh, empty line?'],
      solution: 'The line is created once and keeps growing: 4 squares, then 8, then 12. Moving `let line = "";` inside the outer loop resets it for every row, so each row has exactly 4 squares.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Print this small **times-table square**, with one space between the numbers (and no space at the start or end of a row):\n`1 2 3`\n`2 4 6`\n`3 6 9`',
      starter: 'for (let row = 1; row <= 3; row++) {\n  let line = "";\n  for (let col = 1; col <= 3; col++) {\n    // add a space first, but only if this is not the first number in the row\n    // then add row * col\n  }\n  console.log(line);\n}\n',
      solutionCode: `for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = 1; col <= 3; col++) {
    if (col > 1) {
      line = line + " ";
    }
    line = line + (row * col);
  }
  console.log(line);
}`,
      check: { output: '1 2 3\n2 4 6\n3 6 9' },
      hints: ['Each number is `row * col`.', 'Only add a space when `col > 1`, so the row does not start with a space.', 'Put `(row * col)` in brackets so it is worked out before joining.'],
      solution: 'The outer loop picks the row (1, 2, 3); the inner loop goes across the columns. Each cell is `row * col`. The `if (col > 1)` adds a space **between** numbers but not before the first one.'
    },
    {
      id: 'p7', type: 'predict',
      q: 'The inner loop uses the outer counter. What shape is printed?',
      code: `for (let row = 1; row <= 4; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line = line + "*";
  }
  console.log(line);
}`,
      answer: '*\n**\n***\n****',
      hints: ['On row 1, how many times can the inner loop run if `col <= row`?', 'Each row gets one more star than the one before.'],
      solution: 'The inner loop runs `row` times: 1 star, then 2, then 3, then 4. That makes a **triangle**.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'When drawing a grid with nested loops, what does the **outer** loop usually handle?',
      options: ['The rows', 'The colours', 'The columns in each row', 'The final message'],
      answer: 0,
      hints: ['Think about the vegetable patch: what do your feet do?'],
      solution: 'The outer loop moves from row to row. The inner loop goes across the items (columns) in each row.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `for (let row = 1; row <= 2; row++) {
  let line = "";
  for (let col = 1; col <= 3; col++) {
    line = line + "🙂";
  }
  console.log(line);
}`,
      answer: '🙂🙂🙂\n🙂🙂🙂',
      hints: ['How many faces go on each row?', 'How many rows are there?'],
      solution: 'The inner loop adds 3 faces to each row, and the outer loop makes 2 rows: two lines of **🙂🙂🙂**.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Careful — the inner loop is a different length each time. What number is printed?',
      code: `let count = 0;

for (let row = 1; row <= 5; row++) {
  for (let col = 1; col <= row; col++) {
    count++;
  }
}

console.log(count);`,
      options: ['25', '15', '5', '10'],
      answer: 1,
      hints: ['It is not 5 × 5, because the inner loop runs `row` times.', 'Add up 1 + 2 + 3 + 4 + 5.'],
      solution: 'The inner loop runs 1, 2, 3, 4 and 5 times on the five rows. 1 + 2 + 3 + 4 + 5 = **15**.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Print an **upside-down** staircase of `#` symbols, 4 rows tall:\n`####`\n`###`\n`##`\n`#`',
      starter: '',
      solutionCode: `for (let row = 4; row >= 1; row--) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line = line + "#";
  }
  console.log(line);
}`,
      check: { output: '####\n###\n##\n#' },
      hints: ['The first row has 4 symbols and each row has one fewer.', 'Try making the outer loop count **down** from 4 to 1, and the inner loop run `row` times.'],
      solution: 'Count the outer loop down: `row` = 4, 3, 2, 1. The inner loop adds `row` symbols, so the rows have 4, 3, 2 and 1. (Another way: count `row` up from 1 to 4 and make the inner loop run `5 - row` times.)'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Draughts board.** Print a 4-row, 6-column board where the squares alternate between `#` and `.`, and each row starts with the opposite symbol to the row above:\n`#.#.#.`\n`.#.#.#`\n`#.#.#.`\n`.#.#.#`',
    starter: 'for (let row = 0; row < 4; row++) {\n  let line = "";\n  // inner loop for the 6 columns here\n  console.log(line);\n}\n',
    solutionCode: `for (let row = 0; row < 4; row++) {
  let line = "";
  for (let col = 0; col < 6; col++) {
    if ((row + col) % 2 === 0) {
      line = line + "#";
    } else {
      line = line + ".";
    }
  }
  console.log(line);
}`,
    check: { output: '#.#.#.\n.#.#.#\n#.#.#.\n.#.#.#' },
    hints: [
      'Count rows and columns from 0. Look at the top-left square: row 0, col 0 is `#`.',
      'Try adding `row + col` for a few squares. What do all the `#` squares have in common?',
      'If `(row + col) % 2 === 0` (an even total), add `#`; otherwise add `.`.'
    ],
    solution: 'Every `#` square has an **even** `row + col` (0+0, 0+2, 1+1 …) and every `.` square has an odd one. So inside the inner loop, `(row + col) % 2 === 0` decides which symbol to add. Because the row number is part of the sum, each new row automatically starts with the opposite symbol.'
  },
  quiz: [
    {
      q: 'What is a **nested loop**?',
      options: [
        'A loop that never ends',
        'Two loops written one after the other',
        'A loop inside the body of another loop',
        'A loop that counts backwards'
      ],
      answer: 2,
      hint: 'Think of a bird\'s nest — something sitting inside something else.',
      explain: 'A nested loop is a loop placed inside another loop\'s body. The inner loop runs completely for each outer turn.'
    },
    {
      q: 'How many times does `"Hi"` get printed?',
      code: 'for (let x = 1; x <= 4; x++) {\n  for (let y = 1; y <= 2; y++) {\n    console.log("Hi");\n  }\n}',
      options: ['6', '8', '4', '2'],
      answer: 1,
      hint: 'Outer turns × inner turns.',
      explain: 'The inner loop runs 2 times for each of the 4 outer turns: 4 × 2 = 8.'
    },
    {
      q: 'In the "build a line" pattern, where should `console.log(line)` go?',
      options: [
        'After the inner loop, but still inside the outer loop',
        'Inside the inner loop',
        'Before the outer loop',
        'After both loops have finished'
      ],
      answer: 0,
      hint: 'You want to print each row once, when it is complete.',
      explain: 'After the inner loop has built the row, print it — but still inside the outer loop, so it happens once per row.'
    },
    {
      q: 'What is printed **first**?',
      code: 'for (let r = 1; r <= 3; r++) {\n  for (let c = 1; c <= 3; c++) {\n    console.log(r + "," + c);\n  }\n}',
      options: ['1,1 then 2,2 then 3,3', '3,3 then 2,2 then 1,1', '1,1 then 2,1 then 3,1', '1,1 then 1,2 then 1,3'],
      answer: 3,
      hint: 'The inner loop finishes its whole run before `r` changes.',
      explain: 'While `r` is 1, `c` runs 1, 2, 3, so the first three lines are 1,1 then 1,2 then 1,3.'
    },
    {
      q: 'What happens if you use `break` inside the **inner** loop?',
      options: [
        'Both loops stop completely',
        'Only the inner loop stops; the outer loop carries on with its next turn',
        'The program crashes',
        'Nothing — `break` does not work in nested loops'
      ],
      answer: 1,
      hint: '`break` leaves the loop it is directly inside.',
      explain: '`break` only leaves the loop it is in — the inner one. The outer loop continues and will start the inner loop again on its next turn.'
    }
  ],
  flashcards: [
    { front: 'The golden rule of nested loops?', back: 'The inner loop runs all the way through for every single turn of the outer loop.' },
    { front: 'How many times does the inner body run?', back: 'Outer turns × inner turns (e.g. 3 × 4 = 12), when the inner loop has a fixed length.' },
    { front: 'The "build a line" pattern?', back: '`let line = "";` in the outer loop → add pieces in the inner loop → `console.log(line);` after the inner loop.' },
    { front: 'How do you make a triangle pattern?', back: 'Make the inner condition use the outer counter, e.g. `col <= row`.' },
    { front: 'Does `break` in the inner loop stop the outer loop?', back: 'No — it only leaves the inner loop.' }
  ],
  summary: [
    'A **nested loop** is a loop inside another loop: the **outer** loop and the **inner** loop.',
    'For every turn of the outer loop, the inner loop runs **all the way through**.',
    'Total inner turns = outer turns × inner turns (for fixed-length inner loops).',
    'For grids, the outer loop does the **rows** and the inner loop does the **columns**; build each row in a string and print it after the inner loop.',
    'If the inner loop uses the outer counter (`col <= row`), each row can be a different length — perfect for triangles.'
  ]
});
