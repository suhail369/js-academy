JSA.project({
  id: 'l5-p',
  title: 'Game Score Toolkit',
  emoji: '🎮',
  difficulty: 'Intermediate',
  story: 'The game studio Pixel Rocket is launching a new arcade game called **Space Dash**, but its scoreboard is broken! The lead developer needs a toolkit of small, reliable functions that add points, apply bonuses, work out levels, award stars and spot new high scores. Your mission: build the toolkit, then prove it works by simulating two players\' games.',
  objective: 'Build a set of helper functions that each do one job and **return** their answer, then combine them in a simulated game for two players (Maya and Leo). It practises function declarations, parameters and arguments, return values, an arrow function, local variables, and loops and `if` statements inside functions.',
  concepts: ['function declarations', 'parameters and arguments', 'return values', 'arrow functions', 'local scope', 'loops and if inside functions', 'combining helper functions'],
  requirements: [
    '`addPoints(score, points)` returns the new score (e.g. `addPoints(90, 110)` returns `200`).',
    '`applyBonus(score, multiplier)` returns the score multiplied by the bonus, rounded to the nearest whole number (e.g. `applyBonus(170, 1.5)` returns `255`).',
    '`levelFromXp(xp)` returns 1 for 0–99 XP, 2 for 100–199 XP, 3 for 200–299 XP, and so on.',
    '`formatScoreboard(name, score, level)` returns text like `Maya | Score: 90 | Level 2`.',
    '`isNewHighScore(score, highScore)` is an **arrow function** that returns `true` only when `score` is strictly bigger than `highScore`.',
    '`starsFor(score)` returns one `*` for every full 100 points, with a maximum of 5 stars.',
    '`finishGame(name, score, xp, highScore)` prints a 4-line end-of-game report and **returns** the high score to keep.',
    'All the toolkit functions except `finishGame` must **return** their answer, not print it. No arrays or objects.',
    'The game run prints exactly the expected output shown in the solution.'
  ],
  steps: [
    {
      title: '1. The scoring tools',
      text: 'Start with the two simplest tools. Each takes the current score through a parameter and **returns** the new one. `Math.round` keeps bonus scores as whole numbers. Test them straight away with `console.log(addPoints(90, 110));` (200) and `console.log(applyBonus(170, 1.5));` (255), then delete the test lines.',
      code: `function addPoints(score, points) {
  return score + points;
}

function applyBonus(score, multiplier) {
  return Math.round(score * multiplier);
}`
    },
    {
      title: '2. Levels from XP',
      text: 'Players earn **XP** (experience points). Every 100 XP is one level, and everyone starts on level 1. `Math.floor` rounds **down**, so 250 ÷ 100 = 2.5 becomes 2, and adding 1 gives level 3. Test with 0 (1), 99 (1), 100 (2) and 250 (3) — those are your edge cases.',
      code: `function levelFromXp(xp) {
  return Math.floor(xp / 100) + 1;
}`
    },
    {
      title: '3. Scoreboard text and the high-score check',
      text: '`formatScoreboard` builds one tidy line of text with `+`. `isNewHighScore` is a perfect one-line **arrow function**: the comparison `score > highScore` is already `true` or `false`, so it can be returned automatically.',
      code: `function formatScoreboard(name, score, level) {
  return name + " | Score: " + score + " | Level " + level;
}

const isNewHighScore = (score, highScore) => score > highScore;`
    },
    {
      title: '4. Stars with a loop',
      text: 'Work out how many full hundreds the score contains, cap it at 5, then use a loop to build a string of `*` characters. `count` and `stars` are **local** variables — they only exist inside this function.',
      code: `function starsFor(score) {
  let count = Math.floor(score / 100);
  if (count > 5) {
    count = 5;
  }
  let stars = "";
  for (let i = 1; i <= count; i++) {
    stars = stars + "*";
  }
  return stars;
}`
    },
    {
      title: '5. The end-of-game report',
      text: '`finishGame` is the only tool that prints. It **reuses** four other tools. It then returns the high score the game should keep: the new score if it was beaten, otherwise the old one. Notice that `return score;` ends the function early, so the "Not this time" line only runs when there is no new record.',
      code: `function finishGame(name, score, xp, highScore) {
  console.log("--- " + name + "'s final result ---");
  console.log(formatScoreboard(name, score, levelFromXp(xp)));
  console.log("Stars: " + starsFor(score));
  if (isNewHighScore(score, highScore)) {
    console.log("NEW HIGH SCORE! " + score + " beats " + highScore + ".");
    return score;
  }
  console.log("Not this time: " + (highScore - score) + " points short of " + highScore + ".");
  return highScore;
}`
    },
    {
      title: '6. Play Maya\'s game',
      text: 'Now use the toolkit! Each time a tool returns a new score, **store it back** in `mayaScore`. Round 1 uses a loop to collect 6 crystals. At the end, catch the high score that `finishGame` returns.',
      code: `let mayaScore = 0;
let mayaXp = 0;

for (let crystal = 1; crystal <= 6; crystal++) {
  mayaScore = addPoints(mayaScore, 15);
}
mayaXp = mayaXp + 120;
console.log("Round 1: " + formatScoreboard("Maya", mayaScore, levelFromXp(mayaXp)));`
    },
    {
      title: '7. Play Leo\'s game and finish',
      text: 'Leo plays the same three rounds with his own numbers (4 crystals, a ×1.5 bonus and a 30-point dash). Because Maya may have set a new record, Leo has to beat the **updated** `highScore`. Finally, print the best score of the day.',
      code: `highScore = finishGame("Leo", leoScore, leoXp, highScore);

console.log("=== Best score today: " + highScore + " ===");`
    }
  ],
  starter: {
    html: '',
    css: '',
    js: `// ==========================================
//  GAME SCORE TOOLKIT - Space Dash
// ==========================================
// Build each tool first and test it, then use the tools in the game run.
// Remember: the tools RETURN their answers. Only finishGame prints.

// ---------- The toolkit ----------

// TODO 1: return score + points
function addPoints(score, points) {

}

// TODO 2: return score x multiplier, rounded to a whole number (Math.round)
function applyBonus(score, multiplier) {

}

// TODO 3: every 100 XP is one level, starting at level 1 (Math.floor helps)
function levelFromXp(xp) {

}

// TODO 4: return text like: Maya | Score: 90 | Level 2
function formatScoreboard(name, score, level) {

}

// TODO 5: an ARROW function that returns true if score is bigger than highScore
// const isNewHighScore = ...

// TODO 6: return one "*" for every full 100 points (5 stars at most)
function starsFor(score) {

}

// TODO 7: print the 4-line report, then return the high score to keep
function finishGame(name, score, xp, highScore) {

}

// ---------- The game run ----------
let highScore = 400;
console.log("=== SPACE DASH ===");
console.log("High score to beat: " + highScore);

// TODO 8: Maya's game
//   Round 1: 6 crystals worth 15 points each (use a loop), +120 XP, print the scoreboard
//   Round 2: +110 points, then a x2 bonus, +150 XP, print the scoreboard
//   Round 3: +25 points, +40 XP, then finishGame (catch the returned high score!)

// TODO 9: Leo's game
//   Round 1: 4 crystals worth 15 points each (use a loop), +90 XP, print the scoreboard
//   Round 2: +110 points, then a x1.5 bonus, +150 XP, print the scoreboard
//   Round 3: +30 points, +40 XP, then finishGame

// TODO 10: print the best score of the day`
  },
  hints: [
    'Build and test **one tool at a time** with a quick `console.log(...)`, then remove the test line before moving on.',
    'A tool that returns a new score does not change your variable by itself. Always store the result: `mayaScore = addPoints(mayaScore, 15);`',
    'For `levelFromXp`, think: how many full hundreds are in the XP? `Math.floor(xp / 100)` — then add 1 because everyone starts on level 1.',
    'For `starsFor`, start with an empty string `""` and add `"*"` inside a loop, `count` times.',
    '`finishGame` hands back a value — catch it: `highScore = finishGame("Maya", mayaScore, mayaXp, highScore);`',
    'If your output does not match, compare it line by line with the expected output — spaces and full stops count!'
  ],
  solution: {
    html: '',
    css: '',
    js: `// ==========================================
//  GAME SCORE TOOLKIT - Space Dash
// ==========================================

// ---------- The toolkit ----------

// Adds points to a score and returns the new score
function addPoints(score, points) {
  return score + points;
}

// Multiplies a score by a bonus and rounds it to a whole number
function applyBonus(score, multiplier) {
  return Math.round(score * multiplier);
}

// Every 100 XP is one level. Everyone starts on level 1.
function levelFromXp(xp) {
  return Math.floor(xp / 100) + 1;
}

// Builds one tidy scoreboard line
function formatScoreboard(name, score, level) {
  return name + " | Score: " + score + " | Level " + level;
}

// true if the score beats the high score
const isNewHighScore = (score, highScore) => score > highScore;

// One star for every 100 points, up to 5 stars
function starsFor(score) {
  let count = Math.floor(score / 100);
  if (count > 5) {
    count = 5;
  }
  let stars = "";
  for (let i = 1; i <= count; i++) {
    stars = stars + "*";
  }
  return stars;
}

// Prints the end-of-game report and returns the high score to keep
function finishGame(name, score, xp, highScore) {
  console.log("--- " + name + "'s final result ---");
  console.log(formatScoreboard(name, score, levelFromXp(xp)));
  console.log("Stars: " + starsFor(score));
  if (isNewHighScore(score, highScore)) {
    console.log("NEW HIGH SCORE! " + score + " beats " + highScore + ".");
    return score;
  }
  console.log("Not this time: " + (highScore - score) + " points short of " + highScore + ".");
  return highScore;
}

// ---------- The game run ----------
let highScore = 400;
console.log("=== SPACE DASH ===");
console.log("High score to beat: " + highScore);

// Maya's game
let mayaScore = 0;
let mayaXp = 0;

// Round 1: Maya collects 6 crystals worth 15 points each
for (let crystal = 1; crystal <= 6; crystal++) {
  mayaScore = addPoints(mayaScore, 15);
}
mayaXp = mayaXp + 120;
console.log("Round 1: " + formatScoreboard("Maya", mayaScore, levelFromXp(mayaXp)));

// Round 2: Maya beats the asteroid boss (+110), then gets a x2 bonus
mayaScore = addPoints(mayaScore, 110);
mayaScore = applyBonus(mayaScore, 2);
mayaXp = mayaXp + 150;
console.log("Round 2: " + formatScoreboard("Maya", mayaScore, levelFromXp(mayaXp)));

// Round 3: a quick 25-point dash to the finish
mayaScore = addPoints(mayaScore, 25);
mayaXp = mayaXp + 40;
highScore = finishGame("Maya", mayaScore, mayaXp, highScore);

// Leo's game
let leoScore = 0;
let leoXp = 0;

// Round 1: Leo collects 4 crystals worth 15 points each
for (let crystal = 1; crystal <= 4; crystal++) {
  leoScore = addPoints(leoScore, 15);
}
leoXp = leoXp + 90;
console.log("Round 1: " + formatScoreboard("Leo", leoScore, levelFromXp(leoXp)));

// Round 2: Leo beats the boss (+110), then gets a x1.5 bonus
leoScore = addPoints(leoScore, 110);
leoScore = applyBonus(leoScore, 1.5);
leoXp = leoXp + 150;
console.log("Round 2: " + formatScoreboard("Leo", leoScore, levelFromXp(leoXp)));

// Round 3: a 30-point dash to the finish
leoScore = addPoints(leoScore, 30);
leoXp = leoXp + 40;
highScore = finishGame("Leo", leoScore, leoXp, highScore);

console.log("=== Best score today: " + highScore + " ===");`,
    output: `=== SPACE DASH ===
High score to beat: 400
Round 1: Maya | Score: 90 | Level 2
Round 2: Maya | Score: 400 | Level 3
--- Maya's final result ---
Maya | Score: 425 | Level 4
Stars: ****
NEW HIGH SCORE! 425 beats 400.
Round 1: Leo | Score: 60 | Level 1
Round 2: Leo | Score: 255 | Level 3
--- Leo's final result ---
Leo | Score: 285 | Level 3
Stars: **
Not this time: 140 points short of 425.
=== Best score today: 425 ===`
  },
  explanation: [
    {
      title: 'Small tools that return',
      text: 'Each tool does **one** job and hands its answer back with `return`. None of them change any outside variables or print anything. That makes each one easy to test on its own and easy to reuse — `formatScoreboard` is used five times in the program, but written only once.',
      code: `function addPoints(score, points) {
  return score + points;
}`
    },
    {
      title: 'Storing returned values',
      text: 'A returned value is like an answer on a sticky note — you have to catch it. `addPoints(mayaScore, 15)` works out the new score, and `mayaScore = …` stores it back in the variable. Inside the loop this happens 6 times: 15, 30, 45, 60, 75, 90.',
      code: `for (let crystal = 1; crystal <= 6; crystal++) {
  mayaScore = addPoints(mayaScore, 15);
}`
    },
    {
      title: 'Tools inside tools',
      text: 'Returned values can be passed straight into other functions. Here `levelFromXp(mayaXp)` is worked out first (120 XP → level 2), and its answer becomes the third **argument** of `formatScoreboard`. The finished text is then joined to `"Round 1: "` and printed.',
      code: `console.log("Round 1: " + formatScoreboard("Maya", mayaScore, levelFromXp(mayaXp)));`
    },
    {
      title: 'Return ends the function early',
      text: 'In `finishGame`, if the score beats the record, `return score;` hands back the new record **and stops the function**, so the "Not this time" line is skipped. If there is no new record, the function carries on and returns the old high score instead. Either way, the caller stores the answer in `highScore`.',
      code: `if (isNewHighScore(score, highScore)) {
  console.log("NEW HIGH SCORE! " + score + " beats " + highScore + ".");
  return score;
}
console.log("Not this time: " + (highScore - score) + " points short of " + highScore + ".");
return highScore;`
    },
    {
      title: 'Parameters in, return out — no global changes',
      text: '`finishGame` has a **parameter** called `highScore`, which shadows the global `highScore` inside the function. The function never changes the global variable directly. Instead, the main program decides what to do with the returned value: `highScore = finishGame(…)`. Information goes **in** through parameters and comes **out** with `return` — exactly the good habit from the Scope lesson.',
      code: `highScore = finishGame("Maya", mayaScore, mayaXp, highScore);`
    }
  ],
  mistakes: [
    {
      title: 'Calling a tool but not storing its answer',
      wrong: `addPoints(mayaScore, 15);`,
      right: `mayaScore = addPoints(mayaScore, 15);`,
      why: '`addPoints` returns the new score, but it does not change `mayaScore` by itself. Without `mayaScore =` the answer is thrown away and the score stays at 0.'
    },
    {
      title: 'Not catching the high score from finishGame',
      wrong: `finishGame("Maya", mayaScore, mayaXp, highScore);`,
      right: `highScore = finishGame("Maya", mayaScore, mayaXp, highScore);`,
      why: 'The report still prints, but the record never updates — so Leo would be compared with 400 instead of 425, and the final line would say the best score was 400.'
    },
    {
      title: 'Using >= for a new high score',
      wrong: `const isNewHighScore = (score, highScore) => score >= highScore;`,
      right: `const isNewHighScore = (score, highScore) => score > highScore;`,
      why: 'Equalling the record is not *beating* it. With `>=`, a score of exactly 400 would wrongly count as a new high score.'
    },
    {
      title: 'Forgetting that levels start at 1',
      wrong: `function levelFromXp(xp) {
  return Math.floor(xp / 100);
}`,
      right: `function levelFromXp(xp) {
  return Math.floor(xp / 100) + 1;
}`,
      why: 'Without `+ 1`, a brand-new player with 50 XP would be on level 0. Always test the edge cases 0, 99 and 100.'
    },
    {
      title: 'Printing inside a tool instead of returning',
      wrong: `function formatScoreboard(name, score, level) {
  console.log(name + " | Score: " + score + " | Level " + level);
}`,
      right: `function formatScoreboard(name, score, level) {
  return name + " | Score: " + score + " | Level " + level;
}`,
      why: 'If `formatScoreboard` prints, it returns `undefined`, so `"Round 1: " + formatScoreboard(…)` becomes *"Round 1: undefined"*. Tools return; only the report prints.'
    }
  ],
  teacher: {
    overview: 'This project pulls the whole level together: function declarations, parameters, arguments, return values, an arrow function, local variables, and loops and `if` statements inside functions. The key habit to reward is **build one tool, test it, then move on**. The most common trouble will be forgetting to store returned values — celebrate when students find that bug themselves.',
    script: [
      'Read the story aloud. Say: "Game studios really build games from hundreds of small functions like these."',
      'Show the expected output first. Ask: "Which parts of this output come from a function? Which functions could we need?" Let them guess names before revealing the requirements.',
      'Build `addPoints` together and test it with `console.log(addPoints(90, 110));`. Model the habit: test, then delete the test line.',
      'Let students build `applyBonus`, `levelFromXp` and `formatScoreboard` with less help. For `levelFromXp`, ask them to test 0, 99, 100 and 250.',
      'Discuss why `isNewHighScore` suits an arrow function (one expression, returns a boolean). Ask: "Should a tie count as a new high score?"',
      'Build `starsFor` and `finishGame`. Ask: "Which line runs if Maya beats the record? Which line is skipped, and why?" (`return` ends the function.)',
      'Play Maya\'s game round by round, comparing with the expected output after each round. Then let them do Leo\'s game more independently.',
      'Finish with a code tour: each student explains one function to the other, using the words *parameter*, *argument* and *return*.'
    ],
    questionsToAsk: [
      'Why does `mayaScore = addPoints(mayaScore, 15);` have `mayaScore =` at the front? (To store the returned new score; otherwise it is thrown away.)',
      'What does `levelFromXp(99)` return, and why? (1 — `Math.floor(0.99)` is 0, plus 1.)',
      'Why is `isNewHighScore` a good fit for an arrow function? (It is one expression that returns true or false.)',
      'Why does `finishGame` return the high score instead of changing the global variable? (It keeps the function self-contained: parameters in, return out.)'
    ],
    watchFor: [
      'Calling tools without storing their returned values.',
      'Tools that `console.log` instead of `return`, leading to "undefined" in the scoreboard lines.',
      'Off-by-one in `levelFromXp` (forgetting `+ 1`) or in the star loop.',
      'Using a function before it exists, e.g. calling the arrow function `isNewHighScore` above the line that creates it.',
      'Small text differences (missing spaces or full stops) making the output not match exactly.'
    ],
    explorerTips: 'Follow the Explorer milestone: build `addPoints`, `levelFromXp` and `formatScoreboard`, then play only Maya\'s first two rounds. Give them the step code snippets to type and run one at a time. Celebrate each matching line of output. If time allows, add `starsFor` next.',
    challengerTips: 'Once the full version works, push for the extensions: a default multiplier for `applyBonus`, a `playerTitle(level)` function with an `else if` chain, a `loseLife` mechanic, or a third player. Ask them to rewrite two of the tools as arrow functions and to explain which tools would *not* make good one-liners.'
  },
  explorer: {
    note: 'Milestone version: build just `addPoints`, `levelFromXp` and `formatScoreboard`. Play Maya\'s **Round 1** (the crystal loop) and **Round 2** without the bonus, printing the scoreboard after each round. Test every tool with a `console.log` before you use it. When that works, add `applyBonus` and `starsFor` one at a time.'
  },
  challenger: {
    note: 'Stretch it: give `applyBonus` a **default** multiplier of 2 (`multiplier = 2`) so `applyBonus(score)` works; add `playerTitle(level)` that returns "Rookie" (levels 1–2), "Pro" (3–4) or "Legend" (5+), and show it in the final report; then add a third player whose game uses a `while` loop to keep collecting crystals until their score reaches at least 100.'
  },
  extensions: [
    'Add `playerTitle(level)` that returns "Rookie", "Pro" or "Legend", and print it in `finishGame`.',
    'Add a lives system: `loseLife(lives)` returns lives − 1, and `isGameOver(lives)` returns true when lives reach 0. Make one player lose a life in Round 2.',
    'Give `applyBonus` a default multiplier of 2 so it can be called with just a score.',
    'Add a third player and keep track of who set the best score of the day in a variable `champion`.',
    'Write `comboBonus(streak)` that returns 10 extra points for every crystal collected in a row, and use it in Round 1.'
  ],
  quiz: [
    {
      q: 'What does `addPoints(90, 110)` return?',
      options: ['90110', '200', '110', 'undefined'],
      answer: 1,
      hint: '`return score + points;` with two numbers.',
      explain: 'Both arguments are numbers, so `+` adds them: 90 + 110 = **200**.'
    },
    {
      q: 'What does `levelFromXp(250)` return?',
      code: 'function levelFromXp(xp) {\n  return Math.floor(xp / 100) + 1;\n}',
      options: ['2', '2.5', '3', '250'],
      answer: 2,
      hint: '`Math.floor` rounds down, then add 1.',
      explain: '250 ÷ 100 = 2.5, `Math.floor` makes it 2, and + 1 gives level **3**.'
    },
    {
      q: 'Why is the line written as `mayaScore = addPoints(mayaScore, 15);`?',
      options: [
        'To store the returned new score back in the variable',
        'To print the score in the console',
        'Because every function call must start with a variable',
        'To make the function run twice'
      ],
      answer: 0,
      hint: 'What happens to a returned value that nobody catches?',
      explain: '`addPoints` returns the new score; `mayaScore =` catches it and stores it. Without it, the answer is lost.'
    },
    {
      q: 'What does `isNewHighScore(400, 400)` return?',
      code: 'const isNewHighScore = (score, highScore) => score > highScore;',
      options: ['true', 'undefined', '400', 'false'],
      answer: 3,
      hint: 'Is 400 **bigger than** 400?',
      explain: '`400 > 400` is false — equalling the record does not beat it.'
    },
    {
      q: 'Why does `finishGame` return the high score instead of changing the global `highScore` itself?',
      options: [
        'Functions are not allowed to read global variables',
        'It keeps the function self-contained: information comes in through parameters and goes out with `return`',
        '`return` is faster than `=`',
        'Global variables can never be changed'
      ],
      answer: 1,
      hint: 'Think about the good habit from the Scope lesson.',
      explain: 'Parameters in, `return` out: the function does not secretly change outside variables, so it is easier to understand, test and reuse.'
    }
  ],
  flashcards: [
    { front: 'What should a toolkit (helper) function do with its answer?', back: 'Return it, so other code can store it or pass it on.' },
    { front: 'How do you update a score using a function that returns the new score?', back: 'Store the result: `score = addPoints(score, 15);`' },
    { front: 'What does `Math.floor` do?', back: 'Rounds a number down to the whole number below, e.g. `Math.floor(2.9)` is 2.' }
  ],
  summary: [
    'A big program can be built from small **tools** that each do one job and **return** their answer.',
    'Returned values must be **stored** (`score = addPoints(score, 15);`) or passed straight into another function.',
    'Tools can use other tools: `formatScoreboard(name, score, levelFromXp(xp))`.',
    '`return` ends a function early — handy inside `if` statements.',
    'Good habit: information goes **in** through parameters and comes **out** with `return`.'
  ],
  consoleOnly: true
});
