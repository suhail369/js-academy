JSA.lesson({
  id: 'l8-7',
  title: 'Creating HTML Elements',
  objectives: [
    'Create a brand-new element with `document.createElement()`.',
    'Fill a new element with text, classes and attributes before it goes on the page.',
    'Add elements to the page with `appendChild()` or `append()`.',
    'Build a whole list on the page from an array using `forEach`.'
  ],
  explanation: [
    'So far you have changed elements that were already in the HTML. Now for something more powerful: making **brand-new elements** with JavaScript. This is how real apps show your messages, your search results or the players in a game — the HTML starts nearly empty, and JavaScript builds the rest.',
    'Making an element always takes three steps: **create**, **fill**, **add**.',
    '**1. Create.** `const item = document.createElement("li");` makes a new `<li>` element object. You give the tag name as a string, **without** angle brackets. Important: the element is **not on the page yet**. It is floating in memory, like a LEGO brick in your hand that has not been clicked onto the model.',
    '**2. Fill.** Set it up just like any other element: `item.textContent = "Milk";`, `item.classList.add("item");`, `item.id = "first";`. For other attributes, use **`setAttribute`**: `item.setAttribute("title", "Semi-skimmed");` sets the attribute called `title` to that value.',
    '**3. Add.** Choose a parent that is already on the page and attach the new element to it: `list.appendChild(item);`. The new element becomes the parent\'s **last child**, and it appears on the screen. The newer method **`append`** does the same job and can add several things at once: `list.append(item1, item2);`.',
    'Put the three steps inside a `forEach` and you can turn a whole **array** into a list on the page. Each time round the loop, you create a **new** element, fill it with the current item, and add it. Change the array, and the page changes with it.',
    'Two things to remember: you must call `createElement` **once for every element** you want (one element can only be in one place at a time — adding it again just *moves* it), and creating with `createElement` + `textContent` is a safe way to show user text, because it never turns their text into HTML.'
  ],
  keyTerms: [
    { term: 'createElement()', meaning: 'A method of `document` that makes a brand-new element, e.g. `document.createElement("li")`. It is not on the page until you add it.' },
    { term: 'appendChild()', meaning: 'A method that adds an element as the last child of a parent element, so it appears on the page.' },
    { term: 'append()', meaning: 'A newer method like `appendChild` that can add several elements (or text) at the end in one go.' },
    { term: 'setAttribute()', meaning: 'A method that sets any attribute on an element: `el.setAttribute("placeholder", "Your name");`.' },
    { term: 'in memory', meaning: 'Created by JavaScript but not yet attached to the page, so nobody can see it.' }
  ],
  realLife: {
    emoji: '🍪',
    title: 'Baking cookies for the party table',
    text: 'You **bake** a cookie (create it). You **decorate** it with icing and sprinkles (fill it with text, classes and attributes). Then you **put it on the plate** on the party table (add it to the page) — only now can the guests see it. A cookie still sitting in the kitchen does not count, however lovely it is! And if you want twelve cookies, you have to bake twelve — you cannot put the same cookie on the plate twelve times.'
  },
  visual: [
    {
      type: 'steps',
      caption: 'Every new element: create → fill → add',
      items: [
        { title: 'Create', text: '`const li = document.createElement("li");` — a new, empty `<li>` exists in memory.' },
        { title: 'Fill', text: '`li.textContent = "Milk";` and `li.classList.add("item");` — give it text, classes and attributes.' },
        { title: 'Add', text: '`list.appendChild(li);` — attach it to a parent on the page. Now it appears!' }
      ]
    },
    {
      type: 'flow',
      caption: 'Turning an array into a list with forEach',
      nodes: [
        { kind: 'start', text: 'items = ["Milk", "Bread", "Bananas"]' },
        { kind: 'process', text: 'forEach: take the next item' },
        { kind: 'process', text: 'Create a new li and set its textContent to the item' },
        { kind: 'io', text: 'appendChild: the li appears at the end of the list' },
        { kind: 'decision', text: 'Any items left?', yes: 'Go round again', no: 'Finished' },
        { kind: 'end', text: 'The page shows one li for every item in the array' }
      ]
    }
  ],
  syntax: {
    code: 'const el = document.createElement("li");   // 1. create (no angle brackets!)\nel.textContent = "Milk";                   // 2. fill\nel.classList.add("item");\nel.setAttribute("title", "Semi-skimmed");\nparent.appendChild(el);                    // 3. add (goes at the end)\n\nparent.append(el1, el2);                   // add several at once',
    notes: [
      'Give `createElement` the tag name only: `"li"`, not `"<li>"`.',
      'A new element is invisible until you add it to a parent that is already on the page.',
      '`appendChild` and `append` both add to the **end** of the parent.',
      'Call `createElement` once **per** element — inside the loop when building a list.'
    ]
  },
  example: {
    title: 'Building a shopping list from an array',
    html: `<div class="list-card">
  <h2>🛒 Shopping List</h2>
  <ul id="shopping"></ul>
  <p id="count">0 items</p>
</div>`,
    css: `body { font-family: sans-serif; background: #eef6ff; padding: 16px; }
.list-card { background: white; border-radius: 16px; padding: 16px; width: 280px; }
.item { padding: 6px 8px; margin: 4px 0; border-bottom: 1px dashed #bbbbbb; list-style: none; }
.treat { background: #fff0f6; color: #c2185b; font-weight: bold; }`,
    code: `const shopping = document.getElementById("shopping");
const count = document.getElementById("count");

const items = ["🥛 Milk", "🍞 Bread", "🍌 Bananas", "🧀 Cheese"];

items.forEach(function (food) {
  const li = document.createElement("li");
  li.textContent = food;
  li.classList.add("item");
  shopping.appendChild(li);
});

// One extra, special item
const treat = document.createElement("li");
treat.textContent = "🍫 Chocolate (treat!)";
treat.classList.add("item", "treat");
treat.setAttribute("title", "Only if there are coins left!");
shopping.append(treat);

count.textContent = shopping.children.length + " items";

console.log(shopping.children.length);
console.log(treat.className);
console.log(treat.getAttribute("title"));`,
    output: `The empty list fills up with five items: Milk, Bread, Bananas, Cheese and a pink, bold "🍫 Chocolate (treat!)". Hovering over the chocolate shows a little tooltip, and the line under the list says "5 items". The console shows:
5
item treat
Only if there are coins left!`,
    dom: true
  },
  lineByLine: [
    { code: 'items.forEach(function (food) {', explain: 'Visit each string in the array. Each time round, `food` holds one item, like `"🥛 Milk"`.' },
    { code: 'const li = document.createElement("li");', explain: '**Create** a brand-new `<li>`. It is inside the loop, so we get a **new** one every time.' },
    { code: 'li.textContent = food;', explain: '**Fill** it with the current food.' },
    { code: 'shopping.appendChild(li);', explain: '**Add** it as the last child of the `<ul>`. Now it appears on the page.' },
    { code: 'treat.classList.add("item", "treat");', explain: '`classList.add` can take several class names at once. The treat gets both looks.' },
    { code: 'treat.setAttribute("title", "Only if there are coins left!");', explain: '`setAttribute` sets any attribute. The `title` attribute makes a tooltip appear when you hover. `getAttribute("title")` reads it back.' },
    { code: 'shopping.append(treat);', explain: '`append` works just like `appendChild` here: the treat goes at the end.' },
    { code: 'count.textContent = shopping.children.length + " items";', explain: 'The list now has 5 children, so the counter says `5 items`. We counted the real elements instead of typing a number.' }
  ],
  mistakes: [
    {
      title: 'Forgetting to add the element to the page',
      wrong: `const note = document.createElement("p");
note.textContent = "Remember your PE kit!";
// (and nothing else)`,
      right: `const note = document.createElement("p");
note.textContent = "Remember your PE kit!";
document.body.appendChild(note);`,
      why: '`createElement` only makes the element **in memory**. Until you attach it to something on the page with `appendChild` or `append`, nobody can see it — the cookie is still in the kitchen.'
    },
    {
      title: 'Putting angle brackets in createElement',
      wrong: `const li = document.createElement("<li>");`,
      right: `const li = document.createElement("li");`,
      why: '`createElement` wants just the tag **name**. With angle brackets you get an error saying the tag name is not valid.'
    },
    {
      title: 'Creating one element outside the loop',
      wrong: `const li = document.createElement("li");
items.forEach(function (food) {
  li.textContent = food;
  list.appendChild(li);
});`,
      right: `items.forEach(function (food) {
  const li = document.createElement("li");
  li.textContent = food;
  list.appendChild(li);
});`,
      why: 'There is only **one** `<li>` in the wrong version. Each time round, it gets new text and is "added" again — but adding an element that is already on the page just **moves** it. You end up with one item showing the last food. Create a new element **inside** the loop.'
    },
    {
      title: 'Passing plain text to appendChild',
      wrong: `list.appendChild("🍞 Bread");`,
      right: `const li = document.createElement("li");
li.textContent = "🍞 Bread";
list.appendChild(li);`,
      why: '`appendChild` only accepts elements (nodes), not strings, so this throws a TypeError. Create an element, put the text inside it, then append the element.'
    }
  ],
  teacher: {
    overview: 'This lesson unlocks "data-driven pages": the array (or object) holds the data and JavaScript builds the elements. Drill the rhythm **create → fill → add** until it is automatic. The most common bug is forgetting the "add" step; the second is creating the element outside the loop.',
    script: [
      'Act it out with paper: one student "creates" a blank card (createElement), the other "fills" it (writes "Milk"), then they stick it onto a paper list on the wall (appendChild). Ask: "Before we stuck it on, could the class see it?" (No — it was in memory.)',
      'Say the chant: "Create, fill, add!" Use it every time a new element appears in code.',
      'Open the example. Comment out `shopping.appendChild(li);` and run: the list is empty. Ask why. Put it back.',
      'Ask them to add two more foods to the array and run again — no other code changes needed. Say: "Change the data, and the page follows."',
      'Show the "outside the loop" mistake and let them predict what appears (only Cheese). Trace it with one paper card being moved.',
      'Show `setAttribute` with the tooltip, then let them create an `<input>` and set its `placeholder` with `setAttribute`.',
      'Let them build a list of their favourite games or snacks from their own array.',
      'Practice questions and quiz. Finish with: "What are the three steps, and which step makes it appear?" (Create, fill, add — add makes it appear.)'
    ],
    questionsToAsk: [
      'After `createElement`, can you see the new element? (No, it is only in memory until it is added.)',
      'What do you pass to `createElement`? (The tag name as a string, without angle brackets.)',
      'Where does `appendChild` put the new element? (At the end, as the last child.)',
      'Why must `createElement` go inside the loop? (To make a new element for every item; one element can only be in one place.)'
    ],
    watchFor: [
      'Forgetting `appendChild`.',
      'Writing `"<li>"` instead of `"li"`.',
      'Creating the element once outside the loop.',
      'Appending to a parent that does not exist (`null`) because of a typo in the id.'
    ],
    explorerTips: 'Create **one** element at a time by hand (no loop) several times before introducing `forEach`. Keep the paper "create, fill, add" cards on the table. Celebrate each new element appearing.',
    challengerTips: 'Introduce `prepend` and `append` with several arguments, and nested building (a card `div` containing an `h3` and a `p`). The challenge combines a `for` loop, `if`/`else`, `classList` and `setAttribute` to build a star rating.'
  },
  explorer: {
    analogy: 'Think about adding a new **sticker** to your sticker book:\n1. **Create** — take a blank sticker out of the pack (`createElement`).\n2. **Fill** — draw on it and write a word (`textContent`, `classList`).\n3. **Add** — peel it and press it onto the page of the book (`appendChild`).\n\nA sticker still in the pack is not in your book yet! And if you want three stickers in the book, you need three stickers — not one sticker that you keep peeling off and moving.'
  },
  challenger: {
    deeper: '**More ways to add:** `parent.prepend(el)` adds to the **start** instead of the end. `append` can add several things in one call: `parent.append(a, b, c)`.\n\n**Building nested elements:** create the inner elements, add them to the outer element, then add the outer element to the page. For example: create a `div` card, create an `h3` and a `p`, append both to the card, then append the card to the page.\n\n**Moving elements:** an element can only be in one place in the tree. If you `appendChild` an element that is already on the page, it is **moved**, not copied.\n\n**Why not just use innerHTML?** You can build HTML as a string, but `createElement` + `textContent` is safer for user text and gives you the element object straight away, ready for classes and (soon) event listeners.\n\nTry this on the shopping list page from the example:',
    code: `const shopping = document.getElementById("shopping");

const apples = document.createElement("li");
apples.textContent = "🍎 Apples";
const pears = document.createElement("li");
pears.textContent = "🍐 Pears";
shopping.append(apples, pears);

const eggs = document.createElement("li");
eggs.textContent = "🥚 Eggs";
shopping.prepend(eggs);

console.log(shopping.children.length);
console.log(shopping.firstElementChild.textContent);
console.log(shopping.lastElementChild.textContent);`,
    output: `3
🥚 Eggs
🍐 Pears`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line creates a brand-new paragraph element?',
      options: ['`document.createElement("<p>");`', '`document.getElementById("p");`', '`document.createElement("p");`', '`document.newElement("p");`'],
      answer: 2,
      hints: ['The method name says exactly what it does.', 'The tag name goes in without angle brackets.'],
      solution: '`document.createElement("p");` makes a new `<p>` element. Angle brackets are not allowed, and `getElementById` only finds elements that already exist.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: as soon as you call `document.createElement("li")`, the new `<li>` appears on the page.',
      answer: false,
      hints: ['Remember the cookie still in the kitchen.'],
      solution: '**False.** It only exists in memory. It appears when you add it to a parent on the page with `appendChild` or `append`.'
    },
    {
      id: 'p3', type: 'predict', dom: true,
      q: 'The page has `<ul id="pets"><li>🐱 Cat</li></ul>`. What does this print?',
      html: `<ul id="pets"><li>🐱 Cat</li></ul>`,
      code: `const pets = document.getElementById("pets");
const li = document.createElement("li");
li.textContent = "🐹 Hamster";
console.log(pets.children.length);

pets.appendChild(li);
console.log(pets.children.length);
console.log(pets.children[1].textContent);`,
      answer: '1\n2\n🐹 Hamster',
      hints: ['When the first `console.log` runs, has the hamster been added yet?', '`appendChild` puts the new item at the end — index 1.'],
      solution: 'Before `appendChild`, the list has only the cat: **1**. After adding, it has **2** children, and the new one is last, at index 1: **🐹 Hamster**.'
    },
    {
      id: 'p4', type: 'fill', dom: true,
      q: 'Fill in the blanks to create a paragraph and add it to the inbox.',
      html: `<div id="inbox"></div>`,
      code: `const p = document.___("p");
p.textContent = "New message from Priya! 📩";
document.getElementById("inbox").___(p);
console.log(document.getElementById("inbox").children.length);`,
      blanks: [['createElement'], ['appendChild', 'append']],
      output: '1',
      hints: ['Step 1 is "create". Step 3 is "add" — which method adds a child at the end?'],
      solution: '`document.createElement("p")` makes the paragraph, and `appendChild(p)` (or `append(p)`) adds it to the inbox, which now has **1** child.'
    },
    {
      id: 'p5', type: 'error', dom: true,
      q: 'Leo wants three list items, but only **one** appears, and it says `🍊 Orange`. What is the bug?',
      html: `<ul id="fruit"></ul>`,
      code: `const fruits = ["🍎 Apple", "🍐 Pear", "🍊 Orange"];
const list = document.getElementById("fruit");
const li = document.createElement("li");

fruits.forEach(function (fruit) {
  li.textContent = fruit;
  list.appendChild(li);
});`,
      options: [
        '`forEach` only runs once.',
        'He created only one `<li>` (outside the loop), so it is just moved and renamed each time.',
        'He should use `innerHTML` instead of `textContent`.',
        '`appendChild` can only be used once per list.'
      ],
      answer: 1,
      solutionCode: `const fruits = ["🍎 Apple", "🍐 Pear", "🍊 Orange"];
const list = document.getElementById("fruit");

fruits.forEach(function (fruit) {
  const li = document.createElement("li");
  li.textContent = fruit;
  list.appendChild(li);
});
console.log(list.children.length);`,
      output: '3',
      hints: ['How many times is `createElement` called?', 'What happens when you append an element that is already in the list?'],
      solution: '`createElement` runs only once, so there is only one `<li>`. Each time round the loop it gets new text and is appended again — which just moves it. Moving `createElement` **inside** the loop makes a new item for every fruit: **3** children.'
    },
    {
      id: 'p6', type: 'code', dom: true,
      q: 'Build the team list. For each name in the `players` array, create an `<li>` with that name as its text and the class `player`, and add it to the `<ul>` with id `team`.',
      html: `<h2>⚽ Our Team</h2>
<ul id="team"></ul>`,
      starter: 'const players = ["Kofi", "Mei", "Leo"];\nconst team = document.getElementById("team");\n\n// For each player: create, fill, add\n',
      solutionCode: `const players = ["Kofi", "Mei", "Leo"];
const team = document.getElementById("team");

players.forEach(function (name) {
  const li = document.createElement("li");
  li.textContent = name;
  li.classList.add("player");
  team.appendChild(li);
});`,
      check: {
        tests: 'document.querySelectorAll("#team .player").forEach(function (li) { console.log(li.textContent); });',
        output: 'Kofi\nMei\nLeo'
      },
      hints: ['Use `players.forEach(function (name) { ... });`.', 'Inside: `createElement("li")`, set `textContent`, `classList.add("player")`, then `team.appendChild(...)`.'],
      solution: 'Inside `forEach`, each name gets its own new `<li>`: create it, set its text and class, and append it to the team list. The page shows Kofi, Mei and Leo in order.'
    },
    {
      id: 'p7', type: 'code', dom: true,
      q: 'Create a new `<button>` with the text `Click me!`, the id `magic-btn` and the class `btn`, and add it inside the element with id `controls`.',
      html: `<div id="controls">
  <p>Controls:</p>
</div>`,
      css: `.btn { background: #6a4cff; color: white; border: none; padding: 8px 14px; border-radius: 8px; }`,
      starter: '// Create, fill (text, id, class), add\n',
      solutionCode: `const button = document.createElement("button");
button.textContent = "Click me!";
button.id = "magic-btn";
button.classList.add("btn");
document.getElementById("controls").appendChild(button);`,
      check: {
        tests: 'console.log(document.getElementById("magic-btn").textContent);\nconsole.log(document.getElementById("magic-btn").className);\nconsole.log(document.getElementById("magic-btn").parentElement.id);',
        output: 'Click me!\nbtn\ncontrols'
      },
      hints: ['Create with `document.createElement("button")`.', 'Set `.id` directly, and use `classList.add` for the class.', 'Finally append it to `document.getElementById("controls")`.'],
      solution: 'Create the button, set its `textContent`, `id` and class, then append it to the controls box. (It cannot do anything when clicked yet — that is coming in Lesson 8.9!)'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which method adds an element to the **end** of a parent so it appears on the page?',
      options: ['`appendChild`', '`createElement`', '`getElementById`', '`textContent`'],
      answer: 0,
      hints: ['To "append" means to add on at the end.'],
      solution: '`appendChild` adds the element as the parent\'s last child. `createElement` only makes it; it does not add it.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer', dom: true,
      q: 'Create a new `<h2>` element with the text `🎉 Party time!` and add it to `document.body`.',
      html: `<p>Welcome to the party page.</p>`,
      starter: '// 1. Create\n\n// 2. Fill\n\n// 3. Add\n',
      solutionCode: `const heading = document.createElement("h2");
heading.textContent = "🎉 Party time!";
document.body.appendChild(heading);`,
      check: {
        tests: 'console.log(document.querySelector("h2").textContent);',
        output: '🎉 Party time!'
      },
      hints: ['`document.createElement("h2")`', 'Then set its `textContent` and use `document.body.appendChild(...)`.'],
      solution: 'Create the `<h2>`, set its text, and append it to `document.body`. Create, fill, add!'
    },
    {
      id: 'p10', type: 'code', track: 'challenger', dom: true,
      q: '**Toy shop cards.** For each toy object in the array, build a card and add it to `#shop`:\n- a `div` with the class `card`,\n- inside it an `h3` with the toy\'s `name`,\n- and a `p` with the price followed by ` coins` (for example `12 coins`).',
      html: `<h2>🧸 Toy Shop</h2>
<div id="shop"></div>`,
      css: `.card { display: inline-block; border: 2px solid #ffb703; border-radius: 12px; padding: 8px 12px; margin: 4px; }`,
      starter: 'const toys = [\n  { name: "Kite", price: 12 },\n  { name: "Yo-yo", price: 3 },\n  { name: "Robot", price: 25 }\n];\nconst shop = document.getElementById("shop");\n\n// For each toy, build a card with an h3 and a p inside\n',
      solutionCode: `const toys = [
  { name: "Kite", price: 12 },
  { name: "Yo-yo", price: 3 },
  { name: "Robot", price: 25 }
];
const shop = document.getElementById("shop");

toys.forEach(function (toy) {
  const card = document.createElement("div");
  card.classList.add("card");

  const title = document.createElement("h3");
  title.textContent = toy.name;

  const price = document.createElement("p");
  price.textContent = toy.price + " coins";

  card.append(title, price);
  shop.appendChild(card);
});`,
      check: {
        tests: 'console.log(document.querySelectorAll("#shop .card").length);\ndocument.querySelectorAll(".card").forEach(function (card) { console.log(card.querySelector("h3").textContent + ": " + card.querySelector("p").textContent); });',
        output: '3\nKite: 12 coins\nYo-yo: 3 coins\nRobot: 25 coins'
      },
      hints: ['Inside the loop you need **three** `createElement` calls: a `div`, an `h3` and a `p`.', 'Use `toy.name` and `toy.price + " coins"` for the text.', 'Add the `h3` and `p` to the card first, then add the card to the shop.'],
      solution: 'Each toy gets its own card. The inner elements are created and filled, appended to the card (here with `append`, which takes both at once), and then the finished card is appended to `#shop`. Building from objects like this is exactly how online shops show their products.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger', dom: true,
      q: 'The page has `<ul id="a"><li id="x">X</li></ul><ul id="b"></ul>`. What does this print?',
      html: `<ul id="a"><li id="x">X</li></ul><ul id="b"></ul>`,
      code: `const x = document.getElementById("x");
document.getElementById("b").appendChild(x);
console.log(document.getElementById("a").children.length);
console.log(document.getElementById("b").children.length);`,
      options: ['1\n1', '0\n1', '1\n0', '0\n0'],
      answer: 1,
      hints: ['Can one element be in two places at once?'],
      solution: 'Appending an element that is already on the page **moves** it. The `<li>` leaves list `a` (now **0** children) and joins list `b` (now **1** child).'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Star rating.** Write a function `showStars(rating)` that adds **five** `<span>` elements to `#stars`:\n- the first `rating` spans show `⭐` and have the class `full`;\n- the rest show `☆` and have the class `empty`.\n\nAlso use `setAttribute` to give `#stars` a `title` attribute such as `3 out of 5`.\n\nWrite the function only — the checker will call `showStars(3)`.',
    html: `<p>Rate this film: <span id="stars"></span></p>`,
    css: `#stars span { font-size: 24px; }
.empty { color: #999999; }`,
    starter: 'function showStars(rating) {\n  const stars = document.getElementById("stars");\n\n  // Loop 5 times: create a span each time\n  // If this star is within the rating: ⭐ and class "full"\n  // Otherwise: ☆ and class "empty"\n\n  // Set the title attribute\n}\n',
    solutionCode: `function showStars(rating) {
  const stars = document.getElementById("stars");

  for (let i = 1; i <= 5; i++) {
    const star = document.createElement("span");
    if (i <= rating) {
      star.textContent = "⭐";
      star.classList.add("full");
    } else {
      star.textContent = "☆";
      star.classList.add("empty");
    }
    stars.appendChild(star);
  }

  stars.setAttribute("title", rating + " out of 5");
}`,
    check: {
      tests: 'showStars(3);\nconsole.log(document.querySelectorAll("#stars span").length);\nconsole.log(document.querySelectorAll("#stars .full").length);\nconsole.log(document.getElementById("stars").textContent);\nconsole.log(document.getElementById("stars").getAttribute("title"));',
      output: '5\n3\n⭐⭐⭐☆☆\n3 out of 5'
    },
    hints: [
      'A `for` loop from 1 to 5 (`i <= 5`) makes counting stars easy.',
      'Inside the loop: create a `span`, then use `if (i <= rating)` to decide which emoji and class it gets, then append it.',
      'After the loop: `stars.setAttribute("title", rating + " out of 5");`'
    ],
    solution: 'The loop runs five times and creates a **new** span each time. When `i` is 1, 2 or 3 (up to the rating) the star is full; for 4 and 5 it is empty. Each span is appended, so the text of `#stars` reads `⭐⭐⭐☆☆`. Finally `setAttribute` adds a `title` tooltip saying **3 out of 5**.'
  },
  quiz: [
    {
      q: 'What are the three steps for putting a new element on the page?',
      options: ['Find, change, delete', 'Create, fill, add', 'Add, create, fill', 'Write, save, refresh'],
      answer: 1,
      hint: 'Think of baking, decorating and serving a cookie.',
      explain: 'Create it with `createElement`, fill it with text/classes/attributes, then add it with `appendChild` or `append`.'
    },
    {
      q: 'Straight after `const li = document.createElement("li");`, where is the new `<li>`?',
      options: ['At the top of the page', 'At the bottom of the page', 'In memory only — not on the page yet', 'Inside the first list on the page'],
      answer: 2,
      hint: 'You have not added it anywhere yet.',
      explain: 'It exists only in memory until you add it to a parent on the page.'
    },
    {
      q: 'Where does `list.appendChild(item)` put `item`?',
      options: ['At the end of the list, as the last child', 'At the start of the list', 'Instead of the whole list', 'In a random place'],
      answer: 0,
      hint: '"Append" means add on at the end.',
      explain: '`appendChild` adds the item as the last child of `list`.'
    },
    {
      q: 'Which line sets the `placeholder` attribute of a new input?',
      options: ['`input.placeholder("Your name");`', '`input.classList.add("Your name");`', '`input.textContent = "Your name";`', '`input.setAttribute("placeholder", "Your name");`'],
      answer: 3,
      hint: 'There is a method for setting any attribute: name first, then value.',
      explain: '`setAttribute(name, value)` sets any attribute on an element.'
    },
    {
      q: 'The `<ul id="list">` starts empty. What does this print?',
      code: 'const list = document.getElementById("list");\n["a", "b", "c"].forEach(function (letter) {\n  const li = document.createElement("li");\n  li.textContent = letter;\n  list.appendChild(li);\n});\nconsole.log(list.children.length);',
      options: ['0', '1', '3', 'c'],
      answer: 2,
      hint: 'A new `li` is created each time round the loop.',
      explain: 'Three new `<li>` elements are created and appended, so the list has 3 children.'
    }
  ],
  flashcards: [
    { front: 'How do you make a new `<p>` element?', back: '`const p = document.createElement("p");` — no angle brackets.' },
    { front: 'The three steps for a new element?', back: 'Create (`createElement`), fill (`textContent`, `classList`, `setAttribute`), add (`appendChild` / `append`).' },
    { front: 'Is a new element visible straight after createElement?', back: 'No — it is only in memory until you add it to a parent on the page.' },
    { front: 'Why create the element inside the loop?', back: 'You need a new element for every item. Appending the same element again only moves it.' }
  ],
  summary: [
    '`document.createElement("tag")` makes a new element in memory.',
    'Fill it with `textContent`, `classList.add`, `.id` and `setAttribute(name, value)`.',
    '`parent.appendChild(el)` or `parent.append(el)` adds it to the end of a parent, and only then does it appear.',
    'Use `forEach` to build a list from an array: create, fill and add **inside** the loop.',
    'One element can only be in one place — appending it again moves it.'
  ]
});
