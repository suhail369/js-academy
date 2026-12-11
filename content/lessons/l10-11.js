JSA.project({
  id: 'l10-11',
  title: 'Interactive Mini-Game: Star Catcher',
  emoji: '⭐',
  difficulty: 'Advanced',
  story: 'Deep in space, stars are twinkling into life — and fading away just as fast! You are the Star Catcher. Click each star before it fades to earn points, but miss too many and your hearts run out. Every 100 points takes you to a new level where the stars appear faster and fade sooner. Can you beat your own high score?',
  objective: 'Build an original arcade game from scratch. Stars appear at random positions in a game area and shrink as their time runs out. Clicking one scores points; letting one fade costs a life. A 60-second countdown runs with `setInterval`, levels speed the game up, and there are start, pause and game-over screens. The best score is saved in localStorage. It practises timers (setInterval, setTimeout, clearInterval, clearTimeout), random numbers, a game "state machine", arrays of objects, DOM creation and events.',
  concepts: ['setInterval and clearInterval', 'setTimeout and clearTimeout', 'Math.random for positions', 'a game state machine', 'arrays of objects', 'createElement and event listeners', 'keyboard events', 'localStorage for a high score'],
  requirements: [
    'A start screen explains the rules and has a **Start** button; nothing moves until it is pressed.',
    'Stars appear one after another at random positions inside the game area, never sticking out of its edges.',
    'Clicking a star removes it and adds 10 points, with a small "+10" pop.',
    'A star that is not clicked in time fades away and costs one life; the lives are shown as hearts.',
    'A 60-second countdown runs once per second using `setInterval`; the game ends when the time or the lives reach 0.',
    'Every 100 points the level goes up (to a maximum of 10): new stars appear more often and fade faster.',
    'The game can be paused and resumed with a button or the P key; while paused no time passes and no stars can be clicked.',
    'A game-over screen shows the reason, the score and the level, and says "New high score!" when the best score is beaten. The high score is saved in localStorage and shown in the top bar.'
  ],
  steps: [
    {
      title: 'Step 1 — Settings and elements',
      text: 'The starter already contains the HTML, CSS, every element you need and a block of **settings** written in CAPITALS — a common way to mark values that never change while the program runs. Read them carefully: the game lasts `GAME_SECONDS`, you start with `MAX_LIVES` hearts, each star is worth `POINTS_PER_STAR`, and so on. Later you can tweak these numbers to make the game easier or harder without touching any other code.',
      code: `const GAME_SECONDS = 60;
const MAX_LIVES = 5;
const POINTS_PER_STAR = 10;
const POINTS_PER_LEVEL = 100; // every 100 points = next level
const MAX_LEVEL = 10;
const STAR_SIZE = 56;         // pixels — matches .star in the CSS`
    },
    {
      title: 'Step 2 — The game\'s state (and its "state machine")',
      text: 'A game is always in exactly one **state**: `"ready"` (start screen), `"playing"`, `"paused"` or `"over"`. Only certain moves are allowed: ready → playing, playing ⇄ paused, playing → over, over → playing. A plan like this is called a **state machine**, and it stops impossible things happening, like catching a star on the game-over screen. Add variables for the state, the numbers on screen, the list of stars currently showing, and the two timer ids.',
      code: `let state = "ready";  // "ready", "playing", "paused" or "over"
let score = 0;
let level = 1;
let lives = MAX_LIVES;
let timeLeft = GAME_SECONDS;
let highScore = 0;
let stars = [];       // stars on screen: { element, timer }
let countdownTimer = null;
let spawnTimer = null;`
    },
    {
      title: 'Step 3 — The top bar (HUD)',
      text: 'Games call the information bar a **HUD** (head-up display). `updateHUD()` copies the state into the page: score, level, time, best score — and the lives as hearts, using `"❤️".repeat(lives)` plus `"🖤".repeat(MAX_LIVES - lives)`. `repeat` crashes on negative numbers, so use `Math.max(0, lives)` to be safe. Bonus: toggle a `warning` class on the time when 10 seconds or fewer are left, so it turns red.',
      code: `function updateHUD() {
  scoreText.textContent = score;
  levelText.textContent = level;
  timeText.textContent = timeLeft;
  highScoreText.textContent = highScore;
  const safeLives = Math.max(0, lives);
  livesText.textContent = "❤️".repeat(safeLives) + "🖤".repeat(MAX_LIVES - safeLives);
  timeText.classList.toggle("warning", timeLeft <= 10);
}`
    },
    {
      title: 'Step 4 — Load and save the high score',
      text: 'localStorage stores text, so the high score comes back as a string like `"230"` — or `null` if there is none. `Number(...)` turns it into a number (`Number(null)` is `0`). If someone messed with the saved value, `Number("banana")` gives `NaN`, so only accept it when `Number.isFinite(saved)` is true and it is above 0.',
      code: `function loadHighScore() {
  const saved = Number(localStorage.getItem(HIGH_SCORE_KEY));
  if (Number.isFinite(saved) && saved > 0) {
    highScore = saved;
  }
}

function saveHighScore() {
  localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
}`
    },
    {
      title: 'Step 5 — Spawn a star at a random position',
      text: 'Each star is a `<button>` (so it is clickable, even with the keyboard), positioned with `left` and `top` in pixels inside the game area. To keep it fully inside, the biggest allowed `left` is the area\'s width **minus** the star\'s size. `randomBetween(min, max)` gives a whole number from min to max. Each star gets its own `setTimeout` for when it fades away — keep its id in a star object `{ element, timer }` and push the object into `stars`. The CSS shrink animation is set to last exactly as long as the star\'s life, so players can *see* time running out. Also write `removeStar` and `clearStars`, which always `clearTimeout` before removing.',
      code: `function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getStarLife() {
  return Math.max(600, 1800 - (level - 1) * 130); // shorter each level
}

// inside spawnStar():
const maxX = Math.max(0, gameArea.clientWidth - STAR_SIZE);
const maxY = Math.max(0, gameArea.clientHeight - STAR_SIZE);
element.style.left = \`\${randomBetween(0, maxX)}px\`;
element.style.top = \`\${randomBetween(0, maxY)}px\`;

const life = getStarLife();
element.style.animationDuration = \`\${life}ms\`;
const star = { element: element, timer: null };
star.timer = setTimeout(() => missStar(star), life);`
    },
    {
      title: 'Step 6 — Catch a star',
      text: 'When a star is clicked: first check the game is `"playing"` and that the star is still in the `stars` array (it might already be gone). Add the points, show a "+10" pop where the star was, and remove the star — `removeStar` cancels its fade-away timer, which is vital: otherwise a star you caught would still cost you a life later! Then check for a level-up and update the HUD.',
      code: `function catchStar(star) {
  if (state !== "playing" || !stars.includes(star)) {
    return;
  }
  score += POINTS_PER_STAR;
  showPop(star.element, \`+\${POINTS_PER_STAR}\`);
  removeStar(star); // also cancels its timer
  checkLevelUp();
  updateHUD();
}`
    },
    {
      title: 'Step 7 — Miss a star',
      text: '`missStar` runs when a star\'s own timer finishes. Remove the star, take away a life, flash the game area red for a moment (add a class, then remove it with a short `setTimeout`) and update the HUD. If the lives reach 0, call `endGame` with a reason.',
      code: `function missStar(star) {
  if (state !== "playing") {
    return;
  }
  removeStar(star);
  lives--;
  flashArea();
  updateHUD();
  if (lives <= 0) {
    endGame("💔 Out of lives!");
  }
}`
    },
    {
      title: 'Step 8 — The countdown with setInterval',
      text: '`setInterval(tick, 1000)` calls `tick` every 1000 milliseconds (1 second) until it is stopped, and returns an **id** number. Keep that id in `countdownTimer` — you need it to stop the interval later with `clearInterval(countdownTimer)`. Each tick takes one second off and ends the game at 0.',
      code: `function tick() {
  timeLeft--;
  updateHUD();
  if (timeLeft <= 0) {
    endGame("⏰ Time's up!");
  }
}`
    },
    {
      title: 'Step 9 — The star stream and levels',
      text: 'Stars should come **faster** at higher levels, but a `setInterval` always repeats at the same speed. The trick is a **setTimeout chain**: each time a star is spawned, schedule the next one using the *current* level\'s delay. Levels come from the score: `Math.floor(score / 100) + 1`, capped at `MAX_LEVEL`. When the level goes up, show a "Level 3! ⚡" banner. Finally write `startTimers()` and `stopTimers()` so start, pause, resume and game over can all switch every timer on or off with one call.',
      code: `function getSpawnDelay() {
  return Math.max(350, 1000 - (level - 1) * 75);
}

function scheduleNextStar() {
  spawnTimer = setTimeout(() => {
    spawnStar();
    scheduleNextStar(); // book the next one at the new speed
  }, getSpawnDelay());
}

function checkLevelUp() {
  const newLevel = Math.min(MAX_LEVEL, Math.floor(score / POINTS_PER_LEVEL) + 1);
  if (newLevel > level) {
    level = newLevel;
    showBanner(\`Level \${level}! ⚡\`);
  }
}`
    },
    {
      title: 'Step 10 — Start (and restart) the game',
      text: 'Write `showOverlay(overlay)` to hide all three overlay screens and show one (or none, when `null` is passed). `startGame()` must leave **nothing** behind from the last game: stop the timers, clear the stars, reset score, level, lives and time, switch to `"playing"`, hide the overlays, update the HUD, spawn a first star straight away and start the timers. Both Start and Play again use it.',
      code: `function startGame() {
  stopTimers();
  clearStars();
  score = 0;
  level = 1;
  lives = MAX_LIVES;
  timeLeft = GAME_SECONDS;
  state = "playing";
  showOverlay(null);
  updateHUD();
  spawnStar();
  startTimers();
}`
    },
    {
      title: 'Step 11 — Pause and resume',
      text: 'Pausing means: change the state, **stop every timer** and clear the stars from the screen (so nobody can peek where they were!), then show the pause screen. Resuming does the opposite and starts the timers again. Each function checks the state first, so pausing twice or resuming a finished game does nothing. `togglePause()` lets both the button and the P key use the same code.',
      code: `function pauseGame() {
  if (state !== "playing") {
    return;
  }
  state = "paused";
  stopTimers();
  clearStars();
  pauseBtn.textContent = "▶ Resume";
  showOverlay(pauseScreen);
}`
    },
    {
      title: 'Step 12 — Game over, high score and controls',
      text: '`endGame(reason)` sets the state to `"over"`, stops the timers, clears the stars, writes the reason and the final score, and checks for a new high score — saving it if beaten. Then connect everything: click listeners for Start, Play again, Resume and Pause, and a `keydown` listener on the document for the P key. At the very bottom, load the high score and draw the HUD. Then play-test: let stars fade, pause in the middle, reach level 3, run out of time, and refresh to check the best score is remembered.',
      code: `document.addEventListener("keydown", (event) => {
  if (event.key === "p" || event.key === "P") {
    togglePause();
  }
});

loadHighScore();
updateHUD();`
    }
  ],
  starter: {
    html: `<main class="game">
  <h1>⭐ Star Catcher</h1>

  <div class="hud">
    <div class="hud-item">Score <strong id="score">0</strong></div>
    <div class="hud-item">Level <strong id="level">1</strong></div>
    <div class="hud-item">Time <strong id="time">60</strong></div>
    <div class="hud-item">Lives <strong id="lives">❤️❤️❤️❤️❤️</strong></div>
    <div class="hud-item">Best <strong id="high-score">0</strong></div>
    <button id="pause-btn" class="pause-btn" disabled>⏸ Pause</button>
  </div>

  <div id="game-area" class="game-area">
    <div id="start-screen" class="overlay">
      <div class="overlay-emoji">🌌</div>
      <h2>Catch the stars before they fade!</h2>
      <p>Click each ⭐ before it disappears to earn 10 points. Miss one and you lose a ❤️.</p>
      <p>Every 100 points is a new level — and the stars get faster!</p>
      <button id="start-btn" class="big-btn">▶ Start game</button>
      <p class="small">Tip: press P to pause.</p>
    </div>

    <div id="pause-screen" class="overlay hidden">
      <div class="overlay-emoji">⏸️</div>
      <h2>Paused</h2>
      <p>Take a breath. New stars will appear when you come back.</p>
      <button id="resume-btn" class="big-btn">▶ Resume</button>
    </div>

    <div id="over-screen" class="overlay hidden">
      <div class="overlay-emoji">🌠</div>
      <h2 id="over-title">Game over!</h2>
      <p id="final-score">You scored 0 points.</p>
      <p id="new-record" class="new-record hidden">🏆 New high score!</p>
      <button id="again-btn" class="big-btn">🔁 Play again</button>
    </div>
  </div>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 24px 12px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #e0e7ff;
  background: #020617;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
.game { width: 100%; max-width: 720px; }
h1 { margin: 0 0 12px; text-align: center; font-size: 2rem; color: #fde047; text-shadow: 0 0 12px rgba(253, 224, 71, 0.6); }
.hud {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 12px;
}
.hud-item {
  padding: 6px 12px;
  font-size: 0.9rem;
  background: #1e1b4b;
  border: 2px solid #3730a3;
  border-radius: 999px;
}
.hud-item strong { margin-left: 4px; font-size: 1.05rem; color: #ffffff; }
.hud-item strong.warning { color: #f87171; }
.pause-btn {
  padding: 7px 14px;
  font-size: 0.9rem;
  font-weight: bold;
  color: #1e1b4b;
  background: #fde047;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}
.pause-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.game-area {
  position: relative;
  height: 420px;
  overflow: hidden;
  background:
    radial-gradient(circle at 15% 25%, rgba(255, 255, 255, 0.5) 1px, transparent 2px),
    radial-gradient(circle at 70% 60%, rgba(255, 255, 255, 0.4) 1px, transparent 2px),
    radial-gradient(circle at 40% 85%, rgba(255, 255, 255, 0.35) 1px, transparent 2px),
    radial-gradient(circle at 30% 20%, #312e81, #0f172a 75%);
  border: 3px solid #4338ca;
  border-radius: 20px;
  box-shadow: 0 0 30px rgba(67, 56, 202, 0.45);
  cursor: crosshair;
  user-select: none;
  transition: border-color 0.15s;
}
.game-area.ouch { border-color: #ef4444; box-shadow: 0 0 30px rgba(239, 68, 68, 0.7); }
.star {
  position: absolute;
  z-index: 2;
  width: 56px;
  height: 56px;
  padding: 0;
  font-size: 2.6rem;
  line-height: 56px;
  text-align: center;
  background: none;
  border: none;
  cursor: pointer;
  filter: drop-shadow(0 0 8px rgba(253, 224, 71, 0.9));
  animation-name: star-life;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
@keyframes star-life {
  0% { transform: scale(0.3) rotate(0deg); opacity: 0; }
  10% { transform: scale(1.1) rotate(20deg); opacity: 1; }
  100% { transform: scale(0.5) rotate(150deg); opacity: 0.35; }
}
.pop {
  position: absolute;
  z-index: 3;
  margin-left: 14px;
  font-size: 1.2rem;
  font-weight: bold;
  color: #fde047;
  pointer-events: none;
  animation: float-up 0.7s ease-out forwards;
}
@keyframes float-up {
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(-40px); opacity: 0; }
}
.banner {
  position: absolute;
  top: 40%;
  left: 0;
  right: 0;
  z-index: 4;
  text-align: center;
  font-size: 2.2rem;
  font-weight: bold;
  color: #fde047;
  text-shadow: 0 0 14px rgba(253, 224, 71, 0.8);
  pointer-events: none;
  animation: banner 1.2s ease-out forwards;
}
@keyframes banner {
  0% { transform: scale(0.5); opacity: 0; }
  20% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(1); opacity: 0; }
}
.overlay {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  background: rgba(2, 6, 23, 0.85);
}
.overlay h2 { margin: 6px 0; color: #fde047; }
.overlay p { max-width: 420px; margin: 6px 0; }
.overlay-emoji { font-size: 3.5rem; }
.big-btn {
  margin-top: 14px;
  padding: 12px 28px;
  font-size: 1.15rem;
  font-weight: bold;
  color: #1e1b4b;
  background: #fde047;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 0 18px rgba(253, 224, 71, 0.6);
  transition: transform 0.1s;
}
.big-btn:hover { transform: scale(1.06); }
.new-record { font-size: 1.3rem; font-weight: bold; color: #fde047; }
.small { font-size: 0.85rem; color: #a5b4fc; }
.hidden { display: none !important; }
@media (max-width: 500px) {
  .game-area { height: 360px; }
  h1 { font-size: 1.6rem; }
}`,
    js: `// ⭐ Star Catcher — starter
// Each TODO number matches a step in the lesson.

// TODO 1: Read the settings — later you can change them to tune the game.
const GAME_SECONDS = 60;
const MAX_LIVES = 5;
const POINTS_PER_STAR = 10;
const POINTS_PER_LEVEL = 100; // every 100 points = next level
const MAX_LEVEL = 10;
const STAR_SIZE = 56;         // pixels — matches .star in the CSS
const HIGH_SCORE_KEY = "star-catcher-high-score";

// The elements (already grabbed for you)
const gameArea = document.getElementById("game-area");
const scoreText = document.getElementById("score");
const levelText = document.getElementById("level");
const timeText = document.getElementById("time");
const livesText = document.getElementById("lives");
const highScoreText = document.getElementById("high-score");
const pauseBtn = document.getElementById("pause-btn");
const startScreen = document.getElementById("start-screen");
const pauseScreen = document.getElementById("pause-screen");
const overScreen = document.getElementById("over-screen");
const startBtn = document.getElementById("start-btn");
const resumeBtn = document.getElementById("resume-btn");
const againBtn = document.getElementById("again-btn");
const overTitle = document.getElementById("over-title");
const finalScore = document.getElementById("final-score");
const newRecord = document.getElementById("new-record");

// TODO 2: The game state
// let state = "ready";  score, level, lives, timeLeft, highScore,
// let stars = [];  let countdownTimer = null;  let spawnTimer = null;


// TODO 3: Copy the state into the top bar (hearts for lives!)
function updateHUD() {
}

// TODO 4: Load and save the high score (localStorage stores text!)
function loadHighScore() {
}

function saveHighScore() {
}

// TODO 5: Spawning stars at random positions (+ removeStar and clearStars)
function randomBetween(min, max) {
}

function getStarLife() {
}

function spawnStar() {
}

function removeStar(star) {
}

function clearStars() {
}

// TODO 6: Catching a star (+ the "+10" pop)
function catchStar(star) {
}

function showPop(element, text) {
}

// TODO 7: Missing a star (lose a life, flash red)
function missStar(star) {
}

function flashArea() {
}

// TODO 8: The countdown — tick() runs once a second
function tick() {
}

// TODO 9: The star stream, levels and the timer switches
function getSpawnDelay() {
}

function scheduleNextStar() {
}

function checkLevelUp() {
}

function showBanner(text) {
}

function startTimers() {
}

function stopTimers() {
}

// TODO 10: Overlays and starting the game
function showOverlay(overlay) {
}

function startGame() {
}

// TODO 11: Pause and resume
function pauseGame() {
}

function resumeGame() {
}

function togglePause() {
}

// TODO 12: Game over + connect the buttons and the P key,
// then loadHighScore() and updateHUD()
function endGame(reason) {
}
`
  },
  hints: [
    'Get one star on screen first: call `spawnStar()` from the console and check it appears inside the game area. Call it ten times — are any stars poking out of the edges?',
    'If you lose lives for stars you **caught**, the star\'s timer is still running. `removeStar` must call `clearTimeout(star.timer)`.',
    'If the clock runs twice as fast after "Play again", an old `setInterval` is still going. Make sure `endGame` and `startGame` call `stopTimers()`.',
    'Log the state whenever it changes (`console.log("state:", state)`) to check the game only moves between states the way you planned.',
    'To test quickly, temporarily set `GAME_SECONDS = 10` or `POINTS_PER_LEVEL = 20`. Remember to change them back!',
    'If the high score shows `NaN`, the saved text could not be turned into a number — check `Number.isFinite` in `loadHighScore`.'
  ],
  solution: {
    html: `<main class="game">
  <h1>⭐ Star Catcher</h1>

  <div class="hud">
    <div class="hud-item">Score <strong id="score">0</strong></div>
    <div class="hud-item">Level <strong id="level">1</strong></div>
    <div class="hud-item">Time <strong id="time">60</strong></div>
    <div class="hud-item">Lives <strong id="lives">❤️❤️❤️❤️❤️</strong></div>
    <div class="hud-item">Best <strong id="high-score">0</strong></div>
    <button id="pause-btn" class="pause-btn" disabled>⏸ Pause</button>
  </div>

  <div id="game-area" class="game-area">
    <div id="start-screen" class="overlay">
      <div class="overlay-emoji">🌌</div>
      <h2>Catch the stars before they fade!</h2>
      <p>Click each ⭐ before it disappears to earn 10 points. Miss one and you lose a ❤️.</p>
      <p>Every 100 points is a new level — and the stars get faster!</p>
      <button id="start-btn" class="big-btn">▶ Start game</button>
      <p class="small">Tip: press P to pause.</p>
    </div>

    <div id="pause-screen" class="overlay hidden">
      <div class="overlay-emoji">⏸️</div>
      <h2>Paused</h2>
      <p>Take a breath. New stars will appear when you come back.</p>
      <button id="resume-btn" class="big-btn">▶ Resume</button>
    </div>

    <div id="over-screen" class="overlay hidden">
      <div class="overlay-emoji">🌠</div>
      <h2 id="over-title">Game over!</h2>
      <p id="final-score">You scored 0 points.</p>
      <p id="new-record" class="new-record hidden">🏆 New high score!</p>
      <button id="again-btn" class="big-btn">🔁 Play again</button>
    </div>
  </div>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 24px 12px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #e0e7ff;
  background: #020617;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
.game { width: 100%; max-width: 720px; }
h1 { margin: 0 0 12px; text-align: center; font-size: 2rem; color: #fde047; text-shadow: 0 0 12px rgba(253, 224, 71, 0.6); }
.hud {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 12px;
}
.hud-item {
  padding: 6px 12px;
  font-size: 0.9rem;
  background: #1e1b4b;
  border: 2px solid #3730a3;
  border-radius: 999px;
}
.hud-item strong { margin-left: 4px; font-size: 1.05rem; color: #ffffff; }
.hud-item strong.warning { color: #f87171; }
.pause-btn {
  padding: 7px 14px;
  font-size: 0.9rem;
  font-weight: bold;
  color: #1e1b4b;
  background: #fde047;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}
.pause-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.game-area {
  position: relative;
  height: 420px;
  overflow: hidden;
  background:
    radial-gradient(circle at 15% 25%, rgba(255, 255, 255, 0.5) 1px, transparent 2px),
    radial-gradient(circle at 70% 60%, rgba(255, 255, 255, 0.4) 1px, transparent 2px),
    radial-gradient(circle at 40% 85%, rgba(255, 255, 255, 0.35) 1px, transparent 2px),
    radial-gradient(circle at 30% 20%, #312e81, #0f172a 75%);
  border: 3px solid #4338ca;
  border-radius: 20px;
  box-shadow: 0 0 30px rgba(67, 56, 202, 0.45);
  cursor: crosshair;
  user-select: none;
  transition: border-color 0.15s;
}
.game-area.ouch { border-color: #ef4444; box-shadow: 0 0 30px rgba(239, 68, 68, 0.7); }
.star {
  position: absolute;
  z-index: 2;
  width: 56px;
  height: 56px;
  padding: 0;
  font-size: 2.6rem;
  line-height: 56px;
  text-align: center;
  background: none;
  border: none;
  cursor: pointer;
  filter: drop-shadow(0 0 8px rgba(253, 224, 71, 0.9));
  animation-name: star-life;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
@keyframes star-life {
  0% { transform: scale(0.3) rotate(0deg); opacity: 0; }
  10% { transform: scale(1.1) rotate(20deg); opacity: 1; }
  100% { transform: scale(0.5) rotate(150deg); opacity: 0.35; }
}
.pop {
  position: absolute;
  z-index: 3;
  margin-left: 14px;
  font-size: 1.2rem;
  font-weight: bold;
  color: #fde047;
  pointer-events: none;
  animation: float-up 0.7s ease-out forwards;
}
@keyframes float-up {
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(-40px); opacity: 0; }
}
.banner {
  position: absolute;
  top: 40%;
  left: 0;
  right: 0;
  z-index: 4;
  text-align: center;
  font-size: 2.2rem;
  font-weight: bold;
  color: #fde047;
  text-shadow: 0 0 14px rgba(253, 224, 71, 0.8);
  pointer-events: none;
  animation: banner 1.2s ease-out forwards;
}
@keyframes banner {
  0% { transform: scale(0.5); opacity: 0; }
  20% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(1); opacity: 0; }
}
.overlay {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  background: rgba(2, 6, 23, 0.85);
}
.overlay h2 { margin: 6px 0; color: #fde047; }
.overlay p { max-width: 420px; margin: 6px 0; }
.overlay-emoji { font-size: 3.5rem; }
.big-btn {
  margin-top: 14px;
  padding: 12px 28px;
  font-size: 1.15rem;
  font-weight: bold;
  color: #1e1b4b;
  background: #fde047;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 0 18px rgba(253, 224, 71, 0.6);
  transition: transform 0.1s;
}
.big-btn:hover { transform: scale(1.06); }
.new-record { font-size: 1.3rem; font-weight: bold; color: #fde047; }
.small { font-size: 0.85rem; color: #a5b4fc; }
.hidden { display: none !important; }
@media (max-width: 500px) {
  .game-area { height: 360px; }
  h1 { font-size: 1.6rem; }
}`,
    js: `// ⭐ Star Catcher — an original clicking game

// ---------- 1. Settings and elements ----------
const GAME_SECONDS = 60;
const MAX_LIVES = 5;
const POINTS_PER_STAR = 10;
const POINTS_PER_LEVEL = 100; // every 100 points = next level
const MAX_LEVEL = 10;
const STAR_SIZE = 56;         // pixels — matches .star in the CSS
const HIGH_SCORE_KEY = "star-catcher-high-score";

const gameArea = document.getElementById("game-area");
const scoreText = document.getElementById("score");
const levelText = document.getElementById("level");
const timeText = document.getElementById("time");
const livesText = document.getElementById("lives");
const highScoreText = document.getElementById("high-score");
const pauseBtn = document.getElementById("pause-btn");
const startScreen = document.getElementById("start-screen");
const pauseScreen = document.getElementById("pause-screen");
const overScreen = document.getElementById("over-screen");
const startBtn = document.getElementById("start-btn");
const resumeBtn = document.getElementById("resume-btn");
const againBtn = document.getElementById("again-btn");
const overTitle = document.getElementById("over-title");
const finalScore = document.getElementById("final-score");
const newRecord = document.getElementById("new-record");

// ---------- 2. Game state ----------
let state = "ready";  // "ready", "playing", "paused" or "over"
let score = 0;
let level = 1;
let lives = MAX_LIVES;
let timeLeft = GAME_SECONDS;
let highScore = 0;
let stars = [];       // stars on screen: { element, timer }
let countdownTimer = null;
let spawnTimer = null;

// ---------- 3. The top bar (HUD) ----------
function updateHUD() {
  scoreText.textContent = score;
  levelText.textContent = level;
  timeText.textContent = timeLeft;
  highScoreText.textContent = highScore;
  const safeLives = Math.max(0, lives); // repeat() cannot take a negative number
  livesText.textContent = "❤️".repeat(safeLives) + "🖤".repeat(MAX_LIVES - safeLives);
  timeText.classList.toggle("warning", timeLeft <= 10);
}

// ---------- 4. High score ----------
function loadHighScore() {
  const saved = Number(localStorage.getItem(HIGH_SCORE_KEY));
  if (Number.isFinite(saved) && saved > 0) {
    highScore = saved;
  }
}

function saveHighScore() {
  localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
}

// ---------- 5. Spawning stars ----------
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getStarLife() {
  return Math.max(600, 1800 - (level - 1) * 130); // milliseconds, shorter each level
}

function spawnStar() {
  const element = document.createElement("button");
  element.className = "star";
  element.textContent = "⭐";
  element.setAttribute("aria-label", "Catch the star");

  // keep the whole star inside the game area
  const maxX = Math.max(0, gameArea.clientWidth - STAR_SIZE);
  const maxY = Math.max(0, gameArea.clientHeight - STAR_SIZE);
  element.style.left = \`\${randomBetween(0, maxX)}px\`;
  element.style.top = \`\${randomBetween(0, maxY)}px\`;

  // the shrinking animation lasts exactly as long as the star lives
  const life = getStarLife();
  element.style.animationDuration = \`\${life}ms\`;

  const star = { element: element, timer: null };
  star.timer = setTimeout(() => missStar(star), life);
  element.addEventListener("click", () => catchStar(star));

  stars.push(star);
  gameArea.appendChild(element);
}

function removeStar(star) {
  clearTimeout(star.timer); // cancel its fade-away timer
  star.element.remove();
  stars = stars.filter((s) => s !== star);
}

function clearStars() {
  stars.forEach((star) => {
    clearTimeout(star.timer);
    star.element.remove();
  });
  stars = [];
}

// ---------- 6. Catching ----------
function catchStar(star) {
  if (state !== "playing" || !stars.includes(star)) {
    return;
  }
  score += POINTS_PER_STAR;
  showPop(star.element, \`+\${POINTS_PER_STAR}\`);
  removeStar(star);
  checkLevelUp();
  updateHUD();
}

function showPop(element, text) {
  const pop = document.createElement("span");
  pop.className = "pop";
  pop.textContent = text;
  pop.style.left = element.style.left;
  pop.style.top = element.style.top;
  gameArea.appendChild(pop);
  setTimeout(() => pop.remove(), 700);
}

// ---------- 7. Missing ----------
function missStar(star) {
  if (state !== "playing") {
    return;
  }
  removeStar(star);
  lives--;
  flashArea();
  updateHUD();
  if (lives <= 0) {
    endGame("💔 Out of lives!");
  }
}

function flashArea() {
  gameArea.classList.add("ouch");
  setTimeout(() => gameArea.classList.remove("ouch"), 250);
}

// ---------- 8. The countdown ----------
function tick() {
  timeLeft--;
  updateHUD();
  if (timeLeft <= 0) {
    endGame("⏰ Time's up!");
  }
}

// ---------- 9. Star stream, levels and timers ----------
function getSpawnDelay() {
  return Math.max(350, 1000 - (level - 1) * 75); // milliseconds between stars
}

function scheduleNextStar() {
  spawnTimer = setTimeout(() => {
    spawnStar();
    scheduleNextStar(); // book the next star at the current level's speed
  }, getSpawnDelay());
}

function checkLevelUp() {
  const newLevel = Math.min(MAX_LEVEL, Math.floor(score / POINTS_PER_LEVEL) + 1);
  if (newLevel > level) {
    level = newLevel;
    showBanner(\`Level \${level}! ⚡\`);
  }
}

function showBanner(text) {
  const banner = document.createElement("div");
  banner.className = "banner";
  banner.textContent = text;
  gameArea.appendChild(banner);
  setTimeout(() => banner.remove(), 1200);
}

function startTimers() {
  countdownTimer = setInterval(tick, 1000);
  scheduleNextStar();
}

function stopTimers() {
  clearInterval(countdownTimer);
  clearTimeout(spawnTimer);
}

// ---------- 10. Overlays and starting ----------
function showOverlay(overlay) {
  [startScreen, pauseScreen, overScreen].forEach((screen) => {
    screen.classList.add("hidden");
  });
  if (overlay) {
    overlay.classList.remove("hidden");
  }
}

function startGame() {
  stopTimers(); // nothing left over from the last game
  clearStars();
  score = 0;
  level = 1;
  lives = MAX_LIVES;
  timeLeft = GAME_SECONDS;
  state = "playing";

  showOverlay(null);
  pauseBtn.disabled = false;
  pauseBtn.textContent = "⏸ Pause";
  updateHUD();

  spawnStar(); // a first star straight away
  startTimers();
}

// ---------- 11. Pause and resume ----------
function pauseGame() {
  if (state !== "playing") {
    return;
  }
  state = "paused";
  stopTimers();
  clearStars(); // the stars fly away, so nobody can peek!
  pauseBtn.textContent = "▶ Resume";
  showOverlay(pauseScreen);
}

function resumeGame() {
  if (state !== "paused") {
    return;
  }
  state = "playing";
  pauseBtn.textContent = "⏸ Pause";
  showOverlay(null);
  startTimers();
}

function togglePause() {
  if (state === "playing") {
    pauseGame();
  } else if (state === "paused") {
    resumeGame();
  }
}

// ---------- 12. Game over and controls ----------
function endGame(reason) {
  state = "over";
  stopTimers();
  clearStars();
  pauseBtn.disabled = true;
  pauseBtn.textContent = "⏸ Pause";

  overTitle.textContent = reason;
  finalScore.textContent = \`You scored \${score} points and reached level \${level}.\`;

  if (score > highScore) {
    highScore = score;
    saveHighScore();
    newRecord.classList.remove("hidden");
  } else {
    newRecord.classList.add("hidden");
  }

  updateHUD();
  showOverlay(overScreen);
}

startBtn.addEventListener("click", startGame);
againBtn.addEventListener("click", startGame);
resumeBtn.addEventListener("click", resumeGame);
pauseBtn.addEventListener("click", togglePause);

document.addEventListener("keydown", (event) => {
  if (event.key === "p" || event.key === "P") {
    togglePause();
  }
});

loadHighScore();
updateHUD();`,
    output: 'A dark, starry game box under a top bar showing Score 0, Level 1, Time 60, five ❤️ and Best 0. The start screen explains the rules. After Start, glowing ⭐ buttons pop up at random places and slowly shrink and spin. Clicking one shows a yellow "+10" and the score goes up; a star that fades flashes the border red and turns a ❤️ into 🖤. The time counts down every second (red under 10). At 100 points a big "Level 2! ⚡" banner appears and stars come faster. P or the Pause button shows the pause screen and freezes the clock. When time or lives run out, the game-over screen shows "⏰ Time\'s up!" or "💔 Out of lives!", the score and level, and "🏆 New high score!" if you beat your best, which is still shown after a refresh.'
  },
  explanation: [
    {
      title: 'A game is a state machine',
      text: 'The variable `state` is always one of four words. Every function checks it before acting: `pauseGame` only works while `"playing"`, `resumeGame` only while `"paused"`, and `catchStar` and `missStar` do nothing unless the game is `"playing"`. Drawing the states as four boxes with arrows between them is a brilliant way to plan *any* game:\n- ready → playing (Start)\n- playing → paused (Pause / P) and paused → playing (Resume)\n- playing → over (time or lives run out)\n- over → playing (Play again)',
      code: `function togglePause() {
  if (state === "playing") {
    pauseGame();
  } else if (state === "paused") {
    resumeGame();
  }
}`
    },
    {
      title: 'Three kinds of timer working together',
      text: 'The game uses timers in three ways:\n- **The countdown:** one `setInterval` that calls `tick` every second.\n- **The star stream:** a `setTimeout` chain — each new star books the next one, using the delay for the *current* level, so the game speeds up as you level up.\n- **Each star\'s life:** every star has its own `setTimeout` that calls `missStar` when its time is up.\nEvery timer call returns an **id**. We keep the ids (`countdownTimer`, `spawnTimer`, `star.timer`) so that `clearInterval` and `clearTimeout` can cancel them. Forgetting to cancel a timer is the number one cause of "ghost" bugs in games.',
      code: `function startTimers() {
  countdownTimer = setInterval(tick, 1000);
  scheduleNextStar();
}

function stopTimers() {
  clearInterval(countdownTimer);
  clearTimeout(spawnTimer);
}`
    },
    {
      title: 'Stars are objects in an array',
      text: 'Each star on screen is an object `{ element, timer }` in the `stars` array, so the code always knows which stars exist and which timer belongs to each. `removeStar` cancels the star\'s timer, removes its button from the page and filters it out of the array. Because the click listener and the timer both receive *the same star object*, a caught star can never also be "missed", and `stars.includes(star)` stops a star being caught twice.',
      code: `function removeStar(star) {
  clearTimeout(star.timer);
  star.element.remove();
  stars = stars.filter((s) => s !== star);
}`
    },
    {
      title: 'Random positions that stay inside',
      text: '`Math.random()` gives a number from 0 up to (but not including) 1. Multiplying by `(max - min + 1)`, rounding down and adding `min` gives a whole number from `min` to `max`. The star\'s `left` is measured to its **left edge**, so the furthest right it may start is the area\'s width minus the star\'s width — otherwise part of it would be hidden. The same goes for `top` and the height.',
      code: `const maxX = Math.max(0, gameArea.clientWidth - STAR_SIZE);
element.style.left = \`\${randomBetween(0, maxX)}px\`;`
    },
    {
      title: 'Levels make it harder',
      text: 'The level comes straight from the score: `Math.floor(score / 100) + 1` gives level 1 for 0–99 points, level 2 for 100–199, and so on, capped at `MAX_LEVEL`. Two small formulas use the level: stars appear more often (`getSpawnDelay`: 1000 ms at level 1, down to 350 ms) and fade sooner (`getStarLife`: 1800 ms at level 1, down to 600 ms). `Math.max` sets a floor so the game never becomes impossible.',
      code: `function getStarLife() {
  return Math.max(600, 1800 - (level - 1) * 130);
}`
    },
    {
      title: 'Pause that cannot be cheated',
      text: 'Pausing stops every timer, so no time passes. It also clears the stars from the screen — otherwise a player could pause, take their time aiming, and unpause right on top of a star! On resume, the countdown and star stream simply start again. Game over uses the same `stopTimers()` and `clearStars()`, then compares `score` with `highScore` and saves a new record to localStorage as text.',
      code: `if (score > highScore) {
  highScore = score;
  saveHighScore();
  newRecord.classList.remove("hidden");
}`
    }
  ],
  mistakes: [
    {
      title: 'Not cancelling a caught star\'s timer',
      wrong: `function catchStar(star) {
  score += POINTS_PER_STAR;
  star.element.remove();
}`,
      right: `function catchStar(star) {
  if (state !== "playing" || !stars.includes(star)) {
    return;
  }
  score += POINTS_PER_STAR;
  removeStar(star); // clears star.timer too
}`,
      why: 'Removing the button does not stop its `setTimeout`. A moment later `missStar` still runs, and you lose a life for a star you caught. Always `clearTimeout` the star\'s timer.'
    },
    {
      title: 'Starting a new interval without stopping the old one',
      wrong: `function startGame() {
  timeLeft = GAME_SECONDS;
  countdownTimer = setInterval(tick, 1000);
}`,
      right: `function startGame() {
  stopTimers();
  timeLeft = GAME_SECONDS;
  startTimers();
}`,
      why: 'Every `setInterval` keeps running until it is cleared. If an old one is still going, there are now two ticking — the clock runs at double speed, and the old id is lost so you can never stop it.'
    },
    {
      title: 'Using setInterval for the star stream',
      wrong: `spawnTimer = setInterval(spawnStar, getSpawnDelay());`,
      right: `function scheduleNextStar() {
  spawnTimer = setTimeout(() => {
    spawnStar();
    scheduleNextStar();
  }, getSpawnDelay());
}`,
      why: '`setInterval` reads the delay **once**, so the stars never speed up when the level changes. A `setTimeout` chain asks `getSpawnDelay()` again before every star.'
    },
    {
      title: 'Letting lives go negative in repeat()',
      wrong: `livesText.textContent = "❤️".repeat(lives) + "🖤".repeat(MAX_LIVES - lives);`,
      right: `const safeLives = Math.max(0, lives);
livesText.textContent = "❤️".repeat(safeLives) + "🖤".repeat(MAX_LIVES - safeLives);`,
      why: 'If `lives` ever drops below 0, `"❤️".repeat(-1)` throws a RangeError and the game freezes. Clamping with `Math.max(0, lives)` makes the display safe whatever happens.'
    }
  ],
  teacher: {
    overview: 'This is the most "alive" project so far: several timers running at once. The key ideas are (1) a **state machine** (ready / playing / paused / over) that every function respects, (2) **every timer has an id and must be cancelled** when it is no longer wanted, and (3) objects in an array to track things on screen. If they can explain why a caught star needs `clearTimeout`, they have understood the hardest part. Plan 2–3 sessions: stars + catching + score; then timers, misses and levels; then screens, pause and high score. Leave time for play-testing — it is a game!',
    script: [
      'Unplugged: draw the four states (ready, playing, paused, over) as boxes on paper. Ask the students to draw the arrows and label what causes each one. Keep this drawing on the table all project.',
      'Act out the timers: one student is the "countdown" and says a number every second; the other holds up a paper star and counts to 2 before it "fades". You are the player trying to tap it. Ask: "When I catch the star, what must the star-holder do?" (Stop counting — that is `clearTimeout`!)',
      'Build Steps 1–5 together. Call `spawnStar()` from the console ten times and check no star pokes out of the box. Ask why we subtract `STAR_SIZE`.',
      'Write `catchStar` without `clearTimeout` first and play — let them discover that caught stars still cost lives. Then fix it with `removeStar`. This bug teaches more than any explanation.',
      'Add the countdown and the star stream (Steps 8–9). Explain the setTimeout chain as "each star books the next one", and ask why a plain `setInterval` could not speed up.',
      'Add start, pause and game over. Test the state machine: press P on the start screen, during play, on the game-over screen. Only one should do something.',
      'Play-testing session: each student plays the other\'s game three times and suggests one setting to change (e.g. `MAX_LIVES` or `getStarLife`). Discuss game balance.',
      'Finish with the mini quiz and a high-score challenge between the students (and the teacher!).'
    ],
    questionsToAsk: [
      'What is the difference between `setInterval` and `setTimeout`? (setInterval repeats every N ms until cleared; setTimeout runs once after N ms.)',
      'Why does every star keep its own timer id? (So that we can cancel exactly that star\'s fade-away timer when it is caught or the game stops.)',
      'Why do we use a setTimeout chain instead of setInterval for spawning stars? (So each delay is worked out again at the current level, letting the game speed up.)',
      'What would happen if `pauseGame` did not clear the stars? (Players could aim while paused; and their fade timers were stopped, so they would sit there for ever.)',
      'Why does `catchStar` check `stars.includes(star)`? (So a star that has already been removed cannot be caught again, e.g. by a fast double-click.)'
    ],
    watchFor: [
      'Timers that are never cleared: double-speed clocks after Play again, or lives lost for caught stars.',
      'Forgetting to store a timer id (`setInterval(tick, 1000);` with nothing in front), which makes it impossible to stop.',
      'Mixing up milliseconds and seconds (`setInterval(tick, 1)` makes the clock race).',
      'Functions ignoring the state, e.g. stars still appearing on the game-over screen.',
      'Copying a famous game\'s look or name — encourage them to keep Star Catcher original and make it their own with new ideas.'
    ],
    explorerTips: 'Start with the milestone: a single star that jumps to a new random place each time it is clicked, plus a score. Then add the 60-second countdown. Only then add fading stars and lives. Use the role-play with paper stars every time a new timer is introduced, and keep the state-machine drawing visible. Let them tune the settings to make the game easier — feeling successful matters more than difficulty.',
    challengerTips: 'Ask them to plan the state machine and list every timer **before** coding, then build from the step titles only. Stretch ideas: a rare golden star 🌟 worth 50 points that also adds 3 seconds, bad "comets" ☄️ that cost a life if clicked, auto-pause when the browser tab is hidden (the `visibilitychange` event), or combo points for catching stars quickly in a row.'
  },
  explorer: {
    note: '**Milestone version:** one star only. It appears at a random position, and when you click it you get 10 points and it jumps somewhere new. Add a 30-second countdown with `setInterval` and a simple "Time\'s up!" message. Once that works, add fading stars and lives (Steps 5–7), then levels, pause and the high score.'
  },
  challenger: {
    note: '**Stretch feature — the golden star:** about 1 in 10 stars should be a golden 🌟 that lives only half as long but is worth 50 points and adds 3 seconds to the clock. Store a `type` in each star object, choose it with `Math.random() < 0.1`, give it its own CSS class, and handle the bonus in `catchStar`. Make sure a missed golden star still costs only one life.'
  },
  extensions: [
    'Add a rare golden star 🌟 worth 50 points that also adds 3 seconds.',
    'Add comets ☄️ that you must NOT click — clicking one costs a life.',
    'Pause automatically when the browser tab is hidden, using the `visibilitychange` event and `document.hidden`.',
    'Add a combo: catching stars less than half a second apart doubles their points, with a "Combo x2!" pop.',
    'Keep a top-5 leaderboard with names in localStorage, saved as JSON.',
    'Add sound effects using the Web Audio API (search for "Web Audio API beep") with a mute button.'
  ],
  quiz: [
    {
      q: 'What is the difference between `setInterval(tick, 1000)` and `setTimeout(tick, 1000)`?',
      options: ['There is no difference', 'setTimeout repeats; setInterval runs once', 'setInterval repeats every second until cleared; setTimeout runs once', 'setInterval waits 1000 seconds'],
      answer: 2,
      hint: 'Which one is used for the countdown that ticks every second?',
      explain: '`setInterval` calls `tick` again and again every 1000 ms until `clearInterval` stops it. `setTimeout` calls it once, after 1000 ms.'
    },
    {
      q: 'Why does the game keep the number returned by `setInterval` in `countdownTimer`?',
      options: ['To show it on the screen', 'So `clearInterval(countdownTimer)` can stop that interval later', 'To make the timer run faster', 'Because setInterval will not work otherwise'],
      answer: 1,
      hint: 'How do you stop an interval?',
      explain: 'Every timer has an id. Without keeping it, there is no way to tell `clearInterval` which timer to stop — and it would run for ever.'
    },
    {
      q: 'Which values can `randomBetween(0, 4)` give?',
      code: `function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}`,
      options: ['0, 1, 2 or 3', '1, 2, 3 or 4', 'Any decimal from 0 to 4', '0, 1, 2, 3 or 4'],
      answer: 3,
      hint: '`Math.random() * 5` is from 0 up to (not including) 5. Then round down.',
      explain: '`Math.random() * 5` is between 0 and 4.999…, and `Math.floor` gives 0, 1, 2, 3 or 4. Adding `min` (0) changes nothing, so both ends are included.'
    },
    {
      q: 'What does this print?',
      code: `const level = 5;
const life = Math.max(600, 1800 - (level - 1) * 130);
console.log(life);`,
      options: ['1280', '1150', '600', '1800'],
      answer: 0,
      hint: 'Work out the brackets first: (5 - 1) × 130.',
      explain: '(5 − 1) × 130 = 520, and 1800 − 520 = 1280. That is bigger than 600, so `Math.max` gives 1280 — a level-5 star lives for 1.28 seconds.'
    },
    {
      q: 'You click a star and it disappears, but a moment later you still lose a life. What is the most likely bug?',
      options: ['The score was not updated', 'The star\'s `setTimeout` was not cancelled with `clearTimeout`', 'The star was the wrong size', 'The high score was not saved'],
      answer: 1,
      hint: 'Which function takes away a life — and what makes it run?',
      explain: 'Each star\'s own timer calls `missStar` when its time is up. Removing the button does not stop that timer, so `removeStar` must call `clearTimeout(star.timer)`.'
    }
  ],
  flashcards: [
    { front: 'setInterval vs setTimeout', back: 'setInterval repeats every N ms until clearInterval; setTimeout runs once after N ms (cancel with clearTimeout).' },
    { front: 'What is a state machine?', back: 'A plan where the program is always in one named state (ready, playing, paused, over) and only certain moves between states are allowed.' },
    { front: 'Random whole number from min to max', back: '`Math.floor(Math.random() * (max - min + 1)) + min`' },
    { front: 'setTimeout chain', back: 'Each timeout schedules the next one, so the delay can change every time (e.g. faster at higher levels).' }
  ],
  summary: [
    'The game is a **state machine**: ready, playing, paused, over — every function checks the state before acting.',
    '`setInterval` drives the countdown; a **setTimeout chain** spawns stars faster as levels rise; each star has its own fade-away `setTimeout`.',
    'Every timer returns an **id** — keep it and cancel it with `clearInterval` / `clearTimeout`, or "ghost" timers cause bugs.',
    'Stars are `{ element, timer }` objects in an array, placed with random `left`/`top` values that keep them inside the game area.',
    'The high score is saved in localStorage as text and checked with `Number.isFinite` when it is loaded.'
  ]
});
