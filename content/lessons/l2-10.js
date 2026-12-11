JSA.lesson({
  id: 'l2-10',
  title: 'Type Conversion',
  objectives: [
    'Turn strings into numbers with `Number()`, `parseInt()` and `parseFloat()`.',
    'Turn values into strings with `String()`, and into booleans with `Boolean()`.',
    'Predict JavaScript\'s automatic conversions, such as `"5" + 3` and `"5" - 3`.',
    'Recognise `NaN` as the sign that a conversion to a number failed.'
  ],
  explanation: [
    'Sometimes a value has the **wrong type** for the job. The most common case: anything a person types into a box on a web page arrives as a **string** — even if they typed `12`. You cannot do proper maths with the text `"12"`. Changing a value from one type to another is called **type conversion**.',
    'When you convert on purpose, it is called **explicit** conversion. JavaScript gives you converter tools for this. `Number("12")` gives the number `12`. `String(12)` gives the string `"12"`. `Boolean(...)` gives `true` or `false`.',
    '`Number()` is **strict**: the whole string must look like a number. `Number("3.5")` is `3.5` and `Number(" 42 ")` is `42` (spaces at the ends are fine). But `Number("12kg")` and `Number("hello")` both give **`NaN`** — Not a Number — because the text is not a clean number.',
    '`parseInt()` and `parseFloat()` are more **relaxed**. They read from the start of the string and stop at the first character that does not fit. `parseInt("12kg")` gives `12` and `parseFloat("2.8kg")` gives `2.8`. The difference: `parseInt` only reads whole numbers (*int* is short for *integer*), so `parseInt("3.99")` gives `3` — it simply stops at the dot. `parseFloat` reads decimals too. If the string does not **start** with a number, both give `NaN`: `parseInt("kg12")` is `NaN`.',
    '`String(value)` turns any value into text: `String(99)` gives `"99"` and `String(true)` gives `"true"`. `Boolean(value)` turns a value into `true` or `false`. For now just know that `0` and the empty string `""` become `false`, while numbers like `5` and strings like `"hi"` become `true`. You will explore this properly in Level 3.',
    'JavaScript also converts types **automatically** (this is called **implicit** conversion, or *coercion*), and this is where the surprises are! The `+` operator loves strings: if **either** side is a string, `+` **joins**. So `"5" + 3` gives `"53"`, not 8!',
    'But `-`, `*` and `/` only work with numbers, so they quietly convert strings into numbers first. `"5" - 3` gives `2`, and `"5" * "2"` gives `10`. Confusing? Yes! That is why the **golden rule** is: **convert on purpose**, with `Number()`, before you do maths with values that might be strings.'
  ],
  keyTerms: [
    { term: 'type conversion', meaning: 'Changing a value from one type to another, like the string `"12"` into the number `12`.' },
    { term: 'explicit conversion', meaning: 'Converting on purpose, using tools like `Number()` or `String()`.' },
    { term: 'implicit conversion', meaning: 'When JavaScript converts a type automatically, like in `"5" - 3`. Also called coercion.' },
    { term: 'Number()', meaning: 'Converts a value to a number. Gives `NaN` if the whole value is not a clean number.' },
    { term: 'parseInt()', meaning: 'Reads a whole number from the start of a string, stopping at the first character that does not fit: `parseInt("12kg")` → 12.' },
    { term: 'parseFloat()', meaning: 'Like `parseInt()`, but it also reads decimals: `parseFloat("2.8kg")` → 2.8.' },
    { term: 'String()', meaning: 'Converts any value to a string, such as `String(99)` → `"99"`.' }
  ],
  realLife: {
    emoji: '🔌',
    title: 'A travel plug adapter',
    text: 'When you go on holiday abroad, your charger plug might not fit the wall sockets — they are a different shape. The electricity is all there, but it will not work until you use an **adapter** that converts your plug into the right shape. A number stored as text, like `"12"`, is the same: the information is there, but it does not fit maths operators properly. `Number()` is the adapter that converts it into a shape maths can use.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Converting on purpose (explicit conversion)',
      headers: ['Code', 'Result', 'Why'],
      rows: [
        ['Number("12")', '12', 'Clean number text'],
        ['Number("12kg")', 'NaN', 'Number() is strict'],
        ['parseInt("12kg")', '12', 'Reads digits, stops at "k"'],
        ['parseInt("3.99")', '3', 'Whole numbers only — stops at "."'],
        ['parseFloat("2.8kg")', '2.8', 'Reads decimals too'],
        ['parseInt("kg12")', 'NaN', 'Does not start with a number'],
        ['String(99)', '"99"', 'Any value → text'],
        ['Boolean(0)', 'false', '0 and "" become false']
      ]
    },
    {
      type: 'compare',
      caption: 'Automatic (implicit) conversion: + joins, the others do maths',
      columns: [
        { title: '+ with a string', emoji: '🔗', points: ['`"5" + 3` → `"53"`', '`"5" + "3"` → `"53"`', 'If either side is a string, `+` **joins**'] },
        { title: '- * / with strings', emoji: '🧮', points: ['`"5" - 3` → `2`', '`"5" * "2"` → `10`', '`"10" / "4"` → `2.5`', 'Strings are turned into numbers first'] }
      ]
    }
  ],
  syntax: {
    code: 'Number("42")        // 42     (strict: whole string must be a number)\nparseInt("42px")    // 42     (reads a whole number from the start)\nparseFloat("4.5kg") // 4.5    (reads a decimal from the start)\nString(42)          // "42"\nBoolean(0)          // false\n\n"5" + 3             // "53"   (+ joins when there is a string)\n"5" - 3             // 2      (- converts to numbers)',
    notes: [
      '`Number`, `String` and `Boolean` start with a **capital** letter.',
      '`parseInt` and `parseFloat` use camelCase: small p, capital I or F.',
      'A failed conversion to a number gives `NaN`, not an error.',
      'Golden rule: convert text to numbers **on purpose** before doing maths.'
    ]
  },
  example: {
    title: 'The school bag weigh-in form',
    code: `// Values typed into a form always arrive as text
const bagWeightText = "4.5";
const booksText = "6";
const labelText = "2.8kg";

console.log(bagWeightText + 1);
console.log(Number(bagWeightText) + 1);

const books = Number(booksText);
console.log(typeof booksText, typeof books);

console.log(parseFloat(labelText));
console.log(parseInt(labelText));
console.log(Number(labelText));

const lockerNumber = 47;
const lockerCode = String(lockerNumber) + "B";
console.log("Locker code:", lockerCode, typeof lockerCode);`,
    output: `4.51
5.5
string number
2.8
2
NaN
Locker code: 47B string`
  },
  lineByLine: [
    { code: 'console.log(bagWeightText + 1);', explain: 'The trap! `bagWeightText` is the **string** `"4.5"`, so `+` **joins** instead of adding: `"4.5" + 1` gives `"4.51"`.' },
    { code: 'console.log(Number(bagWeightText) + 1);', explain: '`Number()` converts `"4.5"` into the number `4.5` first, so now `+` really adds: 5.5.' },
    { code: 'const books = Number(booksText);', explain: 'Convert once and store the number in its own variable. `typeof` proves it worked: `string` before, `number` after.' },
    { code: 'console.log(parseFloat(labelText));', explain: '`parseFloat` reads `2.8` from the start of `"2.8kg"` and stops at the `k`.' },
    { code: 'console.log(parseInt(labelText));', explain: '`parseInt` only reads **whole** numbers, so it reads `2` and stops at the dot. The `.8` is lost!' },
    { code: 'console.log(Number(labelText));', explain: '`Number` is strict. `"2.8kg"` is not a clean number, so it gives `NaN`.' },
    { code: 'const lockerCode = String(lockerNumber) + "B";', explain: '`String()` turns 47 into `"47"`, then `+` joins it with `"B"`. (Here `+` would have converted it automatically anyway, but `String()` makes your intention crystal clear.)' }
  ],
  mistakes: [
    {
      title: 'Adding numbers that are really strings',
      wrong: `const homeGoals = "2";
const awayGoals = "3";
console.log(homeGoals + awayGoals); // 23`,
      right: `const homeGoals = "2";
const awayGoals = "3";
console.log(Number(homeGoals) + Number(awayGoals)); // 5`,
      why: 'Both values are strings, so `+` joins them into `"23"`. Convert each one with `Number()` first and `+` adds them properly.'
    },
    {
      title: 'Using Number() on text with units',
      wrong: `const height = Number("152cm"); // NaN`,
      right: `const height = parseInt("152cm"); // 152`,
      why: '`Number()` is strict — the whole string must be a number, so `"152cm"` gives `NaN`. `parseInt` reads the digits at the start and ignores the rest.'
    },
    {
      title: 'Using parseInt() on decimals',
      wrong: `const time = parseInt("9.75"); // 9`,
      right: `const time = parseFloat("9.75"); // 9.75`,
      why: '`parseInt` stops at the decimal point because it only reads whole numbers. Use `parseFloat` (or `Number`) when you need the decimals.'
    },
    {
      title: 'Lowercase converter names',
      wrong: `const age = number("12");`,
      right: `const age = Number("12");`,
      why: 'JavaScript is case-sensitive. `number` with a small n does not exist, so you get *ReferenceError: number is not defined*. `Number`, `String` and `Boolean` all start with a capital.'
    },
    {
      title: 'Not noticing NaN spreading',
      wrong: `const score = Number("ten");
console.log(score + 5); // NaN`,
      right: `const score = Number("10");
console.log(score + 5); // 15`,
      why: '`Number("ten")` cannot read words, so it gives `NaN` — without any error message. Any maths with `NaN` also gives `NaN`, so it spreads through your program. If you see `NaN`, look for a conversion that failed.'
    }
  ],
  teacher: {
    overview: 'The core idea: values can be the wrong **type** for the job (especially text typed by users), and we fix that by converting **on purpose**. The memorable "aha" is the `+` surprise: `"5" + 3` is `"53"` but `"5" - 3` is `2`. Students should leave with the golden rule — convert with `Number()` before doing maths — and know when to choose `Number`, `parseInt` or `parseFloat`.',
    script: [
      'Before the screen: write "5" on a card in quotation marks and 3 on another card without. Ask: "What is 5 + 3?" (8.) Then say: "But this 5 is wearing quotes — it is a string. When JavaScript sees a string next to +, it glues instead of adding." Put the cards side by side to show "53".',
      'Say: "But minus cannot glue things, so JavaScript converts the string into a number first." Show `"5" - 3` → 2.',
      'Show a travel adapter (or a picture of one). Say: "`Number()` is an adapter: it changes text into a number shape that maths can use."',
      'Run the school bag example together, predicting each line first. Make a fuss of `4.51` — "the most common bug in beginner web pages!"',
      'Compare `Number`, `parseInt` and `parseFloat` on `"2.8kg"`. Ask them to fill in a three-column table on paper.',
      'Briefly show `String(99)` and `Boolean(0)` / `Boolean("hi")`. Say: "Boolean conversion is a Level 3 topic; we are just saying hello today."',
      'Practice questions, challenge, quiz.'
    ],
    questionsToAsk: [
      'What does `"5" + 3` give, and why? (`"53"` — if either side of `+` is a string, it joins.)',
      'What does `"5" - 3` give, and why? (2 — minus only works with numbers, so the string is converted.)',
      'Which tool would you use to read `"152cm"` as a number? (`parseInt` or `parseFloat` — `Number` would give NaN.)',
      'What is `parseInt("7.9")`? (7 — it stops at the dot.)',
      'What is the golden rule for numbers that arrive as text? (Convert them with `Number()` before doing maths.)'
    ],
    watchFor: [
      'Expecting `"5" + 3` to be 8.',
      'Lowercase `number()` or `string()`.',
      'Using `parseInt` when decimals matter.',
      'Not recognising `NaN` as the sign of a failed conversion.',
      'Thinking implicit conversion is "clever" and relying on it — encourage explicit conversion every time.'
    ],
    explorerTips: 'Focus on just two tools: `Number()` and `String()`, plus the `"5" + 3` surprise. Use the quote-wearing card many times with different numbers. Introduce `parseInt` with one clear example ("12kg") and leave `parseFloat` until the challenge.',
    challengerTips: 'Explore the left-to-right puzzles: `1 + 2 + "3"` (`"33"`) versus `"1" + 2 + 3` (`"123"`). Show the unary plus shortcut `+"42"`. Ask them to predict `Number("")` (0), `Number(true)` (1) and `Boolean("false")` (true!) and explain each.'
  },
  explorer: {
    analogy: 'Imagine numbers wearing **costumes** 🎭.\n\nWhen a number wears quote marks, like `"5"`, it is in a **text costume**. It looks like a 5, but JavaScript treats it like a word.\n\n- `+` sees a costume and thinks "words! let\'s **glue** them": `"5" + 3` → `"53"`.\n- `Number("5")` **takes the costume off**, so it is a real number again: `Number("5") + 3` → `8`.\n- `String(5)` **puts a costume on**: `String(5)` → `"5"`.\n\nIf you try to take the costume off something that is not a number at all, like `Number("hello")`, you get `NaN` — "that was Not a Number!"'
  },
  challenger: {
    deeper: '**Left to right.** JavaScript works through `+` from left to right, and the moment a string joins in, everything after it is joined as text. So `1 + 2 + "3"` is `3 + "3"` = `"33"`, but `"1" + 2 + 3` is `"12" + 3` = `"123"`.\n\n**Unary plus.** Putting a single `+` in front of a string converts it to a number: `+"42"` is `42`. It is a quick shortcut, but `Number("42")` is easier to read.\n\n**Odd conversions to know about:** `Number("")` is `0` (an empty box counts as zero), `Number(true)` is `1`, `Number(false)` is `0`, `Number(null)` is `0`, but `Number(undefined)` is `NaN`.\n\n**Boolean surprises:** `Boolean("false")` is `true`! Any non-empty string — even one that *says* false — becomes `true`. Only a few values become `false`: `0`, `""`, `null`, `undefined`, `NaN` and `false` itself. These are called **falsy** values, and you will use them in Level 3.',
    code: `console.log(1 + 2 + "3");
console.log("1" + 2 + 3);
console.log(+"42" + 8);
console.log(Number(""), Number(true), Number(undefined));
console.log(Boolean("false"), Boolean(""));`,
    output: `33
123
50
0 1 NaN
true false`
  },
  practice: [
    {
      id: 'p1', type: 'predict',
      q: 'What will this print?',
      code: `console.log("5" + 3);`,
      options: ['8', '53', '"5" + 3', 'NaN'],
      answer: 1,
      hints: ['One side of `+` is a string. What does `+` do with strings?'],
      solution: 'It prints **53**. Because `"5"` is a string, `+` joins rather than adds.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `console.log("5" - 3);`,
      answer: '2',
      hints: ['Can `-` join strings?', 'If not, what does JavaScript have to do with `"5"` first?'],
      solution: 'It prints **2**. The `-` operator only works with numbers, so JavaScript converts `"5"` to 5 automatically, then 5 − 3 = 2.'
    },
    {
      id: 'p3', type: 'mcq',
      q: 'What does `Number("hello")` give?',
      options: ['0', 'An error', 'NaN', '"hello"'],
      answer: 2,
      hints: ['"hello" is not a number at all. What special value means "Not a Number"?'],
      solution: 'It gives **NaN** (Not a Number). JavaScript does not crash — it quietly gives `NaN` because the text cannot be read as a number.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'A cinema ticket number was typed as text. Fill in the blank so that the program does real maths and prints `20`.',
      code: `const ticket = "15";
const total = ___(ticket) + 5;
console.log(total);`,
      blanks: [['Number', 'parseInt', 'parseFloat']],
      output: '20',
      hints: ['You need a tool that turns text into a number.', 'It starts with a capital letter.'],
      solution: '`Number(ticket)` turns `"15"` into 15, so 15 + 5 = **20**. (`parseInt` or `parseFloat` would also work here.) Without converting, you would get `"155"`.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'What will this print?',
      code: `console.log(parseInt("8 apples"));
console.log(Number("8 apples"));`,
      answer: '8\nNaN',
      hints: ['One of these tools is relaxed and reads from the start; the other is strict.'],
      solution: '`parseInt` reads the `8` and stops at the space, so it gives **8**. `Number` needs the **whole** string to be a number, so it gives **NaN**.'
    },
    {
      id: 'p6', type: 'tf',
      q: 'True or false: `"4" * "3"` gives the number `12`.',
      answer: true,
      hints: ['Can `*` join strings? What must JavaScript do instead?'],
      solution: '**True.** `*` only works with numbers, so JavaScript converts both strings to numbers automatically: 4 × 3 = 12.'
    },
    {
      id: 'p7', type: 'code',
      q: 'A basketball scorer typed the points for each half into a form, so they arrived as text: `"38"` and `"45"`. Convert them and print `Total points: 83`.',
      starter: 'const firstHalf = "38";\nconst secondHalf = "45";\n\n// Convert and add them, then print the total\n',
      solutionCode: `const firstHalf = "38";
const secondHalf = "45";
const total = Number(firstHalf) + Number(secondHalf);
console.log("Total points:", total);`,
      check: { output: 'Total points: 83' },
      hints: ['If you just write `firstHalf + secondHalf`, you get `"3845"`.', 'Convert each value with `Number()` before adding.'],
      solution: '`Number(firstHalf)` is 38 and `Number(secondHalf)` is 45, so the total is **83**. Without converting, `+` would join the strings into `3845`.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What will this print?',
      code: `console.log(String(7) + String(7));`,
      options: ['14', '77', '7', 'NaN'],
      answer: 1,
      hints: ['`String(7)` gives `"7"`. What does `+` do with two strings?'],
      solution: 'It prints **77**. Both 7s are turned into strings, so `+` joins them: `"7" + "7"` = `"77"`.'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'Which tool turns the string `"12"` into the number `12`?',
      options: ['String("12")', 'Number("12")', 'Boolean("12")', 'typeof "12"'],
      answer: 1,
      hints: ['The tool is named after the type you want to get.'],
      solution: '`Number("12")` gives the number 12. `String` would keep it as text, `Boolean` would give `true`, and `typeof` would give `"string"`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Left to right! What will this print?',
      code: `console.log(1 + 2 + "3");
console.log("1" + 2 + 3);
console.log("10" / "4");`,
      answer: '33\n123\n2.5',
      hints: ['Work through each `+` from left to right. When does a string first appear?', '`/` cannot join, so it converts.'],
      solution: 'Line 1: 1 + 2 = 3 (both numbers), then 3 + `"3"` joins to **33**. Line 2: `"1"` + 2 joins to `"12"`, then `"12"` + 3 joins to **123**. Line 3: `/` converts both strings to numbers: 10 ÷ 4 = **2.5**.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'A game asks a player to type their age, and the program does `age + 1` to work out their age next year. A player types `11`, and the game says they will be `111`! Explain what went wrong and how to fix it.',
      hints: ['What type is anything a person types into a box?', 'What does `+` do when one side is a string?'],
      solution: 'Typed input always arrives as a **string**, so `age` holds `"11"`. Because one side of `+` is a string, `+` joins instead of adding: `"11" + 1` = `"111"`. The fix is to convert on purpose first: `const age = Number(typedAge);` and then `age + 1` gives 12.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Paper aeroplane contest.** Priya\'s three throws were typed into a spreadsheet as text with units: `"7.5m"`, `"9.25m"` and `"6m"`. The number of throws was typed as `"3"`. Convert them all, then print exactly:\n\n`Total distance: 22.75`\n`Average distance: 7.58`\n`Best throw: 9.25`\n\nThe average must be shown to 2 decimal places.',
    starter: 'const throw1 = "7.5m";\nconst throw2 = "9.25m";\nconst throw3 = "6m";\nconst throwsText = "3";\n\n// Convert the values\n\n// Work out the total, average and best throw, then print them\n',
    solutionCode: `const throw1 = "7.5m";
const throw2 = "9.25m";
const throw3 = "6m";
const throwsText = "3";

const distance1 = parseFloat(throw1);
const distance2 = parseFloat(throw2);
const distance3 = parseFloat(throw3);
const throwCount = Number(throwsText);

const total = distance1 + distance2 + distance3;
const average = total / throwCount;
const best = Math.max(distance1, distance2, distance3);

console.log("Total distance:", total);
console.log("Average distance:", average.toFixed(2));
console.log("Best throw:", best);`,
    check: { output: 'Total distance: 22.75\nAverage distance: 7.58\nBest throw: 9.25' },
    hints: [
      'The distances have an `m` on the end and decimals inside. Which tool reads decimals and stops at the first letter?',
      '`"3"` is a clean number in text form — `Number()` is perfect for it.',
      'Average = total ÷ number of throws. Use `toFixed(2)` only when printing, and `Math.max` for the best throw.'
    ],
    solution: '`parseFloat` reads 7.5, 9.25 and 6 (stopping at the `m`), while `Number` would give `NaN` and `parseInt` would lose the decimals. `Number("3")` gives 3. The total is 22.75, the average is 22.75 ÷ 3 = 7.5833…, which `toFixed(2)` shows as **7.58**, and `Math.max` finds the best throw, **9.25**.'
  },
  quiz: [
    {
      q: 'What does `"6" + 4` give?',
      options: ['10', '"64"', '2', 'NaN'],
      answer: 1,
      hint: 'One side is a string.',
      explain: 'If either side of `+` is a string, `+` joins: `"6" + 4` = `"64"`.'
    },
    {
      q: 'What does `parseFloat("4.75cm")` give?',
      options: ['NaN', '4', '"4.75cm"', '4.75'],
      answer: 3,
      hint: '`parseFloat` reads decimals from the start and stops at the first letter.',
      explain: '`parseFloat` reads `4.75` and stops at the `c`.'
    },
    {
      q: 'What does `"8" - 2` give?',
      options: ['6', '"82"', 'NaN', '"6"'],
      answer: 0,
      hint: 'Can `-` join strings?',
      explain: '`-` only works with numbers, so `"8"` is converted to 8 automatically: 8 − 2 = 6.'
    },
    {
      q: 'What does `typeof String(42)` give?',
      options: ['"number"', '"42"', '"string"', '"text"'],
      answer: 2,
      hint: '`String()` converts its value into which type?',
      explain: '`String(42)` gives the string `"42"`, so `typeof` gives `"string"`.'
    },
    {
      q: 'What does `parseInt("9.99")` give?',
      options: ['10', '9.99', 'NaN', '9'],
      answer: 3,
      hint: '`parseInt` only reads whole numbers — it does not round.',
      explain: '`parseInt` stops reading at the decimal point, so it gives 9. It does not round up.'
    }
  ],
  flashcards: [
    { front: 'What does `"5" + 3` give? And `"5" - 3`?', back: '`"53"` (+ joins when there is a string) and `2` (- converts to numbers).' },
    { front: 'Number vs parseInt vs parseFloat?', back: '`Number` is strict (whole string must be a number); `parseInt` reads a whole number from the start; `parseFloat` reads a decimal from the start.' },
    { front: 'What does a failed number conversion give?', back: '`NaN` — Not a Number (no error message!).' },
    { front: 'What is the golden rule of type conversion?', back: 'Convert text to numbers on purpose with `Number()` before doing maths.' }
  ],
  summary: [
    '**Type conversion** changes a value\'s type. Typed input always arrives as a string.',
    '`Number()` is strict; `parseInt()` and `parseFloat()` read numbers from the start of a string.',
    '`String()` makes text; `Boolean()` makes `true`/`false` (`0` and `""` become `false`).',
    'Automatic conversion: `+` joins if there is a string (`"5" + 3` → `"53"`), but `-`, `*` and `/` convert to numbers.',
    'A failed conversion gives `NaN`. Convert on purpose before doing maths!'
  ]
});
