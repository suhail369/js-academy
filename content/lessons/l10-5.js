JSA.project({
  id: 'l10-5',
  title: 'Rock Paper Scissors',
  emoji: '✌️',
  difficulty: 'Intermediate',
  story: 'Leo and Mei have played so much Rock Paper Scissors at break time that they have run out of people to beat. Time to build them an opponent that never gets tired: the computer! Your game needs big emoji buttons, a fair computer player, a scoreboard, a history of every round, and a proper **first-to-5** match with a champion at the end.',
  objective: 'Build a Rock Paper Scissors game against the computer: three emoji buttons, a random computer choice, win/lose/draw logic powered by a neat **"what beats what" object**, a live scoreboard, a round-by-round history list, a match winner when someone reaches 5 points, and a button to start a new match. It practises objects as lookup tables, random choices from an array, `data-` attributes, creating elements, and ending and resetting a game.',
  concepts: [
    'objects as lookup tables',
    'arrays and random indexes',
    'functions that return a result',
    'if / else if / else',
    'querySelectorAll() and forEach()',
    'data- attributes and dataset',
    'createElement() and prepend()',
    'disabling buttons',
    'template literals'
  ],
  requirements: [
    'Three buttons — ✊ Rock, ✋ Paper, ✌️ Scissors — let the player choose.',
    'Each time, the computer picks rock, paper or scissors at random, with equal chances.',
    'Both choices are shown as big emojis, with a message saying who won the round (or that it was a draw).',
    'The win/lose/draw decision uses an object that records what each choice beats.',
    'A scoreboard shows the player\'s and the computer\'s points. Draws give no points.',
    'A history list shows every round, newest at the top, coloured by result.',
    'The first to **5** points wins the match: a champion message appears and the choice buttons are switched off.',
    'A **New match** button resets the scores, history and buttons at any time.'
  ],
  steps: [
    {
      title: 'Write the rules as data',
      text: 'The rules of Rock Paper Scissors fit in one small object: **rock beats scissors, paper beats rock, scissors beat paper.** Each key is a choice and its value is the choice it beats. Storing rules as *data* (instead of lots of `if`s) makes the code shorter and easier to change.\n\n**TODO 1:** create the winning score, a list of the three choices, an emoji lookup and the `BEATS` object. The choice names are the same as the `data-choice` values on the buttons in the HTML.',
      code: `const WINNING_SCORE = 5;
const CHOICES = ["rock", "paper", "scissors"];
const EMOJIS = { rock: "✊", paper: "✋", scissors: "✌️" };
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };`
    },
    {
      title: 'Grab the elements',
      text: '**TODO 2.** You need the two scores, the two big emoji spots, the result message, the three choice buttons (use `querySelectorAll(".choice")`), the New match button and the history list.',
      code: `const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");
const playerPick = document.getElementById("player-pick");
const computerPick = document.getElementById("computer-pick");
const resultText = document.getElementById("result");
const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.getElementById("reset");
const historyList = document.getElementById("round-history");`
    },
    {
      title: 'Create the state',
      text: '**TODO 3.** What must the game remember? Both scores, the round number (for the history list) and whether the match is over.',
      code: `let playerScore = 0;
let computerScore = 0;
let round = 0;
let matchOver = false;`
    },
    {
      title: 'Build the brain: a computer choice and a referee',
      text: '**TODO 4.** `getComputerChoice()` picks a random **index** — `Math.floor(Math.random() * 3)` gives 0, 1 or 2 — and returns the choice at that position.\n\n`getResult()` is the referee. If both chose the same, it is a draw. Otherwise, look up what the player\'s choice beats: if that is the computer\'s choice, the player wins. If not, the computer must have won — there is no other possibility!',
      code: `function getComputerChoice() {
  const index = Math.floor(Math.random() * CHOICES.length);
  return CHOICES[index];
}

function getResult(player, computer) {
  if (player === computer) {
    return "draw";
  }
  if (BEATS[player] === computer) {
    return "win";
  }
  return "lose";
}`
    },
    {
      title: 'Show what happened this round',
      text: '**TODO 5.** A tiny helper, `capitalise()`, makes `"rock"` into `"Rock"` for nicer sentences: the first letter in capitals, joined to the rest with `slice(1)`.\n\n`showRound()` puts both emojis in the arena and writes a message that explains *why* — "Rock beats scissors" teaches the rules as you play. The result (`"win"`, `"lose"` or `"draw"`) is also used as a CSS class to colour the message.',
      code: `function capitalise(word) {
  return word[0].toUpperCase() + word.slice(1);
}

function showRound(player, computer, result) {
  playerPick.textContent = EMOJIS[player];
  computerPick.textContent = EMOJIS[computer];

  if (result === "win") {
    resultText.textContent = \`\${capitalise(player)} beats \${computer}. You win this round! 🎉\`;
  } else if (result === "lose") {
    resultText.textContent = \`\${capitalise(computer)} beats \${player}. The computer wins this round. 🤖\`;
  } else {
    resultText.textContent = \`You both chose \${player}. It's a draw! 🤝\`;
  }
  resultText.className = \`result \${result}\`;
}`
    },
    {
      title: 'Record the history',
      text: '**TODO 6.** Make a new `<li>` for each round with `createElement`, give it the result as a class (for its colour), and add it with **`prepend()`**. `appendChild()` adds to the *end* of a list, but `prepend()` adds to the *start* — so the newest round is always at the top where the player can see it.',
      code: `function addToHistory(player, computer, result) {
  const item = document.createElement("li");
  item.textContent = \`Round \${round}: \${EMOJIS[player]} vs \${EMOJIS[computer]} — \${capitalise(result)}\`;
  item.classList.add(result);
  historyList.prepend(item);
}`
    },
    {
      title: 'Update the scores and find a champion',
      text: '**TODO 7.** `updateScores()` copies both scores onto the page. `checkForMatchWinner()` checks if either score has reached `WINNING_SCORE`; if so, `endMatch()` shows the final message, sets `matchOver` and switches off all three choice buttons with a `forEach` loop.',
      code: `function updateScores() {
  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;
}

function endMatch(text, result) {
  matchOver = true;
  resultText.textContent = text;
  resultText.className = \`result \${result} final\`;
  choiceButtons.forEach((button) => {
    button.disabled = true;
  });
}

function checkForMatchWinner() {
  if (playerScore === WINNING_SCORE) {
    endMatch(\`🏆 You win the match \${playerScore}–\${computerScore}! Champion!\`, "win");
  } else if (computerScore === WINNING_SCORE) {
    endMatch(\`🤖 The computer wins the match \${computerScore}–\${playerScore}. Rematch?\`, "lose");
  }
}`
    },
    {
      title: 'Play a round',
      text: '**TODO 8.** `playRound()` is the conductor: it calls all the other functions in the right order. Start with a **guard** — if the match is over, do nothing. Then: computer chooses → referee decides → add a point → update the scoreboard → show the round → record it → check for a champion. Notice how short it is, because every job has its own function.',
      code: `function playRound(playerChoice) {
  if (matchOver) {
    return;
  }

  const computerChoice = getComputerChoice();
  const result = getResult(playerChoice, computerChoice);

  round++;
  if (result === "win") {
    playerScore++;
  } else if (result === "lose") {
    computerScore++;
  }

  updateScores();
  showRound(playerChoice, computerChoice, result);
  addToHistory(playerChoice, computerChoice, result);
  checkForMatchWinner();
}`
    },
    {
      title: 'Reset, connect the buttons and test',
      text: '**TODO 9.** `resetMatch()` puts every piece of state and every part of the page back to the start — and switches the buttons back on. Calling it once at the bottom also sets up the very first match.\n\nEach choice button sends its own `dataset.choice` (`"rock"`, `"paper"` or `"scissors"`) to `playRound()`.\n\n**Test it:** play until someone wins — do the buttons switch off? Does New match work in the middle of a match *and* after one? To test the referee quickly, try `getResult("rock", "scissors")` in the console for all nine combinations.',
      code: `function resetMatch() {
  playerScore = 0;
  computerScore = 0;
  round = 0;
  matchOver = false;

  updateScores();
  playerPick.textContent = "❔";
  computerPick.textContent = "❔";
  resultText.textContent = \`Choose your move! First to \${WINNING_SCORE} wins.\`;
  resultText.className = "result";
  historyList.innerHTML = "";
  choiceButtons.forEach((button) => {
    button.disabled = false;
  });
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});
resetButton.addEventListener("click", resetMatch);

resetMatch();`
    }
  ],
  starter: {
    html: `<main class="game">
  <h1>✊ ✋ ✌️</h1>
  <p class="intro">Rock Paper Scissors — first to <strong>5</strong> wins the match!</p>

  <div class="scoreboard">
    <div class="score-box">
      <p class="who">🧑 You</p>
      <p id="player-score" class="score">0</p>
    </div>
    <p class="vs">VS</p>
    <div class="score-box">
      <p class="who">🤖 Computer</p>
      <p id="computer-score" class="score">0</p>
    </div>
  </div>

  <div class="arena">
    <span id="player-pick" class="pick">❔</span>
    <span id="computer-pick" class="pick">❔</span>
  </div>

  <p id="result" class="result">Choose your move!</p>

  <div class="choices">
    <button class="choice" data-choice="rock">✊<span>Rock</span></button>
    <button class="choice" data-choice="paper">✋<span>Paper</span></button>
    <button class="choice" data-choice="scissors">✌️<span>Scissors</span></button>
  </div>

  <button id="reset" class="reset">🔄 New match</button>

  <h2>Round history</h2>
  <ul id="round-history" class="history"></ul>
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
  background: linear-gradient(135deg, #fbbf24, #f97316 50%, #ef4444);
  color: #1f2937;
}

.game {
  width: 100%;
  max-width: 460px;
  padding: 24px;
  text-align: center;
  background: #fffbeb;
  border-radius: 26px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.3);
}

h1 {
  margin: 0;
  font-size: 2.2rem;
}

h2 {
  margin: 22px 0 8px;
  font-size: 1rem;
  color: #6b7280;
}

.intro {
  margin: 4px 0 16px;
  color: #92400e;
}

.scoreboard {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.score-box {
  flex: 1;
  padding: 8px;
  background: #ffffff;
  border: 3px solid #fde68a;
  border-radius: 18px;
}

.who {
  margin: 0;
  font-weight: 600;
  color: #6b7280;
}

.score {
  margin: 0;
  font-size: 2.4rem;
  font-weight: 800;
  color: #ea580c;
}

.vs {
  font-weight: 800;
  color: #b45309;
}

.arena {
  display: flex;
  justify-content: space-around;
  margin: 16px 0 6px;
}

.pick {
  font-size: 4rem;
  line-height: 1.2;
}

.result {
  min-height: 3.2em;
  margin: 6px 0 14px;
  padding: 10px;
  font-weight: 700;
  border-radius: 14px;
  background: #fef3c7;
}

.result.win {
  background: #dcfce7;
  color: #15803d;
}

.result.lose {
  background: #fee2e2;
  color: #b91c1c;
}

.result.draw {
  background: #e5e7eb;
  color: #374151;
}

.result.final {
  font-size: 1.15rem;
  border: 3px dashed currentColor;
}

.choices {
  display: flex;
  gap: 10px;
}

.choice {
  flex: 1;
  padding: 10px 0;
  font-size: 2.6rem;
  background: #ffffff;
  border: 3px solid #fdba74;
  border-radius: 18px;
  cursor: pointer;
  transition: transform 0.1s, border-color 0.2s, opacity 0.2s;
}

.choice span {
  display: block;
  font-size: 0.95rem;
  font-weight: 700;
  color: #9a3412;
}

.choice:hover {
  border-color: #ea580c;
  transform: translateY(-3px);
}

.choice:active {
  transform: scale(0.95);
}

.choice:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none;
}

.reset {
  margin-top: 14px;
  padding: 10px 20px;
  font-size: 1rem;
  font-weight: 700;
  color: #ffffff;
  background: #7c3aed;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}

.reset:hover {
  background: #6d28d9;
}

.history {
  max-height: 180px;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
  text-align: left;
}

.history li {
  margin-bottom: 6px;
  padding: 6px 10px;
  background: #ffffff;
  border-left: 6px solid #9ca3af;
  border-radius: 8px;
}

.history li.win {
  border-left-color: #22c55e;
}

.history li.lose {
  border-left-color: #ef4444;
}

@media (max-width: 400px) {
  .pick {
    font-size: 3rem;
  }

  .choice {
    font-size: 2rem;
  }
}`,
    js: `// ===== ✊ ✋ ✌️ Rock Paper Scissors =====
// Follow the numbered steps in the project instructions.

// TODO 1: Write the rules as data:
//   WINNING_SCORE (5), CHOICES (an array), EMOJIS (an object)
//   and BEATS — each choice points to the choice it beats.


// TODO 2: Grab the elements: player-score, computer-score, player-pick,
//   computer-pick, result, reset, round-history and all ".choice" buttons.


// TODO 3: Create the state: playerScore, computerScore, round, matchOver.


// TODO 4: Return a random choice / return "win", "lose" or "draw".
function getComputerChoice() {

}

function getResult(player, computer) {

}

// TODO 5: "rock" -> "Rock", and show both emojis plus a message.
function capitalise(word) {

}

function showRound(player, computer, result) {

}

// TODO 6: Add a new <li> to the TOP of the history list.
function addToHistory(player, computer, result) {

}

// TODO 7: Show the scores / end the match / check for a champion.
function updateScores() {

}

function endMatch(text, result) {

}

function checkForMatchWinner() {

}

// TODO 8: Play one round, calling the functions above in order.
function playRound(playerChoice) {

}

// TODO 9: Reset everything, connect the buttons, and call resetMatch() once.
function resetMatch() {

}
`
  },
  hints: [
    'Read `BEATS[player]` as *"the thing the player\'s choice beats"*. If that equals the computer\'s choice, the player wins.',
    'Check for a draw **first**. After that, there are only two possibilities left: win or lose.',
    'Test the referee on its own in the console: `getResult("paper", "rock")` should be `"win"`.',
    'The button\'s choice comes from `button.dataset.choice`, which reads the `data-choice` attribute in the HTML.',
    'If the history shows the oldest round at the top, swap `appendChild()` for `prepend()`.',
    'If New match does not let you play again, check that `resetMatch()` sets `matchOver` to `false` **and** sets every button\'s `disabled` back to `false`.'
  ],
  solution: {
    html: `<main class="game">
  <h1>✊ ✋ ✌️</h1>
  <p class="intro">Rock Paper Scissors — first to <strong>5</strong> wins the match!</p>

  <div class="scoreboard">
    <div class="score-box">
      <p class="who">🧑 You</p>
      <p id="player-score" class="score">0</p>
    </div>
    <p class="vs">VS</p>
    <div class="score-box">
      <p class="who">🤖 Computer</p>
      <p id="computer-score" class="score">0</p>
    </div>
  </div>

  <div class="arena">
    <span id="player-pick" class="pick">❔</span>
    <span id="computer-pick" class="pick">❔</span>
  </div>

  <p id="result" class="result">Choose your move!</p>

  <div class="choices">
    <button class="choice" data-choice="rock">✊<span>Rock</span></button>
    <button class="choice" data-choice="paper">✋<span>Paper</span></button>
    <button class="choice" data-choice="scissors">✌️<span>Scissors</span></button>
  </div>

  <button id="reset" class="reset">🔄 New match</button>

  <h2>Round history</h2>
  <ul id="round-history" class="history"></ul>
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
  background: linear-gradient(135deg, #fbbf24, #f97316 50%, #ef4444);
  color: #1f2937;
}

.game {
  width: 100%;
  max-width: 460px;
  padding: 24px;
  text-align: center;
  background: #fffbeb;
  border-radius: 26px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.3);
}

h1 {
  margin: 0;
  font-size: 2.2rem;
}

h2 {
  margin: 22px 0 8px;
  font-size: 1rem;
  color: #6b7280;
}

.intro {
  margin: 4px 0 16px;
  color: #92400e;
}

.scoreboard {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.score-box {
  flex: 1;
  padding: 8px;
  background: #ffffff;
  border: 3px solid #fde68a;
  border-radius: 18px;
}

.who {
  margin: 0;
  font-weight: 600;
  color: #6b7280;
}

.score {
  margin: 0;
  font-size: 2.4rem;
  font-weight: 800;
  color: #ea580c;
}

.vs {
  font-weight: 800;
  color: #b45309;
}

.arena {
  display: flex;
  justify-content: space-around;
  margin: 16px 0 6px;
}

.pick {
  font-size: 4rem;
  line-height: 1.2;
}

.result {
  min-height: 3.2em;
  margin: 6px 0 14px;
  padding: 10px;
  font-weight: 700;
  border-radius: 14px;
  background: #fef3c7;
}

.result.win {
  background: #dcfce7;
  color: #15803d;
}

.result.lose {
  background: #fee2e2;
  color: #b91c1c;
}

.result.draw {
  background: #e5e7eb;
  color: #374151;
}

.result.final {
  font-size: 1.15rem;
  border: 3px dashed currentColor;
}

.choices {
  display: flex;
  gap: 10px;
}

.choice {
  flex: 1;
  padding: 10px 0;
  font-size: 2.6rem;
  background: #ffffff;
  border: 3px solid #fdba74;
  border-radius: 18px;
  cursor: pointer;
  transition: transform 0.1s, border-color 0.2s, opacity 0.2s;
}

.choice span {
  display: block;
  font-size: 0.95rem;
  font-weight: 700;
  color: #9a3412;
}

.choice:hover {
  border-color: #ea580c;
  transform: translateY(-3px);
}

.choice:active {
  transform: scale(0.95);
}

.choice:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none;
}

.reset {
  margin-top: 14px;
  padding: 10px 20px;
  font-size: 1rem;
  font-weight: 700;
  color: #ffffff;
  background: #7c3aed;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}

.reset:hover {
  background: #6d28d9;
}

.history {
  max-height: 180px;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
  text-align: left;
}

.history li {
  margin-bottom: 6px;
  padding: 6px 10px;
  background: #ffffff;
  border-left: 6px solid #9ca3af;
  border-radius: 8px;
}

.history li.win {
  border-left-color: #22c55e;
}

.history li.lose {
  border-left-color: #ef4444;
}

@media (max-width: 400px) {
  .pick {
    font-size: 3rem;
  }

  .choice {
    font-size: 2rem;
  }
}`,
    js: `// ===== ✊ ✋ ✌️ Rock Paper Scissors =====

// 1. The rules, written as data
const WINNING_SCORE = 5;
const CHOICES = ["rock", "paper", "scissors"];
const EMOJIS = { rock: "✊", paper: "✋", scissors: "✌️" };
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" }; // key beats value

// 2. Grab the elements
const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");
const playerPick = document.getElementById("player-pick");
const computerPick = document.getElementById("computer-pick");
const resultText = document.getElementById("result");
const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.getElementById("reset");
const historyList = document.getElementById("round-history");

// 3. State
let playerScore = 0;
let computerScore = 0;
let round = 0;
let matchOver = false;

// 4. The brain: a random computer choice, and a referee
function getComputerChoice() {
  const index = Math.floor(Math.random() * CHOICES.length); // 0, 1 or 2
  return CHOICES[index];
}

function getResult(player, computer) {
  if (player === computer) {
    return "draw";
  }
  if (BEATS[player] === computer) {
    return "win";
  }
  return "lose"; // not a draw and not a win, so it must be a loss
}

// 5. Show the round
function capitalise(word) {
  return word[0].toUpperCase() + word.slice(1);
}

function showRound(player, computer, result) {
  playerPick.textContent = EMOJIS[player];
  computerPick.textContent = EMOJIS[computer];

  if (result === "win") {
    resultText.textContent = \`\${capitalise(player)} beats \${computer}. You win this round! 🎉\`;
  } else if (result === "lose") {
    resultText.textContent = \`\${capitalise(computer)} beats \${player}. The computer wins this round. 🤖\`;
  } else {
    resultText.textContent = \`You both chose \${player}. It's a draw! 🤝\`;
  }
  resultText.className = \`result \${result}\`;
}

// 6. Record the round at the top of the history list
function addToHistory(player, computer, result) {
  const item = document.createElement("li");
  item.textContent = \`Round \${round}: \${EMOJIS[player]} vs \${EMOJIS[computer]} — \${capitalise(result)}\`;
  item.classList.add(result);
  historyList.prepend(item);
}

// 7. Scores and the end of the match
function updateScores() {
  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;
}

function endMatch(text, result) {
  matchOver = true;
  resultText.textContent = text;
  resultText.className = \`result \${result} final\`;
  choiceButtons.forEach((button) => {
    button.disabled = true;
  });
}

function checkForMatchWinner() {
  if (playerScore === WINNING_SCORE) {
    endMatch(\`🏆 You win the match \${playerScore}–\${computerScore}! Champion!\`, "win");
  } else if (computerScore === WINNING_SCORE) {
    endMatch(\`🤖 The computer wins the match \${computerScore}–\${playerScore}. Rematch?\`, "lose");
  }
}

// 8. Play one round
function playRound(playerChoice) {
  if (matchOver) {
    return; // guard: no rounds after the match has finished
  }

  const computerChoice = getComputerChoice();
  const result = getResult(playerChoice, computerChoice);

  round++;
  if (result === "win") {
    playerScore++;
  } else if (result === "lose") {
    computerScore++;
  }

  updateScores();
  showRound(playerChoice, computerChoice, result);
  addToHistory(playerChoice, computerChoice, result);
  checkForMatchWinner();
}

// 9. Start a fresh match, and connect the buttons
function resetMatch() {
  playerScore = 0;
  computerScore = 0;
  round = 0;
  matchOver = false;

  updateScores();
  playerPick.textContent = "❔";
  computerPick.textContent = "❔";
  resultText.textContent = \`Choose your move! First to \${WINNING_SCORE} wins.\`;
  resultText.className = "result";
  historyList.innerHTML = "";
  choiceButtons.forEach((button) => {
    button.disabled = false;
  });
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});
resetButton.addEventListener("click", resetMatch);

resetMatch();`,
    output: 'A cream card on an orange sunset background with a scoreboard (*🧑 You 0 VS 🤖 Computer 0*), two big ❔ emojis and three emoji buttons. Clicking ✊ might show ✊ vs ✌️ and the green message *Rock beats scissors. You win this round! 🎉* — your score becomes 1 and *Round 1: ✊ vs ✌️ — Win* appears at the top of the history. When someone reaches 5, a dashed-border message such as *🏆 You win the match 5–3! Champion!* appears and the choice buttons fade out until **🔄 New match** is clicked.'
  },
  explanation: [
    {
      title: 'The rules are data, not a forest of ifs',
      text: 'Without a lookup object you would need something like nine `if` checks, one for every pair of choices. The `BEATS` object stores the whole rulebook in one line. `BEATS[player]` asks *"what does the player\'s choice beat?"* — for `"paper"` the answer is `"rock"`. If that matches the computer\'s choice, the player wins. Because a draw has already been ruled out, anything else is a loss.',
      code: `const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };

console.log(BEATS["paper"]);                      // rock
console.log(getResult("paper", "rock"));          // win
console.log(getResult("scissors", "rock"));       // lose
console.log(getResult("rock", "rock"));           // draw`
    },
    {
      title: 'A fair computer player',
      text: '`Math.random() * 3` gives a decimal from 0 up to (not including) 3. `Math.floor()` turns it into **0, 1 or 2**, each with exactly a one-in-three chance, and that index picks from the `CHOICES` array. Using `CHOICES.length` instead of typing `3` means the code still works if you add more choices later (like Lizard and Spock!).',
      code: `const index = Math.floor(Math.random() * CHOICES.length);
return CHOICES[index]; // "rock", "paper" or "scissors"`
    },
    {
      title: 'One click, many small jobs',
      text: '`playRound()` reads almost like a story: *the computer chooses, the referee decides, the scores change, the page updates, the round is recorded, and we check for a champion.* Each job is its own small function, which makes bugs easy to find — if the history is wrong, you only need to look at `addToHistory()`.',
      code: `updateScores();
showRound(playerChoice, computerChoice, result);
addToHistory(playerChoice, computerChoice, result);
checkForMatchWinner();`
    },
    {
      title: 'Buttons that carry their own data',
      text: 'Each choice button has a `data-choice` attribute in the HTML. A single `forEach` loop gives every button a listener that sends its own `button.dataset.choice` to `playRound()`. The three buttons share **one** function, so there is only one copy of the game rules.',
      code: `choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});`
    },
    {
      title: 'Ending and restarting the match',
      text: 'When a score reaches `WINNING_SCORE`, `endMatch()` sets `matchOver = true` and disables all three buttons. The guard at the top of `playRound()` (`if (matchOver) return;`) is a second safety net. `resetMatch()` undoes **everything**: scores, round number, emojis, message, history and the disabled buttons. Calling `resetMatch()` at the bottom of the file also prepares the very first match, so there is only one "start" routine.',
      code: `function playRound(playerChoice) {
  if (matchOver) {
    return;
  }
  // ...
}`
    }
  ],
  mistakes: [
    {
      title: 'Reading the BEATS object the wrong way round',
      wrong: `if (BEATS[computer] === player) {
  return "win";
}`,
      right: `if (BEATS[player] === computer) {
  return "win";
}`,
      why: '`BEATS[computer]` is what the **computer** beats. If that equals the player\'s choice, the *computer* won — so this version gives the player a win every time they lose! Read it aloud: "what my choice beats" must be the computer\'s choice.'
    },
    {
      title: 'An unfair random choice',
      wrong: `const index = Math.round(Math.random() * 2);`,
      right: `const index = Math.floor(Math.random() * 3);`,
      why: 'With `Math.round`, index 1 gets half of all the chances (anything from 0.5 to 1.5), while 0 and 2 only get a quarter each — the computer would pick paper twice as often. `Math.floor(Math.random() * 3)` gives 0, 1 and 2 equal chances.'
    },
    {
      title: 'Forgetting the matchOver guard',
      wrong: `function playRound(playerChoice) {
  const computerChoice = getComputerChoice();
  // ... no check for matchOver
}`,
      right: `function playRound(playerChoice) {
  if (matchOver) {
    return;
  }
  const computerChoice = getComputerChoice();
}`,
      why: 'Without the guard, any way of triggering a round after the match ends (a future keyboard shortcut, say) keeps changing the scores: 6–3, 7–3… The disabled buttons help, but the guard makes the rule part of the game logic itself.'
    },
    {
      title: 'A reset that forgets something',
      wrong: `function resetMatch() {
  playerScore = 0;
  computerScore = 0;
  updateScores();
}`,
      right: `function resetMatch() {
  playerScore = 0;
  computerScore = 0;
  round = 0;
  matchOver = false;
  updateScores();
  historyList.innerHTML = "";
  choiceButtons.forEach((button) => {
    button.disabled = false;
  });
}`,
      why: 'If `matchOver` stays `true` and the buttons stay disabled, the new match cannot be played. If `round` is not reset, the history starts at "Round 14". List every piece of state and every changed element — and reset them all.'
    }
  ],
  teacher: {
    overview: 'The key idea is **rules as data**: a tiny `BEATS` object replaces a tangle of `if` statements. Students also practise splitting a game into small single-job functions and orchestrating them from one `playRound()`. The "aha": `getResult()` only needs three outcomes — draw, win, otherwise lose. It is one of the eight final projects, and its structure (state → play a round → check for an end → reset) is the template for the mini-game later in this level.',
    script: [
      'Play five real rounds of Rock Paper Scissors together. Record the results on paper in a table: Round, You, Me, Result.',
      'Ask: "How did you *know* who won each round?" Draw the triangle: rock → scissors → paper → rock, with arrows meaning "beats". Say: "This little diagram is the whole rulebook."',
      'Turn the diagram into the `BEATS` object on paper. Practise reading it: "BEATS of paper is…?" (rock).',
      'Build TODO 1–4. Test `getResult()` in the console for all nine combinations, ticking them off in a 3×3 grid drawn on paper. Say: "Test the referee before you let it run a match."',
      'Build `showRound()` and `playRound()` without scores or history first — just the emojis and message. Play a few rounds.',
      'Add scores, then history with `prepend()`. Ask them to predict whether the newest round will appear at the top or the bottom before running it.',
      'Add the first-to-5 ending and New match. Then do a tester round: one student tries to break it (clicking fast, New match mid-game, New match after the end).',
      'Code review: each student explains `getResult()` in their own words, then suggests how the code would change for a 5-choice version.'
    ],
    questionsToAsk: [
      'What is `BEATS["scissors"]`? (`"paper"`)',
      'Why does `getResult()` check for a draw first? (After ruling out a draw there are only two possibilities, so one check decides win or lose.)',
      'What indexes can `Math.floor(Math.random() * 3)` give? (0, 1 or 2)',
      'What is the difference between `appendChild()` and `prepend()`? (End of the list vs start of the list.)',
      'Name everything `resetMatch()` must reset. (Both scores, round, matchOver, the emojis, the message, the history and the disabled buttons.)'
    ],
    watchFor: [
      'Writing `BEATS[computer] === player` and getting wins and losses swapped — test with known pairs.',
      'Nine separate `if` statements: praise that it works, then refactor to `BEATS` together.',
      'Forgetting `matchOver = false` or re-enabling buttons in `resetMatch()`.',
      'Using `Math.round` for the random index.'
    ],
    explorerTips: 'Start with the explorer milestone (no scores, no history, no match). Physically play the game and act as "the referee function". Make three cards with the emojis and the word they beat on the back — flipping a card is exactly what `BEATS[choice]` does. Add scores and history in a second session.',
    challengerTips: 'Ask for the Rock Paper Scissors Lizard Spock version, where each choice beats two others (`BEATS[player].includes(computer)`). Then challenge them to build a "smart" computer that remembers which move the player uses most and plays the move that beats it — and ask whether that actually helps against a random human.'
  },
  explorer: {
    note: '**Milestone version:** three buttons, a random computer choice and a message saying win, lose or draw (you can show the choices as words first, then add emojis). No scores, history or match yet. When that works, add the two scores; then the first-to-5 ending; then the history list.'
  },
  challenger: {
    note: '**Extra feature:** Rock Paper Scissors **Lizard Spock**! Add two buttons and change `BEATS` so each choice beats *two* others: `{ rock: ["scissors", "lizard"], paper: ["rock", "spock"], scissors: ["paper", "lizard"], lizard: ["spock", "paper"], spock: ["scissors", "rock"] }`. Then `getResult()` uses `BEATS[player].includes(computer)`. Bonus: a match-length menu (first to 3, 5 or 10).'
  },
  extensions: [
    'Add a "Rock… Paper… Scissors… Shoot!" countdown with `setTimeout` before the computer\'s choice is revealed (disable the buttons during the countdown).',
    'Play with the keyboard: R, P and S keys choose a move.',
    'Keep lifetime statistics (matches won, lost, longest winning streak) in `localStorage`.',
    'Show percentages under the scoreboard: how often you won, lost and drew, using `filter()` on an array of round results.',
    'Make the Lizard Spock version with five choices.'
  ],
  quiz: [
    {
      q: 'With `const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };`, what is `BEATS["paper"]`?',
      options: ['"scissors"', '"rock"', '"paper"', 'undefined'],
      answer: 1,
      hint: 'Find the key `paper` and read its value.',
      explain: 'The key `paper` has the value `"rock"` — paper beats rock.'
    },
    {
      q: 'Using the project\'s `getResult()`, what is `getResult("scissors", "rock")`?',
      options: ['"win"', '"draw"', '"lose"', 'An error'],
      answer: 2,
      hint: 'What do scissors beat? Is that the computer\'s choice?',
      explain: 'Not a draw. `BEATS["scissors"]` is `"paper"`, not `"rock"`, so it is not a win — the function returns `"lose"`. Rock blunts scissors!'
    },
    {
      q: 'Which line picks a fair random index for an array of 3 choices?',
      options: [
        'Math.floor(Math.random() * 3)',
        'Math.round(Math.random() * 3)',
        'Math.random(3)',
        'Math.floor(Math.random() * 2)'
      ],
      answer: 0,
      hint: 'You need 0, 1 or 2, all equally likely.',
      explain: '`Math.random() * 3` is 0 to 2.999…, and `Math.floor` gives 0, 1 or 2 with equal chances. `Math.round(... * 3)` could give 3, which is not a valid index.'
    },
    {
      q: 'Why does `endMatch()` disable the three choice buttons?',
      options: [
        'To make them change colour only',
        'Because disabled buttons load faster',
        'So the computer cannot choose any more',
        'So no more rounds can be played until a new match starts'
      ],
      answer: 3,
      hint: 'What should happen if someone clicks Rock after the match is won?',
      explain: 'Disabled buttons ignore clicks, so the scores cannot go past 5. `resetMatch()` switches them back on.'
    },
    {
      q: 'Where does `historyList.prepend(item)` put the new item?',
      options: ['At the end of the list', 'At the start (top) of the list', 'It replaces the whole list', 'In the page title'],
      answer: 1,
      hint: '"Pre" means *before*.',
      explain: '`prepend()` adds the item before all the others, so the newest round is always at the top. `appendChild()` would add it to the end.'
    }
  ],
  flashcards: [
    { front: 'How does the `BEATS` object decide a winner?', back: '`BEATS[player]` is what the player\'s choice beats. If it equals the computer\'s choice → win; same choices → draw; otherwise → lose.' },
    { front: 'Random item from an array?', back: '`array[Math.floor(Math.random() * array.length)]`' },
    { front: '`appendChild()` vs `prepend()`?', back: '`appendChild()` adds to the end; `prepend()` adds to the start.' }
  ],
  summary: [
    'Rules can be **data**: one `BEATS` object replaces many `if` statements.',
    'A fair random pick: `CHOICES[Math.floor(Math.random() * CHOICES.length)]`.',
    'Check for a draw first; then one lookup decides win or lose.',
    'One conductor function (`playRound`) calls small single-job functions in order.',
    'End a match with a flag plus disabled buttons, and reset **every** piece of state for a new match.'
  ]
});
