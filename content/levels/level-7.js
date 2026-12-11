JSA.levelGuide(7, {
  overview: 'Level 7 teaches **objects**: one value that describes one thing using labelled facts. Students learn to create objects with `{ key: value }`, name keys well, store any type of value (including arrays, other objects and functions), read properties with dot and bracket notation, update/add/delete properties, write **methods** that use `this`, nest objects and arrays, and work with real data using `Object.keys/values/entries`, `for...in`, searching and totals. It ends with the **Football Card Collection** project, where one object holds an array of card objects plus methods that manage them.',
  whyItMatters: 'Objects are how almost all real programs organise information. A game player, a shop product, a chat message, a web page element and the weather data from an app are all objects. Arrays let students store *lists*; objects let them describe *things* — and an **array of objects** is the most common data shape in all of programming. Level 8 (the DOM) treats every part of a web page as an object with properties and methods, so confidence here makes the next level far easier.',
  goals: [
    'Create objects with curly braces and `key: value` pairs, and choose between an array and an object for some data.',
    'Name keys using camelCase, and know when quotes and bracket notation are needed.',
    'Store strings, numbers, booleans, null, arrays, objects and functions as property values.',
    'Read properties with dot notation and bracket notation (including keys held in variables), and expect `undefined` for missing keys.',
    'Update, add and delete properties, explain why `const` objects can still change, and check keys with `in`.',
    'Write methods (shorthand syntax) that read and change their own object with `this`.',
    'Read and change nested data with chained access like `school.monday[0].teacher`, and loop through arrays of objects.',
    'Use `Object.keys`, `Object.values`, `Object.entries` and `for...in`, and search, count and total an array of objects.'
  ],
  prerequisites: [
    'Variables, data types, strings and string methods such as `toUpperCase` and `toLowerCase` (Level 2).',
    'if / else if / else, comparison and logical operators, truthy and falsy values (Level 3).',
    'for loops, `break` and running totals (Level 4).',
    'Functions with parameters and return values (Level 5).',
    'Arrays: indexes, `length`, `push`/`pop`, `for...of`, `includes`, `indexOf`, `join`, `slice` (Level 6).'
  ],
  keyVocabulary: [
    { term: 'object', meaning: 'One value that groups labelled facts about one thing, written in curly braces `{ }`.' },
    { term: 'property', meaning: 'One `key: value` pair inside an object.' },
    { term: 'key', meaning: 'The name (label) of a property, such as `age`. Every key is really a string.' },
    { term: 'value', meaning: 'The data stored under a key. It can be any type.' },
    { term: 'dot notation', meaning: 'Reading a property with a dot: `pet.name`.' },
    { term: 'bracket notation', meaning: 'Reading a property with a string in square brackets: `pet["name"]` or `pet[key]`.' },
    { term: 'method', meaning: 'A function stored as a property, so the object can do something.' },
    { term: 'this', meaning: 'Inside a method, the object the method was called on (the one left of the dot).' },
    { term: 'nested', meaning: 'Placed inside another object or array, like `school.address.town`.' },
    { term: 'for...in', meaning: 'A loop that visits every key of an object.' }
  ],
  misconceptions: [
    { myth: 'An object is just an array with labels, so the order of the properties matters.', truth: 'You find values in an object by **key**, not position. Objects do remember the order keys were written, but code should always use the key, never rely on the order.' },
    { myth: 'A `const` object can never change.', truth: '`const` stops the **variable** being pointed at a different object. The properties inside the object can still be updated, added and deleted.' },
    { myth: '`book.field` uses whatever key is stored in the variable `field`.', truth: 'Dot notation always uses the word exactly as typed. To use a key stored in a variable you need brackets: `book[field]`.' },
    { myth: 'Reading a property that does not exist causes an error.', truth: 'It gives `undefined`. The error only happens if you then try to read a property **of** that `undefined`, like `school.adress.town`.' },
    { myth: 'Inside a method you can use a property just by its name, like `energy`.', truth: 'A property is not a variable. Inside a method you must write `this.energy` to mean "this object\'s energy".' },
    { myth: '`for...of` works on objects too.', truth: '`for...of` is for arrays. For an object, use `for...in`, or loop over `Object.keys(obj)` with `for...of`.' },
    { myth: 'Writing the same key twice keeps both values.', truth: 'An object can only have one property per key. The last value silently overwrites the earlier one.' }
  ],
  pacing: {
    explorer: 'Allow about two and a half weeks. Spend extra time on 7.1, 7.4 and 7.7 with physical props (ID cards, labelled drawers, folders inside folders). Do the core practice items plus the explorer items, and act out every chain and loop before typing it. Treat 7.6 (`this`) as role-play first ("my name is…"). In the project, aim for the explorer milestone (`addCard`, `printCard`, `findCard`) and complete the rest together.',
    challenger: 'About two weeks is enough. Move briskly through 7.1–7.3, then dig deeper in 7.4 (keys from variables and calculations), 7.6 (the same function shared by two objects, arrow functions and `this`) and 7.8 (the tally pattern and building new objects with `for...in`). Expect every challenge question to be attempted, and push the project stretch goals: `removeCard` with `slice`/`concat`, `averageRating`, and trading between two collections.'
  },
  unplugged: [
    {
      title: 'ID card factory',
      text: 'Give each student blank index cards. On each one they write an "ID card" for something (a pet, a planet, a superhero) with 4–5 labelled facts. Then swap cards: the partner must read out facts **only by label** ("What is the planet\'s moons?"). Finally, convert one card into a JavaScript object on paper, circling keys and boxing values. Great for 7.1–7.3.'
    },
    {
      title: 'The slip-of-paper librarian',
      text: 'One student is the "librarian" holding a book card. Others ask for facts in two ways: directly ("book dot author!") or by handing over a slip of paper with a key written on it ("book bracket slip!"). The librarian must read the slip first, then answer. Include a slip with a key that is not on the card — the librarian answers "undefined". Perfect for 7.4.'
    },
    {
      title: 'Talking robot role-play',
      text: 'A student wears a sticky note with properties (`name: "Bolt"`, `battery: 80`) and has "buttons" (methods) drawn on cards: `greet()`, `dance()`. When someone presses a button by saying "Bolt dot dance!", the robot performs the action in the first person ("My battery is now 70"). Use this to introduce methods and `this` in 7.6.'
    },
    {
      title: 'Folders inside folders',
      text: 'Build a school folder with envelopes inside (address, clubs, Monday) and cards inside the Monday envelope (one per lesson). Call out chains such as `school.monday[1].teacher` and have students physically open each layer in order. Then reverse it: point at a value and ask them to write the chain. Ideal for 7.7.'
    },
    {
      title: 'Mission control filing',
      text: 'Spread paper mission files on the table. Run three timed jobs: read every heading in one file (`for...in`), find one mission by name (searching — no saying "not found" until every file is checked), and keep a running total of crew on a mini whiteboard. Used in 7.8 and as a warm-up for the project.'
    }
  ],
  assessment: 'A student is ready for Level 8 when they can, without help: (1) write an object with at least four properties of different types and print one property; (2) read a property with a key stored in a variable using brackets, and explain why dot notation would not work; (3) add, update and delete a property on a `const` object; (4) write a method that uses `this` to change its own object; (5) read a value three levels deep, such as `data.items[1].price`; and (6) loop through an array of objects to find one item and to calculate a total. Use the Level 7 quizzes (aim for 4/5 or better on each) and a working Football Card Collection project as evidence. If `this` is still shaky, that is fine to revisit — but bracket notation and arrays of objects should be secure.',
  revisionPlan: 'Week after the level: run the flashcards for 7.1–7.8 every other day (spaced repetition handles the order). Do a five-minute "predict the output" warm-up at the start of each lesson, mixing dot vs bracket notation, nested chains and `this`. Re-run the 7.4 and 7.7 quizzes after a week — they cover the trickiest ideas. Before starting Level 8, give a mini-challenge: model a favourite game or film as an array of objects, then write a search function and a total. Revisit the project and add one extension as a final revision task.',
  homeworkIdeas: [
    'Model your family\'s pets, plants or favourite things as objects. Print each one and one sentence built from its properties.',
    'Design a "character sheet" object for an original game hero, with at least one array, one nested object and one method that uses `this`.',
    'Write a recipe as an object of `ingredient: amount` pairs, then use `for...in` to print a shopping list and `Object.keys(...).length` to count the ingredients.',
    'Make an array of five book objects (title, author, pages). Write functions to find the longest book and the total number of pages.',
    'Add two extensions to the Football Card Collection project, such as `averageRating()` and `cardsFromTeam(team)`, and show the output to your teacher.',
    'Draw a "nest" diagram (boxes inside boxes) of your school day, then write the matching nested object and three chained-access lines that read from it.'
  ]
});
