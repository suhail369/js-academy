JSA.lesson({
  id: 'l8-2',
  title: 'Understanding HTML Elements',
  objectives: [
    'Point to the opening tag, content and closing tag of an HTML element.',
    'Add attributes to an element and explain the difference between `id` and `class`.',
    'Nest elements inside each other correctly and see how nesting makes parents and children in the DOM.',
    'Recognise common elements: `h1`, `p`, `button`, `input`, `div`, `span`, `ul`/`li` and `img`.'
  ],
  explanation: [
    'Before JavaScript can change a page, you need to be able to **read** the HTML it is changing. HTML is built from **elements** — the building blocks of every web page.',
    'Most elements have three parts: an **opening tag** like `<p>`, some **content** (the text or other elements inside), and a **closing tag** like `</p>`. The closing tag looks the same as the opening tag but with a **slash** `/` after the `<`. Together they make one element: `<p>Hello!</p>`.',
    'A few elements have no content, so they have **no closing tag**. These are called **empty elements**. The two you will meet most are `<input>` (a box the user can type in) and `<img>` (a picture).',
    '**Attributes** give an element extra information. They live **inside the opening tag** and look like `name="value"`. For example, `<input type="text" placeholder="Your name">` has two attributes: `type` says what kind of box it is, and `placeholder` is the grey hint text inside it.',
    'Two attributes are super important for JavaScript:\n- **`id`** gives an element a **unique** name. Only **one** element on the page may have a particular id, like `id="score"`.\n- **`class`** gives an element a **group** name. **Many** elements can share the same class, like `class="card"`, and one element can have several classes separated by spaces: `class="card shiny"`.',
    'Elements can sit **inside** other elements. This is called **nesting**. Always close the inner element **before** the outer one — like boxes inside boxes. Nesting is exactly what makes the family tree in the DOM: the outer element is the **parent**, the elements inside it are its **children**.',
    'Common elements you will use in this level:\n- `<h1>` to `<h6>` — headings (`h1` is the biggest).\n- `<p>` — a paragraph of text.\n- `<button>` — something to click.\n- `<input>` — a box to type in.\n- `<div>` — a box that groups things together (starts on a new line).\n- `<span>` — a small wrapper around a few words *inside* a line.\n- `<ul>` and `<li>` — a bullet list and its list items.\n- `<img>` — a picture, with an `alt` attribute describing it, such as `alt="🐉 a green dragon"`.',
    'Here is the link to JavaScript: when the browser builds the DOM, each element\'s attributes become **properties** on its object. The `id` attribute becomes `element.id`. The `class` attribute becomes `element.className` (JavaScript cannot use the word `class` here, because `class` already means something else in the language).'
  ],
  keyTerms: [
    { term: 'element', meaning: 'One building block of a web page, usually an opening tag, some content and a closing tag, like `<p>Hi</p>`.' },
    { term: 'tag', meaning: 'The word in angle brackets that starts or ends an element, like `<h1>` or `</h1>`.' },
    { term: 'attribute', meaning: 'Extra information written inside an opening tag as `name="value"`, like `id="score"`.' },
    { term: 'id', meaning: 'An attribute that gives one element a unique name. No two elements on a page should share an id.' },
    { term: 'class', meaning: 'An attribute that gives an element a group name. Many elements can share a class.' },
    { term: 'nesting', meaning: 'Putting elements inside other elements. The outer one becomes the parent, the inner ones its children.' },
    { term: 'empty element', meaning: 'An element with no content and no closing tag, such as `<input>` or `<img>`.' }
  ],
  realLife: {
    emoji: '🏕️',
    title: 'Name badges at a sports camp',
    text: 'At a sports camp, every child gets a badge. Your **camper number** is printed on it — only **you** have number 042. That is like an **id**: unique. Your badge also shows your **team colour**, say Red Team — lots of campers share that. That is like a **class**: a group name. If the coach shouts "Number 042!", exactly one person runs over. If the coach shouts "Red Team!", a whole group comes. JavaScript uses ids and classes in just the same way to find the elements it wants.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Anatomy of one element: `<p class="info">Hello!</p>`',
      headers: ['Part', 'In the example', 'Its job'],
      rows: [
        ['Opening tag', '`<p class="info">`', 'Starts the element'],
        ['Attribute', '`class="info"`', 'Extra information, written inside the opening tag'],
        ['Content', '`Hello!`', 'What goes inside — text or more elements'],
        ['Closing tag', '`</p>`', 'Ends the element (notice the slash)']
      ]
    },
    {
      type: 'compare',
      caption: '`id` versus `class`',
      columns: [
        { title: 'id', emoji: '🔑', points: ['A unique name', 'Only ONE element per page', 'Like a camper number', 'Example: `id="score"`'] },
        { title: 'class', emoji: '👥', points: ['A group name', 'MANY elements can share it', 'Like a team colour', 'One element can have several: `class="card shiny"`'] }
      ]
    },
    {
      type: 'cards',
      caption: 'Common elements you will use with JavaScript',
      items: [
        { emoji: '📰', title: 'h1 … h6', text: 'Headings, from biggest (`h1`) to smallest (`h6`).' },
        { emoji: '📝', title: 'p', text: 'A paragraph of text.' },
        { emoji: '🔘', title: 'button', text: 'Something the user can click.' },
        { emoji: '⌨️', title: 'input', text: 'A box the user can type into. Empty element — no closing tag.' },
        { emoji: '📦', title: 'div', text: 'A box for grouping elements. Starts on a new line.' },
        { emoji: '🖍️', title: 'span', text: 'Wraps a few words inside a line, without starting a new line.' },
        { emoji: '📋', title: 'ul and li', text: 'A bullet list (`ul`) and the items in it (`li`).' },
        { emoji: '🖼️', title: 'img', text: 'A picture. The `alt` attribute describes it in words. Empty element.' }
      ]
    }
  ],
  syntax: {
    code: '<tag attribute="value">content</tag>\n\n<h1 id="title">Hello</h1>               <!-- id: one unique element -->\n<p class="note">Hi</p>                 <!-- class: a group name -->\n<p class="note big">Hey</p>            <!-- two classes -->\n<input type="text" placeholder="Name"> <!-- empty element -->',
    notes: [
      'Attributes always go **inside the opening tag**, written as `name="value"` with the value in quotes.',
      'The closing tag has a **slash**: `</p>`. Empty elements such as `<input>` and `<img>` have no closing tag.',
      'Close nested elements in reverse order: the **last one opened is the first one closed**.',
      'In JavaScript, the `id` attribute becomes `element.id` and the `class` attribute becomes `element.className`.'
    ]
  },
  example: {
    title: 'A game character badge',
    html: `<div id="badge" class="card">
  <span class="avatar">🐉</span>
  <h2 class="name">Captain Kofi</h2>
  <p>Level <span class="level">7</span> dragon tamer</p>
  <input type="text" placeholder="Give Kofi a nickname">
  <button class="btn">Cheer!</button>
</div>`,
    css: `body { font-family: sans-serif; background: #f4f1ff; padding: 16px; }
.card { background: white; border: 3px solid #7c5cff; border-radius: 16px; padding: 16px; width: 240px; text-align: center; }
.avatar { font-size: 48px; }
.name { margin: 8px 0; color: #4b2fd6; }
.level { background: #ffd166; padding: 2px 8px; border-radius: 8px; font-weight: bold; }
.btn { background: #7c5cff; color: white; border: none; padding: 8px 16px; border-radius: 8px; font-size: 16px; }`,
    code: `// The badge is the first element inside <body>
const badge = document.body.firstElementChild;

console.log(badge.nodeName);
console.log(badge.id);
console.log(badge.className);

// Nesting: how many children does the badge have?
console.log(badge.children.length);
console.log(badge.firstElementChild.className);`,
    output: `The preview shows a purple-bordered badge with a dragon emoji, the name "Captain Kofi", the line "Level 7 dragon tamer" (with the 7 highlighted in yellow), a typing box with grey hint text and a "Cheer!" button. The console shows:
DIV
badge
card
5
avatar`,
    dom: true
  },
  lineByLine: [
    { code: '<div id="badge" class="card">', explain: 'The HTML: a `<div>` with two attributes. `id="badge"` is its unique name; `class="card"` is its group name, used by the CSS to give it a border.' },
    { code: 'const badge = document.body.firstElementChild;', explain: 'We walk the family tree from Lesson 8.1: start at `document`, go to `body`, and take its **first child element** — the badge `<div>`. We store it in a `const` so we can use it easily. (Next lesson you will learn a much quicker way to grab elements.)' },
    { code: 'console.log(badge.nodeName);', explain: 'Prints the tag name in capitals: `DIV`.' },
    { code: 'console.log(badge.id);', explain: 'The `id` attribute became the `id` property. Prints `badge`.' },
    { code: 'console.log(badge.className);', explain: 'The `class` attribute became the `className` property. Prints `card`.' },
    { code: 'console.log(badge.children.length);', explain: '`children` holds the elements nested **directly** inside the badge: `span`, `h2`, `p`, `input` and `button`. That is 5. The `span` inside the `p` does not count — it is a grandchild!' },
    { code: 'console.log(badge.firstElementChild.className);', explain: 'The badge\'s first child is the emoji `<span>`, whose class is `avatar`.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the slash in the closing tag',
      wrong: `<p>Goal scored!<p>`,
      right: `<p>Goal scored!</p>`,
      why: 'Without the slash, the browser thinks you have opened a **second** paragraph instead of closing the first. The page may still look OK, but the DOM tree will not be what you expect. Closing tags always have `/` after the `<`.'
    },
    {
      title: 'Closing nested elements in the wrong order',
      wrong: `<p>Hello <span class="name">Mei</p></span>`,
      right: `<p>Hello <span class="name">Mei</span></p>`,
      why: 'The `<span>` was opened **inside** the `<p>`, so it must be closed first. Think of boxes: you close the small inner box before you close the big outer one.'
    },
    {
      title: 'Giving two elements the same id',
      wrong: `<p id="score">10</p>
<p id="score">25</p>`,
      right: `<p id="score-red">10</p>
<p id="score-blue">25</p>`,
      why: 'An id must be **unique** — only one element per page. If two share an id, JavaScript will only ever find the first one. If you want a group name for several elements, use a `class` instead.'
    },
    {
      title: 'Using .class instead of .className in JavaScript',
      wrong: `console.log(badge.class);`,
      right: `console.log(badge.className);`,
      why: '`class` is a special word in JavaScript, so the property is called `className`. `badge.class` does not exist, so it prints `undefined`.'
    }
  ],
  teacher: {
    overview: 'This lesson is mostly about **reading HTML** confidently: tags, attributes, nesting, and the difference between `id` (unique) and `class` (group). These ideas are the "addresses" JavaScript will use to find elements in every lesson that follows, so it is worth getting them solid. The small bit of JavaScript shows that attributes become properties on DOM objects.',
    script: [
      'Write `<p class="info">Hello!</p>` on paper. Ask them to colour the opening tag, the attribute, the content and the closing tag in four different colours.',
      'Say: "An id is like your camper number — only you have it. A class is like your team colour — lots of people share it." Ask: "Can two players have the same shirt number on one team?" (No — like an id.)',
      'Play "Russian dolls": draw three boxes inside each other and label them `div`, `p`, `span`. Ask them to write the closing tags in the right order. Stress "last opened, first closed".',
      'Open the example. Point at each line of the badge HTML and ask what it will look like before running. Then run it and compare.',
      'Ask them to predict the number for `badge.children.length` before running. Many will say 6 (counting the inner `span`). Discuss why grandchildren do not count.',
      'Show: add `class="card"` to the `<h2>` as well and watch the purple border appear around it too. Say: "Same class, same style — classes are for groups."',
      'Let them design their own character badge: change the emoji, the name and the level, and add one more element of their choice.',
      'Finish with practice and the quiz. Ask each student to explain id vs class in one sentence.'
    ],
    questionsToAsk: [
      'Where do attributes go? (Inside the opening tag.)',
      'How many elements can share one id? (Only one — ids are unique.)',
      'Which elements have no closing tag? (Empty elements such as `<input>` and `<img>`.)',
      'What is the JavaScript property for the `class` attribute? (`className`.)'
    ],
    watchFor: [
      'Writing the attribute in the closing tag (`</p class="x">`).',
      'Thinking `children` includes grandchildren.',
      'Using the same id twice because "it looks fine" on screen.',
      'Forgetting the quotes around attribute values.'
    ],
    explorerTips: 'Use colour-coding on paper a lot: one colour per part of an element. Build the badge piece by piece in the playground, running after each new line of HTML. Keep the JavaScript part light — the HTML reading is the main goal.',
    challengerTips: 'Ask them to predict `children.length` for deeper nesting, and introduce indexing `children[1]` (it works like an array index). Discuss why `div` starts a new line but `span` does not (block vs inline). The challenge uses a `for` loop over `children`.'
  },
  explorer: {
    analogy: 'An element is like a **sandwich** 🥪:\n- The **opening tag** `<p>` is the top slice of bread.\n- The **content** is the filling.\n- The **closing tag** `</p>` is the bottom slice.\n\n**Attributes** are like the sticker on the sandwich bag: `id="leo-lunch"` (only Leo\'s sandwich has this) or `class="cheese"` (lots of sandwiches are cheese).\n\n**Nesting** is putting the sandwich inside a lunchbox: the lunchbox (`div`) is the parent, the sandwich is its child.'
  },
  challenger: {
    deeper: '**Block vs inline:** some elements, like `<div>`, `<p>` and `<h1>`, are *block* elements — they start on a new line and stretch across the page. Others, like `<span>` and `<button>`, are *inline* — they sit inside a line of text. That is why we use a `<span>` to highlight the level number in the middle of a sentence.\n\n**Attributes vs properties:** HTML attributes become properties on the DOM object, but the names do not always match. `class` becomes `className`, and the `for` attribute on a `<label>` becomes `htmlFor`, because `class` and `for` are special words in JavaScript.\n\n**Indexing children:** `element.children` works a bit like an array: `children.length` is how many there are, and `children[0]` is the first one. It is not a real array, though, so array methods such as `forEach` do not work on it — use a normal `for` loop instead.'
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which of these is the correct **closing** tag for a paragraph?',
      options: ['`<p>`', '`<p/>`', '`<\\p>`', '`</p>`'],
      answer: 3,
      hints: ['A closing tag has a slash in it.', 'The slash goes straight after the `<`.'],
      solution: '`</p>` closes a paragraph. The slash `/` comes right after the `<`. A backslash `\\` does not work.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'Which attribute should be **unique**, so that only one element on the page has that value?',
      options: ['`class`', '`id`', '`type`', '`placeholder`'],
      answer: 1,
      hints: ['Think about the camper number on the sports camp badge.'],
      solution: '`id` must be unique — like a camper number. A `class` is a group name that many elements can share.'
    },
    {
      id: 'p3', type: 'fill', verify: false,
      q: 'Fill in the blanks so the button gets the **unique name** `start-btn` and the **group name** `btn`.',
      code: `<button ___="start-btn" ___="btn">Start</button>`,
      blanks: [['id'], ['class']],
      hints: ['Which attribute is the unique name, and which is the group name?'],
      solution: '`<button id="start-btn" class="btn">Start</button>` — `id` is the unique name and `class` is the group name.'
    },
    {
      id: 'p4', type: 'error', dom: true,
      q: 'The page contains `<h2 class="title">Space Facts</h2>` as its first element. This code prints `undefined` instead of `title`. Why?',
      html: `<h2 class="title">Space Facts</h2>`,
      code: `const heading = document.body.firstElementChild;
console.log(heading.class);`,
      options: [
        'The heading has no class attribute.',
        '`firstElementChild` should be `firstChild`.',
        'In JavaScript, the class attribute is read with `className`, not `class`.',
        '`console.log` cannot print classes.'
      ],
      answer: 2,
      solutionCode: `const heading = document.body.firstElementChild;
console.log(heading.className);`,
      output: 'title',
      hints: ['The heading clearly does have a class. So is the property name right?', '`class` is a special word in JavaScript.'],
      solution: 'The `class` attribute becomes the **`className`** property, because `class` is a reserved word in JavaScript. `heading.class` does not exist, so it is `undefined`. The fix prints **title**.'
    },
    {
      id: 'p5', type: 'mcq',
      q: 'Which of these is an **empty element** — one with no closing tag?',
      options: ['`<input>`', '`<button>`', '`<div>`', '`<span>`'],
      answer: 0,
      hints: ['Which one never has any content inside it?'],
      solution: '`<input>` is an empty element: it has attributes (like `type` and `placeholder`) but no content and no closing tag. The others all wrap content.'
    },
    {
      id: 'p6', type: 'predict', dom: true,
      q: 'The page contains this HTML:\n`<div id="pet" class="card cute"><h3>Biscuit</h3><p>Loves naps</p></div>`\n\nWhat does the code print?',
      html: `<div id="pet" class="card cute"><h3>Biscuit</h3><p>Loves naps</p></div>`,
      code: `const pet = document.body.firstElementChild;
console.log(pet.id);
console.log(pet.className);
console.log(pet.children.length);`,
      options: ['pet\ncard\n2', 'pet\ncard cute\n2', 'card cute\npet\n2', 'pet\ncard cute\n3'],
      answer: 1,
      hints: ['`className` gives you the **whole** class attribute, spaces and all.', 'Count only the elements directly inside the `<div>`.'],
      solution: '`pet.id` is **pet**. `className` is the full attribute text **card cute** (two classes). The `<div>` has two children, `<h3>` and `<p>`, so `children.length` is **2**.'
    },
    {
      id: 'p7', type: 'code', dom: true,
      q: 'The page below has a snack card as its first element. Store it in a `const` called `card`, then print its `id` and then its `className`, each on its own line.',
      html: `<div id="snack" class="menu-item"><span>🍿</span> Popcorn</div>`,
      starter: '// Grab the first element inside body\n\n// Print its id\n\n// Print its className\n',
      solutionCode: `const card = document.body.firstElementChild;
console.log(card.id);
console.log(card.className);`,
      check: { output: 'snack\nmenu-item' },
      hints: ['Walk the tree: `document.body.firstElementChild`.', 'Remember: the class attribute is read with `.className`.'],
      solution: '`const card = document.body.firstElementChild;` grabs the `<div>`. Then `card.id` prints **snack** and `card.className` prints **menu-item**.'
    },
    {
      id: 'p8', type: 'tf', track: 'explorer',
      q: 'True or false: many elements on a page can share the same **class**.',
      answer: true,
      hints: ['Think of the team colour on the camp badges.'],
      solution: '**True.** A class is a group name, like a team colour. Lots of elements can share it — that is what makes classes useful for styling many things at once.'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'In `<h1>Goal!</h1>`, which part is the **content**?',
      options: ['`<h1>`', '`</h1>`', '`Goal!`', '`h1`'],
      answer: 2,
      hints: ['The content is the filling in the sandwich.'],
      solution: '`Goal!` is the content — the part between the opening tag `<h1>` and the closing tag `</h1>`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger', dom: true,
      q: 'The page contains:\n`<div id="menu"><h3>Lunch</h3><ul><li>Soup</li><li>Pasta</li><li>Salad</li></ul></div>`\n\nWhat does the code print? (`children[1]` means the child at index 1.)',
      html: `<div id="menu"><h3>Lunch</h3><ul><li>Soup</li><li>Pasta</li><li>Salad</li></ul></div>`,
      code: `const menu = document.body.firstElementChild;
console.log(menu.children.length);
console.log(menu.children[1].nodeName);
console.log(menu.children[1].children.length);`,
      answer: '2\nUL\n3',
      hints: ['The `<div>` has only two direct children. The `<li>` items are grandchildren.', 'Index 1 is the **second** child, just like arrays.'],
      solution: 'The `<div>` has two children (`h3` and `ul`), so the first line prints **2**. `children[1]` is the second child, the `<ul>`, so its name is **UL**. The `<ul>` has three `<li>` children, so the last line prints **3**.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'You are building a page for a football tournament with eight team cards and one big "Kick off!" button. Which elements would you give an **id**, and which would you give a **class**? Explain why.',
      hints: ['Which thing is one of a kind? Which things come in a group?'],
      solution: 'The **"Kick off!" button** should get an **id** (for example `id="kickoff-btn"`), because there is only one of it and JavaScript needs to find exactly that element. The **eight team cards** should share a **class** (for example `class="team-card"`), because they are a group that should all look and behave the same. Ids are for one-of-a-kind elements; classes are for groups.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Element inspector.** The first element in the page is a hero card. Write code that prints:\n1. the card\'s `nodeName`\n2. the card\'s `id`\n3. then the `nodeName` of **every child** of the card, one per line, using a `for` loop over `card.children`.\n\n(Tip: `children` is not a real array, so use a normal `for` loop with `children.length` and `children[i]`.)',
    html: `<section id="hero" class="card">
  <h2>Zara the Brave</h2>
  <p>Health: 100</p>
  <button>Attack</button>
</section>`,
    starter: 'const card = document.body.firstElementChild;\n\n// Print the nodeName and id of the card\n\n// Loop through card.children and print each nodeName\n',
    solutionCode: `const card = document.body.firstElementChild;

console.log(card.nodeName);
console.log(card.id);

for (let i = 0; i < card.children.length; i++) {
  console.log(card.children[i].nodeName);
}`,
    check: { output: 'SECTION\nhero\nH2\nP\nBUTTON' },
    hints: [
      'The first two lines are just `console.log(card.nodeName);` and `console.log(card.id);`.',
      'Write a `for` loop that starts at `0` and keeps going while `i < card.children.length`.',
      'Inside the loop, `card.children[i]` is the current child — print its `nodeName`.'
    ],
    solution: 'The card is a `<section>`, so it prints **SECTION** and then its id **hero**. The `for` loop visits `children[0]`, `children[1]` and `children[2]` — the `h2`, `p` and `button` — printing **H2**, **P** and **BUTTON**. We use a plain `for` loop because `children` is a collection, not a real array.'
  },
  quiz: [
    {
      q: 'Which line is written correctly?',
      options: ['`<h1>Welcome<h1>`', '`<h1>Welcome</h1>`', '`</h1>Welcome<h1>`', '`<h1>Welcome<\\h1>`'],
      answer: 1,
      hint: 'Opening tag first, closing tag (with a forward slash) last.',
      explain: '`<h1>Welcome</h1>` has the opening tag first and the closing tag, with its forward slash, at the end.'
    },
    {
      q: 'What is the main difference between `id` and `class`?',
      options: ['An id is unique; a class can be shared by many elements', 'A class is unique; an id can be shared', 'They are exactly the same', 'Only buttons can have an id'],
      answer: 0,
      hint: 'Camper number versus team colour.',
      explain: 'An id names exactly **one** element. A class is a group name that many elements can share.'
    },
    {
      q: 'Which element is a box the user can **type** into?',
      options: ['`<span>`', '`<button>`', '`<li>`', '`<input>`'],
      answer: 3,
      hint: 'Its name is about putting information *in*.',
      explain: '`<input>` creates a typing box. It is an empty element, so it has no closing tag.'
    },
    {
      q: 'What is wrong with this HTML?',
      code: '<p>I love <span>pizza</p></span>',
      options: ['Nothing is wrong', '`span` is not a real element', 'The `span` must be closed before the `p`', 'You cannot put text in a `p`'],
      answer: 2,
      hint: 'Last opened, first closed.',
      explain: 'The `<span>` was opened inside the `<p>`, so it must be closed first: `<p>I love <span>pizza</span></p>`.'
    },
    {
      q: 'In JavaScript, which property holds the value of an element\'s `class` attribute?',
      options: ['`element.class`', '`element.classes`', '`element.className`', '`element.group`'],
      answer: 2,
      hint: '`class` is a special word in JavaScript, so the property has a longer name.',
      explain: 'The `class` attribute becomes the `className` property.'
    }
  ],
  flashcards: [
    { front: 'What are the three parts of most elements?', back: 'Opening tag, content, closing tag — e.g. `<p>Hi</p>`.' },
    { front: 'Where do attributes go?', back: 'Inside the opening tag, written as `name="value"`.' },
    { front: 'id or class: which one must be unique?', back: '`id`. A class can be shared by many elements.' },
    { front: 'Name two empty elements.', back: '`<input>` and `<img>` — no content, no closing tag.' },
    { front: 'What is the JavaScript property for the class attribute?', back: '`className`' }
  ],
  summary: [
    'An element usually has an **opening tag**, **content** and a **closing tag** with a slash: `<p>Hi</p>`.',
    '**Attributes** go inside the opening tag as `name="value"`.',
    '**`id`** is a unique name for one element; **`class`** is a group name many elements can share.',
    '**Nesting** puts elements inside each other — close the inner one first. Nesting creates parents and children in the DOM.',
    'Attributes become properties in JavaScript: `element.id` and `element.className`.'
  ]
});
