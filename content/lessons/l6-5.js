JSA.lesson({
  id: 'l6-5',
  title: 'Array Length',
  objectives: [
    'Use `.length` to count how many items are in an array.',
    'Get the last item of any array with `array[array.length - 1]`.',
    'Explain why the last index is always one less than the length.',
    'Check whether an array is empty with `array.length === 0`.'
  ],
  explanation: [
    'Every array knows how many items it holds. Just add **`.length`** after its name: `spellingWords.length`. You met `.length` on strings in Level 2, where it counted letters. On an array it counts **items** (elements).',
    '`.length` is a **property** — a piece of information that belongs to the array. Notice there are **no round brackets**: it is `words.length`, not `words.length()`. Round brackets are only for running functions.',
    'Here is a really important pattern. If an array has 4 items, their indexes are 0, 1, 2 and 3. So the **last index is always `length - 1`**. That means you can get the last item of **any** array, whatever its size, with `words[words.length - 1]`. JavaScript works out `words.length - 1` first, then uses that number as the index.',
    'Why not just type the index, like `words[3]`? Because lists change! If a new word is added tomorrow, `words[3]` is no longer the last one — but `words[words.length - 1]` still is. Code that uses `.length` keeps working however long the list gets.',
    '`.length` updates **automatically**. Add an item and the length goes up; remove one and it goes down. Here is a neat trick: because the next free index is always equal to the length, `words[words.length] = "necessary";` puts a new item **on the end**. (Next lesson you will learn `push()`, a tidier way to do the same thing.)',
    'An empty array has a length of `0`. So to check whether a list is empty, ask `if (list.length === 0)`. This is great for friendly messages like "No words tested yet!" instead of printing `undefined`.'
  ],
  keyTerms: [
    { term: '.length', meaning: 'A property that tells you how many elements an array has. An empty array has length 0.' },
    { term: 'property', meaning: 'A piece of information that belongs to a value, read with a dot: `words.length`. No round brackets needed.' },
    { term: 'last index', meaning: 'The index of the final element. It is always `length - 1`.' },
    { term: 'empty check', meaning: 'Testing whether an array has no items, with `array.length === 0`.' }
  ],
  realLife: {
    emoji: '📝',
    title: 'The weekly spelling list',
    text: 'Every Friday your teacher hands out the spelling list. The first thing you check is **how many words** there are — that is the `length`. If the list has 10 words, the last one is word number 10, but in JavaScript it lives at index **9**. If a bonus word is added on Wednesday, the list gets longer and the "last word" changes, but "the one at the bottom" is still the last one. That is why programmers say `words[words.length - 1]` instead of a fixed number.'
  },
  visual: [
    {
      type: 'array',
      caption: 'Four items, so length is 4 — but the last index is 3 (length − 1).',
      name: 'spellingWords',
      items: ['"because"', '"friend"', '"island"', '"rhythm"'],
      highlight: 3
    },
    {
      type: 'table',
      caption: 'Length vs last index for different arrays',
      headers: ['Array', '.length', 'Last index', 'Last item'],
      rows: [
        ['["yacht"]', '1', '0', '"yacht"'],
        ['["said", "were"]', '2', '1', '"were"'],
        ['["because", "friend", "island", "rhythm"]', '4', '3', '"rhythm"'],
        ['[]', '0', '(none)', 'undefined']
      ]
    }
  ],
  syntax: {
    code: 'array.length                     // how many items\narray[array.length - 1]          // the last item\narray[array.length] = newItem;   // add an item on the end\nif (array.length === 0) { ... }  // is it empty?',
    notes: [
      '`.length` is a property — **no** round brackets.',
      'The last index is always `length - 1`, because indexes start at 0.',
      'The length changes automatically when items are added or removed.',
      'An empty array has length `0`.'
    ]
  },
  example: {
    title: 'This week\'s spelling words',
    code: `const spellingWords = ["because", "friend", "island", "rhythm"];

console.log("Words this week:", spellingWords.length);
console.log("First word:", spellingWords[0]);
console.log("Last word:", spellingWords[spellingWords.length - 1]);

// A bonus word is added on the end
spellingWords[spellingWords.length] = "necessary";
console.log("Words now:", spellingWords.length);
console.log("Last word:", spellingWords[spellingWords.length - 1]);
console.log(spellingWords);

const testedWords = [];
if (testedWords.length === 0) {
  console.log("No words tested yet!");
}`,
    output: `Words this week: 4
First word: because
Last word: rhythm
Words now: 5
Last word: necessary
["because", "friend", "island", "rhythm", "necessary"]
No words tested yet!`
  },
  lineByLine: [
    { code: 'console.log("Words this week:", spellingWords.length);', explain: '`.length` counts the items: 4 words. No brackets after `length`.' },
    { code: 'console.log("Last word:", spellingWords[spellingWords.length - 1]);', explain: 'Inside the square brackets, JavaScript works out `4 - 1` = 3 first, then gets `spellingWords[3]`, which is `rhythm`.' },
    { code: 'spellingWords[spellingWords.length] = "necessary";', explain: 'The length is 4, so this is `spellingWords[4] = "necessary";`. Index 4 is the next free slot, right on the end.' },
    { code: 'console.log("Words now:", spellingWords.length);', explain: 'The length updated **automatically** to 5. We did not have to change it ourselves.' },
    { code: 'console.log("Last word:", spellingWords[spellingWords.length - 1]);', explain: 'Exactly the same line as before — but now it gives `necessary`, because the length is 5 and 5 − 1 = 4. That is why `.length - 1` is better than a fixed number.' },
    { code: 'if (testedWords.length === 0) {', explain: 'An empty array has length 0, so this condition is `true` and the friendly message is printed.' }
  ],
  mistakes: [
    {
      title: 'Putting brackets after length',
      wrong: `const words = ["said", "were"];
console.log(words.length());`,
      right: `const words = ["said", "were"];
console.log(words.length);`,
      why: '`length` is a **property**, not a function. Adding `()` tells JavaScript to *run* it, and you get *"TypeError: words.length is not a function"*.'
    },
    {
      title: 'Using length as the last index',
      wrong: `const words = ["said", "were", "their"];
console.log(words[words.length]);   // undefined`,
      right: `const words = ["said", "were", "their"];
console.log(words[words.length - 1]);   // their`,
      why: 'With 3 items, `words.length` is 3 — but the indexes only go up to **2**. There is nothing at index 3, so you get `undefined`. Always subtract 1 to reach the last item.'
    },
    {
      title: 'Checking for empty with === []',
      wrong: `const tested = [];
if (tested === []) {
  console.log("Empty!");
}`,
      right: `const tested = [];
if (tested.length === 0) {
  console.log("Empty!");
}`,
      why: 'Every `[]` you write makes a **brand-new** array, and `===` only says `true` for arrays if they are the *very same* array. So `tested === []` is **always false** — even when `tested` is empty! Check the length instead.'
    }
  ],
  teacher: {
    overview: 'Two big ideas: `.length` counts items, and **last index = length − 1**. The pattern `arr[arr.length - 1]` will appear constantly, so make sure they can read it aloud and explain it. The empty check `arr.length === 0` sets up safe code for the next two lessons.',
    script: [
      'Before the screen: write four spelling words on separate cards and lay them in a row with index labels 0–3 underneath.',
      'Ask: "How many cards are there?" (4.) Say: "That is the length." Ask: "What is the last index?" (3.) Write on paper: **length 4, last index 3**.',
      'Add a fifth card. Ask the same two questions again. Repeat with 2 cards and 1 card until they spot the rule: last index = length − 1.',
      'Write `words[words.length - 1]` and read it from the inside out: "words dot length is 5, minus 1 is 4, words at index 4 is…" Let them point at the card.',
      'Run the example. Point out that the two "Last word" lines are identical code but give different answers because the length changed.',
      'Take all the cards away. Ask: "What is the length now?" (0.) Show the `if (testedWords.length === 0)` check.',
      'Show the `words.length()` mistake and the `words[words.length]` mistake. Let them read the error / `undefined` and explain why.',
      'Practice questions and quiz. Finish by asking them to explain `arr[arr.length - 1]` to you in their own words.'
    ],
    questionsToAsk: [
      'What does `.length` tell you about an array? (How many items it has.)',
      'An array has 7 items. What is its last index? (6.)',
      'Why is `words[words.length - 1]` better than `words[3]`? (It still finds the last item when the list grows or shrinks.)',
      'How do you check if an array is empty? (`array.length === 0`.)'
    ],
    watchFor: [
      'Writing `length()` with brackets.',
      'Using `arr[arr.length]` and getting `undefined`.',
      'Mixing up the number of letters in a word with the number of items in the array.',
      'Trying `if (list === [])` to check for empty.'
    ],
    explorerTips: 'Use physical cards and count them out loud every time. Draw the table "length vs last index" together for arrays of 1, 2, 3 and 4 items so they discover the "minus one" rule themselves. Keep code short and run it often.',
    challengerTips: 'Ask them to find the **middle** item using `Math.floor(list.length / 2)`, and explore what setting `list.length = 2` does (see the deeper section). The challenge asks for a function that works for empty, single-item and long lists — push them to test all three.'
  },
  explorer: {
    analogy: 'Think of a **bus with numbered seats**, starting at seat 0. If 5 children get on, the **length** is 5 — but because the first child sits in seat 0, the last child is in seat **4**.\n\n- How many children? → `bus.length` → 5\n- Who is in the last seat? → `bus[bus.length - 1]` → seat 4\n- A new child gets on? They sit in seat `bus.length` (seat 5), and now the length is 6.\n- Nobody on the bus? → `bus.length === 0`'
  },
  challenger: {
    deeper: 'To find the **middle** item, divide the length by 2 and round down: `Math.floor(list.length / 2)`. For 5 items that is index 2 — exactly in the middle.\n\nHere is something unusual: `.length` can also be **set**. Writing `words.length = 2;` chops the array down to its first 2 items, throwing the rest away. It is rarely needed, but it shows that the length and the items are tightly linked.\n\nAnd a preview of lesson 6.8: because the indexes run from `0` to `length - 1`, the loop `for (let i = 0; i < words.length; i++)` visits every index exactly once — whatever the length.',
    code: `const words = ["because", "friend", "island", "rhythm", "necessary"];
const middle = Math.floor(words.length / 2);
console.log(middle, words[middle]);

words.length = 2;
console.log(words);`,
    output: `2 island
["because", "friend"]`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: '`const bag = ["pen", "ruler", "rubber"];`\n\nWhat is `bag.length`?',
      options: ['2', '3', '4', '"rubber"'],
      answer: 1,
      hints: ['`.length` counts the items — it does not start at 0.'],
      solution: '`bag.length` is **3** because there are three items. (The last *index* is 2, but the *length* is 3.)'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print? Type the exact output.',
      code: `const words = ["quiet", "quite", "guard"];
console.log(words[words.length - 1]);`,
      answer: 'guard',
      hints: ['First work out `words.length - 1`.', 'The length is 3, so the index is…'],
      solution: '`words.length` is 3, so `words.length - 1` is 2, and `words[2]` is **guard** — the last item.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blank so the code prints the **last** word, whatever the length of the list.',
      code: `const words = ["calendar", "library", "February", "Wednesday"];
console.log(words[words.___ - 1]);`,
      blanks: [['length']],
      output: 'Wednesday',
      hints: ['Which property tells you how many items there are?'],
      solution: '`words[words.length - 1]` — the length is 4, so this is `words[3]`, which is `Wednesday`.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: to get the length of an array you write `words.length()` with round brackets.',
      answer: false,
      hints: ['Is `length` a function, or a piece of information?'],
      solution: '**False.** `length` is a **property**, so there are no brackets: `words.length`. Writing `words.length()` gives a TypeError.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Using the `spelling` array, print the **number of words**, then print the **last word** using `.length` (do not type its index as a number).',
      starter: 'const spelling = ["answer", "busy", "eight", "enough", "favourite"];\n\n// Print how many words\n\n// Print the last word using .length\n',
      solutionCode: `const spelling = ["answer", "busy", "eight", "enough", "favourite"];
console.log(spelling.length);
console.log(spelling[spelling.length - 1]);`,
      check: { output: '5\nfavourite' },
      hints: ['The first line just needs `spelling.length`.', 'For the last word, the index is `spelling.length - 1`.'],
      solution: '`spelling.length` is 5. `spelling[spelling.length - 1]` is `spelling[4]`, which is `favourite`. This code would still find the last word if more were added.'
    },
    {
      id: 'p6', type: 'error',
      q: 'Lina wants to print the last word, but she gets `undefined`. What is wrong?',
      code: `const list = ["early", "earth", "eight"];
console.log(list[list.length]);`,
      options: [
        '`length` needs brackets: `list.length()`.',
        'The last index is one less than the length, so it should be `list[list.length - 1]`.',
        'You cannot use `.length` inside square brackets.',
        'Arrays of words do not have a length.'
      ],
      answer: 1,
      solutionCode: `const list = ["early", "earth", "eight"];
console.log(list[list.length - 1]);`,
      output: 'eight',
      hints: ['What is `list.length` here? Is there an element at that index?'],
      solution: '`list.length` is 3, but the indexes only go 0, 1, 2. `list[3]` does not exist, so it is `undefined`. Subtract 1: `list[list.length - 1]` gives `eight`.'
    },
    {
      id: 'p7', type: 'predict',
      q: 'Watch the length change. What does this print?',
      code: `const tricky = ["said", "were"];
console.log(tricky.length);
tricky[tricky.length] = "their";
console.log(tricky.length);
console.log(tricky);`,
      answer: '2\n3\n["said", "were", "their"]',
      hints: ['On line 3, `tricky.length` is 2, so it is `tricky[2] = "their";`', 'The length updates by itself.'],
      solution: 'It starts with length **2**. Line 3 puts "their" at index 2 (the next free slot), so the length becomes **3** and the array is `["said", "were", "their"]`.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'An array has **6** items. What is the index of the last item?',
      options: ['6', '7', '0', '5'],
      answer: 3,
      hints: ['Indexes start at 0. Count 0, 1, 2… six times.'],
      solution: 'The indexes are 0, 1, 2, 3, 4, 5, so the last index is **5** — always length − 1.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const tested = [];
console.log(tested.length);`,
      options: ['undefined', '0', '1', '[]'],
      answer: 1,
      hints: ['How many items are in an empty array?'],
      solution: 'It prints `0`. An empty array has no items, so its length is 0.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Careful: some of these count **items**, some count **letters**. What is printed?',
      code: `const a = ["cat", "elephant"];
console.log(a.length, a[0].length, a[a.length - 1].length);`,
      answer: '2 3 8',
      hints: ['`a.length` is about the array. `a[0].length` is about the string inside it.', '`a[a.length - 1]` is "elephant".'],
      solution: '`a.length` is **2** (two items). `a[0]` is "cat", which has **3** letters. `a[a.length - 1]` is "elephant", which has **8** letters. Output: `2 3 8`.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write an arrow function `describe` that takes an array and **returns**:\n\n- `"empty"` if it has no items\n- `"1 word"` if it has exactly one item\n- otherwise the length followed by `" words"` (e.g. `"3 words"`).\n\nThe checker will call it with three different arrays.',
      starter: '// Write describe here\n',
      solutionCode: `const describe = (list) => {
  if (list.length === 0) {
    return "empty";
  } else if (list.length === 1) {
    return "1 word";
  }
  return list.length + " words";
};`,
      check: {
        output: 'empty\n1 word\n3 words',
        tests: 'console.log(describe([]));\nconsole.log(describe(["yacht"]));\nconsole.log(describe(["sure", "eye", "busy"]));'
      },
      hints: ['Use an `if` / `else if` on `list.length`.', 'For the last case, join the length and the text: `list.length + " words"`.'],
      solution: 'Check the special cases first: length 0 → "empty", length 1 → "1 word". Otherwise return `list.length + " words"`. Because it uses `.length`, it works for an array of any size.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Bookends.** Write an arrow function `bookends` that takes an array and **returns** a string:\n\n- if the array is empty → `"Nothing here!"`\n- if it has exactly one item → `"Only: "` followed by that item\n- otherwise → the first item, `" to "`, the last item, then the number of items in brackets, like `"because to rhythm (4 items)"`.\n\nThen print `bookends([])`, `bookends(["yacht"])` and `bookends(["because", "friend", "island", "rhythm"])`.',
    starter: '// Write bookends here\n\n\n// Test it with the three arrays\n',
    solutionCode: `const bookends = (list) => {
  if (list.length === 0) {
    return "Nothing here!";
  }
  if (list.length === 1) {
    return "Only: " + list[0];
  }
  const first = list[0];
  const last = list[list.length - 1];
  return first + " to " + last + " (" + list.length + " items)";
};

console.log(bookends([]));
console.log(bookends(["yacht"]));
console.log(bookends(["because", "friend", "island", "rhythm"]));`,
    check: { output: 'Nothing here!\nOnly: yacht\nbecause to rhythm (4 items)' },
    hints: [
      'Deal with the empty array **first**, using `list.length === 0`, and `return` straight away.',
      'The first item is `list[0]` and the last item is `list[list.length - 1]`.',
      'Build the final string with `+`: `first + " to " + last + " (" + list.length + " items)"`.'
    ],
    solution: 'The function checks the length before touching any items — so an empty list never gives `undefined` in the message. For longer lists, `list[0]` is the first item and `list[list.length - 1]` is the last, whatever the size. The `return` statements hand back a different string for each case.'
  },
  quiz: [
    {
      q: 'What is the length of this array?',
      code: 'const letters = ["a", "b", "c", "d"];',
      options: ['3', '5', '4', '"d"'],
      answer: 2,
      hint: 'Count the items, starting from 1.',
      explain: 'There are four items, so `letters.length` is 4. (The last index is 3.)'
    },
    {
      q: 'Which expression gets the **last** item of `list`, whatever its length?',
      options: ['list[list.length]', 'list[-1]', 'list.last', 'list[list.length - 1]'],
      answer: 3,
      hint: 'The last index is one less than the length.',
      explain: '`list[list.length - 1]` always reaches the last element. `list[list.length]` and `list[-1]` give `undefined`.'
    },
    {
      q: 'How should you check whether an array called `list` is empty?',
      options: ['list === []', 'list.length === 0', 'list[0] === 0', 'list.length() === 0'],
      answer: 1,
      hint: 'An empty array has no items. What is its length?',
      explain: '`list.length === 0` is the reliable check. `list === []` is always false, because every `[]` is a brand-new array.'
    },
    {
      q: 'What is `n.length` after this code?',
      code: 'const n = [5, 6];\nn[2] = 7;',
      options: ['3', '2', '7', '4'],
      answer: 0,
      hint: 'Index 2 was the next free slot.',
      explain: 'Adding an item at index 2 makes the array `[5, 6, 7]`, so the length updates to 3.'
    },
    {
      q: 'What does `["hello", "hi"].length` give?',
      options: ['7', '5', '2', '1'],
      answer: 2,
      hint: 'On an array, `.length` counts items, not letters.',
      explain: 'The array has two items, so its length is 2. (`"hello".length` on its own would be 5.)'
    }
  ],
  flashcards: [
    { front: 'How do you find how many items are in `list`?', back: '`list.length` — no brackets, it is a property.' },
    { front: 'How do you get the last item of `list`?', back: '`list[list.length - 1]`' },
    { front: 'Why is the last index `length - 1`?', back: 'Because indexes start at 0, so a list of 4 items has indexes 0–3.' },
    { front: 'How do you check if `list` is empty?', back: '`list.length === 0`' }
  ],
  summary: [
    '**`.length`** tells you how many items an array has — it is a property, so no brackets.',
    'The last index is always **`length - 1`**, so the last item is `list[list.length - 1]`.',
    'Code that uses `.length` keeps working when the list grows or shrinks.',
    'The length updates automatically; `list[list.length] = item;` adds an item on the end.',
    'Check for an empty array with **`list.length === 0`** (not `list === []`).'
  ]
});
