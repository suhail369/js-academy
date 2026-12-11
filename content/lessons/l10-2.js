JSA.project({
  id: 'l10-2',
  title: 'Digital Clock',
  emoji: '⏰',
  difficulty: 'Starter',
  story: 'Kofi\'s grandad keeps missing the start of his favourite radio show because the kitchen clock is always a few minutes wrong. Build him a glowing digital clock for his tablet that is *never* wrong, because it reads the time straight from the computer. He likes 24-hour time, but Grandma prefers AM and PM — so give it a switch for both!',
  objective: 'Build a live digital clock that ticks every second, shows leading zeros (like `09:05:03`), displays a full date line (like *Thursday 10 December 2026*) and has a button to switch between 24-hour and 12-hour time with AM/PM. It practises the `Date` object, timers with `setInterval()`, arrays used as lookup tables, the `%` operator, padding strings and flipping a true/false setting.',
  concepts: [
    'the Date object',
    'setInterval() timers',
    'padStart() for leading zeros',
    'arrays as lookup tables',
    'the remainder operator %',
    'flipping a boolean with !',
    'functions that return values',
    'template literals',
    'click events'
  ],
  requirements: [
    'The clock shows the current time as hours, minutes and seconds with leading zeros, for example `07:04:09`.',
    'The time updates every second on its own — no refreshing.',
    'The time appears **as soon as the page loads**, with no blank first second.',
    'Under the time, a date line shows the weekday, day, month name and year, like *Thursday 10 December 2026*.',
    'A button switches between 24-hour and 12-hour time, and its label always says what it will switch **to**.',
    'In 12-hour mode the clock shows **AM** or **PM**. Midnight shows as `12:00:00 AM` and midday as `12:00:00 PM` — never `00` in 12-hour mode.'
  ],
  steps: [
    {
      title: 'Meet the Date object and make the name lists',
      text: 'JavaScript has a built-in **`Date` object** that knows the computer\'s current date and time. `new Date()` takes a "snapshot" of this exact moment, and you ask the snapshot questions:\n- `getHours()` → 0 to 23\n- `getMinutes()` and `getSeconds()` → 0 to 59\n- `getDay()` → the weekday as a number: **0 = Sunday**, 1 = Monday … 6 = Saturday\n- `getDate()` → the day of the month, 1 to 31\n- `getMonth()` → the month as a number: **0 = January** … 11 = December\n- `getFullYear()` → like 2026\n\nWeekdays and months come back as numbers that start at **0** — just like array positions! So **TODO 1** is to make two arrays in the right order. Then `DAY_NAMES[now.getDay()]` turns a number into a name. An array used like this is called a **lookup table**.',
      code: `const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];`
    },
    {
      title: 'Grab the elements',
      text: '**TODO 2.** The HTML has four parts JavaScript must change: the big time (`time`), the little AM/PM label (`ampm`), the date line (`date`) and the switch button (`toggle`).',
      code: `const timeDisplay = document.getElementById("time");
const ampmDisplay = document.getElementById("ampm");
const dateDisplay = document.getElementById("date");
const toggleButton = document.getElementById("toggle");`
    },
    {
      title: 'Remember the chosen format',
      text: '**TODO 3.** The clock needs to remember one setting: are we showing 24-hour time or not? A **boolean** is perfect — it is either `true` or `false`. Start in 24-hour mode.',
      code: `let use24Hour = true;`
    },
    {
      title: 'Add leading zeros',
      text: '**TODO 4.** Clocks show `09:05`, not `9:5`. The string method **`padStart(length, filler)`** adds filler characters to the *start* of a string until it is long enough. `"7".padStart(2, "0")` gives `"07"`, but `"42".padStart(2, "0")` stays `"42"` because it is already 2 long. Numbers do not have `padStart`, so turn the number into a string first with `String()`.',
      code: `function pad(number) {
  return String(number).padStart(2, "0");
}`
    },
    {
      title: 'Convert to 12-hour time',
      text: '**TODO 5.** In 12-hour time, 13:00 is 1 PM and 23:00 is 11 PM. The **remainder operator** `%` does most of the work: `hours % 12` is what is left over after taking away twelves. `13 % 12` is 1 and `23 % 12` is 11.\n\nBut watch the edges! `0 % 12` is 0 and `12 % 12` is 0 too — and clocks never show 0 in 12-hour mode. Midnight is **12 AM** and midday is **12 PM**, so if the remainder is 0, return 12.\n\nAM is for hours 0–11 (before midday), PM is for 12–23.',
      code: `function to12Hour(hours) {
  const twelveHour = hours % 12;
  if (twelveHour === 0) {
    return 12;
  }
  return twelveHour;
}

function getAmPm(hours) {
  if (hours < 12) {
    return "AM";
  }
  return "PM";
}`
    },
    {
      title: 'Build the date line',
      text: '**TODO 6.** Use your lookup tables to turn numbers into words, then join everything with a template literal. Careful: `getDay()` is the **weekday** (0–6) but `getDate()` is the **day of the month** (1–31). Their names are confusingly similar!',
      code: `function formatDate(now) {
  const dayName = DAY_NAMES[now.getDay()];
  const monthName = MONTH_NAMES[now.getMonth()];
  return \`\${dayName} \${now.getDate()} \${monthName} \${now.getFullYear()}\`;
}`
    },
    {
      title: 'Write updateClock()',
      text: '**TODO 7.** This function takes a fresh `new Date()` snapshot and draws it. Minutes and seconds look the same in both modes, so pad them once. Then an `if/else` chooses how to show the hours and whether to show AM/PM. In 24-hour mode, empty the AM/PM label with `""`.',
      code: `function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());

  if (use24Hour) {
    timeDisplay.textContent = \`\${pad(hours)}:\${minutes}:\${seconds}\`;
    ampmDisplay.textContent = "";
  } else {
    timeDisplay.textContent = \`\${pad(to12Hour(hours))}:\${minutes}:\${seconds}\`;
    ampmDisplay.textContent = getAmPm(hours);
  }

  dateDisplay.textContent = formatDate(now);
}`
    },
    {
      title: 'Make the switch button work',
      text: '**TODO 8.** The `!` operator means **not**, so `use24Hour = !use24Hour;` flips `true` to `false` and `false` to `true` — a light switch in one line. Then update the button label so it says what the *next* click will do, and call `updateClock()` straight away so the change appears instantly instead of up to a second later.',
      code: `function toggleFormat() {
  use24Hour = !use24Hour;

  if (use24Hour) {
    toggleButton.textContent = "Switch to 12-hour";
  } else {
    toggleButton.textContent = "Switch to 24-hour";
  }

  updateClock();
}

toggleButton.addEventListener("click", toggleFormat);`
    },
    {
      title: 'Start the clock ticking',
      text: '**TODO 9.** `setInterval(updateClock, 1000)` tells the browser: *"Run `updateClock` again every 1000 milliseconds"* (1000 ms = 1 second), forever. But the first run only happens **after** one second, so call `updateClock()` once yourself first.\n\n**Test it:** watch the seconds tick, click the switch a few times, and check the date matches a calendar. To test midnight without staying up late, temporarily change `const hours = now.getHours();` to `const hours = 0;` — you should see `12` and `AM` in 12-hour mode. Then try `12` (should say PM) and `23`. Change it back afterwards!',
      code: `updateClock();
setInterval(updateClock, 1000);`
    }
  ],
  starter: {
    html: `<main class="clock-card">
  <p class="label">⏰ Glow Clock</p>

  <div class="clock">
    <span id="time" class="time">--:--:--</span>
    <span id="ampm" class="ampm"></span>
  </div>

  <p id="date" class="date">Loading the date…</p>

  <button id="toggle" class="toggle">Switch to 12-hour</button>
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
  background: radial-gradient(circle at top, #1e293b, #020617);
  color: #e2e8f0;
}

.clock-card {
  width: 100%;
  max-width: 520px;
  padding: 32px 24px;
  text-align: center;
  background: rgba(15, 23, 42, 0.85);
  border: 2px solid #1e3a8a;
  border-radius: 28px;
  box-shadow: 0 0 40px rgba(56, 189, 248, 0.25);
}

.label {
  margin: 0 0 12px;
  font-size: 0.95rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #94a3b8;
}

.clock {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 8px;
}

.time {
  font-family: "Courier New", Courier, monospace;
  font-size: clamp(2.6rem, 13vw, 5rem);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #4ade80;
  text-shadow: 0 0 12px rgba(74, 222, 128, 0.8), 0 0 30px rgba(74, 222, 128, 0.4);
}

.ampm {
  margin-top: 0.7em;
  font-size: 1.4rem;
  font-weight: 700;
  color: #facc15;
  text-shadow: 0 0 10px rgba(250, 204, 21, 0.7);
}

.ampm:empty {
  display: none;
}

.date {
  margin: 14px 0 24px;
  font-size: 1.2rem;
  color: #7dd3fc;
}

.toggle {
  padding: 12px 22px;
  border: 2px solid #38bdf8;
  border-radius: 999px;
  background: transparent;
  color: #e0f2fe;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
}

.toggle:hover {
  background: rgba(56, 189, 248, 0.2);
}

.toggle:active {
  transform: scale(0.96);
}`,
    js: `// ===== ⏰ Glow Clock =====
// Follow the numbered steps in the project instructions.

// TODO 1: Make two arrays in order:
//   DAY_NAMES   (start with "Sunday" — getDay() gives 0 for Sunday)
//   MONTH_NAMES (start with "January" — getMonth() gives 0 for January)


// TODO 2: Grab the elements: time, ampm, date and toggle.


// TODO 3: Make a variable use24Hour that starts as true.


// TODO 4: Return the number as a 2-character string with a leading zero.
//   Example: pad(7) should return "07".
function pad(number) {

}

// TODO 5: Turn 0–23 into 1–12 (remember: 0 and 12 must both become 12).
function to12Hour(hours) {

}

//   ...and return "AM" for hours 0–11, "PM" for hours 12–23.
function getAmPm(hours) {

}

// TODO 6: Return a date line like "Thursday 10 December 2026".
function formatDate(now) {

}

// TODO 7: Take a new Date() snapshot and show the time, AM/PM and date.
function updateClock() {

}

// TODO 8: Flip use24Hour, update the button label, redraw the clock.
//   Then connect the button with addEventListener.
function toggleFormat() {

}


// TODO 9: Call updateClock() once, then every 1000 ms with setInterval.
`
  },
  hints: [
    'Try things in the console first: `new Date().getHours()` and `new Date().getMonth()`. Is the month what you expected?',
    '`padStart` only works on strings, so write `String(number).padStart(2, "0")`.',
    'For 12-hour time, `hours % 12` is almost right — check what happens to 0 and 12 and fix that one case with an `if`.',
    '`getDay()` is the weekday (0–6) and `getDate()` is the day of the month (1–31). Use the weekday number as an index into `DAY_NAMES`.',
    'If the time is blank for a moment when the page loads, you forgot to call `updateClock()` before `setInterval`.',
    'If the clock never changes, check that you wrote `setInterval(updateClock, 1000)` — the function name with **no** brackets.'
  ],
  solution: {
    html: `<main class="clock-card">
  <p class="label">⏰ Glow Clock</p>

  <div class="clock">
    <span id="time" class="time">--:--:--</span>
    <span id="ampm" class="ampm"></span>
  </div>

  <p id="date" class="date">Loading the date…</p>

  <button id="toggle" class="toggle">Switch to 12-hour</button>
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
  background: radial-gradient(circle at top, #1e293b, #020617);
  color: #e2e8f0;
}

.clock-card {
  width: 100%;
  max-width: 520px;
  padding: 32px 24px;
  text-align: center;
  background: rgba(15, 23, 42, 0.85);
  border: 2px solid #1e3a8a;
  border-radius: 28px;
  box-shadow: 0 0 40px rgba(56, 189, 248, 0.25);
}

.label {
  margin: 0 0 12px;
  font-size: 0.95rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #94a3b8;
}

.clock {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 8px;
}

.time {
  font-family: "Courier New", Courier, monospace;
  font-size: clamp(2.6rem, 13vw, 5rem);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #4ade80;
  text-shadow: 0 0 12px rgba(74, 222, 128, 0.8), 0 0 30px rgba(74, 222, 128, 0.4);
}

.ampm {
  margin-top: 0.7em;
  font-size: 1.4rem;
  font-weight: 700;
  color: #facc15;
  text-shadow: 0 0 10px rgba(250, 204, 21, 0.7);
}

.ampm:empty {
  display: none;
}

.date {
  margin: 14px 0 24px;
  font-size: 1.2rem;
  color: #7dd3fc;
}

.toggle {
  padding: 12px 22px;
  border: 2px solid #38bdf8;
  border-radius: 999px;
  background: transparent;
  color: #e0f2fe;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
}

.toggle:hover {
  background: rgba(56, 189, 248, 0.2);
}

.toggle:active {
  transform: scale(0.96);
}`,
    js: `// ===== ⏰ Glow Clock =====

// 1. Lookup tables. getDay() and getMonth() give numbers that start
//    at 0, so they match these array positions perfectly.
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// 2. Grab the elements we need
const timeDisplay = document.getElementById("time");
const ampmDisplay = document.getElementById("ampm");
const dateDisplay = document.getElementById("date");
const toggleButton = document.getElementById("toggle");

// 3. State: which format is showing?
let use24Hour = true;

// 4. Add a leading zero to single digits: 7 -> "07", 42 -> "42"
function pad(number) {
  return String(number).padStart(2, "0");
}

// 5. Helpers for 12-hour time
function to12Hour(hours) {
  const twelveHour = hours % 12;
  if (twelveHour === 0) {
    return 12; // midnight (0) and midday (12) both show as 12
  }
  return twelveHour;
}

function getAmPm(hours) {
  if (hours < 12) {
    return "AM";
  }
  return "PM";
}

// 6. Build the date line, e.g. "Thursday 10 December 2026"
function formatDate(now) {
  const dayName = DAY_NAMES[now.getDay()];
  const monthName = MONTH_NAMES[now.getMonth()];
  return \`\${dayName} \${now.getDate()} \${monthName} \${now.getFullYear()}\`;
}

// 7. Take a snapshot of this exact moment and draw it
function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());

  if (use24Hour) {
    timeDisplay.textContent = \`\${pad(hours)}:\${minutes}:\${seconds}\`;
    ampmDisplay.textContent = "";
  } else {
    timeDisplay.textContent = \`\${pad(to12Hour(hours))}:\${minutes}:\${seconds}\`;
    ampmDisplay.textContent = getAmPm(hours);
  }

  dateDisplay.textContent = formatDate(now);
}

// 8. Flip between 24-hour and 12-hour time
function toggleFormat() {
  use24Hour = !use24Hour;

  if (use24Hour) {
    toggleButton.textContent = "Switch to 12-hour";
  } else {
    toggleButton.textContent = "Switch to 24-hour";
  }

  updateClock(); // redraw now instead of waiting for the next tick
}

toggleButton.addEventListener("click", toggleFormat);

// 9. Show the time straight away, then refresh it every second
updateClock();
setInterval(updateClock, 1000);`,
    output: 'A dark card with a glowing green clock such as **21:07:45** that ticks every second, and a light-blue date line such as *Thursday 10 December 2026* underneath. Clicking **Switch to 12-hour** changes the time to **09:07:45** with a yellow **PM** beside it, and the button now says *Switch to 24-hour*. Clicking again goes back to 24-hour time.'
  },
  explanation: [
    {
      title: 'A fresh snapshot every second',
      text: 'The clock never counts seconds itself. Every time `updateClock()` runs, `new Date()` asks the computer for the time **right now**. That is why the clock can never drift or fall behind — even if the browser is busy and a tick arrives a little late, the next snapshot is correct again. A clock that did `seconds = seconds + 1` would slowly go wrong.',
      code: `function updateClock() {
  const now = new Date();      // snapshot of this exact moment
  const hours = now.getHours(); // 0-23
  // ...
}`
    },
    {
      title: 'setInterval: the heartbeat',
      text: '`setInterval(updateClock, 1000)` is like setting a kitchen timer that rings every second and runs `updateClock` each time it rings. It keeps going until the page closes (or until you stop it with `clearInterval()`). Because the first ring comes after a whole second, we call `updateClock()` once by hand first so the page never shows the placeholder `--:--:--`.',
      code: `updateClock();                  // show the time immediately
setInterval(updateClock, 1000); // ...and again every 1000 ms`
    },
    {
      title: 'Lookup tables turn numbers into names',
      text: '`getDay()` gives a number from 0 to 6, and `getMonth()` gives 0 to 11. Our arrays are in the same order, so the number *is* the index we need. For 10 December 2026: `getDay()` is 4, and `DAY_NAMES[4]` is `"Thursday"`; `getMonth()` is 11, and `MONTH_NAMES[11]` is `"December"`. No long `if` chains needed!',
      code: `const dayName = DAY_NAMES[now.getDay()];       // 4  -> "Thursday"
const monthName = MONTH_NAMES[now.getMonth()]; // 11 -> "December"`
    },
    {
      title: 'Leading zeros with padStart',
      text: '`padStart(2, "0")` means *"make this string at least 2 characters long by adding `0`s at the front"*. One-digit numbers get a zero; two-digit numbers are left alone. We pad hours, minutes and seconds so the time is always the same width and does not jump around. (We even pad 12-hour hours, like `09:07:45 PM`, to keep that steady digital look — a design choice.)',
      code: `console.log(String(5).padStart(2, "0"));  // 05
console.log(String(42).padStart(2, "0")); // 42`
    },
    {
      title: 'The 12-hour maths, including the tricky edges',
      text: '`hours % 12` gives the remainder after dividing by 12. Here is how each hour converts:\n- 0 → 0 → **12 AM** (fixed by our `if`)\n- 9 → 9 → **9 AM**\n- 12 → 0 → **12 PM** (fixed by our `if`)\n- 15 → 3 → **3 PM**\n- 23 → 11 → **11 PM**\n\n`getAmPm()` just checks whether the 24-hour value is below 12. Notice we pass the *original* 24-hour `hours` to both helpers — after converting, 3 PM and 3 AM would look the same!',
      code: `function to12Hour(hours) {
  const twelveHour = hours % 12;
  if (twelveHour === 0) {
    return 12;
  }
  return twelveHour;
}`
    },
    {
      title: 'A one-line light switch',
      text: '`use24Hour = !use24Hour;` reads as *"make use24Hour the opposite of what it is now"*. The button label is updated from the **new** value, so it always describes what the next click will do. Calling `updateClock()` inside `toggleFormat()` makes the switch feel instant.',
      code: `use24Hour = !use24Hour; // true -> false, false -> true`
    }
  ],
  mistakes: [
    {
      title: 'Forgetting that months start at 0',
      wrong: `dateDisplay.textContent = now.getDate() + "/" + now.getMonth();`,
      right: `dateDisplay.textContent = now.getDate() + "/" + (now.getMonth() + 1);`,
      why: '`getMonth()` gives 0 for January and 11 for December, so in December this shows `10/11` instead of `10/12`. Add 1 for a month number — or use it as an index into `MONTH_NAMES`, where the 0 start is exactly what you want.'
    },
    {
      title: 'Mixing up getDay() and getDate()',
      wrong: `const dayName = DAY_NAMES[now.getDate()];`,
      right: `const dayName = DAY_NAMES[now.getDay()];`,
      why: '`getDate()` is the day of the month (1–31), so on the 10th it looks up `DAY_NAMES[10]`, which is `undefined`. `getDay()` is the weekday (0–6), which matches the array.'
    },
    {
      title: 'Only starting the interval',
      wrong: `setInterval(updateClock, 1000);`,
      right: `updateClock();
setInterval(updateClock, 1000);`,
      why: 'The first interval tick happens **after** 1 second, so for that second the page shows the placeholder `--:--:--`. Calling the function once yourself fills the clock in immediately.'
    },
    {
      title: 'Showing 0 o\'clock in 12-hour mode',
      wrong: `const twelveHour = hours % 12;
return twelveHour;`,
      right: `const twelveHour = hours % 12;
if (twelveHour === 0) {
  return 12;
}
return twelveHour;`,
      why: '`0 % 12` and `12 % 12` are both 0, so midnight and midday would show as `00`. Real 12-hour clocks show **12** at those times.'
    }
  ],
  teacher: {
    overview: 'This project is about **time-driven code**: until now, code ran top to bottom or when someone clicked. Here a timer calls a function again and again by itself. The "aha" moments: (1) `new Date()` is a *snapshot*, so we take a new one every tick; (2) arrays make perfect lookup tables for weekday and month names because both start at 0; (3) edge cases (midnight and midday) need special care. It is also the students\' first meeting with `padStart` and `Date`, so let them experiment in the console before building.',
    script: [
      'Hold up a phone or watch. Ask: "How does a computer know the time?" (It has a clock chip that keeps counting, even when switched off.) Say: "JavaScript lets us ask that clock questions with `new Date()`."',
      'Console experiments (5 min): let them type `new Date().getHours()`, `new Date().getMinutes()`, `new Date().getDay()` and `new Date().getMonth()`. Ask: "Why does the month look one too small?" Reveal that months and weekdays start at 0.',
      'Say: "Numbers starting at 0… what else starts at 0?" (Array indexes!) Build `DAY_NAMES` together and try `DAY_NAMES[new Date().getDay()]` in the console.',
      'Show the leading-zero problem: write `9:5:3` on paper next to `09:05:03`. Ask which looks like a clock. Introduce `padStart` and test `String(7).padStart(2, "0")` in the console.',
      'Paper table activity: write hours 0, 1, 11, 12, 13, 23 in a column. Students fill in the 12-hour version and AM/PM by hand, then check each with `hours % 12`. Let them discover that 0 and 12 need fixing.',
      'Build `updateClock()` and call it once — a frozen clock. Ask: "How do we make it move?" Introduce `setInterval` and watch it tick. Then remove the first `updateClock();` call and reload so they *see* the blank second.',
      'Add the toggle. Ask them to predict the label after one click, two clicks, three clicks.',
      'Testing: temporarily set `const hours = 0;`, then 12, then 23, checking each in both modes. Say: "We cannot wait until midnight to test — so we fake the time. Real developers do this too."'
    ],
    questionsToAsk: [
      'Why do we make a new `Date` every second instead of once at the start? (A Date is a snapshot of one moment; it never changes by itself.)',
      'What does `String(4).padStart(2, "0")` give? (`"04"`)',
      'What is `0 % 12`, and why is that a problem? (0 — but clocks show 12 at midnight in 12-hour time.)',
      'What does `getMonth()` return in January? (0)',
      'Why do we call `updateClock()` inside `toggleFormat()`? (So the new format shows immediately instead of after the next tick.)'
    ],
    watchFor: [
      'Using `getDate()` where `getDay()` is needed (or the reverse) — check by comparing with a real calendar.',
      'Passing the already-converted 12-hour value to `getAmPm()`, which makes every afternoon show AM.',
      'Writing `setInterval(updateClock(), 1000)` with brackets — the clock then updates once and freezes.',
      'Creating `new Date()` once outside the function, so the clock never changes.'
    ],
    explorerTips: 'Start with the milestone: a 24-hour clock that ticks (steps 2, 4, 7 and 9 only). Use a real analogue clock or a phone stopwatch next to the screen to make "every 1000 ms" feel real. Do the 0–23 → 12-hour table on paper with plenty of examples before any code. Add the date line and the switch in a second session.',
    challengerTips: 'Ask for the localStorage extension (remember the chosen format) and the greeting extension. Then discuss: "What happens to a timer when the browser tab is in the background?" (Browsers slow timers down — another reason to read the real time each tick.) Stretch: build a stopwatch with Start/Stop/Lap that stores the interval id and uses `clearInterval()`.'
  },
  explorer: {
    note: '**Milestone version:** a 24-hour clock only. Grab the `time` element, write `pad()` and an `updateClock()` that shows `HH:MM:SS`, then start it with `updateClock();` and `setInterval(updateClock, 1000);`. Once it ticks, add the date line, and leave the 12/24-hour switch for last.'
  },
  challenger: {
    note: '**Extra feature:** remember Grandma\'s choice! Save `use24Hour` with `localStorage.setItem("use24Hour", use24Hour)` whenever it flips, and read it back when the page loads (remember: localStorage stores text, so compare with `=== "true"`). Then add a greeting line that changes with the hour: *Good morning ☀️* before 12, *Good afternoon 🌤️* before 18 and *Good evening 🌙* after that.'
  },
  extensions: [
    'Add a greeting that changes with the time of day (morning, afternoon, evening, night).',
    'Remember the 12/24-hour choice with `localStorage` so it survives a refresh.',
    'Make the colons blink by toggling a CSS class on every tick (hint: check whether the seconds are even with `% 2`).',
    'Build a countdown to an exciting date (a birthday, the summer holidays): subtract two `Date` values to get milliseconds, then work out days, hours, minutes and seconds.',
    'Add a simple alarm: the user types a time like `07:30`, and when the clock reaches it a message appears on the page.'
  ],
  quiz: [
    {
      q: 'What does this give?',
      code: 'String(7).padStart(2, "0")',
      options: ['"70"', '"7"', '"07"', '"007"'],
      answer: 2,
      hint: 'padStart adds characters to the *start* until the string is long enough.',
      explain: '`"7"` is 1 character long, so one `"0"` is added at the start to make it 2 long: `"07"`.'
    },
    {
      q: 'It is 15 January. What does `new Date().getMonth()` return?',
      options: ['1', '0', '"January"', '15'],
      answer: 1,
      hint: 'Think about how array indexes start.',
      explain: 'Months are numbered from **0**, so January is 0 and December is 11. That is why `MONTH_NAMES[now.getMonth()]` works perfectly.'
    },
    {
      q: 'Using the project\'s `to12Hour()` function, what is `to12Hour(0)`?',
      options: ['0', '24', '1', '12'],
      answer: 3,
      hint: '`0 % 12` is 0 — what does the `if` do with 0?',
      explain: '`0 % 12` is 0, and the `if (twelveHour === 0)` check returns **12**, because midnight is 12 AM on a 12-hour clock.'
    },
    {
      q: 'Why does the solution call `updateClock();` once before `setInterval(updateClock, 1000);`?',
      options: [
        'So the time shows immediately instead of after one second',
        'Because setInterval only works after the function has run once',
        'To make the clock tick twice as fast',
        'It is not needed — it just looks tidy'
      ],
      answer: 0,
      hint: 'When does the first interval tick happen?',
      explain: 'The first tick of `setInterval` happens after the delay (1000 ms). Calling the function once yourself fills in the clock straight away.'
    },
    {
      q: '`use24Hour` is `true`. What is it after `use24Hour = !use24Hour;` runs?',
      options: ['true', 'An error', 'false', 'undefined'],
      answer: 2,
      hint: '`!` means "not".',
      explain: '`!true` is `false`, so the variable flips. Running the same line again flips it back to `true` — perfect for a switch.'
    }
  ],
  flashcards: [
    { front: 'What does `setInterval(fn, 1000)` do?', back: 'Runs the function `fn` again and again, every 1000 milliseconds (1 second).' },
    { front: 'Which Date methods start counting at 0?', back: '`getMonth()` (0 = January) and `getDay()` (0 = Sunday). `getDate()` starts at 1.' },
    { front: 'How do you add a leading zero to a number?', back: '`String(number).padStart(2, "0")` — 7 becomes `"07"`, 42 stays `"42"`.' }
  ],
  summary: [
    '`new Date()` is a snapshot of the current moment — take a fresh one every tick so the clock is always right.',
    '`setInterval(fn, 1000)` runs a function every second; call the function once first so nothing is blank.',
    'Arrays make great **lookup tables**: `MONTH_NAMES[now.getMonth()]` turns 11 into "December".',
    '`padStart(2, "0")` adds leading zeros; `hours % 12` (with 0 turned into 12) converts to 12-hour time.',
    '`flag = !flag` flips a boolean — a one-line on/off switch.'
  ]
});
