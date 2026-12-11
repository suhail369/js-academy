JSA.levelGuide(3, {
  overview: 'Level 3 is where programs stop being a straight list of instructions and start **making choices**. Students learn to ask yes/no questions with comparison operators, then use the answers to control which code runs: `if`, `else`, else-if chains, logical operators (`&&`, `||`, `!`), nested conditions and `switch`. The level ends with truthy/falsy values, the ternary operator and full multi-decision programs, finishing with the Theme Park Ride Checker project. Input is always simulated with variables at the top of the program ("change this value and run again"), which builds the habit of testing several cases.',
  whyItMatters: 'Decisions are the heart of every interesting program: a game deciding whether you have won, an app deciding which screen to show, a website deciding whether your password is right. Without conditions, a program does exactly the same thing every time. Level 3 also builds two skills professionals rely on every day: **tracing** code by hand to predict what it will do, and **testing** with several inputs, especially boundary values, to prove it works. Loops (Level 4) depend completely on conditions, so a solid Level 3 makes the rest of the course much easier.',
  goals: [
    'Use `>`, `<`, `>=`, `<=`, `===` and `!==` and explain that every comparison gives a boolean.',
    'Explain why we use `===` rather than `==`, and that text comparisons are case-sensitive.',
    'Write `if`, `if/else` and `if / else if / else` statements with correct brackets, braces and indentation.',
    'Order the conditions in an else-if chain correctly and use a final `else` as a catch-all.',
    'Combine conditions with `&&`, `||` and `!`, including range checks like `age >= 8 && age <= 12`.',
    'Decide when to nest conditions and when to combine them with `&&`.',
    'Write a `switch` with `case`, `break` and `default`, and spot fall-through bugs.',
    'Name the six falsy values and use the ternary operator for two-way choices.',
    'Plan, build and test a complete decision program with several test cases.'
  ],
  prerequisites: [
    'Level 1: writing and running code, `console.log()`, reading error messages.',
    'Level 2: variables with `let` and `const`, strings, numbers and booleans, joining text with `+`, arithmetic including `%`, comments and `Number()` conversion.',
    'Confidence predicting what a short program will print before running it.'
  ],
  keyVocabulary: [
    { term: 'comparison operator', meaning: 'A symbol such as `>`, `<=` or `===` that compares two values and gives `true` or `false`.' },
    { term: 'boolean', meaning: 'A value that is only ever `true` or `false`.' },
    { term: 'condition', meaning: 'The question in the round brackets of an `if`. It works out to true or false (or truthy/falsy).' },
    { term: 'code block', meaning: 'Lines grouped together inside curly braces `{ }`.' },
    { term: 'branch', meaning: 'One of the possible paths a program can take at a decision.' },
    { term: 'else-if chain', meaning: 'A sequence of conditions checked top to bottom; the first true one runs and the rest are skipped.' },
    { term: 'logical operator', meaning: '`&&` (AND), `||` (OR) and `!` (NOT), used to combine or flip conditions.' },
    { term: 'nested condition', meaning: 'An `if` inside the block of another `if` or `else`.' },
    { term: 'switch / case / break / default', meaning: 'A decision that matches one value against exact cases; `break` leaves the switch; `default` is the catch-all.' },
    { term: 'truthy / falsy', meaning: 'Whether a value counts as yes or no in a condition. Falsy: `false`, `0`, `""`, `null`, `undefined`, `NaN`.' },
    { term: 'ternary operator', meaning: '`condition ? valueIfTrue : valueIfFalse`: a one-line choice between two values.' },
    { term: 'boundary value', meaning: 'The exact value where a condition flips between true and false. Always test it.' }
  ],
  misconceptions: [
    { myth: '`=` and `===` mean the same thing.', truth: '`=` **puts** a value into a variable; `===` **asks** whether two values are exactly equal. Using `=` in a condition changes the variable and almost always counts as true.' },
    { myth: '`==` is fine because it is shorter.', truth: '`==` quietly converts types (`"5" == 5` is true, `0 == ""` is true), which hides bugs. Always use `===` and `!==`.' },
    { myth: 'Indentation decides which lines are inside an `if`.', truth: 'Curly braces decide. Indentation is for humans, so always use braces and indent to match them.' },
    { myth: 'In an else-if chain, every true condition runs.', truth: 'The chain stops at the **first** true condition. That is why the order of conditions matters.' },
    { myth: '"Saturday and Sunday" means `day === "Saturday" && day === "Sunday"`.', truth: 'A variable holds one value at a time, so that can never be true. The code needs `||`.' },
    { myth: 'A switch case stops by itself after its code.', truth: 'Without `break`, the code falls through into the following cases.' },
    { myth: '`"0"` and `"false"` are falsy.', truth: 'They are non-empty strings, so they are truthy. Only the six falsy values count as no.' }
  ],
  pacing: {
    explorer: 'Plan for about 3 weeks, roughly one lesson per session, with a "catch-up and revise" session after l3-4 and again after l3-7. Spend extra time on l3-2 to l3-4 using physical props (cards, paper gates, the flowchart drawn on paper), because these ideas underpin everything else. In l3-5, teach AND and OR on separate days if needed. In the project, aim for three working riders rather than five.',
    challenger: 'Two to two-and-a-half weeks is realistic: pair lessons l3-2 with l3-3, and l3-6 with l3-7, in single sessions. Push into the challenger practice items and deeper sections (string comparison order, De Morgan\'s laws, intentional fall-through, `||` defaults). In the project, add the takings report and at least two extensions.'
  },
  unplugged: [
    { title: 'Human if-statements ("Simon says")', text: 'Call out rules like "**If** I touch my nose, clap; **else** stamp your feet." Then add chains ("if nose clap, else if ear jump, else wave") and logical operators ("if I touch my nose AND my ear, spin round"). Students must react exactly as the code would. Swap roles so they write the rules.' },
    { title: 'The coin-sorter gates', text: 'Lay paper "gates" on the floor labelled `>= 90`, `>= 80`, `>= 70`, `>= 60` and a box labelled `else`. Students carry a number card along the line and stop at the first gate that says yes. Then shuffle the gates into the wrong order and see what goes wrong with a card reading 95.' },
    { title: 'Truth-table stand-up game', text: 'Ask "Stand up if you are wearing blue AND have a sibling", then the same with OR, then with NOT. Record who stood each time and use the results to fill in AND, OR and NOT truth tables on paper.' },
    { title: 'Theme park gate role-play', text: 'One student is the ride attendant with a printed rule card (age, height, adult, pass type). The other hands over rider cards. The attendant must say each check out loud in order, then announce the price and queue. Use this before coding the Level 3 project.' }
  ],
  assessment: 'A student is ready for Level 4 when they can, without help: (1) predict the output of an if / else if / else chain for several values, including boundary values; (2) write a range check with `&&` and an outside-range check with `||`; (3) explain why condition order matters in a chain; (4) write a small switch with `break` and `default` and explain fall-through; (5) name most of the falsy values and write a simple ternary; and (6) build a working Theme Park Ride Checker for at least three riders, explaining each decision in their own words. Use the mini quizzes (aim for 4/5 or better) and ask them to trace one unfamiliar program aloud.',
  revisionPlan: 'Use the flashcards for 5 minutes at the start of each session during Level 4, because loops use conditions constantly. Once a week, give a short "predict the output" sheet mixing if/else, chains, `&&`/`||` and switch, always including boundary values. Revisit the common mistakes (`=` versus `===`, semicolon after `if (...)`, wrong chain order, missing `break`) by showing buggy code and asking the students to fix it. Before starting Level 4, have them rebuild one rider of the Theme Park project from memory.',
  homeworkIdeas: [
    'Write a "what should I wear?" program using temperature and a rain variable. Test it with at least four different weathers, including the boundary value.',
    'Build a quiz-mark grader with an else-if chain, then test it with 100, 90, 89, 60, 59 and 0.',
    'Write a day-of-the-week switch that prints your after-school activity for each day, with the weekend days stacked into one case.',
    'Create a "Can I adopt a pet?" program combining at least two conditions with `&&` or `||`, with a different message for each reason someone is refused.',
    'Find three decisions in a game or app you use and write each one as a plain-English if/else rule, then as JavaScript.'
  ]
});
