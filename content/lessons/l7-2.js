JSA.lesson({
  id: 'l7-2',
  title: 'Properties',
  objectives: [
    'Explain that a property is a key (its name) joined to a value.',
    'Follow the rules for naming keys, and use quotes for unusual key names.',
    'Count how many properties an object has, and know that each key must be unique.',
    'Explain the difference between a property and a variable.'
  ],
  explanation: [
    'Every `key: value` pair inside an object is a **property**. The **key** is the property\'s *name* — think of it as the label on a drawer. The **value** is what is kept in that drawer.',
    '**Naming keys.** Normally a key follows the **same rules as a variable name**: letters, digits, `_` and `$` are fine, but it cannot start with a digit and cannot contain spaces or dashes. Use *camelCase* for keys made of several words: `firstName`, `phoneNumber`, `favouriteSong`.',
    '**Quoted keys.** If you really need an unusual key — one with a space, a dash, or starting with a digit — you can wrap it in quotes: `"home phone": "07700 900456"`. When JavaScript prints the object, it shows those keys in quotes too, so you can spot them. Most programmers avoid them in their own code, but you will meet them in data that comes from other places. (To read them you need square brackets — that is Lesson 7.4.)',
    'Under the hood, **every key is a piece of text**. That is why `{ "score": 10 }` and `{ score: 10 }` make exactly the same object. The quotes are only *required* when the key breaks the naming rules.',
    '**Each key must be unique** inside one object. If you accidentally write the same key twice, JavaScript does not complain — it just keeps the **last** value and throws the earlier one away. That makes it a sneaky bug!',
    '**How many properties?** Count the `key: value` pairs. `{}` (an *empty object*) has zero. There is no limit — an object can have as many properties as it needs to describe its thing.',
    '**Property or variable?** A **variable** is a box that stands on its own, made with `let` or `const`. A **property** is a labelled drawer *inside* an object. You never write `let` or `const` in front of a key, and you reach a property *through* its object: `contact.firstName`. Two different objects can each have a property called `firstName` without clashing, because each lives inside its own object.'
  ],
  keyTerms: [
    { term: 'property', meaning: 'One `key: value` pair inside an object.' },
    { term: 'property name', meaning: 'Another name for a key — the label of a property, such as `firstName`.' },
    { term: 'quoted key', meaning: 'A key written in quotes, like `"home phone"`. Needed when the name has spaces, dashes or starts with a digit.' },
    { term: 'unique', meaning: 'Only one of its kind. Each key may appear only once in an object.' },
    { term: 'empty object', meaning: 'An object with no properties yet, written `{}`.' }
  ],
  realLife: {
    emoji: '📱',
    title: 'Contacts on a phone',
    text: 'Open any contact on a phone. You see **fields** like *First name*, *Last name*, *Mobile*, *Email*. Each field has a **label** (the key) and **what you typed** (the value). Every contact uses the same labels, but with different values. A contact can have lots of fields or just one — and a brand-new contact starts empty. Two different contacts can both have a *First name* field without getting mixed up, because each field lives inside its own contact. That is exactly how properties work.'
  },
  visual: [
    {
      type: 'object',
      caption: 'A contact object with five properties. One key has a space, so it needs quotes.',
      name: 'contact',
      props: [
        { key: 'firstName', value: '"Priya"' },
        { key: 'lastName', value: '"Sharma"' },
        { key: 'mobile', value: '"07700 900123"' },
        { key: '"favourite emoji"', value: '"🦊"' },
        { key: 'isFavourite', value: 'true' }
      ]
    },
    {
      type: 'table',
      caption: 'Which key names work without quotes?',
      headers: ['Key', 'OK without quotes?', 'Why'],
      rows: [
        ['firstName', '✅ yes', 'camelCase letters'],
        ['phone2', '✅ yes', 'digits are fine after the first letter'],
        ['_secret', '✅ yes', '_ is allowed'],
        ['2ndPhone', '❌ needs quotes', 'starts with a digit'],
        ['last-name', '❌ needs quotes', 'dashes are not allowed'],
        ['home phone', '❌ needs quotes', 'spaces are not allowed']
      ]
    },
    {
      type: 'compare',
      caption: 'Variables stand alone. Properties live inside an object.',
      columns: [
        { title: 'Variable', emoji: '📦', points: ['Made with `let` or `const`', 'Stands on its own', 'Used by its name: `firstName`', 'Only one `firstName` allowed in the same place'] },
        { title: 'Property', emoji: '🗄️', points: ['Written as `key: value` inside `{ }`', 'Lives inside an object', 'Used through the object: `contact.firstName`', 'Many objects can each have a `firstName`'] }
      ]
    }
  ],
  syntax: {
    code: `const objectName = {
  simpleKey: value,          // normal key: follows variable-name rules
  camelCaseKey: value,       // several words joined in camelCase
  "unusual key": value       // quotes needed for spaces, dashes, or a digit at the start
};

const nothingYet = {};       // an empty object: zero properties`,
    notes: [
      'Keys follow variable-name rules unless they are in quotes.',
      'Quotes around a normal key are allowed but not needed: `"age": 3` is the same as `age: 3`.',
      'Each key should appear only **once**. If it appears twice, the last value wins.',
      'No `let` or `const` inside an object — only `key: value` pairs separated by commas.'
    ]
  },
  example: {
    title: 'Saving a phone contact',
    code: `const contact = {
  firstName: "Priya",
  lastName: "Sharma",
  mobile: "07700 900123",
  "favourite emoji": "🦊",
  isFavourite: true
};

console.log(contact);
console.log(contact.firstName + " " + contact.lastName);

const newContact = {};
console.log(newContact);

const friend = { firstName: "Leo", lastName: "Costa" };
console.log(friend.firstName + " and " + contact.firstName);`,
    output: `{ firstName: "Priya", lastName: "Sharma", mobile: "07700 900123", "favourite emoji": "🦊", isFavourite: true }
Priya Sharma
{}
Leo and Priya`
  },
  lineByLine: [
    { code: '  firstName: "Priya",', explain: 'A property whose key is `firstName` — two words joined in **camelCase**, just like a variable name.' },
    { code: '  mobile: "07700 900123",', explain: 'The phone number is stored as **text**, not a number. A number would lose the `0` at the start and could not hold the space.' },
    { code: '  "favourite emoji": "🦊",', explain: 'This key has a **space**, so it must be wrapped in quotes. Without the quotes, JavaScript would show a *SyntaxError*.' },
    { code: 'console.log(contact);', explain: 'Print all five properties. Notice the console shows `"favourite emoji"` with quotes, because it is an unusual key. The normal keys appear without quotes.' },
    { code: 'console.log(contact.firstName + " " + contact.lastName);', explain: 'Read two properties with dot notation and join them with a space in between: `Priya Sharma`.' },
    { code: 'const newContact = {};', explain: 'An **empty object** — a contact with no fields filled in yet. It has zero properties and prints as `{}`.' },
    { code: 'const friend = { firstName: "Leo", lastName: "Costa" };', explain: 'Another object with a `firstName` key. No clash! `friend.firstName` and `contact.firstName` live in different objects.' }
  ],
  mistakes: [
    {
      title: 'A space in a key without quotes',
      wrong: `const contact = {
  home phone: "07700 900456"
};`,
      right: `const contact = {
  homePhone: "07700 900456"
};`,
      why: 'Spaces are not allowed in a normal key, so JavaScript shows a *SyntaxError*. The best fix is camelCase: `homePhone`. (Writing `"home phone"` in quotes also works, but camelCase is easier to use later.)'
    },
    {
      title: 'A dash in a key',
      wrong: `const contact = {
  last-name: "Sharma"
};`,
      right: `const contact = {
  lastName: "Sharma"
};`,
      why: 'JavaScript reads `-` as **minus**, so `last-name` looks like a sum. Use camelCase (`lastName`) instead.'
    },
    {
      title: 'Writing let or const inside an object',
      wrong: `const contact = {
  let firstName: "Priya"
};`,
      right: `const contact = {
  firstName: "Priya"
};`,
      why: '`let` and `const` make **variables**. A property is not a variable — it is just `key: value` inside the braces. The extra `let` causes a *SyntaxError*.'
    },
    {
      title: 'Using the same key twice',
      wrong: `const contact = {
  mobile: "07700 900111",
  mobile: "07700 900222"
};`,
      right: `const contact = {
  mobile: "07700 900111",
  workMobile: "07700 900222"
};`,
      why: 'There is **no error message**, which is what makes this bug sneaky. The object ends up with only **one** `mobile` property holding the last value, so the first number is lost. Give every property its own unique key.'
    }
  ],
  teacher: {
    overview: 'This lesson zooms in on the **key** half of a property. The "aha" moments: keys follow variable-naming rules unless quoted; every key is really text; keys must be unique; and a property belongs to its object, while a variable stands alone.',
    script: [
      'Show your own phone\'s contact screen (or draw one). Say: "Each field has a label and something typed in. In JavaScript, each field is a property: key and value."',
      'Write `const contact = { firstName: "Priya", mobile: "07700 900123" };` on paper. Ask: "How many properties?" (2) "Name the keys." (firstName, mobile)',
      'Play "Valid or not?": call out key names (`nickname`, `2ndPhone`, `last-name`, `phone2`, `home phone`, `_secret`). They give a thumbs up or down. Explain each "no" using the variable-name rules from Level 2.',
      'Say: "If you REALLY need a weird key, wrap it in quotes." Run the example and point to how the console shows `"favourite emoji"` in quotes.',
      'Ask: "Why is the phone number in quotes?" (A number would lose the leading 0 and cannot hold a space.)',
      'Show the duplicate-key mistake. Run it. Ask: "Where did the first number go?" Stress that there was NO error — sneaky bugs are the worst kind.',
      'Draw two separate boxes labelled `contact` and `friend`, each with a `firstName` drawer. Say: "Same drawer name, different cupboards — no clash. A variable is a box on its own; a property is a drawer inside a cupboard."',
      'Practice time, then the quiz. Finish by asking each student to invent a contact with five sensible camelCase keys.'
    ],
    questionsToAsk: [
      'What is another name for a key? (The property name.)',
      'Why does `last-name` not work as a key? (The dash is read as minus. Use `lastName`.)',
      'Are `{ "age": 3 }` and `{ age: 3 }` different? (No — keys are always text, so they are the same.)',
      'What happens if you write the same key twice? (No error, but only the last value is kept.)',
      'Can two different objects both have a `firstName` property? (Yes — each property lives inside its own object.)'
    ],
    watchFor: [
      'Thinking that keys always need quotes, or never need them.',
      'Writing `let` in front of keys because they "look like variables".',
      'Storing phone numbers as numbers, then wondering why the leading 0 vanished.',
      'Not noticing duplicate keys because there is no error.'
    ],
    explorerTips: 'Use a printed phone-contact template with blank fields. Students fill it in on paper, then copy it into code one property at a time, checking with `console.log` after each. Keep to camelCase keys; mention quoted keys only briefly as "the rare exception".',
    challengerTips: 'Run the duplicate-key challenger question and ask them to explain why the key keeps its *first* position but the *last* value. Ask them to research whether words like `class` or `for` can be keys (they can, though it is best avoided). Set the tidy-up challenge and ask for the cleanest key names they can think of.'
  },
  explorer: {
    analogy: 'Think of a **chest of drawers** for one person. Each drawer has a **label** stuck on the front: *socks*, *T-shirts*, *pyjamas*. The label is the **key**; whatever is inside is the **value**. Rules for labels:\n\n- Short and clear, written in camelCase: `sportsKit`, not `sports kit`.\n- No two drawers with the same label — you would never know which one to open!\n- Your friend\'s chest of drawers can also have a *socks* drawer. That is fine — it is a different chest.'
  },
  challenger: {
    deeper: 'Because every key is really a **string**, JavaScript is very relaxed about keys in quotes: almost any text can be a key, even `"🦊"` or `""` (an empty string). Words that are special in JavaScript, like `class` or `for`, are also allowed as keys (`{ class: "8B" }`), although it is clearer to avoid them. When the same key appears twice, JavaScript creates the property the **first** time it sees the key (so it keeps that position) and then **overwrites** the value the second time. That is why the order below looks surprising.',
    code: `const contact = {
  mobile: "07700 900111",
  email: "noah@example.com",
  mobile: "07700 900222"
};
console.log(contact);`,
    output: `{ mobile: "07700 900222", email: "noah@example.com" }`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which key is **not** allowed without quotes?',
      options: ['nickname', 'phone2', '2ndPhone', '_secret'],
      answer: 2,
      hints: ['Think about the rules for variable names from Level 2.', 'Look closely at the first character of each one.'],
      solution: '`2ndPhone` starts with a **digit**, which is not allowed for a normal key. It would need quotes: `"2ndPhone"`. The others follow the variable-name rules.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'How many properties does this object have?',
      code: `const contact = { firstName: "Kofi", lastName: "Mensah", age: 12, city: "Accra" };`,
      options: ['2', '4', '8', '1'],
      answer: 1,
      hints: ['Count the `key: value` pairs, not the individual words.', 'Each comma separates one property from the next.'],
      solution: 'There are **4** properties: `firstName`, `lastName`, `age` and `city`. A property is a whole `key: value` pair, so the keys and values are not counted separately.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this print? Look carefully at the quotes.',
      code: `const settings = { "dark mode": true, volume: 7 };
console.log(settings);`,
      answer: '{ "dark mode": true, volume: 7 }',
      hints: ['The console shows unusual keys in a special way.', 'Which key has a space in it?'],
      solution: 'It prints `{ "dark mode": true, volume: 7 }`. The key `"dark mode"` has a space, so the console shows it **in quotes**. `volume` is a normal key, so it has no quotes.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: `{ "score": 10 }` and `{ score: 10 }` create the same property.',
      answer: true,
      hints: ['What type of value is every key, under the hood?'],
      solution: '**True.** Every key is really a piece of text, so the quotes make no difference for a normal name like `score`. Quotes are only *needed* for unusual keys with spaces, dashes or a digit at the start.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the blanks so the object has a property called `homeTown` holding `"Lagos"`, then print the whole object.',
      code: `const friend = {
  firstName: "Tunde",
  ___: "Lagos"
};
console.log(___);`,
      blanks: [['homeTown'], ['friend']],
      output: '{ firstName: "Tunde", homeTown: "Lagos" }',
      hints: ['The first blank is the key. Copy its spelling and capital letters exactly.', 'To print the whole object, use the object\'s variable name.'],
      solution: 'The key is `homeTown` (camelCase), and `console.log(friend);` prints the whole object: `{ firstName: "Tunde", homeTown: "Lagos" }`.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code will not run. What is the problem?',
      code: `const contact = {
  first-name: "Ella",
  age: 13
};
console.log(contact);`,
      options: [
        'The value `"Ella"` should not have quotes.',
        'Objects cannot store ages.',
        'The key `first-name` has a dash, which JavaScript reads as minus.',
        'There should be a semicolon after `"Ella"`.'
      ],
      answer: 2,
      solutionCode: `const contact = {
  firstName: "Ella",
  age: 13
};
console.log(contact);`,
      output: '{ firstName: "Ella", age: 13 }',
      hints: ['Look at the key names, not the values.', 'What does `-` usually mean in JavaScript?'],
      solution: 'A dash means **minus**, so `first-name` is not a valid key. Rename it in camelCase, `firstName`, and the object prints `{ firstName: "Ella", age: 13 }`.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Create an object called `contact` with three properties **in this order**: `firstName` is `"Mei"`, `lastName` is `"Chen"` and `mobile` is `"07700 900789"`. Print the whole object.',
      starter: '// Create the contact here\n\n// Print it\n',
      solutionCode: `const contact = {
  firstName: "Mei",
  lastName: "Chen",
  mobile: "07700 900789"
};
console.log(contact);`,
      check: { output: '{ firstName: "Mei", lastName: "Chen", mobile: "07700 900789" }' },
      hints: ['Use curly braces, colons and commas.', 'The phone number is text, so it needs quotes too.'],
      solution: 'Three `key: value` pairs separated by commas. All three values are text, so all three need quotes — including the phone number.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'You want a key for someone\'s *date of birth*. Which is the best key name?',
      options: ['date of birth', 'dateOfBirth', 'Date-Of-Birth', '1stBirthday'],
      answer: 1,
      hints: ['No spaces, no dashes, no digit at the start.', 'Join the words with capital letters.'],
      solution: '`dateOfBirth` uses **camelCase**: the first word is lower case and each new word starts with a capital. The other options break the naming rules.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const contact = { firstName: "Sam", lastName: "Okafor" };
console.log(contact.lastName);`,
      answer: 'Okafor',
      hints: ['The dot fetches the value whose key comes after it.'],
      solution: 'It prints **Okafor** — the value stored under the key `lastName`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'This object uses the same key twice. What is printed?',
      code: `const contact = {
  mobile: "07700 900111",
  email: "noah@example.com",
  mobile: "07700 900222"
};
console.log(contact);`,
      options: [
        '{ mobile: "07700 900111", email: "noah@example.com", mobile: "07700 900222" }',
        '{ email: "noah@example.com", mobile: "07700 900222" }',
        '{ mobile: "07700 900222", email: "noah@example.com" }',
        'An error: duplicate key'
      ],
      answer: 2,
      hints: ['Can an object really hold two properties with the same key?', 'The property is created the first time the key appears. What happens the second time?'],
      solution: 'There is no error, and only **one** `mobile` property exists. It is created first (so it stays in first place), then its value is **overwritten** by the later `"07700 900222"`. Output: `{ mobile: "07700 900222", email: "noah@example.com" }`.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'You cannot write `const firstName = "Ava";` twice in the same place, but two different objects can both have a `firstName` property. Explain why.',
      hints: ['Where does a variable live? Where does a property live?'],
      solution: 'A **variable** stands on its own in the program, so a second `const firstName` would clash with the first one. A **property** lives *inside* its object, and you always reach it *through* that object — `contact.firstName` or `friend.firstName`. Because the object name comes first, JavaScript always knows which `firstName` you mean, so there is no clash.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Tidy-up time.** A messy program stores one contact in four loose variables. Bundle the facts into **one object** called `contact` with these keys, in this order: `firstName`, `lastName`, `mobile`, `isFavourite`. Then print the whole object, and on the next line print the name and number in this exact format:\n\n`Amir Haddad (07700 900321)`',
    starter: 'let first = "Amir";\nlet last = "Haddad";\nlet mobileNumber = "07700 900321";\nlet fav = true;\n\n// 1. Bundle the facts into one object called contact\n\n// 2. Print the whole object\n\n// 3. Print: Amir Haddad (07700 900321)\n',
    solutionCode: `let first = "Amir";
let last = "Haddad";
let mobileNumber = "07700 900321";
let fav = true;

const contact = {
  firstName: first,
  lastName: last,
  mobile: mobileNumber,
  isFavourite: fav
};

console.log(contact);
console.log(contact.firstName + " " + contact.lastName + " (" + contact.mobile + ")");`,
    check: { output: '{ firstName: "Amir", lastName: "Haddad", mobile: "07700 900321", isFavourite: true }\nAmir Haddad (07700 900321)' },
    hints: [
      'You can type the values straight in (`firstName: "Amir"`), or use a variable as the value (`firstName: first`) — both work.',
      'Start with `const contact = {` and write four `key: value` pairs separated by commas.',
      'For the second line, join the pieces with `+`: the first name, a space, the last name, then `" ("`, the mobile, and `")"`.'
    ],
    solution: 'One object replaces four loose variables, and each fact now has a clear key. A value can be written directly or taken from a variable — `firstName: first` copies the value in `first`. The last line joins four properties and some brackets with `+` to make `Amir Haddad (07700 900321)`.'
  },
  quiz: [
    {
      q: 'In `{ planet: "Mars" }`, what is the property\'s key?',
      options: ['"Mars"', '{ }', 'planet', ':'],
      answer: 2,
      hint: 'The key comes before the colon.',
      explain: '`planet` is the key (the property name). `"Mars"` is its value.'
    },
    {
      q: 'Which key would need quotes?',
      options: ['shoe size', 'shoeSize', 'shoe_size', 'size2'],
      answer: 0,
      hint: 'Look for something that breaks the variable-name rules.',
      explain: '`shoe size` has a **space**, so it must be written as `"shoe size"`. The others are valid names.'
    },
    {
      q: 'How many properties does `{ red: 1, green: 2, blue: 3 }` have?',
      options: ['1', '6', '9', '3'],
      answer: 3,
      hint: 'Count the key: value pairs.',
      explain: 'There are **3** properties: `red`, `green` and `blue`, each with a value.'
    },
    {
      q: 'What happens if an object has the same key twice?',
      options: ['JavaScript shows an error', 'The last value wins', 'The first value wins', 'Both values are kept'],
      answer: 1,
      hint: 'There is no error message — that is what makes it sneaky.',
      explain: 'Only one property exists, and the **last** value written overwrites the earlier one.'
    },
    {
      q: 'What is a property?',
      options: ['A key and its value inside an object', 'A variable made with let', 'A type of loop', 'A position number in an array'],
      answer: 0,
      hint: 'Think of a labelled drawer inside a cupboard.',
      explain: 'A property is one `key: value` pair that lives inside an object.'
    }
  ],
  flashcards: [
    { front: 'What naming rules do keys follow?', back: 'The same rules as variable names — unless the key is in quotes.' },
    { front: 'When does a key need quotes?', back: 'When it has a space or dash, or starts with a digit, e.g. `"home phone"`.' },
    { front: 'What happens with a duplicate key?', back: 'No error — the last value overwrites the first, so data is lost.' },
    { front: 'Property vs variable?', back: 'A variable stands alone (`let`/`const`). A property lives inside an object and is reached through it: `contact.firstName`.' }
  ],
  summary: [
    'A **property** is a `key: value` pair. The key is the property\'s name.',
    'Keys follow variable-name rules; use camelCase like `firstName`.',
    'Unusual keys (spaces, dashes, a digit first) need quotes: `"home phone"`.',
    'Every key is really text, and each key must be **unique** — a repeat silently overwrites.',
    'Variables stand alone; properties live inside an object and are reached through it.'
  ]
});
