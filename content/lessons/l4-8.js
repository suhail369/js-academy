JSA.lesson({
  id: 'l4-8',
  title: 'Loop Challenges',
  objectives: [
    'Recognise five loop "recipes": running total, running product, counter, string builder and decide-each-turn.',
    'Add up the numbers 1 to n and calculate a factorial, choosing the right starting value (0 or 1).',
    'Loop through a string to count its vowels or build it in reverse.',
    'Plan a loop before writing it: what repeats, what changes, what to remember, and when to stop.'
  ],
  explanation: [
    'You now know `for`, `while` and `do...while` loops, `break`, `continue` and nested loops. In this lesson we put them to work on **classic puzzles** that programmers love. The good news: most loop puzzles are built from a handful of **recipes** (patterns) that you can reuse again and again.',
    '**Recipe 1 — running total.** Make a variable that starts at **0** *before* the loop, and add to it on every turn: `sum = sum + i;`. After the loop, it holds the total. Adding 1 + 2 + … + 10 this way gives 55.',
    '**Recipe 2 — running product.** To **multiply** lots of numbers together, the variable must start at **1**, not 0 — because 0 × anything is 0! Multiplying 5 × 4 × 3 × 2 × 1 gives 120. This is called **5 factorial** (written 5!) and it is the number of different ways 5 friends can line up in a queue.',
    '**Recipe 3 — counter.** Start at **0** and add 1 **only when something matches**, using an `if` inside the loop. For example: look at every letter of a sentence and count it only if it is a vowel.',
    '**Recipe 4 — string builder.** Start with an empty string `""` and add a piece each turn. To **reverse** a word, loop from the **last** position (`word.length - 1`) down to **0**, adding each letter as you go.',
    '**Recipe 5 — decide each turn.** Put an `if…else if…else` chain inside the loop to choose what to do with each number. The order of the checks matters: always test the **most specific** case (like "a multiple of both 3 and 5") **first**.',
    'Before you write any code, **plan** it by answering five questions:\n- What **repeats**?\n- What **changes** each turn?\n- What must I **remember** between turns — and what is its **starting value**?\n- When do I **stop**?\n- What do I print, and **where** (inside the loop or after it)?\nA step-by-step plan like this is called an **algorithm**.'
  ],
  keyTerms: [
    { term: 'accumulator', meaning: 'A variable that collects a result across the turns of a loop, like a running total that starts at 0.' },
    { term: 'running product', meaning: 'An accumulator that multiplies instead of adds. It must start at 1.' },
    { term: 'factorial', meaning: 'A number multiplied by every whole number below it down to 1. 5! = 5 × 4 × 3 × 2 × 1 = 120.' },
    { term: 'algorithm', meaning: 'A clear, step-by-step plan for solving a problem. Code is an algorithm written for a computer.' },
    { term: 'prime number', meaning: 'A whole number bigger than 1 that can only be divided exactly by 1 and itself, such as 2, 3, 5, 7, 11 and 13.' },
    { term: 'palindrome', meaning: 'A word that reads the same forwards and backwards, like "level" or "racecar".' }
  ],
  realLife: {
    emoji: '🛒',
    title: 'The supermarket till',
    text: 'At the till, the total on the screen starts at **0**. The cashier scans your items one at a time, and each scan **adds** the price to the running total. That is Recipe 1. The till also **counts** how many items were reduced-price stickers — it only adds 1 when the item matches (Recipe 3). And at the end it prints a receipt, building it up line by line (Recipe 4). Every one of those jobs is a loop with something to remember between turns.'
  },
  visual: [
    {
      type: 'cards',
      caption: 'Five loop recipes to remember',
      items: [
        { emoji: '➕', title: 'Running total', text: 'Start at 0. Each turn: `total = total + i;`' },
        { emoji: '✖️', title: 'Running product', text: 'Start at 1. Each turn: `result = result * i;`' },
        { emoji: '🔢', title: 'Counter', text: 'Start at 0. Each turn: `if (it matches) { count++; }`' },
        { emoji: '🧵', title: 'String builder', text: 'Start at `""`. Each turn: `text = text + piece;`' },
        { emoji: '🚦', title: 'Decide each turn', text: 'An `if…else if…else` inside the loop. Most specific check first!' }
      ]
    },
    {
      type: 'table',
      caption: 'Trace table: reversing "star" — loop i from word.length - 1 (3) down to 0',
      headers: ['i', 'word[i]', 'backwards after this turn'],
      rows: [
        ['3', '"r"', '"r"'],
        ['2', '"a"', '"ra"'],
        ['1', '"t"', '"rat"'],
        ['0', '"s"', '"rats"'],
        ['-1', '—', 'loop stops: -1 >= 0 is false']
      ]
    },
    {
      type: 'table',
      caption: 'Trace table: 5 factorial (result starts at 1)',
      headers: ['i', 'result before', 'result after (result * i)'],
      rows: [
        ['1', '1', '1'],
        ['2', '1', '2'],
        ['3', '2', '6'],
        ['4', '6', '24'],
        ['5', '24', '120']
      ]
    }
  ],
  syntax: {
    code: 'let total = 0;                 // running total starts at 0\nlet product = 1;               // running product starts at 1\nlet count = 0;                 // counter starts at 0\nlet text = "";                 // string builder starts empty\n\nfor (let i = 1; i <= n; i++) {\n  total = total + i;\n  product = product * i;\n  if (i % 2 === 0) {\n    count++;\n  }\n  text = text + i;\n}',
    notes: [
      'Create accumulators **before** the loop, so they keep their value between turns.',
      'Adding and counting start at **0**; multiplying starts at **1**; text starts at `""`.',
      'Print the final answer **after** the loop, unless you want to see every step.',
      'To go through a string backwards: `for (let i = word.length - 1; i >= 0; i--)`.'
    ]
  },
  example: {
    title: 'Two classic puzzles: adding up and lining up',
    code: `// Puzzle 1: add up all the numbers from 1 to 10
const n = 10;
let sum = 0;

for (let i = 1; i <= n; i++) {
  sum = sum + i;
}

console.log("1 + 2 + ... + " + n + " = " + sum);

// Puzzle 2: how many ways can 5 friends line up?
let ways = 1;

for (let i = 1; i <= 5; i++) {
  ways = ways * i;
}

console.log("5 friends can line up in " + ways + " different orders");`,
    output: `1 + 2 + ... + 10 = 55
5 friends can line up in 120 different orders`
  },
  lineByLine: [
    { code: 'let sum = 0;', explain: 'A **running total**. It starts at 0 because we have not added anything yet. It is created **before** the loop so it survives from one turn to the next.' },
    { code: 'for (let i = 1; i <= n; i++) {', explain: 'Visit every number from 1 to 10.' },
    { code: '  sum = sum + i;', explain: 'Add the current number to the total: 0+1 = 1, 1+2 = 3, 3+3 = 6, … up to 45+10 = 55.' },
    { code: 'console.log("1 + 2 + ... + " + n + " = " + sum);', explain: 'After the loop has finished, print the answer once: **55**.' },
    { code: 'let ways = 1;', explain: 'A **running product**. It must start at **1** — if it started at 0, every multiplication would give 0.' },
    { code: '  ways = ways * i;', explain: 'Multiply by each number in turn: 1, 2, 6, 24, 120. This is 5 factorial (5!).' },
    { code: 'console.log("5 friends can line up in " + ways + " different orders");', explain: 'The first friend has 5 choices of place, the next has 4, then 3, 2, 1. Multiplying them gives **120** different queues.' }
  ],
  mistakes: [
    {
      title: 'Starting a running product at 0',
      wrong: `let ways = 0;
for (let i = 1; i <= 5; i++) {
  ways = ways * i;
}
console.log(ways);`,
      right: `let ways = 1;
for (let i = 1; i <= 5; i++) {
  ways = ways * i;
}
console.log(ways);`,
      why: '0 × 1 = 0, 0 × 2 = 0 … the answer is stuck at **0** for ever. When multiplying, start at 1, because multiplying by 1 changes nothing.'
    },
    {
      title: 'Resetting the total inside the loop',
      wrong: `let sum = 0;
for (let i = 1; i <= 4; i++) {
  sum = 0;
  sum = sum + i;
}
console.log(sum);`,
      right: `let sum = 0;
for (let i = 1; i <= 4; i++) {
  sum = sum + i;
}
console.log(sum);`,
      why: 'The total is wiped back to 0 at the start of every turn, so it only remembers the **last** number and prints 4 instead of 10. Set the starting value once, **before** the loop.'
    },
    {
      title: 'Checking the "both" case last in a decide-each-turn game',
      wrong: `if (n % 3 === 0) {
  console.log("Clap");
} else if (n % 5 === 0) {
  console.log("Stomp");
} else if (n % 3 === 0 && n % 5 === 0) {
  console.log("ClapStomp");
}`,
      right: `if (n % 3 === 0 && n % 5 === 0) {
  console.log("ClapStomp");
} else if (n % 3 === 0) {
  console.log("Clap");
} else if (n % 5 === 0) {
  console.log("Stomp");
}`,
      why: 'For 15, the first check (`n % 3 === 0`) is already true, so it prints "Clap" and skips the rest — "ClapStomp" can never happen. In an `else if` chain only the **first** true branch runs, so put the most specific check first.'
    },
    {
      title: 'Starting a backwards loop at word.length',
      wrong: `let word = "star";
let backwards = "";
for (let i = word.length; i >= 0; i--) {
  backwards = backwards + word[i];
}
console.log(backwards);`,
      right: `let word = "star";
let backwards = "";
for (let i = word.length - 1; i >= 0; i--) {
  backwards = backwards + word[i];
}
console.log(backwards);`,
      why: 'Positions start at 0, so the last letter of a 4-letter word is at position **3**, not 4. `word[4]` does not exist and gives `undefined`, which gets joined in as text: `undefinedrats`. Start at `word.length - 1`.'
    }
  ],
  teacher: {
    overview: 'This is a problem-solving lesson. The goal is not new syntax but **choosing and combining** recipes: running total, running product, counter, string builder and decide-each-turn. The biggest "aha" is that the starting value matters (0 for adding/counting, 1 for multiplying, "" for text) and that the accumulator lives **outside** the loop. Encourage planning out loud before typing.',
    script: [
      'Say: "Today you are puzzle solvers. Every puzzle uses one of five recipes." Show the five recipe cards and read each one aloud.',
      'Unplugged: add 1 to 10 on paper together, writing the running total after each number (1, 3, 6, 10…). Ask: "What did you need to remember between each step?" (The total so far.) "What did it start at?" (0.)',
      'Run Puzzle 1 of the example. Then ask: "How would you add 1 to 100?" (Change `n`.) Run it (5050).',
      'Ask: "If I want to multiply instead, can I start at 0?" Let them try it and see 0. Then explain the lining-up story for 5! and run Puzzle 2.',
      'Do the reverse-a-word trace table on paper with "star". Ask them to predict what `word[4]` would be (undefined) and why we start at `length - 1`.',
      'Play the Clap/Stomp game out loud from 1 to 15 (clap for multiples of 3, stomp for multiples of 5, both for 15). Then write the code together, discussing why the "both" check must come first.',
      'Before each practice question, make them answer the five planning questions out loud (What repeats? What changes? What to remember? When to stop? What to print and where?).',
      'Practice and quiz. Challengers try the prime number hunter; explorers focus on the running total, counter and reverse questions.'
    ],
    questionsToAsk: [
      'Why does a running total start at 0 but a running product start at 1? (Adding 0 and multiplying by 1 change nothing; multiplying by 0 would wipe everything out.)',
      'Where must the accumulator variable be created? (Before the loop, so it keeps its value between turns.)',
      'To reverse "cat", which index do we start at? (2 — that is `length - 1`.)',
      'In the Clap/Stomp game, why must the "both" check come first? (In an `else if` chain only the first true branch runs; 15 would otherwise just say "Clap".)',
      'How can a loop decide that a number is prime? (Try dividing by every number from 2 up to just below it; if any divides exactly, it is not prime.)'
    ],
    watchFor: [
      'Creating the accumulator inside the loop, so it resets every turn.',
      'Starting a product at 0.',
      'Off-by-one errors in backwards loops (`length` instead of `length - 1`, or `> 0` instead of `>= 0`, which misses the first letter).',
      'Printing the answer inside the loop when only the final value was wanted.',
      'Checking the less specific condition first in an `else if` chain.'
    ],
    explorerTips: 'Do every puzzle on paper first with small numbers (sum to 5, 3!, reverse "cat") and a trace table. Stick to one recipe per question. Let them use `console.log` inside the loop to watch the accumulator change, then move it after the loop once it works.',
    challengerTips: 'Push them to plan in comments before coding. Give the prime number challenge and then ask: "Do we really need to test every divisor?" — introduce the square-root shortcut from the challenger section. Further ideas: palindromes, digit sums, and printing the first 10 square numbers that are also even.'
  },
  explorer: {
    analogy: 'Think of a **basketball scoreboard** and a **sticker chart**.\n\n- The **scoreboard** is a running total: it starts at **0**, and every basket adds points. Nobody resets it after each basket — that is why the variable lives *outside* the loop.\n- The **sticker chart** is a counter: you only add a sticker on the days you **did** practise your instrument. Other days, nothing changes.\n- **Reversing a word** is like taking beads off a string from the **end** and threading them onto a new string: s-t-a-r becomes r-a-t-s.'
  },
  challenger: {
    deeper: 'Checking if a number is prime by testing **every** divisor from 2 up to the number works, but it is slow for big numbers. There is a clever shortcut: you only need to test divisors `d` while `d * d <= n`. Why? Divisors come in **pairs** that multiply to `n` (for 91: 7 × 13). In every pair, one of the two is at most the square root of `n`, so if there is any pair at all, you will meet its smaller partner early. For 97 the slow way does 95 checks; the fast way does just 8. Thinking about how much work an algorithm does is called thinking about its **efficiency**.',
    code: `const n = 97;

let slowChecks = 0;
for (let d = 2; d < n; d++) {
  slowChecks++;
  if (n % d === 0) {
    break;
  }
}

let fastChecks = 0;
for (let d = 2; d * d <= n; d++) {
  fastChecks++;
  if (n % d === 0) {
    break;
  }
}

console.log("Slow way: " + slowChecks + " checks");
console.log("Fast way: " + fastChecks + " checks");`,
    output: `Slow way: 95 checks
Fast way: 8 checks`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'You want to multiply all the numbers from 1 to 6 together using a loop. What should the variable `result` start at?',
      options: ['0', '1', '6', '""'],
      answer: 1,
      hints: ['What happens if you multiply anything by 0?'],
      solution: 'Start at **1**. Multiplying by 1 changes nothing, so the first turn gives the right value. Starting at 0 would make every answer 0. (1 × 2 × 3 × 4 × 5 × 6 = 720.)'
    },
    {
      id: 'p2', type: 'predict',
      q: 'This adds up the even numbers from 2 to 10. What is printed?',
      code: `let total = 0;

for (let n = 2; n <= 10; n += 2) {
  total = total + n;
}

console.log(total);`,
      answer: '30',
      hints: ['Which numbers does `n` take? 2, 4, …', 'Add them up one at a time.'],
      solution: '`n` is 2, 4, 6, 8, 10. The running total goes 2 → 6 → 12 → 20 → **30**.'
    },
    {
      id: 'p3', type: 'code',
      q: '**Clap and Stomp!** Print the numbers 1 to 15, one per line, but:\n- for multiples of **both** 3 and 5, print `ClapStomp`\n- for other multiples of 3, print `Clap`\n- for other multiples of 5, print `Stomp`',
      starter: 'for (let n = 1; n <= 15; n++) {\n  // decide what to print for n\n}\n',
      solutionCode: `for (let n = 1; n <= 15; n++) {
  if (n % 3 === 0 && n % 5 === 0) {
    console.log("ClapStomp");
  } else if (n % 3 === 0) {
    console.log("Clap");
  } else if (n % 5 === 0) {
    console.log("Stomp");
  } else {
    console.log(n);
  }
}`,
      check: { output: '1\n2\nClap\n4\nStomp\nClap\n7\n8\nClap\nStomp\n11\nClap\n13\n14\nClapStomp' },
      hints: ['`n % 3 === 0` means "3 divides n exactly".', 'Use `&&` to check for both at once.', 'Put the "both" check **first** in your `if…else if` chain, and print `n` itself in the final `else`.'],
      solution: 'Inside the loop, an `if…else if…else` chain decides each number. The "both" case comes first, because 15 is also a multiple of 3 and would otherwise just print "Clap". Numbers that match nothing are printed as they are.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks to reverse the word "stressed". (The answer is a tasty surprise!)',
      code: `let word = "stressed";
let backwards = "";

for (let i = word.length - ___; i >= ___; i--) {
  backwards = backwards + word[i];
}

console.log(backwards);`,
      blanks: [['1'], ['0']],
      output: 'desserts',
      hints: ['The last letter of an 8-letter word is at position 7.', 'The first letter is at position 0 — and we want to include it.'],
      solution: 'Start at `word.length - 1` (position 7, the last letter) and keep going while `i >= 0` so the first letter is included. "stressed" backwards is **desserts**.'
    },
    {
      id: 'p5', type: 'error',
      q: 'Zara\'s program should reverse "moon" into "noom", but it prints `undefinednoom`. What is wrong?',
      code: `let word = "moon";
let backwards = "";

for (let i = word.length; i >= 0; i--) {
  backwards = backwards + word[i];
}

console.log(backwards);`,
      options: [
        'The loop should count up with `i++`.',
        '`backwards` should start as 0.',
        'The loop starts at `word.length` (4), but the last letter is at position 3. `word[4]` is `undefined`. It should start at `word.length - 1`.',
        'Strings cannot be read backwards.'
      ],
      answer: 2,
      solutionCode: `let word = "moon";
let backwards = "";

for (let i = word.length - 1; i >= 0; i--) {
  backwards = backwards + word[i];
}

console.log(backwards);`,
      output: 'noom',
      hints: ['What are the positions of the letters in "moon"?', 'What do you get if you ask for a position that does not exist?'],
      solution: 'Positions go 0 to 3. On the first turn `i` is 4 and `word[4]` is `undefined`, which gets joined as the text "undefined". Starting at `word.length - 1` fixes it: **noom**.'
    },
    {
      id: 'p6', type: 'predict',
      q: 'Trace the running product. What is printed?',
      code: `let result = 1;

for (let k = 4; k >= 1; k--) {
  result = result * k;
}

console.log(result);`,
      options: ['10', '24', '0', '16'],
      answer: 1,
      hints: ['result goes 1 × 4 = 4, then × 3 …'],
      solution: 'result: 1 × 4 = 4, × 3 = 12, × 2 = 24, × 1 = **24**. That is 4 factorial (4!). Counting down gives the same answer as counting up.'
    },
    {
      id: 'p7', type: 'tf',
      q: 'True or false: a counter that counts how many times something happens should usually start at 1.',
      answer: false,
      hints: ['Before the loop has looked at anything, how many matches have you found?'],
      solution: '**False.** Before the loop starts, nothing has been counted yet, so the counter starts at **0**. If nothing matches, the answer correctly stays 0.'
    },
    {
      id: 'p8', type: 'code',
      q: 'Count the vowels (a, e, i, o, u) in `"programming is fun"`. Print exactly: `Vowels: 5`',
      starter: 'let sentence = "programming is fun";\nlet vowels = 0;\n\n// loop here\n\nconsole.log("Vowels: " + vowels);\n',
      solutionCode: `let sentence = "programming is fun";
let vowels = 0;

for (let i = 0; i < sentence.length; i++) {
  let letter = sentence[i];
  if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
    vowels++;
  }
}

console.log("Vowels: " + vowels);`,
      check: { output: 'Vowels: 5' },
      hints: ['Loop through every position from 0 to `sentence.length - 1`.', 'Use `||` to check whether the letter is any one of the five vowels.', 'Only add 1 to `vowels` when it matches.'],
      solution: 'This is the **counter** recipe. "programming" has o, a, i (3), "is" has i (4), "fun" has u (5). The `if` with `||` only counts the letters that are vowels.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'Watch the running total grow. What is printed?',
      code: `let total = 0;

for (let i = 1; i <= 4; i++) {
  total = total + i;
  console.log("Added " + i + ", total is " + total);
}`,
      answer: 'Added 1, total is 1\nAdded 2, total is 3\nAdded 3, total is 6\nAdded 4, total is 10',
      hints: ['The `console.log` is **inside** the loop, so it prints every turn.', '0 + 1 = 1, 1 + 2 = 3, …'],
      solution: 'Each turn adds `i` and then prints: totals of 1, 3, 6 and 10. Because the print is inside the loop, we see every step.'
    },
    {
      id: 'p10', type: 'code', track: 'explorer',
      q: 'Count how many times the letter `s` appears in `"mississippi"`. Print exactly: `s appears 4 times`',
      starter: 'let word = "mississippi";\nlet count = 0;\n\nfor (let i = 0; i < word.length; i++) {\n  // if this letter is "s", add 1 to count\n}\n\nconsole.log("s appears " + count + " times");\n',
      solutionCode: `let word = "mississippi";
let count = 0;

for (let i = 0; i < word.length; i++) {
  if (word[i] === "s") {
    count++;
  }
}

console.log("s appears " + count + " times");`,
      check: { output: 's appears 4 times' },
      hints: ['The loop is already written. You only need an `if` inside it.', 'Compare `word[i]` with `"s"`, and if they match, `count++`.'],
      solution: 'm-i-**s**-**s**-i-**s**-**s**-i-p-p-i: the `if` adds 1 four times, so `count` is **4**.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Is **97** a prime number? Use a loop to try every divisor from 2 up to 96. If any divides 97 exactly, it is not prime. Use a flag and `break`. Print `97 is prime` or `97 is not prime` (your code should give the right answer if the number is changed to 91, too!).',
      starter: 'const number = 97;\nlet isPrime = true;\n\n// loop here\n\n// print the result here\n',
      solutionCode: `const number = 97;
let isPrime = true;

for (let d = 2; d < number; d++) {
  if (number % d === 0) {
    isPrime = false;
    break;
  }
}

if (isPrime) {
  console.log(number + " is prime");
} else {
  console.log(number + " is not prime");
}`,
      check: { output: '97 is prime' },
      hints: ['Loop `d` from 2 while `d < number`.', 'If `number % d === 0`, you found a divisor: set `isPrime = false;` and `break`.', 'After the loop, use `if (isPrime) … else …` to print.'],
      solution: 'The flag starts `true` ("prime until proven otherwise"). The loop tries every divisor; if one divides exactly, the flag becomes `false` and the search stops early. Nothing divides 97, so it prints **97 is prime**. For 91, the loop finds 7 (91 = 7 × 13) and prints "91 is not prime".'
    },
    {
      id: 'p12', type: 'predict', track: 'challenger',
      q: 'A palindrome reads the same forwards and backwards. What does this print?',
      code: `let word = "level";
let reversed = "";

for (let i = word.length - 1; i >= 0; i--) {
  reversed = reversed + word[i];
}

console.log(reversed === word);`,
      options: ['level', 'true', 'false', 'levellevel'],
      answer: 1,
      hints: ['What is "level" backwards?', '`===` compares two values and gives a boolean.'],
      solution: '"level" reversed is still "level", so `reversed === word` is `true`, and `console.log` prints the boolean **true**. Try "racecar" (true) and "rocket" (false).'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Prime number hunter.** Find **every** prime number from 2 to 30 and print them all on one line, exactly like this:\n`Primes: 2 3 5 7 11 13 17 19 23 29`',
    starter: 'let primes = "Primes:";\n\nfor (let n = 2; n <= 30; n++) {\n  // decide if n is prime (you will need another loop in here!)\n\n  // if it is, add " " + n onto primes\n}\n\nconsole.log(primes);\n',
    solutionCode: `let primes = "Primes:";

for (let n = 2; n <= 30; n++) {
  let isPrime = true;
  for (let d = 2; d < n; d++) {
    if (n % d === 0) {
      isPrime = false;
      break;
    }
  }
  if (isPrime) {
    primes = primes + " " + n;
  }
}

console.log(primes);`,
    check: { output: 'Primes: 2 3 5 7 11 13 17 19 23 29' },
    hints: [
      'The outer loop picks each number `n` from 2 to 30. The inner loop tests divisors `d` from 2 up to `n - 1`.',
      'Reset the flag for every new number: `let isPrime = true;` goes **inside** the outer loop, before the inner loop.',
      'Inside the inner loop: if `n % d === 0`, set the flag to `false` and `break` (this only leaves the inner loop).',
      'After the inner loop, if the flag is still `true`, add `" " + n` onto `primes`.'
    ],
    solution: 'This combines **nested loops**, a **flag**, **break** and a **string builder**. For each `n`, the flag starts `true`. The inner loop looks for any divisor; if it finds one, the flag becomes `false` and `break` leaves the **inner** loop only. If no divisor was found, `n` is prime and gets added to the line. Note that for `n` = 2 the inner loop never runs (`2 < 2` is false), so 2 is correctly counted as prime.'
  },
  quiz: [
    {
      q: 'What should a running total start at before the loop?',
      options: ['1', 'The last number', '0', 'An empty string'],
      answer: 2,
      hint: 'Before you have added anything, how much do you have?',
      explain: 'A running total starts at 0, because adding 0 changes nothing.'
    },
    {
      q: 'What does this print?',
      code: 'let x = 1;\nfor (let i = 1; i <= 3; i++) {\n  x = x * i;\n}\nconsole.log(x);',
      options: ['6', '0', '3', '9'],
      answer: 0,
      hint: '1 × 1, then × 2, then × 3.',
      explain: 'x goes 1 → 1 → 2 → 6. That is 3 factorial (3!).'
    },
    {
      q: 'Which loop goes through the letters of `word` **backwards**, including the first letter?',
      options: [
        'for (let i = word.length; i > 0; i--)',
        'for (let i = 0; i < word.length; i++)',
        'for (let i = word.length - 1; i > 0; i--)',
        'for (let i = word.length - 1; i >= 0; i--)'
      ],
      answer: 3,
      hint: 'The last letter is at `length - 1`, the first at 0.',
      explain: 'Start at the last position (`length - 1`) and keep going while `i >= 0` so position 0 is included. The others start too high, go forwards, or miss the first letter.'
    },
    {
      q: 'In the Clap/Stomp game, why must `n % 3 === 0 && n % 5 === 0` be checked **first**?',
      options: [
        'Because `&&` only works at the top of an if',
        'Because in an `else if` chain only the first true branch runs, so 15 would otherwise just say "Clap"',
        'Because the computer reads ifs from bottom to top',
        'It does not matter what order the checks go in'
      ],
      answer: 1,
      hint: 'What happens to 15 if `n % 3 === 0` is checked first?',
      explain: '15 is a multiple of 3, so a plain "multiple of 3" check would catch it first and the chain would stop there.'
    },
    {
      q: 'Where should the accumulator variable (like `let sum = 0;`) be created?',
      options: [
        'Inside the loop body',
        'After the loop',
        'Before the loop',
        'Inside the round brackets of the for'
      ],
      answer: 2,
      hint: 'It must keep its value from one turn to the next.',
      explain: 'Created before the loop, it is made once and keeps growing. Inside the loop it would be reset every turn.'
    }
  ],
  flashcards: [
    { front: 'Starting values for the recipes?', back: 'Running total: 0. Counter: 0. Running product: 1. String builder: "".' },
    { front: 'What is 5 factorial (5!)?', back: '5 × 4 × 3 × 2 × 1 = 120.' },
    { front: 'How do you loop through a string backwards?', back: '`for (let i = word.length - 1; i >= 0; i--)`' },
    { front: 'How can a loop test if a number is prime?', back: 'Try every divisor from 2 up to just below it; if any divides exactly (`n % d === 0`), it is not prime.' },
    { front: 'The five planning questions?', back: 'What repeats? What changes? What to remember (and its start value)? When to stop? What to print, and where?' }
  ],
  summary: [
    'Most loop puzzles use a few **recipes**: running total, running product, counter, string builder and decide-each-turn.',
    'Pick the right **starting value**: 0 for adding and counting, 1 for multiplying, `""` for building text.',
    'Create accumulators **before** the loop and print the answer **after** it.',
    'Loop backwards through a string from `length - 1` down to 0 to reverse it.',
    'In `if…else if` chains inside loops, check the **most specific** case first — and plan your algorithm before you code.'
  ]
});
