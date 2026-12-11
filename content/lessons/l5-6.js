JSA.lesson({
  id: 'l5-6',
  title: 'Return Values',
  objectives: [
    'Use `return` to send a value back from a function.',
    'Explain that `return` ends the function immediately.',
    'Explain the difference between `console.log` (shows a value) and `return` (hands a value back).',
    'Store and use returned values in variables, calculations and `if` statements.',
    'Predict `undefined` when a function has no `return`.'
  ],
  explanation: [
    'So far our own functions have only **printed** things. But think about `Math.round(4.7)`: it does not print anything — it **hands back** the answer `5` so your program can use it. Today you will make your own functions hand back answers.',
    'The keyword is **`return`**. Inside a function, `return` followed by a value sends that value **back** to the place where the function was called: `function leaguePoints(wins, draws) { return wins * 3 + draws; }`.',
    'When the function finishes, the call is **replaced by the returned value**. So `let points = leaguePoints(5, 2);` works like `let points = 17;`. Calling a function is like asking a question; `return` is the answer coming back to you.',
    '**console.log vs return — the most important idea today.**\n- `console.log` **shows** a value on the screen for *people* to read. Once shown, the program cannot use it.\n- `return` **hands** a value back to the *code*. You can store it, add to it, compare it, pass it to another function — or print it if you want.\nA function that only prints is like a friend who shouts the answer across the playground. A function that returns is like a friend who writes the answer on a note and puts it in your hand.',
    '`return` also **ends the function immediately**. Any lines after a `return` inside the same function never run. That is useful with `if`: as soon as you know the answer, return it and stop.',
    'If a function finishes **without** a `return`, it hands back `undefined`. That is why `let x = printPoints(1, 0);` leaves `x` as `undefined` — the function printed something, but gave nothing back.',
    'Because a call becomes a value, you can use it anywhere a value fits: `leaguePoints(5, 2) + 3`, `if (leaguePoints(4, 4) > 15)`, or `console.log(leaguePoints(1, 1))`.'
  ],
  keyTerms: [
    { term: 'return', meaning: 'A keyword that sends a value back from a function to where it was called, and ends the function straight away.' },
    { term: 'return value', meaning: 'The value a function hands back. The function call is replaced by this value.' },
    { term: 'undefined', meaning: 'What a function gives back if it has no `return` (or `return` with nothing after it).' },
    { term: 'expression', meaning: 'Any piece of code that works out to a value, like `5 + 2`, `score * 3` or `leaguePoints(5, 2)`.' }
  ],
  realLife: {
    emoji: '📝',
    title: 'Shouting vs passing a note',
    text: 'You ask your friend Kofi, "What is 17 times 3?" If Kofi just **shouts** "51!" across the playground, everyone hears it — but you did not write it down, so a minute later you cannot use it. That is `console.log`. If instead Kofi writes **51 on a sticky note and hands it to you**, you can keep it, add it to something, compare it, or show it to someone later. That is `return`. A returning function gives you the answer to *keep and use*.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'console.log shows it; return hands it back',
      columns: [
        { title: 'console.log', emoji: '📢', points: ['Shows a value in the console for **people** to read', 'The program cannot use that value afterwards', 'The function carries on after it', 'A function that only logs gives back `undefined`'] },
        { title: 'return', emoji: '🤲', points: ['Hands a value **back** to the code that called the function', 'You can store it, add to it, compare it or print it', 'Ends the function straight away', 'Nothing is printed unless you choose to print it'] }
      ]
    },
    {
      type: 'steps',
      caption: 'How let lions = leaguePoints(5, 2); works',
      items: [
        { title: 'Call', text: 'JavaScript jumps into `leaguePoints` with `wins` = 5 and `draws` = 2.' },
        { title: 'Work it out', text: 'It calculates `5 * 3 + 2`, which is 17.' },
        { title: 'return 17', text: 'The value 17 is handed back and the function stops.' },
        { title: 'Replace the call', text: 'The call becomes 17, so the line works like `let lions = 17;`.' }
      ]
    }
  ],
  syntax: {
    code: `function functionName(param) {
  return someValue;      // hand the answer back and stop
}

let answer = functionName(argument);   // catch the returned value`,
    notes: [
      '`return` sends **one** value back to where the function was called.',
      'The call is replaced by the returned value, so you can use it anywhere a value fits.',
      'Lines after `return` in the same function never run.',
      'No `return` means the function gives back `undefined`.',
      '`return` is a keyword, not a function — no brackets needed: `return total;`'
    ]
  },
  example: {
    title: 'Football league points',
    code: `function leaguePoints(wins, draws) {
  return wins * 3 + draws;
}

let lions = leaguePoints(5, 2);
let tigers = leaguePoints(4, 4);

console.log("Lions:", lions);
console.log("Tigers:", tigers);
console.log("Both teams together:", lions + tigers);

if (lions > tigers) {
  console.log("The Lions are top of the league!");
} else {
  console.log("The Tigers are top of the league!");
}

function printPoints(wins, draws) {
  console.log(wins * 3 + draws);
}

let saved = printPoints(1, 0);
console.log("Saved value:", saved);`,
    output: `Lions: 17
Tigers: 16
Both teams together: 33
The Lions are top of the league!
3
Saved value: undefined`
  },
  lineByLine: [
    { code: 'return wins * 3 + draws;', explain: 'A win is worth 3 points and a draw 1. The function works out the total and **returns** it — it hands the number back instead of printing it.' },
    { code: 'let lions = leaguePoints(5, 2);', explain: 'The call works out 5 × 3 + 2 = 17 and hands back 17. The line becomes `let lions = 17;`.' },
    { code: 'let tigers = leaguePoints(4, 4);', explain: 'Same function, different arguments: 4 × 3 + 4 = 16. Now `tigers` holds 16.' },
    { code: 'console.log("Both teams together:", lions + tigers);', explain: 'Because the values were returned and stored, we can do maths with them: 17 + 16 = 33.' },
    { code: 'if (lions > tigers) {', explain: 'We can compare returned values too. 17 > 16 is true, so the Lions message prints.' },
    { code: 'function printPoints(wins, draws) {', explain: 'A second version that only **prints** the answer and has no `return`.' },
    { code: 'let saved = printPoints(1, 0);', explain: 'The function prints `3` on the screen, but hands back nothing — so `saved` holds `undefined`.' },
    { code: 'console.log("Saved value:", saved);', explain: 'Proof: **Saved value: undefined**. Printing is not the same as returning!' }
  ],
  mistakes: [
    {
      title: 'Printing when you needed to return',
      wrong: `function double(n) {
  console.log(n * 2);
}
let result = double(4) + 1;
console.log(result);`,
      right: `function double(n) {
  return n * 2;
}
let result = double(4) + 1;
console.log(result);`,
      why: 'The wrong version prints 8 and then **NaN**. `double(4)` hands back `undefined`, and `undefined + 1` is `NaN` (Not a Number). With `return`, `double(4)` becomes 8, so the result is 9.'
    },
    {
      title: 'Writing code after return',
      wrong: `function goalDifference(scored, conceded) {
  return scored - conceded;
  console.log("Calculated!");
}`,
      right: `function goalDifference(scored, conceded) {
  console.log("Calculating...");
  return scored - conceded;
}`,
      why: '`return` ends the function immediately, so the line after it can never run. Put anything you want to happen **before** the `return`.'
    },
    {
      title: 'Throwing the returned value away',
      wrong: `leaguePoints(5, 2);`,
      right: `let points = leaguePoints(5, 2);
console.log(points);`,
      why: 'The function hands back 17, but nobody catches it, so it is lost and nothing appears. Store it in a variable or use it straight away, e.g. `console.log(leaguePoints(5, 2));`.'
    }
  ],
  teacher: {
    overview: 'This is one of the most important lessons in the course. The "aha": **`return` hands a value back to the code; `console.log` only shows it to a person.** A call to a returning function *becomes* its value. Also make sure they see that `return` ends the function and that no `return` means `undefined`. Expect to revisit the console.log vs return difference several times this level.',
    script: [
      'Unplugged: you be the function `double`. A student asks, "double 4?" First, **shout** "8!" and then ask them to add 1 to the number you gave them. (They have nothing written down.) Then **write 8 on a sticky note** and hand it over. Ask them to add 1. (9.) Say: "Shouting is `console.log`. Handing over the note is `return`."',
      'Show: `function leaguePoints(wins, draws) { return wins * 3 + draws; }`. Say: "The call is replaced by the answer." Write `let lions = leaguePoints(5, 2);` and cross out the call, writing 17 above it.',
      'Run the first half of the example. Ask: "Could we have added `lions + tigers` if the function only printed?" (No.)',
      'Run the `printPoints` part. Ask them to predict **Saved value:** before running. Discuss `undefined`.',
      'Show the `double(4) + 1` mistake and the `NaN`. Ask them to explain why, then fix it with `return`.',
      'Show code after `return`. Ask: "Why did *Calculated!* never appear?" (`return` ends the function.)',
      'Practice questions — make sure everyone does p3 (no return) and p7 (the NaN bug).',
      'Quiz. Exit ticket: "Explain console.log vs return using the shout-or-note idea."'
    ],
    questionsToAsk: [
      'What does `return` do? (Hands a value back to where the function was called, and ends the function.)',
      'What does a function give back if it has no `return`? (`undefined`.)',
      'If `square(3)` returns 9, what is `square(3) + 1`? (10.)',
      'Why can\'t you add 1 to the result of a function that only uses `console.log`? (It hands back `undefined`, so you get `NaN`.)'
    ],
    watchFor: [
      'Thinking `return` prints the value. Show that a returning function called on its own line prints nothing.',
      'Using `console.log` inside helper functions out of habit and then wondering why stored results are `undefined`.',
      'Writing code after `return` and expecting it to run.',
      'Writing `return(x)` and thinking `return` is a function. It works, but explain it is a keyword.'
    ],
    explorerTips: 'Repeat the sticky-note game several times with different functions (add one, double, triple). On screen, always store the returned value in a variable first, then print the variable on its own line, so the two steps are visible. Keep functions to a single `return` line.',
    challengerTips: 'Show early returns inside `if` statements and functions that use other functions\' returned values (Challenger section, p10, p11). Ask them to predict nested calls like `addTen(square(3))`. The season-report challenge needs three functions working together.'
  },
  explorer: {
    analogy: 'A function with `return` is like a **vending machine**: the snack drops into the tray and you can pick it up, eat it, share it or save it for later.\n\nA function that only uses `console.log` is like a **TV advert** for the snack: you can see it on the screen, but you cannot pick it up and do anything with it!\n\n- `return` = the snack in your hand (the program can use it).\n- `console.log` = a picture of the snack (just for looking at).'
  },
  challenger: {
    deeper: 'A function can have **several** `return` statements, usually inside `if` blocks — whichever one runs first ends the function. This "return early" style keeps code tidy: once you know the answer, hand it back and stop. Functions can also **use each other\'s returned values**, so you can build bigger answers out of smaller helper functions. A function can return any kind of value: a number, some text, or a boolean (`true`/`false`).',
    code: `function goalDifference(scored, conceded) {
  return scored - conceded;
}

function verdict(scored, conceded) {
  let diff = goalDifference(scored, conceded);
  if (diff > 0) {
    return "Win by " + diff;
  }
  if (diff < 0) {
    return "Loss by " + (conceded - scored);
  }
  return "Draw";
}

console.log(verdict(3, 1));
console.log(verdict(0, 2));
console.log(verdict(2, 2));`,
    output: `Win by 2
Loss by 2
Draw`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What does `return` do inside a function?',
      options: [
        'Prints a value in the console',
        'Sends a value back to where the function was called and ends the function',
        'Restarts the function from the top',
        'Deletes the function'
      ],
      answer: 1,
      hints: ['Think about the sticky note.'],
      solution: '`return` hands a value back to the place where the function was called, and the function stops straight away. It does **not** print anything by itself.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `function triple(n) {
  return n * 3;
}

let answer = triple(5);
console.log(answer);`,
      answer: '15',
      hints: ['What does `triple(5)` hand back?'],
      solution: '`triple(5)` returns 15, which is stored in `answer` and then printed: **15**.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'This function prints but does not return. What is printed?',
      code: `function shout(word) {
  console.log(word + "!");
}

let result = shout("Goal");
console.log(result);`,
      answer: 'Goal!\nundefined',
      hints: ['The function does print something while it runs.', 'But what does it hand back?'],
      solution: 'While running, `shout` prints **Goal!**. It has no `return`, so it hands back `undefined`, which is stored in `result` and printed: **undefined**.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'What is printed?',
      code: `function addOneGoal(goals) {
  return goals + 1;
  console.log("This line is skipped");
}

console.log(addOneGoal(2));`,
      answer: '3',
      hints: ['What happens to a function when it reaches `return`?'],
      solution: '`return goals + 1;` hands back 3 and ends the function, so the next line inside never runs. Only **3** is printed.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the blank so the function hands back the total number of goals.',
      code: `function totalGoals(home, away) {
  ___ home + away;
}

let total = totalGoals(2, 3);
console.log(total);`,
      blanks: [['return']],
      output: '5',
      hints: ['Which keyword hands a value back?'],
      solution: '`return home + away;` hands back 5, which is stored in `total` and printed.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Write a function `goalDifference(scored, conceded)` that **returns** `scored` minus `conceded`. Do not print inside the function.\n\nThe checker will run: `console.log(goalDifference(5, 2));`, `console.log(goalDifference(1, 4));` and `console.log(goalDifference(3, 3) + 10);`',
      starter: 'function goalDifference(scored, conceded) {\n  // return the answer here\n}\n',
      solutionCode: `function goalDifference(scored, conceded) {
  return scored - conceded;
}`,
      check: { output: '3\n-3\n10', tests: 'console.log(goalDifference(5, 2));\nconsole.log(goalDifference(1, 4));\nconsole.log(goalDifference(3, 3) + 10);' },
      hints: ['The body needs only one line.', 'Use `return`, not `console.log` — the checker does the printing.'],
      solution: '`return scored - conceded;` hands back the difference. Because it is returned, the checker can even add 10 to it: 0 + 10 = **10**.'
    },
    {
      id: 'p7', type: 'error',
      q: 'This program prints `90` and then `NaN` instead of `120`. What is wrong?',
      code: `function minutesPlayed(halves) {
  console.log(halves * 45);
}

let total = minutesPlayed(2) + 30;
console.log(total);`,
      options: [
        'The function prints the answer instead of returning it, so `minutesPlayed(2)` gives back `undefined`.',
        '45 should be in quotes.',
        'You cannot add 30 to a function call.',
        '`halves` should be called `minutes`.'
      ],
      answer: 0,
      solutionCode: `function minutesPlayed(halves) {
  return halves * 45;
}

let total = minutesPlayed(2) + 30;
console.log(total);`,
      output: '120',
      hints: ['What does a function hand back if it has no `return`?', 'What is `undefined + 30`?'],
      solution: 'Without `return`, the call hands back `undefined`, and `undefined + 30` is `NaN`. Changing `console.log` to `return` makes the call become 90, so `total` is **120**.'
    },
    {
      id: 'p8', type: 'tf', track: 'explorer',
      q: 'True or false: `console.log` and `return` do exactly the same thing.',
      answer: false,
      hints: ['Shouting the answer vs handing over a note…'],
      solution: '**False.** `console.log` only *shows* a value on the screen. `return` *hands the value back* to the code so it can be stored and used.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Write a function `addOne(n)` that **returns** `n + 1`.\n\nThe checker will run `console.log(addOne(9));` and `console.log(addOne(99));`',
      starter: 'function addOne(n) {\n\n}\n',
      solutionCode: `function addOne(n) {
  return n + 1;
}`,
      check: { output: '10\n100', tests: 'console.log(addOne(9));\nconsole.log(addOne(99));' },
      hints: ['One line in the body, starting with `return`.'],
      solution: '`return n + 1;` hands back one more than the input: 10 and 100.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Returned values can be passed straight into other functions. What is printed?',
      code: `function square(n) {
  return n * n;
}

function addTen(n) {
  return n + 10;
}

console.log(addTen(square(3)));
console.log(square(addTen(1)) - 100);`,
      answer: '19\n21',
      hints: ['Work from the innermost call outwards.', 'Line 2: `addTen(1)` first, then `square` of that.'],
      solution: 'Line 1: `square(3)` is 9, then `addTen(9)` is **19**. Line 2: `addTen(1)` is 11, `square(11)` is 121, and 121 − 100 = **21**.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write a function `matchResult(home, away)` that **returns** `"Home win"` if `home` is bigger, `"Away win"` if `away` is bigger, or `"Draw"` if they are equal.\n\nThe checker will print `matchResult(3, 1)`, `matchResult(0, 2)` and `matchResult(2, 2)`.',
      starter: '',
      solutionCode: `function matchResult(home, away) {
  if (home > away) {
    return "Home win";
  }
  if (away > home) {
    return "Away win";
  }
  return "Draw";
}`,
      check: { output: 'Home win\nAway win\nDraw', tests: 'console.log(matchResult(3, 1));\nconsole.log(matchResult(0, 2));\nconsole.log(matchResult(2, 2));' },
      hints: ['You can have more than one `return` — whichever runs first ends the function.', 'If neither team is bigger, it must be a draw.'],
      solution: 'Each `if` returns as soon as it knows the answer. If neither `if` matches, the scores must be equal, so the last line returns **"Draw"**. No `else` is needed, because `return` already stops the function.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Season report.** Write three functions that all **return** (none of them print):\n- `seasonPoints(wins, draws, losses)` — returns the points (win = 3, draw = 1, loss = 0),\n- `gamesPlayed(wins, draws, losses)` — returns the total number of games,\n- `pointsPerGame(wins, draws, losses)` — **uses the other two functions** and returns points ÷ games, rounded to the nearest whole number with `Math.round`.\n\nThe checker will print `seasonPoints(6, 2, 2)`, `gamesPlayed(6, 2, 2)`, `pointsPerGame(6, 2, 2)` and `pointsPerGame(9, 1, 0)`.',
    starter: 'function seasonPoints(wins, draws, losses) {\n\n}\n\nfunction gamesPlayed(wins, draws, losses) {\n\n}\n\nfunction pointsPerGame(wins, draws, losses) {\n\n}\n',
    solutionCode: `function seasonPoints(wins, draws, losses) {
  return wins * 3 + draws;
}

function gamesPlayed(wins, draws, losses) {
  return wins + draws + losses;
}

function pointsPerGame(wins, draws, losses) {
  let points = seasonPoints(wins, draws, losses);
  let games = gamesPlayed(wins, draws, losses);
  return Math.round(points / games);
}`,
    check: {
      output: '20\n10\n2\n3',
      tests: 'console.log(seasonPoints(6, 2, 2));\nconsole.log(gamesPlayed(6, 2, 2));\nconsole.log(pointsPerGame(6, 2, 2));\nconsole.log(pointsPerGame(9, 1, 0));'
    },
    hints: [
      'Losses are worth 0 points, so `seasonPoints` does not need to add anything for them — but it still has the parameter.',
      'Inside `pointsPerGame`, call the other two functions and store their returned values in variables.',
      'Finally `return Math.round(points / games);`'
    ],
    solution: '`seasonPoints` returns 6 × 3 + 2 = **20**, and `gamesPlayed` returns 6 + 2 + 2 = **10**. `pointsPerGame` reuses both: 20 ÷ 10 = 2, so it returns **2**. For (9, 1, 0): 28 ÷ 10 = 2.8, which rounds to **3**. Because each helper **returns**, the bigger function can build on them.'
  },
  quiz: [
    {
      q: 'What is printed?',
      code: 'function add(a, b) {\n  return a + b;\n}\nlet x = add(2, 3);\nconsole.log(x);',
      options: ['a + b', '23', '5', 'undefined'],
      answer: 2,
      hint: 'The call is replaced by the returned value.',
      explain: '`add(2, 3)` returns 5, which is stored in `x` and printed.'
    },
    {
      q: 'What does a function hand back if it has no `return`?',
      options: ['0', 'undefined', 'null', 'An error'],
      answer: 1,
      hint: 'It is the "nothing here" value.',
      explain: 'A function without `return` hands back `undefined`.'
    },
    {
      q: 'What is printed?',
      code: 'function test() {\n  return "first";\n  return "second";\n}\nconsole.log(test());',
      options: ['first', 'second', 'first second', 'undefined'],
      answer: 0,
      hint: 'What does `return` do to the function?',
      explain: 'The first `return` hands back "first" and ends the function, so the second `return` never runs.'
    },
    {
      q: 'Which sentence is TRUE?',
      options: [
        '`console.log` hands a value back to the program',
        '`return` only shows a value on the screen',
        'They do exactly the same thing',
        '`return` hands a value back to the code; `console.log` only shows it on the screen'
      ],
      answer: 3,
      hint: 'Shout or sticky note?',
      explain: '`return` passes the value back so the program can use it; `console.log` just displays it.'
    },
    {
      q: 'What is printed?',
      code: 'function half(n) {\n  return n / 2;\n}\nconsole.log(half(10) + half(4));',
      options: ['7', '5 2', '14', '52'],
      answer: 0,
      hint: 'Work out each call, then add the returned numbers.',
      explain: '`half(10)` returns 5 and `half(4)` returns 2, so 5 + 2 = **7**.'
    }
  ],
  flashcards: [
    { front: 'What does `return` do?', back: 'Hands a value back to where the function was called, and ends the function.' },
    { front: 'console.log vs return?', back: '`console.log` shows a value to people; `return` hands it back to the code to use.' },
    { front: 'What does a function with no return give back?', back: '`undefined`.' },
    { front: 'What happens to code after `return`?', back: 'It never runs — `return` ends the function.' }
  ],
  summary: [
    '`return value;` hands a value **back** to where the function was called.',
    'The function call is replaced by the returned value, so you can store it, add it, compare it or print it.',
    '`console.log` only **shows** a value; `return` **hands it back** — they are not the same!',
    '`return` ends the function immediately; lines after it never run.',
    'A function without `return` hands back `undefined`.'
  ]
});
