JSA.lesson({
  id: 'l5-5',
  title: 'Arguments',
  objectives: [
    'Explain what an argument is: the actual value passed into a function when you call it.',
    'Clearly tell the difference between a **parameter** and an **argument**.',
    'Explain why the **order** of arguments matters.',
    'Predict what happens when an argument is missing (`undefined`).'
  ],
  explanation: [
    'Last lesson you gave functions **parameters**: named input slots in the definition. Today we look at the other side — the **arguments**: the actual values you put into those slots when you **call** the function.',
    'Look at both halves together:\n- `function makeCard(name, age) { … }` — `name` and `age` are **parameters** (the slots).\n- `makeCard("Zara", 12);` — `"Zara"` and `12` are **arguments** (the real values).',
    'A handy memory trick: **P**arameter = **P**laceholder (in the definition). **A**rgument = **A**ctual value (in the call).',
    'Arguments are matched to parameters **by position**, not by meaning. The first argument goes into the first parameter, the second into the second, and so on. JavaScript does not check whether it makes sense! So `makeCard(12, "Zara")` puts `12` into `name` and `"Zara"` into `age`, and you get a very strange birthday card.',
    'An argument can be any value: text like `"Zara"`, a number like `12`, a boolean, a **variable** like `friend`, or even a **calculation** like `10 + 1`. JavaScript works out the value first, then passes it in. A variable passed as an argument does not need the same name as the parameter — only its **value** travels into the slot.',
    'What if you pass **fewer** arguments than there are parameters? The empty slots get the value **`undefined`**, which means "nothing was put in here". There is no error — you just get odd results like *"You are undefined today!"*. If you pass **extra** arguments, the ones without a slot are simply ignored.'
  ],
  keyTerms: [
    { term: 'argument', meaning: 'The actual value you pass into a function when you call it, like `"Zara"` in `makeCard("Zara", 12)`.' },
    { term: 'parameter', meaning: 'The named placeholder in the function definition that receives an argument, like `name` in `function makeCard(name, age)`.' },
    { term: 'pass (an argument)', meaning: 'To give a value to a function by putting it in the round brackets of the call.' },
    { term: 'undefined', meaning: 'A special value meaning "nothing has been put here". A parameter with no matching argument is `undefined`.' }
  ],
  realLife: {
    emoji: '🎂',
    title: 'Filling in a birthday card',
    text: 'The shop sells cards with words already printed: **"Happy ____ birthday, ____!"**. The printed blanks are the **parameters** — they are the same on every card. What you write in pen is the **argument** — different every time. Write in the right order and you get "Happy **11th** birthday, **Maya**!". Mix up the order and you get "Happy **Maya** birthday, **11th**!" — the card cannot tell you made a mistake. And if you leave a blank empty, it stays empty. In JavaScript an empty slot is `undefined`.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'Parameter vs argument',
      columns: [
        { title: 'Parameter', emoji: '📝', points: ['Lives in the function **definition**', 'A named placeholder (input slot)', 'Example: `name` in `function makeCard(name, age)`', 'Like the printed blank on a card'] },
        { title: 'Argument', emoji: '🎁', points: ['Lives in the function **call**', 'The actual value passed in', 'Example: `"Zara"` in `makeCard("Zara", 12)`', 'Like what you write in the blank'] }
      ]
    },
    {
      type: 'table',
      caption: 'Arguments fill parameters by position — first to first, second to second',
      headers: ['Call', 'name gets', 'age gets', 'Second line of the card'],
      rows: [
        ['makeCard("Zara", 12)', '"Zara"', '12', 'You are 12 today!'],
        ['makeCard(13, "Mei")', '13', '"Mei"', 'You are Mei today!'],
        ['makeCard("Leo")', '"Leo"', 'undefined', 'You are undefined today!']
      ]
    }
  ],
  syntax: {
    code: `function functionName(param1, param2) {   // parameters: the slots
  // ...
}

functionName(argument1, argument2);         // arguments: the real values`,
    notes: [
      'The first argument goes into the first parameter, the second into the second, and so on.',
      'Arguments are separated by commas, just like parameters.',
      'An argument can be a value (`"Zara"`), a variable (`friend`) or a calculation (`10 + 1`).',
      'A parameter with no matching argument becomes `undefined`. Extra arguments are ignored.'
    ]
  },
  example: {
    title: 'The birthday card maker',
    code: `function makeCard(name, age) {
  console.log("Happy birthday, " + name + "!");
  console.log("You are " + age + " today!");
}

makeCard("Zara", 12);

let friend = "Kofi";
makeCard(friend, 10 + 1);

makeCard(13, "Mei");

makeCard("Leo");`,
    output: `Happy birthday, Zara!
You are 12 today!
Happy birthday, Kofi!
You are 11 today!
Happy birthday, 13!
You are Mei today!
Happy birthday, Leo!
You are undefined today!`
  },
  lineByLine: [
    { code: 'function makeCard(name, age) {', explain: 'The definition. `name` and `age` are the **parameters** — two empty slots.' },
    { code: 'makeCard("Zara", 12);', explain: 'The call. `"Zara"` and `12` are the **arguments**. First into first (`name` = "Zara"), second into second (`age` = 12).' },
    { code: 'let friend = "Kofi";', explain: 'An ordinary variable holding "Kofi".' },
    { code: 'makeCard(friend, 10 + 1);', explain: 'Arguments can be a variable and a calculation. JavaScript works them out **first** — "Kofi" and 11 — then passes those values in. The variable `friend` does not need to be called `name`.' },
    { code: 'makeCard(13, "Mei");', explain: 'Wrong order! `13` lands in `name` and `"Mei"` lands in `age`. JavaScript does not complain — it just follows positions.' },
    { code: 'makeCard("Leo");', explain: 'Only one argument. `name` gets "Leo", but `age` gets nothing, so it is `undefined`. No error — just a silly card.' }
  ],
  mistakes: [
    {
      title: 'Arguments in the wrong order',
      wrong: `makeCard(12, "Zara");`,
      right: `makeCard("Zara", 12);`,
      why: 'Arguments are matched by **position**. The definition says `(name, age)`, so the name must come first. JavaScript will not warn you — you just get *"Happy birthday, 12!"*.'
    },
    {
      title: 'Leaving out an argument',
      wrong: `function sendInvite(name, day) {
  console.log(name + ", come to my party on " + day + "!");
}
sendInvite("Priya");`,
      right: `function sendInvite(name, day) {
  console.log(name + ", come to my party on " + day + "!");
}
sendInvite("Priya", "Saturday");`,
      why: 'With only one argument, `day` is `undefined`, so it prints *"Priya, come to my party on undefined!"*. Give every parameter a value.'
    },
    {
      title: 'Putting quotes around a variable you pass in',
      wrong: `let friend = "Kofi";
makeCard("friend", 11);`,
      right: `let friend = "Kofi";
makeCard(friend, 11);`,
      why: 'With quotes, you pass the *word* "friend", so the card says *"Happy birthday, friend!"*. Without quotes, JavaScript passes the value inside the variable: "Kofi".'
    },
    {
      title: 'Forgetting quotes around a text argument',
      wrong: `makeCard(Zara, 12);`,
      right: `makeCard("Zara", 12);`,
      why: 'Without quotes, JavaScript thinks `Zara` is a variable name. There is no variable called `Zara`, so you get *"ReferenceError: Zara is not defined"*.'
    }
  ],
  teacher: {
    overview: 'The goal is a crystal-clear distinction: **parameters are the placeholders in the definition; arguments are the actual values in the call**. Then two consequences: arguments are matched **by position**, and a missing argument becomes `undefined`. If students can label both halves of a function and predict the "wrong order" and "missing argument" outputs, they have it.',
    script: [
      'Before the screen: write "Happy ____ birthday, ____!" on a card. Say: "The printed blanks are the **parameters**. What you write in pen is the **argument**." Ask a student to fill it in.',
      'Teach the memory trick: "**P**arameter = **P**laceholder, **A**rgument = **A**ctual value." Have them say it back.',
      'Write `function makeCard(name, age)` and `makeCard("Zara", 12);` on the board. Ask them to circle the parameters in one colour and the arguments in another.',
      'Ask: "What if I write `makeCard(12, "Zara")`?" Let them predict the card before running. Say: "JavaScript matches by position, not by meaning."',
      'Run the example. Pause after each call and ask them to say which value went into which slot.',
      'Focus on `makeCard("Leo")`. Ask: "Which slot was left empty?" (age.) "What does JavaScript put there?" (`undefined`.) Say: "No error — that is why it is sneaky."',
      'Show passing a variable and a calculation: point out that the variable name (`friend`) does not need to match the parameter name (`name`).',
      'Practice time, then the quiz. Exit ticket: each student explains parameter vs argument in one sentence.'
    ],
    questionsToAsk: [
      'In `function hug(name)` and `hug("Mei")`, which is the parameter and which is the argument? (`name` is the parameter; `"Mei"` is the argument.)',
      'How does JavaScript decide which argument goes into which parameter? (By position: first to first, second to second.)',
      'What does a parameter hold if no argument is passed for it? (`undefined`.)',
      'Does a variable passed as an argument need the same name as the parameter? (No — only its value is passed.)'
    ],
    watchFor: [
      'Using "parameter" and "argument" as if they mean the same thing. Gently correct each time with the P/A trick.',
      'Believing JavaScript matches arguments by name (for example, that a variable called `age` will automatically go into the `age` parameter).',
      'Expecting an error when an argument is missing, rather than `undefined`.'
    ],
    explorerTips: 'Use the bus-seat analogy physically: chairs labelled with parameter names, students as arguments getting on in order. Try a "wrong order" boarding and a "missing passenger" (empty chair = `undefined`). Stick to one- and two-parameter functions.',
    challengerTips: 'Ask them to pass calculations and variables as arguments and to predict the result. Show how to detect a missing argument with `if (house === undefined)` (Challenger section). The postcard challenge combines four parameters in a different order from the output, plus a missing-argument check.'
  },
  explorer: {
    analogy: 'Parameters are **seats on a bus** with name labels: seat 1 is labelled `name`, seat 2 is labelled `age`.\n\nArguments are the **passengers**. They get on in order: the first passenger sits in seat 1, the second in seat 2.\n\n- If the passengers get on in the wrong order, they sit in the wrong seats — the bus does not check!\n- If a passenger misses the bus, their seat stays empty. In JavaScript an empty seat is `undefined`.'
  },
  challenger: {
    deeper: 'Because a missing argument becomes `undefined`, a function can **check** for it and react sensibly: `if (house === undefined) { … }`. (Default parameters from the last lesson do this automatically.) Extra arguments — more than there are parameters — are quietly ignored. Arguments are always worked out **before** the function starts, so `makeCard(friend, 10 + 1)` really passes `"Kofi"` and `11`. One more subtle point: for numbers and text, the function receives a **copy** of the value. Changing a parameter inside the function does not change the variable you passed in.',
    code: `function makeBadge(name, house) {
  if (house === undefined) {
    console.log(name + " - house not chosen yet");
  } else {
    console.log(name + " of " + house + " house");
  }
}

let myHouse = "Green";
makeBadge("Noah", "Red", "extra!");
makeBadge("Ella");
makeBadge("Tariq", myHouse);`,
    output: `Noah of Red house
Ella - house not chosen yet
Tariq of Green house`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'In the call `makeCard("Lina", 10);`, what are `"Lina"` and `10`?',
      options: ['Parameters', 'Arguments', 'Keywords', 'Function names'],
      answer: 1,
      hints: ['They are in the **call**, and they are actual values.'],
      solution: 'They are **arguments** — the actual values passed into the function when it is called. (A for Argument, A for Actual value.)'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: arguments are matched to parameters by their position — first to first, second to second.',
      answer: true,
      hints: ['Think about the bus seats.'],
      solution: '**True.** JavaScript does not look at names or meanings. It simply puts the first argument into the first parameter, and so on.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'The arguments are in a surprising order. What is printed?',
      code: `function introduce(name, pet) {
  console.log(name + " has a pet " + pet + ".");
}

introduce("hamster", "Amir");`,
      answer: 'hamster has a pet Amir.',
      hints: ['Which argument is first? Which parameter is first?'],
      solution: '`name` gets `"hamster"` and `pet` gets `"Amir"`, because arguments are matched by position. It prints **hamster has a pet Amir.** The fix is `introduce("Amir", "hamster");`.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'One argument is missing. What is printed?',
      code: `function invite(name, day) {
  console.log(name + ", come to my party on " + day + "!");
}

invite("Priya");`,
      answer: 'Priya, come to my party on undefined!',
      hints: ['Which parameter has no argument?', 'Missing arguments do not cause an error.'],
      solution: '`name` is "Priya", but `day` gets no argument, so it is `undefined`. The message becomes **Priya, come to my party on undefined!**'
    },
    {
      id: 'p5', type: 'mcq',
      q: 'Look at this code. Which are the **parameters**?',
      code: `function thankYou(person, gift) {
  console.log("Thank you, " + person + ", for the " + gift + "!");
}

thankYou("Grandma", "scarf");`,
      options: ['person and gift', '"Grandma" and "scarf"', 'thankYou and console', 'Thank you and for the'],
      answer: 0,
      hints: ['Parameters are placeholders in the **definition**.'],
      solution: '`person` and `gift` are the **parameters** (placeholders in the definition). `"Grandma"` and `"scarf"` are the **arguments** (actual values in the call).'
    },
    {
      id: 'p6', type: 'code',
      q: 'Write a function `thankYouNote` with parameters `person` and `gift`. It should print `Dear PERSON, thank you for the GIFT!`\n\nOnly write the function — the checker will call `thankYouNote("Grandma", "scarf")` and `thankYouNote("Tariq", "football")`.',
      starter: '',
      solutionCode: `function thankYouNote(person, gift) {
  console.log("Dear " + person + ", thank you for the " + gift + "!");
}`,
      check: { output: 'Dear Grandma, thank you for the scarf!\nDear Tariq, thank you for the football!', tests: 'thankYouNote("Grandma", "scarf");\nthankYouNote("Tariq", "football");' },
      hints: ['The parameters go in the order `(person, gift)`.', 'Build the message with `+`, and watch the spaces and the comma after the person.'],
      solution: 'Define `function thankYouNote(person, gift)` and print `"Dear " + person + ", thank you for the " + gift + "!"`. The two calls pass different arguments, so you get two different notes from one function.'
    },
    {
      id: 'p7', type: 'error',
      q: 'This card comes out wrong: `Get well soon, 3! See you in Noah days.` What is the problem?',
      code: `function getWellSoon(name, days) {
  console.log("Get well soon, " + name + "! See you in " + days + " days.");
}

getWellSoon(3, "Noah");`,
      options: [
        'The function needs a third parameter.',
        'Numbers cannot be used as arguments.',
        'The arguments are in the wrong order — it should be `getWellSoon("Noah", 3);`',
        'The `+` signs should be commas.'
      ],
      answer: 2,
      solutionCode: `function getWellSoon(name, days) {
  console.log("Get well soon, " + name + "! See you in " + days + " days.");
}

getWellSoon("Noah", 3);`,
      output: 'Get well soon, Noah! See you in 3 days.',
      hints: ['Compare the order of the parameters with the order of the arguments.'],
      solution: 'The definition expects `(name, days)`, but the call passes the number first. Swapping the arguments to `getWellSoon("Noah", 3);` prints **Get well soon, Noah! See you in 3 days.**'
    },
    {
      id: 'p8', type: 'fill', track: 'explorer',
      q: 'Fill in the argument so the message cheers up **Ella**.',
      code: `function cheerUp(name) {
  console.log("You can do it, " + name + "!");
}

cheerUp(___);`,
      blanks: [['"Ella"', '\'Ella\'']],
      output: 'You can do it, Ella!',
      hints: ['The argument is text, so what does it need around it?'],
      solution: '`cheerUp("Ella");` passes the text "Ella" into the `name` slot, printing **You can do it, Ella!**'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'Which line **calls** a function and passes it an argument?',
      options: ['function wave(name) {', 'console.log(name);', 'wave("Mei");', '}'],
      answer: 2,
      hints: ['Arguments live in the call, not the definition.'],
      solution: '`wave("Mei");` is a call, and `"Mei"` is the argument. `function wave(name) {` is the definition with a parameter.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Arguments can be variables and calculations. What is printed?',
      code: `function starCard(name, stars) {
  console.log(name + " earned " + stars + " stars");
}

let player = "Sam";
let bonus = 5;
starCard(player, bonus * 2 + 1);
starCard("player", bonus);`,
      answer: 'Sam earned 11 stars\nplayer earned 5 stars',
      hints: ['Work out each argument\'s value before the function runs.', 'Look carefully at the quotes in the second call.'],
      solution: 'First call: `player` is "Sam" and `bonus * 2 + 1` is 11 → **Sam earned 11 stars**. Second call: `"player"` in quotes is just the word *player*, and `bonus` is 5 → **player earned 5 stars**.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Explain the difference between a **parameter** and an **argument** as if you were teaching a younger friend. Use a real-life example that is *not* a birthday card.',
      hints: ['Think of any form, ticket or order with blanks to fill in.'],
      solution: 'A **parameter** is a named blank in the function definition — a placeholder waiting for a value. An **argument** is the actual value you put in that blank when you call the function. Example: a cinema ticket printed with "Seat: ___". The printed "Seat: ___" is the parameter; the "B7" written on your ticket is the argument. Every ticket has the same blank, but a different value fills it.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Postcard printer.** Write a function `postcard(to, from, place, days)` that prints three lines:\n`Dear TO,`\n`Greetings from PLACE! We are here for DAYS days.`\n`Love, FROM`\n\nBut if `days` is missing, the middle line should just be `Greetings from PLACE!`\n\nOnly write the function — the checker calls:\n`postcard("Mei", "Leo", "the seaside", 5);`\n`postcard("Kofi", "Ella", "the mountains");`',
    starter: 'function postcard(to, from, place, days) {\n  // line 1\n\n  // line 2 (check whether days is missing)\n\n  // line 3\n}\n',
    solutionCode: `function postcard(to, from, place, days) {
  console.log("Dear " + to + ",");
  if (days === undefined) {
    console.log("Greetings from " + place + "!");
  } else {
    console.log("Greetings from " + place + "! We are here for " + days + " days.");
  }
  console.log("Love, " + from);
}`,
    check: {
      output: 'Dear Mei,\nGreetings from the seaside! We are here for 5 days.\nLove, Leo\nDear Kofi,\nGreetings from the mountains!\nLove, Ella',
      tests: 'postcard("Mei", "Leo", "the seaside", 5);\npostcard("Kofi", "Ella", "the mountains");'
    },
    hints: [
      'The parameters arrive in the order `to, from, place, days`, but you print them in a different order — that is fine, use each by name.',
      'A missing argument makes its parameter `undefined`. How could an `if` check for that?',
      'Try `if (days === undefined) { … } else { … }` for the middle line.'
    ],
    solution: 'Each parameter is used by **name**, so you can print them in any order. For the middle line, `if (days === undefined)` checks whether the fourth argument was left out: if so, print the short greeting; otherwise include the number of days. The second call passes only three arguments, so `days` is `undefined` and the short line is printed.'
  },
  quiz: [
    {
      q: 'Given `function hug(name) {}` and the call `hug("Mei");`, which is the **argument**?',
      options: ['hug', 'name', '"Mei"', 'function'],
      answer: 2,
      hint: 'A for Argument, A for Actual value.',
      explain: '`"Mei"` is the actual value passed in the call, so it is the argument. `name` is the parameter.'
    },
    {
      q: 'Which sentence is correct?',
      options: [
        'Parameters are placeholders in the definition; arguments are the actual values in the call.',
        'Parameters are the real values written in the call.',
        'Arguments are written in the function definition.',
        'Parameters and arguments are completely unrelated.'
      ],
      answer: 0,
      hint: 'P for Placeholder.',
      explain: 'Parameters are the placeholders in the definition; arguments are the values that fill them when the function is called.'
    },
    {
      q: 'What is printed?',
      code: 'function pair(first, second) {\n  console.log(first + " & " + second);\n}\npair("Leo", "Mei");',
      options: ['Mei & Leo', 'first & second', 'Leo Mei', 'Leo & Mei'],
      answer: 3,
      hint: 'First argument into the first parameter.',
      explain: '`first` gets "Leo" and `second` gets "Mei", so it prints **Leo & Mei**.'
    },
    {
      q: 'What is printed when an argument is left out?',
      code: 'function hi(name, sport) {\n  console.log(name, sport);\n}\nhi("Sam");',
      options: ['An error stops the program', 'Sam undefined', 'Sam', 'Sam null'],
      answer: 1,
      hint: 'What value does an empty parameter hold?',
      explain: '`sport` gets no argument, so it is `undefined`. `console.log` prints **Sam undefined**.'
    },
    {
      q: 'What value goes into the parameter in `showTotal(4 + 6);`?',
      options: ['4 + 6', '"4 + 6"', '10', '46'],
      answer: 2,
      hint: 'Arguments are worked out before they are passed.',
      explain: 'JavaScript calculates `4 + 6` first, so the value **10** is passed in.'
    }
  ],
  flashcards: [
    { front: 'What is an argument?', back: 'The actual value passed into a function when you call it, e.g. `"Zara"` in `makeCard("Zara", 12)`.' },
    { front: 'Parameter vs argument — the memory trick?', back: 'Parameter = Placeholder (definition). Argument = Actual value (call).' },
    { front: 'How are arguments matched to parameters?', back: 'By position: first to first, second to second.' },
    { front: 'What happens if an argument is missing?', back: 'That parameter is `undefined`. No error is shown.' }
  ],
  summary: [
    '**Arguments** are the actual values passed in a call; **parameters** are the placeholders in the definition.',
    'Memory trick: **P**arameter = **P**laceholder, **A**rgument = **A**ctual value.',
    'Arguments fill parameters **by position**, so order matters — JavaScript will not warn you if it is wrong.',
    'Arguments can be values, variables or calculations; they are worked out before being passed.',
    'A missing argument makes its parameter `undefined`; extra arguments are ignored.'
  ]
});
