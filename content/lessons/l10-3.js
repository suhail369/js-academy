JSA.project({
  id: 'l10-3',
  title: 'Personal Calculator',
  emoji: '🧮',
  difficulty: 'Intermediate',
  story: 'Priya\'s little brother keeps borrowing her calculator for his homework and never gives it back. Time to build her very own **Pocket Calc** that lives in the browser! It needs proper buttons, a clear display, a delete key for typos, and it must *never* crash — not even when someone tries to divide by zero.',
  objective: 'Build a working calculator with a grid of buttons, a two-line display, digits and a decimal point, the four operations (+ − × ÷), equals, clear (AC), delete (⌫), a friendly divide-by-zero message and **chained** sums like `12 + 7 − 5 =`. All the maths is done by your own `switch` statement — no shortcuts. It practises state variables, string building, `switch`, `querySelectorAll` with `forEach`, `data-` attributes and careful edge-case thinking.',
  concepts: [
    'state variables',
    'strings vs numbers (and Number())',
    'switch statements',
    'functions that return values',
    'null as a "no answer" value',
    'querySelectorAll() and forEach()',
    'data- attributes and dataset',
    'arrow functions in event listeners',
    'objects as lookup tables',
    'CSS grid'
  ],
  requirements: [
    'The buttons are written in the HTML as a grid: digits 0–9, a decimal point, + − × ÷, =, AC and ⌫.',
    'Pressing digits builds a number on the display; leading zeros are not allowed (`007` shows as `7`) and only one decimal point is allowed per number.',
    'Choosing an operator remembers the first number and shows it with the operator on the small top line, like `12 +`.',
    'Pressing **=** shows the answer, and the top line shows the whole sum, like `12 + 7 =`.',
    'Sums can be **chained**: `12 + 7 − 5 =` works out `12 + 7` as soon as − is pressed and then shows 14.',
    '**AC** clears everything; **⌫** deletes the last typed character.',
    'Dividing by zero shows a friendly message instead of `Infinity`, and the calculator keeps working afterwards.',
    'The maths uses your own `calculate()` function with a `switch` — **no `eval()`**.'
  ],
  steps: [
    {
      title: 'Explore the button grid and make a lookup table',
      text: 'Read the starter HTML. Every digit button has the class `digit`, and its text *is* its digit. Each operator button has the class `key-op` and an extra attribute like `data-op="*"`.\n\nAttributes that start with **`data-`** are your own custom labels. You read them in JavaScript with **`dataset`**: for `<button data-op="*">×</button>`, `button.dataset.op` is `"*"`. Why not just read the button text? Because `×` and `÷` are fancy symbols — inside our code we use the plain keyboard symbols `*` and `/`.\n\n**TODO 1:** make a constant for the longest number you can type, and an object that turns plain symbols back into pretty ones for the display.',
      code: `const MAX_LENGTH = 12;
const SYMBOLS = { "+": "+", "-": "−", "*": "×", "/": "÷" };`
    },
    {
      title: 'Grab the elements',
      text: '**TODO 2.** For single elements use `getElementById`. For whole *groups* of buttons use **`querySelectorAll`**, which finds every element matching a CSS selector and gives back a list you can loop over with `forEach`.',
      code: `const display = document.getElementById("display");
const sumLine = document.getElementById("sum-line");
const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".key-op");
const decimalButton = document.getElementById("decimal");
const equalsButton = document.getElementById("equals");
const clearButton = document.getElementById("clear");
const deleteButton = document.getElementById("delete");`
    },
    {
      title: 'Give the calculator a memory (state)',
      text: '**TODO 3.** A calculator has to remember four things. Think of them as four sticky notes:\n- `currentInput` — the number on the big display. It is **text** (a string), because we build it one key at a time and need to keep things like `"0."`.\n- `previousValue` — the first number of the sum, saved when you press an operator.\n- `operator` — which operation is waiting: `"+"`, `"-"`, `"*"`, `"/"`, or `null` for *none yet*.\n- `startNewNumber` — `true` when the next digit should *replace* the display instead of adding to it (after pressing an operator or =).',
      code: `let currentInput = "0";
let previousValue = null;
let operator = null;
let startNewNumber = false;`
    },
    {
      title: 'Show the state on screen',
      text: '**TODO 4.** First, a helper to tidy answers. Computers store decimals in binary, so `0.1 + 0.2` really gives `0.30000000000000004`! `toFixed(10)` rounds to 10 decimal places (as text), and `parseFloat()` turns it back into a number, dropping useless zeros — so we get `0.3`.\n\nThen `updateDisplay()` copies the state onto the page: the big number, a smaller font for long numbers, and the top line showing the waiting sum (like `12 +`).',
      code: `function formatNumber(value) {
  return String(parseFloat(value.toFixed(10)));
}

function updateDisplay() {
  display.textContent = currentInput;
  display.classList.remove("error");

  if (currentInput.length > 9) {
    display.classList.add("long");
  } else {
    display.classList.remove("long");
  }

  if (operator === null) {
    sumLine.textContent = "";
  } else {
    sumLine.textContent = \`\${previousValue} \${SYMBOLS[operator]}\`;
  }
}`
    },
    {
      title: 'Type digits and the decimal point',
      text: '**TODO 5.** When a digit is pressed there are three situations:\n- **Starting fresh** (`startNewNumber` is `true`): the digit replaces the display.\n- The display is just **`"0"`**: replace it, so you never get `07`.\n- Otherwise: **join** the digit on the end — as long as the number is not too long.\n\nThe decimal point is similar, but it may only be added if the number does not already contain one. `includes(".")` checks that for us.',
      code: `function inputDigit(digit) {
  if (startNewNumber) {
    currentInput = digit;
    startNewNumber = false;
  } else if (currentInput === "0") {
    currentInput = digit;
  } else if (currentInput.length < MAX_LENGTH) {
    currentInput = currentInput + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (startNewNumber) {
    currentInput = "0.";
    startNewNumber = false;
  } else if (!currentInput.includes(".") && currentInput.length < MAX_LENGTH) {
    currentInput = currentInput + ".";
  }
  updateDisplay();
}`
    },
    {
      title: 'Do the maths with a switch',
      text: '**TODO 6.** This is the brain of the calculator. A `switch` compares `op` with each `case`. Because every case **returns**, the function stops immediately — no `break` needed.\n\nDividing by zero has no sensible answer (JavaScript would say `Infinity`), so we return **`null`**, a special value that means *"nothing here"*. Whoever calls `calculate()` must check for `null`.\n\n*Why not use `eval()`?* `eval()` runs any text as code, which is a famous security risk — and writing the logic yourself is the whole point of the project!',
      code: `function calculate(first, second, op) {
  switch (op) {
    case "+":
      return first + second;
    case "-":
      return first - second;
    case "*":
      return first * second;
    case "/":
      if (second === 0) {
        return null;
      }
      return first / second;
    default:
      return second;
  }
}`
    },
    {
      title: 'Choose an operator (and chain sums)',
      text: '**TODO 7.** When an operator is pressed, there are three situations:\n- **A sum is already waiting and a second number has been typed** (e.g. `12 + 7` and now −): work it out *now*, show the answer, and use it as the new first number. This is **chaining**.\n- **No sum is waiting yet:** remember the display as the first number.\n- **An operator was just pressed** (e.g. `12 +` then ×): the user changed their mind, so just swap the operator.\n\nIn every case, set the new operator and get ready for a new number.',
      code: `function chooseOperator(nextOperator) {
  const inputValue = Number(currentInput);

  if (operator !== null && !startNewNumber) {
    const result = calculate(previousValue, inputValue, operator);
    if (result === null) {
      showError("Can't divide by 0 🙈");
      return;
    }
    currentInput = formatNumber(result);
    previousValue = Number(currentInput);
  } else if (operator === null) {
    previousValue = inputValue;
  }

  operator = nextOperator;
  startNewNumber = true;
  updateDisplay();
}`
    },
    {
      title: 'Press equals',
      text: '**TODO 8.** If there is no complete sum yet — no operator, or an operator with no second number (`12 +`) — equals does nothing. Otherwise: calculate, check for `null`, show the answer, and forget the old sum. We build the full sum text (`12 + 7 =`) **before** resetting the state, and put it on the top line **after** `updateDisplay()` so it is not wiped.',
      code: `function pressEquals() {
  if (operator === null || startNewNumber) {
    return;
  }

  const secondValue = Number(currentInput);
  const result = calculate(previousValue, secondValue, operator);
  if (result === null) {
    showError("Can't divide by 0 🙈");
    return;
  }

  const finishedSum = \`\${previousValue} \${SYMBOLS[operator]} \${secondValue} =\`;
  currentInput = formatNumber(result);
  previousValue = null;
  operator = null;
  startNewNumber = true;
  updateDisplay();
  sumLine.textContent = finishedSum;
}`
    },
    {
      title: 'Clear, delete and show errors',
      text: '**TODO 9.** `clearAll()` puts every sticky note back to its starting value. `deleteLast()` uses `slice(0, -1)` — *"everything except the last character"*. If nothing is left, show `"0"`. Delete does nothing when the display shows an answer, because you did not type that number.\n\n`showError()` clears everything, then writes the message in the display with an `error` class (smaller, red text). Setting `startNewNumber` to `true` means the very next digit starts a fresh sum.',
      code: `function clearAll() {
  currentInput = "0";
  previousValue = null;
  operator = null;
  startNewNumber = false;
  updateDisplay();
}

function deleteLast() {
  if (startNewNumber) {
    return;
  }
  currentInput = currentInput.slice(0, -1);
  if (currentInput === "") {
    currentInput = "0";
  }
  updateDisplay();
}

function showError(text) {
  clearAll();
  display.textContent = text;
  display.classList.add("error");
  startNewNumber = true;
}`
    },
    {
      title: 'Wire up every button, then test like a tester',
      text: '**TODO 10.** Loop over the digit buttons with `forEach` and give each one a listener. The **arrow function** `() => inputDigit(button.textContent)` waits for the click and then passes *that* button\'s digit. Operator buttons pass their `dataset.op`. The other four buttons connect directly.\n\n**Test checklist:** `7 + 8 =` → 15 · `12 + 7 − 5 × 3 =` → 42 · `0.1 + 0.2 =` → 0.3 · `8 ÷ 0 =` → message, then `5` works · `0 0 7` → 7 · `1 . . 5` → 1.5 · `5 + × 2 =` → 10 · `2 + 3 = + 4 =` → 9 · ⌫ on `123` → 12.',
      code: `digitButtons.forEach((button) => {
  button.addEventListener("click", () => inputDigit(button.textContent));
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => chooseOperator(button.dataset.op));
});

decimalButton.addEventListener("click", inputDecimal);
equalsButton.addEventListener("click", pressEquals);
clearButton.addEventListener("click", clearAll);
deleteButton.addEventListener("click", deleteLast);

updateDisplay();`
    }
  ],
  starter: {
    html: `<main class="calculator">
  <h1 class="brand">🧮 Pocket Calc</h1>

  <div class="screen">
    <div id="sum-line" class="sum-line"></div>
    <div id="display" class="display">0</div>
  </div>

  <div class="keys">
    <button class="key key-action" id="clear">AC</button>
    <button class="key key-action" id="delete" title="Delete">⌫</button>
    <button class="key key-op" data-op="/">÷</button>
    <button class="key key-op" data-op="*">×</button>

    <button class="key digit">7</button>
    <button class="key digit">8</button>
    <button class="key digit">9</button>
    <button class="key key-op" data-op="-">−</button>

    <button class="key digit">4</button>
    <button class="key digit">5</button>
    <button class="key digit">6</button>
    <button class="key key-op" data-op="+">+</button>

    <button class="key digit">1</button>
    <button class="key digit">2</button>
    <button class="key digit">3</button>
    <button class="key key-equals" id="equals">=</button>

    <button class="key digit key-zero">0</button>
    <button class="key" id="decimal">.</button>
  </div>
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
  background: linear-gradient(160deg, #0ea5e9, #6366f1);
}

.calculator {
  width: 100%;
  max-width: 340px;
  padding: 20px;
  background: #1f2937;
  border-radius: 28px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.35);
}

.brand {
  margin: 0 0 12px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-align: center;
  color: #9ca3af;
}

.screen {
  margin-bottom: 16px;
  padding: 12px 16px;
  text-align: right;
  background: #111827;
  border-radius: 18px;
}

.sum-line {
  min-height: 1.4em;
  font-size: 1rem;
  color: #9ca3af;
}

.display {
  min-height: 3.4rem;
  font-size: 2.8rem;
  font-weight: 600;
  line-height: 1.2;
  color: #f9fafb;
  word-break: break-all;
}

.display.long {
  font-size: 1.9rem;
  line-height: 1.8;
}

.display.error {
  font-size: 1.4rem;
  line-height: 2.4;
  color: #fca5a5;
}

.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 62px;
  gap: 10px;
}

.key {
  border: none;
  border-radius: 16px;
  font-size: 1.5rem;
  font-weight: 600;
  color: #f9fafb;
  background: #374151;
  cursor: pointer;
  transition: background-color 0.15s, transform 0.1s;
}

.key:hover {
  background: #4b5563;
}

.key:active {
  transform: scale(0.94);
}

.key-op {
  background: #f59e0b;
}

.key-op:hover {
  background: #fbbf24;
}

.key-action {
  color: #111827;
  background: #9ca3af;
}

.key-action:hover {
  background: #d1d5db;
}

.key-equals {
  grid-row: span 2;
  background: #22c55e;
}

.key-equals:hover {
  background: #4ade80;
}

.key-zero {
  grid-column: span 2;
}

@media (max-width: 380px) {
  .keys {
    grid-auto-rows: 54px;
    gap: 8px;
  }
}`,
    js: `// ===== 🧮 Pocket Calc =====
// Follow the numbered steps in the project instructions.
// Remember: no eval()! You will write the maths yourself.

// TODO 1: Make MAX_LENGTH (12) and a SYMBOLS object that turns
//   "+", "-", "*", "/" into the pretty symbols "+", "−", "×", "÷".


// TODO 2: Grab the elements. Use querySelectorAll for the groups:
//   ".digit" buttons and ".key-op" buttons.
//   Use getElementById for display, sum-line, decimal, equals, clear, delete.


// TODO 3: Create the four state variables:
//   currentInput ("0"), previousValue (null), operator (null), startNewNumber (false)


// TODO 4: formatNumber rounds tiny decimal errors and returns text.
//   updateDisplay shows currentInput, the "long" class, and the sum line.
function formatNumber(value) {

}

function updateDisplay() {

}

// TODO 5: Add a digit / a decimal point to currentInput.
function inputDigit(digit) {

}

function inputDecimal() {

}

// TODO 6: Use a switch to return the answer (or null for ÷ 0).
function calculate(first, second, op) {

}

// TODO 7: Remember the first number and the operator (chain if needed).
function chooseOperator(nextOperator) {

}

// TODO 8: Work out the answer and show the whole sum on the top line.
function pressEquals() {

}

// TODO 9: Clear everything / delete one character / show an error.
function clearAll() {

}

function deleteLast() {

}

function showError(text) {

}

// TODO 10: Connect the buttons (forEach for the groups),
//   then call updateDisplay() once.
`
  },
  hints: [
    'Keep `currentInput` as **text** while typing. Only turn it into a number with `Number()` when you need to do maths.',
    'Build in this order and test after each: digits → AC → one operator + equals → chaining → delete → decimal → divide by zero.',
    'If pressing 3 after `12 +` gives `123`, you forgot to set `startNewNumber = true` in `chooseOperator()`.',
    'In the `switch`, `return` ends the function, so you do not need `break`. If you use a `result` variable instead, you **must** add `break` to every case.',
    'Use `console.log(currentInput, previousValue, operator, startNewNumber);` at the end of `updateDisplay()` to watch the calculator\'s memory as you press keys.',
    'For the button groups: `digitButtons.forEach((button) => { ... })` — inside, `button` is the one button the loop is on.'
  ],
  solution: {
    html: `<main class="calculator">
  <h1 class="brand">🧮 Pocket Calc</h1>

  <div class="screen">
    <div id="sum-line" class="sum-line"></div>
    <div id="display" class="display">0</div>
  </div>

  <div class="keys">
    <button class="key key-action" id="clear">AC</button>
    <button class="key key-action" id="delete" title="Delete">⌫</button>
    <button class="key key-op" data-op="/">÷</button>
    <button class="key key-op" data-op="*">×</button>

    <button class="key digit">7</button>
    <button class="key digit">8</button>
    <button class="key digit">9</button>
    <button class="key key-op" data-op="-">−</button>

    <button class="key digit">4</button>
    <button class="key digit">5</button>
    <button class="key digit">6</button>
    <button class="key key-op" data-op="+">+</button>

    <button class="key digit">1</button>
    <button class="key digit">2</button>
    <button class="key digit">3</button>
    <button class="key key-equals" id="equals">=</button>

    <button class="key digit key-zero">0</button>
    <button class="key" id="decimal">.</button>
  </div>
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
  background: linear-gradient(160deg, #0ea5e9, #6366f1);
}

.calculator {
  width: 100%;
  max-width: 340px;
  padding: 20px;
  background: #1f2937;
  border-radius: 28px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.35);
}

.brand {
  margin: 0 0 12px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-align: center;
  color: #9ca3af;
}

.screen {
  margin-bottom: 16px;
  padding: 12px 16px;
  text-align: right;
  background: #111827;
  border-radius: 18px;
}

.sum-line {
  min-height: 1.4em;
  font-size: 1rem;
  color: #9ca3af;
}

.display {
  min-height: 3.4rem;
  font-size: 2.8rem;
  font-weight: 600;
  line-height: 1.2;
  color: #f9fafb;
  word-break: break-all;
}

.display.long {
  font-size: 1.9rem;
  line-height: 1.8;
}

.display.error {
  font-size: 1.4rem;
  line-height: 2.4;
  color: #fca5a5;
}

.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 62px;
  gap: 10px;
}

.key {
  border: none;
  border-radius: 16px;
  font-size: 1.5rem;
  font-weight: 600;
  color: #f9fafb;
  background: #374151;
  cursor: pointer;
  transition: background-color 0.15s, transform 0.1s;
}

.key:hover {
  background: #4b5563;
}

.key:active {
  transform: scale(0.94);
}

.key-op {
  background: #f59e0b;
}

.key-op:hover {
  background: #fbbf24;
}

.key-action {
  color: #111827;
  background: #9ca3af;
}

.key-action:hover {
  background: #d1d5db;
}

.key-equals {
  grid-row: span 2;
  background: #22c55e;
}

.key-equals:hover {
  background: #4ade80;
}

.key-zero {
  grid-column: span 2;
}

@media (max-width: 380px) {
  .keys {
    grid-auto-rows: 54px;
    gap: 8px;
  }
}`,
    js: `// ===== 🧮 Pocket Calc =====

// 1. Settings and a lookup table for pretty symbols
const MAX_LENGTH = 12; // the longest number you can type
const SYMBOLS = { "+": "+", "-": "−", "*": "×", "/": "÷" };

// 2. Grab the elements
const display = document.getElementById("display");
const sumLine = document.getElementById("sum-line");
const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".key-op");
const decimalButton = document.getElementById("decimal");
const equalsButton = document.getElementById("equals");
const clearButton = document.getElementById("clear");
const deleteButton = document.getElementById("delete");

// 3. State: the calculator's memory
let currentInput = "0";     // the number on the big display (as text)
let previousValue = null;   // the first number of the sum
let operator = null;        // "+", "-", "*" or "/" — null means none yet
let startNewNumber = false; // true = the next digit starts a fresh number

// 4. Tidy an answer: 0.1 + 0.2 gives 0.30000000000000004, we want 0.3
function formatNumber(value) {
  return String(parseFloat(value.toFixed(10)));
}

// Make the screen match the state
function updateDisplay() {
  display.textContent = currentInput;
  display.classList.remove("error");

  if (currentInput.length > 9) {
    display.classList.add("long");
  } else {
    display.classList.remove("long");
  }

  if (operator === null) {
    sumLine.textContent = "";
  } else {
    sumLine.textContent = \`\${previousValue} \${SYMBOLS[operator]}\`;
  }
}

// 5. Typing digits and the decimal point
function inputDigit(digit) {
  if (startNewNumber) {
    currentInput = digit;          // start a fresh number
    startNewNumber = false;
  } else if (currentInput === "0") {
    currentInput = digit;          // replace the lonely 0 (no "07")
  } else if (currentInput.length < MAX_LENGTH) {
    currentInput = currentInput + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (startNewNumber) {
    currentInput = "0.";
    startNewNumber = false;
  } else if (!currentInput.includes(".") && currentInput.length < MAX_LENGTH) {
    currentInput = currentInput + ".";
  }
  updateDisplay();
}

// 6. The maths — our own switch, no eval() needed
function calculate(first, second, op) {
  switch (op) {
    case "+":
      return first + second;
    case "-":
      return first - second;
    case "*":
      return first * second;
    case "/":
      if (second === 0) {
        return null; // null means "impossible sum"
      }
      return first / second;
    default:
      return second;
  }
}

// 7. An operator was pressed
function chooseOperator(nextOperator) {
  const inputValue = Number(currentInput);

  if (operator !== null && !startNewNumber) {
    // A sum is waiting and a second number was typed: chain it now
    const result = calculate(previousValue, inputValue, operator);
    if (result === null) {
      showError("Can't divide by 0 🙈");
      return;
    }
    currentInput = formatNumber(result);
    previousValue = Number(currentInput);
  } else if (operator === null) {
    // The first operator of a sum: remember the first number
    previousValue = inputValue;
  }
  // Otherwise an operator was pressed twice in a row: just swap it below

  operator = nextOperator;
  startNewNumber = true;
  updateDisplay();
}

// 8. Equals
function pressEquals() {
  if (operator === null || startNewNumber) {
    return; // no complete sum yet, e.g. "12 +" with no second number
  }

  const secondValue = Number(currentInput);
  const result = calculate(previousValue, secondValue, operator);
  if (result === null) {
    showError("Can't divide by 0 🙈");
    return;
  }

  const finishedSum = \`\${previousValue} \${SYMBOLS[operator]} \${secondValue} =\`;
  currentInput = formatNumber(result);
  previousValue = null;
  operator = null;
  startNewNumber = true;
  updateDisplay();
  sumLine.textContent = finishedSum; // show the whole sum above the answer
}

// 9. Clear, delete and errors
function clearAll() {
  currentInput = "0";
  previousValue = null;
  operator = null;
  startNewNumber = false;
  updateDisplay();
}

function deleteLast() {
  if (startNewNumber) {
    return; // the display shows an answer, not something you typed
  }
  currentInput = currentInput.slice(0, -1);
  if (currentInput === "") {
    currentInput = "0";
  }
  updateDisplay();
}

function showError(text) {
  clearAll();
  display.textContent = text;
  display.classList.add("error");
  startNewNumber = true; // the next key press starts fresh
}

// 10. Connect every button
digitButtons.forEach((button) => {
  button.addEventListener("click", () => inputDigit(button.textContent));
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => chooseOperator(button.dataset.op));
});

decimalButton.addEventListener("click", inputDecimal);
equalsButton.addEventListener("click", pressEquals);
clearButton.addEventListener("click", clearAll);
deleteButton.addEventListener("click", deleteLast);

updateDisplay();`,
    output: 'A dark calculator on a blue gradient with a grid of rounded keys (orange operators, a tall green = key and a wide 0). Pressing `1 2 + 7` shows **7** with `12 +` above it; pressing **−** chains the sum and shows **19** with `19 −` above; then `5 =` shows **14** with `19 − 5 =` above. `0.1 + 0.2 =` shows **0.3**, and `8 ÷ 0 =` shows the red message *Can\'t divide by 0 🙈* — the next digit starts a fresh sum.'
  },
  explanation: [
    {
      title: 'Four sticky notes: the calculator\'s state',
      text: 'Everything the calculator knows lives in four variables. Watch them change as you press `1 2 + 7 =`:\n- `1`, `2` → `currentInput` is `"12"`.\n- `+` → `previousValue` is 12, `operator` is `"+"`, `startNewNumber` is `true`.\n- `7` → because `startNewNumber` is `true`, `currentInput` becomes `"7"` (not `"127"`), and `startNewNumber` goes back to `false`.\n- `=` → `calculate(12, 7, "+")` is 19. `currentInput` becomes `"19"`, the operator is forgotten, and `startNewNumber` is `true` again so the next digit starts a new sum.\n\nEvery button function changes these notes and then calls `updateDisplay()` — the same *state → redraw* pattern as the Counter App, just with more state.',
      code: `let currentInput = "0";
let previousValue = null;
let operator = null;
let startNewNumber = false;`
    },
    {
      title: 'Why the display number is text',
      text: 'While you type, the number is a **string**. That lets us join digits on the end (`"12" + "3"` is `"123"`), keep a half-typed decimal like `"5."` (the number 5 would lose the dot), and delete with `slice(0, -1)`. We only convert with `Number()` at the moment we need to do maths. If `currentInput` were a number, pressing 1 then 2 would *add* them and show 3!',
      code: `console.log("12" + "3");          // 123  (joined — what we want while typing)
console.log(Number("12") + 3);    // 15   (maths — only when calculating)
console.log("2.75".slice(0, -1)); // 2.7  (delete the last character)`
    },
    {
      title: 'The switch that does the maths',
      text: '`calculate()` takes two numbers and an operator symbol and returns the answer. Each `case` *returns*, which ends the function on the spot, so there is no risk of "falling through" into the next case. Dividing by zero returns `null` — a clear signal that means *"there is no answer"*. Both `chooseOperator()` and `pressEquals()` check `if (result === null)` and show the message instead of a silly `Infinity`.',
      code: `console.log(calculate(6, 3, "*")); // 18
console.log(calculate(6, 0, "/")); // null`
    },
    {
      title: 'How chaining works',
      text: 'Press `12 + 7 − 5 × 3 =`. When **−** is pressed, a sum (`12 +`) is waiting *and* a new number (7) has been typed, so `chooseOperator()` works out `12 + 7 = 19` straight away and uses 19 as the new first number. The same happens at **×**: `19 − 5 = 14`. Finally `=` works out `14 × 3 = 42`.\n\nNotice this calculator works **left to right**, like most simple pocket calculators. It does *not* follow BIDMAS/BODMAS (which would do `5 × 3` first). That is a design choice — and making a BIDMAS version is a seriously hard extension!',
      code: `// 12 + 7  → press −  → 19 − ...
// 19 − 5  → press ×  → 14 × ...
// 14 × 3  → press =  → 42`
    },
    {
      title: 'Taming decimal errors',
      text: 'Computers store numbers in binary (0s and 1s), and some decimals like 0.1 cannot be stored exactly — a bit like how 1 ÷ 3 = 0.3333… never ends in our decimal system. So `0.1 + 0.2` gives `0.30000000000000004`. `toFixed(10)` rounds to 10 decimal places as text, and `parseFloat()` turns that back into a number, which also drops the trailing zeros.',
      code: `console.log(0.1 + 0.2);                           // 0.30000000000000004
console.log((0.1 + 0.2).toFixed(10));             // 0.3000000000
console.log(parseFloat((0.1 + 0.2).toFixed(10))); // 0.3`
    },
    {
      title: 'One listener per button, set up with forEach',
      text: '`querySelectorAll(".digit")` finds all ten digit buttons. `forEach` visits each one and attaches a listener. The arrow function `() => inputDigit(button.textContent)` is **not** run during set-up — it waits. When a button is clicked, it runs and passes *that* button\'s own text. Operator buttons do the same with `button.dataset.op`, which reads the `data-op` attribute from the HTML. Adding a new key later only needs a new line of HTML!',
      code: `operatorButtons.forEach((button) => {
  button.addEventListener("click", () => chooseOperator(button.dataset.op));
});`
    }
  ],
  mistakes: [
    {
      title: 'Storing the typed number as a number',
      wrong: `let currentInput = 0;
function inputDigit(digit) {
  currentInput = currentInput + Number(digit);
}`,
      right: `let currentInput = "0";
function inputDigit(digit) {
  currentInput = currentInput + digit;
}`,
      why: 'With numbers, pressing 1 then 2 **adds** them and shows 3. While typing, the display is text, so `"1" + "2"` joins into `"12"`. (The full solution also replaces a lonely `"0"` so you never see `012`.)'
    },
    {
      title: 'Forgetting break when a switch does not return',
      wrong: `switch (op) {
  case "+":
    result = first + second;
  case "-":
    result = first - second;
}`,
      right: `switch (op) {
  case "+":
    result = first + second;
    break;
  case "-":
    result = first - second;
    break;
}`,
      why: 'Without `break`, a `switch` "falls through" and runs the next case too, so `+` ends up subtracting! Either `break` after each case or `return` the answer straight away like the solution does.'
    },
    {
      title: 'Reading the pretty symbol instead of the data attribute',
      wrong: `button.addEventListener("click", () => chooseOperator(button.textContent));`,
      right: `button.addEventListener("click", () => chooseOperator(button.dataset.op));`,
      why: 'The × button\'s text is `"×"`, but the `switch` checks for `"*"`. No case matches, so the `default` runs and the sum silently gives the wrong answer. The `data-op` attribute holds the plain symbol the code expects.'
    },
    {
      title: 'Not starting a new number after an operator',
      wrong: `function chooseOperator(nextOperator) {
  previousValue = Number(currentInput);
  operator = nextOperator;
  updateDisplay();
}`,
      right: `function chooseOperator(nextOperator) {
  previousValue = Number(currentInput);
  operator = nextOperator;
  startNewNumber = true;
  updateDisplay();
}`,
      why: 'Without `startNewNumber = true`, typing 7 after `12 +` joins onto the display and makes `127`. The flag tells `inputDigit()` to replace the display instead. (This simple version also leaves out chaining — the full solution handles that.)'
    }
  ],
  teacher: {
    overview: 'The calculator is the first project where the state is more than one variable, so the big idea is **reasoning about state**: what does the program remember, and how does each button change it? The "aha" moments: (1) the typed number is *text* until we need maths; (2) a flag like `startNewNumber` changes how the *next* key behaves; (3) edge cases (÷ 0, `007`, `1..5`, `=` with no sum) are where real programmers spend their time. It is one of the eight *final projects*, so after building it together, the aim is that students could rebuild it more independently.',
    script: [
      'Unplugged first (10 min): give one student four sticky notes labelled `currentInput`, `previousValue`, `operator` and `startNewNumber`. The other student presses keys on a real or drawn calculator and reads them out (`1`, `2`, `+`, `7`, `=`). The "memory" student updates the notes after each key. Swap roles.',
      'Say: "Our code will do exactly what the sticky notes did. Each button is a small function that updates the notes, then redraws the screen."',
      'Tour the HTML: the grid of buttons, the classes `digit` and `key-op`, and `data-op`. Ask: "Why might we store `*` in `data-op` when the button shows ×?" (So the code uses plain keyboard symbols.)',
      'Build TODO 1–5 and test typing only: digits, `007`, decimals, `1..5`. Ask them to predict the display before each key press.',
      'Build `calculate()` and test it alone in the console: `calculate(6, 3, "*")`, `calculate(6, 0, "/")`. Say: "Test the brain before connecting it to the body."',
      'Build the simple version of `chooseOperator()` and `pressEquals()` (no chaining), test `12 + 7 =`. Then type `12 + 7 − 5 =` and see it go wrong. Ask: "What should happen when − is pressed?" Add chaining.',
      'Add AC, delete and divide-by-zero. Then hand over the test checklist from step 10 and let them be the testers. Every bug found is a win.',
      'Code review to finish: each student picks one function, explains it line by line, and suggests one improvement (a better name, a comment, a missing edge case).'
    ],
    questionsToAsk: [
      'Why is `currentInput` a string and not a number? (So digits can be joined, `"5."` can exist and the last character can be deleted.)',
      'What is `startNewNumber` for? (It tells `inputDigit()` to replace the display instead of adding to it — after an operator or =.)',
      'What does our calculator show for `2 + 3 × 4 =`, and why? (20 — it works left to right: 2 + 3 = 5, then 5 × 4.)',
      'Why does `calculate()` return `null` for ÷ 0? (There is no sensible answer; `null` lets the caller show a friendly message.)',
      'Why is there no `break` in our `switch`? (Each case uses `return`, which leaves the function immediately.)'
    ],
    watchFor: [
      'Using `button.textContent` for operators and getting `×` instead of `*`.',
      'Forgetting `Number()` and ending up with `"12" + "7"` = `"127"` as an "answer".',
      'Trying to use `eval()` after finding it online — explain why we avoid it (it runs any text as code) and that the switch is the learning goal.',
      'Students testing only the happy path. Insist on the checklist: ÷ 0, double decimals, = twice, operator twice.'
    ],
    explorerTips: 'Use the explorer milestone: a one-sum calculator (number, operator, number, =) with AC — no chaining, delete or decimal yet. Keep the sticky notes on the desk the whole time and update them by hand before running each test. Add one feature per session and celebrate each one; the full version can be spread over three sessions.',
    challengerTips: 'Ask for keyboard support and an "active operator" highlight. Then discuss the design choice of left-to-right maths and challenge them to explain (on paper) how a BIDMAS calculator would need to store *several* waiting numbers and operators. Ask them to find any remaining edge case in the solution (for example, huge numbers turning into `1e+22` or `Infinity`) and decide how to handle it.'
  },
  explorer: {
    note: '**Milestone version:** a one-sum calculator. Digits (no decimal yet), the four operators, **=** and **AC**. `chooseOperator()` just saves `previousValue`, `operator` and sets `startNewNumber = true` — no chaining. When `7 + 8 =` shows 15 and `9 ÷ 3 =` shows 3, add divide-by-zero, then delete, then the decimal point, then chaining.'
  },
  challenger: {
    note: '**Extra feature:** keyboard support. Add `document.addEventListener("keydown", (event) => { ... })` and map keys to your existing functions: `"0"`–`"9"` → `inputDigit(event.key)`, `"."` → `inputDecimal()`, `"+"`, `"-"`, `"*"`, `"/"` → `chooseOperator(event.key)` (they match your `data-op` values!), `"Enter"` or `"="` → `pressEquals()`, `"Backspace"` → `deleteLast()`, `"Escape"` → `clearAll()`. Then highlight the waiting operator button with an `active` class inside `updateDisplay()`.'
  },
  extensions: [
    'Keyboard support, so you can type sums with the number keys, Enter, Backspace and Escape.',
    'Add a **±** key that flips the sign of the number on the display, and a **%** key that divides it by 100.',
    'Highlight the operator that is waiting (for example a white outline on the orange × key).',
    'Keep a "tape" of the last five finished sums under the calculator, saved with `localStorage` so it survives a refresh.',
    'Memory keys: **M+** adds the display to a stored memory value, **MR** recalls it and **MC** clears it.'
  ],
  quiz: [
    {
      q: 'Our calculator works left to right. What does it show after pressing `2 + 3 × 4 =`?',
      options: ['14', '20', '24', '9'],
      answer: 1,
      hint: 'When × is pressed, the waiting sum is worked out first.',
      explain: 'At ×, it chains `2 + 3 = 5`. Then `=` works out `5 × 4 = 20`. A BIDMAS calculator would show 14, but simple pocket calculators work left to right.'
    },
    {
      q: '`currentInput` is `"12"` and the user presses the 3 key (no operator waiting). What is `currentInput` now?',
      options: ['15', '"3"', '36', '"123"'],
      answer: 3,
      hint: 'What does `+` do with two pieces of text?',
      explain: 'Both are strings, so `"12" + "3"` joins them into `"123"` — exactly how typing should work.'
    },
    {
      q: 'In the solution, what does `calculate(8, 0, "/")` return?',
      options: ['null', 'Infinity', '0', 'It crashes the page'],
      answer: 0,
      hint: 'Look at the `if` inside the `"/"` case.',
      explain: 'The `if (second === 0)` check returns `null`, which the caller uses to show *Can\'t divide by 0* instead of `Infinity`.'
    },
    {
      q: 'For `<button class="key key-op" data-op="*">×</button>`, what is `button.dataset.op`?',
      options: ['"×"', '"key-op"', '"*"', 'undefined'],
      answer: 2,
      hint: '`dataset.op` reads the attribute called `data-op`.',
      explain: '`dataset` gives you every `data-` attribute. `data-op="*"` becomes `dataset.op`, which is `"*"`. The text on the button (×) is separate.'
    },
    {
      q: 'Why does the `switch` in `calculate()` not need any `break` statements?',
      options: [
        'Because switch statements never need break',
        'Because each case uses return, which leaves the function straight away',
        'Because there is a default case at the end',
        'Because the cases are in alphabetical order'
      ],
      answer: 1,
      hint: 'What happens to a function the moment it reaches `return`?',
      explain: '`return` ends the whole function immediately, so later cases can never run. If a case only *stored* a result, you would need `break` to stop it falling through.'
    }
  ],
  flashcards: [
    { front: 'Why keep the typed number as a string?', back: 'So digits join (`"12" + "3"` → `"123"`), half-typed decimals like `"5."` survive, and `slice(0, -1)` can delete.' },
    { front: 'What does `button.dataset.op` read?', back: 'The value of the button\'s `data-op` attribute in the HTML.' },
    { front: 'How do you tidy `0.30000000000000004`?', back: '`parseFloat(value.toFixed(10))` → 0.3' }
  ],
  summary: [
    'A calculator\'s **state** is four variables: the typed text, the first number, the waiting operator and a "start new number" flag.',
    'Keep typed numbers as **text**; convert with `Number()` only when doing maths.',
    'A `switch` with `return` in each case does the maths safely — no `eval()` — and `null` signals an impossible sum like ÷ 0.',
    '**Chaining** works by calculating the waiting sum the moment a new operator is pressed (left to right).',
    '`querySelectorAll` + `forEach` + `data-` attributes let one small loop wire up a whole grid of buttons.',
    'Testing edge cases (`007`, `1..5`, ÷ 0, = twice) is what turns a demo into a reliable app.'
  ]
});
