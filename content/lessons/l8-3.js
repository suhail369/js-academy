JSA.lesson({
  id: 'l8-3',
  title: 'getElementById()',
  objectives: [
    'Grab one element from the page with `document.getElementById()`.',
    'Store an element in a `const` and use it again and again.',
    'Read and change the text inside an element with `textContent`.',
    'Explain why a wrong id gives `null`, and fix the error "Cannot set properties of null".'
  ],
  explanation: [
    'In the last lesson we reached elements by walking the family tree: `document.body.firstElementChild`. That works, but it is fragile — add one new element at the top of the page and your path points at the wrong thing. There is a much better way: give the element an **id**, then ask the document for it by name.',
    '`document.getElementById("status")` is a **method** of the `document` object. It means: *"Search the page and give me the element whose id is `status`."* You pass the id as a **string** in quotes, **without** a `#` in front.',
    'Watch the spelling and capitals: **get Element By Id** — `getElementById`. "Element" is singular (there can only be one element with an id), and "Id" has a capital I but a small d.',
    'The method **returns** the element object, so we store it in a variable: `const statusLine = document.getElementById("status");`. We use `const` because this variable will always point at the **same element**. We can still change what is inside the element — the variable just keeps pointing at it, like a remote control that is always paired with the same TV even when you change the channel.',
    'Once you have the element, you can use its properties. The most useful one is **`textContent`** — the text inside the element. You can **read** it with `console.log(statusLine.textContent);` and **change** it with `statusLine.textContent = "Launching!";`. The page updates instantly. (Lesson 8.5 is all about changing text.)',
    'If no element has that id, `getElementById` returns **`null`** — JavaScript\'s way of saying "nothing found". Trying to use `null` as if it were an element causes the most famous DOM error of all: *"TypeError: Cannot set properties of null (setting \'textContent\')"*. It almost always means the id in your JavaScript does not **exactly** match the id in your HTML.',
    'Ids are **case-sensitive**: `"countdown"` and `"countDown"` are different. A great debugging trick is to `console.log` the variable straight after grabbing it. If it prints `null`, check the spelling, the capitals and that you did not include a `#`.'
  ],
  keyTerms: [
    { term: 'getElementById()', meaning: 'A method of `document` that finds the one element with a given id and returns it, or returns `null` if there is none.' },
    { term: 'return', meaning: 'What a method or function hands back when it finishes. `getElementById` hands back an element (or `null`).' },
    { term: 'textContent', meaning: 'A property of an element that holds the text inside it. You can read it or set it to change the text on the page.' },
    { term: 'null', meaning: 'A special value meaning "nothing here". `getElementById` returns it when no element has that id.' },
    { term: 'case-sensitive', meaning: 'Capital and small letters count as different. `"Score"` and `"score"` are two different ids.' }
  ],
  realLife: {
    emoji: '🏨',
    title: 'Asking the hotel reception for a room',
    text: 'In a big hotel you do not wander every corridor looking for your friend Priya. You go to reception and say "Room 214, please." The receptionist looks it up and hands you the key to **exactly that room**. `getElementById` is the receptionist: you give it an id, it hands you that element. And if you ask for "Room 999" in a hotel with only 300 rooms, the receptionist says "Sorry, nothing found" — that is `null`. Try to open a door with "nothing" and of course it fails!'
  },
  visual: [
    {
      type: 'flow',
      caption: 'What happens when you call `getElementById`',
      nodes: [
        { kind: 'start', text: 'document.getElementById("fuel")' },
        { kind: 'decision', text: 'Is there an element with id="fuel" (exact spelling and capitals)?', yes: 'Return that element', no: 'Return null' },
        { kind: 'process', text: 'Store it: const fuel = document.getElementById("fuel");' },
        { kind: 'io', text: 'Use it: fuel.textContent = "75";' },
        { kind: 'end', text: 'The page shows 75. (If fuel were null, you would get "Cannot set properties of null".)' }
      ]
    },
    {
      type: 'compare',
      caption: 'Two ways to reach an element',
      columns: [
        { title: 'Walking the tree', emoji: '🧭', points: ['`document.body.firstElementChild`', 'Breaks if the page layout changes', 'Hard to read'] },
        { title: 'getElementById', emoji: '🎯', points: ['`document.getElementById("fuel")`', 'Works wherever the element is on the page', 'Says exactly what you want'] }
      ]
    }
  ],
  syntax: {
    code: 'const element = document.getElementById("the-id");\n\nconsole.log(element.textContent);    // read the text\nelement.textContent = "New text";    // change the text',
    notes: [
      'Spell it exactly: `getElementById` — capital E, capital B, capital I, small d.',
      'Pass the id as a string **without** `#`: `getElementById("fuel")`, not `getElementById("#fuel")`.',
      'It returns the element, or `null` if nothing matches. Store the result in a `const`.',
      'The id must match the HTML **exactly**, including capital letters.'
    ]
  },
  example: {
    title: 'Rocket launch control panel',
    html: `<div class="panel">
  <h1 id="mission">Mission: Moon Base</h1>
  <p>Status: <span id="status">Waiting on the launch pad</span></p>
  <p>Fuel: <span id="fuel">100</span>%</p>
  <p id="countdown">10</p>
</div>`,
    css: `body { font-family: sans-serif; background: #10172a; color: #e8ecff; padding: 16px; }
.panel { border: 2px solid #4cc9f0; border-radius: 12px; padding: 16px; max-width: 320px; }
#mission { color: #4cc9f0; font-size: 24px; }
#countdown { font-size: 32px; font-weight: bold; color: #ffd166; }`,
    code: `const mission = document.getElementById("mission");
const statusLine = document.getElementById("status");
const countdown = document.getElementById("countdown");

// Read the text of an element
console.log(mission.textContent);

// Change the text of two elements
statusLine.textContent = "Engines on! 🔥";
countdown.textContent = "Lift-off! 🚀";
console.log(statusLine.textContent);

// Ask for an id that does not exist
const boosters = document.getElementById("boosters");
console.log(boosters);`,
    output: `On the page, the status changes from "Waiting on the launch pad" to "Engines on! 🔥" and the big yellow 10 changes to "Lift-off! 🚀". The heading and fuel stay the same. The console shows:
Mission: Moon Base
Engines on! 🔥
null`,
    dom: true
  },
  lineByLine: [
    { code: 'const mission = document.getElementById("mission");', explain: 'Ask the document for the element whose id is `mission` (the `<h1>`) and store it in a `const` called `mission`.' },
    { code: 'const statusLine = document.getElementById("status");', explain: 'Grab the `<span>` with id `status`. The variable name does not have to match the id — it just has to make sense to you.' },
    { code: 'console.log(mission.textContent);', explain: 'Read the text inside the heading. It prints `Mission: Moon Base`.' },
    { code: 'statusLine.textContent = "Engines on! 🔥";', explain: 'Put new text inside the span. The old text is thrown away and the page updates straight away.' },
    { code: 'countdown.textContent = "Lift-off! 🚀";', explain: 'Same idea for the countdown paragraph: 10 is replaced by the new message.' },
    { code: 'const boosters = document.getElementById("boosters");', explain: 'There is **no** element with id `boosters` on this page, so the method returns `null`.' },
    { code: 'console.log(boosters);', explain: 'Prints `null`. If we had tried `boosters.textContent = "Go";` the program would crash with "Cannot set properties of null".' }
  ],
  mistakes: [
    {
      title: 'Wrong capitals in the method name',
      wrong: `const fuel = document.getElementByID("fuel");`,
      right: `const fuel = document.getElementById("fuel");`,
      why: 'JavaScript is case-sensitive. `getElementByID` (capital D) does not exist, so you get *"document.getElementByID is not a function"*. It is **Id** — capital I, small d.'
    },
    {
      title: 'Putting a # in front of the id',
      wrong: `const fuel = document.getElementById("#fuel");
fuel.textContent = "50";`,
      right: `const fuel = document.getElementById("fuel");
fuel.textContent = "50";`,
      why: 'The `#` belongs to CSS selectors (next lesson), not to `getElementById`. With the `#`, it looks for an id that is literally `#fuel`, finds nothing and returns `null` — then the next line crashes with *"Cannot set properties of null"*.'
    },
    {
      title: 'The id in JavaScript does not match the HTML exactly',
      wrong: `// HTML: <p id="countdown">10</p>
const timer = document.getElementById("countDown");
timer.textContent = "9";`,
      right: `// HTML: <p id="countdown">10</p>
const timer = document.getElementById("countdown");
timer.textContent = "9";`,
      why: 'Ids are case-sensitive: `countDown` is not the same as `countdown`. No element matches, so `timer` is `null` and setting its text fails. Copy ids from the HTML exactly — or `console.log(timer)` to check before you use it.'
    }
  ],
  teacher: {
    overview: 'The key skill of the whole level: **grab an element, store it, use it**. `getElementById` is the simplest and clearest way to grab one element. Make sure they understand the `null` case, because "Cannot set properties of null" is the error they will see most often in their DOM careers — if they can debug it calmly, they are in great shape.',
    script: [
      'Act it out: one student is "reception". Give the other student cards with ids written on them (`mission`, `status`, `fuel`, `boosters`). They ask reception for each one; reception hands over the matching paper element or says "null!" for `boosters`.',
      'Say: "`getElementById` is reception. You give it the id as a string, it gives you the element — or null if nothing matches."',
      'Show the example HTML and ask them to point at each id. Then show the first three `const` lines and read them aloud: "mission is the element with id mission".',
      'Run the example. Ask: "Why did the countdown change but the fuel did not?" (We never changed the fuel.)',
      'Now break it on purpose: change `"status"` to `"Status"` in the JavaScript and run. Read the red error together, slowly. Ask: "What is null here, and why?"',
      'Teach the debugging habit: `console.log(statusLine);` right after grabbing it. If it says null, compare the id letter by letter.',
      'Let them change the fuel to 75 and the mission name to anything they like.',
      'Practice questions, then the quiz. Finish by asking: "What are three reasons getElementById might give you null?" (Typo, wrong capitals, included a #.)'
    ],
    questionsToAsk: [
      'What does `getElementById` give back if the id exists? (The element object.)',
      'What does it give back if nothing matches? (`null`.)',
      'Why do we use `const` for the element? (The variable always points at the same element; we only change what is inside it.)',
      'What does "Cannot set properties of null" usually mean? (The id did not match, so the variable is `null`.)'
    ],
    watchFor: [
      'Writing `getElementByID` or `getElementsById`.',
      'Adding `#` to the id string.',
      'Thinking the variable name must match the id (it does not have to).',
      'Panicking at red errors — model reading them slowly and calmly.'
    ],
    explorerTips: 'Use the reception role-play more than once. Keep to one element at a time: grab it, `console.log` it, then change its text. Let them make many small successful changes to the rocket panel before showing the null error.',
    challengerTips: 'Show that two calls return the very same object (`a === b` is `true`) and link this to object references from Level 7. The challenge mixes arrays, objects, `forEach` and a `null` check — a great "defensive coding" exercise.'
  },
  explorer: {
    analogy: 'Imagine a classroom where every pupil has a **name label** on their desk. The teacher (`document`) is asked: "Please give me the pupil called **Noah**." The teacher looks at the labels and points at Noah. That is `document.getElementById("Noah")`.\n\nIf you ask for "noah" with a small n, and the label says "Noah", the teacher says "Sorry, nobody here with that name" — that is `null`. The labels have to match **exactly**.'
  },
  challenger: {
    deeper: '`getElementById` does not make a **copy** of the element. It hands you a **reference** to the real element in the DOM — just like two variables can point at the same object in Level 7. So if you grab the same element twice, both variables point at the *same* thing, and a change through one is seen through the other.\n\nOne more real-world tip: on a normal web page, a `<script>` in the `<head>` runs **before** the body has been built, so every `getElementById` would return `null`. That is why scripts are usually placed at the **bottom** of the `<body>` (our playground does this for you).\n\nTry this on the rocket page from the example:',
    code: `const a = document.getElementById("mission");
const b = document.getElementById("mission");
console.log(a === b);

b.textContent = "Mission: Mars";
console.log(a.textContent);`,
    output: `true
Mission: Mars`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'The page has `<p id="score">0</p>`. Which line correctly grabs it?',
      options: [
        '`document.getElementByID("score");`',
        '`document.getElementById(#score);`',
        '`document.getElementById("score");`',
        '`document.getElementById("#score");`'
      ],
      answer: 2,
      hints: ['Check the capitals in the method name: small d at the end.', 'The id goes in quotes, and does it need a `#`?'],
      solution: '`document.getElementById("score");` — the method is spelt with a small d in "Id", and the id is a plain string with no `#`.'
    },
    {
      id: 'p2', type: 'predict', dom: true,
      q: 'The page contains `<h2 id="pet-name">Biscuit</h2>`. What does this print?',
      html: `<h2 id="pet-name">Biscuit</h2>`,
      code: `const petName = document.getElementById("pet-name");
console.log(petName.textContent);`,
      answer: 'Biscuit',
      hints: ['`textContent` is the text inside the element.'],
      solution: 'It prints **Biscuit** — the text between the `<h2>` tags.'
    },
    {
      id: 'p3', type: 'predict', dom: true,
      q: 'The page contains `<div id="Treasure">💎 Gold!</div>`. What does this print?',
      html: `<div id="Treasure">💎 Gold!</div>`,
      code: `const chest = document.getElementById("treasure");
console.log(chest);`,
      options: ['💎 Gold!', 'undefined', 'null', 'Treasure'],
      answer: 2,
      hints: ['Compare the id in the HTML with the id in the JavaScript, letter by letter.', 'What does `getElementById` return when nothing matches?'],
      solution: 'It prints **null**. The HTML id is `Treasure` (capital T) but the code asks for `treasure`. Ids are case-sensitive, so nothing matches.'
    },
    {
      id: 'p4', type: 'error', dom: true,
      q: 'This code crashes with *"Cannot set properties of null (setting \'textContent\')"*. What is the problem?',
      html: `<p id="weather">Cloudy ☁️</p>`,
      code: `// HTML: <p id="weather">Cloudy ☁️</p>
const forecast = document.getElementById("wether");
forecast.textContent = "Sunny ☀️";`,
      options: [
        'The variable should be called `weather`, not `forecast`.',
        'The id is misspelt (`wether`), so `forecast` is `null`.',
        '`textContent` cannot hold emoji.',
        'You must use `let` instead of `const`.'
      ],
      answer: 1,
      solutionCode: `const forecast = document.getElementById("weather");
forecast.textContent = "Sunny ☀️";
console.log(forecast.textContent);`,
      output: 'Sunny ☀️',
      hints: ['The error says something is `null`. Which variable is it?', 'Compare the id in the HTML and the JavaScript very carefully.'],
      solution: 'The id is spelt `wether` in the JavaScript but `weather` in the HTML. Nothing matches, so `forecast` is `null`, and you cannot set a property on `null`. Fix the spelling and it works. (The variable name does not need to match the id.)'
    },
    {
      id: 'p5', type: 'fill', dom: true,
      q: 'Fill in the blank so the code finds the heading and changes its text.',
      html: `<h1 id="title">Hello</h1>`,
      code: `const title = document.___("title");
title.textContent = "Welcome!";
console.log(title.textContent);`,
      blanks: [['getElementById']],
      output: 'Welcome!',
      hints: ['Which method finds an element by its id?', 'Watch the capitals: get-Element-By-Id.'],
      solution: '`document.getElementById("title")` finds the `<h1>`. Its text is then changed to **Welcome!**.'
    },
    {
      id: 'p6', type: 'code', dom: true,
      q: 'The page has a weather message. Grab the element with the id `weather` and change its text to `Sunny ☀️`.',
      html: `<h2>Today's weather</h2>
<p id="weather">Cloudy ☁️</p>`,
      starter: '// Grab the element\n\n// Change its text\n',
      solutionCode: `const weather = document.getElementById("weather");
weather.textContent = "Sunny ☀️";`,
      check: {
        tests: 'console.log(document.getElementById("weather").textContent);',
        output: 'Sunny ☀️'
      },
      hints: ['Start with `const weather = document.getElementById(...)`.', 'Then set `weather.textContent` to the new text in quotes.'],
      solution: '`const weather = document.getElementById("weather");` grabs the paragraph, and `weather.textContent = "Sunny ☀️";` replaces its text. The page now says **Sunny ☀️**.'
    },
    {
      id: 'p7', type: 'tf',
      q: 'True or false: if no element has the id you asked for, `getElementById` returns `null`.',
      answer: true,
      hints: ['Remember the hotel receptionist and Room 999.'],
      solution: '**True.** `null` means "nothing found". That is why a typo in an id leads to "Cannot set properties of null" on the next line.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'What do you put inside the brackets of `getElementById( )`?',
      options: ['The id as a string, like `"score"`', 'The tag name, like `"p"`', 'The id with a hash, like `"#score"`', 'The text inside the element'],
      answer: 0,
      hints: ['The method name ends in "ById".'],
      solution: 'You pass the **id** as a string, with no `#`: `document.getElementById("score")`.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer', dom: true,
      q: 'The page has a joke. Grab the element with id `joke` and **print** its text with `console.log()`.',
      html: `<p id="joke">Why did the robot go on holiday? To recharge its batteries! 🤖</p>`,
      starter: '// Grab the joke element\n\n// Print its textContent\n',
      solutionCode: `const joke = document.getElementById("joke");
console.log(joke.textContent);`,
      check: { output: 'Why did the robot go on holiday? To recharge its batteries! 🤖' },
      hints: ['Use `document.getElementById("joke")` and store it in a `const`.', 'Print `joke.textContent`.'],
      solution: 'Grab it with `const joke = document.getElementById("joke");`, then `console.log(joke.textContent);` prints the whole joke.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger', dom: true,
      q: '**Swap the menu.** The page shows `🍕 Pizza` on the left and `🍔 Burger` on the right. Write code that **swaps** the two texts, so the left says `🍔 Burger` and the right says `🍕 Pizza`. Do not type the food words yourself — read them from the page.',
      html: `<p id="left">🍕 Pizza</p>
<p id="right">🍔 Burger</p>`,
      starter: 'const left = document.getElementById("left");\nconst right = document.getElementById("right");\n\n// Swap their textContent\n',
      solutionCode: `const left = document.getElementById("left");
const right = document.getElementById("right");

const spare = left.textContent;
left.textContent = right.textContent;
right.textContent = spare;`,
      check: {
        tests: 'console.log(document.getElementById("left").textContent);\nconsole.log(document.getElementById("right").textContent);',
        output: '🍔 Burger\n🍕 Pizza'
      },
      hints: ['Remember the swap puzzle from Lesson 2.1? You need a spare box.', 'Save `left.textContent` in a spare variable **before** you overwrite it.'],
      solution: 'Save the left text in `spare`, copy the right text into the left, then put `spare` into the right. Without the spare variable, "🍕 Pizza" would be overwritten and lost.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Mei says: "I do not need ids. I can always use `document.body.firstElementChild` to find things." Give **two** reasons why `getElementById` is a better choice.',
      hints: ['What happens to the path if someone adds a new element at the top of the page?', 'Which version is easier for another person to read?'],
      solution: '1. **It does not break when the page changes.** If someone adds a banner at the top, `firstElementChild` would point at the banner instead, but `getElementById("score")` still finds the score wherever it is. 2. **It is clearer to read.** `getElementById("score")` says exactly which element you want; a chain like `body.firstElementChild.nextElementSibling` does not. (Bonus: it is also fast, because the browser keeps a list of ids.)'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Mission report.** You are given an object `report` and an array `ids`. For **each** id in the array:\n- grab the element with that id;\n- if it is `null`, print `Missing: ` followed by the id;\n- otherwise, set the element\'s text to the matching value from `report` (use bracket notation: `report[id]`).\n\nThe page has elements for `crew`, `planet` and `days`, but **not** for `rover`.',
    html: `<div class="report">
  <h2>🛰️ Mission Report</h2>
  <p>Commander: <span id="crew">?</span></p>
  <p>Destination: <span id="planet">?</span></p>
  <p>Days in space: <span id="days">?</span></p>
</div>`,
    starter: 'const report = { crew: "Amir", planet: "Mars", days: 210, rover: "Dusty" };\nconst ids = ["crew", "planet", "days", "rover"];\n\n// Loop through ids with forEach\n',
    solutionCode: `const report = { crew: "Amir", planet: "Mars", days: 210, rover: "Dusty" };
const ids = ["crew", "planet", "days", "rover"];

ids.forEach(function (id) {
  const element = document.getElementById(id);
  if (element === null) {
    console.log("Missing: " + id);
  } else {
    element.textContent = report[id];
  }
});`,
    check: {
      tests: 'console.log(document.getElementById("crew").textContent);\nconsole.log(document.getElementById("planet").textContent);\nconsole.log(document.getElementById("days").textContent);',
      output: 'Missing: rover\nAmir\nMars\n210'
    },
    hints: [
      'Use `ids.forEach(function (id) { ... });` — inside, `id` is one string at a time.',
      'You can pass a variable to the method: `document.getElementById(id)` (no quotes, because `id` is a variable).',
      'Check `if (element === null)` before you use the element. In the `else`, use `report[id]` to look up the value.'
    ],
    solution: '`forEach` visits each id. For `crew`, `planet` and `days` an element is found, so its text becomes `report[id]` — Amir, Mars and 210 (a number becomes text on the page). For `rover` there is no element, so `getElementById` returns `null` and we print **Missing: rover** instead of crashing. Checking for `null` before using an element is called *defensive coding*.'
  },
  quiz: [
    {
      q: 'What does `document.getElementById("fuel")` give back when the page has an element with `id="fuel"`?',
      options: ['The text "fuel"', 'true', 'That element (as an object)', 'A list of every element'],
      answer: 2,
      hint: 'The receptionist hands you the key to one room.',
      explain: 'It returns the element object itself, so you can read and change its properties.'
    },
    {
      q: 'What does it give back if **no** element has that id?',
      options: ['null', 'undefined', 'An empty string', '0'],
      answer: 0,
      hint: 'It is JavaScript\'s "nothing found" value.',
      explain: '`getElementById` returns `null` when nothing matches.'
    },
    {
      q: 'Which spelling is correct?',
      options: ['`getElementByID`', '`getElementsById`', '`GetElementById`', '`getElementById`'],
      answer: 3,
      hint: 'Small g at the start, small d at the end.',
      explain: 'It is `getElementById`: Element is singular, and Id has a capital I and a small d.'
    },
    {
      q: 'You see *"Cannot set properties of null (setting \'textContent\')"*. What is the most likely cause?',
      options: ['The page has too much text', 'The id you asked for does not exactly match any element', 'You used `const`', 'The browser is broken'],
      answer: 1,
      hint: 'Something is `null`. Where did that `null` come from?',
      explain: 'The variable is `null` because `getElementById` found nothing — usually a typo, wrong capitals or a `#` in the id.'
    },
    {
      q: 'The page has `<h1 id="greeting">Hi</h1>`. What does this print?',
      code: 'const g = document.getElementById("greeting");\ng.textContent = "Hello, Lina!";\nconsole.log(g.textContent);',
      options: ['Hi', 'greeting', 'null', 'Hello, Lina!'],
      answer: 3,
      hint: 'The text was changed before it was printed.',
      explain: 'The second line replaces "Hi" with "Hello, Lina!", so that is what is printed.'
    }
  ],
  flashcards: [
    { front: 'How do you grab the element with id `score`?', back: '`const score = document.getElementById("score");`' },
    { front: 'What does `getElementById` return if nothing matches?', back: '`null`' },
    { front: 'What does "Cannot set properties of null" usually mean?', back: 'The id did not match any element, so your variable is `null`. Check spelling, capitals and remove any `#`.' },
    { front: 'Which property reads or changes the text inside an element?', back: '`textContent`' }
  ],
  summary: [
    '`document.getElementById("id")` finds the **one** element with that id.',
    'Store it in a `const`, then use it as often as you like.',
    '`element.textContent` reads the text inside an element; setting it changes the page instantly.',
    'A wrong id returns `null`, and using `null` causes "Cannot set properties of null".',
    'Ids are case-sensitive and are written **without** `#`. When in doubt, `console.log` the element.'
  ]
});
