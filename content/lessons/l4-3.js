JSA.lesson({
  id: 'l4-3',
  title: 'while Loops',
  objectives: [
    'Write a `while` loop that repeats as long as a condition is true.',
    'Update the variable in the condition inside the loop so the loop can finish.',
    'Use a `while` loop to answer "how many times until…?" questions.',
    'Decide whether a `for` loop or a `while` loop fits a problem better.'
  ],
  explanation: [
    'A `for` loop is perfect when you know **how many times** to repeat. But sometimes you do not know in advance. "Keep saving until I have 50 coins" — how many weeks will that take? It depends! For "keep going **until** something happens" jobs, we use a **`while` loop**.',
    'A `while` loop has only a **condition** in its brackets: `while (condition) { body }`. Read it like English: *"while the jar has fewer than 50 coins, keep adding coins"*.',
    'The rhythm is the same as before: JavaScript checks the condition. If it is `true`, the body runs, then it goes back and checks again. If it is `false`, it skips to the code after the loop. If the condition is `false` the very first time, the body **never runs at all**.',
    'So where did the start and the step go? They did not disappear — they just moved:\n- The **start** is a normal variable created **before** the loop, e.g. `let coins = 0;`\n- The **update** (the step) is written **inside** the body, e.g. `coins = coins + 12;`',
    'That update is the most important line in a `while` loop. If nothing inside the body changes the variable in the condition, the condition stays `true` for ever — an **infinite loop**. Always ask: *"What line moves me closer to the end?"*',
    'We often keep a **counter** inside a `while` loop too, like `weeks++`, so that when the loop ends we know **how many turns** it took. That is how we answer "how many weeks until…?" questions.',
    '**for or while?** Use `for` when you know the number of repeats (count 1 to 10, the 7 days of a week). Use `while` when you repeat **until something happens** (until the jar is full, until the ball stops bouncing, until the energy runs out). Either loop *can* do the other\'s job — choose the one that reads most clearly.'
  ],
  keyTerms: [
    { term: 'while loop', meaning: 'A loop that repeats its body as long as its condition is `true`: `while (condition) { … }`.' },
    { term: 'update', meaning: 'The line inside a `while` loop that changes the variable in the condition, moving the loop towards finishing.' },
    { term: 'target', meaning: 'The value you are aiming for, such as 50 coins. The loop keeps going until you reach it.' },
    { term: 'running total', meaning: 'A variable that grows each turn as you add to it, like `coins = coins + 12;`.' },
    { term: 'counter', meaning: 'A variable that counts how many turns have happened, like `weeks++`.' }
  ],
  realLife: {
    emoji: '🛁',
    title: 'Running a bath',
    text: 'When you run a bath, you do not say "I will run the tap for exactly 247 seconds". You keep the tap on **while** the water is below the line, checking every few seconds. When the water reaches the line, you turn the tap off. You did not know the number of seconds in advance — the *water level* decided. That is a `while` loop: check, keep going, check again, stop when the condition is no longer true. And if the plug is missing, the water never rises… and you would wait for ever. That is an infinite loop!'
  },
  visual: [
    {
      type: 'flow',
      caption: 'How a while loop runs',
      nodes: [
        { kind: 'start', text: 'Before the loop: let coins = 0; let weeks = 0;' },
        { kind: 'decision', text: 'coins < target ?', yes: 'run the body', no: 'leave the loop' },
        { kind: 'process', text: 'Update: coins = coins + 12; weeks++;' },
        { kind: 'process', text: 'Go back and check the condition again' },
        { kind: 'end', text: 'After the loop: print how many weeks it took' }
      ]
    },
    {
      type: 'table',
      caption: 'Trace table for Zara\'s savings jar (target 50 coins, 12 coins a week)',
      headers: ['Check', 'coins before', 'coins < 50 ?', 'coins after', 'weeks after'],
      rows: [
        ['1', '0', 'true', '12', '1'],
        ['2', '12', 'true', '24', '2'],
        ['3', '24', 'true', '36', '3'],
        ['4', '36', 'true', '48', '4'],
        ['5', '48', 'true', '60', '5'],
        ['6', '60', 'false', '— loop stops —', '5']
      ]
    },
    {
      type: 'compare',
      caption: 'for or while?',
      columns: [
        { title: 'for loop', emoji: '🔢', points: ['You know how many times', 'Start, condition and step on one line', 'e.g. print the 7 days of a week'] },
        { title: 'while loop', emoji: '⏳', points: ['You repeat until something happens', 'Start before the loop, update inside it', 'e.g. save until you have 50 coins'] }
      ]
    }
  ],
  syntax: {
    code: 'let counter = startValue;     // start: before the loop\n\nwhile (condition) {\n  // body: code to repeat\n  counter = counter + 1;      // update: inside the loop\n}',
    notes: [
      'Only the **condition** goes in the round brackets.',
      'Create the variable **before** the loop so the condition can check it.',
      'Change that variable **inside** the body, or the loop will never stop.',
      'If the condition is `false` at the start, the body runs **zero** times.'
    ]
  },
  example: {
    title: 'Zara\'s savings jar',
    code: `const target = 50;
let coins = 0;
let weeks = 0;

while (coins < target) {
  coins = coins + 12;
  weeks++;
  console.log("Week " + weeks + ": " + coins + " coins in the jar");
}

console.log("Target reached in " + weeks + " weeks!");
console.log("Spare coins: " + (coins - target));`,
    output: `Week 1: 12 coins in the jar
Week 2: 24 coins in the jar
Week 3: 36 coins in the jar
Week 4: 48 coins in the jar
Week 5: 60 coins in the jar
Target reached in 5 weeks!
Spare coins: 10`
  },
  lineByLine: [
    { code: 'const target = 50;', explain: 'The skateboard costs 50 coins. We use `const` because the target never changes.' },
    { code: 'let coins = 0;\nlet weeks = 0;', explain: 'The **start**: the jar is empty and no weeks have passed. These are made **before** the loop so the condition can check them.' },
    { code: 'while (coins < target) {', explain: 'Before every turn, ask: "Is the jar still below 50?" If yes, run the body. If no, leave the loop.' },
    { code: '  coins = coins + 12;', explain: 'The **update**: Zara adds her 12 coins of pocket money. This is the line that moves the loop towards finishing.' },
    { code: '  weeks++;', explain: 'A **counter** that remembers how many weeks have gone by.' },
    { code: '  console.log("Week " + weeks + ": " + coins + " coins in the jar");', explain: 'Prints the progress each week, so we can watch the jar fill up.' },
    { code: 'console.log("Target reached in " + weeks + " weeks!");', explain: 'After week 5 the jar holds 60, `60 < 50` is `false`, and the loop stops. Now `weeks` holds the answer: **5**.' },
    { code: 'console.log("Spare coins: " + (coins - target));', explain: 'The brackets work out `60 - 50` first, so it prints `Spare coins: 10`.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the update (an infinite loop!)',
      wrong: `// ⚠ Do NOT run this — it never stops!
let coins = 0;
while (coins < 50) {
  console.log("Saving...");
}`,
      right: `let coins = 0;
while (coins < 50) {
  console.log("Saving...");
  coins = coins + 12;
}`,
      why: 'Nothing inside the body changes `coins`, so it stays 0 and `0 < 50` is `true` for ever. A `while` loop **must** update the variable in its condition.'
    },
    {
      title: 'Using if when you need while',
      wrong: `let coins = 0;
if (coins < 50) {
  coins = coins + 12;
}
console.log(coins);`,
      right: `let coins = 0;
while (coins < 50) {
  coins = coins + 12;
}
console.log(coins);`,
      why: '`if` checks **once** and runs its body at most once, so this prints 12. `while` keeps checking and repeating, so it prints 60. They look alike, but only `while` repeats.'
    },
    {
      title: 'Waiting for an exact value that gets skipped',
      wrong: `// ⚠ Do NOT run this — it never stops!
let coins = 0;
while (coins !== 50) {
  coins = coins + 12;
}`,
      right: `let coins = 0;
while (coins < 50) {
  coins = coins + 12;
}`,
      why: '`coins` goes 12, 24, 36, 48, 60, 72… It jumps **over** 50 and is never exactly 50, so `coins !== 50` stays `true` for ever. Use `<` or `>` in conditions where the value moves in jumps.'
    },
    {
      title: 'Creating the variable inside the loop',
      wrong: `while (coins < 50) {
  let coins = 0;
  coins = coins + 12;
}`,
      right: `let coins = 0;
while (coins < 50) {
  coins = coins + 12;
}`,
      why: 'The condition is checked **before** the body runs, so `coins` must already exist. Here it does not, and JavaScript stops with an error. Create the variable above the loop — that is the loop\'s start.'
    }
  ],
  teacher: {
    overview: 'The key idea: a `while` loop is for "keep going until…" situations where the number of turns is not known in advance. The essential habit is to spot the **update line** in every `while` loop. If students can point to the start (before), the condition (brackets) and the update (inside) in any `while` loop, they have it.',
    script: [
      'Unplugged: give one student a jar (or cup) and a pile of 12-coin "pocket money" counters (or just write numbers). Say: "Keep adding 12 while the jar has less than 50. Count the weeks." Let them discover it takes 5 weeks.',
      'Ask: "Did you know it would be 5 before you started?" (No.) Say: "That is when we use a while loop — we repeat until something happens."',
      'Write `while (coins < 50) { … }` on paper. Ask: "Where is the start?" (Above the loop.) "Where is the step?" (Inside — the update.) Circle them in different colours.',
      'Run the example. Then change the weekly amount from 12 to 20 and ask for a prediction (3 weeks, 60 coins, 10 spare). Run it.',
      'Change the target to 0 and ask: "How many times does the body run?" (Zero — the condition is false straight away.)',
      'Show the "if instead of while" mistake and run both versions. Ask them to explain the difference in one sentence.',
      'Talk through the infinite-loop mistakes without running them. Use the trace table to show the value never changing (or skipping past 50).',
      'Practice questions, then the quiz. Finish with: "Give me one real-life example of a while loop and one of a for loop."'
    ],
    questionsToAsk: [
      'What goes inside the round brackets of a `while` loop? (Only the condition.)',
      'Where do the start and the update go? (Start before the loop; update inside the body.)',
      'What happens if the condition is `false` the very first time? (The body never runs.)',
      'Would you use `for` or `while` to print the 12 months? (for — we know it is 12.) To keep rolling a dice until you get a six? (while.)',
      'Why can `while (coins !== 50)` be dangerous? (If the value jumps past 50, it is never exactly 50, so the loop never stops.)'
    ],
    watchFor: [
      'Forgetting the update line — the classic infinite loop.',
      'Confusing `if` and `while` because they look alike.',
      'Thinking the loop checks the condition in the middle of the body. It only checks at the top, before each turn — so the body always finishes its turn first.',
      'Putting the `console.log` of the final answer inside the loop and getting it printed every turn.'
    ],
    explorerTips: 'Use physical objects (coins, counters, a cup) for every example and act out the loop before reading the code. Keep the numbers small so a trace table has only 3–5 rows. Colour-code the start, condition and update every time you write a `while` loop on paper.',
    challengerTips: 'Show that any `for` loop can be rewritten as a `while` loop (start above, update at the bottom of the body) and ask them to convert a couple. Give "how many until" puzzles where the growth is not adding: doubling, tripling, halving (bouncing ball). Try the snail-in-the-well challenge, which needs an `if` inside the loop.'
  },
  explorer: {
    analogy: 'Think of a **sweet jar** at a party. The rule is: *"While there are sweets in the jar, you may take one."*\n\n- **Before you start:** the jar has 5 sweets. *(start, before the loop)*\n- **Check:** are there still sweets? *(condition)*\n- **Take one:** the jar now has one fewer. *(update, inside the loop)*\n\nYou keep checking and taking until the jar is empty — then the rule says stop. If you only *looked* at the sweets and never took one, the jar would never empty and you would be there for ever. That is why the update line matters!'
  },
  challenger: {
    deeper: 'With a `while` loop, the **data decides** how many turns happen. Here a ball is dropped from 16 metres and each bounce reaches **half** the height of the one before. We do not tell the loop "4 times" — it works that out by itself. Also notice that a `for` loop is really a `while` loop in disguise: `for (let i = 1; i <= 3; i++) { … }` is the same as writing `let i = 1;` above, `while (i <= 3) { … }`, and putting `i++;` as the last line of the body.',
    code: `let height = 16;
let bounces = 0;

while (height > 1) {
  height = height / 2;
  bounces++;
  console.log("Bounce " + bounces + ": " + height + " m");
}

console.log("The ball is down to 1 m after " + bounces + " bounces.");`,
    output: `Bounce 1: 8 m
Bounce 2: 4 m
Bounce 3: 2 m
Bounce 4: 1 m
The ball is down to 1 m after 4 bounces.`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which is a correctly written `while` loop?',
      options: [
        'while coins < 50 { coins = coins + 5; }',
        'while (coins < 50) { coins = coins + 5; }',
        'while (let coins = 0; coins < 50; coins++) { }',
        'while (coins < 50); coins = coins + 5;'
      ],
      answer: 1,
      hints: ['The condition must be inside round brackets.', 'A `while` loop has only a condition in its brackets — no start or step.'],
      solution: '`while (coins < 50) { coins = coins + 5; }` has the condition in round brackets and the update inside the curly-brace body. Option 3 is mixing it up with a `for` loop.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'Sam\'s game character loses 4 energy points each jump. What is printed?',
      code: `let energy = 10;

while (energy > 0) {
  console.log("Energy: " + energy);
  energy = energy - 4;
}`,
      answer: 'Energy: 10\nEnergy: 6\nEnergy: 2',
      hints: ['The value is printed **before** it goes down.', 'After 2, energy becomes −2. Is `-2 > 0` true?'],
      solution: 'It prints 10, then 10 − 4 = 6, then 6 − 4 = 2. Then energy becomes −2, `-2 > 0` is `false`, and the loop stops. Three lines: **Energy: 10**, **Energy: 6**, **Energy: 2**.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: the body of a `while` loop always runs at least once.',
      answer: false,
      hints: ['When is the condition checked — before or after the first turn?'],
      solution: '**False.** The condition is checked **before** each turn, including the first. If it is `false` at the start, the body runs zero times. (Next lesson you will meet a loop that always runs at least once!)'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks so the program eats the grapes one at a time until there are none left.',
      code: `let grapes = 3;

while (grapes ___ 0) {
  grapes___;
  console.log("Munch! Grapes left: " + grapes);
}

console.log("All gone!");`,
      blanks: [['>', '!=='], ['--', '-= 1', ' -= 1']],
      output: 'Munch! Grapes left: 2\nMunch! Grapes left: 1\nMunch! Grapes left: 0\nAll gone!',
      hints: ['Keep going while there are **more than** 0 grapes.', 'Which operator takes 1 away from a variable?'],
      solution: '`while (grapes > 0)` keeps going while there are grapes, and `grapes--;` eats one each turn (the update). When `grapes` reaches 0, `0 > 0` is `false` and the loop stops.'
    },
    {
      id: 'p5', type: 'error',
      q: 'Tariq wants to pump his bike tyre up to 30, adding 5 with each pump. But it prints `Tyre pressure: 15`. What is wrong?',
      code: `let pressure = 10;

if (pressure < 30) {
  pressure = pressure + 5;
}

console.log("Tyre pressure: " + pressure);`,
      options: [
        '`if` only checks once and runs its body at most once. It should be a `while` loop so the pumping repeats.',
        'The pressure should start at 0.',
        'It should be `pressure <= 30`.',
        'You cannot add numbers inside an if.'
      ],
      answer: 0,
      solutionCode: `let pressure = 10;

while (pressure < 30) {
  pressure = pressure + 5;
}

console.log("Tyre pressure: " + pressure);`,
      output: 'Tyre pressure: 30',
      hints: ['How many times does the body of an `if` run?', 'Which keyword repeats while a condition is true?'],
      solution: '`if` pumps once (10 → 15) and stops. Changing `if` to `while` makes it keep pumping: 15, 20, 25, 30. Then `30 < 30` is `false`, so it prints **Tyre pressure: 30**.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Mei reads 20 pages of her 80-page book every day. Use a `while` loop to print her progress, then a final message, exactly like this:\n`Day 1: page 20`\n`Day 2: page 40`\n`Day 3: page 60`\n`Day 4: page 80`\n`Finished in 4 days!`',
      starter: 'const bookPages = 80;\nlet page = 0;\nlet day = 0;\n\n// while loop here\n\n// final message here\n',
      solutionCode: `const bookPages = 80;
let page = 0;
let day = 0;

while (page < bookPages) {
  page = page + 20;
  day++;
  console.log("Day " + day + ": page " + page);
}

console.log("Finished in " + day + " days!");`,
      check: { output: 'Day 1: page 20\nDay 2: page 40\nDay 3: page 60\nDay 4: page 80\nFinished in 4 days!' },
      hints: ['Keep going while `page < bookPages`.', 'Inside the loop: add 20 to `page`, add 1 to `day`, then print.', 'The "Finished" message goes after the closing `}`.'],
      solution: 'The loop runs while Mei has not reached page 80. Each turn adds 20 pages and one day, then prints. After day 4, `80 < 80` is `false`, so the loop ends and the final message uses `day` (4).'
    },
    {
      id: 'p7', type: 'mcq',
      q: 'Which job is the **best** fit for a `while` loop rather than a `for` loop?',
      options: [
        'Printing the numbers 1 to 10',
        'Printing the 7 days of the week',
        'Printing the 12 months of the year',
        'Watering a plant until the soil is wet enough'
      ],
      answer: 3,
      hints: ['In which job do you **not** know the number of repeats in advance?'],
      solution: 'You do not know how many times you will need to water — you repeat **until** something happens. The other three have a fixed, known number of repeats, which suits a `for` loop.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let round = 1;

while (round <= 3) {
  console.log("Round " + round);
  round++;
}`,
      answer: 'Round 1\nRound 2\nRound 3',
      hints: ['`round` starts at 1 and goes up by 1 each turn.', 'Stop when `round <= 3` is false.'],
      solution: 'The body runs for round 1, 2 and 3. Then `round` becomes 4, `4 <= 3` is `false`, and the loop ends.'
    },
    {
      id: 'p9', type: 'tf', track: 'explorer',
      q: 'True or false: if nothing inside a `while` loop changes the variable in its condition, the loop might never stop.',
      answer: true,
      hints: ['Think about the sweet jar: what if nobody ever takes a sweet?'],
      solution: '**True.** If the condition starts `true` and nothing changes it, it stays `true` for ever — an infinite loop. That is why every `while` loop needs an **update** line.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'A submarine starts 100 m deep and rises 25 m at a time while it is deeper than 10 m. What is printed?',
      code: `let depth = 100;
let rises = 0;

while (depth > 10) {
  depth = depth - 25;
  rises++;
}

console.log(rises, depth);`,
      answer: '4 0',
      hints: ['Make a trace table: depth 100 → 75 → …', 'Check the condition **before** each turn, not in the middle.'],
      solution: 'depth goes 100 → 75 → 50 → 25 → 0, which is 4 rises. When depth is 25, `25 > 10` is still `true`, so it rises once more to 0. Then `0 > 10` is `false`. `console.log(rises, depth)` prints **4 0**.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'A secret spreads around school: on day 1 only **1** person knows, and every day the number of people who know **triples**. Use a `while` loop to find the first day on which **more than 500** people know. Print it exactly like this: `Day 7: 729 people know`',
      starter: 'let people = 1;\nlet day = 1;\n\n// while loop here\n\nconsole.log("Day " + day + ": " + people + " people know");\n',
      solutionCode: `let people = 1;
let day = 1;

while (people <= 500) {
  people = people * 3;
  day++;
}

console.log("Day " + day + ": " + people + " people know");`,
      check: { output: 'Day 7: 729 people know' },
      hints: ['Keep going while the number is **not yet** more than 500 — that is `people <= 500`.', 'Each turn: multiply `people` by 3 and add 1 to `day`.'],
      solution: 'The loop keeps tripling while `people <= 500`: 1 → 3 → 9 → 27 → 81 → 243 → 729, adding a day each time. At 729 the condition is `false`, and `day` is 7. Notice we never told the loop "6 times" — the data decided.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**The snail in the well.** A snail is at the bottom of a 10 m well. Every day it climbs **up 3 m**. Every night it slides **down 2 m** — but only if it has not escaped yet! Use a `while` loop to print each day\'s height after climbing, then the escape day. Your output must start like this:\n`Day 1: climbed to 3 m`\n`Day 2: climbed to 4 m`\n…and end with `Out of the well on day 8!`',
    starter: 'const wellDepth = 10;\nlet height = 0;\nlet day = 0;\n\n// while the snail is still in the well...\n\n',
    solutionCode: `const wellDepth = 10;
let height = 0;
let day = 0;

while (height < wellDepth) {
  day++;
  height = height + 3;
  console.log("Day " + day + ": climbed to " + height + " m");
  if (height < wellDepth) {
    height = height - 2;
  }
}

console.log("Out of the well on day " + day + "!");`,
    check: { output: 'Day 1: climbed to 3 m\nDay 2: climbed to 4 m\nDay 3: climbed to 5 m\nDay 4: climbed to 6 m\nDay 5: climbed to 7 m\nDay 6: climbed to 8 m\nDay 7: climbed to 9 m\nDay 8: climbed to 10 m\nOut of the well on day 8!' },
    hints: [
      'The loop should keep going while `height < wellDepth`.',
      'Inside the loop, each day: add 1 to `day`, add 3 to `height`, then print.',
      'The night slide needs an `if`: only slide down 2 if the snail is **still** below the top.'
    ],
    solution: 'Each turn is one day and night. The snail climbs 3, we print the height, and then — **only if it is still in the well** — it slides back 2. So each full day it gains just 1 m: day 7 ends at 7 m after sliding. On day 8 it climbs from 7 to 10 m, the `if` stops the slide, and `10 < 10` is `false`, so the loop ends. Many people guess day 10 — the loop proves it is day 8!'
  },
  quiz: [
    {
      q: 'When is a `while` loop usually a better choice than a `for` loop?',
      options: [
        'When you want to count from 1 to 10',
        'When you repeat until something happens and do not know how many turns it will take',
        'When you never want the code to repeat',
        'When you want the code to run faster'
      ],
      answer: 1,
      hint: 'Think about the savings jar — did we know the number of weeks?',
      explain: '`while` loops are ideal for "keep going until…" jobs where the number of turns is not known in advance.'
    },
    {
      q: 'What does this print?',
      code: 'let n = 5;\nwhile (n > 5) {\n  console.log("Hi");\n  n++;\n}\nconsole.log("Done");',
      options: ['Hi then Done', 'Hi printed for ever', 'Hi printed 5 times, then Done', 'Just Done'],
      answer: 3,
      hint: 'Check the condition with n = 5 before the first turn.',
      explain: '`5 > 5` is `false`, so the body never runs. Only `Done` is printed.'
    },
    {
      q: 'In a `while` loop, where should the variable in the condition be **changed**?',
      options: ['Inside the loop body', 'Inside the round brackets', 'It should never change', 'After the loop has finished'],
      answer: 0,
      hint: 'The update is what moves the loop towards stopping.',
      explain: 'The update goes inside the body, so each turn moves the loop closer to the condition becoming `false`.'
    },
    {
      q: 'What is the value of `weeks` when this loop ends?',
      code: 'let coins = 0;\nlet weeks = 0;\nwhile (coins < 30) {\n  coins = coins + 10;\n  weeks++;\n}',
      options: ['2', '4', '3', '30'],
      answer: 2,
      hint: 'Trace it: coins 10, 20, 30…',
      explain: 'coins goes 10, 20, 30 — three turns. Then `30 < 30` is `false`. So `weeks` is 3.'
    },
    {
      q: 'Why is `while (coins !== 50)` risky if `coins` goes up by 12 each time from 0?',
      options: [
        'Because `!==` is not allowed in loops',
        'Because 50 is an odd number',
        'Because the loop runs only once',
        'Because coins jumps from 48 to 60 and is never exactly 50, so the loop never stops'
      ],
      answer: 3,
      hint: 'List the values: 12, 24, 36, 48…',
      explain: 'The value skips over 50, so `coins !== 50` stays true for ever. `coins < 50` is the safe choice.'
    }
  ],
  flashcards: [
    { front: 'Shape of a `while` loop?', back: '`while (condition) { body }` — start before the loop, update inside the body.' },
    { front: 'When should you choose `while` over `for`?', back: 'When you repeat until something happens and do not know the number of turns in advance.' },
    { front: 'Can a `while` loop run zero times?', back: 'Yes — if the condition is false the first time it is checked.' },
    { front: 'Most common `while` loop bug?', back: 'Forgetting the update line, so the condition never changes — an infinite loop.' }
  ],
  summary: [
    'A **`while` loop** repeats its body as long as its condition is `true`.',
    'The start (a variable) goes **before** the loop; the **update** goes **inside** the body.',
    'Forget the update, or wait for an exact value that gets skipped, and you get an **infinite loop**.',
    'If the condition is `false` at the start, the body runs **zero** times.',
    'Use `for` when you know how many times; use `while` when you repeat **until something happens**.'
  ]
});
