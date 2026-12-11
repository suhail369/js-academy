JSA.lesson({
  id: 'l4-5',
  title: 'break',
  objectives: [
    'Use `break` to leave a loop early, as soon as you have found what you need.',
    'Put `break` inside an `if` so the loop stops only at the right moment.',
    'Predict exactly which lines run (and which are skipped) when a loop breaks.',
    'Use a true/false "found" variable to report whether a search succeeded.'
  ],
  explanation: [
    'Imagine searching the lost-property box for your water bottle. You pull things out one at a time… and there it is! Do you keep pulling out every other item "just in case"? Of course not — you **stop searching**. Loops can do the same thing with the keyword **`break`**.',
    '`break;` means **"leave this loop right now"**. JavaScript immediately jumps to the first line **after** the loop\'s closing `}`. The rest of the body is skipped, the step does not happen, and the condition is not checked again.',
    'You have met `break` before, in `switch` statements, where it jumps out of the `switch`. Inside a loop it does the same job: it jumps out of the loop.',
    '`break` almost always lives inside an **`if`**: *"if I have found it, stop"*. Without an `if`, the loop would break on the very first turn, which is rarely what you want.',
    '`break` works in every kind of loop: `for`, `while` and `do...while`.',
    'A loop with `break` is perfect for **searching**: find the first multiple of 7, find the first letter "a" in a word, stop the game when the battery is low. It also saves the computer from doing pointless extra work.',
    'There is one puzzle: after the loop, how do you know whether you **found** something or the loop simply **ran out**? Use a **flag** — a true/false variable such as `let found = false;`. Set it to `true` just before you `break`, then check it after the loop.'
  ],
  keyTerms: [
    { term: 'break', meaning: 'A keyword that immediately leaves the loop it is in. The code after the loop runs next.' },
    { term: 'exit early', meaning: 'To leave a loop before its condition becomes false, usually because the job is already done.' },
    { term: 'search loop', meaning: 'A loop that checks items one by one looking for something, and stops (breaks) when it finds it.' },
    { term: 'flag', meaning: 'A true/false variable that remembers whether something happened, e.g. `let found = false;`.' }
  ],
  realLife: {
    emoji: '🔍',
    title: 'The lost-property box',
    text: 'Maya has lost her blue water bottle. She goes to the lost-property box and takes items out one at a time: a jumper… a single trainer… a pencil case… **her bottle!** She stops right there and puts everything back. Her search was a loop: "take out the next item and check it". Finding the bottle was the `if`, and stopping was the `break`. If the bottle was not in the box at all, she would check every item and then walk away saying "not found" — that is the loop ending normally.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'A search loop with break',
      nodes: [
        { kind: 'start', text: 'let n = 40' },
        { kind: 'decision', text: 'n <= 60 ?', yes: 'check this number', no: 'loop ends normally' },
        { kind: 'decision', text: 'n % 7 === 0 ?', yes: 'print it, then break', no: 'n++ and go back to the top' },
        { kind: 'process', text: 'break jumps straight out of the loop' },
        { kind: 'end', text: 'console.log("Search over.")' }
      ]
    },
    {
      type: 'table',
      caption: 'Trace table for the example — the loop stops at 42 and never looks at 43 to 60',
      headers: ['n', 'n % 7', 'n % 7 === 0 ?', 'What happens'],
      rows: [
        ['40', '5', 'false', 'print "Checking 40...", then n++'],
        ['41', '6', 'false', 'print "Checking 41...", then n++'],
        ['42', '0', 'true', 'print "Checking 42..." and "Found it!", then break'],
        ['43 to 60', '—', '—', 'never checked — the loop has already ended']
      ]
    }
  ],
  syntax: {
    code: 'for (let i = start; condition; step) {\n  if (foundWhatINeed) {\n    break;      // leave the loop right now\n  }\n}\n// break jumps to here',
    notes: [
      '`break;` is a statement on its own line, ending with a semicolon.',
      'Put it inside an `if` so it only happens at the right moment.',
      'After `break`, the **step does not run** and the condition is **not checked** again.',
      'It works in `for`, `while` and `do...while` loops (and in `switch`).'
    ]
  },
  example: {
    title: 'Sam\'s secret locker number',
    code: `// Sam's locker is the first number from 40 upwards that 7 divides exactly
for (let n = 40; n <= 60; n++) {
  console.log("Checking " + n + "...");

  if (n % 7 === 0) {
    console.log("Found it! Locker " + n + " is Sam's.");
    break;
  }
}

console.log("Search over.");`,
    output: `Checking 40...
Checking 41...
Checking 42...
Found it! Locker 42 is Sam's.
Search over.`
  },
  lineByLine: [
    { code: 'for (let n = 40; n <= 60; n++) {', explain: 'A normal `for` loop that *could* check every number from 40 to 60.' },
    { code: '  console.log("Checking " + n + "...");', explain: 'Print which number we are looking at, so we can see how far the search gets.' },
    { code: '  if (n % 7 === 0) {', explain: '`%` gives the remainder. If the remainder after dividing by 7 is 0, then 7 divides `n` exactly — we have found our number.' },
    { code: '    console.log("Found it! Locker " + n + " is Sam\'s.");', explain: 'Announce the answer **before** breaking — any line after `break` in this block would never run.' },
    { code: '    break;', explain: 'Leave the loop immediately. 43, 44 … 60 are never checked, and `n++` does not run again.' },
    { code: 'console.log("Search over.");', explain: '`break` jumps here — the first line after the loop. It runs once.' }
  ],
  mistakes: [
    {
      title: 'break without an if',
      wrong: `for (let n = 40; n <= 60; n++) {
  console.log("Checking " + n);
  break;
}`,
      right: `for (let n = 40; n <= 60; n++) {
  console.log("Checking " + n);
  if (n % 7 === 0) {
    break;
  }
}`,
      why: 'Without an `if`, the `break` happens on the very first turn, so only 40 is ever checked. Put `break` inside an `if` that describes **when** to stop.'
    },
    {
      title: 'Putting code after break',
      wrong: `if (n % 7 === 0) {
  break;
  console.log("Found " + n);
}`,
      right: `if (n % 7 === 0) {
  console.log("Found " + n);
  break;
}`,
      why: '`break` leaves the loop instantly, so the `console.log` underneath it **never runs**. Do everything you need first, and make `break` the last line of the block.'
    },
    {
      title: 'Printing "not found" without a flag',
      wrong: `let word = "kiwi";
for (let i = 0; i < word.length; i++) {
  if (word[i] === "w") {
    console.log("Found a w!");
    break;
  }
}
console.log("No w here.");`,
      right: `let word = "kiwi";
let found = false;
for (let i = 0; i < word.length; i++) {
  if (word[i] === "w") {
    found = true;
    break;
  }
}
if (found) {
  console.log("Found a w!");
} else {
  console.log("No w here.");
}`,
      why: 'The last line is after the loop, so it **always** runs — even when the letter was found. The program says both "Found a w!" and "No w here." Use a `found` flag and check it after the loop.'
    }
  ],
  teacher: {
    overview: 'The idea is simple — `break` means "stop the loop now" — but the details matter: it skips the rest of the body, the step and the next check, and it lands on the line after the loop. The "aha" is the **search pattern**: loop through possibilities, `if` you find it, `break`. Students who also understand the `found` flag are ready for real problem-solving.',
    script: [
      'Unplugged: put 8 cards face down in a row, one of which is a picture card. Ask a student to turn them over one at a time and stop when they find the picture. Ask: "Why did you stop?" (I found it.) Say: "That is `break`."',
      'Remind them of `switch`: "You have used `break` before to jump out of a switch. In a loop, it jumps out of the loop."',
      'Show the example. Before running it, ask: "Which numbers will be checked?" Run it and count the "Checking" lines (3, not 21).',
      'Draw the trace table and highlight that 43–60 are never checked. Ask: "Does `n++` happen after the break?" (No.)',
      'Change the search to multiples of 13 (finds 52). Then to multiples of 61 (never found in range) — point out the loop ends normally with no "Found it!".',
      'Ask: "How could we print \'not found\' only when nothing was found?" Guide them to the `found` flag. Write it together.',
      'Show the mistakes. For "code after break", ask them to predict before running.',
      'Practice questions, then the quiz. Finish by asking: "Describe a search in real life where you would break early."'
    ],
    questionsToAsk: [
      'What does `break` do? (Leaves the loop immediately; the next line after the loop runs.)',
      'Why is `break` usually inside an `if`? (So the loop stops only when the right thing is found, not on the first turn.)',
      'After `break`, does the step (`i++`) run? (No.)',
      'What happens to a `console.log` written straight after `break` in the same block? (It never runs.)',
      'How can you tell after the loop whether you found something? (Use a flag: `let found = false;` and set it to `true` before breaking.)'
    ],
    watchFor: [
      'Placing `break` outside the `if`, so the loop always stops after one turn.',
      'Thinking `break` stops the whole program. It only leaves the loop; code after the loop still runs.',
      'Writing lines after `break` and expecting them to run.',
      'Printing a "not found" message after the loop without a flag.'
    ],
    explorerTips: 'Use the card-flipping game several times with different hidden positions so they feel the loop stop at different turns. Keep searches small (5–10 items) and always print "Checking…" so they can see exactly where the loop stopped. Leave the `found` flag as an optional extra.',
    challengerTips: 'Introduce the `found` flag early and ask them to write searches that report "not found". Discuss efficiency: if the answer is usually near the start, `break` saves lots of work. Mention that `while (true)` with a guaranteed `break` is a real pattern — but only safe if the break is certain to happen. Try the double-letter challenge.'
  },
  explorer: {
    analogy: 'Think of a **treasure hunt** along a row of plant pots. You lift each pot in turn:\n\n- Pot 1: nothing. Next!\n- Pot 2: nothing. Next!\n- Pot 3: **the treasure!** 🎉\n\nYou do not lift pots 4, 5 and 6 — you have already won. In code, the "lift the next pot" is the loop, "is the treasure here?" is the `if`, and running off to celebrate is the `break`.'
  },
  challenger: {
    deeper: 'Searches usually need to answer two questions: *did we find it?* and *where?* A **flag** (`found`) answers the first; a second variable (`position`) can remember the second. Note that loop counters made with `let` inside the `for (…)` brackets only exist **inside** the loop, which is another reason to copy the answer into a variable declared **before** the loop. You may also see `while (true) { … break; }` in real programs — a loop with no normal ending that relies completely on `break`. It is only safe when the `break` is **guaranteed** to happen, so beginners should prefer a proper condition.',
    code: `// Where does the first sentence end? Look for the first "?" or "!"
let message = "Are we there yet? Nearly!";
let found = false;
let position = -1;

for (let i = 0; i < message.length; i++) {
  if (message[i] === "?" || message[i] === "!") {
    found = true;
    position = i;
    break;
  }
}

if (found) {
  console.log("First match at position " + position);
} else {
  console.log("No match");
}`,
    output: 'First match at position 16'
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What does `break;` do inside a loop?',
      options: [
        'It pauses the loop for one second',
        'It skips just the current turn and carries on with the next one',
        'It stops the whole program, including the code after the loop',
        'It leaves the loop immediately, and the code after the loop runs next'
      ],
      answer: 3,
      hints: ['Think about Maya finding her bottle — what does she do next?'],
      solution: '`break` jumps straight out of the loop. The rest of the body, the step and the next check are all skipped, and JavaScript carries on with the first line after the loop.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What does this print?',
      code: `for (let i = 1; i <= 10; i++) {
  if (i === 4) {
    break;
  }
  console.log(i);
}
console.log("Stopped");`,
      answer: '1\n2\n3\nStopped',
      hints: ['When `i` is 4, which comes first: the `break` or the `console.log(i)`?'],
      solution: 'For 1, 2 and 3 the `if` is false, so each number is printed. When `i` is 4, `break` runs **before** the `console.log(i)`, so 4 is not printed. Then **Stopped** is printed after the loop.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: after `break`, the loop runs its step (like `i++`) one last time before leaving.',
      answer: false,
      hints: ['How quickly does `break` leave the loop?'],
      solution: '**False.** `break` leaves the loop instantly. The step does not run and the condition is not checked again.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks so the loop finds the first letter `a` in "pineapple", prints its position and stops.',
      code: `let word = "pineapple";

for (let i = 0; i < word.___; i++) {
  if (word[i] === "a") {
    console.log("Found a at position " + i);
    ___;
  }
}`,
      blanks: [['length'], ['break']],
      output: 'Found a at position 4',
      hints: ['How do you get the number of letters in a string?', 'Which keyword leaves the loop straight away?'],
      solution: '`word.length` is 9, so `i` can go from 0 to 8. The letters are p(0) i(1) n(2) e(3) **a(4)**, so it prints position 4 and `break` stops the search.'
    },
    {
      id: 'p5', type: 'error',
      q: 'Priya wants to find the first number from 51 upwards that ends in 3. Her program prints nothing at all. What is wrong?',
      code: `for (let n = 51; n <= 70; n++) {
  if (n % 10 === 3) {
    console.log("Found " + n);
  }
  break;
}`,
      options: [
        '`n % 10` does not give the last digit.',
        'The `break` is outside the `if`, so the loop stops after checking only 51.',
        'The loop should start at 0.',
        'You cannot use `break` in a `for` loop.'
      ],
      answer: 1,
      solutionCode: `for (let n = 51; n <= 70; n++) {
  if (n % 10 === 3) {
    console.log("Found " + n);
    break;
  }
}`,
      output: 'Found 53',
      hints: ['Trace the first turn: n is 51. Does the `if` run? What happens next?', 'Where should the `break` be so it only happens when the number is found?'],
      solution: 'For 51 the `if` is false (51 ends in 1), but the `break` is outside the `if`, so it runs anyway and the loop ends. Moving `break` inside the `if` makes the loop keep searching until 53.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Find the position of the **first space** in `"Happy Birthday Leo"`. Use a loop and `break`. Print exactly: `First space at position 5`',
      starter: 'let card = "Happy Birthday Leo";\n\n// loop through the letters here\n',
      solutionCode: `let card = "Happy Birthday Leo";

for (let i = 0; i < card.length; i++) {
  if (card[i] === " ") {
    console.log("First space at position " + i);
    break;
  }
}`,
      check: { output: 'First space at position 5' },
      hints: ['Loop `i` from 0 while `i < card.length`.', 'A space is the string `" "`. Compare `card[i]` with it.', 'Print, then `break` so the second space is never reported.'],
      solution: 'H(0) a(1) p(2) p(3) y(4) then the space at **5**. Without `break`, the loop would also report the second space at position 14.'
    },
    {
      id: 'p7', type: 'predict',
      q: 'Ella plays games on a tablet. Each game uses 15% battery. What is printed?',
      code: `let battery = 50;
let games = 0;

while (battery > 0) {
  battery = battery - 15;
  games++;
  if (battery < 20) {
    console.log("Low battery! Stopping after " + games + " games.");
    break;
  }
}

console.log("Battery: " + battery + "%");`,
      answer: 'Low battery! Stopping after 3 games.\nBattery: 5%',
      hints: ['Trace it: 50 → 35 → 20 → …', 'Is `20 < 20` true?'],
      solution: 'Game 1: 35 (not below 20). Game 2: 20 (`20 < 20` is false). Game 3: 5 — below 20, so it prints the warning and breaks. Then the line after the loop prints **Battery: 5%**.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Where do we **usually** put `break` in a loop?',
      options: [
        'Before the loop starts',
        'Inside an `if`, so it only happens when we have found what we want',
        'After the loop has finished',
        'Inside the round brackets of the `for`'
      ],
      answer: 1,
      hints: ['When should the treasure hunter stop lifting pots?'],
      solution: 'Inside an `if`. The `if` decides **when** to stop; the `break` does the stopping.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this countdown print?',
      code: `for (let i = 5; i >= 1; i--) {
  console.log(i);
  if (i === 3) {
    break;
  }
}`,
      answer: '5\n4\n3',
      hints: ['This time the `console.log` comes **before** the `if`.'],
      solution: 'It prints 5 and 4. Then it prints 3, and **after** that the `if` is true, so it breaks. Output: 5, 4, 3.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'Check whether the word `"rhythm"` contains any of the vowels a, e, i, o or u. Use a loop, a `found` flag and `break`. Print `Has a vowel` or `No vowels` (it should print `No vowels` for "rhythm", but your code must also work if the word is changed).',
      starter: 'let word = "rhythm";\nlet found = false;\n\n// loop here\n\n// if/else here\n',
      solutionCode: `let word = "rhythm";
let found = false;

for (let i = 0; i < word.length; i++) {
  let letter = word[i];
  if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
    found = true;
    break;
  }
}

if (found) {
  console.log("Has a vowel");
} else {
  console.log("No vowels");
}`,
      check: { output: 'No vowels' },
      hints: ['Use `||` (or) to check all five vowels in one `if`.', 'When you find one, set `found = true;` and `break`.', 'After the loop, use `if (found) { … } else { … }`.'],
      solution: 'The loop looks at each letter. If it is any of the five vowels, the flag becomes `true` and the loop stops. "rhythm" has no a, e, i, o or u, so the loop finishes normally with `found` still `false`, and the `else` prints **No vowels**. Change the word to "melody" and it prints **Has a vowel**.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Kofi stacks blocks: block 1 is 1 cm tall, block 2 is 2 cm, block 3 is 3 cm, and so on. He stops when the tower is taller than 20 cm. What is printed?',
      code: `let tower = 0;
let blocks = 0;

for (let size = 1; size <= 100; size++) {
  tower = tower + size;
  blocks++;
  if (tower > 20) {
    break;
  }
}

console.log("Tower: " + tower + " cm with " + blocks + " blocks");`,
      answer: 'Tower: 21 cm with 6 blocks',
      hints: ['Keep a running total: 1, 3, 6, 10…', 'The loop could go to 100, but `break` stops it much sooner.'],
      solution: 'The tower grows 1 → 3 → 6 → 10 → 15 → 21. After block 6 it is 21 cm, which is more than 20, so the loop breaks. It prints **Tower: 21 cm with 6 blocks**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Double trouble.** Find the first **double letter** (the same letter twice in a row) in the word `"balloon"`. Print exactly `First double letter: ll at position 2`. If a word has no double letters, your program should print `No double letters` instead.',
    starter: 'let word = "balloon";\nlet found = false;\n\n// loop here: compare each letter with the one after it\n\n',
    solutionCode: `let word = "balloon";
let found = false;

for (let i = 0; i < word.length - 1; i++) {
  if (word[i] === word[i + 1]) {
    console.log("First double letter: " + word[i] + word[i + 1] + " at position " + i);
    found = true;
    break;
  }
}

if (!found) {
  console.log("No double letters");
}`,
    check: { output: 'First double letter: ll at position 2' },
    hints: [
      'Compare `word[i]` with the **next** letter, `word[i + 1]`.',
      'Stop the loop one letter early (`i < word.length - 1`) because the last letter has no "next" letter.',
      'Use `break` after printing, and a `found` flag so you can print "No double letters" after the loop if needed.'
    ],
    solution: 'The loop compares each letter with its neighbour: b/a, a/l, **l/l** — a match at position 2! It prints the message, sets `found` to `true` and breaks, so the later "oo" is never reported. The loop stops at `word.length - 1` because the last letter has nothing after it. If no pair matches, `found` stays `false` and `!found` prints "No double letters".'
  },
  quiz: [
    {
      q: 'Which line runs straight after a `break`?',
      options: [
        'The step of the loop, like `i++`',
        'The first line of the loop body again',
        'The condition of the loop',
        'The first line after the loop\'s closing brace'
      ],
      answer: 3,
      hint: 'break means "leave now".',
      explain: '`break` skips the rest of the body, the step and the condition, and jumps to the first line after the loop.'
    },
    {
      q: 'What does this print?',
      code: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n  if (i === 2) {\n    break;\n  }\n}',
      options: ['1', '1 and 2 (one per line)', '1, 2, 3, 4, 5 (one per line)', '2'],
      answer: 1,
      hint: 'The number is printed before the `if` is checked.',
      explain: 'It prints 1, then prints 2 and breaks straight after. Output: 1 then 2.'
    },
    {
      q: 'Why is `break` usually placed inside an `if`?',
      options: [
        'Because `break` is not allowed anywhere else',
        'Because an `if` makes it faster',
        'So that the loop only stops when the thing we want has been found',
        'So that the loop runs for ever'
      ],
      answer: 2,
      hint: 'What happens to a loop with a `break` and no `if`?',
      explain: 'Without an `if`, `break` would end the loop on the first turn. The `if` decides the right moment to stop.'
    },
    {
      q: 'What is a **flag** in a search loop?',
      options: [
        'A true/false variable that remembers whether something was found',
        'A comment at the top of the loop',
        'The step of the loop',
        'A type of error message'
      ],
      answer: 0,
      hint: 'Think of `let found = false;`.',
      explain: 'A flag such as `found` starts `false` and is set to `true` when the search succeeds, so we can check it after the loop.'
    },
    {
      q: 'How many times is "Checking" printed?',
      code: 'for (let n = 20; n <= 30; n++) {\n  console.log("Checking");\n  if (n % 6 === 0) {\n    break;\n  }\n}',
      options: ['11', '24', '5', '4'],
      answer: 2,
      hint: 'Which is the first number from 20 that 6 divides exactly?',
      explain: 'It checks 20, 21, 22, 23 and 24. 24 % 6 is 0, so it breaks after the 5th "Checking".'
    }
  ],
  flashcards: [
    { front: 'What does `break` do in a loop?', back: 'Leaves the loop immediately; the first line after the loop runs next.' },
    { front: 'Does the step run after `break`?', back: 'No — the step and the condition are both skipped.' },
    { front: 'The search pattern?', back: 'Loop through the options; `if` it is the one you want, do your job and `break`.' },
    { front: 'How do you know if a search found anything?', back: 'Use a flag: `let found = false;` before the loop, set it to `true` before `break`, check it after.' }
  ],
  summary: [
    '`break;` leaves a loop **immediately** and jumps to the first line after it.',
    'After `break`, the rest of the body, the step and the condition are all **skipped**.',
    'Put `break` inside an **`if`** so it only happens at the right moment — and put it **last** in that block.',
    'Loops with `break` are perfect for **searching** for the first match.',
    'Use a **flag** like `found` to remember whether the search succeeded.'
  ]
});
