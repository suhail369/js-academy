JSA.lesson({
  id: 'l8-11',
  title: 'Interactive Web Pages',
  objectives: [
    'Keep an app\'s **state** (its data) in variables, arrays and objects.',
    'Write one `render()` function that redraws the page from the state.',
    'Write event handlers that only change the state and then call `render()`.',
    'Organise a whole mini app into clear sections: elements, state, functions, listeners, first render.'
  ],
  explanation: [
    'You now know every piece: grabbing elements, changing text and styles, creating and removing elements, and listening for events. This lesson is about **putting them together** so that a page feels alive — and so that your code stays tidy as it grows.',
    'Every app has **state**: the information that describes it *right now*. For a mood tracker, the state is the list of moods logged today. For a game, it is the score, the lives and the level. Keep the state in **variables** — numbers, strings, arrays or objects. The state is the **truth**.',
    'The page is just a **picture** of the state. So write one function, usually called **`render`**, whose only job is to redraw the page from the state: update the text, rebuild the lists, switch classes on and off. "Render" means "draw".',
    'Event handlers then become short and simple. They follow one rule: **change the state, then call `render()`**. For example, `addMood("😄")` pushes an emoji into the array and calls `render()`. The handler never has to remember which bits of the page to update — `render` always redraws everything, so the page can never get out of step with the data.',
    'Organise your script in the same order every time:\n- **1. Elements** — grab everything with `getElementById` and store it in `const`s.\n- **2. State** — the variables that describe the app.\n- **3. Functions** — `render()` plus small helpers that change the state.\n- **4. Event listeners** — connect buttons and inputs to those functions.\n- **5. First render** — call `render()` once so the page shows the starting state.',
    'Small, well-named functions are your best friends. `countMood("😢")`, `addMood(emoji)`, `undo()`, `clearAll()` — each does **one** job and its name says what. When something goes wrong, you know exactly where to look. Use comments as section headings so anyone (including future you) can find their way around.',
    'Good interactive pages also guide the user: show a helpful message when there is nothing to show yet, disable buttons that make no sense right now (`undoButton.disabled = true;`), and set sensible limits. These are all just decisions inside `render`, based on the state.'
  ],
  keyTerms: [
    { term: 'state', meaning: 'The data that describes an app right now, kept in variables (for example the list of moods or the score).' },
    { term: 'render', meaning: 'To draw the page from the state. A `render()` function updates every part of the page to match the data.' },
    { term: 'handler pattern', meaning: 'An event handler that changes the state and then calls `render()`.' },
    { term: 'disabled', meaning: 'A property of buttons and inputs. When `true`, the button is greyed out and cannot be clicked.' },
    { term: 'organised code', meaning: 'Code split into clear sections and small, well-named functions that each do one job.' }
  ],
  realLife: {
    emoji: '🎬',
    title: 'A football match and the TV scoreboard',
    text: 'On the pitch, the **referee\'s notebook** holds the real facts: goals, cards, minutes played. That is the **state**. The scoreboard on TV is just a **picture** of the notebook. When a goal is scored, nobody repaints the TV graphics by hand — the referee updates the notebook, and the graphics system **redraws** the scoreboard from it (that is `render()`). Because the scoreboard is always drawn from the notebook, it can never show the wrong score.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'The state → render loop that powers interactive pages',
      nodes: [
        { kind: 'start', text: 'Page loads: grab elements, set up state, connect listeners, render() once' },
        { kind: 'io', text: 'The user clicks a button (an event)' },
        { kind: 'process', text: 'The handler changes the STATE, e.g. moods.push("😄")' },
        { kind: 'process', text: 'The handler calls render()' },
        { kind: 'process', text: 'render() redraws text, lists and classes from the state' },
        { kind: 'end', text: 'The page now matches the state — wait for the next event' }
      ]
    },
    {
      type: 'steps',
      caption: 'The five sections of an organised script',
      items: [
        { title: '1. Elements', text: '`const countText = document.getElementById("count");` and friends.' },
        { title: '2. State', text: '`let moods = [];` — the truth about the app.' },
        { title: '3. Functions', text: '`render()` draws everything; helpers like `addMood()` change the state.' },
        { title: '4. Listeners', text: '`undoButton.addEventListener("click", undo);`' },
        { title: '5. First render', text: '`render();` so the page shows the starting state.' }
      ]
    }
  ],
  syntax: {
    code: '// 1. Elements\nconst countText = document.getElementById("count");\nconst addButton = document.getElementById("add");\n\n// 2. State\nlet count = 0;\n\n// 3. Functions\nfunction render() {\n  countText.textContent = "Count: " + count;\n}\nfunction add() {\n  count = count + 1;   // 1st: change the state\n  render();            // 2nd: redraw the page\n}\n\n// 4. Listeners\naddButton.addEventListener("click", add);\n\n// 5. First render\nrender();',
    notes: [
      'The state is the truth; the page is a picture of it.',
      'Handlers change the state and then call `render()` — they do not touch the page directly.',
      '`render()` should be able to redraw **everything** from the state, every time.',
      'Call `render()` once at the end of setup so the page starts in the right state.'
    ]
  },
  example: {
    title: 'An emoji mood tracker',
    html: `<div class="tracker">
  <h2>📒 Mood Tracker</h2>
  <p>How are you feeling right now?</p>
  <div class="buttons">
    <button id="happy">😄 Happy</button>
    <button id="calm">😌 Calm</button>
    <button id="sad">😢 Sad</button>
    <button id="angry">😠 Angry</button>
  </div>
  <div id="history"></div>
  <p id="count"></p>
  <p id="latest"></p>
  <p id="tip"></p>
  <button id="undo">↩️ Undo</button>
  <button id="clear">🗑️ Clear day</button>
</div>`,
    css: `body { font-family: sans-serif; background: #f3f0ff; padding: 16px; }
.tracker { background: white; border-radius: 16px; padding: 16px; width: 320px; }
.buttons button { font-size: 15px; margin: 2px; padding: 6px 8px; border-radius: 8px; }
#history { min-height: 40px; margin: 10px 0; padding: 6px; background: #faf8ff; border-radius: 10px; }
.mood { font-size: 28px; margin-right: 4px; }
#tip { font-style: italic; color: #5a3fc0; }
button:disabled { opacity: 0.4; }`,
    code: `// ===== 1. Elements =====
const historyBox = document.getElementById("history");
const countText = document.getElementById("count");
const latestText = document.getElementById("latest");
const tipText = document.getElementById("tip");
const undoButton = document.getElementById("undo");
const clearButton = document.getElementById("clear");

// ===== 2. State =====
let moods = [];
const maxMoods = 8;

// ===== 3. Functions =====
function countMood(emoji) {
  let total = 0;
  moods.forEach(function (mood) {
    if (mood === emoji) {
      total = total + 1;
    }
  });
  return total;
}

function render() {
  // Rebuild the row of emoji from the array
  historyBox.innerHTML = "";
  moods.forEach(function (mood) {
    const span = document.createElement("span");
    span.textContent = mood;
    span.classList.add("mood");
    historyBox.appendChild(span);
  });

  countText.textContent = "Moods logged: " + moods.length + " / " + maxMoods;

  if (moods.length === 0) {
    latestText.textContent = "Latest: none yet";
  } else {
    latestText.textContent = "Latest: " + moods[moods.length - 1];
  }

  if (countMood("😢") >= 2) {
    tipText.textContent = "💙 Tough day? Talk to someone you trust.";
  } else if (countMood("😄") >= 2) {
    tipText.textContent = "🌟 Great vibes today!";
  } else {
    tipText.textContent = "Tap a mood whenever it changes.";
  }

  undoButton.disabled = moods.length === 0;
}

function addMood(emoji) {
  if (moods.length >= maxMoods) {
    tipText.textContent = "📒 The page is full for today!";
    return;
  }
  moods.push(emoji);
  render();
}

function undo() {
  moods.pop();
  render();
}

function clearAll() {
  moods = [];
  render();
}

// ===== 4. Event listeners =====
function connectButton(id, emoji) {
  document.getElementById(id).addEventListener("click", function () {
    addMood(emoji);
  });
}
connectButton("happy", "😄");
connectButton("calm", "😌");
connectButton("sad", "😢");
connectButton("angry", "😠");
undoButton.addEventListener("click", undo);
clearButton.addEventListener("click", clearAll);

// ===== 5. First render =====
render();
console.log("Mood tracker ready with", moods.length, "moods");`,
    output: `When the page loads, it shows "Moods logged: 0 / 8", "Latest: none yet", the tip "Tap a mood whenever it changes." and a greyed-out Undo button. The console shows:
Mood tracker ready with 0 moods

Then try it:
- Click 😄 Happy twice: two 😄 appear, "Moods logged: 2 / 8", "Latest: 😄" and the tip "🌟 Great vibes today!". Undo is now clickable.
- Click 😢 Sad twice: the tip changes to "💙 Tough day? Talk to someone you trust." (sad moods are checked first).
- Click ↩️ Undo: the last emoji disappears and everything updates.
- Log 8 moods and try a 9th: nothing is added and the tip says "📒 The page is full for today!".
- Click 🗑️ Clear day: back to the starting state.`,
    dom: true
  },
  lineByLine: [
    { code: 'let moods = [];', explain: 'The **state**: an array of every mood logged today. Everything on the page is drawn from this one array. It is `let` because `clearAll` replaces it with a new empty array.' },
    { code: 'function countMood(emoji) {', explain: 'A small helper with one job: count how many times an emoji appears in the state. Its name says exactly what it does.' },
    { code: 'historyBox.innerHTML = "";', explain: 'Inside `render`: wipe the old row of emoji, then rebuild it from the array with create, fill, add. Rebuilding from scratch means it always matches the state.' },
    { code: 'undoButton.disabled = moods.length === 0;', explain: 'The comparison gives `true` or `false`. When there are no moods, Undo is disabled — there is nothing to undo.' },
    { code: 'moods.push(emoji);', explain: 'Inside `addMood`: change the state (add the emoji to the end of the array)...' },
    { code: 'render();', explain: '...then redraw the page. Every handler ends this way: change the state, then render.' },
    { code: 'function connectButton(id, emoji) {', explain: 'Four mood buttons need nearly the same listener. A helper function connects one button to one emoji, so we do not copy the same code four times.' },
    { code: 'render();', explain: 'The very last step of setup: draw the starting state, so the page shows "Moods logged: 0 / 8" before anyone clicks.' }
  ],
  mistakes: [
    {
      title: 'Changing the state but forgetting to render',
      wrong: `function addMood(emoji) {
  moods.push(emoji);
}`,
      right: `function addMood(emoji) {
  moods.push(emoji);
  render();
}`,
      why: 'The array changes, but nobody redraws the page, so it looks as if the button is broken. Every function that changes the state must finish with `render()`.'
    },
    {
      title: 'Updating the page without updating the state',
      wrong: `function addMood(emoji) {
  countText.textContent = "Moods logged: 1";
}`,
      right: `function addMood(emoji) {
  moods.push(emoji);
  render();
}`,
      why: 'If handlers write straight onto the page, the page and the data drift apart — the next `render()` would wipe the change, and counts would be wrong. Change the **state**, and let `render` draw it.'
    },
    {
      title: 'Forgetting the first render',
      wrong: `undoButton.addEventListener("click", undo);
// page shows empty paragraphs until someone clicks`,
      right: `undoButton.addEventListener("click", undo);
render();   // draw the starting state`,
      why: 'Without a first `render()`, the page shows whatever the HTML had (here, empty paragraphs) until the first click. One call at the end of setup makes the page correct from the start.'
    },
    {
      title: 'Copying the same listener code again and again',
      wrong: `document.getElementById("happy").addEventListener("click", function () {
  moods.push("😄");
  render();
});
document.getElementById("calm").addEventListener("click", function () {
  moods.push("😌");
  render();
});`,
      right: `function connectButton(id, emoji) {
  document.getElementById(id).addEventListener("click", function () {
    addMood(emoji);
  });
}
connectButton("happy", "😄");
connectButton("calm", "😌");`,
      why: 'Copy-pasted code is easy to break: fix a bug in one copy and forget the others (notice the copied versions skip the 8-mood limit!). A helper function means the logic lives in **one** place.'
    }
  ],
  teacher: {
    overview: 'This is the "put it all together" lesson. The key idea is **state → render**: data lives in variables, `render()` draws the page from the data, and handlers just change data and call `render()`. This pattern is exactly how professional frameworks work, and it is what the Level 8 project and all of Level 10 build on. Organisation (the five sections) matters as much as the code.',
    script: [
      'Act out the referee and the TV scoreboard: one student keeps a notebook (state), another "renders" a scoreboard on the whiteboard by copying the notebook **every time** it changes. Make changes only in the notebook.',
      'Say: "The variables are the truth. The page is a picture of them. Handlers change the truth, then ask render to redraw the picture."',
      'Open the example and scroll through it before running. Point out the five section comments. Ask them to find the state, `render`, and one handler.',
      'Run it and play: log moods, undo, clear, try a ninth mood. For each click, ask: "Which function ran? What did it change in the state?"',
      'Break it on purpose: delete `render();` from `addMood`. Click a mood — nothing seems to happen. Type `console.log(moods)` in the console: the state DID change. Put `render();` back.',
      'Let them add a fifth mood button (e.g. 😴 Sleepy) — they only need one HTML button and one `connectButton` line.',
      'Ask them to add a new rule to `render`: if there are 3 or more 😠, show "😤 Take a deep breath."',
      'Practice and quiz. Ask each student to explain the state → render loop in their own words.'
    ],
    questionsToAsk: [
      'What is the "state" of the mood tracker? (The `moods` array.)',
      'What are the two things every handler does? (Changes the state, then calls `render()`.)',
      'Why do we call `render()` at the end of setup? (So the page shows the starting state before any click.)',
      'Why is a `connectButton` helper better than four copies of the same listener? (The logic lives in one place, so it is easier to fix and change.)'
    ],
    watchFor: [
      'Handlers that update the page directly and skip the state.',
      'Forgetting to call `render()` after changing the state.',
      'One giant function doing everything — encourage small, named helpers.',
      'Code in random order; insist on the five sections.'
    ],
    explorerTips: 'Build a tiny version first: one state variable (`count`), one `render`, one button. Then grow it step by step towards the mood tracker. Keep the referee/scoreboard role-play going and say "change the notebook, then redraw" every time.',
    challengerTips: 'Use an object or an array of objects as the state, and add features inside `render` (disabled buttons, limits, messages). The challenge is a virtual plant game whose state is an object — great preparation for the scoreboard project.'
  },
  explorer: {
    analogy: 'Imagine a **puppet show** 🎭:\n- The **script** backstage says what is happening right now: "the dragon is asleep, the knight has 3 apples". That is the **state**.\n- The **puppets on stage** show the audience what the script says. That is the **page**.\n- When something happens, the director **changes the script first** ("the knight eats an apple — now 2 apples"), then the puppeteers **rearrange the puppets to match** (`render()`).\n\nIf the puppeteers changed the puppets without changing the script, the show would soon get muddled!'
  },
  challenger: {
    deeper: '**Why redraw everything?** It might seem wasteful for `render()` to rebuild the whole list after every click, but it makes bugs much rarer: the page is always a fresh picture of the state. Popular tools like React are built on exactly this idea (and they cleverly redraw only what really changed).\n\n**State as an object:** when an app has several pieces of data, group them in one object, for example `const game = { score: 0, lives: 3, level: 1 };`. Handlers change properties (`game.lives = game.lives - 1;`) and `render()` reads them.\n\n**Derived values:** things you can **work out** from the state (like "how many 😢 moods") should be calculated inside `render` or a helper, not stored separately — otherwise you have two truths that can disagree.\n\nHere is the same pattern with an object as the state. This `render()` draws to the console instead of the page — the idea is identical:',
    code: `const game = { score: 0, lives: 3 };

function render() {
  console.log("Score: " + game.score + " | Lives: " + game.lives);
}

function scorePoint() {
  game.score = game.score + 10;
  render();
}

function loseLife() {
  game.lives = game.lives - 1;
  render();
}

render();
scorePoint();
loseLife();
scorePoint();`,
    output: `Score: 0 | Lives: 3
Score: 10 | Lives: 3
Score: 10 | Lives: 2
Score: 20 | Lives: 2`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'In the state → render pattern, what should a click handler do?',
      options: [
        'Change the text on the page directly, and leave the variables alone',
        'Change the state (the variables), then call `render()`',
        'Reload the whole page',
        'Call `render()` only, without changing anything'
      ],
      answer: 1,
      hints: ['Which is the truth: the variables or the page?'],
      solution: 'Handlers **change the state, then call `render()`**. The page is redrawn from the state, so they always match.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: in a well-organised app, the variables are the "truth" and the page is just a picture of them.',
      answer: true,
      hints: ['Think of the referee\'s notebook and the TV scoreboard.'],
      solution: '**True.** The state (variables) holds the real data; `render()` draws the page from it.'
    },
    {
      id: 'p3', type: 'predict', dom: true,
      q: 'The page has `<p id="out"></p><button id="up">Up</button>`. `.click()` presses the button. What does this print?',
      html: `<p id="out"></p>
<button id="up">Up</button>`,
      code: `const out = document.getElementById("out");
const up = document.getElementById("up");
let level = 1;

function render() {
  out.textContent = "Level " + level;
}

up.addEventListener("click", function () {
  level = level * 2;
  render();
});

render();
console.log(out.textContent);
up.click();
up.click();
up.click();
console.log(out.textContent);`,
      answer: 'Level 1\nLevel 8',
      hints: ['The first `render()` runs before any clicks.', 'Each click doubles `level`: 1 → 2 → ...'],
      solution: 'The first render shows **Level 1**. Three clicks double the state three times: 1 → 2 → 4 → 8, and each click re-renders, so the page shows **Level 8**.'
    },
    {
      id: 'p4', type: 'error', dom: true,
      q: 'Priya\'s star counter does nothing when the button is clicked — but `console.log(stars)` shows the number going up! What is wrong?',
      html: `<p id="stars">Stars: 0</p>
<button id="star-btn">⭐ Add star</button>`,
      code: `const starsText = document.getElementById("stars");
const starButton = document.getElementById("star-btn");
let stars = 0;

function render() {
  starsText.textContent = "Stars: " + stars;
}

starButton.addEventListener("click", function () {
  stars = stars + 1;
});

render();`,
      options: [
        'The handler changes the state but never calls `render()`, so the page is not redrawn.',
        '`stars` should be a `const`.',
        '`render` should be called `draw`.',
        'The first `render();` at the bottom stops the button from working.'
      ],
      answer: 0,
      solutionCode: `const starsText = document.getElementById("stars");
const starButton = document.getElementById("star-btn");
let stars = 0;

function render() {
  starsText.textContent = "Stars: " + stars;
}

starButton.addEventListener("click", function () {
  stars = stars + 1;
  render();
});

render();
starButton.click();
starButton.click();
console.log(starsText.textContent);`,
      output: 'Stars: 2',
      hints: ['The state is changing correctly. What about the page?', 'What should every handler do after changing the state?'],
      solution: 'The state changes, but the page is only drawn once at the start. Adding `render();` to the end of the handler redraws the page after each click — two clicks show **Stars: 2**.'
    },
    {
      id: 'p5', type: 'fill', dom: true,
      q: 'Fill in the blank so the page shows the starting state as soon as it loads.',
      html: `<p id="water">Water:</p>`,
      code: `const waterText = document.getElementById("water");
let glasses = 0;

function render() {
  waterText.textContent = "Water: " + glasses + " / 8 glasses";
}

___();
console.log(waterText.textContent);`,
      blanks: [['render']],
      output: 'Water: 0 / 8 glasses',
      hints: ['Which function draws the page from the state?'],
      solution: 'Calling `render();` once at the end of setup draws the starting state: **Water: 0 / 8 glasses**.'
    },
    {
      id: 'p6', type: 'code', dom: true,
      q: '**Water tracker.** Finish the app:\n- `render()` shows `Glasses: N / 8` in `count`, and adds the class `goal` to `tracker` when `glasses` is 8 (removes it otherwise).\n- Clicking `drink` adds 1 glass, but never goes above 8.\n- Clicking `reset` sets glasses back to 0.\n- Every handler ends with `render()`, and call `render()` once at the end.',
      html: `<div id="tracker" class="tracker">
  <h3>💧 Water Tracker</h3>
  <p id="count"></p>
  <button id="drink">Drink a glass</button>
  <button id="reset">Reset</button>
</div>`,
      css: `.tracker { padding: 12px; border-radius: 12px; background: #e0f4ff; width: 220px; }
.goal { background: #b7f5c5; }`,
      starter: '// 1. Elements\nconst tracker = document.getElementById("tracker");\nconst countText = document.getElementById("count");\nconst drinkButton = document.getElementById("drink");\nconst resetButton = document.getElementById("reset");\n\n// 2. State\nlet glasses = 0;\n\n// 3. Functions\nfunction render() {\n\n}\n\n// 4. Listeners\n\n// 5. First render\n',
      solutionCode: `// 1. Elements
const tracker = document.getElementById("tracker");
const countText = document.getElementById("count");
const drinkButton = document.getElementById("drink");
const resetButton = document.getElementById("reset");

// 2. State
let glasses = 0;

// 3. Functions
function render() {
  countText.textContent = "Glasses: " + glasses + " / 8";
  if (glasses === 8) {
    tracker.classList.add("goal");
  } else {
    tracker.classList.remove("goal");
  }
}

// 4. Listeners
drinkButton.addEventListener("click", function () {
  if (glasses < 8) {
    glasses = glasses + 1;
  }
  render();
});

resetButton.addEventListener("click", function () {
  glasses = 0;
  render();
});

// 5. First render
render();`,
      check: {
        tests: 'console.log(document.getElementById("count").textContent);\nfor (let n = 0; n < 9; n++) { document.getElementById("drink").click(); }\nconsole.log(document.getElementById("count").textContent);\nconsole.log(document.getElementById("tracker").classList.contains("goal"));\ndocument.getElementById("reset").click();\nconsole.log(document.getElementById("count").textContent);\nconsole.log(document.getElementById("tracker").classList.contains("goal"));',
        output: 'Glasses: 0 / 8\nGlasses: 8 / 8\ntrue\nGlasses: 0 / 8\nfalse'
      },
      hints: ['`render` needs a `textContent` line and an `if`/`else` for the `goal` class.', 'In the drink handler, only add a glass `if (glasses < 8)` — but call `render()` either way.', 'Do not forget the very last line: `render();`.'],
      solution: 'The state is one number. `render` turns it into text and decides whether the `goal` class should be on. The drink handler respects the limit, so nine clicks still stop at **8 / 8**; reset puts the state back to 0 and the class comes off.'
    },
    {
      id: 'p7', type: 'code', dom: true,
      q: '**Weather picker.** The state is an index into the `weathers` array. Clicking `next` moves to the next weather, going back to the start after the last one (hint: `%`). `render()` shows the weather in `weather` and something like `2 of 4` in `position`.',
      html: `<p id="weather"></p>
<p id="position"></p>
<button id="next">Next ➡️</button>`,
      starter: 'const weathers = ["☀️ Sunny", "🌧️ Rainy", "❄️ Snowy", "🌈 Rainbow"];\nconst weatherText = document.getElementById("weather");\nconst positionText = document.getElementById("position");\nconst nextButton = document.getElementById("next");\n\nlet index = 0;\n\nfunction render() {\n\n}\n\n// Listener for next\n\nrender();\n',
      solutionCode: `const weathers = ["☀️ Sunny", "🌧️ Rainy", "❄️ Snowy", "🌈 Rainbow"];
const weatherText = document.getElementById("weather");
const positionText = document.getElementById("position");
const nextButton = document.getElementById("next");

let index = 0;

function render() {
  weatherText.textContent = weathers[index];
  positionText.textContent = (index + 1) + " of " + weathers.length;
}

nextButton.addEventListener("click", function () {
  index = (index + 1) % weathers.length;
  render();
});

render();`,
      check: {
        tests: 'console.log(document.getElementById("weather").textContent);\nfor (let n = 0; n < 5; n++) { document.getElementById("next").click(); }\nconsole.log(document.getElementById("weather").textContent);\nconsole.log(document.getElementById("position").textContent);',
        output: '☀️ Sunny\n🌧️ Rainy\n2 of 4'
      },
      hints: ['`render` uses `weathers[index]` for the text and `(index + 1) + " of " + weathers.length` for the position.', 'In the handler: `index = (index + 1) % weathers.length;` wraps 4 back to 0.'],
      solution: 'The state is just a number. The remainder operator `%` makes it wrap: 0, 1, 2, 3, 0, 1... After five clicks the index is 1, so the page shows **🌧️ Rainy** and **2 of 4**.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which function\'s job is to draw the page from the state?',
      options: ['`addEventListener`', '`getElementById`', '`render`', '`createElement`'],
      answer: 2,
      hints: ['"Render" means "draw".'],
      solution: '`render()` redraws the page from the state. The other three are tools it (or the setup code) uses.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer', dom: true,
      q: '**Up and down counter.** Write `render()` so `number` shows the value of `count`. Clicking `plus` adds 1 and clicking `minus` takes 1 away. Each handler changes `count` and calls `render()`. Call `render()` once at the end.',
      html: `<button id="minus">➖</button>
<span id="number"></span>
<button id="plus">➕</button>`,
      starter: 'const numberText = document.getElementById("number");\nconst plusButton = document.getElementById("plus");\nconst minusButton = document.getElementById("minus");\n\nlet count = 0;\n\n// render function\n\n// two listeners\n\n// first render\n',
      solutionCode: `const numberText = document.getElementById("number");
const plusButton = document.getElementById("plus");
const minusButton = document.getElementById("minus");

let count = 0;

function render() {
  numberText.textContent = count;
}

plusButton.addEventListener("click", function () {
  count = count + 1;
  render();
});

minusButton.addEventListener("click", function () {
  count = count - 1;
  render();
});

render();`,
      check: {
        tests: 'console.log(document.getElementById("number").textContent);\ndocument.getElementById("plus").click();\ndocument.getElementById("plus").click();\ndocument.getElementById("plus").click();\ndocument.getElementById("minus").click();\nconsole.log(document.getElementById("number").textContent);',
        output: '0\n2'
      },
      hints: ['`function render() { numberText.textContent = count; }`', 'Each listener: change `count`, then `render();`.'],
      solution: 'The first render shows **0**. Three pluses and one minus change the state to 2, and each click re-renders, so the page shows **2**.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger', dom: true,
      q: '**Tick-off list.** The state is an array of task objects like `{ text: "Homework", done: false }`.\n- `addTask(text)` adds a new task (not done) and renders.\n- `render()` clears `#tasks` and builds an `<li>` for each task with its text and the class `done` if it is done. Each `<li>` gets a click listener that flips that task\'s `done` and re-renders.\n- `render()` also sets `progress` to `Done: X of Y`.\n\nThe checker will call `addTask` and click the items.',
      html: `<ul id="tasks"></ul>
<p id="progress"></p>`,
      css: `.done { text-decoration: line-through; color: #888888; }
li { cursor: pointer; }`,
      starter: 'const tasksList = document.getElementById("tasks");\nconst progressText = document.getElementById("progress");\n\nlet tasks = [];\n\nfunction render() {\n  // clear the list, rebuild it, count the done tasks\n}\n\nfunction addTask(text) {\n\n}\n\nrender();\n',
      solutionCode: `const tasksList = document.getElementById("tasks");
const progressText = document.getElementById("progress");

let tasks = [];

function render() {
  tasksList.innerHTML = "";
  let doneCount = 0;

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.done) {
      li.classList.add("done");
      doneCount = doneCount + 1;
    }
    li.addEventListener("click", function () {
      task.done = !task.done;
      render();
    });
    tasksList.appendChild(li);
  });

  progressText.textContent = "Done: " + doneCount + " of " + tasks.length;
}

function addTask(text) {
  tasks.push({ text: text, done: false });
  render();
}

render();`,
      check: {
        tests: 'console.log(document.getElementById("progress").textContent);\naddTask("Walk the dog");\naddTask("Homework");\naddTask("Practise piano");\ndocument.querySelectorAll("#tasks li")[1].click();\ndocument.querySelectorAll("#tasks li")[2].click();\ndocument.querySelectorAll("#tasks li")[2].click();\nconsole.log(document.getElementById("progress").textContent);\ndocument.querySelectorAll("#tasks li").forEach(function (li) { console.log(li.textContent + " " + li.classList.contains("done")); });',
        output: 'Done: 0 of 0\nDone: 1 of 3\nWalk the dog false\nHomework true\nPractise piano false'
      },
      hints: ['Start `render` with `tasksList.innerHTML = "";` and a `doneCount` of 0.', 'Inside `forEach`, the click listener can change `task.done = !task.done;` — `task` is the object for that `<li>`.', 'After the loop, show `"Done: " + doneCount + " of " + tasks.length`.'],
      solution: 'The objects in the array are the truth. `render` rebuilds every `<li>` from them and counts the finished ones. Each `<li>`\'s listener flips **its own** task object and re-renders. Homework was clicked once (done); Practise piano was clicked twice (done, then not done), so the page says **Done: 1 of 3**.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Zara\'s game has five buttons, and each handler updates the score text, the lives text and the level text on the page by itself. Explain how a single `render()` function would make her code better.',
      hints: ['How many places must change if she renames "Lives" to "Hearts"?', 'What happens if one handler forgets to update the lives text?'],
      solution: 'With a `render()` function, the code that draws the score, lives and level lives in **one place**. Each handler would just change the state (for example `lives = lives - 1;`) and call `render()`. This means: (1) she cannot forget to update part of the page in one handler, because `render` always redraws **everything** — the page can never disagree with the data; (2) changing how something looks (like renaming "Lives" to "Hearts") means editing one line instead of five; (3) the handlers become short and easy to read.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Virtual plant.** The state is an object: `const plant = { water: 0, growth: 0 };`\n\n- **Water button** (`water-btn`): if `water` is less than 3, add 1 and set `message` to `💧 Glug glug!`; otherwise set `message` to `🌊 That\'s plenty of water!`.\n- **Sun button** (`sun-btn`): if `water` is 0, set `message` to `🥀 Too dry! Water me first.`; otherwise take 1 water, add 1 growth and set `message` to `☀️ Growing!`.\n- Both handlers end by calling `render()`.\n- **`render()`** shows `Water: N` and `Growth: N`, and sets `stage` to 🌰 (growth 0), 🌱 (1–2), 🌿 (3–4) or 🌻 (5 or more). When growth is 5 or more it also adds the class `bloom` to `pot`, sets `message` to `🌻 Your plant is in full bloom!` and disables the sun button.\n- Call `render()` once at the end.',
    html: `<div id="pot" class="pot">
  <div id="stage">🌰</div>
  <p id="water">Water: 0</p>
  <p id="growth">Growth: 0</p>
  <p id="message">Look after your plant!</p>
  <button id="water-btn">💧 Water</button>
  <button id="sun-btn">☀️ Sunshine</button>
</div>`,
    css: `.pot { background: #fdf6e3; border: 3px solid #c69c6d; border-radius: 16px; padding: 16px; width: 240px; text-align: center; }
#stage { font-size: 56px; }
.bloom { background: #fff3b0; border-color: #f4a261; }`,
    starter: '// 1. Elements\n\n// 2. State\nconst plant = { water: 0, growth: 0 };\n\n// 3. Functions\nfunction render() {\n\n}\n\nfunction giveWater() {\n\n}\n\nfunction giveSun() {\n\n}\n\n// 4. Listeners\n\n// 5. First render\n',
    solutionCode: `// 1. Elements
const pot = document.getElementById("pot");
const stage = document.getElementById("stage");
const waterText = document.getElementById("water");
const growthText = document.getElementById("growth");
const message = document.getElementById("message");
const waterButton = document.getElementById("water-btn");
const sunButton = document.getElementById("sun-btn");

// 2. State
const plant = { water: 0, growth: 0 };

// 3. Functions
function render() {
  waterText.textContent = "Water: " + plant.water;
  growthText.textContent = "Growth: " + plant.growth;

  if (plant.growth === 0) {
    stage.textContent = "🌰";
  } else if (plant.growth <= 2) {
    stage.textContent = "🌱";
  } else if (plant.growth <= 4) {
    stage.textContent = "🌿";
  } else {
    stage.textContent = "🌻";
  }

  if (plant.growth >= 5) {
    pot.classList.add("bloom");
    message.textContent = "🌻 Your plant is in full bloom!";
    sunButton.disabled = true;
  }
}

function giveWater() {
  if (plant.water < 3) {
    plant.water = plant.water + 1;
    message.textContent = "💧 Glug glug!";
  } else {
    message.textContent = "🌊 That's plenty of water!";
  }
  render();
}

function giveSun() {
  if (plant.water === 0) {
    message.textContent = "🥀 Too dry! Water me first.";
  } else {
    plant.water = plant.water - 1;
    plant.growth = plant.growth + 1;
    message.textContent = "☀️ Growing!";
  }
  render();
}

// 4. Listeners
waterButton.addEventListener("click", giveWater);
sunButton.addEventListener("click", giveSun);

// 5. First render
render();`,
    check: {
      tests: 'function checkerClick(id, times) { for (let n = 0; n < times; n++) { document.getElementById(id).click(); } }\nfunction checkerShow(id) { console.log(document.getElementById(id).textContent); }\ncheckerClick("sun-btn", 1);\ncheckerShow("message");\ncheckerShow("stage");\ncheckerClick("water-btn", 4);\ncheckerShow("water");\ncheckerShow("message");\ncheckerClick("sun-btn", 3);\ncheckerShow("stage");\ncheckerShow("growth");\ncheckerClick("water-btn", 2);\ncheckerClick("sun-btn", 2);\ncheckerShow("stage");\ncheckerShow("message");\nconsole.log(document.getElementById("pot").classList.contains("bloom"));\nconsole.log(document.getElementById("sun-btn").disabled);',
      output: '🥀 Too dry! Water me first.\n🌰\nWater: 3\n🌊 That\'s plenty of water!\n🌿\nGrowth: 3\n🌻\n🌻 Your plant is in full bloom!\ntrue\ntrue'
    },
    hints: [
      'Follow the five sections. Grab all seven elements first.',
      'Each handler uses `if`/`else` on `plant.water`, sets the message, changes the object\'s properties, and **always** ends with `render();`.',
      'In `render`, use an `else if` chain on `plant.growth` for the stage emoji, then a separate `if (plant.growth >= 5)` for the bloom effects.'
    ],
    solution: 'The plant object is the state. The handlers only change `plant.water`, `plant.growth` and the message, then call `render()`, which draws everything else: the numbers, the stage emoji and the bloom effects. Tracing the checker: sunshine with no water is refused; four waterings stop at 3; three sunshines give growth 3 (🌿); two more waterings and sunshines reach growth 5, so the plant blooms 🌻 and the sun button is disabled.'
  },
  quiz: [
    {
      q: 'What is the **state** of an app?',
      options: ['The CSS file', 'The data that describes the app right now, kept in variables', 'The browser\'s name', 'The HTML tags'],
      answer: 1,
      hint: 'The referee\'s notebook.',
      explain: 'State is the app\'s data — like the score, a list of moods, or a plant object — stored in variables.'
    },
    {
      q: 'Which is the best order for an organised script?',
      options: ['Listeners, state, elements, render, functions', 'Render, listeners, elements, functions, state', 'Elements, state, functions, listeners, first render', 'Functions, render, state, elements, listeners'],
      answer: 2,
      hint: 'You need the elements and the state before the functions use them.',
      explain: 'Grab elements, set up state, write functions, connect listeners, then call `render()` once.'
    },
    {
      q: 'Why do we call `render()` once at the end of setup?',
      options: ['So the page shows the starting state before anyone clicks', 'To delete the state', 'Because listeners need it to work', 'It is not needed'],
      answer: 0,
      hint: 'What would the page show before the first click otherwise?',
      explain: 'The first render draws the starting state, so the page is right from the moment it loads.'
    },
    {
      q: 'After two clicks on the button, what does the page show?',
      code: 'let coins = 10;\nfunction render() {\n  coinText.textContent = coins + " coins";\n}\nbutton.addEventListener("click", function () {\n  coins = coins - 3;\n  render();\n});\nrender();',
      options: ['10 coins', '7 coins', '6 coins', '4 coins'],
      answer: 3,
      hint: 'Each click takes 3 from the state.',
      explain: '10 → 7 → 4. Each click changes the state and re-renders, so the page shows "4 coins".'
    },
    {
      q: 'What is the main benefit of one `render()` function?',
      options: ['It makes the page load faster', 'The page always matches the state, and the drawing code lives in one place', 'It removes the need for variables', 'It stops users clicking buttons'],
      answer: 1,
      hint: 'Think about the TV scoreboard always being drawn from the notebook.',
      explain: 'Because everything is drawn from the state in one place, the page can never disagree with the data, and changes are easy to make.'
    }
  ],
  flashcards: [
    { front: 'What is state?', back: 'The data describing an app right now, kept in variables, arrays or objects. It is the truth.' },
    { front: 'What does `render()` do?', back: 'Redraws the whole page from the state.' },
    { front: 'The handler rule?', back: 'Change the state, then call `render()`.' },
    { front: 'The five sections of an organised script?', back: '1. Elements, 2. State, 3. Functions, 4. Event listeners, 5. First render.' }
  ],
  summary: [
    'Keep the app\'s data — its **state** — in variables, arrays or objects. The state is the truth.',
    'A `render()` function redraws the page from the state, so the page is always a correct picture.',
    'Handlers follow one rule: **change the state, then call `render()`**.',
    'Organise code in five sections: elements, state, functions, listeners, first render.',
    'Use small, well-named helper functions instead of copying code, and guide users with messages, limits and disabled buttons.'
  ]
});
