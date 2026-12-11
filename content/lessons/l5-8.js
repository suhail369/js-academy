JSA.lesson({
  id: 'l5-8',
  title: 'Scope',
  objectives: [
    'Explain what **scope** means: the part of a program where a variable can be seen and used.',
    'Tell the difference between global scope, function scope and block scope.',
    'Predict which variables a line of code can reach, using the rule "inside can see out, outside cannot see in".',
    'Explain why keeping variables local (inside functions) is a good habit.',
    'Challenger: explain what shadowing is.'
  ],
  explanation: [
    'Every variable has a **home**. **Scope** is the area of the code where a variable exists and can be used. Outside that area, it is as if the variable was never made.',
    '**Global scope:** a variable created outside every function and every `{ }` block is a **global variable**. Every part of the program can see it and use it — even code inside functions.',
    '**Function scope:** a variable created inside a function — and every parameter — is a **local variable**. It only exists inside that function, and only while the function is running. Try to use it outside and you get *"ReferenceError: … is not defined"*. Every call gets **fresh** local variables, starting again from scratch.',
    '**Block scope:** a variable made with `let` or `const` inside **any** pair of curly brackets — an `if` block, a loop, a function — only lives inside those brackets. That is why the `i` in `for (let i = 0; …)` disappears once the loop ends.',
    'The golden rule: **inside can see out, outside cannot see in.** Code inside a function can use global variables, but code outside cannot reach the function\'s local variables. Think of tinted car windows: the people inside can see out, but nobody outside can see in.',
    'Why is local good?\n- **No clashes:** two functions can each have their own `count` without interfering.\n- **Easier to understand:** everything a function needs is right there, or arrives through its parameters.\n- **Tidy:** local variables are thrown away when the function ends.\nSo the best habit is: get information **in** through parameters, and send answers **out** with `return`, instead of reaching out to change global variables.'
  ],
  keyTerms: [
    { term: 'scope', meaning: 'The part of a program where a variable exists and can be used.' },
    { term: 'global variable', meaning: 'A variable made outside every function and block. It can be used anywhere in the program.' },
    { term: 'local variable', meaning: 'A variable made inside a function (or a parameter). It only exists inside that function.' },
    { term: 'block scope', meaning: 'Variables made with `let` or `const` inside `{ }` only exist inside those curly brackets.' },
    { term: 'shadowing', meaning: 'Challenger: when an inner variable has the same name as an outer one and hides it inside the inner scope.' }
  ],
  realLife: {
    emoji: '🏫',
    title: 'Noticeboards, classrooms and pencil cases',
    text: 'In a school, the **main hall noticeboard** can be read from everywhere — it is global. Each **classroom whiteboard** can only be seen by people inside that classroom — it is local to the room (function scope). And the **sticky note inside your pencil case** can only be seen when that pencil case is open — it is block scope. A student in Room 4 can walk out and read the hall noticeboard (inside can see out), but someone standing in the hall cannot read Room 4\'s whiteboard (outside cannot see in). And Room 4 and Room 5 can both have a whiteboard that says "Homework" without any mix-up.'
  },
  visual: [
    {
      type: 'nest',
      caption: 'Scopes are nested boxes. Code can look outwards, never inwards.',
      root: {
        label: 'Global scope',
        items: ['const school = "Starfall Academy"', 'function castSpell(spell)'],
        children: [
          {
            label: 'Function scope: castSpell',
            items: ['spell (parameter)', 'let power = 50'],
            children: [
              { label: 'Block scope: if (power > 40) { … }', items: ['let bonus = 10'] }
            ]
          }
        ]
      }
    },
    {
      type: 'table',
      caption: 'Who can see which variable?',
      headers: ['Variable', 'Global code', 'Inside castSpell', 'Inside the if block'],
      rows: [
        ['school', '✅ yes', '✅ yes', '✅ yes'],
        ['spell, power', '❌ no', '✅ yes', '✅ yes'],
        ['bonus', '❌ no', '❌ no (outside the block)', '✅ yes']
      ]
    }
  ],
  syntax: {
    code: `let globalThing = "everyone can see me";       // global scope

function myFunction(param) {                    // param is local
  let localThing = "only inside myFunction";    // function scope

  if (param > 0) {
    let blockThing = "only inside these { }";   // block scope
  }
}`,
    notes: [
      'Variables made outside every function and block are **global**.',
      'Variables made inside a function, and its parameters, are **local** to that function.',
      '`let` and `const` made inside any `{ }` only live inside those curly brackets.',
      'Inner code can use outer variables; outer code cannot use inner ones.'
    ]
  },
  example: {
    title: 'Wizard school spells',
    code: `const school = "Starfall Academy";

function castSpell(spell) {
  let power = 50;
  console.log("Casting " + spell + " at " + school + ". Power: " + power);

  if (power > 40) {
    let bonus = 10;
    power = power + bonus;
    console.log("Bonus magic! Power is now " + power);
  }

  console.log("Final power: " + power);
}

castSpell("levitation");
castSpell("invisibility");

console.log(school);
console.log(typeof power);`,
    output: `Casting levitation at Starfall Academy. Power: 50
Bonus magic! Power is now 60
Final power: 60
Casting invisibility at Starfall Academy. Power: 50
Bonus magic! Power is now 60
Final power: 60
Starfall Academy
undefined`
  },
  lineByLine: [
    { code: 'const school = "Starfall Academy";', explain: 'Made outside every function, so it is **global**. Every part of the program can use it.' },
    { code: 'function castSpell(spell) {', explain: 'The parameter `spell` is **local** to `castSpell` — it only exists while the function runs.' },
    { code: 'let power = 50;', explain: 'A **local** variable. It is created fresh, starting at 50, every time `castSpell` is called.' },
    { code: 'console.log("Casting " + spell + " at " + school + ". Power: " + power);', explain: 'Inside can see out: the function uses its own `spell` and `power`, **and** the global `school`.' },
    { code: 'let bonus = 10;', explain: 'Made inside the `if` block, so it only exists between that `{` and `}` (block scope).' },
    { code: 'power = power + bonus;', explain: 'The block can see out to `power` and change it. No `let`, so this updates the existing local `power`.' },
    { code: 'castSpell("invisibility");', explain: 'The second call starts with a **brand-new** `power` of 50 — the 60 from the last call was thrown away when that call ended.' },
    { code: 'console.log(typeof power);', explain: 'Out here there is no `power` at all — it lived only inside the function. `typeof` is a safe way to check: it says `undefined` instead of crashing. (Writing `console.log(power);` here would give a ReferenceError.)' }
  ],
  mistakes: [
    {
      title: 'Using a local variable outside its function',
      wrong: `function brewPotion() {
  let bubbles = 7;
}
brewPotion();
console.log(bubbles);`,
      right: `function brewPotion() {
  let bubbles = 7;
  return bubbles;
}
let result = brewPotion();
console.log(result);`,
      why: '`bubbles` only exists inside `brewPotion`, so the outside code gets *"ReferenceError: bubbles is not defined"*. To get a value out of a function, **return** it and catch it in a variable.'
    },
    {
      title: 'Using a block variable after its block',
      wrong: `let wand = "oak";
if (wand === "oak") {
  let message = "Strong wand!";
}
console.log(message);`,
      right: `let wand = "oak";
let message = "Ordinary wand.";
if (wand === "oak") {
  message = "Strong wand!";
}
console.log(message);`,
      why: '`message` was made with `let` **inside** the `if` block, so it vanishes at the `}`. Create the variable *before* the block, then just change it inside (without `let`).'
    },
    {
      title: 'Using a loop counter after the loop',
      wrong: `for (let i = 1; i <= 3; i++) {
  console.log("Spell " + i);
}
console.log("Last spell was " + i);`,
      right: `let last = 0;
for (let i = 1; i <= 3; i++) {
  console.log("Spell " + i);
  last = i;
}
console.log("Last spell was " + last);`,
      why: 'The `i` made in `for (let i = …)` belongs to the loop\'s block and disappears when the loop ends, causing a ReferenceError. Keep the value in a variable created before the loop.'
    },
    {
      title: 'Accidentally making a new variable with the same name',
      wrong: `let level = 1;
function levelUp() {
  let level = 2;
}
levelUp();
console.log(level);`,
      right: `function levelUp(level) {
  return level + 1;
}
let level = 1;
level = levelUp(level);
console.log(level);`,
      why: 'The wrong version prints **1**, not 2. The `let` inside the function creates a *new, local* `level` that hides the global one (this is called **shadowing**), and it is thrown away when the function ends. Pass the value in and return the new value instead.'
    }
  ],
  teacher: {
    overview: 'Scope answers the question "**where does this variable live?**" The rule to drill is **inside can see out, outside cannot see in**. Students should leave able to predict a ReferenceError when a local or block variable is used outside, and able to say why local variables are a good idea. Shadowing is for Challengers, but the "accidental `let`" mistake is worth showing to everyone.',
    script: [
      'Unplugged: draw three nested boxes on paper: **Global**, inside it **castSpell**, inside that **if block**. Write variables in each box. Say: "Each box is a scope. Variables live in the box where they were made."',
      'Put a finger in the innermost box and say: "From here I can look outwards and see everything in the bigger boxes." Put a finger in the outer box: "From here I cannot see into the smaller boxes." Teach the rule: **inside can see out, outside cannot see in.**',
      'Show the example. Before running, ask: "Will the second call start with power 50 or 60?" (50 — every call gets fresh local variables.) Run it and check.',
      'Change the last line to `console.log(power);` and run it. Read the ReferenceError together. Say: "`power` lived in the function\'s box. Out here it does not exist."',
      'Show the block-scope mistake with `message`. Ask them to fix it by creating the variable before the `if`.',
      'Ask: "Why might it be a good thing that variables are hidden inside functions?" Collect ideas, then summarise: no clashes, easier to understand, tidy.',
      'Practice questions. Challengers do the shadowing questions (p10, p11).',
      'Quiz. Exit ticket: draw the nested boxes for a tiny program and label where each variable lives.'
    ],
    questionsToAsk: [
      'What is scope? (The part of the program where a variable can be seen and used.)',
      'Can code inside a function use a global variable? (Yes — inside can see out.)',
      'Can code outside a function use a variable made inside it? (No — you get a ReferenceError.)',
      'If a function makes `let count = 0;` and is called three times, does `count` keep growing between calls? (No — each call starts fresh.)'
    ],
    watchFor: [
      'Expecting a local variable to keep its value between calls.',
      'Writing `let` again inside a function or block when they meant to change an outer variable (accidental shadowing).',
      'Thinking `typeof power` returning `"undefined"` means `power` exists with the value `undefined`. Explain that here it means "there is no such variable in this scope".',
      'Making everything global "to be safe". Encourage parameters in and `return` out.'
    ],
    explorerTips: 'Use real boxes or envelopes nested inside each other, with paper slips for variables. Let them physically "look" from inner boxes outwards. Stick to two levels (global and function) first, and only add block scope once that is solid. Lots of short predict-the-output questions.',
    challengerTips: 'Introduce shadowing with the Challenger section and p10/p11, including a parameter shadowing a global. Discuss why changing global variables from inside functions makes programs harder to debug, and have them refactor a global-changing function into one that takes parameters and returns a value.'
  },
  explorer: {
    analogy: 'Think of your **home**.\n\n- The **TV in the living room** is global: everyone in the house can watch it.\n- Your **diary in your bedroom** is local to your room: only someone inside your room can read it.\n- The **locked box under your bed** is like block scope: only open inside that box.\n\nYou can walk out of your bedroom to watch the TV (**inside can see out**). But someone in the living room cannot read your diary (**outside cannot see in**).'
  },
  challenger: {
    deeper: 'When an inner scope creates a variable with the **same name** as an outer one, the inner variable **shadows** (hides) the outer one — but only inside the inner scope. The outer variable is not changed at all. A parameter can shadow a global too. Shadowing is legal, but it often causes confusion, so most programmers avoid reusing names on purpose. Remember the difference: `let colour = …` inside a function creates a **new** local box; `colour = …` without `let` changes the **existing** outer box.',
    code: `let colour = "blue";

function paintWand() {
  let colour = "gold";
  console.log("Inside paintWand:", colour);
}

function dyeRobe(colour) {
  console.log("Robe dyed", colour);
}

paintWand();
dyeRobe("purple");
console.log("Global colour is still:", colour);`,
    output: `Inside paintWand: gold
Robe dyed purple
Global colour is still: blue`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is **scope**?',
      options: [
        'How fast the code runs',
        'The part of the program where a variable can be seen and used',
        'A type of loop',
        'The biggest number a variable can hold'
      ],
      answer: 1,
      hints: ['Think about where a variable "lives".'],
      solution: 'Scope is the part of the program where a variable exists and can be used.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `const castle = "Moonstone Castle";

function welcome() {
  console.log("Welcome to " + castle);
}

welcome();`,
      answer: 'Welcome to Moonstone Castle',
      hints: ['`castle` is global. Can a function see a global variable?'],
      solution: 'Inside can see out: the function uses the global `castle` and prints **Welcome to Moonstone Castle**.'
    },
    {
      id: 'p3', type: 'mcq',
      q: 'Which line will cause a ReferenceError?',
      code: `function makeShield() {
  let strength = 80;
  console.log(strength);
}

makeShield();
console.log(strength);`,
      options: [
        'let strength = 80;',
        'console.log(strength); inside the function',
        'makeShield();',
        'console.log(strength); on the last line'
      ],
      answer: 3,
      hints: ['Where does `strength` live?', 'Which line tries to use it from outside?'],
      solution: '`strength` is local to `makeShield`. Inside the function it can be printed, but the **last line** is outside the function, where `strength` does not exist — ReferenceError.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: a variable made with `let` inside an `if` block can still be used after the block ends.',
      answer: false,
      hints: ['Where do the curly brackets of the `if` block end?'],
      solution: '**False.** `let` and `const` made inside `{ }` only exist inside those curly brackets (block scope).'
    },
    {
      id: 'p5', type: 'predict',
      q: 'The function is called three times. What is printed?',
      code: `function collectGem() {
  let gems = 0;
  gems = gems + 1;
  console.log("Gems:", gems);
}

collectGem();
collectGem();
collectGem();`,
      answer: 'Gems: 1\nGems: 1\nGems: 1',
      hints: ['Where is `gems` created?', 'Does a local variable remember its value from the last call?'],
      solution: '`gems` is local and is created again at 0 on **every** call, then becomes 1. So each call prints **Gems: 1**. To keep a running total you would need a variable outside the function, or better, pass the total in and return the new total.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code gives *"ReferenceError: spell is not defined"*. Why?',
      code: `let mana = 30;
if (mana > 20) {
  let spell = "Fireball";
}
console.log(spell);`,
      options: [
        '`mana` should be a `const`.',
        '`spell` was made with `let` inside the `if` block, so it does not exist after the `}`.',
        '`console.log` cannot print text.',
        'The `if` needs an `else`.'
      ],
      answer: 1,
      solutionCode: `let mana = 30;
let spell = "None";
if (mana > 20) {
  spell = "Fireball";
}
console.log(spell);`,
      output: 'Fireball',
      hints: ['Where are the curly brackets that contain `let spell`?'],
      solution: '`spell` has block scope. Create it **before** the `if` and only change it inside (without `let`). Then the last line can see it and prints **Fireball**.'
    },
    {
      id: 'p7', type: 'code',
      q: 'This program crashes because `colour` is local to `mixPotion`. Fix it: make `mixPotion` **return** the colour, catch the returned value in a variable called `potion`, and print `potion`.',
      starter: 'function mixPotion() {\n  let colour = "green";\n}\n\nmixPotion();\nconsole.log(colour);\n',
      solutionCode: `function mixPotion() {
  let colour = "green";
  return colour;
}

let potion = mixPotion();
console.log(potion);`,
      check: { output: 'green' },
      hints: ['Add a `return` line at the end of the function body.', 'Catch it: `let potion = mixPotion();`'],
      solution: 'Values leave a function through `return`. `return colour;` hands back "green", `let potion = mixPotion();` catches it, and `console.log(potion);` prints **green**.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'A variable made outside all functions and blocks is called…',
      options: ['a local variable', 'a block variable', 'a global variable', 'a parameter'],
      answer: 2,
      hints: ['It can be seen from everywhere — like the hall noticeboard.'],
      solution: 'It is a **global variable**: every part of the program can see it.'
    },
    {
      id: 'p9', type: 'tf', track: 'explorer',
      q: 'True or false: code inside a function can use a global variable.',
      answer: true,
      hints: ['Inside can see…?'],
      solution: '**True.** Inside can see out, so a function can use global variables.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Shadowing! What is printed?',
      code: `let pet = "owl";

function chooseFamiliar() {
  let pet = "cat";
  console.log(pet);
}

chooseFamiliar();
console.log(pet);`,
      answer: 'cat\nowl',
      hints: ['The `let` inside the function makes a brand-new variable.', 'Was the global `pet` ever changed?'],
      solution: 'Inside the function, a new local `pet` ("cat") shadows the global one, so it prints **cat**. The global `pet` was never touched, so the last line prints **owl**.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Trace this very carefully. What is printed?',
      code: `let spellsLeft = 3;

function useSpell() {
  spellsLeft = spellsLeft - 1;
}

function practise(spellsLeft) {
  spellsLeft = spellsLeft + 10;
  console.log("Practice:", spellsLeft);
}

useSpell();
practise(spellsLeft);
console.log("Real:", spellsLeft);`,
      answer: 'Practice: 12\nReal: 2',
      hints: ['`useSpell` has no `let` — which `spellsLeft` does it change?', 'In `practise`, the parameter is a separate local variable that shadows the global one.'],
      solution: '`useSpell` changes the **global** `spellsLeft` from 3 to 2. `practise(2)` receives a copy in its own **parameter** `spellsLeft`, adds 10 and prints **Practice: 12** — but only its local copy changed. The global is still 2: **Real: 2**.'
    },
    {
      id: 'p12', type: 'open', track: 'challenger',
      q: 'Why is it usually better for a function to use **parameters and return values** instead of changing global variables? Give two reasons.',
      hints: ['Imagine 20 functions that can all change the same global variable. One of them has a bug…'],
      solution: 'Any two of: **(1)** You can understand the function by reading just the function — its inputs and output are clear. **(2)** It cannot accidentally break other parts of the program by changing a shared variable. **(3)** Bugs are easier to find, because only the function itself changes its own variables. **(4)** The function is reusable in other programs because it does not depend on particular global variables existing. **(5)** It is easy to test: give inputs, check the returned value.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**The potion lab.** Write a function `brew(ingredient, drops)` that:\n- creates a **local** variable `strength` starting at 0,\n- uses a `for` loop to add 5 to `strength` once for every drop,\n- if `strength` is more than 20, creates a block variable `warning` holding `"Too strong! Add less "` joined with the ingredient, and prints it,\n- **returns** `strength`.\n\nDo not create any variables outside the function. The checker will run:\n`console.log(brew("newt eye", 3));`\n`console.log(brew("dragon scale", 6));`\n`console.log(typeof strength);`',
    starter: 'function brew(ingredient, drops) {\n  // your code here\n}\n',
    solutionCode: `function brew(ingredient, drops) {
  let strength = 0;
  for (let i = 1; i <= drops; i++) {
    strength = strength + 5;
  }
  if (strength > 20) {
    let warning = "Too strong! Add less " + ingredient;
    console.log(warning);
  }
  return strength;
}`,
    check: {
      output: '15\nToo strong! Add less dragon scale\n30\nundefined',
      tests: 'console.log(brew("newt eye", 3));\nconsole.log(brew("dragon scale", 6));\nconsole.log(typeof strength);'
    },
    hints: [
      'Start the body with `let strength = 0;` so it is local.',
      'The loop runs `drops` times: `for (let i = 1; i <= drops; i++)`.',
      'Put `let warning = …` **inside** the `if` block, print it there, and `return strength;` at the very end.'
    ],
    solution: '`strength` is local, so it is created fresh at 0 on each call and the last test proves it does not exist outside (`typeof strength` is `"undefined"`). 3 drops give 15 — no warning. 6 drops give 30, which is more than 20, so the block-scoped `warning` is printed before 30 is returned. The only way the value leaves the function is through `return`.'
  },
  quiz: [
    {
      q: 'Where can a global variable be used?',
      options: ['Only inside functions', 'Everywhere in the program', 'Only on the line it was made', 'Nowhere'],
      answer: 1,
      hint: 'Think of the hall noticeboard.',
      explain: 'A global variable is visible everywhere — in the main program and inside every function.'
    },
    {
      q: 'What happens when this runs?',
      code: 'function hide() {\n  let secret = "shh";\n}\nhide();\nconsole.log(secret);',
      options: ['It prints shh', 'It prints undefined', 'It prints secret', 'ReferenceError: secret is not defined'],
      answer: 3,
      hint: 'Where does `secret` live?',
      explain: '`secret` is local to `hide`. Outside the function it does not exist, so JavaScript throws a ReferenceError.'
    },
    {
      q: 'Which rule about scope is correct?',
      options: [
        'Inside can see out; outside cannot see in',
        'Outside can see in; inside cannot see out',
        'Every line can see every variable',
        'No line can see any variable made on another line'
      ],
      answer: 0,
      hint: 'Tinted car windows.',
      explain: 'Inner code can use outer variables, but outer code cannot use inner (local or block) variables.'
    },
    {
      q: 'What is printed?',
      code: 'let x = 1;\nif (x === 1) {\n  let y = 5;\n  console.log(x + y);\n}',
      options: ['1', '5', '6', 'An error'],
      answer: 2,
      hint: 'The `console.log` is inside the block, so it can see both variables.',
      explain: 'Inside the block, `y` exists and `x` is visible from outside, so it prints 1 + 5 = **6**.'
    },
    {
      q: 'Why are local variables a good idea?',
      options: [
        'They make code run more slowly',
        'They cannot clash with variables in other functions, and they are tidied away when the function ends',
        'They can be seen from everywhere',
        'They can never change'
      ],
      answer: 1,
      hint: 'Two classrooms can both have a whiteboard saying "Homework".',
      explain: 'Local variables keep each function independent: no name clashes, easier to understand, and tidied up automatically.'
    }
  ],
  flashcards: [
    { front: 'What is scope?', back: 'The part of the program where a variable exists and can be used.' },
    { front: 'Global vs local variable?', back: 'Global: made outside all functions, visible everywhere. Local: made inside a function, visible only there.' },
    { front: 'What is block scope?', back: '`let`/`const` made inside `{ }` only exist inside those curly brackets.' },
    { front: 'The golden rule of scope?', back: 'Inside can see out; outside cannot see in.' },
    { front: 'Challenger: what is shadowing?', back: 'An inner variable with the same name as an outer one hides the outer one inside its scope.' }
  ],
  summary: [
    '**Scope** is where a variable lives and can be used.',
    '**Global** variables are visible everywhere; **local** variables (and parameters) only inside their function.',
    '`let` and `const` inside any `{ }` have **block scope** — they vanish at the closing `}`.',
    'Golden rule: **inside can see out, outside cannot see in.** Using a variable outside its scope gives a ReferenceError.',
    'Good habit: values go **in** through parameters and come **out** with `return`.'
  ]
});
