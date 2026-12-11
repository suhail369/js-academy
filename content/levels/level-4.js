JSA.levelGuide(4, {
  overview: 'Level 4 teaches the computer\'s greatest superpower: **repetition**. Students start with the idea of a loop (a start, a keep-going condition and a step), then learn the three loop types — `for` when you know how many times, `while` when you repeat until something happens, and `do...while` when the body must run at least once. They then learn to control loops with `break` (leave early) and `continue` (skip a turn), build grids and patterns with nested loops, and finish by solving classic puzzles (sums, factorials, counting vowels, reversing words, Clap/Stomp, primes) and building the Times Table Trainer project. Throughout, the core skill is **tracing**: predicting a loop\'s behaviour turn by turn in a table.',
  whyItMatters: 'Almost every real program repeats something: a game redraws the screen 60 times a second, a music app goes through a playlist, a website shows every message in a chat. Without loops, programmers would have to copy code thousands of times. Loops also change how students think — instead of solving one case, they describe a **process** that works for any number of cases. Level 5 (functions) and Level 6 (arrays) build directly on this: looping through lists and repeating work inside functions are everyday skills for every programmer.',
  goals: [
    'Explain what a loop is and identify its start, keep-going condition and step (or update).',
    'Write `for`, `while` and `do...while` loops correctly and choose the right one for a job.',
    'Trace any short loop in a table and predict its exact output, including off-by-one edge cases.',
    'Recognise and avoid infinite loops (missing update, step in the wrong direction, skipped exact values, `continue` before the update).',
    'Use `break` to stop a search early and `continue` to skip unwanted turns, and explain the difference.',
    'Use nested loops to build grids and patterns, printing one finished row at a time.',
    'Apply loop recipes — running total, running product, counter, string builder and decide-each-turn — to solve puzzles.'
  ],
  prerequisites: [
    'Variables with `let` and `const`, and updating them (`score = score + 1`, `+=`, `++`, `--`) — Level 2.',
    'Strings: joining with `+`, `.length`, and reading one character with `word[i]` (positions start at 0) — Level 2.',
    'Numbers and arithmetic, especially the remainder operator `%` and `Math.floor` — Level 2.',
    'Comparison operators, `if` / `else if` / `else`, and logical operators `&&`, `||`, `!` — Level 3.',
    'Booleans and true/false conditions, which every loop condition depends on — Levels 2 and 3.'
  ],
  keyVocabulary: [
    { term: 'loop', meaning: 'Code that repeats a block of instructions while a condition is true.' },
    { term: 'iteration', meaning: 'One turn of a loop — the body running once.' },
    { term: 'loop body', meaning: 'The code inside the loop\'s curly braces that gets repeated.' },
    { term: 'counter', meaning: 'A variable that tracks which turn the loop is on, or how many times something happened.' },
    { term: 'condition', meaning: 'The true/false question checked to decide whether the loop keeps going.' },
    { term: 'step / update', meaning: 'The change to the counter that moves the loop towards finishing, e.g. `i++` or `coins = coins + 12`.' },
    { term: 'infinite loop', meaning: 'A loop whose condition never becomes false, so it never stops.' },
    { term: 'trace table', meaning: 'A table with one row per turn, recording variables and output, used to predict and debug loops.' },
    { term: 'break', meaning: 'Leaves the loop immediately; the code after the loop runs next.' },
    { term: 'continue', meaning: 'Skips the rest of the current turn and moves on to the next turn.' },
    { term: 'nested loop', meaning: 'A loop inside another loop. The inner loop runs completely for every outer turn.' },
    { term: 'accumulator', meaning: 'A variable that collects a result across turns, like a running total (starts at 0) or running product (starts at 1).' },
    { term: 'off-by-one error', meaning: 'A loop that runs one time too many or too few, often caused by `<` vs `<=` or starting at the wrong index.' }
  ],
  misconceptions: [
    {
      myth: 'The loop stops the moment the counter reaches the last number.',
      truth: 'The loop stops when the condition is checked and found to be **false**. In `for (let lap = 1; lap <= 5; lap++)` the counter becomes 6 before the loop stops. Tracing the final check in a table makes this visible.'
    },
    {
      myth: 'The condition is checked all the time, so the loop stops halfway through the body as soon as it becomes false.',
      truth: 'The condition is only checked at the top (or the bottom, for `do...while`) of each turn. Once a turn starts, the whole body runs unless `break` or `continue` is used.'
    },
    {
      myth: '`while` and `if` do the same thing.',
      truth: '`if` checks once and runs its body at most once. `while` keeps checking and repeating until the condition is false.'
    },
    {
      myth: '`continue` means "carry on as normal".',
      truth: 'In JavaScript, `continue` means **skip the rest of this turn** and go to the next one. `break` is the one that leaves the loop.'
    },
    {
      myth: '`break` stops the whole program.',
      truth: '`break` only leaves the loop it is directly inside. Code after the loop still runs — and in nested loops, a `break` in the inner loop does not stop the outer loop.'
    },
    {
      myth: 'In nested loops, both counters go up together (1-1, 2-2, 3-3).',
      truth: 'The inner loop runs all the way through for every single outer turn: 1-1, 1-2, 1-3, then 2-1, 2-2, 2-3, and so on.'
    },
    {
      myth: 'Every accumulator starts at 0.',
      truth: 'Totals and counters start at 0, but a running **product** must start at 1 (otherwise everything is multiplied by 0), and a string builder starts at `""`.'
    }
  ],
  pacing: {
    explorer: 'Allow about 3 weeks (around 10 sessions). Spend a full session on l4-1 with lots of unplugged acting-out before touching `for` syntax. Teach l4-2 and l4-3 over two sessions each, with a trace table for every example. l4-4 to l4-6 can take one session each, keeping loops short (3–5 turns) and always printing the counter. Give l4-7 two sessions with grid paper. In l4-8, focus on the running total, counter and reverse-a-word recipes and treat primes as optional. Build the project over two sessions, aiming first for Parts 1, 2 and the first statistics.',
    challenger: 'Allow about 2 weeks (around 7 sessions). l4-1 and l4-2 together in one session, l4-3 and l4-4 together, l4-5 and l4-6 together. Give l4-7 and l4-8 a session each, pushing into triangle patterns, the checkerboard, prime numbers and the square-root shortcut. Complete the full project in one session plus extensions (found flag, triangle, bar chart). Ask them to rewrite `for` loops as `while` loops and explain the efficiency of their solutions.'
  },
  unplugged: [
    {
      title: 'Be the computer',
      text: 'One student is "the computer" and gets a card with a loop written on it, e.g. `for (let i = 1; i <= 4; i++) { say i × 3 }`. They must act it out exactly, saying each check aloud ("Is 1 less than or equal to 4? Yes!"). The other student fills in a trace table on paper and catches any mistakes. Swap roles. Then give a card with no step and ask: "What would happen if you followed this exactly?" (You would never stop.)'
    },
    {
      title: 'Lost-property search (break and continue)',
      text: 'Lay 10 playing cards face down in a row. **Break round:** turn them over one at a time and stop as soon as you find a heart — count how many cards you had to turn. **Continue round:** go along the whole row, but skip (do not turn over) any card with a sticky note on it. Afterwards, ask which round was `break` and which was `continue`, and why.'
    },
    {
      title: 'Grid colouring (nested loops)',
      text: 'On squared paper, outline a 4 × 6 grid. Read out a nested loop in words: "For each row from 1 to 4, for each column from 1 to 6, colour the square if row + column is even." Students colour it in order, row by row, and discover a checkerboard. Then try "colour the square if column is less than or equal to row" to discover a triangle.'
    },
    {
      title: 'The savings race (while loops)',
      text: 'Each student picks a target (e.g. 50 coins) and a weekly saving amount (e.g. 12). Using counters or a pencil, they add their amount week by week, ticking a box for each week, until they reach or pass the target. Compare: who got there in fewer weeks? Then ask: "Did you know the number of weeks before you started?" — that is why this is a `while` loop, not a `for` loop.'
    }
  ],
  assessment: 'A student is ready for Level 5 when they can, without help: (1) write a `for` loop that counts up, down or in steps, and a `while` loop with a correct update; (2) trace a 4–6 turn loop in a table and predict its exact output, including the final value of the counter; (3) explain and fix an infinite loop (missing update or wrong direction) and an off-by-one error; (4) correctly use `break` to stop a search and `continue` to skip items, and say which is which; (5) print a small grid or triangle pattern with nested loops; and (6) solve one loop puzzle such as summing 1 to n or counting vowels, choosing the right starting value. A good final check is the Times Table Trainer: an Explorer should complete Parts 1, 2 and 4; a Challenger should complete all five parts and explain why changing `table` still works. Mini-quiz scores of 4/5 or better across the level are a strong sign of readiness.',
  revisionPlan: 'Week 1 after the level: use the flashcards (spaced repetition) for 5–10 minutes a session, focusing on loop shapes, `break` vs `continue`, and starting values for accumulators. Week 2: one "predict the output" warm-up each session — write a short loop on paper, predict with a trace table, then run it. Rotate through the loop types and include at least one nested loop. Week 3: re-do two practice questions from each lesson without looking at the hints, and re-build Part 2 of the project (the grid) from a blank file. Whenever a mistake appears, return to the matching lesson\'s "Common mistakes" section and trace both versions side by side.',
  homeworkIdeas: [
    'Loop diary: write down five things you repeated today (brushing teeth, walking upstairs, reading pages). For each, say whether it is more like a `for` loop or a `while` loop, and what the start, condition and step would be.',
    'Write a program that prints a rocket-launch countdown from 20 down to 0, in steps of 2, then "Lift off!".',
    'Write a `while` loop that works out how many weeks it takes to save for something you would like, given a weekly amount and a target.',
    'Print your name as a "staircase": the first line shows the first letter, the second line the first two letters, and so on, using nested loops and `name[i]`.',
    'Create your own star pattern (a square, a triangle or a checkerboard) with nested loops, and explain it to a family member using a trace table.',
    'Find all the numbers from 1 to 100 that are multiples of both 4 and 6, using `continue` to skip the rest, and count them.'
  ]
});
