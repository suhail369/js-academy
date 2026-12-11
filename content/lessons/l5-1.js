JSA.lesson({
  id: 'l5-1',
  title: 'What Are Functions?',
  objectives: [
    'Explain what a function is using the idea of a named, reusable mini-machine.',
    'Describe how many functions work as **input → process → output**.',
    'Recognise built-in functions you already use, like `console.log()`, `Math.round()` and `Number()`.',
    'Spot repeated code that could be packaged into a function.'
  ],
  explanation: [
    'Imagine you are making a game and the same three-line robot dance has to appear five times. You *could* copy and paste the lines five times. But if you later want to change one dance move, you have to find and fix it in five places — and it is easy to miss one. Programmers have a much better tool for this: the **function**.',
    'A **function** is a named, reusable mini-machine made of code. You build it **once**, give it a name, and then you can make it run whenever you like just by using its name. Write once, use as often as you want.',
    'Many functions work like a vending machine: **input → process → output**. You put something in (the **input**), the machine does its job inside (the **process**), and something comes out (the **output**). You do not need to know how the machine works inside — you just need to know what to put in and what comes out.',
    'Here is the exciting part: **you have already been using functions!** `console.log("Hi")` is a function — its input is the message and its job is to show it in the console. `Math.round(4.7)` takes the input `4.7` and gives back the output `5`. `Number("12")` takes the text `"12"` and gives back the number `12`.',
    'Notice the **round brackets** `()` after each name. They are the sign that a function is being used. Using a function is called **calling** it, and anything you put inside the brackets is an input for the function.',
    'Functions such as `console.log` and `Math.round` came ready-made with JavaScript — they are **built-in functions**. In this level you will learn to build your **own**. Here is a sneak peek: `function robotDance() { … }` builds a function, and `robotDance();` makes it run.',
    'Why bother? Functions mean **less typing** (write it once), **fewer bugs** (fix it in one place) and **easier reading** — a program like `checkFuel(); countdown(); blastOff();` reads almost like a story.'
  ],
  keyTerms: [
    { term: 'function', meaning: 'A named, reusable block of code that does one job. You can run it as many times as you like.' },
    { term: 'call (a function)', meaning: 'To make a function run, by writing its name followed by round brackets, like `robotDance()`.' },
    { term: 'input', meaning: 'A value you give to a function inside its round brackets, like the `4.7` in `Math.round(4.7)`.' },
    { term: 'output', meaning: 'The result a function gives back or shows after it has done its job, like the `5` from `Math.round(4.7)`.' },
    { term: 'built-in function', meaning: 'A function that comes ready-made with JavaScript, such as `console.log()`, `Math.round()` or `Number()`.' }
  ],
  realLife: {
    emoji: '🥤',
    title: 'The snack vending machine',
    text: 'At the leisure centre there is a vending machine. You put in coins and press **B4** (the **input**). Inside, motors and springs whirr into action (the **process**) — but you never need to know how they work. Then a packet of crisps drops into the tray (the **output**). The best part? The same machine works again and again for every person in the queue. A function is a vending machine for code: it has a name, you give it inputs, it does its job, and it can hand back an output — as many times as you need.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'Every function is a mini-machine: input → process → output',
      nodes: [
        { kind: 'start', text: 'Call: Math.round(4.7)' },
        { kind: 'io', text: 'Input goes in: 4.7' },
        { kind: 'process', text: 'Process: round to the nearest whole number' },
        { kind: 'io', text: 'Output comes out: 5' },
        { kind: 'end', text: 'The answer is ready to use' }
      ]
    },
    {
      type: 'cards',
      caption: 'Functions you have already been using',
      items: [
        { emoji: '💬', title: 'console.log()', text: 'Input: a message. Job: show it in the console.' },
        { emoji: '🔢', title: 'Math.round()', text: 'Input: a number. Output: the nearest whole number.' },
        { emoji: '🔁', title: 'Number()', text: 'Input: text like "12". Output: the number 12.' },
        { emoji: '🤖', title: 'robotDance()', text: 'Coming soon: a function YOU build yourself!' }
      ]
    }
  ],
  syntax: {
    code: `// Calling (using) a built-in function, with an input in the brackets
Math.round(4.7);

// Sneak peek: building your own function
function functionName() {
  // the instructions inside the machine
}

// Calling your own function
functionName();`,
    notes: [
      'A function name is always followed by round brackets `()` when you call it.',
      'Anything inside the round brackets is an **input** for the function.',
      'You will learn exactly how to build `function … { }` in the next lesson — for now, just notice its shape.'
    ]
  },
  example: {
    title: 'A robot dance — written once, used twice',
    code: `function robotDance() {
  console.log("Arms up!");
  console.log("Spin around!");
  console.log("Beep boop!");
}

console.log("Song 1 starts...");
robotDance();
console.log("Song 2 starts...");
robotDance();

console.log("Rounded score:", Math.round(8.6));`,
    output: `Song 1 starts...
Arms up!
Spin around!
Beep boop!
Song 2 starts...
Arms up!
Spin around!
Beep boop!
Rounded score: 9`
  },
  lineByLine: [
    { code: 'function robotDance() {', explain: 'This starts building a function — a mini-machine — called `robotDance`. Nothing is printed yet. We are only **building** the machine, not switching it on.' },
    { code: 'console.log("Arms up!");', explain: 'The lines between `{` and `}` are the instructions inside the machine: the three dance moves.' },
    { code: '}', explain: 'The closing curly bracket marks the end of the machine. Everything above it, back to `{`, belongs to `robotDance`.' },
    { code: 'console.log("Song 1 starts...");', explain: 'This is the first line that actually prints something, because the function above has only been built, not used.' },
    { code: 'robotDance();', explain: 'The name followed by `()` **calls** the function: all three dance moves are printed now.' },
    { code: 'robotDance();', explain: 'The same machine used a second time. We wrote the moves **once** but got them **twice**. Want a new move? Change it in one place and both dances update.' },
    { code: 'console.log("Rounded score:", Math.round(8.6));', explain: 'A function inside a function! `Math.round` takes the input `8.6` and gives back `9`. Then `console.log` prints the text and that `9`.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the round brackets around the input',
      wrong: `let rounded = Math.round 4.7;`,
      right: `let rounded = Math.round(4.7);`,
      why: 'Inputs must go **inside** round brackets right after the function name. Without them JavaScript does not understand that you want to run the function, so it shows a *SyntaxError*.'
    },
    {
      title: 'Copying and pasting the same lines again and again',
      wrong: `console.log("Arms up!");
console.log("Beep boop!");
console.log("Arms up!");
console.log("Beep boop!");`,
      right: `function robotDance() {
  console.log("Arms up!");
  console.log("Beep boop!");
}
robotDance();
robotDance();`,
      why: 'Both print the same thing, but the copied version is harder to change. If "Beep boop!" becomes "Whirr!", you must fix every copy. With a function you change it **once** and every use updates.'
    },
    {
      title: 'Wrong capital letters in a built-in function name',
      wrong: `console.log(math.round(4.7));`,
      right: `console.log(Math.round(4.7));`,
      why: 'JavaScript is case-sensitive. `Math` must start with a capital M. With a small m you get *"ReferenceError: math is not defined"*, because JavaScript cannot find anything called `math`.'
    }
  ],
  teacher: {
    overview: 'This lesson is about the **idea** of a function, not the exact syntax. The "aha" to aim for: *a function is a named machine you build once and use many times*, and they have secretly been using functions (`console.log`, `Math.round`, `Number`) since Level 1. If they can describe a function as input → process → output and explain why copy-paste is worse, the lesson has worked.',
    script: [
      'Before the screen: draw a big box on paper labelled `doubleIt`. Say: "Shout a number into the box and I will shout back the answer." Let them give inputs (3, 10, 50) and you reply with the outputs (6, 20, 100).',
      'Say: "That box is a **function**. It has a name, it takes an **input**, does a job (the **process**) and gives an **output**. You do not need to see inside it to use it."',
      'Ask: "Can you think of other machines like that at home?" (Toaster: bread in, toast out. Washing machine: dirty clothes in, clean clothes out.)',
      'Show: open the playground and type `console.log(Math.round(4.7));`. Ask them to predict the output first (5). Say: "Math.round is a function someone else built for us. The 4.7 is the input."',
      'Show the copy-paste problem: print a three-line dance twice by copying. Then ask: "What if I want to change *Spin around* to *Jump*?" Let them see they must change it twice.',
      'Run the lesson example. Point at `function robotDance() {` and say: "This builds the machine." Point at `robotDance();` and say: "This presses its button." Do not teach the full syntax yet — that is next lesson.',
      'Change one dance move inside the function and run again. Ask: "How many places did I change?" (One.) "How many dances changed?" (Both.)',
      'Finish with the practice questions and the quiz. Ask each student to explain a function in one sentence using the word *machine*.'
    ],
    questionsToAsk: [
      'What are the three parts of the input → process → output idea for `Math.round(6.3)`? (Input 6.3, process rounding, output 6.)',
      'Name a function you used before this lesson. (`console.log`, `Math.round`, `Number`, `String`, `Math.floor`…)',
      'Why is a function better than copying and pasting the same lines? (You only write it once and only fix it in one place.)',
      'What do the round brackets after a function name tell you? (That the function is being called / run, and they hold the inputs.)'
    ],
    watchFor: [
      'Thinking `console.log` is a special command rather than a function. Point out the brackets — it follows the same pattern as every other function.',
      'Believing they must understand how a function works inside before using it. Stress the vending-machine idea: you only need to know what goes in and what comes out.',
      'Trying to master the `function` syntax today. Reassure them it is fully covered in the next lesson.'
    ],
    explorerTips: 'Stay with physical, everyday machines for longer: toaster, vending machine, pencil sharpener. Let them act as the machine while you give inputs. Use only `Math.round` and `console.log` on screen, and let them try lots of different inputs to `Math.round` until the input/output pattern feels obvious.',
    challengerTips: 'Ask them to find more built-in functions they have met (`Math.floor`, `Math.random`, `String`) and describe each as input → output. Show `console.log(Math.round);` (prints `[Function: round]`) and discuss the difference between *looking at* a machine and *running* it. Try the nested-call predict question and the loop question in the challenger practice.'
  },
  explorer: {
    analogy: 'A function is like a **recipe card** in a kitchen drawer called *Pancakes*.\n\n- You write the recipe **once**.\n- Every Sunday, someone says "Make pancakes!" and follows the card.\n- If you decide to add blueberries, you change the card **once** — and every future batch has blueberries.\n\nThe card\'s title is the function\'s **name**, the steps on the card are the **code inside**, and saying "Make pancakes!" is **calling** it.'
  },
  challenger: {
    deeper: 'Being able to use a machine without knowing how it works inside has a grown-up name: **abstraction**. You use `Math.round` without ever seeing its code — and that is a *good* thing, because it lets you think about your own problem instead. Notice too that a function name **without** brackets is just the machine sitting there; **with** brackets it runs. Printing a function without brackets shows `[Function: name]`. Some functions also take **several inputs** separated by commas, like `Math.max(3, 9, 4)`, which gives back the biggest one.',
    code: `console.log(Math.round);
console.log(Math.round(7.5));
console.log(Math.max(3, 9, 4));`,
    output: `[Function: round]
8
9`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is a function?',
      options: [
        'A kind of variable that can only hold numbers',
        'A named, reusable block of code that does a job',
        'An error message from JavaScript',
        'A special type of loop that never stops'
      ],
      answer: 1,
      hints: ['Think about the vending machine and the robot dance.'],
      solution: 'A function is a **named, reusable block of code** that does a job. You build it once and can run it as many times as you like.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: `console.log()` is a function.',
      answer: true,
      hints: ['Look at what comes straight after the word `log`.'],
      solution: '**True.** `console.log` is a built-in function. The round brackets show it is being called, and the message inside the brackets is its input.'
    },
    {
      id: 'p3', type: 'mcq',
      q: 'In `Math.round(6.2)`, what is the **input**?',
      options: ['Math', 'round', '6', '6.2'],
      answer: 3,
      hints: ['Inputs go inside the round brackets.'],
      solution: 'The input is **6.2** — the value inside the brackets. The function rounds it and gives back the output **6**.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'What will this code print?',
      code: `function cheer() {
  console.log("Go team!");
}

cheer();
cheer();`,
      answer: 'Go team!\nGo team!',
      hints: ['Building the function prints nothing by itself.', 'How many times is `cheer()` used?'],
      solution: 'The function is built once and then **called twice**, so `Go team!` is printed two times, on two lines.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'What does this print?',
      code: `console.log(Math.round(3.6));`,
      options: ['3', '3.6', '4', '6'],
      answer: 2,
      hints: ['`Math.round` gives back the **nearest** whole number.'],
      solution: '3.6 is closer to 4 than to 3, so `Math.round(3.6)` gives back **4**, and `console.log` prints it.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Use `Math.round()` and `console.log()` to print the rounded value of `12.49` on one line, and the rounded value of `12.5` on the next line.',
      starter: '// Print the rounded value of 12.49\n\n// Print the rounded value of 12.5\n',
      solutionCode: `console.log(Math.round(12.49));
console.log(Math.round(12.5));`,
      check: { output: '12\n13' },
      hints: ['Put one function inside the other: `console.log(Math.round(...));`', 'When a number ends in exactly .5, `Math.round` rounds **up**.'],
      solution: '`Math.round(12.49)` gives back **12** (it is closer to 12). `Math.round(12.5)` gives back **13** because exactly .5 rounds up. Wrapping each in `console.log()` prints them.'
    },
    {
      id: 'p7', type: 'open',
      q: 'Give **two** reasons why programmers package code into functions instead of copying and pasting the same lines.',
      hints: ['Think about what happens when you want to change something that was copied five times.'],
      solution: 'Any two of these: **(1)** You write the code once and reuse it, so there is less typing. **(2)** If something needs changing you fix it in **one** place, so there are fewer bugs. **(3)** A good function name explains what the code does, so the program is easier to read. **(4)** Smaller named pieces are easier to test.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which real-life thing is most like a function?',
      options: [
        'A toaster: bread goes in, toast comes out',
        'A rock sitting in the garden',
        'A cloud drifting past',
        'A shadow on the wall'
      ],
      answer: 0,
      hints: ['Look for something with an input, a job and an output.'],
      solution: 'A **toaster** is like a function: input (bread), process (heating), output (toast). It also works again and again.'
    },
    {
      id: 'p9', type: 'fill', track: 'explorer',
      q: 'Fill in the blank so the program prints the number `9.8` rounded to the nearest whole number.',
      code: `console.log(Math.___(9.8));`,
      blanks: [['round']],
      output: '10',
      hints: ['Which built-in function rounds a number to the nearest whole number?'],
      solution: '`Math.round(9.8)` gives back **10**, and `console.log` prints it.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Work from the inside out. What is printed?',
      code: `console.log(Math.round(Math.round(2.4) + 0.6));`,
      answer: '3',
      hints: ['First work out the innermost `Math.round(2.4)`.', 'Then add 0.6 and round again.'],
      solution: 'Inside first: `Math.round(2.4)` gives **2**. Then `2 + 0.6` is **2.6**. Finally `Math.round(2.6)` gives **3**. JavaScript always works out the innermost brackets first.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'A function can be used inside a loop. What does this print?',
      code: `function stomp() {
  console.log("STOMP");
}

for (let beat = 1; beat <= 3; beat++) {
  console.log("Beat " + beat);
  stomp();
}`,
      answer: 'Beat 1\nSTOMP\nBeat 2\nSTOMP\nBeat 3\nSTOMP',
      hints: ['The loop runs 3 times.', 'Each time round, it prints the beat number and then uses `stomp()`.'],
      solution: 'Each turn of the loop prints `Beat` and the number, then calls `stomp()`, which prints `STOMP`. Three turns give six lines: Beat 1, STOMP, Beat 2, STOMP, Beat 3, STOMP.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Tidy up the song.** This program prints a song, but the two chorus lines have been copied and pasted three times. Rewrite it using a function called `chorus` that prints the two chorus lines. Use your function so the output stays **exactly** the same.',
    starter: 'console.log("Verse 1: We code all day");\nconsole.log("La la la");\nconsole.log("Functions save the day!");\nconsole.log("Verse 2: Bugs run away");\nconsole.log("La la la");\nconsole.log("Functions save the day!");\nconsole.log("Verse 3: Hip hip hooray");\nconsole.log("La la la");\nconsole.log("Functions save the day!");\n',
    solutionCode: `function chorus() {
  console.log("La la la");
  console.log("Functions save the day!");
}

console.log("Verse 1: We code all day");
chorus();
console.log("Verse 2: Bugs run away");
chorus();
console.log("Verse 3: Hip hip hooray");
chorus();`,
    check: { output: 'Verse 1: We code all day\nLa la la\nFunctions save the day!\nVerse 2: Bugs run away\nLa la la\nFunctions save the day!\nVerse 3: Hip hip hooray\nLa la la\nFunctions save the day!' },
    hints: [
      'First find the lines that repeat. Those belong inside the function.',
      'Copy the shape of `robotDance` from the example: `function chorus() { ... }` with the two chorus lines inside the curly brackets.',
      'Now replace each pair of chorus lines with `chorus();`.'
    ],
    solution: 'Build the machine once with `function chorus() { … }` containing the two chorus lines. Then, after each verse, write `chorus();` to run it. The output is identical, but now the chorus lives in **one** place — change "La la la" once and all three choruses change.'
  },
  quiz: [
    {
      q: 'Which of these is a function call?',
      options: ['let score = 5;', 'Math.round(2.7)', '"hello"', 'score + 1'],
      answer: 1,
      hint: 'Look for a name followed by round brackets.',
      explain: '`Math.round(2.7)` is a name followed by `()` with an input inside — that is a function call.'
    },
    {
      q: 'What is a function\'s **output**?',
      options: [
        'The name of the function',
        'The round brackets after the name',
        'The result that comes out after it has done its job',
        'A spelling mistake in the code'
      ],
      answer: 2,
      hint: 'Think about what drops into the tray of the vending machine.',
      explain: 'The output is the result a function gives back or shows after it has done its job.'
    },
    {
      q: 'What does this print?',
      code: 'console.log(Math.round(5.5));',
      options: ['6', '5', '5.5', '55'],
      answer: 0,
      hint: 'Exactly .5 rounds up.',
      explain: '`Math.round(5.5)` rounds up to **6**.'
    },
    {
      q: 'Why are functions useful?',
      options: [
        'They make code run only once',
        'You write code once and can reuse it many times',
        'They delete bugs automatically',
        'They make variables hold bigger numbers'
      ],
      answer: 1,
      hint: 'Remember the robot dance.',
      explain: 'Functions let you write code once and reuse it, and you only need to fix it in one place.'
    },
    {
      q: 'At a vending machine, pressing the button for crisps is most like a function\'s…',
      options: ['output', 'name', 'curly brackets', 'input'],
      answer: 3,
      hint: 'It is something **you** give to the machine.',
      explain: 'Your button choice goes **into** the machine, so it is the **input**. The crisps are the output.'
    }
  ],
  flashcards: [
    { front: 'What is a function?', back: 'A named, reusable mini-machine of code that does one job.' },
    { front: 'What does "input → process → output" mean?', back: 'Something goes in, the function does its job, and a result comes out.' },
    { front: 'Name two built-in functions.', back: 'For example `console.log()`, `Math.round()`, `Number()`.' },
    { front: 'What do the `()` after a function name mean?', back: 'The function is being called (run). Inputs go inside the brackets.' }
  ],
  summary: [
    'A **function** is a named, reusable mini-machine of code: build it once, use it many times.',
    'Many functions work as **input → process → output**, like a vending machine.',
    'You have already used built-in functions: `console.log()`, `Math.round()`, `Number()`.',
    'Round brackets `()` after a name **call** the function; inputs go inside them.',
    'Functions mean less typing, fewer bugs and code that reads like a story.'
  ]
});
