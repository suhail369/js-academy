JSA.lesson({
  id: 'l1-8',
  title: 'Talking with console.log()',
  objectives: [
    'Show text (strings) and numbers with `console.log`, and explain the difference between them.',
    'Use `console.log` to calculate with `+`, `-`, `*` and `/`.',
    'Show several values in one `console.log` by separating them with commas.',
    'Put quotes inside text, and use `"\\n"` to start a new line.',
    'Explain why `"2 + 2"` shows `2 + 2` but `2 + 2` shows `4`.'
  ],
  explanation: [
    '`console.log` is your program\'s **voice**. Right now it is the only way your programs can talk to you, so let\'s learn everything it can do.',
    '**Text and numbers.** Text must go inside quotes — remember, text in quotes is called a **string**. Numbers do **not** need quotes: `console.log(42);` shows `42`. Numbers can be whole (`7`) or have a decimal point (`3.5`).',
    '**Doing maths.** JavaScript is a brilliant calculator. Use `+` to add, `-` to subtract, `*` (a star) to multiply and `/` (a forward slash) to divide. Keyboards have no × or ÷ keys, so programmers use `*` and `/` instead. `console.log(6 * 7);` shows `42`. JavaScript **works out the answer first**, then shows it.',
    '**"2 + 2" or 2 + 2?** This is a big one. `console.log("2 + 2");` shows `2 + 2`, because anything inside quotes is just text — the characters 2, space, plus, space, 2. But `console.log(2 + 2);` with no quotes shows `4`, because JavaScript sees a calculation and works it out. Quotes mean "show this exactly as it is".',
    '**Several things at once.** Put commas between the things you want to show: `console.log("Score:", 10);` shows `Score: 10`. The console puts **one space** between each item. You can mix text, numbers and calculations: `console.log("Apples:", 3 + 2, "Pears:", 4);` shows `Apples: 5 Pears: 4`.',
    '**Quotes inside text.** An apostrophe is fine inside double quotes: `"I\'m ready!"`. But a double quote inside double quotes would end the string too early. Two fixes: wrap the text in single quotes instead — `\'She said "hi"\'` — or put a **backslash** `\\` before each inner quote: `"She said \\"hi\\""`. The backslash is called an **escape character**: it tells JavaScript "the next character is part of the text, not the end of the string".',
    '**New lines.** Inside a string, `\\n` (backslash, then the letter n) means **"start a new line here"**. So `console.log("Line one\\nLine two");` shows two lines. Watch out: it must be a **back**slash `\\`, not a forward slash `/`. And to show an empty line, use `console.log("");`.'
  ],
  keyTerms: [
    { term: 'string', meaning: 'Text inside quotes, such as `"Score:"`. It is shown exactly as written.' },
    { term: 'number', meaning: 'A numeric value like `42` or `3.5`, written without quotes. JavaScript can calculate with it.' },
    { term: 'operator', meaning: 'A symbol that does a job with values, such as `+`, `-`, `*` (multiply) and `/` (divide).' },
    { term: 'calculation', meaning: 'A sum that JavaScript works out, such as `25 + 17`. It must be written without quotes.' },
    { term: 'escape character', meaning: 'The backslash `\\`. It gives the next character a special meaning, e.g. `\\"` for a quote inside a string.' },
    { term: 'new line `\\n`', meaning: 'A backslash followed by `n` inside a string. It starts a new line in the output.' }
  ],
  realLife: {
    emoji: '🏟️',
    title: 'The stadium scoreboard',
    text: 'A stadium scoreboard is a lot like `console.log`. It shows **words** ("GOAL!", "HALF TIME") exactly as they are typed in — those are **strings**. It shows **numbers** like the score. It can **calculate**, too: add up the goals, or count the minutes played. It puts several things on one line with gaps between them ("Tigers 3 Eagles 2") — just like the **commas** in `console.log`. And when the message is too long, it moves to a **new line** — like `\\n`.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'With quotes: shown exactly as typed. Without quotes: calculated.',
      columns: [
        { title: 'console.log("2 + 2");', emoji: '📝', points: ['The quotes make it a string (text)', 'JavaScript does not calculate it', 'Shows: 2 + 2'] },
        { title: 'console.log(2 + 2);', emoji: '🧮', points: ['No quotes, so it is a calculation', 'JavaScript works out the answer first', 'Shows: 4'] }
      ]
    },
    {
      type: 'table',
      caption: 'What console.log shows',
      headers: ['Code', 'Output'],
      rows: [
        ['console.log("Hi!");', 'Hi!'],
        ['console.log(7);', '7'],
        ['console.log(10 - 3);', '7'],
        ['console.log(4 * 5);', '20'],
        ['console.log(9 / 2);', '4.5'],
        ['console.log("Lives:", 3);', 'Lives: 3'],
        ['console.log("I\'m here");', 'I\'m here'],
        ['console.log("Top\\nBottom");', 'Top (then Bottom on the next line)']
      ]
    }
  ],
  syntax: {
    code: `console.log("Some text");        // text (a string) goes in quotes
console.log(42);                 // numbers need no quotes
console.log(5 + 3);              // a calculation: shows 8
console.log("Score:", 10);       // commas: shows Score: 10
console.log("Line 1\\nLine 2");   // \\n starts a new line`,
    notes: [
      'Maths operators: `+` add, `-` subtract, `*` multiply, `/` divide.',
      'Commas separate the items. The console shows them with one space between each.',
      'Inside a double-quoted string, write `\\"` to show a double quote. Apostrophes need no backslash.',
      '`\\n` uses a **back**slash. A forward slash `/n` is just two ordinary characters.'
    ]
  },
  example: {
    title: 'Video game level report',
    code: `console.log("*** LEVEL 3 COMPLETE ***");
console.log("Player:", "Mei");
console.log("Coins collected:", 25 + 17);
console.log("Stars earned:", 3, "out of", 3);
console.log("Bonus points:", 50 * 2);
console.log("Gems for each of 4 teammates:", 100 / 4);
console.log("2 + 2");
console.log(2 + 2);
console.log("I'm the champion! The boss said \\"Well played!\\"");
console.log("Next level:\\nThe Ice Caves");`,
    output: `*** LEVEL 3 COMPLETE ***
Player: Mei
Coins collected: 42
Stars earned: 3 out of 3
Bonus points: 100
Gems for each of 4 teammates: 25
2 + 2
4
I'm the champion! The boss said "Well played!"
Next level:
The Ice Caves`
  },
  lineByLine: [
    { code: 'console.log("Player:", "Mei");', explain: 'Two strings separated by a comma. The console shows them with a space between: `Player: Mei`.' },
    { code: 'console.log("Coins collected:", 25 + 17);', explain: 'The text is shown as it is. `25 + 17` has no quotes, so JavaScript calculates it first (42), then shows it.' },
    { code: 'console.log("Stars earned:", 3, "out of", 3);', explain: 'Four items: string, number, string, number. Each gap between items becomes one space.' },
    { code: 'console.log("Bonus points:", 50 * 2);', explain: '`*` means multiply, so `50 * 2` is worked out as 100.' },
    { code: 'console.log("Gems for each of 4 teammates:", 100 / 4);', explain: '`/` means divide. 100 gems shared between 4 teammates is 25 each.' },
    { code: 'console.log("2 + 2");', explain: 'Quotes! So this is just text and is shown exactly as typed: `2 + 2`.' },
    { code: 'console.log(2 + 2);', explain: 'No quotes, so JavaScript calculates: `4`. Compare it with the line above — the quotes make all the difference.' },
    { code: 'console.log("I\'m the champion! The boss said \\"Well played!\\"");', explain: 'The apostrophe in `I\'m` is fine inside double quotes. Each `\\"` is an **escaped** quote: the backslash says "this quote is part of the text", so the string does not end early. The backslashes themselves are not shown.' },
    { code: 'console.log("Next level:\\nThe Ice Caves");', explain: '`\\n` means "new line", so one `console.log` makes **two** lines of output.' }
  ],
  mistakes: [
    {
      title: 'Putting quotes around a calculation',
      wrong: `console.log("10 + 5");`,
      right: `console.log(10 + 5);`,
      why: 'With quotes, `"10 + 5"` is just text, so it shows `10 + 5`. Without quotes, JavaScript calculates and shows `15`.'
    },
    {
      title: 'Double quotes inside double quotes',
      wrong: `console.log("The coach said "Run!"");`,
      right: `console.log("The coach said \\"Run!\\"");`,
      why: 'The second `"` ends the string early, leaving `Run!` outside it, which JavaScript cannot understand — `SyntaxError`. Escape the inner quotes with a backslash (`\\"`), or wrap the whole text in single quotes instead.'
    },
    {
      title: 'Forgetting the comma',
      wrong: `console.log("Score:" 10);`,
      right: `console.log("Score:", 10);`,
      why: 'Without the comma, JavaScript does not know where one item ends and the next begins, so you get a `SyntaxError` (*missing ) after argument list*). Put a comma between every item.'
    },
    {
      title: 'Using x to multiply',
      wrong: `console.log(3 x 4);`,
      right: `console.log(3 * 4);`,
      why: 'In JavaScript, `x` is just a letter, not a times sign, so this causes a `SyntaxError`. Use the star `*` to multiply.'
    },
    {
      title: 'Using a forward slash for a new line',
      wrong: `console.log("Line one/nLine two");`,
      right: `console.log("Line one\\nLine two");`,
      why: 'No error appears, but it shows `Line one/nLine two` on one line. A new line needs a **back**slash: `\\n`.'
    }
  ],
  teacher: {
    overview: 'This lesson turns `console.log` into a real tool: strings vs numbers, calculations, commas, escaped quotes and `\\n`. The single most important "aha" is **quotes mean "show exactly as typed"; no quotes means "work it out"** — the `"2 + 2"` vs `2 + 2` comparison. Everything else builds on that.',
    script: [
      'Write two lines on paper: `console.log("2 + 2");` and `console.log(2 + 2);`. Ask: "Will these show the same thing?" Let them guess, then run both in the Playground. Discuss why.',
      'Say: "Quotes are like a glass box: whatever is inside is shown exactly as it is. Without the box, JavaScript gets to work on it."',
      'Introduce the operators. Ask: "There is no × key on the keyboard — what do you think programmers use?" Show `*` and `/`. Let them try a few sums from their maths homework.',
      'Show commas: `console.log("Lives:", 3);`. Point out that the console adds the space. Let them build a line with four items.',
      'Quotes inside text: try `console.log("She said "hi"");` — see the error. Ask: "Where does JavaScript think the string ends?" Then show both fixes: single quotes outside, or `\\"`.',
      'New lines: show `console.log("Top\\nBottom");`. Then show the `/n` mistake and ask them to spot the difference.',
      'Run the full example and go through the line-by-line explanations together.',
      'Practice questions, the match-report challenge and the mini quiz.'
    ],
    questionsToAsk: [
      'What does `console.log("5 + 5");` show? (`5 + 5` — it is text in quotes.)',
      'What does `console.log(5 + 5);` show? (`10` — JavaScript calculates it.)',
      'Which symbol do we use to multiply in JavaScript? (`*`)',
      'What does the comma do in `console.log("Age:", 12);`? (Separates the items; the console puts a space between them.)',
      'How do you start a new line inside a string? (`\\n` — with a backslash.)'
    ],
    watchFor: [
      'Putting quotes around sums and being surprised the answer is not calculated.',
      'Writing `x` instead of `*`, or `÷` instead of `/`.',
      'Adding their own spaces before commas or inside the text and getting double spaces (`"Score: ", 10` shows two spaces).',
      'Using `/n` instead of `\\n`.'
    ],
    explorerTips: 'Spend most of the time on the "2 + 2" comparison and on simple sums. Use the "glass box" idea for quotes. Let them invent their own scoreboard lines with one comma first, then two. Save escaped quotes for the end, or for a second session.',
    challengerTips: 'Introduce the order of operations (the challenger section): `2 + 3 * 4` is 14, not 20. Ask them to draw ASCII-art pictures with a single `console.log` and several `\\n`s. Challenge: show a backslash itself (`\\\\`).'
  },
  explorer: {
    analogy: 'Think of **quotes as a glass display box** in a museum.\n\n- Whatever is inside the box is shown **exactly as it is** — nobody touches it. `"2 + 2"` stays as 2 + 2.\n- Things **outside** a box are worked on. `2 + 2` gets added up, and the answer `4` is shown.\n- **Commas** are like the gaps between the display cases: each item is shown with a space before the next one.\n- `\\n` is like a sign that says **"continue on the next shelf"**.'
  },
  challenger: {
    deeper: '**Order of operations.** JavaScript follows the same rules as maths (you may know them as BIDMAS or BODMAS): `*` and `/` are done **before** `+` and `-`. So `2 + 3 * 4` is `2 + 12` = **14**, not 20. Use **brackets** to choose your own order: `(2 + 3) * 4` = **20**. (You will see much more of this in Level 2.)\n\n**More escape sequences.** The backslash can do other jobs inside a string:\n- `\\n` — new line\n- `\\"` — a double quote\n- `\\\'` — a single quote\n- `\\\\` — a backslash itself (one backslash shown)\n\n**Text and numbers look the same in the console.** `console.log("7");` and `console.log(7);` both show `7`, but the first is a string and the second is a number. Some browser consoles colour numbers differently to help you tell them apart. The difference really matters once you start doing maths with them — more on that in Level 2.',
    code: `console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
console.log("Path: C:\\\\games\\\\snake");`,
    output: `14
20
Path: C:\\games\\snake`
  },
  practice: [
    {
      id: 'p1', type: 'predict',
      q: 'What does this program show?',
      code: `console.log("5 + 5");
console.log(5 + 5);`,
      answer: '5 + 5\n10',
      hints: ['One line has quotes and one does not.', 'Quotes mean "show exactly as typed".'],
      solution: 'The first line is a string, so it shows `5 + 5` exactly. The second has no quotes, so JavaScript calculates it and shows `10`.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'Which symbol do you use to **multiply** in JavaScript?',
      options: ['x', '×', '*', '#'],
      answer: 2,
      hints: ['Keyboards do not have a × key. Programmers use a star instead.'],
      solution: 'The star `*` means multiply: `console.log(3 * 4);` shows `12`. A letter `x` causes an error.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What does this show?',
      code: `console.log("Apples:", 3, "Pears:", 4);`,
      answer: 'Apples: 3 Pears: 4',
      hints: ['There are four items. How many spaces will the console add?'],
      solution: 'The console shows the four items with one space between each: `Apples: 3 Pears: 4`.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blank so the program shows `4 + 4 = 8`. Let JavaScript do the maths!',
      code: `console.log("4 + 4 =", ___);`,
      blanks: [['4 + 4', '4+4', '8']],
      output: '4 + 4 = 8',
      hints: ['The first part is text in quotes. The second part should be a calculation, without quotes.'],
      solution: '`console.log("4 + 4 =", 4 + 4);` — the string shows `4 + 4 =` as written, and the calculation `4 + 4` (no quotes) is worked out to `8`.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Using **one** `console.log`, show `Ready` on one line and `Go!` on the next line.',
      starter: '',
      solutionCode: `console.log("Ready\\nGo!");`,
      check: { output: 'Ready\nGo!' },
      hints: ['There is a special two-character code that means "new line" inside a string.', 'It is a backslash followed by the letter n.'],
      solution: '`console.log("Ready\\nGo!");` — the `\\n` inside the string starts a new line, so one statement makes two lines of output.'
    },
    {
      id: 'p6', type: 'tf',
      q: 'True or false: `console.log("7");` and `console.log(7);` look the same in the console, but one shows a string and the other shows a number.',
      answer: true,
      hints: ['What do quotes do to a value?'],
      solution: '**True.** Both show `7`, but `"7"` (with quotes) is a string — text — and `7` is a number. The difference matters when you start doing maths with values.'
    },
    {
      id: 'p7', type: 'error',
      q: 'Lina\'s program shows a `SyntaxError`. What is wrong?',
      code: `console.log("Maya said "hello" to me");`,
      options: [
        'The word `hello` is spelled wrongly.',
        '`console.log` cannot show more than three words.',
        'The double quotes around `hello` end the string early. They need a backslash before each one.',
        'There should be a comma after `said`.'
      ],
      answer: 2,
      solutionCode: `console.log("Maya said \\"hello\\" to me");`,
      output: 'Maya said "hello" to me',
      hints: ['Count the double quotes. Where does JavaScript think the string ends?'],
      solution: 'The quote before `hello` ends the string, so JavaScript is confused by the rest. Escape the inner quotes: `console.log("Maya said \\"hello\\" to me");` — or use single quotes around the whole text: `console.log(\'Maya said "hello" to me\');`.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this show?',
      code: `console.log(10 - 3);`,
      options: ['10 - 3', '13', '7', '103'],
      answer: 2,
      hints: ['No quotes, so JavaScript calculates.'],
      solution: 'There are no quotes, so JavaScript works out `10 - 3` and shows `7`.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Show exactly `Pizza slices: 8` by writing the text `"Pizza slices:"`, a comma, and the number `8`.',
      starter: 'console.log();\n',
      solutionCode: `console.log("Pizza slices:", 8);`,
      check: { output: 'Pizza slices: 8' },
      hints: ['Put the text in quotes first, then a comma, then the number without quotes.', 'You do not need to type a space — the comma adds one for you.'],
      solution: '`console.log("Pizza slices:", 8);` — the comma separates the two items, and the console adds a space between them.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Careful — think about which operation happens first! What does this show?',
      code: `console.log("Total:", 2 + 3 * 4);`,
      answer: 'Total: 14',
      hints: ['JavaScript follows the same order of operations as maths.', 'Multiplication is done before addition.'],
      solution: '`*` happens before `+`, so JavaScript works out `3 * 4` = 12 first, then `2 + 12` = **14**. Output: `Total: 14`. To get 20 you would write `(2 + 3) * 4`.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Using **one single** `console.log`, draw this box:\n\n`+---+`\n`| A |`\n`+---+`',
      starter: '',
      solutionCode: `console.log("+---+\\n| A |\\n+---+");`,
      check: { output: '+---+\n| A |\n+---+' },
      hints: ['Put all three lines inside one string.', 'Use `\\n` wherever a new line should start. How many do you need?'],
      solution: '`console.log("+---+\\n| A |\\n+---+");` — two `\\n`s split one string into three lines. This trick is great for drawing ASCII art.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Write a football match report.** Your program must show exactly:\n\n`MATCH REPORT`\n`Tigers 3 - 2 Eagles`\n`Total goals: 5`\n`Minutes played: 90`\n`Coach Tariq said: "What a game!"`\n\nRules:\n- Show the first two lines with **one** `console.log` using `\\n`.\n- Let JavaScript **calculate** the total goals (`3 + 2`) and the minutes (two halves of 45: `2 * 45`).\n- Use `\\"` for the quotes around the coach\'s words.',
    starter: '// Lines 1 and 2: one console.log with \\n\n\n// Total goals: calculate it\n\n// Minutes played: calculate it\n\n// The coach\'s quote: use \\" inside the string\n',
    solutionCode: `console.log("MATCH REPORT\\nTigers 3 - 2 Eagles");
console.log("Total goals:", 3 + 2);
console.log("Minutes played:", 2 * 45);
console.log("Coach Tariq said: \\"What a game!\\"");`,
    check: { output: 'MATCH REPORT\nTigers 3 - 2 Eagles\nTotal goals: 5\nMinutes played: 90\nCoach Tariq said: "What a game!"' },
    hints: [
      'Start with `console.log("MATCH REPORT\\nTigers 3 - 2 Eagles");`',
      'For the totals: text in quotes, a comma, then the calculation without quotes.',
      'Inside the last string, write `\\"` just before `What` and again just after the `!`.'
    ],
    solution: 'Line 1 uses `\\n` to show two lines from one statement. Lines 2 and 3 mix a string with a calculation, separated by a comma, so JavaScript works out `3 + 2` = 5 and `2 * 45` = 90. The last line uses escaped quotes (`\\"`) so the coach\'s words can have quote marks without ending the string early.'
  },
  quiz: [
    {
      q: 'What does `console.log("3 * 3");` show?',
      options: ['9', '3 * 3', '33', 'An error'],
      answer: 1,
      hint: 'Look at the quotes.',
      explain: 'Everything inside quotes is shown exactly as typed, so it shows `3 * 3`. Without quotes it would show 9.'
    },
    {
      q: 'What does `console.log(20 / 4);` show?',
      options: ['5', '80', '20 / 4', '16'],
      answer: 0,
      hint: '`/` means divide.',
      explain: '`/` divides, and 20 ÷ 4 = 5.'
    },
    {
      q: 'What does this show?',
      code: `console.log("Lives:", 2 + 1);`,
      options: ['Lives: 2 + 1', 'Lives:3', 'Lives: 21', 'Lives: 3'],
      answer: 3,
      hint: 'Calculate first, then the comma adds a space.',
      explain: 'JavaScript works out `2 + 1` = 3, and the comma puts a space after `Lives:`.'
    },
    {
      q: 'Which line correctly shows: `He said "wow"`?',
      options: ['console.log("He said "wow"");', 'console.log("He said \\"wow\\"");', 'console.log(He said "wow");', 'console.log("He said /"wow/"");'],
      answer: 1,
      hint: 'Inner double quotes need an escape character — which slash is it?',
      explain: 'The backslash escapes each inner quote: `\\"`. A forward slash does not escape anything.'
    },
    {
      q: 'How many lines does `console.log("A\\nB\\nC");` show?',
      options: ['1', '2', '3', '6'],
      answer: 2,
      hint: 'Each `\\n` starts a new line.',
      explain: 'Two `\\n`s split the string into three lines: A, B and C.'
    }
  ],
  flashcards: [
    { front: 'What is the difference between `"2 + 2"` and `2 + 2`?', back: '`"2 + 2"` is text and shows `2 + 2`. `2 + 2` is a calculation and shows `4`.' },
    { front: 'What are the four maths operators?', back: '`+` add, `-` subtract, `*` multiply, `/` divide.' },
    { front: 'What do commas do inside `console.log(…)`?', back: 'Separate several items. The console shows them with one space between each.' },
    { front: 'How do you start a new line inside a string?', back: 'Write `\\n` — a backslash then n.' },
    { front: 'How do you put a double quote inside a double-quoted string?', back: 'Escape it with a backslash: `\\"`. Or wrap the string in single quotes.' }
  ],
  summary: [
    'Text goes in quotes (a **string**); **numbers** need no quotes.',
    'JavaScript calculates with `+`, `-`, `*` (multiply) and `/` (divide) — but only **without** quotes: `"2 + 2"` shows `2 + 2`, while `2 + 2` shows `4`.',
    '**Commas** let one `console.log` show several items, with a space between each.',
    'Apostrophes are fine inside double quotes. For double quotes inside, use the **escape character**: `\\"`.',
    '`\\n` inside a string starts a **new line** — with a backslash, not a forward slash.'
  ]
});
