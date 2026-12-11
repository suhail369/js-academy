JSA.lesson({
  id: 'l2-6',
  title: 'Booleans',
  objectives: [
    'Explain what a boolean is and name its only two values.',
    'Store yes/no facts in well-named variables such as `isRaining` and `hasKey`.',
    'Tell the difference between the boolean `true` and the string `"true"`.',
    'See that a question like `5 > 3` gives back a boolean.'
  ],
  explanation: [
    'A **boolean** is the simplest kind of value there is. It can only ever be one of **two** things: `true` or `false`. Nothing in between, nothing else. Booleans are named after **George Boole**, an English mathematician from the 1800s who worked out a whole kind of maths using only true and false.',
    'Booleans are perfect for **yes/no questions**. Is it raining? Has the player found the key? Is the door locked? Is the game over? Each answer is either `true` (yes) or `false` (no).',
    'Write `true` and `false` in **lowercase** with **no quotes**. `true` is a boolean, but `"true"` (with quotes) is just a four-letter string. JavaScript treats them completely differently: `typeof true` is `"boolean"`, while `typeof "true"` is `"string"`.',
    'Good boolean names read like a **question**. Programmers usually start them with **is**, **has** or **can**: `isRaining`, `hasKey`, `canSwim`, `isGameOver`. When you read `hasKey` you instantly know it holds a yes/no answer. A variable that remembers a yes/no fact like this is often called a **flag** — like a flag that is either up or down.',
    'Booleans can change, just like any other value. If it stops raining, you write `isRaining = false;` — so the variable needs `let`, not `const`.',
    'Sometimes JavaScript **makes** a boolean for you, by answering a question. You have already seen one: `"pizza".includes("z")` gives `true`. Another kind is a **comparison**: `5 > 3` asks "is 5 greater than 3?" and the answer is the boolean `true`. `2 > 9` gives `false`. You will learn all the comparison operators properly in Level 3.',
    'Why do booleans matter so much? In Level 3 they become the **steering wheel** of your programs: "*if* this is true, do that". Before you can steer, you need to be confident making and storing true/false values — which is what this lesson is all about.'
  ],
  keyTerms: [
    { term: 'boolean', meaning: 'A data type with only two possible values: `true` and `false`.' },
    { term: 'true', meaning: 'The boolean value meaning "yes". Written in lowercase with no quotes.' },
    { term: 'false', meaning: 'The boolean value meaning "no". Written in lowercase with no quotes.' },
    { term: 'flag', meaning: 'A boolean variable that remembers a yes/no fact, such as `hasKey` or `isGameOver`.' },
    { term: 'comparison', meaning: 'A question that compares two values, like `5 > 3`, and answers with a boolean. Covered fully in Level 3.' }
  ],
  realLife: {
    emoji: '💡',
    title: 'Light switches',
    text: 'A light switch has exactly two positions: **on** or **off**. There is no "a bit on" or "maybe". Your house is full of these yes/no facts: Is the front door locked? Is the oven on? Is the dog inside? A smart-home app keeps each of these as a boolean — `isDoorLocked = true`, `isOvenOn = false` — and when you flick a switch, the app simply changes `false` to `true`.'
  },
  visual: [
    {
      type: 'boxes',
      caption: 'Flags in an escape-room game: each box holds only true or false.',
      items: [
        { label: 'hasKey', value: 'true', note: 'boolean' },
        { label: 'isDoorOpen', value: 'false', note: 'boolean' },
        { label: 'hasTorch', value: 'true', note: 'boolean' },
        { label: 'isTrapdoorFound', value: 'false', note: 'boolean' }
      ]
    },
    {
      type: 'compare',
      caption: 'A real boolean versus a string that only looks like one',
      columns: [
        { title: 'true', emoji: '✅', points: ['A boolean value', 'No quotes', '`typeof true` → `"boolean"`', 'Means "yes"'] },
        { title: '"true"', emoji: '🔤', points: ['A string (text)', 'Has quotes', '`typeof "true"` → `"string"`', 'Just four letters: t, r, u, e'] }
      ]
    }
  ],
  syntax: {
    code: 'let isRaining = true;      // a boolean: lowercase, no quotes\nlet hasKey = false;\n\nisRaining = false;         // booleans can change (use let)\n\nconsole.log(5 > 3);        // a question that answers true',
    notes: [
      'There are only two boolean values: `true` and `false`.',
      'No quotes, and always lowercase.',
      'Name booleans like questions: `isHungry`, `hasTicket`, `canFly`.',
      'Comparisons like `5 > 3` produce booleans — more in Level 3.'
    ]
  },
  example: {
    title: 'Escape room adventure',
    code: `const playerName = "Tariq";
let hasKey = false;
let isDoorOpen = false;

console.log(playerName, "has the key:", hasKey);

console.log("Tariq looks under the rug...");
hasKey = true;
console.log(playerName, "has the key:", hasKey);

isDoorOpen = true;
console.log("Door open:", isDoorOpen);
console.log("Type of hasKey:", typeof hasKey);

const clue = "The exit is behind the bookcase";
console.log("Clue mentions a bookcase:", clue.includes("bookcase"));
console.log("Is 10 minutes more than 3 minutes?", 10 > 3);`,
    output: `Tariq has the key: false
Tariq looks under the rug...
Tariq has the key: true
Door open: true
Type of hasKey: boolean
Clue mentions a bookcase: true
Is 10 minutes more than 3 minutes? true`
  },
  lineByLine: [
    { code: 'let hasKey = false;', explain: 'A **flag** that remembers whether Tariq has the key. At the start he does not, so it is `false`. It uses `let` because it will change.' },
    { code: 'console.log(playerName, "has the key:", hasKey);', explain: 'Prints the name, some text, then the boolean. Booleans print as the words `true` or `false`.' },
    { code: 'hasKey = true;', explain: 'Tariq found the key! We flip the flag from `false` to `true`. No `let` here — the box already exists.' },
    { code: 'console.log("Type of hasKey:", typeof hasKey);', explain: '`typeof` confirms the value is a `boolean`.' },
    { code: 'clue.includes("bookcase")', explain: 'The `includes` method answers a yes/no question about a string, so it gives back a boolean: `true`.' },
    { code: 'console.log("Is 10 minutes more than 3 minutes?", 10 > 3);', explain: 'A sneak peek at a **comparison**: `10 > 3` asks "is 10 greater than 3?" JavaScript answers with the boolean `true`.' }
  ],
  mistakes: [
    {
      title: 'Putting quotes around true or false',
      wrong: `let isHungry = "false";
console.log(typeof isHungry);`,
      right: `let isHungry = false;
console.log(typeof isHungry);`,
      why: 'With quotes, `"false"` is a string of five letters, not a boolean, so the wrong version prints `string`. In Level 3 this causes really confusing bugs, because JavaScript treats any non-empty string a bit like "yes". Leave the quotes off.'
    },
    {
      title: 'Capital letters',
      wrong: `let hasTicket = True;`,
      right: `let hasTicket = true;`,
      why: 'JavaScript is case-sensitive. `True` is not a special word, so JavaScript looks for a variable called `True` and gives *ReferenceError: True is not defined*.'
    },
    {
      title: 'Using "yes" and "no" strings instead of booleans',
      wrong: `let hasPet = "yes";`,
      right: `let hasPet = true;`,
      why: 'Strings like `"yes"`, `"Yes"`, `"y"` and `"YES"` are all different to JavaScript, which makes them easy to get wrong. A boolean can only be `true` or `false`, so there is no confusion.'
    },
    {
      title: 'Names that do not sound like a yes/no question',
      wrong: `let rain = true;
let door = false;`,
      right: `let isRaining = true;
let isDoorOpen = false;`,
      why: 'This code runs, but `rain = true` and `door = false` are hard to understand. Does `door` mean open? Locked? Painted? Starting with **is**, **has** or **can** makes the meaning obvious.'
    }
  ],
  teacher: {
    overview: 'Booleans are tiny but mighty: only `true` and `false`. The goals are (1) confidently creating and flipping boolean flags with good `is`/`has`/`can` names, (2) never confusing `true` with `"true"`, and (3) a first taste that questions like `5 > 3` and `includes()` *produce* booleans. This lesson sets up Level 3, where booleans drive `if` statements — but do not teach `if` yet.',
    script: [
      'Before the screen: play "True or False?" for two minutes. Make statements ("A spider has 8 legs", "London is in France", "You are 11"). They hold up a TRUE card or a FALSE card. Say: "Every answer was one of only two things. That is a boolean."',
      'Flick a light switch (or mime it). Ask: "How many positions does it have?" (Two.) Say: "A boolean is like a switch: `true` or `false`."',
      'Write `let isLightOn = false;` and then `isLightOn = true;`. Ask: "Why do we use `let` here?" (Because it changes.)',
      'Run the escape room example. Ask them to predict every line first. Pause at `10 > 3` and say: "JavaScript can *answer* questions with booleans. You will learn lots of these question operators in Level 3."',
      'Show the quote trap: `console.log(typeof "true");` vs `console.log(typeof true);`.',
      'Naming game: you say a fact ("the player has a sword", "the shop is open"), they invent a boolean name (`hasSword`, `isShopOpen`).',
      'Practice questions, challenge, quiz.'
    ],
    questionsToAsk: [
      'How many values can a boolean have? (Two: `true` and `false`.)',
      'What is the difference between `true` and `"true"`? (The first is a boolean; the second is a string.)',
      'Give a good boolean name for "the pizza has arrived". (`hasPizzaArrived` or `isPizzaHere`.)',
      'What does `7 > 20` give? (`false`.)',
      'What type of value does `"robot".includes("bot")` give back? (A boolean — `true`.)'
    ],
    watchFor: [
      'Writing `"true"` or `"false"` with quotes.',
      'Capitalised `True` / `False`.',
      'Using `const` for a flag that later changes.',
      'Trying to use `if` or `!` already — praise the curiosity and say they arrive in Level 3.'
    ],
    explorerTips: 'Keep the TRUE/FALSE cards on the table and hold one up for every boolean in the code. Let them write a "my morning" program with three flags (`hasEatenBreakfast`, `isWearingShoes`, `hasPackedBag`) and flip them one by one, printing after each change. Avoid comparisons beyond the single `5 > 3` example.',
    challengerTips: 'Ask them to predict the output of several `includes()` checks with tricky capital letters, and to explain why `typeof (10 > 3)` is `"boolean"`. Discuss why booleans are the cheapest kind of data for a computer to store (one bit: on or off).'
  },
  explorer: {
    analogy: 'Think of a **thumbs up 👍 or thumbs down 👎**. When someone asks "Have you finished your homework?", you can only give one of two answers.\n\n- 👍 = `true`\n- 👎 = `false`\n\nA boolean variable is like a friend who remembers your thumb answer. `let hasFinishedHomework = false;` → thumbs down. Finish the homework, and `hasFinishedHomework = true;` → thumbs up! No quotes, no capitals — just the plain words `true` and `false`.'
  },
  challenger: {
    deeper: '**Booleans and bits.** Inside a computer, everything is stored as **bits**: tiny switches that are either on (1) or off (0). A boolean is the purest kind of value — it needs just one bit of information. That is why booleans are fast and cheap to store.\n\n**Booleans come from questions.** Lots of things in JavaScript *give back* booleans: comparisons like `10 > 3`, and methods like `includes()`. You can store those answers in variables, which is a great way to give a complicated question a clear name: `const isLongWord = word.length > 8;`.\n\n**Brackets for clarity.** `typeof 10 > 3` is not what you might think — `typeof` happens first! Write `typeof (10 > 3)` to check the type of the comparison\'s answer.',
    code: `const word = "basketball";
const isLongWord = word.length > 8;
console.log(isLongWord);
console.log(typeof (10 > 3));
console.log(word.includes("ball"), word.includes("Ball"));`,
    output: `true
boolean
true false`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which of these is a **boolean** value?',
      options: ['"false"', 'false', 'False', '"no"'],
      answer: 1,
      hints: ['Booleans have no quotes.', 'They are always lowercase.'],
      solution: '`false` (lowercase, no quotes) is a boolean. `"false"` and `"no"` are strings, and `False` with a capital F is not a value JavaScript knows.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: `"true"` (with quotes) is a boolean.',
      answer: false,
      hints: ['What do quotes always create?'],
      solution: '**False.** Quotes always make a string. `"true"` is just four letters of text. The boolean is `true` without quotes.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this print?',
      code: `let isAsleep = true;
isAsleep = false;
console.log(isAsleep);`,
      answer: 'false',
      hints: ['The value was changed on line 2.'],
      solution: 'It prints **false**. The flag started as `true`, but line 2 changed it to `false`.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'What will this print?',
      code: `console.log(typeof "false");`,
      options: ['boolean', 'false', 'string', 'undefined'],
      answer: 2,
      hints: ['Look at the quotes.'],
      solution: 'It prints **string**. Because of the quotes, `"false"` is text, not a boolean.'
    },
    {
      id: 'p5', type: 'mcq',
      q: 'Which is the best name for a variable that remembers whether the player has finished the level?',
      options: ['finished', 'level', 'hasFinishedLevel', 'x'],
      answer: 2,
      hints: ['A good boolean name reads like a yes/no question.'],
      solution: '`hasFinishedLevel` reads like a question ("has finished level?") so it is obvious that it holds `true` or `false`. `level` sounds like a number, and `x` tells you nothing.'
    },
    {
      id: 'p6', type: 'fill',
      q: 'Kofi has just walked the dog. Fill in the blank so the program prints `Walked: true`.',
      code: `let hasBeenWalked = false;
hasBeenWalked = ___;
console.log("Walked:", hasBeenWalked);`,
      blanks: [['true']],
      output: 'Walked: true',
      hints: ['Flip the flag to the opposite value.', 'No quotes!'],
      solution: 'Setting `hasBeenWalked = true;` flips the flag, so the program prints **Walked: true**.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Write a weather report. Create a `const` called `isSunny` holding `true` and a `let` called `isWindy` holding `false`. The wind picks up — change `isWindy` to `true`. Then print `Sunny: true` and `Windy: true` on two lines.',
      starter: '// Create the two flags\n\n// The wind picks up!\n\n// Print the report\n',
      solutionCode: `const isSunny = true;
let isWindy = false;
isWindy = true;
console.log("Sunny:", isSunny);
console.log("Windy:", isWindy);`,
      check: { output: 'Sunny: true\nWindy: true' },
      hints: ['Booleans need no quotes.', 'Change the flag without `let`: `isWindy = true;`'],
      solution: '`isSunny` never changes, so it is a `const`. `isWindy` changes, so it is a `let`. After flipping it, both lines print `true`.'
    },
    {
      id: 'p8', type: 'error',
      q: 'This code crashes with *ReferenceError: True is not defined*. Why?',
      code: `let hasTicket = True;
console.log(hasTicket);`,
      options: [
        'Booleans must be in quotes.',
        '`True` should be lowercase: `true`.',
        '`hasTicket` must be a `const`.',
        'You cannot print a boolean.'
      ],
      answer: 1,
      solutionCode: `let hasTicket = true;
console.log(hasTicket);`,
      output: 'true',
      hints: ['JavaScript is case-sensitive.'],
      solution: 'Boolean values are lowercase. With a capital T, JavaScript thinks `True` is the name of a variable, cannot find it and crashes. Writing `true` fixes it and prints **true**.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What will this print?',
      code: `console.log(7 > 2);`,
      options: ['7', 'true', 'false', 'yes'],
      answer: 1,
      hints: ['`7 > 2` asks: "is 7 greater than 2?"'],
      solution: 'It prints **true**. 7 is greater than 2, so the answer to the question is the boolean `true`.'
    },
    {
      id: 'p10', type: 'tf', track: 'explorer',
      q: 'True or false: a boolean can only ever be `true` or `false`.',
      answer: true,
      hints: ['Think of a light switch.'],
      solution: '**True.** That is exactly what makes a boolean a boolean: only two possible values.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Careful with capital letters! What does this print?',
      code: `const sport = "Basketball";
console.log(sport.includes("ball"));
console.log(sport.includes("basket"));
console.log(typeof sport.includes("x"));
console.log(sport.length > 5);`,
      answer: 'true\nfalse\nboolean\ntrue',
      hints: ['`includes` is case-sensitive: is there a small-b "basket" in the word?', 'Whatever `includes` answers, its type is the same.'],
      solution: '`"Basketball"` contains `"ball"` → **true**. It starts with a capital B, so it does not contain `"basket"` → **false**. `includes` always gives back a boolean → **boolean**. The length is 10, and 10 > 5 → **true**.'
    },
    {
      id: 'p12', type: 'open', track: 'challenger',
      q: 'Explain why programmers store yes/no facts as `true`/`false` instead of strings like `"yes"` and `"no"`.',
      hints: ['How many different ways could someone type "yes"?', 'Think about what could go wrong with spelling and capitals.'],
      solution: 'A boolean has only two possible values, so there is no room for mistakes. Strings can be typed many ways — `"yes"`, `"Yes"`, `"YES"`, `"y"`, `"yep"` — and JavaScript treats each as different, which causes bugs. Booleans are also what comparisons and methods like `includes()` give back, and in Level 3 they plug straight into `if` statements.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Treasure hunt robot.** A robot reads a clue and records what it learns. Write code that:\n\n1. Stores the clue `"Dig beside the old oak tree"` in a `const` called `clue`.\n2. Makes a `const` called `mentionsOak` holding whether the clue includes `"oak"`.\n3. Makes a `const` called `mentionsCave` holding whether the clue includes `"cave"`.\n4. Makes a `let` called `foundTreasure` that starts as `false`, then changes it to `true` (the robot digs!).\n5. Prints exactly:\n\n`Oak: true`\n`Cave: false`\n`Treasure found: true`\n`Type: boolean`',
    starter: '// 1. The clue\n\n// 2 and 3. What does the clue mention?\n\n// 4. Dig for treasure\n\n// 5. Print the report\n',
    solutionCode: `const clue = "Dig beside the old oak tree";
const mentionsOak = clue.includes("oak");
const mentionsCave = clue.includes("cave");

let foundTreasure = false;
foundTreasure = true;

console.log("Oak:", mentionsOak);
console.log("Cave:", mentionsCave);
console.log("Treasure found:", foundTreasure);
console.log("Type:", typeof foundTreasure);`,
    check: { output: 'Oak: true\nCave: false\nTreasure found: true\nType: boolean' },
    hints: [
      'Do not type `true` or `false` for `mentionsOak` and `mentionsCave` — let `includes()` work out the answer.',
      '`foundTreasure` changes, so it must be a `let`. Change it on a separate line without `let`.',
      'For the last line, which operator tells you the type of a value?'
    ],
    solution: '`clue.includes("oak")` gives `true` and `clue.includes("cave")` gives `false` — JavaScript answers the questions for us. `foundTreasure` starts `false` and is flipped to `true`. Finally, `typeof foundTreasure` gives `"boolean"`.'
  },
  quiz: [
    {
      q: 'How many different values can a boolean have?',
      options: ['1', '2', '10', 'As many as you like'],
      answer: 1,
      hint: 'Think of a light switch.',
      explain: 'Only two: `true` and `false`.'
    },
    {
      q: 'Which is the best name for a boolean?',
      options: ['door', 'd', 'theDoor', 'isDoorOpen'],
      answer: 3,
      hint: 'It should read like a yes/no question.',
      explain: '`isDoorOpen` clearly asks a yes/no question, so everyone knows it holds `true` or `false`.'
    },
    {
      q: 'What does `console.log(9 > 4);` print?',
      options: ['true', 'false', '9', '4'],
      answer: 0,
      hint: 'Is 9 greater than 4?',
      explain: '`9 > 4` asks "is 9 greater than 4?". It is, so the answer is `true`.'
    },
    {
      q: 'What does `typeof "true"` give?',
      options: ['"boolean"', '"true"', '"string"', '"yes"'],
      answer: 2,
      hint: 'Look at the quotes.',
      explain: 'With quotes, `"true"` is a string, so `typeof` gives `"string"`.'
    },
    {
      q: 'What happens when this runs: `let isHappy = True;`?',
      options: ['isHappy holds true', 'ReferenceError: True is not defined', 'isHappy holds "True"', 'isHappy holds false'],
      answer: 1,
      hint: 'JavaScript is case-sensitive.',
      explain: '`True` with a capital T is not a boolean, so JavaScript looks for a variable named `True`, cannot find one and throws a ReferenceError.'
    }
  ],
  flashcards: [
    { front: 'What is a boolean?', back: 'A value that can only be `true` or `false`.' },
    { front: 'Is `"true"` a boolean?', back: 'No — with quotes it is a string. The boolean is `true` with no quotes.' },
    { front: 'How should boolean variables be named?', back: 'Like a yes/no question: `isRaining`, `hasKey`, `canFly`.' },
    { front: 'What does `5 > 3` give?', back: 'The boolean `true` (comparisons are covered in Level 3).' }
  ],
  summary: [
    'A **boolean** has only two values: `true` and `false` — lowercase, no quotes.',
    '`true` is a boolean, but `"true"` is a string.',
    'Name booleans like questions: `isRaining`, `hasKey`, `canSwim`. These are called flags.',
    'Booleans can change, so flags that flip need `let`.',
    'Questions like `5 > 3` and `includes()` give back booleans — the key to making decisions in Level 3.'
  ]
});
