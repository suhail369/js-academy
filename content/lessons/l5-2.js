JSA.lesson({
  id: 'l5-2',
  title: 'Creating Functions',
  objectives: [
    'Write a function declaration using `function`, a name, round brackets `()` and curly brackets `{ }`.',
    'Choose a clear function name that starts with a verb (an action word).',
    'Explain that the **body** is the code inside the curly brackets.',
    'Explain why defining a function does **not** run it.'
  ],
  explanation: [
    'In the last lesson you met functions as named mini-machines. Now it is time to build your own! The most common way is called a **function declaration**.',
    'A function declaration has four parts: `function feedDog() { … }`\n- the keyword **`function`**, which tells JavaScript "I am building a function",\n- the **name**, here `feedDog`,\n- round brackets **`()`** — empty for now (in a later lesson we will put inputs in here),\n- curly brackets **`{ }`** holding the **body**: the instructions the machine follows.',
    'Functions **do** things, so a good name starts with a **verb** (an action word): `feedDog`, `showMenu`, `printBadge`, `playSound`. Names follow the same rules as variable names: camelCase, no spaces, and they cannot start with a digit. A great name tells the reader what the function does without them having to read the body.',
    'The **body** can contain any code you already know: `console.log`, variables, `if` statements, even loops. We indent the body by 2 spaces so it is easy to see which lines belong to the function.',
    'Now the big surprise: **defining a function does not run it!** When JavaScript reads a function declaration, it just remembers the instructions and moves on. Nothing inside the body happens yet. It is like writing a recipe card and putting it in a drawer — no cake appears until somebody follows the recipe.',
    'To make the body run, you **call** the function by writing its name with round brackets: `feedDog();`. So remember: **defining** = building the machine. **Calling** = pressing its button. The next lesson is all about calling.'
  ],
  keyTerms: [
    { term: 'function declaration', meaning: 'The usual way to create a function: the keyword `function`, a name, `()` and a body in `{ }`.' },
    { term: 'define', meaning: 'To create (build) a function so JavaScript knows about it. Defining does not run it.' },
    { term: 'function body', meaning: 'The instructions inside the curly brackets `{ }` of a function. They run each time the function is called.' },
    { term: 'keyword', meaning: 'A word with a special meaning in JavaScript, like `let`, `if` or `function`. You cannot use it as a name.' },
    { term: 'verb', meaning: 'An action word, like *feed*, *show* or *play*. Function names usually start with one.' }
  ],
  realLife: {
    emoji: '🐶',
    title: 'The pet-sitter\'s instruction card',
    text: 'When the family goes away for the weekend, you write a card for the neighbour and stick it on the fridge: **"Feed Biscuit the dog: 1. Fill the bowl with biscuits. 2. Refill the water. 3. Give him a pat."** Writing the card does not feed Biscuit — the card just sits there. Later the neighbour reads the title, follows every step, and Biscuit is fed. On Sunday they follow the same card again. The title is the function\'s **name**, the steps are its **body**, writing the card is **defining** it, and following the card is **calling** it.'
  },
  visual: [
    {
      type: 'steps',
      caption: 'The four parts of a function declaration: function feedDog() { … }',
      items: [
        { title: 'function', text: 'The keyword that tells JavaScript: "I am building a function."' },
        { title: 'feedDog', text: 'The name. Start with a verb and use camelCase.' },
        { title: '( )', text: 'Round brackets. Empty for now, but they must be there.' },
        { title: '{ … }', text: 'Curly brackets around the **body**: the instructions that run each time the function is called.' }
      ]
    },
    {
      type: 'compare',
      caption: 'Defining is not the same as calling',
      columns: [
        { title: 'Defining', emoji: '📝', points: ['`function feedDog() { … }`', 'Builds the machine', 'Writes the instruction card', 'Nothing in the body runs yet'] },
        { title: 'Calling', emoji: '▶️', points: ['`feedDog();`', 'Presses the machine\'s button', 'Follows the instruction card', 'Every line of the body runs now'] }
      ]
    }
  ],
  syntax: {
    code: `function functionName() {
  // body: the instructions
}

functionName();   // call it to make the body run`,
    notes: [
      '`function` is a keyword and is always written in lower case.',
      'The name follows variable-name rules: camelCase, no spaces, cannot start with a digit. Start it with a verb.',
      'The round brackets `()` are needed even when they are empty.',
      'There is no semicolon after the closing `}` of a function declaration.',
      'Defining a function does **not** run it — you must call it with `functionName();`.'
    ]
  },
  example: {
    title: 'The pet-sitter arrives',
    code: `console.log("The pet-sitter arrives.");

function feedDog() {
  console.log("Fill the bowl with biscuits.");
  console.log("Refill the water.");
  console.log("Biscuit wags his tail!");
}

console.log("The instructions are on the fridge.");
feedDog();
console.log("All done for today.");`,
    output: `The pet-sitter arrives.
The instructions are on the fridge.
Fill the bowl with biscuits.
Refill the water.
Biscuit wags his tail!
All done for today.`
  },
  lineByLine: [
    { code: 'console.log("The pet-sitter arrives.");', explain: 'An ordinary line, so it runs straight away and prints first.' },
    { code: 'function feedDog() {', explain: 'Start defining a function called `feedDog`. JavaScript remembers it but does **not** run the body yet.' },
    { code: '  console.log("Fill the bowl with biscuits.");', explain: 'The first instruction in the body. It is indented by 2 spaces to show it belongs to `feedDog`.' },
    { code: '}', explain: 'The closing curly bracket ends the body. No semicolon is needed here.' },
    { code: 'console.log("The instructions are on the fridge.");', explain: 'This prints **second** — proof that the body of `feedDog` was skipped when the function was defined.' },
    { code: 'feedDog();', explain: 'Now we call the function. JavaScript runs all three lines of the body, in order.' },
    { code: 'console.log("All done for today.");', explain: 'After the function finishes, the program carries on with the next line.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the round brackets in the definition',
      wrong: `function feedCat {
  console.log("Here is your fish!");
}`,
      right: `function feedCat() {
  console.log("Here is your fish!");
}`,
      why: 'The round brackets are part of every function declaration, even when they are empty. Without them JavaScript gives a *SyntaxError*.'
    },
    {
      title: 'Defining a function but never calling it',
      wrong: `function waterPlants() {
  console.log("Splash!");
}`,
      right: `function waterPlants() {
  console.log("Splash!");
}

waterPlants();`,
      why: 'The first version prints **nothing** and shows no error — the instruction card is written, but nobody follows it. Defining only builds the machine; you must call it to run the body.'
    },
    {
      title: 'Missing the closing curly bracket',
      wrong: `function showBadge() {
  console.log("Gold star!");

console.log("Done");`,
      right: `function showBadge() {
  console.log("Gold star!");
}

console.log("Done");`,
      why: 'Every `{` needs a matching `}`. Without it, JavaScript reaches the end of the code still waiting for the body to finish and shows *"SyntaxError: Unexpected end of input"*. Indenting the body makes a missing `}` much easier to spot.'
    },
    {
      title: 'Spaces or a starting digit in the name',
      wrong: `function feed fish() {
  console.log("Sprinkle flakes.");
}`,
      right: `function feedFish() {
  console.log("Sprinkle flakes.");
}`,
      why: 'Function names follow the same rules as variable names: no spaces and no digit at the start. Use camelCase instead: `feedFish`.'
    }
  ],
  teacher: {
    overview: 'Two big ideas today: **(1)** the exact shape of a function declaration — `function name() { body }` — and **(2)** that **defining a function does not run it**. The second idea surprises nearly everyone, so make it the "aha" of the lesson by predicting outputs where the function is defined but not yet called.',
    script: [
      'Before the screen: write a pet-care card on paper titled **feedRabbit** with three steps. Stick it on the wall. Ask: "Has the rabbit been fed?" (No!) Say: "Writing instructions is not the same as following them."',
      'Say: "Then I say *feedRabbit!* and you follow the card." Let one student act out the steps. Say: "That is calling the function. The card is the definition."',
      'Show: write `function feedRabbit() { }` on the board and label the four parts: keyword, name, round brackets, curly brackets with the body inside.',
      'Ask: "What would be a bad name for this function?" (`x`, `stuff`, `rabbit food`). Say: "Functions do things, so start with a verb."',
      'Open the lesson example. **Before** running it, ask them to predict the order of the output lines. Then run it and discuss why "The instructions are on the fridge." comes before the feeding lines.',
      'Delete the line `feedDog();` and run again. Ask: "Where did the feeding go?" (Never called.) Put it back.',
      'Show the missing-bracket mistakes one at a time and read the error messages together like detectives.',
      'Give 10–15 minutes of practice. Finish with the quiz and ask: "What is the difference between defining and calling?"'
    ],
    questionsToAsk: [
      'What are the four parts of a function declaration? (The keyword `function`, the name, round brackets, and the body in curly brackets.)',
      'If a program defines a function but never calls it, what does the function print? (Nothing.)',
      'Why should function names usually start with a verb? (Functions do actions, so a verb tells you what the function does.)',
      'Do we need a semicolon after the closing `}` of a function declaration? (No.)'
    ],
    watchFor: [
      'Expecting the function body to run as soon as it is written.',
      'Leaving out `()` in the definition, or putting a semicolon straight after `)` like `function feedDog(); {`.',
      'Unindented bodies that make missing `}` brackets hard to find. Insist on 2-space indentation.'
    ],
    explorerTips: 'Use the paper instruction cards a lot: write the card (define), then "call" it by reading the title aloud. Have them type the example exactly, then change only the messages inside the body. Keep every function to two or three `console.log` lines today.',
    challengerTips: 'Show that a function body can contain loops and `if` statements (practice p10 and the challenge). Then show the hoisting example in the Challenger section — calling a declaration *above* where it is written — and discuss why it still works. Ask them to design two functions that work together.'
  },
  explorer: {
    analogy: 'A function declaration is like making a **sticky note of instructions** for the fridge.\n\n- At the top you write a title, like **feedDog**. That is the name.\n- Under it you write the steps. That is the body.\n- Sticking the note on the fridge is **defining** the function. The dog is still hungry!\n- When someone reads the title and does the steps, that is **calling** the function. Now the dog is fed.'
  },
  challenger: {
    deeper: 'JavaScript reads your whole file *before* running it and remembers every **function declaration** first. This is called **hoisting** — the declarations are "lifted" to the top. That is why you can call a declaration on a line *above* where it is written. It is still good style to define functions first and call them afterwards, because the code is easier to read. (Careful: the arrow functions you will meet in lesson 5.7 are **not** hoisted like this.) A function body can also call *other* functions — so you can build big jobs out of small ones.',
    code: `groomCat();

function groomCat() {
  console.log("Brush, brush, brush!");
  trimClaws();
}

function trimClaws() {
  console.log("Snip, snip!");
}`,
    output: `Brush, brush, brush!
Snip, snip!`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line correctly starts a function declaration called `walkDog`?',
      options: ['function walkDog() {', 'function walkDog {', 'walkDog function() {', 'function = walkDog() {'],
      answer: 0,
      hints: ['The order is: keyword, name, round brackets, curly bracket.'],
      solution: '`function walkDog() {` — first the keyword `function`, then the name, then `()`, then `{` to open the body.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `function sayMeow() {
  console.log("Meow!");
}

console.log("Cat food is ready.");`,
      answer: 'Cat food is ready.',
      hints: ['Is `sayMeow` ever called?'],
      solution: 'Only **Cat food is ready.** is printed. The function `sayMeow` is defined but never called, so its body never runs.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks to define a function called `feedFish` and then call it.',
      code: `___ feedFish() ___
  console.log("Sprinkle the flakes.");
}

feedFish();`,
      blanks: [['function'], ['{']],
      output: 'Sprinkle the flakes.',
      hints: ['Which keyword starts a function declaration?', 'What opens the body? Look at what closes it.'],
      solution: '`function feedFish() {` — the keyword `function` starts the declaration and `{` opens the body. The last line calls it, so it prints **Sprinkle the flakes.**'
    },
    {
      id: 'p4', type: 'mcq',
      q: 'Which is the **best** name for a function that prints a shopping list?',
      options: ['list', 'x', 'printShoppingList', 'shopping list'],
      answer: 2,
      hints: ['A good function name starts with a verb and has no spaces.'],
      solution: '`printShoppingList` starts with a verb (*print*), uses camelCase and says exactly what it does. `shopping list` has a space, so it is not even allowed.'
    },
    {
      id: 'p5', type: 'error',
      q: 'This code gives a SyntaxError. What is wrong?',
      code: `function cleanCage {
  console.log("Old straw out, new straw in.");
}

cleanCage();`,
      options: [
        'Functions cannot use `console.log`.',
        '`cleanCage` should be written in quotes.',
        'The function needs a semicolon after the closing `}`.',
        'The round brackets `()` are missing after `cleanCage` in the definition.'
      ],
      answer: 3,
      solutionCode: `function cleanCage() {
  console.log("Old straw out, new straw in.");
}

cleanCage();`,
      output: 'Old straw out, new straw in.',
      hints: ['Compare the first line with `function feedDog() {`.'],
      solution: 'Every function declaration needs round brackets after the name, even when they are empty: `function cleanCage() {`. With that fixed, the call prints **Old straw out, new straw in.**'
    },
    {
      id: 'p6', type: 'code',
      q: 'Write a function called `showPetRules` that prints these two lines:\n`No pets on the sofa.`\n`Wash your hands after cuddles.`\nThen call it once.',
      starter: '// Define showPetRules here\n\n\n// Call it here\n',
      solutionCode: `function showPetRules() {
  console.log("No pets on the sofa.");
  console.log("Wash your hands after cuddles.");
}

showPetRules();`,
      check: { output: 'No pets on the sofa.\nWash your hands after cuddles.' },
      hints: ['Start with `function showPetRules() {`', 'Put two `console.log` lines in the body, close it with `}`, then call it with `showPetRules();`.'],
      solution: 'Define the function with both `console.log` lines inside the curly brackets, then call it with `showPetRules();`. Without the call, nothing would be printed.'
    },
    {
      id: 'p7', type: 'tf', track: 'explorer',
      q: 'True or false: as soon as JavaScript reads a function declaration, it runs the code inside the body.',
      answer: false,
      hints: ['Think about the instruction card on the fridge.'],
      solution: '**False.** Defining a function only builds it. The body runs when the function is **called**, for example `feedDog();`.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'The function `walkTime` is started for you, and it is already being called at the bottom. Finish the body so it prints `Time for a walk!`',
      starter: 'function walkTime() {\n  // print the message here\n}\n\nwalkTime();\n',
      solutionCode: `function walkTime() {
  console.log("Time for a walk!");
}

walkTime();`,
      check: { output: 'Time for a walk!' },
      hints: ['Replace the comment with a `console.log` line.', 'Remember the quotes around the message.'],
      solution: 'Put `console.log("Time for a walk!");` inside the curly brackets. The call at the bottom runs it.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'Two functions are defined, then called. What is printed?',
      code: `function morning() {
  console.log("Feed the rabbit");
}

function evening() {
  console.log("Brush the rabbit");
}

console.log("Start");
evening();
morning();`,
      answer: 'Start\nBrush the rabbit\nFeed the rabbit',
      hints: ['The order the functions are **defined** does not matter.', 'Follow the order of the **calls**.'],
      solution: 'Defining prints nothing. Then `Start` prints, then `evening()` runs (**Brush the rabbit**), then `morning()` runs (**Feed the rabbit**). The call order decides the output order.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'A function body can contain a loop. Write a function called `countTreats` that uses a `for` loop to print `Treat 1` up to `Treat 5`, then prints `Good dog!`. Call it once.',
      starter: '',
      solutionCode: `function countTreats() {
  for (let i = 1; i <= 5; i++) {
    console.log("Treat " + i);
  }
  console.log("Good dog!");
}

countTreats();`,
      check: { output: 'Treat 1\nTreat 2\nTreat 3\nTreat 4\nTreat 5\nGood dog!' },
      hints: ['Put the whole loop inside the function body.', 'The `Good dog!` line goes after the loop\'s closing `}` but before the function\'s closing `}`.'],
      solution: 'The loop and the final message both live in the body. When `countTreats()` is called, the loop prints Treat 1 to Treat 5, then **Good dog!** is printed once.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**The hungry hamster.** Write a function called `checkFood`. Inside its body:\n- make a variable `seeds` holding `4`,\n- use a `while` loop: as long as `seeds` is more than 0, take one seed away and then print `Nom! Seeds left:` followed by the number,\n- after the loop, print `Bowl empty - refill please!`\n\nThen call `checkFood` once. The output should be:\n`Nom! Seeds left: 3` … down to `Nom! Seeds left: 0`, then the refill message.',
    starter: '// Define checkFood here\n\n\n// Call it here\n',
    solutionCode: `function checkFood() {
  let seeds = 4;
  while (seeds > 0) {
    seeds = seeds - 1;
    console.log("Nom! Seeds left:", seeds);
  }
  console.log("Bowl empty - refill please!");
}

checkFood();`,
    check: { output: 'Nom! Seeds left: 3\nNom! Seeds left: 2\nNom! Seeds left: 1\nNom! Seeds left: 0\nBowl empty - refill please!' },
    hints: [
      'Everything — the variable, the loop and the last message — goes inside the curly brackets of `checkFood`.',
      'Inside the loop, take a seed away **first** and print **second**, so the first line shows 3.',
      'Do not forget the call `checkFood();` at the very end, outside the function.'
    ],
    solution: 'The body creates `seeds`, then the `while` loop runs while `seeds > 0`: each turn it subtracts 1 and prints the new number (3, 2, 1, 0). When `seeds` reaches 0 the loop stops and the refill message prints. None of this happens until `checkFood();` calls the function.'
  },
  quiz: [
    {
      q: 'Which keyword starts a function declaration?',
      options: ['let', 'def', 'function', 'make'],
      answer: 2,
      hint: 'It is the same word as the thing we are building.',
      explain: 'A function declaration always begins with the keyword `function`.'
    },
    {
      q: 'What is the **body** of a function?',
      options: ['Its name', 'The code inside the curly brackets', 'The round brackets', 'The semicolon at the end'],
      answer: 1,
      hint: 'It is where the instructions live.',
      explain: 'The body is the code between `{` and `}`. It runs every time the function is called.'
    },
    {
      q: 'What does this print?',
      code: 'function hop() {\n  console.log("Hop!");\n}\nconsole.log("Ready");',
      options: ['Ready', 'Hop!', 'Hop! and then Ready', 'Nothing at all'],
      answer: 0,
      hint: 'Is `hop` ever called?',
      explain: '`hop` is defined but never called, so only **Ready** is printed.'
    },
    {
      q: 'Which is the best name for a function that prints a receipt?',
      options: ['thing2', 'doStuff', 'receipt print', 'printReceipt'],
      answer: 3,
      hint: 'Start with a verb, use camelCase, no spaces.',
      explain: '`printReceipt` starts with a verb and clearly says what the function does.'
    },
    {
      q: 'Which function declaration is written correctly?',
      options: ['function 2feed() {}', 'function feed pet() {}', 'function feedPet() {}', 'function feedPet {}'],
      answer: 2,
      hint: 'Check for a starting digit, spaces and missing brackets.',
      explain: '`function feedPet() {}` has a valid camelCase name and the round brackets. The others break a naming rule or miss the brackets.'
    }
  ],
  flashcards: [
    { front: 'What are the four parts of a function declaration?', back: 'The keyword `function`, a name, round brackets `()`, and a body in curly brackets `{ }`.' },
    { front: 'Does defining a function run it?', back: 'No. Defining builds it; calling it (`name();`) runs it.' },
    { front: 'What should a function name usually start with?', back: 'A verb (action word), like `feedDog` or `printBadge`.' },
    { front: 'What is the function body?', back: 'The code inside the curly brackets that runs each time the function is called.' }
  ],
  summary: [
    'A **function declaration** looks like `function name() { body }`.',
    'Function names start with a **verb** and follow variable-name rules (camelCase, no spaces).',
    'The **body** is the code inside `{ }`, indented by 2 spaces. It can hold any code you know.',
    '**Defining a function does not run it** — it only builds the machine.',
    'To run the body, **call** the function: `name();`'
  ]
});
