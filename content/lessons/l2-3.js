JSA.lesson({
  id: 'l2-3',
  title: 'Data Types',
  objectives: [
    'Name the five everyday data types: string, number, boolean, undefined and null.',
    'Use `typeof` to find out the type of any value.',
    'Explain the difference between `undefined` (nothing put in yet) and `null` (empty on purpose).',
    'Spot the famous quirk that `typeof null` gives `"object"`.'
  ],
  explanation: [
    'Every value in JavaScript has a **type** — what *kind* of value it is. Your school bag might hold a ruler, a sandwich and a reading book. They are all "things in your bag", but you use each one very differently. JavaScript is the same: it needs to know what kind of value it has, so it knows what it can do with it.',
    '**string** — text. Strings always live inside quotes: `"Biscuit"`, `"Hello!"`, even `"42"`. The name comes from a *string* of characters, like beads on a thread.',
    '**number** — any number: whole numbers like `7`, decimals like `2.5`, negatives like `-3`. Numbers have **no quotes**. Careful: `"7"` (with quotes) is a string that only *looks* like a number.',
    '**boolean** — only two possible values: `true` or `false`. Perfect for yes/no facts, like "has the pet been fed?". No quotes, all lowercase.',
    '**undefined** — means "nothing has been put in this box yet". If you write `let favouriteToy;` with no value, JavaScript automatically fills the box with `undefined`.',
    '**null** — means "empty **on purpose**". JavaScript never sets `null` by itself — **you** write it to say "I know there is nothing here". The difference: `undefined` is an empty box nobody has filled yet; `null` is a box you deliberately left empty.',
    'To ask JavaScript for a value\'s type, use **`typeof`**. Write it in front of a value or variable: `typeof 42` gives `"number"`, `typeof "hi"` gives `"string"`. The answer always comes back as a string.',
    'One famous surprise: `typeof null` gives `"object"`, not `"null"`. This is a mistake from the very first version of JavaScript in 1995. It was never fixed, because changing it now would break millions of old websites. Just remember it as a quirk! (JavaScript also has two rare types, **bigint** for gigantic whole numbers and **symbol** for unique labels, plus **objects**, which you will meet in Level 7. You do not need bigint or symbol in this course.)'
  ],
  keyTerms: [
    { term: 'data type', meaning: 'The kind of value something is, such as text (string), number or true/false (boolean).' },
    { term: 'string', meaning: 'Text inside quotes, like `"Biscuit"` or `"42"`.' },
    { term: 'number', meaning: 'A numeric value with no quotes, like `7`, `2.5` or `-3`.' },
    { term: 'boolean', meaning: 'A value that is either `true` or `false` — nothing else.' },
    { term: 'undefined', meaning: 'The value JavaScript gives a variable that has been created but not given a value yet.' },
    { term: 'null', meaning: 'A value the programmer writes on purpose to mean "empty" or "nothing here".' },
    { term: 'typeof', meaning: 'An operator that tells you the type of a value, as a string, for example `typeof 5` gives `"number"`.' }
  ],
  realLife: {
    emoji: '♻️',
    title: 'Sorting the recycling',
    text: 'At home you sort rubbish into different bins: paper in one, plastic in another, glass in a third. You do this because each kind is handled differently — you cannot melt paper like glass! Each piece has a little symbol on it telling you its kind. Values in JavaScript are sorted the same way. Every value belongs to a type (string, number, boolean…), and `typeof` is like reading the recycling symbol to find out which bin it goes in.'
  },
  visual: [
    {
      type: 'cards',
      caption: 'The five everyday data types',
      items: [
        { emoji: '🔤', title: 'string', text: 'Text in quotes: `"Biscuit"`, `"42"`' },
        { emoji: '🔢', title: 'number', text: 'Numbers, no quotes: `7`, `2.5`, `-3`' },
        { emoji: '✅', title: 'boolean', text: 'Only `true` or `false`' },
        { emoji: '📭', title: 'undefined', text: 'Not given a value yet (JavaScript sets it)' },
        { emoji: '🫙', title: 'null', text: 'Empty on purpose (you set it)' }
      ]
    },
    {
      type: 'table',
      caption: 'What typeof says about different values',
      headers: ['Value', 'typeof gives', 'Notes'],
      rows: [
        ['"Biscuit"', '"string"', 'Text in quotes'],
        ['7', '"number"', 'Whole number'],
        ['2.5', '"number"', 'Decimals are numbers too'],
        ['"7"', '"string"', 'Quotes make it text!'],
        ['true', '"boolean"', 'No quotes'],
        ['undefined', '"undefined"', 'Empty, not filled yet'],
        ['null', '"object"', 'A famous quirk — it really is null']
      ]
    }
  ],
  syntax: {
    code: 'typeof value        // gives back the type as a string\n\ntypeof "Biscuit"    // "string"\ntypeof 7            // "number"\ntypeof true         // "boolean"\nlet toy;            // toy holds undefined\nconst owner = null; // empty on purpose',
    notes: [
      '`typeof` goes **in front** of the value or variable you want to check.',
      'The answer from `typeof` is always a **string**, such as `"number"`.',
      '`true`, `false`, `undefined` and `null` are written in lowercase with **no quotes**.',
      '`typeof null` gives `"object"` — a famous old bug in JavaScript that will never be fixed.'
    ]
  },
  example: {
    title: 'A pet adoption card',
    code: `const petName = "Biscuit";
const ageInYears = 2;
const isVaccinated = true;
let favouriteToy;
const previousOwner = null;

console.log(petName, typeof petName);
console.log(ageInYears, typeof ageInYears);
console.log(isVaccinated, typeof isVaccinated);
console.log(favouriteToy, typeof favouriteToy);
console.log(previousOwner, typeof previousOwner);

favouriteToy = "squeaky bone";
console.log(favouriteToy, typeof favouriteToy);`,
    output: `Biscuit string
2 number
true boolean
undefined undefined
null object
squeaky bone string`
  },
  lineByLine: [
    { code: 'const petName = "Biscuit";', explain: 'Text in quotes, so this is a **string**.' },
    { code: 'const ageInYears = 2;', explain: 'A number with no quotes, so this is a **number**.' },
    { code: 'const isVaccinated = true;', explain: 'A yes/no fact. `true` with no quotes is a **boolean**.' },
    { code: 'let favouriteToy;', explain: 'We do not know Biscuit\'s favourite toy yet, so we create the box with **no value**. JavaScript fills it with `undefined`. It must be `let`, because we fill it in later.' },
    { code: 'const previousOwner = null;', explain: 'Biscuit has never had an owner. We write `null` on purpose to say "there is nothing here — and that is correct".' },
    { code: 'console.log(petName, typeof petName);', explain: 'Prints the value, then its type. `typeof petName` looks inside the box, sees text and gives back `"string"`.' },
    { code: 'console.log(favouriteToy, typeof favouriteToy);', explain: 'Prints `undefined undefined`. The first word is the **value**; the second is the **type name** that `typeof` gave back.' },
    { code: 'console.log(previousOwner, typeof previousOwner);', explain: 'The value is `null`, but `typeof` says `object` — the famous quirk!' },
    { code: 'favouriteToy = "squeaky bone";', explain: 'Now we know the toy, so we fill the box. Its value is a string now, so `typeof` gives `"string"`. The **type belongs to the value**, not to the box.' }
  ],
  mistakes: [
    {
      title: 'Putting quotes around a number',
      wrong: `const goals = "3";
console.log(typeof goals);`,
      right: `const goals = 3;
console.log(typeof goals);`,
      why: 'With quotes, `"3"` is a **string** — just the character 3, like a number printed on a shirt. The wrong version prints `string`. Remove the quotes to make a real number that you can do maths with.'
    },
    {
      title: 'Putting quotes around true or false',
      wrong: `const isHungry = "true";`,
      right: `const isHungry = true;`,
      why: '`"true"` in quotes is a 4-letter piece of text, not a boolean. `typeof "true"` gives `"string"`. Booleans are written without quotes.'
    },
    {
      title: 'Using capital letters for true, false, null or undefined',
      wrong: `const isAwake = True;
const owner = Null;`,
      right: `const isAwake = true;
const owner = null;`,
      why: 'JavaScript is case-sensitive. `True` is not a special word, so JavaScript looks for a variable called `True`, cannot find one and says *ReferenceError: True is not defined*.'
    },
    {
      title: 'Expecting typeof null to say "null"',
      wrong: `const parcel = null;
console.log(typeof parcel); // expecting "null"`,
      right: `const parcel = null;
console.log(parcel); // prints null`,
      why: '`typeof null` gives `"object"` because of an old bug. If you want to see whether something is `null`, print the value itself instead of its type.'
    }
  ],
  teacher: {
    overview: 'Every value has a kind, and `typeof` reveals it. The two "aha" moments to aim for: (1) **quotes change the type** — `7` and `"7"` are different kinds of thing; (2) `undefined` means "not filled yet" (JavaScript\'s doing) while `null` means "empty on purpose" (the programmer\'s doing). Enjoy the `typeof null` quirk — kids love that the language has a famous bug.',
    script: [
      'Before the screen: set out five labelled bowls or sheets of paper: STRING, NUMBER, BOOLEAN, UNDEFINED, NULL. Prepare cards with values: `"Biscuit"`, `7`, `"7"`, `true`, `"true"`, `2.5`, `-4`, `null`.',
      'Say: "Every value has a type, like rubbish has a recycling bin." Let them sort the cards into the bowls. Pay special attention to `"7"` and `"true"` — the quotes put them in the STRING bowl.',
      'Show an empty envelope with nothing inside and nothing written on it: "This is `undefined` — nobody has put anything in yet." Then show an envelope with "intentionally empty" written on it: "This is `null` — someone emptied it on purpose."',
      'Open the playground and type `console.log(typeof 7);` then `console.log(typeof "7");`. Ask them to predict before each run.',
      'Run the pet adoption card example. Ask: "Why does the toy line print `undefined` twice?" (Value, then type name.)',
      'Reveal the quirk: `console.log(typeof null);`. Ask them to guess first. Tell the story: a bug from 1995 that cannot be fixed without breaking old websites.',
      'Practice questions, then the challenge, then the quiz.'
    ],
    questionsToAsk: [
      'What is the type of `"12"`? (string — it has quotes.)',
      'What is the difference between `undefined` and `null`? (`undefined` means not given a value yet, set by JavaScript; `null` means empty on purpose, set by the programmer.)',
      'What does `typeof` always give back — a number, a string or a boolean? (Always a string, like `"number"`.)',
      'What does `typeof null` give, and why? (`"object"` — an old bug kept so old websites still work.)'
    ],
    watchFor: [
      'Believing anything that looks like a number is a number, even with quotes.',
      'Writing `True`, `False` or `Null` with capitals.',
      'Mixing up the value and the type name in output like `undefined undefined`.',
      'Thinking `null` and `undefined` are errors. They are perfectly normal values.'
    ],
    explorerTips: 'Stay with the card-sorting activity for longer and repeat it with new values. Focus on string, number and boolean first; introduce `undefined` and `null` with the two envelopes once they are confident. Let them write a profile of their own pet or favourite animal using one variable of each type.',
    challengerTips: 'Show `typeof typeof 42` (answer: `"string"`) and ask them to explain why. Introduce bigint briefly (`typeof 10n`). Ask them to design the challenge with an extra twist: a variable whose type changes three times as the program runs.'
  },
  explorer: {
    analogy: 'Imagine a **sorting machine** at a post office 📮. Every parcel goes in, and the machine reads its label and shouts out what kind it is:\n\n- A letter with writing → **"string!"** (text)\n- A box of counters → **"number!"**\n- A card that says YES or NO → **"boolean!"**\n- A parcel with no label that nobody packed yet → **"undefined!"**\n- An empty box marked *"empty on purpose"* → **"null!"** (but the machine has a funny old fault and shouts **"object!"** for this one)\n\n`typeof` is that sorting machine.'
  },
  challenger: {
    deeper: '**`typeof` always answers with a string.** So `typeof typeof 42` works in two steps: `typeof 42` gives `"number"` (a string), and then `typeof "number"` gives `"string"`.\n\n**Types belong to values, not variables.** In JavaScript, one `let` box can hold a number now and a string later. Some other languages (like Java or C#) do not allow that — each box can only hold one type forever. JavaScript is called **dynamically typed** because types can change while the program runs.\n\n**The rare types:** a **bigint** is a whole number with `n` on the end, like `10n`. It can be bigger than normal numbers can safely handle (normal numbers lose accuracy after about 9 quadrillion). A **symbol** is a unique label used by advanced code. You can look at them, but you will not need them in this course.',
    code: `console.log(typeof typeof 42);
console.log(typeof 10n);
console.log(typeof null);
console.log(typeof "null");`,
    output: `string
bigint
object
string`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is the type of the value `"42"`?',
      options: ['number', 'string', 'boolean', 'undefined'],
      answer: 1,
      hints: ['Look very carefully at what is around the 42.'],
      solution: 'It is a **string**. The quotes make it text, even though the characters inside are digits.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `const height = 1.45;
console.log(typeof height);`,
      answer: 'number',
      hints: ['Is 1.45 in quotes?', 'Decimals belong to the same type as whole numbers.'],
      solution: 'It prints **number**. JavaScript uses one type, `number`, for whole numbers and decimals alike.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this print?',
      code: `let mystery;
console.log(mystery);`,
      options: ['null', '0', 'undefined', 'An error'],
      answer: 2,
      hints: ['The box was made, but was anything put in it?'],
      solution: 'It prints **undefined**. The variable was created but never given a value, so JavaScript filled it with `undefined` automatically.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: `typeof null` gives `"null"`.',
      answer: false,
      hints: ['This is the famous quirk from 1995!'],
      solution: '**False.** `typeof null` gives `"object"`. It is an old bug that was never fixed because fixing it would break old websites.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the blank with a value so that this prints `boolean`.',
      code: `const hasHomework = ___;
console.log(typeof hasHomework);`,
      blanks: [['true', 'false']],
      output: 'boolean',
      hints: ['A boolean is one of only two special words.', 'Do not use quotes!'],
      solution: 'Either `true` or `false` (with no quotes) is a boolean, so `typeof` prints **boolean**.'
    },
    {
      id: 'p6', type: 'mcq',
      q: 'Which value does a **programmer** write to say "this box is empty on purpose"?',
      options: ['undefined', 'null', '0', '"empty"'],
      answer: 1,
      hints: ['One of these is set automatically by JavaScript. The one you want is set deliberately by you.'],
      solution: '`null` means "empty on purpose". `undefined` is what JavaScript puts in a box nobody has filled yet. `0` is a real number and `"empty"` is a real piece of text, so neither of those means "nothing".'
    },
    {
      id: 'p7', type: 'code',
      q: 'Describe the planet Mars with three constants: `planetName` holding `"Mars"`, `moons` holding `2` and `hasRings` holding `false`. Then print the **type** of each one, on three separate lines.',
      starter: '// Create the three constants\n\n// Print the type of each one\n',
      solutionCode: `const planetName = "Mars";
const moons = 2;
const hasRings = false;

console.log(typeof planetName);
console.log(typeof moons);
console.log(typeof hasRings);`,
      check: { output: 'string\nnumber\nboolean' },
      hints: ['Text needs quotes; numbers and booleans do not.', 'Use `console.log(typeof planetName);` and do the same for the others.'],
      solution: '`"Mars"` is text (string), `2` is a number, `false` is a boolean. Printing `typeof` of each gives **string**, **number** and **boolean**.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which one of these is a **boolean**?',
      options: ['"yes"', '"true"', '1', 'true'],
      answer: 3,
      hints: ['Booleans never have quotes.'],
      solution: '`true` (no quotes) is a boolean. `"yes"` and `"true"` are strings because of the quotes, and `1` is a number.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `console.log(typeof "7");`,
      options: ['number', 'string', '7', 'boolean'],
      answer: 1,
      hints: ['Look at the quotes around the 7.'],
      solution: 'It prints **string**. The quotes make `"7"` a piece of text.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'One box, three different values. What does this print?',
      code: `let thing;
console.log(typeof thing);
thing = 10;
console.log(typeof thing);
thing = "ten";
console.log(typeof thing);`,
      answer: 'undefined\nnumber\nstring',
      hints: ['`typeof` looks at whatever is in the box **right now**.', 'The box starts empty.'],
      solution: 'First the box is empty, so `typeof` gives **undefined**. Then it holds `10` (**number**), then `"ten"` (**string**). The type belongs to the value inside, not to the variable.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'A music app stores a song\'s `featuredArtist`. Some songs have no featured artist. Explain whether the app should store `undefined` or `null` for those songs, and why.',
      hints: ['Who decides that there is no featured artist — JavaScript, or the person who wrote the program?'],
      solution: 'It should store `null`. The programmer **knows** the song has no featured artist, so it is "empty on purpose". `undefined` should mean "we have not set this yet", so using `null` makes it clear the information is not missing by mistake — the answer really is "nobody".'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Type detective.** Create one variable for each line below, then use `typeof` to print exactly this, one word per line:\n\n`string`\n`number`\n`boolean`\n`undefined`\n`object`\n`string`\n\nThe twist: the **last** value must look like a number to a human but still be a string. Use a library theme for your names, for example `readerName`, `booksBorrowed`…',
    starter: '// Library card detective\n// Make six variables, then print typeof for each one\n',
    solutionCode: `const readerName = "Amir";
const booksBorrowed = 3;
const hasLateBook = false;
let favouriteAuthor;
const fineToPay = null;
const cardNumber = "40217";

console.log(typeof readerName);
console.log(typeof booksBorrowed);
console.log(typeof hasLateBook);
console.log(typeof favouriteAuthor);
console.log(typeof fineToPay);
console.log(typeof cardNumber);`,
    check: { output: 'string\nnumber\nboolean\nundefined\nobject\nstring' },
    hints: [
      'Which value makes `typeof` say `object`? Think of the famous quirk.',
      'To get `undefined`, create a variable without giving it a value — which keyword allows that?',
      'For the twist: digits inside quotes are a string.'
    ],
    solution: 'A string (`"Amir"`), a number (`3`), a boolean (`false`), a `let` with no value (`undefined`), a `null` (which `typeof` reports as `"object"`), and digits in quotes like `"40217"` (a string that looks like a number). Card numbers are a good real-life example: you never do maths with them, so storing them as text makes sense.'
  },
  quiz: [
    {
      q: 'What is the type of `true`?',
      options: ['boolean', 'string', 'number', 'undefined'],
      answer: 0,
      hint: 'It has no quotes and can only be one of two values.',
      explain: '`true` (and `false`) are the two boolean values.'
    },
    {
      q: 'What does this print?',
      code: 'const score = "100";\nconsole.log(typeof score);',
      options: ['number', '100', 'string', 'score'],
      answer: 2,
      hint: 'Look at the quotes.',
      explain: '`"100"` is in quotes, so it is a string. `typeof` gives `"string"`.'
    },
    {
      q: 'What is in a variable created with `let prize;` (no value)?',
      options: ['null', 'undefined', '0', '""'],
      answer: 1,
      hint: 'JavaScript fills an empty box with a special value automatically.',
      explain: 'A variable without a value holds `undefined`.'
    },
    {
      q: 'What does `typeof null` give?',
      options: ['"null"', '"undefined"', '"empty"', '"object"'],
      answer: 3,
      hint: 'It is a famous bug!',
      explain: '`typeof null` gives `"object"` — a mistake from 1995 that stays for backwards compatibility.'
    },
    {
      q: 'Which value means "empty on purpose", written by the programmer?',
      options: ['undefined', 'false', 'null', '"nothing"'],
      answer: 2,
      hint: 'JavaScript never sets this one by itself.',
      explain: '`null` is the programmer\'s way of saying "there is deliberately nothing here".'
    }
  ],
  flashcards: [
    { front: 'Name the five everyday data types.', back: 'string, number, boolean, undefined, null.' },
    { front: 'What does `typeof` do?', back: 'Gives back the type of a value as a string, e.g. `typeof 5` → `"number"`.' },
    { front: 'undefined vs null?', back: '`undefined` = not given a value yet (JavaScript sets it). `null` = empty on purpose (you set it).' },
    { front: 'What is the type of `"7"`?', back: 'string — quotes always make text.' },
    { front: 'What does `typeof null` give?', back: '`"object"` — a famous old quirk.' }
  ],
  summary: [
    'Every value has a **type**: string (text), number, boolean (`true`/`false`), undefined or null.',
    'Quotes make a string: `"7"` is text, `7` is a number.',
    '`undefined` means "not filled in yet"; `null` means "empty on purpose".',
    '`typeof value` tells you the type, as a string.',
    '`typeof null` is `"object"` — a famous JavaScript quirk to remember.'
  ]
});
