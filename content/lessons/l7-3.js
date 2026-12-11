JSA.lesson({
  id: 'l7-3',
  title: 'Values',
  objectives: [
    'Store strings, numbers, booleans and `null` as property values.',
    'Store an array as a property value and use array skills on it.',
    'Store another object, or a calculation, or a variable\'s value, as a property value.',
    'Recognise a function stored in an object (a method) and call it.'
  ],
  explanation: [
    'In the last lesson we looked at **keys**. Now for the other half: **values**. Here is the good news — **any** kind of value can go after the colon. One object can mix lots of different types, which is exactly what you need to describe something real.',
    '**Strings** for words and names: `name: "Rowan"`. **Numbers** for counts and measurements: `level: 7`. **Booleans** for yes/no facts: `hasShield: true`. And `null` when something is deliberately empty for now, like `companion: null` (no companion yet).',
    '**Arrays** when one fact is a *list*: `inventory: ["rope", "lantern", "map"]`. Everything you learned about arrays still works: `hero.inventory.length` counts the items, `hero.inventory[0]` gets the first one, and `hero.inventory.includes("map")` checks for a map.',
    '**Objects inside objects** when one fact has its own labelled parts: `stats: { strength: 8, speed: 6 }`. It is an ID card with a smaller card clipped to it. Lesson 7.7 is all about these.',
    '**Calculations and variables.** A value can be worked out: `health: 50 + 25` stores `75`. It can also come from a variable: `name: heroName` stores whatever is in `heroName`. JavaScript works out the value **first**, then stores the answer in the property.',
    '**Functions!** A property can even hold a function: `shout: function () { console.log("For the forest!"); }`. A function stored inside an object is called a **method**. It lets the object *do* something, not just *know* something. You call it with the object name, a dot, the key and brackets: `hero.shout();`. If you print the object, a method shows as `[Function: shout]`. Methods get a whole lesson of their own in 7.6.'
  ],
  keyTerms: [
    { term: 'property value', meaning: 'The data stored under a key. It can be any type: string, number, boolean, null, array, object or function.' },
    { term: 'data type', meaning: 'The kind of a value — for example string (text), number or boolean (true/false).' },
    { term: 'null', meaning: 'A special value that means "deliberately empty" or "nothing here yet".' },
    { term: 'method', meaning: 'A function stored as a property of an object, so the object can do something.' },
    { term: 'nested object', meaning: 'An object stored as a value inside another object.' }
  ],
  realLife: {
    emoji: '🎲',
    title: 'A role-playing game character sheet',
    text: 'In a tabletop adventure game, each player has a **character sheet**. Some boxes hold **words** (*Name: Rowan*), some hold **numbers** (*Level: 7*), some are **tick boxes** (*Has shield: ✔*), one is a **list** (*Inventory: rope, lantern, map*), and there is often a little **table** of stats (*Strength 8, Speed 6*). There may even be a box that says what the character *does* — a special move like a battle cry. One sheet, many kinds of information. A JavaScript object can hold all of these too.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Rowan\'s character sheet: every property holds a different type of value.',
      headers: ['Key', 'Value', 'Type'],
      rows: [
        ['name', '"Rowan"', 'string'],
        ['level', '7', 'number'],
        ['health', '50 + 25 → 75', 'number (worked out first)'],
        ['hasShield', 'true', 'boolean'],
        ['companion', 'null', 'null (empty for now)'],
        ['inventory', '["rope", "lantern", "map"]', 'array'],
        ['stats', '{ strength: 8, speed: 6 }', 'object'],
        ['shout', 'function () { … }', 'function (a method)']
      ]
    },
    {
      type: 'cards',
      caption: 'Pick the value type that fits the fact.',
      items: [
        { emoji: '🔤', title: 'Words → string', text: 'Names, colours, messages: `"Rowan"`' },
        { emoji: '🔢', title: 'Amounts → number', text: 'Levels, scores, ages: `7`' },
        { emoji: '✅', title: 'Yes/no → boolean', text: 'Has it? Is it? `true` or `false`' },
        { emoji: '📋', title: 'A list → array', text: 'Inventory, friends, scores: `["rope", "map"]`' },
        { emoji: '🪪', title: 'Labelled parts → object', text: 'Stats with names: `{ strength: 8 }`' },
        { emoji: '⚡', title: 'An action → function', text: 'Something the object can do: a method' }
      ]
    }
  ],
  syntax: {
    code: `const thing = {
  text: "words",                 // string
  amount: 10,                    // number
  isReady: true,                 // boolean
  nothingYet: null,              // null
  list: ["a", "b", "c"],         // array
  details: { size: 3 },          // object inside an object
  total: 5 + 5,                  // calculated first: stores 10
  copy: someVariable,            // stores the variable's value
  doSomething: function () {     // function → a method
    console.log("Hi!");
  }
};`,
    notes: [
      'The value can be **any** type, and one object can mix many types.',
      'Calculations and variables are worked out **first**; the answer is what gets stored.',
      'Arrays inside objects still use array skills: `thing.list.length`, `thing.list[0]`.',
      'Call a method with brackets: `thing.doSomething();`. Without brackets you only get the function itself.'
    ]
  },
  example: {
    title: 'Rowan the ranger\'s character sheet',
    code: `const heroName = "Rowan";

const hero = {
  name: heroName,
  level: 7,
  health: 50 + 25,
  hasShield: true,
  companion: null,
  inventory: ["rope", "lantern", "map"],
  stats: { strength: 8, speed: 6 },
  shout: function () {
    console.log("For the forest!");
  }
};

console.log(hero);
console.log(hero.inventory.length + " items carried");
console.log("First item: " + hero.inventory[0]);
console.log("Has a map? " + hero.inventory.includes("map"));
console.log(typeof hero.name, typeof hero.level, typeof hero.hasShield);
hero.shout();`,
    output: `{ name: "Rowan", level: 7, health: 75, hasShield: true, companion: null, inventory: ["rope", "lantern", "map"], stats: { strength: 8, speed: 6 }, shout: [Function: shout] }
3 items carried
First item: rope
Has a map? true
string number boolean
For the forest!`
  },
  lineByLine: [
    { code: '  name: heroName,', explain: 'The value comes from a **variable**. JavaScript looks inside `heroName`, finds `"Rowan"`, and stores that.' },
    { code: '  health: 50 + 25,', explain: 'A **calculation** as a value. JavaScript works out `75` first, and only the answer is stored — the object never remembers the sum.' },
    { code: '  companion: null,', explain: '`null` means "deliberately empty". Rowan has no companion yet, but the key is there ready to be filled in later.' },
    { code: '  inventory: ["rope", "lantern", "map"],', explain: 'An **array** as a value, because the inventory is a list of things.' },
    { code: '  stats: { strength: 8, speed: 6 },', explain: 'An **object** as a value — a small labelled card clipped onto the big one.' },
    { code: '  shout: function () { … }', explain: 'A **function** as a value. Because it lives inside an object, it is called a **method**.' },
    { code: 'console.log(hero);', explain: 'Printing the object shows every value in its own style: text in quotes, the array in `[ ]`, the inner object in `{ }`, and the method as `[Function: shout]`.' },
    { code: 'console.log(hero.inventory.length + " items carried");', explain: '`hero.inventory` is an array, so `.length` works on it just like any other array: `3`.' },
    { code: 'console.log("Has a map? " + hero.inventory.includes("map"));', explain: '`includes` checks the array inside the object and gives `true`.' },
    { code: 'hero.shout();', explain: 'Call the method: object name, dot, key, **brackets**. The function runs and prints `For the forest!`.' }
  ],
  mistakes: [
    {
      title: 'Forgetting quotes around a text value',
      wrong: `const archer = { name: "Lina", weapon: bow };`,
      right: `const archer = { name: "Lina", weapon: "bow" };`,
      why: 'Without quotes, JavaScript thinks `bow` is the name of a **variable** and looks for it. There is no such variable, so you get *ReferenceError: bow is not defined*. Text values always need quotes.'
    },
    {
      title: 'Storing a number as text',
      wrong: `const knight = { level: "4" };
console.log(knight.level + 1);   // 41`,
      right: `const knight = { level: 4 };
console.log(knight.level + 1);   // 5`,
      why: '`"4"` in quotes is **text**, so `+ 1` joins it to make `"41"` instead of adding. If a value is an amount you will do maths with, store it as a number — no quotes.'
    },
    {
      title: 'Putting true or false in quotes',
      wrong: `const hero = { hasShield: "false" };
if (hero.hasShield) {
  console.log("Shield up!");   // runs — oops!
}`,
      right: `const hero = { hasShield: false };
if (hero.hasShield) {
  console.log("Shield up!");   // does not run
}`,
      why: '`"false"` in quotes is a non-empty **string**, and every non-empty string is *truthy*. So the `if` runs even though you meant "no shield". Booleans never have quotes.'
    },
    {
      title: 'Forgetting the brackets when calling a method',
      wrong: `hero.shout;`,
      right: `hero.shout();`,
      why: 'Without `()`, you only *mention* the function — it does not run, so nothing is printed. The brackets mean "run it now".'
    }
  ],
  teacher: {
    overview: 'The message: **a property value can be anything**. Students should leave able to choose a sensible type for each fact, use array skills on an array inside an object, and recognise a method when they see one. Methods and nested objects are only *previewed* here — no need to go deep yet.',
    script: [
      'Draw an empty character sheet with eight boxes. Let the students invent a hero together: name, level, health, has shield?, companion, inventory, stats, battle cry.',
      'For each box ask: "Is this words, an amount, a yes/no, a list, or labelled parts?" Write the matching JavaScript value next to it.',
      'Say: "One object can mix all of these. That is the whole point — real things have different kinds of facts."',
      'Run the example. Point at the printed object and ask them to find: the array, the inner object, and the method.',
      'Ask: "What is stored in `health` — the sum or the answer?" (The answer, 75.) Change it to `50 + 50` and run again.',
      'Show `hero.inventory.length`, `hero.inventory[0]` and `.includes("map")`. Say: "Once you have reached the array, it is just an array. All your Level 6 skills work."',
      'Show the `"4" + 1` mistake and the `"false"` mistake. Ask them to predict before running. Link back to truthy and falsy from Level 3.',
      'Say: "A function inside an object is called a method. Call it with brackets." Remove the brackets and run to show nothing happens. Then practice and quiz.'
    ],
    questionsToAsk: [
      'What type should a phone number be: string or number? (String — it can start with 0 and has spaces, and you never do maths with it.)',
      'What does `{ total: 3 + 4 }` store? (7 — the answer, not the sum.)',
      'If `bag.items` is an array, how do you count the items? (`bag.items.length`)',
      'What do we call a function stored in an object? (A method.)',
      'Why is `hasShield: "false"` a bug? (It is a non-empty string, which is truthy.)'
    ],
    watchFor: [
      'Quotes around numbers and booleans "just to be safe".',
      'Missing quotes around text, causing a ReferenceError.',
      'Thinking the object remembers the calculation rather than the result.',
      'Calling methods without brackets.'
    ],
    explorerTips: 'Use colour-coded sticky notes: one colour per type (text, number, yes/no, list). Students sort facts about a character into colours before writing any code. Build the object one property at a time and print after each addition. Keep methods to one simple example.',
    challengerTips: 'Ask them to design a character with a nested `stats` object and an array, then write lines that combine them (e.g. "strength plus number of items"). Discuss `typeof null` being `"object"` as a famous JavaScript quirk. Let them try the bard method question and the challenge.'
  },
  explorer: {
    analogy: 'Think of a **school bag** with labelled pockets. Each pocket can hold something different:\n\n- the *name tag* pocket holds **words** → a string\n- the *pens* pocket holds **an amount** → a number\n- the *PE kit packed?* pocket holds **yes or no** → a boolean\n- the *books* pocket holds **a pile of books** → an array\n- the *pencil case* pocket holds **a smaller bag with its own pockets** → an object\n\nOne bag, lots of different kinds of things — just like one object with lots of different kinds of values.'
  },
  challenger: {
    deeper: 'Because a value is worked out **when the object is created**, it does not stay linked to the variables used to make it. If you change `heroName` afterwards, `hero.name` does **not** change — it stored a copy of the text. Also notice `typeof`: a famous quirk is that `typeof null` gives `"object"`, even though `null` means "nothing". It is an old mistake in JavaScript that can never be fixed, because fixing it would break millions of websites. To spot an array, `typeof` is no help either — it also says `"object"`.',
    code: `let heroName = "Rowan";
const hero = { name: heroName, level: 2 * 3 };
heroName = "Ash";
console.log(hero.name);
console.log(hero.level);
console.log(typeof null);
console.log(typeof hero.name);`,
    output: `Rowan
6
object
string`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'In this object, which property holds a **boolean**?',
      code: `const robot = { model: "RX-9", batteries: 4, isCharging: false, parts: ["arm", "wheel"] };`,
      options: ['model', 'batteries', 'parts', 'isCharging'],
      answer: 3,
      hints: ['A boolean is only ever `true` or `false`.'],
      solution: '`isCharging` holds `false`, which is a **boolean**. `model` is a string, `batteries` is a number and `parts` is an array.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `const robot = { model: "RX-9", batteries: 2 + 2, parts: ["arm", "wheel"] };
console.log(robot);`,
      answer: '{ model: "RX-9", batteries: 4, parts: ["arm", "wheel"] }',
      hints: ['Is `2 + 2` stored as a sum, or as its answer?', 'Arrays inside objects print with square brackets.'],
      solution: 'It prints `{ model: "RX-9", batteries: 4, parts: ["arm", "wheel"] }`. The sum `2 + 2` is worked out first, so `4` is stored. The array prints in square brackets with its text in quotes.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so `spells` holds an **array** of three spells. The program prints how many there are.',
      code: `const wizard = {
  name: "Ember",
  spells: ___"fireball", "shield", "glow"___
};
console.log(wizard.spells.length);`,
      blanks: [['['], [']']],
      output: '3',
      hints: ['Which brackets make an array?'],
      solution: 'Square brackets make an array: `["fireball", "shield", "glow"]`. Then `wizard.spells.length` counts the items: **3**.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: all the values inside one object must be the same type.',
      answer: false,
      hints: ['Think of Rowan\'s character sheet.'],
      solution: '**False.** One object can mix strings, numbers, booleans, arrays, other objects and functions. That is what makes objects so good at describing real things.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'What will this print?',
      code: `const knight = { name: "Sir Pip", level: "4" };
console.log(knight.level + 1);`,
      options: ['5', '41', 'NaN', 'An error'],
      answer: 1,
      hints: ['Look closely: is the level a number or text?', 'What does `+` do when one side is text?'],
      solution: 'It prints **41**. The level is stored as the **text** `"4"`, so `+` joins `"4"` and `1` together. Storing `level: 4` (no quotes) would give `5`.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code crashes with *ReferenceError: bow is not defined*. Why?',
      code: `const archer = { name: "Lina", weapon: bow, arrows: 12 };
console.log(archer);`,
      options: [
        'Objects cannot hold more than two properties.',
        '`arrows` should be in quotes.',
        '`weapon` is a reserved word.',
        '`bow` has no quotes, so JavaScript looks for a variable called bow.'
      ],
      answer: 3,
      solutionCode: `const archer = { name: "Lina", weapon: "bow", arrows: 12 };
console.log(archer);`,
      output: '{ name: "Lina", weapon: "bow", arrows: 12 }',
      hints: ['Which value is text but has no quotes?'],
      solution: 'Text values need quotes. Without them, `bow` is treated as a variable name, and no such variable exists. Writing `"bow"` fixes it.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Create an object called `pirate` with: `name` `"Captain Coral"` (string), `crew` `9` (number), `hasMap` `true` (boolean) and `treasure` holding the array `["coins", "pearl"]`. Then print `pirate.treasure` and, on the next line, `pirate.crew`.',
      starter: '// Create the pirate object\n\n// Print the treasure, then the crew\n',
      solutionCode: `const pirate = {
  name: "Captain Coral",
  crew: 9,
  hasMap: true,
  treasure: ["coins", "pearl"]
};
console.log(pirate.treasure);
console.log(pirate.crew);`,
      check: { output: '["coins", "pearl"]\n9' },
      hints: ['Only the text values need quotes — and the text inside the array.', 'Use two `console.log` lines with dot notation.'],
      solution: 'Each property uses the right type. Printing `pirate.treasure` shows the whole array `["coins", "pearl"]`, and `pirate.crew` prints `9`.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'What type is the value of `lives` in `{ lives: 3 }`?',
      options: ['string', 'number', 'boolean', 'array'],
      answer: 1,
      hints: ['Does the 3 have quotes around it?'],
      solution: '`3` has no quotes, so it is a **number**. `"3"` with quotes would be a string.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const dragon = { name: "Smoulder", colours: ["red", "gold"] };
console.log(dragon.colours[1]);`,
      answer: 'gold',
      hints: ['`dragon.colours` is an array.', 'Array positions start at 0.'],
      solution: '`dragon.colours` is the array `["red", "gold"]`, and position `[1]` is the **second** item: **gold**.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Each value is worked out before it is stored. What is printed?',
      code: `const base = 10;
const golem = {
  power: base * 3,
  isAwake: base > 20,
  title: "Golem " + base
};
console.log(golem);`,
      answer: '{ power: 30, isAwake: false, title: "Golem 10" }',
      hints: ['Work out each value on its own first.', '`base > 20` is a comparison. What type of answer does a comparison give?'],
      solution: '`base * 3` is `30`. `base > 20` asks "is 10 bigger than 20?" — the answer is the boolean `false`. `"Golem " + base` joins to `"Golem 10"`. Output: `{ power: 30, isAwake: false, title: "Golem 10" }`.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Create an object called `bard` with a `name` of `"Melody"` and a `sing` property that holds a **function** printing `La la la!`. Then call the method **twice**.',
      starter: 'const bard = {\n  // add name and sing here\n};\n\n// Call sing twice\n',
      solutionCode: `const bard = {
  name: "Melody",
  sing: function () {
    console.log("La la la!");
  }
};

bard.sing();
bard.sing();`,
      check: { output: 'La la la!\nLa la la!' },
      hints: ['The value of `sing` is `function () { ... }`.', 'Call it with the object name, a dot, the key and brackets: `bard.sing();`'],
      solution: 'The `sing` property holds a function, which makes it a **method**. `bard.sing();` runs it; doing that twice prints the line twice. Do not forget the comma after `"Melody"`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Build a character sheet.** Create an object called `hero` with:\n- `name`: `"Nova"`\n- `level`: `1`\n- `isAlive`: `true`\n- `backpack`: an array holding `"torch"` and `"apple"`\n- `stats`: an object with `attack` `5` and `defence` `3`\n\nThen print exactly these three lines:\n`Nova (level 1) carries 2 items.`\n`Attack + defence = 8`\n`Has a torch? true`\n\nUse the object\'s properties to build each line — do not just type the numbers!',
    starter: '// 1. Build the hero object\n\n// 2. Print the three lines using the hero\'s properties\n',
    solutionCode: `const hero = {
  name: "Nova",
  level: 1,
  isAlive: true,
  backpack: ["torch", "apple"],
  stats: { attack: 5, defence: 3 }
};

console.log(hero.name + " (level " + hero.level + ") carries " + hero.backpack.length + " items.");
console.log("Attack + defence = " + (hero.stats.attack + hero.stats.defence));
console.log("Has a torch? " + hero.backpack.includes("torch"));`,
    check: { output: 'Nova (level 1) carries 2 items.\nAttack + defence = 8\nHas a torch? true' },
    hints: [
      'The number of items is the length of the backpack array: `hero.backpack.length`.',
      '`hero.stats` is an object, so `hero.stats.attack` reaches inside it.',
      'Put the addition in brackets, `(hero.stats.attack + hero.stats.defence)`, so it is added before being joined to the text. Use `includes` for the torch.'
    ],
    solution: 'The object mixes five types of value. `hero.backpack.length` counts the array, `hero.stats.attack` reaches into the inner object, and `hero.backpack.includes("torch")` gives `true`. The brackets around the addition make JavaScript add `5 + 3` first; without them it would join `"5"` and `"3"` into `"53"`.'
  },
  quiz: [
    {
      q: 'Which of these can be a property value?',
      options: ['Only strings', 'Only strings and numbers', 'Any type: strings, numbers, booleans, arrays, objects or functions', 'Only arrays'],
      answer: 2,
      hint: 'Think about everything on Rowan\'s character sheet.',
      explain: 'A property value can be **any** type, and one object can mix them all.'
    },
    {
      q: 'What does this print?',
      code: 'const bag = { items: ["pen", "ruler"] };\nconsole.log(bag.items.length);',
      options: ['1', '2', 'items', 'undefined'],
      answer: 1,
      hint: '`bag.items` is an array. What does `.length` count?',
      explain: '`bag.items` is an array with two items, so `.length` is **2**.'
    },
    {
      q: 'What do we call a function stored in an object?',
      options: ['A method', 'A key', 'A loop', 'An index'],
      answer: 0,
      hint: 'It lets the object *do* something.',
      explain: 'A function stored as a property is called a **method**.'
    },
    {
      q: 'In `{ score: "10" }`, what type is the value?',
      options: ['number', 'boolean', 'object', 'string'],
      answer: 3,
      hint: 'Look for quotes.',
      explain: 'The quotes make `"10"` a **string**, even though it looks like a number.'
    },
    {
      q: 'What does `console.log(cat);` show for `const cat = { meow: function () {} };`?',
      options: ['{ meow }', 'meow', '{ meow: [Function: meow] }', 'undefined'],
      answer: 2,
      hint: 'How does the console show a function?',
      explain: 'Functions print as `[Function: name]`, so the object shows as `{ meow: [Function: meow] }`.'
    }
  ],
  flashcards: [
    { front: 'What can a property value be?', back: 'Anything: string, number, boolean, null, array, object or function.' },
    { front: 'What does `{ total: 3 + 4 }` store?', back: 'The answer, `7` — values are worked out before they are stored.' },
    { front: 'What is a method?', back: 'A function stored as a property of an object. Call it with brackets: `hero.shout()`.' },
    { front: 'How do you count an array stored in `hero.inventory`?', back: '`hero.inventory.length`' }
  ],
  summary: [
    'Any type of value can be stored in a property, and one object can mix many types.',
    'Choose the type that fits the fact: words → string, amounts → number, yes/no → boolean, lists → array.',
    'An array inside an object still works like an array: `hero.inventory.length`, `hero.inventory[0]`.',
    'Values can be calculations or variables — the answer is worked out first, then stored.',
    'A function stored in an object is a **method**; call it with brackets: `hero.shout();`.'
  ]
});
