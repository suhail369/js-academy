JSA.levelGuide(2, {
  overview: 'Level 2 is where students stop just printing messages and start making programs **remember and work with information**. Over three weeks they learn to store values in variables (`let` and `const`), meet the five everyday data types (string, number, boolean, undefined, null), and get confident with the tools for each: string methods, the `Math` toolbox, booleans, operators, arithmetic with BODMAS and `%`, comments, and type conversion. Everything is console-based and stays deliberately decision-free — no `if`, loops or functions yet — so students can focus on values and how they change. The level ends with the Snack Shop Bill Calculator, which uses every idea in one realistic program.',
  whyItMatters: 'Every program ever written — games, apps, websites — is built from values stored in variables and changed with operators. If students truly understand that a variable is a labelled box, that `=` means "put into", that every value has a type, and that `"5" + 3` is `"53"`, then the rest of the course (decisions, loops, functions, arrays, the DOM) is about *organising* these ideas rather than learning them from scratch. Most beginner bugs in later levels trace back to Level 2 misunderstandings, so time spent here pays off for months.',
  goals: [
    'Create variables with `let` and `const`, choose between them using "const by default, let when it changes", and recognise `var` as old code.',
    'Name the five everyday data types and check any value\'s type with `typeof` (including the `typeof null` quirk).',
    'Work with strings: quotes and escaping, joining with `+`, `.length`, positions from 0, and methods such as `toUpperCase()`, `trim()` and `includes()`.',
    'Work with numbers: decimals, negatives, `NaN`, `Infinity`, the `Math` tools, `toFixed()` and `Math.random()`.',
    'Store yes/no facts as booleans with clear names like `isRaining` and `hasKey`.',
    'Use operators confidently: `+=`, `-=`, `*=`, `/=`, `++`, `--`, the arithmetic operators including `%` and `**`, and the order of operations.',
    'Write helpful comments and use commenting out to find bugs.',
    'Convert between types on purpose with `Number()`, `parseInt()`, `parseFloat()` and `String()`, and predict automatic conversions.'
  ],
  prerequisites: [
    'Level 1 complete: students can write and run `console.log()` statements in the playground.',
    'Students can read a basic error message and know that errors are clues, not failures (lesson l1-9).',
    'Comfortable with primary-school maths: the four operations, decimals, negative numbers and remainders.'
  ],
  keyVocabulary: [
    { term: 'variable', meaning: 'A labelled box that stores a value so the program can remember it.' },
    { term: 'const / let', meaning: '`const` makes a locked variable that can never be reassigned; `let` makes one that can change.' },
    { term: 'data type', meaning: 'The kind of value: string, number, boolean, undefined or null.' },
    { term: 'string', meaning: 'Text inside quotes, like `"Hello"`.' },
    { term: 'boolean', meaning: 'A value that is only ever `true` or `false`.' },
    { term: 'method', meaning: 'An action a value can do, written `value.method()`, like `name.toUpperCase()`.' },
    { term: 'operator / operand', meaning: 'An operator is an action like `+` or `++`; operands are the values it works on.' },
    { term: 'concatenation', meaning: 'Joining strings together with `+`.' },
    { term: 'remainder (%)', meaning: 'What is left over after dividing: `17 % 5` is 2.' },
    { term: 'NaN', meaning: '"Not a Number" — the result of maths or conversion that makes no sense.' },
    { term: 'comment', meaning: 'A note for humans that JavaScript ignores, written with `//` or `/* */`.' },
    { term: 'type conversion', meaning: 'Changing a value from one type to another, e.g. `Number("12")` → 12.' }
  ],
  misconceptions: [
    { myth: '`=` means "equals", like in maths.', truth: '`=` means "put the value on the right into the box on the left". That is why `score = score + 5;` makes sense in code.' },
    { myth: 'Errors mean I have done something wrong and should feel bad.', truth: 'Errors are JavaScript protecting you. *Assignment to constant variable.* is a lock doing its job.' },
    { myth: '`"7"` and `7` are the same thing.', truth: 'Quotes make a string. `"7"` is text, so `"7" + 1` is `"71"`, while `7 + 1` is 8.' },
    { myth: 'The first character of a string is at position 1.', truth: 'Positions start at 0. The last character is at `length - 1`.' },
    { myth: 'String methods change the original string.', truth: 'They give back a **new** string. Store the result if you want to keep it.' },
    { myth: '`%` means percent.', truth: '`%` is the remainder operator: `50 % 10` is 0, not 5.' },
    { myth: '`null` and `undefined` are errors.', truth: 'They are normal values: `undefined` means "not filled yet"; `null` means "empty on purpose".' },
    { myth: '`toFixed(2)` gives a number I can keep doing maths with.', truth: 'It gives back a string. Do the maths first and use `toFixed` only when displaying.' }
  ],
  pacing: {
    explorer: 'About 3 weeks, roughly one lesson per session with time for repetition. Spend extra time on l2-1 to l2-4 (variables, const/let, types and strings), using physical props (labelled cups, envelopes, letter cards, counters) before every new idea. Treat l2-9 (Comments) as a lighter consolidation session. For the project, build it in milestones across two sessions: subtotal and receipt first, then discount and change.',
    challenger: 'About 2 weeks, sometimes two lessons per session (for example l2-6 with l2-7, or l2-9 with l2-10). Use each lesson\'s Challenger section (hoisting, `typeof typeof`, method chaining, `0.1 + 0.2`, postfix `++`, power associativity, left-to-right `+` conversion) and make sure every challenge is attempted. Finish the project in one session and then tackle at least two extensions.'
  },
  unplugged: [
    { title: 'Labelled box shop', text: 'Use paper cups or envelopes as variables. Write a label on each and a value on slips of paper inside. Seal some envelopes with tape (`const`) and leave others open (`let`). Read out lines of "code" (`coins += 5`, `lives--`) and let the students update the slips. Try to change a sealed one and ask what JavaScript would say.' },
    { title: 'Type sorting game', text: 'Make cards with values such as `"Biscuit"`, `7`, `"7"`, `true`, `"true"`, `2.5`, `null` and an empty card for `undefined`. Students sort them into STRING, NUMBER, BOOLEAN, UNDEFINED and NULL bowls as fast as they can. The quoted numbers and booleans are the traps!' },
    { title: 'Letter-bead strings', text: 'Spell a word with sticky notes and number them from 0 underneath. Ask for `.length`, `word[0]`, the last position, and what `toUpperCase()` would produce. Join two words to show concatenation and discuss where the space has to go.' },
    { title: 'Share the sweets (remainder)', text: 'Give students a pile of counters and a number of "friends". They share them out, then write the matching code: `Math.floor(sweets / friends)` for each share and `sweets % friends` for the leftovers. Repeat with minutes and hours using a toy clock.' },
    { title: 'BODMAS race', text: 'Write calculations like `2 + 3 * 4` and `(2 + 3) * 4` on cards. Students work them out on paper, showing each step, then check in the playground. Points for correct answers and extra points for spotting the trap.' }
  ],
  assessment: 'A student is ready for Level 3 when they can, without help: (1) create variables choosing `const` or `let` correctly and explain why; (2) predict the output of a 6–8 line program that updates variables with `+=`, `++` and `--`; (3) state the type of a value and predict `typeof` results, including quoted numbers; (4) use `.length`, `[0]` and at least three string methods; (5) choose the right `Math` tool and use `toFixed(2)`; (6) evaluate expressions using BODMAS and `%`; (7) explain why `"5" + 3` is `"53"` and fix it with `Number()`; and (8) complete the Snack Shop project (the Explorer milestone version is fine) and explain how the discount works. Use the lesson quizzes (aim for 4/5 or better) and a short predict-the-output sheet as evidence.',
  revisionPlan: 'Use the app\'s flashcards for spaced repetition: a few minutes at the start of each session during Level 3. Re-run one mini quiz from Level 2 each week, choosing the lessons with the lowest scores. Once a week, give a "trace the boxes" warm-up: a short program on paper where students track every variable\'s value line by line in a table. Before starting Level 3, revisit l2-6 (Booleans) and the `5 > 3` preview, because comparisons and `if` statements build directly on it.',
  homeworkIdeas: [
    'Write an "All about me" program using one variable of each type (string, number, boolean, undefined, null) and print each with its `typeof`.',
    'Make a nickname generator: take a first name and a favourite animal, tidy them with `trim()`, change the case, and join them into a code name.',
    'Build a pocket-money or game-coins tracker that starts with a value and updates it with `+=`, `-=` and `++`, printing after every change.',
    'Write a program that turns a number of minutes (for example, the length of a favourite film) into hours and minutes using `Math.floor` and `%`.',
    'Find an old program you wrote and add three helpful "why" comments, then use commenting out to switch off one line and predict what changes.',
    'Extend the Snack Shop project with a new snack and the "snacks until your next coin off" line.'
  ]
});
