JSA.lesson({
  id: 'l6-9',
  title: 'Basic Array Methods',
  objectives: [
    'Search an array with `includes()` and `indexOf()` (and know that `-1` means "not found").',
    'Turn an array into neat text with `join()`.',
    'Copy part of an array with `slice()` and combine arrays with `concat()` — without changing the originals.',
    'Reverse and sort arrays, and run a function for every item with `forEach()`.',
    'Say which methods change the original array and which give back something new.'
  ],
  explanation: [
    'You already know four array methods: `push`, `pop`, `shift` and `unshift`. Arrays have lots more built in — ready-made tools that save you writing loops yourself. Here are the most useful ones.',
    '**Searching.** `foods.includes("tacos")` asks "is it in the list?" and gives back `true` or `false`. `foods.indexOf("curry")` asks "**where** is it?" and gives back its index — or **`-1`** if it is not there at all. (Why -1? Because 0 is a real index — the first item — so JavaScript needs a number that can never be a real position.) Both are **case-sensitive**: `"Pizza"` and `"pizza"` are different.',
    '**`join(separator)`** turns the whole array into one string, putting the separator between the items: `["pizza", "tacos"].join(", ")` gives `"pizza, tacos"`. Perfect for printing a list neatly. With no separator, it uses a comma with no space.',
    '**`slice(start, end)`** copies part of the array into a **new** array. It starts at index `start` and stops **just before** `end` — the end item is *not* included. `slice(2)` copies from index 2 to the end, and `slice()` with nothing copies the whole array. The original array is **not changed**.',
    '**`concat(otherArray)`** joins two arrays together into a **new**, longer array. Again, neither original is changed.',
    '**`reverse()`** flips the order of the items, and **`sort()`** puts strings into alphabetical order. Watch out: both of these **change the original array** (just like `push` and `pop`). If you want to keep the original order, sort or reverse a copy: `foods.slice().sort()`.',
    '**`forEach()`** is something new: you give it a **function**, and it runs that function once for **every item**, passing the item in. `foods.forEach((food) => { console.log(food); });` does the same job as a `for...of` loop. Handing a function to another function like this is called a **callback** — you will learn all about callbacks in Level 9. For now, think of it as "here are the instructions — do them for each item".'
  ],
  keyTerms: [
    { term: 'includes()', meaning: 'Returns `true` if the array contains the value, otherwise `false`.' },
    { term: 'indexOf()', meaning: 'Returns the index of the first matching item, or `-1` if it is not found.' },
    { term: 'join()', meaning: 'Joins all the items into one string, with a separator of your choice between them.' },
    { term: 'slice()', meaning: 'Copies part of an array (from start up to, but not including, end) into a new array. The original is unchanged.' },
    { term: 'concat()', meaning: 'Joins arrays together into a new array. The originals are unchanged.' },
    { term: 'reverse() / sort()', meaning: 'Flip the order / sort alphabetically. Both change the original array.' },
    { term: 'forEach()', meaning: 'Runs a function once for each item in the array, passing the item in.' },
    { term: 'mutate', meaning: 'To change the original array. `push`, `pop`, `shift`, `unshift`, `reverse` and `sort` all mutate.' }
  ],
  realLife: {
    emoji: '🧰',
    title: 'A Swiss Army knife for lists',
    text: 'Imagine you have a list of your favourite foods written on a card. A friend asks "Do you like tacos?" — you scan the card (`includes`). "Where is curry on your list?" — you point at it (`indexOf`). "Read me your top three" — you copy the first three onto a new card (`slice`). "Put our lists together for the party" — you staple your card to theirs (`concat`). "Read them out with commas" — that is `join`. Array methods are a whole toolkit for jobs like these, already built into JavaScript.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Which methods change the original array?',
      headers: ['Method', 'What it does', 'Changes the original?', 'Gives back'],
      rows: [
        ['includes(x)', 'Is x in the list?', 'No', 'true / false'],
        ['indexOf(x)', 'Where is x?', 'No', 'An index, or -1'],
        ['join(sep)', 'Turn the list into text', 'No', 'A string'],
        ['slice(start, end)', 'Copy part of the list', 'No', 'A new array'],
        ['concat(other)', 'Stick two lists together', 'No', 'A new array'],
        ['reverse()', 'Flip the order', 'Yes!', 'The same (now reversed) array'],
        ['sort()', 'Alphabetical order', 'Yes!', 'The same (now sorted) array'],
        ['forEach(fn)', 'Run fn for every item', 'No (unless fn changes it)', 'undefined']
      ]
    },
    {
      type: 'array',
      caption: 'favourites.slice(1, 3) copies index 1 and index 2 — it stops just BEFORE index 3. Result: ["noodles", "tacos"].',
      name: 'favourites',
      items: ['"pizza"', '"noodles"', '"tacos"', '"curry"', '"sushi"'],
      highlight: 1
    }
  ],
  syntax: {
    code: 'list.includes(item)        // true or false\nlist.indexOf(item)         // index, or -1\nlist.join(", ")            // "a, b, c"\nlist.slice(start, end)     // new array, end not included\nlist.concat(otherList)     // new, combined array\nlist.reverse()             // flips list itself\nlist.sort()                // sorts list itself (strings A–Z)\nlist.forEach((item, index) => {\n  // runs once per item\n});',
    notes: [
      '`indexOf` gives `-1` when the item is missing — `0` means it is the **first** item!',
      '`slice`, `concat` and `join` give you something **new**; the original is untouched.',
      '`reverse` and `sort` **change** the original. Use `list.slice().sort()` to sort a copy.',
      '`forEach` can also pass the index as a second parameter: `(item, index) => { ... }`.'
    ]
  },
  example: {
    title: 'My favourite foods',
    code: `const favourites = ["pizza", "noodles", "tacos", "curry", "sushi"];

console.log("Tacos?", favourites.includes("tacos"));
console.log("Broccoli?", favourites.includes("broccoli"));
console.log("Curry is at index", favourites.indexOf("curry"));
console.log("Broccoli is at index", favourites.indexOf("broccoli"));

console.log(favourites.join(", "));

const topThree = favourites.slice(0, 3);
console.log("Top three:", topThree);
console.log("Still all five:", favourites);

const desserts = ["ice cream", "brownies"];
const menu = favourites.concat(desserts);
console.log("Menu:", menu);

favourites.forEach((food) => {
  console.log("Yum, " + food + "!");
});

favourites.reverse();
console.log("Reversed:", favourites);

favourites.sort();
console.log("Sorted:", favourites);`,
    output: `Tacos? true
Broccoli? false
Curry is at index 3
Broccoli is at index -1
pizza, noodles, tacos, curry, sushi
Top three: ["pizza", "noodles", "tacos"]
Still all five: ["pizza", "noodles", "tacos", "curry", "sushi"]
Menu: ["pizza", "noodles", "tacos", "curry", "sushi", "ice cream", "brownies"]
Yum, pizza!
Yum, noodles!
Yum, tacos!
Yum, curry!
Yum, sushi!
Reversed: ["sushi", "curry", "tacos", "noodles", "pizza"]
Sorted: ["curry", "noodles", "pizza", "sushi", "tacos"]`
  },
  lineByLine: [
    { code: 'favourites.includes("tacos")', explain: 'Searches the list and answers with a boolean: `true`, tacos are there.' },
    { code: 'favourites.indexOf("broccoli")', explain: 'Broccoli is not in the list, so `indexOf` gives `-1` — its way of saying "not found".' },
    { code: 'favourites.join(", ")', explain: 'Glues the items into one string with `", "` between them. No brackets, no quotes — just neat text.' },
    { code: 'const topThree = favourites.slice(0, 3);', explain: 'Copies indexes 0, 1 and 2 (it stops **before** 3) into a new array. The next line proves `favourites` still has all five.' },
    { code: 'const menu = favourites.concat(desserts);', explain: 'Makes a new, longer array: all of `favourites` followed by all of `desserts`. Both originals are unchanged.' },
    { code: 'favourites.forEach((food) => { ... });', explain: 'We hand `forEach` an arrow function. It calls that function five times, once per item, with `food` set to each item in turn.' },
    { code: 'favourites.reverse();', explain: 'Flips the order of the **original** array. No `=` needed — the array itself changes.' },
    { code: 'favourites.sort();', explain: 'Sorts the **original** array into alphabetical order: curry, noodles, pizza, sushi, tacos.' }
  ],
  mistakes: [
    {
      title: 'Using indexOf as a yes/no question',
      wrong: `const foods = ["pizza", "chips"];
if (foods.indexOf("pizza")) {
  console.log("Pizza!");
}`,
      right: `const foods = ["pizza", "chips"];
if (foods.includes("pizza")) {
  console.log("Pizza!");
}`,
      why: 'Pizza is at index **0**, and 0 is **falsy** (remember Level 3), so the `if` thinks the answer is "no"! And a missing item gives -1, which is *truthy*. Use `includes` for yes/no questions. (Or write `foods.indexOf("pizza") !== -1`.)'
    },
    {
      title: 'Thinking reverse() or sort() makes a copy',
      wrong: `const order = ["starter", "main", "dessert"];
const backwards = order.reverse();
console.log(order);   // ["dessert", "main", "starter"]`,
      right: `const order = ["starter", "main", "dessert"];
const backwards = order.slice().reverse();
console.log(order);   // ["starter", "main", "dessert"]`,
      why: '`reverse` and `sort` change the **original** array (and `backwards` is just another name for that same array). If you want to keep the original, make a copy first with `slice()` and reverse the copy.'
    },
    {
      title: 'Sorting numbers with plain sort()',
      wrong: `const scores = [10, 9, 100, 1];
scores.sort();
console.log(scores);   // [1, 10, 100, 9]`,
      right: `const scores = [10, 9, 100, 1];
scores.sort((a, b) => a - b);
console.log(scores);   // [1, 9, 10, 100]`,
      why: 'Plain `sort()` compares items **as text**, character by character — and as text, "10" comes before "9" because "1" comes before "9". To sort numbers properly, give `sort` a compare function: `(a, b) => a - b`. (See the deeper section.)'
    },
    {
      title: 'Forgetting that searching is case-sensitive',
      wrong: `const foods = ["pizza", "curry"];
console.log(foods.includes("Pizza"));   // false`,
      right: `const foods = ["pizza", "curry"];
console.log(foods.includes("pizza"));   // true`,
      why: 'To JavaScript, `"Pizza"` and `"pizza"` are different strings. Keep your list in one style (for example all lowercase) and search with the same style — `toLowerCase()` from Level 2 can help.'
    }
  ],
  teacher: {
    overview: 'Lots of methods, one big idea: **some methods ask questions or make something new, and some change the original**. Do not aim for memorising every detail — aim for knowing the methods exist, what they return, and whether they mutate. `forEach` is their first taste of passing a function to a function; keep it light, callbacks are taught properly in Level 9.',
    script: [
      'Before the screen: write five favourite foods on cards in a row (pizza, noodles, tacos, curry, sushi). Put index numbers under them.',
      'Ask "includes tacos?" — they answer true/false. Ask "indexOf curry?" — they point and say 3. Ask "indexOf broccoli?" Say: "Not there — JavaScript says -1, because 0 is already a real position."',
      'Do `slice(1, 3)`: let a student copy cards 1 and 2 onto fresh paper. Stress "stops BEFORE 3", and that the original row is untouched.',
      'Do `concat`: put a second short row of dessert cards after the first and copy them all onto a new strip. Then `join(", ")`: read them aloud with "comma" between each.',
      'Now `reverse` the original row of cards physically. Ask: "Did we make a copy?" (No — the original changed.) Same for `sort`.',
      'Run the example. Build the "changes the original?" table on paper together as you go.',
      'Introduce `forEach`: "We give it a little machine (a function), and it feeds every item through the machine." Compare it side by side with a `for...of` loop that does the same job.',
      'Show the `indexOf` in an `if` bug and the number-sort bug. Practice questions and quiz.'
    ],
    questionsToAsk: [
      'What does `indexOf` give if the item is missing? (-1.) Why not 0? (0 is the index of the first item.)',
      'Which is better for "is it in the list?" — `includes` or `indexOf`? (`includes`.)',
      'Does `slice` change the original array? (No.) Does `reverse`? (Yes.)',
      'In `slice(1, 4)`, which indexes are copied? (1, 2 and 3 — not 4.)',
      'What does `forEach` do with the function you give it? (Runs it once for each item.)'
    ],
    watchFor: [
      'Using `indexOf(...)` directly in an `if` and being caught out by index 0.',
      'Expecting `slice(1, 3)` to include index 3.',
      'Expecting `reverse`/`sort` to leave the original alone.',
      'Sorting numbers with plain `sort()`.',
      'Confusing `slice` with `splice` (a different method they may find online).'
    ],
    explorerTips: 'Teach the methods in small groups over two sessions: (1) includes, indexOf, join; (2) slice, concat, reverse, sort, forEach. Use the cards for every method before coding it. Keep a printed "changes the original?" table on the desk. Skip number sorting with compare functions.',
    challengerTips: 'Explain the sort compare function (deeper section) and ask them to sort high scores from biggest to smallest. Ask them to remove an item from the middle of an array using `indexOf`, `slice` and `concat` (challenger practice). Let them use `forEach` with the index parameter to number a list.'
  },
  explorer: {
    analogy: 'Think of the methods as **helpers in a kitchen**, each with one job:\n\n- **includes** — the checker: "Yes, we have tacos!" or "No, we don\'t."\n- **indexOf** — the pointer: "Curry is in spot 3." (Says -1 if it is not there.)\n- **join** — the announcer: reads the whole menu out in one sentence.\n- **slice** — the photocopier: copies part of the menu onto new paper.\n- **concat** — the stapler: staples two menus into one new menu.\n- **reverse / sort** — the re-arrangers: they move the items on the **real** menu.\n- **forEach** — the waiter: takes the same instructions to every table, one by one.'
  },
  challenger: {
    deeper: '`sort` can take a **compare function** that decides the order of any two items, `a` and `b`. If the function returns a **negative** number, `a` goes first; **positive**, `b` goes first; **zero**, they stay as they are. So `(a, b) => a - b` sorts numbers smallest to biggest, and `(a, b) => b - a` sorts biggest to smallest.\n\nWithout a compare function, `sort` compares everything as text, using each character\'s code — so capital letters come before lowercase ones ("Leo" before "amir"), and "100" comes before "9".\n\nNotice the pattern here: `sort` and `forEach` both take a **function as an argument**. That is called a **callback**, and it is one of the most powerful ideas in JavaScript. Level 9 is full of them.',
    code: `const scores = [40, 100, 9, 25];
console.log(scores.slice().sort());
console.log(scores.slice().sort((a, b) => a - b));
console.log(scores.slice().sort((a, b) => b - a));
console.log(scores);

const names = ["zara", "Leo", "amir"];
console.log(names.sort());`,
    output: `[100, 25, 40, 9]
[9, 25, 40, 100]
[100, 40, 25, 9]
[40, 100, 9, 25]
["Leo", "amir", "zara"]`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What does `indexOf()` return when the item is **not** in the array?',
      options: ['0', 'undefined', '-1', 'false'],
      answer: 2,
      hints: ['It must be a number that can never be a real index.'],
      solution: '`-1`. It cannot be 0, because 0 is the index of the first item. `false` is what `includes` would give.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print? Type the exact output.',
      code: `const lunch = ["soup", "salad", "pasta"];
console.log(lunch.includes("salad"));
console.log(lunch.includes("Salad"));`,
      answer: 'true\nfalse',
      hints: ['Look very closely at the capital letter on the second line.'],
      solution: '"salad" is in the list, so the first line is `true`. "Salad" with a capital S is a **different** string, so the second line is `false`.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this print?',
      code: `const fruit = ["apple", "pear", "plum"];
console.log(fruit.join(" + "));
console.log(fruit.join(""));`,
      answer: 'apple + pear + plum\napplepearplum',
      hints: ['The separator goes **between** items, not at the ends.', 'An empty string as the separator means nothing goes between them.'],
      solution: '`join(" + ")` puts " + " between each item: `apple + pear + plum`. `join("")` puts nothing between them: `applepearplum`.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'What will this print?',
      code: `const snacks = ["crisps", "nuts", "grapes", "toast", "yoghurt"];
const middle = snacks.slice(1, 4);
console.log(middle);
console.log(snacks.length);`,
      options: [
        '["nuts", "grapes", "toast"]\n5',
        '["nuts", "grapes", "toast", "yoghurt"]\n5',
        '["crisps", "nuts", "grapes", "toast"]\n4',
        '["nuts", "grapes", "toast"]\n2'
      ],
      answer: 0,
      hints: ['`slice(1, 4)` starts at index 1 and stops just **before** index 4.', 'Does `slice` change the original array?'],
      solution: '`slice(1, 4)` copies indexes 1, 2 and 3: `["nuts", "grapes", "toast"]`. `slice` does not change the original, so `snacks.length` is still **5**.'
    },
    {
      id: 'p5', type: 'tf',
      q: 'True or false: `reverse()` gives back a reversed **copy** and leaves the original array unchanged.',
      answer: false,
      hints: ['Check the "changes the original?" table.'],
      solution: '**False.** `reverse()` flips the **original** array. To keep the original, reverse a copy: `list.slice().reverse()`.'
    },
    {
      id: 'p6', type: 'fill',
      q: 'Fill in the two method names: combine the arrays, then turn the result into one sentence.',
      code: `const breakfast = ["toast", "eggs"];
const lunch = ["wrap", "fruit"];
const allFood = breakfast.___(lunch);
console.log(allFood.___(" then "));`,
      blanks: [['concat'], ['join']],
      output: 'toast then eggs then wrap then fruit',
      hints: ['One method sticks two arrays together. The other turns an array into a string.'],
      solution: '`concat` makes `["toast", "eggs", "wrap", "fruit"]`, and `join(" then ")` turns it into `toast then eggs then wrap then fruit`.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Use `forEach` with an arrow function to print `"I love "` followed by each treat (one line per treat).',
      starter: 'const treats = ["cake", "cookies", "jelly"];\n\n// Use forEach here\n',
      solutionCode: `const treats = ["cake", "cookies", "jelly"];
treats.forEach((treat) => {
  console.log("I love " + treat);
});`,
      check: { output: 'I love cake\nI love cookies\nI love jelly' },
      hints: ['Start with `treats.forEach((treat) => {`', 'Inside the arrow function, print `"I love " + treat`. Close with `});`'],
      solution: '`forEach` calls your arrow function once for each item, with `treat` set to "cake", then "cookies", then "jelly". Each call prints one line.'
    },
    {
      id: 'p8', type: 'error',
      q: 'Pizza **is** on the list, but this prints `No pizza...`. Why?',
      code: `const foods = ["pizza", "chips"];
if (foods.indexOf("pizza")) {
  console.log("Pizza is on the list!");
} else {
  console.log("No pizza...");
}`,
      options: [
        '`indexOf` only works on numbers.',
        'Pizza is at index 0, and 0 is falsy, so the `if` fails. Use `includes("pizza")` for a yes/no question.',
        'The array needs to be sorted first.',
        '`indexOf` needs two arguments.'
      ],
      answer: 1,
      solutionCode: `const foods = ["pizza", "chips"];
if (foods.includes("pizza")) {
  console.log("Pizza is on the list!");
} else {
  console.log("No pizza...");
}`,
      output: 'Pizza is on the list!',
      hints: ['What number does `foods.indexOf("pizza")` give?', 'Is that number truthy or falsy?'],
      solution: '`indexOf("pizza")` is **0** (the first index), and 0 counts as false in an `if`. `includes` gives a real `true`/`false`, so it is the right tool for "is it in the list?".'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'Which method answers the question "Is `"sushi"` in my list?" with `true` or `false`?',
      options: ['join()', 'slice()', 'reverse()', 'includes()'],
      answer: 3,
      hints: ['Its name sounds like "is it included?"'],
      solution: '`includes("sushi")` returns `true` if sushi is in the list and `false` if it is not.'
    },
    {
      id: 'p10', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const colours = ["red", "blue", "green"];
colours.reverse();
console.log(colours);`,
      options: ['["red", "blue", "green"]', '["green", "blue", "red"]', '["blue", "green", "red"]', 'undefined'],
      answer: 1,
      hints: ['`reverse` flips the order of the original array.'],
      solution: '`["green", "blue", "red"]`. `reverse()` changed the original array, so printing `colours` shows the flipped order.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Read the deeper section first. What does this print?',
      code: `const scores = [10, 9, 100, 1];
scores.sort();
console.log(scores);
scores.sort((a, b) => a - b);
console.log(scores);`,
      answer: '[1, 10, 100, 9]\n[1, 9, 10, 100]',
      hints: ['Plain `sort()` compares items as **text**, character by character.', 'With `(a, b) => a - b`, the numbers are compared as numbers.'],
      solution: 'As text, "1" < "10" < "100" < "9" (they are compared character by character, like words in a dictionary), so the first result is `[1, 10, 100, 9]`. With the compare function they are compared as numbers: `[1, 9, 10, 100]`.'
    },
    {
      id: 'p12', type: 'code', track: 'challenger',
      q: 'Write an arrow function `without(list, item)` that **returns a new array** with the first matching `item` removed, using `indexOf`, `slice` and `concat`. If the item is not found, return a copy of the whole list. The original must not change. The checker will call it.',
      starter: '// Write without here\n',
      solutionCode: `const without = (list, item) => {
  const index = list.indexOf(item);
  if (index === -1) {
    return list.slice();
  }
  return list.slice(0, index).concat(list.slice(index + 1));
};`,
      check: {
        output: '["pizza", "tacos"]\n["pizza"]\n["pizza", "curry", "tacos"]',
        tests: 'const foods = ["pizza", "curry", "tacos"];\nconsole.log(without(foods, "curry"));\nconsole.log(without(["pizza"], "kale"));\nconsole.log(foods);'
      },
      hints: ['First find the index with `indexOf`. What should happen if it is -1?', 'The items **before** the index are `list.slice(0, index)`; the items **after** it are `list.slice(index + 1)`. Join them with `concat`.'],
      solution: 'Find the position, then build a new array from the part before it and the part after it: `list.slice(0, index).concat(list.slice(index + 1))`. Because `slice` and `concat` never change the original, `foods` is untouched.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Party food planner.** You and a friend each have a list of favourite foods.\n\n1. Make `menu` as a **copy** of `myFavs` (use `slice`). Then use `forEach` on `friendFavs` to push each food that is **not already** on the menu.\n2. Make `shared`: use `forEach` on `friendFavs` to push each food that `myFavs` **includes**.\n3. Make `fullMenu` by joining `menu` and `drinks` with `concat`.\n\nThen print exactly:\n\n`Menu: pizza, tacos, curry, pancakes, sushi, noodles`\n`A to Z: curry, noodles, pancakes, pizza, sushi, tacos`\n`Shared favourites: pancakes & pizza`\n`Full menu has 8 items`\n`My list is unchanged: ["pizza", "tacos", "curry", "pancakes"]`\n\nThe A-to-Z line must come from sorting a **copy** of `menu`.',
    starter: 'const myFavs = ["pizza", "tacos", "curry", "pancakes"];\nconst friendFavs = ["sushi", "pancakes", "pizza", "noodles"];\nconst drinks = ["lemonade", "smoothies"];\n\n// 1. menu\n\n// 2. shared\n\n// 3. fullMenu\n\n// Print the five lines\n',
    solutionCode: `const myFavs = ["pizza", "tacos", "curry", "pancakes"];
const friendFavs = ["sushi", "pancakes", "pizza", "noodles"];
const drinks = ["lemonade", "smoothies"];

const menu = myFavs.slice();
friendFavs.forEach((food) => {
  if (!menu.includes(food)) {
    menu.push(food);
  }
});

const shared = [];
friendFavs.forEach((food) => {
  if (myFavs.includes(food)) {
    shared.push(food);
  }
});

const fullMenu = menu.concat(drinks);

console.log("Menu: " + menu.join(", "));
console.log("A to Z: " + menu.slice().sort().join(", "));
console.log("Shared favourites: " + shared.join(" & "));
console.log("Full menu has " + fullMenu.length + " items");
console.log("My list is unchanged:", myFavs);`,
    check: { output: 'Menu: pizza, tacos, curry, pancakes, sushi, noodles\nA to Z: curry, noodles, pancakes, pizza, sushi, tacos\nShared favourites: pancakes & pizza\nFull menu has 8 items\nMy list is unchanged: ["pizza", "tacos", "curry", "pancakes"]' },
    hints: [
      '`myFavs.slice()` makes a copy, so pushing onto `menu` will not change `myFavs`.',
      'Inside a `forEach`, use `if (!menu.includes(food))` to skip foods that are already there. `!` means "not".',
      'Methods can be chained: `menu.slice().sort().join(", ")` copies, sorts the copy, then joins it into text.'
    ],
    solution: 'Copying with `slice()` first is the key: `menu` can grow without touching `myFavs`. The first `forEach` adds only sushi and noodles (pancakes and pizza are already there). The second `forEach` collects the foods both of you like: pancakes and pizza, in the order they appear in `friendFavs`. `concat` adds two drinks to the 6 foods, giving 8. Sorting a copy keeps `menu` in its original order.'
  },
  quiz: [
    {
      q: 'What does this print?',
      code: 'const pets = ["cat", "dog", "fish"];\nconsole.log(pets.indexOf("fish"));',
      options: ['3', '2', '-1', 'true'],
      answer: 1,
      hint: '`indexOf` gives a position, counting from 0.',
      explain: '"fish" is the third item, so its index is 2.'
    },
    {
      q: 'Which of these methods does **not** change the original array?',
      options: ['reverse()', 'sort()', 'push()', 'slice()'],
      answer: 3,
      hint: 'One of them is the photocopier.',
      explain: '`slice()` returns a new array and leaves the original alone. `reverse`, `sort` and `push` all change the original.'
    },
    {
      q: 'What does this print?',
      code: 'console.log(["red", "green"].join("-"));',
      options: ['red-green', '["red", "green"]', 'red,green', 'redgreen'],
      answer: 0,
      hint: 'The separator goes between the items.',
      explain: '`join("-")` puts a dash between the items: `red-green`.'
    },
    {
      q: 'What does this print?',
      code: 'const n = [1, 2, 3, 4, 5];\nconsole.log(n.slice(1, 3));',
      options: ['[1, 2, 3]', '[2, 3, 4]', '[2, 3]', '[1, 2]'],
      answer: 2,
      hint: 'Start at index 1 and stop just before index 3.',
      explain: 'Index 1 is 2 and index 2 is 3. Index 3 is not included, so the result is `[2, 3]`.'
    },
    {
      q: 'What does `forEach` do?',
      options: ['Sorts the array', 'Returns a new, longer array', 'Removes every item', 'Runs a function once for each item'],
      answer: 3,
      hint: 'It is like a loop that you hand a function to.',
      explain: '`forEach` calls the function you give it once for every item, passing the item in.'
    }
  ],
  flashcards: [
    { front: '`includes` vs `indexOf`', back: '`includes` → true/false. `indexOf` → the index, or -1 if missing.' },
    { front: 'What does `slice(1, 3)` copy?', back: 'Indexes 1 and 2 — it stops just before the end index. The original is unchanged.' },
    { front: 'Which array methods change the original?', back: '`push`, `pop`, `shift`, `unshift`, `reverse` and `sort`.' },
    { front: 'How do you sort numbers correctly?', back: '`list.sort((a, b) => a - b)` — plain `sort()` compares as text.' },
    { front: 'What does `join(", ")` do?', back: 'Turns the array into one string with ", " between the items.' }
  ],
  summary: [
    '**`includes`** answers yes/no; **`indexOf`** gives the position, or **-1** if missing.',
    '**`join(sep)`** turns an array into neat text.',
    '**`slice`** and **`concat`** make **new** arrays; the originals are unchanged. `slice()` makes a full copy.',
    '**`reverse`** and **`sort`** change the **original** array; sort numbers with `(a, b) => a - b`.',
    '**`forEach`** runs a function for each item — your first taste of passing a function to a function (callbacks, Level 9).'
  ]
});
