JSA.lesson({
  id: 'l8-4',
  title: 'querySelector()',
  objectives: [
    'Use CSS selectors — `#id`, `.class`, tag names and descendant selectors — to describe which elements you want.',
    'Grab the **first** matching element with `document.querySelector()`.',
    'Grab **all** matching elements with `document.querySelectorAll()`, count them with `.length` and change each one with `forEach`.',
    'Choose between `getElementById`, `querySelector` and `querySelectorAll`.'
  ],
  explanation: [
    '`getElementById` is great, but it can only find elements by id. What if you want *the first paragraph*, or *every card with the class* `bird`? For that, JavaScript borrows a trick from CSS: **selectors**.',
    'A **CSS selector** is a short pattern that describes which elements you mean. You may have seen them in CSS files. The four you need are:\n- `#lion` — the element with **id** `lion` (the `#` means id).\n- `.bird` — elements with the **class** `bird` (the `.` means class).\n- `li` — every `<li>` element (a plain word means a **tag name**).\n- `#animals li` — every `<li>` **inside** the element with id `animals` (a **space** means "somewhere inside"). This is called a **descendant selector**.',
    '`document.querySelector(".bird")` searches the page from top to bottom and returns the **first** element that matches the selector. If nothing matches, it returns `null` — just like `getElementById`.',
    '`document.querySelectorAll(".bird")` returns **all** the matching elements, collected in a **NodeList**. A NodeList is a list that behaves a lot like an array: `.length` tells you how many there are, `list[0]` is the first one, and — very handy — you can loop through it with **`forEach`**.',
    'If nothing matches, `querySelectorAll` does **not** return `null`. It returns an **empty** NodeList with a length of `0`. That means a `forEach` on it simply does nothing, instead of crashing.',
    'A NodeList is **not** an element, so you cannot change all the elements at once with `list.textContent = "…"`. You have to visit each element with `forEach` and change them one at a time.',
    'Which one should you use?\n- One element with an id → `getElementById("lion")` (or `querySelector("#lion")`).\n- The first element matching any rule → `querySelector(...)`.\n- Every element matching a rule → `querySelectorAll(...)`.'
  ],
  keyTerms: [
    { term: 'CSS selector', meaning: 'A pattern that describes which elements you want, such as `#score`, `.card`, `p` or `.card p`.' },
    { term: 'querySelector()', meaning: 'A method that returns the first element matching a CSS selector, or `null` if none match.' },
    { term: 'querySelectorAll()', meaning: 'A method that returns a NodeList of every element matching a CSS selector.' },
    { term: 'NodeList', meaning: 'A list of elements returned by `querySelectorAll`. It has `.length`, index numbers and `forEach`.' },
    { term: 'descendant selector', meaning: 'Two selectors with a space between, like `#animals li`, meaning "an `li` somewhere inside `#animals`".' }
  ],
  realLife: {
    emoji: '📣',
    title: 'Announcements at the zoo',
    text: 'Imagine a zookeeper with a loudspeaker. "**The** lion, please come to the gate" is like `querySelector` — only one animal comes (the first one that matches). "**All birds**, it is feeding time!" is like `querySelectorAll` — every bird flaps over, and the keeper feeds them one by one (that is `forEach`). The keeper can be very specific too: "All birds **in the rainforest house**" is a descendant selector, `#rainforest .bird`. And if the keeper calls "All fish!" in a zoo with no fish, nobody comes — an empty list, not a disaster.'
  },
  visual: [
    {
      type: 'table',
      caption: 'The selectors you need, using the zoo page from the example',
      headers: ['Selector', 'Means', 'Matches on the zoo page'],
      rows: [
        ['`#animals`', 'the element with id `animals`', 'the `<ul>` list'],
        ['`.bird`', 'every element with class `bird`', 'Parrot and Penguin'],
        ['`li`', 'every `<li>` element', 'all 5 animals'],
        ['`#animals li`', 'every `<li>` inside `#animals`', 'all 5 animals'],
        ['`.fish`', 'every element with class `fish`', 'nothing (empty list)']
      ]
    },
    {
      type: 'compare',
      caption: 'One or all?',
      columns: [
        { title: 'querySelector', emoji: '☝️', points: ['Returns the FIRST match only', 'Gives one element', 'Gives `null` if nothing matches', 'Change it directly: `el.textContent = "Hi";`'] },
        { title: 'querySelectorAll', emoji: '🖐️', points: ['Returns EVERY match', 'Gives a NodeList', 'Gives an empty list (length 0) if nothing matches', 'Change each one with `forEach`'] }
      ]
    }
  ],
  syntax: {
    code: 'const first = document.querySelector(".bird");      // first match (or null)\nconst all = document.querySelectorAll(".bird");     // NodeList of every match\n\nconsole.log(all.length);                            // how many\nall.forEach(function (el) {                         // visit each one\n  el.textContent = "Tweet!";\n});',
    notes: [
      '`#` means id, `.` means class, a plain word means a tag name, and a space means "inside".',
      '`querySelector` gives the **first** match only. `querySelectorAll` gives **all** of them in a NodeList.',
      'A NodeList has `.length` and works with `forEach`, but you cannot set `textContent` on the whole list at once.',
      'No matches: `querySelector` returns `null`; `querySelectorAll` returns an empty list.'
    ]
  },
  example: {
    title: 'City Zoo animal board',
    html: `<h1>🦁 City Zoo Animal Board</h1>
<ul id="animals">
  <li class="animal mammal">🦁 Lion</li>
  <li class="animal bird">🦜 Parrot</li>
  <li class="animal mammal">🐘 Elephant</li>
  <li class="animal bird">🐧 Penguin</li>
  <li class="animal reptile">🐊 Crocodile</li>
</ul>
<p class="note">Feeding time: 3 o'clock</p>`,
    css: `body { font-family: sans-serif; background: #f1fbe9; padding: 16px; }
h1 { color: #2d6a4f; }
.animal { list-style: none; background: white; margin: 6px 0; padding: 8px 12px; border-radius: 10px; border-left: 6px solid #95d5b2; }
.bird { border-left-color: #48cae4; }
.reptile { border-left-color: #f4a261; }
.note { font-style: italic; }`,
    code: `// The FIRST element with the class "bird"
const firstBird = document.querySelector(".bird");
console.log(firstBird.textContent);

// The element with the id "animals"
const list = document.querySelector("#animals");
console.log(list.nodeName);

// ALL the elements with the class "mammal"
const mammals = document.querySelectorAll(".mammal");
console.log("Mammals:", mammals.length);

// Every li inside #animals: tick each one
const allAnimals = document.querySelectorAll("#animals li");
allAnimals.forEach(function (animal) {
  animal.textContent = animal.textContent + " ✅";
});
console.log("Animals checked:", allAnimals.length);

// A selector that matches nothing
const fish = document.querySelectorAll(".fish");
console.log("Fish:", fish.length);`,
    output: `On the page, every animal in the list gets a ✅ at the end (for example "🦁 Lion ✅"). The console shows:
🦜 Parrot
UL
Mammals: 2
Animals checked: 5
Fish: 0`,
    dom: true
  },
  lineByLine: [
    { code: 'const firstBird = document.querySelector(".bird");', explain: 'The dot means "class". The page is searched from top to bottom and the **first** element with class `bird` — the Parrot — is returned. The Penguin is ignored.' },
    { code: 'const list = document.querySelector("#animals");', explain: 'The hash means "id". This finds the `<ul>` with id `animals`, so `list.nodeName` prints `UL`.' },
    { code: 'const mammals = document.querySelectorAll(".mammal");', explain: '`querySelectorAll` collects **every** element with class `mammal` into a NodeList: the Lion and the Elephant. Its `.length` is 2.' },
    { code: 'const allAnimals = document.querySelectorAll("#animals li");', explain: 'A descendant selector: every `<li>` **inside** the element with id `animals`. That is all 5 animals.' },
    { code: 'allAnimals.forEach(function (animal) {', explain: '`forEach` runs the function once for each element in the NodeList. Each time, `animal` is the current `<li>`.' },
    { code: 'animal.textContent = animal.textContent + " ✅";', explain: 'Read the current text, join a tick to the end with `+`, and put the result back. This happens 5 times, once per animal.' },
    { code: 'const fish = document.querySelectorAll(".fish");', explain: 'No element has class `fish`, so we get an **empty** NodeList (not `null`). Its length is `0`.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the dot or hash',
      wrong: `const bird = document.querySelector("bird");`,
      right: `const bird = document.querySelector(".bird");`,
      why: 'Without a dot, `"bird"` is treated as a **tag name**, so it looks for a `<bird>` element. There is no such thing, so you get `null`. Use `.` for a class and `#` for an id.'
    },
    {
      title: 'Using querySelector when you want every match',
      wrong: `const birds = document.querySelector(".bird");
birds.textContent = "🐦 Tweet!";`,
      right: `const birds = document.querySelectorAll(".bird");
birds.forEach(function (bird) {
  bird.textContent = "🐦 Tweet!";
});`,
      why: '`querySelector` only ever returns the **first** match, so only the Parrot changes. To change all of them, use `querySelectorAll` and visit each one with `forEach`.'
    },
    {
      title: 'Treating a NodeList like a single element',
      wrong: `const notes = document.querySelectorAll(".note");
notes.textContent = "Closed today";`,
      right: `const notes = document.querySelectorAll(".note");
notes.forEach(function (note) {
  note.textContent = "Closed today";
});`,
      why: 'This bug is sneaky because there is **no error** — nothing just happens. A NodeList is a list, not an element, so setting `textContent` on the list does not touch the elements inside it. Loop with `forEach` and change each element.'
    }
  ],
  teacher: {
    overview: 'Students learn a mini-language — CSS selectors — and two methods that use it. The big ideas: `#` = id, `.` = class, space = inside; `querySelector` gives **one** (the first), `querySelectorAll` gives **a list** that you loop over with `forEach`. Linking NodeList to arrays (Level 6) makes `length`, indexes and `forEach` feel familiar.',
    script: [
      'Unplugged first: give each student a few "animal cards" with a class written on the back (`mammal`, `bird`, `reptile`). Call out selectors: ".bird — first one only!" (one card), "ALL .bird!" (every bird card). Ask: "What if I call ALL .fish?" (Nobody comes — an empty list.)',
      'Say: "The hash means id, the dot means class, a plain word means a tag, and a space means inside." Write these four on a sticky note for the screen edge.',
      'Open the example. Before running, cover the output and ask them to predict each line, especially the first one ("Which bird comes first?").',
      'Run it. Point at the ✅ ticks on the page: "forEach visited all five animals."',
      'Show the sneaky bug: `document.querySelectorAll(".bird").textContent = "Hi";` — nothing happens, no error. Ask: "Why?" (It is a list, not an element.)',
      'Show: change `".mammal"` to `"mammal"` (no dot) and log the length — it becomes 0. Ask them to explain.',
      'Let them write their own selectors to pick out the reptiles, then every animal in the list.',
      'Practice and the quiz. End with: "When would you use querySelectorAll instead of querySelector?"'
    ],
    questionsToAsk: [
      'What do `#`, `.` and a space mean in a selector? (Id, class, and "inside".)',
      'If three elements match, what does `querySelector` return? (Only the first one.)',
      'What does `querySelectorAll` return if nothing matches? (An empty NodeList with length 0 — not `null`.)',
      'How do you change every element in a NodeList? (Loop with `forEach` and change each one.)'
    ],
    watchFor: [
      'Missing the `.` or `#` in selectors.',
      'Trying to set `textContent` on a whole NodeList.',
      'Putting a `#` inside `getElementById` because they just learned it for `querySelector`. Contrast the two clearly.',
      'Expecting `querySelector` to return all matches.'
    ],
    explorerTips: 'Use only two selector types at first (`#` and `.`). Spend plenty of time on the animal-card game before touching code. Have them change one thing at a time in the example and predict the result.',
    challengerTips: 'Introduce combined selectors (`li.bird`, `.task.done`) and searching inside one element (`list.querySelector(...)`). The challenge asks them to write a reusable helper function that uses `querySelectorAll` and returns a count.'
  },
  explorer: {
    analogy: 'Think of a **school register**:\n- `#maya` — "Maya, please stand up." Only Maya (ids are unique).\n- `.red-team` — "Red Team, stand up!" Everyone wearing a red-team badge.\n- `.red-team` with `querySelector` — "The **first** Red Team person on the register, stand up." Just one person.\n- `#class-7b .red-team` — "Red Team people **in class 7B**, stand up." Only those inside 7B.\n\n`querySelectorAll` makes a **list** of everyone standing up, and `forEach` walks along the line giving each person a high-five. ✋'
  },
  challenger: {
    deeper: '**Combining selectors:** with **no space**, selectors must all be true for the same element. `li.bird` means "an `li` that has class `bird`". `.animal.reptile` means "an element that has **both** classes". With a space, `#animals .bird` means "a `.bird` somewhere inside `#animals`".\n\n**Searching inside an element:** `querySelector` and `querySelectorAll` also work on any element, not just `document`. `list.querySelector(".mammal")` only searches **inside** `list`. This is very useful when a page has several similar sections.\n\n**Attribute selectors:** `input[type="text"]` finds inputs whose `type` attribute is `text`.\n\nTry this on the zoo page from the example:',
    code: `const list = document.getElementById("animals");
const firstMammal = list.querySelector(".mammal");
console.log(firstMammal.textContent);

console.log(document.querySelectorAll("li.bird").length);
console.log(document.querySelectorAll(".animal.reptile").length);
console.log(document.querySelectorAll("#animals .note").length);`,
    output: `🦁 Lion
2
1
0`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which selector finds elements with the **class** `star`?',
      options: ['`#star`', '`star`', '`.star`', '`<star>`'],
      answer: 2,
      hints: ['`#` is for ids. What symbol is for classes?'],
      solution: '`.star` — the dot means class. `#star` would look for an id, and plain `star` would look for a `<star>` tag.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'Three elements on the page have the class `planet`. What does `document.querySelector(".planet")` return?',
      options: ['All three elements', 'Only the first one', 'Only the last one', '`null`'],
      answer: 1,
      hints: ['`querySelector` (without "All") only ever gives you one element.'],
      solution: 'It returns only the **first** matching element, searching from the top of the page. To get all three, use `querySelectorAll`.'
    },
    {
      id: 'p3', type: 'predict', dom: true,
      q: 'The page has:\n`<ul><li class="planet">Mercury</li><li class="planet">Venus</li><li class="planet">Earth</li></ul>`\n\nWhat does this print?',
      html: `<ul><li class="planet">Mercury</li><li class="planet">Venus</li><li class="planet">Earth</li></ul>`,
      code: `const planets = document.querySelectorAll(".planet");
console.log(planets.length);
console.log(document.querySelector(".planet").textContent);`,
      answer: '3\nMercury',
      hints: ['How many elements have the class `planet`?', 'Which planet comes first in the page?'],
      solution: '`querySelectorAll` finds all three planets, so the length is **3**. `querySelector` returns only the first match, **Mercury**.'
    },
    {
      id: 'p4', type: 'fill', dom: true,
      q: 'The page has three buttons. Fill in the blank so the code grabs **all** of them and prints how many there are.',
      html: `<button>Rock</button><button>Paper</button><button>Scissors</button>`,
      code: `const buttons = document.___("button");
console.log(buttons.length);`,
      blanks: [['querySelectorAll']],
      output: '3',
      hints: ['You want **all** of them, not just the first.'],
      solution: '`document.querySelectorAll("button")` returns a NodeList of all three buttons, so `buttons.length` is **3**.'
    },
    {
      id: 'p5', type: 'error', dom: true,
      q: 'Lina wants every price on the menu to say `SOLD OUT`. There is no error, but nothing on the page changes. Why?',
      html: `<p class="price">5 coins</p>
<p class="price">3 coins</p>
<p class="price">8 coins</p>`,
      code: `const prices = document.querySelectorAll(".price");
prices.textContent = "SOLD OUT";`,
      options: [
        '`.price` should be `#price`.',
        '`querySelectorAll` returned `null`.',
        '`textContent` only works on headings.',
        '`prices` is a NodeList (a list), not an element — she must loop through it and change each one.'
      ],
      answer: 3,
      solutionCode: `const prices = document.querySelectorAll(".price");
prices.forEach(function (price) {
  price.textContent = "SOLD OUT";
});
console.log(prices[0].textContent);`,
      output: 'SOLD OUT',
      hints: ['What kind of thing does `querySelectorAll` give back — one element, or a list?', 'How do you visit every item in a list?'],
      solution: '`querySelectorAll` returns a **NodeList**. Setting `textContent` on the list itself does nothing to the elements inside it. Use `forEach` to visit each price and change its text.'
    },
    {
      id: 'p6', type: 'code', dom: true,
      q: 'The page has some secret notes with the class `secret`. Make **every** element with the class `secret` say `🔓 Unlocked`. Leave the other notes alone.',
      html: `<p class="secret">🔒 Locked</p>
<p class="public">Club meets on Tuesday</p>
<p class="secret">🔒 Locked</p>
<p class="secret">🔒 Locked</p>`,
      starter: '// Grab all the .secret elements\n\n// Change each one\n',
      solutionCode: `const secrets = document.querySelectorAll(".secret");
secrets.forEach(function (secret) {
  secret.textContent = "🔓 Unlocked";
});`,
      check: {
        tests: 'document.querySelectorAll("p").forEach(function (p) { console.log(p.textContent); });',
        output: '🔓 Unlocked\nClub meets on Tuesday\n🔓 Unlocked\n🔓 Unlocked'
      },
      hints: ['Use `querySelectorAll(".secret")` to get them all.', 'Then `forEach` with a function that sets `textContent` on each one.'],
      solution: '`querySelectorAll(".secret")` collects the three secret notes. `forEach` visits each one and changes its text. The `.public` note is not in the list, so it stays the same.'
    },
    {
      id: 'p7', type: 'tf',
      q: 'True or false: if no elements match, `querySelectorAll` returns `null`.',
      answer: false,
      hints: ['Think about the "All fish!" announcement in a zoo with no fish.'],
      solution: '**False.** It returns an **empty NodeList** with a length of `0`. (`querySelector`, without "All", is the one that returns `null`.)'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'In a CSS selector, what does the `#` symbol mean?',
      options: ['id', 'class', 'tag name', 'inside'],
      answer: 0,
      hints: ['It is the same symbol you might use for a number, like "player #7".'],
      solution: '`#` means **id**. So `#goal` finds the element with `id="goal"`.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer', dom: true,
      q: 'Use `querySelector` to grab the element with the id `best-snack` and print its text.',
      html: `<p>Snack ranking:</p>
<p id="best-snack">🍓 Strawberries</p>
<p>🥨 Pretzels</p>`,
      starter: '// Remember: # means id\n',
      solutionCode: `const best = document.querySelector("#best-snack");
console.log(best.textContent);`,
      check: { output: '🍓 Strawberries' },
      hints: ['The selector for an id starts with `#`.', '`document.querySelector("#best-snack")`'],
      solution: '`document.querySelector("#best-snack")` finds the element with that id, and `.textContent` gives **🍓 Strawberries**.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger', dom: true,
      q: '**Homework tracker.** Every task has the class `task`. Finished tasks also have the class `done`. Print a line like `Done: 2 of 5` using `querySelectorAll` and `.length` — do not type the numbers yourself.\n\n(Hint: the selector `.task.done`, with **no space**, means "has both classes".)',
      html: `<ul>
  <li class="task done">Maths worksheet</li>
  <li class="task">Spelling test practice</li>
  <li class="task done">Read chapter 4</li>
  <li class="task">Science poster</li>
  <li class="task">Tidy pencil case</li>
</ul>`,
      starter: '// Count all tasks and all finished tasks\n',
      solutionCode: `const allTasks = document.querySelectorAll(".task");
const doneTasks = document.querySelectorAll(".task.done");
console.log("Done: " + doneTasks.length + " of " + allTasks.length);`,
      check: { output: 'Done: 2 of 5' },
      hints: ['Make two NodeLists: one for `.task`, one for `.task.done`.', 'Join the two lengths into a string with `+`.'],
      solution: '`.task` matches all 5 tasks. `.task.done` matches only elements with **both** classes — 2 of them. Joining with `+` prints **Done: 2 of 5**. If a task is finished later, the count updates automatically.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger', dom: true,
      q: 'Read the HTML and the selectors carefully. What does this print?',
      html: `<div id="red-team">
  <p class="player">Kofi</p>
  <p class="player">Ella</p>
</div>
<div id="blue-team">
  <p class="player">Noah</p>
</div>
<p class="player">Sub: Zara</p>`,
      code: `// HTML:
// <div id="red-team"> Kofi, Ella (class "player") </div>
// <div id="blue-team"> Noah (class "player") </div>
// <p class="player">Sub: Zara</p>  (outside both teams)
console.log(document.querySelectorAll(".player").length);
console.log(document.querySelectorAll("#red-team .player").length);
console.log(document.querySelector("#blue-team .player").textContent);`,
      answer: '4\n2\nNoah',
      hints: ['`.player` on its own matches players anywhere on the page.', 'A space means "inside". Who is inside `#red-team`?'],
      solution: 'There are **4** players altogether. Only Kofi and Ella are inside `#red-team`, so the second line is **2**. The first (and only) `.player` inside `#blue-team` is **Noah**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Sports day medals.** Each result has the class `gold`, `silver` or `bronze`.\n\n1. Write a function `addMedal(className, emoji)` that finds **every** element with that class, puts the emoji and a space **in front of** its text, and **returns** how many elements it changed.\n2. Call it three times (🥇 for gold, 🥈 for silver, 🥉 for bronze), storing each count.\n3. Print one line: `Gold: 2, Silver: 2, Bronze: 1` (using your counts, not typed numbers).',
    html: `<h2>🏅 Sports Day Results</h2>
<ul id="results">
  <li class="gold">Ella - 100m sprint</li>
  <li class="silver">Tariq - long jump</li>
  <li class="gold">Priya - relay</li>
  <li class="bronze">Sam - high jump</li>
  <li class="silver">Lina - 100m sprint</li>
</ul>`,
    starter: 'function addMedal(className, emoji) {\n  // Find all elements with this class (remember the dot!)\n  // Put the emoji in front of each one\n  // Return how many there were\n}\n\n// Call addMedal three times and print the counts\n',
    solutionCode: `function addMedal(className, emoji) {
  const winners = document.querySelectorAll("." + className);
  winners.forEach(function (winner) {
    winner.textContent = emoji + " " + winner.textContent;
  });
  return winners.length;
}

const gold = addMedal("gold", "🥇");
const silver = addMedal("silver", "🥈");
const bronze = addMedal("bronze", "🥉");

console.log("Gold: " + gold + ", Silver: " + silver + ", Bronze: " + bronze);`,
    check: {
      tests: 'document.querySelectorAll("#results li").forEach(function (li) { console.log(li.textContent); });',
      output: 'Gold: 2, Silver: 2, Bronze: 1\n🥇 Ella - 100m sprint\n🥈 Tariq - long jump\n🥇 Priya - relay\n🥉 Sam - high jump\n🥈 Lina - 100m sprint'
    },
    hints: [
      'The class name arrives without a dot, so build the selector with `"." + className`.',
      'Inside `forEach`, set `winner.textContent = emoji + " " + winner.textContent;` — the emoji goes first.',
      'After the loop, `return winners.length;` so each call hands back its count.'
    ],
    solution: 'The function builds a selector like `".gold"` with `+`, collects every matching element, and puts the emoji in front of each one\'s text. It returns `winners.length`, so the three calls give 2, 2 and 1. Writing the work **once** in a function and calling it three times is much neater than copying the same loop three times.'
  },
  quiz: [
    {
      q: 'Which selector finds the element with `id="goal"`?',
      options: ['`.goal`', '`#goal`', '`goal`', '`*goal`'],
      answer: 1,
      hint: 'Ids use the same symbol as "player #7".',
      explain: '`#goal` means "the element whose id is goal".'
    },
    {
      q: 'What does `document.querySelectorAll(".card")` return?',
      options: ['The first `.card` only', 'A NodeList of every element with class `card`', 'The number of cards', '`true` or `false`'],
      answer: 1,
      hint: 'The word "All" is a big clue.',
      explain: 'It returns a NodeList containing **every** element with the class `card`.'
    },
    {
      q: 'What does the selector `.card p` mean?',
      options: ['Every `p` inside an element with class `card`', 'Every element with class `card` and class `p`', 'The first `p` on the page', 'Elements with id `card`'],
      answer: 0,
      hint: 'The space between the two parts means something.',
      explain: 'A space means "inside", so `.card p` finds every `p` element somewhere inside a `.card`.'
    },
    {
      q: 'The page has 4 elements with class `coin`. What does this print?',
      code: 'const coins = document.querySelectorAll(".coin");\nconsole.log(coins.length);\nconsole.log(document.querySelectorAll(".gem").length);',
      options: ['4 then null', '1 then 0', '4 then 0', '4 then an error'],
      answer: 2,
      hint: 'What does `querySelectorAll` give when nothing matches?',
      explain: 'There are 4 coins. There are no gems, so the second list is empty with length 0 — not `null` and not an error.'
    },
    {
      q: 'How do you change the text of **every** element in a NodeList?',
      options: ['Set `list.textContent` once', 'You cannot change a NodeList', 'Use `getElementById` on the list', 'Loop through it with `forEach` and change each element'],
      answer: 3,
      hint: 'A list needs visiting one item at a time.',
      explain: '`forEach` visits each element in the NodeList so you can change them one by one.'
    }
  ],
  flashcards: [
    { front: 'In a selector, what do `#`, `.` and a space mean?', back: '`#` = id, `.` = class, a space = "somewhere inside".' },
    { front: 'querySelector vs querySelectorAll?', back: '`querySelector` returns the first match (or `null`). `querySelectorAll` returns a NodeList of all matches.' },
    { front: 'What does querySelectorAll return when nothing matches?', back: 'An empty NodeList with length 0 (not `null`).' },
    { front: 'How do you change every element in a NodeList?', back: 'Loop with `forEach` and change each element one at a time.' }
  ],
  summary: [
    'CSS selectors describe elements: `#id`, `.class`, `tag`, and `parent child` for "inside".',
    '`document.querySelector(selector)` returns the **first** matching element, or `null`.',
    '`document.querySelectorAll(selector)` returns a **NodeList** of every match.',
    'A NodeList has `.length`, index numbers and `forEach`, but is not itself an element.',
    'Use `getElementById` for one id, `querySelector` for the first match, `querySelectorAll` for all matches.'
  ]
});
