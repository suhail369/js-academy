JSA.lesson({
  id: 'l5-7',
  title: 'Arrow Functions',
  objectives: [
    'Rewrite a function declaration as an arrow function stored in a `const`.',
    'Use the short one-line form, where the value is returned automatically (implicit return).',
    'Use the one-parameter shorthand without round brackets.',
    'Remember that an arrow function with curly braces `{ }` needs a `return`.'
  ],
  explanation: [
    '**Arrow functions** are a shorter, modern way to write functions. They do the same job as the function declarations you already know, with less typing. You will see them everywhere in modern JavaScript, so being able to read and write them is a real superpower.',
    'Here is how a declaration shrinks into an arrow function:\n- `function addCakes(a, b) { return a + b; }`\n- `const addCakes = (a, b) => { return a + b; };`\n- `const addCakes = (a, b) => a + b;`\nThe `=>` is the **arrow**: an equals sign followed by a greater-than sign, with no space between them. You can read it as "goes to" or "becomes".',
    'An arrow function is stored in a **`const`** variable. The variable\'s name becomes the function\'s name, and you call it in exactly the same way as before: `addCakes(3, 4)`.',
    '**Implicit return:** when the part after `=>` is a single **expression** (a piece of code that works out to a value, like `a + b`) and there are **no curly braces**, the arrow function returns that value automatically. You do not write `return`. "Implicit" means "it happens without being written".',
    '**One-parameter shorthand:** with exactly **one** parameter, you may leave out the round brackets: `const double = n => n * 2;`. With **zero** or **two or more** parameters the brackets are required: `() => …` and `(a, b) => …`.',
    '**Braces need return:** if you put curly braces `{ }` after the arrow (for example, to write several lines), the body works like a normal function body again — so you **must** write `return`, or the function hands back `undefined`.',
    'One rule to remember: because an arrow function lives in a `const`, you must create it **before** the line that calls it. (Function declarations are more forgiving — but defining before calling is a good habit anyway.)'
  ],
  keyTerms: [
    { term: 'arrow function', meaning: 'A short way to write a function using `=>`, usually stored in a `const`, like `const double = n => n * 2;`.' },
    { term: 'arrow (=>)', meaning: 'The symbol that separates an arrow function\'s parameters from its body. Read it as "goes to".' },
    { term: 'implicit return', meaning: 'When an arrow function without curly braces automatically returns the value of its one expression.' },
    { term: 'expression', meaning: 'A piece of code that works out to a value, such as `trays * 12` or `"Hi " + name`.' }
  ],
  realLife: {
    emoji: '🍪',
    title: 'Bake-sale shorthand',
    text: 'The full instructions for the bake sale say: *"To work out how many cookies we need, take the number of trays and multiply it by twelve."* But on the busy whiteboard, the helpers just write: **trays → trays × 12**. Same meaning, far fewer words. Everyone still understands it. Arrow functions are the whiteboard shorthand of JavaScript: `const cookiesFor = trays => trays * 12;` says exactly the same as a full function declaration.'
  },
  visual: [
    {
      type: 'steps',
      caption: 'Shrinking a function declaration into an arrow function',
      items: [
        { title: 'function cookiesFor(trays) { return trays * 12; }', text: 'The full function declaration you already know.' },
        { title: 'const cookiesFor = (trays) => { return trays * 12; };', text: 'Drop the word `function`, store it in a `const`, and put `=>` after the round brackets.' },
        { title: 'const cookiesFor = (trays) => trays * 12;', text: 'Only one expression? Remove `{ }` and `return` — the value is returned automatically.' },
        { title: 'const cookiesFor = trays => trays * 12;', text: 'Exactly one parameter? You can drop the round brackets too.' }
      ]
    },
    {
      type: 'compare',
      caption: 'No braces vs braces',
      columns: [
        { title: 'No curly braces', emoji: '⚡', points: ['`const double = n => n * 2;`', 'One expression only', 'Returns automatically (implicit return)', 'Do **not** write `return`'] },
        { title: 'With curly braces', emoji: '📦', points: ['`const double = n => { return n * 2; };`', 'Can hold several lines', 'Works like a normal function body', 'You **must** write `return`'] }
      ]
    }
  ],
  syntax: {
    code: `// one expression: returned automatically (implicit return)
const name = (param1, param2) => param1 + param2;

// exactly one parameter: round brackets are optional
const name = param => param * 2;

// no parameters: empty round brackets are required
const name = () => "Hello!";

// several lines: curly braces AND return are needed
const name = (param) => {
  let result = param * 2;
  return result;
};`,
    notes: [
      'Store arrow functions in a `const` and call them like any function: `name(5)`.',
      'The arrow is `=>` — no space between `=` and `>`.',
      'Without `{ }`, the value after `=>` is returned automatically.',
      'With `{ }`, you must write `return` yourself.',
      'Create an arrow function **before** the line that calls it.'
    ]
  },
  example: {
    title: 'Bake sale helpers',
    code: `const welcome = () => "Welcome to the bake sale!";
const cookiesFor = trays => trays * 12;
const boxesNeeded = (cookies, perBox) => Math.ceil(cookies / perBox);
const addIcing = flavour => flavour + " with icing";

const salePrice = (cakes, price) => {
  let total = cakes * price;
  return total;
};

console.log(welcome());
console.log(cookiesFor(3));
console.log(boxesNeeded(cookiesFor(3), 10));
console.log(addIcing("Chocolate cupcake"));
console.log("4 cakes cost", salePrice(4, 3), "coins");`,
    output: `Welcome to the bake sale!
36
4
Chocolate cupcake with icing
4 cakes cost 12 coins`
  },
  lineByLine: [
    { code: 'const welcome = () => "Welcome to the bake sale!";', explain: 'An arrow function with **no** parameters, so the empty `()` must stay. It returns the text automatically.' },
    { code: 'const cookiesFor = trays => trays * 12;', explain: 'One parameter, so no round brackets are needed. No braces, so `trays * 12` is returned automatically.' },
    { code: 'const boxesNeeded = (cookies, perBox) => Math.ceil(cookies / perBox);', explain: 'Two parameters need round brackets. `Math.ceil()` is a built-in function that rounds **up** to the next whole number — 3.6 boxes means you really need 4 boxes.' },
    { code: 'const addIcing = flavour => flavour + " with icing";', explain: 'Arrow functions can return text too: the flavour joined with " with icing".' },
    { code: 'const salePrice = (cakes, price) => {', explain: 'This one uses curly braces so it can have two lines. Because of the braces, it **must** use `return`.' },
    { code: 'console.log(boxesNeeded(cookiesFor(3), 10));', explain: 'Inside first: `cookiesFor(3)` returns 36. Then `boxesNeeded(36, 10)` works out 3.6 and rounds up to **4**.' },
    { code: 'console.log("4 cakes cost", salePrice(4, 3), "coins");', explain: '`salePrice(4, 3)` returns 12, so the line prints **4 cakes cost 12 coins**.' }
  ],
  mistakes: [
    {
      title: 'Curly braces without return',
      wrong: `const double = n => { n * 2 };
console.log(double(5));`,
      right: `const double = n => n * 2;
console.log(double(5));`,
      why: 'Once you add `{ }`, the automatic return switches off. The wrong version works out `n * 2` and throws it away, so it prints `undefined`. Either remove the braces or write `{ return n * 2; }`.'
    },
    {
      title: 'Writing the arrow wrongly',
      wrong: `const half = n = > n / 2;`,
      right: `const half = n => n / 2;`,
      why: 'The arrow is one symbol, `=>`, with no space in the middle. `= >` (or `->`) gives a *SyntaxError*.'
    },
    {
      title: 'Calling an arrow function before creating it',
      wrong: `console.log(slices(2));
const slices = cakes => cakes * 8;`,
      right: `const slices = cakes => cakes * 8;
console.log(slices(2));`,
      why: 'An arrow function lives in a `const`, and you cannot use a `const` before the line that creates it. You get *"ReferenceError: Cannot access \'slices\' before initialization"*.'
    },
    {
      title: 'Leaving out brackets with two parameters',
      wrong: `const addCakes = a, b => a + b;`,
      right: `const addCakes = (a, b) => a + b;`,
      why: 'Only a **single** parameter may drop its brackets. With two or more, JavaScript needs `( )` to know they belong together; otherwise you get a *SyntaxError*.'
    }
  ],
  teacher: {
    overview: 'Arrow functions are **not a new idea** — they are a shorter spelling of what students already know. The "aha" is seeing a declaration shrink step by step into one line. The three rules to lock in: **(1)** no braces = automatic return, **(2)** one parameter = brackets optional, **(3)** braces = you must write `return`.',
    script: [
      'Say: "Today is not a new idea — it is a shortcut for something you already know." Write `function cookiesFor(trays) { return trays * 12; }` on the board.',
      'Shrink it live in four steps (as in the visual): remove `function`, add `const … =`, add `=>`; then remove `{ return … }`; then remove the round brackets. After each step, run it to show the answer is the same.',
      'Say: "The arrow `=>` means *goes to*. `trays => trays * 12` reads as *trays goes to trays times twelve*."',
      'Run the lesson example. Ask them to point at which functions have 0, 1 and 2 parameters and say why the brackets are or are not there.',
      'Show the braces-without-return mistake. Ask them to predict the output before running (`undefined`). Fix it both ways.',
      'Ask them to convert two functions from earlier lessons (for example `leaguePoints` and `addOne`) into arrow functions.',
      'Practice time, then the bake-sale-till challenge. Finish with the quiz.',
      'Exit ticket: "When must an arrow function contain the word `return`?" (When it has curly braces.)'
    ],
    questionsToAsk: [
      'What does `=>` separate? (The parameters from the body.)',
      'When can you leave out the round brackets around the parameters? (When there is exactly one parameter.)',
      'What does `const half = n => { n / 2 };` return? (`undefined` — it has braces but no `return`.)',
      'What do you write for an arrow function with no parameters? (Empty round brackets: `() => …`.)'
    ],
    watchFor: [
      'Adding braces for "neatness" and forgetting `return`.',
      'Writing `return` without braces, like `n => return n * 2` — that is a SyntaxError.',
      'Typing `= >` or `->` instead of `=>`.',
      'Thinking arrow functions are a different kind of thing. Stress they are just a shorter way to write a function.'
    ],
    explorerTips: 'Spend most of the time on the one-line form with **one** parameter: `const double = n => n * 2;`. Keep the "full version" next to the arrow version on screen so they can compare. Let them convert simple one-line functions only, and read every arrow aloud as "goes to".',
    challengerTips: 'Show multi-line arrow functions with `if` statements (p10), arrow functions that call other arrow functions (p11), and the Challenger section (arrow functions are values, `typeof` says "function"). Mention that there is also a *function expression* form, `const f = function (x) { return x; };`, which they may see in other code.'
  },
  explorer: {
    analogy: 'Writing a function declaration is like writing a **full sentence in a letter**: *"Please take the number of trays and multiply it by twelve."*\n\nAn arrow function is like a **text message**: *"trays → ×12"*.\n\nSame message, fewer words. The arrow `=>` means **"goes to"**:\n- `trays => trays * 12` reads as "trays goes to trays times 12".\n- `() => "Hi!"` reads as "nothing goes to Hi!".'
  },
  challenger: {
    deeper: 'An arrow function is a **value** stored in a variable, just like a number or some text. `typeof` tells you it is a `"function"`, and printing it without calling shows `[Function: name]`. Because functions are values, you will later learn to pass them into other functions (callbacks, in Level 9). Arrow functions can also call each other, which makes it easy to build "pipelines" of small steps. Storing them in `const` is deliberate: it stops anyone accidentally replacing the function with something else later in the program.',
    code: `const square = n => n * n;
const addOne = n => n + 1;
const squareThenAddOne = n => addOne(square(n));

console.log(squareThenAddOne(4));
console.log(typeof square);
console.log(square);`,
    output: `17
function
[Function: square]`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which is a correct arrow function that doubles a number?',
      options: ['const double = n => n * 2;', 'const double => n = n * 2;', 'function double = n => n * 2;', 'const double = n -> n * 2;'],
      answer: 0,
      hints: ['The order is: `const`, name, `=`, parameter, `=>`, expression.'],
      solution: '`const double = n => n * 2;` — stored in a `const`, one parameter `n`, the arrow `=>`, and the value to return.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `const traysNeeded = (muffins) => muffins / 6;
console.log(traysNeeded(24));`,
      answer: '4',
      hints: ['No curly braces, so the value is returned automatically.'],
      solution: '`traysNeeded(24)` works out 24 ÷ 6 and returns **4** automatically, because there are no curly braces.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'Careful! What will this print?',
      code: `const half = n => { n / 2 };
console.log(half(10));`,
      answer: 'undefined',
      hints: ['Look at the curly braces.', 'Is there a `return`?'],
      solution: 'The curly braces switch off the automatic return. `n / 2` is worked out and thrown away, so the function returns **undefined**.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the parameter so `triple` works.',
      code: `const triple = ___ => n * 3;
console.log(triple(4));`,
      blanks: [['n', '(n)']],
      output: '12',
      hints: ['The body uses a parameter called `n`.'],
      solution: 'The parameter is `n` (or `(n)` — brackets are optional with one parameter). `triple(4)` returns **12**.'
    },
    {
      id: 'p5', type: 'tf',
      q: 'True or false: `const greet = () => "Hi!";` has no parameters, so the empty round brackets can be left out.',
      answer: false,
      hints: ['Only one situation lets you drop the brackets.'],
      solution: '**False.** You may only drop the brackets when there is **exactly one** parameter. With no parameters you must write `()`.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Rewrite this function declaration as a **one-line arrow function** with the same name:\n`function muffinsFor(people) { return people * 2; }`\n\nThe checker will run `console.log(muffinsFor(5));` and `console.log(muffinsFor(12));`',
      starter: '// Write muffinsFor as an arrow function\n',
      solutionCode: `const muffinsFor = people => people * 2;`,
      check: { output: '10\n24', tests: 'console.log(muffinsFor(5));\nconsole.log(muffinsFor(12));' },
      hints: ['Start with `const muffinsFor =`.', 'One parameter, one expression: no braces and no `return` needed.'],
      solution: '`const muffinsFor = people => people * 2;` — the value after the arrow is returned automatically. `(people) => people * 2` is also correct.'
    },
    {
      id: 'p7', type: 'error',
      q: 'This prints `undefined` instead of `10`. What is wrong?',
      code: `const totalCakes = (chocolate, lemon) => {
  chocolate + lemon;
};
console.log(totalCakes(6, 4));`,
      options: [
        'Arrow functions cannot have two parameters.',
        'The function has curly braces but no `return`, so it hands back `undefined`.',
        'The arrow should be written `->`.',
        '`console.log` cannot print the result of an arrow function.'
      ],
      answer: 1,
      solutionCode: `const totalCakes = (chocolate, lemon) => {
  return chocolate + lemon;
};
console.log(totalCakes(6, 4));`,
      output: '10',
      hints: ['When does an arrow function return automatically?'],
      solution: 'With curly braces, you must write `return`. Adding `return chocolate + lemon;` makes it return **10**. (Or remove the braces: `(chocolate, lemon) => chocolate + lemon`.)'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'In `const bake = cake => cake + " baked!";`, what is the parameter?',
      options: ['const', 'bake', 'cake', '" baked!"'],
      answer: 2,
      hints: ['The parameter is just before the arrow.'],
      solution: '`cake` is the parameter — it comes right before `=>`. `bake` is the function\'s name.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Write an arrow function `addCherry` that takes a `dessert` and returns it with ` with a cherry` on the end.\n\nThe checker will run `console.log(addCherry("Ice cream"));`',
      starter: 'const addCherry = \n',
      solutionCode: `const addCherry = dessert => dessert + " with a cherry";`,
      check: { output: 'Ice cream with a cherry', tests: 'console.log(addCherry("Ice cream"));' },
      hints: ['One parameter: `dessert =>`', 'Join the text with `+`, and remember the space at the start of `" with a cherry"`.'],
      solution: '`const addCherry = dessert => dessert + " with a cherry";` returns the joined text automatically.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'Write an arrow function `packCookies(cookies)` **with curly braces** that returns `"Full box"` if `cookies` is 12 or more, otherwise `"Need X more"` where X is how many more are needed to reach 12.\n\nThe checker will print `packCookies(12)`, `packCookies(15)` and `packCookies(7)`.',
      starter: '',
      solutionCode: `const packCookies = (cookies) => {
  if (cookies >= 12) {
    return "Full box";
  }
  return "Need " + (12 - cookies) + " more";
};`,
      check: { output: 'Full box\nFull box\nNeed 5 more', tests: 'console.log(packCookies(12));\nconsole.log(packCookies(15));\nconsole.log(packCookies(7));' },
      hints: ['An `if` statement needs curly braces around the body — and then you need `return`.', 'Put `12 - cookies` in brackets when joining it to text.'],
      solution: 'Inside the braces, `if (cookies >= 12)` returns "Full box". Otherwise the second `return` works out `12 - cookies` and builds the message, e.g. **Need 5 more**. The brackets around `12 - cookies` make sure the subtraction happens before the joining.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'One arrow function uses another. What is printed?',
      code: `const cookiesFor = trays => trays * 12;
const leftover = (trays, people) => cookiesFor(trays) - people * 2;

console.log(leftover(2, 10));
console.log(leftover(1, 6));`,
      answer: '4\n0',
      hints: ['Work out `cookiesFor(trays)` first.', 'Multiplication happens before subtraction.'],
      solution: 'First: `cookiesFor(2)` is 24, and 24 − 10 × 2 = 24 − 20 = **4**. Second: `cookiesFor(1)` is 12, and 12 − 6 × 2 = **0**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Bake-sale till (arrow edition).** Write three arrow functions:\n- `costOf(items, price)` — one line, returns `items × price`,\n- `applyDiscount(total)` — uses curly braces; returns `total - 5` if `total` is 20 or more, otherwise returns `total` unchanged,\n- `receipt(items, price)` — returns the text `Total: X coins`, using the other two functions.\n\nThe checker will print `costOf(4, 3)`, `applyDiscount(24)`, `applyDiscount(12)`, `receipt(4, 3)` and `receipt(10, 2)`.',
    starter: '// 1. costOf\n\n// 2. applyDiscount\n\n// 3. receipt\n',
    solutionCode: `const costOf = (items, price) => items * price;

const applyDiscount = (total) => {
  if (total >= 20) {
    return total - 5;
  }
  return total;
};

const receipt = (items, price) => "Total: " + applyDiscount(costOf(items, price)) + " coins";`,
    check: {
      output: '12\n19\n12\nTotal: 12 coins\nTotal: 15 coins',
      tests: 'console.log(costOf(4, 3));\nconsole.log(applyDiscount(24));\nconsole.log(applyDiscount(12));\nconsole.log(receipt(4, 3));\nconsole.log(receipt(10, 2));'
    },
    hints: [
      '`costOf` is a one-liner with two parameters — remember the round brackets.',
      '`applyDiscount` needs an `if`, so it needs curly braces — and therefore `return`.',
      'In `receipt`, work from the inside out: `applyDiscount(costOf(items, price))`.'
    ],
    solution: '`costOf` returns the cost automatically. `applyDiscount` uses braces, so both of its paths use `return`. `receipt` passes the cost straight into `applyDiscount` and joins the result into text. For 10 items at 2 coins, the cost is 20, the discount makes it 15, so it returns **Total: 15 coins**.'
  },
  quiz: [
    {
      q: 'In an arrow function, what does `=>` do?',
      options: [
        'It separates the parameters from the body',
        'It checks whether one number is greater than or equal to another',
        'It starts a comment',
        'It joins two strings together'
      ],
      answer: 0,
      hint: 'Read it as "goes to".',
      explain: 'The arrow `=>` separates the parameters (on the left) from the body (on the right).'
    },
    {
      q: 'What is printed?',
      code: 'const addTwo = n => n + 2;\nconsole.log(addTwo(8));',
      options: ['n + 2', '8', '82', '10'],
      answer: 3,
      hint: 'No braces means the value is returned automatically.',
      explain: '`addTwo(8)` returns 8 + 2 = **10**.'
    },
    {
      q: 'What is printed?',
      code: 'const shout = word => {\n  word + "!";\n};\nconsole.log(shout("Cake"));',
      options: ['Cake!', 'undefined', 'Cake', 'An error'],
      answer: 1,
      hint: 'Curly braces… but is there a `return`?',
      explain: 'With curly braces you must write `return`. There is none, so it returns **undefined**.'
    },
    {
      q: 'Which arrow function correctly takes **no** parameters?',
      options: ['const hi = => "Hi";', 'const hi() => "Hi";', 'const hi = () => "Hi";', 'const hi = {} => "Hi";'],
      answer: 2,
      hint: 'No parameters still needs something before the arrow.',
      explain: 'With no parameters you write empty round brackets: `() => "Hi"`.'
    },
    {
      q: 'When **must** you write `return` in an arrow function?',
      options: ['Always', 'Never', 'Only when there are two parameters', 'When the body is wrapped in curly braces { }'],
      answer: 3,
      hint: 'Think about when the automatic return switches off.',
      explain: 'Without braces, the value is returned automatically. With braces, you must write `return` yourself.'
    }
  ],
  flashcards: [
    { front: 'Write `function double(n) { return n * 2; }` as an arrow function.', back: '`const double = n => n * 2;`' },
    { front: 'What is an implicit return?', back: 'When an arrow function with no curly braces returns its expression automatically.' },
    { front: 'When can you drop the round brackets around parameters?', back: 'Only when there is exactly one parameter.' },
    { front: 'Arrow function with `{ }` — what must you remember?', back: 'Write `return`, or it hands back `undefined`.' }
  ],
  summary: [
    'Arrow functions are a shorter way to write functions: `const add = (a, b) => a + b;`',
    'Store them in a `const` and call them like any other function: `add(2, 3)`.',
    'No curly braces → the expression is **returned automatically** (implicit return).',
    'One parameter → round brackets are optional: `n => n * 2`. Zero or several → brackets required.',
    'Curly braces → you **must** write `return`. Create arrow functions before you call them.'
  ]
});
