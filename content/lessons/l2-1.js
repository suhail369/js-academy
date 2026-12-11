JSA.lesson({
  id: 'l2-1',
  title: 'Variables: Labelled Boxes',
  objectives: [
    'Explain what a variable is using the idea of a labelled box.',
    'Create a variable with `let` and give it a value.',
    'Change the value stored in a variable and print it with `console.log()`.',
    'Choose clear, sensible names for variables.'
  ],
  explanation: [
    'Programs need to **remember** things: your name, your score, how many lives you have left. A **variable** is how a program remembers something.',
    'Think of a variable as a **box with a label** on it. The label is the variable\'s *name* (like `score`). The thing inside the box is its *value* (like `10`).',
    'To make a new box, we write `let`, then the name, then `=`, then the value: `let score = 10;`. Making a variable for the first time is called **declaring** it.',
    'The `=` sign does **not** mean "equals" like in maths. In JavaScript it means **"put this value into the box"**. That is why it is called the **assignment** operator.',
    'Later in the program, you can **change** what is in the box by writing the name, `=` and a new value — *without* `let` this time: `score = 15;`. The old value is thrown away and the new one takes its place.',
    'Whenever you write the variable\'s name, JavaScript looks inside the box and uses the value. So `console.log(score);` prints whatever is in the `score` box **right now**.'
  ],
  keyTerms: [
    { term: 'variable', meaning: 'A named box that stores a value so the program can remember it and use it later.' },
    { term: 'value', meaning: 'The piece of information stored inside a variable, like `10` or `"Maya"`.' },
    { term: 'declare', meaning: 'To create a brand-new variable, for example with `let`.' },
    { term: 'assign', meaning: 'To put a value into a variable using the `=` sign.' },
    { term: 'let', meaning: 'A JavaScript keyword that creates a variable whose value is allowed to change.' }
  ],
  realLife: {
    emoji: '🎒',
    title: 'Your school locker',
    text: 'Every locker has a **name tag** (the variable name) and **stuff inside** (the value). On Monday your locker holds your PE kit. On Tuesday you swap it for your art folder. The name tag stays the same — only what is inside changes. When a teacher says "fetch what is in locker *maya*", you open it and use whatever is in there *right now*. Variables work exactly like that.'
  },
  visual: [
    {
      type: 'boxes',
      caption: 'Three variables — each is a labelled box holding one value.',
      items: [
        { label: 'playerName', value: '"Maya"', note: 'text' },
        { label: 'score', value: '0', note: 'number' },
        { label: 'lives', value: '3', note: 'number' }
      ]
    },
    {
      type: 'steps',
      caption: 'What happens when we change a variable',
      items: [
        { title: 'let score = 0;', text: 'A new box labelled **score** is made and `0` goes inside.' },
        { title: 'score = 10;', text: 'The `0` is taken out and thrown away. `10` goes in.' },
        { title: 'console.log(score);', text: 'JavaScript looks inside the box and prints `10`.' }
      ]
    }
  ],
  syntax: {
    code: 'let variableName = value;   // create (declare) a variable\nvariableName = newValue;    // change it later (no let!)',
    notes: [
      '`let` is only used the **first** time you create the variable.',
      'The name goes on the **left** of `=`, the value goes on the **right**.',
      'Text values need quotes: `"Maya"`. Numbers do not: `10`.',
      'Names can use letters, digits, `_` and `$`, but cannot start with a digit or contain spaces.'
    ]
  },
  example: {
    title: 'A game remembers your score',
    code: `let playerName = "Maya";
let score = 0;

console.log(playerName);
console.log(score);

score = 10;
console.log("New score:", score);

score = score + 5;
console.log("After a bonus:", score);`,
    output: `Maya
0
New score: 10
After a bonus: 15`
  },
  lineByLine: [
    { code: 'let playerName = "Maya";', explain: 'Create a box called `playerName` and put the text `"Maya"` inside. The quotes tell JavaScript it is text.' },
    { code: 'let score = 0;', explain: 'Create a second box called `score` holding the number `0`. No quotes, because it is a number.' },
    { code: 'console.log(playerName);', explain: 'Look inside `playerName` and print what is there: `Maya`. Notice we do **not** put quotes around the name — we want the value, not the word "playerName".' },
    { code: 'score = 10;', explain: 'Change the value in `score`. No `let` here, because the box already exists. The old `0` is replaced by `10`.' },
    { code: 'console.log("New score:", score);', explain: '`console.log` can print several things separated by commas. It prints the text, a space, then the value of `score`.' },
    { code: 'score = score + 5;', explain: 'Read this from the **right** side first: take what is in `score` (10), add 5 (15), then put the answer back into `score`. Now the box holds 15.' }
  ],
  mistakes: [
    {
      title: 'Using let twice for the same variable',
      wrong: `let score = 0;
let score = 10;`,
      right: `let score = 0;
score = 10;`,
      why: '`let` makes a **new** box. You cannot make two boxes with the same label, so JavaScript shows *"Identifier \'score\' has already been declared"*. Use `let` once, then just change the value.'
    },
    {
      title: 'Putting quotes around the variable name',
      wrong: `let pet = "Rex";
console.log("pet");`,
      right: `let pet = "Rex";
console.log(pet);`,
      why: 'With quotes, `"pet"` is just the **word** pet, so it prints `pet`. Without quotes, JavaScript looks inside the box and prints `Rex`.'
    },
    {
      title: 'Using a variable before creating it',
      wrong: `console.log(goals);
let goals = 3;`,
      right: `let goals = 3;
console.log(goals);`,
      why: 'JavaScript reads from top to bottom. On the first line the box does not exist yet, so you get an error. Always create the variable **above** where you use it.'
    },
    {
      title: 'Spaces or capital-letter mix-ups in names',
      wrong: `let high score = 50;
let highScore = 50;
console.log(highscore);`,
      right: `let highScore = 50;
console.log(highScore);`,
      why: 'Names cannot contain spaces. And JavaScript is **case-sensitive**: `highScore` and `highscore` are two different names. Use *camelCase* (first word small, each new word starts with a capital) and copy the name exactly.'
    }
  ],
  teacher: {
    overview: 'The big idea: a variable is a **named place to remember a value**, and `=` means "put into", not "is equal to". If they leave knowing the box model and that the value can change, the lesson is a success.',
    script: [
      'Before the screen: put three paper cups or envelopes on the table and label them `name`, `score`, `lives`. Put a slip of paper inside each ("Leo", 0, 3).',
      'Say: "Programs need to remember things. A variable is a labelled box. The label is the name, the paper inside is the value."',
      'Swap the paper in `score` from 0 to 10. Ask: "Did the label change?" (No.) "What changed?" (The value inside.) Say: "That is exactly what `score = 10;` does."',
      'Write `let score = 0;` on paper. Read it aloud as: "Let there be a box called score, and put 0 inside." Point out that `=` means *put into*.',
      'Open the example in the playground. Run it together. Then ask them to predict the output **before** each change you make (e.g. change 10 to 99).',
      'Show the mistake `let score` twice. Let them see the error. Say: "Errors are clues, not failures. This one says the box already exists."',
      'Explain `score = score + 5;` with the cups: take the paper out, add 5, write the new number, put it back.',
      'Give 10 minutes of practice questions. Finish with the mini quiz and ask each student to explain a variable to you in one sentence.'
    ],
    questionsToAsk: [
      'What is the difference between the name of a variable and its value? (The name is the label; the value is what is stored inside.)',
      'Why do we not write `let` when we change a variable? (`let` creates a new box; the box already exists.)',
      'If `coins` is 4 and we run `coins = coins + 1;`, what is in the box now? (5)',
      'Why does `console.log("score")` not print the number? (The quotes make it plain text, not the variable.)'
    ],
    watchFor: [
      'Reading `=` as "equals" and getting confused by `score = score + 5` ("that is impossible in maths!"). Re-read it as "put score + 5 into score".',
      'Typing `let` every time they change a value.',
      'Capital-letter mismatches (`playername` vs `playerName`).'
    ],
    explorerTips: 'Keep the physical cups on the table the whole lesson and act out every line before running it. Use only two variables at first. Let them choose the variable names (favourite snack, pet name) so it feels personal. Repeat the "box" sentence often.',
    challengerTips: 'After the basics, ask them to predict a 6–8 line program where variables are copied (`let b = a;`) and then changed. Introduce the swap puzzle (challenge question) and ask *why* a third variable is needed.'
  },
  explorer: {
    analogy: 'Picture a **toy box** with a sticker on the lid that says `snacks`. Right now there is an apple inside. If you take the apple out and put a banana in, the sticker still says `snacks` — only the thing inside changed.\n\n- `let snacks = "apple";` → make the box, put an apple in.\n- `snacks = "banana";` → swap the apple for a banana.\n- `console.log(snacks);` → open the lid and shout what is inside: **banana**!'
  },
  challenger: {
    deeper: 'A variable holds a **copy of the value** (for numbers and text). After `let a = 5; let b = a;` both boxes contain 5, but they are separate boxes. Changing `a` later does **not** change `b`. Programmers also talk about the **state** of a program — the values in all its variables at one moment. Tracing state line by line (like the table in the visual) is one of the most useful debugging skills there is.',
    code: `let a = 5;
let b = a;
a = 100;
console.log(a);
console.log(b);`,
    output: `100
5`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line correctly creates a variable called `pet` holding the text Rex?',
      options: ['let pet = Rex;', 'let pet = "Rex";', 'pet let = "Rex";', 'let "pet" = "Rex";'],
      answer: 1,
      hints: ['Text values need something around them.', 'The order is: `let`, name, `=`, value.'],
      solution: '`let pet = "Rex";` — `let` first, then the name (no quotes), then `=`, then the text value in quotes. Without quotes, JavaScript would think `Rex` is another variable.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `let lives = 3;
lives = 2;
console.log(lives);`,
      answer: '2',
      hints: ['The box starts with 3…', '…but what happens on the second line?'],
      solution: 'It prints **2**. The box `lives` started with 3, but line 2 replaced it with 2. `console.log` always shows what is in the box *right now*.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks to create a variable called `goals` with the value 4, then print it.',
      code: `___ goals = 4;
console.log(___);`,
      blanks: [['let'], ['goals']],
      output: '4',
      hints: ['Which keyword creates a new variable?', 'To print the value, write the variable name without quotes.'],
      solution: '`let goals = 4;` creates the box, and `console.log(goals);` prints its value, **4**.'
    },
    {
      id: 'p4', type: 'error',
      q: 'This code shows an error. What is wrong?',
      code: `let coins = 5;
let coins = 8;
console.log(coins);`,
      options: [
        'Numbers need quotes around them.',
        '`let` is used twice for the same name — the second line should be `coins = 8;`',
        '`console.log` should be `console.print`.',
        'Variables cannot hold the number 8.'
      ],
      answer: 1,
      solutionCode: `let coins = 5;
coins = 8;
console.log(coins);`,
      output: '8',
      hints: ['Read the error: it complains that something "has already been declared".', 'How many times should you use `let` for one variable?'],
      solution: 'You can only **declare** a variable once. The second time, just assign the new value: `coins = 8;`. The fixed code prints **8**.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Create a variable called `favouriteSport` that holds the text `"football"` and print it.',
      starter: '// Write your code below\n',
      solutionCode: `let favouriteSport = "football";
console.log(favouriteSport);`,
      check: { output: 'football' },
      hints: ['Start with `let favouriteSport = `', 'Text needs quotes. Then use `console.log()` with the variable name inside the brackets.'],
      solution: '`let favouriteSport = "football";` stores the text, and `console.log(favouriteSport);` prints it. Spelling and capital letters must match exactly.'
    },
    {
      id: 'p6', type: 'tf',
      q: 'True or false: in JavaScript, `=` means "is equal to", just like in maths.',
      answer: false,
      hints: ['Think about what `score = score + 5;` does.'],
      solution: '**False.** A single `=` means "put the value on the right into the box on the left". That is why `score = score + 5;` makes sense in code even though it looks impossible in maths.'
    },
    {
      id: 'p7', type: 'code', track: 'explorer',
      q: 'Make a variable called `snack` holding `"apple"`. Print it. Then change it to `"banana"` and print it again.',
      starter: '// 1. Make the snack box\n\n// 2. Print it\n\n// 3. Swap in a banana\n\n// 4. Print it again\n',
      solutionCode: `let snack = "apple";
console.log(snack);
snack = "banana";
console.log(snack);`,
      check: { output: 'apple\nbanana' },
      hints: ['Use `let` only on the first line.', 'To change it: `snack = "banana";`'],
      solution: 'Create with `let`, print, re-assign **without** `let`, print again. Output: `apple` then `banana`.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let colour = "blue";
console.log("colour");`,
      options: ['blue', 'colour', '"blue"', 'An error'],
      answer: 1,
      hints: ['Look carefully at the quotes inside `console.log`.'],
      solution: 'It prints **colour**. Because `"colour"` is in quotes, it is just a piece of text — JavaScript does not look inside the variable.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'Trace the boxes carefully. What is printed?',
      code: `let x = 4;
let y = x;
x = x + 6;
y = y + x;
console.log(x, y);`,
      answer: '10 14',
      hints: ['After line 2, both boxes hold 4 — but they are separate boxes.', 'Line 3 makes x = 10. Line 4 uses the NEW x.'],
      solution: '`x` starts at 4 and `y` copies it (4). Then `x` becomes 4 + 6 = **10**. Then `y` becomes 4 + 10 = **14**. Output: `10 14`.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'Explain in your own words why `let total = total + 1;` causes an error if `total` was never created before.',
      hints: ['Read the right-hand side first. What value does JavaScript need?'],
      solution: 'JavaScript works out the right-hand side **first**: `total + 1`. But the box `total` is being created on this very line and has no value yet, so JavaScript cannot read it and throws an error ("Cannot access \'total\' before initialization"). You must create `total` with a starting value first, e.g. `let total = 0;`, and then later write `total = total + 1;`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**The swap puzzle.** You have `let left = "cat";` and `let right = "dog";`. Write code that **swaps** them so `left` holds `"dog"` and `right` holds `"cat"`, then prints `left` and `right` on one line. You may not type the words cat or dog again after the first two lines!',
    starter: 'let left = "cat";\nlet right = "dog";\n\n// Swap them here\n\nconsole.log(left, right);\n',
    solutionCode: `let left = "cat";
let right = "dog";
let spare = left;
left = right;
right = spare;
console.log(left, right);`,
    check: { output: 'dog cat' },
    hints: [
      'If you write `left = right;` straight away, what happens to "cat"? It is lost forever!',
      'Imagine swapping the drinks in two full cups. You need a **third, empty cup**.',
      'Make a third variable to keep a copy of `left` before you overwrite it.'
    ],
    solution: 'Use a spare box: `let spare = left;` (spare holds "cat"), then `left = right;` (left holds "dog"), then `right = spare;` (right holds "cat"). Without the spare box, the first value would be overwritten and lost.'
  },
  quiz: [
    {
      q: 'What is a variable?',
      options: ['A type of error', 'A named box that stores a value', 'A website', 'A maths symbol only'],
      answer: 1,
      hint: 'Think about the locker with a name tag.',
      explain: 'A variable is a named place in the program\'s memory that stores a value so we can use it later.'
    },
    {
      q: 'What does this print?',
      code: 'let lives = 3;\nlives = 5;\nconsole.log(lives);',
      options: ['3', '8', '5', 'lives'],
      answer: 2,
      hint: 'Only the newest value stays in the box.',
      explain: 'The value 3 was replaced by 5, so it prints 5.'
    },
    {
      q: 'Which keyword do we use to create a new variable whose value can change?',
      options: ['let', 'make', 'new', 'box'],
      answer: 0,
      hint: 'It is a short three-letter word.',
      explain: '`let` declares a variable whose value can change later.'
    },
    {
      q: 'Which is a valid variable name?',
      options: ['high score', '2ndPlace', 'my-name', 'highScore'],
      answer: 3,
      hint: 'No spaces, no dashes, and it cannot start with a digit.',
      explain: '`highScore` uses camelCase. Names cannot contain spaces or dashes, or start with a number.'
    },
    {
      q: 'What does `points = points + 2;` do if points is 8?',
      options: ['Shows an error', 'Makes points 10', 'Makes points 2', 'Makes points "82"'],
      answer: 1,
      hint: 'Work out the right-hand side first, then store it.',
      explain: 'JavaScript calculates 8 + 2 = 10, then stores 10 back into `points`.'
    }
  ],
  flashcards: [
    { front: 'What is a variable?', back: 'A labelled box that stores a value so the program can remember it.' },
    { front: 'What does `=` mean in JavaScript?', back: '"Put the value on the right into the variable on the left" (assignment).' },
    { front: 'When do you write `let`?', back: 'Only the first time you create (declare) a variable.' },
    { front: 'Are `score` and `Score` the same variable?', back: 'No — JavaScript is case-sensitive.' }
  ],
  summary: [
    'A **variable** is a labelled box: the name is the label, the value is what is inside.',
    'Create one with `let name = value;` — use `let` only once per variable.',
    '`=` means **put into**, not "equals". `score = score + 5;` adds 5 to the box.',
    'Writing the name (without quotes) uses the value that is in the box right now.',
    'Use clear camelCase names like `playerName` and copy them exactly — capitals matter.'
  ]
});
