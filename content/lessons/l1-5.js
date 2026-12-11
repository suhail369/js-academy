JSA.lesson({
  id: 'l1-5',
  title: 'HTML, CSS and JavaScript',
  objectives: [
    'Explain the job of each web language: HTML for structure, CSS for style, JavaScript for behaviour.',
    'Use the house analogy (walls, paint, electricity) to describe how the three work together.',
    'Recognise a line of HTML, a CSS rule and a JavaScript statement when you see them.',
    'Explain how an HTML page links to its CSS file and its JavaScript file.'
  ],
  explanation: [
    'In the last lesson you saw that a browser downloads **HTML**, **CSS** and **JavaScript** files. These are the three languages of the web, and every web page is built by them working as a team. Each one has its own job.',
    '**HTML** (HyperText Markup Language) gives a page its **structure** and content: headings, paragraphs, lists, pictures and buttons. HTML uses **tags** written in angle brackets. `<h1>` makes a big heading and `<p>` makes a paragraph. Most tags come in pairs: an **opening tag** like `<p>` and a **closing tag** like `</p>`, with the content in between. A tag pair and its content together is called an **element**.',
    '**CSS** (Cascading Style Sheets) controls the **style**: colours, fonts, sizes, spacing and layout. A CSS **rule** picks some elements and describes how they should look. For example, `h1 { color: teal; }` means "make every `<h1>` heading teal". Inside the curly brackets, `color` is a **property** (what to change) and `teal` is its value. Careful: CSS uses American spelling, so it is always `color`, never `colour`!',
    '**JavaScript** adds **behaviour**: it makes things *happen*. Reacting to clicks, keeping score, showing a new message, checking answers in a quiz, moving a character in a game — that is all JavaScript.',
    'Here is an easy way to remember it. A web page is like a **house**. **HTML** is the walls, rooms, doors and windows — the structure. **CSS** is the paint, wallpaper and curtains — how it looks. **JavaScript** is the electricity — it makes the lights switch on and the doorbell ring when someone presses it.',
    'HTML and CSS are not programming languages in the same way JavaScript is. HTML is a **markup** language (it labels content: "this is a heading", "this is a list") and CSS is a **style sheet** language (it describes looks). Only JavaScript can calculate, make decisions and repeat things — that is why it is the one we are learning to program with.',
    'How do they connect? The HTML file links to the others. `<link rel="stylesheet" href="style.css">` tells the browser to load the CSS file, and `<script src="script.js"></script>` tells it to load and run the JavaScript file.',
    'In Levels 1 to 7, our JavaScript will talk to the **console**. In Level 8 you will learn to use JavaScript to change the web page itself — new text, new colours, reacting to clicks. For now, `console.log` only writes in the console; it does **not** change the page.'
  ],
  keyTerms: [
    { term: 'HTML', meaning: 'HyperText Markup Language: gives a web page its structure and content (headings, paragraphs, pictures, buttons).' },
    { term: 'CSS', meaning: 'Cascading Style Sheets: controls how a page looks (colours, fonts, sizes, layout).' },
    { term: 'tag', meaning: 'An HTML label in angle brackets, like `<p>` (opening) and `</p>` (closing).' },
    { term: 'element', meaning: 'A piece of a page made from an opening tag, its content and a closing tag, e.g. `<h1>Hello</h1>`.' },
    { term: 'CSS rule', meaning: 'A CSS instruction that picks elements and describes their style, e.g. `h1 { color: teal; }`.' },
    { term: 'property', meaning: 'In CSS, the thing you want to change, such as `color` or `font-size`.' },
    { term: 'behaviour', meaning: 'What a page does: reacting, calculating and changing. This is JavaScript\'s job.' }
  ],
  realLife: {
    emoji: '🏠',
    title: 'Building a house',
    text: 'Imagine building a house. First come the **walls, rooms, doors and windows** — without them there is no house at all. That is **HTML**. Next comes the **paint, wallpaper, carpets and curtains**. The house would still stand without them, but it would look plain and grey. That is **CSS**. Last comes the **electricity**: flick a switch and the light comes on, press the button and the doorbell rings. That is **JavaScript** — it makes things *happen*. A house needs all three to be a great place to live, and a website needs all three to be a great place to visit.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'The three languages of the web and their jobs',
      columns: [
        { title: 'HTML = structure', emoji: '🧱', points: ['The walls and rooms of the house', 'Headings, paragraphs, lists, pictures, buttons', 'Example: `<h1>Happy Paws</h1>`', 'File name usually ends in `.html`'] },
        { title: 'CSS = style', emoji: '🎨', points: ['The paint and wallpaper', 'Colours, fonts, sizes, spacing', 'Example: `h1 { color: teal; }`', 'File name usually ends in `.css`'] },
        { title: 'JavaScript = behaviour', emoji: '⚡', points: ['The electricity', 'Clicks, scores, messages, games', 'Example: `console.log("Hi!");`', 'File name usually ends in `.js`'] }
      ]
    },
    {
      type: 'steps',
      caption: 'Building a page one language at a time',
      items: [
        { title: 'HTML only', text: 'Black text on a white background. Everything is there, but it looks plain — like a house with bare walls.' },
        { title: 'HTML + CSS', text: 'Now there are colours, nicer fonts and a bright button. It looks great — but clicking does nothing yet.' },
        { title: 'HTML + CSS + JavaScript', text: 'Now the page can *do* things: count, react, check answers and talk to you in the console.' }
      ]
    }
  ],
  syntax: {
    code: '<!-- HTML: structure (what is on the page) -->\n<h1>Happy Paws Pet Rescue</h1>\n\n/* CSS: style (how it looks) */\nh1 { color: teal; }\n\n// JavaScript: behaviour (what happens)\nconsole.log("Welcome to Happy Paws!");',
    notes: [
      'HTML uses **tags** in angle brackets: `<h1>` opens the heading and `</h1>` closes it (notice the `/`).',
      'A CSS **rule** has a selector (`h1`), then curly brackets containing `property: value;` pairs.',
      'A JavaScript **statement** like `console.log("…");` is an instruction that does something.',
      'Each language also has its own way to write notes that the computer ignores: `<!-- … -->` in HTML, `/* … */` in CSS and `//` in JavaScript.'
    ]
  },
  example: {
    title: 'A tiny pet rescue page',
    html: `<h1>Happy Paws Pet Rescue</h1>
<p>Find a new best friend today!</p>
<ul>
  <li>Biscuit the beagle</li>
  <li>Luna the cat</li>
  <li>Pip the rabbit</li>
</ul>
<button>Adopt me!</button>`,
    css: `body {
  font-family: Arial, sans-serif;
  background-color: lightyellow;
}

h1 {
  color: teal;
}

button {
  background-color: orange;
  font-size: 18px;
}`,
    code: `console.log("Happy Paws page loaded!");
console.log("Pets looking for a home:", 3);
console.log("Dogs:", 1, "Cats:", 1, "Rabbits:", 1);
console.log("Treats needed today:", 4 + 4 + 4);`,
    dom: false,
    output: `Happy Paws page loaded!
Pets looking for a home: 3
Dogs: 1 Cats: 1 Rabbits: 1
Treats needed today: 12`
  },
  lineByLine: [
    { code: '<h1>Happy Paws Pet Rescue</h1>', explain: '**HTML.** An `<h1>` element: the biggest heading on the page. The opening tag `<h1>` and the closing tag `</h1>` wrap the words.' },
    { code: '<li>Biscuit the beagle</li>', explain: '**HTML.** A list item. The three `<li>` elements sit inside a `<ul>` (an unordered list), so the browser shows them as bullet points.' },
    { code: '<button>Adopt me!</button>', explain: '**HTML.** A button. Clicking it does nothing yet — making buttons react is JavaScript\'s job, which you will learn in Level 8.' },
    { code: 'h1 { color: teal; }', explain: '**CSS.** A rule that picks every `<h1>` and sets its `color` property to `teal`. Note the American spelling `color`.' },
    { code: 'button { background-color: orange; font-size: 18px; }', explain: '**CSS.** Gives the button an orange background and bigger text. `px` stands for pixels, the tiny dots on a screen.' },
    { code: 'console.log("Happy Paws page loaded!");', explain: '**JavaScript.** Shows a message in the **console** — not on the page itself. It is a handy way for the programmer to check the code is running.' },
    { code: 'console.log("Dogs:", 1, "Cats:", 1, "Rabbits:", 1);', explain: '**JavaScript.** Six things separated by commas. The console shows them all on one line with a space between each.' },
    { code: 'console.log("Treats needed today:", 4 + 4 + 4);', explain: '**JavaScript.** Each pet gets 4 treats. JavaScript works out `4 + 4 + 4` = 12 before showing it. This is *behaviour*: HTML and CSS cannot do sums.' }
  ],
  mistakes: [
    {
      title: 'Forgetting the closing tag',
      wrong: `<p>Find a new best friend today!`,
      right: `<p>Find a new best friend today!</p>`,
      why: 'Without `</p>`, the browser has to guess where the paragraph ends. Browsers are forgiving and often guess well, but sometimes they guess wrong and the page looks odd. Always close what you open.'
    },
    {
      title: 'Using British spelling in CSS',
      wrong: `h1 { colour: teal; }`,
      right: `h1 { color: teal; }`,
      why: 'CSS only understands `color`. It silently **ignores** properties it does not recognise — no error message — so the heading just stays black and you are left wondering why.'
    },
    {
      title: 'Expecting console.log to change the page',
      wrong: `console.log("Make the heading teal");`,
      right: `h1 { color: teal; }`,
      why: '`console.log` only writes a message in the console. To change how the page looks, use a CSS rule. (In Level 8 you will learn how JavaScript can change the page too, but `console.log` never does.)'
    },
    {
      title: 'Leaving the script tag open',
      wrong: `<script src="script.js">`,
      right: `<script src="script.js"></script>`,
      why: 'A `<script>` tag **always** needs its closing `</script>`, even when there is nothing between them. Without it, the browser may treat the rest of your page as part of the script and the rest of the page can disappear.'
    }
  ],
  teacher: {
    overview: 'Students should leave knowing the **three jobs**: HTML = structure, CSS = style, JavaScript = behaviour, and be able to recognise each language on sight. The house analogy (walls, paint, electricity) carries the whole lesson. The "aha": a web page is a team effort, and JavaScript is the only one of the three that can calculate and make things happen.',
    script: [
      'Draw a simple house outline on paper. Say: "This is HTML — the walls, rooms and doors. Without it, there is no house."',
      'Colour it in. Say: "This is CSS — paint and wallpaper. The house looks better, but nothing works yet."',
      'Draw a light bulb and a doorbell with wires. Say: "This is JavaScript — the electricity. It makes things happen."',
      'Open the example in the playground. Show the HTML tab, then the CSS tab, then the JS tab. Run it and point out that the page appears *and* the console shows messages.',
      'Change `teal` to `purple` in the CSS tab and run again. Ask: "Which language did I just change?" (CSS.) Then change `colour`/`color` to show that British spelling silently does nothing.',
      'Change the number of treats in the JavaScript to `5 + 5 + 5`. Ask them to predict the new output before running.',
      'Play "Which language?": show single lines (`<p>Hi</p>`, `p { color: red; }`, `console.log("Hi");`) and let them shout out HTML, CSS or JavaScript.',
      'Practice questions and the mini quiz.'
    ],
    questionsToAsk: [
      'What is HTML\'s job? (Structure and content — what is on the page.)',
      'What is CSS\'s job? (Style — how the page looks.)',
      'What is JavaScript\'s job? (Behaviour — making things happen.)',
      'In the house analogy, which language is the electricity? (JavaScript.)',
      'Which line in an HTML file loads the JavaScript file? (`<script src="script.js"></script>`.)'
    ],
    watchFor: [
      'Thinking `console.log` shows text on the web page. It only writes in the console.',
      'Writing `colour` in CSS and being puzzled when nothing changes.',
      'Calling HTML a programming language. It is a markup language: it labels content but cannot calculate or decide.'
    ],
    explorerTips: 'Keep coming back to the house drawing. Use three colours of sticky notes (one per language) and stick each line of the example onto the right part of the house. Let them make tiny edits in each tab (change a word, change a colour, change a number) and say which language they changed each time.',
    challengerTips: 'Ask them to add a new `<li>` pet in the HTML and update the JavaScript count to match — then discuss why it is annoying that the count does not update by itself (preview of Level 8, where JavaScript reads the page). Ask why we keep the three languages in separate files (see the challenger question).'
  },
  explorer: {
    analogy: 'Think of a **snowman**.\n\n- The **snowballs** stacked up are the **HTML** — the body, the head. Without them, there is no snowman.\n- The **scarf, hat, carrot nose and button eyes** are the **CSS** — they make it look great.\n- Now imagine a **magic snowman that waves and talks** when you walk past. That moving and talking is the **JavaScript**!\n\nStructure first, then style, then behaviour.'
  },
  challenger: {
    deeper: '**Why keep three separate files?** This idea is called **separation of concerns**: each file has one job. A designer can change every colour on a website by editing one CSS file, without touching the HTML or risking breaking the JavaScript. Bigger websites share one CSS file across hundreds of pages, so a single change restyles them all.\n\n**What does "cascading" mean?** When two CSS rules disagree, the browser follows clear rules to decide which one wins. For example, a more specific rule beats a general one, and if two rules are equally specific, the one written **later** wins. The styles "cascade" down like a waterfall.\n\n**Where should the script tag go?** We usually put `<script src="script.js"></script>` at the **end** of the `<body>`. The browser reads HTML from top to bottom, so by the time it reaches the script, the rest of the page already exists — important when JavaScript starts changing the page in Level 8.',
    code: `console.log("HTML elements on the page:", 7);
console.log("CSS rules:", 3);
console.log("JavaScript statements:", 4);
console.log("Lines of code in total:", 7 + 3 + 4);`,
    output: `HTML elements on the page: 7
CSS rules: 3
JavaScript statements: 4
Lines of code in total: 14`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which language controls the **colours and fonts** of a web page?',
      options: ['HTML', 'JavaScript', 'CSS', 'Node.js'],
      answer: 2,
      hints: ['It is the "paint and wallpaper" of the house.'],
      solution: '**CSS** controls style: colours, fonts, sizes and spacing. HTML is structure and JavaScript is behaviour.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'In the house analogy, JavaScript is like…',
      options: ['the electricity that makes the lights and doorbell work', 'the walls and rooms', 'the paint and wallpaper', 'the garden fence'],
      answer: 0,
      hints: ['JavaScript is about *behaviour* — making things happen.'],
      solution: 'JavaScript is the **electricity**: it makes things happen. HTML is the walls and rooms, CSS is the paint and wallpaper.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: HTML\'s main job is to make things happen when you click.',
      answer: false,
      hints: ['HTML is the structure. Which language adds behaviour?'],
      solution: '**False.** HTML gives the page its structure and content. Making things happen when you click is **JavaScript\'s** job.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'This is the JavaScript from a school bake-sale page. What will it show in the console?',
      code: `console.log("Bake sale page loaded!");
console.log("Cakes:", 6, "Cookies:", 10);
console.log("Treats in total:", 6 + 10);`,
      answer: 'Bake sale page loaded!\nCakes: 6 Cookies: 10\nTreats in total: 16',
      hints: ['Commas put a space between the things being shown.', 'Work out `6 + 10` before showing it.'],
      solution: 'Line 1 shows the message. Line 2 shows four things with spaces between: `Cakes: 6 Cookies: 10`. Line 3 calculates `6 + 10` = 16: `Treats in total: 16`.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Complete the fact so the program shows `Colours and fonts are the job of CSS`.',
      code: `console.log("Colours and fonts are the job of ___");`,
      blanks: [['CSS', 'css']],
      output: 'Colours and fonts are the job of CSS',
      hints: ['Which of the three languages is the "paint"?'],
      solution: 'Colours and fonts are the job of **CSS**: `console.log("Colours and fonts are the job of CSS");`.'
    },
    {
      id: 'p6', type: 'open',
      q: 'Think of a **video game menu screen** (title, "Play" button, background music, high-score display). Describe one thing on it that is **HTML**, one that is **CSS** and one that is **JavaScript**.',
      hints: ['HTML = what is there. CSS = how it looks. JavaScript = what happens.'],
      solution: 'For example: **HTML** — the title heading and the "Play" button exist on the screen; **CSS** — the title is gold and huge, the button is rounded and glows; **JavaScript** — pressing "Play" starts the game, the music plays, and the high score is worked out and updated. Any answer that matches structure → HTML, looks → CSS, actions → JavaScript is correct.'
    },
    {
      id: 'p7', type: 'mcq', track: 'explorer',
      q: 'Which of these lines is **JavaScript**?',
      options: ['<p>Hello!</p>', 'p { color: red; }', 'console.log("Hello!");', '<button>Click</button>'],
      answer: 2,
      hints: ['HTML uses angle brackets `< >`. CSS uses curly brackets `{ }`.'],
      solution: '`console.log("Hello!");` is JavaScript. The lines with angle brackets are HTML, and the one with curly brackets and `color` is CSS.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Write a program that shows these three lines:\n`HTML = structure`\n`CSS = style`\n`JavaScript = behaviour`',
      starter: '',
      solutionCode: `console.log("HTML = structure");
console.log("CSS = style");
console.log("JavaScript = behaviour");`,
      check: { output: 'HTML = structure\nCSS = style\nJavaScript = behaviour' },
      hints: ['Three lines, three `console.log` statements.', 'The `=` sign is inside the quotes, so it is just part of the text.'],
      solution: 'Three statements, each with its text in quotes. Saying these three lines out loud is also a great way to remember them!'
    },
    {
      id: 'p9', type: 'mcq', track: 'challenger',
      q: 'Leo writes `h1 { colour: purple; }` in his CSS file. What happens?',
      options: [
        'The heading turns purple anyway',
        'The browser shows a big red error message',
        'The whole page goes blank',
        'Nothing changes: CSS ignores the property it does not recognise, so the heading keeps its old colour'
      ],
      answer: 3,
      hints: ['CSS uses American spelling.', 'CSS does not complain about mistakes — it quietly skips them.'],
      solution: 'CSS does not recognise `colour`, so it silently **ignores** that line. No error appears, which makes this bug sneaky. The fix is `color: purple;`.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'Why do programmers usually keep HTML, CSS and JavaScript in **separate files** instead of one big file?',
      hints: ['Think about a website with 100 pages that all share the same colours.'],
      solution: 'Keeping them separate (called **separation of concerns**) means each file has one job, so it is easier to find and fix things. One CSS file can style many pages, so changing a colour once updates the whole site. Designers can work on the CSS while programmers work on the JavaScript without getting in each other\'s way. Browsers can also cache a shared CSS or JavaScript file and reuse it on every page.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Which language is it?** Here are five lines of code:\n\n1. `<p>Hello</p>`\n2. `p { color: red; }`\n3. `console.log("Hi");`\n4. `<img src="cat.png">`\n5. `button { font-size: 20px; }`\n\nWrite a program that shows which language each line is, in order, like this: `1: HTML`. Use exactly the words `HTML`, `CSS` or `JavaScript`.',
    starter: '// One console.log for each of the five lines\n',
    solutionCode: `console.log("1: HTML");
console.log("2: CSS");
console.log("3: JavaScript");
console.log("4: HTML");
console.log("5: CSS");`,
    check: { output: '1: HTML\n2: CSS\n3: JavaScript\n4: HTML\n5: CSS' },
    hints: [
      'Look for clues: angle brackets `< >` mean HTML; a name followed by curly brackets `{ }` means CSS.',
      'Line 4 is a picture tag. Some HTML tags, like `<img>`, do not need a closing tag.',
      'Write five statements, each in the form `console.log("1: HTML");`.'
    ],
    solution: 'Lines 1 and 4 use angle-bracket tags, so they are **HTML** (`<img>` is one of the few tags with no closing tag). Lines 2 and 5 are rules with a selector and curly brackets, so they are **CSS**. Line 3 is a `console.log` statement, so it is **JavaScript**. Five `console.log` statements show the answers in order.'
  },
  quiz: [
    {
      q: 'What does HTML give a web page?',
      options: ['Its behaviour', 'Its structure and content', 'Its colours', 'Its internet connection'],
      answer: 1,
      hint: 'The walls and rooms of the house.',
      explain: 'HTML gives a page its structure and content: headings, paragraphs, lists, pictures and buttons.'
    },
    {
      q: 'Which of these is a **CSS rule**?',
      options: ['<h1>Hi</h1>', 'console.log("Hi");', 'h1 { color: blue; }', 'https://www.example.com'],
      answer: 2,
      hint: 'Look for curly brackets and a property.',
      explain: '`h1 { color: blue; }` picks the `<h1>` elements and sets their colour. That is a CSS rule.'
    },
    {
      q: 'Which language can do sums and make things happen when you click?',
      options: ['JavaScript', 'HTML', 'CSS', 'None of them'],
      answer: 0,
      hint: 'It is the electricity in the house.',
      explain: 'JavaScript is the programming language: it calculates, decides and reacts. HTML and CSS cannot.'
    },
    {
      q: 'Which HTML line loads a JavaScript file?',
      options: ['<link rel="stylesheet" href="script.js">', '<js>script.js</js>', '<p>script.js</p>', '<script src="script.js"></script>'],
      answer: 3,
      hint: 'The tag has the same name as the thing it loads — and it needs a closing tag.',
      explain: '`<script src="script.js"></script>` tells the browser to download and run the JavaScript file.'
    },
    {
      q: 'Where does `console.log("Hello");` show its message?',
      options: ['In big letters at the top of the page', 'In the console', 'In the CSS file', 'On the button'],
      answer: 1,
      hint: 'The clue is in the name.',
      explain: '`console.log` writes in the console only. It does not change the web page.'
    }
  ],
  flashcards: [
    { front: 'HTML, CSS, JavaScript — which job does each do?', back: 'HTML = structure, CSS = style, JavaScript = behaviour.' },
    { front: 'In the house analogy, what are HTML, CSS and JavaScript?', back: 'Walls and rooms (HTML), paint and wallpaper (CSS), electricity (JavaScript).' },
    { front: 'How do you spell the colour property in CSS?', back: '`color` — American spelling. `colour` is silently ignored.' },
    { front: 'Which tag loads a JavaScript file?', back: '`<script src="script.js"></script>` — always with the closing tag.' }
  ],
  summary: [
    'Every web page is built by three languages: **HTML** (structure), **CSS** (style) and **JavaScript** (behaviour).',
    'House analogy: HTML is the walls, CSS is the paint, JavaScript is the electricity.',
    'HTML uses **tags** like `<p>` and `</p>`; CSS uses **rules** like `h1 { color: teal; }`; JavaScript uses **statements** like `console.log("Hi");`.',
    'The HTML file loads the others with `<link rel="stylesheet" href="style.css">` and `<script src="script.js"></script>`.',
    '`console.log` writes in the console — it does not change the page. Changing the page with JavaScript comes in Level 8.'
  ]
});
