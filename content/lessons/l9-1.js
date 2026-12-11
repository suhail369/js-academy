JSA.lesson({
  id: 'l9-1',
  title: 'Template Literals',
  objectives: [
    'Build a string with backticks and `\${ }` placeholders instead of joining pieces with `+`.',
    'Put variables, sums, object properties and function calls inside a placeholder.',
    'Write a string that stretches over several lines without using `\\n`.',
    'Explain when a template literal is clearer than joining with `+`.'
  ],
  explanation: [
    'Until now, whenever you wanted to mix text and values you **joined** them with `+`, like `"Mission " + mission + " has " + crew + " crew."` It works, but look at all those quotes, plus signs and spaces. Forget one space and the words run together. Forget one quote and you get an error.',
    'A **template literal** is a smarter way to write a string. Instead of quotes, you wrap the text in **backticks**. The backtick key is usually in the top-left corner of the keyboard, just under Esc. (On some laptops, such as Macs with a UK layout, it sits next to the left Shift key instead.) It is a different key from the single quote, even though they look alike.',
    'Inside a template literal you can add **placeholders**. A placeholder starts with a dollar sign and an opening curly bracket, `\${`, and ends with a closing curly bracket, `}`. JavaScript works out whatever is inside, turns it into text and slots it into the string. Filling in placeholders like this is called **string interpolation**.',
    'You can put any **expression** inside a placeholder. An expression is any piece of code that gives back a value: a variable (`\${crew}`), a sum (`\${fuel - 40}`), an object property (`\${captain.name}`) or even a function call (`\${shout(mission)}`). Everything **inside** the placeholder is code. Everything **outside** it is plain text.',
    'Template literals can also stretch across **several lines**. Just press Enter inside the backticks and the line break becomes part of the string. No more `\\n`!',
    'A template literal is still an ordinary string: `typeof` says `"string"`, and you can store it in a variable, print it or return it from a function. Numbers inside placeholders are turned into text automatically, so you never have to convert them yourself.'
  ],
  keyTerms: [
    { term: 'template literal', meaning: 'A string written between backticks. It can contain placeholders and can stretch over several lines.' },
    { term: 'backtick', meaning: 'The sloping quote character used to start and end a template literal. It has its own key, separate from the single quote.' },
    { term: 'placeholder', meaning: 'A `\${ }` slot inside a template literal. JavaScript fills it with the value of the code inside.' },
    { term: 'string interpolation', meaning: 'The proper name for filling the placeholders in a string with values.' },
    { term: 'expression', meaning: 'Any piece of code that produces a value, such as `score`, `3 + 4` or `ship.name`.' },
    { term: 'multi-line string', meaning: 'A string that contains line breaks, so it prints on more than one line.' }
  ],
  realLife: {
    emoji: '🚀',
    title: 'Mission control\'s launch board',
    text: 'At mission control there is a giant screen that always shows the same sentence: *"Mission ___ launches in ___ minutes with ___ crew."* Nobody repaints the whole sign for every rocket. Instead, the blanks are slots that are filled in automatically: Moonhopper, 15, 3. Tomorrow the very same sign says Starfall, 40, 5. A template literal is that sign. The backticks hold the fixed words, and each `\${ }` placeholder is a slot that JavaScript fills with the current value.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'The same message built two ways',
      columns: [
        {
          title: 'Joining with +',
          emoji: '🧩',
          points: [
            'Every piece of text needs its own pair of quotes.',
            'A `+` goes between every piece.',
            'Easy to lose a space: `"has" + crew` gives *has3*.',
            'New lines need `\\n`.'
          ]
        },
        {
          title: 'Template literal',
          emoji: '✨',
          points: [
            'One pair of backticks around the whole message.',
            'Values drop straight into `\${ }` slots.',
            'Spaces appear exactly where you type them.',
            'Press Enter for a new line.'
          ]
        }
      ]
    },
    {
      type: 'table',
      caption: 'How JavaScript fills each placeholder when crew = 3, fuel = 92 and captain.name = "Amir"',
      headers: ['Placeholder', 'JavaScript works out…', 'Text that appears'],
      rows: [
        ['\${crew}', 'the value in the crew box', '3'],
        ['\${fuel - 40}', '92 - 40', '52'],
        ['\${captain.name}', 'the name property of captain', 'Amir'],
        ['\${6 - crew}', '6 - 3', '3'],
        ['\${crew > 2}', 'is 3 bigger than 2?', 'true']
      ]
    }
  ],
  syntax: {
    code: `\`Fixed text \${expression} more fixed text\`

\`First line
Second line\``,
    notes: [
      'Start and end with **backticks**, not quotes.',
      '`\${` opens a placeholder and `}` closes it. Anything that makes a value can go inside.',
      'Everything outside a placeholder is ordinary text: spaces and punctuation appear exactly as you type them.',
      'You can use `"` and `\'` freely inside a template literal, for example in a word like *it\'s*.',
      'A line break inside the backticks becomes a real new line in the string.'
    ]
  },
  example: {
    title: 'Mission control status board',
    code: `const mission = "Moonhopper";
const crew = 3;
const fuel = 92;
const captain = { name: "Amir", rank: "Commander" };

// The old way: joining with +
console.log("Mission " + mission + " has " + crew + " crew.");

// The new way: a template literal
console.log(\`Mission \${mission} has \${crew} crew.\`);

// Any expression works inside a placeholder
console.log(\`Fuel after launch: \${fuel - 40}%\`);
console.log(\`In charge: \${captain.rank} \${captain.name}\`);

// A multi-line string: just press Enter
const report = \`--- STATUS ---
\${mission} is GO for launch
Empty seats: \${6 - crew}\`;
console.log(report);`,
    output: `Mission Moonhopper has 3 crew.
Mission Moonhopper has 3 crew.
Fuel after launch: 52%
In charge: Commander Amir
--- STATUS ---
Moonhopper is GO for launch
Empty seats: 3`
  },
  lineByLine: [
    { code: 'console.log("Mission " + mission + " has " + crew + " crew.");', explain: 'The old way: five separate pieces glued together with `+`. Notice the spaces hiding inside the quotes. Without them you would get *MissionMoonhopperhas3crew.*' },
    { code: 'console.log(\`Mission \${mission} has \${crew} crew.\`);', explain: 'The same sentence as one template literal. JavaScript reaches `\${mission}`, looks inside the `mission` box and drops in Moonhopper. Then it does the same for `\${crew}`. The output is identical, but the code is much easier to read.' },
    { code: 'console.log(\`Fuel after launch: \${fuel - 40}%\`);', explain: 'A placeholder can hold a calculation. JavaScript works out `92 - 40` first, gets 52, and puts that into the text. The `%` sign is outside the placeholder, so it is just ordinary text.' },
    { code: 'console.log(\`In charge: \${captain.rank} \${captain.name}\`);', explain: 'Placeholders can read object properties with dot notation. The space between the two placeholders is a real space in the output: *Commander Amir*.' },
    { code: 'const report = \`--- STATUS ---', explain: 'The backtick opens a template literal that keeps going over three lines. Each time we pressed Enter, a real line break was stored inside the string.' },
    { code: 'Empty seats: \${6 - crew}\`;', explain: 'The last line of the multi-line string. The placeholder works out 6 − 3 = 3, then the closing backtick ends the string and the semicolon ends the statement.' },
    { code: 'console.log(report);', explain: 'Printing `report` shows all three lines, with both placeholders already filled in. The values were slotted in when the string was created.' }
  ],
  mistakes: [
    {
      title: 'Using quotes instead of backticks',
      wrong: `const crew = 4;
console.log("Crew on board: \${crew}");`,
      right: `const crew = 4;
console.log(\`Crew on board: \${crew}\`);`,
      why: 'Placeholders only work inside **backticks**. Inside normal double or single quotes, `\${crew}` is just seven ordinary characters, so the program prints *Crew on board: \${crew}*. There is no error message, just the wrong output, which makes this bug sneaky. Check carefully: the backtick and the single quote are different keys.'
    },
    {
      title: 'Forgetting the dollar sign',
      wrong: `const crew = 4;
console.log(\`Crew on board: {crew}\`);`,
      right: `const crew = 4;
console.log(\`Crew on board: \${crew}\`);`,
      why: 'Without the `$`, the curly brackets are just characters and you get *Crew on board: {crew}*. A placeholder needs all three parts: `$`, `{` and `}`. Round brackets, as in `$(crew)`, do not work either.'
    },
    {
      title: 'Splitting a sum across two placeholders',
      wrong: `const fuel = 80;
const extra = 15;
console.log(\`Total fuel: \${fuel} + \${extra}\`);`,
      right: `const fuel = 80;
const extra = 15;
console.log(\`Total fuel: \${fuel + extra}\`);`,
      why: 'In the wrong version the `+` sits **outside** the placeholders, so it is just a plus sign in the text: *Total fuel: 80 + 15*. To make JavaScript do the maths, the whole calculation must go **inside one** placeholder: `\${fuel + extra}` gives 95.'
    },
    {
      title: 'Putting quotes inside the placeholder',
      wrong: `const mission = "Starfall";
console.log(\`Launching \${"mission"}!\`);`,
      right: `const mission = "Starfall";
console.log(\`Launching \${mission}!\`);`,
      why: 'Inside a placeholder you write **code**, not text. `"mission"` in quotes is just the word mission, so it prints *Launching mission!*. Without the quotes, JavaScript looks inside the variable and prints *Launching Starfall!*.'
    }
  ],
  teacher: {
    overview: 'The big idea: a template literal is a **sentence with slots**. Backticks make the sentence, `\${ }` makes a slot, and anything that produces a value can go in a slot. The "aha" moment is seeing that `\${fuel - 40}` is real code that runs, while everything outside the slots is plain text. If they can predict outputs confidently and spot the "quotes instead of backticks" bug, the lesson is a success.',
    script: [
      'Before the screen: write "Mission ____ launches in ____ minutes" on a strip of paper. Make two small cards that fit the gaps and write `mission` and `minutes` on them.',
      'Say: "Mission control does not repaint its board for every rocket. The fixed words stay, and the slots get filled in. Today we learn the JavaScript version: template literals."',
      'Show the `+` line from the example. Ask: "How many quote marks and plus signs can you count? Where are the hidden spaces?" Let them find every one.',
      'Find the backtick key together on their keyboards. Let each of them type a backtick and a single quote side by side and say what is different.',
      'Type the template literal version live, slowly. Say: "Dollar, curly bracket: open the slot. Put the variable in. Curly bracket: close the slot." Run it and compare the two identical lines of output.',
      'Ask them to predict what `\${fuel - 40}` shows before running it. Then change it to `\${fuel} - 40` and ask for a new prediction. Run both. Say: "Inside the slot is code. Outside the slot is text."',
      'Show the multi-line status report. Let them add a fourth line of their own to the board, such as the captain\'s name.',
      'Show mistake 1 (quotes instead of backticks). Say: "No error, just the wrong message. This is the sneakiest template literal bug, so always check your first and last character."',
      'Give 15 minutes of practice questions, then the mini quiz. Finish by asking each of them to convert one `+` line from an old project into a template literal.'
    ],
    questionsToAsk: [
      'What three characters make a placeholder? (A dollar sign and curly brackets: `\${` to open and `}` to close.)',
      'If `crew` is 3, what appears in the slot `\${crew * 2}`? (6, because the calculation runs inside the slot.)',
      'Why does `"Crew: \${crew}"` print the placeholder itself? (It uses double quotes, not backticks, so `\${ }` is just ordinary text.)',
      'How could you make a string that prints on three lines without `\\n`? (Use backticks and press Enter inside them.)',
      'What is printed by a template literal containing `\${a} + \${b}` when a is 2 and b is 3? (2 + 3, because the plus sign is outside the placeholders.)'
    ],
    watchFor: [
      'Pressing the single-quote key instead of the backtick key. They look very alike on screen, so zoom the editor font up if needed.',
      'Writing the maths outside the placeholder (`\${a} + \${b}`) and expecting a total.',
      'Typing `$(name)` or `{name}` instead of `\${name}`.',
      'Indenting the second line of a multi-line template literal to "make it neat" and then being surprised by extra spaces in the output.'
    ],
    explorerTips: 'Use the paper mission board for the whole lesson and physically drop value cards into the gaps before running each example. Stick to one placeholder per string at first, then two. Let them build a personal "astronaut badge" sentence with their own name and age. Repeat the chant "dollar, curly, name, curly" while they type.',
    challengerTips: 'Ask them to put a function call and an array inside placeholders (see the challenger section) and explain why an array prints with commas but an object prints `[object Object]`. Then set the launch-report challenge, which needs `.join()`, `.toUpperCase()` and a calculation in one multi-line template literal. Bonus: convert a whole earlier project, such as the Snack Shop receipt, to template literals.'
  },
  explorer: {
    analogy: 'Think of a **fill-in-the-blanks birthday card**. The card already says *"Happy birthday ____! You are ____ today!"* The printed words never change. You just write a name and an age in the gaps.\n\n- The **backticks** are the edges of the card.\n- Each `\${ }` is one **gap** waiting to be filled.\n- Whatever you put inside the gap (a variable or a sum) is worked out and written in.\n\nSo if `friend` holds "Mei" and `age` holds 11, a card with `\${friend}` and `\${age + 1}` in its gaps reads *"Happy birthday Mei! You are 12 today!"*'
  },
  challenger: {
    deeper: 'A placeholder can hold **any expression**, so you can call functions and methods right inside it: `\${shout(word)}` or `\${planets.length}`. Before slotting a value in, JavaScript converts it to text. That conversion gives a couple of surprises:\n\n- An **array** becomes its items joined with commas, with no spaces and no square brackets.\n- An **object** becomes the unhelpful text `[object Object]`, so with objects always use a property such as `\${probe.name}`.\n\nTemplate literals can also be **returned from functions**, which makes them perfect for building messages, reports and, later on, whole chunks of HTML for web pages.',
    code: `const planets = ["Mars", "Venus", "Jupiter"];
const shout = (word) => word.toUpperCase() + "!";
const probe = { name: "Voyager" };

console.log(\`Route: \${planets}\`);
console.log(\`Next stop: \${shout(planets[0])}\`);
console.log(\`Stops: \${planets.length}, last: \${planets[planets.length - 1]}\`);
console.log(\`Probe: \${probe}\`);
console.log(\`Probe: \${probe.name}\`);`,
    output: `Route: Mars,Venus,Jupiter
Next stop: MARS!
Stops: 3, last: Jupiter
Probe: [object Object]
Probe: Voyager`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which characters do you wrap around a template literal?',
      options: [
        'Double quotes, like "this"',
        'Single quotes, like \'this\'',
        'Backticks (the sloping key, under Esc on most keyboards)',
        'Curly brackets, like { this }'
      ],
      answer: 2,
      hints: ['It is not one of the quote marks you used for normal strings.', 'It is the sloping key you hunted for at the start of the lesson.'],
      solution: '**Backticks.** Double and single quotes make normal strings, where `\${ }` is just ordinary text. Only backticks make a template literal with working placeholders.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `const planet = "Mars";
const days = 210;
console.log(\`We will reach \${planet} in \${days} days.\`);`,
      answer: 'We will reach Mars in 210 days.',
      hints: ['Find each `\${ }` slot and ask: which box does it look inside?', 'Everything outside the slots is printed exactly as written.'],
      solution: 'It prints **We will reach Mars in 210 days.** The first slot is filled with the value of `planet` (Mars) and the second with the value of `days` (210). The rest of the sentence is ordinary text.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the code prints *Astronaut Zara is 12 years old.* The first blank is inside a placeholder that is already there. The second blank needs a whole placeholder.',
      code: `const astronaut = "Zara";
const age = 12;
console.log(\`Astronaut \${___} is ___ years old.\`);`,
      blanks: [['astronaut'], ['\${age}', '\${ age }']],
      output: 'Astronaut Zara is 12 years old.',
      hints: ['The first slot needs the name of the variable holding "Zara".', 'For the second blank, write a dollar sign, curly brackets and the variable name inside them.'],
      solution: 'The first blank is `astronaut`, so the slot becomes `\${astronaut}` and shows Zara. The second blank is a complete placeholder, `\${age}`, which shows 12.'
    },
    {
      id: 'p4', type: 'error',
      q: 'This program runs without an error, but it prints *Rocket \${rocket} is ready!* instead of the rocket\'s name. What is wrong?',
      code: `const rocket = "Starling";
console.log("Rocket \${rocket} is ready!");`,
      options: [
        '`rocket` must be created with `let`, not `const`.',
        'The string uses double quotes, so `\${rocket}` is just ordinary text. It needs backticks.',
        'Placeholders only work with numbers, not text.',
        'There must not be any spaces around a placeholder.'
      ],
      answer: 1,
      solutionCode: `const rocket = "Starling";
console.log(\`Rocket \${rocket} is ready!\`);`,
      output: 'Rocket Starling is ready!',
      hints: ['Look very closely at the first and last character of the string.', 'Placeholders only come alive inside one special kind of quote.'],
      solution: 'Placeholders only work inside **backticks**. With double quotes, `\${rocket}` is printed exactly as typed. Swap both double quotes for backticks and the program prints *Rocket Starling is ready!*'
    },
    {
      id: 'p5', type: 'code',
      q: 'Create a variable `planet` holding `"Mars"` and a variable `moons` holding `2`. Then use **one** template literal to print: *Mars has 2 moons.*',
      starter: '// 1. Make your two variables\n\n// 2. Print the sentence with ONE template literal\n',
      solutionCode: `const planet = "Mars";
const moons = 2;
console.log(\`\${planet} has \${moons} moons.\`);`,
      check: { output: 'Mars has 2 moons.' },
      hints: ['Start with `const planet = "Mars";` and make `moons` the same way (no quotes for a number).', 'Inside backticks, put `\${planet}` where the planet name goes and `\${moons}` where the number goes.'],
      solution: 'Make both variables, then write one template literal with two placeholders. The full stop at the end sits outside the placeholders, so it is printed as ordinary text.'
    },
    {
      id: 'p6', type: 'predict',
      q: 'Careful! What will this code print?',
      code: `const fuel = 80;
const used = 25;
console.log(\`Fuel left: \${fuel} - \${used}\`);`,
      options: ['Fuel left: 55', 'Fuel left: 80 - 25', 'Fuel left: \${fuel} - \${used}', 'Fuel left: 8025'],
      answer: 1,
      hints: ['Is the minus sign inside a placeholder or outside one?', 'Only code inside `\${ }` gets worked out.'],
      solution: 'It prints **Fuel left: 80 - 25**. Each placeholder is filled separately (80 and 25), but the minus sign is outside them, so it is just a character in the text. To subtract, write `\${fuel - used}`, which shows 55.'
    },
    {
      id: 'p7', type: 'tf', track: 'explorer',
      q: 'True or false: a template literal can stretch over several lines, and the line breaks appear in the output.',
      answer: true,
      hints: ['Think back to the status board in the example.'],
      solution: '**True.** If you press Enter inside the backticks, that line break is stored in the string and printed. You no longer need `\\n` to start a new line.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Rewrite the last line so it uses **one template literal** instead of `+`. It must still print exactly: *Pilot Leo has 3 lives left.*',
      starter: 'const pilot = "Leo";\nconst lives = 3;\n\n// Rewrite this line using a template literal:\nconsole.log("Pilot " + pilot + " has " + lives + " lives left.");\n',
      solutionCode: `const pilot = "Leo";
const lives = 3;
console.log(\`Pilot \${pilot} has \${lives} lives left.\`);`,
      check: { output: 'Pilot Leo has 3 lives left.' },
      hints: ['Delete all the double quotes and plus signs, then wrap the whole sentence in backticks.', 'Where a variable was glued in, put a `\${ }` slot with the variable name inside.'],
      solution: 'Remove every `"` and `+`, wrap the sentence in backticks, and turn each variable into a slot: `\${pilot}` and `\${lives}`. Spaces are typed exactly where they appear in the sentence.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'A function returns a template literal, and its result is then used inside another one. What is printed?',
      code: `const stages = 3;
const label = (n) => \`Stage \${n} of \${stages}\`;
console.log(label(1));
console.log(\`\${label(stages)} complete!\`);`,
      answer: 'Stage 1 of 3\nStage 3 of 3 complete!',
      hints: ['`label(1)` slots 1 into the first placeholder and 3 (the value of `stages`) into the second.', 'In the last line, the function is called inside a placeholder. Work out what it returns, then add " complete!".'],
      solution: '`label(1)` returns *Stage 1 of 3*. On the last line, `label(stages)` is the same as `label(3)`, which returns *Stage 3 of 3*, and the outer template literal adds *complete!* after it. Placeholders can hold function calls, and their return value is what appears.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'Write a function `missionPatch(name, year, crew)` that **returns** a two-line string built from one template literal. Line 1 is the mission name in CAPITALS followed by the year in brackets. Line 2 says *Crew of* and the number. So `missionPatch("Starfall", 2031, 4)` should print as *STARFALL (2031)* on the first line and *Crew of 4* on the second.',
      starter: 'function missionPatch(name, year, crew) {\n  // return ONE multi-line template literal\n}\n',
      solutionCode: `function missionPatch(name, year, crew) {
  return \`\${name.toUpperCase()} (\${year})
Crew of \${crew}\`;
}`,
      check: {
        tests: 'console.log(missionPatch("Starfall", 2031, 4));\nconsole.log(missionPatch("Comet Kid", 2040, 2));',
        output: 'STARFALL (2031)\nCrew of 4\nCOMET KID (2040)\nCrew of 2'
      },
      hints: ['You can call `.toUpperCase()` on `name` right inside the first placeholder.', 'Press Enter inside the backticks for the second line, and start that line at the very left edge so no extra spaces sneak into the string.'],
      solution: 'Return one template literal: the first placeholder is `\${name.toUpperCase()}`, followed by the year in brackets. A real line break inside the backticks starts line 2. The second line begins at the left edge on purpose: any spaces you indent it with would become part of the string.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Launch report.** Write a function `launchReport(rocket, crew)` that **returns** a three-line report built from ONE template literal. `rocket` is an object like `{ name: "Aurora", fuel: 64, maxFuel: 80 }` and `crew` is an array of names. For the example data, the returned report must print as:\n\n`=== AURORA ===`\n`Crew (3): Maya, Kofi, Mei`\n`Fuel: 64 of 80 (16 short)`\n\nEvery number must be worked out inside a placeholder, not typed in. Your function will also be tested with a different rocket.',
    starter: 'const rocket = { name: "Aurora", fuel: 64, maxFuel: 80 };\nconst crew = ["Maya", "Kofi", "Mei"];\n\nfunction launchReport(rocket, crew) {\n  // Build and return ONE multi-line template literal\n}\n\nconsole.log(launchReport(rocket, crew));\n',
    solutionCode: `const rocket = { name: "Aurora", fuel: 64, maxFuel: 80 };
const crew = ["Maya", "Kofi", "Mei"];

function launchReport(rocket, crew) {
  return \`=== \${rocket.name.toUpperCase()} ===
Crew (\${crew.length}): \${crew.join(", ")}
Fuel: \${rocket.fuel} of \${rocket.maxFuel} (\${rocket.maxFuel - rocket.fuel} short)\`;
}

console.log(launchReport(rocket, crew));`,
    check: {
      tests: 'console.log(launchReport({ name: "Pebble", fuel: 30, maxFuel: 30 }, ["Sam"]));',
      output: '=== AURORA ===\nCrew (3): Maya, Kofi, Mei\nFuel: 64 of 80 (16 short)\n=== PEBBLE ===\nCrew (1): Sam\nFuel: 30 of 30 (0 short)'
    },
    hints: [
      'Call `.toUpperCase()` on `rocket.name` inside the first placeholder.',
      'Arrays have `.length` for counting the crew and `.join(", ")` for turning the names into one string with commas and spaces.',
      'The fuel still needed is `maxFuel` take away `fuel`. Put that whole sum inside ONE placeholder.',
      'Press Enter inside the backticks for each new line, and start each new line at the very left edge.'
    ],
    solution: 'One template literal with three lines does it all. `\${rocket.name.toUpperCase()}` makes AURORA. `\${crew.length}` counts the names and `\${crew.join(", ")}` lists them. The missing fuel is a calculation inside one placeholder: `\${rocket.maxFuel - rocket.fuel}`. Because nothing is typed in by hand, the same function works for the Pebble rocket too.'
  },
  quiz: [
    {
      q: 'What does a `\${ }` placeholder do inside a template literal?',
      options: [
        'It adds a comment that is not printed',
        'It works out the code inside and puts the result into the string',
        'It makes the text bold',
        'It joins two strings with a plus sign'
      ],
      answer: 1,
      hint: 'Think of the slots on the mission control board.',
      explain: 'A placeholder runs the code inside it (a variable, a sum, a function call) and slots the resulting value into the text.'
    },
    {
      q: 'What does this print?',
      code: 'const crew = 4;\nconsole.log(\`Crew: \${crew * 2}\`);',
      options: ['Crew: 8', 'Crew: 4 * 2', 'Crew: crew * 2', 'Crew: 42'],
      answer: 0,
      hint: 'Is the multiplication inside or outside the placeholder?',
      explain: 'The whole calculation `crew * 2` is inside the placeholder, so JavaScript works it out (8) before putting it in the text.'
    },
    {
      q: 'Which variable holds the text *Hello, Mei!*?',
      code: 'const friend = "Mei";\nconst a = "Hello, \${friend}!";\nconst b = \`Hello, {friend}!\`;\nconst c = \`Hello, $(friend)!\`;\nconst d = \`Hello, \${friend}!\`;',
      options: ['a', 'b', 'c', 'd'],
      answer: 3,
      hint: 'You need backticks AND a dollar sign AND curly brackets.',
      explain: 'Only `d` has all the ingredients: backticks around the string and a `\${ }` placeholder. `a` uses double quotes, `b` is missing the `$`, and `c` uses round brackets.'
    },
    {
      q: 'How many lines does this print?',
      code: 'console.log(\`3...\n2...\n1...\nLift off!\`);',
      options: ['1', '3', '4', 'It causes an error'],
      answer: 2,
      hint: 'Count the line breaks typed inside the backticks.',
      explain: 'A template literal keeps every line break you type inside it, so this one string prints on 4 lines.'
    },
    {
      q: 'Why do many programmers prefer template literals to joining with `+`?',
      options: [
        'They make programs run much faster',
        'Only template literals can contain numbers',
        'They are easier to read, and you are less likely to forget spaces and quotes',
        'Strings made with + cannot be printed'
      ],
      answer: 2,
      hint: 'Both ways give the same string. What is different for the person writing it?',
      explain: 'The result is the same string either way. Template literals win because the code looks like the final sentence, with far fewer quotes and plus signs to get wrong.'
    }
  ],
  flashcards: [
    { front: 'What do you wrap a template literal in?', back: 'Backticks, not single or double quotes.' },
    { front: 'What does `\${ }` do in a template literal?', back: 'It is a placeholder: JavaScript works out the code inside and puts the result into the string.' },
    { front: 'How do you make a multi-line string with a template literal?', back: 'Press Enter inside the backticks. The line breaks are kept.' },
    { front: 'What is shown by `\${a} + \${b}` when a is 2 and b is 3?', back: '2 + 3, because the plus sign is outside the placeholders. Write `\${a + b}` to get 5.' }
  ],
  summary: [
    'A **template literal** is a string wrapped in **backticks** instead of quotes.',
    '`\${ }` makes a **placeholder**: the code inside runs and its value is slotted into the text.',
    'Any expression works in a placeholder: variables, sums, object properties and function calls.',
    'Press Enter inside the backticks for a **multi-line string**. No `\\n` needed.',
    'Template literals are usually clearer than `+` joining: fewer quotes, fewer plus signs and fewer missing spaces.'
  ]
});
