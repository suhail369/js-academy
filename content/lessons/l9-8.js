JSA.lesson({
  id: 'l9-8',
  title: 'try and catch',
  objectives: [
    'Tell the difference between a **syntax error** and a **runtime error**.',
    'Use `try` and `catch` so an error does not crash the whole program.',
    'Read `error.message` and use `finally` for code that must always run.',
    'Throw your own errors with `throw new Error("...")` when your code spots a problem.',
    'Explain why try/catch should never be used to hide bugs.'
  ],
  explanation: [
    'Every programmer gets errors, even experts, every single day. There are two main kinds. A **syntax error** means the code is *written* wrongly, like a missing bracket or quote. JavaScript cannot even understand it, so **nothing runs at all**, not even the first line.',
    'A **runtime error** happens *while* the program is running. The code is written correctly, but something goes wrong on one line, like reading a property of `undefined` or using a variable that does not exist. JavaScript stops at that line and **crashes**: none of the lines after it run.',
    'Some problems are things we *expect* might happen: a player types nonsense, a saved file is broken, the internet drops out. For these we use `try` and `catch`. Put the risky code inside `try { }`. If an error happens in there, JavaScript **jumps straight to** `catch (error) { }` instead of crashing. The rest of the try block is skipped, and after catch the program **carries on normally**.',
    'The `error` in `catch (error)` is an **error object**. Its `error.message` property says what went wrong, and `error.name` says what kind of error it was (like `TypeError`). You could call it anything, but `error` is the usual name.',
    'You can add a `finally { }` block after catch. The code in finally runs **every time**, whether there was an error or not. It is perfect for tidying up, like hiding a "Loading…" message.',
    'You can also make your **own** errors with `throw new Error("message")`. Use this when your code spots a problem, like a negative age or an order for more snacks than you have. `throw` stops the function immediately and jumps to the nearest catch, like a referee blowing the whistle.',
    'One big warning: try/catch is **not** a blanket for hiding bugs. Never wrap code in try with an *empty* catch. Real bugs would vanish silently and you would never find them. Catch only the problems you expect, and always show or log a message when you do.'
  ],
  keyTerms: [
    { term: 'syntax error', meaning: 'A mistake in how the code is written (like a missing bracket). JavaScript cannot understand it, so nothing runs.' },
    { term: 'runtime error', meaning: 'An error that happens while the program is running, on one particular line.' },
    { term: 'try...catch', meaning: 'A way to run risky code (in `try`) and handle any error it throws (in `catch`) instead of crashing.' },
    { term: 'error object', meaning: 'The object you receive in `catch`. It has a `message` (what went wrong) and a `name` (what kind of error).' },
    { term: 'finally', meaning: 'An optional block after catch that always runs, error or not.' },
    { term: 'throw', meaning: 'A keyword that creates an error on purpose and jumps to the nearest catch: `throw new Error("...")`.' }
  ],
  realLife: {
    emoji: '🎪',
    title: 'The trapeze safety net',
    text: 'A trapeze artist **tries** a daring trick high above the circus ring. Most of the time it works. But if they slip, the **safety net catches** them, and the show goes on instead of ending in disaster. Whatever happens, at the end they take a **bow** (that is `finally`). And if the ringmaster spots something dangerous, like a frayed rope, they blow a whistle and stop the act on purpose (that is `throw`).'
  },
  visual: [
    {
      type: 'flow',
      caption: 'What JavaScript does with try, catch and finally',
      nodes: [
        { kind: 'start', text: 'Enter the try block' },
        { kind: 'process', text: 'Run the lines inside try, one by one' },
        { kind: 'decision', text: 'Did a line throw an error?', yes: 'Skip the rest of try and run catch (error)', no: 'Finish try and skip catch completely' },
        { kind: 'process', text: 'Run finally (always!)' },
        { kind: 'end', text: 'Carry on with the rest of the program' }
      ]
    },
    {
      type: 'compare',
      caption: 'The two kinds of error',
      columns: [
        { title: 'Syntax error', emoji: '📝', points: ['The code is written wrongly (missing bracket, quote or comma)', 'Spotted before ANY code runs', 'Nothing runs at all', 'try/catch cannot help: fix the typo', 'Example: console.log("Hi";'] },
        { title: 'Runtime error', emoji: '💥', points: ['The code looks fine but fails while running', 'Happens on one particular line', 'Lines before it have already run', 'try/catch CAN catch it', 'Example: let pet; console.log(pet.name);'] }
      ]
    }
  ],
  syntax: {
    code: 'try {\n  // code that might go wrong\n} catch (error) {\n  // runs only if something in try threw an error\n  console.log(error.message);\n} finally {\n  // runs every time (optional)\n}\n\n// Make your own error:\nthrow new Error("Describe what went wrong");',
    notes: [
      'As soon as an error happens inside `try`, the rest of the try block is **skipped** and catch runs.',
      'If there is no error, the catch block is **skipped** completely.',
      '`finally` is optional. If you use it, it always runs last.',
      'Always throw an `Error` object (`throw new Error("...")`), not a plain string, so that `error.message` works.'
    ]
  },
  example: {
    title: 'Space station supply check',
    code: `const supplies = { oxygen: 80, water: 50, snacks: 12 };

function useSupply(item, amount) {
  if (supplies[item] === undefined) {
    throw new Error(\`Unknown supply: \${item}\`);
  }
  if (amount > supplies[item]) {
    throw new Error(\`Not enough \${item}! Only \${supplies[item]} left.\`);
  }
  supplies[item] = supplies[item] - amount;
  return supplies[item];
}

try {
  console.log("Water left:", useSupply("water", 20));
  console.log("Snacks left:", useSupply("snacks", 15));
  console.log("This line never runs!");
} catch (error) {
  console.log("Problem:", error.message);
} finally {
  console.log("Supply check complete.");
}

console.log("The space station keeps running 🚀");`,
    output: `Water left: 30
Problem: Not enough snacks! Only 12 left.
Supply check complete.
The space station keeps running 🚀`
  },
  lineByLine: [
    { code: 'if (supplies[item] === undefined) {', explain: 'If the station has no supply with that name, looking it up gives `undefined`…' },
    { code: 'throw new Error(`Unknown supply: ${item}`);', explain: '…so we **throw** our own error with a helpful message. `throw` stops the function right here and jumps to the nearest catch.' },
    { code: 'if (amount > supplies[item]) {', explain: 'A second check: are we asking for more than we have? If so, we throw a different error explaining exactly what went wrong.' },
    { code: 'try {', explain: 'The start of the risky code. JavaScript watches every line in here for errors.' },
    { code: 'console.log("Water left:", useSupply("water", 20));', explain: 'This works fine: 50 − 20 = 30, so it prints `Water left: 30`.' },
    { code: 'console.log("Snacks left:", useSupply("snacks", 15));', explain: 'There are only 12 snacks, but we asked for 15, so `useSupply` throws. This console.log never finishes, and the next line ("This line never runs!") is **skipped**.' },
    { code: '} catch (error) {', explain: 'JavaScript jumps here. `error` holds the Error object that was thrown.' },
    { code: 'console.log("Problem:", error.message);', explain: '`error.message` is the text we wrote in `new Error(...)`: `Not enough snacks! Only 12 left.`' },
    { code: '} finally {', explain: 'finally runs whether or not there was an error, so `Supply check complete.` is always printed.' },
    { code: 'console.log("The space station keeps running 🚀");', explain: 'Because the error was caught, the program did **not** crash. It carries on. Try changing `"snacks", 15` to `"pizza", 1` and see the other error message!' }
  ],
  mistakes: [
    {
      title: 'Using catch to hide a bug',
      wrong: `const scores = [8, 9, 7];
try {
  console.log(scroes.length);
} catch (error) {
  // ignore it
}`,
      right: `const scores = [8, 9, 7];
console.log(scores.length);`,
      why: 'The typo `scroes` is a real **bug**. The empty catch swallows the error, so nothing prints and nobody knows why. try/catch is for problems you *expect* and can handle, not for hiding mistakes. Fix the bug instead, and whenever you do catch something, log or show a message.'
    },
    {
      title: 'Expecting try/catch to catch a syntax error',
      wrong: `try {
  console.log("Hello";
} catch (error) {
  console.log("Caught it!");
}`,
      right: `try {
  console.log("Hello");
} catch (error) {
  console.log("Caught it!");
}`,
      why: 'A syntax error means JavaScript cannot understand the code, so it refuses to run **any** of it, including the try and the catch. try/catch only catches errors that happen while code is running. The only cure for a syntax error is fixing the typo (here, the missing `)`).'
    },
    {
      title: 'Throwing a plain string instead of an Error',
      wrong: `try {
  throw "Too cold for the pool";
} catch (error) {
  console.log(error.message); // undefined
}`,
      right: `try {
  throw new Error("Too cold for the pool");
} catch (error) {
  console.log(error.message); // Too cold for the pool
}`,
      why: 'JavaScript lets you throw anything, but only an `Error` object has a `.message` property (plus a name and extra details for debugging). A plain string has no `.message`, so you get `undefined`. Always use `throw new Error("...")`.'
    },
    {
      title: 'Using a variable made inside try after the block',
      wrong: `function double(n) {
  return n * 2;
}
try {
  const answer = double(21);
} catch (error) {
  console.log("Problem:", error.message);
}
console.log(answer); // ReferenceError!`,
      right: `function double(n) {
  return n * 2;
}
let answer = 0;
try {
  answer = double(21);
} catch (error) {
  console.log("Problem:", error.message);
}
console.log(answer); // 42`,
      why: '`try { }` is a **block**, and a `let` or `const` made inside a block only lives inside that block (remember scope from Level 5). Create the variable **before** the try with `let`, then fill it in inside the try.'
    }
  ],
  teacher: {
    overview: 'The big idea: errors are normal, and there are two kinds. Syntax errors stop everything before it starts; runtime errors happen on one line while the program runs. try/catch lets a program **survive problems it expects** and carry on, and `throw` lets students create their own errors when they spot bad data. The "aha": **an error jumps straight to catch, skipping the rest of try**.',
    script: [
      'Say: "Hands up if you have ever seen a red error message. Me too, every day! Today we learn to handle errors like professionals."',
      'Write two broken lines on paper: `console.log("Hi";` and `let pet; console.log(pet.name);`. Ask: "Which one can JavaScript not even read?" Use the compare visual to explain syntax vs runtime errors.',
      'Role-play the flowchart: one student is "try", one is "catch", and you are "finally". "Try" reads lines from a card. When they reach a line marked 💥 they stop and hand the card to "catch". "Finally" always speaks last, no matter what.',
      'Tell the trapeze story. Ask: "What happens without the net?" (The show ends: the program crashes.)',
      'Run the example. Before running, ask them to point at each console.log and say "runs" or "skipped". Check that "This line never runs!" really never runs.',
      'Change `useSupply("snacks", 15)` to `useSupply("pizza", 1)` and run again. Ask: "Which throw fired this time, and why?"',
      'Show mistake 1 (empty catch). Say: "A catch that hides errors is like a smoke alarm with the battery taken out."',
      'Practice questions, then the robot-commands challenge, which puts try/catch inside a loop so one bad command does not stop the others.'
    ],
    questionsToAsk: [
      'What is the difference between a syntax error and a runtime error? (Syntax: written wrongly, nothing runs. Runtime: goes wrong while running, on one line.)',
      'An error happens on line 2 of a 4-line try block. What happens to lines 3 and 4? (They are skipped and catch runs.)',
      'When does finally run? (Every time, with or without an error.)',
      'How do you make your own error? (`throw new Error("message")`.)',
      'Why is an empty catch block a bad idea? (It hides real bugs, so you never find out what went wrong.)'
    ],
    watchFor: [
      'Expecting the rest of the try block to keep running after an error.',
      'Wrapping a syntax error in try/catch and being confused that it still fails.',
      'Writing `throw "message"` instead of `throw new Error("message")`.',
      'Using try/catch to silence typos instead of fixing them.'
    ],
    explorerTips: 'Lean on the role-play and the trapeze story. Start with tiny examples: one `throw` inside try and one console.log in catch. Have them trace the output with a finger on each line, saying "runs" or "skipped". Add finally only once try/catch feels comfortable.',
    challengerTips: 'Show that errors **bubble up** through function calls to the nearest catch (practice p10). Discuss `error.name` (TypeError, ReferenceError, RangeError) and re-throwing errors you cannot handle. In the challenge, ask them to also count how many commands failed and print a final report.'
  },
  explorer: {
    analogy: 'Imagine walking across a wobbly rope bridge with a big **safety net** underneath.\n\n- Every step on the bridge is a line of code inside `try`.\n- If you wobble and fall (an error), you drop straight into the net. You **don\'t** finish the rest of the bridge.\n- The net (`catch`) keeps you safe and tells you what happened (`error.message`).\n- Whether you made it across or landed in the net, you always go to the snack stand afterwards. That is `finally`!\n- `throw` is like jumping into the net on purpose because you spotted a broken plank ahead.'
  },
  challenger: {
    deeper: 'Errors **bubble up**. If a function throws and has no catch of its own, the error travels back to whichever function called it, then to *that* function\'s caller, and so on, until it finds a catch. If it reaches the top with no catch, the program crashes. That is why one try/catch around a call can catch errors thrown deep inside other functions.\n\nBuilt-in errors come in different kinds, shown in `error.name`: **ReferenceError** (a name that does not exist), **TypeError** (using a value the wrong way, like reading a property of `undefined`) and **RangeError** (a number out of the allowed range). In catch you can check `error.name` to handle each kind differently, and `throw error;` again for anything you cannot fix. (The exact wording of built-in error *messages* can differ between browsers, so check `name`, not `message`.)',
    code: `function checkWeight(kg) {
  if (kg > 100) {
    throw new Error("Too heavy for the zip wire");
  }
  return "Weight OK";
}

function ride(kg) {
  console.log(checkWeight(kg));
  console.log("Wheee!");
}

try {
  ride(45);
  ride(120);
  console.log("Everyone has had a go");
} catch (error) {
  console.log(\`Ride stopped: \${error.message}\`);
}

let missing;
try {
  console.log(missing.length);
} catch (error) {
  console.log(error.name);
}`,
    output: `Weight OK
Wheee!
Ride stopped: Too heavy for the zip wire
TypeError`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which of these lines has a **syntax** error?',
      options: [
        'let pet; console.log(pet.name);',
        'throw new Error("Oops");',
        'console.log("Hi";',
        'console.log(score); // score was never created'
      ],
      answer: 2,
      hints: ['A syntax error is about how the code is *written*, not what happens when it runs.', 'Count the brackets in each line.'],
      solution: '`console.log("Hi";` is missing its closing `)`, so JavaScript cannot even read it: a **syntax error**. The others are written correctly; two of them would fail while running (runtime errors), and `throw` makes an error on purpose.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What does this print?',
      code: `try {
  console.log("A");
  throw new Error("Boom");
  console.log("B");
} catch (error) {
  console.log("C:", error.message);
}
console.log("D");`,
      options: ['A\nB\nD', 'A\nC: Boom\nD', 'A\nC: Boom', 'C: Boom\nD'],
      answer: 1,
      hints: ['"A" is printed before anything goes wrong.', 'After `throw`, does JavaScript go back to print "B"?'],
      solution: '`A` prints first. Then `throw` jumps straight to catch, so `B` is **skipped**. catch prints `C: Boom`. The error was handled, so the program carries on and prints `D`.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the error is caught and its message, **Battery flat**, is printed.',
      code: `___ {
  throw new Error("Battery flat");
} ___ (error) {
  console.log(error.___);
}`,
      blanks: [['try'], ['catch'], ['message']],
      output: 'Battery flat',
      hints: ['The risky block and the safety-net block have special keywords.', 'Which property of the error holds the text?'],
      solution: '`try { … } catch (error) { console.log(error.message); }`. The error thrown in try is caught, and `error.message` is the text we gave it: **Battery flat**.'
    },
    {
      id: 'p4', type: 'error',
      q: 'Priya expects this to print **Age cannot be negative**, but it prints `undefined`. Why?',
      code: `function checkAge(age) {
  if (age < 0) {
    throw "Age cannot be negative";
  }
  return age;
}

try {
  checkAge(-3);
} catch (error) {
  console.log(error.message);
}`,
      options: [
        'The function should return -3 instead of throwing.',
        'catch must be written with a capital C.',
        'You cannot call a function inside try.',
        'It throws a plain string, which has no `.message` property. It should throw `new Error("...")`.'
      ],
      answer: 3,
      solutionCode: `function checkAge(age) {
  if (age < 0) {
    throw new Error("Age cannot be negative");
  }
  return age;
}

try {
  checkAge(-3);
} catch (error) {
  console.log(error.message);
}`,
      output: 'Age cannot be negative',
      hints: ['What exactly is being thrown? Is it an Error object?', 'Does a plain string have a `.message` property?'],
      solution: 'Throwing a plain string works, but the string has no `.message` property, so `error.message` is `undefined`. Throw a real Error object, `throw new Error("Age cannot be negative");`, and `error.message` prints **Age cannot be negative**.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Write a function `setVolume(level)`. If `level` is less than 0 **or** more than 10, it should `throw new Error("Volume must be 0 to 10")`. Otherwise it returns the text `Volume set to <level>` (for example `Volume set to 7`).',
      starter: 'function setVolume(level) {\n  // 1. Throw an error if level is below 0 or above 10\n\n  // 2. Otherwise return "Volume set to ..."\n\n}\n\ntry {\n  console.log(setVolume(7));\n  console.log(setVolume(15));\n} catch (error) {\n  console.log("Error:", error.message);\n}\n',
      solutionCode: `function setVolume(level) {
  if (level < 0 || level > 10) {
    throw new Error("Volume must be 0 to 10");
  }
  return \`Volume set to \${level}\`;
}

try {
  console.log(setVolume(7));
  console.log(setVolume(15));
} catch (error) {
  console.log("Error:", error.message);
}`,
      check: { output: 'Volume set to 7\nError: Volume must be 0 to 10' },
      hints: [
        'Use `||` (or) to check both limits in one if: `level < 0 || level > 10`.',
        'Inside the if: `throw new Error("Volume must be 0 to 10");`. After the if, return a template literal.'
      ],
      solution: 'The if checks both limits with `||`. For 7 nothing is thrown, so the function returns `Volume set to 7`. For 15 the function throws, try jumps to catch, and catch prints `Error: Volume must be 0 to 10`.'
    },
    {
      id: 'p6', type: 'tf',
      q: 'True or false: the `finally` block only runs when there was an error.',
      answer: false,
      hints: ['Think of the trapeze artist\'s bow at the end of the act.'],
      solution: '**False.** finally runs **every time**: after try finishes normally, or after catch has handled an error. That is what makes it useful for tidying up.'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'Nothing goes wrong in this code. What does it print?',
      code: `try {
  console.log("Packing my bag");
} catch (error) {
  console.log("Oops");
} finally {
  console.log("Zip it up");
}`,
      answer: 'Packing my bag\nZip it up',
      hints: ['If there is no error, does catch run?', 'finally runs every time.'],
      solution: 'try runs and prints `Packing my bag`. There is no error, so catch is skipped (no "Oops"). finally always runs, so it prints `Zip it up`.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'An error happens on the **second** line inside a try block. What happens to the lines after it inside try?',
      options: [
        'They still run as normal',
        'They are skipped, and catch runs instead',
        'They run twice',
        'They run after catch has finished'
      ],
      answer: 1,
      hints: ['Remember the rope bridge: if you fall into the net, do you finish the bridge?'],
      solution: 'They are **skipped**. As soon as an error happens, JavaScript jumps straight to catch, just like falling off the bridge into the safety net.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'The function is called twice. Trace it carefully. What is printed?',
      code: `function makeHotChocolate(cups) {
  try {
    if (cups > 3) {
      throw new Error("Not enough milk!");
    }
    console.log(\`Making \${cups} hot chocolates\`);
  } catch (error) {
    console.log(\`Stopped: \${error.message}\`);
  } finally {
    console.log("Kettle off");
  }
}

makeHotChocolate(2);
makeHotChocolate(5);`,
      answer: 'Making 2 hot chocolates\nKettle off\nStopped: Not enough milk!\nKettle off',
      hints: ['Each call goes through try, maybe catch, and always finally.', 'With 2 cups there is no error. With 5 cups the throw fires.'],
      solution: 'First call (2): no error, so it prints `Making 2 hot chocolates`, then finally prints `Kettle off`. Second call (5): the throw fires, catch prints `Stopped: Not enough milk!`, then finally prints `Kettle off` again. Four lines in total.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'The error is thrown inside a function that is called by another function. What is printed?',
      code: `function openChest() {
  throw new Error("The chest is locked");
}

function dive() {
  openChest();
  console.log("Treasure collected");
}

try {
  dive();
  console.log("Back on the boat");
} catch (error) {
  console.log("Dive failed:", error.message);
}`,
      options: [
        'Treasure collected\nBack on the boat',
        'Treasure collected\nDive failed: The chest is locked',
        'Dive failed: The chest is locked',
        'Nothing: the program crashes'
      ],
      answer: 2,
      hints: ['`openChest` has no catch of its own. Where does the error go?', 'Errors bubble up through the functions until they reach a catch.'],
      solution: 'The error is thrown in `openChest`, which has no catch, so it **bubbles up** to `dive`, which has none either, and then to the try block. Both "Treasure collected" and "Back on the boat" are skipped. Only `Dive failed: The chest is locked` is printed.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Sam says: "I will wrap my whole program in one big try with an empty catch, then it can never crash!" Explain why this is a bad idea, and when try/catch *should* be used.',
      hints: ['What happens to a typo or a real bug inside that big try?', 'Think about problems you can *expect* and handle, like bad input.'],
      solution: 'An empty catch would **hide every bug**. A typo or a logic mistake would throw an error, the catch would silently swallow it, and the program would just quietly do the wrong thing. Nobody would know why, so the bug would be very hard to find. try/catch should be used around code where you **expect** something might go wrong and you know how to handle it: bad user input, a broken saved file, a failed internet request. Even then, the catch should show or log a helpful message.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Robot commands.** Write a function `checkCommand(command)` that:\n- throws an Error with the message `Unknown direction: <direction>` (for example `Unknown direction: sideways`) if the direction is not `"up"`, `"down"`, `"left"` or `"right"`,\n- throws an Error with the message `Steps must be 1 or more` if `steps` is less than 1,\n- otherwise returns the text `Moved <direction> <steps>`, e.g. `Moved up 3`.\n\nThen loop through `commands`. For each one, print the result, or `Skipped: <message>` if it throws, so one bad command does not stop the others.',
    starter: 'const commands = [\n  { direction: "up", steps: 3 },\n  { direction: "sideways", steps: 2 },\n  { direction: "left", steps: 0 },\n  { direction: "down", steps: 1 }\n];\n\nfunction checkCommand(command) {\n  // your checks here\n}\n\n// Loop through the commands, with try/catch inside the loop\n',
    solutionCode: `const commands = [
  { direction: "up", steps: 3 },
  { direction: "sideways", steps: 2 },
  { direction: "left", steps: 0 },
  { direction: "down", steps: 1 }
];

function checkCommand(command) {
  const allowed = ["up", "down", "left", "right"];
  if (!allowed.includes(command.direction)) {
    throw new Error(\`Unknown direction: \${command.direction}\`);
  }
  if (command.steps < 1) {
    throw new Error("Steps must be 1 or more");
  }
  return \`Moved \${command.direction} \${command.steps}\`;
}

commands.forEach((command) => {
  try {
    console.log(checkCommand(command));
  } catch (error) {
    console.log("Skipped:", error.message);
  }
});`,
    check: { output: 'Moved up 3\nSkipped: Unknown direction: sideways\nSkipped: Steps must be 1 or more\nMoved down 1' },
    hints: [
      'Put the four allowed directions in an array and use `includes` to check the direction.',
      'The try/catch must go **inside** the loop. If it is around the whole loop, the first bad command stops everything.',
      'In the loop: `try { console.log(checkCommand(command)); } catch (error) { console.log("Skipped:", error.message); }`'
    ],
    solution: '`checkCommand` throws an Error for a bad direction or too few steps, and otherwise returns a message. Because try/catch sits **inside** the loop, each command gets its own safety net: "sideways" and the 0-step command are skipped with a message, and the loop carries on to "down".'
  },
  quiz: [
    {
      q: 'What does this print?',
      code: 'try {\n  throw new Error("Lost my keys");\n} catch (error) {\n  console.log(error.message);\n}',
      options: ['error.message', 'Lost my keys', 'Error', 'Nothing is printed'],
      answer: 1,
      hint: 'The message is the text inside `new Error(...)`.',
      explain: 'The thrown Error is caught, and `error.message` holds the text we gave it: `Lost my keys`.'
    },
    {
      q: 'Which line creates and throws your own error?',
      options: ['catch new Error("Too big");', 'error("Too big");', 'throw new Error("Too big");', 'try Error("Too big");'],
      answer: 2,
      hint: 'The keyword sounds like what a pitcher does with a ball.',
      explain: '`throw new Error("Too big");` makes an Error object with that message and throws it to the nearest catch.'
    },
    {
      q: 'Which kind of error can try/catch NOT catch?',
      options: ['A syntax error in the same code', 'A TypeError while the code runs', 'An error made with throw', 'Reading a variable that does not exist'],
      answer: 0,
      hint: 'Which kind of error stops the code before it even starts?',
      explain: 'A syntax error means JavaScript cannot read the code at all, so the try/catch never gets a chance to run. You have to fix the typo.'
    },
    {
      q: 'When does the `finally` block run?',
      options: ['Only when there was an error', 'Only when there was no error', 'Only if you call it by name', 'Every time, error or not'],
      answer: 3,
      hint: 'Think of the bow at the end of the trapeze act.',
      explain: 'finally always runs, after try (and after catch if there was an error). It is great for tidying up.'
    },
    {
      q: 'What does this print?',
      code: 'try {\n  console.log("1");\n} catch (error) {\n  console.log("2");\n} finally {\n  console.log("3");\n}',
      options: ['1 then 2 then 3', '1 then 3', 'Only 3', 'Only 1'],
      answer: 1,
      hint: 'Is there any error in the try block?',
      explain: 'There is no error, so catch is skipped. try prints 1, then finally prints 3.'
    }
  ],
  flashcards: [
    { front: 'Syntax error vs runtime error?', back: 'Syntax: code written wrongly, so nothing runs. Runtime: something goes wrong on one line while the code runs.' },
    { front: 'What happens when an error is thrown inside try?', back: 'The rest of try is skipped and JavaScript jumps to catch. Then the program carries on.' },
    { front: 'When does finally run?', back: 'Every time, whether there was an error or not.' },
    { front: 'How do you throw your own error?', back: 'throw new Error("message"); then read it in catch with error.message.' }
  ],
  summary: [
    '**Syntax errors** stop the code before it starts; **runtime errors** happen on one line while it runs.',
    'Put risky code in `try`. If an error happens, JavaScript jumps to `catch (error)` and the program keeps going.',
    '`error.message` tells you what went wrong; `error.name` tells you what kind of error it was.',
    '`finally` runs every time, error or not.',
    'Use `throw new Error("...")` when your code spots bad data, and never use an empty catch to hide bugs.'
  ]
});
