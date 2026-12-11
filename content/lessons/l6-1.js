JSA.lesson({
  id: 'l6-1',
  title: 'What Are Arrays?',
  objectives: [
    'Explain what an array is using the picture of an egg box or a train.',
    'Say why one array is better than lots of separate variables.',
    'Recognise array code: square brackets `[ ]` with items separated by commas.',
    'Print a whole array with `console.log()` and read what the console shows.'
  ],
  explanation: [
    'So far, every variable you have made holds **one** value: one name, one score, one true/false. But lots of real things are **lists**: the pupils in a class, the players in a team, the items in a game backpack.',
    'Imagine storing a class register with separate variables: `pupil1`, `pupil2`, `pupil3`… all the way to `pupil30`. That is 30 lines of code, 30 names to remember, and if a new pupil joins you have to invent `pupil31`. Very boring, and very easy to get wrong.',
    'An **array** fixes this. It is **one variable that holds a whole list** of values. You write the list inside **square brackets** `[ ]` and put a **comma** between each item: `const register = ["Maya", "Leo", "Zara"];`',
    'Each value in the list is called an **element** (you can also just say *item*). An array is an **ordered** list: the items stay in exactly the order you wrote them, like carriages in a train. "Maya" is first, "Leo" is second, "Zara" is third — until *you* decide to change that.',
    'Every element has a position number called its **index**. Here is the surprising part: computers start counting at **0**, so the first item is at index 0, the second at index 1, and so on. You will practise this properly in lesson 6.3, but you can already peek: `register[0]` means "the item at index 0", which is "Maya".',
    'When you `console.log()` an array, the console shows the whole list with its square brackets, like `["Maya", "Leo", "Zara"]`. Text items are shown **with** double quotes so you can see exactly where each one starts and ends.',
    'Why are arrays such a big deal? One name for the whole group. Easy to add or remove items. And later in this level you will combine arrays with **loops** to visit every item automatically — whether the list has 3 items or 3,000.'
  ],
  keyTerms: [
    { term: 'array', meaning: 'One variable that stores a whole ordered list of values, written inside square brackets `[ ]`.' },
    { term: 'element', meaning: 'One value inside an array. Also called an *item*.' },
    { term: 'index', meaning: 'The position number of an element in an array. Counting starts at 0, so the first element is at index 0.' },
    { term: 'square brackets', meaning: 'The `[` and `]` symbols. They wrap the items of an array, and are also used to grab an item, as in `register[0]`.' },
    { term: 'ordered', meaning: 'Kept in a fixed order. An array remembers which item is first, second, third and so on.' }
  ],
  realLife: {
    emoji: '🥚',
    title: 'An egg box',
    text: 'When you buy six eggs, you do not carry six loose eggs home in your hands — you carry **one egg box**. The box has a name on the lid ("eggs"), and inside are cups in a neat row, each holding one egg. If someone says "pass me the egg in the first cup", you know exactly where to look. An array is a box like that for your program: **one name**, lots of values, each sitting in its own numbered spot.'
  },
  visual: [
    {
      type: 'array',
      caption: 'One variable called register holding five names. The small numbers under each box are the index numbers — they start at 0, not 1.',
      name: 'register',
      items: ['"Maya"', '"Leo"', '"Zara"', '"Amir"', '"Priya"'],
      highlight: 0
    },
    {
      type: 'compare',
      caption: 'Storing a class register: lots of separate variables vs one array',
      columns: [
        {
          title: 'Separate variables',
          emoji: '😩',
          points: [
            'let pupil1 = "Maya";',
            'let pupil2 = "Leo";',
            'let pupil3 = "Zara";',
            'One new line (and a new name) for every pupil',
            'No easy way to work with "all the pupils" at once'
          ]
        },
        {
          title: 'One array',
          emoji: '😎',
          points: [
            'const register = ["Maya", "Leo", "Zara"];',
            'One line, one name for the whole class',
            'Easy to add, remove and change pupils',
            'Loops can visit every pupil for you (lesson 6.8)'
          ]
        }
      ]
    }
  ],
  syntax: {
    code: 'const listName = [item0, item1, item2];\nconsole.log(listName);      // prints the whole list\nconsole.log(listName[0]);   // peek at the first item',
    notes: [
      'The items go inside **square brackets** `[ ]`.',
      'Put a **comma** between items (but not after the last one).',
      'Text items need quotes (`"Maya"`); numbers and `true`/`false` do not.',
      'Arrays are usually made with `const` — lesson 6.2 explains why the list can still change.'
    ]
  },
  example: {
    title: 'A class register, two ways',
    code: `// Without an array: one variable per pupil
let pupil1 = "Maya";
let pupil2 = "Leo";
let pupil3 = "Zara";
console.log(pupil1, pupil2, pupil3);

// With an array: ONE variable for the whole class
const register = ["Maya", "Leo", "Zara", "Amir", "Priya"];
console.log(register);
console.log("First on the register:", register[0]);`,
    output: `Maya Leo Zara
["Maya", "Leo", "Zara", "Amir", "Priya"]
First on the register: Maya`
  },
  lineByLine: [
    { code: 'let pupil1 = "Maya";', explain: 'The old way: one box per pupil. Three pupils already need three variables — imagine thirty!' },
    { code: 'console.log(pupil1, pupil2, pupil3);', explain: 'To print them all we have to type every single name. If we add `pupil4`, we must remember to add it here too.' },
    { code: 'const register = ["Maya", "Leo", "Zara", "Amir", "Priya"];', explain: 'The new way: **one** variable called `register`. The square brackets say "this is a list", and the commas separate the five names. The order is kept: Maya first, Priya last.' },
    { code: 'console.log(register);', explain: 'Print the whole array. The console shows the square brackets and puts quotes around each name, so you can see it is a list of text values.' },
    { code: 'console.log("First on the register:", register[0]);', explain: 'A sneak peek at lesson 6.3: `register[0]` means "the element at index 0" — the first item, `Maya`. Because it is a single text value printed on its own, there are no quotes this time.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the commas',
      wrong: `const register = ["Maya" "Leo" "Zara"];`,
      right: `const register = ["Maya", "Leo", "Zara"];`,
      why: 'Without commas, JavaScript cannot tell where one item ends and the next begins, so it stops with a **SyntaxError**. Every item needs a comma after it — except the last one.'
    },
    {
      title: 'Using round brackets instead of square brackets',
      wrong: `const register = ("Maya", "Leo", "Zara");
console.log(register);`,
      right: `const register = ["Maya", "Leo", "Zara"];
console.log(register);`,
      why: 'This one is sneaky: there is **no error**! With round brackets JavaScript just keeps the **last** value, so it prints `Zara` and the other names vanish. Arrays always use **square** brackets `[ ]`.'
    },
    {
      title: 'Forgetting quotes around text items',
      wrong: `const pets = ["cat", dog, "hamster"];`,
      right: `const pets = ["cat", "dog", "hamster"];`,
      why: 'Without quotes, JavaScript thinks `dog` is the name of a **variable**, goes looking for it, cannot find it and shows *"ReferenceError: dog is not defined"*. Text items always need quotes.'
    }
  ],
  teacher: {
    overview: 'The big idea: an array is **one variable holding a whole ordered list**. If they can say why `register` beats `pupil1`, `pupil2`, `pupil3`… and can write a simple array with square brackets and commas, the lesson is a success. Indexes are only previewed here — do not worry if "starts at 0" still feels odd; lesson 6.3 drills it.',
    script: [
      'Before the screen: line up five paper cups (or an egg box) on the table. Put a name slip in each cup. Write `register` on a sticky note and put it in front of the whole row.',
      'Say: "Until now every variable was one box with one thing inside. Today we get a box that holds a whole list. It is called an **array**."',
      'Ask: "If our class had 30 pupils and we used one variable each, how many variables would we need?" (30.) "And if a new pupil joins?" (Another one — and change code everywhere.) Let them feel how annoying that is.',
      'Write `const register = ["Maya", "Leo", "Zara"];` on paper. Point at each part: name, `=`, square brackets, quotes, commas. Read it aloud: "register is a list: Maya, Leo, Zara."',
      'Stick small labels 0, 1, 2, 3, 4 under the cups. Say: "Each spot has a number called an index. Computers start counting at zero." Ask: "Which number is under the first cup?" (0.)',
      'Open the example. Run it. Point out the square brackets and quotes in the output, and that `register[0]` prints Maya without quotes because it is just one value.',
      'Show the round-brackets mistake and run it. Ask: "Why did only Zara print?" Let them guess, then explain that only square brackets make a list.',
      'Practice questions for 10–15 minutes, then the quiz. Finish by asking each student to make an array about something they love (games, snacks, pets) and print it.'
    ],
    questionsToAsk: [
      'What is an array? (One variable that holds a whole ordered list of values.)',
      'What symbols wrap the items of an array, and what goes between the items? (Square brackets; commas.)',
      'Why is one array better than 30 separate variables? (One name, less code, easy to add/remove, and loops can visit every item.)',
      'What index does the first item have? (0.)'
    ],
    watchFor: [
      'Using round `( )` or curly `{ }` brackets instead of square brackets.',
      'Forgetting quotes around text items, or putting quotes around numbers they want to add later.',
      'Thinking the first item is at index 1. Gently point back to the cups: the first label says 0.'
    ],
    explorerTips: 'Keep the cups or egg box on the table all lesson and act out every array before typing it. Let them choose what goes in each array (their favourite snacks, pets, games) so it feels personal. Repeat the sentence "one name, a whole list" often. Stick to arrays of 3–4 text items.',
    challengerTips: 'Ask them to make arrays of numbers and true/false values too, and to predict exactly what the console will show (including quotes and brackets). Introduce the idea of **parallel arrays** (two lists where position 0 in one matches position 0 in the other) — the challenge uses this.'
  },
  explorer: {
    analogy: 'Picture a **train**. The whole train has one name — say, `register` — and it pulls a line of carriages. Each carriage carries one passenger.\n\n- The carriages are always in the same order, front to back.\n- Each carriage has a number painted on its side, and the very first carriage is number **0**.\n- To find a passenger, you only need the train name and the carriage number: `register[0]` means "train register, carriage 0".\n\nOne train, many carriages. One array, many items!'
  },
  challenger: {
    deeper: 'An array is a **data structure** — a way of organising data so it is easy to use. Arrays are the most common data structure in programming.\n\nWhy does counting start at 0? Think of the index as **"how many steps from the start"**. The first item is 0 steps from the start, the second is 1 step away, and so on. Inside the computer the items sit next to each other in memory, so JavaScript can jump straight to any index instantly, without walking through the whole list.',
    code: `const planets = ["Mercury", "Venus", "Earth", "Mars"];
console.log(planets[0]);
console.log(planets[2]);
console.log(planets);`,
    output: `Mercury
Earth
["Mercury", "Venus", "Earth", "Mars"]`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line correctly creates an array of three pets?',
      options: [
        'const pets = "cat", "dog", "fish";',
        'const pets = ["cat" "dog" "fish"];',
        'const pets = ["cat", "dog", "fish"];',
        'const pets = (cat, dog, fish);'
      ],
      answer: 2,
      hints: ['Arrays need a special kind of bracket around the whole list.', 'Look for square brackets, quotes around each word and commas between items.'],
      solution: '`const pets = ["cat", "dog", "fish"];` — square brackets around the list, quotes around each text item, and commas between them. The others are missing brackets, commas or quotes.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print? Type the exact output.',
      code: `const colours = ["red", "green", "blue"];
console.log(colours);`,
      answer: '["red", "green", "blue"]',
      hints: ['When you print a whole array, the console shows the brackets too.', 'Text items inside an array are shown with double quotes.'],
      solution: 'It prints `["red", "green", "blue"]` — the whole list, with square brackets, double quotes around each text item and commas with a space between them.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: an array keeps its items in the order you wrote them.',
      answer: true,
      hints: ['Think about the carriages of a train.'],
      solution: '**True.** Arrays are **ordered** lists. The first item you write stays first (index 0) until your code changes it.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks so that `snacks` is an array, then print it.',
      code: `const snacks = ___"crisps", "apple", "popcorn"___;
console.log(snacks);`,
      blanks: [['['], [']']],
      output: '["crisps", "apple", "popcorn"]',
      hints: ['What kind of brackets wrap an array?', 'You need an opening one and a closing one.'],
      solution: 'Square brackets: `["crisps", "apple", "popcorn"]`. The opening `[` starts the list and the closing `]` ends it. The program prints `["crisps", "apple", "popcorn"]`.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Create an array called `sports` holding `"football"`, `"tennis"` and `"swimming"` (in that order), then print the whole array.',
      starter: '// Make your sports array here\n\n// Print it\n',
      solutionCode: `const sports = ["football", "tennis", "swimming"];
console.log(sports);`,
      check: { output: '["football", "tennis", "swimming"]' },
      hints: ['Start with `const sports = [`', 'Put quotes around each sport and commas between them, then `console.log(sports);`'],
      solution: '`const sports = ["football", "tennis", "swimming"];` makes the list and `console.log(sports);` prints it as `["football", "tennis", "swimming"]`.'
    },
    {
      id: 'p6', type: 'mcq',
      q: 'How many **variables** does this line create?\n\n`const days = ["Mon", "Tue", "Wed", "Thu"];`',
      options: ['4', '0', '5', '1'],
      answer: 3,
      hints: ['Count the names on the left of the `=` sign, not the items.'],
      solution: '**1.** There is only one variable, `days`. It holds **four elements**, but it is still a single variable — that is the whole point of an array.'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const toys = ["robot", "kite"];
console.log(toys);`,
      options: ['robot kite', '["robot", "kite"]', 'toys', '[robot, kite]'],
      answer: 1,
      hints: ['We are printing the whole array, not one item.', 'Text inside an array is shown with quotes.'],
      solution: 'It prints `["robot", "kite"]`. Printing a whole array shows the square brackets, and each text item is shown inside double quotes.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Make an array called `fruits` holding `"apple"`, `"banana"` and `"mango"`. Print it.',
      starter: '// 1. Make the fruits array\n\n// 2. Print it\n',
      solutionCode: `const fruits = ["apple", "banana", "mango"];
console.log(fruits);`,
      check: { output: '["apple", "banana", "mango"]' },
      hints: ['Square brackets, quotes around each fruit, commas in between.'],
      solution: '`const fruits = ["apple", "banana", "mango"];` then `console.log(fruits);` prints `["apple", "banana", "mango"]`.'
    },
    {
      id: 'p9', type: 'error', track: 'challenger',
      q: 'Leo expected this code to print all three names, but it only prints `Zara` — and there is no error message! What went wrong?',
      code: `const register = ("Maya", "Leo", "Zara");
console.log(register);`,
      options: [
        'The names should not have quotes.',
        '`console.log` can only print one name at a time.',
        'Round brackets do not make an array — JavaScript keeps only the last value. It needs square brackets.',
        'Arrays must be made with `let`, not `const`.'
      ],
      answer: 2,
      solutionCode: `const register = ["Maya", "Leo", "Zara"];
console.log(register);`,
      output: '["Maya", "Leo", "Zara"]',
      hints: ['Look closely at the shape of the brackets.', 'Which brackets have we used for every array in this lesson?'],
      solution: 'Only **square brackets** make an array. With round brackets, JavaScript works through the values and keeps just the last one, so `register` is simply `"Zara"`. Bugs that give no error are the trickiest kind — always check your output!'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'A teacher wants to store the names of all 28 pupils in her class. Explain to her why one array is better than 28 separate variables. Give at least **two** reasons.',
      hints: ['Think about how much code each way needs.', 'What happens when a new pupil joins? What if you want to do something to *every* pupil?'],
      solution: 'Good reasons include: **one name** (`register`) instead of 28 names to remember; **much less code**; adding or removing a pupil is easy instead of inventing `pupil29`; the order is kept automatically; and a **loop** can visit every pupil (to print them, count them or search them) without writing 28 lines.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Mini register.** Make three arrays where the positions match up:\n\n- `names`: `"Noah"`, `"Lina"`, `"Tariq"`, `"Ella"`\n- `ages`: `11`, `12`, `11`, `13`\n- `present`: `true`, `true`, `false`, `true`\n\nPrint each array with a label (`"Names:"`, `"Ages:"`, `"Present:"`), then print the first pupil\'s name and age on one line using index 0.',
    starter: '// Make the three arrays\n\n\n\n// Print them with labels\n\n\n\n// Print the first pupil\'s name and age\n',
    solutionCode: `const names = ["Noah", "Lina", "Tariq", "Ella"];
const ages = [11, 12, 11, 13];
const present = [true, true, false, true];

console.log("Names:", names);
console.log("Ages:", ages);
console.log("Present:", present);

console.log(names[0], ages[0]);`,
    check: { output: 'Names: ["Noah", "Lina", "Tariq", "Ella"]\nAges: [11, 12, 11, 13]\nPresent: [true, true, false, true]\nNoah 11' },
    hints: [
      'Numbers and `true`/`false` do **not** need quotes inside an array.',
      'To print a label and an array together, use a comma: `console.log("Ages:", ages);`',
      'The first item of any array is at index 0: `names[0]` and `ages[0]`.'
    ],
    solution: 'Three arrays, one per piece of information. Because the positions match, `names[0]` (Noah) goes with `ages[0]` (11) and `present[0]` (true). Lists that line up like this are called **parallel arrays**. The labels are printed with a comma so the console shows the array with its brackets.'
  },
  quiz: [
    {
      q: 'What is an array?',
      options: ['A variable that can only hold numbers', 'One variable that holds an ordered list of values', 'A type of error message', 'A loop that repeats forever'],
      answer: 1,
      hint: 'Think of the egg box: one box, many eggs.',
      explain: 'An array is a single variable that stores a whole list of values in order.'
    },
    {
      q: 'Which brackets do we use to make an array?',
      options: ['( )', '{ }', '< >', '[ ]'],
      answer: 3,
      hint: 'They are the same brackets used in `register[0]`.',
      explain: 'Arrays use square brackets: `["Maya", "Leo"]`.'
    },
    {
      q: 'What does this print?',
      code: 'const pets = ["cat", "dog"];\nconsole.log(pets);',
      options: ['["cat", "dog"]', 'cat dog', 'pets', '[cat, dog]'],
      answer: 0,
      hint: 'A whole array is printed with its brackets, and text items keep their quotes.',
      explain: 'Printing a whole array shows `["cat", "dog"]` — brackets, quotes and commas.'
    },
    {
      q: 'In an array, what is the index of the **first** item?',
      options: ['1', '-1', '0', 'It has no index'],
      answer: 2,
      hint: 'Computers start counting from…',
      explain: 'Array indexes start at 0, so the first item is at index 0.'
    },
    {
      q: 'What is one big advantage of an array over lots of separate variables?',
      options: ['Arrays make code run without errors', 'Arrays can only hold one value, so they are simpler', 'Arrays do not need a name', 'One name holds the whole list, and loops can visit every item'],
      answer: 3,
      hint: 'Think about a class of 30 pupils.',
      explain: 'An array keeps the whole list under one name and works brilliantly with loops — much less code than 30 separate variables.'
    }
  ],
  flashcards: [
    { front: 'What is an array?', back: 'One variable that holds a whole ordered list of values, written inside `[ ]`.' },
    { front: 'What is an element?', back: 'One value (item) inside an array.' },
    { front: 'What goes between the items in an array?', back: 'A comma, e.g. `["Maya", "Leo", "Zara"]`.' },
    { front: 'What index does the first item of an array have?', back: '0 — computers start counting at zero.' }
  ],
  summary: [
    'An **array** is one variable that holds a whole **ordered list** of values.',
    'Write arrays with **square brackets** and put **commas** between items: `["Maya", "Leo", "Zara"]`.',
    'Each value is an **element**; its position number is its **index**, and the first index is **0**.',
    '`console.log(array)` prints the whole list with brackets, and text items shown in double quotes.',
    'One array beats lots of separate variables: less code, one name, and loops can visit every item.'
  ]
});
