JSA.lesson({
  id: 'l7-6',
  title: 'Object Methods',
  objectives: [
    'Explain that a method is a function stored inside an object, so the object can do things.',
    'Write methods using both `key: function () { }` and the shorter shorthand `key() { }`.',
    'Call a method with brackets, pass it arguments, and use the value it returns.',
    'Use `this` inside a method to read and change the object\'s own properties.'
  ],
  explanation: [
    'So far our objects have mostly **known** things: a name, an age, a colour. But real things also **do** things. A superhero flies, a robot beeps, a game character jumps. A **method** is a function stored as a property, so an object can *do* something. A handy way to remember it: **properties are nouns** (facts), **methods are verbs** (actions).',
    'You already saw the long way to write one in Lesson 7.3: `introduce: function () { … }`. There is also a **shorthand** that most programmers use: just the name, brackets and curly braces — `introduce() { … }`. Both make a method called `introduce`. Methods are separated by **commas**, just like other properties.',
    'To **call** a method, write the object, a dot, the method name and **brackets**: `hero.introduce();`. The brackets mean *"run it now"*. Without them, `hero.introduce` is just the function itself sitting in its drawer — nothing happens.',
    'Methods are functions, so everything from Level 5 still works: they can have **parameters** (`usePower(cost)`), you can pass **arguments** (`hero.usePower(30)`), and they can **return** a value (`return this.energy < 50;`).',
    '**The keyword `this`.** Inside a method, `this` means *"the object this method was called on"*. When you run `hero.introduce()`, `this` is `hero`, so `this.name` is the hero\'s own name. Think of it as the object saying **"me"** or **"my"**: `this.energy` = *my energy*.',
    'Easy rule: **`this` is whatever is to the left of the dot** when the method is called. In `hero.usePower(30)`, that is `hero`. Methods can also **change** their own object: `this.energy -= cost;` lowers the hero\'s energy.',
    'Why not just write `hero.name` inside the method? Because `this` keeps working even if the object is stored under a different name, or the same method is shared by several objects. `this` always finds the right one. One warning: write methods with the shorthand or `function` — **not** arrow functions — because arrow functions do not get their own `this`.'
  ],
  keyTerms: [
    { term: 'method', meaning: 'A function stored as a property of an object. It lets the object do something.' },
    { term: 'shorthand method', meaning: 'The short way to write a method: `name() { … }` instead of `name: function () { … }`.' },
    { term: 'call (a method)', meaning: 'Run a method by writing the object, a dot, its name and brackets: `hero.fly()`.' },
    { term: 'this', meaning: 'Inside a method, the object the method was called on — the object\'s way of saying "me".' }
  ],
  realLife: {
    emoji: '🦸',
    title: 'A superhero profile card',
    text: 'A superhero card lists **facts** — *Name: Quantum Quokka*, *Power: teleporting*, *Energy: 100* — and also **special moves**: *Introduce yourself*, *Use power*. When the hero does a move, they talk about **themselves**: "**My** name is Quantum Quokka", "**My** energy is now 70". They do not need to say their own name in the third person. In code, the special moves are **methods**, and the word *"my"* is `this`.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'Properties are facts the object knows. Methods are actions it can do.',
      columns: [
        { title: 'Properties (nouns)', emoji: '📋', points: ['`name: "Quantum Quokka"`', '`power: "teleporting"`', '`energy: 100`', 'Read them: `hero.energy`'] },
        { title: 'Methods (verbs)', emoji: '⚡', points: ['`introduce() { … }`', '`usePower(cost) { … }`', '`isTired() { … }`', 'Call them: `hero.usePower(30)`'] }
      ]
    },
    {
      type: 'steps',
      caption: 'What happens when you call hero.usePower(30)',
      items: [
        { title: 'hero.usePower(30)', text: 'Find the `usePower` method inside `hero`. The thing left of the dot is `hero`, so `this` = `hero`.' },
        { title: 'cost = 30', text: 'The argument `30` goes into the parameter `cost`.' },
        { title: 'this.energy -= cost;', text: 'Means `hero.energy -= 30`: energy goes from 100 to **70**.' },
        { title: 'console.log(...)', text: '`this.name` and `this.energy` are read to print the message.' }
      ]
    }
  ],
  syntax: {
    code: `const obj = {
  property: value,

  methodName() {               // shorthand (most common)
    // use this.property here
  },

  otherMethod: function (x) {  // long way — does the same job
    return this.property + x;
  }
};

obj.methodName();              // call it — brackets needed!
const answer = obj.otherMethod(5);`,
    notes: [
      'Shorthand `methodName() { }` and `methodName: function () { }` both make a method.',
      'Separate methods (and properties) with **commas**.',
      'Call with brackets: `obj.methodName()`. Without brackets the method does not run.',
      'Inside a method, `this` is the object to the **left of the dot** in the call.',
      'Do not use arrow functions for methods that need `this`.'
    ]
  },
  example: {
    title: 'Quantum Quokka powers up',
    code: `const hero = {
  name: "Quantum Quokka",
  power: "teleporting",
  energy: 100,

  introduce() {
    console.log("I am " + this.name + " and my power is " + this.power + "!");
  },

  usePower(cost) {
    this.energy -= cost;
    console.log(this.name + " uses " + this.power + ". Energy left: " + this.energy);
  },

  isTired() {
    return this.energy < 50;
  }
};

hero.introduce();
hero.usePower(30);
hero.usePower(25);
console.log("Tired?", hero.isTired());
console.log(hero.introduce);`,
    output: `I am Quantum Quokka and my power is teleporting!
Quantum Quokka uses teleporting. Energy left: 70
Quantum Quokka uses teleporting. Energy left: 45
Tired? true
[Function: introduce]`
  },
  lineByLine: [
    { code: '  introduce() {', explain: 'A **shorthand method** called `introduce`. It is a function stored inside the object.' },
    { code: '    console.log("I am " + this.name + …);', explain: '`this.name` means *my name*. Because we will call `hero.introduce()`, `this` is `hero`, so it reads `"Quantum Quokka"`.' },
    { code: '  },', explain: 'The comma after the closing brace separates this method from the next one.' },
    { code: '  usePower(cost) {', explain: 'A method with a **parameter**. Whatever we pass in when we call it goes into `cost`.' },
    { code: '    this.energy -= cost;', explain: 'The method **changes its own object**: the hero\'s energy goes down by `cost`.' },
    { code: '    return this.energy < 50;', explain: '`isTired` **returns** a boolean — `true` if energy is below 50.' },
    { code: 'hero.usePower(30);', explain: 'Call the method with the argument `30`. Energy goes from 100 to 70. The second call takes it to 45.' },
    { code: 'console.log("Tired?", hero.isTired());', explain: 'The returned value (`true`, because 45 < 50) is printed.' },
    { code: 'console.log(hero.introduce);', explain: '**No brackets**, so the method does not run. We just see the function itself: `[Function: introduce]`.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the brackets when calling',
      wrong: `hero.introduce;`,
      right: `hero.introduce();`,
      why: 'Without `()` you only point at the method; it never runs, so nothing is printed. The brackets mean "run it now".'
    },
    {
      title: 'Forgetting this. inside the method',
      wrong: `const hero = {
  power: "teleporting",
  showPower() {
    console.log("My power is " + power);
  }
};
hero.showPower();`,
      right: `const hero = {
  power: "teleporting",
  showPower() {
    console.log("My power is " + this.power);
  }
};
hero.showPower();`,
      why: 'A property is not a variable. Inside the method, plain `power` makes JavaScript look for a **variable** called `power`, which does not exist: *ReferenceError: power is not defined*. Use `this.power` to mean "my power".'
    },
    {
      title: 'Missing commas between methods',
      wrong: `const hero = {
  introduce() {
    console.log("Hi!");
  }
  rest() {
    console.log("Zzz");
  }
};`,
      right: `const hero = {
  introduce() {
    console.log("Hi!");
  },
  rest() {
    console.log("Zzz");
  }
};`,
      why: 'Methods are properties, so they need a **comma** between them, after the closing `}`. Without it you get a *SyntaxError*.'
    },
    {
      title: 'Using an arrow function as a method',
      wrong: `const hero = {
  power: "teleporting",
  showPower: () => {
    console.log("My power is " + this.power);
  }
};`,
      right: `const hero = {
  power: "teleporting",
  showPower() {
    console.log("My power is " + this.power);
  }
};`,
      why: 'Arrow functions do not get their own `this`. Inside the arrow, `this` is **not** the hero, so `this.power` will not find "teleporting" (you get `undefined`, or even an error). Use the shorthand or `function` for methods.'
    }
  ],
  teacher: {
    overview: 'Two ideas: **methods** (functions inside objects, called with brackets) and **`this`** (the object saying "me"). Keep `this` simple: it is the object to the left of the dot. If they can write a method that reads and changes its own object with `this`, the lesson has worked.',
    script: [
      'Act it out: you are a superhero. Hold a card that says `name: "Quantum Quokka"`, `energy: 100`. Say: "These are my facts. But I can also DO things." Do a teleport move and announce: "I am Quantum Quokka!"',
      'Say: "A method is a function that lives inside an object. Facts are nouns, methods are verbs." Write `introduce() { … }` on paper.',
      'Ask: "When I introduce myself, do I say \'Quantum Quokka is Quantum Quokka\'?" (No — I say MY name.) Say: "In JavaScript, MY is `this`. So `this.name` means my name."',
      'Run the example. Before each call, ask them to predict the energy. Point out that `usePower` changes the hero\'s own energy with `this.energy -= cost`.',
      'Remove the brackets from `hero.introduce()` and run. Ask: "Why did nothing happen?" (We pointed at the method but did not run it.)',
      'Teach the rule: "`this` is whatever is left of the dot." Write `hero.usePower(30)` and circle `hero`.',
      'Show the "forgot `this.`" mistake and read the ReferenceError together. Then show the missing-comma mistake.',
      'Let them build their own superhero with one fact-reading method and one fact-changing method. Then practice and the quiz.'
    ],
    questionsToAsk: [
      'What is the difference between a property and a method? (A property stores a fact; a method is a function the object can run.)',
      'In `robot.beep()`, what is `this` inside `beep`? (`robot` — the object left of the dot.)',
      'What does `console.log(hero.introduce)` print, with no brackets? (`[Function: introduce]` — it does not run.)',
      'Why do we write `this.energy` and not just `energy` inside a method? (`energy` alone would look for a variable; `this.energy` is the object\'s own property.)'
    ],
    watchFor: [
      'Calling methods without brackets.',
      'Leaving out `this.` inside methods.',
      'Forgetting commas between methods (they look like separate functions).',
      'Using arrow functions for methods because they are "shorter".'
    ],
    explorerTips: 'Use role-play heavily: one student is the object and must answer in the first person ("My energy is 70"). Start with a single method that only prints, then add one that changes a property. Write `this` on a sticky note that says "me / my" and keep it visible.',
    challengerTips: 'Show the same function shared by two objects (challenger code) and ask why the output differs. Discuss why `this` is better than hard-coding the object name. Set the energy-manager challenge with its cap at 100 and the "too tired" rule.'
  },
  explorer: {
    analogy: 'Imagine a **talking robot toy** with buttons on its back. Its sticker says *Name: Bolt* and *Battery: 80*. When you press the **"Say hello"** button, the robot says: "Hello, **my** name is Bolt!" When you press **"Dance"**, it dances and **its own** battery goes down.\n\n- The stickers are **properties**.\n- The buttons are **methods**.\n- Pressing a button is **calling** the method: `robot.dance()`.\n- When the robot says "my", that is `this` — it always means *this robot*.'
  },
  challenger: {
    deeper: '`this` is decided **when the method is called**, not when it is written. The same function can be put into two objects, and `this` will be whichever object is to the left of the dot at the moment of the call. That is why `this` is more flexible than writing the object\'s name inside the method. **Arrow functions** are different: they do not get their own `this`; they borrow the `this` from the code *around* them. Outside any method, that is not your object, so `this.power` inside an arrow method will not find the hero\'s power. Arrow functions are great for short helpers — just not as methods that need `this`.',
    code: `function shout() {
  return this.name + " shouts: " + this.catchphrase;
}

const heroA = { name: "Quantum Quokka", catchphrase: "Boing!", shout: shout };
const heroB = { name: "Iron Iris", catchphrase: "Bloom!", shout: shout };

console.log(heroA.shout());
console.log(heroB.shout());`,
    output: `Quantum Quokka shouts: Boing!
Iron Iris shouts: Bloom!`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is a method?',
      options: ['A key that has quotes around it', 'An array of strings', 'A function stored as a property of an object', 'A kind of loop'],
      answer: 2,
      hints: ['Methods let objects *do* things.'],
      solution: 'A **method** is a function stored as a property of an object, like `introduce() { … }` inside `hero`.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `const robotDog = {
  sound: "Beep-woof",
  speak() {
    console.log(this.sound + "!");
  }
};
robotDog.speak();
robotDog.speak();`,
      answer: 'Beep-woof!\nBeep-woof!',
      hints: ['`this` is the object left of the dot: `robotDog`.', 'The method is called twice.'],
      solution: 'Each call runs `speak`, where `this.sound` is `"Beep-woof"`. It prints **Beep-woof!** twice.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the method reads the owl\'s own `hoots` property, and then gets called.',
      code: `const owl = {
  hoots: 3,
  report() {
    console.log("Hoots so far: " + ___.hoots);
  }
};
owl.___();`,
      blanks: [['this'], ['report']],
      output: 'Hoots so far: 3',
      hints: ['Inside a method, which keyword means "this object"?', 'To call a method, write its name followed by brackets.'],
      solution: '`this.hoots` reads the owl\'s own property, and `owl.report();` calls the method. Output: **Hoots so far: 3**.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: when you call `hero.fly()`, the keyword `this` inside `fly` refers to `hero`.',
      answer: true,
      hints: ['What is to the left of the dot?'],
      solution: '**True.** `this` is the object the method was called on — the one to the left of the dot. Here that is `hero`.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'What will this print?',
      code: `const ninja = {
  hide() {
    return "Vanished!";
  }
};
console.log(ninja.hide);`,
      options: ['Vanished!', '[Function: hide]', 'undefined', 'hide'],
      answer: 1,
      hints: ['Look carefully: are there brackets after `hide`?'],
      solution: 'There are **no brackets**, so the method is not called. `console.log` prints the function itself: **[Function: hide]**. To get "Vanished!" you need `ninja.hide()`.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code crashes with *ReferenceError: spell is not defined*. What is wrong?',
      code: `const wizard = {
  spell: "Glimmer",
  cast() {
    console.log("Casting " + spell);
  }
};
wizard.cast();`,
      options: [
        'Methods cannot use `console.log`.',
        'The method should be called with `wizard.cast;` (no brackets).',
        'Inside the method it should say `this.spell`, not just `spell`.',
        '`spell` must be a number.'
      ],
      answer: 2,
      solutionCode: `const wizard = {
  spell: "Glimmer",
  cast() {
    console.log("Casting " + this.spell);
  }
};
wizard.cast();`,
      output: 'Casting Glimmer',
      hints: ['Is `spell` a variable or a property?', 'How does a method say "my spell"?'],
      solution: '`spell` is a **property** of the wizard, not a variable. Inside the method we must write `this.spell` ("my spell"). The fixed code prints **Casting Glimmer**.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Create an object called `superhero` with:\n- `name`: `"Captain Kelp"`\n- `strength`: `5`\n- a method `train()` that adds **2** to its own strength\n- a method `report()` that prints `Captain Kelp has strength 9` (using `this` for the name and strength)\n\nThen call `train()` **twice** and `report()` once.',
      starter: 'const superhero = {\n  // properties and methods here\n};\n\n// Call train twice, then report\n',
      solutionCode: `const superhero = {
  name: "Captain Kelp",
  strength: 5,
  train() {
    this.strength += 2;
  },
  report() {
    console.log(this.name + " has strength " + this.strength);
  }
};

superhero.train();
superhero.train();
superhero.report();`,
      check: { output: 'Captain Kelp has strength 9' },
      hints: ['In `train`, use `this.strength += 2;`.', 'In `report`, join `this.name`, the text `" has strength "` and `this.strength`.', 'Remember the commas between properties and methods.'],
      solution: '`train` changes the object\'s own strength with `this.strength += 2;`. After two calls, strength is 5 + 2 + 2 = 9. `report` reads `this.name` and `this.strength` to print the sentence.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const parrot = {
  word: "Hello",
  talk() {
    console.log(this.word + " " + this.word);
  }
};
parrot.talk();`,
      answer: 'Hello Hello',
      hints: ['`this.word` is the parrot\'s own word.'],
      solution: '`this` is `parrot`, so `this.word` is `"Hello"`. It is joined twice with a space: **Hello Hello**.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Add a method called `wave` to the `buddy` object. It should print `Hi there!`. The call is already written for you.',
      starter: 'const buddy = {\n  // add a wave method here\n};\n\nbuddy.wave();\n',
      solutionCode: `const buddy = {
  wave() {
    console.log("Hi there!");
  }
};

buddy.wave();`,
      check: { output: 'Hi there!' },
      hints: ['The shorthand is: name, brackets, curly braces: `wave() { }`.', 'Inside the curly braces, use `console.log`.'],
      solution: '`wave() { console.log("Hi there!"); }` is a shorthand method. `buddy.wave();` calls it and prints **Hi there!**.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Trace the coins carefully. What is printed?',
      code: `const piggyBank = {
  coins: 10,
  add(amount) {
    this.coins += amount;
    return this.coins;
  }
};
console.log(piggyBank.add(5));
console.log(piggyBank.add(piggyBank.coins));`,
      answer: '15\n30',
      hints: ['After the first call, how many coins are there?', 'In the second call, the argument is worked out first — what is `piggyBank.coins` at that moment?'],
      solution: 'The first call adds 5: 10 + 5 = **15**, and returns it. In the second call, the argument `piggyBank.coins` is 15, so it adds 15: 15 + 15 = **30**.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Inside a method of the `hero` object you *could* write `hero.energy` instead of `this.energy`. Explain why `this.energy` is the better choice.',
      hints: ['What if the same method was put into a second hero object?', 'What if the variable was renamed?'],
      solution: '`this` means "the object this method was called on", so it always finds the right object. If you hard-code `hero.energy`, the method only ever works on that one variable: if the object is renamed, or the same method is shared with another object (like `heroB`), it would still change `hero` — the wrong object. `this.energy` works for whichever object called the method.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Hero energy manager.** Create an object called `hero` with `name` `"Nimbus"`, `energy` `100`, and two methods:\n- `zap(cost)`: if the hero has **at least** `cost` energy, take it away and return `"Zap! Energy: <energy>"`. Otherwise return `"Too tired to zap!"` and do not change the energy.\n- `rest()`: add **30** energy, but never above **100**. Return `"Rested. Energy: <energy>"`.',
    starter: 'const hero = {\n  name: "Nimbus",\n  energy: 100,\n\n  zap(cost) {\n    // Your code here\n  },\n\n  rest() {\n    // Your code here\n  }\n};\n',
    solutionCode: `const hero = {
  name: "Nimbus",
  energy: 100,

  zap(cost) {
    if (this.energy >= cost) {
      this.energy -= cost;
      return "Zap! Energy: " + this.energy;
    }
    return "Too tired to zap!";
  },

  rest() {
    this.energy += 30;
    if (this.energy > 100) {
      this.energy = 100;
    }
    return "Rested. Energy: " + this.energy;
  }
};`,
    check: {
      output: 'Zap! Energy: 60\nZap! Energy: 10\nToo tired to zap!\nRested. Energy: 40\nZap! Energy: 20\nRested. Energy: 50\nRested. Energy: 80\nRested. Energy: 100',
      tests: 'console.log(hero.zap(40));\nconsole.log(hero.zap(50));\nconsole.log(hero.zap(20));\nconsole.log(hero.rest());\nconsole.log(hero.zap(20));\nconsole.log(hero.rest());\nconsole.log(hero.rest());\nconsole.log(hero.rest());'
    },
    hints: [
      'Inside both methods, use `this.energy` — the hero\'s own energy.',
      'In `zap`, check `this.energy >= cost` first. Only subtract if that is true.',
      'In `rest`, add 30, then if the energy is over 100, set it back to 100 before returning.'
    ],
    solution: 'Both methods read and change the object\'s own `energy` through `this`. `zap` only subtracts when there is enough energy (`>=`), otherwise it returns the "too tired" message without changing anything. `rest` adds 30 and then caps the energy at 100. Tracing the tests: 100 → 60 → 10 → (too tired) → 40 → 20 → 50 → 80 → 100 (capped from 110).'
  },
  quiz: [
    {
      q: 'Inside a method, what does `this` mean?',
      options: ['The function itself', 'The whole program', 'The last variable created', 'The object the method was called on'],
      answer: 3,
      hint: 'Look to the left of the dot.',
      explain: '`this` is the object the method was called on. In `hero.fly()`, it is `hero`.'
    },
    {
      q: 'Which is the shorthand way to write a method?',
      options: ['fly: () {}', 'fly() { }', 'function: fly() {}', 'method fly() {}'],
      answer: 1,
      hint: 'Name, brackets, curly braces.',
      explain: '`fly() { }` is the shorthand. It means the same as `fly: function () { }`.'
    },
    {
      q: 'What does this print?',
      code: 'const cat = {\n  sound: "Purr",\n  speak() {\n    return this.sound;\n  }\n};\nconsole.log(cat.speak());',
      options: ['speak', '[Function: speak]', 'Purr', 'undefined'],
      answer: 2,
      hint: 'The method is called (brackets!) and returns `this.sound`.',
      explain: '`cat.speak()` runs the method, which returns `this.sound` — `"Purr"`.'
    },
    {
      q: 'What happens with `hero.fly` (no brackets)?',
      options: ['It gives back the function itself — it does not run', 'It runs the fly method', 'It deletes the method', 'It always causes an error'],
      answer: 0,
      hint: 'Brackets mean "run it now".',
      explain: 'Without brackets you only get the function, shown as `[Function: fly]`. It does not run.'
    },
    {
      q: 'Which kind of function should you avoid for methods that use `this`?',
      options: ['Shorthand methods', 'Functions written with the `function` keyword', 'Arrow functions', 'Methods with parameters'],
      answer: 2,
      hint: 'One kind of function does not get its own `this`.',
      explain: 'Arrow functions do not get their own `this`, so `this.name` inside them will not find the object\'s name.'
    }
  ],
  flashcards: [
    { front: 'What is a method?', back: 'A function stored as a property of an object — something the object can do.' },
    { front: 'Shorthand method syntax?', back: '`name() { … }` — the same as `name: function () { … }`.' },
    { front: 'What is `this` inside a method?', back: 'The object the method was called on — the one to the left of the dot.' },
    { front: 'Why not use arrow functions as methods?', back: 'Arrow functions do not get their own `this`, so they cannot read the object\'s properties with `this`.' }
  ],
  summary: [
    'A **method** is a function stored inside an object — properties are facts, methods are actions.',
    'Write methods with the shorthand `name() { }` (or `name: function () { }`), separated by commas.',
    'Call a method with brackets: `hero.usePower(30)`. Methods can take arguments and return values.',
    '`this` means the object the method was called on — the one left of the dot. `this.energy` = "my energy".',
    'Methods can change their own object (`this.energy -= cost`). Do not use arrow functions as methods that need `this`.'
  ]
});
