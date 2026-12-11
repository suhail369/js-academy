JSA.lesson({
  id: 'l6-4',
  title: 'Changing Elements',
  objectives: [
    'Replace an element with `array[index] = newValue`.',
    'Update an element using maths, like `scores[0] += 5` or `lives[1]--`.',
    'Use a variable as the index when changing an element.',
    'Explain why a `const` array can be changed but not re-assigned.'
  ],
  explanation: [
    'Lists change all the time: a new high score is set, a player swaps position, a level is completed. To change one element, put `array[index]` on the **left** of `=` and the new value on the right: `highScores[2] = 140;`',
    'This works just like changing a normal variable, except you are aiming at **one slot** inside the list. The old value in that slot is **thrown away** and the new one takes its place. All the other elements stay exactly where they were.',
    'You can also change an element using its **current** value, with the operators you learned in Level 2. `highScores[0] += 50;` means "take what is at index 0, add 50, and put the answer back". `highScores[1] = highScores[1] - 30;` does the same with subtraction (read the right side first!). `lives[2]--;` takes one away. They all work on array elements exactly like they work on variables.',
    'The index can be a **variable** here too: `scores[player] = 0;` changes whichever slot `player` points at. This is how one line of code can update different items at different times.',
    'Remember the `const` rule from lesson 6.2. `highScores[0] = 300;` is **allowed** with a `const` array, because the name still points at the same list — you are only changing what is inside. But `highScores = [300, 180, 90];` is **not** allowed, because that tries to re-assign the name to a brand-new array. You get *"TypeError: Assignment to constant variable."*'
  ],
  keyTerms: [
    { term: 'update', meaning: 'To change an existing element to a new value, for example `scores[0] = 99;`.' },
    { term: 'overwrite', meaning: 'To replace an old value with a new one. The old value is lost.' },
    { term: 'compound assignment', meaning: 'A shortcut operator like `+=`, `-=` or `*=` that changes a value using its current value: `scores[0] += 5` means `scores[0] = scores[0] + 5`.' },
    { term: 'swap', meaning: 'To exchange two values, so each ends up where the other was. You need a spare (temporary) variable to do it.' }
  ],
  realLife: {
    emoji: '🏆',
    title: 'The arcade high-score table',
    text: 'At the arcade, the high-score screen has three slots: 1st, 2nd and 3rd. When someone beats the 3rd-place score, the machine does not build a whole new screen — it just **rubs out the number in slot 3 and writes the new one**. When a cheat is caught, their slot loses points. The screen is the same; only the numbers in its slots change. That is exactly what `highScores[2] = 140;` does.'
  },
  visual: [
    {
      type: 'steps',
      caption: 'Changing elements of the highScores array one step at a time',
      items: [
        { title: 'const highScores = [250, 180, 90];', text: 'Three slots: index 0 holds 250, index 1 holds 180, index 2 holds 90.' },
        { title: 'highScores[2] = 140;', text: 'Slot 2 is overwritten. The 90 is thrown away → `[250, 180, 140]`.' },
        { title: 'highScores[0] += 50;', text: 'Read slot 0 (250), add 50, put 300 back → `[300, 180, 140]`.' },
        { title: 'highScores[1] = highScores[1] - 30;', text: 'Right side first: 180 − 30 = 150, then store it in slot 1 → `[300, 150, 140]`.' }
      ]
    },
    {
      type: 'array',
      caption: 'The finished table. Same array, new values in its slots.',
      name: 'highScores',
      items: ['300', '150', '140'],
      highlight: 1
    }
  ],
  syntax: {
    code: 'array[index] = newValue;     // replace one element\narray[index] += 5;           // add to one element\narray[index]--;              // take 1 away from one element\narray[i] = array[i] * 2;     // any calculation works',
    notes: [
      'The element you want to change goes on the **left** of `=`.',
      'Only that one slot changes; the rest of the array stays the same.',
      '`+=`, `-=`, `*=`, `++` and `--` all work on array elements.',
      'Changing elements of a `const` array is fine. Re-assigning the whole array (`array = [...]`) is not.'
    ]
  },
  example: {
    title: 'Updating the arcade high scores',
    code: `const highScores = [250, 180, 90];
const players = ["Zara", "Leo", "Priya"];
console.log("Before:", highScores);

// Amir beats 3rd place with 140
highScores[2] = 140;
players[2] = "Amir";

// Zara finds a 50-point bonus
highScores[0] += 50;

// Leo loses 30 points for a foul
highScores[1] = highScores[1] - 30;

console.log("After:", highScores);
console.log("Players:", players);
console.log(players[0] + " is top with " + highScores[0]);`,
    output: `Before: [250, 180, 90]
After: [300, 150, 140]
Players: ["Zara", "Leo", "Amir"]
Zara is top with 300`
  },
  lineByLine: [
    { code: 'const highScores = [250, 180, 90];', explain: 'A `const` array of three scores. We are going to change what is inside it — which is allowed.' },
    { code: 'const players = ["Zara", "Leo", "Priya"];', explain: 'A **parallel** array: `players[0]` goes with `highScores[0]`, and so on.' },
    { code: 'highScores[2] = 140;', explain: 'Overwrite slot 2. The old 90 is gone and 140 takes its place.' },
    { code: 'players[2] = "Amir";', explain: 'Strings can be changed too. Priya\'s name in slot 2 is replaced by Amir\'s, so both arrays still line up.' },
    { code: 'highScores[0] += 50;', explain: 'A shortcut for `highScores[0] = highScores[0] + 50;`. It reads 250, adds 50 and stores 300 back in slot 0.' },
    { code: 'highScores[1] = highScores[1] - 30;', explain: 'Read the **right** side first: what is in slot 1 (180) minus 30 is 150. Then 150 is stored back in slot 1.' },
    { code: 'console.log(players[0] + " is top with " + highScores[0]);', explain: 'Read the **new** values: slot 0 of each array gives `Zara` and `300`, joined into one sentence.' }
  ],
  mistakes: [
    {
      title: 'Forgetting to say which element',
      wrong: `const highScores = [250, 180, 90];
highScores += 5;`,
      right: `const highScores = [250, 180, 90];
highScores[0] += 5;`,
      why: 'Without an index, `highScores += 5` tries to change the **whole array** — which means re-assigning it. With `const` you get *"TypeError: Assignment to constant variable."* (With `let` it is even weirder: the array turns into the text `"250,180,905"`!) Always put the index in square brackets.'
    },
    {
      title: 'Re-assigning a const array to change one score',
      wrong: `const highScores = [250, 180, 90];
highScores = [300, 180, 90];`,
      right: `const highScores = [250, 180, 90];
highScores[0] = 300;`,
      why: 'Writing out the whole list again tries to re-assign the `const` name, which is not allowed. You only need to change the one slot that is different.'
    },
    {
      title: 'Changing an index that does not exist yet',
      wrong: `const days = ["Mon", "Tue", "Wed"];
days[5] = "Sat";`,
      right: `const days = ["Mon", "Tue", "Wed"];
days[3] = "Thu";`,
      why: 'Index 5 is past the end, so JavaScript **grows** the array to 6 slots to make room — leaving **empty gaps** at indexes 3 and 4 (reading them gives `undefined`). This rarely is what you want. Double-check your index, and remember the last index of a 3-item list is 2.'
    }
  ],
  teacher: {
    overview: 'The aha: `array[index]` can go on the **left** of `=`, so you can aim at one slot and change it. Everything they know about changing variables (`=`, `+=`, `--`) now works on single slots. Reinforce the `const` rule: changing slots is fine, re-assigning the array is not.',
    script: [
      'Before the screen: draw a three-row high-score table on paper or a whiteboard with slots labelled 0, 1, 2 and scores 250, 180, 90.',
      'Say: "Amir just scored 140. Which slot does he beat?" (Slot 2, the 90.) Rub out 90 and write 140. Write `highScores[2] = 140;` next to it.',
      'Say: "Zara finds a 50-point bonus." Ask them how to write that in code. Guide them to `highScores[0] += 50;` and update the table.',
      'Write `highScores[1] = highScores[1] - 30;`. Ask them to read the right side first and tell you the result (150). Update the table.',
      'Open the example and run it. Compare the "After" line with your paper table.',
      'Try `highScores = [1, 2, 3];` in the playground. Read the TypeError together. Ask: "Why is changing a slot allowed but this is not?"',
      'Show the swap puzzle from Level 2 (the challenge) and ask how they might swap two slots in an array.',
      'Practice questions and quiz. Ask each student to explain in one sentence what `scores[i] += 1;` does.'
    ],
    questionsToAsk: [
      'How do you change the second element of `pets` to "parrot"? (`pets[1] = "parrot";`)',
      'What does `scores[0] += 5;` do? (Adds 5 to the element at index 0 and stores the result back there.)',
      'Can you change an element of a `const` array? (Yes.) Can you write `list = [1, 2];` for a `const` list? (No — TypeError.)',
      'What happens to the old value when you overwrite an element? (It is thrown away.)'
    ],
    watchFor: [
      'Forgetting the index: `scores += 5` instead of `scores[0] += 5`.',
      'Off-by-one errors that accidentally add a new element at the end, or leave gaps.',
      'Thinking that writing a new value pushes the old one along (it does not — it overwrites).'
    ],
    explorerTips: 'Use a paper table with rubbers and pencils so they physically overwrite values. Start with plain `=` before introducing `+=` and `--`. Keep arrays to 3 items, and say the index out loud each time ("slot zero").',
    challengerTips: 'Show the "two names, one array" surprise from the deeper section (`const copy = original;`). Ask them to write a function that changes an array passed into it. Let them swap two elements (the challenge) and then try swapping in two parallel arrays at once.'
  },
  explorer: {
    analogy: 'Imagine a **row of three pencil pots** on your desk, labelled 0, 1 and 2. Each pot holds one pencil.\n\n- `pots[1] = "green";` → take the pencil out of pot 1, throw it away, and put a green one in.\n- The other pots are not touched at all.\n- `pots[3] = "red";` → there is no pot 3 yet, so JavaScript has to put a new pot on the end. Careful — that is usually a mistake!\n\nYou never pick up the whole row. You just reach into **one** pot.'
  },
  challenger: {
    deeper: 'Here is something surprising. With numbers and strings, `let b = a;` makes a **copy**. But with arrays, `const copy = original;` does **not** copy the list. Both names now point to the **same** array — like two name tags stuck on one box. Change an element through one name, and you will see the change through the other name too.\n\nThe same thing happens when you pass an array into a function: the function gets the **same** array, so if it changes an element, the original changes. This is called **reference** behaviour. In lesson 6.9 you will meet `slice()`, which makes a real copy.',
    code: `const original = [5, 10, 15];
const copy = original;
copy[0] = 99;
console.log(original);

const boost = (list) => {
  list[1] += 1;
};
boost(original);
console.log(original);`,
    output: `[99, 10, 15]
[99, 11, 15]`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: '`const pets = ["cat", "dog", "fish"];`\n\nWhich line changes `"dog"` to `"parrot"`?',
      options: ['pets[2] = "parrot";', 'pets[1] = "parrot";', 'pets = "parrot";', 'pets(1) = "parrot";'],
      answer: 1,
      hints: ['First find the index of "dog".', 'Use square brackets on the left of `=`.'],
      solution: '`pets[1] = "parrot";` — "dog" is at index 1. `pets = "parrot";` would try to re-assign the whole `const` array (an error), and round brackets are for functions.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print? Type the exact output.',
      code: `const lives = [3, 3, 3];
lives[1] = 2;
lives[2] -= 3;
console.log(lives);`,
      answer: '[3, 2, 0]',
      hints: ['Slot 1 is simply replaced.', '`lives[2] -= 3` means `lives[2] = lives[2] - 3`.'],
      solution: 'Slot 1 becomes 2 and slot 2 becomes 3 − 3 = 0. Slot 0 is untouched. Output: `[3, 2, 0]`.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blank with a shortcut operator so that 10 is **added** to the first score.',
      code: `const scores = [40, 25];
scores[0] ___ 10;
console.log(scores);`,
      blanks: [['+=']],
      output: '[50, 25]',
      hints: ['Which operator means "add this to what is already there"?'],
      solution: '`scores[0] += 10;` adds 10 to what is at index 0 (40 + 10 = 50). The array becomes `[50, 25]`.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: you can change the elements of an array that was made with `const`.',
      answer: true,
      hints: ['Think of the shopping list on the fridge from lesson 6.2.'],
      solution: '**True.** `const` only stops you re-assigning the name to a new array. Changing elements with `array[index] = ...` is allowed.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Three players are collecting coins. Player 3 (the last one) finds **20** coins, and player 1 spends **4** coins. Update the `coins` array using `+=` and `-=`, then print it.',
      starter: 'const coins = [10, 25, 5];\n\n// Player 3 finds 20 coins\n\n// Player 1 spends 4 coins\n\n// Print the array\n',
      solutionCode: `const coins = [10, 25, 5];
coins[2] += 20;
coins[0] -= 4;
console.log(coins);`,
      check: { output: '[6, 25, 25]' },
      hints: ['Player 3 is at index 2, and player 1 is at index 0.', 'Use `coins[2] += 20;` style lines.'],
      solution: '`coins[2] += 20;` makes the last value 25, and `coins[0] -= 4;` makes the first value 6. The array prints as `[6, 25, 25]`.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code crashes with *"TypeError: Assignment to constant variable."* What is the best fix?',
      code: `const highScores = [90, 80];
highScores = [95, 80];
console.log(highScores);`,
      options: [
        'Change only the element that is different: `highScores[0] = 95;`',
        'Delete `const` completely.',
        'Put quotes around the numbers.',
        'Write `const` again on line 2.'
      ],
      answer: 0,
      solutionCode: `const highScores = [90, 80];
highScores[0] = 95;
console.log(highScores);`,
      output: '[95, 80]',
      hints: ['Line 2 re-assigns the whole array. Is that allowed with `const`?', 'Only one score actually changed.'],
      solution: 'You cannot re-assign a `const` array, but you **can** change one of its elements. `highScores[0] = 95;` updates just the first slot, giving `[95, 80]`.'
    },
    {
      id: 'p7', type: 'predict',
      q: 'Trace this carefully. What does it print?',
      code: `const names = ["Ella", "Kofi", "Mei"];
let i = 2;
names[i] = "Sam";
names[i - 2] = names[i];
console.log(names);`,
      options: ['["Sam", "Kofi", "Sam"]', '["Ella", "Kofi", "Sam"]', '["Sam", "Kofi", "Mei"]', '["Ella", "Sam", "Mei"]'],
      answer: 0,
      hints: ['After line 3, slot 2 holds "Sam".', '`i - 2` is 0. What is copied into slot 0?'],
      solution: 'Line 3 puts "Sam" in slot 2. Line 4 copies the value of `names[2]` (now "Sam") into slot `2 - 2`, which is slot 0. So the array is `["Sam", "Kofi", "Sam"]`.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Change `"blue"` to `"yellow"` in the `colours` array, then print the array.',
      starter: 'const colours = ["red", "blue", "green"];\n\n// Change blue to yellow\n\n// Print the array\n',
      solutionCode: `const colours = ["red", "blue", "green"];
colours[1] = "yellow";
console.log(colours);`,
      check: { output: '["red", "yellow", "green"]' },
      hints: ['What is the index of "blue"?', 'Write `colours[?] = "yellow";`'],
      solution: '"blue" is at index 1, so `colours[1] = "yellow";`. The array prints as `["red", "yellow", "green"]`.'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'What is in `nums` after this code runs?\n\n`const nums = [1, 2, 3];`\n`nums[0] = 9;`',
      options: ['[1, 2, 3]', '[9, 1, 2, 3]', '[9, 2, 3]', '[1, 2, 9]'],
      answer: 2,
      hints: ['Only slot 0 changes, and the old value is replaced.'],
      solution: '`[9, 2, 3]`. The 1 in slot 0 is overwritten by 9. Nothing moves along — it is a replacement, not an insertion.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Read the deeper section first! What does this print?',
      code: `const original = [5, 10];
const copy = original;
copy[0] = 99;
console.log(original);`,
      answer: '[99, 10]',
      hints: ['Does `const copy = original;` make a second array, or a second name for the same array?'],
      solution: 'It prints `[99, 10]`. `copy` is not a separate list — it is another name for the **same** array. Changing `copy[0]` changes the one and only array, so `original` shows the change too.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write an arrow function called `addPoints` that takes an `index` and an `amount`, and adds the amount to `teamScores[index]`. Do not print anything yourself — the checker will call your function three times and then print `teamScores`.',
      starter: 'const teamScores = [20, 15, 30];\n\n// Write addPoints here\n',
      solutionCode: `const teamScores = [20, 15, 30];

const addPoints = (index, amount) => {
  teamScores[index] += amount;
};`,
      check: {
        output: '[26, 15, 40]',
        tests: 'addPoints(0, 5);\naddPoints(2, 10);\naddPoints(0, 1);\nconsole.log(teamScores);'
      },
      hints: ['The function needs two parameters.', 'Inside, use the parameter as the index: `teamScores[index] += amount;`'],
      solution: 'The function uses its `index` parameter to pick the slot and adds `amount` with `+=`. The three calls add 5 and 1 to slot 0 (20 → 26) and 10 to slot 2 (30 → 40), giving `[26, 15, 40]`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Leaderboard shake-up.** The leaderboard is in the wrong order — Kofi (180) should be above Leo (150).\n\n1. **Swap** the elements at index 1 and index 2 in **both** arrays, so the names and points still line up. Do not type any names or numbers again — use a spare variable.\n2. Then Kofi (now at index 1) earns a bonus of **25** points.\n3. Print `names` and then `points`.',
    starter: 'const names = ["Zara", "Leo", "Kofi"];\nconst points = [300, 150, 180];\n\n// 1. Swap index 1 and 2 in both arrays\n\n// 2. Kofi earns 25 bonus points\n\n// 3. Print both arrays\n',
    solutionCode: `const names = ["Zara", "Leo", "Kofi"];
const points = [300, 150, 180];

let spare = names[1];
names[1] = names[2];
names[2] = spare;

spare = points[1];
points[1] = points[2];
points[2] = spare;

points[1] += 25;

console.log(names);
console.log(points);`,
    check: { output: '["Zara", "Kofi", "Leo"]\n[300, 205, 150]' },
    hints: [
      'Remember the swap puzzle from Level 2: you need a **spare** box to hold one value while you move the other.',
      'Copy `names[1]` into a spare variable, then put `names[2]` into slot 1, then put the spare into slot 2.',
      'Do the same three steps for `points`, then use `+=` on the new index of Kofi\'s points.'
    ],
    solution: 'A swap needs a spare variable, otherwise the first value is overwritten and lost. For `names`: spare = "Leo", slot 1 = "Kofi", slot 2 = spare ("Leo"). Repeat for `points` (spare = 150, slot 1 = 180, slot 2 = 150). Then `points[1] += 25` makes Kofi\'s 180 into 205. Output: `["Zara", "Kofi", "Leo"]` and `[300, 205, 150]`.'
  },
  quiz: [
    {
      q: 'Which line sets the **first** element of `scores` to 0?',
      options: ['scores = 0;', 'scores[1] = 0;', 'scores[0] = 0;', 'scores(0) = 0;'],
      answer: 2,
      hint: 'Square brackets, and the first index.',
      explain: '`scores[0] = 0;` overwrites the element at index 0, the first one.'
    },
    {
      q: 'What does this print?',
      code: 'const pts = [5, 8];\npts[1] += 2;\nconsole.log(pts);',
      options: ['[5, 10]', '[7, 8]', '[5, 8]', '[5, 82]'],
      answer: 0,
      hint: 'Which slot is index 1? Add 2 to it.',
      explain: 'Index 1 holds 8. 8 + 2 = 10, so the array becomes `[5, 10]`.'
    },
    {
      q: 'What happens here?',
      code: 'const list = [1, 2];\nlist = [3, 4];',
      options: ['list becomes [3, 4]', 'TypeError: Assignment to constant variable.', 'list becomes [1, 2, 3, 4]', 'Nothing happens'],
      answer: 1,
      hint: 'Line 2 tries to re-assign a `const`.',
      explain: 'A `const` array cannot be re-assigned to a new array. Change elements instead, e.g. `list[0] = 3;`.'
    },
    {
      q: 'After `names[1] = "Zara";`, what happened to the value that was at index 1 before?',
      options: ['It moved to index 2', 'It moved to the end of the array', 'It is still there next to Zara', 'It was replaced — it is gone from the array'],
      answer: 3,
      hint: 'Overwriting works like changing a normal variable.',
      explain: 'Assigning to an index overwrites the old value. Nothing moves along; the old value is simply gone.'
    },
    {
      q: 'What does this print?',
      code: 'const lives = [3];\nlives[0]--;\nconsole.log(lives[0]);',
      options: ['3', '2', '[2]', 'undefined'],
      answer: 1,
      hint: '`--` takes 1 away. We print a single element, not the whole array.',
      explain: '`lives[0]--` changes 3 to 2. Printing just `lives[0]` shows `2` (no brackets).'
    }
  ],
  flashcards: [
    { front: 'How do you change the element at index 2 of `list`?', back: '`list[2] = newValue;`' },
    { front: 'What does `scores[0] += 5;` do?', back: 'Adds 5 to the element at index 0 and stores the result back there.' },
    { front: 'Can you change elements of a `const` array?', back: 'Yes. You just cannot re-assign the whole array with `=`.' },
    { front: 'How do you swap two elements?', back: 'Use a spare variable: copy one out, move the other across, then put the spare back in.' }
  ],
  summary: [
    'Change one element with **`array[index] = newValue;`** — the old value is overwritten.',
    'Maths shortcuts work on elements too: `scores[0] += 5`, `lives[1]--`.',
    'The index can be a variable, so one line can update different slots.',
    'A `const` array\'s elements can change, but the array cannot be **re-assigned**.',
    'Watch your index: writing past the end grows the array and can leave empty gaps.'
  ]
});
