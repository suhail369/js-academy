JSA.project({
  id: 'l8-p',
  title: 'Interactive Scoreboard',
  emoji: '🏀',
  difficulty: 'Intermediate',
  story: 'The school basketball final is on Friday, and the old paper scoreboard has blown away in the wind! Coach Amir has asked you to build a digital scoreboard for the big screen: two teams, buttons for every kind of basket, a glowing highlight for whoever is winning and a giant banner when someone reaches the target score.',
  objective: 'Build a web-page scoreboard for two teams. Each team has +1, +2, +3 and −1 buttons. Scores can never go below zero, the leading team is highlighted with a CSS class, a winner banner appears when a team reaches the target score (and scoring stops), and a reset button starts a new game. It practises the whole of Level 8: grabbing elements, changing text and classes, event listeners and the state → render pattern.',
  concepts: ['getElementById and querySelectorAll', 'textContent', 'classList add / remove', 'addEventListener', 'state in an object', 'a render() function', 'if / else if / else', 'functions with parameters', 'bracket notation for objects', 'disabled buttons'],
  requirements: [
    'The page shows two teams with their names and scores, starting at 0, and the target score (21).',
    'Each team has four buttons: +1, +2, +3 and −1, which change only that team\'s score.',
    'A score can never go below 0 — pressing −1 at 0 leaves it at 0.',
    'The team that is ahead gets the CSS class `leader` (highlighted). When the scores are level, neither team has it.',
    'A status line says who is leading and by how much (for example "🦁 Lions lead by 4"), "All square at 6!" for a tie, or "Tip-off! Let\'s play." at 0–0.',
    'When a team reaches 21 or more, a banner shows "🏆 [team] win!", and all the score buttons are disabled.',
    'The Reset button sets both scores to 0, hides the banner and enables the buttons again.',
    'The code is organised in the five sections: elements, state, functions, listeners, first render.'
  ],
  steps: [
    {
      title: '1. Look at the HTML and CSS',
      text: 'The starter page already has everything you need: two team boxes (`team-a` and `team-b`), score paragraphs (`score-a`, `score-b`), eight score buttons with ids like `a-plus2` and `b-minus1`, a hidden `winner-banner`, a `status` line and a `reset` button. Read the CSS too: `.leader` makes a team glow, and `.hidden` hides the banner. Your job is only the JavaScript.'
    },
    {
      title: '2. Set up the state',
      text: 'Keep everything about the game in one object. `a` and `b` are the scores, and `winner` is `""` until somebody wins, then `"a"` or `"b"`. A second object holds the team names so messages can use them.',
      code: `const target = 21;
const game = { a: 0, b: 0, winner: "" };
const names = { a: "🦁 Lions", b: "🦈 Sharks" };`
    },
    {
      title: '3. Write changeScore(team, points)',
      text: 'One function handles **every** score button. `team` is `"a"` or `"b"`, so `game[team]` (bracket notation from Level 7) is the right team\'s score. Stop straight away if the game already has a winner. Add the points, fix any negative score, check for a winner, then render.',
      code: `function changeScore(team, points) {
  if (game.winner !== "") {
    return;
  }
  game[team] = game[team] + points;
  if (game[team] < 0) {
    game[team] = 0;
  }
  if (game[team] >= target) {
    game.winner = team;
  }
  render();
}`
    },
    {
      title: '4. Connect the eight buttons with a helper',
      text: 'Instead of writing eight nearly identical listeners, write a `connect` helper that links one button id to one team and one number of points. Then each button needs just one line.',
      code: `function connect(id, team, points) {
  document.getElementById(id).addEventListener("click", function () {
    changeScore(team, points);
  });
}

connect("a-plus1", "a", 1);
connect("a-minus1", "a", -1);`
    },
    {
      title: '5. Write render(): scores and the leader',
      text: 'Show both scores. Then remove the `leader` class from **both** teams and add it back only to the team that is ahead. Removing first makes sure only one team can ever glow. Use `if` / `else if` / `else` to write the status line too.',
      code: `scoreA.textContent = game.a;
scoreB.textContent = game.b;

teamA.classList.remove("leader");
teamB.classList.remove("leader");
if (game.a > game.b) {
  teamA.classList.add("leader");
  statusText.textContent = names.a + " lead by " + (game.a - game.b);
}`
    },
    {
      title: '6. Finish render(): the banner and the buttons',
      text: 'If there is no winner, hide the banner with the `hidden` class. Otherwise fill it with the winner\'s name and show it. Then loop over every `.score-btn` and set `disabled` to `true` when the game is over, `false` otherwise.',
      code: `document.querySelectorAll(".score-btn").forEach(function (button) {
  button.disabled = game.winner !== "";
});`
    },
    {
      title: '7. Reset and the first render',
      text: 'Write `resetGame()`: put both scores back to 0, set `winner` to `""` and call `render()`. Connect it to the reset button. Finally, call `render();` at the very bottom so the page shows the starting state. Then test everything: try to go below zero, make a tie, win the game, and reset.'
    }
  ],
  starter: {
    html: `<div class="scoreboard">
  <h1>🏀 Super Scoreboard</h1>
  <p class="target">First to <span id="target">21</span> wins!</p>
  <div id="winner-banner" class="banner hidden"></div>
  <div class="teams">
    <div id="team-a" class="team">
      <h2>🦁 Lions</h2>
      <p id="score-a" class="score">0</p>
      <div class="buttons">
        <button id="a-plus1" class="score-btn">+1</button>
        <button id="a-plus2" class="score-btn">+2</button>
        <button id="a-plus3" class="score-btn">+3</button>
        <button id="a-minus1" class="score-btn minus">−1</button>
      </div>
    </div>
    <div id="team-b" class="team">
      <h2>🦈 Sharks</h2>
      <p id="score-b" class="score">0</p>
      <div class="buttons">
        <button id="b-plus1" class="score-btn">+1</button>
        <button id="b-plus2" class="score-btn">+2</button>
        <button id="b-plus3" class="score-btn">+3</button>
        <button id="b-minus1" class="score-btn minus">−1</button>
      </div>
    </div>
  </div>
  <p id="status">Tip-off! Let's play.</p>
  <button id="reset" class="reset">🔄 Reset game</button>
</div>`,
    css: `body { font-family: sans-serif; background: #1d1f3a; color: #ffffff; margin: 0; padding: 16px; }
.scoreboard { max-width: 560px; margin: 0 auto; text-align: center; }
h1 { margin: 0 0 4px; color: #ffb703; }
.target { margin: 0 0 12px; color: #c9cbe8; }
.teams { display: flex; gap: 12px; justify-content: center; }
.team { flex: 1; background: #2c2f57; border: 4px solid #2c2f57; border-radius: 16px; padding: 12px; transition: all 0.3s; }
.team h2 { margin: 0; font-size: 22px; }
.score { font-size: 64px; font-weight: bold; margin: 8px 0; }
.leader { border-color: #ffb703; box-shadow: 0 0 18px #ffb703; }
.buttons button { font-size: 18px; padding: 8px 10px; margin: 2px; border: none; border-radius: 8px; background: #4cc9f0; color: #1d1f3a; font-weight: bold; cursor: pointer; }
.buttons .minus { background: #f28482; }
.buttons button:disabled { opacity: 0.35; cursor: not-allowed; }
.banner { background: #ffb703; color: #1d1f3a; font-size: 28px; font-weight: bold; padding: 12px; border-radius: 12px; margin-bottom: 12px; }
.hidden { display: none; }
#status { font-size: 20px; margin: 14px 0; }
.reset { font-size: 16px; padding: 8px 16px; border-radius: 8px; border: none; background: #ffffff; color: #1d1f3a; cursor: pointer; }`,
    js: `// ===== 1. Elements =====
const scoreA = document.getElementById("score-a");
const scoreB = document.getElementById("score-b");
// TODO: grab team-a, team-b, winner-banner, status and reset

// ===== 2. State =====
const target = 21;
const game = { a: 0, b: 0, winner: "" };
const names = { a: "🦁 Lions", b: "🦈 Sharks" };

// ===== 3. Functions =====
function render() {
  scoreA.textContent = game.a;
  scoreB.textContent = game.b;
  // TODO: give the "leader" class to the team that is ahead (and only that team)
  // TODO: write the status line (lead / tie / tip-off)
  // TODO: show or hide the winner banner
  // TODO: disable the score buttons when there is a winner
}

function changeScore(team, points) {
  // TODO: stop if there is already a winner
  // TODO: add points to game[team], never let it go below 0
  // TODO: if it reaches the target, this team is the winner
  // TODO: render
}

function resetGame() {
  // TODO: scores back to 0, no winner, render
}

// ===== 4. Event listeners =====
function connect(id, team, points) {
  document.getElementById(id).addEventListener("click", function () {
    changeScore(team, points);
  });
}

connect("a-plus1", "a", 1);
// TODO: connect the other seven score buttons and the reset button

// ===== 5. First render =====
render();`
  },
  hints: [
    'Use bracket notation so one function works for both teams: `game[team]` is `game.a` when `team` is `"a"`.',
    'For "never below zero", subtract first and then fix it: `if (game[team] < 0) { game[team] = 0; }`.',
    'To highlight only the leader, remove `leader` from **both** teams first, then add it to the one that is ahead.',
    'Put brackets around the difference when joining it into text: `" lead by " + (game.a - game.b)`. Without them, `+` would join strings before subtracting.',
    'A comparison like `game.winner !== ""` gives `true` or `false` — perfect for `button.disabled`.',
    'Stuck on the banner? Remember `banner.classList.remove("hidden")` shows it and `banner.classList.add("hidden")` hides it again.'
  ],
  solution: {
    html: `<div class="scoreboard">
  <h1>🏀 Super Scoreboard</h1>
  <p class="target">First to <span id="target">21</span> wins!</p>
  <div id="winner-banner" class="banner hidden"></div>
  <div class="teams">
    <div id="team-a" class="team">
      <h2>🦁 Lions</h2>
      <p id="score-a" class="score">0</p>
      <div class="buttons">
        <button id="a-plus1" class="score-btn">+1</button>
        <button id="a-plus2" class="score-btn">+2</button>
        <button id="a-plus3" class="score-btn">+3</button>
        <button id="a-minus1" class="score-btn minus">−1</button>
      </div>
    </div>
    <div id="team-b" class="team">
      <h2>🦈 Sharks</h2>
      <p id="score-b" class="score">0</p>
      <div class="buttons">
        <button id="b-plus1" class="score-btn">+1</button>
        <button id="b-plus2" class="score-btn">+2</button>
        <button id="b-plus3" class="score-btn">+3</button>
        <button id="b-minus1" class="score-btn minus">−1</button>
      </div>
    </div>
  </div>
  <p id="status">Tip-off! Let's play.</p>
  <button id="reset" class="reset">🔄 Reset game</button>
</div>`,
    css: `body { font-family: sans-serif; background: #1d1f3a; color: #ffffff; margin: 0; padding: 16px; }
.scoreboard { max-width: 560px; margin: 0 auto; text-align: center; }
h1 { margin: 0 0 4px; color: #ffb703; }
.target { margin: 0 0 12px; color: #c9cbe8; }
.teams { display: flex; gap: 12px; justify-content: center; }
.team { flex: 1; background: #2c2f57; border: 4px solid #2c2f57; border-radius: 16px; padding: 12px; transition: all 0.3s; }
.team h2 { margin: 0; font-size: 22px; }
.score { font-size: 64px; font-weight: bold; margin: 8px 0; }
.leader { border-color: #ffb703; box-shadow: 0 0 18px #ffb703; }
.buttons button { font-size: 18px; padding: 8px 10px; margin: 2px; border: none; border-radius: 8px; background: #4cc9f0; color: #1d1f3a; font-weight: bold; cursor: pointer; }
.buttons .minus { background: #f28482; }
.buttons button:disabled { opacity: 0.35; cursor: not-allowed; }
.banner { background: #ffb703; color: #1d1f3a; font-size: 28px; font-weight: bold; padding: 12px; border-radius: 12px; margin-bottom: 12px; }
.hidden { display: none; }
#status { font-size: 20px; margin: 14px 0; }
.reset { font-size: 16px; padding: 8px 16px; border-radius: 8px; border: none; background: #ffffff; color: #1d1f3a; cursor: pointer; }`,
    js: `// ===== 1. Elements =====
const scoreA = document.getElementById("score-a");
const scoreB = document.getElementById("score-b");
const teamA = document.getElementById("team-a");
const teamB = document.getElementById("team-b");
const banner = document.getElementById("winner-banner");
const statusText = document.getElementById("status");
const resetButton = document.getElementById("reset");

// ===== 2. State =====
const target = 21;
const game = { a: 0, b: 0, winner: "" };
const names = { a: "🦁 Lions", b: "🦈 Sharks" };

// ===== 3. Functions =====
function render() {
  // Scores and target
  scoreA.textContent = game.a;
  scoreB.textContent = game.b;
  document.getElementById("target").textContent = target;

  // Leader highlight and status line
  teamA.classList.remove("leader");
  teamB.classList.remove("leader");
  if (game.a > game.b) {
    teamA.classList.add("leader");
    statusText.textContent = names.a + " lead by " + (game.a - game.b);
  } else if (game.b > game.a) {
    teamB.classList.add("leader");
    statusText.textContent = names.b + " lead by " + (game.b - game.a);
  } else if (game.a === 0) {
    statusText.textContent = "Tip-off! Let's play.";
  } else {
    statusText.textContent = "All square at " + game.a + "!";
  }

  // Winner banner
  if (game.winner === "") {
    banner.classList.add("hidden");
  } else {
    banner.textContent = "🏆 " + names[game.winner] + " win!";
    banner.classList.remove("hidden");
  }

  // Score buttons only work while nobody has won
  document.querySelectorAll(".score-btn").forEach(function (button) {
    button.disabled = game.winner !== "";
  });
}

function changeScore(team, points) {
  if (game.winner !== "") {
    return;
  }
  game[team] = game[team] + points;
  if (game[team] < 0) {
    game[team] = 0;
  }
  if (game[team] >= target) {
    game.winner = team;
  }
  render();
}

function resetGame() {
  game.a = 0;
  game.b = 0;
  game.winner = "";
  render();
}

// ===== 4. Event listeners =====
function connect(id, team, points) {
  document.getElementById(id).addEventListener("click", function () {
    changeScore(team, points);
  });
}

connect("a-plus1", "a", 1);
connect("a-plus2", "a", 2);
connect("a-plus3", "a", 3);
connect("a-minus1", "a", -1);
connect("b-plus1", "b", 1);
connect("b-plus2", "b", 2);
connect("b-plus3", "b", 3);
connect("b-minus1", "b", -1);
resetButton.addEventListener("click", resetGame);

// ===== 5. First render =====
render();`,
    output: `Nothing is printed in the console — everything happens on the page.
- At the start both scores are 0, there is no highlight and the status says "Tip-off! Let's play.".
- Lions +3 and +2, Sharks +1: the scores show 5 and 1, the Lions box glows gold and the status says "🦁 Lions lead by 4".
- Sharks −1 twice: their score goes 1 → 0 → 0 (never negative).
- Sharks +2 then +3: the status says "All square at 5!" and neither team glows. Keep scoring for the Sharks and, once they pass the Lions, the Sharks box glows instead.
- When a team reaches 21 or more, the gold banner shows "🏆 🦈 Sharks win!" (or Lions) and all eight score buttons grey out.
- Reset: both scores go back to 0, the banner disappears and the buttons work again.`
  },
  explanation: [
    {
      title: 'One object holds the whole game',
      text: 'The state is the `game` object: two scores and a `winner` that is `""` until someone wins. Keeping it in one object makes it easy to see the whole game at a glance, and easy to reset. The team names live in their own `names` object, so messages can say "🦁 Lions" without typing the name in lots of places.',
      code: `const game = { a: 0, b: 0, winner: "" };
const names = { a: "🦁 Lions", b: "🦈 Sharks" };`
    },
    {
      title: 'One function for eight buttons',
      text: '`changeScore(team, points)` works for both teams and every button, thanks to **bracket notation**: when `team` is `"b"`, `game[team]` means `game.b`. It follows the handler rule exactly — change the state, then render. The guard at the top (`if (game.winner !== "") { return; }`) means no points can sneak in after the game is over, and the "below zero" check fixes the score straight after subtracting.',
      code: `game[team] = game[team] + points;
if (game[team] < 0) {
  game[team] = 0;
}`
    },
    {
      title: 'render() draws everything from the state',
      text: '`render` never decides *what happened* — it only draws *what is true now*. It writes the scores, works out the leader by comparing the two numbers, writes the status line, shows or hides the banner and enables or disables the buttons. Because it redraws everything every time, the page can never show a highlight or a banner that disagrees with the scores.'
    },
    {
      title: 'Only one leader at a time',
      text: 'Before adding the `leader` class, `render` removes it from **both** teams. Then exactly one team (or neither, in a tie) gets it back. Without the removal, a team that was leading earlier would keep glowing even after falling behind.',
      code: `teamA.classList.remove("leader");
teamB.classList.remove("leader");
if (game.a > game.b) {
  teamA.classList.add("leader");
}`
    },
    {
      title: 'Disabling buttons with a true/false value',
      text: '`game.winner !== ""` is `true` once someone has won and `false` otherwise. Setting every score button\'s `disabled` property to that value greys them all out at the end of a game and switches them back on after a reset — one line inside a `forEach`, no `if` needed.'
    },
    {
      title: 'The connect helper keeps listeners tidy',
      text: 'Eight score buttons would need eight copies of the same listener. The `connect(id, team, points)` helper writes the listener once; each button then takes one readable line, such as `connect("b-plus3", "b", 3);`. If you ever change how buttons work, you change it in one place.'
    }
  ],
  mistakes: [
    {
      title: 'Joining instead of subtracting in the status line',
      wrong: `statusText.textContent = names.a + " lead by " + game.a - game.b;`,
      right: `statusText.textContent = names.a + " lead by " + (game.a - game.b);`,
      why: 'JavaScript works left to right: it first joins the text and `game.a` into a string, then tries to subtract a number from that string, which gives `NaN`. Brackets make the subtraction happen first.'
    },
    {
      title: 'Forgetting to remove the old leader',
      wrong: `if (game.a > game.b) {
  teamA.classList.add("leader");
} else if (game.b > game.a) {
  teamB.classList.add("leader");
}`,
      right: `teamA.classList.remove("leader");
teamB.classList.remove("leader");
if (game.a > game.b) {
  teamA.classList.add("leader");
} else if (game.b > game.a) {
  teamB.classList.add("leader");
}`,
      why: 'Classes stay on until you remove them. Without the two `remove` lines, both teams end up glowing after the lead changes hands — and in a tie, the old leader keeps glowing.'
    },
    {
      title: 'Letting scores go negative',
      wrong: `game[team] = game[team] + points;
render();`,
      right: `game[team] = game[team] + points;
if (game[team] < 0) {
  game[team] = 0;
}
render();`,
      why: 'Pressing −1 at 0 would show −1, which makes no sense in basketball. Check straight after changing the score and fix it before rendering.'
    },
    {
      title: 'Using dot notation with a variable',
      wrong: `game.team = game.team + points;`,
      right: `game[team] = game[team] + points;`,
      why: '`game.team` looks for a property literally called "team", which does not exist (so you get `NaN`). To use the **value** inside the `team` variable (`"a"` or `"b"`) as the property name, you need brackets: `game[team]`.'
    }
  ],
  teacher: {
    overview: 'The Level 8 project pulls together every DOM skill: grabbing elements, `textContent`, `classList`, `addEventListener`, `disabled`, plus objects and bracket notation from Level 7 — all organised with the state → render pattern from Lesson 8.11. Success looks like: every rule in the requirements works, **and** they can explain why `render` redraws everything and why handlers only change the state.',
    script: [
      'Read the story together and act it out with a paper scoreboard: one student is the referee writing scores in a notebook (state), the other redraws a big scoreboard (render) after every change.',
      'Go through the requirements one by one and turn each into a test they will try at the end ("press −1 at zero", "make a tie", "reach 21").',
      'Open the starter. Ask them to point at each section heading. Run it: the +1 button for the Lions does nothing yet — ask why (`changeScore` is empty).',
      'Build `changeScore` together using steps 2 and 3. Discuss `game[team]` with a quick example in the console: `const t = "a"; console.log(game[t]);`.',
      'Let them connect the remaining buttons themselves with `connect(...)` lines and the reset button.',
      'Build `render` piece by piece: scores first (test), then the leader (test a lead change!), then the status line, then the banner and buttons.',
      'Run through every requirement test from step 2. Celebrate each tick, and fix anything that fails together, reading error messages calmly.',
      'Finish by asking each student to explain how one click travels through the code: listener → `changeScore` → state changes → `render` → page updates.'
    ],
    questionsToAsk: [
      'What is the state of this app? (The `game` object: score `a`, score `b` and `winner`.)',
      'What does `game[team]` mean when `team` is `"b"`? (`game.b` — the Sharks\' score.)',
      'Why does `render` remove the `leader` class from both teams first? (So only the current leader glows; classes stay until removed.)',
      'How does the game stop accepting points after someone wins? (`changeScore` returns early when there is a winner, and the buttons are disabled.)'
    ],
    watchFor: [
      'Writing `game.team` instead of `game[team]`.',
      'Missing brackets around the difference in the status text (`NaN` or joined numbers).',
      'Updating the page inside `changeScore` instead of in `render`.',
      'Forgetting to call `render()` at the end of `resetGame` or at the very bottom of the script.'
    ],
    explorerTips: 'Build it in milestones and test each one: (1) Lions +1 works; (2) all eight buttons work; (3) no negatives; (4) leader glow; (5) banner and reset. It is fine to leave the status line and disabled buttons until the end, or as a second session. Keep the paper scoreboard on the table.',
    challengerTips: 'Once the requirements pass, let them choose extensions: editable team names with an input box, a "target score" box, or a history of baskets. Ask them to keep every new feature inside the state → render pattern.'
  },
  explorer: {
    note: 'Explorer milestone: make a scoreboard where both teams have just **+1** and **−1** buttons, scores never go below 0, and Reset works. Then add the `leader` highlight. Once that is solid, add +2 and +3 (only two more `connect` lines each!) and finally the winner banner.'
  },
  challenger: {
    note: 'Challenger stretch: add an input box and a "Set target" button so the coach can choose the target score (validate it: a whole number from 5 to 100), and show a **history** list under the scoreboard (for example "🦈 Sharks +3") built from an array in the state, newest first, with an "Undo last basket" button that uses that history.'
  },
  extensions: [
    'Let users rename the teams with two input boxes (use `textContent` so names are shown safely).',
    'Add a "Set target" input so the winning score can be changed before the game starts — and validate it.',
    'Keep a history of every basket in an array and show it as a list; add an "Undo" button that removes the last basket.',
    'Add a third, smaller panel showing "Biggest lead so far" and which team had it.',
    'Add keyboard shortcuts: keys 1, 2, 3 add points to the Lions and 7, 8, 9 add points to the Sharks (use `event.key`).',
    'Make the leading team\'s score pulse with a CSS animation class that you add and remove in `render`.'
  ],
  quiz: [
    {
      q: 'How does the scoreboard stop a score going below 0?',
      options: ['It never subtracts', 'After changing the score, `if (game[team] < 0) { game[team] = 0; }`', 'The CSS hides negative numbers', 'It uses `textContent = ""`'],
      answer: 1,
      hint: 'Change first, then fix.',
      explain: 'Straight after adding the points (which might be −1), the code checks for a negative score and resets it to 0 before rendering.'
    },
    {
      q: 'Why does `render()` remove the `leader` class from both teams before adding it?',
      options: ['So only the team that is ahead right now is highlighted', 'Because `classList.add` does not work otherwise', 'To make the page load faster', 'To reset the scores'],
      answer: 0,
      hint: 'Classes stay on until something removes them.',
      explain: 'Without removing first, a team that led earlier would keep glowing after losing the lead.'
    },
    {
      q: 'If `team` is `"b"`, what does `game[team]` refer to?',
      options: ['A property literally called "team"', 'The whole `game` object', '`game.b` — the Sharks\' score', '`undefined` always'],
      answer: 2,
      hint: 'Brackets use the value inside the variable.',
      explain: 'Bracket notation uses the variable\'s value as the property name, so `game[team]` is `game.b`.'
    },
    {
      q: 'What does this line do?',
      code: 'button.disabled = game.winner !== "";',
      options: ['Always disables the button', 'Deletes the button', 'Changes the button text', 'Disables the button only when somebody has won'],
      answer: 3,
      hint: 'Work out the comparison first: is it true or false?',
      explain: 'The comparison is `true` once there is a winner (button disabled) and `false` otherwise (button enabled).'
    },
    {
      q: 'Why use a `connect(id, team, points)` helper for the buttons?',
      options: ['It is required by the browser', 'It avoids copying the same listener code eight times', 'It makes the buttons bigger', 'It removes the need for `changeScore`'],
      answer: 1,
      hint: 'Count the score buttons.',
      explain: 'The helper writes the listener once; each button then needs one short line. Fixes and changes happen in one place.'
    }
  ],
  flashcards: [
    { front: 'The handler rule in the scoreboard?', back: 'Change the state (`game`), then call `render()`.' },
    { front: 'How do you use a variable as a property name?', back: 'Bracket notation: `game[team]`.' },
    { front: 'How do you grey out a button?', back: '`button.disabled = true;` (and `false` to switch it back on).' }
  ],
  summary: [
    'The whole game lives in one state object; `render()` draws the scores, leader, status, banner and buttons from it.',
    'One `changeScore(team, points)` function handles every button using bracket notation, with guards for negatives and for a finished game.',
    'Remove a class from everyone before adding it to one element, so only the current leader is highlighted.',
    'A true/false comparison can switch `disabled` on and off for many buttons in one `forEach`.',
    'Small helpers like `connect` and clear sections keep a bigger program easy to read, test and extend.'
  ]
});
