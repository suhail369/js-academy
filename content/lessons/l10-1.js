JSA.project({
  id: 'l10-1',
  title: 'Counter App',
  emoji: '🔢',
  difficulty: 'Starter',
  story: 'Your class is hosting a quiz show, and the host needs a giant points counter for the big screen. Teams win points for right answers and lose points for wrong ones — so the score can even dip below zero! Your mission: build a counter that jumps up and down by different amounts, changes colour with the score, and refuses to go past its limits.',
  objective: 'Build a web page counter with **+**, **−** and **Reset** buttons, a step-size menu, colour feedback (green for positive, red for negative, grey for zero) and a minimum and maximum limit. It practises variables, functions, `if/else`, finding elements, `classList` and click events — and the most important pattern in every interactive app: **change the state, then redraw the page**.',
  concepts: [
    'constants and variables',
    'functions',
    'if / else if / else',
    'getElementById() and textContent',
    'classList.add() and classList.remove()',
    'addEventListener() for clicks',
    'Number() to turn text into a number',
    'Math.min() and Math.max()',
    'template literals'
  ],
  requirements: [
    'The page shows a big number that starts at **0**.',
    'Clicking **+** adds the chosen step size; clicking **−** takes it away.',
    'A **step size** menu lets the user choose 1, 2, 5 or 10.',
    'Clicking **Reset** sets the count back to 0.',
    'The number is **green** when positive, **red** when negative and **grey** when zero — done by swapping CSS classes, not by setting styles in JavaScript.',
    'The count can never go above **100** or below **−50**. At a limit, the matching button is switched off (disabled) and a message explains why.',
    'The code is split into small functions with clear names.'
  ],
  steps: [
    {
      title: 'Explore the starter, then set the limits',
      text: 'Open the starter and read the **HTML** first. Every part JavaScript needs has an `id`: `count`, `minus`, `plus`, `reset`, `step`, `message` and `limits`. Peek at the **CSS** too: the classes `.positive`, `.negative` and `.zero` are already designed for you — your job is to switch between them.\n\nNow do **TODO 1**. The limits never change while the app runs, so they are **constants** (`const`). Programmers often write constants that are *settings* in CAPITAL_LETTERS so they stand out.',
      code: `const MIN_COUNT = -50;
const MAX_COUNT = 100;`
    },
    {
      title: 'Grab the page elements',
      text: '**TODO 2.** Before JavaScript can change something on the page, it needs a variable pointing at it. Use `document.getElementById()` once for each element and give each variable a clear name. Grabbing everything at the top means the rest of your code stays short and readable.',
      code: `const countDisplay = document.getElementById("count");
const minusButton = document.getElementById("minus");
const plusButton = document.getElementById("plus");
const resetButton = document.getElementById("reset");
const stepSelect = document.getElementById("step");
const message = document.getElementById("message");
const limitsInfo = document.getElementById("limits");`
    },
    {
      title: 'Create the state',
      text: '**TODO 3.** The **state** of an app is the information it has to remember. This app only needs to remember *one number*. It changes all the time, so use `let`, not `const`.',
      code: `let count = 0;`
    },
    {
      title: 'Read the step size',
      text: '**TODO 4.** A `<select>` menu has a `.value` — the value of the option that is chosen. But it is always **text**, like `"5"`, never the number 5. If you add text to a number, JavaScript glues them together (`0 + "5"` gives `"05"`). So convert it with `Number()` before returning it.',
      code: `function getStep() {
  return Number(stepSelect.value);
}`
    },
    {
      title: 'Choose a colour class',
      text: '**TODO 5.** Write a function that looks at a number and *returns* the name of the CSS class to use. Keeping this decision in its own function means you can test it on its own and reuse it.',
      code: `function getColourClass(value) {
  if (value > 0) {
    return "positive";
  } else if (value < 0) {
    return "negative";
  } else {
    return "zero";
  }
}`
    },
    {
      title: 'Draw everything on screen',
      text: '**TODO 6.** `updateDisplay()` makes the page match the state. Build it in small pieces and test after each one:\n- Put `count` into the display with `textContent`.\n- Remove **all three** colour classes, then add the right one.\n- Switch the buttons off at the limits. A button\'s `disabled` property is `true` (greyed out, cannot be clicked) or `false`. A comparison like `count >= MAX_COUNT` already gives `true` or `false`, so you can store it straight in `disabled`!\n- Show or clear the limit message.\n\n**Quick test:** temporarily change `let count = 0;` to `let count = -7;` and call `updateDisplay();` at the bottom. Do you see a red −7? Change it back afterwards.',
      code: `function updateDisplay() {
  countDisplay.textContent = count;

  countDisplay.classList.remove("positive", "negative", "zero");
  countDisplay.classList.add(getColourClass(count));

  plusButton.disabled = count >= MAX_COUNT;
  minusButton.disabled = count <= MIN_COUNT;

  if (count >= MAX_COUNT) {
    message.textContent = \`🚫 Top limit reached — \${MAX_COUNT} is the maximum.\`;
  } else if (count <= MIN_COUNT) {
    message.textContent = \`🚫 Bottom limit reached — \${MIN_COUNT} is the minimum.\`;
  } else {
    message.textContent = "";
  }
}`
    },
    {
      title: 'Make the buttons do the maths',
      text: '**TODO 7.** Each button function does two jobs: **change the state**, then **call `updateDisplay()`**. To stay inside the limits, use `Math.min()` (gives back the *smaller* of two numbers) and `Math.max()` (gives back the *larger*). For example, if `count` is 98 and the step is 5, `Math.min(103, 100)` is 100 — the count stops exactly at the limit.',
      code: `function increase() {
  count = Math.min(count + getStep(), MAX_COUNT);
  updateDisplay();
}

function decrease() {
  count = Math.max(count - getStep(), MIN_COUNT);
  updateDisplay();
}

function reset() {
  count = 0;
  updateDisplay();
}`
    },
    {
      title: 'Wire up the buttons and test every path',
      text: '**TODO 8.** Connect each button to its function. Pass the function\'s **name** without brackets — the browser will call it later, when the click happens. Then write the limits text and call `updateDisplay()` once so the page starts in the right state.\n\nNow **test like a tester**: click + and − with each step size, try to go past 100 (step 10, lots of clicks), try to go below −50, and press Reset from a negative number. Every path should behave.',
      code: `plusButton.addEventListener("click", increase);
minusButton.addEventListener("click", decrease);
resetButton.addEventListener("click", reset);

limitsInfo.textContent = \`Limits: \${MIN_COUNT} to \${MAX_COUNT}\`;
updateDisplay();`
    }
  ],
  starter: {
    html: `<main class="card">
  <h1>🎯 Quiz Show Counter</h1>
  <p class="tagline">Points for the team in the hot seat</p>

  <div id="count" class="count zero">0</div>
  <p id="message" class="message"></p>

  <div class="buttons">
    <button id="minus" class="btn btn-minus" title="Take points away">−</button>
    <button id="reset" class="btn btn-reset">Reset</button>
    <button id="plus" class="btn btn-plus" title="Add points">+</button>
  </div>

  <label class="step-row" for="step">
    Step size:
    <select id="step">
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="5">5</option>
      <option value="10">10</option>
    </select>
  </label>

  <p id="limits" class="limits"></p>
</main>`,
    css: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: "Segoe UI", system-ui, sans-serif;
  background: linear-gradient(135deg, #6366f1, #ec4899);
}

.card {
  width: 100%;
  max-width: 380px;
  padding: 28px 24px;
  text-align: center;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
}

h1 {
  margin: 0;
  font-size: 1.6rem;
  color: #312e81;
}

.tagline {
  margin: 6px 0 18px;
  color: #6b7280;
}

.count {
  font-size: 5rem;
  font-weight: 800;
  padding: 10px;
  border-radius: 18px;
  transition: color 0.3s, background-color 0.3s;
}

.count.positive {
  color: #15803d;
  background-color: #dcfce7;
}

.count.negative {
  color: #b91c1c;
  background-color: #fee2e2;
}

.count.zero {
  color: #4b5563;
  background-color: #f3f4f6;
}

.message {
  min-height: 1.4em;
  margin: 10px 0;
  font-weight: 600;
  color: #b45309;
}

.buttons {
  display: flex;
  gap: 12px;
}

.btn {
  flex: 1;
  padding: 12px 0;
  border: none;
  border-radius: 14px;
  font-size: 1.6rem;
  font-weight: 700;
  color: #ffffff;
  cursor: pointer;
  transition: transform 0.1s, opacity 0.2s;
}

.btn:active {
  transform: scale(0.95);
}

.btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.btn-minus {
  background: #ef4444;
}

.btn-plus {
  background: #22c55e;
}

.btn-reset {
  background: #6366f1;
  font-size: 1.1rem;
}

.step-row {
  display: block;
  margin-top: 20px;
  font-weight: 600;
  color: #374151;
}

select {
  margin-left: 8px;
  padding: 6px 10px;
  font-size: 1rem;
  border: 2px solid #c7d2fe;
  border-radius: 10px;
}

.limits {
  margin: 14px 0 0;
  font-size: 0.9rem;
  color: #9ca3af;
}

@media (max-width: 400px) {
  .count {
    font-size: 3.8rem;
  }
}`,
    js: `// ===== 🎯 Quiz Show Counter =====
// Follow the numbered steps in the project instructions.

// TODO 1: Make two constants for the limits:
//   MIN_COUNT should be -50 and MAX_COUNT should be 100.


// TODO 2: Grab the page elements with document.getElementById().
//   You need: count, minus, plus, reset, step, message and limits.


// TODO 3: Make a variable called count that starts at 0.


// TODO 4: Return the chosen step size as a NUMBER.
//   The menu's .value is text, so convert it with Number().
function getStep() {

}

// TODO 5: Return "positive", "negative" or "zero" to match the value.
function getColourClass(value) {

}

// TODO 6: Make the page match the state:
//   - put count into the display
//   - remove the old colour classes and add the right one
//   - disable + at the top limit and − at the bottom limit
//   - show a message at a limit (or clear the message)
function updateDisplay() {

}

// TODO 7: Change count, then call updateDisplay().
//   Use Math.min() / Math.max() so the count never passes a limit.
function increase() {

}

function decrease() {

}

function reset() {

}

// TODO 8: Connect each button to its function with addEventListener,
//   write the limits text, then call updateDisplay() once.
`
  },
  hints: [
    'Work in tiny steps. Get `updateDisplay()` showing the number first, *then* add the buttons one at a time.',
    '`stepSelect.value` is text like `"5"`. Wrap it in `Number()` before doing maths, or `0 + "5"` becomes `"05"`.',
    'Remove **all three** colour classes before adding the new one — otherwise the number can end up wearing two classes at once.',
    '`Math.min(a, b)` gives back the smaller number, so `Math.min(count + step, MAX_COUNT)` can never be bigger than the limit.',
    'Every button function should end by calling `updateDisplay()`. If the page does not change when you click, check that line first.',
    'In `addEventListener`, write the function name **without** brackets: `increase`, not `increase()`.'
  ],
  solution: {
    html: `<main class="card">
  <h1>🎯 Quiz Show Counter</h1>
  <p class="tagline">Points for the team in the hot seat</p>

  <div id="count" class="count zero">0</div>
  <p id="message" class="message"></p>

  <div class="buttons">
    <button id="minus" class="btn btn-minus" title="Take points away">−</button>
    <button id="reset" class="btn btn-reset">Reset</button>
    <button id="plus" class="btn btn-plus" title="Add points">+</button>
  </div>

  <label class="step-row" for="step">
    Step size:
    <select id="step">
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="5">5</option>
      <option value="10">10</option>
    </select>
  </label>

  <p id="limits" class="limits"></p>
</main>`,
    css: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: "Segoe UI", system-ui, sans-serif;
  background: linear-gradient(135deg, #6366f1, #ec4899);
}

.card {
  width: 100%;
  max-width: 380px;
  padding: 28px 24px;
  text-align: center;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
}

h1 {
  margin: 0;
  font-size: 1.6rem;
  color: #312e81;
}

.tagline {
  margin: 6px 0 18px;
  color: #6b7280;
}

.count {
  font-size: 5rem;
  font-weight: 800;
  padding: 10px;
  border-radius: 18px;
  transition: color 0.3s, background-color 0.3s;
}

.count.positive {
  color: #15803d;
  background-color: #dcfce7;
}

.count.negative {
  color: #b91c1c;
  background-color: #fee2e2;
}

.count.zero {
  color: #4b5563;
  background-color: #f3f4f6;
}

.message {
  min-height: 1.4em;
  margin: 10px 0;
  font-weight: 600;
  color: #b45309;
}

.buttons {
  display: flex;
  gap: 12px;
}

.btn {
  flex: 1;
  padding: 12px 0;
  border: none;
  border-radius: 14px;
  font-size: 1.6rem;
  font-weight: 700;
  color: #ffffff;
  cursor: pointer;
  transition: transform 0.1s, opacity 0.2s;
}

.btn:active {
  transform: scale(0.95);
}

.btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.btn-minus {
  background: #ef4444;
}

.btn-plus {
  background: #22c55e;
}

.btn-reset {
  background: #6366f1;
  font-size: 1.1rem;
}

.step-row {
  display: block;
  margin-top: 20px;
  font-weight: 600;
  color: #374151;
}

select {
  margin-left: 8px;
  padding: 6px 10px;
  font-size: 1rem;
  border: 2px solid #c7d2fe;
  border-radius: 10px;
}

.limits {
  margin: 14px 0 0;
  font-size: 0.9rem;
  color: #9ca3af;
}

@media (max-width: 400px) {
  .count {
    font-size: 3.8rem;
  }
}`,
    js: `// ===== 🎯 Quiz Show Counter =====

// 1. Limits that never change (settings are written in CAPITALS)
const MIN_COUNT = -50;
const MAX_COUNT = 100;

// 2. Grab the elements we need from the page
const countDisplay = document.getElementById("count");
const minusButton = document.getElementById("minus");
const plusButton = document.getElementById("plus");
const resetButton = document.getElementById("reset");
const stepSelect = document.getElementById("step");
const message = document.getElementById("message");
const limitsInfo = document.getElementById("limits");

// 3. The state: the one number this app has to remember
let count = 0;

// 4. Read the step size from the menu (its value is text, so convert it)
function getStep() {
  return Number(stepSelect.value);
}

// 5. Choose the colour class that matches a number
function getColourClass(value) {
  if (value > 0) {
    return "positive";
  } else if (value < 0) {
    return "negative";
  } else {
    return "zero";
  }
}

// 6. Make the page match the state
function updateDisplay() {
  countDisplay.textContent = count;

  // Take off every colour class, then put the right one on
  countDisplay.classList.remove("positive", "negative", "zero");
  countDisplay.classList.add(getColourClass(count));

  // A comparison gives true or false — exactly what "disabled" needs
  plusButton.disabled = count >= MAX_COUNT;
  minusButton.disabled = count <= MIN_COUNT;

  if (count >= MAX_COUNT) {
    message.textContent = \`🚫 Top limit reached — \${MAX_COUNT} is the maximum.\`;
  } else if (count <= MIN_COUNT) {
    message.textContent = \`🚫 Bottom limit reached — \${MIN_COUNT} is the minimum.\`;
  } else {
    message.textContent = "";
  }
}

// 7. Change the state, then redraw the page
function increase() {
  count = Math.min(count + getStep(), MAX_COUNT);
  updateDisplay();
}

function decrease() {
  count = Math.max(count - getStep(), MIN_COUNT);
  updateDisplay();
}

function reset() {
  count = 0;
  updateDisplay();
}

// 8. Connect the buttons, then draw the starting state
plusButton.addEventListener("click", increase);
minusButton.addEventListener("click", decrease);
resetButton.addEventListener("click", reset);

limitsInfo.textContent = \`Limits: \${MIN_COUNT} to \${MAX_COUNT}\`;
updateDisplay();`,
    output: 'A white card on a purple-to-pink background with a big grey **0** and the line *Limits: -50 to 100*. With step 5, one click on **+** shows a green **5**; three clicks on **−** after that show a red **-10**. Keep adding with step 10 and the count stops at **100**: the + button greys out and the message *🚫 Top limit reached — 100 is the maximum.* appears. **Reset** brings back the grey 0 and switches both buttons on again.'
  },
  explanation: [
    {
      title: 'The big pattern: state → change → redraw',
      text: 'The whole app is built around **one variable**, `count`. That is the app\'s *state* — the thing it remembers. Every button follows the same recipe:\n- something happens (a click),\n- the state changes (`count` goes up, down or back to 0),\n- `updateDisplay()` redraws the page from the state.\n\nBecause *only* `updateDisplay()` touches the page, the screen can never disagree with `count`. Professional apps (and frameworks like React) use exactly this idea.',
      code: `function reset() {
  count = 0;         // 1. change the state
  updateDisplay();   // 2. redraw the page from the state
}`
    },
    {
      title: 'Why Number() matters',
      text: 'Everything you read from a form element — an input box, a menu — arrives as **text**. `stepSelect.value` is `"5"`, not `5`. With `+`, a number and a piece of text are *joined*, not added. `getStep()` fixes this in one place, so every other function can trust that it gets a real number.',
      code: `console.log(0 + "5");         // "05"  ← text glued on
console.log(0 + Number("5")); // 5     ← real maths`
    },
    {
      title: 'Swapping colour classes',
      text: 'The colours live in the CSS (`.count.positive`, `.count.negative`, `.count.zero`). JavaScript only decides **which class** the number wears. `classList.remove()` can take several class names at once, so we take all three off first and then add the one `getColourClass()` chooses. Keeping styles in CSS and decisions in JavaScript makes both easier to change.',
      code: `countDisplay.classList.remove("positive", "negative", "zero");
countDisplay.classList.add(getColourClass(count));`
    },
    {
      title: 'Staying inside the limits with Math.min and Math.max',
      text: '`Math.min()` returns the smaller of its numbers and `Math.max()` returns the larger. That makes them perfect "fences":\n- `Math.min(count + step, MAX_COUNT)` — the answer can never be bigger than 100.\n- `Math.max(count - step, MIN_COUNT)` — the answer can never be smaller than −50.\n\nTrace it: `count` is 98 and the step is 5. `98 + 5` is 103, and `Math.min(103, 100)` is **100**. The count stops exactly on the limit instead of jumping past it.',
      code: `console.log(Math.min(103, 100)); // 100
console.log(Math.min(60, 100));  // 60  (well under the limit, so unchanged)
console.log(Math.max(-53, -50)); // -50`
    },
    {
      title: 'Switching buttons off with a comparison',
      text: 'Every button has a `disabled` property. When it is `true` the button is greyed out (our CSS fades it) and clicks are ignored. A comparison such as `count >= MAX_COUNT` *already* produces `true` or `false`, so we store it straight into `disabled` — no `if` needed. When the count drops below the limit again, the comparison becomes `false` and the button wakes up by itself.',
      code: `plusButton.disabled = count >= MAX_COUNT;   // true only at 100
minusButton.disabled = count <= MIN_COUNT;  // true only at -50`
    },
    {
      title: 'Connecting the events',
      text: '`addEventListener("click", increase)` says: *"When this button is clicked, run `increase`."* We pass the function **itself** (its name, no brackets). The very last line, `updateDisplay();`, runs once when the page loads, so the colour class, buttons and message are correct before anyone clicks.',
      code: `plusButton.addEventListener("click", increase);
updateDisplay();`
    }
  ],
  mistakes: [
    {
      title: 'Forgetting to convert the menu value',
      wrong: `count = count + stepSelect.value;`,
      right: `count = count + Number(stepSelect.value);`,
      why: '`stepSelect.value` is text. `0 + "5"` makes the text `"05"`, and the next click makes `"055"`! Always turn form values into numbers with `Number()` before doing maths.'
    },
    {
      title: 'Calling the function inside addEventListener',
      wrong: `plusButton.addEventListener("click", increase());`,
      right: `plusButton.addEventListener("click", increase);`,
      why: 'With brackets, `increase()` runs **immediately** while the page loads (once), and its result (`undefined`) is handed to the listener — so clicks do nothing. Without brackets, you hand over the function itself for the browser to run on every click.'
    },
    {
      title: 'Adding a class without removing the old one',
      wrong: `countDisplay.classList.add(getColourClass(count));`,
      right: `countDisplay.classList.remove("positive", "negative", "zero");
countDisplay.classList.add(getColourClass(count));`,
      why: 'Classes pile up. After going from 5 to −5 the element would have **both** `positive` and `negative`, and whichever comes later in the CSS wins — so the colour can be wrong. Remove the old classes first.'
    },
    {
      title: 'Changing the state but not redrawing',
      wrong: `function increase() {
  count = count + getStep();
}`,
      right: `function increase() {
  count = Math.min(count + getStep(), MAX_COUNT);
  updateDisplay();
}`,
      why: 'Changing `count` only changes a value in memory — the page does not update by magic. Every function that changes the state must call `updateDisplay()` afterwards (and the limit check stops the count running past 100).'
    }
  ],
  teacher: {
    overview: 'This is the warm-up project for Level 10, so the real goal is the **state → change → redraw** habit that every later project relies on (the scoreboard, guessing game, to-do list and capstone are all bigger versions of it). The "aha" to aim for: *the page is just a picture of the variables* — change the variable, then redraw the picture. Secondary wins: converting form values with `Number()`, swapping classes instead of styles, and testing edge cases on purpose.',
    script: [
      'Before the screen (5 min): sketch the app on paper together — a big number, three buttons, a menu. Ask: "What does this app need to *remember*?" (Just one number.) Write `count = 0` in a box on the paper.',
      'Say: "Every interactive app runs the same loop: something happens → we change the state → we redraw the page." Draw it as a circle with arrows and leave it visible all session.',
      'Open the starter. Tour the HTML and let them find each `id`. Ask them to point at the CSS classes `.positive`, `.negative` and `.zero` — "Our JavaScript will only choose which class to use."',
      'Do TODO 1–3 together, then build `updateDisplay()` with just the `textContent` line. Test it before any buttons exist by changing `let count = 0;` to `let count = 7;`. Say: "Test small, test often."',
      'Let them write `increase()` with no step menu first (`count = count + 1`). Click, celebrate. Then add `getStep()` but *forget* `Number()` on purpose. Ask: "Why does it say 05?" Let them find the fix.',
      'Add the colour classes. Before each click, ask them to predict the colour out loud.',
      'Add the limits with `Math.min`/`Math.max` and the `disabled` lines. Then play "break it": step 10, click + until it stops. Does it stop exactly at 100? Is the button grey? Say: "Testers try the edges on purpose — that is where bugs hide."',
      'Mini code review to finish: each student explains one function aloud, and you ask "What would break if we deleted this line?" for two or three lines.'
    ],
    questionsToAsk: [
      'What is the state of this app? (The value of `count` — the one thing it remembers.)',
      'Why do we wrap `stepSelect.value` in `Number()`? (Menu values are text; without it `+` joins text instead of adding.)',
      'If `count` is 96 and the step is 10, what does `Math.min(count + 10, 100)` give? (100)',
      'Why do we remove all three colour classes before adding one? (So the element never wears two colour classes at once.)',
      'Why do we call `updateDisplay()` at the very bottom of the file? (So the page is correct before the first click.)'
    ],
    watchFor: [
      'Writing `increase()` with brackets inside `addEventListener` — the classic "my button does nothing" bug.',
      'Changing the page directly inside each button function (copy-pasted `textContent` lines) instead of calling one `updateDisplay()`.',
      'Using `count = count + 1` everywhere and never testing other step sizes.',
      'Confusing `=` and `>=` in the `disabled` lines.'
    ],
    explorerTips: 'Use the explorer milestone: + / − / Reset with a step of 1 is a complete, working app — celebrate it. Act out the state loop with a whiteboard number: one student is the "click", the other changes the number and "redraws" it. Add colours in a second short session, then step size and limits last. Keep the console open and add `console.log(count)` inside each function so they can *see* the state change.',
    challengerTips: 'Ask for the keyboard extension (ArrowUp/ArrowDown/R) and the localStorage extension. Then pose design questions: "What if the limits came from two number inputs the user can edit — what new edge cases appear?" (Max smaller than min, current count outside the new limits.) Ask them to refactor `increase` and `decrease` into one `changeBy(amount)` function.'
  },
  explorer: {
    note: '**Milestone version:** build just three buttons — **+** adds 1, **−** takes away 1 and **Reset** goes back to 0 — with the number shown on the page through one `updateDisplay()` function. When that works, add the colour classes. The step menu and the limits are a bonus for a second session.'
  },
  challenger: {
    note: '**Extra feature:** add keyboard controls — `ArrowUp` adds the step, `ArrowDown` takes it away and `r` resets. Use `document.addEventListener("keydown", (event) => { ... })` and check `event.key`. Then make the count survive a page refresh by saving it with `localStorage.setItem()` inside `updateDisplay()` and loading it (with `Number()`) when the page starts.'
  },
  extensions: [
    'Keyboard shortcuts: ArrowUp, ArrowDown and R control the counter.',
    'Remember the count with `localStorage` so a refresh does not lose the score.',
    'Add a "last 5 changes" list under the counter (for example `+10`, `-2`, `reset`) using an array and `unshift()`.',
    'Replace the step menu with a number input so the host can type any step size — and handle silly values like 0, negatives or empty boxes.',
    'Make it a two-team scoreboard: two counters on one page, each with its own state, sharing the same helper functions.'
  ],
  quiz: [
    {
      q: 'The step menu is set to 5. What does this line give?',
      code: 'console.log(0 + stepSelect.value);',
      options: ['5', '"05" (text)', 'NaN', 'An error'],
      answer: 1,
      hint: 'What type of value does a menu\'s `.value` hold?',
      explain: '`.value` is always text, so `0 + "5"` joins them into the text `"05"`. Use `Number(stepSelect.value)` to get the number 5.'
    },
    {
      q: 'What does this print?',
      code: 'console.log(Math.min(97 + 5, 100));',
      options: ['102', '97', '100', '5'],
      answer: 2,
      hint: 'Work out the sum first, then pick the smaller number.',
      explain: '`97 + 5` is 102, and `Math.min(102, 100)` gives the smaller value, **100**. That is how the counter stops exactly at its limit.'
    },
    {
      q: 'Which line correctly makes the + button run `increase` on every click?',
      options: [
        'plusButton.addEventListener("click", increase);',
        'plusButton.addEventListener("click", increase());',
        'plusButton.addEventListener(click, increase);',
        'plusButton.click(increase);'
      ],
      answer: 0,
      hint: 'You want to hand the browser the function itself, not run it straight away.',
      explain: 'The event name is a string (`"click"`) and the function is passed by name **without** brackets, so the browser can call it each time the button is clicked.'
    },
    {
      q: 'If `count` is -3, what does `getColourClass(count)` return?',
      options: ['"zero"', '"positive"', 'Nothing', '"negative"'],
      answer: 3,
      hint: 'Which comparison is true for -3: `> 0` or `< 0`?',
      explain: '-3 is less than 0, so the `else if (value < 0)` branch runs and returns `"negative"` — the red style.'
    },
    {
      q: 'When `count` is 100, what does `plusButton.disabled = count >= MAX_COUNT;` do?',
      options: [
        'Sets count back to 0',
        'Switches the + button off, because the comparison is true',
        'Switches the + button on, because the comparison is false',
        'Shows an error because you cannot store a comparison'
      ],
      answer: 1,
      hint: '`100 >= 100` — true or false?',
      explain: '`100 >= 100` is `true`, and `disabled = true` greys the button out and ignores clicks. As soon as the count drops, the comparison becomes `false` and the button works again.'
    }
  ],
  flashcards: [
    { front: 'What is the "state" of an app?', back: 'The information it remembers in variables — for the counter, just `count`.' },
    { front: 'What do `Math.min(a, b)` and `Math.max(a, b)` give?', back: 'The smaller number and the larger number. Great for keeping a value inside limits.' },
    { front: 'Why use `Number(select.value)`?', back: 'Form values are always text; `Number()` turns them into real numbers so `+` adds instead of joining.' }
  ],
  summary: [
    'An app\'s **state** is what it remembers; here it is one variable, `count`.',
    'Every action follows **change the state → call `updateDisplay()`**, so the page always matches the variables.',
    'Form values are text — convert them with `Number()` before doing maths.',
    'Swap CSS classes with `classList.remove()` and `classList.add()` instead of setting colours in JavaScript.',
    '`Math.min()` and `Math.max()` keep a number inside its limits, and a comparison can switch a button\'s `disabled` property on and off.'
  ]
});
