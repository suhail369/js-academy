JSA.lesson({
  id: 'l2-2',
  title: 'let, const and var',
  objectives: [
    'Create a constant with `const` for a value that should never change.',
    'Explain the error *"Assignment to constant variable."* and fix it.',
    'Choose between `let` and `const` using the rule of thumb: `const` by default, `let` when it changes.',
    'Recognise `var` as the old way of making variables and explain why we avoid it.'
  ],
  explanation: [
    'In the last lesson you made variables with `let`. But some values in a program should **never change** — the number of days in a week, the year you were born, the maximum number of players in a game. For those, JavaScript gives us a second keyword: `const`, short for **constant** (something that stays the same).',
    'You create a `const` exactly like a `let`: `const daysInWeek = 7;`. The difference comes later. If any line tries to put a new value into a `const` box, JavaScript stops the program with an error: **TypeError: Assignment to constant variable.**',
    'That error is actually a **good** thing. Think of `const` as a box with a **lock** on it. The lock protects important values from being changed by accident — by a typo, or by a teammate who did not realise the value was meant to stay fixed. The error tells you straight away instead of letting a hidden bug sneak in.',
    'Because a `const` box is locked the moment it is made, you must give it its value **on the same line**. `const maxPlayers;` on its own is an error: a locked box can never be filled later.',
    'Before 2015, JavaScript only had one keyword for variables: `var`. You will still see it in old code and in older tutorials online. It works, but it has some strange habits. For example, it lets you create the same box twice without any warning, and you can even use a `var` variable **before** the line that creates it without getting an error. `let` and `const` were added to the language to fix those problems.',
    '**Rule of thumb:** start with `const`. Only switch to `let` if you know the value will need to change. Do not use `var` in new code. Following this rule makes your programs safer and easier to read, because anyone can see at a glance which values are fixed and which ones move.'
  ],
  keyTerms: [
    { term: 'constant', meaning: 'A value that stays the same and never changes while the program runs.' },
    { term: 'const', meaning: 'A keyword that creates a variable whose value is locked: it can never be given a new value.' },
    { term: 'reassign', meaning: 'To put a new value into a variable that already exists, like `score = 20;`.' },
    { term: 'var', meaning: 'The old keyword for making variables (from before 2015). It still works but has confusing habits, so we avoid it.' },
    { term: 'hoisting', meaning: 'JavaScript\'s habit of setting up `var` variables at the top of the program before any code runs, so they exist (but are empty) even above the line that creates them.' },
    { term: 'TypeError', meaning: 'A kind of error that happens when you try to do something a value is not allowed to do — like changing a `const`.' }
  ],
  realLife: {
    emoji: '🎂',
    title: 'Permanent marker or whiteboard pen?',
    text: 'Imagine planning your birthday party on a big poster. The **date** of your birthday is written in **permanent marker** — it is never going to change, so in code it would be a `const`. The **number of guests coming** is written in **whiteboard pen**, because it changes every time someone replies to the invitation — that is a `let`. And `var`? That is like an old pen from the back of the drawer that sometimes writes on the wrong page. It still works, but nobody chooses it any more.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'Three ways to make a variable — and which one to pick.',
      columns: [
        { title: 'const', emoji: '🔒', points: ['Value is locked once it is made', 'Must get its value on the same line', 'Changing it gives a TypeError', 'Use for: birthdays, prices, max lives', 'Your **first** choice'] },
        { title: 'let', emoji: '🔄', points: ['Value can be changed later', 'Changing it needs no keyword: `score = 5;`', 'Use for: scores, ages, guests coming', 'Use when you **know** it will change'] },
        { title: 'var', emoji: '📜', points: ['The old way (before 2015)', 'Can be declared twice with no warning', 'Can be used before its line (gives `undefined`)', 'Avoid it in new code'] }
      ]
    },
    {
      type: 'boxes',
      caption: 'A party plan: locked boxes (const) and changeable boxes (let).',
      items: [
        { label: 'partyDay', value: '"Saturday"', note: 'const 🔒' },
        { label: 'maxGuests', value: '12', note: 'const 🔒' },
        { label: 'guestsComing', value: '9', note: 'let 🔄' }
      ]
    }
  ],
  syntax: {
    code: 'const name = value;   // locked: can never be given a new value\nlet name = value;     // can be changed later with name = newValue;\nvar name = value;     // the old way: avoid it',
    notes: [
      'A `const` **must** be given its value on the same line it is created.',
      'Trying to change a `const` stops the program with *TypeError: Assignment to constant variable.*',
      'Rule of thumb: use `const` by default, `let` when the value will change, and never `var`.',
      'Constants use the same camelCase names as other variables, for example `birthYear` or `maxGuests`.'
    ]
  },
  example: {
    title: 'Birthday party planner',
    code: `const birthdayGirl = "Priya";
const partyDay = "Saturday";
const maxGuests = 12;
let guestsComing = 0;

console.log("Party for", birthdayGirl, "on", partyDay);

guestsComing = guestsComing + 5;
console.log("Guests coming:", guestsComing);

guestsComing = guestsComing + 4;
console.log("Guests coming:", guestsComing);
console.log("Spaces left:", maxGuests - guestsComing);`,
    output: `Party for Priya on Saturday
Guests coming: 5
Guests coming: 9
Spaces left: 3`
  },
  lineByLine: [
    { code: 'const birthdayGirl = "Priya";', explain: 'The name of the birthday girl will not change during the party plan, so it goes in a locked `const` box.' },
    { code: 'const maxGuests = 12;', explain: 'The room only fits 12 guests. That limit is fixed, so it is a `const` too. If any later line tried to change it, JavaScript would stop with an error.' },
    { code: 'let guestsComing = 0;', explain: 'Nobody has replied yet, so we start at 0. This number **will** change as replies arrive, so it must be a `let`.' },
    { code: 'console.log("Party for", birthdayGirl, "on", partyDay);', explain: 'Print several things separated by commas. JavaScript puts a space between each one: `Party for Priya on Saturday`.' },
    { code: 'guestsComing = guestsComing + 5;', explain: 'Five friends say yes. Read the right side first: 0 + 5 = 5, then store 5 back in the box. No `let` here — the box already exists.' },
    { code: 'console.log("Spaces left:", maxGuests - guestsComing);', explain: 'We can do maths with constants too — we just cannot change them. 12 − 9 = 3 spaces left.' }
  ],
  mistakes: [
    {
      title: 'Trying to change a const',
      wrong: `const lives = 3;
lives = 2;`,
      right: `let lives = 3;
lives = 2;`,
      why: 'A `const` is locked, so JavaScript stops with *"TypeError: Assignment to constant variable."* If a value needs to change (like lives in a game), it should have been a `let` from the start.'
    },
    {
      title: 'Creating a const without a value',
      wrong: `const maxSpeed;
maxSpeed = 100;`,
      right: `const maxSpeed = 100;`,
      why: 'A `const` must be filled on the same line. Without a value you get *"SyntaxError: Missing initializer in const declaration"*. "Initializer" just means the starting value.'
    },
    {
      title: 'Using var in new code',
      wrong: `var coins = 10;
var coins = 20;
console.log(coins);`,
      right: `let coins = 10;
coins = 20;
console.log(coins);`,
      why: 'With `var`, declaring `coins` twice gives **no warning** — the first box is silently replaced. In a big program that could wipe out a value you needed. With `let`, JavaScript would warn you that the name already exists.'
    },
    {
      title: 'Using let for values that never change',
      wrong: `let daysInWeek = 7;
let hoursInDay = 24;`,
      right: `const daysInWeek = 7;
const hoursInDay = 24;`,
      why: 'This is not an error — the code runs. But you lose the lock. If a bug later changes `daysInWeek` to 8, nothing warns you. Using `const` also tells anyone reading your code: "this value is fixed".'
    }
  ],
  teacher: {
    overview: 'The aha moment: `const` is a **locked** box and `let` is an **unlocked** one — and the lock is a helpful safety feature, not an annoyance. Students should leave able to choose the right keyword using "`const` by default, `let` when it changes", and know that `var` is old code they may see online but should not write.',
    script: [
      'Before the screen: take two envelopes. Write `const birthYear` on one and seal it with tape; write `let age` on the other and leave it open. Put a slip of paper inside each.',
      'Say: "Some values never change, like the year you were born. Others change, like your age. JavaScript has a keyword for each: `const` for locked boxes, `let` for open ones."',
      'Try to swap the paper in the sealed envelope. Ask: "What should JavaScript do if a program tries this?" (Stop and complain.) Run `const lives = 3; lives = 2;` in the playground and read the error message together.',
      'Say: "The error is a friend. It caught a mistake straight away." Ask them to fix it by changing `const` to `let`.',
      'Run the birthday party example. Ask them to point to each variable and say whether it is locked or open, and why.',
      'Show `var` briefly: run `var snack = "crisps"; var snack = "apple";` and show that there is no warning. Say: "This is why `var` retired. You will see it in old tutorials — when you do, read it as `let`, but write `let` or `const` yourself."',
      'Write the rule of thumb on a sticky note for their screen: **const first, let if it changes, never var**.',
      'Do the practice questions, then the challenge (fixing the scoreboard), then the quiz.'
    ],
    questionsToAsk: [
      'Which keyword would you use for the number of players in a football team? (`const` — it is always 11 per side.)',
      'Which keyword would you use for the time left on a countdown? (`let` — it changes every second.)',
      'What does the error "Assignment to constant variable." mean? (The program tried to put a new value into a `const`.)',
      'Why can `const maxSpeed;` not work on its own? (A const is locked as soon as it is made, so it must get its value on that same line.)',
      'Why do we avoid `var`? (It lets you declare the same name twice without warning, and can be used before it is created — both hide bugs.)'
    ],
    watchFor: [
      'Thinking errors mean they did something "bad". Reframe the `const` error as JavaScript protecting them.',
      'Using `const` for something that clearly changes (a score) and then being confused by the error.',
      'Writing `const` or `let` again when changing a value (`let guestsComing = 5;` on a later line).',
      'Spending too long on `var`. It only needs a few minutes — the key message is "recognise it, do not use it".'
    ],
    explorerTips: 'Use the sealed and open envelopes for every example, and act out each line before running it. Sort a pile of cards ("your birthday", "your height", "number of legs a spider has", "your score in a game") into a LOCKED pile and an OPEN pile. Skip the hoisting details of `var` — "it is old and has bad habits" is enough.',
    challengerTips: 'Show the hoisting example from the Challenger section and ask them to explain why `var` prints `undefined` while `let` crashes with an error — and which behaviour is more helpful when hunting for bugs. Ask them to rewrite a short `var`-filled program using the rule of thumb and justify every choice.'
  },
  explorer: {
    analogy: 'Think of a **trophy cabinet** with a glass door and a lock 🏆. Once the trophy is inside and the door is locked, you can **look** at it as much as you like, but you cannot swap it for something else. That is a `const`.\n\nNow think of your **school bag** 🎒. Every day you take things out and put new things in. That is a `let`.\n\n- `const trophy = "Gold cup";` → locked in the cabinet.\n- `let bagItem = "lunchbox";` → in the bag for now.\n- `bagItem = "PE kit";` → swapped. Fine!\n- `trophy = "Silver cup";` → 🚫 locked! JavaScript says *Assignment to constant variable.*'
  },
  challenger: {
    deeper: '**Why is `var` so strange?** When JavaScript starts a program, it first scans for every `var` and creates those boxes at the very top, **empty** (holding `undefined`). This is called **hoisting**. The value is only put in when the program reaches that line. So using a `var` too early gives you `undefined` instead of an error — and a silent wrong value is much harder to track down than a loud error.\n\n`let` and `const` are set up too, but they stay in a "no-entry zone" (programmers call it the *temporal dead zone*) until their line runs. Use them too early and you get a clear error: *Cannot access \'prize\' before initialization*.\n\n`var` also ignores the curly-bracket `{ }` walls that `let` and `const` respect. It only stays inside the walls of **functions**, which you will meet in Level 5. That makes `var` variables leak into places they should not be.',
    code: `console.log(prize);
var prize = "gold medal";
console.log(prize);`,
    output: `undefined
gold medal`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which keyword should you use for a value that must **never** change?',
      options: ['let', 'const', 'var', 'change'],
      answer: 1,
      hints: ['It is short for a word meaning "staying the same".'],
      solution: '`const` (short for *constant*) creates a locked box. Any attempt to give it a new value causes an error, which protects the value.'
    },
    {
      id: 'p2', type: 'error',
      q: 'This code crashes with *"TypeError: Assignment to constant variable."* What is the problem?',
      code: `const goals = 0;
goals = goals + 1;
console.log(goals);`,
      options: [
        'The number 0 needs quotes around it.',
        '`goals` is a `const`, so it cannot be given a new value — it should be made with `let`.',
        'You are not allowed to add 1 to 0.',
        '`console.log` cannot print numbers.'
      ],
      answer: 1,
      solutionCode: `let goals = 0;
goals = goals + 1;
console.log(goals);`,
      output: '1',
      hints: ['Which line is trying to change a value?', 'Was `goals` made with a keyword that allows changes?'],
      solution: 'Goals change during a match, so `goals` must be a `let`. Change `const` to `let` on line 1 and the program prints **1**.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'A week always has 7 days, but the days left until the holidays keep going down. Fill in the right keyword for each variable.',
      code: `___ daysInWeek = 7;
___ daysLeft = 7;
daysLeft = daysLeft - 2;
console.log(daysInWeek, daysLeft);`,
      blanks: [['const'], ['let']],
      output: '7 5',
      hints: ['Which value never changes?', 'Which value is changed on line 3?'],
      solution: '`daysInWeek` is always 7, so it is a `const`. `daysLeft` is changed on line 3, so it must be a `let`. The program prints **7 5**.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: you can create a `const` without a value and fill it in later.',
      answer: false,
      hints: ['Think about the locked trophy cabinet. When must the trophy go in?'],
      solution: '**False.** A `const` is locked the moment it is created, so it must be given its value on the same line. `const x;` gives *SyntaxError: Missing initializer in const declaration*.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'What will this code print?',
      code: `const pet = "hamster";
let food = "seeds";
food = "carrot";
console.log(pet, food);`,
      answer: 'hamster carrot',
      hints: ['`pet` never changes.', '`food` is changed on line 3 — which value is in the box now?'],
      solution: 'It prints **hamster carrot**. `pet` stays `"hamster"`. `food` started as `"seeds"`, but line 3 swapped it for `"carrot"`.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Leo was born in 2014 and is 11. Create a `const` called `birthYear` holding `2014` and a `let` called `age` holding `11`. It is Leo\'s birthday! Add 1 to `age`, then print `birthYear` and `age` on one line using `console.log(birthYear, age);`.',
      starter: '// Create birthYear and age here\n\n// Happy birthday! Add 1 to age\n\n// Print them both\n',
      solutionCode: `const birthYear = 2014;
let age = 11;
age = age + 1;
console.log(birthYear, age);`,
      check: { output: '2014 12' },
      hints: ['Your birth year never changes, but your age does.', 'To add 1: `age = age + 1;` (no keyword at the start).'],
      solution: '`birthYear` is fixed forever, so it is a `const`. `age` changes on every birthday, so it is a `let`. After `age = age + 1;` the program prints **2014 12**.'
    },
    {
      id: 'p7', type: 'mcq', track: 'explorer',
      q: 'Which of these is the best choice for a `const`?',
      options: ['A player\'s score in a game', 'The number of minutes in an hour', 'How many sweets are left in a bag', 'The time shown on a clock'],
      answer: 1,
      hints: ['Which one is exactly the same every single day?'],
      solution: 'There are **always** 60 minutes in an hour, so it never changes — perfect for `const`. Scores, sweets left and the clock time all change, so they need `let`.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const team = "Tigers";
let points = 2;
points = 5;
console.log(team, points);`,
      options: ['Tigers 2', 'Tigers 5', 'team points', 'An error'],
      answer: 1,
      hints: ['Only `points` is changed. Is it a `let` or a `const`?'],
      solution: 'It prints **Tigers 5**. `points` is a `let`, so changing it to 5 is allowed. `team` is a `const`, but we never try to change it, so there is no error.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'This old-style code uses `var`. Read it carefully. What does it print?',
      code: `console.log(snack);
var snack = "popcorn";
snack = "nachos";
console.log(snack);`,
      answer: 'undefined\nnachos',
      hints: ['Remember hoisting: `var` boxes are created at the top, but empty.', 'The first line runs before the value `"popcorn"` is put in.'],
      solution: 'Line 1 prints **undefined**, because hoisting created the `snack` box early but did not fill it. Then it gets `"popcorn"`, then `"nachos"`, so the last line prints **nachos**. With `let`, line 1 would have crashed with a clear error instead.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'Using a `let` variable before its line causes an error, but using a `var` variable too early just gives `undefined`. Explain which behaviour is more helpful for a programmer, and why.',
      hints: ['Imagine you have a bug in a 500-line program. Which is easier to find: a loud error that names the line, or a quiet wrong value?'],
      solution: 'The `let` error is more helpful. It stops the program straight away and tells you exactly which variable was used too early, so you can find and fix the bug quickly. With `var`, the program carries on with `undefined`, which might cause strange results much later (like printing "undefined" on a scoreboard), and you have to hunt backwards to discover where it came from.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Fix the house-points scoreboard.** The code below was written by someone who chose all the wrong keywords — it uses an old `var`, and it even crashes! Change the keywords so that values which never change use `const`, the value that changes uses `let`, and there is no `var`. Do not change anything else. When it works it prints:\n\n`Red House has 7 points`',
    starter: 'var houseName = "Red House";\nconst points = 0;\nlet pointsForWin = 3;\nlet pointsForDraw = 1;\n\npoints = points + pointsForWin;\npoints = points + pointsForWin;\npoints = points + pointsForDraw;\n\nconsole.log(houseName, "has", points, "points");\n',
    solutionCode: `const houseName = "Red House";
let points = 0;
const pointsForWin = 3;
const pointsForDraw = 1;

points = points + pointsForWin;
points = points + pointsForWin;
points = points + pointsForDraw;

console.log(houseName, "has", points, "points");`,
    check: { output: 'Red House has 7 points' },
    hints: [
      'Run the code first and read the error. Which variable is the program trying to change?',
      'Go through the four variables one at a time and ask: "Does this ever get a new value in the program?"',
      'Only `points` changes. Everything else is fixed — including `houseName`, which should not use the old `var`.'
    ],
    solution: '`points` changes three times, so it must be `let` (that fixes the crash). `pointsForWin` and `pointsForDraw` are the rules of the competition — they never change, so they become `const`. `houseName` never changes either, so the old `var` becomes `const`. The total is 0 + 3 + 3 + 1 = 7.'
  },
  quiz: [
    {
      q: 'What happens when this code runs?',
      code: 'const speed = 50;\nspeed = 60;',
      options: ['speed becomes 60', 'speed becomes 110', 'TypeError: Assignment to constant variable.', 'Nothing happens at all'],
      answer: 2,
      hint: 'Is `speed` locked or unlocked?',
      explain: '`speed` is a `const`, so it cannot be given a new value. JavaScript stops with a TypeError.'
    },
    {
      q: 'What is the rule of thumb for choosing a keyword?',
      options: ['Use const by default, and let when the value will change', 'Use var for everything', 'Use let for everything', 'Use const only for text'],
      answer: 0,
      hint: 'Start with the safest choice.',
      explain: 'Start with `const` for safety. Switch to `let` only when the value needs to change. Never use `var` in new code.'
    },
    {
      q: 'Why do modern programmers avoid `var`?',
      options: ['It is slower to type', 'It only works with numbers', 'It no longer works in browsers', 'It has confusing habits, like allowing the same name to be declared twice'],
      answer: 3,
      hint: 'It still works — so the reason is about its behaviour.',
      explain: '`var` still works, but it lets you declare the same name twice without warning and can be used before it is created (giving `undefined`). Both hide bugs.'
    },
    {
      q: 'Which keyword is best for a game character\'s **current health**, which goes up and down?',
      options: ['const', 'let', 'var', 'It does not matter'],
      answer: 1,
      hint: 'Does the value change while the game runs?',
      explain: 'Health changes all the time, so it needs `let`. A `const` would crash the first time the character got hurt.'
    },
    {
      q: 'Which line causes an error?',
      options: ['const pi = 3.14;', 'let lives = 3;', 'const team;', 'let team = "Owls";'],
      answer: 2,
      hint: 'One of these makes a locked box with nothing inside.',
      explain: '`const team;` has no value, so JavaScript reports *Missing initializer in const declaration*. A `const` must be given its value on the same line.'
    }
  ],
  flashcards: [
    { front: 'What does `const` do?', back: 'Creates a variable whose value is locked and can never be given a new value.' },
    { front: 'What does "Assignment to constant variable." mean?', back: 'The program tried to put a new value into a `const`. Use `let` if the value needs to change.' },
    { front: 'Rule of thumb for let and const?', back: '`const` by default; `let` only when the value will change; never `var`.' },
    { front: 'Why avoid `var`?', back: 'It is the old way: it allows the same name twice and can be used before its line (giving `undefined`), which hides bugs.' }
  ],
  summary: [
    '`const` makes a **locked** box: give it a value on the same line, and it can never be changed.',
    'Changing a `const` causes *TypeError: Assignment to constant variable.* — an error that protects you.',
    '`let` makes a box whose value **can** change later.',
    '`var` is the old way. It still works but has confusing habits (like hoisting), so we do not use it.',
    'Rule of thumb: **`const` by default, `let` when it changes, never `var`.**'
  ]
});
