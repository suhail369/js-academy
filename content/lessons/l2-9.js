JSA.lesson({
  id: 'l2-9',
  title: 'Comments',
  objectives: [
    'Write single-line comments with `//` and multi-line comments with `/* */`.',
    'Tell the difference between a helpful comment and a useless one.',
    'Comment out lines of code to switch them off while hunting for bugs.'
  ],
  explanation: [
    'A **comment** is a note written inside your code that JavaScript **completely ignores**. Comments are not for the computer — they are for **humans**: you, your teammates, your teacher, and *future you*, who in three weeks will have forgotten why you wrote that tricky line.',
    'A **single-line comment** starts with two forward slashes: `//`. Everything after `//` on that line is ignored. You can put it on a line of its own, or at the end of a line of code: `let lives = 3; // everyone starts with 3`.',
    'A **multi-line comment** (also called a *block comment*) starts with `/*` and ends with `*/`. Everything in between is ignored, even if it covers many lines. It is handy for a longer description at the top of a program.',
    'The best comments explain **why**, not **what**. The code already says *what* it does. `// add 1 to score` above `score++;` is useless — we can see that! But `// bonus point for finishing in under 60 seconds` is helpful, because it explains the reason, which the code cannot show.',
    'Good comments are also **kept up to date**. A comment that says `// 5 lives` next to `let lives = 3;` is worse than no comment at all, because it tells the reader something false.',
    'Comments have a second superpower: **commenting out**. Put `//` in front of a line of code and it is switched off — not deleted, just skipped. This is a brilliant way to **debug** (find bugs): switch off lines one at a time until the error disappears, and you have found the line that causes it. In most code editors, pressing **Ctrl + /** (or **Cmd + /** on a Mac) comments out the line your cursor is on.',
    'Do not go overboard. If you need a comment to explain what a variable holds, maybe it needs a better name instead. `const t = 90; // time limit in seconds` is OK, but `const timeLimitSeconds = 90;` needs no comment at all.'
  ],
  keyTerms: [
    { term: 'comment', meaning: 'A note in the code for humans to read. JavaScript ignores it completely.' },
    { term: 'single-line comment', meaning: 'A comment that starts with `//` and lasts until the end of that line.' },
    { term: 'multi-line comment', meaning: 'A comment that starts with `/*` and ends with `*/`, and can cover many lines. Also called a block comment.' },
    { term: 'commenting out', meaning: 'Turning a line of code into a comment so it is skipped without being deleted.' },
    { term: 'debugging', meaning: 'Finding and fixing bugs (mistakes) in a program.' }
  ],
  realLife: {
    emoji: '🎹',
    title: 'Pencil notes on sheet music',
    text: 'Piano students often scribble pencil notes on their sheet music: *"slow down here!"*, *"tricky bit — use finger 3"*, *"Miss Patel says: louder"*. When they play, the **music** is what matters — the pencil notes are not played, they are just reminders for the human. Comments are exactly like those pencil notes. The computer "plays" only the code and ignores the notes, but the notes help the person reading. And when practising, a pianist might cover up one line of music to practise the rest — just like commenting out a line of code.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'Unhelpful comments repeat the code. Helpful comments explain why.',
      columns: [
        { title: 'Unhelpful', emoji: '👎', points: ['`// make lives 3` above `let lives = 3;`', '`// add 1` above `score++;`', '`// 5 lives` (but the code says 3!)', 'Repeats what the code already says'] },
        { title: 'Helpful', emoji: '👍', points: ['`// Easy mode: players get an extra life`', '`// Bonus for finishing under 60 seconds`', '`// League rule: 3 points for a win`', 'Explains the reason or the rule'] }
      ]
    },
    {
      type: 'steps',
      caption: 'Debugging by commenting out',
      items: [
        { title: 'Run the program', text: 'It crashes, and you are not sure which line is to blame.' },
        { title: 'Switch off a suspect line', text: 'Put `//` at the start of a line you suspect. The line is skipped but not deleted.' },
        { title: 'Run it again', text: 'If the error disappears, you have found the culprit. If not, turn that line back on and try another.' },
        { title: 'Fix and switch back on', text: 'Repair the line, remove the `//`, and run it again.' }
      ]
    }
  ],
  syntax: {
    code: '// A single-line comment\nlet lives = 3; // a comment at the end of a line\n\n/* A multi-line comment\n   can cover lots of lines */\n\n// console.log(lives);   <- commented out: this line is skipped',
    notes: [
      '`//` comments last until the end of the line.',
      '`/*` must always be closed with `*/`.',
      'JavaScript skips comments completely — they never appear in the output.',
      'Comment **why**, not what. Keep comments true when the code changes.'
    ]
  },
  example: {
    title: 'Football league points',
    code: `/*
  Football league points calculator
  Written by Kofi for the Year 7 league
*/

// League rules: 3 points for a win, 1 for a draw, 0 for a loss
const pointsForWin = 3;
const pointsForDraw = 1;

const wins = 6;
const draws = 3;
const losses = 2;

// Losses are worth 0 points, so they are not part of the sum
const totalPoints = wins * pointsForWin + draws * pointsForDraw;

console.log("Games played:", wins + draws + losses);
console.log("Total points:", totalPoints);
// console.log("Checking wins:", wins);`,
    output: `Games played: 11
Total points: 21`
  },
  lineByLine: [
    { code: '/* ... */', explain: 'A **multi-line comment** at the top describes the whole program and who wrote it. JavaScript skips all four lines.' },
    { code: '// League rules: 3 points for a win, 1 for a draw, 0 for a loss', explain: 'A helpful comment: it explains the **rules** behind the numbers, which a reader might not know.' },
    { code: 'const pointsForWin = 3;', explain: 'A well-named constant. The name already says what it is, so the comment above only needs to explain the rule.' },
    { code: '// Losses are worth 0 points, so they are not part of the sum', explain: 'Explains **why** `losses` is missing from the next line. Without this, a reader might think it was forgotten by mistake.' },
    { code: 'const totalPoints = wins * pointsForWin + draws * pointsForDraw;', explain: '6 × 3 = 18 and 3 × 1 = 3, so the total is 21 points.' },
    { code: '// console.log("Checking wins:", wins);', explain: 'A line that has been **commented out**. Kofi used it while testing. It is switched off, so it prints nothing — but he can switch it back on by deleting the `//`.' }
  ],
  mistakes: [
    {
      title: 'Forgetting to close a multi-line comment',
      wrong: `/* Pet feeding planner
const meals = 2;
console.log("Meals today:", meals);`,
      right: `/* Pet feeding planner */
const meals = 2;
console.log("Meals today:", meals);`,
      why: 'Without `*/`, JavaScript thinks the **whole rest of the file** is a comment that never ends, and reports a *SyntaxError*. Every `/*` needs a matching `*/`.'
    },
    {
      title: 'Commenting out a line that other lines still need',
      wrong: `// const petName = "Pickle";
console.log(petName);`,
      right: `const petName = "Pickle";
console.log(petName);`,
      why: 'Commenting out the line that creates `petName` means the box is never made, so the next line crashes with *ReferenceError: petName is not defined*. When you switch a line off, think about which other lines depend on it.'
    },
    {
      title: 'Comments that just repeat the code',
      wrong: `// set bonus to 50
const bonus = 50;`,
      right: `// Extra points for finishing without losing a life
const bonus = 50;`,
      why: 'The first comment tells us nothing new — we can read `bonus = 50` ourselves. A good comment adds information the code cannot show: here, **why** the bonus exists.'
    },
    {
      title: 'Using the wrong symbol for a comment',
      wrong: `# This is my note
/ This is also my note`,
      right: `// This is my note
// This is also my note`,
      why: 'Some other languages (like Python) use `#` for comments, but JavaScript does not, and a single `/` is the divide operator. Both cause a *SyntaxError*. JavaScript comments use **two** slashes.'
    }
  ],
  teacher: {
    overview: 'Comments are notes for humans that the computer ignores. Two skills matter: writing comments that explain **why** (not what), and **commenting out** code to debug. The second is a genuine professional technique — it turns debugging from guessing into a careful experiment. This is a shorter, lighter lesson: a good chance to consolidate the earlier Level 2 lessons by commenting on code they have already written.',
    script: [
      'Before the screen: show a page of sheet music or a recipe with pencil notes on it. Ask: "Who are the pencil notes for — the piano, or the person?" (The person.) Say: "Comments are pencil notes in code."',
      'Write `// hello` and `/* hello */` on paper. Explain that the first lasts until the end of the line, and the second lasts until it is closed.',
      'Run the football example. Ask: "Why does the last line not print anything?" (It is commented out.) Remove the `//` and run it again.',
      'Play "Helpful or not?": read out comments ("// add 1", "// players get a bonus life on their birthday") and let them vote thumbs up or down.',
      'Debugging demo: write 5 lines where line 4 has an error (like calling a method that does not exist). Ask them to comment out lines one at a time until the error disappears.',
      'Show the editor shortcut Ctrl + / (Cmd + / on a Mac) to comment and uncomment lines quickly.',
      'Practice questions, challenge, quiz.'
    ],
    questionsToAsk: [
      'What does JavaScript do with comments? (Ignores them completely.)',
      'How do you write a comment that covers several lines? (Start with `/*` and end with `*/`.)',
      'What is wrong with the comment `// add 1` above `score++;`? (It just repeats what the code says.)',
      'What does "commenting out" mean? (Putting `//` in front of code so it is skipped but not deleted.)',
      'How can commenting out help you find a bug? (Switch lines off one at a time; when the error disappears, you have found the line causing it.)'
    ],
    watchFor: [
      'Forgetting to close `/*`.',
      'Writing comments that describe *what* instead of *why*.',
      'Commenting out a line that creates a variable, then being confused by a ReferenceError.',
      'Leaving lots of commented-out "junk" code in finished programs.'
    ],
    explorerTips: 'Keep it hands-on. Let them add comments to one of their earlier programs (from the Strings or Numbers lessons) explaining what each part is for. Practise commenting out with the keyboard shortcut until it feels automatic.',
    challengerTips: 'Show that `//` inside a string is **not** a comment (`"https://example.com"`), and that a comment can even sit in the middle of a line (`5 /* note */ + 2`). Ask them to review a classmate\'s (or your) code and improve three comments.'
  },
  explorer: {
    analogy: 'Think of **sticky notes** 🟨 on your bedroom door. The door still opens and closes the same way — the sticky notes do not change how the door works. They are just reminders for people: *"Knock first!"*, *"Gone to football — back at 5"*.\n\n- `//` is a small sticky note for **one line**.\n- `/* ... */` is a big sheet of paper covering **several lines**.\n- Commenting out is like putting a sticky note **over** an instruction so nobody follows it for now — you can peel it off later.'
  },
  challenger: {
    deeper: '**Comments only count outside strings.** Inside quotes, `//` and `/*` are just ordinary characters. That is why web addresses like `"https://example.com"` work fine in strings.\n\n**Comments can go almost anywhere** between pieces of code, even in the middle of a line: `5 /* bonus */ + 2` is still 7. That is legal, but it is usually hard to read, so use it sparingly.\n\n**Professional habits.** Real teams avoid leaving commented-out code in finished programs, because tools called *version control* (like Git) already remember every old version of the code. Many teams also write special documentation comments that start with `/**` above important pieces of code; tools can turn those into instruction manuals automatically.',
    code: `console.log("Visit https://example.com/games");
console.log(5 /* bonus points */ + 2);
console.log("/* this is not a comment */");`,
    output: `Visit https://example.com/games
7
/* this is not a comment */`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which symbols start a **single-line** comment in JavaScript?',
      options: ['#', '//', '<!--', '**'],
      answer: 1,
      hints: ['It is two of the same character.'],
      solution: '`//` starts a single-line comment. `#` is used in some other languages, `<!--` is for HTML, and `**` is the power operator.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `// console.log("one");
console.log("two");
/* console.log("three"); */
console.log("four");`,
      answer: 'two\nfour',
      hints: ['Which lines are comments?', 'Both `//` and `/* */` switch code off.'],
      solution: 'Lines 1 and 3 are comments, so they are skipped. Only **two** and **four** are printed.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: JavaScript runs the code inside comments, just more slowly.',
      answer: false,
      hints: ['Who are comments written for?'],
      solution: '**False.** JavaScript ignores comments completely. They are only for humans to read.'
    },
    {
      id: 'p4', type: 'mcq',
      q: 'Which is the most **helpful** comment for this line?\n\n`const bonus = 50;`',
      options: ['// bonus is 50', '// a const', '// Extra points for finishing without losing a life', '// number'],
      answer: 2,
      hints: ['Which comment tells you something the code does not already say?'],
      solution: '`// Extra points for finishing without losing a life` explains **why** the bonus exists. The others just repeat what we can already see in the code.'
    },
    {
      id: 'p5', type: 'error',
      q: 'This code gives a *SyntaxError*. What is wrong?',
      code: `/* Hamster feeding planner
const meals = 2;
console.log("Meals today:", meals);`,
      options: [
        '`meals` should be a `let`.',
        'The multi-line comment is never closed with `*/`, so the whole program is treated as a comment.',
        'Comments are not allowed at the top of a program.',
        '`console.log` cannot print numbers.'
      ],
      answer: 1,
      solutionCode: `/* Hamster feeding planner */
const meals = 2;
console.log("Meals today:", meals);`,
      output: 'Meals today: 2',
      hints: ['Every `/*` needs a partner.', 'Where does the comment end?'],
      solution: 'The `/*` comment never ends, so JavaScript reaches the end of the file still inside it and reports an error. Adding `*/` after "planner" closes the comment, and the program prints **Meals today: 2**.'
    },
    {
      id: 'p6', type: 'fill',
      q: 'Turn the first line into a comment so the program runs.',
      code: `___ This line is a note for humans
console.log("Hello, coder!");`,
      blanks: [['//']],
      output: 'Hello, coder!',
      hints: ['Which two characters start a single-line comment?'],
      solution: 'Adding `//` at the start turns the note into a comment that JavaScript ignores, so only **Hello, coder!** is printed.'
    },
    {
      id: 'p7', type: 'code',
      q: '**Debug by commenting out.** This program crashes on one line, so the last line never runs. Find the broken line and **comment it out** (do not delete it) so that the rest of the program runs.',
      starter: 'const pet = "Pickle";\nconst legs = 4;\nconsole.log(pet + " has " + legs + " legs");\nconsole.log(pet.toUpperCase());\nconsole.log(pet.fly());\nconsole.log("The end");\n',
      solutionCode: `const pet = "Pickle";
const legs = 4;
console.log(pet + " has " + legs + " legs");
console.log(pet.toUpperCase());
// console.log(pet.fly());
console.log("The end");`,
      check: { output: 'Pickle has 4 legs\nPICKLE\nThe end' },
      hints: ['Run it first and read the error message. Which method does it complain about?', 'Strings can do `toUpperCase()`, but can a string fly?'],
      solution: 'Strings have no `fly()` method, so that line crashes with *TypeError: pet.fly is not a function*. Putting `//` in front of it switches it off, and the program prints all three remaining lines.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What will this print?',
      code: `console.log("Hi"); // console.log("Bye");`,
      options: ['Hi', 'Bye', 'Hi Bye', 'Nothing at all'],
      answer: 0,
      hints: ['Everything after `//` on a line is ignored.'],
      solution: 'It prints **Hi**. The `console.log("Bye")` is after `//`, so it is part of the comment and never runs.'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'Which pair of symbols starts and ends a **multi-line** comment?',
      options: ['`//` and `//`', '`/*` and `*/`', '`<<` and `>>`', '`(` and `)`'],
      answer: 1,
      hints: ['It uses a slash and a star.'],
      solution: 'A multi-line comment starts with `/*` and ends with `*/`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Comments or not? What will this print?',
      code: `console.log("5 // 2");
console.log(5 /* times 2 */ * 2);
// console.log("hidden");
console.log("/* not a comment */");`,
      answer: '5 // 2\n10\n/* not a comment */',
      hints: ['Inside quotes, `//` and `/*` are just characters.', 'On line 2, remove the comment and see what maths is left.'],
      solution: 'Line 1 prints the string **5 // 2** — inside quotes `//` is just text. Line 2 ignores the comment and works out `5 * 2` = **10**. Line 3 is commented out. Line 4 prints the string **/* not a comment */**.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Your friend wrote `const s = 120; // the speed limit in km per hour`. Suggest a better way to write this line, and explain when it is better to **rename a variable** instead of adding a comment.',
      hints: ['Could the name itself carry the information in the comment?'],
      solution: 'A better line is `const speedLimitKmPerHour = 120;`. It needs no comment, because the name says everything. If a comment only explains **what** a variable holds, a clearer name is usually better — the name goes everywhere the variable is used, but the comment stays on one line. Save comments for things a name cannot say, such as **why** the limit is 120.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Fix the aquarium planner.** Ella wrote a fish-food program, but it will not run. Using only comments (do not delete any lines):\n\n1. Turn the first line into a proper comment.\n2. Comment out the line that crashes.\n3. Add a helpful multi-line comment at the very top explaining what the program does.\n\nWhen it works, it prints:\n\n`Flakes per day: 42`\n`Flakes per week: 294`',
    starter: 'Aquarium feeding planner by Ella\nconst fish = 7;\nconst flakesPerFish = 3;\nconst feedsPerDay = 2;\nconst flakesPerDay = fish * flakesPerFish * feedsPerDay;\nconsole.log("Flakes per day:", flakesPerDay);\nconsole.log("Flakes per week:", flakesPerDay * 7);\nconsole.log("Fish names:", fishNames);\n',
    solutionCode: `/*
  Works out how many food flakes the aquarium needs.
  Each fish gets 3 flakes per feed, twice a day.
*/
// Aquarium feeding planner by Ella
const fish = 7;
const flakesPerFish = 3;
const feedsPerDay = 2;
const flakesPerDay = fish * flakesPerFish * feedsPerDay;
console.log("Flakes per day:", flakesPerDay);
console.log("Flakes per week:", flakesPerDay * 7);
// console.log("Fish names:", fishNames);`,
    check: { output: 'Flakes per day: 42\nFlakes per week: 294' },
    hints: [
      'The first line is plain English, which JavaScript cannot understand. How do you tell JavaScript to ignore it?',
      'After fixing line 1, run the program again and read the new error. Which variable was never created?',
      'A multi-line comment starts with `/*` and must end with `*/`.'
    ],
    solution: 'Line 1 is a note, not code, so it causes a *SyntaxError* that stops the whole program before anything runs — adding `//` fixes it. Then the last line crashes with *ReferenceError: fishNames is not defined*, because no `fishNames` variable exists, so we comment it out. 7 × 3 × 2 = **42** flakes per day, and 42 × 7 = **294** per week. The multi-line comment at the top does not change the output but makes the program easier to understand.'
  },
  quiz: [
    {
      q: 'What does JavaScript do with comments?',
      options: ['Ignores them completely', 'Prints them in the console', 'Runs them twice', 'Turns them into errors'],
      answer: 0,
      hint: 'Comments are for humans.',
      explain: 'JavaScript skips comments entirely. They never run and never appear in the output.'
    },
    {
      q: 'Which of these is a multi-line comment?',
      options: ['// ... //', '<!-- ... -->', '/* ... */', '# ... #'],
      answer: 2,
      hint: 'A slash and a star.',
      explain: 'Multi-line comments start with `/*` and end with `*/`.'
    },
    {
      q: 'The best comments usually explain…',
      options: ['exactly what each symbol does', 'nothing — never write comments', 'the colour of the code', 'why the code does something'],
      answer: 3,
      hint: 'The code already shows *what* it does.',
      explain: 'Good comments explain the **why** — reasons and rules that the code itself cannot show.'
    },
    {
      q: 'What does "commenting out" a line mean?',
      options: ['Deleting it forever', 'Putting `//` in front so it is skipped but kept', 'Printing it as a comment', 'Making it run first'],
      answer: 1,
      hint: 'It is a way to switch code off temporarily.',
      explain: 'Commenting out turns code into a comment so it does not run, but it stays in the file so you can switch it back on.'
    },
    {
      q: 'What does this print?',
      code: 'console.log(4 + 4); // makes 8',
      options: ['4 + 4', '44', '8', '8 // makes 8'],
      answer: 2,
      hint: 'The comment is not part of the output.',
      explain: '`4 + 4` is 8, and the comment after `//` is ignored, so only `8` is printed.'
    }
  ],
  flashcards: [
    { front: 'How do you write a single-line comment?', back: 'Start it with `//`. Everything after it on that line is ignored.' },
    { front: 'How do you write a multi-line comment?', back: 'Start with `/*` and end with `*/`.' },
    { front: 'What makes a comment helpful?', back: 'It explains **why**, not what — and it stays true when the code changes.' },
    { front: 'How does commenting out help debugging?', back: 'Switch lines off one at a time; when the error disappears, you have found the broken line.' }
  ],
  summary: [
    'A **comment** is a note for humans — JavaScript ignores it completely.',
    '`//` makes a single-line comment; `/* ... */` makes a multi-line comment (always close it!).',
    'Good comments explain **why**, not what, and are kept up to date.',
    '**Commenting out** switches code off without deleting it — a great way to find bugs.',
    'Clear variable names often remove the need for a comment at all.'
  ]
});
