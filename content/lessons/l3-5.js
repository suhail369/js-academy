JSA.lesson({
  id: 'l3-5',
  title: 'Logical Operators',
  objectives: [
    'Use `&&` (AND) to check that two conditions are both true.',
    'Use `||` (OR) to check that at least one condition is true.',
    'Use `!` (NOT) to flip a boolean.',
    'Read truth tables and check whether a number is inside a range, like `age >= 8 && age <= 12`.'
  ],
  explanation: [
    'Sometimes one question is not enough. To enter the boss level in a game, you might need to be **level 10 or higher** *and* have the **golden key**. The game ends if you run out of health *or* run out of time. **Logical operators** let you join conditions together into one bigger question.',
    '`&&` means **AND**. `a && b` is `true` only when **both** sides are true. If even one side is false, the whole thing is false. AND is strict, like a door with two locks: you need both keys.',
    '`||` means **OR**. `a || b` is `true` when **at least one** side is true. It is only false when both sides are false. OR is relaxed: one reason is enough. The `|` symbol is called a **pipe**. Look for it on your keyboard; you usually need to hold Shift.',
    '`!` means **NOT**. It flips a boolean: `!true` is `false` and `!false` is `true`. Read `!isPaused` aloud as "not paused".',
    'A **truth table** lists every possible combination of inputs and the answer for each. Two booleans can only be combined in four ways, so the AND and OR tables are short enough to learn by heart.',
    'One of the most useful tricks is checking a **range**: is a number *between* two values? `age >= 8 && age <= 12` is true for 8, 9, 10, 11 and 12. You must write the variable on **both** sides. `age >= 8 && <= 12` is a syntax error.',
    'JavaScript works out `!` first, then `&&`, then `||`. When you mix `&&` and `||`, add round brackets to make your meaning crystal clear: `(hasKey || hasPass) && level >= 5`.'
  ],
  keyTerms: [
    { term: 'logical operator', meaning: 'An operator that combines or flips booleans: `&&`, `||` and `!`.' },
    { term: '&& (AND)', meaning: 'True only when **both** sides are true.' },
    { term: '|| (OR)', meaning: 'True when **at least one** side is true. False only when both are false.' },
    { term: '! (NOT)', meaning: 'Flips a boolean: `!true` is `false`, `!false` is `true`.' },
    { term: 'truth table', meaning: 'A table showing the result of a logical operator for every possible combination of true and false.' },
    { term: 'range check', meaning: 'Testing whether a number lies between two limits, e.g. `age >= 8 && age <= 12`.' }
  ],
  realLife: {
    emoji: '🏠',
    title: 'House rules',
    text: 'Think about rules at home. "You can go to the park **if** your homework is done **AND** it is not dark yet." Both things must be true. "You get pudding **if** you ate your vegetables **OR** it is your birthday." Either one is enough. "You can watch TV if you are **NOT** grounded." Grown-ups use AND, OR and NOT all the time. Now your programs can too.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Truth table for AND and OR. AND needs both; OR needs at least one.',
      headers: ['a', 'b', 'a && b (AND)', 'a || b (OR)'],
      rows: [
        ['true', 'true', 'true', 'true'],
        ['true', 'false', 'false', 'true'],
        ['false', 'true', 'false', 'true'],
        ['false', 'false', 'false', 'false']
      ]
    },
    {
      type: 'table',
      caption: 'Truth table for NOT. It simply flips the value.',
      headers: ['a', '!a (NOT)'],
      rows: [
        ['true', 'false'],
        ['false', 'true']
      ]
    },
    {
      type: 'steps',
      caption: 'Is age inside the range 8 to 12? Checking age = 13 with age >= 8 && age <= 12',
      items: [
        { title: 'age >= 8', text: '13 >= 8 is `true`.' },
        { title: 'age <= 12', text: '13 <= 12 is `false`.' },
        { title: 'true && false', text: 'AND needs both sides to be true, so the answer is `false`: 13 is outside the range.' }
      ]
    }
  ],
  syntax: {
    code: 'condition1 && condition2   // AND: true only if BOTH are true\ncondition1 || condition2   // OR: true if AT LEAST ONE is true\n!condition                 // NOT: flips true and false\n\nage >= 8 && age <= 12      // range check: 8 to 12, including both',
    notes: [
      '`&&` is two ampersands and `||` is two pipes. A single `&` or `|` means something different.',
      'Each side must be a complete condition: `age >= 8 && age <= 12`, not `age >= 8 && <= 12`.',
      'Put `!` directly in front of what it flips: `!hasKey`.',
      'Use round brackets when you mix `&&` and `||`.'
    ]
  },
  example: {
    title: 'Boss level gatekeeper',
    code: `let playerLevel = 12;
let hasGoldenKey = true;
let health = 18;
let secondsLeft = 45;
let isPaused = false;

// AND: both must be true
let canEnterBossLevel = playerLevel >= 10 && hasGoldenKey;
console.log("Boss level open?", canEnterBossLevel);

// OR: at least one must be true
if (health <= 0 || secondsLeft === 0) {
  console.log("Game over!");
} else {
  console.log("Keep fighting!");
}

// NOT: flip a boolean
if (!isPaused) {
  console.log("The game is running.");
}

// Range: is health between 1 and 25?
if (health >= 1 && health <= 25) {
  console.log("Warning: low health!");
}`,
    output: `Boss level open? true
Keep fighting!
The game is running.
Warning: low health!`
  },
  lineByLine: [
    { code: 'let canEnterBossLevel = playerLevel >= 10 && hasGoldenKey;', explain: 'Two questions joined with AND. `12 >= 10` is true and `hasGoldenKey` is true. Both are true, so the answer is `true`.' },
    { code: 'if (health <= 0 || secondsLeft === 0) {', explain: 'Game over if health has run out **or** time has run out. `18 <= 0` is false and `45 === 0` is false. Both are false, so OR gives `false` and the else branch runs.' },
    { code: 'if (!isPaused) {', explain: '`isPaused` is `false`, and `!false` is `true`, so the block runs. Read it as "if not paused".' },
    { code: 'if (health >= 1 && health <= 25) {', explain: 'A range check. `18 >= 1` is true and `18 <= 25` is true, so 18 is inside the range and the warning prints.' },
    { code: '// AND: both must be true', explain: 'Comments (from Level 2) label each part of the program, so it is easy to find your way around.' }
  ],
  mistakes: [
    {
      title: 'Leaving out the variable in a range check',
      wrong: `let age = 10;
if (age >= 8 && <= 12) {
  console.log("Welcome to the club!");
}`,
      right: `let age = 10;
if (age >= 8 && age <= 12) {
  console.log("Welcome to the club!");
}`,
      why: 'Each side of `&&` must be a complete question. `<= 12` on its own does not say *what* should be less than or equal to 12, so JavaScript gives a syntax error (*"Unexpected token \'<=\'"*). Write the variable twice.'
    },
    {
      title: 'Using && when you mean ||',
      wrong: `let day = "Sunday";
if (day === "Saturday" && day === "Sunday") {
  console.log("No school!");
}`,
      right: `let day = "Sunday";
if (day === "Saturday" || day === "Sunday") {
  console.log("No school!");
}`,
      why: 'In English we say "Saturday **and** Sunday are the weekend", but a variable can only hold **one** value at a time, so it can never equal both. That makes the `&&` version always false. The question is really "is it Saturday **or** Sunday?"'
    },
    {
      title: 'Using a single & or |',
      wrong: `let hasKey = true;
let hasMap = true;
console.log(hasKey & hasMap);`,
      right: `let hasKey = true;
let hasMap = true;
console.log(hasKey && hasMap);`,
      why: 'A single `&` or `|` is a different operator used for working with binary numbers. It gives back `1` or `0` instead of `true` or `false`. Logical AND and OR are always **doubled**: `&&` and `||`.'
    },
    {
      title: 'Mixing && and || without brackets',
      wrong: `let hasKey = true;
let hasPass = false;
let level = 1;
if (hasKey || hasPass && level >= 5) {
  console.log("Door opens");
}`,
      right: `let hasKey = true;
let hasPass = false;
let level = 1;
if ((hasKey || hasPass) && level >= 5) {
  console.log("Door opens");
}`,
      why: 'The rule was meant to be "key or pass, **and** level 5". But `&&` is worked out before `||`, so the first version means "key, **or** (pass and level 5)", and a level-1 player with a key walks straight in. Brackets make JavaScript do the OR part first.'
    }
  ],
  teacher: {
    overview: 'The aha: **AND is strict** (everything must be true), **OR is relaxed** (one is enough), and **NOT flips**. Truth tables are the "times tables" of logic, so it is worth learning the four rows by heart. The most practical skill is the range check `x >= low && x <= high`; the most common bug is the English "and" that really means `||`.',
    script: [
      'Unplugged: "Stand up if you are wearing something blue AND you have a brother or sister." Then: "Stand up if you are wearing something blue OR you have a brother or sister." Compare who stood up each time. Ask: "Which one was harder to pass?"',
      'Draw empty AND and OR truth tables on paper. Fill them in together using the stand-up game for each row.',
      'Introduce `!` with a light switch: "NOT on means off, NOT off means on."',
      'Open the example and predict each line. Then change one input at a time (`hasGoldenKey` to `false`, `secondsLeft` to `0`, `isPaused` to `true`, `health` to `40`), predicting before each run.',
      'Teach the range check with a number line on paper: shade 8 to 12. Test 7, 8, 12 and 13 together.',
      'Show the `age >= 8 && <= 12` error and the Saturday-AND-Sunday bug. Ask them to explain each fix in their own words.',
      'Practice questions, then the mini quiz.'
    ],
    questionsToAsk: [
      'What does `true && false` give? (`false`: AND needs both.)',
      'What does `true || false` give? (`true`: OR needs only one.)',
      'What does `!true` give? (`false`.)',
      'Which ages make `age >= 8 && age <= 12` true? (8, 9, 10, 11 and 12.)',
      'Why can `day === "Saturday" && day === "Sunday"` never be true? (A variable holds only one value at a time.)'
    ],
    watchFor: [
      'Writing `age >= 8 && <= 12` without repeating the variable.',
      'Translating the English word "and" straight into `&&` when the code needs `||`.',
      'Typing a single `&` or `|`.',
      'Mixing `&&` and `||` without brackets.',
      'Writing `day === "Saturday" || "Sunday"` (the second part must be a full comparison too).'
    ],
    explorerTips: 'Make two big cards, TRUE and FALSE, and play the truth-table game slowly, one operator at a time. Do AND for a whole session before OR if needed. Use the house-rules examples and let them invent their own rules ("I can have a biscuit if…"). Draw ranges on a number line every time.',
    challengerTips: 'Introduce short-circuiting: with `&&`, if the left side is false the right side is never even looked at; with `||`, if the left side is true the right side is skipped. Show De Morgan\'s laws in the deeper section and ask them to prove one with a truth table. Set the boss-battle challenge.'
  },
  explorer: {
    analogy: '**AND is a door with two locks.** You need key one **and** key two. One key is not enough.\n\n**OR is a house with two doors.** You can get in through the front door **or** the back door. Either one works. You are only stuck outside if **both** doors are locked.\n\n**NOT is opposite day.** Whatever the answer was, NOT says the opposite: yes becomes no, and no becomes yes.'
  },
  challenger: {
    deeper: 'Two clever facts. **1. Short-circuiting:** JavaScript is lazy in a good way. In `a && b`, if `a` is false the answer must be false, so `b` is never even checked. In `a || b`, if `a` is true the answer must be true, so `b` is skipped. **2. De Morgan\'s laws:** "not (a and b)" is the same as "(not a) or (not b)", and "not (a or b)" is the same as "(not a) and (not b)". For example, "it is NOT true that I have the key AND the map" means "I am missing the key OR I am missing the map". This helps you rewrite confusing conditions into clearer ones.',
    code: `let hasKey = true;
let hasMap = false;

console.log(!(hasKey && hasMap));
console.log(!hasKey || !hasMap);
console.log(!(hasKey || hasMap));
console.log(!hasKey && !hasMap);`,
    output: `true
true
false
false`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which operator means AND?',
      options: ['||', '!', '&&', '=='],
      answer: 2,
      hints: ['It is a doubled symbol that you might also see in the name of a shop, like "Smith & Sons".'],
      solution: '`&&` means AND. `||` means OR, `!` means NOT, and `==` is the loose equality we avoid.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `let hasSword = true;
let hasShield = false;
console.log(hasSword && hasShield);
console.log(hasSword || hasShield);
console.log(!hasShield);`,
      answer: 'false\ntrue\ntrue',
      hints: ['AND needs both. OR needs one. NOT flips.', 'Use the truth table: `true && false`, `true || false`, `!false`.'],
      solution: '`true && false` is **false** (not both). `true || false` is **true** (at least one). `!false` is **true** (flipped).'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: `false || false` gives `true`.',
      answer: false,
      hints: ['Look at the last row of the OR truth table.'],
      solution: '**False.** OR is only false when **both** sides are false, and that is exactly this case.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Junior Coding Club is for ages 8 to 12, including 8 and 12. Fill in the blanks.',
      code: `let age = 10;
if (age >= 8 ___ age ___ 12) {
  console.log("Welcome to Junior Coding Club!");
}`,
      blanks: [['&&'], ['<=']],
      output: 'Welcome to Junior Coding Club!',
      hints: ['Both parts of the range must be true at the same time.', 'Should 12 itself be allowed in? Which operator includes it?'],
      solution: '`age >= 8 && age <= 12`: both must be true, and `<=` lets 12 in. For 10, both parts are true, so it prints the welcome.'
    },
    {
      id: 'p5', type: 'error',
      q: 'It is Sunday, but this program says "School day." What is wrong?',
      code: `let day = "Sunday";
if (day === "Saturday" && day === "Sunday") {
  console.log("No school today!");
} else {
  console.log("School day.");
}`,
      options: [
        'Strings cannot be compared with `===`.',
        '`day` cannot be "Saturday" and "Sunday" at the same time, so `&&` is never true. It should be `||`.',
        'The else block is in the wrong place.',
        'The variable must be called `Day` with a capital D.'
      ],
      answer: 1,
      solutionCode: `let day = "Sunday";
if (day === "Saturday" || day === "Sunday") {
  console.log("No school today!");
} else {
  console.log("School day.");
}`,
      output: 'No school today!',
      hints: ['Can one variable hold two different values at once?', 'The real question is "is it Saturday, or is it Sunday?"'],
      solution: 'A variable holds one value, so `day === "Saturday" && day === "Sunday"` can never be true. Use `||`: if either one matches, it is the weekend. The fixed code prints **No school today!**'
    },
    {
      id: 'p6', type: 'code',
      q: 'A power-up works if the player has `energy` **above 20**, **or** has a bonus star. Using the starter values, print `Power-up activated!` if it works, otherwise `Not enough energy.`',
      starter: `let energy = 10;
let hasBonusStar = true;

// Your if/else goes here
`,
      solutionCode: `let energy = 10;
let hasBonusStar = true;

if (energy > 20 || hasBonusStar) {
  console.log("Power-up activated!");
} else {
  console.log("Not enough energy.");
}`,
      check: { output: 'Power-up activated!' },
      hints: ['"Either one is enough" means OR: `||`.', '`hasBonusStar` is already a boolean, so you can use it as it is.'],
      solution: '`energy > 20 || hasBonusStar`: 10 is not above 20 (false), but there is a bonus star (true). OR needs only one, so it prints **Power-up activated!**'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let isHungry = true;
let hasSnack = true;
if (isHungry && hasSnack) {
  console.log("Snack time!");
}`,
      options: ['Snack time!', 'Nothing is printed', 'true', 'An error'],
      answer: 0,
      hints: ['Are **both** variables true?'],
      solution: 'Both are `true`, so `true && true` is `true` and it prints **Snack time!**'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Look at the OR truth table. When is `a || b` false?',
      options: ['When a is true', 'When both are true', 'Only when both are false', 'Never'],
      answer: 2,
      hints: ['OR is happy if it finds just one true.'],
      solution: 'OR is false **only when both sides are false**. In every other row, at least one side is true, so OR is true.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'Remember: `!` first, then `&&`, then `||`, unless brackets say otherwise. What is printed?',
      code: `let level = 3;
let hasKey = true;
let hasPass = false;
console.log(hasKey || hasPass && level >= 5);
console.log((hasKey || hasPass) && level >= 5);
console.log(!(level > 2) || hasPass);`,
      answer: 'true\nfalse\nfalse',
      hints: ['Line 1: work out `hasPass && level >= 5` first, then the `||`.', 'Line 2: the brackets are done first.', 'Line 3: what is `!(true)`?'],
      solution: 'Line 1: `hasPass && level >= 5` is `false && false` = false, then `true || false` = **true**. Line 2: `(true || false)` = true, then `true && false` = **false**. Line 3: `!(3 > 2)` = `!true` = false, then `false || false` = **false**.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'A new password must be **8 to 20 characters** long. Using `.length`, print `Password must be 8 to 20 characters.` if the password is too short **or** too long, otherwise print `Password length OK.`',
      starter: `let password = "dragon";

// Check the length here
`,
      solutionCode: `let password = "dragon";

if (password.length < 8 || password.length > 20) {
  console.log("Password must be 8 to 20 characters.");
} else {
  console.log("Password length OK.");
}`,
      check: { output: 'Password must be 8 to 20 characters.' },
      hints: ['Checking for being **outside** a range uses OR: too small OR too big.', '`password.length` gives the number of characters.'],
      solution: '"dragon" has 6 characters, so `6 < 8` is true and OR is satisfied: the warning prints. Notice the pattern: **inside** a range uses `&&` (`>= low && <= high`), while **outside** a range uses `||` (`< low || > high`).'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Boss battle rules.** Use the starter values and print exactly three lines:\n- `Door: open` if the player is level 10 or higher **and** has either the golden key **or** the master pass; otherwise `Door: locked`\n- `Ready: true` or `Ready: false`: the player is ready when health is between 50 and 100 (including both). Print the boolean straight from the comparison.\n- `Let the battle begin!` if the door is open **and** the player is ready; otherwise `Not yet...`',
    starter: `let level = 15;
let hasGoldenKey = false;
let hasMasterPass = true;
let health = 60;

// Your code here
`,
    solutionCode: `let level = 15;
let hasGoldenKey = false;
let hasMasterPass = true;
let health = 60;

let doorOpen = level >= 10 && (hasGoldenKey || hasMasterPass);
if (doorOpen) {
  console.log("Door: open");
} else {
  console.log("Door: locked");
}

let ready = health >= 50 && health <= 100;
console.log("Ready:", ready);

if (doorOpen && ready) {
  console.log("Let the battle begin!");
} else {
  console.log("Not yet...");
}`,
    check: { output: 'Door: open\nReady: true\nLet the battle begin!' },
    hints: [
      'Use brackets so the "key OR pass" part is worked out together before the AND.',
      'Store each answer in a boolean variable (like `doorOpen` and `ready`) so you can reuse them in the last step.',
      'A range needs the variable twice: `health >= 50 && health <= 100`.'
    ],
    solution: '`level >= 10 && (hasGoldenKey || hasMasterPass)` is `true && (false || true)` = true, so **Door: open**. `health >= 50 && health <= 100` is true for 60, so **Ready: true**. Both stored booleans are true, so `doorOpen && ready` prints **Let the battle begin!** Try `level = 5` or `health = 30` to see the other messages.'
  },
  quiz: [
    {
      q: 'What does `true && false` give?',
      options: ['true', 'false', 'truefalse', 'An error'],
      answer: 1,
      hint: 'AND needs both sides to be true.',
      explain: 'One side is false, so AND gives `false`.'
    },
    {
      q: 'Which condition checks that `age` is between 13 and 19, including both?',
      options: ['age >= 13 || age <= 19', 'age > 13 && age < 19', 'age >= 13 && <= 19', 'age >= 13 && age <= 19'],
      answer: 3,
      hint: 'Both limits must be true at once, the limits themselves count, and the variable appears twice.',
      explain: '`age >= 13 && age <= 19` needs both parts to be true and includes 13 and 19. The `||` version is true for every number, and the third option is a syntax error.'
    },
    {
      q: 'What does `!false` give?',
      options: ['true', 'false', '0', '"not false"'],
      answer: 0,
      hint: 'NOT flips the value.',
      explain: '`!` flips a boolean, so `!false` is `true`.'
    },
    {
      q: 'If `sunny` is `false` and `weekend` is `true`, what does `sunny || weekend` give?',
      options: ['false', 'undefined', 'true', 'sunnyweekend'],
      answer: 2,
      hint: 'OR needs only one true side.',
      explain: '`false || true` is `true`, because at least one side is true.'
    },
    {
      q: 'Which line correctly checks for Saturday OR Sunday?',
      options: ['day === "Saturday" || day === "Sunday"', 'day === "Saturday" && day === "Sunday"', 'day === "Saturday" || "Sunday"', 'day === ("Saturday" && "Sunday")'],
      answer: 0,
      hint: 'Each side of `||` must be a complete comparison.',
      explain: 'Both sides must be full comparisons joined by `||`. The `&&` version can never be true, and `|| "Sunday"` does not compare `day` with anything.'
    }
  ],
  flashcards: [
    { front: 'When is `a && b` true?', back: 'Only when both a and b are true.' },
    { front: 'When is `a || b` false?', back: 'Only when both a and b are false.' },
    { front: 'What does `!` do?', back: 'Flips a boolean: true becomes false, false becomes true.' },
    { front: 'How do you check if `age` is from 8 to 12?', back: '`age >= 8 && age <= 12` (the variable is written twice).' },
    { front: 'Which is worked out first: `&&` or `||`?', back: '`&&` (after `!`). Use brackets to make mixed conditions clear.' }
  ],
  summary: [
    '`&&` (AND) is true only when both sides are true. It is strict.',
    '`||` (OR) is true when at least one side is true. It is relaxed.',
    '`!` (NOT) flips true and false.',
    'Range checks: inside uses `x >= low && x <= high`; outside uses `x < low || x > high`. Always repeat the variable.',
    'Use brackets when mixing `&&` and `||`, and watch out for the English "and" that really means `||`.'
  ]
});
