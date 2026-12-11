JSA.lesson({
  id: 'l5-3',
  title: 'Calling Functions',
  objectives: [
    'Call a function by writing its name followed by `()`.',
    'Call the same function as many times as you need.',
    'Trace the order in which lines run when a function is called: jump in, run the body, jump back.',
    'Spot and fix the sneaky "forgot the `()`" bug.'
  ],
  explanation: [
    '**Calling** a function means telling it to run *right now*. You write its name followed by round brackets and a semicolon: `blastOff();`. The `()` is like pressing the machine\'s start button. Another word for calling is **invoking**.',
    'You can call a function as many times as you like. Each call runs the **whole** body, from the first line to the last. Ten calls means the body runs ten times — and you only wrote it once.',
    'Normally JavaScript reads your program from top to bottom. When it reaches a function call, something special happens:\n- it **jumps into** the function,\n- runs every line of the body in order,\n- then **jumps back** to exactly where it left off and carries on with the next line.\nIt is like putting a bookmark in a book, reading a different chapter, and returning to your bookmark.',
    'This order of running lines is called the **flow** of the program. Being able to trace the flow — "first this, then jump in there, then back here" — is one of the most useful skills a programmer has.',
    'Functions can call *other* functions. A `launch()` function might call `checkFuel()` and then `countdown()`. Each called function finishes completely before JavaScript jumps back to the caller.',
    'The most common bug: **forgetting the brackets**. Writing `blastOff;` without `()` does **nothing** — JavaScript just looks at the function and does not run it. There is no error message, which makes this bug very sneaky! And `console.log(blastOff);` prints `[Function: blastOff]` — the machine itself, not what it does.',
    'Call a function by its **exact** name. Capitals matter: `blastOff` and `BlastOff` are different names, and calling a name that does not exist gives a *ReferenceError*.'
  ],
  keyTerms: [
    { term: 'call', meaning: 'To make a function run now, by writing its name followed by `()`, like `countdown();`.' },
    { term: 'invoke', meaning: 'Another word for *call*. "Invoke the function" means "run the function".' },
    { term: 'flow', meaning: 'The order in which the lines of a program actually run, including jumps into and out of functions.' },
    { term: 'caller', meaning: 'The place in the code where a function is called from. When the function finishes, JavaScript returns there.' }
  ],
  realLife: {
    emoji: '🔔',
    title: 'The school fire drill',
    text: 'You are in the middle of a maths lesson, on question 7. The fire-drill bell rings (the **call**). Everyone stops, follows the fire-drill steps — line up, walk outside, stand on the field, wait for the register (the **body**) — and then walks back to the classroom and carries on from **question 7**, not from the start of the lesson. That is exactly how calling a function works: jump in, do every step, jump back to where you were. And the school can run the same drill again next month without writing new instructions.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'The flow of a program that calls a function',
      nodes: [
        { kind: 'start', text: 'Program starts at the top' },
        { kind: 'process', text: 'console.log("Mission control: ready.");' },
        { kind: 'process', text: 'countdown(); → jump INTO countdown' },
        { kind: 'io', text: 'Run every line of countdown\'s body: 3... 2... 1...' },
        { kind: 'process', text: 'Body finished → jump BACK to the line after the call' },
        { kind: 'process', text: 'blastOff(); → jump in, print BLAST OFF!, jump back' },
        { kind: 'end', text: 'Carry on with the rest of the program' }
      ]
    },
    {
      type: 'table',
      caption: 'Tracing the first part of the example',
      headers: ['Step', 'Line running', 'Where are we?', 'Printed'],
      rows: [
        ['1', 'console.log("Mission control: ready.");', 'Main program', 'Mission control: ready.'],
        ['2', 'countdown();', 'Jump into countdown', '3... 2... 1...'],
        ['3', 'blastOff();', 'Back in main, then jump into blastOff', 'BLAST OFF!'],
        ['4', 'console.log("Rocket 2 on the launch pad.");', 'Back in main program', 'Rocket 2 on the launch pad.']
      ]
    }
  ],
  syntax: {
    code: `functionName();   // call the function: the whole body runs
functionName();   // call it again: the whole body runs again`,
    notes: [
      'Write the name **exactly** as it was defined — capital letters matter.',
      'The `()` makes it run. Without them, nothing happens and no error is shown.',
      'End the call with a semicolon, like any other statement.',
      'When the body finishes, JavaScript continues with the line after the call.'
    ]
  },
  example: {
    title: 'Rocket launch day',
    code: `function countdown() {
  for (let i = 3; i >= 1; i--) {
    console.log(i + "...");
  }
}

function blastOff() {
  console.log("BLAST OFF!");
}

console.log("Mission control: ready.");
countdown();
blastOff();
console.log("Rocket 2 on the launch pad.");
countdown();
blastOff();`,
    output: `Mission control: ready.
3...
2...
1...
BLAST OFF!
Rocket 2 on the launch pad.
3...
2...
1...
BLAST OFF!`
  },
  lineByLine: [
    { code: 'function countdown() {', explain: 'Define a function called `countdown`. Its body holds a loop. Nothing runs yet.' },
    { code: 'for (let i = 3; i >= 1; i--) {', explain: 'Inside the body: a loop that counts down 3, 2, 1. It only runs when `countdown` is called.' },
    { code: 'function blastOff() {', explain: 'Define a second function. Again, nothing is printed while defining.' },
    { code: 'console.log("Mission control: ready.");', explain: 'The first line that actually runs. It prints straight away.' },
    { code: 'countdown();', explain: 'Call! JavaScript jumps into `countdown`, runs the loop (printing 3..., 2..., 1...), then jumps back here.' },
    { code: 'blastOff();', explain: 'Next line: call `blastOff`. Jump in, print **BLAST OFF!**, jump back.' },
    { code: 'console.log("Rocket 2 on the launch pad.");', explain: 'Back in the main program, carrying on from where we left off.' },
    { code: 'countdown();\nblastOff();', explain: 'The same two functions called **again**. The whole bodies run again — we got a second launch without writing the code twice.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the brackets when calling',
      wrong: `function blastOff() {
  console.log("BLAST OFF!");
}

blastOff;`,
      right: `function blastOff() {
  console.log("BLAST OFF!");
}

blastOff();`,
      why: 'Without `()`, JavaScript only *looks at* the function — it never runs it. Nothing is printed and **no error appears**, so this bug is easy to miss. The brackets are the "go" button.'
    },
    {
      title: 'Capital letters do not match',
      wrong: `function launchRocket() {
  console.log("Whoosh!");
}

LaunchRocket();`,
      right: `function launchRocket() {
  console.log("Whoosh!");
}

launchRocket();`,
      why: 'JavaScript is case-sensitive, so `LaunchRocket` is a completely different name. You get *"ReferenceError: LaunchRocket is not defined"*. Copy the name exactly.'
    },
    {
      title: 'Putting the function inside console.log to run it',
      wrong: `function wave() {
  console.log("Hello, astronauts!");
}

console.log(wave);`,
      right: `function wave() {
  console.log("Hello, astronauts!");
}

wave();`,
      why: '`console.log(wave)` prints `[Function: wave]` — a description of the machine, not what it does. The function already prints inside its body, so just call it: `wave();`.'
    }
  ],
  teacher: {
    overview: 'Today is about **flow**: when a function is called, JavaScript jumps into the body, runs all of it, then jumps back to the line after the call. If students can trace a program with two or three calls line by line, and they never forget the `()`, they have it. The fire-drill analogy is the anchor.',
    script: [
      'Unplugged first: write three instruction cards — **clap** ("clap twice"), **stomp** ("stomp once"), **spin** ("turn around"). Then read a "program" aloud: "Say hello. clap. stomp. clap. Say bye." Students act it out.',
      'Ask: "When I said *clap*, where did you go?" (To the clap card.) "And after?" (Back to the program, next line.) Say: "That is calling a function: jump in, do it, jump back."',
      'Say: "The program said clap twice, but how many clap cards do we have?" (One.) "That is why functions are useful — call them as many times as you like."',
      'Show the example on screen. Before running it, point at each line with a finger and ask the students to say what will print. Draw arrows on paper showing the jumps into and out of each function.',
      'Run the example and compare with their predictions.',
      'Show the bug: change `blastOff();` to `blastOff;` and run it. Ask: "Is there an error?" (No!) "Did it work?" (No!) Say: "That is why this bug is sneaky."',
      'Try `console.log(blastOff);` and look at `[Function: blastOff]`. Explain: we printed the machine, we did not run it.',
      'Practice questions, then the fireworks challenge. Finish with the quiz.'
    ],
    questionsToAsk: [
      'After a function finishes, which line runs next? (The line just after the call.)',
      'If `beep` is called 4 times, how many times does its body run? (4 times.)',
      'What happens if you write `beep;` instead of `beep();`? (Nothing — the function is not run, and there is no error.)',
      'What does `console.log(beep);` print? (`[Function: beep]`.)'
    ],
    watchFor: [
      'Thinking functions run in the order they are **defined** rather than the order they are **called**.',
      'Forgetting the `()` and believing the code is fine because no error appeared.',
      'Losing track of where to return to after a function that calls another function. Use finger-tracing or arrows on paper.'
    ],
    explorerTips: 'Act out every call physically with instruction cards before touching the keyboard. Keep programs to one or two functions with one-line bodies. Let them predict, run, and then change the number of calls to see the output grow. Repeat the phrase "jump in, run it, jump back" often.',
    challengerTips: 'Show functions that call other functions (Challenger section and p9). Ask them to trace a three-level chain and draw the "stack of bookmarks". Challenge them to write a `bigReveal` that combines smaller functions, and to call a function from inside a loop.'
  },
  explorer: {
    analogy: 'Calling a function is like pressing a **doorbell**.\n\n- The wires and bell were installed **once** (that is defining the function).\n- Every time someone presses the button, the bell rings (that is calling it).\n- Press it three times → it rings three times.\n- Just *looking* at the button without pressing it does nothing — that is like forgetting the `()`!'
  },
  challenger: {
    deeper: 'When one function calls another, JavaScript has to remember **every** place it needs to return to. It keeps these "bookmarks" in a pile called the **call stack**. Each new call puts a bookmark on top of the pile; when a function finishes, its bookmark is taken off and JavaScript returns to the one underneath. In the example below, `preFlight` is still running while `checkFuel` and `checkEngines` run inside it. You can see the stack in action in error messages: they list the chain of calls that led to the error.',
    code: `function checkFuel() {
  console.log("Fuel: full");
}

function checkEngines() {
  console.log("Engines: OK");
}

function preFlight() {
  console.log("Pre-flight checks start");
  checkFuel();
  checkEngines();
  console.log("Pre-flight checks done");
}

preFlight();
console.log("Cleared for launch!");`,
    output: `Pre-flight checks start
Fuel: full
Engines: OK
Pre-flight checks done
Cleared for launch!`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line **calls** a function named `openHatch`?',
      options: ['function openHatch() {}', 'openHatch;', 'openHatch();', '"openHatch"();'],
      answer: 2,
      hints: ['A call is the name followed by round brackets.'],
      solution: '`openHatch();` calls the function. `function openHatch() {}` *defines* it, and `openHatch;` without brackets does nothing.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `function beep() {
  console.log("Beep!");
}

beep();
beep();
beep();`,
      answer: 'Beep!\nBeep!\nBeep!',
      hints: ['Count the calls.'],
      solution: '`beep` is called three times, so its body runs three times: **Beep!** on three lines.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'Trace the flow carefully. What is printed?',
      code: `function middle() {
  console.log("B");
}

console.log("A");
middle();
console.log("C");`,
      answer: 'A\nB\nC',
      hints: ['Defining `middle` prints nothing.', 'After `middle()` finishes, JavaScript comes back to the next line.'],
      solution: '`A` prints first. Then `middle()` jumps into the function and prints `B`. Then JavaScript jumps back and prints `C`. Output: **A, B, C**.'
    },
    {
      id: 'p4', type: 'error',
      q: 'This program runs without any error, but nothing is printed. Why?',
      code: `function lightsOn() {
  console.log("Cabin lights on!");
}

lightsOn;`,
      options: [
        '`lightsOn` needs quotes around it.',
        '`console.log` cannot be used inside a function.',
        'The function must be called before it is defined.',
        'The call is missing its round brackets — it should be `lightsOn();`'
      ],
      answer: 3,
      solutionCode: `function lightsOn() {
  console.log("Cabin lights on!");
}

lightsOn();`,
      output: 'Cabin lights on!',
      hints: ['Look very closely at the last line.', 'What is the "go" button of a function call?'],
      solution: '`lightsOn;` only looks at the function — it does not run it. Adding `()` calls it: `lightsOn();` prints **Cabin lights on!**'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in both blanks so the `wave` function runs **twice**.',
      code: `function wave() {
  console.log("Hi there!");
}

___;
___;`,
      blanks: [['wave()'], ['wave()']],
      output: 'Hi there!\nHi there!',
      hints: ['A call is the name plus something.'],
      solution: 'Each blank needs `wave()`, so the lines become `wave();` and `wave();`. The body runs twice, printing **Hi there!** two times.'
    },
    {
      id: 'p6', type: 'code',
      q: 'The function `honkHorn` is written for you. Call it so that `Honk honk!` is printed **three times**, and then print `Bus is leaving!`',
      starter: 'function honkHorn() {\n  console.log("Honk honk!");\n}\n\n// Your calls go here\n',
      solutionCode: `function honkHorn() {
  console.log("Honk honk!");
}

honkHorn();
honkHorn();
honkHorn();
console.log("Bus is leaving!");`,
      check: { output: 'Honk honk!\nHonk honk!\nHonk honk!\nBus is leaving!' },
      hints: ['Call it with `honkHorn();` — how many times?', 'The last message is a normal `console.log` after the calls.'],
      solution: 'Three calls to `honkHorn();` print the horn three times, then `console.log("Bus is leaving!");` prints the last line.'
    },
    {
      id: 'p7', type: 'tf', track: 'explorer',
      q: 'True or false: you can call the same function as many times as you like.',
      answer: true,
      hints: ['Think about the doorbell.'],
      solution: '**True.** That is the whole point of functions — build once, call as often as you need.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'What happens when JavaScript reaches the line `clap();`?',
      options: [
        'It jumps into the `clap` function, runs its body, then comes back',
        'It deletes the `clap` function',
        'It skips to the end of the program',
        'It prints the word clap'
      ],
      answer: 0,
      hints: ['Remember the fire drill.'],
      solution: 'It **jumps into** `clap`, runs every line of the body, and then **jumps back** to the line after the call.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'One function calls another. What is printed?',
      code: `function drink() {
  console.log("Orange juice");
}

function breakfast() {
  console.log("Toast");
  drink();
  console.log("Brush teeth");
}

console.log("Wake up");
breakfast();
console.log("Off to school");`,
      answer: 'Wake up\nToast\nOrange juice\nBrush teeth\nOff to school',
      hints: ['`breakfast` is still in the middle of its body when it calls `drink`.', 'After `drink` finishes, JavaScript goes back into `breakfast`, not to the main program.'],
      solution: '**Wake up** → jump into `breakfast` → **Toast** → jump into `drink` → **Orange juice** → back into `breakfast` → **Brush teeth** → back to the main program → **Off to school**.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'Write a function `drumRoll` that prints `Drrrr...` and a function `tada` that prints `Ta-da!`. Then write a third function `bigReveal` that calls `drumRoll` **twice** and then `tada` once. Finally call `bigReveal` once.',
      starter: '',
      solutionCode: `function drumRoll() {
  console.log("Drrrr...");
}

function tada() {
  console.log("Ta-da!");
}

function bigReveal() {
  drumRoll();
  drumRoll();
  tada();
}

bigReveal();`,
      check: { output: 'Drrrr...\nDrrrr...\nTa-da!' },
      hints: ['Write the two small functions first.', 'The body of `bigReveal` contains only calls to the other two functions.'],
      solution: '`bigReveal` is built from smaller functions: two calls to `drumRoll()` and one to `tada()`. One call to `bigReveal()` runs all three, giving **Drrrr...**, **Drrrr...**, **Ta-da!**'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Fireworks show.** Write a function `firework` that prints `Whoosh... BANG!`. Then use a `for` loop that runs 4 times. Each time round, print `Firework number X:` (where X is 1, 2, 3, 4) and then call `firework()`. After the loop, print `Show over!`',
    starter: '// 1. Define firework\n\n// 2. Loop 4 times: print the number, then call firework\n\n// 3. Print the final message\n',
    solutionCode: `function firework() {
  console.log("Whoosh... BANG!");
}

for (let i = 1; i <= 4; i++) {
  console.log("Firework number " + i + ":");
  firework();
}

console.log("Show over!");`,
    check: { output: 'Firework number 1:\nWhoosh... BANG!\nFirework number 2:\nWhoosh... BANG!\nFirework number 3:\nWhoosh... BANG!\nFirework number 4:\nWhoosh... BANG!\nShow over!' },
    hints: [
      'Define `firework` first, with one `console.log` in its body.',
      'Inside the loop body, you need two lines: one `console.log` that joins the text and the loop counter with `+`, and one call.',
      'The `Show over!` line goes after the loop\'s closing `}` so it only prints once.'
    ],
    solution: 'The loop runs 4 times. Each time, it prints the firework number and then **calls** `firework()`, which jumps into the function, prints **Whoosh... BANG!** and jumps back. After the loop finishes, **Show over!** prints once. One small function, called 4 times from a loop.'
  },
  quiz: [
    {
      q: 'How do you call a function named `jump`?',
      options: ['jump', 'jump();', 'function jump();', 'call jump'],
      answer: 1,
      hint: 'Name plus the "go" button.',
      explain: '`jump();` — the name followed by round brackets and a semicolon.'
    },
    {
      q: 'What is printed?',
      code: 'function hi() {\n  console.log("Hi");\n}\nhi();\nhi();',
      options: ['Hi (once)', 'Nothing', 'Hi (twice, on two lines)', 'hi()'],
      answer: 2,
      hint: 'Count the calls.',
      explain: 'The function is called twice, so **Hi** is printed twice.'
    },
    {
      q: 'After a function finishes running, where does JavaScript carry on?',
      options: ['At the top of the program', 'Inside the function again', 'It stops completely', 'At the line just after the call'],
      answer: 3,
      hint: 'Remember the bookmark and the fire drill.',
      explain: 'JavaScript jumps back to where the function was called and continues with the next line.'
    },
    {
      q: 'What does `console.log(ring);` print if `ring` is a function?',
      options: ['[Function: ring]', 'ring', 'Whatever the function prints', 'An error'],
      answer: 0,
      hint: 'There are no brackets after `ring`, so it is not being called.',
      explain: 'Without `()`, the function is not run. `console.log` just describes it: `[Function: ring]`.'
    },
    {
      q: 'Which bug gives **no** error message at all?',
      options: [
        'Misspelling `console` as `consle`',
        'Forgetting a closing `}`',
        'Writing `jump;` instead of `jump();`',
        'Calling a name that was never defined'
      ],
      answer: 2,
      hint: 'One of these is silent: the code runs, but nothing happens.',
      explain: '`jump;` is allowed in JavaScript — it just does nothing. The others all produce errors.'
    }
  ],
  flashcards: [
    { front: 'How do you call a function?', back: 'Write its name followed by `()` and a semicolon, e.g. `countdown();`' },
    { front: 'What happens when a function is called?', back: 'JavaScript jumps into the body, runs every line, then jumps back to the line after the call.' },
    { front: 'What does `blastOff;` (no brackets) do?', back: 'Nothing — the function is not run, and there is no error.' },
    { front: 'What is another word for calling a function?', back: 'Invoking it.' }
  ],
  summary: [
    '**Call** a function with its exact name followed by `()`: `blastOff();`',
    'Each call runs the **whole** body; you can call a function as many times as you like.',
    'Flow: jump **into** the function, run the body, jump **back** to the line after the call.',
    'Functions can call other functions — each one finishes before JavaScript goes back.',
    'Forgetting `()` is a silent bug: nothing runs and no error appears.'
  ]
});
