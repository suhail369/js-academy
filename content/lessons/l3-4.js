JSA.lesson({
  id: 'l3-4',
  title: 'else if Chains',
  objectives: [
    'Use `else if` to choose between more than two options.',
    'Explain that JavaScript checks conditions from top to bottom and stops at the first true one.',
    'Put conditions in the right order (biggest or most specific first).',
    'Use a final `else` as a catch-all so every value gets an answer.'
  ],
  explanation: [
    'if/else is great for two choices. But life often has more: a test can earn an A, a B, a C, a D, or "keep practising". For this we chain decisions together with `else if`.',
    '`else if` means **"otherwise, if…"**. It goes between the `if` and the final `else`, and it has its **own condition** in round brackets. You can have as many `else if` parts as you need. The whole thing is called an **else-if chain**.',
    'JavaScript checks the conditions **in order, from top to bottom**. As soon as it finds one that is `true`, it runs that block and **skips all the rest** of the chain, even if later conditions would also be true. At most one block in the chain runs.',
    'That is why **order matters**. If you check `marks >= 60` before `marks >= 90`, someone with 95 marks gets caught by the first check and never reaches the A! Rule of thumb for `>=` checks: put the **biggest** number first and work downwards.',
    'The final `else` is a **catch-all**: it runs only if *none* of the conditions above it were true. It is optional, but it is a great safety net, because it means every possible value gets an answer.',
    'Because the chain stops at the first true condition, each `else if` already *knows* that the ones above it were false. So `else if (marks >= 80)` really means "80 or more, but we already know it is under 90". Each group of values that gets the same result is called a **band**.'
  ],
  keyTerms: [
    { term: 'else if', meaning: '"Otherwise, if…": an extra condition that is only checked when every condition above it was false.' },
    { term: 'else-if chain', meaning: 'An `if`, followed by one or more `else if` parts, usually ending with an `else`. At most one block runs.' },
    { term: 'catch-all', meaning: 'The final `else` of a chain. It runs when none of the conditions were true.' },
    { term: 'band', meaning: 'A range of values that all get the same result, like 80 to 89 earning a B.' }
  ],
  realLife: {
    emoji: '🪙',
    title: 'A coin-sorting machine',
    text: 'A coin sorter has a ramp with holes in it, **smallest hole first**. Each coin rolls down and drops through the **first** hole it fits. A small coin never reaches the big holes further along. If someone built the ramp with the biggest hole first, every coin would fall straight into it and nothing would be sorted! An else-if chain works the same way: each value drops into the **first** condition it matches, so the order you write them in really matters.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'The chain is checked from the top. The first "yes" wins, and everything below it is skipped.',
      nodes: [
        { kind: 'start', text: 'Start' },
        { kind: 'process', text: 'let marks = 84;' },
        { kind: 'decision', text: 'marks >= 90?', yes: 'Grade A, then stop checking', no: 'Check the next condition' },
        { kind: 'decision', text: 'marks >= 80?', yes: 'Grade B, then stop checking', no: 'Check the next condition' },
        { kind: 'decision', text: 'marks >= 70?', yes: 'Grade C, then stop checking', no: 'Check the next condition' },
        { kind: 'decision', text: 'marks >= 60?', yes: 'Grade D, then stop checking', no: 'Go to the final else' },
        { kind: 'process', text: 'else: "Not graded yet: keep practising!"' },
        { kind: 'end', text: 'Print "Report card finished."' }
      ]
    },
    {
      type: 'table',
      caption: 'The grade bands, and which part of the chain catches each one.',
      headers: ['Marks', 'Result', 'Caught by'],
      rows: [
        ['90 to 100', 'Grade A', 'if (marks >= 90)'],
        ['80 to 89', 'Grade B', 'else if (marks >= 80)'],
        ['70 to 79', 'Grade C', 'else if (marks >= 70)'],
        ['60 to 69', 'Grade D', 'else if (marks >= 60)'],
        ['0 to 59', 'Keep practising', 'the final else']
      ]
    }
  ],
  syntax: {
    code: 'if (condition1) {\n  // runs if condition1 is true\n} else if (condition2) {\n  // runs if condition1 is false and condition2 is true\n} else {\n  // runs if none of the conditions were true\n}',
    notes: [
      'Add as many `else if (…) { }` parts as you need.',
      'Conditions are checked top to bottom. The first true one wins and the rest are skipped.',
      'The final `else` has no condition and is optional. It catches everything else.',
      'Write `else if` as two words with a space, and the final `else` must come last.'
    ]
  },
  example: {
    title: 'Report card grade',
    code: `let marks = 84; // try 95, 72, 60, 59 and 41

console.log("Maya scored " + marks + " out of 100.");

if (marks >= 90) {
  console.log("Grade A: Outstanding!");
} else if (marks >= 80) {
  console.log("Grade B: Great work!");
} else if (marks >= 70) {
  console.log("Grade C: Good effort.");
} else if (marks >= 60) {
  console.log("Grade D: Getting there.");
} else {
  console.log("Not graded yet: keep practising!");
}

console.log("Report card finished.");`,
    output: `Maya scored 84 out of 100.
Grade B: Great work!
Report card finished.`
  },
  lineByLine: [
    { code: 'let marks = 84;', explain: 'Our pretend test result. Change it and run again to try every band.' },
    { code: 'if (marks >= 90) {', explain: 'First check: is 84 at least 90? No (`false`), so this block is skipped and JavaScript moves to the next condition.' },
    { code: '} else if (marks >= 80) {', explain: 'Second check: is 84 at least 80? **Yes!** This block runs, and then JavaScript jumps right past the end of the whole chain.' },
    { code: '  console.log("Grade B: Great work!");', explain: 'The only grade line that prints.' },
    { code: '} else if (marks >= 70) {', explain: 'Never even checked! 84 is at least 70 too, but the chain already found its answer and stopped.' },
    { code: '} else {', explain: 'The catch-all. It only runs when every condition above was false, which means marks below 60.' },
    { code: 'console.log("Report card finished.");', explain: 'Outside the chain, so it always runs.' }
  ],
  mistakes: [
    {
      title: 'Putting the conditions in the wrong order',
      wrong: `let marks = 95;
if (marks >= 60) {
  console.log("Grade D");
} else if (marks >= 90) {
  console.log("Grade A");
}`,
      right: `let marks = 95;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 60) {
  console.log("Grade D");
}`,
      why: '95 is at least 60, so the **first** check is already true and the chain stops there: a top student gets a D! With `>=` checks, start with the biggest number and work down.'
    },
    {
      title: 'Using separate ifs instead of a chain',
      wrong: `let marks = 95;
if (marks >= 90) {
  console.log("Grade A");
}
if (marks >= 80) {
  console.log("Grade B");
}`,
      right: `let marks = 95;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 80) {
  console.log("Grade B");
}`,
      why: 'Separate `if` statements are **all** checked, so 95 prints both "Grade A" and "Grade B". The word `else` is what links them into a chain where only the first true one runs.'
    },
    {
      title: 'Writing elseif as one word',
      wrong: `if (marks >= 90) {
  console.log("Grade A");
} elseif (marks >= 80) {
  console.log("Grade B");
}`,
      right: `if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 80) {
  console.log("Grade B");
}`,
      why: 'JavaScript has no `elseif` keyword (some other languages do). It must be two words: `else if`. Otherwise you get a syntax error.'
    },
    {
      title: 'Putting the final else too early',
      wrong: `if (marks >= 90) {
  console.log("Grade A");
} else {
  console.log("Keep practising");
} else if (marks >= 80) {
  console.log("Grade B");
}`,
      right: `if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 80) {
  console.log("Grade B");
} else {
  console.log("Keep practising");
}`,
      why: 'The plain `else` catches *everything* that is left, so nothing can come after it. It must always be the **last** part of the chain, or you get *"Unexpected token \'else\'"*.'
    }
  ],
  teacher: {
    overview: 'Two ideas: (1) the chain is checked **top to bottom** and **stops at the first true condition**; (2) therefore **order matters**. The big aha is the "95 marks gets a D" bug: once they understand why it happens, they understand chains. Also stress the difference between a chain (at most one block runs) and separate ifs (every true one runs).',
    script: [
      'Unplugged: make four paper "gates" labelled ">= 90", ">= 80", ">= 70", ">= 60", plus a box labelled "else". Lay them in a line. Give a student a card with 84 on it and let them walk past the gates in order, stopping at the **first** gate that says yes.',
      'Now swap the gates into the wrong order (">= 60" first). Walk a card with 95 through. Ask: "Is that fair?" Discuss why the order matters.',
      'Write the syntax on paper. Point out that each `else if` has its own condition, but the final `else` does not.',
      'Open the example. Try 95, 84, 72, 60, 59, 41 and 100. Predict each one first. Spend extra time on 60 and 59 (the boundary).',
      'Ask: "When marks is 84, does JavaScript ever check `marks >= 70`?" (No, it already stopped.)',
      'Show the separate-ifs mistake: 95 gets both an A and a B. Then show how adding `else` fixes it.',
      'Practice questions and the mini quiz. Challengers can try the leap-year challenge.'
    ],
    questionsToAsk: [
      'When marks is 84, how many conditions does JavaScript check? (Two: `>= 90` is false, `>= 80` is true, then it stops.)',
      'Why must `marks >= 90` come before `marks >= 80`? (Otherwise 95 would match `>= 80` first and get a B.)',
      'When does the final else run? (Only when none of the conditions above it were true.)',
      'What is the difference between an else-if chain and several separate ifs? (In a chain at most one block runs; with separate ifs every true one runs.)'
    ],
    watchFor: [
      'Checking the smallest band first with `>=` conditions.',
      'Thinking every true condition in a chain runs.',
      'Writing `elseif` or putting a condition on the final `else`.',
      'Skipping boundary tests (59, 60, 89, 90).'
    ],
    explorerTips: 'Use the paper gates for as long as they help, and let the student physically walk numbers through them. Start with a chain of just three options (if / else if / else) before building up to five. Keep a printed band table next to the keyboard while they code.',
    challengerTips: 'Show that `<` checks work too, but then you go smallest first (see the deeper section). Ask them to explain why `else if (marks >= 80)` does not need to say "and less than 90". Set the leap-year challenge, which only works with exactly the right order of checks.'
  },
  explorer: {
    analogy: 'Imagine asking a row of friends one question each, **in order**:\n\n- Friend 1: "Is it 90 or more?" → "No."\n- Friend 2: "Is it 80 or more?" → "**Yes!** It is a B."\n\nAs soon as someone says yes, you **stop asking** and do what they say. You never bother asking the friends further down the line. And if everyone says no, the last friend (the `else`) always has an answer ready: "Keep practising!"'
  },
  challenger: {
    deeper: 'The "biggest first" rule is for `>=` checks. If you use `<` checks instead, you go **smallest first**: `if (marks < 60) … else if (marks < 70) …`. Both are correct, as long as each band is caught by the right check. Another useful pattern is to **store** the result in a variable inside the chain and use it later, which keeps *deciding* separate from *displaying*. Below, "U" stands for "ungraded". Notice that no band needs two conditions: reaching `else if (marks < 70)` already proves that `marks` is not below 60.',
    code: `let marks = 67;
let grade = "";

if (marks < 60) {
  grade = "U";
} else if (marks < 70) {
  grade = "D";
} else if (marks < 80) {
  grade = "C";
} else if (marks < 90) {
  grade = "B";
} else {
  grade = "A";
}

console.log("Grade: " + grade);`,
    output: `Grade: D`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'JavaScript is checking an else-if chain. What happens when it finds the first true condition?',
      options: ['It runs every block below it too', 'It runs that block and skips the rest of the chain', 'It goes back to the top and starts again', 'It runs that block and then the final else as well'],
      answer: 1,
      hints: ['Remember the coin sorter: does a coin keep rolling after it drops through a hole?'],
      solution: 'It runs **that one block** and then jumps past the end of the chain. No other condition in the chain is checked, and the final `else` does not run.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `let minutesRead = 45;
if (minutesRead >= 60) {
  console.log("Gold reading badge");
} else if (minutesRead >= 30) {
  console.log("Silver reading badge");
} else if (minutesRead >= 10) {
  console.log("Bronze reading badge");
} else {
  console.log("Keep reading!");
}`,
      answer: 'Silver reading badge',
      hints: ['Check the conditions from the top. Which is the first one that is true for 45?'],
      solution: '`45 >= 60` is false. `45 >= 30` is true, so it prints **Silver reading badge** and stops. (45 is also at least 10, but that check is never reached.)'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: the final `else` in a chain needs a condition in round brackets.',
      answer: false,
      hints: ['What is the job of the catch-all?'],
      solution: '**False.** The final `else` never has a condition. It catches every value that none of the conditions above it matched.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Sports day! Fill in the blanks so the right medal is printed for each finishing position.',
      code: `let position = 2;
if (position === 1) {
  console.log("Gold medal!");
} ___ (position === 2) {
  console.log("Silver medal!");
} else if (position === 3) {
  console.log("Bronze medal!");
} ___ {
  console.log("Well run!");
}`,
      blanks: [['else if'], ['else']],
      output: 'Silver medal!',
      hints: ['The first blank has a condition after it. The second does not.', 'One blank is two words, the other is one word.'],
      solution: 'The first blank is `else if` (it has its own condition) and the second is `else` (the catch-all, no condition). Position 2 prints **Silver medal!**'
    },
    {
      id: 'p5', type: 'error',
      q: 'Ella scored 92, but this program says she got a C. What is wrong?',
      code: `let marks = 92;
if (marks >= 70) {
  console.log("Grade C");
} else if (marks >= 80) {
  console.log("Grade B");
} else if (marks >= 90) {
  console.log("Grade A");
}`,
      options: [
        'There is no final else, so the chain is broken.',
        '`else if` only works with `===`.',
        'The checks are in the wrong order: `marks >= 70` is already true for 92, so the chain stops there.',
        '92 is too big to store in a variable.'
      ],
      answer: 2,
      solutionCode: `let marks = 92;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 80) {
  console.log("Grade B");
} else if (marks >= 70) {
  console.log("Grade C");
}`,
      output: 'Grade A',
      hints: ['Walk 92 through the chain from the top. Which condition is the first true one?', 'With `>=` checks, which number should be tested first?'],
      solution: 'The chain stops at the **first** true condition, and `92 >= 70` is true straight away. Reorder the checks from biggest to smallest (90, 80, 70) and 92 correctly gets **Grade A**. (A final else is optional, so that is not the bug.)'
    },
    {
      id: 'p6', type: 'code',
      q: '**Chilli rating.** Write an else-if chain for `let chilliRating = 7;`:\n- 8 or more: `Volcano hot!`\n- 5 or more: `Spicy`\n- 2 or more: `Mild`\n- anything else: `Not spicy at all`',
      starter: `let chilliRating = 7;

// Your else-if chain goes here
`,
      solutionCode: `let chilliRating = 7;

if (chilliRating >= 8) {
  console.log("Volcano hot!");
} else if (chilliRating >= 5) {
  console.log("Spicy");
} else if (chilliRating >= 2) {
  console.log("Mild");
} else {
  console.log("Not spicy at all");
}`,
      check: { output: 'Spicy' },
      hints: ['Start with the biggest number (8) and work down.', 'The last option has no number, so it belongs in the final `else`.'],
      solution: '7 is not 8 or more, but it is 5 or more, so it prints **Spicy**. Test the boundaries too: 8 should be "Volcano hot!", 2 should be "Mild" and 1 should be "Not spicy at all".'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let hour = 14;
if (hour < 12) {
  console.log("Good morning!");
} else if (hour < 18) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}`,
      options: ['Good morning!', 'Good afternoon!', 'Good evening!', 'All three'],
      answer: 1,
      hints: ['Is 14 less than 12? Is 14 less than 18?'],
      solution: '`14 < 12` is false. `14 < 18` is true, so it prints **Good afternoon!** and stops.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: '**Sticker chart.** For `let stickers = 10;` print `Prize time!` if there are 10 or more, `Halfway there!` if there are 5 or more, and `Keep collecting!` otherwise.',
      starter: `let stickers = 10;

// if ... else if ... else ...
`,
      solutionCode: `let stickers = 10;

if (stickers >= 10) {
  console.log("Prize time!");
} else if (stickers >= 5) {
  console.log("Halfway there!");
} else {
  console.log("Keep collecting!");
}`,
      check: { output: 'Prize time!' },
      hints: ['Three options means: `if`, then `else if`, then `else`.', 'Check 10 first, then 5.'],
      solution: '10 is "10 or more", so it prints **Prize time!** Try 7 (Halfway there!) and 2 (Keep collecting!) to test the other branches.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'A chain followed by a separate `if`. Trace it carefully. What is printed?',
      code: `let points = 75;
if (points > 50) {
  console.log("A");
} else if (points > 70) {
  console.log("B");
} else {
  console.log("C");
}
if (points > 70) {
  console.log("D");
}`,
      answer: 'A\nD',
      hints: ['In the chain, which condition is true first?', 'The last `if` is not part of the chain. It is checked on its own.'],
      solution: 'In the chain, `75 > 50` is true, so **A** prints and the chain stops (B is never checked, even though `75 > 70` is true). The final `if` is separate, so it is checked too: `75 > 70` is true, so **D** prints.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'Explain why the order of conditions matters in an else-if chain. Use your own example with numbers to show what goes wrong in the wrong order.',
      hints: ['What does JavaScript do as soon as it finds a true condition?', 'Think of a value that would match more than one condition.'],
      solution: 'JavaScript checks the conditions from the top and **stops at the first true one**. A value can match several conditions (95 is at least 90, at least 80 *and* at least 60), so whichever of those comes first wins. If `marks >= 60` comes first, 95 gets a D and never reaches the A check. Putting the biggest threshold first means each value is caught by the band it really belongs to.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Leap year detector.** A year is a leap year if it divides exactly by 4. **But** years that divide exactly by 100 are *not* leap years. **But** years that divide exactly by 400 *are* leap years after all!\n\nStart with `let year = 1900;` and print either `1900 is a leap year` or `1900 is not a leap year`. Use the remainder operator `%` and an else-if chain. Think hard about the order! Then test your program with 2024, 2000 and 2023.',
    starter: `let year = 1900;

// Your else-if chain goes here
`,
    solutionCode: `let year = 1900;

if (year % 400 === 0) {
  console.log(year + " is a leap year");
} else if (year % 100 === 0) {
  console.log(year + " is not a leap year");
} else if (year % 4 === 0) {
  console.log(year + " is a leap year");
} else {
  console.log(year + " is not a leap year");
}`,
    check: { output: '1900 is not a leap year' },
    hints: [
      '`year % 4 === 0` is true when the year divides exactly by 4 (the remainder is 0).',
      '1900 divides by 4 *and* by 100. Which rule should win? Check the most specific rule first.',
      'Order: divides by 400 → leap; otherwise divides by 100 → not leap; otherwise divides by 4 → leap; otherwise → not leap.'
    ],
    solution: 'Check the **most specific** rule first. `1900 % 400` is 300, so not the first branch. `1900 % 100` is 0, so the second branch prints **1900 is not a leap year** and the chain stops. If you checked `% 4` first, 1900 would wrongly be called a leap year. Test results: 2024 is a leap year (third branch), 2000 is a leap year (first branch), 2023 is not (final else).'
  },
  quiz: [
    {
      q: 'What does `else if` let you do?',
      options: ['Repeat code many times', 'Choose between more than two options', 'Create a new variable', 'End the program early'],
      answer: 1,
      hint: 'if/else gives two choices. What if you need more?',
      explain: '`else if` adds extra conditions, so a program can choose between three, four or more options.'
    },
    {
      q: 'What does this print?',
      code: 'let kmh = 25;\nif (kmh > 100) {\n  console.log("Racing car");\n} else if (kmh > 20) {\n  console.log("Bicycle");\n} else if (kmh > 5) {\n  console.log("Jogger");\n} else {\n  console.log("Snail");\n}',
      options: ['Snail', 'Jogger', 'Racing car', 'Bicycle'],
      answer: 3,
      hint: 'Find the first condition that is true for 25.',
      explain: '`25 > 100` is false, `25 > 20` is true, so it prints "Bicycle" and stops.'
    },
    {
      q: 'A chain gives grades using `>=` checks. Which condition should come FIRST?',
      options: ['marks >= 90', 'marks >= 60', 'marks >= 70', 'It does not matter'],
      answer: 0,
      hint: 'Which check would wrongly catch a top score if it came first?',
      explain: 'With `>=` checks, start with the biggest number. Otherwise high marks get caught by a lower band first.'
    },
    {
      q: 'When does the final `else` run?',
      options: ['Always', 'When the first condition is true', 'When none of the conditions above it are true', 'Only when there are exactly two else ifs'],
      answer: 2,
      hint: 'It is the catch-all.',
      explain: 'The final `else` only runs if every condition above it was false.'
    },
    {
      q: 'How many blocks run in an if / else if / else chain?',
      options: ['All the blocks whose conditions are true', 'Exactly one', 'Exactly two', 'None, else if blocks are skipped'],
      answer: 1,
      hint: 'The chain stops at the first true condition, and the final else catches the rest.',
      explain: 'The first true condition runs its block and the chain stops. If none are true, the final else runs. Either way, exactly one block runs.'
    }
  ],
  flashcards: [
    { front: 'What does `else if` mean?', back: '"Otherwise, if…": an extra condition checked only when everything above it was false.' },
    { front: 'In what order are the conditions in a chain checked?', back: 'Top to bottom. The first true one runs and the rest are skipped.' },
    { front: 'With `>=` checks, which number goes first?', back: 'The biggest one, then work downwards.' },
    { front: 'What is the final `else` for?', back: 'A catch-all: it runs when none of the conditions were true.' },
    { front: 'Chain or separate ifs: which can run more than one block?', back: 'Separate ifs. In a chain, only one block runs.' }
  ],
  summary: [
    '`else if` adds more conditions, so a program can choose between many options.',
    'Conditions are checked **top to bottom**, and the chain **stops at the first true one**.',
    'Order matters! With `>=` checks, put the biggest number first.',
    'The final `else` is a catch-all with no condition, and it must come last.',
    'A chain runs at most one block; separate `if` statements can run several.'
  ]
});
