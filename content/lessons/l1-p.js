JSA.project({
  id: 'l1-p',
  title: 'Project: Robot Introduction',
  emoji: '🤖',
  difficulty: 'Starter',
  story: 'The school science fair is next month, and your team has built a robot called **BOLT-7**. There is just one problem: BOLT-7 cannot talk yet! Your mission is to write the program that lets BOLT-7 show its face, introduce itself to the visitors, share some robot facts and show off its maths skills — all in the console.',
  objective: 'Build a console program that draws an ASCII-art robot face, introduces the robot, lists facts under headings, does at least three calculations and says goodbye. It practises everything from Level 1: statements running top to bottom, strings and numbers, `console.log` with commas, maths operators, escaped quotes `\\"` and new lines `\\n`.',
  concepts: ['console.log()', 'statements and sequence (top to bottom)', 'strings and numbers', 'maths operators + - * /', 'commas in console.log', 'escaped quotes \\"', 'new lines \\n'],
  requirements: [
    'The program must draw a robot face using **at least 5 lines** of ASCII art, one `console.log` per line.',
    'The robot must greet the visitors and say its name.',
    'The robot must quote its builder, using `\\"` for the quote marks.',
    'The program must show a `--- ROBOT FACTS ---` heading followed by **at least 3** facts.',
    'The program must show a `--- ROBOT MATHS ---` heading followed by **at least 3** calculations that JavaScript works out (using `+`, `-`, `*` or `/` **without** quotes), including the robot\'s age in months.',
    'The program must use `\\n` at least once to start a new line inside a string.',
    'Every statement must end with a semicolon, and the program must run with **no errors**.'
  ],
  steps: [
    {
      title: 'Draw the robot\'s face',
      text: 'Use one `console.log` for each line of the picture. Line the characters up carefully — spaces count! Avoid the backslash `\\` in your drawing, because it has a special job in strings. Run your code after every line or two to check the picture looks right.',
      code: `console.log("     [|]");
console.log("  +-------+");
console.log("  | O   O |");
console.log("  |   ^   |");
console.log("  | [===] |");
console.log("  +-------+");`
    },
    {
      title: 'Say hello',
      text: 'Print an empty line with `console.log("");` to separate the face from the words. Then let the robot greet everyone and say its name. Choose your own robot name if you like!',
      code: `console.log("");
console.log("BEEP BOOP! Hello, humans!");
console.log("My name is BOLT-7 and I am a friendly robot.");`
    },
    {
      title: 'Quote the builder',
      text: 'The robot proudly repeats what its builder said. The builder\'s words need double quotes **inside** a double-quoted string, so put a backslash before each inner quote: `\\"`.',
      code: `console.log("My builder Priya says: \\"BOLT-7 is the best robot in the school!\\"");`
    },
    {
      title: 'List the robot facts',
      text: 'Start the heading with `\\n` so there is an empty line above it. Then add at least three facts, each starting with `- `. Try mixing text and a number with commas in one of them.',
      code: `console.log("\\n--- ROBOT FACTS ---");
console.log("- I was built in the school science lab.");
console.log("- I can count to", 1000, "without getting bored.");`
    },
    {
      title: 'Show off the robot maths',
      text: 'Add a `--- ROBOT MATHS ---` heading, then let JavaScript do at least three calculations. Remember: the sum goes **outside** the quotes, after a comma. The robot is 2 years old — how many months is that?',
      code: `console.log("\\n--- ROBOT MATHS ---");
console.log("I am 2 years old. In months, that is", 2 * 12);
console.log("Wheels plus arms:", 4 + 2);`
    },
    {
      title: 'Say goodbye and test everything',
      text: 'Finish with a goodbye message that uses `\\n` to split it over two lines. Then run the whole program, read it from top to bottom and check every requirement in the list. If you see an error, use the detective routine from lesson 1.9.',
      code: `console.log("\\nThank you for listening!\\nBOLT-7 powering down... zzz");`
    }
  ],
  starter: {
    html: '',
    css: '',
    js: `// ROBOT INTRODUCTION PROJECT
// Work through the TODOs from top to bottom. Run your code often!

// TODO 1: Draw your robot's face (at least 5 lines).
// Use one console.log for each line of the picture.
console.log("  +-------+");

// TODO 2: Print an empty line, then a greeting and your robot's name.

// TODO 3: Quote the robot's builder. Use \\" for the quote marks.

// TODO 4: Print the heading "--- ROBOT FACTS ---" (start it with \\n),
// then at least 3 facts, each starting with "- ".

// TODO 5: Print the heading "--- ROBOT MATHS ---" (start it with \\n),
// then at least 3 calculations. Let JavaScript do the maths, e.g.
// console.log("Months:", 2 * 12);

// TODO 6: Say goodbye, using \\n to split the message over two lines.
`
  },
  hints: [
    'Build one section at a time and press Run after each one. It is much easier to find a mistake in two new lines than in twenty.',
    'For the face, copy the shape of the first line and change the middle characters. Use spaces to line things up — and keep backslashes out of your drawing.',
    'Text goes inside quotes; calculations go outside the quotes after a comma: `console.log("Wheels plus arms:", 4 + 2);`.',
    'To put double quotes inside a double-quoted string, write `\\"`. An apostrophe, like in `robot\'s`, needs nothing special.',
    'For an empty line, use `console.log("");` or put `\\n` at the start of the next string.'
  ],
  solution: {
    html: '',
    css: '',
    js: `console.log("     [|]");
console.log("  +-------+");
console.log("  | O   O |");
console.log("  |   ^   |");
console.log("  | [===] |");
console.log("  +-------+");
console.log("   |     |");
console.log("");
console.log("BEEP BOOP! Hello, humans!");
console.log("My name is BOLT-7 and I am a friendly robot.");
console.log("My builder Priya says: \\"BOLT-7 is the best robot in the school!\\"");
console.log("\\n--- ROBOT FACTS ---");
console.log("- I was built in the school science lab.");
console.log("- I run on JavaScript.");
console.log("- My favourite snack is a fully charged battery.");
console.log("- I can count to", 1000, "without getting bored.");
console.log("\\n--- ROBOT MATHS ---");
console.log("I am 2 years old. In months, that is", 2 * 12);
console.log("Wheels plus arms:", 4 + 2);
console.log("My battery lasts 600 minutes. In hours, that is", 600 / 60);
console.log("Days until the science fair:", 30 - 12);
console.log("\\nThank you for listening!\\nBOLT-7 powering down... zzz");`,
    output: `     [|]
  +-------+
  | O   O |
  |   ^   |
  | [===] |
  +-------+
   |     |

BEEP BOOP! Hello, humans!
My name is BOLT-7 and I am a friendly robot.
My builder Priya says: "BOLT-7 is the best robot in the school!"

--- ROBOT FACTS ---
- I was built in the school science lab.
- I run on JavaScript.
- My favourite snack is a fully charged battery.
- I can count to 1000 without getting bored.

--- ROBOT MATHS ---
I am 2 years old. In months, that is 24
Wheels plus arms: 6
My battery lasts 600 minutes. In hours, that is 10
Days until the science fair: 18

Thank you for listening!
BOLT-7 powering down... zzz`
  },
  explanation: [
    {
      title: 'Top to bottom: the order is the design',
      text: 'The program is just a list of statements, and JavaScript runs them from the first line to the last. That is why the face appears first and the goodbye appears last. Planning the **order** of the sections (face → greeting → facts → maths → goodbye) is the algorithm; the `console.log` lines are the code.'
    },
    {
      title: 'ASCII art is just text',
      text: 'Each line of the face is a string, shown exactly as typed — spaces included. The characters `[`, `|`, `+`, `-`, `O`, `^` and `=` have no special meaning inside quotes. We avoided the backslash because inside a string it is the escape character and would not show up as you expect.',
      code: `console.log("  | O   O |");`
    },
    {
      title: 'Escaped quotes for the builder\'s words',
      text: 'The builder\'s words have double quotes around them, inside a double-quoted string. Each `\\"` tells JavaScript "this quote is part of the text, not the end of the string". The backslashes themselves are not shown.',
      code: `console.log("My builder Priya says: \\"BOLT-7 is the best robot in the school!\\"");`
    },
    {
      title: 'New lines with \\n',
      text: 'Starting a heading with `\\n` adds an empty line above it, which spaces the sections out nicely. The goodbye uses two `\\n`s: one for the empty line, one to split the message over two lines. And `console.log("");` shows a completely empty line.',
      code: `console.log("\\nThank you for listening!\\nBOLT-7 powering down... zzz");`
    },
    {
      title: 'Letting JavaScript do the maths',
      text: 'In the maths section, each line has text in quotes, a comma, then a calculation **without** quotes. JavaScript works out `2 * 12` (24 months), `4 + 2` (6), `600 / 60` (10 hours) and `30 - 12` (18 days) before showing them. The comma adds the space between the text and the answer.',
      code: `console.log("I am 2 years old. In months, that is", 2 * 12);`
    }
  ],
  mistakes: [
    {
      title: 'Typing the answer instead of the calculation',
      wrong: `console.log("I am 2 years old. In months, that is 2 * 12");`,
      right: `console.log("I am 2 years old. In months, that is", 2 * 12);`,
      why: 'With the sum inside the quotes, JavaScript shows `2 * 12` as text instead of working it out. Close the string, add a comma, and put the calculation outside the quotes.'
    },
    {
      title: 'Unescaped quotes inside the builder\'s quote',
      wrong: `console.log("My builder says: "Best robot ever!"");`,
      right: `console.log("My builder says: \\"Best robot ever!\\"");`,
      why: 'The second `"` ends the string early, so JavaScript cannot understand the rest and shows a `SyntaxError` — and then **nothing** runs, not even the face. Escape inner quotes with `\\"`.'
    },
    {
      title: 'Using a backslash in the ASCII art',
      wrong: `console.log("  \\_____/  ");`,
      right: `console.log("  [_____]  ");`,
      why: 'Inside a string, `\\` is the escape character, so `\\_` does not show a backslash — the backslash quietly disappears and your drawing is wonky. Stick to characters like `[ ] | _ - + = O ^`, or write `\\\\` when you really need one backslash.'
    },
    {
      title: 'Forward slash instead of backslash for new lines',
      wrong: `console.log("/n--- ROBOT FACTS ---");`,
      right: `console.log("\\n--- ROBOT FACTS ---");`,
      why: '`/n` is just two ordinary characters, so it shows `/n--- ROBOT FACTS ---` on one line. A new line needs a **back**slash: `\\n`.'
    }
  ],
  teacher: {
    overview: 'This is the Level 1 celebration project. It pulls together every Level 1 skill — sequence, strings vs numbers, commas, arithmetic, `\\"` and `\\n` — into something personal and fun. The "aha" is seeing a whole program, designed by them, come to life section by section. Personalisation (their own robot name, face and facts) matters more than matching the model solution.',
    script: [
      'Read the story aloud. Say: "Today you are robot programmers. BOLT-7 cannot talk until you write its program."',
      'Plan on paper first (5 minutes): sketch the robot face on squared paper, and list the five sections in order: face, greeting and quote, facts, maths, goodbye. Say: "This plan is your algorithm."',
      'Open the starter code. Run it as it is so they see the single line appear. Then work through TODO 1: the face. Run after every couple of lines.',
      'TODOs 2 and 3: greeting and the builder quote. When they hit the quotes-inside-quotes problem, let them read the SyntaxError and remember the `\\"` fix themselves.',
      'TODOs 4 and 5: facts and maths. Ask them to predict each calculation\'s answer before running. Check that the sums are outside the quotes.',
      'TODO 6: goodbye with `\\n`. Then run the whole thing and tick off every requirement together.',
      'Let them swap programs and "review" each other\'s robot: is every requirement met? Does it run without errors?',
      'Finish with the quiz, then let each student "present" their robot by running the program for you as if at the science fair.'
    ],
    questionsToAsk: [
      'Why does the face appear before the goodbye message? (Statements run top to bottom, and the face code is written first.)',
      'Why do we write `2 * 12` outside the quotes? (So JavaScript calculates it; inside quotes it would just be text.)',
      'What does `\\"` do? (Shows a double quote inside a double-quoted string without ending the string.)',
      'How did you make an empty line between sections? (`\\n` at the start of a string, or `console.log("");`.)',
      'If one line had a SyntaxError, what would happen to the face? (Nothing at all would run, so the face would not appear either.)'
    ],
    watchFor: [
      'Sums inside quotes (`"2 * 12"`), which show the sum instead of the answer.',
      'Unescaped quotes in the builder\'s quote, causing a SyntaxError that stops everything.',
      'Backslashes in ASCII art disappearing or causing odd output.',
      'Writing everything at once without running — encourage frequent runs.'
    ],
    explorerTips: 'Let them reach the Explorer milestone first (face, greeting, facts, one calculation) and celebrate it as a finished robot. Give them squared paper for the face. Add the quote and the extra calculations as "upgrades" once the first version works.',
    challengerTips: 'Ask for a two-robot conversation, a bigger ASCII scene, or a whole robot "fact sheet" in a single `console.log` using several `\\n`s. Ask them to add a calculation that uses the order of operations, and explain it.'
  },
  explorer: {
    note: '**Explorer milestone:** a robot face of at least 5 lines, a greeting with the robot\'s name, the facts heading with 3 facts, and **one** calculation (the age in months: `2 * 12`). That is already a complete, working robot! Then add the builder\'s quote and the extra calculations as upgrades.'
  },
  challenger: {
    note: '**Challenger stretch:** add a second robot (for example **ZIP-3**) and write a short conversation between the two robots, with each line saying who is talking. Add a "battery report" that uses a calculation with brackets, such as `(100 - 35) / 5`, and explain the answer in a comment. Finally, try printing your whole robot face with **one** `console.log` and `\\n`s.'
  },
  extensions: [
    'Give your robot a body, arms and wheels underneath the face.',
    'Add a "ROBOT SKILLS" section listing three things your robot can do.',
    'Make the robot calculate how many hours old it is: 2 years × 365 days × 24 hours (`2 * 365 * 24`).',
    'Draw a second robot with a different face, and make the two robots introduce each other.',
    'Create a "robot business card" using `\\n` so that one `console.log` shows a neat box with the robot\'s name and job.'
  ],
  quiz: [
    {
      q: 'What does `console.log("Months:", 2 * 12);` show?',
      options: ['Months: 2 * 12', 'Months: 24', 'Months:24', 'Months: 212'],
      answer: 1,
      hint: 'The calculation is outside the quotes.',
      explain: 'JavaScript calculates `2 * 12` = 24, and the comma adds a space: `Months: 24`.'
    },
    {
      q: 'Which line correctly shows: `Priya says: "Hi!"`?',
      options: ['console.log("Priya says: "Hi!"");', 'console.log(Priya says: "Hi!");', 'console.log("Priya says: \\"Hi!\\"");', 'console.log("Priya says: /"Hi!/"");'],
      answer: 2,
      hint: 'Inner double quotes need the escape character.',
      explain: 'Each inner quote is escaped with a backslash: `\\"`. The others cause errors or show the wrong thing.'
    },
    {
      q: 'Why does the robot\'s face appear before its goodbye message?',
      options: ['Faces are always shown first', 'JavaScript sorts messages alphabetically', 'The face is bigger', 'The face statements are written higher up, and JavaScript runs top to bottom'],
      answer: 3,
      hint: 'Think about sequence.',
      explain: 'Statements run in the order they are written, top to bottom.'
    },
    {
      q: 'What does `console.log("\\n--- FACTS ---");` show?',
      options: ['An empty line, then --- FACTS ---', '\\n--- FACTS ---', '--- FACTS --- twice', 'An error'],
      answer: 0,
      hint: '`\\n` means "new line".',
      explain: 'The `\\n` at the start makes a new line before the heading, so you see an empty line and then the heading.'
    },
    {
      q: 'A program has a missing closing quote on its very last line. What happens when you run it?',
      options: ['Everything runs except the last line', 'Nothing runs — it is a SyntaxError', 'Only the face is shown', 'The last line is skipped silently'],
      answer: 1,
      hint: 'JavaScript checks the grammar before running anything.',
      explain: 'A missing quote is a SyntaxError. JavaScript checks the whole program first, so nothing runs until it is fixed.'
    }
  ],
  flashcards: [
    { front: 'How do you make JavaScript calculate inside `console.log`?', back: 'Put the calculation outside the quotes, after a comma: `console.log("Months:", 2 * 12);`.' },
    { front: 'How do you show double quotes inside a double-quoted string?', back: 'Escape them with a backslash: `\\"`.' },
    { front: 'Two ways to show an empty line?', back: '`console.log("");` or `\\n` inside a string.' }
  ],
  summary: [
    'A whole program is just statements running **top to bottom** — the order of your code is the order of the output.',
    'ASCII art is text: each line is a string shown exactly as typed (avoid backslashes in drawings).',
    'Calculations go **outside** quotes, after a comma, so JavaScript works them out.',
    'Use `\\"` for quotes inside strings and `\\n` for new lines.',
    'Build in small steps and run often — and when an error appears, be a detective!'
  ],
  consoleOnly: true
});
