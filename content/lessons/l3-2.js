JSA.lesson({
  id: 'l3-2',
  title: 'if Statements',
  objectives: [
    'Write an `if` statement that runs code only when a condition is true.',
    'Explain what a condition is and where it goes (inside round brackets).',
    'Use curly braces `{ }` to group the code that belongs to the `if`, and indent it neatly.',
    'Follow an `if` statement on a flowchart and predict when its code will run.'
  ],
  explanation: [
    'Until now, every program you have written ran **every line, from top to bottom**, every single time. Real programs are smarter: they skip some lines depending on what is happening. A game only shows "Game over" when your health reaches 0. A phone only warns you when the battery is low.',
    'The **`if` statement** lets your program **make a decision**. It says: "**If** this is true, run this code. If not, skip it."',
    'The question goes inside **round brackets** `( )` straight after the word `if`. It is called the **condition**, and it is usually a comparison like `battery < 20`, exactly what you learned last lesson. A condition always works out to `true` or `false`.',
    'The code to run goes inside **curly braces** `{ }`. Everything between `{` and `}` is called a **code block**. If the condition is `true`, JavaScript runs the whole block. If it is `false`, JavaScript jumps straight past the closing `}` and carries on with the rest of the program.',
    'We **indent** the code inside the braces, which means moving it 2 spaces to the right. JavaScript does not need it, but humans do: indenting shows at a glance which lines belong to the `if`.',
    'Lines *after* the closing `}` are not part of the `if`, so they always run, whatever the condition was.',
    'A handy habit: put your "pretend input" in a variable at the very top of the program, like `let battery = 15;`. Then you can **change that one value and run again** to test what your program does in different situations.'
  ],
  keyTerms: [
    { term: 'if statement', meaning: 'Code that runs a block of instructions **only** when its condition is true.' },
    { term: 'condition', meaning: 'The question inside the round brackets of an `if`. It works out to `true` or `false`.' },
    { term: 'code block', meaning: 'A group of lines wrapped in curly braces `{ }` that belong together.' },
    { term: 'curly braces', meaning: 'The `{` and `}` symbols. They mark where a code block starts and ends.' },
    { term: 'indentation', meaning: 'Spaces at the start of a line (we use 2) that show the line is inside a block.' }
  ],
  realLife: {
    emoji: '📱',
    title: 'Your phone\'s low-battery warning',
    text: 'Your phone checks its battery all the time. **If** the battery drops below 20%, it pops up a warning and turns on power-saving mode. If the battery is fine, nothing happens and you just carry on watching your video. The phone is running a tiny `if` statement: the condition is "is the battery below 20?", and the warning is the code block.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'An if is a fork in the road: the yes path runs the code block, the no path skips it. Both paths meet up again afterwards.',
      nodes: [
        { kind: 'start', text: 'Start' },
        { kind: 'process', text: 'let battery = 15;' },
        { kind: 'decision', text: 'Is battery < 20?', yes: 'Run the code block', no: 'Skip the code block' },
        { kind: 'io', text: 'Print "Low battery! Plug in your charger."' },
        { kind: 'process', text: 'Carry on with the rest of the program' },
        { kind: 'end', text: 'End' }
      ]
    },
    {
      type: 'steps',
      caption: 'The parts of an if statement',
      items: [
        { title: 'if', text: 'The **keyword** that starts a decision.' },
        { title: '(battery < 20)', text: 'The **condition** in round brackets: a question that is `true` or `false`.' },
        { title: '{', text: 'Opens the code block.' },
        { title: 'console.log("Low battery!");', text: 'The code that runs **only** when the condition is `true`. It is indented 2 spaces.' },
        { title: '}', text: 'Closes the code block. Code after this always runs.' }
      ]
    }
  ],
  syntax: {
    code: 'if (condition) {\n  // code here runs only when the condition is true\n}',
    notes: [
      'The condition goes in round brackets `( )` and must work out to `true` or `false`.',
      'The code to run goes between curly braces `{ }`.',
      'Indent the code inside the braces by 2 spaces so it is easy to see what belongs to the `if`.',
      'There is **no semicolon** after `if (condition)` and none after the closing `}`.'
    ]
  },
  example: {
    title: 'Low battery warning',
    code: `let battery = 15; // change this to 100 or 50 and run again!
let isCharging = false;

console.log("Battery level: " + battery + "%");

if (battery < 20) {
  console.log("Low battery! Plug in your charger.");
  console.log("Turning on power-saving mode...");
}

if (battery === 100) {
  console.log("Fully charged. Unplug me!");
}

if (isCharging === false) {
  console.log("Not charging right now.");
}

console.log("Back to your video!");`,
    output: `Battery level: 15%
Low battery! Plug in your charger.
Turning on power-saving mode...
Not charging right now.
Back to your video!`
  },
  lineByLine: [
    { code: 'let battery = 15;', explain: 'Our pretend input. A real phone would measure this; we just set it. Change it and run again to test other situations.' },
    { code: 'console.log("Battery level: " + battery + "%");', explain: 'This line is not inside any `if`, so it **always** runs. It joins the text and the number with `+`.' },
    { code: 'if (battery < 20) {', explain: 'The decision. JavaScript works out `15 < 20`, which is `true`, so it goes **into** the block.' },
    { code: '  console.log("Low battery! Plug in your charger.");', explain: 'Inside the block (look at the indent). It runs because the condition was true. The next line in the block runs too: a block can hold as many lines as you like.' },
    { code: 'if (battery === 100) {', explain: 'A second, separate decision. `15 === 100` is `false`, so JavaScript skips everything up to the matching `}`.' },
    { code: 'if (isCharging === false) {', explain: '`isCharging` holds `false`, so `false === false` is `true`, and "Not charging right now." is printed.' },
    { code: 'console.log("Back to your video!");', explain: 'After all the `if` blocks, outside every brace. It runs whatever the battery level is.' }
  ],
  mistakes: [
    {
      title: 'A semicolon after the condition',
      wrong: `let battery = 90;
if (battery < 20); {
  console.log("Low battery!");
}`,
      right: `let battery = 90;
if (battery < 20) {
  console.log("Low battery!");
}`,
      why: 'The `;` ends the `if` straight away, so it becomes "if the battery is low, do nothing". The block in `{ }` is then just ordinary code that **always** runs, so the warning appears even at 90%. Never put a semicolon between `)` and `{`.'
    },
    {
      title: 'Using = instead of === in the condition',
      wrong: `let battery = 50;
if (battery = 100) {
  console.log("Fully charged!");
}`,
      right: `let battery = 50;
if (battery === 100) {
  console.log("Fully charged!");
}`,
      why: 'One `=` **puts** 100 into `battery` (destroying the real value!) instead of asking a question. JavaScript then treats 100 as a "yes", so the message always prints. You will learn exactly why in lesson 3.8. Inside a condition you almost always want `===`.'
    },
    {
      title: 'Leaving out the curly braces',
      wrong: `let battery = 50;
if (battery < 20)
  console.log("Low battery!");
  console.log("Power-saving mode on.");`,
      right: `let battery = 50;
if (battery < 20) {
  console.log("Low battery!");
  console.log("Power-saving mode on.");
}`,
      why: 'Without braces, only the **first** line after the `if` belongs to it. The second line always runs, even though the indentation makes it *look* like it is inside. Indentation is for humans; braces are what JavaScript actually reads. Always use braces.'
    },
    {
      title: 'Forgetting the round brackets',
      wrong: `let battery = 10;
if battery < 20 {
  console.log("Low battery!");
}`,
      right: `let battery = 10;
if (battery < 20) {
  console.log("Low battery!");
}`,
      why: 'The condition **must** be inside round brackets. Without them, JavaScript cannot tell where the question ends, and you get a syntax error such as *"Unexpected identifier"*.'
    }
  ],
  teacher: {
    overview: 'Programs stop being a straight line and start having **forks in the road**. The aha moment: the code inside `{ }` only runs *sometimes*, and the student decides when by choosing the condition. Use the variable at the top as a pretend input: change it, run again, and watch different lines appear. Keep `else` for next lesson; today an `if` either runs its block or skips it.',
    script: [
      'Unplugged warm-up: play "Simon says" with one rule: "**If** I touch my nose, you clap." Touch your nose sometimes and your ear other times. Say: "You just ran an if statement! The condition was *is the teacher touching their nose?* and the code block was *clap*."',
      'Draw the flowchart from the visual on paper. Trace it with your finger twice: once with `battery = 15` and once with `battery = 80`. Ask: "Which path did we take each time?"',
      'Write the syntax on paper and label the parts: keyword, condition in round brackets, code block in curly braces. Say: "Round brackets hold the question. Curly braces hold the action."',
      'Open the example. Ask: "Which lines will print?" Let them predict on paper, then run it.',
      'Change `battery` to 100, then to 50. Each time, predict first, then run. Ask why "Back to your video!" always appears. (It is outside every `if`.)',
      'Show the semicolon mistake. Let them puzzle over why the warning shows at 90%. Then reveal the sneaky `;` and explain what it does.',
      'Practice questions for 10–15 minutes, then the mini quiz. Finish by asking each student to invent a real-life if, such as "If it is my birthday, eat cake".'
    ],
    questionsToAsk: [
      'What goes inside the round brackets? (The condition: a question that is true or false.)',
      'What happens to the code in `{ }` if the condition is false? (It is skipped completely.)',
      'Does a line after the closing `}` depend on the condition? (No, it always runs.)',
      'If `battery` is 20, does `if (battery < 20)` run its block? (No: 20 is not less than 20.)'
    ],
    watchFor: [
      'Putting a semicolon after `if (...)`.',
      'Thinking indentation alone decides what is inside the `if`. It is the braces that matter.',
      'Boundary confusion: `< 20` versus `<= 20` when the value is exactly 20.',
      'Using `=` instead of `===` inside the condition.'
    ],
    explorerTips: 'Stay with one `if` and one variable for a good while. Act out the flowchart: draw a path on paper with a fork, and let the student walk a counter along it, only "doing the action" when the decision says yes. Let them change the value many times; repetition builds confidence.',
    challengerTips: 'Ask them to write three separate `if` statements that check different things about the same variable, then predict which combination prints for several values. Show that a boolean variable can be the condition on its own: `if (isCharging) { ... }`. Ask: "What is the smallest change that makes the warning appear at exactly 20%?" (`<=`.)'
  },
  explorer: {
    analogy: 'Imagine the **automatic doors** at a supermarket. They only open **if** someone is standing in front of them.\n\n- The sensor asks a question: "Is someone there?" That is the **condition**.\n- Yes → the doors open. That is the **code block** running.\n- No → the doors stay shut, and nothing happens.\n\nEither way, the shop carries on as normal afterwards, just like the lines after the closing `}`.'
  },
  challenger: {
    deeper: 'Any expression that works out to a boolean can be the condition, including a boolean variable on its own. `if (isCharging) { ... }` means the same as `if (isCharging === true) { ... }`, but it is shorter and reads like English. You can also store a comparison in a well-named variable first, which makes bigger programs much easier to read: `let isLow = battery < 20;` then `if (isLow) { ... }`. Each `if` is checked **independently**: if you write three `if` statements in a row, JavaScript checks all three, so none, one, two or all three blocks might run.',
    code: `let battery = 8;
let isLow = battery < 20;
let isCritical = battery < 10;

if (isLow) {
  console.log("Battery is low.");
}
if (isCritical) {
  console.log("Battery is critical!");
}
if (battery > 50) {
  console.log("Plenty of power.");
}
console.log("Checks done.");`,
    output: `Battery is low.
Battery is critical!
Checks done.`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line correctly starts an `if` statement?',
      options: ['if battery < 20 {', 'if (battery < 20); {', 'if (battery < 20) {', 'if {battery < 20} ('],
      answer: 2,
      hints: ['The condition goes inside one kind of bracket, the code block inside another.', 'Watch out for sneaky semicolons.'],
      solution: '`if (battery < 20) {`: the condition in round brackets, then the curly brace that opens the block. No semicolon in between.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `let score = 40;
if (score > 50) {
  console.log("Level up!");
}
console.log("Keep playing.");`,
      answer: 'Keep playing.',
      hints: ['Is 40 bigger than 50?', 'Which line is outside the braces?'],
      solution: '`40 > 50` is false, so the block is skipped and "Level up!" is never printed. The last line is outside the `if`, so it always runs: **Keep playing.**'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: the code inside the `{ }` of an `if` runs even when the condition is false.',
      answer: false,
      hints: ['Think about the supermarket doors when nobody is there.'],
      solution: '**False.** When the condition is false, JavaScript skips the whole block and continues after the closing `}`.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks so the program prints `Time for bed!` when `hour` is 21 or later.',
      code: `let hour = 21;
___ (hour >= 21) ___
  console.log("Time for bed!");
}`,
      blanks: [['if'], ['{']],
      output: 'Time for bed!',
      hints: ['Which keyword starts a decision?', 'What symbol opens a code block? Look at the last line for a clue.'],
      solution: '`if (hour >= 21) {` starts the decision and opens the block. `21 >= 21` is true, so it prints **Time for bed!**'
    },
    {
      id: 'p5', type: 'error',
      q: 'There are 8 slices of pizza left, but this program still says "Order more pizza!". What is wrong?',
      code: `let pizzaSlices = 8;
if (pizzaSlices < 3); {
  console.log("Order more pizza!");
}
console.log("Slices left: " + pizzaSlices);`,
      options: [
        '8 is less than 3.',
        'Variables cannot be used inside a condition.',
        '`console.log` is not allowed inside braces.',
        'There is a semicolon after the condition, so the `if` ends there and the block always runs.'
      ],
      answer: 3,
      solutionCode: `let pizzaSlices = 8;
if (pizzaSlices < 3) {
  console.log("Order more pizza!");
}
console.log("Slices left: " + pizzaSlices);`,
      output: 'Slices left: 8',
      hints: ['Look very carefully at the end of the `if` line.', 'What does a semicolon do to a statement?'],
      solution: 'The `;` after `(pizzaSlices < 3)` finishes the `if` with an empty action, so the `{ }` block is just normal code that always runs. Remove the semicolon and the warning only appears when there are fewer than 3 slices. The fixed code prints only **Slices left: 8**.'
    },
    {
      id: 'p6', type: 'code',
      q: 'A rocket has `fuel` of 30. Write an `if` statement that prints `Refuel before launch!` when fuel is **below 50**. After the `if`, always print `Checks complete.`',
      starter: `let fuel = 30;

// Write your if statement here

`,
      solutionCode: `let fuel = 30;

if (fuel < 50) {
  console.log("Refuel before launch!");
}

console.log("Checks complete.");`,
      check: { output: 'Refuel before launch!\nChecks complete.' },
      hints: ['"Below 50" means "less than 50".', 'The last message must be **outside** the braces so it always prints.'],
      solution: '`if (fuel < 50) { ... }` runs the warning because 30 is less than 50. `console.log("Checks complete.");` goes after the closing `}` so it runs no matter what. Try changing `fuel` to 80: only "Checks complete." should appear.'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let cookies = 0;
if (cookies === 0) {
  console.log("The jar is empty!");
}`,
      options: ['The jar is empty!', 'Nothing is printed', 'cookies', '0'],
      answer: 0,
      hints: ['Is `cookies` exactly 0?'],
      solution: '`cookies === 0` is true, so the block runs and prints **The jar is empty!**'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'You finished a level with 3 stars. Write an `if` statement that prints `Perfect level!` when `stars` is exactly 3.',
      starter: `let stars = 3;

// Your if statement goes here
`,
      solutionCode: `let stars = 3;

if (stars === 3) {
  console.log("Perfect level!");
}`,
      check: { output: 'Perfect level!' },
      hints: ['Start with `if (` and put your question inside the brackets.', '"Exactly 3" uses three equals signs: `stars === 3`.'],
      solution: '`if (stars === 3) { console.log("Perfect level!"); }`. The condition is true, so the message prints. Change `stars` to 2 and nothing will print.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'Three separate `if` statements. Trace each one carefully. What is printed?',
      code: `let speed = 30;
if (speed > 30) {
  console.log("Too fast!");
}
if (speed >= 30) {
  console.log("At the limit.");
}
if (speed !== 20) {
  console.log("Not 20.");
}
console.log("Done");`,
      answer: 'At the limit.\nNot 20.\nDone',
      hints: ['Each `if` is checked on its own. One being true does not stop the others.', '30 is not *more* than 30, but it is "30 or more".'],
      solution: '`30 > 30` is false (skipped). `30 >= 30` is true (**At the limit.**). `30 !== 20` is true (**Not 20.**). The last line always runs (**Done**).'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'A friend says: "I indented my second line, so it is inside the `if`." Their code has no curly braces. Explain what really decides which lines belong to an `if`, and why indentation still matters.',
      hints: ['Does JavaScript read spaces at the start of a line?', 'Who is indentation really for?'],
      solution: 'The **curly braces** decide. Without braces, only the single statement straight after `if (...)` belongs to it; any following lines always run, however far they are indented. JavaScript ignores the spaces. Indentation still matters because it is for **humans**: it lets you see the structure at a glance. The safe habit is to always use braces *and* indent the code inside them, so what you see matches what JavaScript does.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Phone status report.** Start with `let battery = 12;` and `let storageUsed = 95;` (both are percentages). Using **separate** `if` statements, print:\n- `Low battery` if battery is below 20\n- `Storage almost full` if storage used is 90 or more\n- `Battery healthy` if battery is 50 or more\n- and **always** finish with `Status check complete`\n\nThen test your program by changing the values and running it again.',
    starter: `let battery = 12;
let storageUsed = 95;

// Your checks go here
`,
    solutionCode: `let battery = 12;
let storageUsed = 95;

if (battery < 20) {
  console.log("Low battery");
}

if (storageUsed >= 90) {
  console.log("Storage almost full");
}

if (battery >= 50) {
  console.log("Battery healthy");
}

console.log("Status check complete");`,
    check: { output: 'Low battery\nStorage almost full\nStatus check complete' },
    hints: [
      'You need three separate `if` statements, one for each check.',
      'Which operator means "90 or more"? And which means "below 20"?',
      'The final message does not depend on anything. Should it be inside or outside the braces?'
    ],
    solution: 'Three independent `if` statements: `battery < 20` is true (prints **Low battery**), `storageUsed >= 90` is true (prints **Storage almost full**), `battery >= 50` is false (skipped). The last `console.log` is outside every block, so **Status check complete** always prints. Try `battery = 80` and `storageUsed = 40`: you should see "Battery healthy" and the final line.'
  },
  quiz: [
    {
      q: 'What goes inside the round brackets after `if`?',
      options: ['The code to run', 'A condition that is true or false', 'Only a variable name', 'A semicolon'],
      answer: 1,
      hint: 'It is the question the `if` asks.',
      explain: 'The round brackets hold the condition, a question that works out to `true` or `false`.'
    },
    {
      q: 'What does this print?',
      code: 'let coins = 5;\nif (coins > 10) {\n  console.log("Rich!");\n}\nconsole.log("Shop open");',
      options: ['Only "Shop open"', '"Rich!" then "Shop open"', 'Only "Rich!"', 'Nothing at all'],
      answer: 0,
      hint: 'Is 5 bigger than 10? And which line is outside the braces?',
      explain: '`5 > 10` is false, so "Rich!" is skipped. "Shop open" is outside the `if`, so it always prints.'
    },
    {
      q: 'Where do you put the code that should run when the condition is true?',
      options: ['Inside round brackets ( )', 'Inside square brackets [ ]', 'After a semicolon', 'Inside curly braces { }'],
      answer: 3,
      hint: 'They are the curly ones.',
      explain: 'The code block goes inside curly braces `{ }`, straight after the condition.'
    },
    {
      q: 'What is wrong with `if (age > 12); { ... }`?',
      options: ['Nothing, it is fine', 'The condition needs quotes', 'The semicolon ends the if, so the block always runs', 'age must be written in capitals'],
      answer: 2,
      hint: 'Look at what comes straight after the round bracket.',
      explain: 'The semicolon finishes the `if` with an empty action, so the block in braces is ordinary code that always runs.'
    },
    {
      q: 'If `battery` is 20, does `if (battery < 20)` run its block?',
      options: ['Yes, because 20 is less than 20', 'No, because 20 is not less than 20', 'It causes an error', 'Yes, because < includes 20'],
      answer: 1,
      hint: 'Is 20 *smaller* than 20?',
      explain: '`20 < 20` is false. To include 20 you would need `<=`.'
    }
  ],
  flashcards: [
    { front: 'What does an `if` statement do?', back: 'Runs a block of code only when its condition is true.' },
    { front: 'Where does the condition go?', back: 'Inside round brackets straight after `if`: `if (battery < 20)`.' },
    { front: 'Where does the code to run go?', back: 'Inside curly braces `{ }`, indented by 2 spaces.' },
    { front: 'What happens when the condition is false?', back: 'The whole block is skipped and the program carries on after the `}`.' },
    { front: 'Should there be a semicolon after `if (...)`?', back: 'No! A semicolon there ends the `if` and the block always runs.' }
  ],
  summary: [
    'An `if` statement lets a program make a decision: run some code **only** when a condition is true.',
    'The condition goes in round brackets `( )`; the code block goes in curly braces `{ }`.',
    'If the condition is false, the block is skipped. Code after the closing `}` always runs.',
    'Indent code inside blocks by 2 spaces so humans can see the structure. Braces are what JavaScript reads.',
    'Never put a semicolon after `if (...)`, and use `===` (not `=`) inside conditions.'
  ]
});
