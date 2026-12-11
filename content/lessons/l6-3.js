JSA.lesson({
  id: 'l6-3',
  title: 'Accessing Array Elements',
  objectives: [
    'Explain why array indexes start at 0, and work out the index of any item.',
    'Read a single element with `array[index]` and use it in your code.',
    'Predict what happens when you ask for an index that does not exist (`undefined`).',
    'Use a variable or a sum as the index, like `lineup[position]` or `lineup[position + 1]`.'
  ],
  explanation: [
    'An array is only useful if you can get things back **out** of it. To grab one item, write the array\'s name, then the item\'s **index** in square brackets: `lineup[0]`. You can read it as "lineup, item number 0".',
    'Remember: indexes start at **0**. So the 1st item is at index 0, the 2nd at index 1, the 3rd at index 2. A handy rule: **index = position − 1**. The 5th player in a line-up is at index 4.',
    'Getting an item does **not** remove it from the array. `lineup[0]` just *looks* at the first item, like reading a name off a team sheet. You can store it in a variable (`const captain = lineup[3];`), print it, compare it or use it in a sum — just like any other value.',
    'What if you ask for an index that does not exist? If the array has 5 items (indexes 0 to 4) and you ask for `lineup[5]`, JavaScript does **not** crash. It gives you `undefined`, which means "there is nothing there". This is a very common source of bugs, so keep an eye out for unexpected `undefined`s.',
    'Negative indexes do not count backwards from the end: `lineup[-1]` is also just `undefined`. (You will learn the proper way to get the last item in lesson 6.5.)',
    'The index does not have to be a plain number — it can be a **variable** or even a **sum**. If `position` holds `1`, then `lineup[position]` means `lineup[1]`. And `lineup[position + 1]` works out `position + 1` first (2), then gets `lineup[2]`. This is the secret ingredient that will let loops visit every item in lesson 6.8.'
  ],
  keyTerms: [
    { term: 'access', meaning: 'To read (get) the value of an element in an array, using its index.' },
    { term: 'zero-based', meaning: 'Counting that starts from 0 instead of 1. Array indexes are zero-based.' },
    { term: 'bracket notation', meaning: 'Writing an index inside square brackets after the array name, like `lineup[2]`, to reach one element.' },
    { term: 'undefined', meaning: 'The value JavaScript gives you when there is nothing there — for example, an index past the end of the array.' },
    { term: 'out of range', meaning: 'An index that is too big (or negative) for the array, so there is no element at that position.' }
  ],
  realLife: {
    emoji: '⚽',
    title: 'The team sheet',
    text: 'Before a match, the coach writes the line-up on a team sheet. If the referee asks "who is first on the sheet?", the coach reads it off without crossing anyone out — the sheet stays the same. In JavaScript, the first spot on the sheet is spot **0**. If the referee asks about spot 7 on a sheet that only has 5 names, the answer is "nobody" — that is JavaScript\'s `undefined`.'
  },
  visual: [
    {
      type: 'array',
      caption: 'lineup[2] reaches into the box at index 2 — the THIRD player, Priya.',
      name: 'lineup',
      items: ['"Kofi"', '"Leo"', '"Priya"', '"Sam"', '"Mei"'],
      highlight: 2
    },
    {
      type: 'table',
      caption: 'Position in the line-up vs index in the array',
      headers: ['Position', 'Index', 'Code', 'Value'],
      rows: [
        ['1st', '0', 'lineup[0]', '"Kofi"'],
        ['2nd', '1', 'lineup[1]', '"Leo"'],
        ['3rd', '2', 'lineup[2]', '"Priya"'],
        ['4th', '3', 'lineup[3]', '"Sam"'],
        ['5th', '4', 'lineup[4]', '"Mei"'],
        ['(none)', '5', 'lineup[5]', 'undefined']
      ]
    }
  ],
  syntax: {
    code: 'arrayName[index]            // get the element at that index\nconst item = arrayName[0];  // store the first element\narrayName[i + 1]            // the index can be a variable or a sum',
    notes: [
      'The first element is at index **0**; the item at position *n* is at index *n − 1*.',
      'Reading an element does not change or remove it.',
      'An index that does not exist gives `undefined` (no error).',
      'The index inside the brackets is worked out first, so `lineup[position + 1]` is fine.'
    ]
  },
  example: {
    title: 'Reading the football line-up',
    code: `const lineup = ["Kofi", "Leo", "Priya", "Sam", "Mei"];

console.log("Goalkeeper:", lineup[0]);
console.log("Third player:", lineup[2]);
console.log("Last player:", lineup[4]);
console.log("Index 5:", lineup[5]);

let position = 1;
console.log("Index " + position + " is " + lineup[position]);
position = position + 2;
console.log("Index " + position + " is " + lineup[position]);

const captain = lineup[3];
console.log("Captain:", captain);
console.log(lineup);`,
    output: `Goalkeeper: Kofi
Third player: Priya
Last player: Mei
Index 5: undefined
Index 1 is Leo
Index 3 is Sam
Captain: Sam
["Kofi", "Leo", "Priya", "Sam", "Mei"]`
  },
  lineByLine: [
    { code: 'const lineup = ["Kofi", "Leo", "Priya", "Sam", "Mei"];', explain: 'Five players, so the indexes go from 0 to 4.' },
    { code: 'console.log("Goalkeeper:", lineup[0]);', explain: '`lineup[0]` is the **first** element, `Kofi`. Printed on its own (not inside an array) it has no quotes.' },
    { code: 'console.log("Third player:", lineup[2]);', explain: 'The **third** player is at index **2** (position minus one), so this prints `Priya`.' },
    { code: 'console.log("Index 5:", lineup[5]);', explain: 'There is no index 5 — the last one is 4. JavaScript does not crash; it gives `undefined`, meaning "nothing there".' },
    { code: 'let position = 1;', explain: 'A normal number variable that we will use **as an index**.' },
    { code: 'console.log("Index " + position + " is " + lineup[position]);', explain: '`lineup[position]` becomes `lineup[1]`, which is `Leo`. Everything is joined into one sentence with `+`.' },
    { code: 'position = position + 2;', explain: 'Now `position` is 3, so the same line of code reaches a **different** element: `Sam`. Changing the index variable changes which item we get.' },
    { code: 'const captain = lineup[3];', explain: 'Copy the value at index 3 into a new variable. The line-up itself is not changed — the last line prints all five players, still in place.' }
  ],
  mistakes: [
    {
      title: 'Counting from 1 instead of 0',
      wrong: `const lineup = ["Kofi", "Leo", "Priya"];
console.log("First player:", lineup[1]);`,
      right: `const lineup = ["Kofi", "Leo", "Priya"];
console.log("First player:", lineup[0]);`,
      why: 'This is the most common array mistake of all! `lineup[1]` is the **second** item (Leo). The first item is always at index **0**. Use the rule: index = position − 1.'
    },
    {
      title: 'Going past the end of the array',
      wrong: `const lineup = ["Kofi", "Leo", "Priya"];
console.log(lineup[3]);   // undefined`,
      right: `const lineup = ["Kofi", "Leo", "Priya"];
console.log(lineup[2]);   // Priya`,
      why: 'Three items means indexes **0, 1 and 2**. There is no index 3, so you get `undefined`. The last index is always **one less** than the number of items.'
    },
    {
      title: 'Expecting -1 to give the last item',
      wrong: `const lineup = ["Kofi", "Leo", "Priya"];
console.log(lineup[-1]);  // undefined`,
      right: `const lineup = ["Kofi", "Leo", "Priya"];
console.log(lineup[2]);   // Priya`,
      why: 'Some other languages let `-1` mean "the last item", but JavaScript does not — `lineup[-1]` is just `undefined`. In lesson 6.5 you will learn the reliable way to reach the last item of any array.'
    },
    {
      title: 'Using round brackets to get an item',
      wrong: `console.log(lineup(0));`,
      right: `console.log(lineup[0]);`,
      why: 'Round brackets are for **calling functions**. JavaScript thinks you are trying to run `lineup` as a function and says *"TypeError: lineup is not a function"*. Use **square** brackets to reach an element.'
    }
  ],
  teacher: {
    overview: 'The key skill is fluently converting "position" into "index" (minus one) and reading `array[index]` aloud. The second aha is that the index can be a **variable** — this unlocks loops in lesson 6.8. Spend most of the time on predict-the-output practice.',
    script: [
      'Before the screen: line up five chairs (or cups) and put a name card on each. Put sticky notes 0, 1, 2, 3, 4 on the floor in front of them.',
      'Say: "To get a player off the team sheet, we say the array name and the index in square brackets." Write `lineup[2]`. Ask: "Who is it?" Let them walk to chair 2 and read the name.',
      'Ask: "Who is the 4th player?" Let them work out the index (3) before answering. Repeat with different positions until "minus one" feels automatic.',
      'Ask: "What is `lineup[5]`?" Point at the empty floor. Say: "Nobody is there. JavaScript says `undefined` — it does not crash, it just tells you there is nothing there."',
      'Write `let position = 1;` and `lineup[position]`. Move a counter along the floor as you change `position`. Say: "Same code, different player — the variable picks the spot."',
      'Run the example in the playground. Before each run, ask them to predict the output line by line.',
      'Show the `lineup[1]` "first player" bug. Ask them to fix it and explain why.',
      'Practice questions and the quiz. End with a speed round: you say a position, they say the index.'
    ],
    questionsToAsk: [
      'What index does the 3rd item have? (2.)',
      'An array has 6 items. What is the last index? (5.)',
      'What do you get if you ask for an index that does not exist? (`undefined`.)',
      'If `i` is 2, what does `scores[i + 1]` get? (The element at index 3 — the 4th item.)',
      'Does `lineup[0]` remove Kofi from the array? (No, it only reads the value.)'
    ],
    watchFor: [
      'Off-by-one errors: using the position instead of the index.',
      'Expecting an error for an out-of-range index — it is `undefined`, which can hide bugs.',
      'Thinking `lineup[-1]` gives the last item (true in Python, not in JavaScript).',
      'Using round brackets `lineup(0)` instead of square brackets.'
    ],
    explorerTips: 'Keep the chairs/cups and floor numbers out for the whole lesson and let them physically "visit" each index. Use arrays of only 3–4 items. Say the rule "position minus one" out loud every time. Only introduce variables as indexes once plain numbers feel easy.',
    challengerTips: 'Give them arrays where the index is itself an element (`scores[scores[2]]`) and parallel arrays (`players[i]` with `goals[i]`). Show nested arrays (`teams[1][0]`) and that strings can be indexed too (`"Priya"[0]`). The challenge uses an arrow function that takes an index.'
  },
  explorer: {
    analogy: 'Picture a row of **lockers** in a changing room, numbered 0, 1, 2, 3, 4 — the first locker has a big **0** on its door. The whole row is called `lineup`.\n\n- `lineup[0]` → open locker 0 and look inside: **Kofi**.\n- `lineup[2]` → open locker 2: **Priya**.\n- `lineup[5]` → there *is* no locker 5! You find nothing: **undefined**.\n\nLooking inside a locker does not take anything out — you just peek and close the door again.'
  },
  challenger: {
    deeper: 'Because the index can be **any expression**, you can do clever things. In `scores[scores[2]]`, JavaScript first works out the inner `scores[2]`, then uses that number as the index for the outer one.\n\nArrays inside arrays (nested arrays) are reached with **two** sets of brackets: `teams[1][0]` means "item 1 of `teams` (which is itself an array), then item 0 of that". And here is a bonus: **strings** can be indexed just like arrays, because a string is an ordered sequence of characters. `"Priya"[0]` is `"P"`.',
    code: `const teams = [["Kofi", "Leo"], ["Zara", "Noah"]];
console.log(teams[1]);
console.log(teams[1][0]);

const scores = [3, 7, 1, 9];
console.log(scores[scores[2]]);

console.log("Priya"[0]);`,
    output: `["Zara", "Noah"]
Zara
7
P`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Look at this array:\n\n`const shirts = [7, 10, 4, 9];`\n\nWhat is `shirts[2]`?',
      options: ['10', '7', '4', '9'],
      answer: 2,
      hints: ['Count from 0: index 0 is 7, index 1 is…', 'Index 2 is the **third** item.'],
      solution: '`shirts[2]` is **4**. Index 0 is 7, index 1 is 10, index 2 is 4.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print? Type the exact output.',
      code: `const lineup = ["Ella", "Tariq", "Lina"];
console.log(lineup[3]);`,
      answer: 'undefined',
      hints: ['Three items means the indexes are 0, 1 and 2.', 'What does JavaScript give you when nothing is at that index?'],
      solution: 'It prints `undefined`. The array only has indexes 0, 1 and 2, so there is nothing at index 3. JavaScript does not crash — it just says "nothing there".'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blank so the code prints the **first** substitute, `Amir`.',
      code: `const subs = ["Amir", "Zara", "Noah"];
console.log(subs[___]);`,
      blanks: [['0']],
      output: 'Amir',
      hints: ['Array counting starts at…'],
      solution: '`subs[0]` is the first element, `Amir`. The first index is always 0.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: `team[1]` gives you the **first** item in the `team` array.',
      answer: false,
      hints: ['Which number does array counting start from?'],
      solution: '**False.** `team[1]` is the **second** item. The first item is `team[0]`, because indexes start at 0.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Using the `positions` array below, print the **striker** and then the **goalkeeper**, each on its own line, using indexes (do not type the words again).',
      starter: 'const positions = ["goalkeeper", "defender", "midfielder", "striker"];\n\n// Print the striker\n\n// Print the goalkeeper\n',
      solutionCode: `const positions = ["goalkeeper", "defender", "midfielder", "striker"];
console.log(positions[3]);
console.log(positions[0]);`,
      check: { output: 'striker\ngoalkeeper' },
      hints: ['Count the indexes: goalkeeper is 0, defender is 1…', 'The striker is the 4th item, so its index is 4 − 1.'],
      solution: 'The striker is the 4th item, so it is at index **3**: `console.log(positions[3]);`. The goalkeeper is first, at index **0**: `console.log(positions[0]);`.'
    },
    {
      id: 'p6', type: 'predict',
      q: 'The index can be a variable or a sum. What does this print?',
      code: `const goals = [2, 0, 3, 1];
let match = 2;
console.log(goals[match]);
console.log(goals[match - 1]);`,
      answer: '3\n0',
      hints: ['`goals[match]` means `goals[2]`.', 'Work out `match - 1` first, then look up that index.'],
      solution: '`match` is 2, so `goals[match]` is `goals[2]` → **3**. Then `match - 1` is 1, so `goals[1]` → **0**. Output: `3` then `0`.'
    },
    {
      id: 'p7', type: 'error',
      q: 'Mei wants to print the first player, but the program prints `First player: Leo`. What is wrong?',
      code: `const team = ["Kofi", "Leo", "Priya"];
console.log("First player:", team[1]);`,
      options: [
        'The names should be numbers.',
        '`console.log` cannot print array items.',
        'The array should be made with `let`.',
        'Indexes start at 0, so the first player is `team[0]`, not `team[1]`.'
      ],
      answer: 3,
      solutionCode: `const team = ["Kofi", "Leo", "Priya"];
console.log("First player:", team[0]);`,
      output: 'First player: Kofi',
      hints: ['Which index does Leo have?', 'Where does array counting start?'],
      solution: 'This is an **off-by-one** error. `team[1]` is the second item. The first item is at index 0, so the fix is `team[0]`, which prints `First player: Kofi`.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: '`const pets = ["cat", "dog", "rabbit"];`\n\nWhich index holds `"rabbit"`?',
      options: ['3', '2', '1', '0'],
      answer: 1,
      hints: ['Point at each item and count: 0, 1, 2…'],
      solution: '`"rabbit"` is at index **2**. `"cat"` is 0, `"dog"` is 1, `"rabbit"` is 2.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const snacks = ["crisps", "nuts", "fruit"];
console.log(snacks[0]);`,
      options: ['crisps', 'nuts', '"crisps"', 'snacks'],
      answer: 0,
      hints: ['Index 0 is the first item.', 'A single text value printed on its own has no quotes.'],
      solution: 'It prints `crisps` — the item at index 0. Because it is one string printed by itself (not a whole array), there are no quotes.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Trace carefully! What does this print?',
      code: `const scores = [3, 7, 1, 9];
let i = 1;
const total = scores[i] + scores[i + 2];
console.log(total);
console.log(scores[scores[2]]);`,
      answer: '16\n7',
      hints: ['`scores[i]` is `scores[1]` and `scores[i + 2]` is `scores[3]`.', 'For `scores[scores[2]]`, work out the inner brackets first.'],
      solution: '`scores[1]` is 7 and `scores[3]` is 9, so `total` is **16**. Then the inner `scores[2]` is 1, so `scores[scores[2]]` becomes `scores[1]`, which is **7**.'
    },
    {
      id: 'p11', type: 'error', track: 'challenger',
      q: 'Noah wants to print the **last** player in a 4-player line-up. He gets `undefined`. Which explanation is right?',
      code: `const lineup = ["Zara", "Amir", "Ella", "Noah"];
console.log(lineup[-1]);`,
      options: [
        'JavaScript does not count backwards with negative indexes — `lineup[-1]` is `undefined`. The last of 4 items is at index 3.',
        'The last item is at index 4.',
        'Negative numbers need quotes: `lineup["-1"]`.',
        'You can never get the last item of an array.'
      ],
      answer: 0,
      solutionCode: `const lineup = ["Zara", "Amir", "Ella", "Noah"];
console.log(lineup[3]);`,
      output: 'Noah',
      hints: ['Does JavaScript treat -1 as "the end"?', 'Four items means the indexes are 0, 1, 2 and…'],
      solution: 'Unlike some languages, JavaScript does not count backwards: there is no element at index `-1`, so you get `undefined`. With 4 items the last index is **3**, so `lineup[3]` prints `Noah`. (Lesson 6.5 shows a way that works for any length.)'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Match report.** You have two parallel arrays — position 0 in one goes with position 0 in the other:\n\n`const players = ["Zara", "Amir", "Ella", "Noah"];`\n`const goalsScored = [1, 3, 0, 2];`\n\n1. Write an **arrow function** called `report` that takes an index and **returns** a sentence like `"Amir scored 3"`.\n2. Print `report(1)` and `report(3)`.\n3. Print `"Team total: "` followed by the total of all four goal numbers, worked out by adding the elements (not typed by hand).',
    starter: 'const players = ["Zara", "Amir", "Ella", "Noah"];\nconst goalsScored = [1, 3, 0, 2];\n\n// 1. The report function\n\n// 2. Print two reports\n\n// 3. Print the team total\n',
    solutionCode: `const players = ["Zara", "Amir", "Ella", "Noah"];
const goalsScored = [1, 3, 0, 2];

const report = (index) => {
  return players[index] + " scored " + goalsScored[index];
};

console.log(report(1));
console.log(report(3));

const total = goalsScored[0] + goalsScored[1] + goalsScored[2] + goalsScored[3];
console.log("Team total: " + total);`,
    check: { output: 'Amir scored 3\nNoah scored 2\nTeam total: 6' },
    hints: [
      'Inside the function, use the parameter as the index in **both** arrays: `players[index]` and `goalsScored[index]`.',
      'Join the pieces with `+` and remember the spaces: `" scored "`.',
      'For the total, add `goalsScored[0]`, `goalsScored[1]`, `goalsScored[2]` and `goalsScored[3]`.'
    ],
    solution: 'Because the arrays are parallel, the same index gives a player **and** their goals. `report(1)` looks up `players[1]` (Amir) and `goalsScored[1]` (3) and returns `"Amir scored 3"`. The total adds the four elements: 1 + 3 + 0 + 2 = **6**. (In lesson 6.8 a loop will do this adding for you, however long the list is.)'
  },
  quiz: [
    {
      q: 'What is `days[2]`?',
      code: 'const days = ["Mon", "Tue", "Wed"];',
      options: ['Tue', 'Wed', 'Mon', 'undefined'],
      answer: 1,
      hint: 'Count from zero: Mon is 0…',
      explain: 'Index 0 is Mon, 1 is Tue, 2 is Wed.'
    },
    {
      q: 'What do you get if you ask for an index that does not exist?',
      options: ['An error that stops the program', '0', 'undefined', 'The last item'],
      answer: 2,
      hint: 'It means "nothing there".',
      explain: 'An out-of-range index gives `undefined`. The program keeps running.'
    },
    {
      q: 'The 5th item of an array is at which index?',
      options: ['5', '6', '0', '4'],
      answer: 3,
      hint: 'Index = position − 1.',
      explain: 'Because counting starts at 0, the 5th item is at index 4.'
    },
    {
      q: 'What does this print?',
      code: 'const nums = [10, 20, 30];\nlet i = 0;\nconsole.log(nums[i + 1]);',
      options: ['20', '10', '11', '30'],
      answer: 0,
      hint: 'Work out `i + 1` first, then look up that index.',
      explain: '`i + 1` is 1, and `nums[1]` is 20.'
    },
    {
      q: 'What does `team[-1]` give for `const team = ["Ali", "Bea", "Cal"];`?',
      options: ['"Cal"', 'undefined', 'An error', '"Ali"'],
      answer: 1,
      hint: 'JavaScript does not count backwards with negative indexes.',
      explain: 'There is no element at index -1, so the result is `undefined`.'
    }
  ],
  flashcards: [
    { front: 'How do you get the first element of `list`?', back: '`list[0]` — indexes start at 0.' },
    { front: 'The item at position *n* is at which index?', back: 'Index *n − 1* (e.g. the 3rd item is at index 2).' },
    { front: 'What do you get for an index past the end of an array?', back: '`undefined` — no error, just "nothing there".' },
    { front: 'Can the index be a variable?', back: 'Yes! `list[i]` uses whatever number is in `i`; `list[i + 1]` works too.' }
  ],
  summary: [
    'Get one element with **`array[index]`** — square brackets, not round ones.',
    'Indexes start at **0**: the item at position *n* is at index *n − 1*.',
    'Reading an element does not remove or change it.',
    'An index that does not exist (too big, or negative) gives **`undefined`**, not an error.',
    'The index can be a **variable** or a **sum**, like `lineup[position + 1]` — the key to looping later.'
  ]
});
