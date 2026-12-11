JSA.lesson({
  id: 'l4-1',
  title: 'What Are Loops?',
  objectives: [
    'Explain what a loop is and why programmers use loops instead of copying the same line again and again.',
    'Name the three parts of a counting loop: the start, the keep-going condition and the step.',
    'Explain what an infinite loop is, why it is a problem, and how to avoid writing one.',
    'Trace a simple loop in a table, one turn at a time, to predict exactly what it prints.'
  ],
  explanation: [
    'Imagine your PE teacher says: **"Run 5 laps of the field."** Nobody gives you five separate instructions. You just keep running and keep count until you reach 5. Computers are brilliant at this kind of repeating — and they never get bored, tired or lose count.',
    'Without a loop, printing "Lap done!" five times means typing `console.log("Lap done!");` five times. That is boring, easy to get wrong, and what happens if the coach changes it to 500 laps? A **loop** is code that **repeats** a block of instructions for you, as many times as you need.',
    'The instructions inside the loop are called the **loop body**. Each time the body runs once is called an **iteration** — you can just say a **turn**. A loop that runs 5 times has 5 iterations.',
    'Most counting loops have **three parts**:\n- **Start** — make a counter variable and give it a first value, e.g. `let lap = 1`.\n- **Keep-going condition** — a true/false question checked *before every turn*, e.g. `lap <= 5` ("have I still got laps to run?").\n- **Step** — how the counter changes *after every turn*, e.g. `lap++` (add 1).',
    'Here is the rhythm: check the condition → if it is `true`, run the body → do the step → check again… As soon as the condition is `false`, the loop stops and JavaScript carries on with the code **after** the loop.',
    'In this lesson you will meet your first loop, the `for` loop, which keeps all three parts together on one line. Next lesson we will learn every detail of it — for now, focus on the big idea.',
    'If the condition **never becomes false**, the loop never stops. That is called an **infinite loop**. The page freezes, the computer fan whirrs, and you have to close the tab. The most common cause is forgetting the step, so the counter never changes. Before you run a loop, always ask: **"Will my condition become false one day?"**',
    'To understand a loop, programmers **trace** it: they draw a table with one row per turn and write down the counter, whether the condition is true, and what gets printed. Tracing is like *being the computer* — slow, careful, one step at a time. It is the best way to predict what a loop will do and to find bugs.'
  ],
  keyTerms: [
    { term: 'loop', meaning: 'Code that repeats a block of instructions again and again while a condition is true.' },
    { term: 'loop body', meaning: 'The instructions inside the loop\'s curly braces `{ }` — the part that gets repeated.' },
    { term: 'iteration', meaning: 'One turn of a loop: the body running once. A loop that runs 5 times has 5 iterations.' },
    { term: 'counter', meaning: 'A variable that keeps count of which turn the loop is on, such as `lap`.' },
    { term: 'keep-going condition', meaning: 'The true/false question checked before every turn. The loop keeps going while it is `true` and stops when it is `false`.' },
    { term: 'step', meaning: 'The change made to the counter after every turn, such as `lap++` (add 1).' },
    { term: 'infinite loop', meaning: 'A loop whose condition never becomes false, so it never stops and freezes the program.' },
    { term: 'trace table', meaning: 'A table with one row per turn that records the variables and output, used to predict and check what a loop does.' }
  ],
  realLife: {
    emoji: '🏃',
    title: 'Counting laps on your fingers',
    text: 'When Coach Amir says "5 laps", your brain runs a loop without you noticing. **Start:** you hold up 1 finger for lap 1. **Keep-going condition:** before each lap you ask "have I done fewer than 5… or exactly 5?" **Body:** you run a lap. **Step:** you put up one more finger. When the answer to the question is "I have done all 5", you stop and go and get a drink. If you forgot to put up a new finger each time (no step), you would think you were still on lap 1 — and you would run *forever*. That is an infinite loop!'
  },
  visual: [
    {
      type: 'cards',
      caption: 'Loops are everywhere in everyday life',
      items: [
        { emoji: '🎵', title: 'Song on repeat', text: 'Play the song. Is repeat still on? Then play it again.' },
        { emoji: '🪥', title: 'Brushing teeth', text: 'Brush one tooth, move to the next, until every tooth is clean.' },
        { emoji: '🏃', title: 'Running laps', text: 'Run a lap, add one to your count, until you reach the target.' },
        { emoji: '🍪', title: 'Eating biscuits', text: 'While there are biscuits left in the packet… take one!' }
      ]
    },
    {
      type: 'flow',
      caption: 'The rhythm of every counting loop',
      nodes: [
        { kind: 'start', text: 'Start: let lap = 1' },
        { kind: 'decision', text: 'Keep-going condition: lap <= 5 ?', yes: 'run the body', no: 'leave the loop' },
        { kind: 'process', text: 'Body: console.log("Lap " + lap + " done!")' },
        { kind: 'process', text: 'Step: lap++ then go back and check again' },
        { kind: 'end', text: 'Carry on with the code after the loop' }
      ]
    },
    {
      type: 'table',
      caption: 'A trace table for the example loop — one row per check of the condition',
      headers: ['Turn', 'lap', 'lap <= 5 ?', 'What happens'],
      rows: [
        ['1', '1', 'true', 'prints "Lap 1 done!", then lap becomes 2'],
        ['2', '2', 'true', 'prints "Lap 2 done!", then lap becomes 3'],
        ['3', '3', 'true', 'prints "Lap 3 done!", then lap becomes 4'],
        ['4', '4', 'true', 'prints "Lap 4 done!", then lap becomes 5'],
        ['5', '5', 'true', 'prints "Lap 5 done!", then lap becomes 6'],
        ['—', '6', 'false', 'loop stops — nothing printed']
      ]
    }
  ],
  syntax: {
    code: 'for (start; keepGoingCondition; step) {\n  // loop body: the code to repeat\n}\n\nfor (let lap = 1; lap <= 5; lap++) {\n  console.log("Lap " + lap + " done!");\n}',
    notes: [
      'The three parts go inside the round brackets, separated by **semicolons** `;`.',
      'The **start** runs only once, at the very beginning.',
      'The **condition** is checked before every turn. `true` → run the body. `false` → stop.',
      'The **step** runs after every turn, then the condition is checked again.',
      'The **body** goes inside curly braces `{ }`. Indent it by 2 spaces so it is easy to see what repeats.'
    ]
  },
  example: {
    title: 'Coach Amir\'s five laps',
    code: `console.log("Warm-up starts!");

for (let lap = 1; lap <= 5; lap++) {
  console.log("Lap " + lap + " done!");
}

console.log("Great run! Time for a drink.");`,
    output: `Warm-up starts!
Lap 1 done!
Lap 2 done!
Lap 3 done!
Lap 4 done!
Lap 5 done!
Great run! Time for a drink.`
  },
  lineByLine: [
    { code: 'console.log("Warm-up starts!");', explain: 'This line is **before** the loop, so it runs just once, like normal code.' },
    { code: 'for (let lap = 1; lap <= 5; lap++) {', explain: 'The loop line. **Start:** make a counter `lap` holding 1. **Condition:** keep going while `lap <= 5`. **Step:** after each turn, `lap++` adds 1 to `lap`.' },
    { code: '  console.log("Lap " + lap + " done!");', explain: 'The **body** — the line that repeats. Each turn it joins the text with the *current* value of `lap`, so it prints Lap 1, then Lap 2, and so on.' },
    { code: '}', explain: 'The closing curly brace marks the end of the body. JavaScript now jumps back up to do the step and check the condition again.' },
    { code: '(lap becomes 6)', explain: 'After lap 5, the step makes `lap` 6. Now `6 <= 5` is `false`, so the loop stops. Lap 6 is never printed.' },
    { code: 'console.log("Great run! Time for a drink.");', explain: 'This line is **after** the loop, so it runs once, only when the loop has completely finished.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the step (an infinite loop!)',
      wrong: `// ⚠ Do NOT run this — it never stops!
for (let lap = 1; lap <= 5; ) {
  console.log("Lap " + lap);
}`,
      right: `for (let lap = 1; lap <= 5; lap++) {
  console.log("Lap " + lap);
}`,
      why: 'With no step, `lap` stays at 1 for ever. `1 <= 5` is always `true`, so the loop never ends and the page freezes. Every loop needs something that moves it towards the condition becoming `false`.'
    },
    {
      title: 'Using < when you meant <=',
      wrong: `for (let lap = 1; lap < 5; lap++) {
  console.log("Lap " + lap);
}`,
      right: `for (let lap = 1; lap <= 5; lap++) {
  console.log("Lap " + lap);
}`,
      why: '`lap < 5` is `false` when `lap` is 5, so the loop stops after lap 4 — one lap short! This is called an **off-by-one** mistake. Trace the last turn carefully: should the final number be included? If yes, use `<=`.'
    },
    {
      title: 'A condition that is false from the very start',
      wrong: `for (let lap = 1; lap >= 5; lap++) {
  console.log("Lap " + lap);
}`,
      right: `for (let lap = 1; lap <= 5; lap++) {
  console.log("Lap " + lap);
}`,
      why: 'At the start `lap` is 1, and `1 >= 5` is `false`. The condition is checked **before** the first turn, so the body never runs at all and nothing is printed. Read the condition as "keep going while…" and check it makes sense for the very first value.'
    }
  ],
  teacher: {
    overview: 'This lesson is about the **idea** of repetition, not syntax perfection. The "aha" is: a loop is a start, a question and a step, going round and round until the question says no. If they can trace a 5-turn loop in a table and explain why a missing step causes an infinite loop, the lesson is a success. The `for` syntax gets a full lesson next time.',
    script: [
      'Unplugged first: stand up. Say: "Do 5 star jumps and count out loud." Then ask: "How did you know when to stop?" (I counted and stopped at 5.) Say: "You just ran a loop!"',
      'Write on paper: **Start** (count = 1), **Question** (is count 5 or less?), **Do** (one jump), **Step** (count goes up by 1). Act it out again, saying each part aloud.',
      'Say: "Now imagine I forgot the step — you never add 1. What happens?" (You would jump forever.) Say: "That is an infinite loop. In code, the page freezes."',
      'Show the example. Point to each part of the `for (...)` line and match it to the paper labels. Ask them to predict the output before you run it.',
      'Run it. Then change `5` to `8` and ask them to predict first. Change the start to `3` and predict again (Lap 3 to Lap 5).',
      'Draw the trace table on paper together. One student is "the computer" and reads each row aloud; the other fills in the table. Swap roles for a second loop.',
      'Show the three mistakes. For the infinite loop one, do **not** run it — explain it with the trace table instead (the `lap` column never changes).',
      'Give 15 minutes of practice questions, then the quiz. Finish by asking each student to name the three parts of a loop from memory.'
    ],
    questionsToAsk: [
      'What are the three parts of a counting loop? (Start, keep-going condition, step.)',
      'When is the condition checked — before or after each turn? (Before every turn, including the very first one.)',
      'What would happen if the step was missing? (The counter never changes, the condition stays true, and the loop never stops — an infinite loop.)',
      'If a loop counts from 1 while the counter is `<= 4`, how many times does the body run? (4 times.)',
      'What value does the counter have when the loop finally stops in the lap example? (6.)'
    ],
    watchFor: [
      'Thinking the loop stops the moment the counter reaches the last number. It actually stops when the condition is **false** — one step later.',
      'Believing code after the closing `}` repeats too. Only the body inside the braces repeats.',
      'Mixing up `<` and `<=` (off-by-one errors). Encourage them to trace the final turn every time.',
      'Being scared of infinite loops. Reassure them: it happens to every programmer; you just close the tab and add the step.'
    ],
    explorerTips: 'Stay unplugged for longer: use real counters (buttons, coins or Lego bricks) and move one across each turn. Let them say the trace table rows out loud before writing anything. Keep loops short (3–5 turns) and always print the counter so they can see it change. Repeat the phrase "start, question, step" until it sticks.',
    challengerTips: 'Ask them to predict the number of turns for loops like `for (let i = 3; i <= 12; i++)` without tracing every row (12 − 3 + 1 = 10). Ask how many times the condition is checked (one more than the number of turns). Let them try the challenger code with a running total and explain the trace table for it.'
  },
  explorer: {
    analogy: 'Think of a **skipping rope** game. Before every jump you ask one question: **"Have I done fewer than 10 jumps… or exactly 10?"**\n\n- **Start:** you begin on jump number 1.\n- **Question (condition):** still on jump 10 or less? Then jump!\n- **Body:** you jump and shout the number.\n- **Step:** your number goes up by 1.\n\nWhen you reach jump 11, the answer to the question is **no**, so you stop and pass the rope to your friend. A loop is just this question-jump-count rhythm, done by the computer.'
  },
  challenger: {
    deeper: 'A loop changes the **state** of the program on every turn. Here each lap adds 400 metres to a running total. Notice that the condition is checked **one more time than the body runs**: 4 turns means 5 checks (the last check is the `false` one that stops the loop). A quick way to count the turns of a loop that goes up by 1 is **last − first + 1**: from 1 to 4 is 4 − 1 + 1 = 4 turns; from 3 to 12 would be 12 − 3 + 1 = 10 turns.',
    code: `let metres = 0;

for (let lap = 1; lap <= 4; lap++) {
  metres = metres + 400;
  console.log("After lap " + lap + ": " + metres + " metres");
}

console.log("Total: " + metres + " metres");`,
    output: `After lap 1: 400 metres
After lap 2: 800 metres
After lap 3: 1200 metres
After lap 4: 1600 metres
Total: 1600 metres`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is a **loop** in programming?',
      options: [
        'A line of code that only runs once',
        'Code that repeats a block of instructions while a condition is true',
        'A type of variable that stores numbers',
        'An error that happens when you forget a semicolon'
      ],
      answer: 1,
      hints: ['Think about the running laps example.', 'The key word is *repeat*.'],
      solution: 'A loop **repeats** a block of instructions (the body) again and again while its condition is `true`. It saves us from copying the same line many times.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: the keep-going condition is checked **before** every turn of the loop, including the very first one.',
      answer: true,
      hints: ['Look at the flowchart: what comes straight after the start?'],
      solution: '**True.** The loop asks its question before every turn. If the answer is already `false` at the start, the body never runs at all.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this code print?',
      code: `for (let lap = 1; lap <= 3; lap++) {
  console.log("Lap " + lap);
}`,
      answer: 'Lap 1\nLap 2\nLap 3',
      hints: ['Start a trace table: lap starts at 1.', 'When `lap` becomes 4, is `4 <= 3` true?'],
      solution: 'The body runs for `lap` = 1, 2 and 3, printing **Lap 1**, **Lap 2**, **Lap 3** on separate lines. When `lap` becomes 4, `4 <= 3` is `false`, so the loop stops.'
    },
    {
      id: 'p4', type: 'mcq',
      q: 'In `for (let jump = 1; jump <= 10; jump++)`, which part is the **step**?',
      options: ['let jump = 1', 'jump <= 10', 'jump++', 'for'],
      answer: 2,
      hints: ['The step changes the counter after every turn.', 'Which part makes `jump` bigger?'],
      solution: '`jump++` is the step: it adds 1 to `jump` after each turn. `let jump = 1` is the start, and `jump <= 10` is the keep-going condition.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'This loop counts its own turns. What number is printed at the end?',
      code: `let turns = 0;

for (let n = 1; n < 4; n++) {
  turns++;
}

console.log(turns);`,
      options: ['4', '3', '0', '5'],
      answer: 1,
      hints: ['Look carefully: is it `<` or `<=`?', 'Trace it: n = 1, 2, 3… is `4 < 4` true?'],
      solution: 'The body runs when `n` is 1, 2 and 3. When `n` becomes 4, `4 < 4` is `false`, so the loop stops. `turns` was increased 3 times, so it prints **3**.'
    },
    {
      id: 'p6', type: 'error',
      q: 'Kofi wants to print `Stretch 1` up to `Stretch 4` for his warm-up, but nothing appears at all. What is wrong?',
      code: `for (let stretch = 1; stretch >= 4; stretch++) {
  console.log("Stretch " + stretch);
}`,
      options: [
        'The step should be `stretch--`.',
        'The condition `stretch >= 4` is false at the start (1 is not >= 4), so the body never runs. It should be `stretch <= 4`.',
        'You cannot use the word stretch as a variable name.',
        'The body needs a semicolon after the closing brace.'
      ],
      answer: 1,
      solutionCode: `for (let stretch = 1; stretch <= 4; stretch++) {
  console.log("Stretch " + stretch);
}`,
      output: 'Stretch 1\nStretch 2\nStretch 3\nStretch 4',
      hints: ['What is the value of `stretch` the very first time the condition is checked?', 'Is `1 >= 4` true or false?'],
      solution: 'The condition is checked before the first turn. `stretch` is 1, and `1 >= 4` is `false`, so the loop ends straight away. Changing it to `stretch <= 4` ("keep going while stretch is 4 or less") prints Stretch 1 to Stretch 4.'
    },
    {
      id: 'p7', type: 'fill',
      q: 'Fill in the three blanks so the loop prints the numbers 1, 2, 3, 4 (each on its own line).',
      code: `for (let i = ___; i <= ___; ___) {
  console.log(i);
}`,
      blanks: [['1'], ['4'], ['i++', 'i += 1', 'i = i + 1']],
      output: '1\n2\n3\n4',
      hints: ['The first blank is the start value.', 'The second is the last number you want printed. The third makes `i` go up by 1.'],
      solution: '`let i = 1` starts at 1, `i <= 4` keeps going up to and including 4, and `i++` adds 1 each turn. Output: 1, 2, 3, 4.'
    },
    {
      id: 'p8', type: 'tf', track: 'explorer',
      q: 'True or false: an **infinite loop** is a loop that runs exactly 1000 times and then stops.',
      answer: false,
      hints: ['What does the word *infinite* mean?'],
      solution: '**False.** An infinite loop **never** stops, because its condition never becomes `false`. A loop that runs 1000 times is just a long loop — it does finish.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Use a loop to print `Hip hip hooray!` exactly **3** times.',
      starter: '// Fill in the loop: start at 1, keep going while the counter is 3 or less, add 1 each time\nfor (let cheer = 1; cheer <= 3; cheer++) {\n  // print here\n}\n',
      solutionCode: `for (let cheer = 1; cheer <= 3; cheer++) {
  console.log("Hip hip hooray!");
}`,
      check: { output: 'Hip hip hooray!\nHip hip hooray!\nHip hip hooray!' },
      hints: ['The loop line is already written for you.', 'Put `console.log("Hip hip hooray!");` inside the curly braces.'],
      solution: 'Put the `console.log` **inside** the braces so it repeats. The counter goes 1, 2, 3, so the cheer is printed 3 times.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'Priya wrote `for (let lap = 10; lap >= 1; lap++)`. She says it is a countdown from 10 to 1. Explain why it is actually an **infinite loop**, and how to fix it.',
      hints: ['Trace the first three turns. What happens to `lap`?', 'Will `lap >= 1` ever become false if `lap` keeps growing?'],
      solution: '`lap` starts at 10 and the step `lap++` makes it **bigger**: 11, 12, 13… The condition `lap >= 1` stays `true` for ever, so the loop never stops. For a countdown the step must go **down**: `lap--`. Then `lap` goes 10, 9, … 1, 0 and the loop stops when `0 >= 1` is `false`.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Trace carefully. A magic bean doubles its height every night. What is printed?',
      code: `let height = 1;

for (let night = 1; night <= 4; night++) {
  height = height * 2;
}

console.log("Height: " + height + " cm");`,
      answer: 'Height: 16 cm',
      hints: ['Make a trace table with columns `night` and `height`.', 'Night 1: 2. Night 2: 4. Keep going…'],
      solution: 'The body runs 4 times: `height` goes 1 → 2 → 4 → 8 → 16. The `console.log` is **after** the loop, so it prints only once: **Height: 16 cm**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Skipping challenge.** Make a variable `target` holding `6`. Use a loop to print `Skip 1` up to `Skip 6` — but your loop must use `target` in its condition, not the number 6. After the loop, print `Wow, 6 skips!` using `target` too. (If someone changes `target` to 20, your program should still be correct without any other changes.)',
    starter: 'let target = 6;\n\n// Your loop here\n\n// Your final message here\n',
    solutionCode: `let target = 6;

for (let skip = 1; skip <= target; skip++) {
  console.log("Skip " + skip);
}

console.log("Wow, " + target + " skips!");`,
    check: { output: 'Skip 1\nSkip 2\nSkip 3\nSkip 4\nSkip 5\nSkip 6\nWow, 6 skips!' },
    hints: [
      'The condition can compare the counter with a variable: `skip <= target`.',
      'Join text and numbers with `+`: `"Skip " + skip`.',
      'The final message goes **after** the closing `}` so it only prints once.'
    ],
    solution: 'The loop is `for (let skip = 1; skip <= target; skip++)`. Because the condition uses `target`, changing that one variable changes how many times the loop runs. The last line, outside the loop, builds the message `"Wow, " + target + " skips!"`.'
  },
  quiz: [
    {
      q: 'Why do programmers use loops?',
      options: [
        'To make the code run slower',
        'To store lots of text',
        'To repeat instructions without copying them out again and again',
        'To stop the program from running'
      ],
      answer: 2,
      hint: 'Think about printing "Lap done!" 500 times.',
      explain: 'A loop repeats a block of code for us, so we write it once instead of copying it many times.'
    },
    {
      q: 'Which part of a counting loop runs only **once**, at the very beginning?',
      options: ['The start', 'The condition', 'The step', 'The body'],
      answer: 0,
      hint: 'You only make the counter once.',
      explain: 'The start (e.g. `let lap = 1`) runs once. The condition, body and step happen again on every turn.'
    },
    {
      q: 'What is an **infinite loop**?',
      options: [
        'A loop that runs exactly once',
        'A loop with a very big number in it',
        'A loop that counts backwards',
        'A loop whose condition never becomes false, so it never stops'
      ],
      answer: 3,
      hint: 'Infinite means "without an end".',
      explain: 'If the condition never becomes `false`, the loop never stops — usually because the step is missing or goes the wrong way.'
    },
    {
      q: 'How many times does this print `Go!`?',
      code: 'for (let i = 1; i <= 6; i++) {\n  console.log("Go!");\n}',
      options: ['5', '6', '7', '1'],
      answer: 1,
      hint: 'Count the values of i for which `i <= 6` is true.',
      explain: '`i` takes the values 1, 2, 3, 4, 5 and 6 — six turns. When `i` becomes 7 the condition is false.'
    },
    {
      q: 'Which of these loops would **never stop**?',
      options: [
        'for (let i = 1; i <= 5; i++)',
        'for (let i = 5; i >= 1; i--)',
        'for (let i = 1; i <= 5; i--)',
        'for (let i = 0; i < 5; i++)'
      ],
      answer: 2,
      hint: 'Look for a step that moves the counter the wrong way.',
      explain: 'In the third loop `i` goes 1, 0, −1, −2… It gets smaller for ever, so `i <= 5` is always true. The step goes the wrong way.'
    }
  ],
  flashcards: [
    { front: 'What is a loop?', back: 'Code that repeats a block of instructions while a condition is true.' },
    { front: 'The three parts of a counting loop?', back: 'Start (e.g. `let lap = 1`), keep-going condition (e.g. `lap <= 5`), step (e.g. `lap++`).' },
    { front: 'What is an iteration?', back: 'One turn of a loop — the body running once.' },
    { front: 'What causes an infinite loop?', back: 'A condition that never becomes false — often a missing step or a step going the wrong way.' },
    { front: 'What is a trace table?', back: 'A table with one row per turn, recording the variables and output, so you can predict what a loop does.' }
  ],
  summary: [
    'A **loop** repeats a block of code (the **body**) so you do not have to copy it out again and again.',
    'Counting loops have three parts: a **start**, a **keep-going condition** and a **step**.',
    'The condition is checked **before every turn**. When it becomes `false`, the loop stops and the code after it runs.',
    'If the condition never becomes `false`, you get an **infinite loop** — always make sure your step moves the counter towards the end.',
    'A **trace table** (one row per turn) is the best way to predict a loop\'s output and find bugs.'
  ]
});
