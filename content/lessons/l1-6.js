JSA.lesson({
  id: 'l1-6',
  title: 'Setting Up Your Coding Space',
  objectives: [
    'Use the Academy Playground: the HTML, CSS and JS tabs, the Run button and shortcut, the Console panel, Reset and Clear.',
    'Open the browser\'s DevTools console and run a line of JavaScript in it.',
    'Set up a project folder in VS Code with an `index.html` file that loads a `script.js` file.',
    'Choose the best tool for a job and test that your setup works.'
  ],
  explanation: [
    'Every programmer needs two things: an **editor** — a place to write code — and a **console** — a place to see what the code shows. In this course you will use three different coding spaces. Each is good at something different.',
    '**1. The Academy Playground** is built into this website. It has three tabs: **HTML**, **CSS** and **JS**. Type your JavaScript in the **JS** tab, then press the **Run** button — or use the shortcut **Ctrl + Enter** (Windows and Chromebook) or **Cmd + Enter** (Mac). Anything your code shows with `console.log` appears in the **Console panel**. **Clear** empties the Console panel but keeps your code. **Reset** puts the original starting code back — so be careful, because your own changes will be lost!',
    '**2. The browser DevTools console.** Every desktop browser has hidden **developer tools** (DevTools for short). In Chrome or Edge, press **F12** or **Ctrl + Shift + J** on Windows, or **Cmd + Option + J** on a Mac, and click the **Console** tab if it is not already open. (Right-clicking a page and choosing **Inspect** works too.) Type a line of JavaScript, such as `console.log("Hi!");`, press **Enter** and it runs straight away. It is perfect for quick experiments.',
    'Two things that surprise people in the DevTools console: after `console.log` runs, you may see a grey `undefined` underneath. That is normal — it just means `console.log` does not hand back an answer (you will understand why in the Functions level). And the first time you **paste** code into Chrome\'s console, it may ask you to type `allow pasting`. That is a safety feature: never paste code you do not understand, especially if someone you do not know asked you to.',
    '**3. VS Code** (Visual Studio Code) is a free code editor made by Microsoft and used by professional programmers all over the world. Download it from the official site, `code.visualstudio.com`, with an adult\'s help. Make a new folder for your project and open it in VS Code with **File → Open Folder**.',
    'In that folder, create two files: `index.html` (the web page) and `script.js` (your JavaScript). Inside the HTML file, the line `<script src="script.js"></script>` tells the browser to load and run your JavaScript. Open `index.html` in your browser (double-click it in your file explorer), then open the DevTools console to see what your code shows.',
    'Golden rule for VS Code: after changing your code, **save** (Ctrl + S, or Cmd + S on a Mac) and then **refresh** the page in the browser (F5 or Ctrl + R, or Cmd + R on a Mac). The browser only runs the version of the file that is saved on disk.',
    'Which one should you use? The **Playground** for lessons and practice. The **DevTools console** for trying out one quick line. **VS Code** for bigger projects of your own that you want to keep.'
  ],
  keyTerms: [
    { term: 'editor', meaning: 'A program for writing code, such as VS Code or the Playground\'s JS tab.' },
    { term: 'console', meaning: 'The panel where messages from `console.log` (and error messages) appear.' },
    { term: 'DevTools', meaning: 'Developer tools: hidden tools built into every desktop browser, including a JavaScript console.' },
    { term: 'keyboard shortcut', meaning: 'A key combination that does a job quickly, like Ctrl + Enter to run code.' },
    { term: 'VS Code', meaning: 'Visual Studio Code: a free, professional code editor made by Microsoft.' },
    { term: 'file', meaning: 'One saved document on a computer, such as `index.html` or `script.js`. Its ending (`.html`, `.js`) says what kind of file it is.' },
    { term: 'folder', meaning: 'A container that holds files. Keep all the files for one project in the same folder.' }
  ],
  realLife: {
    emoji: '⚽',
    title: 'Three places to practise football',
    text: 'A footballer trains in different places. The **cones in the back garden** are for trying one quick trick — like the **DevTools console**, where you try one line of code in seconds. The **training pitch with a coach** is where you do planned drills and get feedback — that is the **Academy Playground**, where your lessons and practice happen. The **stadium** is where real matches are played and everyone sees what you can do — that is **VS Code**, where you build complete projects of your own. Same skills, three places, each one best for a different job.'
  },
  visual: [
    {
      type: 'cards',
      caption: 'Your three coding spaces',
      items: [
        { emoji: '🧪', title: 'Academy Playground', text: 'HTML, CSS and JS tabs, Run button, Console panel. Use it for lessons and practice.' },
        { emoji: '🔧', title: 'DevTools console', text: 'Built into every desktop browser. Type one line, press Enter, see the result. Great for quick tests.' },
        { emoji: '💻', title: 'VS Code', text: 'A professional editor. Make folders and files for your own projects.' }
      ]
    },
    {
      type: 'table',
      caption: 'Handy keyboard shortcuts',
      headers: ['Job', 'Windows / Chromebook', 'Mac'],
      rows: [
        ['Run code in the Playground', 'Ctrl + Enter', 'Cmd + Enter'],
        ['Open the DevTools console (Chrome, Edge)', 'Ctrl + Shift + J (or F12 on Windows)', 'Cmd + Option + J'],
        ['Save a file in VS Code', 'Ctrl + S', 'Cmd + S'],
        ['Refresh the page in the browser', 'F5 or Ctrl + R', 'Cmd + R']
      ]
    },
    {
      type: 'steps',
      caption: 'Setting up a project in VS Code',
      items: [
        { title: 'Make a folder', text: 'Create a new folder called `my-first-project` somewhere easy to find, such as your Documents folder.' },
        { title: 'Open it in VS Code', text: 'In VS Code choose **File → Open Folder** and pick your new folder.' },
        { title: 'Create index.html', text: 'Make a new file called `index.html` and type the HTML page shown in the Syntax section.' },
        { title: 'Create script.js', text: 'Make a new file called `script.js` in the **same folder** and add `console.log("Hello from script.js!");`.' },
        { title: 'Save both files', text: 'Press Ctrl + S (Cmd + S on a Mac) in each file.' },
        { title: 'Open the page and look', text: 'Double-click `index.html` to open it in your browser, then open the DevTools console. Your message should be there!' }
      ]
    }
  ],
  syntax: {
    code: '<!-- index.html -->\n<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>My Coding Space</title>\n  </head>\n  <body>\n    <h1>My Coding Space</h1>\n    <script src="script.js"></script>\n  </body>\n</html>\n\n// script.js\nconsole.log("Hello from script.js!");',
    notes: [
      'This is **two files**. The top part is `index.html`; the last line is the whole of `script.js`.',
      '`<script src="script.js"></script>` loads your JavaScript. The name after `src=` must match your file name **exactly**, and both files must be in the same folder.',
      'Put the script tag near the **end** of `<body>`, so the page is built before your code runs.',
      '`<meta charset="UTF-8">` lets the page show every kind of character correctly, including emojis and accents.',
      'The output of `console.log` appears in the **DevTools console**, not on the page itself.'
    ]
  },
  example: {
    title: 'Systems check: is my coding space working?',
    code: `console.log("Systems check starting...");
console.log("Editor: working");
console.log("Run button: working");
console.log("Maths engine test:", 12 + 30);
console.log("Console: working");
console.log("All systems go! Ready to code.");`,
    output: `Systems check starting...
Editor: working
Run button: working
Maths engine test: 42
Console: working
All systems go! Ready to code.`
  },
  lineByLine: [
    { code: 'console.log("Systems check starting...");', explain: 'If you see this line in the console, your code ran. That alone proves the editor, the Run button and the console are connected.' },
    { code: 'console.log("Editor: working");', explain: 'Just a message — but it is a message **you** wrote, now appearing in the console.' },
    { code: 'console.log("Maths engine test:", 12 + 30);', explain: 'A quick test that JavaScript is really running your code: it must *calculate* `12 + 30`. If you see `42`, the engine is working.' },
    { code: 'console.log("All systems go! Ready to code.");', explain: 'The last line. If you see this at the bottom of the console, every line ran from top to bottom. Try pressing **Clear** and running it again with Ctrl + Enter (Cmd + Enter on a Mac).' }
  ],
  mistakes: [
    {
      title: 'Forgetting to save before refreshing',
      wrong: `console.log("Version 2!");
// Changed in VS Code but NOT saved: the browser still shows "Version 1!"`,
      right: `console.log("Version 2!");
// Saved with Ctrl + S (Cmd + S on a Mac), then refreshed the browser`,
      why: 'The browser reads the file saved on disk. Unsaved changes only exist inside VS Code. In VS Code, a round dot on the file\'s tab (where the × usually is) means "not saved yet". Save, then refresh.'
    },
    {
      title: 'The file name does not match',
      wrong: `<script src="scripts.js"></script>`,
      right: `<script src="script.js"></script>`,
      why: 'If your file is called `script.js` but the HTML asks for `scripts.js`, the browser cannot find it, so none of your code runs. The DevTools console usually shows a red "file not found" message. Check every letter.'
    },
    {
      title: 'Looking for console.log messages on the page',
      wrong: `console.log("Hello!");
// ...then looking for "Hello!" on the web page itself`,
      right: `console.log("Hello!");
// ...then opening DevTools (F12) and clicking the Console tab`,
      why: '`console.log` writes in the **console**, which is hidden until you open DevTools. The web page itself stays the same.'
    },
    {
      title: 'Trying to self-close the script tag',
      wrong: `<script src="script.js" />`,
      right: `<script src="script.js"></script>`,
      why: 'In HTML, a `<script>` tag cannot close itself with `/>`. The browser ignores the slash, treats the tag as still open and may swallow the rest of your page. Always write the full `</script>` closing tag.'
    }
  ],
  teacher: {
    overview: 'This is a practical, hands-on lesson. By the end, both students should have **run code in all three places**: the Playground, the DevTools console and a VS Code project opened in the browser. The "aha": the same JavaScript works in every coding space, and the console is where you see what your code is doing.',
    script: [
      'Say: "Programmers need a place to write code and a place to see what it does. Today we set up three." Show the three cards (visual).',
      'Playground: open the example. Let each student press **Run**, then **Clear**, then run it again with **Ctrl/Cmd + Enter**. Ask them to change `12 + 30` to another sum and run it. Then press **Reset** together and ask: "What happened to your change?" (It is gone — Reset brings back the original code.)',
      'DevTools: open any web page (even this one). Press F12, Ctrl + Shift + J or Cmd + Option + J. Type `console.log("I am in the console!");` and press Enter. Point out the grey `undefined` and say: "That is normal — ignore it for now."',
      'Let them type `2 + 3` straight into the DevTools console and press Enter. It shows 5 — the console answers like a calculator. Mention the "allow pasting" safety message and the rule: never paste code you do not understand.',
      'VS Code: (install it beforehand, with the students watching). Make a folder, open it, create `index.html` and `script.js` using the Syntax section. Save both.',
      'Double-click `index.html` to open it in the browser. Open DevTools and find the message. Celebrate!',
      'Now make a deliberate mistake: change the message in `script.js` but do not save. Refresh — nothing changes. Ask: "Why?" Then save, refresh, and see the new message.',
      'Practice questions and the mini quiz. If time is short, prioritise the Playground — it is what they will use most.'
    ],
    questionsToAsk: [
      'What is the shortcut to run code in the Playground? (Ctrl + Enter, or Cmd + Enter on a Mac.)',
      'What is the difference between Clear and Reset? (Clear empties the Console panel; Reset puts the starting code back and removes your changes.)',
      'How do you open the DevTools console in Chrome? (F12 or Ctrl + Shift + J on Windows; Cmd + Option + J on a Mac.)',
      'What two things must you do after editing `script.js` in VS Code? (Save the file, then refresh the browser.)',
      'Which HTML line connects your page to your JavaScript file? (`<script src="script.js"></script>`.)'
    ],
    watchFor: [
      'Pressing Reset by accident and losing work. Remind them that Clear is the safe one.',
      'Forgetting to save in VS Code, or saving but forgetting to refresh.',
      'File names that do not match (`Script.js`, `scripts.js`, `script.js.txt`). On Windows, turn on "File name extensions" in File Explorer so they can see the real ending.',
      'Looking for `console.log` output on the page instead of in the console.'
    ],
    explorerTips: 'Do the Playground thoroughly and leave VS Code for a second session if needed. Make a small checklist card: "1. Type. 2. Run (Ctrl/Cmd + Enter). 3. Look in the Console." Let them tick it off several times with different messages. Celebrate every successful run.',
    challengerTips: 'Show them the VS Code shortcut for an HTML page skeleton: in an empty `index.html`, type `!` and press Tab. Explore the DevTools console as a calculator (`7 * 8`, `100 / 4`). Let them add a second script file and work out what order the two run in (the order of the script tags).'
  },
  explorer: {
    analogy: 'Think of the **Playground** as a **walkie-talkie**:\n\n- The **JS tab** is where you write the message.\n- The **Run button** (or Ctrl/Cmd + Enter) is the "talk" button that sends it.\n- The **Console panel** is the speaker where the answer comes out.\n- **Clear** wipes the speaker\'s screen, so you can hear the next answer clearly.\n- **Reset** rubs out your message and gives you the original one back.\n\nWrite → press Run → look in the Console. Every single time!'
  },
  challenger: {
    deeper: '**The console is also a calculator.** In the DevTools console you can type a calculation such as `7 * 8` and press Enter — it shows `56` straight away, without needing `console.log`. This is called a **REPL** (Read, Evaluate, Print, Loop): it reads what you type, works it out, prints the answer and waits for the next line. That is also why `undefined` appears after `console.log(...)`: the console prints the *answer* of every line you type, and `console.log` does its job (showing a message) but gives back no answer.\n\n**VS Code pro tip:** in an empty `index.html`, type `!` and press **Tab**. VS Code writes a whole HTML page skeleton for you (this feature is called Emmet).\n\n**Two script files?** If a page has `<script src="a.js"></script>` and then `<script src="b.js"></script>`, the browser runs `a.js` first and `b.js` second — top to bottom, just like statements.',
    code: `console.log("Quick maths in the console:");
console.log(7 * 8);
console.log(100 / 4);
console.log(250 - 75);`,
    output: `Quick maths in the console:
56
25
175`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which keyboard shortcut runs your code in the Academy Playground on a **Mac**?',
      options: ['Cmd + S', 'Cmd + Option + J', 'Cmd + Enter', 'Cmd + R'],
      answer: 2,
      hints: ['On Windows it is Ctrl + Enter.'],
      solution: '**Cmd + Enter** runs your code on a Mac (Ctrl + Enter on Windows and Chromebook). Cmd + S saves, Cmd + Option + J opens the Chrome console and Cmd + R refreshes.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: pressing **Reset** in the Playground puts the original starting code back, so your own changes disappear.',
      answer: true,
      hints: ['Which button only empties the Console panel?'],
      solution: '**True.** Reset brings back the starting code and your changes are lost. If you only want to empty the Console panel, press **Clear** instead.'
    },
    {
      id: 'p3', type: 'mcq',
      q: 'What does the **Clear** button in the Playground do?',
      options: ['Deletes all your code', 'Empties the Console panel but keeps your code', 'Closes the website', 'Runs your code twice'],
      answer: 1,
      hints: ['It is the safe button.'],
      solution: '**Clear** empties the Console panel so you can see fresh output. Your code stays exactly as it was.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'Noah runs this in the Playground to test his setup. What appears in the Console panel?',
      code: `console.log("Testing, testing...");
console.log(1, 2, 3);
console.log("Answer:", 6 * 7);`,
      answer: 'Testing, testing...\n1 2 3\nAnswer: 42',
      hints: ['Commas put spaces between the things being shown.', '`*` means multiply.'],
      solution: 'Line 1 shows the text. Line 2 shows three numbers with spaces between: `1 2 3`. Line 3 calculates `6 * 7` = 42: `Answer: 42`.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the key so the program shows `I open DevTools with the F12 key`.',
      code: `console.log("I open DevTools with the ___ key");`,
      blanks: [['F12', 'f12']],
      output: 'I open DevTools with the F12 key',
      hints: ['It is one of the function keys along the top of a Windows keyboard.'],
      solution: 'On Windows, **F12** opens DevTools in Chrome and Edge: `console.log("I open DevTools with the F12 key");`.'
    },
    {
      id: 'p6', type: 'open',
      q: 'Which coding space would you choose for each job, and why?\n(a) Checking what `25 * 4` is, in two seconds.\n(b) Building your own joke website at home that you want to keep.\n(c) Doing today\'s practice questions.',
      hints: ['One space is for quick tests, one is for lessons, one is for your own projects.'],
      solution: '(a) The **DevTools console** — type `25 * 4`, press Enter, done. (b) **VS Code** — you can make folders and files and keep your project. (c) The **Academy Playground** — your lessons and practice happen there, with the Run button and Console panel ready to go.'
    },
    {
      id: 'p7', type: 'mcq', track: 'explorer',
      q: 'In the Playground, where do the messages from `console.log` appear?',
      options: ['In the HTML tab', 'In the Console panel', 'In the CSS tab', 'They are printed on paper'],
      answer: 1,
      hints: ['The clue is in the name: console.log.'],
      solution: 'Messages from `console.log` appear in the **Console panel**.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Write a program that shows these two lines, then run it with **Ctrl + Enter** (Cmd + Enter on a Mac):\n`My coding space is ready`\n`Let\'s go!`',
      starter: '',
      solutionCode: `console.log("My coding space is ready");
console.log("Let's go!");`,
      check: { output: 'My coding space is ready\nLet\'s go!' },
      hints: ['Two lines need two `console.log` statements.', 'The apostrophe in `Let\'s` is fine inside double quotes.'],
      solution: '`console.log("My coding space is ready");` and `console.log("Let\'s go!");`. Running with the keyboard shortcut is faster than clicking Run — programmers use it all the time.'
    },
    {
      id: 'p9', type: 'mcq', track: 'challenger',
      q: 'Ella changes the message in `script.js` in VS Code, but when she looks in the browser it still shows the **old** message. What is the most likely reason?',
      options: [
        'JavaScript can only show each message once',
        'She has not saved the file and refreshed the browser',
        'VS Code does not support JavaScript',
        'The browser needs to be reinstalled'
      ],
      answer: 1,
      hints: ['The browser reads the file from the disk, not from VS Code\'s screen.'],
      solution: 'The browser runs the version **saved on disk**. Ella must save (Ctrl + S or Cmd + S) and then **refresh** the browser (F5, Ctrl + R or Cmd + R).'
    },
    {
      id: 'p10', type: 'tf', track: 'challenger',
      q: 'True or false: in HTML, `<script src="script.js" />` works exactly the same as `<script src="script.js"></script>`.',
      answer: false,
      hints: ['Can a script tag close itself in HTML?'],
      solution: '**False.** In HTML a `<script>` tag cannot close itself. The browser ignores the `/`, treats the tag as still open, and may swallow the rest of the page. Always use the full `</script>` closing tag.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Write your own setup test.** Write a program that shows exactly these five lines. For the third line, let JavaScript **calculate** 25 using `*` (do not just type 25).\n\n`Setup test`\n`Playground: OK`\n`Maths check: 25`\n`DevTools shortcut: F12`\n`Ready to code!`\n\nThen open the DevTools console in your browser, paste in the same code and check it works there too.',
    starter: '// Five lines. Use a calculation for the maths check!\n',
    solutionCode: `console.log("Setup test");
console.log("Playground: OK");
console.log("Maths check:", 5 * 5);
console.log("DevTools shortcut: F12");
console.log("Ready to code!");`,
    check: { output: 'Setup test\nPlayground: OK\nMaths check: 25\nDevTools shortcut: F12\nReady to code!' },
    hints: [
      'Five lines of output means five `console.log` statements.',
      'For the maths line: text in quotes, a comma, then a multiplication without quotes.',
      'Which two equal numbers multiply to make 25?'
    ],
    solution: 'Use `console.log("Maths check:", 5 * 5);` for the third line so JavaScript does the maths. The comma adds the space, so it shows `Maths check: 25`. The same code works in the Playground and in the DevTools console — JavaScript is JavaScript wherever it runs. (In DevTools you will also see a grey `undefined` at the end, which is normal.)'
  },
  quiz: [
    {
      q: 'What does the **Run** button in the Playground do?',
      options: ['Deletes your code', 'Saves your code to a USB stick', 'Runs your JavaScript so its output appears in the Console panel', 'Opens VS Code'],
      answer: 2,
      hint: 'Its shortcut is Ctrl + Enter (Cmd + Enter on a Mac).',
      explain: 'Run makes your code run. Anything it shows with `console.log` appears in the Console panel.'
    },
    {
      q: 'Which shortcut opens the DevTools console in Chrome on **Windows**?',
      options: ['Ctrl + Shift + J', 'Ctrl + S', 'Ctrl + Enter', 'Ctrl + P'],
      answer: 0,
      hint: 'On a Mac it is Cmd + Option + J.',
      explain: 'Ctrl + Shift + J opens the Console in Chrome and Edge on Windows. F12 opens DevTools too.'
    },
    {
      q: 'In the DevTools console you see a grey `undefined` after your `console.log` message. What does it mean?',
      options: ['Your code has a serious bug', 'Your computer needs restarting', 'The message was not shown', 'Nothing to worry about: `console.log` simply gives back no answer'],
      answer: 3,
      hint: 'Your message did appear, didn\'t it?',
      explain: 'The console prints the answer of each line you type. `console.log` shows your message but gives back no answer, so the console shows `undefined`. It is normal.'
    },
    {
      q: 'Which line in `index.html` loads your JavaScript file?',
      options: ['<script src="script.js"></script>', '<js file="script.js">', '<link href="script.js">', '<code>script.js</code>'],
      answer: 0,
      hint: 'It needs `src` and a closing tag.',
      explain: '`<script src="script.js"></script>` tells the browser to load and run `script.js`.'
    },
    {
      q: 'You changed `script.js` in VS Code. What must you do to see the change in the browser?',
      options: ['Nothing, it updates by itself', 'Save the file, then refresh the browser', 'Restart the computer', 'Rename the file'],
      answer: 1,
      hint: 'Two steps: one in VS Code, one in the browser.',
      explain: 'Save the file (Ctrl/Cmd + S) so the change is on disk, then refresh the page so the browser loads it again.'
    }
  ],
  flashcards: [
    { front: 'How do you run code in the Playground with the keyboard?', back: 'Ctrl + Enter (Windows, Chromebook) or Cmd + Enter (Mac).' },
    { front: 'Clear vs Reset in the Playground?', back: 'Clear empties the Console panel. Reset puts the starting code back (your changes are lost).' },
    { front: 'How do you open the DevTools console in Chrome?', back: 'F12 or Ctrl + Shift + J on Windows; Cmd + Option + J on a Mac.' },
    { front: 'Which HTML line loads `script.js`?', back: '`<script src="script.js"></script>` — near the end of `<body>`.' },
    { front: 'Changed your code in VS Code but nothing changed in the browser?', back: 'Save (Ctrl/Cmd + S), then refresh the browser.' }
  ],
  summary: [
    'You need an **editor** to write code and a **console** to see what it shows.',
    'The **Academy Playground**: write in the JS tab, **Run** (Ctrl/Cmd + Enter), read the **Console panel**. **Clear** empties the console; **Reset** brings back the starting code.',
    'The **DevTools console** (F12, Ctrl + Shift + J, or Cmd + Option + J) is perfect for quick one-line tests.',
    '**VS Code** is for your own projects: `index.html` loads `script.js` with `<script src="script.js"></script>`.',
    'In VS Code, always **save** and then **refresh** the browser to see your changes.'
  ]
});
