JSA.lesson({
  id: 'l8-10',
  title: 'Button Click Events',
  objectives: [
    'Read what a user typed into an input box with `input.value`, inside a click handler.',
    'Convert typed text into a number with `Number()`, remembering that `value` is always a string.',
    'Check input with `if` before using it: refuse empty boxes and things that are not numbers.',
    'Clear the box after use and let the **Enter** key do the same job as the button.'
  ],
  explanation: [
    'Buttons and input boxes are a team. The user **types** something into an `<input>`, **clicks** a button, and your click handler reads what they typed and does something with it. This is how search boxes, calculators, chat apps and quizzes all work.',
    'Every input box has a **`value`** property: the text inside it right now. `celsiusBox.value` gives you what the user typed. You can also **set** it: `celsiusBox.value = "";` empties the box.',
    'Read the value **inside** the click handler. If you read it at the top of your script, you get what was in the box when the page loaded — usually nothing! Inside the handler, you get what is there at the moment of the click.',
    '`value` is **always a string**, even if the user typed digits. `"20" + 5` is `"205"`! Convert it with **`Number()`** before doing maths: `const celsius = Number(celsiusBox.value);`. If the text is not a number (like `"hot"`), `Number()` gives `NaN`, which you can test with `isNaN()`.',
    'Never trust input — **validate** it with `if` first:\n- **Empty?** `if (text === "")` — show a friendly message and stop. (Watch out: `Number("")` is `0`, not `NaN`, so you must check for empty text **before** converting.)\n- **Not a number?** `if (isNaN(number))` — ask for digits.\n- **Makes no sense?** For example, an age of 500. Check the range.\nThe `.trim()` string method removes spaces from both ends, so a box with only spaces counts as empty. A `return;` inside the handler stops it early.',
    'Nice apps also **clear the box** after a successful action (`box.value = "";`) and put the typing cursor back in it with **`box.focus();`**, so the user can type the next thing straight away.',
    'Many users press **Enter** instead of clicking. Put your work in a **named function**, give it to the button\'s click listener, and also call it from a `keydown` listener on the input when `event.key === "Enter"`. One function, two ways to trigger it.'
  ],
  keyTerms: [
    { term: 'value', meaning: 'The property holding the text inside an input box. Always a string. Set it to `""` to clear the box.' },
    { term: 'validation', meaning: 'Checking that input is sensible (not empty, a real number, in range) before using it.' },
    { term: 'NaN', meaning: '"Not a Number" — what `Number()` gives for text like `"hot"`. Test for it with `isNaN()`.' },
    { term: 'trim()', meaning: 'A string method that removes spaces from the start and end: `"  hi  ".trim()` is `"hi"`.' },
    { term: 'focus()', meaning: 'A method that puts the typing cursor into an input box, ready for typing.' }
  ],
  realLife: {
    emoji: '🏧',
    title: 'The school canteen card machine',
    text: 'At the canteen top-up machine, you **type** an amount and press **OK**. The machine does not blindly trust you. It checks: did you type anything at all? Is it a real number? Is it more than 0 and not silly, like a million? Only then does it add the money and show your new balance. Then it **clears the screen** for the next person. Your button handlers should be just as careful: read the box, check it, use it, clear it.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'A careful click handler',
      nodes: [
        { kind: 'start', text: 'Button clicked (or Enter pressed)' },
        { kind: 'io', text: 'Read the box: const text = box.value.trim();' },
        { kind: 'decision', text: 'Is the text empty?', yes: 'Show "Please type something" and return', no: 'Carry on' },
        { kind: 'process', text: 'Convert: const n = Number(text);' },
        { kind: 'decision', text: 'isNaN(n)?', yes: 'Show "Numbers only, please" and return', no: 'Carry on' },
        { kind: 'process', text: 'Do the maths and show the answer with textContent' },
        { kind: 'end', text: 'Clear the box and focus it, ready for the next go' }
      ]
    },
    {
      type: 'table',
      caption: 'What `Number()` does with typed text',
      headers: ['Typed in the box', '`box.value`', '`Number(box.value)`'],
      rows: [
        ['25', '`"25"`', '`25`'],
        ['-3.5', '`"-3.5"`', '`-3.5`'],
        ['hot', '`"hot"`', '`NaN`'],
        ['(nothing)', '`""`', '`0` (careful!)']
      ]
    }
  ],
  syntax: {
    code: 'button.addEventListener("click", function () {\n  const text = box.value.trim();      // read INSIDE the handler\n  if (text === "") {\n    message.textContent = "Please type something!";\n    return;                           // stop here\n  }\n  const number = Number(text);        // string -> number\n  if (isNaN(number)) {\n    message.textContent = "Numbers only, please!";\n    return;\n  }\n  message.textContent = "Double: " + number * 2;\n  box.value = "";                     // clear the box\n  box.focus();                        // ready for more typing\n});',
    notes: [
      '`box.value` is always a **string** — use `Number()` before maths.',
      'Check for empty text **before** converting, because `Number("")` is `0`.',
      '`return;` inside a handler stops it early, after showing an error message.',
      'For the Enter key, listen for `keydown` on the input and check `event.key === "Enter"`.'
    ]
  },
  example: {
    title: 'Temperature converter and a like button',
    html: `<div class="app">
  <h2>🌡️ Temperature Converter</h2>
  <input id="celsius" type="text" placeholder="Degrees Celsius">
  <button id="convert">Convert</button>
  <p id="result">Type a temperature and press Convert (or Enter).</p>
  <hr>
  <button id="like">👍 Like</button>
  <span id="likes">0 likes</span>
</div>`,
    css: `body { font-family: sans-serif; background: #e8f7ff; padding: 16px; }
.app { background: white; border-radius: 16px; padding: 16px; width: 300px; }
input { padding: 6px; font-size: 16px; width: 140px; }
button { padding: 6px 12px; font-size: 16px; border-radius: 8px; }
#result { font-weight: bold; }`,
    code: `const celsiusBox = document.getElementById("celsius");
const convertButton = document.getElementById("convert");
const result = document.getElementById("result");
const likeButton = document.getElementById("like");
const likesText = document.getElementById("likes");

function convert() {
  const text = celsiusBox.value.trim();
  if (text === "") {
    result.textContent = "⚠️ Please type a number first!";
    return;
  }

  const celsius = Number(text);
  if (isNaN(celsius)) {
    result.textContent = "⚠️ That is not a number!";
    return;
  }

  const fahrenheit = celsius * 9 / 5 + 32;
  let feeling = "😊 Lovely";
  if (celsius <= 0) {
    feeling = "🥶 Freezing";
  } else if (celsius >= 30) {
    feeling = "🥵 Scorching";
  }

  result.textContent = celsius + "°C = " + fahrenheit + "°F " + feeling;
  console.log(typeof text, typeof celsius);
  celsiusBox.value = "";
  celsiusBox.focus();
}

convertButton.addEventListener("click", convert);

celsiusBox.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    convert();
  }
});

let likes = 0;
likeButton.addEventListener("click", function () {
  likes = likes + 1;
  if (likes === 1) {
    likesText.textContent = "1 like";
  } else {
    likesText.textContent = likes + " likes";
  }
});`,
    output: `Nothing happens until you use the page:
- Type 100 and click Convert (or press Enter): the result says "100°C = 212°F 🥵 Scorching", the box empties, and the console shows "string number".
- Type 25: "25°C = 77°F 😊 Lovely". Type -5: "-5°C = 23°F 🥶 Freezing".
- Click Convert with an empty box: "⚠️ Please type a number first!". Type "hot": "⚠️ That is not a number!".
- Click 👍 Like: "1 like", then "2 likes", "3 likes"...`,
    dom: true
  },
  lineByLine: [
    { code: 'const text = celsiusBox.value.trim();', explain: 'Read what is in the box **right now** (we are inside the function that runs on each click) and trim off any spaces.' },
    { code: 'if (text === "") {', explain: 'Validation step 1: an empty box. Show a friendly message and `return` to stop the function early.' },
    { code: 'const celsius = Number(text);', explain: 'Turn the string into a number so we can do maths. `"100"` becomes `100`; `"hot"` becomes `NaN`.' },
    { code: 'if (isNaN(celsius)) {', explain: 'Validation step 2: `isNaN` is `true` when the text was not a number.' },
    { code: 'const fahrenheit = celsius * 9 / 5 + 32;', explain: 'The real formula for converting Celsius to Fahrenheit.' },
    { code: 'celsiusBox.value = "";', explain: 'Clear the box after a successful conversion, then `focus()` puts the cursor back in it.' },
    { code: 'convertButton.addEventListener("click", convert);', explain: 'The button runs the named function `convert` (no brackets — we pass it, we do not call it).' },
    { code: 'if (event.key === "Enter") {', explain: 'Pressing Enter in the box calls the **same** function, so both ways behave identically.' }
  ],
  mistakes: [
    {
      title: 'Reading the value outside the handler',
      wrong: `const typed = nameBox.value;   // read once, when the page loads
greetButton.addEventListener("click", function () {
  greeting.textContent = "Hi, " + typed + "!";
});`,
      right: `greetButton.addEventListener("click", function () {
  const typed = nameBox.value;  // read at the moment of the click
  greeting.textContent = "Hi, " + typed + "!";
});`,
      why: 'Code outside the handler runs once, when the page loads — when the box is still empty. So `typed` is always `""`, and every click says "Hi, !". Read `value` **inside** the handler to get what the user has typed by then.'
    },
    {
      title: 'Doing maths with the string',
      wrong: `const total = pocketBox.value + 5;   // "10" + 5 = "105"`,
      right: `const total = Number(pocketBox.value) + 5;   // 10 + 5 = 15`,
      why: '`value` is always a string, so `+` joins instead of adding. Convert with `Number()` first.'
    },
    {
      title: 'Converting before checking for an empty box',
      wrong: `const age = Number(ageBox.value);
if (isNaN(age)) {
  message.textContent = "Please type your age";
}`,
      right: `const text = ageBox.value.trim();
if (text === "") {
  message.textContent = "Please type your age";
} else {
  const age = Number(text);
}`,
      why: '`Number("")` is `0`, not `NaN`, so an empty box sneaks past the `isNaN` check and the program carries on with an age of 0. Check for empty text first, then convert.'
    },
    {
      title: 'Using textContent on an input box',
      wrong: `const typed = nameBox.textContent;`,
      right: `const typed = nameBox.value;`,
      why: 'An `<input>` is an empty element — it has no content between tags, so its `textContent` is always `""`. What the user typed lives in `value`.'
    }
  ],
  teacher: {
    overview: 'This lesson turns pages into tools that respond to what the user types. The habits to build: read `value` **inside** the handler, convert with `Number()`, **validate before using**, then clear and focus. Putting the work in a named function that both the button and the Enter key use is a big step towards organised code.',
    script: [
      'Role-play the canteen machine: one student types an amount on a sticky note, the other is the machine and must check it (empty? a number? sensible?) before "adding money". Try silly inputs on purpose.',
      'Open the example. Type 100, click Convert. Then 25 and -5. Ask them to explain each line of the result.',
      'Now try to break it: an empty box, spaces only, the word "hot". Show how each `if` catches a problem. Ask: "What would happen without these checks?"',
      'Show the string trap in the console: `"20" + 5` versus `Number("20") + 5`.',
      'Show the "read outside the handler" bug: move `const text = ...` outside `convert` and see that it always says the box is empty.',
      'Point out the Enter key: one named function, two listeners. Ask them to explain why we did not copy the code twice.',
      'Let them add a Kelvin line (`celsius + 273.15`) to the result.',
      'Practice and quiz. Ask: "What are the steps of a careful click handler?" (Read, check, convert, check, use, clear.)'
    ],
    questionsToAsk: [
      'What type is `box.value`? (Always a string.)',
      'Why do we check for an empty box before using `Number()`? (`Number("")` is `0`, which would sneak past `isNaN`.)',
      'Where should you read `box.value` — at the top of the script or inside the handler? (Inside the handler.)',
      'How do we make Enter do the same as the button? (A `keydown` listener on the input that calls the same function when `event.key === "Enter"`.)'
    ],
    watchFor: [
      'Reading `value` once at the top of the script.',
      'Forgetting `Number()` and getting joined strings.',
      'Using `textContent` on an input.',
      'Not stopping (`return`) after showing an error message.'
    ],
    explorerTips: 'Start with the like button (no input at all), then a simple "type your name and click hello" before the converter. Add one validation check at a time and test it by trying to break the page.',
    challengerTips: 'Ask for extra validation (sensible ranges) and the Enter key on every input. The challenge is an age-in-days calculator with three separate checks, clearing and Enter support — a full "careful handler".'
  },
  explorer: {
    analogy: 'Think of a **post box** 📮 with a postman:\n- The **input box** is the post box. People drop letters (text) in.\n- The **button** is the postman\'s bell.\n- When the bell rings (click), the postman **opens the box right then** (reads `value` inside the handler) — not first thing in the morning, when it was empty!\n- He checks each letter: is there anything there? Is the address readable? (validation)\n- Then he delivers it and leaves the box **empty** for the next letters (`box.value = ""`).'
  },
  challenger: {
    deeper: '**`return` as an early exit:** writing `return;` after each error message (a "guard clause") keeps the happy path un-indented and easy to read, instead of nesting lots of `else` blocks.\n\n**`type="number"` inputs:** an input with `type="number"` only lets people type numbers, but its `value` is **still a string**, and it is `""` if the box is empty or invalid. You still need `Number()` and an empty check.\n\n**Disabling a button:** `button.disabled = true;` greys out a button so it cannot be clicked — useful when a game is over.\n\nTry this on the converter page from the example:',
    code: `const box = document.getElementById("celsius");
box.value = "37";
console.log(box.value + 1);
console.log(Number(box.value) + 1);
console.log(Number(""));
console.log(isNaN(Number("warm")));`,
    output: `371
38
0
true`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'The page has `<input id="pet-name">`, stored in `petBox`. How do you read what the user typed?',
      options: ['`petBox.textContent`', '`petBox.innerHTML`', '`petBox.value`', '`petBox.typed`'],
      answer: 2,
      hints: ['Input boxes are empty elements — the typed text is not "content".'],
      solution: '`petBox.value` holds the text in the box. An input has no content between tags, so `textContent` and `innerHTML` are empty.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: if the user types `42` into an input box, `box.value` is the number `42`.',
      answer: false,
      hints: ['What type is everything that comes out of an input box?'],
      solution: '**False.** It is the **string** `"42"`. Convert it with `Number(box.value)` before doing maths.'
    },
    {
      id: 'p3', type: 'predict', dom: true,
      q: 'The page has `<input id="age" value="11">` (so the box already contains 11). What does this print?',
      html: `<input id="age" value="11">`,
      code: `const ageBox = document.getElementById("age");
console.log(ageBox.value + 2);
console.log(Number(ageBox.value) + 2);`,
      options: ['13\n13', '112\n13', '13\n112', '112\n112'],
      answer: 1,
      hints: ['The first line uses the string as it is.', 'The second line converts it first.'],
      solution: '`ageBox.value` is the string `"11"`, so `"11" + 2` joins to **112**. After `Number()`, `11 + 2` is **13**.'
    },
    {
      id: 'p4', type: 'error', dom: true,
      q: 'However much Ella types, clicking the button always says `Hi, !`. What is wrong?',
      html: `<input id="name" placeholder="Your name">
<button id="greet">Greet me</button>
<p id="greeting"></p>`,
      code: `const nameBox = document.getElementById("name");
const greetButton = document.getElementById("greet");
const greeting = document.getElementById("greeting");
const typed = nameBox.value;

greetButton.addEventListener("click", function () {
  greeting.textContent = "Hi, " + typed + "!";
});`,
      options: [
        '`value` only works on buttons.',
        'The value is read once when the page loads (when the box is empty), instead of inside the click handler.',
        'She should use `nameBox.textContent`.',
        'The button needs a `"keydown"` listener.'
      ],
      answer: 1,
      solutionCode: `const nameBox = document.getElementById("name");
const greetButton = document.getElementById("greet");
const greeting = document.getElementById("greeting");

greetButton.addEventListener("click", function () {
  const typed = nameBox.value;
  greeting.textContent = "Hi, " + typed + "!";
});

// Test it:
nameBox.value = "Ella";
greetButton.click();
console.log(greeting.textContent);`,
      output: 'Hi, Ella!',
      hints: ['When does the line `const typed = nameBox.value;` run?', 'What was in the box at that moment?'],
      solution: 'The line outside the handler runs once, at page load, when the box is empty — so `typed` is always `""`. Moving it **inside** the handler reads the box at the moment of the click.'
    },
    {
      id: 'p5', type: 'fill', dom: true,
      q: 'The box contains `7`. Fill in the blank so the code doubles it properly and prints `14`.',
      html: `<input id="amount" value="7">`,
      code: `const box = document.getElementById("amount");
const amount = ___(box.value);
console.log(amount * 2);`,
      blanks: [['Number']],
      output: '14',
      hints: ['Which function turns a string into a number?'],
      solution: '`Number(box.value)` turns `"7"` into `7`, so `amount * 2` is **14**.'
    },
    {
      id: 'p6', type: 'code', dom: true,
      q: '**Friendly greeter.** When the `greet` button is clicked:\n- if the name box (id `name`) is empty (ignoring spaces), show `Please type your name!` in `message`;\n- otherwise show `Hello, ` + the name + `! 👋`.',
      html: `<input id="name" placeholder="Your name">
<button id="greet">Say hello</button>
<p id="message"></p>`,
      starter: 'const nameBox = document.getElementById("name");\nconst greetButton = document.getElementById("greet");\nconst message = document.getElementById("message");\n\n// Add a click listener with an if/else inside\n',
      solutionCode: `const nameBox = document.getElementById("name");
const greetButton = document.getElementById("greet");
const message = document.getElementById("message");

greetButton.addEventListener("click", function () {
  const typed = nameBox.value.trim();
  if (typed === "") {
    message.textContent = "Please type your name!";
  } else {
    message.textContent = "Hello, " + typed + "! 👋";
  }
});`,
      check: {
        tests: 'document.getElementById("name").value = "   ";\ndocument.getElementById("greet").click();\nconsole.log(document.getElementById("message").textContent);\ndocument.getElementById("name").value = "Kofi";\ndocument.getElementById("greet").click();\nconsole.log(document.getElementById("message").textContent);',
        output: 'Please type your name!\nHello, Kofi! 👋'
      },
      hints: ['Read the box **inside** the handler and use `.trim()` so spaces-only counts as empty.', 'Compare with `""` in an `if`, and use `else` for the greeting.'],
      solution: 'Inside the handler, `nameBox.value.trim()` gives the name without spaces. A box with only spaces trims to `""`, so it gets the reminder. Otherwise the greeting is joined together with `+`.'
    },
    {
      id: 'p7', type: 'code', dom: true,
      q: '**Pencil case list.** Write a function `addItem()` that reads the `item` box; if it is not empty, it creates an `<li>` with that text, adds it to `#list`, and clears the box. Make the `add` button call it **and** make the Enter key in the box call it too.',
      html: `<input id="item" placeholder="e.g. Ruler">
<button id="add">Add</button>
<ul id="list"></ul>`,
      starter: 'const itemBox = document.getElementById("item");\nconst addButton = document.getElementById("add");\nconst list = document.getElementById("list");\n\nfunction addItem() {\n  // read, check, create, add, clear\n}\n\n// Button click listener\n\n// Enter key listener on the box\n',
      solutionCode: `const itemBox = document.getElementById("item");
const addButton = document.getElementById("add");
const list = document.getElementById("list");

function addItem() {
  const text = itemBox.value.trim();
  if (text === "") {
    return;
  }
  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
  itemBox.value = "";
}

addButton.addEventListener("click", addItem);

itemBox.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});`,
      check: {
        tests: 'document.getElementById("item").value = "Pens";\ndocument.getElementById("add").click();\ndocument.getElementById("item").value = "";\ndocument.getElementById("add").click();\ndocument.getElementById("item").value = "Glue";\ndocument.getElementById("item").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));\nconsole.log(document.getElementById("list").children.length);\ndocument.querySelectorAll("#list li").forEach(function (li) { console.log(li.textContent); });\nconsole.log("[" + document.getElementById("item").value + "]");',
        output: '2\nPens\nGlue\n[]'
      },
      hints: ['In `addItem`, trim the value and `return;` if it is empty.', 'Create, fill, add (Lesson 8.7), then set `itemBox.value = "";`.', 'Give the button `addItem` (no brackets) and call `addItem()` from a `keydown` handler when `event.key === "Enter"`.'],
      solution: 'One named function does the work. The button passes it to `addEventListener`, and the Enter-key handler calls it. The empty click is ignored, so only **Pens** and **Glue** are added, and the box ends up empty.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'What kind of value does `box.value` always give you?',
      options: ['A number', 'A boolean', 'An element', 'A string'],
      answer: 3,
      hints: ['Even digits typed into a box are... text.'],
      solution: 'Always a **string**. Use `Number()` if you need to do maths with it.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer', dom: true,
      q: '**Like button.** Each click on the `like` button should add 1 to `likes` and show the number in the `count` span.',
      html: `<button id="like">❤️ Like</button>
<span id="count">0</span>`,
      starter: 'let likes = 0;\nconst likeButton = document.getElementById("like");\nconst count = document.getElementById("count");\n\n// Add the click listener\n',
      solutionCode: `let likes = 0;
const likeButton = document.getElementById("like");
const count = document.getElementById("count");

likeButton.addEventListener("click", function () {
  likes = likes + 1;
  count.textContent = likes;
});`,
      check: {
        tests: 'document.getElementById("like").click();\ndocument.getElementById("like").click();\ndocument.getElementById("like").click();\nconsole.log(document.getElementById("count").textContent);',
        output: '3'
      },
      hints: ['Inside the handler: `likes = likes + 1;`', 'Then copy it to the page with `count.textContent = likes;`.'],
      solution: 'Each click updates the variable and then the page. After three clicks it shows **3**.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger', dom: true,
      q: '**Pocket-money saver.** When `save` is clicked, read the `amount` box:\n- empty or not a number → `msg` says `Please enter a number`;\n- 0 or less → `msg` says `Amount must be more than 0`;\n- otherwise add it to `total`, make `msg` say `Saved: ` + total + ` coins`, and clear the box.',
      html: `<input id="amount" placeholder="Coins to save">
<button id="save">Save</button>
<p id="msg">Saved: 0 coins</p>`,
      starter: 'let total = 0;\nconst amountBox = document.getElementById("amount");\nconst saveButton = document.getElementById("save");\nconst msg = document.getElementById("msg");\n\n// Add the click listener with your checks\n',
      solutionCode: `let total = 0;
const amountBox = document.getElementById("amount");
const saveButton = document.getElementById("save");
const msg = document.getElementById("msg");

saveButton.addEventListener("click", function () {
  const text = amountBox.value.trim();
  const amount = Number(text);

  if (text === "" || isNaN(amount)) {
    msg.textContent = "Please enter a number";
    return;
  }
  if (amount <= 0) {
    msg.textContent = "Amount must be more than 0";
    return;
  }

  total = total + amount;
  msg.textContent = "Saved: " + total + " coins";
  amountBox.value = "";
});`,
      check: {
        tests: 'function checkerSave(v) { document.getElementById("amount").value = v; document.getElementById("save").click(); console.log(document.getElementById("msg").textContent); }\ncheckerSave("");\ncheckerSave("lots");\ncheckerSave("-4");\ncheckerSave("10");\ncheckerSave("15");\nconsole.log("[" + document.getElementById("amount").value + "]");',
        output: 'Please enter a number\nPlease enter a number\nAmount must be more than 0\nSaved: 10 coins\nSaved: 25 coins\n[]'
      },
      hints: ['Check the empty text **and** `isNaN` together with `||`.', 'Use `return;` after each error message so the saving code does not run.', 'Remember to convert with `Number()` before adding to `total`.'],
      solution: 'The handler checks for empty or non-number text first, then for amounts that are too small, using `return` to stop after each error. Only good amounts are added: 10, then 15, making **25**. The box is cleared after each successful save.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Sam\'s age checker uses only `if (isNaN(Number(ageBox.value)))` to catch bad input. Explain why clicking the button with an **empty** box gets past his check, and how to fix it.',
      hints: ['What is `Number("")`?', 'Is that `NaN`?'],
      solution: '`ageBox.value` is `""` when the box is empty, and `Number("")` is `0` — a real number, not `NaN`. So `isNaN` is `false` and the program carries on as if the age were 0. The fix is to check for empty text **first**, for example `const text = ageBox.value.trim(); if (text === "") { ...show a message...; return; }`, and only then convert with `Number()` and check `isNaN`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Age in days.** Write a function `calculate()` and connect it to the `go` button **and** to the Enter key in the `years` box. It should show one of these in `answer`:\n- empty box → `Please type your age.`\n- not a number → `Numbers only, please!`\n- less than 1 or more than 120 → `Hmm, that age looks wrong.`\n- otherwise → `You are about N days old!` where N is years × 365, and then clear the box.',
    html: `<h2>🎂 How many days old are you?</h2>
<input id="years" placeholder="Age in years">
<button id="go">Calculate</button>
<p id="answer"></p>`,
    starter: 'const yearsBox = document.getElementById("years");\nconst goButton = document.getElementById("go");\nconst answer = document.getElementById("answer");\n\nfunction calculate() {\n  // Read and trim the box\n  // Three checks, each with a message and return\n  // Work out the days, show them, clear the box\n}\n\n// Connect the button and the Enter key\n',
    solutionCode: `const yearsBox = document.getElementById("years");
const goButton = document.getElementById("go");
const answer = document.getElementById("answer");

function calculate() {
  const text = yearsBox.value.trim();
  if (text === "") {
    answer.textContent = "Please type your age.";
    return;
  }

  const years = Number(text);
  if (isNaN(years)) {
    answer.textContent = "Numbers only, please!";
    return;
  }
  if (years < 1 || years > 120) {
    answer.textContent = "Hmm, that age looks wrong.";
    return;
  }

  answer.textContent = "You are about " + years * 365 + " days old!";
  yearsBox.value = "";
}

goButton.addEventListener("click", calculate);

yearsBox.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    calculate();
  }
});`,
    check: {
      tests: 'function checkerClick(v) { document.getElementById("years").value = v; document.getElementById("go").click(); console.log(document.getElementById("answer").textContent); }\ncheckerClick("");\ncheckerClick("ten");\ncheckerClick("200");\ncheckerClick("11");\nconsole.log("[" + document.getElementById("years").value + "]");\ndocument.getElementById("years").value = "12";\ndocument.getElementById("years").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));\nconsole.log(document.getElementById("answer").textContent);',
      output: 'Please type your age.\nNumbers only, please!\nHmm, that age looks wrong.\nYou are about 4015 days old!\n[]\nYou are about 4380 days old!'
    },
    hints: [
      'Start with `const text = yearsBox.value.trim();` and check `text === ""` before anything else.',
      'Then convert with `Number(text)` and check `isNaN`, then the range with `||`. Use `return;` after each message.',
      'Connect it twice: `goButton.addEventListener("click", calculate);` and a `keydown` listener on the box that calls `calculate()` when `event.key === "Enter"`.'
    ],
    solution: 'The function follows the careful-handler recipe: read and trim, check empty, convert, check `NaN`, check the range, and only then calculate (11 × 365 = 4015) and clear the box. Because the work lives in one named function, the button and the Enter key share it — 12 years via Enter gives 4380 days.'
  },
  quiz: [
    {
      q: 'Which property holds the text a user typed into an `<input>`?',
      options: ['`value`', '`textContent`', '`innerHTML`', '`text`'],
      answer: 0,
      hint: 'Inputs are empty elements, so it is not "content".',
      explain: '`input.value` holds what was typed. It is always a string.'
    },
    {
      q: 'What is `Number("")`?',
      options: ['`NaN`', '`""`', '`0`', 'An error'],
      answer: 2,
      hint: 'This surprise is why we check for empty text first.',
      explain: '`Number("")` is `0`, so an empty box would sneak past an `isNaN` check.'
    },
    {
      q: 'The box contains `5`. What does this print?',
      code: 'console.log(box.value + 5);',
      options: ['10', '55', 'NaN', '5'],
      answer: 1,
      hint: '`value` is a string.',
      explain: '`"5" + 5` joins the two into `"55"`. Use `Number(box.value) + 5` to get 10.'
    },
    {
      q: 'How can you make pressing **Enter** in the box do the same as clicking the button?',
      options: ['It happens automatically', 'Add a `"click"` listener to the box', 'Use `box.value = "Enter"`', 'Add a `"keydown"` listener to the box that calls the same function when `event.key === "Enter"`'],
      answer: 3,
      hint: 'Which event fires when a key is pressed?',
      explain: 'Listen for `keydown` on the input and call your shared function when the key is `"Enter"`.'
    },
    {
      q: 'Where should you read `box.value` in a click handler program?',
      options: ['At the very top of the script', 'Inside the click handler', 'In the CSS', 'It does not matter'],
      answer: 1,
      hint: 'You want what is in the box at the moment of the click.',
      explain: 'Code at the top runs once at page load, when the box is empty. Inside the handler you get the current text.'
    }
  ],
  flashcards: [
    { front: 'How do you read and clear an input box?', back: 'Read: `box.value`. Clear: `box.value = "";`' },
    { front: 'What type is `box.value`?', back: 'Always a string — convert with `Number()` for maths.' },
    { front: 'The careful handler recipe?', back: 'Read (inside the handler) → trim → check empty → `Number()` → check `isNaN`/range → use → clear and focus.' },
    { front: 'How do you add Enter-key support?', back: 'A `keydown` listener on the input that calls the same named function when `event.key === "Enter"`.' }
  ],
  summary: [
    '`input.value` is the text in a box — always a **string**. Set it to `""` to clear the box.',
    'Read `value` **inside** the click handler to get what the user typed by then.',
    'Convert with `Number()`, but check for empty text first, because `Number("")` is `0`.',
    'Validate with `if` and stop early with `return;` after a friendly error message.',
    'Put the work in a named function so both the button and the **Enter** key can use it.'
  ]
});
