JSA.lesson({
  id: 'l1-2',
  title: 'What is JavaScript?',
  objectives: [
    'Explain what a programming language is and why there are many of them.',
    'Describe JavaScript as the programming language of the web that runs in every modern browser.',
    'Recall key facts: JavaScript was created in 1995 and is not related to Java.',
    'Explain that JavaScript runs your code from top to bottom, one statement at a time.'
  ],
  explanation: [
    'People speak different languages: English, Arabic, Spanish, Mandarin and many more. Computers can be programmed in different languages too. These are called **programming languages**. Python, Scratch, C++, Java and JavaScript are all programming languages. Each one has its own words and its own rules for how to write them, called its **syntax** — a bit like grammar and spelling in English.',
    '**JavaScript** (often shortened to **JS**) is the programming language of the web. Almost every website you visit uses it to make things *happen*: buttons that react when you click, menus that slide open, games that run in a browser tab, a "like" counter that goes up instantly.',
    'Every modern web browser — Chrome, Edge, Firefox, Safari — has a **JavaScript engine** built in. An engine is the part of the browser that reads JavaScript and runs it. So you already own everything you need to run JavaScript. There is nothing extra to install!',
    'A little history: JavaScript was created in **1995** by Brendan Eich, who worked at a company called Netscape, which made one of the first popular web browsers. The very first version was built in about **10 days**. It was first called *Mocha*, then *LiveScript*, and finally *JavaScript*.',
    '**JavaScript is not Java!** Java is a completely different programming language that was very popular in 1995. The name "JavaScript" was chosen partly to sound fashionable next to Java. Programmers like to joke that Java and JavaScript are related in the same way that a *car* is related to a *carpet*.',
    'How does JavaScript run your code? The engine starts at the **top line** and works its way **down**, running one instruction at a time. Each complete instruction is called a **statement**. You do not need a separate step to turn your code into an app first — you write it, and the browser runs it straight away. That is why JavaScript is called an **interpreted** language.',
    'JavaScript keeps getting better. Its official rule book is called **ECMAScript**, and a new edition comes out every year. In this course you will always learn **modern JavaScript** — the way professional programmers write it today.'
  ],
  keyTerms: [
    { term: 'programming language', meaning: 'A language with exact words and rules that we use to write instructions for a computer.' },
    { term: 'JavaScript (JS)', meaning: 'The programming language that runs in web browsers and makes websites interactive.' },
    { term: 'syntax', meaning: 'The rules for how code must be written in a language — like grammar and spelling.' },
    { term: 'browser', meaning: 'An app for visiting websites, such as Chrome, Edge, Firefox or Safari.' },
    { term: 'JavaScript engine', meaning: 'The part of a browser (or other program) that reads JavaScript code and runs it.' },
    { term: 'statement', meaning: 'One complete instruction in a program, usually ending with a semicolon `;`.' },
    { term: 'interpreted', meaning: 'Run straight away by an engine that reads the code, without a separate "build an app first" step.' }
  ],
  realLife: {
    emoji: '🎹',
    title: 'A pianist reading sheet music',
    text: 'A piece of sheet music is just marks on paper until a pianist plays it. The pianist reads the notes **in order** — left to right, line by line, top to bottom — and plays each note as they reach it. JavaScript code is like the sheet music, and the **JavaScript engine** is the pianist. Every browser comes with its own built-in pianist, ready to play any JavaScript "music" a website gives it. And just like music, if a note is written wrongly, the pianist plays it wrongly or stops!'
  },
  visual: [
    {
      type: 'timeline',
      caption: 'A short history of JavaScript',
      events: [
        { label: '1995', text: 'Brendan Eich creates JavaScript at Netscape in about 10 days (first named Mocha, then LiveScript).' },
        { label: '1997', text: 'The first official rule book, **ECMAScript**, is published so every browser can follow the same rules.' },
        { label: '2009', text: '**Node.js** arrives, letting JavaScript run outside the browser, on servers and computers.' },
        { label: '2015', text: 'A huge update (ES2015) adds modern features such as `let` and `const`, which you will meet in Level 2.' },
        { label: 'Today', text: 'A new edition every year. JavaScript runs in every modern browser and far beyond.' }
      ]
    },
    {
      type: 'cards',
      caption: 'Every major browser has its own JavaScript engine built in',
      items: [
        { emoji: '🌐', title: 'Chrome and Edge', text: 'Use an engine called **V8**.' },
        { emoji: '🦊', title: 'Firefox', text: 'Uses an engine called **SpiderMonkey**.' },
        { emoji: '🧭', title: 'Safari', text: 'Uses an engine called **JavaScriptCore**.' }
      ]
    }
  ],
  syntax: {
    code: 'console.log("Hello from JavaScript!");',
    notes: [
      'This is one JavaScript **statement**. It tells the engine to show the message `Hello from JavaScript!`.',
      'The text you want to show goes inside the brackets, wrapped in double quotes.',
      'The semicolon `;` marks the end of the statement.',
      'JavaScript is fussy about syntax: `console.log` must be spelled exactly like this, all in lowercase.'
    ]
  },
  example: {
    title: 'JavaScript introduces itself',
    code: `console.log("Hi! I am JavaScript.");
console.log("I was created in the year", 1995);
console.log("My first version took about", 10, "days to build.");
console.log("I run inside every modern web browser.");
console.log("And no, I am not related to Java!");`,
    output: `Hi! I am JavaScript.
I was created in the year 1995
My first version took about 10 days to build.
I run inside every modern web browser.
And no, I am not related to Java!`
  },
  lineByLine: [
    { code: 'console.log("Hi! I am JavaScript.");', explain: 'The engine starts at the top. This statement shows the text inside the quotes. The quotes themselves are not shown.' },
    { code: 'console.log("I was created in the year", 1995);', explain: 'This statement shows **two things**: some text, then the number `1995`. The comma separates them, and the console puts a space between them. Numbers do not need quotes. (You will practise this properly in lesson 1.8.)' },
    { code: 'console.log("My first version took about", 10, "days to build.");', explain: 'Three things this time: text, the number `10`, then more text. They are shown in order with spaces between them.' },
    { code: 'console.log("I run inside every modern web browser.");', explain: 'The fourth statement runs fourth. The engine never skips ahead or jumps around — it goes line by line, top to bottom.' },
    { code: 'console.log("And no, I am not related to Java!");', explain: 'The last statement runs last. After it, there is nothing left to run, so the program ends.' }
  ],
  mistakes: [
    {
      title: 'Writing in English instead of JavaScript',
      wrong: `Show the message Hello on the screen`,
      right: `console.log("Hello");`,
      why: 'JavaScript does not understand ordinary English sentences. It only understands its own exact **syntax**. The engine would show a `SyntaxError` and run nothing at all.'
    },
    {
      title: 'Using Java code by mistake',
      wrong: `System.out.println("Hello");`,
      right: `console.log("Hello");`,
      why: '`System.out.println` is how **Java** shows a message — a completely different language. In JavaScript it causes an error (*System is not defined*). Remember: Java and JavaScript are as different as car and carpet!'
    },
    {
      title: 'Using capital letters in the wrong places',
      wrong: `Console.Log("Hello");`,
      right: `console.log("Hello");`,
      why: 'JavaScript is **case-sensitive**: capital and small letters count as different letters. `Console` is not the same as `console`, so the engine does not recognise it and shows an error.'
    }
  ],
  teacher: {
    overview: 'The goal is for students to know **what JavaScript is** (the programming language of the web), **where it runs** (in every browser, via its built-in engine) and **how it runs** (statement by statement, top to bottom). A few memorable facts — 1995, about 10 days, not Java — help them feel like insiders. The "aha" is that the browser they already use every day can run their code.',
    script: [
      'Ask: "How many languages can you name?" Write a few down. Then say: "Computers have languages too. They are called programming languages, and each has its own rules, called syntax."',
      'Say: "Today we meet JavaScript — the language of the web. Nearly every website you use has JavaScript making it work."',
      'Show the history timeline. Share the fun facts: built in about 10 days in 1995, first called Mocha, NOT the same as Java. Ask them to guess what the "car and carpet" joke means.',
      'Show the realLife sheet-music idea. Say: "The engine inside your browser is like a pianist. It reads your code from the top and plays each line in order."',
      'Open the example in the playground and run it. Point out that it printed top to bottom. Then ask them to predict what happens if you move the last line to the top — run it to check.',
      'Show the mistakes: write `System.out.println` on the board and say "This is Java, not JavaScript". Let them see the error message in the playground.',
      'Let them do the practice questions. Finish with the mini quiz.'
    ],
    questionsToAsk: [
      'What is a programming language? (A language with exact words and rules for writing instructions for a computer.)',
      'Where does JavaScript run without installing anything? (In any modern web browser.)',
      'Is JavaScript the same as Java? (No — they are completely different languages with similar names.)',
      'In what order does the engine run your statements? (One at a time, from top to bottom.)',
      'What does "case-sensitive" mean? (Capital and small letters count as different, so `console` and `Console` are different words.)'
    ],
    watchFor: [
      'Mixing up Java and JavaScript — very common, even among adults.',
      'Thinking you need to download or buy something to write JavaScript.',
      'Thinking the computer reads all the lines at once and can run them in any order.'
    ],
    explorerTips: 'Use the sheet-music analogy and act it out: write five statements on separate cards, lay them in a column and let a student "be the engine", reading each one aloud from top to bottom. Keep facts to three: 1995, runs in every browser, not Java.',
    challengerTips: 'Discuss what "interpreted" really means today (see the challenger section on modern engines and just-in-time compilation). Ask them to find out which engine their own browser uses. Challenge them to explain why a website works the same in Chrome and Firefox even though the engines are different (they all follow the ECMAScript rule book).'
  },
  explorer: {
    analogy: 'Imagine a **talking toy robot** that understands only one language: JavaScript. If you shout "Say hello!" in English, it just blinks — it does not understand. But if you give it the card `console.log("Hello!");`, it says **Hello!**\n\n- The robot\'s brain is the **JavaScript engine**.\n- The cards are your **statements**.\n- The robot reads the cards in a pile **from the top card down**, one at a time.\n\nEvery web browser has one of these little robot brains hidden inside it.'
  },
  challenger: {
    deeper: '**Is JavaScript really "interpreted"?** Long ago, engines simply read and ran each statement. Modern engines such as V8 are cleverer. They start running your code straight away, but they also watch which parts run again and again. Those busy parts are secretly translated into super-fast **machine code** (the computer\'s own language) while the program is running. This trick is called **just-in-time (JIT) compilation**. To you, it still feels like the code runs top to bottom, one statement at a time — it just happens very fast.\n\nWhy does a page work in both Chrome (V8) and Firefox (SpiderMonkey)? Because every engine follows the same rule book: the **ECMAScript** standard. That is why "write once, run in every browser" works.\n\nThe engine can also do maths for you. `*` means multiply:',
    code: `console.log("Days to build JavaScript:", 10);
console.log("Hours in those days:", 10 * 24);`,
    output: `Days to build JavaScript: 10
Hours in those days: 240`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Where can JavaScript run **without installing anything extra**?',
      options: ['Only on special coding computers', 'Inside any modern web browser', 'Only on phones', 'Only inside Java programs'],
      answer: 1,
      hints: ['Every browser has a JavaScript ______ built in.'],
      solution: 'Every modern web browser (Chrome, Edge, Firefox, Safari) has a **JavaScript engine** built in, so JavaScript runs there with nothing extra to install.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: JavaScript and Java are the same programming language.',
      answer: false,
      hints: ['Remember the joke about a car and a carpet.'],
      solution: '**False.** Java and JavaScript are completely different languages. The name "JavaScript" was chosen partly to sound fashionable next to Java, which was popular in 1995.'
    },
    {
      id: 'p3', type: 'mcq',
      q: 'In which year was JavaScript created?',
      options: ['1975', '1985', '2005', '1995'],
      answer: 3,
      hints: ['It was the same year that Netscape\'s browser was hugely popular — the middle of the 1990s.'],
      solution: 'JavaScript was created in **1995**, in about 10 days, by Brendan Eich at Netscape.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'What will this program show?',
      code: `console.log("JavaScript");
console.log("runs");
console.log("top to bottom");`,
      answer: 'JavaScript\nruns\ntop to bottom',
      hints: ['Start at the first line and work down.', 'Each `console.log` shows its text on a new line, without the quotes.'],
      solution: 'The engine runs the statements in order, so the output is `JavaScript`, then `runs`, then `top to bottom`, each on its own line.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the missing word so the program shows `I speak JavaScript!`.',
      code: `___.log("I speak JavaScript!");`,
      blanks: [['console']],
      output: 'I speak JavaScript!',
      hints: ['It is the name of the area where messages appear.', 'All small letters!'],
      solution: 'The statement is `console.log("I speak JavaScript!");` — `console` must be written in lowercase.'
    },
    {
      id: 'p6', type: 'open',
      q: 'Explain in your own words what it means that the JavaScript engine runs code "one statement at a time, from top to bottom". Use an everyday example to help.',
      hints: ['Think about the pianist reading sheet music, or reading a recipe.'],
      solution: 'It means the engine starts with the **first** statement, runs it, then moves to the **next** one, and so on until it reaches the bottom. It never runs them all at once or in a random order. It is like reading a recipe aloud: you read step 1, do it, then read step 2, and so on. So the order you write your statements in is the order they happen in.'
    },
    {
      id: 'p7', type: 'tf', track: 'explorer',
      q: 'True or false: every modern web browser has a JavaScript engine built in.',
      answer: true,
      hints: ['Do you need to install anything to run JavaScript on a website?'],
      solution: '**True.** Chrome and Edge use V8, Firefox uses SpiderMonkey and Safari uses JavaScriptCore. That is why JavaScript works on almost every computer and phone.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Write one line of JavaScript that shows exactly: `I am learning JavaScript!`',
      starter: '',
      solutionCode: `console.log("I am learning JavaScript!");`,
      check: { output: 'I am learning JavaScript!' },
      hints: ['Start with `console.log(`', 'Put the message in double quotes, close the bracket and finish with a semicolon.'],
      solution: '`console.log("I am learning JavaScript!");` shows the message. Check the spelling, the capital letters and the exclamation mark.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'JavaScript can do maths too (`*` means multiply). What will this show?',
      code: `console.log("Weeks:", 2);
console.log("Days:", 2 * 7);`,
      answer: 'Weeks: 2\nDays: 14',
      hints: ['The comma means "show the next thing after a space".', 'The engine works out `2 * 7` before showing it.'],
      solution: 'The first line shows `Weeks: 2`. In the second line, the engine calculates `2 * 7` = **14** and shows `Days: 14`.'
    },
    {
      id: 'p10', type: 'mcq', track: 'challenger',
      q: 'A website works in both Chrome (V8 engine) and Firefox (SpiderMonkey engine). Why can two different engines run the same JavaScript?',
      options: [
        'Because Chrome secretly uses Firefox\'s engine',
        'Because both engines follow the same rule book, the ECMAScript standard',
        'Because JavaScript is really Java',
        'Because websites send a different copy of the code to each browser'
      ],
      answer: 1,
      hints: ['What is the name of JavaScript\'s official rule book?'],
      solution: 'All JavaScript engines follow the **ECMAScript** standard, so the same code means the same thing in every browser. The engines are built differently on the inside but agree on the rules.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Make a JavaScript fact file.** Write a program that shows exactly these four lines:\n\n`JavaScript Fact File`\n`Born: 1995`\n`Also known as: JS`\n`Runs in: every modern web browser`',
    starter: '// Write four statements, one for each line\n',
    solutionCode: `console.log("JavaScript Fact File");
console.log("Born:", 1995);
console.log("Also known as: JS");
console.log("Runs in: every modern web browser");`,
    check: { output: 'JavaScript Fact File\nBorn: 1995\nAlso known as: JS\nRuns in: every modern web browser' },
    hints: [
      'You need four `console.log` statements, one for each line, in the same order as the list.',
      'For the second line you can write all of it as text, or try the comma trick from the example: some text, a comma, then the number.',
      'Check every capital letter, colon and space — the output must match exactly.'
    ],
    solution: 'Four statements in order produce four lines. For `Born: 1995` you can write `console.log("Born: 1995");` or `console.log("Born:", 1995);` — both show the same thing, because the comma adds a space. The engine runs them top to bottom, so the lines appear in the order you wrote them.'
  },
  quiz: [
    {
      q: 'What is JavaScript?',
      options: ['A type of coffee', 'A web browser', 'The programming language of the web', 'Another name for Java'],
      answer: 2,
      hint: 'It makes websites interactive.',
      explain: 'JavaScript is the programming language that runs in web browsers and makes websites interactive.'
    },
    {
      q: 'Which statement about Java and JavaScript is true?',
      options: ['They are different languages with similar names', 'JavaScript is the new name for Java', 'Java runs in browsers and JavaScript does not', 'They are exactly the same'],
      answer: 0,
      hint: 'Car and carpet…',
      explain: 'Java and JavaScript are completely different languages. The similar name was a marketing choice in 1995.'
    },
    {
      q: 'What is the part of a browser that runs JavaScript called?',
      options: ['The wheel', 'The JavaScript engine', 'The keyboard', 'The website'],
      answer: 1,
      hint: 'Chrome\'s one is called V8.',
      explain: 'The JavaScript engine reads and runs JavaScript. Examples: V8 (Chrome, Edge), SpiderMonkey (Firefox), JavaScriptCore (Safari).'
    },
    {
      q: 'What does this program show?',
      code: `console.log("Ready");
console.log("Steady");
console.log("Go!");`,
      options: ['Go! Steady Ready', 'Ready, then Steady, then Go! on three lines', 'Only Go!', 'Nothing — it needs installing first'],
      answer: 1,
      hint: 'The engine reads top to bottom.',
      explain: 'Each statement runs in order, top to bottom, and each `console.log` shows one line.'
    },
    {
      q: 'What is **syntax**?',
      options: ['A kind of computer virus', 'The speed of the internet', 'The name of a browser', 'The rules for how code must be written'],
      answer: 3,
      hint: 'It is like grammar and spelling for a programming language.',
      explain: 'Syntax is the set of rules for writing code in a language. Break the rules and the engine cannot understand your code.'
    }
  ],
  flashcards: [
    { front: 'What is JavaScript?', back: 'The programming language of the web. It runs in every modern browser.' },
    { front: 'When was JavaScript created?', back: 'In 1995, by Brendan Eich at Netscape, in about 10 days.' },
    { front: 'Is JavaScript the same as Java?', back: 'No! They are completely different languages with similar names.' },
    { front: 'What is a JavaScript engine?', back: 'The part of a browser that reads JavaScript and runs it, e.g. V8 in Chrome.' },
    { front: 'In what order does JavaScript run statements?', back: 'One at a time, from top to bottom.' }
  ],
  summary: [
    'A **programming language** has exact words and rules (**syntax**) for writing instructions.',
    '**JavaScript** is the language of the web. Every modern browser has a **JavaScript engine** built in.',
    'JavaScript was created in **1995** in about 10 days, and it is **not** related to Java.',
    'The engine runs your code one **statement** at a time, from **top to bottom**.',
    'JavaScript is **case-sensitive**: `console.log` must be written exactly like that.'
  ]
});
