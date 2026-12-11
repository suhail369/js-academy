JSA.lesson({
  id: 'l3-8',
  title: 'Real-Life Decision Programs',
  objectives: [
    'Explain **truthy** and **falsy** values and name the six falsy values.',
    'Use a value such as a name or a number directly as a condition, e.g. `if (nickname) { … }`.',
    'Write the ternary operator `condition ? valueIfTrue : valueIfFalse` to choose between two values in one line.',
    'Plan, build and test a complete program that makes several decisions.'
  ],
  explanation: [
    'You now have a whole toolbox: comparisons, if / else if / else, `&&` `||` `!`, nesting and switch. In this lesson we add two final tools, then put everything together into real programs.',
    '**Truthy and falsy.** A condition does not *have* to be a boolean. If you put any value in the round brackets, JavaScript decides whether it counts as "yes" (**truthy**) or "no" (**falsy**).',
    'There are only **six falsy values** to learn: `false`, `0`, `""` (an **empty string**, text with nothing in it), `null`, `undefined` and `NaN`. **Everything else is truthy**, including `"0"`, `"false"`, `" "` (a single space) and negative numbers!',
    'This gives you handy shortcuts. `if (nickname)` means "if a nickname was typed in": an empty string is falsy, so the else runs when the box is empty. `if (goals)` means "if there was at least one goal", because 0 is falsy.',
    '**The ternary operator** is a mini if/else that gives back a **value**. It has three parts: `condition ? valueIfTrue : valueIfFalse`. Read the `?` as "then" and the `:` as "otherwise". For example: `let word = goals === 1 ? "goal" : "goals";`',
    'Use the ternary for **short choices between two values**, like picking a word or a number. For anything with several steps, or more than two options, a normal if/else is clearer.',
    '**Building a real program.** Professional programmers plan before they type: (1) list the **inputs** (the variables at the top); (2) write the rules in plain English; (3) turn each rule into a decision; (4) **test** with several different inputs, especially boundary values. Each set of inputs you try is called a **test case**.'
  ],
  keyTerms: [
    { term: 'truthy', meaning: 'A value that counts as "yes" when used as a condition. Every value is truthy except the six falsy ones.' },
    { term: 'falsy', meaning: 'A value that counts as "no" in a condition: `false`, `0`, `""`, `null`, `undefined` and `NaN`.' },
    { term: 'empty string', meaning: 'Text with nothing inside it: `""`. Its length is 0 and it is falsy.' },
    { term: 'ternary operator', meaning: 'A one-line choice between two values: `condition ? valueIfTrue : valueIfFalse`.' },
    { term: 'test case', meaning: 'One set of input values you try, to check that the program does the right thing.' }
  ],
  realLife: {
    emoji: '⚽',
    title: 'The football results on TV',
    text: 'After a match, the results graphic on TV makes lots of decisions in a split second: **who won**, or was it a draw? Should it say "1 goal" or "2 goals"? How many league **points** does each team get (3 for a win, 1 for a draw, 0 for a loss)? Has a man or woman of the match been chosen yet? Each one is a small decision. Put together, they make a complete program, which is exactly what you will build today.'
  },
  visual: [
    {
      type: 'cards',
      caption: 'The six falsy values. Every other value is truthy.',
      items: [
        { emoji: '❌', title: 'false', text: 'The boolean false itself.' },
        { emoji: '0️⃣', title: '0', text: 'The number zero.' },
        { emoji: '📭', title: '""', text: 'An empty string: text with nothing in it.' },
        { emoji: '🕳️', title: 'null', text: '"Deliberately empty."' },
        { emoji: '❓', title: 'undefined', text: '"No value has been given yet."' },
        { emoji: '🤯', title: 'NaN', text: '"Not a Number": the result of a failed sum, like `Number("hi")`.' }
      ]
    },
    {
      type: 'compare',
      caption: 'The same choice written two ways',
      columns: [
        { title: 'if / else', emoji: '🪧', points: ['let word = "";', 'if (goals === 1) { word = "goal"; }', 'else { word = "goals"; }', 'Best for actions and longer logic'] },
        { title: 'Ternary', emoji: '⚡', points: ['let word = goals === 1 ? "goal" : "goals";', 'One line that gives back a value', 'Best for choosing between two values'] }
      ]
    },
    {
      type: 'steps',
      caption: 'How to plan a decision program',
      items: [
        { title: 'Inputs', text: 'List the variables the program needs at the top, e.g. `homeGoals`, `awayGoals`.' },
        { title: 'Rules', text: 'Write the rules in plain English first: "3 points for a win, 1 for a draw".' },
        { title: 'Code', text: 'Turn each rule into an if/else, an else-if chain, a switch or a ternary.' },
        { title: 'Test', text: 'Change the inputs and run again: a win, a draw, a loss, 0 goals, 1 goal.' }
      ]
    }
  ],
  syntax: {
    code: '// Truthy / falsy: any value can be a condition\nif (value) {\n  // runs when value is truthy\n}\n\n// Ternary operator: choose between two values\nlet result = condition ? valueIfTrue : valueIfFalse;',
    notes: [
      'Falsy values: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Everything else is truthy.',
      'A ternary needs all three parts: the condition, `?` and a value, `:` and a value.',
      'A ternary *gives back a value*: store it in a variable or print it.',
      'Keep ternaries short. For more than two options, use if / else if.'
    ]
  },
  example: {
    title: 'Football match report',
    code: `// Inputs: change these and run again!
let homeTeam = "Riverside Rovers";
let awayTeam = "Hilltop United";
let homeGoals = 3;
let awayGoals = 1;
let playerOfMatch = ""; // try "Kofi"

// 1. Who won?
let result = "";
if (homeGoals > awayGoals) {
  result = homeTeam + " win!";
} else if (homeGoals < awayGoals) {
  result = awayTeam + " win!";
} else {
  result = "It is a draw!";
}
console.log(result);

// 2. League points for the home team
let homePoints = 0;
if (homeGoals > awayGoals) {
  homePoints = 3;
} else if (homeGoals === awayGoals) {
  homePoints = 1;
}
console.log(homeTeam + " get " + homePoints + " points.");

// 3. "goal" or "goals"? A ternary picks the word.
let totalGoals = homeGoals + awayGoals;
let goalWord = totalGoals === 1 ? "goal" : "goals";
console.log("There were " + totalGoals + " " + goalWord + " in the match.");

// 4. Truthy / falsy: has a player of the match been chosen?
if (playerOfMatch) {
  console.log("Player of the match: " + playerOfMatch);
} else {
  console.log("Player of the match: not chosen yet");
}

// 5. Big win banner for a 3-goal difference
let difference = homeGoals - awayGoals;
if (difference >= 3 || difference <= -3) {
  console.log("BIG WIN!");
}`,
    output: `Riverside Rovers win!
Riverside Rovers get 3 points.
There were 4 goals in the match.
Player of the match: not chosen yet`
  },
  lineByLine: [
    { code: 'let playerOfMatch = "";', explain: 'An **empty string**: nobody has been chosen yet. Empty strings are falsy, which matters in step 4.' },
    { code: 'if (homeGoals > awayGoals) {', explain: 'Step 1 is an else-if chain with three outcomes: home win, away win, or (the catch-all) a draw. `3 > 1`, so the home team wins.' },
    { code: 'let homePoints = 0;', explain: 'Start with 0, the points for a loss. The chain below only changes it for a win (3) or a draw (1), so a loss needs no `else`.' },
    { code: 'let goalWord = totalGoals === 1 ? "goal" : "goals";', explain: 'The ternary. Is the total exactly 1? Then "goal", otherwise "goals". 4 is not 1, so `goalWord` holds `"goals"`.' },
    { code: 'if (playerOfMatch) {', explain: 'Truthy/falsy in action. `""` is falsy, so the else branch prints "not chosen yet". Put a name in the variable and the if branch runs instead.' },
    { code: 'if (difference >= 3 || difference <= -3) {', explain: 'A 3-goal win for **either** team counts, so we use `||`. Here the difference is 2, so no banner is printed.' }
  ],
  mistakes: [
    {
      title: 'Forgetting that "0" is truthy',
      wrong: `let goalsTyped = "0";
if (goalsTyped) {
  console.log("Someone scored!");
}`,
      right: `let goalsTyped = "0";
if (Number(goalsTyped) > 0) {
  console.log("Someone scored!");
}`,
      why: '`"0"` is a string with one character in it, so it is **not** empty and therefore truthy. Only the *number* 0 is falsy. Typed input is always text, so convert it with `Number()` and compare properly.'
    },
    {
      title: 'Treating a real 0 as "nothing"',
      wrong: `let score = 0;
if (score) {
  console.log("Score: " + score);
} else {
  console.log("No score entered yet.");
}`,
      right: `let score = 0;
if (score >= 0) {
  console.log("Score: " + score);
} else {
  console.log("No score entered yet.");
}`,
      why: '0 is falsy, so `if (score)` treats a perfectly good score of 0 as if no score was entered. Truthy shortcuts are great for "is this text empty?", but when 0 is a meaningful value, write an exact comparison instead.'
    },
    {
      title: 'Leaving out part of the ternary',
      wrong: `let goals = 2;
let word = goals === 1 ? "goal";`,
      right: `let goals = 2;
let word = goals === 1 ? "goal" : "goals";`,
      why: 'A ternary must always have **both** values: one after `?` and one after `:`. JavaScript needs to know what to give back when the condition is false. Without the `:` part you get a syntax error.'
    },
    {
      title: 'Cramming too much into one ternary',
      wrong: `let result = home > away ? "Win" : home === away ? "Draw" : "Loss";`,
      right: `let result = "";
if (home > away) {
  result = "Win";
} else if (home === away) {
  result = "Draw";
} else {
  result = "Loss";
}`,
      why: 'Chaining ternaries does work, but it is very hard to read and easy to get wrong. A ternary is for **two** options. For three or more, an else-if chain is much clearer.'
    }
  ],
  teacher: {
    overview: 'This is the level\'s "putting it all together" lesson. Two new ideas, **truthy/falsy** (six falsy values, everything else truthy) and the **ternary** (a one-line choice between two values), then the real skill: planning a program from inputs and rules, and testing it with several test cases. The aha moment is seeing a long, realistic program built from small decisions they already understand.',
    script: [
      'Unplugged: the lunchbox game. Show cards: `0`, `""`, `"0"`, `" "`, `null`, `"false"`, `-5`, `NaN`, `"pizza"`, `false`, `undefined`. Students sort them into "falsy (empty lunchbox)" and "truthy (something inside)". Reveal the six falsy ones.',
      'Say: "Only six values are falsy. Learn them like a times table: false, zero, empty string, null, undefined, NaN."',
      'Write `let word = goals === 1 ? "goal" : "goals";` on paper. Read it aloud: "Is goals 1? Then goal, otherwise goals." Rewrite it as an if/else next to it.',
      'Open the example. Before running, ask them to predict all four lines. Then run test cases together: 0–0 (draw, 0 goals), 1–0 (1 goal!), 0–4 (away win and big win banner), and `playerOfMatch = "Kofi"`.',
      'Discuss the planning steps: inputs → rules in English → code → test. Ask: "Which test case checks the goal/goals word?" (A 1–0 or 0–1 score.)',
      'Show the "0 is falsy" score mistake. Ask: "When is the truthy shortcut a bad idea?"',
      'Practice questions, the challenge (a full pet-care program) and the mini quiz. This is a good time for a Level 3 review conversation.'
    ],
    questionsToAsk: [
      'Name the six falsy values. (`false`, `0`, `""`, `null`, `undefined`, `NaN`.)',
      'Is `"0"` truthy or falsy? Why? (Truthy: it is a non-empty string.)',
      'What does `x > 5 ? "big" : "small"` give when x is 5? (`"small"`, because `5 > 5` is false.)',
      'When should you use if / else instead of a ternary? (For more than two options, or when you need to do actions rather than choose a value.)',
      'Why do we test a program with lots of different inputs? (To check every branch works, especially the boundary values.)'
    ],
    watchFor: [
      'Believing `"0"`, `"false"` or `" "` are falsy.',
      'Using `if (score)` when 0 is a valid score.',
      'Forgetting the `:` part of a ternary, or swapping the two values.',
      'Only testing one set of inputs and assuming the program works.'
    ],
    explorerTips: 'Spend most of the time on truthy/falsy with the lunchbox cards and on a single ternary at a time. Let them build the football report one numbered step at a time, running after each step. Give a printed list of the six falsy values to keep by the keyboard.',
    challengerTips: 'Show the `||` default trick (`nickname || "Player 1"`) and `!!value` from the deeper section. Ask them to add away-team points and a goal-difference line to the football report, and then to design their own decision program from scratch: inputs, rules in English, code, and at least four test cases.'
  },
  explorer: {
    analogy: '**Truthy and falsy is like asking: "Is there anything in the lunchbox?"**\n\n- An empty lunchbox (`""`), zero sandwiches (`0`), or no lunchbox at all (`null`, `undefined`) → **falsy**, "nothing there".\n- Anything inside, even one sad crust (`"0"`, `" "`, `-5`) → **truthy**, "something there".\n\n**The ternary is a two-way signpost.** `isSunny ? "beach" : "museum"`: the signpost reads the question (is it sunny?) and points you **left** to the beach or **right** to the museum. Always exactly one of the two.'
  },
  challenger: {
    deeper: '`||` and `&&` do not always give back `true` or `false`: they give back **one of the two values**. `a || b` gives back `a` if `a` is truthy, otherwise `b`. That makes `nickname || "Player 1"` a neat way to set a **default value**: if `nickname` is empty, you get `"Player 1"`. (Careful: it also replaces a meaningful `0`.) To see whether any value is truthy, flip it twice with `!!`: the first `!` turns it into a boolean and flips it, and the second flips it back. A ternary can also go straight inside `console.log` because it is just a value.',
    code: `let nickname = "";
let displayName = nickname || "Player 1";
console.log(displayName);

console.log(!!"hello");
console.log(!!0);
console.log(!!"0");
console.log(!!NaN);

let cakesLeft = 2;
console.log(cakesLeft > 0 ? "Cake for everyone!" : "All gone!");`,
    output: `Player 1
true
false
true
false
Cake for everyone!`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which of these values is **falsy**?',
      options: ['"0"', '" "', '0', '"false"'],
      answer: 2,
      hints: ['Three of them are strings with something inside. Look for the one that is not a string.'],
      solution: 'The **number** `0` is falsy. `"0"`, `" "` and `"false"` are all non-empty strings, so they are truthy, even though they look like "nothing".'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `let username = "";
if (username) {
  console.log("Welcome back, " + username + "!");
} else {
  console.log("Please choose a username.");
}`,
      answer: 'Please choose a username.',
      hints: ['Is an empty string truthy or falsy?'],
      solution: '`""` is falsy, so the else branch runs: **Please choose a username.**'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: the string `"false"` is falsy.',
      answer: false,
      hints: ['It is a string. Is it empty?'],
      solution: '**False.** `"false"` is a string with five letters in it, so it is truthy. Only the boolean `false` (no quotes) is falsy.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the two symbols of the ternary operator so a team with 10 or more points is "qualified".',
      code: `let points = 12;
let teamStatus = points >= 10 ___ "qualified" ___ "not qualified";
console.log(teamStatus);`,
      blanks: [['?'], [':']],
      output: 'qualified',
      hints: ['The first symbol means "then", the second means "otherwise".'],
      solution: '`points >= 10 ? "qualified" : "not qualified"`. `12 >= 10` is true, so the value after `?` is chosen and it prints **qualified**.'
    },
    {
      id: 'p5', type: 'error',
      q: 'This code will not run. What is wrong?',
      code: `let apples = 1;
let word = apples === 1 ? "apple" "apples";
console.log(apples + " " + word);`,
      options: [
        'The `?` should be a `!`.',
        '`apples` must be text.',
        'You cannot store a ternary in a variable.',
        'The `:` between the two values is missing.'
      ],
      answer: 3,
      solutionCode: `let apples = 1;
let word = apples === 1 ? "apple" : "apples";
console.log(apples + " " + word);`,
      output: '1 apple',
      hints: ['A ternary has three parts. Count the symbols.', 'What separates the "true" value from the "false" value?'],
      solution: 'The colon is missing. A ternary is `condition ? valueIfTrue : valueIfFalse`. With the `:` added, `1 === 1` is true and it prints **1 apple**.'
    },
    {
      id: 'p6', type: 'code',
      q: '**Plural helper.** Using `let cats = 3;`, use a **ternary** to store `"cat"` or `"cats"` in a variable called `word`, then print `I have 3 cats`.',
      starter: `let cats = 3;

// Use a ternary to choose the word, then print the sentence
`,
      solutionCode: `let cats = 3;

let word = cats === 1 ? "cat" : "cats";
console.log("I have " + cats + " " + word);`,
      check: { output: 'I have 3 cats' },
      hints: ['Only 1 uses the singular word "cat".', 'Pattern: `let word = cats === 1 ? ... : ...;`', 'Join the sentence with `+`, and remember the spaces.'],
      solution: '`cats === 1 ? "cat" : "cats"` gives `"cats"` because 3 is not 1. The sentence is joined with `+`: **I have 3 cats**. Try 1 (I have 1 cat) and 0 (I have 0 cats).'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let coins = 0;
if (coins) {
  console.log("You can buy something!");
} else {
  console.log("Your purse is empty.");
}`,
      options: ['You can buy something!', 'Your purse is empty.', '0', 'Nothing'],
      answer: 1,
      hints: ['Is the number 0 truthy or falsy?'],
      solution: '`0` is falsy, so the else branch runs: **Your purse is empty.**'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let isBirthday = true;
console.log(isBirthday ? "Cake!" : "Fruit.");`,
      answer: 'Cake!',
      hints: ['If the condition is true, the value straight after `?` is used.'],
      solution: '`isBirthday` is true, so the ternary gives back the first value: **Cake!**'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'Truthy or falsy? Work out each line. What is printed?',
      code: `let a = " ";
let b = 0;
let c = "0";
let d = null;
console.log(a ? "yes" : "no");
console.log(b ? "yes" : "no");
console.log(c ? "yes" : "no");
console.log(d ? "yes" : "no");`,
      answer: 'yes\nno\nyes\nno',
      hints: ['A space is a character, so is `" "` empty?', 'Only six values are falsy. Which of these four are on the list?'],
      solution: '`" "` is a non-empty string (**yes**). `0` is falsy (**no**). `"0"` is a non-empty string (**yes**). `null` is falsy (**no**).'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'The player did not type a name (`let typedName = "";`). Create `displayName` so that it holds the typed name if there is one, or `"Guest"` if it is empty. Then print `Hello, Guest!`. Make it work for real names too.',
      starter: `let typedName = "";

// Create displayName, then print the greeting
`,
      solutionCode: `let typedName = "";

let displayName = typedName ? typedName : "Guest";
console.log("Hello, " + displayName + "!");`,
      check: { output: 'Hello, Guest!' },
      hints: ['An empty string is falsy, so you can use `typedName` itself as the condition.', 'A ternary fits nicely: `typedName ? ... : "Guest"`. (Or try the `||` trick from the deeper section.)'],
      solution: '`typedName ? typedName : "Guest"` uses the name when it is truthy (not empty) and `"Guest"` otherwise, so it prints **Hello, Guest!** `typedName || "Guest"` does the same job. Set `typedName = "Mei"` and it prints "Hello, Mei!".'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Hamster care assistant.** Write a complete decision program using the starter inputs. Print these five lines:\n- `Care report for Nibbles`: but if `petName` is empty, `Care report for your hamster` (use truthy/falsy)\n- `Food: feed now!` if it has been **8 or more** hours since feeding, otherwise `Food: fine for now` (use a **ternary**)\n- Water, using a **switch** on `waterBottle`: `"full"` → `Water: full`, `"half"` → `Water: top up soon`, `"empty"` → `Water: refill NOW!`, anything else → `Water: check the bottle`\n- Cage, using an **else-if chain**: 7 or more days → `Cage: clean today`, 5 or more → `Cage: clean in a day or two`, otherwise `Cage: nice and tidy`\n- `Urgent jobs to do!` if it needs feeding **or** the water is empty, otherwise `Nothing urgent.`',
    starter: `let petName = "Nibbles";
let hoursSinceFed = 9;
let waterBottle = "half";   // "full", "half" or "empty"
let cageCleanedDaysAgo = 8;

// 1. Name (truthy / falsy)

// 2. Food (ternary)

// 3. Water (switch)

// 4. Cage (else-if chain)

// 5. Urgent? (||)
`,
    solutionCode: `let petName = "Nibbles";
let hoursSinceFed = 9;
let waterBottle = "half";
let cageCleanedDaysAgo = 8;

// 1. Name (truthy / falsy)
if (petName) {
  console.log("Care report for " + petName);
} else {
  console.log("Care report for your hamster");
}

// 2. Food (ternary)
let foodMessage = hoursSinceFed >= 8 ? "Food: feed now!" : "Food: fine for now";
console.log(foodMessage);

// 3. Water (switch)
switch (waterBottle) {
  case "full":
    console.log("Water: full");
    break;
  case "half":
    console.log("Water: top up soon");
    break;
  case "empty":
    console.log("Water: refill NOW!");
    break;
  default:
    console.log("Water: check the bottle");
}

// 4. Cage (else-if chain)
if (cageCleanedDaysAgo >= 7) {
  console.log("Cage: clean today");
} else if (cageCleanedDaysAgo >= 5) {
  console.log("Cage: clean in a day or two");
} else {
  console.log("Cage: nice and tidy");
}

// 5. Urgent? (||)
if (hoursSinceFed >= 8 || waterBottle === "empty") {
  console.log("Urgent jobs to do!");
} else {
  console.log("Nothing urgent.");
}`,
    check: { output: 'Care report for Nibbles\nFood: feed now!\nWater: top up soon\nCage: clean today\nUrgent jobs to do!' },
    hints: [
      'Build it one numbered step at a time, and run after each step to check.',
      'Step 1: `if (petName)` is true when the name is not empty. Step 2: `hoursSinceFed >= 8 ? "..." : "..."`.',
      'Step 4: check 7 before 5. Step 5: either reason makes it urgent, so use `||`.'
    ],
    solution: 'Each step uses a different tool: truthy/falsy for the name (`"Nibbles"` is truthy), a ternary for food (9 is 8 or more, so "feed now!"), a switch for the water (`"half"` → "top up soon"), an else-if chain for the cage (8 is 7 or more → "clean today", checked biggest first), and `||` for urgency (feeding is overdue, so it is urgent). Test it with `petName = ""`, `hoursSinceFed = 3`, `waterBottle = "empty"` and `cageCleanedDaysAgo = 2` to see every other branch.'
  },
  quiz: [
    {
      q: 'Which of these values is truthy?',
      options: ['0', '""', '"hello"', 'null'],
      answer: 2,
      hint: 'Only one of them is not on the list of six falsy values.',
      explain: '`"hello"` is a non-empty string, so it is truthy. `0`, `""` and `null` are all falsy.'
    },
    {
      q: 'What does this print?',
      code: 'let goals = 1;\nconsole.log(goals === 1 ? "goal" : "goals");',
      options: ['goals', 'goal', 'true', '1 goal'],
      answer: 1,
      hint: 'Is the condition true? Then the value after `?` is used.',
      explain: '`goals === 1` is true, so the ternary gives back `"goal"`.'
    },
    {
      q: 'How many falsy values are there in JavaScript?',
      options: ['Six', 'Two', 'Ten', 'Hundreds'],
      answer: 0,
      hint: 'false, 0, "", null, undefined, …',
      explain: 'There are six: `false`, `0`, `""`, `null`, `undefined` and `NaN`. Everything else is truthy.'
    },
    {
      q: 'In `a ? b : c`, when is `c` the result?',
      options: ['When a is truthy', 'When b is falsy', 'Always', 'When a is falsy'],
      answer: 3,
      hint: 'Read `:` as "otherwise".',
      explain: 'The value after `:` is chosen when the condition `a` is falsy.'
    },
    {
      q: 'What does this print?',
      code: 'let nickname = "";\nif (nickname) {\n  console.log("Hi " + nickname);\n} else {\n  console.log("Who are you?");\n}',
      options: ['Hi ', 'Who are you?', 'An error', 'Nothing'],
      answer: 1,
      hint: 'Is an empty string truthy or falsy?',
      explain: 'An empty string is falsy, so the else branch prints "Who are you?".'
    }
  ],
  flashcards: [
    { front: 'Name the six falsy values.', back: '`false`, `0`, `""`, `null`, `undefined`, `NaN`.' },
    { front: 'Is `"0"` truthy or falsy?', back: 'Truthy: it is a non-empty string.' },
    { front: 'How do you read `a ? b : c`?', back: '"If a, then b, otherwise c."' },
    { front: 'When should you use a ternary?', back: 'For a short choice between two values. Use if/else for more options or longer logic.' },
    { front: 'What are the four steps to plan a decision program?', back: 'Inputs → rules in plain English → code → test with several test cases.' }
  ],
  summary: [
    'Any value can be a condition: **truthy** values count as yes, **falsy** values count as no.',
    'The six falsy values are `false`, `0`, `""`, `null`, `undefined` and `NaN`. Everything else, even `"0"`, is truthy.',
    'The ternary `condition ? valueIfTrue : valueIfFalse` chooses between two values in one line.',
    'Use truthy shortcuts carefully: when 0 is a real value, compare it properly.',
    'Real programs are built from many small decisions: plan the inputs and rules, then test with several test cases.'
  ]
});
