JSA.project({
  id: 'l10-4',
  title: 'Number Guessing Game',
  emoji: '🔮',
  difficulty: 'Intermediate',
  story: 'The Mystic Number Machine has picked a secret number from 1 to 100 and it will not tell anyone — not even its programmer! Players get clues after every guess: *too high* or *too low*. Your mission: build the machine so it gives fair clues, counts every attempt, remembers past guesses, refuses silly input, and lets the player go again after a win.',
  objective: 'Build a complete guessing game: a random secret number from 1 to 100, a text box with a **Guess** button that also works with the **Enter** key, too-high / too-low hints, an attempts counter, a colour-coded list of previous guesses, a win message and a **Play again** button. Bad input (empty, letters, decimals, out of range, repeats) gets a friendly message and does not cost an attempt. It practises `Math.random()`, validation, arrays, creating elements, keyboard events and resetting a game\'s state.',
  concepts: [
    'Math.random() and Math.floor()',
    'input validation',
    'Number() and Number.isInteger()',
    'arrays: push() and includes()',
    'creating elements with createElement()',
    'keydown events and event.key',
    'functions that return a message',
    'resetting state for a new game',
    'template literals'
  ],
  requirements: [
    'When the game starts, it picks a secret whole number from **1 to 100** (both included).',
    'The player types a guess and presses the **Guess** button **or** the **Enter** key.',
    'After each guess the game says whether it was **too high** or **too low**.',
    'An **attempts** counter goes up by 1 for every valid guess.',
    'A list shows all previous guesses, coloured red for too high and blue for too low.',
    'Empty input, non-numbers, decimals, numbers outside 1–100 and repeated guesses show a helpful message and do **not** count as attempts.',
    'A correct guess shows a win message with the number of attempts, locks the input and shows a **Play again** button.',
    '**Play again** picks a new secret number and resets everything.'
  ],
  steps: [
    {
      title: 'Plan the game and set the range',
      text: 'Before coding, say the game loop out loud: *pick a secret → player guesses → check the guess → give a clue → repeat until correct → offer a new game.*\n\nRead the starter HTML: there is a text box (`guess-input`), a **Guess** button, a `message` paragraph, an `attempts` number, an empty list (`guess-list`) and a hidden **Play again** button. The box is `type="text"` on purpose — players can type *anything*, so our code must check it.\n\n**TODO 1:** store the range in constants, so changing the game to 1–500 later is a one-line job.',
      code: `const MIN = 1;
const MAX = 100;`
    },
    {
      title: 'Grab the elements',
      text: '**TODO 2.** One variable for each element JavaScript needs to read or change.',
      code: `const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-button");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const guessList = document.getElementById("guess-list");
const playAgainButton = document.getElementById("play-again");`
    },
    {
      title: 'Create the game state',
      text: '**TODO 3.** The game must remember four things: the secret number, how many attempts so far, an **array** of all the guesses, and whether the game is over. They get their real starting values in `startGame()`, which also runs again for every new game.',
      code: `let secretNumber = 0;
let attempts = 0;
let guesses = [];
let gameOver = false;`
    },
    {
      title: 'Pick a random whole number',
      text: '**TODO 4.** `Math.random()` gives a decimal from 0 up to (but **never** reaching) 1, like `0.4271`. To turn it into a whole number from `min` to `max`:\n- multiply by how many numbers there are: `max - min + 1` (that is 100 for 1–100) → 0 up to 99.999…\n- `Math.floor()` chops off the decimals → 0 to 99\n- add `min` → **1 to 100**\n\nEvery number has exactly the same chance. (`Math.round()` would be unfair — see the common mistakes.)',
      code: `function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}`
    },
    {
      title: 'Show coloured messages',
      text: '**TODO 5.** All messages go through one function. The second argument is a **type** — `"info"`, `"warning"`, `"high"`, `"low"` or `"win"` — and the CSS has a colour style for each. Setting `className` replaces *all* the element\'s classes at once, so the old colour is removed automatically.',
      code: `function showMessage(text, type) {
  message.textContent = text;
  message.className = \`message \${type}\`;
}`
    },
    {
      title: 'Draw the attempts and the guess list',
      text: '**TODO 6.** `updateStats()` redraws the attempts counter and rebuilds the list from the `guesses` array: empty the list, then create one `<li>` "chip" per guess with `document.createElement("li")`, give it a colour class, and add it with `appendChild()`. Rebuilding from the array every time means the list can never get out of step with the state.',
      code: `function updateStats() {
  attemptsDisplay.textContent = attempts;
  guessList.innerHTML = "";

  guesses.forEach((guess) => {
    const chip = document.createElement("li");
    chip.textContent = guess;
    if (guess > secretNumber) {
      chip.classList.add("high");
    } else if (guess < secretNumber) {
      chip.classList.add("low");
    } else {
      chip.classList.add("correct");
    }
    guessList.appendChild(chip);
  });
}`
    },
    {
      title: 'Validate the guess',
      text: '**TODO 7.** **Validation** means checking input *before* using it. `validateGuess()` returns a message describing the first problem it finds — or an empty string `""` if the guess is fine. It checks, in order:\n- Is the box empty? (`trim()` removes spaces, so `"   "` counts as empty.)\n- Is it a whole number? `Number("abc")` is `NaN` and `Number("4.5")` is 4.5. **`Number.isInteger()`** is `true` only for whole numbers, so it catches both.\n- Is it inside the range?\n- Has it been guessed before? `guesses.includes(number)` checks the array.',
      code: `function validateGuess(text) {
  if (text.trim() === "") {
    return "Type a number first! ✏️";
  }
  const number = Number(text);
  if (!Number.isInteger(number)) {
    return \`"\${text.trim()}" is not a whole number. Try something like 42.\`;
  }
  if (number < MIN || number > MAX) {
    return \`\${number} is outside the range. Pick from \${MIN} to \${MAX}.\`;
  }
  if (guesses.includes(number)) {
    return \`You already tried \${number}! Check the coloured list for a clue.\`;
  }
  return "";
}`
    },
    {
      title: 'Check the guess',
      text: '**TODO 8.** This is the main move. Ignore it if the game is over. Validate first — a bad guess shows a warning and `return`s early, so it never counts. Otherwise: count the attempt, add the guess to the array, redraw the stats, and then either win or give a clue.\n\nAt the end, `focus()` puts the cursor back in the box and `select()` highlights the old guess, so the player can type the next one straight over it.',
      code: `function checkGuess() {
  if (gameOver) {
    return;
  }

  const problem = validateGuess(guessInput.value);
  if (problem !== "") {
    showMessage(problem, "warning");
    guessInput.focus();
    guessInput.select();
    return;
  }

  const guess = Number(guessInput.value);
  attempts++;
  guesses.push(guess);
  updateStats();

  if (guess === secretNumber) {
    winGame();
    return;
  }

  if (guess > secretNumber) {
    showMessage(\`📉 \${guess} is too high! Try a smaller number.\`, "high");
  } else {
    showMessage(\`📈 \${guess} is too low! Try a bigger number.\`, "low");
  }

  guessInput.focus();
  guessInput.select();
}`
    },
    {
      title: 'Win, then start again',
      text: '**TODO 9.** `winGame()` sets `gameOver`, shows the win message (with *guess* or *guesses* — getting the grammar right is a nice touch), disables the input and button, and reveals the Play again button by setting `hidden` to `false`.\n\n`startGame()` resets **every** piece of state and the page. Writing it as a function means the same code sets up the first game *and* every rematch.',
      code: `function winGame() {
  gameOver = true;
  let guessWord = "guesses";
  if (attempts === 1) {
    guessWord = "guess";
  }
  showMessage(\`🎉 Correct! The number was \${secretNumber}. You got it in \${attempts} \${guessWord}!\`, "win");
  guessInput.disabled = true;
  guessButton.disabled = true;
  playAgainButton.hidden = false;
}

function startGame() {
  secretNumber = randomNumber(MIN, MAX);
  attempts = 0;
  guesses = [];
  gameOver = false;

  guessInput.value = "";
  guessInput.disabled = false;
  guessButton.disabled = false;
  playAgainButton.hidden = true;

  showMessage(\`I'm thinking of a number from \${MIN} to \${MAX}... 🤔\`, "info");
  updateStats();
}`
    },
    {
      title: 'Connect the button, the Enter key and Play again',
      text: '**TODO 10.** The Guess button uses a normal click listener. For the Enter key, listen for **`keydown`** on the input: the browser hands your function an **event object**, and `event.key` tells you which key it was (`"Enter"`, `"a"`, `"7"`…). Play again starts a new game and puts the cursor in the box. Finally, call `startGame()` once.\n\n**Testing tip:** while testing, add `console.log(secretNumber);` at the end of `startGame()` so you can check the clues are right. **Remove it** when you finish — no cheating!\n\n**Test checklist:** empty box · `abc` · `4.5` · `0` · `101` · the same number twice · a too-high and a too-low guess · Enter key · the win · Play again.',
      code: `guessButton.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkGuess();
  }
});

playAgainButton.addEventListener("click", () => {
  startGame();
  guessInput.focus();
});

startGame();`
    }
  ],
  starter: {
    html: `<main class="game">
  <h1>🔮 Mystic Number</h1>
  <p class="intro">I have picked a secret number from <strong>1</strong> to <strong>100</strong>. Can you find it?</p>

  <div class="guess-row">
    <input id="guess-input" type="text" inputmode="numeric" autocomplete="off" placeholder="Your guess" aria-label="Your guess">
    <button id="guess-button" class="btn">Guess</button>
  </div>

  <p id="message" class="message info">Loading the machine…</p>

  <p class="attempts">Attempts: <span id="attempts">0</span></p>

  <h2>Previous guesses</h2>
  <p class="legend"><span class="dot high"></span> too high <span class="dot low"></span> too low</p>
  <ul id="guess-list" class="guess-list"></ul>

  <button id="play-again" class="btn btn-again" hidden>🔄 Play again</button>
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
  background: radial-gradient(circle at top left, #7c3aed, #312e81 60%, #1e1b4b);
  color: #1f2937;
}

.game {
  width: 100%;
  max-width: 440px;
  padding: 28px 24px;
  text-align: center;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
}

h1 {
  margin: 0 0 6px;
  font-size: 1.8rem;
  color: #5b21b6;
}

h2 {
  margin: 22px 0 4px;
  font-size: 1rem;
  color: #4b5563;
}

.intro {
  margin: 0 0 18px;
  color: #4b5563;
}

.guess-row {
  display: flex;
  gap: 10px;
}

#guess-input {
  flex: 1;
  min-width: 0;
  padding: 12px 14px;
  font-size: 1.3rem;
  text-align: center;
  border: 3px solid #ddd6fe;
  border-radius: 14px;
  outline: none;
}

#guess-input:focus {
  border-color: #8b5cf6;
}

#guess-input:disabled {
  background: #f3f4f6;
}

.btn {
  padding: 12px 22px;
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
  background: #7c3aed;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
}

.btn:hover {
  background: #6d28d9;
}

.btn:active {
  transform: scale(0.96);
}

.btn:disabled {
  background: #c4b5fd;
  cursor: not-allowed;
}

.message {
  min-height: 3em;
  margin: 16px 0 6px;
  padding: 10px 12px;
  font-weight: 600;
  border-radius: 12px;
}

.message.info {
  background: #ede9fe;
  color: #5b21b6;
}

.message.warning {
  background: #fef3c7;
  color: #92400e;
}

.message.high {
  background: #fee2e2;
  color: #b91c1c;
}

.message.low {
  background: #dbeafe;
  color: #1d4ed8;
}

.message.win {
  background: #dcfce7;
  color: #15803d;
  font-size: 1.1rem;
}

.attempts {
  margin: 8px 0 0;
  font-size: 1.1rem;
}

#attempts {
  font-weight: 800;
  color: #7c3aed;
}

.legend {
  margin: 0 0 10px;
  font-size: 0.85rem;
  color: #6b7280;
}

.dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  margin: 0 2px 0 8px;
  vertical-align: middle;
  border-radius: 50%;
}

.dot.high {
  background: #ef4444;
}

.dot.low {
  background: #3b82f6;
}

.guess-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.guess-list li {
  min-width: 46px;
  padding: 8px 10px;
  font-weight: 700;
  color: #ffffff;
  border-radius: 999px;
}

.guess-list li.high {
  background: #ef4444;
}

.guess-list li.low {
  background: #3b82f6;
}

.guess-list li.correct {
  background: #22c55e;
}

.btn-again {
  width: 100%;
  margin-top: 20px;
  background: #16a34a;
}

.btn-again:hover {
  background: #15803d;
}

.btn-again[hidden] {
  display: none;
}`,
    js: `// ===== 🔮 Mystic Number =====
// Follow the numbered steps in the project instructions.

// TODO 1: Make constants MIN (1) and MAX (100).


// TODO 2: Grab the elements: guess-input, guess-button, message,
//   attempts, guess-list and play-again.


// TODO 3: Create the state: secretNumber, attempts, guesses (an array)
//   and gameOver.


// TODO 4: Return a random whole number from min to max (both included).
function randomNumber(min, max) {

}

// TODO 5: Show text in the message box and set its class to
//   "message " + type (type is "info", "warning", "high", "low" or "win").
function showMessage(text, type) {

}

// TODO 6: Show the attempts and rebuild the coloured guess list.
function updateStats() {

}

// TODO 7: Return a problem message, or "" if the guess is OK.
//   Check: empty? whole number? inside the range? guessed before?
function validateGuess(text) {

}

// TODO 8: Validate, count the attempt, store the guess, then win or give a clue.
function checkGuess() {

}

// TODO 9: Finish the game / reset everything for a new game.
function winGame() {

}

function startGame() {

}

// TODO 10: Connect the Guess button, the Enter key (keydown) and Play again.
//   Then call startGame() once.
`
  },
  hints: [
    'Build the "happy path" first: pick a number, read a guess, say too high / too low / correct. Add validation and the list afterwards.',
    'Add `console.log(secretNumber);` while testing so you know the answer — and delete it when you are finished.',
    'The input\'s `.value` is always text. Use `Number()` before comparing it with `secretNumber`, or `"50" === 50` will be `false` and nobody can ever win!',
    '`Number.isInteger(x)` is `false` for `NaN` *and* for decimals, so one check handles both "abc" and "4.5".',
    'If a bad guess still counts as an attempt, check that your validation `return`s **before** `attempts++`.',
    'For the Enter key: `guessInput.addEventListener("keydown", (event) => { ... })` and check `event.key === "Enter"`.',
    'If Play again leaves old chips on screen, make sure `startGame()` empties the `guesses` array **and** calls `updateStats()`.'
  ],
  solution: {
    html: `<main class="game">
  <h1>🔮 Mystic Number</h1>
  <p class="intro">I have picked a secret number from <strong>1</strong> to <strong>100</strong>. Can you find it?</p>

  <div class="guess-row">
    <input id="guess-input" type="text" inputmode="numeric" autocomplete="off" placeholder="Your guess" aria-label="Your guess">
    <button id="guess-button" class="btn">Guess</button>
  </div>

  <p id="message" class="message info">Loading the machine…</p>

  <p class="attempts">Attempts: <span id="attempts">0</span></p>

  <h2>Previous guesses</h2>
  <p class="legend"><span class="dot high"></span> too high <span class="dot low"></span> too low</p>
  <ul id="guess-list" class="guess-list"></ul>

  <button id="play-again" class="btn btn-again" hidden>🔄 Play again</button>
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
  background: radial-gradient(circle at top left, #7c3aed, #312e81 60%, #1e1b4b);
  color: #1f2937;
}

.game {
  width: 100%;
  max-width: 440px;
  padding: 28px 24px;
  text-align: center;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
}

h1 {
  margin: 0 0 6px;
  font-size: 1.8rem;
  color: #5b21b6;
}

h2 {
  margin: 22px 0 4px;
  font-size: 1rem;
  color: #4b5563;
}

.intro {
  margin: 0 0 18px;
  color: #4b5563;
}

.guess-row {
  display: flex;
  gap: 10px;
}

#guess-input {
  flex: 1;
  min-width: 0;
  padding: 12px 14px;
  font-size: 1.3rem;
  text-align: center;
  border: 3px solid #ddd6fe;
  border-radius: 14px;
  outline: none;
}

#guess-input:focus {
  border-color: #8b5cf6;
}

#guess-input:disabled {
  background: #f3f4f6;
}

.btn {
  padding: 12px 22px;
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
  background: #7c3aed;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
}

.btn:hover {
  background: #6d28d9;
}

.btn:active {
  transform: scale(0.96);
}

.btn:disabled {
  background: #c4b5fd;
  cursor: not-allowed;
}

.message {
  min-height: 3em;
  margin: 16px 0 6px;
  padding: 10px 12px;
  font-weight: 600;
  border-radius: 12px;
}

.message.info {
  background: #ede9fe;
  color: #5b21b6;
}

.message.warning {
  background: #fef3c7;
  color: #92400e;
}

.message.high {
  background: #fee2e2;
  color: #b91c1c;
}

.message.low {
  background: #dbeafe;
  color: #1d4ed8;
}

.message.win {
  background: #dcfce7;
  color: #15803d;
  font-size: 1.1rem;
}

.attempts {
  margin: 8px 0 0;
  font-size: 1.1rem;
}

#attempts {
  font-weight: 800;
  color: #7c3aed;
}

.legend {
  margin: 0 0 10px;
  font-size: 0.85rem;
  color: #6b7280;
}

.dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  margin: 0 2px 0 8px;
  vertical-align: middle;
  border-radius: 50%;
}

.dot.high {
  background: #ef4444;
}

.dot.low {
  background: #3b82f6;
}

.guess-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.guess-list li {
  min-width: 46px;
  padding: 8px 10px;
  font-weight: 700;
  color: #ffffff;
  border-radius: 999px;
}

.guess-list li.high {
  background: #ef4444;
}

.guess-list li.low {
  background: #3b82f6;
}

.guess-list li.correct {
  background: #22c55e;
}

.btn-again {
  width: 100%;
  margin-top: 20px;
  background: #16a34a;
}

.btn-again:hover {
  background: #15803d;
}

.btn-again[hidden] {
  display: none;
}`,
    js: `// ===== 🔮 Mystic Number =====

// 1. Game settings
const MIN = 1;
const MAX = 100;

// 2. Grab the elements
const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-button");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const guessList = document.getElementById("guess-list");
const playAgainButton = document.getElementById("play-again");

// 3. State (startGame() gives these their real starting values)
let secretNumber = 0;
let attempts = 0;
let guesses = [];
let gameOver = false;

// 4. A random whole number from min to max (both included)
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 5. Show a message; the type picks its colour style in the CSS
function showMessage(text, type) {
  message.textContent = text;
  message.className = \`message \${type}\`;
}

// 6. Redraw the attempts counter and the coloured list of guesses
function updateStats() {
  attemptsDisplay.textContent = attempts;
  guessList.innerHTML = "";

  guesses.forEach((guess) => {
    const chip = document.createElement("li");
    chip.textContent = guess;
    if (guess > secretNumber) {
      chip.classList.add("high");
    } else if (guess < secretNumber) {
      chip.classList.add("low");
    } else {
      chip.classList.add("correct");
    }
    guessList.appendChild(chip);
  });
}

// 7. Check the typed text: return a problem message, or "" if it is fine
function validateGuess(text) {
  if (text.trim() === "") {
    return "Type a number first! ✏️";
  }
  const number = Number(text);
  if (!Number.isInteger(number)) {
    return \`"\${text.trim()}" is not a whole number. Try something like 42.\`;
  }
  if (number < MIN || number > MAX) {
    return \`\${number} is outside the range. Pick from \${MIN} to \${MAX}.\`;
  }
  if (guesses.includes(number)) {
    return \`You already tried \${number}! Check the coloured list for a clue.\`;
  }
  return "";
}

// 8. The main move: check one guess
function checkGuess() {
  if (gameOver) {
    return;
  }

  const problem = validateGuess(guessInput.value);
  if (problem !== "") {
    showMessage(problem, "warning");
    guessInput.focus();
    guessInput.select();
    return; // a bad guess does not cost an attempt
  }

  const guess = Number(guessInput.value);
  attempts++;
  guesses.push(guess);
  updateStats();

  if (guess === secretNumber) {
    winGame();
    return;
  }

  if (guess > secretNumber) {
    showMessage(\`📉 \${guess} is too high! Try a smaller number.\`, "high");
  } else {
    showMessage(\`📈 \${guess} is too low! Try a bigger number.\`, "low");
  }

  guessInput.focus();
  guessInput.select(); // highlight the old guess so the next one types over it
}

// 9. Winning, and setting up a fresh game
function winGame() {
  gameOver = true;
  let guessWord = "guesses";
  if (attempts === 1) {
    guessWord = "guess";
  }
  showMessage(\`🎉 Correct! The number was \${secretNumber}. You got it in \${attempts} \${guessWord}!\`, "win");
  guessInput.disabled = true;
  guessButton.disabled = true;
  playAgainButton.hidden = false;
}

function startGame() {
  secretNumber = randomNumber(MIN, MAX);
  attempts = 0;
  guesses = [];
  gameOver = false;

  guessInput.value = "";
  guessInput.disabled = false;
  guessButton.disabled = false;
  playAgainButton.hidden = true;

  showMessage(\`I'm thinking of a number from \${MIN} to \${MAX}... 🤔\`, "info");
  updateStats();
}

// 10. Events: the button, the Enter key and Play again
guessButton.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkGuess();
  }
});

playAgainButton.addEventListener("click", () => {
  startGame();
  guessInput.focus();
});

startGame();`,
    output: 'A white card on a deep purple background: *I\'m thinking of a number from 1 to 100... 🤔*. Guessing **50** might show a red *📉 50 is too high! Try a smaller number.*, with a red **50** chip in the list and **Attempts: 1**. Typing `abc`, `4.5`, `150` or `50` again shows a yellow warning and the attempts stay the same. A correct guess turns the message green — *🎉 Correct! The number was 37. You got it in 6 guesses!* — greys out the input and shows a green **🔄 Play again** button that starts a fresh game.'
  },
  explanation: [
    {
      title: 'The game loop and its state',
      text: 'The game remembers four things: `secretNumber`, `attempts`, the `guesses` array and `gameOver`. Every guess runs the same loop: **validate → update the state → redraw → give a clue**. `startGame()` puts every piece of state back to the beginning, so the very first game and every *Play again* use exactly the same code — no chance of forgetting to reset something in one place.',
      code: `function startGame() {
  secretNumber = randomNumber(MIN, MAX);
  attempts = 0;
  guesses = [];
  gameOver = false;
  // ...reset the page too
}`
    },
    {
      title: 'Turning Math.random() into 1–100',
      text: 'Follow one random value through the formula. Say `Math.random()` gives **0.4271**:\n- `0.4271 * 100` = 42.71\n- `Math.floor(42.71)` = 42\n- `42 + 1` = **43**\n\nThe smallest possible result: 0 → 0 → 0 + 1 = **1**. The largest: 0.9999… × 100 = 99.99… → 99 → **100**. Every whole number from 1 to 100 gets an equal-sized slice of the possibilities.',
      code: `function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}`
    },
    {
      title: 'Validation: never trust what people type',
      text: '`validateGuess()` checks the problems one at a time and **returns as soon as it finds one**, so only the first problem is reported. Returning a message (instead of `true`/`false`) means the function both *detects* and *explains* the problem. `checkGuess()` then only needs one `if`: if the message is not empty, show it and stop. Because this happens before `attempts++`, typos never cost the player an attempt.',
      code: `console.log(Number("abc"));                  // NaN
console.log(Number.isInteger(Number("abc")));  // false
console.log(Number.isInteger(Number("4.5")));  // false
console.log(Number.isInteger(Number(" 42 "))); // true`
    },
    {
      title: 'Building the list from the array',
      text: '`guesses` is the single source of truth. `updateStats()` wipes the list with `innerHTML = ""` and builds it again: one `<li>` per guess, coloured by comparing it with the secret. This "throw away and redraw" approach is simple and reliable — the list can never show a guess that is not in the array.',
      code: `const chip = document.createElement("li");
chip.textContent = guess;
chip.classList.add("high");
guessList.appendChild(chip);`
    },
    {
      title: 'Listening for the Enter key',
      text: 'A `keydown` listener runs every time a key is pressed while the input has focus. The browser passes in an **event object** full of details; `event.key` is the name of the key. We only react to `"Enter"` and call the *same* `checkGuess()` function as the button, so there is one set of game rules, not two copies.',
      code: `guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkGuess();
  }
});`
    },
    {
      title: 'Locking and unlocking the game',
      text: 'When the player wins, `gameOver` becomes `true` and the input and button are `disabled`, so nothing more can be guessed. The `hidden` property shows and hides the Play again button (`hidden = false` shows it). `checkGuess()` also starts with `if (gameOver) { return; }` — a **guard** that protects the game even if a click sneaks through.',
      code: `guessInput.disabled = true;
guessButton.disabled = true;
playAgainButton.hidden = false;`
    }
  ],
  mistakes: [
    {
      title: 'Comparing text with a number',
      wrong: `const guess = guessInput.value;
if (guess === secretNumber) {
  winGame();
}`,
      right: `const guess = Number(guessInput.value);
if (guess === secretNumber) {
  winGame();
}`,
      why: '`guessInput.value` is text like `"43"`, and `===` checks the type too, so `"43" === 43` is `false`. Without `Number()` the player can never win (and `>` / `<` may behave strangely).'
    },
    {
      title: 'Using Math.round() for random numbers',
      wrong: `secretNumber = Math.round(Math.random() * 100);`,
      right: `secretNumber = Math.floor(Math.random() * 100) + 1;`,
      why: '`Math.round` can give **0** (which is outside the range), and 0 and 100 only get *half* the chance of the other numbers, because only half a slice rounds to them. `Math.floor(...) + 1` gives 1–100, all with equal chances.'
    },
    {
      title: 'Counting the attempt before validating',
      wrong: `attempts++;
const problem = validateGuess(guessInput.value);
if (problem !== "") {
  showMessage(problem, "warning");
  return;
}`,
      right: `const problem = validateGuess(guessInput.value);
if (problem !== "") {
  showMessage(problem, "warning");
  return;
}
attempts++;`,
      why: 'Order matters! If `attempts++` comes first, an empty box or a typo costs the player an attempt. Validate first; only count a guess once you know it is valid.'
    },
    {
      title: 'Forgetting to reset everything for a new game',
      wrong: `function startGame() {
  secretNumber = randomNumber(MIN, MAX);
  attempts = 0;
}`,
      right: `function startGame() {
  secretNumber = randomNumber(MIN, MAX);
  attempts = 0;
  guesses = [];
  gameOver = false;
  guessInput.disabled = false;
  guessButton.disabled = false;
  playAgainButton.hidden = true;
  updateStats();
}`,
      why: 'Every piece of state and every changed element must be reset. Otherwise old guesses block new ones ("You already tried 50!"), the input stays disabled, or `gameOver` stays `true` so nothing works.'
    }
  ],
  teacher: {
    overview: 'A real game with a complete loop, so the big ideas are **randomness**, **validation** and **resetting state**. The "aha" moments: (1) `Math.random()` is just a decimal, and a short formula turns it into any range; (2) user input must be checked before it is trusted — and the *order* of checks matters; (3) a `startGame()` function that resets everything makes Play again trivial. It is one of the eight final projects, so the aim is that students can eventually rebuild it from a blank page.',
    script: [
      'Unplugged warm-up (5 min): you think of a number from 1 to 100 and they guess; you only say "higher" or "lower". Then swap. Ask: "What is the smartest first guess?" (50 — it halves the possibilities.) Count how many guesses the best strategy needs. (At most 7.)',
      'Ask: "What did the person thinking of the number have to remember?" Write the state on the board: secret number, attempts, guesses so far, game over?',
      'Console experiment: run `Math.random()` five times. Then build the formula step by step in the console: `* 100`, then `Math.floor`, then `+ 1`. Ask: "What is the smallest and biggest possible answer?"',
      'Build TODO 1–6 together. Test `updateStats()` by temporarily setting `guesses = [10, 90, 50]` and `secretNumber = 50` to see the coloured chips.',
      'Build the happy path of `checkGuess()` without validation. Play a round with `console.log(secretNumber)` switched on. Then type `abc` and `150` — "What should a good game do here?"',
      'Write `validateGuess()` together. Let *them* decide the order of the checks and the wording of the friendly messages.',
      'Add winning, Play again and the Enter key. Then do a tester round: one student plays, the other tries to break it using the step 10 checklist. Swap.',
      'Mini code review: "Find the line that stops a bad guess counting as an attempt." "What would break if `startGame()` did not reset `guesses`?"'
    ],
    questionsToAsk: [
      'What are the smallest and largest numbers `Math.floor(Math.random() * 100) + 1` can give? (1 and 100)',
      'Why do we validate **before** `attempts++`? (So bad input does not cost an attempt.)',
      'Why is `"43" === 43` false, and how do we fix it? (Different types — text vs number; use `Number()`.)',
      'Why does `checkGuess()` start with `if (gameOver) return;`? (A guard so no guesses are counted after the game ends.)',
      'What is the best possible strategy, and how many guesses does it need at most for 1–100? (Always guess the middle of what is left; 7 guesses.)'
    ],
    watchFor: [
      'Comparing the raw input text with the secret number — the "I typed the right number but did not win" bug.',
      'Using `Math.round` or forgetting the `+ 1` in the random formula.',
      'Leaving `console.log(secretNumber)` in the finished game.',
      'A Play again button that resets the number but not the list, the attempts or the disabled input.'
    ],
    explorerTips: 'Start with the explorer milestone (no validation, no list). Play the guessing game in person a few times first so the logic is familiar before coding. Write the three outcomes (too high / too low / correct) on cards and have them sort example guesses into piles. Add validation checks one at a time, each tested with a "silly input" they invent.',
    challengerTips: 'Ask for the difficulty levels and best-score extensions. Then pose: "Can you write a function that plays the game *by itself* using the halving strategy, and count its guesses?" Discuss why 7 guesses is always enough for 100 numbers (2 to the power of 7 is 128). Ask them to review the solution and suggest one improvement.'
  },
  explorer: {
    note: '**Milestone version:** pick the secret number, read the guess with `Number()`, and show *too high*, *too low* or *correct* when the Guess button is clicked, plus an attempts counter. Skip validation, the guess list and Play again at first — refresh the page to play again. Then add the checks for an empty box and out-of-range numbers, then the list, then Play again.'
  },
  challenger: {
    note: '**Extra feature:** difficulty levels and a best score. Add a menu with *Easy (1–20)*, *Normal (1–100)* and *Hard (1–500, only 9 attempts)* — change `MIN`/`MAX` into `let` variables set by `startGame()`, and end the game with a "You ran out of attempts" message on Hard. Save the best (lowest) number of attempts for each level in `localStorage` and show it under the title.'
  },
  extensions: [
    'Show the "possible range" shrinking as you play: *The number is between 51 and 100.*',
    'Add difficulty levels with different ranges and a maximum number of attempts.',
    'Save a best score (fewest attempts) with `localStorage` and celebrate when it is beaten.',
    'Give "hot or cold" clues: *🔥 very close!* when the guess is within 5, *🧊 freezing* when it is more than 30 away.',
    'Add a little shake animation to the input when a guess is too high or too low (add a CSS class, then remove it after the animation with `setTimeout`).'
  ],
  quiz: [
    {
      q: 'What is the **largest** number this line can ever produce?',
      code: 'Math.floor(Math.random() * 100) + 1',
      options: ['99', '101', '100', '1'],
      answer: 2,
      hint: '`Math.random()` gets very close to 1 but never reaches it.',
      explain: 'The biggest `Math.random()` value is about 0.9999, so `* 100` gives 99.99…, `Math.floor` makes 99, and `+ 1` gives **100**.'
    },
    {
      q: 'The player types `43` and the secret is 43, but the game says "too low". Which bug is most likely?',
      options: [
        'The secret number was not saved',
        'The guess was not converted with Number(), so text is being compared with a number',
        'The Enter key listener is missing',
        'The attempts counter starts at 0'
      ],
      answer: 1,
      hint: 'What type is `guessInput.value`?',
      explain: 'Input values are text. `"43" === 43` is `false`, so the win check fails. Use `Number(guessInput.value)`.'
    },
    {
      q: 'Which of these is `true`?',
      options: ['Number.isInteger(Number("4.5"))', 'Number.isInteger(Number("abc"))', 'Number.isInteger(Number("12abc"))', 'Number.isInteger(Number("7"))'],
      answer: 3,
      hint: 'Which one turns into a whole number?',
      explain: '`Number("7")` is 7, a whole number. `"4.5"` is a decimal, and `"abc"` and `"12abc"` both become `NaN` (not a number). Careful: `Number("")` is 0, which *is* a whole number — that is why the solution checks for an empty box **separately**, before this test.'
    },
    {
      q: 'In the keydown listener, what does `event.key` hold when the player presses Enter?',
      options: ['"Enter"', '13', '"keydown"', 'true'],
      answer: 0,
      hint: 'It is the *name* of the key that was pressed.',
      explain: '`event.key` is a string naming the key: `"Enter"`, `"a"`, `"7"`, `"ArrowUp"` and so on.'
    },
    {
      q: 'Why does `checkGuess()` call `validateGuess()` **before** `attempts++`?',
      options: [
        'Because functions must always be called first',
        'So that typing mistakes do not cost the player an attempt',
        'So that the secret number changes',
        'It does not matter which comes first'
      ],
      answer: 1,
      hint: 'What happens to the attempts counter if the input is empty?',
      explain: 'If the guess is invalid, `checkGuess()` shows a warning and `return`s before reaching `attempts++`, so only real guesses are counted.'
    }
  ],
  flashcards: [
    { front: 'Random whole number from min to max?', back: '`Math.floor(Math.random() * (max - min + 1)) + min`' },
    { front: 'What is input validation?', back: 'Checking what the user typed *before* using it, and giving a helpful message if it is wrong.' },
    { front: 'How do you react to the Enter key in an input?', back: 'Add a `keydown` listener and check `event.key === "Enter"`.' }
  ],
  summary: [
    '`Math.floor(Math.random() * (max - min + 1)) + min` gives a fair random whole number in a range.',
    'Validate input first and return early — bad input gets a friendly message and never counts.',
    'Input values are text: convert with `Number()` and check with `Number.isInteger()`.',
    'Keep guesses in an array and rebuild the list from it with `createElement()` and `appendChild()`.',
    'One `startGame()` function that resets **all** the state makes the first game and every rematch work the same way.',
    'A `keydown` listener with `event.key === "Enter"` lets the keyboard reuse the same `checkGuess()` function.'
  ]
});
