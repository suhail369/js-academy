JSA.project({
  id: 'l4-p',
  title: 'Times Table Trainer',
  emoji: '✖️',
  difficulty: 'Intermediate',
  story: 'Priya\'s little brother Noah has a times-table test next week, and he is worried. Priya has an idea: "Let\'s build a Times Table Trainer!" Your mission is to write a program that prints any times table, a full 1–10 grid, a secret pattern hidden in the multiples, some surprising statistics — and even a quiz question that it answers by itself.',
  objective: 'Build a console program that uses `for` loops, nested loops, counters, running totals, string building and `break` to turn one chosen number into a complete times-table training sheet. Changing one variable (`table`) should change the whole sheet.',
  concepts: ['for loops', 'nested loops', 'counters and running totals', 'building strings in a loop', 'if / else inside loops', 'the remainder operator %', 'break'],
  requirements: [
    'The program must use a `const table` variable, and every part must use it, so changing it to another number (e.g. 6) changes the whole sheet.',
    'Part 1 must print the chosen times table from 1 to 10 in the form `7 x 3 = 21`, one line each.',
    'Part 2 must print a full 10 × 10 times-table grid using nested loops, with the numbers lined up in neat columns (each number takes 3 characters, with one space between columns).',
    'Part 3 must print a 10 × 10 "multiples map" of the numbers 1 to 100, showing `#` for multiples of the chosen table and `.` for every other number.',
    'Part 4 must use counters and a running total to print: how many answers in the chosen table are even, the total of the chosen table, how many of the 100 grid answers are even, and how many times 12 appears in the grid.',
    'Part 5 must use a loop with `break` to find and print the answer in the chosen table that is between 50 and 60.',
    'The output must match the solution exactly for `table = 7`, including the headings and blank lines between parts.'
  ],
  steps: [
    {
      title: 'Step 1 — Choose your table and print it',
      text: 'Create `const table = 7;`. Print a heading, then use a `for` loop from 1 to 10. Each turn prints one line. Put `(table * i)` in brackets so the multiplication happens before the joining.',
      code: `const table = 7;

console.log("=== The " + table + " times table ===");
for (let i = 1; i <= 10; i++) {
  console.log(table + " x " + i + " = " + (table * i));
}`
    },
    {
      title: 'Step 2 — Build the grid with nested loops',
      text: 'The outer loop handles the rows (1 to 10); the inner loop handles the columns (1 to 10). Each answer is `row * col`. Start each row with `let line = "";`, add the cells in the inner loop, and print the row after the inner loop. Print `console.log("");` first to leave a blank line between parts.',
      code: `console.log("");
console.log("=== Times table grid ===");
for (let row = 1; row <= 10; row++) {
  let line = "";
  for (let col = 1; col <= 10; col++) {
    let answer = row * col;
    // Step 3 will make this cell line up neatly
    line = line + answer;
  }
  console.log(line);
}`
    },
    {
      title: 'Step 3 — Line the columns up',
      text: 'Without padding the grid looks messy, because 7 has one digit but 70 has two. Make every cell 3 characters wide: add two spaces in front of 1-digit numbers and one space in front of 2-digit numbers (100 needs none). Then add a single space **between** cells — but not before the first one — so no row ends with a stray space.',
      code: `    let cell = "" + answer;
    if (answer < 10) {
      cell = "  " + cell;
    } else if (answer < 100) {
      cell = " " + cell;
    }
    if (col > 1) {
      line = line + " ";
    }
    line = line + cell;`
    },
    {
      title: 'Step 4 — Draw the multiples map',
      text: 'Another nested loop, 10 rows by 10 columns, but this time each cell stands for one of the numbers 1 to 100. The number in row `row`, column `col` is `(row - 1) * 10 + col`. If it divides exactly by `table` (`number % table === 0`), add `#`; otherwise add `.`. Look closely at the result — the multiples make diagonal stripes!',
      code: `let number = (row - 1) * 10 + col;
if (number % table === 0) {
  line = line + "#";
} else {
  line = line + ".";
}`
    },
    {
      title: 'Step 5 — Count and add up for the statistics',
      text: 'Create your counters and running total **before** the loops, starting at 0. Loop through the chosen table, adding each answer to the total and counting the even ones (`answer % 2 === 0`). Then use nested loops over the whole grid to count the even answers and how many times the answer is exactly 12. Print the results **after** the loops.',
      code: `let evenInTable = 0;
let tableTotal = 0;
for (let i = 1; i <= 10; i++) {
  let answer = table * i;
  tableTotal = tableTotal + answer;
  if (answer % 2 === 0) {
    evenInTable++;
  }
}`
    },
    {
      title: 'Step 6 — Quiz time with break',
      text: 'Print the quiz question. Then loop through the chosen table: as soon as you find an answer that is more than 50 **and** less than 60, print it with its multiplication and `break` — there is no need to check the rest. Finish with a friendly message after the loop.',
      code: `for (let i = 1; i <= 10; i++) {
  let answer = table * i;
  if (answer > 50 && answer < 60) {
    console.log("Answer: " + answer + " (" + table + " x " + i + ")");
    break;
  }
}
console.log("Training complete. Well done!");`
    },
    {
      title: 'Step 7 — Test it with a different table',
      text: 'Run your finished program and compare it with the expected output. Then change `table` to 6 or 9. Does every part change correctly? If you typed a 7 anywhere instead of using `table`, this test will catch it! (For some tables, like 2, there is no answer between 50 and 60 — think about what your quiz should do then.)'
    }
  ],
  starter: {
    html: '',
    css: '',
    js: `// ===== Times Table Trainer =====
const table = 7;

// ----- Part 1: the chosen times table -----
console.log("=== The " + table + " times table ===");
// TODO: loop i from 1 to 10 and print lines like 7 x 3 = 21


// ----- Part 2: the full 1 to 10 grid -----
console.log("");
console.log("=== Times table grid ===");
// TODO: outer loop for rows 1 to 10
//   TODO: start an empty line
//   TODO: inner loop for columns 1 to 10
//     TODO: work out row * col, pad it to 3 characters, add a space between cells
//   TODO: print the finished line


// ----- Part 3: a pattern - the multiples map -----
console.log("");
console.log("=== Multiples of " + table + " map (1 to 100) ===");
// TODO: 10 rows x 10 columns. The number is (row - 1) * 10 + col
// TODO: add "#" if it is a multiple of table, otherwise "."


// ----- Part 4: statistics -----
console.log("");
console.log("=== Statistics ===");
// TODO: count the even answers in the chosen table and add them all up
// TODO: count the even answers in the whole grid, and how many answers are exactly 12


// ----- Part 5: quiz time -----
console.log("");
console.log("=== Quiz time ===");
console.log("Which answer in the " + table + " times table is between 50 and 60?");
// TODO: loop through the table, print the first answer between 50 and 60, then break

console.log("Training complete. Well done!");`
  },
  hints: [
    'Get one part working before you start the next. Run your code after every part and compare with the expected output.',
    'For `table * i` inside a message, use brackets: `"= " + (table * i)`. It keeps the maths separate from the joining.',
    'In nested loops, `let line = "";` goes **inside** the outer loop (so each row starts empty) and `console.log(line);` goes **after** the inner loop.',
    'To pad a number to 3 characters: if it is less than 10 add two spaces in front; else if it is less than 100 add one space.',
    'Counters and totals start at 0 and are created **before** the loop. Print them **after** the loop.',
    'An answer is even when `answer % 2 === 0`. A number is a multiple of `table` when `number % table === 0`.'
  ],
  solution: {
    html: '',
    css: '',
    js: `// ===== Times Table Trainer =====
const table = 7;

// ----- Part 1: the chosen times table -----
console.log("=== The " + table + " times table ===");
for (let i = 1; i <= 10; i++) {
  console.log(table + " x " + i + " = " + (table * i));
}

// ----- Part 2: the full 1 to 10 grid -----
console.log("");
console.log("=== Times table grid ===");
for (let row = 1; row <= 10; row++) {
  let line = "";
  for (let col = 1; col <= 10; col++) {
    let answer = row * col;
    let cell = "" + answer;
    if (answer < 10) {
      cell = "  " + cell;
    } else if (answer < 100) {
      cell = " " + cell;
    }
    if (col > 1) {
      line = line + " ";
    }
    line = line + cell;
  }
  console.log(line);
}

// ----- Part 3: a pattern - the multiples map -----
console.log("");
console.log("=== Multiples of " + table + " map (1 to 100) ===");
for (let row = 1; row <= 10; row++) {
  let line = "";
  for (let col = 1; col <= 10; col++) {
    let number = (row - 1) * 10 + col;
    if (number % table === 0) {
      line = line + "#";
    } else {
      line = line + ".";
    }
  }
  console.log(line);
}

// ----- Part 4: statistics -----
console.log("");
console.log("=== Statistics ===");
let evenInTable = 0;
let tableTotal = 0;
for (let i = 1; i <= 10; i++) {
  let answer = table * i;
  tableTotal = tableTotal + answer;
  if (answer % 2 === 0) {
    evenInTable++;
  }
}
console.log("Even answers in the " + table + " times table: " + evenInTable + " out of 10");
console.log("Total of the " + table + " times table: " + tableTotal);

let evenInGrid = 0;
let twelves = 0;
for (let row = 1; row <= 10; row++) {
  for (let col = 1; col <= 10; col++) {
    let answer = row * col;
    if (answer % 2 === 0) {
      evenInGrid++;
    }
    if (answer === 12) {
      twelves++;
    }
  }
}
console.log("Even answers in the whole grid: " + evenInGrid + " out of 100");
console.log("The number 12 appears " + twelves + " times in the grid");

// ----- Part 5: quiz time -----
console.log("");
console.log("=== Quiz time ===");
console.log("Which answer in the " + table + " times table is between 50 and 60?");
for (let i = 1; i <= 10; i++) {
  let answer = table * i;
  if (answer > 50 && answer < 60) {
    console.log("Answer: " + answer + " (" + table + " x " + i + ")");
    break;
  }
}
console.log("Training complete. Well done!");`,
    output: `=== The 7 times table ===
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70

=== Times table grid ===
  1   2   3   4   5   6   7   8   9  10
  2   4   6   8  10  12  14  16  18  20
  3   6   9  12  15  18  21  24  27  30
  4   8  12  16  20  24  28  32  36  40
  5  10  15  20  25  30  35  40  45  50
  6  12  18  24  30  36  42  48  54  60
  7  14  21  28  35  42  49  56  63  70
  8  16  24  32  40  48  56  64  72  80
  9  18  27  36  45  54  63  72  81  90
 10  20  30  40  50  60  70  80  90 100

=== Multiples of 7 map (1 to 100) ===
......#...
...#......
#......#..
....#.....
.#......#.
.....#....
..#......#
......#...
...#......
#......#..

=== Statistics ===
Even answers in the 7 times table: 5 out of 10
Total of the 7 times table: 385
Even answers in the whole grid: 75 out of 100
The number 12 appears 4 times in the grid

=== Quiz time ===
Which answer in the 7 times table is between 50 and 60?
Answer: 56 (7 x 8)
Training complete. Well done!`
  },
  explanation: [
    {
      title: 'One variable controls everything',
      text: 'Every part of the program uses `table` instead of typing 7. That makes the program **reusable**: change one line and you get a complete training sheet for any table. Hard-coding a 7 anywhere would quietly break the sheet for other tables.',
      code: 'const table = 7;\nconsole.log(table + " x " + i + " = " + (table * i));'
    },
    {
      title: 'Nested loops build the grid row by row',
      text: 'The outer loop runs 10 times (rows). For **each** row, the inner loop runs 10 times (columns), so the inner body runs 10 × 10 = 100 times. Each row is built up in `line`, which is reset to `""` at the start of every row and printed once the inner loop has finished.',
      code: 'for (let row = 1; row <= 10; row++) {\n  let line = "";\n  for (let col = 1; col <= 10; col++) {\n    // add one cell\n  }\n  console.log(line);\n}'
    },
    {
      title: 'Padding makes neat columns',
      text: 'A grid only looks like a grid if every cell is the same width. Numbers 1–9 get two spaces in front, 10–99 get one, and 100 gets none, so every cell is exactly 3 characters. The space **between** cells is only added when `col > 1`, so rows never start or end with an extra space.',
      code: 'if (answer < 10) {\n  cell = "  " + cell;\n} else if (answer < 100) {\n  cell = " " + cell;\n}'
    },
    {
      title: 'The multiples map turns maths into a picture',
      text: 'Row `row`, column `col` stands for the number `(row - 1) * 10 + col`, so row 1 is 1–10, row 2 is 11–20, and so on. The `%` operator tests for multiples. Because 7 does not divide 10 exactly, the `#` moves 3 places to the left on each new row (7, 14 and 21 sit in columns 7, 4 and 1), drawing diagonal stripes. Try `table = 5` and the stripes become straight columns!'
    },
    {
      title: 'Counters, a running total — and break',
      text: 'The statistics use the recipes from the last lesson: counters (`evenInTable`, `evenInGrid`, `twelves`) start at 0 and only go up when an `if` matches; the running total (`tableTotal`) adds every answer. In the quiz, `break` stops the search as soon as 56 is found, so 63 and 70 are never checked.',
      code: 'if (answer > 50 && answer < 60) {\n  console.log("Answer: " + answer + " (" + table + " x " + i + ")");\n  break;\n}'
    }
  ],
  mistakes: [
    {
      title: 'Forgetting brackets around the multiplication',
      wrong: 'console.log(table + " x " + i + " = " + table * i);\nconsole.log("Total: " + tableTotal + answer);',
      right: 'console.log(table + " x " + i + " = " + (table * i));\nconsole.log("Total: " + (tableTotal + answer));',
      why: '`*` happens before `+`, so the first line happens to work — but `"Total: " + tableTotal + answer` works from left to right and **joins** the numbers as text: with 315 and 70 you get "Total: 31570" instead of "Total: 385". Brackets make the maths happen first. It is a good habit to always bracket calculations inside messages.'
    },
    {
      title: 'Creating the row outside the outer loop',
      wrong: 'let line = "";\nfor (let row = 1; row <= 10; row++) {\n  for (let col = 1; col <= 10; col++) {\n    line = line + ".";\n  }\n  console.log(line);\n}',
      right: 'for (let row = 1; row <= 10; row++) {\n  let line = "";\n  for (let col = 1; col <= 10; col++) {\n    line = line + ".";\n  }\n  console.log(line);\n}',
      why: 'If `line` is never reset, each printed row also contains all the previous rows, so the lines get longer and longer (10, 20, 30… characters). Reset it at the start of every outer turn.'
    },
    {
      title: 'Typing 7 instead of using table',
      wrong: 'for (let i = 1; i <= 10; i++) {\n  let answer = 7 * i;\n}',
      right: 'for (let i = 1; i <= 10; i++) {\n  let answer = table * i;\n}',
      why: 'It gives the right answer for 7, so the bug hides — until someone changes `table` to 6 and only half the sheet changes. Always use the variable.'
    },
    {
      title: 'Counting inside the wrong loop',
      wrong: 'for (let row = 1; row <= 10; row++) {\n  let evenInGrid = 0;\n  for (let col = 1; col <= 10; col++) {\n    if ((row * col) % 2 === 0) {\n      evenInGrid++;\n    }\n  }\n}',
      right: 'let evenInGrid = 0;\nfor (let row = 1; row <= 10; row++) {\n  for (let col = 1; col <= 10; col++) {\n    if ((row * col) % 2 === 0) {\n      evenInGrid++;\n    }\n  }\n}',
      why: 'A counter created inside the outer loop is reset every row (and cannot even be printed after the loops). A counter for the **whole grid** must be created once, before both loops.'
    }
  ],
  teacher: {
    overview: 'This project pulls the whole of Level 4 together: simple `for` loops, nested loops for grids and patterns, counters and running totals, string building, `if` inside loops, and `break`. The quality bar is "change `table` and everything still works". Expect 60 minutes; let them build part by part, running and checking after each one.',
    script: [
      'Read the story aloud. Ask: "What would Noah find useful on a training sheet?" Collect ideas, then show the five parts of the expected output.',
      'Say: "We will build it one part at a time and run it after every part." Do Part 1 together on screen — it is a single `for` loop.',
      'Before Part 2, draw a 3 × 3 grid on paper and ask them to say the order the cells are filled (row by row). Remind them of the "build a line" pattern from the nested loops lesson.',
      'Let them write Part 2 without padding first, see the messy columns, then add the padding (Step 3). Ask: "Why does 100 need no spaces?"',
      'For Part 3, let them run it and look for the pattern. Ask: "Why are there diagonals for 7? What do you think 5 or 10 will look like?" Let them test their predictions.',
      'Part 4: before coding, ask them to predict the answers (how many even answers in the 7 times table? in the whole grid?). Then code and compare. Discuss why 75 of the 100 grid answers are even (only odd × odd is odd: 5 × 5 = 25 odd answers).',
      'Part 5: ask "Do we need to check 63 and 70 once we have found 56?" — and add the `break`.',
      'Final test: change `table` to 6, run, and check every part. Celebrate, then let them pick an extension.'
    ],
    questionsToAsk: [
      'How many times does the inner body of the grid loops run? (10 × 10 = 100.)',
      'Why do we pad the numbers with spaces? (So every cell is 3 characters wide and the columns line up.)',
      'Where must `evenInGrid` be created, and why? (Before both loops, so it is created once and counts across the whole grid.)',
      'Why are 75 of the grid answers even? (An answer is odd only when both numbers are odd: 5 odd rows × 5 odd columns = 25 odd answers, so 100 − 25 = 75 even.)',
      'What would the quiz print for `table = 2`, and how could you improve it? (Nothing — no answer in the 2 times table is between 50 and 60. Use a `found` flag and print a message if nothing was found.)'
    ],
    watchFor: [
      'Typing the number 7 in places instead of `table` — test with a different table to catch it.',
      'Printing inside the inner loop (the grid becomes 100 lines).',
      'Forgetting to reset `line` for each row.',
      'Trailing or leading spaces making rows look uneven — the `col > 1` check fixes this.',
      'Counters created in the wrong place, or printed inside the loop.'
    ],
    explorerTips: 'Aim for Parts 1, 2 and 4 first (the table, a grid without padding, and the even-answer count). Give them the padding code from Step 3 to copy and discuss rather than write from scratch. Use squared paper to fill in the multiples map by hand before coding Part 3.',
    challengerTips: 'Expect the full program plus at least one extension. Good stretches: a `found` flag for the quiz, a times-table triangle (only `col <= row`), or a "times table battle" that counts how many answers in the 6 and 8 tables are the same. Ask them to explain the diagonal pattern mathematically.'
  },
  explorer: {
    note: 'Build **Part 1** (the 7 times table) and **Part 4\'s** first two statistics (even answers and the total) first. Then try Part 2 as a grid **without** padding — it will look a bit wobbly, and that is fine. Once that works, copy in the padding code from Step 3 and watch the columns line up. Part 3 and Part 5 are bonus levels.'
  },
  challenger: {
    note: 'After finishing all five parts, make the quiz safe for every table: use a `found` flag so that if no answer is between 50 and 60 (try `table = 2` or `table = 12`) it prints `No answer between 50 and 60`. Then add a **Part 6**: print a times-table **triangle** (only the cells where `col <= row`) and count how many different numbers appear in the full grid (hint: for each number from 1 to 100, search the grid with nested loops and `break` when you find it).'
  },
  extensions: [
    'Add a "times table triangle" pattern that prints only the cells where `col <= row`, so each row is one number longer than the row above.',
    'Make the quiz safe for any table with a `found` flag, printing a helpful message when no answer is between 50 and 60.',
    'Add a statistic: how many answers in the whole grid are **multiples of the chosen table**?',
    'Draw a "bar chart" of the chosen table: on each line print `7 x 3 ` followed by one `*` for every 7 (e.g. 3 stars), using a nested loop.',
    'Find which number from 2 to 10 has the **most** even answers in its times table, and print it.'
  ],
  quiz: [
    {
      q: 'In the 10 × 10 grid, how many times does the inner loop\'s body run altogether?',
      options: ['10', '20', '100', '1000'],
      answer: 2,
      hint: 'Outer turns × inner turns.',
      explain: 'The outer loop runs 10 times and the inner loop runs 10 times for each, so 10 × 10 = 100.'
    },
    {
      q: 'What does this padding code turn the number 7 into?',
      code: 'let cell = "" + 7;\nif (7 < 10) {\n  cell = "  " + cell;\n}',
      options: ['"7"', '"  7" (two spaces then 7)', '"7  " (7 then two spaces)', '"9"'],
      answer: 1,
      hint: 'Where are the spaces added — before or after?',
      explain: 'The two spaces are joined in front of "7", making the 3-character cell "  7", so it lines up under bigger numbers.'
    },
    {
      q: 'Which test tells you that `number` is a multiple of `table`?',
      options: [
        'number % table === 0',
        'number / table === 0',
        'number * table === 0',
        'number - table === 0'
      ],
      answer: 0,
      hint: 'A multiple leaves no remainder.',
      explain: '`%` gives the remainder. If dividing by `table` leaves remainder 0, the number is a multiple of `table`.'
    },
    {
      q: 'Why does the quiz part use `break`?',
      options: [
        'To restart the loop',
        'To skip the even answers',
        'Because loops must always end with break',
        'To stop searching as soon as the answer between 50 and 60 is found'
      ],
      answer: 3,
      hint: 'Once you have found 56, do you need to check 63 and 70?',
      explain: '`break` leaves the loop right after the answer is printed, so the remaining answers are not checked.'
    },
    {
      q: 'What should `tableTotal` start at, and where should it be created?',
      options: [
        '1, inside the loop',
        '0, inside the loop',
        '0, before the loop',
        'table, after the loop'
      ],
      answer: 2,
      hint: 'It is a running total that must survive from turn to turn.',
      explain: 'A running total starts at 0 and is created before the loop, so it keeps adding up across all 10 turns.'
    }
  ],
  flashcards: [
    { front: 'How do you make a 10 × 10 grid?', back: 'Nested loops: an outer loop for rows and an inner loop for columns; build each row in a string and print it after the inner loop.' },
    { front: 'How do you line up numbers of different lengths?', back: 'Pad them with spaces in front so every cell is the same width (e.g. 3 characters).' },
    { front: 'Why use `const table` everywhere?', back: 'So changing one variable changes the whole program — no hidden hard-coded numbers.' }
  ],
  summary: [
    'One `for` loop prints a times table; **nested loops** print a whole grid, one row at a time.',
    'Padding numbers to the same width turns messy output into neat columns.',
    'The `%` operator finds multiples and even numbers — and can reveal hidden patterns.',
    '**Counters** and **running totals** start at 0, live before the loop, and are printed after it.',
    '`break` stops a search early, and using one variable (`table`) makes the whole program reusable.'
  ],
  consoleOnly: true
});
