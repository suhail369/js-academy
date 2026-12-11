JSA.lesson({
  id: 'l8-9',
  title: 'Event Listeners',
  objectives: [
    'Explain what an event is and why pages need to "listen" for them.',
    'Attach a handler function to an element with `addEventListener()` for `click`, `mouseover`, `keydown` and `input` events.',
    'Use the event object to find out what happened, with `event.target` and `event.key`.',
    'Stop listening with `removeEventListener()` using a named function.'
  ],
  explanation: [
    'Until now, all your DOM code ran **once**, straight away, from top to bottom. Real pages wait for **you**: they react when you click, hover, type or press a key. Each of those moments is called an **event**.',
    'To react to an event, you attach an **event listener** to an element: `button.addEventListener("click", function () { ... });`. Read it as: *"Dear button, please listen for clicks. Whenever one happens, run this function."* The function is called the **handler**.',
    'The handler does **not** run when the page loads. JavaScript just stores it and waits. It runs **every time** the event happens — click ten times, and it runs ten times. Meanwhile the rest of your code carries on.',
    'The first argument is the **event type**, as a string. Four you will use a lot:\n- `"click"` — the element is clicked.\n- `"mouseover"` / `"mouseout"` — the mouse pointer moves onto / off the element.\n- `"keydown"` — a key is pressed (often listened for on the whole `document`).\n- `"input"` — the text in an input box changes (every single letter!). Inside the handler, `box.value` is the text in the box.',
    'The browser hands your handler a gift: the **event object**. Add a parameter to receive it: `function (event) { ... }`. It is packed with information:\n- `event.target` — the element the event happened on (for example, the exact button clicked).\n- `event.key` — for keyboard events, which key was pressed, such as `"a"`, `"Enter"` or `"ArrowLeft"`.',
    'Be careful with brackets: pass the function itself, **not** a call to it. `addEventListener("click", greet)` hands over the greet function to be run later. `addEventListener("click", greet())` runs `greet` **right now**, once, and hands over its result — a classic bug.',
    'To stop listening, use `removeEventListener` with the **same** event type and the **same** function. That only works with a **named** function (one you can refer to again), for example `button.removeEventListener("click", giveSticker);`.'
  ],
  keyTerms: [
    { term: 'event', meaning: 'Something that happens on the page, such as a click, a key press or the mouse moving over an element.' },
    { term: 'event listener', meaning: 'Code that waits for a particular event on an element and runs a function when it happens.' },
    { term: 'handler', meaning: 'The function that runs when the event happens.' },
    { term: 'addEventListener()', meaning: 'The method that attaches a listener: `el.addEventListener("click", handler);`.' },
    { term: 'event object', meaning: 'An object the browser passes to the handler, full of details such as `event.target` and `event.key`.' },
    { term: 'event.target', meaning: 'The element the event happened on.' },
    { term: 'removeEventListener()', meaning: 'The method that stops a listener. It needs the same event type and the same named function.' }
  ],
  realLife: {
    emoji: '🛎️',
    title: 'The hotel reception bell',
    text: 'A receptionist does not stand staring at the bell all day. They get on with other work, but they are **listening**. When someone rings the bell (the **event**), they stop and do their job — greet the guest (the **handler**). Ring it three times and they come three times. If a guest leaves a note saying who rang and why, that is the **event object**: "Room 12 rang, about towels." And when the receptionist goes home, they **stop listening** — `removeEventListener`.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'How an event listener works',
      nodes: [
        { kind: 'start', text: 'Page loads: addEventListener("click", handler) is set up' },
        { kind: 'process', text: 'The browser waits (your other code carries on)' },
        { kind: 'decision', text: 'Did a click happen on this element?', yes: 'Run the handler', no: 'Keep waiting' },
        { kind: 'io', text: 'The handler changes the page, e.g. room.classList.toggle("lit")' },
        { kind: 'end', text: 'Back to waiting for the next click' }
      ]
    },
    {
      type: 'table',
      caption: 'Events you will use most',
      headers: ['Event type', 'Happens when…', 'Useful extras'],
      rows: [
        ['`"click"`', 'the element is clicked', '`event.target` = what was clicked'],
        ['`"mouseover"`', 'the pointer moves onto the element', 'pair it with `"mouseout"`'],
        ['`"keydown"`', 'a key is pressed', '`event.key`, e.g. `"Enter"`'],
        ['`"input"`', 'the text in an input box changes', '`box.value` = the text']
      ]
    }
  ],
  syntax: {
    code: 'element.addEventListener("click", function (event) {\n  // runs every time the element is clicked\n  console.log(event.target);   // the element that was clicked\n});\n\nfunction greet() {\n  console.log("Hi!");\n}\nbutton.addEventListener("click", greet);     // no brackets after greet!\nbutton.removeEventListener("click", greet);  // stop listening',
    notes: [
      'The event type is a string with no "on": `"click"`, not `"onclick"`.',
      'Pass the function, do not call it: `greet`, not `greet()`.',
      'The `event` parameter is optional — add it when you need `event.target` or `event.key`.',
      '`removeEventListener` only works with a named function that was also used in `addEventListener`.'
    ]
  },
  example: {
    title: 'The Spooky Room',
    html: `<div id="room" class="room">
  <h2>💡 The Spooky Room</h2>
  <button id="switch">Turn light on</button>
  <div id="card" class="card">Hover to reveal... 👻</div>
  <input id="name-box" type="text" placeholder="Type your ghost name">
  <p id="ghost-name">Ghost name: ?</p>
  <p id="last-key">Last key: none</p>
</div>`,
    css: `body { font-family: sans-serif; margin: 0; }
.room { background: #1b1b2f; color: #cfcfe8; padding: 16px; min-height: 300px; transition: background 0.3s; }
.room.lit { background: #fff8dc; color: #222222; }
.card { margin: 12px 0; padding: 16px; border: 2px dashed #8888aa; border-radius: 12px; width: 240px; cursor: pointer; }
button { padding: 8px 14px; font-size: 16px; border-radius: 8px; }`,
    code: `const room = document.getElementById("room");
const lightSwitch = document.getElementById("switch");
const card = document.getElementById("card");
const nameBox = document.getElementById("name-box");
const ghostName = document.getElementById("ghost-name");
const lastKey = document.getElementById("last-key");

// 1. click: a light switch
lightSwitch.addEventListener("click", function () {
  room.classList.toggle("lit");
  if (room.classList.contains("lit")) {
    lightSwitch.textContent = "Turn light off";
  } else {
    lightSwitch.textContent = "Turn light on";
  }
  console.log("Light on?", room.classList.contains("lit"));
});

// 2. mouseover and mouseout: a spooky reveal card
card.addEventListener("mouseover", function () {
  card.textContent = "BOO! 👻 It was Noah all along!";
});
card.addEventListener("mouseout", function () {
  card.textContent = "Hover to reveal... 👻";
});

// 3. input: runs every time the text in the box changes
nameBox.addEventListener("input", function () {
  ghostName.textContent = "Ghost name: " + nameBox.value;
});

// 4. keydown: the event object tells us which key
document.addEventListener("keydown", function (event) {
  lastKey.textContent = "Last key: " + event.key;
});

console.log("Listeners ready! Try clicking, hovering and typing.");`,
    output: `When the page loads, the room is dark and the console shows only:
Listeners ready! Try clicking, hovering and typing.

Then the page reacts to you:
- Click the button: the room lights up, the button says "Turn light off" and the console shows "Light on? true". Click again: dark again and "Light on? false".
- Hover over the dashed card: it says "BOO! 👻 It was Noah all along!". Move away: it goes back to "Hover to reveal... 👻".
- Type "Casper" in the box: the line below updates letter by letter until it says "Ghost name: Casper".
- Press any key: the bottom line shows it, e.g. "Last key: r" or "Last key: Enter".`,
    dom: true
  },
  lineByLine: [
    { code: 'lightSwitch.addEventListener("click", function () {', explain: 'Ask the button to listen for clicks. The function is **stored**, not run — it waits for a click.' },
    { code: 'room.classList.toggle("lit");', explain: 'Inside the handler: flip the `lit` class on the room. Each click switches it the other way — a real light switch!' },
    { code: 'if (room.classList.contains("lit")) {', explain: 'Check the new state so the button label always tells the truth.' },
    { code: 'card.addEventListener("mouseover", function () {', explain: '`mouseover` fires when the pointer moves onto the card. Its partner `mouseout` puts the text back when the pointer leaves.' },
    { code: 'ghostName.textContent = "Ghost name: " + nameBox.value;', explain: 'In an `input` handler, `nameBox.value` is whatever is in the box right now. It runs after **every** letter, so the page keeps up as you type.' },
    { code: 'document.addEventListener("keydown", function (event) {', explain: 'Listening on the whole `document` catches key presses anywhere on the page. The `event` parameter receives the event object.' },
    { code: 'lastKey.textContent = "Last key: " + event.key;', explain: '`event.key` is the name of the key that was pressed, such as `"a"`, `"Enter"` or `"ArrowUp"`.' },
    { code: 'console.log("Listeners ready! Try clicking, hovering and typing.");', explain: 'This runs straight away, **before** any handler. Proof that setting up a listener does not run its function.' }
  ],
  mistakes: [
    {
      title: 'Calling the function instead of passing it',
      wrong: `function cheer() {
  console.log("Hooray! 🎉");
}
button.addEventListener("click", cheer());`,
      right: `function cheer() {
  console.log("Hooray! 🎉");
}
button.addEventListener("click", cheer);`,
      why: 'With brackets, `cheer()` runs **immediately** when the page loads (you see one "Hooray!" straight away), and its result — `undefined` — is handed to the listener, so clicks do nothing. Without brackets, you hand over the function itself for the browser to run later.'
    },
    {
      title: 'Writing "onclick" as the event type',
      wrong: `button.addEventListener("onclick", function () {
  console.log("Clicked!");
});`,
      right: `button.addEventListener("click", function () {
  console.log("Clicked!");
});`,
      why: 'The event type is just `"click"`. There is no event called `"onclick"`, so the listener waits forever and nothing ever happens — with no error to warn you.'
    },
    {
      title: 'Using event.key without the event parameter',
      wrong: `document.addEventListener("keydown", function () {
  console.log(event.key);
});`,
      right: `document.addEventListener("keydown", function (event) {
  console.log(event.key);
});`,
      why: 'The browser passes the event object as the handler\'s first argument. If you do not give it a parameter name, you have no proper way to reach it. Always write `function (event)` when you need `event.key` or `event.target`.'
    },
    {
      title: 'Removing a listener with a new anonymous function',
      wrong: `button.addEventListener("click", function () { console.log("Hi"); });
button.removeEventListener("click", function () { console.log("Hi"); });`,
      right: `function sayHi() {
  console.log("Hi");
}
button.addEventListener("click", sayHi);
button.removeEventListener("click", sayHi);`,
      why: 'Two functions that look the same are still **two different functions**, so the remove does nothing. Use a named function so you can refer to the very same one twice.'
    }
  ],
  teacher: {
    overview: 'This is the lesson where pages come alive. The mental shift is from "code runs once, top to bottom" to "set up listeners, then **wait**". Make sure they can explain that the handler runs later, every time the event happens. Brackets on the handler (`greet()` vs `greet`) are the number-one bug — spend time on it.',
    script: [
      'Unplugged: one student is the "button", the other is the "browser". Give the browser a card with instructions ("when the button claps, say BOO"). Say: "Setting up the listener is handing over the card. Nothing happens until the button claps." Clap several times.',
      'Write `button.addEventListener("click", function () { ... });` and read it aloud: "Button, listen for clicks; when one happens, run this."',
      'Open the example and run it. Point out that only "Listeners ready!" appeared. Ask: "Why didn\'t the light come on?" (Nobody has clicked yet.)',
      'Let them click, hover, type and press keys. Ask them to describe which handler ran each time.',
      'Show the brackets bug with `cheer()`: the message appears once at load and clicks do nothing. Fix it and compare.',
      'Explore the event object: change the keydown handler to `console.log(event.key);` and press arrow keys, Enter and Space.',
      'Challenge them to add a `"dblclick"` (double-click) listener to the card that changes its colour.',
      'Practice and quiz. End with: "When does a handler run?" (Every time its event happens — not when the page loads.)'
    ],
    questionsToAsk: [
      'When does the code inside a click handler run? (Every time the element is clicked — not when the page loads.)',
      'What is the difference between `greet` and `greet()` in `addEventListener`? (`greet` passes the function to run later; `greet()` runs it now.)',
      'What does `event.key` tell you? (Which key was pressed.)',
      'Why does `removeEventListener` need a named function? (It must be given the very same function that was added.)'
    ],
    watchFor: [
      'Putting brackets after the handler name.',
      'Writing `"onclick"` instead of `"click"`.',
      'Expecting the handler to run immediately.',
      'Forgetting the `event` parameter when using `event.key`.'
    ],
    explorerTips: 'Start with only the click listener on the light switch and let them play with it for a while. Add one new event type at a time. The clap-and-card role-play is worth repeating with each new event type.',
    challengerTips: 'Show that one handler can serve many buttons using `event.target`, and introduce `removeEventListener` with a one-time reward. The challenge builds an arrow-key controlled rocket with limits.'
  },
  explorer: {
    analogy: 'Think of a **doorbell** 🔔:\n- Fitting the doorbell = `addEventListener`. Nothing rings yet!\n- Someone pressing it = the **event**.\n- The ding-dong (and you running to the door) = the **handler** function.\n- Press it five times, you get five ding-dongs.\n\nIf you shouted "ding-dong!" while fitting the bell (that is `cheer()` with brackets), it would ring once, right then — and never again.'
  },
  challenger: {
    deeper: '**One handler, many elements:** because `event.target` tells you which element was clicked, you can give the **same** handler to lots of buttons (with `querySelectorAll` and `forEach`) and still know which one was pressed.\n\n**Events bubble:** a click on a button also "bubbles up" to its parent, grandparent, and so on up to `document`. That is why a `keydown` listener on `document` hears key presses from anywhere on the page. It also means a listener on a `<ul>` can catch clicks on any of its `<li>` items — a technique called *event delegation*.\n\n**Simulating events:** `element.click()` makes the browser fire a click on that element, exactly as if someone clicked it. Testers use this a lot — and so does the checker in this course!\n\nTry this on the Spooky Room page from the example:',
    code: `const lightSwitch = document.getElementById("switch");
let clicks = 0;

function countClick(event) {
  clicks = clicks + 1;
  console.log("Clicked:", event.target.id);
}

lightSwitch.addEventListener("click", countClick);
lightSwitch.click();
lightSwitch.click();
lightSwitch.removeEventListener("click", countClick);
lightSwitch.click();
console.log("Total:", clicks);`,
    output: `Clicked: switch
Clicked: switch
Total: 2`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line correctly makes `btn` run a function when it is clicked?',
      options: [
        '`btn.addEventListener("onclick", function () { ... });`',
        '`btn.addEventListener(click, function () { ... });`',
        '`btn.addEventListener("click", function () { ... });`',
        '`btn.addListener("click", function () { ... });`'
      ],
      answer: 2,
      hints: ['The event type is a string.', 'There is no "on" in the event type.'],
      solution: '`btn.addEventListener("click", function () { ... });` — the method is `addEventListener`, and the event type is the string `"click"`.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: the code inside a click handler runs as soon as the page loads.',
      answer: false,
      hints: ['Think about the doorbell: does fitting it make it ring?'],
      solution: '**False.** Setting up the listener only stores the function. It runs later — every time the element is clicked.'
    },
    {
      id: 'p3', type: 'predict', dom: true,
      q: 'The page has `<button id="btn">Tap</button>`. The line `btn.click();` makes the browser click the button, just as a person would. What does this print?',
      html: `<button id="btn">Tap</button>`,
      code: `let taps = 0;
const btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  taps = taps + 1;
});

console.log(taps);
btn.click();
btn.click();
btn.click();
console.log(taps);`,
      answer: '0\n3',
      hints: ['When the first `console.log` runs, has anyone clicked yet?', 'The handler runs once per click.'],
      solution: 'Setting up the listener does not run the handler, so the first line prints **0**. Then three clicks run the handler three times: **3**.'
    },
    {
      id: 'p4', type: 'error', dom: true,
      q: 'Mei\'s page prints "Hello!" once when it loads, but clicking the button does nothing. What is wrong?',
      html: `<button id="hi">Say hi</button>`,
      code: `function sayHello() {
  console.log("Hello!");
}
const hi = document.getElementById("hi");
hi.addEventListener("click", sayHello());`,
      options: [
        'The function must be called `handler`.',
        '`sayHello()` with brackets runs the function immediately instead of passing it to the listener.',
        'Buttons cannot use `console.log`.',
        'She needs `"onclick"` instead of `"click"`.'
      ],
      answer: 1,
      solutionCode: `function sayHello() {
  console.log("Hello!");
}
const hi = document.getElementById("hi");
hi.addEventListener("click", sayHello);
hi.click();`,
      output: 'Hello!',
      hints: ['Why would "Hello!" appear before anyone clicks?', 'What is the difference between `sayHello` and `sayHello()`?'],
      solution: 'With brackets, `sayHello()` runs right away (printing "Hello!" once) and its result, `undefined`, is given to the listener. Pass the function itself — `sayHello` — and it runs on every click.'
    },
    {
      id: 'p5', type: 'fill', dom: true,
      q: 'Fill in the blank so the button prints its own text when clicked. (`hello.click();` simulates one click.)',
      html: `<button id="hello">Say hello 👋</button>`,
      code: `const hello = document.getElementById("hello");
hello.___("click", function (event) {
  console.log(event.target.textContent);
});
hello.click();`,
      blanks: [['addEventListener']],
      output: 'Say hello 👋',
      hints: ['Which method attaches a listener to an element?'],
      solution: '`addEventListener` attaches the handler. When clicked, `event.target` is the button itself, so its text **Say hello 👋** is printed.'
    },
    {
      id: 'p6', type: 'code', dom: true,
      q: '**Bubble popper.** The page shows `10` bubbles. Make it so that every click on the `pop` button takes 1 away from the number shown in `bubbles`.',
      html: `<p>🫧 Bubbles left: <span id="bubbles">10</span></p>
<button id="pop">Pop!</button>`,
      starter: 'let bubbles = 10;\nconst bubblesText = document.getElementById("bubbles");\nconst popButton = document.getElementById("pop");\n\n// Add a click listener to popButton\n',
      solutionCode: `let bubbles = 10;
const bubblesText = document.getElementById("bubbles");
const popButton = document.getElementById("pop");

popButton.addEventListener("click", function () {
  bubbles = bubbles - 1;
  bubblesText.textContent = bubbles;
});`,
      check: {
        tests: 'document.getElementById("pop").click();\ndocument.getElementById("pop").click();\ndocument.getElementById("pop").click();\nconsole.log(document.getElementById("bubbles").textContent);',
        output: '7'
      },
      hints: ['Use `popButton.addEventListener("click", function () { ... });`.', 'Inside: take 1 from the variable, then copy it onto the page.'],
      solution: 'The handler updates the variable (`bubbles = bubbles - 1;`) and then the page (`bubblesText.textContent = bubbles;`). After three clicks the page shows **7**.'
    },
    {
      id: 'p7', type: 'code', dom: true,
      q: '**Secret card.** When the mouse moves **over** the card with id `secret`, its text should become `🗝️ The treasure is under the slide!`. When the mouse moves **out**, it should go back to `Hover for a secret`.',
      html: `<div id="secret" class="card">Hover for a secret</div>`,
      css: `.card { padding: 20px; border: 3px dotted purple; width: 240px; border-radius: 12px; }`,
      starter: 'const secret = document.getElementById("secret");\n\n// mouseover listener\n\n// mouseout listener\n',
      solutionCode: `const secret = document.getElementById("secret");

secret.addEventListener("mouseover", function () {
  secret.textContent = "🗝️ The treasure is under the slide!";
});

secret.addEventListener("mouseout", function () {
  secret.textContent = "Hover for a secret";
});`,
      check: {
        tests: 'document.getElementById("secret").dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));\nconsole.log(document.getElementById("secret").textContent);\ndocument.getElementById("secret").dispatchEvent(new MouseEvent("mouseout", { bubbles: true }));\nconsole.log(document.getElementById("secret").textContent);',
        output: '🗝️ The treasure is under the slide!\nHover for a secret'
      },
      hints: ['You need two listeners: one for `"mouseover"` and one for `"mouseout"`.', 'Each handler just sets `secret.textContent`.'],
      solution: 'Two listeners on the same card: `mouseover` reveals the secret and `mouseout` hides it again. Hover on, hover off!'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which event type happens when someone **presses a key** on the keyboard?',
      options: ['`"click"`', '`"input"`', '`"mouseover"`', '`"keydown"`'],
      answer: 3,
      hints: ['The key goes... down.'],
      solution: '`"keydown"` fires when a key is pressed. In the handler, `event.key` tells you which key.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer', dom: true,
      q: 'When the `party` button is clicked, change the text of `message` to `🎉 Let\'s party!`.',
      html: `<button id="party">Start the party</button>
<p id="message">Waiting...</p>`,
      starter: 'const partyButton = document.getElementById("party");\nconst message = document.getElementById("message");\n\n// When partyButton is clicked, change the message\n',
      solutionCode: `const partyButton = document.getElementById("party");
const message = document.getElementById("message");

partyButton.addEventListener("click", function () {
  message.textContent = "🎉 Let's party!";
});`,
      check: {
        tests: 'console.log(document.getElementById("message").textContent);\ndocument.getElementById("party").click();\nconsole.log(document.getElementById("message").textContent);',
        output: 'Waiting...\n🎉 Let\'s party!'
      },
      hints: ['`partyButton.addEventListener("click", function () { ... });`', 'Inside the function, set `message.textContent`.'],
      solution: 'Before the click the message still says **Waiting...** — the handler has not run. After the click, it says **🎉 Let\'s party!**.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger', dom: true,
      q: '**Emoji picker.** There are several buttons with the class `emoji`. Give **every** one of them a click listener (use `querySelectorAll` and `forEach`). When any of them is clicked, the `chosen` paragraph should say `You picked: ` followed by the text of **the button that was clicked** (use `event.target`).',
      html: `<button class="emoji">🐶</button>
<button class="emoji">🐸</button>
<button class="emoji">🦄</button>
<p id="chosen">You picked: nothing yet</p>`,
      starter: 'const chosen = document.getElementById("chosen");\n\n// Add a click listener to every .emoji button\n',
      solutionCode: `const chosen = document.getElementById("chosen");

document.querySelectorAll(".emoji").forEach(function (button) {
  button.addEventListener("click", function (event) {
    chosen.textContent = "You picked: " + event.target.textContent;
  });
});`,
      check: {
        tests: 'document.querySelectorAll(".emoji")[1].click();\nconsole.log(document.getElementById("chosen").textContent);\ndocument.querySelectorAll(".emoji")[2].click();\nconsole.log(document.getElementById("chosen").textContent);',
        output: 'You picked: 🐸\nYou picked: 🦄'
      },
      hints: ['Loop over `document.querySelectorAll(".emoji")` and add a listener inside the loop.', 'Give the handler an `event` parameter; `event.target.textContent` is the clicked emoji.'],
      solution: 'Every emoji button gets the same kind of handler. `event.target` is whichever button was actually clicked, so the message always shows the right emoji.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger', dom: true,
      q: '**One-time gift.** Clicking the `gift` button should add 1 to `stickers` and show it in `#stickers` — but only the **first** time. After that, remove the listener so more clicks do nothing. Use a named function called `openGift` and `removeEventListener`.',
      html: `<button id="gift">🎁 Open your gift</button>
<p>Stickers: <span id="stickers">0</span></p>`,
      starter: 'let stickers = 0;\nconst giftButton = document.getElementById("gift");\n\nfunction openGift() {\n  // add a sticker, update the page, then stop listening\n}\n\ngiftButton.addEventListener("click", openGift);\n',
      solutionCode: `let stickers = 0;
const giftButton = document.getElementById("gift");

function openGift() {
  stickers = stickers + 1;
  document.getElementById("stickers").textContent = stickers;
  giftButton.removeEventListener("click", openGift);
}

giftButton.addEventListener("click", openGift);`,
      check: {
        tests: 'document.getElementById("gift").click();\ndocument.getElementById("gift").click();\ndocument.getElementById("gift").click();\nconsole.log(document.getElementById("stickers").textContent);',
        output: '1'
      },
      hints: ['Inside `openGift`, first update `stickers` and the page.', 'Then call `giftButton.removeEventListener("click", openGift);` — the same type and the same function.'],
      solution: 'The first click runs `openGift`, which adds a sticker and then removes its own listener. The next clicks find no listener, so the count stays at **1**. This only works because `openGift` is a named function we can refer to again.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Rocket mover.** Listen for `keydown` on the `document`.\n- `"ArrowRight"` moves the rocket one step right (`position` goes up by 1), but never past **5**.\n- `"ArrowLeft"` moves it one step left, but never below **0**.\n- Any other key does nothing.\n\nAfter each arrow key, set `#pos` to `Position: ` plus the position, and set the rocket\'s `style.marginLeft` to `position * 40` pixels.',
    html: `<div class="track"><span id="rocket">🚀</span></div>
<p id="pos">Position: 0</p>
<p>Use the ← and → arrow keys!</p>`,
    css: `.track { background: #0b132b; padding: 10px; width: 260px; border-radius: 8px; }
#rocket { display: inline-block; font-size: 28px; }`,
    starter: 'let position = 0;\nconst rocket = document.getElementById("rocket");\nconst pos = document.getElementById("pos");\n\ndocument.addEventListener("keydown", function (event) {\n  // Check event.key, change position (with limits), then update the page\n});\n',
    solutionCode: `let position = 0;
const rocket = document.getElementById("rocket");
const pos = document.getElementById("pos");

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight" && position < 5) {
    position = position + 1;
  } else if (event.key === "ArrowLeft" && position > 0) {
    position = position - 1;
  }
  pos.textContent = "Position: " + position;
  rocket.style.marginLeft = position * 40 + "px";
});`,
    check: {
      tests: 'function checkerPress(k) { document.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true })); }\ncheckerPress("ArrowRight");\ncheckerPress("ArrowRight");\ncheckerPress("ArrowRight");\ncheckerPress("ArrowLeft");\ncheckerPress("a");\nconsole.log(document.getElementById("pos").textContent);\nconsole.log(document.getElementById("rocket").style.marginLeft);\ncheckerPress("ArrowRight"); checkerPress("ArrowRight"); checkerPress("ArrowRight"); checkerPress("ArrowRight"); checkerPress("ArrowRight");\nconsole.log(document.getElementById("pos").textContent);\ncheckerPress("ArrowLeft"); checkerPress("ArrowLeft"); checkerPress("ArrowLeft"); checkerPress("ArrowLeft"); checkerPress("ArrowLeft"); checkerPress("ArrowLeft"); checkerPress("ArrowLeft");\nconsole.log(document.getElementById("pos").textContent);\nconsole.log(document.getElementById("rocket").style.marginLeft);',
      output: 'Position: 2\n80px\nPosition: 5\nPosition: 0\n0px'
    },
    hints: [
      'Compare `event.key` with the strings `"ArrowRight"` and `"ArrowLeft"` (capital A, capital R/L).',
      'Combine the key check and the limit check with `&&`, e.g. `event.key === "ArrowRight" && position < 5`.',
      'Update the page after the `if`/`else if`: `"Position: " + position` and `position * 40 + "px"`.'
    ],
    solution: 'The handler runs on every key press. `event.key` says which key it was, and `&&` makes sure the rocket only moves while it is inside the limits — so seven presses of ArrowRight from 2 still stop at **5**, and lots of ArrowLeft stop at **0**. Other keys change nothing. Finally, the position is shown as text and turned into a margin with `+ "px"`.'
  },
  quiz: [
    {
      q: 'What is an event listener?',
      options: ['A kind of CSS', 'Code that waits for an event on an element and runs a function when it happens', 'A list of all the events', 'A way to delete elements'],
      answer: 1,
      hint: 'The receptionist listening for the bell.',
      explain: 'An event listener waits for a particular event (like a click) and runs its handler function every time it happens.'
    },
    {
      q: 'Which event type fires when the mouse pointer moves **onto** an element?',
      options: ['`"mouseover"`', '`"click"`', '`"keydown"`', '`"input"`'],
      answer: 0,
      hint: 'The pointer moves over it.',
      explain: '`"mouseover"` fires when the pointer moves onto the element; `"mouseout"` when it leaves.'
    },
    {
      q: 'In a `keydown` handler, what does `event.key` hold?',
      options: ['The element that was clicked', 'How many keys were pressed', 'The name of the key that was pressed, like `"Enter"`', 'Always `true`'],
      answer: 2,
      hint: 'It tells you WHICH key.',
      explain: '`event.key` is the key that was pressed, such as `"a"`, `"Enter"` or `"ArrowLeft"`.'
    },
    {
      q: 'What does the page show after the button is clicked twice?',
      code: 'let points = 0;\nbtn.addEventListener("click", function () {\n  points = points + 2;\n  score.textContent = points;\n});',
      options: ['2', '0', '22', '4'],
      answer: 3,
      hint: 'The handler runs once per click.',
      explain: 'Each click adds 2: 0 → 2 → 4. The page shows 4.'
    },
    {
      q: 'What happens with `btn.addEventListener("click", greet());`?',
      options: ['greet runs on every click', 'greet runs once straight away, and clicks do nothing', 'Nothing ever happens', 'greet runs twice per click'],
      answer: 1,
      hint: 'The brackets make the function run... when?',
      explain: 'The brackets call `greet` immediately, and its return value (`undefined`) is passed to the listener. Pass `greet` without brackets.'
    }
  ],
  flashcards: [
    { front: 'How do you run code when a button is clicked?', back: '`button.addEventListener("click", function () { ... });`' },
    { front: '`greet` or `greet()` in addEventListener?', back: '`greet` — pass the function. `greet()` runs it immediately.' },
    { front: 'What do `event.target` and `event.key` tell you?', back: '`event.target` = the element the event happened on. `event.key` = which key was pressed.' },
    { front: 'Four common event types?', back: '`"click"`, `"mouseover"` (and `"mouseout"`), `"keydown"`, `"input"`.' }
  ],
  summary: [
    'An **event** is something that happens: a click, a hover, a key press, typing.',
    '`element.addEventListener("type", handler)` stores the handler and runs it **every time** the event happens — not when the page loads.',
    'Pass the function itself (`greet`), never a call (`greet()`).',
    'The handler receives an **event object**: `event.target` is the element, `event.key` is the key pressed.',
    '`removeEventListener` stops listening, using the same type and the same named function.'
  ]
});
