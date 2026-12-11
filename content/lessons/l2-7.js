JSA.lesson({
  id: 'l2-7',
  title: 'Operators',
  objectives: [
    'Explain what an operator and an operand are.',
    'Update variables with the shortcut operators `+=`, `-=`, `*=` and `/=`.',
    'Add or take away 1 with `++` and `--`.',
    'Recognise `+` (joining strings) and `typeof` as operators too.'
  ],
  explanation: [
    'An **operator** is a symbol (or sometimes a word) that **does something** to values. The values it works on are called **operands**. In `7 + 3`, the `+` is the operator, and `7` and `3` are the operands. The operator is the action; the operands are what the action happens to.',
    'You already know quite a few operators! `=` is the **assignment** operator (it puts a value into a box). `+`, `-`, `*` and `/` do maths. `+` can also **join** strings. And `typeof` is an operator that is a word instead of a symbol.',
    'Changing a variable based on its own value is so common that JavaScript has **shortcuts**. Instead of `coins = coins + 5;` you can write `coins += 5;`. They mean exactly the same thing: "take what is in the box, add 5, and put the answer back". The same idea works for the other maths operators: `-=` (take away), `*=` (multiply) and `/=` (divide).',
    '`+=` works with strings too: if `message` holds `"Well done"`, then `message += "!";` adds `"!"` to the end, giving `"Well done!"`. Remember: if either side of `+` is a string, `+` **joins** instead of adding. (There is more about this surprise in the Type Conversion lesson.)',
    'Adding or taking away exactly **1** happens all the time — think of lives, levels, or counting things. So there are two extra-short operators: `lives++` adds 1 (this is called **incrementing**) and `lives--` takes away 1 (**decrementing**).',
    'All of these shortcuts **change** the variable, so it must be made with `let`. Using `+=` or `++` on a `const` gives the familiar error *Assignment to constant variable.*',
    'Some operators work on **two** operands (`5 + 2`, `score = 10`). Others work on just **one**: `typeof score`, `lives++`. In Level 3 you will meet two more families: **comparison operators** like `>` and `===`, which ask questions, and **logical operators** like `&&` (and) and `||` (or), which combine those questions.'
  ],
  keyTerms: [
    { term: 'operator', meaning: 'A symbol or word that does something to values, like `+`, `=`, `++` or `typeof`.' },
    { term: 'operand', meaning: 'A value that an operator works on. In `7 + 3`, the operands are `7` and `3`.' },
    { term: 'assignment operator', meaning: 'The `=` sign, which puts the value on its right into the variable on its left.' },
    { term: 'compound assignment', meaning: 'A shortcut like `+=` or `-=` that does maths with a variable and stores the answer back in it.' },
    { term: 'increment', meaning: 'To add 1 to a variable, written `x++`.' },
    { term: 'decrement', meaning: 'To take 1 away from a variable, written `x--`.' }
  ],
  realLife: {
    emoji: '🍳',
    title: 'Actions in a recipe',
    text: 'A recipe says things like "**whisk** the eggs", "**add** the flour to the milk", "**double** the sugar". The action words (whisk, add, double) are like **operators**, and the ingredients they act on (eggs, flour, milk, sugar) are like **operands**. Some actions need two ingredients ("add the flour **to** the milk"), and some need only one ("whisk the eggs"). JavaScript operators are the same: `+` needs two operands, while `++` needs only one.'
  },
  visual: [
    {
      type: 'boxes',
      caption: 'In 7 + 3, the operator is the action and the operands are what it acts on.',
      items: [
        { label: 'operand', value: '7' },
        { label: 'operator', value: '+' },
        { label: 'operand', value: '3' }
      ]
    },
    {
      type: 'table',
      caption: 'Shortcut operators — every row starts with coins holding 20.',
      headers: ['Shortcut', 'Long version', 'coins afterwards'],
      rows: [
        ['coins += 10;', 'coins = coins + 10;', '30'],
        ['coins -= 5;', 'coins = coins - 5;', '15'],
        ['coins *= 2;', 'coins = coins * 2;', '40'],
        ['coins /= 4;', 'coins = coins / 4;', '5'],
        ['coins++;', 'coins = coins + 1;', '21'],
        ['coins--;', 'coins = coins - 1;', '19']
      ]
    }
  ],
  syntax: {
    code: 'x += 5;   // same as x = x + 5;\nx -= 5;   // same as x = x - 5;\nx *= 2;   // same as x = x * 2;\nx /= 2;   // same as x = x / 2;\nx++;      // add 1\nx--;      // take away 1\n\nmessage += "!";   // add text to the end of a string\ntypeof x          // an operator that is a word',
    notes: [
      'There is **no space** inside the shortcut: write `+=`, not `+ =`.',
      'The variable must be a `let`, because these operators change it.',
      '`x++` and `x--` only ever change the value by exactly 1.',
      'Comparison and logical operators (like `>`, `===` and `&&`) are coming in Level 3.'
    ]
  },
  example: {
    title: 'A video-game hero\'s stats',
    code: `const heroName = "Shadow Fox";
let health = 100;
let coins = 0;
let xp = 40;
let lives = 3;

coins += 25;
health -= 30;
xp *= 2;
console.log(heroName + " | health " + health + " | coins " + coins + " | XP " + xp);

lives--;
health += 20;
coins -= 10;
console.log(heroName + " | health " + health + " | coins " + coins + " | lives " + lives);

console.log(typeof heroName, typeof lives);`,
    output: `Shadow Fox | health 70 | coins 25 | XP 80
Shadow Fox | health 90 | coins 15 | lives 2
string number`
  },
  lineByLine: [
    { code: 'coins += 25;', explain: 'The hero picks up a bag of 25 coins. Short for `coins = coins + 25;` — 0 + 25 = 25.' },
    { code: 'health -= 30;', explain: 'A dragon hits the hero! Short for `health = health - 30;` — 100 − 30 = 70.' },
    { code: 'xp *= 2;', explain: 'A double-XP power-up. Short for `xp = xp * 2;` — 40 × 2 = 80.' },
    { code: 'console.log(heroName + " | health " + health + ...);', explain: 'Here `+` is the **joining** operator. Because the pieces include strings, the numbers are joined into one long line of text.' },
    { code: 'lives--;', explain: 'The hero falls into a pit and loses one life. `--` takes away exactly 1: 3 becomes 2.' },
    { code: 'health += 20;', explain: 'A potion heals 20 points: 70 + 20 = 90.' },
    { code: 'console.log(typeof heroName, typeof lives);', explain: '`typeof` is an operator too — it works on one operand and gives back its type: `string` and `number`.' }
  ],
  mistakes: [
    {
      title: 'A space inside the shortcut',
      wrong: `let score = 10;
score + = 5;`,
      right: `let score = 10;
score += 5;`,
      why: '`+=` is one operator made of two characters. A space splits it into two separate symbols, which makes no sense to JavaScript and causes a *SyntaxError*.'
    },
    {
      title: 'Writing =+ instead of +=',
      wrong: `let coins = 10;
coins =+ 5;
console.log(coins); // 5!`,
      right: `let coins = 10;
coins += 5;
console.log(coins); // 15`,
      why: 'This sneaky bug gives **no error**. JavaScript reads `coins =+ 5` as `coins = +5`, which simply **replaces** the value with 5. The `+` always comes **before** the `=`.'
    },
    {
      title: 'Using shortcut operators on a const',
      wrong: `const lives = 3;
lives--;`,
      right: `let lives = 3;
lives--;`,
      why: '`--` changes the variable, and a `const` cannot be changed, so you get *TypeError: Assignment to constant variable.* Use `let` for values that will be updated.'
    },
    {
      title: 'Doing the maths but not storing it',
      wrong: `let points = 10;
points + 5;
console.log(points); // still 10`,
      right: `let points = 10;
points += 5;
console.log(points); // 15`,
      why: '`points + 5` works out 15 and then throws the answer away, because nothing stores it. `+=` does the maths **and** puts the answer back in the box.'
    }
  ],
  teacher: {
    overview: 'This lesson gives students the vocabulary (**operator** and **operand**) and the everyday shortcuts real programmers use constantly: `+=`, `-=`, `*=`, `/=`, `++` and `--`. The aha moment: `x += 5` is just a shorter way to write `x = x + 5`. Make sure they can expand any shortcut into the long version — that proves they understand it rather than just memorising symbols.',
    script: [
      'Before the screen: write `7 + 3` on paper. Circle the `+` and say "operator — the action". Underline the numbers and say "operands — what the action happens to". Repeat with `score = 10` and `typeof score`.',
      'Give them a paper "hero card": health 100, coins 0, XP 40, lives 3. Read out events ("You find 25 coins!", "A dragon hits you for 30!") and let them update the card with a pencil.',
      'Now show the same events as code: `coins += 25;`, `health -= 30;`. Ask them to say each one in the long version out loud ("coins equals coins plus 25").',
      'Run the hero example. Ask them to predict both long lines before running.',
      'Introduce `++` and `--` as "the plus-one button" and "the minus-one button".',
      'Show the sneaky `=+` bug. Ask: "Why is there no error, but the answer is wrong?"',
      'Mention that comparison operators (`>`, `===`) and logical operators (`&&`, `||`) are coming in Level 3.',
      'Practice questions, challenge, quiz.'
    ],
    questionsToAsk: [
      'In `12 - 4`, what is the operator and what are the operands? (Operator `-`; operands 12 and 4.)',
      'Write `gems += 3;` the long way. (`gems = gems + 3;`)',
      'If `lives` is 5, what is it after `lives--;`? (4)',
      'Why must a variable be `let` to use `++` on it? (Because `++` changes it, and a `const` cannot change.)',
      'What does `typeof` do, and how many operands does it use? (It gives back the type of a value; one operand.)'
    ],
    watchFor: [
      'Writing `=+` instead of `+=` (no error, wrong answer).',
      'Adding spaces inside `+=` or `++`.',
      'Expecting `x + 1;` on its own to change `x`.',
      'Thinking `x++` can add more than 1.'
    ],
    explorerTips: 'Stick with the paper hero card and update it by hand before each line of code runs. Introduce `+=` and `-=` first, practise them a lot, then `++` and `--`. Leave `*=` and `/=` until those feel easy. Always say the long version out loud.',
    challengerTips: 'Show the difference between `x++` and `++x` when the value is used at the same time (see the Challenger section). Ask them to trace a 6–8 line program mixing all the shortcuts, and to explain why `a = a++` is a confusing line nobody should write.'
  },
  explorer: {
    analogy: 'Picture a **jar of marbles** 🫙 with a label: `marbles`. It starts with 10 marbles inside.\n\n- `marbles += 5;` → tip **5 more** in. Now 15.\n- `marbles -= 3;` → take **3 out**. Now 12.\n- `marbles++;` → drop in **just one**. Now 13.\n- `marbles--;` → take **just one** out. Now 12.\n- `marbles *= 2;` → **double** them! Now 24.\n\nEvery time, you look in the jar, do the action, and the new amount stays in the jar. That is what the shortcut operators do.'
  },
  challenger: {
    deeper: '**Before or after?** `++` can go after the variable (`x++`, called *postfix*) or before it (`++x`, *prefix*). On a line of its own, both just add 1. The difference only shows when you use the value **at the same moment**:\n\n- `let b = a++;` → `b` gets the **old** value of `a`, **then** `a` goes up.\n- `let d = ++c;` → `c` goes up **first**, then `d` gets the **new** value.\n\nThis catches out even experienced programmers, so the safest habit is to use `++` and `--` on a line by themselves.\n\n**Unary and binary.** Operators that take one operand (`typeof`, `++`, `--`) are called **unary**. Operators that take two (`+`, `*`, `=`, `+=`) are called **binary**. JavaScript even has one operator with three operands, which you may meet much later.',
    code: `let a = 5;
let b = a++;
console.log(a, b);

let c = 5;
let d = ++c;
console.log(c, d);`,
    output: `6 5
6 6`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'In `12 - 4`, what are the **operands**?',
      options: ['Only `-`', '`12` and `4`', '`12`, `-` and `4`', 'Only `12`'],
      answer: 1,
      hints: ['The operator is the action. The operands are what the action works on.'],
      solution: 'The operands are **12 and 4** — the values. The `-` is the operator (the action).'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `let goals = 2;
goals += 3;
console.log(goals);`,
      answer: '5',
      hints: ['`goals += 3` means `goals = goals + 3`.'],
      solution: 'It prints **5**. `goals += 3` takes 2, adds 3 and stores 5.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this print?',
      code: `let stars = 10;
stars -= 4;
stars *= 2;
console.log(stars);`,
      options: ['12', '16', '2', '20'],
      answer: 0,
      hints: ['Do one line at a time.', 'After line 2, stars is 6.'],
      solution: 'It prints **12**. Start at 10, take away 4 (6), then double it (12).'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the operator that adds exactly 1 to `steps`, so the program prints `10`.',
      code: `let steps = 9;
steps___;
console.log(steps);`,
      blanks: [['++', '+= 1', '+=1']],
      output: '10',
      hints: ['There is a two-character operator that means "add 1".'],
      solution: '`steps++;` adds 1, turning 9 into **10**. (`steps += 1;` also works.)'
    },
    {
      id: 'p5', type: 'tf',
      q: 'True or false: `coins += 5;` does exactly the same as `coins = coins + 5;`.',
      answer: true,
      hints: ['Write the shortcut out the long way.'],
      solution: '**True.** `+=` is just a shortcut. Both take the current value, add 5, and store the answer back in `coins`.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This should print `15`, but it prints `5` — and there is no error message! What is the bug?',
      code: `let points = 10;
points =+ 5;
console.log(points);`,
      options: [
        '`points` should be a `const`.',
        'The operator is written backwards: it should be `+=`, not `=+`.',
        'You cannot add 5 to 10.',
        '`console.log` is printing the wrong variable.'
      ],
      answer: 1,
      solutionCode: `let points = 10;
points += 5;
console.log(points);`,
      output: '15',
      hints: ['Read `=+ 5` very slowly: what does `= +5` mean?', 'In a shortcut operator, which comes first: the maths symbol or the `=`?'],
      solution: '`points =+ 5` is read as `points = +5`, which just **replaces** 10 with 5. The shortcut is `+=` (maths symbol first). With `points += 5;` the program prints **15**.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Grow a sunflower 🌻. Start with `let height = 12;`. Then, using shortcut operators: in week one it grows **3** cm (`+=`); then plant food **doubles** its height (`*=`); then a snail nibbles **1** cm off the top (`--`). Print the final height.',
      starter: 'let height = 12;\n\n// Week one: grows 3 cm\n\n// Plant food doubles it\n\n// A snail nibbles 1 cm\n\n// Print the height\n',
      solutionCode: `let height = 12;
height += 3;
height *= 2;
height--;
console.log(height);`,
      check: { output: '29' },
      hints: ['Do the steps in order: 12 → ? → ? → ?', '`*=` doubles when you multiply by 2.'],
      solution: '12 + 3 = 15, then 15 × 2 = 30, then 30 − 1 = **29**. Using `+=`, `*=` and `--` keeps each step short and clear.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which line adds 1 to `lives`?',
      options: ['lives+', 'lives--', 'lives++', 'lives = 1'],
      answer: 2,
      hints: ['It is two plus signs.'],
      solution: '`lives++` adds exactly 1. `lives--` takes 1 away, `lives+` is not valid, and `lives = 1` replaces the value with 1.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What will this print?',
      code: `let cookies = 6;
cookies--;
cookies--;
console.log(cookies);`,
      answer: '4',
      hints: ['Each `--` takes away exactly one cookie.'],
      solution: 'It prints **4**. Two cookies were eaten: 6 → 5 → 4.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Trace carefully — postfix `++` is used inside another line. What does this print?',
      code: `let x = 3;
let y = x++;
x *= y;
console.log(x, y);`,
      answer: '12 3',
      hints: ['With `x++`, `y` gets the OLD value of `x` first, then `x` goes up.', 'After line 2: y is 3 and x is 4.'],
      solution: '`let y = x++;` gives `y` the old value **3**, then `x` becomes 4. Then `x *= y` makes `x` = 4 × 3 = **12**. Output: `12 3`.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: '`+=` with strings! What does this print?',
      code: `let chant = "Go";
chant += " team";
chant += "!";
chant += chant;
console.log(chant);
console.log(chant.length);`,
      answer: 'Go team!Go team!\n16',
      hints: ['With strings, `+=` adds text to the end.', 'The last `+=` adds the whole chant onto itself.'],
      solution: 'The chant grows to `"Go team!"` (8 characters). Then `chant += chant` joins it to itself: **Go team!Go team!**, which is **16** characters long.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Rocket mission control.** Start with the variables in the starter. Using **only shortcut operators** (`+=`, `-=`, `*=`, `/=`, `++`), make these updates in order:\n\n1. **Launch:** altitude goes up by 120, fuel goes down by 200, and `" launch"` is added to the end of `missionLog`.\n2. **Boost:** altitude is multiplied by 3, fuel goes down by 150, stage goes up by 1, and `" boost"` is added to the log.\n3. **Glide:** fuel is divided by 2, stage goes up by 1, and `" glide"` is added to the log.\n\nThe print lines are already written. The output must be:\n\n`Stage 3`\n`Altitude 360`\n`Fuel 75`\n`Log: launch boost glide`',
    starter: 'let fuel = 500;\nlet altitude = 0;\nlet stage = 1;\nlet missionLog = "Log:";\n\n// 1. Launch\n\n// 2. Boost\n\n// 3. Glide\n\nconsole.log("Stage", stage);\nconsole.log("Altitude", altitude);\nconsole.log("Fuel", fuel);\nconsole.log(missionLog);\n',
    solutionCode: `let fuel = 500;
let altitude = 0;
let stage = 1;
let missionLog = "Log:";

// 1. Launch
altitude += 120;
fuel -= 200;
missionLog += " launch";

// 2. Boost
altitude *= 3;
fuel -= 150;
stage++;
missionLog += " boost";

// 3. Glide
fuel /= 2;
stage++;
missionLog += " glide";

console.log("Stage", stage);
console.log("Altitude", altitude);
console.log("Fuel", fuel);
console.log(missionLog);`,
    check: { output: 'Stage 3\nAltitude 360\nFuel 75\nLog: launch boost glide' },
    hints: [
      'Each instruction is one line with one shortcut operator.',
      'To add text to the end of a string, use `+=` with a string — remember the space at the start of `" launch"`.',
      'Check your fuel: 500 − 200 − 150 = 150, then halved.'
    ],
    solution: 'Altitude: 0 + 120 = 120, then × 3 = **360**. Fuel: 500 − 200 = 300, − 150 = 150, ÷ 2 = **75**. Stage: 1 → 2 → **3** with `++`. The log grows with `+=`: `"Log:"` → `"Log: launch"` → `"Log: launch boost"` → `"Log: launch boost glide"`.'
  },
  quiz: [
    {
      q: 'In `a * b`, what is the `*`?',
      options: ['An operand', 'A variable', 'An operator', 'A string'],
      answer: 2,
      hint: 'It is the action, not the thing being acted on.',
      explain: '`*` is the operator (multiply). `a` and `b` are its operands.'
    },
    {
      q: 'What is `n` after this code? `let n = 4; n *= 3;`',
      options: ['12', '7', '43', '1'],
      answer: 0,
      hint: '`n *= 3` means `n = n * 3`.',
      explain: '4 × 3 = 12, which is stored back in `n`.'
    },
    {
      q: 'Which does the same as `x = x - 1;`?',
      options: ['x++', 'x--', 'x =- 1', 'x - 1'],
      answer: 1,
      hint: 'Two minus signs.',
      explain: '`x--` takes away exactly 1 and stores the result. (`x =- 1` would set x to -1!)'
    },
    {
      q: 'Which family of operators will you learn in Level 3?',
      options: ['=', '+=', '++', 'Comparison operators like > and ==='],
      answer: 3,
      hint: 'They ask questions so that programs can make decisions.',
      explain: 'Comparison operators (`>`, `<`, `===` and friends) and logical operators (`&&`, `||`, `!`) come in Level 3.'
    },
    {
      q: 'What does the `typeof` operator do?',
      options: ['Types text onto the screen', 'Changes a value into a different type', 'Gives back a string naming the type of its operand', 'Deletes a variable'],
      answer: 2,
      hint: 'Think about what `typeof 42` gives.',
      explain: '`typeof` looks at one operand and gives back its type as a string, like `"number"`.'
    }
  ],
  flashcards: [
    { front: 'What is an operator? What is an operand?', back: 'An operator is the action (like `+`); operands are the values it acts on (like `7` and `3`).' },
    { front: 'What does `x += 5` mean?', back: '`x = x + 5` — add 5 and store the answer back in x.' },
    { front: 'What do `++` and `--` do?', back: '`++` adds exactly 1 (increment); `--` takes away exactly 1 (decrement).' },
    { front: 'Why is `x =+ 5` a bug?', back: 'It means `x = +5`, which replaces the value with 5 instead of adding.' }
  ],
  summary: [
    'An **operator** is an action (`+`, `=`, `++`, `typeof`); **operands** are the values it works on.',
    'Shortcuts `+=`, `-=`, `*=`, `/=` do maths with a variable and store the answer back.',
    '`++` adds 1 and `--` takes away 1.',
    '`+` joins strings, and `+=` adds text to the end of a string.',
    'These operators change variables, so use `let`. Comparison and logical operators come in Level 3.'
  ]
});
