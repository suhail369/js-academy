JSA.lesson({
  id: 'l5-9',
  title: 'Function Challenges',
  objectives: [
    'Break a problem into small **helper functions** that each do one job.',
    'Combine helper functions by using one function\'s returned value inside another.',
    'Use loops and `if` inside functions to solve classic puzzles: even numbers, the biggest of three, counting letters and palindromes.',
    'Test a function with several different arguments, including tricky **edge cases**.'
  ],
  explanation: [
    'Real programmers almost never write one giant block of code. They break a big problem into small **helper functions**, each with one clear job, and then combine them — like building with LEGO bricks. Today is a workshop of classic puzzles, each solved with a helper function.',
    'A good helper function:\n- does **one** job,\n- has a clear name that starts with a verb (`countChar`, `reverse`) — or with **is** if it answers a yes/no question (`isEven`, `isPalindrome`),\n- gets its information through **parameters**,\n- hands its answer back with **`return`** instead of printing it, so other code can use it.',
    'Helpers that answer a yes/no question return a **boolean** (`true` or `false`). For example, `isEven(n)` can simply `return n % 2 === 0;` — the comparison already *is* true or false, so there is no need for an `if`.',
    '**Looping through a string** — a quick reminder: every character in a string has a position number, starting at **0**. `word[i]` gives the character at position `i`, and `word.length` is how many characters there are. So the last character is at position `word.length - 1`. A loop like `for (let i = 0; i < word.length; i++)` visits every character exactly once.',
    '**Plan before you code.** Ask three questions: (1) What goes **in**? (those are your parameters) (2) What comes **out**? (that is what you return) (3) What are the **steps** in between? Write the steps in plain English as comments first, then turn each one into code.',
    '**Test with edge cases.** An **edge case** is an unusual input that might trip your function up: 0, a negative number, two equal numbers, an empty string `""`, capital letters. If your function survives the edge cases, you can trust it.',
    '**Combine helpers.** Once `reverse(word)` works, `isPalindrome(word)` becomes one line: `return word === reverse(word);`. Each small, tested helper makes the next problem easier.'
  ],
  keyTerms: [
    { term: 'helper function', meaning: 'A small function that does one job and is used by other parts of the program.' },
    { term: 'boolean function', meaning: 'A function that returns `true` or `false`, usually named `is…`, like `isEven`.' },
    { term: 'edge case', meaning: 'An unusual or extreme input that might break a function, like 0, an empty string or two equal numbers.' },
    { term: 'test case', meaning: 'One example input together with the output you expect, used to check that a function works.' },
    { term: 'palindrome', meaning: 'A word that reads the same forwards and backwards, like *racecar* or *level*.' }
  ],
  realLife: {
    emoji: '🧰',
    title: 'The carpenter\'s toolbox',
    text: 'A carpenter does not own one giant "make a chair" machine. She has a **saw**, a **drill**, a **hammer** and a **tape measure** — each does one job really well. To build a chair she combines them; to build a bookshelf she combines the **same** tools in a different order. If the drill breaks, she fixes just the drill. Helper functions are your coding toolbox: small, reliable tools you can combine to build almost anything — and fix one at a time.'
  },
  visual: [
    {
      type: 'cards',
      caption: 'Today\'s toolbox of helper functions',
      items: [
        { emoji: '⚖️', title: 'isEven(n)', text: 'Returns true if n divides by 2 with nothing left over.' },
        { emoji: '🏔️', title: 'maxOfThree(a, b, c)', text: 'Returns the biggest of three numbers.' },
        { emoji: '🌡️', title: 'celsiusToFahrenheit(c)', text: 'Converts a temperature from °C to °F.' },
        { emoji: '🔤', title: 'countChar(text, letter)', text: 'Counts how many times a letter appears in some text.' },
        { emoji: '🔄', title: 'reverse(word)', text: 'Returns the word written backwards.' },
        { emoji: '🪞', title: 'isPalindrome(word)', text: 'Uses reverse to check if a word reads the same both ways.' }
      ]
    },
    {
      type: 'table',
      caption: 'Tracing reverse("star") — the loop walks backwards from the last position',
      headers: ['i', 'word[i]', 'backwards so far'],
      rows: [
        ['3', '"r"', '"r"'],
        ['2', '"a"', '"ra"'],
        ['1', '"t"', '"rat"'],
        ['0', '"s"', '"rats"']
      ]
    }
  ],
  syntax: {
    code: `// A helper with one job that returns its answer
function helperName(input) {
  // ...work out the answer...
  return answer;
}

// Combine helpers: use one function's answer inside another
function biggerJob(input) {
  let part = helperName(input);
  return part + 1;
}

// Visit every character of a string
for (let i = 0; i < word.length; i++) {
  // word[i] is the character at position i
}`,
    notes: [
      'Give each helper **one** job and a clear name (`is…` for true/false answers).',
      'Helpers should **return** their answer, not print it, so they can be combined.',
      'String positions start at 0; the last one is `word.length - 1`.',
      'Test every function with normal inputs **and** edge cases.'
    ]
  },
  example: {
    title: 'The puzzle workshop',
    code: `function isEven(n) {
  return n % 2 === 0;
}

const celsiusToFahrenheit = c => c * 9 / 5 + 32;

function countChar(text, letter) {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === letter) {
      count++;
    }
  }
  return count;
}

function reverse(word) {
  let backwards = "";
  for (let i = word.length - 1; i >= 0; i--) {
    backwards = backwards + word[i];
  }
  return backwards;
}

function isPalindrome(word) {
  return word === reverse(word);
}

console.log(isEven(10), isEven(7));
console.log(celsiusToFahrenheit(25));
console.log(countChar("banana", "a"));
console.log(reverse("star"));
console.log(isPalindrome("racecar"), isPalindrome("robot"));`,
    output: `true false
77
3
rats
true false`
  },
  lineByLine: [
    { code: 'return n % 2 === 0;', explain: '`%` gives the remainder after dividing. Even numbers leave remainder 0. The comparison `=== 0` is already `true` or `false`, so we return it directly.' },
    { code: 'const celsiusToFahrenheit = c => c * 9 / 5 + 32;', explain: 'The temperature formula as a one-line arrow function: multiply by 9, divide by 5, add 32. For 25 °C: 25 × 9 ÷ 5 + 32 = **77**.' },
    { code: 'let count = 0;', explain: 'In `countChar`, a local counter starts at 0 every time the function is called.' },
    { code: 'if (text[i] === letter) {', explain: 'The loop looks at each character in turn. When it matches the letter we are counting, `count++` adds one. "banana" has three a\'s, so it returns **3**.' },
    { code: 'for (let i = word.length - 1; i >= 0; i--) {', explain: 'In `reverse`, the loop starts at the **last** position (`length - 1`) and walks backwards to 0, adding each character to `backwards`. "star" becomes **"rats"**.' },
    { code: 'return word === reverse(word);', explain: '`isPalindrome` reuses the `reverse` helper. If the word equals its reverse, the comparison is `true`. "racecar" backwards is still "racecar" → **true**; "robot" becomes "tobor" → **false**.' },
    { code: 'console.log(isEven(10), isEven(7));', explain: 'Because the helpers **return** values, we can print several answers on one line: **true false**.' }
  ],
  mistakes: [
    {
      title: 'A helper that prints instead of returning',
      wrong: `function isEven(n) {
  console.log(n % 2 === 0);
}
if (isEven(4)) {
  console.log("Even!");
}`,
      right: `function isEven(n) {
  return n % 2 === 0;
}
if (isEven(4)) {
  console.log("Even!");
}`,
      why: 'The wrong version prints `true` but hands back `undefined`, so the `if` never runs and "Even!" never appears. Helpers must **return** their answer so other code can use it.'
    },
    {
      title: 'Starting a backwards loop one position too far',
      wrong: `let backwards = "";
for (let i = word.length; i >= 0; i--) {
  backwards = backwards + word[i];
}`,
      right: `let backwards = "";
for (let i = word.length - 1; i >= 0; i--) {
  backwards = backwards + word[i];
}`,
      why: 'Positions start at 0, so the last character is at `word.length - 1`. `word[word.length]` does not exist and gives `undefined`, so "star" would become *"undefinedrats"*. This is called an **off-by-one** error.'
    },
    {
      title: 'Returning from inside the loop too early',
      wrong: `function countChar(text, letter) {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === letter) {
      count++;
    }
    return count;
  }
}`,
      right: `function countChar(text, letter) {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === letter) {
      count++;
    }
  }
  return count;
}`,
      why: '`return` ends the function immediately — so in the wrong version the loop only ever looks at the **first** character. Put the `return` **after** the loop\'s closing `}`, once every character has been checked.'
    },
    {
      title: 'Forgetting that capital letters are different',
      wrong: `console.log(countChar("Anna", "a"));   // 1, not 2`,
      right: `console.log(countChar("Anna".toLowerCase(), "a"));   // 2`,
      why: '`"A"` and `"a"` are different characters to JavaScript. If capitals should count too, turn the text into lower case first with `.toLowerCase()`.'
    }
  ],
  teacher: {
    overview: 'This is a problem-solving workshop. The big habits to build: **plan (in / out / steps) before coding**, **one job per helper**, **return rather than print**, and **test with edge cases**. Do not expect every student to finish every puzzle — the process of planning, testing and debugging matters more than speed.',
    script: [
      'Say: "Today you are toolmakers. Each function is a tool that does one job." Show the toolbox cards visual.',
      'Model the planning on the board for `countChar`: **In:** some text and a letter. **Out:** a number. **Steps:** start a counter at 0, look at every character, add 1 when it matches, hand back the counter.',
      'Remind them how strings work: write `"star"` with the position numbers 0, 1, 2, 3 underneath. Ask: "What is `word[2]`?" ("a".) "What is the last position?" (length − 1 = 3.)',
      'Trace `reverse("star")` with the table visual, filling in each row together on paper.',
      'Run the example. Then ask: "How does `isPalindrome` use `reverse`?" Point out that combining tested helpers makes new problems easy.',
      'Edge-case game: give a function and ask them to invent the trickiest input they can think of (0, "", equal numbers, capitals). Test each one live.',
      'Let them work through practice at their own pace. Circulate and ask "What goes in? What comes out?" whenever someone is stuck.',
      'Finish with the quiz, then let early finishers start the password-checker challenge.'
    ],
    questionsToAsk: [
      'Why should a helper return its answer instead of printing it? (So other code can store it, compare it or pass it to another function.)',
      'What is the position of the last character in a string? (`length - 1`.)',
      'What does `isEven(0)` return, and why? (`true` — 0 divided by 2 leaves remainder 0.)',
      'Name an edge case for `maxOfThree`. (Two or three numbers the same, negative numbers, the biggest number in the first/middle/last position.)'
    ],
    watchFor: [
      'Off-by-one errors in string loops (`<=` instead of `<`, or starting at `length` instead of `length - 1`).',
      '`return` accidentally placed inside the loop.',
      'Helpers that `console.log` instead of `return`, leading to `undefined` when combined.',
      'Giant functions that do everything. Encourage splitting into named helpers.'
    ],
    explorerTips: 'Pick three puzzles only (isEven, celsiusToFahrenheit, countChar) and do them slowly with the in/out/steps plan written down first. Pair-program: one student types, the other reads the plan aloud, then swap. Use the `double`/`quadruple` question to show combining helpers in the simplest possible way.',
    challengerTips: 'Push for edge cases and for combining helpers: case-insensitive palindromes, `countVowels` built on `isVowel`, and the password-strength challenge built from three helpers. Show the faster palindrome check in the Challenger section and discuss why stopping early with `return false` saves work.'
  },
  explorer: {
    analogy: 'Helper functions are like a **kitchen team** making pizzas.\n\n- One person only **rolls the dough**.\n- One person only **adds the sauce**.\n- One person only **bakes**.\n\nEach person is good at one job. Together they make a whole pizza. If the pizzas come out burnt, you only need to talk to the baker!\n\nIn code: `isPalindrome` does not do everything itself — it asks its team-mate `reverse` to flip the word, then just compares.'
  },
  challenger: {
    deeper: 'Reversing the whole word works, but it is not the fastest palindrome check. A smarter way: compare the **first** character with the **last**, the second with the second-to-last, and so on — only up to the **middle**. As soon as one pair does not match, `return false` immediately; there is no point checking the rest. If the loop finishes without finding a mismatch, `return true`. Notice the edge case: for an empty string the loop never runs, so it returns `true` — by most definitions, an empty string *is* a palindrome. Thinking about how much work a function does is called thinking about **efficiency**.',
    code: `function isPalindromeFast(word) {
  for (let i = 0; i < word.length / 2; i++) {
    if (word[i] !== word[word.length - 1 - i]) {
      return false;
    }
  }
  return true;
}

console.log(isPalindromeFast("kayak"));
console.log(isPalindromeFast("kayaks"));
console.log(isPalindromeFast(""));`,
    output: `true
false
true`
  },
  practice: [
    {
      id: 'p1', type: 'code',
      q: 'Write a function `isOdd(n)` that **returns** `true` for odd numbers and `false` for even numbers.\n\nThe checker will print `isOdd(3)`, `isOdd(8)` and `isOdd(0)`.',
      starter: 'function isOdd(n) {\n\n}\n',
      solutionCode: `function isOdd(n) {
  return n % 2 === 1;
}`,
      check: { output: 'true\nfalse\nfalse', tests: 'console.log(isOdd(3));\nconsole.log(isOdd(8));\nconsole.log(isOdd(0));' },
      hints: ['Use the remainder operator `%`.', 'An odd number leaves a remainder of 1 when divided by 2.'],
      solution: '`return n % 2 === 1;` — odd numbers leave remainder 1. (`return n % 2 !== 0;` also works, and is even better if negative numbers might be used.) 0 is even, so `isOdd(0)` is **false**.'
    },
    {
      id: 'p2', type: 'code',
      q: 'Write a function `maxOfThree(a, b, c)` that **returns** the biggest of the three numbers. Do not use `Math.max` — use `if` statements.\n\nThe checker will test `(3, 9, 4)`, `(10, 2, 7)`, `(1, 5, 8)` and `(6, 6, 2)`.',
      starter: 'function maxOfThree(a, b, c) {\n\n}\n',
      solutionCode: `function maxOfThree(a, b, c) {
  let biggest = a;
  if (b > biggest) {
    biggest = b;
  }
  if (c > biggest) {
    biggest = c;
  }
  return biggest;
}`,
      check: { output: '9\n10\n8\n6', tests: 'console.log(maxOfThree(3, 9, 4));\nconsole.log(maxOfThree(10, 2, 7));\nconsole.log(maxOfThree(1, 5, 8));\nconsole.log(maxOfThree(6, 6, 2));' },
      hints: ['Start by assuming the first number is the biggest: `let biggest = a;`', 'Then check `b`, then check `c` — if one is bigger, it becomes the new `biggest`.'],
      solution: 'Keep a "champion" variable. Start with `a`, let `b` challenge it, then let `c` challenge the winner. Return the champion. The tests check the biggest number in each position, plus the edge case of two equal numbers (6, 6, 2) → **6**.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'Three temperatures go through the converter. What is printed?',
      code: `const toF = c => c * 9 / 5 + 32;

console.log(toF(0));
console.log(toF(100));
console.log(toF(-40));`,
      answer: '32\n212\n-40',
      hints: ['0 × 9 ÷ 5 = 0, then add 32.', '−40 is a famous edge case — work it out step by step.'],
      solution: '0 °C → **32** °F (water freezes). 100 °C → 100 × 9 ÷ 5 + 32 = **212** °F (water boils). −40 °C → −360 ÷ 5 + 32 = −72 + 32 = **−40** °F — the one temperature that is the same in both scales!'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks to finish `countChar`.',
      code: `function countChar(text, letter) {
  let count = 0;
  for (let i = 0; i < text.___; i++) {
    if (text[i] === letter) {
      count++;
    }
  }
  ___ count;
}

console.log(countChar("hippopotamus", "p"));`,
      blanks: [['length'], ['return']],
      output: '3',
      hints: ['How do you find out how many characters a string has?', 'Which keyword hands the answer back?'],
      solution: '`text.length` makes the loop visit every character, and `return count;` hands back the total. "hippopotamus" has three p\'s, so it prints **3**.'
    },
    {
      id: 'p5', type: 'error',
      q: '`countChar("mississippi", "s")` should give 4, but this version gives 0. What is wrong?',
      code: `function countChar(text, letter) {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === letter) {
      count++;
    }
    return count;
  }
}

console.log(countChar("mississippi", "s"));`,
      options: [
        'The loop should start at 1.',
        '`count++` should be `count--`.',
        'The `return` is inside the loop, so the function stops after checking only the first character.',
        'You cannot use `===` to compare letters.'
      ],
      answer: 2,
      solutionCode: `function countChar(text, letter) {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === letter) {
      count++;
    }
  }
  return count;
}

console.log(countChar("mississippi", "s"));`,
      output: '4',
      hints: ['How many times does the loop actually run before `return`?', 'Look at which `}` the `return` comes before.'],
      solution: 'The `return` sits inside the loop. On the very first turn ("m" is not "s"), it hands back 0 and the function ends. Moving `return count;` after the loop lets every character be checked: **4**.'
    },
    {
      id: 'p6', type: 'mcq',
      q: 'Which is the best name for a helper that returns `true` or `false` depending on whether a player is old enough to ride?',
      options: ['age', 'isOldEnough', 'printAge', 'rideStuff'],
      answer: 1,
      hints: ['Functions that answer yes/no questions often start with a special little word.'],
      solution: '`isOldEnough` starts with **is**, which tells every reader it returns `true` or `false`.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Write `cmToInches(cm)` that **returns** the length in inches (`cm` divided by 2.54), rounded to the nearest whole number with `Math.round`.\n\nThe checker will print `cmToInches(254)`, `cmToInches(30)` and `cmToInches(150)`.',
      starter: '',
      solutionCode: `function cmToInches(cm) {
  return Math.round(cm / 2.54);
}`,
      check: { output: '100\n12\n59', tests: 'console.log(cmToInches(254));\nconsole.log(cmToInches(30));\nconsole.log(cmToInches(150));' },
      hints: ['Divide first, then round the result.', 'Put the division inside `Math.round( … )`.'],
      solution: '`return Math.round(cm / 2.54);` — 254 ÷ 2.54 = 100, 30 ÷ 2.54 ≈ 11.8 → **12**, 150 ÷ 2.54 ≈ 59.06 → **59**. An arrow function `const cmToInches = cm => Math.round(cm / 2.54);` works too.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Write a function `double(n)` that returns `n * 2`. Then write `quadruple(n)` that **uses `double` twice** to return four times `n`.\n\nThe checker will print `quadruple(3)` and `quadruple(10)`.',
      starter: 'function double(n) {\n\n}\n\nfunction quadruple(n) {\n\n}\n',
      solutionCode: `function double(n) {
  return n * 2;
}

function quadruple(n) {
  return double(double(n));
}`,
      check: { output: '12\n40', tests: 'console.log(quadruple(3));\nconsole.log(quadruple(10));' },
      hints: ['Doubling twice is the same as multiplying by 4.', 'You can pass the answer of one `double` straight into another: `double(double(n))`.'],
      solution: '`double(double(n))` doubles `n`, then doubles the answer. For 3: 6, then **12**. This is combining helpers in its simplest form.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What is printed?',
      code: `function isEven(n) {
  return n % 2 === 0;
}

console.log(isEven(6));
console.log(isEven(9));`,
      answer: 'true\nfalse',
      hints: ['What is the remainder when 6 is divided by 2? And 9?'],
      solution: '6 % 2 is 0, so **true**. 9 % 2 is 1, so **false**.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'Write `isPalindrome(word)` that **ignores capital letters**, so `"Hannah"` counts as a palindrome. You may write a `reverse` helper as well.\n\nThe checker will print `isPalindrome("Hannah")`, `isPalindrome("Level")` and `isPalindrome("Robot")`.',
      starter: '',
      solutionCode: `function reverse(word) {
  let backwards = "";
  for (let i = word.length - 1; i >= 0; i--) {
    backwards = backwards + word[i];
  }
  return backwards;
}

function isPalindrome(word) {
  let lower = word.toLowerCase();
  return lower === reverse(lower);
}`,
      check: { output: 'true\ntrue\nfalse', tests: 'console.log(isPalindrome("Hannah"));\nconsole.log(isPalindrome("Level"));\nconsole.log(isPalindrome("Robot"));' },
      hints: ['"Hannah" backwards is "hannaH" — the capitals get in the way.', 'Turn the word into lower case first with `.toLowerCase()`, then compare it with its reverse.'],
      solution: 'Make a lower-case copy first, then compare it with its reverse. "hannah" and "level" read the same both ways → **true**; "robot" becomes "tobor" → **false**.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write two helpers:\n- `isVowel(letter)` returns `true` if the letter is `"a"`, `"e"`, `"i"`, `"o"` or `"u"`,\n- `countVowels(text)` uses `isVowel` to count the vowels in some lower-case text.\n\nThe checker will print `countVowels("javascript")`, `countVowels("rhythm")` and `countVowels("education")`.',
      starter: '',
      solutionCode: `function isVowel(letter) {
  return letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u";
}

function countVowels(text) {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (isVowel(text[i])) {
      count++;
    }
  }
  return count;
}`,
      check: { output: '3\n0\n5', tests: 'console.log(countVowels("javascript"));\nconsole.log(countVowels("rhythm"));\nconsole.log(countVowels("education"));' },
      hints: ['`isVowel` can return one long `||` comparison — it is already true or false.', 'In `countVowels`, loop over every character and call `isVowel(text[i])` inside an `if`.'],
      solution: '`isVowel` returns the result of the `||` chain directly. `countVowels` loops over the text and adds one whenever `isVowel` says yes. "javascript" has a, a, i → **3**; "rhythm" has none → **0** (a great edge case); "education" has e, u, a, i, o → **5**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Secret-agent password checker.** Build three helpers that work together:\n- `hasLength(password, min)` — returns `true` if the password has at least `min` characters,\n- `countDigits(password)` — returns how many characters are digits (0–9),\n- `passwordStrength(password)` — uses the other two and returns:\n  - `"Strong"` if it has at least 8 characters **and** at least 2 digits,\n  - otherwise `"Medium"` if it has at least 6 characters **and** at least 1 digit,\n  - otherwise `"Weak"`.\n\nThe checker will print the strength of `"spy"`, `"agent7"`, `"shadow99x"`, `"longpassword"` and `"007bond"`.',
    starter: 'function hasLength(password, min) {\n\n}\n\nfunction countDigits(password) {\n\n}\n\nfunction passwordStrength(password) {\n\n}\n',
    solutionCode: `function hasLength(password, min) {
  return password.length >= min;
}

function countDigits(password) {
  let digits = 0;
  for (let i = 0; i < password.length; i++) {
    if ("0123456789".includes(password[i])) {
      digits++;
    }
  }
  return digits;
}

function passwordStrength(password) {
  let digits = countDigits(password);
  if (hasLength(password, 8) && digits >= 2) {
    return "Strong";
  }
  if (hasLength(password, 6) && digits >= 1) {
    return "Medium";
  }
  return "Weak";
}`,
    check: {
      output: 'Weak\nMedium\nStrong\nWeak\nMedium',
      tests: 'console.log(passwordStrength("spy"));\nconsole.log(passwordStrength("agent7"));\nconsole.log(passwordStrength("shadow99x"));\nconsole.log(passwordStrength("longpassword"));\nconsole.log(passwordStrength("007bond"));'
    },
    hints: [
      'Build and test each helper on its own before writing `passwordStrength`.',
      'To check if one character is a digit, use the string method `includes`: `"0123456789".includes(password[i])` is true when the character is a digit.',
      'In `passwordStrength`, check for "Strong" first, then "Medium", and return "Weak" if neither matched.'
    ],
    solution: '`hasLength` returns a comparison, so it is true or false. `countDigits` loops over the password and counts characters found in `"0123456789"`. `passwordStrength` combines them, checking the strongest rule first and returning as soon as one matches. "longpassword" is long but has no digits → **Weak**; "007bond" has 3 digits but only 7 characters → **Medium**.'
  },
  quiz: [
    {
      q: 'If `isEven` is `return n % 2 === 0;`, what does `isEven(7)` return?',
      options: ['true', 'false', '1', '3.5'],
      answer: 1,
      hint: 'What is the remainder when 7 is divided by 2?',
      explain: '7 % 2 is 1, and `1 === 0` is false, so it returns **false**.'
    },
    {
      q: 'What is a helper function?',
      options: [
        'A small function that does one job and can be combined with others',
        'A function that can only be called once',
        'A function that prints help messages',
        'A built-in function you cannot change'
      ],
      answer: 0,
      hint: 'Think of the carpenter\'s toolbox.',
      explain: 'A helper function does one job well and is used by other parts of the program.'
    },
    {
      q: 'Which loop condition visits every character of `word` exactly once (with `i` starting at 0)?',
      options: ['i <= word.length', 'i < word.length - 1', 'i > word.length', 'i < word.length'],
      answer: 3,
      hint: 'The last position is `length - 1`.',
      explain: '`i < word.length` stops after position `length - 1`, the last character. `<=` would go one step too far.'
    },
    {
      q: 'What is printed?',
      code: 'const toF = c => c * 9 / 5 + 32;\nconsole.log(toF(10));',
      options: ['42', '18', '50', '82'],
      answer: 2,
      hint: '10 × 9 ÷ 5 first, then add 32.',
      explain: '10 × 9 = 90, ÷ 5 = 18, + 32 = **50**.'
    },
    {
      q: 'Why should helper functions usually **return** rather than print?',
      options: [
        'Returning is quicker to type',
        'So other code can use the answer — store it, compare it or pass it to another function',
        'Printing is not allowed inside functions',
        '`return` makes the function run twice'
      ],
      answer: 1,
      hint: 'Think about `isPalindrome` using `reverse`.',
      explain: 'A returned value can be used by other code. A printed value can only be looked at.'
    }
  ],
  flashcards: [
    { front: 'What makes a good helper function?', back: 'One job, a clear name, inputs through parameters, and its answer handed back with `return`.' },
    { front: 'How do you test if `n` is even?', back: '`n % 2 === 0`' },
    { front: 'What is the position of the last character in `word`?', back: '`word.length - 1`' },
    { front: 'What is an edge case?', back: 'An unusual input that might break a function, like 0, "" or equal numbers.' },
    { front: 'How can `isPalindrome` use `reverse`?', back: '`return word === reverse(word);`' }
  ],
  summary: [
    'Break big problems into small **helper functions**, each with one job.',
    'Helpers should **return** their answers so they can be combined; name yes/no helpers `is…`.',
    'Loop over a string with `for (let i = 0; i < word.length; i++)` and use `word[i]`.',
    'Plan with **in / out / steps** before coding, and test with **edge cases**.',
    'Watch out for off-by-one errors and for `return` placed inside a loop by mistake.'
  ]
});
