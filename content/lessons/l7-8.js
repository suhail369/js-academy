JSA.lesson({
  id: 'l7-8',
  title: 'Real-World Object Examples',
  objectives: [
    'Model a real thing as an object by choosing sensible keys and value types.',
    'Use `Object.keys`, `Object.values` and `Object.entries` to turn an object into arrays.',
    'Loop through every property of an object with `for...in`.',
    'Search an array of objects with a loop, and work out counts and totals.'
  ],
  explanation: [
    'Almost every real program is built from objects. A game has player objects. A shop has product objects. A space agency has mission objects. **Modelling** something means deciding which facts matter, choosing a key for each one, and picking the right type of value. A mission might be `{ name: "Comet Chaser", crew: 4, days: 12, success: true }`.',
    'Sometimes you want to work with **every** property of an object without typing each key. JavaScript has a built-in helper object called `Object` with three handy tools:\n- `Object.keys(mission)` → an **array of the keys**: `["name", "crew", "days", "success"]`\n- `Object.values(mission)` → an **array of the values**: `["Comet Chaser", 4, 12, true]`\n- `Object.entries(mission)` → an **array of pairs**, each a little array `[key, value]`: `[["name", "Comet Chaser"], ["crew", 4], …]`',
    'Because these tools give you **arrays**, all your array skills work on them: `Object.keys(mission).length` counts the properties, `Object.values(mission).includes(true)` checks the values, and `for...of` loops through them. With `Object.entries`, each pair is an array, so `pair[0]` is the key and `pair[1]` is the value.',
    '**The `for...in` loop** visits every **key** of an object, one at a time: `for (const key in mission) { … }`. Each time round, `key` holds one key name as text. To get the value, use **bracket notation**: `mission[key]` (dot notation would look for a key literally called "key"). Remember: **`for...in` is for objects**, **`for...of` is for arrays**.',
    '**Searching an array of objects.** To find one mission by name, loop through the array and compare each object\'s `name`. If it matches, **return** it straight away. Only **after** the loop has finished — when every mission has been checked — do you know it was not found.',
    '**Counts and totals.** Start a variable at `0` before the loop. Inside the loop, add each object\'s number (`totalCrew += mission.crew;`) or add 1 when something is true (`if (mission.success) { successes++; }`). To find the "best" one, keep the best object so far and replace it when you find a better one.'
  ],
  keyTerms: [
    { term: 'model (verb)', meaning: 'To describe a real thing in code by choosing which facts to store and how.' },
    { term: 'Object.keys()', meaning: 'A built-in tool that gives an array of an object\'s keys.' },
    { term: 'Object.values()', meaning: 'A built-in tool that gives an array of an object\'s values.' },
    { term: 'Object.entries()', meaning: 'A built-in tool that gives an array of `[key, value]` pairs.' },
    { term: 'for...in', meaning: 'A loop that visits every key of an object: `for (const key in obj) { … }`.' },
    { term: 'search', meaning: 'Looking through a collection, one item at a time, to find an item that matches.' }
  ],
  realLife: {
    emoji: '🚀',
    title: 'Mission control',
    text: 'At mission control, every space mission has a **mission file** with the same headings: *Name*, *Crew*, *Days*, *Success?*. Staff do three kinds of job with these files: **read every heading** in one file (that is `for...in` or `Object.keys`), **search** the filing cabinet for one mission by name, and **add up** numbers across all files ("How many astronauts have we sent in total?"). In a kitchen it is the same: a recipe card lists each **ingredient** (the key) and its **amount** (the value), and the cook reads down the list one pair at a time — that is `Object.entries`.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Three tools that turn an object into arrays. Example: const recipe = { flour: 200, sugar: 100, eggs: 2 };',
      headers: ['Tool', 'Gives you', 'Result'],
      rows: [
        ['Object.keys(recipe)', 'the keys', '["flour", "sugar", "eggs"]'],
        ['Object.values(recipe)', 'the values', '[200, 100, 2]'],
        ['Object.entries(recipe)', '[key, value] pairs', '[["flour", 200], ["sugar", 100], ["eggs", 2]]']
      ]
    },
    {
      type: 'flow',
      caption: 'Searching an array of objects',
      nodes: [
        { kind: 'start', text: 'Start: look for a mission name' },
        { kind: 'process', text: 'Take the next mission from the array' },
        { kind: 'decision', text: 'Does mission.name match?', yes: 'Return this mission — done!', no: 'Keep going' },
        { kind: 'decision', text: 'Any missions left?', yes: 'Go back and take the next one', no: 'Leave the loop' },
        { kind: 'end', text: 'After the loop: return "not found"' }
      ]
    }
  ],
  syntax: {
    code: `Object.keys(obj)        // ["key1", "key2", ...]
Object.values(obj)      // [value1, value2, ...]
Object.entries(obj)     // [["key1", value1], ["key2", value2], ...]

for (const key in obj) {          // visit every key of an object
  console.log(key, obj[key]);     // brackets to get the value
}

for (const item of list) {        // search an array of objects
  if (item.name === target) {
    return item;                  // found it!
  }
}
return null;                      // only after checking everything`,
    notes: [
      '`Object.keys/values/entries` all return **arrays**, so array skills work on them.',
      'In `for...in`, the loop variable is the **key**; use `obj[key]` for the value.',
      '`for...in` is for objects; `for...of` is for arrays.',
      'When searching, put the "not found" result **after** the loop, not inside it.'
    ]
  },
  example: {
    title: 'Mission control report',
    code: `const missions = [
  { name: "Comet Chaser", crew: 4, days: 12, success: true },
  { name: "Moon Garden", crew: 6, days: 30, success: true },
  { name: "Dust Devil", crew: 3, days: 8, success: false },
  { name: "Ring Rider", crew: 5, days: 21, success: true }
];

const first = missions[0];
console.log(Object.keys(first));
console.log(Object.values(first));

for (const key in first) {
  console.log(key + " -> " + first[key]);
}

let totalCrew = 0;
let successes = 0;
for (const mission of missions) {
  totalCrew += mission.crew;
  if (mission.success) {
    successes++;
  }
}
console.log("Total crew: " + totalCrew);
console.log("Successful missions: " + successes + " of " + missions.length);

let longest = missions[0];
for (const mission of missions) {
  if (mission.days > longest.days) {
    longest = mission;
  }
}
console.log("Longest mission: " + longest.name + " (" + longest.days + " days)");`,
    output: `["name", "crew", "days", "success"]
["Comet Chaser", 4, 12, true]
name -> Comet Chaser
crew -> 4
days -> 12
success -> true
Total crew: 18
Successful missions: 3 of 4
Longest mission: Moon Garden (30 days)`
  },
  lineByLine: [
    { code: 'const first = missions[0];', explain: 'Grab the first mission object so we can look at its properties.' },
    { code: 'console.log(Object.keys(first));', explain: '`Object.keys` gives an **array of the keys**, in the order they were written.' },
    { code: 'console.log(Object.values(first));', explain: '`Object.values` gives an **array of the values** in the same order.' },
    { code: 'for (const key in first) {', explain: '`for...in` visits each key. First time round `key` is `"name"`, then `"crew"`, and so on.' },
    { code: '  console.log(key + " -> " + first[key]);', explain: '`first[key]` uses **brackets** because the key is in a variable. It prints each key with its value.' },
    { code: '  totalCrew += mission.crew;', explain: 'A **running total**: each mission\'s crew is added on. 4 + 6 + 3 + 5 = 18.' },
    { code: '  if (mission.success) {', explain: 'A **count**: `successes++` only runs when the mission was a success. Three were, so `successes` ends at 3.' },
    { code: 'let longest = missions[0];', explain: 'Start by assuming the first mission is the longest…' },
    { code: '  if (mission.days > longest.days) {', explain: '…then, whenever a longer mission turns up, `longest = mission;` swaps it in. At the end, `longest` holds the **whole object** for Moon Garden.' }
  ],
  mistakes: [
    {
      title: 'Using dot notation with the for...in key',
      wrong: `for (const key in first) {
  console.log(first.key);   // undefined, undefined, ...
}`,
      right: `for (const key in first) {
  console.log(first[key]);
}`,
      why: '`first.key` looks for a property literally called *"key"*. The loop variable holds the key name as text, so you need brackets: `first[key]`.'
    },
    {
      title: 'Using for...of on a plain object',
      wrong: `const recipe = { flour: 200, sugar: 100 };
for (const item of recipe) {
  console.log(item);
}`,
      right: `const recipe = { flour: 200, sugar: 100 };
for (const item in recipe) {
  console.log(item);
}`,
      why: '`for...of` only works on lists like arrays, so this gives *TypeError: recipe is not iterable*. Use `for...in` for objects — or loop over `Object.keys(recipe)` with `for...of`.'
    },
    {
      title: 'Calling keys on the object itself',
      wrong: `console.log(recipe.keys());`,
      right: `console.log(Object.keys(recipe));`,
      why: 'The tool belongs to the built-in `Object` helper, not to your object. `recipe.keys()` gives *TypeError: recipe.keys is not a function*. Pass your object into `Object.keys( )`.'
    },
    {
      title: 'Saying "not found" too early',
      wrong: `function findMission(name) {
  for (const mission of missions) {
    if (mission.name === name) {
      return mission;
    } else {
      return "Not found";
    }
  }
}`,
      right: `function findMission(name) {
  for (const mission of missions) {
    if (mission.name === name) {
      return mission;
    }
  }
  return "Not found";
}`,
      why: '`return` ends the function straight away. With the `else` inside the loop, only the **first** mission is ever checked. Put "not found" **after** the loop, so it only runs once every mission has been checked.'
    }
  ],
  teacher: {
    overview: 'This lesson pulls Level 7 together with **real-world patterns**: turning objects into arrays (`Object.keys/values/entries`), visiting every key (`for...in`), and the three classic jobs on an array of objects — **search**, **count/total** and **find the best**. These exact patterns power the Football Card project next.',
    script: [
      'Spread four paper "mission files" on the table, each with Name, Crew, Days, Success. Say: "Mission control has three jobs today: read a file, find a file, and add up all the files."',
      'Job 1 — read a file. Point at each heading in turn and say the value. Say: "That is `for...in`: visit every key." Run the `for...in` part of the example.',
      'Show `Object.keys` and `Object.values`. Ask: "What type of thing do they give back?" (Arrays.) Say: "So we can use `.length`, `includes`, `join` and `for...of` on them."',
      'Show `Object.entries` with a recipe: write `[["flour", 200], ["sugar", 100]]`. Ask: "What is `pairs[1][0]`?" ("sugar")',
      'Job 2 — find a file. Have a student search the paper files one at a time for "Dust Devil". Say: "If I check the first file and it is not a match, can I already say \'not found\'?" (No!) Show the early-return mistake.',
      'Job 3 — add up. Ask a student to keep a running total of crew on a mini whiteboard as you flip through files. Then count successes. Run that part of the example.',
      'Show "find the best": keep the longest mission so far in your hand and swap it when you find a longer one.',
      'Practice, then the quiz. The recipe-scaler challenge is a great bridge to the project.'
    ],
    questionsToAsk: [
      'What does `Object.keys(obj).length` tell you? (How many properties the object has.)',
      'In `for (const key in pet)`, why do we write `pet[key]` and not `pet.key`? (The key is in a variable; dot would look for a key called "key".)',
      'Which loop is for arrays and which is for objects? (`for...of` for arrays, `for...in` for objects.)',
      'When searching, where does the "not found" line go? (After the loop.)',
      'What should a running total start at? (0)'
    ],
    watchFor: [
      'Using `for...of` directly on an object.',
      'Writing `obj.key` inside a `for...in` loop.',
      'Writing `obj.keys()` instead of `Object.keys(obj)`.',
      'Putting `return "not found"` in an `else` inside the loop.'
    ],
    explorerTips: 'Use paper mission files and do every job physically before coding it. Start with `Object.keys` and `for...in` on one small object, then move on to totals. For searching, keep to printing "Found it!" rather than returning objects at first.',
    challengerTips: 'Ask them to write a `tally` function that counts words using an object as a scoreboard (`counts[word]++`). Then set the recipe scaler, which builds a brand-new object inside a `for...in` loop. Ask: "Why does the original recipe not change?"'
  },
  explorer: {
    analogy: 'Think of a **recipe card**:\n\n- `Object.keys(recipe)` is reading down **only the ingredient names**: flour, sugar, eggs.\n- `Object.values(recipe)` is reading down **only the amounts**: 200, 100, 2.\n- `Object.entries(recipe)` is reading **each line in full**: flour 200, sugar 100, eggs 2.\n- `for...in` is running your finger down the card, stopping at each ingredient.\n\nAnd searching a pile of recipe cards for "pancakes"? You check them **one by one** — and you only say "not here" after checking the **whole pile**.'
  },
  challenger: {
    deeper: 'An object can be used as a **tally chart**: the keys are the things you are counting and the values are the counts. If the key is already there, add 1; if not, create it with 1. Because the key comes from a variable, you use brackets: `counts[word]`. This pattern turns up everywhere — counting votes, counting card positions, counting letters. Also notice that `Object.entries` lets you loop over keys **and** values together with `for...of`, reading `pair[0]` and `pair[1]` (in Level 9 you will learn a neater way to unpack pairs).',
    code: `function tally(words) {
  const counts = {};
  for (const word of words) {
    if (word in counts) {
      counts[word]++;
    } else {
      counts[word] = 1;
    }
  }
  return counts;
}

const votes = tally(["pizza", "tacos", "pizza", "curry", "pizza", "tacos"]);
console.log(votes);
for (const pair of Object.entries(votes)) {
  console.log(pair[0] + ": " + pair[1]);
}`,
    output: `{ pizza: 3, tacos: 2, curry: 1 }
pizza: 3
tacos: 2
curry: 1`
  },
  practice: [
    {
      id: 'p1', type: 'predict',
      q: 'What will this print?',
      code: `const recipe = { flour: 200, sugar: 100, eggs: 2 };
console.log(Object.keys(recipe));
console.log(Object.values(recipe));`,
      answer: '["flour", "sugar", "eggs"]\n[200, 100, 2]',
      hints: ['`Object.keys` gives the labels; `Object.values` gives what is stored under them.', 'Both give back arrays.'],
      solution: '`Object.keys` gives the array of keys `["flour", "sugar", "eggs"]`, and `Object.values` gives the array of values `[200, 100, 2]`, in the same order.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'What does `Object.keys(car).length` tell you?',
      options: ['The value of the first property', 'How many properties `car` has', 'The length of the longest key', 'Whether `car` is empty text'],
      answer: 1,
      hints: ['`Object.keys(car)` is an array of the keys. What does `.length` of an array count?'],
      solution: '`Object.keys(car)` is an array with one entry per key, so its `.length` is **the number of properties** in `car`.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the loop prints every property of the pizza order as `key: value`.',
      code: `const pizza = { size: "large", slices: 8, cheesy: true };
for (const key ___ pizza) {
  console.log(key + ": " + pizza[___]);
}`,
      blanks: [['in'], ['key']],
      output: 'size: large\nslices: 8\ncheesy: true',
      hints: ['Which loop visits the keys of an object?', 'The key is in a variable — what goes inside the brackets?'],
      solution: '`for (const key in pizza)` visits each key, and `pizza[key]` reads the value for the current key. Output: `size: large`, `slices: 8`, `cheesy: true`.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: `for...of` can loop directly over a plain object like `{ a: 1, b: 2 }`.',
      answer: false,
      hints: ['Which loop did we say is for objects, and which is for arrays?'],
      solution: '**False.** `for...of` works on arrays (and other lists), but a plain object gives *TypeError: … is not iterable*. Use `for...in`, or loop over `Object.keys(obj)` with `for...of`.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'What will this print?',
      code: `const smoothie = { banana: 1, strawberries: 6 };
const pairs = Object.entries(smoothie);
console.log(pairs);
console.log(pairs[1][0] + " x" + pairs[1][1]);`,
      answer: '[["banana", 1], ["strawberries", 6]]\nstrawberries x6',
      hints: ['`Object.entries` gives an array of little `[key, value]` arrays.', '`pairs[1]` is the second pair. Inside it, `[0]` is the key and `[1]` is the value.'],
      solution: '`pairs` is `[["banana", 1], ["strawberries", 6]]`. `pairs[1]` is `["strawberries", 6]`, so `pairs[1][0]` is `"strawberries"` and `pairs[1][1]` is `6`. Joined: **strawberries x6**.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This function should find Krell, but it prints `Not found`. What is wrong?',
      code: `const planets = [
  { name: "Zorbit", rings: 2 },
  { name: "Plumo", rings: 0 },
  { name: "Krell", rings: 5 }
];

function findPlanet(target) {
  for (const planet of planets) {
    if (planet.name === target) {
      return planet;
    } else {
      return "Not found";
    }
  }
}

console.log(findPlanet("Krell"));`,
      options: [
        'The `else` returns "Not found" after checking only the first planet. The "Not found" return should go after the loop.',
        'The loop should be `for...in` because planets is an array.',
        'You cannot compare strings with `===`.',
        'Objects inside arrays cannot be returned from functions.'
      ],
      answer: 0,
      solutionCode: `const planets = [
  { name: "Zorbit", rings: 2 },
  { name: "Plumo", rings: 0 },
  { name: "Krell", rings: 5 }
];

function findPlanet(target) {
  for (const planet of planets) {
    if (planet.name === target) {
      return planet;
    }
  }
  return "Not found";
}

console.log(findPlanet("Krell"));`,
      output: '{ name: "Krell", rings: 5 }',
      hints: ['Trace it: what happens on the very first time round the loop?', '`return` ends the whole function immediately.'],
      solution: 'On the first loop, Zorbit does not match, so the `else` returns "Not found" and the function stops — Krell is never checked. Moving `return "Not found";` to **after** the loop fixes it, and the function returns `{ name: "Krell", rings: 5 }`.'
    },
    {
      id: 'p7', type: 'code',
      q: 'The snack stall\'s `basket` is an array of objects. Use a loop to work out the total cost (each item\'s `price` × `qty`) and print `Total: 23 coins`.',
      starter: 'const basket = [\n  { item: "apple", price: 2, qty: 4 },\n  { item: "juice", price: 3, qty: 3 },\n  { item: "flapjack", price: 6, qty: 1 }\n];\n\n// Work out the total, then print it\n',
      solutionCode: `const basket = [
  { item: "apple", price: 2, qty: 4 },
  { item: "juice", price: 3, qty: 3 },
  { item: "flapjack", price: 6, qty: 1 }
];

let total = 0;
for (const line of basket) {
  total += line.price * line.qty;
}
console.log("Total: " + total + " coins");`,
      check: { output: 'Total: 23 coins' },
      hints: ['Start a `total` at 0 before the loop.', 'Inside the loop, add `price * qty` for the current item.'],
      solution: 'A running total starts at 0. Each item adds its `price * qty`: 2 × 4 = 8, 3 × 3 = 9, 6 × 1 = 6. 8 + 9 + 6 = **23**.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const rocket = { name: "Sky Pea", stages: 2, crew: 3 };
for (const key in rocket) {
  console.log(key);
}`,
      answer: 'name\nstages\ncrew',
      hints: ['In a `for...in` loop, the loop variable holds each **key**.'],
      solution: '`for...in` visits each key, and we only print the key, so it prints **name**, **stages** and **crew**, one per line.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Use `Object.keys` to print how many properties the `rover` object has.',
      starter: 'const rover = { name: "Dusty", wheels: 6, speed: 4, hasCamera: true };\n\n// Print the number of properties\n',
      solutionCode: `const rover = { name: "Dusty", wheels: 6, speed: 4, hasCamera: true };
console.log(Object.keys(rover).length);`,
      check: { output: '4' },
      hints: ['`Object.keys(rover)` gives an array of keys.', 'How do you count the items in an array?'],
      solution: '`Object.keys(rover)` is `["name", "wheels", "speed", "hasCamera"]`, and its `.length` is **4**.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Trace the loop carefully. What is printed?',
      code: `const scores = { Maya: 12, Leo: 9, Zara: 15, Amir: 15 };
let best = "";
let bestScore = 0;
for (const player in scores) {
  if (scores[player] > bestScore) {
    best = player;
    bestScore = scores[player];
  }
}
console.log(best + " wins with " + bestScore);
console.log(Object.values(scores).includes(9));`,
      answer: 'Zara wins with 15\ntrue',
      hints: ['The comparison is `>`, not `>=`. What happens when Amir also has 15?', '`Object.values(scores)` is an array of the numbers.'],
      solution: 'Maya (12) beats 0, Leo (9) does not beat 12, Zara (15) beats 12. Amir also has 15, but `15 > 15` is **false**, so Zara stays the winner: **Zara wins with 15**. `Object.values(scores)` is `[12, 9, 15, 15]`, which includes 9: **true**.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write a function `tally(words)` that takes an array of words and **returns an object** counting how many times each word appears, in the order each word is first seen. For example `tally(["cat", "dog", "cat"])` returns `{ cat: 2, dog: 1 }`.',
      starter: 'function tally(words) {\n  const counts = {};\n  // Your code here\n  return counts;\n}\n',
      solutionCode: `function tally(words) {
  const counts = {};
  for (const word of words) {
    if (word in counts) {
      counts[word]++;
    } else {
      counts[word] = 1;
    }
  }
  return counts;
}`,
      check: {
        output: '{ cat: 2, dog: 1 }\n{ red: 1, blue: 3, green: 1 }\n{}',
        tests: 'console.log(tally(["cat", "dog", "cat"]));\nconsole.log(tally(["red", "blue", "blue", "green", "blue"]));\nconsole.log(tally([]));'
      },
      hints: ['Loop through the words with `for...of`.', 'Use `word in counts` to see if you have seen the word before.', 'Seen before: `counts[word]++`. New word: `counts[word] = 1`.'],
      solution: 'The object works like a tally chart. For each word, if it is already a key we add 1 to its count; if not, we create the key with the value 1. Brackets are needed because the key is in the variable `word`. An empty array never enters the loop, so the result is `{}`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Recipe scaler.** Write a function `scaleRecipe(recipe, times)` that **returns a brand-new object** with the same ingredients, where every amount is multiplied by `times`. The original recipe must **not** change.',
    starter: 'function scaleRecipe(recipe, times) {\n  // Your code here\n}\n\nconst pancakes = { flour: 100, milk: 300, eggs: 2 };\nconsole.log(scaleRecipe(pancakes, 3));\nconsole.log(pancakes);\n',
    solutionCode: `function scaleRecipe(recipe, times) {
  const bigger = {};
  for (const ingredient in recipe) {
    bigger[ingredient] = recipe[ingredient] * times;
  }
  return bigger;
}

const pancakes = { flour: 100, milk: 300, eggs: 2 };
console.log(scaleRecipe(pancakes, 3));
console.log(pancakes);`,
    check: {
      output: '{ flour: 300, milk: 900, eggs: 6 }\n{ flour: 100, milk: 300, eggs: 2 }\n{ butter: 25, sugar: 50 }',
      tests: 'console.log(scaleRecipe({ butter: 50, sugar: 100 }, 0.5));'
    },
    hints: [
      'Start by making a new, empty object inside the function: `const bigger = {};`.',
      'Use `for...in` to visit each ingredient (key) of the recipe.',
      'Inside the loop, **add** a property to the new object with brackets: `bigger[ingredient] = recipe[ingredient] * times;`. Return the new object at the end.'
    ],
    solution: 'We build a **new** object instead of changing the old one. `for...in` visits each ingredient key; `recipe[ingredient]` reads the old amount, and `bigger[ingredient] = …` adds a property with the same key to the new object. Because we only **read** from `recipe` and never assign to it, the original pancakes stay the same. Halving works too: 50 × 0.5 = 25.'
  },
  quiz: [
    {
      q: 'What does `Object.keys({ a: 1, b: 2 })` give?',
      options: ['[1, 2]', '["a", "b"]', '2', '{ a, b }'],
      answer: 1,
      hint: 'Keys are the labels.',
      explain: '`Object.keys` returns an array of the keys as strings: `["a", "b"]`.'
    },
    {
      q: 'In `for (const k in obj)`, what is `k` each time round?',
      options: ['Each value', 'The whole object', 'An index number', 'Each key, as a string'],
      answer: 3,
      hint: 'The loop is called for...**in** — it goes through the keys.',
      explain: '`for...in` gives you each **key** as a string. Use `obj[k]` to get the value.'
    },
    {
      q: 'Which tool gives you `[key, value]` pairs?',
      options: ['Object.entries', 'Object.values', 'Object.keys', 'Object.pairs'],
      answer: 0,
      hint: 'Each "entry" in a recipe has both parts.',
      explain: '`Object.entries` returns an array of `[key, value]` arrays. There is no `Object.pairs`.'
    },
    {
      q: 'When searching an array of objects, where should `return "Not found"` go?',
      options: ['Inside the `if`', 'In an `else` inside the loop', 'After the loop has finished', 'Before the loop starts'],
      answer: 2,
      hint: 'When do you really know that nothing matched?',
      explain: 'Only after **every** item has been checked can you say it was not found, so the line goes after the loop.'
    },
    {
      q: 'What does this print?',
      code: 'const o = { x: 3, y: 4 };\nlet t = 0;\nfor (const k in o) {\n  t += o[k];\n}\nconsole.log(t);',
      options: ['34', '7', 'xy', '0'],
      answer: 1,
      hint: '`o[k]` is the value for each key. Are the values numbers or text?',
      explain: 'The loop adds `o["x"]` (3) and `o["y"]` (4) to `t`, which started at 0, so it prints **7**.'
    }
  ],
  flashcards: [
    { front: '`Object.keys(obj)`', back: 'An array of the object\'s keys.' },
    { front: '`Object.entries(obj)`', back: 'An array of `[key, value]` pairs.' },
    { front: '`for...in` vs `for...of`?', back: '`for...in` visits the keys of an object; `for...of` visits the items of an array.' },
    { front: 'Where does "not found" go when searching?', back: 'After the loop — only once every item has been checked.' }
  ],
  summary: [
    'Model real things as objects by choosing clear keys and the right value types.',
    '`Object.keys`, `Object.values` and `Object.entries` turn an object into arrays, so array skills work on them.',
    '`for...in` visits every key of an object; read values with `obj[key]`.',
    'Search an array of objects with a loop: return as soon as you find a match, and say "not found" only after the loop.',
    'Totals and counts start at 0 and grow inside the loop; to find the best, keep the best so far and replace it when something beats it.'
  ]
});
