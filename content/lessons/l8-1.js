JSA.lesson({
  id: 'l8-1',
  title: 'What is the DOM?',
  objectives: [
    'Explain that the browser turns HTML into a tree of objects called the DOM.',
    'Describe the page tree using family words: parent, child and sibling.',
    'Know that `document` is the starting point for every piece of DOM code.',
    'Read and change a document property, such as `document.title`, and print it with `console.log()`.'
  ],
  explanation: [
    'Up to now, all your JavaScript has lived in the console. From this level on, your code will **change real web pages** — headings, buttons, colours and lists. To do that, you first need to know how the browser "sees" a page.',
    'When the browser loads a page, it reads the HTML from top to bottom. It does **not** just keep the text. It builds a **model** of the page in its memory, with one JavaScript **object** for every piece of the page. This model is called the **DOM**, which stands for **Document Object Model**.',
    'Break the name into three parts:\n- **Document** — the web page.\n- **Object** — every piece of the page becomes a JavaScript object, with properties, just like the objects you built in Level 7.\n- **Model** — a live copy of the page that JavaScript can look at and change.',
    'The DOM is shaped like an upside-down **family tree**. At the very top is `document`. Under it is the `<html>` element, which has two children: `<head>` and `<body>`. Inside `<body>` are the headings, paragraphs and lists you can see on the screen.',
    'We use family words to describe the tree. An element inside another element is its **child**. The element it sits inside is its **parent**. Elements that share the same parent are **siblings**. Every item in the tree is called a **node**, and the nodes made from HTML tags (like `<h1>` or `<p>`) are called **elements**.',
    'Here is the exciting part: when JavaScript changes the DOM, the browser **redraws the page straight away**. The HTML file itself never changes — only the live model in memory. If you refresh the page, the browser builds a fresh DOM from the HTML again.',
    'Every piece of DOM code starts with the `document` object. The browser gives it to you for free. Because it is an object, you use **dot notation** to reach its properties, just like `pet.name` in Level 7: `document.title` is the page title and `document.body` is the `<body>` element.'
  ],
  keyTerms: [
    { term: 'DOM', meaning: 'Document Object Model — the tree of objects the browser builds from the HTML so JavaScript can read and change the page.' },
    { term: 'document', meaning: 'The object at the very top of the DOM tree. All DOM code starts from it, for example `document.title`.' },
    { term: 'node', meaning: 'Any single item in the DOM tree — an element, or even a piece of text.' },
    { term: 'element', meaning: 'A node made from an HTML tag, such as `<h1>`, `<p>` or `<button>`.' },
    { term: 'parent / child', meaning: 'An element that contains another is its parent. The element inside is its child.' },
    { term: 'sibling', meaning: 'Elements that share the same parent, like two `<li>` items in the same list.' }
  ],
  realLife: {
    emoji: '🧱',
    title: 'A LEGO model and its instruction booklet',
    text: 'The **HTML file** is like a LEGO instruction booklet. The browser follows the booklet and builds the **model** on the table — that model is the **DOM**. JavaScript is your hands: it can pull off a brick, swap a colour or add a new piece to the model, and everyone sees the change straight away. But the booklet itself is not rewritten. Knock the model down (refresh the page) and the browser rebuilds it exactly as the booklet says.'
  },
  visual: [
    {
      type: 'tree',
      caption: 'The DOM tree for the Space Club page. `document` is at the top; every tag becomes a node.',
      root: {
        label: 'document',
        children: [
          {
            label: 'html',
            children: [
              { label: 'head', children: [{ label: 'title', children: [] }] },
              {
                label: 'body',
                children: [
                  { label: 'h1  "🚀 Space Club"', children: [] },
                  { label: 'p  "Next meeting: Friday after school"', children: [] },
                  {
                    label: 'ul',
                    children: [
                      { label: 'li  "Mars"', children: [] },
                      { label: 'li  "Jupiter"', children: [] },
                      { label: 'li  "Saturn"', children: [] }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      type: 'steps',
      caption: 'From HTML file to a page JavaScript can change',
      items: [
        { title: 'Read', text: 'The browser reads the HTML file from top to bottom.' },
        { title: 'Build', text: 'It builds the DOM: one object for every tag and piece of text, arranged as a tree.' },
        { title: 'Draw', text: 'It draws (renders) the page on the screen from the DOM.' },
        { title: 'Change', text: 'JavaScript changes an object in the DOM, for example `document.title = "Hi";`.' },
        { title: 'Redraw', text: 'The browser notices and redraws the page straight away. The HTML file is untouched.' }
      ]
    }
  ],
  syntax: {
    code: 'document                      // the whole page, as one big object\ndocument.title                // the page title (the words on the browser tab)\ndocument.body                 // the <body> element\ndocument.title = "New title"; // change a property of the page',
    notes: [
      '`document` is always written in **lowercase**, and it already exists — you never create it yourself.',
      'Use **dot notation** to reach properties, exactly like Level 7 objects: `document.title`, `document.body`.',
      'Changing the DOM changes the **live page**, not the HTML file. A refresh starts again from the HTML.'
    ]
  },
  example: {
    title: 'Exploring the Space Club page',
    html: `<h1>🚀 Space Club</h1>
<p>Next meeting: Friday after school</p>
<ul>
  <li>Mars</li>
  <li>Jupiter</li>
  <li>Saturn</li>
</ul>`,
    css: `body { font-family: sans-serif; background: #0b1d3a; color: #f5f7ff; padding: 16px; }
h1 { color: #ffd166; }
li { margin: 4px 0; }`,
    code: `// document is an object the browser gives us
console.log(typeof document);

// The top of the family tree
console.log(document.documentElement.nodeName);
console.log(document.head.nodeName);
console.log(document.body.nodeName);

// Change the page title, then read it back
document.title = "Space Club";
console.log("Page title:", document.title);`,
    output: `The preview shows the Space Club page: a yellow heading, a sentence about the next meeting and a list of three planets. The page title changes to "Space Club" (in a normal browser you would see it on the tab). The console shows:
object
HTML
HEAD
BODY
Page title: Space Club`,
    dom: true
  },
  lineByLine: [
    { code: 'console.log(typeof document);', explain: '`typeof` tells us what kind of value something is. It prints `object` — proof that the page really is a JavaScript object.' },
    { code: 'console.log(document.documentElement.nodeName);', explain: '`document.documentElement` is the `<html>` element — the trunk of the tree. Every node has a `nodeName` property; for elements it is the tag name in capitals, so this prints `HTML`.' },
    { code: 'console.log(document.head.nodeName);', explain: '`document.head` is the `<head>` element, the first child of `<html>`. It prints `HEAD`.' },
    { code: 'console.log(document.body.nodeName);', explain: '`document.body` is the `<body>` element — the part of the page you can see. It prints `BODY`.' },
    { code: 'document.title = "Space Club";', explain: 'This **changes a property** of the document object, just like changing `pet.name` in Level 7. The browser updates the page title straight away.' },
    { code: 'console.log("Page title:", document.title);', explain: 'Reading the property back proves the change happened. It prints `Page title: Space Club`.' }
  ],
  mistakes: [
    {
      title: 'Spelling document wrong',
      wrong: `console.log(documnet.title);`,
      right: `console.log(document.title);`,
      why: 'JavaScript only knows the exact word `document` (all lowercase). A typo gives *"ReferenceError: documnet is not defined"*, because there is no box with that name. Read error messages slowly — they usually point at the misspelt word.'
    },
    {
      title: 'Putting brackets after a property',
      wrong: `console.log(document.title());`,
      right: `console.log(document.title);`,
      why: '`title` is a **property** (a value stored in the object), not a function. Adding `()` tries to *run* it, so you get *"document.title is not a function"*. Only use brackets for methods — things that *do* something.'
    },
    {
      title: 'Thinking JavaScript rewrites the HTML file',
      wrong: `document.title = "Zara's Page";
// Now my HTML file says "Zara's Page" forever!`,
      right: `document.title = "Zara's Page";
// The LIVE page changed. The HTML file did not.
// Refresh, and the browser rebuilds the DOM from the HTML.`,
      why: 'JavaScript changes the **DOM** — the model in the browser\'s memory. The file on the computer stays the same. That is why changes disappear when you refresh. (In Level 9 you will learn how pages can *remember* things.)'
    }
  ],
  teacher: {
    overview: 'The big idea: the browser turns HTML into a **tree of objects** (the DOM), and JavaScript changes the page by changing those objects. If they can draw the family tree for a small page and say "JavaScript changes the model, not the file", the lesson has worked. This lesson links straight back to Level 7: the DOM is just objects with properties.',
    script: [
      'Before the screen: on a big sheet of paper, write a tiny HTML page (an `<h1>`, a `<p>` and a `<ul>` with three `<li>`). Ask them to circle each opening and closing tag pair.',
      'Say: "The browser does not keep this as text. It builds a family tree of objects called the DOM." Draw `document` at the top, then `html`, then `head` and `body`, and let them add the rest with sticky notes.',
      'Ask: "Who is the parent of the `<li>` items?" (The `<ul>`.) "Who are the siblings of the `<h1>`?" (The `<p>` and the `<ul>`.) Use real family words — they enjoy it.',
      'Show: on any real website, right-click and choose **Inspect**. Point out the Elements panel: "This is the DOM tree. You can open and close the branches."',
      'Open the lesson example. Before running, ask them to predict what `typeof document` will print. Run it and celebrate "object" — the page really is an object, just like in Level 7.',
      'Change `"Space Club"` to their own title and run again. Then ask: "If I refresh, will the title stay?" Refresh and discuss why it does not (the file never changed).',
      'Act out the LEGO analogy: build a tiny model from "instructions", change a brick, then rebuild from the instructions.',
      'Finish with the practice questions and the quiz. Ask each student to explain the DOM in one sentence using the word "tree".'
    ],
    questionsToAsk: [
      'What does DOM stand for? (Document Object Model.)',
      'What is at the very top of the DOM tree? (The `document` object.)',
      'In a list `<ul>` with three `<li>` items, what are the `<li>` items to each other? (Siblings — they share the same parent.)',
      'When JavaScript changes the DOM, does the HTML file change? (No — only the live page in the browser\'s memory changes.)'
    ],
    watchFor: [
      'Believing JavaScript edits the HTML file. Keep repeating "model, not file".',
      'Mixing up parent and child direction. Point at the tree: parents are **above**, children are **below**.',
      'Writing `Document` with a capital D or spelling it wrong.'
    ],
    explorerTips: 'Spend extra time on the paper tree and the sticky notes. Use their own family (or a favourite TV family) to practise parent/child/sibling first, then map those words onto HTML. Run only the `document.title` lines at first, then add the others one at a time.',
    challengerTips: 'Introduce `parentNode` and `nextElementSibling` from the Going Deeper section and let them "walk" the tree. Ask them to predict what `document.parentNode` is (`null` — nothing is above the top). The challenge uses a `while` loop to climb the tree, linking back to Level 4.'
  },
  explorer: {
    analogy: 'Think of a **family photo album** arranged as a tree:\n- **Grandma** is at the top — that is `document`.\n- Her child is **Mum** — that is `<html>`.\n- Mum has two children: **Head** (who stays backstage) and **Body** (who is on stage for everyone to see).\n- Body\'s children are the heading, the paragraph and the list. The list has its own little children: the `<li>` items.\n\nWhen JavaScript wants to change something on the page, it starts at Grandma (`document`) and walks down the family tree to find the right person.'
  },
  challenger: {
    deeper: 'Every node knows its family. `node.parentNode` gives you its parent, and `element.nextElementSibling` gives you the next element with the same parent. `document` is the only node with **no** parent, so `document.parentNode` is `null`.\n\nThe tree also contains **text nodes** (the words inside tags) and even nodes for the spaces and line breaks between tags. That is why programmers usually use the *element* versions of these properties, which skip the text nodes. You can see all of it in your browser\'s **Inspect** panel.',
    code: `console.log(document.nodeName);
console.log(document.body.parentNode.nodeName);
console.log(document.head.nextElementSibling.nodeName);
console.log(document.parentNode);`,
    output: `#document
HTML
BODY
null`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What does **DOM** stand for?',
      options: ['Data Output Machine', 'Digital Online Map', 'Document Object Model', 'Document Order Method'],
      answer: 2,
      hints: ['Think about what the browser builds: a model made of objects…', '…of the document (the web page).'],
      solution: '**Document Object Model.** The browser builds a *model* of the *document* (the page) where every piece is a JavaScript *object*.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: when JavaScript changes the DOM, the HTML file saved on the computer changes too.',
      answer: false,
      hints: ['What happens to your changes when you refresh the page?'],
      solution: '**False.** JavaScript changes the live model (the DOM) in the browser\'s memory. The HTML file is not touched, which is why a refresh brings the original page back.'
    },
    {
      id: 'p3', type: 'mcq',
      q: 'Look at this HTML. Which element is the **parent** of the `<li>` items?',
      code: `<body>
  <h1>Snack Votes</h1>
  <ul>
    <li>Popcorn</li>
    <li>Fruit</li>
  </ul>
</body>`,
      options: ['`<h1>`', '`<ul>`', '`<body>`', '`<li>`'],
      answer: 1,
      hints: ['The parent is the element the `<li>` items sit **directly** inside.', 'Which tag opens just before the first `<li>` and closes just after the last one?'],
      solution: 'The `<li>` items sit directly inside the `<ul>`, so `<ul>` is their **parent**. `<body>` is further up — it is more like a grandparent.'
    },
    {
      id: 'p4', type: 'predict', dom: true,
      q: 'What does this code print in the console?',
      code: `document.title = "Pizza Party";
console.log(document.title);`,
      answer: 'Pizza Party',
      hints: ['The first line changes a property of the `document` object.', 'The second line reads that same property back.'],
      solution: 'It prints **Pizza Party**. The first line puts new text into `document.title`; the second line reads it back. It works just like changing a property on a Level 7 object.'
    },
    {
      id: 'p5', type: 'fill', dom: true,
      q: 'Fill in the blank so the code prints the node name of the page\'s `<body>` element (`BODY`).',
      code: `console.log(___.body.nodeName);`,
      blanks: [['document']],
      output: 'BODY',
      hints: ['Every piece of DOM code starts from one object at the top of the tree.', 'It is an 8-letter word, all lowercase.'],
      solution: '`document.body` is the `<body>` element, and its `nodeName` is `BODY`. All DOM code starts from `document`.'
    },
    {
      id: 'p6', type: 'tf',
      q: 'True or false: in the Snack Votes page from question 3, the `<h1>` and the `<ul>` are **siblings**.',
      answer: true,
      hints: ['Siblings share the same parent. What is the parent of `<h1>`? What is the parent of `<ul>`?'],
      solution: '**True.** Both the `<h1>` and the `<ul>` sit directly inside `<body>`, so they share a parent — that makes them siblings.'
    },
    {
      id: 'p7', type: 'code', dom: true,
      q: 'Change the page title to `"Dino Museum"`, then print the title with `console.log()`. Print only the title itself.',
      html: `<h1>🦕 Welcome to the Dino Museum</h1>
<p>Mind the tail!</p>`,
      starter: '// 1. Change document.title\n\n// 2. Print document.title\n',
      solutionCode: `document.title = "Dino Museum";
console.log(document.title);`,
      check: { output: 'Dino Museum' },
      hints: ['Use `=` to put new text into `document.title`.', 'Then write `console.log(document.title);`'],
      solution: '`document.title = "Dino Museum";` changes the property, and `console.log(document.title);` reads it back and prints **Dino Museum**.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which object sits at the very **top** of every DOM tree?',
      options: ['`document`', '`body`', '`console`', '`html`'],
      answer: 0,
      hints: ['It is the object you type at the start of every piece of DOM code.'],
      solution: '`document` is at the top — like the grandparent of the whole family tree. `<html>` is its child, and `<head>` and `<body>` are below that.'
    },
    {
      id: 'p9', type: 'tf', track: 'explorer',
      q: 'True or false: every HTML tag on the page becomes an object in the DOM.',
      answer: true,
      hints: ['Remember what the **O** in DOM stands for.'],
      solution: '**True.** The browser makes one object (an element node) for every tag, so JavaScript can reach any part of the page.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger', dom: true,
      q: 'Use the Going Deeper section. What does this print?',
      code: `console.log(document.body.parentNode.nodeName);
console.log(document.head.nextElementSibling.nodeName);`,
      answer: 'HTML\nBODY',
      hints: ['Who is the parent of `<body>`?', '`<head>` and `<body>` are siblings. Which one comes after `<head>`?'],
      solution: 'The parent of `<body>` is `<html>`, so the first line prints **HTML**. The next element sibling after `<head>` is `<body>`, so the second line prints **BODY**.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Leo changes his page title with JavaScript, refreshes the page, and the old title comes back. Explain what happened, using the words **DOM** and **HTML file**.',
      hints: ['Where did the change actually happen — in the file, or in the browser\'s memory?', 'What does the browser do every time a page loads?'],
      solution: 'Leo\'s JavaScript changed the **DOM**, the live model of the page in the browser\'s memory. It never changed the **HTML file**. When he refreshed, the browser threw the old DOM away, read the HTML file again and built a brand-new DOM from it — with the original title.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Climb the family tree.** Every node has a `.parentNode` property that points to its parent. The top node, `document`, has no parent, so its `parentNode` is `null`.\n\nStart at `document.body` and use a `while` loop to climb up the tree, printing each node\'s `nodeName` on its own line, until you run out of parents. The output should be:\n`BODY`, then `HTML`, then `#document`.',
    html: `<h1>🌳 Tree Climber</h1>
<p>How high can you climb?</p>`,
    starter: 'let node = document.body;\n\n// Loop while node is not null:\n//   print node.nodeName\n//   move node up to its parent\n',
    solutionCode: `let node = document.body;

while (node !== null) {
  console.log(node.nodeName);
  node = node.parentNode;
}`,
    check: { output: 'BODY\nHTML\n#document' },
    hints: [
      'Use `let`, because the variable `node` will keep changing as you climb.',
      'The loop condition can be `node !== null`.',
      'Inside the loop: print `node.nodeName`, then do `node = node.parentNode;` to move up one level.'
    ],
    solution: 'Start with `let node = document.body;`. Each time round the loop, print the current node\'s name and then move up with `node = node.parentNode;`. After `document`, the parent is `null`, so the loop stops. Output: `BODY`, `HTML`, `#document`.'
  },
  quiz: [
    {
      q: 'What is the DOM?',
      options: ['The HTML file saved on your computer', 'A tree of objects the browser builds from the HTML', 'A special kind of CSS', 'A website for downloading games'],
      answer: 1,
      hint: 'Think about what the browser builds in its memory when a page loads.',
      explain: 'The DOM (Document Object Model) is the tree of objects the browser builds from the HTML. JavaScript changes the page by changing these objects.'
    },
    {
      q: 'What is at the very top of the DOM tree?',
      options: ['`<body>`', '`<head>`', '`<h1>`', '`document`'],
      answer: 3,
      hint: 'All DOM code starts with this word.',
      explain: '`document` is the top node. Under it is `<html>`, then `<head>` and `<body>`.'
    },
    {
      q: 'In this HTML, which element is a **child** of `<body>`?',
      code: '<body>\n  <p>Hello</p>\n</body>',
      options: ['`<p>`', '`<html>`', '`document`', '`<head>`'],
      answer: 0,
      hint: 'A child sits directly inside its parent.',
      explain: 'The `<p>` sits directly inside `<body>`, so it is a child of `<body>`.'
    },
    {
      q: 'What happens when JavaScript changes something in the DOM?',
      options: ['Nothing until you save the file', 'The HTML file is rewritten', 'The page on the screen updates straight away', 'The browser closes'],
      answer: 2,
      hint: 'The browser is always watching the DOM.',
      explain: 'The browser redraws the page as soon as the DOM changes. The HTML file is not touched.'
    },
    {
      q: 'What does this code print?',
      code: 'document.title = "Quiz Time";\nconsole.log(document.title);',
      options: ['title', 'Quiz Time', 'undefined', 'document.title'],
      answer: 1,
      hint: 'The first line puts a value into a property. The second line reads it.',
      explain: '`document.title` now holds `"Quiz Time"`, so that is what is printed.'
    }
  ],
  flashcards: [
    { front: 'What does DOM stand for?', back: 'Document Object Model — the tree of objects the browser builds from the HTML.' },
    { front: 'What is at the top of the DOM tree?', back: 'The `document` object.' },
    { front: 'What are elements with the same parent called?', back: 'Siblings.' },
    { front: 'Does changing the DOM change the HTML file?', back: 'No. It changes the live page only. A refresh rebuilds the DOM from the HTML.' }
  ],
  summary: [
    'The browser turns HTML into the **DOM**: a tree of JavaScript objects, one for every piece of the page.',
    'The tree uses family words: **parent**, **child** and **sibling**. Every item is a **node**; nodes made from tags are **elements**.',
    '`document` is at the top of the tree, and all DOM code starts from it.',
    'Use dot notation to reach properties: `document.title`, `document.body`.',
    'Changing the DOM updates the page instantly, but the HTML file stays the same.'
  ]
});
