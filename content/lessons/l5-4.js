JSA.lesson({
  id: 'l5-4',
  title: 'Parameters',
  objectives: [
    'Explain what a parameter is: a named input slot (placeholder) in a function definition.',
    'Write a function with one parameter and use it inside the body.',
    'Write a function with several parameters separated by commas.',
    'Challenger: give a parameter a default value.'
  ],
  explanation: [
    'So far our functions do exactly the same thing every time they run. A `makeCheesePizza()` function can only ever make cheese pizza. What if the next customer wants mushroom? Or pineapple? We would need `makeMushroomPizza`, `makePineapplePizza`, `makeHamPizza`… far too many functions that are almost the same!',
    '**Parameters** solve this. A parameter is an **input slot** — a named placeholder written inside the round brackets of the function definition: `function makePizza(topping) { … }`. Inside the body, `topping` works just like a variable.',
    'When the function is called, a real value drops into the slot: `makePizza("mushroom");` — for this run, `topping` holds `"mushroom"`. Call `makePizza("pineapple");` and this time `topping` holds `"pineapple"`. **Same machine, different results.** (The real value you pass in has its own name — an *argument* — and the next lesson is all about arguments.)',
    'A function can have **several parameters**. Separate them with commas: `function makePizza(size, topping) { … }`. Each slot has its own name and holds its own value.',
    'You do **not** write `let` in front of a parameter — the round brackets create it for you. Name parameters like variables (camelCase) and choose names that describe what goes in: `size` and `topping`, not `a` and `b`.',
    'A parameter only exists **inside its function**. Outside the function, the name `topping` means nothing. You will learn much more about this in the Scope lesson.'
  ],
  keyTerms: [
    { term: 'parameter', meaning: 'A named input slot in a function definition, written inside the round brackets. Inside the body it works like a variable.' },
    { term: 'placeholder', meaning: 'Something that keeps a space ready for a real value that will arrive later — like a blank box on a form.' },
    { term: 'comma-separated', meaning: 'Several items written in a row with commas between them, like `(size, topping)`.' },
    { term: 'default parameter', meaning: 'Challenger: a parameter with a backup value, used when no value is passed in, like `(topping = "cheese")`.' }
  ],
  realLife: {
    emoji: '🍕',
    title: 'The pizza order slip',
    text: 'At Luigi\'s pizza counter every order is written on the same slip: **"Size: ____  Topping: ____"**. The slip never changes — but the blank boxes get filled in differently for every customer. The chef always follows the same steps (stretch the dough, add sauce, add the topping, bake), but uses whatever is written in the boxes. The slip is the **function**, the blank boxes are the **parameters**, and what each customer asks for fills the boxes.'
  },
  visual: [
    {
      type: 'boxes',
      caption: 'Parameters are labelled slots. Calling makePizza("large", "mushroom") fills them like this:',
      items: [
        { label: 'size', value: '"large"', note: 'parameter 1' },
        { label: 'topping', value: '"mushroom"', note: 'parameter 2' }
      ]
    },
    {
      type: 'steps',
      caption: 'What happens when makePizza("large", "mushroom") runs',
      items: [
        { title: 'Jump into makePizza', text: 'JavaScript finds the function called `makePizza`.' },
        { title: 'Fill the slots in order', text: 'The first value goes into `size`, the second into `topping`.' },
        { title: 'Run the body', text: 'Every time the body says `size` or `topping`, it uses the value in that slot.' },
        { title: 'Next call, new values', text: 'Calling `makePizza("small", "pineapple")` fills the slots with brand-new values.' }
      ]
    }
  ],
  syntax: {
    code: `function functionName(parameter1, parameter2) {
  // use parameter1 and parameter2 here, like variables
}

functionName(value1, value2);   // the values fill the slots in order`,
    notes: [
      'Parameters go inside the round brackets of the **definition**, separated by commas.',
      'Do not write `let` before a parameter — the brackets create it.',
      'Inside the body, use a parameter by its name, **without** quotes.',
      'Values passed in the call fill the parameters **in order**: first to first, second to second.',
      'A parameter only exists inside its own function.'
    ]
  },
  example: {
    title: 'Pizza shop orders',
    code: `function makePizza(size, topping) {
  console.log("Making a " + size + " pizza with " + topping + ".");
}

function cutPizza(slices) {
  console.log("Cut into " + slices + " slices.");
}

makePizza("large", "mushroom");
cutPizza(8);
makePizza("small", "pineapple");
cutPizza(4);`,
    output: `Making a large pizza with mushroom.
Cut into 8 slices.
Making a small pizza with pineapple.
Cut into 4 slices.`
  },
  lineByLine: [
    { code: 'function makePizza(size, topping) {', explain: 'Define `makePizza` with **two parameters**: `size` and `topping`. They are empty slots, waiting for values.' },
    { code: 'console.log("Making a " + size + " pizza with " + topping + ".");', explain: 'The body joins text with whatever is in the slots. `size` and `topping` have no quotes, because we want the values inside them.' },
    { code: 'function cutPizza(slices) {', explain: 'A second function with **one** parameter, `slices`.' },
    { code: 'makePizza("large", "mushroom");', explain: 'Call `makePizza`. `"large"` drops into `size` and `"mushroom"` drops into `topping`, so it prints: Making a large pizza with mushroom.' },
    { code: 'cutPizza(8);', explain: '`8` drops into the `slices` slot, so it prints: Cut into 8 slices.' },
    { code: 'makePizza("small", "pineapple");', explain: 'Same function, new values! This time `size` is `"small"` and `topping` is `"pineapple"`.' }
  ],
  mistakes: [
    {
      title: 'Writing let in front of a parameter',
      wrong: `function makePizza(let topping) {
  console.log("Topping: " + topping);
}`,
      right: `function makePizza(topping) {
  console.log("Topping: " + topping);
}`,
      why: 'The round brackets already create the parameter, so `let` is not allowed there. JavaScript shows a *SyntaxError*.'
    },
    {
      title: 'Putting quotes around the parameter name',
      wrong: `function chooseCrust(crust) {
  console.log("Crust: " + "crust");
}
chooseCrust("stuffed");`,
      right: `function chooseCrust(crust) {
  console.log("Crust: " + crust);
}
chooseCrust("stuffed");`,
      why: 'With quotes, `"crust"` is just the word *crust*, so it prints *Crust: crust*. Without quotes, JavaScript looks inside the slot and prints *Crust: stuffed*.'
    },
    {
      title: 'Forgetting the comma between parameters',
      wrong: `function makePizza(size topping) {
  console.log(size + " " + topping);
}`,
      right: `function makePizza(size, topping) {
  console.log(size + " " + topping);
}`,
      why: 'Parameters must be separated by commas. Without one, JavaScript cannot tell where one slot ends and the next begins, and shows a *SyntaxError*.'
    },
    {
      title: 'Ignoring the parameter and typing a fixed value',
      wrong: `function greetCustomer(name) {
  console.log("Welcome, Sam!");
}
greetCustomer("Priya");`,
      right: `function greetCustomer(name) {
  console.log("Welcome, " + name + "!");
}
greetCustomer("Priya");`,
      why: 'The first version always says *Welcome, Sam!* no matter who arrives, because the body never uses `name`. Use the parameter so each call can be different.'
    }
  ],
  teacher: {
    overview: 'The "aha": **one function can do many slightly different jobs** if you give it input slots. Parameters are named placeholders in the *definition*; the values arrive when the function is *called*. Keep the word "argument" light today — it gets a whole lesson next — but do let them see values filling slots in order.',
    script: [
      'Before the screen: draw a pizza order slip on paper with two boxes: **size ____** and **topping ____**. Hand it to a student and ask them to "order" a pizza by filling the boxes.',
      'Say: "The slip is the same for everyone. Only what goes in the boxes changes. In JavaScript these boxes are called **parameters**."',
      'Show: `function makePizza(size, topping) { … }`. Circle `size` and `topping` and say: "These are the boxes. They live inside the round brackets."',
      'Ask: "Without parameters, how many functions would we need for 5 different toppings?" (5.) "With a parameter?" (Just 1.)',
      'Run the example. Then ask them to add a third order with their own favourite size and topping. Predict the output first, then run.',
      'Show the quotes mistake: change `topping` to `"topping"` in the body. Ask them to predict what prints. Discuss why.',
      'Give practice time. Challengers can try default parameters (see Challenger section and p9).',
      'Quiz and exit question: "In your own words, what is a parameter?"'
    ],
    questionsToAsk: [
      'Where do parameters go? (Inside the round brackets of the function definition.)',
      'In `function cutPizza(slices)`, what is `slices`? (A parameter — an input slot.)',
      'If we call `cutPizza(6)`, what is in `slices` during that call? (6.)',
      'Why does `"topping"` in quotes not print the topping? (It is just text, not the parameter.)'
    ],
    watchFor: [
      'Writing `let` before parameters, or trying to create the parameter again in the body with `let topping = …`.',
      'Wrapping parameter names in quotes inside the body.',
      'Believing the parameter name must match a variable name outside the function. It does not — any value can fill the slot.'
    ],
    explorerTips: 'Start with **one** parameter only and spend time there (the `cutPizza` style). Use the paper order slip with one box first, then two. Let them invent the values they pass in. Read every call aloud as "fill the box with…".',
    challengerTips: 'Introduce default parameters (Challenger section) and ask what happens when only some values are passed. Ask them to write a function whose body uses a parameter in a loop (p10) or in an `if` chain (the challenge). Ask: "What do you think happens if you pass fewer values than there are parameters?" — a teaser for the next lesson.'
  },
  explorer: {
    analogy: 'Think of a **sandwich-making robot** with a slot on top labelled `filling`.\n\n- Drop in cheese → you get a cheese sandwich.\n- Drop in jam → you get a jam sandwich.\n- The robot\'s steps never change (bread, filling, bread, cut in half). Only the filling changes.\n\nIn code: `function makeSandwich(filling) { … }`. The slot `filling` is the **parameter**. `makeSandwich("cheese")` drops cheese into the slot.'
  },
  challenger: {
    deeper: 'Sometimes a slot is usually filled with the same thing. A **default parameter** gives it a backup value: write `= value` after the parameter name. If the call leaves that slot empty, the default is used; if a value is passed, the passed value wins. Defaults are filled from the left, so it is common to put parameters with defaults at the **end** of the list. Each call also gets **fresh** parameter slots — values from one call never leak into the next.',
    code: `function orderDrink(drink = "water", size = "medium") {
  console.log("One " + size + " " + drink + ", coming up!");
}

orderDrink("lemonade", "large");
orderDrink("milkshake");
orderDrink();`,
    output: `One large lemonade, coming up!
One medium milkshake, coming up!
One medium water, coming up!`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'In `function bakeCake(flavour) { … }`, what is `flavour`?',
      options: ['The function name', 'A parameter — an input slot', 'A keyword', 'A piece of text in quotes'],
      answer: 1,
      hints: ['Look at where `flavour` is written.'],
      solution: '`flavour` sits inside the round brackets of the definition, so it is a **parameter** — a named input slot.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `function addTopping(topping) {
  console.log("Adding " + topping);
}

addTopping("olives");
addTopping("peppers");`,
      answer: 'Adding olives\nAdding peppers',
      hints: ['Each call puts a different value into `topping`.'],
      solution: 'First call: `topping` is `"olives"` → **Adding olives**. Second call: `topping` is `"peppers"` → **Adding peppers**.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the function has two parameters and prints both of them.',
      code: `function pizzaLabel(size___ topping) {
  console.log(size + " " + ___);
}

pizzaLabel("Large", "veggie");`,
      blanks: [[','], ['topping']],
      output: 'Large veggie',
      hints: ['What goes between two parameters?', 'Which parameter has not been printed yet?'],
      solution: 'Parameters are separated by a **comma**: `(size, topping)`. The body then prints `size + " " + topping`, giving **Large veggie**.'
    },
    {
      id: 'p4', type: 'error',
      q: 'This code prints `Crust: crust` instead of `Crust: stuffed`. What is wrong?',
      code: `function chooseCrust(crust) {
  console.log("Crust: " + "crust");
}

chooseCrust("stuffed");`,
      options: [
        'The parameter needs `let` in front of it.',
        '`crust` is in quotes in the body, so it is plain text instead of the parameter.',
        'The function should be called with `crust` instead of `"stuffed"`.',
        'Parameters cannot hold text.'
      ],
      answer: 1,
      solutionCode: `function chooseCrust(crust) {
  console.log("Crust: " + crust);
}

chooseCrust("stuffed");`,
      output: 'Crust: stuffed',
      hints: ['Look at the second `"crust"` in the body. What do quotes do?'],
      solution: 'Quotes turn `crust` into the plain word *crust*. Remove them so JavaScript uses the value in the slot: `"Crust: " + crust` prints **Crust: stuffed**.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Write a function called `ovenTimer` with one parameter, `minutes`. It should print `Bake for X minutes.` where X is the value of `minutes`.\n\nOnly write the function — the checker will call it for you with `ovenTimer(12)` and `ovenTimer(7)`.',
      starter: 'function ovenTimer(minutes) {\n  // print the message here\n}\n',
      solutionCode: `function ovenTimer(minutes) {
  console.log("Bake for " + minutes + " minutes.");
}`,
      check: { output: 'Bake for 12 minutes.\nBake for 7 minutes.', tests: 'ovenTimer(12);\novenTimer(7);' },
      hints: ['Join three pieces with `+`: some text, the parameter, more text.', 'Watch the spaces inside the quotes: `"Bake for "` and `" minutes."`'],
      solution: '`console.log("Bake for " + minutes + " minutes.");` uses whatever value is in the `minutes` slot. Called with 12 and 7, it prints the two lines.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Write a function `deliver` with two parameters, `name` and `street`. It should print `Pizza for NAME at STREET.`\n\nOnly write the function — the checker will call `deliver("Amir", "Oak Road")` and `deliver("Lina", "Hill Street")`.',
      starter: '',
      solutionCode: `function deliver(name, street) {
  console.log("Pizza for " + name + " at " + street + ".");
}`,
      check: { output: 'Pizza for Amir at Oak Road.\nPizza for Lina at Hill Street.', tests: 'deliver("Amir", "Oak Road");\ndeliver("Lina", "Hill Street");' },
      hints: ['Two parameters go in the brackets, separated by a comma.', 'Build the message: `"Pizza for " + name + " at " + street + "."`'],
      solution: 'Define `function deliver(name, street)` and print `"Pizza for " + name + " at " + street + "."`. Each call fills both slots with new values.'
    },
    {
      id: 'p7', type: 'tf', track: 'explorer',
      q: 'True or false: you must write `let` in front of each parameter, like `function cook(let food)`.',
      answer: false,
      hints: ['What do the round brackets already do?'],
      solution: '**False.** The round brackets create the parameter automatically. Writing `let` there causes a SyntaxError.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `function ringBell(times) {
  console.log("Ring x" + times);
}

ringBell(3);`,
      answer: 'Ring x3',
      hints: ['What value is in `times` during this call?'],
      solution: '`times` holds 3, so the body joins `"Ring x"` and `3` to print **Ring x3**.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'The second parameter has a default value. What is printed?',
      code: `function slices(people, each = 2) {
  console.log(people * each);
}

slices(4, 3);
slices(5);`,
      answer: '12\n10',
      hints: ['In the first call both slots are filled.', 'In the second call `each` is not given — so what does it use?'],
      solution: 'First call: `people` = 4, `each` = 3 → **12**. Second call: `each` is missing, so the default 2 is used: 5 × 2 = **10**.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'Write a function `stackBoxes` with one parameter, `count`. It should use a `for` loop to print `Box 1`, `Box 2`, … up to `Box count`, and then print `X boxes stacked!` (where X is `count`).\n\nOnly write the function — the checker calls `stackBoxes(3)`.',
      starter: '',
      solutionCode: `function stackBoxes(count) {
  for (let i = 1; i <= count; i++) {
    console.log("Box " + i);
  }
  console.log(count + " boxes stacked!");
}`,
      check: { output: 'Box 1\nBox 2\nBox 3\n3 boxes stacked!', tests: 'stackBoxes(3);' },
      hints: ['Use the parameter as the loop\'s stopping point: `i <= count`.', 'The final message goes after the loop.'],
      solution: 'The parameter `count` controls how many times the loop runs. With `stackBoxes(3)` the loop prints Box 1 to Box 3, then **3 boxes stacked!**. Call it with 10 and you get 10 boxes — no code changes needed.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Pizza price calculator.** Write a function `pizzaBill(size, extras)` that works out and prints the cost of a pizza:\n- `"small"` costs 6 coins, `"medium"` costs 8 coins, `"large"` costs 10 coins,\n- every extra topping costs 1 more coin.\n\nPrint: `A SIZE pizza with N extras costs X coins.`\n\nOnly write the function — the checker calls `pizzaBill("small", 0)`, `pizzaBill("medium", 2)` and `pizzaBill("large", 3)`.',
    starter: 'function pizzaBill(size, extras) {\n  // 1. Work out the base price from size\n\n  // 2. Add the extras\n\n  // 3. Print the message\n}\n',
    solutionCode: `function pizzaBill(size, extras) {
  let price = 0;
  if (size === "small") {
    price = 6;
  } else if (size === "medium") {
    price = 8;
  } else {
    price = 10;
  }
  price = price + extras;
  console.log("A " + size + " pizza with " + extras + " extras costs " + price + " coins.");
}`,
    check: {
      output: 'A small pizza with 0 extras costs 6 coins.\nA medium pizza with 2 extras costs 10 coins.\nA large pizza with 3 extras costs 13 coins.',
      tests: 'pizzaBill("small", 0);\npizzaBill("medium", 2);\npizzaBill("large", 3);'
    },
    hints: [
      'Make a variable `price` inside the function to build up the cost.',
      'Use an `if / else if / else` chain on `size` to set the starting price.',
      'Add `extras` to `price`, then print one message joined with `+`.'
    ],
    solution: 'Inside the function, an `else if` chain uses the `size` parameter to choose 6, 8 or 10. Then `price = price + extras;` adds one coin per extra. Finally one `console.log` builds the sentence. Because the values arrive through parameters, the same function prices **any** pizza.'
  },
  quiz: [
    {
      q: 'Where do parameters go?',
      options: [
        'After the closing `}`',
        'Inside the round brackets of the function definition',
        'Inside quotes in the body',
        'On the line above the function'
      ],
      answer: 1,
      hint: 'Think of `function makePizza(size, topping)`.',
      explain: 'Parameters are written inside the round brackets of the definition.'
    },
    {
      q: 'What does this print?',
      code: 'function shout(word) {\n  console.log(word + "!");\n}\nshout("Pizza");',
      options: ['word!', 'Pizza', 'Pizza!', 'shout!'],
      answer: 2,
      hint: 'What value is in `word` during the call?',
      explain: '`word` holds `"Pizza"`, and the body adds `"!"`, so it prints **Pizza!**'
    },
    {
      q: 'How do you separate several parameters?',
      options: ['With commas', 'With semicolons', 'With plus signs', 'With full stops'],
      answer: 0,
      hint: 'Look at `(size, topping)`.',
      explain: 'Parameters are separated by commas.'
    },
    {
      q: 'Why are parameters useful?',
      options: [
        'They make a function run faster',
        'They stop a function from running',
        'They replace `console.log`',
        'They let one function work with different values each time it is called'
      ],
      answer: 3,
      hint: 'Think of the pizza order slip.',
      explain: 'Parameters let the same function produce different results depending on the values passed in.'
    },
    {
      q: 'Inside `function cook(food) { … }`, how do you use the parameter?',
      options: ['"food"', 'let food', 'food', 'cook.food'],
      answer: 2,
      hint: 'Use it just like a variable.',
      explain: 'Write the name `food` without quotes. Quotes would make it plain text.'
    }
  ],
  flashcards: [
    { front: 'What is a parameter?', back: 'A named input slot in a function definition, written inside the round brackets.' },
    { front: 'How do you write two parameters?', back: 'Separate them with a comma: `function makePizza(size, topping)`.' },
    { front: 'Do parameters need `let`?', back: 'No — the round brackets create them.' },
    { front: 'Challenger: what does `(topping = "cheese")` do?', back: 'Gives the parameter a default value, used when no value is passed in.' }
  ],
  summary: [
    'A **parameter** is a named input slot in a function definition: `function makePizza(topping)`.',
    'Inside the body, a parameter works like a variable — use its name **without** quotes.',
    'Several parameters are separated by **commas**; no `let` is needed.',
    'Each call fills the slots with new values, so one function can do many different jobs.',
    'Challenger: `= value` after a parameter sets a **default** for when nothing is passed in.'
  ]
});
