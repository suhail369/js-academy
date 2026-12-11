JSA.lesson({
  id: 'l3-1',
  title: 'Comparison Operators',
  objectives: [
    'Use `>`, `<`, `>=` and `<=` to compare two numbers.',
    'Use `===` and `!==` to check whether two values are exactly the same or different.',
    'Explain that every comparison gives back a boolean: `true` or `false`.',
    'Explain why we use `===` instead of `==`, and that comparing text is case-sensitive.'
  ],
  explanation: [
    'Programs are always asking questions. *Is my score higher than the high score? Is the battery below 20? Did the player type the right password?* Before a program can make a decision, it needs a way to **ask** a question like that.',
    'A **comparison operator** asks a yes-or-no question about two values. JavaScript answers with a **boolean**: `true` (yes) or `false` (no). You met booleans in Level 2. Now you will see where they usually come from!',
    'There are six comparison operators to learn:\n- `>` greater than\n- `<` less than\n- `>=` greater than **or equal to**\n- `<=` less than **or equal to**\n- `===` exactly equal to\n- `!==` not equal to',
    'A trick for `>` and `<`: imagine the symbol is a **hungry crocodile\'s mouth**. The open mouth always faces the **bigger** number, because the crocodile wants to eat the biggest meal. `10 > 3` is `true` because the mouth opens towards the 10.',
    'The `=` in `>=` and `<=` matters. `5 > 5` is `false` (5 is not *bigger* than itself), but `5 >= 5` is `true` (5 is bigger **or the same**). The exact number where a question flips from true to false is called the **boundary**, and it is where most bugs hide.',
    '`===` (three equals signs) asks "are these two values **exactly** the same: same value *and* same type?" `7 === 7` is `true`. But `"7" === 7` is `false`, because one is text and the other is a number. Remember: one `=` **puts** a value into a box; three `===` **asks** a question.',
    'JavaScript also has an older `==` (two equals signs). It tries to be "helpful" by quietly converting types before it compares, so `"5" == 5` gives `true`. That sounds handy, but it causes sneaky bugs. Professional programmers use `===` and `!==` almost all the time, and so will we.',
    'When you compare text, JavaScript checks it **letter by letter, exactly**. Capital letters count! `"Dragon" === "dragon"` is `false`. This is called being **case-sensitive**. If you want to ignore capitals, turn both pieces of text into lower case first with `.toLowerCase()`.'
  ],
  keyTerms: [
    { term: 'comparison operator', meaning: 'A symbol such as `>`, `<=` or `===` that compares two values and gives back `true` or `false`.' },
    { term: 'boolean', meaning: 'A value that can only be `true` or `false`. Every comparison produces one.' },
    { term: 'strict equality (===)', meaning: 'Checks that two values are the same value **and** the same type. `"5" === 5` is `false`.' },
    { term: 'not equal (!==)', meaning: 'Checks that two values are different (in value or in type). `3 !== 4` is `true`.' },
    { term: 'boundary', meaning: 'The exact value where a comparison switches between true and false, like 5 in `score >= 5`.' },
    { term: 'case-sensitive', meaning: 'Capital and small letters count as different. `"Leo"` and `"leo"` are not equal.' }
  ],
  realLife: {
    emoji: '🃏',
    title: 'Playing a card game',
    text: 'You and Leo each flip over a card. You compare them: *"Is my 8 bigger than your 5?"* Yes! You win the round. *"Are they the same number?"* No. Every round of the game is just a comparison with a yes-or-no answer. Games, apps and websites make millions of comparisons like this every second. A comparison operator is how a program asks those questions.'
  },
  visual: [
    {
      type: 'table',
      caption: 'The six comparison operators. Every one gives back true or false.',
      headers: ['Operator', 'Question it asks', 'Example', 'Answer'],
      rows: [
        ['>', 'Is the left side bigger?', '9 > 4', 'true'],
        ['<', 'Is the left side smaller?', '9 < 4', 'false'],
        ['>=', 'Is the left side bigger, or the same?', '5 >= 5', 'true'],
        ['<=', 'Is the left side smaller, or the same?', '6 <= 5', 'false'],
        ['===', 'Exactly the same value and type?', '"cat" === "cat"', 'true'],
        ['!==', 'Different value or type?', '3 !== 3', 'false']
      ]
    },
    {
      type: 'compare',
      caption: 'Why we always use === instead of ==',
      columns: [
        { title: '== (loose, avoid it)', emoji: '⚠️', points: ['Quietly converts types before comparing', '"5" == 5 gives true', '0 == "" gives true (surprise!)', 'Can hide bugs in your program'] },
        { title: '=== (strict, use it)', emoji: '✅', points: ['Never converts types', '"5" === 5 gives false', 'Value AND type must match', 'Predictable and safe'] }
      ]
    }
  ],
  syntax: {
    code: 'value1 > value2    // greater than\nvalue1 < value2    // less than\nvalue1 >= value2   // greater than or equal to\nvalue1 <= value2   // less than or equal to\nvalue1 === value2  // exactly equal (same value and same type)\nvalue1 !== value2  // not equal',
    notes: [
      'Every comparison produces a boolean: `true` or `false`.',
      'In `>=` and `<=` the arrow comes **first**, then `=`, with no space in between.',
      'Use `===` and `!==` (three characters), not `==` and `!=`.',
      'You can store the answer in a variable: `let passed = score >= 50;`'
    ]
  },
  example: {
    title: 'Arcade high-score checker',
    code: `let score = 4750;
let highScore = 4200;
let livesLeft = 0;

console.log("New high score?", score > highScore);
console.log("Beat 5000?", score >= 5000);
console.log("Out of lives?", livesLeft === 0);
console.log("Still playing?", livesLeft !== 0);

let isNewRecord = score > highScore;
console.log("Record saved:", isNewRecord);

let secretCode = "Dragon";
console.log("Code correct?", secretCode === "dragon");
console.log("Ignoring capitals?", secretCode.toLowerCase() === "dragon");`,
    output: `New high score? true
Beat 5000? false
Out of lives? true
Still playing? false
Record saved: true
Code correct? false
Ignoring capitals? true`
  },
  lineByLine: [
    { code: 'let score = 4750;', explain: 'Three ordinary variables to compare: the player\'s score, the old high score and the lives left.' },
    { code: 'console.log("New high score?", score > highScore);', explain: 'JavaScript works out `4750 > 4200` first. That is true, so it prints the label and then `true`.' },
    { code: 'console.log("Beat 5000?", score >= 5000);', explain: 'Is 4750 bigger than or equal to 5000? No, so this prints `false`.' },
    { code: 'console.log("Out of lives?", livesLeft === 0);', explain: '`===` asks "is `livesLeft` exactly 0?" It is, so the answer is `true`. Notice: three equals signs, because we are **asking**, not putting 0 into the box.' },
    { code: 'console.log("Still playing?", livesLeft !== 0);', explain: '`!==` asks "is it **different** from 0?" It is not different, so the answer is `false`.' },
    { code: 'let isNewRecord = score > highScore;', explain: 'A comparison is a value, so we can store its answer in a variable. `isNewRecord` now holds `true`.' },
    { code: 'console.log("Code correct?", secretCode === "dragon");', explain: '`"Dragon"` has a capital D and `"dragon"` does not. Text comparisons are case-sensitive, so this is `false`.' },
    { code: 'console.log("Ignoring capitals?", secretCode.toLowerCase() === "dragon");', explain: '`.toLowerCase()` turns `"Dragon"` into `"dragon"` first. Now both sides match exactly, so this is `true`.' }
  ],
  mistakes: [
    {
      title: 'Using one = when you mean to compare',
      wrong: `let lives = 3;
console.log(lives = 0);`,
      right: `let lives = 3;
console.log(lives === 0);`,
      why: 'One `=` is the **assignment** operator: it *puts* 0 into `lives`, wiping out the real value, and prints `0`. To *ask* "is it equal?", use `===`. Say it to yourself: "one equals puts, three equals asks".'
    },
    {
      title: 'Using == instead of ===',
      wrong: `let typedAge = "10";
console.log(typedAge == 10);`,
      right: `let typedAge = "10";
console.log(Number(typedAge) === 10);`,
      why: '`==` quietly turns the text `"10"` into a number and says `true`, hiding the fact that `typedAge` is text. That can cause confusing bugs later (for example `typedAge + 1` gives `"101"`). Convert on purpose with `Number()`, then compare strictly with `===`.'
    },
    {
      title: 'Writing the symbols the wrong way round',
      wrong: `let points = 8;
console.log(points =< 10);`,
      right: `let points = 8;
console.log(points <= 10);`,
      why: '`=<` is not a JavaScript operator, so you get a syntax error. Say it out loud: "less than **or equal to**". The `<` comes first, then the `=`. (And `=>` means something completely different that you will meet much later.)'
    },
    {
      title: 'Forgetting that capitals matter',
      wrong: `let answer = "Paris";
console.log(answer === "paris");`,
      right: `let answer = "Paris";
console.log(answer.toLowerCase() === "paris");`,
      why: 'Text comparison is **case-sensitive**: `"Paris"` and `"paris"` are different strings, so the first version prints `false` even though the answer is right. Lower-casing the answer first makes the check fair.'
    }
  ],
  teacher: {
    overview: 'This lesson is about **asking questions**. Every comparison is a yes/no question, and the answer is always a boolean. The aha moment: `score > 100` is not an instruction, it is a *question* that becomes `true` or `false`. Two more big ideas: **one `=` puts, three `===` asks**, and `===` checks the **type** too, which is why we avoid `==`. Next lesson these booleans will start controlling `if` statements, so make sure the true/false habit is solid.',
    script: [
      'Before the screen: hold up two number cards (for example 7 and 12). Ask: "Is 7 bigger than 12?" (No.) Say: "In JavaScript, no is written `false`, and yes is written `true`."',
      'Draw a crocodile mouth `>` on paper. Say: "The crocodile is greedy. Its open mouth always faces the bigger number." Write `12 > 7` and `7 < 12` and read both aloud: "12 is greater than 7", "7 is less than 12".',
      'Write all six operators on a card. For each one, ask the students to invent one true example and one false example. Spend extra time on `>=` and `<=` with equal numbers (`5 >= 5`).',
      'Open the example. Before running it, ask them to write down `true` or `false` for each line on paper. Run it and compare. Celebrate correct predictions.',
      'Say: "One `=` puts something in a box. Three `===` asks a question." Type `console.log("5" == 5);` and `console.log("5" === 5);` in the playground and let them be surprised by the difference.',
      'Demonstrate case-sensitivity: change `"dragon"` to `"Dragon"` and run again. Then show `.toLowerCase()` as the fix.',
      'Give 10–15 minutes for the practice questions, then the mini quiz. Finish by asking each student to explain the difference between `=` and `===` in one sentence.'
    ],
    questionsToAsk: [
      'What type of value does `8 > 3` produce? (A boolean: `true`.)',
      'What is the difference between `=` and `===`? (`=` puts a value into a variable; `===` asks whether two values are exactly the same.)',
      'Is `10 >= 10` true or false? Why? (True: "or equal to" includes 10 itself.)',
      'Why is `"7" === 7` false? (One is a string and one is a number; `===` checks the type as well as the value.)',
      'Is `"Leo" === "leo"` true? (No, comparisons are case-sensitive.)'
    ],
    watchFor: [
      'Mixing up `>` and `<`. Use the crocodile, or read the line aloud from left to right.',
      'Forgetting the "equal" part of `>=` and `<=` when the two numbers are the same.',
      'Writing `=` when they mean `===` (it changes the variable instead of asking).',
      'Expecting `"Leo" === "leo"` to be true.'
    ],
    explorerTips: 'Use physical number cards and a paper crocodile mouth that they can flip round. Do one operator at a time and let them play "the computer", shouting `true` or `false` for each pair of cards. Stay with numbers until they are confident, then move to text. Repeat "one equals puts, three equals asks" often.',
    challengerTips: 'Ask them to explore: what does `"apple" < "banana"` give? (`true`, because text is compared in alphabetical order.) What about `"Zebra" < "apple"`? (`true`, because all capital letters come before small letters.) Discuss why `==` is risky using `0 == ""` and `null == undefined`. Then set the login-checker challenge.'
  },
  explorer: {
    analogy: 'Think of a **see-saw in the playground**. Put a number on each end. The heavier side goes down.\n\n- `>` asks: "Does the **left** side go down?" (Is it heavier?)\n- `<` asks: "Does the **right** side go down?"\n- `===` asks: "Is the see-saw perfectly **level**?" (Exactly the same.)\n- `!==` asks: "Is it **not** level?"\n\nThe see-saw can only ever answer **yes** or **no**, and JavaScript writes those answers as `true` and `false`.'
  },
  challenger: {
    deeper: 'Comparisons also work on **text**. JavaScript compares strings character by character using each character\'s code number, which mostly gives alphabetical order. But every capital letter has a smaller code than every small letter, so `"Zebra" < "apple"` is `true`! Watch out when numbers are stored as text: `"10" > "9"` is `false`, because it compares the first characters, `"1"` and `"9"`, like a dictionary would. When `==` meets two different types, it converts them using some odd rules: `null == undefined` is `true`, but `null === undefined` is `false`. Strict comparison avoids all these surprises.',
    code: `console.log("apple" < "banana");
console.log("Zebra" < "apple");
console.log("10" > "9");
console.log(10 > 9);
console.log(null == undefined);
console.log(null === undefined);`,
    output: `true
true
false
true
true
false`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which operator means "greater than or equal to"?',
      options: ['=>', '==', '>=', '>>'],
      answer: 2,
      hints: ['Say it out loud: "greater than" comes first, then "or equal to".', 'Which symbol is the greater-than symbol? It goes first.'],
      solution: '`>=` is "greater than or equal to". The `>` comes first, then `=`. (`=>` is something completely different, and `==` is the loose equality we avoid.)'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `let goals = 3;
console.log(goals > 3);
console.log(goals >= 3);`,
      answer: 'false\ntrue',
      hints: ['Is 3 *bigger* than 3?', 'Does "or equal to" include 3 itself?'],
      solution: '`3 > 3` is **false**, because 3 is not bigger than itself. `3 >= 3` is **true**, because "greater than **or equal to**" includes 3. This is a boundary value, which is why it is worth checking carefully.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: `"5" === 5` gives `true`.',
      answer: false,
      hints: ['What type is `"5"`? What type is `5`?', '`===` checks two things, not just one.'],
      solution: '**False.** `"5"` is a string (text) and `5` is a number. `===` checks the value **and** the type, so they are not equal. (The loose `"5" == 5` would say true, which is exactly why we avoid `==`.)'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blank so `gameOver` is `true` when `lives` is exactly 0.',
      code: `let lives = 0;
let gameOver = lives ___ 0;
console.log(gameOver);`,
      blanks: [['===']],
      output: 'true',
      hints: ['You are asking "is it exactly equal?", not putting a value in.', 'How many equals signs does a strict equality check use?'],
      solution: '`lives === 0` asks "is `lives` exactly 0?". It is, so `gameOver` holds `true` and that is what gets printed.'
    },
    {
      id: 'p5', type: 'error',
      q: 'This code should print `true` or `false`, but it prints `rocket7`. What is wrong?',
      code: `let password = "rocket7";
let typed = "rocket7";
console.log(typed = password);`,
      options: [
        'Strings can never be compared.',
        '`console.log` cannot print booleans.',
        'It uses `=` (put into) instead of `===` (compare), so it copies the password instead of asking a question.',
        'The variable names are too long.'
      ],
      answer: 2,
      solutionCode: `let password = "rocket7";
let typed = "rocket7";
console.log(typed === password);`,
      output: 'true',
      hints: ['Count the equals signs inside `console.log`.', 'What does a single `=` do to a variable?'],
      solution: 'A single `=` **assigns**: it puts the password into `typed` and gives back that text, so `rocket7` is printed. Use `===` to compare. The fixed code prints `true`.'
    },
    {
      id: 'p6', type: 'code',
      q: 'You have 12 coins and a new game skin costs 15 coins. Create a variable `canAfford` that is `true` when `coins` is **at least** `skinPrice`, then print `Can I afford it?` followed by the answer.',
      starter: `let coins = 12;
let skinPrice = 15;

// Create canAfford here, then print it
`,
      solutionCode: `let coins = 12;
let skinPrice = 15;

let canAfford = coins >= skinPrice;
console.log("Can I afford it?", canAfford);`,
      check: { output: 'Can I afford it? false' },
      hints: ['"At least" means "greater than or equal to".', 'Store the comparison: `let canAfford = coins ... skinPrice;`', 'Print with two things separated by a comma: the label, then the variable.'],
      solution: '`let canAfford = coins >= skinPrice;` stores the answer to "is 12 at least 15?", which is `false`. Then `console.log("Can I afford it?", canAfford);` prints `Can I afford it? false`.'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `console.log(10 > 4);`,
      options: ['true', 'false', '10', '4'],
      answer: 0,
      hints: ['Which way is the crocodile\'s mouth facing?', 'Is 10 bigger than 4?'],
      solution: 'It prints **true**. 10 is bigger than 4, and a comparison always prints `true` or `false`, never one of the numbers.'
    },
    {
      id: 'p8', type: 'tf', track: 'explorer',
      q: 'True or false: `7 <= 7` gives `true`.',
      answer: true,
      hints: ['Read it aloud: "7 is less than **or equal to** 7".'],
      solution: '**True.** 7 is not less than 7, but it **is** equal to 7, and `<=` accepts either. So the answer is `true`.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'Think carefully about capital letters. What is printed?',
      code: `let a = "Leo";
let b = "leo";
console.log(a === b);
console.log(a.toLowerCase() === b);
console.log(a !== b);`,
      answer: 'false\ntrue\ntrue',
      hints: ['Are `"Leo"` and `"leo"` exactly the same?', '`.toLowerCase()` changes `"Leo"` into what?', '`!==` is the opposite of `===`.'],
      solution: 'Line 1: `"Leo" === "leo"` is **false** (capital L). Line 2: `"leo" === "leo"` is **true**. Line 3: they *are* different, so `!==` gives **true**.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'Explain in your own words why `"10" == 10` is `true` but `"10" === 10` is `false`. Why do programmers prefer `===`?',
      hints: ['One of them converts types before comparing. Which one?', 'Think about what could go wrong if text pretends to be a number.'],
      solution: '`==` is **loose**: before comparing, it quietly converts the text `"10"` into the number 10, so it says `true`. `===` is **strict**: it checks the type as well, and a string is not a number, so it says `false`. Programmers prefer `===` because it never does hidden conversions. If a value is the wrong type, you find out straight away instead of getting a strange bug later, such as `"10" + 1` giving `"101"`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Login checker.** A game has saved the username `"ZaraPlays"` and the PIN `4821` (a number). A player typed the username `"zaraplays"` and the PIN `"4821"` (text, because typing always gives text). Print exactly these three lines:\n- `Name OK: true`: compare the names **ignoring capital letters**\n- `PIN OK: true`: convert the typed PIN to a number first, then use `===`\n- `Exact name: false`: compare the names exactly as they are',
    starter: `let savedName = "ZaraPlays";
let savedPin = 4821;

let typedName = "zaraplays";
let typedPin = "4821";

// Write your three comparisons here
`,
    solutionCode: `let savedName = "ZaraPlays";
let savedPin = 4821;

let typedName = "zaraplays";
let typedPin = "4821";

console.log("Name OK:", typedName.toLowerCase() === savedName.toLowerCase());
console.log("PIN OK:", Number(typedPin) === savedPin);
console.log("Exact name:", typedName === savedName);`,
    check: { output: 'Name OK: true\nPIN OK: true\nExact name: false' },
    hints: [
      'Capital letters matter in `===`. Which string method turns everything into small letters?',
      'Lower-case **both** names before comparing them, so it works whichever one has capitals.',
      '`typedPin` is text. Which Level 2 tool turns text into a number?'
    ],
    solution: '`typedName.toLowerCase() === savedName.toLowerCase()` compares `"zaraplays"` with `"zaraplays"`, which is `true`. `Number(typedPin) === savedPin` turns `"4821"` into `4821` first, so the strict comparison is `true`. `typedName === savedName` compares the original strings, and the capitals differ, so it is `false`.'
  },
  quiz: [
    {
      q: 'What does `12 < 20` produce?',
      options: ['12', 'true', 'false', '"yes"'],
      answer: 1,
      hint: 'A comparison always gives back a boolean.',
      explain: '12 is less than 20, so the comparison gives the boolean `true`.'
    },
    {
      q: 'Which operator checks that two values are NOT equal?',
      options: ['=/=', '<>', '=!', '!=='],
      answer: 3,
      hint: 'It looks like `===` with the first `=` swapped for an exclamation mark.',
      explain: '`!==` means "not equal" (strictly). The other options are not JavaScript operators.'
    },
    {
      q: 'What does this print?',
      code: 'let a = "5";\nlet b = 5;\nconsole.log(a === b);',
      options: ['false', 'true', '5', 'An error'],
      answer: 0,
      hint: 'Look at the quotes. Are both values the same type?',
      explain: '`a` is a string and `b` is a number. `===` checks the type too, so the answer is `false`.'
    },
    {
      q: 'What does `console.log("Pizza" === "pizza");` print?',
      options: ['true', 'Pizza', 'false', 'An error'],
      answer: 2,
      hint: 'Look closely at the first letter of each word.',
      explain: 'Text comparison is case-sensitive. A capital P is not the same as a small p, so it prints `false`.'
    },
    {
      q: 'Which comparison is `true` when `age` is 11?',
      options: ['age > 11', 'age < 11', 'age !== 11', 'age >= 11'],
      answer: 3,
      hint: 'Only one of these accepts 11 itself.',
      explain: '`age >= 11` means "11 or more", and 11 counts. `11 > 11` and `11 < 11` are both false, and `11 !== 11` is false too.'
    }
  ],
  flashcards: [
    { front: 'What does every comparison give back?', back: 'A boolean: `true` or `false`.' },
    { front: 'What is the difference between `=` and `===`?', back: '`=` puts a value into a variable. `===` asks whether two values are exactly equal.' },
    { front: 'Why is `"5" === 5` false?', back: 'One is a string and one is a number. `===` checks the type as well as the value.' },
    { front: 'What does `>=` mean?', back: 'Greater than **or equal to**. `5 >= 5` is true.' },
    { front: 'Is `"Cat" === "cat"` true?', back: 'No. Text comparisons are case-sensitive.' }
  ],
  summary: [
    'Comparison operators ask yes/no questions: `>`, `<`, `>=`, `<=`, `===`, `!==`.',
    'The answer to every comparison is a boolean: `true` or `false`. You can store it in a variable.',
    '`>=` and `<=` include the boundary value itself: `5 >= 5` is true.',
    'One `=` puts, three `===` asks. Always use `===` and `!==`, because `==` quietly converts types (`"5" == 5` is true!).',
    'Text comparisons are case-sensitive. Use `.toLowerCase()` on both sides to ignore capitals.'
  ]
});
