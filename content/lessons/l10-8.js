JSA.project({
  id: 'l10-8',
  title: 'Quiz Application',
  emoji: '🧠',
  difficulty: 'Intermediate',
  story: 'The school science club wants a quiz for its open day — and they have asked YOU to build it! Visitors will answer questions one at a time, see straight away if they were right, learn a fun fact either way, and get a score at the end. Every round shuffles the questions, so nobody can just remember the order.',
  objective: 'Build "Brain Blast", a multiple-choice quiz app with a start screen, one question at a time, colour-coded right/wrong feedback with an explanation, a live score, a progress bar, a results screen with a percentage and a message, a Play again button and fair question shuffling. It practises arrays of objects, DOM building, events, state variables, template literals and the Fisher–Yates shuffle.',
  concepts: ['arrays of objects', 'state variables', 'createElement and event listeners', 'classList (add / remove)', 'template literals', 'spread to copy an array', 'Fisher–Yates shuffle', 'Math.random / Math.floor / Math.round'],
  requirements: [
    'The questions are stored in an array of objects, each with `question`, `options` (4 answers), `answer` (the index of the right option) and `explanation`.',
    'A start screen shows how many questions there are and a **Start** button.',
    'Only one question is shown at a time, with one button per option.',
    'Clicking an option shows instantly whether it was right (green) or wrong (red), always highlights the correct answer, and shows the explanation.',
    'Each question can only be answered once — extra clicks do nothing.',
    'A score and a "Question X of Y" label are shown, and a progress bar fills up as questions are answered.',
    'After the last question, a results screen shows the score, the percentage and a message that depends on how well you did.',
    '**Play again** restarts the quiz with the questions in a new random order (a fair Fisher–Yates shuffle).'
  ],
  steps: [
    {
      title: 'Step 1 — Write the questions as an array of objects',
      text: 'A quiz is really just **data**. Each question is an object with four properties. `options` is an array of four answers, and `answer` is the **index** of the right one — remember, indexes start at 0, so `answer: 1` means the second option. The starter gives you three questions. Add at least three more of your own (favourite sport, animals, games, space…). Double-check every fact — a quiz with a wrong answer is no fun!',
      code: `const QUESTIONS = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: 1, // "Mars" is at index 1
    explanation: "Mars is covered in dust that contains iron oxide — rust! That gives it a reddish colour."
  }
  // ...more questions
];`
    },
    {
      title: 'Step 2 — Grab the elements',
      text: 'The page has three **screens** (sections): start, quiz and results. Grab each screen, plus everything inside them you will need to change: the question text, the box for the option buttons, the feedback line, the Next button, the progress text, the score, the progress bar fill and the results parts. Use `document.getElementById()` for each and store it in a `const`.',
      code: `const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");
const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options");
// ...and the rest`
    },
    {
      title: 'Step 3 — The quiz\'s memory (state)',
      text: 'The quiz needs to remember four things while it runs: this round\'s questions (in shuffled order), **which** question we are on, the score so far, and whether the current question has been answered yet. These are `let` variables because they change.',
      code: `let questions = [];    // this round's questions, shuffled
let currentIndex = 0;  // which question we are on (0 = the first)
let score = 0;
let answered = false;  // has this question been answered yet?`
    },
    {
      title: 'Step 4 — Switch between screens',
      text: 'Only one screen should be visible at a time. The CSS has a class `.hidden { display: none !important; }`. Write `showScreen(screen)`: first add `hidden` to **all three** screens, then remove it from the one you want. Now one line like `showScreen(quizScreen);` swaps the view.',
      code: `function showScreen(screen) {
  [startScreen, quizScreen, resultsScreen].forEach((s) => {
    s.classList.add("hidden");
  });
  screen.classList.remove("hidden");
}`
    },
    {
      title: 'Step 5 — Shuffle fairly (Fisher–Yates)',
      text: 'Imagine the questions as cards in a row. **Start at the last card.** Pick a random position from the start up to and including that card, and swap the two cards. That last spot is now finished. Step one place to the left and repeat, until you reach the front. This is the **Fisher–Yates shuffle**, and it gives every possible order exactly the same chance. Two details matter:\n- `Math.floor(Math.random() * (i + 1))` gives a whole number from `0` to `i` — **including** `i`, so a card is allowed to stay where it is.\n- We shuffle a **copy** (`[...list]`) so the original `QUESTIONS` array is never changed.\nThe swap uses a spare variable — just like the swap puzzle from Level 2!',
      code: `function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // 0 up to i
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}`
    },
    {
      title: 'Step 6 — Start the quiz',
      text: '`startQuiz()` sets everything back to the beginning: a freshly shuffled list, question 0, score 0. Then it switches to the quiz screen and shows the first question. Because it resets everything, the **same function** can be used for "Play again".',
      code: `function startQuiz() {
  questions = shuffle(QUESTIONS);
  currentIndex = 0;
  score = 0;
  showScreen(quizScreen);
  showQuestion();
}`
    },
    {
      title: 'Step 7 — Show one question',
      text: 'Get the current question with `questions[currentIndex]`. Update the "Question 2 of 8" label and the score, put the question text in, clear any old feedback and hide the Next button. Then **empty** the options box and make one `<button>` per option with `forEach`. The callback gets each option *and its index* — pass that index to `checkAnswer`, because we compare **numbers**, not words.',
      code: `current.options.forEach((option, index) => {
  const button = document.createElement("button");
  button.className = "option-btn";
  button.textContent = option;
  button.addEventListener("click", () => checkAnswer(index));
  optionsBox.appendChild(button);
});`
    },
    {
      title: 'Step 8 — Check the answer',
      text: 'First the **guard**: if `answered` is already true, `return` straight away — no double scoring! Then set it to true. Loop over all the option buttons: disable each one and add the `correct` class to the right answer (so players always learn it). If the chosen index matches `current.answer`, add 1 to the score and show a green ✅ message; otherwise colour the chosen button with `wrong` and show a red ❌ message. Both messages include the explanation.',
      code: `if (chosenIndex === current.answer) {
  score++;
  feedback.textContent = \`✅ Correct! \${current.explanation}\`;
  feedback.classList.add("good");
} else {
  buttons[chosenIndex].classList.add("wrong");
  feedback.textContent = \`❌ Not quite. \${current.explanation}\`;
  feedback.classList.add("bad");
}`
    },
    {
      title: 'Step 9 — Progress bar and the Next button',
      text: 'The progress bar is a coloured `<div>` inside a grey one. Its width is a percentage: questions done ÷ total × 100. Write `setProgress(done)` and call it with `currentIndex` when a question appears and with `currentIndex + 1` once it is answered — the CSS `transition` makes it slide smoothly. After answering, show the Next button (its text says "See my results" on the last question). `nextQuestion()` adds 1 to `currentIndex` and either shows the next question or the results.',
      code: `function setProgress(done) {
  const percent = (done / questions.length) * 100;
  progressFill.style.width = \`\${percent}%\`;
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}`
    },
    {
      title: 'Step 10 — The results screen',
      text: 'Work out the percentage with `Math.round((score / questions.length) * 100)` so you get a whole number. Write a function that chooses an emoji and a message from the percentage using `if / else if` — check the **highest** band first. Fill in the results screen and switch to it.',
      code: `function getResult(percent) {
  if (percent === 100) {
    return { emoji: "🏆", message: "Perfect score! You are a quiz legend!" };
  } else if (percent >= 75) {
    return { emoji: "🌟", message: "Brilliant! You really know your stuff." };
  }
  // ...more bands
}`
    },
    {
      title: 'Step 11 — Connect the buttons and test',
      text: 'Add click listeners: **Start** and **Play again** both call `startQuiz`, and **Next** calls `nextQuestion`. Show the number of questions on the start screen. Then test every path:\n- Get one right and one wrong — are the colours and explanations correct?\n- Click an option twice quickly — does the score only go up once?\n- Finish the quiz — is the percentage right? (6 out of 8 should say 75%.)\n- Play again — are the questions in a different order?',
      code: `startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);
questionCount.textContent = QUESTIONS.length;`
    }
  ],
  starter: {
    html: `<main class="quiz-app">
  <!-- Screen 1: start -->
  <section id="start-screen" class="screen">
    <div class="big-emoji">🧠</div>
    <h1>Brain Blast Quiz</h1>
    <p class="intro">Space, nature, sport and code — how much do you know?</p>
    <p class="intro"><span id="question-count">0</span> questions · one try each</p>
    <button id="start-btn" class="btn">Start quiz ▶</button>
  </section>

  <!-- Screen 2: the questions -->
  <section id="quiz-screen" class="screen hidden">
    <div class="top-bar">
      <span id="progress-text">Question 1 of 1</span>
      <span id="score-text">Score: 0</span>
    </div>
    <div class="progress"><div id="progress-fill" class="progress-fill"></div></div>
    <h2 id="question-text" class="question">The question appears here</h2>
    <div id="options" class="options"></div>
    <p id="feedback" class="feedback"></p>
    <button id="next-btn" class="btn hidden">Next question ➡️</button>
  </section>

  <!-- Screen 3: results -->
  <section id="results-screen" class="screen hidden">
    <div id="results-emoji" class="big-emoji">🏆</div>
    <h2>Quiz complete!</h2>
    <p id="results-score" class="results-score">You scored 0 out of 0</p>
    <p id="results-percent" class="results-percent">0%</p>
    <p id="results-message" class="results-message"></p>
    <button id="restart-btn" class="btn">Play again 🔁</button>
  </section>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 16px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #1e1b4b;
  background: linear-gradient(135deg, #c4b5fd, #f9a8d4);
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
.quiz-app {
  width: 100%;
  max-width: 560px;
  padding: 28px;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 14px 34px rgba(30, 27, 75, 0.2);
}
.screen { text-align: center; }
.hidden { display: none !important; }
.big-emoji { font-size: 4rem; line-height: 1.1; }
h1 { margin: 12px 0 8px; font-size: 2rem; }
h2 { margin: 12px 0; }
.intro { margin: 6px 0; color: #4c1d95; }
.btn {
  margin-top: 18px;
  padding: 12px 26px;
  font-size: 1.05rem;
  font-weight: bold;
  color: #ffffff;
  background: #7c3aed;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.1s, background 0.2s;
}
.btn:hover { background: #6d28d9; transform: translateY(-2px); }
.top-bar { display: flex; justify-content: space-between; font-weight: bold; color: #6d28d9; }
.progress { height: 12px; margin: 10px 0 18px; background: #ede9fe; border-radius: 999px; overflow: hidden; }
.progress-fill {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, #8b5cf6, #ec4899);
  border-radius: 999px;
  transition: width 0.4s ease;
}
.question { margin: 0 0 18px; font-size: 1.35rem; text-align: left; }
.options { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.option-btn {
  padding: 14px 12px;
  font-size: 1rem;
  text-align: left;
  color: #1e1b4b;
  background: #f5f3ff;
  border: 2px solid #ddd6fe;
  border-radius: 14px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}
.option-btn:hover:not(:disabled) { background: #ede9fe; border-color: #8b5cf6; }
.option-btn:disabled { cursor: default; }
.option-btn.correct { background: #dcfce7; border-color: #16a34a; color: #14532d; font-weight: bold; }
.option-btn.wrong { background: #fee2e2; border-color: #dc2626; color: #7f1d1d; }
.option-btn:disabled:not(.correct):not(.wrong) { opacity: 0.55; }
.feedback { min-height: 1.4em; margin: 16px 0 0; text-align: left; border-radius: 12px; }
.feedback.good { padding: 12px; background: #f0fdf4; color: #166534; }
.feedback.bad { padding: 12px; background: #fef2f2; color: #991b1b; }
.results-score { margin: 8px 0; font-size: 1.2rem; }
.results-percent { margin: 4px 0; font-size: 3rem; font-weight: bold; color: #7c3aed; }
.results-message { font-size: 1.1rem; color: #4c1d95; }
@media (max-width: 480px) {
  .quiz-app { padding: 20px; }
  .options { grid-template-columns: 1fr; }
}`,
    js: `// 🧠 Brain Blast Quiz — starter
// Each TODO number matches a step in the lesson.

// TODO 1: The questions. Add at least 3 more of your own!
// answer = the INDEX of the right option (0 = first, 1 = second...)
const QUESTIONS = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: 1,
    explanation: "Mars is covered in dust that contains iron oxide — rust! That gives it a reddish colour."
  },
  {
    question: "How many legs does a spider have?",
    options: ["6", "10", "8", "12"],
    answer: 2,
    explanation: "All spiders have 8 legs. Insects have 6, so spiders are not insects!"
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: 3,
    explanation: "The Pacific is the biggest and deepest ocean. It covers about a third of Earth's surface."
  }
];

// TODO 2: Grab the elements (screens, question text, options box, feedback,
// next button, progress text, score text, progress fill, results parts, buttons)


// TODO 3: The quiz's state
// let questions = [];  let currentIndex = 0;  let score = 0;  let answered = false;


// TODO 4: Show one screen and hide the other two
function showScreen(screen) {
}

// TODO 5: Fisher–Yates shuffle — return a shuffled COPY of the list
function shuffle(list) {
  return list;
}

// TODO 6: Start (or restart) the quiz
function startQuiz() {
}

// TODO 7: Show the current question and make a button for each option
function showQuestion() {
}

// TODO 8: Check the answer (guard first!), colour the buttons, show the explanation
function checkAnswer(chosenIndex) {
}

// TODO 9: Progress bar + moving to the next question
function setProgress(done) {
}

function nextQuestion() {
}

// TODO 10: The results screen (percentage + message)
function getResult(percent) {
}

function showResults() {
}

// TODO 11: Connect the Start, Next and Play again buttons
// and show QUESTIONS.length on the start screen
`
  },
  hints: [
    'Test `shuffle` on its own first: `console.log(shuffle([1, 2, 3, 4, 5]));` a few times. You should see different orders, and every number exactly once.',
    'If clicking an option does nothing, check you passed the **index** into `checkAnswer(index)` and that the listener is added inside the `forEach`.',
    'If the score goes up more than once per question, your guard is missing: `if (answered) { return; }` must be the first thing in `checkAnswer`, followed by `answered = true;`.',
    'If old option buttons pile up, you forgot to empty the box with `optionsBox.innerHTML = "";` before adding new buttons.',
    'If you get "Cannot read properties of undefined (reading \'question\')", `currentIndex` has gone past the end — check the `<` in `nextQuestion`.',
    'For the progress bar, log `percent` inside `setProgress` to check it goes 0 → 12.5 → 25 … → 100 for eight questions.'
  ],
  solution: {
    html: `<main class="quiz-app">
  <!-- Screen 1: start -->
  <section id="start-screen" class="screen">
    <div class="big-emoji">🧠</div>
    <h1>Brain Blast Quiz</h1>
    <p class="intro">Space, nature, sport and code — how much do you know?</p>
    <p class="intro"><span id="question-count">0</span> questions · one try each</p>
    <button id="start-btn" class="btn">Start quiz ▶</button>
  </section>

  <!-- Screen 2: the questions -->
  <section id="quiz-screen" class="screen hidden">
    <div class="top-bar">
      <span id="progress-text">Question 1 of 1</span>
      <span id="score-text">Score: 0</span>
    </div>
    <div class="progress"><div id="progress-fill" class="progress-fill"></div></div>
    <h2 id="question-text" class="question">The question appears here</h2>
    <div id="options" class="options"></div>
    <p id="feedback" class="feedback"></p>
    <button id="next-btn" class="btn hidden">Next question ➡️</button>
  </section>

  <!-- Screen 3: results -->
  <section id="results-screen" class="screen hidden">
    <div id="results-emoji" class="big-emoji">🏆</div>
    <h2>Quiz complete!</h2>
    <p id="results-score" class="results-score">You scored 0 out of 0</p>
    <p id="results-percent" class="results-percent">0%</p>
    <p id="results-message" class="results-message"></p>
    <button id="restart-btn" class="btn">Play again 🔁</button>
  </section>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 16px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #1e1b4b;
  background: linear-gradient(135deg, #c4b5fd, #f9a8d4);
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
.quiz-app {
  width: 100%;
  max-width: 560px;
  padding: 28px;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 14px 34px rgba(30, 27, 75, 0.2);
}
.screen { text-align: center; }
.hidden { display: none !important; }
.big-emoji { font-size: 4rem; line-height: 1.1; }
h1 { margin: 12px 0 8px; font-size: 2rem; }
h2 { margin: 12px 0; }
.intro { margin: 6px 0; color: #4c1d95; }
.btn {
  margin-top: 18px;
  padding: 12px 26px;
  font-size: 1.05rem;
  font-weight: bold;
  color: #ffffff;
  background: #7c3aed;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.1s, background 0.2s;
}
.btn:hover { background: #6d28d9; transform: translateY(-2px); }
.top-bar { display: flex; justify-content: space-between; font-weight: bold; color: #6d28d9; }
.progress { height: 12px; margin: 10px 0 18px; background: #ede9fe; border-radius: 999px; overflow: hidden; }
.progress-fill {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, #8b5cf6, #ec4899);
  border-radius: 999px;
  transition: width 0.4s ease;
}
.question { margin: 0 0 18px; font-size: 1.35rem; text-align: left; }
.options { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.option-btn {
  padding: 14px 12px;
  font-size: 1rem;
  text-align: left;
  color: #1e1b4b;
  background: #f5f3ff;
  border: 2px solid #ddd6fe;
  border-radius: 14px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}
.option-btn:hover:not(:disabled) { background: #ede9fe; border-color: #8b5cf6; }
.option-btn:disabled { cursor: default; }
.option-btn.correct { background: #dcfce7; border-color: #16a34a; color: #14532d; font-weight: bold; }
.option-btn.wrong { background: #fee2e2; border-color: #dc2626; color: #7f1d1d; }
.option-btn:disabled:not(.correct):not(.wrong) { opacity: 0.55; }
.feedback { min-height: 1.4em; margin: 16px 0 0; text-align: left; border-radius: 12px; }
.feedback.good { padding: 12px; background: #f0fdf4; color: #166534; }
.feedback.bad { padding: 12px; background: #fef2f2; color: #991b1b; }
.results-score { margin: 8px 0; font-size: 1.2rem; }
.results-percent { margin: 4px 0; font-size: 3rem; font-weight: bold; color: #7c3aed; }
.results-message { font-size: 1.1rem; color: #4c1d95; }
@media (max-width: 480px) {
  .quiz-app { padding: 20px; }
  .options { grid-template-columns: 1fr; }
}`,
    js: `// 🧠 Brain Blast Quiz

// ---------- 1. The questions ----------
// answer = the INDEX of the right option (0 = first option)
const QUESTIONS = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: 1,
    explanation: "Mars is covered in dust that contains iron oxide — rust! That gives it a reddish colour."
  },
  {
    question: "How many legs does a spider have?",
    options: ["6", "10", "8", "12"],
    answer: 2,
    explanation: "All spiders have 8 legs. Insects have 6, so spiders are not insects!"
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: 3,
    explanation: "The Pacific is the biggest and deepest ocean. It covers about a third of Earth's surface."
  },
  {
    question: "In JavaScript, which keyword makes a variable that cannot be given a new value?",
    options: ["const", "let", "var", "fixed"],
    answer: 0,
    explanation: "A const variable cannot be reassigned. Use let when the value needs to change."
  },
  {
    question: "Which gas do plants take in from the air to make their food?",
    options: ["Oxygen", "Carbon dioxide", "Helium", "Nitrogen"],
    answer: 1,
    explanation: "Plants use carbon dioxide, water and sunlight to make sugar — and they give out oxygen."
  },
  {
    question: "How many players does each football team have on the pitch at once?",
    options: ["9", "7", "11", "15"],
    answer: 2,
    explanation: "Each team has 11 players on the pitch, including the goalkeeper."
  },
  {
    question: "Which is the fastest land animal?",
    options: ["Lion", "Horse", "Greyhound", "Cheetah"],
    answer: 3,
    explanation: "A cheetah can sprint at around 100 km/h — but only for short bursts."
  },
  {
    question: "How many sides does a hexagon have?",
    options: ["6", "5", "7", "8"],
    answer: 0,
    explanation: "Hex means six. The cells in a honeycomb are hexagons!"
  }
];

// ---------- 2. Grab the elements ----------
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");
const questionCount = document.getElementById("question-count");
const startBtn = document.getElementById("start-btn");
const progressText = document.getElementById("progress-text");
const scoreText = document.getElementById("score-text");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const resultsEmoji = document.getElementById("results-emoji");
const resultsScore = document.getElementById("results-score");
const resultsPercent = document.getElementById("results-percent");
const resultsMessage = document.getElementById("results-message");
const restartBtn = document.getElementById("restart-btn");

// ---------- 3. The quiz's state ----------
let questions = [];    // this round's questions, in shuffled order
let currentIndex = 0;  // which question we are on
let score = 0;
let answered = false;  // has the current question been answered?

// ---------- 4. Switching screens ----------
function showScreen(screen) {
  [startScreen, quizScreen, resultsScreen].forEach((s) => {
    s.classList.add("hidden");
  });
  screen.classList.remove("hidden");
}

// ---------- 5. Fisher–Yates shuffle ----------
// Start at the last card, swap it with a random card from 0 up to it,
// then move one step left. Every order is equally likely.
function shuffle(list) {
  const copy = [...list]; // never change the original array
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // a whole number from 0 to i
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// ---------- 6. Starting (and restarting) ----------
function startQuiz() {
  questions = shuffle(QUESTIONS);
  currentIndex = 0;
  score = 0;
  showScreen(quizScreen);
  showQuestion();
}

// ---------- 7. Showing a question ----------
function showQuestion() {
  const current = questions[currentIndex];
  answered = false;

  progressText.textContent = \`Question \${currentIndex + 1} of \${questions.length}\`;
  scoreText.textContent = \`Score: \${score}\`;
  setProgress(currentIndex);
  questionText.textContent = current.question;

  // clear the last question's feedback
  feedback.textContent = "";
  feedback.className = "feedback";
  nextBtn.classList.add("hidden");

  // one button per option
  optionsBox.innerHTML = "";
  current.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(index));
    optionsBox.appendChild(button);
  });
}

// ---------- 8. Checking the answer ----------
function checkAnswer(chosenIndex) {
  if (answered) {
    return; // only one try per question
  }
  answered = true;

  const current = questions[currentIndex];
  const buttons = optionsBox.querySelectorAll(".option-btn");

  // lock every button and always show the right answer
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === current.answer) {
      button.classList.add("correct");
    }
  });

  if (chosenIndex === current.answer) {
    score++;
    feedback.textContent = \`✅ Correct! \${current.explanation}\`;
    feedback.classList.add("good");
  } else {
    buttons[chosenIndex].classList.add("wrong");
    feedback.textContent = \`❌ Not quite. \${current.explanation}\`;
    feedback.classList.add("bad");
  }

  scoreText.textContent = \`Score: \${score}\`;
  setProgress(currentIndex + 1);

  // the last question leads to the results instead
  if (currentIndex === questions.length - 1) {
    nextBtn.textContent = "See my results 🏁";
  } else {
    nextBtn.textContent = "Next question ➡️";
  }
  nextBtn.classList.remove("hidden");
  nextBtn.focus();
}

// ---------- 9. Progress bar and moving on ----------
function setProgress(done) {
  const percent = (done / questions.length) * 100;
  progressFill.style.width = \`\${percent}%\`;
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

// ---------- 10. Results ----------
function getResult(percent) {
  if (percent === 100) {
    return { emoji: "🏆", message: "Perfect score! You are a quiz legend!" };
  } else if (percent >= 75) {
    return { emoji: "🌟", message: "Brilliant! You really know your stuff." };
  } else if (percent >= 50) {
    return { emoji: "👍", message: "Good effort! Have another go to beat your score." };
  } else {
    return { emoji: "📚", message: "Keep learning — every quiz makes your brain stronger!" };
  }
}

function showResults() {
  const percent = Math.round((score / questions.length) * 100);
  const result = getResult(percent);

  resultsEmoji.textContent = result.emoji;
  resultsScore.textContent = \`You scored \${score} out of \${questions.length}\`;
  resultsPercent.textContent = \`\${percent}%\`;
  resultsMessage.textContent = result.message;
  showScreen(resultsScreen);
}

// ---------- 11. Connect the buttons ----------
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

questionCount.textContent = QUESTIONS.length;`,
    output: 'A purple quiz card. The start screen says "8 questions · one try each". After clicking Start, one question appears with four answer buttons, "Question 1 of 8" and "Score: 0". Clicking an answer turns the right one green (and your choice red if it was wrong), shows an explanation and a Next button, and the progress bar slides forward. After question 8 the results screen shows something like "You scored 6 out of 8", "75%", 🌟 and "Brilliant! You really know your stuff." Play again starts over with the questions in a new order.'
  },
  explanation: [
    {
      title: 'Data drives the whole quiz',
      text: 'All the questions live in one array of objects. The code never mentions Mars or spiders — it just reads `question`, `options`, `answer` and `explanation`. That means you can add 50 new questions without changing a single function. Separating **data** from **code** like this is how real quiz apps, games and websites are built.',
      code: `const current = questions[currentIndex];
questionText.textContent = current.question;`
    },
    {
      title: 'How the Fisher–Yates shuffle works',
      text: 'Think of shuffling a row of cards from the **right-hand end**. On each turn, `i` is the last spot that is not finished yet. We pick a random `j` from 0 to `i` and swap the cards at `i` and `j`. Now spot `i` is final, so the loop moves left (`i--`). With 4 cards there are 4 × 3 × 2 = 24 possible sets of choices, and they lead to the 24 possible orders exactly once each — that is why it is perfectly **fair**. The loop stops at `i > 0` because the very first card has no one left to swap with.',
      code: `for (let i = copy.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  const temp = copy[i];
  copy[i] = copy[j];
  copy[j] = temp;
}`
    },
    {
      title: 'State: the quiz\'s memory',
      text: 'Four `let` variables describe *exactly* where the quiz is: which questions (`questions`), which one we are on (`currentIndex`), the `score`, and whether this question is `answered`. `startQuiz()` resets them all, which is why Play again just calls `startQuiz` again. `nextQuestion()` only changes `currentIndex` and then lets `showQuestion()` redraw the screen from the state.',
      code: `function startQuiz() {
  questions = shuffle(QUESTIONS);
  currentIndex = 0;
  score = 0;
  showScreen(quizScreen);
  showQuestion();
}`
    },
    {
      title: 'Instant feedback with a guard',
      text: 'Each option button remembers its own `index` in the arrow function `() => checkAnswer(index)`. In `checkAnswer`, the `answered` **guard** stops double clicks from scoring twice. Disabling all the buttons is a second safety net and also makes the choice feel "locked in". The correct button always gets the green `correct` class, so even a wrong answer teaches something; only the chosen wrong button gets `wrong`.',
      code: `if (answered) {
  return;
}
answered = true;`
    },
    {
      title: 'Percentages and messages',
      text: '`score / questions.length` gives a fraction such as 6 / 8 = 0.75. Multiplying by 100 gives 75, and `Math.round` turns something like 62.5 into a neat 63. `getResult` checks the bands from the **top** down — if it checked `>= 50` first, a perfect score would get the "good effort" message! It returns an object so one function can give back both an emoji and a message.',
      code: `const percent = Math.round((score / questions.length) * 100);
const result = getResult(percent);
resultsEmoji.textContent = result.emoji;`
    },
    {
      title: 'The progress bar',
      text: 'The bar is a `<div>` inside a grey track with `overflow: hidden`. JavaScript only changes the inner div\'s `width`, using a percentage string like `"37.5%"`. When a question appears we pass `currentIndex` (questions finished so far); once it is answered we pass `currentIndex + 1`. The CSS rule `transition: width 0.4s ease;` animates the change — no extra JavaScript needed.',
      code: `progressFill.style.width = \`\${percent}%\`;`
    }
  ],
  mistakes: [
    {
      title: 'Comparing the option\'s text with the answer index',
      wrong: `current.options.forEach((option) => {
  button.addEventListener("click", () => {
    if (option === current.answer) { score++; }
  });
});`,
      right: `current.options.forEach((option, index) => {
  button.addEventListener("click", () => checkAnswer(index));
});
// inside checkAnswer: if (chosenIndex === current.answer) { ... }`,
      why: '`option` is text like `"Mars"` but `answer` is a number like `1`. `"Mars" === 1` is always false, so nobody can ever score. Use the second parameter of `forEach` to get the index.'
    },
    {
      title: 'No guard — clicking again adds more points',
      wrong: `function checkAnswer(chosenIndex) {
  if (chosenIndex === questions[currentIndex].answer) {
    score++;
  }
}`,
      right: `function checkAnswer(chosenIndex) {
  if (answered) {
    return;
  }
  answered = true;
  if (chosenIndex === questions[currentIndex].answer) {
    score++;
  }
}`,
      why: 'Without a guard, clicking the right answer five times gives five points. The `answered` flag (plus disabling the buttons) makes each question count only once.'
    },
    {
      title: 'Going one question too far',
      wrong: `currentIndex++;
if (currentIndex <= questions.length) {
  showQuestion();
}`,
      right: `currentIndex++;
if (currentIndex < questions.length) {
  showQuestion();
} else {
  showResults();
}`,
      why: 'With 8 questions the indexes are 0 to 7. `<=` lets `currentIndex` reach 8, so `questions[8]` is `undefined` and reading `.question` crashes. Use `<`.'
    },
    {
      title: 'An unfair "shortcut" shuffle',
      wrong: `questions = QUESTIONS.sort(() => Math.random() - 0.5);`,
      right: `questions = shuffle(QUESTIONS); // Fisher–Yates on a copy`,
      why: 'Sorting with a random comparison looks clever but is **not** fair — some orders come up much more often, depending on how the browser sorts. It also changes the original `QUESTIONS` array. Fisher–Yates on a copy is fair and safe.'
    }
  ],
  teacher: {
    overview: 'This project is about **state** (a few variables that describe exactly where the quiz is) and **data-driven UI** (the questions array drives everything). The "aha" moments to aim for: (1) the code knows nothing about specific questions; (2) the Fisher–Yates shuffle is fair and can be understood with real cards; (3) a guard variable prevents double scoring. Plan 2 sessions: screens, data and showing questions first; then checking, progress, results and shuffle.',
    script: [
      'Unplugged start: write 4 quiz questions on index cards. Ask them to sort the information on each card into labelled parts (question, options, answer, explanation). Say: "That is an object! And the pile is an array."',
      'Show Step 1 and ask each student to write two questions of their own about something they love. Check that `answer` is an index, not the answer text.',
      'Build Steps 2–4 together. Test `showScreen` in the console by calling `showScreen(resultsScreen)` directly — instant feedback that it works.',
      'Shuffle with real cards: lay out 5 numbered cards. Roll a die (or use a random number) to pick from positions 0 to i, swap, and move the "finished" line left. Do it twice and compare orders. Then write the code from Step 5 together.',
      'Let them write `showQuestion` and `checkAnswer` with the step text as a guide. Ask: "What should happen if I click the right answer three times?" — then demo the guard.',
      'Add the progress bar and results. Ask them to work out the percentage for 5 out of 8 on paper (62.5 → 63) before running it.',
      'Swap laptops: each student plays the other\'s quiz with their own questions and gives one compliment and one suggestion.',
      'Close with the mini quiz and ask: "If you wanted 20 questions instead of 8, which code would you have to change?" (Only the data.)'
    ],
    questionsToAsk: [
      'Why is `answer` a number and not the text of the answer? (Because we compare the index of the clicked button; it also lets two options have similar text.)',
      'What does `Math.floor(Math.random() * (i + 1))` give when i is 3? (A whole number 0, 1, 2 or 3.)',
      'Why do we shuffle a copy made with `[...list]`? (So the original QUESTIONS array keeps its order and is never changed.)',
      'What would happen if `getResult` checked `percent >= 50` before `percent === 100`? (A perfect score would get the 50% message, because the first matching branch wins.)',
      'Which variables must be reset for Play again to work? (questions, currentIndex, score — and answered is reset in showQuestion.)'
    ],
    watchFor: [
      'Using the option text instead of the index when checking answers.',
      'Off-by-one errors: "Question 0 of 8" (forgetting `+ 1` when displaying) or `<=` in `nextQuestion`.',
      'Forgetting to clear `optionsBox` so buttons from the previous question stay on screen.',
      'Writing questions where the `answer` index points to the wrong option — encourage them to test every question once.'
    ],
    explorerTips: 'Start with the milestone (no shuffle, no progress bar) and only three questions. Use the index cards on the table the whole time and point to the card for `currentIndex`. Give them the Step 5 shuffle code to copy, then act it out with cards instead of deriving it. Celebrate the first time the green colour appears!',
    challengerTips: 'Ask them to prove the shuffle is fair: run `shuffle(["A", "B", "C"])` 6000 times, count how often each of the 6 orders appears, and check they are all close to 1000. Then try the same with the `sort(() => Math.random() - 0.5)` trick and compare. Stretch: shuffle the options too, while keeping `answer` pointing at the right one.'
  },
  explorer: {
    note: '**Milestone version:** skip the shuffle and the progress bar at first. Get the start screen, one question at a time, right/wrong colours and a final score working with just three questions in a fixed order. Then add the results percentage, and finally the progress bar and Fisher–Yates shuffle as "level-ups".'
  },
  challenger: {
    note: '**Stretch feature — shuffle the answers too:** each round, shuffle each question\'s `options` as well as the questions. The hard part: `answer` is an index, so after shuffling you must work out the new index of the correct option. Hint: remember the right answer\'s **text** before shuffling (`const rightText = q.options[q.answer];`), shuffle, then use `indexOf(rightText)` to find its new position. Build new objects with spread so `QUESTIONS` is never changed.'
  },
  extensions: [
    'Add a 15-second countdown timer for each question. If it reaches 0, count it as wrong and show the right answer.',
    'Save the best score in localStorage and show "Best: 7/8" on the start screen.',
    'Add categories (space, animals, sport, code) and let the player choose one on the start screen using `filter()`.',
    'Let players use the keyboard: keys 1–4 choose an option and Enter goes to the next question.',
    'At the end, show a review list of the questions the player got wrong, with the correct answers.',
    'Give bonus points for a streak of 3 correct answers in a row, and show a 🔥 streak counter.'
  ],
  quiz: [
    {
      q: 'In the Fisher–Yates shuffle, why do we use `Math.floor(Math.random() * (i + 1))`?',
      options: ['So j can be any position from 0 up to and including i', 'So j is always bigger than i', 'So j is always 0', 'So the last card never moves'],
      answer: 0,
      hint: '`Math.random()` gives a number from 0 up to (but not including) 1.',
      explain: 'Multiplying by `i + 1` and rounding down gives a whole number from 0 to i. Including i means a card is allowed to stay in place — which is needed for the shuffle to be fair.'
    },
    {
      q: 'A player gets 5 out of 8. What does this print?',
      code: `const score = 5;
const total = 8;
console.log(Math.round((score / total) * 100));`,
      options: ['62', '62.5', '63', '58'],
      answer: 2,
      hint: '5 ÷ 8 = 0.625. Then × 100, then round to the nearest whole number.',
      explain: '5 / 8 × 100 = 62.5, and `Math.round(62.5)` rounds up to 63.'
    },
    {
      q: 'What is the `answered` variable for?',
      options: ['It stores the right answer', 'It counts how many questions are left', 'It decides which screen is shown', 'It stops a second click on the same question from changing the score'],
      answer: 3,
      hint: 'Look at the first lines of `checkAnswer`.',
      explain: '`answered` is a guard. Once a question has been answered it becomes true, and `checkAnswer` returns straight away on any further clicks.'
    },
    {
      q: 'What does this print?',
      code: `const q = { question: "Pick one", options: ["A", "B", "C", "D"], answer: 2 };
console.log(q.options[q.answer]);`,
      options: ['B', 'C', '2', 'undefined'],
      answer: 1,
      hint: '`q.answer` is 2. Which option is at index 2?',
      explain: '`q.options[2]` is the third option, `"C"` (indexes start at 0). This is how you can look up the text of the right answer.'
    },
    {
      q: 'Why does `shuffle` start with `const copy = [...list];`?',
      options: ['To make the shuffle run faster', 'So the original QUESTIONS array is not changed', 'Because arrays cannot be shuffled', 'To remove duplicate questions'],
      answer: 1,
      hint: 'What would happen to `QUESTIONS` if we swapped items inside it directly?',
      explain: 'The spread `[...list]` makes a new array with the same items. Swapping inside the copy leaves the original `QUESTIONS` array in its first order.'
    }
  ],
  flashcards: [
    { front: 'Fisher–Yates in one sentence', back: 'From the last item down to the second, swap each item with a random item from position 0 up to it.' },
    { front: 'How do you get a random whole number from 0 to i?', back: '`Math.floor(Math.random() * (i + 1))`' },
    { front: 'What is a guard variable?', back: 'A true/false variable checked at the start of a function so the function stops early (e.g. `if (answered) return;`).' },
    { front: 'How do you get a percentage?', back: 'part ÷ total × 100 — then `Math.round` it for a whole number.' }
  ],
  summary: [
    'The quiz is **driven by data**: an array of question objects with `question`, `options`, `answer` (an index) and `explanation`.',
    'A few **state** variables (`questions`, `currentIndex`, `score`, `answered`) describe exactly where the quiz is.',
    'Each option button passes its **index** to `checkAnswer`, which uses a guard, colours the buttons and shows the explanation.',
    'The progress bar is just a width percentage; results use `Math.round` and `if / else if` bands checked from the top.',
    'The **Fisher–Yates shuffle** swaps from the end with a random earlier spot (0 to i) on a copy — fair and safe.'
  ]
});
