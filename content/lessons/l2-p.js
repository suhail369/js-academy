JSA.project({
  id: 'l2-p',
  title: 'Snack Shop Bill Calculator',
  emoji: '🍿',
  difficulty: 'Starter',
  story: 'Zara has opened the Snack Shack at the school fair, but her till is broken and the queue is getting longer! Your mission: write a program that works out a customer\'s bill, takes off a loyalty discount, works out the change, and prints a neat receipt — all in the console.',
  objective: 'Build a console program that stores snack prices and an order, calculates each line, the subtotal, a "1 coin off for every 5 snacks" discount, the total and the change, and prints a tidy receipt. It practises everything from Level 2: `const` and `let`, numbers and arithmetic, `Math.floor`, `++`, `toFixed()`, joining strings with `+`, type conversion with `Number()` and comments.',
  concepts: ['const and let', 'numbers and arithmetic operators', 'Math.floor()', 'the ++ operator', 'toFixed()', 'joining strings with +', 'Number() type conversion', 'comments'],
  requirements: [
    'Each snack price is stored in a `const`, and each quantity in a `let`.',
    'The customer changes their mind once, and the program updates a quantity with `++`.',
    'The program works out the cost of each line and the subtotal using arithmetic.',
    'The discount is 1 coin off for every **full** group of 5 snacks, worked out with `Math.floor` — no `if` statements.',
    'The amount paid starts as the text `"20"` and is converted with `Number()` before working out the change.',
    'The receipt shows every amount with 2 decimal places using `toFixed(2)`, and is built by joining strings with `+`.'
  ],
  steps: [
    {
      title: 'Step 1: Set up the price list',
      text: 'Prices do not change while the program runs, so store each one in a `const`. Prices are in coins: `1.25` means one and a quarter coins. Crisps cost 1.5, juice 1.25, a cookie 0.75 and popcorn 2.',
      code: `const crispsPrice = 1.5;
const juicePrice = 1.25;
const cookiePrice = 0.75;
const popcornPrice = 2;`
    },
    {
      title: 'Step 2: Store the discount rule',
      text: 'The shop gives 1 coin off for every full group of 5 snacks. These are rules that never change, so they are `const` too. Giving them names makes the maths later much easier to read.',
      code: `const groupSize = 5;
const coinsOffPerGroup = 1;`
    },
    {
      title: 'Step 3: Take the order',
      text: 'Sam orders 2 crisps, 3 juices, 4 cookies and 1 popcorn. Quantities can change, so use `let`. Then Sam remembers his sister wants a cookie too — use `++` to add one more.',
      code: `let crisps = 2;
let juices = 3;
let cookies = 4;
let popcorn = 1;

cookies++;`
    },
    {
      title: 'Step 4: Work out each line and the subtotal',
      text: 'Each line costs quantity × price. Add all the lines together to get the subtotal.',
      code: `const crispsCost = crisps * crispsPrice;
const juiceCost = juices * juicePrice;
const cookieCost = cookies * cookiePrice;
const popcornCost = popcorn * popcornPrice;
const subtotal = crispsCost + juiceCost + cookieCost + popcornCost;`
    },
    {
      title: 'Step 5: Work out the discount and the total',
      text: 'Count all the snacks. `Math.floor(totalItems / groupSize)` tells you how many **full** groups of 5 there are (11 snacks → 2 full groups). Multiply by the coins off per group. No `if` is needed — the maths does the deciding!',
      code: `const totalItems = crisps + juices + cookies + popcorn;
const discount = Math.floor(totalItems / groupSize) * coinsOffPerGroup;
const total = subtotal - discount;`
    },
    {
      title: 'Step 6: Take the payment and work out the change',
      text: 'The amount paid is typed into the till, so it arrives as the **string** `"20"`. Convert it with `Number()` before doing maths — otherwise you could get strange results.',
      code: `const paidText = "20";
const paid = Number(paidText);
const change = paid - total;`
    },
    {
      title: 'Step 7: Print the receipt',
      text: 'Build each line by joining strings with `+`. Use `toFixed(2)` on every money amount so it always shows two decimal places, like `3.00`. Use spaces inside the strings to line things up neatly.',
      code: `console.log("Crisps  x" + crisps + "   " + crispsCost.toFixed(2));
console.log("Subtotal: " + subtotal.toFixed(2));`
    }
  ],
  starter: {
    html: '',
    css: '',
    js: `// ===== Zara's Snack Shack: Bill Calculator =====

// STEP 1: Prices in coins (they never change, so use const)
const crispsPrice = 1.5;
// TODO: add juicePrice (1.25), cookiePrice (0.75) and popcornPrice (2)

// STEP 2: Discount rule: 1 coin off for every full group of 5 snacks
// TODO: const groupSize and const coinsOffPerGroup

// STEP 3: Sam's order (quantities can change, so use let)
let crisps = 2;
// TODO: juices = 3, cookies = 4, popcorn = 1

// TODO: Sam wants one more cookie. Use ++

// STEP 4: Cost of each line, then the subtotal
// TODO

// STEP 5: Count the snacks, work out the discount with Math.floor, then the total
// TODO

// STEP 6: The amount paid arrives as text from the till
const paidText = "20";
// TODO: convert paidText with Number(), then work out the change

// STEP 7: Print the receipt (use toFixed(2) for every amount)
console.log("==============================");
console.log("      ZARA'S SNACK SHACK");
console.log("==============================");
// TODO: print each line, then Items, Subtotal, Discount, TOTAL, Paid and Change
`
  },
  hints: [
    'Use `const` for anything that never changes (prices, the discount rule) and `let` for the quantities.',
    'Each line\'s cost is quantity × price, for example `crisps * crispsPrice`.',
    'For the discount, first add up all the quantities. Then `Math.floor(totalItems / 5)` tells you how many full groups of 5 there are.',
    'The paid amount `"20"` is a string. Convert it with `Number(paidText)` before subtracting.',
    '`toFixed(2)` gives back a string, so use it only when printing — do all the maths first.',
    'If your numbers look wrong, add a temporary `console.log` to check a value, and comment it out when you are done.'
  ],
  solution: {
    html: '',
    css: '',
    js: `// ===== Zara's Snack Shack: Bill Calculator =====

// Prices in coins (they never change, so they are const)
const crispsPrice = 1.5;
const juicePrice = 1.25;
const cookiePrice = 0.75;
const popcornPrice = 2;

// Discount rule: 1 coin off for every full group of 5 snacks
const groupSize = 5;
const coinsOffPerGroup = 1;

// Sam's order (quantities can change, so they are let)
let crisps = 2;
let juices = 3;
let cookies = 4;
let popcorn = 1;

// Sam remembers his little sister wants a cookie too
cookies++;

// Cost of each line, then the subtotal
const crispsCost = crisps * crispsPrice;
const juiceCost = juices * juicePrice;
const cookieCost = cookies * cookiePrice;
const popcornCost = popcorn * popcornPrice;
const subtotal = crispsCost + juiceCost + cookieCost + popcornCost;

// Discount worked out with arithmetic: no if needed!
const totalItems = crisps + juices + cookies + popcorn;
const discount = Math.floor(totalItems / groupSize) * coinsOffPerGroup;
const total = subtotal - discount;

// The amount paid is typed into the till, so it arrives as text
const paidText = "20";
const paid = Number(paidText);
const change = paid - total;

// Print the receipt (toFixed(2) for every amount)
console.log("==============================");
console.log("      ZARA'S SNACK SHACK");
console.log("==============================");
console.log("Crisps  x" + crisps + "   " + crispsCost.toFixed(2));
console.log("Juice   x" + juices + "   " + juiceCost.toFixed(2));
console.log("Cookies x" + cookies + "   " + cookieCost.toFixed(2));
console.log("Popcorn x" + popcorn + "   " + popcornCost.toFixed(2));
console.log("------------------------------");
console.log("Items:    " + totalItems);
console.log("Subtotal: " + subtotal.toFixed(2));
console.log("Discount: -" + discount.toFixed(2));
console.log("TOTAL:    " + total.toFixed(2));
console.log("Paid:     " + paid.toFixed(2));
console.log("Change:   " + change.toFixed(2));
console.log("==============================");
console.log("Thank you, come again!");`,
    output: `==============================
      ZARA'S SNACK SHACK
==============================
Crisps  x2   3.00
Juice   x3   3.75
Cookies x5   3.75
Popcorn x1   2.00
------------------------------
Items:    11
Subtotal: 12.50
Discount: -2.00
TOTAL:    10.50
Paid:     20.00
Change:   9.50
==============================
Thank you, come again!`
  },
  explanation: [
    {
      title: 'const for rules, let for the order',
      text: 'Prices and the discount rule never change while the program runs, so they are `const` — if a bug tried to change a price, JavaScript would stop it with an error. The quantities are `let` because customers change their minds, which is exactly what `cookies++` does (4 → 5).',
      code: `const cookiePrice = 0.75;
let cookies = 4;
cookies++;`
    },
    {
      title: 'Arithmetic builds the bill',
      text: 'Each line multiplies a quantity by a price: 2 × 1.5 = 3, 3 × 1.25 = 3.75, 5 × 0.75 = 3.75 and 1 × 2 = 2. Adding the four lines gives the subtotal: 12.5. Storing each line in its own well-named constant makes the receipt easy to print later.',
      code: `const juiceCost = juices * juicePrice;
const subtotal = crispsCost + juiceCost + cookieCost + popcornCost;`
    },
    {
      title: 'A discount without if',
      text: 'There are 11 snacks. 11 ÷ 5 = 2.2, and `Math.floor` rounds that down to **2** full groups of 5. Each group earns 1 coin off, so the discount is 2 and the total is 12.5 − 2 = 10.5. If Sam had bought only 4 snacks, `Math.floor(4 / 5)` would be 0 — no discount — and the maths handles that automatically, without any `if` statement.',
      code: `const discount = Math.floor(totalItems / groupSize) * coinsOffPerGroup;`
    },
    {
      title: 'Converting the payment',
      text: 'Tills and forms give you text. `Number("20")` converts it into the number 20 so that `paid - total` gives 9.5. (Here `-` would have converted it automatically, but if you ever used `+` with that text, you would get a joined string instead. Converting on purpose is always the safe habit.)',
      code: `const paid = Number(paidText);
const change = paid - total;`
    },
    {
      title: 'A neat receipt with + and toFixed(2)',
      text: 'Each receipt line is built by joining strings and values with `+`. `toFixed(2)` turns numbers like `3` and `9.5` into `"3.00"` and `"9.50"`, so every amount looks like a real receipt. Extra spaces inside the strings line the columns up.',
      code: `console.log("Change:   " + change.toFixed(2));`
    }
  ],
  mistakes: [
    {
      title: 'Using const for a quantity that changes',
      wrong: `const cookies = 4;
cookies++;`,
      right: `let cookies = 4;
cookies++;`,
      why: '`++` changes the value, so a `const` causes *TypeError: Assignment to constant variable.* Quantities change, so they need `let`.'
    },
    {
      title: 'Forgetting Math.floor in the discount',
      wrong: `const discount = totalItems / groupSize * coinsOffPerGroup; // 2.2`,
      right: `const discount = Math.floor(totalItems / groupSize) * coinsOffPerGroup; // 2`,
      why: 'Without `Math.floor`, 11 snacks would give 2.2 coins off — but the rule says 1 coin for every **full** group of 5. `Math.floor` throws away the part of a group that is not complete.'
    },
    {
      title: 'Adding the text payment with +',
      wrong: `const paidText = "20";
const tip = 1;
console.log(paidText + tip); // 201`,
      right: `const paid = Number("20");
const tip = 1;
console.log(paid + tip); // 21`,
      why: 'When one side of `+` is a string, `+` joins instead of adding. Always convert typed values with `Number()` before doing maths.'
    },
    {
      title: 'Using toFixed too early',
      wrong: `const subtotal = (crispsCost + juiceCost).toFixed(2);
const total = subtotal + cookieCost; // joins strings!`,
      right: `const subtotal = crispsCost + juiceCost;
const total = subtotal + cookieCost;
console.log(total.toFixed(2));`,
      why: '`toFixed` gives back a string, so any `+` after it joins text instead of adding. Do all the maths with real numbers first, and only use `toFixed(2)` when printing.'
    }
  ],
  teacher: {
    overview: 'This project pulls together the whole of Level 2 into one satisfying, realistic program. The key learning moments are (1) choosing `const` vs `let` deliberately, (2) using `Math.floor` to make a "decision" with pure arithmetic (a lovely bridge into Level 3\'s `if` statements), (3) converting typed text with `Number()`, and (4) using `toFixed(2)` only at the display stage. Expect it to take a full session; the Explorer path can stop after the subtotal and receipt.',
    script: [
      'Set the scene: "Zara\'s till is broken and the queue is huge! We are going to write the till program." Show the finished receipt output so they know the goal.',
      'Before coding, do the bill on paper together with a calculator: line costs, subtotal, number of snacks, discount, total, change. This gives them answers to check against.',
      'Step 1–3: let them type the prices and quantities. Ask for each one: "const or let? Why?"',
      'Step 4: line costs and subtotal. Add a temporary `console.log(subtotal);` to check it matches the paper answer (12.5), then comment it out — a real debugging habit.',
      'Step 5: the discount. Ask: "How many full groups of 5 are in 11?" Then show how `Math.floor(11 / 5)` gives the same answer. Change the cookies to 1 and see the discount drop — no `if` required.',
      'Step 6: the payment. Ask: "What type is `"20"`?" Show what happens if you use `+` with it, then convert with `Number()`.',
      'Step 7: build the receipt line by line. Encourage them to make it look good with spaces and lines of `=`.',
      'Finish by changing the order (more popcorn, fewer juices) and predicting the new receipt before running it.'
    ],
    questionsToAsk: [
      'Why are the prices `const` but the quantities `let`? (Prices are fixed; quantities change, e.g. with `cookies++`.)',
      'How many coins off would 14 snacks earn? (2 — `Math.floor(14 / 5)` is 2.)',
      'Why do we use `Number(paidText)`? (The till gives text; we need a real number for maths.)',
      'Why do we only use `toFixed(2)` when printing? (It gives back a string, so maths after it would join text.)',
      'How does the program decide whether to give a discount without an `if`? (`Math.floor` gives 0 groups when there are fewer than 5 snacks.)'
    ],
    watchFor: [
      'Using `toFixed` in the middle of calculations, causing joined strings like `"12.502"`.',
      'Forgetting `Math.floor` and getting fractional discounts.',
      'Spelling inconsistencies (`juice` vs `juices`) causing ReferenceErrors.',
      'Missing spaces in receipt strings, giving cramped lines like `Crisps  x23.00`.',
      'Trying to use `if` — praise the instinct, and point out that Level 3 is next.'
    ],
    explorerTips: 'Build it in milestones and celebrate each one: (1) prices and quantities printed; (2) line costs and subtotal; (3) a simple receipt. Add the discount and change only when the first three are solid. Doing the bill on paper first is especially valuable here.',
    challengerTips: 'Once the main project works, ask them to add the extensions: "snacks until your next discount" using `%`, a fifth snack, or splitting the change into 2-coin and 1-coin pieces. Ask them to explain why working in whole numbers (for example, hundredths of a coin) can avoid decimal surprises.'
  },
  explorer: {
    note: 'Start with just **two** snacks (crisps and juice). Store their prices with `const` and quantities with `let`, work out the subtotal, and print a short receipt with `toFixed(2)`. When that works, add the other snacks one at a time, then the discount, then the change.'
  },
  challenger: {
    note: 'Add a line that tells the customer how many more snacks they need for their next coin off: `groupSize - totalItems % groupSize` (with 11 snacks that is 4). Then split the change into coin pieces: how many 2-coin pieces (`Math.floor(change / 2)`) and what is left over (`change % 2`). Test your program with different orders and check every receipt by hand.'
  },
  extensions: [
    'Add a fifth snack (for example, a smoothie at 2.25 coins) to the price list, the order and the receipt.',
    'Print "Snacks until your next coin off:" using the `%` operator.',
    'Add a "bag charge" of 0.1 coins per 5 snacks (rounded up) using `Math.ceil`.',
    'Show how much the customer saved as a percentage of the subtotal, using `* 100` and `toFixed(1)`.',
    'Split the change into 2-coin pieces and 1-coin pieces with `Math.floor` and `%`, and show what is left over.'
  ],
  quiz: [
    {
      q: 'Why are the snack prices stored with `const`?',
      options: ['Because they are strings', 'Because they never change while the program runs', 'Because `const` is faster to type', 'Because `let` cannot store decimals'],
      answer: 1,
      hint: 'Think about the rule of thumb for const and let.',
      explain: 'Prices are fixed for the whole program, so `const` protects them from being changed by accident.'
    },
    {
      q: 'With 13 snacks, what is `Math.floor(13 / 5)`?',
      options: ['2.6', '3', '13', '2'],
      answer: 3,
      hint: 'How many **full** groups of 5 are in 13?',
      explain: '13 ÷ 5 = 2.6, and `Math.floor` rounds down to 2 full groups.'
    },
    {
      q: 'What would `"20" + 1` give?',
      options: ['"201"', '21', '19', 'NaN'],
      answer: 0,
      hint: 'One side of `+` is a string.',
      explain: 'Because `"20"` is a string, `+` joins: `"201"`. That is why we convert with `Number()` first.'
    },
    {
      q: 'What does `(9.5).toFixed(2)` give?',
      options: ['9.5', '"9.5"', '"9.50"', '10'],
      answer: 2,
      hint: 'Exactly two decimal places, and `toFixed` gives back text.',
      explain: '`toFixed(2)` shows exactly two decimal places, as a string: `"9.50"`.'
    },
    {
      q: 'After `let cookies = 4;` and `cookies++;`, how many cookies are there?',
      options: ['4', '5', '6', '8'],
      answer: 1,
      hint: '`++` adds exactly one.',
      explain: '`cookies++` adds 1, so 4 becomes 5.'
    }
  ],
  flashcards: [
    { front: 'How do you give 1 coin off for every full group of 5 snacks without `if`?', back: '`Math.floor(totalItems / 5) * 1`' },
    { front: 'Why convert the payment with `Number()`?', back: 'Typed values arrive as strings; `+` would join them instead of adding.' },
    { front: 'When should you use `toFixed(2)`?', back: 'Only when printing — it gives back a string, so do all the maths first.' }
  ],
  summary: [
    'Prices and rules are `const`; quantities that can change are `let`.',
    'Arithmetic builds the bill: line costs, subtotal, discount, total and change.',
    '`Math.floor` can make a "decision" with maths alone — counting only full groups.',
    'Typed values arrive as text, so convert them with `Number()` before doing maths.',
    'Build the receipt with `+` and show money with `toFixed(2)`, only at the end.'
  ],
  consoleOnly: true
});
