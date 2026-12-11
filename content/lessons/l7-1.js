JSA.lesson({
  id: 'l7-1',
  title: 'Understanding Objects',
  objectives: [
    'Explain what an object is using the idea of an ID card or a character sheet.',
    'Create an object with curly braces and `key: value` pairs.',
    'Print a whole object, and read one fact from it with a dot.',
    'Decide whether an array or an object is the better way to store some information.'
  ],
  explanation: [
    'So far, a variable holds **one** value, and an array holds a **list** of values. But what if you want to describe **one thing** that has lots of facts? A pet has a name, a type, an age and a favourite toy. You *could* make four separate variables — `petName`, `petType`, `petAge`, `petToy` — but they are not joined together in any way. With two pets you would need eight variables. Messy!',
    'An **object** solves this. It groups all the facts about **one thing** into a single value. Think of a school ID card: it is **one** card, but it holds lots of **labelled** facts — Name, Year, House, Student number.',
    'We make an object with **curly braces** `{ }`. Inside, each fact is written as a **key**, a colon, and a **value**: `name: "Biscuit"`. The key is the label; the value is the fact. Facts are separated by **commas**.',
    'Each `key: value` pair is called a **property**. So `const pet = { name: "Biscuit", age: 3 };` makes an object with **two properties**. We usually spread a bigger object over several lines so it is easy to read — JavaScript does not mind the line breaks.',
    '`console.log(pet);` prints the **whole** object, curly braces and all. To read just **one** fact, write the object\'s name, a **dot**, and the key: `pet.name` gives `"Biscuit"`. You have actually used a dot like this before — `snacks.length` reads the length of an array! (Lesson 7.4 covers all the ways to read properties.)',
    '**Array or object?** Use an **array** for a *list of similar things* where the **order** matters (spelling words, high scores, a playlist). Use an **object** to *describe one thing* with **named facts** (one pet, one player, one book). Ask yourself: *"Do I care about positions 0, 1, 2… or about labels?"*'
  ],
  keyTerms: [
    { term: 'object', meaning: 'A single value that groups together named facts about one thing, written inside curly braces `{ }`.' },
    { term: 'property', meaning: 'One `key: value` pair inside an object, like `age: 3`.' },
    { term: 'key', meaning: 'The name (label) of a property, written before the colon — for example `age`.' },
    { term: 'value', meaning: 'The fact stored under a key, written after the colon — for example `3`.' },
    { term: 'curly braces', meaning: 'The `{` and `}` symbols. In this lesson they mark where an object starts and ends.' },
    { term: 'dot notation', meaning: 'Reading a property by writing the object name, a dot and the key, like `pet.name`.' }
  ],
  realLife: {
    emoji: '🪪',
    title: 'A school ID card',
    text: 'Your school ID card is **one** card, but it holds many facts, each with a **label**: *Name: Zara*, *Year: 8*, *House: Falcon*. Nobody cares which fact is "first" — you find a fact by its **label**. Every pupil\'s card has the **same labels** but **different values**. A game character sheet works the same way: *Name*, *Health*, *Speed*, *Weapon*. In JavaScript, a card like this is an **object**: the labels are **keys** and the facts are **values**.'
  },
  visual: [
    {
      type: 'object',
      caption: 'The pet object is like an ID card: one card, many labelled facts.',
      name: 'pet',
      props: [
        { key: 'name', value: '"Biscuit"' },
        { key: 'type', value: '"dog"' },
        { key: 'age', value: '3' },
        { key: 'favouriteToy', value: '"squeaky bone"' },
        { key: 'isHungry', value: 'true' }
      ]
    },
    {
      type: 'compare',
      caption: 'Array or object? Pick the one that fits your data.',
      columns: [
        { title: 'Array [ ]', emoji: '📋', points: ['A **list** of similar things', 'Items found by **position**: 0, 1, 2…', 'Order matters', 'Example: `["Maths", "Art", "PE"]`'] },
        { title: 'Object { }', emoji: '🪪', points: ['Facts about **one thing**', 'Values found by **key** (label)', 'Order does not matter', 'Example: `{ name: "Biscuit", age: 3 }`'] }
      ]
    }
  ],
  syntax: {
    code: `const objectName = {
  key1: value1,
  key2: value2,
  key3: value3
};

console.log(objectName);       // print the whole object
console.log(objectName.key1);  // read one property`,
    notes: [
      'Curly braces `{ }` wrap the whole object.',
      'Each property is `key: value` — a **colon**, not an equals sign.',
      'Put a **comma** between properties. A comma after the last one is allowed, but not needed.',
      'Text values still need quotes (`"dog"`); numbers and `true`/`false` do not.',
      'We usually store objects in `const` variables (you will see why in Lesson 7.5).'
    ]
  },
  example: {
    title: 'Biscuit the dog gets an ID card',
    code: `const pet = {
  name: "Biscuit",
  type: "dog",
  age: 3,
  favouriteToy: "squeaky bone",
  isHungry: true
};

console.log(pet);
console.log(pet.name);
console.log(pet.name + " loves the " + pet.favouriteToy + "!");

const otherPet = { name: "Pickle", type: "tortoise", age: 41 };
console.log(otherPet.name + " the " + otherPet.type + " is " + otherPet.age + " years old.");`,
    output: `{ name: "Biscuit", type: "dog", age: 3, favouriteToy: "squeaky bone", isHungry: true }
Biscuit
Biscuit loves the squeaky bone!
Pickle the tortoise is 41 years old.`
  },
  lineByLine: [
    { code: 'const pet = {', explain: 'Make a `const` variable called `pet`. The `{` starts a new **object** — everything until the matching `}` belongs to it.' },
    { code: '  name: "Biscuit",', explain: 'The first **property**. The key is `name`, the value is the text `"Biscuit"`. The comma says "another property is coming".' },
    { code: '  age: 3,', explain: 'Another property. The value is a number, so no quotes. Different properties can hold different types of value.' },
    { code: '  isHungry: true', explain: 'The last property holds a boolean. There is no comma here because nothing comes after it.' },
    { code: '};', explain: 'The `}` closes the object and the `;` ends the whole statement, just like any other `const` line.' },
    { code: 'console.log(pet);', explain: 'Print the **whole** object. The console shows it in curly braces, with text values in double quotes.' },
    { code: 'console.log(pet.name);', explain: '**Dot notation**: go to the `pet` object and fetch the value labelled `name`. It prints `Biscuit`.' },
    { code: 'console.log(pet.name + " loves the " + pet.favouriteToy + "!");', explain: 'Property values can be joined with `+` just like normal variables. JavaScript looks up each value first, then joins the text.' },
    { code: 'const otherPet = { name: "Pickle", type: "tortoise", age: 41 };', explain: 'A second object with the **same keys** but **different values** — like a second ID card. Small objects can fit on one line.' }
  ],
  mistakes: [
    {
      title: 'Using = instead of : inside an object',
      wrong: `const pet = {
  name = "Biscuit",
  age = 3
};`,
      right: `const pet = {
  name: "Biscuit",
  age: 3
};`,
      why: 'Inside an object, a key and its value are joined by a **colon** `:`. The `=` sign is only for putting a value into a variable. Using `=` here causes a *SyntaxError*.'
    },
    {
      title: 'Forgetting the commas between properties',
      wrong: `const pet = {
  name: "Biscuit"
  age: 3
};`,
      right: `const pet = {
  name: "Biscuit",
  age: 3
};`,
      why: 'Every property except the last needs a **comma** after it. Without it, JavaScript reads `"Biscuit" age` as one confusing line and shows *SyntaxError: Unexpected identifier*.'
    },
    {
      title: 'Using semicolons between properties',
      wrong: `const pet = { name: "Biscuit"; age: 3 };`,
      right: `const pet = { name: "Biscuit", age: 3 };`,
      why: 'Semicolons end a whole **statement**. Inside an object you are still in the middle of one statement, so properties are separated by **commas**.'
    },
    {
      title: 'Using square brackets to make an object',
      wrong: `const pet = [name: "Biscuit", age: 3];`,
      right: `const pet = { name: "Biscuit", age: 3 };`,
      why: 'Square brackets `[ ]` make an **array**, and arrays do not have keys. Objects always use **curly braces** `{ }`.'
    }
  ],
  teacher: {
    overview: 'The big idea: an object is **one value that describes one thing**, made of labelled facts. Arrays answer "what is at position 2?"; objects answer "what is the age?". If they can build a small object, print it, read one property with a dot, and say when to use an array instead, the lesson has worked.',
    script: [
      'Before the screen: hand each student a blank index card. Ask them to write an "ID card" for a pet (real or imaginary) with four labels: Name, Type, Age, Favourite toy.',
      'Say: "This card is ONE thing, but it holds FOUR facts. Each fact has a label and a value. In JavaScript, a card like this is called an object."',
      'Write on paper: `const pet = { name: "Biscuit", age: 3 };`. Circle the curly braces, underline each key, box each value. Say: "Key, colon, value. Comma. Key, colon, value."',
      'Ask: "How would we store this with what we knew last week?" (Four separate variables, or an array.) Show `["Biscuit", "dog", 3]` and ask: "What does the 3 mean?" Point out the array has lost the labels.',
      'Open the example in the playground and run it. Ask them to predict each line before you run it, especially `pet.name`.',
      'Say: "The dot means: go into the object and fetch the fact with this label. You already used a dot with `.length`!"',
      'Let each student turn their paper ID card into a JavaScript object and print it. Then print one property with a dot.',
      'Show the comma mistake on purpose. Read the error together and fix it. Finish with the array-or-object sorting game: call out data ("ten spelling words", "one bike\'s colour, gears and owner") and they shout "array!" or "object!".'
    ],
    questionsToAsk: [
      'What is the difference between a key and a value? (The key is the label, like `age`; the value is the fact, like `3`.)',
      'Which symbol goes between a key and its value? (A colon `:`.)',
      'Would you use an array or an object for the names of everyone in your class? (An array — it is a list of similar things.)',
      'Would you use an array or an object for one character\'s name, health and speed? (An object — it describes one thing with labelled facts.)',
      'What does `pet.age` give for our pet object? (3)'
    ],
    watchFor: [
      'Writing `=` instead of `:` inside the object (habit from variables).',
      'Missing commas, or a semicolon between properties.',
      'Putting quotes around keys when reading: `pet."name"` — the dot is followed by the plain key name.',
      'Thinking an object is "a kind of array". They are related, but objects use labels, not positions.'
    ],
    explorerTips: 'Stay with physical ID cards for a while: one card per object, one line per property. Let them pick the pet and the facts so it feels personal. Build objects with just two or three properties at first. Read every object aloud as "pet: name is Biscuit, age is 3".',
    challengerTips: 'Ask them to design objects for three very different things (a planet, a pizza order, a game level) and justify each key. Show `typeof pet` and `typeof [1, 2]` (both `"object"`) and discuss why. Set the challenge function that compares two pet objects.'
  },
  explorer: {
    analogy: 'Imagine a **lunchbox with labelled compartments**. One compartment says *sandwich*, one says *fruit*, one says *drink*. The whole lunchbox is the **object**. Each label is a **key**, and the food inside each compartment is a **value**.\n\n- `const lunch = { sandwich: "cheese", fruit: "apple", drink: "water" };` → pack the lunchbox.\n- `console.log(lunch);` → show the whole open lunchbox.\n- `console.log(lunch.fruit);` → open just the *fruit* compartment: **apple**!'
  },
  challenger: {
    deeper: 'Under the hood, almost everything in JavaScript that is not a simple value (text, number, boolean, `null`, `undefined`) is an **object**. Even arrays are a special kind of object whose keys happen to be `0`, `1`, `2`… That is why `typeof` says `"object"` for both. The important difference is how we *use* them: arrays for ordered lists, plain objects for labelled facts about one thing. Objects also remember the order you wrote the keys in, so they print in that order — but you should never **rely** on position in an object; always use the key.',
    code: `const pet = { name: "Biscuit", age: 3 };
const toys = ["ball", "rope"];
console.log(typeof pet);
console.log(typeof toys);
console.log(typeof pet.age);
console.log(typeof pet.name);`,
    output: `object
object
number
string`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line correctly creates an object?',
      options: [
        'const pet = [ name: "Rex", age: 2 ];',
        'const pet = { name = "Rex", age = 2 };',
        'const pet = { name: "Rex", age: 2 };',
        'const pet = { name: "Rex" age: 2 };'
      ],
      answer: 2,
      hints: ['Objects use one kind of bracket only.', 'Check the symbol between each key and value, and what separates the properties.'],
      solution: '`const pet = { name: "Rex", age: 2 };` — curly braces, `key: value` with a **colon**, and a **comma** between properties. The others use square brackets, `=` signs, or forget the comma.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `const hamster = { name: "Nibbles", age: 1 };
console.log(hamster);`,
      answer: '{ name: "Nibbles", age: 1 }',
      hints: ['We are printing the whole object, not one property.', 'Text values inside an object are shown with double quotes.'],
      solution: 'It prints `{ name: "Nibbles", age: 1 }`. Printing a whole object shows every key and value inside curly braces. Text values keep their quotes so you can tell they are strings.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the parrot object is correct and the program prints the parrot\'s name.',
      code: `const parrot = {
  name___ "Kiwi",
  words: 12
};
console.log(parrot.___);`,
      blanks: [[':'], ['name']],
      output: 'Kiwi',
      hints: ['What symbol joins a key to its value?', 'After the dot, write the key whose value you want.'],
      solution: 'A **colon** joins the key and value: `name: "Kiwi"`. Then `parrot.name` reads that property, so it prints **Kiwi**.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: an object is the best choice for storing a list of 30 spelling words in order.',
      answer: false,
      hints: ['Are the spelling words facts about one thing, or a list of similar things?'],
      solution: '**False.** Thirty spelling words are a **list of similar things** where the order may matter — that is a job for an **array**. Objects are for describing **one thing** with labelled facts.'
    },
    {
      id: 'p5', type: 'error',
      q: 'This code shows a *SyntaxError*. What is wrong?',
      code: `const cat = {
  name: "Mochi"
  age: 4
};
console.log(cat);`,
      options: [
        'The key `age` needs quotes around it.',
        'There is a missing comma after `"Mochi"`.',
        'Objects must be made with square brackets.',
        'You cannot print a whole object.'
      ],
      answer: 1,
      solutionCode: `const cat = {
  name: "Mochi",
  age: 4
};
console.log(cat);`,
      output: '{ name: "Mochi", age: 4 }',
      hints: ['Look at the end of each property line.', 'Every property except the last one needs something after it.'],
      solution: 'Properties must be separated by **commas**. Adding a comma after `"Mochi"` fixes it, and the program prints `{ name: "Mochi", age: 4 }`.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Create an object called `goldfish` with these properties **in this order**: `name` is `"Bubbles"`, `age` is `2`, and `isHungry` is `true`. Then print the whole object.',
      starter: '// Create the goldfish object here\n\n// Print it\n',
      solutionCode: `const goldfish = {
  name: "Bubbles",
  age: 2,
  isHungry: true
};
console.log(goldfish);`,
      check: { output: '{ name: "Bubbles", age: 2, isHungry: true }' },
      hints: ['Start with `const goldfish = {` and end with `};`.', 'Write each property as `key: value`, with commas between. Only the name needs quotes.'],
      solution: 'Curly braces hold three properties separated by commas. `"Bubbles"` needs quotes because it is text; `2` and `true` do not. `console.log(goldfish);` prints the whole object.'
    },
    {
      id: 'p7', type: 'mcq',
      q: 'You want to store facts about **one bike**: its colour, how many gears it has and who owns it. What is the best choice?',
      options: ['An array', 'Three unconnected variables', 'A single number', 'An object'],
      answer: 3,
      hints: ['Is this a list of similar things, or facts about one thing?'],
      solution: 'An **object**, such as `{ colour: "red", gears: 21, owner: "Leo" }`. The facts all describe one bike, and each needs a label. Separate variables would not be connected, and an array would lose the labels.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const dog = { name: "Pepper", tricks: 5 };
console.log(dog.tricks);`,
      options: ['tricks', '5', 'Pepper', '{ name: "Pepper", tricks: 5 }'],
      answer: 1,
      hints: ['The dot opens the object and fetches the fact with that label.'],
      solution: 'It prints **5**. `dog.tricks` means "go into the dog object and fetch the value labelled `tricks`".'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Make an object called `pony` with `name` set to `"Star"` and `age` set to `6`. Then print **only** the pony\'s name.',
      starter: '// 1. Make the pony object\n\n// 2. Print just the name\n',
      solutionCode: `const pony = { name: "Star", age: 6 };
console.log(pony.name);`,
      check: { output: 'Star' },
      hints: ['Use curly braces with `name: "Star", age: 6` inside.', 'To print one fact, use the object name, a dot, then the key.'],
      solution: '`const pony = { name: "Star", age: 6 };` makes the object, and `console.log(pony.name);` prints just **Star**.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Think carefully about the order JavaScript works in. What is printed?',
      code: `const lizard = { name: "Ziggy", age: 2, legs: 4 };
console.log(lizard.age + lizard.legs + " " + lizard.name);`,
      answer: '6 Ziggy',
      hints: ['`+` works from left to right.', 'The first `+` has a number on both sides. What happens after that?'],
      solution: 'Left to right: `2 + 4` is two numbers, so it **adds** to `6`. Then `6 + " "` joins to the text `"6 "`, and adding `"Ziggy"` gives **6 Ziggy**.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'A friend stores a game character like this: `const hero = ["Nova", 12, 80, true];`. Explain why an object would be a better choice, and write what the object version could look like.',
      hints: ['Imagine someone else reading this code. What does `80` mean?'],
      solution: 'In the array, the values have **no labels** — nobody can tell what `12` or `80` means without guessing, and you must remember that "health is at position 2". An object labels every fact, for example `const hero = { name: "Nova", level: 12, health: 80, hasSword: true };`. Now `hero.health` is clear to read, and the order no longer matters.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Who is older?** Write a function `olderPet(a, b)` that takes **two pet objects** (each has a `name` and an `age`). It should **return** a sentence:\n- If `a` is older: `"<a\'s name> is older by <difference> years."`\n- If `b` is older: `"<b\'s name> is older by <difference> years."`\n- If they are the same age: `"They are the same age!"`',
    starter: 'function olderPet(a, b) {\n  // Compare a.age and b.age here\n}\n\nconsole.log(olderPet({ name: "Biscuit", age: 3 }, { name: "Pickle", age: 41 }));\n',
    solutionCode: `function olderPet(a, b) {
  if (a.age > b.age) {
    return a.name + " is older by " + (a.age - b.age) + " years.";
  } else if (b.age > a.age) {
    return b.name + " is older by " + (b.age - a.age) + " years.";
  } else {
    return "They are the same age!";
  }
}

console.log(olderPet({ name: "Biscuit", age: 3 }, { name: "Pickle", age: 41 }));`,
    check: {
      output: 'Pickle is older by 38 years.\nLuna is older by 5 years.\nThey are the same age!',
      tests: 'console.log(olderPet({ name: "Luna", age: 9 }, { name: "Milo", age: 4 }));\nconsole.log(olderPet({ name: "Tofu", age: 2 }, { name: "Pip", age: 2 }));'
    },
    hints: [
      'Inside the function, `a` and `b` are whole objects, so you can use `a.age`, `b.age`, `a.name` and `b.name`.',
      'You need three outcomes, so use `if`, `else if` and `else`.',
      'Put the subtraction in brackets when joining it into the sentence: `(a.age - b.age)`. Without brackets, JavaScript works left to right and gets muddled.'
    ],
    solution: 'Each parameter holds a whole pet object, so dot notation reads its facts. An `if / else if / else` picks the right sentence, and `(a.age - b.age)` works out the difference **before** it is joined into the text. The brackets matter: without them, JavaScript works left to right, joins `a.age` onto the text first, and then tries to subtract a number from text — which gives `NaN` ("NaN years.").'
  },
  quiz: [
    {
      q: 'What is an object best used for?',
      options: ['Storing a list of items in order', 'Describing one thing using named facts', 'Repeating code many times', 'Making a decision'],
      answer: 1,
      hint: 'Think about the school ID card.',
      explain: 'An object groups labelled facts about **one thing**. Ordered lists are a job for arrays.'
    },
    {
      q: 'Which symbols go around an object?',
      options: ['[ ]', '( )', '" "', '{ }'],
      answer: 3,
      hint: 'They are sometimes called "curly".',
      explain: 'Objects are wrapped in **curly braces** `{ }`. Square brackets make arrays.'
    },
    {
      q: 'Inside an object, what goes between a key and its value?',
      options: [':', '=', ';', ','],
      answer: 0,
      hint: 'It is two dots, one above the other.',
      explain: 'A **colon** joins a key to its value, like `age: 3`. Commas go *between* properties.'
    },
    {
      q: 'What does this print?',
      code: 'const toy = { name: "Yo-yo", price: 4 };\nconsole.log(toy.price);',
      options: ['name', 'Yo-yo', '4', 'price'],
      answer: 2,
      hint: 'The dot fetches the value with that label.',
      explain: '`toy.price` reads the value stored under the key `price`, which is **4**.'
    },
    {
      q: 'In `{ colour: "red" }`, what is `colour`?',
      options: ['The value', 'The key', 'An array', 'A function'],
      answer: 1,
      hint: 'It comes before the colon.',
      explain: '`colour` is the **key** (the label). `"red"` is the **value**. Together they make one property.'
    }
  ],
  flashcards: [
    { front: 'What is an object?', back: 'One value that groups labelled facts about one thing, written in curly braces `{ }`.' },
    { front: 'What is a property?', back: 'One `key: value` pair inside an object, like `age: 3`.' },
    { front: 'How do you read one property?', back: 'Dot notation: object name, dot, key — for example `pet.name`.' },
    { front: 'Array or object for facts about one bike?', back: 'An object — facts about one thing, each with a label.' }
  ],
  summary: [
    'An **object** groups labelled facts about **one thing** into a single value.',
    'Write it with curly braces: `{ key: value, key: value }` — colons inside, commas between.',
    'Each `key: value` pair is a **property**. The key is the label; the value is the fact.',
    '`console.log(obj)` prints the whole object; `obj.key` reads one property.',
    'Use an **array** for ordered lists of similar things, and an **object** for named facts about one thing.'
  ]
});
