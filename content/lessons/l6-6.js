JSA.lesson({
  id: 'l6-6',
  title: 'push() and pop()',
  objectives: [
    'Add one or more items to the end of an array with `push()`.',
    'Remove the last item of an array with `pop()` and keep it in a variable.',
    'Explain what `push()` and `pop()` give back (return): the new length, and the removed item.',
    'Describe a "stack" using the picture of a pile of plates.'
  ],
  explanation: [
    'Arrays come with built-in tools called **methods**. A method is a function that belongs to a value, and you use it with a **dot**: `inventory.push("potion")`. You already know some string methods from Level 2, like `toUpperCase()`. Arrays have their own.',
    '**`push()`** adds an item to the **end** of an array. Whatever you put in the round brackets goes on the end: `inventory.push("potion");`. You can even push several items at once, separated by commas: `inventory.push("map", "torch");`. The length goes up automatically.',
    '**`pop()`** removes the **last** item of the array. You do not put anything in its brackets — it always takes the one on the end. The array gets shorter by one.',
    'Both methods also **give something back** (return a value), just like the functions you wrote in Level 5. `pop()` returns **the item it removed**, so you can keep it: `const used = inventory.pop();`. `push()` returns **the new length** of the array. If you never store or print these values, that is fine — they are simply ignored.',
    'Notice that `push()` and `pop()` **change the original array**. You do not write `inventory = ...` — the array itself grows or shrinks. That is why they work perfectly with `const` arrays: the name still points at the same array; only its contents change.',
    'What if you `pop()` an empty array? Nothing breaks: there is nothing to remove, so it returns `undefined` and the array stays empty. It is still a good idea to check `array.length` first so your program can give a friendly message.',
    'Adding and removing at the **same end** makes the array behave like a **stack**, like a pile of plates: the last plate you put on top is the first one you take off. Programmers call this **LIFO** — *Last In, First Out*. The "undo" button in a drawing app works exactly like this.'
  ],
  keyTerms: [
    { term: 'method', meaning: 'A function that belongs to a value. You call it with a dot, e.g. `inventory.push("map")`.' },
    { term: 'push()', meaning: 'An array method that adds one or more items to the **end** and returns the new length.' },
    { term: 'pop()', meaning: 'An array method that removes the **last** item and returns that item (or `undefined` if the array is empty).' },
    { term: 'return value', meaning: 'The value a function or method gives back after it runs.' },
    { term: 'stack (LIFO)', meaning: 'A list where items are added and removed at the same end: Last In, First Out — like a pile of plates.' }
  ],
  realLife: {
    emoji: '🍽️',
    title: 'A stack of plates',
    text: 'After dinner, plates are piled up next to the sink. Each new plate goes **on top** of the pile (`push`). When you start washing up, you take the plate **from the top** (`pop`) — the last one that was put down. You never pull one out from the bottom, or the whole pile would crash! The plate that went on first gets washed last. That is a **stack**.'
  },
  visual: [
    {
      type: 'steps',
      caption: 'A game backpack using push() and pop()',
      items: [
        { title: 'const inventory = ["sword", "shield"];', text: 'Two items. Length 2.' },
        { title: 'inventory.push("potion");', text: 'The potion goes on the end → `["sword", "shield", "potion"]`. push gives back the new length, **3**.' },
        { title: 'inventory.push("map", "torch");', text: 'Two more on the end → `["sword", "shield", "potion", "map", "torch"]`.' },
        { title: 'const used = inventory.pop();', text: 'The last item, "torch", is removed and stored in `used`. The backpack is now 4 items long.' }
      ]
    },
    {
      type: 'compare',
      caption: 'push() vs pop()',
      columns: [
        { title: 'push(item)', emoji: '⬇️', points: ['Adds item(s) to the END', 'You give it the item(s) in the brackets', 'Returns the NEW LENGTH', 'Array gets longer'] },
        { title: 'pop()', emoji: '⬆️', points: ['Removes the LAST item', 'Nothing goes in the brackets', 'Returns the REMOVED ITEM', 'Array gets shorter (undefined if empty)'] }
      ]
    }
  ],
  syntax: {
    code: 'array.push(item);                 // add to the end\narray.push(item1, item2);         // add several\nconst newLength = array.push(x);  // push returns the new length\nconst removed = array.pop();      // remove the last item and keep it',
    notes: [
      'Both methods change the **original** array — no `=` needed.',
      '`pop()` never needs anything in its brackets; it always removes the last item.',
      '`push()` returns the new length; `pop()` returns the removed item.',
      '`pop()` on an empty array returns `undefined`.'
    ]
  },
  example: {
    title: 'An adventure game backpack',
    code: `const inventory = ["sword", "shield"];
console.log("Start:", inventory);

const newLength = inventory.push("potion");
console.log("Picked up a potion. Items:", newLength);

inventory.push("map", "torch");
console.log("Backpack:", inventory);

const used = inventory.pop();
console.log("Used the", used);
console.log("Backpack:", inventory);
console.log("Items left:", inventory.length);`,
    output: `Start: ["sword", "shield"]
Picked up a potion. Items: 3
Backpack: ["sword", "shield", "potion", "map", "torch"]
Used the torch
Backpack: ["sword", "shield", "potion", "map"]
Items left: 4`
  },
  lineByLine: [
    { code: 'const inventory = ["sword", "shield"];', explain: 'A `const` array. We will grow and shrink it with methods — allowed, because we never re-assign the name.' },
    { code: 'const newLength = inventory.push("potion");', explain: '`push` adds "potion" on the end **and** returns the new length, 3, which we store in `newLength`.' },
    { code: 'inventory.push("map", "torch");', explain: 'Push two items at once. They go on the end in the order written: map, then torch. We ignore the return value here.' },
    { code: 'const used = inventory.pop();', explain: '`pop` removes the **last** item ("torch") and hands it back, so `used` now holds "torch".' },
    { code: 'console.log("Used the", used);', explain: 'Prints the removed item. It is no longer in the backpack, but we kept it in a variable.' },
    { code: 'console.log("Items left:", inventory.length);', explain: 'After one pop, the length dropped from 5 to 4 automatically.' }
  ],
  mistakes: [
    {
      title: 'Saving push\'s result back into the array',
      wrong: `let backpack = ["rope"];
backpack = backpack.push("lamp");
console.log(backpack);   // 2`,
      right: `const backpack = ["rope"];
backpack.push("lamp");
console.log(backpack);   // ["rope", "lamp"]`,
      why: '`push` already changes the array. It **returns the new length**, so `backpack = backpack.push(...)` replaces your whole array with the number 2! Just call `backpack.push("lamp");` on its own line.'
    },
    {
      title: 'Thinking pop() can remove a chosen item',
      wrong: `const bag = ["sword", "potion", "map"];
bag.pop("sword");   // removes "map"!`,
      right: `const bag = ["sword", "potion", "map"];
bag.pop();          // always removes the last item`,
      why: '`pop()` ignores anything you put in its brackets. It **always** removes the last item. Removing an item from the middle needs other tools, which you will meet later.'
    },
    {
      title: 'Forgetting the round brackets',
      wrong: `const bag = ["sword", "potion"];
bag.pop;
console.log(bag);   // still 2 items`,
      right: `const bag = ["sword", "potion"];
bag.pop();
console.log(bag);   // ["sword"]`,
      why: 'Without `()`, you are only *mentioning* the method, not running it — like pointing at a button instead of pressing it. Nothing happens and there is no error, so this bug is easy to miss.'
    }
  ],
  teacher: {
    overview: 'The aha: methods are actions an array can do to itself. `push` adds to the end, `pop` takes from the end, and both **return** something useful. The stack-of-plates picture makes LIFO obvious. Make sure they understand that these methods change the original array, so no `=` is needed.',
    script: [
      'Before the screen: get 4–5 plates, books or paper cups. Stack two of them and say "this is `const inventory`".',
      'Say: "push puts something on top." Add a plate. Ask: "How many now?" (3.) Say: "push gives back the new length — 3."',
      'Say: "pop takes the top one off and hands it to you." Take the top plate off and hand it to a student. Ask: "Which plate did pop give you?" (The last one added.)',
      'Ask: "Can pop take the bottom plate?" (No — it always takes the top/last one.) Introduce "Last In, First Out".',
      'Open the example. Before running, ask them to predict the backpack after each line. Run it and compare.',
      'Show the `backpack = backpack.push("lamp")` bug. Ask why it prints 2. Link back to "push returns the new length".',
      'Talk about the undo button in a drawing app: each action is pushed onto a stack; undo pops the latest one.',
      'Practice questions and quiz. Finish with a quick act-out: you call "push X" and "pop", they keep track of the pile on paper.'
    ],
    questionsToAsk: [
      'Where does `push` add an item? (The end.)',
      'Which item does `pop` remove? (The last one.)',
      'What does `push` return? (The new length.) What does `pop` return? (The removed item.)',
      'What does `pop()` give you on an empty array? (`undefined`.)',
      'Why can you use `push` on a `const` array? (It changes the contents, not which array the name points to.)'
    ],
    watchFor: [
      'Writing `arr = arr.push(x)` and turning the array into a number.',
      'Expecting `pop("item")` to remove a particular item.',
      'Forgetting `()` so the method never runs.',
      'Mixing up which method returns the length and which returns the item.'
    ],
    explorerTips: 'Act out every line with real plates or cups before typing it. Keep arrays short (2–4 items). Focus on what happens to the array first; only add return values once push/pop feel easy. Repeat the rhyme: "push puts on the end, pop pulls off the end".',
    challengerTips: 'Explore return values thoroughly, and empty the stack with a `while (stack.length > 0)` loop (see the deeper section) to show that popping everything reverses the order. The challenge adds a capacity limit; the challenger practice builds an undo feature.'
  },
  explorer: {
    analogy: 'Picture a tall **tube of tennis balls** that is closed at the bottom. You can only put balls in and take them out at the **top**.\n\n- `push("yellow")` → drop a yellow ball in the top.\n- `pop()` → pull out the ball at the top — the one that went in **last**.\n- If the tube is empty and you reach in, you get nothing: `undefined`.\n\nThe first ball you dropped in is stuck at the bottom until all the others are out!'
  },
  challenger: {
    deeper: 'An array used with only `push` and `pop` is a **stack** — one of the most important ideas in computer science. Your browser\'s **back** button, the **undo** button and even how JavaScript keeps track of which function is running (the *call stack*) all work this way.\n\nBecause `pop` returns `undefined` when the stack is empty, a `while` loop that checks the length is the safe way to empty a stack. Notice that popping everything gives you the items in **reverse** order: last in, first out.',
    code: `const plates = ["blue", "red", "green"];
while (plates.length > 0) {
  console.log("Washing the " + plates.pop() + " plate");
}
console.log(plates);
console.log(plates.pop());`,
    output: `Washing the green plate
Washing the red plate
Washing the blue plate
[]
undefined`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line adds `"bow"` to the **end** of the `inventory` array?',
      options: ['inventory.push("bow");', 'inventory.pop("bow");', 'inventory[0] = "bow";', 'inventory.add("bow");'],
      answer: 0,
      hints: ['Which method puts things on the end?'],
      solution: '`inventory.push("bow");` adds "bow" to the end. `pop` removes, `inventory[0] = ...` overwrites the first item, and arrays have no `add` method.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print? Type the exact output.',
      code: `const bag = ["apple"];
bag.push("key");
bag.push("coin");
console.log(bag);`,
      answer: '["apple", "key", "coin"]',
      hints: ['Each push adds to the end, in order.'],
      solution: '"key" goes on the end, then "coin" goes on the end after it: `["apple", "key", "coin"]`.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'Think about what each method **returns**. What is printed?',
      code: `const gems = ["ruby", "emerald"];
console.log(gems.push("diamond"));
console.log(gems.pop());
console.log(gems.pop());
console.log(gems);`,
      answer: '3\ndiamond\nemerald\n["ruby"]',
      hints: ['`push` returns the new length.', 'Each `pop` returns the item it removed — the last one at that moment.'],
      solution: '`push` adds "diamond" and returns the new length **3**. The first `pop` removes and returns **diamond**, the second removes and returns **emerald**. Only `["ruby"]` is left.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: `bag.pop("sword");` removes `"sword"` from wherever it is in the array.',
      answer: false,
      hints: ['Does `pop` care what you put in its brackets?'],
      solution: '**False.** `pop()` ignores anything in its brackets and always removes the **last** item.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the three method names so the program adds two quests and then removes the latest one.',
      code: `const quests = [];
quests.___("find the key");
quests.___("open the door");
const done = quests.___();
console.log(done, quests);`,
      blanks: [['push'], ['push'], ['pop']],
      output: 'open the door ["find the key"]',
      hints: ['Two items are added to the end, then the last one is removed.'],
      solution: '`push`, `push`, then `pop`. After two pushes the list is `["find the key", "open the door"]`; `pop` removes and returns "open the door", leaving `["find the key"]`.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Start with an **empty** array called `trophies`. Push `"bronze"`, `"silver"` and `"gold"` onto it. Then you drop one — use `pop()` and store it in a variable called `dropped`. Print `"Dropped:"` with the dropped trophy, then print the `trophies` array.',
      starter: '// Make an empty trophies array\n\n// Push three trophies\n\n// Pop one into dropped\n\n// Print the results\n',
      solutionCode: `const trophies = [];
trophies.push("bronze");
trophies.push("silver");
trophies.push("gold");
const dropped = trophies.pop();
console.log("Dropped:", dropped);
console.log(trophies);`,
      check: { output: 'Dropped: gold\n["bronze", "silver"]' },
      hints: ['An empty array is `[]`.', '`const dropped = trophies.pop();` removes the last item and keeps it.'],
      solution: 'After three pushes the array is `["bronze", "silver", "gold"]`. `pop` removes the last one, "gold", and stores it in `dropped`. Output: `Dropped: gold` then `["bronze", "silver"]`. (You could also push all three at once: `trophies.push("bronze", "silver", "gold");`)'
    },
    {
      id: 'p7', type: 'error',
      q: 'Amir expected `["rope", "lamp"]` but the program prints `2`. Why?',
      code: `let backpack = ["rope"];
backpack = backpack.push("lamp");
console.log(backpack);`,
      options: [
        'Arrays can only hold one item.',
        '`push` should be `pop`.',
        '`push` returns the new length (2), and that number is saved over the array. Just call `backpack.push("lamp");` on its own.',
        'The array must be empty before you push.'
      ],
      answer: 2,
      solutionCode: `const backpack = ["rope"];
backpack.push("lamp");
console.log(backpack);`,
      output: '["rope", "lamp"]',
      hints: ['What does `push` give back?', 'Does `push` need `=` to change the array?'],
      solution: '`push` changes the array by itself and **returns the new length**. Writing `backpack = backpack.push("lamp")` throws the array away and stores the number 2. Call `push` on its own line instead (and now `const` works too).'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'You stack plates: first **blue**, then **red**, then **green**. Which plate does `pop()` take?',
      options: ['blue', 'red', 'green', 'all of them'],
      answer: 2,
      hints: ['Which plate is on top of the pile?'],
      solution: '**green** — it was put on last, so it is on top. Last in, first out!'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Add `"popcorn"` to the end of the `snacks` array, then print the array.',
      starter: 'const snacks = ["crisps"];\n\n// Add popcorn to the end\n\n// Print the array\n',
      solutionCode: `const snacks = ["crisps"];
snacks.push("popcorn");
console.log(snacks);`,
      check: { output: '["crisps", "popcorn"]' },
      hints: ['Use `snacks.push(...)` with the new item in the brackets.'],
      solution: '`snacks.push("popcorn");` adds it to the end, so the array prints as `["crisps", "popcorn"]`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Trace the stack carefully. What is printed?',
      code: `const stack = [];
stack.push(1);
stack.push(2);
stack.pop();
stack.push(3);
stack.push(stack.length);
console.log(stack);`,
      answer: '[1, 3, 2]',
      hints: ['Write the array down after every line.', 'On the last push, what is `stack.length` **before** the new item goes in?'],
      solution: '`[1]` → `[1, 2]` → pop → `[1]` → `[1, 3]`. On the last line, `stack.length` is worked out first (2), then pushed: `[1, 3, 2]`.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: '**Undo button.** Using the `wordHistory` array, write two arrow functions:\n\n- `addWord(word)` pushes the word onto `wordHistory`.\n- `undo()` removes the last word and **returns** it — but if `wordHistory` is empty it returns `"Nothing to undo"`.\n\nThe checker will call your functions and print the results.',
      starter: 'const wordHistory = [];\n\n// Write addWord and undo here\n',
      solutionCode: `const wordHistory = [];

const addWord = (word) => {
  wordHistory.push(word);
};

const undo = () => {
  if (wordHistory.length === 0) {
    return "Nothing to undo";
  }
  return wordHistory.pop();
};`,
      check: {
        output: 'there\n["Hello"]\nHello\nNothing to undo',
        tests: 'addWord("Hello");\naddWord("there");\nconsole.log(undo());\nconsole.log(wordHistory);\nconsole.log(undo());\nconsole.log(undo());'
      },
      hints: ['`undo` should check `wordHistory.length === 0` before popping.', 'You can `return wordHistory.pop();` directly, because `pop` returns the removed item.'],
      solution: '`addWord` just pushes. `undo` first checks whether `wordHistory` is empty (returning the friendly message), otherwise returns whatever `pop()` removed. This is exactly how real undo buttons work — a stack of actions.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Backpack with a limit.** The backpack can hold at most **4** items. Write two arrow functions:\n\n- `pickUp(item)` — if there is room, push the item and print `"Picked up <item> (<count>/4)"`, using the value `push` returns as the count. If the backpack is full, print `"Backpack full! Cannot pick up <item>"`.\n- `useLast()` — if the backpack is empty, print `"Backpack empty!"`; otherwise pop the last item and print `"Used <item>"`.\n\nThen run this exact sequence:\n`pickUp("sword"); pickUp("shield"); pickUp("potion"); pickUp("map"); pickUp("torch"); useLast(); useLast(); pickUp("torch"); console.log(inventory);`',
    starter: 'const inventory = [];\nconst maxItems = 4;\n\n// Write pickUp here\n\n// Write useLast here\n\n// Run the sequence from the question\n',
    solutionCode: `const inventory = [];
const maxItems = 4;

const pickUp = (item) => {
  if (inventory.length < maxItems) {
    const count = inventory.push(item);
    console.log("Picked up " + item + " (" + count + "/" + maxItems + ")");
  } else {
    console.log("Backpack full! Cannot pick up " + item);
  }
};

const useLast = () => {
  if (inventory.length === 0) {
    console.log("Backpack empty!");
  } else {
    const item = inventory.pop();
    console.log("Used " + item);
  }
};

pickUp("sword");
pickUp("shield");
pickUp("potion");
pickUp("map");
pickUp("torch");
useLast();
useLast();
pickUp("torch");
console.log(inventory);`,
    check: { output: 'Picked up sword (1/4)\nPicked up shield (2/4)\nPicked up potion (3/4)\nPicked up map (4/4)\nBackpack full! Cannot pick up torch\nUsed map\nUsed potion\nPicked up torch (3/4)\n["sword", "shield", "torch"]' },
    hints: [
      'In `pickUp`, check `inventory.length < maxItems` before pushing.',
      '`const count = inventory.push(item);` both adds the item **and** gives you the new length to print.',
      'In `useLast`, check for an empty backpack first; otherwise `const item = inventory.pop();` gives you the item to print.'
    ],
    solution: 'The first four pick-ups fit (push returns 1, 2, 3, 4). The torch does not fit, so the "full" message prints. Two `useLast` calls pop "map" and then "potion" — last in, first out. Now there is room, so the torch is pushed and push returns 3. Final backpack: `["sword", "shield", "torch"]`.'
  },
  quiz: [
    {
      q: 'What does `push()` do?',
      options: ['Removes the last item', 'Adds item(s) to the end of the array', 'Adds an item to the start', 'Sorts the array'],
      answer: 1,
      hint: 'Think of putting a plate on top of the pile.',
      explain: '`push()` adds one or more items to the end of the array.'
    },
    {
      q: 'What does `pop()` return?',
      options: ['The new length', 'Nothing at all', 'The item it removed', 'The first item'],
      answer: 2,
      hint: 'It hands you the plate it took off.',
      explain: '`pop()` removes the last item and returns it, so you can store it: `const used = bag.pop();`.'
    },
    {
      q: 'What does this print?',
      code: 'const a = [1, 2];\nconsole.log(a.push(5));',
      options: ['[1, 2, 5]', '5', '2', '3'],
      answer: 3,
      hint: '`push` returns something about the array, not the item.',
      explain: '`push` returns the new length. After adding 5, the array has 3 items, so it prints 3.'
    },
    {
      q: 'In a stack of plates, which plate comes off first?',
      options: ['The last one that was put on', 'The first one that was put on', 'The one in the middle', 'A random one'],
      answer: 0,
      hint: 'LIFO: Last In, …',
      explain: 'Last In, First Out — the plate on top (the most recent one) comes off first, just like `pop()`.'
    },
    {
      q: 'What does this print?',
      code: 'const e = [];\nconsole.log(e.pop());',
      options: ['0', 'An error', 'undefined', '[]'],
      answer: 2,
      hint: 'There is nothing to remove.',
      explain: 'Popping an empty array removes nothing and returns `undefined`. No error happens.'
    }
  ],
  flashcards: [
    { front: 'What does `push()` do and return?', back: 'Adds item(s) to the end; returns the new length.' },
    { front: 'What does `pop()` do and return?', back: 'Removes the last item; returns that item (or `undefined` if empty).' },
    { front: 'What is a stack?', back: 'A list where you add and remove at the same end — Last In, First Out (LIFO), like a pile of plates.' },
    { front: 'Why is `arr = arr.push(x)` a bug?', back: 'push returns the new length, so the array gets replaced by a number.' }
  ],
  summary: [
    '**`push(item)`** adds one or more items to the **end** and returns the new length.',
    '**`pop()`** removes the **last** item and returns it (or `undefined` if the array is empty).',
    'Both change the original array, so they work on `const` arrays — and you never need `arr = arr.push(...)`.',
    'A **method** is a function that belongs to a value, called with a dot and round brackets.',
    'Using push and pop together makes a **stack**: Last In, First Out, like a pile of plates.'
  ]
});
