JSA.lesson({
  id: 'l1-9',
  title: 'Understanding Errors',
  objectives: [
    'Explain why errors are normal and useful clues, not failures.',
    'Recognise a `SyntaxError`, a `ReferenceError` and a `TypeError`, and name a common cause of each.',
    'Read an error message: find the error type, the message and the line number.',
    'Use a step-by-step detective routine to find and fix bugs.'
  ],
  explanation: [
    'Every programmer sees error messages — every single day. Professionals with 20 years of experience see them all the time. An error message is not the computer telling you off. It is the computer telling you **exactly what confused it**. It is a **clue**, and learning to read clues is what turns you into a great programmer.',
    'Why are mistakes called **bugs**? Engineers were already using the word long before computers existed. But in 1947, a team working on a huge early computer called the Harvard Mark II found a real **moth** stuck inside it. They taped it into their logbook with the note "First actual case of bug being found." That logbook page is now in a museum!',
    'An error message has three clues:\n- The **type** of error, such as `ReferenceError`.\n- The **message**, which explains the problem, such as `consol is not defined`.\n- The **location**: which file and which **line number** the problem was found on.\nDifferent consoles lay these out slightly differently, and the exact wording can change a little between browsers — but these three clues are always there.',
    '**SyntaxError** — a grammar mistake. Your code breaks JavaScript\'s writing rules, so JavaScript cannot even understand it. Common causes: a missing quote (`console.log("Hi);`), a missing bracket (`console.log("Hi";`), or a missing comma. Important: before running anything, JavaScript reads your **whole** program to check its grammar. If it finds a `SyntaxError`, **none** of your program runs — not even the lines before the mistake.',
    '**ReferenceError** — JavaScript does not know a name you used. A typo like `consol.log("Hi");` gives *consol is not defined*. Forgetting the quotes around text does this too: `console.log(Hello);` gives *Hello is not defined*, because without quotes JavaScript thinks `Hello` is a name it should know.',
    '**TypeError** — you tried to use something in a way that does not work. If you write `console.lg("Hi");`, JavaScript finds `console` but there is nothing called `lg` inside it, so it cannot run it: *console.lg is not a function*. (A **function** is a named command you can run with brackets, like `log`. You will build your own in Level 5.)',
    'With a `ReferenceError` or `TypeError`, the program runs normally **until** it reaches the broken line. The lines before it run and show their output. Then the program **stops** — the lines after it never run.',
    'A line-number tip: the line number tells you where JavaScript **noticed** the problem. Usually that is where the mistake is — but sometimes the real mistake is a line or two **above**, because JavaScript only got confused when it reached the next bit of code. If the reported line looks perfect, check the line before it.'
  ],
  keyTerms: [
    { term: 'error message', meaning: 'A message from JavaScript explaining what went wrong, with the error type, a description and a line number.' },
    { term: 'SyntaxError', meaning: 'A grammar mistake (like a missing quote or bracket). JavaScript cannot understand the code, so nothing runs.' },
    { term: 'ReferenceError', meaning: 'JavaScript does not recognise a name, e.g. *consol is not defined*.' },
    { term: 'TypeError', meaning: 'Something was used in a way that does not work, e.g. *console.lg is not a function*.' },
    { term: 'line number', meaning: 'The number of the line where JavaScript noticed the problem.' },
    { term: 'debugging', meaning: 'Finding and fixing bugs, step by step.' },
    { term: 'function', meaning: 'A named command you can run with brackets, such as `log` in `console.log(…)`.' }
  ],
  realLife: {
    emoji: '🕵️',
    title: 'The detective at the scene',
    text: 'A good detective never panics at a crime scene. They look for **clues**: a muddy footprint, a dropped glove, a clock stopped at 3:15. Each clue narrows things down. An error message is a set of clues left at the scene of the bug: the **type** of error tells you what kind of crime it was, the **message** describes what happened, and the **line number** is the address where it happened. A detective checks one lead at a time, tests it, and moves on. That is exactly how programmers debug.'
  },
  visual: [
    {
      type: 'cards',
      caption: 'The three errors you will meet most often',
      items: [
        { emoji: '📝', title: 'SyntaxError', text: 'A grammar mistake: missing quote, bracket or comma. JavaScript cannot read the code, so **nothing** runs.' },
        { emoji: '🔍', title: 'ReferenceError', text: 'An unknown name: a typo like `consol`, or text without quotes. Lines before it run, then it stops.' },
        { emoji: '🔧', title: 'TypeError', text: 'Something used the wrong way: a typo after the dot, like `console.lg`. Lines before it run, then it stops.' }
      ]
    },
    {
      type: 'steps',
      caption: 'The bug detective\'s routine',
      items: [
        { title: 'Stay calm', text: 'Errors are normal. Every programmer gets them. They are clues, not failures.' },
        { title: 'Read the type', text: 'Is it a `SyntaxError`, a `ReferenceError` or a `TypeError`? That tells you what kind of mistake to look for.' },
        { title: 'Read the message', text: 'What exactly is it complaining about? A name? A missing bracket?' },
        { title: 'Go to the line', text: 'Find the line number. Look closely at that line — and the line above it.' },
        { title: 'Check the usual suspects', text: 'Spelling, capital letters, matching quotes, closing brackets, commas, semicolons.' },
        { title: 'Fix ONE thing and run again', text: 'Change one thing at a time, then run. A new error further down means progress!' },
        { title: 'Still stuck?', text: 'Explain your code out loud, line by line, to a friend or even a rubber duck. You will often hear the mistake yourself.' }
      ]
    },
    {
      type: 'table',
      caption: 'Error, example and fix',
      headers: ['Error type', 'Broken code', 'Message', 'Fix'],
      rows: [
        ['SyntaxError', 'console.log("Hi);', 'Invalid or unexpected token', 'Add the missing closing quote'],
        ['SyntaxError', 'console.log("Hi";', 'missing ) after argument list', 'Add the missing )'],
        ['ReferenceError', 'consol.log("Hi");', 'consol is not defined', 'Spell console correctly'],
        ['ReferenceError', 'console.log(Hi);', 'Hi is not defined', 'Put quotes around the text'],
        ['TypeError', 'console.lg("Hi");', 'console.lg is not a function', 'Spell log correctly']
      ]
    }
  ],
  syntax: {
    code: 'Uncaught ReferenceError: consol is not defined\n    at script.js:3:1',
    notes: [
      'This is what an error can look like in a browser\'s DevTools console.',
      '`ReferenceError` is the **type**. `consol is not defined` is the **message**.',
      '`script.js:3:1` is the **location**: file `script.js`, line **3**, column (character) 1.',
      '"Uncaught" means nothing in the program caught the error and dealt with it. (You will learn to catch errors in Level 9.)',
      'The Academy console may lay this out a little differently, but you will always find the same clues: type, message and line.'
    ]
  },
  example: {
    title: 'The case of the pet-feeding program',
    code: `console.log("Feeding time for Pepper the puppy!");
console.log("Fill the bowl with", 2, "scoops");
consol.log("Fresh water in the other bowl");
console.log("Pepper says: Woof!");`,
    verify: false,
    output: `Feeding time for Pepper the puppy!
Fill the bowl with 2 scoops
ReferenceError: consol is not defined`,
    outputNote: 'Lines 1 and 2 run and print normally. Line 3 causes a ReferenceError, so the program stops there — line 4 never runs. Your console may add extra details, such as the word "Uncaught" or the line number (3). Fix the typo (`consol` → `console`) and run it again: all four lines will appear.'
  },
  lineByLine: [
    { code: 'console.log("Feeding time for Pepper the puppy!");', explain: 'Line 1 has no problems, so it runs and its message appears.' },
    { code: 'console.log("Fill the bowl with", 2, "scoops");', explain: 'Line 2 is fine too. It runs and shows `Fill the bowl with 2 scoops`.' },
    { code: 'consol.log("Fresh water in the other bowl");', explain: '**Here is the bug!** `consol` is missing its "e". JavaScript has never heard of anything called `consol`, so it throws a `ReferenceError: consol is not defined` and points at **line 3**. The program stops right here.' },
    { code: 'console.log("Pepper says: Woof!");', explain: 'This line is perfectly correct — but it **never runs**, because the program already stopped at line 3. Poor Pepper never gets to say woof!' }
  ],
  mistakes: [
    {
      title: 'Missing closing bracket',
      wrong: `console.log("Time for a walk!";`,
      right: `console.log("Time for a walk!");`,
      why: 'Every `(` needs a matching `)`. Without it you get `SyntaxError: missing ) after argument list` — and because it is a SyntaxError, **nothing** in the program runs.'
    },
    {
      title: 'Forgetting the quotes around text',
      wrong: `console.log(Woof);`,
      right: `console.log("Woof");`,
      why: 'Without quotes, JavaScript thinks `Woof` is a name it should know, so you get `ReferenceError: Woof is not defined`. Text always needs quotes.'
    },
    {
      title: 'A typo after the dot',
      wrong: `console.lg("Feed the fish");`,
      right: `console.log("Feed the fish");`,
      why: '`console` exists, but it has no tool called `lg`, so JavaScript says `TypeError: console.lg is not a function`. Check the spelling after the dot.'
    },
    {
      title: 'Changing lots of things at once',
      wrong: `consol.log("Bath time");
console.lg("Dry the dog");`,
      right: `console.log("Bath time");
console.lg("Dry the dog");`,
      why: 'Fix **one** bug, then run again. Here line 1 is fixed, so when you run it you will see the next clue (the `TypeError` on line 2). If you change everything at once and it still fails, you will not know which change helped and which one broke something new.'
    }
  ],
  teacher: {
    overview: 'The aim is a change of attitude as much as knowledge: errors are **clues**, not failures. Students should recognise the three common error types, find the type/message/line in any error, and follow the detective routine. The "aha": the error message usually tells you almost exactly what to fix — you just have to read it.',
    script: [
      'Say: "Today you become bug detectives. First, a secret: professional programmers see error messages all day long. It is completely normal."',
      'Tell the 1947 moth story. Ask: "Why do you think we still call mistakes bugs?"',
      'Run the example in the playground. Let them see the red error. Ask: "Which lines ran? Which did not? Why?" Then point at the three clues: type, message, line.',
      'Fix `consol` together and run again. Celebrate the clean run.',
      'Make a "bug zoo": type each broken line from the table (visual) one at a time, run it, and read the error together. Ask them to say the error type out loud before you run it, as a prediction game.',
      'Show the difference: put a SyntaxError on line 3 of a 4-line program. Run it. Ask: "Why did lines 1 and 2 not run this time?" (JavaScript checks the grammar of the whole program before running anything.)',
      'Go through the detective routine (visual). Stick it on the wall if you can.',
      'Let them do the challenge: four bugs, one at a time. Insist they read each error message out loud before fixing it.',
      'Finish with the mini quiz and ask: "What is the first thing you do when you see an error?" (Read it calmly!)'
    ],
    questionsToAsk: [
      'What are the three clues in an error message? (The type, the message and the line number.)',
      'What kind of error does `consol.log("Hi");` cause? (ReferenceError: consol is not defined.)',
      'What kind of error does a missing bracket cause? (SyntaxError.)',
      'If line 3 has a ReferenceError, do lines 1 and 2 run? (Yes. The program stops at line 3.)',
      'If line 3 has a SyntaxError, do lines 1 and 2 run? (No. Nothing runs.)'
    ],
    watchFor: [
      'Panicking or feeling "bad at coding" when red text appears. Normalise errors constantly.',
      'Not reading the message at all and guessing randomly instead.',
      'Changing several things at once and getting lost.',
      'Thinking that no error means no bug. A program can run without errors and still do the wrong thing (remember the socks-and-shoes bug from lesson 1.1).'
    ],
    explorerTips: 'Focus on just two error types first: SyntaxError ("JavaScript cannot read it") and ReferenceError ("JavaScript does not know that name"). Use the detective role-play: give them a magnifying glass (real or drawn) and let them "investigate" each error by pointing at the type, the message and the line number. Fix one bug per run and cheer each time.',
    challengerTips: 'Ask them to explain *why* a SyntaxError stops everything but a ReferenceError does not (parsing before running). Let them deliberately write code that produces each error type and swap programs with each other to debug. Introduce rubber duck debugging and ask them to try it.'
  },
  explorer: {
    analogy: 'Think of errors as **messages from a sat-nav** in a car.\n\n- A **SyntaxError** is like the sat-nav saying "I cannot read this address at all." The car does not even start the journey.\n- A **ReferenceError** is like "There is no street called *Consol Road*." The car drives fine until it gets there, then stops.\n- A **TypeError** is like "*Console Street* exists, but there is no house number *lg*." Again, you get partway, then stop.\n- The **line number** is the exact spot on the map where the problem is.\n\nThe sat-nav is not cross with you — it is helping you get there!'
  },
  challenger: {
    deeper: '**Why does a SyntaxError stop everything?** Running a JavaScript program happens in two stages. First, the engine **parses** your code: it reads the whole program and checks the grammar, turning it into a structure it can run. Only if that succeeds does it start **running** statements from the top. A SyntaxError is found during parsing, so nothing ever runs. A ReferenceError or TypeError can only be discovered *while running* — JavaScript does not find out that `consol` is unknown until it actually tries to use it on that line.\n\n**Rubber duck debugging.** Many professional programmers keep a rubber duck on their desk. When stuck, they explain their code to the duck, line by line, out loud. Very often they hear their own mistake halfway through the explanation. It really works — try it with a toy or a pet!\n\n**Bugs without errors.** The trickiest bugs give **no** error message at all: the program runs, but does the wrong thing (like a wrong sum or steps in the wrong order). For those, you compare what the program **does** with what it **should** do, line by line. Here is the pet-feeding program with the bug fixed:',
    code: `console.log("Feeding time for Pepper the puppy!");
console.log("Fill the bowl with", 2, "scoops");
console.log("Fresh water in the other bowl");
console.log("Pepper says: Woof!");`,
    output: `Feeding time for Pepper the puppy!
Fill the bowl with 2 scoops
Fresh water in the other bowl
Pepper says: Woof!`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which kind of error will this line cause?',
      code: `consol.log("Hello");`,
      options: ['SyntaxError', 'ReferenceError', 'TypeError', 'No error'],
      answer: 1,
      hints: ['Is the grammar broken, or is a **name** unknown?'],
      solution: '`ReferenceError: consol is not defined`. The grammar is fine, but JavaScript has never heard of anything called `consol`.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'Which kind of error will this line cause?',
      code: `console.log("Hello";`,
      options: ['TypeError', 'ReferenceError', 'No error', 'SyntaxError'],
      answer: 3,
      hints: ['Count the brackets. Is something missing?'],
      solution: '`SyntaxError: missing ) after argument list`. The closing bracket is missing, so the grammar is broken and JavaScript cannot read the code.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: if line 5 of a program has a `ReferenceError`, lines 1 to 4 still run and show their output.',
      answer: true,
      hints: ['A ReferenceError is only found when JavaScript actually reaches that line.'],
      solution: '**True.** The program runs normally until it reaches line 5, then stops. Lines 1 to 4 have already run.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: if line 4 of a program has a `SyntaxError`, lines 1 to 3 still run.',
      answer: false,
      hints: ['When does JavaScript check the grammar — before running, or while running?'],
      solution: '**False.** JavaScript checks the grammar of the **whole** program before running anything. A SyntaxError anywhere means **nothing** runs.'
    },
    {
      id: 'p5', type: 'error',
      q: 'This line gives `TypeError: console.lg is not a function`. What is wrong?',
      code: `console.lg("Walk the dog");`,
      options: [
        'The text needs single quotes.',
        '`lg` should be `log` — there is no tool called `lg` in the console.',
        'There should be no semicolon.',
        'Dogs cannot be walked in JavaScript.'
      ],
      answer: 1,
      solutionCode: `console.log("Walk the dog");`,
      output: 'Walk the dog',
      hints: ['Read the message: which name is "not a function"?'],
      solution: 'The tool is called `log`, not `lg`. `console` exists, but `console.lg` does not, so JavaScript cannot run it. Fixed: `console.log("Walk the dog");`.'
    },
    {
      id: 'p6', type: 'fill',
      q: 'Fill in the blank with the correctly spelled command so the program shows `Case closed!`.',
      code: `___("Case closed!");`,
      blanks: [['console.log']],
      output: 'Case closed!',
      hints: ['Two words joined by a dot, all lowercase.'],
      solution: '`console.log("Case closed!");` — spelled exactly right, all in lowercase.'
    },
    {
      id: 'p7', type: 'open',
      q: 'Describe the bug detective\'s routine in your own words. What do you do, step by step, when you see an error message?',
      hints: ['Start with how you should feel.', 'What three clues are in every error message?'],
      solution: 'A good answer includes: (1) stay calm — errors are normal clues; (2) read the **error type**; (3) read the **message** to see what JavaScript is complaining about; (4) go to the **line number** and look closely at that line and the one above; (5) check spelling, capitals, quotes, brackets and commas; (6) fix **one** thing and run again; (7) if still stuck, explain the code out loud line by line or ask for help.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'You run your code and see red error text. What is the **best** first thing to do?',
      options: ['Delete all your code and start again', 'Read the error message calmly', 'Close the browser', 'Press Run again and hope'],
      answer: 1,
      hints: ['What does a detective do with clues?'],
      solution: '**Read the error message calmly.** It tells you the type of problem and the line it is on — usually that is most of the answer.'
    },
    {
      id: 'p9', type: 'error', track: 'explorer',
      q: 'This line gives `ReferenceError: Console is not defined`. What is wrong?',
      code: `Console.log("Feed the cat");`,
      options: [
        '`Console` should start with a small letter: `console`.',
        'The word "cat" needs a capital letter.',
        'There are too many brackets.',
        'You cannot feed a cat in the console.'
      ],
      answer: 0,
      solutionCode: `console.log("Feed the cat");`,
      output: 'Feed the cat',
      hints: ['JavaScript is case-sensitive. Look at the very first letter.'],
      solution: 'JavaScript is case-sensitive, so `Console` and `console` are different names. Only the lowercase `console` exists. Fixed: `console.log("Feed the cat");`.'
    },
    {
      id: 'p10', type: 'mcq', track: 'challenger',
      q: 'What appears in the console when this program runs?',
      code: `console.log("Line 1");
console.log("Line 2");
consol.log("Line 3");
console.log("Line 4");`,
      options: [
        'Only an error — nothing else',
        'Line 1, Line 2, Line 3, Line 4',
        'Line 1, Line 2, then a ReferenceError (Line 4 never appears)',
        'Line 1, Line 2, Line 4, then a ReferenceError'
      ],
      answer: 2,
      hints: ['Is this a grammar problem or an unknown name?', 'Does the program carry on after an error like this?'],
      solution: 'Line 3 has an unknown name (`consol`), which is a **ReferenceError**, found only when JavaScript reaches that line. So lines 1 and 2 run, then the error appears and the program stops. Line 4 never runs.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Explain **why** a `SyntaxError` stops the whole program from running, but a `ReferenceError` lets the earlier lines run first.',
      hints: ['Think about the two stages: checking the grammar, then running.'],
      solution: 'JavaScript works in two stages. First it **parses** (reads and grammar-checks) the whole program. A SyntaxError is a grammar problem, so it is found in this first stage — before any line has run — and nothing runs at all. If the grammar is fine, JavaScript then **runs** the statements one by one. A ReferenceError is only discovered when JavaScript actually reaches the line and tries to use the unknown name, so the lines before it have already run.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**The Case of the Broken Birthday Program.** The starter code has **four bugs**. Run it, read each error message, fix **one bug at a time**, and run again until it shows exactly:\n\n`Happy birthday, Zara!`\n`You are now 12`\n`Candles on the cake: 12`\n`Make a wish!`\n`Hooray`',
    starter: 'console.log("Happy birthday, Zara!");\nconsol.log("You are now", 12);\nconsole.log("Candles on the cake:", 6 + 6;\nconsole.lg("Make a wish!");\nconsole.log(Hooray);\n',
    solutionCode: `console.log("Happy birthday, Zara!");
console.log("You are now", 12);
console.log("Candles on the cake:", 6 + 6);
console.log("Make a wish!");
console.log("Hooray");`,
    check: { output: 'Happy birthday, Zara!\nYou are now 12\nCandles on the cake: 12\nMake a wish!\nHooray' },
    hints: [
      'The first error you see is a SyntaxError — even though it is on line 3. JavaScript checks the grammar of the whole program before running anything. Count the brackets on that line.',
      'After that, the errors appear in order from the top: look for a misspelled name, then a misspelled tool after the dot.',
      'The last bug is a ReferenceError about `Hooray`. What does text always need around it?'
    ],
    solution: 'Bug 1 (SyntaxError, line 3): the closing bracket is missing — `6 + 6;` should be `6 + 6);`. It shows up first because grammar is checked before anything runs. Bug 2 (ReferenceError, line 2): `consol` → `console`. Bug 3 (TypeError, line 4): `console.lg` → `console.log`. Bug 4 (ReferenceError, line 5): `Hooray` needs quotes → `"Hooray"`. Fixing one bug at a time and re-running is the detective routine in action: each run gives you the next clue.'
  },
  quiz: [
    {
      q: 'What are the three main clues in an error message?',
      options: ['The colour, the font and the size', 'The error type, the message and the line number', 'The date, the time and the weather', 'Your name, the file name and the browser'],
      answer: 1,
      hint: 'Example: `ReferenceError: consol is not defined` on line 3.',
      explain: 'Every error message gives you the type of error, a message describing it, and where it happened (the line number).'
    },
    {
      q: 'What causes `TypeError: console.lg is not a function`?',
      options: ['A missing quote', 'A missing bracket', 'Misspelling `log` as `lg`', 'Using a number'],
      answer: 2,
      hint: 'Look at what comes after the dot.',
      explain: '`console` exists but has no tool called `lg`, so JavaScript cannot run it. Spell it `log`.'
    },
    {
      q: 'Which error does `console.log(Hello);` cause?',
      options: ['ReferenceError: Hello is not defined', 'SyntaxError: missing quote', 'TypeError: Hello is not a function', 'No error — it shows Hello'],
      answer: 0,
      hint: 'Without quotes, JavaScript treats `Hello` as a name.',
      explain: 'Without quotes, `Hello` is treated as a name JavaScript should know. It does not, so you get a ReferenceError.'
    },
    {
      q: 'A program has a SyntaxError on its last line. How many lines run?',
      options: ['All of them except the last', 'Only the first one', 'All of them', 'None'],
      answer: 3,
      hint: 'When does JavaScript check grammar?',
      explain: 'JavaScript checks the grammar of the whole program before running anything, so a SyntaxError anywhere means nothing runs.'
    },
    {
      q: 'What should you do after fixing one bug?',
      options: ['Run the code again to check for the next clue', 'Fix everything else without running', 'Delete the error message', 'Start a new program'],
      answer: 0,
      hint: 'One change, then test.',
      explain: 'Run again after each fix. Either it works, or you get a new clue that leads you to the next bug.'
    }
  ],
  flashcards: [
    { front: 'What is a SyntaxError?', back: 'A grammar mistake (missing quote, bracket or comma). JavaScript cannot read the code, so nothing runs.' },
    { front: 'What does `consol is not defined` mean?', back: 'A ReferenceError: JavaScript does not know the name `consol`. Fix the spelling to `console`.' },
    { front: 'What does `console.lg is not a function` mean?', back: 'A TypeError: there is no tool called `lg`. Spell it `log`.' },
    { front: 'What happens to the lines after a ReferenceError?', back: 'They do not run. The lines before it run, then the program stops.' },
    { front: 'What are the steps of the detective routine?', back: 'Stay calm, read the type and message, go to the line (and the one above), check the usual suspects, fix one thing, run again.' }
  ],
  summary: [
    'Errors are **normal** and **useful** — they are clues that tell you what went wrong and where.',
    'Every error message has a **type**, a **message** and a **line number**.',
    '**SyntaxError** = broken grammar (missing quote or bracket) — **nothing** runs.',
    '**ReferenceError** = unknown name (`consol`, or text without quotes). **TypeError** = something used the wrong way (`console.lg`). The lines before them run, then the program stops.',
    'Debug like a detective: read the clues, go to the line, fix **one** thing, run again.'
  ]
});
