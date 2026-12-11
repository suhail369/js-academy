JSA.lesson({
  id: 'l6-2',
  title: 'Creating Arrays',
  objectives: [
    'Create arrays of strings, numbers and booleans — and arrays that mix types.',
    'Create an empty array ready to be filled later.',
    'Write long arrays neatly over several lines.',
    'Explain why arrays are usually made with `const`, and why their contents can still change.'
  ],
  explanation: [
    'You already know the recipe: square brackets, items inside, commas between them. In this lesson you will build lots of different arrays and learn the rules that keep them tidy.',
    'An array can hold **any type of value**: text (`["milk", "bread"]`), numbers (`[2, 1, 12]`) or booleans (`[true, false]`). It can even **mix** types: `["Amir", 12, true]` is allowed. Most of the time, though, a list holds one kind of thing — a list of foods, a list of scores — because that makes it much easier to work with later.',
    'An array can also be **empty**: `const basket = [];`. That is like a shopping basket before you have picked anything up. Empty arrays are really useful — you start with nothing and add items as the program runs (you will learn how in lesson 6.6). An empty array prints as `[]`.',
    'You can build an array from **variables and expressions** too. JavaScript works out each value first, then puts the answer in the list. So `[item, 3 + 4]` stores whatever is in `item` and the number `7`.',
    'Long arrays can be written over **several lines**, one item per line. JavaScript does not mind the line breaks — it only cares about the brackets and commas. This makes long lists much easier to read.',
    'Now the big question: **why `const`?** Remember from Level 2 that `const` means the variable can never be **re-assigned** — you cannot point the name at a different value. With an array, `const` glues the name to **this particular list**. You cannot swap it for a brand-new list, but you **can** change the items inside it. Think of a shopping list stuck to the fridge with a magnet: the magnet always holds the *same piece of paper*, but you can still cross things off and write new things on it.',
    'Because we nearly always want to keep the same list and just change what is inside, programmers make arrays with `const` by default. Use `let` only if you really need to replace the whole list with a different one.'
  ],
  keyTerms: [
    { term: 'empty array', meaning: 'An array with no items in it yet, written `[]`. It is ready to be filled later.' },
    { term: 'mixed array', meaning: 'An array that holds values of different types, like `["Amir", 12, true]`.' },
    { term: 'const array', meaning: 'An array stored in a `const` variable. The name always refers to the same list, but the items inside can still change.' },
    { term: 're-assign', meaning: 'To use `=` to put a completely new value into an existing variable. Not allowed for `const` variables.' }
  ],
  realLife: {
    emoji: '🛒',
    title: 'The shopping list on the fridge',
    text: 'At home there is a shopping list stuck to the fridge with a magnet. When the milk runs out, someone writes "milk" on it. When the bread is bought, someone crosses it off. The list changes all week — but it is **always the same piece of paper** under the same magnet. Nobody takes the paper away and sticks up a different one. That is exactly what a `const` array is: the name stays stuck to one list, and the items on that list can change.'
  },
  visual: [
    {
      type: 'cards',
      caption: 'Different kinds of arrays you can create',
      items: [
        { emoji: '🔤', title: 'Strings', text: '`["milk", "bread", "eggs"]`' },
        { emoji: '🔢', title: 'Numbers', text: '`[2, 1, 12]` — no quotes around numbers' },
        { emoji: '✅', title: 'Booleans', text: '`[true, false, false]`' },
        { emoji: '🎨', title: 'Mixed', text: '`["Amir", 12, true]` — allowed, but use with care' },
        { emoji: '🧺', title: 'Empty', text: '`[]` — nothing in it yet, ready to fill' }
      ]
    },
    {
      type: 'compare',
      caption: 'What const does — and does not — stop you doing with an array',
      columns: [
        {
          title: 'Allowed with const',
          emoji: '✅',
          points: [
            'Changing an item inside the list',
            'Adding new items to the list',
            'Removing items from the list'
          ]
        },
        {
          title: 'Not allowed with const',
          emoji: '⛔',
          points: [
            'Re-assigning the name to a brand-new array',
            'e.g. `basket = ["pears"];` after `const basket = [];`',
            'This causes: TypeError: Assignment to constant variable.'
          ]
        }
      ]
    }
  ],
  syntax: {
    code: 'const words = ["a", "b", "c"];        // strings\nconst nums = [1, 2, 3];               // numbers\nconst empty = [];                     // empty array\nconst longList = [\n  "first",\n  "second"\n];                                    // over several lines',
    notes: [
      'Any type of value can go in an array — even a mix of types.',
      '`[]` with nothing inside is an **empty array**.',
      'Variables and sums are worked out first: `[item, 2 + 3]` stores the value of `item` and `5`.',
      'Use `const` for arrays. The items can still change; only re-assigning the whole array is blocked.'
    ]
  },
  example: {
    title: 'Getting ready for the weekly shop',
    code: `const shoppingList = ["milk", "bread", "eggs", "bananas"];
const quantities = [2, 1, 12, 6];
const inTrolley = [true, false, false, true];
const mixedBag = ["Amir", 12, true];
const basket = [];

const partyShop = [
  "balloons",
  "candles",
  "paper plates"
];

console.log("Shopping list:", shoppingList);
console.log("How many:", quantities);
console.log("In the trolley?", inTrolley);
console.log("Mixed bag:", mixedBag);
console.log("Basket:", basket);
console.log("Party shop:", partyShop);`,
    output: `Shopping list: ["milk", "bread", "eggs", "bananas"]
How many: [2, 1, 12, 6]
In the trolley? [true, false, false, true]
Mixed bag: ["Amir", 12, true]
Basket: []
Party shop: ["balloons", "candles", "paper plates"]`
  },
  lineByLine: [
    { code: 'const shoppingList = ["milk", "bread", "eggs", "bananas"];', explain: 'An array of **strings**. Each item is text, so each one has quotes.' },
    { code: 'const quantities = [2, 1, 12, 6];', explain: 'An array of **numbers** — no quotes, so we could do maths with them later. Notice how the positions match the shopping list: 2 milk, 1 bread, 12 eggs, 6 bananas.' },
    { code: 'const inTrolley = [true, false, false, true];', explain: 'An array of **booleans**. `true` and `false` are special values, so they do not have quotes either.' },
    { code: 'const mixedBag = ["Amir", 12, true];', explain: 'A **mixed** array: text, a number and a boolean together. JavaScript allows it, but most lists are easier to use when every item is the same kind of thing.' },
    { code: 'const basket = [];', explain: 'An **empty** array. Nothing is in the basket yet, but the list exists and is ready to be filled.' },
    { code: 'const partyShop = [\n  "balloons",\n  ...\n];', explain: 'A longer array spread over several lines. JavaScript only cares about the brackets and commas, so the line breaks are fine — and much easier to read.' },
    { code: 'console.log("Basket:", basket);', explain: 'Printing an empty array shows just `[]` — a list with nothing inside.' }
  ],
  mistakes: [
    {
      title: 'Re-assigning a const array',
      wrong: `const basket = ["apples"];
basket = ["pears"];`,
      right: `const basket = ["apples"];
basket[0] = "pears";   // change the item inside (lesson 6.4)`,
      why: '`const` means the name `basket` must always refer to the **same** list, so `basket = [...]` gives *"TypeError: Assignment to constant variable."* You are still allowed to change the items **inside** the list. (If you truly need to swap in a whole new list, make it with `let` instead.)'
    },
    {
      title: 'Joining an array to text with +',
      wrong: `const list = ["tea", "jam"];
console.log("To buy: " + list);`,
      right: `const list = ["tea", "jam"];
console.log("To buy:", list);`,
      why: 'When you join an array to a string with `+`, JavaScript turns the array into text **without** the brackets, quotes or spaces, so you get `To buy: tea,jam`. Use a **comma** in `console.log` instead and you will see the real array: `To buy: ["tea", "jam"]`.'
    },
    {
      title: 'A double comma leaves a hole',
      wrong: `const snacks = ["crisps", , "grapes"];`,
      right: `const snacks = ["crisps", "grapes"];`,
      why: 'Two commas in a row with nothing between them makes an **empty slot** in the array. The list now has 3 spots, and the middle one holds nothing at all. This causes confusing bugs later — check your commas carefully.'
    }
  ],
  teacher: {
    overview: 'The aha: an array can hold **anything** (even nothing!), and `const` protects the **link between the name and the list**, not the items inside. If they can create string, number, boolean and empty arrays and explain the fridge-magnet idea, the lesson has worked.',
    script: [
      'Before the screen: stick a sheet of paper to a door or fridge with tape or a magnet. Write "shopping" above it. Say: "This is our `const shoppingList`."',
      'Write three items on the sheet. Cross one off and add another. Ask: "Is it still the same list?" (Yes.) Say: "That is allowed with `const`."',
      'Now try to swap the sheet for a new piece of paper. Stop yourself: "Not allowed! `const` means the magnet always holds THIS sheet." Write `basket = ["pears"];` and show the TypeError in the playground.',
      'Ask them to call out lists from their life: favourite games, ages of family members, which pets they have (true/false). Write each as an array on paper together, deciding whether quotes are needed.',
      'Show `const basket = [];`. Ask: "How many items?" (None.) "Why would we ever want an empty list?" (To fill it up later, like an empty shopping basket.)',
      'Run the example. Compare each line of code with its output, especially the quotes on strings and no quotes on numbers/booleans.',
      'Show the `"To buy: " + list` mistake and run it. Ask them to spot the difference from the comma version.',
      'Practice questions, then the quiz. Finish by asking: "In one sentence, what does const stop you doing with an array?"'
    ],
    questionsToAsk: [
      'Which items need quotes in an array? (Text/strings. Numbers and true/false do not.)',
      'What does `[]` mean? (An empty array — a list with nothing in it yet.)',
      'If an array is made with `const`, can you change the items inside? (Yes. You just cannot re-assign the name to a new array.)',
      'What does `console.log("List: " + ["a", "b"])` print? (List: a,b — no brackets or quotes.)'
    ],
    watchFor: [
      'Believing `const` makes the whole array frozen. Use the fridge-magnet sheet again: the paper changes, the magnet does not.',
      'Putting quotes around numbers (`["5", "10"]`) — these become text, and maths with them will go wrong later.',
      'Joining arrays to strings with `+` and being surprised by the missing brackets.'
    ],
    explorerTips: 'Stay hands-on: make each type of array on paper first, then type it. Use one type per array at first; only show the mixed array once they are comfortable. Keep the fridge-magnet prop visible while discussing `const`. Short, frequent runs in the playground.',
    challengerTips: 'Show that arrays can hold **other arrays** (nested arrays) and that `typeof []` says `"object"` — ask them to guess why before reading the deeper section. Ask them to build an array from variables and sums, predict the exact output, then check.'
  },
  explorer: {
    analogy: 'Think of a **pencil case**. You can make one with pens only, pencils only, or a jumble of pens, rubbers and a ruler — any mix works. A **brand-new** pencil case is empty, but it is still a pencil case, ready to be filled: that is `[]`.\n\nNow imagine your name is written on the pencil case in permanent marker. That is `const`: the name always belongs to **this** pencil case. You can take pens out and put new ones in whenever you like — you just cannot swap it for a different pencil case.'
  },
  challenger: {
    deeper: 'Arrays can hold **any** value — including other arrays! An array inside an array is called a **nested array**. It is like a supermarket with aisles, where each aisle is its own list of products.\n\nHere is a surprise: `typeof` an array says `"object"`, not `"array"`. That is because arrays are a special kind of **object** — you will meet objects properly in Level 7. To check whether something really is an array, use `Array.isArray(value)`, which gives `true` or `false`.\n\nYou may also see arrays made with `new Array()` in old code. Stick with `[]` — it is shorter, clearer and avoids some strange surprises.',
    code: `const aisles = [["milk", "cheese"], ["bread", "rolls"]];
console.log(aisles);
console.log(typeof aisles);
console.log(Array.isArray(aisles));
console.log(Array.isArray("milk"));`,
    output: `[["milk", "cheese"], ["bread", "rolls"]]
object
true
false`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line creates an **empty** array?',
      options: ['const list = "";', 'const list = 0;', 'const list = [];', 'const list = [""];'],
      answer: 2,
      hints: ['An array always uses square brackets.', 'Empty means there is nothing at all between the brackets.'],
      solution: '`const list = [];` is an empty array. `""` is an empty **string**, `0` is a number, and `[""]` is an array with **one** item (an empty string) in it.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print? Type the exact output.',
      code: `const info = ["Mei", 11, false];
console.log(info);`,
      answer: '["Mei", 11, false]',
      hints: ['Only the text item gets quotes when the array is printed.'],
      solution: 'It prints `["Mei", 11, false]`. This is a mixed array: the string keeps its double quotes, while the number and the boolean are shown without quotes.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: because `const shoppingList = ["milk"];` uses `const`, you can **never** change the items inside it.',
      answer: false,
      hints: ['Think about the shopping list stuck to the fridge.'],
      solution: '**False.** `const` only stops you **re-assigning** the name to a different array. The items inside a `const` array can still be changed, added and removed.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blank to make `toBuy` an empty array.',
      code: `const toBuy = ___;
console.log(toBuy);`,
      blanks: [['[]', '[ ]']],
      output: '[]',
      hints: ['It needs the array brackets, but nothing inside them.'],
      solution: '`const toBuy = [];` — an opening and closing square bracket with nothing between them. It prints `[]`.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Make an array called `lunchbox` holding `"sandwich"`, `"apple"` and `"juice"`, and an array called `amounts` holding the numbers `1`, `2` and `1`. Print them with the labels `"Lunchbox:"` and `"Amounts:"`.',
      starter: '// Make the two arrays\n\n\n// Print them with labels\n',
      solutionCode: `const lunchbox = ["sandwich", "apple", "juice"];
const amounts = [1, 2, 1];
console.log("Lunchbox:", lunchbox);
console.log("Amounts:", amounts);`,
      check: { output: 'Lunchbox: ["sandwich", "apple", "juice"]\nAmounts: [1, 2, 1]' },
      hints: ['Text items need quotes; numbers do not.', 'Use a comma between the label and the array in `console.log`.'],
      solution: 'Two `const` arrays — one of strings, one of numbers. Printing with a comma (`console.log("Amounts:", amounts);`) shows each array with its brackets.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code crashes with *"TypeError: Assignment to constant variable."* Why?',
      code: `const basket = ["apples"];
basket = ["pears"];
console.log(basket);`,
      options: [
        'Arrays cannot hold fruit names.',
        '`basket` is a `const`, so it cannot be re-assigned to a brand-new array. Use `let` if you need to replace the whole list.',
        'The array needs at least two items.',
        'You must write `const` again on line 2.'
      ],
      answer: 1,
      solutionCode: `let basket = ["apples"];
basket = ["pears"];
console.log(basket);`,
      output: '["pears"]',
      hints: ['Line 2 uses `=` to give `basket` a completely new list.', 'What does `const` promise about a variable?'],
      solution: 'A `const` variable can never be re-assigned. Line 2 tries to point `basket` at a new array, so JavaScript stops. If you genuinely need to replace the whole list, declare it with `let`. (If you only want to change an item, you can keep `const` — see lesson 6.4.)'
    },
    {
      id: 'p7', type: 'predict',
      q: 'What will this print?',
      code: `const list = ["tea", "jam"];
console.log("To buy: " + list);`,
      options: ['To buy: ["tea", "jam"]', 'To buy: tea,jam', 'To buy: tea, jam', 'An error'],
      answer: 1,
      hints: ['Look at the `+` sign. It joins the array to a piece of text.', 'When an array is turned into text, the brackets and quotes disappear.'],
      solution: 'It prints `To buy: tea,jam`. Using `+` turns the array into plain text: items separated by commas with no spaces, no brackets and no quotes. Use a comma in `console.log` to see the real array.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which array holds only **numbers**?',
      options: ['["1", "2", "3"]', '["one", "two", "three"]', '[true, false, true]', '[1, 2, 3]'],
      answer: 3,
      hints: ['Numbers do not have quotes around them.'],
      solution: '`[1, 2, 3]` holds numbers. `["1", "2", "3"]` *looks* like numbers, but the quotes make them **text**.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Make an empty array called `trolley` and print it.',
      starter: '// Make an empty trolley\n\n// Print it\n',
      solutionCode: `const trolley = [];
console.log(trolley);`,
      check: { output: '[]' },
      hints: ['An empty array is just two square brackets.'],
      solution: '`const trolley = [];` makes an empty array and `console.log(trolley);` prints `[]`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Each value is worked out **before** it goes into the array. What is printed?',
      code: `const fruit = "kiwi";
const total = 3 + 4;
const order = [fruit, total, fruit + "s", total > 5];
console.log(order);`,
      answer: '["kiwi", 7, "kiwis", true]',
      hints: ['`fruit` holds "kiwi" and `total` holds 7.', '`total > 5` is a comparison — what type of value does it give?'],
      solution: 'JavaScript works out each item first: `fruit` → `"kiwi"`, `total` → `7`, `fruit + "s"` → `"kiwis"`, and `total > 5` → `true`. So the array is `["kiwi", 7, "kiwis", true]`.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Explain the difference between **changing what is inside** a `const` array and **re-assigning** a `const` array. Which one is allowed?',
      hints: ['Think of the fridge magnet and the piece of paper.'],
      solution: 'Changing what is inside (editing, adding or removing items) is **allowed** — the name still refers to the same list. Re-assigning means using `=` to point the name at a **brand-new** array (e.g. `basket = ["pears"];`), and that is **not allowed** for `const`: it causes a TypeError. The magnet (the name) always holds the same sheet (the array), but you can write on the sheet.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Picnic planner.**\n\n1. Make `food` holding `"sandwiches"`, `"grapes"`, `"crisps"`, `"lemonade"` — write it over **several lines**.\n2. Make `portions` holding `8`, `3`, `4`, `2`.\n3. Make an empty array called `packed`.\n4. Make `let host = "Kofi";` and `let guests = 6;`, then an array `details` holding `host`, `guests` and the result of `guests > 4` — built from the variables, not typed by hand.\n\nPrint all four arrays with the labels `"Food:"`, `"Portions:"`, `"Packed:"` and `"Details:"`.',
    starter: '// 1. food (over several lines)\n\n// 2. portions\n\n// 3. packed (empty)\n\n// 4. host, guests and details\n\n// Print all four with labels\n',
    solutionCode: `const food = [
  "sandwiches",
  "grapes",
  "crisps",
  "lemonade"
];
const portions = [8, 3, 4, 2];
const packed = [];

let host = "Kofi";
let guests = 6;
const details = [host, guests, guests > 4];

console.log("Food:", food);
console.log("Portions:", portions);
console.log("Packed:", packed);
console.log("Details:", details);`,
    check: { output: 'Food: ["sandwiches", "grapes", "crisps", "lemonade"]\nPortions: [8, 3, 4, 2]\nPacked: []\nDetails: ["Kofi", 6, true]' },
    hints: [
      'For the multi-line array, put each item on its own line with a comma after every item except the last.',
      'An empty array is `[]`.',
      'For `details`, write the variable names inside the brackets: `[host, guests, guests > 4]`. JavaScript fills in their values.'
    ],
    solution: 'The multi-line `food` array prints exactly like a one-line array — line breaks do not matter. `packed` prints as `[]`. In `details`, JavaScript works out each value first: `host` is `"Kofi"`, `guests` is `6`, and `guests > 4` is `true`, giving `["Kofi", 6, true]`.'
  },
  quiz: [
    {
      q: 'Which of these is an empty array?',
      options: ['[]', '""', '0', 'null'],
      answer: 0,
      hint: 'Look for the array brackets.',
      explain: '`[]` is an array with nothing in it. `""` is an empty string, and `0` and `null` are not arrays at all.'
    },
    {
      q: 'Is `["Zara", 12, true]` a valid array?',
      options: ['No — arrays can only hold one type of value', 'Yes — arrays can hold a mix of types', 'No — the number needs quotes', 'Only if it is made with let'],
      answer: 1,
      hint: 'JavaScript is quite relaxed about what goes into a list.',
      explain: 'Arrays can hold mixed types. It is allowed, although lists of one type are usually easier to work with.'
    },
    {
      q: 'You write `const list = ["a", "b"];`. What does `const` stop you from doing?',
      options: ['Changing an item inside the list', 'Adding a new item to the list', 'Re-assigning `list` to a brand-new array', 'Printing the list'],
      answer: 2,
      hint: 'Remember the fridge magnet: what can never be swapped?',
      explain: '`const` blocks re-assigning the name with `=`. Changing, adding and removing items inside the array are all still allowed.'
    },
    {
      q: 'What does this print?',
      code: 'const bag = ["pen", "ruler"];\nconsole.log("Bag: " + bag);',
      options: ['Bag: ["pen", "ruler"]', 'Bag: pen ruler', 'An error', 'Bag: pen,ruler'],
      answer: 3,
      hint: 'Joining with `+` turns the array into plain text.',
      explain: 'With `+`, the array becomes the text `pen,ruler` — no brackets, quotes or spaces.'
    },
    {
      q: 'What does this print?',
      code: 'const nums = [3 + 2, 10 - 1];\nconsole.log(nums);',
      options: ['["3 + 2", "10 - 1"]', '[5, 9]', '[3 + 2, 10 - 1]', '14'],
      answer: 1,
      hint: 'Each sum is worked out before it goes into the list.',
      explain: 'JavaScript calculates `3 + 2` (5) and `10 - 1` (9) first, so the array is `[5, 9]`.'
    }
  ],
  flashcards: [
    { front: 'How do you write an empty array?', back: '`[]` — square brackets with nothing inside.' },
    { front: 'Can one array hold different types of values?', back: 'Yes, e.g. `["Amir", 12, true]` — but one type per list is usually easier to work with.' },
    { front: 'Can you change the items inside a `const` array?', back: 'Yes. `const` only stops you re-assigning the name to a new array.' },
    { front: 'What does `console.log("List: " + ["a", "b"])` print?', back: '`List: a,b` — use a comma instead of `+` to see the real array.' }
  ],
  summary: [
    'Arrays can hold strings, numbers, booleans — or a mix — and `[]` is an **empty array**.',
    'Values are worked out first: `[item, 2 + 3]` stores the value of `item` and `5`.',
    'Long arrays can be written over several lines; only the brackets and commas matter.',
    'Make arrays with **`const`**: the name always refers to the same list, but the items inside can still change.',
    'Print arrays with a comma (`console.log("List:", list)`), not `+`, to see the brackets and quotes.'
  ]
});
