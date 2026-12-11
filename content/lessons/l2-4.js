JSA.lesson({
  id: 'l2-4',
  title: 'Strings',
  objectives: [
    'Make strings with double or single quotes, and put quote marks inside a string using `\\"`.',
    'Join strings together with `+`.',
    'Count the characters in a string with `.length` and read one character with `[ ]`, counting from 0.',
    'Use the string methods `toUpperCase()`, `toLowerCase()`, `includes()` and `trim()`.'
  ],
  explanation: [
    'A **string** is a piece of text: one letter, a word, a whole sentence — even an emoji, or nothing at all (`""`, the *empty string*). Strings live inside quotes. You can use double quotes `"Mars"` or single quotes `\'Mars\'` — they work exactly the same. In this course we use double quotes. The only rule is that the quote at the **start** must match the quote at the **end**.',
    'What if the text itself contains a double quote? `"Kofi said "wow""` confuses JavaScript: it thinks the string ends at the second `"`. There are two fixes. You can wrap the text in the *other* kind of quote: `\'Kofi said "wow"\'`. Or you can **escape** the quote by putting a backslash in front of it: `"Kofi said \\"wow\\""`. The backslash tells JavaScript: "the next character is part of the text, not the end of the string".',
    'You can **join** strings with `+`. Joining is called **concatenation**. `"Moon" + "base"` gives `"Moonbase"`. JavaScript does **not** add spaces for you, so you add them yourself: `"Captain" + " " + "Lina"`. You can also join a string and a number: `"Level " + 3` gives `"Level 3"`.',
    'Every string knows how many characters it has. Write `.length` after it: `"Mars".length` is `4`. Spaces and punctuation count as characters too! `.length` is a **property** — a fact that the value knows about itself.',
    'Each character has a **position number**, called its **index**, and counting starts at **0**, not 1. In `"Mars"`, `M` is at position 0, `a` at 1, `r` at 2 and `s` at 3. To read one character, put its position in square brackets: `"Mars"[0]` gives `"M"`. The last character is always at position `length - 1`.',
    'Strings can also **do things**. An action that a value can do is called a **method**. You write the value, a dot, the method\'s name and round brackets: `"hello".toUpperCase()`. The brackets mean "do it now!". Some methods need extra information inside the brackets, like `includes("o")`.',
    'Four handy methods: `toUpperCase()` makes ALL CAPITALS; `toLowerCase()` makes all small letters; `trim()` removes spaces from the start and end (but not the middle); `includes("text")` answers `true` or `false` — does the string contain that text?',
    'Important: methods give you back a **new** string. They never change the original. If you want to keep the result, store it in a variable: `const loud = word.toUpperCase();`.'
  ],
  keyTerms: [
    { term: 'string', meaning: 'A piece of text inside quotes, like `"Hello"`.' },
    { term: 'escape character', meaning: 'A backslash `\\` that tells JavaScript the next character is part of the text, like `\\"` for a quote mark inside a string.' },
    { term: 'concatenation', meaning: 'Joining strings together end to end with `+`.' },
    { term: 'property', meaning: 'A fact a value knows about itself, read with a dot, like `.length`.' },
    { term: 'index', meaning: 'The position number of a character in a string. The first character is at index 0.' },
    { term: 'method', meaning: 'An action a value can do, written with a dot and brackets, like `.toUpperCase()`.' }
  ],
  realLife: {
    emoji: '📿',
    title: 'A friendship bracelet with letter beads',
    text: 'Picture a bracelet made of letter beads that spell **SPACE**. The beads are in a fixed order on the thread — that is why it is called a *string*! You can count the beads (the length is 5). You can point at one bead by its position — and programmers start counting at 0, so the first bead, S, is bead number 0. You can join two bracelets together to make a longer one (concatenation). And you could make a copy in all-capital beads or all-small beads without touching the original bracelet — just like `toUpperCase()` makes a new string.'
  },
  visual: [
    {
      type: 'array',
      caption: 'The string "Mars": each character has an index number, starting at 0. The length is 4, so the last index is 3.',
      name: 'planet',
      items: ['"M"', '"a"', '"r"', '"s"'],
      highlight: 0
    },
    {
      type: 'table',
      caption: 'Handy string tools (the word variable holds "  Rocket  " with spaces at each end)',
      headers: ['Code', 'Result', 'What it does'],
      rows: [
        ['word.trim()', '"Rocket"', 'Removes spaces at the start and end'],
        ['word.trim().length', '6', 'Counts the characters'],
        ['"Rocket".toUpperCase()', '"ROCKET"', 'All capitals'],
        ['"Rocket".toLowerCase()', '"rocket"', 'All small letters'],
        ['"Rocket".includes("ock")', 'true', 'Does it contain this text?'],
        ['"Rocket"[0]', '"R"', 'Character at index 0'],
        ['"Rock" + "et"', '"Rocket"', 'Joins strings (concatenation)']
      ]
    }
  ],
  syntax: {
    code: `"text"  or  'text'          // a string: start and end quotes must match
"She said \\"hi\\""            // escaped quotes inside a string
first + " " + second          // join strings with +
word.length                   // how many characters (a property: no brackets)
word[0]                       // the first character (positions start at 0)
word.toUpperCase()            // a method: value.method()
word.includes("abc")          // true or false`,
    notes: [
      'Start and end quotes must match: `"..."` or `\'...\'`.',
      'Use `\\"` to put a double quote inside a double-quoted string.',
      '`+` does not add spaces. Include them inside your strings, like `" "`.',
      'Positions start at **0**. The last character is at `length - 1`.',
      'Methods need round brackets `()`. `.length` is a property, so it has none.',
      'Methods give back a new string — the original is not changed.'
    ]
  },
  example: {
    title: 'Space station welcome message',
    code: `const rawName = "  Lina  ";
const station = "Orbit-7";

const captain = rawName.trim();
const shout = captain.toUpperCase();

console.log("Welcome aboard, Captain " + captain + "!");
console.log("Station " + station + " says: HELLO " + shout);
console.log("Your name has " + captain.length + " letters");
console.log("Your badge letter is " + shout[0]);
console.log("Is this an Orbit station?", station.includes("Orbit"));
console.log("The radio crackles: \\"Ground control to " + captain + "\\"");`,
    output: `Welcome aboard, Captain Lina!
Station Orbit-7 says: HELLO LINA
Your name has 4 letters
Your badge letter is L
Is this an Orbit station? true
The radio crackles: "Ground control to Lina"`
  },
  lineByLine: [
    { code: 'const rawName = "  Lina  ";', explain: 'Someone typed their name with extra spaces at both ends. This happens a lot with real typing!' },
    { code: 'const captain = rawName.trim();', explain: '`trim()` is a **method** that gives back a new string without the spaces at the start and end: `"Lina"`. We store it in `captain`. `rawName` itself is unchanged.' },
    { code: 'const shout = captain.toUpperCase();', explain: 'Another method: it gives back `"LINA"`, which we store in `shout`.' },
    { code: 'console.log("Welcome aboard, Captain " + captain + "!");', explain: '**Concatenation**: three strings are joined into one. Notice the space before the closing quote in `"Welcome aboard, Captain "` — without it we would get `CaptainLina`.' },
    { code: 'console.log("Your name has " + captain.length + " letters");', explain: '`captain.length` is 4. Joining a string and a number gives a string: `"Your name has 4 letters"`.' },
    { code: 'console.log("Your badge letter is " + shout[0]);', explain: '`shout[0]` reads the character at index 0 — the **first** one — which is `"L"`.' },
    { code: 'station.includes("Orbit")', explain: '`includes` checks whether `"Orbit-7"` contains `"Orbit"`. It does, so the answer is the boolean `true`.' },
    { code: '"The radio crackles: \\"Ground control to " + captain + "\\""', explain: 'Each `\\"` is an **escaped** quote mark. It becomes part of the text instead of ending the string, so the message prints with real quote marks around it.' }
  ],
  mistakes: [
    {
      title: 'Start and end quotes that do not match',
      wrong: `const pet = "Pickle';`,
      right: `const pet = "Pickle";`,
      why: 'The string starts with `"` so JavaScript keeps reading until it finds another `"` — and never does. You get *SyntaxError: Invalid or unexpected token*. Always end with the same kind of quote you started with.'
    },
    {
      title: 'Quote marks inside a string without escaping',
      wrong: `const line = "The coach shouted "Goal!" loudly";`,
      right: `const line = "The coach shouted \\"Goal!\\" loudly";`,
      why: 'Without the backslash, the `"` before `Goal` ends the string early and the rest makes no sense to JavaScript. `\\"` means "this is a quote mark inside the text".'
    },
    {
      title: 'Forgetting the spaces when joining',
      wrong: `const first = "Amir";
console.log("Hello" + first);`,
      right: `const first = "Amir";
console.log("Hello " + first);`,
      why: '`+` glues strings together exactly as they are, so the wrong version prints `HelloAmir`. Put the space inside the quotes: `"Hello "`.'
    },
    {
      title: 'Forgetting the brackets on a method',
      wrong: `const word = "quiet";
console.log(word.toUpperCase);`,
      right: `const word = "quiet";
console.log(word.toUpperCase());`,
      why: 'Without `()`, you are not *doing* the action — you are just pointing at it, and the console shows something like `[Function: toUpperCase]`. The brackets mean "do it now".'
    },
    {
      title: 'Counting positions from 1',
      wrong: `const animal = "Zebra";
console.log(animal[1]); // hoping for "Z"`,
      right: `const animal = "Zebra";
console.log(animal[0]); // "Z"`,
      why: 'Positions start at 0, so `animal[1]` is `"e"`, the second letter. The first character is always `[0]`.'
    },
    {
      title: 'Expecting a method to change the original',
      wrong: `let nickname = "ace";
nickname.toUpperCase();
console.log(nickname); // still "ace"`,
      right: `let nickname = "ace";
nickname = nickname.toUpperCase();
console.log(nickname); // "ACE"`,
      why: 'String methods give back a **new** string and leave the original alone. If you want to keep the result, store it — here we put it back into `nickname`.'
    }
  ],
  teacher: {
    overview: 'Strings are text, and this lesson gives students their first real "toolbox": joining with `+`, counting with `.length`, reading positions with `[ ]` (from 0!), and their first **methods**. The two big ideas: (1) a **method** is an action a value can do — `value.method()`; (2) string methods return a **new** string and never change the original.',
    script: [
      'Before the screen: write the letters of SPACE on five sticky notes and stick them in a row. Write 0, 1, 2, 3, 4 underneath. Say: "A string is a row of characters. Programmers count from 0."',
      'Ask: "What is at position 0? Position 3? What is the length?" (S, C, 5.) Point out that the last position is one less than the length.',
      'Show joining with two rows of sticky notes: "MOON" + "BASE". Ask what happens if we want a space between them. (We must add a space note ourselves.)',
      'Say: "Strings can also *do* things. An action a value can do is called a **method**." Write `word.toUpperCase()` and read it as "word, do toUpperCase, now!".',
      'Open the playground and run the space station example. Change `"  Lina  "` to their own name with spaces and run it again.',
      'Show the quote problem: try `"Kofi said "wow""` and read the error together. Then show both fixes: single quotes outside, or `\\"`.',
      'Show that methods do not change the original: `let w = "hi"; w.toUpperCase(); console.log(w);` Ask them to fix it.',
      'Practice questions, challenge, quiz.'
    ],
    questionsToAsk: [
      'What is `"cat".length`? (3)',
      'What is `"cat"[0]`? (`"c"` — position 0 is the first character.)',
      'What is a method? (An action a value can do, written with a dot and round brackets.)',
      'Why does `"Hello" + "Zara"` print `HelloZara`? (`+` does not add spaces — you have to include one.)',
      'How do you put a double quote inside a double-quoted string? (Escape it: `\\"`, or use single quotes on the outside.)'
    ],
    watchFor: [
      'Counting positions from 1 instead of 0.',
      'Missing brackets on methods (`.toUpperCase` instead of `.toUpperCase()`), or adding brackets to `.length`.',
      'Expecting `trim()` to remove spaces in the middle of a string — it only removes them at the ends.',
      'Expecting `includes()` to ignore capital letters. It is case-sensitive.',
      'Forgetting spaces when joining strings.'
    ],
    explorerTips: 'Use physical letter cards or sticky notes for every new idea, especially positions starting at 0. Introduce one method at a time and let them try each on their own name. Skip escaping quotes until the rest feels comfortable, then show the "use single quotes outside" fix first, because it is easier.',
    challengerTips: 'Ask how to get the **last** character of any string without knowing its length in advance (`word[word.length - 1]`). Show method chaining (`text.trim().toUpperCase()`) and ask them to predict the result of longer chains. Introduce `\\n` for a new line inside a string.'
  },
  explorer: {
    analogy: 'Think of a **train** 🚂 where every carriage carries one letter. The train called `"TRAIN"` has 5 carriages.\n\n- The carriages are numbered from **0**: T is carriage 0, R is 1, A is 2, I is 3, N is 4.\n- `.length` counts the carriages: **5**.\n- `train[2]` means "what is in carriage 2?" → **"A"**.\n- `+` couples two trains together: `"TRAIN" + "SET"` → `"TRAINSET"`.\n- `.toLowerCase()` builds a **new** train with small letters, and the old train stays in the station unchanged.'
  },
  challenger: {
    deeper: '**The last character:** because positions start at 0, the last one is always at `length - 1`. So `word[word.length - 1]` works for a word of *any* length.\n\n**Method chaining:** a method gives back a new string, and that new string can immediately use another method. `"  Hi  ".trim().toUpperCase()` first trims to `"Hi"`, then makes `"HI"`. JavaScript works from left to right.\n\n**Case matters:** `includes` is case-sensitive, so `"Planet".includes("planet")` is `false`. A common trick is to make everything lowercase first, then check.\n\n**More escape characters:** the backslash can do other jobs too. `\\n` inside a string means "new line", and `\\\\` means one real backslash.\n\n**Strings are immutable** (unchangeable). Writing `word[0] = "X"` does not change the string — it stays exactly the same. You always build a new string instead.',
    code: `const word = "Planet";
console.log(word[word.length - 1]);
console.log(word.includes("planet"));
console.log(word.toLowerCase().includes("planet"));
console.log("Line one\\nLine two");`,
    output: `t
false
true
Line one
Line two`
  },
  practice: [
    {
      id: 'p1', type: 'predict',
      q: 'What will this print?',
      code: `console.log("Super" + "nova");`,
      answer: 'Supernova',
      hints: ['Does `+` add a space between the two strings?'],
      solution: 'It prints **Supernova**. `+` joins the strings exactly as they are, with no space added.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'Which line correctly stores the text **Zara said "wow"** (including the quote marks)?',
      options: [
        'const msg = "Zara said "wow"";',
        'const msg = "Zara said \\"wow\\"";',
        'const msg = "Zara said /"wow/"";',
        'const msg = Zara said "wow";'
      ],
      answer: 1,
      hints: ['The escape character is a **back**slash.', 'Each inner quote mark needs its own escape character.'],
      solution: '`"Zara said \\"wow\\""` is correct. Each `\\"` puts a quote mark into the text. The first option ends the string too early, the third uses a forward slash (which is not an escape character), and the last has no outer quotes at all. Writing `\'Zara said "wow"\'` with single quotes outside would also work.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this print?',
      code: `const pudding = "ice cream";
console.log(pudding.length);`,
      answer: '9',
      hints: ['Count every character.', 'Is the space a character?'],
      solution: 'It prints **9**: `ice` (3) + the space (1) + `cream` (5). Spaces count as characters.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'What will this print?',
      code: `const fruit = "mango";
console.log(fruit[1]);`,
      options: ['m', 'a', 'n', 'An error'],
      answer: 1,
      hints: ['Positions start at 0.', 'm is at position 0.'],
      solution: 'It prints **a**. `m` is at 0, `a` is at 1, `n` at 2, `g` at 3, `o` at 4.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the blank with the method that makes this print `GOAL`.',
      code: `const cheer = "goal".___();
console.log(cheer);`,
      blanks: [['toUpperCase']],
      output: 'GOAL',
      hints: ['You want ALL CAPITALS.', 'The method name is in camelCase and has the words "to", "upper" and "case".'],
      solution: '`"goal".toUpperCase()` gives back `"GOAL"`, which is stored in `cheer` and printed.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code will not run. What is wrong?',
      code: `const player = "Kofi";
console.log("Well done, " + player + "!);`,
      options: [
        '`player` should be in quotes.',
        'You cannot join a variable and a string.',
        'The last string `"!` is missing its closing quote mark.',
        '`console.log` cannot print an exclamation mark.'
      ],
      answer: 2,
      solutionCode: `const player = "Kofi";
console.log("Well done, " + player + "!");`,
      output: 'Well done, Kofi!',
      hints: ['Check that every string has a quote at the start **and** at the end.', 'Look closely at the last string on line 2.'],
      solution: 'The `"!` string is never closed, so JavaScript reports *SyntaxError: Invalid or unexpected token*. Adding the missing `"` after the `!` fixes it, and the program prints **Well done, Kofi!**'
    },
    {
      id: 'p7', type: 'code',
      q: 'Noah typed his username messily: `"   NoAh_99   "`. Make a tidy version with **no spaces at the ends** and **all small letters**, store it in `tidyName`, then print it. On the next line, print its length.',
      starter: 'const typed = "   NoAh_99   ";\n\n// Make tidyName here\n\n// Print tidyName, then its length\n',
      solutionCode: `const typed = "   NoAh_99   ";
const tidyName = typed.trim().toLowerCase();
console.log(tidyName);
console.log(tidyName.length);`,
      check: { output: 'noah_99\n7' },
      hints: ['You need two methods: one to remove the spaces and one to make small letters.', 'You can do it in two steps, or chain them: `typed.trim().toLowerCase()`.'],
      solution: '`trim()` removes the spaces at the ends, and `toLowerCase()` turns `NoAh_99` into `noah_99`. The tidy name has 7 characters.'
    },
    {
      id: 'p8', type: 'tf',
      q: 'True or false: `"Pizza".includes("pizza")` gives `true`.',
      answer: false,
      hints: ['Compare the first letters carefully.'],
      solution: '**False.** `includes` is case-sensitive. `"Pizza"` contains a capital P, so it does not contain `"pizza"` with a small p.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Make a `const` called `firstName` holding `"Mei"` and a `const` called `lastName` holding `"Chen"`. Print the full name with a space in the middle by joining them with `+`.',
      starter: '// Make the two names\n\n// Join them with a space in the middle and print\n',
      solutionCode: `const firstName = "Mei";
const lastName = "Chen";
console.log(firstName + " " + lastName);`,
      check: { output: 'Mei Chen' },
      hints: ['You need three pieces: the first name, a space, the last name.', 'A space on its own is the string `" "`.'],
      solution: '`firstName + " " + lastName` joins three strings: `"Mei"`, `" "` and `"Chen"`, giving **Mei Chen**.'
    },
    {
      id: 'p10', type: 'mcq', track: 'explorer',
      q: 'What position number does the **first** character of a string have?',
      options: ['0', '1', 'first', '-1'],
      answer: 0,
      hints: ['Programmers start counting from a surprising number.'],
      solution: 'The first character is at position **0**. So `"Hello"[0]` is `"H"`.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Trace carefully. What does this print?',
      code: `const sign = "  Hello Space  ";
console.log(sign.length);
console.log(sign.trim().length);
console.log(sign.trim()[6]);`,
      answer: '15\n11\nS',
      hints: ['Count the spaces at each end of the original string.', 'After trimming, the string is `"Hello Space"`. Count from 0 to find position 6.'],
      solution: 'The original has 2 spaces + 11 characters (`Hello Space`) + 2 spaces = **15**. After `trim()` it is **11**. In `"Hello Space"`, positions 0–4 are `Hello`, 5 is the space, and 6 is **S**.'
    },
    {
      id: 'p12', type: 'code', track: 'challenger',
      q: 'Make **initials** from `const first = "amir";` and `const last = "khan";`. Print them as capitals with no space: `AK`.',
      starter: 'const first = "amir";\nconst last = "khan";\n\n// Print the initials in capitals\n',
      solutionCode: `const first = "amir";
const last = "khan";
console.log(first[0].toUpperCase() + last[0].toUpperCase());`,
      check: { output: 'AK' },
      hints: ['Which index gives the first letter?', 'A single character is also a string, so it can use `toUpperCase()` too.'],
      solution: '`first[0]` is `"a"` and `last[0]` is `"k"`. Calling `toUpperCase()` on each gives `"A"` and `"K"`, and `+` joins them: **AK**. You could also join first and make the result uppercase: `(first[0] + last[0]).toUpperCase()`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Secret agent code names.** Start with:\n\n`const agent = "  zara  ";`\n`const animal = "Falcon";`\n`const number = 7;`\n\nBuild a code name made of: the agent\'s name **trimmed and in capitals**, an underscore, the animal **in small letters**, another underscore, and the number. Store it in `codeName`. Then print three lines: the code name, its length, and whether it includes `"falcon"`. The output must be exactly:\n\n`ZARA_falcon_7`\n`13`\n`true`',
    starter: 'const agent = "  zara  ";\nconst animal = "Falcon";\nconst number = 7;\n\n// Build codeName here\n\n// Print codeName, its length, and whether it includes "falcon"\n',
    solutionCode: `const agent = "  zara  ";
const animal = "Falcon";
const number = 7;

const codeName = agent.trim().toUpperCase() + "_" + animal.toLowerCase() + "_" + number;

console.log(codeName);
console.log(codeName.length);
console.log(codeName.includes("falcon"));`,
    check: { output: 'ZARA_falcon_7\n13\ntrue' },
    hints: [
      'Work on one piece at a time: first get `"ZARA"` from `agent`, then `"falcon"` from `animal`.',
      'Join the pieces with `+`, putting `"_"` strings in between. The number joins on the end automatically.',
      'Count the characters in `ZARA_falcon_7` to check your length: 4 + 1 + 6 + 1 + 1.'
    ],
    solution: '`agent.trim().toUpperCase()` gives `"ZARA"` (trim first, then capitals). `animal.toLowerCase()` gives `"falcon"`. Joining `"ZARA" + "_" + "falcon" + "_" + 7` gives `"ZARA_falcon_7"`, which has 4 + 1 + 6 + 1 + 1 = **13** characters, and it does include `"falcon"`, so the last line is **true**.'
  },
  quiz: [
    {
      q: 'What does `"Hot" + "dog"` give?',
      options: ['"Hot dog"', '"Hot+dog"', 'An error', '"Hotdog"'],
      answer: 3,
      hint: 'Does `+` add a space?',
      explain: '`+` joins strings exactly as they are, so you get `"Hotdog"` with no space.'
    },
    {
      q: 'What is `"Leo".length`?',
      options: ['2', '3', '4', '"Leo"'],
      answer: 1,
      hint: 'Count the characters.',
      explain: '`"Leo"` has three characters: L, e, o.'
    },
    {
      q: 'What is a **method**?',
      options: ['An action a value can do, written with a dot and brackets', 'A type of quote mark', 'A number inside a string', 'An error message'],
      answer: 0,
      hint: 'Think of `word.toUpperCase()`.',
      explain: 'A method is an action a value can do, like `toUpperCase()`. You write the value, a dot, the method name and `()`.'
    },
    {
      q: 'In `"Robot"`, which character is at position 2?',
      options: ['"o"', '"R"', '"b"', '"t"'],
      answer: 2,
      hint: 'Start counting at 0: R is 0.',
      explain: 'R is 0, o is 1, b is 2. So position 2 holds `"b"`.'
    },
    {
      q: 'How do you put a double quote mark inside a double-quoted string?',
      options: ['Type it twice: `""`', 'Put a backslash before it: `\\"`', 'You cannot do it at all', 'Put a forward slash before it: `/"`'],
      answer: 1,
      hint: 'It is called *escaping* a character.',
      explain: 'The backslash `\\` is the escape character. `\\"` puts a real quote mark into the text without ending the string.'
    }
  ],
  flashcards: [
    { front: 'What is concatenation?', back: 'Joining strings with `+`, like `"Moon" + "base"` → `"Moonbase"`.' },
    { front: 'What position number is the first character?', back: '0. The last is at `length - 1`.' },
    { front: 'What is a method?', back: 'An action a value can do: `value.method()`, e.g. `name.toUpperCase()`.' },
    { front: 'What does `trim()` do?', back: 'Gives back a new string without the spaces at the start and end.' },
    { front: 'How do you write a quote inside a double-quoted string?', back: 'Escape it with a backslash: `\\"`.' }
  ],
  summary: [
    'Strings are text in matching quotes. Escape inner quotes with `\\"`.',
    'Join strings with `+` (concatenation) — and add your own spaces.',
    '`.length` counts characters; `word[0]` reads the first character, because positions start at 0.',
    'A **method** is an action a value can do: `toUpperCase()`, `toLowerCase()`, `trim()`, `includes()`.',
    'String methods give back a **new** string — store it if you want to keep it.'
  ]
});
