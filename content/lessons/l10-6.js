JSA.project({
  id: 'l10-6',
  title: 'Random Password Generator',
  emoji: '🔐',
  difficulty: 'Intermediate',
  story: 'Amir\'s gaming club password is *football123* — and so is half the club\'s! Hackers love passwords like that. Your mission: build the **Password Forge**, a tool that creates long, random, hard-to-guess passwords in one click. It needs options for the kinds of characters to use, a strength meter, and a copy button that works even when the browser says no.',
  objective: 'Build a password generator with a **length slider**, four checkboxes (uppercase, lowercase, numbers, symbols), a guarantee that **every ticked type appears at least once**, a colour **strength meter**, and a **Copy** button that uses the clipboard — with a friendly fallback if copying is blocked. It practises objects as data, `Object.keys()` with `filter()` and `map()`, loops, shuffling, `async`/`await` with `try`/`catch`, and timers.',
  concepts: [
    'objects as data',
    'Object.keys(), filter() and map()',
    'strings as lists of characters',
    'while loops',
    'shuffling with destructuring swaps',
    'range sliders and checkboxes',
    'async / await with try / catch',
    'setTimeout() and clearTimeout()',
    'template literals'
  ],
  requirements: [
    'A slider chooses the password length from **6 to 32** characters, and the chosen number is shown next to it.',
    'Four checkboxes choose which kinds of character to use: uppercase, lowercase, numbers and symbols.',
    'Every ticked kind appears **at least once** in each password, and the positions are random.',
    'If no boxes are ticked, no password is made and the page asks the user to tick at least one box.',
    'A strength meter (bar plus label) shows Weak, Medium, Strong or Very strong based on the length and the number of character kinds.',
    'A new password appears when the page loads, when **Generate** is clicked, and whenever an option changes.',
    'The **Copy** button copies the password to the clipboard and says so. If copying is blocked, it selects the password and explains how to copy it by hand. Messages disappear after a few seconds.'
  ],
  steps: [
    {
      title: 'Store the character sets as data',
      text: 'A password is built from **characters** — letters, digits and symbols. Store each kind in an object. A string is like a list of characters: `"ABC"[1]` is `"B"`, and `"ABC".length` is 3.\n\nLook at the starter HTML: the four checkboxes have the ids `uppercase`, `lowercase`, `numbers` and `symbols` — **exactly the same names** as the object\'s keys. That clever match lets us loop over the keys later instead of writing four copies of the same code.\n\n**TODO 1.**',
      code: `const CHARACTER_SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{}?"
};`
    },
    {
      title: 'Grab the elements',
      text: '**TODO 2.** Grab the password box, the copy button and its message, the meter bar and label, the slider with its number, and the Generate button. Also make `messageTimer`, which will remember the timer that hides the copy message.',
      code: `const passwordOutput = document.getElementById("password");
const copyButton = document.getElementById("copy");
const copyMessage = document.getElementById("copy-message");
const meterBar = document.getElementById("meter-bar");
const strengthLabel = document.getElementById("strength-label");
const lengthSlider = document.getElementById("length-slider");
const lengthValue = document.getElementById("length-value");
const generateButton = document.getElementById("generate");

let messageTimer = null;`
    },
    {
      title: 'Pick a random character',
      text: '**TODO 3.** Exactly like picking a random item from an array: choose a random index from 0 to `length - 1`, then read the character at that index.',
      code: `function randomCharacter(text) {
  const index = Math.floor(Math.random() * text.length);
  return text[index];
}`
    },
    {
      title: 'Shuffle an array',
      text: '**TODO 4.** This famous method is called the **Fisher–Yates shuffle**. Start at the last item and walk backwards. Each time, pick a random position from the start up to where you are, and **swap** the two items. It is like shuffling cards by pulling a random card from the pile and putting it on top, over and over — every order is equally likely.\n\nThe swap uses **destructuring**: `[a, b] = [b, a]` swaps two values in one line, with no spare variable needed.',
      code: `function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}`
    },
    {
      title: 'Find out which boxes are ticked',
      text: '**TODO 5.** `Object.keys(CHARACTER_SETS)` gives the array `["uppercase", "lowercase", "numbers", "symbols"]`. Then:\n- `filter()` keeps only the keys whose checkbox is ticked. A checkbox has a **`checked`** property that is `true` or `false`.\n- `map()` swaps each remaining key for its string of characters.\n\nSo if only lowercase and numbers are ticked, you get `["abc…xyz", "0123456789"]`.',
      code: `function getChosenSets() {
  return Object.keys(CHARACTER_SETS)
    .filter((type) => document.getElementById(type).checked)
    .map((type) => CHARACTER_SETS[type]);
}`
    },
    {
      title: 'Build the password',
      text: '**TODO 6.** Three stages:\n- **Guarantee:** take one random character from *every* chosen set. Now each ticked kind is definitely in the password.\n- **Fill:** join all the chosen sets into one big string and keep adding random characters from it `while` the password is too short.\n- **Shuffle:** otherwise the guaranteed characters would always sit at the front in the same order (like `Aa1!…`), which makes passwords more predictable.\n\nFinally, `join("")` glues the array of characters into one string. The slider\'s minimum is 6, so there is always room for the 4 guaranteed characters.',
      code: `function generatePassword(length, sets) {
  const characters = [];

  sets.forEach((set) => {
    characters.push(randomCharacter(set));
  });

  const allCharacters = sets.join("");
  while (characters.length < length) {
    characters.push(randomCharacter(allCharacters));
  }

  return shuffle(characters).join("");
}`
    },
    {
      title: 'Measure the strength',
      text: '**TODO 7.** Two things make a password hard to guess: **length** and **variety**. Give points for each, then turn the points into a level. The function returns an **object** with two properties — a label for people and a CSS class name for the bar. `showStrength()` uses the class to set the bar\'s width and colour (the CSS already has `.weak`, `.medium`, `.strong`, `.very-strong` and `.empty`).\n\nWorked example: length 12 with all 4 kinds → 3 points for variety + 1 (≥ 8) + 1 (≥ 12) = **5 → Strong**.',
      code: `function getStrength(length, typeCount) {
  let points = typeCount - 1;
  if (length >= 8) {
    points++;
  }
  if (length >= 12) {
    points++;
  }
  if (length >= 16) {
    points++;
  }

  if (points >= 6) {
    return { label: "Very strong 💪", level: "very-strong" };
  } else if (points >= 5) {
    return { label: "Strong 🙂", level: "strong" };
  } else if (points >= 3) {
    return { label: "Medium 😐", level: "medium" };
  }
  return { label: "Weak 😟", level: "weak" };
}

function showStrength(strength) {
  meterBar.className = \`meter-bar \${strength.level}\`;
  strengthLabel.textContent = strength.label;
}`
    },
    {
      title: 'Put it all together',
      text: '**TODO 8.** `updatePassword()` reads the options and shows a fresh password. The slider\'s `.value` is text, so convert it with `Number()`. If no boxes are ticked, empty the box, show a hint in its **placeholder** (the grey text an empty box shows) and stop early with `return`.',
      code: `function updatePassword() {
  const length = Number(lengthSlider.value);
  lengthValue.textContent = length;

  const sets = getChosenSets();
  if (sets.length === 0) {
    passwordOutput.value = "";
    passwordOutput.placeholder = "Tick at least one box ☑️";
    showStrength({ label: "–", level: "empty" });
    return;
  }

  passwordOutput.value = generatePassword(length, sets);
  showStrength(getStrength(length, sets.length));
}`
    },
    {
      title: 'Copy to the clipboard — with a plan B',
      text: '**TODO 9.** `navigator.clipboard.writeText(text)` copies text and returns a **promise**, because the browser may need a moment (or may ask permission). Some pages — like a project running inside a protected frame — are **not allowed** to use the clipboard. Then the promise *rejects*, or `navigator.clipboard` does not exist at all.\n\nWrap it in `try`/`catch` inside an `async` function. If it works, show a success message. If anything goes wrong, the `catch` block **selects** the password so the user can press Ctrl+C (⌘+C on a Mac) themselves — a graceful fallback instead of a broken button.\n\n`showCopyMessage()` hides the message after 4 seconds with `setTimeout`. `clearTimeout()` cancels any older timer first, so clicking Copy twice does not hide the second message too early.',
      code: `function showCopyMessage(text, type) {
  copyMessage.textContent = text;
  copyMessage.className = \`copy-message \${type}\`;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => {
    copyMessage.textContent = "";
    copyMessage.className = "copy-message";
  }, 4000);
}

async function copyPassword() {
  const password = passwordOutput.value;
  if (password === "") {
    showCopyMessage("Nothing to copy yet — tick a box first!", "warning");
    return;
  }

  try {
    await navigator.clipboard.writeText(password);
    showCopyMessage("✅ Copied! Paste it somewhere safe.", "success");
  } catch (error) {
    passwordOutput.focus();
    passwordOutput.select();
    showCopyMessage("📋 Copying is blocked here. The password is selected — press Ctrl+C (or ⌘+C) to copy it.", "warning");
  }
}`
    },
    {
      title: 'Connect everything and test',
      text: '**TODO 10.** The slider fires an **`input`** event every time it moves, and checkboxes fire a **`change`** event when ticked or unticked. Connect them all to `updatePassword()` so the password updates live. Looping over `Object.keys(CHARACTER_SETS)` connects all four checkboxes in three lines. Then make the first password.\n\n**Test checklist:** drag the slider from 6 to 32 · untick everything (hint appears, Copy warns) · tick only Numbers (digits only) · tick two kinds at length 6 and generate many times (both kinds always appear) · click Copy twice quickly.',
      code: `generateButton.addEventListener("click", updatePassword);
lengthSlider.addEventListener("input", updatePassword);
copyButton.addEventListener("click", copyPassword);

Object.keys(CHARACTER_SETS).forEach((type) => {
  document.getElementById(type).addEventListener("change", updatePassword);
});

updatePassword();`
    }
  ],
  starter: {
    html: `<main class="card">
  <h1>🔐 Password Forge</h1>
  <p class="intro">Forge a strong, random password in one click.</p>

  <div class="output">
    <textarea id="password" class="password" rows="2" readonly aria-label="Generated password"></textarea>
    <button id="copy" class="btn btn-copy" title="Copy to clipboard">📋 Copy</button>
  </div>
  <p id="copy-message" class="copy-message"></p>

  <div class="strength">
    <div class="meter"><div id="meter-bar" class="meter-bar empty"></div></div>
    <p class="strength-text">Strength: <strong id="strength-label">–</strong></p>
  </div>

  <div class="options">
    <label class="length-label" for="length-slider">Length: <strong id="length-value">12</strong></label>
    <input id="length-slider" type="range" min="6" max="32" value="12">

    <label class="option"><input type="checkbox" id="uppercase" checked> Uppercase (A–Z)</label>
    <label class="option"><input type="checkbox" id="lowercase" checked> Lowercase (a–z)</label>
    <label class="option"><input type="checkbox" id="numbers" checked> Numbers (0–9)</label>
    <label class="option"><input type="checkbox" id="symbols" checked> Symbols (!@#…)</label>
  </div>

  <button id="generate" class="btn btn-generate">⚡ Generate password</button>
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
  background: linear-gradient(135deg, #0f766e, #134e4a 60%, #042f2e);
  color: #1f2937;
}

.card {
  width: 100%;
  max-width: 460px;
  padding: 26px 24px;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
}

h1 {
  margin: 0;
  font-size: 1.8rem;
  text-align: center;
  color: #115e59;
}

.intro {
  margin: 4px 0 18px;
  text-align: center;
  color: #6b7280;
}

.output {
  display: flex;
  gap: 10px;
}

.password {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  font-family: "Courier New", Courier, monospace;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.4;
  color: #0f172a;
  word-break: break-all;
  background: #f0fdfa;
  border: 3px solid #99f6e4;
  border-radius: 14px;
  resize: none;
  outline: none;
}

.password:focus {
  border-color: #14b8a6;
}

.btn {
  font-weight: 700;
  color: #ffffff;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
}

.btn:active {
  transform: scale(0.96);
}

.btn-copy {
  padding: 0 16px;
  font-size: 1rem;
  background: #0d9488;
}

.btn-copy:hover {
  background: #0f766e;
}

.copy-message {
  min-height: 1.5em;
  margin: 8px 0 4px;
  font-size: 0.9rem;
  font-weight: 600;
}

.copy-message.success {
  color: #15803d;
}

.copy-message.warning {
  color: #b45309;
}

.meter {
  height: 12px;
  overflow: hidden;
  background: #e5e7eb;
  border-radius: 999px;
}

.meter-bar {
  height: 100%;
  border-radius: 999px;
  transition: width 0.3s, background-color 0.3s;
}

.meter-bar.empty {
  width: 0;
}

.meter-bar.weak {
  width: 25%;
  background: #ef4444;
}

.meter-bar.medium {
  width: 50%;
  background: #f59e0b;
}

.meter-bar.strong {
  width: 75%;
  background: #22c55e;
}

.meter-bar.very-strong {
  width: 100%;
  background: #15803d;
}

.strength-text {
  margin: 6px 0 16px;
  color: #4b5563;
}

.options {
  padding: 14px 16px;
  background: #f8fafc;
  border-radius: 16px;
}

.length-label {
  display: block;
  font-weight: 600;
}

#length-slider {
  width: 100%;
  margin: 8px 0 12px;
  accent-color: #0d9488;
}

.option {
  display: block;
  padding: 5px 0;
  cursor: pointer;
}

.option input {
  width: 18px;
  height: 18px;
  margin-right: 8px;
  vertical-align: middle;
  accent-color: #0d9488;
}

.btn-generate {
  width: 100%;
  margin-top: 16px;
  padding: 14px;
  font-size: 1.15rem;
  background: #7c3aed;
}

.btn-generate:hover {
  background: #6d28d9;
}`,
    js: `// ===== 🔐 Password Forge =====
// Follow the numbered steps in the project instructions.

// TODO 1: Make CHARACTER_SETS — an object with the keys uppercase,
//   lowercase, numbers and symbols (the same names as the checkbox ids).


// TODO 2: Grab the elements: password, copy, copy-message, meter-bar,
//   strength-label, length-slider, length-value and generate.
//   Also make: let messageTimer = null;


// TODO 3: Return one random character from a string.
function randomCharacter(text) {

}

// TODO 4: Shuffle an array (Fisher–Yates) and return it.
function shuffle(items) {

}

// TODO 5: Return an array of the character strings whose box is ticked.
//   Use Object.keys(), filter() and map().
function getChosenSets() {

}

// TODO 6: Guarantee one character from each set, fill up, shuffle, join.
function generatePassword(length, sets) {

}

// TODO 7: Turn length + number of kinds into { label, level },
//   and show it on the meter.
function getStrength(length, typeCount) {

}

function showStrength(strength) {

}

// TODO 8: Read the options and show a new password (or a hint if no boxes).
function updatePassword() {

}

// TODO 9: Show a message for 4 seconds / copy with try...catch.
function showCopyMessage(text, type) {

}

async function copyPassword() {

}

// TODO 10: Connect the Generate button, the slider ("input"),
//   each checkbox ("change") and the Copy button. Then call updatePassword().
`
  },
  hints: [
    'A checkbox is ticked when its `.checked` property is `true`. (Its `.value` is always `"on"`, so do not use that!)',
    'Test `getChosenSets()` in the console with different boxes ticked before you write `generatePassword()`.',
    'To guarantee each kind, push one character from every chosen set **first**, then fill up to the length.',
    'If every password starts with a capital letter, then a small letter, then a digit, you forgot to shuffle.',
    'The slider\'s `.value` is text like `"12"` — use `Number()` before comparing or looping.',
    '`await` only works inside an `async` function, and a rejected promise jumps straight into `catch`.',
    'To test the fallback, temporarily write `throw new Error("test");` as the first line inside `try`.'
  ],
  solution: {
    html: `<main class="card">
  <h1>🔐 Password Forge</h1>
  <p class="intro">Forge a strong, random password in one click.</p>

  <div class="output">
    <textarea id="password" class="password" rows="2" readonly aria-label="Generated password"></textarea>
    <button id="copy" class="btn btn-copy" title="Copy to clipboard">📋 Copy</button>
  </div>
  <p id="copy-message" class="copy-message"></p>

  <div class="strength">
    <div class="meter"><div id="meter-bar" class="meter-bar empty"></div></div>
    <p class="strength-text">Strength: <strong id="strength-label">–</strong></p>
  </div>

  <div class="options">
    <label class="length-label" for="length-slider">Length: <strong id="length-value">12</strong></label>
    <input id="length-slider" type="range" min="6" max="32" value="12">

    <label class="option"><input type="checkbox" id="uppercase" checked> Uppercase (A–Z)</label>
    <label class="option"><input type="checkbox" id="lowercase" checked> Lowercase (a–z)</label>
    <label class="option"><input type="checkbox" id="numbers" checked> Numbers (0–9)</label>
    <label class="option"><input type="checkbox" id="symbols" checked> Symbols (!@#…)</label>
  </div>

  <button id="generate" class="btn btn-generate">⚡ Generate password</button>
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
  background: linear-gradient(135deg, #0f766e, #134e4a 60%, #042f2e);
  color: #1f2937;
}

.card {
  width: 100%;
  max-width: 460px;
  padding: 26px 24px;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
}

h1 {
  margin: 0;
  font-size: 1.8rem;
  text-align: center;
  color: #115e59;
}

.intro {
  margin: 4px 0 18px;
  text-align: center;
  color: #6b7280;
}

.output {
  display: flex;
  gap: 10px;
}

.password {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  font-family: "Courier New", Courier, monospace;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.4;
  color: #0f172a;
  word-break: break-all;
  background: #f0fdfa;
  border: 3px solid #99f6e4;
  border-radius: 14px;
  resize: none;
  outline: none;
}

.password:focus {
  border-color: #14b8a6;
}

.btn {
  font-weight: 700;
  color: #ffffff;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
}

.btn:active {
  transform: scale(0.96);
}

.btn-copy {
  padding: 0 16px;
  font-size: 1rem;
  background: #0d9488;
}

.btn-copy:hover {
  background: #0f766e;
}

.copy-message {
  min-height: 1.5em;
  margin: 8px 0 4px;
  font-size: 0.9rem;
  font-weight: 600;
}

.copy-message.success {
  color: #15803d;
}

.copy-message.warning {
  color: #b45309;
}

.meter {
  height: 12px;
  overflow: hidden;
  background: #e5e7eb;
  border-radius: 999px;
}

.meter-bar {
  height: 100%;
  border-radius: 999px;
  transition: width 0.3s, background-color 0.3s;
}

.meter-bar.empty {
  width: 0;
}

.meter-bar.weak {
  width: 25%;
  background: #ef4444;
}

.meter-bar.medium {
  width: 50%;
  background: #f59e0b;
}

.meter-bar.strong {
  width: 75%;
  background: #22c55e;
}

.meter-bar.very-strong {
  width: 100%;
  background: #15803d;
}

.strength-text {
  margin: 6px 0 16px;
  color: #4b5563;
}

.options {
  padding: 14px 16px;
  background: #f8fafc;
  border-radius: 16px;
}

.length-label {
  display: block;
  font-weight: 600;
}

#length-slider {
  width: 100%;
  margin: 8px 0 12px;
  accent-color: #0d9488;
}

.option {
  display: block;
  padding: 5px 0;
  cursor: pointer;
}

.option input {
  width: 18px;
  height: 18px;
  margin-right: 8px;
  vertical-align: middle;
  accent-color: #0d9488;
}

.btn-generate {
  width: 100%;
  margin-top: 16px;
  padding: 14px;
  font-size: 1.15rem;
  background: #7c3aed;
}

.btn-generate:hover {
  background: #6d28d9;
}`,
    js: `// ===== 🔐 Password Forge =====

// 1. The characters each option can use.
//    The keys match the checkbox ids in the HTML!
const CHARACTER_SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{}?"
};

// 2. Grab the elements
const passwordOutput = document.getElementById("password");
const copyButton = document.getElementById("copy");
const copyMessage = document.getElementById("copy-message");
const meterBar = document.getElementById("meter-bar");
const strengthLabel = document.getElementById("strength-label");
const lengthSlider = document.getElementById("length-slider");
const lengthValue = document.getElementById("length-value");
const generateButton = document.getElementById("generate");

let messageTimer = null; // remembers the timer that hides the copy message

// 3. One random character from a string
function randomCharacter(text) {
  const index = Math.floor(Math.random() * text.length);
  return text[index];
}

// 4. Fisher–Yates shuffle: walk backwards, swapping with a random earlier spot
function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]]; // swap using destructuring
  }
  return items;
}

// 5. The character strings whose checkbox is ticked
function getChosenSets() {
  return Object.keys(CHARACTER_SETS)
    .filter((type) => document.getElementById(type).checked)
    .map((type) => CHARACTER_SETS[type]);
}

// 6. Guarantee one of each chosen kind, fill up, then shuffle
function generatePassword(length, sets) {
  const characters = [];

  sets.forEach((set) => {
    characters.push(randomCharacter(set));
  });

  const allCharacters = sets.join("");
  while (characters.length < length) {
    characters.push(randomCharacter(allCharacters));
  }

  return shuffle(characters).join("");
}

// 7. Strength: points for variety and for length
function getStrength(length, typeCount) {
  let points = typeCount - 1; // 0 to 3 points for variety
  if (length >= 8) {
    points++;
  }
  if (length >= 12) {
    points++;
  }
  if (length >= 16) {
    points++;
  }

  if (points >= 6) {
    return { label: "Very strong 💪", level: "very-strong" };
  } else if (points >= 5) {
    return { label: "Strong 🙂", level: "strong" };
  } else if (points >= 3) {
    return { label: "Medium 😐", level: "medium" };
  }
  return { label: "Weak 😟", level: "weak" };
}

function showStrength(strength) {
  meterBar.className = \`meter-bar \${strength.level}\`;
  strengthLabel.textContent = strength.label;
}

// 8. Read the options and show a fresh password
function updatePassword() {
  const length = Number(lengthSlider.value);
  lengthValue.textContent = length;

  const sets = getChosenSets();
  if (sets.length === 0) {
    passwordOutput.value = "";
    passwordOutput.placeholder = "Tick at least one box ☑️";
    showStrength({ label: "–", level: "empty" });
    return;
  }

  passwordOutput.value = generatePassword(length, sets);
  showStrength(getStrength(length, sets.length));
}

// 9. Copying, with a graceful plan B
function showCopyMessage(text, type) {
  copyMessage.textContent = text;
  copyMessage.className = \`copy-message \${type}\`;
  clearTimeout(messageTimer); // cancel an older timer so it cannot hide this message early
  messageTimer = setTimeout(() => {
    copyMessage.textContent = "";
    copyMessage.className = "copy-message";
  }, 4000);
}

async function copyPassword() {
  const password = passwordOutput.value;
  if (password === "") {
    showCopyMessage("Nothing to copy yet — tick a box first!", "warning");
    return;
  }

  try {
    await navigator.clipboard.writeText(password);
    showCopyMessage("✅ Copied! Paste it somewhere safe.", "success");
  } catch (error) {
    // The clipboard is missing or blocked: select the text so the user can copy it
    passwordOutput.focus();
    passwordOutput.select();
    showCopyMessage("📋 Copying is blocked here. The password is selected — press Ctrl+C (or ⌘+C) to copy it.", "warning");
  }
}

// 10. Connect everything, then make the first password
generateButton.addEventListener("click", updatePassword);
lengthSlider.addEventListener("input", updatePassword);
copyButton.addEventListener("click", copyPassword);

Object.keys(CHARACTER_SETS).forEach((type) => {
  document.getElementById(type).addEventListener("change", updatePassword);
});

updatePassword();`,
    output: 'A white card on a dark teal background. A random 12-character password such as `q7#Rv!x2Lm@T` appears straight away, with a green bar three-quarters full and *Strength: Strong 🙂*. Dragging the slider to 20 instantly makes a longer password and *Very strong 💪*. Unticking every box empties the password box, shows *Tick at least one box ☑️* and an empty meter. **Copy** shows *✅ Copied! Paste it somewhere safe.* — or, where the clipboard is blocked, selects the password and explains how to copy it with Ctrl+C. The message fades away after 4 seconds.'
  },
  explanation: [
    {
      title: 'Matching names make the code short',
      text: 'The checkbox ids (`uppercase`, `lowercase`, `numbers`, `symbols`) are the same as the keys of `CHARACTER_SETS`. So one chain of array methods does everything: `Object.keys()` lists the kinds, `filter()` keeps the ticked ones, and `map()` swaps each name for its characters. Adding a fifth option later only needs a new key and a new checkbox — no new logic.',
      code: `// Only lowercase and numbers ticked:
// Object.keys(...)  → ["uppercase", "lowercase", "numbers", "symbols"]
// .filter(...)      → ["lowercase", "numbers"]
// .map(...)         → ["abcdefghijklmnopqrstuvwxyz", "0123456789"]`
    },
    {
      title: 'Guarantee, fill, shuffle',
      text: 'If you picked every character from one big mixed string, a short password might, by bad luck, contain no numbers at all — even though *Numbers* is ticked. So `generatePassword()` first adds **one character from each chosen set**, then fills the rest from all of them together, then shuffles. Trace it with length 6 and two sets (lowercase, numbers):\n- guarantee → `["k", "4"]`\n- fill to 6 → `["k", "4", "p", "9", "a", "r"]`\n- shuffle → `["9", "r", "k", "a", "4", "p"]` → `"9rka4p"`',
      code: `sets.forEach((set) => {
  characters.push(randomCharacter(set)); // one of each kind
});
while (characters.length < length) {
  characters.push(randomCharacter(allCharacters)); // fill up
}
return shuffle(characters).join(""); // mix and glue`
    },
    {
      title: 'How the shuffle works',
      text: 'The loop starts at the last position and walks back to position 1. At each position `i`, it picks a random position `j` from 0 to `i` and swaps the two items. Items behind `i` are already "settled", so each item ends up in a fair random place. The destructuring swap `[a, b] = [b, a]` builds a little array of the two values in swapped order and unpacks it straight back into the two places.',
      code: `let first = "A";
let second = "B";
[first, second] = [second, first];
console.log(first, second); // B A`
    },
    {
      title: 'Strength as an object',
      text: '`getStrength()` returns **two** pieces of information at once by returning an object: a `label` for people to read and a `level` that is also a CSS class. `showStrength()` sets `className` to `"meter-bar"` plus the level, and the CSS decides the width and colour of the bar. Here is how some settings score:\n- 6 characters, lowercase only → 0 points → **Weak**\n- 10 characters, 3 kinds → 2 + 1 = 3 → **Medium**\n- 12 characters, 4 kinds → 3 + 2 = 5 → **Strong**\n- 16 characters, 4 kinds → 3 + 3 = 6 → **Very strong**',
      code: `const strength = getStrength(12, 4);
console.log(strength.label); // Strong 🙂
console.log(strength.level); // strong`
    },
    {
      title: 'A copy button that never breaks',
      text: 'The clipboard is protected, because websites secretly changing what you copied would be dangerous. So `navigator.clipboard.writeText()` returns a **promise** that can be *rejected* — and inside some frames (like the one running your project in the Academy), `navigator.clipboard` may not even exist. Both problems throw an error at the `await` line, which jumps into `catch`. Instead of failing silently, we **select** the password and tell the user exactly what to press. That is called *graceful degradation*: the feature still works, just in a simpler way.',
      code: `try {
  await navigator.clipboard.writeText(password);
  showCopyMessage("✅ Copied! Paste it somewhere safe.", "success");
} catch (error) {
  passwordOutput.select();
  // ...explain how to copy by hand
}`
    },
    {
      title: 'Live updates and tidy timers',
      text: 'The slider\'s `input` event fires continuously while it is dragged, and each checkbox fires `change`. Because they all call `updatePassword()`, the password, the length number and the meter always match the options. For the copy message, `setTimeout()` hides it after 4 seconds. `setTimeout` returns an id number, which we keep in `messageTimer`; `clearTimeout(messageTimer)` cancels the previous timer whenever a new message appears.',
      code: `clearTimeout(messageTimer);
messageTimer = setTimeout(() => {
  copyMessage.textContent = "";
}, 4000);`
    },
    {
      title: 'Is Math.random() safe for real passwords?',
      text: '`Math.random()` is great for games, but it is **not** designed for security: its numbers come from a formula that clever attackers can sometimes predict. Real password tools use `crypto.getRandomValues()`, which gets randomness the operating system has collected from hard-to-predict events. Our Password Forge is perfect for learning how generators work — and switching to `crypto` is the Challenger extension.'
    }
  ],
  mistakes: [
    {
      title: 'Reading .value instead of .checked',
      wrong: `if (document.getElementById("numbers").value) {
  // use numbers
}`,
      right: `if (document.getElementById("numbers").checked) {
  // use numbers
}`,
      why: 'A checkbox\'s `.value` is the text `"on"` whether it is ticked or not, and non-empty text counts as true — so every option seems ticked. `.checked` is `true` only when the box is actually ticked.'
    },
    {
      title: 'Not guaranteeing each chosen kind',
      wrong: `const allCharacters = sets.join("");
let password = "";
while (password.length < length) {
  password = password + randomCharacter(allCharacters);
}`,
      right: `const characters = [];
sets.forEach((set) => {
  characters.push(randomCharacter(set));
});
const allCharacters = sets.join("");
while (characters.length < length) {
  characters.push(randomCharacter(allCharacters));
}`,
      why: 'Picking only from the mixed string means a ticked kind can be missing by chance — try length 6 with all boxes ticked a few times and you will see passwords with no digits or no symbols. Add one of each kind first. (Then shuffle, as the solution does!)'
    },
    {
      title: 'Forgetting to shuffle',
      wrong: `return characters.join("");`,
      right: `return shuffle(characters).join("");`,
      why: 'Without shuffling, the guaranteed characters always come first in the same order: capital, small letter, digit, symbol. A pattern like that makes passwords easier to guess.'
    },
    {
      title: 'Copying without await and try/catch',
      wrong: `function copyPassword() {
  navigator.clipboard.writeText(passwordOutput.value);
  showCopyMessage("✅ Copied!", "success");
}`,
      right: `async function copyPassword() {
  try {
    await navigator.clipboard.writeText(passwordOutput.value);
    showCopyMessage("✅ Copied!", "success");
  } catch (error) {
    passwordOutput.select();
    showCopyMessage("Copying is blocked — press Ctrl+C.", "warning");
  }
}`,
      why: 'Without `await`, the success message appears *before* the copy has finished — even when it fails. Without `try`/`catch`, a blocked clipboard causes an error and the user gets no help at all.'
    }
  ],
  teacher: {
    overview: 'This project mixes **data-driven code** (character sets, checkboxes matched to object keys) with **real-world robustness** (a guarantee rule, a fair shuffle, and a clipboard fallback). The "aha" moments: (1) `Object.keys` + `filter` + `map` can turn a set of checkboxes into data in one chain; (2) random does not mean "guaranteed to include" — you have to design for it; (3) good apps plan for things going wrong (the clipboard may be blocked) instead of just hoping. It is also a natural moment to talk about online safety: long, unique passwords and password managers.',
    script: [
      'Start with a safety chat (5 min): "What makes a password strong?" Collect ideas. Agree: long, unpredictable, different for every site, and never shared. Mention that grown-ups often use a password manager.',
      'Unplugged: give them four piles of paper slips (capitals, small letters, digits, symbols). Ask them to make a random 8-character password by pulling slips without looking. Ask: "Did you get at least one of each? How could we *guarantee* it?" (Take one from each pile first.)',
      'Then ask: "If we always take capital, small, digit, symbol first, what pattern appears?" Shuffle the slips on the table — that is the shuffle step.',
      'Build TODO 1–5. Test `getChosenSets()` in the console with different boxes ticked.',
      'Build `generatePassword()`. Test it in the console: `generatePassword(6, ["abc", "123"])` several times — does a digit always appear?',
      'Add strength. Ask them to calculate the points for a few settings on paper *before* checking on screen.',
      'Copy button: first build it without `try`/`catch` and run it inside the Academy (where the clipboard may be blocked). Look at the error in the console together. Then add the plan B. Say: "Good apps expect problems."',
      'Code review: "Which single line would you change to add a fifth option, like emojis?" (A new key in `CHARACTER_SETS` plus a checkbox — no other code!)'
    ],
    questionsToAsk: [
      'Why do we push one character from every chosen set first? (To guarantee each ticked kind appears at least once.)',
      'Why do we shuffle afterwards? (So the guaranteed characters are not always at the start in the same order.)',
      'What is the difference between a checkbox\'s `.value` and `.checked`? (`.value` is always "on"; `.checked` is true/false.)',
      'What happens in `copyPassword()` if the clipboard is blocked? (`await` throws, `catch` selects the password and explains Ctrl+C.)',
      'Why can the slider not go below 6? (There must be room for up to 4 guaranteed characters — and short passwords are weak anyway.)'
    ],
    watchFor: [
      'Using `.value` on checkboxes, which makes every box look ticked.',
      'Building the password as a string and then struggling to shuffle it — arrays are easier to shuffle, and `join("")` makes the string at the end.',
      'Forgetting `Number()` on the slider value and comparing text.',
      'Assuming the clipboard always works because it worked once on their own computer.'
    ],
    explorerTips: 'Use the explorer milestone: fixed length, two kinds of characters, one button. Use the paper-slip activity again for the guarantee rule. Skip the Fisher–Yates explanation at first — let them call `shuffle()` as a ready-made "magic box", and explain how it works later with playing cards.',
    challengerTips: 'Ask for the `crypto.getRandomValues()` upgrade and the "no look-alike characters" option. Then discuss: "Roughly how many possible 12-character passwords are there with 80 possible characters?" (80 to the power of 12 — use `80 ** 12` in the console.) Ask them to measure strength from the password itself instead of from the settings.'
  },
  explorer: {
    note: '**Milestone version:** a fixed length of 12, using lowercase letters and numbers only, and a **Generate** button that shows the password. Build it with `randomCharacter()` and a loop. Then add the checkboxes, then the length slider, then the guarantee rule and shuffle, and finally the strength meter and Copy button.'
  },
  challenger: {
    note: '**Extra feature:** make it truly secure. Replace `Math.random()` with the browser\'s cryptographic generator: `crypto.getRandomValues(new Uint32Array(1))[0]` gives a big random whole number, and `% text.length` turns it into an index (this has a *tiny* bias — research "modulo bias" to see why and how to remove it). Then add an **Avoid look-alikes** checkbox that removes confusing characters like `O`, `0`, `l`, `1` and `I` from the sets.'
  },
  extensions: [
    'Use `crypto.getRandomValues()` instead of `Math.random()` for security-grade randomness.',
    'Add an "Avoid look-alike characters" option that removes O, 0, l, 1 and I.',
    'Keep a list of the last five generated passwords, with a button to clear it (think carefully: is it safe to save them in `localStorage`?).',
    'Add a "passphrase" mode that joins 4 random words from an array, like `tiger-cloud-pizza-rocket`.',
    'Measure strength from the actual password text (length plus which kinds it really contains) so the meter can also check a password the user types.'
  ],
  quiz: [
    {
      q: 'What does this give?',
      code: 'Object.keys({ uppercase: "ABC", numbers: "123" })',
      options: ['["ABC", "123"]', '["uppercase", "numbers"]', '2', '{ uppercase: "ABC" }'],
      answer: 1,
      hint: 'Keys are the names on the *left* of the colons.',
      explain: '`Object.keys()` returns an array of the property names: `["uppercase", "numbers"]`. That is why the checkbox ids are the same as the keys.'
    },
    {
      q: 'Why does `generatePassword()` add one character from each chosen set before filling the rest?',
      options: [
        'To make the password shorter',
        'Because Math.random() cannot pick symbols',
        'To sort the characters into order',
        'To guarantee every ticked kind appears at least once'
      ],
      answer: 3,
      hint: 'What could happen by bad luck if every character came from one mixed pile?',
      explain: 'Random picks from a mixed pile might miss a kind completely. Taking one from each chosen set first makes sure every ticked kind is in the password.'
    },
    {
      q: '`a` is `"X"` and `b` is `"Y"`. What does `[a, b] = [b, a];` do?',
      options: ['Swaps them: a is "Y" and b is "X"', 'Makes both "X"', 'Makes both "Y"', 'Causes an error'],
      answer: 0,
      hint: 'The right side builds the array `["Y", "X"]` first.',
      explain: 'The right side is worked out first: `["Y", "X"]`. Destructuring then unpacks it into `a` and `b`, swapping them without a spare variable.'
    },
    {
      q: 'In the solution, what happens when Copy is clicked but the clipboard is blocked?',
      options: [
        'The page crashes',
        'It still says "Copied!"',
        'The catch block selects the password and explains how to copy it by hand',
        'A new password is generated'
      ],
      answer: 2,
      hint: 'Where does the code jump when `await` throws an error?',
      explain: 'The blocked clipboard throws at `await`, so the `catch` block runs: it selects the password and shows a message about Ctrl+C (or ⌘+C).'
    },
    {
      q: 'Using `getStrength()`, what level do a length of 12 and all 4 kinds give?',
      options: ['Weak', 'Medium', 'Very strong', 'Strong'],
      answer: 3,
      hint: 'Variety points are `typeCount - 1`. Then add 1 for each length check that passes.',
      explain: '4 kinds give 3 points; length 12 passes the `>= 8` and `>= 12` checks for 2 more. 5 points means **Strong**. Length 16 would add one more point and make it Very strong.'
    }
  ],
  flashcards: [
    { front: 'Checkbox ticked or not?', back: 'Read its `.checked` property: `true` or `false`. (`.value` is always "on".)' },
    { front: 'Guarantee + fill + shuffle?', back: 'Add one character from each chosen set, fill up from all of them, then shuffle so the guaranteed ones are not always first.' },
    { front: 'How do you handle a clipboard that might be blocked?', back: 'Use `try { await navigator.clipboard.writeText(text); } catch (error) { ... }` and offer a fallback, like selecting the text.' }
  ],
  summary: [
    'Store options as data; when checkbox ids match object keys, `Object.keys()` + `filter()` + `map()` reads them all in one chain.',
    'Randomness alone does not guarantee anything — add one of each chosen kind first, then fill, then shuffle.',
    'The Fisher–Yates shuffle swaps each item with a random earlier one; `[a, b] = [b, a]` swaps in one line.',
    'Returning an object lets a function give back several things at once, like a label and a CSS class.',
    '`async`/`await` with `try`/`catch` lets the Copy button fail gracefully, and `clearTimeout()` keeps message timers tidy.',
    '`Math.random()` is fine for learning; real security tools use `crypto.getRandomValues()`.'
  ]
});
