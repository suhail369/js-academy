JSA.lesson({
  id: 'l3-7',
  title: 'switch Statements',
  objectives: [
    'Write a `switch` statement that compares one value against several exact `case` values.',
    'Use `break` to finish each case, and `default` to catch anything that did not match.',
    'Explain the fall-through mistake (forgetting `break`) and spot it in code.',
    'Decide when `switch` is tidier than an else-if chain, and when it is not.'
  ],
  explanation: [
    'Sometimes you compare **one** variable against lots of **exact** values. Is the light `"red"`? `"amber"`? `"green"`? You could write an else-if chain: `if (light === "red") … else if (light === "amber") …`, but writing `light ===` again and again gets repetitive.',
    'A **switch statement** is made for exactly this. You give it one value in round brackets, then list the possible matches, each one starting with the word **`case`**. JavaScript jumps straight to the case that matches and runs the code underneath it.',
    'switch compares using **strict equality**, exactly like `===`. So `case "red":` only matches the exact text `"red"`: not `"Red"`, and not a number.',
    'Each case should end with **`break`**. `break` means "I am finished, jump out of the switch now". If you forget it, JavaScript **falls through** and keeps running the next case\'s code too, even though that case did not match! This is called **fall-through**, and it is the most common switch bug.',
    '**`default`** is the catch-all, like the final `else` of a chain. It runs when no case matches. It usually goes at the end, so it does not need a `break`.',
    '**When is switch nicer?** When you are checking **one** variable against a list of **exact** values: colours, days of the week, menu choices, keys pressed in a game. When you need ranges like `marks >= 80`, or combined conditions with `&&` and `||`, stick with if / else if.'
  ],
  keyTerms: [
    { term: 'switch statement', meaning: 'A decision that compares one value against a list of exact matches (cases) and runs the matching one.' },
    { term: 'case', meaning: 'One possible match inside a switch, written `case value:` followed by the code to run.' },
    { term: 'break', meaning: 'Jumps out of the switch straight away, so no more code inside it runs.' },
    { term: 'default', meaning: 'The catch-all part of a switch. It runs when no case matched.' },
    { term: 'fall-through', meaning: 'When a case has no `break`, JavaScript carries on running the code of the cases below it.' }
  ],
  realLife: {
    emoji: '🚦',
    title: 'Traffic lights',
    text: 'A driver approaching traffic lights looks at **one** thing, the colour, and reacts to exactly what it is. Red: stop. Amber: get ready to stop. Green: go, carefully. (In the UK, red and amber together means "get ready to go"!) The driver does not ask "is it more than red?"; they match the exact colour against a short list of rules they already know. That is just what a switch does.'
  },
  visual: [
    {
      type: 'cards',
      caption: 'Each case is one exact match. default catches anything else.',
      items: [
        { emoji: '🔴', title: 'case "red":', text: 'Stop and wait.' },
        { emoji: '🟠', title: 'case "amber":', text: 'Get ready to stop.' },
        { emoji: '🟢', title: 'case "green":', text: 'Go, but look out for others.' },
        { emoji: '❓', title: 'default:', text: 'Unknown light! Slow down and take care.' }
      ]
    },
    {
      type: 'steps',
      caption: 'How a switch runs when light holds "amber"',
      items: [
        { title: 'Look at the value', text: '`switch (light)` looks inside `light` and finds `"amber"`.' },
        { title: 'Find the matching case', text: 'It compares `"amber"` with each case using `===`. Not `"red"`… yes, `"amber"`!' },
        { title: 'Run the code', text: 'It runs the lines under `case "amber":`.' },
        { title: 'break', text: '`break` jumps out of the switch. The other cases are ignored.' },
        { title: 'No match?', text: 'If nothing had matched, the `default` code would run instead.' }
      ]
    },
    {
      type: 'compare',
      caption: 'Which tool should I use?',
      columns: [
        { title: 'else-if chain', emoji: '🪜', points: ['Any kind of condition', 'Ranges: `marks >= 80`', 'Combined: `age >= 8 && age <= 12`', 'Best for "bigger or smaller than" questions'] },
        { title: 'switch', emoji: '🎛️', points: ['One value against a list of exact matches', '`case "red":`', 'Best for colours, days, menu choices, keys', 'Remember `break` after each case'] }
      ]
    }
  ],
  syntax: {
    code: 'switch (value) {\n  case option1:\n    // runs if value === option1\n    break;\n  case option2:\n    // runs if value === option2\n    break;\n  default:\n    // runs if nothing matched\n}',
    notes: [
      'Each `case` is followed by a value and a **colon** `:`, not a semicolon.',
      'End each case with `break;` so JavaScript jumps out of the switch.',
      '`default` is optional but a good safety net. It usually goes last and needs no `break`.',
      'switch uses strict equality (`===`): `case "5":` does not match the number 5.'
    ]
  },
  example: {
    title: 'Traffic light helper',
    code: `let light = "amber"; // try "red", "green" or "blue"

console.log("The light is " + light + ".");

switch (light) {
  case "red":
    console.log("Stop and wait.");
    break;
  case "amber":
    console.log("Get ready to stop.");
    break;
  case "green":
    console.log("Go, but look out for others.");
    break;
  default:
    console.log("Unknown light! Slow down and take care.");
}

console.log("Drive safely!");`,
    output: `The light is amber.
Get ready to stop.
Drive safely!`
  },
  lineByLine: [
    { code: 'switch (light) {', explain: 'Start a switch on the value inside `light`, which is `"amber"`. Everything between the braces belongs to the switch.' },
    { code: '  case "red":', explain: 'Is `light === "red"`? No, so JavaScript skips the code under this case.' },
    { code: '  case "amber":', explain: 'Is `light === "amber"`? **Yes!** JavaScript starts running the code underneath.' },
    { code: '    console.log("Get ready to stop.");', explain: 'The code for the matching case. It is indented under its `case` line.' },
    { code: '    break;', explain: 'Jump out of the switch now. Without this line, JavaScript would carry on into the `"green"` code as well!' },
    { code: '  default:', explain: 'The catch-all. It would only run if no case matched, for example if `light` were `"blue"`.' },
    { code: 'console.log("Drive safely!");', explain: 'After the switch\'s closing `}`, so it always runs.' }
  ],
  mistakes: [
    {
      title: 'Forgetting break (fall-through)',
      wrong: `let light = "red";
switch (light) {
  case "red":
    console.log("Stop.");
  case "amber":
    console.log("Get ready.");
  case "green":
    console.log("Go!");
}`,
      right: `let light = "red";
switch (light) {
  case "red":
    console.log("Stop.");
    break;
  case "amber":
    console.log("Get ready.");
    break;
  case "green":
    console.log("Go!");
    break;
}`,
      why: 'Without `break`, once a case matches, JavaScript runs **every line below it** until it hits a `break` or the end of the switch. The wrong version prints "Stop.", "Get ready." **and** "Go!", which would be a terrible instruction at a red light.'
    },
    {
      title: 'Putting ranges in cases',
      wrong: `let marks = 85;
switch (marks) {
  case marks >= 80:
    console.log("Grade B");
    break;
  default:
    console.log("No grade");
}`,
      right: `let marks = 85;
if (marks >= 80) {
  console.log("Grade B");
} else {
  console.log("No grade");
}`,
      why: '`marks >= 80` works out to `true`, so the case really says `case true:`. The switch then checks `85 === true`, which is false, so it prints "No grade". switch is only for **exact** matches. For ranges, use if / else if.'
    },
    {
      title: 'Capital letters that do not match',
      wrong: `let light = "Red";
switch (light) {
  case "red":
    console.log("Stop.");
    break;
  default:
    console.log("Unknown light!");
}`,
      right: `let light = "Red";
switch (light.toLowerCase()) {
  case "red":
    console.log("Stop.");
    break;
  default:
    console.log("Unknown light!");
}`,
      why: 'switch uses `===`, so `"Red"` does not match `"red"` and the default runs. Turning the value into lower case before switching makes the match work whatever capitals were used.'
    },
    {
      title: 'A semicolon instead of a colon',
      wrong: `switch (light) {
  case "red";
    console.log("Stop.");
    break;
}`,
      right: `switch (light) {
  case "red":
    console.log("Stop.");
    break;
}`,
      why: 'Every `case` line ends with a **colon** `:`. A semicolon gives a syntax error (*"Unexpected token \';\'"*). Think of the colon as saying "here is what to do:".'
    }
  ],
  teacher: {
    overview: 'switch is a neat way to compare **one** value against a menu of **exact** matches. The big ideas: it matches with `===`; `break` ends each case; `default` is the catch-all; and forgetting `break` causes **fall-through**. Make sure they also know when *not* to use switch: ranges and combined conditions belong in if / else if.',
    script: [
      'Unplugged: be the traffic light. Hold up red, amber or green paper. Students must respond with the right action (freeze, crouch ready, walk on the spot). Add a mystery purple card: they must do the "default" action (look confused and slow down).',
      'Say: "We could write this as an else-if chain, but look how many times we would type `light ===`. switch is a tidier way when we compare one value with exact matches."',
      'Write the syntax on paper, labelling `switch`, `case`, the colon, `break` and `default`.',
      'Open the example. Try `"red"`, `"green"`, `"blue"` and `"Red"`, predicting each first. Discuss why `"Red"` goes to default.',
      'Remove the `break` from the `"amber"` case and run it. Ask: "Why did we get two instructions?" Explain fall-through.',
      'Show the grouped-cases trick (Saturday/Sunday) from the practice questions as the one time fall-through is useful.',
      'Practice questions and the mini quiz. Challengers build the "next light" sequencer.'
    ],
    questionsToAsk: [
      'What does `break` do? (Jumps out of the switch so no more cases run.)',
      'When does `default` run? (When no case matches.)',
      'Which comparison does switch use? (Strict equality, `===`.)',
      'Would you use switch to give grades for marks 80 to 89? Why not? (No: it is a range, so use if / else if.)'
    ],
    watchFor: [
      'Missing `break` statements causing fall-through.',
      'Semicolons instead of colons after `case` values.',
      'Trying to use conditions like `marks >= 80` as cases.',
      'Number/text mismatches: `case 3:` when the value is `"3"`.'
    ],
    explorerTips: 'Treat a switch like a vending machine: you press one exact button and get exactly that snack. Start with two cases plus default, then add more. Have them colour each case block a different colour on paper and draw a "STOP" sign next to every `break`.',
    challengerTips: 'Show intentional grouping (`case "Saturday": case "Sunday":`) and ask them to explain why it works. Give them a fall-through puzzle where values add up (practice p10). Challenge them to rewrite a switch as an else-if chain and to argue which is more readable.'
  },
  explorer: {
    analogy: 'A switch is like a **vending machine**. You press **one exact button**, say B2, and the machine finds the B2 slot and drops that snack. It does not drop B3 or B4 as well (that is what `break` makes sure of). If you press a button that does not exist, like Z9, the machine shows "Invalid choice". That is the `default`.\n\n- the button you press = the value in `switch ( )`\n- each slot = a `case`\n- the snack dropping = the code under the case\n- "Invalid choice" = `default`'
  },
  challenger: {
    deeper: 'Fall-through is usually a bug, but sometimes it is useful on purpose: if several cases should do the same thing, stack them with no code in between, as in `case "Saturday": case "Sunday":`. A matching value starts running at its case and falls down to the shared code. switch works with numbers too, and the value in the brackets can be any expression, like `light.toLowerCase()`. Remember that `default` does not have to be last, but putting it last is clearest, and if it is not last it needs its own `break`.',
    code: `let day = "Sunday";

switch (day) {
  case "Saturday":
  case "Sunday":
    console.log("Weekend: no alarm!");
    break;
  case "Friday":
    console.log("Nearly the weekend!");
    break;
  default:
    console.log("School day: alarm at 7.");
}`,
    output: `Weekend: no alarm!`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What does `break` do inside a switch?',
      options: ['It breaks the computer', 'It restarts the switch from the top', 'It jumps out of the switch so no more code inside it runs', 'It skips straight to the default case'],
      answer: 2,
      hints: ['Think about what goes wrong when it is missing.'],
      solution: '`break` **jumps out of the switch**. Without it, JavaScript falls through and runs the code of the following cases too.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `let day = "Tuesday";
switch (day) {
  case "Monday":
    console.log("Swimming");
    break;
  case "Tuesday":
    console.log("Coding club");
    break;
  default:
    console.log("Free time");
}`,
      answer: 'Coding club',
      hints: ['Which case matches `"Tuesday"` exactly?'],
      solution: '`"Tuesday"` matches the second case, so it prints **Coding club**, then `break` jumps out before the default.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: the `default` part runs when none of the cases match.',
      answer: true,
      hints: ['default is like the final else of a chain.'],
      solution: '**True.** `default` is the catch-all. It runs when the value matched none of the cases.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the three blanks to complete this pet-noise switch.',
      code: `let pet = "cat";
___ (pet) {
  case "dog":
    console.log("Woof!");
    break;
  case "cat":
    console.log("Meow!");
    ___;
  ___:
    console.log("...?");
}`,
      blanks: [['switch'], ['break'], ['default']],
      output: 'Meow!',
      hints: ['The first word starts the whole statement.', 'What stops the cat case falling into the next part?', 'The catch-all has a special name.'],
      solution: '`switch (pet)` starts it, `break;` stops the cat case, and `default:` is the catch-all. `"cat"` matches, so it prints **Meow!**'
    },
    {
      id: 'p5', type: 'error',
      q: 'A small smoothie costs 2 coins, but this program prints two prices. What is wrong?',
      code: `let size = "small";
switch (size) {
  case "small":
    console.log("Price: 2 coins");
  case "medium":
    console.log("Price: 3 coins");
    break;
  case "large":
    console.log("Price: 4 coins");
    break;
}`,
      options: [
        'The `"small"` case is missing a `break`, so it falls through into the `"medium"` code.',
        'switch cannot be used with strings.',
        'There must always be a `default`.',
        'The cases are in the wrong order.'
      ],
      answer: 0,
      solutionCode: `let size = "small";
switch (size) {
  case "small":
    console.log("Price: 2 coins");
    break;
  case "medium":
    console.log("Price: 3 coins");
    break;
  case "large":
    console.log("Price: 4 coins");
    break;
}`,
      output: 'Price: 2 coins',
      hints: ['Compare the `"small"` case with the other two. What does it not have?'],
      solution: 'The `"small"` case has no `break`, so after printing its price JavaScript **falls through** into the `"medium"` code. Add `break;` and only **Price: 2 coins** is printed. (`default` is optional.)'
    },
    {
      id: 'p6', type: 'code',
      q: '**Game menu.** `let choice = 2;` Write a switch that prints `Start game` for 1, `Settings` for 2, `Quit` for 3, and `Please choose 1, 2 or 3.` for anything else.',
      starter: `let choice = 2;

// Your switch goes here
`,
      solutionCode: `let choice = 2;

switch (choice) {
  case 1:
    console.log("Start game");
    break;
  case 2:
    console.log("Settings");
    break;
  case 3:
    console.log("Quit");
    break;
  default:
    console.log("Please choose 1, 2 or 3.");
}`,
      check: { output: 'Settings' },
      hints: ['`choice` is a number, so write the cases as numbers with no quotes: `case 1:`.', 'Do not forget `break;` at the end of each case, and `default:` for everything else.'],
      solution: '`choice` is 2, so `case 2:` matches and prints **Settings**, then `break` jumps out. Try 7: the default message should appear. Try `"2"` (with quotes): it goes to default too, because switch uses `===`.'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let fruit = "banana";
switch (fruit) {
  case "apple":
    console.log("Crunchy");
    break;
  case "banana":
    console.log("Squishy");
    break;
}`,
      options: ['Crunchy', 'Squishy', 'Crunchy and Squishy', 'Nothing'],
      answer: 1,
      hints: ['Which case matches `"banana"` exactly?'],
      solution: '`"banana"` matches the second case, so it prints **Squishy**, then `break` stops the switch.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which symbol goes at the end of a case line, like `case "red"_` ?',
      options: [':', ';', ',', '.'],
      answer: 0,
      hints: ['It is two dots, one on top of the other.'],
      solution: 'A **colon** `:`. Think of it as "here is what to do:". A semicolon there is a syntax error.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'Two cases are stacked together on purpose. What is printed?',
      code: `let day = "Saturday";
switch (day) {
  case "Saturday":
  case "Sunday":
    console.log("Weekend: lie-in!");
    break;
  default:
    console.log("School day: alarm at 7.");
}`,
      answer: 'Weekend: lie-in!',
      hints: ['`"Saturday"` matches, but its case has no code of its own. Where does JavaScript go next?'],
      solution: '`"Saturday"` matches the first case, which has no code and no `break`, so it falls through to the `"Sunday"` code and prints **Weekend: lie-in!** Then `break` stops it. Stacking cases like this is the useful kind of fall-through.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Some breaks are missing. Trace the value of `bonus` very carefully. What is printed?',
      code: `let level = 2;
let bonus = 0;
switch (level) {
  case 1:
    bonus = bonus + 10;
  case 2:
    bonus = bonus + 20;
  case 3:
    bonus = bonus + 30;
    break;
  case 4:
    bonus = bonus + 40;
}
console.log(bonus);`,
      answer: '50',
      hints: ['Start running at the matching case. Which one is it?', 'Keep going down until you reach a `break`.'],
      solution: 'It starts at `case 2:` (bonus = 20), falls through to `case 3:` (bonus = 50), then hits `break`. Case 1 was never matched and case 4 is after the break. It prints **50**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Next light, please!** UK traffic lights change in this order: `"red"` → `"red and amber"` → `"green"` → `"amber"` → back to `"red"`. Starting with `let current = "green";`, use a switch to put the correct next colour into a variable called `next`. If `current` is anything else, `next` should be `"flashing amber"` (a broken light). Then print `Now: green` and `Next: amber` on two lines.',
    starter: `let current = "green";
let next = "";

// Your switch goes here


// Print the two lines here
`,
    solutionCode: `let current = "green";
let next = "";

switch (current) {
  case "red":
    next = "red and amber";
    break;
  case "red and amber":
    next = "green";
    break;
  case "green":
    next = "amber";
    break;
  case "amber":
    next = "red";
    break;
  default:
    next = "flashing amber";
}

console.log("Now: " + current);
console.log("Next: " + next);`,
    check: { output: 'Now: green\nNext: amber' },
    hints: [
      'You need four cases, one for each colour in the sequence, plus a default.',
      'Inside each case, do not print. Just set `next = "...";` and then `break;`.',
      'After the switch, join the text with `+`: `"Now: " + current`.'
    ],
    solution: 'The switch matches `"green"` and sets `next` to `"amber"`, then `break` jumps out. Printing after the switch keeps deciding and displaying separate, so the same two `console.log` lines work for every colour. Try `"red and amber"` (Next: green) and `"purple"` (Next: flashing amber).'
  },
  quiz: [
    {
      q: 'A switch is the best choice for…',
      options: ['Checking ranges like marks >= 80', 'Comparing one value against a list of exact values', 'Repeating code many times', 'Joining strings together'],
      answer: 1,
      hint: 'Think of the vending machine buttons.',
      explain: 'switch compares one value against exact matches. Ranges and combined conditions belong in if / else if.'
    },
    {
      q: 'What does this print?',
      code: 'let key = "x";\nswitch (key) {\n  case "w":\n    console.log("Up");\n    break;\n  case "s":\n    console.log("Down");\n    break;\n  default:\n    console.log("Not a move key");\n}',
      options: ['Up', 'Down', 'Nothing', 'Not a move key'],
      answer: 3,
      hint: 'Does `"x"` match any case?',
      explain: 'No case matches `"x"`, so the default runs and prints "Not a move key".'
    },
    {
      q: 'What happens if a matching case has no `break`?',
      options: ['JavaScript keeps running into the next case\'s code', 'JavaScript shows an error', 'The switch starts again from the top', 'Nothing: break is just decoration'],
      answer: 0,
      hint: 'It is called fall-through.',
      explain: 'Without `break`, JavaScript falls through and runs the code of the following cases until it reaches a `break` or the end.'
    },
    {
      q: 'Which comparison does switch use to match cases?',
      options: ['==', '>=', '===', '!=='],
      answer: 2,
      hint: 'It is strict.',
      explain: 'switch uses strict equality (`===`), so the value and the type must both match.'
    },
    {
      q: 'What does this print?',
      code: 'let n = "3";\nswitch (n) {\n  case 3:\n    console.log("three");\n    break;\n  default:\n    console.log("no match");\n}',
      options: ['three', 'no match', 'three and no match', 'An error'],
      answer: 1,
      hint: 'Is the text `"3"` strictly equal to the number 3?',
      explain: '`"3" === 3` is false (text versus number), so no case matches and the default prints "no match".'
    }
  ],
  flashcards: [
    { front: 'When is a switch a good choice?', back: 'When comparing one value against a list of exact matches (colours, days, menu choices).' },
    { front: 'What does `break` do in a switch?', back: 'Jumps out of the switch so no more cases run.' },
    { front: 'What is fall-through?', back: 'When a case has no `break`, so the code of the next cases runs too.' },
    { front: 'What is `default` for?', back: 'The catch-all: it runs when no case matches.' },
    { front: 'Does `case "5":` match the number 5?', back: 'No. switch uses `===`, so the type must match too.' }
  ],
  summary: [
    'A `switch` compares one value against a list of exact `case` values, using `===`.',
    'Each `case value:` ends with a colon, and its code usually ends with `break;`.',
    'Forgetting `break` causes **fall-through**: the next cases run too.',
    '`default` is the catch-all, like the final `else`.',
    'Use switch for exact matches; use if / else if for ranges and combined conditions.'
  ]
});
