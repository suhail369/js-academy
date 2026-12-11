JSA.lesson({
  id: 'l3-3',
  title: 'else Statements',
  objectives: [
    'Add an `else` block to give an `if` statement a "plan B".',
    'Explain that exactly one of the two blocks runs: never both, never neither.',
    'Use a boolean variable on its own as a condition, like `if (isRaining)`.',
    'Test an if/else with different values, especially the boundary value.'
  ],
  explanation: [
    'Last lesson, an `if` either ran its code or did nothing. But often we want something to happen **either way**. If it is cold, wear a coat. *Otherwise*, wear a T-shirt. You would not want the program to say nothing at all!',
    '`else` means **"otherwise"**. It comes straight after the closing `}` of an `if` and has its own code block in curly braces.',
    'An if/else is a fork in the road with exactly **two** paths, called **branches**. If the condition is `true`, JavaScript runs the `if` block and skips the `else` block. If the condition is `false`, it skips the `if` block and runs the `else` block.',
    'This gives you a very useful promise: **exactly one** of the two blocks runs. Never both. Never neither. That is why if/else is perfect for two-way choices: pass or fail, day or night, coat or T-shirt.',
    '`else` never has a condition of its own. It does not need one: it simply catches **every** case the `if` did not.',
    'A shortcut: when a variable already holds `true` or `false`, you can use it as the condition on its own. `if (isRaining)` means exactly the same as `if (isRaining === true)`, but it is shorter and reads like English: "if raining…"',
    'When you test an if/else, always try the **boundary value**: the exact number where the answer flips. With `temperature < 15`, test 14 *and* 15. Lots of bugs hide right on the boundary.'
  ],
  keyTerms: [
    { term: 'else', meaning: 'The "otherwise" part of a decision. Its block runs only when the `if` condition is false.' },
    { term: 'branch', meaning: 'One of the possible paths a program can take at a decision. An if/else has two branches.' },
    { term: 'boundary value', meaning: 'The exact value where a condition switches from true to false, like 15 in `temperature < 15`. Always test it!' },
    { term: 'trace', meaning: 'To follow a program line by line, writing down what happens, to work out what it will print.' }
  ],
  realLife: {
    emoji: '🧥',
    title: 'Getting dressed in the morning',
    text: 'Every morning you look out of the window and decide: **if** it is cold, wear your coat; **otherwise**, a hoodie is fine. You never wear both, and you never leave the house wearing neither. You always pick **exactly one**. Then, whichever you chose, you grab your bag and go to school. That is an if/else, followed by code that always runs.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'Two branches. The program always takes exactly one of them, then the paths join up again.',
      nodes: [
        { kind: 'start', text: 'Start' },
        { kind: 'process', text: 'let temperature = 12;' },
        { kind: 'decision', text: 'Is temperature < 15?', yes: 'if block: "Wear a warm coat."', no: 'else block: "A T-shirt is fine."' },
        { kind: 'io', text: 'Print "Have a great day!"' },
        { kind: 'end', text: 'End' }
      ]
    },
    {
      type: 'table',
      caption: 'Tracing the coat decision for different temperatures. Look closely at 15, the boundary value.',
      headers: ['temperature', 'temperature < 15', 'Block that runs', 'Printed'],
      rows: [
        ['5', 'true', 'if', 'Wear a warm coat.'],
        ['14', 'true', 'if', 'Wear a warm coat.'],
        ['15', 'false', 'else', 'A T-shirt is fine.'],
        ['28', 'false', 'else', 'A T-shirt is fine.']
      ]
    }
  ],
  syntax: {
    code: 'if (condition) {\n  // runs when the condition is true\n} else {\n  // runs when the condition is false\n}',
    notes: [
      '`else` goes straight after the closing `}` of the `if` block: `} else {`.',
      '`else` has **no condition** and no round brackets.',
      'Exactly one of the two blocks runs: never both, never neither.',
      'An `else` cannot live on its own. It must belong to an `if`.'
    ]
  },
  example: {
    title: 'What should I wear today?',
    code: `let temperature = 12; // change me and run again!
let isRaining = true;   // try false too

console.log("Today it is " + temperature + " degrees.");

if (temperature < 15) {
  console.log("Wear a warm coat.");
} else {
  console.log("A T-shirt is fine.");
}

if (isRaining) {
  console.log("Take an umbrella!");
} else {
  console.log("Leave the umbrella at home.");
}

console.log("Have a great day!");`,
    output: `Today it is 12 degrees.
Wear a warm coat.
Take an umbrella!
Have a great day!`
  },
  lineByLine: [
    { code: 'let temperature = 12;', explain: 'Our pretend weather report. Change it and run again to see the other branch.' },
    { code: 'if (temperature < 15) {', explain: '`12 < 15` is true, so JavaScript takes the **if** branch.' },
    { code: '  console.log("Wear a warm coat.");', explain: 'This runs because the condition was true.' },
    { code: '} else {', explain: 'Because the `if` branch ran, the whole `else` block is skipped. If the temperature had been 15 or more, only this block would have run.' },
    { code: 'if (isRaining) {', explain: 'A boolean variable used as the condition on its own. `isRaining` holds `true`, so this is the same as `if (true)` and the umbrella message prints.' },
    { code: '  console.log("Leave the umbrella at home.");', explain: 'Skipped this time. It would only run if `isRaining` were `false`.' },
    { code: 'console.log("Have a great day!");', explain: 'Outside both if/else statements, so it always runs.' }
  ],
  mistakes: [
    {
      title: 'Giving else a condition',
      wrong: `if (temperature < 15) {
  console.log("Wear a coat.");
} else (temperature >= 15) {
  console.log("T-shirt time.");
}`,
      right: `if (temperature < 15) {
  console.log("Wear a coat.");
} else {
  console.log("T-shirt time.");
}`,
      why: '`else` never takes a condition. It automatically covers every case the `if` did not, so writing one is a syntax error (*"Unexpected token \'{\'"*). If you really need a second condition, you will learn `else if` in the next lesson.'
    },
    {
      title: 'Putting code between the } and the else',
      wrong: `if (temperature < 15) {
  console.log("Wear a coat.");
}
console.log("Checking...");
else {
  console.log("T-shirt time.");
}`,
      right: `console.log("Checking...");
if (temperature < 15) {
  console.log("Wear a coat.");
} else {
  console.log("T-shirt time.");
}`,
      why: 'The `else` must come **immediately** after the `}` of its `if`. Any line in between breaks the connection, and JavaScript complains: *"Unexpected token \'else\'"*.'
    },
    {
      title: 'Two separate ifs that leave a gap',
      wrong: `let temperature = 15;
if (temperature < 15) {
  console.log("Wear a coat.");
}
if (temperature > 15) {
  console.log("T-shirt time.");
}`,
      right: `let temperature = 15;
if (temperature < 15) {
  console.log("Wear a coat.");
} else {
  console.log("T-shirt time.");
}`,
      why: 'At exactly 15, *neither* condition is true, so the first version prints **nothing**. This is a boundary bug. With `else`, every value that is not caught by the `if` is caught by the `else`, so there is no gap.'
    },
    {
      title: 'A semicolon after else',
      wrong: `let temperature = 25;
if (temperature < 15) {
  console.log("Wear a coat.");
} else; {
  console.log("T-shirt time.");
}`,
      right: `let temperature = 25;
if (temperature < 15) {
  console.log("Wear a coat.");
} else {
  console.log("T-shirt time.");
}`,
      why: 'Just like with `if`, a semicolon after `else` ends it immediately with "do nothing". The block underneath then becomes ordinary code that **always** runs, even on cold days.'
    }
  ],
  teacher: {
    overview: 'The key idea is the **guarantee**: with if/else, exactly one block runs, never both and never neither. An `if` on its own is "maybe do something"; if/else is "definitely do one of these two things". Also introduce the boolean shortcut `if (isRaining)`, and build the habit of testing the boundary value.',
    script: [
      'Unplugged: give each student two cards, "COAT" and "T-SHIRT". Call out temperatures. Rule: "**If** it is below 15, hold up COAT, **else** hold up T-SHIRT." Include 15 exactly and see what they do.',
      'Say: "Last time, if could only do something or nothing. Today, else gives it a plan B."',
      'Draw the two-path flowchart. Point out that both paths meet again at the bottom, so "Have a great day!" always happens.',
      'Open the example. Change `temperature` to 20, then 15, then -3. Predict each time before running. Fill in the trace table from the visual together.',
      'Show `if (isRaining)` and explain it is a shortcut for `if (isRaining === true)`. Flip `isRaining` to `false` and run again.',
      'Show the "two separate ifs" mistake with `temperature = 15`: nothing prints! Ask them why. Fix it with `else`.',
      'Practice questions, then the mini quiz. Ask each student to describe one real decision from their day as an if/else.'
    ],
    questionsToAsk: [
      'Can both the if block and the else block run at the same time? (No, exactly one runs.)',
      'Why does else have no condition? (It catches everything the if did not.)',
      'With `if (temperature < 15)`, which block runs when temperature is exactly 15? (The else block.)',
      'What does `if (isRaining)` mean? (The same as `if (isRaining === true)`.)'
    ],
    watchFor: [
      'Adding a condition to `else`.',
      'Not testing the boundary value (15 in the example).',
      'Thinking the else block runs "as well" after the if block.',
      'Writing lines between `}` and `else`.'
    ],
    explorerTips: 'Use the two cards a lot: physically holding up exactly one card makes the "exactly one" rule concrete. Keep to one if/else at a time, and always fill in a small trace table (value → true/false → which card). Let them choose their own two-way decision (e.g. "if it is the weekend, lie-in, else alarm clock").',
    challengerTips: 'Show that a condition can be flipped by swapping the blocks: `if (t < 15) {A} else {B}` behaves like `if (t >= 15) {B} else {A}`. Ask why the opposite of `<` is `>=` and not `>`. Introduce the pattern of setting a variable inside if/else and printing it once afterwards. Then try the odd/even challenger task using `%`.'
  },
  explorer: {
    analogy: 'Picture a **railway junction**. The track splits into two. A switch decides which way the train goes.\n\n- The switch is the **condition**.\n- Switch set to "yes" → the train goes down the **if** track.\n- Switch set to "no" → the train goes down the **else** track.\n\nThe train can never go down both tracks, and it can never just stop at the junction. It always takes **exactly one** track, and later both tracks join up again.'
  },
  challenger: {
    deeper: 'You can **flip** a condition and swap the two blocks, and the program still behaves the same: `if (temperature < 15) {A} else {B}` is identical to `if (temperature >= 15) {B} else {A}`. Notice the opposite of `<` is `>=`, not `>`, because the boundary value has to land somewhere. Decisions do not have to print straight away. A very common pattern is to create a variable first, let the if/else choose its value, then use it once afterwards. This keeps *deciding* separate from *displaying*.',
    code: `let temperature = 15;
let outfit = "";

if (temperature >= 15) {
  outfit = "T-shirt and shorts";
} else {
  outfit = "jumper and jeans";
}

console.log("Today's outfit: " + outfit);`,
    output: `Today's outfit: T-shirt and shorts`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'When does the `else` block run?',
      options: ['When the if condition is true', 'Always, after the if block', 'When the if condition is false', 'Never, else is just a comment'],
      answer: 2,
      hints: ['`else` means "otherwise".'],
      solution: 'The `else` block runs **only when the if condition is false**. When the condition is true, the if block runs instead and the else block is skipped.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `let sunHours = 2;
if (sunHours > 6) {
  console.log("Sun cream on!");
} else {
  console.log("Sun cream can wait.");
}`,
      answer: 'Sun cream can wait.',
      hints: ['Is 2 bigger than 6?'],
      solution: '`2 > 6` is false, so the `else` branch runs: **Sun cream can wait.**'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: if the condition is true, an if/else runs the if block **and then** the else block.',
      answer: false,
      hints: ['Remember the railway junction: how many tracks can the train take?'],
      solution: '**False.** Exactly one block runs. When the condition is true, only the if block runs and the else block is skipped.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blank so the program gives a plan B when it is not too windy.',
      code: `let windSpeed = 50;
if (windSpeed > 40) {
  console.log("Too windy for the kite.");
} ___ {
  console.log("Perfect kite weather!");
}`,
      blanks: [['else']],
      output: 'Too windy for the kite.',
      hints: ['Which word means "otherwise"?'],
      solution: '`} else {` adds the plan B. Here `50 > 40` is true, so it prints **Too windy for the kite.** With `windSpeed = 20` it would print "Perfect kite weather!".'
    },
    {
      id: 'p5', type: 'error',
      q: 'This program will not run. What is the bug?',
      code: `let snowCm = 3;
if (snowCm >= 10) {
  console.log("Snow day! School is closed.");
} else (snowCm < 10) {
  console.log("School is open. Wear boots!");
}`,
      options: [
        '`snowCm` must be a string.',
        '`else` cannot have a condition. Remove `(snowCm < 10)`.',
        'You need a semicolon after `else`.',
        '`console.log` cannot print exclamation marks.'
      ],
      answer: 1,
      solutionCode: `let snowCm = 3;
if (snowCm >= 10) {
  console.log("Snow day! School is closed.");
} else {
  console.log("School is open. Wear boots!");
}`,
      output: 'School is open. Wear boots!',
      hints: ['Look at the line with `else`. What is different from the syntax you learned?', 'Does `else` ever need a question?'],
      solution: '`else` catches everything the `if` did not, so it never has a condition. Delete `(snowCm < 10)`. The fixed program prints **School is open. Wear boots!**'
    },
    {
      id: 'p6', type: 'code',
      q: 'The UV index is 7. Write an if/else: if `uvIndex` is **6 or more**, print `Wear sunglasses and a cap.` Otherwise print `No sunglasses needed.`',
      starter: `let uvIndex = 7;

// Your if/else goes here
`,
      solutionCode: `let uvIndex = 7;

if (uvIndex >= 6) {
  console.log("Wear sunglasses and a cap.");
} else {
  console.log("No sunglasses needed.");
}`,
      check: { output: 'Wear sunglasses and a cap.' },
      hints: ['"6 or more" means `>= 6`.', 'Write `} else {` straight after the closing brace of the if block.'],
      solution: '`if (uvIndex >= 6) { ... } else { ... }`. With 7, the if block runs. Test the boundary: with 6 it should still say sunglasses; with 5 it should say "No sunglasses needed."'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let isSunny = false;
if (isSunny) {
  console.log("Sunglasses on!");
} else {
  console.log("Sunglasses stay in the bag.");
}`,
      options: ['Sunglasses on!', 'Sunglasses stay in the bag.', 'Both lines', 'Nothing'],
      answer: 1,
      hints: ['`isSunny` holds `false`. Which branch runs when the condition is false?'],
      solution: '`isSunny` is `false`, so the `else` branch runs: **Sunglasses stay in the bag.**'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'It is 30 degrees. Write an if/else: if `degrees` is **more than 25**, print `Shorts!`, otherwise print `Trousers!`',
      starter: `let degrees = 30;

// if ... else ... goes here
`,
      solutionCode: `let degrees = 30;

if (degrees > 25) {
  console.log("Shorts!");
} else {
  console.log("Trousers!");
}`,
      check: { output: 'Shorts!' },
      hints: ['Start with `if (degrees > 25) {`.', 'After the closing `}`, write `else {` and the other message.'],
      solution: '`30 > 25` is true, so it prints **Shorts!** Change `degrees` to 10 and it prints "Trousers!" instead.'
    },
    {
      id: 'p9', type: 'code', track: 'challenger',
      q: '**Odd or even?** Using the remainder operator `%`, write an if/else that prints `17 is odd` or `17 is even` for `let number = 17;`. Your code should work for any whole number you put in `number`.',
      starter: `let number = 17;

// Hint: an even number has remainder 0 when divided by 2
`,
      solutionCode: `let number = 17;

if (number % 2 === 0) {
  console.log(number + " is even");
} else {
  console.log(number + " is odd");
}`,
      check: { output: '17 is odd' },
      hints: ['`number % 2` gives the remainder after dividing by 2.', 'Even numbers have a remainder of 0. Join the number and the text with `+`.'],
      solution: '`17 % 2` is 1 (17 = 8 × 2 + 1), so `number % 2 === 0` is false and the else branch prints **17 is odd**. Building the message with `number + " is odd"` means it works for any number you try.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Trace this carefully: the first decision changes a variable that the second decision uses. What is printed?',
      code: `let rainMm = 0;
let plan = "park";
if (rainMm > 5) {
  plan = "museum";
} else {
  plan = plan + " and ice cream";
}
if (plan === "park") {
  console.log("Just the park.");
} else {
  console.log("Plan: " + plan);
}`,
      answer: 'Plan: park and ice cream',
      hints: ['`0 > 5` is false, so which branch changes `plan`?', 'After the first if/else, is `plan` still exactly "park"?'],
      solution: 'The first decision takes the else branch, so `plan` becomes "park and ice cream". That is no longer exactly "park", so the second decision also takes its else branch and prints **Plan: park and ice cream**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Packing for a day out.** The starter code gives you `temperature` (22), `isRaining` (false) and `windSpeed` (35). Write **three separate if/else statements**:\n- if temperature is below 15 print `Pack: coat`, otherwise `Pack: sun hat`\n- if it is raining print `Pack: umbrella`, otherwise `Pack: sunglasses`\n- if wind speed is 30 or more print `Bring the kite!`, otherwise `Leave the kite at home.`\n\nFinish with `Ready to go!` which must always print.',
    starter: `let temperature = 22;
let isRaining = false;
let windSpeed = 35;

// Three if/else statements here

`,
    solutionCode: `let temperature = 22;
let isRaining = false;
let windSpeed = 35;

if (temperature < 15) {
  console.log("Pack: coat");
} else {
  console.log("Pack: sun hat");
}

if (isRaining) {
  console.log("Pack: umbrella");
} else {
  console.log("Pack: sunglasses");
}

if (windSpeed >= 30) {
  console.log("Bring the kite!");
} else {
  console.log("Leave the kite at home.");
}

console.log("Ready to go!");`,
    check: { output: 'Pack: sun hat\nPack: sunglasses\nBring the kite!\nReady to go!' },
    hints: [
      'Each if/else is separate, and each one prints exactly one line.',
      '`isRaining` is already a boolean, so you can write `if (isRaining)`.',
      '"30 or more" is `>= 30`. The last line goes outside all the blocks.'
    ],
    solution: 'Each if/else picks exactly one line: 22 is not below 15 (**Pack: sun hat**), it is not raining (**Pack: sunglasses**), 35 is 30 or more (**Bring the kite!**). The final `console.log` is outside every block, so **Ready to go!** always prints. Change the three values and run again to test the other branches.'
  },
  quiz: [
    {
      q: 'What does `else` mean?',
      options: ['Also', 'Otherwise', 'Again', 'Stop'],
      answer: 1,
      hint: 'Think "if it is cold wear a coat, ___ wear a T-shirt".',
      explain: '`else` means "otherwise": its block runs when the if condition is false.'
    },
    {
      q: 'What does this print?',
      code: 'let t = 15;\nif (t < 15) {\n  console.log("Cold");\n} else {\n  console.log("Warm");\n}',
      options: ['Cold', 'Nothing', 'Cold and Warm', 'Warm'],
      answer: 3,
      hint: 'Is 15 *less than* 15?',
      explain: '`15 < 15` is false, so the else branch runs and prints "Warm".'
    },
    {
      q: 'Which line is written correctly?',
      options: ['} else {', '} else (x > 5) {', '} else; {', 'else } {'],
      answer: 0,
      hint: 'else has no condition and no semicolon.',
      explain: '`} else {` closes the if block and opens the else block. else never takes a condition, and a semicolon would break it.'
    },
    {
      q: 'In an if/else, how many of the two blocks run?',
      options: ['Both of them', 'None of them', 'Exactly one', 'It depends on the number of semicolons'],
      answer: 2,
      hint: 'Never both, never neither.',
      explain: 'An if/else always runs exactly one block: the if block when the condition is true, otherwise the else block.'
    },
    {
      q: 'What does this print?',
      code: 'let isWeekend = true;\nif (isWeekend) {\n  console.log("Lie-in!");\n} else {\n  console.log("Alarm at 7");\n}',
      options: ['Alarm at 7', 'Lie-in!', 'isWeekend', 'true'],
      answer: 1,
      hint: '`if (isWeekend)` is the same as `if (isWeekend === true)`.',
      explain: '`isWeekend` is `true`, so the if branch runs and prints "Lie-in!".'
    }
  ],
  flashcards: [
    { front: 'What does `else` do?', back: 'Gives an if statement a plan B: its block runs when the condition is false.' },
    { front: 'How many blocks run in an if/else?', back: 'Exactly one: never both, never neither.' },
    { front: 'Does `else` have a condition?', back: 'No. It catches everything the if did not.' },
    { front: 'What does `if (isRaining)` mean?', back: 'The same as `if (isRaining === true)`.' },
    { front: 'What is a boundary value?', back: 'The exact value where a condition flips between true and false. Always test it.' }
  ],
  summary: [
    '`else` means "otherwise". It gives an `if` a plan B.',
    'In an if/else, **exactly one** block runs: the if block when the condition is true, the else block when it is false.',
    '`else` has no condition and must come straight after the `}` of its `if`: `} else {`.',
    'A boolean variable can be the whole condition: `if (isRaining)`.',
    'Always test the boundary value. Two separate ifs can leave a gap; if/else never does.'
  ]
});
