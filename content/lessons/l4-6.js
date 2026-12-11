JSA.lesson({
  id: 'l4-6',
  title: 'continue',
  objectives: [
    'Use `continue` to skip the rest of one turn and move straight on to the next.',
    'Explain the difference between `break` (leave the loop) and `continue` (skip this turn).',
    'Skip unwanted items, such as odd numbers or the spaces in a string.',
    'Avoid the infinite-loop trap of using `continue` before the update in a `while` loop.'
  ],
  explanation: [
    'In **hopscotch**, you throw a stone onto one of the squares. Then you hop along the whole course — but you must **jump over** the square with the stone. You do not stop the game; you just skip one square and keep going. JavaScript has a keyword for exactly that: **`continue`**.',
    '`continue;` means **"skip the rest of this turn and go straight on to the next one"**. In a `for` loop, JavaScript jumps to the step (like `i++`), checks the condition as normal, and carries on.',
    'Compare it with `break`, which you learned last lesson:\n- `break` → **leave** the loop completely. No more turns.\n- `continue` → **skip** just this turn. The loop keeps going.',
    'Just like `break`, `continue` nearly always sits inside an **`if`**: *"if this one is unwanted, skip it"*. Everything below the `continue` in the body is skipped for that turn only.',
    'Typical jobs for `continue`: skip odd numbers, skip the spaces when counting letters, skip a square with a stone on it, skip a broken item in a list.',
    '⚠ **Watch out in `while` loops.** In a `for` loop the step lives in the brackets, so it still happens after `continue`. But in a `while` loop the update is **inside the body** — if the `continue` comes before the update, the update is skipped too, the condition never changes, and you get an infinite loop. In a `while` loop, always do the update **before** any `continue`.',
    'You can usually write the same thing with an `if…else` instead. `continue` is handy because it keeps your code flat and easy to read: deal with the "skip it" case at the top, then write the normal work underneath.'
  ],
  keyTerms: [
    { term: 'continue', meaning: 'A keyword that skips the rest of the current turn of a loop and moves on to the next turn.' },
    { term: 'skip', meaning: 'To jump over one turn of a loop without stopping the whole loop.' },
    { term: 'guard', meaning: 'An `if` near the top of a loop body that skips (with `continue`) any turn we do not want to handle.' },
    { term: 'break vs continue', meaning: '`break` leaves the loop completely; `continue` only skips the current turn.' }
  ],
  realLife: {
    emoji: '🚌',
    title: 'The night bus',
    text: 'The night bus drives the whole route from stop 1 to stop 10. At each stop the driver asks: "Is anyone waiting, or does anyone want to get off?" If not, the bus **drives straight past** that stop — but it does not end the journey! It carries on to the next stop. Skipping one stop is `continue`. If the bus broke down and everyone had to get off, that would be `break` — the journey would be over.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'break vs continue',
      columns: [
        { title: 'break', emoji: '🛑', points: ['Leaves the loop **completely**', 'No more turns at all', 'Jumps to the line after the loop', 'Use it when the job is finished'] },
        { title: 'continue', emoji: '⏭️', points: ['Skips the **rest of this turn**', 'The loop keeps going', 'Jumps to the step, then the next check', 'Use it to ignore unwanted items'] }
      ]
    },
    {
      type: 'table',
      caption: 'Trace table for the hopscotch example (stone on square 4)',
      headers: ['square', 'square === stone ?', 'What happens'],
      rows: [
        ['1', 'false', 'prints "Hop onto square 1"'],
        ['2', 'false', 'prints "Hop onto square 2"'],
        ['3', 'false', 'prints "Hop onto square 3"'],
        ['4', 'true', 'prints "(jump over square 4)", then continue skips the hop'],
        ['5', 'false', 'prints "Hop onto square 5"'],
        ['6 to 8', 'false', 'prints a hop for each one'],
        ['9', '—', 'condition 9 <= 8 is false: the loop ends']
      ]
    }
  ],
  syntax: {
    code: 'for (let i = start; condition; step) {\n  if (unwantedItem) {\n    continue;   // skip the rest of this turn\n  }\n  // normal work for the items we want\n}',
    notes: [
      '`continue;` is a statement on its own, ending with a semicolon.',
      'Put it inside an `if` that describes what to **skip**.',
      'In a `for` loop, the step still runs after `continue`.',
      'In a `while` loop, put the update **before** the `continue`, or the loop may never end.'
    ]
  },
  example: {
    title: 'Hopscotch with a stone on square 4',
    code: `const stone = 4;

for (let square = 1; square <= 8; square++) {
  if (square === stone) {
    console.log("(jump over square " + square + ")");
    continue;
  }
  console.log("Hop onto square " + square);
}

console.log("Turn around and hop back!");`,
    output: `Hop onto square 1
Hop onto square 2
Hop onto square 3
(jump over square 4)
Hop onto square 5
Hop onto square 6
Hop onto square 7
Hop onto square 8
Turn around and hop back!`
  },
  lineByLine: [
    { code: 'const stone = 4;', explain: 'The stone landed on square 4. It does not change during the game, so it is a `const`.' },
    { code: 'for (let square = 1; square <= 8; square++) {', explain: 'Hop along squares 1 to 8, one at a time.' },
    { code: '  if (square === stone) {', explain: 'The **guard**: is this the square with the stone on it?' },
    { code: '    console.log("(jump over square " + square + ")");', explain: 'Only for square 4: print a note so we can see the skip happen.' },
    { code: '    continue;', explain: 'Skip the rest of **this** turn — the "Hop onto…" line below is not run for square 4. The loop goes straight to `square++` and carries on with square 5.' },
    { code: '  console.log("Hop onto square " + square);', explain: 'The normal work. It runs for every square **except** the stone square.' },
    { code: 'console.log("Turn around and hop back!");', explain: 'After square 8 the loop ends normally, and this line runs once.' }
  ],
  mistakes: [
    {
      title: 'continue before the update in a while loop',
      wrong: `// ⚠ Do NOT run this — it never stops!
let square = 0;
while (square < 8) {
  if (square === 4) {
    continue;
  }
  square++;
  console.log("Hop onto square " + square);
}`,
      right: `let square = 0;
while (square < 8) {
  square++;
  if (square === 4) {
    continue;
  }
  console.log("Hop onto square " + square);
}`,
      why: 'When `square` is 4, `continue` jumps back to the condition **before** `square++` runs. `square` stays 4 for ever, so the loop never ends. In a `while` loop, always do the update first.'
    },
    {
      title: 'Using break when you meant continue',
      wrong: `for (let square = 1; square <= 8; square++) {
  if (square === 4) {
    break;
  }
  console.log("Hop onto square " + square);
}`,
      right: `for (let square = 1; square <= 8; square++) {
  if (square === 4) {
    continue;
  }
  console.log("Hop onto square " + square);
}`,
      why: '`break` ends the whole loop, so you only hop onto squares 1, 2 and 3 and the game is over. `continue` skips just square 4 and lets you hop on to 5, 6, 7 and 8.'
    },
    {
      title: 'Doing the work before the skip check',
      wrong: `let text = "hi there";
let letters = 0;
for (let i = 0; i < text.length; i++) {
  letters++;
  if (text[i] === " ") {
    continue;
  }
}
console.log(letters);`,
      right: `let text = "hi there";
let letters = 0;
for (let i = 0; i < text.length; i++) {
  if (text[i] === " ") {
    continue;
  }
  letters++;
}
console.log(letters);`,
      why: '`continue` only skips the lines **below** it. In the wrong version, `letters++` has already happened before the check, so the space is counted too (8 instead of 7). Put the guard first, then the work.'
    }
  ],
  teacher: {
    overview: 'The key contrast is **`break` = leave the loop, `continue` = skip this turn**. The "aha" comes from seeing the loop keep going after a `continue`. The important safety lesson is the `while` loop trap: `continue` before the update causes an infinite loop.',
    script: [
      'Unplugged: chalk (or tape) 8 hopscotch squares on the floor, or draw them on paper and hop a finger. Drop a coin on square 4. Ask a student to hop the course. Ask: "Did you stop at square 4?" (No, I jumped over it.) Say: "That is `continue`."',
      'Ask: "What would `break` look like in hopscotch?" (Stopping the game at square 4.) Write the break vs continue comparison on paper.',
      'Run the example. Move the stone to square 7 and ask them to predict the output first.',
      'Change `continue` to `break` and ask for a prediction (only squares 1–3, then "Turn around…"). Run it to check.',
      'Show the spaces problem: count the letters in "I love pizza" without counting spaces. Build it together with `continue`.',
      'Explain the `while` trap using the trace table only (do not run it): the update never happens once `continue` fires at 4.',
      'Practice questions, then the quiz.',
      'Finish with a quick-fire game: you describe a situation ("stop the music when the bell rings", "skip the broken crayons") and they shout "break!" or "continue!".'
    ],
    questionsToAsk: [
      'What is the difference between `break` and `continue`? (`break` leaves the loop; `continue` skips only the current turn.)',
      'After `continue` in a `for` loop, what runs next? (The step, then the condition check, then the next turn.)',
      'Why can `continue` cause an infinite loop in a `while` loop? (If it comes before the update, the update is skipped and the condition never changes.)',
      'Which lines in the body are skipped by `continue`? (Only the lines below it, for that turn.)'
    ],
    watchFor: [
      'Thinking `continue` means "carry on as normal" (the everyday English meaning). In code it means "skip to the next turn".',
      'Mixing up `break` and `continue`.',
      'Putting the update after `continue` in `while` loops.',
      'Putting the work line above the guard, so skipped items are still counted.'
    ],
    explorerTips: 'Do lots of physical hopscotch and "break or continue?" quick-fire rounds. Always print a "(skipped …)" line inside the `if` so they can see where the skip happens. Stick to `for` loops where the step is safe in the brackets.',
    challengerTips: 'Ask them to rewrite a `continue` loop using `if…else` instead, and discuss which is easier to read. Give `while` loop versions and ask them to place the update safely. Try the broken-keyboard challenge, which combines `continue`, a counter and string building.'
  },
  explorer: {
    analogy: 'Imagine you are **handing out party invitations** along your street, houses 1 to 6. House 3 has a big sign saying "Away on holiday".\n\n- House 1: post an invitation.\n- House 2: post an invitation.\n- House 3: away! **Walk past** — `continue`.\n- House 4, 5, 6: post invitations.\n\nYou did not go home at house 3 (that would be `break`). You just skipped that one house and kept going down the street.'
  },
  challenger: {
    deeper: 'A `continue` guard is the same as wrapping the rest of the body in an `else`. These two loops print exactly the same thing:\n- `if (n % 3 === 0) { continue; } console.log(n);`\n- `if (n % 3 !== 0) { console.log(n); }`\nWith one short line of work the `if` version is simpler. But when the normal work is long, a guard with `continue` at the top keeps the code **flat** instead of deeply indented. The code below uses a guard to skip multiples of 3 and adds up the rest — notice how the "real work" stays at the normal indentation.',
    code: `let total = 0;
let used = "";

for (let n = 1; n <= 10; n++) {
  if (n % 3 === 0) {
    continue;
  }
  total = total + n;
  used = used + n + " ";
}

console.log("Used: " + used);
console.log("Total: " + total);`,
    output: `Used: 1 2 4 5 7 8 10
Total: 37`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What does `continue;` do inside a loop?',
      options: [
        'It leaves the loop completely',
        'It restarts the whole loop from the very first turn',
        'It skips the rest of the current turn and moves on to the next turn',
        'It makes the loop run backwards'
      ],
      answer: 2,
      hints: ['Think about the hopscotch square with the stone.'],
      solution: '`continue` skips whatever is left of the **current** turn. In a `for` loop, the step runs next and the loop carries on as normal.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What does this print?',
      code: `for (let i = 1; i <= 8; i++) {
  if (i % 2 === 1) {
    continue;
  }
  console.log(i);
}`,
      answer: '2\n4\n6\n8',
      hints: ['`i % 2 === 1` is true for odd numbers.', 'Odd numbers are skipped, so which numbers are left?'],
      solution: 'For odd numbers (1, 3, 5, 7) the remainder when dividing by 2 is 1, so `continue` skips the `console.log`. Only the even numbers **2, 4, 6, 8** are printed.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: `continue` ends the loop completely, just like `break`.',
      answer: false,
      hints: ['After the stone square, does hopscotch carry on?'],
      solution: '**False.** `continue` only skips the current turn; the loop keeps going. `break` is the one that ends the loop completely.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks so the program removes the spaces from a secret message and prints `secret`.',
      code: `let message = "s e c r e t";
let squashed = "";

for (let i = 0; i < message.length; i++) {
  if (message[i] === " ") {
    ___;
  }
  squashed = squashed ___ message[i];
}

console.log(squashed);`,
      blanks: [['continue'], ['+']],
      output: 'secret',
      hints: ['Which keyword skips the rest of this turn?', 'Which operator joins two pieces of text?'],
      solution: 'When the character is a space, `continue` skips the line that adds it. Every other character is joined onto `squashed` with `+`. The result is **secret**.'
    },
    {
      id: 'p5', type: 'error',
      q: 'In Leo\'s game, 3 is an unlucky number, so he wants to print 1 to 6 but **skip 3**. He only gets 1 and 2. What is wrong?',
      code: `for (let n = 1; n <= 6; n++) {
  if (n === 3) {
    break;
  }
  console.log(n);
}`,
      options: [
        'The condition should be `n < 6`.',
        '`break` leaves the whole loop. To skip only number 3 he needs `continue`.',
        'The `console.log` should be inside the `if`.',
        'You cannot compare `n` with 3.'
      ],
      answer: 1,
      solutionCode: `for (let n = 1; n <= 6; n++) {
  if (n === 3) {
    continue;
  }
  console.log(n);
}`,
      output: '1\n2\n4\n5\n6',
      hints: ['Does Leo want the loop to stop at 3, or just skip it?'],
      solution: '`break` stops everything at 3, so 4, 5 and 6 never appear. `continue` skips only the turn where `n` is 3, giving **1, 2, 4, 5, 6**.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Count the letters in `"I love pizza"` **without** counting the spaces. Use `continue` to skip spaces. Print exactly: `Letters: 10`',
      starter: 'let text = "I love pizza";\nlet letters = 0;\n\n// loop here\n\nconsole.log("Letters: " + letters);\n',
      solutionCode: `let text = "I love pizza";
let letters = 0;

for (let i = 0; i < text.length; i++) {
  if (text[i] === " ") {
    continue;
  }
  letters++;
}

console.log("Letters: " + letters);`,
      check: { output: 'Letters: 10' },
      hints: ['Loop through every position from 0 to `text.length - 1`.', 'If `text[i]` is a space, `continue`. Otherwise add 1 to `letters`.', 'The guard (the `if` with `continue`) must come **before** `letters++`.'],
      solution: 'The string has 12 characters including 2 spaces. The guard skips the spaces, so `letters++` runs 10 times: I (1) + love (4) + pizza (5) = **10**.'
    },
    {
      id: 'p7', type: 'predict',
      q: 'This `while` loop does its update **first**, so `continue` is safe. What is printed?',
      code: `let n = 0;

while (n < 6) {
  n++;
  if (n === 2 || n === 5) {
    continue;
  }
  console.log("Number " + n);
}`,
      answer: 'Number 1\nNumber 3\nNumber 4\nNumber 6',
      hints: ['`n` goes up before the check, so it takes the values 1 to 6.', 'Which values are skipped?'],
      solution: '`n` becomes 1, 2, 3, 4, 5, 6 in turn. For 2 and 5 the `continue` skips the print. Because `n++` is at the **top**, the loop always moves on and finishes safely.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'You are handing out invitations to houses 1 to 6, but house 3 is empty. Which keyword lets you walk past house 3 and carry on to house 4?',
      options: ['continue', 'break', 'stop', 'skip'],
      answer: 0,
      hints: ['You do not want to go home — just skip one house.', 'Only two of these are real JavaScript keywords.'],
      solution: '`continue` skips the current turn (house 3) and the loop carries on. `break` would end the whole round. `stop` and `skip` are not JavaScript keywords.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this countdown print?',
      code: `for (let i = 5; i >= 1; i--) {
  if (i === 3) {
    continue;
  }
  console.log(i);
}`,
      answer: '5\n4\n2\n1',
      hints: ['Every number is printed except one.'],
      solution: 'It counts down 5, 4, 3, 2, 1 but skips the print when `i` is 3. Output: **5, 4, 2, 1**.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'Explain why this loop never stops, and how to fix it:\n`let i = 0; while (i < 5) { if (i === 2) { continue; } console.log(i); i++; }`',
      hints: ['Trace it: what happens when `i` reaches 2?', 'Which line is skipped by the `continue`?'],
      solution: 'When `i` is 2, `continue` jumps back to the condition and skips **everything** below it — including `i++`. So `i` stays 2, `2 < 5` stays true, and the same thing happens for ever. Fix: add `i++;` just before the `continue` inside the `if`, so the counter still moves on when a turn is skipped. The loop then prints 0, 1, 3, 4 and stops. (Moving `i++` to the very top of the body also stops the infinite loop, but then the numbers printed shift to 1, 3, 4, 5 — always re-trace after a fix!)'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'A ticket code has been typed with dashes and spaces: `"AB-12 34-CD"`. Build a clean version containing only the letters and digits, and print it: `AB1234CD`. Use `continue` to skip dashes and spaces.',
      starter: 'let raw = "AB-12 34-CD";\nlet clean = "";\n\n// loop here\n\nconsole.log(clean);\n',
      solutionCode: `let raw = "AB-12 34-CD";
let clean = "";

for (let i = 0; i < raw.length; i++) {
  if (raw[i] === "-" || raw[i] === " ") {
    continue;
  }
  clean = clean + raw[i];
}

console.log(clean);`,
      check: { output: 'AB1234CD' },
      hints: ['Use `||` to skip if the character is a dash **or** a space.', 'For every other character, join it onto `clean`.'],
      solution: 'The guard `if (raw[i] === "-" || raw[i] === " ") { continue; }` skips the unwanted characters. Everything else is added to `clean`, giving **AB1234CD**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**The broken keyboard.** Kofi\'s keyboard has a broken **e** key! Take the text `"excellent elephants"`, build a new string with every `e` skipped, and count how many were skipped. Print exactly:\n`xcllnt lphants`\n`Missing letters: 5`',
    starter: 'let text = "excellent elephants";\nlet typed = "";\nlet missing = 0;\n\n// loop here\n\nconsole.log(typed);\nconsole.log("Missing letters: " + missing);\n',
    solutionCode: `let text = "excellent elephants";
let typed = "";
let missing = 0;

for (let i = 0; i < text.length; i++) {
  if (text[i] === "e") {
    missing++;
    continue;
  }
  typed = typed + text[i];
}

console.log(typed);
console.log("Missing letters: " + missing);`,
    check: { output: 'xcllnt lphants\nMissing letters: 5' },
    hints: [
      'Loop through every character. If it is `"e"`, it should not be added to `typed`.',
      'You need to do **two** things for an "e": count it, then skip. Which order must they go in?',
      'Inside the `if`: `missing++;` first, then `continue;`. Below the `if`: add the character to `typed`.'
    ],
    solution: 'For each "e", the guard counts it (`missing++`) **and then** uses `continue` to skip the line that would type it. Every other character (including the space) is joined onto `typed`. "excellent" has 3 e\'s and "elephants" has 2, so 5 are missing. If you put `continue` before `missing++`, the count would stay 0!'
  },
  quiz: [
    {
      q: 'What is the difference between `break` and `continue`?',
      options: [
        'There is no difference',
        '`continue` leaves the loop; `break` skips one turn',
        '`break` leaves the loop; `continue` skips just the current turn',
        'Both make the loop start again from the beginning'
      ],
      answer: 2,
      hint: 'Which one would end a game of hopscotch?',
      explain: '`break` ends the loop completely. `continue` skips the rest of the current turn and the loop carries on.'
    },
    {
      q: 'What does this print?',
      code: 'for (let i = 1; i <= 4; i++) {\n  if (i === 2) {\n    continue;\n  }\n  console.log(i);\n}',
      options: ['1, 3, 4 (one per line)', '1 only', '2 only', '1, 2, 3, 4 (one per line)'],
      answer: 0,
      hint: 'Only one turn is skipped.',
      explain: 'When `i` is 2 the print is skipped. 1, 3 and 4 are printed.'
    },
    {
      q: 'In a `for` loop, what happens straight after `continue`?',
      options: [
        'The program ends',
        'The rest of the body runs anyway',
        'The loop jumps to the first line after the loop',
        'The step runs (e.g. `i++`), then the condition is checked'
      ],
      answer: 3,
      hint: 'The loop is not finished — it moves on to the next turn.',
      explain: '`continue` jumps to the step in the `for` brackets, then the condition is checked as normal for the next turn.'
    },
    {
      q: 'Why can `continue` cause an infinite loop in a `while` loop?',
      options: [
        'Because `while` loops cannot use `continue`',
        'Because if it comes before the update line, the update is skipped and the condition never changes',
        'Because `continue` makes the condition true',
        'Because `continue` deletes the variable'
      ],
      answer: 1,
      hint: 'In a `while` loop, where does the update live?',
      explain: 'The update is inside the body. If `continue` jumps back before reaching it, the variable never changes and the loop never ends. Do the update first.'
    },
    {
      q: 'Which job is a good fit for `continue`?',
      options: [
        'Counting the letters in a sentence but ignoring the spaces',
        'Stopping a search as soon as you find the answer',
        'Running some code exactly once',
        'Creating a new variable'
      ],
      answer: 0,
      hint: '`continue` is for skipping unwanted items.',
      explain: 'Skipping spaces while counting letters is a classic `continue` job. Stopping a search early is a `break` job.'
    }
  ],
  flashcards: [
    { front: 'What does `continue` do?', back: 'Skips the rest of the current turn and moves on to the next turn of the loop.' },
    { front: '`break` vs `continue`?', back: '`break` leaves the loop completely; `continue` skips only this turn.' },
    { front: 'The `while` loop danger with `continue`?', back: 'If `continue` comes before the update, the update is skipped — infinite loop. Update first!' },
    { front: 'What is a guard?', back: 'An `if` at the top of a loop body that skips unwanted turns with `continue`.' }
  ],
  summary: [
    '`continue;` skips the **rest of the current turn**; the loop keeps going with the next turn.',
    '`break` leaves the loop completely; `continue` only skips one turn.',
    'Put `continue` inside an `if` (a **guard**) that describes what to skip — and do any counting **before** it.',
    'In a `for` loop the step still runs after `continue`; in a `while` loop, do the update **before** any `continue`.',
    'Great for skipping odd numbers, spaces, or any item you want to ignore.'
  ]
});
