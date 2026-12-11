JSA.lesson({
  id: 'l7-4',
  title: 'Accessing Object Properties',
  objectives: [
    'Read a property with dot notation, like `book.title`.',
    'Read a property with bracket notation, like `book["title"]`.',
    'Explain when brackets are required: unusual keys, and keys stored in a variable.',
    'Predict that reading a missing property gives `undefined`.'
  ],
  explanation: [
    'Storing facts is only half the job — you also need to **get them back out**. JavaScript gives you **two ways** to read a property.',
    '**Dot notation**: the object\'s name, a dot, then the key — `book.title`. Read it aloud as *"book\'s title"*. It is short and clean, so it is what programmers use most of the time.',
    '**Bracket notation**: the object\'s name, then the key **as a string** inside square brackets — `book["title"]`. This gives exactly the same value as `book.title`. Notice the quotes: inside the brackets, JavaScript expects a piece of text.',
    'So why have brackets at all? Because there are two situations where **only brackets work**:\n- The key is **unusual** (has a space or dash, or starts with a digit): `book["reading age"]`. You cannot write `book.reading age`.\n- The key is **stored in a variable**: `const field = "author"; book[field]`. Here there are **no quotes**, because we want JavaScript to look inside the variable `field` and use what it finds (`"author"`).',
    'Be careful: dot notation always uses the key **exactly as typed**. `book.field` does **not** look inside the `field` variable — it looks for a property literally called *"field"*, which does not exist.',
    '**Missing properties.** If you read a key that is not in the object, JavaScript does not crash. It gives you `undefined`, meaning *"there is nothing here"*. That is handy for checking: `if (book.genre === undefined) { … }`. Keys are case-sensitive too, so `book.Title` is `undefined` if the key is `title`.',
    'Once you have read a property, you can use it anywhere you would use a normal value — in sums, in `if` statements, or joined into a sentence.'
  ],
  keyTerms: [
    { term: 'dot notation', meaning: 'Reading a property with a dot and the key name: `book.title`.' },
    { term: 'bracket notation', meaning: 'Reading a property by putting the key, as a string, in square brackets: `book["title"]`.' },
    { term: 'undefined', meaning: 'The value you get when you read a property that does not exist. It means "nothing is here".' },
    { term: 'case-sensitive', meaning: 'Capital and small letters count as different, so `title` and `Title` are different keys.' },
    { term: 'access', meaning: 'To read (get) the value of a property.' }
  ],
  realLife: {
    emoji: '📚',
    title: 'Asking the school librarian',
    text: 'Imagine a library record card for one book. You can ask the librarian **directly**: "What is this book\'s *author*?" — that is dot notation, `book.author`. Or you can hand over a **slip of paper** with a word written on it, and the librarian reads the slip to find out which fact you want — that is bracket notation with a variable, `book[slip]`. The slip is useful when you do not know in advance which fact you will need. And if you ask for a fact that is not on the card ("What is its *smell*?"), the librarian just says "nothing written here" — that is `undefined`.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'Two ways to read the same property.',
      columns: [
        { title: 'Dot notation', emoji: '⚫', points: ['`book.title`', 'Short and easy to read', 'Key must be a normal name', 'Uses the key exactly as typed'] },
        { title: 'Bracket notation', emoji: '🔲', points: ['`book["title"]`', 'Works for unusual keys: `book["reading age"]`', 'Works with a variable: `book[field]`', 'A string inside the brackets'] }
      ]
    },
    {
      type: 'steps',
      caption: 'How JavaScript works out book[field]',
      items: [
        { title: 'const field = "pages";', text: 'A variable called `field` holds the text `"pages"`.' },
        { title: 'book[field]', text: 'No quotes inside the brackets, so JavaScript looks inside the **variable** `field`…' },
        { title: 'book["pages"]', text: '…finds `"pages"`, and uses that as the key.' },
        { title: '312', text: 'It fetches the value stored under `pages`: **312**.' }
      ]
    }
  ],
  syntax: {
    code: `object.key            // dot notation
object["key"]         // bracket notation with a string
object["odd key"]     // brackets needed: unusual key name
object[variable]      // brackets needed: key stored in a variable (no quotes!)
object.missingKey     // undefined — the key does not exist`,
    notes: [
      'Dot and bracket notation give the same value for normal keys.',
      'With brackets, a **written** key needs quotes: `book["title"]`.',
      'With brackets, a **variable** has no quotes: `book[field]`.',
      'Reading a key that does not exist gives `undefined`, not an error.'
    ]
  },
  example: {
    title: 'Checking a library book',
    code: `const book = {
  title: "The Clockwork Owl",
  author: "Lina Morales",
  pages: 312,
  "reading age": 10,
  isOnLoan: false
};

console.log(book.title);
console.log(book["author"]);
console.log(book["reading age"]);

const field = "pages";
console.log(field + ": " + book[field]);

console.log(book.genre);

if (book.isOnLoan === false) {
  console.log("You can borrow " + book.title + " today!");
}`,
    output: `The Clockwork Owl
Lina Morales
10
pages: 312
undefined
You can borrow The Clockwork Owl today!`
  },
  lineByLine: [
    { code: 'console.log(book.title);', explain: '**Dot notation**: go into `book` and read the value labelled `title`.' },
    { code: 'console.log(book["author"]);', explain: '**Bracket notation** with a string. Exactly the same as `book.author` — just a different way of writing it.' },
    { code: 'console.log(book["reading age"]);', explain: 'This key has a space, so dot notation cannot reach it. Brackets with the key in quotes work: `10`.' },
    { code: 'const field = "pages";', explain: 'Store the **name of a key** in an ordinary variable.' },
    { code: 'console.log(field + ": " + book[field]);', explain: '`field` (no quotes) means "look inside the variable", so `book[field]` becomes `book["pages"]`, which is `312`. The first `field` just prints the word `pages`.' },
    { code: 'console.log(book.genre);', explain: 'There is no `genre` key, so JavaScript gives `undefined` — no crash.' },
    { code: 'if (book.isOnLoan === false) {', explain: 'A property can be used in a condition like any other value. The book is not on loan, so the message prints.' }
  ],
  mistakes: [
    {
      title: 'Leaving out the quotes inside brackets',
      wrong: `const book = { title: "The Clockwork Owl" };
console.log(book[title]);`,
      right: `const book = { title: "The Clockwork Owl" };
console.log(book["title"]);`,
      why: 'Without quotes, JavaScript thinks `title` is a **variable** and looks for it. There is no variable called `title`, so you get *ReferenceError: title is not defined*. A written key in brackets needs quotes.'
    },
    {
      title: 'Using dot notation with a variable',
      wrong: `const field = "author";
console.log(book.field);   // undefined`,
      right: `const field = "author";
console.log(book[field]);  // Lina Morales`,
      why: 'Dot notation always uses the word **exactly as typed**, so `book.field` looks for a key called *"field"*. To use the value inside a variable, you must use brackets.'
    },
    {
      title: 'Using dot notation with an unusual key',
      wrong: `console.log(book.reading age);`,
      right: `console.log(book["reading age"]);`,
      why: 'Dot notation only works for keys that follow the naming rules. With a space in the key, JavaScript gets confused and shows a *SyntaxError*. Use brackets and quotes.'
    },
    {
      title: 'Wrong capital letters',
      wrong: `console.log(book.Title);   // undefined`,
      right: `console.log(book.title);   // The Clockwork Owl`,
      why: 'Keys are **case-sensitive**. `Title` and `title` are different keys, and `Title` does not exist, so you get `undefined`. Copy the key exactly.'
    }
  ],
  teacher: {
    overview: 'Two ways to read a property: dot (everyday) and brackets (when the key is unusual or in a variable). The real "aha" is **`book[field]` versus `book["field"]` versus `book.field`** — no quotes means "look inside the variable". Also make sure they expect `undefined` for missing keys.',
    script: [
      'Write a library card on paper: title, author, pages, reading age. Say: "Last lessons we made objects. Today we get facts back out."',
      'Say: "The everyday way is the dot: `book.title`. Read it as book\'s title." Run the first line of the example.',
      'Show `book["author"]`. Ask: "Is this the same or different from `book.author`?" (Same.) Say: "Brackets want a string, so we use quotes."',
      'Ask: "How would we read `reading age`?" Let them try `book.reading age` and see the error. Then show `book["reading age"]`.',
      'Play the slip-of-paper game: write `pages` on a slip and hand it over. Say: "`const field = "pages";` is the slip. `book[field]` reads the slip and fetches that fact." Change the slip to `author` and run again.',
      'Ask them to predict `book.field` and `book["field"]` before running. (Both are undefined — they look for a key called "field".) Then `book[field]`.',
      'Show `book.genre` and `book.Title`. Say: "No crash, just undefined — the card has nothing written there."',
      'Practice questions, then the quiz. Finish with: "When MUST you use brackets?" (Unusual key, or key in a variable.)'
    ],
    questionsToAsk: [
      'What is the difference between `book["title"]` and `book[title]`? (The first uses the text "title"; the second looks for a variable called title.)',
      'When must you use bracket notation? (When the key has a space/dash/starts with a digit, or when the key is stored in a variable.)',
      'What does reading a missing property give? (`undefined`)',
      'If `const k = "pages";`, what does `book.k` give? (`undefined` — it looks for a key called "k".)'
    ],
    watchFor: [
      'Forgetting quotes in `book["title"]`, giving a ReferenceError.',
      'Adding quotes around a variable: `book["field"]` instead of `book[field]`.',
      'Using dot notation with a variable: `book.field`.',
      'Expecting an error for missing keys instead of `undefined`.'
    ],
    explorerTips: 'Keep dot notation as the "main road" and bracket notation as the "special road". Use physical slips of paper for the variable version and act it out many times. Do several "same or different?" comparisons between `book.title` and `book["title"]` until it feels obvious.',
    challengerTips: 'Show how brackets let you pick keys while the program runs: loop over an array of key names with `for...of` and print each value. Try `shelf[x + y]`, where the key is built from two variables. Set the `lookUp` challenge.'
  },
  explorer: {
    analogy: 'Think of a **vending machine** with labelled buttons: *crisps*, *juice*, *apple*.\n\n- **Dot notation** is pressing the button yourself: `machine.juice`.\n- **Bracket notation with quotes** is saying the label out loud: `machine["juice"]` — same result.\n- **Bracket notation with a variable** is your friend handing you a note that says which button to press: `machine[note]`. You read the note, then press that button.\n- Pressing a button that does not exist? Nothing comes out — that is `undefined`.'
  },
  challenger: {
    deeper: 'Bracket notation is powerful because **anything** inside the brackets is worked out first, and the result is used as the key. That means you can choose keys while the program is running — from a variable, from a calculation like `x + y`, or from each item of an array as you loop. This is how real programs handle data whose keys they do not know in advance. One warning: reading a property of `undefined` **is** an error. If `book.publisher` does not exist, then `book.publisher.name` crashes with *TypeError: Cannot read properties of undefined*. You will meet this again with nested objects.',
    code: `const book = { title: "The Clockwork Owl", author: "Lina Morales", pages: 312 };
const fields = ["title", "author", "pages", "genre"];

for (const field of fields) {
  console.log(field + " -> " + book[field]);
}`,
    output: `title -> The Clockwork Owl
author -> Lina Morales
pages -> 312
genre -> undefined`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which of these gives the same value as `book.author`?',
      options: ['book[author]', 'book("author")', 'book["author"]', 'book.["author"]'],
      answer: 2,
      hints: ['Bracket notation uses square brackets.', 'A written key inside brackets needs quotes.'],
      solution: '`book["author"]` — square brackets with the key as a string. `book[author]` would look for a variable called `author`; round brackets are for calling functions; and `.[` is not valid.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `const comic = { title: "Galaxy Gran", issue: 4 };
console.log(comic.price);`,
      answer: 'undefined',
      hints: ['Is there a `price` key in the object?'],
      solution: 'It prints **undefined**. There is no `price` property, and reading a missing property gives `undefined` instead of an error.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'The variable `wanted` holds the name of a key. Fill in the blank so the program prints the number of pages.',
      code: `const novel = { title: "Mud Island", pages: 220 };
const wanted = "pages";
console.log(novel[___]);`,
      blanks: [['wanted']],
      output: '220',
      hints: ['We want JavaScript to look **inside** the variable.', 'Should the variable name have quotes around it?'],
      solution: '`novel[wanted]` — no quotes, so JavaScript uses the value inside `wanted`, which is `"pages"`. That gives **220**.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: for a normal key like `title`, `book["title"]` and `book.title` give the same value.',
      answer: true,
      hints: ['Are these two different properties, or two ways of writing the same thing?'],
      solution: '**True.** They are just two ways of writing the same thing. Dot notation is shorter; bracket notation is needed for unusual keys or keys stored in variables.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'Careful! What does this print?',
      code: `const diary = { owner: "Zara", entries: 45 };
const key = "owner";
console.log(diary.key);`,
      options: ['Zara', 'owner', 'undefined', 'An error'],
      answer: 2,
      hints: ['Does dot notation look inside variables?', 'Is there a property literally called "key"?'],
      solution: 'It prints **undefined**. Dot notation uses the word exactly as typed, so `diary.key` looks for a property called *"key"*. To use the variable, write `diary[key]`, which gives `Zara`.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code crashes with *ReferenceError: title is not defined*. What is wrong?',
      code: `const magazine = { title: "Robot Monthly", price: 3 };
console.log(magazine[title]);`,
      options: [
        'The key inside the brackets needs quotes: `magazine["title"]`.',
        'Bracket notation only works with numbers.',
        'The object needs a semicolon after each property.',
        '`console.log` cannot print properties.'
      ],
      answer: 0,
      solutionCode: `const magazine = { title: "Robot Monthly", price: 3 };
console.log(magazine["title"]);`,
      output: 'Robot Monthly',
      hints: ['Without quotes, what does JavaScript think `title` is?'],
      solution: 'Without quotes, `title` is treated as a **variable** name, and no such variable exists. Writing `magazine["title"]` (or simply `magazine.title`) prints **Robot Monthly**.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Print the atlas\'s title using **dot notation**, then its page count using **bracket notation**.',
      starter: 'const atlas = {\n  title: "World of Rivers",\n  "page count": 96,\n  hasMaps: true\n};\n\n// 1. Print the title (dot notation)\n\n// 2. Print the page count (bracket notation)\n',
      solutionCode: `const atlas = {
  title: "World of Rivers",
  "page count": 96,
  hasMaps: true
};

console.log(atlas.title);
console.log(atlas["page count"]);`,
      check: { output: 'World of Rivers\n96' },
      hints: ['Dot notation: `atlas.title`.', 'The key `page count` has a space, so it goes in quotes inside square brackets.'],
      solution: '`atlas.title` reads the normal key. `atlas["page count"]` is the only way to read the key with a space in it.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const storybook = { title: "Fox and Kite", author: "Kofi Asante" };
console.log(storybook.author);`,
      answer: 'Kofi Asante',
      hints: ['The dot fetches the value whose key comes after it.'],
      solution: 'It prints **Kofi Asante** — the value stored under `author`.'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'An object has a key called `"cover colour"` (with a space). How do you read it?',
      options: ['book.cover colour', 'book["cover colour"]', 'book.coverColour', 'book[cover colour]'],
      answer: 1,
      hints: ['Keys with spaces can only be reached one way.', 'The key must be written as a string.'],
      solution: '`book["cover colour"]` — square brackets with the key in quotes. `book.coverColour` looks for a different key (no space), so it would give `undefined`.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'Use a `for...of` loop over the `fields` array and **bracket notation** to print each field of the poem like this:\n`title = Rain on Tin`\n`poet = Ella Brooks`\n`lines = 14`',
      starter: 'const poem = { title: "Rain on Tin", poet: "Ella Brooks", lines: 14 };\nconst fields = ["title", "poet", "lines"];\n\n// Loop through fields and print each one\n',
      solutionCode: `const poem = { title: "Rain on Tin", poet: "Ella Brooks", lines: 14 };
const fields = ["title", "poet", "lines"];

for (const field of fields) {
  console.log(field + " = " + poem[field]);
}`,
      check: { output: 'title = Rain on Tin\npoet = Ella Brooks\nlines = 14' },
      hints: ['Each time round the loop, `field` holds one key name as text.', 'Use `poem[field]` (no quotes) to read the value for that key.'],
      solution: 'The loop variable `field` becomes `"title"`, then `"poet"`, then `"lines"`. `poem[field]` reads whichever key `field` holds right now. Dot notation could not do this.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Anything inside the brackets is worked out first. What is printed?',
      code: `const shelf = { a: "apple book", b: "bear book", ab: "alphabet book" };
const x = "a";
const y = "b";
console.log(shelf[x + y]);
console.log(shelf[x] + "!");`,
      answer: 'alphabet book\napple book!',
      hints: ['What is `x + y` when both are strings?', 'In the second line, the brackets are worked out first, then `+ "!"` joins.'],
      solution: '`x + y` joins `"a"` and `"b"` into `"ab"`, so `shelf["ab"]` is **alphabet book**. Then `shelf[x]` is `shelf["a"]`, **apple book**, and `"!"` is added: **apple book!**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Library look-up machine.** Write a function `lookUp(item, field)` that **returns** the value of the property named by `field`. If that property does not exist, it should return `"No such field: "` followed by the field name.',
    starter: 'const book = { title: "The Clockwork Owl", author: "Lina Morales", pages: 312 };\n\nfunction lookUp(item, field) {\n  // Your code here\n}\n\nconsole.log(lookUp(book, "author"));\n',
    solutionCode: `const book = { title: "The Clockwork Owl", author: "Lina Morales", pages: 312 };

function lookUp(item, field) {
  if (item[field] === undefined) {
    return "No such field: " + field;
  }
  return item[field];
}

console.log(lookUp(book, "author"));`,
    check: {
      output: 'Lina Morales\n312\nNo such field: price\nThe Clockwork Owl',
      tests: 'console.log(lookUp(book, "pages"));\nconsole.log(lookUp(book, "price"));\nconsole.log(lookUp(book, "title"));'
    },
    hints: [
      '`field` is a variable holding a key name, so which notation must you use?',
      'What value do you get when a property does not exist?',
      'Check `if (item[field] === undefined)` first and return the message; otherwise return `item[field]`.'
    ],
    solution: 'Because the key arrives in a variable, only **bracket notation** works: `item[field]`. A missing key gives `undefined`, so we test for that and return the "No such field" message. Otherwise we return the value itself. `item.field` would not work — it would always look for a key called "field".'
  },
  quiz: [
    {
      q: 'What does `pet["age"]` do?',
      options: ['Reads the age property of pet', 'Creates a new array called age', 'Deletes the age property', 'Calls a function named age'],
      answer: 0,
      hint: 'Brackets with a string are another way to read a property.',
      explain: '`pet["age"]` reads the `age` property — the same as `pet.age`.'
    },
    {
      q: 'If `const k = "colour";`, which line reads the car\'s colour?',
      options: ['car.k', 'car["k"]', 'car[k]', 'car(k)'],
      answer: 2,
      hint: 'You want JavaScript to look inside the variable `k`.',
      explain: '`car[k]` uses the value inside `k`, so it reads `car["colour"]`. Both `car.k` and `car["k"]` look for a key called "k".'
    },
    {
      q: 'What do you get when you read a property that does not exist?',
      options: ['An error', '0', 'null', 'undefined'],
      answer: 3,
      hint: 'It means "nothing is here".',
      explain: 'A missing property gives `undefined`. The program does not crash.'
    },
    {
      q: 'Which key can only be read with bracket notation?',
      options: ['score', 'high score', 'highScore', 'score2'],
      answer: 1,
      hint: 'Look for a key that breaks the naming rules.',
      explain: '`high score` has a space, so you must write `obj["high score"]`.'
    },
    {
      q: 'What does this print?',
      code: 'const p = { size: 4 };\nconsole.log(p.Size);',
      options: ['4', 'Size', 'undefined', 'An error'],
      answer: 2,
      hint: 'Check the capital letters carefully.',
      explain: 'Keys are case-sensitive. There is no key called `Size` (capital S), so it prints `undefined`.'
    }
  ],
  flashcards: [
    { front: 'Two ways to read a property?', back: 'Dot notation `book.title` and bracket notation `book["title"]`.' },
    { front: 'When MUST you use brackets?', back: 'When the key is unusual (space, dash, digit first) or when the key is stored in a variable.' },
    { front: '`book[field]` vs `book["field"]`?', back: '`book[field]` uses the value inside the variable `field`; `book["field"]` looks for a key called "field".' },
    { front: 'Reading a missing property gives…?', back: '`undefined` — no error.' }
  ],
  summary: [
    '**Dot notation** (`book.title`) is the everyday way to read a property.',
    '**Bracket notation** (`book["title"]`) does the same, with the key written as a string.',
    'Brackets are **required** for unusual keys (`book["reading age"]`) and for keys stored in variables (`book[field]` — no quotes).',
    'Dot notation never looks inside a variable: `book.field` looks for a key called "field".',
    'A missing property gives `undefined`, and keys are case-sensitive.'
  ]
});
