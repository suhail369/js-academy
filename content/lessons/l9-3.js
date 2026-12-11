JSA.lesson({
  id: 'l9-3',
  title: 'Spread Operator',
  objectives: [
    'Explain why `const copy = list;` does not copy an array, and make a real copy with `[...list]`.',
    'Combine arrays and add items to a new array with spread, leaving the originals unchanged.',
    'Copy an object and change one of its properties with `{ ...obj, key: value }`.',
    'Spread an array of numbers into a function call such as `Math.max(...numbers)`.'
  ],
  explanation: [
    'Meet three little dots: `...`. Written in front of an array or object, they are called the **spread operator**. Spread means "tip everything out here". It takes every item out of the array, one by one, as if you had typed them all yourself with commas in between.',
    'Why is that useful? Try making a copy the obvious way: `const sameList = list;`. Surprise: this does **not** copy anything! A variable does not hold an array directly. It holds a **reference**, which is like directions to where the array lives. So `sameList` and `list` are two labels on the **same** array. Push an item using one name and you will see it under the other name too.',
    'Spread fixes this. `const copyList = [...list];` makes a brand-new empty array (the square brackets) and tips all the items of `list` into it (the dots). Now there are two separate arrays, and changing one does not affect the other.',
    'Spread is also the easy way to **combine** and **add**: `[...fruit, ...snacks]` makes one long array from two, `[...basket, "milk"]` adds milk at the end, and `["bread", ...basket]` adds bread at the start. In every case the original arrays are left untouched. Making a new, changed version instead of changing the original is called working **immutably** (immutable means "unchangeable").',
    'Spread works with **objects** too. `{ ...item }` copies an object. `{ ...item, qty: 2 }` copies it and then sets `qty` to 2 in the copy. If the same property name appears twice, the **later one wins**, so put your changes **after** the spread. You can also combine objects: `{ ...defaults, ...choices }`.',
    'Finally, spread can tip an array into a **function call**. `Math.max` finds the biggest of some separate numbers, like `Math.max(4, 12, 7)`. If you hand it a whole array, `Math.max(prices)`, it gives up and returns `NaN` (Not a Number). But `Math.max(...prices)` spreads the array into separate numbers, so it works perfectly. `Math.min` works the same way.'
  ],
  keyTerms: [
    { term: 'spread operator', meaning: 'Three dots `...` placed before an array or object to tip all of its items or properties out into a new array, object or function call.' },
    { term: 'reference', meaning: 'What a variable really holds for an array or object: directions to where it lives in memory, not the array or object itself.' },
    { term: 'copy', meaning: 'A brand-new, separate array or object with the same contents. Changing the copy does not change the original.' },
    { term: 'immutable update', meaning: 'Making a new, changed version of an array or object instead of changing the original.' },
    { term: 'combine (merge)', meaning: 'Joining two or more arrays, or two or more objects, into one new array or object.' },
    { term: 'shallow copy', meaning: 'A copy of only the top layer. Arrays or objects stored inside it are still shared with the original.' }
  ],
  realLife: {
    emoji: '🧺',
    title: 'Shopping baskets at the checkout',
    text: 'At the checkout you **tip** your basket out onto the belt, and the items spill out one by one. Tip out your basket AND your friend\'s, and you get one long row of shopping: that is combining two arrays with spread. Now think about the shopping list on the fridge. If you and your brother **share one piece of paper**, then when he crosses something off, it is crossed off for you too. That is `const sameList = list;`. If you write out **your own copy**, his crossings-out do not affect yours. That is `[...list]`.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'A second label vs. a real copy',
      columns: [
        {
          title: 'Second label',
          emoji: '🏷️',
          points: [
            '`const sameList = list;`',
            'No new array is made.',
            'Two names for ONE array.',
            'Change it through one name and the other name sees the change.'
          ]
        },
        {
          title: 'Real copy',
          emoji: '📋',
          points: [
            '`const copyList = [...list];`',
            'A brand-new array is made.',
            'Two separate arrays.',
            'Change one and the other stays the same.'
          ]
        }
      ]
    },
    {
      type: 'steps',
      caption: 'How JavaScript builds [...fruit, ...snacks, "milk"]',
      items: [
        { title: 'Open a new array', text: 'The square brackets start a brand-new, empty array.' },
        { title: '...fruit', text: 'Tip out every item of `fruit`: "apples", "bananas".' },
        { title: '...snacks', text: 'Tip out every item of `snacks`: "crackers", "popcorn".' },
        { title: '"milk"', text: 'Add one more item on the end.' },
        { title: 'Done', text: 'A new array of 5 items. `fruit` and `snacks` are exactly as they were.' }
      ]
    },
    {
      type: 'array',
      caption: 'The finished basket: a brand-new array',
      name: 'basket',
      items: ['"apples"', '"bananas"', '"crackers"', '"popcorn"', '"milk"']
    }
  ],
  syntax: {
    code: `const copy = [...original];                 // copy an array
const both = [...first, ...second];         // combine arrays
const more = [...list, newItem];            // add an item (list is unchanged)
const objCopy = { ...obj };                 // copy an object
const updated = { ...obj, key: newValue };  // copy and change one property
Math.max(...numbers);                       // spread into a function call`,
    notes: [
      'Three dots, no spaces, straight before the array or object.',
      'Spread always builds something **new**. The original is never changed.',
      'With objects, if the same property appears twice, the **last one wins**.',
      'Spread arrays into arrays or function calls, and objects into objects.'
    ]
  },
  example: {
    title: 'Packing shopping baskets',
    code: `// 1. A second label vs. a real copy
const list = ["eggs", "rice"];
const sameList = list;
const copyList = [...list];
sameList.push("tea");
console.log(list);
console.log(copyList);

// 2. Combine arrays and add an item
const fruit = ["apples", "bananas"];
const snacks = ["crackers", "popcorn"];
const basket = [...fruit, ...snacks, "milk"];
console.log(basket);
console.log(fruit);

// 3. Copy an object and change one property
const item = { product: "juice", price: 3, qty: 1 };
const doubled = { ...item, qty: 2 };
console.log(doubled);
console.log(item);

// 4. Spread numbers into Math.max
const prices = [4, 12, 7, 3];
console.log(\`Most expensive: \${Math.max(...prices)} coins\`);`,
    output: `["eggs", "rice", "tea"]
["eggs", "rice"]
["apples", "bananas", "crackers", "popcorn", "milk"]
["apples", "bananas"]
{ product: "juice", price: 3, qty: 2 }
{ product: "juice", price: 3, qty: 1 }
Most expensive: 12 coins`
  },
  lineByLine: [
    { code: 'const sameList = list;', explain: 'This does NOT copy the array. It gives the same array a second name. `sameList` and `list` now point to one array.' },
    { code: 'const copyList = [...list];', explain: 'The square brackets make a new array, and `...list` tips "eggs" and "rice" into it. This is a real, separate copy.' },
    { code: 'sameList.push("tea");', explain: 'We push tea using the name `sameList`. Because it is the same array as `list`, printing `list` shows tea too. `copyList` is separate, so it still has only two items.' },
    { code: 'const basket = [...fruit, ...snacks, "milk"];', explain: 'Tip out both arrays into one new array, then add "milk" on the end. Printing `fruit` afterwards proves the original was not changed.' },
    { code: 'const doubled = { ...item, qty: 2 };', explain: 'Curly brackets make a new object. `...item` copies all three properties into it, then `qty: 2` overwrites the copied qty. The original `item` still has qty 1.' },
    { code: 'Math.max(...prices)', explain: '`Math.max` wants separate numbers, not an array. The spread turns `prices` into `4, 12, 7, 3`, so this is the same as `Math.max(4, 12, 7, 3)`, which gives 12.' }
  ],
  mistakes: [
    {
      title: 'Thinking = makes a copy',
      wrong: `const list = ["eggs", "rice"];
const myList = list;
myList.push("tea");
console.log(list);`,
      right: `const list = ["eggs", "rice"];
const myList = [...list];
myList.push("tea");
console.log(list);`,
      why: 'The wrong version prints `["eggs", "rice", "tea"]`: the original changed! `=` only copies the **reference**, so both names point to the same array. Spreading into new square brackets makes a separate array, so the original stays `["eggs", "rice"]`.'
    },
    {
      title: 'Forgetting the dots when combining',
      wrong: `const fruit = ["apples"];
const veg = ["carrots"];
const basket = [fruit, veg];
console.log(basket);`,
      right: `const fruit = ["apples"];
const veg = ["carrots"];
const basket = [...fruit, ...veg];
console.log(basket);`,
      why: 'Without the dots, the two **arrays themselves** go inside the new array, giving a list of lists: `[["apples"], ["carrots"]]`. With the dots, their **items** are tipped out, giving `["apples", "carrots"]`.'
    },
    {
      title: 'Giving Math.max a whole array',
      wrong: `const prices = [4, 12, 7];
console.log(Math.max(prices));`,
      right: `const prices = [4, 12, 7];
console.log(Math.max(...prices));`,
      why: '`Math.max` expects separate numbers. Given one array, it cannot treat it as a number, so it returns `NaN`. Spreading the array hands over 4, 12 and 7 separately, and the answer is 12.'
    },
    {
      title: 'Putting the change before the spread',
      wrong: `const item = { product: "juice", qty: 1 };
const updated = { qty: 2, ...item };
console.log(updated.qty);`,
      right: `const item = { product: "juice", qty: 1 };
const updated = { ...item, qty: 2 };
console.log(updated.qty);`,
      why: 'Properties are filled in from left to right, and the **last one wins**. In the wrong version, `qty: 2` is set first, then `...item` copies `qty: 1` over the top, so it prints 1. Put your changes **after** the spread.'
    }
  ],
  teacher: {
    overview: 'Spread means **"tip everything out here"**. The real lesson underneath is that `=` does not copy arrays or objects: it just adds a second label to the same thing. Once that clicks, spread becomes the obvious tool for copying, combining and making changed versions without touching the original. Keep returning to the picture of tipping a basket out onto a checkout belt.',
    script: [
      'Before the screen: get two small boxes or baskets and some objects (fruit, pens, anything). Put two items in each basket and a sticky label on each basket: `fruit` and `snacks`.',
      'Put a second sticky label, `sameList`, on the fruit basket. Add an item using the `sameList` label. Ask: "What is in the fruit basket now?" (The new item, because it is the same basket.) Say: "That is what `const sameList = list;` does. It is a second label, not a copy."',
      'Now get an empty basket and tip the fruit items into it one at a time while saying "dot dot dot". Say: "That is `[...list]`: a new basket, with everything tipped in. Now we have a real copy."',
      'Run part 1 of the example. Ask them to predict both lines before you run it. Discuss why `list` has tea.',
      'Tip both baskets into a new big basket and add one more item. Show part 2 of the example. Ask: "Did the fruit basket lose anything?" (No.) Introduce the word **immutable**: we built a new basket instead of changing the old ones.',
      'Show part 3 with objects. Ask: "What would happen if I wrote `qty: 2` BEFORE `...item`?" Let them try it and see "last one wins".',
      'Show part 4. Run `Math.max(prices)` first and enjoy the `NaN`. Then add the dots and explain: "Math.max wants loose numbers, not a basket of them."',
      'Give 15 minutes of practice, then the quiz. Challengers can then attempt the immutable basket challenge.'
    ],
    questionsToAsk: [
      'After `const b = a;` with an array `a`, how many arrays are there? (One, with two names.)',
      'How do you make a real copy of the array `cart`? (`const copy = [...cart];`)',
      'What does `[...x, ...y]` give if x is [1, 2] and y is [3]? ([1, 2, 3].)',
      'Why does `Math.max([5, 9])` give NaN? (Math.max needs separate numbers, not an array. Use `Math.max(...[5, 9])`.)',
      'In `{ ...item, price: 5 }`, why must `price: 5` come after the spread? (The last value for a property wins, so it must overwrite the copied price.)'
    ],
    watchFor: [
      'Believing `const b = a;` copies an array or object. This is the big idea of the lesson, so test it more than once.',
      'Forgetting the dots and getting arrays nested inside arrays.',
      'Putting the dots after the name (`list...`) or adding spaces between them.',
      'Writing an object change before the spread and wondering why it did not stick.'
    ],
    explorerTips: 'Do everything with real baskets and objects before each piece of code, and say "dot dot dot means tip it out" every time. Focus on arrays (copy, combine, add) and only show objects once arrays feel comfortable. Draw two arrows from two labels to ONE basket to show a reference. Skip the shallow-copy idea completely.',
    challengerTips: 'Show the shallow-copy trap in the challenger section and ask them to fix it with a second spread. Ask them to predict `[..."snack"]`. Then set the challenge: immutable add and remove functions using `slice` with spread, and ask why apps like drawing programs keep old versions for an undo button.'
  },
  explorer: {
    analogy: 'Imagine your **homework worksheet**. If your friend points at it and says "that is my worksheet too", there is still only ONE sheet. When they scribble on it, the scribble is on yours as well! That is `const theirSheet = mySheet;`.\n\nNow imagine putting your worksheet through a **photocopier**. Out comes a fresh sheet with exactly the same writing. Your friend can scribble on the copy, and your sheet stays clean. That is `const theirSheet = [...mySheet];`.\n\n- The **dots** mean *copy out everything on it*.\n- The **square brackets** mean *onto a brand-new sheet*.\n- You can even copy two sheets onto one long new sheet: `[...sheetA, ...sheetB]`.'
  },
  challenger: {
    deeper: 'Spread makes a **shallow copy**: it copies only the top layer. If an object contains an array (or another object), the copy gets a **reference** to that same inner array, not a new one. So changing the inner array through the copy also changes the original. To be safe, spread the inner part as well: `{ ...order, items: [...order.items] }`.\n\nSpread also works on strings, because a string is made of characters: `[..."snack"]` gives an array of single letters. And because spread never changes the original, it is the basis of **immutable updates**, which many apps use so they can keep a history of old versions (that is how an undo button can work).',
    code: `const order = { customer: "Lina", items: ["rice", "eggs"] };
const copy = { ...order };
copy.customer = "Tariq";
copy.items.push("tea");
console.log(order.customer);
console.log(order.items);

const safeCopy = { ...order, items: [...order.items] };
safeCopy.items.push("jam");
console.log(order.items.length, safeCopy.items.length);
console.log([..."snack"]);`,
    output: `Lina
["rice", "eggs", "tea"]
3 4
["s", "n", "a", "c", "k"]`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What do the dots do in `const basket = [...fruit, ...veg];`?',
      options: [
        'They tip out every item of each array into the new array',
        'They delete the items from fruit and veg',
        'They put the two arrays inside the new array as two items',
        'They count how many items are in each array'
      ],
      answer: 0,
      hints: ['Think of the checkout belt.', 'Do the originals lose their items? Does the new array contain arrays or items?'],
      solution: 'The spread operator tips out each array\'s **items** into the new array. `fruit` and `veg` are not changed, and the new array is one flat list rather than a list of lists.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `const morning = ["bread", "jam"];
const evening = ["pasta"];
const shopping = [...morning, ...evening, "cheese"];
console.log(shopping);`,
      answer: '["bread", "jam", "pasta", "cheese"]',
      hints: ['Tip out morning first, then evening, then add the last item.', 'Remember how the console shows strings inside an array: with double quotes.'],
      solution: 'It prints `["bread", "jam", "pasta", "cheese"]`. The items of `morning` come first, then the items of `evening`, then "cheese" is added on the end.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'One of these is a copy and one is not. What is printed?',
      code: `const list = ["eggs", "flour"];
const sameList = list;
const newList = [...list];
sameList.push("sugar");
console.log(list.length, newList.length);`,
      options: ['2 2', '3 2', '3 3', '2 3'],
      answer: 1,
      hints: ['How many arrays exist after line 2? After line 3?', '`sameList` is just another name for `list`.'],
      solution: 'It prints **3 2**. `sameList` is a second name for the same array as `list`, so pushing sugar through `sameList` gives `list` 3 items. `newList` is a separate copy made before the push, so it still has 2.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks to find the highest and lowest scores in the array.',
      code: `const scores = [15, 42, 8];
const highest = Math.max(___scores);
const lowest = Math.___(...scores);
console.log(highest, lowest);`,
      blanks: [['...'], ['min']],
      output: '42 8',
      hints: ['`Math.max` needs separate numbers, so the array must be tipped out.', 'The opposite of `Math.max` is…?'],
      solution: 'The first blank is the spread operator `...`, so `Math.max` gets 15, 42 and 8 separately and returns 42. The second blank is `min`: `Math.min(...scores)` returns 8.'
    },
    {
      id: 'p5', type: 'error',
      q: 'Leo wants a large pizza, but this code prints *medium*. What is wrong?',
      code: `const pizza = { size: "medium", topping: "cheese" };
const myPizza = { size: "large", ...pizza };
console.log(myPizza.size);`,
      options: [
        'You cannot spread an object, only arrays.',
        'The property should be written `"size"` with quotes.',
        '`size: "large"` comes before the spread, so the copied `size: "medium"` overwrites it. The change must come after.',
        '`myPizza` must be declared with `let`.'
      ],
      answer: 2,
      solutionCode: `const pizza = { size: "medium", topping: "cheese" };
const myPizza = { ...pizza, size: "large" };
console.log(myPizza.size);`,
      output: 'large',
      hints: ['Properties are filled in from left to right.', 'When the same property is set twice, which value is kept?'],
      solution: 'With objects, the **last** value for a property wins. Here `...pizza` comes last and copies `size: "medium"` over the top. Moving the change after the spread, `{ ...pizza, size: "large" }`, fixes it.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Make a new array `newCart` with "honey" at the START and "yoghurt" at the END of `cart`, without changing `cart`. Print `newCart`, then print `cart`.',
      starter: 'const cart = ["oats", "milk"];\n\n// Make newCart using spread\n\n// Print newCart, then cart\n',
      solutionCode: `const cart = ["oats", "milk"];
const newCart = ["honey", ...cart, "yoghurt"];
console.log(newCart);
console.log(cart);`,
      check: { output: '["honey", "oats", "milk", "yoghurt"]\n["oats", "milk"]' },
      hints: ['Inside new square brackets, write "honey" first, then tip out `cart`, then "yoghurt".', 'Do not use `push` or `unshift`: they would change `cart`.'],
      solution: '`["honey", ...cart, "yoghurt"]` builds a new array: honey, then all of cart\'s items, then yoghurt. Printing `cart` afterwards proves the original was not changed.'
    },
    {
      id: 'p7', type: 'tf',
      q: 'True or false: `Math.max([3, 9, 2])` returns 9.',
      answer: false,
      hints: ['Does `Math.max` want an array or separate numbers?'],
      solution: '**False.** Given a whole array, `Math.max` returns `NaN`. You need `Math.max(...[3, 9, 2])`, which spreads the array into separate numbers and returns 9.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const bag = ["pens", "glue"];
const newBag = [...bag, "tape"];
console.log(bag);
console.log(newBag);`,
      answer: '["pens", "glue"]\n["pens", "glue", "tape"]',
      hints: ['Spread builds a NEW array. Does the old one change?'],
      solution: 'It prints `["pens", "glue"]` and then `["pens", "glue", "tape"]`. `newBag` is a brand-new array with tape added, and `bag` is left exactly as it was.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Combine `lunch` and `dinner` into one new array called `allFood`, then print it.',
      starter: 'const lunch = ["sandwich", "apple"];\nconst dinner = ["curry", "rice"];\n\n// Make allFood with spread, then print it\n',
      solutionCode: `const lunch = ["sandwich", "apple"];
const dinner = ["curry", "rice"];
const allFood = [...lunch, ...dinner];
console.log(allFood);`,
      check: { output: '["sandwich", "apple", "curry", "rice"]' },
      hints: ['Start with `const allFood = [` and remember the three dots before each array.'],
      solution: '`[...lunch, ...dinner]` tips out both arrays into a new one: `["sandwich", "apple", "curry", "rice"]`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Shallow-copy trap! What is printed?',
      code: `const team = { coach: "Amir", kit: ["bibs", "cones"] };
const copyTeam = { ...team };
copyTeam.coach = "Ella";
copyTeam.kit.push("balls");
console.log(team.coach, team.kit.length);`,
      answer: 'Amir 3',
      hints: ['`coach` holds a string. `kit` holds an array, so what does the copy get for `kit`: a new array or a reference?', 'Spread only copies the top layer.'],
      solution: 'It prints **Amir 3**. Changing `copyTeam.coach` only changes the copy. But `kit` is an array, and a shallow copy shares it: both objects point to the **same** kit array, so pushing balls changes the original too. Fix: `{ ...team, kit: [...team.kit] }`.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write a function `makeOrder(choices)` that returns a new object starting from `defaults` and overwritten by whatever is in `choices`. `defaults` must not be changed.',
      starter: 'const defaults = { size: "M", colour: "blue", qty: 1 };\n\nfunction makeOrder(choices) {\n  // return a new object: defaults first, then choices\n}\n',
      solutionCode: `const defaults = { size: "M", colour: "blue", qty: 1 };

function makeOrder(choices) {
  return { ...defaults, ...choices };
}`,
      check: {
        tests: 'console.log(makeOrder({ colour: "green" }));\nconsole.log(makeOrder({ qty: 3, size: "L" }));\nconsole.log(defaults);',
        output: '{ size: "M", colour: "green", qty: 1 }\n{ size: "L", colour: "blue", qty: 3 }\n{ size: "M", colour: "blue", qty: 1 }'
      },
      hints: ['Spread two objects into one new object.', 'Which should come second so that its values win: `defaults` or `choices`?'],
      solution: '`{ ...defaults, ...choices }` copies every default, then the choices overwrite any matching properties because the last one wins. The properties keep their original order (size, colour, qty), and `defaults` is never changed because spread builds a new object.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**The immutable basket.** Write two functions that never change the array they are given:\n\n- `addItem(basket, item)` returns a NEW array with `item` on the end.\n- `removeAt(basket, index)` returns a NEW array without the item at position `index`.\n\nYou may not use `push`, `pop`, `shift`, `unshift` or `splice`. Hint: spread plus `slice` (from Level 6) can do it.',
    starter: 'function addItem(basket, item) {\n  // return a NEW array with item on the end\n}\n\nfunction removeAt(basket, index) {\n  // return a NEW array without the item at index\n}\n\nconst start = ["rice", "beans", "tea"];\nconst added = addItem(start, "jam");\nconst removed = removeAt(added, 1);\nconsole.log(start);\nconsole.log(added);\nconsole.log(removed);\n',
    solutionCode: `function addItem(basket, item) {
  return [...basket, item];
}

function removeAt(basket, index) {
  return [...basket.slice(0, index), ...basket.slice(index + 1)];
}

const start = ["rice", "beans", "tea"];
const added = addItem(start, "jam");
const removed = removeAt(added, 1);
console.log(start);
console.log(added);
console.log(removed);`,
    check: {
      tests: 'console.log(removeAt(["kiwi", "lime", "plum", "fig"], 0));\nconsole.log(removeAt(["kiwi", "lime", "plum", "fig"], 3));',
      output: '["rice", "beans", "tea"]\n["rice", "beans", "tea", "jam"]\n["rice", "tea", "jam"]\n["lime", "plum", "fig"]\n["kiwi", "lime", "plum"]'
    },
    hints: [
      '`addItem` is one line: a new array containing all of the basket\'s items, then the new item.',
      'Remember `slice(start, end)` returns a NEW array from `start` up to (but not including) `end`, and `slice(start)` goes to the end of the array.',
      'For `removeAt`, take everything BEFORE the index and everything AFTER it, then spread both pieces into one new array.'
    ],
    solution: '`addItem` returns `[...basket, item]`. For `removeAt`, `basket.slice(0, index)` gives every item before the one to remove and `basket.slice(index + 1)` gives every item after it. Spreading both slices into new square brackets joins them, skipping the removed item. Because `slice` and spread always make new arrays, `start` is never changed, which the first line of output proves.'
  },
  quiz: [
    {
      q: 'Which line makes a real, separate copy of the array `cart`?',
      options: ['const copy = cart;', 'const copy = [...cart];', 'const copy = [cart];', 'const copy = cart.length;'],
      answer: 1,
      hint: 'You need a new array with the items tipped into it.',
      explain: '`[...cart]` builds a new array and spreads cart\'s items into it. `const copy = cart;` only gives the same array a second name, and `[cart]` puts the whole array inside another array.'
    },
    {
      q: 'What does this print?',
      code: 'const a = [1, 2];\nconst b = [3, 4];\nconsole.log([...a, ...b]);',
      options: ['[1, 2, 3, 4]', '[[1, 2], [3, 4]]', '[4, 6]', '[1, 2][3, 4]'],
      answer: 0,
      hint: 'The dots tip out the items, not the arrays.',
      explain: 'Both arrays are spread into one new flat array: `[1, 2, 3, 4]`.'
    },
    {
      q: 'What does this print?',
      code: 'const prices = [5, 9, 2];\nconsole.log(Math.max(prices));',
      options: ['9', '2', 'NaN', '[5, 9, 2]'],
      answer: 2,
      hint: 'Look carefully: are there any dots?',
      explain: 'Without spread, `Math.max` receives one array instead of separate numbers, so it returns `NaN`. `Math.max(...prices)` would give 9.'
    },
    {
      q: 'What does this print?',
      code: 'const hat = { size: "M", colour: "red" };\nconst newHat = { ...hat, colour: "blue" };\nconsole.log(hat.colour, newHat.colour);',
      options: ['blue blue', 'red red', 'blue red', 'red blue'],
      answer: 3,
      hint: 'Spread makes a new object. Is the original changed?',
      explain: '`newHat` is a copy with its colour overwritten to blue. The original `hat` is untouched and still red.'
    },
    {
      q: 'What does it mean to update an array immutably?',
      options: [
        'To change the original array in place',
        'To delete the array completely',
        'To make a new array with the change, leaving the original untouched',
        'To stop the program from running'
      ],
      answer: 2,
      hint: 'Immutable means "unchangeable".',
      explain: 'An immutable update builds a new, changed version (for example with spread) and never changes the original.'
    }
  ],
  flashcards: [
    { front: 'What does the spread operator `...` do?', back: 'It tips out all the items of an array (or properties of an object) into a new array, object or function call.' },
    { front: 'Does `const b = a;` copy an array?', back: 'No. It gives the same array a second name (a reference). Use `const b = [...a];` for a real copy.' },
    { front: 'How do you copy an object and change one property?', back: '`{ ...obj, key: newValue }`, with the change AFTER the spread because the last one wins.' },
    { front: 'How do you find the biggest number in an array?', back: '`Math.max(...numbers)`, spreading the array into separate numbers.' },
    { front: 'What is a shallow copy?', back: 'A copy of only the top layer. Arrays or objects inside it are still shared with the original.' }
  ],
  summary: [
    'The **spread operator** `...` tips out every item of an array (or property of an object).',
    '`=` does not copy arrays or objects. It adds a second name for the same one. `[...list]` and `{ ...obj }` make real copies.',
    'Combine and add with spread: `[...a, ...b]`, `[...list, newItem]`, `{ ...obj, key: value }`.',
    'With objects, the **last** value for a property wins, so put changes after the spread.',
    'Spread an array into a function call: `Math.max(...prices)`.',
    'Spread never changes the original. Building new versions like this is called an **immutable** update.'
  ]
});
